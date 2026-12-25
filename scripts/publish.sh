#!/usr/bin/env bash
# Publish apps/custom-web to T3 Code's custom frontend directory with atomic swaps.
#
#   ./scripts/publish.sh                  # rsync + vp build + atomic publish to ./dist (hot reload)
#   ./scripts/publish.sh --skip-build     # publish existing t3-fork/apps/custom-web/dist to ./dist
#   ./scripts/publish.sh --dest <dir>     # publish to a specific custom frontend directory
#   ./scripts/publish.sh --rollback       # restore the previous build in --dest (default ./dist)
#
# T3 Code's desktop app watches index.html's mtime/size and runs forceReload when it changes.
# This script writes hashed assets first via same-directory temp + mv, replaces index.html
# last with its own atomic mv, and touches index.html so the desktop app reloads into a complete
# build. The replaced build is snapshotted under ~/.local/share/t3-code-plugin-publish for rollback.
set -euo pipefail

ROOT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)
FORK_DIR="$ROOT_DIR/t3-fork"
BUILD_DIST="${T3_PUBLISH_BUILD_DIST:-$FORK_DIR/apps/custom-web/dist}"
DEFAULT_STATE_ROOT="${T3_PUBLISH_STATE_DIR:-$HOME/.local/share/t3-code-plugin-publish}"

DEST="$ROOT_DIR/dist"
DO_BUILD=1
ROLLBACK=0

say() { printf 'publish: %s\n' "$*"; }
die() { say "$*" >&2; exit 1; }

usage() {
  sed -n '2,12s/^# \{0,1\}//p' "$0"
}

while [ $# -gt 0 ]; do
  case "$1" in
    --dest)
      [ $# -ge 2 ] || die "--dest needs a directory"
      DEST=$2
      shift 2
      ;;
    --skip-build)
      DO_BUILD=0
      shift
      ;;
    --rollback)
      ROLLBACK=1
      shift
      ;;
    --help | -h)
      usage
      exit 0
      ;;
    *)
      die "unknown option: $1 (try --help)"
      ;;
  esac
done

case "$DEST" in
  /*) ;;
  *) DEST="$(pwd -P)/$DEST" ;;
esac
# Normalize away trailing slashes and simple /./ segments without resolving non-existent paths.
DEST=$(python3 -c 'import os,sys; print(os.path.normpath(sys.argv[1]))' "$DEST")
[ "$DEST" != "/" ] && [ "$DEST" != "$HOME" ] && [ "$DEST" != "$ROOT_DIR" ] ||
  die "refusing unsafe target directory: $DEST"
[ ! -L "$DEST" ] || die "refusing symlink target directory: $DEST"

hash_cmd() {
  if command -v shasum >/dev/null 2>&1; then shasum -a 256
  else sha256sum
  fi
}

DEST_KEY=$(printf '%s' "$DEST" | hash_cmd | cut -c1-16)
STATE_DIR="$DEFAULT_STATE_ROOT/$DEST_KEY"
LOCK_DIR="$STATE_DIR/lock"
mkdir -p "$STATE_DIR"
if ! mkdir "$LOCK_DIR" 2>/dev/null; then
  die "another publish is running for $DEST (stale lock: $LOCK_DIR)"
fi
TMP_PATHS=""
cleanup() {
  rmdir "$LOCK_DIR" 2>/dev/null || true
  for p in $TMP_PATHS; do rm -f "$p"; done
}
trap cleanup EXIT INT TERM

# Writes $1 into $2 atomically on the same filesystem; touches $2 to bump mtime.
atomic_install_file() {
  local src=$1 dst=$2 dir tmp
  dir=$(dirname "$dst")
  mkdir -p "$dir"
  tmp="$dir/.t3pub-$(basename "$dst").$$.tmp"
  cp -p "$src" "$tmp"
  mv -f "$tmp" "$dst"
  touch "$dst"
}

# Removes empty parent directories of $1 up to (excluding) $2.
prune_empty_dirs() {
  local dir
  dir=$(dirname "$1")
  while [ "$dir" != "$2" ] && [ "$dir" != "/" ] && [[ "$dir" == "$2"/* ]]; do
    rmdir "$dir" 2>/dev/null || break
    dir=$(dirname "$dir")
  done
}

# Applies snapshot directory $1 (which holds .files.list of its own file list) into DEST,
# removing files in $STATE_DIR/files.list that the snapshot does not have.
apply_snapshot() {
  local snap=$1 files_tmp
  [ -f "$snap/.files.list" ] || die "snapshot has no file list: $snap"
  files_tmp="$STATE_DIR/applied.files.$$"
  TMP_PATHS="$files_tmp"
  cp "$snap/.files.list" "$files_tmp"
  # Assets first, index.html last so a reload never sees a half-written build.
  (grep -v -x 'index.html' "$files_tmp" || true) | while IFS= read -r rel; do
    [ -n "$rel" ] || continue
    [ -f "$snap/$rel" ] || die "snapshot file missing: $rel"
    atomic_install_file "$snap/$rel" "$DEST/$rel"
  done
  if grep -qx 'index.html' "$files_tmp" && [ -f "$snap/index.html" ]; then
    atomic_install_file "$snap/index.html" "$DEST/index.html"
  fi
  if [ -f "$STATE_DIR/files.list" ]; then
    while IFS= read -r old_rel; do
      [ -n "$old_rel" ] || continue
      if ! grep -Fxq "$old_rel" "$files_tmp"; then
        rm -f "$DEST/$old_rel"
        prune_empty_dirs "$DEST/$old_rel" "$DEST"
      fi
    done < "$STATE_DIR/files.list"
  fi
  cp "$files_tmp" "$STATE_DIR/files.list.tmp"
  mv -f "$STATE_DIR/files.list.tmp" "$STATE_DIR/files.list"
  rm -f "$files_tmp"
  TMP_PATHS=""
}

detect_desktop_version() {
  [ "$(uname -s)" = "Darwin" ] || return 0
  command -v /usr/libexec/PlistBuddy >/dev/null 2>&1 || return 0
  local app
  for app in \
    "/Applications/T3 Code (Nightly).app" \
    "/Applications/T3 Code.app" \
    "/Applications/T3 Code (Beta).app" \
    "$HOME/Applications/T3 Code (Nightly).app" \
    "$HOME/Applications/T3 Code.app"; do
    if [ -f "$app/Contents/Info.plist" ]; then
      /usr/libexec/PlistBuddy -c 'Print :CFBundleShortVersionString' "$app/Contents/Info.plist" 2>/dev/null || true
      return 0
    fi
  done
  return 0
}

if [ "$ROLLBACK" -eq 1 ]; then
  [ -d "$STATE_DIR/previous" ] || die "no previous build recorded for $DEST"
  [ -d "$DEST" ] || mkdir -p "$DEST"
  apply_snapshot "$STATE_DIR/previous"
  if [ -f "$STATE_DIR/previous/.meta.json" ]; then
    cp "$STATE_DIR/previous/.meta.json" "$STATE_DIR/current.meta.json.tmp"
    mv -f "$STATE_DIR/current.meta.json.tmp" "$STATE_DIR/current.meta.json"
  fi
  say "rolled back $DEST to the previous build; T3 Code reloads automatically."
  exit 0
fi

# Build into t3-fork/apps/custom-web/dist.
if [ "$DO_BUILD" -eq 1 ]; then
  [ -d "$FORK_DIR/apps/web" ] || die "missing t3-fork checkout; expected at $FORK_DIR"
  say "syncing apps/custom-web -> t3-fork/apps/custom-web"
  rsync -a --delete --exclude node_modules --exclude dist "$ROOT_DIR/apps/custom-web/" "$FORK_DIR/apps/custom-web/"
  if [ ! -d "$FORK_DIR/node_modules" ]; then
    say "t3-fork dependencies missing; running vp i"
    (cd "$FORK_DIR" && vp i --prefer-offline -- --allow-unused-patches)
  fi
  say "building custom-web (vp build)"
  (cd "$FORK_DIR/apps/custom-web" && vp build)
fi

[ -s "$BUILD_DIST/index.html" ] || die "build output missing index.html: $BUILD_DIST/index.html"

# Relative file list of the new build, excluding source maps, one path per line.
NEW_LIST_FILE="$STATE_DIR/new.files.$$"
TMP_PATHS="$NEW_LIST_FILE"
(cd "$BUILD_DIST" && find . -type f ! -name '*.map' | sed 's|^\./||' | LC_ALL=C sort) > "$NEW_LIST_FILE"
grep -qx 'index.html' "$NEW_LIST_FILE" || die "new build list has no index.html"

# Snapshot the current target for rollback.
SNAP_NEW="$STATE_DIR/previous.new"
rm -rf "$SNAP_NEW"
mkdir -p "$SNAP_NEW"
PREV_LIST="$SNAP_NEW/.files.list"
if [ -d "$DEST" ]; then
  (cd "$DEST" && find . -type f ! -name '.t3pub-*' ! -path './.publish-*' | sed 's|^\./||' | LC_ALL=C sort) > "$PREV_LIST"
  # Copy only real files (skip our own metadata and temp files) into the snapshot.
  while IFS= read -r rel; do
    [ -n "$rel" ] || continue
    mkdir -p "$SNAP_NEW/$(dirname "$rel")"
    cp -p "$DEST/$rel" "$SNAP_NEW/$rel"
  done < "$PREV_LIST"
else
  mkdir -p "$DEST"
  : > "$PREV_LIST"
fi
if [ -f "$STATE_DIR/current.meta.json" ]; then
  cp "$STATE_DIR/current.meta.json" "$SNAP_NEW/.meta.json"
fi

# Apply new assets first; index.html last so the desktop reload picks up matching chunks.
(grep -v -x 'index.html' "$NEW_LIST_FILE" || true) | while IFS= read -r rel; do
  [ -n "$rel" ] || continue
  atomic_install_file "$BUILD_DIST/$rel" "$DEST/$rel"
done
atomic_install_file "$BUILD_DIST/index.html" "$DEST/index.html"

# Remove files from the previous publish that this build no longer produces.
PREV_KNOWN="$STATE_DIR/old.known.$$"
TMP_PATHS="$NEW_LIST_FILE $PREV_KNOWN"
if [ -f "$STATE_DIR/files.list" ]; then
  cp "$STATE_DIR/files.list" "$PREV_KNOWN"
else
  (cd "$DEST" && find . -type f ! -name '.t3pub-*' | sed 's|^\./||' | LC_ALL=C sort) > "$PREV_KNOWN"
fi
removed=0
while IFS= read -r old_rel; do
  [ -n "$old_rel" ] || continue
  if ! grep -Fxq "$old_rel" "$NEW_LIST_FILE"; then
    rm -f "$DEST/$old_rel"
    prune_empty_dirs "$DEST/$old_rel" "$DEST"
    removed=$((removed + 1))
  fi
done < "$PREV_KNOWN"

cp "$NEW_LIST_FILE" "$STATE_DIR/files.list.tmp"
mv -f "$STATE_DIR/files.list.tmp" "$STATE_DIR/files.list"

BASELINE_VERSION=$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1])).get("version", ""))' "$FORK_DIR/package.json" 2>/dev/null || true)
DESKTOP_VERSION=$(detect_desktop_version)
cat > "$STATE_DIR/current.meta.json.tmp" <<EOF
{
  "publishedAt": "$(date -u +%Y-%m-%dT%H:%M:%SZ)",
  "sourceBuild": "$BUILD_DIST",
  "target": "$DEST",
  "files": $(wc -l < "$NEW_LIST_FILE" | tr -d ' '),
  "baselineVersion": "$BASELINE_VERSION",
  "desktopVersion": "$DESKTOP_VERSION"
}
EOF
mv -f "$STATE_DIR/current.meta.json.tmp" "$STATE_DIR/current.meta.json"

rm -rf "$STATE_DIR/previous"
mv "$SNAP_NEW" "$STATE_DIR/previous"
rm -f "$NEW_LIST_FILE" "$PREV_KNOWN"
TMP_PATHS=""

if [ -n "$DESKTOP_VERSION" ] && [ -n "$BASELINE_VERSION" ]; then
  case "$BASELINE_VERSION" in
    "$DESKTOP_VERSION"*) ;;
    *) say "note: desktop app version is $DESKTOP_VERSION, build baseline is $BASELINE_VERSION (make sure the Nightly app is current)" ;;
  esac
fi

COUNT=$(wc -l < "$STATE_DIR/files.list" | tr -d ' ')
say "published $COUNT files to $DEST (removed $removed stale files); index.html updated last for T3 auto-reload."

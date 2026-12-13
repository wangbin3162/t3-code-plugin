import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{CH as t,EH as n,Jc as r,OH as i,Qk as a,Wl as o,YO as s,ao as c,at as l,ct as u,ou as d,t as f,vH as p,wH as m,xH as h}from"./diffRendering-DkYiGxxp.js";import{r as g}from"./filePreview-CF35oGqx.js";var _=p(),v=e(n(),1),y=e(i(),1),b=`flex h-10 min-h-10 shrink-0 items-center gap-2 border-b border-border/60 bg-background px-3 in-data-[preview-panel-mode=inline]:mb-3 in-data-[preview-panel-mode=inline]:h-7 in-data-[preview-panel-mode=inline]:min-h-7 in-data-[preview-panel-mode=inline]:border-b-transparent`,x=`data-file-link-reveal`,S=`
  ${f}

  diffs-container {
    --diffs-bg: var(--code-background, var(--background)) !important;
    --diffs-light-bg: var(--code-background, var(--background)) !important;
    --diffs-dark-bg: var(--code-background, var(--background)) !important;
    background-color: var(--code-background, var(--background)) !important;
    color: var(--code-foreground, var(--foreground)) !important;
  }

  /* Tint through --diffs-line-bg, not background-color. The editor paints row
     tints on a layer below its text selection; a background on the row itself
     covers the selection and makes selected text on this line invisible. */
  [${x}][data-line] {
    --diffs-line-bg: light-dark(
      color-mix(
        in lab,
        var(--diffs-computed-diff-line-bg) 82%,
        var(--diffs-bg-selection-override, var(--diffs-selection-base))
      ),
      color-mix(
        in lab,
        var(--diffs-computed-diff-line-bg) 75%,
        var(--diffs-bg-selection-override, var(--diffs-selection-base))
      )
    ) !important;
  }

  [${x}][data-column-number] {
    background-color: light-dark(
      color-mix(
        in lab,
        var(--diffs-computed-diff-line-bg) 75%,
        var(--diffs-bg-selection-number-override, var(--diffs-selection-base))
      ),
      color-mix(
        in lab,
        var(--diffs-computed-diff-line-bg) 60%,
        var(--diffs-bg-selection-number-override, var(--diffs-selection-base))
      )
    ) !important;
    color: var(--diffs-selection-number-fg) !important;
  }
`;function C(e){let t=(0,_.c)(11),n=e.pressed,i=e.disabled??!1,a=i&&e.focusableWhenDisabled===!0,o;t[0]!==i||t[1]!==a||t[2]!==n||t[3]!==e.children||t[4]!==e.disabled||t[5]!==e.label||t[6]!==e.onPress?(o=n===void 0?(0,y.jsx)(d,{type:`button`,className:`shrink-0`,disabled:i&&!a,"aria-disabled":a||void 0,onClick:a?void 0:e.onPress,"aria-label":e.label,variant:`ghost`,size:`icon-sm`,children:e.children}):(0,y.jsx)(l,{className:`shrink-0`,pressed:n,disabled:e.disabled??!1,onPressedChange:e.onPress,"aria-label":e.label,variant:`ghost`,size:`sm`,children:e.children}),t[0]=i,t[1]=a,t[2]=n,t[3]=e.children,t[4]=e.disabled,t[5]=e.label,t[6]=e.onPress,t[7]=o):o=t[7];let s;return t[8]!==e.label||t[9]!==o?(s=(0,y.jsx)(r,{render:o,label:e.label}),t[8]=e.label,t[9]=o,t[10]=s):s=t[10],s}function w(e){let t=(0,_.c)(2),n;return t[0]===e.children?n=t[1]:(n=(0,y.jsx)(`div`,{role:`status`,className:`shrink-0 border-b border-warning/20 bg-warning-surface px-3 py-1.5 text-2xs text-warning-foreground`,children:e.children}),t[0]=e.children,t[1]=n),n}function T(e){let t=(0,_.c)(8),n=m(),r;t[0]===n?r=t[1]:(r=n({$_hash:`ae5369a4ed8ad286`,$_tree:`Loading file`}),t[0]=n,t[1]=r);let i;t[2]===e.className?i=t[3]:(i=c(`flex min-h-0 flex-1 items-center justify-center text-muted-foreground`,e.className),t[2]=e.className,t[3]=i);let a;t[4]===Symbol.for(`react.memo_cache_sentinel`)?(a=(0,y.jsx)(o,{size:`lg`}),t[4]=a):a=t[4];let s;return t[5]!==r||t[6]!==i?(s=(0,y.jsx)(`div`,{role:`status`,"aria-label":r,className:i,children:a}),t[5]=r,t[6]=i,t[7]=s):s=t[7],s}function E(e){let n=(0,_.c)(8),{src:r,sizeBytes:i}=e,a=t(),o=u(),[c,l]=(0,v.useState)(),d,f;n[0]!==i||n[1]!==r?(d=()=>{if((i??0)>0||!r)return;let e=new AbortController;return g(r,e.signal).then(t=>{e.signal.aborted||l(t)}),()=>e.abort()},f=[r,i],n[0]=i,n[1]=r,n[2]=d,n[3]=f):(d=n[2],f=n[3]),(0,v.useEffect)(d,f);let p=(i||c)??0,m;return n[4]!==o||n[5]!==a||n[6]!==p?(m=p>0?(0,y.jsx)(`p`,{className:`text-muted-foreground tabular-nums`,children:s(p,a,o)}):null,n[4]=o,n[5]=a,n[6]=p,n[7]=m):m=n[7],m}function D(e){let t=(0,_.c)(15),n=e.onLoadAnyway??e.onRetry,r;t[0]===e.message?r=t[1]:(r=(0,y.jsx)(`p`,{className:`text-destructive`,children:e.message}),t[0]=e.message,t[1]=r);let i;t[2]!==e.downloadSize||t[3]!==e.onLoadAnyway?(i=e.onLoadAnyway&&e.downloadSize?(0,y.jsx)(E,{...e.downloadSize},e.downloadSize.src):null,t[2]=e.downloadSize,t[3]=e.onLoadAnyway,t[4]=i):i=t[4];let a;t[5]!==r||t[6]!==i?(a=(0,y.jsxs)(`div`,{className:`space-y-1`,children:[r,i]}),t[5]=r,t[6]=i,t[7]=a):a=t[7];let o;t[8]!==n||t[9]!==e.actions||t[10]!==e.onLoadAnyway?(o=n||e.actions?(0,y.jsxs)(`div`,{className:`flex items-center gap-1`,children:[n?(0,y.jsx)(d,{type:`button`,size:`xs`,variant:`outline`,onClick:n,children:e.onLoadAnyway?(0,y.jsx)(h,{_hash:`e94ce5cca0d498b3`,children:`Load anyway`}):(0,y.jsx)(h,{_hash:`be1da3273ffdb5bd`,children:`Try again`})}):null,e.actions]}):null,t[8]=n,t[9]=e.actions,t[10]=e.onLoadAnyway,t[11]=o):o=t[11];let s;return t[12]!==a||t[13]!==o?(s=(0,y.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-6 text-center text-xs leading-relaxed`,children:[a,o]}),t[12]=a,t[13]=o,t[14]=s):s=t[14],s}function O(e){if(e.defaultPrevented||e.nativeEvent.isComposing)return!1;let t=a(navigator.platform);return e.key.toLowerCase()===`a`&&(t?e.metaKey&&!e.ctrlKey:e.ctrlKey&&!e.metaKey)&&!e.shiftKey&&!e.altKey&&e.target instanceof Node&&e.currentTarget.contains(e.target)}function k(e){let t=e.nativeEvent.composedPath()[0];!O(e)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||(e.preventDefault(),window.getSelection()?.selectAllChildren(e.currentTarget))}export{D as a,O as c,C as i,k as l,S as n,T as o,b as r,w as s,x as t};
//# sourceMappingURL=fileSurfaceChrome-yh43y4HJ.js.map
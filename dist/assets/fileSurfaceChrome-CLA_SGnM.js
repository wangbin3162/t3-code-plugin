import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{$k as t,DH as n,SH as r,TH as i,Ul as a,YO as o,ao as s,at as c,au as l,ct as u,kH as d,qc as f,t as p,wH as m,yH as h}from"./diffRendering-F2ttEREw.js";import{r as g}from"./filePreview-DHGM5ZDT.js";var _=h(),v=e(n(),1),y=e(d(),1),b=`flex h-10 min-h-10 shrink-0 items-center gap-2 border-b border-border/60 bg-background px-3 in-data-[preview-panel-mode=inline]:mb-3 in-data-[preview-panel-mode=inline]:h-7 in-data-[preview-panel-mode=inline]:min-h-7 in-data-[preview-panel-mode=inline]:border-b-transparent`,x=`data-file-link-reveal`,S=`
  ${p}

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
`;function C(e){let t=(0,_.c)(11),n=e.pressed,r=e.disabled??!1,i=r&&e.focusableWhenDisabled===!0,a;t[0]!==r||t[1]!==i||t[2]!==n||t[3]!==e.children||t[4]!==e.disabled||t[5]!==e.label||t[6]!==e.onPress?(a=n===void 0?(0,y.jsx)(l,{type:`button`,className:`shrink-0`,disabled:r&&!i,"aria-disabled":i||void 0,onClick:i?void 0:e.onPress,"aria-label":e.label,variant:`ghost`,size:`icon-sm`,children:e.children}):(0,y.jsx)(c,{className:`shrink-0`,pressed:n,disabled:e.disabled??!1,onPressedChange:e.onPress,"aria-label":e.label,variant:`ghost`,size:`sm`,children:e.children}),t[0]=r,t[1]=i,t[2]=n,t[3]=e.children,t[4]=e.disabled,t[5]=e.label,t[6]=e.onPress,t[7]=a):a=t[7];let o;return t[8]!==e.label||t[9]!==a?(o=(0,y.jsx)(f,{render:a,label:e.label}),t[8]=e.label,t[9]=a,t[10]=o):o=t[10],o}function w(e){let t=(0,_.c)(2),n;return t[0]===e.children?n=t[1]:(n=(0,y.jsx)(`div`,{role:`status`,className:`shrink-0 border-b border-warning/20 bg-warning-surface px-3 py-1.5 text-2xs text-warning-foreground`,children:e.children}),t[0]=e.children,t[1]=n),n}function T(e){let t=(0,_.c)(8),n=i(),r;t[0]===n?r=t[1]:(r=n({$_hash:`ae5369a4ed8ad286`,$_tree:`Loading file`}),t[0]=n,t[1]=r);let o;t[2]===e.className?o=t[3]:(o=s(`flex min-h-0 flex-1 items-center justify-center text-muted-foreground`,e.className),t[2]=e.className,t[3]=o);let c;t[4]===Symbol.for(`react.memo_cache_sentinel`)?(c=(0,y.jsx)(a,{size:`lg`}),t[4]=c):c=t[4];let l;return t[5]!==r||t[6]!==o?(l=(0,y.jsx)(`div`,{role:`status`,"aria-label":r,className:o,children:c}),t[5]=r,t[6]=o,t[7]=l):l=t[7],l}function E(e){let t=(0,_.c)(8),{src:n,sizeBytes:r}=e,i=m(),a=u(),[s,c]=(0,v.useState)(),l,d;t[0]!==r||t[1]!==n?(l=()=>{if((r??0)>0||!n)return;let e=new AbortController;return g(n,e.signal).then(t=>{e.signal.aborted||c(t)}),()=>e.abort()},d=[n,r],t[0]=r,t[1]=n,t[2]=l,t[3]=d):(l=t[2],d=t[3]),(0,v.useEffect)(l,d);let f=(r||s)??0,p;return t[4]!==a||t[5]!==i||t[6]!==f?(p=f>0?(0,y.jsx)(`p`,{className:`text-muted-foreground tabular-nums`,children:o(f,i,a)}):null,t[4]=a,t[5]=i,t[6]=f,t[7]=p):p=t[7],p}function D(e){let t=(0,_.c)(15),n=e.onLoadAnyway??e.onRetry,i;t[0]===e.message?i=t[1]:(i=(0,y.jsx)(`p`,{className:`text-destructive`,children:e.message}),t[0]=e.message,t[1]=i);let a;t[2]!==e.downloadSize||t[3]!==e.onLoadAnyway?(a=e.onLoadAnyway&&e.downloadSize?(0,y.jsx)(E,{...e.downloadSize},e.downloadSize.src):null,t[2]=e.downloadSize,t[3]=e.onLoadAnyway,t[4]=a):a=t[4];let o;t[5]!==i||t[6]!==a?(o=(0,y.jsxs)(`div`,{className:`space-y-1`,children:[i,a]}),t[5]=i,t[6]=a,t[7]=o):o=t[7];let s;t[8]!==n||t[9]!==e.actions||t[10]!==e.onLoadAnyway?(s=n||e.actions?(0,y.jsxs)(`div`,{className:`flex items-center gap-1`,children:[n?(0,y.jsx)(l,{type:`button`,size:`xs`,variant:`outline`,onClick:n,children:e.onLoadAnyway?(0,y.jsx)(r,{_hash:`e94ce5cca0d498b3`,children:`Load anyway`}):(0,y.jsx)(r,{_hash:`be1da3273ffdb5bd`,children:`Try again`})}):null,e.actions]}):null,t[8]=n,t[9]=e.actions,t[10]=e.onLoadAnyway,t[11]=s):s=t[11];let c;return t[12]!==o||t[13]!==s?(c=(0,y.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-6 text-center text-xs leading-relaxed`,children:[o,s]}),t[12]=o,t[13]=s,t[14]=c):c=t[14],c}function O(e){if(e.defaultPrevented||e.nativeEvent.isComposing)return!1;let n=t(navigator.platform);return e.key.toLowerCase()===`a`&&(n?e.metaKey&&!e.ctrlKey:e.ctrlKey&&!e.metaKey)&&!e.shiftKey&&!e.altKey&&e.target instanceof Node&&e.currentTarget.contains(e.target)}function k(e){let t=e.nativeEvent.composedPath()[0];!O(e)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||(e.preventDefault(),window.getSelection()?.selectAllChildren(e.currentTarget))}export{D as a,O as c,C as i,k as l,S as n,T as o,b as r,w as s,x as t};
//# sourceMappingURL=fileSurfaceChrome-CLA_SGnM.js.map
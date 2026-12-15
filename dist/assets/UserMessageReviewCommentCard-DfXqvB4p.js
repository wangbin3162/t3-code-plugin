import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{$t as t,Dc as n,Ec as r,IB as i,VB as a,g as o,ic as s,jB as c,ls as l,p as u,rc as d,ss as f,v as p,zB as m}from"./ownerWindow-BH3cny5A.js";import{t as h}from"./FileDiff-RY9WXpYQ.js";import{t as g}from"./DiffWorkerPoolProvider-4JAoRjBP.js";import"./PierreEntryIcon-CrmX7n-6.js";import{t as _,y as v}from"./ChatMarkdown-DykQzpjP.js";import{U as y}from"./ReadOnlyThreadTimeline-CInEwn87.js";var b=c(),x=e(m(),1),S=e(a(),1),C={userMessage:!0,leadingWhitespace:!0};function w(e){let a=(0,b.c)(52),{comment:c}=e,m=i(),w=t(),T=p(w),E=(0,x.use)(y),D,O,k,A,j,M;if(a[0]!==c||a[1]!==E.markdownCwd||a[2]!==E.skills||a[3]!==E.threadRef||a[4]!==E.workspaceRoot||a[5]!==T||a[6]!==m||a[7]!==w){let e=f(c);D=u(e,`review-comment:${c.id}`,void 0,m);let t,i,p,y;if(a[14]!==c||a[15]!==E.workspaceRoot||a[16]!==m){let e=n(c);O=`space-y-2 rounded-lg border border-border/70 bg-background/70 p-3`,p=`space-y-1`;let r;a[22]!==c.filePath||a[23]!==E.workspaceRoot?(r=v(c.filePath,E.workspaceRoot),a[22]=c.filePath,a[23]=E.workspaceRoot,a[24]=r):r=a[24],a[25]===r?y=a[26]:(y=(0,S.jsx)(`div`,{className:`text-xs font-medium text-foreground`,children:r}),a[25]=r,a[26]=y),t=`text-2xs text-muted-foreground`,i=s(e,m),a[14]=c,a[15]=E.workspaceRoot,a[16]=m,a[17]=O,a[18]=t,a[19]=i,a[20]=p,a[21]=y}else O=a[17],t=a[18],i=a[19],p=a[20],y=a[21];let b;a[27]!==c.rangeLabel||a[28]!==m?(b=d(c.rangeLabel,m),a[27]=c.rangeLabel,a[28]=m,a[29]=b):b=a[29];let x;a[30]!==b||a[31]!==t||a[32]!==i?(x=(0,S.jsxs)(`div`,{className:t,children:[i,` ·`,` `,b]}),a[30]=b,a[31]=t,a[32]=i,a[33]=x):x=a[33],a[34]!==x||a[35]!==p||a[36]!==y?(k=(0,S.jsxs)(`div`,{className:p,children:[y,x]}),a[34]=x,a[35]=p,a[36]=y,a[37]=k):k=a[37],a[38]!==c||a[39]!==E.markdownCwd||a[40]!==E.skills||a[41]!==E.threadRef?(A=c.text.length>0&&(0,S.jsx)(`div`,{className:`wrap-break-word text-sm`,children:(0,S.jsx)(_,{text:c.text,cwd:E.markdownCwd,threadRef:E.threadRef??void 0,skills:E.skills,parseRawHtml:!1,lineBreaks:!0,extensions:r(c)?C:void 0})}),a[38]=c,a[39]=E.markdownCwd,a[40]=E.skills,a[41]=E.threadRef,a[42]=A):A=a[42],j=e.length===0&&c.diff.trim().length>0&&(0,S.jsx)(_,{text:l(c.fenceLanguage??`diff`,c.diff),cwd:E.markdownCwd,threadRef:E.threadRef??void 0,skills:E.skills,className:`text-foreground`}),M=D?.kind===`files`&&(0,S.jsx)(g,{children:D.files.map(e=>(0,S.jsx)(h,{fileDiff:e,options:{collapsed:!1,diffStyle:`unified`,theme:T,themeType:w,preferredHighlighter:`highlights`,unsafeCSS:`
[data-diffs-header],
[data-diff],
[data-file],
[data-error-wrapper],
[data-virtualizer-buffer] {
  --diffs-header-font-family: var(--font-sans) !important;
  --diffs-font-family: var(--font-mono) !important;
  --diffs-bg: var(--code-background) !important;
  --diffs-light-bg: var(--code-background) !important;
  --diffs-dark-bg: var(--code-background) !important;
  --diffs-token-light-bg: transparent;
  --diffs-token-dark-bg: transparent;

  /* Gutter, context, and row tints all derive from the code surface the diff
     body sits on. Mixing from the canvas leaves the gutter looking unthemed
     when a palette separates the two. */
  --diffs-bg-context-override: color-mix(in srgb, var(--code-background) 97%, var(--code-foreground));
  --diffs-bg-hover-override: color-mix(in srgb, var(--code-background) 94%, var(--code-foreground));
  --diffs-bg-separator-override: color-mix(
    in srgb,
    var(--code-background) 95%,
    var(--code-foreground)
  );
  --diffs-bg-buffer-override: color-mix(in srgb, var(--code-background) 90%, var(--code-foreground));

  --diffs-bg-addition-override: light-dark(
    color-mix(in srgb, var(--code-background) calc(50% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-addition)),
    color-mix(in srgb, var(--code-background) calc(70% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-addition))
  );
  --diffs-bg-addition-number-override: light-dark(
    color-mix(in srgb, var(--code-background) calc(35% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-addition)),
    color-mix(in srgb, var(--code-background) calc(60% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-addition))
  );
  --diffs-bg-addition-hover-override: color-mix(in srgb, var(--code-background) 85%, var(--diff-addition));
  /* Pierre resolves emphasis on the host, before the diff's overrides can inherit. */
  /* Light emphasis stays above t3-light's readable syntax luminance floor. */
  --diffs-bg-addition-emphasis: light-dark(
    rgb(from var(--diffs-addition-base) r g b / 15%),
    rgb(from var(--diffs-addition-base) r g b / calc(20% + var(--appearance-contrast-boost, 0%) / 4))
  );

  --diffs-bg-deletion-override: light-dark(
    color-mix(in srgb, var(--code-background) calc(50% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-deletion)),
    color-mix(in srgb, var(--code-background) calc(70% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-deletion))
  );
  --diffs-bg-deletion-number-override: light-dark(
    color-mix(in srgb, var(--code-background) calc(35% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-deletion)),
    color-mix(in srgb, var(--code-background) calc(60% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-deletion))
  );
  --diffs-bg-deletion-hover-override: color-mix(
    in srgb,
    var(--code-background) 85%,
    var(--diff-deletion)
  );
  --diffs-bg-deletion-emphasis: light-dark(
    rgb(from var(--diffs-deletion-base) r g b / 15%),
    rgb(from var(--diffs-deletion-base) r g b / calc(20% + var(--appearance-contrast-boost, 0%) / 4))
  );

  background-color: var(--diffs-bg) !important;
  color: var(--code-foreground) !important;
}

/* The library's change-icon colors are tuned for dark canvases; light mode takes the app's darker tokens. */
[data-change-icon="new"] {
  color: var(
    --diff-added-icon,
    light-dark(var(--diff-addition-foreground), var(--diffs-addition-base))
  ) !important;
}
[data-change-icon="deleted"] {
  color: light-dark(var(--diff-deletion-foreground), var(--diffs-deletion-base)) !important;
}
/* The page sets --diff-modified-icon to a muted T3 blue, so the common case stays quiet. */
[data-change-icon="change"],
[data-change-icon="rename-pure"],
[data-change-icon="rename-changed"] {
  color: var(
    --diff-modified-icon,
    light-dark(var(--info-foreground), var(--diffs-modified-base))
  ) !important;
}
`}},o(e)))}),a[0]=c,a[1]=E.markdownCwd,a[2]=E.skills,a[3]=E.threadRef,a[4]=E.workspaceRoot,a[5]=T,a[6]=m,a[7]=w,a[8]=D,a[9]=O,a[10]=k,a[11]=A,a[12]=j,a[13]=M}else D=a[8],O=a[9],k=a[10],A=a[11],j=a[12],M=a[13];let N;a[43]===D?N=a[44]:(N=D?.kind===`raw`&&(0,S.jsx)(`pre`,{className:`overflow-x-auto rounded-md bg-muted/40 p-2 text-xs`,children:D.text}),a[43]=D,a[44]=N);let P;return a[45]!==O||a[46]!==k||a[47]!==A||a[48]!==j||a[49]!==M||a[50]!==N?(P=(0,S.jsxs)(`div`,{className:O,children:[k,A,j,M,N]}),a[45]=O,a[46]=k,a[47]=A,a[48]=j,a[49]=M,a[50]=N,a[51]=P):P=a[51],P}export{w as default};
//# sourceMappingURL=UserMessageReviewCommentCard-DfXqvB4p.js.map
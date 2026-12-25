import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{Ac as t,BV as n,NV as r,cc as i,ds as a,en as o,g as s,jc as c,ms as l,p as u,sc as d,tV as f,v as p,zV as m}from"./ownerWindow-ATnVZROv.js";import{t as h}from"./FileDiff-DZT6EaX-.js";import{t as g}from"./DiffWorkerPoolProvider-9F9s1mAG.js";import"./PierreEntryIcon-CNb3vTtt.js";import{b as _,t as v}from"./ChatMarkdown-CI1vDmQy.js";import{W as y}from"./ReadOnlyThreadTimeline-HaxCheu3.js";var b=f(),x=e(m(),1),S=e(n(),1),C={userMessage:!0,leadingWhitespace:!0};function w(e){let n=(0,b.c)(52),{comment:f}=e,m=r(),w=o(),T=p(w),E=(0,x.use)(y),D,O,k,A,j,M;if(n[0]!==f||n[1]!==E.markdownCwd||n[2]!==E.skills||n[3]!==E.threadRef||n[4]!==E.workspaceRoot||n[5]!==T||n[6]!==m||n[7]!==w){let e=a(f);D=u(e,`review-comment:${f.id}`,void 0,m);let r,o,p,y;if(n[14]!==f||n[15]!==E.workspaceRoot||n[16]!==m){let e=c(f);O=`space-y-2 rounded-lg border border-border/70 bg-background/70 p-3`,p=`space-y-1`;let t;n[22]!==f.filePath||n[23]!==E.workspaceRoot?(t=_(f.filePath,E.workspaceRoot),n[22]=f.filePath,n[23]=E.workspaceRoot,n[24]=t):t=n[24],n[25]===t?y=n[26]:(y=(0,S.jsx)(`div`,{className:`text-xs font-medium text-foreground`,children:t}),n[25]=t,n[26]=y),r=`text-2xs text-muted-foreground`,o=i(e,m),n[14]=f,n[15]=E.workspaceRoot,n[16]=m,n[17]=O,n[18]=r,n[19]=o,n[20]=p,n[21]=y}else O=n[17],r=n[18],o=n[19],p=n[20],y=n[21];let b;n[27]!==f.rangeLabel||n[28]!==m?(b=d(f.rangeLabel,m),n[27]=f.rangeLabel,n[28]=m,n[29]=b):b=n[29];let x;n[30]!==b||n[31]!==r||n[32]!==o?(x=(0,S.jsxs)(`div`,{className:r,children:[o,` ·`,` `,b]}),n[30]=b,n[31]=r,n[32]=o,n[33]=x):x=n[33],n[34]!==x||n[35]!==p||n[36]!==y?(k=(0,S.jsxs)(`div`,{className:p,children:[y,x]}),n[34]=x,n[35]=p,n[36]=y,n[37]=k):k=n[37],n[38]!==f||n[39]!==E.markdownCwd||n[40]!==E.skills||n[41]!==E.threadRef?(A=f.text.length>0&&(0,S.jsx)(`div`,{className:`wrap-break-word text-sm`,children:(0,S.jsx)(v,{text:f.text,cwd:E.markdownCwd,threadRef:E.threadRef??void 0,skills:E.skills,parseRawHtml:!1,lineBreaks:!0,extensions:t(f)?C:void 0})}),n[38]=f,n[39]=E.markdownCwd,n[40]=E.skills,n[41]=E.threadRef,n[42]=A):A=n[42],j=e.length===0&&f.diff.trim().length>0&&(0,S.jsx)(v,{text:l(f.fenceLanguage??`diff`,f.diff),cwd:E.markdownCwd,threadRef:E.threadRef??void 0,skills:E.skills,className:`text-foreground`}),M=D?.kind===`files`&&(0,S.jsx)(g,{children:D.files.map(e=>(0,S.jsx)(h,{fileDiff:e,options:{collapsed:!1,diffStyle:`unified`,theme:T,themeType:w,preferredHighlighter:`highlights`,unsafeCSS:`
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
`}},s(e)))}),n[0]=f,n[1]=E.markdownCwd,n[2]=E.skills,n[3]=E.threadRef,n[4]=E.workspaceRoot,n[5]=T,n[6]=m,n[7]=w,n[8]=D,n[9]=O,n[10]=k,n[11]=A,n[12]=j,n[13]=M}else D=n[8],O=n[9],k=n[10],A=n[11],j=n[12],M=n[13];let N;n[43]===D?N=n[44]:(N=D?.kind===`raw`&&(0,S.jsx)(`pre`,{className:`overflow-x-auto rounded-md bg-muted/40 p-2 text-xs`,children:D.text}),n[43]=D,n[44]=N);let P;return n[45]!==O||n[46]!==k||n[47]!==A||n[48]!==j||n[49]!==M||n[50]!==N?(P=(0,S.jsxs)(`div`,{className:O,children:[k,A,j,M,N]}),n[45]=O,n[46]=k,n[47]=A,n[48]=j,n[49]=M,n[50]=N,n[51]=P):P=n[51],P}export{w as default};
//# sourceMappingURL=UserMessageReviewCommentCard-Cg_hLgk1.js.map
import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{Hq as t,Mq as n,Nq as r,Pq as i,Uq as a,Wq as o,Yq as s,et as c,gU as l,pU as u}from"./ownerWindow-CXLr43rB.js";import{t as d}from"./previewHtml-CEvPNfyC.js";import{o as f}from"./fileSurfaceChrome-C8X33xJo.js";var p=e(t(),1),m=l(),h=`<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta
      http-equiv="Content-Security-Policy"
      content="default-src 'none'; font-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"
    />
    <style>
      @font-face {
        font-family: preview;
        src: url("__font__");
      }
      html {
        color-scheme: __theme__;
        background: __background__;
        color: __foreground__;
      }
      __css__
    </style>
  </head>
  <body>
    <h1>__heading__</h1>
    <p>
      ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 !?&amp;@#%(){}[]
    </p>
    <p class="size-12"><small>12 px</small>__sample__</p>
    <p class="size-16"><small>16 px</small>__sample__</p>
    <p><small>24 px</small>__sample__</p>
    <p class="size-40"><small>40 px</small>__sample__</p>
    <p class="size-64"><small>64 px</small>__sample__</p>
  </body>
</html>
`,g=`body{overflow-wrap:anywhere;margin:0;padding:32px;font-family:preview}h1{font-size:40px;font-weight:400}p{font-size:24px;line-height:1.4}small{opacity:.6;margin-bottom:8px;font:12px monospace;display:block}.size-12{font-size:12px}.size-16{font-size:16px}.size-40{font-size:40px}.size-64{font-size:64px}`,_=e(a(),1),v=0xa00000;async function y(e,t){let n=await o(),r=await fetch(e,{signal:t});if(!r.ok)throw Error(n(s(`The font could not be loaded.`)));if(Number(r.headers.get(`content-length`))>v)throw Error(n(s(`Font previews are limited to 10 MB.`)));let i=r.body?.getReader();if(!i)throw Error(n(s(`The font is unavailable.`)));let a=[],c=0;try{for(;;){let{done:e,value:t}=await i.read();if(e)break;if(c+=t.length,c>v)throw Error(n(s(`Font previews are limited to 10 MB.`)));a.push(t)}}finally{await i.cancel()}let l=new Blob(a);return await new FontFace(`file-preview`,await l.arrayBuffer()).load(),await new Promise((e,t)=>{let r=new FileReader;r.addEventListener(`load`,()=>e(String(r.result)),{once:!0}),r.addEventListener(`error`,()=>t(Error(n(s(`The font could not be decoded.`)))),{once:!0}),r.readAsDataURL(l)})}var b=(e=getComputedStyle(document.documentElement))=>[e.getPropertyValue(`--background`),e.getPropertyValue(`--foreground`)];function x(e){let t=(0,m.c)(31),a=n(),o;t[0]===a?o=t[1]:(o=T(a),t[0]=a,t[1]=o);let s=(0,p.useEffectEvent)(o),l;t[2]===e?l=t[3]:(l=w(e),t[2]=e,t[3]=l);let u=(0,p.useEffectEvent)(l),v=r(),{theme:y,resolvedTheme:x,themeHalves:D}=c(),[O,k]=(0,p.useState)(b),[A,j]=O,M;t[4]===Symbol.for(`react.memo_cache_sentinel`)?(M=C(k),t[4]=M):M=t[4];let N;t[5]!==x||t[6]!==y||t[7]!==D?(N=[y,x,D],t[5]=x,t[6]=y,t[7]=D,t[8]=N):N=t[8],(0,p.useEffect)(M,N);let[P,F]=(0,p.useState)(null),[I,L]=(0,p.useState)(null),R;t[9]!==u||t[10]!==e.src||t[11]!==s?(R=S(e,L,s,F,u),t[9]=u,t[10]=e.src,t[11]=s,t[12]=R):R=t[12];let z;if(t[13]===e.src?z=t[14]:(z=[e.src],t[13]=e.src,t[14]=z),(0,p.useEffect)(R,z),I){let e;t[15]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,_.jsx)(`p`,{className:`text-sm font-medium`,children:(0,_.jsx)(i,{_hash:`b6b07d6a9d9ac3d8`,children:`No preview for this file`})}),t[15]=e):e=t[15];let n;t[16]!==I||t[17]!==v?(n=v({$_hash:`924d45f1b5ad9588`,$_tree:[[`error`],` Save it to open in another app.`]},{error:I}),t[16]=I,t[17]=v,t[18]=n):n=t[18];let r;return t[19]===n?r=t[20]:(r=(0,_.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-1 px-6 text-center`,children:[e,(0,_.jsx)(`p`,{className:`max-w-sm text-xs leading-relaxed text-muted-foreground`,children:n})]}),t[19]=n,t[20]=r),r}if(!P){let e;return t[21]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,_.jsx)(f,{}),t[21]=e):e=t[21],e}let B=E,V;t[22]!==A||t[23]!==P||t[24]!==j||t[25]!==v||t[26]!==x?(V=d(h,{css:g,font:P,theme:x,background:A,foreground:j,heading:B(v({$_hash:`e26efca047ed0020`,$_tree:`Font preview`})),sample:B(v({$_hash:`570fc00b92df0235`,$_tree:`The quick brown fox jumps over the lazy dog.`}))}),t[22]=A,t[23]=P,t[24]=j,t[25]=v,t[26]=x,t[27]=V):V=t[27];let H=V,U;return t[28]!==e.name||t[29]!==H?(U=(0,_.jsx)(`iframe`,{title:e.name,srcDoc:H,sandbox:``,className:`min-h-0 flex-1 border-0`}),t[28]=e.name,t[29]=H,t[30]=U):U=t[30],U}function S(e,t,n,r,i){return()=>{let a=new AbortController,o=setTimeout(()=>{t(n()(s(`The font took too long to load.`))),a.abort()},3e4);return y(e.src,a.signal).then(e=>{a.signal.aborted||(r(e),i())}).catch(e=>{a.signal.aborted||t(u(e,n())??n()(s(`The font is damaged or unsupported.`)))}).finally(()=>clearTimeout(o)),()=>{a.abort(),clearTimeout(o)}}}function C(e){return()=>{e(b())}}function w(e){return()=>e.onLoad?.()}function T(e){return()=>e}function E(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}export{x as default};
//# sourceMappingURL=FontViewer-R6BgXezB.js.map
import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{Fj as t,Hq as n,LU as r,Nq as i,Rj as a,Uq as o,XU as s,ZU as c,gU as l,go as u}from"./ownerWindow-BzzeCaHM.js";import{It as d,Lt as f,Rt as p,zt as m}from"./editorLabels-CAelZgi3.js";import{u as h}from"./select-aMMnAflN.js";import{n as g,r as _,t as v}from"./useResizableWidth-3k_sszEw.js";var y=`file-tree-container`,b=`data-file-tree-style`,x=`data-file-tree-unsafe-css`,S=`data-file-tree-scrollbar-measure`,C=`data-file-tree-scrollbar-gutter-measured`,w=`--trees-scrollbar-gutter-measured`,ee=`header`,T=`context-menu`,te=`context-menu-trigger`,E=e(o(),1),D=e(n(),1),O=Object.freeze({searchPlaceholder:`Search…`,contextMenuTrigger:`Options`,renameItem:e=>`Rename ${e}`,gitStatusTitles:Object.freeze({added:`Git status: added`,deleted:`Git status: deleted`,ignored:`Git status: ignored`,modified:`Git status: modified`,renamed:`Git status: renamed`,untracked:`Git status: untracked`}),containsGitStatusTitle:`Contains git status items`});function k(e){if(e==null)return O;let t=O,n=e.gitStatusTitles;return{searchPlaceholder:e.searchPlaceholder??t.searchPlaceholder,contextMenuTrigger:e.contextMenuTrigger??t.contextMenuTrigger,renameItem:e.renameItem??t.renameItem,gitStatusTitles:n==null?t.gitStatusTitles:{added:n.added??t.gitStatusTitles.added,deleted:n.deleted??t.gitStatusTitles.deleted,ignored:n.ignored??t.gitStatusTitles.ignored,modified:n.modified??t.gitStatusTitles.modified,renamed:n.renamed??t.gitStatusTitles.renamed,untracked:n.untracked??t.gitStatusTitles.untracked},containsGitStatusTitle:e.containsGitStatusTitle??t.containsGitStatusTitle}}var A=5,ne=32,re=128;function j(){return{childIdByNameId:new Map,childIds:[],childPositionById:new Map,childVisibleChunkSums:null,totalChildSubtreeNodeCount:0,totalChildVisibleSubtreeCount:0}}function ie(){return{childIdByNameId:null,childIds:[],childPositionById:null,childVisibleChunkSums:null,totalChildSubtreeNodeCount:0,totalChildVisibleSubtreeCount:0}}function ae(e,t){if(t.childIdByNameId!=null)return t.childIdByNameId;let n=new Map;for(let r of t.childIds){let t=e[r];t!=null&&n.set(t.nameId,r)}return t.childIdByNameId=n,n}function oe(e){if(e.childPositionById!=null)return e.childPositionById;let t=new Map;for(let n=0;n<e.childIds.length;n++){let r=e.childIds[n];r!=null&&t.set(r,n)}return e.childPositionById=t,t}function M(e,t){e.childPositionById!=null&&e.childPositionById.set(t,e.childIds.length),e.childIds.push(t)}function se(e,t){if(e.childPositionById!=null)for(let n=t;n<e.childIds.length;n++){let t=e.childIds[n];t!=null&&e.childPositionById.set(t,n)}}function ce(e,t){let n=0,r=0;for(let i of t.childIds){let t=e[i];t!=null&&(n+=t.subtreeNodeCount,r+=t.visibleSubtreeCount)}t.totalChildSubtreeNodeCount=n,t.totalChildVisibleSubtreeCount=r,fe(e,t)}function le(e,t,n,r){if(e.totalChildSubtreeNodeCount+=n,e.totalChildVisibleSubtreeCount+=r,e.childVisibleChunkSums==null||r===0)return;let i=oe(e).get(t);if(i===void 0)return;let a=i>>A;e.childVisibleChunkSums[a]+=r}function ue(e,t,n){let r=t.childVisibleChunkSums;if(r!=null){let i=n,a=0;for(let o of r){if(i<o){let r=pe(e,t,a,i);return{...r,childVisibleIndex:n-r.localVisibleIndex}}i-=o,a+=ne}throw Error(`Visible child index ${String(n)} is out of range`)}let i=n;for(let r=0;r<t.childIds.length;r++){let a=t.childIds[r];if(a==null)continue;let o=e[a];if(o!=null){if(i<o.visibleSubtreeCount)return{childIndex:r,childVisibleIndex:n-i,localVisibleIndex:i};i-=o.visibleSubtreeCount}}throw Error(`Visible child index ${String(n)} is out of range`)}function de(e,t,n){let r=0,i=t.childVisibleChunkSums,a=0;if(i!=null){let e=n>>A;for(let t=0;t<e;t+=1)r+=i[t]??0;a=e<<A}for(let i=a;i<n;i+=1){let n=t.childIds[i];if(n==null)continue;let a=e[n];a!=null&&(r+=a.visibleSubtreeCount)}return r}function fe(e,t){if(t.childIds.length<re){t.childVisibleChunkSums=null;return}let n=Math.ceil(t.childIds.length/ne),r=new Int32Array(n);for(let n=0;n<t.childIds.length;n++){let i=t.childIds[n];if(i==null)continue;let a=e[i];a!=null&&(r[n>>A]+=a.visibleSubtreeCount)}t.childVisibleChunkSums=r}function pe(e,t,n,r){let i=Math.min(t.childIds.length,n+ne),a=r;for(let r=n;r<i;r++){let n=t.childIds[r];if(n==null)continue;let i=e[n];if(i!=null){if(a<i.visibleSubtreeCount)return{childIndex:r,localVisibleIndex:a};a-=i.visibleSubtreeCount}}throw Error(`Visible child index ${String(r)} is out of range`)}var me=7,he=3,ge=8,_e=4;function N(e,t,n=0){return e<<_e|n<<he|t}function P(e){return e.depthAndFlags>>>_e}function ve(e){return(e.depthAndFlags&ge)>>he}function F(e){return(e.depthAndFlags&ge)!==0}function ye(e){return e.depthAndFlags&me}function I(e,t){return(ye(e)&t)!==0}function be(e,t){e.depthAndFlags|=t}function xe(e,t){e.depthAndFlags=N(t,ye(e),ve(e))}var Se=Symbol(`benchmarkInstrumentation`);function Ce(e,t){return t==null||Object.defineProperty(e,Se,{configurable:!0,enumerable:!1,value:t,writable:!1}),e}function we(e){return e==null?null:e[Se]??null}function L(e,t,n){return e==null?n():e.measurePhase(t,n)}function Te(e,t,n){Number.isFinite(n)&&e!=null&&e.setCounter(t,n)}function Ee(e){return e>=48&&e<=57}function De(e){let t=[],n=0,r=0;for(;r<e.length;){for(;r<e.length&&!Ee(e.charCodeAt(r));)r+=1;if(r>=e.length)break;r>n&&t.push(e.slice(n,r));let i=0;for(;r<e.length&&Ee(e.charCodeAt(r));)i=i*10+(e.charCodeAt(r)-48),r+=1;t.push(i),n=r}return(n<e.length||t.length===0)&&t.push(e.slice(n)),t}function Oe(e){let t=e.toLowerCase();return{lowerValue:t,tokens:De(t)}}function ke(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=e[r],i=t[r];if(n===i)continue;if(typeof n==`number`&&typeof i==`number`)return n<i?-1:1;let a=String(n),o=String(i);if(a!==o)return a<o?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function R(e,t){if(e.tokens.length===1&&t.tokens.length===1&&typeof e.tokens[0]==`string`&&typeof t.tokens[0]==`string`)return e.lowerValue===t.lowerValue?0:e.lowerValue<t.lowerValue?-1:1;let n=ke(e.tokens,t.tokens);return n===0?e.lowerValue===t.lowerValue?0:e.lowerValue<t.lowerValue?-1:1:n}function Ae(e,t,n){let r=R(n(e),n(t));return r===0?e===t?0:e<t?-1:1:r}function je(e,t){return Ae(e,t,Oe)}function Me(e,t){return t===e.segments.length-1?+!!e.isDirectory:1}function Ne(e,t){let n=Math.min(e.segments.length,t.segments.length);for(let r=0;r<n;r++){let n=e.segments[r],i=t.segments[r];if(n===i)continue;let a=Me(e,r);return a===Me(t,r)?je(n,i):a===1?-1:1}return e.segments.length===t.segments.length?e.isDirectory===t.isDirectory?0:e.isDirectory?-1:1:e.segments.length<t.segments.length?-1:1}function Pe(e,t){return Ne(e,t)}function Fe(e,t,n){let r=e=>{let t=n.get(e);if(t!=null)return t;let r=Oe(e);return n.set(e,r),r},i=Math.min(e.segments.length,t.segments.length);for(let n=0;n<i;n++){let i=e.segments[n],a=t.segments[n];if(i===a)continue;let o=Me(e,n);return o===Me(t,n)?Ae(i,a,r):o===1?-1:1}return e.segments.length===t.segments.length?e.isDirectory===t.isDirectory?0:e.isDirectory?-1:1:e.segments.length<t.segments.length?-1:1}function Ie(e,t){let n=e.sortKeyById[t];if(n!==void 0)return n;let r=Oe(e.valueById[t]);return e.sortKeyById[t]=r,r}function Le(e={}){return{flattenEmptyDirectories:e.flattenEmptyDirectories!==!1,sort:e.sort??`default`}}function Re(e){let t=e.length>0&&e.charCodeAt(e.length-1)===47,n=t?e.length-1:e.length,r=[],i=0;for(let t=0;t<n;t++)e.charCodeAt(t)===47&&(r.push(e.slice(i,t)),i=t+1);return r.push(e.slice(i,n)),{hasTrailingSlash:t,segments:r}}function ze(e){let{hasTrailingSlash:t,segments:n}=Re(e);return{basename:n[n.length-1]??``,isDirectory:t,path:e,segments:n}}function Be(e){if(e.length===0)return{requiresDirectory:!1,segments:[]};let{hasTrailingSlash:t,segments:n}=Re(e);return{requiresDirectory:t,segments:n}}function Ve(){let e=new Map;return e.set(``,0),{idByValue:e,valueById:[``],sortKeyById:[Oe(``)]}}function He(e,t){let n=e.idByValue.get(t);if(n!==void 0)return n;let r=e.valueById.length;return e.idByValue.set(t,r),e.valueById.push(t),r}function Ue(e,t){let n=e.valueById[t];if(n===void 0)throw Error(`Unknown segment ID: ${String(t)}`);return n}var We=Symbol(`pathStorePreparedInputKind`);function Ge(e,t){return e[We]=t,e}function Ke(e){return{basename:e.basename,depth:e.segments.length,isDirectory:e.isDirectory,path:e.path,segments:e.segments}}function qe(e,t,n){return n==="default"?Pe(e,t):n(Ke(e),Ke(t))}function Je(){return{depthAndFlags:N(0,3,1),nameId:0,parentId:0,subtreeNodeCount:1,visibleSubtreeCount:1}}function Ye(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++)if(e[r]!==t[r])return r;return n}function Xe(e){return e.isDirectory?e.segments.length:e.segments.length-1}function Ze(e){return Array.isArray(e)&&e.every(e=>typeof e==`object`&&!!e&&typeof e.path==`string`&&Array.isArray(e.segments)&&typeof e.basename==`string`&&typeof e.isDirectory==`boolean`)}function Qe(e){return Array.isArray(e)&&e.every(e=>typeof e==`string`)}function $e(e,t={}){return at(e,t).map(e=>e.path)}function et(e,t={}){let n=at(e,t);return Ge({paths:n.map(e=>e.path),preparedPaths:n},`prepared`)}function tt(e){let t=e.length,n=!1;for(let r=0;r<t;r+=1){let t=e[r];if(t.length>0&&t.charCodeAt(t.length-1)===47){n=!0;break}}return Ge({paths:e,presortedPaths:e,presortedPathsContainDirectories:n},`presorted`)}function nt(e){let t=e,n=t.preparedPaths;if(t[We]===`prepared`&&n!=null)return n;if(!Ze(n))throw Error(`preparedInput must come from PathStore.prepareInput()`);return n}function rt(e){let t=e;return t[We]===`presorted`&&t.presortedPaths!=null||Qe(t.presortedPaths)?t.presortedPaths:null}function it(e){let t=e;return typeof t.presortedPathsContainDirectories==`boolean`?t.presortedPathsContainDirectories:null}function at(e,t={}){let n=Le(t),r=we(t);Te(r,`workload.inputFiles`,e.length);let i=L(r,`store.preparePathEntries.parse`,()=>e.map(e=>ze(e)));return L(r,`store.preparePathEntries.sort`,()=>i.sort((e,t)=>qe(e,t,n.sort))),i}var ot=class{directories=new Map;directoryStack=[0];presortedDirectoryNodeIds=[];initialExpandedPathSet;createdDirectoriesAllExpanded=!1;createdDirectoryCount=0;lastPreparedPath=null;nodes=[Je()];options;instrumentation;segmentSortKeyCache=new Map;segmentTable=Ve();hasDeferredDirectoryIndexes=!1;constructor(e={}){this.instrumentation=we(e),this.options=Le(e);let t=e.initialExpandedPaths??null;if(t==null||t.length===0)this.initialExpandedPathSet=null;else{let e=new Set,n=t.length;for(let r=0;r<n;r+=1){let n=t[r],i=n.length;e.add(i>0&&n.charCodeAt(i-1)===47?n.slice(0,i-1):n)}this.initialExpandedPathSet=e,this.createdDirectoriesAllExpanded=!0}this.directories.set(0,j())}appendPaths(e){return L(this.instrumentation,`store.builder.appendPaths.parse`,()=>this.appendPreparedPaths(e.map(e=>ze(e))))}appendPreparedPaths(e,t=!0){return this.createdDirectoriesAllExpanded=!1,L(this.instrumentation,`store.builder.appendPreparedPaths`,()=>{for(let n of e)this.appendPreparedPath(n,t)}),this}appendPresortedPaths(e,t=null){return L(this.instrumentation,`store.builder.appendPresortedPaths`,()=>{if(t===!1){this.appendPresortedFilePaths(e);return}this.createdDirectoriesAllExpanded=!1;let n=null,r=0,i=this.nodes,a=this.segmentTable,o=a.idByValue,s=a.valueById,c=this.directoryStack,l=0,u=``,d=0;for(let t of e){if(n===t)throw Error(`Duplicate path: "${t}"`);let e=t.length>0&&t.charCodeAt(t.length-1)===47,a=e?t.length-1:t.length,f=0,p=0;if(n!=null){if(u.length>0&&t.length>u.length&&t.startsWith(u))f=d,p=u.length;else{let r=Math.min(a,n.length),i=!0;for(let e=0;e<r;e++){let r=t.charCodeAt(e);if(r!==n.charCodeAt(e)){i=!1;break}r===47&&(f++,p=e+1)}i&&e&&r===a&&n.length>a&&n.charCodeAt(a)===47&&(f++,p=a+1)}}l=f,r=f;let m=p,h=t.indexOf(`/`,m);for(;h>=0&&h<a;){let e=c[l];if(e===void 0)throw Error(`Directory stack underflow while building the path store`);r++;let n=t.slice(m,h),a=o.get(n);a===void 0&&(a=s.length,o.set(n,a),s.push(n));let u=i.length;i.push({depthAndFlags:N(r,0,1),nameId:a,parentId:e,subtreeNodeCount:1,visibleSubtreeCount:1}),this.recordCreatedDirectoryPath(t.slice(0,h)),l++,c[l]=u,m=h+1,h=t.indexOf(`/`,m)}if(e){if(m<a){let e=c[l];if(e===void 0)throw Error(`Unable to resolve directory parent for "${t}"`);r++;let n=t.slice(m,a),u=o.get(n);u===void 0&&(u=s.length,o.set(n,u),s.push(n));let d=i.length;i.push({depthAndFlags:N(r,0,1),nameId:u,parentId:e,subtreeNodeCount:1,visibleSubtreeCount:1}),l++,c[l]=d,m=a+1}let e=c[l];if(e===void 0)throw Error(`Unable to resolve directory node for "${t}"`);this.promoteDirectoryToExplicit(e,t)}else{let e=c[l];if(e===void 0)throw Error(`Unable to resolve file parent for "${t}"`);let n=t.slice(m),a=o.get(n);a===void 0&&(a=s.length,o.set(n,a),s.push(n)),i.push({depthAndFlags:N(r+1,0),nameId:a,parentId:e,subtreeNodeCount:1,visibleSubtreeCount:1})}m!==u.length&&(u=t.substring(0,m),d=r),n=t}c.length=l+1,n!=null&&(this.lastPreparedPath=ze(n)),this.hasDeferredDirectoryIndexes=!0}),this}appendPresortedFilePaths(e){let t=null,n=0,r=this.nodes,i=this.segmentTable,a=i.idByValue,o=i.valueById,s=this.directoryStack,c=0,l=``,u=0;for(let i of e){if(t===i)throw Error(`Duplicate path: "${i}"`);let e=i.length,d=0,f=0;if(t!=null){if(l.length>0&&i.length>l.length&&i.startsWith(l))d=u,f=l.length;else{let n=Math.min(e,t.length);for(let e=0;e<n;e++){let n=i.charCodeAt(e);if(n!==t.charCodeAt(e))break;n===47&&(d++,f=e+1)}}}c=d,n=d;let p=f,m=i.indexOf(`/`,p);for(;m>=0;){let e=s[c];if(e===void 0)throw Error(`Directory stack underflow while building the path store`);n++;let t=i.slice(p,m),l=a.get(t);l===void 0&&(l=o.length,a.set(t,l),o.push(t));let u=r.length;r.push({depthAndFlags:N(n,0,1),nameId:l,parentId:e,subtreeNodeCount:1,visibleSubtreeCount:1}),this.recordCreatedDirectoryPath(i.slice(0,m)),this.presortedDirectoryNodeIds.push(u),c++,s[c]=u,p=m+1,m=i.indexOf(`/`,p)}let h=s[c];if(h===void 0)throw Error(`Unable to resolve file parent for "${i}"`);let g=i.slice(p),_=a.get(g);_===void 0&&(_=o.length,a.set(g,_),o.push(g)),r.push({depthAndFlags:N(n+1,0),nameId:_,parentId:h,subtreeNodeCount:1,visibleSubtreeCount:1}),p!==l.length&&(l=i.substring(0,p),u=n),t=i}s.length=c+1,t!=null&&(this.lastPreparedPath=ze(t)),this.hasDeferredDirectoryIndexes=!0}finish(e={}){let t=e.skipSubtreeCountPass===!0;return this.hasDeferredDirectoryIndexes?(L(this.instrumentation,`store.builder.buildDirectoryIndexes`,()=>this.buildPresortedFinish(t)),this.hasDeferredDirectoryIndexes=!1):t||L(this.instrumentation,`store.builder.computeSubtreeCounts`,()=>this.computeSubtreeCounts(0)),{directories:this.directories,nodes:this.nodes,options:this.options,rootId:0,segmentTable:this.segmentTable,presortedDirectoryNodeIds:this.presortedDirectoryNodeIds.length>0?this.presortedDirectoryNodeIds:null}}didMatchAllInitialExpandedPaths(){return this.createdDirectoriesAllExpanded&&this.initialExpandedPathSet!=null&&this.createdDirectoryCount===this.initialExpandedPathSet.size}appendPreparedPath(e,t){if(this.hasDeferredDirectoryIndexes&&=(this.buildDirectoryIndexes(),!1),this.lastPreparedPath!=null){if(e.path===this.lastPreparedPath.path)throw Error(`Duplicate path: "${e.path}"`);if(t&&(this.options.sort==="default"?Fe(this.lastPreparedPath,e,this.segmentSortKeyCache):qe(this.lastPreparedPath,e,this.options.sort))>0)throw Error(`Builder input must be sorted before appendPaths(): "${e.path}"`)}let n=this.lastPreparedPath,r=Xe(e),i=n==null?0:Xe(n),a=n==null?0:Ye(n.segments,e.segments),o=Math.min(a,r,i);this.directoryStack.length=o+1;for(let n=o;n<r;n++){let r=this.directoryStack[this.directoryStack.length-1];if(r===void 0)throw Error(`Directory stack underflow while building the path store`);let i=t?this.getOrCreateDirectoryChild(r,e.segments[n]):this.createDirectoryChild(r,e.segments[n]);this.directoryStack.push(i)}if(e.isDirectory){let t=this.directoryStack[this.directoryStack.length-1];if(t===void 0)throw Error(`Unable to resolve directory node for "${e.path}"`);this.promoteDirectoryToExplicit(t,e.path),this.lastPreparedPath=e;return}let s=this.directoryStack[this.directoryStack.length-1];if(s===void 0)throw Error(`Unable to resolve file parent for "${e.path}"`);t?this.createFileChild(s,e.basename,e.path):this.createFileChildUnchecked(s,e.basename),this.lastPreparedPath=e}recordCreatedDirectoryPath(e){this.createdDirectoriesAllExpanded&&this.initialExpandedPathSet!=null&&(this.createdDirectoryCount+=1,this.initialExpandedPathSet.has(e)||(this.createdDirectoriesAllExpanded=!1))}createFileChild(e,t,n){let r=He(this.segmentTable,t),i=this.getDirectoryIndex(e),a=i.childIdByNameId;if(a!=null&&a.get(r)!==void 0)throw Error(`Path collides with an existing entry: "${n}"`);let o=this.nodes[e];if(o===void 0)throw Error(`Unknown parent node ID: ${String(e)}`);let s=this.nodes.length;return this.nodes.push({depthAndFlags:N(P(o)+1,0),nameId:r,parentId:e,subtreeNodeCount:1,visibleSubtreeCount:1}),a?.set(r,s),M(i,s),s}createFileChildUnchecked(e,t){let n=He(this.segmentTable,t),r=this.getDirectoryIndex(e),i=this.nodes[e];if(i===void 0)throw Error(`Unknown parent node ID: ${String(e)}`);let a=this.nodes.length;return this.nodes.push({depthAndFlags:N(P(i)+1,0),nameId:n,parentId:e,subtreeNodeCount:1,visibleSubtreeCount:1}),r.childIdByNameId!=null&&r.childIdByNameId.set(n,a),M(r,a),a}getOrCreateDirectoryChild(e,t){let n=He(this.segmentTable,t),r=this.getDirectoryIndex(e);if(r.childIdByNameId!=null){let e=r.childIdByNameId.get(n);if(e!==void 0){let n=this.nodes[e];if(n!=null&&!F(n))throw Error(`Path collides with an existing file while creating directory "${t}"`);return e}}let i=this.nodes[e];if(i===void 0)throw Error(`Unknown parent node ID: ${String(e)}`);let a=this.nodes.length;return this.nodes.push({depthAndFlags:N(P(i)+1,0,1),nameId:n,parentId:e,subtreeNodeCount:1,visibleSubtreeCount:1}),r.childIdByNameId!=null&&r.childIdByNameId.set(n,a),M(r,a),this.directories.set(a,j()),a}createDirectoryChild(e,t){let n=He(this.segmentTable,t),r=this.getDirectoryIndex(e),i=this.nodes[e];if(i===void 0)throw Error(`Unknown parent node ID: ${String(e)}`);let a=this.nodes.length;return this.nodes.push({depthAndFlags:N(P(i)+1,0,1),nameId:n,parentId:e,subtreeNodeCount:1,visibleSubtreeCount:1}),r.childIdByNameId!=null&&r.childIdByNameId.set(n,a),M(r,a),this.directories.set(a,j()),a}promoteDirectoryToExplicit(e,t){let n=this.nodes[e];if(n===void 0)throw Error(`Unknown directory node ID: ${String(e)}`);if(!F(n))throw Error(`Path is not a directory: "${t}"`);if(I(n,1))throw Error(`Duplicate path: "${t}"`);be(n,1)}getDirectoryIndex(e){let t=this.directories.get(e);if(t!==void 0)return t;throw Error(`Unknown directory child index for node ${String(e)}`)}buildPresortedFinish(e){let t=this.nodes,n=this.directories;n.set(0,ie());let r=-1,i=null;for(let e=1;e<t.length;e++){let a=t[e];if(a==null)continue;if(F(a)){let t=ie();n.set(e,t),r=e,i=t}let o;a.parentId===r?o=i:(o=n.get(a.parentId),r=a.parentId,i=o??null),o?.childIds.push(e)}if(!e)for(let e=t.length-1;e>=1;e--){let n=t[e];if(n==null)continue;let r=t[n.parentId];r!=null&&(r.subtreeNodeCount+=n.subtreeNodeCount,r.visibleSubtreeCount+=n.visibleSubtreeCount)}}buildDirectoryIndexes(){let e=this.nodes;for(let t=1;t<e.length;t++){let n=e[t];if(n==null)continue;F(n)&&this.directories.set(t,j());let r=this.directories.get(n.parentId);r!=null&&(r.childIdByNameId!=null&&r.childIdByNameId.set(n.nameId,t),M(r,t))}}computeSubtreeCounts(e){let t=this.nodes[e];if(t===void 0)throw Error(`Unknown node ID: ${String(e)}`);if(!F(t))return t.subtreeNodeCount=1,t.visibleSubtreeCount=1,1;let n=this.getDirectoryIndex(e),r=1;for(let e of n.childIds)r+=this.computeSubtreeCounts(e);return ce(this.nodes,n),t.subtreeNodeCount=r,t.visibleSubtreeCount=r,r}};function st(e,t=`closed`,n=null){let r=lt(t);return{activeNodeCount:e.nodes.length-1,collapsedDirectoryIds:new Set,collapseNewDirectoriesByDefault:!1,defaultExpansion:r,directoriesOpenByDefault:r===`open`,hasCollapsedDirectoryOverrides:!1,directoryLoadInfoById:new Map,expandedDirectoryIds:new Set,instrumentation:n,listeners:new Map,pathCacheByNodeId:new Map([[e.rootId,{path:``,version:0}]]),pathCacheVersion:0,snapshot:e,transactionStack:[]}}function ct(){return{affectedAncestorIds:new Set,affectedNodeIds:new Set,events:[]}}function lt(e){if(typeof e!=`number`)return e;if(!Number.isInteger(e)||e<0)throw Error(`initialExpansion must be "open", "closed", or a non-negative integer depth. Received: ${String(e)}`);return e}function ut(e,t){return I(t,2)||e.defaultExpansion===`open`?!0:e.defaultExpansion!==`closed`&&P(t)<=e.defaultExpansion}function z(e,t,n=e.snapshot.nodes[t]){return n==null||!F(n)?!1:e.directoriesOpenByDefault&&!e.hasCollapsedDirectoryOverrides?!0:e.collapsedDirectoryIds.has(t)?!1:e.expandedDirectoryIds.has(t)?!0:ut(e,n)}function dt(e,t,n,r=e.snapshot.nodes[t]){if(r==null||!F(r))return;let i=ut(e,r);if(n){if(i){e.collapsedDirectoryIds.delete(t),e.hasCollapsedDirectoryOverrides=e.collapsedDirectoryIds.size>0;return}e.expandedDirectoryIds.add(t)}else i?(e.collapsedDirectoryIds.add(t),e.hasCollapsedDirectoryOverrides=!0):e.expandedDirectoryIds.delete(t)}function ft(e,t){let n=e.directoryLoadInfoById.get(t);if(n!=null)return n;let r={activeAttemptId:null,errorMessage:null,nextAttemptId:1,state:`loaded`};return e.directoryLoadInfoById.set(t,r),r}function B(e,t){return e.directoryLoadInfoById.get(t)?.state??`loaded`}function V(e,t){let n=ft(e,t);if(n.state===`loading`&&n.activeAttemptId!=null)return{attemptId:n.activeAttemptId,nodeId:t,reused:!0};let r=n.nextAttemptId;return n.activeAttemptId=r,n.errorMessage=null,n.nextAttemptId+=1,n.state=`loading`,{attemptId:r,nodeId:t,reused:!1}}function pt(e,t){let n=ft(e,t);n.activeAttemptId=null,n.errorMessage=null,n.state=`unloaded`}function mt(e,t,n){let r=e.directoryLoadInfoById.get(t);return r==null||r.activeAttemptId!==n?!1:(r.activeAttemptId=null,r.errorMessage=null,r.state=`loaded`,!0)}function ht(e,t,n){return e.directoryLoadInfoById.get(t)?.activeAttemptId===n}function gt(e,t,n,r){let i=e.directoryLoadInfoById.get(t);return i==null||i.activeAttemptId!==n?!1:(i.activeAttemptId=null,i.errorMessage=r??null,i.state=`error`,!0)}function _t(e,t){e.directoryLoadInfoById.delete(t)}function vt(e,t,n){let r=n,i=e.listeners.get(t);return i==null?e.listeners.set(t,new Set([r])):i.add(r),()=>{let n=e.listeners.get(t);n!=null&&(n.delete(r),n.size===0&&e.listeners.delete(t))}}function yt(e){return{affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],canonicalChanged:!0,operation:`add`,path:e.path,projectionChanged:e.projectionChanged,visibleCountDelta:null}}function bt(e){return{affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],canonicalChanged:!0,operation:`remove`,path:e.path,projectionChanged:e.projectionChanged,recursive:e.recursive,visibleCountDelta:null}}function xt(e){return{affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],canonicalChanged:!0,from:e.from,operation:`move`,projectionChanged:e.projectionChanged,to:e.to,visibleCountDelta:null}}function H(e){return{affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],canonicalChanged:!1,operation:`expand`,path:e.path,projectionChanged:!0,visibleCountDelta:null}}function St(e){return{affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],canonicalChanged:!1,operation:`collapse`,path:e.path,projectionChanged:!0,visibleCountDelta:null}}function U(e){return{affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],canonicalChanged:!1,operation:`mark-directory-unloaded`,path:e.path,projectionChanged:e.projectionChanged,visibleCountDelta:null}}function Ct(e){return{affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],attemptId:e.attemptId,canonicalChanged:!1,operation:`begin-child-load`,path:e.path,projectionChanged:e.projectionChanged,reused:e.reused,visibleCountDelta:null}}function wt(e){return{affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],attemptId:e.attemptId,canonicalChanged:e.childEvents.some(e=>e.canonicalChanged),childEvents:e.childEvents,operation:`apply-child-patch`,path:e.path,projectionChanged:e.projectionChanged,visibleCountDelta:null}}function Tt(e){return{affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],attemptId:e.attemptId,canonicalChanged:!1,operation:`complete-child-load`,path:e.path,projectionChanged:e.projectionChanged,stale:e.stale,visibleCountDelta:null}}function Et(e){return{affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],attemptId:e.attemptId,canonicalChanged:!1,errorMessage:e.errorMessage,operation:`fail-child-load`,path:e.path,projectionChanged:e.projectionChanged,stale:e.stale,visibleCountDelta:null}}function Dt(e){return{activeNodeCountAfter:e.activeNodeCountAfter,activeNodeCountBefore:e.activeNodeCountBefore,affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],cachedPathEntryCountAfter:e.cachedPathEntryCountAfter,cachedPathEntryCountBefore:e.cachedPathEntryCountBefore,canonicalChanged:!1,idsPreserved:e.idsPreserved,loadInfoEntryCountAfter:e.loadInfoEntryCountAfter,loadInfoEntryCountBefore:e.loadInfoEntryCountBefore,mode:e.mode,operation:`cleanup`,projectionChanged:e.projectionChanged,reclaimedCachedPathEntryCount:e.reclaimedCachedPathEntryCount,reclaimedLoadInfoEntryCount:e.reclaimedLoadInfoEntryCount,reclaimedNodeSlotCount:e.reclaimedNodeSlotCount,reclaimedSegmentCount:e.reclaimedSegmentCount,segmentCountAfter:e.segmentCountAfter,segmentCountBefore:e.segmentCountBefore,totalNodeSlotCountAfter:e.totalNodeSlotCountAfter,totalNodeSlotCountBefore:e.totalNodeSlotCountBefore,visibleCountDelta:null}}function W(e,t,n){return{...n,visibleCountDelta:Rt(e)-t}}function Ot(e,t){let n=Rt(e),r=ct();e.transactionStack.push(r);try{t()}catch(t){throw jt(e,r,!1),t}jt(e,r,!0,Rt(e)-n)}function kt(e,t){let n=e.instrumentation;n==null?At(e,t):L(n,`store.events.record`,()=>At(e,t))}function At(e,t){let n=e.transactionStack[e.transactionStack.length-1]??null;n==null?It(e,t):(n.events.push(t),Ft(n,t))}function jt(e,t,n,r=null){if(e.transactionStack.pop()!==t)throw Error(`Transaction stack underflow`);if(!n)return;let i=e.transactionStack[e.transactionStack.length-1]??null;if(i!=null){let n=e.instrumentation;n==null?Pt(i,t):L(n,`store.events.batch.merge`,()=>Pt(i,t));return}let a=Mt(t,r),o=e.instrumentation;o==null?It(e,a):L(o,`store.events.batch.commit`,()=>It(e,a))}function Mt(e,t){return{affectedAncestorIds:[...e.affectedAncestorIds],affectedNodeIds:[...e.affectedNodeIds],canonicalChanged:e.events.some(e=>e.canonicalChanged),events:[...e.events],operation:`batch`,projectionChanged:e.events.some(e=>e.projectionChanged),visibleCountDelta:t}}function Nt(e,t){for(let n of t.affectedAncestorIds)e.affectedAncestorIds.add(n);for(let n of t.affectedNodeIds)e.affectedNodeIds.add(n)}function Pt(e,t){for(let n of t.events)e.events.push(n);Nt(e,t)}function Ft(e,t){for(let n of t.affectedNodeIds)e.affectedNodeIds.add(n);for(let n of t.affectedAncestorIds)e.affectedAncestorIds.add(n)}function It(e,t){let n=e.instrumentation;n==null?Lt(e,t):L(n,`store.events.emit`,()=>Lt(e,t))}function Lt(e,t){e.listeners.get(t.operation)?.forEach(e=>e(t)),e.listeners.get(`*`)?.forEach(e=>e(t))}function Rt(e){return e.snapshot.nodes[e.snapshot.rootId]?.visibleSubtreeCount??0}function zt(e,t){if(e.snapshot.options.flattenEmptyDirectories!==!0)return null;let n=e.snapshot.nodes[t];if(n==null||!F(n)||I(n,2))return null;let r=e.snapshot.directories.get(t);if(r==null||r.childIds.length!==1)return null;let i=r.childIds[0];if(i==null)return null;let a=e.snapshot.nodes[i];return a==null||!F(a)?null:i}function Bt(e,t){let n=t;for(;;){let t=zt(e,n);if(t==null)return n;n=t}}function Vt(e,t){let n=[t],r=t;for(;;){let t=zt(e,r);if(t==null)return n;n.push(t),r=t}}function Ht(e,t){let n=t==null?e.snapshot.rootId:Zt(e,t);return n==null?[]:$t(e,n)}function Ut(e,t){let n=ze(t),r=n.isDirectory?n.segments:n.segments.slice(0,-1),i=hn(e,mn(e,r)),{createdNodeIds:a,directoryId:o}=en(e,r),s=new Set(a),c=o;if(n.isDirectory){let n=q(e,o);if(I(n,1))throw Error(`Path already exists: "${t}"`);be(n,1),e.pathCacheByNodeId.set(o,{path:t,version:e.pathCacheVersion}),s.add(o)}else c=nn(e,o,n.basename),s.add(c);Jt(e,o);let l=hn(e,o);return yt({affectedAncestorIds:Xt(e,c),affectedNodeIds:[...s],path:t,projectionChanged:gn(i,l)})}function Wt(e,t,n){let r=Zt(e,t);if(r==null)throw Error(`Path does not exist: "${t}"`);let i=q(e,r);if(I(i,2))throw Error(`The root node cannot be removed`);if(F(i)&&K(e,r).childIds.length>0&&n.recursive!==!0)throw Error(`Cannot remove a non-empty directory without recursive: "${t}"`);let a=i.parentId,o=hn(e,a),s=fn(e,r);on(e,a,r,i.nameId),pn(e,a),Jt(e,a);let c=hn(e,a);return bt({affectedAncestorIds:Xt(e,a),affectedNodeIds:s,path:t,projectionChanged:gn(o,c),recursive:n.recursive===!0})}function Gt(e,t,n,r){let i=Zt(e,t);if(i==null)throw Error(`Source path does not exist: "${t}"`);let a=q(e,i);if(I(a,2))throw Error(`The root node cannot be moved`);let o=r.collision??`error`,s=un(e,i,n),c=hn(e,a.parentId),l=hn(e,s.parentId),u=Ue(e.snapshot.segmentTable,a.nameId),d=He(e.snapshot.segmentTable,s.basename);if(s.parentId===a.parentId&&u===s.basename)return null;if(F(a)&&bn(e,i,s.parentId))throw Error(`Cannot move a directory into one of its descendants`);let f=ae(e.snapshot.nodes,K(e,s.parentId)).get(d),p=s.existingNodeId??f??null;if(p!=null&&p!==i&&dn(e,p,o,ve(a))===`skip`)return null;let m=a.parentId;on(e,m,i,a.nameId),a.parentId=s.parentId,a.nameId=d,e.pathCacheByNodeId.delete(i),yn(e,i),an(e,s.parentId,i),pn(e,m),e.pathCacheVersion++,Jt(e,m),s.parentId!==m&&Jt(e,s.parentId);let h=hn(e,m),g=hn(e,s.parentId);return xt({affectedAncestorIds:[...new Set([...Xt(e,m),...Xt(e,s.parentId)])],affectedNodeIds:[i],from:t,projectionChanged:_n([c,l],[h,g]),to:G(e,i)})}function Kt(e,t){let n=e.pathCacheByNodeId.get(t);return n!=null&&n.version===e.pathCacheVersion?n.path:null}function qt(e,t,n){return e.pathCacheByNodeId.set(t,{path:n,version:e.pathCacheVersion}),n}function G(e,t){let n=q(e,t),r=Kt(e,t);if(r!=null)return r;if(I(n,2))return qt(e,t,``);let i=G(e,n.parentId),a=Ue(e.snapshot.segmentTable,n.nameId),o=i.length===0?a:`${i}${a}`;return qt(e,t,F(n)?`${o}/`:o)}function Jt(e,t){let n=e.instrumentation;n==null?Sn(e,t):L(n,`store.recomputeCountsUpwardFrom`,()=>Sn(e,t))}function Yt(e,t){let n=[[t,0]],{nodes:r,directories:i}=e.snapshot;for(;n.length>0;){let t=n[n.length-1],a=t[0],o=r[a];if(o==null||!F(o)){xn(e,a,o,!0),n.pop();continue}let s=i.get(a);if(s==null||t[1]>=s.childIds.length){xn(e,a,o,!0),n.pop();continue}let c=s.childIds[t[1]++];n.push([c,0])}}function Xt(e,t){let n=[],r=t;for(;r!=null;){let t=q(e,r);if(n.push(r),r===e.snapshot.rootId)break;r=t.parentId}return n}function Zt(e,t){if(t.length===0)return e.snapshot.rootId;let n=Be(t);return Qt(e,n.segments,n.requiresDirectory)}function Qt(e,t,n){let r=e.snapshot.rootId;for(let n of t){let t=e.snapshot.segmentTable.idByValue.get(n);if(t===void 0)return null;let i=K(e,r),a=ae(e.snapshot.nodes,i).get(t);if(a===void 0)return null;r=a}let i=q(e,r);return n&&!F(i)?null:r}function K(e,t){let n=e.snapshot.directories.get(t);if(n===void 0)throw Error(`Unknown directory child index for node ${String(t)}`);return n}function q(e,t){let n=e.snapshot.nodes[t];if(n===void 0||I(n,4))throw Error(`Unknown node ID: ${String(t)}`);return n}function $t(e,t){let n=e.snapshot.nodes[t];if(n===void 0||I(n,4))return[];if(!F(n))return[G(e,t)];if(K(e,t).childIds.length===0)return I(n,1)&&!I(n,2)?[G(e,t)]:[];let r=[],i=[{childIndex:0,nodeId:t}];for(;i.length>0;){let t=i[i.length-1];if(t==null)break;let n=e.snapshot.nodes[t.nodeId];if(n===void 0||I(n,4)){i.pop();continue}if(!F(n)){r.push(G(e,t.nodeId)),i.pop();continue}let a=K(e,t.nodeId);if(a.childIds.length===0){I(n,1)&&!I(n,2)&&r.push(G(e,t.nodeId)),i.pop();continue}let o=a.childIds[t.childIndex];o==null?i.pop():(t.childIndex++,i.push({childIndex:0,nodeId:o}))}return r}function en(e,t){let n=[],r=e.snapshot.rootId;for(let i of t){let t=He(e.snapshot.segmentTable,i),a=K(e,r),o=ae(e.snapshot.nodes,a).get(t);if(o!==void 0){if(!F(q(e,o)))throw Error(`Cannot create a directory that collides with an existing file: "${i}"`);r=o}else r=tn(e,r,t),n.push(r)}return{createdNodeIds:n,directoryId:r}}function tn(e,t,n){let r=q(e,t),i=e.snapshot.nodes.length;return e.snapshot.nodes.push({depthAndFlags:N(P(r)+1,0,1),nameId:n,parentId:t,subtreeNodeCount:1,visibleSubtreeCount:1}),e.snapshot.directories.set(i,j()),an(e,t,i),e.collapseNewDirectoriesByDefault&&(e.collapsedDirectoryIds.add(i),e.hasCollapsedDirectoryOverrides=!0),e.activeNodeCount++,i}function nn(e,t,n){let r=He(e.snapshot.segmentTable,n),i=K(e,t);if(ae(e.snapshot.nodes,i).has(r))throw Error(`Path already exists: "${wn(e,t,n)}"`);let a=q(e,t),o=e.snapshot.nodes.length;return e.snapshot.nodes.push({depthAndFlags:N(P(a)+1,0),nameId:r,parentId:t,subtreeNodeCount:1,visibleSubtreeCount:1}),an(e,t,o),e.activeNodeCount++,o}function rn(e,t,n){let r=0,i=t.childIds.length;for(;r<i;){let a=r+i>>>1,o=t.childIds[a];o==null||sn(e,n,o)<0?i=a:r=a+1}return r}function an(e,t,n){let r=K(e,t),i=q(e,n);ae(e.snapshot.nodes,r).set(i.nameId,n),le(r,n,i.subtreeNodeCount,i.visibleSubtreeCount);let a=rn(e,r,n);r.childIds.splice(a,0,n),se(r,a),fe(e.snapshot.nodes,r)}function on(e,t,n,r){let i=K(e,t),a=oe(i),o=a.get(n)??-1;ae(e.snapshot.nodes,i).delete(r),a.delete(n);let s=e.snapshot.nodes[n];s!=null&&le(i,n,-s.subtreeNodeCount,-s.visibleSubtreeCount),o>=0&&(i.childIds.splice(o,1),se(i,o),fe(e.snapshot.nodes,i))}function sn(e,t,n){let r=e.snapshot.options.sort;return r==="default"?cn(e,t,n):r(ln(e,t),ln(e,n))}function cn(e,t,n){let r=q(e,t),i=q(e,n),a=F(r);if(a!==F(i))return a?-1:1;let o=R(Ie(e.snapshot.segmentTable,r.nameId),Ie(e.snapshot.segmentTable,i.nameId));if(o!==0)return o;let s=Ue(e.snapshot.segmentTable,r.nameId),c=Ue(e.snapshot.segmentTable,i.nameId);return s===c?t<n?-1:1:s<c?-1:1}function ln(e,t){let n=q(e,t),r=G(e,t),i=F(n),a=i?r.slice(0,-1):r;return{basename:Ue(e.snapshot.segmentTable,n.nameId),depth:P(n),isDirectory:i,path:r,segments:a.length===0?[]:a.split(`/`)}}function un(e,t,n){let r=q(e,t),i=Zt(e,n);if(i!=null){let t=q(e,i);if(F(t))return{basename:Ue(e.snapshot.segmentTable,r.nameId),existingNodeId:null,parentId:i};let a=Be(n).segments;return{basename:a[a.length-1]??``,existingNodeId:i,parentId:t.parentId}}let a=Be(n),o=a.segments[a.segments.length-1]??``,s=a.segments.slice(0,-1),c=s.length===0?e.snapshot.rootId:Qt(e,s,!0);if(c==null)throw Error(`Destination parent does not exist: "${n}"`);return{basename:o,existingNodeId:null,parentId:c}}function dn(e,t,n,r){if(n===`skip`)return`skip`;if(n===`error`)throw Error(`Destination already exists: "${G(e,t)}"`);let i=q(e,t);if(ve(i)!==r)throw Error(`replace collision requires the same source and destination kinds`);if(F(i)&&K(e,t).childIds.length>0)throw Error(`replace collision does not support non-empty directories`);let a=i.parentId,o=i.nameId;return fn(e,t),on(e,a,t,o),pn(e,a),Jt(e,a),`handled`}function fn(e,t){let n=[],r=[{nodeId:t,visitedChildren:!1}];for(;r.length>0;){let t=r.pop();if(t==null)break;let i=q(e,t.nodeId);if(t.visitedChildren||!F(i)){F(i)&&e.snapshot.directories.delete(t.nodeId),be(i,4),e.pathCacheByNodeId.delete(t.nodeId),e.collapsedDirectoryIds.delete(t.nodeId)&&(e.hasCollapsedDirectoryOverrides=e.collapsedDirectoryIds.size>0),e.expandedDirectoryIds.delete(t.nodeId),_t(e,t.nodeId),e.activeNodeCount--,n.push(t.nodeId);continue}r.push({nodeId:t.nodeId,visitedChildren:!0});let a=K(e,t.nodeId);for(let e=a.childIds.length-1;e>=0;e--){let t=a.childIds[e];t!=null&&r.push({nodeId:t,visitedChildren:!1})}}return n}function pn(e,t){let n=t;for(;n!=null;){let t=q(e,n);if(!F(t)||I(t,2)||K(e,n).childIds.length>0)return;be(t,1),n=t.parentId===n?null:t.parentId}}function mn(e,t){let n=e.snapshot.rootId;for(let r of t){let t=e.snapshot.segmentTable.idByValue.get(r);if(t==null)break;let i=ae(e.snapshot.nodes,K(e,n)).get(t);if(i==null||!F(q(e,i)))break;n=i}return n}function hn(e,t){let n=vn(e,t);if(n==null)return null;let r=Bt(e,n),i=q(e,r),a=n===r?null:Vt(e,n).map(t=>G(e,t));return JSON.stringify({flattenedSegmentPaths:a,hasChildren:K(e,r).childIds.length>0,path:G(e,r),terminalKind:ve(i)})}function gn(e,t){return _n([e],[t])}function _n(e,t){for(let n=0;n<e.length;n+=1){let r=e[n],i=t[n];if(r==null||i==null||r!==i)return!0}return!1}function vn(e,t){let n=t;for(;n!=null;){let t=q(e,n);if(!F(t)||I(t,2))return null;if(!z(e,n,t))return n;n=t.parentId}return null}function yn(e,t){let n=q(e,t);if(xe(n,(t===e.snapshot.rootId?-1:P(q(e,n.parentId)))+1),!F(n))return;let r=K(e,t);for(let t of r.childIds)yn(e,t)}function bn(e,t,n){let r=n;for(;r!=null;){if(r===t)return!0;let n=q(e,r);if(r===e.snapshot.rootId)return!1;r=n.parentId}return!1}function xn(e,t,n=q(e,t),r=!1){let i=e.instrumentation;i==null?Cn(e,t,n,r):L(i,`store.recomputeNodeCounts`,()=>Cn(e,t,n,r))}function Sn(e,t){let n=t;for(;n!=null;){let t=q(e,n),r=t.subtreeNodeCount,i=t.visibleSubtreeCount;if(xn(e,n,t),n===e.snapshot.rootId)return;let a=t.subtreeNodeCount-r,o=t.visibleSubtreeCount-i,s=t.parentId;(a!==0||o!==0)&&le(K(e,s),n,a,o),n=s}}function Cn(e,t,n,r){if(!F(n)){n.subtreeNodeCount=1,n.visibleSubtreeCount=1;return}let i=K(e,t);if(r){let t=e.instrumentation;t==null?ce(e.snapshot.nodes,i):L(t,`store.recomputeNodeCounts.rebuildChildAggregates`,()=>ce(e.snapshot.nodes,i))}let a=1+i.totalChildSubtreeNodeCount,o=i.totalChildVisibleSubtreeCount;n.subtreeNodeCount=a,n.visibleSubtreeCount=I(n,2)?o:zt(e,t)==null?z(e,t,n)?1+o:1:o}function wn(e,t,n){let r=G(e,t);return r.length===0?n:`${r}${n}`}function Tn(e){return e!=null&&!I(e,4)}function En(e,t){let n=e.snapshot.nodes[t];return!Tn(n)||!F(n)||I(n,2)?null:n}function Dn(e){let t=0;for(let[n,r]of e.pathCacheByNodeId)r.version===e.pathCacheVersion&&Tn(e.snapshot.nodes[n])&&(t+=1);return t}function On(e){return Math.max(0,e.valueById.length-1)}function kn(e){return{activeNodeCount:e.activeNodeCount,cachedPathEntryCount:Dn(e),loadInfoEntryCount:e.directoryLoadInfoById.size,segmentCount:On(e.snapshot.segmentTable),totalNodeSlotCount:Math.max(0,e.snapshot.nodes.length-1)}}function An(e,t,n,r){return{activeNodeCountAfter:r.activeNodeCount,activeNodeCountBefore:n.activeNodeCount,cachedPathEntryCountAfter:r.cachedPathEntryCount,cachedPathEntryCountBefore:n.cachedPathEntryCount,idsPreserved:t,loadInfoEntryCountAfter:r.loadInfoEntryCount,loadInfoEntryCountBefore:n.loadInfoEntryCount,mode:e,reclaimedCachedPathEntryCount:n.cachedPathEntryCount-r.cachedPathEntryCount,reclaimedLoadInfoEntryCount:n.loadInfoEntryCount-r.loadInfoEntryCount,reclaimedNodeSlotCount:n.totalNodeSlotCount-r.totalNodeSlotCount,reclaimedSegmentCount:n.segmentCount-r.segmentCount,segmentCountAfter:r.segmentCount,segmentCountBefore:n.segmentCount,totalNodeSlotCountAfter:r.totalNodeSlotCount,totalNodeSlotCountBefore:n.totalNodeSlotCount}}function jn(e){let t=[],n=[];for(let n of e.collapsedDirectoryIds)En(e,n)!=null&&t.push(G(e,n));for(let t of e.expandedDirectoryIds)En(e,t)!=null&&n.push(G(e,t));return{collapsedPaths:t,expandedPaths:n}}function Mn(e){let t=[];for(let[n,r]of e.directoryLoadInfoById)En(e,n)!=null&&B(e,n)!==`loaded`&&t.push({info:{activeAttemptId:null,errorMessage:r.errorMessage,nextAttemptId:r.nextAttemptId,state:r.state},path:G(e,n)});return t}function Nn(e,t){e.collapsedDirectoryIds.clear(),e.hasCollapsedDirectoryOverrides=!1,e.expandedDirectoryIds.clear();for(let n of t.expandedPaths){let t=Zt(e,n);t!=null&&dt(e,t,!0,q(e,t))}for(let n of t.collapsedPaths){let t=Zt(e,n);t!=null&&dt(e,t,!1,q(e,t))}}function Pn(e,t){e.directoryLoadInfoById.clear();for(let n of t){let t=Zt(e,n.path);t!=null&&En(e,t)!=null&&e.directoryLoadInfoById.set(t,{activeAttemptId:null,errorMessage:n.info.errorMessage,nextAttemptId:n.info.nextAttemptId,state:n.info.state})}}function Fn(e){e.pathCacheVersion+=1,e.pathCacheByNodeId.clear(),e.pathCacheByNodeId.set(e.snapshot.rootId,{path:``,version:e.pathCacheVersion})}function In(e){let t=e.snapshot.segmentTable,n=Ve();for(let r of e.snapshot.nodes)Tn(r)&&(r.nameId=I(r,2)?0:He(n,Ue(t,r.nameId)));e.snapshot.segmentTable=n}function Ln(e){for(let[t,n]of e.snapshot.directories){let r=e.snapshot.nodes[t];if(!Tn(r)||!F(r)){e.snapshot.directories.delete(t);continue}let i=n.childIds.filter(n=>{let r=e.snapshot.nodes[n];return Tn(r)&&r.parentId===t});n.childIds=i,n.childIdByNameId=new Map(i.map(t=>[q(e,t).nameId,t])),n.childPositionById=new Map(i.map((e,t)=>[e,t])),ce(e.snapshot.nodes,n)}}function Rn(e){let t=e.snapshot.nodes.length-1;for(;t>e.snapshot.rootId&&!Tn(e.snapshot.nodes[t]);)--t;e.snapshot.nodes.length=t+1}function zn(e){let t=jn(e),n=Mn(e);L(e.instrumentation,`store.cleanup.stable.clearPathCaches`,()=>Fn(e)),L(e.instrumentation,`store.cleanup.stable.rebuildSegmentTable`,()=>In(e)),L(e.instrumentation,`store.cleanup.stable.rebuildDirectoryIndexes`,()=>Ln(e)),L(e.instrumentation,`store.cleanup.stable.trimTrailingRemovedNodeSlots`,()=>Rn(e)),L(e.instrumentation,`store.cleanup.stable.restoreExpansionOverrides`,()=>Nn(e,t)),L(e.instrumentation,`store.cleanup.stable.restoreDirectoryLoadInfos`,()=>Pn(e,n)),L(e.instrumentation,`store.cleanup.stable.recomputeCounts`,()=>Yt(e,e.snapshot.rootId))}function Bn(e){let t=jn(e),n=Mn(e),r=L(e.instrumentation,`store.cleanup.aggressive.listPaths`,()=>Ht(e)),i=Ce({...e.snapshot.options},e.instrumentation),a=L(e.instrumentation,`store.cleanup.aggressive.rebuildSnapshot`,()=>{let e=new ot(i);return e.appendPaths(r),e.finish()});e.snapshot=a,e.activeNodeCount=a.nodes.length-1,e.pathCacheByNodeId=new Map([[a.rootId,{path:``,version:0}]]),e.pathCacheVersion=0,L(e.instrumentation,`store.cleanup.aggressive.restoreExpansionOverrides`,()=>Nn(e,t)),L(e.instrumentation,`store.cleanup.aggressive.restoreDirectoryLoadInfos`,()=>Pn(e,n)),L(e.instrumentation,`store.cleanup.aggressive.recomputeCounts`,()=>Yt(e,e.snapshot.rootId))}function Vn(e){for(let t of e.directoryLoadInfoById.values())if(t.state===`loading`&&t.activeAttemptId!=null)return!0;return!1}function Hn(e,t){let n=kn(e);t===`stable`?L(e.instrumentation,`store.cleanup.stable`,()=>zn(e)):L(e.instrumentation,`store.cleanup.aggressive`,()=>Bn(e));let r=kn(e);return An(t,t===`stable`,n,r)}var Un=64;function Wn(e,t){let n=t+2;if(n<=e.length)return e;let r=e.length;for(;r<n;)r*=2;let i=new Int32Array(r);return i.fill(-1),i.set(e),i}function J(e){return q(e,e.snapshot.rootId).visibleSubtreeCount}function Gn(e,t,n,r){let i=q(e,t.terminalNodeId),a=Math.max(1,i.visibleSubtreeCount);return Math.min(r-1,n+a-1)}function Kn(e,t,n,r){return{ancestorPaths:r,index:t.index,posInSet:t.posInSet,row:dr(e,t.cursor),setSize:t.setSize,subtreeEndIndex:Gn(e,t.cursor,t.index,n)}}function qn(e,t,n,r,i,a){let o=K(e,t),{childIndex:s,childVisibleIndex:c,localVisibleIndex:l}=ue(e.snapshot.nodes,o,n),u=o.childIds[s];if(u==null)throw Error(`Visible index ${String(n)} is out of range`);return Jn(e,u,l,r+c,i+1,s,o.childIds.length,a)}function Jn(e,t,n,r,i,a,o,s){if(!F(q(e,t))){if(n===0)return{ancestors:s,cursor:{headNodeId:t,terminalNodeId:t,visibleDepth:i},index:r,posInSet:a,setSize:o};throw Error(`Visible index ${String(n)} is out of range for file`)}let c=ar(e,t,i);if(n===0)return{ancestors:s,cursor:c,index:r,posInSet:a,setSize:o};let l=q(e,c.terminalNodeId);if(!F(l)||!z(e,c.terminalNodeId,l))throw Error(`Visible index ${String(n)} is out of range for collapsed directory`);return qn(e,c.terminalNodeId,n-1,r+1,c.visibleDepth,[...s,{cursor:c,index:r,posInSet:a,setSize:o}])}function Yn(e,t){let n=J(e);if(t<0||t>=n)return null;let r=qn(e,e.snapshot.rootId,t,0,-1,[]),i=r.ancestors.map(t=>G(e,t.cursor.terminalNodeId)),a=null;return{ancestorPaths:i,get ancestorRows(){if(a!=null)return a;let t=[],i=[];for(let a of r.ancestors){let r=Kn(e,a,n,[...i]);t.push(r),i.push(r.row.path)}return a=t,a},index:r.index,posInSet:r.posInSet,row:dr(e,r.cursor),setSize:r.setSize,subtreeEndIndex:Gn(e,r.cursor,r.index,n)}}function Xn(e,t,n){let r=e.instrumentation,i=J(e);if(i<=0||n<t)return[];let a=Math.max(0,Math.min(t,i-1)),o=Math.max(a,Math.min(n,i-1));if(r==null){if(a===0)return ur(e,o+1);let t=[],n=nr(e,a);for(let r=a;r<=o&&n!=null;r++){let r=dr(e,n);t.push(r),n=sr(e,n)}return t}let s=[],c=0,l=0,u=L(r,`store.getVisibleSlice.selectFirstRow`,()=>nr(e,a));for(let t=a;t<=o&&u!=null;t++){let t=L(r,`store.getVisibleSlice.materializeRow`,()=>dr(e,u));s.push(t),t.isFlattened&&(c++,l+=t.flattenedSegments?.length??0),u=L(r,`store.getVisibleSlice.advanceCursor`,()=>sr(e,u))}return Te(r,`workload.visibleRowsRead`,s.length),Te(r,`workload.flattenedRowsRead`,c),Te(r,`workload.flattenedSegmentsRead`,l),s}function Zn(e,t=J(e)){let n=e.instrumentation;return n==null?lr(e,t):L(n,`store.getVisibleTreeProjection`,()=>lr(e,t))}function Qn(e){return cr(Zn(e))}function $n(e,t){let n=Zt(e,t);if(n==null||n===e.snapshot.rootId||F(q(e,n))&&Bt(e,n)!==n)return null;let r=0,i=n,{nodes:a,rootId:o}=e.snapshot;for(;i!==o;){let t=q(e,i).parentId,n=K(e,t),s=oe(n).get(i);if(s==null)throw Error(`Child ${String(i)} was not found in its parent index`);if(r+=de(a,n,s),t!==o){let n=q(e,t),a=zt(e,t);if(!z(e,t,n)&&a!==i)return null;Bt(e,t)===t&&(r+=1)}i=t}return r}function er(e,t){let n=Zt(e,t);if(n==null)throw Error(`Path does not exist: "${t}"`);let r=q(e,n);if(!F(r))throw Error(`Path is not a directory: "${t}"`);return z(e,n,r)?null:(dt(e,n,!0,r),Jt(e,n),H({affectedAncestorIds:Xt(e,n),affectedNodeIds:[n],path:t,projectionChanged:!0}))}function tr(e,t){let n=Zt(e,t);if(n==null)throw Error(`Path does not exist: "${t}"`);let r=q(e,n);if(!F(r))throw Error(`Path is not a directory: "${t}"`);return z(e,n,r)?(dt(e,n,!1,r),Jt(e,n),St({affectedAncestorIds:Xt(e,n),affectedNodeIds:[n],path:t,projectionChanged:!0})):null}function nr(e,t){return t<0||t>=J(e)?null:rr(e,e.snapshot.rootId,t,-1)}function rr(e,t,n,r){let i=K(e,t),a=e.instrumentation,{childIndex:o,localVisibleIndex:s}=a==null?ue(e.snapshot.nodes,i,n):L(a,`store.getVisibleSlice.selectChildIndex`,()=>ue(e.snapshot.nodes,i,n)),c=i.childIds[o];if(c!=null)return ir(e,c,s,r+1);throw Error(`Visible index ${String(n)} is out of range`)}function ir(e,t,n,r){if(!F(q(e,t))){if(n===0)return{headNodeId:t,terminalNodeId:t,visibleDepth:r};throw Error(`Visible index ${String(n)} is out of range for file`)}let i=ar(e,t,r);if(n===0)return i;let a=q(e,i.terminalNodeId);if(!F(a)||!z(e,i.terminalNodeId,a))throw Error(`Visible index ${String(n)} is out of range for collapsed directory`);return rr(e,i.terminalNodeId,n-1,i.visibleDepth)}function ar(e,t,n){return F(q(e,t))?e.instrumentation==null?{headNodeId:t,terminalNodeId:Bt(e,t),visibleDepth:n}:{headNodeId:t,terminalNodeId:L(e.instrumentation,`store.getVisibleSlice.flatten.resolveTerminalDirectory`,()=>Bt(e,t)),visibleDepth:n}:{headNodeId:t,terminalNodeId:t,visibleDepth:n}}function or(e,t){let n=q(e,t);if(!F(n))return!0;let r=n.parentId;return r===e.snapshot.rootId||zt(e,r)!==t}function sr(e,t){let n=q(e,t.terminalNodeId);if(F(n)){let r=K(e,t.terminalNodeId);if(z(e,t.terminalNodeId,n)&&r.childIds.length>0){let n=r.childIds[0];return n==null?null:ir(e,n,0,t.visibleDepth+1)}}let r=t.terminalNodeId,i=t.visibleDepth;for(;;){let t=q(e,r);if(r===e.snapshot.rootId)return null;let n=t.parentId,a=K(e,n),o=oe(a).get(r)??-1;if(o<0)throw Error(`Child ${String(r)} was not found in its parent index`);let s=a.childIds[o+1]??null;if(s!=null)return ir(e,s,0,i);or(e,r)&&i--,r=n}}function cr(e){let t=e.paths.length,n=Array(t);for(let r=0;r<t;r+=1){let t=e.getParentIndex(r);n[r]={index:r,parentPath:t>=0?e.paths[t]??null:null,path:e.paths[r]??``,posInSet:e.posInSetByIndex[r]??0,setSize:e.setSizeByIndex[r]??0}}return{getParentIndex:e.getParentIndex,rows:n,get visibleIndexByPath(){return e.visibleIndexByPath}}}function lr(e,t){let n=Array(t),r=new Int32Array(t),i=new Int32Array(t),a=new Int32Array(t),o=new Int32Array(Un);o.fill(-1);let s=0,{nodes:c,directories:l,segmentTable:u}=e.snapshot,d=[[l.get(e.snapshot.rootId),0,-1,``]],f=e.snapshot.options.flattenEmptyDirectories,p=e.pathCacheByNodeId,m=e.pathCacheVersion,h=u.valueById;for(;d.length>0&&s<t;){let t=d[d.length-1],u=t[0];if(t[1]>=u.childIds.length){d.pop();continue}let g=t[1],_=u.childIds[t[1]++],v=c[_],y=t[2]+1,b=t[3];o=Wn(o,y);let x,S=_;if(F(v))S=f?Bt(e,_):_,x=S===_?`${b}${h[v.nameId]}/`:G(e,S);else{let e=p.get(_);x=e!=null&&e.version===m?e.path:`${b}${h[v.nameId]}`}let C=o[y];r[s]=C,n[s]=x,i[s]=g,a[s]=u.childIds.length,o[y+1]=s,s+=1;let w=c[S];w!=null&&F(w)&&z(e,S,w)&&d.push([l.get(S),0,y,x])}s<t&&(n.length=s);let g=r.subarray(0,s),_=i.subarray(0,s),v=a.subarray(0,s),y=null;return{getParentIndex(e){return e<0||e>=s?-1:g[e]??-1},paths:n,posInSetByIndex:_,setSizeByIndex:v,get visibleIndexByPath(){if(y==null){y=new Map;for(let e=0;e<s;e+=1)y.set(n[e]??``,e)}return y}}}function ur(e,t){let n=Array(t),r=0,{nodes:i,directories:a,segmentTable:o}=e.snapshot,s=[[a.get(e.snapshot.rootId),0,-1]],c=o.valueById,l=e.snapshot.options.flattenEmptyDirectories,u=e.pathCacheByNodeId,d=e.pathCacheVersion;for(;s.length>0&&r<t;){let t=s[s.length-1],o=t[0];if(t[1]>=o.childIds.length){s.pop();continue}let f=o.childIds[t[1]++],p=i[f],m=t[2]+1;if(!F(p)){let t=u.get(f);n[r++]={depth:m,flattenedSegments:void 0,hasChildren:!1,id:f,isExpanded:!1,isFlattened:!1,isLoading:!1,kind:`file`,loadState:void 0,name:c[p.nameId],path:t!=null&&t.version===d?t.path:G(e,f)};continue}let h=l?Bt(e,f):f,g={headNodeId:f,terminalNodeId:h,visibleDepth:m};n[r++]=dr(e,g);let _=i[h];_!=null&&F(_)&&z(e,h,_)&&s.push([a.get(h),0,m])}return r<t&&(n.length=r),n}function dr(e,t){let n=q(e,t.terminalNodeId),r=F(n)?fr(e,t):null,i=G(e,t.terminalNodeId),a=Ue(e.snapshot.segmentTable,n.nameId),o=F(n)&&K(e,t.terminalNodeId).childIds.length>0,s=t.headNodeId!==t.terminalNodeId,c=e.instrumentation,l=s?c==null?Vt(e,t.headNodeId).map(n=>{let r=q(e,n);return{isTerminal:n===t.terminalNodeId,name:Ue(e.snapshot.segmentTable,r.nameId),nodeId:n,path:G(e,n)}}):L(c,`store.getVisibleSlice.flatten.collectSegments`,()=>Vt(e,t.headNodeId).map(n=>{let r=q(e,n);return{isTerminal:n===t.terminalNodeId,name:Ue(e.snapshot.segmentTable,r.nameId),nodeId:n,path:G(e,n)}})):void 0;return{depth:t.visibleDepth,flattenedSegments:l,hasChildren:o,id:t.terminalNodeId,isExpanded:F(n)&&z(e,t.terminalNodeId,n),isFlattened:s,isLoading:r===`loading`,kind:F(n)?`directory`:`file`,loadState:r==null||r===`loaded`?void 0:r,name:a,path:i}}function fr(e,t){if(t.headNodeId===t.terminalNodeId)return B(e,t.terminalNodeId);let n=Vt(e,t.headNodeId),r=!1,i=!1;for(let t of n){let n=B(e,t);if(n===`loading`)return`loading`;n===`error`?i=!0:n===`unloaded`&&(r=!0)}return i?`error`:r?`unloaded`:`loaded`}var pr=8;function mr(e){let{nodes:t,directories:n,rootId:r,options:i}=e,a=t.length,o=new Int32Array(a),s=new Int32Array(a),c=new Int32Array(a),l=new Int32Array(a),u=new Int32Array(a),d=new Int32Array(a),f=new Int32Array(a);for(let e=0;e<a;e+=1){let n=t[e];n!=null&&(o[e]=n.parentId,s[e]=n.nameId,c[e]=n.depthAndFlags,l[e]=n.subtreeNodeCount,u[e]=n.visibleSubtreeCount)}let p=0;for(let e of n.values())p+=e.childIds.length;let m=new Int32Array(p),h=0;for(let[e,t]of n){let n=t.childIds;d[e]=h,f[e]=n.length;for(let e=0;e<n.length;e+=1)m[h]=n[e],h+=1}return{nodeCount:a,rootId:r,flattenEmptyDirectories:i.flattenEmptyDirectories===!0,parentId:o,nameId:s,depthAndFlags:c,subtreeNodeCount:l,visibleSubtreeCount:u,childStart:d,childCount:f,childIdsFlat:m}}function hr(e){let{nodeCount:t,rootId:n,flattenEmptyDirectories:r,depthAndFlags:i,subtreeNodeCount:a,visibleSubtreeCount:o,childStart:s,childCount:c,childIdsFlat:l}=e;for(let e=t-1;e>=1;--e){if((i[e]&pr)===0)continue;let t=s[e],n=c[e],u=0,d=0;for(let e=0;e<n;e+=1){let n=l[t+e];u+=a[n],d+=o[n]}a[e]=1+u;let f;f=r&&n===1?(i[l[t]]&pr)===0?1+d:d:1+d,o[e]=f}let u=s[n],d=c[n],f=0,p=0;for(let e=0;e<d;e+=1){let t=l[u+e];f+=a[t],p+=o[t]}a[n]=1+f,o[n]=p}function gr(e){let{directories:t,nodes:n,options:r,rootId:i,presortedDirectoryNodeIds:a}=e.snapshot,o=r.flattenEmptyDirectories===!0,s=e=>{let r=n[e];if(r==null||!F(r))return;let i=t.get(e);if(i==null)throw Error(`Unknown directory child index for node ${String(e)}`);let a=i.childIds,s=a.length,c=0,l=0;for(let e=0;e<s;e++){let t=a[e];if(t==null)continue;let r=n[t];c+=r.subtreeNodeCount,l+=r.visibleSubtreeCount}i.totalChildSubtreeNodeCount=c,i.totalChildVisibleSubtreeCount=l,s>=128&&fe(n,i),r.subtreeNodeCount=1+c;let u;if(o&&s===1){let e=n[a[0]];u=e!=null&&F(e)?l:1+l}else u=1+l;r.visibleSubtreeCount=u};if(a!=null)for(let e=a.length-1;e>=0;e--)s(a[e]);else for(let e=n.length-1;e>=1;e--)s(e);let c=n[i],l=t.get(i);if(c==null||l==null)return;let u=l.childIds,d=0,f=0;for(let e=0;e<u.length;e++){let t=u[e];if(t==null)continue;let r=n[t];d+=r.subtreeNodeCount,f+=r.visibleSubtreeCount}l.totalChildSubtreeNodeCount=d,l.totalChildVisibleSubtreeCount=f,fe(n,l),c.subtreeNodeCount=1+d,c.visibleSubtreeCount=f}function _r(e){let{directories:t,nodes:n,rootId:r}=e.snapshot,i=mr(e.snapshot);hr(i);let a=i.subtreeNodeCount,o=i.visibleSubtreeCount;for(let e=0;e<n.length;e+=1){let t=n[e];t!=null&&(t.subtreeNodeCount=a[e],t.visibleSubtreeCount=o[e])}for(let[e,i]of t){let t=i.childIds,a=t.length,o=0,s=0;for(let e=0;e<a;e++){let r=t[e];if(r==null)continue;let i=n[r];o+=i.subtreeNodeCount,s+=i.visibleSubtreeCount}i.totalChildSubtreeNodeCount=o,i.totalChildVisibleSubtreeCount=s,(e===r||a>=128)&&fe(n,i)}}function vr(e){return e.initialExpansion===`open`&&(e.initialExpandedPaths==null||e.initialExpandedPaths.length===0)}var yr=class e{#e;constructor(e={}){let t=we(e),n=L(t,`store.builder.create`,()=>new ot(e));if(e.preparedInput!=null){let t=rt(e.preparedInput);t==null?n.appendPreparedPaths(nt(e.preparedInput),!1):n.appendPresortedPaths(t,it(e.preparedInput))}else{let r=e.paths??[];e.presorted===!0?n.appendPaths(r):n.appendPreparedPaths(L(t,`store.preparePathEntries`,()=>at(r,e)))}let r=L(t,`store.builder.finish`,()=>n.finish({skipSubtreeCountPass:!0})),i=L(t,`store.state.detectAllDirectoriesExpanded`,()=>(e.initialExpansion??`closed`)===`closed`&&n.didMatchAllInitialExpandedPaths());this.#e=L(t,`store.state.create`,()=>st(r,i?`open`:e.initialExpansion??`closed`,t)),i&&(this.#e.collapseNewDirectoriesByDefault=!0);let a=i?this.#e.snapshot.directories.size-1:L(t,`store.state.initializeExpandedPaths`,()=>this.initializeExpandedPaths(e.initialExpandedPaths));i||vr(e)||(e.initialExpansion??`closed`)===`closed`&&a===this.#e.snapshot.directories.size-1||(e.initialExpandedPaths?.length??0)>0&&L(t,`store.state.checkAllDirectoriesExpanded`,()=>this.hasAllDirectoriesExpanded())?e.useSoaCountSweep===!0?L(t,`store.state.initializeOpenVisibleCountsViaSoa`,()=>_r(this.#e)):L(t,`store.state.initializeOpenVisibleCounts`,()=>gr(this.#e)):L(t,`store.state.recomputeCounts`,()=>Yt(this.#e,this.#e.snapshot.rootId))}static preparePaths(e,t={}){return $e(e,t)}static prepareInput(e,t={}){return et(e,t)}static preparePresortedInput(e){return tt(e)}list(e){return L(this.#e.instrumentation,`store.list`,()=>Ht(this.#e,e))}add(e){L(this.#e.instrumentation,`store.add`,()=>{let t=J(this.#e);kt(this.#e,W(this.#e,t,Ut(this.#e,e)))})}remove(e,t={}){L(this.#e.instrumentation,`store.remove`,()=>{let n=J(this.#e);kt(this.#e,W(this.#e,n,Wt(this.#e,e,t)))})}move(e,t,n={}){L(this.#e.instrumentation,`store.move`,()=>{let r=J(this.#e),i=Gt(this.#e,e,t,n);i!=null&&kt(this.#e,W(this.#e,r,i))})}batch(e){Ot(this.#e,()=>{if(typeof e==`function`)e(this);else for(let t of e)switch(t.type){case`add`:this.add(t.path);break;case`remove`:this.remove(t.path,{recursive:t.recursive});break;case`move`:this.move(t.from,t.to,{collision:t.collision})}})}getVisibleCount(){return L(this.#e.instrumentation,`store.getVisibleCount`,()=>J(this.#e))}getVisibleSlice(e,t){return L(this.#e.instrumentation,`store.getVisibleSlice`,()=>Xn(this.#e,e,t))}getVisibleRowContext(e){return L(this.#e.instrumentation,`store.getVisibleRowContext`,()=>Yn(this.#e,e))}getVisibleTreeProjection(){return Qn(this.#e)}getVisibleTreeProjectionData(e){return Zn(this.#e,e)}getVisibleIndex(e){return L(this.#e.instrumentation,`store.getVisibleIndex`,()=>$n(this.#e,e))}getPathInfo(e){return L(this.#e.instrumentation,`store.getPathInfo`,()=>{let t=Zt(this.#e,e);if(t==null)return null;let n=q(this.#e,t);return{depth:P(n),kind:F(n)?`directory`:`file`,path:G(this.#e,t)}})}isExpanded(e){return L(this.#e.instrumentation,`store.isExpanded`,()=>{let t=this.requireDirectoryNodeId(e),n=q(this.#e,t);return z(this.#e,t,n)})}expand(e){L(this.#e.instrumentation,`store.expand`,()=>{let t=J(this.#e),n=er(this.#e,e);n!=null&&kt(this.#e,W(this.#e,t,n))})}collapse(e){L(this.#e.instrumentation,`store.collapse`,()=>{let t=J(this.#e),n=tr(this.#e,e);n!=null&&kt(this.#e,W(this.#e,t,n))})}on(e,t){return vt(this.#e,e,t)}getDirectoryLoadState(e){let t=this.requireDirectoryNodeId(e);return B(this.#e,t)}markDirectoryUnloaded(e){L(this.#e.instrumentation,`store.markDirectoryUnloaded`,()=>{let t=this.requireDirectoryNodeId(e);if(K(this.#e,t).childIds.length>0)throw Error(`Cannot mark a directory with known children as unloaded: "${e}"`);let n=J(this.#e);pt(this.#e,t),kt(this.#e,W(this.#e,n,U({affectedAncestorIds:Xt(this.#e,t),affectedNodeIds:[t],path:e,projectionChanged:this.isDirectoryProjectionVisible(t)})))})}beginChildLoad(e){return L(this.#e.instrumentation,`store.beginChildLoad`,()=>{let t=this.requireDirectoryNodeId(e),n=J(this.#e),r=V(this.#e,t);return kt(this.#e,W(this.#e,n,Ct({affectedAncestorIds:Xt(this.#e,t),affectedNodeIds:[t],attemptId:r.attemptId,path:e,projectionChanged:this.isDirectoryProjectionVisible(t),reused:r.reused}))),r})}applyChildPatch(e,t){return L(this.#e.instrumentation,`store.applyChildPatch`,()=>{let n=this.resolveActiveDirectoryNodeId(e.nodeId);if(n==null||B(this.#e,n)!==`loading`||!ht(this.#e,n,e.attemptId))return!1;let r=G(this.#e,n);this.validateChildPatch(r,t);let i=J(this.#e),a=[];for(let e of t.operations){br(r,e);let t=J(this.#e);switch(e.type){case`add`:a.push(W(this.#e,t,Ut(this.#e,e.path)));break;case`remove`:a.push(W(this.#e,t,Wt(this.#e,e.path,{recursive:e.recursive})));break;case`move`:{let n=Gt(this.#e,e.from,e.to,{collision:e.collision});n!=null&&a.push(W(this.#e,t,n));break}}}let o=a.some(e=>e.projectionChanged)||this.isDirectoryProjectionVisible(n);return kt(this.#e,W(this.#e,i,wt({affectedAncestorIds:Xt(this.#e,n),affectedNodeIds:[n],attemptId:e.attemptId,childEvents:a,path:G(this.#e,n),projectionChanged:o}))),!0})}completeChildLoad(e){return L(this.#e.instrumentation,`store.completeChildLoad`,()=>{let t=this.resolveActiveDirectoryNodeId(e.nodeId);if(t==null)return!1;let n=J(this.#e),r=mt(this.#e,t,e.attemptId);return kt(this.#e,W(this.#e,n,Tt({affectedAncestorIds:Xt(this.#e,t),affectedNodeIds:[t],attemptId:e.attemptId,path:G(this.#e,t),projectionChanged:this.isDirectoryProjectionVisible(t),stale:!r}))),r})}failChildLoad(e,t){return L(this.#e.instrumentation,`store.failChildLoad`,()=>{let n=this.resolveActiveDirectoryNodeId(e.nodeId);if(n==null)return!1;let r=J(this.#e),i=gt(this.#e,n,e.attemptId,t);return kt(this.#e,W(this.#e,r,Et({affectedAncestorIds:Xt(this.#e,n),affectedNodeIds:[n],attemptId:e.attemptId,errorMessage:t,path:G(this.#e,n),projectionChanged:this.isDirectoryProjectionVisible(n),stale:!i}))),i})}cleanup(e={}){return L(this.#e.instrumentation,`store.cleanup`,()=>{if(this.#e.transactionStack.length>0)throw Error(`Cleanup cannot run during an open batch or transaction.`);if(Vn(this.#e))throw Error(`Cleanup cannot run while directory loads are active.`);let t=J(this.#e),n=Hn(this.#e,e.mode??`stable`);return kt(this.#e,W(this.#e,t,Dt({...n,affectedAncestorIds:[],affectedNodeIds:[],projectionChanged:n.idsPreserved===!1}))),n})}getNodeCount(){return this.#e.activeNodeCount}initializeExpandedPaths(e){if(e==null||e.length===0)return 0;let t=0,n=[],r=[],i=0,a=null,o=this.#e.snapshot.segmentTable,s=o.valueById,c=this.#e.snapshot.nodes,l=new Map;for(let u of e){a!=null&&u<a&&(a=null,i=0,n.length=0,r.length=0);let e=u.length>0&&u.charCodeAt(u.length-1)===47?u.length-1:u.length;if(e===0){a=u,i=e,n.length=0,r.length=0;continue}let d=0,f=0;if(a!=null){let t=Math.min(e,i),n=!0;for(let e=0;e<t;e+=1){let t=u.charCodeAt(e);if(t!==a.charCodeAt(e)){n=!1;break}t===47&&(d+=1,f=e+1)}n&&(t===i&&e>t&&u.charCodeAt(t)===47?(d+=1,f=t+1):t===e&&i>t&&a.charCodeAt(t)===47&&(d+=1,f=e+1)),d=Math.min(d,r.length)}let p=d===0?this.#e.snapshot.rootId:r[d-1]??this.#e.snapshot.rootId,m=d,h=!0,g=f;for(;g<=e;){let t=u.indexOf(`/`,g),i=t===-1||t>e?e:t,a=u.slice(g,i),f=K(this.#e,p).childIds,_=m===d?n[m]??0:0,v=_,y,b=l.get(a)??Oe(a);l.set(a,b);let x=(e,t)=>{for(v=e;v<t;v+=1){let e=f[v],t=c[e],n=s[t.nameId];if(n===a)return y=e,!0;let r=R(Ie(o,t.nameId),b);if(r>0||r===0&&n>a)return!1}return!1};if(!x(_,f.length)&&_>0&&x(0,_),y===void 0||!F(q(this.#e,y))){h=!1;break}if(n[m]=v,r[m]=y,p=y,m+=1,i===e)break;g=i+1}if(a=u,i=e,n.length=m,r.length=m,!h)a=null,i=0,n.length=0,r.length=0;else for(let e=d;e<m;e+=1){let n=r[e];if(n==null)continue;let i=q(this.#e,n);z(this.#e,n,i)||(dt(this.#e,n,!0,i),t+=1)}}return t}hasAllDirectoriesExpanded(){for(let e of this.#e.snapshot.directories.keys()){if(e===this.#e.snapshot.rootId)continue;let t=q(this.#e,e);if(!z(this.#e,e,t))return!1}return!0}requireDirectoryNodeId(e){let t=Zt(this.#e,e);if(t==null)throw Error(`Path does not exist: "${e}"`);if(!F(q(this.#e,t)))throw Error(`Path is not a directory: "${e}"`);return t}resolveActiveDirectoryNodeId(e){try{if(!F(q(this.#e,e)))throw Error(`Node is not a directory: ${String(e)}`);return e}catch{return null}}isDirectoryProjectionVisible(e){let t=e;for(;t!==this.#e.snapshot.rootId;){let e=q(this.#e,t).parentId;if(e!==this.#e.snapshot.rootId){let n=q(this.#e,e),r=zt(this.#e,e);if(!z(this.#e,e,n)&&r!==t)return!1}t=e}return!0}validateChildPatch(t,n){new e({paths:this.list(t),presorted:!0,sort:this.#e.snapshot.options.sort}).batch(n.operations)}};function br(e,t){switch(t.type){case`add`:case`remove`:if(!t.path.startsWith(e)||t.path===e)throw Error(`Child patch operation must stay within ${e}: "${t.path}"`);break;case`move`:if(!t.from.startsWith(e)||!t.to.startsWith(e)||t.from===e||t.to===e)throw Error(`Child patch move must stay within ${e}: "${t.from}" -> "${t.to}"`)}}var xr={compact:{itemHeight:24,factor:.8},default:{itemHeight:30,factor:1},relaxed:{itemHeight:36,factor:1.2}};function Sr(e,t){if(typeof e==`number`)return{itemHeight:t??xr.default.itemHeight,factor:e};let n=xr[e??`default`];return{itemHeight:t??n.itemHeight,factor:n.factor}}var Cr=xr.default.itemHeight,wr=`@layer base {
  :host {
    --trees-accent: var(--trees-accent-override, #009fff);
    --trees-fg: var(--trees-fg-override, var(--trees-theme-sidebar-fg, light-dark(#6c6c71, #adadb1)));
    --trees-fg-muted: var(--trees-fg-muted-override, var(--trees-theme-sidebar-header-fg, #84848a));
    --trees-bg: var(--trees-bg-override, var(--trees-theme-sidebar-bg, light-dark(#f8f8f8, #141415)));
    --trees-bg-muted: var(--trees-bg-muted-override, var(--trees-theme-list-hover-bg, light-dark(color-mix(in lab,
            var(--trees-accent) var(--trees-bg-alpha-light, 8%),
            var(--trees-bg)), color-mix(in lab,
            var(--trees-accent) var(--trees-bg-alpha-dark, 10%),
            var(--trees-bg)))));
    --trees-input-bg: var(--trees-input-bg-override, light-dark(#f8f8f8, #070707));
    --trees-added-light: #16a994;
    --trees-added-dark: #00cab1;
    --trees-ignored-light: #adadb1;
    --trees-ignored-dark: #4a4a4e;
    --trees-modified-light: #1ca1c7;
    --trees-modified-dark: #08c0ef;
    --trees-renamed-light: #d5a910;
    --trees-renamed-dark: #ffd452;
    --trees-untracked-light: #16a994;
    --trees-untracked-dark: #00cab1;
    --trees-deleted-light: #ff2e3f;
    --trees-deleted-dark: #ff6762;
    --trees-border-color: var(--trees-border-color-override, var(--trees-theme-sidebar-border, light-dark(#eeeeef, #070707)));
    --trees-indent-guide-bg: var(--trees-indent-guide-bg-override, color-mix(in lab, var(--trees-fg-muted) 25%, transparent));
    --trees-density: var(--trees-density-override, 1);
    --trees-border-radius: var(--trees-border-radius-override, calc(6px * var(--trees-density)));
    --trees-font-family: var(--trees-font-family-override, system-ui);
    --trees-font-size: var(--trees-font-size-override, 13px);
    --trees-font-weight-regular: var(--trees-font-weight-regular-override, 400);
    --trees-font-weight-semibold: var(--trees-font-weight-semibold-override, 600);
    --trees-focus-ring-color: var(--trees-focus-ring-color-override, var(--trees-theme-focus-ring, var(--trees-accent)));
    --trees-focus-ring-width: var(--trees-focus-ring-width-override, 1px);
    --trees-focus-ring-offset: var(--trees-focus-ring-offset-override, -1px);
    --trees-search-fg: var(--trees-search-fg-override, var(--trees-theme-input-fg, var(--trees-fg)));
    --trees-search-font-weight: var(--trees-search-font-weight-override, 600);
    --trees-search-bg: var(--trees-search-bg-override, var(--trees-theme-input-bg, var(--trees-input-bg)));
    --trees-scrollbar-thumb: var(--trees-scrollbar-thumb-override, var(--trees-theme-scrollbar-thumb, color-mix(in lab, var(--trees-fg) 25%, var(--trees-bg))));
    --trees-selected-fg: var(--trees-selected-fg-override, var(--trees-theme-list-active-selection-fg, var(--trees-fg)));
    --trees-selected-bg: var(--trees-selected-bg-override, var(--trees-theme-list-active-selection-bg, light-dark(color-mix(in lab, var(--trees-accent) 12%, var(--trees-bg)), color-mix(in lab, var(--trees-accent) 15%, var(--trees-bg)))));
    --trees-selected-focused-border-color: var(--trees-selected-focused-border-color-override, var(--trees-theme-focus-ring, var(--trees-accent)));
    --trees-status-added: var(--trees-status-added-override, var(--trees-theme-git-added-fg, light-dark(var(--trees-added-light), var(--trees-added-dark))));
    --trees-status-ignored: var(--trees-status-ignored-override, var(--trees-theme-git-ignored-fg, light-dark(var(--trees-ignored-light), var(--trees-ignored-dark))));
    --trees-status-modified: var(--trees-status-modified-override, var(--trees-theme-git-modified-fg, light-dark(var(--trees-modified-light), var(--trees-modified-dark))));
    --trees-status-renamed: var(--trees-status-renamed-override, var(--trees-theme-git-renamed-fg, light-dark(var(--trees-renamed-light), var(--trees-renamed-dark))));
    --trees-status-untracked: var(--trees-status-untracked-override, var(--trees-theme-git-untracked-fg, light-dark(var(--trees-untracked-light), var(--trees-untracked-dark))));
    --trees-status-deleted: var(--trees-status-deleted-override, var(--trees-theme-git-deleted-fg, light-dark(var(--trees-deleted-light), var(--trees-deleted-dark))));
    --trees-git-modified-color: var(--trees-git-modified-color-override, var(--trees-status-modified));
    --trees-git-added-color: var(--trees-git-added-color-override, var(--trees-status-added));
    --trees-git-ignored-color: var(--trees-git-ignored-color-override, var(--trees-status-ignored));
    --trees-git-deleted-color: var(--trees-git-deleted-color-override, var(--trees-status-deleted));
    --trees-git-renamed-color: var(--trees-git-renamed-color-override, var(--trees-status-renamed));
    --trees-git-untracked-color: var(--trees-git-untracked-color-override, var(--trees-status-untracked));
    --trees-icon-gray: light-dark(#84848a, #adadb1);
    --trees-icon-red: light-dark(#d52c36, #ff6762);
    --trees-icon-vermilion: light-dark(#ff8c5b, #d5512f);
    --trees-icon-orange: light-dark(#d47628, #ffa359);
    --trees-icon-yellow: light-dark(#d5a910, #ffd452);
    --trees-icon-green: light-dark(#199f43, #5ecc71);
    --trees-icon-teal: light-dark(#17a5af, #64d1db);
    --trees-icon-cyan: light-dark(#1ca1c7, #68cdf2);
    --trees-icon-blue: light-dark(#1a85d4, #69b1ff);
    --trees-icon-indigo: light-dark(#693acf, #9d6afb);
    --trees-icon-purple: light-dark(#a631be, #d568ea);
    --trees-icon-pink: light-dark(#d32a61, #ff678d);
    --trees-icon-mauve: light-dark(#594c5b, #79697b);
    --trees-file-icon-color-default: var(--trees-file-icon-color, var(--trees-icon-gray));
    --trees-file-icon-color-astro: var(--trees-file-icon-color, var(--trees-icon-purple));
    --trees-file-icon-color-babel: var(--trees-file-icon-color, var(--trees-icon-yellow));
    --trees-file-icon-color-bash: var(--trees-file-icon-color, var(--trees-icon-green));
    --trees-file-icon-color-biome: var(--trees-file-icon-color, var(--trees-icon-blue));
    --trees-file-icon-color-bootstrap: var(--trees-file-icon-color, var(--trees-icon-indigo));
    --trees-file-icon-color-browserslist: var(--trees-file-icon-color, var(--trees-icon-yellow));
    --trees-file-icon-color-bun: var(--trees-file-icon-color, var(--trees-icon-mauve));
    --trees-file-icon-color-c: var(--trees-file-icon-color, var(--trees-icon-blue));
    --trees-file-icon-color-cpp: var(--trees-file-icon-color, var(--trees-icon-blue));
    --trees-file-icon-color-claude: var(--trees-file-icon-color, var(--trees-icon-orange));
    --trees-file-icon-color-css: var(--trees-file-icon-color, var(--trees-icon-indigo));
    --trees-file-icon-color-database: var(--trees-file-icon-color, var(--trees-icon-purple));
    --trees-file-icon-color-docker: var(--trees-file-icon-color, var(--trees-icon-blue));
    --trees-file-icon-color-eslint: var(--trees-file-icon-color, var(--trees-icon-indigo));
    --trees-file-icon-color-git: var(--trees-file-icon-vermilion, var(--trees-icon-vermilion));
    --trees-file-icon-color-go: var(--trees-file-icon-color, var(--trees-icon-cyan));
    --trees-file-icon-color-graphql: var(--trees-file-icon-color, var(--trees-icon-pink));
    --trees-file-icon-color-html: var(--trees-file-icon-color, var(--trees-icon-orange));
    --trees-file-icon-color-image: var(--trees-file-icon-color, var(--trees-icon-pink));
    --trees-file-icon-color-javascript: var(--trees-file-icon-color, var(--trees-icon-yellow));
    --trees-file-icon-color-json: var(--trees-file-icon-color, var(--trees-icon-orange));
    --trees-file-icon-color-markdown: var(--trees-file-icon-color, var(--trees-icon-green));
    --trees-file-icon-color-mcp: var(--trees-file-icon-color, var(--trees-icon-teal));
    --trees-file-icon-color-npm: var(--trees-file-icon-color, var(--trees-icon-red));
    --trees-file-icon-color-oxc: var(--trees-file-icon-cyan, var(--trees-icon-cyan));
    --trees-file-icon-color-postcss: var(--trees-file-icon-color, var(--trees-icon-red));
    --trees-file-icon-color-prettier: var(--trees-file-icon-color, var(--trees-icon-teal));
    --trees-file-icon-color-python: var(--trees-file-icon-color, var(--trees-icon-blue));
    --trees-file-icon-color-react: var(--trees-file-icon-color, var(--trees-icon-cyan));
    --trees-file-icon-color-ruby: var(--trees-file-icon-color, var(--trees-icon-red));
    --trees-file-icon-color-rust: var(--trees-file-icon-color, var(--trees-icon-orange));
    --trees-file-icon-color-sass: var(--trees-file-icon-color, var(--trees-icon-pink));
    --trees-file-icon-color-svg: var(--trees-file-icon-color, var(--trees-icon-orange));
    --trees-file-icon-color-svelte: var(--trees-file-icon-color, var(--trees-icon-red));
    --trees-file-icon-color-svgo: var(--trees-file-icon-color, var(--trees-icon-green));
    --trees-file-icon-color-swift: var(--trees-file-icon-color, var(--trees-icon-orange));
    --trees-file-icon-color-table: var(--trees-file-icon-color, var(--trees-icon-teal));
    --trees-file-icon-color-text: var(--trees-file-icon-color, var(--trees-icon-gray));
    --trees-file-icon-color-tailwind: var(--trees-file-icon-color, var(--trees-icon-cyan));
    --trees-file-icon-color-terraform: var(--trees-file-icon-color, var(--trees-icon-indigo));
    --trees-file-icon-color-typescript: var(--trees-file-icon-color, var(--trees-icon-blue));
    --trees-file-icon-color-vite: var(--trees-file-icon-color, var(--trees-icon-purple));
    --trees-file-icon-color-vscode: var(--trees-file-icon-color, var(--trees-icon-blue));
    --trees-file-icon-color-vue: var(--trees-file-icon-color, var(--trees-icon-green));
    --trees-file-icon-color-wasm: var(--trees-file-icon-color, var(--trees-icon-indigo));
    --trees-file-icon-color-webpack: var(--trees-file-icon-color, var(--trees-icon-blue));
    --trees-file-icon-color-yml: var(--trees-file-icon-color, var(--trees-icon-red));
    --trees-file-icon-color-zig: var(--trees-file-icon-color, var(--trees-icon-orange));
    --trees-file-icon-color-zip: var(--trees-file-icon-color, var(--trees-icon-orange));
    --trees-level-gap: var(--trees-level-gap-override, calc(8px * var(--trees-density)));
    --trees-item-padding-x: var(--trees-item-padding-x-override, calc(8px * var(--trees-density)));
    --trees-item-margin-x: var(--trees-item-margin-x-override, calc(2px * var(--trees-density)));
    --trees-item-row-gap: var(--trees-item-row-gap-override, calc(6px * var(--trees-density)));
    --trees-icon-width: var(--trees-icon-width-override, 16px);
    --trees-icon-nudge: var(--trees-icon-nudge-override, calc(1px * var(--trees-density)));
    --trees-row-height: var(--trees-item-height, 30px);
    --trees-git-lane-width: var(--trees-git-lane-width-override, 12px);
    --trees-action-lane-width: var(--trees-action-lane-width-override, calc(var(--trees-icon-width) + 2px));
    --trees-context-menu-trigger-inline-offset: calc(var(--trees-padding-inline) + var(--trees-item-padding-x) -
        var(--trees-focus-ring-width));
    --trees-scrollbar-gutter: var(--trees-scrollbar-gutter-override, 6px);
    --trees-padding-inline: var(--trees-padding-inline-override, 16px);
    color-scheme: light dark;
    font-size: var(--trees-font-size);
    color: var(--trees-fg);
    background-color: var(--trees-bg);
    --truncate-marker-background-color: var(--trees-bg);
    --truncate-marker-background-overlay-color: transparent;
    font-family: var(--trees-font-family);
    font-weight: var(--trees-font-weight-regular);
    flex-direction: column;
    display: flex;
  }

  :host([data-file-tree-virtualized="true"]) {
    height: 100%;
    overflow: hidden;
  }

  [data-file-tree-virtualized-wrapper="true"], [data-file-tree-virtualized-root="true"] {
    flex-direction: column;
    height: 100%;
    display: flex;
    overflow: hidden;
  }

  [data-file-tree-virtualized-scroll="true"], [data-file-tree-scrollbar-measure="true"] {
    --trees-scrollbar-thumb-current: transparent;
    scrollbar-gutter: stable;
    overflow-y: auto;

    &:hover {
      --trees-scrollbar-thumb-current: var(--trees-scrollbar-thumb);
    }

    &::-webkit-scrollbar {
      width: var(--trees-scrollbar-gutter);
      height: var(--trees-scrollbar-gutter);
    }

    &::-webkit-scrollbar-track {
      background: none;
    }

    &::-webkit-scrollbar-thumb {
      background-color: var(--trees-scrollbar-thumb-current);
      border-radius: calc(var(--trees-scrollbar-gutter) / 2);
      background-clip: content-box;
      border: 1px solid #0000;
    }

    &::-webkit-scrollbar-corner {
      background-color: #0000;
    }
  }

  [data-file-tree-scrollbar-measure="true"] {
    visibility: hidden;
    pointer-events: none;
    width: 100px;
    height: 100px;
    position: absolute;
    top: 0;
    left: 0;
  }

  @supports ((-moz-appearance: none)) {
    [data-file-tree-virtualized-scroll="true"], [data-file-tree-scrollbar-measure="true"] {
      scrollbar-width: thin;
      scrollbar-color: var(--trees-scrollbar-thumb-current) transparent;
    }
  }

  [data-file-tree-virtualized-scroll="true"] {
    min-height: 0;
    padding-inline: max(calc(var(--trees-padding-inline) - var(--trees-item-margin-x)),
        0px)
      /* NOTE(amadeus): We can assume that all Webkit based browser gutters
       * will align to the value of '--trees-scrollbar-gutter', however if not, then
       * \`--trees-scrollbar-gutter-measured\` should correct it. Mostly we are
       * hoping to avoid SSR alignment jumps if possible. In non-SSR'd environments
       * \`--trees-scrollbar-gutter-measured\` should always be immediately available.
       */
      max(calc(var(--trees-padding-inline) - var(--trees-item-margin-x) -
            var(--trees-scrollbar-gutter-measured, var(--trees-scrollbar-gutter))),
        0px);
    flex: 1 1 0;
    position: relative;
    overflow-y: auto;
  }

  @supports ((-moz-appearance: none)) {
    [data-file-tree-virtualized-scroll="true"] {
      padding-inline: max(calc(var(--trees-padding-inline) - var(--trees-item-margin-x)),
          0px)
        /* NOTE(amadeus): However on Firefox it can vary a little bit, but most
         * likely the majority of cases will default to a 0px width scrollbar lets
         * inherit that first to avoid SSR jumps. In non-SSR'd environments
         * \`--trees-scrollbar-gutter-measured\` should always be immediately available.
         */
        max(calc(var(--trees-padding-inline) - var(--trees-item-margin-x) -
              var(--trees-scrollbar-gutter-measured, 0px)),
          0px);
    }
  }

  [data-file-tree-sticky-overlay="true"] {
    z-index: 4;
    pointer-events: none;
    height: 0;
    position: sticky;
    top: 0;
    overflow: visible;
  }

  [data-file-tree-virtualized-root="true"][data-scroll-at-top="true"]:not([data-overlay-reveal]) [data-file-tree-sticky-overlay="true"] {
    visibility: hidden;
  }

  [data-file-tree-sticky-overlay-content="true"] {
    background-color: var(--trees-bg);
    pointer-events: none;
    position: relative;
  }

  [data-file-tree-virtualized-list="true"] {
    background-color: var(--trees-bg);
    overflow-anchor: none;
    width: 100%;
    min-height: 100%;
    position: relative;

    &[data-is-scrolling] {
      pointer-events: none;
    }
  }

  [data-file-tree-virtualized-sticky-offset="true"] {
    contain: layout size;
  }

  [data-file-tree-virtualized-sticky="true"] {
    isolation: isolate;
    will-change: transform;
    flex-direction: column;
    width: 100%;
    display: flex;
    position: sticky;
    top: 0;
  }

  [data-file-tree-search-container] {
    padding: 0;
    padding-inline: var(--trees-padding-inline);
    margin-bottom: var(--trees-item-row-gap);
    display: flex;
  }

  [data-file-tree-search-input] {
    --trees-focus-ring-width: 2px;
    font-family: var(--trees-font-family);
    font-size: var(--trees-font-size);
    height: var(--trees-row-height);
    padding-inline: var(--trees-item-padding-x);
    line-height: var(--trees-row-height);
    color: var(--trees-search-fg);
    background-color: var(--trees-search-bg);
    border: 1px solid var(--trees-border-color);
    border-radius: var(--trees-border-radius);
    outline: none;
    flex: 1;
    margin-block: 1px;

    &::placeholder {
      color: color-mix(in lab,
        var(--trees-search-fg) 65%,
        var(--trees-search-bg));
    }

    &:focus-visible, &[data-file-tree-search-input-fake-focus="true"] {
      outline: var(--trees-focus-ring-width) solid var(--trees-focus-ring-color);
      outline-offset: var(--trees-focus-ring-offset);
    }
  }

  [role="tree"] {
    gap: var(--trees-gap-override, 0);
    flex-direction: column;
    display: flex;
    position: relative;
  }

  [data-type="item"] {
    color: inherit;
    font-family: var(--trees-font-family);
    font-size: var(--trees-font-size);
    text-align: start;
    background-color: var(--trees-bg);
    padding: 0 var(--trees-item-padding-x);
    margin: 0 var(--trees-item-margin-x);
    cursor: pointer;
    user-select: none;
    -webkit-touch-callout: none;
    touch-action: manipulation;
    flex: 0 0 var(--trees-row-height);
    height: var(--trees-row-height);
    line-height: var(--trees-row-height);
    align-items: center;
    gap: var(--trees-item-row-gap);
    border-radius: var(--trees-border-radius);
    --truncate-marker-background-color: var(--trees-bg);
    --truncate-marker-background-overlay-color: transparent;
    --truncate-marker-block-inset: 0px;
    border: none;
    outline: none;
    display: flex;
    position: relative;

    &:hover, &[data-item-context-hover="true"] {
      background-color: var(--trees-bg-muted);
      --truncate-marker-background-overlay-color: var(--trees-bg-muted);
    }

    &[data-item-focused="true"], &:focus-visible {
      z-index: 2;

      & [data-item-flattened-subitems] {
        --truncate-marker-block-inset: var(--trees-focus-ring-width);
      }

      &:before {
        content: "";
        border-radius: var(--trees-border-radius);
        outline: var(--trees-focus-ring-width) solid
          var(--trees-focus-ring-color);
        outline-offset: var(--trees-focus-ring-offset);
        pointer-events: none;
        display: block;
        position: absolute;
        inset: 0;
      }

      &[data-item-selected="true"]:before {
        outline-color: var(--trees-selected-focused-border-color);
      }
    }

    &[data-item-selected="true"] {
      color: var(--trees-selected-fg);
      background-color: var(--trees-selected-bg);
      --truncate-marker-background-overlay-color: var(--trees-selected-bg);
      z-index: 3;

      & [data-item-section="icon"] {
        color: var(--trees-selected-fg);
      }
    }

    &[data-item-search-match="true"] {
      font-weight: var(--trees-search-font-weight);
    }
  }

  [data-type="item"][data-file-tree-sticky-row="true"] {
    pointer-events: auto;
  }

  [data-file-tree-virtualized-root="true"][data-is-scrolling] [data-type="item"][data-file-tree-sticky-row="true"] {
    pointer-events: none;
  }

  [data-file-tree-virtualized-root="true"][data-is-scrolling] [data-type="item"][data-file-tree-sticky-row="true"]:hover:not([data-item-selected="true"]), [data-file-tree-virtualized-root="true"][data-is-scrolling] [data-type="item"][data-file-tree-sticky-row="true"][data-item-context-hover="true"]:not([data-item-selected="true"]) {
    background-color: var(--trees-bg);
    --truncate-marker-background-overlay-color: transparent;
  }

  [data-item-selected="true"]:has( + [data-item-selected="true"]) {
    border-bottom-right-radius: 0;
    border-bottom-left-radius: 0;
  }

  [data-item-selected="true"] + [data-item-selected="true"] {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }

  [data-item-flattened-subitems] {
    align-items: center;
    gap: 2px;
    display: inline-flex;
  }

  [data-item-flattened-subitem]:hover, [data-item-flattened-subitem-drag-target="true"] {
    text-decoration: underline;
  }

  [data-item-section="icon"] {
    color: var(--trees-fg-muted);
    fill: currentColor;
    width: var(--trees-icon-width);
    flex-shrink: 0;
    justify-content: center;
    align-items: center;
    display: flex;
  }

  :where([data-item-section="icon"] > [data-icon-token]) {
    color: var(--trees-fg-muted);
  }

  [data-file-tree-colored-icons="true"] {
    & [data-icon-token="astro"] {
      color: var(--trees-file-icon-color-astro);
    }

    & [data-icon-token="babel"] {
      color: var(--trees-file-icon-color-babel);
    }

    & [data-icon-token="bash"] {
      color: var(--trees-file-icon-color-bash);
    }

    & [data-icon-token="biome"] {
      color: var(--trees-file-icon-color-biome);
    }

    & [data-icon-token="bootstrap"] {
      color: var(--trees-file-icon-color-bootstrap);
    }

    & [data-icon-token="browserslist"] {
      color: var(--trees-file-icon-color-browserslist);
    }

    & [data-icon-token="bun"] {
      color: var(--trees-file-icon-color-bun);
    }

    & [data-icon-token="c"] {
      color: var(--trees-file-icon-color-c);
    }

    & [data-icon-token="cpp"] {
      color: var(--trees-file-icon-color-cpp);
    }

    & [data-icon-token="claude"] {
      color: var(--trees-file-icon-color-claude);
    }

    & [data-icon-token="css"] {
      color: var(--trees-file-icon-color-css);
    }

    & [data-icon-token="database"] {
      color: var(--trees-file-icon-color-database);
    }

    & [data-icon-token="default"] {
      color: var(--trees-file-icon-color-default);
    }

    & [data-icon-token="docker"] {
      color: var(--trees-file-icon-color-docker);
    }

    & [data-icon-token="eslint"] {
      color: var(--trees-file-icon-color-eslint);
    }

    & [data-icon-token="git"] {
      color: var(--trees-file-icon-color-git);
    }

    & [data-icon-token="go"] {
      color: var(--trees-file-icon-color-go);
    }

    & [data-icon-token="graphql"] {
      color: var(--trees-file-icon-color-graphql);
    }

    & [data-icon-token="html"] {
      color: var(--trees-file-icon-color-html);
    }

    & [data-icon-token="image"] {
      color: var(--trees-file-icon-color-image);
    }

    & [data-icon-token="javascript"] {
      color: var(--trees-file-icon-color-javascript);
    }

    & [data-icon-token="json"] {
      color: var(--trees-file-icon-color-json);
    }

    & [data-icon-token="markdown"] {
      color: var(--trees-file-icon-color-markdown);
    }

    & [data-icon-token="mcp"] {
      color: var(--trees-file-icon-color-mcp);
    }

    & [data-icon-token="npm"] {
      color: var(--trees-file-icon-color-npm);
    }

    & [data-icon-token="oxc"] {
      color: var(--trees-file-icon-color-oxc);
    }

    & [data-icon-token="postcss"] {
      color: var(--trees-file-icon-color-postcss);
    }

    & [data-icon-token="prettier"] {
      color: var(--trees-file-icon-color-prettier);
    }

    & [data-icon-token="python"] {
      color: var(--trees-file-icon-color-python);
    }

    & [data-icon-token="react"] {
      color: var(--trees-file-icon-color-react);
    }

    & [data-icon-token="ruby"] {
      color: var(--trees-file-icon-color-ruby);
    }

    & [data-icon-token="rust"] {
      color: var(--trees-file-icon-color-rust);
    }

    & [data-icon-token="sass"] {
      color: var(--trees-file-icon-color-sass);
    }

    & [data-icon-token="svg"] {
      color: var(--trees-file-icon-color-svg);
    }

    & [data-icon-token="svelte"] {
      color: var(--trees-file-icon-color-svelte);
    }

    & [data-icon-token="svgo"] {
      color: var(--trees-file-icon-color-svgo);
    }

    & [data-icon-token="swift"] {
      color: var(--trees-file-icon-color-swift);
    }

    & [data-icon-token="table"] {
      color: var(--trees-file-icon-color-table);
    }

    & [data-icon-token="text"] {
      color: var(--trees-file-icon-color-text);
    }

    & [data-icon-token="tailwind"] {
      color: var(--trees-file-icon-color-tailwind);
    }

    & [data-icon-token="terraform"] {
      color: var(--trees-file-icon-color-terraform);
    }

    & [data-icon-token="typescript"] {
      color: var(--trees-file-icon-color-typescript);
    }

    & [data-icon-token="vite"] {
      color: var(--trees-file-icon-color-vite);
    }

    & [data-icon-token="vscode"] {
      color: var(--trees-file-icon-color-vscode);
    }

    & [data-icon-token="vue"] {
      color: var(--trees-file-icon-color-vue);
    }

    & [data-icon-token="wasm"] {
      color: var(--trees-file-icon-color-wasm);
    }

    & [data-icon-token="webpack"] {
      color: var(--trees-file-icon-color-webpack);
    }

    & [data-icon-token="yml"] {
      color: var(--trees-file-icon-color-yml);
    }

    & [data-icon-token="zig"] {
      color: var(--trees-file-icon-color-zig);
    }

    & [data-icon-token="zip"] {
      color: var(--trees-file-icon-color-zip);
    }
  }

  [data-icon-name="file-tree-icon-chevron"] {
    &[data-align-capitals="false"] {
      transform: translate(0, var(--trees-icon-nudge));
    }

    &[data-align-capitals="true"] {
      transform: translate(0);
    }
  }

  [data-item-section="content"] {
    text-align: start;
    text-overflow: ellipsis;
    flex: 0 auto;
    min-width: 0;
    max-width: 100%;
    overflow: hidden;
  }

  [data-item-section="decoration"] {
    text-align: end;
    min-width: 0;
    color: var(--trees-fg-muted);
    flex: 1 1 0;
    justify-content: flex-end;
    display: flex;
    overflow: hidden;
  }

  [data-item-section="decoration"] > span {
    text-overflow: ellipsis;
    white-space: nowrap;
    justify-content: flex-end;
    align-items: center;
    min-width: 0;
    max-width: 100%;
    display: inline-flex;
    overflow: hidden;
  }

  [data-item-section="git"], [data-item-section="action"] {
    flex: none;
    justify-content: center;
    align-items: center;
    display: flex;
  }

  [data-item-section="git"] {
    width: var(--trees-git-lane-width);
  }

  [data-item-section="action"] {
    width: var(--trees-action-lane-width);
    color: var(--trees-fg-muted);
    fill: currentColor;
    pointer-events: none;
  }

  [data-item-section="git"] > span, [data-item-section="action"] > span {
    justify-content: center;
    align-items: center;
    width: 100%;
    display: inline-flex;
  }

  [data-item-action-affordance="decorative"] {
    opacity: .85;
  }

  [data-item-rename-input] {
    appearance: none;
    width: 100%;
    min-width: 0;
    height: calc(var(--trees-row-height) - 4px);
    font-family: inherit;
    font-size: inherit;
    color: inherit;
    box-sizing: border-box;
    background-color: #0000;
    border: 0;
    outline: none;
    padding-inline: 6px;
  }

  [data-item-section="content"]:has([data-item-rename-input]) ~ [data-item-section="action"], [data-item-section="content"]:has([data-item-rename-input]) ~ [data-item-section="decoration"] {
    display: none;
  }

  [aria-expanded="false"][data-item-type="folder"] > [data-item-section="icon"] > [data-icon-name="file-tree-icon-chevron"] {
    &[data-align-capitals="true"] {
      transform: rotate(-90deg)
        translate(calc(var(--trees-icon-nudge) / 2),
          calc(var(--trees-icon-nudge) / 2));
    }

    &[data-align-capitals="false"] {
      transform: rotate(-90deg)
        translate(calc(var(--trees-icon-nudge) / 2 * -1),
          calc(var(--trees-icon-nudge) / 2));
    }
  }

  [data-item-section="spacing"] {
    height: var(--trees-row-height);
    padding-left: calc(calc(var(--trees-icon-width) / 2) - .5px);
    flex-direction: row;
    justify-content: center;
    align-items: center;
    display: flex;

    &:empty {
      padding-left: 0;
    }
  }

  [data-item-section="spacing-item"] {
    border-left: 1px solid var(--trees-indent-guide-bg);
    height: 100%;
    margin-right: calc(var(--trees-level-gap) - 1px);
    opacity: 0;
    transition: opacity .15s;
    display: inline-block;
    transform: translateX(-.25px);

    & + & {
      margin-left: calc(var(--trees-item-row-gap) + calc(var(--trees-icon-width) / 2) - .5px);
    }
  }

  :host(:hover) [data-item-section="spacing-item"] {
    opacity: .75;
  }

  [data-item-contains-git-change="true"] > [data-item-section="git"] {
    color: var(--trees-git-modified-color);
    opacity: .5;
    fill: currentColor;
  }

  [data-item-git-status] {
    & > :where([data-item-section="icon"]) > :where(:not([data-icon-name="file-tree-icon-chevron"])), & > [data-item-section="content"] {
      color: var(--trees-item-git-status-color);
    }

    & > [data-item-section="git"] {
      color: var(--trees-item-git-status-color);
      font-weight: var(--trees-font-weight-semibold);
    }
  }

  [data-item-git-status="added"] {
    --trees-item-git-status-color: var(--trees-git-added-color);
  }

  [data-item-git-status="deleted"] {
    --trees-item-git-status-color: var(--trees-git-deleted-color);
  }

  [data-item-git-status="ignored"] {
    --trees-item-git-status-color: var(--trees-git-ignored-color);

    & > [data-item-section="icon"] {
      opacity: .5;
    }
  }

  [data-item-section="git"] [data-icon-name="file-tree-icon-dot"] {
    transform: translateY(calc(.65ex - 50%));
  }

  [data-item-git-status="modified"] {
    --trees-item-git-status-color: var(--trees-git-modified-color);
  }

  [data-item-git-status="renamed"] {
    --trees-item-git-status-color: var(--trees-git-renamed-color);
  }

  [data-item-git-status="untracked"] {
    --trees-item-git-status-color: var(--trees-git-untracked-color);
  }

  [data-item-drag-target="true"] {
    background-color: var(--trees-selected-bg);
  }

  [data-item-dragging="true"] {
    opacity: .5;
  }

  [data-item-section="lock"] {
    color: var(--trees-fg-muted);
    flex: none;
    align-items: center;
    margin-left: auto;
    display: flex;
  }

  [data-item-section="lock"] svg {
    display: block;
  }

  [data-type="header-slot"] {
    flex: none;
    display: block;
  }

  [data-type="context-menu-wash"] {
    z-index: 3;
    touch-action: none;
    background-color: #0000;
    position: absolute;
    inset: 0;
  }

  [data-type="context-menu-anchor"] {
    top: 0;
    right: var(--trees-context-menu-trigger-inline-offset);
    z-index: 4;
    align-items: center;
    display: none;
    position: absolute;

    &[data-visible="true"] {
      display: flex;
    }
  }

  [data-file-tree-virtualized-root="true"][data-is-scrolling] [data-type="context-menu-anchor"] {
    display: none;
  }

  [data-type="context-menu-anchor"] > slot[name="context-menu"] {
    flex: 0 0 0;
    width: 0;
    min-width: 0;
    display: block;
    overflow: visible;
  }

  [data-type="context-menu-trigger"] {
    all: unset;
    width: var(--trees-action-lane-width);
    color: var(--trees-fg-muted);
    fill: currentColor;
    cursor: pointer;
    font-family: var(--trees-font-family);
    font-size: var(--trees-font-size);
    border-top-right-radius: var(--trees-border-radius);
    border-bottom-right-radius: var(--trees-border-radius);
    margin: var(--trees-focus-ring-width);
    height: calc(var(--trees-row-height) - var(--trees-focus-ring-width) * 2);
    border-width: 0;
    justify-content: center;
    align-items: center;
    transition: color .12s;
    display: flex;
  }

  [data-type="context-menu-trigger"]:hover, [data-type="context-menu-trigger"][aria-expanded="true"] {
    color: var(--trees-fg);
  }

  [data-truncate-container] {
    --truncate-internal-marker-fade-width: var(--truncate-marker-fade-width, 2px);
    --truncate-internal-marker-gap: var(--truncate-marker-gap, 0px);
    --truncate-internal-marker-opacity: var(--truncate-marker-opacity, 50%);
    --truncate-internal-middle-marker-opacity: var(--truncate-middle-marker-opacity, 80%);
    --truncate-internal-marker-background-color: var(--truncate-marker-background-color, light-dark(#fff, #000));
    --truncate-internal-marker-background-overlay-color: var(--truncate-marker-background-overlay-color, transparent);
    --truncate-internal-marker-block-inset: var(--truncate-marker-block-inset, 0px);
    --truncate-internal-marker-fade-out-duration: var(--truncate-marker-fade-out-duration, 0s);
    --truncate-internal-marker-fade-in-duration: var(--truncate-marker-fade-in-duration, .1s);
    --truncate-internal-fade-marker-color: var(--truncate-fade-marker-color, #000);
    --truncate-internal-fade-marker-width: var(--truncate-fade-marker-width, .2lh);
    --truncate-internal-single-line-height: 1lh;
    height: var(--truncate-internal-single-line-height);
    min-width: 0;
    margin-top: -1px;
    margin-bottom: -1px;
    overflow: hidden;
  }

  [data-truncate-marker] {
    height: var(--truncate-internal-single-line-height);
    padding-block: var(--truncate-internal-marker-block-inset);
    box-sizing: border-box;
    z-index: 2;
    color: color-mix(in srgb,
      currentColor var(--truncate-internal-marker-opacity),
      transparent);
    opacity: 0;
    transition: opacity var(--truncate-internal-marker-fade-out-duration)
      ease-in-out;
    background-clip: content-box;
    align-items: center;
    display: flex;
    position: absolute;
  }

  @container measure (height > 1lh) {
    [data-truncate-marker] {
      opacity: 1;
      transition: opacity var(--truncate-internal-marker-fade-in-duration)
        ease-in-out;
    }
  }

  [data-truncate-grid] {
    display: grid;
    position: relative;
  }

  [data-truncate-content="visible"] {
    white-space: nowrap;
  }

  [data-truncate-content="overflow"] {
    opacity: 0;
    pointer-events: none;
    user-select: none;
    word-break: break-all;
    margin-top: calc(-1 * var(--truncate-internal-single-line-height));
  }

  [data-truncate-marker-cell] {
    user-select: none;
    pointer-events: none;
    overflow: visible;
    container: measure / size;
  }

  [data-truncate-container="truncate"] {
    & [data-truncate-grid] {
      grid-template-columns: minmax(0, max-content) 0;
    }

    & [data-truncate-marker] {
      right: 0;
    }

    & [data-truncate-fade] {
      margin-right: calc(-2 * var(--truncate-internal-fade-marker-width));
    }
  }

  [data-truncate-container="fruncate"] {
    & [data-truncate-grid] {
      grid-template-columns: 0 minmax(0, max-content) auto;
    }

    & [data-truncate-content] {
      direction: rtl;
    }

    & [data-truncate-content] > span {
      unicode-bidi: plaintext;
    }

    & [data-truncate-fade] {
      margin-left: calc(-2 * var(--truncate-internal-fade-marker-width));
    }
  }

  [data-truncate-variant="default"] {
    & [data-truncate-marker] {
      background-color: var(--truncate-internal-marker-background-color);
      background-image: linear-gradient(var(--truncate-internal-marker-background-overlay-color),
        var(--truncate-internal-marker-background-overlay-color));
    }

    & [data-truncate-marker]:after, & [data-truncate-marker]:before {
      content: "";
      width: calc(var(--truncate-internal-marker-fade-width) +
          var(--truncate-internal-marker-gap));
      height: max(0px,
        calc(var(--truncate-internal-single-line-height) -
            var(--truncate-internal-marker-block-inset) * 2));
      background-color: var(--truncate-internal-marker-background-color);
      background-image: linear-gradient(var(--truncate-internal-marker-background-overlay-color),
        var(--truncate-internal-marker-background-overlay-color));
      -webkit-mask-image: linear-gradient(var(--truncate-internal-fade-dir),
        #000 0%,
        #000 var(--truncate-internal-marker-gap),
        transparent 100%);
      mask-image: linear-gradient(var(--truncate-internal-fade-dir),
        #000 0%,
        #000 var(--truncate-internal-marker-gap),
        transparent 100%);
      position: absolute;
      inset-block-start: var(--truncate-internal-marker-block-inset);
    }

    & [data-truncate-marker]:after {
      --truncate-internal-fade-dir: to right;
      right: calc(-1 *
          (
            var(--truncate-internal-marker-fade-width) +
              var(--truncate-internal-marker-gap)
          ));
    }

    & [data-truncate-marker]:before {
      --truncate-internal-fade-dir: to left;
      left: calc(-1 *
          (
            var(--truncate-internal-marker-fade-width) +
              var(--truncate-internal-marker-gap)
          ));
    }
  }

  [data-truncate-variant="fade"] {
    & [data-truncate-marker] {
      background: none;
    }
  }

  [data-truncate-fade] {
    box-shadow: 0 0 calc(var(--truncate-internal-fade-marker-width) / 2)
        var(--truncate-internal-fade-marker-color),
      0 0 var(--truncate-internal-fade-marker-width)
        var(--truncate-internal-fade-marker-color);
    width: calc(var(--truncate-internal-fade-marker-width) * 2);
    height: calc(var(--truncate-internal-single-line-height) -
        (var(--truncate-internal-fade-marker-width) * 2));
    margin: var(--truncate-internal-fade-marker-width) 0;
  }

  [data-truncate-group-container="middle"] {
    & [data-truncate-container] {
      --truncate-marker-opacity: var(--truncate-internal-middle-marker-opacity);
    }

    min-width: 0;
    display: flex;

    & > div {
      min-width: 0;
    }

    & > div[data-truncate-segment-priority="1"] {
      flex: 0 1 max-content;
    }

    & > div[data-truncate-segment-priority="2"] {
      flex: 0 999999 max-content;
    }
  }
}

@layer theme, unsafe;
`,Tr=`@layer base, unsafe;`;function Er(e){return`${Tr}
@layer base {
  ${e}
}`}function Dr(e){return`${Tr}
@layer unsafe {
  ${e}
}`}var Or=new WeakMap;function kr(e){let t=Or.get(e);if(t!=null)return t;let n=document.createElement(`div`);n.setAttribute(S,`true`);let r=document.createElement(`div`);r.style.position=`relative`,r.style.height=`200%`,n.appendChild(r),e.appendChild(n);let i=Math.max(n.offsetWidth-n.clientWidth,0);return n.remove(),Or.set(e,i),i}function Ar(e,t){if(!e.isConnected)return;let n=kr(t);if(n==null)return;let r=t.querySelector(`style[${C}]`),i=r instanceof HTMLStyleElement?r:document.createElement(`style`);r instanceof HTMLStyleElement||(i.setAttribute(C,``),t.appendChild(i)),i.textContent=`:host { ${w}: ${n}px; }`}var jr;function Mr(e){if(typeof CSSStyleSheet<`u`&&typeof CSSStyleSheet.prototype.replaceSync==`function`&&`adoptedStyleSheets`in e){jr??(jr=new CSSStyleSheet,jr.replaceSync(Er(wr)));let t=!1;try{e.adoptedStyleSheets=[jr],t=!0}catch{}if(t){e.querySelector(`style[${b}]`)?.remove();return}}if(e.querySelector(`style[data-file-tree-style]`)==null){let t=document.createElement(`style`);t.setAttribute(b,``),t.textContent=Er(wr),e.prepend(t)}}function Nr(e,t){Pr(e,t),Mr(t),Ar(e,t)}function Pr(e,t){let n=e.querySelector(`template[shadowrootmode="open"], template[data-file-tree-shadowrootmode="open"]`);n instanceof HTMLTemplateElement&&(t.childNodes.length>0||(t.appendChild(n.content.cloneNode(!0)),n.hasAttribute(`shadowrootmode`)&&n.remove()))}if(typeof HTMLElement<`u`&&customElements.get(`file-tree-container`)==null){class e extends HTMLElement{constructor(){super()}connectedCallback(){let e=this.shadowRoot??this.attachShadow({mode:`open`});Nr(this,e)}}if(customElements.define(y,e),typeof document<`u`)for(let e of Array.from(document.querySelectorAll(y)))e instanceof HTMLElement&&Nr(e,e.shadowRoot??e.attachShadow({mode:`open`}))}var Fr=e=>e.startsWith(`f::`)?e.slice(3):e;function Ir(e){let t=e.lastIndexOf(`/`);return t<0?{parentPath:``,baseName:e}:{parentPath:e.slice(0,t),baseName:e.slice(t+1)}}function Lr(e,t){return e===``?t:`${e}/${t}`}function Rr({files:e,path:t,isFolder:n,nextBasename:r}){let i=Fr(t),a=r.trim();if(a.length===0)return{error:`Name cannot be empty.`};if(a.includes(`/`))return{error:`Name cannot include "/".`};let{parentPath:o,baseName:s}=Ir(i);if(a===s)return{nextFiles:e,sourcePath:i,destinationPath:i,isFolder:n};let c=Lr(o,a),l=Array(e.length),u=new Set;if(!n){let t=`${c}/`,r=!1;for(let n=0;n<e.length;n++){let a=e[n];if(a!==i&&a.startsWith(t))return{error:`"${c}" already exists.`};let o=a===i?c:a;if(u.has(o))return{error:`"${c}" already exists.`};u.add(o),l[n]=o,a===i&&(r=!0)}return r?{nextFiles:l,sourcePath:i,destinationPath:c,isFolder:n}:{error:`Could not find the selected file to rename.`}}let d=`${i}/`,f=`${c}/`,p=0;for(let t=0;t<e.length;t++){let n=e[t],r=n===i||n.startsWith(d);if(!r&&(n===c||n.startsWith(f)))return{error:`"${c}" already exists.`};let a=r?`${c}${n.slice(i.length)}`:n;if(u.has(a))return{error:`"${c}" already exists.`};u.add(a),l[t]=a,r&&p++}return p===0?{error:`Could not find the selected folder to rename.`}:{nextFiles:l,sourcePath:i,destinationPath:c,isFolder:n}}function zr(e){return e.endsWith(`/`)}function Br(e){let t=e.endsWith(`/`)?e.slice(0,-1):e,n=t.lastIndexOf(`/`),r=n<0?t:t.slice(n+1);return e.endsWith(`/`)?`${r}/`:r}function Vr(e){let t=[],n=new Set;for(let r of e)n.has(r)||(n.add(r),t.push(r));let r=new Set;for(let e of t.toSorted((e,t)=>e.length===t.length?e.localeCompare(t):e.length-t.length)){let t=(e.endsWith(`/`)?e.slice(0,-1):e).split(`/`),n=!1;for(let e=0;e<t.length-1;e+=1){let i=`${t.slice(0,e+1).join(`/`)}/`;if(r.has(i)){n=!0;break}}n||r.add(e)}return t.filter(e=>r.has(e))}function Hr(e,t){return t.includes(e)?Vr(t):[e]}function Ur(e,t){return e===t?!0:e==null||t==null?!1:e.kind===t.kind&&e.directoryPath===t.directoryPath&&e.flattenedSegmentPath===t.flattenedSegmentPath&&e.hoveredPath===t.hoveredPath}function Wr(e,t){return{draggedPaths:e,target:t}}function Gr(e,t){if(t.kind!==`directory`||t.directoryPath==null)return!1;for(let n of e)if(zr(n)&&(t.directoryPath===n||t.directoryPath.startsWith(n)))return!0;return!1}function Kr(e,t){return t.kind===`root`||t.directoryPath==null?Br(e):t.directoryPath}function qr(e,t){let n=e.map(e=>{let n=Kr(e,t);return n===e?null:{from:e,to:n,type:`move`}}).filter(e=>e!=null);return n.length===0?null:{operations:n,result:{draggedPaths:e,operation:n.length===1?`move`:`batch`,target:t}}}function Jr(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function Yr(e,t,n){let{paths:r,preparedInput:i}=e;if(i==null){if(r==null)throw Error(`FileTree requires paths or preparedInput`);return{paths:r,preparedInput:void 0}}let a=i.paths;if(r==null)return{paths:a,preparedInput:i};if(!Jr(yr.preparePaths(r,n==null?{}:{sort:n}),a))throw Error(`FileTree ${t} received paths and preparedInput for different path lists`);return{paths:a,preparedInput:i}}function Xr(e){return e.operation===`add`||e.operation===`remove`||e.operation===`move`||e.operation===`batch`}function Zr(e,t,n){if(e===t)return n;let r=t.endsWith(`/`)?t:`${t}/`;return e.startsWith(r)?`${n.endsWith(`/`)?n:`${n}/`}${e.slice(r.length)}`:e}function Qr(e,t){if(e===t)return!0;let n=t.endsWith(`/`)?t:`${t}/`;return e.startsWith(n)}function $r(e,t,n=!1){if(e==null)return null;switch(t.operation){case`add`:case`expand`:case`collapse`:case`mark-directory-unloaded`:case`begin-child-load`:case`apply-child-patch`:case`complete-child-load`:case`fail-child-load`:case`cleanup`:return e;case`remove`:return Qr(e,t.path)?n?e:null:e;case`move`:return Zr(e,t.from,t.to);case`batch`:{let r=e;for(let e of t.events)if(r=$r(r,e,n),r==null)return null;return r}}}function ei(e){return{canonicalChanged:e.canonicalChanged,projectionChanged:e.projectionChanged,visibleCountDelta:e.visibleCountDelta}}function ti(e){switch(e.operation){case`add`:return{...ei(e),operation:`add`,path:e.path};case`remove`:return{...ei(e),operation:`remove`,path:e.path,recursive:e.recursive};case`move`:return{...ei(e),from:e.from,operation:`move`,to:e.to}}}function ni(e){return{...ei(e),events:e.events.filter(e=>e.operation===`add`||e.operation===`remove`||e.operation===`move`).map(e=>ti(e)),operation:`batch`}}function ri(e){switch(e.operation){case`add`:case`remove`:case`move`:return ti(e);case`batch`:return ni(e);default:return null}}function ii(e,t){if(e.size!==t.length)return!1;for(let n of t)if(!e.has(n))return!1;return!0}function ai(e){let t=e.endsWith(`/`)?e.slice(0,-1):e;if(t.length===0)return[];let n=t.split(`/`);return n.slice(0,-1).map((e,t)=>`${n.slice(0,t+1).join(`/`)}/`)}function oi(e){return ai(e).at(-1)??null}function si(e,t){return t==null?e:e.startsWith(t)?e.slice(t.length):e}function ci(e){return e.endsWith(`/`)}var li=e=>e.toLowerCase();function ui(e){let t=e.endsWith(`/`)?e.slice(0,-1):e,n=t.lastIndexOf(`/`);return n<0?t:t.slice(n+1)}function di(e){return e.endsWith(`/`)?e.slice(0,-1):e}function fi(e,t){return t&&!e.endsWith(`/`)?`${e}/`:e}var pi=e=>{let t=e.trim();return t.length===0?``:(t.includes(`\\`)?t.replaceAll(`\\`,`/`):t).toLowerCase()},mi=Symbol(`FILE_TREE_RENAME_VIEW`),hi=512,gi=512;function _i(e){return e===`top`||e===`center`?e:`nearest`}function vi(e,t,n){if(e===0)return-1;if(n!=null){let e=t(n);if(e!=null)return e;let r=ai(n);for(let e=r.length-1;e>=0;--e){let n=r[e];if(n==null)continue;let i=t(n);if(i!=null)return i}}return 0}function yi(e,t,n){if(e.paths.length===0)return{focusedIndex:-1,getParentIndex:e.getParentIndex,paths:e.paths,posInSetByIndex:e.posInSetByIndex,setSizeByIndex:e.setSizeByIndex};if(t==null)return{focusedIndex:0,getParentIndex:e.getParentIndex,paths:e.paths,posInSetByIndex:e.posInSetByIndex,setSizeByIndex:e.setSizeByIndex};let r=n??(t=>e.visibleIndexByPath.get(t)??null);return{focusedIndex:vi(e.paths.length,r,t),getParentIndex:e.getParentIndex,paths:e.paths,posInSetByIndex:e.posInSetByIndex,setSizeByIndex:e.setSizeByIndex}}var bi=class e{static{Object.defineProperty(e.prototype,mi,{configurable:!0,value(){return{cancel:()=>{this.#J()},commit:()=>{this.#Y()},getPath:()=>this.#T,getValue:()=>this.#E,isActive:()=>this.#T!=null,setValue:e=>{this.#X(e)}}},writable:!0})}#e;#t=new Set;#n=new Map;#r=null;#i=null;#a=new Map;#o=new Map;#s=-1;#c=null;#l=!1;#u=e=>-1;#d=new Map;#f=null;#p=null;#m=null;#h=null;#g=null;#_;#v;#y;#b=[];#x=new Int32Array;#S=new Int32Array;#C=void 0;#w=!1;#T=null;#E=``;#D=!1;#O=new Set;#k=new Set;#A=[];#j;#M=null;#N=null;#P=null;#F=null;#I=null;#L=null;#R=null;#z=0;#B=null;#V=new Set;#H=0;#U;#W=0;#G=!1;#K=0;#q;constructor(e){let{dragAndDrop:t,fileTreeSearchMode:n,initialSearchQuery:r,initialSelectedPaths:i,renaming:a,onSearchChange:o,paths:s,preparedInput:c,...l}=e,u=Yr({paths:s,preparedInput:c},`constructor`,l.sort);this.#e=l,t!=null&&t!==!1&&(this.#r=t===!0?{}:t),this.#w=a!=null&&a!==!1,a!=null&&a!==!1&&a!==!0&&(this.#C=a.canRename,this.#v=a.onError,this.#_=a.onRename),this.#y=o,this.#j=n??`hide-non-matches`,this.#U=this.#ue(u.paths,u.preparedInput);let d=i?.map(e=>this.#Pe(e)).filter(e=>e!=null)??[],f=d.at(-1)??null;d.length>0&&(this.#V=new Set(d),this.#B=f,this.#H=1),this.#Me(f,!1),r!=null&&this.#Ee(r,!1),this.#q=this.#Ve()}destroy(){this.#q?.(),this.#q=null,this.#n.clear(),this.#t.clear(),this.#d.clear(),this.#i=null,this.#ge()}focusFirstItem(){this.#xe().length>0&&this.#Ie(0)}focusLastItem(){this.#K<=0||(this.#Le(),this.#Ie(this.#K-1))}focusNextItem(){this.#je(1)}focusParentItem(){if(this.#c==null)return;let e=oi(this.#c);if(e==null)return;let t=this.#Q(e);t>=0&&this.#Ie(t)}focusPath(e){let t=this.#U.getPathInfo(e)?.path??null;if(t==null)return;this.#Le();let n=this.#Q(t);n>=0&&this.#Ie(n)}scrollToPath(e,t){let n=this.#U.getPathInfo(e)?.path??null;if(n==null)return;this.#Le();let r=this.#Se(n);r<0||this.#Ne(r)!=null&&(t?.focus!==!1&&this.#Ie(r,!1),this.#R={id:this.#z+=1,offset:_i(t?.offset),visibleIndex:r},this.#Oe())}focusMountedPathFromInput(e){let t=this.#U.getPathInfo(e)?.path??null;if(t==null)return;let n=this.#Q(t);n>=0&&this.#Ie(n)}focusNearestPath(e){let t=this.resolveNearestVisiblePath(e);if(t==null)return null;let n=this.#Q(t);return n>=0?(this.#Ie(n),this.#xe()[n]??t):null}focusPreviousItem(){this.#je(-1)}getFocusedIndex(){return this.#s}getFocusedItem(){return this.#c==null?null:this.#$(this.#c)}getFocusedPath(){return this.#c}getScrollRequest(){return this.#R}clearScrollRequest(e){this.#R?.id===e&&(this.#R=null)}resolveNearestVisiblePath(e){let t=this.#xe();if(this.#K===0)return null;if(e==null)return this.#c??t[0]??null;let n=this.#U.getPathInfo(e)?.path??e,r=this.#Q(n);return r>=0?t[r]??n:this.#Z(n)??this.#c??t[0]??null}getSelectedPaths(){return[...this.#V]}getSelectionVersion(){return this.#H}getVisibleCount(){return this.#K}getVisibleRows(e,t){if(t<e||this.#K===0)return[];let n=Math.max(0,e),r=Math.min(this.#K-1,t);if(r<n)return[];let i=r-n+1;if(this.#I==null&&!this.#l&&r>=this.#b.length&&i<=gi){let e=[];for(let t=n;t<=r;t+=1){let n=this.#U.getVisibleRowContext(t);if(n==null)break;e.push(this.#te(n))}return e}if(!this.#l&&r>=this.#b.length&&this.#Le(),this.#I!=null){let e=Array.from({length:r-n+1},(e,t)=>this.#Ce(n+t)),t=new Map,i=e[0]??-1,a=i;for(let n=1;n<=e.length;n+=1){let r=e[n];r!=null&&r===a+1?a=r:(i>=0&&this.#U.getVisibleSlice(i,a).forEach((e,n)=>{t.set(i+n,e)}),r==null?(i=-1,a=-1):(i=r,a=r))}return Array.from({length:r-n+1},(e,r)=>{let i=n+r,a=this.#Ce(i),o=t.get(a),s=this.#b[a];if(o==null||s==null)throw Error(`Missing projection row for filtered visible index ${String(i)}`);return this.#ee(o,i,a,{ancestorPaths:this.#ie(a),path:s})})}return this.#U.getVisibleSlice(n,r).map((e,t)=>{let r=n+t,i=this.#b[r];if(i==null)throw Error(`Missing projection path for visible index ${String(r)}`);return this.#ee(e,r,r,{ancestorPaths:this.#ie(r),path:i})})}getStickyRowCandidates(e,t){if(this.#I!=null)return null;if(this.#K===0||e<=0||t<=0)return[];let n=[];for(let r=0;r<this.#K;r+=1){let i=e+r*t,a=Math.min(this.#K-1,Math.floor(i/t)),o=this.#ne(a,r)??(a>0?this.#ne(a-1,r):void 0);if(o==null)break;n.push({row:this.#te(o),subtreeEndIndex:o.subtreeEndIndex})}return n}getItem(e){let t=this.#U.getPathInfo(e);return t==null?null:this.#$(t.path,t)}resolveMountedDirectoryPathFromInput(e){let t=this.#U.getPathInfo(e);return t?.kind===`directory`?t.path:null}toggleMountedDirectoryFromInput(e){let t=this.resolveMountedDirectoryPathFromInput(e);t!=null&&(this.#N!=null&&this.#N.length>0&&(this.#O.has(t)?this.#O.delete(t):this.#U.isExpanded(t)&&this.#O.add(t)),this.#He(t))}selectAllVisiblePaths(){this.#Le();let e=[...this.#xe()];this.#oe(e,this.#c??this.#B)}selectOnlyPath(e){let t=this.#Pe(e);t!=null&&this.#oe([t],t)}selectOnlyMountedPathFromInput(e){this.#oe([e],e)}selectPath(e){let t=this.#Pe(e);t==null||this.#V.has(t)||this.#oe([...this.#V,t])}deselectPath(e){let t=this.#Pe(e);t!=null&&this.#V.has(t)&&this.#oe([...this.#V].filter(e=>e!==t))}toggleFocusedSelection(){this.#c!=null&&this.togglePathSelectionFromInput(this.#c)}togglePathSelection(e){let t=this.#Pe(e);t!=null&&(this.#V.has(t)?this.deselectPath(t):this.selectPath(t))}togglePathSelectionFromInput(e){let t=this.#Pe(e);t!=null&&(this.#V.has(t)?this.#oe([...this.#V].filter(e=>e!==t),t):this.#oe([...this.#V,t],t))}selectPathRange(e,t){let n=this.#Pe(e);if(n==null)return;this.#Le();let r=this.#B,i=r==null?-1:this.#we(r),a=this.#we(n);if(i===-1||a===-1){let e=t?[...this.#V,n]:[n];this.#oe(e,n);return}let[o,s]=i<=a?[i,a]:[a,i],c=this.#xe().slice(o,s+1),l=t?[...this.#V,...c]:c;this.#oe(l,r)}extendSelectionFromFocused(e){if(this.#c==null)return;let t=this.#s;if(t===-1)return;let n=Math.min(this.#K-1,Math.max(0,t+e));if(n===t)return;!this.#l&&n>=this.#b.length&&this.#Le();let r=this.#xe(),i=r[t]??null,a=r[n]??null;if(i==null||a==null)return;let o=new Set(this.#V);o.has(i)&&o.has(a)?o.delete(i):o.add(a),this.#oe([...o],this.#B??i,!1),this.#Ie(n)}getDragAndDropConfig(){return this.#r}isDragAndDropEnabled(){return this.#r!=null}getDragSession(){return this.#i==null?null:{draggedPaths:[...this.#i.draggedPaths],primaryPath:this.#i.primaryPath,target:this.#i.target==null?null:{...this.#i.target}}}startDrag(e){if(this.#r==null)return!1;let t=this.#Pe(e);if(t==null||this.#N!=null&&this.#N.length>0)return!1;let n=this.getSelectedPaths(),r=Hr(t,n);return this.#r.canDrag?.(r)!==!1&&(n.includes(t)||this.#oe([t],t,!1),this.#Fe(t),this.#i={draggedPaths:r,primaryPath:t,target:null},this.#Oe(),!0)}setDragTarget(e){let t=this.#i;if(t==null)return;let n=e;if(n!=null){let e=Wr(t.draggedPaths,n);(Gr(t.draggedPaths,n)||this.#r?.canDrop?.(e)===!1)&&(n=null)}Ur(t.target,n)||(this.#i={...t,target:n},this.#Oe())}cancelDrag(){this.#i!=null&&(this.#i=null,this.#Oe())}completeDrag(){let e=this.#i;if(e==null)return!1;this.#i=null;let t=e.target==null?null:{...e.target};if(t==null)return this.#Oe(),!1;let n=Wr(e.draggedPaths,t);if(Gr(e.draggedPaths,t)||this.#r?.canDrop?.(n)===!1)return this.#Oe(),!1;let r=qr(e.draggedPaths,t);if(r==null)return this.#Oe(),!1;try{if(r.operations.length===1){let e=r.operations[0];if(e==null||e.type!==`move`)throw Error(`Expected a single move operation for one-item drops`);this.#U.move(e.from,e.to,{collision:e.collision})}else this.#le(r.operations),this.#U.batch(r.operations)}catch(e){return this.#Oe(),this.#r?.onDropError?.(e instanceof Error?e.message:String(e),n),!1}return this.#r?.onDropComplete?.(r.result),!0}subscribe(e){return this.#t.add(e),e(),()=>{this.#t.delete(e)}}add(e){this.#U.add(e)}remove(e,t={}){this.#U.remove(e,t)}move(e,t,n={}){this.#U.move(e,t,n)}batch(e){this.#U.batch(e)}onMutation(e,t){let n=e,r=t,i=this.#n.get(n);return i??(i=new Set,this.#n.set(n,i)),i.add(r),()=>{let e=this.#n.get(n);e?.delete(r),e?.size===0&&this.#n.delete(n)}}setSearch(e){this.#Ee(e,!0)}openSearch(e=``){this.#Ee(e,!0)}closeSearch(){this.#Ee(null,!0)}isSearchOpen(){return this.#N!==null}getSearchValue(){return this.#N??``}getSearchMatchingPaths(){return this.#A}focusNextSearchMatch(){this.#Te(1)}focusPreviousSearchMatch(){this.#Te(-1)}startRenaming(e=this.#c??``,t={}){if(!this.#w)return!1;let n=this.#U.getPathInfo(e);if(n==null)return!1;let r=n.path,i=ci(r),a=di(r);if(this.#C?.({isFolder:i,path:a})===!1)return!1;for(let e of ai(r))this.#U.isExpanded(e)||this.#U.expand(e);return this.#oe([r],r,!1),this.#N!=null&&(this.#Ee(null,!1),this.#y?.(this.#N)),this.#Fe(r),this.#T=r,this.#E=ui(r),this.#D=t.removeIfCanceled??!1,this.#Oe(),!0}#J(){if(this.#T==null)return;let e=this.#T,t=this.#D;this.#T=null,this.#E=``,this.#D=!1,t?this.remove(e,ci(e)?{recursive:!0}:void 0):(this.#Fe(e),this.#Oe())}#Y(){let e=this.#T;if(e==null)return;if(this.#D&&this.#E.trim().length===0){this.#T=null,this.#E=``,this.#D=!1,this.remove(e,ci(e)?{recursive:!0}:void 0);return}let t=ci(e),n=Rr({files:this.#U.list(),isFolder:t,nextBasename:this.#E,path:di(e)});this.#T=null,this.#E=``,this.#D=!1,`error`in n?(this.#Fe(e),this.#v?.(n.error),this.#Oe()):n.sourcePath===n.destinationPath?(this.#Fe(e),this.#Oe()):(this.#_?.({destinationPath:n.destinationPath,isFolder:n.isFolder,sourcePath:n.sourcePath}),this.move(fi(n.sourcePath,t),fi(n.destinationPath,t)))}#X(e){this.#T!=null&&this.#E!==e&&(this.#E=e,this.#Oe())}resetPaths(e,t={}){let n=!Array.isArray(e),r=n?void 0:e,i=n?e:t,a=this.#U.list().length,o=this.#K,s=Yr({paths:r,preparedInput:i.preparedInput},`resetPaths`,this.#e.sort),c=this.#ue(s.paths,s.preparedInput,i.initialExpandedPaths),l=this.#c,u=this.#T,d=this.getSelectedPaths(),f=this.#B;this.#q?.(),this.#U=c,this.#d.clear(),this.#ge();let p=d.map(e=>c.getPathInfo(e)?.path??null).filter(e=>e!=null),m=!ii(this.#V,p);this.#V=new Set(p),m&&(this.#H+=1),this.#B=f==null?null:c.getPathInfo(f)?.path??null,this.#T=u==null?null:c.getPathInfo(u)?.path??null,this.#T??(this.#E=``,this.#D=!1),this.#Me(l,l!=null||p.length>0||this.#B!=null),this.#q=this.#Ve(),this.#Oe(),this.#ke({canonicalChanged:!0,operation:`reset`,pathCountAfter:s.paths.length,pathCountBefore:a,projectionChanged:!0,usedPreparedInput:i.preparedInput!=null,visibleCountDelta:this.#K-o})}#Z(e){this.#Le();let t=oi(e),n=si(e,t),r=null,i=null;for(let e of this.#xe()){if(oi(e)!==t)continue;let a=si(e,t);if(a<n)r=e;else if(a>n){i=e;break}}return r??i}#Q(e){let t=this.#we(e);if(t!==-1)return t;let n=ai(e);for(let e=n.length-1;e>=0;--e){let t=n[e];if(t==null)continue;let r=this.#we(t);if(r!==-1)return r}return this.#xe().length>0?0:-1}#$(e,t){let n=this.#d.get(e);if(n!=null)return n;let r=t??this.#U.getPathInfo(e);if(r==null)return null;let i=r.kind===`directory`?this.#se(r.path):this.#ce(r.path);return this.#d.set(r.path,i),i}#ee(e,t,n,r){return{ancestorPaths:r.ancestorPaths,depth:e.depth,flattenedSegments:e.flattenedSegments?.map(e=>({isTerminal:e.isTerminal,name:e.name,path:e.path})),hasChildren:e.hasChildren,index:t,isExpanded:e.isExpanded,isFlattened:e.isFlattened,isFocused:r.path===this.#c,isSelected:this.#V.has(r.path),kind:e.kind,level:e.depth,name:e.name,path:r.path,posInSet:r.posInSet??this.#x[n]??0,setSize:r.setSize??this.#S[n]??0}}#te(e){return this.#ee(e.row,e.index,e.index,{ancestorPaths:e.ancestorPaths,path:e.row.path,posInSet:e.posInSet,setSize:e.setSize})}#ne(e,t){let n=this.#U.getVisibleRowContext(e);return n==null?void 0:n.ancestorRows[t]??(t===n.ancestorRows.length&&n.row.kind===`directory`&&n.row.isExpanded?n:void 0)}#re(e){let t=this.#a.get(e);if(t!=null)return t;let n=this.#u(e),r=n<0?[]:[...this.#re(n),n];return this.#a.set(e,r),r}#ie(e){let t=this.#o.get(e);if(t!=null)return t;let n=this.#re(e).map(e=>this.#b[e]??``).filter(e=>e!==``);return this.#o.set(e,n),n}#ae(e){this.#U.collapse(e)}#oe(e,t=this.#B,n=!0){let r=[...new Set(e)],i=!ii(this.#V,r),a=this.#B!==t;(i||a)&&(this.#V=new Set(r),this.#B=t,i&&(this.#H+=1),n&&this.#Oe())}#se(e){return{collapse:()=>{this.#ae(e)},deselect:()=>{this.deselectPath(e)},expand:()=>{this.#Ae(e)},focus:()=>{this.focusPath(e)},getPath:()=>e,isDirectory:()=>!0,isExpanded:()=>this.#U.isExpanded(e),isFocused:()=>this.#c===e,isSelected:()=>this.#V.has(e),select:()=>{this.selectPath(e)},toggleSelect:()=>{this.togglePathSelection(e)},toggle:()=>{this.#He(e)}}}#ce(e){return{deselect:()=>{this.deselectPath(e)},focus:()=>{this.focusPath(e)},getPath:()=>e,isDirectory:()=>!1,isFocused:()=>this.#c===e,isSelected:()=>this.#V.has(e),select:()=>{this.selectPath(e)},toggleSelect:()=>{this.togglePathSelection(e)}}}#le(e){let t=this.#U.list();this.#ue(t).batch(e)}#ue(e,t,n){return new yr({...this.#e,paths:e,preparedInput:t,...n===void 0?{}:{initialExpandedPaths:n}})}#de(){return this.#h??=this.#U.list(),this.#h}#fe(){if(this.#m!=null)return this.#m;let e=new Set;for(let t of this.#de()){e.add(t);for(let n of ai(t))e.add(n)}return this.#m=[...e].sort(),this.#m}#pe(){return this.#g??=this.#de().map(li),this.#g}#me(){return this.#f??=this.#fe().filter(e=>e.endsWith(`/`)),this.#f}#he(){return this.#p??=this.#me().map(li),this.#p}#ge(){this.#f=null,this.#p=null,this.#m=null,this.#h=null,this.#g=null}#_e(){return this.#me().filter(e=>this.#U.isExpanded(e))}#ve(e){let t=new Set(this.#M??[]);if(e)for(let e of this.#V)for(let n of ai(e))t.add(n);this.#ye(t)}#ye(e){this.#G=!0;try{for(let t of this.#me()){let n=e.has(t),r=this.#U.isExpanded(t);n&&!r?this.#U.expand(t):!n&&r&&this.#U.collapse(t)}}finally{this.#G=!1}}#be(){if(this.#N==null||this.#N.length===0){this.#I=null,this.#L=null,this.#F=null,this.#K=this.#W;return}let e=this.#b;if(this.#j!==`hide-non-matches`||this.#k.size===0){this.#I=null,this.#L=null,this.#F=null,this.#K=this.#W;return}let t=[],n=[],r=new Map,i=this.#P;for(let[a,o]of e.entries())i?.has(o)===!0&&(r.set(o,n.length),t.push(a),n.push(o));this.#I=t,this.#L=n,this.#F=r,this.#K=n.length}#xe(){return this.#L??this.#b}#Se(e){return this.#L==null?this.#U.getVisibleIndex(e)??-1:this.#F?.get(e)??-1}#Ce(e){return this.#I?.[e]??e}#we(e){return this.#F?.get(e)??this.#U.getVisibleIndex(e)??-1}#Te(e){let t=this.#A;if(t.length===0)return;let n=this.#c,r=n==null?-1:t.indexOf(n),i=t[r<0?e>0?0:t.length-1:Math.min(t.length-1,Math.max(0,r+e))];i!=null&&this.focusPath(i)}#Ee(e,t){let n=e==null?null:pi(e),r=this.#N;if(r!==n){if(r==null&&n!=null&&(this.#M=this.#_e()),this.#N=n,n==null)this.#O.clear(),this.#ve(!0),this.#M=null,this.#k.clear(),this.#A=[],this.#P=null,this.#Me(this.#c,!0);else if(n.length===0)this.#O.clear(),this.#ve(!1),this.#k.clear(),this.#A=[],this.#P=null,this.#Me(this.#c,!0);else{let e=this.#De();this.#Me(e,!0)}t&&(this.#y?.(this.#N),this.#Oe())}}#De(){if(this.#N==null||this.#N.length===0)return this.#k.clear(),this.#A=[],this.#c;this.#Re();let e=this.#N,t=this.#de(),n=this.#pe(),r=[],i=new Set,a=null;for(let o=0;o<t.length;o+=1){if(!n[o].includes(e))continue;let s=t[o];r.push(s),i.add(s),a??=s}let o=this.#me(),s=this.#he();for(let t=0;t<o.length;t+=1){if(!s[t].includes(e))continue;let n=o[t];i.has(n)||(r.push(n),i.add(n),a??=n)}this.#k=i,this.#A=r;let c=this.#j===`hide-non-matches`&&r.length>0?new Set:null;this.#P=c;let l=this.#j===`expand-matches`?new Set(this.#M??[]):new Set;for(let e of r){c?.add(e),e.endsWith(`/`)&&l.add(e);for(let t of ai(e))l.add(t),c?.add(t)}for(let e of this.#O)if(l.delete(e),c!=null){c.add(e);for(let t of ai(e))c.add(t)}return this.#ye(l),a??this.#c}#Oe(){for(let e of this.#t)e()}#ke(e){this.#n.get(e.operation)?.forEach(t=>{t(e)}),this.#n.get(`*`)?.forEach(t=>{t(e)})}#Ae(e){for(let t of ai(e))this.#U.isExpanded(t)||this.#U.expand(t);this.#U.isExpanded(e)||this.#U.expand(e)}#je(e){let t=this.#K;if(t===0)return;let n=this.#s===-1?0:this.#s,r=Math.min(t-1,Math.max(0,n+e));(r!==n||this.#s===-1)&&(!this.#l&&this.#I==null&&r>=this.#b.length&&this.#Le(),this.#Ie(r))}#Me(e,t=!0){let n=this.#U.getVisibleCount();this.#W=n;let r=yi(this.#U.getVisibleTreeProjectionData(t?void 0:Math.min(n,hi)),e,t?e=>this.#U.getVisibleIndex(e):void 0);this.#a.clear(),this.#o.clear(),this.#l=r.paths.length>=n,this.#u=r.getParentIndex,this.#b=r.paths,this.#x=r.posInSetByIndex,this.#S=r.setSizeByIndex,this.#be(),this.#s=e==null?this.#xe().length>0?0:-1:this.#Q(e),this.#c=this.#s<0?null:this.#Ne(this.#s)}#Ne(e){return this.#xe()[e]??(this.#I==null?this.#U.getVisibleRowContext(e)?.row.path??null:null)}#Pe(e){return this.#U.getPathInfo(e)?.path??null}#Fe(e){if(e==null)return;let t=this.#Q(e);t>=0&&this.#Ie(t,!1)}#Ie(e,t=!0){let n=this.#Ne(e);n!=null&&(this.#s!==e||this.#c!==n)&&(this.#s=e,this.#c=n,t&&this.#Oe())}#Le(){this.#l||this.#Me(this.#c,!0)}#Re(){if(this.#O.size!==0)for(let e of[...this.#O])this.resolveMountedDirectoryPathFromInput(e)!==e&&this.#O.delete(e)}#ze(e){if(this.#O.size===0)return;let t=new Set;for(let n of this.#O){let r=$r(n,e);if(r==null)continue;let i=this.#U.getPathInfo(r)?.path??null;i!=null&&i.endsWith(`/`)&&t.add(i)}this.#O=t}#Be(e){this.#ze(e);let t=$r(this.#T,e);t==null&&this.#T!=null&&(this.#E=``),this.#T=t;let n=$r(this.#c,e,!0),r=[...this.#V].map(t=>$r(t,e)).filter(e=>e!=null).map(e=>this.#U.getPathInfo(e)?.path??null).filter(e=>e!=null),i=$r(this.#B,e),a=i==null?null:this.#U.getPathInfo(i)?.path??null,o=[...new Set(r)];return ii(this.#V,o)||(this.#V=new Set(o),this.#H+=1),this.#B=a,n}#Ve(){return this.#U.on(`*`,e=>{if(this.#G)return;e.canonicalChanged&&(this.#d.clear(),this.#ge()),this.#i!=null&&Xr(e)&&(this.#i=null);let t=Xr(e)?this.#Be(e):this.#c,n;if(this.#N!=null&&this.#N.length>0){let e=this.#De();n=this.#c!=null&&this.#P?.has(this.#c)===!0?this.#c:e}else n=this.#N===``?this.#c:t;let r=this.#N!=null||e.operation!==`expand`&&e.operation!==`collapse`;this.#Me(n,r),this.#Oe();let i=ri(e);i!=null&&this.#ke(i)})}#He(e){this.#U.isExpanded(e)?this.#ae(e):this.#Ae(e)}},xi=e=>{if(e==null||e.length===0)return`0`;let t=`${e.length}`;for(let n of e)t+=`\0${n.path}\0${n.status}`;return t};function Si(e){let t=e.endsWith(`/`),n=``,r=-1;for(let t=0;t<=e.length;t+=1)e[t]!==`/`&&t!==e.length?r===-1&&(r=t):r!==-1&&(n!==``&&(n+=`/`),n+=e.slice(r,t),r=-1);return n===``?null:{isDirectory:t,path:n}}function Ci(e){let t=e.endsWith(`/`)?e.slice(0,-1):e;if(t.length===0)return[];let n=[],r=0;for(;;){let e=t.indexOf(`/`,r);if(e===-1)break;n.push(t.slice(0,e+1)),r=e+1}return n}function wi(e,t){return t?`${e}/`:e}function Ti(e,t=null){let n=xi(e==null?void 0:[...e]);if(n===`0`)return null;if(t?.signature===n)return t;let r=new Map,i=new Set,a=new Set,o=new Map;for(let t of e??[]){let e=Di(t);e!=null&&Ai({canonicalPath:e.canonicalPath,changeCountByDirectoryPath:o,directoriesWithChanges:i,ignoredDirectoryPaths:a,isDirectory:e.isDirectory,status:t.status,statusByPath:r})}return r.size===0?null:{changeCountByDirectoryPath:o,directoriesWithChanges:i,ignoredDirectoryPaths:a,signature:n,statusByPath:r}}function Ei(e,t){let n=t?.remove??[],r=t?.set??[];if(n.length===0&&r.length===0)return e;let i=new Map(e?.statusByPath),a=new Set(e?.directoriesWithChanges),o=new Set(e?.ignoredDirectoryPaths),s=new Map(e?.changeCountByDirectoryPath),c=!1;for(let e of n){let t=Oi(e);t!=null&&(c=ki({canonicalPath:t.canonicalPath,changeCountByDirectoryPath:s,directoriesWithChanges:a,ignoredDirectoryPaths:o,statusByPath:i})||c)}for(let e of r){let t=Di(e);t!=null&&(c=Ai({canonicalPath:t.canonicalPath,changeCountByDirectoryPath:s,directoriesWithChanges:a,ignoredDirectoryPaths:o,isDirectory:t.isDirectory,status:e.status,statusByPath:i})||c)}return c?i.size===0?null:{changeCountByDirectoryPath:s,directoriesWithChanges:a,ignoredDirectoryPaths:o,signature:Ni(i),statusByPath:i}:e}function Di(e){return Oi(e.path)}function Oi(e){let t=Si(e);if(t!=null)return{canonicalPath:wi(t.path,t.isDirectory),isDirectory:t.isDirectory}}function ki({canonicalPath:e,changeCountByDirectoryPath:t,directoriesWithChanges:n,ignoredDirectoryPaths:r,statusByPath:i}){let a=i.get(e);return a!=null&&(i.delete(e),a===`ignored`&&e.endsWith(`/`)&&r.delete(e),Mi(t,n,e),!0)}function Ai({canonicalPath:e,changeCountByDirectoryPath:t,directoriesWithChanges:n,ignoredDirectoryPaths:r,isDirectory:i,status:a,statusByPath:o}){let s=o.get(e);return s!==a&&(s??ji(t,n,e),o.set(e,a),a===`ignored`&&i?r.add(e):i&&r.delete(e),!0)}function ji(e,t,n){for(let r of Ci(n))e.set(r,(e.get(r)??0)+1),t.add(r)}function Mi(e,t,n){for(let r of Ci(n)){let n=(e.get(r)??0)-1;n>0?e.set(r,n):(e.delete(r),t.delete(r))}}function Ni(e){let t=`${e.size}`;for(let[n,r]of e)t+=`\0${n}\0${r}`;return t}var Y,Pi,Fi,Ii,Li,Ri,zi,Bi,Vi,Hi,Ui={},Wi=[],Gi=Array.isArray,Ki=Wi.slice,qi=Object.assign;function Ji(e){e&&e.parentNode&&e.remove()}function Yi(e,t,n){var r,i,a,o={};for(a in t)a==`key`?r=t[a]:a==`ref`&&typeof e!=`function`?i=t[a]:o[a]=t[a];return arguments.length>2&&(o.children=arguments.length>3?Ki.call(arguments,2):n),Xi(e,o,r,i,null)}function Xi(e,t,n,r,i){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++Pi,__i:-1,__u:0};return i==null&&Y.vnode!=null&&Y.vnode(a),a}function Zi(e){return e.children}function Qi(e,t){this.props=e,this.context=t,this.__g=0}function $i(e,t){if(t==null)return e.__?$i(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type==`function`?$i(e):null}function ea(e){var t,n;if((e=e.__)!=null&&e.__c!=null){for(e.__e=null,t=0;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null){e.__e=n.__e;break}return ea(e)}}function ta(e){(8&e.__g||!(e.__g|=8)||!Fi.push(e)||Li++)&&Ii==Y.debounceRendering||((Ii=Y.debounceRendering)||queueMicrotask)(na)}function na(){for(var e,t,n,r,i,a,o,s,c=1;Fi.length;)Fi.length>c&&Fi.sort(Ri),e=Fi.shift(),c=Fi.length,8&e.__g&&(n=void 0,i=(r=(t=e).__v).__e,a=[],o=[],(s=t.__P)&&((n=qi({},r)).__v=r.__v+1,Y.vnode&&Y.vnode(n),ua(s,n,r,t.__n,s.namespaceURI,32&r.__u?[i]:null,a,i??$i(r),!!(32&r.__u),o,s.ownerDocument),n.__v=r.__v,n.__.__k[n.__i]=n,fa(a,n,o),n.__e!=i&&ea(n)));Li=0}function ra(e,t,n,r,i,a,o,s,c,l,u,d){var f,p,m,h,g,_,v,y=r&&r.__k||Wi,b=t.length;for(c=ia(n,t,y,c,b),f=0;f<b;f++)(m=n.__k[f])!=null&&(p=m.__i==-1?Ui:y[m.__i]||Ui,m.__i=f,_=ua(e,m,p,i,a,o,s,c,l,u,d),h=m.__e,m.ref&&p.ref!=m.ref&&(p.ref&&ha(p.ref,null,m),u.push(m.ref,m.__c||h,m)),g==null&&h!=null&&(g=h),(v=!!(4&m.__u))||p.__k===m.__k?c=aa(m,c,e,v):typeof m.type==`function`&&_!==void 0?c=_:h&&(c=h.nextSibling),m.__u&=-7);return n.__e=g,c}function ia(e,t,n,r,i){var a,o,s,c,l,u=n.length,d=u,f=0;for(e.__k=Array(i),a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(c=a+f,(o=e.__k[a]=typeof o==`string`||typeof o==`number`||typeof o==`bigint`||o.constructor==String?Xi(null,o,null,null,null):Gi(o)?Xi(Zi,{children:o},null,null,null):o.constructor==null&&o.__b>0?Xi(o.type,o.props,o.key,o.ref?o.ref:null,o.__v):o).__=e,o.__b=e.__b+1,s=null,(l=o.__i=oa(o,n,c,d))!=-1&&(d--,(s=n[l])&&(s.__u|=2)),s==null||s.__v==null?(l==-1&&(i>u?f--:i<u&&f++),typeof o.type!=`function`&&(o.__u|=4)):l!=c&&(l==c-1?f--:l==c+1?f++:(l>c?f--:f++,o.__u|=4))):e.__k[a]=null;if(d)for(a=0;a<u;a++)(s=n[a])!=null&&!(2&s.__u)&&(s.__e==r&&(r=$i(s)),ga(s,s));return r}function aa(e,t,n,r){var i,a;if(typeof e.type==`function`){for(i=e.__k,a=0;i&&a<i.length;a++)i[a]&&(i[a].__=e,t=aa(i[a],t,n,r));return t}e.__e!=t&&(r&&(t&&e.type&&!t.parentNode&&(t=$i(e)),n.insertBefore(e.__e,t||null)),t=e.__e);do t&&=t.nextSibling;while(t!=null&&t.nodeType==8);return t}function oa(e,t,n,r){var i,a,o,s=e.key,c=e.type,l=t[n],u=l!=null&&!(2&l.__u);if(l===null&&e.key==null||u&&s==l.key&&c==l.type)return n;if(r>+!!u){for(i=n-1,a=n+1;i>=0||a<t.length;)if((l=t[o=i>=0?i--:a++])!=null&&!(2&l.__u)&&s==l.key&&c==l.type)return o}return-1}function sa(e,t,n){t[0]==`-`?e.setProperty(t,n??``):e[t]=n??``}function ca(e,t,n,r,i){var a;e:if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||sa(e.style,t,``);if(n)for(t in n)r&&n[t]==r[t]||sa(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)a=t!=(t=t.replace(zi,`$1`)),(t=t.slice(2))[0].toLowerCase()!=t[0]&&(t=t.toLowerCase()),e.__l||={},e.__l[t+a]=n,n?r?n.l=r.l:(n.l=Bi,e.addEventListener(t,a?Hi:Vi,a)):e.removeEventListener(t,a?Hi:Vi,a);else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;break e}catch{}typeof n==`function`||(n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n))}}function la(e){return function(t){if(this.__l){var n=this.__l[t.type+e];if(t.u==null)t.u=Bi++;else if(t.u<n.l)return;return n(Y.event?Y.event(t):t)}}}function ua(e,t,n,r,i,a,o,s,c,l,u){var d,f,p,m,h,g,_,v,y,b,x,S,C,w,ee,T,te,E,D,O,k,A=t.type;if(t.constructor!=null)return null;128&n.__u&&(c=!!(32&n.__u),n.__c.__z&&(s=t.__e=n.__e=(a=n.__c.__z)[0],n.__c.__z=null)),(d=Y.__b)&&d(t);e:if(typeof A==`function`)try{if(v=t.props,y=`prototype`in A&&A.prototype.render,b=(d=A.contextType)&&r[d.__c],x=d?b?b.props.value:d.__:r,n.__c?2&(f=t.__c=n.__c).__g&&(f.__g|=1,_=!0):(y?t.__c=f=new A(v,x):(t.__c=f=new Qi(v,x),f.constructor=A,f.render=_a),b&&b.sub(f),f.props=v,f.state||(f.state={}),f.context=x,f.__n=r,p=!0,f.__g|=8,f.__h=[],f._sb=[]),y&&f.__s==null&&(f.__s=f.state),y&&A.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=qi({},f.__s)),qi(f.__s,A.getDerivedStateFromProps(v,f.__s))),m=f.props,h=f.state,f.__v=t,p)y&&A.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),y&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(y&&A.getDerivedStateFromProps==null&&v!==m&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(v,x),!(4&f.__g)&&f.shouldComponentUpdate!=null&&!1===f.shouldComponentUpdate(v,f.__s,x)||t.__v==n.__v){for(t.__v!=n.__v&&(f.props=v,f.state=f.__s,f.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(e){e&&(e.__=t)}),S=0;S<f._sb.length;S++)f.__h.push(f._sb[S]);f._sb=[],f.__h.length&&o.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(v,f.__s,x),y&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(m,h,g)})}if(f.context=x,f.props=v,f.__P=e,f.__g&=-5,C=Y.__r,w=0,y){for(f.state=f.__s,f.__g&=-9,C&&C(t),d=f.render(f.props,f.state,f.context),ee=0;ee<f._sb.length;ee++)f.__h.push(f._sb[ee]);f._sb=[]}else do f.__g&=-9,C&&C(t),d=f.render(f.props,f.state,f.context),f.state=f.__s;while(8&f.__g&&++w<25);f.state=f.__s,f.getChildContext!=null&&(r=qi({},r,f.getChildContext())),y&&!p&&f.getSnapshotBeforeUpdate!=null&&(g=f.getSnapshotBeforeUpdate(m,h)),T=d,d!=null&&d.type===Zi&&d.key==null&&(T=pa(d.props.children)),s=ra(e,Gi(T)?T:[T],t,n,r,i,a,o,s,c,l,u),t.__u&=-161,f.__h.length&&o.push(f),_&&(f.__g&=-4)}catch(e){if(t.__v=null,c||a!=null){if(e.then){for(te=0,E=!1,t.__u|=c?160:128,t.__c.__z=[],D=0;D<a.length;D++)(O=a[D])==null||E||(O.nodeType==8&&O.data==`$s`?(te>0&&t.__c.__z.push(O),te++,a[D]=null):O.nodeType==8&&O.data==`/$s`?(--te>0&&t.__c.__z.push(O),E=te===0,s=a[D],a[D]=null):te>0&&(t.__c.__z.push(O),a[D]=null));if(!E){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;a[a.indexOf(s)]=null,t.__c.__z=[s]}t.__e=s}else{for(k=a.length;k--;)Ji(a[k]);da(t)}}else t.__e=n.__e,t.__k=n.__k,e.then||da(t);Y.__e(e,t,n)}else s=t.__e=ma(n.__e,t,n,r,i,a,o,c,l,u);return(d=Y.diffed)&&d(t),128&t.__u?void 0:s}function da(e){e&&e.__c&&(e.__c.__g|=4),e&&e.__k&&e.__k.forEach(da)}function fa(e,t,n){for(var r=0;r<n.length;r++)ha(n[r],n[++r],n[++r]);Y.__c&&Y.__c(t,e),e.some(function(t){try{e=t.__h,t.__h=[],e.some(function(e){e.call(t)})}catch(e){Y.__e(e,t.__v)}})}function pa(e){return typeof e!=`object`||!e||e.__b&&e.__b>0?e:Gi(e)?e.map(pa):qi({},e)}function ma(e,t,n,r,i,a,o,s,c,l){var u,d,f,p,m,h,g,_,v=n.props,y=t.props,b=t.type;if(b==`svg`?i=`http://www.w3.org/2000/svg`:b==`math`?i=`http://www.w3.org/1998/Math/MathML`:i||=`http://www.w3.org/1999/xhtml`,a!=null){for(u=0;u<a.length;u++)if((m=a[u])&&`setAttribute`in m==!!b&&(b?m.localName==b:m.nodeType==3)){e=m,a[u]=null;break}}if(e==null){if(b==null)return l.createTextNode(y);e=l.createElementNS(i,b,y.is&&y),s&&=(Y.__m&&Y.__m(t,a),!1),a=null}if(b==null)v===y||s&&e.data==y||(e.data=y);else{if(a&&=Ki.call(e.childNodes),v=n.props||Ui,!s&&a!=null)for(v={},u=0;u<e.attributes.length;u++)v[(m=e.attributes[u]).name]=m.value;for(u in v)if(m=v[u],u!=`children`){if(u==`dangerouslySetInnerHTML`)f=m;else if(!(u in y)){if(u==`value`&&`defaultValue`in y||u==`checked`&&`defaultChecked`in y)continue;ca(e,u,null,m,i)}}for(u in _=1&n.__u,y)m=y[u],u==`children`?p=m:u==`dangerouslySetInnerHTML`?d=m:u==`value`?h=m:u==`checked`?g=m:s&&typeof m!=`function`||v[u]===m&&!_||ca(e,u,m,v[u],i);if(d)s||f&&(d.__html==f.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[];else if(f&&(e.innerHTML=``),ra(b==`template`?e.content:e,Gi(p)?p:[p],t,n,r,b==`foreignObject`?`http://www.w3.org/1999/xhtml`:i,a,o,a?a[0]:n.__k&&$i(n,0),s,c,l),a!=null)for(u=a.length;u--;)Ji(a[u]);s||(u=`value`,b==`progress`&&h==null?e.removeAttribute(`value`):h==null||h===e[u]&&(b!==`progress`||h)||ca(e,u,h,v[u],i),u=`checked`,g!=null&&g!=e[u]&&ca(e,u,g,v[u],i))}return e}function ha(e,t,n){try{if(typeof e==`function`){var r=typeof e.__u==`function`;r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(e){Y.__e(e,n)}}function ga(e,t,n){var r,i;if(Y.unmount&&Y.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||ha(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(e){Y.__e(e,t)}r.__P=null}if(r=e.__k)for(i=0;i<r.length;i++)r[i]&&ga(r[i],t,n||typeof e.type!=`function`);n||Ji(e.__e),e.__e&&e.__e.__l&&(e.__e.__l=null),e.__e=e.__c=e.__=null}function _a(e,t,n){return this.constructor(e,n)}function va(e,t){var n,r,i,a;t==document&&(t=document.documentElement),Y.__&&Y.__(e,t),r=(n=!!(e&&32&e.__u))?null:t.__k,e=t.__k=Yi(Zi,null,[e]),i=[],a=[],ua(t,e,r||Ui,Ui,t.namespaceURI,r?null:t.firstChild?Ki.call(t.childNodes):null,i,r?r.__e:t.firstChild,n,a,t.ownerDocument),fa(i,e,a)}function ya(e,t){e.__u|=32,va(e,t)}Y={__e:function(e,t,n,r){for(var i,a,o;t=t.__;)if((i=t.__c)&&!(1&i.__g)){i.__g|=4;try{if((a=i.constructor)&&a.getDerivedStateFromError!=null&&(i.setState(a.getDerivedStateFromError(e)),o=8&i.__g),i.componentDidCatch!=null&&(i.componentDidCatch(e,r||{}),o=8&i.__g),o)return void(i.__g|=2)}catch(t){e=t}}throw Li=0,e}},Pi=0,Qi.prototype.setState=function(e,t){var n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=qi({},this.state);typeof e==`function`&&(e=e(qi({},n),this.props)),e&&qi(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),ta(this))},Qi.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),ta(this))},Qi.prototype.render=Zi,Fi=[],Li=0,Ri=function(e,t){return e.__v.__b-t.__v.__b},zi=/(PointerCapture)$|Capture$/i,Bi=0,Vi=la(!1),Hi=la(!0);var ba=0;Array.isArray;function X(e,t,n,r,i,a){t||={};var o,s,c=t;if(`ref`in c&&typeof e!=`function`)for(s in c={},t)s==`ref`?o=t[s]:c[s]=t[s];var l={type:e,props:c,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--ba,__i:-1,__u:0,__source:i,__self:a};return Y.vnode&&Y.vnode(l),l}var xa=16,Sa=16,Ca={};function wa({name:e,remappedFrom:t,token:n,width:r,height:i,viewBox:a,label:o,alignCapitals:s=!1}){"use no memo";let c=`#${e.replace(/^#/,``)}`,{width:l,height:u,viewBox:d}=Ca[e]??{width:xa,height:Sa},f=r??l,p=i??u,m=a??d??`0 0 ${l} ${u}`;return X(`svg`,{"data-icon-name":t??e,"data-icon-token":n,"data-align-capitals":s,...o==null?{"aria-hidden":!0}:{"aria-label":o,role:`img`},viewBox:m,width:f,height:p,children:X(`use`,{href:c})})}var Ta=e=>e!==void 0&&/\s/.test(e),Ea=(e,t)=>{let n=t=>Ta(e[t-1])||Ta(e[t]);if(!n(t))return t;for(let r=1;r<e.length;r++){let i=t-r;if(i>0&&!n(i))return i;let a=t+r;if(a<e.length&&!n(a))return a}return t},Da=e=>Ea(e,Math.ceil(e.length/2)),Oa=e=>{if(e.length<2)return[e,``];let t=Da(e);return[e.slice(0,t),e.slice(t)]},ka=e=>{if(e.length<4)return[e,``];let t=e.lastIndexOf(`.`)+1,n=e.length-t>10,r=t>=1&&!n?t:Da(e);return[e.slice(0,r),e.slice(r)]},Aa=e=>{if(e.length<4)return[e,``];let t=e.lastIndexOf(`/`)+1,n=e.length-t>25,r=t>=1&&!n?t:Math.ceil(e.length/2);return[e.slice(0,r),e.slice(r)]},ja=(e,{splitIndex:t}={})=>{if(typeof t!=`number`){let t=Math.ceil(e.length/2);return[e.slice(0,t),e.slice(t)]}return[e.slice(0,t),e.slice(t)]},Ma=(e,{splitOffset:t}={})=>{if(typeof t!=`number`||t<=0||t>=e.length){let t=Math.ceil(e.length/2);return[e.slice(0,t),e.slice(t)]}let n=e.length-t;return[e.slice(0,n),e.slice(n)]},Na=(e,{splitOffset:t}={})=>{if(typeof t!=`number`||t<=0||t>=e.length){let t=Math.ceil(e.length/2);return[e.slice(0,t),e.slice(t)]}let n=t;return[e.slice(0,n),e.slice(n)]},Pa=/[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc\u{10800}-\u{10fff}\u{1e800}-\u{1efff}]/u,Fa=e=>e!==void 0&&/\p{L}/u.test(e)&&Pa.test(e),Ia=(e,t)=>{let n=t-1;for(;n>=0&&!/\p{L}/u.test(e[n]);)n--;let r=t;for(;r<e.length&&!/[\p{L}\p{N}]/u.test(e[r]);)r++;return Fa(e[n])&&r<e.length&&(Fa(e[r])||/\p{N}/u.test(e[r]))};function La({children:e,marker:t,variant:n=`default`}){"use no memo";return X(`div`,{"aria-hidden":!0,"data-truncate-marker-cell":!0,children:X(`div`,{"data-truncate-marker":!0,children:typeof t==`function`?t({children:e}):n===`fade`?X(`span`,{"data-truncate-fade":!0}):t})})}function Ra(e){"use no memo";let{mode:t,children:n,dir:r}=e;return X(`div`,{children:[X(`div`,{"data-truncate-content":`visible`,dir:r,children:t===`fruncate`?X(`span`,{children:n}):n}),X(`div`,{"data-truncate-content":`overflow`,dir:r,"aria-hidden":!0,children:t===`fruncate`?X(`span`,{children:n}):n})]})}function za({children:e,mode:t=`truncate`,marker:n=`…`,variant:r=`default`,contentDir:i,...a}){"use no memo";let o=X(Ra,{mode:t,dir:i,children:e},`content`),s=X(La,{marker:n,mode:t,variant:r},`marker`),c=X(`div`,{"data-truncate-fill":!0},`fill`);return X(`div`,{"data-truncate-container":t,"data-truncate-variant":r,...a,children:X(`div`,{"data-truncate-grid":!0,children:t===`truncate`?[o,s]:[s,o,c]})})}function Ba({children:e,...t}){"use no memo";return X(za,{mode:`truncate`,...t,children:e})}function Va({children:e,...t}){"use no memo";return X(za,{mode:`fruncate`,...t,children:e})}function Ha({children:e,contents:t,priority:n=`end`,split:r=`center`,minimumLength:i=12,className:a,style:o,...s}){"use no memo";let c=null,l=null;if(Array.isArray(t)){if(t.length!==2)return console.error(`MiddleTruncate: contents must be an array of two items`),null;c=X(Ba,{...s,children:t[0]}),l=X(Va,{...s,children:t[1]})}else{if(typeof e!=`string`)return console.error(`MiddleTruncate: children must be a string`),null;if(e.length===0)return X(`div`,{className:a,style:o});if(e.length<i)return X(n===`end`?Va:Ba,{...s,className:a,style:o,children:e});let t=null,u=null,d=null;if(typeof r==`string`)r===`center`?t=Oa:r===`extension`?t=ka:r===`leaf-path`&&(t=Aa);else if(typeof r==`number`)t=ja,u=r;else if(Array.isArray(r)){let[e,n]=r;d=n,e===`last`?t=Ma:e===`first`&&(t=Na)}else typeof r==`function`&&(t=r);t??=Oa;let[f,p]=t(e,{priority:n,variant:s.variant,splitIndex:typeof u==`number`?u:void 0,splitOffset:typeof d==`number`?d:void 0});if(Ia(e,f.length))return X(Ba,{...s,className:a,style:o,contentDir:`auto`,children:e});let m=f.length>=p.length,h=n===`equal`&&!m,g=n===`equal`&&m,_={},v={};h&&(_.marker=``),g&&(v.marker=``),c=X(Ba,{...s,..._,children:f}),l=X(Va,{...s,...v,children:p})}return X(`div`,{"data-truncate-group-container":`middle`,className:a,style:o,children:[X(`div`,{"data-truncate-segment-priority":n===`start`||n===`equal`?`1`:`2`,children:c}),X(`div`,{"data-truncate-segment-priority":n===`end`||n===`equal`?`1`:`2`,children:l})]})}var Ua={endIndex:-1,startIndex:-1};function Wa(e,t,n){return Math.min(Math.max(e,t),n)}function Ga(e,t){return e<0||t<e?Ua:{endIndex:t,startIndex:e}}function Ka(e){return e.startIndex<0||e.endIndex<e.startIndex}function qa(e,t){return Ka(e)?0:(e.endIndex-e.startIndex+1)*t}function Ja(e,t,n){if(t<=0)return-1;let r=t*n;return e<=0?0:e>=r?t:Math.floor(e/n)}function Ya(e,t,n){return t<=0||e<=0?-1:e>=t*n?t-1:Math.ceil(e/n)-1}function Xa(e){let t=new Map;return e.forEach((e,n)=>{if(e.kind!==`directory`||!e.isExpanded)return;let r=e.ancestorPaths.length,i=t.get(r);i==null?t.set(r,[n]):i.push(n)}),t}function Za(e,t){let n=0,r=e.length-1,i=-1;for(;n<=r;){let a=Math.floor((n+r)/2),o=e[a];if(o==null)break;o<=t?(i=a,n=a+1):r=a-1}return i}function Qa(e){let t=new Map,n=[];for(let r=0;r<e.length;r+=1){let i=e[r];if(i==null)continue;let a=i.kind===`directory`&&i.isExpanded?[...i.ancestorPaths,i.path]:i.ancestorPaths,o=0;for(;o<n.length&&o<a.length&&n[o]===a[o];)o+=1;for(let e=n.length-1;e>=o;--e){let i=n[e];i!=null&&t.set(i,r-1)}n.length=o;for(let e=o;e<a.length;e+=1){let t=a[e];t!=null&&n.push(t)}}let r=e.length-1;for(let e of n)t.set(e,r);return t}function $a(e,t,n){if(e.length===0||t<=0)return[];let r=Qa(e),i=Xa(e),a=[];for(let r=0;r<e.length;r+=1){let o=i.get(r);if(o==null||o.length===0)break;let s=t+r*n,c=Za(o,Math.min(e.length-1,Math.floor(s/n))),l=null;for(;c>=0;){let t=o[c],n=t==null?null:e[t]??null;if(n!=null&&(r===0||n.ancestorPaths[r-1]===a[r-1]?.path)){l=n;break}--c}if(l==null)break;a.push(l)}return a.map((i,a)=>{let o=a*n,s=(r.get(i.path)??e.length-1)+1;if(s>=e.length)return{row:i,top:o};let c=s*n-t;return{row:i,top:Math.min(o,c-n)}}).filter(e=>e.top+n>0)}function eo(e,t){let n=t.totalRowCount??e.length,r=n*t.itemHeight,i=Math.max(0,t.viewportHeight),a=Math.max(0,Math.floor(t.overscan)),o=Math.max(0,r-i),s=Wa(t.scrollTop,0,o),c=t.stickyRows??$a(e,s,t.itemHeight),l=c.reduce((e,n)=>Math.max(e,n.top+t.itemHeight),0),u=Math.min(r,s+l),d=Math.max(0,i-l),f=Math.max(0,r-u),p=Ja(s,n,t.itemHeight),m=Ja(u,n,t.itemHeight),h=l<=0||p<0||p>=n?-1:p,g=h===-1?-1:Math.min(n-1,m-1),_=h===-1||g<h?0:g-h+1,v=d<=0||m>=n?Ua:Ga(m,Ya(u+d,n,t.itemHeight)),y=g+1,b=Ka(v)?Ua:Ga(Math.max(y,v.startIndex-a),Math.min(n-1,v.endIndex+a)),x=qa(b,t.itemHeight);return{occlusion:{firstOccludedIndex:h,lastOccludedIndex:g,occludedCount:_},physical:{itemHeight:t.itemHeight,maxScrollTop:o,overscan:a,scrollTop:s,totalHeight:r,totalRowCount:n,viewportHeight:i},projected:{contentHeight:f,paneHeight:d,paneTop:u},sticky:{height:l,rows:c},visible:v,window:{endIndex:b.endIndex,height:x,offsetTop:Ka(b)?0:b.startIndex*t.itemHeight,startIndex:b.startIndex}}}var to={added:`A`,deleted:`D`,ignored:null,modified:`M`,renamed:`R`,untracked:`U`};function no(e){return e.current?!0:(e.current=!0,!1)}function ro(e){let{currentScrollTop:t,focusedIndex:n,itemHeight:r,topInset:i=0,viewportHeight:a}=e;if(n<0)return null;let o=Math.max(0,i),s=n*r,c=s+r;if(s<t+o){let e=Math.max(0,s-o);return e===t?null:e}if(c>t+a){let e=c-a;return e===t?null:e}return null}function io(e){let{currentScrollTop:t,focusedIndex:n,itemHeight:r,offset:i,topInset:a=0,totalHeight:o,viewportHeight:s}=e;if(i===`nearest`)return ro({currentScrollTop:t,focusedIndex:n,itemHeight:r,topInset:a,viewportHeight:s});if(n<0)return null;let c=Math.max(0,a),l=n*r,u=Math.max(0,s-c),d=i===`center`?c+Math.max(0,(u-r)/2):c,f=Math.max(0,o-s),p=Math.max(0,Math.min(l-d,f));return p===t?null:p}function ao(e){let{currentScrollTop:t,focusedIndex:n,itemHeight:r,targetViewportOffset:i,totalHeight:a,viewportHeight:o}=e;if(n<0)return null;let s=Math.max(0,i),c=n*r,l=c+r,u=t+s,d=t+o;if(c>=u&&l<=d)return null;let f=Math.max(0,a-o),p=Math.max(0,Math.min(c-s,f));return p===t?null:p}function oo(e){if(e==null||!e.isConnected||e===document.body||e===document.documentElement)return!1;e.focus({preventScroll:!0});let t=e.getRootNode();return t instanceof ShadowRoot?t.activeElement===e:document.activeElement===e}function so(e){let t=e.getRootNode();if(t instanceof ShadowRoot){let e=t.activeElement;return e instanceof HTMLElement?e:null}let n=document.activeElement;return n instanceof HTMLElement&&e.contains(n)?n:null}function co(e,t){if(e==null)return t;let n=e.getBoundingClientRect().height;return n>0?n:e.clientHeight>0?e.clientHeight:t}function lo(e,t){return e!=null&&e>0?e:t}function uo(e){let t=e.borderBoxSize,n=Array.isArray(t)?t[0]:t;return n!=null&&Number.isFinite(n.blockSize)&&n.blockSize>0?n.blockSize:e.contentRect.height>0?e.contentRect.height:null}function fo(e,t,n,r,i=0){let a=ro({currentScrollTop:e.scrollTop,focusedIndex:t,itemHeight:n,topInset:i,viewportHeight:r});return a!=null&&(e.scrollTop=a,!0)}function po(e,t,n,r,i,a,o=0){let s=io({currentScrollTop:e.scrollTop,focusedIndex:t,itemHeight:n,offset:a,topInset:o,totalHeight:i,viewportHeight:r});return s!=null&&(e.scrollTop=s,!0)}function mo(e,t,n,r,i,a){let o=ao({currentScrollTop:e.scrollTop,focusedIndex:t,itemHeight:n,targetViewportOffset:a,totalHeight:i,viewportHeight:r});return o!=null&&(e.scrollTop=o,!0)}function ho(e,t,n,r){return n.end<n.start?null:e<n.start?-t:e>n.end?r:null}function go(e){let{renamingPath:t,previousRenamingPath:n,hasRenderedInput:r}=e;return t==null?`reset`:r?n===t?`ignore`:`focus-input`:`reveal-canonical`}function _o({ariaLabel:e,isFlattened:t=!1,ref:n,value:r,onBlur:i,onInput:a}){return X(`input`,{ref:n,"data-item-rename-input":!0,...t?{"data-item-flattened-rename-input":!0}:{},"aria-label":e,value:r,onBlur:i,onInput:a,onClick:e=>e.stopPropagation(),onMouseDown:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation()})}function vo(e){let{row:t,mode:n,targetPath:r,ariaLabel:i,domId:a,isParked:o,itemHeight:s,features:c,state:l,extraStyle:u}=e,d=n===`sticky`,f=t.ancestorPaths.at(-1)??``,p={};return l.isFocusRinged&&(p[`data-item-focused`]=!0),t.isSelected&&(p[`data-item-selected`]=!0),l.isContextHovered&&(p[`data-item-context-hover`]=`true`),l.isDragTarget&&(p[`data-item-drag-target`]=!0),l.isDragging&&(p[`data-item-dragging`]=!0),l.effectiveGitStatus!=null&&(p[`data-item-git-status`]=l.effectiveGitStatus),l.containsGitChange&&(p[`data-item-contains-git-change`]=`true`),{"aria-expanded":!d&&t.kind===`directory`?t.isExpanded:void 0,"aria-haspopup":c.contextMenuEnabled?`menu`:void 0,"aria-label":i,"aria-level":d?void 0:t.level+1,"aria-posinset":d?void 0:t.posInSet+1,"aria-selected":d?void 0:t.isSelected?`true`:`false`,"aria-setsize":d?void 0:t.setSize,"data-file-tree-sticky-path":d?r:void 0,"data-file-tree-sticky-row":d?`true`:void 0,"data-item-context-menu-button-visibility":c.actionLaneEnabled?c.contextMenuButtonVisibility:void 0,"data-item-context-menu-trigger-mode":c.contextMenuEnabled?c.contextMenuTriggerMode:void 0,"data-item-has-context-menu-action-lane":c.actionLaneEnabled?`true`:void 0,"data-item-has-git-lane":c.gitLaneActive?`true`:void 0,"data-item-parent-path":f.length>0?f:void 0,"data-item-parked":o?`true`:void 0,"data-item-path":r,"data-item-type":t.kind===`directory`?`folder`:`file`,"data-type":`item`,id:d?void 0:a,role:d?void 0:`treeitem`,style:{minHeight:`${s}px`,...u},tabIndex:!d&&t.isFocused?0:-1,...p}}function yo(e){let{event:t,mode:n,isDirectory:r}=e,i=t.ctrlKey||t.metaKey,a=t.shiftKey||i,o=t.shiftKey?{additive:i,kind:`range`}:i?{kind:`toggle`}:{kind:`single`};return{closeSearch:!1,revealCanonical:n===`sticky`,selection:o,toggleDirectory:!a&&r}}var bo,Z,xo,So,Co=Object.is,wo=0,To=[],Q=Y,Eo=Q.__b,Do=Q.__r,Oo=Q.diffed,ko=Q.__c,Ao=Q.unmount,jo=Q.__;function Mo(e,t){Q.__h&&Q.__h(Z,e,wo||t),wo=0;var n=Z.__H||(Z.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function No(e){return wo=1,Po(Go,e)}function Po(e,t,n){var r=Mo(bo++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):Go(void 0,t),function(e){var t=r.__N?r.__N[0]:r.__[0],n=r.t(t,e);Co(t,n)||(r.__N=[n,r.__[1]],r.__c.setState({}))}],r.__c=Z,!Z.__f)){var i=function(e,t,n){if(!r.__c.__H)return!0;var i=r.__c.__H.__.filter(function(e){return!!e.__c});if(i.every(function(e){return!e.__N}))return!a||a.call(this,e,t,n);var o=r.__c.props!==e;return i.forEach(function(e){if(e.__N){var t=e.__[0];e.__=e.__N,e.__N=void 0,Co(t,e.__[0])||(o=!0)}}),a&&a.call(this,e,t,n)||o};Z.__f=!0;var a=Z.shouldComponentUpdate,o=Z.componentWillUpdate;Z.componentWillUpdate=function(e,t,n){if(4&this.__g){var r=a;a=void 0,i(e,t,n),a=r}o&&o.call(this,e,t,n)},Z.shouldComponentUpdate=i}return r.__N||r.__}function Fo(e,t){var n=Mo(bo++,3);!Q.__s&&Wo(n.__H,t)&&(n.__=e,n.u=t,Z.__H.__h.push(n))}function Io(e,t){var n=Mo(bo++,4);!Q.__s&&Wo(n.__H,t)&&(n.__=e,n.u=t,Z.__h.push(n))}function $(e){return wo=5,Lo(function(){return{current:e}},[])}function Lo(e,t){var n=Mo(bo++,7);return Wo(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Ro(e,t){return wo=8,Lo(function(){return e},t)}function zo(){for(var e;e=To.shift();)if(e.__P&&e.__H)try{e.__H.__h.forEach(Ho),e.__H.__h.forEach(Uo),e.__H.__h=[]}catch(t){e.__H.__h=[],Q.__e(t,e.__v)}}Q.__b=function(e){Z=null,Eo&&Eo(e)},Q.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),jo&&jo(e,t)},Q.__r=function(e){Do&&Do(e),bo=0;var t=(Z=e.__c).__H;t&&(xo===Z?(t.__h=[],Z.__h=[],t.__.forEach(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})):(t.__h.forEach(Ho),t.__h.forEach(Uo),t.__h=[],bo=0)),xo=Z},Q.diffed=function(e){Oo&&Oo(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(To.push(t)!==1&&So===Q.requestAnimationFrame||((So=Q.requestAnimationFrame)||Vo)(zo)),t.__H.__.forEach(function(e){e.u&&(e.__H=e.u),e.u=void 0})),xo=Z=null},Q.__c=function(e,t){t.some(function(e){try{e.__h.forEach(Ho),e.__h=e.__h.filter(function(e){return!e.__||Uo(e)})}catch(n){t.some(function(e){e.__h&&=[]}),t=[],Q.__e(n,e.__v)}}),ko&&ko(e,t)},Q.unmount=function(e){Ao&&Ao(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.forEach(function(e){try{Ho(e)}catch(e){t=e}}),n.__H=void 0,t&&Q.__e(t,n.__v))};var Bo=typeof requestAnimationFrame==`function`;function Vo(e){var t,n=function(){clearTimeout(r),Bo&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);Bo&&(t=requestAnimationFrame(n))}function Ho(e){var t=Z,n=e.__c;typeof n==`function`&&(e.__c=void 0,n()),Z=t}function Uo(e){var t=Z;e.__c=e.__(),Z=t}function Wo(e,t){return!e||e.length!==t.length||t.some(function(t,n){return!Co(t,e[n])})}function Go(e,t){return typeof t==`function`?t(e):t}function Ko(e,t=null,n=null){"use no memo";let r=e.flattenedSegments;return r==null||r.length===0?t??e.name:X(`span`,{"data-item-flattened-subitems":!0,children:r.map((e,i)=>{let a=i===r.length-1;return X(Zi,{children:[X(`span`,{"data-item-flattened-subitem":e.path,"data-item-flattened-subitem-drag-target":n===e.path?`true`:void 0,children:a&&t!=null?t:X(Ba,{children:e.name})}),i<r.length-1?` / `:``]},e.path)})})}function qo(e){return e.isFlattened?e.flattenedSegments?.findLast(e=>e.isTerminal)?.path??e.path:e.path}function Jo(e){let t=e.flattenedSegments;return t==null||t.length===0?e.name:t.map(e=>e.name).join(` / `)}function Yo(e,t,n,r){return e.map((e,i)=>{let a=i*n,o=e.subtreeEndIndex+1;if(o>=r)return{row:e.row,top:a};let s=o*n-t;return{row:e.row,top:Math.min(a,s-n)}}).filter(e=>e.top+n>0)}function Xo({controller:e,itemHeight:t,overscan:n,scrollTop:r,stickyFolders:i,viewportHeight:a}){let o=e.getVisibleCount(),s=i&&o>0?e.getStickyRowCandidates(r,t):[],c=s==null&&i&&o>0?e.getVisibleRows(0,o-1):[],l=eo(c,{itemHeight:t,overscan:n,scrollTop:r,stickyRows:s==null?void 0:Yo(s,r,t,o),totalRowCount:o,viewportHeight:a}),u=i&&r<=0&&o>0?e.getStickyRowCandidates(1,t):[],d=u!=null&&r<=0?Yo(u,1,t,o):i&&r<=0&&c.length>0?$a(c,1,t):l.sticky.rows;return{overlayHeight:d.reduce((e,n)=>Math.max(e,n.top+t),0),overlayRows:d,snapshot:l,visibleRows:c}}var Zo=400,Qo=40,$o=18;function es(e,t,n){let r=e,i=document.elementFromPoint?.bind(document)??null,a=r.elementFromPoint?.(t,n)??i?.(t,n)??null;return e instanceof ShadowRoot&&(a==null||!e.contains(a))?ts(e,t,n):a instanceof HTMLElement?a:null}function ts(e,t,n){let r=Array.from(e.querySelectorAll(`[data-type="item"], [data-item-flattened-subitem]`));for(let e=r.length-1;e>=0;e--){let i=r[e],a=i.getBoundingClientRect();if(t>=a.left&&t<=a.right&&n>=a.top&&n<=a.bottom)return i}return null}function ns(e){let t=e?.closest?.(`[data-type="item"]`);if(!(t instanceof HTMLElement))return null;let n=t.dataset.itemPath??null;if(n==null)return null;let r=e?.closest?.(`[data-item-flattened-subitem]`),i=r instanceof HTMLElement?r.getAttribute(`data-item-flattened-subitem`)??null:null;if(i!=null&&i.endsWith(`/`))return{directoryPath:i,flattenedSegmentPath:i,hoveredPath:n,kind:`directory`};if(t.dataset.itemType===`folder`)return{directoryPath:n,flattenedSegmentPath:null,hoveredPath:n,kind:`directory`};let a=t.dataset.itemParentPath??null;return a==null||a.length===0?{directoryPath:null,flattenedSegmentPath:null,hoveredPath:n,kind:`root`}:{directoryPath:a,flattenedSegmentPath:null,hoveredPath:n,kind:`directory`}}function rs(e){let t=e.cloneNode(!0);return t.removeAttribute(`id`),t.dataset.fileTreeDragPreview=`true`,t.setAttribute(`aria-hidden`,`true`),t.tabIndex=-1,Object.assign(t.style,{boxShadow:`0 4px 12px rgba(0, 0, 0, 0.15)`,left:`0px`,margin:`0`,pointerEvents:`none`,position:`fixed`,top:`0px`,willChange:`transform`,zIndex:`10000`}),t}function is(){return navigator.vendor!==`Apple Computer, Inc.`}function as(e,t){let n=e-t.top;if(n<Qo)return-Math.ceil((Qo-Math.max(0,n))/Qo*$o);let r=t.bottom-e;return r<Qo?Math.ceil((Qo-Math.max(0,r))/Qo*$o):0}function os(e,t,n){if(e!=null){let t=to[e];return t==null?null:{text:t,title:n.gitStatusTitles[e]}}return t?{icon:{name:`file-tree-icon-dot`,width:6,height:6},title:n.containsGitStatusTitle}:null}function ss(e,t,n){if(t==null||t.size===0)return null;let r=[];for(let i=e.length-1;i>=0;--i){let a=e[i],o=n.get(a);if(o!=null){for(let e of r)n.set(e,o);return o?`ignored`:null}if(t.has(a)){n.set(a,!0);for(let e of r)n.set(e,!0);return`ignored`}r.push(a)}for(let e of r)n.set(e,!1);return null}function cs(e){return e!=null&&`toggle`in e}function ls(e){return e.code===`Space`||e.key===` `||e.key===`Spacebar`}function us(e){return e.key.length===1&&/^[\p{L}\p{N}]$/u.test(e.key)&&!e.ctrlKey&&!e.metaKey&&!e.altKey}function ds(e){return e==null?``:`[data-item-section="spacing-item"][data-ancestor-path="${e.replaceAll(`\\`,`\\\\`).replaceAll(`"`,`\\"`)}"] { opacity: 1; }`}function fs(e){return e.shiftKey&&e.key===`F10`||e.key===`ContextMenu`}function ps(e,t){return t&&fs(e)||(e.ctrlKey||e.metaKey)&&ls(e)?!0:e.key===`ArrowDown`||e.key===`ArrowLeft`||e.key===`ArrowRight`||e.key===`ArrowUp`}var ms=new Set([`ArrowDown`,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`End`,`Home`,`PageDown`,`PageUp`]);function hs(e){for(let t of e.composedPath())if(t instanceof HTMLElement&&(t.dataset.fileTreeContextMenuRoot===`true`||t.dataset.type===`context-menu-anchor`||t.dataset.type===`context-menu-trigger`||t.getAttribute(`slot`)===`context-menu`))return!0;return!1}function gs(e){return{bottom:e.bottom,height:e.height,left:e.left,right:e.right,top:e.top,width:e.width,x:e.x,y:e.y}}function _s(e,t){return{bottom:t,height:0,left:e,right:e,top:t,width:0,x:e,y:t}}function vs(e,t){if(e==null)return t.offsetTop;let n=t.getBoundingClientRect(),r=e.getBoundingClientRect();return n.top-r.top}function ys(e,t,n){n==null?e.delete(t):e.set(t,n)}function bs(e,t,n){if(e==null)return null;let r=t.get(e)??null;if(r!=null)return r;let i=n.get(e)??null;return i?.dataset.itemParked===`true`?null:i}function xs(e){if(e==null)return[];let t=[];for(let n of e.querySelectorAll(`button[data-file-tree-sticky-row="true"]`)){if(!(n instanceof HTMLElement))continue;let e=n.dataset.fileTreeStickyPath;e!=null&&t.push(e)}return t}function Ss(e,t){if(e==null||t==null)return null;for(let n of e.querySelectorAll(`button[data-item-focused="true"][data-item-parked="true"]`))if(n instanceof HTMLElement&&n.dataset.itemPath===t)return n;return null}function Cs(e,t,n,r,i,a,o){let s=Math.max(0,a-i),c=t?.getBoundingClientRect()??null,l=c==null||n==null?null:n.getBoundingClientRect().top-c.top,u=Ss(e,r),d=c==null||u==null?null:u.getBoundingClientRect().top-c.top;return Math.max(0,Math.min(d??Math.max(l??0,s),Math.max(0,o-i)))}function ws(e,t){return{kind:e.kind,name:Jo(e),path:t}}function Ts(e){return e==null?void 0:`${e}__tree`}function Es(e,t,n){if(e!=null)return`${e}__focused-item-${encodeURIComponent(t)}${n?`__parked`:``}`}function Ds(e){return e===`file-tree-icon-chevron`||e===`file-tree-icon-dot`||e===`file-tree-icon-file`||e===`file-tree-icon-lock`}function Os(e,t){if(e==null)return null;if(`text`in e)return e.parts==null?X(`span`,{title:e.title,children:e.text}):X(`span`,{title:e.title,children:e.parts.map((e,t)=>X(`span`,{style:{color:e.color},children:e.text},t))});let n=typeof e.icon==`string`?Ds(e.icon)?t(e.icon):{name:e.icon}:Ds(e.icon.name)?(()=>{let n=t(e.icon.name),{name:r,...i}=e.icon;return{...n,...i}})():e.icon;return X(`span`,{title:e.title,children:X(wa,{...n})})}function ks(e){e!=null&&oo(e.querySelector(`button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])`)??e)}function As(e,t,{actionLaneEnabled:n=!1,customDecoration:r=null,decorationLaneEnabled:i=!1,dragTargetFlattenedSegmentPath:a=null,gitDecoration:o=null,gitLaneActive:s=!1,renameInput:c=null,showDecorativeActionAffordance:l=!1}={}){let u=qo(e);return X(Zi,{children:[e.depth>0?X(`div`,{"data-item-section":`spacing`,children:Array.from({length:e.depth}).map((t,n)=>X(`div`,{"data-item-section":`spacing-item`,"data-ancestor-path":e.ancestorPaths[n]},n))}):null,X(`div`,{"data-item-section":`icon`,children:e.kind===`directory`?X(wa,{...t(`file-tree-icon-chevron`)}):X(wa,{...t(`file-tree-icon-file`,u)})}),X(`div`,{"data-item-section":`content`,children:e.isFlattened?Ko(e,c,a):c??X(Ha,{minimumLength:5,split:`extension`,children:e.name})}),i?X(`div`,{"data-item-section":`decoration`,children:r==null?null:Os(r,t)}):null,s?X(`div`,{"data-item-section":`git`,children:Os(o,t)}):null,n?X(`div`,{"data-item-section":`action`,children:l?X(`span`,{"aria-hidden":`true`,"data-item-action-affordance":`decorative`,children:X(wa,{...t(`file-tree-icon-ellipsis`)})}):null}):null]})}function js(e,t,n,r={}){let{controller:i,renameView:a,visualFocusPath:o,contextHoverPath:s,draggedPathSet:c,dragTarget:l,dragAndDropEnabled:u,shouldSuppressContextMenu:d,handleRowDragStart:f,handleRowDragEnd:p,handleRowTouchStart:m,instanceId:h,itemHeight:g,gitStatusByPath:_,ignoredGitDirectories:v,ignoredInheritanceCache:y,directoriesWithGitChanges:b,gitLaneActive:x,labels:S,contextMenuEnabled:C,contextMenuTriggerMode:w,contextMenuButtonTriggerEnabled:ee,contextMenuButtonVisibility:T,contextMenuRightClickEnabled:te,registerRenameInput:E,registerButton:D,resolveIcon:O,renderDecorationForRow:k,openContextMenuForRow:A,onRowClick:ne,onKeyDown:re}=e,j=qo(t),{isParked:ie=!1,mode:ae=`flow`,style:oe}=r,M=ae===`sticky`,se=_?.get(j)??null??ss(t.ancestorPaths,v,y),ce=t.kind===`directory`&&(b?.has(j)??!1),le=k(t,j),ue=os(se,ce,S),de=C&&ee,fe=le!=null||x||de,pe=de&&T===`always`,me=a.getPath()===j,he=me?a.getValue():``,ge=M||!me?null:X(_o,{ref:E,ariaLabel:S.renameItem(Jo(t)),isFlattened:t.isFlattened,value:he,onBlur:()=>{a.commit()},onInput:e=>{a.setValue(e.currentTarget.value)}}),_e=As(t,O,{actionLaneEnabled:de,customDecoration:le,decorationLaneEnabled:fe,dragTargetFlattenedSegmentPath:l?.flattenedSegmentPath??null,gitDecoration:ue,gitLaneActive:x,renameInput:ge,showDecorativeActionAffordance:pe}),N={...vo({ariaLabel:Jo(t),domId:t.isFocused?Es(h,j,ie):void 0,extraStyle:oe,features:{actionLaneEnabled:de,contextMenuButtonVisibility:de?T:null,contextMenuEnabled:C,contextMenuTriggerMode:C?w:null,gitLaneActive:x},isParked:ie,itemHeight:g,mode:ae,row:t,state:{containsGitChange:ce,effectiveGitStatus:se,isContextHovered:s===j,isDragTarget:l?.kind===`directory`&&l.directoryPath===j,isDragging:c?.has(j)===!0,isFocusRinged:t.isFocused&&o===j},targetPath:j}),key:n,onContextMenu:C||u?e=>{d()?e.preventDefault():C&&(e.preventDefault(),te&&(i.focusMountedPathFromInput(j),A(t,j,{anchorRect:_s(e.clientX,e.clientY),source:`right-click`})))}:void 0,onFocus:M?void 0:()=>{i.focusMountedPathFromInput(j)},onKeyDown:M?void 0:re,ref:e=>{D(j,e)}};return!M&&me?X(`div`,{...N,children:_e}):X(`button`,{...N,type:`button`,draggable:u&&!ie,onDragEnd:u&&!ie?p:void 0,onDragStart:u&&!ie?e=>{f(e,t,j)}:void 0,onMouseDown:e=>{(M||i.isSearchOpen())&&e.preventDefault()},onTouchStart:u&&!ie?e=>{m(e,t,j)}:void 0,onClick:e=>{ne(e,t,j,ae)},children:_e})}function Ms(e,t,n){return t.end<t.start?[]:e.controller.getVisibleRows(t.start,t.end).filter(e=>!n.has(qo(e))).map((n,r)=>js(e,n,t.start+r))}function Ns({composition:e,controller:t,gitStatusByPath:n,ignoredGitDirectories:r,directoriesWithGitChanges:i,icons:a,instanceId:o,itemHeight:s=Cr,labels:c=O,overscan:l=10,renamingEnabled:u=!1,renderRowDecoration:f,searchBlurBehavior:p=`close`,searchEnabled:m=!1,searchFakeFocus:h=!1,slotHost:g,stickyFolders:_=!1,initialViewportHeight:v=420}){"use no memo";let y=$(null),b=$(null),x=$(!1),S=$(null),C=$(null),w=$(null),E=$(null),D=$(null),k=$(new Map),A=$(new Map),ne=$(()=>{}),re=$(null),j=$(0),ie=$(!1),ae=$(null);ae.current!==t&&(ie.current=!1,ae.current=t);let oe=$(!1),M=$(null),se=$(null),ce=$(!1),le=$(null),ue=$(null),de=$(null),fe=$(null),pe=$(null),me=$(null),he=$(null),ge=$(null),_e=$(!1),N=$(null),P=$(null),ve=$(null),F=$(null),ye=Lo(()=>new Map,[]),[,I]=No(0),be=$(!1),[xe,Se]=No(null),[Ce,we]=No(null),[L,Te]=No(null),[Ee,De]=No(null),[Oe,ke]=No(0),[R,Ae]=No(null),je=$(R);je.current=R;let Me=$(0),Ne=Ro((e,t)=>{let n=je.current;return n!=null&&n.path===e&&n.source===t?n.token:(Me.current+=1,Me.current)},[]),Pe=$(null),Fe=$(null),Ie=$(null),Le=$(null),Re=$(null),ze=$(!1),Be=()=>{Fe.current=null,Ie.current=null,Le.current=null},Ve=(e,t)=>{Fe.current=e,Ie.current=null,Le.current=t==null?null:{path:e,scrollTop:t}},He=(e,t)=>{Fe.current=null,Ie.current={path:e,viewportOffset:t},Le.current=null},Ue=$(p===`retain`&&t.isSearchOpen()),[We,Ge]=No(h);Fo(()=>{h||Ge(!1)},[h]);let Ke=$(!1),qe=Ro(()=>{Ke.current=!0,Ge(e=>e&&!1)},[]),[Je,Ye]=No(()=>Xo({controller:t,itemHeight:s,overscan:l,scrollTop:0,stickyFolders:_,viewportHeight:v})),[Xe,Ze]=No(!1);Fo(()=>{Ze(!0)},[]);let Qe=e?.contextMenu?.enabled===!0||e?.contextMenu?.render!=null||e?.contextMenu?.onOpen!=null||e?.contextMenu?.onClose!=null,$e=e?.contextMenu?.triggerMode??(Qe?`right-click`:`both`),et=$e===`both`||$e===`button`,tt=e?.contextMenu?.buttonVisibility??`when-needed`,nt=$e===`both`||$e===`right-click`;Io(()=>{let e=w.current;if(e==null)return;let t=e=>{if(!(e instanceof CustomEvent))return;let t=e.detail?.path??null;Re.current=t,we(t),De(t==null?null:`pointer`)},n=e=>{if(!(e instanceof CustomEvent))return;let t=e.detail;ze.current=t?.disabled===!0};return e.addEventListener(`file-tree-debug-set-context-menu-trigger`,t),e.addEventListener(`file-tree-debug-set-scroll-suppression`,n),()=>{e.removeEventListener(`file-tree-debug-set-context-menu-trigger`,t),e.removeEventListener(`file-tree-debug-set-scroll-suppression`,n)}},[]);let rt=Ro((e,t)=>{ys(k.current,e,t)},[]),it=Ro((e,t)=>{ys(A.current,e,t)},[]),at=Ro(e=>{C.current=e},[]),ot=Ro(e=>bs(e,A.current,k.current),[]),st=n!=null||r!=null||i!=null,{resolveIcon:ct}=Lo(()=>d(a),[a]),lt=t[mi](),ut=lt.getPath(),z=ut!=null,dt=t.isSearchOpen(),ft=t.getSearchValue(),B=t.getFocusedPath(),V=t.getFocusedIndex(),pt=t.getScrollRequest(),mt=t.isDragAndDropEnabled(),ht=t.getDragSession(),gt=Lo(()=>ht==null?null:new Set(ht.draggedPaths),[ht]),_t=ht?.target??null,vt=ht?.primaryPath??null,yt=Ts(o),{overlayHeight:bt,overlayRows:xt,snapshot:H,visibleRows:St}=Je,U=H.physical.viewportHeight,Ct=Lo(()=>({end:H.window.endIndex,start:H.window.startIndex}),[H.window.endIndex,H.window.startIndex]),wt=xt,Tt=H.sticky.rows,Et=H.physical.totalHeight,Dt=H.sticky.height,W=Lo(()=>new Set(Tt.map(e=>qo(e.row))),[Tt]),Ot=V>=0&&V>=Ct.start&&V<=Ct.end,kt=Ro((e,t)=>f?.({item:ws(e,t),row:e})??null,[f]),At=Ro(e=>oo(e==null?null:k.current.get(e)??null)?!0:oo(w.current),[]),jt=Ro(e=>{let n=t.focusNearestPath(e);At(n)},[t,At]),Mt=$(jt);Mt.current=jt;let Nt=$(!0),Pt=$(()=>{}),Ft=Ro((t=!0,n)=>{let r=je.current;r!=null&&(n==null||n===r.token)&&(Nt.current=Nt.current&&t,Ae(null),e?.contextMenu?.onClose?.(),Nt.current&&jt(r.path))},[e?.contextMenu,jt]);Pt.current=Ft;let It=Ro(e=>{let t=e==null?null:vs(w.current,e);Te(e=>e===t?e:t)},[]),Lt=Ro((e,n,r)=>{let i=t.getItem(n);if(i==null)return;let a=ot(n);if(a?.dataset.fileTreeStickyRow===`true`){let e=E.current;Ve(n,e?.scrollTop??null),oe.current=!0,Se(e=>e===n?e:n)}i.focus(),It(a),Nt.current=!0;let o=r?.source??`keyboard`;Ae({anchorRect:r?.anchorRect??null,item:ws(e,n),path:n,source:o,token:Ne(n,o)})},[t,ot,Ne,It]),Rt=Ro(e=>{if(u){if(t.isSearchOpen()){let e=E.current,t=co(e,U);le.current=V<0||e==null?null:Math.max(0,Math.min(V*s-e.scrollTop,Math.max(0,t-s))),ce.current=!0}t.startRenaming(e)!==!1&&(De(`focus`),I(e=>e+1))}},[t,V,s,u,U]),zt=Ro((e,{restoreTreeFocus:n=!0,targetOffset:r=`live-overlay`}={})=>{let i=E.current;if(i==null)return!1;t.focusPath(e);let a=t.getFocusedIndex();if(a<0)return!1;let o=t.getVisibleRows(a,a)[0]??null;if(o==null)return!1;let c=co(i,U),u=t.getVisibleCount()*s,d=r===`sticky-parents`?o.ancestorPaths.length*s:Xo({controller:t,itemHeight:s,overscan:l,scrollTop:i.scrollTop,stickyFolders:_,viewportHeight:c}).snapshot.sticky.height;return oe.current=!0,mo(i,a,s,c,u,d),ne.current(),Pe.current=n?e:null,!0},[t,s,l,U,_]),Bt=()=>x.current===!0||F.current!=null||_e.current===!0,Vt=e=>typeof window.requestAnimationFrame==`function`?window.requestAnimationFrame(()=>{e()}):window.setTimeout(e,16),Ht=e=>{e!=null&&(typeof window.cancelAnimationFrame==`function`?window.cancelAnimationFrame(e):window.clearTimeout(e))},Ut=()=>{fe.current!=null&&(clearTimeout(fe.current),fe.current=null),de.current=null},Wt=()=>{me.current?.remove(),me.current=null},Gt=()=>{Ht(ue.current),ue.current=null,pe.current=null},Kt=e=>{let t=w.current?.getRootNode();t instanceof ShadowRoot?t.append(e):document.body.append(e)},qt=()=>{ge.current?.(),ge.current=null,F.current!=null&&(clearTimeout(F.current),F.current=null),_e.current=!1,N.current=null,ve.current=null,P.current!=null&&(P.current.setAttribute(`draggable`,`true`),P.current.style.removeProperty(`touch-action`),P.current=null),Wt(),Ut(),Gt(),he.current=null},G=(e,n)=>{let r=w.current?.getRootNode(),i=ns(es(r instanceof ShadowRoot?r:document,e,n));return t.setDragTarget(i),t.getDragSession()?.target??null},Jt=e=>{let n=t.getDragAndDropConfig()?.openOnDropDelay??800;if(e==null||e.kind!==`directory`||e.directoryPath==null||n<=0){Ut();return}let r=t.getItem(e.directoryPath),i=cs(r)?r:null;if(i==null||i.isExpanded()){Ut();return}let a=`${e.directoryPath}::${e.flattenedSegmentPath??``}`;de.current!==a&&(Ut(),de.current=a,fe.current=setTimeout(()=>{let n=t.getDragSession()?.target;n?.kind===`directory`&&n.directoryPath===e.directoryPath&&n.flattenedSegmentPath===e.flattenedSegmentPath&&i.expand()},n))},Yt=()=>{ue.current=null;let e=pe.current,n=E.current;if(e==null||n==null||t.getDragSession()==null)return;let r=n.getBoundingClientRect(),i=as(e.clientY,r);if(i===0)return;let a=Math.max(0,n.scrollHeight-n.clientHeight),o=Math.max(0,Math.min(a,n.scrollTop+i));o!==n.scrollTop&&(n.scrollTop=o,ne.current());let s=G(e.clientX,e.clientY);Jt(s),ue.current=Vt(Yt)},Xt=(e,t)=>{pe.current={clientX:e,clientY:t},ue.current??=Vt(Yt)},Zt=(e,n,r)=>{let i=e.currentTarget;if(i!=null){if(qt(),Wt(),Ut(),Gt(),t.startDrag(r)===!1)e.preventDefault();else if(he.current=n,e.dataTransfer!=null&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.dropEffect=`move`,e.dataTransfer.setData(`text/plain`,r),is())){let t=rs(i),n=i.getBoundingClientRect();Object.assign(t.style,{height:`${n.height}px`,opacity:`0.85`,transform:`translate3d(-9999px, 0px, 0)`,width:`${n.width}px`}),Kt(t),me.current=t,e.dataTransfer.setDragImage(t,Math.max(0,e.clientX-n.left),Math.max(0,e.clientY-n.top))}}},Qt=()=>{Wt(),Ut(),Gt(),he.current=null,t.cancelDrag()},K=(e,n,r)=>{if(F.current!=null||_e.current)return;let i=e.touches[0],a=e.currentTarget;if(i==null||a==null)return;ve.current={clientX:i.clientX,clientY:i.clientY},P.current=a,a.setAttribute(`draggable`,`false`);let o=(e={})=>{let t=e.restoreNativeDraggable??!_e.current;F.current!=null&&(clearTimeout(F.current),F.current=null),document.removeEventListener(`touchmove`,s),document.removeEventListener(`touchend`,c),document.removeEventListener(`touchcancel`,c),ge.current===o&&(ge.current=null),t&&(a.setAttribute(`draggable`,`true`),P.current===a&&(P.current=null),ve.current=null)},s=e=>{let t=e.touches[0],n=ve.current;if(t==null||n==null)return;let r=t.clientX-n.clientX,i=t.clientY-n.clientY;r*r+i*i<=100||o()},c=()=>{o()};document.addEventListener(`touchmove`,s,{passive:!0}),document.addEventListener(`touchend`,c),document.addEventListener(`touchcancel`,c),ge.current=o,F.current=setTimeout(()=>{if(o({restoreNativeDraggable:!1}),t.startDrag(r)===!1){a.setAttribute(`draggable`,`true`),P.current===a&&(P.current=null),ve.current=null;return}_e.current=!0,P.current=a,a.setAttribute(`draggable`,`false`),a.style.setProperty(`touch-action`,`none`),he.current=n;let e=a.getBoundingClientRect(),s=rs(a);Object.assign(s.style,{height:`${e.height}px`,opacity:`0.85`,transform:`translate3d(${e.left}px, ${e.top}px, 0)`,width:`${e.width}px`}),Kt(s),me.current=s,N.current={x:i.clientX-e.left,y:i.clientY-e.top};let c=e=>{let t=e.touches[0];if(t==null)return;e.preventDefault();let n=N.current;n!=null&&me.current!=null&&(me.current.style.transform=`translate3d(${t.clientX-n.x}px, ${t.clientY-n.y}px, 0)`);let r=G(t.clientX,t.clientY);Jt(r),Xt(t.clientX,t.clientY)},l=e=>{let n=e.changedTouches[0];n!=null&&G(n.clientX,n.clientY),t.completeDrag(),qt()},u=()=>{t.cancelDrag(),qt()};ge.current=()=>{document.removeEventListener(`touchmove`,c),document.removeEventListener(`touchend`,l),document.removeEventListener(`touchcancel`,u)},document.addEventListener(`touchmove`,c,{passive:!1}),document.addEventListener(`touchend`,l),document.addEventListener(`touchcancel`,u)},Zo)},q=e=>{if(R!=null){if(e.key===`Escape`){Ft(),e.preventDefault(),e.stopPropagation();return}ms.has(e.key)&&(e.preventDefault(),e.stopPropagation());return}if(lt.isActive()){if(e.isComposing||e.keyCode===229)return;if(e.key===`Escape`)lt.cancel();else if(e.key===`Enter`)lt.commit();else return;De(`focus`),I(e=>e+1),e.preventDefault(),e.stopPropagation();return}if(u&&e.key===`F2`){Rt(B??void 0),e.preventDefault(),e.stopPropagation();return}if(dt){if(e.key===`Escape`)ce.current=!1,le.current=null,t.closeSearch();else if(e.key===`Enter`){let e=t.getFocusedPath();e!=null&&t.selectOnlyPath(e)}else if(e.key===`ArrowDown`)t.focusNextSearchMatch();else if(e.key===`ArrowUp`)t.focusPreviousSearchMatch();else return;De(`focus`),I(e=>e+1),e.preventDefault(),e.stopPropagation();return}if(m&&us(e)){t.openSearch(e.key),I(e=>e+1),e.preventDefault(),e.stopPropagation();return}let n=Qe&&fs(e),r=ps(e,Qe),i=r&&w.current!=null?so(w.current):null,a=r?new Set(xs(w.current)):new Set,o=i?.dataset.fileTreeStickyPath??null,c=i?.dataset.fileTreeStickyRow===`true`&&o!=null;if(c&&o!==B&&a.has(o)){let e=E.current;Ve(o,e?.scrollTop??null),t.focusPath(o)}let l=t.getFocusedPath(),d=t.getFocusedIndex(),f=t.getFocusedItem();if(f==null)return;let p=cs(f)?f:null,h=l!=null&&(W.has(l)||c&&o===l&&a.has(l)),g=e.key===`ArrowDown`||e.key===`ArrowUp`||e.key===`ArrowRight`&&p!=null&&p.isExpanded(),_=e.key===`ArrowLeft`&&h&&p!=null&&p.isExpanded(),v=E.current,y=!0;if(e.shiftKey&&e.key===`ArrowDown`)t.extendSelectionFromFocused(1);else if(e.shiftKey&&e.key===`ArrowUp`)t.extendSelectionFromFocused(-1);else if(n&&l!=null&&d>=0){let e=t.getVisibleRows(d,d)[0]??null,n=bs(l,A.current,k.current);e==null||n==null?y=!1:Lt(e,l)}else if((e.ctrlKey||e.metaKey)&&ls(e))t.toggleFocusedSelection();else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`)t.selectAllVisiblePaths();else switch(e.key){case`ArrowDown`:t.focusNextItem();break;case`ArrowUp`:t.focusPreviousItem();break;case`ArrowRight`:p==null||p.isExpanded()?t.focusNextItem():p.expand();break;case`ArrowLeft`:p!=null&&p.isExpanded()?p.collapse():t.focusParentItem();break;case`Home`:t.focusFirstItem();break;case`End`:t.focusLastItem();break;default:y=!1}if(!y)return;De(`focus`);let b=t.getFocusedPath(),x=b!=null&&(W.has(b)||a.has(b)),S=g&&b!==l,C=n&&c&&o===l&&b===l;if((h||C)&&b!=null&&(S&&x||C))Ve(b,v?.scrollTop??null),oe.current=!0,Se(e=>e===b?e:b);else{let t=e.key===`ArrowUp`&&h&&b!==l;b!=null&&(t||_&&b===l)?(He(b,Cs(w.current,v,i,l,s,Dt,U)),oe.current=!0,Se(e=>e===b?e:b)):Be()}I(e=>e+1),e.preventDefault(),e.stopPropagation()};Io(()=>{m&&dt&&(Ue.current?Ue.current=!1:oo(D.current))},[dt,m]),Io(()=>{let e=C.current;switch(go({hasRenderedInput:e!=null,previousRenamingPath:se.current,renamingPath:ut})){case`reset`:se.current=null;return;case`reveal-canonical`:ut!=null&&zt(ut,{restoreTreeFocus:!1,targetOffset:`live-overlay`});return;case`ignore`:return;case`focus-input`:e!=null&&(Pe.current=null,se.current=ut,oo(e),e.select());return}},[Ct.end,Ct.start,ut,zt,W]),Io(()=>{let e=w.current;if(e==null)return;let t=null,n=()=>{t!=null&&(clearTimeout(t),t=null)},r=()=>{let t=so(e)?.dataset.itemPath??null;Se(e=>e===t?e:t)},i=()=>{n(),oe.current=!0,r()},a=i=>{let a=i.relatedTarget;if(a==null){n(),t=setTimeout(()=>{t=null,so(e)==null?(oe.current=!1,Se(null)):r()},0);return}if(!(a instanceof Node)||!e.contains(a)){n(),oe.current=!1,Se(null);return}let o=a instanceof HTMLElement?a.dataset.itemPath??null:null;Se(e=>e===o?e:o)};return e.addEventListener(`focusin`,i),e.addEventListener(`focusout`,a),()=>{n(),e.removeEventListener(`focusin`,i),e.removeEventListener(`focusout`,a)}},[]),Io(()=>{let e=w.current;e!=null&&(H.physical.scrollTop<=0?e.dataset.scrollAtTop=`true`:delete e.dataset.scrollAtTop)},[H.physical.scrollTop]),Io(()=>{let e=null,n=E.current,r=S.current,i=w.current;if(n==null)return;re.current=co(n,v);let a=()=>{let e=t.getVisibleCount(),r=lo(re.current,v),i=Math.max(0,e*s-r);n.scrollTop>i&&(n.scrollTop=i),Ye(Xo({controller:t,itemHeight:s,overscan:l,scrollTop:Math.min(n.scrollTop,i),stickyFolders:_,viewportHeight:r}))};if(!ie.current){ie.current=!0;let e=t.getFocusedIndex();if(e>=0){let r=lo(re.current,v),i=t.getVisibleRows(e,e)[0]??null;fo(n,e,s,r,_&&i!=null?Math.max(0,Math.min(i.ancestorPaths.length*s,Math.max(0,r-s))):0)}}ne.current=a;let o=t.subscribe(()=>{no(be)&&I(e=>e+1),a()}),c=()=>{ze.current!==!0&&(r!=null&&(r.dataset.isScrolling??=``),i!=null&&(i.dataset.isScrolling??=``),x.current=!0,e!=null&&clearTimeout(e),e=setTimeout(()=>{r!=null&&delete r.dataset.isScrolling,i!=null&&delete i.dataset.isScrolling,x.current=!1,ke(e=>e+1),e=null},50))},u=null,d=()=>{i!=null&&delete i.dataset.overlayReveal,u!=null&&(clearTimeout(u),u=null)},f=()=>{i!=null&&ze.current!==!0&&(n.scrollTop>0||(i.dataset.overlayReveal=`true`,u!=null&&clearTimeout(u),u=setTimeout(()=>{d()},200)))},p=()=>{a(),n.scrollTop>0&&d(),je.current!=null&&x.current&&Pt.current(),ze.current===!0?x.current=!1:(we(e=>e==null?e:null),c())},m=()=>{c(),f()},h=new Set([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`PageUp`,`PageDown`,`Home`,`End`,` `,`Spacebar`]),g=e=>{h.has(e.key)&&m()};n.addEventListener(`scroll`,p,{passive:!0}),n.addEventListener(`wheel`,m,{passive:!0}),n.addEventListener(`touchmove`,m,{passive:!0}),n.addEventListener(`keydown`,g);let y=typeof ResizeObserver<`u`?new ResizeObserver(e=>{let t=e[0]==null?null:uo(e[0]);re.current=t??co(n,v),a()}):null;return y?.observe(n),()=>{ne.current=()=>{},o(),n.removeEventListener(`scroll`,p),n.removeEventListener(`wheel`,m),n.removeEventListener(`touchmove`,m),n.removeEventListener(`keydown`,g),e!=null&&clearTimeout(e),u!=null&&clearTimeout(u),r!=null&&delete r.dataset.isScrolling,i!=null&&(delete i.dataset.isScrolling,delete i.dataset.overlayReveal),x.current=!1,re.current=null,y?.disconnect()}},[t,v,s,l,_]),Io(()=>{Qe||R==null||Ft(!1)},[Ft,Qe,R]);let $t=Lo(()=>R==null?null:`${R.path}::${R.source}`,[R]);Io(()=>{if($t==null){g?.clearSlotContent(T);return}let t=je.current;if(t==null)return;let n=b.current??y.current;if(n==null)return;let r={anchorElement:n,anchorRect:t.anchorRect??gs(n.getBoundingClientRect()),close:e=>{Pt.current(e?.restoreFocus??!0,t.token)},restoreFocus:()=>{Nt.current&&Mt.current(je.current?.path??null)}},i=e?.contextMenu?.render?.(t.item,r)??null;return g?.setSlotContent(T,i),e?.contextMenu?.onOpen?.(t.item,r),ks(i),queueMicrotask(()=>{i!=null&&i.isConnected&&document.activeElement===i&&ks(i)}),()=>{g?.clearSlotContent(T)}},[$t,e?.contextMenu,g]),Io(()=>{R!=null&&t.getItem(R.path)==null&&Ft()},[Ft,R,t]),Io(()=>{if(R==null)return;let e=w.current?.getRootNode(),t=e instanceof ShadowRoot?e.host:w.current,n=e=>{let n=e.target;n instanceof Node&&(hs(e)||y.current?.contains(n)!==!0&&t?.contains(n)!==!0&&Ft())},r=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),Ft())};return document.addEventListener(`mousedown`,n,!0),document.addEventListener(`keydown`,r,!0),()=>{document.removeEventListener(`mousedown`,n,!0),document.removeEventListener(`keydown`,r,!0)}},[Ft,R]),Io(()=>{let e=E.current,n=w.current;if(e==null||n==null){M.current=B;return}let r=B==null?null:k.current.get(B)??null,i=so(n),a=i?.dataset.itemPath??null,o=z&&C.current===i,c=m&&D.current===i,l=ce.current&&!dt,u=le.current??0,d=Pe.current,f=Fe.current,p=Ie.current,h=Le.current,g=i!=null,v=oe.current||g,y=M.current!==B,b=f!=null&&f===B&&B!=null,x=!1,S=!1;if(pt!=null&&pt.id!==j.current){j.current=pt.id;let n=pt.visibleIndex,r=t.getVisibleRows(n,n)[0]??null;if(r!=null){let t=_?Math.max(0,Math.min(r.ancestorPaths.length*s,Math.max(0,U-s))):Dt;x=!0,S=po(e,n,s,U,Et,pt.offset,t)}t.clearScrollRequest(pt.id)}let ee=!x&&l&&mo(e,V,s,U,Et,u),T=!x&&d!=null&&d===B&&mo(e,V,s,U,Et,Dt),te=!x&&p!=null&&p.path===B&&mo(e,V,s,U,Et,p.viewportOffset),O=!x&&h!=null&&h.path===B&&e.scrollTop!==h.scrollTop;O&&(e.scrollTop=h.scrollTop),(O||S||T||te||ee||v&&y&&d!==B&&!b&&fo(e,V,s,U,Dt))&&ne.current(),x?M.current=B:v?o||c&&!l?M.current=B:r==null?(l&&V>=0&&(mo(e,V,s,U,Et,u),ne.current()),M.current=B):((y||l||d===B||f===B||p?.path===B||h?.path===B||a==null||a!==B)&&(oo(r),d===B&&(Pe.current=null),f===B&&(Fe.current=null),p?.path===B&&(Ie.current=null),h?.path===B&&(Le.current=null),ce.current=!1,le.current=null),M.current=B):M.current=B},[t,V,B,Ot,s,z,dt,Ct,U,m,pt,_,Dt,Et,St]);let en=V>=0&&V>=H.visible.startIndex&&V<=H.visible.endIndex,tn=B!=null&&wt.some(e=>qo(e.row)===B),nn=en||tn,rn=et&&oe.current===!0&&nn?B:null,an=Ee===`pointer`?Ce:null,on=R?.path??Re.current??an??rn??Ce,sn=R?.source===`right-click`;Io(()=>{x.current&&R==null||It(ot(on))},[R,ot,Ct,U,Oe,wt,on,It,St]);let cn=Ro(e=>{if(x.current||hs(e))return;let t=e.target;if(!(t instanceof HTMLElement)||t.closest?.(`[data-type="context-menu-trigger"]`)!=null)return;let n=t.closest?.(`[data-file-tree-sticky-row="true"]`),r=t.closest?.(`[data-type="item"]`),i=n instanceof HTMLElement?n.dataset.fileTreeStickyPath??null:r instanceof HTMLElement?r.dataset.itemPath??null:null;i!=null&&De(e=>e===`pointer`?e:`pointer`),we(e=>e===i?e:i)},[]),ln=Ro(()=>{we(null)},[]);Io(()=>{if(!mt)return;let e=()=>{qt(),t.cancelDrag()};return window.addEventListener(`dragend`,e),()=>{window.removeEventListener(`dragend`,e),qt(),t.cancelDrag()}},[t,mt]);let un=e=>{if(!mt||t.getDragSession()==null||_e.current)return;let n=ns(e.target instanceof HTMLElement?e.target:null);t.setDragTarget(n);let r=t.getDragSession()?.target??null;Jt(r),Xt(e.clientX,e.clientY),e.dataTransfer!=null&&(e.dataTransfer.dropEffect=`move`),e.preventDefault()},dn=e=>{if(!mt||t.getDragSession()==null||_e.current)return;let n=e.relatedTarget;n instanceof Node&&w.current?.contains(n)===!0||(Ut(),Gt(),t.setDragTarget(null))},fn=e=>{mt&&t.getDragSession()!=null&&!_e.current&&(e.preventDefault(),G(e.clientX,e.clientY),t.completeDrag(),Wt(),Ut(),Gt(),he.current=null)},pn=H.window.height,mn=H.window.offsetTop,hn=Math.min(0,U-pn),gn=Math.min(0,U-pn-Dt),_n=xe===B||ce.current,vn=B!=null&&_n&&!Ot&&V>=0?St[V]??t.getVisibleRows(V,V)[0]??null:null,yn=vn==null?null:ho(V,s,Ct,pn),bn=he.current,xn=vt!=null&&bn!=null&&bn.path===vt&&bn.index>=Ct.start&&bn.index<=Ct.end,Sn=vt!=null&&bn!=null&&bn.path===vt&&!xn&&bn.path!==vn?.path?bn:null,Cn=Sn==null?null:ho(Sn.index,s,Ct,pn),wn=ds((V>=0?St[V]??t.getVisibleRows(V,V)[0]??null:null)?.ancestorPaths.at(-1)??null),Tn=dt&&B!=null?Es(o,B,!Ot):void 0,En=R?.path??(dt?B:xe),Dn=R?.path??Ce,On=ot(on),kn=Qe&&et&&!sn&&!z&&On!=null&&L!=null&&on!=null,An=Qe&&(kn||R!=null),jn=R?.anchorRect,Mn=jn==null&&On!=null&&L!=null&&(R!=null||kn)?L:null,Nn=jn==null?Mn==null?void 0:{top:`${Mn}px`}:{left:`${jn.left}px`,position:`fixed`,right:`auto`,top:`${jn.top}px`},Pn=sn?{opacity:`0`}:void 0,Fn=Ro((e,n,r,i)=>{let a=yo({event:{ctrlKey:e.ctrlKey,metaKey:e.metaKey,shiftKey:e.shiftKey},isDirectory:n.kind===`directory`,isSearchOpen:dt,mode:i}),o=a.toggleDirectory&&n.kind===`directory`,s=o?t.resolveMountedDirectoryPathFromInput(r):null;if(o&&s==null)return;let c=s??r;switch(a.selection.kind){case`range`:t.selectPathRange(c,a.selection.additive);break;case`toggle`:t.togglePathSelectionFromInput(c);break;case`single`:t.selectOnlyMountedPathFromInput(c)}let l=e.currentTarget instanceof HTMLElement?e.currentTarget:null,u=n.index>=H.visible.startIndex&&n.index<=H.visible.endIndex,d=i===`flow`&&u&&l!=null&&l.dataset.itemParked!==`true`;t.focusMountedPathFromInput(c),d&&(oe.current=!0,Se(e=>e===c?e:c),De(`focus`)),o&&t.toggleMountedDirectoryFromInput(c),a.closeSearch&&t.closeSearch(),a.revealCanonical&&zt(c,{targetOffset:`sticky-parents`})},[t,dt,H.visible.endIndex,H.visible.startIndex,zt]),In=()=>{if(x.current||!et||on==null||On==null)return;let e=t.getItem(on);if(e==null)return;It(On),Nt.current=!0;let n=e.getPath();Ae({anchorRect:null,item:{kind:e.isDirectory()?`directory`:`file`,name:On.getAttribute(`aria-label`)??on,path:n},path:n,source:`button`,token:Ne(n,`button`)})},Ln={contextHoverPath:Dn,contextMenuButtonTriggerEnabled:et,contextMenuButtonVisibility:tt,contextMenuEnabled:Qe,contextMenuRightClickEnabled:nt,contextMenuTriggerMode:$e,controller:t,directoriesWithGitChanges:i,dragAndDropEnabled:mt,draggedPathSet:gt,dragTarget:_t,gitLaneActive:st,gitStatusByPath:n,handleRowDragEnd:Qt,handleRowDragStart:Zt,handleRowTouchStart:K,ignoredGitDirectories:r,ignoredInheritanceCache:ye,instanceId:o,itemHeight:s,labels:c,onKeyDown:q,onRowClick:Fn,openContextMenuForRow:Lt,registerButton:rt,registerRenameInput:at,renameView:lt,renderDecorationForRow:kt,resolveIcon:ct,shouldSuppressContextMenu:Bt,visualFocusPath:En},Rn={...Ln,registerButton:it};return X(`div`,{ref:w,id:yt,"data-file-tree-context-menu-button-visibility":Qe&&et?tt:void 0,"data-file-tree-context-menu-trigger-mode":Qe?$e:void 0,"data-file-tree-has-context-menu-action-lane":Qe&&et?`true`:void 0,"data-file-tree-has-git-lane":st?`true`:void 0,"data-file-tree-virtualized-root":`true`,onDragLeave:mt?dn:void 0,onDragOver:mt?un:void 0,onDrop:mt?fn:void 0,onKeyDown:q,onPointerLeave:Qe?ln:void 0,onPointerOver:Qe?cn:void 0,role:`tree`,tabIndex:-1,style:{outline:`none`,position:`relative`},children:[X(`style`,{"data-file-tree-guide-style":`true`,dangerouslySetInnerHTML:{__html:wn}}),X(`slot`,{name:ee,"data-type":`header-slot`}),m?X(`div`,{"data-file-tree-search-container":!0,"data-open":dt?`true`:`false`,children:X(`input`,{ref:D,"aria-activedescendant":Tn,"aria-controls":yt,placeholder:c.searchPlaceholder,"data-file-tree-search-input":!0,"data-file-tree-search-input-fake-focus":We?`true`:void 0,value:ft,onBlur:()=>{(p!==`retain`||Ke.current)&&t.closeSearch()},onFocus:qe,onPointerDown:qe,onInput:e=>{qe();let n=e.currentTarget;t.setSearch(n.value)}})}):null,X(`div`,{ref:E,"data-file-tree-virtualized-scroll":`true`,children:[_&&Xe&&wt.length>0?X(`div`,{"aria-hidden":`true`,"data-file-tree-sticky-overlay":`true`,children:X(`div`,{"data-file-tree-sticky-overlay-content":`true`,style:{height:`${bt}px`},children:wt.map((e,t)=>js(Rn,e.row,`sticky:${qo(e.row)}`,{mode:`sticky`,style:{left:`0`,position:`absolute`,right:`0`,top:`${e.top}px`,zIndex:`${wt.length-t}`}}))})}):null,X(`div`,{ref:S,"data-file-tree-virtualized-list":`true`,style:{height:`${Et}px`},children:[X(`div`,{"data-file-tree-virtualized-sticky-offset":`true`,"aria-hidden":`true`,style:{height:`${mn}px`}}),X(`div`,{"data-file-tree-virtualized-sticky":`true`,style:{height:`${pn}px`,top:`${hn}px`,bottom:`${gn}px`},children:[Ms(Ln,Ct,W),vn!=null&&yn!=null?js(Ln,vn,`parked:${vn.path}`,{isParked:!0,style:{left:`0`,opacity:`0`,pointerEvents:vt===vn.path?`none`:void 0,position:`absolute`,right:`0`,top:`${yn}px`}}):null,Sn!=null&&Cn!=null?js(Ln,Sn,`parked-drag:${Sn.path}`,{isParked:!0,style:{left:`0`,opacity:`0`,pointerEvents:`none`,position:`absolute`,right:`0`,top:`${Cn}px`}}):null]})]})]}),Qe?X(`div`,{ref:y,"data-type":`context-menu-anchor`,"data-visible":An?`true`:`false`,style:Nn,children:[X(`button`,{ref:b,type:`button`,"data-type":te,"aria-label":c.contextMenuTrigger,"aria-haspopup":`menu`,"aria-expanded":R==null?`false`:`true`,"data-visible":kn?`true`:`false`,onMouseDown:e=>{e.preventDefault()},onClick:e=>{e.preventDefault(),e.stopPropagation(),R==null?In():Ft()},tabIndex:-1,style:Pn,children:X(wa,{...ct(`file-tree-icon-ellipsis`)})}),R==null?null:X(`slot`,{name:T})]}):null,R==null?null:X(`div`,{"data-type":`context-menu-wash`,"aria-hidden":`true`,onMouseDownCapture:e=>{e.preventDefault(),Ft()},onTouchStartCapture:e=>{e.preventDefault(),e.stopPropagation(),Ft()},onTouchMoveCapture:e=>{e.preventDefault(),e.stopPropagation()},onWheelCapture:e=>{e.preventDefault(),e.stopPropagation()}})]})}var Ps={hydrateRoot:(e,t)=>{ya(Yi(Ns,t),e)},renderRoot:(e,t)=>{va(Yi(Ns,t),e)},unmountRoot:e=>{va(null,e)}};function Fs(e,t){Ps.renderRoot(e,t)}function Is(e,t){Ps.hydrateRoot(e,t)}function Ls(e){Ps.unmountRoot(e)}var Rs=class{#e=new Map;#t=null;clearAll(){for(let e of this.#e.values())e.remove();this.#e.clear()}clearSlotContent(e){let t=this.#n(e);t!=null&&(t.remove(),this.#e.delete(e))}setHost(e){if(this.#t=e,e!=null){this.#i(e);for(let[e,t]of this.#e)this.#r(e,t)}}setSlotContent(e,t){let n=this.#n(e);n===t?t!=null&&(this.#e.set(e,t),this.#r(e,t)):(n?.remove(),t==null?this.#e.delete(e):(this.#e.set(e,t),this.#r(e,t)))}setSlotHtml(e,t){let n=t?.trim()??``;if(n.length===0){this.setSlotContent(e,null);return}let r=this.#n(e);if(r!=null&&r.innerHTML===n){this.#e.set(e,r),this.#r(e,r);return}let i=document.createElement(`div`);i.innerHTML=n,this.setSlotContent(e,i)}#n(e){let t=this.#e.get(e)??null;if(t!=null)return t;let n=this.#t;if(n==null)return null;for(let t of Array.from(n.children))if(t instanceof HTMLElement&&t.dataset.fileTreeManagedSlot===e)return t;return null}#r(e,t){t.slot=e,t.dataset.fileTreeManagedSlot=e,this.#t!=null&&t.parentNode!==this.#t&&this.#t.appendChild(t)}#i(e){for(let t of Array.from(e.children)){if(!(t instanceof HTMLElement))continue;let e=t.dataset.fileTreeManagedSlot;e==null||this.#e.has(e)||this.#e.set(e,t)}}};Array.isArray;var zs=0;function Bs(e){return e!=null&&e.length>0?e:(zs+=1,`pst_ft_${zs}`)}function Vs({initialVisibleRowCount:e,itemHeight:t}){return e==null?420:Math.max(0,e)*(t??Cr)}function Hs(e){if(typeof document>`u`)return;let t=document.createElement(`div`);t.innerHTML=e;let n=t.querySelector(`svg`);return n instanceof SVGElement?n:void 0}function Us(e){return e.querySelector(`#file-tree-icon-chevron`)instanceof SVGElement&&e.querySelector(`#file-tree-icon-file`)instanceof SVGElement&&e.querySelector(`#file-tree-icon-dot`)instanceof SVGElement&&e.querySelector(`#file-tree-icon-lock`)instanceof SVGElement}function Ws(e){return Array.from(e.children).filter(e=>e instanceof SVGElement)}var Gs=class{static LoadedCustomComponent=!0;#e;#t;#n;#r;#i;#a;#o;#s;#c;#l=new Rs;#u;#d;#f;#p;#m;#h;#g;#_;#v;#y;#b=null;#x;#S=!1;#C=!1;constructor(e){let{composition:t,density:n,fileTreeSearchMode:r,gitStatus:i,id:a,initialSearchQuery:o,icons:s,itemHeight:c,labels:l,onSearchChange:u,onSelectionChange:d,overscan:f,renderRowDecoration:p,renaming:m,search:h,searchBlurBehavior:g,searchFakeFocus:_,stickyFolders:v,unsafeCSS:y,initialVisibleRowCount:b,...x}=e;this.#e=t,this.#n=Bs(a),this.#p=Ti(i),this.#m=s,this.#h=k(l),this.#g=y,this.#r=d,this.#i=p,this.#a=m!=null&&m!==!1,this.#o=g,this.#s=h===!0,this.#c=_===!0,this.#u=Sr(n,c),this.#d={itemHeight:this.#u.itemHeight,overscan:f,stickyFolders:v,initialVisibleRowCount:b},this.#t=new bi({...x,fileTreeSearchMode:r,initialSearchQuery:o,onSearchChange:u,renaming:m}),this.#y=this.#t.getSelectionVersion(),this.#b=this.#r==null?null:this.subscribe(()=>{this.#O()})}unmount(){this.#x!=null&&(Ls(this.#x),delete this.#x.dataset.fileTreeVirtualizedWrapper,this.#x=void 0),this.#l.clearAll(),this.#l.setHost(null),this.#f!=null&&(delete this.#f.dataset.fileTreeVirtualized,this.#L(this.#f),this.#f=void 0)}cleanUp(){this.unmount(),this.#b?.(),this.#b=null,this.#t.destroy()}getFileTreeContainer(){return this.#f}getItem(e){return this.#t.getItem(e)}getFocusedItem(){return this.#t.getFocusedItem()}getFocusedPath(){return this.#t.getFocusedPath()}getFocusedIndex(){return this.#t.getFocusedIndex()}getVisibleCount(){return this.#t.getVisibleCount()}getVisibleRows(e,t){return this.#t.getVisibleRows(e,t)}getSelectedPaths(){return this.#t.getSelectedPaths()}getComposition(){return this.#e}getItemHeight(){return this.#u.itemHeight}getDensityFactor(){return this.#u.factor}subscribe(e){let t=!1;return this.#t.subscribe(()=>{t?e():t=!0})}focusPath(e){this.#t.focusPath(e)}focusFirstItem(){this.#t.focusFirstItem()}focusLastItem(){this.#t.focusLastItem()}focusNextItem(){this.#t.focusNextItem()}focusPreviousItem(){this.#t.focusPreviousItem()}focusParentItem(){this.#t.focusParentItem()}scrollToPath(e,t){this.#t.scrollToPath(e,t)}focusNearestPath(e){return this.#t.focusNearestPath(e)}add(e){this.#t.add(e)}batch(e){this.#t.batch(e)}applyGitStatusPatch(e){let t=Ei(this.#p,e);if(t===this.#p)return;this.#p=t;let n=this.#E();n!=null&&Fs(n.wrapper,this.#T())}move(e,t,n){this.#t.move(e,t,n)}onMutation(e,t){return this.#t.onMutation(e,t)}setSearch(e){this.#t.setSearch(e)}openSearch(e){this.#t.openSearch(e)}closeSearch(){this.#t.closeSearch()}isSearchOpen(){return this.#t.isSearchOpen()}getSearchValue(){return this.#t.getSearchValue()}getSearchMatchingPaths(){return this.#t.getSearchMatchingPaths()}focusNextSearchMatch(){this.#t.focusNextSearchMatch()}focusPreviousSearchMatch(){this.#t.focusPreviousSearchMatch()}startRenaming(e,t){return this.#t.startRenaming(e,t)}remove(e,t){this.#t.remove(e,t)}resetPaths(e,t){Array.isArray(e)?this.#t.resetPaths(e,t):this.#t.resetPaths(e)}setComposition(e){this.#e=e;let t=this.#E();t!=null&&(this.#k(),Fs(t.wrapper,this.#T()))}setGitStatus(e){let t=Ti(e,this.#p);if(t===this.#p)return;this.#p=t;let n=this.#E();n!=null&&Fs(n.wrapper,this.#T())}setIcons(e){this.#m=e;let t=this.#E();t!=null&&(this.#D(t.host,t.wrapper),Fs(t.wrapper,this.#T()))}setLabels(e){this.#h=k(e);let t=this.#E();t!=null&&Fs(t.wrapper,this.#T())}hydrate({fileTreeContainer:e}){let t=this.#F(e),n=this.#P(t);this.#k(),Is(n,this.#T())}render({containerWrapper:e,fileTreeContainer:t}){let n=this.#F(t??this.#f,e),r=this.#P(n);this.#k(),Fs(r,this.#T())}#w(){return{initialViewportHeight:Vs({initialVisibleRowCount:this.#d.initialVisibleRowCount,itemHeight:this.#d.itemHeight}),itemHeight:this.#d.itemHeight,overscan:this.#d.overscan,stickyFolders:this.#d.stickyFolders}}#T(){return{composition:this.#e,controller:this.#t,gitStatusByPath:this.#p?.statusByPath,ignoredGitDirectories:this.#p?.ignoredDirectoryPaths,directoriesWithGitChanges:this.#p?.directoriesWithChanges,icons:this.#m,instanceId:this.#n,labels:this.#h,renamingEnabled:this.#a,renderRowDecoration:this.#i,searchBlurBehavior:this.#o,searchEnabled:this.#s,searchFakeFocus:this.#c,slotHost:this.#l,...this.#w()}}#E(){let e=this.#f,t=this.#x;return e==null||t==null?null:{host:e,wrapper:t}}#D(e,t){let n=e.shadowRoot;n!=null&&(this.#A(n),this.#j(n)),this.#M(t)}#O(){let e=this.#r;if(e==null)return;let t=this.#t.getSelectionVersion();t!==this.#y&&(this.#y=t,e(this.#t.getSelectedPaths()))}#k(){let e=this.#e?.header?.render;e==null?this.#l.setSlotHtml(ee,this.#e?.header?.html??null):this.#l.setSlotContent(ee,e())}#A(e){let t=Ws(e).find(e=>Us(e)),n=Hs(p(f(this.#m).set));n!=null&&(t==null||t.outerHTML!==n.outerHTML)&&(t==null?e.prepend(n):t.replaceWith(n))}#j(e){let t=Ws(e),n=t.find(e=>Us(e)),r=t.filter(e=>e!==n),i=f(this.#m).spriteSheet?.trim()??``;if(i.length===0){for(let e of r)e.remove();return}let a=Hs(i);if(a==null)for(let e of r)e.remove();else if(r.length!==1||r[0].outerHTML!==a.outerHTML){for(let e of r)e.remove();e.appendChild(a)}}#M(e){let t=f(this.#m);t.colored&&m(t.set)?e.dataset.fileTreeColoredIcons=`true`:delete e.dataset.fileTreeColoredIcons}#N(e){let t=e.querySelector(`style[${x}]`);this.#_==null&&t instanceof HTMLStyleElement&&(this.#_=t),this.#g==null||this.#g===``?(this.#_?.remove(),this.#_=void 0,this.#v=void 0):(this.#_?.parentNode!==e||this.#v!==this.#g)&&(this.#_??=document.createElement(`style`),this.#_.setAttribute(x,``),this.#_.parentNode!==e&&e.appendChild(this.#_),this.#_.textContent=Dr(this.#g),this.#v=this.#g)}#P(e){if(this.#x!=null)return this.#x;let t=e.shadowRoot;if(t==null)throw Error(`FileTree requires a shadow root`);let n=Array.from(t.children).filter(e=>e instanceof HTMLDivElement&&typeof e.dataset.fileTreeId==`string`&&e.dataset.fileTreeId.length>0),r=n.find(e=>e.dataset.fileTreeId===this.#n)??n[0];return r!=null&&(this.#n=r.dataset.fileTreeId??this.#n),this.#x=r??document.createElement(`div`),this.#x.dataset.fileTreeId=this.#n,this.#x.dataset.fileTreeVirtualizedWrapper=`true`,this.#D(e,this.#x),this.#x.parentNode!==t&&t.appendChild(this.#x),this.#x}#F(e,t){let n=e??this.#f??document.createElement(`file-tree-container`);t!=null&&n.parentNode!==t&&t.appendChild(n);let r=n.shadowRoot??n.attachShadow({mode:`open`});return Nr(n,r),this.#N(r),n.dataset.fileTreeVirtualized=`true`,n.style.display=`flex`,this.#I(n),this.#l.setHost(n),this.#f=n,n}#I(e){e.style.getPropertyValue(`--trees-item-height`)===``&&(e.style.setProperty(`--trees-item-height`,`${String(this.#u.itemHeight)}px`),this.#S=!0),e.style.getPropertyValue(`--trees-density-override`)===``&&(e.style.setProperty(`--trees-density-override`,String(this.#u.factor)),this.#C=!0)}#L(e){this.#S&&=(e.style.removeProperty(`--trees-item-height`),!1),this.#C&&=(e.style.removeProperty(`--trees-density-override`),!1)}},Ks=typeof window>`u`?D.useEffect:D.useLayoutEffect;function qs(e,t,n){let r=e==null?null:(0,E.jsx)(`div`,{slot:ee,children:e}),i=t!=null&&n!=null?(0,E.jsx)(`div`,{slot:T,children:t(n.item,n.context)}):null;return r==null&&i==null?null:(0,E.jsxs)(E.Fragment,{children:[r,i]})}function Js(e,t){return typeof window>`u`&&t!=null?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`template`,{shadowrootmode:`open`,dangerouslySetInnerHTML:{__html:t.shadowHtml}}),e]}):(0,E.jsx)(E.Fragment,{children:e})}function Ys(e){let t=e.shadowRoot;return t?.querySelector(`[data-file-tree-id]`)instanceof HTMLElement||t?.querySelector(`[data-file-tree-id]`)instanceof SVGElement||e.querySelector(`template[shadowrootmode="open"]`)instanceof HTMLTemplateElement}function Xs(e,t,n,r,i){let a={...e??{}};if(t!=null&&delete a.header,n){let t=e?.contextMenu,n=t?.onClose,o=t?.onOpen;a.contextMenu={...t??{},enabled:!0,onClose:()=>{n?.(),r()},onOpen:(e,t)=>{i(e,t),o?.(e,t)}},delete a.contextMenu.render}return a.header!=null||a.contextMenu!=null?a:void 0}function Zs(e){let t=(0,D.useRef)(e.getComposition()),n=(0,D.useRef)(e);return n.current!==e&&(n.current=e,t.current=e.getComposition()),t.current}function Qs({header:e,id:t,model:n,preloadedData:r,renderContextMenu:i,...a}){let[o,s]=(0,D.useState)(null),[c,l]=(0,D.useState)(null),u=Zs(n),d=i!=null,[f,p]=(0,D.useState)(d);f!==d&&(p(d),o!=null&&s(null));let m=(0,D.useCallback)(()=>{s(null)},[]),h=(0,D.useCallback)((e,t)=>{s({context:t,item:e})},[]),g=(0,D.useMemo)(()=>Xs(u,e,d,m,h),[u,m,h,d,e]),_=(0,D.useCallback)(e=>{l(e)},[]);Ks(()=>{n.setComposition(g)},[g,n]),Ks(()=>{if(c!=null)return r!=null&&Ys(c)?n.hydrate({fileTreeContainer:c}):n.render({fileTreeContainer:c}),()=>{n.unmount(),n.setComposition(u)}},[u,c,n,r]);let v=Js(qs(e,i,o),r),b=t??r?.id,x={"--trees-item-height":`${String(n.getItemHeight())}px`,"--trees-density-override":n.getDensityFactor(),...a.style};return(0,E.jsx)(y,{...a,id:b,ref:_,style:x,suppressHydrationWarning:r!=null,children:v})}function $s(e){let[t]=(0,D.useState)(()=>new Gs(e)),n=(0,D.useRef)({timeout:null,model:t});return(0,D.useEffect)(()=>{let{current:e}=n;return e.timeout!=null&&(clearTimeout(e.timeout),e.timeout=null),()=>{e.timeout=setTimeout(()=>e.model.cleanUp(),1)}},[]),{model:t}}var ec=`:host{--trees-bg-override:transparent;--trees-selected-bg-override:color-mix(in srgb, currentColor 12%, transparent);--trees-hover-bg-override:color-mix(in srgb, currentColor 7%, transparent);--trees-border-color-override:color-mix(in srgb, currentColor 14%, transparent);--trees-font-family-override:var(--font-sans);--trees-font-size-override:.75rem}[data-truncate-content=visible]{text-overflow:ellipsis;overflow:hidden}[data-truncate-marker]{display:none}button[data-type=item],button[data-type=item]:before{border-radius:var(--radius-md)}svg[data-icon-name=t3-tree-icon-loading]{opacity:.6}@media (forced-colors:active){:host{--trees-selected-bg-override:Highlight;--trees-selected-fg-override:HighlightText;--trees-selected-focused-border-color-override:HighlightText}button[data-item-selected=true]{forced-color-adjust:none}button[data-item-selected=true] *{color:highlighttext}}@media (prefers-reduced-motion:no-preference){svg[data-icon-name=t3-tree-icon-loading]{animation:1s linear infinite t3-tree-spin}}@keyframes t3-tree-spin{to{transform:rotate(360deg)}}`;function tc(e){return{colorScheme:e,"--trees-fg-override":`var(--contrast-foreground)`,"--trees-fg-muted-override":`var(--contrast-muted-foreground)`,"--trees-status-ignored-override":`var(--contrast-muted-foreground)`}}function nc(e){let t=e.nativeEvent.composedPath().find(e=>e instanceof HTMLElement&&e.matches(`button[data-type='item']`));if(!t)return;let n=t.getAttribute(`aria-label`),r=Array.from(t.querySelectorAll(`[data-truncate-content='visible']`)).some(e=>e.scrollWidth>e.clientWidth);n&&r?t.title=n:t.removeAttribute(`title`)}function rc(e){return typeof e!=`object`||!e||!(`isDirectory`in e)||typeof e.isDirectory!=`function`||!e.isDirectory()||!(`isExpanded`in e)||typeof e.isExpanded!=`function`||!(`expand`in e)||typeof e.expand!=`function`||!(`collapse`in e)||typeof e.collapse!=`function`?null:e}function ic(e,t){let n=!1,r=!0,i=e.subscribe(()=>{n||(n=!0,queueMicrotask(()=>{n=!1,r&&t()}))});return()=>{r=!1,i()}}function ac(e,t){return t.length>0&&t.every(t=>{let n=rc(e.getItem(t));return n!==null&&n.isExpanded()})}function oc(e,t,n){for(let r of t){let t=rc(e.getItem(r));t!==null&&t.isExpanded()!==n&&(n?t.expand():t.collapse())}}function sc(e){let t=new Map;for(let n of e){let e=n.path.slice(0,Math.max(0,n.path.lastIndexOf(`/`)));t.set(e,t.has(e)?null:n)}return t}function cc(e){let t=!1,n=!1;return()=>{if(t)n=!0;else{t=!0;try{do n=!1,e();while(n)}finally{t=!1}}}}var lc=`t3code.fileTreeExpandedDirectories`,uc=20,dc=100,fc=r(c({root:s,paths:r(s)}));function pc(){try{return t(lc,fc)??[]}catch(e){return console.error(e),[]}}function mc(e){return e.length<=dc?e:e.map(e=>({path:e,depth:e.split(`/`).length})).sort((e,t)=>e.depth-t.depth).slice(0,dc).map(({path:e})=>e)}function hc(e){return mc(pc().find(t=>t.root===e)?.paths??[])}function gc(e,t){let n=pc().filter(t=>t.root!==e),r=t.length>0?[{root:e,paths:mc(t)},...n]:n;try{a(lc,r.slice(0,uc),fc)}catch(e){console.error(e)}}var _c=l(),vc=160,yc=560,bc=256;function xc(e){let t=(0,_c.c)(33),{resizable:n,children:r,storageKey:a,defaultWidth:o,defaultWidthFraction:s,minWidth:c,resizeLabel:l}=e,d=a===void 0?`t3code.fileExplorerWidth`:a,f=o===void 0?256:o,p=c===void 0?vc:c,m=i(),[h,y]=(0,D.useState)(yc),[b,x]=(0,D.useState)(f),S;t[0]!==h||t[1]!==p||t[2]!==b||t[3]!==d?(S={storageKey:d,defaultWidth:b,minWidth:p,maxWidth:h,edge:`left`},t[0]=h,t[1]=p,t[2]=b,t[3]=d,t[4]=S):S=t[4];let{width:C,setWidth:w,handlers:ee}=g(S),T;t[5]!==f||t[6]!==s||t[7]!==p||t[8]!==n?(T=Cc(n,p,f,s,y,x),t[5]=f,t[6]=s,t[7]=p,t[8]=n,t[9]=T):T=t[9];let te;t[10]===m?te=t[11]:(te=m({$_hash:`4f35510f82831e79`,$_tree:`File explorer`}),t[10]=m,t[11]=te);let O=n?`border-l border-border/60`:`flex-1`,k;t[12]===O?k=t[13]:(k=u(`relative flex min-h-0 min-w-0 shrink-0 bg-background`,O),t[12]=O,t[13]=k);let A;t[14]!==n||t[15]!==C?(A=n?{[v]:`${C}px`,width:`var(${v})`}:void 0,t[14]=n,t[15]=C,t[16]=A):A=t[16];let ne;t[17]!==m||t[18]!==ee||t[19]!==h||t[20]!==p||t[21]!==n||t[22]!==l||t[23]!==w||t[24]!==C?(ne=n?(0,E.jsx)(_,{handlers:ee,label:l??m({$_hash:`6e121d73fc197357`,$_tree:`Resize file explorer`}),tabIndex:0,"aria-valuenow":C,"aria-valuemin":p,"aria-valuemax":h,onKeyDown:Sc(C,p,h,w)}):null,t[17]=m,t[18]=ee,t[19]=h,t[20]=p,t[21]=n,t[22]=l,t[23]=w,t[24]=C,t[25]=ne):ne=t[25];let re;return t[26]!==r||t[27]!==ne||t[28]!==T||t[29]!==te||t[30]!==k||t[31]!==A?(re=(0,E.jsxs)(`aside`,{ref:T,"aria-label":te,className:k,style:A,children:[ne,r]}),t[26]=r,t[27]=ne,t[28]=T,t[29]=te,t[30]=k,t[31]=A,t[32]=re):re=t[32],re}function Sc(e,t,n,r){return i=>{if(i.altKey||i.ctrlKey||i.metaKey)return;let a;switch(i.key){case`ArrowLeft`:a=e+16;break;case`ArrowRight`:a=e-16;break;case`Home`:a=t;break;case`End`:a=n;break;default:return}i.preventDefault(),i.stopPropagation(),r(a)}}function Cc(e,t,n,r,i,a){return o=>{let s=o?.parentElement;if(!s||!e)return;let c=()=>{let e=Math.max(t,Math.min(n,s.clientWidth*(r??1))),o=Math.max(s.clientWidth-bc,r===void 0?t:e);i(Math.max(t,Math.min(yc,o))),a(e)};return c(),h(s,c)}}export{hc as a,gc as c,ec as d,$s as f,sc as i,tc as l,ac as n,oc as o,Qs as p,cc as r,ic as s,xc as t,nc as u};
//# sourceMappingURL=FileExplorerPane-_Anz-65I.js.map
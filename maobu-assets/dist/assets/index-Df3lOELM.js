(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();function Sy(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var kf={exports:{}},Eo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h0;function My(){if(h0)return Eo;h0=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var h in l)h!=="key"&&(u[h]=l[h])}else u=l;return l=u.ref,{$$typeof:r,type:s,key:d,ref:l!==void 0?l:null,props:u}}return Eo.Fragment=e,Eo.jsx=i,Eo.jsxs=i,Eo}var p0;function Ey(){return p0||(p0=1,kf.exports=My()),kf.exports}var C=Ey(),Xf={exports:{}},ee={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m0;function by(){if(m0)return ee;m0=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),x=Symbol.for("react.activity"),y=Symbol.iterator;function M(O){return O===null||typeof O!="object"?null:(O=y&&O[y]||O["@@iterator"],typeof O=="function"?O:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},A=Object.assign,S={};function g(O,it,yt){this.props=O,this.context=it,this.refs=S,this.updater=yt||b}g.prototype.isReactComponent={},g.prototype.setState=function(O,it){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,it,"setState")},g.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function P(){}P.prototype=g.prototype;function N(O,it,yt){this.props=O,this.context=it,this.refs=S,this.updater=yt||b}var D=N.prototype=new P;D.constructor=N,A(D,g.prototype),D.isPureReactComponent=!0;var Q=Array.isArray;function F(){}var z={H:null,A:null,T:null,S:null},V=Object.prototype.hasOwnProperty;function U(O,it,yt){var Y=yt.ref;return{$$typeof:r,type:O,key:it,ref:Y!==void 0?Y:null,props:yt}}function w(O,it){return U(O.type,it,O.props)}function H(O){return typeof O=="object"&&O!==null&&O.$$typeof===r}function ot(O){var it={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(yt){return it[yt]})}var st=/\/+/g;function dt(O,it){return typeof O=="object"&&O!==null&&O.key!=null?ot(""+O.key):it.toString(36)}function mt(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(F,F):(O.status="pending",O.then(function(it){O.status==="pending"&&(O.status="fulfilled",O.value=it)},function(it){O.status==="pending"&&(O.status="rejected",O.reason=it)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function B(O,it,yt,Y,ut){var Et=typeof O;(Et==="undefined"||Et==="boolean")&&(O=null);var xt=!1;if(O===null)xt=!0;else switch(Et){case"bigint":case"string":case"number":xt=!0;break;case"object":switch(O.$$typeof){case r:case e:xt=!0;break;case v:return xt=O._init,B(xt(O._payload),it,yt,Y,ut)}}if(xt)return ut=ut(O),xt=Y===""?"."+dt(O,0):Y,Q(ut)?(yt="",xt!=null&&(yt=xt.replace(st,"$&/")+"/"),B(ut,it,yt,"",function(ne){return ne})):ut!=null&&(H(ut)&&(ut=w(ut,yt+(ut.key==null||O&&O.key===ut.key?"":(""+ut.key).replace(st,"$&/")+"/")+xt)),it.push(ut)),1;xt=0;var Ht=Y===""?".":Y+":";if(Q(O))for(var Ft=0;Ft<O.length;Ft++)Y=O[Ft],Et=Ht+dt(Y,Ft),xt+=B(Y,it,yt,Et,ut);else if(Ft=M(O),typeof Ft=="function")for(O=Ft.call(O),Ft=0;!(Y=O.next()).done;)Y=Y.value,Et=Ht+dt(Y,Ft++),xt+=B(Y,it,yt,Et,ut);else if(Et==="object"){if(typeof O.then=="function")return B(mt(O),it,yt,Y,ut);throw it=String(O),Error("Objects are not valid as a React child (found: "+(it==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":it)+"). If you meant to render a collection of children, use an array instead.")}return xt}function K(O,it,yt){if(O==null)return O;var Y=[],ut=0;return B(O,Y,"","",function(Et){return it.call(yt,Et,ut++)}),Y}function Z(O){if(O._status===-1){var it=O._result;it=it(),it.then(function(yt){(O._status===0||O._status===-1)&&(O._status=1,O._result=yt)},function(yt){(O._status===0||O._status===-1)&&(O._status=2,O._result=yt)}),O._status===-1&&(O._status=0,O._result=it)}if(O._status===1)return O._result.default;throw O._result}var St=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var it=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(it))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)},bt={map:K,forEach:function(O,it,yt){K(O,function(){it.apply(this,arguments)},yt)},count:function(O){var it=0;return K(O,function(){it++}),it},toArray:function(O){return K(O,function(it){return it})||[]},only:function(O){if(!H(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return ee.Activity=x,ee.Children=bt,ee.Component=g,ee.Fragment=i,ee.Profiler=l,ee.PureComponent=N,ee.StrictMode=s,ee.Suspense=m,ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,ee.__COMPILER_RUNTIME={__proto__:null,c:function(O){return z.H.useMemoCache(O)}},ee.cache=function(O){return function(){return O.apply(null,arguments)}},ee.cacheSignal=function(){return null},ee.cloneElement=function(O,it,yt){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var Y=A({},O.props),ut=O.key;if(it!=null)for(Et in it.key!==void 0&&(ut=""+it.key),it)!V.call(it,Et)||Et==="key"||Et==="__self"||Et==="__source"||Et==="ref"&&it.ref===void 0||(Y[Et]=it[Et]);var Et=arguments.length-2;if(Et===1)Y.children=yt;else if(1<Et){for(var xt=Array(Et),Ht=0;Ht<Et;Ht++)xt[Ht]=arguments[Ht+2];Y.children=xt}return U(O.type,ut,Y)},ee.createContext=function(O){return O={$$typeof:d,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:u,_context:O},O},ee.createElement=function(O,it,yt){var Y,ut={},Et=null;if(it!=null)for(Y in it.key!==void 0&&(Et=""+it.key),it)V.call(it,Y)&&Y!=="key"&&Y!=="__self"&&Y!=="__source"&&(ut[Y]=it[Y]);var xt=arguments.length-2;if(xt===1)ut.children=yt;else if(1<xt){for(var Ht=Array(xt),Ft=0;Ft<xt;Ft++)Ht[Ft]=arguments[Ft+2];ut.children=Ht}if(O&&O.defaultProps)for(Y in xt=O.defaultProps,xt)ut[Y]===void 0&&(ut[Y]=xt[Y]);return U(O,Et,ut)},ee.createRef=function(){return{current:null}},ee.forwardRef=function(O){return{$$typeof:h,render:O}},ee.isValidElement=H,ee.lazy=function(O){return{$$typeof:v,_payload:{_status:-1,_result:O},_init:Z}},ee.memo=function(O,it){return{$$typeof:p,type:O,compare:it===void 0?null:it}},ee.startTransition=function(O){var it=z.T,yt={};z.T=yt;try{var Y=O(),ut=z.S;ut!==null&&ut(yt,Y),typeof Y=="object"&&Y!==null&&typeof Y.then=="function"&&Y.then(F,St)}catch(Et){St(Et)}finally{it!==null&&yt.types!==null&&(it.types=yt.types),z.T=it}},ee.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},ee.use=function(O){return z.H.use(O)},ee.useActionState=function(O,it,yt){return z.H.useActionState(O,it,yt)},ee.useCallback=function(O,it){return z.H.useCallback(O,it)},ee.useContext=function(O){return z.H.useContext(O)},ee.useDebugValue=function(){},ee.useDeferredValue=function(O,it){return z.H.useDeferredValue(O,it)},ee.useEffect=function(O,it){return z.H.useEffect(O,it)},ee.useEffectEvent=function(O){return z.H.useEffectEvent(O)},ee.useId=function(){return z.H.useId()},ee.useImperativeHandle=function(O,it,yt){return z.H.useImperativeHandle(O,it,yt)},ee.useInsertionEffect=function(O,it){return z.H.useInsertionEffect(O,it)},ee.useLayoutEffect=function(O,it){return z.H.useLayoutEffect(O,it)},ee.useMemo=function(O,it){return z.H.useMemo(O,it)},ee.useOptimistic=function(O,it){return z.H.useOptimistic(O,it)},ee.useReducer=function(O,it,yt){return z.H.useReducer(O,it,yt)},ee.useRef=function(O){return z.H.useRef(O)},ee.useState=function(O){return z.H.useState(O)},ee.useSyncExternalStore=function(O,it,yt){return z.H.useSyncExternalStore(O,it,yt)},ee.useTransition=function(){return z.H.useTransition()},ee.version="19.2.8",ee}var g0;function ph(){return g0||(g0=1,Xf.exports=by()),Xf.exports}var ys=ph();const Yl=Sy(ys);var jf={exports:{}},bo={},Wf={exports:{}},qf={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _0;function Ty(){return _0||(_0=1,(function(r){function e(B,K){var Z=B.length;B.push(K);t:for(;0<Z;){var St=Z-1>>>1,bt=B[St];if(0<l(bt,K))B[St]=K,B[Z]=bt,Z=St;else break t}}function i(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var K=B[0],Z=B.pop();if(Z!==K){B[0]=Z;t:for(var St=0,bt=B.length,O=bt>>>1;St<O;){var it=2*(St+1)-1,yt=B[it],Y=it+1,ut=B[Y];if(0>l(yt,Z))Y<bt&&0>l(ut,yt)?(B[St]=ut,B[Y]=Z,St=Y):(B[St]=yt,B[it]=Z,St=it);else if(Y<bt&&0>l(ut,Z))B[St]=ut,B[Y]=Z,St=Y;else break t}}return K}function l(B,K){var Z=B.sortIndex-K.sortIndex;return Z!==0?Z:B.id-K.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;r.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();r.unstable_now=function(){return d.now()-h}}var m=[],p=[],v=1,x=null,y=3,M=!1,b=!1,A=!1,S=!1,g=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(B){for(var K=i(p);K!==null;){if(K.callback===null)s(p);else if(K.startTime<=B)s(p),K.sortIndex=K.expirationTime,e(m,K);else break;K=i(p)}}function Q(B){if(A=!1,D(B),!b)if(i(m)!==null)b=!0,F||(F=!0,ot());else{var K=i(p);K!==null&&mt(Q,K.startTime-B)}}var F=!1,z=-1,V=5,U=-1;function w(){return S?!0:!(r.unstable_now()-U<V)}function H(){if(S=!1,F){var B=r.unstable_now();U=B;var K=!0;try{t:{b=!1,A&&(A=!1,P(z),z=-1),M=!0;var Z=y;try{e:{for(D(B),x=i(m);x!==null&&!(x.expirationTime>B&&w());){var St=x.callback;if(typeof St=="function"){x.callback=null,y=x.priorityLevel;var bt=St(x.expirationTime<=B);if(B=r.unstable_now(),typeof bt=="function"){x.callback=bt,D(B),K=!0;break e}x===i(m)&&s(m),D(B)}else s(m);x=i(m)}if(x!==null)K=!0;else{var O=i(p);O!==null&&mt(Q,O.startTime-B),K=!1}}break t}finally{x=null,y=Z,M=!1}K=void 0}}finally{K?ot():F=!1}}}var ot;if(typeof N=="function")ot=function(){N(H)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,dt=st.port2;st.port1.onmessage=H,ot=function(){dt.postMessage(null)}}else ot=function(){g(H,0)};function mt(B,K){z=g(function(){B(r.unstable_now())},K)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(B){B.callback=null},r.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<B?Math.floor(1e3/B):5},r.unstable_getCurrentPriorityLevel=function(){return y},r.unstable_next=function(B){switch(y){case 1:case 2:case 3:var K=3;break;default:K=y}var Z=y;y=K;try{return B()}finally{y=Z}},r.unstable_requestPaint=function(){S=!0},r.unstable_runWithPriority=function(B,K){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var Z=y;y=B;try{return K()}finally{y=Z}},r.unstable_scheduleCallback=function(B,K,Z){var St=r.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?St+Z:St):Z=St,B){case 1:var bt=-1;break;case 2:bt=250;break;case 5:bt=1073741823;break;case 4:bt=1e4;break;default:bt=5e3}return bt=Z+bt,B={id:v++,callback:K,priorityLevel:B,startTime:Z,expirationTime:bt,sortIndex:-1},Z>St?(B.sortIndex=Z,e(p,B),i(m)===null&&B===i(p)&&(A?(P(z),z=-1):A=!0,mt(Q,Z-St))):(B.sortIndex=bt,e(m,B),b||M||(b=!0,F||(F=!0,ot()))),B},r.unstable_shouldYield=w,r.unstable_wrapCallback=function(B){var K=y;return function(){var Z=y;y=K;try{return B.apply(this,arguments)}finally{y=Z}}}})(qf)),qf}var v0;function Ay(){return v0||(v0=1,Wf.exports=Ty()),Wf.exports}var Yf={exports:{}},bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x0;function Ry(){if(x0)return bn;x0=1;var r=ph();function e(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function u(m,p,v){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:x==null?null:""+x,children:m,containerInfo:p,implementation:v}}var d=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,bn.createPortal=function(m,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return u(m,p,null,v)},bn.flushSync=function(m){var p=d.T,v=s.p;try{if(d.T=null,s.p=2,m)return m()}finally{d.T=p,s.p=v,s.d.f()}},bn.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(m,p))},bn.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},bn.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var v=p.as,x=h(v,p.crossOrigin),y=typeof p.integrity=="string"?p.integrity:void 0,M=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?s.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:x,integrity:y,fetchPriority:M}):v==="script"&&s.d.X(m,{crossOrigin:x,integrity:y,fetchPriority:M,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},bn.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=h(p.as,p.crossOrigin);s.d.M(m,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&s.d.M(m)},bn.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,x=h(v,p.crossOrigin);s.d.L(m,v,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},bn.preloadModule=function(m,p){if(typeof m=="string")if(p){var v=h(p.as,p.crossOrigin);s.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else s.d.m(m)},bn.requestFormReset=function(m){s.d.r(m)},bn.unstable_batchedUpdates=function(m,p){return m(p)},bn.useFormState=function(m,p,v){return d.H.useFormState(m,p,v)},bn.useFormStatus=function(){return d.H.useHostTransitionStatus()},bn.version="19.2.8",bn}var y0;function Cy(){if(y0)return Yf.exports;y0=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Yf.exports=Ry(),Yf.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var S0;function wy(){if(S0)return bo;S0=1;var r=Ay(),e=ph(),i=Cy();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(u(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,o=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(o=c.return,o!==null){a=o;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return m(c),t;if(f===o)return m(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==o.return)a=c,o=f;else{for(var _=!1,E=c.child;E;){if(E===a){_=!0,a=c,o=f;break}if(E===o){_=!0,o=c,a=f;break}E=E.sibling}if(!_){for(E=f.child;E;){if(E===a){_=!0,a=f,o=c;break}if(E===o){_=!0,o=f,a=c;break}E=E.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}var x=Object.assign,y=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),P=Symbol.for("react.consumer"),N=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),z=Symbol.for("react.memo"),V=Symbol.for("react.lazy"),U=Symbol.for("react.activity"),w=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function ot(t){return t===null||typeof t!="object"?null:(t=H&&t[H]||t["@@iterator"],typeof t=="function"?t:null)}var st=Symbol.for("react.client.reference");function dt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===st?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case A:return"Fragment";case g:return"Profiler";case S:return"StrictMode";case Q:return"Suspense";case F:return"SuspenseList";case U:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case b:return"Portal";case N:return t.displayName||"Context";case P:return(t._context.displayName||"Context")+".Consumer";case D:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case z:return n=t.displayName||null,n!==null?n:dt(t.type)||"Memo";case V:n=t._payload,t=t._init;try{return dt(t(n))}catch{}}return null}var mt=Array.isArray,B=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z={pending:!1,data:null,method:null,action:null},St=[],bt=-1;function O(t){return{current:t}}function it(t){0>bt||(t.current=St[bt],St[bt]=null,bt--)}function yt(t,n){bt++,St[bt]=t.current,t.current=n}var Y=O(null),ut=O(null),Et=O(null),xt=O(null);function Ht(t,n){switch(yt(Et,n),yt(ut,t),yt(Y,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Bg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Bg(n),t=Pg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}it(Y),yt(Y,t)}function Ft(){it(Y),it(ut),it(Et)}function ne(t){t.memoizedState!==null&&yt(xt,t);var n=Y.current,a=Pg(n,t.type);n!==a&&(yt(ut,t),yt(Y,a))}function Le(t){ut.current===t&&(it(Y),it(ut)),xt.current===t&&(it(xt),xo._currentValue=Z)}var ue,Ve;function W(t){if(ue===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ue=n&&n[1]||"",Ve=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ue+t+Ve}var Sn=!1;function ce(t,n){if(!t||Sn)return"";Sn=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(lt){var tt=lt}Reflect.construct(t,[],_t)}else{try{_t.call()}catch(lt){tt=lt}t.call(_t.prototype)}}else{try{throw Error()}catch(lt){tt=lt}(_t=t())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(lt){if(lt&&tt&&typeof lt.stack=="string")return[lt.stack,tt.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),_=f[0],E=f[1];if(_&&E){var I=_.split(`
`),$=E.split(`
`);for(c=o=0;o<I.length&&!I[o].includes("DetermineComponentFrameRoot");)o++;for(;c<$.length&&!$[c].includes("DetermineComponentFrameRoot");)c++;if(o===I.length||c===$.length)for(o=I.length-1,c=$.length-1;1<=o&&0<=c&&I[o]!==$[c];)c--;for(;1<=o&&0<=c;o--,c--)if(I[o]!==$[c]){if(o!==1||c!==1)do if(o--,c--,0>c||I[o]!==$[c]){var ft=`
`+I[o].replace(" at new "," at ");return t.displayName&&ft.includes("<anonymous>")&&(ft=ft.replace("<anonymous>",t.displayName)),ft}while(1<=o&&0<=c);break}}}finally{Sn=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?W(a):""}function he(t,n){switch(t.tag){case 26:case 27:case 5:return W(t.type);case 16:return W("Lazy");case 13:return t.child!==n&&n!==null?W("Suspense Fallback"):W("Suspense");case 19:return W("SuspenseList");case 0:case 15:return ce(t.type,!1);case 11:return ce(t.type.render,!1);case 1:return ce(t.type,!0);case 31:return W("Activity");default:return""}}function Zt(t){try{var n="",a=null;do n+=he(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Ce=Object.prototype.hasOwnProperty,qt=r.unstable_scheduleCallback,L=r.unstable_cancelCallback,T=r.unstable_shouldYield,et=r.unstable_requestPaint,ht=r.unstable_now,Mt=r.unstable_getCurrentPriorityLevel,gt=r.unstable_ImmediatePriority,Xt=r.unstable_UserBlockingPriority,Ut=r.unstable_NormalPriority,zt=r.unstable_LowPriority,pe=r.unstable_IdlePriority,At=r.log,Bt=r.unstable_setDisableYieldValue,Yt=null,jt=null;function Ot(t){if(typeof At=="function"&&Bt(t),jt&&typeof jt.setStrictMode=="function")try{jt.setStrictMode(Yt,t)}catch{}}var Jt=Math.clz32?Math.clz32:k,ae=Math.log,Ne=Math.LN2;function k(t){return t>>>=0,t===0?32:31-(ae(t)/Ne|0)|0}var Rt=256,ct=262144,vt=4194304;function Ct(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Lt(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var c=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var E=o&134217727;return E!==0?(o=E&~f,o!==0?c=Ct(o):(_&=E,_!==0?c=Ct(_):a||(a=E&~t,a!==0&&(c=Ct(a))))):(E=o&~f,E!==0?c=Ct(E):_!==0?c=Ct(_):a||(a=o&~t,a!==0&&(c=Ct(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function $t(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ke(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function an(){var t=vt;return vt<<=1,(vt&62914560)===0&&(vt=4194304),t}function Se(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function dn(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ci(t,n,a,o,c,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,I=t.expirationTimes,$=t.hiddenUpdates;for(a=_&~a;0<a;){var ft=31-Jt(a),_t=1<<ft;E[ft]=0,I[ft]=-1;var tt=$[ft];if(tt!==null)for($[ft]=null,ft=0;ft<tt.length;ft++){var lt=tt[ft];lt!==null&&(lt.lane&=-536870913)}a&=~_t}o!==0&&Ur(t,o,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function Ur(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-Jt(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function Lr(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-Jt(a),c=1<<o;c&n|t[o]&n&&(t[o]|=n),a&=~c}}function Mi(t,n){var a=n&-n;return a=(a&42)!==0?1:Xa(a),(a&(t.suspendedLanes|n))!==0?0:a}function Xa(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function bs(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Nr(){var t=K.p;return t!==0?t:(t=window.event,t===void 0?32:r0(t.type))}function ja(t,n){var a=K.p;try{return K.p=t,n()}finally{K.p=a}}var ui=Math.random().toString(36).slice(2),We="__reactFiber$"+ui,hn="__reactProps$"+ui,Ui="__reactContainer$"+ui,Or="__reactEvents$"+ui,Bc="__reactListeners$"+ui,Pc="__reactHandles$"+ui,R="__reactResources$"+ui,X="__reactMarker$"+ui;function rt(t){delete t[We],delete t[hn],delete t[Or],delete t[Bc],delete t[Pc]}function at(t){var n=t[We];if(n)return n;for(var a=t.parentNode;a;){if(n=a[Ui]||a[We]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Xg(t);t!==null;){if(a=t[We])return a;t=Xg(t)}return n}t=a,a=t.parentNode}return null}function j(t){if(t=t[We]||t[Ui]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Tt(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function wt(t){var n=t[R];return n||(n=t[R]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Dt(t){t[X]=!0}var Gt=new Set,te={};function Qt(t,n){Pt(t,n),Pt(t+"Capture",n)}function Pt(t,n){for(te[t]=n,t=0;t<n.length;t++)Gt.add(n[t])}var ye=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),we={},Oe={};function Mn(t){return Ce.call(Oe,t)?!0:Ce.call(we,t)?!1:ye.test(t)?Oe[t]=!0:(we[t]=!0,!1)}function ve(t,n,a){if(Mn(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function Vt(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function sn(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+o)}}function ie(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function wn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function oa(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,f=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function pn(t){if(!t._valueTracker){var n=wn(t)?"checked":"value";t._valueTracker=oa(t,n,""+t[n])}}function la(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=wn(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}function Re(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Qn=/[\n"\\]/g;function cn(t){return t.replace(Qn,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function En(t,n,a,o,c,f,_,E){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ie(n)):t.value!==""+ie(n)&&(t.value=""+ie(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?Jn(t,_,ie(n)):a!=null?Jn(t,_,ie(a)):o!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ie(E):t.removeAttribute("name")}function fi(t,n,a,o,c,f,_,E){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){pn(t);return}a=a!=null?""+ie(a):"",n=n!=null?""+ie(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=E?t.checked:!!o,t.defaultChecked=!!o,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),pn(t)}function Jn(t,n,a){n==="number"&&Re(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Li(t,n,a,o){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&o&&(t[a].defaultSelected=!0)}else{for(a=""+ie(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,o&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Uh(t,n,a){if(n!=null&&(n=""+ie(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ie(a):""}function Lh(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(mt(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=ie(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),pn(t)}function Ts(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var gv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Nh(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||gv.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Oh(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="");for(var c in n)o=n[c],n.hasOwnProperty(c)&&a[c]!==o&&Nh(t,c,o)}else for(var f in n)n.hasOwnProperty(f)&&Nh(t,f,n[f])}function Ic(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _v=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),vv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Fo(t){return vv.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ni(){}var Fc=null;function Hc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var As=null,Rs=null;function zh(t){var n=j(t);if(n&&(t=n.stateNode)){var a=t[hn]||null;t:switch(t=n.stateNode,n.type){case"input":if(En(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+cn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var c=o[hn]||null;if(!c)throw Error(s(90));En(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&la(o)}break t;case"textarea":Uh(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Li(t,!!a.multiple,n,!1)}}}var Gc=!1;function Bh(t,n,a){if(Gc)return t(n,a);Gc=!0;try{var o=t(n);return o}finally{if(Gc=!1,(As!==null||Rs!==null)&&(Al(),As&&(n=As,t=Rs,Rs=As=null,zh(n),t)))for(n=0;n<t.length;n++)zh(t[n])}}function zr(t,n){var a=t.stateNode;if(a===null)return null;var o=a[hn]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Oi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vc=!1;if(Oi)try{var Br={};Object.defineProperty(Br,"passive",{get:function(){Vc=!0}}),window.addEventListener("test",Br,Br),window.removeEventListener("test",Br,Br)}catch{Vc=!1}var ca=null,kc=null,Ho=null;function Ph(){if(Ho)return Ho;var t,n=kc,a=n.length,o,c="value"in ca?ca.value:ca.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var _=a-t;for(o=1;o<=_&&n[a-o]===c[f-o];o++);return Ho=c.slice(t,1<o?1-o:void 0)}function Go(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Vo(){return!0}function Ih(){return!1}function Dn(t){function n(a,o,c,f,_){this._reactName=a,this._targetInst=c,this.type=o,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(f):f[E]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Vo:Ih,this.isPropagationStopped=Ih,this}return x(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Vo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Vo)},persist:function(){},isPersistent:Vo}),n}var Wa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ko=Dn(Wa),Pr=x({},Wa,{view:0,detail:0}),xv=Dn(Pr),Xc,jc,Ir,Xo=x({},Pr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ir&&(Ir&&t.type==="mousemove"?(Xc=t.screenX-Ir.screenX,jc=t.screenY-Ir.screenY):jc=Xc=0,Ir=t),Xc)},movementY:function(t){return"movementY"in t?t.movementY:jc}}),Fh=Dn(Xo),yv=x({},Xo,{dataTransfer:0}),Sv=Dn(yv),Mv=x({},Pr,{relatedTarget:0}),Wc=Dn(Mv),Ev=x({},Wa,{animationName:0,elapsedTime:0,pseudoElement:0}),bv=Dn(Ev),Tv=x({},Wa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Av=Dn(Tv),Rv=x({},Wa,{data:0}),Hh=Dn(Rv),Cv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Dv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Uv(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Dv[t])?!!n[t]:!1}function qc(){return Uv}var Lv=x({},Pr,{key:function(t){if(t.key){var n=Cv[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Go(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?wv[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qc,charCode:function(t){return t.type==="keypress"?Go(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Go(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Nv=Dn(Lv),Ov=x({},Xo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gh=Dn(Ov),zv=x({},Pr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qc}),Bv=Dn(zv),Pv=x({},Wa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Iv=Dn(Pv),Fv=x({},Xo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Hv=Dn(Fv),Gv=x({},Wa,{newState:0,oldState:0}),Vv=Dn(Gv),kv=[9,13,27,32],Yc=Oi&&"CompositionEvent"in window,Fr=null;Oi&&"documentMode"in document&&(Fr=document.documentMode);var Xv=Oi&&"TextEvent"in window&&!Fr,Vh=Oi&&(!Yc||Fr&&8<Fr&&11>=Fr),kh=" ",Xh=!1;function jh(t,n){switch(t){case"keyup":return kv.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wh(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Cs=!1;function jv(t,n){switch(t){case"compositionend":return Wh(n);case"keypress":return n.which!==32?null:(Xh=!0,kh);case"textInput":return t=n.data,t===kh&&Xh?null:t;default:return null}}function Wv(t,n){if(Cs)return t==="compositionend"||!Yc&&jh(t,n)?(t=Ph(),Ho=kc=ca=null,Cs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Vh&&n.locale!=="ko"?null:n.data;default:return null}}var qv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qh(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!qv[t.type]:n==="textarea"}function Yh(t,n,a,o){As?Rs?Rs.push(o):Rs=[o]:As=o,n=Nl(n,"onChange"),0<n.length&&(a=new ko("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var Hr=null,Gr=null;function Yv(t){Dg(t,0)}function jo(t){var n=Tt(t);if(la(n))return t}function Zh(t,n){if(t==="change")return n}var Kh=!1;if(Oi){var Zc;if(Oi){var Kc="oninput"in document;if(!Kc){var Qh=document.createElement("div");Qh.setAttribute("oninput","return;"),Kc=typeof Qh.oninput=="function"}Zc=Kc}else Zc=!1;Kh=Zc&&(!document.documentMode||9<document.documentMode)}function Jh(){Hr&&(Hr.detachEvent("onpropertychange",$h),Gr=Hr=null)}function $h(t){if(t.propertyName==="value"&&jo(Gr)){var n=[];Yh(n,Gr,t,Hc(t)),Bh(Yv,n)}}function Zv(t,n,a){t==="focusin"?(Jh(),Hr=n,Gr=a,Hr.attachEvent("onpropertychange",$h)):t==="focusout"&&Jh()}function Kv(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return jo(Gr)}function Qv(t,n){if(t==="click")return jo(n)}function Jv(t,n){if(t==="input"||t==="change")return jo(n)}function $v(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Gn=typeof Object.is=="function"?Object.is:$v;function Vr(t,n){if(Gn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var c=a[o];if(!Ce.call(n,c)||!Gn(t[c],n[c]))return!1}return!0}function tp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ep(t,n){var a=tp(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=tp(a)}}function np(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?np(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function ip(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Re(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Re(t.document)}return n}function Qc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var tx=Oi&&"documentMode"in document&&11>=document.documentMode,ws=null,Jc=null,kr=null,$c=!1;function ap(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;$c||ws==null||ws!==Re(o)||(o=ws,"selectionStart"in o&&Qc(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),kr&&Vr(kr,o)||(kr=o,o=Nl(Jc,"onSelect"),0<o.length&&(n=new ko("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=ws)))}function qa(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Ds={animationend:qa("Animation","AnimationEnd"),animationiteration:qa("Animation","AnimationIteration"),animationstart:qa("Animation","AnimationStart"),transitionrun:qa("Transition","TransitionRun"),transitionstart:qa("Transition","TransitionStart"),transitioncancel:qa("Transition","TransitionCancel"),transitionend:qa("Transition","TransitionEnd")},tu={},sp={};Oi&&(sp=document.createElement("div").style,"AnimationEvent"in window||(delete Ds.animationend.animation,delete Ds.animationiteration.animation,delete Ds.animationstart.animation),"TransitionEvent"in window||delete Ds.transitionend.transition);function Ya(t){if(tu[t])return tu[t];if(!Ds[t])return t;var n=Ds[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in sp)return tu[t]=n[a];return t}var rp=Ya("animationend"),op=Ya("animationiteration"),lp=Ya("animationstart"),ex=Ya("transitionrun"),nx=Ya("transitionstart"),ix=Ya("transitioncancel"),cp=Ya("transitionend"),up=new Map,eu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");eu.push("scrollEnd");function di(t,n){up.set(t,n),Qt(n,[t])}var Wo=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},$n=[],Us=0,nu=0;function qo(){for(var t=Us,n=nu=Us=0;n<t;){var a=$n[n];$n[n++]=null;var o=$n[n];$n[n++]=null;var c=$n[n];$n[n++]=null;var f=$n[n];if($n[n++]=null,o!==null&&c!==null){var _=o.pending;_===null?c.next=c:(c.next=_.next,_.next=c),o.pending=c}f!==0&&fp(a,c,f)}}function Yo(t,n,a,o){$n[Us++]=t,$n[Us++]=n,$n[Us++]=a,$n[Us++]=o,nu|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function iu(t,n,a,o){return Yo(t,n,a,o),Zo(t)}function Za(t,n){return Yo(t,null,null,n),Zo(t)}function fp(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Jt(a),t=f.hiddenUpdates,o=t[c],o===null?t[c]=[n]:o.push(n),n.lane=a|536870912),f):null}function Zo(t){if(50<fo)throw fo=0,hf=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Ls={};function ax(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(t,n,a,o){return new ax(t,n,a,o)}function au(t){return t=t.prototype,!(!t||!t.isReactComponent)}function zi(t,n){var a=t.alternate;return a===null?(a=Vn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function dp(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Ko(t,n,a,o,c,f){var _=0;if(o=t,typeof t=="function")au(t)&&(_=1);else if(typeof t=="string")_=cy(t,a,Y.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case U:return t=Vn(31,a,n,c),t.elementType=U,t.lanes=f,t;case A:return Ka(a.children,c,f,n);case S:_=8,c|=24;break;case g:return t=Vn(12,a,n,c|2),t.elementType=g,t.lanes=f,t;case Q:return t=Vn(13,a,n,c),t.elementType=Q,t.lanes=f,t;case F:return t=Vn(19,a,n,c),t.elementType=F,t.lanes=f,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case N:_=10;break t;case P:_=9;break t;case D:_=11;break t;case z:_=14;break t;case V:_=16,o=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),o=null}return n=Vn(_,a,n,c),n.elementType=t,n.type=o,n.lanes=f,n}function Ka(t,n,a,o){return t=Vn(7,t,o,n),t.lanes=a,t}function su(t,n,a){return t=Vn(6,t,null,n),t.lanes=a,t}function hp(t){var n=Vn(18,null,null,0);return n.stateNode=t,n}function ru(t,n,a){return n=Vn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var pp=new WeakMap;function ti(t,n){if(typeof t=="object"&&t!==null){var a=pp.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Zt(n)},pp.set(t,n),n)}return{value:t,source:n,stack:Zt(n)}}var Ns=[],Os=0,Qo=null,Xr=0,ei=[],ni=0,ua=null,Ei=1,bi="";function Bi(t,n){Ns[Os++]=Xr,Ns[Os++]=Qo,Qo=t,Xr=n}function mp(t,n,a){ei[ni++]=Ei,ei[ni++]=bi,ei[ni++]=ua,ua=t;var o=Ei;t=bi;var c=32-Jt(o)-1;o&=~(1<<c),a+=1;var f=32-Jt(n)+c;if(30<f){var _=c-c%5;f=(o&(1<<_)-1).toString(32),o>>=_,c-=_,Ei=1<<32-Jt(n)+c|a<<c|o,bi=f+t}else Ei=1<<f|a<<c|o,bi=t}function ou(t){t.return!==null&&(Bi(t,1),mp(t,1,0))}function lu(t){for(;t===Qo;)Qo=Ns[--Os],Ns[Os]=null,Xr=Ns[--Os],Ns[Os]=null;for(;t===ua;)ua=ei[--ni],ei[ni]=null,bi=ei[--ni],ei[ni]=null,Ei=ei[--ni],ei[ni]=null}function gp(t,n){ei[ni++]=Ei,ei[ni++]=bi,ei[ni++]=ua,Ei=n.id,bi=n.overflow,ua=t}var mn=null,He=null,xe=!1,fa=null,ii=!1,cu=Error(s(519));function da(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw jr(ti(n,t)),cu}function _p(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[We]=t,n[hn]=o,a){case"dialog":de("cancel",n),de("close",n);break;case"iframe":case"object":case"embed":de("load",n);break;case"video":case"audio":for(a=0;a<po.length;a++)de(po[a],n);break;case"source":de("error",n);break;case"img":case"image":case"link":de("error",n),de("load",n);break;case"details":de("toggle",n);break;case"input":de("invalid",n),fi(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":de("invalid",n);break;case"textarea":de("invalid",n),Lh(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||Og(n.textContent,a)?(o.popover!=null&&(de("beforetoggle",n),de("toggle",n)),o.onScroll!=null&&de("scroll",n),o.onScrollEnd!=null&&de("scrollend",n),o.onClick!=null&&(n.onclick=Ni),n=!0):n=!1,n||da(t,!0)}function vp(t){for(mn=t.return;mn;)switch(mn.tag){case 5:case 31:case 13:ii=!1;return;case 27:case 3:ii=!0;return;default:mn=mn.return}}function zs(t){if(t!==mn)return!1;if(!xe)return vp(t),xe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Cf(t.type,t.memoizedProps)),a=!a),a&&He&&da(t),vp(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));He=kg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));He=kg(t)}else n===27?(n=He,Aa(t.type)?(t=Nf,Nf=null,He=t):He=n):He=mn?si(t.stateNode.nextSibling):null;return!0}function Qa(){He=mn=null,xe=!1}function uu(){var t=fa;return t!==null&&(On===null?On=t:On.push.apply(On,t),fa=null),t}function jr(t){fa===null?fa=[t]:fa.push(t)}var fu=O(null),Ja=null,Pi=null;function ha(t,n,a){yt(fu,n._currentValue),n._currentValue=a}function Ii(t){t._currentValue=fu.current,it(fu)}function du(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function hu(t,n,a,o){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var _=c.child;f=f.firstContext;t:for(;f!==null;){var E=f;f=c;for(var I=0;I<n.length;I++)if(E.context===n[I]){f.lanes|=a,E=f.alternate,E!==null&&(E.lanes|=a),du(f.return,a,t),o||(_=null);break t}f=E.next}}else if(c.tag===18){if(_=c.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),du(_,a,t),_=null}else _=c.child;if(_!==null)_.return=c;else for(_=c;_!==null;){if(_===t){_=null;break}if(c=_.sibling,c!==null){c.return=_.return,_=c;break}_=_.return}c=_}}function Bs(t,n,a,o){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var _=c.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var E=c.type;Gn(c.pendingProps.value,_.value)||(t!==null?t.push(E):t=[E])}}else if(c===xt.current){if(_=c.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(xo):t=[xo])}c=c.return}t!==null&&hu(n,t,a,o),n.flags|=262144}function Jo(t){for(t=t.firstContext;t!==null;){if(!Gn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function $a(t){Ja=t,Pi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function gn(t){return xp(Ja,t)}function $o(t,n){return Ja===null&&$a(t),xp(t,n)}function xp(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Pi===null){if(t===null)throw Error(s(308));Pi=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Pi=Pi.next=n;return a}var sx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},rx=r.unstable_scheduleCallback,ox=r.unstable_NormalPriority,Je={$$typeof:N,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pu(){return{controller:new sx,data:new Map,refCount:0}}function Wr(t){t.refCount--,t.refCount===0&&rx(ox,function(){t.controller.abort()})}var qr=null,mu=0,Ps=0,Is=null;function lx(t,n){if(qr===null){var a=qr=[];mu=0,Ps=xf(),Is={status:"pending",value:void 0,then:function(o){a.push(o)}}}return mu++,n.then(yp,yp),n}function yp(){if(--mu===0&&qr!==null){Is!==null&&(Is.status="fulfilled");var t=qr;qr=null,Ps=0,Is=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function cx(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),o}var Sp=B.S;B.S=function(t,n){ag=ht(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&lx(t,n),Sp!==null&&Sp(t,n)};var ts=O(null);function gu(){var t=ts.current;return t!==null?t:Fe.pooledCache}function tl(t,n){n===null?yt(ts,ts.current):yt(ts,n.pool)}function Mp(){var t=gu();return t===null?null:{parent:Je._currentValue,pool:t}}var Fs=Error(s(460)),_u=Error(s(474)),el=Error(s(542)),nl={then:function(){}};function Ep(t){return t=t.status,t==="fulfilled"||t==="rejected"}function bp(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ni,Ni),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ap(t),t;default:if(typeof n.status=="string")n.then(Ni,Ni);else{if(t=Fe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ap(t),t}throw ns=n,Fs}}function es(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ns=a,Fs):a}}var ns=null;function Tp(){if(ns===null)throw Error(s(459));var t=ns;return ns=null,t}function Ap(t){if(t===Fs||t===el)throw Error(s(483))}var Hs=null,Yr=0;function il(t){var n=Yr;return Yr+=1,Hs===null&&(Hs=[]),bp(Hs,t,n)}function Zr(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function al(t,n){throw n.$$typeof===y?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Rp(t){function n(q,G){if(t){var J=q.deletions;J===null?(q.deletions=[G],q.flags|=16):J.push(G)}}function a(q,G){if(!t)return null;for(;G!==null;)n(q,G),G=G.sibling;return null}function o(q){for(var G=new Map;q!==null;)q.key!==null?G.set(q.key,q):G.set(q.index,q),q=q.sibling;return G}function c(q,G){return q=zi(q,G),q.index=0,q.sibling=null,q}function f(q,G,J){return q.index=J,t?(J=q.alternate,J!==null?(J=J.index,J<G?(q.flags|=67108866,G):J):(q.flags|=67108866,G)):(q.flags|=1048576,G)}function _(q){return t&&q.alternate===null&&(q.flags|=67108866),q}function E(q,G,J,pt){return G===null||G.tag!==6?(G=su(J,q.mode,pt),G.return=q,G):(G=c(G,J),G.return=q,G)}function I(q,G,J,pt){var Wt=J.type;return Wt===A?ft(q,G,J.props.children,pt,J.key):G!==null&&(G.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===V&&es(Wt)===G.type)?(G=c(G,J.props),Zr(G,J),G.return=q,G):(G=Ko(J.type,J.key,J.props,null,q.mode,pt),Zr(G,J),G.return=q,G)}function $(q,G,J,pt){return G===null||G.tag!==4||G.stateNode.containerInfo!==J.containerInfo||G.stateNode.implementation!==J.implementation?(G=ru(J,q.mode,pt),G.return=q,G):(G=c(G,J.children||[]),G.return=q,G)}function ft(q,G,J,pt,Wt){return G===null||G.tag!==7?(G=Ka(J,q.mode,pt,Wt),G.return=q,G):(G=c(G,J),G.return=q,G)}function _t(q,G,J){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=su(""+G,q.mode,J),G.return=q,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case M:return J=Ko(G.type,G.key,G.props,null,q.mode,J),Zr(J,G),J.return=q,J;case b:return G=ru(G,q.mode,J),G.return=q,G;case V:return G=es(G),_t(q,G,J)}if(mt(G)||ot(G))return G=Ka(G,q.mode,J,null),G.return=q,G;if(typeof G.then=="function")return _t(q,il(G),J);if(G.$$typeof===N)return _t(q,$o(q,G),J);al(q,G)}return null}function tt(q,G,J,pt){var Wt=G!==null?G.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Wt!==null?null:E(q,G,""+J,pt);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case M:return J.key===Wt?I(q,G,J,pt):null;case b:return J.key===Wt?$(q,G,J,pt):null;case V:return J=es(J),tt(q,G,J,pt)}if(mt(J)||ot(J))return Wt!==null?null:ft(q,G,J,pt,null);if(typeof J.then=="function")return tt(q,G,il(J),pt);if(J.$$typeof===N)return tt(q,G,$o(q,J),pt);al(q,J)}return null}function lt(q,G,J,pt,Wt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return q=q.get(J)||null,E(G,q,""+pt,Wt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case M:return q=q.get(pt.key===null?J:pt.key)||null,I(G,q,pt,Wt);case b:return q=q.get(pt.key===null?J:pt.key)||null,$(G,q,pt,Wt);case V:return pt=es(pt),lt(q,G,J,pt,Wt)}if(mt(pt)||ot(pt))return q=q.get(J)||null,ft(G,q,pt,Wt,null);if(typeof pt.then=="function")return lt(q,G,J,il(pt),Wt);if(pt.$$typeof===N)return lt(q,G,J,$o(G,pt),Wt);al(G,pt)}return null}function It(q,G,J,pt){for(var Wt=null,Ee=null,kt=G,re=G=0,ge=null;kt!==null&&re<J.length;re++){kt.index>re?(ge=kt,kt=null):ge=kt.sibling;var be=tt(q,kt,J[re],pt);if(be===null){kt===null&&(kt=ge);break}t&&kt&&be.alternate===null&&n(q,kt),G=f(be,G,re),Ee===null?Wt=be:Ee.sibling=be,Ee=be,kt=ge}if(re===J.length)return a(q,kt),xe&&Bi(q,re),Wt;if(kt===null){for(;re<J.length;re++)kt=_t(q,J[re],pt),kt!==null&&(G=f(kt,G,re),Ee===null?Wt=kt:Ee.sibling=kt,Ee=kt);return xe&&Bi(q,re),Wt}for(kt=o(kt);re<J.length;re++)ge=lt(kt,q,re,J[re],pt),ge!==null&&(t&&ge.alternate!==null&&kt.delete(ge.key===null?re:ge.key),G=f(ge,G,re),Ee===null?Wt=ge:Ee.sibling=ge,Ee=ge);return t&&kt.forEach(function(Ua){return n(q,Ua)}),xe&&Bi(q,re),Wt}function Kt(q,G,J,pt){if(J==null)throw Error(s(151));for(var Wt=null,Ee=null,kt=G,re=G=0,ge=null,be=J.next();kt!==null&&!be.done;re++,be=J.next()){kt.index>re?(ge=kt,kt=null):ge=kt.sibling;var Ua=tt(q,kt,be.value,pt);if(Ua===null){kt===null&&(kt=ge);break}t&&kt&&Ua.alternate===null&&n(q,kt),G=f(Ua,G,re),Ee===null?Wt=Ua:Ee.sibling=Ua,Ee=Ua,kt=ge}if(be.done)return a(q,kt),xe&&Bi(q,re),Wt;if(kt===null){for(;!be.done;re++,be=J.next())be=_t(q,be.value,pt),be!==null&&(G=f(be,G,re),Ee===null?Wt=be:Ee.sibling=be,Ee=be);return xe&&Bi(q,re),Wt}for(kt=o(kt);!be.done;re++,be=J.next())be=lt(kt,q,re,be.value,pt),be!==null&&(t&&be.alternate!==null&&kt.delete(be.key===null?re:be.key),G=f(be,G,re),Ee===null?Wt=be:Ee.sibling=be,Ee=be);return t&&kt.forEach(function(yy){return n(q,yy)}),xe&&Bi(q,re),Wt}function Pe(q,G,J,pt){if(typeof J=="object"&&J!==null&&J.type===A&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case M:t:{for(var Wt=J.key;G!==null;){if(G.key===Wt){if(Wt=J.type,Wt===A){if(G.tag===7){a(q,G.sibling),pt=c(G,J.props.children),pt.return=q,q=pt;break t}}else if(G.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===V&&es(Wt)===G.type){a(q,G.sibling),pt=c(G,J.props),Zr(pt,J),pt.return=q,q=pt;break t}a(q,G);break}else n(q,G);G=G.sibling}J.type===A?(pt=Ka(J.props.children,q.mode,pt,J.key),pt.return=q,q=pt):(pt=Ko(J.type,J.key,J.props,null,q.mode,pt),Zr(pt,J),pt.return=q,q=pt)}return _(q);case b:t:{for(Wt=J.key;G!==null;){if(G.key===Wt)if(G.tag===4&&G.stateNode.containerInfo===J.containerInfo&&G.stateNode.implementation===J.implementation){a(q,G.sibling),pt=c(G,J.children||[]),pt.return=q,q=pt;break t}else{a(q,G);break}else n(q,G);G=G.sibling}pt=ru(J,q.mode,pt),pt.return=q,q=pt}return _(q);case V:return J=es(J),Pe(q,G,J,pt)}if(mt(J))return It(q,G,J,pt);if(ot(J)){if(Wt=ot(J),typeof Wt!="function")throw Error(s(150));return J=Wt.call(J),Kt(q,G,J,pt)}if(typeof J.then=="function")return Pe(q,G,il(J),pt);if(J.$$typeof===N)return Pe(q,G,$o(q,J),pt);al(q,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,G!==null&&G.tag===6?(a(q,G.sibling),pt=c(G,J),pt.return=q,q=pt):(a(q,G),pt=su(J,q.mode,pt),pt.return=q,q=pt),_(q)):a(q,G)}return function(q,G,J,pt){try{Yr=0;var Wt=Pe(q,G,J,pt);return Hs=null,Wt}catch(kt){if(kt===Fs||kt===el)throw kt;var Ee=Vn(29,kt,null,q.mode);return Ee.lanes=pt,Ee.return=q,Ee}finally{}}}var is=Rp(!0),Cp=Rp(!1),pa=!1;function vu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function xu(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ma(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ga(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Te&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=Zo(t),fp(t,null,a),n}return Yo(t,o,n,a),Zo(t)}function Kr(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Lr(t,a)}}function yu(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Su=!1;function Qr(){if(Su){var t=Is;if(t!==null)throw t}}function Jr(t,n,a,o){Su=!1;var c=t.updateQueue;pa=!1;var f=c.firstBaseUpdate,_=c.lastBaseUpdate,E=c.shared.pending;if(E!==null){c.shared.pending=null;var I=E,$=I.next;I.next=null,_===null?f=$:_.next=$,_=I;var ft=t.alternate;ft!==null&&(ft=ft.updateQueue,E=ft.lastBaseUpdate,E!==_&&(E===null?ft.firstBaseUpdate=$:E.next=$,ft.lastBaseUpdate=I))}if(f!==null){var _t=c.baseState;_=0,ft=$=I=null,E=f;do{var tt=E.lane&-536870913,lt=tt!==E.lane;if(lt?(me&tt)===tt:(o&tt)===tt){tt!==0&&tt===Ps&&(Su=!0),ft!==null&&(ft=ft.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var It=t,Kt=E;tt=n;var Pe=a;switch(Kt.tag){case 1:if(It=Kt.payload,typeof It=="function"){_t=It.call(Pe,_t,tt);break t}_t=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=Kt.payload,tt=typeof It=="function"?It.call(Pe,_t,tt):It,tt==null)break t;_t=x({},_t,tt);break t;case 2:pa=!0}}tt=E.callback,tt!==null&&(t.flags|=64,lt&&(t.flags|=8192),lt=c.callbacks,lt===null?c.callbacks=[tt]:lt.push(tt))}else lt={lane:tt,tag:E.tag,payload:E.payload,callback:E.callback,next:null},ft===null?($=ft=lt,I=_t):ft=ft.next=lt,_|=tt;if(E=E.next,E===null){if(E=c.shared.pending,E===null)break;lt=E,E=lt.next,lt.next=null,c.lastBaseUpdate=lt,c.shared.pending=null}}while(!0);ft===null&&(I=_t),c.baseState=I,c.firstBaseUpdate=$,c.lastBaseUpdate=ft,f===null&&(c.shared.lanes=0),Sa|=_,t.lanes=_,t.memoizedState=_t}}function wp(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Dp(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)wp(a[t],n)}var Gs=O(null),sl=O(0);function Up(t,n){t=qi,yt(sl,t),yt(Gs,n),qi=t|n.baseLanes}function Mu(){yt(sl,qi),yt(Gs,Gs.current)}function Eu(){qi=sl.current,it(Gs),it(sl)}var kn=O(null),ai=null;function _a(t){var n=t.alternate;yt(Ke,Ke.current&1),yt(kn,t),ai===null&&(n===null||Gs.current!==null||n.memoizedState!==null)&&(ai=t)}function bu(t){yt(Ke,Ke.current),yt(kn,t),ai===null&&(ai=t)}function Lp(t){t.tag===22?(yt(Ke,Ke.current),yt(kn,t),ai===null&&(ai=t)):va()}function va(){yt(Ke,Ke.current),yt(kn,kn.current)}function Xn(t){it(kn),ai===t&&(ai=null),it(Ke)}var Ke=O(0);function rl(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Uf(a)||Lf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Fi=0,se=null,ze=null,$e=null,ol=!1,Vs=!1,as=!1,ll=0,$r=0,ks=null,ux=0;function qe(){throw Error(s(321))}function Tu(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Gn(t[a],n[a]))return!1;return!0}function Au(t,n,a,o,c,f){return Fi=f,se=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,B.H=t===null||t.memoizedState===null?mm:Gu,as=!1,f=a(o,c),as=!1,Vs&&(f=Op(n,a,o,c)),Np(t),f}function Np(t){B.H=no;var n=ze!==null&&ze.next!==null;if(Fi=0,$e=ze=se=null,ol=!1,$r=0,ks=null,n)throw Error(s(300));t===null||tn||(t=t.dependencies,t!==null&&Jo(t)&&(tn=!0))}function Op(t,n,a,o){se=t;var c=0;do{if(Vs&&(ks=null),$r=0,Vs=!1,25<=c)throw Error(s(301));if(c+=1,$e=ze=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}B.H=gm,f=n(a,o)}while(Vs);return f}function fx(){var t=B.H,n=t.useState()[0];return n=typeof n.then=="function"?to(n):n,t=t.useState()[0],(ze!==null?ze.memoizedState:null)!==t&&(se.flags|=1024),n}function Ru(){var t=ll!==0;return ll=0,t}function Cu(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function wu(t){if(ol){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}ol=!1}Fi=0,$e=ze=se=null,Vs=!1,$r=ll=0,ks=null}function Rn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return $e===null?se.memoizedState=$e=t:$e=$e.next=t,$e}function Qe(){if(ze===null){var t=se.alternate;t=t!==null?t.memoizedState:null}else t=ze.next;var n=$e===null?se.memoizedState:$e.next;if(n!==null)$e=n,ze=t;else{if(t===null)throw se.alternate===null?Error(s(467)):Error(s(310));ze=t,t={memoizedState:ze.memoizedState,baseState:ze.baseState,baseQueue:ze.baseQueue,queue:ze.queue,next:null},$e===null?se.memoizedState=$e=t:$e=$e.next=t}return $e}function cl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function to(t){var n=$r;return $r+=1,ks===null&&(ks=[]),t=bp(ks,t,n),n=se,($e===null?n.memoizedState:$e.next)===null&&(n=n.alternate,B.H=n===null||n.memoizedState===null?mm:Gu),t}function ul(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return to(t);if(t.$$typeof===N)return gn(t)}throw Error(s(438,String(t)))}function Du(t){var n=null,a=se.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=se.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=cl(),se.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=w;return n.index++,a}function Hi(t,n){return typeof n=="function"?n(t):n}function fl(t){var n=Qe();return Uu(n,ze,t)}function Uu(t,n,a){var o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var c=t.baseQueue,f=o.pending;if(f!==null){if(c!==null){var _=c.next;c.next=f.next,f.next=_}n.baseQueue=c=f,o.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var E=_=null,I=null,$=n,ft=!1;do{var _t=$.lane&-536870913;if(_t!==$.lane?(me&_t)===_t:(Fi&_t)===_t){var tt=$.revertLane;if(tt===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),_t===Ps&&(ft=!0);else if((Fi&tt)===tt){$=$.next,tt===Ps&&(ft=!0);continue}else _t={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},I===null?(E=I=_t,_=f):I=I.next=_t,se.lanes|=tt,Sa|=tt;_t=$.action,as&&a(f,_t),f=$.hasEagerState?$.eagerState:a(f,_t)}else tt={lane:_t,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},I===null?(E=I=tt,_=f):I=I.next=tt,se.lanes|=_t,Sa|=_t;$=$.next}while($!==null&&$!==n);if(I===null?_=f:I.next=E,!Gn(f,t.memoizedState)&&(tn=!0,ft&&(a=Is,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=I,o.lastRenderedState=f}return c===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function Lu(t){var n=Qe(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var o=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var _=c=c.next;do f=t(f,_.action),_=_.next;while(_!==c);Gn(f,n.memoizedState)||(tn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function zp(t,n,a){var o=se,c=Qe(),f=xe;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!Gn((ze||c).memoizedState,a);if(_&&(c.memoizedState=a,tn=!0),c=c.queue,zu(Ip.bind(null,o,c,t),[t]),c.getSnapshot!==n||_||$e!==null&&$e.memoizedState.tag&1){if(o.flags|=2048,Xs(9,{destroy:void 0},Pp.bind(null,o,c,a,n),null),Fe===null)throw Error(s(349));f||(Fi&127)!==0||Bp(o,n,a)}return a}function Bp(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=se.updateQueue,n===null?(n=cl(),se.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Pp(t,n,a,o){n.value=a,n.getSnapshot=o,Fp(n)&&Hp(t)}function Ip(t,n,a){return a(function(){Fp(n)&&Hp(t)})}function Fp(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Gn(t,a)}catch{return!0}}function Hp(t){var n=Za(t,2);n!==null&&zn(n,t,2)}function Nu(t){var n=Rn();if(typeof t=="function"){var a=t;if(t=a(),as){Ot(!0);try{a()}finally{Ot(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hi,lastRenderedState:t},n}function Gp(t,n,a,o){return t.baseState=a,Uu(t,ze,typeof o=="function"?o:Hi)}function dx(t,n,a,o,c){if(pl(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};B.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,Vp(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Vp(t,n){var a=n.action,o=n.payload,c=t.state;if(n.isTransition){var f=B.T,_={};B.T=_;try{var E=a(c,o),I=B.S;I!==null&&I(_,E),kp(t,n,E)}catch($){Ou(t,n,$)}finally{f!==null&&_.types!==null&&(f.types=_.types),B.T=f}}else try{f=a(c,o),kp(t,n,f)}catch($){Ou(t,n,$)}}function kp(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Xp(t,n,o)},function(o){return Ou(t,n,o)}):Xp(t,n,a)}function Xp(t,n,a){n.status="fulfilled",n.value=a,jp(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Vp(t,a)))}function Ou(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,jp(n),n=n.next;while(n!==o)}t.action=null}function jp(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Wp(t,n){return n}function qp(t,n){if(xe){var a=Fe.formState;if(a!==null){t:{var o=se;if(xe){if(He){e:{for(var c=He,f=ii;c.nodeType!==8;){if(!f){c=null;break e}if(c=si(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){He=si(c.nextSibling),o=c.data==="F!";break t}}da(o)}o=!1}o&&(n=a[0])}}return a=Rn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wp,lastRenderedState:n},a.queue=o,a=dm.bind(null,se,o),o.dispatch=a,o=Nu(!1),f=Hu.bind(null,se,!1,o.queue),o=Rn(),c={state:n,dispatch:null,action:t,pending:null},o.queue=c,a=dx.bind(null,se,c,f,a),c.dispatch=a,o.memoizedState=t,[n,a,!1]}function Yp(t){var n=Qe();return Zp(n,ze,t)}function Zp(t,n,a){if(n=Uu(t,n,Wp)[0],t=fl(Hi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=to(n)}catch(_){throw _===Fs?el:_}else o=n;n=Qe();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(se.flags|=2048,Xs(9,{destroy:void 0},hx.bind(null,c,a),null)),[o,f,t]}function hx(t,n){t.action=n}function Kp(t){var n=Qe(),a=ze;if(a!==null)return Zp(n,a,t);Qe(),n=n.memoizedState,a=Qe();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function Xs(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=se.updateQueue,n===null&&(n=cl(),se.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function Qp(){return Qe().memoizedState}function dl(t,n,a,o){var c=Rn();se.flags|=t,c.memoizedState=Xs(1|n,{destroy:void 0},a,o===void 0?null:o)}function hl(t,n,a,o){var c=Qe();o=o===void 0?null:o;var f=c.memoizedState.inst;ze!==null&&o!==null&&Tu(o,ze.memoizedState.deps)?c.memoizedState=Xs(n,f,a,o):(se.flags|=t,c.memoizedState=Xs(1|n,f,a,o))}function Jp(t,n){dl(8390656,8,t,n)}function zu(t,n){hl(2048,8,t,n)}function px(t){se.flags|=4;var n=se.updateQueue;if(n===null)n=cl(),se.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function $p(t){var n=Qe().memoizedState;return px({ref:n,nextImpl:t}),function(){if((Te&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function tm(t,n){return hl(4,2,t,n)}function em(t,n){return hl(4,4,t,n)}function nm(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function im(t,n,a){a=a!=null?a.concat([t]):null,hl(4,4,nm.bind(null,n,t),a)}function Bu(){}function am(t,n){var a=Qe();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Tu(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function sm(t,n){var a=Qe();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Tu(n,o[1]))return o[0];if(o=t(),as){Ot(!0);try{t()}finally{Ot(!1)}}return a.memoizedState=[o,n],o}function Pu(t,n,a){return a===void 0||(Fi&1073741824)!==0&&(me&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=rg(),se.lanes|=t,Sa|=t,a)}function rm(t,n,a,o){return Gn(a,n)?a:Gs.current!==null?(t=Pu(t,a,o),Gn(t,n)||(tn=!0),t):(Fi&42)===0||(Fi&1073741824)!==0&&(me&261930)===0?(tn=!0,t.memoizedState=a):(t=rg(),se.lanes|=t,Sa|=t,n)}function om(t,n,a,o,c){var f=K.p;K.p=f!==0&&8>f?f:8;var _=B.T,E={};B.T=E,Hu(t,!1,n,a);try{var I=c(),$=B.S;if($!==null&&$(E,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var ft=cx(I,o);eo(t,n,ft,qn(t))}else eo(t,n,o,qn(t))}catch(_t){eo(t,n,{then:function(){},status:"rejected",reason:_t},qn())}finally{K.p=f,_!==null&&E.types!==null&&(_.types=E.types),B.T=_}}function mx(){}function Iu(t,n,a,o){if(t.tag!==5)throw Error(s(476));var c=lm(t).queue;om(t,c,n,Z,a===null?mx:function(){return cm(t),a(o)})}function lm(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Z,baseState:Z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hi,lastRenderedState:Z},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hi,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function cm(t){var n=lm(t);n.next===null&&(n=t.alternate.memoizedState),eo(t,n.next.queue,{},qn())}function Fu(){return gn(xo)}function um(){return Qe().memoizedState}function fm(){return Qe().memoizedState}function gx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=qn();t=ma(a);var o=ga(n,t,a);o!==null&&(zn(o,n,a),Kr(o,n,a)),n={cache:pu()},t.payload=n;return}n=n.return}}function _x(t,n,a){var o=qn();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},pl(t)?hm(n,a):(a=iu(t,n,a,o),a!==null&&(zn(a,t,o),pm(a,n,o)))}function dm(t,n,a){var o=qn();eo(t,n,a,o)}function eo(t,n,a,o){var c={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(pl(t))hm(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,E=f(_,a);if(c.hasEagerState=!0,c.eagerState=E,Gn(E,_))return Yo(t,n,c,0),Fe===null&&qo(),!1}catch{}finally{}if(a=iu(t,n,c,o),a!==null)return zn(a,t,o),pm(a,n,o),!0}return!1}function Hu(t,n,a,o){if(o={lane:2,revertLane:xf(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},pl(t)){if(n)throw Error(s(479))}else n=iu(t,a,o,2),n!==null&&zn(n,t,2)}function pl(t){var n=t.alternate;return t===se||n!==null&&n===se}function hm(t,n){Vs=ol=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function pm(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Lr(t,a)}}var no={readContext:gn,use:ul,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useLayoutEffect:qe,useInsertionEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useSyncExternalStore:qe,useId:qe,useHostTransitionStatus:qe,useFormState:qe,useActionState:qe,useOptimistic:qe,useMemoCache:qe,useCacheRefresh:qe};no.useEffectEvent=qe;var mm={readContext:gn,use:ul,useCallback:function(t,n){return Rn().memoizedState=[t,n===void 0?null:n],t},useContext:gn,useEffect:Jp,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,dl(4194308,4,nm.bind(null,n,t),a)},useLayoutEffect:function(t,n){return dl(4194308,4,t,n)},useInsertionEffect:function(t,n){dl(4,2,t,n)},useMemo:function(t,n){var a=Rn();n=n===void 0?null:n;var o=t();if(as){Ot(!0);try{t()}finally{Ot(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=Rn();if(a!==void 0){var c=a(n);if(as){Ot(!0);try{a(n)}finally{Ot(!1)}}}else c=n;return o.memoizedState=o.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},o.queue=t,t=t.dispatch=_x.bind(null,se,t),[o.memoizedState,t]},useRef:function(t){var n=Rn();return t={current:t},n.memoizedState=t},useState:function(t){t=Nu(t);var n=t.queue,a=dm.bind(null,se,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Bu,useDeferredValue:function(t,n){var a=Rn();return Pu(a,t,n)},useTransition:function(){var t=Nu(!1);return t=om.bind(null,se,t.queue,!0,!1),Rn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=se,c=Rn();if(xe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Fe===null)throw Error(s(349));(me&127)!==0||Bp(o,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,Jp(Ip.bind(null,o,f,t),[t]),o.flags|=2048,Xs(9,{destroy:void 0},Pp.bind(null,o,f,a,n),null),a},useId:function(){var t=Rn(),n=Fe.identifierPrefix;if(xe){var a=bi,o=Ei;a=(o&~(1<<32-Jt(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ll++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ux++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Fu,useFormState:qp,useActionState:qp,useOptimistic:function(t){var n=Rn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Hu.bind(null,se,!0,a),a.dispatch=n,[t,n]},useMemoCache:Du,useCacheRefresh:function(){return Rn().memoizedState=gx.bind(null,se)},useEffectEvent:function(t){var n=Rn(),a={impl:t};return n.memoizedState=a,function(){if((Te&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Gu={readContext:gn,use:ul,useCallback:am,useContext:gn,useEffect:zu,useImperativeHandle:im,useInsertionEffect:tm,useLayoutEffect:em,useMemo:sm,useReducer:fl,useRef:Qp,useState:function(){return fl(Hi)},useDebugValue:Bu,useDeferredValue:function(t,n){var a=Qe();return rm(a,ze.memoizedState,t,n)},useTransition:function(){var t=fl(Hi)[0],n=Qe().memoizedState;return[typeof t=="boolean"?t:to(t),n]},useSyncExternalStore:zp,useId:um,useHostTransitionStatus:Fu,useFormState:Yp,useActionState:Yp,useOptimistic:function(t,n){var a=Qe();return Gp(a,ze,t,n)},useMemoCache:Du,useCacheRefresh:fm};Gu.useEffectEvent=$p;var gm={readContext:gn,use:ul,useCallback:am,useContext:gn,useEffect:zu,useImperativeHandle:im,useInsertionEffect:tm,useLayoutEffect:em,useMemo:sm,useReducer:Lu,useRef:Qp,useState:function(){return Lu(Hi)},useDebugValue:Bu,useDeferredValue:function(t,n){var a=Qe();return ze===null?Pu(a,t,n):rm(a,ze.memoizedState,t,n)},useTransition:function(){var t=Lu(Hi)[0],n=Qe().memoizedState;return[typeof t=="boolean"?t:to(t),n]},useSyncExternalStore:zp,useId:um,useHostTransitionStatus:Fu,useFormState:Kp,useActionState:Kp,useOptimistic:function(t,n){var a=Qe();return ze!==null?Gp(a,ze,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Du,useCacheRefresh:fm};gm.useEffectEvent=$p;function Vu(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:x({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ku={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=qn(),c=ma(o);c.payload=n,a!=null&&(c.callback=a),n=ga(t,c,o),n!==null&&(zn(n,t,o),Kr(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=qn(),c=ma(o);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=ga(t,c,o),n!==null&&(zn(n,t,o),Kr(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=qn(),o=ma(a);o.tag=2,n!=null&&(o.callback=n),n=ga(t,o,a),n!==null&&(zn(n,t,a),Kr(n,t,a))}};function _m(t,n,a,o,c,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,f,_):n.prototype&&n.prototype.isPureReactComponent?!Vr(a,o)||!Vr(c,f):!0}function vm(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&ku.enqueueReplaceState(n,n.state,null)}function ss(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=x({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function xm(t){Wo(t)}function ym(t){console.error(t)}function Sm(t){Wo(t)}function ml(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Mm(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Xu(t,n,a){return a=ma(a),a.tag=3,a.payload={element:null},a.callback=function(){ml(t,n)},a}function Em(t){return t=ma(t),t.tag=3,t}function bm(t,n,a,o){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=o.value;t.payload=function(){return c(f)},t.callback=function(){Mm(n,a,o)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){Mm(n,a,o),typeof c!="function"&&(Ma===null?Ma=new Set([this]):Ma.add(this));var E=o.stack;this.componentDidCatch(o.value,{componentStack:E!==null?E:""})})}function vx(t,n,a,o,c){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Bs(n,a,c,!0),a=kn.current,a!==null){switch(a.tag){case 31:case 13:return ai===null?Rl():a.alternate===null&&Ye===0&&(Ye=3),a.flags&=-257,a.flags|=65536,a.lanes=c,o===nl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),gf(t,o,c)),!1;case 22:return a.flags|=65536,o===nl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),gf(t,o,c)),!1}throw Error(s(435,a.tag))}return gf(t,o,c),Rl(),!1}if(xe)return n=kn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==cu&&(t=Error(s(422),{cause:o}),jr(ti(t,a)))):(o!==cu&&(n=Error(s(423),{cause:o}),jr(ti(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,o=ti(o,a),c=Xu(t.stateNode,o,c),yu(t,c),Ye!==4&&(Ye=2)),!1;var f=Error(s(520),{cause:o});if(f=ti(f,a),uo===null?uo=[f]:uo.push(f),Ye!==4&&(Ye=2),n===null)return!0;o=ti(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=Xu(a.stateNode,o,t),yu(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ma===null||!Ma.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=Em(c),bm(c,t,a,o),yu(a,c),!1}a=a.return}while(a!==null);return!1}var ju=Error(s(461)),tn=!1;function _n(t,n,a,o){n.child=t===null?Cp(n,null,a,o):is(n,t.child,a,o)}function Tm(t,n,a,o,c){a=a.render;var f=n.ref;if("ref"in o){var _={};for(var E in o)E!=="ref"&&(_[E]=o[E])}else _=o;return $a(n),o=Au(t,n,a,_,f,c),E=Ru(),t!==null&&!tn?(Cu(t,n,c),Gi(t,n,c)):(xe&&E&&ou(n),n.flags|=1,_n(t,n,o,c),n.child)}function Am(t,n,a,o,c){if(t===null){var f=a.type;return typeof f=="function"&&!au(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Rm(t,n,f,o,c)):(t=Ko(a.type,null,o,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!$u(t,c)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:Vr,a(_,o)&&t.ref===n.ref)return Gi(t,n,c)}return n.flags|=1,t=zi(f,o),t.ref=n.ref,t.return=n,n.child=t}function Rm(t,n,a,o,c){if(t!==null){var f=t.memoizedProps;if(Vr(f,o)&&t.ref===n.ref)if(tn=!1,n.pendingProps=o=f,$u(t,c))(t.flags&131072)!==0&&(tn=!0);else return n.lanes=t.lanes,Gi(t,n,c)}return Wu(t,n,a,o,c)}function Cm(t,n,a,o){var c=o.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(o=n.child=t.child,c=0;o!==null;)c=c|o.lanes|o.childLanes,o=o.sibling;o=c&~f}else o=0,n.child=null;return wm(t,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&tl(n,f!==null?f.cachePool:null),f!==null?Up(n,f):Mu(),Lp(n);else return o=n.lanes=536870912,wm(t,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(tl(n,f.cachePool),Up(n,f),va(),n.memoizedState=null):(t!==null&&tl(n,null),Mu(),va());return _n(t,n,c,a),n.child}function io(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function wm(t,n,a,o,c){var f=gu();return f=f===null?null:{parent:Je._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&tl(n,null),Mu(),Lp(n),t!==null&&Bs(t,n,o,!0),n.childLanes=c,null}function gl(t,n){return n=vl({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Dm(t,n,a){return is(n,t.child,null,a),t=gl(n,n.pendingProps),t.flags|=2,Xn(n),n.memoizedState=null,t}function xx(t,n,a){var o=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(xe){if(o.mode==="hidden")return t=gl(n,o),n.lanes=536870912,io(null,t);if(bu(n),(t=He)?(t=Vg(t,ii),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ua!==null?{id:Ei,overflow:bi}:null,retryLane:536870912,hydrationErrors:null},a=hp(t),a.return=n,n.child=a,mn=n,He=null)):t=null,t===null)throw da(n);return n.lanes=536870912,null}return gl(n,o)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(bu(n),c)if(n.flags&256)n.flags&=-257,n=Dm(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(tn||Bs(t,n,a,!1),c=(a&t.childLanes)!==0,tn||c){if(o=Fe,o!==null&&(_=Mi(o,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Za(t,_),zn(o,t,_),ju;Rl(),n=Dm(t,n,a)}else t=f.treeContext,He=si(_.nextSibling),mn=n,xe=!0,fa=null,ii=!1,t!==null&&gp(n,t),n=gl(n,o),n.flags|=4096;return n}return t=zi(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function _l(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Wu(t,n,a,o,c){return $a(n),a=Au(t,n,a,o,void 0,c),o=Ru(),t!==null&&!tn?(Cu(t,n,c),Gi(t,n,c)):(xe&&o&&ou(n),n.flags|=1,_n(t,n,a,c),n.child)}function Um(t,n,a,o,c,f){return $a(n),n.updateQueue=null,a=Op(n,o,a,c),Np(t),o=Ru(),t!==null&&!tn?(Cu(t,n,f),Gi(t,n,f)):(xe&&o&&ou(n),n.flags|=1,_n(t,n,a,f),n.child)}function Lm(t,n,a,o,c){if($a(n),n.stateNode===null){var f=Ls,_=a.contextType;typeof _=="object"&&_!==null&&(f=gn(_)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=ku,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},vu(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?gn(_):Ls,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(Vu(n,a,_,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&ku.enqueueReplaceState(f,f.state,null),Jr(n,o,f,c),Qr(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){f=n.stateNode;var E=n.memoizedProps,I=ss(a,E);f.props=I;var $=f.context,ft=a.contextType;_=Ls,typeof ft=="object"&&ft!==null&&(_=gn(ft));var _t=a.getDerivedStateFromProps;ft=typeof _t=="function"||typeof f.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,ft||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(E||$!==_)&&vm(n,f,o,_),pa=!1;var tt=n.memoizedState;f.state=tt,Jr(n,o,f,c),Qr(),$=n.memoizedState,E||tt!==$||pa?(typeof _t=="function"&&(Vu(n,a,_t,o),$=n.memoizedState),(I=pa||_m(n,a,I,o,tt,$,_))?(ft||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=$),f.props=o,f.state=$,f.context=_,o=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,xu(t,n),_=n.memoizedProps,ft=ss(a,_),f.props=ft,_t=n.pendingProps,tt=f.context,$=a.contextType,I=Ls,typeof $=="object"&&$!==null&&(I=gn($)),E=a.getDerivedStateFromProps,($=typeof E=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==_t||tt!==I)&&vm(n,f,o,I),pa=!1,tt=n.memoizedState,f.state=tt,Jr(n,o,f,c),Qr();var lt=n.memoizedState;_!==_t||tt!==lt||pa||t!==null&&t.dependencies!==null&&Jo(t.dependencies)?(typeof E=="function"&&(Vu(n,a,E,o),lt=n.memoizedState),(ft=pa||_m(n,a,ft,o,tt,lt,I)||t!==null&&t.dependencies!==null&&Jo(t.dependencies))?($||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,lt,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,lt,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&tt===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&tt===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=lt),f.props=o,f.state=lt,f.context=I,o=ft):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&tt===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&tt===t.memoizedState||(n.flags|=1024),o=!1)}return f=o,_l(t,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&o?(n.child=is(n,t.child,null,c),n.child=is(n,null,a,c)):_n(t,n,a,c),n.memoizedState=f.state,t=n.child):t=Gi(t,n,c),t}function Nm(t,n,a,o){return Qa(),n.flags|=256,_n(t,n,a,o),n.child}var qu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Yu(t){return{baseLanes:t,cachePool:Mp()}}function Zu(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=Wn),t}function Om(t,n,a){var o=n.pendingProps,c=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(Ke.current&2)!==0),_&&(c=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(xe){if(c?_a(n):va(),(t=He)?(t=Vg(t,ii),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ua!==null?{id:Ei,overflow:bi}:null,retryLane:536870912,hydrationErrors:null},a=hp(t),a.return=n,n.child=a,mn=n,He=null)):t=null,t===null)throw da(n);return Lf(t)?n.lanes=32:n.lanes=536870912,null}var E=o.children;return o=o.fallback,c?(va(),c=n.mode,E=vl({mode:"hidden",children:E},c),o=Ka(o,c,a,null),E.return=n,o.return=n,E.sibling=o,n.child=E,o=n.child,o.memoizedState=Yu(a),o.childLanes=Zu(t,_,a),n.memoizedState=qu,io(null,o)):(_a(n),Ku(n,E))}var I=t.memoizedState;if(I!==null&&(E=I.dehydrated,E!==null)){if(f)n.flags&256?(_a(n),n.flags&=-257,n=Qu(t,n,a)):n.memoizedState!==null?(va(),n.child=t.child,n.flags|=128,n=null):(va(),E=o.fallback,c=n.mode,o=vl({mode:"visible",children:o.children},c),E=Ka(E,c,a,null),E.flags|=2,o.return=n,E.return=n,o.sibling=E,n.child=o,is(n,t.child,null,a),o=n.child,o.memoizedState=Yu(a),o.childLanes=Zu(t,_,a),n.memoizedState=qu,n=io(null,o));else if(_a(n),Lf(E)){if(_=E.nextSibling&&E.nextSibling.dataset,_)var $=_.dgst;_=$,o=Error(s(419)),o.stack="",o.digest=_,jr({value:o,source:null,stack:null}),n=Qu(t,n,a)}else if(tn||Bs(t,n,a,!1),_=(a&t.childLanes)!==0,tn||_){if(_=Fe,_!==null&&(o=Mi(_,a),o!==0&&o!==I.retryLane))throw I.retryLane=o,Za(t,o),zn(_,t,o),ju;Uf(E)||Rl(),n=Qu(t,n,a)}else Uf(E)?(n.flags|=192,n.child=t.child,n=null):(t=I.treeContext,He=si(E.nextSibling),mn=n,xe=!0,fa=null,ii=!1,t!==null&&gp(n,t),n=Ku(n,o.children),n.flags|=4096);return n}return c?(va(),E=o.fallback,c=n.mode,I=t.child,$=I.sibling,o=zi(I,{mode:"hidden",children:o.children}),o.subtreeFlags=I.subtreeFlags&65011712,$!==null?E=zi($,E):(E=Ka(E,c,a,null),E.flags|=2),E.return=n,o.return=n,o.sibling=E,n.child=o,io(null,o),o=n.child,E=t.child.memoizedState,E===null?E=Yu(a):(c=E.cachePool,c!==null?(I=Je._currentValue,c=c.parent!==I?{parent:I,pool:I}:c):c=Mp(),E={baseLanes:E.baseLanes|a,cachePool:c}),o.memoizedState=E,o.childLanes=Zu(t,_,a),n.memoizedState=qu,io(t.child,o)):(_a(n),a=t.child,t=a.sibling,a=zi(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function Ku(t,n){return n=vl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function vl(t,n){return t=Vn(22,t,null,n),t.lanes=0,t}function Qu(t,n,a){return is(n,t.child,null,a),t=Ku(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function zm(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),du(t.return,n,a)}function Ju(t,n,a,o,c,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:c,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=o,_.tail=a,_.tailMode=c,_.treeForkCount=f)}function Bm(t,n,a){var o=n.pendingProps,c=o.revealOrder,f=o.tail;o=o.children;var _=Ke.current,E=(_&2)!==0;if(E?(_=_&1|2,n.flags|=128):_&=1,yt(Ke,_),_n(t,n,o,a),o=xe?Xr:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&zm(t,a,n);else if(t.tag===19)zm(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"forwards":for(a=n.child,c=null;a!==null;)t=a.alternate,t!==null&&rl(t)===null&&(c=a),a=a.sibling;a=c,a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Ju(n,!1,c,a,f,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&rl(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Ju(n,!0,a,null,f,o);break;case"together":Ju(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function Gi(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Sa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Bs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=zi(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=zi(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function $u(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Jo(t)))}function yx(t,n,a){switch(n.tag){case 3:Ht(n,n.stateNode.containerInfo),ha(n,Je,t.memoizedState.cache),Qa();break;case 27:case 5:ne(n);break;case 4:Ht(n,n.stateNode.containerInfo);break;case 10:ha(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,bu(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(_a(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Om(t,n,a):(_a(n),t=Gi(t,n,a),t!==null?t.sibling:null);_a(n);break;case 19:var c=(t.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(Bs(t,n,a,!1),o=(a&n.childLanes)!==0),c){if(o)return Bm(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),yt(Ke,Ke.current),o)break;return null;case 22:return n.lanes=0,Cm(t,n,a,n.pendingProps);case 24:ha(n,Je,t.memoizedState.cache)}return Gi(t,n,a)}function Pm(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)tn=!0;else{if(!$u(t,a)&&(n.flags&128)===0)return tn=!1,yx(t,n,a);tn=(t.flags&131072)!==0}else tn=!1,xe&&(n.flags&1048576)!==0&&mp(n,Xr,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(t=es(n.elementType),n.type=t,typeof t=="function")au(t)?(o=ss(t,o),n.tag=1,n=Lm(null,n,t,o,a)):(n.tag=0,n=Wu(null,n,t,o,a));else{if(t!=null){var c=t.$$typeof;if(c===D){n.tag=11,n=Tm(null,n,t,o,a);break t}else if(c===z){n.tag=14,n=Am(null,n,t,o,a);break t}}throw n=dt(t)||t,Error(s(306,n,""))}}return n;case 0:return Wu(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,c=ss(o,n.pendingProps),Lm(t,n,o,c,a);case 3:t:{if(Ht(n,n.stateNode.containerInfo),t===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;c=f.element,xu(t,n),Jr(n,o,null,a);var _=n.memoizedState;if(o=_.cache,ha(n,Je,o),o!==f.cache&&hu(n,[Je],a,!0),Qr(),o=_.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Nm(t,n,o,a);break t}else if(o!==c){c=ti(Error(s(424)),n),jr(c),n=Nm(t,n,o,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(He=si(t.firstChild),mn=n,xe=!0,fa=null,ii=!0,a=Cp(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Qa(),o===c){n=Gi(t,n,a);break t}_n(t,n,o,a)}n=n.child}return n;case 26:return _l(t,n),t===null?(a=Yg(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(a=n.type,t=n.pendingProps,o=Ol(Et.current).createElement(a),o[We]=n,o[hn]=t,vn(o,a,t),Dt(o),n.stateNode=o):n.memoizedState=Yg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ne(n),t===null&&xe&&(o=n.stateNode=jg(n.type,n.pendingProps,Et.current),mn=n,ii=!0,c=He,Aa(n.type)?(Nf=c,He=si(o.firstChild)):He=c),_n(t,n,n.pendingProps.children,a),_l(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&xe&&((c=o=He)&&(o=Kx(o,n.type,n.pendingProps,ii),o!==null?(n.stateNode=o,mn=n,He=si(o.firstChild),ii=!1,c=!0):c=!1),c||da(n)),ne(n),c=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,o=f.children,Cf(c,f)?o=null:_!==null&&Cf(c,_)&&(n.flags|=32),n.memoizedState!==null&&(c=Au(t,n,fx,null,null,a),xo._currentValue=c),_l(t,n),_n(t,n,o,a),n.child;case 6:return t===null&&xe&&((t=a=He)&&(a=Qx(a,n.pendingProps,ii),a!==null?(n.stateNode=a,mn=n,He=null,t=!0):t=!1),t||da(n)),null;case 13:return Om(t,n,a);case 4:return Ht(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=is(n,null,o,a):_n(t,n,o,a),n.child;case 11:return Tm(t,n,n.type,n.pendingProps,a);case 7:return _n(t,n,n.pendingProps,a),n.child;case 8:return _n(t,n,n.pendingProps.children,a),n.child;case 12:return _n(t,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,ha(n,n.type,o.value),_n(t,n,o.children,a),n.child;case 9:return c=n.type._context,o=n.pendingProps.children,$a(n),c=gn(c),o=o(c),n.flags|=1,_n(t,n,o,a),n.child;case 14:return Am(t,n,n.type,n.pendingProps,a);case 15:return Rm(t,n,n.type,n.pendingProps,a);case 19:return Bm(t,n,a);case 31:return xx(t,n,a);case 22:return Cm(t,n,a,n.pendingProps);case 24:return $a(n),o=gn(Je),t===null?(c=gu(),c===null&&(c=Fe,f=pu(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:o,cache:c},vu(n),ha(n,Je,c)):((t.lanes&a)!==0&&(xu(t,n),Jr(n,null,null,a),Qr()),c=t.memoizedState,f=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),ha(n,Je,o)):(o=f.cache,ha(n,Je,o),o!==c.cache&&hu(n,[Je],a,!0))),_n(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Vi(t){t.flags|=4}function tf(t,n,a,o,c){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(ug())t.flags|=8192;else throw ns=nl,_u}else t.flags&=-16777217}function Im(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!$g(n))if(ug())t.flags|=8192;else throw ns=nl,_u}function xl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?an():536870912,t.lanes|=n,Ys|=n)}function ao(t,n){if(!xe)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null}}function Ge(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags&65011712,o|=c.flags&65011712,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function Sx(t,n,a){var o=n.pendingProps;switch(lu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ge(n),null;case 1:return Ge(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Ii(Je),Ft(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(zs(n)?Vi(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,uu())),Ge(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(Vi(n),f!==null?(Ge(n),Im(n,f)):(Ge(n),tf(n,c,null,o,a))):f?f!==t.memoizedState?(Vi(n),Ge(n),Im(n,f)):(Ge(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&Vi(n),Ge(n),tf(n,c,t,o,a)),null;case 27:if(Le(n),a=Et.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Vi(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return Ge(n),null}t=Y.current,zs(n)?_p(n):(t=jg(c,o,a),n.stateNode=t,Vi(n))}return Ge(n),null;case 5:if(Le(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&Vi(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return Ge(n),null}if(f=Y.current,zs(n))_p(n);else{var _=Ol(Et.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?_.createElement("select",{is:o.is}):_.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?_.createElement(c,{is:o.is}):_.createElement(c)}}f[We]=n,f[hn]=o;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(vn(f,c,o),c){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&Vi(n)}}return Ge(n),tf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&Vi(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(t=Et.current,zs(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,c=mn,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}t[We]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||Og(t.nodeValue,a)),t||da(n,!0)}else t=Ol(t).createTextNode(o),t[We]=n,n.stateNode=t}return Ge(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=zs(n),a!==null){if(t===null){if(!o)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[We]=n}else Qa(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ge(n),t=!1}else a=uu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Xn(n),n):(Xn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ge(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=zs(n),o!==null&&o.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[We]=n}else Qa(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ge(n),c=!1}else c=uu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(Xn(n),n):(Xn(n),null)}return Xn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==c&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),xl(n,n.updateQueue),Ge(n),null);case 4:return Ft(),t===null&&Ef(n.stateNode.containerInfo),Ge(n),null;case 10:return Ii(n.type),Ge(n),null;case 19:if(it(Ke),o=n.memoizedState,o===null)return Ge(n),null;if(c=(n.flags&128)!==0,f=o.rendering,f===null)if(c)ao(o,!1);else{if(Ye!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=rl(t),f!==null){for(n.flags|=128,ao(o,!1),t=f.updateQueue,n.updateQueue=t,xl(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)dp(a,t),a=a.sibling;return yt(Ke,Ke.current&1|2),xe&&Bi(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&ht()>bl&&(n.flags|=128,c=!0,ao(o,!1),n.lanes=4194304)}else{if(!c)if(t=rl(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,xl(n,t),ao(o,!0),o.tail===null&&o.tailMode==="hidden"&&!f.alternate&&!xe)return Ge(n),null}else 2*ht()-o.renderingStartTime>bl&&a!==536870912&&(n.flags|=128,c=!0,ao(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(t=o.last,t!==null?t.sibling=f:n.child=f,o.last=f)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=ht(),t.sibling=null,a=Ke.current,yt(Ke,c?a&1|2:a&1),xe&&Bi(n,o.treeForkCount),t):(Ge(n),null);case 22:case 23:return Xn(n),Eu(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Ge(n),n.subtreeFlags&6&&(n.flags|=8192)):Ge(n),a=n.updateQueue,a!==null&&xl(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&it(ts),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ii(Je),Ge(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function Mx(t,n){switch(lu(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ii(Je),Ft(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Le(n),null;case 31:if(n.memoizedState!==null){if(Xn(n),n.alternate===null)throw Error(s(340));Qa()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Xn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Qa()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return it(Ke),null;case 4:return Ft(),null;case 10:return Ii(n.type),null;case 22:case 23:return Xn(n),Eu(),t!==null&&it(ts),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ii(Je),null;case 25:return null;default:return null}}function Fm(t,n){switch(lu(n),n.tag){case 3:Ii(Je),Ft();break;case 26:case 27:case 5:Le(n);break;case 4:Ft();break;case 31:n.memoizedState!==null&&Xn(n);break;case 13:Xn(n);break;case 19:it(Ke);break;case 10:Ii(n.type);break;case 22:case 23:Xn(n),Eu(),t!==null&&it(ts);break;case 24:Ii(Je)}}function so(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var c=o.next;a=c;do{if((a.tag&t)===t){o=void 0;var f=a.create,_=a.inst;o=f(),_.destroy=o}a=a.next}while(a!==c)}}catch(E){Ue(n,n.return,E)}}function xa(t,n,a){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var f=c.next;o=f;do{if((o.tag&t)===t){var _=o.inst,E=_.destroy;if(E!==void 0){_.destroy=void 0,c=n;var I=a,$=E;try{$()}catch(ft){Ue(c,I,ft)}}}o=o.next}while(o!==f)}}catch(ft){Ue(n,n.return,ft)}}function Hm(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Dp(n,a)}catch(o){Ue(t,t.return,o)}}}function Gm(t,n,a){a.props=ss(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){Ue(t,n,o)}}function ro(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(c){Ue(t,n,c)}}function Ti(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(c){Ue(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ue(t,n,c)}else a.current=null}function Vm(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(c){Ue(t,t.return,c)}}function ef(t,n,a){try{var o=t.stateNode;Xx(o,t.type,a,n),o[hn]=n}catch(c){Ue(t,t.return,c)}}function km(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Aa(t.type)||t.tag===4}function nf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||km(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Aa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function af(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ni));else if(o!==4&&(o===27&&Aa(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(af(t,n,a),t=t.sibling;t!==null;)af(t,n,a),t=t.sibling}function yl(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(o!==4&&(o===27&&Aa(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(yl(t,n,a),t=t.sibling;t!==null;)yl(t,n,a),t=t.sibling}function Xm(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);vn(n,o,a),n[We]=t,n[hn]=a}catch(f){Ue(t,t.return,f)}}var ki=!1,en=!1,sf=!1,jm=typeof WeakSet=="function"?WeakSet:Set,un=null;function Ex(t,n){if(t=t.containerInfo,Af=Gl,t=ip(t),Qc(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var c=o.anchorOffset,f=o.focusNode;o=o.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var _=0,E=-1,I=-1,$=0,ft=0,_t=t,tt=null;e:for(;;){for(var lt;_t!==a||c!==0&&_t.nodeType!==3||(E=_+c),_t!==f||o!==0&&_t.nodeType!==3||(I=_+o),_t.nodeType===3&&(_+=_t.nodeValue.length),(lt=_t.firstChild)!==null;)tt=_t,_t=lt;for(;;){if(_t===t)break e;if(tt===a&&++$===c&&(E=_),tt===f&&++ft===o&&(I=_),(lt=_t.nextSibling)!==null)break;_t=tt,tt=_t.parentNode}_t=lt}a=E===-1||I===-1?null:{start:E,end:I}}else a=null}a=a||{start:0,end:0}}else a=null;for(Rf={focusedElem:t,selectionRange:a},Gl=!1,un=n;un!==null;)if(n=un,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,un=t;else for(;un!==null;){switch(n=un,f=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)c=t[a],c.ref.impl=c.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&f!==null){t=void 0,a=n,c=f.memoizedProps,f=f.memoizedState,o=a.stateNode;try{var It=ss(a.type,c);t=o.getSnapshotBeforeUpdate(It,f),o.__reactInternalSnapshotBeforeUpdate=t}catch(Kt){Ue(a,a.return,Kt)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)Df(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Df(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(s(163))}if(t=n.sibling,t!==null){t.return=n.return,un=t;break}un=n.return}}function Wm(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:ji(t,a),o&4&&so(5,a);break;case 1:if(ji(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Ue(a,a.return,_)}else{var c=ss(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Ue(a,a.return,_)}}o&64&&Hm(a),o&512&&ro(a,a.return);break;case 3:if(ji(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Dp(t,n)}catch(_){Ue(a,a.return,_)}}break;case 27:n===null&&o&4&&Xm(a);case 26:case 5:ji(t,a),n===null&&o&4&&Vm(a),o&512&&ro(a,a.return);break;case 12:ji(t,a);break;case 31:ji(t,a),o&4&&Zm(t,a);break;case 13:ji(t,a),o&4&&Km(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Lx.bind(null,a),Jx(t,a))));break;case 22:if(o=a.memoizedState!==null||ki,!o){n=n!==null&&n.memoizedState!==null||en,c=ki;var f=en;ki=o,(en=n)&&!f?Wi(t,a,(a.subtreeFlags&8772)!==0):ji(t,a),ki=c,en=f}break;case 30:break;default:ji(t,a)}}function qm(t){var n=t.alternate;n!==null&&(t.alternate=null,qm(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&rt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Xe=null,Un=!1;function Xi(t,n,a){for(a=a.child;a!==null;)Ym(t,n,a),a=a.sibling}function Ym(t,n,a){if(jt&&typeof jt.onCommitFiberUnmount=="function")try{jt.onCommitFiberUnmount(Yt,a)}catch{}switch(a.tag){case 26:en||Ti(a,n),Xi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:en||Ti(a,n);var o=Xe,c=Un;Aa(a.type)&&(Xe=a.stateNode,Un=!1),Xi(t,n,a),go(a.stateNode),Xe=o,Un=c;break;case 5:en||Ti(a,n);case 6:if(o=Xe,c=Un,Xe=null,Xi(t,n,a),Xe=o,Un=c,Xe!==null)if(Un)try{(Xe.nodeType===9?Xe.body:Xe.nodeName==="HTML"?Xe.ownerDocument.body:Xe).removeChild(a.stateNode)}catch(f){Ue(a,n,f)}else try{Xe.removeChild(a.stateNode)}catch(f){Ue(a,n,f)}break;case 18:Xe!==null&&(Un?(t=Xe,Hg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),nr(t)):Hg(Xe,a.stateNode));break;case 4:o=Xe,c=Un,Xe=a.stateNode.containerInfo,Un=!0,Xi(t,n,a),Xe=o,Un=c;break;case 0:case 11:case 14:case 15:xa(2,a,n),en||xa(4,a,n),Xi(t,n,a);break;case 1:en||(Ti(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Gm(a,n,o)),Xi(t,n,a);break;case 21:Xi(t,n,a);break;case 22:en=(o=en)||a.memoizedState!==null,Xi(t,n,a),en=o;break;default:Xi(t,n,a)}}function Zm(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{nr(t)}catch(a){Ue(n,n.return,a)}}}function Km(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{nr(t)}catch(a){Ue(n,n.return,a)}}function bx(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new jm),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new jm),n;default:throw Error(s(435,t.tag))}}function Sl(t,n){var a=bx(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var c=Nx.bind(null,t,o);o.then(c,c)}})}function Ln(t,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o],f=t,_=n,E=_;t:for(;E!==null;){switch(E.tag){case 27:if(Aa(E.type)){Xe=E.stateNode,Un=!1;break t}break;case 5:Xe=E.stateNode,Un=!1;break t;case 3:case 4:Xe=E.stateNode.containerInfo,Un=!0;break t}E=E.return}if(Xe===null)throw Error(s(160));Ym(f,_,c),Xe=null,Un=!1,f=c.alternate,f!==null&&(f.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Qm(n,t),n=n.sibling}var hi=null;function Qm(t,n){var a=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Ln(n,t),Nn(t),o&4&&(xa(3,t,t.return),so(3,t),xa(5,t,t.return));break;case 1:Ln(n,t),Nn(t),o&512&&(en||a===null||Ti(a,a.return)),o&64&&ki&&(t=t.updateQueue,t!==null&&(o=t.callbacks,o!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var c=hi;if(Ln(n,t),Nn(t),o&512&&(en||a===null||Ti(a,a.return)),o&4){var f=a!==null?a.memoizedState:null;if(o=t.memoizedState,a===null)if(o===null)if(t.stateNode===null){t:{o=t.type,a=t.memoizedProps,c=c.ownerDocument||c;e:switch(o){case"title":f=c.getElementsByTagName("title")[0],(!f||f[X]||f[We]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=c.createElement(o),c.head.insertBefore(f,c.querySelector("head > title"))),vn(f,o,a),f[We]=t,Dt(f),o=f;break t;case"link":var _=Qg("link","href",c).get(o+(a.href||""));if(_){for(var E=0;E<_.length;E++)if(f=_[E],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){_.splice(E,1);break e}}f=c.createElement(o),vn(f,o,a),c.head.appendChild(f);break;case"meta":if(_=Qg("meta","content",c).get(o+(a.content||""))){for(E=0;E<_.length;E++)if(f=_[E],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){_.splice(E,1);break e}}f=c.createElement(o),vn(f,o,a),c.head.appendChild(f);break;default:throw Error(s(468,o))}f[We]=t,Dt(f),o=f}t.stateNode=o}else Jg(c,t.type,t.stateNode);else t.stateNode=Kg(c,o,t.memoizedProps);else f!==o?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,o===null?Jg(c,t.type,t.stateNode):Kg(c,o,t.memoizedProps)):o===null&&t.stateNode!==null&&ef(t,t.memoizedProps,a.memoizedProps)}break;case 27:Ln(n,t),Nn(t),o&512&&(en||a===null||Ti(a,a.return)),a!==null&&o&4&&ef(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Ln(n,t),Nn(t),o&512&&(en||a===null||Ti(a,a.return)),t.flags&32){c=t.stateNode;try{Ts(c,"")}catch(It){Ue(t,t.return,It)}}o&4&&t.stateNode!=null&&(c=t.memoizedProps,ef(t,c,a!==null?a.memoizedProps:c)),o&1024&&(sf=!0);break;case 6:if(Ln(n,t),Nn(t),o&4){if(t.stateNode===null)throw Error(s(162));o=t.memoizedProps,a=t.stateNode;try{a.nodeValue=o}catch(It){Ue(t,t.return,It)}}break;case 3:if(Pl=null,c=hi,hi=zl(n.containerInfo),Ln(n,t),hi=c,Nn(t),o&4&&a!==null&&a.memoizedState.isDehydrated)try{nr(n.containerInfo)}catch(It){Ue(t,t.return,It)}sf&&(sf=!1,Jm(t));break;case 4:o=hi,hi=zl(t.stateNode.containerInfo),Ln(n,t),Nn(t),hi=o;break;case 12:Ln(n,t),Nn(t);break;case 31:Ln(n,t),Nn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Sl(t,o)));break;case 13:Ln(n,t),Nn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(El=ht()),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Sl(t,o)));break;case 22:c=t.memoizedState!==null;var I=a!==null&&a.memoizedState!==null,$=ki,ft=en;if(ki=$||c,en=ft||I,Ln(n,t),en=ft,ki=$,Nn(t),o&8192)t:for(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,c&&(a===null||I||ki||en||rs(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){I=a=n;try{if(f=I.stateNode,c)_=f.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none";else{E=I.stateNode;var _t=I.memoizedProps.style,tt=_t!=null&&_t.hasOwnProperty("display")?_t.display:null;E.style.display=tt==null||typeof tt=="boolean"?"":(""+tt).trim()}}catch(It){Ue(I,I.return,It)}}}else if(n.tag===6){if(a===null){I=n;try{I.stateNode.nodeValue=c?"":I.memoizedProps}catch(It){Ue(I,I.return,It)}}}else if(n.tag===18){if(a===null){I=n;try{var lt=I.stateNode;c?Gg(lt,!0):Gg(I.stateNode,!1)}catch(It){Ue(I,I.return,It)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break t;for(;n.sibling===null;){if(n.return===null||n.return===t)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=t.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,Sl(t,a))));break;case 19:Ln(n,t),Nn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Sl(t,o)));break;case 30:break;case 21:break;default:Ln(n,t),Nn(t)}}function Nn(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(km(o)){a=o;break}o=o.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var c=a.stateNode,f=nf(t);yl(t,f,c);break;case 5:var _=a.stateNode;a.flags&32&&(Ts(_,""),a.flags&=-33);var E=nf(t);yl(t,E,_);break;case 3:case 4:var I=a.stateNode.containerInfo,$=nf(t);af(t,$,I);break;default:throw Error(s(161))}}catch(ft){Ue(t,t.return,ft)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Jm(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Jm(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function ji(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Wm(t,n.alternate,n),n=n.sibling}function rs(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:xa(4,n,n.return),rs(n);break;case 1:Ti(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Gm(n,n.return,a),rs(n);break;case 27:go(n.stateNode);case 26:case 5:Ti(n,n.return),rs(n);break;case 22:n.memoizedState===null&&rs(n);break;case 30:rs(n);break;default:rs(n)}t=t.sibling}}function Wi(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,c=t,f=n,_=f.flags;switch(f.tag){case 0:case 11:case 15:Wi(c,f,a),so(4,f);break;case 1:if(Wi(c,f,a),o=f,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch($){Ue(o,o.return,$)}if(o=f,c=o.updateQueue,c!==null){var E=o.stateNode;try{var I=c.shared.hiddenCallbacks;if(I!==null)for(c.shared.hiddenCallbacks=null,c=0;c<I.length;c++)wp(I[c],E)}catch($){Ue(o,o.return,$)}}a&&_&64&&Hm(f),ro(f,f.return);break;case 27:Xm(f);case 26:case 5:Wi(c,f,a),a&&o===null&&_&4&&Vm(f),ro(f,f.return);break;case 12:Wi(c,f,a);break;case 31:Wi(c,f,a),a&&_&4&&Zm(c,f);break;case 13:Wi(c,f,a),a&&_&4&&Km(c,f);break;case 22:f.memoizedState===null&&Wi(c,f,a),ro(f,f.return);break;case 30:break;default:Wi(c,f,a)}n=n.sibling}}function rf(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Wr(a))}function of(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Wr(t))}function pi(t,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)$m(t,n,a,o),n=n.sibling}function $m(t,n,a,o){var c=n.flags;switch(n.tag){case 0:case 11:case 15:pi(t,n,a,o),c&2048&&so(9,n);break;case 1:pi(t,n,a,o);break;case 3:pi(t,n,a,o),c&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Wr(t)));break;case 12:if(c&2048){pi(t,n,a,o),t=n.stateNode;try{var f=n.memoizedProps,_=f.id,E=f.onPostCommit;typeof E=="function"&&E(_,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(I){Ue(n,n.return,I)}}else pi(t,n,a,o);break;case 31:pi(t,n,a,o);break;case 13:pi(t,n,a,o);break;case 23:break;case 22:f=n.stateNode,_=n.alternate,n.memoizedState!==null?f._visibility&2?pi(t,n,a,o):oo(t,n):f._visibility&2?pi(t,n,a,o):(f._visibility|=2,js(t,n,a,o,(n.subtreeFlags&10256)!==0||!1)),c&2048&&rf(_,n);break;case 24:pi(t,n,a,o),c&2048&&of(n.alternate,n);break;default:pi(t,n,a,o)}}function js(t,n,a,o,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,E=a,I=o,$=_.flags;switch(_.tag){case 0:case 11:case 15:js(f,_,E,I,c),so(8,_);break;case 23:break;case 22:var ft=_.stateNode;_.memoizedState!==null?ft._visibility&2?js(f,_,E,I,c):oo(f,_):(ft._visibility|=2,js(f,_,E,I,c)),c&&$&2048&&rf(_.alternate,_);break;case 24:js(f,_,E,I,c),c&&$&2048&&of(_.alternate,_);break;default:js(f,_,E,I,c)}n=n.sibling}}function oo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,c=o.flags;switch(o.tag){case 22:oo(a,o),c&2048&&rf(o.alternate,o);break;case 24:oo(a,o),c&2048&&of(o.alternate,o);break;default:oo(a,o)}n=n.sibling}}var lo=8192;function Ws(t,n,a){if(t.subtreeFlags&lo)for(t=t.child;t!==null;)tg(t,n,a),t=t.sibling}function tg(t,n,a){switch(t.tag){case 26:Ws(t,n,a),t.flags&lo&&t.memoizedState!==null&&uy(a,hi,t.memoizedState,t.memoizedProps);break;case 5:Ws(t,n,a);break;case 3:case 4:var o=hi;hi=zl(t.stateNode.containerInfo),Ws(t,n,a),hi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=lo,lo=16777216,Ws(t,n,a),lo=o):Ws(t,n,a));break;default:Ws(t,n,a)}}function eg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function co(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];un=o,ig(o,t)}eg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)ng(t),t=t.sibling}function ng(t){switch(t.tag){case 0:case 11:case 15:co(t),t.flags&2048&&xa(9,t,t.return);break;case 3:co(t);break;case 12:co(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Ml(t)):co(t);break;default:co(t)}}function Ml(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];un=o,ig(o,t)}eg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:xa(8,n,n.return),Ml(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Ml(n));break;default:Ml(n)}t=t.sibling}}function ig(t,n){for(;un!==null;){var a=un;switch(a.tag){case 0:case 11:case 15:xa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Wr(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,un=o;else t:for(a=t;un!==null;){o=un;var c=o.sibling,f=o.return;if(qm(o),o===a){un=null;break t}if(c!==null){c.return=f,un=c;break t}un=f}}}var Tx={getCacheForType:function(t){var n=gn(Je),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return gn(Je).controller.signal}},Ax=typeof WeakMap=="function"?WeakMap:Map,Te=0,Fe=null,fe=null,me=0,De=0,jn=null,ya=!1,qs=!1,lf=!1,qi=0,Ye=0,Sa=0,os=0,cf=0,Wn=0,Ys=0,uo=null,On=null,uf=!1,El=0,ag=0,bl=1/0,Tl=null,Ma=null,rn=0,Ea=null,Zs=null,Yi=0,ff=0,df=null,sg=null,fo=0,hf=null;function qn(){return(Te&2)!==0&&me!==0?me&-me:B.T!==null?xf():Nr()}function rg(){if(Wn===0)if((me&536870912)===0||xe){var t=ct;ct<<=1,(ct&3932160)===0&&(ct=262144),Wn=t}else Wn=536870912;return t=kn.current,t!==null&&(t.flags|=32),Wn}function zn(t,n,a){(t===Fe&&(De===2||De===9)||t.cancelPendingCommit!==null)&&(Ks(t,0),ba(t,me,Wn,!1)),dn(t,a),((Te&2)===0||t!==Fe)&&(t===Fe&&((Te&2)===0&&(os|=a),Ye===4&&ba(t,me,Wn,!1)),Ai(t))}function og(t,n,a){if((Te&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||$t(t,n),c=o?wx(t,n):mf(t,n,!0),f=o;do{if(c===0){qs&&!o&&ba(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Rx(a)){c=mf(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var E=t;c=uo;var I=E.current.memoizedState.isDehydrated;if(I&&(Ks(E,_).flags|=256),_=mf(E,_,!1),_!==2){if(lf&&!I){E.errorRecoveryDisabledLanes|=f,os|=f,c=4;break t}f=On,On=c,f!==null&&(On===null?On=f:On.push.apply(On,f))}c=_}if(f=!1,c!==2)continue}}if(c===1){Ks(t,0),ba(t,n,0,!0);break}t:{switch(o=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:ba(o,n,Wn,!ya);break t;case 2:On=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=El+300-ht(),10<c)){if(ba(o,n,Wn,!ya),Lt(o,0,!0)!==0)break t;Yi=n,o.timeoutHandle=Ig(lg.bind(null,o,a,On,Tl,uf,n,Wn,os,Ys,ya,f,"Throttled",-0,0),c);break t}lg(o,a,On,Tl,uf,n,Wn,os,Ys,ya,f,null,-0,0)}}break}while(!0);Ai(t)}function lg(t,n,a,o,c,f,_,E,I,$,ft,_t,tt,lt){if(t.timeoutHandle=-1,_t=n.subtreeFlags,_t&8192||(_t&16785408)===16785408){_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ni},tg(n,f,_t);var It=(f&62914560)===f?El-ht():(f&4194048)===f?ag-ht():0;if(It=fy(_t,It),It!==null){Yi=f,t.cancelPendingCommit=It(gg.bind(null,t,n,f,a,o,c,_,E,I,ft,_t,null,tt,lt)),ba(t,f,_,!$);return}}gg(t,n,f,a,o,c,_,E,I)}function Rx(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var c=a[o],f=c.getSnapshot;c=c.value;try{if(!Gn(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ba(t,n,a,o){n&=~cf,n&=~os,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var c=n;0<c;){var f=31-Jt(c),_=1<<f;o[f]=-1,c&=~_}a!==0&&Ur(t,a,n)}function Al(){return(Te&6)===0?(ho(0),!1):!0}function pf(){if(fe!==null){if(De===0)var t=fe.return;else t=fe,Pi=Ja=null,wu(t),Hs=null,Yr=0,t=fe;for(;t!==null;)Fm(t.alternate,t),t=t.return;fe=null}}function Ks(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,qx(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Yi=0,pf(),Fe=t,fe=a=zi(t.current,null),me=n,De=0,jn=null,ya=!1,qs=$t(t,n),lf=!1,Ys=Wn=cf=os=Sa=Ye=0,On=uo=null,uf=!1,(n&8)!==0&&(n|=n&32);var o=t.entangledLanes;if(o!==0)for(t=t.entanglements,o&=n;0<o;){var c=31-Jt(o),f=1<<c;n|=t[c],o&=~f}return qi=n,qo(),a}function cg(t,n){se=null,B.H=no,n===Fs||n===el?(n=Tp(),De=3):n===_u?(n=Tp(),De=4):De=n===ju?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,jn=n,fe===null&&(Ye=1,ml(t,ti(n,t.current)))}function ug(){var t=kn.current;return t===null?!0:(me&4194048)===me?ai===null:(me&62914560)===me||(me&536870912)!==0?t===ai:!1}function fg(){var t=B.H;return B.H=no,t===null?no:t}function dg(){var t=B.A;return B.A=Tx,t}function Rl(){Ye=4,ya||(me&4194048)!==me&&kn.current!==null||(qs=!0),(Sa&134217727)===0&&(os&134217727)===0||Fe===null||ba(Fe,me,Wn,!1)}function mf(t,n,a){var o=Te;Te|=2;var c=fg(),f=dg();(Fe!==t||me!==n)&&(Tl=null,Ks(t,n)),n=!1;var _=Ye;t:do try{if(De!==0&&fe!==null){var E=fe,I=jn;switch(De){case 8:pf(),_=6;break t;case 3:case 2:case 9:case 6:kn.current===null&&(n=!0);var $=De;if(De=0,jn=null,Qs(t,E,I,$),a&&qs){_=0;break t}break;default:$=De,De=0,jn=null,Qs(t,E,I,$)}}Cx(),_=Ye;break}catch(ft){cg(t,ft)}while(!0);return n&&t.shellSuspendCounter++,Pi=Ja=null,Te=o,B.H=c,B.A=f,fe===null&&(Fe=null,me=0,qo()),_}function Cx(){for(;fe!==null;)hg(fe)}function wx(t,n){var a=Te;Te|=2;var o=fg(),c=dg();Fe!==t||me!==n?(Tl=null,bl=ht()+500,Ks(t,n)):qs=$t(t,n);t:do try{if(De!==0&&fe!==null){n=fe;var f=jn;e:switch(De){case 1:De=0,jn=null,Qs(t,n,f,1);break;case 2:case 9:if(Ep(f)){De=0,jn=null,pg(n);break}n=function(){De!==2&&De!==9||Fe!==t||(De=7),Ai(t)},f.then(n,n);break t;case 3:De=7;break t;case 4:De=5;break t;case 7:Ep(f)?(De=0,jn=null,pg(n)):(De=0,jn=null,Qs(t,n,f,7));break;case 5:var _=null;switch(fe.tag){case 26:_=fe.memoizedState;case 5:case 27:var E=fe;if(_?$g(_):E.stateNode.complete){De=0,jn=null;var I=E.sibling;if(I!==null)fe=I;else{var $=E.return;$!==null?(fe=$,Cl($)):fe=null}break e}}De=0,jn=null,Qs(t,n,f,5);break;case 6:De=0,jn=null,Qs(t,n,f,6);break;case 8:pf(),Ye=6;break t;default:throw Error(s(462))}}Dx();break}catch(ft){cg(t,ft)}while(!0);return Pi=Ja=null,B.H=o,B.A=c,Te=a,fe!==null?0:(Fe=null,me=0,qo(),Ye)}function Dx(){for(;fe!==null&&!T();)hg(fe)}function hg(t){var n=Pm(t.alternate,t,qi);t.memoizedProps=t.pendingProps,n===null?Cl(t):fe=n}function pg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Um(a,n,n.pendingProps,n.type,void 0,me);break;case 11:n=Um(a,n,n.pendingProps,n.type.render,n.ref,me);break;case 5:wu(n);default:Fm(a,n),n=fe=dp(n,qi),n=Pm(a,n,qi)}t.memoizedProps=t.pendingProps,n===null?Cl(t):fe=n}function Qs(t,n,a,o){Pi=Ja=null,wu(n),Hs=null,Yr=0;var c=n.return;try{if(vx(t,c,n,a,me)){Ye=1,ml(t,ti(a,t.current)),fe=null;return}}catch(f){if(c!==null)throw fe=c,f;Ye=1,ml(t,ti(a,t.current)),fe=null;return}n.flags&32768?(xe||o===1?t=!0:qs||(me&536870912)!==0?t=!1:(ya=t=!0,(o===2||o===9||o===3||o===6)&&(o=kn.current,o!==null&&o.tag===13&&(o.flags|=16384))),mg(n,t)):Cl(n)}function Cl(t){var n=t;do{if((n.flags&32768)!==0){mg(n,ya);return}t=n.return;var a=Sx(n.alternate,n,qi);if(a!==null){fe=a;return}if(n=n.sibling,n!==null){fe=n;return}fe=n=t}while(n!==null);Ye===0&&(Ye=5)}function mg(t,n){do{var a=Mx(t.alternate,t);if(a!==null){a.flags&=32767,fe=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){fe=t;return}fe=t=a}while(t!==null);Ye=6,fe=null}function gg(t,n,a,o,c,f,_,E,I){t.cancelPendingCommit=null;do wl();while(rn!==0);if((Te&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=nu,ci(t,a,f,_,E,I),t===Fe&&(fe=Fe=null,me=0),Zs=n,Ea=t,Yi=a,ff=f,df=c,sg=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Ox(Ut,function(){return Sg(),null})):(t.callbackNode=null,t.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=B.T,B.T=null,c=K.p,K.p=2,_=Te,Te|=4;try{Ex(t,n,a)}finally{Te=_,K.p=c,B.T=o}}rn=1,_g(),vg(),xg()}}function _g(){if(rn===1){rn=0;var t=Ea,n=Zs,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=B.T,B.T=null;var o=K.p;K.p=2;var c=Te;Te|=4;try{Qm(n,t);var f=Rf,_=ip(t.containerInfo),E=f.focusedElem,I=f.selectionRange;if(_!==E&&E&&E.ownerDocument&&np(E.ownerDocument.documentElement,E)){if(I!==null&&Qc(E)){var $=I.start,ft=I.end;if(ft===void 0&&(ft=$),"selectionStart"in E)E.selectionStart=$,E.selectionEnd=Math.min(ft,E.value.length);else{var _t=E.ownerDocument||document,tt=_t&&_t.defaultView||window;if(tt.getSelection){var lt=tt.getSelection(),It=E.textContent.length,Kt=Math.min(I.start,It),Pe=I.end===void 0?Kt:Math.min(I.end,It);!lt.extend&&Kt>Pe&&(_=Pe,Pe=Kt,Kt=_);var q=ep(E,Kt),G=ep(E,Pe);if(q&&G&&(lt.rangeCount!==1||lt.anchorNode!==q.node||lt.anchorOffset!==q.offset||lt.focusNode!==G.node||lt.focusOffset!==G.offset)){var J=_t.createRange();J.setStart(q.node,q.offset),lt.removeAllRanges(),Kt>Pe?(lt.addRange(J),lt.extend(G.node,G.offset)):(J.setEnd(G.node,G.offset),lt.addRange(J))}}}}for(_t=[],lt=E;lt=lt.parentNode;)lt.nodeType===1&&_t.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<_t.length;E++){var pt=_t[E];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}Gl=!!Af,Rf=Af=null}finally{Te=c,K.p=o,B.T=a}}t.current=n,rn=2}}function vg(){if(rn===2){rn=0;var t=Ea,n=Zs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=B.T,B.T=null;var o=K.p;K.p=2;var c=Te;Te|=4;try{Wm(t,n.alternate,n)}finally{Te=c,K.p=o,B.T=a}}rn=3}}function xg(){if(rn===4||rn===3){rn=0,et();var t=Ea,n=Zs,a=Yi,o=sg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?rn=5:(rn=0,Zs=Ea=null,yg(t,t.pendingLanes));var c=t.pendingLanes;if(c===0&&(Ma=null),bs(a),n=n.stateNode,jt&&typeof jt.onCommitFiberRoot=="function")try{jt.onCommitFiberRoot(Yt,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=B.T,c=K.p,K.p=2,B.T=null;try{for(var f=t.onRecoverableError,_=0;_<o.length;_++){var E=o[_];f(E.value,{componentStack:E.stack})}}finally{B.T=n,K.p=c}}(Yi&3)!==0&&wl(),Ai(t),c=t.pendingLanes,(a&261930)!==0&&(c&42)!==0?t===hf?fo++:(fo=0,hf=t):fo=0,ho(0)}}function yg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Wr(n)))}function wl(){return _g(),vg(),xg(),Sg()}function Sg(){if(rn!==5)return!1;var t=Ea,n=ff;ff=0;var a=bs(Yi),o=B.T,c=K.p;try{K.p=32>a?32:a,B.T=null,a=df,df=null;var f=Ea,_=Yi;if(rn=0,Zs=Ea=null,Yi=0,(Te&6)!==0)throw Error(s(331));var E=Te;if(Te|=4,ng(f.current),$m(f,f.current,_,a),Te=E,ho(0,!1),jt&&typeof jt.onPostCommitFiberRoot=="function")try{jt.onPostCommitFiberRoot(Yt,f)}catch{}return!0}finally{K.p=c,B.T=o,yg(t,n)}}function Mg(t,n,a){n=ti(a,n),n=Xu(t.stateNode,n,2),t=ga(t,n,2),t!==null&&(dn(t,2),Ai(t))}function Ue(t,n,a){if(t.tag===3)Mg(t,t,a);else for(;n!==null;){if(n.tag===3){Mg(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Ma===null||!Ma.has(o))){t=ti(a,t),a=Em(2),o=ga(n,a,2),o!==null&&(bm(a,o,n,t),dn(o,2),Ai(o));break}}n=n.return}}function gf(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new Ax;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(a)||(lf=!0,c.add(a),t=Ux.bind(null,t,n,a),n.then(t,t))}function Ux(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Fe===t&&(me&a)===a&&(Ye===4||Ye===3&&(me&62914560)===me&&300>ht()-El?(Te&2)===0&&Ks(t,0):cf|=a,Ys===me&&(Ys=0)),Ai(t)}function Eg(t,n){n===0&&(n=an()),t=Za(t,n),t!==null&&(dn(t,n),Ai(t))}function Lx(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Eg(t,a)}function Nx(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),Eg(t,a)}function Ox(t,n){return qt(t,n)}var Dl=null,Js=null,_f=!1,Ul=!1,vf=!1,Ta=0;function Ai(t){t!==Js&&t.next===null&&(Js===null?Dl=Js=t:Js=Js.next=t),Ul=!0,_f||(_f=!0,Bx())}function ho(t,n){if(!vf&&Ul){vf=!0;do for(var a=!1,o=Dl;o!==null;){if(t!==0){var c=o.pendingLanes;if(c===0)var f=0;else{var _=o.suspendedLanes,E=o.pingedLanes;f=(1<<31-Jt(42|t)+1)-1,f&=c&~(_&~E),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Rg(o,f))}else f=me,f=Lt(o,o===Fe?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||$t(o,f)||(a=!0,Rg(o,f));o=o.next}while(a);vf=!1}}function zx(){bg()}function bg(){Ul=_f=!1;var t=0;Ta!==0&&Wx()&&(t=Ta);for(var n=ht(),a=null,o=Dl;o!==null;){var c=o.next,f=Tg(o,n);f===0?(o.next=null,a===null?Dl=c:a.next=c,c===null&&(Js=a)):(a=o,(t!==0||(f&3)!==0)&&(Ul=!0)),o=c}rn!==0&&rn!==5||ho(t),Ta!==0&&(Ta=0)}function Tg(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-Jt(f),E=1<<_,I=c[_];I===-1?((E&a)===0||(E&o)!==0)&&(c[_]=ke(E,n)):I<=n&&(t.expiredLanes|=E),f&=~E}if(n=Fe,a=me,a=Lt(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(De===2||De===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&L(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||$t(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&L(o),bs(a)){case 2:case 8:a=Xt;break;case 32:a=Ut;break;case 268435456:a=pe;break;default:a=Ut}return o=Ag.bind(null,t),a=qt(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&L(o),t.callbackPriority=2,t.callbackNode=null,2}function Ag(t,n){if(rn!==0&&rn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(wl()&&t.callbackNode!==a)return null;var o=me;return o=Lt(t,t===Fe?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(og(t,o,n),Tg(t,ht()),t.callbackNode!=null&&t.callbackNode===a?Ag.bind(null,t):null)}function Rg(t,n){if(wl())return null;og(t,n,!0)}function Bx(){Yx(function(){(Te&6)!==0?qt(gt,zx):bg()})}function xf(){if(Ta===0){var t=Ps;t===0&&(t=Rt,Rt<<=1,(Rt&261888)===0&&(Rt=256)),Ta=t}return Ta}function Cg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Fo(""+t)}function wg(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function Px(t,n,a,o,c){if(n==="submit"&&a&&a.stateNode===c){var f=Cg((c[hn]||null).action),_=o.submitter;_&&(n=(n=_[hn]||null)?Cg(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var E=new ko("action","action",null,o,c);t.push({event:E,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ta!==0){var I=_?wg(c,_):new FormData(c);Iu(a,{pending:!0,data:I,method:c.method,action:f},null,I)}}else typeof f=="function"&&(E.preventDefault(),I=_?wg(c,_):new FormData(c),Iu(a,{pending:!0,data:I,method:c.method,action:f},f,I))},currentTarget:c}]})}}for(var yf=0;yf<eu.length;yf++){var Sf=eu[yf],Ix=Sf.toLowerCase(),Fx=Sf[0].toUpperCase()+Sf.slice(1);di(Ix,"on"+Fx)}di(rp,"onAnimationEnd"),di(op,"onAnimationIteration"),di(lp,"onAnimationStart"),di("dblclick","onDoubleClick"),di("focusin","onFocus"),di("focusout","onBlur"),di(ex,"onTransitionRun"),di(nx,"onTransitionStart"),di(ix,"onTransitionCancel"),di(cp,"onTransitionEnd"),Pt("onMouseEnter",["mouseout","mouseover"]),Pt("onMouseLeave",["mouseout","mouseover"]),Pt("onPointerEnter",["pointerout","pointerover"]),Pt("onPointerLeave",["pointerout","pointerover"]),Qt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Qt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Qt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Qt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Qt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Qt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var po="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Hx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(po));function Dg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],c=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var _=o.length-1;0<=_;_--){var E=o[_],I=E.instance,$=E.currentTarget;if(E=E.listener,I!==f&&c.isPropagationStopped())break t;f=E,c.currentTarget=$;try{f(c)}catch(ft){Wo(ft)}c.currentTarget=null,f=I}else for(_=0;_<o.length;_++){if(E=o[_],I=E.instance,$=E.currentTarget,E=E.listener,I!==f&&c.isPropagationStopped())break t;f=E,c.currentTarget=$;try{f(c)}catch(ft){Wo(ft)}c.currentTarget=null,f=I}}}}function de(t,n){var a=n[Or];a===void 0&&(a=n[Or]=new Set);var o=t+"__bubble";a.has(o)||(Ug(n,t,2,!1),a.add(o))}function Mf(t,n,a){var o=0;n&&(o|=4),Ug(a,t,o,n)}var Ll="_reactListening"+Math.random().toString(36).slice(2);function Ef(t){if(!t[Ll]){t[Ll]=!0,Gt.forEach(function(a){a!=="selectionchange"&&(Hx.has(a)||Mf(a,!1,t),Mf(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ll]||(n[Ll]=!0,Mf("selectionchange",!1,n))}}function Ug(t,n,a,o){switch(r0(n)){case 2:var c=py;break;case 8:c=my;break;default:c=If}a=c.bind(null,n,a,t),c=void 0,!Vc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function bf(t,n,a,o,c){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var _=o.tag;if(_===3||_===4){var E=o.stateNode.containerInfo;if(E===c)break;if(_===4)for(_=o.return;_!==null;){var I=_.tag;if((I===3||I===4)&&_.stateNode.containerInfo===c)return;_=_.return}for(;E!==null;){if(_=at(E),_===null)return;if(I=_.tag,I===5||I===6||I===26||I===27){o=f=_;continue t}E=E.parentNode}}o=o.return}Bh(function(){var $=f,ft=Hc(a),_t=[];t:{var tt=up.get(t);if(tt!==void 0){var lt=ko,It=t;switch(t){case"keypress":if(Go(a)===0)break t;case"keydown":case"keyup":lt=Nv;break;case"focusin":It="focus",lt=Wc;break;case"focusout":It="blur",lt=Wc;break;case"beforeblur":case"afterblur":lt=Wc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=Fh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=Sv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=Bv;break;case rp:case op:case lp:lt=bv;break;case cp:lt=Iv;break;case"scroll":case"scrollend":lt=xv;break;case"wheel":lt=Hv;break;case"copy":case"cut":case"paste":lt=Av;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=Gh;break;case"toggle":case"beforetoggle":lt=Vv}var Kt=(n&4)!==0,Pe=!Kt&&(t==="scroll"||t==="scrollend"),q=Kt?tt!==null?tt+"Capture":null:tt;Kt=[];for(var G=$,J;G!==null;){var pt=G;if(J=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||J===null||q===null||(pt=zr(G,q),pt!=null&&Kt.push(mo(G,pt,J))),Pe)break;G=G.return}0<Kt.length&&(tt=new lt(tt,It,null,a,ft),_t.push({event:tt,listeners:Kt}))}}if((n&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",lt=t==="mouseout"||t==="pointerout",tt&&a!==Fc&&(It=a.relatedTarget||a.fromElement)&&(at(It)||It[Ui]))break t;if((lt||tt)&&(tt=ft.window===ft?ft:(tt=ft.ownerDocument)?tt.defaultView||tt.parentWindow:window,lt?(It=a.relatedTarget||a.toElement,lt=$,It=It?at(It):null,It!==null&&(Pe=u(It),Kt=It.tag,It!==Pe||Kt!==5&&Kt!==27&&Kt!==6)&&(It=null)):(lt=null,It=$),lt!==It)){if(Kt=Fh,pt="onMouseLeave",q="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(Kt=Gh,pt="onPointerLeave",q="onPointerEnter",G="pointer"),Pe=lt==null?tt:Tt(lt),J=It==null?tt:Tt(It),tt=new Kt(pt,G+"leave",lt,a,ft),tt.target=Pe,tt.relatedTarget=J,pt=null,at(ft)===$&&(Kt=new Kt(q,G+"enter",It,a,ft),Kt.target=J,Kt.relatedTarget=Pe,pt=Kt),Pe=pt,lt&&It)e:{for(Kt=Gx,q=lt,G=It,J=0,pt=q;pt;pt=Kt(pt))J++;pt=0;for(var Wt=G;Wt;Wt=Kt(Wt))pt++;for(;0<J-pt;)q=Kt(q),J--;for(;0<pt-J;)G=Kt(G),pt--;for(;J--;){if(q===G||G!==null&&q===G.alternate){Kt=q;break e}q=Kt(q),G=Kt(G)}Kt=null}else Kt=null;lt!==null&&Lg(_t,tt,lt,Kt,!1),It!==null&&Pe!==null&&Lg(_t,Pe,It,Kt,!0)}}t:{if(tt=$?Tt($):window,lt=tt.nodeName&&tt.nodeName.toLowerCase(),lt==="select"||lt==="input"&&tt.type==="file")var Ee=Zh;else if(qh(tt))if(Kh)Ee=Jv;else{Ee=Kv;var kt=Zv}else lt=tt.nodeName,!lt||lt.toLowerCase()!=="input"||tt.type!=="checkbox"&&tt.type!=="radio"?$&&Ic($.elementType)&&(Ee=Zh):Ee=Qv;if(Ee&&(Ee=Ee(t,$))){Yh(_t,Ee,a,ft);break t}kt&&kt(t,tt,$),t==="focusout"&&$&&tt.type==="number"&&$.memoizedProps.value!=null&&Jn(tt,"number",tt.value)}switch(kt=$?Tt($):window,t){case"focusin":(qh(kt)||kt.contentEditable==="true")&&(ws=kt,Jc=$,kr=null);break;case"focusout":kr=Jc=ws=null;break;case"mousedown":$c=!0;break;case"contextmenu":case"mouseup":case"dragend":$c=!1,ap(_t,a,ft);break;case"selectionchange":if(tx)break;case"keydown":case"keyup":ap(_t,a,ft)}var re;if(Yc)t:{switch(t){case"compositionstart":var ge="onCompositionStart";break t;case"compositionend":ge="onCompositionEnd";break t;case"compositionupdate":ge="onCompositionUpdate";break t}ge=void 0}else Cs?jh(t,a)&&(ge="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ge="onCompositionStart");ge&&(Vh&&a.locale!=="ko"&&(Cs||ge!=="onCompositionStart"?ge==="onCompositionEnd"&&Cs&&(re=Ph()):(ca=ft,kc="value"in ca?ca.value:ca.textContent,Cs=!0)),kt=Nl($,ge),0<kt.length&&(ge=new Hh(ge,t,null,a,ft),_t.push({event:ge,listeners:kt}),re?ge.data=re:(re=Wh(a),re!==null&&(ge.data=re)))),(re=Xv?jv(t,a):Wv(t,a))&&(ge=Nl($,"onBeforeInput"),0<ge.length&&(kt=new Hh("onBeforeInput","beforeinput",null,a,ft),_t.push({event:kt,listeners:ge}),kt.data=re)),Px(_t,t,$,a,ft)}Dg(_t,n)})}function mo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Nl(t,n){for(var a=n+"Capture",o=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=zr(t,a),c!=null&&o.unshift(mo(t,c,f)),c=zr(t,n),c!=null&&o.push(mo(t,c,f))),t.tag===3)return o;t=t.return}return[]}function Gx(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Lg(t,n,a,o,c){for(var f=n._reactName,_=[];a!==null&&a!==o;){var E=a,I=E.alternate,$=E.stateNode;if(E=E.tag,I!==null&&I===o)break;E!==5&&E!==26&&E!==27||$===null||(I=$,c?($=zr(a,f),$!=null&&_.unshift(mo(a,$,I))):c||($=zr(a,f),$!=null&&_.push(mo(a,$,I)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var Vx=/\r\n?/g,kx=/\u0000|\uFFFD/g;function Ng(t){return(typeof t=="string"?t:""+t).replace(Vx,`
`).replace(kx,"")}function Og(t,n){return n=Ng(n),Ng(t)===n}function Be(t,n,a,o,c,f){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||Ts(t,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&Ts(t,""+o);break;case"className":Vt(t,"class",o);break;case"tabIndex":Vt(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Vt(t,a,o);break;case"style":Oh(t,o,f);break;case"data":if(n!=="object"){Vt(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Fo(""+o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Be(t,n,"name",c.name,c,null),Be(t,n,"formEncType",c.formEncType,c,null),Be(t,n,"formMethod",c.formMethod,c,null),Be(t,n,"formTarget",c.formTarget,c,null)):(Be(t,n,"encType",c.encType,c,null),Be(t,n,"method",c.method,c,null),Be(t,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Fo(""+o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=Ni);break;case"onScroll":o!=null&&de("scroll",t);break;case"onScrollEnd":o!=null&&de("scrollend",t);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=Fo(""+o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""+o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":de("beforetoggle",t),de("toggle",t),ve(t,"popover",o);break;case"xlinkActuate":sn(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":sn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":sn(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":sn(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":sn(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":sn(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":sn(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":sn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":sn(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":ve(t,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=_v.get(a)||a,ve(t,a,o))}}function Tf(t,n,a,o,c,f){switch(a){case"style":Oh(t,o,f);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"children":typeof o=="string"?Ts(t,o):(typeof o=="number"||typeof o=="bigint")&&Ts(t,""+o);break;case"onScroll":o!=null&&de("scroll",t);break;case"onScrollEnd":o!=null&&de("scrollend",t);break;case"onClick":o!=null&&(t.onclick=Ni);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!te.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),n=a.slice(2,c?a.length-7:void 0),f=t[hn]||null,f=f!=null?f[a]:null,typeof f=="function"&&t.removeEventListener(n,f,c),typeof o=="function")){typeof f!="function"&&f!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,o,c);break t}a in t?t[a]=o:o===!0?t.setAttribute(a,""):ve(t,a,o)}}}function vn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",t),de("load",t);var o=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(t,n,f,_,a,null)}}c&&Be(t,n,"srcSet",a.srcSet,a,null),o&&Be(t,n,"src",a.src,a,null);return;case"input":de("invalid",t);var E=f=_=c=null,I=null,$=null;for(o in a)if(a.hasOwnProperty(o)){var ft=a[o];if(ft!=null)switch(o){case"name":c=ft;break;case"type":_=ft;break;case"checked":I=ft;break;case"defaultChecked":$=ft;break;case"value":f=ft;break;case"defaultValue":E=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(s(137,n));break;default:Be(t,n,o,ft,a,null)}}fi(t,f,E,I,$,_,c,!1);return;case"select":de("invalid",t),o=_=f=null;for(c in a)if(a.hasOwnProperty(c)&&(E=a[c],E!=null))switch(c){case"value":f=E;break;case"defaultValue":_=E;break;case"multiple":o=E;default:Be(t,n,c,E,a,null)}n=f,a=_,t.multiple=!!o,n!=null?Li(t,!!o,n,!1):a!=null&&Li(t,!!o,a,!0);return;case"textarea":de("invalid",t),f=c=o=null;for(_ in a)if(a.hasOwnProperty(_)&&(E=a[_],E!=null))switch(_){case"value":o=E;break;case"defaultValue":c=E;break;case"children":f=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Be(t,n,_,E,a,null)}Lh(t,o,c,f);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(o=a[I],o!=null))switch(I){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Be(t,n,I,o,a,null)}return;case"dialog":de("beforetoggle",t),de("toggle",t),de("cancel",t),de("close",t);break;case"iframe":case"object":de("load",t);break;case"video":case"audio":for(o=0;o<po.length;o++)de(po[o],t);break;case"image":de("error",t),de("load",t);break;case"details":de("toggle",t);break;case"embed":case"source":case"link":de("error",t),de("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(o=a[$],o!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(t,n,$,o,a,null)}return;default:if(Ic(n)){for(ft in a)a.hasOwnProperty(ft)&&(o=a[ft],o!==void 0&&Tf(t,n,ft,o,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(o=a[E],o!=null&&Be(t,n,E,o,a,null))}function Xx(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,_=null,E=null,I=null,$=null,ft=null;for(lt in a){var _t=a[lt];if(a.hasOwnProperty(lt)&&_t!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":I=_t;default:o.hasOwnProperty(lt)||Be(t,n,lt,null,o,_t)}}for(var tt in o){var lt=o[tt];if(_t=a[tt],o.hasOwnProperty(tt)&&(lt!=null||_t!=null))switch(tt){case"type":f=lt;break;case"name":c=lt;break;case"checked":$=lt;break;case"defaultChecked":ft=lt;break;case"value":_=lt;break;case"defaultValue":E=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:lt!==_t&&Be(t,n,tt,lt,o,_t)}}En(t,_,E,I,$,ft,f,c);return;case"select":lt=_=E=tt=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":lt=I;default:o.hasOwnProperty(f)||Be(t,n,f,null,o,I)}for(c in o)if(f=o[c],I=a[c],o.hasOwnProperty(c)&&(f!=null||I!=null))switch(c){case"value":tt=f;break;case"defaultValue":E=f;break;case"multiple":_=f;default:f!==I&&Be(t,n,c,f,o,I)}n=E,a=_,o=lt,tt!=null?Li(t,!!a,tt,!1):!!o!=!!a&&(n!=null?Li(t,!!a,n,!0):Li(t,!!a,a?[]:"",!1));return;case"textarea":lt=tt=null;for(E in a)if(c=a[E],a.hasOwnProperty(E)&&c!=null&&!o.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Be(t,n,E,null,o,c)}for(_ in o)if(c=o[_],f=a[_],o.hasOwnProperty(_)&&(c!=null||f!=null))switch(_){case"value":tt=c;break;case"defaultValue":lt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&Be(t,n,_,c,o,f)}Uh(t,tt,lt);return;case"option":for(var It in a)if(tt=a[It],a.hasOwnProperty(It)&&tt!=null&&!o.hasOwnProperty(It))switch(It){case"selected":t.selected=!1;break;default:Be(t,n,It,null,o,tt)}for(I in o)if(tt=o[I],lt=a[I],o.hasOwnProperty(I)&&tt!==lt&&(tt!=null||lt!=null))switch(I){case"selected":t.selected=tt&&typeof tt!="function"&&typeof tt!="symbol";break;default:Be(t,n,I,tt,o,lt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)tt=a[Kt],a.hasOwnProperty(Kt)&&tt!=null&&!o.hasOwnProperty(Kt)&&Be(t,n,Kt,null,o,tt);for($ in o)if(tt=o[$],lt=a[$],o.hasOwnProperty($)&&tt!==lt&&(tt!=null||lt!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(s(137,n));break;default:Be(t,n,$,tt,o,lt)}return;default:if(Ic(n)){for(var Pe in a)tt=a[Pe],a.hasOwnProperty(Pe)&&tt!==void 0&&!o.hasOwnProperty(Pe)&&Tf(t,n,Pe,void 0,o,tt);for(ft in o)tt=o[ft],lt=a[ft],!o.hasOwnProperty(ft)||tt===lt||tt===void 0&&lt===void 0||Tf(t,n,ft,tt,o,lt);return}}for(var q in a)tt=a[q],a.hasOwnProperty(q)&&tt!=null&&!o.hasOwnProperty(q)&&Be(t,n,q,null,o,tt);for(_t in o)tt=o[_t],lt=a[_t],!o.hasOwnProperty(_t)||tt===lt||tt==null&&lt==null||Be(t,n,_t,tt,o,lt)}function zg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function jx(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var c=a[o],f=c.transferSize,_=c.initiatorType,E=c.duration;if(f&&E&&zg(_)){for(_=0,E=c.responseEnd,o+=1;o<a.length;o++){var I=a[o],$=I.startTime;if($>E)break;var ft=I.transferSize,_t=I.initiatorType;ft&&zg(_t)&&(I=I.responseEnd,_+=ft*(I<E?1:(E-$)/(I-$)))}if(--o,n+=8*(f+_)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Af=null,Rf=null;function Ol(t){return t.nodeType===9?t:t.ownerDocument}function Bg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Pg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Cf(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var wf=null;function Wx(){var t=window.event;return t&&t.type==="popstate"?t===wf?!1:(wf=t,!0):(wf=null,!1)}var Ig=typeof setTimeout=="function"?setTimeout:void 0,qx=typeof clearTimeout=="function"?clearTimeout:void 0,Fg=typeof Promise=="function"?Promise:void 0,Yx=typeof queueMicrotask=="function"?queueMicrotask:typeof Fg<"u"?function(t){return Fg.resolve(null).then(t).catch(Zx)}:Ig;function Zx(t){setTimeout(function(){throw t})}function Aa(t){return t==="head"}function Hg(t,n){var a=n,o=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(c),nr(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")go(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,go(a);for(var f=a.firstChild;f;){var _=f.nextSibling,E=f.nodeName;f[X]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&go(t.ownerDocument.body);a=c}while(a);nr(n)}function Gg(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function Df(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Df(a),rt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Kx(t,n,a,o){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[X])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=si(t.nextSibling),t===null)break}return null}function Qx(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=si(t.nextSibling),t===null))return null;return t}function Vg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=si(t.nextSibling),t===null))return null;return t}function Uf(t){return t.data==="$?"||t.data==="$~"}function Lf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Jx(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function si(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Nf=null;function kg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return si(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Xg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function jg(t,n,a){switch(n=Ol(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function go(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);rt(t)}var ri=new Map,Wg=new Set;function zl(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Zi=K.d;K.d={f:$x,r:ty,D:ey,C:ny,L:iy,m:ay,X:ry,S:sy,M:oy};function $x(){var t=Zi.f(),n=Al();return t||n}function ty(t){var n=j(t);n!==null&&n.tag===5&&n.type==="form"?cm(n):Zi.r(t)}var $s=typeof document>"u"?null:document;function qg(t,n,a){var o=$s;if(o&&typeof n=="string"&&n){var c=cn(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Wg.has(c)||(Wg.add(c),t={rel:t,crossOrigin:a,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),vn(n,"link",t),Dt(n),o.head.appendChild(n)))}}function ey(t){Zi.D(t),qg("dns-prefetch",t,null)}function ny(t,n){Zi.C(t,n),qg("preconnect",t,n)}function iy(t,n,a){Zi.L(t,n,a);var o=$s;if(o&&t&&n){var c='link[rel="preload"][as="'+cn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+cn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+cn(a.imageSizes)+'"]')):c+='[href="'+cn(t)+'"]';var f=c;switch(n){case"style":f=tr(t);break;case"script":f=er(t)}ri.has(f)||(t=x({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),ri.set(f,t),o.querySelector(c)!==null||n==="style"&&o.querySelector(_o(f))||n==="script"&&o.querySelector(vo(f))||(n=o.createElement("link"),vn(n,"link",t),Dt(n),o.head.appendChild(n)))}}function ay(t,n){Zi.m(t,n);var a=$s;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+cn(o)+'"][href="'+cn(t)+'"]',f=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=er(t)}if(!ri.has(f)&&(t=x({rel:"modulepreload",href:t},n),ri.set(f,t),a.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(vo(f)))return}o=a.createElement("link"),vn(o,"link",t),Dt(o),a.head.appendChild(o)}}}function sy(t,n,a){Zi.S(t,n,a);var o=$s;if(o&&t){var c=wt(o).hoistableStyles,f=tr(t);n=n||"default";var _=c.get(f);if(!_){var E={loading:0,preload:null};if(_=o.querySelector(_o(f)))E.loading=5;else{t=x({rel:"stylesheet",href:t,"data-precedence":n},a),(a=ri.get(f))&&Of(t,a);var I=_=o.createElement("link");Dt(I),vn(I,"link",t),I._p=new Promise(function($,ft){I.onload=$,I.onerror=ft}),I.addEventListener("load",function(){E.loading|=1}),I.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Bl(_,n,o)}_={type:"stylesheet",instance:_,count:1,state:E},c.set(f,_)}}}function ry(t,n){Zi.X(t,n);var a=$s;if(a&&t){var o=wt(a).hoistableScripts,c=er(t),f=o.get(c);f||(f=a.querySelector(vo(c)),f||(t=x({src:t,async:!0},n),(n=ri.get(c))&&zf(t,n),f=a.createElement("script"),Dt(f),vn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function oy(t,n){Zi.M(t,n);var a=$s;if(a&&t){var o=wt(a).hoistableScripts,c=er(t),f=o.get(c);f||(f=a.querySelector(vo(c)),f||(t=x({src:t,async:!0,type:"module"},n),(n=ri.get(c))&&zf(t,n),f=a.createElement("script"),Dt(f),vn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function Yg(t,n,a,o){var c=(c=Et.current)?zl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=tr(a.href),a=wt(c).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=tr(a.href);var f=wt(c).hoistableStyles,_=f.get(t);if(_||(c=c.ownerDocument||c,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=c.querySelector(_o(t)))&&!f._p&&(_.instance=f,_.state.loading=5),ri.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ri.set(t,a),f||ly(c,t,a,_.state))),n&&o===null)throw Error(s(528,""));return _}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=er(a),a=wt(c).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function tr(t){return'href="'+cn(t)+'"'}function _o(t){return'link[rel="stylesheet"]['+t+"]"}function Zg(t){return x({},t,{"data-precedence":t.precedence,precedence:null})}function ly(t,n,a,o){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=t.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),vn(n,"link",a),Dt(n),t.head.appendChild(n))}function er(t){return'[src="'+cn(t)+'"]'}function vo(t){return"script[async]"+t}function Kg(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+cn(a.href)+'"]');if(o)return n.instance=o,Dt(o),o;var c=x({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),Dt(o),vn(o,"style",c),Bl(o,a.precedence,t),n.instance=o;case"stylesheet":c=tr(a.href);var f=t.querySelector(_o(c));if(f)return n.state.loading|=4,n.instance=f,Dt(f),f;o=Zg(a),(c=ri.get(c))&&Of(o,c),f=(t.ownerDocument||t).createElement("link"),Dt(f);var _=f;return _._p=new Promise(function(E,I){_.onload=E,_.onerror=I}),vn(f,"link",o),n.state.loading|=4,Bl(f,a.precedence,t),n.instance=f;case"script":return f=er(a.src),(c=t.querySelector(vo(f)))?(n.instance=c,Dt(c),c):(o=a,(c=ri.get(f))&&(o=x({},a),zf(o,c)),t=t.ownerDocument||t,c=t.createElement("script"),Dt(c),vn(c,"link",o),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,Bl(o,a.precedence,t));return n.instance}function Bl(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,f=c,_=0;_<o.length;_++){var E=o[_];if(E.dataset.precedence===n)f=E;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Of(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function zf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Pl=null;function Qg(t,n,a){if(Pl===null){var o=new Map,c=Pl=new Map;c.set(a,o)}else c=Pl,o=c.get(a),o||(o=new Map,c.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[X]||f[We]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var E=o.get(_);E?E.push(f):o.set(_,[f])}}return o}function Jg(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function cy(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function $g(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function uy(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=tr(o.href),f=n.querySelector(_o(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Il.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Dt(f);return}f=n.ownerDocument||n,o=Zg(o),(c=ri.get(c))&&Of(o,c),f=f.createElement("link"),Dt(f);var _=f;_._p=new Promise(function(E,I){_.onload=E,_.onerror=I}),vn(f,"link",o),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Il.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Bf=0;function fy(t,n){return t.stylesheets&&t.count===0&&Hl(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&Hl(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Bf===0&&(Bf=62500*jx());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Hl(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Bf?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(c)}}:null}function Il(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Hl(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Fl=null;function Hl(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Fl=new Map,n.forEach(dy,t),Fl=null,Il.call(t))}function dy(t,n){if(!(n.state.loading&4)){var a=Fl.get(t);if(a)var o=a.get(null);else{a=new Map,Fl.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var _=c[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),o=_)}o&&a.set(null,o)}c=n.instance,_=c.getAttribute("data-precedence"),f=a.get(_)||o,f===o&&a.set(null,c),a.set(_,c),this.count++,o=Il.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var xo={$$typeof:N,Provider:null,Consumer:null,_currentValue:Z,_currentValue2:Z,_threadCount:0};function hy(t,n,a,o,c,f,_,E,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Se(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Se(0),this.hiddenUpdates=Se(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.incompleteTransitions=new Map}function t0(t,n,a,o,c,f,_,E,I,$,ft,_t){return t=new hy(t,n,a,_,I,$,ft,_t,E),n=1,f===!0&&(n|=24),f=Vn(3,null,null,n),t.current=f,f.stateNode=t,n=pu(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},vu(f),t}function e0(t){return t?(t=Ls,t):Ls}function n0(t,n,a,o,c,f){c=e0(c),o.context===null?o.context=c:o.pendingContext=c,o=ma(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=ga(t,o,n),a!==null&&(zn(a,t,n),Kr(a,t,n))}function i0(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Pf(t,n){i0(t,n),(t=t.alternate)&&i0(t,n)}function a0(t){if(t.tag===13||t.tag===31){var n=Za(t,67108864);n!==null&&zn(n,t,67108864),Pf(t,67108864)}}function s0(t){if(t.tag===13||t.tag===31){var n=qn();n=Xa(n);var a=Za(t,n);a!==null&&zn(a,t,n),Pf(t,n)}}var Gl=!0;function py(t,n,a,o){var c=B.T;B.T=null;var f=K.p;try{K.p=2,If(t,n,a,o)}finally{K.p=f,B.T=c}}function my(t,n,a,o){var c=B.T;B.T=null;var f=K.p;try{K.p=8,If(t,n,a,o)}finally{K.p=f,B.T=c}}function If(t,n,a,o){if(Gl){var c=Ff(o);if(c===null)bf(t,n,o,Vl,a),o0(t,o);else if(_y(c,t,n,a,o))o.stopPropagation();else if(o0(t,o),n&4&&-1<gy.indexOf(t)){for(;c!==null;){var f=j(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=Ct(f.pendingLanes);if(_!==0){var E=f;for(E.pendingLanes|=2,E.entangledLanes|=2;_;){var I=1<<31-Jt(_);E.entanglements[1]|=I,_&=~I}Ai(f),(Te&6)===0&&(bl=ht()+500,ho(0))}}break;case 31:case 13:E=Za(f,2),E!==null&&zn(E,f,2),Al(),Pf(f,2)}if(f=Ff(o),f===null&&bf(t,n,o,Vl,a),f===c)break;c=f}c!==null&&o.stopPropagation()}else bf(t,n,o,null,a)}}function Ff(t){return t=Hc(t),Hf(t)}var Vl=null;function Hf(t){if(Vl=null,t=at(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Vl=t,null}function r0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Mt()){case gt:return 2;case Xt:return 8;case Ut:case zt:return 32;case pe:return 268435456;default:return 32}default:return 32}}var Gf=!1,Ra=null,Ca=null,wa=null,yo=new Map,So=new Map,Da=[],gy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function o0(t,n){switch(t){case"focusin":case"focusout":Ra=null;break;case"dragenter":case"dragleave":Ca=null;break;case"mouseover":case"mouseout":wa=null;break;case"pointerover":case"pointerout":yo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":So.delete(n.pointerId)}}function Mo(t,n,a,o,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[c]},n!==null&&(n=j(n),n!==null&&a0(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function _y(t,n,a,o,c){switch(n){case"focusin":return Ra=Mo(Ra,t,n,a,o,c),!0;case"dragenter":return Ca=Mo(Ca,t,n,a,o,c),!0;case"mouseover":return wa=Mo(wa,t,n,a,o,c),!0;case"pointerover":var f=c.pointerId;return yo.set(f,Mo(yo.get(f)||null,t,n,a,o,c)),!0;case"gotpointercapture":return f=c.pointerId,So.set(f,Mo(So.get(f)||null,t,n,a,o,c)),!0}return!1}function l0(t){var n=at(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,ja(t.priority,function(){s0(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,ja(t.priority,function(){s0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function kl(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Ff(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);Fc=o,a.target.dispatchEvent(o),Fc=null}else return n=j(a),n!==null&&a0(n),t.blockedOn=a,!1;n.shift()}return!0}function c0(t,n,a){kl(t)&&a.delete(n)}function vy(){Gf=!1,Ra!==null&&kl(Ra)&&(Ra=null),Ca!==null&&kl(Ca)&&(Ca=null),wa!==null&&kl(wa)&&(wa=null),yo.forEach(c0),So.forEach(c0)}function Xl(t,n){t.blockedOn===n&&(t.blockedOn=null,Gf||(Gf=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,vy)))}var jl=null;function u0(t){jl!==t&&(jl=t,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){jl===t&&(jl=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],c=t[n+2];if(typeof o!="function"){if(Hf(o||a)===null)continue;break}var f=j(a);f!==null&&(t.splice(n,3),n-=3,Iu(f,{pending:!0,data:c,method:a.method,action:o},o,c))}}))}function nr(t){function n(I){return Xl(I,t)}Ra!==null&&Xl(Ra,t),Ca!==null&&Xl(Ca,t),wa!==null&&Xl(wa,t),yo.forEach(n),So.forEach(n);for(var a=0;a<Da.length;a++){var o=Da[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<Da.length&&(a=Da[0],a.blockedOn===null);)l0(a),a.blockedOn===null&&Da.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var c=a[o],f=a[o+1],_=c[hn]||null;if(typeof f=="function")_||u0(a);else if(_){var E=null;if(f&&f.hasAttribute("formAction")){if(c=f,_=f[hn]||null)E=_.formAction;else if(Hf(c)!==null)continue}else E=_.action;typeof E=="function"?a[o+1]=E:(a.splice(o,3),o-=3),u0(a)}}}function f0(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return c=_})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Vf(t){this._internalRoot=t}Wl.prototype.render=Vf.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=qn();n0(a,o,t,n,null,null)},Wl.prototype.unmount=Vf.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;n0(t.current,2,null,t,null,null),Al(),n[Ui]=null}};function Wl(t){this._internalRoot=t}Wl.prototype.unstable_scheduleHydration=function(t){if(t){var n=Nr();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Da.length&&n!==0&&n<Da[a].priority;a++);Da.splice(a,0,t),a===0&&l0(t)}};var d0=e.version;if(d0!=="19.2.8")throw Error(s(527,d0,"19.2.8"));K.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var xy={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ql.isDisabled&&ql.supportsFiber)try{Yt=ql.inject(xy),jt=ql}catch{}}return bo.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,o="",c=xm,f=ym,_=Sm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=t0(t,1,!1,null,null,a,o,null,c,f,_,f0),t[Ui]=n.current,Ef(t),new Vf(n)},bo.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var o=!1,c="",f=xm,_=ym,E=Sm,I=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=t0(t,1,!0,n,a??null,o,c,I,f,_,E,f0),n.context=e0(null),a=n.current,o=qn(),o=Xa(o),c=ma(o),c.callback=null,ga(a,c,o),a=o,n.current.lanes=a,dn(n,a),Ai(n),t[Ui]=n.current,Ef(t),new Wl(n)},bo.version="19.2.8",bo}var M0;function Dy(){if(M0)return jf.exports;M0=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),jf.exports=wy(),jf.exports}var Uy=Dy();const mh=({size:r=14,color:e="currentColor"})=>C.jsxs("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[C.jsx("path",{d:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"}),C.jsx("polyline",{points:"3.27 6.96 12 12.01 20.73 6.96"}),C.jsx("line",{x1:"12",y1:"22.08",x2:"12",y2:"12"})]}),w_=({size:r=14,color:e="currentColor"})=>C.jsxs("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[C.jsx("circle",{cx:"13.5",cy:"6.5",r:".5",fill:e}),C.jsx("circle",{cx:"17.5",cy:"10.5",r:".5",fill:e}),C.jsx("circle",{cx:"8.5",cy:"7.5",r:".5",fill:e}),C.jsx("circle",{cx:"6.5",cy:"12.5",r:".5",fill:e}),C.jsx("path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.92 0 1.7-.72 1.7-1.61 0-.43-.17-.83-.44-1.12-.27-.29-.44-.69-.44-1.12 0-.89.78-1.61 1.7-1.61H16c3.31 0 6-2.69 6-6 0-4.97-4.48-9-10-9z"})]}),D_=({size:r=14,color:e="currentColor"})=>C.jsxs("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[C.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",ry:"2"}),C.jsx("circle",{cx:"8.5",cy:"8.5",r:"1.5"}),C.jsx("polyline",{points:"21 15 16 10 5 21"})]}),gh=({size:r=14,color:e="currentColor",fill:i="none"})=>C.jsx("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:i,stroke:e,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:C.jsx("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})}),Ly=({size:r=14,color:e="currentColor"})=>C.jsxs("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[C.jsx("polyline",{points:"3 6 5 6 21 6"}),C.jsx("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"})]}),Ny=({size:r=14,color:e="currentColor"})=>C.jsxs("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[C.jsx("circle",{cx:"12",cy:"12",r:"10"}),C.jsx("polyline",{points:"12 6 12 12 16 14"})]}),Oy=({size:r=14,color:e="currentColor"})=>C.jsx("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:C.jsx("path",{d:"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"})}),_h=({size:r=14,color:e="currentColor"})=>C.jsxs("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[C.jsx("rect",{x:"3",y:"3",width:"7",height:"7"}),C.jsx("rect",{x:"14",y:"3",width:"7",height:"7"}),C.jsx("rect",{x:"14",y:"14",width:"7",height:"7"}),C.jsx("rect",{x:"3",y:"14",width:"7",height:"7"})]}),vh=({size:r=14,color:e="currentColor"})=>C.jsx("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:C.jsx("polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"})}),zy=({size:r=14,color:e="currentColor"})=>C.jsxs("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[C.jsx("circle",{cx:"11",cy:"11",r:"8"}),C.jsx("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"})]}),By=({size:r=14,color:e="currentColor"})=>C.jsxs("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[C.jsx("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),C.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"})]}),Py=({size:r=14,color:e="currentColor"})=>C.jsx("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:C.jsx("path",{d:"m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"})}),Iy=({size:r=14,color:e="currentColor"})=>C.jsxs("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:e,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[C.jsx("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),C.jsx("polyline",{points:"7 10 12 15 17 10"}),C.jsx("line",{x1:"12",y1:"15",x2:"12",y2:"3"})]}),E0=r=>{let e;const i=new Set,s=(p,v)=>{const x=typeof p=="function"?p(e):p;if(!Object.is(x,e)){const y=e;e=v??(typeof x!="object"||x===null)?x:Object.assign({},e,x),i.forEach(M=>M(e,y))}},l=()=>e,h={setState:s,getState:l,getInitialState:()=>m,subscribe:p=>(i.add(p),()=>i.delete(p))},m=e=r(s,l,h);return h},Fy=(r=>r?E0(r):E0),Hy=r=>r;function Gy(r,e=Hy){const i=Yl.useSyncExternalStore(r.subscribe,Yl.useCallback(()=>e(r.getState()),[r,e]),Yl.useCallback(()=>e(r.getInitialState()),[r,e]));return Yl.useDebugValue(i),i}const b0=r=>{const e=Fy(r),i=s=>Gy(e,s);return Object.assign(i,e),i},xh=(r=>r?b0(r):b0),ka=xh(r=>({activeFilters:{libraryId:"all",category:"all",subCategory:void 0,searchQuery:"",selectedTag:void 0},selectedAssetId:"model-1",selectedAssetType:"model",layoutMode:"three-column",cardZoomScale:1,setSelectedAsset:(e,i)=>r({selectedAssetId:e,selectedAssetType:i}),setSearchQuery:e=>r(i=>({activeFilters:{...i.activeFilters,searchQuery:e}})),setCategory:(e,i)=>r(s=>({activeFilters:{...s.activeFilters,category:e,subCategory:i}})),setLibrary:e=>r(i=>({activeFilters:{...i.activeFilters,libraryId:e}})),setCardZoomScale:e=>r({cardZoomScale:e}),setLayoutMode:e=>r({layoutMode:e})})),Vy=()=>{const{activeFilters:r,setSearchQuery:e}=ka();return C.jsxs("div",{className:"global-search-bar",children:[C.jsx("span",{className:"search-icon",children:C.jsx(zy,{size:14,color:"#64748b"})}),C.jsx("input",{type:"text",className:"global-search-input",placeholder:"搜索模型 / 贴图 / 图片 (Ctrl+K)",value:r.searchQuery,onChange:i=>e(i.target.value)}),C.jsx("span",{className:"search-shortcut",children:"Ctrl+K"})]})},ky=()=>{const{cardZoomScale:r,setCardZoomScale:e}=ka();return C.jsxs("div",{className:"header-tools",children:[C.jsx("button",{className:"header-tool-btn",title:"筛选器",children:"🌪"}),C.jsx("button",{className:"header-tool-btn",title:"网格布局",children:"⊞"}),C.jsx("button",{className:"header-tool-btn",title:"全屏视口",children:"⛶"}),C.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,marginLeft:6},children:[C.jsx("span",{style:{fontSize:10,color:"var(--text-sub)"},children:"—"}),C.jsx("input",{type:"range",min:"0.6",max:"1.4",step:"0.1",value:r,onChange:i=>e(parseFloat(i.target.value)),style:{width:60,accentColor:"var(--accent-blue)",cursor:"pointer"}}),C.jsx("span",{style:{fontSize:10,color:"var(--text-sub)"},children:"＋"})]})]})},Xy=xh(r=>({theme:"dark",toggleTheme:()=>r(e=>{const i=e.theme==="dark"?"light":"dark";return document.documentElement.setAttribute("data-theme",i),{theme:i}})})),jy=()=>{const{theme:r,toggleTheme:e}=Xy();return C.jsxs("header",{className:"app-header",children:[C.jsx("div",{className:"header-left",children:C.jsxs("div",{className:"app-title-group",children:[C.jsx("div",{className:"app-logo-icon",children:C.jsx(mh,{size:14,color:"#ffffff"})}),C.jsx("span",{className:"app-title",children:"3D 素材管理器"}),C.jsx("span",{className:"app-version",children:"v1.0.0"})]})}),C.jsxs("div",{className:"header-center",children:[C.jsx(Vy,{}),C.jsx(ky,{})]}),C.jsxs("div",{className:"header-right",children:[C.jsx("button",{className:"header-tool-btn",title:r==="dark"?"切换至浅色主题":"切换至深色主题",onClick:e,children:r==="dark"?"☀️":"🌙"}),C.jsxs("div",{className:"window-controls",children:[C.jsx("button",{className:"window-btn",title:"最小化",children:"—"}),C.jsx("button",{className:"window-btn",title:"最大化",children:"口"}),C.jsx("button",{className:"window-btn close",title:"关闭窗口",children:"✕"})]})]})]})},Wy=()=>C.jsxs("button",{className:"import-btn",onClick:()=>alert("触发本地 3D/贴图素材导入流程"),children:[C.jsx(By,{size:14,color:"#ffffff"}),C.jsx("span",{children:"导入素材"})]}),qy=()=>{const{activeFilters:r,setLibrary:e}=ka(),i=[{id:"all",name:"全部素材",count:"24,532",icon:C.jsx(Py,{size:14})},{id:"recent",name:"最近使用",count:"256",icon:C.jsx(Ny,{size:14})},{id:"favorites",name:"收藏夹",count:"128",icon:C.jsx(gh,{size:14,fill:"#f59e0b",color:"#f59e0b"})},{id:"trash",name:"回收站",count:"36",icon:C.jsx(Ly,{size:14})}];return C.jsxs("div",{className:"sidebar-section",children:[C.jsx("div",{className:"sidebar-section-title",children:C.jsx("span",{children:"资源库"})}),i.map(s=>C.jsxs("div",{className:`nav-item ${r.libraryId===s.id?"active":""}`,onClick:()=>e(s.id),children:[C.jsxs("div",{className:"nav-item-left",children:[C.jsx("span",{style:{display:"flex",alignItems:"center"},children:s.icon}),C.jsx("span",{children:s.name})]}),C.jsx("span",{className:"nav-item-count",children:s.count})]},s.id))]})},Yy=()=>{const{activeFilters:r,setCategory:e}=ka(),i=[{id:"model",name:"3D 模型",count:"6,432",icon:C.jsx(mh,{size:14,color:"#3b82f6"}),children:[{name:"建筑",count:"1,246"},{name:"家具",count:"1,053"},{name:"道具",count:"2,153"},{name:"车辆",count:"542"},{name:"人物",count:"1,438"}]},{id:"material",name:"贴图材质",count:"8,653",icon:C.jsx(w_,{size:14,color:"#10b981"}),children:[{name:"PBR 材质",count:"3,254"},{name:"纹理贴图",count:"5,399"}]},{id:"image",name:"图片素材",count:"9,447",icon:C.jsx(D_,{size:14,color:"#8b5cf6"}),children:[{name:"HDRI",count:"1,246"},{name:"场景图",count:"4,325"},{name:"参考图",count:"3,876"}]}];return C.jsxs("div",{className:"sidebar-section",children:[C.jsx("div",{className:"sidebar-section-title",children:C.jsx("span",{children:"分类"})}),i.map(s=>C.jsxs("div",{children:[C.jsxs("div",{className:`nav-item ${r.category===s.id&&!r.subCategory?"active":""}`,onClick:()=>e(s.id),children:[C.jsxs("div",{className:"nav-item-left",children:[C.jsx("span",{style:{display:"flex",alignItems:"center"},children:s.icon}),C.jsx("span",{children:s.name})]}),C.jsx("span",{className:"nav-item-count",children:s.count})]}),s.children.map(l=>C.jsxs("div",{className:`nav-item category-subitem ${r.category===s.id&&r.subCategory===l.name?"active":""}`,onClick:()=>e(s.id,l.name),children:[C.jsxs("div",{className:"nav-item-left",children:[C.jsx(Oy,{size:12,color:"#64748b"}),C.jsx("span",{children:l.name})]}),C.jsx("span",{className:"nav-item-count",children:l.count})]},l.name))]},s.id))]})},Zy=()=>{const r=[{name:"现代",count:"1,245"},{name:"工业风",count:"896"},{name:"室内",count:"2,153"},{name:"室外",count:"2,654"},{name:"木质",count:"1,856"},{name:"金属",count:"1,365"},{name:"科幻",count:"542"},{name:"自然",count:"3,256"}];return C.jsxs("div",{className:"sidebar-section",children:[C.jsxs("div",{className:"sidebar-section-title",children:[C.jsx("span",{children:"标签"}),C.jsx("span",{children:"^"})]}),C.jsxs("div",{className:"tag-cloud",children:[r.map(e=>C.jsxs("div",{className:"tag-chip",children:[C.jsx("span",{children:e.name}),C.jsx("span",{className:"tag-count",children:e.count})]},e.name)),C.jsx("div",{className:"tag-chip",style:{borderStyle:"dashed"},title:"添加新标签",children:C.jsx("span",{children:"＋"})})]})]})},Ky=()=>C.jsxs("div",{className:"storage-widget",children:[C.jsxs("div",{className:"storage-info",children:[C.jsx("span",{children:"存储空间"}),C.jsx("span",{children:"512 GB / 2 TB"})]}),C.jsx("div",{className:"storage-progress-bar",children:C.jsx("div",{className:"storage-progress-fill"})})]}),Qy=()=>C.jsxs("aside",{className:"left-sidebar",children:[C.jsx(Wy,{}),C.jsx(qy,{}),C.jsx(Yy,{}),C.jsx(Zy,{}),C.jsx(Ky,{})]});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yh="170",Jy=0,T0=1,$y=2,U_=1,tS=2,ea=3,Ga=0,Fn=1,na=2,Fa=0,vr=1,A0=2,R0=3,C0=4,eS=5,gs=100,nS=101,iS=102,aS=103,sS=104,rS=200,oS=201,lS=202,cS=203,Rd=204,Cd=205,uS=206,fS=207,dS=208,hS=209,pS=210,mS=211,gS=212,_S=213,vS=214,wd=0,Dd=1,Ud=2,Sr=3,Ld=4,Nd=5,Od=6,zd=7,L_=0,xS=1,yS=2,Ha=0,SS=1,MS=2,ES=3,bS=4,TS=5,AS=6,RS=7,N_=300,Mr=301,Er=302,Bd=303,Pd=304,Dc=306,Id=1e3,vs=1001,Fd=1002,yi=1003,CS=1004,Zl=1005,Ci=1006,Zf=1007,xs=1008,ra=1009,O_=1010,z_=1011,Oo=1012,Sh=1013,Ss=1014,ia=1015,zo=1016,Mh=1017,Eh=1018,br=1020,B_=35902,P_=1021,I_=1022,xi=1023,F_=1024,H_=1025,xr=1026,Tr=1027,G_=1028,bh=1029,V_=1030,Th=1031,Ah=1033,vc=33776,xc=33777,yc=33778,Sc=33779,Hd=35840,Gd=35841,Vd=35842,kd=35843,Xd=36196,jd=37492,Wd=37496,qd=37808,Yd=37809,Zd=37810,Kd=37811,Qd=37812,Jd=37813,$d=37814,th=37815,eh=37816,nh=37817,ih=37818,ah=37819,sh=37820,rh=37821,Mc=36492,oh=36494,lh=36495,k_=36283,ch=36284,uh=36285,fh=36286,wS=3200,DS=3201,X_=0,US=1,Ia="",li="srgb",Rr="srgb-linear",Uc="linear",Ie="srgb",ir=7680,w0=519,LS=512,NS=513,OS=514,j_=515,zS=516,BS=517,PS=518,IS=519,D0=35044,U0="300 es",aa=2e3,bc=2001;class Cr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kf=Math.PI/180,dh=180/Math.PI;function Bo(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Tn[r&255]+Tn[r>>8&255]+Tn[r>>16&255]+Tn[r>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[i&63|128]+Tn[i>>8&255]+"-"+Tn[i>>16&255]+Tn[i>>24&255]+Tn[s&255]+Tn[s>>8&255]+Tn[s>>16&255]+Tn[s>>24&255]).toLowerCase()}function Pn(r,e,i){return Math.max(e,Math.min(i,r))}function FS(r,e){return(r%e+e)%e}function Qf(r,e,i){return(1-i)*r+i*e}function To(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Bn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Ae{constructor(e=0,i=0){Ae.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Pn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,d=this.y-e.y;return this.x=u*s-d*l+e.x,this.y=u*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oe{constructor(e,i,s,l,u,d,h,m,p){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,m,p)}set(e,i,s,l,u,d,h,m,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=u,v[5]=m,v[6]=s,v[7]=d,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[3],m=s[6],p=s[1],v=s[4],x=s[7],y=s[2],M=s[5],b=s[8],A=l[0],S=l[3],g=l[6],P=l[1],N=l[4],D=l[7],Q=l[2],F=l[5],z=l[8];return u[0]=d*A+h*P+m*Q,u[3]=d*S+h*N+m*F,u[6]=d*g+h*D+m*z,u[1]=p*A+v*P+x*Q,u[4]=p*S+v*N+x*F,u[7]=p*g+v*D+x*z,u[2]=y*A+M*P+b*Q,u[5]=y*S+M*N+b*F,u[8]=y*g+M*D+b*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],p=e[7],v=e[8];return i*d*v-i*h*p-s*u*v+s*h*m+l*u*p-l*d*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],p=e[7],v=e[8],x=v*d-h*p,y=h*m-v*u,M=p*u-d*m,b=i*x+s*y+l*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/b;return e[0]=x*A,e[1]=(l*p-v*s)*A,e[2]=(h*s-l*d)*A,e[3]=y*A,e[4]=(v*i-l*m)*A,e[5]=(l*u-h*i)*A,e[6]=M*A,e[7]=(s*m-p*i)*A,e[8]=(d*i-s*u)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,d,h){const m=Math.cos(u),p=Math.sin(u);return this.set(s*m,s*p,-s*(m*d+p*h)+d+e,-l*p,l*m,-l*(-p*d+m*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(Jf.makeScale(e,i)),this}rotate(e){return this.premultiply(Jf.makeRotation(-e)),this}translate(e,i){return this.premultiply(Jf.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Jf=new oe;function W_(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Tc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function HS(){const r=Tc("canvas");return r.style.display="block",r}const L0={};function Uo(r){r in L0||(L0[r]=!0,console.warn(r))}function GS(r,e,i){return new Promise(function(s,l){function u(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}function VS(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function kS(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Me={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(r,e,i){return this.enabled===!1||e===i||!e||!i||(this.spaces[e].transfer===Ie&&(r.r=sa(r.r),r.g=sa(r.g),r.b=sa(r.b)),this.spaces[e].primaries!==this.spaces[i].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Ie&&(r.r=yr(r.r),r.g=yr(r.g),r.b=yr(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ia?Uc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,i){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function sa(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function yr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const N0=[.64,.33,.3,.6,.15,.06],O0=[.2126,.7152,.0722],z0=[.3127,.329],B0=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),P0=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Me.define({[Rr]:{primaries:N0,whitePoint:z0,transfer:Uc,toXYZ:B0,fromXYZ:P0,luminanceCoefficients:O0,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:N0,whitePoint:z0,transfer:Ie,toXYZ:B0,fromXYZ:P0,luminanceCoefficients:O0,outputColorSpaceConfig:{drawingBufferColorSpace:li}}});let ar;class XS{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ar===void 0&&(ar=Tc("canvas")),ar.width=e.width,ar.height=e.height;const s=ar.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ar}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Tc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=sa(u[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(sa(i[s]/255)*255):i[s]=sa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jS=0;class q_{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jS++}),this.uuid=Bo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push($f(l[d].image)):u.push($f(l[d]))}else u=$f(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function $f(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?XS.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let WS=0;class Hn extends Cr{constructor(e=Hn.DEFAULT_IMAGE,i=Hn.DEFAULT_MAPPING,s=vs,l=vs,u=Ci,d=xs,h=xi,m=ra,p=Hn.DEFAULT_ANISOTROPY,v=Ia){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:WS++}),this.uuid=Bo(),this.name="",this.source=new q_(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==N_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Id:e.x=e.x-Math.floor(e.x);break;case vs:e.x=e.x<0?0:1;break;case Fd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Id:e.y=e.y-Math.floor(e.y);break;case vs:e.y=e.y<0?0:1;break;case Fd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=N_;Hn.DEFAULT_ANISOTROPY=1;class Ze{constructor(e=0,i=0,s=0,l=1){Ze.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const m=e.elements,p=m[0],v=m[4],x=m[8],y=m[1],M=m[5],b=m[9],A=m[2],S=m[6],g=m[10];if(Math.abs(v-y)<.01&&Math.abs(x-A)<.01&&Math.abs(b-S)<.01){if(Math.abs(v+y)<.1&&Math.abs(x+A)<.1&&Math.abs(b+S)<.1&&Math.abs(p+M+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(p+1)/2,D=(M+1)/2,Q=(g+1)/2,F=(v+y)/4,z=(x+A)/4,V=(b+S)/4;return N>D&&N>Q?N<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(N),l=F/s,u=z/s):D>Q?D<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(D),s=F/l,u=V/l):Q<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(Q),s=z/u,l=V/u),this.set(s,l,u,i),this}let P=Math.sqrt((S-b)*(S-b)+(x-A)*(x-A)+(y-v)*(y-v));return Math.abs(P)<.001&&(P=1),this.x=(S-b)/P,this.y=(x-A)/P,this.z=(y-v)/P,this.w=Math.acos((p+M+g-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qS extends Cr{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new Ze(0,0,e,i),this.scissorTest=!1,this.viewport=new Ze(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const u=new Hn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);u.flipY=!1,u.generateMipmaps=s.generateMipmaps,u.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=u.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new q_(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ms extends qS{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Y_ extends Hn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=yi,this.minFilter=yi,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class YS extends Hn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=yi,this.minFilter=yi,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Po{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,d,h){let m=s[l+0],p=s[l+1],v=s[l+2],x=s[l+3];const y=u[d+0],M=u[d+1],b=u[d+2],A=u[d+3];if(h===0){e[i+0]=m,e[i+1]=p,e[i+2]=v,e[i+3]=x;return}if(h===1){e[i+0]=y,e[i+1]=M,e[i+2]=b,e[i+3]=A;return}if(x!==A||m!==y||p!==M||v!==b){let S=1-h;const g=m*y+p*M+v*b+x*A,P=g>=0?1:-1,N=1-g*g;if(N>Number.EPSILON){const Q=Math.sqrt(N),F=Math.atan2(Q,g*P);S=Math.sin(S*F)/Q,h=Math.sin(h*F)/Q}const D=h*P;if(m=m*S+y*D,p=p*S+M*D,v=v*S+b*D,x=x*S+A*D,S===1-h){const Q=1/Math.sqrt(m*m+p*p+v*v+x*x);m*=Q,p*=Q,v*=Q,x*=Q}}e[i]=m,e[i+1]=p,e[i+2]=v,e[i+3]=x}static multiplyQuaternionsFlat(e,i,s,l,u,d){const h=s[l],m=s[l+1],p=s[l+2],v=s[l+3],x=u[d],y=u[d+1],M=u[d+2],b=u[d+3];return e[i]=h*b+v*x+m*M-p*y,e[i+1]=m*b+v*y+p*x-h*M,e[i+2]=p*b+v*M+h*y-m*x,e[i+3]=v*b-h*x-m*y-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,d=e._order,h=Math.cos,m=Math.sin,p=h(s/2),v=h(l/2),x=h(u/2),y=m(s/2),M=m(l/2),b=m(u/2);switch(d){case"XYZ":this._x=y*v*x+p*M*b,this._y=p*M*x-y*v*b,this._z=p*v*b+y*M*x,this._w=p*v*x-y*M*b;break;case"YXZ":this._x=y*v*x+p*M*b,this._y=p*M*x-y*v*b,this._z=p*v*b-y*M*x,this._w=p*v*x+y*M*b;break;case"ZXY":this._x=y*v*x-p*M*b,this._y=p*M*x+y*v*b,this._z=p*v*b+y*M*x,this._w=p*v*x-y*M*b;break;case"ZYX":this._x=y*v*x-p*M*b,this._y=p*M*x+y*v*b,this._z=p*v*b-y*M*x,this._w=p*v*x+y*M*b;break;case"YZX":this._x=y*v*x+p*M*b,this._y=p*M*x+y*v*b,this._z=p*v*b-y*M*x,this._w=p*v*x-y*M*b;break;case"XZY":this._x=y*v*x-p*M*b,this._y=p*M*x-y*v*b,this._z=p*v*b+y*M*x,this._w=p*v*x+y*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],d=i[1],h=i[5],m=i[9],p=i[2],v=i[6],x=i[10],y=s+h+x;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(v-m)*M,this._y=(u-p)*M,this._z=(d-l)*M}else if(s>h&&s>x){const M=2*Math.sqrt(1+s-h-x);this._w=(v-m)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(u+p)/M}else if(h>x){const M=2*Math.sqrt(1+h-s-x);this._w=(u-p)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(m+v)/M}else{const M=2*Math.sqrt(1+x-s-h);this._w=(d-l)/M,this._x=(u+p)/M,this._y=(m+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pn(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,d=e._w,h=i._x,m=i._y,p=i._z,v=i._w;return this._x=s*v+d*h+l*p-u*m,this._y=l*v+d*m+u*h-s*p,this._z=u*v+d*p+s*m-l*h,this._w=d*v-s*h-l*m-u*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,u=this._z,d=this._w;let h=d*e._w+s*e._x+l*e._y+u*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=l,this._z=u,this;const m=1-h*h;if(m<=Number.EPSILON){const M=1-i;return this._w=M*d+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*u+i*this._z,this.normalize(),this}const p=Math.sqrt(m),v=Math.atan2(p,h),x=Math.sin((1-i)*v)/p,y=Math.sin(i*v)/p;return this._w=d*x+this._w*y,this._x=s*x+this._x*y,this._y=l*x+this._y*y,this._z=u*x+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class nt{constructor(e=0,i=0,s=0){nt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(I0.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(I0.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,d=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,d=e.y,h=e.z,m=e.w,p=2*(d*l-h*s),v=2*(h*i-u*l),x=2*(u*s-d*i);return this.x=i+m*p+d*x-h*v,this.y=s+m*v+h*p-u*x,this.z=l+m*x+u*v-d*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-u*h,this.y=u*d-s*m,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return td.copy(this).projectOnVector(e),this.sub(td)}reflect(e){return this.sub(td.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Pn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const td=new nt,I0=new Po;class Io{constructor(e=new nt(1/0,1/0,1/0),i=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(mi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(mi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=mi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=u.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,mi):mi.fromBufferAttribute(u,d),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kl.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Kl.copy(s.boundingBox)),Kl.applyMatrix4(e.matrixWorld),this.union(Kl)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ao),Ql.subVectors(this.max,Ao),sr.subVectors(e.a,Ao),rr.subVectors(e.b,Ao),or.subVectors(e.c,Ao),La.subVectors(rr,sr),Na.subVectors(or,rr),ls.subVectors(sr,or);let i=[0,-La.z,La.y,0,-Na.z,Na.y,0,-ls.z,ls.y,La.z,0,-La.x,Na.z,0,-Na.x,ls.z,0,-ls.x,-La.y,La.x,0,-Na.y,Na.x,0,-ls.y,ls.x,0];return!ed(i,sr,rr,or,Ql)||(i=[1,0,0,0,1,0,0,0,1],!ed(i,sr,rr,or,Ql))?!1:(Jl.crossVectors(La,Na),i=[Jl.x,Jl.y,Jl.z],ed(i,sr,rr,or,Ql))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ki=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],mi=new nt,Kl=new Io,sr=new nt,rr=new nt,or=new nt,La=new nt,Na=new nt,ls=new nt,Ao=new nt,Ql=new nt,Jl=new nt,cs=new nt;function ed(r,e,i,s,l){for(let u=0,d=r.length-3;u<=d;u+=3){cs.fromArray(r,u);const h=l.x*Math.abs(cs.x)+l.y*Math.abs(cs.y)+l.z*Math.abs(cs.z),m=e.dot(cs),p=i.dot(cs),v=s.dot(cs);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>h)return!1}return!0}const ZS=new Io,Ro=new nt,nd=new nt;class Lc{constructor(e=new nt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):ZS.setFromPoints(e).getCenter(s);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ro.subVectors(e,this.center);const i=Ro.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ro,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ro.copy(e.center).add(nd)),this.expandByPoint(Ro.copy(e.center).sub(nd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Qi=new nt,id=new nt,$l=new nt,Oa=new nt,ad=new nt,tc=new nt,sd=new nt;class Z_{constructor(e=new nt,i=new nt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Qi.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,i),Qi.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){id.copy(e).add(i).multiplyScalar(.5),$l.copy(i).sub(e).normalize(),Oa.copy(this.origin).sub(id);const u=e.distanceTo(i)*.5,d=-this.direction.dot($l),h=Oa.dot(this.direction),m=-Oa.dot($l),p=Oa.lengthSq(),v=Math.abs(1-d*d);let x,y,M,b;if(v>0)if(x=d*m-h,y=d*h-m,b=u*v,x>=0)if(y>=-b)if(y<=b){const A=1/v;x*=A,y*=A,M=x*(x+d*y+2*h)+y*(d*x+y+2*m)+p}else y=u,x=Math.max(0,-(d*y+h)),M=-x*x+y*(y+2*m)+p;else y=-u,x=Math.max(0,-(d*y+h)),M=-x*x+y*(y+2*m)+p;else y<=-b?(x=Math.max(0,-(-d*u+h)),y=x>0?-u:Math.min(Math.max(-u,-m),u),M=-x*x+y*(y+2*m)+p):y<=b?(x=0,y=Math.min(Math.max(-u,-m),u),M=y*(y+2*m)+p):(x=Math.max(0,-(d*u+h)),y=x>0?u:Math.min(Math.max(-u,-m),u),M=-x*x+y*(y+2*m)+p);else y=d>0?-u:u,x=Math.max(0,-(d*y+h)),M=-x*x+y*(y+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,x),l&&l.copy(id).addScaledVector($l,y),M}intersectSphere(e,i){Qi.subVectors(e.center,this.origin);const s=Qi.dot(this.direction),l=Qi.dot(Qi)-s*s,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=s-d,m=s+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,d,h,m;const p=1/this.direction.x,v=1/this.direction.y,x=1/this.direction.z,y=this.origin;return p>=0?(s=(e.min.x-y.x)*p,l=(e.max.x-y.x)*p):(s=(e.max.x-y.x)*p,l=(e.min.x-y.x)*p),v>=0?(u=(e.min.y-y.y)*v,d=(e.max.y-y.y)*v):(u=(e.max.y-y.y)*v,d=(e.min.y-y.y)*v),s>d||u>l||((u>s||isNaN(s))&&(s=u),(d<l||isNaN(l))&&(l=d),x>=0?(h=(e.min.z-y.z)*x,m=(e.max.z-y.z)*x):(h=(e.max.z-y.z)*x,m=(e.min.z-y.z)*x),s>m||h>l)||((h>s||s!==s)&&(s=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,i,s,l,u){ad.subVectors(i,e),tc.subVectors(s,e),sd.crossVectors(ad,tc);let d=this.direction.dot(sd),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Oa.subVectors(this.origin,e);const m=h*this.direction.dot(tc.crossVectors(Oa,tc));if(m<0)return null;const p=h*this.direction.dot(ad.cross(Oa));if(p<0||m+p>d)return null;const v=-h*Oa.dot(sd);return v<0?null:this.at(v/d,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(e,i,s,l,u,d,h,m,p,v,x,y,M,b,A,S){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,m,p,v,x,y,M,b,A,S)}set(e,i,s,l,u,d,h,m,p,v,x,y,M,b,A,S){const g=this.elements;return g[0]=e,g[4]=i,g[8]=s,g[12]=l,g[1]=u,g[5]=d,g[9]=h,g[13]=m,g[2]=p,g[6]=v,g[10]=x,g[14]=y,g[3]=M,g[7]=b,g[11]=A,g[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/lr.setFromMatrixColumn(e,0).length(),u=1/lr.setFromMatrixColumn(e,1).length(),d=1/lr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,d=Math.cos(s),h=Math.sin(s),m=Math.cos(l),p=Math.sin(l),v=Math.cos(u),x=Math.sin(u);if(e.order==="XYZ"){const y=d*v,M=d*x,b=h*v,A=h*x;i[0]=m*v,i[4]=-m*x,i[8]=p,i[1]=M+b*p,i[5]=y-A*p,i[9]=-h*m,i[2]=A-y*p,i[6]=b+M*p,i[10]=d*m}else if(e.order==="YXZ"){const y=m*v,M=m*x,b=p*v,A=p*x;i[0]=y+A*h,i[4]=b*h-M,i[8]=d*p,i[1]=d*x,i[5]=d*v,i[9]=-h,i[2]=M*h-b,i[6]=A+y*h,i[10]=d*m}else if(e.order==="ZXY"){const y=m*v,M=m*x,b=p*v,A=p*x;i[0]=y-A*h,i[4]=-d*x,i[8]=b+M*h,i[1]=M+b*h,i[5]=d*v,i[9]=A-y*h,i[2]=-d*p,i[6]=h,i[10]=d*m}else if(e.order==="ZYX"){const y=d*v,M=d*x,b=h*v,A=h*x;i[0]=m*v,i[4]=b*p-M,i[8]=y*p+A,i[1]=m*x,i[5]=A*p+y,i[9]=M*p-b,i[2]=-p,i[6]=h*m,i[10]=d*m}else if(e.order==="YZX"){const y=d*m,M=d*p,b=h*m,A=h*p;i[0]=m*v,i[4]=A-y*x,i[8]=b*x+M,i[1]=x,i[5]=d*v,i[9]=-h*v,i[2]=-p*v,i[6]=M*x+b,i[10]=y-A*x}else if(e.order==="XZY"){const y=d*m,M=d*p,b=h*m,A=h*p;i[0]=m*v,i[4]=-x,i[8]=p*v,i[1]=y*x+A,i[5]=d*v,i[9]=M*x-b,i[2]=b*x-M,i[6]=h*v,i[10]=A*x+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(KS,e,QS)}lookAt(e,i,s){const l=this.elements;return Yn.subVectors(e,i),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),za.crossVectors(s,Yn),za.lengthSq()===0&&(Math.abs(s.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),za.crossVectors(s,Yn)),za.normalize(),ec.crossVectors(Yn,za),l[0]=za.x,l[4]=ec.x,l[8]=Yn.x,l[1]=za.y,l[5]=ec.y,l[9]=Yn.y,l[2]=za.z,l[6]=ec.z,l[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[4],m=s[8],p=s[12],v=s[1],x=s[5],y=s[9],M=s[13],b=s[2],A=s[6],S=s[10],g=s[14],P=s[3],N=s[7],D=s[11],Q=s[15],F=l[0],z=l[4],V=l[8],U=l[12],w=l[1],H=l[5],ot=l[9],st=l[13],dt=l[2],mt=l[6],B=l[10],K=l[14],Z=l[3],St=l[7],bt=l[11],O=l[15];return u[0]=d*F+h*w+m*dt+p*Z,u[4]=d*z+h*H+m*mt+p*St,u[8]=d*V+h*ot+m*B+p*bt,u[12]=d*U+h*st+m*K+p*O,u[1]=v*F+x*w+y*dt+M*Z,u[5]=v*z+x*H+y*mt+M*St,u[9]=v*V+x*ot+y*B+M*bt,u[13]=v*U+x*st+y*K+M*O,u[2]=b*F+A*w+S*dt+g*Z,u[6]=b*z+A*H+S*mt+g*St,u[10]=b*V+A*ot+S*B+g*bt,u[14]=b*U+A*st+S*K+g*O,u[3]=P*F+N*w+D*dt+Q*Z,u[7]=P*z+N*H+D*mt+Q*St,u[11]=P*V+N*ot+D*B+Q*bt,u[15]=P*U+N*st+D*K+Q*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],d=e[1],h=e[5],m=e[9],p=e[13],v=e[2],x=e[6],y=e[10],M=e[14],b=e[3],A=e[7],S=e[11],g=e[15];return b*(+u*m*x-l*p*x-u*h*y+s*p*y+l*h*M-s*m*M)+A*(+i*m*M-i*p*y+u*d*y-l*d*M+l*p*v-u*m*v)+S*(+i*p*x-i*h*M-u*d*x+s*d*M+u*h*v-s*p*v)+g*(-l*h*v-i*m*x+i*h*y+l*d*x-s*d*y+s*m*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],p=e[7],v=e[8],x=e[9],y=e[10],M=e[11],b=e[12],A=e[13],S=e[14],g=e[15],P=x*S*p-A*y*p+A*m*M-h*S*M-x*m*g+h*y*g,N=b*y*p-v*S*p-b*m*M+d*S*M+v*m*g-d*y*g,D=v*A*p-b*x*p+b*h*M-d*A*M-v*h*g+d*x*g,Q=b*x*m-v*A*m-b*h*y+d*A*y+v*h*S-d*x*S,F=i*P+s*N+l*D+u*Q;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/F;return e[0]=P*z,e[1]=(A*y*u-x*S*u-A*l*M+s*S*M+x*l*g-s*y*g)*z,e[2]=(h*S*u-A*m*u+A*l*p-s*S*p-h*l*g+s*m*g)*z,e[3]=(x*m*u-h*y*u-x*l*p+s*y*p+h*l*M-s*m*M)*z,e[4]=N*z,e[5]=(v*S*u-b*y*u+b*l*M-i*S*M-v*l*g+i*y*g)*z,e[6]=(b*m*u-d*S*u-b*l*p+i*S*p+d*l*g-i*m*g)*z,e[7]=(d*y*u-v*m*u+v*l*p-i*y*p-d*l*M+i*m*M)*z,e[8]=D*z,e[9]=(b*x*u-v*A*u-b*s*M+i*A*M+v*s*g-i*x*g)*z,e[10]=(d*A*u-b*h*u+b*s*p-i*A*p-d*s*g+i*h*g)*z,e[11]=(v*h*u-d*x*u-v*s*p+i*x*p+d*s*M-i*h*M)*z,e[12]=Q*z,e[13]=(v*A*l-b*x*l+b*s*y-i*A*y-v*s*S+i*x*S)*z,e[14]=(b*h*l-d*A*l-b*s*m+i*A*m+d*s*S-i*h*S)*z,e[15]=(d*x*l-v*h*l+v*s*m-i*x*m-d*s*y+i*h*y)*z,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,d=e.x,h=e.y,m=e.z,p=u*d,v=u*h;return this.set(p*d+s,p*h-l*m,p*m+l*h,0,p*h+l*m,v*h+s,v*m-l*d,0,p*m-l*h,v*m+l*d,u*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,d){return this.set(1,s,u,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,d=i._y,h=i._z,m=i._w,p=u+u,v=d+d,x=h+h,y=u*p,M=u*v,b=u*x,A=d*v,S=d*x,g=h*x,P=m*p,N=m*v,D=m*x,Q=s.x,F=s.y,z=s.z;return l[0]=(1-(A+g))*Q,l[1]=(M+D)*Q,l[2]=(b-N)*Q,l[3]=0,l[4]=(M-D)*F,l[5]=(1-(y+g))*F,l[6]=(S+P)*F,l[7]=0,l[8]=(b+N)*z,l[9]=(S-P)*z,l[10]=(1-(y+A))*z,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let u=lr.set(l[0],l[1],l[2]).length();const d=lr.set(l[4],l[5],l[6]).length(),h=lr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],gi.copy(this);const p=1/u,v=1/d,x=1/h;return gi.elements[0]*=p,gi.elements[1]*=p,gi.elements[2]*=p,gi.elements[4]*=v,gi.elements[5]*=v,gi.elements[6]*=v,gi.elements[8]*=x,gi.elements[9]*=x,gi.elements[10]*=x,i.setFromRotationMatrix(gi),s.x=u,s.y=d,s.z=h,this}makePerspective(e,i,s,l,u,d,h=aa){const m=this.elements,p=2*u/(i-e),v=2*u/(s-l),x=(i+e)/(i-e),y=(s+l)/(s-l);let M,b;if(h===aa)M=-(d+u)/(d-u),b=-2*d*u/(d-u);else if(h===bc)M=-d/(d-u),b=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=p,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=v,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=b,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,u,d,h=aa){const m=this.elements,p=1/(i-e),v=1/(s-l),x=1/(d-u),y=(i+e)*p,M=(s+l)*v;let b,A;if(h===aa)b=(d+u)*x,A=-2*x;else if(h===bc)b=u*x,A=-1*x;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=2*p,m[4]=0,m[8]=0,m[12]=-y,m[1]=0,m[5]=2*v,m[9]=0,m[13]=-M,m[2]=0,m[6]=0,m[10]=A,m[14]=-b,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const lr=new nt,gi=new je,KS=new nt(0,0,0),QS=new nt(1,1,1),za=new nt,ec=new nt,Yn=new nt,F0=new je,H0=new Po;class Di{constructor(e=0,i=0,s=0,l=Di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],d=l[4],h=l[8],m=l[1],p=l[5],v=l[9],x=l[2],y=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Pn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Pn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-x,u),this._z=0);break;case"ZXY":this._x=Math.asin(Pn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-x,M),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-Pn(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(Pn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-x,u)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Pn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return F0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(F0,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return H0.setFromEuler(this),this.setFromQuaternion(H0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Di.DEFAULT_ORDER="XYZ";class K_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let JS=0;const G0=new nt,cr=new Po,Ji=new je,nc=new nt,Co=new nt,$S=new nt,tM=new Po,V0=new nt(1,0,0),k0=new nt(0,1,0),X0=new nt(0,0,1),j0={type:"added"},eM={type:"removed"},ur={type:"childadded",child:null},rd={type:"childremoved",child:null};class xn extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:JS++}),this.uuid=Bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const e=new nt,i=new Di,s=new Po,l=new nt(1,1,1);function u(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new je},normalMatrix:{value:new oe}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new K_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return cr.setFromAxisAngle(e,i),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,i){return cr.setFromAxisAngle(e,i),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(V0,e)}rotateY(e){return this.rotateOnAxis(k0,e)}rotateZ(e){return this.rotateOnAxis(X0,e)}translateOnAxis(e,i){return G0.copy(e).applyQuaternion(this.quaternion),this.position.add(G0.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(V0,e)}translateY(e){return this.translateOnAxis(k0,e)}translateZ(e){return this.translateOnAxis(X0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?nc.copy(e):nc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Co,nc,this.up):Ji.lookAt(nc,Co,this.up),this.quaternion.setFromRotationMatrix(Ji),l&&(Ji.extractRotation(l.matrixWorld),cr.setFromRotationMatrix(Ji),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(j0),ur.child=e,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(eM),rd.child=e,this.dispatchEvent(rd),rd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(j0),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,e,$S),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,tM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function u(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const x=m[p];u(e.shapes,x)}else u(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(u(e.materials,this.material[m]));l.material=h}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(u(e.animations,m))}}if(i){const h=d(e.geometries),m=d(e.materials),p=d(e.textures),v=d(e.images),x=d(e.shapes),y=d(e.skeletons),M=d(e.animations),b=d(e.nodes);h.length>0&&(s.geometries=h),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),x.length>0&&(s.shapes=x),y.length>0&&(s.skeletons=y),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=l,s;function d(h){const m=[];for(const p in h){const v=h[p];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}xn.DEFAULT_UP=new nt(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _i=new nt,$i=new nt,od=new nt,ta=new nt,fr=new nt,dr=new nt,W0=new nt,ld=new nt,cd=new nt,ud=new nt,fd=new Ze,dd=new Ze,hd=new Ze;class vi{constructor(e=new nt,i=new nt,s=new nt){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),_i.subVectors(e,i),l.cross(_i);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){_i.subVectors(l,i),$i.subVectors(s,i),od.subVectors(e,i);const d=_i.dot(_i),h=_i.dot($i),m=_i.dot(od),p=$i.dot($i),v=$i.dot(od),x=d*p-h*h;if(x===0)return u.set(0,0,0),null;const y=1/x,M=(p*m-h*v)*y,b=(d*v-h*m)*y;return u.set(1-M-b,b,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,ta)===null?!1:ta.x>=0&&ta.y>=0&&ta.x+ta.y<=1}static getInterpolation(e,i,s,l,u,d,h,m){return this.getBarycoord(e,i,s,l,ta)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,ta.x),m.addScaledVector(d,ta.y),m.addScaledVector(h,ta.z),m)}static getInterpolatedAttribute(e,i,s,l,u,d){return fd.setScalar(0),dd.setScalar(0),hd.setScalar(0),fd.fromBufferAttribute(e,i),dd.fromBufferAttribute(e,s),hd.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(fd,u.x),d.addScaledVector(dd,u.y),d.addScaledVector(hd,u.z),d}static isFrontFacing(e,i,s,l){return _i.subVectors(s,i),$i.subVectors(e,i),_i.cross($i).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),_i.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return vi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return vi.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let d,h;fr.subVectors(l,s),dr.subVectors(u,s),ld.subVectors(e,s);const m=fr.dot(ld),p=dr.dot(ld);if(m<=0&&p<=0)return i.copy(s);cd.subVectors(e,l);const v=fr.dot(cd),x=dr.dot(cd);if(v>=0&&x<=v)return i.copy(l);const y=m*x-v*p;if(y<=0&&m>=0&&v<=0)return d=m/(m-v),i.copy(s).addScaledVector(fr,d);ud.subVectors(e,u);const M=fr.dot(ud),b=dr.dot(ud);if(b>=0&&M<=b)return i.copy(u);const A=M*p-m*b;if(A<=0&&p>=0&&b<=0)return h=p/(p-b),i.copy(s).addScaledVector(dr,h);const S=v*b-M*x;if(S<=0&&x-v>=0&&M-b>=0)return W0.subVectors(u,l),h=(x-v)/(x-v+(M-b)),i.copy(l).addScaledVector(W0,h);const g=1/(S+A+y);return d=A*g,h=y*g,i.copy(s).addScaledVector(fr,d).addScaledVector(dr,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Q_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ba={h:0,s:0,l:0},ic={h:0,s:0,l:0};function pd(r,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(e-r)*6*i:i<1/2?e:i<2/3?r+(e-r)*6*(2/3-i):r}class _e{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Me.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Me.workingColorSpace){return this.r=e,this.g=i,this.b=s,Me.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Me.workingColorSpace){if(e=FS(e,1),i=Pn(i,0,1),s=Pn(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,d=2*s-u;this.r=pd(d,u,e+1/3),this.g=pd(d,u,e),this.b=pd(d,u,e-1/3)}return Me.toWorkingColorSpace(this,l),this}setStyle(e,i=li){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=li){const s=Q_[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=li){return Me.fromWorkingColorSpace(An.copy(this),e),Math.round(Pn(An.r*255,0,255))*65536+Math.round(Pn(An.g*255,0,255))*256+Math.round(Pn(An.b*255,0,255))}getHexString(e=li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Me.workingColorSpace){Me.fromWorkingColorSpace(An.copy(this),i);const s=An.r,l=An.g,u=An.b,d=Math.max(s,l,u),h=Math.min(s,l,u);let m,p;const v=(h+d)/2;if(h===d)m=0,p=0;else{const x=d-h;switch(p=v<=.5?x/(d+h):x/(2-d-h),d){case s:m=(l-u)/x+(l<u?6:0);break;case l:m=(u-s)/x+2;break;case u:m=(s-l)/x+4;break}m/=6}return e.h=m,e.s=p,e.l=v,e}getRGB(e,i=Me.workingColorSpace){return Me.fromWorkingColorSpace(An.copy(this),i),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=li){Me.fromWorkingColorSpace(An.copy(this),e);const i=An.r,s=An.g,l=An.b;return e!==li?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Ba),this.setHSL(Ba.h+e,Ba.s+i,Ba.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Ba),e.getHSL(ic);const s=Qf(Ba.h,ic.h,i),l=Qf(Ba.s,ic.s,i),u=Qf(Ba.l,ic.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new _e;_e.NAMES=Q_;let nM=0;class wr extends Cr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nM++}),this.uuid=Bo(),this.name="",this.blending=vr,this.side=Ga,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rd,this.blendDst=Cd,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=w0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==vr&&(s.blending=this.blending),this.side!==Ga&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Rd&&(s.blendSrc=this.blendSrc),this.blendDst!==Cd&&(s.blendDst=this.blendDst),this.blendEquation!==gs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==w0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ir&&(s.stencilFail=this.stencilFail),this.stencilZFail!==ir&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==ir&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const d=[];for(const h in u){const m=u[h];delete m.metadata,d.push(m)}return d}if(i){const u=l(e.textures),d=l(e.images);u.length>0&&(s.textures=u),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class J_ extends wr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=L_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const nn=new nt,ac=new Ae;class wi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=D0,this.updateRanges=[],this.gpuType=ia,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)ac.fromBufferAttribute(this,i),ac.applyMatrix3(e),this.setXY(i,ac.x,ac.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)nn.fromBufferAttribute(this,i),nn.applyMatrix3(e),this.setXYZ(i,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)nn.fromBufferAttribute(this,i),nn.applyMatrix4(e),this.setXYZ(i,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)nn.fromBufferAttribute(this,i),nn.applyNormalMatrix(e),this.setXYZ(i,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)nn.fromBufferAttribute(this,i),nn.transformDirection(e),this.setXYZ(i,nn.x,nn.y,nn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=To(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Bn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=To(i,this.array)),i}setX(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=To(i,this.array)),i}setY(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=To(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=To(i,this.array)),i}setW(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array),l=Bn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array),l=Bn(l,this.array),u=Bn(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==D0&&(e.usage=this.usage),e}}class $_ extends wi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class tv extends wi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class yn extends wi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let iM=0;const oi=new je,md=new xn,hr=new nt,Zn=new Io,wo=new Io,fn=new nt;class Si extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iM++}),this.uuid=Bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(W_(e)?tv:$_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new oe().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,i,s){return oi.makeTranslation(e,i,s),this.applyMatrix4(oi),this}scale(e,i,s){return oi.makeScale(e,i,s),this.applyMatrix4(oi),this}lookAt(e){return md.lookAt(e),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new yn(s,3))}else{for(let s=0,l=i.count;s<l;s++){const u=e[s];i.setXYZ(s,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Io);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];Zn.setFromBufferAttribute(u),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(e){const s=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),i)for(let u=0,d=i.length;u<d;u++){const h=i[u];wo.setFromBufferAttribute(h),this.morphTargetsRelative?(fn.addVectors(Zn.min,wo.min),Zn.expandByPoint(fn),fn.addVectors(Zn.max,wo.max),Zn.expandByPoint(fn)):(Zn.expandByPoint(wo.min),Zn.expandByPoint(wo.max))}Zn.getCenter(s);let l=0;for(let u=0,d=e.count;u<d;u++)fn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(fn));if(i)for(let u=0,d=i.length;u<d;u++){const h=i[u],m=this.morphTargetsRelative;for(let p=0,v=h.count;p<v;p++)fn.fromBufferAttribute(h,p),m&&(hr.fromBufferAttribute(e,p),fn.add(hr)),l=Math.max(l,s.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wi(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],m=[];for(let V=0;V<s.count;V++)h[V]=new nt,m[V]=new nt;const p=new nt,v=new nt,x=new nt,y=new Ae,M=new Ae,b=new Ae,A=new nt,S=new nt;function g(V,U,w){p.fromBufferAttribute(s,V),v.fromBufferAttribute(s,U),x.fromBufferAttribute(s,w),y.fromBufferAttribute(u,V),M.fromBufferAttribute(u,U),b.fromBufferAttribute(u,w),v.sub(p),x.sub(p),M.sub(y),b.sub(y);const H=1/(M.x*b.y-b.x*M.y);isFinite(H)&&(A.copy(v).multiplyScalar(b.y).addScaledVector(x,-M.y).multiplyScalar(H),S.copy(x).multiplyScalar(M.x).addScaledVector(v,-b.x).multiplyScalar(H),h[V].add(A),h[U].add(A),h[w].add(A),m[V].add(S),m[U].add(S),m[w].add(S))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let V=0,U=P.length;V<U;++V){const w=P[V],H=w.start,ot=w.count;for(let st=H,dt=H+ot;st<dt;st+=3)g(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const N=new nt,D=new nt,Q=new nt,F=new nt;function z(V){Q.fromBufferAttribute(l,V),F.copy(Q);const U=h[V];N.copy(U),N.sub(Q.multiplyScalar(Q.dot(U))).normalize(),D.crossVectors(F,U);const H=D.dot(m[V])<0?-1:1;d.setXYZW(V,N.x,N.y,N.z,H)}for(let V=0,U=P.length;V<U;++V){const w=P[V],H=w.start,ot=w.count;for(let st=H,dt=H+ot;st<dt;st+=3)z(e.getX(st+0)),z(e.getX(st+1)),z(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new wi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,M=s.count;y<M;y++)s.setXYZ(y,0,0,0);const l=new nt,u=new nt,d=new nt,h=new nt,m=new nt,p=new nt,v=new nt,x=new nt;if(e)for(let y=0,M=e.count;y<M;y+=3){const b=e.getX(y+0),A=e.getX(y+1),S=e.getX(y+2);l.fromBufferAttribute(i,b),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,S),v.subVectors(d,u),x.subVectors(l,u),v.cross(x),h.fromBufferAttribute(s,b),m.fromBufferAttribute(s,A),p.fromBufferAttribute(s,S),h.add(v),m.add(v),p.add(v),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(A,m.x,m.y,m.z),s.setXYZ(S,p.x,p.y,p.z)}else for(let y=0,M=i.count;y<M;y+=3)l.fromBufferAttribute(i,y+0),u.fromBufferAttribute(i,y+1),d.fromBufferAttribute(i,y+2),v.subVectors(d,u),x.subVectors(l,u),v.cross(x),s.setXYZ(y+0,v.x,v.y,v.z),s.setXYZ(y+1,v.x,v.y,v.z),s.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)fn.fromBufferAttribute(e,i),fn.normalize(),e.setXYZ(i,fn.x,fn.y,fn.z)}toNonIndexed(){function e(h,m){const p=h.array,v=h.itemSize,x=h.normalized,y=new p.constructor(m.length*v);let M=0,b=0;for(let A=0,S=m.length;A<S;A++){h.isInterleavedBufferAttribute?M=m[A]*h.data.stride+h.offset:M=m[A]*v;for(let g=0;g<v;g++)y[b++]=p[M++]}return new wi(y,v,x)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Si,s=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=e(m,s);i.setAttribute(h,p)}const u=this.morphAttributes;for(const h in u){const m=[],p=u[h];for(let v=0,x=p.length;v<x;v++){const y=p[v],M=e(y,s);m.push(M)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let u=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let x=0,y=p.length;x<y;x++){const M=p[x];v.push(M.toJSON(e.data))}v.length>0&&(l[m]=v,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const u=e.morphAttributes;for(const p in u){const v=[],x=u[p];for(let y=0,M=x.length;y<M;y++)v.push(x[y].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let p=0,v=d.length;p<v;p++){const x=d[p];this.addGroup(x.start,x.count,x.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const q0=new je,us=new Z_,sc=new Lc,Y0=new nt,rc=new nt,oc=new nt,lc=new nt,gd=new nt,cc=new nt,Z0=new nt,uc=new nt;class In extends xn{constructor(e=new Si,i=new J_){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(u&&h){cc.set(0,0,0);for(let m=0,p=u.length;m<p;m++){const v=h[m],x=u[m];v!==0&&(gd.fromBufferAttribute(x,e),d?cc.addScaledVector(gd,v):cc.addScaledVector(gd.sub(i),v))}i.add(cc)}return i}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),sc.copy(s.boundingSphere),sc.applyMatrix4(u),us.copy(e.ray).recast(e.near),!(sc.containsPoint(us.origin)===!1&&(us.intersectSphere(sc,Y0)===null||us.origin.distanceToSquared(Y0)>(e.far-e.near)**2))&&(q0.copy(u).invert(),us.copy(e.ray).applyMatrix4(q0),!(s.boundingBox!==null&&us.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,us)))}_computeIntersections(e,i,s){let l;const u=this.geometry,d=this.material,h=u.index,m=u.attributes.position,p=u.attributes.uv,v=u.attributes.uv1,x=u.attributes.normal,y=u.groups,M=u.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,A=y.length;b<A;b++){const S=y[b],g=d[S.materialIndex],P=Math.max(S.start,M.start),N=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let D=P,Q=N;D<Q;D+=3){const F=h.getX(D),z=h.getX(D+1),V=h.getX(D+2);l=fc(this,g,e,s,p,v,x,F,z,V),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),A=Math.min(h.count,M.start+M.count);for(let S=b,g=A;S<g;S+=3){const P=h.getX(S),N=h.getX(S+1),D=h.getX(S+2);l=fc(this,d,e,s,p,v,x,P,N,D),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let b=0,A=y.length;b<A;b++){const S=y[b],g=d[S.materialIndex],P=Math.max(S.start,M.start),N=Math.min(m.count,Math.min(S.start+S.count,M.start+M.count));for(let D=P,Q=N;D<Q;D+=3){const F=D,z=D+1,V=D+2;l=fc(this,g,e,s,p,v,x,F,z,V),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),A=Math.min(m.count,M.start+M.count);for(let S=b,g=A;S<g;S+=3){const P=S,N=S+1,D=S+2;l=fc(this,d,e,s,p,v,x,P,N,D),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function aM(r,e,i,s,l,u,d,h){let m;if(e.side===Fn?m=s.intersectTriangle(d,u,l,!0,h):m=s.intersectTriangle(l,u,d,e.side===Ga,h),m===null)return null;uc.copy(h),uc.applyMatrix4(r.matrixWorld);const p=i.ray.origin.distanceTo(uc);return p<i.near||p>i.far?null:{distance:p,point:uc.clone(),object:r}}function fc(r,e,i,s,l,u,d,h,m,p){r.getVertexPosition(h,rc),r.getVertexPosition(m,oc),r.getVertexPosition(p,lc);const v=aM(r,e,i,s,rc,oc,lc,Z0);if(v){const x=new nt;vi.getBarycoord(Z0,rc,oc,lc,x),l&&(v.uv=vi.getInterpolatedAttribute(l,h,m,p,x,new Ae)),u&&(v.uv1=vi.getInterpolatedAttribute(u,h,m,p,x,new Ae)),d&&(v.normal=vi.getInterpolatedAttribute(d,h,m,p,x,new nt),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const y={a:h,b:m,c:p,normal:new nt,materialIndex:0};vi.getNormal(rc,oc,lc,y.normal),v.face=y,v.barycoord=x}return v}class Es extends Si{constructor(e=1,i=1,s=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const m=[],p=[],v=[],x=[];let y=0,M=0;b("z","y","x",-1,-1,s,i,e,d,u,0),b("z","y","x",1,-1,s,i,-e,d,u,1),b("x","z","y",1,1,e,s,i,l,d,2),b("x","z","y",1,-1,e,s,-i,l,d,3),b("x","y","z",1,-1,e,i,s,l,u,4),b("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(m),this.setAttribute("position",new yn(p,3)),this.setAttribute("normal",new yn(v,3)),this.setAttribute("uv",new yn(x,2));function b(A,S,g,P,N,D,Q,F,z,V,U){const w=D/z,H=Q/V,ot=D/2,st=Q/2,dt=F/2,mt=z+1,B=V+1;let K=0,Z=0;const St=new nt;for(let bt=0;bt<B;bt++){const O=bt*H-st;for(let it=0;it<mt;it++){const yt=it*w-ot;St[A]=yt*P,St[S]=O*N,St[g]=dt,p.push(St.x,St.y,St.z),St[A]=0,St[S]=0,St[g]=F>0?1:-1,v.push(St.x,St.y,St.z),x.push(it/z),x.push(1-bt/V),K+=1}}for(let bt=0;bt<V;bt++)for(let O=0;O<z;O++){const it=y+O+mt*bt,yt=y+O+mt*(bt+1),Y=y+(O+1)+mt*(bt+1),ut=y+(O+1)+mt*bt;m.push(it,yt,ut),m.push(yt,Y,ut),Z+=6}h.addGroup(M,Z,U),M+=Z,y+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Es(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ar(r){const e={};for(const i in r){e[i]={};for(const s in r[i]){const l=r[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Cn(r){const e={};for(let i=0;i<r.length;i++){const s=Ar(r[i]);for(const l in s)e[l]=s[l]}return e}function sM(r){const e=[];for(let i=0;i<r.length;i++)e.push(r[i].clone());return e}function ev(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Me.workingColorSpace}const rM={clone:Ar,merge:Cn};var oM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Va extends wr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oM,this.fragmentShader=lM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=sM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class nv extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=aa}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pa=new nt,K0=new Ae,Q0=new Ae;class Kn extends nv{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=dh*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Kf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dh*2*Math.atan(Math.tan(Kf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Pa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pa.x,Pa.y).multiplyScalar(-e/Pa.z),Pa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Pa.x,Pa.y).multiplyScalar(-e/Pa.z)}getViewSize(e,i){return this.getViewBounds(e,K0,Q0),i.subVectors(Q0,K0)}setViewOffset(e,i,s,l,u,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Kf*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,p=d.fullHeight;u+=d.offsetX*l/m,i-=d.offsetY*s/p,l*=d.width/m,s*=d.height/p}const h=this.filmOffset;h!==0&&(u+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const pr=-90,mr=1;class cM extends xn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Kn(pr,mr,e,i);l.layers=this.layers,this.add(l);const u=new Kn(pr,mr,e,i);u.layers=this.layers,this.add(u);const d=new Kn(pr,mr,e,i);d.layers=this.layers,this.add(d);const h=new Kn(pr,mr,e,i);h.layers=this.layers,this.add(h);const m=new Kn(pr,mr,e,i);m.layers=this.layers,this.add(m);const p=new Kn(pr,mr,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,d,h,m]=i;for(const p of i)this.remove(p);if(e===aa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===bc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,m,p,v]=this.children,x=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,u),e.setRenderTarget(s,1,l),e.render(i,d),e.setRenderTarget(s,2,l),e.render(i,h),e.setRenderTarget(s,3,l),e.render(i,m),e.setRenderTarget(s,4,l),e.render(i,p),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(x,y,M),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class iv extends Hn{constructor(e,i,s,l,u,d,h,m,p,v){e=e!==void 0?e:[],i=i!==void 0?i:Mr,super(e,i,s,l,u,d,h,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class uM extends Ms{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new iv(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ci}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Es(5,5,5),u=new Va({name:"CubemapFromEquirect",uniforms:Ar(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Fn,blending:Fa});u.uniforms.tEquirect.value=i;const d=new In(l,u),h=i.minFilter;return i.minFilter===xs&&(i.minFilter=Ci),new cM(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i,s,l){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(u)}}const _d=new nt,fM=new nt,dM=new oe;class ps{constructor(e=new nt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=_d.subVectors(s,i).cross(fM.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(_d),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||dM.getNormalMatrix(e),l=this.coplanarPoint(_d).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fs=new Lc,dc=new nt;class Rh{constructor(e=new ps,i=new ps,s=new ps,l=new ps,u=new ps,d=new ps){this.planes=[e,i,s,l,u,d]}set(e,i,s,l,u,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=aa){const s=this.planes,l=e.elements,u=l[0],d=l[1],h=l[2],m=l[3],p=l[4],v=l[5],x=l[6],y=l[7],M=l[8],b=l[9],A=l[10],S=l[11],g=l[12],P=l[13],N=l[14],D=l[15];if(s[0].setComponents(m-u,y-p,S-M,D-g).normalize(),s[1].setComponents(m+u,y+p,S+M,D+g).normalize(),s[2].setComponents(m+d,y+v,S+b,D+P).normalize(),s[3].setComponents(m-d,y-v,S-b,D-P).normalize(),s[4].setComponents(m-h,y-x,S-A,D-N).normalize(),i===aa)s[5].setComponents(m+h,y+x,S+A,D+N).normalize();else if(i===bc)s[5].setComponents(h,x,A,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),fs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(dc.x=l.normal.x>0?e.max.x:e.min.x,dc.y=l.normal.y>0?e.max.y:e.min.y,dc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function av(){let r=null,e=!1,i=null,s=null;function l(u,d){i(u,d),s=r.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=r.requestAnimationFrame(l),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){r=u}}}function hM(r){const e=new WeakMap;function i(h,m){const p=h.array,v=h.usage,x=p.byteLength,y=r.createBuffer();r.bindBuffer(m,y),r.bufferData(m,p,v),h.onUploadCallback();let M;if(p instanceof Float32Array)M=r.FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?M=r.HALF_FLOAT:M=r.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=r.SHORT;else if(p instanceof Uint32Array)M=r.UNSIGNED_INT;else if(p instanceof Int32Array)M=r.INT;else if(p instanceof Int8Array)M=r.BYTE;else if(p instanceof Uint8Array)M=r.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:x}}function s(h,m,p){const v=m.array,x=m.updateRanges;if(r.bindBuffer(p,h),x.length===0)r.bufferSubData(p,0,v);else{x.sort((M,b)=>M.start-b.start);let y=0;for(let M=1;M<x.length;M++){const b=x[y],A=x[M];A.start<=b.start+b.count+1?b.count=Math.max(b.count,A.start+A.count-b.start):(++y,x[y]=A)}x.length=y+1;for(let M=0,b=x.length;M<b;M++){const A=x[M];r.bufferSubData(p,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(r.deleteBuffer(m.buffer),e.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,i(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,h,m),p.version=h.version}}return{get:l,remove:u,update:d}}class Nc extends Si{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,d=i/2,h=Math.floor(s),m=Math.floor(l),p=h+1,v=m+1,x=e/h,y=i/m,M=[],b=[],A=[],S=[];for(let g=0;g<v;g++){const P=g*y-d;for(let N=0;N<p;N++){const D=N*x-u;b.push(D,-P,0),A.push(0,0,1),S.push(N/h),S.push(1-g/m)}}for(let g=0;g<m;g++)for(let P=0;P<h;P++){const N=P+p*g,D=P+p*(g+1),Q=P+1+p*(g+1),F=P+1+p*g;M.push(N,D,F),M.push(D,Q,F)}this.setIndex(M),this.setAttribute("position",new yn(b,3)),this.setAttribute("normal",new yn(A,3)),this.setAttribute("uv",new yn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nc(e.width,e.height,e.widthSegments,e.heightSegments)}}var pM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_M=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,SM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,MM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,EM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,AM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,RM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,CM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,DM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,UM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,LM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,NM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,OM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,BM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,PM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,IM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,FM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,HM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,GM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,VM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,XM="gl_FragColor = linearToOutputTexel( gl_FragColor );",jM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,WM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,YM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ZM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,KM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,QM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,JM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$M=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,nE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,aE=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,rE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,oE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,dE=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,pE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_E=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,SE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ME=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,EE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,TE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,AE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,CE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,DE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,LE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,NE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,BE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,PE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,FE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,HE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,GE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,VE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,kE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,XE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,WE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,YE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ZE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,KE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,QE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,JE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$E=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,e1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,i1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,o1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,l1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,d1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const h1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,y1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,S1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,M1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,A1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,R1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,C1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,L1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,O1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,z1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,I1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,V1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,k1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,j1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,W1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,le={alphahash_fragment:pM,alphahash_pars_fragment:mM,alphamap_fragment:gM,alphamap_pars_fragment:_M,alphatest_fragment:vM,alphatest_pars_fragment:xM,aomap_fragment:yM,aomap_pars_fragment:SM,batching_pars_vertex:MM,batching_vertex:EM,begin_vertex:bM,beginnormal_vertex:TM,bsdfs:AM,iridescence_fragment:RM,bumpmap_pars_fragment:CM,clipping_planes_fragment:wM,clipping_planes_pars_fragment:DM,clipping_planes_pars_vertex:UM,clipping_planes_vertex:LM,color_fragment:NM,color_pars_fragment:OM,color_pars_vertex:zM,color_vertex:BM,common:PM,cube_uv_reflection_fragment:IM,defaultnormal_vertex:FM,displacementmap_pars_vertex:HM,displacementmap_vertex:GM,emissivemap_fragment:VM,emissivemap_pars_fragment:kM,colorspace_fragment:XM,colorspace_pars_fragment:jM,envmap_fragment:WM,envmap_common_pars_fragment:qM,envmap_pars_fragment:YM,envmap_pars_vertex:ZM,envmap_physical_pars_fragment:rE,envmap_vertex:KM,fog_vertex:QM,fog_pars_vertex:JM,fog_fragment:$M,fog_pars_fragment:tE,gradientmap_pars_fragment:eE,lightmap_pars_fragment:nE,lights_lambert_fragment:iE,lights_lambert_pars_fragment:aE,lights_pars_begin:sE,lights_toon_fragment:oE,lights_toon_pars_fragment:lE,lights_phong_fragment:cE,lights_phong_pars_fragment:uE,lights_physical_fragment:fE,lights_physical_pars_fragment:dE,lights_fragment_begin:hE,lights_fragment_maps:pE,lights_fragment_end:mE,logdepthbuf_fragment:gE,logdepthbuf_pars_fragment:_E,logdepthbuf_pars_vertex:vE,logdepthbuf_vertex:xE,map_fragment:yE,map_pars_fragment:SE,map_particle_fragment:ME,map_particle_pars_fragment:EE,metalnessmap_fragment:bE,metalnessmap_pars_fragment:TE,morphinstance_vertex:AE,morphcolor_vertex:RE,morphnormal_vertex:CE,morphtarget_pars_vertex:wE,morphtarget_vertex:DE,normal_fragment_begin:UE,normal_fragment_maps:LE,normal_pars_fragment:NE,normal_pars_vertex:OE,normal_vertex:zE,normalmap_pars_fragment:BE,clearcoat_normal_fragment_begin:PE,clearcoat_normal_fragment_maps:IE,clearcoat_pars_fragment:FE,iridescence_pars_fragment:HE,opaque_fragment:GE,packing:VE,premultiplied_alpha_fragment:kE,project_vertex:XE,dithering_fragment:jE,dithering_pars_fragment:WE,roughnessmap_fragment:qE,roughnessmap_pars_fragment:YE,shadowmap_pars_fragment:ZE,shadowmap_pars_vertex:KE,shadowmap_vertex:QE,shadowmask_pars_fragment:JE,skinbase_vertex:$E,skinning_pars_vertex:t1,skinning_vertex:e1,skinnormal_vertex:n1,specularmap_fragment:i1,specularmap_pars_fragment:a1,tonemapping_fragment:s1,tonemapping_pars_fragment:r1,transmission_fragment:o1,transmission_pars_fragment:l1,uv_pars_fragment:c1,uv_pars_vertex:u1,uv_vertex:f1,worldpos_vertex:d1,background_vert:h1,background_frag:p1,backgroundCube_vert:m1,backgroundCube_frag:g1,cube_vert:_1,cube_frag:v1,depth_vert:x1,depth_frag:y1,distanceRGBA_vert:S1,distanceRGBA_frag:M1,equirect_vert:E1,equirect_frag:b1,linedashed_vert:T1,linedashed_frag:A1,meshbasic_vert:R1,meshbasic_frag:C1,meshlambert_vert:w1,meshlambert_frag:D1,meshmatcap_vert:U1,meshmatcap_frag:L1,meshnormal_vert:N1,meshnormal_frag:O1,meshphong_vert:z1,meshphong_frag:B1,meshphysical_vert:P1,meshphysical_frag:I1,meshtoon_vert:F1,meshtoon_frag:H1,points_vert:G1,points_frag:V1,shadow_vert:k1,shadow_frag:X1,sprite_vert:j1,sprite_frag:W1},Nt={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Ri={basic:{uniforms:Cn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Cn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new _e(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Cn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Cn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Cn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new _e(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Cn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Cn([Nt.points,Nt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Cn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Cn([Nt.common,Nt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Cn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Cn([Nt.sprite,Nt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:Cn([Nt.common,Nt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:Cn([Nt.lights,Nt.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ri.physical={uniforms:Cn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const hc={r:0,b:0,g:0},ds=new Di,q1=new je;function Y1(r,e,i,s,l,u,d){const h=new _e(0);let m=u===!0?0:1,p,v,x=null,y=0,M=null;function b(P){let N=P.isScene===!0?P.background:null;return N&&N.isTexture&&(N=(P.backgroundBlurriness>0?i:e).get(N)),N}function A(P){let N=!1;const D=b(P);D===null?g(h,m):D&&D.isColor&&(g(D,1),N=!0);const Q=r.xr.getEnvironmentBlendMode();Q==="additive"?s.buffers.color.setClear(0,0,0,1,d):Q==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(r.autoClear||N)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function S(P,N){const D=b(N);D&&(D.isCubeTexture||D.mapping===Dc)?(v===void 0&&(v=new In(new Es(1,1,1),new Va({name:"BackgroundCubeMaterial",uniforms:Ar(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(Q,F,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),ds.copy(N.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),v.material.uniforms.envMap.value=D,v.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(q1.makeRotationFromEuler(ds)),v.material.toneMapped=Me.getTransfer(D.colorSpace)!==Ie,(x!==D||y!==D.version||M!==r.toneMapping)&&(v.material.needsUpdate=!0,x=D,y=D.version,M=r.toneMapping),v.layers.enableAll(),P.unshift(v,v.geometry,v.material,0,0,null)):D&&D.isTexture&&(p===void 0&&(p=new In(new Nc(2,2),new Va({name:"BackgroundMaterial",uniforms:Ar(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Ga,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=D,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=Me.getTransfer(D.colorSpace)!==Ie,D.matrixAutoUpdate===!0&&D.updateMatrix(),p.material.uniforms.uvTransform.value.copy(D.matrix),(x!==D||y!==D.version||M!==r.toneMapping)&&(p.material.needsUpdate=!0,x=D,y=D.version,M=r.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null))}function g(P,N){P.getRGB(hc,ev(r)),s.buffers.color.setClear(hc.r,hc.g,hc.b,N,d)}return{getClearColor:function(){return h},setClearColor:function(P,N=1){h.set(P),m=N,g(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(P){m=P,g(h,m)},render:A,addToRenderList:S}}function Z1(r,e){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=y(null);let u=l,d=!1;function h(w,H,ot,st,dt){let mt=!1;const B=x(st,ot,H);u!==B&&(u=B,p(u.object)),mt=M(w,st,ot,dt),mt&&b(w,st,ot,dt),dt!==null&&e.update(dt,r.ELEMENT_ARRAY_BUFFER),(mt||d)&&(d=!1,D(w,H,ot,st),dt!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(dt).buffer))}function m(){return r.createVertexArray()}function p(w){return r.bindVertexArray(w)}function v(w){return r.deleteVertexArray(w)}function x(w,H,ot){const st=ot.wireframe===!0;let dt=s[w.id];dt===void 0&&(dt={},s[w.id]=dt);let mt=dt[H.id];mt===void 0&&(mt={},dt[H.id]=mt);let B=mt[st];return B===void 0&&(B=y(m()),mt[st]=B),B}function y(w){const H=[],ot=[],st=[];for(let dt=0;dt<i;dt++)H[dt]=0,ot[dt]=0,st[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:ot,attributeDivisors:st,object:w,attributes:{},index:null}}function M(w,H,ot,st){const dt=u.attributes,mt=H.attributes;let B=0;const K=ot.getAttributes();for(const Z in K)if(K[Z].location>=0){const bt=dt[Z];let O=mt[Z];if(O===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),bt===void 0||bt.attribute!==O||O&&bt.data!==O.data)return!0;B++}return u.attributesNum!==B||u.index!==st}function b(w,H,ot,st){const dt={},mt=H.attributes;let B=0;const K=ot.getAttributes();for(const Z in K)if(K[Z].location>=0){let bt=mt[Z];bt===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(bt=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(bt=w.instanceColor));const O={};O.attribute=bt,bt&&bt.data&&(O.data=bt.data),dt[Z]=O,B++}u.attributes=dt,u.attributesNum=B,u.index=st}function A(){const w=u.newAttributes;for(let H=0,ot=w.length;H<ot;H++)w[H]=0}function S(w){g(w,0)}function g(w,H){const ot=u.newAttributes,st=u.enabledAttributes,dt=u.attributeDivisors;ot[w]=1,st[w]===0&&(r.enableVertexAttribArray(w),st[w]=1),dt[w]!==H&&(r.vertexAttribDivisor(w,H),dt[w]=H)}function P(){const w=u.newAttributes,H=u.enabledAttributes;for(let ot=0,st=H.length;ot<st;ot++)H[ot]!==w[ot]&&(r.disableVertexAttribArray(ot),H[ot]=0)}function N(w,H,ot,st,dt,mt,B){B===!0?r.vertexAttribIPointer(w,H,ot,dt,mt):r.vertexAttribPointer(w,H,ot,st,dt,mt)}function D(w,H,ot,st){A();const dt=st.attributes,mt=ot.getAttributes(),B=H.defaultAttributeValues;for(const K in mt){const Z=mt[K];if(Z.location>=0){let St=dt[K];if(St===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(St=w.instanceColor)),St!==void 0){const bt=St.normalized,O=St.itemSize,it=e.get(St);if(it===void 0)continue;const yt=it.buffer,Y=it.type,ut=it.bytesPerElement,Et=Y===r.INT||Y===r.UNSIGNED_INT||St.gpuType===Sh;if(St.isInterleavedBufferAttribute){const xt=St.data,Ht=xt.stride,Ft=St.offset;if(xt.isInstancedInterleavedBuffer){for(let ne=0;ne<Z.locationSize;ne++)g(Z.location+ne,xt.meshPerAttribute);w.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ne=0;ne<Z.locationSize;ne++)S(Z.location+ne);r.bindBuffer(r.ARRAY_BUFFER,yt);for(let ne=0;ne<Z.locationSize;ne++)N(Z.location+ne,O/Z.locationSize,Y,bt,Ht*ut,(Ft+O/Z.locationSize*ne)*ut,Et)}else{if(St.isInstancedBufferAttribute){for(let xt=0;xt<Z.locationSize;xt++)g(Z.location+xt,St.meshPerAttribute);w.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let xt=0;xt<Z.locationSize;xt++)S(Z.location+xt);r.bindBuffer(r.ARRAY_BUFFER,yt);for(let xt=0;xt<Z.locationSize;xt++)N(Z.location+xt,O/Z.locationSize,Y,bt,O*ut,O/Z.locationSize*xt*ut,Et)}}else if(B!==void 0){const bt=B[K];if(bt!==void 0)switch(bt.length){case 2:r.vertexAttrib2fv(Z.location,bt);break;case 3:r.vertexAttrib3fv(Z.location,bt);break;case 4:r.vertexAttrib4fv(Z.location,bt);break;default:r.vertexAttrib1fv(Z.location,bt)}}}}P()}function Q(){V();for(const w in s){const H=s[w];for(const ot in H){const st=H[ot];for(const dt in st)v(st[dt].object),delete st[dt];delete H[ot]}delete s[w]}}function F(w){if(s[w.id]===void 0)return;const H=s[w.id];for(const ot in H){const st=H[ot];for(const dt in st)v(st[dt].object),delete st[dt];delete H[ot]}delete s[w.id]}function z(w){for(const H in s){const ot=s[H];if(ot[w.id]===void 0)continue;const st=ot[w.id];for(const dt in st)v(st[dt].object),delete st[dt];delete ot[w.id]}}function V(){U(),d=!0,u!==l&&(u=l,p(u.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:V,resetDefaultState:U,dispose:Q,releaseStatesOfGeometry:F,releaseStatesOfProgram:z,initAttributes:A,enableAttribute:S,disableUnusedAttributes:P}}function K1(r,e,i){let s;function l(p){s=p}function u(p,v){r.drawArrays(s,p,v),i.update(v,s,1)}function d(p,v,x){x!==0&&(r.drawArraysInstanced(s,p,v,x),i.update(v,s,x))}function h(p,v,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,v,0,x);let M=0;for(let b=0;b<x;b++)M+=v[b];i.update(M,s,1)}function m(p,v,x,y){if(x===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<p.length;b++)d(p[b],v[b],y[b]);else{M.multiDrawArraysInstancedWEBGL(s,p,0,v,0,y,0,x);let b=0;for(let A=0;A<x;A++)b+=v[A]*y[A];i.update(b,s,1)}}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function Q1(r,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");l=r.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(z){return!(z!==xi&&s.convert(z)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(z){const V=z===zo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==ra&&s.convert(z)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==ia&&!V)}function m(z){if(z==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=m(p);v!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const x=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=r.getParameter(r.MAX_TEXTURE_SIZE),S=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),P=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),N=r.getParameter(r.MAX_VARYING_VECTORS),D=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),Q=b>0,F=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:x,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:b,maxTextureSize:A,maxCubemapSize:S,maxAttributes:g,maxVertexUniforms:P,maxVaryings:N,maxFragmentUniforms:D,vertexTextures:Q,maxSamples:F}}function J1(r){const e=this;let i=null,s=0,l=!1,u=!1;const d=new ps,h=new oe,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(x,y){const M=x.length!==0||y||s!==0||l;return l=y,s=x.length,M},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(x,y){i=v(x,y,0)},this.setState=function(x,y,M){const b=x.clippingPlanes,A=x.clipIntersection,S=x.clipShadows,g=r.get(x);if(!l||b===null||b.length===0||u&&!S)u?v(null):p();else{const P=u?0:s,N=P*4;let D=g.clippingState||null;m.value=D,D=v(b,y,N,M);for(let Q=0;Q!==N;++Q)D[Q]=i[Q];g.clippingState=D,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=P}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(x,y,M,b){const A=x!==null?x.length:0;let S=null;if(A!==0){if(S=m.value,b!==!0||S===null){const g=M+A*4,P=y.matrixWorldInverse;h.getNormalMatrix(P),(S===null||S.length<g)&&(S=new Float32Array(g));for(let N=0,D=M;N!==A;++N,D+=4)d.copy(x[N]).applyMatrix4(P,h),d.normal.toArray(S,D),S[D+3]=d.constant}m.value=S,m.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,S}}function $1(r){let e=new WeakMap;function i(d,h){return h===Bd?d.mapping=Mr:h===Pd&&(d.mapping=Er),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Bd||h===Pd)if(e.has(d)){const m=e.get(d).texture;return i(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const p=new uM(m.height);return p.fromEquirectangularTexture(r,d),e.set(d,p),d.addEventListener("dispose",l),i(p.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(){e=new WeakMap}return{get:s,dispose:u}}class sv extends nv{constructor(e=-1,i=1,s=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,d=s+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=p*this.view.offsetX,d=u+p*this.view.width,h-=v*this.view.offsetY,m=h-v*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const _r=4,J0=[.125,.215,.35,.446,.526,.582],_s=20,vd=new sv,$0=new _e;let xd=null,yd=0,Sd=0,Md=!1;const ms=(1+Math.sqrt(5))/2,gr=1/ms,t_=[new nt(-ms,gr,0),new nt(ms,gr,0),new nt(-gr,0,ms),new nt(gr,0,ms),new nt(0,ms,-gr),new nt(0,ms,gr),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)];class e_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){xd=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),Md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,s,l,u),i>0&&this._blur(u,0,0,i),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xd,yd,Sd),this._renderer.xr.enabled=Md,e.scissorTest=!1,pc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Mr||e.mapping===Er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xd=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),Md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ci,minFilter:Ci,generateMipmaps:!1,type:zo,format:xi,colorSpace:Rr,depthBuffer:!1},l=n_(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=n_(e,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tb(u)),this._blurMaterial=eb(u,e,i)}return l}_compileMaterial(e){const i=new In(this._lodPlanes[0],e);this._renderer.compile(i,vd)}_sceneToCubeUV(e,i,s,l){const h=new Kn(90,1,i,s),m=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],v=this._renderer,x=v.autoClear,y=v.toneMapping;v.getClearColor($0),v.toneMapping=Ha,v.autoClear=!1;const M=new J_({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),b=new In(new Es,M);let A=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,A=!0):(M.color.copy($0),A=!0);for(let g=0;g<6;g++){const P=g%3;P===0?(h.up.set(0,m[g],0),h.lookAt(p[g],0,0)):P===1?(h.up.set(0,0,m[g]),h.lookAt(0,p[g],0)):(h.up.set(0,m[g],0),h.lookAt(0,0,p[g]));const N=this._cubeSize;pc(l,P*N,g>2?N:0,N,N),v.setRenderTarget(l),A&&v.render(b,h),v.render(e,h)}b.geometry.dispose(),b.material.dispose(),v.toneMapping=y,v.autoClear=x,e.background=S}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===Mr||e.mapping===Er;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=a_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=i_());const u=l?this._cubemapMaterial:this._equirectMaterial,d=new In(this._lodPlanes[0],u),h=u.uniforms;h.envMap.value=e;const m=this._cubeSize;pc(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(d,vd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const d=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),h=t_[(l-u-1)%t_.length];this._blur(e,u-1,u,d,h)}i.autoClear=s}_blur(e,i,s,l,u){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",u),this._halfBlur(d,e,s,s,l,"longitudinal",u)}_halfBlur(e,i,s,l,u,d,h){const m=this._renderer,p=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,x=new In(this._lodPlanes[l],p),y=p.uniforms,M=this._sizeLods[s]-1,b=isFinite(u)?Math.PI/(2*M):2*Math.PI/(2*_s-1),A=u/b,S=isFinite(u)?1+Math.floor(v*A):_s;S>_s&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${_s}`);const g=[];let P=0;for(let z=0;z<_s;++z){const V=z/A,U=Math.exp(-V*V/2);g.push(U),z===0?P+=U:z<S&&(P+=2*U)}for(let z=0;z<g.length;z++)g[z]=g[z]/P;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=g,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:N}=this;y.dTheta.value=b,y.mipInt.value=N-s;const D=this._sizeLods[l],Q=3*D*(l>N-_r?l-N+_r:0),F=4*(this._cubeSize-D);pc(i,Q,F,3*D,2*D),m.setRenderTarget(i),m.render(x,vd)}}function tb(r){const e=[],i=[],s=[];let l=r;const u=r-_r+1+J0.length;for(let d=0;d<u;d++){const h=Math.pow(2,l);i.push(h);let m=1/h;d>r-_r?m=J0[d-r+_r-1]:d===0&&(m=0),s.push(m);const p=1/(h-2),v=-p,x=1+p,y=[v,v,x,v,x,x,v,v,x,x,v,x],M=6,b=6,A=3,S=2,g=1,P=new Float32Array(A*b*M),N=new Float32Array(S*b*M),D=new Float32Array(g*b*M);for(let F=0;F<M;F++){const z=F%3*2/3-1,V=F>2?0:-1,U=[z,V,0,z+2/3,V,0,z+2/3,V+1,0,z,V,0,z+2/3,V+1,0,z,V+1,0];P.set(U,A*b*F),N.set(y,S*b*F);const w=[F,F,F,F,F,F];D.set(w,g*b*F)}const Q=new Si;Q.setAttribute("position",new wi(P,A)),Q.setAttribute("uv",new wi(N,S)),Q.setAttribute("faceIndex",new wi(D,g)),e.push(Q),l>_r&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function n_(r,e,i){const s=new Ms(r,e,i);return s.texture.mapping=Dc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function pc(r,e,i,s,l){r.viewport.set(e,i,s,l),r.scissor.set(e,i,s,l)}function eb(r,e,i){const s=new Float32Array(_s),l=new nt(0,1,0);return new Va({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function i_(){return new Va({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function a_(){return new Va({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function Ch(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function nb(r){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const m=h.mapping,p=m===Bd||m===Pd,v=m===Mr||m===Er;if(p||v){let x=e.get(h);const y=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new e_(r)),x=p?i.fromEquirectangular(h,x):i.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),x.texture;if(x!==void 0)return x.texture;{const M=h.image;return p&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new e_(r)),x=p?i.fromEquirectangular(h):i.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),h.addEventListener("dispose",u),x.texture):null}}}return h}function l(h){let m=0;const p=6;for(let v=0;v<p;v++)h[v]!==void 0&&m++;return m===p}function u(h){const m=h.target;m.removeEventListener("dispose",u);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function ib(r){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=r.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Uo("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function ab(r,e,i,s){const l={},u=new WeakMap;function d(x){const y=x.target;y.index!==null&&e.remove(y.index);for(const b in y.attributes)e.remove(y.attributes[b]);for(const b in y.morphAttributes){const A=y.morphAttributes[b];for(let S=0,g=A.length;S<g;S++)e.remove(A[S])}y.removeEventListener("dispose",d),delete l[y.id];const M=u.get(y);M&&(e.remove(M),u.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function h(x,y){return l[y.id]===!0||(y.addEventListener("dispose",d),l[y.id]=!0,i.memory.geometries++),y}function m(x){const y=x.attributes;for(const b in y)e.update(y[b],r.ARRAY_BUFFER);const M=x.morphAttributes;for(const b in M){const A=M[b];for(let S=0,g=A.length;S<g;S++)e.update(A[S],r.ARRAY_BUFFER)}}function p(x){const y=[],M=x.index,b=x.attributes.position;let A=0;if(M!==null){const P=M.array;A=M.version;for(let N=0,D=P.length;N<D;N+=3){const Q=P[N+0],F=P[N+1],z=P[N+2];y.push(Q,F,F,z,z,Q)}}else if(b!==void 0){const P=b.array;A=b.version;for(let N=0,D=P.length/3-1;N<D;N+=3){const Q=N+0,F=N+1,z=N+2;y.push(Q,F,F,z,z,Q)}}else return;const S=new(W_(y)?tv:$_)(y,1);S.version=A;const g=u.get(x);g&&e.remove(g),u.set(x,S)}function v(x){const y=u.get(x);if(y){const M=x.index;M!==null&&y.version<M.version&&p(x)}else p(x);return u.get(x)}return{get:h,update:m,getWireframeAttribute:v}}function sb(r,e,i){let s;function l(y){s=y}let u,d;function h(y){u=y.type,d=y.bytesPerElement}function m(y,M){r.drawElements(s,M,u,y*d),i.update(M,s,1)}function p(y,M,b){b!==0&&(r.drawElementsInstanced(s,M,u,y*d,b),i.update(M,s,b))}function v(y,M,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,u,y,0,b);let S=0;for(let g=0;g<b;g++)S+=M[g];i.update(S,s,1)}function x(y,M,b,A){if(b===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let g=0;g<y.length;g++)p(y[g]/d,M[g],A[g]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,u,y,0,A,0,b);let g=0;for(let P=0;P<b;P++)g+=M[P]*A[P];i.update(g,s,1)}}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=x}function rb(r){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,d,h){switch(i.calls++,d){case r.TRIANGLES:i.triangles+=h*(u/3);break;case r.LINES:i.lines+=h*(u/2);break;case r.LINE_STRIP:i.lines+=h*(u-1);break;case r.LINE_LOOP:i.lines+=h*u;break;case r.POINTS:i.points+=h*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function ob(r,e,i){const s=new WeakMap,l=new Ze;function u(d,h,m){const p=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=v!==void 0?v.length:0;let y=s.get(h);if(y===void 0||y.count!==x){let w=function(){V.dispose(),s.delete(h),h.removeEventListener("dispose",w)};var M=w;y!==void 0&&y.texture.dispose();const b=h.morphAttributes.position!==void 0,A=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,g=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],N=h.morphAttributes.color||[];let D=0;b===!0&&(D=1),A===!0&&(D=2),S===!0&&(D=3);let Q=h.attributes.position.count*D,F=1;Q>e.maxTextureSize&&(F=Math.ceil(Q/e.maxTextureSize),Q=e.maxTextureSize);const z=new Float32Array(Q*F*4*x),V=new Y_(z,Q,F,x);V.type=ia,V.needsUpdate=!0;const U=D*4;for(let H=0;H<x;H++){const ot=g[H],st=P[H],dt=N[H],mt=Q*F*4*H;for(let B=0;B<ot.count;B++){const K=B*U;b===!0&&(l.fromBufferAttribute(ot,B),z[mt+K+0]=l.x,z[mt+K+1]=l.y,z[mt+K+2]=l.z,z[mt+K+3]=0),A===!0&&(l.fromBufferAttribute(st,B),z[mt+K+4]=l.x,z[mt+K+5]=l.y,z[mt+K+6]=l.z,z[mt+K+7]=0),S===!0&&(l.fromBufferAttribute(dt,B),z[mt+K+8]=l.x,z[mt+K+9]=l.y,z[mt+K+10]=l.z,z[mt+K+11]=dt.itemSize===4?l.w:1)}}y={count:x,texture:V,size:new Ae(Q,F)},s.set(h,y),h.addEventListener("dispose",w)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(r,"morphTexture",d.morphTexture,i);else{let b=0;for(let S=0;S<p.length;S++)b+=p[S];const A=h.morphTargetsRelative?1:1-b;m.getUniforms().setValue(r,"morphTargetBaseInfluence",A),m.getUniforms().setValue(r,"morphTargetInfluences",p)}m.getUniforms().setValue(r,"morphTargetsTexture",y.texture,i),m.getUniforms().setValue(r,"morphTargetsTextureSize",y.size)}return{update:u}}function lb(r,e,i,s){let l=new WeakMap;function u(m){const p=s.render.frame,v=m.geometry,x=e.get(m,v);if(l.get(x)!==p&&(e.update(x),l.set(x,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),l.get(m)!==p&&(i.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,r.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const y=m.skeleton;l.get(y)!==p&&(y.update(),l.set(y,p))}return x}function d(){l=new WeakMap}function h(m){const p=m.target;p.removeEventListener("dispose",h),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:u,dispose:d}}class rv extends Hn{constructor(e,i,s,l,u,d,h,m,p,v=xr){if(v!==xr&&v!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===xr&&(s=Ss),s===void 0&&v===Tr&&(s=br),super(null,l,u,d,h,m,v,s,p),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=h!==void 0?h:yi,this.minFilter=m!==void 0?m:yi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const ov=new Hn,s_=new rv(1,1),lv=new Y_,cv=new YS,uv=new iv,r_=[],o_=[],l_=new Float32Array(16),c_=new Float32Array(9),u_=new Float32Array(4);function Dr(r,e,i){const s=r[0];if(s<=0||s>0)return r;const l=e*i;let u=r_[l];if(u===void 0&&(u=new Float32Array(l),r_[l]=u),e!==0){s.toArray(u,0);for(let d=1,h=0;d!==e;++d)h+=i,r[d].toArray(u,h)}return u}function on(r,e){if(r.length!==e.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==e[i])return!1;return!0}function ln(r,e){for(let i=0,s=e.length;i<s;i++)r[i]=e[i]}function Oc(r,e){let i=o_[e];i===void 0&&(i=new Int32Array(e),o_[e]=i);for(let s=0;s!==e;++s)i[s]=r.allocateTextureUnit();return i}function cb(r,e){const i=this.cache;i[0]!==e&&(r.uniform1f(this.addr,e),i[0]=e)}function ub(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(on(i,e))return;r.uniform2fv(this.addr,e),ln(i,e)}}function fb(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(on(i,e))return;r.uniform3fv(this.addr,e),ln(i,e)}}function db(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(on(i,e))return;r.uniform4fv(this.addr,e),ln(i,e)}}function hb(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(on(i,e))return;r.uniformMatrix2fv(this.addr,!1,e),ln(i,e)}else{if(on(i,s))return;u_.set(s),r.uniformMatrix2fv(this.addr,!1,u_),ln(i,s)}}function pb(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(on(i,e))return;r.uniformMatrix3fv(this.addr,!1,e),ln(i,e)}else{if(on(i,s))return;c_.set(s),r.uniformMatrix3fv(this.addr,!1,c_),ln(i,s)}}function mb(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(on(i,e))return;r.uniformMatrix4fv(this.addr,!1,e),ln(i,e)}else{if(on(i,s))return;l_.set(s),r.uniformMatrix4fv(this.addr,!1,l_),ln(i,s)}}function gb(r,e){const i=this.cache;i[0]!==e&&(r.uniform1i(this.addr,e),i[0]=e)}function _b(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(on(i,e))return;r.uniform2iv(this.addr,e),ln(i,e)}}function vb(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(on(i,e))return;r.uniform3iv(this.addr,e),ln(i,e)}}function xb(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(on(i,e))return;r.uniform4iv(this.addr,e),ln(i,e)}}function yb(r,e){const i=this.cache;i[0]!==e&&(r.uniform1ui(this.addr,e),i[0]=e)}function Sb(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(on(i,e))return;r.uniform2uiv(this.addr,e),ln(i,e)}}function Mb(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(on(i,e))return;r.uniform3uiv(this.addr,e),ln(i,e)}}function Eb(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(on(i,e))return;r.uniform4uiv(this.addr,e),ln(i,e)}}function bb(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let u;this.type===r.SAMPLER_2D_SHADOW?(s_.compareFunction=j_,u=s_):u=ov,i.setTexture2D(e||u,l)}function Tb(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||cv,l)}function Ab(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||uv,l)}function Rb(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||lv,l)}function Cb(r){switch(r){case 5126:return cb;case 35664:return ub;case 35665:return fb;case 35666:return db;case 35674:return hb;case 35675:return pb;case 35676:return mb;case 5124:case 35670:return gb;case 35667:case 35671:return _b;case 35668:case 35672:return vb;case 35669:case 35673:return xb;case 5125:return yb;case 36294:return Sb;case 36295:return Mb;case 36296:return Eb;case 35678:case 36198:case 36298:case 36306:case 35682:return bb;case 35679:case 36299:case 36307:return Tb;case 35680:case 36300:case 36308:case 36293:return Ab;case 36289:case 36303:case 36311:case 36292:return Rb}}function wb(r,e){r.uniform1fv(this.addr,e)}function Db(r,e){const i=Dr(e,this.size,2);r.uniform2fv(this.addr,i)}function Ub(r,e){const i=Dr(e,this.size,3);r.uniform3fv(this.addr,i)}function Lb(r,e){const i=Dr(e,this.size,4);r.uniform4fv(this.addr,i)}function Nb(r,e){const i=Dr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function Ob(r,e){const i=Dr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function zb(r,e){const i=Dr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function Bb(r,e){r.uniform1iv(this.addr,e)}function Pb(r,e){r.uniform2iv(this.addr,e)}function Ib(r,e){r.uniform3iv(this.addr,e)}function Fb(r,e){r.uniform4iv(this.addr,e)}function Hb(r,e){r.uniform1uiv(this.addr,e)}function Gb(r,e){r.uniform2uiv(this.addr,e)}function Vb(r,e){r.uniform3uiv(this.addr,e)}function kb(r,e){r.uniform4uiv(this.addr,e)}function Xb(r,e,i){const s=this.cache,l=e.length,u=Oc(i,l);on(s,u)||(r.uniform1iv(this.addr,u),ln(s,u));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||ov,u[d])}function jb(r,e,i){const s=this.cache,l=e.length,u=Oc(i,l);on(s,u)||(r.uniform1iv(this.addr,u),ln(s,u));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||cv,u[d])}function Wb(r,e,i){const s=this.cache,l=e.length,u=Oc(i,l);on(s,u)||(r.uniform1iv(this.addr,u),ln(s,u));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||uv,u[d])}function qb(r,e,i){const s=this.cache,l=e.length,u=Oc(i,l);on(s,u)||(r.uniform1iv(this.addr,u),ln(s,u));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||lv,u[d])}function Yb(r){switch(r){case 5126:return wb;case 35664:return Db;case 35665:return Ub;case 35666:return Lb;case 35674:return Nb;case 35675:return Ob;case 35676:return zb;case 5124:case 35670:return Bb;case 35667:case 35671:return Pb;case 35668:case 35672:return Ib;case 35669:case 35673:return Fb;case 5125:return Hb;case 36294:return Gb;case 36295:return Vb;case 36296:return kb;case 35678:case 36198:case 36298:case 36306:case 35682:return Xb;case 35679:case 36299:case 36307:return jb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return qb}}class Zb{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=Cb(i.type)}}class Kb{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Yb(i.type)}}class Qb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(e,i[h.id],s)}}}const Ed=/(\w+)(\])?(\[|\.)?/g;function f_(r,e){r.seq.push(e),r.map[e.id]=e}function Jb(r,e,i){const s=r.name,l=s.length;for(Ed.lastIndex=0;;){const u=Ed.exec(s),d=Ed.lastIndex;let h=u[1];const m=u[2]==="]",p=u[3];if(m&&(h=h|0),p===void 0||p==="["&&d+2===l){f_(i,p===void 0?new Zb(h,r,e):new Kb(h,r,e));break}else{let x=i.map[h];x===void 0&&(x=new Qb(h),f_(i,x)),i=x}}}class Ec{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=e.getActiveUniform(i,l),d=e.getUniformLocation(i,u.name);Jb(u,d,this)}}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,d=i.length;u!==d;++u){const h=i[u],m=s[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function d_(r,e,i){const s=r.createShader(e);return r.shaderSource(s,i),r.compileShader(s),s}const $b=37297;let tT=0;function eT(r,e){const i=r.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let d=l;d<u;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const h_=new oe;function nT(r){Me._getMatrix(h_,Me.workingColorSpace,r);const e=`mat3( ${h_.elements.map(i=>i.toFixed(4))} )`;switch(Me.getTransfer(r)){case Uc:return[e,"LinearTransferOETF"];case Ie:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function p_(r,e,i){const s=r.getShaderParameter(e,r.COMPILE_STATUS),l=r.getShaderInfoLog(e).trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return i.toUpperCase()+`

`+l+`

`+eT(r.getShaderSource(e),d)}else return l}function iT(r,e){const i=nT(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function aT(r,e){let i;switch(e){case SS:i="Linear";break;case MS:i="Reinhard";break;case ES:i="Cineon";break;case bS:i="ACESFilmic";break;case AS:i="AgX";break;case RS:i="Neutral";break;case TS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const mc=new nt;function sT(){Me.getLuminanceCoefficients(mc);const r=mc.x.toFixed(4),e=mc.y.toFixed(4),i=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rT(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function oT(r){const e=[];for(const i in r){const s=r[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function lT(r,e){const i={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=r.getActiveAttrib(e,l),d=u.name;let h=1;u.type===r.FLOAT_MAT2&&(h=2),u.type===r.FLOAT_MAT3&&(h=3),u.type===r.FLOAT_MAT4&&(h=4),i[d]={type:u.type,location:r.getAttribLocation(e,d),locationSize:h}}return i}function Lo(r){return r!==""}function m_(r,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function g_(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cT=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(r){return r.replace(cT,fT)}const uT=new Map;function fT(r,e){let i=le[e];if(i===void 0){const s=uT.get(e);if(s!==void 0)i=le[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return hh(i)}const dT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function __(r){return r.replace(dT,hT)}function hT(r,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function v_(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function pT(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===U_?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===tS?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ea&&(e="SHADOWMAP_TYPE_VSM"),e}function mT(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Mr:case Er:e="ENVMAP_TYPE_CUBE";break;case Dc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gT(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Er:e="ENVMAP_MODE_REFRACTION";break}return e}function _T(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case L_:e="ENVMAP_BLENDING_MULTIPLY";break;case xS:e="ENVMAP_BLENDING_MIX";break;case yS:e="ENVMAP_BLENDING_ADD";break}return e}function vT(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function xT(r,e,i,s){const l=r.getContext(),u=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=pT(i),p=mT(i),v=gT(i),x=_T(i),y=vT(i),M=rT(i),b=oT(u),A=l.createProgram();let S,g,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Lo).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Lo).join(`
`),g.length>0&&(g+=`
`)):(S=[v_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),g=[v_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+x:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ha?"#define TONE_MAPPING":"",i.toneMapping!==Ha?le.tonemapping_pars_fragment:"",i.toneMapping!==Ha?aT("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,iT("linearToOutputTexel",i.outputColorSpace),sT(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Lo).join(`
`)),d=hh(d),d=m_(d,i),d=g_(d,i),h=hh(h),h=m_(h,i),h=g_(h,i),d=__(d),h=__(h),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",i.glslVersion===U0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===U0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const N=P+S+d,D=P+g+h,Q=d_(l,l.VERTEX_SHADER,N),F=d_(l,l.FRAGMENT_SHADER,D);l.attachShader(A,Q),l.attachShader(A,F),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function z(H){if(r.debug.checkShaderErrors){const ot=l.getProgramInfoLog(A).trim(),st=l.getShaderInfoLog(Q).trim(),dt=l.getShaderInfoLog(F).trim();let mt=!0,B=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(mt=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,A,Q,F);else{const K=p_(l,Q,"vertex"),Z=p_(l,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+ot+`
`+K+`
`+Z)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(st===""||dt==="")&&(B=!1);B&&(H.diagnostics={runnable:mt,programLog:ot,vertexShader:{log:st,prefix:S},fragmentShader:{log:dt,prefix:g}})}l.deleteShader(Q),l.deleteShader(F),V=new Ec(l,A),U=lT(l,A)}let V;this.getUniforms=function(){return V===void 0&&z(this),V};let U;this.getAttributes=function(){return U===void 0&&z(this),U};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(A,$b)),w},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=tT++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=Q,this.fragmentShader=F,this}let yT=0;class ST{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(u)===!1&&(d.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new MT(e),i.set(e,s)),s}}class MT{constructor(e){this.id=yT++,this.code=e,this.usedTimes=0}}function ET(r,e,i,s,l,u,d){const h=new K_,m=new ST,p=new Set,v=[],x=l.logarithmicDepthBuffer,y=l.vertexTextures;let M=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(U){return p.add(U),U===0?"uv":`uv${U}`}function S(U,w,H,ot,st){const dt=ot.fog,mt=st.geometry,B=U.isMeshStandardMaterial?ot.environment:null,K=(U.isMeshStandardMaterial?i:e).get(U.envMap||B),Z=K&&K.mapping===Dc?K.image.height:null,St=b[U.type];U.precision!==null&&(M=l.getMaxPrecision(U.precision),M!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",M,"instead."));const bt=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,O=bt!==void 0?bt.length:0;let it=0;mt.morphAttributes.position!==void 0&&(it=1),mt.morphAttributes.normal!==void 0&&(it=2),mt.morphAttributes.color!==void 0&&(it=3);let yt,Y,ut,Et;if(St){const Se=Ri[St];yt=Se.vertexShader,Y=Se.fragmentShader}else yt=U.vertexShader,Y=U.fragmentShader,m.update(U),ut=m.getVertexShaderID(U),Et=m.getFragmentShaderID(U);const xt=r.getRenderTarget(),Ht=r.state.buffers.depth.getReversed(),Ft=st.isInstancedMesh===!0,ne=st.isBatchedMesh===!0,Le=!!U.map,ue=!!U.matcap,Ve=!!K,W=!!U.aoMap,Sn=!!U.lightMap,ce=!!U.bumpMap,he=!!U.normalMap,Zt=!!U.displacementMap,Ce=!!U.emissiveMap,qt=!!U.metalnessMap,L=!!U.roughnessMap,T=U.anisotropy>0,et=U.clearcoat>0,ht=U.dispersion>0,Mt=U.iridescence>0,gt=U.sheen>0,Xt=U.transmission>0,Ut=T&&!!U.anisotropyMap,zt=et&&!!U.clearcoatMap,pe=et&&!!U.clearcoatNormalMap,At=et&&!!U.clearcoatRoughnessMap,Bt=Mt&&!!U.iridescenceMap,Yt=Mt&&!!U.iridescenceThicknessMap,jt=gt&&!!U.sheenColorMap,Ot=gt&&!!U.sheenRoughnessMap,Jt=!!U.specularMap,ae=!!U.specularColorMap,Ne=!!U.specularIntensityMap,k=Xt&&!!U.transmissionMap,Rt=Xt&&!!U.thicknessMap,ct=!!U.gradientMap,vt=!!U.alphaMap,Ct=U.alphaTest>0,Lt=!!U.alphaHash,$t=!!U.extensions;let ke=Ha;U.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(ke=r.toneMapping);const an={shaderID:St,shaderType:U.type,shaderName:U.name,vertexShader:yt,fragmentShader:Y,defines:U.defines,customVertexShaderID:ut,customFragmentShaderID:Et,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:M,batching:ne,batchingColor:ne&&st._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&st.instanceColor!==null,instancingMorph:Ft&&st.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:xt===null?r.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Rr,alphaToCoverage:!!U.alphaToCoverage,map:Le,matcap:ue,envMap:Ve,envMapMode:Ve&&K.mapping,envMapCubeUVHeight:Z,aoMap:W,lightMap:Sn,bumpMap:ce,normalMap:he,displacementMap:y&&Zt,emissiveMap:Ce,normalMapObjectSpace:he&&U.normalMapType===US,normalMapTangentSpace:he&&U.normalMapType===X_,metalnessMap:qt,roughnessMap:L,anisotropy:T,anisotropyMap:Ut,clearcoat:et,clearcoatMap:zt,clearcoatNormalMap:pe,clearcoatRoughnessMap:At,dispersion:ht,iridescence:Mt,iridescenceMap:Bt,iridescenceThicknessMap:Yt,sheen:gt,sheenColorMap:jt,sheenRoughnessMap:Ot,specularMap:Jt,specularColorMap:ae,specularIntensityMap:Ne,transmission:Xt,transmissionMap:k,thicknessMap:Rt,gradientMap:ct,opaque:U.transparent===!1&&U.blending===vr&&U.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ct,alphaHash:Lt,combine:U.combine,mapUv:Le&&A(U.map.channel),aoMapUv:W&&A(U.aoMap.channel),lightMapUv:Sn&&A(U.lightMap.channel),bumpMapUv:ce&&A(U.bumpMap.channel),normalMapUv:he&&A(U.normalMap.channel),displacementMapUv:Zt&&A(U.displacementMap.channel),emissiveMapUv:Ce&&A(U.emissiveMap.channel),metalnessMapUv:qt&&A(U.metalnessMap.channel),roughnessMapUv:L&&A(U.roughnessMap.channel),anisotropyMapUv:Ut&&A(U.anisotropyMap.channel),clearcoatMapUv:zt&&A(U.clearcoatMap.channel),clearcoatNormalMapUv:pe&&A(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&A(U.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&A(U.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&A(U.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&A(U.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&A(U.sheenRoughnessMap.channel),specularMapUv:Jt&&A(U.specularMap.channel),specularColorMapUv:ae&&A(U.specularColorMap.channel),specularIntensityMapUv:Ne&&A(U.specularIntensityMap.channel),transmissionMapUv:k&&A(U.transmissionMap.channel),thicknessMapUv:Rt&&A(U.thicknessMap.channel),alphaMapUv:vt&&A(U.alphaMap.channel),vertexTangents:!!mt.attributes.tangent&&(he||T),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!mt.attributes.uv&&(Le||vt),fog:!!dt,useFog:U.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:x,reverseDepthBuffer:Ht,skinning:st.isSkinnedMesh===!0,morphTargets:mt.morphAttributes.position!==void 0,morphNormals:mt.morphAttributes.normal!==void 0,morphColors:mt.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:it,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:U.dithering,shadowMapEnabled:r.shadowMap.enabled&&H.length>0,shadowMapType:r.shadowMap.type,toneMapping:ke,decodeVideoTexture:Le&&U.map.isVideoTexture===!0&&Me.getTransfer(U.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ce&&U.emissiveMap.isVideoTexture===!0&&Me.getTransfer(U.emissiveMap.colorSpace)===Ie,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===na,flipSided:U.side===Fn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:$t&&U.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&U.extensions.multiDraw===!0||ne)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return an.vertexUv1s=p.has(1),an.vertexUv2s=p.has(2),an.vertexUv3s=p.has(3),p.clear(),an}function g(U){const w=[];if(U.shaderID?w.push(U.shaderID):(w.push(U.customVertexShaderID),w.push(U.customFragmentShaderID)),U.defines!==void 0)for(const H in U.defines)w.push(H),w.push(U.defines[H]);return U.isRawShaderMaterial===!1&&(P(w,U),N(w,U),w.push(r.outputColorSpace)),w.push(U.customProgramCacheKey),w.join()}function P(U,w){U.push(w.precision),U.push(w.outputColorSpace),U.push(w.envMapMode),U.push(w.envMapCubeUVHeight),U.push(w.mapUv),U.push(w.alphaMapUv),U.push(w.lightMapUv),U.push(w.aoMapUv),U.push(w.bumpMapUv),U.push(w.normalMapUv),U.push(w.displacementMapUv),U.push(w.emissiveMapUv),U.push(w.metalnessMapUv),U.push(w.roughnessMapUv),U.push(w.anisotropyMapUv),U.push(w.clearcoatMapUv),U.push(w.clearcoatNormalMapUv),U.push(w.clearcoatRoughnessMapUv),U.push(w.iridescenceMapUv),U.push(w.iridescenceThicknessMapUv),U.push(w.sheenColorMapUv),U.push(w.sheenRoughnessMapUv),U.push(w.specularMapUv),U.push(w.specularColorMapUv),U.push(w.specularIntensityMapUv),U.push(w.transmissionMapUv),U.push(w.thicknessMapUv),U.push(w.combine),U.push(w.fogExp2),U.push(w.sizeAttenuation),U.push(w.morphTargetsCount),U.push(w.morphAttributeCount),U.push(w.numDirLights),U.push(w.numPointLights),U.push(w.numSpotLights),U.push(w.numSpotLightMaps),U.push(w.numHemiLights),U.push(w.numRectAreaLights),U.push(w.numDirLightShadows),U.push(w.numPointLightShadows),U.push(w.numSpotLightShadows),U.push(w.numSpotLightShadowsWithMaps),U.push(w.numLightProbes),U.push(w.shadowMapType),U.push(w.toneMapping),U.push(w.numClippingPlanes),U.push(w.numClipIntersection),U.push(w.depthPacking)}function N(U,w){h.disableAll(),w.supportsVertexTextures&&h.enable(0),w.instancing&&h.enable(1),w.instancingColor&&h.enable(2),w.instancingMorph&&h.enable(3),w.matcap&&h.enable(4),w.envMap&&h.enable(5),w.normalMapObjectSpace&&h.enable(6),w.normalMapTangentSpace&&h.enable(7),w.clearcoat&&h.enable(8),w.iridescence&&h.enable(9),w.alphaTest&&h.enable(10),w.vertexColors&&h.enable(11),w.vertexAlphas&&h.enable(12),w.vertexUv1s&&h.enable(13),w.vertexUv2s&&h.enable(14),w.vertexUv3s&&h.enable(15),w.vertexTangents&&h.enable(16),w.anisotropy&&h.enable(17),w.alphaHash&&h.enable(18),w.batching&&h.enable(19),w.dispersion&&h.enable(20),w.batchingColor&&h.enable(21),U.push(h.mask),h.disableAll(),w.fog&&h.enable(0),w.useFog&&h.enable(1),w.flatShading&&h.enable(2),w.logarithmicDepthBuffer&&h.enable(3),w.reverseDepthBuffer&&h.enable(4),w.skinning&&h.enable(5),w.morphTargets&&h.enable(6),w.morphNormals&&h.enable(7),w.morphColors&&h.enable(8),w.premultipliedAlpha&&h.enable(9),w.shadowMapEnabled&&h.enable(10),w.doubleSided&&h.enable(11),w.flipSided&&h.enable(12),w.useDepthPacking&&h.enable(13),w.dithering&&h.enable(14),w.transmission&&h.enable(15),w.sheen&&h.enable(16),w.opaque&&h.enable(17),w.pointsUvs&&h.enable(18),w.decodeVideoTexture&&h.enable(19),w.decodeVideoTextureEmissive&&h.enable(20),w.alphaToCoverage&&h.enable(21),U.push(h.mask)}function D(U){const w=b[U.type];let H;if(w){const ot=Ri[w];H=rM.clone(ot.uniforms)}else H=U.uniforms;return H}function Q(U,w){let H;for(let ot=0,st=v.length;ot<st;ot++){const dt=v[ot];if(dt.cacheKey===w){H=dt,++H.usedTimes;break}}return H===void 0&&(H=new xT(r,w,U,u),v.push(H)),H}function F(U){if(--U.usedTimes===0){const w=v.indexOf(U);v[w]=v[v.length-1],v.pop(),U.destroy()}}function z(U){m.remove(U)}function V(){m.dispose()}return{getParameters:S,getProgramCacheKey:g,getUniforms:D,acquireProgram:Q,releaseProgram:F,releaseShaderCache:z,programs:v,dispose:V}}function bT(){let r=new WeakMap;function e(d){return r.has(d)}function i(d){let h=r.get(d);return h===void 0&&(h={},r.set(d,h)),h}function s(d){r.delete(d)}function l(d,h,m){r.get(d)[h]=m}function u(){r=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function TT(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function x_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function y_(){const r=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function d(x,y,M,b,A,S){let g=r[e];return g===void 0?(g={id:x.id,object:x,geometry:y,material:M,groupOrder:b,renderOrder:x.renderOrder,z:A,group:S},r[e]=g):(g.id=x.id,g.object=x,g.geometry=y,g.material=M,g.groupOrder=b,g.renderOrder=x.renderOrder,g.z=A,g.group=S),e++,g}function h(x,y,M,b,A,S){const g=d(x,y,M,b,A,S);M.transmission>0?s.push(g):M.transparent===!0?l.push(g):i.push(g)}function m(x,y,M,b,A,S){const g=d(x,y,M,b,A,S);M.transmission>0?s.unshift(g):M.transparent===!0?l.unshift(g):i.unshift(g)}function p(x,y){i.length>1&&i.sort(x||TT),s.length>1&&s.sort(y||x_),l.length>1&&l.sort(y||x_)}function v(){for(let x=e,y=r.length;x<y;x++){const M=r[x];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:h,unshift:m,finish:v,sort:p}}function AT(){let r=new WeakMap;function e(s,l){const u=r.get(s);let d;return u===void 0?(d=new y_,r.set(s,[d])):l>=u.length?(d=new y_,u.push(d)):d=u[l],d}function i(){r=new WeakMap}return{get:e,dispose:i}}function RT(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new nt,color:new _e};break;case"SpotLight":i={position:new nt,direction:new nt,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new nt,color:new _e,distance:0,decay:0};break;case"HemisphereLight":i={direction:new nt,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":i={color:new _e,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return r[e.id]=i,i}}}function CT(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=i,i}}}let wT=0;function DT(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function UT(r){const e=new RT,i=CT(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new nt);const l=new nt,u=new je,d=new je;function h(p){let v=0,x=0,y=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let M=0,b=0,A=0,S=0,g=0,P=0,N=0,D=0,Q=0,F=0,z=0;p.sort(DT);for(let U=0,w=p.length;U<w;U++){const H=p[U],ot=H.color,st=H.intensity,dt=H.distance,mt=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)v+=ot.r*st,x+=ot.g*st,y+=ot.b*st;else if(H.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(H.sh.coefficients[B],st);z++}else if(H.isDirectionalLight){const B=e.get(H);if(B.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const K=H.shadow,Z=i.get(H);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,s.directionalShadow[M]=Z,s.directionalShadowMap[M]=mt,s.directionalShadowMatrix[M]=H.shadow.matrix,P++}s.directional[M]=B,M++}else if(H.isSpotLight){const B=e.get(H);B.position.setFromMatrixPosition(H.matrixWorld),B.color.copy(ot).multiplyScalar(st),B.distance=dt,B.coneCos=Math.cos(H.angle),B.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),B.decay=H.decay,s.spot[A]=B;const K=H.shadow;if(H.map&&(s.spotLightMap[Q]=H.map,Q++,K.updateMatrices(H),H.castShadow&&F++),s.spotLightMatrix[A]=K.matrix,H.castShadow){const Z=i.get(H);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,s.spotShadow[A]=Z,s.spotShadowMap[A]=mt,D++}A++}else if(H.isRectAreaLight){const B=e.get(H);B.color.copy(ot).multiplyScalar(st),B.halfWidth.set(H.width*.5,0,0),B.halfHeight.set(0,H.height*.5,0),s.rectArea[S]=B,S++}else if(H.isPointLight){const B=e.get(H);if(B.color.copy(H.color).multiplyScalar(H.intensity),B.distance=H.distance,B.decay=H.decay,H.castShadow){const K=H.shadow,Z=i.get(H);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,Z.shadowCameraNear=K.camera.near,Z.shadowCameraFar=K.camera.far,s.pointShadow[b]=Z,s.pointShadowMap[b]=mt,s.pointShadowMatrix[b]=H.shadow.matrix,N++}s.point[b]=B,b++}else if(H.isHemisphereLight){const B=e.get(H);B.skyColor.copy(H.color).multiplyScalar(st),B.groundColor.copy(H.groundColor).multiplyScalar(st),s.hemi[g]=B,g++}}S>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Nt.LTC_FLOAT_1,s.rectAreaLTC2=Nt.LTC_FLOAT_2):(s.rectAreaLTC1=Nt.LTC_HALF_1,s.rectAreaLTC2=Nt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=x,s.ambient[2]=y;const V=s.hash;(V.directionalLength!==M||V.pointLength!==b||V.spotLength!==A||V.rectAreaLength!==S||V.hemiLength!==g||V.numDirectionalShadows!==P||V.numPointShadows!==N||V.numSpotShadows!==D||V.numSpotMaps!==Q||V.numLightProbes!==z)&&(s.directional.length=M,s.spot.length=A,s.rectArea.length=S,s.point.length=b,s.hemi.length=g,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=D+Q-F,s.spotLightMap.length=Q,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=z,V.directionalLength=M,V.pointLength=b,V.spotLength=A,V.rectAreaLength=S,V.hemiLength=g,V.numDirectionalShadows=P,V.numPointShadows=N,V.numSpotShadows=D,V.numSpotMaps=Q,V.numLightProbes=z,s.version=wT++)}function m(p,v){let x=0,y=0,M=0,b=0,A=0;const S=v.matrixWorldInverse;for(let g=0,P=p.length;g<P;g++){const N=p[g];if(N.isDirectionalLight){const D=s.directional[x];D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(S),x++}else if(N.isSpotLight){const D=s.spot[M];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(S),M++}else if(N.isRectAreaLight){const D=s.rectArea[b];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(S),d.identity(),u.copy(N.matrixWorld),u.premultiply(S),d.extractRotation(u),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),b++}else if(N.isPointLight){const D=s.point[y];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(S),y++}else if(N.isHemisphereLight){const D=s.hemi[A];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(S),A++}}}return{setup:h,setupView:m,state:s}}function S_(r){const e=new UT(r),i=[],s=[];function l(v){p.camera=v,i.length=0,s.length=0}function u(v){i.push(v)}function d(v){s.push(v)}function h(){e.setup(i)}function m(v){e.setupView(i,v)}const p={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:h,setupLightsView:m,pushLight:u,pushShadow:d}}function LT(r){let e=new WeakMap;function i(l,u=0){const d=e.get(l);let h;return d===void 0?(h=new S_(r),e.set(l,[h])):u>=d.length?(h=new S_(r),d.push(h)):h=d[u],h}function s(){e=new WeakMap}return{get:i,dispose:s}}class NT extends wr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class OT extends wr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const zT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function PT(r,e,i){let s=new Rh;const l=new Ae,u=new Ae,d=new Ze,h=new NT({depthPacking:DS}),m=new OT,p={},v=i.maxTextureSize,x={[Ga]:Fn,[Fn]:Ga,[na]:na},y=new Va({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:zT,fragmentShader:BT}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const b=new Si;b.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new In(b,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=U_;let g=this.type;this.render=function(F,z,V){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;const U=r.getRenderTarget(),w=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),ot=r.state;ot.setBlending(Fa),ot.buffers.color.setClear(1,1,1,1),ot.buffers.depth.setTest(!0),ot.setScissorTest(!1);const st=g!==ea&&this.type===ea,dt=g===ea&&this.type!==ea;for(let mt=0,B=F.length;mt<B;mt++){const K=F[mt],Z=K.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const St=Z.getFrameExtents();if(l.multiply(St),u.copy(Z.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(u.x=Math.floor(v/St.x),l.x=u.x*St.x,Z.mapSize.x=u.x),l.y>v&&(u.y=Math.floor(v/St.y),l.y=u.y*St.y,Z.mapSize.y=u.y)),Z.map===null||st===!0||dt===!0){const O=this.type!==ea?{minFilter:yi,magFilter:yi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Ms(l.x,l.y,O),Z.map.texture.name=K.name+".shadowMap",Z.camera.updateProjectionMatrix()}r.setRenderTarget(Z.map),r.clear();const bt=Z.getViewportCount();for(let O=0;O<bt;O++){const it=Z.getViewport(O);d.set(u.x*it.x,u.y*it.y,u.x*it.z,u.y*it.w),ot.viewport(d),Z.updateMatrices(K,O),s=Z.getFrustum(),D(z,V,Z.camera,K,this.type)}Z.isPointLightShadow!==!0&&this.type===ea&&P(Z,V),Z.needsUpdate=!1}g=this.type,S.needsUpdate=!1,r.setRenderTarget(U,w,H)};function P(F,z){const V=e.update(A);y.defines.VSM_SAMPLES!==F.blurSamples&&(y.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Ms(l.x,l.y)),y.uniforms.shadow_pass.value=F.map.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,r.setRenderTarget(F.mapPass),r.clear(),r.renderBufferDirect(z,null,V,y,A,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value=F.mapSize,M.uniforms.radius.value=F.radius,r.setRenderTarget(F.map),r.clear(),r.renderBufferDirect(z,null,V,M,A,null)}function N(F,z,V,U){let w=null;const H=V.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(H!==void 0)w=H;else if(w=V.isPointLight===!0?m:h,r.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const ot=w.uuid,st=z.uuid;let dt=p[ot];dt===void 0&&(dt={},p[ot]=dt);let mt=dt[st];mt===void 0&&(mt=w.clone(),dt[st]=mt,z.addEventListener("dispose",Q)),w=mt}if(w.visible=z.visible,w.wireframe=z.wireframe,U===ea?w.side=z.shadowSide!==null?z.shadowSide:z.side:w.side=z.shadowSide!==null?z.shadowSide:x[z.side],w.alphaMap=z.alphaMap,w.alphaTest=z.alphaTest,w.map=z.map,w.clipShadows=z.clipShadows,w.clippingPlanes=z.clippingPlanes,w.clipIntersection=z.clipIntersection,w.displacementMap=z.displacementMap,w.displacementScale=z.displacementScale,w.displacementBias=z.displacementBias,w.wireframeLinewidth=z.wireframeLinewidth,w.linewidth=z.linewidth,V.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const ot=r.properties.get(w);ot.light=V}return w}function D(F,z,V,U,w){if(F.visible===!1)return;if(F.layers.test(z.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===ea)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,F.matrixWorld);const st=e.update(F),dt=F.material;if(Array.isArray(dt)){const mt=st.groups;for(let B=0,K=mt.length;B<K;B++){const Z=mt[B],St=dt[Z.materialIndex];if(St&&St.visible){const bt=N(F,St,U,w);F.onBeforeShadow(r,F,z,V,st,bt,Z),r.renderBufferDirect(V,null,st,bt,F,Z),F.onAfterShadow(r,F,z,V,st,bt,Z)}}}else if(dt.visible){const mt=N(F,dt,U,w);F.onBeforeShadow(r,F,z,V,st,mt,null),r.renderBufferDirect(V,null,st,mt,F,null),F.onAfterShadow(r,F,z,V,st,mt,null)}}const ot=F.children;for(let st=0,dt=ot.length;st<dt;st++)D(ot[st],z,V,U,w)}function Q(F){F.target.removeEventListener("dispose",Q);for(const V in p){const U=p[V],w=F.target.uuid;w in U&&(U[w].dispose(),delete U[w])}}}const IT={[wd]:Dd,[Ud]:Od,[Ld]:zd,[Sr]:Nd,[Dd]:wd,[Od]:Ud,[zd]:Ld,[Nd]:Sr};function FT(r,e){function i(){let k=!1;const Rt=new Ze;let ct=null;const vt=new Ze(0,0,0,0);return{setMask:function(Ct){ct!==Ct&&!k&&(r.colorMask(Ct,Ct,Ct,Ct),ct=Ct)},setLocked:function(Ct){k=Ct},setClear:function(Ct,Lt,$t,ke,an){an===!0&&(Ct*=ke,Lt*=ke,$t*=ke),Rt.set(Ct,Lt,$t,ke),vt.equals(Rt)===!1&&(r.clearColor(Ct,Lt,$t,ke),vt.copy(Rt))},reset:function(){k=!1,ct=null,vt.set(-1,0,0,0)}}}function s(){let k=!1,Rt=!1,ct=null,vt=null,Ct=null;return{setReversed:function(Lt){if(Rt!==Lt){const $t=e.get("EXT_clip_control");Rt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const ke=Ct;Ct=null,this.setClear(ke)}Rt=Lt},getReversed:function(){return Rt},setTest:function(Lt){Lt?xt(r.DEPTH_TEST):Ht(r.DEPTH_TEST)},setMask:function(Lt){ct!==Lt&&!k&&(r.depthMask(Lt),ct=Lt)},setFunc:function(Lt){if(Rt&&(Lt=IT[Lt]),vt!==Lt){switch(Lt){case wd:r.depthFunc(r.NEVER);break;case Dd:r.depthFunc(r.ALWAYS);break;case Ud:r.depthFunc(r.LESS);break;case Sr:r.depthFunc(r.LEQUAL);break;case Ld:r.depthFunc(r.EQUAL);break;case Nd:r.depthFunc(r.GEQUAL);break;case Od:r.depthFunc(r.GREATER);break;case zd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}vt=Lt}},setLocked:function(Lt){k=Lt},setClear:function(Lt){Ct!==Lt&&(Rt&&(Lt=1-Lt),r.clearDepth(Lt),Ct=Lt)},reset:function(){k=!1,ct=null,vt=null,Ct=null,Rt=!1}}}function l(){let k=!1,Rt=null,ct=null,vt=null,Ct=null,Lt=null,$t=null,ke=null,an=null;return{setTest:function(Se){k||(Se?xt(r.STENCIL_TEST):Ht(r.STENCIL_TEST))},setMask:function(Se){Rt!==Se&&!k&&(r.stencilMask(Se),Rt=Se)},setFunc:function(Se,dn,ci){(ct!==Se||vt!==dn||Ct!==ci)&&(r.stencilFunc(Se,dn,ci),ct=Se,vt=dn,Ct=ci)},setOp:function(Se,dn,ci){(Lt!==Se||$t!==dn||ke!==ci)&&(r.stencilOp(Se,dn,ci),Lt=Se,$t=dn,ke=ci)},setLocked:function(Se){k=Se},setClear:function(Se){an!==Se&&(r.clearStencil(Se),an=Se)},reset:function(){k=!1,Rt=null,ct=null,vt=null,Ct=null,Lt=null,$t=null,ke=null,an=null}}}const u=new i,d=new s,h=new l,m=new WeakMap,p=new WeakMap;let v={},x={},y=new WeakMap,M=[],b=null,A=!1,S=null,g=null,P=null,N=null,D=null,Q=null,F=null,z=new _e(0,0,0),V=0,U=!1,w=null,H=null,ot=null,st=null,dt=null;const mt=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,K=0;const Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Z)[1]),B=K>=1):Z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),B=K>=2);let St=null,bt={};const O=r.getParameter(r.SCISSOR_BOX),it=r.getParameter(r.VIEWPORT),yt=new Ze().fromArray(O),Y=new Ze().fromArray(it);function ut(k,Rt,ct,vt){const Ct=new Uint8Array(4),Lt=r.createTexture();r.bindTexture(k,Lt),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let $t=0;$t<ct;$t++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(Rt,0,r.RGBA,1,1,vt,0,r.RGBA,r.UNSIGNED_BYTE,Ct):r.texImage2D(Rt+$t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ct);return Lt}const Et={};Et[r.TEXTURE_2D]=ut(r.TEXTURE_2D,r.TEXTURE_2D,1),Et[r.TEXTURE_CUBE_MAP]=ut(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[r.TEXTURE_2D_ARRAY]=ut(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Et[r.TEXTURE_3D]=ut(r.TEXTURE_3D,r.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),xt(r.DEPTH_TEST),d.setFunc(Sr),ce(!1),he(T0),xt(r.CULL_FACE),W(Fa);function xt(k){v[k]!==!0&&(r.enable(k),v[k]=!0)}function Ht(k){v[k]!==!1&&(r.disable(k),v[k]=!1)}function Ft(k,Rt){return x[k]!==Rt?(r.bindFramebuffer(k,Rt),x[k]=Rt,k===r.DRAW_FRAMEBUFFER&&(x[r.FRAMEBUFFER]=Rt),k===r.FRAMEBUFFER&&(x[r.DRAW_FRAMEBUFFER]=Rt),!0):!1}function ne(k,Rt){let ct=M,vt=!1;if(k){ct=y.get(Rt),ct===void 0&&(ct=[],y.set(Rt,ct));const Ct=k.textures;if(ct.length!==Ct.length||ct[0]!==r.COLOR_ATTACHMENT0){for(let Lt=0,$t=Ct.length;Lt<$t;Lt++)ct[Lt]=r.COLOR_ATTACHMENT0+Lt;ct.length=Ct.length,vt=!0}}else ct[0]!==r.BACK&&(ct[0]=r.BACK,vt=!0);vt&&r.drawBuffers(ct)}function Le(k){return b!==k?(r.useProgram(k),b=k,!0):!1}const ue={[gs]:r.FUNC_ADD,[nS]:r.FUNC_SUBTRACT,[iS]:r.FUNC_REVERSE_SUBTRACT};ue[aS]=r.MIN,ue[sS]=r.MAX;const Ve={[rS]:r.ZERO,[oS]:r.ONE,[lS]:r.SRC_COLOR,[Rd]:r.SRC_ALPHA,[pS]:r.SRC_ALPHA_SATURATE,[dS]:r.DST_COLOR,[uS]:r.DST_ALPHA,[cS]:r.ONE_MINUS_SRC_COLOR,[Cd]:r.ONE_MINUS_SRC_ALPHA,[hS]:r.ONE_MINUS_DST_COLOR,[fS]:r.ONE_MINUS_DST_ALPHA,[mS]:r.CONSTANT_COLOR,[gS]:r.ONE_MINUS_CONSTANT_COLOR,[_S]:r.CONSTANT_ALPHA,[vS]:r.ONE_MINUS_CONSTANT_ALPHA};function W(k,Rt,ct,vt,Ct,Lt,$t,ke,an,Se){if(k===Fa){A===!0&&(Ht(r.BLEND),A=!1);return}if(A===!1&&(xt(r.BLEND),A=!0),k!==eS){if(k!==S||Se!==U){if((g!==gs||D!==gs)&&(r.blendEquation(r.FUNC_ADD),g=gs,D=gs),Se)switch(k){case vr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case A0:r.blendFunc(r.ONE,r.ONE);break;case R0:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case C0:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case vr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case A0:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case R0:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case C0:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}P=null,N=null,Q=null,F=null,z.set(0,0,0),V=0,S=k,U=Se}return}Ct=Ct||Rt,Lt=Lt||ct,$t=$t||vt,(Rt!==g||Ct!==D)&&(r.blendEquationSeparate(ue[Rt],ue[Ct]),g=Rt,D=Ct),(ct!==P||vt!==N||Lt!==Q||$t!==F)&&(r.blendFuncSeparate(Ve[ct],Ve[vt],Ve[Lt],Ve[$t]),P=ct,N=vt,Q=Lt,F=$t),(ke.equals(z)===!1||an!==V)&&(r.blendColor(ke.r,ke.g,ke.b,an),z.copy(ke),V=an),S=k,U=!1}function Sn(k,Rt){k.side===na?Ht(r.CULL_FACE):xt(r.CULL_FACE);let ct=k.side===Fn;Rt&&(ct=!ct),ce(ct),k.blending===vr&&k.transparent===!1?W(Fa):W(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),d.setFunc(k.depthFunc),d.setTest(k.depthTest),d.setMask(k.depthWrite),u.setMask(k.colorWrite);const vt=k.stencilWrite;h.setTest(vt),vt&&(h.setMask(k.stencilWriteMask),h.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),h.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ce(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?xt(r.SAMPLE_ALPHA_TO_COVERAGE):Ht(r.SAMPLE_ALPHA_TO_COVERAGE)}function ce(k){w!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),w=k)}function he(k){k!==Jy?(xt(r.CULL_FACE),k!==H&&(k===T0?r.cullFace(r.BACK):k===$y?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ht(r.CULL_FACE),H=k}function Zt(k){k!==ot&&(B&&r.lineWidth(k),ot=k)}function Ce(k,Rt,ct){k?(xt(r.POLYGON_OFFSET_FILL),(st!==Rt||dt!==ct)&&(r.polygonOffset(Rt,ct),st=Rt,dt=ct)):Ht(r.POLYGON_OFFSET_FILL)}function qt(k){k?xt(r.SCISSOR_TEST):Ht(r.SCISSOR_TEST)}function L(k){k===void 0&&(k=r.TEXTURE0+mt-1),St!==k&&(r.activeTexture(k),St=k)}function T(k,Rt,ct){ct===void 0&&(St===null?ct=r.TEXTURE0+mt-1:ct=St);let vt=bt[ct];vt===void 0&&(vt={type:void 0,texture:void 0},bt[ct]=vt),(vt.type!==k||vt.texture!==Rt)&&(St!==ct&&(r.activeTexture(ct),St=ct),r.bindTexture(k,Rt||Et[k]),vt.type=k,vt.texture=Rt)}function et(){const k=bt[St];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ht(){try{r.compressedTexImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{r.texSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(){try{r.texSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ut(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{r.texStorage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{r.texStorage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{r.texImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Yt(){try{r.texImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function jt(k){yt.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),yt.copy(k))}function Ot(k){Y.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),Y.copy(k))}function Jt(k,Rt){let ct=p.get(Rt);ct===void 0&&(ct=new WeakMap,p.set(Rt,ct));let vt=ct.get(k);vt===void 0&&(vt=r.getUniformBlockIndex(Rt,k.name),ct.set(k,vt))}function ae(k,Rt){const vt=p.get(Rt).get(k);m.get(Rt)!==vt&&(r.uniformBlockBinding(Rt,vt,k.__bindingPointIndex),m.set(Rt,vt))}function Ne(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),d.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),v={},St=null,bt={},x={},y=new WeakMap,M=[],b=null,A=!1,S=null,g=null,P=null,N=null,D=null,Q=null,F=null,z=new _e(0,0,0),V=0,U=!1,w=null,H=null,ot=null,st=null,dt=null,yt.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:xt,disable:Ht,bindFramebuffer:Ft,drawBuffers:ne,useProgram:Le,setBlending:W,setMaterial:Sn,setFlipSided:ce,setCullFace:he,setLineWidth:Zt,setPolygonOffset:Ce,setScissorTest:qt,activeTexture:L,bindTexture:T,unbindTexture:et,compressedTexImage2D:ht,compressedTexImage3D:Mt,texImage2D:Bt,texImage3D:Yt,updateUBOMapping:Jt,uniformBlockBinding:ae,texStorage2D:pe,texStorage3D:At,texSubImage2D:gt,texSubImage3D:Xt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:zt,scissor:jt,viewport:Ot,reset:Ne}}function M_(r,e,i,s){const l=HT(s);switch(i){case P_:return r*e;case F_:return r*e;case H_:return r*e*2;case G_:return r*e/l.components*l.byteLength;case bh:return r*e/l.components*l.byteLength;case V_:return r*e*2/l.components*l.byteLength;case Th:return r*e*2/l.components*l.byteLength;case I_:return r*e*3/l.components*l.byteLength;case xi:return r*e*4/l.components*l.byteLength;case Ah:return r*e*4/l.components*l.byteLength;case vc:case xc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case yc:case Sc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Gd:case kd:return Math.max(r,16)*Math.max(e,8)/4;case Hd:case Vd:return Math.max(r,8)*Math.max(e,8)/2;case Xd:case jd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Wd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case qd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Yd:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Zd:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Qd:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Jd:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case $d:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case th:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case eh:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case nh:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ih:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case ah:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case sh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Mc:case oh:case lh:return Math.ceil(r/4)*Math.ceil(e/4)*16;case k_:case ch:return Math.ceil(r/4)*Math.ceil(e/4)*8;case uh:case fh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function HT(r){switch(r){case ra:case O_:return{byteLength:1,components:1};case Oo:case z_:case zo:return{byteLength:2,components:1};case Mh:case Eh:return{byteLength:2,components:4};case Ss:case Sh:case ia:return{byteLength:4,components:1};case B_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function GT(r,e,i,s,l,u,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Ae,v=new WeakMap;let x;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(L,T){return M?new OffscreenCanvas(L,T):Tc("canvas")}function A(L,T,et){let ht=1;const Mt=qt(L);if((Mt.width>et||Mt.height>et)&&(ht=et/Math.max(Mt.width,Mt.height)),ht<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const gt=Math.floor(ht*Mt.width),Xt=Math.floor(ht*Mt.height);x===void 0&&(x=b(gt,Xt));const Ut=T?b(gt,Xt):x;return Ut.width=gt,Ut.height=Xt,Ut.getContext("2d").drawImage(L,0,0,gt,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+gt+"x"+Xt+")."),Ut}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),L;return L}function S(L){return L.generateMipmaps}function g(L){r.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function N(L,T,et,ht,Mt=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let gt=T;if(T===r.RED&&(et===r.FLOAT&&(gt=r.R32F),et===r.HALF_FLOAT&&(gt=r.R16F),et===r.UNSIGNED_BYTE&&(gt=r.R8)),T===r.RED_INTEGER&&(et===r.UNSIGNED_BYTE&&(gt=r.R8UI),et===r.UNSIGNED_SHORT&&(gt=r.R16UI),et===r.UNSIGNED_INT&&(gt=r.R32UI),et===r.BYTE&&(gt=r.R8I),et===r.SHORT&&(gt=r.R16I),et===r.INT&&(gt=r.R32I)),T===r.RG&&(et===r.FLOAT&&(gt=r.RG32F),et===r.HALF_FLOAT&&(gt=r.RG16F),et===r.UNSIGNED_BYTE&&(gt=r.RG8)),T===r.RG_INTEGER&&(et===r.UNSIGNED_BYTE&&(gt=r.RG8UI),et===r.UNSIGNED_SHORT&&(gt=r.RG16UI),et===r.UNSIGNED_INT&&(gt=r.RG32UI),et===r.BYTE&&(gt=r.RG8I),et===r.SHORT&&(gt=r.RG16I),et===r.INT&&(gt=r.RG32I)),T===r.RGB_INTEGER&&(et===r.UNSIGNED_BYTE&&(gt=r.RGB8UI),et===r.UNSIGNED_SHORT&&(gt=r.RGB16UI),et===r.UNSIGNED_INT&&(gt=r.RGB32UI),et===r.BYTE&&(gt=r.RGB8I),et===r.SHORT&&(gt=r.RGB16I),et===r.INT&&(gt=r.RGB32I)),T===r.RGBA_INTEGER&&(et===r.UNSIGNED_BYTE&&(gt=r.RGBA8UI),et===r.UNSIGNED_SHORT&&(gt=r.RGBA16UI),et===r.UNSIGNED_INT&&(gt=r.RGBA32UI),et===r.BYTE&&(gt=r.RGBA8I),et===r.SHORT&&(gt=r.RGBA16I),et===r.INT&&(gt=r.RGBA32I)),T===r.RGB&&et===r.UNSIGNED_INT_5_9_9_9_REV&&(gt=r.RGB9_E5),T===r.RGBA){const Xt=Mt?Uc:Me.getTransfer(ht);et===r.FLOAT&&(gt=r.RGBA32F),et===r.HALF_FLOAT&&(gt=r.RGBA16F),et===r.UNSIGNED_BYTE&&(gt=Xt===Ie?r.SRGB8_ALPHA8:r.RGBA8),et===r.UNSIGNED_SHORT_4_4_4_4&&(gt=r.RGBA4),et===r.UNSIGNED_SHORT_5_5_5_1&&(gt=r.RGB5_A1)}return(gt===r.R16F||gt===r.R32F||gt===r.RG16F||gt===r.RG32F||gt===r.RGBA16F||gt===r.RGBA32F)&&e.get("EXT_color_buffer_float"),gt}function D(L,T){let et;return L?T===null||T===Ss||T===br?et=r.DEPTH24_STENCIL8:T===ia?et=r.DEPTH32F_STENCIL8:T===Oo&&(et=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ss||T===br?et=r.DEPTH_COMPONENT24:T===ia?et=r.DEPTH_COMPONENT32F:T===Oo&&(et=r.DEPTH_COMPONENT16),et}function Q(L,T){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==yi&&L.minFilter!==Ci?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function F(L){const T=L.target;T.removeEventListener("dispose",F),V(T),T.isVideoTexture&&v.delete(T)}function z(L){const T=L.target;T.removeEventListener("dispose",z),w(T)}function V(L){const T=s.get(L);if(T.__webglInit===void 0)return;const et=L.source,ht=y.get(et);if(ht){const Mt=ht[T.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&U(L),Object.keys(ht).length===0&&y.delete(et)}s.remove(L)}function U(L){const T=s.get(L);r.deleteTexture(T.__webglTexture);const et=L.source,ht=y.get(et);delete ht[T.__cacheKey],d.memory.textures--}function w(L){const T=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(T.__webglFramebuffer[ht]))for(let Mt=0;Mt<T.__webglFramebuffer[ht].length;Mt++)r.deleteFramebuffer(T.__webglFramebuffer[ht][Mt]);else r.deleteFramebuffer(T.__webglFramebuffer[ht]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[ht])}else{if(Array.isArray(T.__webglFramebuffer))for(let ht=0;ht<T.__webglFramebuffer.length;ht++)r.deleteFramebuffer(T.__webglFramebuffer[ht]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ht=0;ht<T.__webglColorRenderbuffer.length;ht++)T.__webglColorRenderbuffer[ht]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[ht]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const et=L.textures;for(let ht=0,Mt=et.length;ht<Mt;ht++){const gt=s.get(et[ht]);gt.__webglTexture&&(r.deleteTexture(gt.__webglTexture),d.memory.textures--),s.remove(et[ht])}s.remove(L)}let H=0;function ot(){H=0}function st(){const L=H;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),H+=1,L}function dt(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function mt(L,T){const et=s.get(L);if(L.isVideoTexture&&Zt(L),L.isRenderTargetTexture===!1&&L.version>0&&et.__version!==L.version){const ht=L.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(et,L,T);return}}i.bindTexture(r.TEXTURE_2D,et.__webglTexture,r.TEXTURE0+T)}function B(L,T){const et=s.get(L);if(L.version>0&&et.__version!==L.version){Y(et,L,T);return}i.bindTexture(r.TEXTURE_2D_ARRAY,et.__webglTexture,r.TEXTURE0+T)}function K(L,T){const et=s.get(L);if(L.version>0&&et.__version!==L.version){Y(et,L,T);return}i.bindTexture(r.TEXTURE_3D,et.__webglTexture,r.TEXTURE0+T)}function Z(L,T){const et=s.get(L);if(L.version>0&&et.__version!==L.version){ut(et,L,T);return}i.bindTexture(r.TEXTURE_CUBE_MAP,et.__webglTexture,r.TEXTURE0+T)}const St={[Id]:r.REPEAT,[vs]:r.CLAMP_TO_EDGE,[Fd]:r.MIRRORED_REPEAT},bt={[yi]:r.NEAREST,[CS]:r.NEAREST_MIPMAP_NEAREST,[Zl]:r.NEAREST_MIPMAP_LINEAR,[Ci]:r.LINEAR,[Zf]:r.LINEAR_MIPMAP_NEAREST,[xs]:r.LINEAR_MIPMAP_LINEAR},O={[LS]:r.NEVER,[IS]:r.ALWAYS,[NS]:r.LESS,[j_]:r.LEQUAL,[OS]:r.EQUAL,[PS]:r.GEQUAL,[zS]:r.GREATER,[BS]:r.NOTEQUAL};function it(L,T){if(T.type===ia&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ci||T.magFilter===Zf||T.magFilter===Zl||T.magFilter===xs||T.minFilter===Ci||T.minFilter===Zf||T.minFilter===Zl||T.minFilter===xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,St[T.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,St[T.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,St[T.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,bt[T.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,bt[T.minFilter]),T.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,O[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yi||T.minFilter!==Zl&&T.minFilter!==xs||T.type===ia&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const et=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function yt(L,T){let et=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",F));const ht=T.source;let Mt=y.get(ht);Mt===void 0&&(Mt={},y.set(ht,Mt));const gt=dt(T);if(gt!==L.__cacheKey){Mt[gt]===void 0&&(Mt[gt]={texture:r.createTexture(),usedTimes:0},d.memory.textures++,et=!0),Mt[gt].usedTimes++;const Xt=Mt[L.__cacheKey];Xt!==void 0&&(Mt[L.__cacheKey].usedTimes--,Xt.usedTimes===0&&U(T)),L.__cacheKey=gt,L.__webglTexture=Mt[gt].texture}return et}function Y(L,T,et){let ht=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ht=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ht=r.TEXTURE_3D);const Mt=yt(L,T),gt=T.source;i.bindTexture(ht,L.__webglTexture,r.TEXTURE0+et);const Xt=s.get(gt);if(gt.version!==Xt.__version||Mt===!0){i.activeTexture(r.TEXTURE0+et);const Ut=Me.getPrimaries(Me.workingColorSpace),zt=T.colorSpace===Ia?null:Me.getPrimaries(T.colorSpace),pe=T.colorSpace===Ia||Ut===zt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let At=A(T.image,!1,l.maxTextureSize);At=Ce(T,At);const Bt=u.convert(T.format,T.colorSpace),Yt=u.convert(T.type);let jt=N(T.internalFormat,Bt,Yt,T.colorSpace,T.isVideoTexture);it(ht,T);let Ot;const Jt=T.mipmaps,ae=T.isVideoTexture!==!0,Ne=Xt.__version===void 0||Mt===!0,k=gt.dataReady,Rt=Q(T,At);if(T.isDepthTexture)jt=D(T.format===Tr,T.type),Ne&&(ae?i.texStorage2D(r.TEXTURE_2D,1,jt,At.width,At.height):i.texImage2D(r.TEXTURE_2D,0,jt,At.width,At.height,0,Bt,Yt,null));else if(T.isDataTexture)if(Jt.length>0){ae&&Ne&&i.texStorage2D(r.TEXTURE_2D,Rt,jt,Jt[0].width,Jt[0].height);for(let ct=0,vt=Jt.length;ct<vt;ct++)Ot=Jt[ct],ae?k&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Bt,Yt,Ot.data):i.texImage2D(r.TEXTURE_2D,ct,jt,Ot.width,Ot.height,0,Bt,Yt,Ot.data);T.generateMipmaps=!1}else ae?(Ne&&i.texStorage2D(r.TEXTURE_2D,Rt,jt,At.width,At.height),k&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,At.width,At.height,Bt,Yt,At.data)):i.texImage2D(r.TEXTURE_2D,0,jt,At.width,At.height,0,Bt,Yt,At.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ae&&Ne&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,jt,Jt[0].width,Jt[0].height,At.depth);for(let ct=0,vt=Jt.length;ct<vt;ct++)if(Ot=Jt[ct],T.format!==xi)if(Bt!==null)if(ae){if(k)if(T.layerUpdates.size>0){const Ct=M_(Ot.width,Ot.height,T.format,T.type);for(const Lt of T.layerUpdates){const $t=Ot.data.subarray(Lt*Ct/Ot.data.BYTES_PER_ELEMENT,(Lt+1)*Ct/Ot.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,Lt,Ot.width,Ot.height,1,Bt,$t)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,Bt,Ot.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ct,jt,Ot.width,Ot.height,At.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?k&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,Bt,Yt,Ot.data):i.texImage3D(r.TEXTURE_2D_ARRAY,ct,jt,Ot.width,Ot.height,At.depth,0,Bt,Yt,Ot.data)}else{ae&&Ne&&i.texStorage2D(r.TEXTURE_2D,Rt,jt,Jt[0].width,Jt[0].height);for(let ct=0,vt=Jt.length;ct<vt;ct++)Ot=Jt[ct],T.format!==xi?Bt!==null?ae?k&&i.compressedTexSubImage2D(r.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Bt,Ot.data):i.compressedTexImage2D(r.TEXTURE_2D,ct,jt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?k&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Bt,Yt,Ot.data):i.texImage2D(r.TEXTURE_2D,ct,jt,Ot.width,Ot.height,0,Bt,Yt,Ot.data)}else if(T.isDataArrayTexture)if(ae){if(Ne&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,jt,At.width,At.height,At.depth),k)if(T.layerUpdates.size>0){const ct=M_(At.width,At.height,T.format,T.type);for(const vt of T.layerUpdates){const Ct=At.data.subarray(vt*ct/At.data.BYTES_PER_ELEMENT,(vt+1)*ct/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,vt,At.width,At.height,1,Bt,Yt,Ct)}T.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Bt,Yt,At.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,jt,At.width,At.height,At.depth,0,Bt,Yt,At.data);else if(T.isData3DTexture)ae?(Ne&&i.texStorage3D(r.TEXTURE_3D,Rt,jt,At.width,At.height,At.depth),k&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Bt,Yt,At.data)):i.texImage3D(r.TEXTURE_3D,0,jt,At.width,At.height,At.depth,0,Bt,Yt,At.data);else if(T.isFramebufferTexture){if(Ne)if(ae)i.texStorage2D(r.TEXTURE_2D,Rt,jt,At.width,At.height);else{let ct=At.width,vt=At.height;for(let Ct=0;Ct<Rt;Ct++)i.texImage2D(r.TEXTURE_2D,Ct,jt,ct,vt,0,Bt,Yt,null),ct>>=1,vt>>=1}}else if(Jt.length>0){if(ae&&Ne){const ct=qt(Jt[0]);i.texStorage2D(r.TEXTURE_2D,Rt,jt,ct.width,ct.height)}for(let ct=0,vt=Jt.length;ct<vt;ct++)Ot=Jt[ct],ae?k&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,Bt,Yt,Ot):i.texImage2D(r.TEXTURE_2D,ct,jt,Bt,Yt,Ot);T.generateMipmaps=!1}else if(ae){if(Ne){const ct=qt(At);i.texStorage2D(r.TEXTURE_2D,Rt,jt,ct.width,ct.height)}k&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Bt,Yt,At)}else i.texImage2D(r.TEXTURE_2D,0,jt,Bt,Yt,At);S(T)&&g(ht),Xt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ut(L,T,et){if(T.image.length!==6)return;const ht=yt(L,T),Mt=T.source;i.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+et);const gt=s.get(Mt);if(Mt.version!==gt.__version||ht===!0){i.activeTexture(r.TEXTURE0+et);const Xt=Me.getPrimaries(Me.workingColorSpace),Ut=T.colorSpace===Ia?null:Me.getPrimaries(T.colorSpace),zt=T.colorSpace===Ia||Xt===Ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const pe=T.isCompressedTexture||T.image[0].isCompressedTexture,At=T.image[0]&&T.image[0].isDataTexture,Bt=[];for(let vt=0;vt<6;vt++)!pe&&!At?Bt[vt]=A(T.image[vt],!0,l.maxCubemapSize):Bt[vt]=At?T.image[vt].image:T.image[vt],Bt[vt]=Ce(T,Bt[vt]);const Yt=Bt[0],jt=u.convert(T.format,T.colorSpace),Ot=u.convert(T.type),Jt=N(T.internalFormat,jt,Ot,T.colorSpace),ae=T.isVideoTexture!==!0,Ne=gt.__version===void 0||ht===!0,k=Mt.dataReady;let Rt=Q(T,Yt);it(r.TEXTURE_CUBE_MAP,T);let ct;if(pe){ae&&Ne&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,Jt,Yt.width,Yt.height);for(let vt=0;vt<6;vt++){ct=Bt[vt].mipmaps;for(let Ct=0;Ct<ct.length;Ct++){const Lt=ct[Ct];T.format!==xi?jt!==null?ae?k&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,0,0,Lt.width,Lt.height,jt,Lt.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,Jt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,0,0,Lt.width,Lt.height,jt,Ot,Lt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,Jt,Lt.width,Lt.height,0,jt,Ot,Lt.data)}}}else{if(ct=T.mipmaps,ae&&Ne){ct.length>0&&Rt++;const vt=qt(Bt[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,Jt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(At){ae?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Bt[vt].width,Bt[vt].height,jt,Ot,Bt[vt].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Jt,Bt[vt].width,Bt[vt].height,0,jt,Ot,Bt[vt].data);for(let Ct=0;Ct<ct.length;Ct++){const $t=ct[Ct].image[vt].image;ae?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,0,0,$t.width,$t.height,jt,Ot,$t.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,Jt,$t.width,$t.height,0,jt,Ot,$t.data)}}else{ae?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,jt,Ot,Bt[vt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Jt,jt,Ot,Bt[vt]);for(let Ct=0;Ct<ct.length;Ct++){const Lt=ct[Ct];ae?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,0,0,jt,Ot,Lt.image[vt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,Jt,jt,Ot,Lt.image[vt])}}}S(T)&&g(r.TEXTURE_CUBE_MAP),gt.__version=Mt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Et(L,T,et,ht,Mt,gt){const Xt=u.convert(et.format,et.colorSpace),Ut=u.convert(et.type),zt=N(et.internalFormat,Xt,Ut,et.colorSpace),pe=s.get(T),At=s.get(et);if(At.__renderTarget=T,!pe.__hasExternalTextures){const Bt=Math.max(1,T.width>>gt),Yt=Math.max(1,T.height>>gt);Mt===r.TEXTURE_3D||Mt===r.TEXTURE_2D_ARRAY?i.texImage3D(Mt,gt,zt,Bt,Yt,T.depth,0,Xt,Ut,null):i.texImage2D(Mt,gt,zt,Bt,Yt,0,Xt,Ut,null)}i.bindFramebuffer(r.FRAMEBUFFER,L),he(T)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,Mt,At.__webglTexture,0,ce(T)):(Mt===r.TEXTURE_2D||Mt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ht,Mt,At.__webglTexture,gt),i.bindFramebuffer(r.FRAMEBUFFER,null)}function xt(L,T,et){if(r.bindRenderbuffer(r.RENDERBUFFER,L),T.depthBuffer){const ht=T.depthTexture,Mt=ht&&ht.isDepthTexture?ht.type:null,gt=D(T.stencilBuffer,Mt),Xt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ut=ce(T);he(T)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ut,gt,T.width,T.height):et?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut,gt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,gt,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Xt,r.RENDERBUFFER,L)}else{const ht=T.textures;for(let Mt=0;Mt<ht.length;Mt++){const gt=ht[Mt],Xt=u.convert(gt.format,gt.colorSpace),Ut=u.convert(gt.type),zt=N(gt.internalFormat,Xt,Ut,gt.colorSpace),pe=ce(T);et&&he(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,pe,zt,T.width,T.height):he(T)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pe,zt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,zt,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ht(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(r.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=s.get(T.depthTexture);ht.__renderTarget=T,(!ht.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),mt(T.depthTexture,0);const Mt=ht.__webglTexture,gt=ce(T);if(T.depthTexture.format===xr)he(T)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Mt,0,gt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Mt,0);else if(T.depthTexture.format===Tr)he(T)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Mt,0,gt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Ft(L){const T=s.get(L),et=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const ht=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ht){const Mt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ht.removeEventListener("dispose",Mt)};ht.addEventListener("dispose",Mt),T.__depthDisposeCallback=Mt}T.__boundDepthTexture=ht}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");Ht(T.__webglFramebuffer,L)}else if(et){T.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[ht]),T.__webglDepthbuffer[ht]===void 0)T.__webglDepthbuffer[ht]=r.createRenderbuffer(),xt(T.__webglDepthbuffer[ht],L,!1);else{const Mt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer[ht];r.bindRenderbuffer(r.RENDERBUFFER,gt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),xt(T.__webglDepthbuffer,L,!1);else{const ht=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ht,r.RENDERBUFFER,Mt)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function ne(L,T,et){const ht=s.get(L);T!==void 0&&Et(ht.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),et!==void 0&&Ft(L)}function Le(L){const T=L.texture,et=s.get(L),ht=s.get(T);L.addEventListener("dispose",z);const Mt=L.textures,gt=L.isWebGLCubeRenderTarget===!0,Xt=Mt.length>1;if(Xt||(ht.__webglTexture===void 0&&(ht.__webglTexture=r.createTexture()),ht.__version=T.version,d.memory.textures++),gt){et.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(T.mipmaps&&T.mipmaps.length>0){et.__webglFramebuffer[Ut]=[];for(let zt=0;zt<T.mipmaps.length;zt++)et.__webglFramebuffer[Ut][zt]=r.createFramebuffer()}else et.__webglFramebuffer[Ut]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){et.__webglFramebuffer=[];for(let Ut=0;Ut<T.mipmaps.length;Ut++)et.__webglFramebuffer[Ut]=r.createFramebuffer()}else et.__webglFramebuffer=r.createFramebuffer();if(Xt)for(let Ut=0,zt=Mt.length;Ut<zt;Ut++){const pe=s.get(Mt[Ut]);pe.__webglTexture===void 0&&(pe.__webglTexture=r.createTexture(),d.memory.textures++)}if(L.samples>0&&he(L)===!1){et.__webglMultisampledFramebuffer=r.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Ut=0;Ut<Mt.length;Ut++){const zt=Mt[Ut];et.__webglColorRenderbuffer[Ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,et.__webglColorRenderbuffer[Ut]);const pe=u.convert(zt.format,zt.colorSpace),At=u.convert(zt.type),Bt=N(zt.internalFormat,pe,At,zt.colorSpace,L.isXRRenderTarget===!0),Yt=ce(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,Bt,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,et.__webglColorRenderbuffer[Ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(et.__webglDepthRenderbuffer=r.createRenderbuffer(),xt(et.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(gt){i.bindTexture(r.TEXTURE_CUBE_MAP,ht.__webglTexture),it(r.TEXTURE_CUBE_MAP,T);for(let Ut=0;Ut<6;Ut++)if(T.mipmaps&&T.mipmaps.length>0)for(let zt=0;zt<T.mipmaps.length;zt++)Et(et.__webglFramebuffer[Ut][zt],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,zt);else Et(et.__webglFramebuffer[Ut],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);S(T)&&g(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xt){for(let Ut=0,zt=Mt.length;Ut<zt;Ut++){const pe=Mt[Ut],At=s.get(pe);i.bindTexture(r.TEXTURE_2D,At.__webglTexture),it(r.TEXTURE_2D,pe),Et(et.__webglFramebuffer,L,pe,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,0),S(pe)&&g(r.TEXTURE_2D)}i.unbindTexture()}else{let Ut=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ut=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Ut,ht.__webglTexture),it(Ut,T),T.mipmaps&&T.mipmaps.length>0)for(let zt=0;zt<T.mipmaps.length;zt++)Et(et.__webglFramebuffer[zt],L,T,r.COLOR_ATTACHMENT0,Ut,zt);else Et(et.__webglFramebuffer,L,T,r.COLOR_ATTACHMENT0,Ut,0);S(T)&&g(Ut),i.unbindTexture()}L.depthBuffer&&Ft(L)}function ue(L){const T=L.textures;for(let et=0,ht=T.length;et<ht;et++){const Mt=T[et];if(S(Mt)){const gt=P(L),Xt=s.get(Mt).__webglTexture;i.bindTexture(gt,Xt),g(gt),i.unbindTexture()}}}const Ve=[],W=[];function Sn(L){if(L.samples>0){if(he(L)===!1){const T=L.textures,et=L.width,ht=L.height;let Mt=r.COLOR_BUFFER_BIT;const gt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Xt=s.get(L),Ut=T.length>1;if(Ut)for(let zt=0;zt<T.length;zt++)i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let zt=0;zt<T.length;zt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Mt|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Mt|=r.STENCIL_BUFFER_BIT)),Ut){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Xt.__webglColorRenderbuffer[zt]);const pe=s.get(T[zt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,pe,0)}r.blitFramebuffer(0,0,et,ht,0,0,et,ht,Mt,r.NEAREST),m===!0&&(Ve.length=0,W.length=0,Ve.push(r.COLOR_ATTACHMENT0+zt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ve.push(gt),W.push(gt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,W)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ve))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ut)for(let zt=0;zt<T.length;zt++){i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.RENDERBUFFER,Xt.__webglColorRenderbuffer[zt]);const pe=s.get(T[zt]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.TEXTURE_2D,pe,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&m){const T=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function ce(L){return Math.min(l.maxSamples,L.samples)}function he(L){const T=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Zt(L){const T=d.render.frame;v.get(L)!==T&&(v.set(L,T),L.update())}function Ce(L,T){const et=L.colorSpace,ht=L.format,Mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||et!==Rr&&et!==Ia&&(Me.getTransfer(et)===Ie?(ht!==xi||Mt!==ra)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),T}function qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(p.width=L.naturalWidth||L.width,p.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(p.width=L.displayWidth,p.height=L.displayHeight):(p.width=L.width,p.height=L.height),p}this.allocateTextureUnit=st,this.resetTextureUnits=ot,this.setTexture2D=mt,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=Z,this.rebindTextures=ne,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=Sn,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=he}function VT(r,e){function i(s,l=Ia){let u;const d=Me.getTransfer(l);if(s===ra)return r.UNSIGNED_BYTE;if(s===Mh)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Eh)return r.UNSIGNED_SHORT_5_5_5_1;if(s===B_)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===O_)return r.BYTE;if(s===z_)return r.SHORT;if(s===Oo)return r.UNSIGNED_SHORT;if(s===Sh)return r.INT;if(s===Ss)return r.UNSIGNED_INT;if(s===ia)return r.FLOAT;if(s===zo)return r.HALF_FLOAT;if(s===P_)return r.ALPHA;if(s===I_)return r.RGB;if(s===xi)return r.RGBA;if(s===F_)return r.LUMINANCE;if(s===H_)return r.LUMINANCE_ALPHA;if(s===xr)return r.DEPTH_COMPONENT;if(s===Tr)return r.DEPTH_STENCIL;if(s===G_)return r.RED;if(s===bh)return r.RED_INTEGER;if(s===V_)return r.RG;if(s===Th)return r.RG_INTEGER;if(s===Ah)return r.RGBA_INTEGER;if(s===vc||s===xc||s===yc||s===Sc)if(d===Ie)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===vc)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===xc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===yc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Sc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===vc)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===xc)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===yc)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Sc)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Hd||s===Gd||s===Vd||s===kd)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===Hd)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Gd)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Vd)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===kd)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Xd||s===jd||s===Wd)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Xd||s===jd)return d===Ie?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Wd)return d===Ie?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===qd||s===Yd||s===Zd||s===Kd||s===Qd||s===Jd||s===$d||s===th||s===eh||s===nh||s===ih||s===ah||s===sh||s===rh)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===qd)return d===Ie?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Yd)return d===Ie?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Zd)return d===Ie?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Kd)return d===Ie?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Qd)return d===Ie?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Jd)return d===Ie?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===$d)return d===Ie?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===th)return d===Ie?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===eh)return d===Ie?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===nh)return d===Ie?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===ih)return d===Ie?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ah)return d===Ie?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===sh)return d===Ie?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===rh)return d===Ie?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Mc||s===oh||s===lh)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Mc)return d===Ie?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===oh)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===lh)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===k_||s===ch||s===uh||s===fh)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===Mc)return u.COMPRESSED_RED_RGTC1_EXT;if(s===ch)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===uh)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===fh)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===br?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}class kT extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class No extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const XT={type:"move"};class bd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new No,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new No,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new No,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,d=null;const h=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){d=!0;for(const A of e.hand.values()){const S=i.getJointPose(A,s),g=this._getHandJoint(p,A);S!==null&&(g.matrix.fromArray(S.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=S.radius),g.visible=S!==null}const v=p.joints["index-finger-tip"],x=p.joints["thumb-tip"],y=v.position.distanceTo(x.position),M=.02,b=.005;p.inputState.pinching&&y>M+b?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&y<=M-b&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(XT)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=u!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new No;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const jT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class qT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Hn,u=e.properties.get(l);u.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Va({vertexShader:jT,fragmentShader:WT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new In(new Nc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class YT extends Cr{constructor(e,i){super();const s=this;let l=null,u=1,d=null,h="local-floor",m=1,p=null,v=null,x=null,y=null,M=null,b=null;const A=new qT,S=i.getContextAttributes();let g=null,P=null;const N=[],D=[],Q=new Ae;let F=null;const z=new Kn;z.viewport=new Ze;const V=new Kn;V.viewport=new Ze;const U=[z,V],w=new kT;let H=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ut=N[Y];return ut===void 0&&(ut=new bd,N[Y]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Y){let ut=N[Y];return ut===void 0&&(ut=new bd,N[Y]=ut),ut.getGripSpace()},this.getHand=function(Y){let ut=N[Y];return ut===void 0&&(ut=new bd,N[Y]=ut),ut.getHandSpace()};function st(Y){const ut=D.indexOf(Y.inputSource);if(ut===-1)return;const Et=N[ut];Et!==void 0&&(Et.update(Y.inputSource,Y.frame,p||d),Et.dispatchEvent({type:Y.type,data:Y.inputSource}))}function dt(){l.removeEventListener("select",st),l.removeEventListener("selectstart",st),l.removeEventListener("selectend",st),l.removeEventListener("squeeze",st),l.removeEventListener("squeezestart",st),l.removeEventListener("squeezeend",st),l.removeEventListener("end",dt),l.removeEventListener("inputsourceschange",mt);for(let Y=0;Y<N.length;Y++){const ut=D[Y];ut!==null&&(D[Y]=null,N[Y].disconnect(ut))}H=null,ot=null,A.reset(),e.setRenderTarget(g),M=null,y=null,x=null,l=null,P=null,yt.stop(),s.isPresenting=!1,e.setPixelRatio(F),e.setSize(Q.width,Q.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){u=Y,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){h=Y,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(Y){p=Y},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return x},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(Y){if(l=Y,l!==null){if(g=e.getRenderTarget(),l.addEventListener("select",st),l.addEventListener("selectstart",st),l.addEventListener("selectend",st),l.addEventListener("squeeze",st),l.addEventListener("squeezestart",st),l.addEventListener("squeezeend",st),l.addEventListener("end",dt),l.addEventListener("inputsourceschange",mt),S.xrCompatible!==!0&&await i.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(Q),l.renderState.layers===void 0){const ut={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:u};M=new XRWebGLLayer(l,i,ut),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),P=new Ms(M.framebufferWidth,M.framebufferHeight,{format:xi,type:ra,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let ut=null,Et=null,xt=null;S.depth&&(xt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ut=S.stencil?Tr:xr,Et=S.stencil?br:Ss);const Ht={colorFormat:i.RGBA8,depthFormat:xt,scaleFactor:u};x=new XRWebGLBinding(l,i),y=x.createProjectionLayer(Ht),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),P=new Ms(y.textureWidth,y.textureHeight,{format:xi,type:ra,depthTexture:new rv(y.textureWidth,y.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(m),p=null,d=await l.requestReferenceSpace(h),yt.setContext(l),yt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function mt(Y){for(let ut=0;ut<Y.removed.length;ut++){const Et=Y.removed[ut],xt=D.indexOf(Et);xt>=0&&(D[xt]=null,N[xt].disconnect(Et))}for(let ut=0;ut<Y.added.length;ut++){const Et=Y.added[ut];let xt=D.indexOf(Et);if(xt===-1){for(let Ft=0;Ft<N.length;Ft++)if(Ft>=D.length){D.push(Et),xt=Ft;break}else if(D[Ft]===null){D[Ft]=Et,xt=Ft;break}if(xt===-1)break}const Ht=N[xt];Ht&&Ht.connect(Et)}}const B=new nt,K=new nt;function Z(Y,ut,Et){B.setFromMatrixPosition(ut.matrixWorld),K.setFromMatrixPosition(Et.matrixWorld);const xt=B.distanceTo(K),Ht=ut.projectionMatrix.elements,Ft=Et.projectionMatrix.elements,ne=Ht[14]/(Ht[10]-1),Le=Ht[14]/(Ht[10]+1),ue=(Ht[9]+1)/Ht[5],Ve=(Ht[9]-1)/Ht[5],W=(Ht[8]-1)/Ht[0],Sn=(Ft[8]+1)/Ft[0],ce=ne*W,he=ne*Sn,Zt=xt/(-W+Sn),Ce=Zt*-W;if(ut.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ce),Y.translateZ(Zt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ht[10]===-1)Y.projectionMatrix.copy(ut.projectionMatrix),Y.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const qt=ne+Zt,L=Le+Zt,T=ce-Ce,et=he+(xt-Ce),ht=ue*Le/L*qt,Mt=Ve*Le/L*qt;Y.projectionMatrix.makePerspective(T,et,ht,Mt,qt,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function St(Y,ut){ut===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ut.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(l===null)return;let ut=Y.near,Et=Y.far;A.texture!==null&&(A.depthNear>0&&(ut=A.depthNear),A.depthFar>0&&(Et=A.depthFar)),w.near=V.near=z.near=ut,w.far=V.far=z.far=Et,(H!==w.near||ot!==w.far)&&(l.updateRenderState({depthNear:w.near,depthFar:w.far}),H=w.near,ot=w.far),z.layers.mask=Y.layers.mask|2,V.layers.mask=Y.layers.mask|4,w.layers.mask=z.layers.mask|V.layers.mask;const xt=Y.parent,Ht=w.cameras;St(w,xt);for(let Ft=0;Ft<Ht.length;Ft++)St(Ht[Ft],xt);Ht.length===2?Z(w,z,V):w.projectionMatrix.copy(z.projectionMatrix),bt(Y,w,xt)};function bt(Y,ut,Et){Et===null?Y.matrix.copy(ut.matrixWorld):(Y.matrix.copy(Et.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ut.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ut.projectionMatrix),Y.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=dh*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(y===null&&M===null))return m},this.setFoveation=function(Y){m=Y,y!==null&&(y.fixedFoveation=Y),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Y)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(w)};let O=null;function it(Y,ut){if(v=ut.getViewerPose(p||d),b=ut,v!==null){const Et=v.views;M!==null&&(e.setRenderTargetFramebuffer(P,M.framebuffer),e.setRenderTarget(P));let xt=!1;Et.length!==w.cameras.length&&(w.cameras.length=0,xt=!0);for(let Ft=0;Ft<Et.length;Ft++){const ne=Et[Ft];let Le=null;if(M!==null)Le=M.getViewport(ne);else{const Ve=x.getViewSubImage(y,ne);Le=Ve.viewport,Ft===0&&(e.setRenderTargetTextures(P,Ve.colorTexture,y.ignoreDepthValues?void 0:Ve.depthStencilTexture),e.setRenderTarget(P))}let ue=U[Ft];ue===void 0&&(ue=new Kn,ue.layers.enable(Ft),ue.viewport=new Ze,U[Ft]=ue),ue.matrix.fromArray(ne.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(ne.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(Le.x,Le.y,Le.width,Le.height),Ft===0&&(w.matrix.copy(ue.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),xt===!0&&w.cameras.push(ue)}const Ht=l.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){const Ft=x.getDepthInformation(Et[0]);Ft&&Ft.isValid&&Ft.texture&&A.init(e,Ft,l.renderState)}}for(let Et=0;Et<N.length;Et++){const xt=D[Et],Ht=N[Et];xt!==null&&Ht!==void 0&&Ht.update(xt,ut,p||d)}O&&O(Y,ut),ut.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ut}),b=null}const yt=new av;yt.setAnimationLoop(it),this.setAnimationLoop=function(Y){O=Y},this.dispose=function(){}}}const hs=new Di,ZT=new je;function KT(r,e){function i(S,g){S.matrixAutoUpdate===!0&&S.updateMatrix(),g.value.copy(S.matrix)}function s(S,g){g.color.getRGB(S.fogColor.value,ev(r)),g.isFog?(S.fogNear.value=g.near,S.fogFar.value=g.far):g.isFogExp2&&(S.fogDensity.value=g.density)}function l(S,g,P,N,D){g.isMeshBasicMaterial||g.isMeshLambertMaterial?u(S,g):g.isMeshToonMaterial?(u(S,g),x(S,g)):g.isMeshPhongMaterial?(u(S,g),v(S,g)):g.isMeshStandardMaterial?(u(S,g),y(S,g),g.isMeshPhysicalMaterial&&M(S,g,D)):g.isMeshMatcapMaterial?(u(S,g),b(S,g)):g.isMeshDepthMaterial?u(S,g):g.isMeshDistanceMaterial?(u(S,g),A(S,g)):g.isMeshNormalMaterial?u(S,g):g.isLineBasicMaterial?(d(S,g),g.isLineDashedMaterial&&h(S,g)):g.isPointsMaterial?m(S,g,P,N):g.isSpriteMaterial?p(S,g):g.isShadowMaterial?(S.color.value.copy(g.color),S.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function u(S,g){S.opacity.value=g.opacity,g.color&&S.diffuse.value.copy(g.color),g.emissive&&S.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(S.map.value=g.map,i(g.map,S.mapTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,i(g.alphaMap,S.alphaMapTransform)),g.bumpMap&&(S.bumpMap.value=g.bumpMap,i(g.bumpMap,S.bumpMapTransform),S.bumpScale.value=g.bumpScale,g.side===Fn&&(S.bumpScale.value*=-1)),g.normalMap&&(S.normalMap.value=g.normalMap,i(g.normalMap,S.normalMapTransform),S.normalScale.value.copy(g.normalScale),g.side===Fn&&S.normalScale.value.negate()),g.displacementMap&&(S.displacementMap.value=g.displacementMap,i(g.displacementMap,S.displacementMapTransform),S.displacementScale.value=g.displacementScale,S.displacementBias.value=g.displacementBias),g.emissiveMap&&(S.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,S.emissiveMapTransform)),g.specularMap&&(S.specularMap.value=g.specularMap,i(g.specularMap,S.specularMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest);const P=e.get(g),N=P.envMap,D=P.envMapRotation;N&&(S.envMap.value=N,hs.copy(D),hs.x*=-1,hs.y*=-1,hs.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),S.envMapRotation.value.setFromMatrix4(ZT.makeRotationFromEuler(hs)),S.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=g.reflectivity,S.ior.value=g.ior,S.refractionRatio.value=g.refractionRatio),g.lightMap&&(S.lightMap.value=g.lightMap,S.lightMapIntensity.value=g.lightMapIntensity,i(g.lightMap,S.lightMapTransform)),g.aoMap&&(S.aoMap.value=g.aoMap,S.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,S.aoMapTransform))}function d(S,g){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,g.map&&(S.map.value=g.map,i(g.map,S.mapTransform))}function h(S,g){S.dashSize.value=g.dashSize,S.totalSize.value=g.dashSize+g.gapSize,S.scale.value=g.scale}function m(S,g,P,N){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,S.size.value=g.size*P,S.scale.value=N*.5,g.map&&(S.map.value=g.map,i(g.map,S.uvTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,i(g.alphaMap,S.alphaMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest)}function p(S,g){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,S.rotation.value=g.rotation,g.map&&(S.map.value=g.map,i(g.map,S.mapTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,i(g.alphaMap,S.alphaMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest)}function v(S,g){S.specular.value.copy(g.specular),S.shininess.value=Math.max(g.shininess,1e-4)}function x(S,g){g.gradientMap&&(S.gradientMap.value=g.gradientMap)}function y(S,g){S.metalness.value=g.metalness,g.metalnessMap&&(S.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,S.metalnessMapTransform)),S.roughness.value=g.roughness,g.roughnessMap&&(S.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,S.roughnessMapTransform)),g.envMap&&(S.envMapIntensity.value=g.envMapIntensity)}function M(S,g,P){S.ior.value=g.ior,g.sheen>0&&(S.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),S.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(S.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,S.sheenColorMapTransform)),g.sheenRoughnessMap&&(S.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,S.sheenRoughnessMapTransform))),g.clearcoat>0&&(S.clearcoat.value=g.clearcoat,S.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(S.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,S.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(S.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fn&&S.clearcoatNormalScale.value.negate())),g.dispersion>0&&(S.dispersion.value=g.dispersion),g.iridescence>0&&(S.iridescence.value=g.iridescence,S.iridescenceIOR.value=g.iridescenceIOR,S.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(S.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,S.iridescenceMapTransform)),g.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),g.transmission>0&&(S.transmission.value=g.transmission,S.transmissionSamplerMap.value=P.texture,S.transmissionSamplerSize.value.set(P.width,P.height),g.transmissionMap&&(S.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,S.transmissionMapTransform)),S.thickness.value=g.thickness,g.thicknessMap&&(S.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=g.attenuationDistance,S.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(S.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(S.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=g.specularIntensity,S.specularColor.value.copy(g.specularColor),g.specularColorMap&&(S.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,S.specularColorMapTransform)),g.specularIntensityMap&&(S.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,g){g.matcap&&(S.matcap.value=g.matcap)}function A(S,g){const P=e.get(g).light;S.referencePosition.value.setFromMatrixPosition(P.matrixWorld),S.nearDistance.value=P.shadow.camera.near,S.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function QT(r,e,i,s){let l={},u={},d=[];const h=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function m(P,N){const D=N.program;s.uniformBlockBinding(P,D)}function p(P,N){let D=l[P.id];D===void 0&&(b(P),D=v(P),l[P.id]=D,P.addEventListener("dispose",S));const Q=N.program;s.updateUBOMapping(P,Q);const F=e.render.frame;u[P.id]!==F&&(y(P),u[P.id]=F)}function v(P){const N=x();P.__bindingPointIndex=N;const D=r.createBuffer(),Q=P.__size,F=P.usage;return r.bindBuffer(r.UNIFORM_BUFFER,D),r.bufferData(r.UNIFORM_BUFFER,Q,F),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,N,D),D}function x(){for(let P=0;P<h;P++)if(d.indexOf(P)===-1)return d.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(P){const N=l[P.id],D=P.uniforms,Q=P.__cache;r.bindBuffer(r.UNIFORM_BUFFER,N);for(let F=0,z=D.length;F<z;F++){const V=Array.isArray(D[F])?D[F]:[D[F]];for(let U=0,w=V.length;U<w;U++){const H=V[U];if(M(H,F,U,Q)===!0){const ot=H.__offset,st=Array.isArray(H.value)?H.value:[H.value];let dt=0;for(let mt=0;mt<st.length;mt++){const B=st[mt],K=A(B);typeof B=="number"||typeof B=="boolean"?(H.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,ot+dt,H.__data)):B.isMatrix3?(H.__data[0]=B.elements[0],H.__data[1]=B.elements[1],H.__data[2]=B.elements[2],H.__data[3]=0,H.__data[4]=B.elements[3],H.__data[5]=B.elements[4],H.__data[6]=B.elements[5],H.__data[7]=0,H.__data[8]=B.elements[6],H.__data[9]=B.elements[7],H.__data[10]=B.elements[8],H.__data[11]=0):(B.toArray(H.__data,dt),dt+=K.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,ot,H.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function M(P,N,D,Q){const F=P.value,z=N+"_"+D;if(Q[z]===void 0)return typeof F=="number"||typeof F=="boolean"?Q[z]=F:Q[z]=F.clone(),!0;{const V=Q[z];if(typeof F=="number"||typeof F=="boolean"){if(V!==F)return Q[z]=F,!0}else if(V.equals(F)===!1)return V.copy(F),!0}return!1}function b(P){const N=P.uniforms;let D=0;const Q=16;for(let z=0,V=N.length;z<V;z++){const U=Array.isArray(N[z])?N[z]:[N[z]];for(let w=0,H=U.length;w<H;w++){const ot=U[w],st=Array.isArray(ot.value)?ot.value:[ot.value];for(let dt=0,mt=st.length;dt<mt;dt++){const B=st[dt],K=A(B),Z=D%Q,St=Z%K.boundary,bt=Z+St;D+=St,bt!==0&&Q-bt<K.storage&&(D+=Q-bt),ot.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),ot.__offset=D,D+=K.storage}}}const F=D%Q;return F>0&&(D+=Q-F),P.__size=D,P.__cache={},this}function A(P){const N={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(N.boundary=4,N.storage=4):P.isVector2?(N.boundary=8,N.storage=8):P.isVector3||P.isColor?(N.boundary=16,N.storage=12):P.isVector4?(N.boundary=16,N.storage=16):P.isMatrix3?(N.boundary=48,N.storage=48):P.isMatrix4?(N.boundary=64,N.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),N}function S(P){const N=P.target;N.removeEventListener("dispose",S);const D=d.indexOf(N.__bindingPointIndex);d.splice(D,1),r.deleteBuffer(l[N.id]),delete l[N.id],delete u[N.id]}function g(){for(const P in l)r.deleteBuffer(l[P]);d=[],l={},u={}}return{bind:m,update:p,dispose:g}}class fv{constructor(e={}){const{canvas:i=HS(),context:s=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:x=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const b=new Uint32Array(4),A=new Int32Array(4);let S=null,g=null;const P=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=li,this.toneMapping=Ha,this.toneMappingExposure=1;const D=this;let Q=!1,F=0,z=0,V=null,U=-1,w=null;const H=new Ze,ot=new Ze;let st=null;const dt=new _e(0);let mt=0,B=i.width,K=i.height,Z=1,St=null,bt=null;const O=new Ze(0,0,B,K),it=new Ze(0,0,B,K);let yt=!1;const Y=new Rh;let ut=!1,Et=!1;const xt=new je,Ht=new je,Ft=new nt,ne=new Ze,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function Ve(){return V===null?Z:1}let W=s;function Sn(R,X){return i.getContext(R,X)}try{const R={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:x};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${yh}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",Ct,!1),i.addEventListener("webglcontextcreationerror",Lt,!1),W===null){const X="webgl2";if(W=Sn(X,R),W===null)throw Sn(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ce,he,Zt,Ce,qt,L,T,et,ht,Mt,gt,Xt,Ut,zt,pe,At,Bt,Yt,jt,Ot,Jt,ae,Ne,k;function Rt(){ce=new ib(W),ce.init(),ae=new VT(W,ce),he=new Q1(W,ce,e,ae),Zt=new FT(W,ce),he.reverseDepthBuffer&&y&&Zt.buffers.depth.setReversed(!0),Ce=new rb(W),qt=new bT,L=new GT(W,ce,Zt,qt,he,ae,Ce),T=new $1(D),et=new nb(D),ht=new hM(W),Ne=new Z1(W,ht),Mt=new ab(W,ht,Ce,Ne),gt=new lb(W,Mt,ht,Ce),jt=new ob(W,he,L),At=new J1(qt),Xt=new ET(D,T,et,ce,he,Ne,At),Ut=new KT(D,qt),zt=new AT,pe=new LT(ce),Yt=new Y1(D,T,et,Zt,gt,M,m),Bt=new PT(D,gt,he),k=new QT(W,Ce,he,Zt),Ot=new K1(W,ce,Ce),Jt=new sb(W,ce,Ce),Ce.programs=Xt.programs,D.capabilities=he,D.extensions=ce,D.properties=qt,D.renderLists=zt,D.shadowMap=Bt,D.state=Zt,D.info=Ce}Rt();const ct=new YT(D,W);this.xr=ct,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const R=ce.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ce.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(R){R!==void 0&&(Z=R,this.setSize(B,K,!1))},this.getSize=function(R){return R.set(B,K)},this.setSize=function(R,X,rt=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,K=X,i.width=Math.floor(R*Z),i.height=Math.floor(X*Z),rt===!0&&(i.style.width=R+"px",i.style.height=X+"px"),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(B*Z,K*Z).floor()},this.setDrawingBufferSize=function(R,X,rt){B=R,K=X,Z=rt,i.width=Math.floor(R*rt),i.height=Math.floor(X*rt),this.setViewport(0,0,R,X)},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(O)},this.setViewport=function(R,X,rt,at){R.isVector4?O.set(R.x,R.y,R.z,R.w):O.set(R,X,rt,at),Zt.viewport(H.copy(O).multiplyScalar(Z).round())},this.getScissor=function(R){return R.copy(it)},this.setScissor=function(R,X,rt,at){R.isVector4?it.set(R.x,R.y,R.z,R.w):it.set(R,X,rt,at),Zt.scissor(ot.copy(it).multiplyScalar(Z).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(R){Zt.setScissorTest(yt=R)},this.setOpaqueSort=function(R){St=R},this.setTransparentSort=function(R){bt=R},this.getClearColor=function(R){return R.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(R=!0,X=!0,rt=!0){let at=0;if(R){let j=!1;if(V!==null){const Tt=V.texture.format;j=Tt===Ah||Tt===Th||Tt===bh}if(j){const Tt=V.texture.type,wt=Tt===ra||Tt===Ss||Tt===Oo||Tt===br||Tt===Mh||Tt===Eh,Dt=Yt.getClearColor(),Gt=Yt.getClearAlpha(),te=Dt.r,Qt=Dt.g,Pt=Dt.b;wt?(b[0]=te,b[1]=Qt,b[2]=Pt,b[3]=Gt,W.clearBufferuiv(W.COLOR,0,b)):(A[0]=te,A[1]=Qt,A[2]=Pt,A[3]=Gt,W.clearBufferiv(W.COLOR,0,A))}else at|=W.COLOR_BUFFER_BIT}X&&(at|=W.DEPTH_BUFFER_BIT),rt&&(at|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",Ct,!1),i.removeEventListener("webglcontextcreationerror",Lt,!1),zt.dispose(),pe.dispose(),qt.dispose(),T.dispose(),et.dispose(),gt.dispose(),Ne.dispose(),k.dispose(),Xt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Ur),ct.removeEventListener("sessionend",Lr),Mi.stop()};function vt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Q=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),Q=!1;const R=Ce.autoReset,X=Bt.enabled,rt=Bt.autoUpdate,at=Bt.needsUpdate,j=Bt.type;Rt(),Ce.autoReset=R,Bt.enabled=X,Bt.autoUpdate=rt,Bt.needsUpdate=at,Bt.type=j}function Lt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $t(R){const X=R.target;X.removeEventListener("dispose",$t),ke(X)}function ke(R){an(R),qt.remove(R)}function an(R){const X=qt.get(R).programs;X!==void 0&&(X.forEach(function(rt){Xt.releaseProgram(rt)}),R.isShaderMaterial&&Xt.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,rt,at,j,Tt){X===null&&(X=Le);const wt=j.isMesh&&j.matrixWorld.determinant()<0,Dt=Or(R,X,rt,at,j);Zt.setMaterial(at,wt);let Gt=rt.index,te=1;if(at.wireframe===!0){if(Gt=Mt.getWireframeAttribute(rt),Gt===void 0)return;te=2}const Qt=rt.drawRange,Pt=rt.attributes.position;let ye=Qt.start*te,we=(Qt.start+Qt.count)*te;Tt!==null&&(ye=Math.max(ye,Tt.start*te),we=Math.min(we,(Tt.start+Tt.count)*te)),Gt!==null?(ye=Math.max(ye,0),we=Math.min(we,Gt.count)):Pt!=null&&(ye=Math.max(ye,0),we=Math.min(we,Pt.count));const Oe=we-ye;if(Oe<0||Oe===1/0)return;Ne.setup(j,at,Dt,rt,Gt);let Mn,ve=Ot;if(Gt!==null&&(Mn=ht.get(Gt),ve=Jt,ve.setIndex(Mn)),j.isMesh)at.wireframe===!0?(Zt.setLineWidth(at.wireframeLinewidth*Ve()),ve.setMode(W.LINES)):ve.setMode(W.TRIANGLES);else if(j.isLine){let Vt=at.linewidth;Vt===void 0&&(Vt=1),Zt.setLineWidth(Vt*Ve()),j.isLineSegments?ve.setMode(W.LINES):j.isLineLoop?ve.setMode(W.LINE_LOOP):ve.setMode(W.LINE_STRIP)}else j.isPoints?ve.setMode(W.POINTS):j.isSprite&&ve.setMode(W.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)ve.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))ve.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Vt=j._multiDrawStarts,sn=j._multiDrawCounts,ie=j._multiDrawCount,wn=Gt?ht.get(Gt).bytesPerElement:1,oa=qt.get(at).currentProgram.getUniforms();for(let pn=0;pn<ie;pn++)oa.setValue(W,"_gl_DrawID",pn),ve.render(Vt[pn]/wn,sn[pn])}else if(j.isInstancedMesh)ve.renderInstances(ye,Oe,j.count);else if(rt.isInstancedBufferGeometry){const Vt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,sn=Math.min(rt.instanceCount,Vt);ve.renderInstances(ye,Oe,sn)}else ve.render(ye,Oe)};function Se(R,X,rt){R.transparent===!0&&R.side===na&&R.forceSinglePass===!1?(R.side=Fn,R.needsUpdate=!0,We(R,X,rt),R.side=Ga,R.needsUpdate=!0,We(R,X,rt),R.side=na):We(R,X,rt)}this.compile=function(R,X,rt=null){rt===null&&(rt=R),g=pe.get(rt),g.init(X),N.push(g),rt.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))}),R!==rt&&R.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))}),g.setupLights();const at=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Tt=j.material;if(Tt)if(Array.isArray(Tt))for(let wt=0;wt<Tt.length;wt++){const Dt=Tt[wt];Se(Dt,rt,j),at.add(Dt)}else Se(Tt,rt,j),at.add(Tt)}),N.pop(),g=null,at},this.compileAsync=function(R,X,rt=null){const at=this.compile(R,X,rt);return new Promise(j=>{function Tt(){if(at.forEach(function(wt){qt.get(wt).currentProgram.isReady()&&at.delete(wt)}),at.size===0){j(R);return}setTimeout(Tt,10)}ce.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let dn=null;function ci(R){dn&&dn(R)}function Ur(){Mi.stop()}function Lr(){Mi.start()}const Mi=new av;Mi.setAnimationLoop(ci),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(R){dn=R,ct.setAnimationLoop(R),R===null?Mi.stop():Mi.start()},ct.addEventListener("sessionstart",Ur),ct.addEventListener("sessionend",Lr),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(X),X=ct.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,X,V),g=pe.get(R,N.length),g.init(X),N.push(g),Ht.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Y.setFromProjectionMatrix(Ht),Et=this.localClippingEnabled,ut=At.init(this.clippingPlanes,Et),S=zt.get(R,P.length),S.init(),P.push(S),ct.enabled===!0&&ct.isPresenting===!0){const Tt=D.xr.getDepthSensingMesh();Tt!==null&&Xa(Tt,X,-1/0,D.sortObjects)}Xa(R,X,0,D.sortObjects),S.finish(),D.sortObjects===!0&&S.sort(St,bt),ue=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ue&&Yt.addToRenderList(S,R),this.info.render.frame++,ut===!0&&At.beginShadows();const rt=g.state.shadowsArray;Bt.render(rt,R,X),ut===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const at=S.opaque,j=S.transmissive;if(g.setupLights(),X.isArrayCamera){const Tt=X.cameras;if(j.length>0)for(let wt=0,Dt=Tt.length;wt<Dt;wt++){const Gt=Tt[wt];Nr(at,j,R,Gt)}ue&&Yt.render(R);for(let wt=0,Dt=Tt.length;wt<Dt;wt++){const Gt=Tt[wt];bs(S,R,Gt,Gt.viewport)}}else j.length>0&&Nr(at,j,R,X),ue&&Yt.render(R),bs(S,R,X);V!==null&&(L.updateMultisampleRenderTarget(V),L.updateRenderTargetMipmap(V)),R.isScene===!0&&R.onAfterRender(D,R,X),Ne.resetDefaultState(),U=-1,w=null,N.pop(),N.length>0?(g=N[N.length-1],ut===!0&&At.setGlobalState(D.clippingPlanes,g.state.camera)):g=null,P.pop(),P.length>0?S=P[P.length-1]:S=null};function Xa(R,X,rt,at){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)rt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Y.intersectsSprite(R)){at&&ne.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ht);const wt=gt.update(R),Dt=R.material;Dt.visible&&S.push(R,wt,Dt,rt,ne.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Y.intersectsObject(R))){const wt=gt.update(R),Dt=R.material;if(at&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ne.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ne.copy(wt.boundingSphere.center)),ne.applyMatrix4(R.matrixWorld).applyMatrix4(Ht)),Array.isArray(Dt)){const Gt=wt.groups;for(let te=0,Qt=Gt.length;te<Qt;te++){const Pt=Gt[te],ye=Dt[Pt.materialIndex];ye&&ye.visible&&S.push(R,wt,ye,rt,ne.z,Pt)}}else Dt.visible&&S.push(R,wt,Dt,rt,ne.z,null)}}const Tt=R.children;for(let wt=0,Dt=Tt.length;wt<Dt;wt++)Xa(Tt[wt],X,rt,at)}function bs(R,X,rt,at){const j=R.opaque,Tt=R.transmissive,wt=R.transparent;g.setupLightsView(rt),ut===!0&&At.setGlobalState(D.clippingPlanes,rt),at&&Zt.viewport(H.copy(at)),j.length>0&&ja(j,X,rt),Tt.length>0&&ja(Tt,X,rt),wt.length>0&&ja(wt,X,rt),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function Nr(R,X,rt,at){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[at.id]===void 0&&(g.state.transmissionRenderTarget[at.id]=new Ms(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?zo:ra,minFilter:xs,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));const Tt=g.state.transmissionRenderTarget[at.id],wt=at.viewport||H;Tt.setSize(wt.z,wt.w);const Dt=D.getRenderTarget();D.setRenderTarget(Tt),D.getClearColor(dt),mt=D.getClearAlpha(),mt<1&&D.setClearColor(16777215,.5),D.clear(),ue&&Yt.render(rt);const Gt=D.toneMapping;D.toneMapping=Ha;const te=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),g.setupLightsView(at),ut===!0&&At.setGlobalState(D.clippingPlanes,at),ja(R,rt,at),L.updateMultisampleRenderTarget(Tt),L.updateRenderTargetMipmap(Tt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Pt=0,ye=X.length;Pt<ye;Pt++){const we=X[Pt],Oe=we.object,Mn=we.geometry,ve=we.material,Vt=we.group;if(ve.side===na&&Oe.layers.test(at.layers)){const sn=ve.side;ve.side=Fn,ve.needsUpdate=!0,ui(Oe,rt,at,Mn,ve,Vt),ve.side=sn,ve.needsUpdate=!0,Qt=!0}}Qt===!0&&(L.updateMultisampleRenderTarget(Tt),L.updateRenderTargetMipmap(Tt))}D.setRenderTarget(Dt),D.setClearColor(dt,mt),te!==void 0&&(at.viewport=te),D.toneMapping=Gt}function ja(R,X,rt){const at=X.isScene===!0?X.overrideMaterial:null;for(let j=0,Tt=R.length;j<Tt;j++){const wt=R[j],Dt=wt.object,Gt=wt.geometry,te=at===null?wt.material:at,Qt=wt.group;Dt.layers.test(rt.layers)&&ui(Dt,X,rt,Gt,te,Qt)}}function ui(R,X,rt,at,j,Tt){R.onBeforeRender(D,X,rt,at,j,Tt),R.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(D,X,rt,at,R,Tt),j.transparent===!0&&j.side===na&&j.forceSinglePass===!1?(j.side=Fn,j.needsUpdate=!0,D.renderBufferDirect(rt,X,at,j,R,Tt),j.side=Ga,j.needsUpdate=!0,D.renderBufferDirect(rt,X,at,j,R,Tt),j.side=na):D.renderBufferDirect(rt,X,at,j,R,Tt),R.onAfterRender(D,X,rt,at,j,Tt)}function We(R,X,rt){X.isScene!==!0&&(X=Le);const at=qt.get(R),j=g.state.lights,Tt=g.state.shadowsArray,wt=j.state.version,Dt=Xt.getParameters(R,j.state,Tt,X,rt),Gt=Xt.getProgramCacheKey(Dt);let te=at.programs;at.environment=R.isMeshStandardMaterial?X.environment:null,at.fog=X.fog,at.envMap=(R.isMeshStandardMaterial?et:T).get(R.envMap||at.environment),at.envMapRotation=at.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,te===void 0&&(R.addEventListener("dispose",$t),te=new Map,at.programs=te);let Qt=te.get(Gt);if(Qt!==void 0){if(at.currentProgram===Qt&&at.lightsStateVersion===wt)return Ui(R,Dt),Qt}else Dt.uniforms=Xt.getUniforms(R),R.onBeforeCompile(Dt,D),Qt=Xt.acquireProgram(Dt,Gt),te.set(Gt,Qt),at.uniforms=Dt.uniforms;const Pt=at.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Pt.clippingPlanes=At.uniform),Ui(R,Dt),at.needsLights=Pc(R),at.lightsStateVersion=wt,at.needsLights&&(Pt.ambientLightColor.value=j.state.ambient,Pt.lightProbe.value=j.state.probe,Pt.directionalLights.value=j.state.directional,Pt.directionalLightShadows.value=j.state.directionalShadow,Pt.spotLights.value=j.state.spot,Pt.spotLightShadows.value=j.state.spotShadow,Pt.rectAreaLights.value=j.state.rectArea,Pt.ltc_1.value=j.state.rectAreaLTC1,Pt.ltc_2.value=j.state.rectAreaLTC2,Pt.pointLights.value=j.state.point,Pt.pointLightShadows.value=j.state.pointShadow,Pt.hemisphereLights.value=j.state.hemi,Pt.directionalShadowMap.value=j.state.directionalShadowMap,Pt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Pt.spotShadowMap.value=j.state.spotShadowMap,Pt.spotLightMatrix.value=j.state.spotLightMatrix,Pt.spotLightMap.value=j.state.spotLightMap,Pt.pointShadowMap.value=j.state.pointShadowMap,Pt.pointShadowMatrix.value=j.state.pointShadowMatrix),at.currentProgram=Qt,at.uniformsList=null,Qt}function hn(R){if(R.uniformsList===null){const X=R.currentProgram.getUniforms();R.uniformsList=Ec.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Ui(R,X){const rt=qt.get(R);rt.outputColorSpace=X.outputColorSpace,rt.batching=X.batching,rt.batchingColor=X.batchingColor,rt.instancing=X.instancing,rt.instancingColor=X.instancingColor,rt.instancingMorph=X.instancingMorph,rt.skinning=X.skinning,rt.morphTargets=X.morphTargets,rt.morphNormals=X.morphNormals,rt.morphColors=X.morphColors,rt.morphTargetsCount=X.morphTargetsCount,rt.numClippingPlanes=X.numClippingPlanes,rt.numIntersection=X.numClipIntersection,rt.vertexAlphas=X.vertexAlphas,rt.vertexTangents=X.vertexTangents,rt.toneMapping=X.toneMapping}function Or(R,X,rt,at,j){X.isScene!==!0&&(X=Le),L.resetTextureUnits();const Tt=X.fog,wt=at.isMeshStandardMaterial?X.environment:null,Dt=V===null?D.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Rr,Gt=(at.isMeshStandardMaterial?et:T).get(at.envMap||wt),te=at.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Qt=!!rt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Pt=!!rt.morphAttributes.position,ye=!!rt.morphAttributes.normal,we=!!rt.morphAttributes.color;let Oe=Ha;at.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Oe=D.toneMapping);const Mn=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ve=Mn!==void 0?Mn.length:0,Vt=qt.get(at),sn=g.state.lights;if(ut===!0&&(Et===!0||R!==w)){const En=R===w&&at.id===U;At.setState(at,R,En)}let ie=!1;at.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==sn.state.version||Vt.outputColorSpace!==Dt||j.isBatchedMesh&&Vt.batching===!1||!j.isBatchedMesh&&Vt.batching===!0||j.isBatchedMesh&&Vt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Vt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Vt.instancing===!1||!j.isInstancedMesh&&Vt.instancing===!0||j.isSkinnedMesh&&Vt.skinning===!1||!j.isSkinnedMesh&&Vt.skinning===!0||j.isInstancedMesh&&Vt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Vt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Vt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Vt.instancingMorph===!1&&j.morphTexture!==null||Vt.envMap!==Gt||at.fog===!0&&Vt.fog!==Tt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==At.numPlanes||Vt.numIntersection!==At.numIntersection)||Vt.vertexAlphas!==te||Vt.vertexTangents!==Qt||Vt.morphTargets!==Pt||Vt.morphNormals!==ye||Vt.morphColors!==we||Vt.toneMapping!==Oe||Vt.morphTargetsCount!==ve)&&(ie=!0):(ie=!0,Vt.__version=at.version);let wn=Vt.currentProgram;ie===!0&&(wn=We(at,X,j));let oa=!1,pn=!1,la=!1;const Re=wn.getUniforms(),Qn=Vt.uniforms;if(Zt.useProgram(wn.program)&&(oa=!0,pn=!0,la=!0),at.id!==U&&(U=at.id,pn=!0),oa||w!==R){Zt.buffers.depth.getReversed()?(xt.copy(R.projectionMatrix),VS(xt),kS(xt),Re.setValue(W,"projectionMatrix",xt)):Re.setValue(W,"projectionMatrix",R.projectionMatrix),Re.setValue(W,"viewMatrix",R.matrixWorldInverse);const fi=Re.map.cameraPosition;fi!==void 0&&fi.setValue(W,Ft.setFromMatrixPosition(R.matrixWorld)),he.logarithmicDepthBuffer&&Re.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Re.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,pn=!0,la=!0)}if(j.isSkinnedMesh){Re.setOptional(W,j,"bindMatrix"),Re.setOptional(W,j,"bindMatrixInverse");const En=j.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Re.setValue(W,"boneTexture",En.boneTexture,L))}j.isBatchedMesh&&(Re.setOptional(W,j,"batchingTexture"),Re.setValue(W,"batchingTexture",j._matricesTexture,L),Re.setOptional(W,j,"batchingIdTexture"),Re.setValue(W,"batchingIdTexture",j._indirectTexture,L),Re.setOptional(W,j,"batchingColorTexture"),j._colorsTexture!==null&&Re.setValue(W,"batchingColorTexture",j._colorsTexture,L));const cn=rt.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&jt.update(j,rt,wn),(pn||Vt.receiveShadow!==j.receiveShadow)&&(Vt.receiveShadow=j.receiveShadow,Re.setValue(W,"receiveShadow",j.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(Qn.envMap.value=Gt,Qn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&X.environment!==null&&(Qn.envMapIntensity.value=X.environmentIntensity),pn&&(Re.setValue(W,"toneMappingExposure",D.toneMappingExposure),Vt.needsLights&&Bc(Qn,la),Tt&&at.fog===!0&&Ut.refreshFogUniforms(Qn,Tt),Ut.refreshMaterialUniforms(Qn,at,Z,K,g.state.transmissionRenderTarget[R.id]),Ec.upload(W,hn(Vt),Qn,L)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Ec.upload(W,hn(Vt),Qn,L),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Re.setValue(W,"center",j.center),Re.setValue(W,"modelViewMatrix",j.modelViewMatrix),Re.setValue(W,"normalMatrix",j.normalMatrix),Re.setValue(W,"modelMatrix",j.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){const En=at.uniformsGroups;for(let fi=0,Jn=En.length;fi<Jn;fi++){const Li=En[fi];k.update(Li,wn),k.bind(Li,wn)}}return wn}function Bc(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function Pc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,X,rt){qt.get(R.texture).__webglTexture=X,qt.get(R.depthTexture).__webglTexture=rt;const at=qt.get(R);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=rt===void 0,at.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,X){const rt=qt.get(R);rt.__webglFramebuffer=X,rt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,rt=0){V=R,F=X,z=rt;let at=!0,j=null,Tt=!1,wt=!1;if(R){const Gt=qt.get(R);if(Gt.__useDefaultFramebuffer!==void 0)Zt.bindFramebuffer(W.FRAMEBUFFER,null),at=!1;else if(Gt.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Gt.__hasExternalTextures)L.rebindTextures(R,qt.get(R.texture).__webglTexture,qt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Pt=R.depthTexture;if(Gt.__boundDepthTexture!==Pt){if(Pt!==null&&qt.has(Pt)&&(R.width!==Pt.image.width||R.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const te=R.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(wt=!0);const Qt=qt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qt[X])?j=Qt[X][rt]:j=Qt[X],Tt=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?j=qt.get(R).__webglMultisampledFramebuffer:Array.isArray(Qt)?j=Qt[rt]:j=Qt,H.copy(R.viewport),ot.copy(R.scissor),st=R.scissorTest}else H.copy(O).multiplyScalar(Z).floor(),ot.copy(it).multiplyScalar(Z).floor(),st=yt;if(Zt.bindFramebuffer(W.FRAMEBUFFER,j)&&at&&Zt.drawBuffers(R,j),Zt.viewport(H),Zt.scissor(ot),Zt.setScissorTest(st),Tt){const Gt=qt.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,Gt.__webglTexture,rt)}else if(wt){const Gt=qt.get(R.texture),te=X||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Gt.__webglTexture,rt||0,te)}U=-1},this.readRenderTargetPixels=function(R,X,rt,at,j,Tt,wt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){Zt.bindFramebuffer(W.FRAMEBUFFER,Dt);try{const Gt=R.texture,te=Gt.format,Qt=Gt.type;if(!he.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-at&&rt>=0&&rt<=R.height-j&&W.readPixels(X,rt,at,j,ae.convert(te),ae.convert(Qt),Tt)}finally{const Gt=V!==null?qt.get(V).__webglFramebuffer:null;Zt.bindFramebuffer(W.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,X,rt,at,j,Tt,wt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){const Gt=R.texture,te=Gt.format,Qt=Gt.type;if(!he.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=R.width-at&&rt>=0&&rt<=R.height-j){Zt.bindFramebuffer(W.FRAMEBUFFER,Dt);const Pt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Pt),W.bufferData(W.PIXEL_PACK_BUFFER,Tt.byteLength,W.STREAM_READ),W.readPixels(X,rt,at,j,ae.convert(te),ae.convert(Qt),0);const ye=V!==null?qt.get(V).__webglFramebuffer:null;Zt.bindFramebuffer(W.FRAMEBUFFER,ye);const we=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await GS(W,we,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Pt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Tt),W.deleteBuffer(Pt),W.deleteSync(we),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,X=null,rt=0){R.isTexture!==!0&&(Uo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,R=arguments[1]);const at=Math.pow(2,-rt),j=Math.floor(R.image.width*at),Tt=Math.floor(R.image.height*at),wt=X!==null?X.x:0,Dt=X!==null?X.y:0;L.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,rt,0,0,wt,Dt,j,Tt),Zt.unbindTexture()},this.copyTextureToTexture=function(R,X,rt=null,at=null,j=0){R.isTexture!==!0&&(Uo("WebGLRenderer: copyTextureToTexture function signature has changed."),at=arguments[0]||null,R=arguments[1],X=arguments[2],j=arguments[3]||0,rt=null);let Tt,wt,Dt,Gt,te,Qt,Pt,ye,we;const Oe=R.isCompressedTexture?R.mipmaps[j]:R.image;rt!==null?(Tt=rt.max.x-rt.min.x,wt=rt.max.y-rt.min.y,Dt=rt.isBox3?rt.max.z-rt.min.z:1,Gt=rt.min.x,te=rt.min.y,Qt=rt.isBox3?rt.min.z:0):(Tt=Oe.width,wt=Oe.height,Dt=Oe.depth||1,Gt=0,te=0,Qt=0),at!==null?(Pt=at.x,ye=at.y,we=at.z):(Pt=0,ye=0,we=0);const Mn=ae.convert(X.format),ve=ae.convert(X.type);let Vt;X.isData3DTexture?(L.setTexture3D(X,0),Vt=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(L.setTexture2DArray(X,0),Vt=W.TEXTURE_2D_ARRAY):(L.setTexture2D(X,0),Vt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);const sn=W.getParameter(W.UNPACK_ROW_LENGTH),ie=W.getParameter(W.UNPACK_IMAGE_HEIGHT),wn=W.getParameter(W.UNPACK_SKIP_PIXELS),oa=W.getParameter(W.UNPACK_SKIP_ROWS),pn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Oe.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Oe.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Gt),W.pixelStorei(W.UNPACK_SKIP_ROWS,te),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Qt);const la=R.isDataArrayTexture||R.isData3DTexture,Re=X.isDataArrayTexture||X.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Qn=qt.get(R),cn=qt.get(X),En=qt.get(Qn.__renderTarget),fi=qt.get(cn.__renderTarget);Zt.bindFramebuffer(W.READ_FRAMEBUFFER,En.__webglFramebuffer),Zt.bindFramebuffer(W.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let Jn=0;Jn<Dt;Jn++)la&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qt.get(R).__webglTexture,j,Qt+Jn),R.isDepthTexture?(Re&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qt.get(X).__webglTexture,j,we+Jn),W.blitFramebuffer(Gt,te,Tt,wt,Pt,ye,Tt,wt,W.DEPTH_BUFFER_BIT,W.NEAREST)):Re?W.copyTexSubImage3D(Vt,j,Pt,ye,we+Jn,Gt,te,Tt,wt):W.copyTexSubImage2D(Vt,j,Pt,ye,we+Jn,Gt,te,Tt,wt);Zt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Re?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Vt,j,Pt,ye,we,Tt,wt,Dt,Mn,ve,Oe.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(Vt,j,Pt,ye,we,Tt,wt,Dt,Mn,Oe.data):W.texSubImage3D(Vt,j,Pt,ye,we,Tt,wt,Dt,Mn,ve,Oe):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,j,Pt,ye,Tt,wt,Mn,ve,Oe.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,j,Pt,ye,Oe.width,Oe.height,Mn,Oe.data):W.texSubImage2D(W.TEXTURE_2D,j,Pt,ye,Tt,wt,Mn,ve,Oe);W.pixelStorei(W.UNPACK_ROW_LENGTH,sn),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ie),W.pixelStorei(W.UNPACK_SKIP_PIXELS,wn),W.pixelStorei(W.UNPACK_SKIP_ROWS,oa),W.pixelStorei(W.UNPACK_SKIP_IMAGES,pn),j===0&&X.generateMipmaps&&W.generateMipmap(Vt),Zt.unbindTexture()},this.copyTextureToTexture3D=function(R,X,rt=null,at=null,j=0){return R.isTexture!==!0&&(Uo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,at=arguments[1]||null,R=arguments[2],X=arguments[3],j=arguments[4]||0),Uo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,X,rt,at,j)},this.initRenderTarget=function(R){qt.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),Zt.unbindTexture()},this.resetState=function(){F=0,z=0,V=null,Zt.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Me._getDrawingBufferColorSpace(e),i.unpackColorSpace=Me._getUnpackColorSpace()}}class dv extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class hv extends wr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ac=new nt,Rc=new nt,E_=new je,Do=new Z_,gc=new Lc,Td=new nt,b_=new nt;class JT extends xn{constructor(e=new Si,i=new hv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,u=i.count;l<u;l++)Ac.fromBufferAttribute(i,l-1),Rc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Ac.distanceTo(Rc);e.setAttribute("lineDistance",new yn(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,u=e.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),gc.copy(s.boundingSphere),gc.applyMatrix4(l),gc.radius+=u,e.ray.intersectsSphere(gc)===!1)return;E_.copy(l).invert(),Do.copy(e.ray).applyMatrix4(E_);const h=u/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=this.isLineSegments?2:1,v=s.index,y=s.attributes.position;if(v!==null){const M=Math.max(0,d.start),b=Math.min(v.count,d.start+d.count);for(let A=M,S=b-1;A<S;A+=p){const g=v.getX(A),P=v.getX(A+1),N=_c(this,e,Do,m,g,P);N&&i.push(N)}if(this.isLineLoop){const A=v.getX(b-1),S=v.getX(M),g=_c(this,e,Do,m,A,S);g&&i.push(g)}}else{const M=Math.max(0,d.start),b=Math.min(y.count,d.start+d.count);for(let A=M,S=b-1;A<S;A+=p){const g=_c(this,e,Do,m,A,A+1);g&&i.push(g)}if(this.isLineLoop){const A=_c(this,e,Do,m,b-1,M);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}}function _c(r,e,i,s,l,u){const d=r.geometry.attributes.position;if(Ac.fromBufferAttribute(d,l),Rc.fromBufferAttribute(d,u),i.distanceSqToSegment(Ac,Rc,Td,b_)>s)return;Td.applyMatrix4(r.matrixWorld);const m=e.ray.origin.distanceTo(Td);if(!(m<e.near||m>e.far))return{distance:m,point:b_.clone().applyMatrix4(r.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:r}}const T_=new nt,A_=new nt;class $T extends JT{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,u=i.count;l<u;l+=2)T_.fromBufferAttribute(i,l),A_.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+T_.distanceTo(A_);e.setAttribute("lineDistance",new yn(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zc extends Si{constructor(e=1,i=1,s=1,l=32,u=1,d=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:d,thetaStart:h,thetaLength:m};const p=this;l=Math.floor(l),u=Math.floor(u);const v=[],x=[],y=[],M=[];let b=0;const A=[],S=s/2;let g=0;P(),d===!1&&(e>0&&N(!0),i>0&&N(!1)),this.setIndex(v),this.setAttribute("position",new yn(x,3)),this.setAttribute("normal",new yn(y,3)),this.setAttribute("uv",new yn(M,2));function P(){const D=new nt,Q=new nt;let F=0;const z=(i-e)/s;for(let V=0;V<=u;V++){const U=[],w=V/u,H=w*(i-e)+e;for(let ot=0;ot<=l;ot++){const st=ot/l,dt=st*m+h,mt=Math.sin(dt),B=Math.cos(dt);Q.x=H*mt,Q.y=-w*s+S,Q.z=H*B,x.push(Q.x,Q.y,Q.z),D.set(mt,z,B).normalize(),y.push(D.x,D.y,D.z),M.push(st,1-w),U.push(b++)}A.push(U)}for(let V=0;V<l;V++)for(let U=0;U<u;U++){const w=A[U][V],H=A[U+1][V],ot=A[U+1][V+1],st=A[U][V+1];(e>0||U!==0)&&(v.push(w,H,st),F+=3),(i>0||U!==u-1)&&(v.push(H,ot,st),F+=3)}p.addGroup(g,F,0),g+=F}function N(D){const Q=b,F=new Ae,z=new nt;let V=0;const U=D===!0?e:i,w=D===!0?1:-1;for(let ot=1;ot<=l;ot++)x.push(0,S*w,0),y.push(0,w,0),M.push(.5,.5),b++;const H=b;for(let ot=0;ot<=l;ot++){const dt=ot/l*m+h,mt=Math.cos(dt),B=Math.sin(dt);z.x=U*B,z.y=S*w,z.z=U*mt,x.push(z.x,z.y,z.z),y.push(0,w,0),F.x=mt*.5+.5,F.y=B*.5*w+.5,M.push(F.x,F.y),b++}for(let ot=0;ot<l;ot++){const st=Q+ot,dt=H+ot;D===!0?v.push(dt,dt+1,st):v.push(dt+1,dt,st),V+=3}p.addGroup(g,V,D===!0?1:2),g+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wh extends Si{constructor(e=1,i=32,s=16,l=0,u=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const m=Math.min(d+h,Math.PI);let p=0;const v=[],x=new nt,y=new nt,M=[],b=[],A=[],S=[];for(let g=0;g<=s;g++){const P=[],N=g/s;let D=0;g===0&&d===0?D=.5/i:g===s&&m===Math.PI&&(D=-.5/i);for(let Q=0;Q<=i;Q++){const F=Q/i;x.x=-e*Math.cos(l+F*u)*Math.sin(d+N*h),x.y=e*Math.cos(d+N*h),x.z=e*Math.sin(l+F*u)*Math.sin(d+N*h),b.push(x.x,x.y,x.z),y.copy(x).normalize(),A.push(y.x,y.y,y.z),S.push(F+D,1-N),P.push(p++)}v.push(P)}for(let g=0;g<s;g++)for(let P=0;P<i;P++){const N=v[g][P+1],D=v[g][P],Q=v[g+1][P],F=v[g+1][P+1];(g!==0||d>0)&&M.push(N,D,F),(g!==s-1||m<Math.PI)&&M.push(D,Q,F)}this.setIndex(M),this.setAttribute("position",new yn(b,3)),this.setAttribute("normal",new yn(A,3)),this.setAttribute("uv",new yn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Cc extends wr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=X_,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pv extends xn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Ad=new je,R_=new nt,C_=new nt;class tA{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rh,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;R_.setFromMatrixPosition(e.matrixWorld),i.position.copy(R_),C_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(C_),i.updateMatrixWorld(),Ad.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ad),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Ad)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class eA extends tA{constructor(){super(new sv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wc extends pv{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new eA}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class mv extends pv{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class nA extends $T{constructor(e=10,i=10,s=4473924,l=8947848){s=new _e(s),l=new _e(l);const u=i/2,d=e/i,h=e/2,m=[],p=[];for(let y=0,M=0,b=-h;y<=i;y++,b+=d){m.push(-h,0,b,h,0,b),m.push(b,0,-h,b,0,h);const A=y===u?s:l;A.toArray(p,M),M+=3,A.toArray(p,M),M+=3,A.toArray(p,M),M+=3,A.toArray(p,M),M+=3}const v=new Si;v.setAttribute("position",new yn(m,3)),v.setAttribute("color",new yn(p,3));const x=new hv({vertexColors:!0,toneMapped:!1});super(v,x),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yh);const iA=()=>{const r=ys.useRef(null);return ys.useEffect(()=>{const e=r.current;if(!e)return;const i=e.clientWidth||360,s=e.clientHeight||260,l=new dv;l.background=new _e("#14171d");const u=new nA(10,20,3900150,2566966);l.add(u);const d=new wc(16777215,1.5);d.position.set(5,8,5),l.add(d);const h=new wc(9684477,.6);h.position.set(-5,3,-5),l.add(h);const m=new mv(16777215,.4);l.add(m);const p=new Kn(45,i/s,.1,1e3);p.position.set(2.5,2,3.2),p.lookAt(0,.5,0);const v=new fv({antialias:!0,alpha:!0});v.setSize(i,s),v.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.appendChild(v.domElement);const x=new No,y=new Es(1.2,.25,1.2),M=new Cc({color:6044193,roughness:.3,metalness:.1}),b=new In(y,M);b.position.y=.5,x.add(b);const A=new Es(1.2,.9,.2),S=new In(A,M);S.position.set(0,1,-.5),x.add(S);const g=new zc(.05,.03,.6,16),P=new Cc({color:3021324,roughness:.5});[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]].forEach(([z,V])=>{const U=new In(g,P);U.position.set(z,.25,V),x.add(U)}),l.add(x);let D;const Q=()=>{x.rotation.y+=.003,v.render(l,p),D=requestAnimationFrame(Q)};Q();const F=()=>{if(!e)return;const z=e.clientWidth,V=e.clientHeight;p.aspect=z/V,p.updateProjectionMatrix(),v.setSize(z,V)};return window.addEventListener("resize",F),()=>{cancelAnimationFrame(D),window.removeEventListener("resize",F),e.contains(v.domElement)&&e.removeChild(v.domElement),v.dispose()}},[]),C.jsxs("div",{style:{width:"100%",height:"100%",position:"relative"},children:[C.jsx("div",{ref:r,style:{width:"100%",height:"100%"}}),C.jsxs("div",{style:{position:"absolute",top:12,left:12,display:"flex",flexDirection:"column",gap:6,backgroundColor:"rgba(20, 23, 29, 0.85)",padding:4,borderRadius:6,border:"1px solid rgba(255, 255, 255, 0.1)"},children:[C.jsx("button",{className:"header-tool-btn",style:{width:24,height:24,fontSize:12},title:"旋转视角",children:"↻"}),C.jsx("button",{className:"header-tool-btn",style:{width:24,height:24,fontSize:12},title:"平移",children:"⊹"}),C.jsx("button",{className:"header-tool-btn",style:{width:24,height:24,fontSize:12},title:"缩放",children:"⇲"}),C.jsx("button",{className:"header-tool-btn",style:{width:24,height:24,fontSize:12},title:"重置视角",children:"🎯"}),C.jsx("button",{className:"header-tool-btn",style:{width:24,height:24,fontSize:12},title:"切换灯光",children:"💡"})]}),C.jsx("div",{style:{position:"absolute",top:12,right:12,width:36,height:36,borderRadius:"50%",backgroundColor:"rgba(0, 0, 0, 0.4)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:"#3b82f6",fontWeight:700},children:"XYZ"}),C.jsx("div",{style:{position:"absolute",bottom:8,right:12,fontSize:11,color:"var(--text-sub)",backgroundColor:"rgba(0,0,0,0.5)",padding:"2px 6px",borderRadius:4},children:"1.0x"})]})},aA=({model:r,isSelected:e,onSelect:i})=>C.jsxs("div",{className:`card-item ${e?"selected":""}`,onClick:()=>i(r.id),children:[C.jsxs("div",{className:"card-thumb-wrapper",children:[C.jsx("img",{className:"card-thumb-img",src:r.thumbnailUrl,alt:r.name,loading:"lazy"}),r.isStarred&&C.jsx("span",{className:"card-star-badge",children:C.jsx(gh,{size:12,color:"#f59e0b",fill:"#f59e0b"})})]}),C.jsxs("div",{className:"card-meta-info",children:[C.jsx("div",{className:"card-title",title:r.name,children:r.name}),C.jsx("div",{className:"card-subtext",children:r.sizeFormatted})]})]}),Dh=xh(r=>({models:[{id:"model-1",name:"Vintage_Chair.glb",path:"/assets/models/Vintage_Chair.glb",category:"model",subCategory:"家具",fileFormat:"gltf 2.0",sizeBytes:13002342,sizeFormatted:"12.4 MB",isStarred:!0,polygons:45231,vertices:52865,materialsCount:3,bonesCount:0,tags:["家具","现代","皮革","木质"],createdAt:"2024-03-18 10:22",updatedAt:"2024-05-20 14:30",thumbnailUrl:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80"},{id:"model-2",name:"Sofa_01.glb",path:"/assets/models/Sofa_01.glb",category:"model",subCategory:"家具",fileFormat:"glb",sizeBytes:29989200,sizeFormatted:"28.6 MB",isStarred:!1,polygons:89120,vertices:94210,materialsCount:4,tags:["家具","室内","布艺"],createdAt:"2024-04-01 11:00",updatedAt:"2024-05-15 16:20",thumbnailUrl:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80"},{id:"model-3",name:"Table_Round.glb",path:"/assets/models/Table_Round.glb",category:"model",subCategory:"家具",fileFormat:"glb",sizeBytes:9123e3,sizeFormatted:"8.7 MB",isStarred:!1,polygons:21e3,vertices:24500,materialsCount:2,tags:["家具","木质","室内"],createdAt:"2024-04-05 09:12",updatedAt:"2024-05-18 12:00",thumbnailUrl:"https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=400&q=80"},{id:"model-4",name:"Lounge_Chair.glb",path:"/assets/models/Lounge_Chair.glb",category:"model",subCategory:"家具",fileFormat:"glb",sizeBytes:975e4,sizeFormatted:"9.3 MB",isStarred:!1,polygons:34e3,vertices:38e3,materialsCount:3,tags:["家具","皮革","现代"],createdAt:"2024-04-10 14:00",updatedAt:"2024-05-19 15:30",thumbnailUrl:"https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&q=80"},{id:"model-5",name:"Cabinet_01.glb",path:"/assets/models/Cabinet_01.glb",category:"model",subCategory:"家具",fileFormat:"glb",sizeBytes:16568e3,sizeFormatted:"15.8 MB",isStarred:!1,polygons:41200,vertices:48e3,materialsCount:2,tags:["家具","木质"],createdAt:"2024-04-12 16:30",updatedAt:"2024-05-20 09:10",thumbnailUrl:"https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&q=80"},{id:"model-6",name:"Floor_Lamp.glb",path:"/assets/models/Floor_Lamp.glb",category:"model",subCategory:"家具",fileFormat:"glb",sizeBytes:65e5,sizeFormatted:"6.2 MB",isStarred:!1,polygons:18900,vertices:21e3,materialsCount:2,tags:["家具","金属","工业风"],createdAt:"2024-04-15 10:00",updatedAt:"2024-05-20 10:15",thumbnailUrl:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80"},{id:"model-7",name:"Bed_01.glb",path:"/assets/models/Bed_01.glb",category:"model",subCategory:"家具",fileFormat:"glb",sizeBytes:27368e3,sizeFormatted:"26.1 MB",isStarred:!1,polygons:95e3,vertices:102e3,materialsCount:5,tags:["家具","室内"],createdAt:"2024-04-18 11:20",updatedAt:"2024-05-20 11:00",thumbnailUrl:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&q=80"},{id:"model-8",name:"Bookshelf.glb",path:"/assets/models/Bookshelf.glb",category:"model",subCategory:"家具",fileFormat:"glb",sizeBytes:196e5,sizeFormatted:"18.7 MB",isStarred:!1,polygons:52e3,vertices:59e3,materialsCount:3,tags:["家具","木质"],createdAt:"2024-04-20 15:40",updatedAt:"2024-05-20 14:00",thumbnailUrl:"https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&q=80"}],materials:[{id:"mat-1",name:"Wood_Oak_01",path:"/assets/materials/Wood_Oak_01",category:"material",subCategory:"PBR 材质",materialType:"PBR 材质",fileFormat:"pbr",resolution:"4096 x 4096",colorSpace:"sRGB",maps:["Albedo","Normal","Roughness","Metallic","AO","Height"],sizeBytes:89758120,sizeFormatted:"85.6 MB",isStarred:!0,tags:["木质","自然","室内"],createdAt:"2024-02-10 09:00",updatedAt:"2024-05-10 14:00",previewColor:"#8b5cf6"},{id:"mat-2",name:"Wood_Walnut_02",path:"/assets/materials/Wood_Walnut_02",category:"material",subCategory:"PBR 材质",materialType:"PBR 材质",fileFormat:"pbr",resolution:"4096 x 4096",colorSpace:"sRGB",maps:["Albedo","Normal","Roughness","AO"],sizeBytes:642e5,sizeFormatted:"61.2 MB",tags:["木质","现代"],createdAt:"2024-02-12 10:00",updatedAt:"2024-05-11 15:00"},{id:"mat-3",name:"Wood_Pine_01",path:"/assets/materials/Wood_Pine_01",category:"material",subCategory:"PBR 材质",materialType:"PBR 材质",fileFormat:"pbr",resolution:"2048 x 2048",colorSpace:"sRGB",maps:["Albedo","Normal","Roughness"],sizeBytes:324e5,sizeFormatted:"30.8 MB",tags:["木质"],createdAt:"2024-02-14 11:30",updatedAt:"2024-05-12 16:10"},{id:"mat-4",name:"Wood_Floor_01",path:"/assets/materials/Wood_Floor_01",category:"material",subCategory:"PBR 材质",materialType:"PBR 材质",fileFormat:"pbr",resolution:"4096 x 4096",colorSpace:"sRGB",maps:["Albedo","Normal","Roughness","Metallic","AO"],sizeBytes:789e5,sizeFormatted:"75.2 MB",tags:["木质","室内"],createdAt:"2024-02-16 14:00",updatedAt:"2024-05-13 17:00"},{id:"mat-5",name:"Wood_Parquet_01",path:"/assets/materials/Wood_Parquet_01",category:"material",subCategory:"PBR 材质",materialType:"PBR 材质",fileFormat:"pbr",resolution:"4096 x 4096",colorSpace:"sRGB",maps:["Albedo","Normal","Roughness"],sizeBytes:712e5,sizeFormatted:"67.8 MB",tags:["木质"],createdAt:"2024-02-18 15:20",updatedAt:"2024-05-14 10:00"},{id:"mat-6",name:"Wood_Rough_01",path:"/assets/materials/Wood_Rough_01",category:"material",subCategory:"PBR 材质",materialType:"PBR 材质",fileFormat:"pbr",resolution:"4096 x 4096",colorSpace:"sRGB",maps:["Albedo","Normal","Roughness"],sizeBytes:82e6,sizeFormatted:"78.1 MB",tags:["木质","自然"],createdAt:"2024-02-20 16:00",updatedAt:"2024-05-15 11:20"},{id:"mat-7",name:"Metal_Steel_01",path:"/assets/materials/Metal_Steel_01",category:"material",subCategory:"PBR 材质",materialType:"PBR 材质",fileFormat:"pbr",resolution:"4096 x 4096",colorSpace:"sRGB",maps:["Albedo","Normal","Roughness","Metallic"],sizeBytes:91e6,sizeFormatted:"86.7 MB",tags:["金属","工业风"],createdAt:"2024-02-22 09:10",updatedAt:"2024-05-16 12:40"},{id:"mat-8",name:"Metal_Rusty_01",path:"/assets/materials/Metal_Rusty_01",category:"material",subCategory:"PBR 材质",materialType:"PBR 材质",fileFormat:"pbr",resolution:"4096 x 4096",colorSpace:"sRGB",maps:["Albedo","Normal","Roughness","Metallic","AO"],sizeBytes:945e5,sizeFormatted:"90.1 MB",tags:["金属","工业风"],createdAt:"2024-02-25 11:00",updatedAt:"2024-05-17 14:15"},{id:"mat-9",name:"Concrete_01",path:"/assets/materials/Concrete_01",category:"material",subCategory:"PBR 材质",materialType:"PBR 材质",fileFormat:"pbr",resolution:"4096 x 4096",colorSpace:"sRGB",maps:["Albedo","Normal","Roughness"],sizeBytes:734e5,sizeFormatted:"70.0 MB",tags:["工业风"],createdAt:"2024-03-01 10:00",updatedAt:"2024-05-18 15:30"},{id:"mat-10",name:"Concrete_Worn",path:"/assets/materials/Concrete_Worn",category:"material",subCategory:"PBR 材质",materialType:"PBR 材质",fileFormat:"pbr",resolution:"4096 x 4096",colorSpace:"sRGB",maps:["Albedo","Normal","Roughness","AO"],sizeBytes:792e5,sizeFormatted:"75.5 MB",tags:["工业风"],createdAt:"2024-03-03 14:20",updatedAt:"2024-05-19 10:00"},{id:"mat-11",name:"Brick_01",path:"/assets/materials/Brick_01",category:"material",subCategory:"PBR 材质",materialType:"PBR 材质",fileFormat:"pbr",resolution:"4096 x 4096",colorSpace:"sRGB",maps:["Albedo","Normal","Roughness","Height"],sizeBytes:881e5,sizeFormatted:"84.0 MB",tags:["工业风","室外"],createdAt:"2024-03-05 15:00",updatedAt:"2024-05-20 09:00"},{id:"mat-12",name:"Marble_White",path:"/assets/materials/Marble_White",category:"material",subCategory:"PBR 材质",materialType:"PBR 材质",fileFormat:"pbr",resolution:"4096 x 4096",colorSpace:"sRGB",maps:["Albedo","Normal","Roughness"],sizeBytes:695e5,sizeFormatted:"66.2 MB",tags:["室内","现代"],createdAt:"2024-03-08 16:40",updatedAt:"2024-05-20 11:30"}],images:[{id:"img-1",name:"studio_loft_8k.hdr",path:"/assets/images/studio_loft_8k.hdr",category:"image",subCategory:"HDRI",fileFormat:"hdr",resolution:"8K (8192 x 4096)",isHDR:!0,sizeBytes:452e5,sizeFormatted:"43.1 MB",isStarred:!0,tags:["HDRI","室内","工业风"],createdAt:"2024-01-15 08:30",updatedAt:"2024-05-01 10:00",previewUrl:"https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80"},{id:"img-2",name:"city_sunset_8k.hdr",path:"/assets/images/city_sunset_8k.hdr",category:"image",subCategory:"HDRI",fileFormat:"hdr",resolution:"8K",isHDR:!0,sizeBytes:521e5,sizeFormatted:"49.6 MB",tags:["HDRI","室外","自然"],createdAt:"2024-01-18 12:00",updatedAt:"2024-05-02 11:30",previewUrl:"https://images.unsplash.com/photo-1477959858617-67f30ac4ce78?w=400&q=80"},{id:"img-3",name:"forest_02_8k.hdr",path:"/assets/images/forest_02_8k.hdr",category:"image",subCategory:"HDRI",fileFormat:"hdr",resolution:"8K",isHDR:!0,sizeBytes:489e5,sizeFormatted:"46.6 MB",tags:["HDRI","自然","室外"],createdAt:"2024-01-20 14:10",updatedAt:"2024-05-03 09:20",previewUrl:"https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&q=80"},{id:"img-4",name:"mountain_lake_8k.hdr",path:"/assets/images/mountain_lake_8k.hdr",category:"image",subCategory:"HDRI",fileFormat:"hdr",resolution:"8K",isHDR:!0,sizeBytes:51e6,sizeFormatted:"48.6 MB",tags:["HDRI","自然"],createdAt:"2024-01-22 16:00",updatedAt:"2024-05-04 15:40",previewUrl:"https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&q=80"},{id:"img-5",name:"night_city_8k.hdr",path:"/assets/images/night_city_8k.hdr",category:"image",subCategory:"HDRI",fileFormat:"hdr",resolution:"8K",isHDR:!0,sizeBytes:534e5,sizeFormatted:"50.9 MB",tags:["HDRI","室外"],createdAt:"2024-01-25 18:30",updatedAt:"2024-05-05 17:00",previewUrl:"https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=400&q=80"},{id:"img-6",name:"desert_road_8k.hdr",path:"/assets/images/desert_road_8k.hdr",category:"image",subCategory:"HDRI",fileFormat:"hdr",resolution:"8K",isHDR:!0,sizeBytes:462e5,sizeFormatted:"44.0 MB",tags:["HDRI","自然"],createdAt:"2024-01-28 09:00",updatedAt:"2024-05-06 10:20",previewUrl:"https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=400&q=80"},{id:"img-7",name:"sunny_meadow_8k.hdr",path:"/assets/images/sunny_meadow_8k.hdr",category:"image",subCategory:"HDRI",fileFormat:"hdr",resolution:"8K",isHDR:!0,sizeBytes:478e5,sizeFormatted:"45.5 MB",tags:["HDRI","自然"],createdAt:"2024-02-01 11:40",updatedAt:"2024-05-07 14:00",previewUrl:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80"},{id:"img-8",name:"garage_8k.hdr",path:"/assets/images/garage_8k.hdr",category:"image",subCategory:"HDRI",fileFormat:"hdr",resolution:"8K",isHDR:!0,sizeBytes:491e5,sizeFormatted:"46.8 MB",tags:["HDRI","室内","工业风"],createdAt:"2024-02-05 13:20",updatedAt:"2024-05-08 16:30",previewUrl:"https://images.unsplash.com/photo-1558442074-3c19857bc1dc?w=400&q=80"},{id:"img-9",name:"warehouse_8k.hdr",path:"/assets/images/warehouse_8k.hdr",category:"image",subCategory:"HDRI",fileFormat:"hdr",resolution:"8K",isHDR:!0,sizeBytes:502e5,sizeFormatted:"47.8 MB",tags:["HDRI","工业风"],createdAt:"2024-02-08 15:00",updatedAt:"2024-05-09 11:10",previewUrl:"https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80"}],addModel:e=>r(i=>({models:[e,...i.models]})),toggleStar:e=>r(i=>({models:i.models.map(s=>s.id===e?{...s,isStarred:!s.isStarred}:s),materials:i.materials.map(s=>s.id===e?{...s,isStarred:!s.isStarred}:s),images:i.images.map(s=>s.id===e?{...s,isStarred:!s.isStarred}:s)}))})),sA=()=>{const r=Dh(s=>s.models),{selectedAssetId:e,setSelectedAsset:i}=ka();return C.jsxs("div",{className:"workspace-column",children:[C.jsxs("div",{className:"column-header",children:[C.jsxs("div",{className:"column-title",children:[C.jsx(mh,{size:14,color:"#3b82f6"}),C.jsx("span",{children:"3D 模型"})]}),C.jsxs("div",{className:"column-tools",children:[C.jsx("button",{className:"header-tool-btn",title:"筛选",children:C.jsx(vh,{size:13})}),C.jsx("button",{className:"header-tool-btn",title:"视图",children:C.jsx(_h,{size:13})})]})]}),C.jsx("div",{className:"column-viewport-container",children:C.jsx(iA,{})}),C.jsxs("div",{className:"column-grid-section",children:[C.jsxs("div",{className:"breadcrumb-bar",children:[C.jsxs("div",{children:[C.jsx("span",{style:{color:"#3b82f6"},children:"3D 模型"})," > ",C.jsx("span",{children:"家具"})]}),C.jsx("span",{children:"1,053 个项目"})]}),C.jsx("div",{className:"cards-scroll-area",children:r.map(s=>C.jsx(aA,{model:s,isSelected:e===s.id,onSelect:l=>i(l,"model")},s.id))})]})]})},rA=()=>{const r=ys.useRef(null);return ys.useEffect(()=>{const e=r.current;if(!e)return;const i=e.clientWidth||180,s=e.clientHeight||260,l=new dv;l.background=new _e("#14171d");const u=new Kn(45,i/s,.1,100);u.position.set(0,0,3.2);const d=new fv({antialias:!0});d.setSize(i,s),d.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.appendChild(d.domElement);const h=new wc(16777215,1.8);h.position.set(5,5,5),l.add(h);const m=new wc(6333946,.5);m.position.set(-5,-5,-2),l.add(m);const p=new mv(16777215,.5);l.add(p);const v=new wh(1,64,64),x=new Cc({color:9133302,roughness:.35,metalness:.1}),y=new In(v,x);l.add(y);const M=new zc(1.1,1.2,.2,32),b=new Cc({color:3621201,roughness:.8}),A=new In(M,b);A.position.y=-1.1,l.add(A);let S;const g=()=>{y.rotation.y+=.005,d.render(l,u),S=requestAnimationFrame(g)};return g(),()=>{cancelAnimationFrame(S),e.contains(d.domElement)&&e.removeChild(d.domElement),d.dispose()}},[]),C.jsxs("div",{style:{display:"flex",width:"100%",height:"100%"},children:[C.jsx("div",{ref:r,style:{width:"50%",height:"100%"}}),C.jsxs("div",{style:{width:"50%",padding:"12px",display:"flex",flexDirection:"column",justifyContent:"center",gap:6,fontSize:11,borderLeft:"1px solid var(--border-color)",backgroundColor:"#121419"},children:[C.jsx("div",{style:{fontSize:10,color:"var(--text-sub)"},children:"材质类型"}),C.jsx("div",{style:{fontWeight:700,color:"var(--text-main)"},children:"PBR 材质"}),C.jsx("div",{style:{fontSize:10,color:"var(--text-sub)",marginTop:4},children:"分辨率"}),C.jsx("div",{style:{fontWeight:600},children:"4096 x 4096"}),C.jsx("div",{style:{fontSize:10,color:"var(--text-sub)",marginTop:4},children:"大小"}),C.jsx("div",{style:{fontWeight:600},children:"85.6 MB"}),C.jsx("div",{style:{fontSize:10,color:"var(--text-sub)",marginTop:4},children:"包含贴图"}),C.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:4},children:["Albedo","Normal","Roughness","Metallic","AO","Height"].map(e=>C.jsx("span",{style:{fontSize:9,backgroundColor:"var(--bg-dark-card)",border:"1px solid var(--border-color)",padding:"1px 4px",borderRadius:3,color:"var(--text-muted)"},children:e},e))})]})]})},oA=({material:r,isSelected:e,onSelect:i})=>C.jsxs("div",{className:`card-item ${e?"selected":""}`,onClick:()=>i(r.id),style:{padding:8},children:[C.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:4,aspectRatio:"1",borderRadius:6,overflow:"hidden",backgroundColor:"#14161b"},children:[C.jsx("div",{style:{backgroundColor:"#8b5cf6"},title:"Albedo"}),C.jsx("div",{style:{backgroundColor:"#3b82f6"},title:"Normal"}),C.jsx("div",{style:{backgroundColor:"#6b7280"},title:"Roughness"}),C.jsx("div",{style:{backgroundColor:"#f59e0b"},title:"Metallic"})]}),C.jsx("div",{style:{marginTop:6,textAlign:"center"},children:C.jsx("div",{className:"card-title",title:r.name,children:r.name})})]}),lA=()=>{const r=Dh(s=>s.materials),{selectedAssetId:e,setSelectedAsset:i}=ka();return C.jsxs("div",{className:"workspace-column",children:[C.jsxs("div",{className:"column-header",children:[C.jsxs("div",{className:"column-title",children:[C.jsx(w_,{size:14,color:"#10b981"}),C.jsx("span",{children:"贴图材质"})]}),C.jsxs("div",{className:"column-tools",children:[C.jsx("button",{className:"header-tool-btn",title:"筛选",children:C.jsx(vh,{size:13})}),C.jsx("button",{className:"header-tool-btn",title:"视图",children:C.jsx(_h,{size:13})})]})]}),C.jsx("div",{className:"column-viewport-container",children:C.jsx(rA,{})}),C.jsxs("div",{className:"column-grid-section",children:[C.jsxs("div",{className:"breadcrumb-bar",children:[C.jsxs("div",{children:[C.jsx("span",{style:{color:"#10b981"},children:"贴图材质"})," > ",C.jsx("span",{children:"PBR 材质"})]}),C.jsx("span",{children:"3,254 个项目"})]}),C.jsx("div",{className:"cards-scroll-area",children:r.map(s=>C.jsx(oA,{material:s,isSelected:e===s.id,onSelect:l=>i(l,"material")},s.id))})]})]})},cA=()=>C.jsxs("div",{style:{width:"100%",height:"100%",position:"relative",overflow:"hidden"},children:[C.jsx("img",{src:"https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1000&q=80",alt:"studio_loft_8k.hdr",style:{width:"100%",height:"100%",objectFit:"cover"}}),C.jsxs("div",{style:{position:"absolute",top:10,left:10,display:"flex",gap:6},children:[C.jsx("span",{style:{fontSize:10,fontWeight:700,backgroundColor:"rgba(0,0,0,0.6)",color:"#fff",padding:"2px 6px",borderRadius:3},children:"8K"}),C.jsx("span",{style:{fontSize:10,fontWeight:700,backgroundColor:"rgba(37,99,235,0.8)",color:"#fff",padding:"2px 6px",borderRadius:3},children:"HDR"})]}),C.jsx("div",{style:{position:"absolute",bottom:10,left:10,fontSize:11,color:"#fff",textShadow:"0 1px 3px rgba(0,0,0,0.8)",fontWeight:600},children:"studio_loft_8k.hdr"}),C.jsxs("div",{style:{position:"absolute",bottom:10,right:10,display:"flex",gap:6},children:[C.jsx("button",{className:"header-tool-btn",style:{width:26,height:26,backgroundColor:"rgba(0,0,0,0.6)"},title:"收藏",children:C.jsx(gh,{size:13,color:"#f59e0b",fill:"#f59e0b"})}),C.jsx("button",{className:"header-tool-btn",style:{width:26,height:26,backgroundColor:"rgba(0,0,0,0.6)"},title:"下载/导出",children:C.jsx(Iy,{size:13,color:"#ffffff"})})]})]}),uA=({image:r,isSelected:e,onSelect:i})=>C.jsxs("div",{className:`card-item ${e?"selected":""}`,onClick:()=>i(r.id),children:[C.jsxs("div",{className:"card-thumb-wrapper",children:[C.jsx("img",{className:"card-thumb-img",src:r.previewUrl,alt:r.name,loading:"lazy"}),r.isHDR&&C.jsx("span",{style:{position:"absolute",top:4,left:4,fontSize:9,fontWeight:700,backgroundColor:"#2563eb",color:"#fff",padding:"1px 4px",borderRadius:3},children:"HDR"})]}),C.jsx("div",{className:"card-meta-info",children:C.jsx("div",{className:"card-title",title:r.name,children:r.name})})]}),fA=()=>{const r=Dh(s=>s.images),{selectedAssetId:e,setSelectedAsset:i}=ka();return C.jsxs("div",{className:"workspace-column",children:[C.jsxs("div",{className:"column-header",children:[C.jsxs("div",{className:"column-title",children:[C.jsx(D_,{size:14,color:"#8b5cf6"}),C.jsx("span",{children:"图片素材"})]}),C.jsxs("div",{className:"column-tools",children:[C.jsx("button",{className:"header-tool-btn",title:"筛选",children:C.jsx(vh,{size:13})}),C.jsx("button",{className:"header-tool-btn",title:"视图",children:C.jsx(_h,{size:13})})]})]}),C.jsx("div",{className:"column-viewport-container",children:C.jsx(cA,{})}),C.jsxs("div",{className:"column-grid-section",children:[C.jsxs("div",{className:"breadcrumb-bar",children:[C.jsxs("div",{children:[C.jsx("span",{style:{color:"#8b5cf6"},children:"图片素材"})," > ",C.jsx("span",{children:"HDRI"})]}),C.jsx("span",{children:"1,246 个项目"})]}),C.jsx("div",{className:"cards-scroll-area",children:r.map(s=>C.jsx(uA,{image:s,isSelected:e===s.id,onSelect:l=>i(l,"image")},s.id))})]})]})},dA=()=>{const r=[{label:"名称",value:"Vintage_Chair.glb"},{label:"类型",value:"3D 模型"},{label:"格式",value:"gltf 2.0"},{label:"大小",value:"12.4 MB"},{label:"面数",value:"45,231"},{label:"顶点",value:"52,865"},{label:"材质数",value:"3"},{label:"骨骼数",value:"-"},{label:"修改时间",value:"2024-05-20 14:30"},{label:"创建时间",value:"2024-03-18 10:22"}];return C.jsxs("div",{className:"inspector-block",children:[C.jsx("div",{className:"inspector-block-title",children:"基本信息"}),C.jsx("div",{className:"info-grid",children:r.map(e=>C.jsxs("div",{className:"info-row",children:[C.jsx("span",{className:"info-label",children:e.label}),C.jsx("span",{className:"info-value",children:e.value})]},e.label))})]})},hA=()=>{const r=["家具","现代","皮革","木质"];return C.jsxs("div",{className:"inspector-block",children:[C.jsx("div",{className:"inspector-block-title",children:"标签"}),C.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:6},children:[r.map(e=>C.jsx("span",{style:{fontSize:11,backgroundColor:"var(--bg-dark-card)",border:"1px solid var(--border-color)",padding:"2px 8px",borderRadius:4,color:"var(--text-main)"},children:e},e)),C.jsx("span",{style:{fontSize:11,border:"1px dashed var(--text-sub)",padding:"2px 8px",borderRadius:4,color:"var(--text-sub)",cursor:"pointer"},children:"＋"})]})]})},pA=()=>{const r=["https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=150&q=80","https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=150&q=80","https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=150&q=80"];return C.jsxs("div",{className:"inspector-block",children:[C.jsx("div",{className:"inspector-block-title",children:"预览图"}),C.jsx("div",{className:"preview-grid",children:r.map((e,i)=>C.jsx("div",{className:"preview-thumb",children:C.jsx("img",{src:e,alt:`Preview ${i+1}`})},i))})]})},mA=()=>{const r=[{label:"贴图材质",value:"Leather_Brown_01"},{label:"贴图材质",value:"Wood_Oak_01"},{label:"贴图",value:"Chair_Normal.png"},{label:"图片",value:"chair_reference.jpg"}];return C.jsxs("div",{className:"inspector-block",children:[C.jsx("div",{className:"inspector-block-title",children:"关联资源"}),C.jsx("div",{className:"linked-list",children:r.map((e,i)=>C.jsxs("div",{className:"linked-item",children:[C.jsx("span",{style:{color:"var(--text-sub)"},children:e.label}),C.jsx("span",{style:{color:"#3b82f6",textDecoration:"underline",cursor:"pointer"},children:e.value})]},i))})]})},gA=()=>{const r=[{label:"作者",value:"3D Asset Manager"},{label:"版权",value:"© 2024"},{label:"来源",value:"Poly Haven"}];return C.jsxs("div",{className:"inspector-block",children:[C.jsx("div",{className:"inspector-block-title",children:"自定义属性"}),C.jsx("div",{className:"info-grid",children:r.map(e=>C.jsxs("div",{className:"info-row",children:[C.jsx("span",{className:"info-label",children:e.label}),C.jsx("span",{className:"info-value",children:e.value})]},e.label))})]})},_A=()=>{const[r,e]=ys.useState("info");return C.jsxs("aside",{className:"right-inspector",children:[C.jsxs("div",{className:"inspector-tabs",children:[C.jsx("button",{className:`inspector-tab-btn ${r==="info"?"active":""}`,onClick:()=>e("info"),children:"信息"}),C.jsx("button",{className:`inspector-tab-btn ${r==="preview"?"active":""}`,onClick:()=>e("preview"),children:"预览"}),C.jsx("button",{className:`inspector-tab-btn ${r==="history"?"active":""}`,onClick:()=>e("history"),children:"历史"})]}),C.jsxs("div",{className:"inspector-content",children:[r==="info"&&C.jsxs(C.Fragment,{children:[C.jsx(dA,{}),C.jsx(hA,{}),C.jsx(pA,{}),C.jsx(mA,{}),C.jsx(gA,{})]}),r==="preview"&&C.jsx("div",{style:{textAlign:"center",color:"var(--text-sub)",paddingTop:20},children:C.jsx("span",{children:"全屏高清 3D 渲染图列表..."})}),r==="history"&&C.jsxs("div",{style:{fontSize:11,color:"var(--text-sub)",display:"flex",flexDirection:"column",gap:8},children:[C.jsx("div",{children:"• 2024-05-20 14:30: 更新关联材质 Leather_Brown_01"}),C.jsx("div",{children:"• 2024-04-10 09:15: 导出至 Blender 4.1"}),C.jsx("div",{children:"• 2024-03-18 10:22: 第一次导入模型仓库"})]})]})]})},vA=()=>{const{cardZoomScale:r,setCardZoomScale:e}=ka();return C.jsxs("footer",{className:"app-statusbar",children:[C.jsxs("div",{className:"statusbar-left",children:[C.jsx("button",{className:"statusbar-icon-btn",title:"截屏预览",children:"📷"}),C.jsx("button",{className:"statusbar-icon-btn",title:"录制动画",children:"🎥"}),C.jsx("button",{className:"statusbar-icon-btn",title:"打包导出",children:"📦"}),C.jsx("button",{className:"statusbar-icon-btn",title:"状态配置",children:"⚙"})]}),C.jsx("div",{className:"statusbar-center",children:C.jsx("span",{children:"已选择 1 个项目 (12.4 MB)"})}),C.jsxs("div",{className:"statusbar-right",children:[C.jsxs("div",{className:"zoom-slider-group",children:[C.jsx("span",{children:"—"}),C.jsx("input",{type:"range",min:"0.5",max:"1.5",step:"0.1",className:"zoom-slider",value:r,onChange:i=>e(parseFloat(i.target.value))}),C.jsx("span",{children:"＋"})]}),C.jsx("button",{className:"statusbar-icon-btn",title:"大网格",children:"⊞"}),C.jsx("button",{className:"statusbar-icon-btn",title:"列表模式",children:"≡"})]})]})},xA=()=>C.jsxs("div",{className:"app-container",style:{display:"flex",flexDirection:"column",height:"100vh"},children:[C.jsx(jy,{}),C.jsxs("div",{style:{flex:1,display:"flex",overflow:"hidden"},children:[C.jsx(Qy,{}),C.jsxs("main",{className:"workspace-three-columns",children:[C.jsx(sA,{}),C.jsx(lA,{}),C.jsx(fA,{})]}),C.jsx(_A,{})]}),C.jsx(vA,{})]});Uy.createRoot(document.getElementById("root")).render(C.jsx(ys.StrictMode,{children:C.jsx(xA,{})}));

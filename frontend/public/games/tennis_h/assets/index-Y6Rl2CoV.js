(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const c of r)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function n(r){const c={};return r.integrity&&(c.integrity=r.integrity),r.referrerPolicy&&(c.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?c.credentials="include":r.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(r){if(r.ep)return;r.ep=!0;const c=n(r);fetch(r.href,c)}})();var Xh={exports:{}},cl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var N_;function fM(){if(N_)return cl;N_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function n(a,r,c){var u=null;if(c!==void 0&&(u=""+c),r.key!==void 0&&(u=""+r.key),"key"in r){c={};for(var h in r)h!=="key"&&(c[h]=r[h])}else c=r;return r=c.ref,{$$typeof:o,type:a,key:u,ref:r!==void 0?r:null,props:c}}return cl.Fragment=e,cl.jsx=n,cl.jsxs=n,cl}var U_;function hM(){return U_||(U_=1,Xh.exports=fM()),Xh.exports}var lt=hM(),Wh={exports:{}},ft={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var O_;function dM(){if(O_)return ft;O_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),r=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),_=Symbol.iterator;function x(F){return F===null||typeof F!="object"?null:(F=_&&F[_]||F["@@iterator"],typeof F=="function"?F:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,S={};function y(F,Y,he){this.props=F,this.context=Y,this.refs=S,this.updater=he||b}y.prototype.isReactComponent={},y.prototype.setState=function(F,Y){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,Y,"setState")},y.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function R(){}R.prototype=y.prototype;function L(F,Y,he){this.props=F,this.context=Y,this.refs=S,this.updater=he||b}var C=L.prototype=new R;C.constructor=L,T(C,y.prototype),C.isPureReactComponent=!0;var O=Array.isArray;function U(){}var P={H:null,A:null,T:null,S:null},A=Object.prototype.hasOwnProperty;function N(F,Y,he){var Re=he.ref;return{$$typeof:o,type:F,key:Y,ref:Re!==void 0?Re:null,props:he}}function $(F,Y){return N(F.type,Y,F.props)}function H(F){return typeof F=="object"&&F!==null&&F.$$typeof===o}function Z(F){var Y={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(he){return Y[he]})}var j=/\/+/g;function re(F,Y){return typeof F=="object"&&F!==null&&F.key!=null?Z(""+F.key):Y.toString(36)}function J(F){switch(F.status){case"fulfilled":return F.value;case"rejected":throw F.reason;default:switch(typeof F.status=="string"?F.then(U,U):(F.status="pending",F.then(function(Y){F.status==="pending"&&(F.status="fulfilled",F.value=Y)},function(Y){F.status==="pending"&&(F.status="rejected",F.reason=Y)})),F.status){case"fulfilled":return F.value;case"rejected":throw F.reason}}throw F}function B(F,Y,he,Re,De){var ie=typeof F;(ie==="undefined"||ie==="boolean")&&(F=null);var ge=!1;if(F===null)ge=!0;else switch(ie){case"bigint":case"string":case"number":ge=!0;break;case"object":switch(F.$$typeof){case o:case e:ge=!0;break;case g:return ge=F._init,B(ge(F._payload),Y,he,Re,De)}}if(ge)return De=De(F),ge=Re===""?"."+re(F,0):Re,O(De)?(he="",ge!=null&&(he=ge.replace(j,"$&/")+"/"),B(De,Y,he,"",function(Qe){return Qe})):De!=null&&(H(De)&&(De=$(De,he+(De.key==null||F&&F.key===De.key?"":(""+De.key).replace(j,"$&/")+"/")+ge)),Y.push(De)),1;ge=0;var Te=Re===""?".":Re+":";if(O(F))for(var Fe=0;Fe<F.length;Fe++)Re=F[Fe],ie=Te+re(Re,Fe),ge+=B(Re,Y,he,ie,De);else if(Fe=x(F),typeof Fe=="function")for(F=Fe.call(F),Fe=0;!(Re=F.next()).done;)Re=Re.value,ie=Te+re(Re,Fe++),ge+=B(Re,Y,he,ie,De);else if(ie==="object"){if(typeof F.then=="function")return B(J(F),Y,he,Re,De);throw Y=String(F),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.")}return ge}function z(F,Y,he){if(F==null)return F;var Re=[],De=0;return B(F,Re,"","",function(ie){return Y.call(he,ie,De++)}),Re}function ce(F){if(F._status===-1){var Y=F._result;Y=Y(),Y.then(function(he){(F._status===0||F._status===-1)&&(F._status=1,F._result=he)},function(he){(F._status===0||F._status===-1)&&(F._status=2,F._result=he)}),F._status===-1&&(F._status=0,F._result=Y)}if(F._status===1)return F._result.default;throw F._result}var pe=typeof reportError=="function"?reportError:function(F){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Y=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof F=="object"&&F!==null&&typeof F.message=="string"?String(F.message):String(F),error:F});if(!window.dispatchEvent(Y))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",F);return}console.error(F)},Ee={map:z,forEach:function(F,Y,he){z(F,function(){Y.apply(this,arguments)},he)},count:function(F){var Y=0;return z(F,function(){Y++}),Y},toArray:function(F){return z(F,function(Y){return Y})||[]},only:function(F){if(!H(F))throw Error("React.Children.only expected to receive a single React element child.");return F}};return ft.Activity=v,ft.Children=Ee,ft.Component=y,ft.Fragment=n,ft.Profiler=r,ft.PureComponent=L,ft.StrictMode=a,ft.Suspense=p,ft.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,ft.__COMPILER_RUNTIME={__proto__:null,c:function(F){return P.H.useMemoCache(F)}},ft.cache=function(F){return function(){return F.apply(null,arguments)}},ft.cacheSignal=function(){return null},ft.cloneElement=function(F,Y,he){if(F==null)throw Error("The argument must be a React element, but you passed "+F+".");var Re=T({},F.props),De=F.key;if(Y!=null)for(ie in Y.key!==void 0&&(De=""+Y.key),Y)!A.call(Y,ie)||ie==="key"||ie==="__self"||ie==="__source"||ie==="ref"&&Y.ref===void 0||(Re[ie]=Y[ie]);var ie=arguments.length-2;if(ie===1)Re.children=he;else if(1<ie){for(var ge=Array(ie),Te=0;Te<ie;Te++)ge[Te]=arguments[Te+2];Re.children=ge}return N(F.type,De,Re)},ft.createContext=function(F){return F={$$typeof:u,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null},F.Provider=F,F.Consumer={$$typeof:c,_context:F},F},ft.createElement=function(F,Y,he){var Re,De={},ie=null;if(Y!=null)for(Re in Y.key!==void 0&&(ie=""+Y.key),Y)A.call(Y,Re)&&Re!=="key"&&Re!=="__self"&&Re!=="__source"&&(De[Re]=Y[Re]);var ge=arguments.length-2;if(ge===1)De.children=he;else if(1<ge){for(var Te=Array(ge),Fe=0;Fe<ge;Fe++)Te[Fe]=arguments[Fe+2];De.children=Te}if(F&&F.defaultProps)for(Re in ge=F.defaultProps,ge)De[Re]===void 0&&(De[Re]=ge[Re]);return N(F,ie,De)},ft.createRef=function(){return{current:null}},ft.forwardRef=function(F){return{$$typeof:h,render:F}},ft.isValidElement=H,ft.lazy=function(F){return{$$typeof:g,_payload:{_status:-1,_result:F},_init:ce}},ft.memo=function(F,Y){return{$$typeof:d,type:F,compare:Y===void 0?null:Y}},ft.startTransition=function(F){var Y=P.T,he={};P.T=he;try{var Re=F(),De=P.S;De!==null&&De(he,Re),typeof Re=="object"&&Re!==null&&typeof Re.then=="function"&&Re.then(U,pe)}catch(ie){pe(ie)}finally{Y!==null&&he.types!==null&&(Y.types=he.types),P.T=Y}},ft.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},ft.use=function(F){return P.H.use(F)},ft.useActionState=function(F,Y,he){return P.H.useActionState(F,Y,he)},ft.useCallback=function(F,Y){return P.H.useCallback(F,Y)},ft.useContext=function(F){return P.H.useContext(F)},ft.useDebugValue=function(){},ft.useDeferredValue=function(F,Y){return P.H.useDeferredValue(F,Y)},ft.useEffect=function(F,Y){return P.H.useEffect(F,Y)},ft.useEffectEvent=function(F){return P.H.useEffectEvent(F)},ft.useId=function(){return P.H.useId()},ft.useImperativeHandle=function(F,Y,he){return P.H.useImperativeHandle(F,Y,he)},ft.useInsertionEffect=function(F,Y){return P.H.useInsertionEffect(F,Y)},ft.useLayoutEffect=function(F,Y){return P.H.useLayoutEffect(F,Y)},ft.useMemo=function(F,Y){return P.H.useMemo(F,Y)},ft.useOptimistic=function(F,Y){return P.H.useOptimistic(F,Y)},ft.useReducer=function(F,Y,he){return P.H.useReducer(F,Y,he)},ft.useRef=function(F){return P.H.useRef(F)},ft.useState=function(F){return P.H.useState(F)},ft.useSyncExternalStore=function(F,Y,he){return P.H.useSyncExternalStore(F,Y,he)},ft.useTransition=function(){return P.H.useTransition()},ft.version="19.2.4",ft}var P_;function Lp(){return P_||(P_=1,Wh.exports=dM()),Wh.exports}var Xe=Lp(),qh={exports:{}},ul={},Yh={exports:{}},jh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var I_;function pM(){return I_||(I_=1,(function(o){function e(B,z){var ce=B.length;B.push(z);e:for(;0<ce;){var pe=ce-1>>>1,Ee=B[pe];if(0<r(Ee,z))B[pe]=z,B[ce]=Ee,ce=pe;else break e}}function n(B){return B.length===0?null:B[0]}function a(B){if(B.length===0)return null;var z=B[0],ce=B.pop();if(ce!==z){B[0]=ce;e:for(var pe=0,Ee=B.length,F=Ee>>>1;pe<F;){var Y=2*(pe+1)-1,he=B[Y],Re=Y+1,De=B[Re];if(0>r(he,ce))Re<Ee&&0>r(De,he)?(B[pe]=De,B[Re]=ce,pe=Re):(B[pe]=he,B[Y]=ce,pe=Y);else if(Re<Ee&&0>r(De,ce))B[pe]=De,B[Re]=ce,pe=Re;else break e}}return z}function r(B,z){var ce=B.sortIndex-z.sortIndex;return ce!==0?ce:B.id-z.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var u=Date,h=u.now();o.unstable_now=function(){return u.now()-h}}var p=[],d=[],g=1,v=null,_=3,x=!1,b=!1,T=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,R=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function C(B){for(var z=n(d);z!==null;){if(z.callback===null)a(d);else if(z.startTime<=B)a(d),z.sortIndex=z.expirationTime,e(p,z);else break;z=n(d)}}function O(B){if(T=!1,C(B),!b)if(n(p)!==null)b=!0,U||(U=!0,Z());else{var z=n(d);z!==null&&J(O,z.startTime-B)}}var U=!1,P=-1,A=5,N=-1;function $(){return S?!0:!(o.unstable_now()-N<A)}function H(){if(S=!1,U){var B=o.unstable_now();N=B;var z=!0;try{e:{b=!1,T&&(T=!1,R(P),P=-1),x=!0;var ce=_;try{t:{for(C(B),v=n(p);v!==null&&!(v.expirationTime>B&&$());){var pe=v.callback;if(typeof pe=="function"){v.callback=null,_=v.priorityLevel;var Ee=pe(v.expirationTime<=B);if(B=o.unstable_now(),typeof Ee=="function"){v.callback=Ee,C(B),z=!0;break t}v===n(p)&&a(p),C(B)}else a(p);v=n(p)}if(v!==null)z=!0;else{var F=n(d);F!==null&&J(O,F.startTime-B),z=!1}}break e}finally{v=null,_=ce,x=!1}z=void 0}}finally{z?Z():U=!1}}}var Z;if(typeof L=="function")Z=function(){L(H)};else if(typeof MessageChannel<"u"){var j=new MessageChannel,re=j.port2;j.port1.onmessage=H,Z=function(){re.postMessage(null)}}else Z=function(){y(H,0)};function J(B,z){P=y(function(){B(o.unstable_now())},z)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(B){B.callback=null},o.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<B?Math.floor(1e3/B):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(B){switch(_){case 1:case 2:case 3:var z=3;break;default:z=_}var ce=_;_=z;try{return B()}finally{_=ce}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(B,z){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var ce=_;_=B;try{return z()}finally{_=ce}},o.unstable_scheduleCallback=function(B,z,ce){var pe=o.unstable_now();switch(typeof ce=="object"&&ce!==null?(ce=ce.delay,ce=typeof ce=="number"&&0<ce?pe+ce:pe):ce=pe,B){case 1:var Ee=-1;break;case 2:Ee=250;break;case 5:Ee=1073741823;break;case 4:Ee=1e4;break;default:Ee=5e3}return Ee=ce+Ee,B={id:g++,callback:z,priorityLevel:B,startTime:ce,expirationTime:Ee,sortIndex:-1},ce>pe?(B.sortIndex=ce,e(d,B),n(p)===null&&B===n(d)&&(T?(R(P),P=-1):T=!0,J(O,ce-pe))):(B.sortIndex=Ee,e(p,B),b||x||(b=!0,U||(U=!0,Z()))),B},o.unstable_shouldYield=$,o.unstable_wrapCallback=function(B){var z=_;return function(){var ce=_;_=z;try{return B.apply(this,arguments)}finally{_=ce}}}})(jh)),jh}var B_;function mM(){return B_||(B_=1,Yh.exports=pM()),Yh.exports}var Kh={exports:{}},Bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F_;function gM(){if(F_)return Bn;F_=1;var o=Lp();function e(p){var d="https://react.dev/errors/"+p;if(1<arguments.length){d+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)d+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+d+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(e(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},r=Symbol.for("react.portal");function c(p,d,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:r,key:v==null?null:""+v,children:p,containerInfo:d,implementation:g}}var u=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(p,d){if(p==="font")return"";if(typeof d=="string")return d==="use-credentials"?d:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Bn.createPortal=function(p,d){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!d||d.nodeType!==1&&d.nodeType!==9&&d.nodeType!==11)throw Error(e(299));return c(p,d,null,g)},Bn.flushSync=function(p){var d=u.T,g=a.p;try{if(u.T=null,a.p=2,p)return p()}finally{u.T=d,a.p=g,a.d.f()}},Bn.preconnect=function(p,d){typeof p=="string"&&(d?(d=d.crossOrigin,d=typeof d=="string"?d==="use-credentials"?d:"":void 0):d=null,a.d.C(p,d))},Bn.prefetchDNS=function(p){typeof p=="string"&&a.d.D(p)},Bn.preinit=function(p,d){if(typeof p=="string"&&d&&typeof d.as=="string"){var g=d.as,v=h(g,d.crossOrigin),_=typeof d.integrity=="string"?d.integrity:void 0,x=typeof d.fetchPriority=="string"?d.fetchPriority:void 0;g==="style"?a.d.S(p,typeof d.precedence=="string"?d.precedence:void 0,{crossOrigin:v,integrity:_,fetchPriority:x}):g==="script"&&a.d.X(p,{crossOrigin:v,integrity:_,fetchPriority:x,nonce:typeof d.nonce=="string"?d.nonce:void 0})}},Bn.preinitModule=function(p,d){if(typeof p=="string")if(typeof d=="object"&&d!==null){if(d.as==null||d.as==="script"){var g=h(d.as,d.crossOrigin);a.d.M(p,{crossOrigin:g,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0})}}else d==null&&a.d.M(p)},Bn.preload=function(p,d){if(typeof p=="string"&&typeof d=="object"&&d!==null&&typeof d.as=="string"){var g=d.as,v=h(g,d.crossOrigin);a.d.L(p,g,{crossOrigin:v,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0,type:typeof d.type=="string"?d.type:void 0,fetchPriority:typeof d.fetchPriority=="string"?d.fetchPriority:void 0,referrerPolicy:typeof d.referrerPolicy=="string"?d.referrerPolicy:void 0,imageSrcSet:typeof d.imageSrcSet=="string"?d.imageSrcSet:void 0,imageSizes:typeof d.imageSizes=="string"?d.imageSizes:void 0,media:typeof d.media=="string"?d.media:void 0})}},Bn.preloadModule=function(p,d){if(typeof p=="string")if(d){var g=h(d.as,d.crossOrigin);a.d.m(p,{as:typeof d.as=="string"&&d.as!=="script"?d.as:void 0,crossOrigin:g,integrity:typeof d.integrity=="string"?d.integrity:void 0})}else a.d.m(p)},Bn.requestFormReset=function(p){a.d.r(p)},Bn.unstable_batchedUpdates=function(p,d){return p(d)},Bn.useFormState=function(p,d,g){return u.H.useFormState(p,d,g)},Bn.useFormStatus=function(){return u.H.useHostTransitionStatus()},Bn.version="19.2.4",Bn}var z_;function _M(){if(z_)return Kh.exports;z_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Kh.exports=gM(),Kh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var H_;function vM(){if(H_)return ul;H_=1;var o=mM(),e=Lp(),n=_M();function a(t){var i="https://react.dev/errors/"+t;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function r(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var i=t,s=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(s=i.return),t=i.return;while(t)}return i.tag===3?s:null}function u(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function h(t){if(t.tag===31){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(a(188))}function d(t){var i=t.alternate;if(!i){if(i=c(t),i===null)throw Error(a(188));return i!==t?null:t}for(var s=t,l=i;;){var f=s.return;if(f===null)break;var m=f.alternate;if(m===null){if(l=f.return,l!==null){s=l;continue}break}if(f.child===m.child){for(m=f.child;m;){if(m===s)return p(f),t;if(m===l)return p(f),i;m=m.sibling}throw Error(a(188))}if(s.return!==l.return)s=f,l=m;else{for(var M=!1,w=f.child;w;){if(w===s){M=!0,s=f,l=m;break}if(w===l){M=!0,l=f,s=m;break}w=w.sibling}if(!M){for(w=m.child;w;){if(w===s){M=!0,s=m,l=f;break}if(w===l){M=!0,l=m,s=f;break}w=w.sibling}if(!M)throw Error(a(189))}}if(s.alternate!==l)throw Error(a(190))}if(s.tag!==3)throw Error(a(188));return s.stateNode.current===s?t:i}function g(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t;for(t=t.child;t!==null;){if(i=g(t),i!==null)return i;t=t.sibling}return null}var v=Object.assign,_=Symbol.for("react.element"),x=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),y=Symbol.for("react.profiler"),R=Symbol.for("react.consumer"),L=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),O=Symbol.for("react.suspense"),U=Symbol.for("react.suspense_list"),P=Symbol.for("react.memo"),A=Symbol.for("react.lazy"),N=Symbol.for("react.activity"),$=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function Z(t){return t===null||typeof t!="object"?null:(t=H&&t[H]||t["@@iterator"],typeof t=="function"?t:null)}var j=Symbol.for("react.client.reference");function re(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===j?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case T:return"Fragment";case y:return"Profiler";case S:return"StrictMode";case O:return"Suspense";case U:return"SuspenseList";case N:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case b:return"Portal";case L:return t.displayName||"Context";case R:return(t._context.displayName||"Context")+".Consumer";case C:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case P:return i=t.displayName||null,i!==null?i:re(t.type)||"Memo";case A:i=t._payload,t=t._init;try{return re(t(i))}catch{}}return null}var J=Array.isArray,B=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ce={pending:!1,data:null,method:null,action:null},pe=[],Ee=-1;function F(t){return{current:t}}function Y(t){0>Ee||(t.current=pe[Ee],pe[Ee]=null,Ee--)}function he(t,i){Ee++,pe[Ee]=t.current,t.current=i}var Re=F(null),De=F(null),ie=F(null),ge=F(null);function Te(t,i){switch(he(ie,i),he(De,t),he(Re,null),i.nodeType){case 9:case 11:t=(t=i.documentElement)&&(t=t.namespaceURI)?t_(t):0;break;default:if(t=i.tagName,i=i.namespaceURI)i=t_(i),t=n_(i,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Y(Re),he(Re,t)}function Fe(){Y(Re),Y(De),Y(ie)}function Qe(t){t.memoizedState!==null&&he(ge,t);var i=Re.current,s=n_(i,t.type);i!==s&&(he(De,t),he(Re,s))}function Je(t){De.current===t&&(Y(Re),Y(De)),ge.current===t&&(Y(ge),sl._currentValue=ce)}var en,Mt;function dt(t){if(en===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);en=i&&i[1]||"",Mt=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+en+t+Mt}var vt=!1;function st(t,i){if(!t||vt)return"";vt=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var Se=function(){throw Error()};if(Object.defineProperty(Se.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Se,[])}catch(ue){var se=ue}Reflect.construct(t,[],Se)}else{try{Se.call()}catch(ue){se=ue}t.call(Se.prototype)}}else{try{throw Error()}catch(ue){se=ue}(Se=t())&&typeof Se.catch=="function"&&Se.catch(function(){})}}catch(ue){if(ue&&se&&typeof ue.stack=="string")return[ue.stack,se.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var m=l.DetermineComponentFrameRoot(),M=m[0],w=m[1];if(M&&w){var G=M.split(`
`),ne=w.split(`
`);for(f=l=0;l<G.length&&!G[l].includes("DetermineComponentFrameRoot");)l++;for(;f<ne.length&&!ne[f].includes("DetermineComponentFrameRoot");)f++;if(l===G.length||f===ne.length)for(l=G.length-1,f=ne.length-1;1<=l&&0<=f&&G[l]!==ne[f];)f--;for(;1<=l&&0<=f;l--,f--)if(G[l]!==ne[f]){if(l!==1||f!==1)do if(l--,f--,0>f||G[l]!==ne[f]){var me=`
`+G[l].replace(" at new "," at ");return t.displayName&&me.includes("<anonymous>")&&(me=me.replace("<anonymous>",t.displayName)),me}while(1<=l&&0<=f);break}}}finally{vt=!1,Error.prepareStackTrace=s}return(s=t?t.displayName||t.name:"")?dt(s):""}function zt(t,i){switch(t.tag){case 26:case 27:case 5:return dt(t.type);case 16:return dt("Lazy");case 13:return t.child!==i&&i!==null?dt("Suspense Fallback"):dt("Suspense");case 19:return dt("SuspenseList");case 0:case 15:return st(t.type,!1);case 11:return st(t.type.render,!1);case 1:return st(t.type,!0);case 31:return dt("Activity");default:return""}}function V(t){try{var i="",s=null;do i+=zt(t,s),s=t,t=t.return;while(t);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Zt=Object.prototype.hasOwnProperty,St=o.unstable_scheduleCallback,Ut=o.unstable_cancelCallback,We=o.unstable_shouldYield,I=o.unstable_requestPaint,E=o.unstable_now,q=o.unstable_getCurrentPriorityLevel,_e=o.unstable_ImmediatePriority,ve=o.unstable_UserBlockingPriority,fe=o.unstable_NormalPriority,He=o.unstable_LowPriority,Ce=o.unstable_IdlePriority,Ye=o.log,tt=o.unstable_setDisableYieldValue,Ae=null,be=null;function Le(t){if(typeof Ye=="function"&&tt(t),be&&typeof be.setStrictMode=="function")try{be.setStrictMode(Ae,t)}catch{}}var Ue=Math.clz32?Math.clz32:X,Be=Math.log,ct=Math.LN2;function X(t){return t>>>=0,t===0?32:31-(Be(t)/ct|0)|0}var de=256,Me=262144,we=4194304;function xe(t){var i=t&42;if(i!==0)return i;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function oe(t,i,s){var l=t.pendingLanes;if(l===0)return 0;var f=0,m=t.suspendedLanes,M=t.pingedLanes;t=t.warmLanes;var w=l&134217727;return w!==0?(l=w&~m,l!==0?f=xe(l):(M&=w,M!==0?f=xe(M):s||(s=w&~t,s!==0&&(f=xe(s))))):(w=l&~m,w!==0?f=xe(w):M!==0?f=xe(M):s||(s=l&~t,s!==0&&(f=xe(s)))),f===0?0:i!==0&&i!==f&&(i&m)===0&&(m=f&-f,s=i&-i,m>=s||m===32&&(s&4194048)!==0)?i:f}function Pe(t,i){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&i)===0}function Ke(t,i){switch(t){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rt(){var t=we;return we<<=1,(we&62914560)===0&&(we=4194304),t}function bt(t){for(var i=[],s=0;31>s;s++)i.push(t);return i}function wn(t,i){t.pendingLanes|=i,i!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function In(t,i,s,l,f,m){var M=t.pendingLanes;t.pendingLanes=s,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=s,t.entangledLanes&=s,t.errorRecoveryDisabledLanes&=s,t.shellSuspendCounter=0;var w=t.entanglements,G=t.expirationTimes,ne=t.hiddenUpdates;for(s=M&~s;0<s;){var me=31-Ue(s),Se=1<<me;w[me]=0,G[me]=-1;var se=ne[me];if(se!==null)for(ne[me]=null,me=0;me<se.length;me++){var ue=se[me];ue!==null&&(ue.lane&=-536870913)}s&=~Se}l!==0&&Ki(t,l,0),m!==0&&f===0&&t.tag!==0&&(t.suspendedLanes|=m&~(M&~i))}function Ki(t,i,s){t.pendingLanes|=i,t.suspendedLanes&=~i;var l=31-Ue(i);t.entangledLanes|=i,t.entanglements[l]=t.entanglements[l]|1073741824|s&261930}function Za(t,i){var s=t.entangledLanes|=i;for(t=t.entanglements;s;){var l=31-Ue(s),f=1<<l;f&i|t[l]&i&&(t[l]|=i),s&=~f}}function lr(t,i){var s=i&-i;return s=(s&42)!==0?1:Ui(s),(s&(t.suspendedLanes|i))!==0?0:s}function Ui(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Cn(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Kn(){var t=z.p;return t!==0?t:(t=window.event,t===void 0?32:T_(t.type))}function Zi(t,i){var s=z.p;try{return z.p=t,i()}finally{z.p=s}}var Oi=Math.random().toString(36).slice(2),hn="__reactFiber$"+Oi,yn="__reactProps$"+Oi,ga="__reactContainer$"+Oi,Qa="__reactEvents$"+Oi,Ol="__reactListeners$"+Oi,Pl="__reactHandles$"+Oi,Il="__reactResources$"+Oi,Ns="__reactMarker$"+Oi;function So(t){delete t[hn],delete t[yn],delete t[Qa],delete t[Ol],delete t[Pl]}function Ja(t){var i=t[hn];if(i)return i;for(var s=t.parentNode;s;){if(i=s[ga]||s[hn]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(t=c_(t);t!==null;){if(s=t[hn])return s;t=c_(t)}return i}t=s,s=t.parentNode}return null}function $a(t){if(t=t[hn]||t[ga]){var i=t.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return t}return null}function Us(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t.stateNode;throw Error(a(33))}function D(t){var i=t[Il];return i||(i=t[Il]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function W(t){t[Ns]=!0}var le=new Set,ae={};function ee(t,i){Ne(t,i),Ne(t+"Capture",i)}function Ne(t,i){for(ae[t]=i,t=0;t<i.length;t++)le.add(i[t])}var ze=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Oe={},qe={};function Ze(t){return Zt.call(qe,t)?!0:Zt.call(Oe,t)?!1:ze.test(t)?qe[t]=!0:(Oe[t]=!0,!1)}function at(t,i,s){if(Ze(i))if(s===null)t.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":t.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(i);return}}t.setAttribute(i,""+s)}}function ut(t,i,s){if(s===null)t.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttribute(i,""+s)}}function Ge(t,i,s,l){if(l===null)t.removeAttribute(s);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(s);return}t.setAttributeNS(i,s,""+l)}}function mt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function tn(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function nn(t,i,s){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,i);if(!t.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var f=l.get,m=l.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return f.call(this)},set:function(M){s=""+M,m.call(this,M)}}),Object.defineProperty(t,i,{enumerable:l.enumerable}),{getValue:function(){return s},setValue:function(M){s=""+M},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function Ot(t){if(!t._valueTracker){var i=tn(t)?"checked":"value";t._valueTracker=nn(t,i,""+t[i])}}function Sn(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var s=i.getValue(),l="";return t&&(l=tn(t)?t.checked?"true":"false":t.value),t=l,t!==s?(i.setValue(t),!0):!1}function ke(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Hn=/[\n"\\]/g;function ot(t){return t.replace(Hn,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Gn(t,i,s,l,f,m,M,w){t.name="",M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?t.type=M:t.removeAttribute("type"),i!=null?M==="number"?(i===0&&t.value===""||t.value!=i)&&(t.value=""+mt(i)):t.value!==""+mt(i)&&(t.value=""+mt(i)):M!=="submit"&&M!=="reset"||t.removeAttribute("value"),i!=null?Pi(t,M,mt(i)):s!=null?Pi(t,M,mt(s)):l!=null&&t.removeAttribute("value"),f==null&&m!=null&&(t.defaultChecked=!!m),f!=null&&(t.checked=f&&typeof f!="function"&&typeof f!="symbol"),w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?t.name=""+mt(w):t.removeAttribute("name")}function si(t,i,s,l,f,m,M,w){if(m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.type=m),i!=null||s!=null){if(!(m!=="submit"&&m!=="reset"||i!=null)){Ot(t);return}s=s!=null?""+mt(s):"",i=i!=null?""+mt(i):s,w||i===t.value||(t.value=i),t.defaultValue=i}l=l??f,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=w?t.checked:!!l,t.defaultChecked=!!l,M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"&&(t.name=M),Ot(t)}function Pi(t,i,s){i==="number"&&ke(t.ownerDocument)===t||t.defaultValue===""+s||(t.defaultValue=""+s)}function ri(t,i,s,l){if(t=t.options,i){i={};for(var f=0;f<s.length;f++)i["$"+s[f]]=!0;for(s=0;s<t.length;s++)f=i.hasOwnProperty("$"+t[s].value),t[s].selected!==f&&(t[s].selected=f),f&&l&&(t[s].defaultSelected=!0)}else{for(s=""+mt(s),i=null,f=0;f<t.length;f++){if(t[f].value===s){t[f].selected=!0,l&&(t[f].defaultSelected=!0);return}i!==null||t[f].disabled||(i=t[f])}i!==null&&(i.selected=!0)}}function Ft(t,i,s){if(i!=null&&(i=""+mt(i),i!==t.value&&(t.value=i),s==null)){t.defaultValue!==i&&(t.defaultValue=i);return}t.defaultValue=s!=null?""+mt(s):""}function dn(t,i,s,l){if(i==null){if(l!=null){if(s!=null)throw Error(a(92));if(J(l)){if(1<l.length)throw Error(a(93));l=l[0]}s=l}s==null&&(s=""),i=s}s=mt(i),t.defaultValue=s,l=t.textContent,l===s&&l!==""&&l!==null&&(t.value=l),Ot(t)}function Vn(t,i){if(i){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=i;return}}t.textContent=i}var pn=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ii(t,i,s){var l=i.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?l?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="":l?t.setProperty(i,s):typeof s!="number"||s===0||pn.has(i)?i==="float"?t.cssFloat=s:t[i]=(""+s).trim():t[i]=s+"px"}function _a(t,i,s){if(i!=null&&typeof i!="object")throw Error(a(62));if(t=t.style,s!=null){for(var l in s)!s.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="");for(var f in i)l=i[f],i.hasOwnProperty(f)&&s[f]!==l&&Ii(t,f,l)}else for(var m in i)i.hasOwnProperty(m)&&Ii(t,m,i[m])}function cr(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var oy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ly=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Bl(t){return ly.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function va(){}var Hu=null;function Gu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ur=null,fr=null;function em(t){var i=$a(t);if(i&&(t=i.stateNode)){var s=t[yn]||null;e:switch(t=i.stateNode,i.type){case"input":if(Gn(t,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),i=s.name,s.type==="radio"&&i!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+ot(""+i)+'"][type="radio"]'),i=0;i<s.length;i++){var l=s[i];if(l!==t&&l.form===t.form){var f=l[yn]||null;if(!f)throw Error(a(90));Gn(l,f.value,f.defaultValue,f.defaultValue,f.checked,f.defaultChecked,f.type,f.name)}}for(i=0;i<s.length;i++)l=s[i],l.form===t.form&&Sn(l)}break e;case"textarea":Ft(t,s.value,s.defaultValue);break e;case"select":i=s.value,i!=null&&ri(t,!!s.multiple,i,!1)}}}var Vu=!1;function tm(t,i,s){if(Vu)return t(i,s);Vu=!0;try{var l=t(i);return l}finally{if(Vu=!1,(ur!==null||fr!==null)&&(Ec(),ur&&(i=ur,t=fr,fr=ur=null,em(i),t)))for(i=0;i<t.length;i++)em(t[i])}}function Mo(t,i){var s=t.stateNode;if(s===null)return null;var l=s[yn]||null;if(l===null)return null;s=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(a(231,i,typeof s));return s}var xa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ku=!1;if(xa)try{var bo={};Object.defineProperty(bo,"passive",{get:function(){ku=!0}}),window.addEventListener("test",bo,bo),window.removeEventListener("test",bo,bo)}catch{ku=!1}var es=null,Xu=null,Fl=null;function nm(){if(Fl)return Fl;var t,i=Xu,s=i.length,l,f="value"in es?es.value:es.textContent,m=f.length;for(t=0;t<s&&i[t]===f[t];t++);var M=s-t;for(l=1;l<=M&&i[s-l]===f[m-l];l++);return Fl=f.slice(t,1<l?1-l:void 0)}function zl(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function Hl(){return!0}function im(){return!1}function Zn(t){function i(s,l,f,m,M){this._reactName=s,this._targetInst=f,this.type=l,this.nativeEvent=m,this.target=M,this.currentTarget=null;for(var w in t)t.hasOwnProperty(w)&&(s=t[w],this[w]=s?s(m):m[w]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?Hl:im,this.isPropagationStopped=im,this}return v(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),i}var Os={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=Zn(Os),Eo=v({},Os,{view:0,detail:0}),cy=Zn(Eo),Wu,qu,To,Vl=v({},Eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ju,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==To&&(To&&t.type==="mousemove"?(Wu=t.screenX-To.screenX,qu=t.screenY-To.screenY):qu=Wu=0,To=t),Wu)},movementY:function(t){return"movementY"in t?t.movementY:qu}}),am=Zn(Vl),uy=v({},Vl,{dataTransfer:0}),fy=Zn(uy),hy=v({},Eo,{relatedTarget:0}),Yu=Zn(hy),dy=v({},Os,{animationName:0,elapsedTime:0,pseudoElement:0}),py=Zn(dy),my=v({},Os,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),gy=Zn(my),_y=v({},Os,{data:0}),sm=Zn(_y),vy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},yy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Sy(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=yy[t])?!!i[t]:!1}function ju(){return Sy}var My=v({},Eo,{key:function(t){if(t.key){var i=vy[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=zl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?xy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ju,charCode:function(t){return t.type==="keypress"?zl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?zl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),by=Zn(My),Ey=v({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rm=Zn(Ey),Ty=v({},Eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ju}),Ay=Zn(Ty),Ry=v({},Os,{propertyName:0,elapsedTime:0,pseudoElement:0}),wy=Zn(Ry),Cy=v({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Dy=Zn(Cy),Ly=v({},Os,{newState:0,oldState:0}),Ny=Zn(Ly),Uy=[9,13,27,32],Ku=xa&&"CompositionEvent"in window,Ao=null;xa&&"documentMode"in document&&(Ao=document.documentMode);var Oy=xa&&"TextEvent"in window&&!Ao,om=xa&&(!Ku||Ao&&8<Ao&&11>=Ao),lm=" ",cm=!1;function um(t,i){switch(t){case"keyup":return Uy.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function fm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var hr=!1;function Py(t,i){switch(t){case"compositionend":return fm(i);case"keypress":return i.which!==32?null:(cm=!0,lm);case"textInput":return t=i.data,t===lm&&cm?null:t;default:return null}}function Iy(t,i){if(hr)return t==="compositionend"||!Ku&&um(t,i)?(t=nm(),Fl=Xu=es=null,hr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return om&&i.locale!=="ko"?null:i.data;default:return null}}var By={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hm(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!By[t.type]:i==="textarea"}function dm(t,i,s,l){ur?fr?fr.push(l):fr=[l]:ur=l,i=Lc(i,"onChange"),0<i.length&&(s=new Gl("onChange","change",null,s,l),t.push({event:s,listeners:i}))}var Ro=null,wo=null;function Fy(t){K0(t,0)}function kl(t){var i=Us(t);if(Sn(i))return t}function pm(t,i){if(t==="change")return i}var mm=!1;if(xa){var Zu;if(xa){var Qu="oninput"in document;if(!Qu){var gm=document.createElement("div");gm.setAttribute("oninput","return;"),Qu=typeof gm.oninput=="function"}Zu=Qu}else Zu=!1;mm=Zu&&(!document.documentMode||9<document.documentMode)}function _m(){Ro&&(Ro.detachEvent("onpropertychange",vm),wo=Ro=null)}function vm(t){if(t.propertyName==="value"&&kl(wo)){var i=[];dm(i,wo,t,Gu(t)),tm(Fy,i)}}function zy(t,i,s){t==="focusin"?(_m(),Ro=i,wo=s,Ro.attachEvent("onpropertychange",vm)):t==="focusout"&&_m()}function Hy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return kl(wo)}function Gy(t,i){if(t==="click")return kl(i)}function Vy(t,i){if(t==="input"||t==="change")return kl(i)}function ky(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var oi=typeof Object.is=="function"?Object.is:ky;function Co(t,i){if(oi(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var s=Object.keys(t),l=Object.keys(i);if(s.length!==l.length)return!1;for(l=0;l<s.length;l++){var f=s[l];if(!Zt.call(i,f)||!oi(t[f],i[f]))return!1}return!0}function xm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ym(t,i){var s=xm(t);t=0;for(var l;s;){if(s.nodeType===3){if(l=t+s.textContent.length,t<=i&&l>=i)return{node:s,offset:i-t};t=l}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=xm(s)}}function Sm(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?Sm(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Mm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var i=ke(t.document);i instanceof t.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)t=i.contentWindow;else break;i=ke(t.document)}return i}function Ju(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}var Xy=xa&&"documentMode"in document&&11>=document.documentMode,dr=null,$u=null,Do=null,ef=!1;function bm(t,i,s){var l=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;ef||dr==null||dr!==ke(l)||(l=dr,"selectionStart"in l&&Ju(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Do&&Co(Do,l)||(Do=l,l=Lc($u,"onSelect"),0<l.length&&(i=new Gl("onSelect","select",null,i,s),t.push({event:i,listeners:l}),i.target=dr)))}function Ps(t,i){var s={};return s[t.toLowerCase()]=i.toLowerCase(),s["Webkit"+t]="webkit"+i,s["Moz"+t]="moz"+i,s}var pr={animationend:Ps("Animation","AnimationEnd"),animationiteration:Ps("Animation","AnimationIteration"),animationstart:Ps("Animation","AnimationStart"),transitionrun:Ps("Transition","TransitionRun"),transitionstart:Ps("Transition","TransitionStart"),transitioncancel:Ps("Transition","TransitionCancel"),transitionend:Ps("Transition","TransitionEnd")},tf={},Em={};xa&&(Em=document.createElement("div").style,"AnimationEvent"in window||(delete pr.animationend.animation,delete pr.animationiteration.animation,delete pr.animationstart.animation),"TransitionEvent"in window||delete pr.transitionend.transition);function Is(t){if(tf[t])return tf[t];if(!pr[t])return t;var i=pr[t],s;for(s in i)if(i.hasOwnProperty(s)&&s in Em)return tf[t]=i[s];return t}var Tm=Is("animationend"),Am=Is("animationiteration"),Rm=Is("animationstart"),Wy=Is("transitionrun"),qy=Is("transitionstart"),Yy=Is("transitioncancel"),wm=Is("transitionend"),Cm=new Map,nf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");nf.push("scrollEnd");function Bi(t,i){Cm.set(t,i),ee(i,[t])}var Xl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},xi=[],mr=0,af=0;function Wl(){for(var t=mr,i=af=mr=0;i<t;){var s=xi[i];xi[i++]=null;var l=xi[i];xi[i++]=null;var f=xi[i];xi[i++]=null;var m=xi[i];if(xi[i++]=null,l!==null&&f!==null){var M=l.pending;M===null?f.next=f:(f.next=M.next,M.next=f),l.pending=f}m!==0&&Dm(s,f,m)}}function ql(t,i,s,l){xi[mr++]=t,xi[mr++]=i,xi[mr++]=s,xi[mr++]=l,af|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function sf(t,i,s,l){return ql(t,i,s,l),Yl(t)}function Bs(t,i){return ql(t,null,null,i),Yl(t)}function Dm(t,i,s){t.lanes|=s;var l=t.alternate;l!==null&&(l.lanes|=s);for(var f=!1,m=t.return;m!==null;)m.childLanes|=s,l=m.alternate,l!==null&&(l.childLanes|=s),m.tag===22&&(t=m.stateNode,t===null||t._visibility&1||(f=!0)),t=m,m=m.return;return t.tag===3?(m=t.stateNode,f&&i!==null&&(f=31-Ue(s),t=m.hiddenUpdates,l=t[f],l===null?t[f]=[i]:l.push(i),i.lane=s|536870912),m):null}function Yl(t){if(50<Jo)throw Jo=0,ph=null,Error(a(185));for(var i=t.return;i!==null;)t=i,i=t.return;return t.tag===3?t.stateNode:null}var gr={};function jy(t,i,s,l){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function li(t,i,s,l){return new jy(t,i,s,l)}function rf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ya(t,i){var s=t.alternate;return s===null?(s=li(t.tag,i,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=i,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&65011712,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,i=t.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s.refCleanup=t.refCleanup,s}function Lm(t,i){t.flags&=65011714;var s=t.alternate;return s===null?(t.childLanes=0,t.lanes=i,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=s.childLanes,t.lanes=s.lanes,t.child=s.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=s.memoizedProps,t.memoizedState=s.memoizedState,t.updateQueue=s.updateQueue,t.type=s.type,i=s.dependencies,t.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),t}function jl(t,i,s,l,f,m){var M=0;if(l=t,typeof t=="function")rf(t)&&(M=1);else if(typeof t=="string")M=$S(t,s,Re.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case N:return t=li(31,s,i,f),t.elementType=N,t.lanes=m,t;case T:return Fs(s.children,f,m,i);case S:M=8,f|=24;break;case y:return t=li(12,s,i,f|2),t.elementType=y,t.lanes=m,t;case O:return t=li(13,s,i,f),t.elementType=O,t.lanes=m,t;case U:return t=li(19,s,i,f),t.elementType=U,t.lanes=m,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case L:M=10;break e;case R:M=9;break e;case C:M=11;break e;case P:M=14;break e;case A:M=16,l=null;break e}M=29,s=Error(a(130,t===null?"null":typeof t,"")),l=null}return i=li(M,s,i,f),i.elementType=t,i.type=l,i.lanes=m,i}function Fs(t,i,s,l){return t=li(7,t,l,i),t.lanes=s,t}function of(t,i,s){return t=li(6,t,null,i),t.lanes=s,t}function Nm(t){var i=li(18,null,null,0);return i.stateNode=t,i}function lf(t,i,s){return i=li(4,t.children!==null?t.children:[],t.key,i),i.lanes=s,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}var Um=new WeakMap;function yi(t,i){if(typeof t=="object"&&t!==null){var s=Um.get(t);return s!==void 0?s:(i={value:t,source:i,stack:V(i)},Um.set(t,i),i)}return{value:t,source:i,stack:V(i)}}var _r=[],vr=0,Kl=null,Lo=0,Si=[],Mi=0,ts=null,Qi=1,Ji="";function Sa(t,i){_r[vr++]=Lo,_r[vr++]=Kl,Kl=t,Lo=i}function Om(t,i,s){Si[Mi++]=Qi,Si[Mi++]=Ji,Si[Mi++]=ts,ts=t;var l=Qi;t=Ji;var f=32-Ue(l)-1;l&=~(1<<f),s+=1;var m=32-Ue(i)+f;if(30<m){var M=f-f%5;m=(l&(1<<M)-1).toString(32),l>>=M,f-=M,Qi=1<<32-Ue(i)+f|s<<f|l,Ji=m+t}else Qi=1<<m|s<<f|l,Ji=t}function cf(t){t.return!==null&&(Sa(t,1),Om(t,1,0))}function uf(t){for(;t===Kl;)Kl=_r[--vr],_r[vr]=null,Lo=_r[--vr],_r[vr]=null;for(;t===ts;)ts=Si[--Mi],Si[Mi]=null,Ji=Si[--Mi],Si[Mi]=null,Qi=Si[--Mi],Si[Mi]=null}function Pm(t,i){Si[Mi++]=Qi,Si[Mi++]=Ji,Si[Mi++]=ts,Qi=i.id,Ji=i.overflow,ts=t}var Nn=null,Qt=null,Dt=!1,ns=null,bi=!1,ff=Error(a(519));function is(t){var i=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw No(yi(i,t)),ff}function Im(t){var i=t.stateNode,s=t.type,l=t.memoizedProps;switch(i[hn]=t,i[yn]=l,s){case"dialog":At("cancel",i),At("close",i);break;case"iframe":case"object":case"embed":At("load",i);break;case"video":case"audio":for(s=0;s<el.length;s++)At(el[s],i);break;case"source":At("error",i);break;case"img":case"image":case"link":At("error",i),At("load",i);break;case"details":At("toggle",i);break;case"input":At("invalid",i),si(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":At("invalid",i);break;case"textarea":At("invalid",i),dn(i,l.value,l.defaultValue,l.children)}s=l.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||i.textContent===""+s||l.suppressHydrationWarning===!0||$0(i.textContent,s)?(l.popover!=null&&(At("beforetoggle",i),At("toggle",i)),l.onScroll!=null&&At("scroll",i),l.onScrollEnd!=null&&At("scrollend",i),l.onClick!=null&&(i.onclick=va),i=!0):i=!1,i||is(t,!0)}function Bm(t){for(Nn=t.return;Nn;)switch(Nn.tag){case 5:case 31:case 13:bi=!1;return;case 27:case 3:bi=!0;return;default:Nn=Nn.return}}function xr(t){if(t!==Nn)return!1;if(!Dt)return Bm(t),Dt=!0,!1;var i=t.tag,s;if((s=i!==3&&i!==27)&&((s=i===5)&&(s=t.type,s=!(s!=="form"&&s!=="button")||Ch(t.type,t.memoizedProps)),s=!s),s&&Qt&&is(t),Bm(t),i===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));Qt=l_(t)}else if(i===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));Qt=l_(t)}else i===27?(i=Qt,_s(t.type)?(t=Oh,Oh=null,Qt=t):Qt=i):Qt=Nn?Ti(t.stateNode.nextSibling):null;return!0}function zs(){Qt=Nn=null,Dt=!1}function hf(){var t=ns;return t!==null&&(ei===null?ei=t:ei.push.apply(ei,t),ns=null),t}function No(t){ns===null?ns=[t]:ns.push(t)}var df=F(null),Hs=null,Ma=null;function as(t,i,s){he(df,i._currentValue),i._currentValue=s}function ba(t){t._currentValue=df.current,Y(df)}function pf(t,i,s){for(;t!==null;){var l=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),t===s)break;t=t.return}}function mf(t,i,s,l){var f=t.child;for(f!==null&&(f.return=t);f!==null;){var m=f.dependencies;if(m!==null){var M=f.child;m=m.firstContext;e:for(;m!==null;){var w=m;m=f;for(var G=0;G<i.length;G++)if(w.context===i[G]){m.lanes|=s,w=m.alternate,w!==null&&(w.lanes|=s),pf(m.return,s,t),l||(M=null);break e}m=w.next}}else if(f.tag===18){if(M=f.return,M===null)throw Error(a(341));M.lanes|=s,m=M.alternate,m!==null&&(m.lanes|=s),pf(M,s,t),M=null}else M=f.child;if(M!==null)M.return=f;else for(M=f;M!==null;){if(M===t){M=null;break}if(f=M.sibling,f!==null){f.return=M.return,M=f;break}M=M.return}f=M}}function yr(t,i,s,l){t=null;for(var f=i,m=!1;f!==null;){if(!m){if((f.flags&524288)!==0)m=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var M=f.alternate;if(M===null)throw Error(a(387));if(M=M.memoizedProps,M!==null){var w=f.type;oi(f.pendingProps.value,M.value)||(t!==null?t.push(w):t=[w])}}else if(f===ge.current){if(M=f.alternate,M===null)throw Error(a(387));M.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(t!==null?t.push(sl):t=[sl])}f=f.return}t!==null&&mf(i,t,s,l),i.flags|=262144}function Zl(t){for(t=t.firstContext;t!==null;){if(!oi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Gs(t){Hs=t,Ma=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Un(t){return Fm(Hs,t)}function Ql(t,i){return Hs===null&&Gs(t),Fm(t,i)}function Fm(t,i){var s=i._currentValue;if(i={context:i,memoizedValue:s,next:null},Ma===null){if(t===null)throw Error(a(308));Ma=i,t.dependencies={lanes:0,firstContext:i},t.flags|=524288}else Ma=Ma.next=i;return s}var Ky=typeof AbortController<"u"?AbortController:function(){var t=[],i=this.signal={aborted:!1,addEventListener:function(s,l){t.push(l)}};this.abort=function(){i.aborted=!0,t.forEach(function(s){return s()})}},Zy=o.unstable_scheduleCallback,Qy=o.unstable_NormalPriority,mn={$$typeof:L,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function gf(){return{controller:new Ky,data:new Map,refCount:0}}function Uo(t){t.refCount--,t.refCount===0&&Zy(Qy,function(){t.controller.abort()})}var Oo=null,_f=0,Sr=0,Mr=null;function Jy(t,i){if(Oo===null){var s=Oo=[];_f=0,Sr=yh(),Mr={status:"pending",value:void 0,then:function(l){s.push(l)}}}return _f++,i.then(zm,zm),i}function zm(){if(--_f===0&&Oo!==null){Mr!==null&&(Mr.status="fulfilled");var t=Oo;Oo=null,Sr=0,Mr=null;for(var i=0;i<t.length;i++)(0,t[i])()}}function $y(t,i){var s=[],l={status:"pending",value:null,reason:null,then:function(f){s.push(f)}};return t.then(function(){l.status="fulfilled",l.value=i;for(var f=0;f<s.length;f++)(0,s[f])(i)},function(f){for(l.status="rejected",l.reason=f,f=0;f<s.length;f++)(0,s[f])(void 0)}),l}var Hm=B.S;B.S=function(t,i){b0=E(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&Jy(t,i),Hm!==null&&Hm(t,i)};var Vs=F(null);function vf(){var t=Vs.current;return t!==null?t:Kt.pooledCache}function Jl(t,i){i===null?he(Vs,Vs.current):he(Vs,i.pool)}function Gm(){var t=vf();return t===null?null:{parent:mn._currentValue,pool:t}}var br=Error(a(460)),xf=Error(a(474)),$l=Error(a(542)),ec={then:function(){}};function Vm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function km(t,i,s){switch(s=t[s],s===void 0?t.push(i):s!==i&&(i.then(va,va),i=s),i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,Wm(t),t;default:if(typeof i.status=="string")i.then(va,va);else{if(t=Kt,t!==null&&100<t.shellSuspendCounter)throw Error(a(482));t=i,t.status="pending",t.then(function(l){if(i.status==="pending"){var f=i;f.status="fulfilled",f.value=l}},function(l){if(i.status==="pending"){var f=i;f.status="rejected",f.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,Wm(t),t}throw Xs=i,br}}function ks(t){try{var i=t._init;return i(t._payload)}catch(s){throw s!==null&&typeof s=="object"&&typeof s.then=="function"?(Xs=s,br):s}}var Xs=null;function Xm(){if(Xs===null)throw Error(a(459));var t=Xs;return Xs=null,t}function Wm(t){if(t===br||t===$l)throw Error(a(483))}var Er=null,Po=0;function tc(t){var i=Po;return Po+=1,Er===null&&(Er=[]),km(Er,t,i)}function Io(t,i){i=i.props.ref,t.ref=i!==void 0?i:null}function nc(t,i){throw i.$$typeof===_?Error(a(525)):(t=Object.prototype.toString.call(i),Error(a(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t)))}function qm(t){function i(K,k){if(t){var te=K.deletions;te===null?(K.deletions=[k],K.flags|=16):te.push(k)}}function s(K,k){if(!t)return null;for(;k!==null;)i(K,k),k=k.sibling;return null}function l(K){for(var k=new Map;K!==null;)K.key!==null?k.set(K.key,K):k.set(K.index,K),K=K.sibling;return k}function f(K,k){return K=ya(K,k),K.index=0,K.sibling=null,K}function m(K,k,te){return K.index=te,t?(te=K.alternate,te!==null?(te=te.index,te<k?(K.flags|=67108866,k):te):(K.flags|=67108866,k)):(K.flags|=1048576,k)}function M(K){return t&&K.alternate===null&&(K.flags|=67108866),K}function w(K,k,te,ye){return k===null||k.tag!==6?(k=of(te,K.mode,ye),k.return=K,k):(k=f(k,te),k.return=K,k)}function G(K,k,te,ye){var et=te.type;return et===T?me(K,k,te.props.children,ye,te.key):k!==null&&(k.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===A&&ks(et)===k.type)?(k=f(k,te.props),Io(k,te),k.return=K,k):(k=jl(te.type,te.key,te.props,null,K.mode,ye),Io(k,te),k.return=K,k)}function ne(K,k,te,ye){return k===null||k.tag!==4||k.stateNode.containerInfo!==te.containerInfo||k.stateNode.implementation!==te.implementation?(k=lf(te,K.mode,ye),k.return=K,k):(k=f(k,te.children||[]),k.return=K,k)}function me(K,k,te,ye,et){return k===null||k.tag!==7?(k=Fs(te,K.mode,ye,et),k.return=K,k):(k=f(k,te),k.return=K,k)}function Se(K,k,te){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=of(""+k,K.mode,te),k.return=K,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case x:return te=jl(k.type,k.key,k.props,null,K.mode,te),Io(te,k),te.return=K,te;case b:return k=lf(k,K.mode,te),k.return=K,k;case A:return k=ks(k),Se(K,k,te)}if(J(k)||Z(k))return k=Fs(k,K.mode,te,null),k.return=K,k;if(typeof k.then=="function")return Se(K,tc(k),te);if(k.$$typeof===L)return Se(K,Ql(K,k),te);nc(K,k)}return null}function se(K,k,te,ye){var et=k!==null?k.key:null;if(typeof te=="string"&&te!==""||typeof te=="number"||typeof te=="bigint")return et!==null?null:w(K,k,""+te,ye);if(typeof te=="object"&&te!==null){switch(te.$$typeof){case x:return te.key===et?G(K,k,te,ye):null;case b:return te.key===et?ne(K,k,te,ye):null;case A:return te=ks(te),se(K,k,te,ye)}if(J(te)||Z(te))return et!==null?null:me(K,k,te,ye,null);if(typeof te.then=="function")return se(K,k,tc(te),ye);if(te.$$typeof===L)return se(K,k,Ql(K,te),ye);nc(K,te)}return null}function ue(K,k,te,ye,et){if(typeof ye=="string"&&ye!==""||typeof ye=="number"||typeof ye=="bigint")return K=K.get(te)||null,w(k,K,""+ye,et);if(typeof ye=="object"&&ye!==null){switch(ye.$$typeof){case x:return K=K.get(ye.key===null?te:ye.key)||null,G(k,K,ye,et);case b:return K=K.get(ye.key===null?te:ye.key)||null,ne(k,K,ye,et);case A:return ye=ks(ye),ue(K,k,te,ye,et)}if(J(ye)||Z(ye))return K=K.get(te)||null,me(k,K,ye,et,null);if(typeof ye.then=="function")return ue(K,k,te,tc(ye),et);if(ye.$$typeof===L)return ue(K,k,te,Ql(k,ye),et);nc(k,ye)}return null}function Ve(K,k,te,ye){for(var et=null,Pt=null,je=k,gt=k=0,Ct=null;je!==null&&gt<te.length;gt++){je.index>gt?(Ct=je,je=null):Ct=je.sibling;var It=se(K,je,te[gt],ye);if(It===null){je===null&&(je=Ct);break}t&&je&&It.alternate===null&&i(K,je),k=m(It,k,gt),Pt===null?et=It:Pt.sibling=It,Pt=It,je=Ct}if(gt===te.length)return s(K,je),Dt&&Sa(K,gt),et;if(je===null){for(;gt<te.length;gt++)je=Se(K,te[gt],ye),je!==null&&(k=m(je,k,gt),Pt===null?et=je:Pt.sibling=je,Pt=je);return Dt&&Sa(K,gt),et}for(je=l(je);gt<te.length;gt++)Ct=ue(je,K,gt,te[gt],ye),Ct!==null&&(t&&Ct.alternate!==null&&je.delete(Ct.key===null?gt:Ct.key),k=m(Ct,k,gt),Pt===null?et=Ct:Pt.sibling=Ct,Pt=Ct);return t&&je.forEach(function(Ms){return i(K,Ms)}),Dt&&Sa(K,gt),et}function nt(K,k,te,ye){if(te==null)throw Error(a(151));for(var et=null,Pt=null,je=k,gt=k=0,Ct=null,It=te.next();je!==null&&!It.done;gt++,It=te.next()){je.index>gt?(Ct=je,je=null):Ct=je.sibling;var Ms=se(K,je,It.value,ye);if(Ms===null){je===null&&(je=Ct);break}t&&je&&Ms.alternate===null&&i(K,je),k=m(Ms,k,gt),Pt===null?et=Ms:Pt.sibling=Ms,Pt=Ms,je=Ct}if(It.done)return s(K,je),Dt&&Sa(K,gt),et;if(je===null){for(;!It.done;gt++,It=te.next())It=Se(K,It.value,ye),It!==null&&(k=m(It,k,gt),Pt===null?et=It:Pt.sibling=It,Pt=It);return Dt&&Sa(K,gt),et}for(je=l(je);!It.done;gt++,It=te.next())It=ue(je,K,gt,It.value,ye),It!==null&&(t&&It.alternate!==null&&je.delete(It.key===null?gt:It.key),k=m(It,k,gt),Pt===null?et=It:Pt.sibling=It,Pt=It);return t&&je.forEach(function(uM){return i(K,uM)}),Dt&&Sa(K,gt),et}function jt(K,k,te,ye){if(typeof te=="object"&&te!==null&&te.type===T&&te.key===null&&(te=te.props.children),typeof te=="object"&&te!==null){switch(te.$$typeof){case x:e:{for(var et=te.key;k!==null;){if(k.key===et){if(et=te.type,et===T){if(k.tag===7){s(K,k.sibling),ye=f(k,te.props.children),ye.return=K,K=ye;break e}}else if(k.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===A&&ks(et)===k.type){s(K,k.sibling),ye=f(k,te.props),Io(ye,te),ye.return=K,K=ye;break e}s(K,k);break}else i(K,k);k=k.sibling}te.type===T?(ye=Fs(te.props.children,K.mode,ye,te.key),ye.return=K,K=ye):(ye=jl(te.type,te.key,te.props,null,K.mode,ye),Io(ye,te),ye.return=K,K=ye)}return M(K);case b:e:{for(et=te.key;k!==null;){if(k.key===et)if(k.tag===4&&k.stateNode.containerInfo===te.containerInfo&&k.stateNode.implementation===te.implementation){s(K,k.sibling),ye=f(k,te.children||[]),ye.return=K,K=ye;break e}else{s(K,k);break}else i(K,k);k=k.sibling}ye=lf(te,K.mode,ye),ye.return=K,K=ye}return M(K);case A:return te=ks(te),jt(K,k,te,ye)}if(J(te))return Ve(K,k,te,ye);if(Z(te)){if(et=Z(te),typeof et!="function")throw Error(a(150));return te=et.call(te),nt(K,k,te,ye)}if(typeof te.then=="function")return jt(K,k,tc(te),ye);if(te.$$typeof===L)return jt(K,k,Ql(K,te),ye);nc(K,te)}return typeof te=="string"&&te!==""||typeof te=="number"||typeof te=="bigint"?(te=""+te,k!==null&&k.tag===6?(s(K,k.sibling),ye=f(k,te),ye.return=K,K=ye):(s(K,k),ye=of(te,K.mode,ye),ye.return=K,K=ye),M(K)):s(K,k)}return function(K,k,te,ye){try{Po=0;var et=jt(K,k,te,ye);return Er=null,et}catch(je){if(je===br||je===$l)throw je;var Pt=li(29,je,null,K.mode);return Pt.lanes=ye,Pt.return=K,Pt}finally{}}}var Ws=qm(!0),Ym=qm(!1),ss=!1;function yf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Sf(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function rs(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function os(t,i,s){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(Bt&2)!==0){var f=l.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),l.pending=i,i=Yl(t),Dm(t,null,s),i}return ql(t,l,i,s),Yl(t)}function Bo(t,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194048)!==0)){var l=i.lanes;l&=t.pendingLanes,s|=l,i.lanes=s,Za(t,s)}}function Mf(t,i){var s=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,s===l)){var f=null,m=null;if(s=s.firstBaseUpdate,s!==null){do{var M={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};m===null?f=m=M:m=m.next=M,s=s.next}while(s!==null);m===null?f=m=i:m=m.next=i}else f=m=i;s={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:m,shared:l.shared,callbacks:l.callbacks},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=i:t.next=i,s.lastBaseUpdate=i}var bf=!1;function Fo(){if(bf){var t=Mr;if(t!==null)throw t}}function zo(t,i,s,l){bf=!1;var f=t.updateQueue;ss=!1;var m=f.firstBaseUpdate,M=f.lastBaseUpdate,w=f.shared.pending;if(w!==null){f.shared.pending=null;var G=w,ne=G.next;G.next=null,M===null?m=ne:M.next=ne,M=G;var me=t.alternate;me!==null&&(me=me.updateQueue,w=me.lastBaseUpdate,w!==M&&(w===null?me.firstBaseUpdate=ne:w.next=ne,me.lastBaseUpdate=G))}if(m!==null){var Se=f.baseState;M=0,me=ne=G=null,w=m;do{var se=w.lane&-536870913,ue=se!==w.lane;if(ue?(wt&se)===se:(l&se)===se){se!==0&&se===Sr&&(bf=!0),me!==null&&(me=me.next={lane:0,tag:w.tag,payload:w.payload,callback:null,next:null});e:{var Ve=t,nt=w;se=i;var jt=s;switch(nt.tag){case 1:if(Ve=nt.payload,typeof Ve=="function"){Se=Ve.call(jt,Se,se);break e}Se=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=nt.payload,se=typeof Ve=="function"?Ve.call(jt,Se,se):Ve,se==null)break e;Se=v({},Se,se);break e;case 2:ss=!0}}se=w.callback,se!==null&&(t.flags|=64,ue&&(t.flags|=8192),ue=f.callbacks,ue===null?f.callbacks=[se]:ue.push(se))}else ue={lane:se,tag:w.tag,payload:w.payload,callback:w.callback,next:null},me===null?(ne=me=ue,G=Se):me=me.next=ue,M|=se;if(w=w.next,w===null){if(w=f.shared.pending,w===null)break;ue=w,w=ue.next,ue.next=null,f.lastBaseUpdate=ue,f.shared.pending=null}}while(!0);me===null&&(G=Se),f.baseState=G,f.firstBaseUpdate=ne,f.lastBaseUpdate=me,m===null&&(f.shared.lanes=0),hs|=M,t.lanes=M,t.memoizedState=Se}}function jm(t,i){if(typeof t!="function")throw Error(a(191,t));t.call(i)}function Km(t,i){var s=t.callbacks;if(s!==null)for(t.callbacks=null,t=0;t<s.length;t++)jm(s[t],i)}var Tr=F(null),ic=F(0);function Zm(t,i){t=Na,he(ic,t),he(Tr,i),Na=t|i.baseLanes}function Ef(){he(ic,Na),he(Tr,Tr.current)}function Tf(){Na=ic.current,Y(Tr),Y(ic)}var ci=F(null),Ei=null;function ls(t){var i=t.alternate;he(ln,ln.current&1),he(ci,t),Ei===null&&(i===null||Tr.current!==null||i.memoizedState!==null)&&(Ei=t)}function Af(t){he(ln,ln.current),he(ci,t),Ei===null&&(Ei=t)}function Qm(t){t.tag===22?(he(ln,ln.current),he(ci,t),Ei===null&&(Ei=t)):cs()}function cs(){he(ln,ln.current),he(ci,ci.current)}function ui(t){Y(ci),Ei===t&&(Ei=null),Y(ln)}var ln=F(0);function ac(t){for(var i=t;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||Nh(s)||Uh(s)))return i}else if(i.tag===19&&(i.memoizedProps.revealOrder==="forwards"||i.memoizedProps.revealOrder==="backwards"||i.memoizedProps.revealOrder==="unstable_legacy-backwards"||i.memoizedProps.revealOrder==="together")){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Ea=0,pt=null,qt=null,gn=null,sc=!1,Ar=!1,qs=!1,rc=0,Ho=0,Rr=null,eS=0;function rn(){throw Error(a(321))}function Rf(t,i){if(i===null)return!1;for(var s=0;s<i.length&&s<t.length;s++)if(!oi(t[s],i[s]))return!1;return!0}function wf(t,i,s,l,f,m){return Ea=m,pt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,B.H=t===null||t.memoizedState===null?Og:kf,qs=!1,m=s(l,f),qs=!1,Ar&&(m=$m(i,s,l,f)),Jm(t),m}function Jm(t){B.H=ko;var i=qt!==null&&qt.next!==null;if(Ea=0,gn=qt=pt=null,sc=!1,Ho=0,Rr=null,i)throw Error(a(300));t===null||_n||(t=t.dependencies,t!==null&&Zl(t)&&(_n=!0))}function $m(t,i,s,l){pt=t;var f=0;do{if(Ar&&(Rr=null),Ho=0,Ar=!1,25<=f)throw Error(a(301));if(f+=1,gn=qt=null,t.updateQueue!=null){var m=t.updateQueue;m.lastEffect=null,m.events=null,m.stores=null,m.memoCache!=null&&(m.memoCache.index=0)}B.H=Pg,m=i(s,l)}while(Ar);return m}function tS(){var t=B.H,i=t.useState()[0];return i=typeof i.then=="function"?Go(i):i,t=t.useState()[0],(qt!==null?qt.memoizedState:null)!==t&&(pt.flags|=1024),i}function Cf(){var t=rc!==0;return rc=0,t}function Df(t,i,s){i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~s}function Lf(t){if(sc){for(t=t.memoizedState;t!==null;){var i=t.queue;i!==null&&(i.pending=null),t=t.next}sc=!1}Ea=0,gn=qt=pt=null,Ar=!1,Ho=rc=0,Rr=null}function kn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?pt.memoizedState=gn=t:gn=gn.next=t,gn}function cn(){if(qt===null){var t=pt.alternate;t=t!==null?t.memoizedState:null}else t=qt.next;var i=gn===null?pt.memoizedState:gn.next;if(i!==null)gn=i,qt=t;else{if(t===null)throw pt.alternate===null?Error(a(467)):Error(a(310));qt=t,t={memoizedState:qt.memoizedState,baseState:qt.baseState,baseQueue:qt.baseQueue,queue:qt.queue,next:null},gn===null?pt.memoizedState=gn=t:gn=gn.next=t}return gn}function oc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Go(t){var i=Ho;return Ho+=1,Rr===null&&(Rr=[]),t=km(Rr,t,i),i=pt,(gn===null?i.memoizedState:gn.next)===null&&(i=i.alternate,B.H=i===null||i.memoizedState===null?Og:kf),t}function lc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Go(t);if(t.$$typeof===L)return Un(t)}throw Error(a(438,String(t)))}function Nf(t){var i=null,s=pt.updateQueue;if(s!==null&&(i=s.memoCache),i==null){var l=pt.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(f){return f.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),s===null&&(s=oc(),pt.updateQueue=s),s.memoCache=i,s=i.data[i.index],s===void 0)for(s=i.data[i.index]=Array(t),l=0;l<t;l++)s[l]=$;return i.index++,s}function Ta(t,i){return typeof i=="function"?i(t):i}function cc(t){var i=cn();return Uf(i,qt,t)}function Uf(t,i,s){var l=t.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=s;var f=t.baseQueue,m=l.pending;if(m!==null){if(f!==null){var M=f.next;f.next=m.next,m.next=M}i.baseQueue=f=m,l.pending=null}if(m=t.baseState,f===null)t.memoizedState=m;else{i=f.next;var w=M=null,G=null,ne=i,me=!1;do{var Se=ne.lane&-536870913;if(Se!==ne.lane?(wt&Se)===Se:(Ea&Se)===Se){var se=ne.revertLane;if(se===0)G!==null&&(G=G.next={lane:0,revertLane:0,gesture:null,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null}),Se===Sr&&(me=!0);else if((Ea&se)===se){ne=ne.next,se===Sr&&(me=!0);continue}else Se={lane:0,revertLane:ne.revertLane,gesture:null,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null},G===null?(w=G=Se,M=m):G=G.next=Se,pt.lanes|=se,hs|=se;Se=ne.action,qs&&s(m,Se),m=ne.hasEagerState?ne.eagerState:s(m,Se)}else se={lane:Se,revertLane:ne.revertLane,gesture:ne.gesture,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null},G===null?(w=G=se,M=m):G=G.next=se,pt.lanes|=Se,hs|=Se;ne=ne.next}while(ne!==null&&ne!==i);if(G===null?M=m:G.next=w,!oi(m,t.memoizedState)&&(_n=!0,me&&(s=Mr,s!==null)))throw s;t.memoizedState=m,t.baseState=M,t.baseQueue=G,l.lastRenderedState=m}return f===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function Of(t){var i=cn(),s=i.queue;if(s===null)throw Error(a(311));s.lastRenderedReducer=t;var l=s.dispatch,f=s.pending,m=i.memoizedState;if(f!==null){s.pending=null;var M=f=f.next;do m=t(m,M.action),M=M.next;while(M!==f);oi(m,i.memoizedState)||(_n=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),s.lastRenderedState=m}return[m,l]}function eg(t,i,s){var l=pt,f=cn(),m=Dt;if(m){if(s===void 0)throw Error(a(407));s=s()}else s=i();var M=!oi((qt||f).memoizedState,s);if(M&&(f.memoizedState=s,_n=!0),f=f.queue,Bf(ig.bind(null,l,f,t),[t]),f.getSnapshot!==i||M||gn!==null&&gn.memoizedState.tag&1){if(l.flags|=2048,wr(9,{destroy:void 0},ng.bind(null,l,f,s,i),null),Kt===null)throw Error(a(349));m||(Ea&127)!==0||tg(l,i,s)}return s}function tg(t,i,s){t.flags|=16384,t={getSnapshot:i,value:s},i=pt.updateQueue,i===null?(i=oc(),pt.updateQueue=i,i.stores=[t]):(s=i.stores,s===null?i.stores=[t]:s.push(t))}function ng(t,i,s,l){i.value=s,i.getSnapshot=l,ag(i)&&sg(t)}function ig(t,i,s){return s(function(){ag(i)&&sg(t)})}function ag(t){var i=t.getSnapshot;t=t.value;try{var s=i();return!oi(t,s)}catch{return!0}}function sg(t){var i=Bs(t,2);i!==null&&ti(i,t,2)}function Pf(t){var i=kn();if(typeof t=="function"){var s=t;if(t=s(),qs){Le(!0);try{s()}finally{Le(!1)}}}return i.memoizedState=i.baseState=t,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ta,lastRenderedState:t},i}function rg(t,i,s,l){return t.baseState=s,Uf(t,qt,typeof l=="function"?l:Ta)}function nS(t,i,s,l,f){if(hc(t))throw Error(a(485));if(t=i.action,t!==null){var m={payload:f,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(M){m.listeners.push(M)}};B.T!==null?s(!0):m.isTransition=!1,l(m),s=i.pending,s===null?(m.next=i.pending=m,og(i,m)):(m.next=s.next,i.pending=s.next=m)}}function og(t,i){var s=i.action,l=i.payload,f=t.state;if(i.isTransition){var m=B.T,M={};B.T=M;try{var w=s(f,l),G=B.S;G!==null&&G(M,w),lg(t,i,w)}catch(ne){If(t,i,ne)}finally{m!==null&&M.types!==null&&(m.types=M.types),B.T=m}}else try{m=s(f,l),lg(t,i,m)}catch(ne){If(t,i,ne)}}function lg(t,i,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(l){cg(t,i,l)},function(l){return If(t,i,l)}):cg(t,i,s)}function cg(t,i,s){i.status="fulfilled",i.value=s,ug(i),t.state=s,i=t.pending,i!==null&&(s=i.next,s===i?t.pending=null:(s=s.next,i.next=s,og(t,s)))}function If(t,i,s){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=s,ug(i),i=i.next;while(i!==l)}t.action=null}function ug(t){t=t.listeners;for(var i=0;i<t.length;i++)(0,t[i])()}function fg(t,i){return i}function hg(t,i){if(Dt){var s=Kt.formState;if(s!==null){e:{var l=pt;if(Dt){if(Qt){t:{for(var f=Qt,m=bi;f.nodeType!==8;){if(!m){f=null;break t}if(f=Ti(f.nextSibling),f===null){f=null;break t}}m=f.data,f=m==="F!"||m==="F"?f:null}if(f){Qt=Ti(f.nextSibling),l=f.data==="F!";break e}}is(l)}l=!1}l&&(i=s[0])}}return s=kn(),s.memoizedState=s.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fg,lastRenderedState:i},s.queue=l,s=Lg.bind(null,pt,l),l.dispatch=s,l=Pf(!1),m=Vf.bind(null,pt,!1,l.queue),l=kn(),f={state:i,dispatch:null,action:t,pending:null},l.queue=f,s=nS.bind(null,pt,f,m,s),f.dispatch=s,l.memoizedState=t,[i,s,!1]}function dg(t){var i=cn();return pg(i,qt,t)}function pg(t,i,s){if(i=Uf(t,i,fg)[0],t=cc(Ta)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=Go(i)}catch(M){throw M===br?$l:M}else l=i;i=cn();var f=i.queue,m=f.dispatch;return s!==i.memoizedState&&(pt.flags|=2048,wr(9,{destroy:void 0},iS.bind(null,f,s),null)),[l,m,t]}function iS(t,i){t.action=i}function mg(t){var i=cn(),s=qt;if(s!==null)return pg(i,s,t);cn(),i=i.memoizedState,s=cn();var l=s.queue.dispatch;return s.memoizedState=t,[i,l,!1]}function wr(t,i,s,l){return t={tag:t,create:s,deps:l,inst:i,next:null},i=pt.updateQueue,i===null&&(i=oc(),pt.updateQueue=i),s=i.lastEffect,s===null?i.lastEffect=t.next=t:(l=s.next,s.next=t,t.next=l,i.lastEffect=t),t}function gg(){return cn().memoizedState}function uc(t,i,s,l){var f=kn();pt.flags|=t,f.memoizedState=wr(1|i,{destroy:void 0},s,l===void 0?null:l)}function fc(t,i,s,l){var f=cn();l=l===void 0?null:l;var m=f.memoizedState.inst;qt!==null&&l!==null&&Rf(l,qt.memoizedState.deps)?f.memoizedState=wr(i,m,s,l):(pt.flags|=t,f.memoizedState=wr(1|i,m,s,l))}function _g(t,i){uc(8390656,8,t,i)}function Bf(t,i){fc(2048,8,t,i)}function aS(t){pt.flags|=4;var i=pt.updateQueue;if(i===null)i=oc(),pt.updateQueue=i,i.events=[t];else{var s=i.events;s===null?i.events=[t]:s.push(t)}}function vg(t){var i=cn().memoizedState;return aS({ref:i,nextImpl:t}),function(){if((Bt&2)!==0)throw Error(a(440));return i.impl.apply(void 0,arguments)}}function xg(t,i){return fc(4,2,t,i)}function yg(t,i){return fc(4,4,t,i)}function Sg(t,i){if(typeof i=="function"){t=t();var s=i(t);return function(){typeof s=="function"?s():i(null)}}if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Mg(t,i,s){s=s!=null?s.concat([t]):null,fc(4,4,Sg.bind(null,i,t),s)}function Ff(){}function bg(t,i){var s=cn();i=i===void 0?null:i;var l=s.memoizedState;return i!==null&&Rf(i,l[1])?l[0]:(s.memoizedState=[t,i],t)}function Eg(t,i){var s=cn();i=i===void 0?null:i;var l=s.memoizedState;if(i!==null&&Rf(i,l[1]))return l[0];if(l=t(),qs){Le(!0);try{t()}finally{Le(!1)}}return s.memoizedState=[l,i],l}function zf(t,i,s){return s===void 0||(Ea&1073741824)!==0&&(wt&261930)===0?t.memoizedState=i:(t.memoizedState=s,t=T0(),pt.lanes|=t,hs|=t,s)}function Tg(t,i,s,l){return oi(s,i)?s:Tr.current!==null?(t=zf(t,s,l),oi(t,i)||(_n=!0),t):(Ea&42)===0||(Ea&1073741824)!==0&&(wt&261930)===0?(_n=!0,t.memoizedState=s):(t=T0(),pt.lanes|=t,hs|=t,i)}function Ag(t,i,s,l,f){var m=z.p;z.p=m!==0&&8>m?m:8;var M=B.T,w={};B.T=w,Vf(t,!1,i,s);try{var G=f(),ne=B.S;if(ne!==null&&ne(w,G),G!==null&&typeof G=="object"&&typeof G.then=="function"){var me=$y(G,l);Vo(t,i,me,di(t))}else Vo(t,i,l,di(t))}catch(Se){Vo(t,i,{then:function(){},status:"rejected",reason:Se},di())}finally{z.p=m,M!==null&&w.types!==null&&(M.types=w.types),B.T=M}}function sS(){}function Hf(t,i,s,l){if(t.tag!==5)throw Error(a(476));var f=Rg(t).queue;Ag(t,f,i,ce,s===null?sS:function(){return wg(t),s(l)})}function Rg(t){var i=t.memoizedState;if(i!==null)return i;i={memoizedState:ce,baseState:ce,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ta,lastRenderedState:ce},next:null};var s={};return i.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ta,lastRenderedState:s},next:null},t.memoizedState=i,t=t.alternate,t!==null&&(t.memoizedState=i),i}function wg(t){var i=Rg(t);i.next===null&&(i=t.alternate.memoizedState),Vo(t,i.next.queue,{},di())}function Gf(){return Un(sl)}function Cg(){return cn().memoizedState}function Dg(){return cn().memoizedState}function rS(t){for(var i=t.return;i!==null;){switch(i.tag){case 24:case 3:var s=di();t=rs(s);var l=os(i,t,s);l!==null&&(ti(l,i,s),Bo(l,i,s)),i={cache:gf()},t.payload=i;return}i=i.return}}function oS(t,i,s){var l=di();s={lane:l,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},hc(t)?Ng(i,s):(s=sf(t,i,s,l),s!==null&&(ti(s,t,l),Ug(s,i,l)))}function Lg(t,i,s){var l=di();Vo(t,i,s,l)}function Vo(t,i,s,l){var f={lane:l,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null};if(hc(t))Ng(i,f);else{var m=t.alternate;if(t.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var M=i.lastRenderedState,w=m(M,s);if(f.hasEagerState=!0,f.eagerState=w,oi(w,M))return ql(t,i,f,0),Kt===null&&Wl(),!1}catch{}finally{}if(s=sf(t,i,f,l),s!==null)return ti(s,t,l),Ug(s,i,l),!0}return!1}function Vf(t,i,s,l){if(l={lane:2,revertLane:yh(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},hc(t)){if(i)throw Error(a(479))}else i=sf(t,s,l,2),i!==null&&ti(i,t,2)}function hc(t){var i=t.alternate;return t===pt||i!==null&&i===pt}function Ng(t,i){Ar=sc=!0;var s=t.pending;s===null?i.next=i:(i.next=s.next,s.next=i),t.pending=i}function Ug(t,i,s){if((s&4194048)!==0){var l=i.lanes;l&=t.pendingLanes,s|=l,i.lanes=s,Za(t,s)}}var ko={readContext:Un,use:lc,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn};ko.useEffectEvent=rn;var Og={readContext:Un,use:lc,useCallback:function(t,i){return kn().memoizedState=[t,i===void 0?null:i],t},useContext:Un,useEffect:_g,useImperativeHandle:function(t,i,s){s=s!=null?s.concat([t]):null,uc(4194308,4,Sg.bind(null,i,t),s)},useLayoutEffect:function(t,i){return uc(4194308,4,t,i)},useInsertionEffect:function(t,i){uc(4,2,t,i)},useMemo:function(t,i){var s=kn();i=i===void 0?null:i;var l=t();if(qs){Le(!0);try{t()}finally{Le(!1)}}return s.memoizedState=[l,i],l},useReducer:function(t,i,s){var l=kn();if(s!==void 0){var f=s(i);if(qs){Le(!0);try{s(i)}finally{Le(!1)}}}else f=i;return l.memoizedState=l.baseState=f,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:f},l.queue=t,t=t.dispatch=oS.bind(null,pt,t),[l.memoizedState,t]},useRef:function(t){var i=kn();return t={current:t},i.memoizedState=t},useState:function(t){t=Pf(t);var i=t.queue,s=Lg.bind(null,pt,i);return i.dispatch=s,[t.memoizedState,s]},useDebugValue:Ff,useDeferredValue:function(t,i){var s=kn();return zf(s,t,i)},useTransition:function(){var t=Pf(!1);return t=Ag.bind(null,pt,t.queue,!0,!1),kn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,i,s){var l=pt,f=kn();if(Dt){if(s===void 0)throw Error(a(407));s=s()}else{if(s=i(),Kt===null)throw Error(a(349));(wt&127)!==0||tg(l,i,s)}f.memoizedState=s;var m={value:s,getSnapshot:i};return f.queue=m,_g(ig.bind(null,l,m,t),[t]),l.flags|=2048,wr(9,{destroy:void 0},ng.bind(null,l,m,s,i),null),s},useId:function(){var t=kn(),i=Kt.identifierPrefix;if(Dt){var s=Ji,l=Qi;s=(l&~(1<<32-Ue(l)-1)).toString(32)+s,i="_"+i+"R_"+s,s=rc++,0<s&&(i+="H"+s.toString(32)),i+="_"}else s=eS++,i="_"+i+"r_"+s.toString(32)+"_";return t.memoizedState=i},useHostTransitionStatus:Gf,useFormState:hg,useActionState:hg,useOptimistic:function(t){var i=kn();i.memoizedState=i.baseState=t;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=s,i=Vf.bind(null,pt,!0,s),s.dispatch=i,[t,i]},useMemoCache:Nf,useCacheRefresh:function(){return kn().memoizedState=rS.bind(null,pt)},useEffectEvent:function(t){var i=kn(),s={impl:t};return i.memoizedState=s,function(){if((Bt&2)!==0)throw Error(a(440));return s.impl.apply(void 0,arguments)}}},kf={readContext:Un,use:lc,useCallback:bg,useContext:Un,useEffect:Bf,useImperativeHandle:Mg,useInsertionEffect:xg,useLayoutEffect:yg,useMemo:Eg,useReducer:cc,useRef:gg,useState:function(){return cc(Ta)},useDebugValue:Ff,useDeferredValue:function(t,i){var s=cn();return Tg(s,qt.memoizedState,t,i)},useTransition:function(){var t=cc(Ta)[0],i=cn().memoizedState;return[typeof t=="boolean"?t:Go(t),i]},useSyncExternalStore:eg,useId:Cg,useHostTransitionStatus:Gf,useFormState:dg,useActionState:dg,useOptimistic:function(t,i){var s=cn();return rg(s,qt,t,i)},useMemoCache:Nf,useCacheRefresh:Dg};kf.useEffectEvent=vg;var Pg={readContext:Un,use:lc,useCallback:bg,useContext:Un,useEffect:Bf,useImperativeHandle:Mg,useInsertionEffect:xg,useLayoutEffect:yg,useMemo:Eg,useReducer:Of,useRef:gg,useState:function(){return Of(Ta)},useDebugValue:Ff,useDeferredValue:function(t,i){var s=cn();return qt===null?zf(s,t,i):Tg(s,qt.memoizedState,t,i)},useTransition:function(){var t=Of(Ta)[0],i=cn().memoizedState;return[typeof t=="boolean"?t:Go(t),i]},useSyncExternalStore:eg,useId:Cg,useHostTransitionStatus:Gf,useFormState:mg,useActionState:mg,useOptimistic:function(t,i){var s=cn();return qt!==null?rg(s,qt,t,i):(s.baseState=t,[t,s.queue.dispatch])},useMemoCache:Nf,useCacheRefresh:Dg};Pg.useEffectEvent=vg;function Xf(t,i,s,l){i=t.memoizedState,s=s(l,i),s=s==null?i:v({},i,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var Wf={enqueueSetState:function(t,i,s){t=t._reactInternals;var l=di(),f=rs(l);f.payload=i,s!=null&&(f.callback=s),i=os(t,f,l),i!==null&&(ti(i,t,l),Bo(i,t,l))},enqueueReplaceState:function(t,i,s){t=t._reactInternals;var l=di(),f=rs(l);f.tag=1,f.payload=i,s!=null&&(f.callback=s),i=os(t,f,l),i!==null&&(ti(i,t,l),Bo(i,t,l))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var s=di(),l=rs(s);l.tag=2,i!=null&&(l.callback=i),i=os(t,l,s),i!==null&&(ti(i,t,s),Bo(i,t,s))}};function Ig(t,i,s,l,f,m,M){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,m,M):i.prototype&&i.prototype.isPureReactComponent?!Co(s,l)||!Co(f,m):!0}function Bg(t,i,s,l){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,l),i.state!==t&&Wf.enqueueReplaceState(i,i.state,null)}function Ys(t,i){var s=i;if("ref"in i){s={};for(var l in i)l!=="ref"&&(s[l]=i[l])}if(t=t.defaultProps){s===i&&(s=v({},s));for(var f in t)s[f]===void 0&&(s[f]=t[f])}return s}function Fg(t){Xl(t)}function zg(t){console.error(t)}function Hg(t){Xl(t)}function dc(t,i){try{var s=t.onUncaughtError;s(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function Gg(t,i,s){try{var l=t.onCaughtError;l(s.value,{componentStack:s.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function qf(t,i,s){return s=rs(s),s.tag=3,s.payload={element:null},s.callback=function(){dc(t,i)},s}function Vg(t){return t=rs(t),t.tag=3,t}function kg(t,i,s,l){var f=s.type.getDerivedStateFromError;if(typeof f=="function"){var m=l.value;t.payload=function(){return f(m)},t.callback=function(){Gg(i,s,l)}}var M=s.stateNode;M!==null&&typeof M.componentDidCatch=="function"&&(t.callback=function(){Gg(i,s,l),typeof f!="function"&&(ds===null?ds=new Set([this]):ds.add(this));var w=l.stack;this.componentDidCatch(l.value,{componentStack:w!==null?w:""})})}function lS(t,i,s,l,f){if(s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=s.alternate,i!==null&&yr(i,s,f,!0),s=ci.current,s!==null){switch(s.tag){case 31:case 13:return Ei===null?Tc():s.alternate===null&&on===0&&(on=3),s.flags&=-257,s.flags|=65536,s.lanes=f,l===ec?s.flags|=16384:(i=s.updateQueue,i===null?s.updateQueue=new Set([l]):i.add(l),_h(t,l,f)),!1;case 22:return s.flags|=65536,l===ec?s.flags|=16384:(i=s.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},s.updateQueue=i):(s=i.retryQueue,s===null?i.retryQueue=new Set([l]):s.add(l)),_h(t,l,f)),!1}throw Error(a(435,s.tag))}return _h(t,l,f),Tc(),!1}if(Dt)return i=ci.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=f,l!==ff&&(t=Error(a(422),{cause:l}),No(yi(t,s)))):(l!==ff&&(i=Error(a(423),{cause:l}),No(yi(i,s))),t=t.current.alternate,t.flags|=65536,f&=-f,t.lanes|=f,l=yi(l,s),f=qf(t.stateNode,l,f),Mf(t,f),on!==4&&(on=2)),!1;var m=Error(a(520),{cause:l});if(m=yi(m,s),Qo===null?Qo=[m]:Qo.push(m),on!==4&&(on=2),i===null)return!0;l=yi(l,s),s=i;do{switch(s.tag){case 3:return s.flags|=65536,t=f&-f,s.lanes|=t,t=qf(s.stateNode,l,t),Mf(s,t),!1;case 1:if(i=s.type,m=s.stateNode,(s.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(ds===null||!ds.has(m))))return s.flags|=65536,f&=-f,s.lanes|=f,f=Vg(f),kg(f,t,s,l),Mf(s,f),!1}s=s.return}while(s!==null);return!1}var Yf=Error(a(461)),_n=!1;function On(t,i,s,l){i.child=t===null?Ym(i,null,s,l):Ws(i,t.child,s,l)}function Xg(t,i,s,l,f){s=s.render;var m=i.ref;if("ref"in l){var M={};for(var w in l)w!=="ref"&&(M[w]=l[w])}else M=l;return Gs(i),l=wf(t,i,s,M,m,f),w=Cf(),t!==null&&!_n?(Df(t,i,f),Aa(t,i,f)):(Dt&&w&&cf(i),i.flags|=1,On(t,i,l,f),i.child)}function Wg(t,i,s,l,f){if(t===null){var m=s.type;return typeof m=="function"&&!rf(m)&&m.defaultProps===void 0&&s.compare===null?(i.tag=15,i.type=m,qg(t,i,m,l,f)):(t=jl(s.type,null,l,i,i.mode,f),t.ref=i.ref,t.return=i,i.child=t)}if(m=t.child,!th(t,f)){var M=m.memoizedProps;if(s=s.compare,s=s!==null?s:Co,s(M,l)&&t.ref===i.ref)return Aa(t,i,f)}return i.flags|=1,t=ya(m,l),t.ref=i.ref,t.return=i,i.child=t}function qg(t,i,s,l,f){if(t!==null){var m=t.memoizedProps;if(Co(m,l)&&t.ref===i.ref)if(_n=!1,i.pendingProps=l=m,th(t,f))(t.flags&131072)!==0&&(_n=!0);else return i.lanes=t.lanes,Aa(t,i,f)}return jf(t,i,s,l,f)}function Yg(t,i,s,l){var f=l.children,m=t!==null?t.memoizedState:null;if(t===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((i.flags&128)!==0){if(m=m!==null?m.baseLanes|s:s,t!==null){for(l=i.child=t.child,f=0;l!==null;)f=f|l.lanes|l.childLanes,l=l.sibling;l=f&~m}else l=0,i.child=null;return jg(t,i,m,s,l)}if((s&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},t!==null&&Jl(i,m!==null?m.cachePool:null),m!==null?Zm(i,m):Ef(),Qm(i);else return l=i.lanes=536870912,jg(t,i,m!==null?m.baseLanes|s:s,s,l)}else m!==null?(Jl(i,m.cachePool),Zm(i,m),cs(),i.memoizedState=null):(t!==null&&Jl(i,null),Ef(),cs());return On(t,i,f,s),i.child}function Xo(t,i){return t!==null&&t.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function jg(t,i,s,l,f){var m=vf();return m=m===null?null:{parent:mn._currentValue,pool:m},i.memoizedState={baseLanes:s,cachePool:m},t!==null&&Jl(i,null),Ef(),Qm(i),t!==null&&yr(t,i,l,!0),i.childLanes=f,null}function pc(t,i){return i=gc({mode:i.mode,children:i.children},t.mode),i.ref=t.ref,t.child=i,i.return=t,i}function Kg(t,i,s){return Ws(i,t.child,null,s),t=pc(i,i.pendingProps),t.flags|=2,ui(i),i.memoizedState=null,t}function cS(t,i,s){var l=i.pendingProps,f=(i.flags&128)!==0;if(i.flags&=-129,t===null){if(Dt){if(l.mode==="hidden")return t=pc(i,l),i.lanes=536870912,Xo(null,t);if(Af(i),(t=Qt)?(t=o_(t,bi),t=t!==null&&t.data==="&"?t:null,t!==null&&(i.memoizedState={dehydrated:t,treeContext:ts!==null?{id:Qi,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},s=Nm(t),s.return=i,i.child=s,Nn=i,Qt=null)):t=null,t===null)throw is(i);return i.lanes=536870912,null}return pc(i,l)}var m=t.memoizedState;if(m!==null){var M=m.dehydrated;if(Af(i),f)if(i.flags&256)i.flags&=-257,i=Kg(t,i,s);else if(i.memoizedState!==null)i.child=t.child,i.flags|=128,i=null;else throw Error(a(558));else if(_n||yr(t,i,s,!1),f=(s&t.childLanes)!==0,_n||f){if(l=Kt,l!==null&&(M=lr(l,s),M!==0&&M!==m.retryLane))throw m.retryLane=M,Bs(t,M),ti(l,t,M),Yf;Tc(),i=Kg(t,i,s)}else t=m.treeContext,Qt=Ti(M.nextSibling),Nn=i,Dt=!0,ns=null,bi=!1,t!==null&&Pm(i,t),i=pc(i,l),i.flags|=4096;return i}return t=ya(t.child,{mode:l.mode,children:l.children}),t.ref=i.ref,i.child=t,t.return=i,t}function mc(t,i){var s=i.ref;if(s===null)t!==null&&t.ref!==null&&(i.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(a(284));(t===null||t.ref!==s)&&(i.flags|=4194816)}}function jf(t,i,s,l,f){return Gs(i),s=wf(t,i,s,l,void 0,f),l=Cf(),t!==null&&!_n?(Df(t,i,f),Aa(t,i,f)):(Dt&&l&&cf(i),i.flags|=1,On(t,i,s,f),i.child)}function Zg(t,i,s,l,f,m){return Gs(i),i.updateQueue=null,s=$m(i,l,s,f),Jm(t),l=Cf(),t!==null&&!_n?(Df(t,i,m),Aa(t,i,m)):(Dt&&l&&cf(i),i.flags|=1,On(t,i,s,m),i.child)}function Qg(t,i,s,l,f){if(Gs(i),i.stateNode===null){var m=gr,M=s.contextType;typeof M=="object"&&M!==null&&(m=Un(M)),m=new s(l,m),i.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,m.updater=Wf,i.stateNode=m,m._reactInternals=i,m=i.stateNode,m.props=l,m.state=i.memoizedState,m.refs={},yf(i),M=s.contextType,m.context=typeof M=="object"&&M!==null?Un(M):gr,m.state=i.memoizedState,M=s.getDerivedStateFromProps,typeof M=="function"&&(Xf(i,s,M,l),m.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(M=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),M!==m.state&&Wf.enqueueReplaceState(m,m.state,null),zo(i,l,m,f),Fo(),m.state=i.memoizedState),typeof m.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(t===null){m=i.stateNode;var w=i.memoizedProps,G=Ys(s,w);m.props=G;var ne=m.context,me=s.contextType;M=gr,typeof me=="object"&&me!==null&&(M=Un(me));var Se=s.getDerivedStateFromProps;me=typeof Se=="function"||typeof m.getSnapshotBeforeUpdate=="function",w=i.pendingProps!==w,me||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(w||ne!==M)&&Bg(i,m,l,M),ss=!1;var se=i.memoizedState;m.state=se,zo(i,l,m,f),Fo(),ne=i.memoizedState,w||se!==ne||ss?(typeof Se=="function"&&(Xf(i,s,Se,l),ne=i.memoizedState),(G=ss||Ig(i,s,G,l,se,ne,M))?(me||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount()),typeof m.componentDidMount=="function"&&(i.flags|=4194308)):(typeof m.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=ne),m.props=l,m.state=ne,m.context=M,l=G):(typeof m.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{m=i.stateNode,Sf(t,i),M=i.memoizedProps,me=Ys(s,M),m.props=me,Se=i.pendingProps,se=m.context,ne=s.contextType,G=gr,typeof ne=="object"&&ne!==null&&(G=Un(ne)),w=s.getDerivedStateFromProps,(ne=typeof w=="function"||typeof m.getSnapshotBeforeUpdate=="function")||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(M!==Se||se!==G)&&Bg(i,m,l,G),ss=!1,se=i.memoizedState,m.state=se,zo(i,l,m,f),Fo();var ue=i.memoizedState;M!==Se||se!==ue||ss||t!==null&&t.dependencies!==null&&Zl(t.dependencies)?(typeof w=="function"&&(Xf(i,s,w,l),ue=i.memoizedState),(me=ss||Ig(i,s,me,l,se,ue,G)||t!==null&&t.dependencies!==null&&Zl(t.dependencies))?(ne||typeof m.UNSAFE_componentWillUpdate!="function"&&typeof m.componentWillUpdate!="function"||(typeof m.componentWillUpdate=="function"&&m.componentWillUpdate(l,ue,G),typeof m.UNSAFE_componentWillUpdate=="function"&&m.UNSAFE_componentWillUpdate(l,ue,G)),typeof m.componentDidUpdate=="function"&&(i.flags|=4),typeof m.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof m.componentDidUpdate!="function"||M===t.memoizedProps&&se===t.memoizedState||(i.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||M===t.memoizedProps&&se===t.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=ue),m.props=l,m.state=ue,m.context=G,l=me):(typeof m.componentDidUpdate!="function"||M===t.memoizedProps&&se===t.memoizedState||(i.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||M===t.memoizedProps&&se===t.memoizedState||(i.flags|=1024),l=!1)}return m=l,mc(t,i),l=(i.flags&128)!==0,m||l?(m=i.stateNode,s=l&&typeof s.getDerivedStateFromError!="function"?null:m.render(),i.flags|=1,t!==null&&l?(i.child=Ws(i,t.child,null,f),i.child=Ws(i,null,s,f)):On(t,i,s,f),i.memoizedState=m.state,t=i.child):t=Aa(t,i,f),t}function Jg(t,i,s,l){return zs(),i.flags|=256,On(t,i,s,l),i.child}var Kf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zf(t){return{baseLanes:t,cachePool:Gm()}}function Qf(t,i,s){return t=t!==null?t.childLanes&~s:0,i&&(t|=hi),t}function $g(t,i,s){var l=i.pendingProps,f=!1,m=(i.flags&128)!==0,M;if((M=m)||(M=t!==null&&t.memoizedState===null?!1:(ln.current&2)!==0),M&&(f=!0,i.flags&=-129),M=(i.flags&32)!==0,i.flags&=-33,t===null){if(Dt){if(f?ls(i):cs(),(t=Qt)?(t=o_(t,bi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(i.memoizedState={dehydrated:t,treeContext:ts!==null?{id:Qi,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},s=Nm(t),s.return=i,i.child=s,Nn=i,Qt=null)):t=null,t===null)throw is(i);return Uh(t)?i.lanes=32:i.lanes=536870912,null}var w=l.children;return l=l.fallback,f?(cs(),f=i.mode,w=gc({mode:"hidden",children:w},f),l=Fs(l,f,s,null),w.return=i,l.return=i,w.sibling=l,i.child=w,l=i.child,l.memoizedState=Zf(s),l.childLanes=Qf(t,M,s),i.memoizedState=Kf,Xo(null,l)):(ls(i),Jf(i,w))}var G=t.memoizedState;if(G!==null&&(w=G.dehydrated,w!==null)){if(m)i.flags&256?(ls(i),i.flags&=-257,i=$f(t,i,s)):i.memoizedState!==null?(cs(),i.child=t.child,i.flags|=128,i=null):(cs(),w=l.fallback,f=i.mode,l=gc({mode:"visible",children:l.children},f),w=Fs(w,f,s,null),w.flags|=2,l.return=i,w.return=i,l.sibling=w,i.child=l,Ws(i,t.child,null,s),l=i.child,l.memoizedState=Zf(s),l.childLanes=Qf(t,M,s),i.memoizedState=Kf,i=Xo(null,l));else if(ls(i),Uh(w)){if(M=w.nextSibling&&w.nextSibling.dataset,M)var ne=M.dgst;M=ne,l=Error(a(419)),l.stack="",l.digest=M,No({value:l,source:null,stack:null}),i=$f(t,i,s)}else if(_n||yr(t,i,s,!1),M=(s&t.childLanes)!==0,_n||M){if(M=Kt,M!==null&&(l=lr(M,s),l!==0&&l!==G.retryLane))throw G.retryLane=l,Bs(t,l),ti(M,t,l),Yf;Nh(w)||Tc(),i=$f(t,i,s)}else Nh(w)?(i.flags|=192,i.child=t.child,i=null):(t=G.treeContext,Qt=Ti(w.nextSibling),Nn=i,Dt=!0,ns=null,bi=!1,t!==null&&Pm(i,t),i=Jf(i,l.children),i.flags|=4096);return i}return f?(cs(),w=l.fallback,f=i.mode,G=t.child,ne=G.sibling,l=ya(G,{mode:"hidden",children:l.children}),l.subtreeFlags=G.subtreeFlags&65011712,ne!==null?w=ya(ne,w):(w=Fs(w,f,s,null),w.flags|=2),w.return=i,l.return=i,l.sibling=w,i.child=l,Xo(null,l),l=i.child,w=t.child.memoizedState,w===null?w=Zf(s):(f=w.cachePool,f!==null?(G=mn._currentValue,f=f.parent!==G?{parent:G,pool:G}:f):f=Gm(),w={baseLanes:w.baseLanes|s,cachePool:f}),l.memoizedState=w,l.childLanes=Qf(t,M,s),i.memoizedState=Kf,Xo(t.child,l)):(ls(i),s=t.child,t=s.sibling,s=ya(s,{mode:"visible",children:l.children}),s.return=i,s.sibling=null,t!==null&&(M=i.deletions,M===null?(i.deletions=[t],i.flags|=16):M.push(t)),i.child=s,i.memoizedState=null,s)}function Jf(t,i){return i=gc({mode:"visible",children:i},t.mode),i.return=t,t.child=i}function gc(t,i){return t=li(22,t,null,i),t.lanes=0,t}function $f(t,i,s){return Ws(i,t.child,null,s),t=Jf(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function e0(t,i,s){t.lanes|=i;var l=t.alternate;l!==null&&(l.lanes|=i),pf(t.return,i,s)}function eh(t,i,s,l,f,m){var M=t.memoizedState;M===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:s,tailMode:f,treeForkCount:m}:(M.isBackwards=i,M.rendering=null,M.renderingStartTime=0,M.last=l,M.tail=s,M.tailMode=f,M.treeForkCount=m)}function t0(t,i,s){var l=i.pendingProps,f=l.revealOrder,m=l.tail;l=l.children;var M=ln.current,w=(M&2)!==0;if(w?(M=M&1|2,i.flags|=128):M&=1,he(ln,M),On(t,i,l,s),l=Dt?Lo:0,!w&&t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&e0(t,s,i);else if(t.tag===19)e0(t,s,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(f){case"forwards":for(s=i.child,f=null;s!==null;)t=s.alternate,t!==null&&ac(t)===null&&(f=s),s=s.sibling;s=f,s===null?(f=i.child,i.child=null):(f=s.sibling,s.sibling=null),eh(i,!1,f,s,m,l);break;case"backwards":case"unstable_legacy-backwards":for(s=null,f=i.child,i.child=null;f!==null;){if(t=f.alternate,t!==null&&ac(t)===null){i.child=f;break}t=f.sibling,f.sibling=s,s=f,f=t}eh(i,!0,s,null,m,l);break;case"together":eh(i,!1,null,null,void 0,l);break;default:i.memoizedState=null}return i.child}function Aa(t,i,s){if(t!==null&&(i.dependencies=t.dependencies),hs|=i.lanes,(s&i.childLanes)===0)if(t!==null){if(yr(t,i,s,!1),(s&i.childLanes)===0)return null}else return null;if(t!==null&&i.child!==t.child)throw Error(a(153));if(i.child!==null){for(t=i.child,s=ya(t,t.pendingProps),i.child=s,s.return=i;t.sibling!==null;)t=t.sibling,s=s.sibling=ya(t,t.pendingProps),s.return=i;s.sibling=null}return i.child}function th(t,i){return(t.lanes&i)!==0?!0:(t=t.dependencies,!!(t!==null&&Zl(t)))}function uS(t,i,s){switch(i.tag){case 3:Te(i,i.stateNode.containerInfo),as(i,mn,t.memoizedState.cache),zs();break;case 27:case 5:Qe(i);break;case 4:Te(i,i.stateNode.containerInfo);break;case 10:as(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,Af(i),null;break;case 13:var l=i.memoizedState;if(l!==null)return l.dehydrated!==null?(ls(i),i.flags|=128,null):(s&i.child.childLanes)!==0?$g(t,i,s):(ls(i),t=Aa(t,i,s),t!==null?t.sibling:null);ls(i);break;case 19:var f=(t.flags&128)!==0;if(l=(s&i.childLanes)!==0,l||(yr(t,i,s,!1),l=(s&i.childLanes)!==0),f){if(l)return t0(t,i,s);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),he(ln,ln.current),l)break;return null;case 22:return i.lanes=0,Yg(t,i,s,i.pendingProps);case 24:as(i,mn,t.memoizedState.cache)}return Aa(t,i,s)}function n0(t,i,s){if(t!==null)if(t.memoizedProps!==i.pendingProps)_n=!0;else{if(!th(t,s)&&(i.flags&128)===0)return _n=!1,uS(t,i,s);_n=(t.flags&131072)!==0}else _n=!1,Dt&&(i.flags&1048576)!==0&&Om(i,Lo,i.index);switch(i.lanes=0,i.tag){case 16:e:{var l=i.pendingProps;if(t=ks(i.elementType),i.type=t,typeof t=="function")rf(t)?(l=Ys(t,l),i.tag=1,i=Qg(null,i,t,l,s)):(i.tag=0,i=jf(null,i,t,l,s));else{if(t!=null){var f=t.$$typeof;if(f===C){i.tag=11,i=Xg(null,i,t,l,s);break e}else if(f===P){i.tag=14,i=Wg(null,i,t,l,s);break e}}throw i=re(t)||t,Error(a(306,i,""))}}return i;case 0:return jf(t,i,i.type,i.pendingProps,s);case 1:return l=i.type,f=Ys(l,i.pendingProps),Qg(t,i,l,f,s);case 3:e:{if(Te(i,i.stateNode.containerInfo),t===null)throw Error(a(387));l=i.pendingProps;var m=i.memoizedState;f=m.element,Sf(t,i),zo(i,l,null,s);var M=i.memoizedState;if(l=M.cache,as(i,mn,l),l!==m.cache&&mf(i,[mn],s,!0),Fo(),l=M.element,m.isDehydrated)if(m={element:l,isDehydrated:!1,cache:M.cache},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){i=Jg(t,i,l,s);break e}else if(l!==f){f=yi(Error(a(424)),i),No(f),i=Jg(t,i,l,s);break e}else{switch(t=i.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Qt=Ti(t.firstChild),Nn=i,Dt=!0,ns=null,bi=!0,s=Ym(i,null,l,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling}else{if(zs(),l===f){i=Aa(t,i,s);break e}On(t,i,l,s)}i=i.child}return i;case 26:return mc(t,i),t===null?(s=d_(i.type,null,i.pendingProps,null))?i.memoizedState=s:Dt||(s=i.type,t=i.pendingProps,l=Nc(ie.current).createElement(s),l[hn]=i,l[yn]=t,Pn(l,s,t),W(l),i.stateNode=l):i.memoizedState=d_(i.type,t.memoizedProps,i.pendingProps,t.memoizedState),null;case 27:return Qe(i),t===null&&Dt&&(l=i.stateNode=u_(i.type,i.pendingProps,ie.current),Nn=i,bi=!0,f=Qt,_s(i.type)?(Oh=f,Qt=Ti(l.firstChild)):Qt=f),On(t,i,i.pendingProps.children,s),mc(t,i),t===null&&(i.flags|=4194304),i.child;case 5:return t===null&&Dt&&((f=l=Qt)&&(l=HS(l,i.type,i.pendingProps,bi),l!==null?(i.stateNode=l,Nn=i,Qt=Ti(l.firstChild),bi=!1,f=!0):f=!1),f||is(i)),Qe(i),f=i.type,m=i.pendingProps,M=t!==null?t.memoizedProps:null,l=m.children,Ch(f,m)?l=null:M!==null&&Ch(f,M)&&(i.flags|=32),i.memoizedState!==null&&(f=wf(t,i,tS,null,null,s),sl._currentValue=f),mc(t,i),On(t,i,l,s),i.child;case 6:return t===null&&Dt&&((t=s=Qt)&&(s=GS(s,i.pendingProps,bi),s!==null?(i.stateNode=s,Nn=i,Qt=null,t=!0):t=!1),t||is(i)),null;case 13:return $g(t,i,s);case 4:return Te(i,i.stateNode.containerInfo),l=i.pendingProps,t===null?i.child=Ws(i,null,l,s):On(t,i,l,s),i.child;case 11:return Xg(t,i,i.type,i.pendingProps,s);case 7:return On(t,i,i.pendingProps,s),i.child;case 8:return On(t,i,i.pendingProps.children,s),i.child;case 12:return On(t,i,i.pendingProps.children,s),i.child;case 10:return l=i.pendingProps,as(i,i.type,l.value),On(t,i,l.children,s),i.child;case 9:return f=i.type._context,l=i.pendingProps.children,Gs(i),f=Un(f),l=l(f),i.flags|=1,On(t,i,l,s),i.child;case 14:return Wg(t,i,i.type,i.pendingProps,s);case 15:return qg(t,i,i.type,i.pendingProps,s);case 19:return t0(t,i,s);case 31:return cS(t,i,s);case 22:return Yg(t,i,s,i.pendingProps);case 24:return Gs(i),l=Un(mn),t===null?(f=vf(),f===null&&(f=Kt,m=gf(),f.pooledCache=m,m.refCount++,m!==null&&(f.pooledCacheLanes|=s),f=m),i.memoizedState={parent:l,cache:f},yf(i),as(i,mn,f)):((t.lanes&s)!==0&&(Sf(t,i),zo(i,null,null,s),Fo()),f=t.memoizedState,m=i.memoizedState,f.parent!==l?(f={parent:l,cache:l},i.memoizedState=f,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=f),as(i,mn,l)):(l=m.cache,as(i,mn,l),l!==f.cache&&mf(i,[mn],s,!0))),On(t,i,i.pendingProps.children,s),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function Ra(t){t.flags|=4}function nh(t,i,s,l,f){if((i=(t.mode&32)!==0)&&(i=!1),i){if(t.flags|=16777216,(f&335544128)===f)if(t.stateNode.complete)t.flags|=8192;else if(C0())t.flags|=8192;else throw Xs=ec,xf}else t.flags&=-16777217}function i0(t,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!v_(i))if(C0())t.flags|=8192;else throw Xs=ec,xf}function _c(t,i){i!==null&&(t.flags|=4),t.flags&16384&&(i=t.tag!==22?rt():536870912,t.lanes|=i,Nr|=i)}function Wo(t,i){if(!Dt)switch(t.tailMode){case"hidden":i=t.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function Jt(t){var i=t.alternate!==null&&t.alternate.child===t.child,s=0,l=0;if(i)for(var f=t.child;f!==null;)s|=f.lanes|f.childLanes,l|=f.subtreeFlags&65011712,l|=f.flags&65011712,f.return=t,f=f.sibling;else for(f=t.child;f!==null;)s|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=t,f=f.sibling;return t.subtreeFlags|=l,t.childLanes=s,i}function fS(t,i,s){var l=i.pendingProps;switch(uf(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Jt(i),null;case 1:return Jt(i),null;case 3:return s=i.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),ba(mn),Fe(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(t===null||t.child===null)&&(xr(i)?Ra(i):t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,hf())),Jt(i),null;case 26:var f=i.type,m=i.memoizedState;return t===null?(Ra(i),m!==null?(Jt(i),i0(i,m)):(Jt(i),nh(i,f,null,l,s))):m?m!==t.memoizedState?(Ra(i),Jt(i),i0(i,m)):(Jt(i),i.flags&=-16777217):(t=t.memoizedProps,t!==l&&Ra(i),Jt(i),nh(i,f,t,l,s)),null;case 27:if(Je(i),s=ie.current,f=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==l&&Ra(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return Jt(i),null}t=Re.current,xr(i)?Im(i):(t=u_(f,l,s),i.stateNode=t,Ra(i))}return Jt(i),null;case 5:if(Je(i),f=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==l&&Ra(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return Jt(i),null}if(m=Re.current,xr(i))Im(i);else{var M=Nc(ie.current);switch(m){case 1:m=M.createElementNS("http://www.w3.org/2000/svg",f);break;case 2:m=M.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;default:switch(f){case"svg":m=M.createElementNS("http://www.w3.org/2000/svg",f);break;case"math":m=M.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;case"script":m=M.createElement("div"),m.innerHTML="<script><\/script>",m=m.removeChild(m.firstChild);break;case"select":m=typeof l.is=="string"?M.createElement("select",{is:l.is}):M.createElement("select"),l.multiple?m.multiple=!0:l.size&&(m.size=l.size);break;default:m=typeof l.is=="string"?M.createElement(f,{is:l.is}):M.createElement(f)}}m[hn]=i,m[yn]=l;e:for(M=i.child;M!==null;){if(M.tag===5||M.tag===6)m.appendChild(M.stateNode);else if(M.tag!==4&&M.tag!==27&&M.child!==null){M.child.return=M,M=M.child;continue}if(M===i)break e;for(;M.sibling===null;){if(M.return===null||M.return===i)break e;M=M.return}M.sibling.return=M.return,M=M.sibling}i.stateNode=m;e:switch(Pn(m,f,l),f){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&Ra(i)}}return Jt(i),nh(i,i.type,t===null?null:t.memoizedProps,i.pendingProps,s),null;case 6:if(t&&i.stateNode!=null)t.memoizedProps!==l&&Ra(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(a(166));if(t=ie.current,xr(i)){if(t=i.stateNode,s=i.memoizedProps,l=null,f=Nn,f!==null)switch(f.tag){case 27:case 5:l=f.memoizedProps}t[hn]=i,t=!!(t.nodeValue===s||l!==null&&l.suppressHydrationWarning===!0||$0(t.nodeValue,s)),t||is(i,!0)}else t=Nc(t).createTextNode(l),t[hn]=i,i.stateNode=t}return Jt(i),null;case 31:if(s=i.memoizedState,t===null||t.memoizedState!==null){if(l=xr(i),s!==null){if(t===null){if(!l)throw Error(a(318));if(t=i.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(557));t[hn]=i}else zs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Jt(i),t=!1}else s=hf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=s),t=!0;if(!t)return i.flags&256?(ui(i),i):(ui(i),null);if((i.flags&128)!==0)throw Error(a(558))}return Jt(i),null;case 13:if(l=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(f=xr(i),l!==null&&l.dehydrated!==null){if(t===null){if(!f)throw Error(a(318));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(a(317));f[hn]=i}else zs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Jt(i),f=!1}else f=hf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=f),f=!0;if(!f)return i.flags&256?(ui(i),i):(ui(i),null)}return ui(i),(i.flags&128)!==0?(i.lanes=s,i):(s=l!==null,t=t!==null&&t.memoizedState!==null,s&&(l=i.child,f=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(f=l.alternate.memoizedState.cachePool.pool),m=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(m=l.memoizedState.cachePool.pool),m!==f&&(l.flags|=2048)),s!==t&&s&&(i.child.flags|=8192),_c(i,i.updateQueue),Jt(i),null);case 4:return Fe(),t===null&&Eh(i.stateNode.containerInfo),Jt(i),null;case 10:return ba(i.type),Jt(i),null;case 19:if(Y(ln),l=i.memoizedState,l===null)return Jt(i),null;if(f=(i.flags&128)!==0,m=l.rendering,m===null)if(f)Wo(l,!1);else{if(on!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(m=ac(t),m!==null){for(i.flags|=128,Wo(l,!1),t=m.updateQueue,i.updateQueue=t,_c(i,t),i.subtreeFlags=0,t=s,s=i.child;s!==null;)Lm(s,t),s=s.sibling;return he(ln,ln.current&1|2),Dt&&Sa(i,l.treeForkCount),i.child}t=t.sibling}l.tail!==null&&E()>Mc&&(i.flags|=128,f=!0,Wo(l,!1),i.lanes=4194304)}else{if(!f)if(t=ac(m),t!==null){if(i.flags|=128,f=!0,t=t.updateQueue,i.updateQueue=t,_c(i,t),Wo(l,!0),l.tail===null&&l.tailMode==="hidden"&&!m.alternate&&!Dt)return Jt(i),null}else 2*E()-l.renderingStartTime>Mc&&s!==536870912&&(i.flags|=128,f=!0,Wo(l,!1),i.lanes=4194304);l.isBackwards?(m.sibling=i.child,i.child=m):(t=l.last,t!==null?t.sibling=m:i.child=m,l.last=m)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=E(),t.sibling=null,s=ln.current,he(ln,f?s&1|2:s&1),Dt&&Sa(i,l.treeForkCount),t):(Jt(i),null);case 22:case 23:return ui(i),Tf(),l=i.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(s&536870912)!==0&&(i.flags&128)===0&&(Jt(i),i.subtreeFlags&6&&(i.flags|=8192)):Jt(i),s=i.updateQueue,s!==null&&_c(i,s.retryQueue),s=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==s&&(i.flags|=2048),t!==null&&Y(Vs),null;case 24:return s=null,t!==null&&(s=t.memoizedState.cache),i.memoizedState.cache!==s&&(i.flags|=2048),ba(mn),Jt(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function hS(t,i){switch(uf(i),i.tag){case 1:return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return ba(mn),Fe(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 26:case 27:case 5:return Je(i),null;case 31:if(i.memoizedState!==null){if(ui(i),i.alternate===null)throw Error(a(340));zs()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 13:if(ui(i),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(a(340));zs()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Y(ln),null;case 4:return Fe(),null;case 10:return ba(i.type),null;case 22:case 23:return ui(i),Tf(),t!==null&&Y(Vs),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 24:return ba(mn),null;case 25:return null;default:return null}}function a0(t,i){switch(uf(i),i.tag){case 3:ba(mn),Fe();break;case 26:case 27:case 5:Je(i);break;case 4:Fe();break;case 31:i.memoizedState!==null&&ui(i);break;case 13:ui(i);break;case 19:Y(ln);break;case 10:ba(i.type);break;case 22:case 23:ui(i),Tf(),t!==null&&Y(Vs);break;case 24:ba(mn)}}function qo(t,i){try{var s=i.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var f=l.next;s=f;do{if((s.tag&t)===t){l=void 0;var m=s.create,M=s.inst;l=m(),M.destroy=l}s=s.next}while(s!==f)}}catch(w){Gt(i,i.return,w)}}function us(t,i,s){try{var l=i.updateQueue,f=l!==null?l.lastEffect:null;if(f!==null){var m=f.next;l=m;do{if((l.tag&t)===t){var M=l.inst,w=M.destroy;if(w!==void 0){M.destroy=void 0,f=i;var G=s,ne=w;try{ne()}catch(me){Gt(f,G,me)}}}l=l.next}while(l!==m)}}catch(me){Gt(i,i.return,me)}}function s0(t){var i=t.updateQueue;if(i!==null){var s=t.stateNode;try{Km(i,s)}catch(l){Gt(t,t.return,l)}}}function r0(t,i,s){s.props=Ys(t.type,t.memoizedProps),s.state=t.memoizedState;try{s.componentWillUnmount()}catch(l){Gt(t,i,l)}}function Yo(t,i){try{var s=t.ref;if(s!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:l=t.stateNode;break;default:l=t.stateNode}typeof s=="function"?t.refCleanup=s(l):s.current=l}}catch(f){Gt(t,i,f)}}function $i(t,i){var s=t.ref,l=t.refCleanup;if(s!==null)if(typeof l=="function")try{l()}catch(f){Gt(t,i,f)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(f){Gt(t,i,f)}else s.current=null}function o0(t){var i=t.type,s=t.memoizedProps,l=t.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":s.autoFocus&&l.focus();break e;case"img":s.src?l.src=s.src:s.srcSet&&(l.srcset=s.srcSet)}}catch(f){Gt(t,t.return,f)}}function ih(t,i,s){try{var l=t.stateNode;OS(l,t.type,s,i),l[yn]=i}catch(f){Gt(t,t.return,f)}}function l0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&_s(t.type)||t.tag===4}function ah(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||l0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&_s(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function sh(t,i,s){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(t,i):(i=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,i.appendChild(t),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=va));else if(l!==4&&(l===27&&_s(t.type)&&(s=t.stateNode,i=null),t=t.child,t!==null))for(sh(t,i,s),t=t.sibling;t!==null;)sh(t,i,s),t=t.sibling}function vc(t,i,s){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?s.insertBefore(t,i):s.appendChild(t);else if(l!==4&&(l===27&&_s(t.type)&&(s=t.stateNode),t=t.child,t!==null))for(vc(t,i,s),t=t.sibling;t!==null;)vc(t,i,s),t=t.sibling}function c0(t){var i=t.stateNode,s=t.memoizedProps;try{for(var l=t.type,f=i.attributes;f.length;)i.removeAttributeNode(f[0]);Pn(i,l,s),i[hn]=t,i[yn]=s}catch(m){Gt(t,t.return,m)}}var wa=!1,vn=!1,rh=!1,u0=typeof WeakSet=="function"?WeakSet:Set,Dn=null;function dS(t,i){if(t=t.containerInfo,Rh=zc,t=Mm(t),Ju(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var f=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{s.nodeType,m.nodeType}catch{s=null;break e}var M=0,w=-1,G=-1,ne=0,me=0,Se=t,se=null;t:for(;;){for(var ue;Se!==s||f!==0&&Se.nodeType!==3||(w=M+f),Se!==m||l!==0&&Se.nodeType!==3||(G=M+l),Se.nodeType===3&&(M+=Se.nodeValue.length),(ue=Se.firstChild)!==null;)se=Se,Se=ue;for(;;){if(Se===t)break t;if(se===s&&++ne===f&&(w=M),se===m&&++me===l&&(G=M),(ue=Se.nextSibling)!==null)break;Se=se,se=Se.parentNode}Se=ue}s=w===-1||G===-1?null:{start:w,end:G}}else s=null}s=s||{start:0,end:0}}else s=null;for(wh={focusedElem:t,selectionRange:s},zc=!1,Dn=i;Dn!==null;)if(i=Dn,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,Dn=t;else for(;Dn!==null;){switch(i=Dn,m=i.alternate,t=i.flags,i.tag){case 0:if((t&4)!==0&&(t=i.updateQueue,t=t!==null?t.events:null,t!==null))for(s=0;s<t.length;s++)f=t[s],f.ref.impl=f.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&m!==null){t=void 0,s=i,f=m.memoizedProps,m=m.memoizedState,l=s.stateNode;try{var Ve=Ys(s.type,f);t=l.getSnapshotBeforeUpdate(Ve,m),l.__reactInternalSnapshotBeforeUpdate=t}catch(nt){Gt(s,s.return,nt)}}break;case 3:if((t&1024)!==0){if(t=i.stateNode.containerInfo,s=t.nodeType,s===9)Lh(t);else if(s===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Lh(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(a(163))}if(t=i.sibling,t!==null){t.return=i.return,Dn=t;break}Dn=i.return}}function f0(t,i,s){var l=s.flags;switch(s.tag){case 0:case 11:case 15:Da(t,s),l&4&&qo(5,s);break;case 1:if(Da(t,s),l&4)if(t=s.stateNode,i===null)try{t.componentDidMount()}catch(M){Gt(s,s.return,M)}else{var f=Ys(s.type,i.memoizedProps);i=i.memoizedState;try{t.componentDidUpdate(f,i,t.__reactInternalSnapshotBeforeUpdate)}catch(M){Gt(s,s.return,M)}}l&64&&s0(s),l&512&&Yo(s,s.return);break;case 3:if(Da(t,s),l&64&&(t=s.updateQueue,t!==null)){if(i=null,s.child!==null)switch(s.child.tag){case 27:case 5:i=s.child.stateNode;break;case 1:i=s.child.stateNode}try{Km(t,i)}catch(M){Gt(s,s.return,M)}}break;case 27:i===null&&l&4&&c0(s);case 26:case 5:Da(t,s),i===null&&l&4&&o0(s),l&512&&Yo(s,s.return);break;case 12:Da(t,s);break;case 31:Da(t,s),l&4&&p0(t,s);break;case 13:Da(t,s),l&4&&m0(t,s),l&64&&(t=s.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(s=MS.bind(null,s),VS(t,s))));break;case 22:if(l=s.memoizedState!==null||wa,!l){i=i!==null&&i.memoizedState!==null||vn,f=wa;var m=vn;wa=l,(vn=i)&&!m?La(t,s,(s.subtreeFlags&8772)!==0):Da(t,s),wa=f,vn=m}break;case 30:break;default:Da(t,s)}}function h0(t){var i=t.alternate;i!==null&&(t.alternate=null,h0(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&So(i)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var an=null,Qn=!1;function Ca(t,i,s){for(s=s.child;s!==null;)d0(t,i,s),s=s.sibling}function d0(t,i,s){if(be&&typeof be.onCommitFiberUnmount=="function")try{be.onCommitFiberUnmount(Ae,s)}catch{}switch(s.tag){case 26:vn||$i(s,i),Ca(t,i,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:vn||$i(s,i);var l=an,f=Qn;_s(s.type)&&(an=s.stateNode,Qn=!1),Ca(t,i,s),nl(s.stateNode),an=l,Qn=f;break;case 5:vn||$i(s,i);case 6:if(l=an,f=Qn,an=null,Ca(t,i,s),an=l,Qn=f,an!==null)if(Qn)try{(an.nodeType===9?an.body:an.nodeName==="HTML"?an.ownerDocument.body:an).removeChild(s.stateNode)}catch(m){Gt(s,i,m)}else try{an.removeChild(s.stateNode)}catch(m){Gt(s,i,m)}break;case 18:an!==null&&(Qn?(t=an,s_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,s.stateNode),Hr(t)):s_(an,s.stateNode));break;case 4:l=an,f=Qn,an=s.stateNode.containerInfo,Qn=!0,Ca(t,i,s),an=l,Qn=f;break;case 0:case 11:case 14:case 15:us(2,s,i),vn||us(4,s,i),Ca(t,i,s);break;case 1:vn||($i(s,i),l=s.stateNode,typeof l.componentWillUnmount=="function"&&r0(s,i,l)),Ca(t,i,s);break;case 21:Ca(t,i,s);break;case 22:vn=(l=vn)||s.memoizedState!==null,Ca(t,i,s),vn=l;break;default:Ca(t,i,s)}}function p0(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Hr(t)}catch(s){Gt(i,i.return,s)}}}function m0(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Hr(t)}catch(s){Gt(i,i.return,s)}}function pS(t){switch(t.tag){case 31:case 13:case 19:var i=t.stateNode;return i===null&&(i=t.stateNode=new u0),i;case 22:return t=t.stateNode,i=t._retryCache,i===null&&(i=t._retryCache=new u0),i;default:throw Error(a(435,t.tag))}}function xc(t,i){var s=pS(t);i.forEach(function(l){if(!s.has(l)){s.add(l);var f=bS.bind(null,t,l);l.then(f,f)}})}function Jn(t,i){var s=i.deletions;if(s!==null)for(var l=0;l<s.length;l++){var f=s[l],m=t,M=i,w=M;e:for(;w!==null;){switch(w.tag){case 27:if(_s(w.type)){an=w.stateNode,Qn=!1;break e}break;case 5:an=w.stateNode,Qn=!1;break e;case 3:case 4:an=w.stateNode.containerInfo,Qn=!0;break e}w=w.return}if(an===null)throw Error(a(160));d0(m,M,f),an=null,Qn=!1,m=f.alternate,m!==null&&(m.return=null),f.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)g0(i,t),i=i.sibling}var Fi=null;function g0(t,i){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Jn(i,t),$n(t),l&4&&(us(3,t,t.return),qo(3,t),us(5,t,t.return));break;case 1:Jn(i,t),$n(t),l&512&&(vn||s===null||$i(s,s.return)),l&64&&wa&&(t=t.updateQueue,t!==null&&(l=t.callbacks,l!==null&&(s=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=s===null?l:s.concat(l))));break;case 26:var f=Fi;if(Jn(i,t),$n(t),l&512&&(vn||s===null||$i(s,s.return)),l&4){var m=s!==null?s.memoizedState:null;if(l=t.memoizedState,s===null)if(l===null)if(t.stateNode===null){e:{l=t.type,s=t.memoizedProps,f=f.ownerDocument||f;t:switch(l){case"title":m=f.getElementsByTagName("title")[0],(!m||m[Ns]||m[hn]||m.namespaceURI==="http://www.w3.org/2000/svg"||m.hasAttribute("itemprop"))&&(m=f.createElement(l),f.head.insertBefore(m,f.querySelector("head > title"))),Pn(m,l,s),m[hn]=t,W(m),l=m;break e;case"link":var M=g_("link","href",f).get(l+(s.href||""));if(M){for(var w=0;w<M.length;w++)if(m=M[w],m.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&m.getAttribute("rel")===(s.rel==null?null:s.rel)&&m.getAttribute("title")===(s.title==null?null:s.title)&&m.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){M.splice(w,1);break t}}m=f.createElement(l),Pn(m,l,s),f.head.appendChild(m);break;case"meta":if(M=g_("meta","content",f).get(l+(s.content||""))){for(w=0;w<M.length;w++)if(m=M[w],m.getAttribute("content")===(s.content==null?null:""+s.content)&&m.getAttribute("name")===(s.name==null?null:s.name)&&m.getAttribute("property")===(s.property==null?null:s.property)&&m.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&m.getAttribute("charset")===(s.charSet==null?null:s.charSet)){M.splice(w,1);break t}}m=f.createElement(l),Pn(m,l,s),f.head.appendChild(m);break;default:throw Error(a(468,l))}m[hn]=t,W(m),l=m}t.stateNode=l}else __(f,t.type,t.stateNode);else t.stateNode=m_(f,l,t.memoizedProps);else m!==l?(m===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):m.count--,l===null?__(f,t.type,t.stateNode):m_(f,l,t.memoizedProps)):l===null&&t.stateNode!==null&&ih(t,t.memoizedProps,s.memoizedProps)}break;case 27:Jn(i,t),$n(t),l&512&&(vn||s===null||$i(s,s.return)),s!==null&&l&4&&ih(t,t.memoizedProps,s.memoizedProps);break;case 5:if(Jn(i,t),$n(t),l&512&&(vn||s===null||$i(s,s.return)),t.flags&32){f=t.stateNode;try{Vn(f,"")}catch(Ve){Gt(t,t.return,Ve)}}l&4&&t.stateNode!=null&&(f=t.memoizedProps,ih(t,f,s!==null?s.memoizedProps:f)),l&1024&&(rh=!0);break;case 6:if(Jn(i,t),$n(t),l&4){if(t.stateNode===null)throw Error(a(162));l=t.memoizedProps,s=t.stateNode;try{s.nodeValue=l}catch(Ve){Gt(t,t.return,Ve)}}break;case 3:if(Pc=null,f=Fi,Fi=Uc(i.containerInfo),Jn(i,t),Fi=f,$n(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Hr(i.containerInfo)}catch(Ve){Gt(t,t.return,Ve)}rh&&(rh=!1,_0(t));break;case 4:l=Fi,Fi=Uc(t.stateNode.containerInfo),Jn(i,t),$n(t),Fi=l;break;case 12:Jn(i,t),$n(t);break;case 31:Jn(i,t),$n(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,xc(t,l)));break;case 13:Jn(i,t),$n(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Sc=E()),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,xc(t,l)));break;case 22:f=t.memoizedState!==null;var G=s!==null&&s.memoizedState!==null,ne=wa,me=vn;if(wa=ne||f,vn=me||G,Jn(i,t),vn=me,wa=ne,$n(t),l&8192)e:for(i=t.stateNode,i._visibility=f?i._visibility&-2:i._visibility|1,f&&(s===null||G||wa||vn||js(t)),s=null,i=t;;){if(i.tag===5||i.tag===26){if(s===null){G=s=i;try{if(m=G.stateNode,f)M=m.style,typeof M.setProperty=="function"?M.setProperty("display","none","important"):M.display="none";else{w=G.stateNode;var Se=G.memoizedProps.style,se=Se!=null&&Se.hasOwnProperty("display")?Se.display:null;w.style.display=se==null||typeof se=="boolean"?"":(""+se).trim()}}catch(Ve){Gt(G,G.return,Ve)}}}else if(i.tag===6){if(s===null){G=i;try{G.stateNode.nodeValue=f?"":G.memoizedProps}catch(Ve){Gt(G,G.return,Ve)}}}else if(i.tag===18){if(s===null){G=i;try{var ue=G.stateNode;f?r_(ue,!0):r_(G.stateNode,!1)}catch(Ve){Gt(G,G.return,Ve)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===t)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;s===i&&(s=null),i=i.return}s===i&&(s=null),i.sibling.return=i.return,i=i.sibling}l&4&&(l=t.updateQueue,l!==null&&(s=l.retryQueue,s!==null&&(l.retryQueue=null,xc(t,s))));break;case 19:Jn(i,t),$n(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,xc(t,l)));break;case 30:break;case 21:break;default:Jn(i,t),$n(t)}}function $n(t){var i=t.flags;if(i&2){try{for(var s,l=t.return;l!==null;){if(l0(l)){s=l;break}l=l.return}if(s==null)throw Error(a(160));switch(s.tag){case 27:var f=s.stateNode,m=ah(t);vc(t,m,f);break;case 5:var M=s.stateNode;s.flags&32&&(Vn(M,""),s.flags&=-33);var w=ah(t);vc(t,w,M);break;case 3:case 4:var G=s.stateNode.containerInfo,ne=ah(t);sh(t,ne,G);break;default:throw Error(a(161))}}catch(me){Gt(t,t.return,me)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function _0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var i=t;_0(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),t=t.sibling}}function Da(t,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)f0(t,i.alternate,i),i=i.sibling}function js(t){for(t=t.child;t!==null;){var i=t;switch(i.tag){case 0:case 11:case 14:case 15:us(4,i,i.return),js(i);break;case 1:$i(i,i.return);var s=i.stateNode;typeof s.componentWillUnmount=="function"&&r0(i,i.return,s),js(i);break;case 27:nl(i.stateNode);case 26:case 5:$i(i,i.return),js(i);break;case 22:i.memoizedState===null&&js(i);break;case 30:js(i);break;default:js(i)}t=t.sibling}}function La(t,i,s){for(s=s&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var l=i.alternate,f=t,m=i,M=m.flags;switch(m.tag){case 0:case 11:case 15:La(f,m,s),qo(4,m);break;case 1:if(La(f,m,s),l=m,f=l.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(ne){Gt(l,l.return,ne)}if(l=m,f=l.updateQueue,f!==null){var w=l.stateNode;try{var G=f.shared.hiddenCallbacks;if(G!==null)for(f.shared.hiddenCallbacks=null,f=0;f<G.length;f++)jm(G[f],w)}catch(ne){Gt(l,l.return,ne)}}s&&M&64&&s0(m),Yo(m,m.return);break;case 27:c0(m);case 26:case 5:La(f,m,s),s&&l===null&&M&4&&o0(m),Yo(m,m.return);break;case 12:La(f,m,s);break;case 31:La(f,m,s),s&&M&4&&p0(f,m);break;case 13:La(f,m,s),s&&M&4&&m0(f,m);break;case 22:m.memoizedState===null&&La(f,m,s),Yo(m,m.return);break;case 30:break;default:La(f,m,s)}i=i.sibling}}function oh(t,i){var s=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),t=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(t=i.memoizedState.cachePool.pool),t!==s&&(t!=null&&t.refCount++,s!=null&&Uo(s))}function lh(t,i){t=null,i.alternate!==null&&(t=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==t&&(i.refCount++,t!=null&&Uo(t))}function zi(t,i,s,l){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)v0(t,i,s,l),i=i.sibling}function v0(t,i,s,l){var f=i.flags;switch(i.tag){case 0:case 11:case 15:zi(t,i,s,l),f&2048&&qo(9,i);break;case 1:zi(t,i,s,l);break;case 3:zi(t,i,s,l),f&2048&&(t=null,i.alternate!==null&&(t=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==t&&(i.refCount++,t!=null&&Uo(t)));break;case 12:if(f&2048){zi(t,i,s,l),t=i.stateNode;try{var m=i.memoizedProps,M=m.id,w=m.onPostCommit;typeof w=="function"&&w(M,i.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(G){Gt(i,i.return,G)}}else zi(t,i,s,l);break;case 31:zi(t,i,s,l);break;case 13:zi(t,i,s,l);break;case 23:break;case 22:m=i.stateNode,M=i.alternate,i.memoizedState!==null?m._visibility&2?zi(t,i,s,l):jo(t,i):m._visibility&2?zi(t,i,s,l):(m._visibility|=2,Cr(t,i,s,l,(i.subtreeFlags&10256)!==0||!1)),f&2048&&oh(M,i);break;case 24:zi(t,i,s,l),f&2048&&lh(i.alternate,i);break;default:zi(t,i,s,l)}}function Cr(t,i,s,l,f){for(f=f&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var m=t,M=i,w=s,G=l,ne=M.flags;switch(M.tag){case 0:case 11:case 15:Cr(m,M,w,G,f),qo(8,M);break;case 23:break;case 22:var me=M.stateNode;M.memoizedState!==null?me._visibility&2?Cr(m,M,w,G,f):jo(m,M):(me._visibility|=2,Cr(m,M,w,G,f)),f&&ne&2048&&oh(M.alternate,M);break;case 24:Cr(m,M,w,G,f),f&&ne&2048&&lh(M.alternate,M);break;default:Cr(m,M,w,G,f)}i=i.sibling}}function jo(t,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var s=t,l=i,f=l.flags;switch(l.tag){case 22:jo(s,l),f&2048&&oh(l.alternate,l);break;case 24:jo(s,l),f&2048&&lh(l.alternate,l);break;default:jo(s,l)}i=i.sibling}}var Ko=8192;function Dr(t,i,s){if(t.subtreeFlags&Ko)for(t=t.child;t!==null;)x0(t,i,s),t=t.sibling}function x0(t,i,s){switch(t.tag){case 26:Dr(t,i,s),t.flags&Ko&&t.memoizedState!==null&&eM(s,Fi,t.memoizedState,t.memoizedProps);break;case 5:Dr(t,i,s);break;case 3:case 4:var l=Fi;Fi=Uc(t.stateNode.containerInfo),Dr(t,i,s),Fi=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=Ko,Ko=16777216,Dr(t,i,s),Ko=l):Dr(t,i,s));break;default:Dr(t,i,s)}}function y0(t){var i=t.alternate;if(i!==null&&(t=i.child,t!==null)){i.child=null;do i=t.sibling,t.sibling=null,t=i;while(t!==null)}}function Zo(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];Dn=l,M0(l,t)}y0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)S0(t),t=t.sibling}function S0(t){switch(t.tag){case 0:case 11:case 15:Zo(t),t.flags&2048&&us(9,t,t.return);break;case 3:Zo(t);break;case 12:Zo(t);break;case 22:var i=t.stateNode;t.memoizedState!==null&&i._visibility&2&&(t.return===null||t.return.tag!==13)?(i._visibility&=-3,yc(t)):Zo(t);break;default:Zo(t)}}function yc(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];Dn=l,M0(l,t)}y0(t)}for(t=t.child;t!==null;){switch(i=t,i.tag){case 0:case 11:case 15:us(8,i,i.return),yc(i);break;case 22:s=i.stateNode,s._visibility&2&&(s._visibility&=-3,yc(i));break;default:yc(i)}t=t.sibling}}function M0(t,i){for(;Dn!==null;){var s=Dn;switch(s.tag){case 0:case 11:case 15:us(8,s,i);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var l=s.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Uo(s.memoizedState.cache)}if(l=s.child,l!==null)l.return=s,Dn=l;else e:for(s=t;Dn!==null;){l=Dn;var f=l.sibling,m=l.return;if(h0(l),l===s){Dn=null;break e}if(f!==null){f.return=m,Dn=f;break e}Dn=m}}}var mS={getCacheForType:function(t){var i=Un(mn),s=i.data.get(t);return s===void 0&&(s=t(),i.data.set(t,s)),s},cacheSignal:function(){return Un(mn).controller.signal}},gS=typeof WeakMap=="function"?WeakMap:Map,Bt=0,Kt=null,Tt=null,wt=0,Ht=0,fi=null,fs=!1,Lr=!1,ch=!1,Na=0,on=0,hs=0,Ks=0,uh=0,hi=0,Nr=0,Qo=null,ei=null,fh=!1,Sc=0,b0=0,Mc=1/0,bc=null,ds=null,Mn=0,ps=null,Ur=null,Ua=0,hh=0,dh=null,E0=null,Jo=0,ph=null;function di(){return(Bt&2)!==0&&wt!==0?wt&-wt:B.T!==null?yh():Kn()}function T0(){if(hi===0)if((wt&536870912)===0||Dt){var t=Me;Me<<=1,(Me&3932160)===0&&(Me=262144),hi=t}else hi=536870912;return t=ci.current,t!==null&&(t.flags|=32),hi}function ti(t,i,s){(t===Kt&&(Ht===2||Ht===9)||t.cancelPendingCommit!==null)&&(Or(t,0),ms(t,wt,hi,!1)),wn(t,s),((Bt&2)===0||t!==Kt)&&(t===Kt&&((Bt&2)===0&&(Ks|=s),on===4&&ms(t,wt,hi,!1)),ea(t))}function A0(t,i,s){if((Bt&6)!==0)throw Error(a(327));var l=!s&&(i&127)===0&&(i&t.expiredLanes)===0||Pe(t,i),f=l?xS(t,i):gh(t,i,!0),m=l;do{if(f===0){Lr&&!l&&ms(t,i,0,!1);break}else{if(s=t.current.alternate,m&&!_S(s)){f=gh(t,i,!1),m=!1;continue}if(f===2){if(m=i,t.errorRecoveryDisabledLanes&m)var M=0;else M=t.pendingLanes&-536870913,M=M!==0?M:M&536870912?536870912:0;if(M!==0){i=M;e:{var w=t;f=Qo;var G=w.current.memoizedState.isDehydrated;if(G&&(Or(w,M).flags|=256),M=gh(w,M,!1),M!==2){if(ch&&!G){w.errorRecoveryDisabledLanes|=m,Ks|=m,f=4;break e}m=ei,ei=f,m!==null&&(ei===null?ei=m:ei.push.apply(ei,m))}f=M}if(m=!1,f!==2)continue}}if(f===1){Or(t,0),ms(t,i,0,!0);break}e:{switch(l=t,m=f,m){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:ms(l,i,hi,!fs);break e;case 2:ei=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(f=Sc+300-E(),10<f)){if(ms(l,i,hi,!fs),oe(l,0,!0)!==0)break e;Ua=i,l.timeoutHandle=i_(R0.bind(null,l,s,ei,bc,fh,i,hi,Ks,Nr,fs,m,"Throttled",-0,0),f);break e}R0(l,s,ei,bc,fh,i,hi,Ks,Nr,fs,m,null,-0,0)}}break}while(!0);ea(t)}function R0(t,i,s,l,f,m,M,w,G,ne,me,Se,se,ue){if(t.timeoutHandle=-1,Se=i.subtreeFlags,Se&8192||(Se&16785408)===16785408){Se={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:va},x0(i,m,Se);var Ve=(m&62914560)===m?Sc-E():(m&4194048)===m?b0-E():0;if(Ve=tM(Se,Ve),Ve!==null){Ua=m,t.cancelPendingCommit=Ve(P0.bind(null,t,i,m,s,l,f,M,w,G,me,Se,null,se,ue)),ms(t,m,M,!ne);return}}P0(t,i,m,s,l,f,M,w,G)}function _S(t){for(var i=t;;){var s=i.tag;if((s===0||s===11||s===15)&&i.flags&16384&&(s=i.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var l=0;l<s.length;l++){var f=s[l],m=f.getSnapshot;f=f.value;try{if(!oi(m(),f))return!1}catch{return!1}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function ms(t,i,s,l){i&=~uh,i&=~Ks,t.suspendedLanes|=i,t.pingedLanes&=~i,l&&(t.warmLanes|=i),l=t.expirationTimes;for(var f=i;0<f;){var m=31-Ue(f),M=1<<m;l[m]=-1,f&=~M}s!==0&&Ki(t,s,i)}function Ec(){return(Bt&6)===0?($o(0),!1):!0}function mh(){if(Tt!==null){if(Ht===0)var t=Tt.return;else t=Tt,Ma=Hs=null,Lf(t),Er=null,Po=0,t=Tt;for(;t!==null;)a0(t.alternate,t),t=t.return;Tt=null}}function Or(t,i){var s=t.timeoutHandle;s!==-1&&(t.timeoutHandle=-1,BS(s)),s=t.cancelPendingCommit,s!==null&&(t.cancelPendingCommit=null,s()),Ua=0,mh(),Kt=t,Tt=s=ya(t.current,null),wt=i,Ht=0,fi=null,fs=!1,Lr=Pe(t,i),ch=!1,Nr=hi=uh=Ks=hs=on=0,ei=Qo=null,fh=!1,(i&8)!==0&&(i|=i&32);var l=t.entangledLanes;if(l!==0)for(t=t.entanglements,l&=i;0<l;){var f=31-Ue(l),m=1<<f;i|=t[f],l&=~m}return Na=i,Wl(),s}function w0(t,i){pt=null,B.H=ko,i===br||i===$l?(i=Xm(),Ht=3):i===xf?(i=Xm(),Ht=4):Ht=i===Yf?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,fi=i,Tt===null&&(on=1,dc(t,yi(i,t.current)))}function C0(){var t=ci.current;return t===null?!0:(wt&4194048)===wt?Ei===null:(wt&62914560)===wt||(wt&536870912)!==0?t===Ei:!1}function D0(){var t=B.H;return B.H=ko,t===null?ko:t}function L0(){var t=B.A;return B.A=mS,t}function Tc(){on=4,fs||(wt&4194048)!==wt&&ci.current!==null||(Lr=!0),(hs&134217727)===0&&(Ks&134217727)===0||Kt===null||ms(Kt,wt,hi,!1)}function gh(t,i,s){var l=Bt;Bt|=2;var f=D0(),m=L0();(Kt!==t||wt!==i)&&(bc=null,Or(t,i)),i=!1;var M=on;e:do try{if(Ht!==0&&Tt!==null){var w=Tt,G=fi;switch(Ht){case 8:mh(),M=6;break e;case 3:case 2:case 9:case 6:ci.current===null&&(i=!0);var ne=Ht;if(Ht=0,fi=null,Pr(t,w,G,ne),s&&Lr){M=0;break e}break;default:ne=Ht,Ht=0,fi=null,Pr(t,w,G,ne)}}vS(),M=on;break}catch(me){w0(t,me)}while(!0);return i&&t.shellSuspendCounter++,Ma=Hs=null,Bt=l,B.H=f,B.A=m,Tt===null&&(Kt=null,wt=0,Wl()),M}function vS(){for(;Tt!==null;)N0(Tt)}function xS(t,i){var s=Bt;Bt|=2;var l=D0(),f=L0();Kt!==t||wt!==i?(bc=null,Mc=E()+500,Or(t,i)):Lr=Pe(t,i);e:do try{if(Ht!==0&&Tt!==null){i=Tt;var m=fi;t:switch(Ht){case 1:Ht=0,fi=null,Pr(t,i,m,1);break;case 2:case 9:if(Vm(m)){Ht=0,fi=null,U0(i);break}i=function(){Ht!==2&&Ht!==9||Kt!==t||(Ht=7),ea(t)},m.then(i,i);break e;case 3:Ht=7;break e;case 4:Ht=5;break e;case 7:Vm(m)?(Ht=0,fi=null,U0(i)):(Ht=0,fi=null,Pr(t,i,m,7));break;case 5:var M=null;switch(Tt.tag){case 26:M=Tt.memoizedState;case 5:case 27:var w=Tt;if(M?v_(M):w.stateNode.complete){Ht=0,fi=null;var G=w.sibling;if(G!==null)Tt=G;else{var ne=w.return;ne!==null?(Tt=ne,Ac(ne)):Tt=null}break t}}Ht=0,fi=null,Pr(t,i,m,5);break;case 6:Ht=0,fi=null,Pr(t,i,m,6);break;case 8:mh(),on=6;break e;default:throw Error(a(462))}}yS();break}catch(me){w0(t,me)}while(!0);return Ma=Hs=null,B.H=l,B.A=f,Bt=s,Tt!==null?0:(Kt=null,wt=0,Wl(),on)}function yS(){for(;Tt!==null&&!We();)N0(Tt)}function N0(t){var i=n0(t.alternate,t,Na);t.memoizedProps=t.pendingProps,i===null?Ac(t):Tt=i}function U0(t){var i=t,s=i.alternate;switch(i.tag){case 15:case 0:i=Zg(s,i,i.pendingProps,i.type,void 0,wt);break;case 11:i=Zg(s,i,i.pendingProps,i.type.render,i.ref,wt);break;case 5:Lf(i);default:a0(s,i),i=Tt=Lm(i,Na),i=n0(s,i,Na)}t.memoizedProps=t.pendingProps,i===null?Ac(t):Tt=i}function Pr(t,i,s,l){Ma=Hs=null,Lf(i),Er=null,Po=0;var f=i.return;try{if(lS(t,f,i,s,wt)){on=1,dc(t,yi(s,t.current)),Tt=null;return}}catch(m){if(f!==null)throw Tt=f,m;on=1,dc(t,yi(s,t.current)),Tt=null;return}i.flags&32768?(Dt||l===1?t=!0:Lr||(wt&536870912)!==0?t=!1:(fs=t=!0,(l===2||l===9||l===3||l===6)&&(l=ci.current,l!==null&&l.tag===13&&(l.flags|=16384))),O0(i,t)):Ac(i)}function Ac(t){var i=t;do{if((i.flags&32768)!==0){O0(i,fs);return}t=i.return;var s=fS(i.alternate,i,Na);if(s!==null){Tt=s;return}if(i=i.sibling,i!==null){Tt=i;return}Tt=i=t}while(i!==null);on===0&&(on=5)}function O0(t,i){do{var s=hS(t.alternate,t);if(s!==null){s.flags&=32767,Tt=s;return}if(s=t.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!i&&(t=t.sibling,t!==null)){Tt=t;return}Tt=t=s}while(t!==null);on=6,Tt=null}function P0(t,i,s,l,f,m,M,w,G){t.cancelPendingCommit=null;do Rc();while(Mn!==0);if((Bt&6)!==0)throw Error(a(327));if(i!==null){if(i===t.current)throw Error(a(177));if(m=i.lanes|i.childLanes,m|=af,In(t,s,m,M,w,G),t===Kt&&(Tt=Kt=null,wt=0),Ur=i,ps=t,Ua=s,hh=m,dh=f,E0=l,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,ES(fe,function(){return H0(),null})):(t.callbackNode=null,t.callbackPriority=0),l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=B.T,B.T=null,f=z.p,z.p=2,M=Bt,Bt|=4;try{dS(t,i,s)}finally{Bt=M,z.p=f,B.T=l}}Mn=1,I0(),B0(),F0()}}function I0(){if(Mn===1){Mn=0;var t=ps,i=Ur,s=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||s){s=B.T,B.T=null;var l=z.p;z.p=2;var f=Bt;Bt|=4;try{g0(i,t);var m=wh,M=Mm(t.containerInfo),w=m.focusedElem,G=m.selectionRange;if(M!==w&&w&&w.ownerDocument&&Sm(w.ownerDocument.documentElement,w)){if(G!==null&&Ju(w)){var ne=G.start,me=G.end;if(me===void 0&&(me=ne),"selectionStart"in w)w.selectionStart=ne,w.selectionEnd=Math.min(me,w.value.length);else{var Se=w.ownerDocument||document,se=Se&&Se.defaultView||window;if(se.getSelection){var ue=se.getSelection(),Ve=w.textContent.length,nt=Math.min(G.start,Ve),jt=G.end===void 0?nt:Math.min(G.end,Ve);!ue.extend&&nt>jt&&(M=jt,jt=nt,nt=M);var K=ym(w,nt),k=ym(w,jt);if(K&&k&&(ue.rangeCount!==1||ue.anchorNode!==K.node||ue.anchorOffset!==K.offset||ue.focusNode!==k.node||ue.focusOffset!==k.offset)){var te=Se.createRange();te.setStart(K.node,K.offset),ue.removeAllRanges(),nt>jt?(ue.addRange(te),ue.extend(k.node,k.offset)):(te.setEnd(k.node,k.offset),ue.addRange(te))}}}}for(Se=[],ue=w;ue=ue.parentNode;)ue.nodeType===1&&Se.push({element:ue,left:ue.scrollLeft,top:ue.scrollTop});for(typeof w.focus=="function"&&w.focus(),w=0;w<Se.length;w++){var ye=Se[w];ye.element.scrollLeft=ye.left,ye.element.scrollTop=ye.top}}zc=!!Rh,wh=Rh=null}finally{Bt=f,z.p=l,B.T=s}}t.current=i,Mn=2}}function B0(){if(Mn===2){Mn=0;var t=ps,i=Ur,s=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||s){s=B.T,B.T=null;var l=z.p;z.p=2;var f=Bt;Bt|=4;try{f0(t,i.alternate,i)}finally{Bt=f,z.p=l,B.T=s}}Mn=3}}function F0(){if(Mn===4||Mn===3){Mn=0,I();var t=ps,i=Ur,s=Ua,l=E0;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Mn=5:(Mn=0,Ur=ps=null,z0(t,t.pendingLanes));var f=t.pendingLanes;if(f===0&&(ds=null),Cn(s),i=i.stateNode,be&&typeof be.onCommitFiberRoot=="function")try{be.onCommitFiberRoot(Ae,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=B.T,f=z.p,z.p=2,B.T=null;try{for(var m=t.onRecoverableError,M=0;M<l.length;M++){var w=l[M];m(w.value,{componentStack:w.stack})}}finally{B.T=i,z.p=f}}(Ua&3)!==0&&Rc(),ea(t),f=t.pendingLanes,(s&261930)!==0&&(f&42)!==0?t===ph?Jo++:(Jo=0,ph=t):Jo=0,$o(0)}}function z0(t,i){(t.pooledCacheLanes&=i)===0&&(i=t.pooledCache,i!=null&&(t.pooledCache=null,Uo(i)))}function Rc(){return I0(),B0(),F0(),H0()}function H0(){if(Mn!==5)return!1;var t=ps,i=hh;hh=0;var s=Cn(Ua),l=B.T,f=z.p;try{z.p=32>s?32:s,B.T=null,s=dh,dh=null;var m=ps,M=Ua;if(Mn=0,Ur=ps=null,Ua=0,(Bt&6)!==0)throw Error(a(331));var w=Bt;if(Bt|=4,S0(m.current),v0(m,m.current,M,s),Bt=w,$o(0,!1),be&&typeof be.onPostCommitFiberRoot=="function")try{be.onPostCommitFiberRoot(Ae,m)}catch{}return!0}finally{z.p=f,B.T=l,z0(t,i)}}function G0(t,i,s){i=yi(s,i),i=qf(t.stateNode,i,2),t=os(t,i,2),t!==null&&(wn(t,2),ea(t))}function Gt(t,i,s){if(t.tag===3)G0(t,t,s);else for(;i!==null;){if(i.tag===3){G0(i,t,s);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(ds===null||!ds.has(l))){t=yi(s,t),s=Vg(2),l=os(i,s,2),l!==null&&(kg(s,l,i,t),wn(l,2),ea(l));break}}i=i.return}}function _h(t,i,s){var l=t.pingCache;if(l===null){l=t.pingCache=new gS;var f=new Set;l.set(i,f)}else f=l.get(i),f===void 0&&(f=new Set,l.set(i,f));f.has(s)||(ch=!0,f.add(s),t=SS.bind(null,t,i,s),i.then(t,t))}function SS(t,i,s){var l=t.pingCache;l!==null&&l.delete(i),t.pingedLanes|=t.suspendedLanes&s,t.warmLanes&=~s,Kt===t&&(wt&s)===s&&(on===4||on===3&&(wt&62914560)===wt&&300>E()-Sc?(Bt&2)===0&&Or(t,0):uh|=s,Nr===wt&&(Nr=0)),ea(t)}function V0(t,i){i===0&&(i=rt()),t=Bs(t,i),t!==null&&(wn(t,i),ea(t))}function MS(t){var i=t.memoizedState,s=0;i!==null&&(s=i.retryLane),V0(t,s)}function bS(t,i){var s=0;switch(t.tag){case 31:case 13:var l=t.stateNode,f=t.memoizedState;f!==null&&(s=f.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(i),V0(t,s)}function ES(t,i){return St(t,i)}var wc=null,Ir=null,vh=!1,Cc=!1,xh=!1,gs=0;function ea(t){t!==Ir&&t.next===null&&(Ir===null?wc=Ir=t:Ir=Ir.next=t),Cc=!0,vh||(vh=!0,AS())}function $o(t,i){if(!xh&&Cc){xh=!0;do for(var s=!1,l=wc;l!==null;){if(t!==0){var f=l.pendingLanes;if(f===0)var m=0;else{var M=l.suspendedLanes,w=l.pingedLanes;m=(1<<31-Ue(42|t)+1)-1,m&=f&~(M&~w),m=m&201326741?m&201326741|1:m?m|2:0}m!==0&&(s=!0,q0(l,m))}else m=wt,m=oe(l,l===Kt?m:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(m&3)===0||Pe(l,m)||(s=!0,q0(l,m));l=l.next}while(s);xh=!1}}function TS(){k0()}function k0(){Cc=vh=!1;var t=0;gs!==0&&IS()&&(t=gs);for(var i=E(),s=null,l=wc;l!==null;){var f=l.next,m=X0(l,i);m===0?(l.next=null,s===null?wc=f:s.next=f,f===null&&(Ir=s)):(s=l,(t!==0||(m&3)!==0)&&(Cc=!0)),l=f}Mn!==0&&Mn!==5||$o(t),gs!==0&&(gs=0)}function X0(t,i){for(var s=t.suspendedLanes,l=t.pingedLanes,f=t.expirationTimes,m=t.pendingLanes&-62914561;0<m;){var M=31-Ue(m),w=1<<M,G=f[M];G===-1?((w&s)===0||(w&l)!==0)&&(f[M]=Ke(w,i)):G<=i&&(t.expiredLanes|=w),m&=~w}if(i=Kt,s=wt,s=oe(t,t===i?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,s===0||t===i&&(Ht===2||Ht===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&Ut(l),t.callbackNode=null,t.callbackPriority=0;if((s&3)===0||Pe(t,s)){if(i=s&-s,i===t.callbackPriority)return i;switch(l!==null&&Ut(l),Cn(s)){case 2:case 8:s=ve;break;case 32:s=fe;break;case 268435456:s=Ce;break;default:s=fe}return l=W0.bind(null,t),s=St(s,l),t.callbackPriority=i,t.callbackNode=s,i}return l!==null&&l!==null&&Ut(l),t.callbackPriority=2,t.callbackNode=null,2}function W0(t,i){if(Mn!==0&&Mn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var s=t.callbackNode;if(Rc()&&t.callbackNode!==s)return null;var l=wt;return l=oe(t,t===Kt?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(A0(t,l,i),X0(t,E()),t.callbackNode!=null&&t.callbackNode===s?W0.bind(null,t):null)}function q0(t,i){if(Rc())return null;A0(t,i,!0)}function AS(){FS(function(){(Bt&6)!==0?St(_e,TS):k0()})}function yh(){if(gs===0){var t=Sr;t===0&&(t=de,de<<=1,(de&261888)===0&&(de=256)),gs=t}return gs}function Y0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Bl(""+t)}function j0(t,i){var s=i.ownerDocument.createElement("input");return s.name=i.name,s.value=i.value,t.id&&s.setAttribute("form",t.id),i.parentNode.insertBefore(s,i),t=new FormData(t),s.parentNode.removeChild(s),t}function RS(t,i,s,l,f){if(i==="submit"&&s&&s.stateNode===f){var m=Y0((f[yn]||null).action),M=l.submitter;M&&(i=(i=M[yn]||null)?Y0(i.formAction):M.getAttribute("formAction"),i!==null&&(m=i,M=null));var w=new Gl("action","action",null,l,f);t.push({event:w,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(gs!==0){var G=M?j0(f,M):new FormData(f);Hf(s,{pending:!0,data:G,method:f.method,action:m},null,G)}}else typeof m=="function"&&(w.preventDefault(),G=M?j0(f,M):new FormData(f),Hf(s,{pending:!0,data:G,method:f.method,action:m},m,G))},currentTarget:f}]})}}for(var Sh=0;Sh<nf.length;Sh++){var Mh=nf[Sh],wS=Mh.toLowerCase(),CS=Mh[0].toUpperCase()+Mh.slice(1);Bi(wS,"on"+CS)}Bi(Tm,"onAnimationEnd"),Bi(Am,"onAnimationIteration"),Bi(Rm,"onAnimationStart"),Bi("dblclick","onDoubleClick"),Bi("focusin","onFocus"),Bi("focusout","onBlur"),Bi(Wy,"onTransitionRun"),Bi(qy,"onTransitionStart"),Bi(Yy,"onTransitionCancel"),Bi(wm,"onTransitionEnd"),Ne("onMouseEnter",["mouseout","mouseover"]),Ne("onMouseLeave",["mouseout","mouseover"]),Ne("onPointerEnter",["pointerout","pointerover"]),Ne("onPointerLeave",["pointerout","pointerover"]),ee("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ee("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ee("onBeforeInput",["compositionend","keypress","textInput","paste"]),ee("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ee("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ee("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var el="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),DS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(el));function K0(t,i){i=(i&4)!==0;for(var s=0;s<t.length;s++){var l=t[s],f=l.event;l=l.listeners;e:{var m=void 0;if(i)for(var M=l.length-1;0<=M;M--){var w=l[M],G=w.instance,ne=w.currentTarget;if(w=w.listener,G!==m&&f.isPropagationStopped())break e;m=w,f.currentTarget=ne;try{m(f)}catch(me){Xl(me)}f.currentTarget=null,m=G}else for(M=0;M<l.length;M++){if(w=l[M],G=w.instance,ne=w.currentTarget,w=w.listener,G!==m&&f.isPropagationStopped())break e;m=w,f.currentTarget=ne;try{m(f)}catch(me){Xl(me)}f.currentTarget=null,m=G}}}}function At(t,i){var s=i[Qa];s===void 0&&(s=i[Qa]=new Set);var l=t+"__bubble";s.has(l)||(Z0(i,t,2,!1),s.add(l))}function bh(t,i,s){var l=0;i&&(l|=4),Z0(s,t,l,i)}var Dc="_reactListening"+Math.random().toString(36).slice(2);function Eh(t){if(!t[Dc]){t[Dc]=!0,le.forEach(function(s){s!=="selectionchange"&&(DS.has(s)||bh(s,!1,t),bh(s,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[Dc]||(i[Dc]=!0,bh("selectionchange",!1,i))}}function Z0(t,i,s,l){switch(T_(i)){case 2:var f=aM;break;case 8:f=sM;break;default:f=zh}s=f.bind(null,i,s,t),f=void 0,!ku||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),l?f!==void 0?t.addEventListener(i,s,{capture:!0,passive:f}):t.addEventListener(i,s,!0):f!==void 0?t.addEventListener(i,s,{passive:f}):t.addEventListener(i,s,!1)}function Th(t,i,s,l,f){var m=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var M=l.tag;if(M===3||M===4){var w=l.stateNode.containerInfo;if(w===f)break;if(M===4)for(M=l.return;M!==null;){var G=M.tag;if((G===3||G===4)&&M.stateNode.containerInfo===f)return;M=M.return}for(;w!==null;){if(M=Ja(w),M===null)return;if(G=M.tag,G===5||G===6||G===26||G===27){l=m=M;continue e}w=w.parentNode}}l=l.return}tm(function(){var ne=m,me=Gu(s),Se=[];e:{var se=Cm.get(t);if(se!==void 0){var ue=Gl,Ve=t;switch(t){case"keypress":if(zl(s)===0)break e;case"keydown":case"keyup":ue=by;break;case"focusin":Ve="focus",ue=Yu;break;case"focusout":Ve="blur",ue=Yu;break;case"beforeblur":case"afterblur":ue=Yu;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ue=am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ue=fy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ue=Ay;break;case Tm:case Am:case Rm:ue=py;break;case wm:ue=wy;break;case"scroll":case"scrollend":ue=cy;break;case"wheel":ue=Dy;break;case"copy":case"cut":case"paste":ue=gy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ue=rm;break;case"toggle":case"beforetoggle":ue=Ny}var nt=(i&4)!==0,jt=!nt&&(t==="scroll"||t==="scrollend"),K=nt?se!==null?se+"Capture":null:se;nt=[];for(var k=ne,te;k!==null;){var ye=k;if(te=ye.stateNode,ye=ye.tag,ye!==5&&ye!==26&&ye!==27||te===null||K===null||(ye=Mo(k,K),ye!=null&&nt.push(tl(k,ye,te))),jt)break;k=k.return}0<nt.length&&(se=new ue(se,Ve,null,s,me),Se.push({event:se,listeners:nt}))}}if((i&7)===0){e:{if(se=t==="mouseover"||t==="pointerover",ue=t==="mouseout"||t==="pointerout",se&&s!==Hu&&(Ve=s.relatedTarget||s.fromElement)&&(Ja(Ve)||Ve[ga]))break e;if((ue||se)&&(se=me.window===me?me:(se=me.ownerDocument)?se.defaultView||se.parentWindow:window,ue?(Ve=s.relatedTarget||s.toElement,ue=ne,Ve=Ve?Ja(Ve):null,Ve!==null&&(jt=c(Ve),nt=Ve.tag,Ve!==jt||nt!==5&&nt!==27&&nt!==6)&&(Ve=null)):(ue=null,Ve=ne),ue!==Ve)){if(nt=am,ye="onMouseLeave",K="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(nt=rm,ye="onPointerLeave",K="onPointerEnter",k="pointer"),jt=ue==null?se:Us(ue),te=Ve==null?se:Us(Ve),se=new nt(ye,k+"leave",ue,s,me),se.target=jt,se.relatedTarget=te,ye=null,Ja(me)===ne&&(nt=new nt(K,k+"enter",Ve,s,me),nt.target=te,nt.relatedTarget=jt,ye=nt),jt=ye,ue&&Ve)t:{for(nt=LS,K=ue,k=Ve,te=0,ye=K;ye;ye=nt(ye))te++;ye=0;for(var et=k;et;et=nt(et))ye++;for(;0<te-ye;)K=nt(K),te--;for(;0<ye-te;)k=nt(k),ye--;for(;te--;){if(K===k||k!==null&&K===k.alternate){nt=K;break t}K=nt(K),k=nt(k)}nt=null}else nt=null;ue!==null&&Q0(Se,se,ue,nt,!1),Ve!==null&&jt!==null&&Q0(Se,jt,Ve,nt,!0)}}e:{if(se=ne?Us(ne):window,ue=se.nodeName&&se.nodeName.toLowerCase(),ue==="select"||ue==="input"&&se.type==="file")var Pt=pm;else if(hm(se))if(mm)Pt=Vy;else{Pt=Hy;var je=zy}else ue=se.nodeName,!ue||ue.toLowerCase()!=="input"||se.type!=="checkbox"&&se.type!=="radio"?ne&&cr(ne.elementType)&&(Pt=pm):Pt=Gy;if(Pt&&(Pt=Pt(t,ne))){dm(Se,Pt,s,me);break e}je&&je(t,se,ne),t==="focusout"&&ne&&se.type==="number"&&ne.memoizedProps.value!=null&&Pi(se,"number",se.value)}switch(je=ne?Us(ne):window,t){case"focusin":(hm(je)||je.contentEditable==="true")&&(dr=je,$u=ne,Do=null);break;case"focusout":Do=$u=dr=null;break;case"mousedown":ef=!0;break;case"contextmenu":case"mouseup":case"dragend":ef=!1,bm(Se,s,me);break;case"selectionchange":if(Xy)break;case"keydown":case"keyup":bm(Se,s,me)}var gt;if(Ku)e:{switch(t){case"compositionstart":var Ct="onCompositionStart";break e;case"compositionend":Ct="onCompositionEnd";break e;case"compositionupdate":Ct="onCompositionUpdate";break e}Ct=void 0}else hr?um(t,s)&&(Ct="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(Ct="onCompositionStart");Ct&&(om&&s.locale!=="ko"&&(hr||Ct!=="onCompositionStart"?Ct==="onCompositionEnd"&&hr&&(gt=nm()):(es=me,Xu="value"in es?es.value:es.textContent,hr=!0)),je=Lc(ne,Ct),0<je.length&&(Ct=new sm(Ct,t,null,s,me),Se.push({event:Ct,listeners:je}),gt?Ct.data=gt:(gt=fm(s),gt!==null&&(Ct.data=gt)))),(gt=Oy?Py(t,s):Iy(t,s))&&(Ct=Lc(ne,"onBeforeInput"),0<Ct.length&&(je=new sm("onBeforeInput","beforeinput",null,s,me),Se.push({event:je,listeners:Ct}),je.data=gt)),RS(Se,t,ne,s,me)}K0(Se,i)})}function tl(t,i,s){return{instance:t,listener:i,currentTarget:s}}function Lc(t,i){for(var s=i+"Capture",l=[];t!==null;){var f=t,m=f.stateNode;if(f=f.tag,f!==5&&f!==26&&f!==27||m===null||(f=Mo(t,s),f!=null&&l.unshift(tl(t,f,m)),f=Mo(t,i),f!=null&&l.push(tl(t,f,m))),t.tag===3)return l;t=t.return}return[]}function LS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Q0(t,i,s,l,f){for(var m=i._reactName,M=[];s!==null&&s!==l;){var w=s,G=w.alternate,ne=w.stateNode;if(w=w.tag,G!==null&&G===l)break;w!==5&&w!==26&&w!==27||ne===null||(G=ne,f?(ne=Mo(s,m),ne!=null&&M.unshift(tl(s,ne,G))):f||(ne=Mo(s,m),ne!=null&&M.push(tl(s,ne,G)))),s=s.return}M.length!==0&&t.push({event:i,listeners:M})}var NS=/\r\n?/g,US=/\u0000|\uFFFD/g;function J0(t){return(typeof t=="string"?t:""+t).replace(NS,`
`).replace(US,"")}function $0(t,i){return i=J0(i),J0(t)===i}function Yt(t,i,s,l,f,m){switch(s){case"children":typeof l=="string"?i==="body"||i==="textarea"&&l===""||Vn(t,l):(typeof l=="number"||typeof l=="bigint")&&i!=="body"&&Vn(t,""+l);break;case"className":ut(t,"class",l);break;case"tabIndex":ut(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":ut(t,s,l);break;case"style":_a(t,l,m);break;case"data":if(i!=="object"){ut(t,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||s!=="href")){t.removeAttribute(s);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(s);break}l=Bl(""+l),t.setAttribute(s,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof m=="function"&&(s==="formAction"?(i!=="input"&&Yt(t,i,"name",f.name,f,null),Yt(t,i,"formEncType",f.formEncType,f,null),Yt(t,i,"formMethod",f.formMethod,f,null),Yt(t,i,"formTarget",f.formTarget,f,null)):(Yt(t,i,"encType",f.encType,f,null),Yt(t,i,"method",f.method,f,null),Yt(t,i,"target",f.target,f,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(s);break}l=Bl(""+l),t.setAttribute(s,l);break;case"onClick":l!=null&&(t.onclick=va);break;case"onScroll":l!=null&&At("scroll",t);break;case"onScrollEnd":l!=null&&At("scrollend",t);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(f.children!=null)throw Error(a(60));t.innerHTML=s}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}s=Bl(""+l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(s,""+l):t.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(s,""):t.removeAttribute(s);break;case"capture":case"download":l===!0?t.setAttribute(s,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(s,l):t.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(s,l):t.removeAttribute(s);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(s):t.setAttribute(s,l);break;case"popover":At("beforetoggle",t),At("toggle",t),at(t,"popover",l);break;case"xlinkActuate":Ge(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Ge(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Ge(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Ge(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Ge(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Ge(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Ge(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Ge(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Ge(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":at(t,"is",l);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=oy.get(s)||s,at(t,s,l))}}function Ah(t,i,s,l,f,m){switch(s){case"style":_a(t,l,m);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(f.children!=null)throw Error(a(60));t.innerHTML=s}}break;case"children":typeof l=="string"?Vn(t,l):(typeof l=="number"||typeof l=="bigint")&&Vn(t,""+l);break;case"onScroll":l!=null&&At("scroll",t);break;case"onScrollEnd":l!=null&&At("scrollend",t);break;case"onClick":l!=null&&(t.onclick=va);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ae.hasOwnProperty(s))e:{if(s[0]==="o"&&s[1]==="n"&&(f=s.endsWith("Capture"),i=s.slice(2,f?s.length-7:void 0),m=t[yn]||null,m=m!=null?m[s]:null,typeof m=="function"&&t.removeEventListener(i,m,f),typeof l=="function")){typeof m!="function"&&m!==null&&(s in t?t[s]=null:t.hasAttribute(s)&&t.removeAttribute(s)),t.addEventListener(i,l,f);break e}s in t?t[s]=l:l===!0?t.setAttribute(s,""):at(t,s,l)}}}function Pn(t,i,s){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":At("error",t),At("load",t);var l=!1,f=!1,m;for(m in s)if(s.hasOwnProperty(m)){var M=s[m];if(M!=null)switch(m){case"src":l=!0;break;case"srcSet":f=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Yt(t,i,m,M,s,null)}}f&&Yt(t,i,"srcSet",s.srcSet,s,null),l&&Yt(t,i,"src",s.src,s,null);return;case"input":At("invalid",t);var w=m=M=f=null,G=null,ne=null;for(l in s)if(s.hasOwnProperty(l)){var me=s[l];if(me!=null)switch(l){case"name":f=me;break;case"type":M=me;break;case"checked":G=me;break;case"defaultChecked":ne=me;break;case"value":m=me;break;case"defaultValue":w=me;break;case"children":case"dangerouslySetInnerHTML":if(me!=null)throw Error(a(137,i));break;default:Yt(t,i,l,me,s,null)}}si(t,m,w,G,ne,M,f,!1);return;case"select":At("invalid",t),l=M=m=null;for(f in s)if(s.hasOwnProperty(f)&&(w=s[f],w!=null))switch(f){case"value":m=w;break;case"defaultValue":M=w;break;case"multiple":l=w;default:Yt(t,i,f,w,s,null)}i=m,s=M,t.multiple=!!l,i!=null?ri(t,!!l,i,!1):s!=null&&ri(t,!!l,s,!0);return;case"textarea":At("invalid",t),m=f=l=null;for(M in s)if(s.hasOwnProperty(M)&&(w=s[M],w!=null))switch(M){case"value":l=w;break;case"defaultValue":f=w;break;case"children":m=w;break;case"dangerouslySetInnerHTML":if(w!=null)throw Error(a(91));break;default:Yt(t,i,M,w,s,null)}dn(t,l,f,m);return;case"option":for(G in s)if(s.hasOwnProperty(G)&&(l=s[G],l!=null))switch(G){case"selected":t.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Yt(t,i,G,l,s,null)}return;case"dialog":At("beforetoggle",t),At("toggle",t),At("cancel",t),At("close",t);break;case"iframe":case"object":At("load",t);break;case"video":case"audio":for(l=0;l<el.length;l++)At(el[l],t);break;case"image":At("error",t),At("load",t);break;case"details":At("toggle",t);break;case"embed":case"source":case"link":At("error",t),At("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ne in s)if(s.hasOwnProperty(ne)&&(l=s[ne],l!=null))switch(ne){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Yt(t,i,ne,l,s,null)}return;default:if(cr(i)){for(me in s)s.hasOwnProperty(me)&&(l=s[me],l!==void 0&&Ah(t,i,me,l,s,void 0));return}}for(w in s)s.hasOwnProperty(w)&&(l=s[w],l!=null&&Yt(t,i,w,l,s,null))}function OS(t,i,s,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var f=null,m=null,M=null,w=null,G=null,ne=null,me=null;for(ue in s){var Se=s[ue];if(s.hasOwnProperty(ue)&&Se!=null)switch(ue){case"checked":break;case"value":break;case"defaultValue":G=Se;default:l.hasOwnProperty(ue)||Yt(t,i,ue,null,l,Se)}}for(var se in l){var ue=l[se];if(Se=s[se],l.hasOwnProperty(se)&&(ue!=null||Se!=null))switch(se){case"type":m=ue;break;case"name":f=ue;break;case"checked":ne=ue;break;case"defaultChecked":me=ue;break;case"value":M=ue;break;case"defaultValue":w=ue;break;case"children":case"dangerouslySetInnerHTML":if(ue!=null)throw Error(a(137,i));break;default:ue!==Se&&Yt(t,i,se,ue,l,Se)}}Gn(t,M,w,G,ne,me,m,f);return;case"select":ue=M=w=se=null;for(m in s)if(G=s[m],s.hasOwnProperty(m)&&G!=null)switch(m){case"value":break;case"multiple":ue=G;default:l.hasOwnProperty(m)||Yt(t,i,m,null,l,G)}for(f in l)if(m=l[f],G=s[f],l.hasOwnProperty(f)&&(m!=null||G!=null))switch(f){case"value":se=m;break;case"defaultValue":w=m;break;case"multiple":M=m;default:m!==G&&Yt(t,i,f,m,l,G)}i=w,s=M,l=ue,se!=null?ri(t,!!s,se,!1):!!l!=!!s&&(i!=null?ri(t,!!s,i,!0):ri(t,!!s,s?[]:"",!1));return;case"textarea":ue=se=null;for(w in s)if(f=s[w],s.hasOwnProperty(w)&&f!=null&&!l.hasOwnProperty(w))switch(w){case"value":break;case"children":break;default:Yt(t,i,w,null,l,f)}for(M in l)if(f=l[M],m=s[M],l.hasOwnProperty(M)&&(f!=null||m!=null))switch(M){case"value":se=f;break;case"defaultValue":ue=f;break;case"children":break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(a(91));break;default:f!==m&&Yt(t,i,M,f,l,m)}Ft(t,se,ue);return;case"option":for(var Ve in s)if(se=s[Ve],s.hasOwnProperty(Ve)&&se!=null&&!l.hasOwnProperty(Ve))switch(Ve){case"selected":t.selected=!1;break;default:Yt(t,i,Ve,null,l,se)}for(G in l)if(se=l[G],ue=s[G],l.hasOwnProperty(G)&&se!==ue&&(se!=null||ue!=null))switch(G){case"selected":t.selected=se&&typeof se!="function"&&typeof se!="symbol";break;default:Yt(t,i,G,se,l,ue)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var nt in s)se=s[nt],s.hasOwnProperty(nt)&&se!=null&&!l.hasOwnProperty(nt)&&Yt(t,i,nt,null,l,se);for(ne in l)if(se=l[ne],ue=s[ne],l.hasOwnProperty(ne)&&se!==ue&&(se!=null||ue!=null))switch(ne){case"children":case"dangerouslySetInnerHTML":if(se!=null)throw Error(a(137,i));break;default:Yt(t,i,ne,se,l,ue)}return;default:if(cr(i)){for(var jt in s)se=s[jt],s.hasOwnProperty(jt)&&se!==void 0&&!l.hasOwnProperty(jt)&&Ah(t,i,jt,void 0,l,se);for(me in l)se=l[me],ue=s[me],!l.hasOwnProperty(me)||se===ue||se===void 0&&ue===void 0||Ah(t,i,me,se,l,ue);return}}for(var K in s)se=s[K],s.hasOwnProperty(K)&&se!=null&&!l.hasOwnProperty(K)&&Yt(t,i,K,null,l,se);for(Se in l)se=l[Se],ue=s[Se],!l.hasOwnProperty(Se)||se===ue||se==null&&ue==null||Yt(t,i,Se,se,l,ue)}function e_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function PS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,i=0,s=performance.getEntriesByType("resource"),l=0;l<s.length;l++){var f=s[l],m=f.transferSize,M=f.initiatorType,w=f.duration;if(m&&w&&e_(M)){for(M=0,w=f.responseEnd,l+=1;l<s.length;l++){var G=s[l],ne=G.startTime;if(ne>w)break;var me=G.transferSize,Se=G.initiatorType;me&&e_(Se)&&(G=G.responseEnd,M+=me*(G<w?1:(w-ne)/(G-ne)))}if(--l,i+=8*(m+M)/(f.duration/1e3),t++,10<t)break}}if(0<t)return i/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Rh=null,wh=null;function Nc(t){return t.nodeType===9?t:t.ownerDocument}function t_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function n_(t,i){if(t===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&i==="foreignObject"?0:t}function Ch(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Dh=null;function IS(){var t=window.event;return t&&t.type==="popstate"?t===Dh?!1:(Dh=t,!0):(Dh=null,!1)}var i_=typeof setTimeout=="function"?setTimeout:void 0,BS=typeof clearTimeout=="function"?clearTimeout:void 0,a_=typeof Promise=="function"?Promise:void 0,FS=typeof queueMicrotask=="function"?queueMicrotask:typeof a_<"u"?function(t){return a_.resolve(null).then(t).catch(zS)}:i_;function zS(t){setTimeout(function(){throw t})}function _s(t){return t==="head"}function s_(t,i){var s=i,l=0;do{var f=s.nextSibling;if(t.removeChild(s),f&&f.nodeType===8)if(s=f.data,s==="/$"||s==="/&"){if(l===0){t.removeChild(f),Hr(i);return}l--}else if(s==="$"||s==="$?"||s==="$~"||s==="$!"||s==="&")l++;else if(s==="html")nl(t.ownerDocument.documentElement);else if(s==="head"){s=t.ownerDocument.head,nl(s);for(var m=s.firstChild;m;){var M=m.nextSibling,w=m.nodeName;m[Ns]||w==="SCRIPT"||w==="STYLE"||w==="LINK"&&m.rel.toLowerCase()==="stylesheet"||s.removeChild(m),m=M}}else s==="body"&&nl(t.ownerDocument.body);s=f}while(s);Hr(i)}function r_(t,i){var s=t;t=0;do{var l=s.nextSibling;if(s.nodeType===1?i?(s._stashedDisplay=s.style.display,s.style.display="none"):(s.style.display=s._stashedDisplay||"",s.getAttribute("style")===""&&s.removeAttribute("style")):s.nodeType===3&&(i?(s._stashedText=s.nodeValue,s.nodeValue=""):s.nodeValue=s._stashedText||""),l&&l.nodeType===8)if(s=l.data,s==="/$"){if(t===0)break;t--}else s!=="$"&&s!=="$?"&&s!=="$~"&&s!=="$!"||t++;s=l}while(s)}function Lh(t){var i=t.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var s=i;switch(i=i.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":Lh(s),So(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}t.removeChild(s)}}function HS(t,i,s,l){for(;t.nodeType===1;){var f=s;if(t.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[Ns])switch(i){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(m=t.getAttribute("rel"),m==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(m!==f.rel||t.getAttribute("href")!==(f.href==null||f.href===""?null:f.href)||t.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin)||t.getAttribute("title")!==(f.title==null?null:f.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(m=t.getAttribute("src"),(m!==(f.src==null?null:f.src)||t.getAttribute("type")!==(f.type==null?null:f.type)||t.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin))&&m&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(i==="input"&&t.type==="hidden"){var m=f.name==null?null:""+f.name;if(f.type==="hidden"&&t.getAttribute("name")===m)return t}else return t;if(t=Ti(t.nextSibling),t===null)break}return null}function GS(t,i,s){if(i==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!s||(t=Ti(t.nextSibling),t===null))return null;return t}function o_(t,i){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=Ti(t.nextSibling),t===null))return null;return t}function Nh(t){return t.data==="$?"||t.data==="$~"}function Uh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function VS(t,i){var s=t.ownerDocument;if(t.data==="$~")t._reactRetry=i;else if(t.data!=="$?"||s.readyState!=="loading")i();else{var l=function(){i(),s.removeEventListener("DOMContentLoaded",l)};s.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function Ti(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return t}var Oh=null;function l_(t){t=t.nextSibling;for(var i=0;t;){if(t.nodeType===8){var s=t.data;if(s==="/$"||s==="/&"){if(i===0)return Ti(t.nextSibling);i--}else s!=="$"&&s!=="$!"&&s!=="$?"&&s!=="$~"&&s!=="&"||i++}t=t.nextSibling}return null}function c_(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"||s==="$~"||s==="&"){if(i===0)return t;i--}else s!=="/$"&&s!=="/&"||i++}t=t.previousSibling}return null}function u_(t,i,s){switch(i=Nc(s),t){case"html":if(t=i.documentElement,!t)throw Error(a(452));return t;case"head":if(t=i.head,!t)throw Error(a(453));return t;case"body":if(t=i.body,!t)throw Error(a(454));return t;default:throw Error(a(451))}}function nl(t){for(var i=t.attributes;i.length;)t.removeAttributeNode(i[0]);So(t)}var Ai=new Map,f_=new Set;function Uc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Oa=z.d;z.d={f:kS,r:XS,D:WS,C:qS,L:YS,m:jS,X:ZS,S:KS,M:QS};function kS(){var t=Oa.f(),i=Ec();return t||i}function XS(t){var i=$a(t);i!==null&&i.tag===5&&i.type==="form"?wg(i):Oa.r(t)}var Br=typeof document>"u"?null:document;function h_(t,i,s){var l=Br;if(l&&typeof i=="string"&&i){var f=ot(i);f='link[rel="'+t+'"][href="'+f+'"]',typeof s=="string"&&(f+='[crossorigin="'+s+'"]'),f_.has(f)||(f_.add(f),t={rel:t,crossOrigin:s,href:i},l.querySelector(f)===null&&(i=l.createElement("link"),Pn(i,"link",t),W(i),l.head.appendChild(i)))}}function WS(t){Oa.D(t),h_("dns-prefetch",t,null)}function qS(t,i){Oa.C(t,i),h_("preconnect",t,i)}function YS(t,i,s){Oa.L(t,i,s);var l=Br;if(l&&t&&i){var f='link[rel="preload"][as="'+ot(i)+'"]';i==="image"&&s&&s.imageSrcSet?(f+='[imagesrcset="'+ot(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(f+='[imagesizes="'+ot(s.imageSizes)+'"]')):f+='[href="'+ot(t)+'"]';var m=f;switch(i){case"style":m=Fr(t);break;case"script":m=zr(t)}Ai.has(m)||(t=v({rel:"preload",href:i==="image"&&s&&s.imageSrcSet?void 0:t,as:i},s),Ai.set(m,t),l.querySelector(f)!==null||i==="style"&&l.querySelector(il(m))||i==="script"&&l.querySelector(al(m))||(i=l.createElement("link"),Pn(i,"link",t),W(i),l.head.appendChild(i)))}}function jS(t,i){Oa.m(t,i);var s=Br;if(s&&t){var l=i&&typeof i.as=="string"?i.as:"script",f='link[rel="modulepreload"][as="'+ot(l)+'"][href="'+ot(t)+'"]',m=f;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":m=zr(t)}if(!Ai.has(m)&&(t=v({rel:"modulepreload",href:t},i),Ai.set(m,t),s.querySelector(f)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector(al(m)))return}l=s.createElement("link"),Pn(l,"link",t),W(l),s.head.appendChild(l)}}}function KS(t,i,s){Oa.S(t,i,s);var l=Br;if(l&&t){var f=D(l).hoistableStyles,m=Fr(t);i=i||"default";var M=f.get(m);if(!M){var w={loading:0,preload:null};if(M=l.querySelector(il(m)))w.loading=5;else{t=v({rel:"stylesheet",href:t,"data-precedence":i},s),(s=Ai.get(m))&&Ph(t,s);var G=M=l.createElement("link");W(G),Pn(G,"link",t),G._p=new Promise(function(ne,me){G.onload=ne,G.onerror=me}),G.addEventListener("load",function(){w.loading|=1}),G.addEventListener("error",function(){w.loading|=2}),w.loading|=4,Oc(M,i,l)}M={type:"stylesheet",instance:M,count:1,state:w},f.set(m,M)}}}function ZS(t,i){Oa.X(t,i);var s=Br;if(s&&t){var l=D(s).hoistableScripts,f=zr(t),m=l.get(f);m||(m=s.querySelector(al(f)),m||(t=v({src:t,async:!0},i),(i=Ai.get(f))&&Ih(t,i),m=s.createElement("script"),W(m),Pn(m,"link",t),s.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},l.set(f,m))}}function QS(t,i){Oa.M(t,i);var s=Br;if(s&&t){var l=D(s).hoistableScripts,f=zr(t),m=l.get(f);m||(m=s.querySelector(al(f)),m||(t=v({src:t,async:!0,type:"module"},i),(i=Ai.get(f))&&Ih(t,i),m=s.createElement("script"),W(m),Pn(m,"link",t),s.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},l.set(f,m))}}function d_(t,i,s,l){var f=(f=ie.current)?Uc(f):null;if(!f)throw Error(a(446));switch(t){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(i=Fr(s.href),s=D(f).hoistableStyles,l=s.get(i),l||(l={type:"style",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){t=Fr(s.href);var m=D(f).hoistableStyles,M=m.get(t);if(M||(f=f.ownerDocument||f,M={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},m.set(t,M),(m=f.querySelector(il(t)))&&!m._p&&(M.instance=m,M.state.loading=5),Ai.has(t)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},Ai.set(t,s),m||JS(f,t,s,M.state))),i&&l===null)throw Error(a(528,""));return M}if(i&&l!==null)throw Error(a(529,""));return null;case"script":return i=s.async,s=s.src,typeof s=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=zr(s),s=D(f).hoistableScripts,l=s.get(i),l||(l={type:"script",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,t))}}function Fr(t){return'href="'+ot(t)+'"'}function il(t){return'link[rel="stylesheet"]['+t+"]"}function p_(t){return v({},t,{"data-precedence":t.precedence,precedence:null})}function JS(t,i,s,l){t.querySelector('link[rel="preload"][as="style"]['+i+"]")?l.loading=1:(i=t.createElement("link"),l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2}),Pn(i,"link",s),W(i),t.head.appendChild(i))}function zr(t){return'[src="'+ot(t)+'"]'}function al(t){return"script[async]"+t}function m_(t,i,s){if(i.count++,i.instance===null)switch(i.type){case"style":var l=t.querySelector('style[data-href~="'+ot(s.href)+'"]');if(l)return i.instance=l,W(l),l;var f=v({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),W(l),Pn(l,"style",f),Oc(l,s.precedence,t),i.instance=l;case"stylesheet":f=Fr(s.href);var m=t.querySelector(il(f));if(m)return i.state.loading|=4,i.instance=m,W(m),m;l=p_(s),(f=Ai.get(f))&&Ph(l,f),m=(t.ownerDocument||t).createElement("link"),W(m);var M=m;return M._p=new Promise(function(w,G){M.onload=w,M.onerror=G}),Pn(m,"link",l),i.state.loading|=4,Oc(m,s.precedence,t),i.instance=m;case"script":return m=zr(s.src),(f=t.querySelector(al(m)))?(i.instance=f,W(f),f):(l=s,(f=Ai.get(m))&&(l=v({},s),Ih(l,f)),t=t.ownerDocument||t,f=t.createElement("script"),W(f),Pn(f,"link",l),t.head.appendChild(f),i.instance=f);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,Oc(l,s.precedence,t));return i.instance}function Oc(t,i,s){for(var l=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),f=l.length?l[l.length-1]:null,m=f,M=0;M<l.length;M++){var w=l[M];if(w.dataset.precedence===i)m=w;else if(m!==f)break}m?m.parentNode.insertBefore(t,m.nextSibling):(i=s.nodeType===9?s.head:s,i.insertBefore(t,i.firstChild))}function Ph(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.title==null&&(t.title=i.title)}function Ih(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.integrity==null&&(t.integrity=i.integrity)}var Pc=null;function g_(t,i,s){if(Pc===null){var l=new Map,f=Pc=new Map;f.set(s,l)}else f=Pc,l=f.get(s),l||(l=new Map,f.set(s,l));if(l.has(t))return l;for(l.set(t,null),s=s.getElementsByTagName(t),f=0;f<s.length;f++){var m=s[f];if(!(m[Ns]||m[hn]||t==="link"&&m.getAttribute("rel")==="stylesheet")&&m.namespaceURI!=="http://www.w3.org/2000/svg"){var M=m.getAttribute(i)||"";M=t+M;var w=l.get(M);w?w.push(m):l.set(M,[m])}}return l}function __(t,i,s){t=t.ownerDocument||t,t.head.insertBefore(s,i==="title"?t.querySelector("head > title"):null)}function $S(t,i,s){if(s===1||i.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return t=i.disabled,typeof i.precedence=="string"&&t==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function v_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function eM(t,i,s,l){if(s.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(s.state.loading&4)===0){if(s.instance===null){var f=Fr(l.href),m=i.querySelector(il(f));if(m){i=m._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(t.count++,t=Ic.bind(t),i.then(t,t)),s.state.loading|=4,s.instance=m,W(m);return}m=i.ownerDocument||i,l=p_(l),(f=Ai.get(f))&&Ph(l,f),m=m.createElement("link"),W(m);var M=m;M._p=new Promise(function(w,G){M.onload=w,M.onerror=G}),Pn(m,"link",l),s.instance=m}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(s,i),(i=s.state.preload)&&(s.state.loading&3)===0&&(t.count++,s=Ic.bind(t),i.addEventListener("load",s),i.addEventListener("error",s))}}var Bh=0;function tM(t,i){return t.stylesheets&&t.count===0&&Fc(t,t.stylesheets),0<t.count||0<t.imgCount?function(s){var l=setTimeout(function(){if(t.stylesheets&&Fc(t,t.stylesheets),t.unsuspend){var m=t.unsuspend;t.unsuspend=null,m()}},6e4+i);0<t.imgBytes&&Bh===0&&(Bh=62500*PS());var f=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Fc(t,t.stylesheets),t.unsuspend)){var m=t.unsuspend;t.unsuspend=null,m()}},(t.imgBytes>Bh?50:800)+i);return t.unsuspend=s,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(f)}}:null}function Ic(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Fc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Bc=null;function Fc(t,i){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Bc=new Map,i.forEach(nM,t),Bc=null,Ic.call(t))}function nM(t,i){if(!(i.state.loading&4)){var s=Bc.get(t);if(s)var l=s.get(null);else{s=new Map,Bc.set(t,s);for(var f=t.querySelectorAll("link[data-precedence],style[data-precedence]"),m=0;m<f.length;m++){var M=f[m];(M.nodeName==="LINK"||M.getAttribute("media")!=="not all")&&(s.set(M.dataset.precedence,M),l=M)}l&&s.set(null,l)}f=i.instance,M=f.getAttribute("data-precedence"),m=s.get(M)||l,m===l&&s.set(null,f),s.set(M,f),this.count++,l=Ic.bind(this),f.addEventListener("load",l),f.addEventListener("error",l),m?m.parentNode.insertBefore(f,m.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(f,t.firstChild)),i.state.loading|=4}}var sl={$$typeof:L,Provider:null,Consumer:null,_currentValue:ce,_currentValue2:ce,_threadCount:0};function iM(t,i,s,l,f,m,M,w,G){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bt(0),this.hiddenUpdates=bt(null),this.identifierPrefix=l,this.onUncaughtError=f,this.onCaughtError=m,this.onRecoverableError=M,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=G,this.incompleteTransitions=new Map}function x_(t,i,s,l,f,m,M,w,G,ne,me,Se){return t=new iM(t,i,s,M,G,ne,me,Se,w),i=1,m===!0&&(i|=24),m=li(3,null,null,i),t.current=m,m.stateNode=t,i=gf(),i.refCount++,t.pooledCache=i,i.refCount++,m.memoizedState={element:l,isDehydrated:s,cache:i},yf(m),t}function y_(t){return t?(t=gr,t):gr}function S_(t,i,s,l,f,m){f=y_(f),l.context===null?l.context=f:l.pendingContext=f,l=rs(i),l.payload={element:s},m=m===void 0?null:m,m!==null&&(l.callback=m),s=os(t,l,i),s!==null&&(ti(s,t,i),Bo(s,t,i))}function M_(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<i?s:i}}function Fh(t,i){M_(t,i),(t=t.alternate)&&M_(t,i)}function b_(t){if(t.tag===13||t.tag===31){var i=Bs(t,67108864);i!==null&&ti(i,t,67108864),Fh(t,67108864)}}function E_(t){if(t.tag===13||t.tag===31){var i=di();i=Ui(i);var s=Bs(t,i);s!==null&&ti(s,t,i),Fh(t,i)}}var zc=!0;function aM(t,i,s,l){var f=B.T;B.T=null;var m=z.p;try{z.p=2,zh(t,i,s,l)}finally{z.p=m,B.T=f}}function sM(t,i,s,l){var f=B.T;B.T=null;var m=z.p;try{z.p=8,zh(t,i,s,l)}finally{z.p=m,B.T=f}}function zh(t,i,s,l){if(zc){var f=Hh(l);if(f===null)Th(t,i,l,Hc,s),A_(t,l);else if(oM(f,t,i,s,l))l.stopPropagation();else if(A_(t,l),i&4&&-1<rM.indexOf(t)){for(;f!==null;){var m=$a(f);if(m!==null)switch(m.tag){case 3:if(m=m.stateNode,m.current.memoizedState.isDehydrated){var M=xe(m.pendingLanes);if(M!==0){var w=m;for(w.pendingLanes|=2,w.entangledLanes|=2;M;){var G=1<<31-Ue(M);w.entanglements[1]|=G,M&=~G}ea(m),(Bt&6)===0&&(Mc=E()+500,$o(0))}}break;case 31:case 13:w=Bs(m,2),w!==null&&ti(w,m,2),Ec(),Fh(m,2)}if(m=Hh(l),m===null&&Th(t,i,l,Hc,s),m===f)break;f=m}f!==null&&l.stopPropagation()}else Th(t,i,l,null,s)}}function Hh(t){return t=Gu(t),Gh(t)}var Hc=null;function Gh(t){if(Hc=null,t=Ja(t),t!==null){var i=c(t);if(i===null)t=null;else{var s=i.tag;if(s===13){if(t=u(i),t!==null)return t;t=null}else if(s===31){if(t=h(i),t!==null)return t;t=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null)}}return Hc=t,null}function T_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(q()){case _e:return 2;case ve:return 8;case fe:case He:return 32;case Ce:return 268435456;default:return 32}default:return 32}}var Vh=!1,vs=null,xs=null,ys=null,rl=new Map,ol=new Map,Ss=[],rM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function A_(t,i){switch(t){case"focusin":case"focusout":vs=null;break;case"dragenter":case"dragleave":xs=null;break;case"mouseover":case"mouseout":ys=null;break;case"pointerover":case"pointerout":rl.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ol.delete(i.pointerId)}}function ll(t,i,s,l,f,m){return t===null||t.nativeEvent!==m?(t={blockedOn:i,domEventName:s,eventSystemFlags:l,nativeEvent:m,targetContainers:[f]},i!==null&&(i=$a(i),i!==null&&b_(i)),t):(t.eventSystemFlags|=l,i=t.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),t)}function oM(t,i,s,l,f){switch(i){case"focusin":return vs=ll(vs,t,i,s,l,f),!0;case"dragenter":return xs=ll(xs,t,i,s,l,f),!0;case"mouseover":return ys=ll(ys,t,i,s,l,f),!0;case"pointerover":var m=f.pointerId;return rl.set(m,ll(rl.get(m)||null,t,i,s,l,f)),!0;case"gotpointercapture":return m=f.pointerId,ol.set(m,ll(ol.get(m)||null,t,i,s,l,f)),!0}return!1}function R_(t){var i=Ja(t.target);if(i!==null){var s=c(i);if(s!==null){if(i=s.tag,i===13){if(i=u(s),i!==null){t.blockedOn=i,Zi(t.priority,function(){E_(s)});return}}else if(i===31){if(i=h(s),i!==null){t.blockedOn=i,Zi(t.priority,function(){E_(s)});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Gc(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var s=Hh(t.nativeEvent);if(s===null){s=t.nativeEvent;var l=new s.constructor(s.type,s);Hu=l,s.target.dispatchEvent(l),Hu=null}else return i=$a(s),i!==null&&b_(i),t.blockedOn=s,!1;i.shift()}return!0}function w_(t,i,s){Gc(t)&&s.delete(i)}function lM(){Vh=!1,vs!==null&&Gc(vs)&&(vs=null),xs!==null&&Gc(xs)&&(xs=null),ys!==null&&Gc(ys)&&(ys=null),rl.forEach(w_),ol.forEach(w_)}function Vc(t,i){t.blockedOn===i&&(t.blockedOn=null,Vh||(Vh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,lM)))}var kc=null;function C_(t){kc!==t&&(kc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){kc===t&&(kc=null);for(var i=0;i<t.length;i+=3){var s=t[i],l=t[i+1],f=t[i+2];if(typeof l!="function"){if(Gh(l||s)===null)continue;break}var m=$a(s);m!==null&&(t.splice(i,3),i-=3,Hf(m,{pending:!0,data:f,method:s.method,action:l},l,f))}}))}function Hr(t){function i(G){return Vc(G,t)}vs!==null&&Vc(vs,t),xs!==null&&Vc(xs,t),ys!==null&&Vc(ys,t),rl.forEach(i),ol.forEach(i);for(var s=0;s<Ss.length;s++){var l=Ss[s];l.blockedOn===t&&(l.blockedOn=null)}for(;0<Ss.length&&(s=Ss[0],s.blockedOn===null);)R_(s),s.blockedOn===null&&Ss.shift();if(s=(t.ownerDocument||t).$$reactFormReplay,s!=null)for(l=0;l<s.length;l+=3){var f=s[l],m=s[l+1],M=f[yn]||null;if(typeof m=="function")M||C_(s);else if(M){var w=null;if(m&&m.hasAttribute("formAction")){if(f=m,M=m[yn]||null)w=M.formAction;else if(Gh(f)!==null)continue}else w=M.action;typeof w=="function"?s[l+1]=w:(s.splice(l,3),l-=3),C_(s)}}}function D_(){function t(m){m.canIntercept&&m.info==="react-transition"&&m.intercept({handler:function(){return new Promise(function(M){return f=M})},focusReset:"manual",scroll:"manual"})}function i(){f!==null&&(f(),f=null),l||setTimeout(s,20)}function s(){if(!l&&!navigation.transition){var m=navigation.currentEntry;m&&m.url!=null&&navigation.navigate(m.url,{state:m.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,f=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(s,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),f!==null&&(f(),f=null)}}}function kh(t){this._internalRoot=t}Xc.prototype.render=kh.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(a(409));var s=i.current,l=di();S_(s,l,t,i,null,null)},Xc.prototype.unmount=kh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;S_(t.current,2,null,t,null,null),Ec(),i[ga]=null}};function Xc(t){this._internalRoot=t}Xc.prototype.unstable_scheduleHydration=function(t){if(t){var i=Kn();t={blockedOn:null,target:t,priority:i};for(var s=0;s<Ss.length&&i!==0&&i<Ss[s].priority;s++);Ss.splice(s,0,t),s===0&&R_(t)}};var L_=e.version;if(L_!=="19.2.4")throw Error(a(527,L_,"19.2.4"));z.findDOMNode=function(t){var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(a(188)):(t=Object.keys(t).join(","),Error(a(268,t)));return t=d(i),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var cM={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wc.isDisabled&&Wc.supportsFiber)try{Ae=Wc.inject(cM),be=Wc}catch{}}return ul.createRoot=function(t,i){if(!r(t))throw Error(a(299));var s=!1,l="",f=Fg,m=zg,M=Hg;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(f=i.onUncaughtError),i.onCaughtError!==void 0&&(m=i.onCaughtError),i.onRecoverableError!==void 0&&(M=i.onRecoverableError)),i=x_(t,1,!1,null,null,s,l,null,f,m,M,D_),t[ga]=i.current,Eh(t),new kh(i)},ul.hydrateRoot=function(t,i,s){if(!r(t))throw Error(a(299));var l=!1,f="",m=Fg,M=zg,w=Hg,G=null;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(f=s.identifierPrefix),s.onUncaughtError!==void 0&&(m=s.onUncaughtError),s.onCaughtError!==void 0&&(M=s.onCaughtError),s.onRecoverableError!==void 0&&(w=s.onRecoverableError),s.formState!==void 0&&(G=s.formState)),i=x_(t,1,!0,i,s??null,l,f,G,m,M,w,D_),i.context=y_(null),s=i.current,l=di(),l=Ui(l),f=rs(l),f.callback=null,os(s,f,l),s=l,i.current.lanes=s,wn(i,s),ea(i),t[ga]=i.current,Eh(t),new Xc(i)},ul.version="19.2.4",ul}var G_;function xM(){if(G_)return qh.exports;G_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),qh.exports=vM(),qh.exports}var yM=xM();const hx=Xe.createContext(void 0);let Zh=null;function SM(){return Zh||(Zh=fetch("/api/tts",{method:"GET",cache:"no-store"}).then(o=>o.ok?o.json():{available:!1}).then(o=>o&&typeof o=="object"&&"available"in o?!!o.available:!1).catch(()=>!1)),Zh}function MM({children:o}){const[e,n]=Xe.useState(!1),[a,r]=Xe.useState("female"),[c,u]=Xe.useState("black"),[h,p]=Xe.useState(2),d=Xe.useRef([]);Xe.useEffect(()=>{if(typeof window>"u"||!("speechSynthesis"in window))return;const T=()=>{d.current=window.speechSynthesis.getVoices()};return T(),window.speechSynthesis.addEventListener("voiceschanged",T),()=>window.speechSynthesis.removeEventListener("voiceschanged",T)},[]),Xe.useEffect(()=>{const T={black:"#000000",red:"#EF4444",yellow:"#EAB308",green:"#22C55E",blue:"#3B82F6"},S=T[c]||T.black,y=`<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='${S}'><path d='M4 4l16 8-8 2-2 8z'/></svg>`,R=`<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='${S}'><path d='M7 2l10 10-4 1-1 4-5-15z'/></svg>`,L=`url("data:image/svg+xml,${encodeURIComponent(y)}") 0 0, auto`,C=`url("data:image/svg+xml,${encodeURIComponent(R)}") 6 0, pointer`,O="custom-cursor-style";let U=document.getElementById(O);return U||(U=document.createElement("style"),U.id=O,document.head.appendChild(U)),U.textContent=`
      * { cursor: ${L} !important; }
      a, button, [role="button"], input[type="submit"], input[type="button"], 
      input[type="checkbox"], input[type="radio"], select, label[for], 
      [onclick], [tabindex]:not([tabindex="-1"]) { cursor: ${C} !important; }
    `,()=>{U&&U.parentNode&&U.parentNode.removeChild(U)}},[c]),Xe.useEffect(()=>{try{const T=window.localStorage.getItem("focus2:dwellTime");if(T){const S=Number(T),y=Math.abs(S*2-Math.round(S*2))<1e-6;Number.isFinite(S)&&y&&S>=1&&S<=4&&p(S)}}catch{}},[]),Xe.useEffect(()=>{try{window.localStorage.setItem("focus2:dwellTime",String(h))}catch{}},[h]);const g=Xe.useRef(null),v=Xe.useRef(null),_=Xe.useCallback(()=>{const T=g.current;if(T){try{T.pause(),T.src=""}catch{}g.current=null}const S=v.current;if(S){try{URL.revokeObjectURL(S)}catch{}v.current=null}},[]);Xe.useEffect(()=>()=>_(),[_]),Xe.useEffect(()=>{const T=()=>{try{if(typeof window<"u"&&"speechSynthesis"in window){const S=new SpeechSynthesisUtterance(" ");S.volume=0,window.speechSynthesis.speak(S),window.speechSynthesis.cancel()}}catch{}window.removeEventListener("pointerdown",T,!0)};window.addEventListener("pointerdown",T,{capture:!0,once:!0})},[]);const x=Xe.useCallback((T,S)=>{if(typeof window>"u"||!("speechSynthesis"in window))return;const y=window.speechSynthesis;try{y.cancel(),y.paused&&y.resume()}catch{}const R=new SpeechSynthesisUtterance(T);R.lang="ko-KR";let L=d.current;L.length===0&&(L=y.getVoices(),d.current=L);const C=L.filter(O=>O.lang.toLowerCase().includes("ko"));if(C.length>0)if(S==="female"){const O=C.find(U=>U.name.toLowerCase().includes("female")||U.name.toLowerCase().includes("woman")||U.name.includes("여성")||U.name.includes("Yuna")||U.name.includes("Sora"))||C[0];R.voice=O}else{const O=C.find(U=>U.name.toLowerCase().includes("male")||U.name.toLowerCase().includes("man")||U.name.includes("남성")||U.name.includes("Jihun"))||C[C.length>1?1:0];R.voice=O}R.pitch=S==="female"?1.1:.9,R.rate=.9,R.volume=1;try{y.speak(R)}catch{}},[]),b=Xe.useCallback(T=>{if(typeof window>"u")return;const S=T.trim();if(S){_();try{window.speechSynthesis.cancel()}catch{}(async()=>{try{if(!await SM()){x(S,a);return}const R=await fetch("/api/tts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:S,voice:a})});if(!R.ok){x(S,a);return}const L=await R.blob(),C=URL.createObjectURL(L);v.current=C;const O=new Audio;g.current=O,O.src=C;const U=()=>{if(v.current===C){try{URL.revokeObjectURL(C)}catch{}v.current=null}g.current===O&&(g.current=null)};O.onended=U,O.onerror=()=>{U(),x(S,a)},await O.play()}catch{x(S,a)}})()}},[a,x,_]);return lt.jsx(hx.Provider,{value:{darkMode:e,setDarkMode:n,ttsVoice:a,setTtsVoice:r,pointerColor:c,setPointerColor:u,dwellTime:h,setDwellTime:p,speakText:b},children:o})}function dx(){const o=Xe.useContext(hx);if(o===void 0)throw new Error("useSettings must be used within a SettingsProvider");return o}var bM={};const V_=8765;function Np(o){if(typeof window>"u")return{x:0,y:0};try{const e=window.top;if(!e||window===e)return{x:o.x*window.innerWidth,y:o.y*window.innerHeight};const n=e.innerWidth,a=e.innerHeight,r=o.x*n,c=o.y*a,u=window.frameElement;if(!u)return{x:o.x*window.innerWidth,y:o.y*window.innerHeight};const h=u.getBoundingClientRect();return{x:r-h.left,y:c-h.top}}catch{return{x:o.x*window.innerWidth,y:o.y*window.innerHeight}}}const px=Xe.createContext(null);function EM(){const o=bM.NEXT_PUBLIC_GAZE_WS_URL;return o||(typeof window<"u"?`ws://${window.location.hostname}:${V_}`:`ws://localhost:${V_}`)}function TM({children:o,showOverlay:e=!0}){const[n,a]=Xe.useState(!1),[r,c]=Xe.useState(null),[u,h]=Xe.useState(!1),p=Xe.useRef(null),d=Xe.useRef(null),g=Xe.useRef(0),v=Xe.useCallback(S=>{const y=p.current;if(y&&y.readyState===WebSocket.OPEN)try{y.send(JSON.stringify(S))}catch{}},[]),_=Xe.useRef(!1);_.current=u;const x=Xe.useCallback(S=>{h(S),S&&c(null),v({type:"tracking_pause",paused:S})},[v]);Xe.useEffect(()=>{let S=!1;const y=()=>{if(S)return;const R=EM(),L=new WebSocket(R);p.current=L,L.onopen=()=>{if(!S&&(g.current=0,a(!0),_.current))try{L.send(JSON.stringify({type:"tracking_pause",paused:!0}))}catch{}},L.onclose=()=>{if(S)return;a(!1),p.current=null;const C=Math.min(5e3,500+g.current*400);g.current+=1,d.current=setTimeout(y,C)},L.onerror=()=>{},L.onmessage=C=>{try{const O=JSON.parse(String(C.data));if(O.type==="gaze"&&typeof O.x=="number"&&typeof O.y=="number"){if(_.current)return;const U=O.x,P=O.y;console.log("받은 y값:",P),c({x:U,y:P})}}catch{}}};return y(),()=>{S=!0,d.current&&clearTimeout(d.current);const R=p.current;p.current=null,R==null||R.close(),a(!1)}},[]);const b=Xe.useMemo(()=>({connected:n,normalizedGaze:r,eyeTrackingPaused:u,setEyeTrackingPaused:x,sendToGazeServer:v}),[n,r,u,x,v]),T=u?null:r;return lt.jsxs(px.Provider,{value:b,children:[o,e?lt.jsx(AM,{position:T}):null]})}function AM({position:o}){const{pointerColor:e,dwellTime:n}=dx(),[a,r]=Xe.useState(0),[c,u]=Xe.useState({visible:!1,cx:0,cy:0,size:64}),h=Xe.useRef(null),p=Xe.useRef(null),d=Xe.useRef(null),g=Xe.useRef(null),v=Math.max(200,Math.round((Number(n)||2)*1e3)),_=Xe.useMemo(()=>{const L={red:"#EF4444",yellow:"#EAB308",green:"#22C55E",blue:"#3B82F6",black:"#000000"};return L[e]??L.red},[e]),x=Xe.useMemo(()=>{const L=/^#?([0-9a-f]{6})$/i.exec(_);if(!L)return{r:5,g:102,b:255};const C=L[1],O=parseInt(C.slice(0,2),16),U=parseInt(C.slice(2,4),16),P=parseInt(C.slice(4,6),16);return{r:O,g:U,b:P}},[_]),b=30;if(Xe.useEffect(()=>{o||(h.current=null,d.current=null,p.current=null,r(0),u(L=>({...L,visible:!1})))},[o]),Xe.useEffect(()=>{if(!o)return;const L=P=>P.disabled===!0||P.getAttribute("aria-disabled")==="true"||P.getAttribute("disabled")!==null,C=P=>{if(!P||!(P instanceof HTMLElement))return null;const N=P.closest("button, a[href], input:not([type='hidden']), textarea, [contenteditable='true'], [role='button'], [onclick], [tabindex]:not([tabindex='-1']), label, [data-focus-target], [data-tts-utterance]");if(!(N instanceof HTMLElement)||L(N))return null;const $=N.getAttribute("data-tts-utterance");return $!==null&&$.trim()===""?null:N},O=(P,A)=>{const N=document.elementsFromPoint(P,A);for(const $ of N){if(!($ instanceof HTMLElement)||L($))continue;const H=$.getAttribute("data-tts-utterance");if(H!==null&&H.trim()!=="")return $}return null},U=P=>{const{x:A,y:N}=Np(o),$=Math.round(A),H=Math.round(N),Z=document.elementFromPoint($,H);if(Z instanceof Element&&Z.closest("[data-eye-mouse-ui]")){h.current=null,d.current=null,p.current=null,u(he=>({...he,visible:!1})),r(0),g.current=window.requestAnimationFrame(U);return}const j=O($,H)??C(Z);if(!j){h.current=null,d.current=null,p.current=null,u(he=>({...he,visible:!1})),r(0),g.current=window.requestAnimationFrame(U);return}const re=j.getBoundingClientRect(),J=re.left+re.width/2,B=re.top+re.height/2,z=j.getAttribute("data-home-button")==="true",ce=Math.max(44,Math.min(110,Math.max(re.width,re.height)*.78));if(u({visible:!0,cx:J,cy:B,size:z?110:ce}),h.current!==j&&(p.current=null,h.current=j,d.current=P,r(0)),p.current===j){r(0),g.current=window.requestAnimationFrame(U);return}const Ee=d.current??P,F=Math.max(0,P-Ee),Y=Math.max(0,Math.min(1,F/v));if(r(Y),Y>=1){p.current=j,d.current=null,r(0);try{const he=j.getAttribute("data-tts-utterance");if(he!==null&&he!=="")window.dispatchEvent(new CustomEvent("focus2:ttsDwell",{detail:{text:he}}));else{const Re=j.getAttribute("data-focus-target"),De=Re&&Re.trim()?document.querySelector(Re):null,ge=De??j.closest("input, textarea, [contenteditable='true']")??j;ge instanceof HTMLInputElement||ge instanceof HTMLTextAreaElement?(ge.focus(),window.dispatchEvent(new CustomEvent("focus2:openKeyboard",{detail:{element:ge}}))):ge instanceof HTMLElement&&ge.isContentEditable&&(ge.focus(),window.dispatchEvent(new CustomEvent("focus2:openKeyboard",{detail:{element:ge}}))),De instanceof HTMLElement?De.click():j.click(),(De instanceof HTMLElement?De:j).dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,view:window}))}}catch{}}g.current=window.requestAnimationFrame(U)};return g.current=window.requestAnimationFrame(U),()=>{g.current&&window.cancelAnimationFrame(g.current),g.current=null}},[o,v]),!o)return null;const T=Math.max(0,Math.min(1,a))*360,S=`conic-gradient(from -90deg, #000 0deg ${T}deg, transparent ${T}deg 360deg)`,y=`rgba(${x.r},${x.g},${x.b},0.14)`,R=`rgba(${x.r},${x.g},${x.b},0.55)`;return lt.jsxs(lt.Fragment,{children:[c.visible&&a>0&&lt.jsxs("div",{"aria-hidden":!0,className:"pointer-events-none fixed z-[99998]",style:{left:c.cx,top:c.cy,width:c.size,height:c.size,transform:"translate(-50%, -50%)"},children:[lt.jsx("div",{className:"absolute inset-0 rounded-full",style:{backgroundColor:y}}),lt.jsx("div",{className:"absolute inset-0 rounded-full",style:{backgroundColor:R,WebkitMaskImage:S,WebkitMaskRepeat:"no-repeat",WebkitMaskSize:"100% 100%",maskImage:S,maskRepeat:"no-repeat",maskSize:"100% 100%"}}),lt.jsx("div",{className:"absolute inset-0 rounded-full",style:{border:`3px solid rgba(${x.r},${x.g},${x.b},0.30)`,boxShadow:`0 0 0 1px rgba(${x.r},${x.g},${x.b},0.12) inset`}})]}),lt.jsxs("div",{"aria-hidden":!0,className:"pointer-events-none fixed z-[99999] -translate-x-1/2 -translate-y-1/2",style:{left:`${o.x*100}vw`,top:`${o.y*100}vh`,width:b,height:b},children:[lt.jsx("div",{className:"absolute inset-0 rounded-full shadow-[0_0_0_3px_rgba(255,255,255,0.95)]",style:{border:`3px solid ${_}`}}),lt.jsx("div",{className:"absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full",style:{width:12,height:12,backgroundColor:_,opacity:.9}})]})]})}function mx(){const o=Xe.useContext(px);if(!o)throw new Error("useGazeCursor must be used within GazeCursorProvider");return o}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Up="183",RM=0,k_=1,wM=2,yu=1,gx=2,Sl=3,qa=0,ii=1,Di=2,Xa=0,io=1,X_=2,W_=3,q_=4,CM=5,ar=100,DM=101,LM=102,NM=103,UM=104,OM=200,PM=201,IM=202,BM=203,Id=204,Bd=205,FM=206,zM=207,HM=208,GM=209,VM=210,kM=211,XM=212,WM=213,qM=214,Fd=0,zd=1,Hd=2,ro=3,Gd=4,Vd=5,kd=6,Xd=7,_x=0,YM=1,jM=2,oa=0,vx=1,xx=2,yx=3,Sx=4,Mx=5,bx=6,Ex=7,Y_="attached",KM="detached",Tx=300,or=301,oo=302,Qh=303,Jh=304,Ou=306,Ci=1e3,sa=1001,wu=1002,bn=1003,Ax=1004,Ml=1005,En=1006,Su=1007,Va=1008,_i=1009,Rx=1010,wx=1011,Rl=1012,Op=1013,ua=1014,Li=1015,Ya=1016,Pp=1017,Ip=1018,wl=1020,Cx=35902,Dx=35899,Lx=1021,Nx=1022,Ni=1023,ja=1026,rr=1027,Bp=1028,Fp=1029,lo=1030,zp=1031,Hp=1033,Mu=33776,bu=33777,Eu=33778,Tu=33779,Wd=35840,qd=35841,Yd=35842,jd=35843,Kd=36196,Zd=37492,Qd=37496,Jd=37488,$d=37489,ep=37490,tp=37491,np=37808,ip=37809,ap=37810,sp=37811,rp=37812,op=37813,lp=37814,cp=37815,up=37816,fp=37817,hp=37818,dp=37819,pp=37820,mp=37821,gp=36492,_p=36494,vp=36495,xp=36283,yp=36284,Sp=36285,Mp=36286,Cl=2300,Dl=2301,$h=2302,j_=2303,K_=2400,Z_=2401,Q_=2402,ZM=2500,QM=0,Ux=1,bp=2,JM=3200,Ox=0,$M=1,Ds="",un="srgb",jn="srgb-linear",Cu="linear",Vt="srgb",Gr=7680,J_=519,eb=512,tb=513,nb=514,Gp=515,ib=516,ab=517,Vp=518,sb=519,Ep=35044,$_="300 es",ra=2e3,Ll=2001;function rb(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function ob(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function Nl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function lb(){const o=Nl("canvas");return o.style.display="block",o}const ev={};function Du(...o){const e="THREE."+o.shift();console.log(e,...o)}function Px(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=o[1];n&&n.isStackTrace?o[0]+=" "+n.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function $e(...o){o=Px(o);const e="THREE."+o.shift();{const n=o[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...o)}}function it(...o){o=Px(o);const e="THREE."+o.shift();{const n=o[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...o)}}function Lu(...o){const e=o.join(" ");e in ev||(ev[e]=!0,$e(...o))}function cb(o,e,n){return new Promise(function(a,r){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:r();break;case o.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:a()}}setTimeout(c,n)})}const ub={[Fd]:zd,[Hd]:kd,[Gd]:Xd,[ro]:Vd,[zd]:Fd,[kd]:Hd,[Xd]:Gd,[Vd]:ro};class mo{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(n)===-1&&a[e].push(n)}hasEventListener(e,n){const a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(n)!==-1}removeEventListener(e,n){const a=this._listeners;if(a===void 0)return;const r=a[e];if(r!==void 0){const c=r.indexOf(n);c!==-1&&r.splice(c,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const a=n[e.type];if(a!==void 0){e.target=this;const r=a.slice(0);for(let c=0,u=r.length;c<u;c++)r[c].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tv=1234567;const El=Math.PI/180,co=180/Math.PI;function Yi(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[n&63|128]+Fn[n>>8&255]+"-"+Fn[n>>16&255]+Fn[n>>24&255]+Fn[a&255]+Fn[a>>8&255]+Fn[a>>16&255]+Fn[a>>24&255]).toLowerCase()}function Rt(o,e,n){return Math.max(e,Math.min(n,o))}function kp(o,e){return(o%e+e)%e}function fb(o,e,n,a,r){return a+(o-e)*(r-a)/(n-e)}function hb(o,e,n){return o!==e?(n-o)/(e-o):0}function Tl(o,e,n){return(1-n)*o+n*e}function db(o,e,n,a){return Tl(o,e,1-Math.exp(-n*a))}function pb(o,e=1){return e-Math.abs(kp(o,e*2)-e)}function mb(o,e,n){return o<=e?0:o>=n?1:(o=(o-e)/(n-e),o*o*(3-2*o))}function gb(o,e,n){return o<=e?0:o>=n?1:(o=(o-e)/(n-e),o*o*o*(o*(o*6-15)+10))}function _b(o,e){return o+Math.floor(Math.random()*(e-o+1))}function vb(o,e){return o+Math.random()*(e-o)}function xb(o){return o*(.5-Math.random())}function yb(o){o!==void 0&&(tv=o);let e=tv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sb(o){return o*El}function Mb(o){return o*co}function bb(o){return(o&o-1)===0&&o!==0}function Eb(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Tb(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Ab(o,e,n,a,r){const c=Math.cos,u=Math.sin,h=c(n/2),p=u(n/2),d=c((e+a)/2),g=u((e+a)/2),v=c((e-a)/2),_=u((e-a)/2),x=c((a-e)/2),b=u((a-e)/2);switch(r){case"XYX":o.set(h*g,p*v,p*_,h*d);break;case"YZY":o.set(p*_,h*g,p*v,h*d);break;case"ZXZ":o.set(p*v,p*_,h*g,h*d);break;case"XZX":o.set(h*g,p*b,p*x,h*d);break;case"YXY":o.set(p*x,h*g,p*b,h*d);break;case"ZYZ":o.set(p*b,p*x,h*g,h*d);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Xi(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Xt(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Rb={DEG2RAD:El,RAD2DEG:co,generateUUID:Yi,clamp:Rt,euclideanModulo:kp,mapLinear:fb,inverseLerp:hb,lerp:Tl,damp:db,pingpong:pb,smoothstep:mb,smootherstep:gb,randInt:_b,randFloat:vb,randFloatSpread:xb,seededRandom:yb,degToRad:Sb,radToDeg:Mb,isPowerOfTwo:bb,ceilPowerOfTwo:Eb,floorPowerOfTwo:Tb,setQuaternionFromProperEuler:Ab,normalize:Xt,denormalize:Xi};class Nt{constructor(e=0,n=0){Nt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,a=this.y,r=e.elements;return this.x=r[0]*n+r[3]*a+r[6],this.y=r[1]*n+r[4]*a+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Rt(this.x,e.x,n.x),this.y=Rt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Rt(this.x,e,n),this.y=Rt(this.y,e,n),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Rt(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(e)/n;return Math.acos(Rt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,a=this.y-e.y;return n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const a=Math.cos(n),r=Math.sin(n),c=this.x-e.x,u=this.y-e.y;return this.x=c*a-u*r+e.x,this.y=c*r+u*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ka{constructor(e=0,n=0,a=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=a,this._w=r}static slerpFlat(e,n,a,r,c,u,h){let p=a[r+0],d=a[r+1],g=a[r+2],v=a[r+3],_=c[u+0],x=c[u+1],b=c[u+2],T=c[u+3];if(v!==T||p!==_||d!==x||g!==b){let S=p*_+d*x+g*b+v*T;S<0&&(_=-_,x=-x,b=-b,T=-T,S=-S);let y=1-h;if(S<.9995){const R=Math.acos(S),L=Math.sin(R);y=Math.sin(y*R)/L,h=Math.sin(h*R)/L,p=p*y+_*h,d=d*y+x*h,g=g*y+b*h,v=v*y+T*h}else{p=p*y+_*h,d=d*y+x*h,g=g*y+b*h,v=v*y+T*h;const R=1/Math.sqrt(p*p+d*d+g*g+v*v);p*=R,d*=R,g*=R,v*=R}}e[n]=p,e[n+1]=d,e[n+2]=g,e[n+3]=v}static multiplyQuaternionsFlat(e,n,a,r,c,u){const h=a[r],p=a[r+1],d=a[r+2],g=a[r+3],v=c[u],_=c[u+1],x=c[u+2],b=c[u+3];return e[n]=h*b+g*v+p*x-d*_,e[n+1]=p*b+g*_+d*v-h*x,e[n+2]=d*b+g*x+h*_-p*v,e[n+3]=g*b-h*v-p*_-d*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,a,r){return this._x=e,this._y=n,this._z=a,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const a=e._x,r=e._y,c=e._z,u=e._order,h=Math.cos,p=Math.sin,d=h(a/2),g=h(r/2),v=h(c/2),_=p(a/2),x=p(r/2),b=p(c/2);switch(u){case"XYZ":this._x=_*g*v+d*x*b,this._y=d*x*v-_*g*b,this._z=d*g*b+_*x*v,this._w=d*g*v-_*x*b;break;case"YXZ":this._x=_*g*v+d*x*b,this._y=d*x*v-_*g*b,this._z=d*g*b-_*x*v,this._w=d*g*v+_*x*b;break;case"ZXY":this._x=_*g*v-d*x*b,this._y=d*x*v+_*g*b,this._z=d*g*b+_*x*v,this._w=d*g*v-_*x*b;break;case"ZYX":this._x=_*g*v-d*x*b,this._y=d*x*v+_*g*b,this._z=d*g*b-_*x*v,this._w=d*g*v+_*x*b;break;case"YZX":this._x=_*g*v+d*x*b,this._y=d*x*v+_*g*b,this._z=d*g*b-_*x*v,this._w=d*g*v-_*x*b;break;case"XZY":this._x=_*g*v-d*x*b,this._y=d*x*v-_*g*b,this._z=d*g*b+_*x*v,this._w=d*g*v+_*x*b;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const a=n/2,r=Math.sin(a);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,a=n[0],r=n[4],c=n[8],u=n[1],h=n[5],p=n[9],d=n[2],g=n[6],v=n[10],_=a+h+v;if(_>0){const x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(g-p)*x,this._y=(c-d)*x,this._z=(u-r)*x}else if(a>h&&a>v){const x=2*Math.sqrt(1+a-h-v);this._w=(g-p)/x,this._x=.25*x,this._y=(r+u)/x,this._z=(c+d)/x}else if(h>v){const x=2*Math.sqrt(1+h-a-v);this._w=(c-d)/x,this._x=(r+u)/x,this._y=.25*x,this._z=(p+g)/x}else{const x=2*Math.sqrt(1+v-a-h);this._w=(u-r)/x,this._x=(c+d)/x,this._y=(p+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let a=e.dot(n)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,n){const a=this.angleTo(e);if(a===0)return this;const r=Math.min(1,n/a);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const a=e._x,r=e._y,c=e._z,u=e._w,h=n._x,p=n._y,d=n._z,g=n._w;return this._x=a*g+u*h+r*d-c*p,this._y=r*g+u*p+c*h-a*d,this._z=c*g+u*d+a*p-r*h,this._w=u*g-a*h-r*p-c*d,this._onChangeCallback(),this}slerp(e,n){let a=e._x,r=e._y,c=e._z,u=e._w,h=this.dot(e);h<0&&(a=-a,r=-r,c=-c,u=-u,h=-h);let p=1-n;if(h<.9995){const d=Math.acos(h),g=Math.sin(d);p=Math.sin(p*d)/g,n=Math.sin(n*d)/g,this._x=this._x*p+a*n,this._y=this._y*p+r*n,this._z=this._z*p+c*n,this._w=this._w*p+u*n,this._onChangeCallback()}else this._x=this._x*p+a*n,this._y=this._y*p+r*n,this._z=this._z*p+c*n,this._w=this._w*p+u*n,this.normalize();return this}slerpQuaternions(e,n,a){return this.copy(e).slerp(n,a)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),r=Math.sqrt(1-a),c=Math.sqrt(a);return this.set(r*Math.sin(e),r*Math.cos(e),c*Math.sin(n),c*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(e=0,n=0,a=0){Q.prototype.isVector3=!0,this.x=e,this.y=n,this.z=a}set(e,n,a){return a===void 0&&(a=this.z),this.x=e,this.y=n,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(nv.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(nv.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,a=this.y,r=this.z,c=e.elements;return this.x=c[0]*n+c[3]*a+c[6]*r,this.y=c[1]*n+c[4]*a+c[7]*r,this.z=c[2]*n+c[5]*a+c[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,a=this.y,r=this.z,c=e.elements,u=1/(c[3]*n+c[7]*a+c[11]*r+c[15]);return this.x=(c[0]*n+c[4]*a+c[8]*r+c[12])*u,this.y=(c[1]*n+c[5]*a+c[9]*r+c[13])*u,this.z=(c[2]*n+c[6]*a+c[10]*r+c[14])*u,this}applyQuaternion(e){const n=this.x,a=this.y,r=this.z,c=e.x,u=e.y,h=e.z,p=e.w,d=2*(u*r-h*a),g=2*(h*n-c*r),v=2*(c*a-u*n);return this.x=n+p*d+u*v-h*g,this.y=a+p*g+h*d-c*v,this.z=r+p*v+c*g-u*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,a=this.y,r=this.z,c=e.elements;return this.x=c[0]*n+c[4]*a+c[8]*r,this.y=c[1]*n+c[5]*a+c[9]*r,this.z=c[2]*n+c[6]*a+c[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Rt(this.x,e.x,n.x),this.y=Rt(this.y,e.y,n.y),this.z=Rt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Rt(this.x,e,n),this.y=Rt(this.y,e,n),this.z=Rt(this.z,e,n),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Rt(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this.z=e.z+(n.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const a=e.x,r=e.y,c=e.z,u=n.x,h=n.y,p=n.z;return this.x=r*p-c*h,this.y=c*u-a*p,this.z=a*h-r*u,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const a=e.dot(this)/n;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return ed.copy(this).projectOnVector(e),this.sub(ed)}reflect(e){return this.sub(ed.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(e)/n;return Math.acos(Rt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,a=this.y-e.y,r=this.z-e.z;return n*n+a*a+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,a){const r=Math.sin(n)*e;return this.x=r*Math.sin(a),this.y=Math.cos(n)*e,this.z=r*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,a){return this.x=e*Math.sin(n),this.y=a,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=a,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(e),this.y=n,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ed=new Q,nv=new Ka;class _t{constructor(e,n,a,r,c,u,h,p,d){_t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,a,r,c,u,h,p,d)}set(e,n,a,r,c,u,h,p,d){const g=this.elements;return g[0]=e,g[1]=r,g[2]=h,g[3]=n,g[4]=c,g[5]=p,g[6]=a,g[7]=u,g[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,a=e.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(e,n,a){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const a=e.elements,r=n.elements,c=this.elements,u=a[0],h=a[3],p=a[6],d=a[1],g=a[4],v=a[7],_=a[2],x=a[5],b=a[8],T=r[0],S=r[3],y=r[6],R=r[1],L=r[4],C=r[7],O=r[2],U=r[5],P=r[8];return c[0]=u*T+h*R+p*O,c[3]=u*S+h*L+p*U,c[6]=u*y+h*C+p*P,c[1]=d*T+g*R+v*O,c[4]=d*S+g*L+v*U,c[7]=d*y+g*C+v*P,c[2]=_*T+x*R+b*O,c[5]=_*S+x*L+b*U,c[8]=_*y+x*C+b*P,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],a=e[1],r=e[2],c=e[3],u=e[4],h=e[5],p=e[6],d=e[7],g=e[8];return n*u*g-n*h*d-a*c*g+a*h*p+r*c*d-r*u*p}invert(){const e=this.elements,n=e[0],a=e[1],r=e[2],c=e[3],u=e[4],h=e[5],p=e[6],d=e[7],g=e[8],v=g*u-h*d,_=h*p-g*c,x=d*c-u*p,b=n*v+a*_+r*x;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=v*T,e[1]=(r*d-g*a)*T,e[2]=(h*a-r*u)*T,e[3]=_*T,e[4]=(g*n-r*p)*T,e[5]=(r*c-h*n)*T,e[6]=x*T,e[7]=(a*p-d*n)*T,e[8]=(u*n-a*c)*T,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,a,r,c,u,h){const p=Math.cos(c),d=Math.sin(c);return this.set(a*p,a*d,-a*(p*u+d*h)+u+e,-r*d,r*p,-r*(-d*u+p*h)+h+n,0,0,1),this}scale(e,n){return this.premultiply(td.makeScale(e,n)),this}rotate(e){return this.premultiply(td.makeRotation(-e)),this}translate(e,n){return this.premultiply(td.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,a=e.elements;for(let r=0;r<9;r++)if(n[r]!==a[r])return!1;return!0}fromArray(e,n=0){for(let a=0;a<9;a++)this.elements[a]=e[a+n];return this}toArray(e=[],n=0){const a=this.elements;return e[n]=a[0],e[n+1]=a[1],e[n+2]=a[2],e[n+3]=a[3],e[n+4]=a[4],e[n+5]=a[5],e[n+6]=a[6],e[n+7]=a[7],e[n+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const td=new _t,iv=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),av=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wb(){const o={enabled:!0,workingColorSpace:jn,spaces:{},convert:function(r,c,u){return this.enabled===!1||c===u||!c||!u||(this.spaces[c].transfer===Vt&&(r.r=Wa(r.r),r.g=Wa(r.g),r.b=Wa(r.b)),this.spaces[c].primaries!==this.spaces[u].primaries&&(r.applyMatrix3(this.spaces[c].toXYZ),r.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Vt&&(r.r=ao(r.r),r.g=ao(r.g),r.b=ao(r.b))),r},workingToColorSpace:function(r,c){return this.convert(r,this.workingColorSpace,c)},colorSpaceToWorking:function(r,c){return this.convert(r,c,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ds?Cu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,c=this.workingColorSpace){return r.fromArray(this.spaces[c].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,c,u){return r.copy(this.spaces[c].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,c){return Lu("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(r,c)},toWorkingColorSpace:function(r,c){return Lu("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(r,c)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],a=[.3127,.329];return o.define({[jn]:{primaries:e,whitePoint:a,transfer:Cu,toXYZ:iv,fromXYZ:av,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:a,transfer:Vt,toXYZ:iv,fromXYZ:av,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),o}const Lt=wb();function Wa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ao(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Vr;class Cb{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{Vr===void 0&&(Vr=Nl("canvas")),Vr.width=e.width,Vr.height=e.height;const r=Vr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),a=Vr}return a.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Nl("canvas");n.width=e.width,n.height=e.height;const a=n.getContext("2d");a.drawImage(e,0,0,e.width,e.height);const r=a.getImageData(0,0,e.width,e.height),c=r.data;for(let u=0;u<c.length;u++)c[u]=Wa(c[u]/255)*255;return a.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(Wa(n[a]/255)*255):n[a]=Wa(n[a]);return{data:n,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Db=0;class Xp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=Yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const a={uuid:this.uuid,url:""},r=this.data;if(r!==null){let c;if(Array.isArray(r)){c=[];for(let u=0,h=r.length;u<h;u++)r[u].isDataTexture?c.push(nd(r[u].image)):c.push(nd(r[u]))}else c=nd(r);a.url=c}return n||(e.images[this.uuid]=a),a}}function nd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Cb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}let Lb=0;const id=new Q;class Tn extends mo{constructor(e=Tn.DEFAULT_IMAGE,n=Tn.DEFAULT_MAPPING,a=sa,r=sa,c=En,u=Va,h=Ni,p=_i,d=Tn.DEFAULT_ANISOTROPY,g=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lb++}),this.uuid=Yi(),this.name="",this.source=new Xp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=r,this.magFilter=c,this.minFilter=u,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(id).x}get height(){return this.source.getSize(id).y}get depth(){return this.source.getSize(id).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const a=e[n];if(a===void 0){$e(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){$e(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&a&&r.isVector2&&a.isVector2||r&&a&&r.isVector3&&a.isVector3||r&&a&&r.isMatrix3&&a.isMatrix3?r.copy(a):this[n]=a}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case sa:e.x=e.x<0?0:1;break;case wu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case sa:e.y=e.y<0?0:1;break;case wu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Tx;Tn.DEFAULT_ANISOTROPY=1;class $t{constructor(e=0,n=0,a=0,r=1){$t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=a,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,a,r){return this.x=e,this.y=n,this.z=a,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,a=this.y,r=this.z,c=this.w,u=e.elements;return this.x=u[0]*n+u[4]*a+u[8]*r+u[12]*c,this.y=u[1]*n+u[5]*a+u[9]*r+u[13]*c,this.z=u[2]*n+u[6]*a+u[10]*r+u[14]*c,this.w=u[3]*n+u[7]*a+u[11]*r+u[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,a,r,c;const p=e.elements,d=p[0],g=p[4],v=p[8],_=p[1],x=p[5],b=p[9],T=p[2],S=p[6],y=p[10];if(Math.abs(g-_)<.01&&Math.abs(v-T)<.01&&Math.abs(b-S)<.01){if(Math.abs(g+_)<.1&&Math.abs(v+T)<.1&&Math.abs(b+S)<.1&&Math.abs(d+x+y-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const L=(d+1)/2,C=(x+1)/2,O=(y+1)/2,U=(g+_)/4,P=(v+T)/4,A=(b+S)/4;return L>C&&L>O?L<.01?(a=0,r=.707106781,c=.707106781):(a=Math.sqrt(L),r=U/a,c=P/a):C>O?C<.01?(a=.707106781,r=0,c=.707106781):(r=Math.sqrt(C),a=U/r,c=A/r):O<.01?(a=.707106781,r=.707106781,c=0):(c=Math.sqrt(O),a=P/c,r=A/c),this.set(a,r,c,n),this}let R=Math.sqrt((S-b)*(S-b)+(v-T)*(v-T)+(_-g)*(_-g));return Math.abs(R)<.001&&(R=1),this.x=(S-b)/R,this.y=(v-T)/R,this.z=(_-g)/R,this.w=Math.acos((d+x+y-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Rt(this.x,e.x,n.x),this.y=Rt(this.y,e.y,n.y),this.z=Rt(this.z,e.z,n.z),this.w=Rt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Rt(this.x,e,n),this.y=Rt(this.y,e,n),this.z=Rt(this.z,e,n),this.w=Rt(this.w,e,n),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Rt(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this.z=e.z+(n.z-e.z)*a,this.w=e.w+(n.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nb extends mo{constructor(e=1,n=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},a),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=a.depth,this.scissor=new $t(0,0,e,n),this.scissorTest=!1,this.viewport=new $t(0,0,e,n),this.textures=[];const r={width:e,height:n,depth:a.depth},c=new Tn(r),u=a.count;for(let h=0;h<u;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview}_setTextureOptions(e={}){const n={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,a=1){if(this.width!==e||this.height!==n||this.depth!==a){this.width=e,this.height=n,this.depth=a;for(let r=0,c=this.textures.length;r<c;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=a,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,a=e.textures.length;n<a;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Xp(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class la extends Nb{constructor(e=1,n=1,a={}){super(e,n,a),this.isWebGLRenderTarget=!0}}class Ix extends Tn{constructor(e=null,n=1,a=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:a,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=sa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ub extends Tn{constructor(e=null,n=1,a=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:a,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=sa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yt{constructor(e,n,a,r,c,u,h,p,d,g,v,_,x,b,T,S){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,a,r,c,u,h,p,d,g,v,_,x,b,T,S)}set(e,n,a,r,c,u,h,p,d,g,v,_,x,b,T,S){const y=this.elements;return y[0]=e,y[4]=n,y[8]=a,y[12]=r,y[1]=c,y[5]=u,y[9]=h,y[13]=p,y[2]=d,y[6]=g,y[10]=v,y[14]=_,y[3]=x,y[7]=b,y[11]=T,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const n=this.elements,a=e.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(e){const n=this.elements,a=e.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,a){return this.determinant()===0?(e.set(1,0,0),n.set(0,1,0),a.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(e,n,a){return this.set(e.x,n.x,a.x,0,e.y,n.y,a.y,0,e.z,n.z,a.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const n=this.elements,a=e.elements,r=1/kr.setFromMatrixColumn(e,0).length(),c=1/kr.setFromMatrixColumn(e,1).length(),u=1/kr.setFromMatrixColumn(e,2).length();return n[0]=a[0]*r,n[1]=a[1]*r,n[2]=a[2]*r,n[3]=0,n[4]=a[4]*c,n[5]=a[5]*c,n[6]=a[6]*c,n[7]=0,n[8]=a[8]*u,n[9]=a[9]*u,n[10]=a[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,a=e.x,r=e.y,c=e.z,u=Math.cos(a),h=Math.sin(a),p=Math.cos(r),d=Math.sin(r),g=Math.cos(c),v=Math.sin(c);if(e.order==="XYZ"){const _=u*g,x=u*v,b=h*g,T=h*v;n[0]=p*g,n[4]=-p*v,n[8]=d,n[1]=x+b*d,n[5]=_-T*d,n[9]=-h*p,n[2]=T-_*d,n[6]=b+x*d,n[10]=u*p}else if(e.order==="YXZ"){const _=p*g,x=p*v,b=d*g,T=d*v;n[0]=_+T*h,n[4]=b*h-x,n[8]=u*d,n[1]=u*v,n[5]=u*g,n[9]=-h,n[2]=x*h-b,n[6]=T+_*h,n[10]=u*p}else if(e.order==="ZXY"){const _=p*g,x=p*v,b=d*g,T=d*v;n[0]=_-T*h,n[4]=-u*v,n[8]=b+x*h,n[1]=x+b*h,n[5]=u*g,n[9]=T-_*h,n[2]=-u*d,n[6]=h,n[10]=u*p}else if(e.order==="ZYX"){const _=u*g,x=u*v,b=h*g,T=h*v;n[0]=p*g,n[4]=b*d-x,n[8]=_*d+T,n[1]=p*v,n[5]=T*d+_,n[9]=x*d-b,n[2]=-d,n[6]=h*p,n[10]=u*p}else if(e.order==="YZX"){const _=u*p,x=u*d,b=h*p,T=h*d;n[0]=p*g,n[4]=T-_*v,n[8]=b*v+x,n[1]=v,n[5]=u*g,n[9]=-h*g,n[2]=-d*g,n[6]=x*v+b,n[10]=_-T*v}else if(e.order==="XZY"){const _=u*p,x=u*d,b=h*p,T=h*d;n[0]=p*g,n[4]=-v,n[8]=d*g,n[1]=_*v+T,n[5]=u*g,n[9]=x*v-b,n[2]=b*v-x,n[6]=h*g,n[10]=T*v+_}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ob,e,Pb)}lookAt(e,n,a){const r=this.elements;return pi.subVectors(e,n),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),bs.crossVectors(a,pi),bs.lengthSq()===0&&(Math.abs(a.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),bs.crossVectors(a,pi)),bs.normalize(),qc.crossVectors(pi,bs),r[0]=bs.x,r[4]=qc.x,r[8]=pi.x,r[1]=bs.y,r[5]=qc.y,r[9]=pi.y,r[2]=bs.z,r[6]=qc.z,r[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const a=e.elements,r=n.elements,c=this.elements,u=a[0],h=a[4],p=a[8],d=a[12],g=a[1],v=a[5],_=a[9],x=a[13],b=a[2],T=a[6],S=a[10],y=a[14],R=a[3],L=a[7],C=a[11],O=a[15],U=r[0],P=r[4],A=r[8],N=r[12],$=r[1],H=r[5],Z=r[9],j=r[13],re=r[2],J=r[6],B=r[10],z=r[14],ce=r[3],pe=r[7],Ee=r[11],F=r[15];return c[0]=u*U+h*$+p*re+d*ce,c[4]=u*P+h*H+p*J+d*pe,c[8]=u*A+h*Z+p*B+d*Ee,c[12]=u*N+h*j+p*z+d*F,c[1]=g*U+v*$+_*re+x*ce,c[5]=g*P+v*H+_*J+x*pe,c[9]=g*A+v*Z+_*B+x*Ee,c[13]=g*N+v*j+_*z+x*F,c[2]=b*U+T*$+S*re+y*ce,c[6]=b*P+T*H+S*J+y*pe,c[10]=b*A+T*Z+S*B+y*Ee,c[14]=b*N+T*j+S*z+y*F,c[3]=R*U+L*$+C*re+O*ce,c[7]=R*P+L*H+C*J+O*pe,c[11]=R*A+L*Z+C*B+O*Ee,c[15]=R*N+L*j+C*z+O*F,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],a=e[4],r=e[8],c=e[12],u=e[1],h=e[5],p=e[9],d=e[13],g=e[2],v=e[6],_=e[10],x=e[14],b=e[3],T=e[7],S=e[11],y=e[15],R=p*x-d*_,L=h*x-d*v,C=h*_-p*v,O=u*x-d*g,U=u*_-p*g,P=u*v-h*g;return n*(T*R-S*L+y*C)-a*(b*R-S*O+y*U)+r*(b*L-T*O+y*P)-c*(b*C-T*U+S*P)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,a){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=a),this}invert(){const e=this.elements,n=e[0],a=e[1],r=e[2],c=e[3],u=e[4],h=e[5],p=e[6],d=e[7],g=e[8],v=e[9],_=e[10],x=e[11],b=e[12],T=e[13],S=e[14],y=e[15],R=n*h-a*u,L=n*p-r*u,C=n*d-c*u,O=a*p-r*h,U=a*d-c*h,P=r*d-c*p,A=g*T-v*b,N=g*S-_*b,$=g*y-x*b,H=v*S-_*T,Z=v*y-x*T,j=_*y-x*S,re=R*j-L*Z+C*H+O*$-U*N+P*A;if(re===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const J=1/re;return e[0]=(h*j-p*Z+d*H)*J,e[1]=(r*Z-a*j-c*H)*J,e[2]=(T*P-S*U+y*O)*J,e[3]=(_*U-v*P-x*O)*J,e[4]=(p*$-u*j-d*N)*J,e[5]=(n*j-r*$+c*N)*J,e[6]=(S*C-b*P-y*L)*J,e[7]=(g*P-_*C+x*L)*J,e[8]=(u*Z-h*$+d*A)*J,e[9]=(a*$-n*Z-c*A)*J,e[10]=(b*U-T*C+y*R)*J,e[11]=(v*C-g*U-x*R)*J,e[12]=(h*N-u*H-p*A)*J,e[13]=(n*H-a*N+r*A)*J,e[14]=(T*L-b*O-S*R)*J,e[15]=(g*O-v*L+_*R)*J,this}scale(e){const n=this.elements,a=e.x,r=e.y,c=e.z;return n[0]*=a,n[4]*=r,n[8]*=c,n[1]*=a,n[5]*=r,n[9]*=c,n[2]*=a,n[6]*=r,n[10]*=c,n[3]*=a,n[7]*=r,n[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,a,r))}makeTranslation(e,n,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const a=Math.cos(n),r=Math.sin(n),c=1-a,u=e.x,h=e.y,p=e.z,d=c*u,g=c*h;return this.set(d*u+a,d*h-r*p,d*p+r*h,0,d*h+r*p,g*h+a,g*p-r*u,0,d*p-r*h,g*p+r*u,c*p*p+a,0,0,0,0,1),this}makeScale(e,n,a){return this.set(e,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,n,a,r,c,u){return this.set(1,a,c,0,e,1,u,0,n,r,1,0,0,0,0,1),this}compose(e,n,a){const r=this.elements,c=n._x,u=n._y,h=n._z,p=n._w,d=c+c,g=u+u,v=h+h,_=c*d,x=c*g,b=c*v,T=u*g,S=u*v,y=h*v,R=p*d,L=p*g,C=p*v,O=a.x,U=a.y,P=a.z;return r[0]=(1-(T+y))*O,r[1]=(x+C)*O,r[2]=(b-L)*O,r[3]=0,r[4]=(x-C)*U,r[5]=(1-(_+y))*U,r[6]=(S+R)*U,r[7]=0,r[8]=(b+L)*P,r[9]=(S-R)*P,r[10]=(1-(_+T))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,a){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const c=this.determinant();if(c===0)return a.set(1,1,1),n.identity(),this;let u=kr.set(r[0],r[1],r[2]).length();const h=kr.set(r[4],r[5],r[6]).length(),p=kr.set(r[8],r[9],r[10]).length();c<0&&(u=-u),Hi.copy(this);const d=1/u,g=1/h,v=1/p;return Hi.elements[0]*=d,Hi.elements[1]*=d,Hi.elements[2]*=d,Hi.elements[4]*=g,Hi.elements[5]*=g,Hi.elements[6]*=g,Hi.elements[8]*=v,Hi.elements[9]*=v,Hi.elements[10]*=v,n.setFromRotationMatrix(Hi),a.x=u,a.y=h,a.z=p,this}makePerspective(e,n,a,r,c,u,h=ra,p=!1){const d=this.elements,g=2*c/(n-e),v=2*c/(a-r),_=(n+e)/(n-e),x=(a+r)/(a-r);let b,T;if(p)b=c/(u-c),T=u*c/(u-c);else if(h===ra)b=-(u+c)/(u-c),T=-2*u*c/(u-c);else if(h===Ll)b=-u/(u-c),T=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return d[0]=g,d[4]=0,d[8]=_,d[12]=0,d[1]=0,d[5]=v,d[9]=x,d[13]=0,d[2]=0,d[6]=0,d[10]=b,d[14]=T,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,n,a,r,c,u,h=ra,p=!1){const d=this.elements,g=2/(n-e),v=2/(a-r),_=-(n+e)/(n-e),x=-(a+r)/(a-r);let b,T;if(p)b=1/(u-c),T=u/(u-c);else if(h===ra)b=-2/(u-c),T=-(u+c)/(u-c);else if(h===Ll)b=-1/(u-c),T=-c/(u-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return d[0]=g,d[4]=0,d[8]=0,d[12]=_,d[1]=0,d[5]=v,d[9]=0,d[13]=x,d[2]=0,d[6]=0,d[10]=b,d[14]=T,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const n=this.elements,a=e.elements;for(let r=0;r<16;r++)if(n[r]!==a[r])return!1;return!0}fromArray(e,n=0){for(let a=0;a<16;a++)this.elements[a]=e[a+n];return this}toArray(e=[],n=0){const a=this.elements;return e[n]=a[0],e[n+1]=a[1],e[n+2]=a[2],e[n+3]=a[3],e[n+4]=a[4],e[n+5]=a[5],e[n+6]=a[6],e[n+7]=a[7],e[n+8]=a[8],e[n+9]=a[9],e[n+10]=a[10],e[n+11]=a[11],e[n+12]=a[12],e[n+13]=a[13],e[n+14]=a[14],e[n+15]=a[15],e}}const kr=new Q,Hi=new yt,Ob=new Q(0,0,0),Pb=new Q(1,1,1),bs=new Q,qc=new Q,pi=new Q,sv=new yt,rv=new Ka;class fa{constructor(e=0,n=0,a=0,r=fa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=a,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,a,r=this._order){return this._x=e,this._y=n,this._z=a,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,a=!0){const r=e.elements,c=r[0],u=r[4],h=r[8],p=r[1],d=r[5],g=r[9],v=r[2],_=r[6],x=r[10];switch(n){case"XYZ":this._y=Math.asin(Rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(_,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,x),this._z=Math.atan2(p,d)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,x),this._z=Math.atan2(-u,d)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Rt(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-u,d));break;case"YZX":this._z=Math.asin(Rt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,d),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(h,x));break;case"XZY":this._z=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(_,d),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,x),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,a){return sv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sv,n,a)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return rv.setFromEuler(this),this.setFromQuaternion(rv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fa.DEFAULT_ORDER="XYZ";class Bx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ib=0;const ov=new Q,Xr=new Ka,Pa=new yt,Yc=new Q,fl=new Q,Bb=new Q,Fb=new Ka,lv=new Q(1,0,0),cv=new Q(0,1,0),uv=new Q(0,0,1),fv={type:"added"},zb={type:"removed"},Wr={type:"childadded",child:null},ad={type:"childremoved",child:null};class sn extends mo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ib++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const e=new Q,n=new fa,a=new Ka,r=new Q(1,1,1);function c(){a.setFromEuler(n,!1)}function u(){n.setFromQuaternion(a,void 0,!1)}n._onChange(c),a._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new _t}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Xr.setFromAxisAngle(e,n),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,n){return Xr.setFromAxisAngle(e,n),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(lv,e)}rotateY(e){return this.rotateOnAxis(cv,e)}rotateZ(e){return this.rotateOnAxis(uv,e)}translateOnAxis(e,n){return ov.copy(e).applyQuaternion(this.quaternion),this.position.add(ov.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(lv,e)}translateY(e){return this.translateOnAxis(cv,e)}translateZ(e){return this.translateOnAxis(uv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pa.copy(this.matrixWorld).invert())}lookAt(e,n,a){e.isVector3?Yc.copy(e):Yc.set(e,n,a);const r=this.parent;this.updateWorldMatrix(!0,!1),fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pa.lookAt(fl,Yc,this.up):Pa.lookAt(Yc,fl,this.up),this.quaternion.setFromRotationMatrix(Pa),r&&(Pa.extractRotation(r.matrixWorld),Xr.setFromRotationMatrix(Pa),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fv),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(zb),ad.child=e,this.dispatchEvent(ad),ad.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fv),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let a=0,r=this.children.length;a<r;a++){const u=this.children[a].getObjectByProperty(e,n);if(u!==void 0)return u}}getObjectsByProperty(e,n,a=[]){this[e]===n&&a.push(this);const r=this.children;for(let c=0,u=r.length;c<u;c++)r[c].getObjectsByProperty(e,n,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,e,Bb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,Fb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,a=e.y,r=e.z,c=this.matrix.elements;c[12]+=n-c[0]*n-c[4]*a-c[8]*r,c[13]+=a-c[1]*n-c[5]*a-c[9]*r,c[14]+=r-c[2]*n-c[6]*a-c[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].updateMatrixWorld(e)}updateWorldMatrix(e,n){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let c=0,u=r.length;c<u;c++)r[c].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",a={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(h=>({...h})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let d=0,g=p.length;d<g;d++){const v=p[d];c(e.shapes,v)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,d=this.material.length;p<d;p++)h.push(c(e.materials,this.material[p]));r.material=h}else r.material=c(e.materials,this.material);if(this.children.length>0){r.children=[];for(let h=0;h<this.children.length;h++)r.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];r.animations.push(c(e.animations,p))}}if(n){const h=u(e.geometries),p=u(e.materials),d=u(e.textures),g=u(e.images),v=u(e.shapes),_=u(e.skeletons),x=u(e.animations),b=u(e.nodes);h.length>0&&(a.geometries=h),p.length>0&&(a.materials=p),d.length>0&&(a.textures=d),g.length>0&&(a.images=g),v.length>0&&(a.shapes=v),_.length>0&&(a.skeletons=_),x.length>0&&(a.animations=x),b.length>0&&(a.nodes=b)}return a.object=r,a;function u(h){const p=[];for(const d in h){const g=h[d];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let a=0;a<e.children.length;a++){const r=e.children[a];this.add(r.clone())}return this}}sn.DEFAULT_UP=new Q(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class qi extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hb={type:"move"};class sd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const a of e.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,a){let r=null,c=null,u=null;const h=this._targetRay,p=this._grip,d=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(d&&e.hand){u=!0;for(const T of e.hand.values()){const S=n.getJointPose(T,a),y=this._getHandJoint(d,T);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const g=d.joints["index-finger-tip"],v=d.joints["thumb-tip"],_=g.position.distanceTo(v.position),x=.02,b=.005;d.inputState.pinching&&_>x+b?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&_<=x-b&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=n.getPose(e.gripSpace,a),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(r=n.getPose(e.targetRaySpace,a),r===null&&c!==null&&(r=c),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Hb)))}return h!==null&&(h.visible=r!==null),p!==null&&(p.visible=c!==null),d!==null&&(d.visible=u!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const a=new qi;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[n.jointName]=a,e.add(a)}return e.joints[n.jointName]}}const Fx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},jc={h:0,s:0,l:0};function rd(o,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?o+(e-o)*6*n:n<1/2?e:n<2/3?o+(e-o)*6*(2/3-n):o}class ht{constructor(e,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,a)}set(e,n,a){if(n===void 0&&a===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,n),this}setRGB(e,n,a,r=Lt.workingColorSpace){return this.r=e,this.g=n,this.b=a,Lt.colorSpaceToWorking(this,r),this}setHSL(e,n,a,r=Lt.workingColorSpace){if(e=kp(e,1),n=Rt(n,0,1),a=Rt(a,0,1),n===0)this.r=this.g=this.b=a;else{const c=a<=.5?a*(1+n):a+n-a*n,u=2*a-c;this.r=rd(u,c,e+1/3),this.g=rd(u,c,e),this.b=rd(u,c,e-1/3)}return Lt.colorSpaceToWorking(this,r),this}setStyle(e,n=un){function a(c){c!==void 0&&parseFloat(c)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const u=r[1],h=r[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:$e("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=r[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(c,16),n);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=un){const a=Fx[e.toLowerCase()];return a!==void 0?this.setHex(a,n):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wa(e.r),this.g=Wa(e.g),this.b=Wa(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Lt.workingToColorSpace(zn.copy(this),e),Math.round(Rt(zn.r*255,0,255))*65536+Math.round(Rt(zn.g*255,0,255))*256+Math.round(Rt(zn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Lt.workingColorSpace){Lt.workingToColorSpace(zn.copy(this),n);const a=zn.r,r=zn.g,c=zn.b,u=Math.max(a,r,c),h=Math.min(a,r,c);let p,d;const g=(h+u)/2;if(h===u)p=0,d=0;else{const v=u-h;switch(d=g<=.5?v/(u+h):v/(2-u-h),u){case a:p=(r-c)/v+(r<c?6:0);break;case r:p=(c-a)/v+2;break;case c:p=(a-r)/v+4;break}p/=6}return e.h=p,e.s=d,e.l=g,e}getRGB(e,n=Lt.workingColorSpace){return Lt.workingToColorSpace(zn.copy(this),n),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=un){Lt.workingToColorSpace(zn.copy(this),e);const n=zn.r,a=zn.g,r=zn.b;return e!==un?`color(${e} ${n.toFixed(3)} ${a.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(r*255)})`}offsetHSL(e,n,a){return this.getHSL(Es),this.setHSL(Es.h+e,Es.s+n,Es.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,a){return this.r=e.r+(n.r-e.r)*a,this.g=e.g+(n.g-e.g)*a,this.b=e.b+(n.b-e.b)*a,this}lerpHSL(e,n){this.getHSL(Es),e.getHSL(jc);const a=Tl(Es.h,jc.h,n),r=Tl(Es.s,jc.s,n),c=Tl(Es.l,jc.l,n);return this.setHSL(a,r,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,a=this.g,r=this.b,c=e.elements;return this.r=c[0]*n+c[3]*a+c[6]*r,this.g=c[1]*n+c[4]*a+c[7]*r,this.b=c[2]*n+c[5]*a+c[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zn=new ht;ht.NAMES=Fx;class Gb extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fa,this.environmentIntensity=1,this.environmentRotation=new fa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Gi=new Q,Ia=new Q,od=new Q,Ba=new Q,qr=new Q,Yr=new Q,hv=new Q,ld=new Q,cd=new Q,ud=new Q,fd=new $t,hd=new $t,dd=new $t;class Wi{constructor(e=new Q,n=new Q,a=new Q){this.a=e,this.b=n,this.c=a}static getNormal(e,n,a,r){r.subVectors(a,n),Gi.subVectors(e,n),r.cross(Gi);const c=r.lengthSq();return c>0?r.multiplyScalar(1/Math.sqrt(c)):r.set(0,0,0)}static getBarycoord(e,n,a,r,c){Gi.subVectors(r,n),Ia.subVectors(a,n),od.subVectors(e,n);const u=Gi.dot(Gi),h=Gi.dot(Ia),p=Gi.dot(od),d=Ia.dot(Ia),g=Ia.dot(od),v=u*d-h*h;if(v===0)return c.set(0,0,0),null;const _=1/v,x=(d*p-h*g)*_,b=(u*g-h*p)*_;return c.set(1-x-b,b,x)}static containsPoint(e,n,a,r){return this.getBarycoord(e,n,a,r,Ba)===null?!1:Ba.x>=0&&Ba.y>=0&&Ba.x+Ba.y<=1}static getInterpolation(e,n,a,r,c,u,h,p){return this.getBarycoord(e,n,a,r,Ba)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Ba.x),p.addScaledVector(u,Ba.y),p.addScaledVector(h,Ba.z),p)}static getInterpolatedAttribute(e,n,a,r,c,u){return fd.setScalar(0),hd.setScalar(0),dd.setScalar(0),fd.fromBufferAttribute(e,n),hd.fromBufferAttribute(e,a),dd.fromBufferAttribute(e,r),u.setScalar(0),u.addScaledVector(fd,c.x),u.addScaledVector(hd,c.y),u.addScaledVector(dd,c.z),u}static isFrontFacing(e,n,a,r){return Gi.subVectors(a,n),Ia.subVectors(e,n),Gi.cross(Ia).dot(r)<0}set(e,n,a){return this.a.copy(e),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(e,n,a,r){return this.a.copy(e[n]),this.b.copy(e[a]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,a,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),Ia.subVectors(this.a,this.b),Gi.cross(Ia).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Wi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,a,r,c){return Wi.getInterpolation(e,this.a,this.b,this.c,n,a,r,c)}containsPoint(e){return Wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const a=this.a,r=this.b,c=this.c;let u,h;qr.subVectors(r,a),Yr.subVectors(c,a),ld.subVectors(e,a);const p=qr.dot(ld),d=Yr.dot(ld);if(p<=0&&d<=0)return n.copy(a);cd.subVectors(e,r);const g=qr.dot(cd),v=Yr.dot(cd);if(g>=0&&v<=g)return n.copy(r);const _=p*v-g*d;if(_<=0&&p>=0&&g<=0)return u=p/(p-g),n.copy(a).addScaledVector(qr,u);ud.subVectors(e,c);const x=qr.dot(ud),b=Yr.dot(ud);if(b>=0&&x<=b)return n.copy(c);const T=x*d-p*b;if(T<=0&&d>=0&&b<=0)return h=d/(d-b),n.copy(a).addScaledVector(Yr,h);const S=g*b-x*v;if(S<=0&&v-g>=0&&x-b>=0)return hv.subVectors(c,r),h=(v-g)/(v-g+(x-b)),n.copy(r).addScaledVector(hv,h);const y=1/(S+T+_);return u=T*y,h=_*y,n.copy(a).addScaledVector(qr,u).addScaledVector(Yr,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class da{constructor(e=new Q(1/0,1/0,1/0),n=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,a=e.length;n<a;n+=3)this.expandByPoint(Vi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,a=e.count;n<a;n++)this.expandByPoint(Vi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,a=e.length;n<a;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const a=Vi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const a=e.geometry;if(a!==void 0){const c=a.getAttribute("position");if(n===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let u=0,h=c.count;u<h;u++)e.isMesh===!0?e.getVertexPosition(u,Vi):Vi.fromBufferAttribute(c,u),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kc.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Kc.copy(a.boundingBox)),Kc.applyMatrix4(e.matrixWorld),this.union(Kc)}const r=e.children;for(let c=0,u=r.length;c<u;c++)this.expandByObject(r[c],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,a;return e.normal.x>0?(n=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),n<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hl),Zc.subVectors(this.max,hl),jr.subVectors(e.a,hl),Kr.subVectors(e.b,hl),Zr.subVectors(e.c,hl),Ts.subVectors(Kr,jr),As.subVectors(Zr,Kr),Zs.subVectors(jr,Zr);let n=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-Zs.z,Zs.y,Ts.z,0,-Ts.x,As.z,0,-As.x,Zs.z,0,-Zs.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-Zs.y,Zs.x,0];return!pd(n,jr,Kr,Zr,Zc)||(n=[1,0,0,0,1,0,0,0,1],!pd(n,jr,Kr,Zr,Zc))?!1:(Qc.crossVectors(Ts,As),n=[Qc.x,Qc.y,Qc.z],pd(n,jr,Kr,Zr,Zc))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Fa=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Vi=new Q,Kc=new da,jr=new Q,Kr=new Q,Zr=new Q,Ts=new Q,As=new Q,Zs=new Q,hl=new Q,Zc=new Q,Qc=new Q,Qs=new Q;function pd(o,e,n,a,r){for(let c=0,u=o.length-3;c<=u;c+=3){Qs.fromArray(o,c);const h=r.x*Math.abs(Qs.x)+r.y*Math.abs(Qs.y)+r.z*Math.abs(Qs.z),p=e.dot(Qs),d=n.dot(Qs),g=a.dot(Qs);if(Math.max(-Math.max(p,d,g),Math.min(p,d,g))>h)return!1}return!0}const xn=new Q,Jc=new Nt;let Vb=0;class Yn{constructor(e,n,a=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vb++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=a,this.usage=Ep,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,a){e*=this.itemSize,a*=n.itemSize;for(let r=0,c=this.itemSize;r<c;r++)this.array[e+r]=n.array[a+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)Jc.fromBufferAttribute(this,n),Jc.applyMatrix3(e),this.setXY(n,Jc.x,Jc.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)xn.fromBufferAttribute(this,n),xn.applyMatrix3(e),this.setXYZ(n,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let n=0,a=this.count;n<a;n++)xn.fromBufferAttribute(this,n),xn.applyMatrix4(e),this.setXYZ(n,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let n=0,a=this.count;n<a;n++)xn.fromBufferAttribute(this,n),xn.applyNormalMatrix(e),this.setXYZ(n,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let n=0,a=this.count;n<a;n++)xn.fromBufferAttribute(this,n),xn.transformDirection(e),this.setXYZ(n,xn.x,xn.y,xn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let a=this.array[e*this.itemSize+n];return this.normalized&&(a=Xi(a,this.array)),a}setComponent(e,n,a){return this.normalized&&(a=Xt(a,this.array)),this.array[e*this.itemSize+n]=a,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Xi(n,this.array)),n}setX(e,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Xi(n,this.array)),n}setY(e,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Xi(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Xi(n,this.array)),n}setW(e,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,a){return e*=this.itemSize,this.normalized&&(n=Xt(n,this.array),a=Xt(a,this.array)),this.array[e+0]=n,this.array[e+1]=a,this}setXYZ(e,n,a,r){return e*=this.itemSize,this.normalized&&(n=Xt(n,this.array),a=Xt(a,this.array),r=Xt(r,this.array)),this.array[e+0]=n,this.array[e+1]=a,this.array[e+2]=r,this}setXYZW(e,n,a,r,c){return e*=this.itemSize,this.normalized&&(n=Xt(n,this.array),a=Xt(a,this.array),r=Xt(r,this.array),c=Xt(c,this.array)),this.array[e+0]=n,this.array[e+1]=a,this.array[e+2]=r,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ep&&(e.usage=this.usage),e}}class zx extends Yn{constructor(e,n,a){super(new Uint16Array(e),n,a)}}class Hx extends Yn{constructor(e,n,a){super(new Uint32Array(e),n,a)}}class ai extends Yn{constructor(e,n,a){super(new Float32Array(e),n,a)}}const kb=new da,dl=new Q,md=new Q;class pa{constructor(e=new Q,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const a=this.center;n!==void 0?a.copy(n):kb.setFromPoints(e).getCenter(a);let r=0;for(let c=0,u=e.length;c<u;c++)r=Math.max(r,a.distanceToSquared(e[c]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const a=this.center.distanceToSquared(e);return n.copy(e),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dl.subVectors(e,this.center);const n=dl.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),r=(a-this.radius)*.5;this.center.addScaledVector(dl,r/a),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(md.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dl.copy(e.center).add(md)),this.expandByPoint(dl.copy(e.center).sub(md))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Xb=0;const Ri=new yt,gd=new sn,Qr=new Q,mi=new da,pl=new da,Ln=new Q;class vi extends mo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xb++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rb(e)?Hx:zx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,a=0){this.groups.push({start:e,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const c=new _t().getNormalMatrix(e);a.applyNormalMatrix(c),a.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,n,a){return Ri.makeTranslation(e,n,a),this.applyMatrix4(Ri),this}scale(e,n,a){return Ri.makeScale(e,n,a),this.applyMatrix4(Ri),this}lookAt(e){return gd.lookAt(e),gd.updateMatrix(),this.applyMatrix4(gd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let r=0,c=e.length;r<c;r++){const u=e[r];a.push(u.x,u.y,u.z||0)}this.setAttribute("position",new ai(a,3))}else{const a=Math.min(e.length,n.count);for(let r=0;r<a;r++){const c=e[r];n.setXYZ(r,c.x,c.y,c.z||0)}e.length>n.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new da);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let a=0,r=n.length;a<r;a++){const c=n[a];mi.setFromBufferAttribute(c),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pa);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const a=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),n)for(let c=0,u=n.length;c<u;c++){const h=n[c];pl.setFromBufferAttribute(h),this.morphTargetsRelative?(Ln.addVectors(mi.min,pl.min),mi.expandByPoint(Ln),Ln.addVectors(mi.max,pl.max),mi.expandByPoint(Ln)):(mi.expandByPoint(pl.min),mi.expandByPoint(pl.max))}mi.getCenter(a);let r=0;for(let c=0,u=e.count;c<u;c++)Ln.fromBufferAttribute(e,c),r=Math.max(r,a.distanceToSquared(Ln));if(n)for(let c=0,u=n.length;c<u;c++){const h=n[c],p=this.morphTargetsRelative;for(let d=0,g=h.count;d<g;d++)Ln.fromBufferAttribute(h,d),p&&(Qr.fromBufferAttribute(e,d),Ln.add(Qr)),r=Math.max(r,a.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,r=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yn(new Float32Array(4*a.count),4));const u=this.getAttribute("tangent"),h=[],p=[];for(let A=0;A<a.count;A++)h[A]=new Q,p[A]=new Q;const d=new Q,g=new Q,v=new Q,_=new Nt,x=new Nt,b=new Nt,T=new Q,S=new Q;function y(A,N,$){d.fromBufferAttribute(a,A),g.fromBufferAttribute(a,N),v.fromBufferAttribute(a,$),_.fromBufferAttribute(c,A),x.fromBufferAttribute(c,N),b.fromBufferAttribute(c,$),g.sub(d),v.sub(d),x.sub(_),b.sub(_);const H=1/(x.x*b.y-b.x*x.y);isFinite(H)&&(T.copy(g).multiplyScalar(b.y).addScaledVector(v,-x.y).multiplyScalar(H),S.copy(v).multiplyScalar(x.x).addScaledVector(g,-b.x).multiplyScalar(H),h[A].add(T),h[N].add(T),h[$].add(T),p[A].add(S),p[N].add(S),p[$].add(S))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let A=0,N=R.length;A<N;++A){const $=R[A],H=$.start,Z=$.count;for(let j=H,re=H+Z;j<re;j+=3)y(e.getX(j+0),e.getX(j+1),e.getX(j+2))}const L=new Q,C=new Q,O=new Q,U=new Q;function P(A){O.fromBufferAttribute(r,A),U.copy(O);const N=h[A];L.copy(N),L.sub(O.multiplyScalar(O.dot(N))).normalize(),C.crossVectors(U,N);const H=C.dot(p[A])<0?-1:1;u.setXYZW(A,L.x,L.y,L.z,H)}for(let A=0,N=R.length;A<N;++A){const $=R[A],H=$.start,Z=$.count;for(let j=H,re=H+Z;j<re;j+=3)P(e.getX(j+0)),P(e.getX(j+1)),P(e.getX(j+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new Yn(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let _=0,x=a.count;_<x;_++)a.setXYZ(_,0,0,0);const r=new Q,c=new Q,u=new Q,h=new Q,p=new Q,d=new Q,g=new Q,v=new Q;if(e)for(let _=0,x=e.count;_<x;_+=3){const b=e.getX(_+0),T=e.getX(_+1),S=e.getX(_+2);r.fromBufferAttribute(n,b),c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),g.subVectors(u,c),v.subVectors(r,c),g.cross(v),h.fromBufferAttribute(a,b),p.fromBufferAttribute(a,T),d.fromBufferAttribute(a,S),h.add(g),p.add(g),d.add(g),a.setXYZ(b,h.x,h.y,h.z),a.setXYZ(T,p.x,p.y,p.z),a.setXYZ(S,d.x,d.y,d.z)}else for(let _=0,x=n.count;_<x;_+=3)r.fromBufferAttribute(n,_+0),c.fromBufferAttribute(n,_+1),u.fromBufferAttribute(n,_+2),g.subVectors(u,c),v.subVectors(r,c),g.cross(v),a.setXYZ(_+0,g.x,g.y,g.z),a.setXYZ(_+1,g.x,g.y,g.z),a.setXYZ(_+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,a=e.count;n<a;n++)Ln.fromBufferAttribute(e,n),Ln.normalize(),e.setXYZ(n,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function e(h,p){const d=h.array,g=h.itemSize,v=h.normalized,_=new d.constructor(p.length*g);let x=0,b=0;for(let T=0,S=p.length;T<S;T++){h.isInterleavedBufferAttribute?x=p[T]*h.data.stride+h.offset:x=p[T]*g;for(let y=0;y<g;y++)_[b++]=d[x++]}return new Yn(_,g,v)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new vi,a=this.index.array,r=this.attributes;for(const h in r){const p=r[h],d=e(p,a);n.setAttribute(h,d)}const c=this.morphAttributes;for(const h in c){const p=[],d=c[h];for(let g=0,v=d.length;g<v;g++){const _=d[g],x=e(_,a);p.push(x)}n.morphAttributes[h]=p}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let h=0,p=u.length;h<p;h++){const d=u[h];n.addGroup(d.start,d.count,d.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const d in p)p[d]!==void 0&&(e[d]=p[d]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const p in a){const d=a[p];e.data.attributes[p]=d.toJSON(e.data)}const r={};let c=!1;for(const p in this.morphAttributes){const d=this.morphAttributes[p],g=[];for(let v=0,_=d.length;v<_;v++){const x=d[v];g.push(x.toJSON(e.data))}g.length>0&&(r[p]=g,c=!0)}c&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const a=e.index;a!==null&&this.setIndex(a.clone());const r=e.attributes;for(const d in r){const g=r[d];this.setAttribute(d,g.clone(n))}const c=e.morphAttributes;for(const d in c){const g=[],v=c[d];for(let _=0,x=v.length;_<x;_++)g.push(v[_].clone(n));this.morphAttributes[d]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let d=0,g=u.length;d<g;d++){const v=u[d];this.addGroup(v.start,v.count,v.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wb{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Ep,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,a){e*=this.stride,a*=n.stride;for(let r=0,c=this.stride;r<c;r++)this.array[e+r]=n.array[a+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),a=new this.constructor(n,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xn=new Q;class Wp{constructor(e,n,a,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=a,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,a=this.data.count;n<a;n++)Xn.fromBufferAttribute(this,n),Xn.applyMatrix4(e),this.setXYZ(n,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let n=0,a=this.count;n<a;n++)Xn.fromBufferAttribute(this,n),Xn.applyNormalMatrix(e),this.setXYZ(n,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let n=0,a=this.count;n<a;n++)Xn.fromBufferAttribute(this,n),Xn.transformDirection(e),this.setXYZ(n,Xn.x,Xn.y,Xn.z);return this}getComponent(e,n){let a=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(a=Xi(a,this.array)),a}setComponent(e,n,a){return this.normalized&&(a=Xt(a,this.array)),this.data.array[e*this.data.stride+this.offset+n]=a,this}setX(e,n){return this.normalized&&(n=Xt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=Xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=Xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=Xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Xi(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Xi(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Xi(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Xi(n,this.array)),n}setXY(e,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(n=Xt(n,this.array),a=Xt(a,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=a,this}setXYZ(e,n,a,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=Xt(n,this.array),a=Xt(a,this.array),r=Xt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=a,this.data.array[e+2]=r,this}setXYZW(e,n,a,r,c){return e=e*this.data.stride+this.offset,this.normalized&&(n=Xt(n,this.array),a=Xt(a,this.array),r=Xt(r,this.array),c=Xt(c,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=a,this.data.array[e+2]=r,this.data.array[e+3]=c,this}clone(e){if(e===void 0){Du("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let a=0;a<this.count;a++){const r=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)n.push(this.data.array[r+c])}return new Yn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Wp(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Du("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let a=0;a<this.count;a++){const r=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)n.push(this.data.array[r+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let qb=0;class ca extends mo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qb++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=io,this.side=qa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Bd,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=J_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const a=e[n];if(a===void 0){$e(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){$e(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(a):r&&r.isVector3&&a&&a.isVector3?r.copy(a):this[n]=a}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==io&&(a.blending=this.blending),this.side!==qa&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==Id&&(a.blendSrc=this.blendSrc),this.blendDst!==Bd&&(a.blendDst=this.blendDst),this.blendEquation!==ar&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==J_&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(a.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.allowOverride===!1&&(a.allowOverride=!1),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function r(c){const u=[];for(const h in c){const p=c[h];delete p.metadata,u.push(p)}return u}if(n){const c=r(e.textures),u=r(e.images);c.length>0&&(a.textures=c),u.length>0&&(a.images=u)}return a}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let a=null;if(n!==null){const r=n.length;a=new Array(r);for(let c=0;c!==r;++c)a[c]=n[c].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const za=new Q,_d=new Q,$c=new Q,Rs=new Q,vd=new Q,eu=new Q,xd=new Q;class Pu{constructor(e=new Q,n=new Q(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,za)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=za.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(za.copy(this.origin).addScaledVector(this.direction,n),za.distanceToSquared(e))}distanceSqToSegment(e,n,a,r){_d.copy(e).add(n).multiplyScalar(.5),$c.copy(n).sub(e).normalize(),Rs.copy(this.origin).sub(_d);const c=e.distanceTo(n)*.5,u=-this.direction.dot($c),h=Rs.dot(this.direction),p=-Rs.dot($c),d=Rs.lengthSq(),g=Math.abs(1-u*u);let v,_,x,b;if(g>0)if(v=u*p-h,_=u*h-p,b=c*g,v>=0)if(_>=-b)if(_<=b){const T=1/g;v*=T,_*=T,x=v*(v+u*_+2*h)+_*(u*v+_+2*p)+d}else _=c,v=Math.max(0,-(u*_+h)),x=-v*v+_*(_+2*p)+d;else _=-c,v=Math.max(0,-(u*_+h)),x=-v*v+_*(_+2*p)+d;else _<=-b?(v=Math.max(0,-(-u*c+h)),_=v>0?-c:Math.min(Math.max(-c,-p),c),x=-v*v+_*(_+2*p)+d):_<=b?(v=0,_=Math.min(Math.max(-c,-p),c),x=_*(_+2*p)+d):(v=Math.max(0,-(u*c+h)),_=v>0?c:Math.min(Math.max(-c,-p),c),x=-v*v+_*(_+2*p)+d);else _=u>0?-c:c,v=Math.max(0,-(u*_+h)),x=-v*v+_*(_+2*p)+d;return a&&a.copy(this.origin).addScaledVector(this.direction,v),r&&r.copy(_d).addScaledVector($c,_),x}intersectSphere(e,n){za.subVectors(e.center,this.origin);const a=za.dot(this.direction),r=za.dot(za)-a*a,c=e.radius*e.radius;if(r>c)return null;const u=Math.sqrt(c-r),h=a-u,p=a+u;return p<0?null:h<0?this.at(p,n):this.at(h,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(e.normal)+e.constant)/n;return a>=0?a:null}intersectPlane(e,n){const a=this.distanceToPlane(e);return a===null?null:this.at(a,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let a,r,c,u,h,p;const d=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,_=this.origin;return d>=0?(a=(e.min.x-_.x)*d,r=(e.max.x-_.x)*d):(a=(e.max.x-_.x)*d,r=(e.min.x-_.x)*d),g>=0?(c=(e.min.y-_.y)*g,u=(e.max.y-_.y)*g):(c=(e.max.y-_.y)*g,u=(e.min.y-_.y)*g),a>u||c>r||((c>a||isNaN(a))&&(a=c),(u<r||isNaN(r))&&(r=u),v>=0?(h=(e.min.z-_.z)*v,p=(e.max.z-_.z)*v):(h=(e.max.z-_.z)*v,p=(e.min.z-_.z)*v),a>p||h>r)||((h>a||a!==a)&&(a=h),(p<r||r!==r)&&(r=p),r<0)?null:this.at(a>=0?a:r,n)}intersectsBox(e){return this.intersectBox(e,za)!==null}intersectTriangle(e,n,a,r,c){vd.subVectors(n,e),eu.subVectors(a,e),xd.crossVectors(vd,eu);let u=this.direction.dot(xd),h;if(u>0){if(r)return null;h=1}else if(u<0)h=-1,u=-u;else return null;Rs.subVectors(this.origin,e);const p=h*this.direction.dot(eu.crossVectors(Rs,eu));if(p<0)return null;const d=h*this.direction.dot(vd.cross(Rs));if(d<0||p+d>u)return null;const g=-h*Rs.dot(xd);return g<0?null:this.at(g/u,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ni extends ca{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fa,this.combine=_x,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dv=new yt,Js=new Pu,tu=new pa,pv=new Q,nu=new Q,iu=new Q,au=new Q,yd=new Q,su=new Q,mv=new Q,ru=new Q;class kt extends sn{constructor(e=new vi,n=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const r=n[a[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=r.length;c<u;c++){const h=r[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,n){const a=this.geometry,r=a.attributes.position,c=a.morphAttributes.position,u=a.morphTargetsRelative;n.fromBufferAttribute(r,e);const h=this.morphTargetInfluences;if(c&&h){su.set(0,0,0);for(let p=0,d=c.length;p<d;p++){const g=h[p],v=c[p];g!==0&&(yd.fromBufferAttribute(v,e),u?su.addScaledVector(yd,g):su.addScaledVector(yd.sub(n),g))}n.add(su)}return n}raycast(e,n){const a=this.geometry,r=this.material,c=this.matrixWorld;r!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),tu.copy(a.boundingSphere),tu.applyMatrix4(c),Js.copy(e.ray).recast(e.near),!(tu.containsPoint(Js.origin)===!1&&(Js.intersectSphere(tu,pv)===null||Js.origin.distanceToSquared(pv)>(e.far-e.near)**2))&&(dv.copy(c).invert(),Js.copy(e.ray).applyMatrix4(dv),!(a.boundingBox!==null&&Js.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,n,Js)))}_computeIntersections(e,n,a){let r;const c=this.geometry,u=this.material,h=c.index,p=c.attributes.position,d=c.attributes.uv,g=c.attributes.uv1,v=c.attributes.normal,_=c.groups,x=c.drawRange;if(h!==null)if(Array.isArray(u))for(let b=0,T=_.length;b<T;b++){const S=_[b],y=u[S.materialIndex],R=Math.max(S.start,x.start),L=Math.min(h.count,Math.min(S.start+S.count,x.start+x.count));for(let C=R,O=L;C<O;C+=3){const U=h.getX(C),P=h.getX(C+1),A=h.getX(C+2);r=ou(this,y,e,a,d,g,v,U,P,A),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=S.materialIndex,n.push(r))}}else{const b=Math.max(0,x.start),T=Math.min(h.count,x.start+x.count);for(let S=b,y=T;S<y;S+=3){const R=h.getX(S),L=h.getX(S+1),C=h.getX(S+2);r=ou(this,u,e,a,d,g,v,R,L,C),r&&(r.faceIndex=Math.floor(S/3),n.push(r))}}else if(p!==void 0)if(Array.isArray(u))for(let b=0,T=_.length;b<T;b++){const S=_[b],y=u[S.materialIndex],R=Math.max(S.start,x.start),L=Math.min(p.count,Math.min(S.start+S.count,x.start+x.count));for(let C=R,O=L;C<O;C+=3){const U=C,P=C+1,A=C+2;r=ou(this,y,e,a,d,g,v,U,P,A),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=S.materialIndex,n.push(r))}}else{const b=Math.max(0,x.start),T=Math.min(p.count,x.start+x.count);for(let S=b,y=T;S<y;S+=3){const R=S,L=S+1,C=S+2;r=ou(this,u,e,a,d,g,v,R,L,C),r&&(r.faceIndex=Math.floor(S/3),n.push(r))}}}}function Yb(o,e,n,a,r,c,u,h){let p;if(e.side===ii?p=a.intersectTriangle(u,c,r,!0,h):p=a.intersectTriangle(r,c,u,e.side===qa,h),p===null)return null;ru.copy(h),ru.applyMatrix4(o.matrixWorld);const d=n.ray.origin.distanceTo(ru);return d<n.near||d>n.far?null:{distance:d,point:ru.clone(),object:o}}function ou(o,e,n,a,r,c,u,h,p,d){o.getVertexPosition(h,nu),o.getVertexPosition(p,iu),o.getVertexPosition(d,au);const g=Yb(o,e,n,a,nu,iu,au,mv);if(g){const v=new Q;Wi.getBarycoord(mv,nu,iu,au,v),r&&(g.uv=Wi.getInterpolatedAttribute(r,h,p,d,v,new Nt)),c&&(g.uv1=Wi.getInterpolatedAttribute(c,h,p,d,v,new Nt)),u&&(g.normal=Wi.getInterpolatedAttribute(u,h,p,d,v,new Q),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const _={a:h,b:p,c:d,normal:new Q,materialIndex:0};Wi.getNormal(nu,iu,au,_.normal),g.face=_,g.barycoord=v}return g}const gv=new Q,_v=new $t,vv=new $t,jb=new Q,xv=new yt,lu=new Q,Sd=new pa,yv=new yt,Md=new Pu;class Kb extends kt{constructor(e,n){super(e,n),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Y_,this.bindMatrix=new yt,this.bindMatrixInverse=new yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new da),this.boundingBox.makeEmpty();const n=e.getAttribute("position");for(let a=0;a<n.count;a++)this.getVertexPosition(a,lu),this.boundingBox.expandByPoint(lu)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pa),this.boundingSphere.makeEmpty();const n=e.getAttribute("position");for(let a=0;a<n.count;a++)this.getVertexPosition(a,lu),this.boundingSphere.expandByPoint(lu)}copy(e,n){return super.copy(e,n),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,n){const a=this.material,r=this.matrixWorld;a!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sd.copy(this.boundingSphere),Sd.applyMatrix4(r),e.ray.intersectsSphere(Sd)!==!1&&(yv.copy(r).invert(),Md.copy(e.ray).applyMatrix4(yv),!(this.boundingBox!==null&&Md.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,n,Md)))}getVertexPosition(e,n){return super.getVertexPosition(e,n),this.applyBoneTransform(e,n),n}bind(e,n){this.skeleton=e,n===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),n=this.matrixWorld),this.bindMatrix.copy(n),this.bindMatrixInverse.copy(n).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new $t,n=this.geometry.attributes.skinWeight;for(let a=0,r=n.count;a<r;a++){e.fromBufferAttribute(n,a);const c=1/e.manhattanLength();c!==1/0?e.multiplyScalar(c):e.set(1,0,0,0),n.setXYZW(a,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Y_?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===KM?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,n){const a=this.skeleton,r=this.geometry;_v.fromBufferAttribute(r.attributes.skinIndex,e),vv.fromBufferAttribute(r.attributes.skinWeight,e),gv.copy(n).applyMatrix4(this.bindMatrix),n.set(0,0,0);for(let c=0;c<4;c++){const u=vv.getComponent(c);if(u!==0){const h=_v.getComponent(c);xv.multiplyMatrices(a.bones[h].matrixWorld,a.boneInverses[h]),n.addScaledVector(jb.copy(gv).applyMatrix4(xv),u)}}return n.applyMatrix4(this.bindMatrixInverse)}}class Gx extends sn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class qp extends Tn{constructor(e=null,n=1,a=1,r,c,u,h,p,d=bn,g=bn,v,_){super(null,u,h,p,d,g,r,c,v,_),this.isDataTexture=!0,this.image={data:e,width:n,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Sv=new yt,Zb=new yt;class Yp{constructor(e=[],n=[]){this.uuid=Yi(),this.bones=e.slice(0),this.boneInverses=n,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,n=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),n.length===0)this.calculateInverses();else if(e.length!==n.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let a=0,r=this.bones.length;a<r;a++)this.boneInverses.push(new yt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,n=this.bones.length;e<n;e++){const a=new yt;this.bones[e]&&a.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(a)}}pose(){for(let e=0,n=this.bones.length;e<n;e++){const a=this.bones[e];a&&a.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,n=this.bones.length;e<n;e++){const a=this.bones[e];a&&(a.parent&&a.parent.isBone?(a.matrix.copy(a.parent.matrixWorld).invert(),a.matrix.multiply(a.matrixWorld)):a.matrix.copy(a.matrixWorld),a.matrix.decompose(a.position,a.quaternion,a.scale))}}update(){const e=this.bones,n=this.boneInverses,a=this.boneMatrices,r=this.boneTexture;for(let c=0,u=e.length;c<u;c++){const h=e[c]?e[c].matrixWorld:Zb;Sv.multiplyMatrices(h,n[c]),Sv.toArray(a,c*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Yp(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const n=new Float32Array(e*e*4);n.set(this.boneMatrices);const a=new qp(n,e,e,Ni,Li);return a.needsUpdate=!0,this.boneMatrices=n,this.boneTexture=a,this}getBoneByName(e){for(let n=0,a=this.bones.length;n<a;n++){const r=this.bones[n];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,n){this.uuid=e.uuid;for(let a=0,r=e.bones.length;a<r;a++){const c=e.bones[a];let u=n[c];u===void 0&&($e("Skeleton: No bone found with UUID:",c),u=new Gx),this.bones.push(u),this.boneInverses.push(new yt().fromArray(e.boneInverses[a]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const n=this.bones,a=this.boneInverses;for(let r=0,c=n.length;r<c;r++){const u=n[r];e.bones.push(u.uuid);const h=a[r];e.boneInverses.push(h.toArray())}return e}}class Tp extends Yn{constructor(e,n,a,r=1){super(e,n,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Jr=new yt,Mv=new yt,cu=[],bv=new da,Qb=new yt,ml=new kt,gl=new pa;class Jb extends kt{constructor(e,n,a){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Tp(new Float32Array(a*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<a;r++)this.setMatrixAt(r,Qb)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new da),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<n;a++)this.getMatrixAt(a,Jr),bv.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(bv)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new pa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<n;a++)this.getMatrixAt(a,Jr),gl.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(gl)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const a=n.morphTargetInfluences,r=this.morphTexture.source.data.data,c=a.length+1,u=e*c+1;for(let h=0;h<a.length;h++)a[h]=r[u+h]}raycast(e,n){const a=this.matrixWorld,r=this.count;if(ml.geometry=this.geometry,ml.material=this.material,ml.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gl.copy(this.boundingSphere),gl.applyMatrix4(a),e.ray.intersectsSphere(gl)!==!1))for(let c=0;c<r;c++){this.getMatrixAt(c,Jr),Mv.multiplyMatrices(a,Jr),ml.matrixWorld=Mv,ml.raycast(e,cu);for(let u=0,h=cu.length;u<h;u++){const p=cu[u];p.instanceId=c,p.object=this,n.push(p)}cu.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Tp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){const a=n.morphTargetInfluences,r=a.length+1;this.morphTexture===null&&(this.morphTexture=new qp(new Float32Array(r*this.count),r,this.count,Bp,Li));const c=this.morphTexture.source.data.data;let u=0;for(let d=0;d<a.length;d++)u+=a[d];const h=this.geometry.morphTargetsRelative?1:1-u,p=r*e;c[p]=h,c.set(a,p+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const bd=new Q,$b=new Q,eE=new _t;class ir{constructor(e=new Q(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,a,r){return this.normal.set(e,n,a),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,a){const r=bd.subVectors(a,n).cross($b.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const a=e.delta(bd),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/r;return c<0||c>1?null:n.copy(e.start).addScaledVector(a,c)}intersectsLine(e){const n=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return n<0&&a>0||a<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const a=n||eE.getNormalMatrix(e),r=this.coplanarPoint(bd).applyMatrix4(e),c=this.normal.applyMatrix3(a).normalize();return this.constant=-r.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $s=new pa,tE=new Nt(.5,.5),uu=new Q;class jp{constructor(e=new ir,n=new ir,a=new ir,r=new ir,c=new ir,u=new ir){this.planes=[e,n,a,r,c,u]}set(e,n,a,r,c,u){const h=this.planes;return h[0].copy(e),h[1].copy(n),h[2].copy(a),h[3].copy(r),h[4].copy(c),h[5].copy(u),this}copy(e){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,n=ra,a=!1){const r=this.planes,c=e.elements,u=c[0],h=c[1],p=c[2],d=c[3],g=c[4],v=c[5],_=c[6],x=c[7],b=c[8],T=c[9],S=c[10],y=c[11],R=c[12],L=c[13],C=c[14],O=c[15];if(r[0].setComponents(d-u,x-g,y-b,O-R).normalize(),r[1].setComponents(d+u,x+g,y+b,O+R).normalize(),r[2].setComponents(d+h,x+v,y+T,O+L).normalize(),r[3].setComponents(d-h,x-v,y-T,O-L).normalize(),a)r[4].setComponents(p,_,S,C).normalize(),r[5].setComponents(d-p,x-_,y-S,O-C).normalize();else if(r[4].setComponents(d-p,x-_,y-S,O-C).normalize(),n===ra)r[5].setComponents(d+p,x+_,y+S,O+C).normalize();else if(n===Ll)r[5].setComponents(p,_,S,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);const n=tE.distanceTo(e.center);return $s.radius=.7071067811865476+n,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){const n=this.planes,a=e.center,r=-e.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(a)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let a=0;a<6;a++){const r=n[a];if(uu.x=r.normal.x>0?e.max.x:e.min.x,uu.y=r.normal.y>0?e.max.y:e.min.y,uu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(uu)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vx extends ca{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Nu=new Q,Uu=new Q,Ev=new yt,_l=new Pu,fu=new pa,Ed=new Q,Tv=new Q;class Kp extends sn{constructor(e=new vi,n=new Vx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,a=[0];for(let r=1,c=n.count;r<c;r++)Nu.fromBufferAttribute(n,r-1),Uu.fromBufferAttribute(n,r),a[r]=a[r-1],a[r]+=Nu.distanceTo(Uu);e.setAttribute("lineDistance",new ai(a,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const a=this.geometry,r=this.matrixWorld,c=e.params.Line.threshold,u=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),fu.copy(a.boundingSphere),fu.applyMatrix4(r),fu.radius+=c,e.ray.intersectsSphere(fu)===!1)return;Ev.copy(r).invert(),_l.copy(e.ray).applyMatrix4(Ev);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,d=this.isLineSegments?2:1,g=a.index,_=a.attributes.position;if(g!==null){const x=Math.max(0,u.start),b=Math.min(g.count,u.start+u.count);for(let T=x,S=b-1;T<S;T+=d){const y=g.getX(T),R=g.getX(T+1),L=hu(this,e,_l,p,y,R,T);L&&n.push(L)}if(this.isLineLoop){const T=g.getX(b-1),S=g.getX(x),y=hu(this,e,_l,p,T,S,b-1);y&&n.push(y)}}else{const x=Math.max(0,u.start),b=Math.min(_.count,u.start+u.count);for(let T=x,S=b-1;T<S;T+=d){const y=hu(this,e,_l,p,T,T+1,T);y&&n.push(y)}if(this.isLineLoop){const T=hu(this,e,_l,p,b-1,x,b-1);T&&n.push(T)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const r=n[a[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=r.length;c<u;c++){const h=r[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function hu(o,e,n,a,r,c,u){const h=o.geometry.attributes.position;if(Nu.fromBufferAttribute(h,r),Uu.fromBufferAttribute(h,c),n.distanceSqToSegment(Nu,Uu,Ed,Tv)>a)return;Ed.applyMatrix4(o.matrixWorld);const d=e.ray.origin.distanceTo(Ed);if(!(d<e.near||d>e.far))return{distance:d,point:Tv.clone().applyMatrix4(o.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:o}}const Av=new Q,Rv=new Q;class nE extends Kp{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,a=[];for(let r=0,c=n.count;r<c;r+=2)Av.fromBufferAttribute(n,r),Rv.fromBufferAttribute(n,r+1),a[r]=r===0?0:a[r-1],a[r+1]=a[r]+Av.distanceTo(Rv);e.setAttribute("lineDistance",new ai(a,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class iE extends Kp{constructor(e,n){super(e,n),this.isLineLoop=!0,this.type="LineLoop"}}class kx extends ca{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const wv=new yt,Ap=new Pu,du=new pa,pu=new Q;class aE extends sn{constructor(e=new vi,n=new kx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const a=this.geometry,r=this.matrixWorld,c=e.params.Points.threshold,u=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),du.copy(a.boundingSphere),du.applyMatrix4(r),du.radius+=c,e.ray.intersectsSphere(du)===!1)return;wv.copy(r).invert(),Ap.copy(e.ray).applyMatrix4(wv);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,d=a.index,v=a.attributes.position;if(d!==null){const _=Math.max(0,u.start),x=Math.min(d.count,u.start+u.count);for(let b=_,T=x;b<T;b++){const S=d.getX(b);pu.fromBufferAttribute(v,S),Cv(pu,S,p,r,e,n,this)}}else{const _=Math.max(0,u.start),x=Math.min(v.count,u.start+u.count);for(let b=_,T=x;b<T;b++)pu.fromBufferAttribute(v,b),Cv(pu,b,p,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const r=n[a[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=r.length;c<u;c++){const h=r[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function Cv(o,e,n,a,r,c,u){const h=Ap.distanceSqToPoint(o);if(h<n){const p=new Q;Ap.closestPointToPoint(o,p),p.applyMatrix4(a);const d=r.ray.origin.distanceTo(p);if(d<r.near||d>r.far)return;c.push({distance:d,distanceToRay:Math.sqrt(h),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Xx extends Tn{constructor(e=[],n=or,a,r,c,u,h,p,d,g){super(e,n,a,r,c,u,h,p,d,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sE extends Tn{constructor(e,n,a,r,c,u,h,p,d){super(e,n,a,r,c,u,h,p,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ul extends Tn{constructor(e,n,a=ua,r,c,u,h=bn,p=bn,d,g=ja,v=1){if(g!==ja&&g!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:n,depth:v};super(_,r,c,u,h,p,g,a,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class rE extends Ul{constructor(e,n=ua,a=or,r,c,u=bn,h=bn,p,d=ja){const g={width:e,height:e,depth:1},v=[g,g,g,g,g,g];super(e,e,n,a,r,c,u,h,p,d),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Wx extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ki extends vi{constructor(e=1,n=1,a=1,r=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:a,widthSegments:r,heightSegments:c,depthSegments:u};const h=this;r=Math.floor(r),c=Math.floor(c),u=Math.floor(u);const p=[],d=[],g=[],v=[];let _=0,x=0;b("z","y","x",-1,-1,a,n,e,u,c,0),b("z","y","x",1,-1,a,n,-e,u,c,1),b("x","z","y",1,1,e,a,n,r,u,2),b("x","z","y",1,-1,e,a,-n,r,u,3),b("x","y","z",1,-1,e,n,a,r,c,4),b("x","y","z",-1,-1,e,n,-a,r,c,5),this.setIndex(p),this.setAttribute("position",new ai(d,3)),this.setAttribute("normal",new ai(g,3)),this.setAttribute("uv",new ai(v,2));function b(T,S,y,R,L,C,O,U,P,A,N){const $=C/P,H=O/A,Z=C/2,j=O/2,re=U/2,J=P+1,B=A+1;let z=0,ce=0;const pe=new Q;for(let Ee=0;Ee<B;Ee++){const F=Ee*H-j;for(let Y=0;Y<J;Y++){const he=Y*$-Z;pe[T]=he*R,pe[S]=F*L,pe[y]=re,d.push(pe.x,pe.y,pe.z),pe[T]=0,pe[S]=0,pe[y]=U>0?1:-1,g.push(pe.x,pe.y,pe.z),v.push(Y/P),v.push(1-Ee/A),z+=1}}for(let Ee=0;Ee<A;Ee++)for(let F=0;F<P;F++){const Y=_+F+J*Ee,he=_+F+J*(Ee+1),Re=_+(F+1)+J*(Ee+1),De=_+(F+1)+J*Ee;p.push(Y,he,De),p.push(he,Re,De),ce+=6}h.addGroup(x,ce,N),x+=ce,_+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class gi extends vi{constructor(e=1,n=1,a=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:a,heightSegments:r};const c=e/2,u=n/2,h=Math.floor(a),p=Math.floor(r),d=h+1,g=p+1,v=e/h,_=n/p,x=[],b=[],T=[],S=[];for(let y=0;y<g;y++){const R=y*_-u;for(let L=0;L<d;L++){const C=L*v-c;b.push(C,-R,0),T.push(0,0,1),S.push(L/h),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let R=0;R<h;R++){const L=R+d*y,C=R+d*(y+1),O=R+1+d*(y+1),U=R+1+d*y;x.push(L,C,U),x.push(C,O,U)}this.setIndex(x),this.setAttribute("position",new ai(b,3)),this.setAttribute("normal",new ai(T,3)),this.setAttribute("uv",new ai(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zp extends vi{constructor(e=1,n=32,a=16,r=0,c=Math.PI*2,u=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:a,phiStart:r,phiLength:c,thetaStart:u,thetaLength:h},n=Math.max(3,Math.floor(n)),a=Math.max(2,Math.floor(a));const p=Math.min(u+h,Math.PI);let d=0;const g=[],v=new Q,_=new Q,x=[],b=[],T=[],S=[];for(let y=0;y<=a;y++){const R=[],L=y/a;let C=0;y===0&&u===0?C=.5/n:y===a&&p===Math.PI&&(C=-.5/n);for(let O=0;O<=n;O++){const U=O/n;v.x=-e*Math.cos(r+U*c)*Math.sin(u+L*h),v.y=e*Math.cos(u+L*h),v.z=e*Math.sin(r+U*c)*Math.sin(u+L*h),b.push(v.x,v.y,v.z),_.copy(v).normalize(),T.push(_.x,_.y,_.z),S.push(U+C,1-L),R.push(d++)}g.push(R)}for(let y=0;y<a;y++)for(let R=0;R<n;R++){const L=g[y][R+1],C=g[y][R],O=g[y+1][R],U=g[y+1][R+1];(y!==0||u>0)&&x.push(L,C,U),(y!==a-1||p<Math.PI)&&x.push(C,O,U)}this.setIndex(x),this.setAttribute("position",new ai(b,3)),this.setAttribute("normal",new ai(T,3)),this.setAttribute("uv",new ai(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zp(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function uo(o){const e={};for(const n in o){e[n]={};for(const a in o[n]){const r=o[n][a];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][a]=null):e[n][a]=r.clone():Array.isArray(r)?e[n][a]=r.slice():e[n][a]=r}}return e}function Wn(o){const e={};for(let n=0;n<o.length;n++){const a=uo(o[n]);for(const r in a)e[r]=a[r]}return e}function oE(o){const e=[];for(let n=0;n<o.length;n++)e.push(o[n].clone());return e}function qx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}const lE={clone:uo,merge:Wn};var cE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ha extends ca{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cE,this.fragmentShader=uE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=oE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const u=this.uniforms[r].value;u&&u.isTexture?n.uniforms[r]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?n.uniforms[r]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[r]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[r]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[r]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[r]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[r]={type:"m4",value:u.toArray()}:n.uniforms[r]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const r in this.extensions)this.extensions[r]===!0&&(a[r]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}}class fE extends ha{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ga extends ca{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ox,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ma extends Ga{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class hE extends ca{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=JM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dE extends ca{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function mu(o,e){return!o||o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function pE(o){function e(r,c){return o[r]-o[c]}const n=o.length,a=new Array(n);for(let r=0;r!==n;++r)a[r]=r;return a.sort(e),a}function Dv(o,e,n){const a=o.length,r=new o.constructor(a);for(let c=0,u=0;u!==a;++c){const h=n[c]*e;for(let p=0;p!==e;++p)r[u++]=o[h+p]}return r}function Yx(o,e,n,a){let r=1,c=o[0];for(;c!==void 0&&c[a]===void 0;)c=o[r++];if(c===void 0)return;let u=c[a];if(u!==void 0)if(Array.isArray(u))do u=c[a],u!==void 0&&(e.push(c.time),n.push(...u)),c=o[r++];while(c!==void 0);else if(u.toArray!==void 0)do u=c[a],u!==void 0&&(e.push(c.time),u.toArray(n,n.length)),c=o[r++];while(c!==void 0);else do u=c[a],u!==void 0&&(e.push(c.time),n.push(u)),c=o[r++];while(c!==void 0)}class go{constructor(e,n,a,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(a),this.sampleValues=n,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){const n=this.parameterPositions;let a=this._cachedIndex,r=n[a],c=n[a-1];e:{t:{let u;n:{i:if(!(e<r)){for(let h=a+2;;){if(r===void 0){if(e<c)break i;return a=n.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===h)break;if(c=r,r=n[++a],e<r)break t}u=n.length;break n}if(!(e>=c)){const h=n[1];e<h&&(a=2,c=h);for(let p=a-2;;){if(c===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===p)break;if(r=c,c=n[--a-1],e>=c)break t}u=a,a=0;break n}break e}for(;a<u;){const h=a+u>>>1;e<n[h]?u=h:a=h+1}if(r=n[a],c=n[a-1],c===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return a=n.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,c,r)}return this.interpolate_(a,c,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const n=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=e*r;for(let u=0;u!==r;++u)n[u]=a[c+u];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class mE extends go{constructor(e,n,a,r){super(e,n,a,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:K_,endingEnd:K_}}intervalChanged_(e,n,a){const r=this.parameterPositions;let c=e-2,u=e+1,h=r[c],p=r[u];if(h===void 0)switch(this.getSettings_().endingStart){case Z_:c=e,h=2*n-a;break;case Q_:c=r.length-2,h=n+r[c]-r[c+1];break;default:c=e,h=a}if(p===void 0)switch(this.getSettings_().endingEnd){case Z_:u=e,p=2*a-n;break;case Q_:u=1,p=a+r[1]-r[0];break;default:u=e-1,p=n}const d=(a-n)*.5,g=this.valueSize;this._weightPrev=d/(n-h),this._weightNext=d/(p-a),this._offsetPrev=c*g,this._offsetNext=u*g}interpolate_(e,n,a,r){const c=this.resultBuffer,u=this.sampleValues,h=this.valueSize,p=e*h,d=p-h,g=this._offsetPrev,v=this._offsetNext,_=this._weightPrev,x=this._weightNext,b=(a-n)/(r-n),T=b*b,S=T*b,y=-_*S+2*_*T-_*b,R=(1+_)*S+(-1.5-2*_)*T+(-.5+_)*b+1,L=(-1-x)*S+(1.5+x)*T+.5*b,C=x*S-x*T;for(let O=0;O!==h;++O)c[O]=y*u[g+O]+R*u[d+O]+L*u[p+O]+C*u[v+O];return c}}class gE extends go{constructor(e,n,a,r){super(e,n,a,r)}interpolate_(e,n,a,r){const c=this.resultBuffer,u=this.sampleValues,h=this.valueSize,p=e*h,d=p-h,g=(a-n)/(r-n),v=1-g;for(let _=0;_!==h;++_)c[_]=u[d+_]*v+u[p+_]*g;return c}}class _E extends go{constructor(e,n,a,r){super(e,n,a,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class vE extends go{interpolate_(e,n,a,r){const c=this.resultBuffer,u=this.sampleValues,h=this.valueSize,p=e*h,d=p-h,g=this.settings||this.DefaultSettings_,v=g.inTangents,_=g.outTangents;if(!v||!_){const T=(a-n)/(r-n),S=1-T;for(let y=0;y!==h;++y)c[y]=u[d+y]*S+u[p+y]*T;return c}const x=h*2,b=e-1;for(let T=0;T!==h;++T){const S=u[d+T],y=u[p+T],R=b*x+T*2,L=_[R],C=_[R+1],O=e*x+T*2,U=v[O],P=v[O+1];let A=(a-n)/(r-n),N,$,H,Z,j;for(let re=0;re<8;re++){N=A*A,$=N*A,H=1-A,Z=H*H,j=Z*H;const B=j*n+3*Z*A*L+3*H*N*U+$*r-a;if(Math.abs(B)<1e-10)break;const z=3*Z*(L-n)+6*H*A*(U-L)+3*N*(r-U);if(Math.abs(z)<1e-10)break;A=A-B/z,A=Math.max(0,Math.min(1,A))}c[T]=j*S+3*Z*A*C+3*H*N*P+$*y}return c}}class ji{constructor(e,n,a,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mu(n,this.TimeBufferType),this.values=mu(a,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const n=e.constructor;let a;if(n.toJSON!==this.toJSON)a=n.toJSON(e);else{a={name:e.name,times:mu(e.times,Array),values:mu(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(a.interpolation=r)}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new _E(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gE(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mE(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const n=new vE(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.settings=this.settings),n}setInterpolation(e){let n;switch(e){case Cl:n=this.InterpolantFactoryMethodDiscrete;break;case Dl:n=this.InterpolantFactoryMethodLinear;break;case $h:n=this.InterpolantFactoryMethodSmooth;break;case j_:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){const a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return $e("KeyframeTrack:",a),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cl;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return $h;case this.InterpolantFactoryMethodBezier:return j_}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const n=this.times;for(let a=0,r=n.length;a!==r;++a)n[a]+=e}return this}scale(e){if(e!==1){const n=this.times;for(let a=0,r=n.length;a!==r;++a)n[a]*=e}return this}trim(e,n){const a=this.times,r=a.length;let c=0,u=r-1;for(;c!==r&&a[c]<e;)++c;for(;u!==-1&&a[u]>n;)--u;if(++u,c!==0||u!==r){c>=u&&(u=Math.max(u,1),c=u-1);const h=this.getValueSize();this.times=a.slice(c,u),this.values=this.values.slice(c*h,u*h)}return this}validate(){let e=!0;const n=this.getValueSize();n-Math.floor(n)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);const a=this.times,r=this.values,c=a.length;c===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let u=null;for(let h=0;h!==c;h++){const p=a[h];if(typeof p=="number"&&isNaN(p)){it("KeyframeTrack: Time is not a valid number.",this,h,p),e=!1;break}if(u!==null&&u>p){it("KeyframeTrack: Out of order keys.",this,h,p,u),e=!1;break}u=p}if(r!==void 0&&ob(r))for(let h=0,p=r.length;h!==p;++h){const d=r[h];if(isNaN(d)){it("KeyframeTrack: Value is not a valid number.",this,h,d),e=!1;break}}return e}optimize(){const e=this.times.slice(),n=this.values.slice(),a=this.getValueSize(),r=this.getInterpolation()===$h,c=e.length-1;let u=1;for(let h=1;h<c;++h){let p=!1;const d=e[h],g=e[h+1];if(d!==g&&(h!==1||d!==e[0]))if(r)p=!0;else{const v=h*a,_=v-a,x=v+a;for(let b=0;b!==a;++b){const T=n[v+b];if(T!==n[_+b]||T!==n[x+b]){p=!0;break}}}if(p){if(h!==u){e[u]=e[h];const v=h*a,_=u*a;for(let x=0;x!==a;++x)n[_+x]=n[v+x]}++u}}if(c>0){e[u]=e[c];for(let h=c*a,p=u*a,d=0;d!==a;++d)n[p+d]=n[h+d];++u}return u!==e.length?(this.times=e.slice(0,u),this.values=n.slice(0,u*a)):(this.times=e,this.values=n),this}clone(){const e=this.times.slice(),n=this.values.slice(),a=this.constructor,r=new a(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}}ji.prototype.ValueTypeName="";ji.prototype.TimeBufferType=Float32Array;ji.prototype.ValueBufferType=Float32Array;ji.prototype.DefaultInterpolation=Dl;class _o extends ji{constructor(e,n,a){super(e,n,a)}}_o.prototype.ValueTypeName="bool";_o.prototype.ValueBufferType=Array;_o.prototype.DefaultInterpolation=Cl;_o.prototype.InterpolantFactoryMethodLinear=void 0;_o.prototype.InterpolantFactoryMethodSmooth=void 0;class jx extends ji{constructor(e,n,a,r){super(e,n,a,r)}}jx.prototype.ValueTypeName="color";class fo extends ji{constructor(e,n,a,r){super(e,n,a,r)}}fo.prototype.ValueTypeName="number";class xE extends go{constructor(e,n,a,r){super(e,n,a,r)}interpolate_(e,n,a,r){const c=this.resultBuffer,u=this.sampleValues,h=this.valueSize,p=(a-n)/(r-n);let d=e*h;for(let g=d+h;d!==g;d+=4)Ka.slerpFlat(c,0,u,d-h,u,d,p);return c}}class ho extends ji{constructor(e,n,a,r){super(e,n,a,r)}InterpolantFactoryMethodLinear(e){return new xE(this.times,this.values,this.getValueSize(),e)}}ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;class vo extends ji{constructor(e,n,a){super(e,n,a)}}vo.prototype.ValueTypeName="string";vo.prototype.ValueBufferType=Array;vo.prototype.DefaultInterpolation=Cl;vo.prototype.InterpolantFactoryMethodLinear=void 0;vo.prototype.InterpolantFactoryMethodSmooth=void 0;class po extends ji{constructor(e,n,a,r){super(e,n,a,r)}}po.prototype.ValueTypeName="vector";class yE{constructor(e="",n=-1,a=[],r=ZM){this.name=e,this.tracks=a,this.duration=n,this.blendMode=r,this.uuid=Yi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const n=[],a=e.tracks,r=1/(e.fps||1);for(let u=0,h=a.length;u!==h;++u)n.push(ME(a[u]).scale(r));const c=new this(e.name,e.duration,n,e.blendMode);return c.uuid=e.uuid,c.userData=JSON.parse(e.userData||"{}"),c}static toJSON(e){const n=[],a=e.tracks,r={name:e.name,duration:e.duration,tracks:n,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let c=0,u=a.length;c!==u;++c)n.push(ji.toJSON(a[c]));return r}static CreateFromMorphTargetSequence(e,n,a,r){const c=n.length,u=[];for(let h=0;h<c;h++){let p=[],d=[];p.push((h+c-1)%c,h,(h+1)%c),d.push(0,1,0);const g=pE(p);p=Dv(p,1,g),d=Dv(d,1,g),!r&&p[0]===0&&(p.push(c),d.push(d[0])),u.push(new fo(".morphTargetInfluences["+n[h].name+"]",p,d).scale(1/a))}return new this(e,-1,u)}static findByName(e,n){let a=e;if(!Array.isArray(e)){const r=e;a=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<a.length;r++)if(a[r].name===n)return a[r];return null}static CreateClipsFromMorphTargetSequences(e,n,a){const r={},c=/^([\w-]*?)([\d]+)$/;for(let h=0,p=e.length;h<p;h++){const d=e[h],g=d.name.match(c);if(g&&g.length>1){const v=g[1];let _=r[v];_||(r[v]=_=[]),_.push(d)}}const u=[];for(const h in r)u.push(this.CreateFromMorphTargetSequence(h,r[h],n,a));return u}static parseAnimation(e,n){if($e("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return it("AnimationClip: No animation in JSONLoader data."),null;const a=function(v,_,x,b,T){if(x.length!==0){const S=[],y=[];Yx(x,S,y,b),S.length!==0&&T.push(new v(_,S,y))}},r=[],c=e.name||"default",u=e.fps||30,h=e.blendMode;let p=e.length||-1;const d=e.hierarchy||[];for(let v=0;v<d.length;v++){const _=d[v].keys;if(!(!_||_.length===0))if(_[0].morphTargets){const x={};let b;for(b=0;b<_.length;b++)if(_[b].morphTargets)for(let T=0;T<_[b].morphTargets.length;T++)x[_[b].morphTargets[T]]=-1;for(const T in x){const S=[],y=[];for(let R=0;R!==_[b].morphTargets.length;++R){const L=_[b];S.push(L.time),y.push(L.morphTarget===T?1:0)}r.push(new fo(".morphTargetInfluence["+T+"]",S,y))}p=x.length*u}else{const x=".bones["+n[v].name+"]";a(po,x+".position",_,"pos",r),a(ho,x+".quaternion",_,"rot",r),a(po,x+".scale",_,"scl",r)}}return r.length===0?null:new this(c,p,r,h)}resetDuration(){const e=this.tracks;let n=0;for(let a=0,r=e.length;a!==r;++a){const c=this.tracks[a];n=Math.max(n,c.times[c.times.length-1])}return this.duration=n,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let n=0;n<this.tracks.length;n++)e=e&&this.tracks[n].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let a=0;a<this.tracks.length;a++)e.push(this.tracks[a].clone());const n=new this.constructor(this.name,this.duration,e,this.blendMode);return n.userData=JSON.parse(JSON.stringify(this.userData)),n}toJSON(){return this.constructor.toJSON(this)}}function SE(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fo;case"vector":case"vector2":case"vector3":case"vector4":return po;case"color":return jx;case"quaternion":return ho;case"bool":case"boolean":return _o;case"string":return vo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function ME(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=SE(o.type);if(o.times===void 0){const n=[],a=[];Yx(o.keys,n,a,"value"),o.times=n,o.values=a}return e.parse!==void 0?e.parse(o):new e(o.name,o.times,o.values,o.interpolation)}const ka={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(Lv(o)||(this.files[o]=e))},get:function(o){if(this.enabled!==!1&&!Lv(o))return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};function Lv(o){try{const e=o.slice(o.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class bE{constructor(e,n,a){const r=this;let c=!1,u=0,h=0,p;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=a,this._abortController=null,this.itemStart=function(g){h++,c===!1&&r.onStart!==void 0&&r.onStart(g,u,h),c=!0},this.itemEnd=function(g){u++,r.onProgress!==void 0&&r.onProgress(g,u,h),u===h&&(c=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(g){r.onError!==void 0&&r.onError(g)},this.resolveURL=function(g){return p?p(g):g},this.setURLModifier=function(g){return p=g,this},this.addHandler=function(g,v){return d.push(g,v),this},this.removeHandler=function(g){const v=d.indexOf(g);return v!==-1&&d.splice(v,2),this},this.getHandler=function(g){for(let v=0,_=d.length;v<_;v+=2){const x=d[v],b=d[v+1];if(x.global&&(x.lastIndex=0),x.test(g))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const EE=new bE;class xo{constructor(e){this.manager=e!==void 0?e:EE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const a=this;return new Promise(function(r,c){a.load(e,r,n,c)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}xo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ha={};class TE extends Error{constructor(e,n){super(e),this.response=n}}class Kx extends xo{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,n,a,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=ka.get(`file:${e}`);if(c!==void 0)return this.manager.itemStart(e),setTimeout(()=>{n&&n(c),this.manager.itemEnd(e)},0),c;if(Ha[e]!==void 0){Ha[e].push({onLoad:n,onProgress:a,onError:r});return}Ha[e]=[],Ha[e].push({onLoad:n,onProgress:a,onError:r});const u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),h=this.mimeType,p=this.responseType;fetch(u).then(d=>{if(d.status===200||d.status===0){if(d.status===0&&$e("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||d.body===void 0||d.body.getReader===void 0)return d;const g=Ha[e],v=d.body.getReader(),_=d.headers.get("X-File-Size")||d.headers.get("Content-Length"),x=_?parseInt(_):0,b=x!==0;let T=0;const S=new ReadableStream({start(y){R();function R(){v.read().then(({done:L,value:C})=>{if(L)y.close();else{T+=C.byteLength;const O=new ProgressEvent("progress",{lengthComputable:b,loaded:T,total:x});for(let U=0,P=g.length;U<P;U++){const A=g[U];A.onProgress&&A.onProgress(O)}y.enqueue(C),R()}},L=>{y.error(L)})}}});return new Response(S)}else throw new TE(`fetch for "${d.url}" responded with ${d.status}: ${d.statusText}`,d)}).then(d=>{switch(p){case"arraybuffer":return d.arrayBuffer();case"blob":return d.blob();case"document":return d.text().then(g=>new DOMParser().parseFromString(g,h));case"json":return d.json();default:if(h==="")return d.text();{const v=/charset="?([^;"\s]*)"?/i.exec(h),_=v&&v[1]?v[1].toLowerCase():void 0,x=new TextDecoder(_);return d.arrayBuffer().then(b=>x.decode(b))}}}).then(d=>{ka.add(`file:${e}`,d);const g=Ha[e];delete Ha[e];for(let v=0,_=g.length;v<_;v++){const x=g[v];x.onLoad&&x.onLoad(d)}}).catch(d=>{const g=Ha[e];if(g===void 0)throw this.manager.itemError(e),d;delete Ha[e];for(let v=0,_=g.length;v<_;v++){const x=g[v];x.onError&&x.onError(d)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const $r=new WeakMap;class AE extends xo{constructor(e){super(e)}load(e,n,a,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=this,u=ka.get(`image:${e}`);if(u!==void 0){if(u.complete===!0)c.manager.itemStart(e),setTimeout(function(){n&&n(u),c.manager.itemEnd(e)},0);else{let v=$r.get(u);v===void 0&&(v=[],$r.set(u,v)),v.push({onLoad:n,onError:r})}return u}const h=Nl("img");function p(){g(),n&&n(this);const v=$r.get(this)||[];for(let _=0;_<v.length;_++){const x=v[_];x.onLoad&&x.onLoad(this)}$r.delete(this),c.manager.itemEnd(e)}function d(v){g(),r&&r(v),ka.remove(`image:${e}`);const _=$r.get(this)||[];for(let x=0;x<_.length;x++){const b=_[x];b.onError&&b.onError(v)}$r.delete(this),c.manager.itemError(e),c.manager.itemEnd(e)}function g(){h.removeEventListener("load",p,!1),h.removeEventListener("error",d,!1)}return h.addEventListener("load",p,!1),h.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),ka.add(`image:${e}`,h),c.manager.itemStart(e),h.src=e,h}}class Au extends xo{constructor(e){super(e)}load(e,n,a,r){const c=new Tn,u=new AE(this.manager);return u.setCrossOrigin(this.crossOrigin),u.setPath(this.path),u.load(e,function(h){c.image=h,c.needsUpdate=!0,n!==void 0&&n(c)},a,r),c}}class Iu extends sn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=n}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}const Td=new yt,Nv=new Q,Uv=new Q;class Qp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jp,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,a=this.matrix;Nv.setFromMatrixPosition(e.matrixWorld),n.position.copy(Nv),Uv.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Uv),n.updateMatrixWorld(),Td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Td,n.coordinateSystem,n.reversedDepth),n.coordinateSystem===Ll||n.reversedDepth?a.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(Td)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const gu=new Q,_u=new Ka,ta=new Q;class Zx extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=ra,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gu,_u,ta),ta.x===1&&ta.y===1&&ta.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gu,_u,ta.set(1,1,1)).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorld.decompose(gu,_u,ta),ta.x===1&&ta.y===1&&ta.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gu,_u,ta.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ws=new Q,Ov=new Nt,Pv=new Nt;class qn extends Zx{constructor(e=50,n=1,a=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=co*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(El*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return co*2*Math.atan(Math.tan(El*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,a){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,n){return this.getViewBounds(e,Ov,Pv),n.subVectors(Pv,Ov)}setViewOffset(e,n,a,r,c,u){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=r,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(El*.5*this.fov)/this.zoom,a=2*n,r=this.aspect*a,c=-.5*r;const u=this.view;if(this.view!==null&&this.view.enabled){const p=u.fullWidth,d=u.fullHeight;c+=u.offsetX*r/p,n-=u.offsetY*a/d,r*=u.width/p,a*=u.height/d}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+r,n,n-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class RE extends Qp{constructor(){super(new qn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,a=co*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,c=e.distance||n.far;(a!==n.fov||r!==n.aspect||c!==n.far)&&(n.fov=a,n.aspect=r,n.far=c,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class wE extends Iu{constructor(e,n,a=0,r=Math.PI/3,c=0,u=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.distance=a,this.angle=r,this.penumbra=c,this.decay=u,this.map=null,this.shadow=new RE}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class CE extends Qp{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}}class DE extends Iu{constructor(e,n,a=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=r,this.shadow=new CE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Bu extends Zx{constructor(e=-1,n=1,a=1,r=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=a,this.bottom=r,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,a,r,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=r,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let c=a-e,u=a+e,h=r+n,p=r-n;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=d*this.view.offsetX,u=c+d*this.view.width,h-=g*this.view.offsetY,p=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,u,h,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class LE extends Qp{constructor(){super(new Bu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qx extends Iu{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new LE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class NE extends Iu{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class Al{static extractUrlBase(e){const n=e.lastIndexOf("/");return n===-1?"./":e.slice(0,n+1)}static resolveURL(e,n){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(n)&&/^\//.test(e)&&(n=n.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:n+e)}}const Ad=new WeakMap;class UE extends xo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&$e("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&$e("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,n,a,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=this,u=ka.get(`image-bitmap:${e}`);if(u!==void 0){if(c.manager.itemStart(e),u.then){u.then(d=>{if(Ad.has(u)===!0)r&&r(Ad.get(u)),c.manager.itemError(e),c.manager.itemEnd(e);else return n&&n(d),c.manager.itemEnd(e),d});return}return setTimeout(function(){n&&n(u),c.manager.itemEnd(e)},0),u}const h={};h.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",h.headers=this.requestHeader,h.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const p=fetch(e,h).then(function(d){return d.blob()}).then(function(d){return createImageBitmap(d,Object.assign(c.options,{colorSpaceConversion:"none"}))}).then(function(d){return ka.add(`image-bitmap:${e}`,d),n&&n(d),c.manager.itemEnd(e),d}).catch(function(d){r&&r(d),Ad.set(p,d),ka.remove(`image-bitmap:${e}`),c.manager.itemError(e),c.manager.itemEnd(e)});ka.add(`image-bitmap:${e}`,p),c.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const eo=-90,to=1;class OE extends sn{constructor(e,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new qn(eo,to,e,n);r.layers=this.layers,this.add(r);const c=new qn(eo,to,e,n);c.layers=this.layers,this.add(c);const u=new qn(eo,to,e,n);u.layers=this.layers,this.add(u);const h=new qn(eo,to,e,n);h.layers=this.layers,this.add(h);const p=new qn(eo,to,e,n);p.layers=this.layers,this.add(p);const d=new qn(eo,to,e,n);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[a,r,c,u,h,p]=n;for(const d of n)this.remove(d);if(e===ra)a.up.set(0,1,0),a.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Ll)a.up.set(0,-1,0),a.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of n)this.add(d),d.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,u,h,p,d,g]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const T=a.texture.generateMipmaps;a.texture.generateMipmaps=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(a,0,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(a,1,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(a,2,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(a,3,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,p),e.setRenderTarget(a,4,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),a.texture.generateMipmaps=T,e.setRenderTarget(a,5,r),S&&e.autoClear===!1&&e.clearDepth(),e.render(n,g),e.setRenderTarget(v,_,x),e.xr.enabled=b,a.texture.needsPMREMUpdate=!0}}class PE extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Jp="\\[\\]\\.:\\/",IE=new RegExp("["+Jp+"]","g"),$p="[^"+Jp+"]",BE="[^"+Jp.replace("\\.","")+"]",FE=/((?:WC+[\/:])*)/.source.replace("WC",$p),zE=/(WCOD+)?/.source.replace("WCOD",BE),HE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$p),GE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$p),VE=new RegExp("^"+FE+zE+HE+GE+"$"),kE=["material","materials","bones","map"];class XE{constructor(e,n,a){const r=a||Wt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();const a=this._targetGroup.nCachedObjects_,r=this._bindings[a];r!==void 0&&r.getValue(e,n)}setValue(e,n){const a=this._bindings;for(let r=this._targetGroup.nCachedObjects_,c=a.length;r!==c;++r)a[r].setValue(e,n)}bind(){const e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,a=e.length;n!==a;++n)e[n].bind()}unbind(){const e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,a=e.length;n!==a;++n)e[n].unbind()}}class Wt{constructor(e,n,a){this.path=n,this.parsedPath=a||Wt.parseTrackName(n),this.node=Wt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,a){return e&&e.isAnimationObjectGroup?new Wt.Composite(e,n,a):new Wt(e,n,a)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(IE,"")}static parseTrackName(e){const n=VE.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const a={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=a.nodeName&&a.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const c=a.nodeName.substring(r+1);kE.indexOf(c)!==-1&&(a.nodeName=a.nodeName.substring(0,r),a.objectName=c)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return a}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){const a=e.skeleton.getBoneByName(n);if(a!==void 0)return a}if(e.children){const a=function(c){for(let u=0;u<c.length;u++){const h=c[u];if(h.name===n||h.uuid===n)return h;const p=a(h.children);if(p)return p}return null},r=a(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){const a=this.resolvedProperty;for(let r=0,c=a.length;r!==c;++r)e[n++]=a[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){const a=this.resolvedProperty;for(let r=0,c=a.length;r!==c;++r)a[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){const a=this.resolvedProperty;for(let r=0,c=a.length;r!==c;++r)a[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){const a=this.resolvedProperty;for(let r=0,c=a.length;r!==c;++r)a[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node;const n=this.parsedPath,a=n.objectName,r=n.propertyName;let c=n.propertyIndex;if(e||(e=Wt.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(a){let d=n.objectIndex;switch(a){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let g=0;g<e.length;g++)if(e[g].name===d){d=g;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[a]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[a]}if(d!==void 0){if(e[d]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}const u=e[r];if(u===void 0){const d=n.nodeName;it("PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",e);return}let h=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?h=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let p=this.BindingType.Direct;if(c!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[c]!==void 0&&(c=e.morphTargetDictionary[c])}p=this.BindingType.ArrayElement,this.resolvedProperty=u,this.propertyIndex=c}else u.fromArray!==void 0&&u.toArray!==void 0?(p=this.BindingType.HasFromToArray,this.resolvedProperty=u):Array.isArray(u)?(p=this.BindingType.EntireArray,this.resolvedProperty=u):this.propertyName=r;this.getValue=this.GetterByBindingType[p],this.setValue=this.SetterByBindingTypeAndVersioning[p][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Wt.Composite=XE;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Iv(o,e,n,a){const r=WE(a);switch(n){case Lx:return o*e;case Bp:return o*e/r.components*r.byteLength;case Fp:return o*e/r.components*r.byteLength;case lo:return o*e*2/r.components*r.byteLength;case zp:return o*e*2/r.components*r.byteLength;case Nx:return o*e*3/r.components*r.byteLength;case Ni:return o*e*4/r.components*r.byteLength;case Hp:return o*e*4/r.components*r.byteLength;case Mu:case bu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Eu:case Tu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case qd:case jd:return Math.max(o,16)*Math.max(e,8)/4;case Wd:case Yd:return Math.max(o,8)*Math.max(e,8)/2;case Kd:case Zd:case Jd:case $d:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Qd:case ep:case tp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case np:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ip:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case ap:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case sp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case rp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case op:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case lp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case cp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case up:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case fp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case hp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case dp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case pp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case mp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case gp:case _p:case vp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case xp:case yp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Sp:case Mp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function WE(o){switch(o){case _i:case Rx:return{byteLength:1,components:1};case Rl:case wx:case Ya:return{byteLength:2,components:1};case Pp:case Ip:return{byteLength:2,components:4};case ua:case Op:case Li:return{byteLength:4,components:1};case Cx:case Dx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Up}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Up);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jx(){let o=null,e=!1,n=null,a=null;function r(c,u){n(c,u),a=o.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(a=o.requestAnimationFrame(r),e=!0)},stop:function(){o.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(c){n=c},setContext:function(c){o=c}}}function qE(o){const e=new WeakMap;function n(h,p){const d=h.array,g=h.usage,v=d.byteLength,_=o.createBuffer();o.bindBuffer(p,_),o.bufferData(p,d,g),h.onUploadCallback();let x;if(d instanceof Float32Array)x=o.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=o.HALF_FLOAT;else if(d instanceof Uint16Array)h.isFloat16BufferAttribute?x=o.HALF_FLOAT:x=o.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=o.SHORT;else if(d instanceof Uint32Array)x=o.UNSIGNED_INT;else if(d instanceof Int32Array)x=o.INT;else if(d instanceof Int8Array)x=o.BYTE;else if(d instanceof Uint8Array)x=o.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:v}}function a(h,p,d){const g=p.array,v=p.updateRanges;if(o.bindBuffer(d,h),v.length===0)o.bufferSubData(d,0,g);else{v.sort((x,b)=>x.start-b.start);let _=0;for(let x=1;x<v.length;x++){const b=v[_],T=v[x];T.start<=b.start+b.count+1?b.count=Math.max(b.count,T.start+T.count-b.start):(++_,v[_]=T)}v.length=_+1;for(let x=0,b=v.length;x<b;x++){const T=v[x];o.bufferSubData(d,T.start*g.BYTES_PER_ELEMENT,g,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(o.deleteBuffer(p.buffer),e.delete(h))}function u(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=e.get(h);(!g||g.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const d=e.get(h);if(d===void 0)e.set(h,n(h,p));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(d.buffer,h,p),d.version=h.version}}return{get:r,remove:c,update:u}}var YE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jE=`#ifdef USE_ALPHAHASH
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
#endif`,KE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ZE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,JE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$E=`#ifdef USE_AOMAP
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
#endif`,eT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tT=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,nT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rT=`#ifdef USE_IRIDESCENCE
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
#endif`,oT=`#ifdef USE_BUMPMAP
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
#endif`,lT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,gT=`#define PI 3.141592653589793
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
} // validated`,_T=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vT=`vec3 transformedNormal = objectNormal;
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
#endif`,xT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ST=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,MT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bT="gl_FragColor = linearToOutputTexel( gl_FragColor );",ET=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TT=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,AT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,RT=`#ifdef USE_ENVMAP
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
#endif`,wT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,CT=`#ifdef USE_ENVMAP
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
#endif`,DT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,UT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,OT=`#ifdef USE_GRADIENTMAP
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
}`,PT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,IT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,BT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,FT=`uniform bool receiveShadow;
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
#endif`,zT=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,HT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,GT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,XT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,WT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qT=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#endif`,YT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,jT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ZT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$T=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nA=`#if defined( USE_POINTS_UV )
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
#endif`,iA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lA=`#ifdef USE_MORPHTARGETS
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
#endif`,cA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mA=`#ifdef USE_NORMALMAP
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
#endif`,gA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_A=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,MA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,RA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,CA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,LA=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,NA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,UA=`#ifdef USE_SKINNING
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
#endif`,OA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,PA=`#ifdef USE_SKINNING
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
#endif`,IA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,HA=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,GA=`#ifdef USE_TRANSMISSION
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
#endif`,VA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YA=`uniform sampler2D t2D;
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
}`,jA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ZA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JA=`#include <common>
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
}`,$A=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,e1=`#define DISTANCE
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
}`,t1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`uniform float scale;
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,o1=`uniform vec3 diffuse;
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
}`,l1=`#define LAMBERT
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
}`,c1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,u1=`#define MATCAP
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
}`,f1=`#define MATCAP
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
}`,h1=`#define NORMAL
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
}`,d1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,p1=`#define PHONG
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
}`,m1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,g1=`#define STANDARD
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
}`,_1=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,v1=`#define TOON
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
}`,x1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,y1=`uniform float size;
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
}`,S1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,b1=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,E1=`uniform float rotation;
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
}`,T1=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:YE,alphahash_pars_fragment:jE,alphamap_fragment:KE,alphamap_pars_fragment:ZE,alphatest_fragment:QE,alphatest_pars_fragment:JE,aomap_fragment:$E,aomap_pars_fragment:eT,batching_pars_vertex:tT,batching_vertex:nT,begin_vertex:iT,beginnormal_vertex:aT,bsdfs:sT,iridescence_fragment:rT,bumpmap_pars_fragment:oT,clipping_planes_fragment:lT,clipping_planes_pars_fragment:cT,clipping_planes_pars_vertex:uT,clipping_planes_vertex:fT,color_fragment:hT,color_pars_fragment:dT,color_pars_vertex:pT,color_vertex:mT,common:gT,cube_uv_reflection_fragment:_T,defaultnormal_vertex:vT,displacementmap_pars_vertex:xT,displacementmap_vertex:yT,emissivemap_fragment:ST,emissivemap_pars_fragment:MT,colorspace_fragment:bT,colorspace_pars_fragment:ET,envmap_fragment:TT,envmap_common_pars_fragment:AT,envmap_pars_fragment:RT,envmap_pars_vertex:wT,envmap_physical_pars_fragment:zT,envmap_vertex:CT,fog_vertex:DT,fog_pars_vertex:LT,fog_fragment:NT,fog_pars_fragment:UT,gradientmap_pars_fragment:OT,lightmap_pars_fragment:PT,lights_lambert_fragment:IT,lights_lambert_pars_fragment:BT,lights_pars_begin:FT,lights_toon_fragment:HT,lights_toon_pars_fragment:GT,lights_phong_fragment:VT,lights_phong_pars_fragment:kT,lights_physical_fragment:XT,lights_physical_pars_fragment:WT,lights_fragment_begin:qT,lights_fragment_maps:YT,lights_fragment_end:jT,logdepthbuf_fragment:KT,logdepthbuf_pars_fragment:ZT,logdepthbuf_pars_vertex:QT,logdepthbuf_vertex:JT,map_fragment:$T,map_pars_fragment:eA,map_particle_fragment:tA,map_particle_pars_fragment:nA,metalnessmap_fragment:iA,metalnessmap_pars_fragment:aA,morphinstance_vertex:sA,morphcolor_vertex:rA,morphnormal_vertex:oA,morphtarget_pars_vertex:lA,morphtarget_vertex:cA,normal_fragment_begin:uA,normal_fragment_maps:fA,normal_pars_fragment:hA,normal_pars_vertex:dA,normal_vertex:pA,normalmap_pars_fragment:mA,clearcoat_normal_fragment_begin:gA,clearcoat_normal_fragment_maps:_A,clearcoat_pars_fragment:vA,iridescence_pars_fragment:xA,opaque_fragment:yA,packing:SA,premultiplied_alpha_fragment:MA,project_vertex:bA,dithering_fragment:EA,dithering_pars_fragment:TA,roughnessmap_fragment:AA,roughnessmap_pars_fragment:RA,shadowmap_pars_fragment:wA,shadowmap_pars_vertex:CA,shadowmap_vertex:DA,shadowmask_pars_fragment:LA,skinbase_vertex:NA,skinning_pars_vertex:UA,skinning_vertex:OA,skinnormal_vertex:PA,specularmap_fragment:IA,specularmap_pars_fragment:BA,tonemapping_fragment:FA,tonemapping_pars_fragment:zA,transmission_fragment:HA,transmission_pars_fragment:GA,uv_pars_fragment:VA,uv_pars_vertex:kA,uv_vertex:XA,worldpos_vertex:WA,background_vert:qA,background_frag:YA,backgroundCube_vert:jA,backgroundCube_frag:KA,cube_vert:ZA,cube_frag:QA,depth_vert:JA,depth_frag:$A,distance_vert:e1,distance_frag:t1,equirect_vert:n1,equirect_frag:i1,linedashed_vert:a1,linedashed_frag:s1,meshbasic_vert:r1,meshbasic_frag:o1,meshlambert_vert:l1,meshlambert_frag:c1,meshmatcap_vert:u1,meshmatcap_frag:f1,meshnormal_vert:h1,meshnormal_frag:d1,meshphong_vert:p1,meshphong_frag:m1,meshphysical_vert:g1,meshphysical_frag:_1,meshtoon_vert:v1,meshtoon_frag:x1,points_vert:y1,points_frag:S1,shadow_vert:M1,shadow_frag:b1,sprite_vert:E1,sprite_frag:T1},Ie={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},aa={basic:{uniforms:Wn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Wn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Wn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Wn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Wn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new ht(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Wn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Wn([Ie.points,Ie.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Wn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Wn([Ie.common,Ie.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Wn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Wn([Ie.sprite,Ie.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Wn([Ie.common,Ie.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Wn([Ie.lights,Ie.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};aa.physical={uniforms:Wn([aa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const vu={r:0,b:0,g:0},er=new fa,A1=new yt;function R1(o,e,n,a,r,c){const u=new ht(0);let h=r===!0?0:1,p,d,g=null,v=0,_=null;function x(R){let L=R.isScene===!0?R.background:null;if(L&&L.isTexture){const C=R.backgroundBlurriness>0;L=e.get(L,C)}return L}function b(R){let L=!1;const C=x(R);C===null?S(u,h):C&&C.isColor&&(S(C,1),L=!0);const O=o.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,c):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,c),(o.autoClear||L)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function T(R,L){const C=x(L);C&&(C.isCubeTexture||C.mapping===Ou)?(d===void 0&&(d=new kt(new ki(1,1,1),new ha({name:"BackgroundCubeMaterial",uniforms:uo(aa.backgroundCube.uniforms),vertexShader:aa.backgroundCube.vertexShader,fragmentShader:aa.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(O,U,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(d)),er.copy(L.backgroundRotation),er.x*=-1,er.y*=-1,er.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),d.material.uniforms.envMap.value=C,d.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(A1.makeRotationFromEuler(er)),d.material.toneMapped=Lt.getTransfer(C.colorSpace)!==Vt,(g!==C||v!==C.version||_!==o.toneMapping)&&(d.material.needsUpdate=!0,g=C,v=C.version,_=o.toneMapping),d.layers.enableAll(),R.unshift(d,d.geometry,d.material,0,0,null)):C&&C.isTexture&&(p===void 0&&(p=new kt(new gi(2,2),new ha({name:"BackgroundMaterial",uniforms:uo(aa.background.uniforms),vertexShader:aa.background.vertexShader,fragmentShader:aa.background.fragmentShader,side:qa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=C,p.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,p.material.toneMapped=Lt.getTransfer(C.colorSpace)!==Vt,C.matrixAutoUpdate===!0&&C.updateMatrix(),p.material.uniforms.uvTransform.value.copy(C.matrix),(g!==C||v!==C.version||_!==o.toneMapping)&&(p.material.needsUpdate=!0,g=C,v=C.version,_=o.toneMapping),p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null))}function S(R,L){R.getRGB(vu,qx(o)),n.buffers.color.setClear(vu.r,vu.g,vu.b,L,c)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return u},setClearColor:function(R,L=1){u.set(R),h=L,S(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(R){h=R,S(u,h)},render:b,addToRenderList:T,dispose:y}}function w1(o,e){const n=o.getParameter(o.MAX_VERTEX_ATTRIBS),a={},r=_(null);let c=r,u=!1;function h(H,Z,j,re,J){let B=!1;const z=v(H,re,j,Z);c!==z&&(c=z,d(c.object)),B=x(H,re,j,J),B&&b(H,re,j,J),J!==null&&e.update(J,o.ELEMENT_ARRAY_BUFFER),(B||u)&&(u=!1,C(H,Z,j,re),J!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function p(){return o.createVertexArray()}function d(H){return o.bindVertexArray(H)}function g(H){return o.deleteVertexArray(H)}function v(H,Z,j,re){const J=re.wireframe===!0;let B=a[Z.id];B===void 0&&(B={},a[Z.id]=B);const z=H.isInstancedMesh===!0?H.id:0;let ce=B[z];ce===void 0&&(ce={},B[z]=ce);let pe=ce[j.id];pe===void 0&&(pe={},ce[j.id]=pe);let Ee=pe[J];return Ee===void 0&&(Ee=_(p()),pe[J]=Ee),Ee}function _(H){const Z=[],j=[],re=[];for(let J=0;J<n;J++)Z[J]=0,j[J]=0,re[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:j,attributeDivisors:re,object:H,attributes:{},index:null}}function x(H,Z,j,re){const J=c.attributes,B=Z.attributes;let z=0;const ce=j.getAttributes();for(const pe in ce)if(ce[pe].location>=0){const F=J[pe];let Y=B[pe];if(Y===void 0&&(pe==="instanceMatrix"&&H.instanceMatrix&&(Y=H.instanceMatrix),pe==="instanceColor"&&H.instanceColor&&(Y=H.instanceColor)),F===void 0||F.attribute!==Y||Y&&F.data!==Y.data)return!0;z++}return c.attributesNum!==z||c.index!==re}function b(H,Z,j,re){const J={},B=Z.attributes;let z=0;const ce=j.getAttributes();for(const pe in ce)if(ce[pe].location>=0){let F=B[pe];F===void 0&&(pe==="instanceMatrix"&&H.instanceMatrix&&(F=H.instanceMatrix),pe==="instanceColor"&&H.instanceColor&&(F=H.instanceColor));const Y={};Y.attribute=F,F&&F.data&&(Y.data=F.data),J[pe]=Y,z++}c.attributes=J,c.attributesNum=z,c.index=re}function T(){const H=c.newAttributes;for(let Z=0,j=H.length;Z<j;Z++)H[Z]=0}function S(H){y(H,0)}function y(H,Z){const j=c.newAttributes,re=c.enabledAttributes,J=c.attributeDivisors;j[H]=1,re[H]===0&&(o.enableVertexAttribArray(H),re[H]=1),J[H]!==Z&&(o.vertexAttribDivisor(H,Z),J[H]=Z)}function R(){const H=c.newAttributes,Z=c.enabledAttributes;for(let j=0,re=Z.length;j<re;j++)Z[j]!==H[j]&&(o.disableVertexAttribArray(j),Z[j]=0)}function L(H,Z,j,re,J,B,z){z===!0?o.vertexAttribIPointer(H,Z,j,J,B):o.vertexAttribPointer(H,Z,j,re,J,B)}function C(H,Z,j,re){T();const J=re.attributes,B=j.getAttributes(),z=Z.defaultAttributeValues;for(const ce in B){const pe=B[ce];if(pe.location>=0){let Ee=J[ce];if(Ee===void 0&&(ce==="instanceMatrix"&&H.instanceMatrix&&(Ee=H.instanceMatrix),ce==="instanceColor"&&H.instanceColor&&(Ee=H.instanceColor)),Ee!==void 0){const F=Ee.normalized,Y=Ee.itemSize,he=e.get(Ee);if(he===void 0)continue;const Re=he.buffer,De=he.type,ie=he.bytesPerElement,ge=De===o.INT||De===o.UNSIGNED_INT||Ee.gpuType===Op;if(Ee.isInterleavedBufferAttribute){const Te=Ee.data,Fe=Te.stride,Qe=Ee.offset;if(Te.isInstancedInterleavedBuffer){for(let Je=0;Je<pe.locationSize;Je++)y(pe.location+Je,Te.meshPerAttribute);H.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Je=0;Je<pe.locationSize;Je++)S(pe.location+Je);o.bindBuffer(o.ARRAY_BUFFER,Re);for(let Je=0;Je<pe.locationSize;Je++)L(pe.location+Je,Y/pe.locationSize,De,F,Fe*ie,(Qe+Y/pe.locationSize*Je)*ie,ge)}else{if(Ee.isInstancedBufferAttribute){for(let Te=0;Te<pe.locationSize;Te++)y(pe.location+Te,Ee.meshPerAttribute);H.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Te=0;Te<pe.locationSize;Te++)S(pe.location+Te);o.bindBuffer(o.ARRAY_BUFFER,Re);for(let Te=0;Te<pe.locationSize;Te++)L(pe.location+Te,Y/pe.locationSize,De,F,Y*ie,Y/pe.locationSize*Te*ie,ge)}}else if(z!==void 0){const F=z[ce];if(F!==void 0)switch(F.length){case 2:o.vertexAttrib2fv(pe.location,F);break;case 3:o.vertexAttrib3fv(pe.location,F);break;case 4:o.vertexAttrib4fv(pe.location,F);break;default:o.vertexAttrib1fv(pe.location,F)}}}}R()}function O(){N();for(const H in a){const Z=a[H];for(const j in Z){const re=Z[j];for(const J in re){const B=re[J];for(const z in B)g(B[z].object),delete B[z];delete re[J]}}delete a[H]}}function U(H){if(a[H.id]===void 0)return;const Z=a[H.id];for(const j in Z){const re=Z[j];for(const J in re){const B=re[J];for(const z in B)g(B[z].object),delete B[z];delete re[J]}}delete a[H.id]}function P(H){for(const Z in a){const j=a[Z];for(const re in j){const J=j[re];if(J[H.id]===void 0)continue;const B=J[H.id];for(const z in B)g(B[z].object),delete B[z];delete J[H.id]}}}function A(H){for(const Z in a){const j=a[Z],re=H.isInstancedMesh===!0?H.id:0,J=j[re];if(J!==void 0){for(const B in J){const z=J[B];for(const ce in z)g(z[ce].object),delete z[ce];delete J[B]}delete j[re],Object.keys(j).length===0&&delete a[Z]}}}function N(){$(),u=!0,c!==r&&(c=r,d(c.object))}function $(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:h,reset:N,resetDefaultState:$,dispose:O,releaseStatesOfGeometry:U,releaseStatesOfObject:A,releaseStatesOfProgram:P,initAttributes:T,enableAttribute:S,disableUnusedAttributes:R}}function C1(o,e,n){let a;function r(d){a=d}function c(d,g){o.drawArrays(a,d,g),n.update(g,a,1)}function u(d,g,v){v!==0&&(o.drawArraysInstanced(a,d,g,v),n.update(g,a,v))}function h(d,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,d,0,g,0,v);let x=0;for(let b=0;b<v;b++)x+=g[b];n.update(x,a,1)}function p(d,g,v,_){if(v===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let b=0;b<d.length;b++)u(d[b],g[b],_[b]);else{x.multiDrawArraysInstancedWEBGL(a,d,0,g,0,_,0,v);let b=0;for(let T=0;T<v;T++)b+=g[T]*_[T];n.update(b,a,1)}}this.setMode=r,this.render=c,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function D1(o,e,n,a){let r;function c(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");r=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function u(P){return!(P!==Ni&&a.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(P){const A=P===Ya&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==_i&&a.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Li&&!A)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=n.precision!==void 0?n.precision:"highp";const g=p(d);g!==d&&($e("WebGLRenderer:",d,"not supported, using",g,"instead."),d=g);const v=n.logarithmicDepthBuffer===!0,_=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),R=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),O=o.getParameter(o.MAX_SAMPLES),U=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:u,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:x,maxVertexTextures:b,maxTextureSize:T,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:R,maxVaryings:L,maxFragmentUniforms:C,maxSamples:O,samples:U}}function L1(o){const e=this;let n=null,a=0,r=!1,c=!1;const u=new ir,h=new _t,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const x=v.length!==0||_||a!==0||r;return r=_,a=v.length,x},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,_){n=g(v,_,0)},this.setState=function(v,_,x){const b=v.clippingPlanes,T=v.clipIntersection,S=v.clipShadows,y=o.get(v);if(!r||b===null||b.length===0||c&&!S)c?g(null):d();else{const R=c?0:a,L=R*4;let C=y.clippingState||null;p.value=C,C=g(b,_,L,x);for(let O=0;O!==L;++O)C[O]=n[O];y.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function d(){p.value!==n&&(p.value=n,p.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0}function g(v,_,x,b){const T=v!==null?v.length:0;let S=null;if(T!==0){if(S=p.value,b!==!0||S===null){const y=x+T*4,R=_.matrixWorldInverse;h.getNormalMatrix(R),(S===null||S.length<y)&&(S=new Float32Array(y));for(let L=0,C=x;L!==T;++L,C+=4)u.copy(v[L]).applyMatrix4(R,h),u.normal.toArray(S,C),S[C+3]=u.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,S}}const Ls=4,Bv=[.125,.215,.35,.446,.526,.582],sr=20,N1=256,vl=new Bu,Fv=new ht;let Rd=null,wd=0,Cd=0,Dd=!1;const U1=new Q;class zv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,a=.1,r=100,c={}){const{size:u=256,position:h=U1}=c;Rd=this._renderer.getRenderTarget(),wd=this._renderer.getActiveCubeFace(),Cd=this._renderer.getActiveMipmapLevel(),Dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,a,r,p,h),n>0&&this._blur(p,0,0,n),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Rd,wd,Cd),this._renderer.xr.enabled=Dd,e.scissorTest=!1,no(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===or||e.mapping===oo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rd=this._renderer.getRenderTarget(),wd=this._renderer.getActiveCubeFace(),Cd=this._renderer.getActiveMipmapLevel(),Dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=n||this._allocateTargets();return this._textureToCubeUV(e,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,a={magFilter:En,minFilter:En,generateMipmaps:!1,type:Ya,format:Ni,colorSpace:jn,depthBuffer:!1},r=Hv(e,n,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hv(e,n,a);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=O1(c)),this._blurMaterial=I1(c,e,n),this._ggxMaterial=P1(c,e,n)}return r}_compileMaterial(e){const n=new kt(new vi,e);this._renderer.compile(n,vl)}_sceneToCubeUV(e,n,a,r,c){const p=new qn(90,1,n,a),d=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],v=this._renderer,_=v.autoClear,x=v.toneMapping;v.getClearColor(Fv),v.toneMapping=oa,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(r),v.clearDepth(),v.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new kt(new ki,new ni({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1})));const T=this._backgroundBox,S=T.material;let y=!1;const R=e.background;R?R.isColor&&(S.color.copy(R),e.background=null,y=!0):(S.color.copy(Fv),y=!0);for(let L=0;L<6;L++){const C=L%3;C===0?(p.up.set(0,d[L],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+g[L],c.y,c.z)):C===1?(p.up.set(0,0,d[L]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+g[L],c.z)):(p.up.set(0,d[L],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+g[L]));const O=this._cubeSize;no(r,C*O,L>2?O:0,O,O),v.setRenderTarget(r),y&&v.render(T,p),v.render(e,p)}v.toneMapping=x,v.autoClear=_,e.background=R}_textureToCubeUV(e,n){const a=this._renderer,r=e.mapping===or||e.mapping===oo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gv());const c=r?this._cubemapMaterial:this._equirectMaterial,u=this._lodMeshes[0];u.material=c;const h=c.uniforms;h.envMap.value=e;const p=this._cubeSize;no(n,0,0,3*p,2*p),a.setRenderTarget(n),a.render(u,vl)}_applyPMREM(e){const n=this._renderer,a=n.autoClear;n.autoClear=!1;const r=this._lodMeshes.length;for(let c=1;c<r;c++)this._applyGGXFilter(e,c-1,c);n.autoClear=a}_applyGGXFilter(e,n,a){const r=this._renderer,c=this._pingPongRenderTarget,u=this._ggxMaterial,h=this._lodMeshes[a];h.material=u;const p=u.uniforms,d=a/(this._lodMeshes.length-1),g=n/(this._lodMeshes.length-1),v=Math.sqrt(d*d-g*g),_=0+d*1.25,x=v*_,{_lodMax:b}=this,T=this._sizeLods[a],S=3*T*(a>b-Ls?a-b+Ls:0),y=4*(this._cubeSize-T);p.envMap.value=e.texture,p.roughness.value=x,p.mipInt.value=b-n,no(c,S,y,3*T,2*T),r.setRenderTarget(c),r.render(h,vl),p.envMap.value=c.texture,p.roughness.value=0,p.mipInt.value=b-a,no(e,S,y,3*T,2*T),r.setRenderTarget(e),r.render(h,vl)}_blur(e,n,a,r,c){const u=this._pingPongRenderTarget;this._halfBlur(e,u,n,a,r,"latitudinal",c),this._halfBlur(u,e,a,a,r,"longitudinal",c)}_halfBlur(e,n,a,r,c,u,h){const p=this._renderer,d=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&it("blur direction must be either latitudinal or longitudinal!");const g=3,v=this._lodMeshes[r];v.material=d;const _=d.uniforms,x=this._sizeLods[a]-1,b=isFinite(c)?Math.PI/(2*x):2*Math.PI/(2*sr-1),T=c/b,S=isFinite(c)?1+Math.floor(g*T):sr;S>sr&&$e(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${sr}`);const y=[];let R=0;for(let P=0;P<sr;++P){const A=P/T,N=Math.exp(-A*A/2);y.push(N),P===0?R+=N:P<S&&(R+=2*N)}for(let P=0;P<y.length;P++)y[P]=y[P]/R;_.envMap.value=e.texture,_.samples.value=S,_.weights.value=y,_.latitudinal.value=u==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:L}=this;_.dTheta.value=b,_.mipInt.value=L-a;const C=this._sizeLods[r],O=3*C*(r>L-Ls?r-L+Ls:0),U=4*(this._cubeSize-C);no(n,O,U,3*C,2*C),p.setRenderTarget(n),p.render(v,vl)}}function O1(o){const e=[],n=[],a=[];let r=o;const c=o-Ls+1+Bv.length;for(let u=0;u<c;u++){const h=Math.pow(2,r);e.push(h);let p=1/h;u>o-Ls?p=Bv[u-o+Ls-1]:u===0&&(p=0),n.push(p);const d=1/(h-2),g=-d,v=1+d,_=[g,g,v,g,v,v,g,g,v,v,g,v],x=6,b=6,T=3,S=2,y=1,R=new Float32Array(T*b*x),L=new Float32Array(S*b*x),C=new Float32Array(y*b*x);for(let U=0;U<x;U++){const P=U%3*2/3-1,A=U>2?0:-1,N=[P,A,0,P+2/3,A,0,P+2/3,A+1,0,P,A,0,P+2/3,A+1,0,P,A+1,0];R.set(N,T*b*U),L.set(_,S*b*U);const $=[U,U,U,U,U,U];C.set($,y*b*U)}const O=new vi;O.setAttribute("position",new Yn(R,T)),O.setAttribute("uv",new Yn(L,S)),O.setAttribute("faceIndex",new Yn(C,y)),a.push(new kt(O,null)),r>Ls&&r--}return{lodMeshes:a,sizeLods:e,sigmas:n}}function Hv(o,e,n){const a=new la(o,e,n);return a.texture.mapping=Ou,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function no(o,e,n,a,r){o.viewport.set(e,n,a,r),o.scissor.set(e,n,a,r)}function P1(o,e,n){return new ha({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:N1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function I1(o,e,n){const a=new Float32Array(sr),r=new Q(0,1,0);return new ha({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function Gv(){return new ha({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function Vv(){return new ha({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function Fu(){return`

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
	`}class $x extends la{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const a={width:e,height:e,depth:1},r=[a,a,a,a,a,a];this.texture=new Xx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ki(5,5,5),c=new ha({name:"CubemapFromEquirect",uniforms:uo(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:ii,blending:Xa});c.uniforms.tEquirect.value=n;const u=new kt(r,c),h=n.minFilter;return n.minFilter===Va&&(n.minFilter=En),new OE(1,10,this).update(e,u),n.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(e,n=!0,a=!0,r=!0){const c=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(n,a,r);e.setRenderTarget(c)}}function B1(o){let e=new WeakMap,n=new WeakMap,a=null;function r(_,x=!1){return _==null?null:x?u(_):c(_)}function c(_){if(_&&_.isTexture){const x=_.mapping;if(x===Qh||x===Jh)if(e.has(_)){const b=e.get(_).texture;return h(b,_.mapping)}else{const b=_.image;if(b&&b.height>0){const T=new $x(b.height);return T.fromEquirectangularTexture(o,_),e.set(_,T),_.addEventListener("dispose",d),h(T.texture,_.mapping)}else return null}}return _}function u(_){if(_&&_.isTexture){const x=_.mapping,b=x===Qh||x===Jh,T=x===or||x===oo;if(b||T){let S=n.get(_);const y=S!==void 0?S.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==y)return a===null&&(a=new zv(o)),S=b?a.fromEquirectangular(_,S):a.fromCubemap(_,S),S.texture.pmremVersion=_.pmremVersion,n.set(_,S),S.texture;if(S!==void 0)return S.texture;{const R=_.image;return b&&R&&R.height>0||T&&R&&p(R)?(a===null&&(a=new zv(o)),S=b?a.fromEquirectangular(_):a.fromCubemap(_),S.texture.pmremVersion=_.pmremVersion,n.set(_,S),_.addEventListener("dispose",g),S.texture):null}}}return _}function h(_,x){return x===Qh?_.mapping=or:x===Jh&&(_.mapping=oo),_}function p(_){let x=0;const b=6;for(let T=0;T<b;T++)_[T]!==void 0&&x++;return x===b}function d(_){const x=_.target;x.removeEventListener("dispose",d);const b=e.get(x);b!==void 0&&(e.delete(x),b.dispose())}function g(_){const x=_.target;x.removeEventListener("dispose",g);const b=n.get(x);b!==void 0&&(n.delete(x),b.dispose())}function v(){e=new WeakMap,n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:r,dispose:v}}function F1(o){const e={};function n(a){if(e[a]!==void 0)return e[a];const r=o.getExtension(a);return e[a]=r,r}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const r=n(a);return r===null&&Lu("WebGLRenderer: "+a+" extension not supported."),r}}}function z1(o,e,n,a){const r={},c=new WeakMap;function u(v){const _=v.target;_.index!==null&&e.remove(_.index);for(const b in _.attributes)e.remove(_.attributes[b]);_.removeEventListener("dispose",u),delete r[_.id];const x=c.get(_);x&&(e.remove(x),c.delete(_)),a.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function h(v,_){return r[_.id]===!0||(_.addEventListener("dispose",u),r[_.id]=!0,n.memory.geometries++),_}function p(v){const _=v.attributes;for(const x in _)e.update(_[x],o.ARRAY_BUFFER)}function d(v){const _=[],x=v.index,b=v.attributes.position;let T=0;if(b===void 0)return;if(x!==null){const R=x.array;T=x.version;for(let L=0,C=R.length;L<C;L+=3){const O=R[L+0],U=R[L+1],P=R[L+2];_.push(O,U,U,P,P,O)}}else{const R=b.array;T=b.version;for(let L=0,C=R.length/3-1;L<C;L+=3){const O=L+0,U=L+1,P=L+2;_.push(O,U,U,P,P,O)}}const S=new(b.count>=65535?Hx:zx)(_,1);S.version=T;const y=c.get(v);y&&e.remove(y),c.set(v,S)}function g(v){const _=c.get(v);if(_){const x=v.index;x!==null&&_.version<x.version&&d(v)}else d(v);return c.get(v)}return{get:h,update:p,getWireframeAttribute:g}}function H1(o,e,n){let a;function r(_){a=_}let c,u;function h(_){c=_.type,u=_.bytesPerElement}function p(_,x){o.drawElements(a,x,c,_*u),n.update(x,a,1)}function d(_,x,b){b!==0&&(o.drawElementsInstanced(a,x,c,_*u,b),n.update(x,a,b))}function g(_,x,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,x,0,c,_,0,b);let S=0;for(let y=0;y<b;y++)S+=x[y];n.update(S,a,1)}function v(_,x,b,T){if(b===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<_.length;y++)d(_[y]/u,x[y],T[y]);else{S.multiDrawElementsInstancedWEBGL(a,x,0,c,_,0,T,0,b);let y=0;for(let R=0;R<b;R++)y+=x[R]*T[R];n.update(y,a,1)}}this.setMode=r,this.setIndex=h,this.render=p,this.renderInstances=d,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function G1(o){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,u,h){switch(n.calls++,u){case o.TRIANGLES:n.triangles+=h*(c/3);break;case o.LINES:n.lines+=h*(c/2);break;case o.LINE_STRIP:n.lines+=h*(c-1);break;case o.LINE_LOOP:n.lines+=h*c;break;case o.POINTS:n.points+=h*c;break;default:it("WebGLInfo: Unknown draw mode:",u);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:a}}function V1(o,e,n){const a=new WeakMap,r=new $t;function c(u,h,p){const d=u.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=g!==void 0?g.length:0;let _=a.get(h);if(_===void 0||_.count!==v){let $=function(){A.dispose(),a.delete(h),h.removeEventListener("dispose",$)};var x=$;_!==void 0&&_.texture.dispose();const b=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],L=h.morphAttributes.color||[];let C=0;b===!0&&(C=1),T===!0&&(C=2),S===!0&&(C=3);let O=h.attributes.position.count*C,U=1;O>e.maxTextureSize&&(U=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const P=new Float32Array(O*U*4*v),A=new Ix(P,O,U,v);A.type=Li,A.needsUpdate=!0;const N=C*4;for(let H=0;H<v;H++){const Z=y[H],j=R[H],re=L[H],J=O*U*4*H;for(let B=0;B<Z.count;B++){const z=B*N;b===!0&&(r.fromBufferAttribute(Z,B),P[J+z+0]=r.x,P[J+z+1]=r.y,P[J+z+2]=r.z,P[J+z+3]=0),T===!0&&(r.fromBufferAttribute(j,B),P[J+z+4]=r.x,P[J+z+5]=r.y,P[J+z+6]=r.z,P[J+z+7]=0),S===!0&&(r.fromBufferAttribute(re,B),P[J+z+8]=r.x,P[J+z+9]=r.y,P[J+z+10]=r.z,P[J+z+11]=re.itemSize===4?r.w:1)}}_={count:v,texture:A,size:new Nt(O,U)},a.set(h,_),h.addEventListener("dispose",$)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",u.morphTexture,n);else{let b=0;for(let S=0;S<d.length;S++)b+=d[S];const T=h.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",T),p.getUniforms().setValue(o,"morphTargetInfluences",d)}p.getUniforms().setValue(o,"morphTargetsTexture",_.texture,n),p.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:c}}function k1(o,e,n,a,r){let c=new WeakMap;function u(d){const g=r.render.frame,v=d.geometry,_=e.get(d,v);if(c.get(_)!==g&&(e.update(_),c.set(_,g)),d.isInstancedMesh&&(d.hasEventListener("dispose",p)===!1&&d.addEventListener("dispose",p),c.get(d)!==g&&(n.update(d.instanceMatrix,o.ARRAY_BUFFER),d.instanceColor!==null&&n.update(d.instanceColor,o.ARRAY_BUFFER),c.set(d,g))),d.isSkinnedMesh){const x=d.skeleton;c.get(x)!==g&&(x.update(),c.set(x,g))}return _}function h(){c=new WeakMap}function p(d){const g=d.target;g.removeEventListener("dispose",p),a.releaseStatesOfObject(g),n.remove(g.instanceMatrix),g.instanceColor!==null&&n.remove(g.instanceColor)}return{update:u,dispose:h}}const X1={[vx]:"LINEAR_TONE_MAPPING",[xx]:"REINHARD_TONE_MAPPING",[yx]:"CINEON_TONE_MAPPING",[Sx]:"ACES_FILMIC_TONE_MAPPING",[bx]:"AGX_TONE_MAPPING",[Ex]:"NEUTRAL_TONE_MAPPING",[Mx]:"CUSTOM_TONE_MAPPING"};function W1(o,e,n,a,r){const c=new la(e,n,{type:o,depthBuffer:a,stencilBuffer:r}),u=new la(e,n,{type:Ya,depthBuffer:!1,stencilBuffer:!1}),h=new vi;h.setAttribute("position",new ai([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ai([0,2,0,0,2,0],2));const p=new fE({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new kt(h,p),g=new Bu(-1,1,1,-1,0,1);let v=null,_=null,x=!1,b,T=null,S=[],y=!1;this.setSize=function(R,L){c.setSize(R,L),u.setSize(R,L);for(let C=0;C<S.length;C++){const O=S[C];O.setSize&&O.setSize(R,L)}},this.setEffects=function(R){S=R,y=S.length>0&&S[0].isRenderPass===!0;const L=c.width,C=c.height;for(let O=0;O<S.length;O++){const U=S[O];U.setSize&&U.setSize(L,C)}},this.begin=function(R,L){if(x||R.toneMapping===oa&&S.length===0)return!1;if(T=L,L!==null){const C=L.width,O=L.height;(c.width!==C||c.height!==O)&&this.setSize(C,O)}return y===!1&&R.setRenderTarget(c),b=R.toneMapping,R.toneMapping=oa,!0},this.hasRenderPass=function(){return y},this.end=function(R,L){R.toneMapping=b,x=!0;let C=c,O=u;for(let U=0;U<S.length;U++){const P=S[U];if(P.enabled!==!1&&(P.render(R,O,C,L),P.needsSwap!==!1)){const A=C;C=O,O=A}}if(v!==R.outputColorSpace||_!==R.toneMapping){v=R.outputColorSpace,_=R.toneMapping,p.defines={},Lt.getTransfer(v)===Vt&&(p.defines.SRGB_TRANSFER="");const U=X1[_];U&&(p.defines[U]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=C.texture,R.setRenderTarget(T),R.render(d,g),T=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){c.dispose(),u.dispose(),h.dispose(),p.dispose()}}const ey=new Tn,Rp=new Ul(1,1),ty=new Ix,ny=new Ub,iy=new Xx,kv=[],Xv=[],Wv=new Float32Array(16),qv=new Float32Array(9),Yv=new Float32Array(4);function yo(o,e,n){const a=o[0];if(a<=0||a>0)return o;const r=e*n;let c=kv[r];if(c===void 0&&(c=new Float32Array(r),kv[r]=c),e!==0){a.toArray(c,0);for(let u=1,h=0;u!==e;++u)h+=n,o[u].toArray(c,h)}return c}function An(o,e){if(o.length!==e.length)return!1;for(let n=0,a=o.length;n<a;n++)if(o[n]!==e[n])return!1;return!0}function Rn(o,e){for(let n=0,a=e.length;n<a;n++)o[n]=e[n]}function zu(o,e){let n=Xv[e];n===void 0&&(n=new Int32Array(e),Xv[e]=n);for(let a=0;a!==e;++a)n[a]=o.allocateTextureUnit();return n}function q1(o,e){const n=this.cache;n[0]!==e&&(o.uniform1f(this.addr,e),n[0]=e)}function Y1(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(An(n,e))return;o.uniform2fv(this.addr,e),Rn(n,e)}}function j1(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(An(n,e))return;o.uniform3fv(this.addr,e),Rn(n,e)}}function K1(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(An(n,e))return;o.uniform4fv(this.addr,e),Rn(n,e)}}function Z1(o,e){const n=this.cache,a=e.elements;if(a===void 0){if(An(n,e))return;o.uniformMatrix2fv(this.addr,!1,e),Rn(n,e)}else{if(An(n,a))return;Yv.set(a),o.uniformMatrix2fv(this.addr,!1,Yv),Rn(n,a)}}function Q1(o,e){const n=this.cache,a=e.elements;if(a===void 0){if(An(n,e))return;o.uniformMatrix3fv(this.addr,!1,e),Rn(n,e)}else{if(An(n,a))return;qv.set(a),o.uniformMatrix3fv(this.addr,!1,qv),Rn(n,a)}}function J1(o,e){const n=this.cache,a=e.elements;if(a===void 0){if(An(n,e))return;o.uniformMatrix4fv(this.addr,!1,e),Rn(n,e)}else{if(An(n,a))return;Wv.set(a),o.uniformMatrix4fv(this.addr,!1,Wv),Rn(n,a)}}function $1(o,e){const n=this.cache;n[0]!==e&&(o.uniform1i(this.addr,e),n[0]=e)}function eR(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(An(n,e))return;o.uniform2iv(this.addr,e),Rn(n,e)}}function tR(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(An(n,e))return;o.uniform3iv(this.addr,e),Rn(n,e)}}function nR(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(An(n,e))return;o.uniform4iv(this.addr,e),Rn(n,e)}}function iR(o,e){const n=this.cache;n[0]!==e&&(o.uniform1ui(this.addr,e),n[0]=e)}function aR(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(An(n,e))return;o.uniform2uiv(this.addr,e),Rn(n,e)}}function sR(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(An(n,e))return;o.uniform3uiv(this.addr,e),Rn(n,e)}}function rR(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(An(n,e))return;o.uniform4uiv(this.addr,e),Rn(n,e)}}function oR(o,e,n){const a=this.cache,r=n.allocateTextureUnit();a[0]!==r&&(o.uniform1i(this.addr,r),a[0]=r);let c;this.type===o.SAMPLER_2D_SHADOW?(Rp.compareFunction=n.isReversedDepthBuffer()?Vp:Gp,c=Rp):c=ey,n.setTexture2D(e||c,r)}function lR(o,e,n){const a=this.cache,r=n.allocateTextureUnit();a[0]!==r&&(o.uniform1i(this.addr,r),a[0]=r),n.setTexture3D(e||ny,r)}function cR(o,e,n){const a=this.cache,r=n.allocateTextureUnit();a[0]!==r&&(o.uniform1i(this.addr,r),a[0]=r),n.setTextureCube(e||iy,r)}function uR(o,e,n){const a=this.cache,r=n.allocateTextureUnit();a[0]!==r&&(o.uniform1i(this.addr,r),a[0]=r),n.setTexture2DArray(e||ty,r)}function fR(o){switch(o){case 5126:return q1;case 35664:return Y1;case 35665:return j1;case 35666:return K1;case 35674:return Z1;case 35675:return Q1;case 35676:return J1;case 5124:case 35670:return $1;case 35667:case 35671:return eR;case 35668:case 35672:return tR;case 35669:case 35673:return nR;case 5125:return iR;case 36294:return aR;case 36295:return sR;case 36296:return rR;case 35678:case 36198:case 36298:case 36306:case 35682:return oR;case 35679:case 36299:case 36307:return lR;case 35680:case 36300:case 36308:case 36293:return cR;case 36289:case 36303:case 36311:case 36292:return uR}}function hR(o,e){o.uniform1fv(this.addr,e)}function dR(o,e){const n=yo(e,this.size,2);o.uniform2fv(this.addr,n)}function pR(o,e){const n=yo(e,this.size,3);o.uniform3fv(this.addr,n)}function mR(o,e){const n=yo(e,this.size,4);o.uniform4fv(this.addr,n)}function gR(o,e){const n=yo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,n)}function _R(o,e){const n=yo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,n)}function vR(o,e){const n=yo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,n)}function xR(o,e){o.uniform1iv(this.addr,e)}function yR(o,e){o.uniform2iv(this.addr,e)}function SR(o,e){o.uniform3iv(this.addr,e)}function MR(o,e){o.uniform4iv(this.addr,e)}function bR(o,e){o.uniform1uiv(this.addr,e)}function ER(o,e){o.uniform2uiv(this.addr,e)}function TR(o,e){o.uniform3uiv(this.addr,e)}function AR(o,e){o.uniform4uiv(this.addr,e)}function RR(o,e,n){const a=this.cache,r=e.length,c=zu(n,r);An(a,c)||(o.uniform1iv(this.addr,c),Rn(a,c));let u;this.type===o.SAMPLER_2D_SHADOW?u=Rp:u=ey;for(let h=0;h!==r;++h)n.setTexture2D(e[h]||u,c[h])}function wR(o,e,n){const a=this.cache,r=e.length,c=zu(n,r);An(a,c)||(o.uniform1iv(this.addr,c),Rn(a,c));for(let u=0;u!==r;++u)n.setTexture3D(e[u]||ny,c[u])}function CR(o,e,n){const a=this.cache,r=e.length,c=zu(n,r);An(a,c)||(o.uniform1iv(this.addr,c),Rn(a,c));for(let u=0;u!==r;++u)n.setTextureCube(e[u]||iy,c[u])}function DR(o,e,n){const a=this.cache,r=e.length,c=zu(n,r);An(a,c)||(o.uniform1iv(this.addr,c),Rn(a,c));for(let u=0;u!==r;++u)n.setTexture2DArray(e[u]||ty,c[u])}function LR(o){switch(o){case 5126:return hR;case 35664:return dR;case 35665:return pR;case 35666:return mR;case 35674:return gR;case 35675:return _R;case 35676:return vR;case 5124:case 35670:return xR;case 35667:case 35671:return yR;case 35668:case 35672:return SR;case 35669:case 35673:return MR;case 5125:return bR;case 36294:return ER;case 36295:return TR;case 36296:return AR;case 35678:case 36198:case 36298:case 36306:case 35682:return RR;case 35679:case 36299:case 36307:return wR;case 35680:case 36300:case 36308:case 36293:return CR;case 36289:case 36303:case 36311:case 36292:return DR}}class NR{constructor(e,n,a){this.id=e,this.addr=a,this.cache=[],this.type=n.type,this.setValue=fR(n.type)}}class UR{constructor(e,n,a){this.id=e,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=LR(n.type)}}class OR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,a){const r=this.seq;for(let c=0,u=r.length;c!==u;++c){const h=r[c];h.setValue(e,n[h.id],a)}}}const Ld=/(\w+)(\])?(\[|\.)?/g;function jv(o,e){o.seq.push(e),o.map[e.id]=e}function PR(o,e,n){const a=o.name,r=a.length;for(Ld.lastIndex=0;;){const c=Ld.exec(a),u=Ld.lastIndex;let h=c[1];const p=c[2]==="]",d=c[3];if(p&&(h=h|0),d===void 0||d==="["&&u+2===r){jv(n,d===void 0?new NR(h,o,e):new UR(h,o,e));break}else{let v=n.map[h];v===void 0&&(v=new OR(h),jv(n,v)),n=v}}}class Ru{constructor(e,n){this.seq=[],this.map={};const a=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let u=0;u<a;++u){const h=e.getActiveUniform(n,u),p=e.getUniformLocation(n,h.name);PR(h,p,this)}const r=[],c=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(u):c.push(u);r.length>0&&(this.seq=r.concat(c))}setValue(e,n,a,r){const c=this.map[n];c!==void 0&&c.setValue(e,a,r)}setOptional(e,n,a){const r=n[a];r!==void 0&&this.setValue(e,a,r)}static upload(e,n,a,r){for(let c=0,u=n.length;c!==u;++c){const h=n[c],p=a[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,r)}}static seqWithValue(e,n){const a=[];for(let r=0,c=e.length;r!==c;++r){const u=e[r];u.id in n&&a.push(u)}return a}}function Kv(o,e,n){const a=o.createShader(e);return o.shaderSource(a,n),o.compileShader(a),a}const IR=37297;let BR=0;function FR(o,e){const n=o.split(`
`),a=[],r=Math.max(e-6,0),c=Math.min(e+6,n.length);for(let u=r;u<c;u++){const h=u+1;a.push(`${h===e?">":" "} ${h}: ${n[u]}`)}return a.join(`
`)}const Zv=new _t;function zR(o){Lt._getMatrix(Zv,Lt.workingColorSpace,o);const e=`mat3( ${Zv.elements.map(n=>n.toFixed(4))} )`;switch(Lt.getTransfer(o)){case Cu:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Qv(o,e,n){const a=o.getShaderParameter(e,o.COMPILE_STATUS),c=(o.getShaderInfoLog(e)||"").trim();if(a&&c==="")return"";const u=/ERROR: 0:(\d+)/.exec(c);if(u){const h=parseInt(u[1]);return n.toUpperCase()+`

`+c+`

`+FR(o.getShaderSource(e),h)}else return c}function HR(o,e){const n=zR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const GR={[vx]:"Linear",[xx]:"Reinhard",[yx]:"Cineon",[Sx]:"ACESFilmic",[bx]:"AgX",[Ex]:"Neutral",[Mx]:"Custom"};function VR(o,e){const n=GR[e];return n===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const xu=new Q;function kR(){Lt.getLuminanceCoefficients(xu);const o=xu.x.toFixed(4),e=xu.y.toFixed(4),n=xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function WR(o){const e=[];for(const n in o){const a=o[n];a!==!1&&e.push("#define "+n+" "+a)}return e.join(`
`)}function qR(o,e){const n={},a=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let r=0;r<a;r++){const c=o.getActiveAttrib(e,r),u=c.name;let h=1;c.type===o.FLOAT_MAT2&&(h=2),c.type===o.FLOAT_MAT3&&(h=3),c.type===o.FLOAT_MAT4&&(h=4),n[u]={type:c.type,location:o.getAttribLocation(e,u),locationSize:h}}return n}function bl(o){return o!==""}function Jv(o,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $v(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const YR=/^[ \t]*#include +<([\w\d./]+)>/gm;function wp(o){return o.replace(YR,KR)}const jR=new Map;function KR(o,e){let n=xt[e];if(n===void 0){const a=jR.get(e);if(a!==void 0)n=xt[a],$e('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,a);else throw new Error("Can not resolve #include <"+e+">")}return wp(n)}const ZR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ex(o){return o.replace(ZR,QR)}function QR(o,e,n,a){let r="";for(let c=parseInt(e);c<parseInt(n);c++)r+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return r}function tx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const JR={[yu]:"SHADOWMAP_TYPE_PCF",[Sl]:"SHADOWMAP_TYPE_VSM"};function $R(o){return JR[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ew={[or]:"ENVMAP_TYPE_CUBE",[oo]:"ENVMAP_TYPE_CUBE",[Ou]:"ENVMAP_TYPE_CUBE_UV"};function tw(o){return o.envMap===!1?"ENVMAP_TYPE_CUBE":ew[o.envMapMode]||"ENVMAP_TYPE_CUBE"}const nw={[oo]:"ENVMAP_MODE_REFRACTION"};function iw(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":nw[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const aw={[_x]:"ENVMAP_BLENDING_MULTIPLY",[YM]:"ENVMAP_BLENDING_MIX",[jM]:"ENVMAP_BLENDING_ADD"};function sw(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":aw[o.combine]||"ENVMAP_BLENDING_NONE"}function rw(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,a=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:a,maxMip:n}}function ow(o,e,n,a){const r=o.getContext(),c=n.defines;let u=n.vertexShader,h=n.fragmentShader;const p=$R(n),d=tw(n),g=iw(n),v=sw(n),_=rw(n),x=XR(n),b=WR(c),T=r.createProgram();let S,y,R=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(bl).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(bl).join(`
`),y.length>0&&(y+=`
`)):(S=[tx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),y=[tx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.envMap?"#define "+g:"",n.envMap?"#define "+v:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==oa?"#define TONE_MAPPING":"",n.toneMapping!==oa?xt.tonemapping_pars_fragment:"",n.toneMapping!==oa?VR("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,HR("linearToOutputTexel",n.outputColorSpace),kR(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(bl).join(`
`)),u=wp(u),u=Jv(u,n),u=$v(u,n),h=wp(h),h=Jv(h,n),h=$v(h,n),u=ex(u),h=ex(h),n.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,S=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",n.glslVersion===$_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===$_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const L=R+S+u,C=R+y+h,O=Kv(r,r.VERTEX_SHADER,L),U=Kv(r,r.FRAGMENT_SHADER,C);r.attachShader(T,O),r.attachShader(T,U),n.index0AttributeName!==void 0?r.bindAttribLocation(T,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(T,0,"position"),r.linkProgram(T);function P(H){if(o.debug.checkShaderErrors){const Z=r.getProgramInfoLog(T)||"",j=r.getShaderInfoLog(O)||"",re=r.getShaderInfoLog(U)||"",J=Z.trim(),B=j.trim(),z=re.trim();let ce=!0,pe=!0;if(r.getProgramParameter(T,r.LINK_STATUS)===!1)if(ce=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(r,T,O,U);else{const Ee=Qv(r,O,"vertex"),F=Qv(r,U,"fragment");it("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(T,r.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+J+`
`+Ee+`
`+F)}else J!==""?$e("WebGLProgram: Program Info Log:",J):(B===""||z==="")&&(pe=!1);pe&&(H.diagnostics={runnable:ce,programLog:J,vertexShader:{log:B,prefix:S},fragmentShader:{log:z,prefix:y}})}r.deleteShader(O),r.deleteShader(U),A=new Ru(r,T),N=qR(r,T)}let A;this.getUniforms=function(){return A===void 0&&P(this),A};let N;this.getAttributes=function(){return N===void 0&&P(this),N};let $=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=r.getProgramParameter(T,IR)),$},this.destroy=function(){a.releaseStatesOfProgram(this),r.deleteProgram(T),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=BR++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=O,this.fragmentShader=U,this}let lw=0;class cw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,a=e.fragmentShader,r=this._getShaderStage(n),c=this._getShaderStage(a),u=this._getShaderCacheForMaterial(e);return u.has(r)===!1&&(u.add(r),r.usedTimes++),u.has(c)===!1&&(u.add(c),c.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let a=n.get(e);return a===void 0&&(a=new Set,n.set(e,a)),a}_getShaderStage(e){const n=this.shaderCache;let a=n.get(e);return a===void 0&&(a=new uw(e),n.set(e,a)),a}}class uw{constructor(e){this.id=lw++,this.code=e,this.usedTimes=0}}function fw(o,e,n,a,r,c){const u=new Bx,h=new cw,p=new Set,d=[],g=new Map,v=a.logarithmicDepthBuffer;let _=a.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(A){return p.add(A),A===0?"uv":`uv${A}`}function T(A,N,$,H,Z){const j=H.fog,re=Z.geometry,J=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,B=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,z=e.get(A.envMap||J,B),ce=z&&z.mapping===Ou?z.image.height:null,pe=x[A.type];A.precision!==null&&(_=a.getMaxPrecision(A.precision),_!==A.precision&&$e("WebGLProgram.getParameters:",A.precision,"not supported, using",_,"instead."));const Ee=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,F=Ee!==void 0?Ee.length:0;let Y=0;re.morphAttributes.position!==void 0&&(Y=1),re.morphAttributes.normal!==void 0&&(Y=2),re.morphAttributes.color!==void 0&&(Y=3);let he,Re,De,ie;if(pe){const bt=aa[pe];he=bt.vertexShader,Re=bt.fragmentShader}else he=A.vertexShader,Re=A.fragmentShader,h.update(A),De=h.getVertexShaderID(A),ie=h.getFragmentShaderID(A);const ge=o.getRenderTarget(),Te=o.state.buffers.depth.getReversed(),Fe=Z.isInstancedMesh===!0,Qe=Z.isBatchedMesh===!0,Je=!!A.map,en=!!A.matcap,Mt=!!z,dt=!!A.aoMap,vt=!!A.lightMap,st=!!A.bumpMap,zt=!!A.normalMap,V=!!A.displacementMap,Zt=!!A.emissiveMap,St=!!A.metalnessMap,Ut=!!A.roughnessMap,We=A.anisotropy>0,I=A.clearcoat>0,E=A.dispersion>0,q=A.iridescence>0,_e=A.sheen>0,ve=A.transmission>0,fe=We&&!!A.anisotropyMap,He=I&&!!A.clearcoatMap,Ce=I&&!!A.clearcoatNormalMap,Ye=I&&!!A.clearcoatRoughnessMap,tt=q&&!!A.iridescenceMap,Ae=q&&!!A.iridescenceThicknessMap,be=_e&&!!A.sheenColorMap,Le=_e&&!!A.sheenRoughnessMap,Ue=!!A.specularMap,Be=!!A.specularColorMap,ct=!!A.specularIntensityMap,X=ve&&!!A.transmissionMap,de=ve&&!!A.thicknessMap,Me=!!A.gradientMap,we=!!A.alphaMap,xe=A.alphaTest>0,oe=!!A.alphaHash,Pe=!!A.extensions;let Ke=oa;A.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Ke=o.toneMapping);const rt={shaderID:pe,shaderType:A.type,shaderName:A.name,vertexShader:he,fragmentShader:Re,defines:A.defines,customVertexShaderID:De,customFragmentShaderID:ie,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:_,batching:Qe,batchingColor:Qe&&Z._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&Z.instanceColor!==null,instancingMorph:Fe&&Z.morphTexture!==null,outputColorSpace:ge===null?o.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:jn,alphaToCoverage:!!A.alphaToCoverage,map:Je,matcap:en,envMap:Mt,envMapMode:Mt&&z.mapping,envMapCubeUVHeight:ce,aoMap:dt,lightMap:vt,bumpMap:st,normalMap:zt,displacementMap:V,emissiveMap:Zt,normalMapObjectSpace:zt&&A.normalMapType===$M,normalMapTangentSpace:zt&&A.normalMapType===Ox,metalnessMap:St,roughnessMap:Ut,anisotropy:We,anisotropyMap:fe,clearcoat:I,clearcoatMap:He,clearcoatNormalMap:Ce,clearcoatRoughnessMap:Ye,dispersion:E,iridescence:q,iridescenceMap:tt,iridescenceThicknessMap:Ae,sheen:_e,sheenColorMap:be,sheenRoughnessMap:Le,specularMap:Ue,specularColorMap:Be,specularIntensityMap:ct,transmission:ve,transmissionMap:X,thicknessMap:de,gradientMap:Me,opaque:A.transparent===!1&&A.blending===io&&A.alphaToCoverage===!1,alphaMap:we,alphaTest:xe,alphaHash:oe,combine:A.combine,mapUv:Je&&b(A.map.channel),aoMapUv:dt&&b(A.aoMap.channel),lightMapUv:vt&&b(A.lightMap.channel),bumpMapUv:st&&b(A.bumpMap.channel),normalMapUv:zt&&b(A.normalMap.channel),displacementMapUv:V&&b(A.displacementMap.channel),emissiveMapUv:Zt&&b(A.emissiveMap.channel),metalnessMapUv:St&&b(A.metalnessMap.channel),roughnessMapUv:Ut&&b(A.roughnessMap.channel),anisotropyMapUv:fe&&b(A.anisotropyMap.channel),clearcoatMapUv:He&&b(A.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&b(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ye&&b(A.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&b(A.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&b(A.iridescenceThicknessMap.channel),sheenColorMapUv:be&&b(A.sheenColorMap.channel),sheenRoughnessMapUv:Le&&b(A.sheenRoughnessMap.channel),specularMapUv:Ue&&b(A.specularMap.channel),specularColorMapUv:Be&&b(A.specularColorMap.channel),specularIntensityMapUv:ct&&b(A.specularIntensityMap.channel),transmissionMapUv:X&&b(A.transmissionMap.channel),thicknessMapUv:de&&b(A.thicknessMap.channel),alphaMapUv:we&&b(A.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(zt||We),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!re.attributes.uv&&(Je||we),fog:!!j,useFog:A.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||re.attributes.normal===void 0&&zt===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Te,skinning:Z.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Y,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:A.dithering,shadowMapEnabled:o.shadowMap.enabled&&$.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Je&&A.map.isVideoTexture===!0&&Lt.getTransfer(A.map.colorSpace)===Vt,decodeVideoTextureEmissive:Zt&&A.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(A.emissiveMap.colorSpace)===Vt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Di,flipSided:A.side===ii,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Pe&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&A.extensions.multiDraw===!0||Qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return rt.vertexUv1s=p.has(1),rt.vertexUv2s=p.has(2),rt.vertexUv3s=p.has(3),p.clear(),rt}function S(A){const N=[];if(A.shaderID?N.push(A.shaderID):(N.push(A.customVertexShaderID),N.push(A.customFragmentShaderID)),A.defines!==void 0)for(const $ in A.defines)N.push($),N.push(A.defines[$]);return A.isRawShaderMaterial===!1&&(y(N,A),R(N,A),N.push(o.outputColorSpace)),N.push(A.customProgramCacheKey),N.join()}function y(A,N){A.push(N.precision),A.push(N.outputColorSpace),A.push(N.envMapMode),A.push(N.envMapCubeUVHeight),A.push(N.mapUv),A.push(N.alphaMapUv),A.push(N.lightMapUv),A.push(N.aoMapUv),A.push(N.bumpMapUv),A.push(N.normalMapUv),A.push(N.displacementMapUv),A.push(N.emissiveMapUv),A.push(N.metalnessMapUv),A.push(N.roughnessMapUv),A.push(N.anisotropyMapUv),A.push(N.clearcoatMapUv),A.push(N.clearcoatNormalMapUv),A.push(N.clearcoatRoughnessMapUv),A.push(N.iridescenceMapUv),A.push(N.iridescenceThicknessMapUv),A.push(N.sheenColorMapUv),A.push(N.sheenRoughnessMapUv),A.push(N.specularMapUv),A.push(N.specularColorMapUv),A.push(N.specularIntensityMapUv),A.push(N.transmissionMapUv),A.push(N.thicknessMapUv),A.push(N.combine),A.push(N.fogExp2),A.push(N.sizeAttenuation),A.push(N.morphTargetsCount),A.push(N.morphAttributeCount),A.push(N.numDirLights),A.push(N.numPointLights),A.push(N.numSpotLights),A.push(N.numSpotLightMaps),A.push(N.numHemiLights),A.push(N.numRectAreaLights),A.push(N.numDirLightShadows),A.push(N.numPointLightShadows),A.push(N.numSpotLightShadows),A.push(N.numSpotLightShadowsWithMaps),A.push(N.numLightProbes),A.push(N.shadowMapType),A.push(N.toneMapping),A.push(N.numClippingPlanes),A.push(N.numClipIntersection),A.push(N.depthPacking)}function R(A,N){u.disableAll(),N.instancing&&u.enable(0),N.instancingColor&&u.enable(1),N.instancingMorph&&u.enable(2),N.matcap&&u.enable(3),N.envMap&&u.enable(4),N.normalMapObjectSpace&&u.enable(5),N.normalMapTangentSpace&&u.enable(6),N.clearcoat&&u.enable(7),N.iridescence&&u.enable(8),N.alphaTest&&u.enable(9),N.vertexColors&&u.enable(10),N.vertexAlphas&&u.enable(11),N.vertexUv1s&&u.enable(12),N.vertexUv2s&&u.enable(13),N.vertexUv3s&&u.enable(14),N.vertexTangents&&u.enable(15),N.anisotropy&&u.enable(16),N.alphaHash&&u.enable(17),N.batching&&u.enable(18),N.dispersion&&u.enable(19),N.batchingColor&&u.enable(20),N.gradientMap&&u.enable(21),A.push(u.mask),u.disableAll(),N.fog&&u.enable(0),N.useFog&&u.enable(1),N.flatShading&&u.enable(2),N.logarithmicDepthBuffer&&u.enable(3),N.reversedDepthBuffer&&u.enable(4),N.skinning&&u.enable(5),N.morphTargets&&u.enable(6),N.morphNormals&&u.enable(7),N.morphColors&&u.enable(8),N.premultipliedAlpha&&u.enable(9),N.shadowMapEnabled&&u.enable(10),N.doubleSided&&u.enable(11),N.flipSided&&u.enable(12),N.useDepthPacking&&u.enable(13),N.dithering&&u.enable(14),N.transmission&&u.enable(15),N.sheen&&u.enable(16),N.opaque&&u.enable(17),N.pointsUvs&&u.enable(18),N.decodeVideoTexture&&u.enable(19),N.decodeVideoTextureEmissive&&u.enable(20),N.alphaToCoverage&&u.enable(21),A.push(u.mask)}function L(A){const N=x[A.type];let $;if(N){const H=aa[N];$=lE.clone(H.uniforms)}else $=A.uniforms;return $}function C(A,N){let $=g.get(N);return $!==void 0?++$.usedTimes:($=new ow(o,N,A,r),d.push($),g.set(N,$)),$}function O(A){if(--A.usedTimes===0){const N=d.indexOf(A);d[N]=d[d.length-1],d.pop(),g.delete(A.cacheKey),A.destroy()}}function U(A){h.remove(A)}function P(){h.dispose()}return{getParameters:T,getProgramCacheKey:S,getUniforms:L,acquireProgram:C,releaseProgram:O,releaseShaderCache:U,programs:d,dispose:P}}function hw(){let o=new WeakMap;function e(u){return o.has(u)}function n(u){let h=o.get(u);return h===void 0&&(h={},o.set(u,h)),h}function a(u){o.delete(u)}function r(u,h,p){o.get(u)[h]=p}function c(){o=new WeakMap}return{has:e,get:n,remove:a,update:r,dispose:c}}function dw(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function nx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function ix(){const o=[];let e=0;const n=[],a=[],r=[];function c(){e=0,n.length=0,a.length=0,r.length=0}function u(_){let x=0;return _.isInstancedMesh&&(x+=2),_.isSkinnedMesh&&(x+=1),x}function h(_,x,b,T,S,y){let R=o[e];return R===void 0?(R={id:_.id,object:_,geometry:x,material:b,materialVariant:u(_),groupOrder:T,renderOrder:_.renderOrder,z:S,group:y},o[e]=R):(R.id=_.id,R.object=_,R.geometry=x,R.material=b,R.materialVariant=u(_),R.groupOrder=T,R.renderOrder=_.renderOrder,R.z=S,R.group=y),e++,R}function p(_,x,b,T,S,y){const R=h(_,x,b,T,S,y);b.transmission>0?a.push(R):b.transparent===!0?r.push(R):n.push(R)}function d(_,x,b,T,S,y){const R=h(_,x,b,T,S,y);b.transmission>0?a.unshift(R):b.transparent===!0?r.unshift(R):n.unshift(R)}function g(_,x){n.length>1&&n.sort(_||dw),a.length>1&&a.sort(x||nx),r.length>1&&r.sort(x||nx)}function v(){for(let _=e,x=o.length;_<x;_++){const b=o[_];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:n,transmissive:a,transparent:r,init:c,push:p,unshift:d,finish:v,sort:g}}function pw(){let o=new WeakMap;function e(a,r){const c=o.get(a);let u;return c===void 0?(u=new ix,o.set(a,[u])):r>=c.length?(u=new ix,c.push(u)):u=c[r],u}function n(){o=new WeakMap}return{get:e,dispose:n}}function mw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new Q,color:new ht};break;case"SpotLight":n={position:new Q,direction:new Q,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Q,color:new ht,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Q,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":n={color:new ht,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return o[e.id]=n,n}}}function gw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=n,n}}}let _w=0;function vw(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function xw(o){const e=new mw,n=gw(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)a.probe.push(new Q);const r=new Q,c=new yt,u=new yt;function h(d){let g=0,v=0,_=0;for(let N=0;N<9;N++)a.probe[N].set(0,0,0);let x=0,b=0,T=0,S=0,y=0,R=0,L=0,C=0,O=0,U=0,P=0;d.sort(vw);for(let N=0,$=d.length;N<$;N++){const H=d[N],Z=H.color,j=H.intensity,re=H.distance;let J=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===lo?J=H.shadow.map.texture:J=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)g+=Z.r*j,v+=Z.g*j,_+=Z.b*j;else if(H.isLightProbe){for(let B=0;B<9;B++)a.probe[B].addScaledVector(H.sh.coefficients[B],j);P++}else if(H.isDirectionalLight){const B=e.get(H);if(B.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const z=H.shadow,ce=n.get(H);ce.shadowIntensity=z.intensity,ce.shadowBias=z.bias,ce.shadowNormalBias=z.normalBias,ce.shadowRadius=z.radius,ce.shadowMapSize=z.mapSize,a.directionalShadow[x]=ce,a.directionalShadowMap[x]=J,a.directionalShadowMatrix[x]=H.shadow.matrix,R++}a.directional[x]=B,x++}else if(H.isSpotLight){const B=e.get(H);B.position.setFromMatrixPosition(H.matrixWorld),B.color.copy(Z).multiplyScalar(j),B.distance=re,B.coneCos=Math.cos(H.angle),B.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),B.decay=H.decay,a.spot[T]=B;const z=H.shadow;if(H.map&&(a.spotLightMap[O]=H.map,O++,z.updateMatrices(H),H.castShadow&&U++),a.spotLightMatrix[T]=z.matrix,H.castShadow){const ce=n.get(H);ce.shadowIntensity=z.intensity,ce.shadowBias=z.bias,ce.shadowNormalBias=z.normalBias,ce.shadowRadius=z.radius,ce.shadowMapSize=z.mapSize,a.spotShadow[T]=ce,a.spotShadowMap[T]=J,C++}T++}else if(H.isRectAreaLight){const B=e.get(H);B.color.copy(Z).multiplyScalar(j),B.halfWidth.set(H.width*.5,0,0),B.halfHeight.set(0,H.height*.5,0),a.rectArea[S]=B,S++}else if(H.isPointLight){const B=e.get(H);if(B.color.copy(H.color).multiplyScalar(H.intensity),B.distance=H.distance,B.decay=H.decay,H.castShadow){const z=H.shadow,ce=n.get(H);ce.shadowIntensity=z.intensity,ce.shadowBias=z.bias,ce.shadowNormalBias=z.normalBias,ce.shadowRadius=z.radius,ce.shadowMapSize=z.mapSize,ce.shadowCameraNear=z.camera.near,ce.shadowCameraFar=z.camera.far,a.pointShadow[b]=ce,a.pointShadowMap[b]=J,a.pointShadowMatrix[b]=H.shadow.matrix,L++}a.point[b]=B,b++}else if(H.isHemisphereLight){const B=e.get(H);B.skyColor.copy(H.color).multiplyScalar(j),B.groundColor.copy(H.groundColor).multiplyScalar(j),a.hemi[y]=B,y++}}S>0&&(o.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Ie.LTC_FLOAT_1,a.rectAreaLTC2=Ie.LTC_FLOAT_2):(a.rectAreaLTC1=Ie.LTC_HALF_1,a.rectAreaLTC2=Ie.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=v,a.ambient[2]=_;const A=a.hash;(A.directionalLength!==x||A.pointLength!==b||A.spotLength!==T||A.rectAreaLength!==S||A.hemiLength!==y||A.numDirectionalShadows!==R||A.numPointShadows!==L||A.numSpotShadows!==C||A.numSpotMaps!==O||A.numLightProbes!==P)&&(a.directional.length=x,a.spot.length=T,a.rectArea.length=S,a.point.length=b,a.hemi.length=y,a.directionalShadow.length=R,a.directionalShadowMap.length=R,a.pointShadow.length=L,a.pointShadowMap.length=L,a.spotShadow.length=C,a.spotShadowMap.length=C,a.directionalShadowMatrix.length=R,a.pointShadowMatrix.length=L,a.spotLightMatrix.length=C+O-U,a.spotLightMap.length=O,a.numSpotLightShadowsWithMaps=U,a.numLightProbes=P,A.directionalLength=x,A.pointLength=b,A.spotLength=T,A.rectAreaLength=S,A.hemiLength=y,A.numDirectionalShadows=R,A.numPointShadows=L,A.numSpotShadows=C,A.numSpotMaps=O,A.numLightProbes=P,a.version=_w++)}function p(d,g){let v=0,_=0,x=0,b=0,T=0;const S=g.matrixWorldInverse;for(let y=0,R=d.length;y<R;y++){const L=d[y];if(L.isDirectionalLight){const C=a.directional[v];C.direction.setFromMatrixPosition(L.matrixWorld),r.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(S),v++}else if(L.isSpotLight){const C=a.spot[x];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(S),C.direction.setFromMatrixPosition(L.matrixWorld),r.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(S),x++}else if(L.isRectAreaLight){const C=a.rectArea[b];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(S),u.identity(),c.copy(L.matrixWorld),c.premultiply(S),u.extractRotation(c),C.halfWidth.set(L.width*.5,0,0),C.halfHeight.set(0,L.height*.5,0),C.halfWidth.applyMatrix4(u),C.halfHeight.applyMatrix4(u),b++}else if(L.isPointLight){const C=a.point[_];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(S),_++}else if(L.isHemisphereLight){const C=a.hemi[T];C.direction.setFromMatrixPosition(L.matrixWorld),C.direction.transformDirection(S),T++}}}return{setup:h,setupView:p,state:a}}function ax(o){const e=new xw(o),n=[],a=[];function r(g){d.camera=g,n.length=0,a.length=0}function c(g){n.push(g)}function u(g){a.push(g)}function h(){e.setup(n)}function p(g){e.setupView(n,g)}const d={lightsArray:n,shadowsArray:a,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:u}}function yw(o){let e=new WeakMap;function n(r,c=0){const u=e.get(r);let h;return u===void 0?(h=new ax(o),e.set(r,[h])):c>=u.length?(h=new ax(o),u.push(h)):h=u[c],h}function a(){e=new WeakMap}return{get:n,dispose:a}}const Sw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,bw=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],Ew=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],sx=new yt,xl=new Q,Nd=new Q;function Tw(o,e,n){let a=new jp;const r=new Nt,c=new Nt,u=new $t,h=new hE,p=new dE,d={},g=n.maxTextureSize,v={[qa]:ii,[ii]:qa,[Di]:Di},_=new ha({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Sw,fragmentShader:Mw}),x=_.clone();x.defines.HORIZONTAL_PASS=1;const b=new vi;b.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new kt(b,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yu;let y=this.type;this.render=function(U,P,A){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||U.length===0)return;this.type===gx&&($e("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=yu);const N=o.getRenderTarget(),$=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),Z=o.state;Z.setBlending(Xa),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const j=y!==this.type;j&&P.traverse(function(re){re.material&&(Array.isArray(re.material)?re.material.forEach(J=>J.needsUpdate=!0):re.material.needsUpdate=!0)});for(let re=0,J=U.length;re<J;re++){const B=U[re],z=B.shadow;if(z===void 0){$e("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const ce=z.getFrameExtents();r.multiply(ce),c.copy(z.mapSize),(r.x>g||r.y>g)&&(r.x>g&&(c.x=Math.floor(g/ce.x),r.x=c.x*ce.x,z.mapSize.x=c.x),r.y>g&&(c.y=Math.floor(g/ce.y),r.y=c.y*ce.y,z.mapSize.y=c.y));const pe=o.state.buffers.depth.getReversed();if(z.camera._reversedDepth=pe,z.map===null||j===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Sl){if(B.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new la(r.x,r.y,{format:lo,type:Ya,minFilter:En,magFilter:En,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new Ul(r.x,r.y,Li),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=ja,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=bn,z.map.depthTexture.magFilter=bn}else B.isPointLight?(z.map=new $x(r.x),z.map.depthTexture=new rE(r.x,ua)):(z.map=new la(r.x,r.y),z.map.depthTexture=new Ul(r.x,r.y,ua)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=ja,this.type===yu?(z.map.depthTexture.compareFunction=pe?Vp:Gp,z.map.depthTexture.minFilter=En,z.map.depthTexture.magFilter=En):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=bn,z.map.depthTexture.magFilter=bn);z.camera.updateProjectionMatrix()}const Ee=z.map.isWebGLCubeRenderTarget?6:1;for(let F=0;F<Ee;F++){if(z.map.isWebGLCubeRenderTarget)o.setRenderTarget(z.map,F),o.clear();else{F===0&&(o.setRenderTarget(z.map),o.clear());const Y=z.getViewport(F);u.set(c.x*Y.x,c.y*Y.y,c.x*Y.z,c.y*Y.w),Z.viewport(u)}if(B.isPointLight){const Y=z.camera,he=z.matrix,Re=B.distance||Y.far;Re!==Y.far&&(Y.far=Re,Y.updateProjectionMatrix()),xl.setFromMatrixPosition(B.matrixWorld),Y.position.copy(xl),Nd.copy(Y.position),Nd.add(bw[F]),Y.up.copy(Ew[F]),Y.lookAt(Nd),Y.updateMatrixWorld(),he.makeTranslation(-xl.x,-xl.y,-xl.z),sx.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(sx,Y.coordinateSystem,Y.reversedDepth)}else z.updateMatrices(B);a=z.getFrustum(),C(P,A,z.camera,B,this.type)}z.isPointLightShadow!==!0&&this.type===Sl&&R(z,A),z.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(N,$,H)};function R(U,P){const A=e.update(T);_.defines.VSM_SAMPLES!==U.blurSamples&&(_.defines.VSM_SAMPLES=U.blurSamples,x.defines.VSM_SAMPLES=U.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new la(r.x,r.y,{format:lo,type:Ya})),_.uniforms.shadow_pass.value=U.map.depthTexture,_.uniforms.resolution.value=U.mapSize,_.uniforms.radius.value=U.radius,o.setRenderTarget(U.mapPass),o.clear(),o.renderBufferDirect(P,null,A,_,T,null),x.uniforms.shadow_pass.value=U.mapPass.texture,x.uniforms.resolution.value=U.mapSize,x.uniforms.radius.value=U.radius,o.setRenderTarget(U.map),o.clear(),o.renderBufferDirect(P,null,A,x,T,null)}function L(U,P,A,N){let $=null;const H=A.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(H!==void 0)$=H;else if($=A.isPointLight===!0?p:h,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const Z=$.uuid,j=P.uuid;let re=d[Z];re===void 0&&(re={},d[Z]=re);let J=re[j];J===void 0&&(J=$.clone(),re[j]=J,P.addEventListener("dispose",O)),$=J}if($.visible=P.visible,$.wireframe=P.wireframe,N===Sl?$.side=P.shadowSide!==null?P.shadowSide:P.side:$.side=P.shadowSide!==null?P.shadowSide:v[P.side],$.alphaMap=P.alphaMap,$.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,$.map=P.map,$.clipShadows=P.clipShadows,$.clippingPlanes=P.clippingPlanes,$.clipIntersection=P.clipIntersection,$.displacementMap=P.displacementMap,$.displacementScale=P.displacementScale,$.displacementBias=P.displacementBias,$.wireframeLinewidth=P.wireframeLinewidth,$.linewidth=P.linewidth,A.isPointLight===!0&&$.isMeshDistanceMaterial===!0){const Z=o.properties.get($);Z.light=A}return $}function C(U,P,A,N,$){if(U.visible===!1)return;if(U.layers.test(P.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&$===Sl)&&(!U.frustumCulled||a.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,U.matrixWorld);const j=e.update(U),re=U.material;if(Array.isArray(re)){const J=j.groups;for(let B=0,z=J.length;B<z;B++){const ce=J[B],pe=re[ce.materialIndex];if(pe&&pe.visible){const Ee=L(U,pe,N,$);U.onBeforeShadow(o,U,P,A,j,Ee,ce),o.renderBufferDirect(A,null,j,Ee,U,ce),U.onAfterShadow(o,U,P,A,j,Ee,ce)}}}else if(re.visible){const J=L(U,re,N,$);U.onBeforeShadow(o,U,P,A,j,J,null),o.renderBufferDirect(A,null,j,J,U,null),U.onAfterShadow(o,U,P,A,j,J,null)}}const Z=U.children;for(let j=0,re=Z.length;j<re;j++)C(Z[j],P,A,N,$)}function O(U){U.target.removeEventListener("dispose",O);for(const A in d){const N=d[A],$=U.target.uuid;$ in N&&(N[$].dispose(),delete N[$])}}}function Aw(o,e){function n(){let X=!1;const de=new $t;let Me=null;const we=new $t(0,0,0,0);return{setMask:function(xe){Me!==xe&&!X&&(o.colorMask(xe,xe,xe,xe),Me=xe)},setLocked:function(xe){X=xe},setClear:function(xe,oe,Pe,Ke,rt){rt===!0&&(xe*=Ke,oe*=Ke,Pe*=Ke),de.set(xe,oe,Pe,Ke),we.equals(de)===!1&&(o.clearColor(xe,oe,Pe,Ke),we.copy(de))},reset:function(){X=!1,Me=null,we.set(-1,0,0,0)}}}function a(){let X=!1,de=!1,Me=null,we=null,xe=null;return{setReversed:function(oe){if(de!==oe){const Pe=e.get("EXT_clip_control");oe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),de=oe;const Ke=xe;xe=null,this.setClear(Ke)}},getReversed:function(){return de},setTest:function(oe){oe?ge(o.DEPTH_TEST):Te(o.DEPTH_TEST)},setMask:function(oe){Me!==oe&&!X&&(o.depthMask(oe),Me=oe)},setFunc:function(oe){if(de&&(oe=ub[oe]),we!==oe){switch(oe){case Fd:o.depthFunc(o.NEVER);break;case zd:o.depthFunc(o.ALWAYS);break;case Hd:o.depthFunc(o.LESS);break;case ro:o.depthFunc(o.LEQUAL);break;case Gd:o.depthFunc(o.EQUAL);break;case Vd:o.depthFunc(o.GEQUAL);break;case kd:o.depthFunc(o.GREATER);break;case Xd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}we=oe}},setLocked:function(oe){X=oe},setClear:function(oe){xe!==oe&&(xe=oe,de&&(oe=1-oe),o.clearDepth(oe))},reset:function(){X=!1,Me=null,we=null,xe=null,de=!1}}}function r(){let X=!1,de=null,Me=null,we=null,xe=null,oe=null,Pe=null,Ke=null,rt=null;return{setTest:function(bt){X||(bt?ge(o.STENCIL_TEST):Te(o.STENCIL_TEST))},setMask:function(bt){de!==bt&&!X&&(o.stencilMask(bt),de=bt)},setFunc:function(bt,wn,In){(Me!==bt||we!==wn||xe!==In)&&(o.stencilFunc(bt,wn,In),Me=bt,we=wn,xe=In)},setOp:function(bt,wn,In){(oe!==bt||Pe!==wn||Ke!==In)&&(o.stencilOp(bt,wn,In),oe=bt,Pe=wn,Ke=In)},setLocked:function(bt){X=bt},setClear:function(bt){rt!==bt&&(o.clearStencil(bt),rt=bt)},reset:function(){X=!1,de=null,Me=null,we=null,xe=null,oe=null,Pe=null,Ke=null,rt=null}}}const c=new n,u=new a,h=new r,p=new WeakMap,d=new WeakMap;let g={},v={},_=new WeakMap,x=[],b=null,T=!1,S=null,y=null,R=null,L=null,C=null,O=null,U=null,P=new ht(0,0,0),A=0,N=!1,$=null,H=null,Z=null,j=null,re=null;const J=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,z=0;const ce=o.getParameter(o.VERSION);ce.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(ce)[1]),B=z>=1):ce.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),B=z>=2);let pe=null,Ee={};const F=o.getParameter(o.SCISSOR_BOX),Y=o.getParameter(o.VIEWPORT),he=new $t().fromArray(F),Re=new $t().fromArray(Y);function De(X,de,Me,we){const xe=new Uint8Array(4),oe=o.createTexture();o.bindTexture(X,oe),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Pe=0;Pe<Me;Pe++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(de,0,o.RGBA,1,1,we,0,o.RGBA,o.UNSIGNED_BYTE,xe):o.texImage2D(de+Pe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,xe);return oe}const ie={};ie[o.TEXTURE_2D]=De(o.TEXTURE_2D,o.TEXTURE_2D,1),ie[o.TEXTURE_CUBE_MAP]=De(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[o.TEXTURE_2D_ARRAY]=De(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ie[o.TEXTURE_3D]=De(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),h.setClear(0),ge(o.DEPTH_TEST),u.setFunc(ro),st(!1),zt(k_),ge(o.CULL_FACE),dt(Xa);function ge(X){g[X]!==!0&&(o.enable(X),g[X]=!0)}function Te(X){g[X]!==!1&&(o.disable(X),g[X]=!1)}function Fe(X,de){return v[X]!==de?(o.bindFramebuffer(X,de),v[X]=de,X===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=de),X===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=de),!0):!1}function Qe(X,de){let Me=x,we=!1;if(X){Me=_.get(de),Me===void 0&&(Me=[],_.set(de,Me));const xe=X.textures;if(Me.length!==xe.length||Me[0]!==o.COLOR_ATTACHMENT0){for(let oe=0,Pe=xe.length;oe<Pe;oe++)Me[oe]=o.COLOR_ATTACHMENT0+oe;Me.length=xe.length,we=!0}}else Me[0]!==o.BACK&&(Me[0]=o.BACK,we=!0);we&&o.drawBuffers(Me)}function Je(X){return b!==X?(o.useProgram(X),b=X,!0):!1}const en={[ar]:o.FUNC_ADD,[DM]:o.FUNC_SUBTRACT,[LM]:o.FUNC_REVERSE_SUBTRACT};en[NM]=o.MIN,en[UM]=o.MAX;const Mt={[OM]:o.ZERO,[PM]:o.ONE,[IM]:o.SRC_COLOR,[Id]:o.SRC_ALPHA,[VM]:o.SRC_ALPHA_SATURATE,[HM]:o.DST_COLOR,[FM]:o.DST_ALPHA,[BM]:o.ONE_MINUS_SRC_COLOR,[Bd]:o.ONE_MINUS_SRC_ALPHA,[GM]:o.ONE_MINUS_DST_COLOR,[zM]:o.ONE_MINUS_DST_ALPHA,[kM]:o.CONSTANT_COLOR,[XM]:o.ONE_MINUS_CONSTANT_COLOR,[WM]:o.CONSTANT_ALPHA,[qM]:o.ONE_MINUS_CONSTANT_ALPHA};function dt(X,de,Me,we,xe,oe,Pe,Ke,rt,bt){if(X===Xa){T===!0&&(Te(o.BLEND),T=!1);return}if(T===!1&&(ge(o.BLEND),T=!0),X!==CM){if(X!==S||bt!==N){if((y!==ar||C!==ar)&&(o.blendEquation(o.FUNC_ADD),y=ar,C=ar),bt)switch(X){case io:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case X_:o.blendFunc(o.ONE,o.ONE);break;case W_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case q_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:it("WebGLState: Invalid blending: ",X);break}else switch(X){case io:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case X_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case W_:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case q_:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",X);break}R=null,L=null,O=null,U=null,P.set(0,0,0),A=0,S=X,N=bt}return}xe=xe||de,oe=oe||Me,Pe=Pe||we,(de!==y||xe!==C)&&(o.blendEquationSeparate(en[de],en[xe]),y=de,C=xe),(Me!==R||we!==L||oe!==O||Pe!==U)&&(o.blendFuncSeparate(Mt[Me],Mt[we],Mt[oe],Mt[Pe]),R=Me,L=we,O=oe,U=Pe),(Ke.equals(P)===!1||rt!==A)&&(o.blendColor(Ke.r,Ke.g,Ke.b,rt),P.copy(Ke),A=rt),S=X,N=!1}function vt(X,de){X.side===Di?Te(o.CULL_FACE):ge(o.CULL_FACE);let Me=X.side===ii;de&&(Me=!Me),st(Me),X.blending===io&&X.transparent===!1?dt(Xa):dt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),u.setFunc(X.depthFunc),u.setTest(X.depthTest),u.setMask(X.depthWrite),c.setMask(X.colorWrite);const we=X.stencilWrite;h.setTest(we),we&&(h.setMask(X.stencilWriteMask),h.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),h.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Zt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ge(o.SAMPLE_ALPHA_TO_COVERAGE):Te(o.SAMPLE_ALPHA_TO_COVERAGE)}function st(X){$!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),$=X)}function zt(X){X!==RM?(ge(o.CULL_FACE),X!==H&&(X===k_?o.cullFace(o.BACK):X===wM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Te(o.CULL_FACE),H=X}function V(X){X!==Z&&(B&&o.lineWidth(X),Z=X)}function Zt(X,de,Me){X?(ge(o.POLYGON_OFFSET_FILL),(j!==de||re!==Me)&&(j=de,re=Me,u.getReversed()&&(de=-de),o.polygonOffset(de,Me))):Te(o.POLYGON_OFFSET_FILL)}function St(X){X?ge(o.SCISSOR_TEST):Te(o.SCISSOR_TEST)}function Ut(X){X===void 0&&(X=o.TEXTURE0+J-1),pe!==X&&(o.activeTexture(X),pe=X)}function We(X,de,Me){Me===void 0&&(pe===null?Me=o.TEXTURE0+J-1:Me=pe);let we=Ee[Me];we===void 0&&(we={type:void 0,texture:void 0},Ee[Me]=we),(we.type!==X||we.texture!==de)&&(pe!==Me&&(o.activeTexture(Me),pe=Me),o.bindTexture(X,de||ie[X]),we.type=X,we.texture=de)}function I(){const X=Ee[pe];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(X){it("WebGLState:",X)}}function q(){try{o.compressedTexImage3D(...arguments)}catch(X){it("WebGLState:",X)}}function _e(){try{o.texSubImage2D(...arguments)}catch(X){it("WebGLState:",X)}}function ve(){try{o.texSubImage3D(...arguments)}catch(X){it("WebGLState:",X)}}function fe(){try{o.compressedTexSubImage2D(...arguments)}catch(X){it("WebGLState:",X)}}function He(){try{o.compressedTexSubImage3D(...arguments)}catch(X){it("WebGLState:",X)}}function Ce(){try{o.texStorage2D(...arguments)}catch(X){it("WebGLState:",X)}}function Ye(){try{o.texStorage3D(...arguments)}catch(X){it("WebGLState:",X)}}function tt(){try{o.texImage2D(...arguments)}catch(X){it("WebGLState:",X)}}function Ae(){try{o.texImage3D(...arguments)}catch(X){it("WebGLState:",X)}}function be(X){he.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),he.copy(X))}function Le(X){Re.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),Re.copy(X))}function Ue(X,de){let Me=d.get(de);Me===void 0&&(Me=new WeakMap,d.set(de,Me));let we=Me.get(X);we===void 0&&(we=o.getUniformBlockIndex(de,X.name),Me.set(X,we))}function Be(X,de){const we=d.get(de).get(X);p.get(de)!==we&&(o.uniformBlockBinding(de,we,X.__bindingPointIndex),p.set(de,we))}function ct(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),u.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),g={},pe=null,Ee={},v={},_=new WeakMap,x=[],b=null,T=!1,S=null,y=null,R=null,L=null,C=null,O=null,U=null,P=new ht(0,0,0),A=0,N=!1,$=null,H=null,Z=null,j=null,re=null,he.set(0,0,o.canvas.width,o.canvas.height),Re.set(0,0,o.canvas.width,o.canvas.height),c.reset(),u.reset(),h.reset()}return{buffers:{color:c,depth:u,stencil:h},enable:ge,disable:Te,bindFramebuffer:Fe,drawBuffers:Qe,useProgram:Je,setBlending:dt,setMaterial:vt,setFlipSided:st,setCullFace:zt,setLineWidth:V,setPolygonOffset:Zt,setScissorTest:St,activeTexture:Ut,bindTexture:We,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:tt,texImage3D:Ae,updateUBOMapping:Ue,uniformBlockBinding:Be,texStorage2D:Ce,texStorage3D:Ye,texSubImage2D:_e,texSubImage3D:ve,compressedTexSubImage2D:fe,compressedTexSubImage3D:He,scissor:be,viewport:Le,reset:ct}}function Rw(o,e,n,a,r,c,u){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Nt,g=new WeakMap;let v;const _=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(I,E){return x?new OffscreenCanvas(I,E):Nl("canvas")}function T(I,E,q){let _e=1;const ve=We(I);if((ve.width>q||ve.height>q)&&(_e=q/Math.max(ve.width,ve.height)),_e<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const fe=Math.floor(_e*ve.width),He=Math.floor(_e*ve.height);v===void 0&&(v=b(fe,He));const Ce=E?b(fe,He):v;return Ce.width=fe,Ce.height=He,Ce.getContext("2d").drawImage(I,0,0,fe,He),$e("WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+fe+"x"+He+")."),Ce}else return"data"in I&&$e("WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),I;return I}function S(I){return I.generateMipmaps}function y(I){o.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(I,E,q,_e,ve=!1){if(I!==null){if(o[I]!==void 0)return o[I];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let fe=E;if(E===o.RED&&(q===o.FLOAT&&(fe=o.R32F),q===o.HALF_FLOAT&&(fe=o.R16F),q===o.UNSIGNED_BYTE&&(fe=o.R8)),E===o.RED_INTEGER&&(q===o.UNSIGNED_BYTE&&(fe=o.R8UI),q===o.UNSIGNED_SHORT&&(fe=o.R16UI),q===o.UNSIGNED_INT&&(fe=o.R32UI),q===o.BYTE&&(fe=o.R8I),q===o.SHORT&&(fe=o.R16I),q===o.INT&&(fe=o.R32I)),E===o.RG&&(q===o.FLOAT&&(fe=o.RG32F),q===o.HALF_FLOAT&&(fe=o.RG16F),q===o.UNSIGNED_BYTE&&(fe=o.RG8)),E===o.RG_INTEGER&&(q===o.UNSIGNED_BYTE&&(fe=o.RG8UI),q===o.UNSIGNED_SHORT&&(fe=o.RG16UI),q===o.UNSIGNED_INT&&(fe=o.RG32UI),q===o.BYTE&&(fe=o.RG8I),q===o.SHORT&&(fe=o.RG16I),q===o.INT&&(fe=o.RG32I)),E===o.RGB_INTEGER&&(q===o.UNSIGNED_BYTE&&(fe=o.RGB8UI),q===o.UNSIGNED_SHORT&&(fe=o.RGB16UI),q===o.UNSIGNED_INT&&(fe=o.RGB32UI),q===o.BYTE&&(fe=o.RGB8I),q===o.SHORT&&(fe=o.RGB16I),q===o.INT&&(fe=o.RGB32I)),E===o.RGBA_INTEGER&&(q===o.UNSIGNED_BYTE&&(fe=o.RGBA8UI),q===o.UNSIGNED_SHORT&&(fe=o.RGBA16UI),q===o.UNSIGNED_INT&&(fe=o.RGBA32UI),q===o.BYTE&&(fe=o.RGBA8I),q===o.SHORT&&(fe=o.RGBA16I),q===o.INT&&(fe=o.RGBA32I)),E===o.RGB&&(q===o.UNSIGNED_INT_5_9_9_9_REV&&(fe=o.RGB9_E5),q===o.UNSIGNED_INT_10F_11F_11F_REV&&(fe=o.R11F_G11F_B10F)),E===o.RGBA){const He=ve?Cu:Lt.getTransfer(_e);q===o.FLOAT&&(fe=o.RGBA32F),q===o.HALF_FLOAT&&(fe=o.RGBA16F),q===o.UNSIGNED_BYTE&&(fe=He===Vt?o.SRGB8_ALPHA8:o.RGBA8),q===o.UNSIGNED_SHORT_4_4_4_4&&(fe=o.RGBA4),q===o.UNSIGNED_SHORT_5_5_5_1&&(fe=o.RGB5_A1)}return(fe===o.R16F||fe===o.R32F||fe===o.RG16F||fe===o.RG32F||fe===o.RGBA16F||fe===o.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function C(I,E){let q;return I?E===null||E===ua||E===wl?q=o.DEPTH24_STENCIL8:E===Li?q=o.DEPTH32F_STENCIL8:E===Rl&&(q=o.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ua||E===wl?q=o.DEPTH_COMPONENT24:E===Li?q=o.DEPTH_COMPONENT32F:E===Rl&&(q=o.DEPTH_COMPONENT16),q}function O(I,E){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==bn&&I.minFilter!==En?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function U(I){const E=I.target;E.removeEventListener("dispose",U),A(E),E.isVideoTexture&&g.delete(E)}function P(I){const E=I.target;E.removeEventListener("dispose",P),$(E)}function A(I){const E=a.get(I);if(E.__webglInit===void 0)return;const q=I.source,_e=_.get(q);if(_e){const ve=_e[E.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&N(I),Object.keys(_e).length===0&&_.delete(q)}a.remove(I)}function N(I){const E=a.get(I);o.deleteTexture(E.__webglTexture);const q=I.source,_e=_.get(q);delete _e[E.__cacheKey],u.memory.textures--}function $(I){const E=a.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),a.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(E.__webglFramebuffer[_e]))for(let ve=0;ve<E.__webglFramebuffer[_e].length;ve++)o.deleteFramebuffer(E.__webglFramebuffer[_e][ve]);else o.deleteFramebuffer(E.__webglFramebuffer[_e]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[_e])}else{if(Array.isArray(E.__webglFramebuffer))for(let _e=0;_e<E.__webglFramebuffer.length;_e++)o.deleteFramebuffer(E.__webglFramebuffer[_e]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let _e=0;_e<E.__webglColorRenderbuffer.length;_e++)E.__webglColorRenderbuffer[_e]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[_e]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const q=I.textures;for(let _e=0,ve=q.length;_e<ve;_e++){const fe=a.get(q[_e]);fe.__webglTexture&&(o.deleteTexture(fe.__webglTexture),u.memory.textures--),a.remove(q[_e])}a.remove(I)}let H=0;function Z(){H=0}function j(){const I=H;return I>=r.maxTextures&&$e("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),H+=1,I}function re(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function J(I,E){const q=a.get(I);if(I.isVideoTexture&&St(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){const _e=I.image;if(_e===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(q,I,E);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);n.bindTexture(o.TEXTURE_2D,q.__webglTexture,o.TEXTURE0+E)}function B(I,E){const q=a.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){ie(q,I,E);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);n.bindTexture(o.TEXTURE_2D_ARRAY,q.__webglTexture,o.TEXTURE0+E)}function z(I,E){const q=a.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){ie(q,I,E);return}n.bindTexture(o.TEXTURE_3D,q.__webglTexture,o.TEXTURE0+E)}function ce(I,E){const q=a.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&q.__version!==I.version){ge(q,I,E);return}n.bindTexture(o.TEXTURE_CUBE_MAP,q.__webglTexture,o.TEXTURE0+E)}const pe={[Ci]:o.REPEAT,[sa]:o.CLAMP_TO_EDGE,[wu]:o.MIRRORED_REPEAT},Ee={[bn]:o.NEAREST,[Ax]:o.NEAREST_MIPMAP_NEAREST,[Ml]:o.NEAREST_MIPMAP_LINEAR,[En]:o.LINEAR,[Su]:o.LINEAR_MIPMAP_NEAREST,[Va]:o.LINEAR_MIPMAP_LINEAR},F={[eb]:o.NEVER,[sb]:o.ALWAYS,[tb]:o.LESS,[Gp]:o.LEQUAL,[nb]:o.EQUAL,[Vp]:o.GEQUAL,[ib]:o.GREATER,[ab]:o.NOTEQUAL};function Y(I,E){if(E.type===Li&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===En||E.magFilter===Su||E.magFilter===Ml||E.magFilter===Va||E.minFilter===En||E.minFilter===Su||E.minFilter===Ml||E.minFilter===Va)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,pe[E.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,pe[E.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,pe[E.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,Ee[E.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,Ee[E.minFilter]),E.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,F[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===bn||E.minFilter!==Ml&&E.minFilter!==Va||E.type===Li&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||a.get(E).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");o.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),a.get(E).__currentAnisotropy=E.anisotropy}}}function he(I,E){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",U));const _e=E.source;let ve=_.get(_e);ve===void 0&&(ve={},_.set(_e,ve));const fe=re(E);if(fe!==I.__cacheKey){ve[fe]===void 0&&(ve[fe]={texture:o.createTexture(),usedTimes:0},u.memory.textures++,q=!0),ve[fe].usedTimes++;const He=ve[I.__cacheKey];He!==void 0&&(ve[I.__cacheKey].usedTimes--,He.usedTimes===0&&N(E)),I.__cacheKey=fe,I.__webglTexture=ve[fe].texture}return q}function Re(I,E,q){return Math.floor(Math.floor(I/q)/E)}function De(I,E,q,_e){const fe=I.updateRanges;if(fe.length===0)n.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,q,_e,E.data);else{fe.sort((Ae,be)=>Ae.start-be.start);let He=0;for(let Ae=1;Ae<fe.length;Ae++){const be=fe[He],Le=fe[Ae],Ue=be.start+be.count,Be=Re(Le.start,E.width,4),ct=Re(be.start,E.width,4);Le.start<=Ue+1&&Be===ct&&Re(Le.start+Le.count-1,E.width,4)===Be?be.count=Math.max(be.count,Le.start+Le.count-be.start):(++He,fe[He]=Le)}fe.length=He+1;const Ce=o.getParameter(o.UNPACK_ROW_LENGTH),Ye=o.getParameter(o.UNPACK_SKIP_PIXELS),tt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let Ae=0,be=fe.length;Ae<be;Ae++){const Le=fe[Ae],Ue=Math.floor(Le.start/4),Be=Math.ceil(Le.count/4),ct=Ue%E.width,X=Math.floor(Ue/E.width),de=Be,Me=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,ct),o.pixelStorei(o.UNPACK_SKIP_ROWS,X),n.texSubImage2D(o.TEXTURE_2D,0,ct,X,de,Me,q,_e,E.data)}I.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ce),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Ye),o.pixelStorei(o.UNPACK_SKIP_ROWS,tt)}}function ie(I,E,q){let _e=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_e=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_e=o.TEXTURE_3D);const ve=he(I,E),fe=E.source;n.bindTexture(_e,I.__webglTexture,o.TEXTURE0+q);const He=a.get(fe);if(fe.version!==He.__version||ve===!0){n.activeTexture(o.TEXTURE0+q);const Ce=Lt.getPrimaries(Lt.workingColorSpace),Ye=E.colorSpace===Ds?null:Lt.getPrimaries(E.colorSpace),tt=E.colorSpace===Ds||Ce===Ye?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Ae=T(E.image,!1,r.maxTextureSize);Ae=Ut(E,Ae);const be=c.convert(E.format,E.colorSpace),Le=c.convert(E.type);let Ue=L(E.internalFormat,be,Le,E.colorSpace,E.isVideoTexture);Y(_e,E);let Be;const ct=E.mipmaps,X=E.isVideoTexture!==!0,de=He.__version===void 0||ve===!0,Me=fe.dataReady,we=O(E,Ae);if(E.isDepthTexture)Ue=C(E.format===rr,E.type),de&&(X?n.texStorage2D(o.TEXTURE_2D,1,Ue,Ae.width,Ae.height):n.texImage2D(o.TEXTURE_2D,0,Ue,Ae.width,Ae.height,0,be,Le,null));else if(E.isDataTexture)if(ct.length>0){X&&de&&n.texStorage2D(o.TEXTURE_2D,we,Ue,ct[0].width,ct[0].height);for(let xe=0,oe=ct.length;xe<oe;xe++)Be=ct[xe],X?Me&&n.texSubImage2D(o.TEXTURE_2D,xe,0,0,Be.width,Be.height,be,Le,Be.data):n.texImage2D(o.TEXTURE_2D,xe,Ue,Be.width,Be.height,0,be,Le,Be.data);E.generateMipmaps=!1}else X?(de&&n.texStorage2D(o.TEXTURE_2D,we,Ue,Ae.width,Ae.height),Me&&De(E,Ae,be,Le)):n.texImage2D(o.TEXTURE_2D,0,Ue,Ae.width,Ae.height,0,be,Le,Ae.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){X&&de&&n.texStorage3D(o.TEXTURE_2D_ARRAY,we,Ue,ct[0].width,ct[0].height,Ae.depth);for(let xe=0,oe=ct.length;xe<oe;xe++)if(Be=ct[xe],E.format!==Ni)if(be!==null)if(X){if(Me)if(E.layerUpdates.size>0){const Pe=Iv(Be.width,Be.height,E.format,E.type);for(const Ke of E.layerUpdates){const rt=Be.data.subarray(Ke*Pe/Be.data.BYTES_PER_ELEMENT,(Ke+1)*Pe/Be.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,xe,0,0,Ke,Be.width,Be.height,1,be,rt)}E.clearLayerUpdates()}else n.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,xe,0,0,0,Be.width,Be.height,Ae.depth,be,Be.data)}else n.compressedTexImage3D(o.TEXTURE_2D_ARRAY,xe,Ue,Be.width,Be.height,Ae.depth,0,Be.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Me&&n.texSubImage3D(o.TEXTURE_2D_ARRAY,xe,0,0,0,Be.width,Be.height,Ae.depth,be,Le,Be.data):n.texImage3D(o.TEXTURE_2D_ARRAY,xe,Ue,Be.width,Be.height,Ae.depth,0,be,Le,Be.data)}else{X&&de&&n.texStorage2D(o.TEXTURE_2D,we,Ue,ct[0].width,ct[0].height);for(let xe=0,oe=ct.length;xe<oe;xe++)Be=ct[xe],E.format!==Ni?be!==null?X?Me&&n.compressedTexSubImage2D(o.TEXTURE_2D,xe,0,0,Be.width,Be.height,be,Be.data):n.compressedTexImage2D(o.TEXTURE_2D,xe,Ue,Be.width,Be.height,0,Be.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Me&&n.texSubImage2D(o.TEXTURE_2D,xe,0,0,Be.width,Be.height,be,Le,Be.data):n.texImage2D(o.TEXTURE_2D,xe,Ue,Be.width,Be.height,0,be,Le,Be.data)}else if(E.isDataArrayTexture)if(X){if(de&&n.texStorage3D(o.TEXTURE_2D_ARRAY,we,Ue,Ae.width,Ae.height,Ae.depth),Me)if(E.layerUpdates.size>0){const xe=Iv(Ae.width,Ae.height,E.format,E.type);for(const oe of E.layerUpdates){const Pe=Ae.data.subarray(oe*xe/Ae.data.BYTES_PER_ELEMENT,(oe+1)*xe/Ae.data.BYTES_PER_ELEMENT);n.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,oe,Ae.width,Ae.height,1,be,Le,Pe)}E.clearLayerUpdates()}else n.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,be,Le,Ae.data)}else n.texImage3D(o.TEXTURE_2D_ARRAY,0,Ue,Ae.width,Ae.height,Ae.depth,0,be,Le,Ae.data);else if(E.isData3DTexture)X?(de&&n.texStorage3D(o.TEXTURE_3D,we,Ue,Ae.width,Ae.height,Ae.depth),Me&&n.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,be,Le,Ae.data)):n.texImage3D(o.TEXTURE_3D,0,Ue,Ae.width,Ae.height,Ae.depth,0,be,Le,Ae.data);else if(E.isFramebufferTexture){if(de)if(X)n.texStorage2D(o.TEXTURE_2D,we,Ue,Ae.width,Ae.height);else{let xe=Ae.width,oe=Ae.height;for(let Pe=0;Pe<we;Pe++)n.texImage2D(o.TEXTURE_2D,Pe,Ue,xe,oe,0,be,Le,null),xe>>=1,oe>>=1}}else if(ct.length>0){if(X&&de){const xe=We(ct[0]);n.texStorage2D(o.TEXTURE_2D,we,Ue,xe.width,xe.height)}for(let xe=0,oe=ct.length;xe<oe;xe++)Be=ct[xe],X?Me&&n.texSubImage2D(o.TEXTURE_2D,xe,0,0,be,Le,Be):n.texImage2D(o.TEXTURE_2D,xe,Ue,be,Le,Be);E.generateMipmaps=!1}else if(X){if(de){const xe=We(Ae);n.texStorage2D(o.TEXTURE_2D,we,Ue,xe.width,xe.height)}Me&&n.texSubImage2D(o.TEXTURE_2D,0,0,0,be,Le,Ae)}else n.texImage2D(o.TEXTURE_2D,0,Ue,be,Le,Ae);S(E)&&y(_e),He.__version=fe.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ge(I,E,q){if(E.image.length!==6)return;const _e=he(I,E),ve=E.source;n.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+q);const fe=a.get(ve);if(ve.version!==fe.__version||_e===!0){n.activeTexture(o.TEXTURE0+q);const He=Lt.getPrimaries(Lt.workingColorSpace),Ce=E.colorSpace===Ds?null:Lt.getPrimaries(E.colorSpace),Ye=E.colorSpace===Ds||He===Ce?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);const tt=E.isCompressedTexture||E.image[0].isCompressedTexture,Ae=E.image[0]&&E.image[0].isDataTexture,be=[];for(let oe=0;oe<6;oe++)!tt&&!Ae?be[oe]=T(E.image[oe],!0,r.maxCubemapSize):be[oe]=Ae?E.image[oe].image:E.image[oe],be[oe]=Ut(E,be[oe]);const Le=be[0],Ue=c.convert(E.format,E.colorSpace),Be=c.convert(E.type),ct=L(E.internalFormat,Ue,Be,E.colorSpace),X=E.isVideoTexture!==!0,de=fe.__version===void 0||_e===!0,Me=ve.dataReady;let we=O(E,Le);Y(o.TEXTURE_CUBE_MAP,E);let xe;if(tt){X&&de&&n.texStorage2D(o.TEXTURE_CUBE_MAP,we,ct,Le.width,Le.height);for(let oe=0;oe<6;oe++){xe=be[oe].mipmaps;for(let Pe=0;Pe<xe.length;Pe++){const Ke=xe[Pe];E.format!==Ni?Ue!==null?X?Me&&n.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,0,0,Ke.width,Ke.height,Ue,Ke.data):n.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,ct,Ke.width,Ke.height,0,Ke.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Me&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,0,0,Ke.width,Ke.height,Ue,Be,Ke.data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,ct,Ke.width,Ke.height,0,Ue,Be,Ke.data)}}}else{if(xe=E.mipmaps,X&&de){xe.length>0&&we++;const oe=We(be[0]);n.texStorage2D(o.TEXTURE_CUBE_MAP,we,ct,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(Ae){X?Me&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,be[oe].width,be[oe].height,Ue,Be,be[oe].data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ct,be[oe].width,be[oe].height,0,Ue,Be,be[oe].data);for(let Pe=0;Pe<xe.length;Pe++){const rt=xe[Pe].image[oe].image;X?Me&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,0,0,rt.width,rt.height,Ue,Be,rt.data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,ct,rt.width,rt.height,0,Ue,Be,rt.data)}}else{X?Me&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ue,Be,be[oe]):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ct,Ue,Be,be[oe]);for(let Pe=0;Pe<xe.length;Pe++){const Ke=xe[Pe];X?Me&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,0,0,Ue,Be,Ke.image[oe]):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,ct,Ue,Be,Ke.image[oe])}}}S(E)&&y(o.TEXTURE_CUBE_MAP),fe.__version=ve.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Te(I,E,q,_e,ve,fe){const He=c.convert(q.format,q.colorSpace),Ce=c.convert(q.type),Ye=L(q.internalFormat,He,Ce,q.colorSpace),tt=a.get(E),Ae=a.get(q);if(Ae.__renderTarget=E,!tt.__hasExternalTextures){const be=Math.max(1,E.width>>fe),Le=Math.max(1,E.height>>fe);ve===o.TEXTURE_3D||ve===o.TEXTURE_2D_ARRAY?n.texImage3D(ve,fe,Ye,be,Le,E.depth,0,He,Ce,null):n.texImage2D(ve,fe,Ye,be,Le,0,He,Ce,null)}n.bindFramebuffer(o.FRAMEBUFFER,I),Zt(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_e,ve,Ae.__webglTexture,0,V(E)):(ve===o.TEXTURE_2D||ve>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_e,ve,Ae.__webglTexture,fe),n.bindFramebuffer(o.FRAMEBUFFER,null)}function Fe(I,E,q){if(o.bindRenderbuffer(o.RENDERBUFFER,I),E.depthBuffer){const _e=E.depthTexture,ve=_e&&_e.isDepthTexture?_e.type:null,fe=C(E.stencilBuffer,ve),He=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Zt(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,V(E),fe,E.width,E.height):q?o.renderbufferStorageMultisample(o.RENDERBUFFER,V(E),fe,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,fe,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,He,o.RENDERBUFFER,I)}else{const _e=E.textures;for(let ve=0;ve<_e.length;ve++){const fe=_e[ve],He=c.convert(fe.format,fe.colorSpace),Ce=c.convert(fe.type),Ye=L(fe.internalFormat,He,Ce,fe.colorSpace);Zt(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,V(E),Ye,E.width,E.height):q?o.renderbufferStorageMultisample(o.RENDERBUFFER,V(E),Ye,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Ye,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Qe(I,E,q){const _e=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(o.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ve=a.get(E.depthTexture);if(ve.__renderTarget=E,(!ve.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),_e){if(ve.__webglInit===void 0&&(ve.__webglInit=!0,E.depthTexture.addEventListener("dispose",U)),ve.__webglTexture===void 0){ve.__webglTexture=o.createTexture(),n.bindTexture(o.TEXTURE_CUBE_MAP,ve.__webglTexture),Y(o.TEXTURE_CUBE_MAP,E.depthTexture);const tt=c.convert(E.depthTexture.format),Ae=c.convert(E.depthTexture.type);let be;E.depthTexture.format===ja?be=o.DEPTH_COMPONENT24:E.depthTexture.format===rr&&(be=o.DEPTH24_STENCIL8);for(let Le=0;Le<6;Le++)o.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,be,E.width,E.height,0,tt,Ae,null)}}else J(E.depthTexture,0);const fe=ve.__webglTexture,He=V(E),Ce=_e?o.TEXTURE_CUBE_MAP_POSITIVE_X+q:o.TEXTURE_2D,Ye=E.depthTexture.format===rr?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(E.depthTexture.format===ja)Zt(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ye,Ce,fe,0,He):o.framebufferTexture2D(o.FRAMEBUFFER,Ye,Ce,fe,0);else if(E.depthTexture.format===rr)Zt(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ye,Ce,fe,0,He):o.framebufferTexture2D(o.FRAMEBUFFER,Ye,Ce,fe,0);else throw new Error("Unknown depthTexture format")}function Je(I){const E=a.get(I),q=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const _e=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),_e){const ve=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,_e.removeEventListener("dispose",ve)};_e.addEventListener("dispose",ve),E.__depthDisposeCallback=ve}E.__boundDepthTexture=_e}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let _e=0;_e<6;_e++)Qe(E.__webglFramebuffer[_e],I,_e);else{const _e=I.texture.mipmaps;_e&&_e.length>0?Qe(E.__webglFramebuffer[0],I,0):Qe(E.__webglFramebuffer,I,0)}else if(q){E.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(n.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[_e]),E.__webglDepthbuffer[_e]===void 0)E.__webglDepthbuffer[_e]=o.createRenderbuffer(),Fe(E.__webglDepthbuffer[_e],I,!1);else{const ve=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer[_e];o.bindRenderbuffer(o.RENDERBUFFER,fe),o.framebufferRenderbuffer(o.FRAMEBUFFER,ve,o.RENDERBUFFER,fe)}}else{const _e=I.texture.mipmaps;if(_e&&_e.length>0?n.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Fe(E.__webglDepthbuffer,I,!1);else{const ve=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,fe),o.framebufferRenderbuffer(o.FRAMEBUFFER,ve,o.RENDERBUFFER,fe)}}n.bindFramebuffer(o.FRAMEBUFFER,null)}function en(I,E,q){const _e=a.get(I);E!==void 0&&Te(_e.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),q!==void 0&&Je(I)}function Mt(I){const E=I.texture,q=a.get(I),_e=a.get(E);I.addEventListener("dispose",P);const ve=I.textures,fe=I.isWebGLCubeRenderTarget===!0,He=ve.length>1;if(He||(_e.__webglTexture===void 0&&(_e.__webglTexture=o.createTexture()),_e.__version=E.version,u.memory.textures++),fe){q.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[Ce]=[];for(let Ye=0;Ye<E.mipmaps.length;Ye++)q.__webglFramebuffer[Ce][Ye]=o.createFramebuffer()}else q.__webglFramebuffer[Ce]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let Ce=0;Ce<E.mipmaps.length;Ce++)q.__webglFramebuffer[Ce]=o.createFramebuffer()}else q.__webglFramebuffer=o.createFramebuffer();if(He)for(let Ce=0,Ye=ve.length;Ce<Ye;Ce++){const tt=a.get(ve[Ce]);tt.__webglTexture===void 0&&(tt.__webglTexture=o.createTexture(),u.memory.textures++)}if(I.samples>0&&Zt(I)===!1){q.__webglMultisampledFramebuffer=o.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(o.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Ce=0;Ce<ve.length;Ce++){const Ye=ve[Ce];q.__webglColorRenderbuffer[Ce]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,q.__webglColorRenderbuffer[Ce]);const tt=c.convert(Ye.format,Ye.colorSpace),Ae=c.convert(Ye.type),be=L(Ye.internalFormat,tt,Ae,Ye.colorSpace,I.isXRRenderTarget===!0),Le=V(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,Le,be,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ce,o.RENDERBUFFER,q.__webglColorRenderbuffer[Ce])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=o.createRenderbuffer(),Fe(q.__webglDepthRenderbuffer,I,!0)),n.bindFramebuffer(o.FRAMEBUFFER,null)}}if(fe){n.bindTexture(o.TEXTURE_CUBE_MAP,_e.__webglTexture),Y(o.TEXTURE_CUBE_MAP,E);for(let Ce=0;Ce<6;Ce++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ye=0;Ye<E.mipmaps.length;Ye++)Te(q.__webglFramebuffer[Ce][Ye],I,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ye);else Te(q.__webglFramebuffer[Ce],I,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);S(E)&&y(o.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(He){for(let Ce=0,Ye=ve.length;Ce<Ye;Ce++){const tt=ve[Ce],Ae=a.get(tt);let be=o.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(be=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),n.bindTexture(be,Ae.__webglTexture),Y(be,tt),Te(q.__webglFramebuffer,I,tt,o.COLOR_ATTACHMENT0+Ce,be,0),S(tt)&&y(be)}n.unbindTexture()}else{let Ce=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ce=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),n.bindTexture(Ce,_e.__webglTexture),Y(Ce,E),E.mipmaps&&E.mipmaps.length>0)for(let Ye=0;Ye<E.mipmaps.length;Ye++)Te(q.__webglFramebuffer[Ye],I,E,o.COLOR_ATTACHMENT0,Ce,Ye);else Te(q.__webglFramebuffer,I,E,o.COLOR_ATTACHMENT0,Ce,0);S(E)&&y(Ce),n.unbindTexture()}I.depthBuffer&&Je(I)}function dt(I){const E=I.textures;for(let q=0,_e=E.length;q<_e;q++){const ve=E[q];if(S(ve)){const fe=R(I),He=a.get(ve).__webglTexture;n.bindTexture(fe,He),y(fe),n.unbindTexture()}}}const vt=[],st=[];function zt(I){if(I.samples>0){if(Zt(I)===!1){const E=I.textures,q=I.width,_e=I.height;let ve=o.COLOR_BUFFER_BIT;const fe=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,He=a.get(I),Ce=E.length>1;if(Ce)for(let tt=0;tt<E.length;tt++)n.bindFramebuffer(o.FRAMEBUFFER,He.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+tt,o.RENDERBUFFER,null),n.bindFramebuffer(o.FRAMEBUFFER,He.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+tt,o.TEXTURE_2D,null,0);n.bindFramebuffer(o.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer);const Ye=I.texture.mipmaps;Ye&&Ye.length>0?n.bindFramebuffer(o.DRAW_FRAMEBUFFER,He.__webglFramebuffer[0]):n.bindFramebuffer(o.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let tt=0;tt<E.length;tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ve|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ve|=o.STENCIL_BUFFER_BIT)),Ce){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,He.__webglColorRenderbuffer[tt]);const Ae=a.get(E[tt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Ae,0)}o.blitFramebuffer(0,0,q,_e,0,0,q,_e,ve,o.NEAREST),p===!0&&(vt.length=0,st.length=0,vt.push(o.COLOR_ATTACHMENT0+tt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(vt.push(fe),st.push(fe),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,st)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,vt))}if(n.bindFramebuffer(o.READ_FRAMEBUFFER,null),n.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ce)for(let tt=0;tt<E.length;tt++){n.bindFramebuffer(o.FRAMEBUFFER,He.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+tt,o.RENDERBUFFER,He.__webglColorRenderbuffer[tt]);const Ae=a.get(E[tt]).__webglTexture;n.bindFramebuffer(o.FRAMEBUFFER,He.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+tt,o.TEXTURE_2D,Ae,0)}n.bindFramebuffer(o.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&p){const E=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function V(I){return Math.min(r.maxSamples,I.samples)}function Zt(I){const E=a.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function St(I){const E=u.render.frame;g.get(I)!==E&&(g.set(I,E),I.update())}function Ut(I,E){const q=I.colorSpace,_e=I.format,ve=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==jn&&q!==Ds&&(Lt.getTransfer(q)===Vt?(_e!==Ni||ve!==_i)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",q)),E}function We(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(d.width=I.naturalWidth||I.width,d.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(d.width=I.displayWidth,d.height=I.displayHeight):(d.width=I.width,d.height=I.height),d}this.allocateTextureUnit=j,this.resetTextureUnits=Z,this.setTexture2D=J,this.setTexture2DArray=B,this.setTexture3D=z,this.setTextureCube=ce,this.rebindTextures=en,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Zt,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function ww(o,e){function n(a,r=Ds){let c;const u=Lt.getTransfer(r);if(a===_i)return o.UNSIGNED_BYTE;if(a===Pp)return o.UNSIGNED_SHORT_4_4_4_4;if(a===Ip)return o.UNSIGNED_SHORT_5_5_5_1;if(a===Cx)return o.UNSIGNED_INT_5_9_9_9_REV;if(a===Dx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(a===Rx)return o.BYTE;if(a===wx)return o.SHORT;if(a===Rl)return o.UNSIGNED_SHORT;if(a===Op)return o.INT;if(a===ua)return o.UNSIGNED_INT;if(a===Li)return o.FLOAT;if(a===Ya)return o.HALF_FLOAT;if(a===Lx)return o.ALPHA;if(a===Nx)return o.RGB;if(a===Ni)return o.RGBA;if(a===ja)return o.DEPTH_COMPONENT;if(a===rr)return o.DEPTH_STENCIL;if(a===Bp)return o.RED;if(a===Fp)return o.RED_INTEGER;if(a===lo)return o.RG;if(a===zp)return o.RG_INTEGER;if(a===Hp)return o.RGBA_INTEGER;if(a===Mu||a===bu||a===Eu||a===Tu)if(u===Vt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===Mu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===bu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Eu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Tu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===Mu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===bu)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Eu)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Tu)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Wd||a===qd||a===Yd||a===jd)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===Wd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===qd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Yd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===jd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===Kd||a===Zd||a===Qd||a===Jd||a===$d||a===ep||a===tp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(a===Kd||a===Zd)return u===Vt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===Qd)return u===Vt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(a===Jd)return c.COMPRESSED_R11_EAC;if(a===$d)return c.COMPRESSED_SIGNED_R11_EAC;if(a===ep)return c.COMPRESSED_RG11_EAC;if(a===tp)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===np||a===ip||a===ap||a===sp||a===rp||a===op||a===lp||a===cp||a===up||a===fp||a===hp||a===dp||a===pp||a===mp)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(a===np)return u===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===ip)return u===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===ap)return u===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===sp)return u===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===rp)return u===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===op)return u===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===lp)return u===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===cp)return u===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===up)return u===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===fp)return u===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===hp)return u===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===dp)return u===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===pp)return u===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===mp)return u===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===gp||a===_p||a===vp)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(a===gp)return u===Vt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===_p)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===vp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===xp||a===yp||a===Sp||a===Mp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(a===xp)return c.COMPRESSED_RED_RGTC1_EXT;if(a===yp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Sp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Mp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===wl?o.UNSIGNED_INT_24_8:o[a]!==void 0?o[a]:null}return{convert:n}}const Cw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dw=`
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

}`;class Lw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const a=new Wx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,a=new ha({vertexShader:Cw,fragmentShader:Dw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new kt(new gi(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nw extends mo{constructor(e,n){super();const a=this;let r=null,c=1,u=null,h="local-floor",p=1,d=null,g=null,v=null,_=null,x=null,b=null;const T=typeof XRWebGLBinding<"u",S=new Lw,y={},R=n.getContextAttributes();let L=null,C=null;const O=[],U=[],P=new Nt;let A=null;const N=new qn;N.viewport=new $t;const $=new qn;$.viewport=new $t;const H=[N,$],Z=new PE;let j=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ge=O[ie];return ge===void 0&&(ge=new sd,O[ie]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ie){let ge=O[ie];return ge===void 0&&(ge=new sd,O[ie]=ge),ge.getGripSpace()},this.getHand=function(ie){let ge=O[ie];return ge===void 0&&(ge=new sd,O[ie]=ge),ge.getHandSpace()};function J(ie){const ge=U.indexOf(ie.inputSource);if(ge===-1)return;const Te=O[ge];Te!==void 0&&(Te.update(ie.inputSource,ie.frame,d||u),Te.dispatchEvent({type:ie.type,data:ie.inputSource}))}function B(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",z);for(let ie=0;ie<O.length;ie++){const ge=U[ie];ge!==null&&(U[ie]=null,O[ie].disconnect(ge))}j=null,re=null,S.reset();for(const ie in y)delete y[ie];e.setRenderTarget(L),x=null,_=null,v=null,r=null,C=null,De.stop(),a.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){c=ie,a.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){h=ie,a.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||u},this.setReferenceSpace=function(ie){d=ie},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return v===null&&T&&(v=new XRWebGLBinding(r,n)),v},this.getFrame=function(){return b},this.getSession=function(){return r},this.setSession=async function(ie){if(r=ie,r!==null){if(L=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",B),r.addEventListener("inputsourceschange",z),R.xrCompatible!==!0&&await n.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Fe=null,Qe=null;R.depth&&(Qe=R.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Te=R.stencil?rr:ja,Fe=R.stencil?wl:ua);const Je={colorFormat:n.RGBA8,depthFormat:Qe,scaleFactor:c};v=this.getBinding(),_=v.createProjectionLayer(Je),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),C=new la(_.textureWidth,_.textureHeight,{format:Ni,type:_i,depthTexture:new Ul(_.textureWidth,_.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const Te={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:c};x=new XRWebGLLayer(r,n,Te),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),C=new la(x.framebufferWidth,x.framebufferHeight,{format:Ni,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(p),d=null,u=await r.requestReferenceSpace(h),De.setContext(r),De.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function z(ie){for(let ge=0;ge<ie.removed.length;ge++){const Te=ie.removed[ge],Fe=U.indexOf(Te);Fe>=0&&(U[Fe]=null,O[Fe].disconnect(Te))}for(let ge=0;ge<ie.added.length;ge++){const Te=ie.added[ge];let Fe=U.indexOf(Te);if(Fe===-1){for(let Je=0;Je<O.length;Je++)if(Je>=U.length){U.push(Te),Fe=Je;break}else if(U[Je]===null){U[Je]=Te,Fe=Je;break}if(Fe===-1)break}const Qe=O[Fe];Qe&&Qe.connect(Te)}}const ce=new Q,pe=new Q;function Ee(ie,ge,Te){ce.setFromMatrixPosition(ge.matrixWorld),pe.setFromMatrixPosition(Te.matrixWorld);const Fe=ce.distanceTo(pe),Qe=ge.projectionMatrix.elements,Je=Te.projectionMatrix.elements,en=Qe[14]/(Qe[10]-1),Mt=Qe[14]/(Qe[10]+1),dt=(Qe[9]+1)/Qe[5],vt=(Qe[9]-1)/Qe[5],st=(Qe[8]-1)/Qe[0],zt=(Je[8]+1)/Je[0],V=en*st,Zt=en*zt,St=Fe/(-st+zt),Ut=St*-st;if(ge.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Ut),ie.translateZ(St),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Qe[10]===-1)ie.projectionMatrix.copy(ge.projectionMatrix),ie.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{const We=en+St,I=Mt+St,E=V-Ut,q=Zt+(Fe-Ut),_e=dt*Mt/I*We,ve=vt*Mt/I*We;ie.projectionMatrix.makePerspective(E,q,_e,ve,We,I),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function F(ie,ge){ge===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ge.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(r===null)return;let ge=ie.near,Te=ie.far;S.texture!==null&&(S.depthNear>0&&(ge=S.depthNear),S.depthFar>0&&(Te=S.depthFar)),Z.near=$.near=N.near=ge,Z.far=$.far=N.far=Te,(j!==Z.near||re!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),j=Z.near,re=Z.far),Z.layers.mask=ie.layers.mask|6,N.layers.mask=Z.layers.mask&-5,$.layers.mask=Z.layers.mask&-3;const Fe=ie.parent,Qe=Z.cameras;F(Z,Fe);for(let Je=0;Je<Qe.length;Je++)F(Qe[Je],Fe);Qe.length===2?Ee(Z,N,$):Z.projectionMatrix.copy(N.projectionMatrix),Y(ie,Z,Fe)};function Y(ie,ge,Te){Te===null?ie.matrix.copy(ge.matrixWorld):(ie.matrix.copy(Te.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ge.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ge.projectionMatrix),ie.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=co*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(_===null&&x===null))return p},this.setFoveation=function(ie){p=ie,_!==null&&(_.fixedFoveation=ie),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ie)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(Z)},this.getCameraTexture=function(ie){return y[ie]};let he=null;function Re(ie,ge){if(g=ge.getViewerPose(d||u),b=ge,g!==null){const Te=g.views;x!==null&&(e.setRenderTargetFramebuffer(C,x.framebuffer),e.setRenderTarget(C));let Fe=!1;Te.length!==Z.cameras.length&&(Z.cameras.length=0,Fe=!0);for(let Mt=0;Mt<Te.length;Mt++){const dt=Te[Mt];let vt=null;if(x!==null)vt=x.getViewport(dt);else{const zt=v.getViewSubImage(_,dt);vt=zt.viewport,Mt===0&&(e.setRenderTargetTextures(C,zt.colorTexture,zt.depthStencilTexture),e.setRenderTarget(C))}let st=H[Mt];st===void 0&&(st=new qn,st.layers.enable(Mt),st.viewport=new $t,H[Mt]=st),st.matrix.fromArray(dt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(dt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(vt.x,vt.y,vt.width,vt.height),Mt===0&&(Z.matrix.copy(st.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Fe===!0&&Z.cameras.push(st)}const Qe=r.enabledFeatures;if(Qe&&Qe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){v=a.getBinding();const Mt=v.getDepthInformation(Te[0]);Mt&&Mt.isValid&&Mt.texture&&S.init(Mt,r.renderState)}if(Qe&&Qe.includes("camera-access")&&T){e.state.unbindTexture(),v=a.getBinding();for(let Mt=0;Mt<Te.length;Mt++){const dt=Te[Mt].camera;if(dt){let vt=y[dt];vt||(vt=new Wx,y[dt]=vt);const st=v.getCameraImage(dt);vt.sourceTexture=st}}}}for(let Te=0;Te<O.length;Te++){const Fe=U[Te],Qe=O[Te];Fe!==null&&Qe!==void 0&&Qe.update(Fe,ge,d||u)}he&&he(ie,ge),ge.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:ge}),b=null}const De=new Jx;De.setAnimationLoop(Re),this.setAnimationLoop=function(ie){he=ie},this.dispose=function(){}}}const tr=new fa,Uw=new yt;function Ow(o,e){function n(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function a(S,y){y.color.getRGB(S.fogColor.value,qx(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function r(S,y,R,L,C){y.isMeshBasicMaterial?c(S,y):y.isMeshLambertMaterial?(c(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(c(S,y),v(S,y)):y.isMeshPhongMaterial?(c(S,y),g(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(c(S,y),_(S,y),y.isMeshPhysicalMaterial&&x(S,y,C)):y.isMeshMatcapMaterial?(c(S,y),b(S,y)):y.isMeshDepthMaterial?c(S,y):y.isMeshDistanceMaterial?(c(S,y),T(S,y)):y.isMeshNormalMaterial?c(S,y):y.isLineBasicMaterial?(u(S,y),y.isLineDashedMaterial&&h(S,y)):y.isPointsMaterial?p(S,y,R,L):y.isSpriteMaterial?d(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function c(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,n(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,n(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,n(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===ii&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,n(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===ii&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,n(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,n(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,n(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const R=e.get(y),L=R.envMap,C=R.envMapRotation;L&&(S.envMap.value=L,tr.copy(C),tr.x*=-1,tr.y*=-1,tr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),S.envMapRotation.value.setFromMatrix4(Uw.makeRotationFromEuler(tr)),S.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,n(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,n(y.aoMap,S.aoMapTransform))}function u(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,n(y.map,S.mapTransform))}function h(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,R,L){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*R,S.scale.value=L*.5,y.map&&(S.map.value=y.map,n(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,n(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function d(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,n(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,n(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function g(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function v(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function _(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,n(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,n(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function x(S,y,R){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,n(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,n(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,n(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,n(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,n(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ii&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,n(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,n(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=R.texture,S.transmissionSamplerSize.value.set(R.width,R.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,n(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,n(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,n(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,n(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,n(y.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,y){y.matcap&&(S.matcap.value=y.matcap)}function T(S,y){const R=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(R.matrixWorld),S.nearDistance.value=R.shadow.camera.near,S.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:r}}function Pw(o,e,n,a){let r={},c={},u=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(R,L){const C=L.program;a.uniformBlockBinding(R,C)}function d(R,L){let C=r[R.id];C===void 0&&(b(R),C=g(R),r[R.id]=C,R.addEventListener("dispose",S));const O=L.program;a.updateUBOMapping(R,O);const U=e.render.frame;c[R.id]!==U&&(_(R),c[R.id]=U)}function g(R){const L=v();R.__bindingPointIndex=L;const C=o.createBuffer(),O=R.__size,U=R.usage;return o.bindBuffer(o.UNIFORM_BUFFER,C),o.bufferData(o.UNIFORM_BUFFER,O,U),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,C),C}function v(){for(let R=0;R<h;R++)if(u.indexOf(R)===-1)return u.push(R),R;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(R){const L=r[R.id],C=R.uniforms,O=R.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let U=0,P=C.length;U<P;U++){const A=Array.isArray(C[U])?C[U]:[C[U]];for(let N=0,$=A.length;N<$;N++){const H=A[N];if(x(H,U,N,O)===!0){const Z=H.__offset,j=Array.isArray(H.value)?H.value:[H.value];let re=0;for(let J=0;J<j.length;J++){const B=j[J],z=T(B);typeof B=="number"||typeof B=="boolean"?(H.__data[0]=B,o.bufferSubData(o.UNIFORM_BUFFER,Z+re,H.__data)):B.isMatrix3?(H.__data[0]=B.elements[0],H.__data[1]=B.elements[1],H.__data[2]=B.elements[2],H.__data[3]=0,H.__data[4]=B.elements[3],H.__data[5]=B.elements[4],H.__data[6]=B.elements[5],H.__data[7]=0,H.__data[8]=B.elements[6],H.__data[9]=B.elements[7],H.__data[10]=B.elements[8],H.__data[11]=0):(B.toArray(H.__data,re),re+=z.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Z,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function x(R,L,C,O){const U=R.value,P=L+"_"+C;if(O[P]===void 0)return typeof U=="number"||typeof U=="boolean"?O[P]=U:O[P]=U.clone(),!0;{const A=O[P];if(typeof U=="number"||typeof U=="boolean"){if(A!==U)return O[P]=U,!0}else if(A.equals(U)===!1)return A.copy(U),!0}return!1}function b(R){const L=R.uniforms;let C=0;const O=16;for(let P=0,A=L.length;P<A;P++){const N=Array.isArray(L[P])?L[P]:[L[P]];for(let $=0,H=N.length;$<H;$++){const Z=N[$],j=Array.isArray(Z.value)?Z.value:[Z.value];for(let re=0,J=j.length;re<J;re++){const B=j[re],z=T(B),ce=C%O,pe=ce%z.boundary,Ee=ce+pe;C+=pe,Ee!==0&&O-Ee<z.storage&&(C+=O-Ee),Z.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=C,C+=z.storage}}}const U=C%O;return U>0&&(C+=O-U),R.__size=C,R.__cache={},this}function T(R){const L={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(L.boundary=4,L.storage=4):R.isVector2?(L.boundary=8,L.storage=8):R.isVector3||R.isColor?(L.boundary=16,L.storage=12):R.isVector4?(L.boundary=16,L.storage=16):R.isMatrix3?(L.boundary=48,L.storage=48):R.isMatrix4?(L.boundary=64,L.storage=64):R.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):$e("WebGLRenderer: Unsupported uniform value type.",R),L}function S(R){const L=R.target;L.removeEventListener("dispose",S);const C=u.indexOf(L.__bindingPointIndex);u.splice(C,1),o.deleteBuffer(r[L.id]),delete r[L.id],delete c[L.id]}function y(){for(const R in r)o.deleteBuffer(r[R]);u=[],r={},c={}}return{bind:p,update:d,dispose:y}}const Iw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let na=null;function Bw(){return na===null&&(na=new qp(Iw,16,16,lo,Ya),na.name="DFG_LUT",na.minFilter=En,na.magFilter=En,na.wrapS=sa,na.wrapT=sa,na.generateMipmaps=!1,na.needsUpdate=!0),na}class Fw{constructor(e={}){const{canvas:n=lb(),context:a=null,depth:r=!0,stencil:c=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:d=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:_=!1,outputBufferType:x=_i}=e;this.isWebGLRenderer=!0;let b;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=a.getContextAttributes().alpha}else b=u;const T=x,S=new Set([Hp,zp,Fp]),y=new Set([_i,ua,Rl,wl,Pp,Ip]),R=new Uint32Array(4),L=new Int32Array(4);let C=null,O=null;const U=[],P=[];let A=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let $=!1;this._outputColorSpace=un;let H=0,Z=0,j=null,re=-1,J=null;const B=new $t,z=new $t;let ce=null;const pe=new ht(0);let Ee=0,F=n.width,Y=n.height,he=1,Re=null,De=null;const ie=new $t(0,0,F,Y),ge=new $t(0,0,F,Y);let Te=!1;const Fe=new jp;let Qe=!1,Je=!1;const en=new yt,Mt=new Q,dt=new $t,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function zt(){return j===null?he:1}let V=a;function Zt(D,W){return n.getContext(D,W)}try{const D={alpha:!0,depth:r,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:d,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Up}`),n.addEventListener("webglcontextlost",Pe,!1),n.addEventListener("webglcontextrestored",Ke,!1),n.addEventListener("webglcontextcreationerror",rt,!1),V===null){const W="webgl2";if(V=Zt(W,D),V===null)throw Zt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw it("WebGLRenderer: "+D.message),D}let St,Ut,We,I,E,q,_e,ve,fe,He,Ce,Ye,tt,Ae,be,Le,Ue,Be,ct,X,de,Me,we;function xe(){St=new F1(V),St.init(),de=new ww(V,St),Ut=new D1(V,St,e,de),We=new Aw(V,St),Ut.reversedDepthBuffer&&_&&We.buffers.depth.setReversed(!0),I=new G1(V),E=new hw,q=new Rw(V,St,We,E,Ut,de,I),_e=new B1(N),ve=new qE(V),Me=new w1(V,ve),fe=new z1(V,ve,I,Me),He=new k1(V,fe,ve,Me,I),Be=new V1(V,Ut,q),be=new L1(E),Ce=new fw(N,_e,St,Ut,Me,be),Ye=new Ow(N,E),tt=new pw,Ae=new yw(St),Ue=new R1(N,_e,We,He,b,p),Le=new Tw(N,He,Ut),we=new Pw(V,I,Ut,We),ct=new C1(V,St,I),X=new H1(V,St,I),I.programs=Ce.programs,N.capabilities=Ut,N.extensions=St,N.properties=E,N.renderLists=tt,N.shadowMap=Le,N.state=We,N.info=I}xe(),T!==_i&&(A=new W1(T,n.width,n.height,r,c));const oe=new Nw(N,V);this.xr=oe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const D=St.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=St.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(D){D!==void 0&&(he=D,this.setSize(F,Y,!1))},this.getSize=function(D){return D.set(F,Y)},this.setSize=function(D,W,le=!0){if(oe.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}F=D,Y=W,n.width=Math.floor(D*he),n.height=Math.floor(W*he),le===!0&&(n.style.width=D+"px",n.style.height=W+"px"),A!==null&&A.setSize(n.width,n.height),this.setViewport(0,0,D,W)},this.getDrawingBufferSize=function(D){return D.set(F*he,Y*he).floor()},this.setDrawingBufferSize=function(D,W,le){F=D,Y=W,he=le,n.width=Math.floor(D*le),n.height=Math.floor(W*le),this.setViewport(0,0,D,W)},this.setEffects=function(D){if(T===_i){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let W=0;W<D.length;W++)if(D[W].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(B)},this.getViewport=function(D){return D.copy(ie)},this.setViewport=function(D,W,le,ae){D.isVector4?ie.set(D.x,D.y,D.z,D.w):ie.set(D,W,le,ae),We.viewport(B.copy(ie).multiplyScalar(he).round())},this.getScissor=function(D){return D.copy(ge)},this.setScissor=function(D,W,le,ae){D.isVector4?ge.set(D.x,D.y,D.z,D.w):ge.set(D,W,le,ae),We.scissor(z.copy(ge).multiplyScalar(he).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(D){We.setScissorTest(Te=D)},this.setOpaqueSort=function(D){Re=D},this.setTransparentSort=function(D){De=D},this.getClearColor=function(D){return D.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(D=!0,W=!0,le=!0){let ae=0;if(D){let ee=!1;if(j!==null){const Ne=j.texture.format;ee=S.has(Ne)}if(ee){const Ne=j.texture.type,ze=y.has(Ne),Oe=Ue.getClearColor(),qe=Ue.getClearAlpha(),Ze=Oe.r,at=Oe.g,ut=Oe.b;ze?(R[0]=Ze,R[1]=at,R[2]=ut,R[3]=qe,V.clearBufferuiv(V.COLOR,0,R)):(L[0]=Ze,L[1]=at,L[2]=ut,L[3]=qe,V.clearBufferiv(V.COLOR,0,L))}else ae|=V.COLOR_BUFFER_BIT}W&&(ae|=V.DEPTH_BUFFER_BIT),le&&(ae|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&V.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Pe,!1),n.removeEventListener("webglcontextrestored",Ke,!1),n.removeEventListener("webglcontextcreationerror",rt,!1),Ue.dispose(),tt.dispose(),Ae.dispose(),E.dispose(),_e.dispose(),He.dispose(),Me.dispose(),we.dispose(),Ce.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Ui),oe.removeEventListener("sessionend",Cn),Kn.stop()};function Pe(D){D.preventDefault(),Du("WebGLRenderer: Context Lost."),$=!0}function Ke(){Du("WebGLRenderer: Context Restored."),$=!1;const D=I.autoReset,W=Le.enabled,le=Le.autoUpdate,ae=Le.needsUpdate,ee=Le.type;xe(),I.autoReset=D,Le.enabled=W,Le.autoUpdate=le,Le.needsUpdate=ae,Le.type=ee}function rt(D){it("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function bt(D){const W=D.target;W.removeEventListener("dispose",bt),wn(W)}function wn(D){In(D),E.remove(D)}function In(D){const W=E.get(D).programs;W!==void 0&&(W.forEach(function(le){Ce.releaseProgram(le)}),D.isShaderMaterial&&Ce.releaseShaderCache(D))}this.renderBufferDirect=function(D,W,le,ae,ee,Ne){W===null&&(W=vt);const ze=ee.isMesh&&ee.matrixWorld.determinant()<0,Oe=Il(D,W,le,ae,ee);We.setMaterial(ae,ze);let qe=le.index,Ze=1;if(ae.wireframe===!0){if(qe=fe.getWireframeAttribute(le),qe===void 0)return;Ze=2}const at=le.drawRange,ut=le.attributes.position;let Ge=at.start*Ze,mt=(at.start+at.count)*Ze;Ne!==null&&(Ge=Math.max(Ge,Ne.start*Ze),mt=Math.min(mt,(Ne.start+Ne.count)*Ze)),qe!==null?(Ge=Math.max(Ge,0),mt=Math.min(mt,qe.count)):ut!=null&&(Ge=Math.max(Ge,0),mt=Math.min(mt,ut.count));const tn=mt-Ge;if(tn<0||tn===1/0)return;Me.setup(ee,ae,Oe,le,qe);let nn,Ot=ct;if(qe!==null&&(nn=ve.get(qe),Ot=X,Ot.setIndex(nn)),ee.isMesh)ae.wireframe===!0?(We.setLineWidth(ae.wireframeLinewidth*zt()),Ot.setMode(V.LINES)):Ot.setMode(V.TRIANGLES);else if(ee.isLine){let Sn=ae.linewidth;Sn===void 0&&(Sn=1),We.setLineWidth(Sn*zt()),ee.isLineSegments?Ot.setMode(V.LINES):ee.isLineLoop?Ot.setMode(V.LINE_LOOP):Ot.setMode(V.LINE_STRIP)}else ee.isPoints?Ot.setMode(V.POINTS):ee.isSprite&&Ot.setMode(V.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)Lu("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ot.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(St.get("WEBGL_multi_draw"))Ot.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const Sn=ee._multiDrawStarts,ke=ee._multiDrawCounts,Hn=ee._multiDrawCount,ot=qe?ve.get(qe).bytesPerElement:1,Gn=E.get(ae).currentProgram.getUniforms();for(let si=0;si<Hn;si++)Gn.setValue(V,"_gl_DrawID",si),Ot.render(Sn[si]/ot,ke[si])}else if(ee.isInstancedMesh)Ot.renderInstances(Ge,tn,ee.count);else if(le.isInstancedBufferGeometry){const Sn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,ke=Math.min(le.instanceCount,Sn);Ot.renderInstances(Ge,tn,ke)}else Ot.render(Ge,tn)};function Ki(D,W,le){D.transparent===!0&&D.side===Di&&D.forceSinglePass===!1?(D.side=ii,D.needsUpdate=!0,Qa(D,W,le),D.side=qa,D.needsUpdate=!0,Qa(D,W,le),D.side=Di):Qa(D,W,le)}this.compile=function(D,W,le=null){le===null&&(le=D),O=Ae.get(le),O.init(W),P.push(O),le.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(O.pushLight(ee),ee.castShadow&&O.pushShadow(ee))}),D!==le&&D.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(O.pushLight(ee),ee.castShadow&&O.pushShadow(ee))}),O.setupLights();const ae=new Set;return D.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Ne=ee.material;if(Ne)if(Array.isArray(Ne))for(let ze=0;ze<Ne.length;ze++){const Oe=Ne[ze];Ki(Oe,le,ee),ae.add(Oe)}else Ki(Ne,le,ee),ae.add(Ne)}),O=P.pop(),ae},this.compileAsync=function(D,W,le=null){const ae=this.compile(D,W,le);return new Promise(ee=>{function Ne(){if(ae.forEach(function(ze){E.get(ze).currentProgram.isReady()&&ae.delete(ze)}),ae.size===0){ee(D);return}setTimeout(Ne,10)}St.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Za=null;function lr(D){Za&&Za(D)}function Ui(){Kn.stop()}function Cn(){Kn.start()}const Kn=new Jx;Kn.setAnimationLoop(lr),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(D){Za=D,oe.setAnimationLoop(D),D===null?Kn.stop():Kn.start()},oe.addEventListener("sessionstart",Ui),oe.addEventListener("sessionend",Cn),this.render=function(D,W){if(W!==void 0&&W.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;const le=oe.enabled===!0&&oe.isPresenting===!0,ae=A!==null&&(j===null||le)&&A.begin(N,j);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(W),W=oe.getCamera()),D.isScene===!0&&D.onBeforeRender(N,D,W,j),O=Ae.get(D,P.length),O.init(W),P.push(O),en.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Fe.setFromProjectionMatrix(en,ra,W.reversedDepth),Je=this.localClippingEnabled,Qe=be.init(this.clippingPlanes,Je),C=tt.get(D,U.length),C.init(),U.push(C),oe.enabled===!0&&oe.isPresenting===!0){const ze=N.xr.getDepthSensingMesh();ze!==null&&Zi(ze,W,-1/0,N.sortObjects)}Zi(D,W,0,N.sortObjects),C.finish(),N.sortObjects===!0&&C.sort(Re,De),st=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,st&&Ue.addToRenderList(C,D),this.info.render.frame++,Qe===!0&&be.beginShadows();const ee=O.state.shadowsArray;if(Le.render(ee,D,W),Qe===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ae&&A.hasRenderPass())===!1){const ze=C.opaque,Oe=C.transmissive;if(O.setupLights(),W.isArrayCamera){const qe=W.cameras;if(Oe.length>0)for(let Ze=0,at=qe.length;Ze<at;Ze++){const ut=qe[Ze];hn(ze,Oe,D,ut)}st&&Ue.render(D);for(let Ze=0,at=qe.length;Ze<at;Ze++){const ut=qe[Ze];Oi(C,D,ut,ut.viewport)}}else Oe.length>0&&hn(ze,Oe,D,W),st&&Ue.render(D),Oi(C,D,W)}j!==null&&Z===0&&(q.updateMultisampleRenderTarget(j),q.updateRenderTargetMipmap(j)),ae&&A.end(N),D.isScene===!0&&D.onAfterRender(N,D,W),Me.resetDefaultState(),re=-1,J=null,P.pop(),P.length>0?(O=P[P.length-1],Qe===!0&&be.setGlobalState(N.clippingPlanes,O.state.camera)):O=null,U.pop(),U.length>0?C=U[U.length-1]:C=null};function Zi(D,W,le,ae){if(D.visible===!1)return;if(D.layers.test(W.layers)){if(D.isGroup)le=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(W);else if(D.isLight)O.pushLight(D),D.castShadow&&O.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Fe.intersectsSprite(D)){ae&&dt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(en);const ze=He.update(D),Oe=D.material;Oe.visible&&C.push(D,ze,Oe,le,dt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Fe.intersectsObject(D))){const ze=He.update(D),Oe=D.material;if(ae&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),dt.copy(D.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),dt.copy(ze.boundingSphere.center)),dt.applyMatrix4(D.matrixWorld).applyMatrix4(en)),Array.isArray(Oe)){const qe=ze.groups;for(let Ze=0,at=qe.length;Ze<at;Ze++){const ut=qe[Ze],Ge=Oe[ut.materialIndex];Ge&&Ge.visible&&C.push(D,ze,Ge,le,dt.z,ut)}}else Oe.visible&&C.push(D,ze,Oe,le,dt.z,null)}}const Ne=D.children;for(let ze=0,Oe=Ne.length;ze<Oe;ze++)Zi(Ne[ze],W,le,ae)}function Oi(D,W,le,ae){const{opaque:ee,transmissive:Ne,transparent:ze}=D;O.setupLightsView(le),Qe===!0&&be.setGlobalState(N.clippingPlanes,le),ae&&We.viewport(B.copy(ae)),ee.length>0&&yn(ee,W,le),Ne.length>0&&yn(Ne,W,le),ze.length>0&&yn(ze,W,le),We.buffers.depth.setTest(!0),We.buffers.depth.setMask(!0),We.buffers.color.setMask(!0),We.setPolygonOffset(!1)}function hn(D,W,le,ae){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[ae.id]===void 0){const Ge=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[ae.id]=new la(1,1,{generateMipmaps:!0,type:Ge?Ya:_i,minFilter:Va,samples:Math.max(4,Ut.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}const Ne=O.state.transmissionRenderTarget[ae.id],ze=ae.viewport||B;Ne.setSize(ze.z*N.transmissionResolutionScale,ze.w*N.transmissionResolutionScale);const Oe=N.getRenderTarget(),qe=N.getActiveCubeFace(),Ze=N.getActiveMipmapLevel();N.setRenderTarget(Ne),N.getClearColor(pe),Ee=N.getClearAlpha(),Ee<1&&N.setClearColor(16777215,.5),N.clear(),st&&Ue.render(le);const at=N.toneMapping;N.toneMapping=oa;const ut=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),O.setupLightsView(ae),Qe===!0&&be.setGlobalState(N.clippingPlanes,ae),yn(D,le,ae),q.updateMultisampleRenderTarget(Ne),q.updateRenderTargetMipmap(Ne),St.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let mt=0,tn=W.length;mt<tn;mt++){const nn=W[mt],{object:Ot,geometry:Sn,material:ke,group:Hn}=nn;if(ke.side===Di&&Ot.layers.test(ae.layers)){const ot=ke.side;ke.side=ii,ke.needsUpdate=!0,ga(Ot,le,ae,Sn,ke,Hn),ke.side=ot,ke.needsUpdate=!0,Ge=!0}}Ge===!0&&(q.updateMultisampleRenderTarget(Ne),q.updateRenderTargetMipmap(Ne))}N.setRenderTarget(Oe,qe,Ze),N.setClearColor(pe,Ee),ut!==void 0&&(ae.viewport=ut),N.toneMapping=at}function yn(D,W,le){const ae=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,Ne=D.length;ee<Ne;ee++){const ze=D[ee],{object:Oe,geometry:qe,group:Ze}=ze;let at=ze.material;at.allowOverride===!0&&ae!==null&&(at=ae),Oe.layers.test(le.layers)&&ga(Oe,W,le,qe,at,Ze)}}function ga(D,W,le,ae,ee,Ne){D.onBeforeRender(N,W,le,ae,ee,Ne),D.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ee.onBeforeRender(N,W,le,ae,D,Ne),ee.transparent===!0&&ee.side===Di&&ee.forceSinglePass===!1?(ee.side=ii,ee.needsUpdate=!0,N.renderBufferDirect(le,W,ae,ee,D,Ne),ee.side=qa,ee.needsUpdate=!0,N.renderBufferDirect(le,W,ae,ee,D,Ne),ee.side=Di):N.renderBufferDirect(le,W,ae,ee,D,Ne),D.onAfterRender(N,W,le,ae,ee,Ne)}function Qa(D,W,le){W.isScene!==!0&&(W=vt);const ae=E.get(D),ee=O.state.lights,Ne=O.state.shadowsArray,ze=ee.state.version,Oe=Ce.getParameters(D,ee.state,Ne,W,le),qe=Ce.getProgramCacheKey(Oe);let Ze=ae.programs;ae.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?W.environment:null,ae.fog=W.fog;const at=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;ae.envMap=_e.get(D.envMap||ae.environment,at),ae.envMapRotation=ae.environment!==null&&D.envMap===null?W.environmentRotation:D.envMapRotation,Ze===void 0&&(D.addEventListener("dispose",bt),Ze=new Map,ae.programs=Ze);let ut=Ze.get(qe);if(ut!==void 0){if(ae.currentProgram===ut&&ae.lightsStateVersion===ze)return Pl(D,Oe),ut}else Oe.uniforms=Ce.getUniforms(D),D.onBeforeCompile(Oe,N),ut=Ce.acquireProgram(Oe,qe),Ze.set(qe,ut),ae.uniforms=Oe.uniforms;const Ge=ae.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ge.clippingPlanes=be.uniform),Pl(D,Oe),ae.needsLights=So(D),ae.lightsStateVersion=ze,ae.needsLights&&(Ge.ambientLightColor.value=ee.state.ambient,Ge.lightProbe.value=ee.state.probe,Ge.directionalLights.value=ee.state.directional,Ge.directionalLightShadows.value=ee.state.directionalShadow,Ge.spotLights.value=ee.state.spot,Ge.spotLightShadows.value=ee.state.spotShadow,Ge.rectAreaLights.value=ee.state.rectArea,Ge.ltc_1.value=ee.state.rectAreaLTC1,Ge.ltc_2.value=ee.state.rectAreaLTC2,Ge.pointLights.value=ee.state.point,Ge.pointLightShadows.value=ee.state.pointShadow,Ge.hemisphereLights.value=ee.state.hemi,Ge.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ge.spotLightMatrix.value=ee.state.spotLightMatrix,Ge.spotLightMap.value=ee.state.spotLightMap,Ge.pointShadowMatrix.value=ee.state.pointShadowMatrix),ae.currentProgram=ut,ae.uniformsList=null,ut}function Ol(D){if(D.uniformsList===null){const W=D.currentProgram.getUniforms();D.uniformsList=Ru.seqWithValue(W.seq,D.uniforms)}return D.uniformsList}function Pl(D,W){const le=E.get(D);le.outputColorSpace=W.outputColorSpace,le.batching=W.batching,le.batchingColor=W.batchingColor,le.instancing=W.instancing,le.instancingColor=W.instancingColor,le.instancingMorph=W.instancingMorph,le.skinning=W.skinning,le.morphTargets=W.morphTargets,le.morphNormals=W.morphNormals,le.morphColors=W.morphColors,le.morphTargetsCount=W.morphTargetsCount,le.numClippingPlanes=W.numClippingPlanes,le.numIntersection=W.numClipIntersection,le.vertexAlphas=W.vertexAlphas,le.vertexTangents=W.vertexTangents,le.toneMapping=W.toneMapping}function Il(D,W,le,ae,ee){W.isScene!==!0&&(W=vt),q.resetTextureUnits();const Ne=W.fog,ze=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?W.environment:null,Oe=j===null?N.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:jn,qe=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Ze=_e.get(ae.envMap||ze,qe),at=ae.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ut=!!le.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ge=!!le.morphAttributes.position,mt=!!le.morphAttributes.normal,tn=!!le.morphAttributes.color;let nn=oa;ae.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(nn=N.toneMapping);const Ot=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Sn=Ot!==void 0?Ot.length:0,ke=E.get(ae),Hn=O.state.lights;if(Qe===!0&&(Je===!0||D!==J)){const pn=D===J&&ae.id===re;be.setState(ae,D,pn)}let ot=!1;ae.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Hn.state.version||ke.outputColorSpace!==Oe||ee.isBatchedMesh&&ke.batching===!1||!ee.isBatchedMesh&&ke.batching===!0||ee.isBatchedMesh&&ke.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&ke.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&ke.instancing===!1||!ee.isInstancedMesh&&ke.instancing===!0||ee.isSkinnedMesh&&ke.skinning===!1||!ee.isSkinnedMesh&&ke.skinning===!0||ee.isInstancedMesh&&ke.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&ke.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&ke.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&ke.instancingMorph===!1&&ee.morphTexture!==null||ke.envMap!==Ze||ae.fog===!0&&ke.fog!==Ne||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==be.numPlanes||ke.numIntersection!==be.numIntersection)||ke.vertexAlphas!==at||ke.vertexTangents!==ut||ke.morphTargets!==Ge||ke.morphNormals!==mt||ke.morphColors!==tn||ke.toneMapping!==nn||ke.morphTargetsCount!==Sn)&&(ot=!0):(ot=!0,ke.__version=ae.version);let Gn=ke.currentProgram;ot===!0&&(Gn=Qa(ae,W,ee));let si=!1,Pi=!1,ri=!1;const Ft=Gn.getUniforms(),dn=ke.uniforms;if(We.useProgram(Gn.program)&&(si=!0,Pi=!0,ri=!0),ae.id!==re&&(re=ae.id,Pi=!0),si||J!==D){We.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ft.setValue(V,"projectionMatrix",D.projectionMatrix),Ft.setValue(V,"viewMatrix",D.matrixWorldInverse);const Ii=Ft.map.cameraPosition;Ii!==void 0&&Ii.setValue(V,Mt.setFromMatrixPosition(D.matrixWorld)),Ut.logarithmicDepthBuffer&&Ft.setValue(V,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Ft.setValue(V,"isOrthographic",D.isOrthographicCamera===!0),J!==D&&(J=D,Pi=!0,ri=!0)}if(ke.needsLights&&(Hn.state.directionalShadowMap.length>0&&Ft.setValue(V,"directionalShadowMap",Hn.state.directionalShadowMap,q),Hn.state.spotShadowMap.length>0&&Ft.setValue(V,"spotShadowMap",Hn.state.spotShadowMap,q),Hn.state.pointShadowMap.length>0&&Ft.setValue(V,"pointShadowMap",Hn.state.pointShadowMap,q)),ee.isSkinnedMesh){Ft.setOptional(V,ee,"bindMatrix"),Ft.setOptional(V,ee,"bindMatrixInverse");const pn=ee.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Ft.setValue(V,"boneTexture",pn.boneTexture,q))}ee.isBatchedMesh&&(Ft.setOptional(V,ee,"batchingTexture"),Ft.setValue(V,"batchingTexture",ee._matricesTexture,q),Ft.setOptional(V,ee,"batchingIdTexture"),Ft.setValue(V,"batchingIdTexture",ee._indirectTexture,q),Ft.setOptional(V,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Ft.setValue(V,"batchingColorTexture",ee._colorsTexture,q));const Vn=le.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&Be.update(ee,le,Gn),(Pi||ke.receiveShadow!==ee.receiveShadow)&&(ke.receiveShadow=ee.receiveShadow,Ft.setValue(V,"receiveShadow",ee.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&W.environment!==null&&(dn.envMapIntensity.value=W.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=Bw()),Pi&&(Ft.setValue(V,"toneMappingExposure",N.toneMappingExposure),ke.needsLights&&Ns(dn,ri),Ne&&ae.fog===!0&&Ye.refreshFogUniforms(dn,Ne),Ye.refreshMaterialUniforms(dn,ae,he,Y,O.state.transmissionRenderTarget[D.id]),Ru.upload(V,Ol(ke),dn,q)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Ru.upload(V,Ol(ke),dn,q),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Ft.setValue(V,"center",ee.center),Ft.setValue(V,"modelViewMatrix",ee.modelViewMatrix),Ft.setValue(V,"normalMatrix",ee.normalMatrix),Ft.setValue(V,"modelMatrix",ee.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const pn=ae.uniformsGroups;for(let Ii=0,_a=pn.length;Ii<_a;Ii++){const cr=pn[Ii];we.update(cr,Gn),we.bind(cr,Gn)}}return Gn}function Ns(D,W){D.ambientLightColor.needsUpdate=W,D.lightProbe.needsUpdate=W,D.directionalLights.needsUpdate=W,D.directionalLightShadows.needsUpdate=W,D.pointLights.needsUpdate=W,D.pointLightShadows.needsUpdate=W,D.spotLights.needsUpdate=W,D.spotLightShadows.needsUpdate=W,D.rectAreaLights.needsUpdate=W,D.hemisphereLights.needsUpdate=W}function So(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(D,W,le){const ae=E.get(D);ae.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),E.get(D.texture).__webglTexture=W,E.get(D.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:le,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,W){const le=E.get(D);le.__webglFramebuffer=W,le.__useDefaultFramebuffer=W===void 0};const Ja=V.createFramebuffer();this.setRenderTarget=function(D,W=0,le=0){j=D,H=W,Z=le;let ae=null,ee=!1,Ne=!1;if(D){const Oe=E.get(D);if(Oe.__useDefaultFramebuffer!==void 0){We.bindFramebuffer(V.FRAMEBUFFER,Oe.__webglFramebuffer),B.copy(D.viewport),z.copy(D.scissor),ce=D.scissorTest,We.viewport(B),We.scissor(z),We.setScissorTest(ce),re=-1;return}else if(Oe.__webglFramebuffer===void 0)q.setupRenderTarget(D);else if(Oe.__hasExternalTextures)q.rebindTextures(D,E.get(D.texture).__webglTexture,E.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const at=D.depthTexture;if(Oe.__boundDepthTexture!==at){if(at!==null&&E.has(at)&&(D.width!==at.image.width||D.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(D)}}const qe=D.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ne=!0);const Ze=E.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ze[W])?ae=Ze[W][le]:ae=Ze[W],ee=!0):D.samples>0&&q.useMultisampledRTT(D)===!1?ae=E.get(D).__webglMultisampledFramebuffer:Array.isArray(Ze)?ae=Ze[le]:ae=Ze,B.copy(D.viewport),z.copy(D.scissor),ce=D.scissorTest}else B.copy(ie).multiplyScalar(he).floor(),z.copy(ge).multiplyScalar(he).floor(),ce=Te;if(le!==0&&(ae=Ja),We.bindFramebuffer(V.FRAMEBUFFER,ae)&&We.drawBuffers(D,ae),We.viewport(B),We.scissor(z),We.setScissorTest(ce),ee){const Oe=E.get(D.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,Oe.__webglTexture,le)}else if(Ne){const Oe=W;for(let qe=0;qe<D.textures.length;qe++){const Ze=E.get(D.textures[qe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+qe,Ze.__webglTexture,le,Oe)}}else if(D!==null&&le!==0){const Oe=E.get(D.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Oe.__webglTexture,le)}re=-1},this.readRenderTargetPixels=function(D,W,le,ae,ee,Ne,ze,Oe=0){if(!(D&&D.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=E.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ze!==void 0&&(qe=qe[ze]),qe){We.bindFramebuffer(V.FRAMEBUFFER,qe);try{const Ze=D.textures[Oe],at=Ze.format,ut=Ze.type;if(D.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Oe),!Ut.textureFormatReadable(at)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(ut)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=D.width-ae&&le>=0&&le<=D.height-ee&&V.readPixels(W,le,ae,ee,de.convert(at),de.convert(ut),Ne)}finally{const Ze=j!==null?E.get(j).__webglFramebuffer:null;We.bindFramebuffer(V.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(D,W,le,ae,ee,Ne,ze,Oe=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=E.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ze!==void 0&&(qe=qe[ze]),qe)if(W>=0&&W<=D.width-ae&&le>=0&&le<=D.height-ee){We.bindFramebuffer(V.FRAMEBUFFER,qe);const Ze=D.textures[Oe],at=Ze.format,ut=Ze.type;if(D.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Oe),!Ut.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ge=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ge),V.bufferData(V.PIXEL_PACK_BUFFER,Ne.byteLength,V.STREAM_READ),V.readPixels(W,le,ae,ee,de.convert(at),de.convert(ut),0);const mt=j!==null?E.get(j).__webglFramebuffer:null;We.bindFramebuffer(V.FRAMEBUFFER,mt);const tn=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await cb(V,tn,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ge),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ne),V.deleteBuffer(Ge),V.deleteSync(tn),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,W=null,le=0){const ae=Math.pow(2,-le),ee=Math.floor(D.image.width*ae),Ne=Math.floor(D.image.height*ae),ze=W!==null?W.x:0,Oe=W!==null?W.y:0;q.setTexture2D(D,0),V.copyTexSubImage2D(V.TEXTURE_2D,le,0,0,ze,Oe,ee,Ne),We.unbindTexture()};const $a=V.createFramebuffer(),Us=V.createFramebuffer();this.copyTextureToTexture=function(D,W,le=null,ae=null,ee=0,Ne=0){let ze,Oe,qe,Ze,at,ut,Ge,mt,tn;const nn=D.isCompressedTexture?D.mipmaps[Ne]:D.image;if(le!==null)ze=le.max.x-le.min.x,Oe=le.max.y-le.min.y,qe=le.isBox3?le.max.z-le.min.z:1,Ze=le.min.x,at=le.min.y,ut=le.isBox3?le.min.z:0;else{const dn=Math.pow(2,-ee);ze=Math.floor(nn.width*dn),Oe=Math.floor(nn.height*dn),D.isDataArrayTexture?qe=nn.depth:D.isData3DTexture?qe=Math.floor(nn.depth*dn):qe=1,Ze=0,at=0,ut=0}ae!==null?(Ge=ae.x,mt=ae.y,tn=ae.z):(Ge=0,mt=0,tn=0);const Ot=de.convert(W.format),Sn=de.convert(W.type);let ke;W.isData3DTexture?(q.setTexture3D(W,0),ke=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(q.setTexture2DArray(W,0),ke=V.TEXTURE_2D_ARRAY):(q.setTexture2D(W,0),ke=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);const Hn=V.getParameter(V.UNPACK_ROW_LENGTH),ot=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Gn=V.getParameter(V.UNPACK_SKIP_PIXELS),si=V.getParameter(V.UNPACK_SKIP_ROWS),Pi=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,nn.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,nn.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ze),V.pixelStorei(V.UNPACK_SKIP_ROWS,at),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ut);const ri=D.isDataArrayTexture||D.isData3DTexture,Ft=W.isDataArrayTexture||W.isData3DTexture;if(D.isDepthTexture){const dn=E.get(D),Vn=E.get(W),pn=E.get(dn.__renderTarget),Ii=E.get(Vn.__renderTarget);We.bindFramebuffer(V.READ_FRAMEBUFFER,pn.__webglFramebuffer),We.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ii.__webglFramebuffer);for(let _a=0;_a<qe;_a++)ri&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,E.get(D).__webglTexture,ee,ut+_a),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,E.get(W).__webglTexture,Ne,tn+_a)),V.blitFramebuffer(Ze,at,ze,Oe,Ge,mt,ze,Oe,V.DEPTH_BUFFER_BIT,V.NEAREST);We.bindFramebuffer(V.READ_FRAMEBUFFER,null),We.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ee!==0||D.isRenderTargetTexture||E.has(D)){const dn=E.get(D),Vn=E.get(W);We.bindFramebuffer(V.READ_FRAMEBUFFER,$a),We.bindFramebuffer(V.DRAW_FRAMEBUFFER,Us);for(let pn=0;pn<qe;pn++)ri?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,dn.__webglTexture,ee,ut+pn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,dn.__webglTexture,ee),Ft?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Vn.__webglTexture,Ne,tn+pn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Vn.__webglTexture,Ne),ee!==0?V.blitFramebuffer(Ze,at,ze,Oe,Ge,mt,ze,Oe,V.COLOR_BUFFER_BIT,V.NEAREST):Ft?V.copyTexSubImage3D(ke,Ne,Ge,mt,tn+pn,Ze,at,ze,Oe):V.copyTexSubImage2D(ke,Ne,Ge,mt,Ze,at,ze,Oe);We.bindFramebuffer(V.READ_FRAMEBUFFER,null),We.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ft?D.isDataTexture||D.isData3DTexture?V.texSubImage3D(ke,Ne,Ge,mt,tn,ze,Oe,qe,Ot,Sn,nn.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(ke,Ne,Ge,mt,tn,ze,Oe,qe,Ot,nn.data):V.texSubImage3D(ke,Ne,Ge,mt,tn,ze,Oe,qe,Ot,Sn,nn):D.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ne,Ge,mt,ze,Oe,Ot,Sn,nn.data):D.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ne,Ge,mt,nn.width,nn.height,Ot,nn.data):V.texSubImage2D(V.TEXTURE_2D,Ne,Ge,mt,ze,Oe,Ot,Sn,nn);V.pixelStorei(V.UNPACK_ROW_LENGTH,Hn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ot),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Gn),V.pixelStorei(V.UNPACK_SKIP_ROWS,si),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Pi),Ne===0&&W.generateMipmaps&&V.generateMipmap(ke),We.unbindTexture()},this.initRenderTarget=function(D){E.get(D).__webglFramebuffer===void 0&&q.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?q.setTextureCube(D,0):D.isData3DTexture?q.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?q.setTexture2DArray(D,0):q.setTexture2D(D,0),We.unbindTexture()},this.resetState=function(){H=0,Z=0,j=null,We.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Lt._getUnpackColorSpace()}}function rx(o,e){if(e===QM)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===bp||e===Ux){let n=o.getIndex();if(n===null){const u=[],h=o.getAttribute("position");if(h!==void 0){for(let p=0;p<h.count;p++)u.push(p);o.setIndex(u),n=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}const a=n.count-2,r=[];if(e===bp)for(let u=1;u<=a;u++)r.push(n.getX(0)),r.push(n.getX(u)),r.push(n.getX(u+1));else for(let u=0;u<a;u++)u%2===0?(r.push(n.getX(u)),r.push(n.getX(u+1)),r.push(n.getX(u+2))):(r.push(n.getX(u+2)),r.push(n.getX(u+1)),r.push(n.getX(u)));r.length/3!==a&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const c=o.clone();return c.setIndex(r),c.clearGroups(),c}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}function zw(o){const e=new Map,n=new Map,a=o.clone();return ay(o,a,function(r,c){e.set(c,r),n.set(r,c)}),a.traverse(function(r){if(!r.isSkinnedMesh)return;const c=r,u=e.get(r),h=u.skeleton.bones;c.skeleton=u.skeleton.clone(),c.bindMatrix.copy(u.bindMatrix),c.skeleton.bones=h.map(function(p){return n.get(p)}),c.bind(c.skeleton,c.bindMatrix)}),a}function ay(o,e,n){n(o,e);for(let a=0;a<o.children.length;a++)ay(o.children[a],e.children[a],n)}class Hw extends xo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(n){return new Ww(n)}),this.register(function(n){return new qw(n)}),this.register(function(n){return new tC(n)}),this.register(function(n){return new nC(n)}),this.register(function(n){return new iC(n)}),this.register(function(n){return new jw(n)}),this.register(function(n){return new Kw(n)}),this.register(function(n){return new Zw(n)}),this.register(function(n){return new Qw(n)}),this.register(function(n){return new Xw(n)}),this.register(function(n){return new Jw(n)}),this.register(function(n){return new Yw(n)}),this.register(function(n){return new eC(n)}),this.register(function(n){return new $w(n)}),this.register(function(n){return new Vw(n)}),this.register(function(n){return new ox(n,Et.EXT_MESHOPT_COMPRESSION)}),this.register(function(n){return new ox(n,Et.KHR_MESHOPT_COMPRESSION)}),this.register(function(n){return new aC(n)})}load(e,n,a,r){const c=this;let u;if(this.resourcePath!=="")u=this.resourcePath;else if(this.path!==""){const d=Al.extractUrlBase(e);u=Al.resolveURL(d,this.path)}else u=Al.extractUrlBase(e);this.manager.itemStart(e);const h=function(d){r?r(d):console.error(d),c.manager.itemError(e),c.manager.itemEnd(e)},p=new Kx(this.manager);p.setPath(this.path),p.setResponseType("arraybuffer"),p.setRequestHeader(this.requestHeader),p.setWithCredentials(this.withCredentials),p.load(e,function(d){try{c.parse(d,u,function(g){n(g),c.manager.itemEnd(e)},h)}catch(g){h(g)}},a,h)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,n,a,r){let c;const u={},h={},p=new TextDecoder;if(typeof e=="string")c=JSON.parse(e);else if(e instanceof ArrayBuffer)if(p.decode(new Uint8Array(e,0,4))===sy){try{u[Et.KHR_BINARY_GLTF]=new sC(e)}catch(v){r&&r(v);return}c=JSON.parse(u[Et.KHR_BINARY_GLTF].content)}else c=JSON.parse(p.decode(e));else c=e;if(c.asset===void 0||c.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const d=new vC(c,{path:n||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});d.fileLoader.setRequestHeader(this.requestHeader);for(let g=0;g<this.pluginCallbacks.length;g++){const v=this.pluginCallbacks[g](d);v.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),h[v.name]=v,u[v.name]=!0}if(c.extensionsUsed)for(let g=0;g<c.extensionsUsed.length;++g){const v=c.extensionsUsed[g],_=c.extensionsRequired||[];switch(v){case Et.KHR_MATERIALS_UNLIT:u[v]=new kw;break;case Et.KHR_DRACO_MESH_COMPRESSION:u[v]=new rC(c,this.dracoLoader);break;case Et.KHR_TEXTURE_TRANSFORM:u[v]=new oC;break;case Et.KHR_MESH_QUANTIZATION:u[v]=new lC;break;default:_.indexOf(v)>=0&&h[v]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+v+'".')}}d.setExtensions(u),d.setPlugins(h),d.parse(a,r)}parseAsync(e,n){const a=this;return new Promise(function(r,c){a.parse(e,n,r,c)})}}function Gw(){let o={};return{get:function(e){return o[e]},add:function(e,n){o[e]=n},remove:function(e){delete o[e]},removeAll:function(){o={}}}}function fn(o,e,n){const a=o.json.materials[e];return a.extensions&&a.extensions[n]?a.extensions[n]:null}const Et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Vw{constructor(e){this.parser=e,this.name=Et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,n=this.parser.json.nodes||[];for(let a=0,r=n.length;a<r;a++){const c=n[a];c.extensions&&c.extensions[this.name]&&c.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,c.extensions[this.name].light)}}_loadLight(e){const n=this.parser,a="light:"+e;let r=n.cache.get(a);if(r)return r;const c=n.json,p=((c.extensions&&c.extensions[this.name]||{}).lights||[])[e];let d;const g=new ht(16777215);p.color!==void 0&&g.setRGB(p.color[0],p.color[1],p.color[2],jn);const v=p.range!==void 0?p.range:0;switch(p.type){case"directional":d=new Qx(g),d.target.position.set(0,0,-1),d.add(d.target);break;case"point":d=new DE(g),d.distance=v;break;case"spot":d=new wE(g),d.distance=v,p.spot=p.spot||{},p.spot.innerConeAngle=p.spot.innerConeAngle!==void 0?p.spot.innerConeAngle:0,p.spot.outerConeAngle=p.spot.outerConeAngle!==void 0?p.spot.outerConeAngle:Math.PI/4,d.angle=p.spot.outerConeAngle,d.penumbra=1-p.spot.innerConeAngle/p.spot.outerConeAngle,d.target.position.set(0,0,-1),d.add(d.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+p.type)}return d.position.set(0,0,0),ia(d,p),p.intensity!==void 0&&(d.intensity=p.intensity),d.name=n.createUniqueName(p.name||"light_"+e),r=Promise.resolve(d),n.cache.add(a,r),r}getDependency(e,n){if(e==="light")return this._loadLight(n)}createNodeAttachment(e){const n=this,a=this.parser,c=a.json.nodes[e],h=(c.extensions&&c.extensions[this.name]||{}).light;return h===void 0?null:this._loadLight(h).then(function(p){return a._getNodeRef(n.cache,h,p)})}}class kw{constructor(){this.name=Et.KHR_MATERIALS_UNLIT}getMaterialType(){return ni}extendParams(e,n,a){const r=[];e.color=new ht(1,1,1),e.opacity=1;const c=n.pbrMetallicRoughness;if(c){if(Array.isArray(c.baseColorFactor)){const u=c.baseColorFactor;e.color.setRGB(u[0],u[1],u[2],jn),e.opacity=u[3]}c.baseColorTexture!==void 0&&r.push(a.assignTexture(e,"map",c.baseColorTexture,un))}return Promise.all(r)}}class Xw{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,n){const a=fn(this.parser,e,this.name);return a===null||a.emissiveStrength!==void 0&&(n.emissiveIntensity=a.emissiveStrength),Promise.resolve()}}class Ww{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return fn(this.parser,e,this.name)!==null?ma:null}extendMaterialParams(e,n){const a=fn(this.parser,e,this.name);if(a===null)return Promise.resolve();const r=[];if(a.clearcoatFactor!==void 0&&(n.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(n,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(n.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(n,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(n,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const c=a.clearcoatNormalTexture.scale;n.clearcoatNormalScale=new Nt(c,c)}return Promise.all(r)}}class qw{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return fn(this.parser,e,this.name)!==null?ma:null}extendMaterialParams(e,n){const a=fn(this.parser,e,this.name);return a===null||(n.dispersion=a.dispersion!==void 0?a.dispersion:0),Promise.resolve()}}class Yw{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return fn(this.parser,e,this.name)!==null?ma:null}extendMaterialParams(e,n){const a=fn(this.parser,e,this.name);if(a===null)return Promise.resolve();const r=[];return a.iridescenceFactor!==void 0&&(n.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(n,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(n.iridescenceIOR=a.iridescenceIor),n.iridescenceThicknessRange===void 0&&(n.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(n,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class jw{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SHEEN}getMaterialType(e){return fn(this.parser,e,this.name)!==null?ma:null}extendMaterialParams(e,n){const a=fn(this.parser,e,this.name);if(a===null)return Promise.resolve();const r=[];if(n.sheenColor=new ht(0,0,0),n.sheenRoughness=0,n.sheen=1,a.sheenColorFactor!==void 0){const c=a.sheenColorFactor;n.sheenColor.setRGB(c[0],c[1],c[2],jn)}return a.sheenRoughnessFactor!==void 0&&(n.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(n,"sheenColorMap",a.sheenColorTexture,un)),a.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(n,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class Kw{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return fn(this.parser,e,this.name)!==null?ma:null}extendMaterialParams(e,n){const a=fn(this.parser,e,this.name);if(a===null)return Promise.resolve();const r=[];return a.transmissionFactor!==void 0&&(n.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(n,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class Zw{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_VOLUME}getMaterialType(e){return fn(this.parser,e,this.name)!==null?ma:null}extendMaterialParams(e,n){const a=fn(this.parser,e,this.name);if(a===null)return Promise.resolve();const r=[];n.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(n,"thicknessMap",a.thicknessTexture)),n.attenuationDistance=a.attenuationDistance||1/0;const c=a.attenuationColor||[1,1,1];return n.attenuationColor=new ht().setRGB(c[0],c[1],c[2],jn),Promise.all(r)}}class Qw{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IOR}getMaterialType(e){return fn(this.parser,e,this.name)!==null?ma:null}extendMaterialParams(e,n){const a=fn(this.parser,e,this.name);return a===null||(n.ior=a.ior!==void 0?a.ior:1.5),Promise.resolve()}}class Jw{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return fn(this.parser,e,this.name)!==null?ma:null}extendMaterialParams(e,n){const a=fn(this.parser,e,this.name);if(a===null)return Promise.resolve();const r=[];n.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(this.parser.assignTexture(n,"specularIntensityMap",a.specularTexture));const c=a.specularColorFactor||[1,1,1];return n.specularColor=new ht().setRGB(c[0],c[1],c[2],jn),a.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(n,"specularColorMap",a.specularColorTexture,un)),Promise.all(r)}}class $w{constructor(e){this.parser=e,this.name=Et.EXT_MATERIALS_BUMP}getMaterialType(e){return fn(this.parser,e,this.name)!==null?ma:null}extendMaterialParams(e,n){const a=fn(this.parser,e,this.name);if(a===null)return Promise.resolve();const r=[];return n.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(this.parser.assignTexture(n,"bumpMap",a.bumpTexture)),Promise.all(r)}}class eC{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return fn(this.parser,e,this.name)!==null?ma:null}extendMaterialParams(e,n){const a=fn(this.parser,e,this.name);if(a===null)return Promise.resolve();const r=[];return a.anisotropyStrength!==void 0&&(n.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(n.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(n,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class tC{constructor(e){this.parser=e,this.name=Et.KHR_TEXTURE_BASISU}loadTexture(e){const n=this.parser,a=n.json,r=a.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const c=r.extensions[this.name],u=n.options.ktx2Loader;if(!u){if(a.extensionsRequired&&a.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return n.loadTextureImage(e,c.source,u)}}class nC{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_WEBP}loadTexture(e){const n=this.name,a=this.parser,r=a.json,c=r.textures[e];if(!c.extensions||!c.extensions[n])return null;const u=c.extensions[n],h=r.images[u.source];let p=a.textureLoader;if(h.uri){const d=a.options.manager.getHandler(h.uri);d!==null&&(p=d)}return a.loadTextureImage(e,u.source,p)}}class iC{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_AVIF}loadTexture(e){const n=this.name,a=this.parser,r=a.json,c=r.textures[e];if(!c.extensions||!c.extensions[n])return null;const u=c.extensions[n],h=r.images[u.source];let p=a.textureLoader;if(h.uri){const d=a.options.manager.getHandler(h.uri);d!==null&&(p=d)}return a.loadTextureImage(e,u.source,p)}}class ox{constructor(e,n){this.name=n,this.parser=e}loadBufferView(e){const n=this.parser.json,a=n.bufferViews[e];if(a.extensions&&a.extensions[this.name]){const r=a.extensions[this.name],c=this.parser.getDependency("buffer",r.buffer),u=this.parser.options.meshoptDecoder;if(!u||!u.supported){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return c.then(function(h){const p=r.byteOffset||0,d=r.byteLength||0,g=r.count,v=r.byteStride,_=new Uint8Array(h,p,d);return u.decodeGltfBufferAsync?u.decodeGltfBufferAsync(g,v,_,r.mode,r.filter).then(function(x){return x.buffer}):u.ready.then(function(){const x=new ArrayBuffer(g*v);return u.decodeGltfBuffer(new Uint8Array(x),g,v,_,r.mode,r.filter),x})})}else return null}}class aC{constructor(e){this.name=Et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const n=this.parser.json,a=n.nodes[e];if(!a.extensions||!a.extensions[this.name]||a.mesh===void 0)return null;const r=n.meshes[a.mesh];for(const d of r.primitives)if(d.mode!==wi.TRIANGLES&&d.mode!==wi.TRIANGLE_STRIP&&d.mode!==wi.TRIANGLE_FAN&&d.mode!==void 0)return null;const u=a.extensions[this.name].attributes,h=[],p={};for(const d in u)h.push(this.parser.getDependency("accessor",u[d]).then(g=>(p[d]=g,p[d])));return h.length<1?null:(h.push(this.parser.createNodeMesh(e)),Promise.all(h).then(d=>{const g=d.pop(),v=g.isGroup?g.children:[g],_=d[0].count,x=[];for(const b of v){const T=new yt,S=new Q,y=new Ka,R=new Q(1,1,1),L=new Jb(b.geometry,b.material,_);for(let C=0;C<_;C++)p.TRANSLATION&&S.fromBufferAttribute(p.TRANSLATION,C),p.ROTATION&&y.fromBufferAttribute(p.ROTATION,C),p.SCALE&&R.fromBufferAttribute(p.SCALE,C),L.setMatrixAt(C,T.compose(S,y,R));for(const C in p)if(C==="_COLOR_0"){const O=p[C];L.instanceColor=new Tp(O.array,O.itemSize,O.normalized)}else C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"&&b.geometry.setAttribute(C,p[C]);sn.prototype.copy.call(L,b),this.parser.assignFinalMaterial(L),x.push(L)}return g.isGroup?(g.clear(),g.add(...x),g):x[0]}))}}const sy="glTF",yl=12,lx={JSON:1313821514,BIN:5130562};class sC{constructor(e){this.name=Et.KHR_BINARY_GLTF,this.content=null,this.body=null;const n=new DataView(e,0,yl),a=new TextDecoder;if(this.header={magic:a.decode(new Uint8Array(e.slice(0,4))),version:n.getUint32(4,!0),length:n.getUint32(8,!0)},this.header.magic!==sy)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-yl,c=new DataView(e,yl);let u=0;for(;u<r;){const h=c.getUint32(u,!0);u+=4;const p=c.getUint32(u,!0);if(u+=4,p===lx.JSON){const d=new Uint8Array(e,yl+u,h);this.content=a.decode(d)}else if(p===lx.BIN){const d=yl+u;this.body=e.slice(d,d+h)}u+=h}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class rC{constructor(e,n){if(!n)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=n,this.dracoLoader.preload()}decodePrimitive(e,n){const a=this.json,r=this.dracoLoader,c=e.extensions[this.name].bufferView,u=e.extensions[this.name].attributes,h={},p={},d={};for(const g in u){const v=Cp[g]||g.toLowerCase();h[v]=u[g]}for(const g in e.attributes){const v=Cp[g]||g.toLowerCase();if(u[g]!==void 0){const _=a.accessors[e.attributes[g]],x=so[_.componentType];d[v]=x.name,p[v]=_.normalized===!0}}return n.getDependency("bufferView",c).then(function(g){return new Promise(function(v,_){r.decodeDracoFile(g,function(x){for(const b in x.attributes){const T=x.attributes[b],S=p[b];S!==void 0&&(T.normalized=S)}v(x)},h,d,jn,_)})})}}class oC{constructor(){this.name=Et.KHR_TEXTURE_TRANSFORM}extendTexture(e,n){return(n.texCoord===void 0||n.texCoord===e.channel)&&n.offset===void 0&&n.rotation===void 0&&n.scale===void 0||(e=e.clone(),n.texCoord!==void 0&&(e.channel=n.texCoord),n.offset!==void 0&&e.offset.fromArray(n.offset),n.rotation!==void 0&&(e.rotation=n.rotation),n.scale!==void 0&&e.repeat.fromArray(n.scale),e.needsUpdate=!0),e}}class lC{constructor(){this.name=Et.KHR_MESH_QUANTIZATION}}class ry extends go{constructor(e,n,a,r){super(e,n,a,r)}copySampleValue_(e){const n=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=e*r*3+r;for(let u=0;u!==r;u++)n[u]=a[c+u];return n}interpolate_(e,n,a,r){const c=this.resultBuffer,u=this.sampleValues,h=this.valueSize,p=h*2,d=h*3,g=r-n,v=(a-n)/g,_=v*v,x=_*v,b=e*d,T=b-d,S=-2*x+3*_,y=x-_,R=1-S,L=y-_+v;for(let C=0;C!==h;C++){const O=u[T+C+h],U=u[T+C+p]*g,P=u[b+C+h],A=u[b+C]*g;c[C]=R*O+L*U+S*P+y*A}return c}}const cC=new Ka;class uC extends ry{interpolate_(e,n,a,r){const c=super.interpolate_(e,n,a,r);return cC.fromArray(c).normalize().toArray(c),c}}const wi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},so={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cx={9728:bn,9729:En,9984:Ax,9985:Su,9986:Ml,9987:Va},ux={33071:sa,33648:wu,10497:Ci},Ud={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fC={CUBICSPLINE:void 0,LINEAR:Dl,STEP:Cl},Od={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function hC(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new Ga({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qa})),o.DefaultMaterial}function nr(o,e,n){for(const a in n.extensions)o[a]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[a]=n.extensions[a])}function ia(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function dC(o,e,n){let a=!1,r=!1,c=!1;for(let d=0,g=e.length;d<g;d++){const v=e[d];if(v.POSITION!==void 0&&(a=!0),v.NORMAL!==void 0&&(r=!0),v.COLOR_0!==void 0&&(c=!0),a&&r&&c)break}if(!a&&!r&&!c)return Promise.resolve(o);const u=[],h=[],p=[];for(let d=0,g=e.length;d<g;d++){const v=e[d];if(a){const _=v.POSITION!==void 0?n.getDependency("accessor",v.POSITION):o.attributes.position;u.push(_)}if(r){const _=v.NORMAL!==void 0?n.getDependency("accessor",v.NORMAL):o.attributes.normal;h.push(_)}if(c){const _=v.COLOR_0!==void 0?n.getDependency("accessor",v.COLOR_0):o.attributes.color;p.push(_)}}return Promise.all([Promise.all(u),Promise.all(h),Promise.all(p)]).then(function(d){const g=d[0],v=d[1],_=d[2];return a&&(o.morphAttributes.position=g),r&&(o.morphAttributes.normal=v),c&&(o.morphAttributes.color=_),o.morphTargetsRelative=!0,o})}function pC(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let n=0,a=e.weights.length;n<a;n++)o.morphTargetInfluences[n]=e.weights[n];if(e.extras&&Array.isArray(e.extras.targetNames)){const n=e.extras.targetNames;if(o.morphTargetInfluences.length===n.length){o.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++)o.morphTargetDictionary[n[a]]=a}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mC(o){let e;const n=o.extensions&&o.extensions[Et.KHR_DRACO_MESH_COMPRESSION];if(n?e="draco:"+n.bufferView+":"+n.indices+":"+Pd(n.attributes):e=o.indices+":"+Pd(o.attributes)+":"+o.mode,o.targets!==void 0)for(let a=0,r=o.targets.length;a<r;a++)e+=":"+Pd(o.targets[a]);return e}function Pd(o){let e="";const n=Object.keys(o).sort();for(let a=0,r=n.length;a<r;a++)e+=n[a]+":"+o[n[a]]+";";return e}function Dp(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gC(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const _C=new yt;class vC{constructor(e={},n={}){this.json=e,this.extensions={},this.plugins={},this.options=n,this.cache=new Gw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let a=!1,r=-1,c=!1,u=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const h=navigator.userAgent;a=/^((?!chrome|android).)*safari/i.test(h)===!0;const p=h.match(/Version\/(\d+)/);r=a&&p?parseInt(p[1],10):-1,c=h.indexOf("Firefox")>-1,u=c?h.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||a&&r<17||c&&u<98?this.textureLoader=new Au(this.options.manager):this.textureLoader=new UE(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Kx(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,n){const a=this,r=this.json,c=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(u){return u._markDefs&&u._markDefs()}),Promise.all(this._invokeAll(function(u){return u.beforeRoot&&u.beforeRoot()})).then(function(){return Promise.all([a.getDependencies("scene"),a.getDependencies("animation"),a.getDependencies("camera")])}).then(function(u){const h={scene:u[0][r.scene||0],scenes:u[0],animations:u[1],cameras:u[2],asset:r.asset,parser:a,userData:{}};return nr(c,h,r),ia(h,r),Promise.all(a._invokeAll(function(p){return p.afterRoot&&p.afterRoot(h)})).then(function(){for(const p of h.scenes)p.updateMatrixWorld();e(h)})}).catch(n)}_markDefs(){const e=this.json.nodes||[],n=this.json.skins||[],a=this.json.meshes||[];for(let r=0,c=n.length;r<c;r++){const u=n[r].joints;for(let h=0,p=u.length;h<p;h++)e[u[h]].isBone=!0}for(let r=0,c=e.length;r<c;r++){const u=e[r];u.mesh!==void 0&&(this._addNodeRef(this.meshCache,u.mesh),u.skin!==void 0&&(a[u.mesh].isSkinnedMesh=!0)),u.camera!==void 0&&this._addNodeRef(this.cameraCache,u.camera)}}_addNodeRef(e,n){n!==void 0&&(e.refs[n]===void 0&&(e.refs[n]=e.uses[n]=0),e.refs[n]++)}_getNodeRef(e,n,a){if(e.refs[n]<=1)return a;const r=a.clone(),c=(u,h)=>{const p=this.associations.get(u);p!=null&&this.associations.set(h,p);for(const[d,g]of u.children.entries())c(g,h.children[d])};return c(a,r),r.name+="_instance_"+e.uses[n]++,r}_invokeOne(e){const n=Object.values(this.plugins);n.push(this);for(let a=0;a<n.length;a++){const r=e(n[a]);if(r)return r}return null}_invokeAll(e){const n=Object.values(this.plugins);n.unshift(this);const a=[];for(let r=0;r<n.length;r++){const c=e(n[r]);c&&a.push(c)}return a}getDependency(e,n){const a=e+":"+n;let r=this.cache.get(a);if(!r){switch(e){case"scene":r=this.loadScene(n);break;case"node":r=this._invokeOne(function(c){return c.loadNode&&c.loadNode(n)});break;case"mesh":r=this._invokeOne(function(c){return c.loadMesh&&c.loadMesh(n)});break;case"accessor":r=this.loadAccessor(n);break;case"bufferView":r=this._invokeOne(function(c){return c.loadBufferView&&c.loadBufferView(n)});break;case"buffer":r=this.loadBuffer(n);break;case"material":r=this._invokeOne(function(c){return c.loadMaterial&&c.loadMaterial(n)});break;case"texture":r=this._invokeOne(function(c){return c.loadTexture&&c.loadTexture(n)});break;case"skin":r=this.loadSkin(n);break;case"animation":r=this._invokeOne(function(c){return c.loadAnimation&&c.loadAnimation(n)});break;case"camera":r=this.loadCamera(n);break;default:if(r=this._invokeOne(function(c){return c!=this&&c.getDependency&&c.getDependency(e,n)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(a,r)}return r}getDependencies(e){let n=this.cache.get(e);if(!n){const a=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];n=Promise.all(r.map(function(c,u){return a.getDependency(e,u)})),this.cache.add(e,n)}return n}loadBuffer(e){const n=this.json.buffers[e],a=this.fileLoader;if(n.type&&n.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+n.type+" buffer type is not supported.");if(n.uri===void 0&&e===0)return Promise.resolve(this.extensions[Et.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(c,u){a.load(Al.resolveURL(n.uri,r.path),c,void 0,function(){u(new Error('THREE.GLTFLoader: Failed to load buffer "'+n.uri+'".'))})})}loadBufferView(e){const n=this.json.bufferViews[e];return this.getDependency("buffer",n.buffer).then(function(a){const r=n.byteLength||0,c=n.byteOffset||0;return a.slice(c,c+r)})}loadAccessor(e){const n=this,a=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const u=Ud[r.type],h=so[r.componentType],p=r.normalized===!0,d=new h(r.count*u);return Promise.resolve(new Yn(d,u,p))}const c=[];return r.bufferView!==void 0?c.push(this.getDependency("bufferView",r.bufferView)):c.push(null),r.sparse!==void 0&&(c.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),c.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(c).then(function(u){const h=u[0],p=Ud[r.type],d=so[r.componentType],g=d.BYTES_PER_ELEMENT,v=g*p,_=r.byteOffset||0,x=r.bufferView!==void 0?a.bufferViews[r.bufferView].byteStride:void 0,b=r.normalized===!0;let T,S;if(x&&x!==v){const y=Math.floor(_/x),R="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+y+":"+r.count;let L=n.cache.get(R);L||(T=new d(h,y*x,r.count*x/g),L=new Wb(T,x/g),n.cache.add(R,L)),S=new Wp(L,p,_%x/g,b)}else h===null?T=new d(r.count*p):T=new d(h,_,r.count*p),S=new Yn(T,p,b);if(r.sparse!==void 0){const y=Ud.SCALAR,R=so[r.sparse.indices.componentType],L=r.sparse.indices.byteOffset||0,C=r.sparse.values.byteOffset||0,O=new R(u[1],L,r.sparse.count*y),U=new d(u[2],C,r.sparse.count*p);h!==null&&(S=new Yn(S.array.slice(),S.itemSize,S.normalized)),S.normalized=!1;for(let P=0,A=O.length;P<A;P++){const N=O[P];if(S.setX(N,U[P*p]),p>=2&&S.setY(N,U[P*p+1]),p>=3&&S.setZ(N,U[P*p+2]),p>=4&&S.setW(N,U[P*p+3]),p>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}S.normalized=b}return S})}loadTexture(e){const n=this.json,a=this.options,c=n.textures[e].source,u=n.images[c];let h=this.textureLoader;if(u.uri){const p=a.manager.getHandler(u.uri);p!==null&&(h=p)}return this.loadTextureImage(e,c,h)}loadTextureImage(e,n,a){const r=this,c=this.json,u=c.textures[e],h=c.images[n],p=(h.uri||h.bufferView)+":"+u.sampler;if(this.textureCache[p])return this.textureCache[p];const d=this.loadImageSource(n,a).then(function(g){g.flipY=!1,g.name=u.name||h.name||"",g.name===""&&typeof h.uri=="string"&&h.uri.startsWith("data:image/")===!1&&(g.name=h.uri);const _=(c.samplers||{})[u.sampler]||{};return g.magFilter=cx[_.magFilter]||En,g.minFilter=cx[_.minFilter]||Va,g.wrapS=ux[_.wrapS]||Ci,g.wrapT=ux[_.wrapT]||Ci,g.generateMipmaps=!g.isCompressedTexture&&g.minFilter!==bn&&g.minFilter!==En,r.associations.set(g,{textures:e}),g}).catch(function(){return null});return this.textureCache[p]=d,d}loadImageSource(e,n){const a=this,r=this.json,c=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(v=>v.clone());const u=r.images[e],h=self.URL||self.webkitURL;let p=u.uri||"",d=!1;if(u.bufferView!==void 0)p=a.getDependency("bufferView",u.bufferView).then(function(v){d=!0;const _=new Blob([v],{type:u.mimeType});return p=h.createObjectURL(_),p});else if(u.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const g=Promise.resolve(p).then(function(v){return new Promise(function(_,x){let b=_;n.isImageBitmapLoader===!0&&(b=function(T){const S=new Tn(T);S.needsUpdate=!0,_(S)}),n.load(Al.resolveURL(v,c.path),b,void 0,x)})}).then(function(v){return d===!0&&h.revokeObjectURL(p),ia(v,u),v.userData.mimeType=u.mimeType||gC(u.uri),v}).catch(function(v){throw console.error("THREE.GLTFLoader: Couldn't load texture",p),v});return this.sourceCache[e]=g,g}assignTexture(e,n,a,r){const c=this;return this.getDependency("texture",a.index).then(function(u){if(!u)return null;if(a.texCoord!==void 0&&a.texCoord>0&&(u=u.clone(),u.channel=a.texCoord),c.extensions[Et.KHR_TEXTURE_TRANSFORM]){const h=a.extensions!==void 0?a.extensions[Et.KHR_TEXTURE_TRANSFORM]:void 0;if(h){const p=c.associations.get(u);u=c.extensions[Et.KHR_TEXTURE_TRANSFORM].extendTexture(u,h),c.associations.set(u,p)}}return r!==void 0&&(u.colorSpace=r),e[n]=u,u})}assignFinalMaterial(e){const n=e.geometry;let a=e.material;const r=n.attributes.tangent===void 0,c=n.attributes.color!==void 0,u=n.attributes.normal===void 0;if(e.isPoints){const h="PointsMaterial:"+a.uuid;let p=this.cache.get(h);p||(p=new kx,ca.prototype.copy.call(p,a),p.color.copy(a.color),p.map=a.map,p.sizeAttenuation=!1,this.cache.add(h,p)),a=p}else if(e.isLine){const h="LineBasicMaterial:"+a.uuid;let p=this.cache.get(h);p||(p=new Vx,ca.prototype.copy.call(p,a),p.color.copy(a.color),p.map=a.map,this.cache.add(h,p)),a=p}if(r||c||u){let h="ClonedMaterial:"+a.uuid+":";r&&(h+="derivative-tangents:"),c&&(h+="vertex-colors:"),u&&(h+="flat-shading:");let p=this.cache.get(h);p||(p=a.clone(),c&&(p.vertexColors=!0),u&&(p.flatShading=!0),r&&(p.normalScale&&(p.normalScale.y*=-1),p.clearcoatNormalScale&&(p.clearcoatNormalScale.y*=-1)),this.cache.add(h,p),this.associations.set(p,this.associations.get(a))),a=p}e.material=a}getMaterialType(){return Ga}loadMaterial(e){const n=this,a=this.json,r=this.extensions,c=a.materials[e];let u;const h={},p=c.extensions||{},d=[];if(p[Et.KHR_MATERIALS_UNLIT]){const v=r[Et.KHR_MATERIALS_UNLIT];u=v.getMaterialType(),d.push(v.extendParams(h,c,n))}else{const v=c.pbrMetallicRoughness||{};if(h.color=new ht(1,1,1),h.opacity=1,Array.isArray(v.baseColorFactor)){const _=v.baseColorFactor;h.color.setRGB(_[0],_[1],_[2],jn),h.opacity=_[3]}v.baseColorTexture!==void 0&&d.push(n.assignTexture(h,"map",v.baseColorTexture,un)),h.metalness=v.metallicFactor!==void 0?v.metallicFactor:1,h.roughness=v.roughnessFactor!==void 0?v.roughnessFactor:1,v.metallicRoughnessTexture!==void 0&&(d.push(n.assignTexture(h,"metalnessMap",v.metallicRoughnessTexture)),d.push(n.assignTexture(h,"roughnessMap",v.metallicRoughnessTexture))),u=this._invokeOne(function(_){return _.getMaterialType&&_.getMaterialType(e)}),d.push(Promise.all(this._invokeAll(function(_){return _.extendMaterialParams&&_.extendMaterialParams(e,h)})))}c.doubleSided===!0&&(h.side=Di);const g=c.alphaMode||Od.OPAQUE;if(g===Od.BLEND?(h.transparent=!0,h.depthWrite=!1):(h.transparent=!1,g===Od.MASK&&(h.alphaTest=c.alphaCutoff!==void 0?c.alphaCutoff:.5)),c.normalTexture!==void 0&&u!==ni&&(d.push(n.assignTexture(h,"normalMap",c.normalTexture)),h.normalScale=new Nt(1,1),c.normalTexture.scale!==void 0)){const v=c.normalTexture.scale;h.normalScale.set(v,v)}if(c.occlusionTexture!==void 0&&u!==ni&&(d.push(n.assignTexture(h,"aoMap",c.occlusionTexture)),c.occlusionTexture.strength!==void 0&&(h.aoMapIntensity=c.occlusionTexture.strength)),c.emissiveFactor!==void 0&&u!==ni){const v=c.emissiveFactor;h.emissive=new ht().setRGB(v[0],v[1],v[2],jn)}return c.emissiveTexture!==void 0&&u!==ni&&d.push(n.assignTexture(h,"emissiveMap",c.emissiveTexture,un)),Promise.all(d).then(function(){const v=new u(h);return c.name&&(v.name=c.name),ia(v,c),n.associations.set(v,{materials:e}),c.extensions&&nr(r,v,c),v})}createUniqueName(e){const n=Wt.sanitizeNodeName(e||"");return n in this.nodeNamesUsed?n+"_"+ ++this.nodeNamesUsed[n]:(this.nodeNamesUsed[n]=0,n)}loadGeometries(e){const n=this,a=this.extensions,r=this.primitiveCache;function c(h){return a[Et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(h,n).then(function(p){return fx(p,h,n)})}const u=[];for(let h=0,p=e.length;h<p;h++){const d=e[h],g=mC(d),v=r[g];if(v)u.push(v.promise);else{let _;d.extensions&&d.extensions[Et.KHR_DRACO_MESH_COMPRESSION]?_=c(d):_=fx(new vi,d,n),r[g]={primitive:d,promise:_},u.push(_)}}return Promise.all(u)}loadMesh(e){const n=this,a=this.json,r=this.extensions,c=a.meshes[e],u=c.primitives,h=[];for(let p=0,d=u.length;p<d;p++){const g=u[p].material===void 0?hC(this.cache):this.getDependency("material",u[p].material);h.push(g)}return h.push(n.loadGeometries(u)),Promise.all(h).then(function(p){const d=p.slice(0,p.length-1),g=p[p.length-1],v=[];for(let x=0,b=g.length;x<b;x++){const T=g[x],S=u[x];let y;const R=d[x];if(S.mode===wi.TRIANGLES||S.mode===wi.TRIANGLE_STRIP||S.mode===wi.TRIANGLE_FAN||S.mode===void 0)y=c.isSkinnedMesh===!0?new Kb(T,R):new kt(T,R),y.isSkinnedMesh===!0&&y.normalizeSkinWeights(),S.mode===wi.TRIANGLE_STRIP?y.geometry=rx(y.geometry,Ux):S.mode===wi.TRIANGLE_FAN&&(y.geometry=rx(y.geometry,bp));else if(S.mode===wi.LINES)y=new nE(T,R);else if(S.mode===wi.LINE_STRIP)y=new Kp(T,R);else if(S.mode===wi.LINE_LOOP)y=new iE(T,R);else if(S.mode===wi.POINTS)y=new aE(T,R);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+S.mode);Object.keys(y.geometry.morphAttributes).length>0&&pC(y,c),y.name=n.createUniqueName(c.name||"mesh_"+e),ia(y,c),S.extensions&&nr(r,y,S),n.assignFinalMaterial(y),v.push(y)}for(let x=0,b=v.length;x<b;x++)n.associations.set(v[x],{meshes:e,primitives:x});if(v.length===1)return c.extensions&&nr(r,v[0],c),v[0];const _=new qi;c.extensions&&nr(r,_,c),n.associations.set(_,{meshes:e});for(let x=0,b=v.length;x<b;x++)_.add(v[x]);return _})}loadCamera(e){let n;const a=this.json.cameras[e],r=a[a.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return a.type==="perspective"?n=new qn(Rb.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):a.type==="orthographic"&&(n=new Bu(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),a.name&&(n.name=this.createUniqueName(a.name)),ia(n,a),Promise.resolve(n)}loadSkin(e){const n=this.json.skins[e],a=[];for(let r=0,c=n.joints.length;r<c;r++)a.push(this._loadNodeShallow(n.joints[r]));return n.inverseBindMatrices!==void 0?a.push(this.getDependency("accessor",n.inverseBindMatrices)):a.push(null),Promise.all(a).then(function(r){const c=r.pop(),u=r,h=[],p=[];for(let d=0,g=u.length;d<g;d++){const v=u[d];if(v){h.push(v);const _=new yt;c!==null&&_.fromArray(c.array,d*16),p.push(_)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',n.joints[d])}return new Yp(h,p)})}loadAnimation(e){const n=this.json,a=this,r=n.animations[e],c=r.name?r.name:"animation_"+e,u=[],h=[],p=[],d=[],g=[];for(let v=0,_=r.channels.length;v<_;v++){const x=r.channels[v],b=r.samplers[x.sampler],T=x.target,S=T.node,y=r.parameters!==void 0?r.parameters[b.input]:b.input,R=r.parameters!==void 0?r.parameters[b.output]:b.output;T.node!==void 0&&(u.push(this.getDependency("node",S)),h.push(this.getDependency("accessor",y)),p.push(this.getDependency("accessor",R)),d.push(b),g.push(T))}return Promise.all([Promise.all(u),Promise.all(h),Promise.all(p),Promise.all(d),Promise.all(g)]).then(function(v){const _=v[0],x=v[1],b=v[2],T=v[3],S=v[4],y=[];for(let L=0,C=_.length;L<C;L++){const O=_[L],U=x[L],P=b[L],A=T[L],N=S[L];if(O===void 0)continue;O.updateMatrix&&O.updateMatrix();const $=a._createAnimationTracks(O,U,P,A,N);if($)for(let H=0;H<$.length;H++)y.push($[H])}const R=new yE(c,void 0,y);return ia(R,r),R})}createNodeMesh(e){const n=this.json,a=this,r=n.nodes[e];return r.mesh===void 0?null:a.getDependency("mesh",r.mesh).then(function(c){const u=a._getNodeRef(a.meshCache,r.mesh,c);return r.weights!==void 0&&u.traverse(function(h){if(h.isMesh)for(let p=0,d=r.weights.length;p<d;p++)h.morphTargetInfluences[p]=r.weights[p]}),u})}loadNode(e){const n=this.json,a=this,r=n.nodes[e],c=a._loadNodeShallow(e),u=[],h=r.children||[];for(let d=0,g=h.length;d<g;d++)u.push(a.getDependency("node",h[d]));const p=r.skin===void 0?Promise.resolve(null):a.getDependency("skin",r.skin);return Promise.all([c,Promise.all(u),p]).then(function(d){const g=d[0],v=d[1],_=d[2];_!==null&&g.traverse(function(x){x.isSkinnedMesh&&x.bind(_,_C)});for(let x=0,b=v.length;x<b;x++)g.add(v[x]);if(g.userData.pivot!==void 0&&v.length>0){const x=g.userData.pivot,b=v[0];g.pivot=new Q().fromArray(x),g.position.x-=x[0],g.position.y-=x[1],g.position.z-=x[2],b.position.set(0,0,0),delete g.userData.pivot}return g})}_loadNodeShallow(e){const n=this.json,a=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const c=n.nodes[e],u=c.name?r.createUniqueName(c.name):"",h=[],p=r._invokeOne(function(d){return d.createNodeMesh&&d.createNodeMesh(e)});return p&&h.push(p),c.camera!==void 0&&h.push(r.getDependency("camera",c.camera).then(function(d){return r._getNodeRef(r.cameraCache,c.camera,d)})),r._invokeAll(function(d){return d.createNodeAttachment&&d.createNodeAttachment(e)}).forEach(function(d){h.push(d)}),this.nodeCache[e]=Promise.all(h).then(function(d){let g;if(c.isBone===!0?g=new Gx:d.length>1?g=new qi:d.length===1?g=d[0]:g=new sn,g!==d[0])for(let v=0,_=d.length;v<_;v++)g.add(d[v]);if(c.name&&(g.userData.name=c.name,g.name=u),ia(g,c),c.extensions&&nr(a,g,c),c.matrix!==void 0){const v=new yt;v.fromArray(c.matrix),g.applyMatrix4(v)}else c.translation!==void 0&&g.position.fromArray(c.translation),c.rotation!==void 0&&g.quaternion.fromArray(c.rotation),c.scale!==void 0&&g.scale.fromArray(c.scale);if(!r.associations.has(g))r.associations.set(g,{});else if(c.mesh!==void 0&&r.meshCache.refs[c.mesh]>1){const v=r.associations.get(g);r.associations.set(g,{...v})}return r.associations.get(g).nodes=e,g}),this.nodeCache[e]}loadScene(e){const n=this.extensions,a=this.json.scenes[e],r=this,c=new qi;a.name&&(c.name=r.createUniqueName(a.name)),ia(c,a),a.extensions&&nr(n,c,a);const u=a.nodes||[],h=[];for(let p=0,d=u.length;p<d;p++)h.push(r.getDependency("node",u[p]));return Promise.all(h).then(function(p){for(let g=0,v=p.length;g<v;g++){const _=p[g];_.parent!==null?c.add(zw(_)):c.add(_)}const d=g=>{const v=new Map;for(const[_,x]of r.associations)(_ instanceof ca||_ instanceof Tn)&&v.set(_,x);return g.traverse(_=>{const x=r.associations.get(_);x!=null&&v.set(_,x)}),v};return r.associations=d(c),c})}_createAnimationTracks(e,n,a,r,c){const u=[],h=e.name?e.name:e.uuid,p=[];Cs[c.path]===Cs.weights?e.traverse(function(_){_.morphTargetInfluences&&p.push(_.name?_.name:_.uuid)}):p.push(h);let d;switch(Cs[c.path]){case Cs.weights:d=fo;break;case Cs.rotation:d=ho;break;case Cs.translation:case Cs.scale:d=po;break;default:switch(a.itemSize){case 1:d=fo;break;case 2:case 3:default:d=po;break}break}const g=r.interpolation!==void 0?fC[r.interpolation]:Dl,v=this._getArrayFromAccessor(a);for(let _=0,x=p.length;_<x;_++){const b=new d(p[_]+"."+Cs[c.path],n.array,v,g);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),u.push(b)}return u}_getArrayFromAccessor(e){let n=e.array;if(e.normalized){const a=Dp(n.constructor),r=new Float32Array(n.length);for(let c=0,u=n.length;c<u;c++)r[c]=n[c]*a;n=r}return n}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(a){const r=this instanceof ho?uC:ry;return new r(this.times,this.values,this.getValueSize()/3,a)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function xC(o,e,n){const a=e.attributes,r=new da;if(a.POSITION!==void 0){const h=n.json.accessors[a.POSITION],p=h.min,d=h.max;if(p!==void 0&&d!==void 0){if(r.set(new Q(p[0],p[1],p[2]),new Q(d[0],d[1],d[2])),h.normalized){const g=Dp(so[h.componentType]);r.min.multiplyScalar(g),r.max.multiplyScalar(g)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const c=e.targets;if(c!==void 0){const h=new Q,p=new Q;for(let d=0,g=c.length;d<g;d++){const v=c[d];if(v.POSITION!==void 0){const _=n.json.accessors[v.POSITION],x=_.min,b=_.max;if(x!==void 0&&b!==void 0){if(p.setX(Math.max(Math.abs(x[0]),Math.abs(b[0]))),p.setY(Math.max(Math.abs(x[1]),Math.abs(b[1]))),p.setZ(Math.max(Math.abs(x[2]),Math.abs(b[2]))),_.normalized){const T=Dp(so[_.componentType]);p.multiplyScalar(T)}h.max(p)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(h)}o.boundingBox=r;const u=new pa;r.getCenter(u.center),u.radius=r.min.distanceTo(r.max)/2,o.boundingSphere=u}function fx(o,e,n){const a=e.attributes,r=[];function c(u,h){return n.getDependency("accessor",u).then(function(p){o.setAttribute(h,p)})}for(const u in a){const h=Cp[u]||u.toLowerCase();h in o.attributes||r.push(c(a[u],h))}if(e.indices!==void 0&&!o.index){const u=n.getDependency("accessor",e.indices).then(function(h){o.setIndex(h)});r.push(u)}return Lt.workingColorSpace!==jn&&"COLOR_0"in a&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Lt.workingColorSpace}" not supported.`),ia(o,e),xC(o,e,n),Promise.all(r).then(function(){return e.targets!==void 0?dC(o,e.targets,n):o})}const yC="/games/tennis_h/assets/tennis_girl-1ulG41Ls.glb",SC="/games/tennis_h/assets/tennis_boy-oA6SjKs6.glb",MC=()=>{const o=Xe.useRef(null),{normalizedGaze:e,sendToGazeServer:n}=mx(),a=Xe.useRef(e);a.current=e;const[r,c]=Xe.useState(!1),[u,h]=Xe.useState({x:0,y:0}),[p,d]=Xe.useState(0),g=Xe.useRef({x:-9999,y:-9999}),v=Xe.useRef({x:0,y:0});v.current=u;const _=Xe.useRef({state:"OPPONENT_HIT",t:0,start:new Q,end:new Q}),x=Xe.useRef(null),b=Xe.useRef(0),T=()=>{if(_.current.state!=="WAITING"||x.current)return;b.current=0;const C=100/(2e3/50);x.current=setInterval(()=>{if(b.current+=C,b.current>=100){b.current=100,clearInterval(x.current),x.current=null,d(100);const O=v.current,U=a.current;U&&n({type:"game_calibration_sample",pred_x:U.x,pred_y:U.y,target_x:O.x/window.innerWidth,target_y:O.y/window.innerHeight});const P=_.current;P.start.copy(P.end),P.end.set((Math.random()-.5)*6,3,-20),P.t=0,P.state="TO_OPPONENT",c(!1),d(0)}else d(b.current)},50)},S=()=>{x.current&&(clearInterval(x.current),x.current=null),b.current=0,d(0)};Xe.useEffect(()=>{const C=O=>{g.current={x:O.clientX,y:O.clientY}};return window.addEventListener("mousemove",C),()=>window.removeEventListener("mousemove",C)},[]),Xe.useEffect(()=>{if(!r||_.current.state!=="WAITING"){S();return}const C=64,O=window.setInterval(()=>{const U=v.current,P=g.current.x-U.x,A=g.current.y-U.y,N=P*P+A*A<=C*C;let $=!1;const H=a.current;if(H){const{x:Z,y:j}=Np(H),re=Z-U.x,J=j-U.y;$=re*re+J*J<=C*C}N||$?T():S()},33);return()=>window.clearInterval(O)},[r,u.x,u.y]),Xe.useEffect(()=>{if(!o.current)return;const C=.008,O=18,U=39,P=13.5,A=21,N=.15,$=new Gb;$.background=null;const H=new qn(40,window.innerWidth/window.innerHeight,.1,1e3);H.position.set(0,15,45),H.lookAt(0,0,0);const Z=new Fw({antialias:!0,alpha:!0});Z.setSize(window.innerWidth,window.innerHeight),Z.shadowMap.enabled=!0,Z.shadowMap.type=gx,Z.setClearColor(0,0),Z.domElement.style.pointerEvents="none",o.current.appendChild(Z.domElement),$.add(new NE(16777215,3));const j=new Qx(16777215,2.5);j.position.set(10,20,10),j.castShadow=!0,j.shadow.mapSize.width=2048,j.shadow.mapSize.height=2048,j.shadow.camera.near=.5,j.shadow.camera.far=200,j.shadow.camera.left=-60,j.shadow.camera.right=60,j.shadow.camera.top=60,j.shadow.camera.bottom=-60,$.add(j);const re=new Au().load("/games/tennis_h/assets/textures/grass_1.jpg");re.wrapS=Ci,re.wrapT=Ci,re.repeat.set(10,10),re.colorSpace=un;const J=new kt(new gi(100,100),new Ga({map:re,color:16777110,roughness:1,metalness:0}));J.rotation.x=-Math.PI/2,J.position.y=-.05,J.receiveShadow=!0,J.renderOrder=0,$.add(J);const B=new Au,z=B.load("/games/tennis_h/assets/textures/crown_left.png"),ce=B.load("/games/tennis_h/assets/textures/crown_right.png");z.colorSpace=un,ce.colorSpace=un;const pe=(de,Me)=>{const we=new ni({map:de,transparent:!0,side:Di,depthWrite:!0,depthTest:!0}),xe=new kt(new gi(25,9),we);return xe.renderOrder=Me,xe},Ee=pe(z,1);Ee.position.set(-41,5,-20),$.add(Ee);const F=pe(ce,1);F.position.set(41,5,-20),$.add(F);const Y=new Ga({color:1257283,roughness:.8,metalness:.1}),he={w:50,h:2,d:1.5,x:0,y:3,z:-26},Re=new ki(he.w,he.h,he.d),De=new kt(Re,Y);De.position.set(he.x,he.y,he.z),De.castShadow=!1,De.receiveShadow=!0,De.renderOrder=10,$.add(De);const ie=new gi(8,1.2),ge=new ni({color:0,transparent:!0,opacity:.22,depthWrite:!1}),Te=new kt(ie,ge);Te.rotation.x=-Math.PI/2,Te.position.set(-26,.5,-33.8),Te.renderOrder=1,$.add(Te);const Fe={w:1.5,h:2,d:37,x:-33,y:3,z:-10},Qe=new ki(Fe.w,Fe.h,Fe.d),Je=new kt(Qe,Y);Je.position.set(Fe.x,Fe.y,Fe.z),Je.castShadow=!1,Je.receiveShadow=!0,Je.renderOrder=10,$.add(Je);const en=new gi(3,Fe.d),Mt=new ni({color:0,transparent:!0,opacity:.2,depthWrite:!1}),dt=new kt(en,Mt);dt.rotation.x=-Math.PI/2,dt.position.set(Fe.x+1.5,2,-5),dt.renderOrder=1,$.add(dt);const vt={w:1.5,h:2,d:37,x:33,y:3,z:-10},st=new ki(vt.w,vt.h,vt.d),zt=new kt(st,Y);zt.position.set(vt.x,vt.y,vt.z),zt.castShadow=!1,zt.receiveShadow=!0,zt.renderOrder=10,$.add(zt);const V=new gi(3,10),Zt=new ni({color:0,transparent:!0,opacity:.2,depthWrite:!1}),St=new kt(V,Zt);St.rotation.x=-Math.PI/2,St.position.set(vt.x+.5,2,vt.z-18),St.renderOrder=1,$.add(St);const Ut=()=>{const Me=document.createElement("canvas");Me.width=512,Me.height=512;const we=Me.getContext("2d");we.clearRect(0,0,512,512);const xe=512/20,oe=512/12,Pe=2.5;we.strokeStyle="rgba(220, 220, 220, 0.95)",we.lineWidth=Pe;for(let rt=0;rt<=12;rt++)we.beginPath(),we.moveTo(0,rt*oe),we.lineTo(512,rt*oe),we.stroke();for(let rt=0;rt<=20;rt++)we.beginPath(),we.moveTo(rt*xe,0),we.lineTo(rt*xe,512),we.stroke();const Ke=new sE(Me);return Ke.wrapS=Ci,Ke.wrapT=Ci,Ke.repeat.set(1,1),Ke},We=()=>{const de=new qi,Me=Ut(),we=new ni({map:Me,transparent:!0,alphaTest:.05,side:Di,color:16777215}),xe=new gi(O,1.2,40,10),oe=xe.attributes.position;for(let Cn=0;Cn<oe.count;Cn++){const Kn=oe.getX(Cn),Zi=Math.cos(Kn/(O/2)*Math.PI)*-.08;oe.setY(Cn,oe.getY(Cn)+Zi)}oe.needsUpdate=!0,xe.computeVertexNormals();const Pe=new kt(xe,we);Pe.position.y=.6,Pe.renderOrder=3,de.add(Pe);const Ke=new ki(O,.08,.05,40,1,1),rt=Ke.attributes.position;for(let Cn=0;Cn<rt.count;Cn++){const Kn=rt.getX(Cn),Zi=Math.cos(Kn/(O/2)*Math.PI)*-.08;rt.setY(Cn,rt.getY(Cn)+Zi)}rt.needsUpdate=!0,Ke.computeVertexNormals();const bt=new kt(Ke,new Ga({color:16777215}));bt.position.y=1.2,bt.castShadow=!0,bt.renderOrder=3,de.add(bt);const wn=new Ga({color:1118481}),In=new kt(new ki(.15,1.4,.15),wn);In.position.set(-O/2,.7,0),In.castShadow=!0,In.renderOrder=3,de.add(In);const Ki=new kt(new ki(.15,1.4,.15),wn);Ki.position.set(O/2,.7,0),Ki.castShadow=!0,Ki.renderOrder=3,de.add(Ki);const Za=new gi(O,1.2),lr=new ni({color:0,transparent:!0,opacity:.18,depthWrite:!1}),Ui=new kt(Za,lr);return Ui.rotation.x=-Math.PI/2,Ui.position.set(0,.03,.3),Ui.renderOrder=3,de.add(Ui),de},I=new qi,E=new Au().load("/games/tennis_h/assets/textures/tennis_court_2.jpg");E.wrapS=Ci,E.wrapT=Ci,E.colorSpace=un;const q=new kt(new gi(O,U),new Ga({map:E,color:116733,roughness:1,metalness:0}));q.rotation.x=-Math.PI/2,q.position.y=.01,q.receiveShadow=!0,q.renderOrder=3,I.add(q);const _e=new ni({color:16777215}),ve=(de,Me,we,xe)=>{const oe=new kt(new gi(de,Me),_e);oe.rotation.x=-Math.PI/2,oe.position.set(we,.02,xe),oe.renderOrder=3,I.add(oe)};ve(O+N,N,0,U/2),ve(O+N,N,0,-U/2),ve(N,U+N,O/2,0),ve(N,U+N,-O/2,0),ve(N,U,P/2,0),ve(N,U,-P/2,0),ve(P,N,0,A/2),ve(P,N,0,-A/2),ve(N,A,0,0),ve(N,.6,0,U/2-.3),ve(N,.6,0,-U/2+.3),I.add(We());const fe=I;$.add(fe);const He=I.clone(!0);He.position.x=-20,$.add(He);const Ce=I.clone(!0);Ce.position.x=20,$.add(Ce);const Ye=new qi;Ye.position.set(0,0,20),Ye.rotation.y=Math.PI,$.add(Ye);const tt=new qi;tt.position.set(0,0,-20),$.add(tt);const Ae=new Hw,be=(de,Me)=>{Ae.load(de,we=>{const xe=we.scene;xe.scale.set(2,2,2);const oe=new da().setFromObject(xe),Pe=oe.max.y-oe.min.y;xe.position.y=Pe/2,xe.traverse(Ke=>{Ke.isMesh&&(Ke.castShadow=!0,Ke.receiveShadow=!0)}),Me.add(xe)})};be(yC,Ye),be(SC,tt);const Le=new kt(new Zp(.25),new Ga({color:13434624}));Le.position.set(0,3,-20),Le.castShadow=!0,$.add(Le);const Ue=de=>{const Me=de.clone().project(H);return{x:(Me.x*.5+.5)*window.innerWidth,y:(-Me.y*.5+.5)*window.innerHeight}};function Be(de,Me,we,xe=7){const oe=new Q().lerpVectors(de,Me,we);return oe.y+=Math.sin(we*Math.PI)*xe,oe}const ct=_.current;ct.state="OPPONENT_HIT",ct.t=0;function X(){requestAnimationFrame(X);const de=_.current;if(de.state==="OPPONENT_HIT"&&(de.start.set(0,3,-20),de.end.set((Math.random()-.5)*6,3,20),de.t=0,de.state="TO_USER"),de.state==="TO_USER"&&(de.t+=C,Le.position.copy(Be(de.start,de.end,Math.min(de.t,1))),de.t>=1)){Le.position.copy(de.end),de.state="WAITING";const Me=Ue(Le.position);h(Me),c(!0)}if(de.state==="WAITING"){const Me=Ue(Le.position);h(Me)}de.state==="TO_OPPONENT"&&(de.t+=C,Le.position.copy(Be(de.start,de.end,Math.min(de.t,1))),de.t>=1&&(Le.position.copy(de.end),de.state="OPPONENT_HIT")),Z.render($,H)}return X(),()=>{Z.dispose(),x.current&&clearInterval(x.current)}},[]);const y=40,R=2*Math.PI*y,L=R-p/100*R;return lt.jsxs("div",{style:{position:"relative",width:"100%",height:"100vh",background:"linear-gradient(to bottom, #b8dff5 0%, #d6eef8 35%, #e8f6fb 60%, #c8e8d5 100%)"},children:[lt.jsx("div",{ref:o,style:{width:"100%",height:"100%",position:"absolute",top:0,left:0}}),r&&lt.jsxs("div",{onMouseEnter:T,onMouseLeave:S,onPointerEnter:T,onPointerLeave:S,className:"relative w-32 h-32 rounded-full flex items-center justify-center cursor-pointer group",style:{position:"absolute",left:u.x,top:u.y,transform:"translate(-50%, -50%)",pointerEvents:"auto"},children:[lt.jsx("div",{className:"absolute inset-0 rounded-full border-[2px] border-cyan-400/50 border-dashed animate-[spin_8s_linear_infinite] group-hover:border-cyan-300"}),lt.jsx("div",{className:"absolute inset-4 rounded-full border-[1.5px] border-cyan-300/60 shadow-[0_0_15px_rgba(34,211,238,0.3)]"}),lt.jsx("div",{className:"absolute w-full h-[1.5px] bg-cyan-300/60 shadow-[0_0_10px_rgba(34,211,238,0.5)]"}),lt.jsx("div",{className:"absolute h-full w-[1.5px] bg-cyan-300/60 shadow-[0_0_10px_rgba(34,211,238,0.5)]"}),lt.jsx("div",{className:"absolute w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_10px_white]"}),lt.jsxs("svg",{className:"absolute inset-0 w-full h-full -rotate-90 pointer-events-none",children:[lt.jsx("circle",{cx:"64",cy:"64",r:y,stroke:"rgba(34,211,238,0.15)",strokeWidth:"6",fill:"none"}),lt.jsx("circle",{cx:"64",cy:"64",r:y,stroke:"#22d3ee",strokeWidth:"6",fill:"none",strokeDasharray:R,strokeDashoffset:L,className:"transition-all duration-75 ease-linear",strokeLinecap:"round",style:{filter:"drop-shadow(0 0 6px rgba(34,211,238,0.8))"}})]})]})]})};function bC({onActivate:o}){const e=Xe.useRef(null),{normalizedGaze:n}=mx(),{dwellTime:a}=dx(),r=Math.max(200,Math.round((Number(a)||2)*1e3)),[c,u]=Xe.useState(0),h=Xe.useRef(null),p=Xe.useRef(!1),d=Xe.useRef(n);d.current=n;const g=Xe.useRef(o);g.current=o;const v=Xe.useRef(r);v.current=r;const _=Xe.useRef(null),x=()=>{h.current&&(clearInterval(h.current),h.current=null),_.current=null,u(0)};return Xe.useEffect(()=>{let b=0;const T=()=>{const S=e.current;let y=!1;const R=d.current;if(S&&R){const C=S.getBoundingClientRect(),{x:O,y:U}=Np(R),P=14;y=O>=C.left-P&&O<=C.right+P&&U>=C.top-P&&U<=C.bottom+P}p.current||y?h.current||(_.current=performance.now(),h.current=window.setInterval(()=>{const C=_.current??performance.now(),O=Math.min((performance.now()-C)/v.current,1);u(O),O>=1&&(x(),g.current())},33)):h.current&&x(),b=requestAnimationFrame(T)};return b=requestAnimationFrame(T),()=>{cancelAnimationFrame(b),x()}},[]),lt.jsx("button",{ref:e,type:"button",onClick:o,onMouseEnter:()=>{p.current=!0},onMouseLeave:()=>{p.current=!1},onPointerEnter:()=>{p.current=!0},onPointerLeave:()=>{p.current=!1},"aria-label":"다음",className:"absolute right-6 bottom-1 z-40 bg-transparent border-0 p-0 cursor-pointer",children:lt.jsxs("div",{className:"relative",children:[lt.jsx("img",{src:"/games/tennis_h/assets/tennis_next.png",alt:"다음 캐릭터",className:"block w-[170px] h-auto relative z-10",draggable:!1}),c>0&&lt.jsxs("svg",{className:"absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 -rotate-90 pointer-events-none",width:"64",height:"64",viewBox:"0 0 100 100",children:[lt.jsx("circle",{cx:"50",cy:"50",r:"42",fill:"none",stroke:"rgba(59,130,246,0.25)",strokeWidth:"8"}),lt.jsx("circle",{cx:"50",cy:"50",r:"42",fill:"none",stroke:"#3b82f6",strokeWidth:"8",strokeLinecap:"round",strokeDasharray:263.89,strokeDashoffset:263.89*(1-c)})]})]})})}function EC(){const o=()=>{window.parent&&window.parent!==window&&window.parent.postMessage({type:"GAME_NEXT",game:"tennis_h"},"*"),window.dispatchEvent(new CustomEvent("game-next"))};return lt.jsxs("div",{className:"relative w-full h-screen overflow-hidden bg-white font-sans",children:[lt.jsx("div",{className:"tennis-guide-text absolute top-[60px] w-full text-center pointer-events-none text-[#2c3e50] text-[35px] font-[800] z-10",children:"공이 올 때 원형 타겟을 클릭하거나 시선으로 맞추면 받아칩니다!"}),lt.jsx("div",{className:"absolute top-8 left-30 z-40 pointer-events-none",children:lt.jsxs("div",{className:"relative",children:[lt.jsx("img",{src:"/games/tennis_h/assets/tennis_sign.png",alt:"시간 및 타이틀 구름 표지",className:"block w-[230px] h-auto",draggable:!1}),lt.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-center leading-tight -translate-y-1",children:[lt.jsx("p",{className:"tennis-sign-text text-black text-[32px]",children:"12:00"}),lt.jsx("p",{className:"tennis-sign-text text-[#0274FF] text-[35px] mt-2",children:"종수와 테니스"})]}),lt.jsx("img",{src:"/games/tennis_h/assets/tennis_time.png",alt:"테니스 타이머 캐릭터",className:"absolute top-[-5px] left-[-30px] w-[76px] h-auto",draggable:!1})]})}),lt.jsx(MC,{}),lt.jsx(bC,{onActivate:o}),lt.jsx("style",{children:`
        @font-face {
          font-family: 'MemomentKkukkukk';
          src: url('/games/tennis_h/assets/MemomentKkukkukk.ttf') format('truetype');
          font-weight: 400;
          font-style: normal;
        }
        @font-face {
          font-family: 'MemomentKkukkukk';
          src: url('/games/tennis_h/assets/MemomentKkukkukk.ttf') format('truetype');
          font-weight: 400;
          font-style: normal;
        }

        .tennis-guide-text {
          font-family: 'MemomentKkukkukk', sans-serif;
        }

        .tennis-sign-text {
          font-family: 'MemomentKkukkukk', sans-serif;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
          white-space: nowrap;
        }
      `})]})}yM.createRoot(document.getElementById("root")).render(lt.jsx(Xe.StrictMode,{children:lt.jsx(MM,{children:lt.jsx(TM,{showOverlay:!1,children:lt.jsx(EC,{})})})}));

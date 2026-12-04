(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();var nh={exports:{}},rl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Z_;function By(){if(Z_)return rl;Z_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:r,key:d,ref:u!==void 0?u:null,props:f}}return rl.Fragment=e,rl.jsx=i,rl.jsxs=i,rl}var j_;function zy(){return j_||(j_=1,nh.exports=By()),nh.exports}var O=zy(),ih={exports:{}},ce={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var K_;function Hy(){if(K_)return ce;K_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(w){return w===null||typeof w!="object"?null:(w=M&&w[M]||w["@@iterator"],typeof w=="function"?w:null)}var N={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,E={};function D(w,J,_t){this.props=w,this.context=J,this.refs=E,this.updater=_t||N}D.prototype.isReactComponent={},D.prototype.setState=function(w,J){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,J,"setState")},D.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function B(){}B.prototype=D.prototype;function U(w,J,_t){this.props=w,this.context=J,this.refs=E,this.updater=_t||N}var z=U.prototype=new B;z.constructor=U,S(z,D.prototype),z.isPureReactComponent=!0;var I=Array.isArray;function y(){}var C={H:null,A:null,T:null,S:null},$=Object.prototype.hasOwnProperty;function V(w,J,_t){var Mt=_t.ref;return{$$typeof:o,type:w,key:J,ref:Mt!==void 0?Mt:null,props:_t}}function q(w,J){return V(w.type,J,w.props)}function tt(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function ht(w){var J={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(_t){return J[_t]})}var X=/\/+/g;function it(w,J){return typeof w=="object"&&w!==null&&w.key!=null?ht(""+w.key):J.toString(36)}function Y(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(y,y):(w.status="pending",w.then(function(J){w.status==="pending"&&(w.status="fulfilled",w.value=J)},function(J){w.status==="pending"&&(w.status="rejected",w.reason=J)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function k(w,J,_t,Mt,Tt){var Ht=typeof w;(Ht==="undefined"||Ht==="boolean")&&(w=null);var Qt=!1;if(w===null)Qt=!0;else switch(Ht){case"bigint":case"string":case"number":Qt=!0;break;case"object":switch(w.$$typeof){case o:case e:Qt=!0;break;case v:return Qt=w._init,k(Qt(w._payload),J,_t,Mt,Tt)}}if(Qt)return Tt=Tt(w),Qt=Mt===""?"."+it(w,0):Mt,I(Tt)?(_t="",Qt!=null&&(_t=Qt.replace(X,"$&/")+"/"),k(Tt,J,_t,"",function(re){return re})):Tt!=null&&(tt(Tt)&&(Tt=q(Tt,_t+(Tt.key==null||w&&w.key===Tt.key?"":(""+Tt.key).replace(X,"$&/")+"/")+Qt)),J.push(Tt)),1;Qt=0;var yt=Mt===""?".":Mt+":";if(I(w))for(var Dt=0;Dt<w.length;Dt++)Mt=w[Dt],Ht=yt+it(Mt,Dt),Qt+=k(Mt,J,_t,Ht,Tt);else if(Dt=b(w),typeof Dt=="function")for(w=Dt.call(w),Dt=0;!(Mt=w.next()).done;)Mt=Mt.value,Ht=yt+it(Mt,Dt++),Qt+=k(Mt,J,_t,Ht,Tt);else if(Ht==="object"){if(typeof w.then=="function")return k(Y(w),J,_t,Mt,Tt);throw J=String(w),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return Qt}function ct(w,J,_t){if(w==null)return w;var Mt=[],Tt=0;return k(w,Mt,"","",function(Ht){return J.call(_t,Ht,Tt++)}),Mt}function rt(w){if(w._status===-1){var J=w._result,_t=J();_t.then(function(Mt){(w._status===0||w._status===-1)&&(w._status=1,w._result=Mt,_t.status===void 0&&(_t.status="fulfilled",_t.value=Mt))},function(Mt){(w._status===0||w._status===-1)&&(w._status=2,w._result=Mt,_t.status===void 0&&(_t.status="rejected",_t.reason=Mt))}),w._status===-1&&(w._status=0,w._result=_t)}if(w._status===1)return w._result.default;throw w._result}var lt=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Et(w){var J=C.T,_t={};_t.types=J!==null?J.types:null,C.T=_t;try{var Mt=w(),Tt=C.S;Tt!==null&&Tt(_t,Mt),typeof Mt=="object"&&Mt!==null&&typeof Mt.then=="function"&&Mt.then(y,lt)}catch(Ht){lt(Ht)}finally{J!==null&&_t.types!==null&&(J.types=_t.types),C.T=J}}function Vt(w){var J=C.T;if(J!==null){var _t=J.types;_t===null?J.types=[w]:_t.indexOf(w)===-1&&_t.push(w)}else Et(Vt.bind(null,w))}var ee={map:ct,forEach:function(w,J,_t){ct(w,function(){J.apply(this,arguments)},_t)},count:function(w){var J=0;return ct(w,function(){J++}),J},toArray:function(w){return ct(w,function(J){return J})||[]},only:function(w){if(!tt(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ce.Activity=_,ce.Children=ee,ce.Component=D,ce.Fragment=i,ce.Profiler=u,ce.PureComponent=U,ce.StrictMode=r,ce.Suspense=p,ce.ViewTransition=x,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,ce.__COMPILER_RUNTIME={__proto__:null,c:function(w){return C.H.useMemoCache(w)}},ce.addTransitionType=Vt,ce.cache=function(w){return function(){return w.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(w,J,_t){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var Mt=S({},w.props),Tt=w.key;if(J!=null)for(Ht in J.key!==void 0&&(Tt=""+J.key),J)!$.call(J,Ht)||Ht==="key"||Ht==="__self"||Ht==="__source"||Ht==="ref"&&J.ref===void 0||(Mt[Ht]=J[Ht]);var Ht=arguments.length-2;if(Ht===1)Mt.children=_t;else if(1<Ht){for(var Qt=Array(Ht),yt=0;yt<Ht;yt++)Qt[yt]=arguments[yt+2];Mt.children=Qt}return V(w.type,Tt,Mt)},ce.createContext=function(w){return w={$$typeof:d,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},ce.createElement=function(w,J,_t){var Mt,Tt={},Ht=null;if(J!=null)for(Mt in J.key!==void 0&&(Ht=""+J.key),J)$.call(J,Mt)&&Mt!=="key"&&Mt!=="__self"&&Mt!=="__source"&&(Tt[Mt]=J[Mt]);var Qt=arguments.length-2;if(Qt===1)Tt.children=_t;else if(1<Qt){for(var yt=Array(Qt),Dt=0;Dt<Qt;Dt++)yt[Dt]=arguments[Dt+2];Tt.children=yt}if(w&&w.defaultProps)for(Mt in Qt=w.defaultProps,Qt)Tt[Mt]===void 0&&(Tt[Mt]=Qt[Mt]);return V(w,Ht,Tt)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(w){return{$$typeof:h,render:w}},ce.isValidElement=tt,ce.lazy=function(w){return{$$typeof:v,_payload:{_status:-1,_result:w},_init:rt}},ce.memo=function(w,J){return{$$typeof:m,type:w,compare:J===void 0?null:J}},ce.startTransition=Et,ce.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},ce.use=function(w){return C.H.use(w)},ce.useActionState=function(w,J,_t){return C.H.useActionState(w,J,_t)},ce.useCallback=function(w,J){return C.H.useCallback(w,J)},ce.useContext=function(w){return C.H.useContext(w)},ce.useDebugValue=function(){},ce.useDeferredValue=function(w,J){return C.H.useDeferredValue(w,J)},ce.useEffect=function(w,J){return C.H.useEffect(w,J)},ce.useEffectEvent=function(w){return C.H.useEffectEvent(w)},ce.useId=function(){return C.H.useId()},ce.useImperativeHandle=function(w,J,_t){return C.H.useImperativeHandle(w,J,_t)},ce.useInsertionEffect=function(w,J){return C.H.useInsertionEffect(w,J)},ce.useLayoutEffect=function(w,J){return C.H.useLayoutEffect(w,J)},ce.useMemo=function(w,J){return C.H.useMemo(w,J)},ce.useOptimistic=function(w,J){return C.H.useOptimistic(w,J)},ce.useReducer=function(w,J,_t){return C.H.useReducer(w,J,_t)},ce.useRef=function(w){return C.H.useRef(w)},ce.useState=function(w){return C.H.useState(w)},ce.useSyncExternalStore=function(w,J,_t){return C.H.useSyncExternalStore(w,J,_t)},ce.useTransition=function(){return C.H.useTransition()},ce.version="19.3.1",ce}var Q_;function Cp(){return Q_||(Q_=1,ih.exports=Hy()),ih.exports}var Jt=Cp(),ah={exports:{}},sl={},rh={exports:{}},sh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var J_;function Gy(){return J_||(J_=1,(function(o){function e(Y,k){var ct=Y.length;Y.push(k);t:for(;0<ct;){var rt=ct-1>>>1,lt=Y[rt];if(0<u(lt,k))Y[rt]=k,Y[ct]=lt,ct=rt;else break t}}function i(Y){return Y.length===0?null:Y[0]}function r(Y){if(Y.length===0)return null;var k=Y[0],ct=Y.pop();if(ct!==k){Y[0]=ct;t:for(var rt=0,lt=Y.length,Et=lt>>>1;rt<Et;){var Vt=2*(rt+1)-1,ee=Y[Vt],w=Vt+1,J=Y[w];if(0>u(ee,ct))w<lt&&0>u(J,ee)?(Y[rt]=J,Y[w]=ct,rt=w):(Y[rt]=ee,Y[Vt]=ct,rt=Vt);else if(w<lt&&0>u(J,ct))Y[rt]=J,Y[w]=ct,rt=w;else break t}}return k}function u(Y,k){var ct=Y.sortIndex-k.sortIndex;return ct!==0?ct:Y.id-k.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],m=[],v=1,_=null,x=3,M=!1,b=!1,N=!1,S=!1,E=typeof setTimeout=="function"?setTimeout:null,D=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function U(Y){for(var k=i(m);k!==null;){if(k.callback===null)r(m);else if(k.startTime<=Y)r(m),k.sortIndex=k.expirationTime,e(p,k);else break;k=i(m)}}function z(Y){if(N=!1,U(Y),!b)if(i(p)!==null)b=!0,I||(I=!0,tt());else{var k=i(m);k!==null&&it(z,k.startTime-Y)}}var I=!1,y=-1,C=5,$=-1;function V(){return S?!0:!(o.unstable_now()-$<C)}function q(){if(S=!1,I){var Y=o.unstable_now();$=Y;var k=!0;try{t:{b=!1,N&&(N=!1,D(y),y=-1),M=!0;var ct=x;try{e:{for(U(Y),_=i(p);_!==null&&!(_.expirationTime>Y&&V());){var rt=_.callback;if(typeof rt=="function"){_.callback=null,x=_.priorityLevel;var lt=rt(_.expirationTime<=Y);if(Y=o.unstable_now(),typeof lt=="function"){_.callback=lt,U(Y),k=!0;break e}_===i(p)&&r(p),U(Y)}else r(p);_=i(p)}if(_!==null)k=!0;else{var Et=i(m);Et!==null&&it(z,Et.startTime-Y),k=!1}}break t}finally{_=null,x=ct,M=!1}k=void 0}}finally{k?tt():I=!1}}}var tt;if(typeof B=="function")tt=function(){B(q)};else if(typeof MessageChannel<"u"){var ht=new MessageChannel,X=ht.port2;ht.port1.onmessage=q,tt=function(){X.postMessage(null)}}else tt=function(){E(q,0)};function it(Y,k){y=E(function(){Y(o.unstable_now())},k)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(Y){switch(x){case 1:case 2:case 3:var k=3;break;default:k=x}var ct=x;x=k;try{return Y()}finally{x=ct}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(Y,k){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var ct=x;x=Y;try{return k()}finally{x=ct}},o.unstable_scheduleCallback=function(Y,k,ct){var rt=o.unstable_now();switch(typeof ct=="object"&&ct!==null?(ct=ct.delay,ct=typeof ct=="number"&&0<ct?rt+ct:rt):ct=rt,Y){case 1:var lt=-1;break;case 2:lt=250;break;case 5:lt=1073741823;break;case 4:lt=1e4;break;default:lt=5e3}return lt=ct+lt,Y={id:v++,callback:k,priorityLevel:Y,startTime:ct,expirationTime:lt,sortIndex:-1},ct>rt?(Y.sortIndex=ct,e(m,Y),i(p)===null&&Y===i(m)&&(N?(D(y),y=-1):N=!0,it(z,ct-rt))):(Y.sortIndex=lt,e(p,Y),b||M||(b=!0,I||(I=!0,tt()))),Y},o.unstable_shouldYield=V,o.unstable_wrapCallback=function(Y){var k=x;return function(){var ct=x;x=k;try{return Y.apply(this,arguments)}finally{x=ct}}}})(sh)),sh}var $_;function Vy(){return $_||($_=1,rh.exports=Gy()),rh.exports}var oh={exports:{}},Bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tv;function ky(){if(tv)return Bn;tv=1;var o=Cp();function e(v){var _="https://react.dev/errors/"+v;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)_+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,_,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===d?d:""+M,children:v,containerInfo:_,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,_){if(v==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Bn.browser=function(v){return{$$typeof:f,_reason:v}},Bn.createPortal=function(v,_){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return h(v,_,null,x)},Bn.flushSync=function(v){var _=p.T,x=r.p;try{if(p.T=null,r.p=2,v)return v()}finally{p.T=_,r.p=x,r.d.f()}},Bn.preconnect=function(v,_){typeof v=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,r.d.C(v,_))},Bn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},Bn.preinit=function(v,_){if(typeof v=="string"&&_&&typeof _.as=="string"){var x=_.as,M=m(x,_.crossOrigin),b=typeof _.integrity=="string"?_.integrity:void 0,N=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;x==="style"?r.d.S(v,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:N}):x==="script"&&r.d.X(v,{crossOrigin:M,integrity:b,fetchPriority:N,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Bn.preinitModule=function(v,_){if(typeof v=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var x=m(_.as,_.crossOrigin);r.d.M(v,{crossOrigin:x,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&r.d.M(v)},Bn.preload=function(v,_){if(typeof v=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var x=_.as,M=m(x,_.crossOrigin);r.d.L(v,x,{crossOrigin:M,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Bn.preloadModule=function(v,_){if(typeof v=="string")if(_){var x=m(_.as,_.crossOrigin);r.d.m(v,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:x,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else r.d.m(v)},Bn.requestFormReset=function(v){r.d.r(v)},Bn.unstable_batchedUpdates=function(v,_){return v(_)},Bn.useFormState=function(v,_,x){return p.H.useFormState(v,_,x)},Bn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var ev;function Xy(){if(ev)return oh.exports;ev=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),oh.exports=ky(),oh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nv;function qy(){if(nv)return sl;nv=1;var o=Vy(),e=Cp(),i=Xy();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return p(l),t;if(c===s)return p(l),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=c;else{for(var g=!1,A=l.child;A;){if(A===a){g=!0,a=l,s=c;break}if(A===s){g=!0,s=l,a=c;break}A=A.sibling}if(!g){for(A=c.child;A;){if(A===a){g=!0,a=c,s=l;break}if(A===s){g=!0,s=c,a=l;break}A=A.sibling}if(!g)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,s,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,s,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=x(t);return a===null||N(n,t,a.child,{foundSelf:!1}),n}function N(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&N(t,n,a.child,s))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var E=null,D=null;function B(t,n,a){return t===a?!0:t===n?(E=t,!0):!1}function U(t,n,a){return t===a?(D=t,!1):t===n?(D!==null&&(E=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function I(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var c=n;c;c=a(c))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var y=Object.assign,C=Symbol.for("react.element"),$=Symbol.for("react.transitional.element"),V=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),tt=Symbol.for("react.strict_mode"),ht=Symbol.for("react.profiler"),X=Symbol.for("react.consumer"),it=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),ct=Symbol.for("react.suspense_list"),rt=Symbol.for("react.memo"),lt=Symbol.for("react.lazy"),Et=Symbol.for("react.activity"),Vt=Symbol.for("react.legacy_hidden"),ee=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),J=Symbol.for("react.recoverable"),_t=Symbol.iterator;function Mt(t){return t===null||typeof t!="object"?null:(t=_t&&t[_t]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function Ht(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case q:return"Fragment";case ht:return"Profiler";case tt:return"StrictMode";case k:return"Suspense";case ct:return"SuspenseList";case Et:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case V:return"Portal";case it:return t.displayName||"Context";case X:return(t._context.displayName||"Context")+".Consumer";case Y:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case rt:return n=t.displayName||null,n!==null?n:Ht(t.type)||"Memo";case lt:n=t._payload,t=t._init;try{return Ht(t(n))}catch{}}return null}var Qt=Array.isArray,yt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Dt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},de=[],Xe=-1;function Te(t){return{current:t}}function De(t){0>Xe||(t.current=de[Xe],de[Xe]=null,Xe--)}function ne(t,n){Xe++,de[Xe]=t.current,t.current=n}var en=Te(null),Pe=Te(null),an=Te(null),pn=Te(null);function Mn(t,n){switch(ne(an,n),ne(Pe,t),ne(en,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?i_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=i_(n),t=a_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}De(en),ne(en,t)}function W(){De(en),De(Pe),De(an)}function An(t){var n=t.memoizedState;n!==null&&(Hs._currentValue=n.memoizedState,ne(pn,t)),n=en.current;var a=a_(n,t.type);n!==a&&(ne(Pe,t),ne(en,a))}function Fe(t){Pe.current===t&&(De(en),De(Pe)),pn.current===t&&(De(pn),Hs._currentValue=re)}var Be,It;function Ie(t){if(Be===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Be=n&&n[1]||"",It=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Be+t+It}var $t=!1;function ae(t,n){if(!t||$t)return"";$t=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var St=function(){throw Error()};if(Object.defineProperty(St.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(St,[])}catch(zt){var Z=zt}Reflect.construct(t,[],St)}else{try{St.call()}catch(zt){Z=zt}St=!1;try{var ot=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),St=!0,new t}finally{St&&(ot!==void 0?Object.defineProperty(t.prototype,"props",ot):delete t.prototype.props)}}}else{try{throw Error()}catch(zt){Z=zt}(St=t())&&typeof St.catch=="function"&&St.catch(function(){})}}catch(zt){if(zt&&Z&&typeof zt.stack=="string")return[zt.stack,Z.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),g=c[0],A=c[1];if(g&&A){var F=g.split(`
`),Q=A.split(`
`);for(l=s=0;s<F.length&&!F[s].includes("DetermineComponentFrameRoot");)s++;for(;l<Q.length&&!Q[l].includes("DetermineComponentFrameRoot");)l++;if(s===F.length||l===Q.length)for(s=F.length-1,l=Q.length-1;1<=s&&0<=l&&F[s]!==Q[l];)l--;for(;1<=s&&0<=l;s--,l--)if(F[s]!==Q[l]){if(s!==1||l!==1)do if(s--,l--,0>l||F[s]!==Q[l]){var ut=`
`+F[s].replace(" at new "," at ");return t.displayName&&ut.includes("<anonymous>")&&(ut=ut.replace("<anonymous>",t.displayName)),ut}while(1<=s&&0<=l);break}}}finally{$t=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ie(a):""}function L(t,n){switch(t.tag){case 26:case 27:case 5:return Ie(t.type);case 16:return Ie("Lazy");case 13:return t.child!==n&&n!==null?Ie("Suspense Fallback"):Ie("Suspense");case 19:return Ie("SuspenseList");case 0:case 15:return ae(t.type,!1);case 11:return ae(t.type.render,!1);case 1:return ae(t.type,!0);case 31:return Ie("Activity");case 30:return Ie("ViewTransition");default:return""}}function T(t){try{var n="",a=null;do n+=L(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var et=Object.prototype.hasOwnProperty,At=o.unstable_scheduleCallback,vt=o.unstable_cancelCallback,Nt=o.unstable_shouldYield,Ot=o.unstable_requestPaint,dt=o.unstable_now,j=o.unstable_getCurrentPriorityLevel,bt=o.unstable_ImmediatePriority,P=o.unstable_UserBlockingPriority,mt=o.unstable_NormalPriority,gt=o.unstable_LowPriority,Ct=o.unstable_IdlePriority,wt=o.log,Pt=o.unstable_setDisableYieldValue,Kt=null,ie=null;function Rt(t){if(typeof wt=="function"&&Pt(t),ie&&typeof ie.setStrictMode=="function")try{ie.setStrictMode(Kt,t)}catch{}}var qt=Math.clz32?Math.clz32:ze,he=Math.log,Gt=Math.LN2;function ze(t){return t>>>=0,t===0?32:31-(he(t)/Gt|0)|0}var rn=256,ai=262144,Mr=4194304;function wi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function $r(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var A=s&134217727;return A!==0?(s=A&~c,s!==0?l=wi(s):(g&=A,g!==0?l=wi(g):a||(a=A&~t,a!==0&&(l=wi(a))))):(A=s&~c,A!==0?l=wi(A):g!==0?l=wi(g):a||(a=s&~t,a!==0&&(l=wi(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function Oa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function fo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-qt(a),l=1<<s;n|=t[s],a&=~l}return n}function la(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ts(){var t=Mr;return Mr<<=1,(Mr&62914560)===0&&(Mr=4194304),t}function es(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Pa(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ns(t,n,a,s,l,c){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,F=t.expirationTimes,Q=t.hiddenUpdates;for(a=g&~a;0<a;){var ut=31-qt(a),St=1<<ut;A[ut]=0,F[ut]=-1;var Z=Q[ut];if(Z!==null)for(Q[ut]=null,ut=0;ut<Z.length;ut++){var ot=Z[ut];ot!==null&&(ot.lane&=-536870913)}a&=~St}s!==0&&ho(t,s,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~n))}function ho(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-qt(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function po(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-qt(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function Ia(t,n){var a=n&-n;return a=(a&42)!==0?1:mo(a),(a&(t.suspendedLanes|n))!==0?0:a}function mo(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function is(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function go(){var t=Dt.p;return t!==0?t:(t=window.event,t===void 0?32:G_(t.type))}function bl(t,n){var a=Dt.p;try{return Dt.p=t,n()}finally{Dt.p=a}}var Ni=Math.random().toString(36).slice(2),yn="__reactFiber$"+Ni,Un="__reactProps$"+Ni,R="__reactContainer$"+Ni,H="__reactEvents$"+Ni,ft="__reactListeners$"+Ni,at="__reactHandles$"+Ni,st="__reactResources$"+Ni,Ut="__reactMarker$"+Ni,Xt="__reactLoad$"+Ni;function Lt(t){delete t[yn],delete t[Un],delete t[ft],delete t[at]}function Bt(t){var n;if(n=t[yn])return n;for(var a=t.parentNode;a;){if(n=a[R]||a[yn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=M_(t);t!==null;){if(a=t[yn])return a;t=M_(t)}return n}t=a,a=t.parentNode}return null}function Yt(t){if(t=t[yn]||t[R]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function se(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function pe(t){var n=t[st];return n||(n=t[st]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ft(t){t[Ut]=!0}function xe(t){t[Xt]=void 0}var sn=new Set,qe={};function Ce(t,n){on(t,n),on(t+"Capture",n)}function on(t,n){for(qe[t]=n,t=0;t<n.length;t++)sn.add(n[t])}var Zt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},Ue={};function ua(t){return et.call(Ue,t)?!0:et.call(Rn,t)?!1:Zt.test(t)?Ue[t]=!0:(Rn[t]=!0,!1)}var le=!1;function yr(){var t=le;return le=!1,t}function ri(t,n,a){if(ua(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function gi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function me(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function He(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Kn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function tn(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){a=""+g,c.call(this,g)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function fn(t){if(!t._valueTracker){var n=Kn(t)?"checked":"value";t._valueTracker=tn(t,n,""+t[n])}}function _i(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=Kn(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var Al=/[\n"\\]/g;function vi(t){return t.replace(Al,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Uc(t,n,a,s,l,c,g,A){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+He(n)):t.value!==""+He(n)&&(t.value=""+He(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?Lc(t,He(t.value)):Lc(t,He(n)):a!=null?Lc(t,He(a)):s!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+He(A):t.removeAttribute("name")}function Wp(t,n,a,s,l,c,g,A){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){fn(t);return}a=a!=null?""+He(a):"",n=n!=null?""+He(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=A?t.checked:!!s,t.defaultChecked=!!s,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),fn(t)}function Lc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function as(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+He(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function Yp(t,n,a){if(n!=null&&(n=""+He(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+He(a):""}function Zp(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Qt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=He(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),fn(t)}function rs(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var sS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function jp(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||sS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Kp(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",le=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(jp(t,l,s),le=!0)}else for(var c in n)n.hasOwnProperty(c)&&jp(t,c,n[c])}function Oc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var oS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),lS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Rl(t){return lS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ki(){}var Pc=null;function Ic(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ss=null,os=null;function Qp(t){var n=Yt(t);if(n&&(t=n.stateNode)){var a=t[Un]||null;t:switch(t=n.stateNode,n.type){case"input":if(Uc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+vi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[Un]||null;if(!l)throw Error(r(90));Uc(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&_i(s)}break t;case"textarea":Yp(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&as(t,!!a.multiple,n,!1)}}}var Fc=!1;function Jp(t,n,a){if(Fc)return t(n,a);Fc=!0;try{var s=t(n);return s}finally{if(Fc=!1,(ss!==null||os!==null)&&(Ru(),ss&&(n=ss,t=os,os=ss=null,Qp(n),t)))for(n=0;n<t.length;n++)Qp(t[n])}}function _o(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Un]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ca=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Bc=!1;if(ca)try{var vo={};Object.defineProperty(vo,"passive",{get:function(){Bc=!0}}),window.addEventListener("test",vo,vo),window.removeEventListener("test",vo,vo)}catch{Bc=!1}var Fa=null,zc=null,Cl=null;function $p(){if(Cl)return Cl;var t,n=zc,a=n.length,s,l="value"in Fa?Fa.value:Fa.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var g=a-t;for(s=1;s<=g&&n[a-s]===l[c-s];s++);return Cl=l.slice(t,1<s?1-s:void 0)}function wl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Nl(){return!0}function tm(){return!1}function Xn(t){function n(a,s,l,c,g){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(c):c[A]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Nl:tm,this.isPropagationStopped=tm,this}return y(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Nl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Nl)},persist:function(){},isPersistent:Nl}),n}var Ba={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Dl=Xn(Ba),xo=y({},Ba,{view:0,detail:0}),uS=Xn(xo),Hc,Gc,So,Ul=y({},xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:kc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==So&&(So&&t.type==="mousemove"?(Hc=t.screenX-So.screenX,Gc=t.screenY-So.screenY):Gc=Hc=0,So=t),Hc)},movementY:function(t){return"movementY"in t?t.movementY:Gc}}),em=Xn(Ul),cS=y({},Ul,{dataTransfer:0}),fS=Xn(cS),dS=y({},xo,{relatedTarget:0}),Vc=Xn(dS),hS=y({},Ba,{animationName:0,elapsedTime:0,pseudoElement:0}),pS=Xn(hS),mS=y({},Ba,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),gS=Xn(mS),_S=y({},Ba,{data:0}),nm=Xn(_S),vS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},SS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function MS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=SS[t])?!!n[t]:!1}function kc(){return MS}var yS=y({},xo,{key:function(t){if(t.key){var n=vS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=wl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?xS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:kc,charCode:function(t){return t.type==="keypress"?wl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?wl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ES=Xn(yS),TS=y({},Ul,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),im=Xn(TS),bS=y({},Ba,{submitter:0}),AS=Xn(bS),RS=y({},xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:kc}),CS=Xn(RS),wS=y({},Ba,{propertyName:0,elapsedTime:0,pseudoElement:0}),NS=Xn(wS),DS=y({},Ul,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),US=Xn(DS),LS=y({},Ba,{newState:0,oldState:0,source:0}),OS=Xn(LS),PS=[9,13,27,32],Xc=ca&&"CompositionEvent"in window,Mo=null;ca&&"documentMode"in document&&(Mo=document.documentMode);var IS=ca&&"TextEvent"in window&&!Mo,am=ca&&(!Xc||Mo&&8<Mo&&11>=Mo),rm=" ",sm=!1;function om(t,n){switch(t){case"keyup":return PS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ls=!1;function FS(t,n){switch(t){case"compositionend":return lm(n);case"keypress":return n.which!==32?null:(sm=!0,rm);case"textInput":return t=n.data,t===rm&&sm?null:t;default:return null}}function BS(t,n){if(ls)return t==="compositionend"||!Xc&&om(t,n)?(t=$p(),Cl=zc=Fa=null,ls=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return am&&n.locale!=="ko"?null:n.data;default:return null}}var zS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function um(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!zS[t.type]:n==="textarea"}function cm(t,n,a,s){ss?os?os.push(s):os=[s]:ss=s,n=Lu(n,"onChange"),0<n.length&&(a=new Dl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var yo=null,Eo=null;function HS(t){Q0(t,0)}function Ll(t){var n=se(t);if(_i(n))return t}function fm(t,n){if(t==="change")return n}var dm=!1;if(ca){var qc;if(ca){var Wc="oninput"in document;if(!Wc){var hm=document.createElement("div");hm.setAttribute("oninput","return;"),Wc=typeof hm.oninput=="function"}qc=Wc}else qc=!1;dm=qc&&(!document.documentMode||9<document.documentMode)}function pm(){yo&&(yo.detachEvent("onpropertychange",mm),Eo=yo=null)}function mm(t){if(t.propertyName==="value"&&Ll(Eo)){var n=[];cm(n,Eo,t,Ic(t)),Jp(HS,n)}}function GS(t,n,a){t==="focusin"?(pm(),yo=n,Eo=a,yo.attachEvent("onpropertychange",mm)):t==="focusout"&&pm()}function VS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ll(Eo)}function kS(t,n){if(t==="click")return Ll(n)}function XS(t,n){if(t==="input"||t==="change")return Ll(n)}function qS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var si=typeof Object.is=="function"?Object.is:qS;function To(t,n){if(si(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!et.call(n,l)||!si(t[l],n[l]))return!1}return!0}function Yc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function gm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function _m(t,n){var a=gm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=gm(a)}}function vm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?vm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function xm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Yc(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Yc(t.document)}return n}function Zc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var WS=ca&&"documentMode"in document&&11>=document.documentMode,us=null,jc=null,bo=null,Kc=!1;function Sm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Kc||us==null||us!==Yc(s)||(s=us,"selectionStart"in s&&Zc(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),bo&&To(bo,s)||(bo=s,s=Lu(jc,"onSelect"),0<s.length&&(n=new Dl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=us)))}function Er(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var cs={animationend:Er("Animation","AnimationEnd"),animationiteration:Er("Animation","AnimationIteration"),animationstart:Er("Animation","AnimationStart"),transitionrun:Er("Transition","TransitionRun"),transitionstart:Er("Transition","TransitionStart"),transitioncancel:Er("Transition","TransitionCancel"),transitionend:Er("Transition","TransitionEnd")},Qc={},Mm={};ca&&(Mm=document.createElement("div").style,"AnimationEvent"in window||(delete cs.animationend.animation,delete cs.animationiteration.animation,delete cs.animationstart.animation),"TransitionEvent"in window||delete cs.transitionend.transition);function Tr(t){if(Qc[t])return Qc[t];if(!cs[t])return t;var n=cs[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Mm)return Qc[t]=n[a];return t}var ym=Tr("animationend"),Em=Tr("animationiteration"),Tm=Tr("animationstart"),YS=Tr("transitionrun"),ZS=Tr("transitionstart"),jS=Tr("transitioncancel"),bm=Tr("transitionend"),Am=new Map,Jc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Jc.push("scrollEnd");function Di(t,n){Am.set(t,n),Ce(n,[t])}var KS=0;function fa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Pi.identifierPrefix;var a=KS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Rm(t){if(t==null||typeof t=="string")return t;var n=null,a=Ns;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function da(t,n){return t=Rm(t),n=Rm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Ol=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},xi=[],fs=0,$c=0;function Pl(){for(var t=fs,n=$c=fs=0;n<t;){var a=xi[n];xi[n++]=null;var s=xi[n];xi[n++]=null;var l=xi[n];xi[n++]=null;var c=xi[n];if(xi[n++]=null,s!==null&&l!==null){var g=s.pending;g===null?l.next=l:(l.next=g.next,g.next=l),s.pending=l}c!==0&&Cm(a,l,c)}}function Il(t,n,a,s){xi[fs++]=t,xi[fs++]=n,xi[fs++]=a,xi[fs++]=s,$c|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function tf(t,n,a,s){return Il(t,n,a,s),Fl(t)}function br(t,n){return Il(t,null,null,n),Fl(t)}function Cm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-qt(a),t=c.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),c):null}function Fl(t){if(50<Yo)throw Yo=0,Au=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ds={};function QS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(t,n,a,s){return new QS(t,n,a,s)}function ef(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ha(t,n){var a=t.alternate;return a===null?(a=Qn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function wm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Bl(t,n,a,s,l,c){var g=0;if(s=t,typeof s=="function")ef(s)&&(g=1);else if(typeof s=="string")g=by(t,a,en.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Et:return t=Qn(31,a,n,l),t.elementType=Et,t.lanes=c,t;case q:return Ar(a.children,l,c,n);case tt:g=8,l|=24;break;case ht:return t=Qn(12,a,n,l|2),t.elementType=ht,t.lanes=c,t;case k:return t=Qn(13,a,n,l),t.elementType=k,t.lanes=c,t;case ct:return t=Qn(19,a,n,l),t.elementType=ct,t.lanes=c,t;case Vt:case w:return t=l|32,t=Qn(30,a,n,t),t.elementType=w,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case it:g=10;break t;case X:g=9;break t;case Y:g=11;break t;case rt:g=14;break t;case lt:g=16,s=null;break t}g=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Qn(g,a,n,l),n.elementType=t,n.type=s,n.lanes=c,n}function Ar(t,n,a,s){return t=Qn(7,t,s,n),t.lanes=a,t}function nf(t,n,a){return t=Qn(6,t,null,n),t.lanes=a,t}function Nm(t){var n=Qn(18,null,null,0);return n.stateNode=t,n}function af(t,n,a){return n=Qn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Dm=new WeakMap;function Si(t,n){if(typeof t=="object"&&t!==null){var a=Dm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:T(n)},Dm.set(t,n),n)}return{value:t,source:n,stack:T(n)}}var hs=[],ps=0,zl=null,Ao=0,Mi=[],yi=0,za=null,Xi=1,qi="";function pa(t,n){hs[ps++]=Ao,hs[ps++]=zl,zl=t,Ao=n}function Um(t,n,a){Mi[yi++]=Xi,Mi[yi++]=qi,Mi[yi++]=za,za=t;var s=Xi;t=qi;var l=32-qt(s)-1;s&=~(1<<l),a+=1;var c=32-qt(n)+l;if(30<c){var g=l-l%5;c=(s&(1<<g)-1).toString(32),s>>=g,l-=g,Xi=1<<32-qt(n)+l|a<<l|s,qi=c+t}else Xi=1<<c|a<<l|s,qi=t}function Hl(t){t.return!==null&&(pa(t,1),Um(t,1,0))}function rf(t){for(;t===zl;)zl=hs[--ps],hs[ps]=null,Ao=hs[--ps],hs[ps]=null;for(;t===za;)za=Mi[--yi],Mi[yi]=null,qi=Mi[--yi],Mi[yi]=null,Xi=Mi[--yi],Mi[yi]=null}function Lm(t,n){Mi[yi++]=Xi,Mi[yi++]=qi,Mi[yi++]=za,Xi=n.id,qi=n.overflow,za=t}var Cn=null,Je=null,Se=!1,Ha=null,Ei=!1,sf=Error(r(519));function Ga(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ro(Si(n,t)),sf}function Om(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[yn]=t,n[Un]=s,a){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(a=0;a<jo.length;a++)Ee(jo[a],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),Wp(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),Zp(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||e_(n.textContent,a)?(s.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),s.onScroll!=null&&Ee("scroll",n),s.onScrollEnd!=null&&Ee("scrollend",n),s.onClick!=null&&(n.onclick=ki),n=!0):n=!1,n||Ga(t,!0)}function Gl(t){for(Cn=t.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:Ei=!1;return;case 27:case 3:Ei=!0;return;default:Cn=Cn.return}}function ms(t){if(t!==Cn)return!1;if(!Se)return Gl(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Id(t.type,t.memoizedProps)),a=!a),a&&Je&&Ga(t),Gl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=S_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=S_(t)}else n===27?(n=Je,ir(t.type)?(t=qd,qd=null,Je=t):Je=n):Je=Cn?bi(t.stateNode.nextSibling):null;return!0}function Rr(){Je=Cn=null,Se=!1}function of(){var t=Ha;return t!==null&&(ti===null?ti=t:ti.push.apply(ti,t),Ha=null),t}function Ro(t){Ha===null?Ha=[t]:Ha.push(t)}var lf=Te(null),Cr=null,ma=null;function Va(t,n,a){ne(lf,n._currentValue),n._currentValue=a}function ga(t){t._currentValue=lf.current,De(lf)}function Vl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function uf(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var g=l.child;c=c.firstContext;t:for(;c!==null;){var A=c;c=l;for(var F=0;F<n.length;F++)if(A.context===n[F]){c.lanes|=a,A=c.alternate,A!==null&&(A.lanes|=a),Vl(c.return,a,t),s||(g=null);break t}c=A.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(r(341));g.lanes|=a,c=g.alternate,c!==null&&(c.lanes|=a),Vl(g,a,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,g=l.alternate,g!==null&&(g.lanes|=a),Vl(l.return,a,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function wr(t,n,a,s){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var A=l.type;si(l.pendingProps.value,g.value)||(t!==null?t.push(A):t=[A])}}else if(l===pn.current){if(g=l.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Hs):t=[Hs])}l=l.return}return t!==null&&uf(n,t,a,s),n.flags|=262144,t!==null}function kl(t){for(t=t.firstContext;t!==null;){if(!si(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Nr(t){Cr=t,ma=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ln(t){return Pm(Cr,t)}function Xl(t,n){return Cr===null&&Nr(t),Pm(t,n)}function Pm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ma===null){if(t===null)throw Error(r(308));ma=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ma=ma.next=n;return a}var JS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},$S=o.unstable_scheduleCallback,tM=o.unstable_NormalPriority,gn={$$typeof:it,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function cf(){return{controller:new JS,data:new Map,refCount:0}}function Co(t){t.refCount--,t.refCount===0&&$S(tM,function(){t.controller.abort()})}function Im(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var wo=null;function eM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var No=null,ff=0,Dr=0,gs=null;function nM(t,n){if(No===null){var a=No=[];ff=0,Dr=Rd(),gs={status:"pending",value:void 0,then:function(s){a.push(s)}}}return ff++,n.then(Fm,Fm),n}function Fm(){if(--ff===0&&(wo=null,No!==null)){gs!==null&&(gs.status="fulfilled");var t=No;No=null,Dr=0,gs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function iM(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var Bm=yt.S;yt.S=function(t,n){if(N0=dt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&nM(t,n),wo!==null)for(var a=Os;a!==null;)Im(a,wo),a=a.next;if(a=t.types,a!==null){for(var s=Os;s!==null;)Im(s,a),s=s.next;if(Dr!==0){s=wo,s===null&&(s=wo=[]);for(var l=0;l<a.length;l++){var c=a[l];s.indexOf(c)===-1&&s.push(c)}}}Bm!==null&&Bm(t,n)};var Ur=Te(null);function df(){var t=Ur.current;return t!==null?t:Qe.pooledCache}function ql(t,n){n===null?ne(Ur,Ur.current):ne(Ur,n.pool)}function zm(){var t=df();return t===null?null:{parent:gn._currentValue,pool:t}}var _s=Error(r(460)),hf=Error(r(474)),Wl=Error(r(542)),Yl={then:function(){}};function Hm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Gm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ki,ki),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,km(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(ki,ki);else{if(t=Qe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,km(t),t}throw Or=n,_s}}function Lr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Or=a,_s):a}}var Or=null;function Vm(){if(Or===null)throw Error(r(459));var t=Or;return Or=null,t}function km(t){if(t===_s||t===Wl)throw Error(r(483))}var vs=null,Do=0;function Zl(t){var n=Do;return Do+=1,vs===null&&(vs=[]),Gm(vs,t,n)}function ka(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function jl(t,n){throw n.$$typeof===C?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Xm(t){function n(K,G){if(t){var nt=K.deletions;nt===null?(K.deletions=[G],K.flags|=16):nt.push(G)}}function a(K,G){if(!t)return null;for(;G!==null;)n(K,G),G=G.sibling;return null}function s(K){for(var G=new Map;K!==null;)K.key===null?G.set(K.index,K):G.set(K.key,K),K=K.sibling;return G}function l(K,G){return K=ha(K,G),K.index=0,K.sibling=null,K}function c(K,G,nt){return K.index=nt,t?(nt=K.alternate,nt!==null?(nt=nt.index,nt<G?(K.flags|=2,G):nt):(K.flags|=134217730,G)):(K.flags|=1048576,G)}function g(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function A(K,G,nt,xt){return G===null||G.tag!==6?(G=nf(nt,K.mode,xt),G.return=K,G):(G=l(G,nt),G.return=K,G)}function F(K,G,nt,xt){var Wt=nt.type;return Wt===q?(K=ut(K,G,nt.props.children,xt,nt.key),ka(K,nt),K):G!==null&&(G.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===lt&&Lr(Wt)===G.type)?(G=l(G,nt.props),ka(G,nt),G.return=K,G):(G=Bl(nt.type,nt.key,nt.props,null,K.mode,xt),ka(G,nt),G.return=K,G)}function Q(K,G,nt,xt){return G===null||G.tag!==4||G.stateNode.containerInfo!==nt.containerInfo||G.stateNode.implementation!==nt.implementation?(G=af(nt,K.mode,xt),G.return=K,G):(G=l(G,nt.children||[]),G.return=K,G)}function ut(K,G,nt,xt,Wt){return G===null||G.tag!==7?(G=Ar(nt,K.mode,xt,Wt),G.return=K,G):(G=l(G,nt),G.return=K,G)}function St(K,G,nt){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=nf(""+G,K.mode,nt),G.return=K,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case $:return nt=Bl(G.type,G.key,G.props,null,K.mode,nt),ka(nt,G),nt.return=K,nt;case V:return G=af(G,K.mode,nt),G.return=K,G;case lt:return G=Lr(G),St(K,G,nt)}if(Qt(G)||Mt(G))return G=Ar(G,K.mode,nt,null),G.return=K,G;if(typeof G.then=="function")return St(K,Zl(G),nt);if(G.$$typeof===it)return St(K,Xl(K,G),nt);jl(K,G)}return null}function Z(K,G,nt,xt){var Wt=G!==null?G.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Wt!==null?null:A(K,G,""+nt,xt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case $:return nt.key===Wt?F(K,G,nt,xt):null;case V:return nt.key===Wt?Q(K,G,nt,xt):null;case lt:return nt=Lr(nt),Z(K,G,nt,xt)}if(Qt(nt)||Mt(nt))return Wt!==null?null:ut(K,G,nt,xt,null);if(typeof nt.then=="function")return Z(K,G,Zl(nt),xt);if(nt.$$typeof===it)return Z(K,G,Xl(K,nt),xt);jl(K,nt)}return null}function ot(K,G,nt,xt,Wt){if(typeof xt=="string"&&xt!==""||typeof xt=="number"||typeof xt=="bigint")return K=K.get(nt)||null,A(G,K,""+xt,Wt);if(typeof xt=="object"&&xt!==null){switch(xt.$$typeof){case $:return K=K.get(xt.key===null?nt:xt.key)||null,F(G,K,xt,Wt);case V:return K=K.get(xt.key===null?nt:xt.key)||null,Q(G,K,xt,Wt);case lt:return xt=Lr(xt),ot(K,G,nt,xt,Wt)}if(Qt(xt)||Mt(xt))return K=K.get(nt)||null,ut(G,K,xt,Wt,null);if(typeof xt.then=="function")return ot(K,G,nt,Zl(xt),Wt);if(xt.$$typeof===it)return ot(K,G,nt,Xl(G,xt),Wt);jl(G,xt)}return null}function zt(K,G,nt,xt){for(var Wt=null,Ae=null,te=G,oe=G=0,xn=null;te!==null&&oe<nt.length;oe++){te.index>oe?(xn=te,te=null):xn=te.sibling;var Le=Z(K,te,nt[oe],xt);if(Le===null){te===null&&(te=xn);break}t&&te&&Le.alternate===null&&n(K,te),G=c(Le,G,oe),Ae===null?Wt=Le:Ae.sibling=Le,Ae=Le,te=xn}if(oe===nt.length)return a(K,te),Se&&pa(K,oe),Wt;if(te===null){for(;oe<nt.length;oe++)te=St(K,nt[oe],xt),te!==null&&(G=c(te,G,oe),Ae===null?Wt=te:Ae.sibling=te,Ae=te);return Se&&pa(K,oe),Wt}for(te=s(te);oe<nt.length;oe++)xn=ot(te,K,oe,nt[oe],xt),xn!==null&&(t&&(Le=xn.alternate,Le!==null&&te.delete(Le.key===null?oe:Le.key)),G=c(xn,G,oe),Ae===null?Wt=xn:Ae.sibling=xn,Ae=xn);return t&&te.forEach(function(lr){return n(K,lr)}),Se&&pa(K,oe),Wt}function jt(K,G,nt,xt){if(nt==null)throw Error(r(151));for(var Wt=null,Ae=null,te=G,oe=G=0,xn=null,Le=nt.next();te!==null&&!Le.done;oe++,Le=nt.next()){te.index>oe?(xn=te,te=null):xn=te.sibling;var lr=Z(K,te,Le.value,xt);if(lr===null){te===null&&(te=xn);break}t&&te&&lr.alternate===null&&n(K,te),G=c(lr,G,oe),Ae===null?Wt=lr:Ae.sibling=lr,Ae=lr,te=xn}if(Le.done)return a(K,te),Se&&pa(K,oe),Wt;if(te===null){for(;!Le.done;oe++,Le=nt.next())Le=St(K,Le.value,xt),Le!==null&&(G=c(Le,G,oe),Ae===null?Wt=Le:Ae.sibling=Le,Ae=Le);return Se&&pa(K,oe),Wt}for(te=s(te);!Le.done;oe++,Le=nt.next())Le=ot(te,K,oe,Le.value,xt),Le!==null&&(t&&(xn=Le.alternate,xn!==null&&te.delete(xn.key===null?oe:xn.key)),G=c(Le,G,oe),Ae===null?Wt=Le:Ae.sibling=Le,Ae=Le);return t&&te.forEach(function(Fy){return n(K,Fy)}),Se&&pa(K,oe),Wt}function _e(K,G,nt,xt){if(typeof nt=="object"&&nt!==null&&nt.type===q&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case $:t:{for(var Wt=nt.key;G!==null;){if(G.key===Wt){if(Wt=nt.type,Wt===q){if(G.tag===7){a(K,G.sibling),xt=l(G,nt.props.children),ka(xt,nt),xt.return=K,K=xt;break t}}else if(G.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===lt&&Lr(Wt)===G.type){a(K,G.sibling),xt=l(G,nt.props),ka(xt,nt),xt.return=K,K=xt;break t}a(K,G);break}else n(K,G);G=G.sibling}nt.type===q?(xt=Ar(nt.props.children,K.mode,xt,nt.key),ka(xt,nt),xt.return=K,K=xt):(xt=Bl(nt.type,nt.key,nt.props,null,K.mode,xt),ka(xt,nt),xt.return=K,K=xt)}return g(K);case V:t:{for(Wt=nt.key;G!==null;){if(G.key===Wt)if(G.tag===4&&G.stateNode.containerInfo===nt.containerInfo&&G.stateNode.implementation===nt.implementation){a(K,G.sibling),xt=l(G,nt.children||[]),xt.return=K,K=xt;break t}else{a(K,G);break}else n(K,G);G=G.sibling}xt=af(nt,K.mode,xt),xt.return=K,K=xt}return g(K);case lt:return nt=Lr(nt),_e(K,G,nt,xt)}if(Qt(nt))return zt(K,G,nt,xt);if(Mt(nt)){if(Wt=Mt(nt),typeof Wt!="function")throw Error(r(150));return nt=Wt.call(nt),jt(K,G,nt,xt)}if(typeof nt.then=="function")return _e(K,G,Zl(nt),xt);if(nt.$$typeof===it)return _e(K,G,Xl(K,nt),xt);jl(K,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,G!==null&&G.tag===6?(a(K,G.sibling),xt=l(G,nt),xt.return=K,K=xt):(a(K,G),xt=nf(nt,K.mode,xt),xt.return=K,K=xt),g(K)):a(K,G)}return function(K,G,nt,xt){try{Do=0;var Wt=_e(K,G,nt,xt);return vs=null,Wt}catch(te){if(te===_s||te===Wl)throw te;var Ae=Qn(29,te,null,K.mode);return Ae.lanes=xt,Ae.return=K,Ae}finally{}}}var Pr=Xm(!0),qm=Xm(!1),Xa=!1;function pf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function mf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function qa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Wa(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Ge&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Fl(t),Cm(t,null,a),n}return Il(t,s,n,a),Fl(t)}function Uo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,po(t,a)}}function gf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=g:c=c.next=g,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var _f=!1;function Lo(){if(_f){var t=gs;if(t!==null)throw t}}function Oo(t,n,a,s){_f=!1;var l=t.updateQueue;Xa=!1;var c=l.firstBaseUpdate,g=l.lastBaseUpdate,A=l.shared.pending;if(A!==null){l.shared.pending=null;var F=A,Q=F.next;F.next=null,g===null?c=Q:g.next=Q,g=F;var ut=t.alternate;ut!==null&&(ut=ut.updateQueue,A=ut.lastBaseUpdate,A!==g&&(A===null?ut.firstBaseUpdate=Q:A.next=Q,ut.lastBaseUpdate=F))}if(c!==null){var St=l.baseState;g=0,ut=Q=F=null,A=c;do{var Z=A.lane&-536870913,ot=Z!==A.lane;if(ot?(be&Z)===Z:(s&Z)===Z){Z!==0&&Z===Dr&&(_f=!0),ut!==null&&(ut=ut.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var zt=t,jt=A;Z=n;var _e=a;switch(jt.tag){case 1:if(zt=jt.payload,typeof zt=="function"){St=zt.call(_e,St,Z);break t}St=zt;break t;case 3:zt.flags=zt.flags&-65537|128;case 0:if(zt=jt.payload,Z=typeof zt=="function"?zt.call(_e,St,Z):zt,Z==null)break t;St=y({},St,Z);break t;case 2:Xa=!0}}Z=A.callback,Z!==null&&(t.flags|=64,ot&&(t.flags|=8192),ot=l.callbacks,ot===null?l.callbacks=[Z]:ot.push(Z))}else ot={lane:Z,tag:A.tag,payload:A.payload,callback:A.callback,next:null},ut===null?(Q=ut=ot,F=St):ut=ut.next=ot,g|=Z;if(A=A.next,A===null){if(A=l.shared.pending,A===null)break;ot=A,A=ot.next,ot.next=null,l.lastBaseUpdate=ot,l.shared.pending=null}}while(!0);ut===null&&(F=St),l.baseState=F,l.firstBaseUpdate=Q,l.lastBaseUpdate=ut,c===null&&(l.shared.lanes=0),$a|=g,t.lanes=g,t.memoizedState=St}}function Wm(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Ym(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Wm(a[t],n)}var Ya=Te(null),Kl=Te(0);function Zm(t,n){t=Ma,ne(Kl,t),ne(Ya,n),Ma=t|n.baseLanes}function vf(){ne(Kl,Ma),ne(Ya,Ya.current)}function xf(){Ma=Kl.current,De(Ya),De(Kl)}var On=Te(null),Hn=null;function Za(t){var n=t.alternate;ne(Pn,Pn.current&1),ne(On,t),Hn===null&&(n===null||Ya.current!==null||n.memoizedState!==null)&&(Hn=t)}function Sf(t){ne(Pn,Pn.current),ne(On,t),Hn===null&&(Hn=t)}function jm(t){t.tag===22?(ne(Pn,Pn.current),ne(On,t),Hn===null&&(Hn=t)):ja()}function ja(){ne(Pn,Pn.current),ne(On,On.current)}function oi(t){De(On),Hn===t&&(Hn=null),De(Pn)}var Pn=Te(0);function Po(t,n){ne(On,On.current),ne(Pn,n)}function Mf(t){De(Pn),De(On),Hn===t&&(Hn=null)}function Ql(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||kd(a)||Xd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var _a=0,ge=null,Ke=null,_n=null,Jl=!1,xs=!1,Ir=!1,$l=0,Io=0,Ss=null,aM=0;function dn(){throw Error(r(321))}function yf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!si(t[a],n[a]))return!1;return!0}function Ef(t,n,a,s,l,c){return _a=c,ge=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,yt.H=t===null||t.memoizedState===null?Ug:Lg,Ir=!1,c=a(s,l),Ir=!1,xs&&(c=Qm(n,a,s,l)),Km(t),c}function Km(t){yt.H=su;var n=Ke!==null&&Ke.next!==null;if(_a=0,_n=Ke=ge=null,Jl=!1,Io=0,Ss=null,n)throw Error(r(300));t===null||vn||(t=t.dependencies,t!==null&&kl(t)&&(vn=!0))}function Qm(t,n,a,s){ge=t;var l=0;do{if(xs&&(Ss=null),Io=0,xs=!1,25<=l)throw Error(r(301));if(l+=1,_n=Ke=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}yt.H=dM,c=n(a,s)}while(xs);return c}function rM(){var t=yt.H,n=t.useState()[0];return n=typeof n.then=="function"?Fo(n):n,t=t.useState()[0],(Ke!==null?Ke.memoizedState:null)!==t&&(ge.flags|=1024),n}function Tf(){var t=$l!==0;return $l=0,t}function bf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Af(t){if(Jl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Jl=!1}_a=0,_n=Ke=ge=null,xs=!1,Io=$l=0,Ss=null}function qn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _n===null?ge.memoizedState=_n=t:_n=_n.next=t,_n}function mn(){if(Ke===null){var t=ge.alternate;t=t!==null?t.memoizedState:null}else t=Ke.next;var n=_n===null?ge.memoizedState:_n.next;if(n!==null)_n=n,Ke=t;else{if(t===null)throw ge.alternate===null?Error(r(467)):Error(r(310));Ke=t,t={memoizedState:Ke.memoizedState,baseState:Ke.baseState,baseQueue:Ke.baseQueue,queue:Ke.queue,next:null},_n===null?ge.memoizedState=_n=t:_n=_n.next=t}return _n}function tu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fo(t){var n=Io;return Io+=1,Ss===null&&(Ss=[]),t=Gm(Ss,t,n),n=ge,(_n===null?n.memoizedState:_n.next)===null&&(n=n.alternate,yt.H=n===null||n.memoizedState===null?Ug:Lg),t}function eu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Fo(t);if(t.$$typeof===J)return;if(t.$$typeof===it)return Ln(t)}throw Error(r(438,String(t)))}function Rf(t){var n=null,a=ge.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ge.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=tu(),ge.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=ee;return n.index++,a}function va(t,n){return typeof n=="function"?n(t):n}function nu(t){var n=mn();return Cf(n,Ke,t)}function Cf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,c=s.pending;if(c!==null){if(l!==null){var g=l.next;l.next=c.next,c.next=g}n.baseQueue=l=c,s.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var A=g=null,F=null,Q=n,ut=!1;do{var St=Q.lane&-536870913;if(St!==Q.lane?(be&St)===St:(_a&St)===St){var Z=Q.revertLane;if(Z===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),St===Dr&&(ut=!0);else if((_a&Z)===Z){Q=Q.next,Z===Dr&&(ut=!0);continue}else St={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},F===null?(A=F=St,g=c):F=F.next=St,ge.lanes|=Z,$a|=Z;St=Q.action,Ir&&a(c,St),c=Q.hasEagerState?Q.eagerState:a(c,St)}else Z={lane:St,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},F===null?(A=F=Z,g=c):F=F.next=Z,ge.lanes|=St,$a|=St;Q=Q.next}while(Q!==null&&Q!==n);if(F===null?g=c:F.next=A,!si(c,t.memoizedState)&&(vn=!0,ut&&(a=gs,a!==null)))throw a;t.memoizedState=c,t.baseState=g,t.baseQueue=F,s.lastRenderedState=c}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function wf(t){var n=mn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var g=l=l.next;do c=t(c,g.action),g=g.next;while(g!==l);si(c,n.memoizedState)||(vn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function Jm(t,n,a){var s=ge,l=mn(),c=Se;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var g=!si((Ke||l).memoizedState,a);if(g&&(l.memoizedState=a,vn=!0),l=l.queue,Uf(eg.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||g||_n!==null&&(_n.memoizedState.tag&1)!==0,Ms(t?9:8,{destroy:void 0},tg.bind(null,s,l,a,n),null),t){if(s.flags|=2048,Qe===null)throw Error(r(349));c||(_a&127)!==0||$m(s,n,a)}return a}function $m(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ge.updateQueue,n===null?(n=tu(),ge.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function tg(t,n,a,s){n.value=a,n.getSnapshot=s,ng(n)&&ig(t)}function eg(t,n,a){return a(function(){ng(n)&&ig(t)})}function ng(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!si(t,a)}catch{return!0}}function ig(t){var n=br(t,2);n!==null&&ei(n,t,2)}function Nf(t){var n=qn();if(typeof t=="function"){var a=t;if(t=a(),Ir){Rt(!0);try{a()}finally{Rt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:va,lastRenderedState:t},n}function ag(t,n,a,s){return t.baseState=a,Cf(t,Ke,typeof s=="function"?s:va)}function sM(t,n,a,s,l){if(ru(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};yt.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,rg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function rg(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var c=yt.T,g={};g.types=c!==null?c.types:null,yt.T=g;try{var A=a(l,s),F=yt.S;F!==null&&F(g,A),sg(t,n,A)}catch(Q){Df(t,n,Q)}finally{c!==null&&g.types!==null&&(c.types=g.types),yt.T=c}}else try{c=a(l,s),sg(t,n,c)}catch(Q){Df(t,n,Q)}}function sg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){og(t,n,s)},function(s){return Df(t,n,s)}):og(t,n,a)}function og(t,n,a){n.status="fulfilled",n.value=a,lg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,rg(t,a)))}function Df(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,lg(n),n=n.next;while(n!==s)}t.action=null}function lg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function ug(t,n){return n}function cg(t,n){if(Se){var a=Qe.formState;if(a!==null){t:{var s=ge;if(Se){if(Je){e:{for(var l=Je,c=Ei;l.nodeType!==8;){if(!c){l=null;break e}if(l=bi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Je=bi(l.nextSibling),s=l.data==="F!";break t}}Ga(s)}s=!1}s&&(n=a[0])}}return a=qn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ug,lastRenderedState:n},a.queue=s,a=wg.bind(null,ge,s),s.dispatch=a,s=Nf(!1),c=Ff.bind(null,ge,!1,s.queue),s=qn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=sM.bind(null,ge,l,c,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function fg(t){var n=mn();return dg(n,Ke,t)}function dg(t,n,a){if(n=Cf(t,n,ug)[0],t=nu(va)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Fo(n)}catch(g){throw g===_s?Wl:g}else s=n;n=mn();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(ge.flags|=2048,Ms(9,{destroy:void 0},oM.bind(null,l,a),null)),[s,c,t]}function oM(t,n){t.action=n}function hg(t){var n=mn(),a=Ke;if(a!==null)return dg(n,a,t);mn(),n=n.memoizedState,a=mn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Ms(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=ge.updateQueue,n===null&&(n=tu(),ge.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function pg(){return mn().memoizedState}function iu(t,n,a,s){var l=qn();ge.flags|=t,l.memoizedState=Ms(1|n,{destroy:void 0},a,s===void 0?null:s)}function au(t,n,a,s){var l=mn();s=s===void 0?null:s;var c=l.memoizedState.inst;Ke!==null&&s!==null&&yf(s,Ke.memoizedState.deps)?l.memoizedState=Ms(n,c,a,s):(ge.flags|=t,l.memoizedState=Ms(1|n,c,a,s))}function mg(t,n){iu(8390656,8,t,n)}function Uf(t,n){au(2048,8,t,n)}function lM(t){ge.flags|=4;var n=ge.updateQueue;if(n===null)n=tu(),ge.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function gg(t){var n=mn().memoizedState;return lM({ref:n,nextImpl:t}),function(){if((Ge&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function _g(t,n){return au(4,2,t,n)}function vg(t,n){return au(4,4,t,n)}function xg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Sg(t,n,a){a=a!=null?a.concat([t]):null,au(4,4,xg.bind(null,n,t),a)}function Lf(){}function Mg(t,n){var a=mn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&yf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function yg(t,n){var a=mn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&yf(n,s[1]))return s[0];if(s=t(),Ir){Rt(!0);try{t()}finally{Rt(!1)}}return a.memoizedState=[s,n],s}function Of(t,n,a){return a===void 0||(_a&1073741824)!==0&&(be&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=U0(),ge.lanes|=t,$a|=t,a)}function Eg(t,n,a,s){return si(a,n)?a:Ya.current!==null?(t=Of(t,a,s),si(t,n)||(vn=!0),t):(_a&106)===0||(_a&1073741824)!==0&&(be&261930)===0?(vn=!0,t.memoizedState=a):(t=U0(),ge.lanes|=t,$a|=t,n)}function Tg(t,n,a,s,l){var c=Dt.p;Dt.p=c!==0&&8>c?c:8;var g=yt.T,A={};A.types=g!==null?g.types:null,yt.T=A,Ff(t,!1,n,a);try{var F=l(),Q=yt.S;if(Q!==null&&Q(A,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var ut=iM(F,s);Bo(t,n,ut,fi(t))}else Bo(t,n,s,fi(t))}catch(St){Bo(t,n,{then:function(){},status:"rejected",reason:St},fi())}finally{Dt.p=c,g!==null&&A.types!==null&&(g.types=A.types),yt.T=g}}function uM(){}function Pf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=bg(t).queue;Tg(t,l,n,re,a===null?uM:function(){return Ag(t),a(s)})}function bg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:va,lastRenderedState:re},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:va,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Ag(t){var n=bg(t);n.next===null&&(n=t.alternate.memoizedState),Bo(t,n.next.queue,{},fi())}function If(){return Ln(Hs)}function Rg(){return mn().memoizedState}function Cg(){return mn().memoizedState}function cM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=fi();t=qa(a);var s=Wa(n,t,a);s!==null&&(ei(s,n,a),Uo(s,n,a)),n={cache:cf()},t.payload=n;return}n=n.return}}function fM(t,n,a){var s=fi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ru(t)?Ng(n,a):(a=tf(t,n,a,s),a!==null&&(ei(a,t,s),Dg(a,n,s)))}function wg(t,n,a){var s=fi();Bo(t,n,a,s)}function Bo(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(ru(t))Ng(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var g=n.lastRenderedState,A=c(g,a);if(l.hasEagerState=!0,l.eagerState=A,si(A,g))return Il(t,n,l,0),Qe===null&&Pl(),!1}catch{}finally{}if(a=tf(t,n,l,s),a!==null)return ei(a,t,s),Dg(a,n,s),!0}return!1}function Ff(t,n,a,s){if(s={lane:2,revertLane:Rd(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},ru(t)){if(n)throw Error(r(479))}else n=tf(t,a,s,2),n!==null&&ei(n,t,2)}function ru(t){var n=t.alternate;return t===ge||n!==null&&n===ge}function Ng(t,n){xs=Jl=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Dg(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,po(t,a)}}var su={readContext:Ln,use:eu,useCallback:dn,useContext:dn,useEffect:dn,useImperativeHandle:dn,useLayoutEffect:dn,useInsertionEffect:dn,useMemo:dn,useReducer:dn,useRef:dn,useState:dn,useDebugValue:dn,useDeferredValue:dn,useTransition:dn,useSyncExternalStore:dn,useId:dn,useHostTransitionStatus:dn,useFormState:dn,useActionState:dn,useOptimistic:dn,useMemoCache:dn,useCacheRefresh:dn,useEffectEvent:dn},Ug={readContext:Ln,use:eu,useCallback:function(t,n){return qn().memoizedState=[t,n===void 0?null:n],t},useContext:Ln,useEffect:mg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,iu(4194308,4,xg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return iu(4194308,4,t,n)},useInsertionEffect:function(t,n){iu(4,2,t,n)},useMemo:function(t,n){var a=qn();n=n===void 0?null:n;var s=t();if(Ir){Rt(!0);try{t()}finally{Rt(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=qn();if(a!==void 0){var l=a(n);if(Ir){Rt(!0);try{a(n)}finally{Rt(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=fM.bind(null,ge,t),[s.memoizedState,t]},useRef:function(t){var n=qn();return t={current:t},n.memoizedState=t},useState:function(t){t=Nf(t);var n=t.queue,a=wg.bind(null,ge,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Lf,useDeferredValue:function(t,n){var a=qn();return Of(a,t,n)},useTransition:function(){var t=Nf(!1);return t=Tg.bind(null,ge,t.queue,!0,!1),qn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=ge,l=qn();if(Se){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Qe===null)throw Error(r(349));(be&127)!==0||$m(s,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,mg(eg.bind(null,s,c,t),[t]),s.flags|=2048,Ms(9,{destroy:void 0},tg.bind(null,s,c,a,n),null),a},useId:function(){var t=qn(),n=Qe.identifierPrefix;if(Se){var a=qi,s=Xi;a=(s&~(1<<32-qt(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=$l++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=aM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:If,useFormState:cg,useActionState:cg,useOptimistic:function(t){var n=qn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Ff.bind(null,ge,!0,a),a.dispatch=n,[t,n]},useMemoCache:Rf,useCacheRefresh:function(){return qn().memoizedState=cM.bind(null,ge)},useEffectEvent:function(t){var n=qn(),a={impl:t};return n.memoizedState=a,function(){if((Ge&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Lg={readContext:Ln,use:eu,useCallback:Mg,useContext:Ln,useEffect:Uf,useImperativeHandle:Sg,useInsertionEffect:_g,useLayoutEffect:vg,useMemo:yg,useReducer:nu,useRef:pg,useState:function(){return nu(va)},useDebugValue:Lf,useDeferredValue:function(t,n){var a=mn();return Eg(a,Ke.memoizedState,t,n)},useTransition:function(){var t=nu(va)[0],n=mn().memoizedState;return[typeof t=="boolean"?t:Fo(t),n]},useSyncExternalStore:Jm,useId:Rg,useHostTransitionStatus:If,useFormState:fg,useActionState:fg,useOptimistic:function(t,n){var a=mn();return ag(a,Ke,t,n)},useMemoCache:Rf,useCacheRefresh:Cg,useEffectEvent:gg},dM={readContext:Ln,use:eu,useCallback:Mg,useContext:Ln,useEffect:Uf,useImperativeHandle:Sg,useInsertionEffect:_g,useLayoutEffect:vg,useMemo:yg,useReducer:wf,useRef:pg,useState:function(){return wf(va)},useDebugValue:Lf,useDeferredValue:function(t,n){var a=mn();return Ke===null?Of(a,t,n):Eg(a,Ke.memoizedState,t,n)},useTransition:function(){var t=wf(va)[0],n=mn().memoizedState;return[typeof t=="boolean"?t:Fo(t),n]},useSyncExternalStore:Jm,useId:Rg,useHostTransitionStatus:If,useFormState:hg,useActionState:hg,useOptimistic:function(t,n){var a=mn();return Ke!==null?ag(a,Ke,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Rf,useCacheRefresh:Cg,useEffectEvent:gg};function Bf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:y({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var zf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=fi(),l=qa(s);l.payload=n,a!=null&&(l.callback=a),n=Wa(t,l,s),n!==null&&(ei(n,t,s),Uo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=fi(),l=qa(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Wa(t,l,s),n!==null&&(ei(n,t,s),Uo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=fi(),s=qa(a);s.tag=2,n!=null&&(s.callback=n),n=Wa(t,s,a),n!==null&&(ei(n,t,a),Uo(n,t,a))}};function Og(t,n,a,s,l,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,g):n.prototype&&n.prototype.isPureReactComponent?!To(a,s)||!To(l,c):!0}function Pg(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&zf.enqueueReplaceState(n,n.state,null)}function Fr(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=y({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function Ig(t){Ol(t)}function Fg(t){console.error(t)}function Bg(t){Ol(t)}function ou(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function zg(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Hf(t,n,a){return a=qa(a),a.tag=3,a.payload={element:null},a.callback=function(){ou(t,n)},a}function Hg(t){return t=qa(t),t.tag=3,t}function Gg(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=s.value;t.payload=function(){return l(c)},t.callback=function(){zg(n,a,s)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){zg(n,a,s),typeof l!="function"&&(tr===null?tr=new Set([this]):tr.add(this));var A=s.stack;this.componentDidCatch(s.value,{componentStack:A!==null?A:""})})}function hM(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&wr(n,a,l,!0),a=On.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Hn===null?Cu():a.alternate===null&&hn===0&&(hn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===Yl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Td(t,s,l)),!1;case 22:return a.flags|=65536,s===Yl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Td(t,s,l)),!1}throw Error(r(435,a.tag))}return Td(t,s,l),Cu(),!1}if(Se)return n=On.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==sf&&(t=Error(r(422),{cause:s}),Ro(Si(t,a)))):(s!==sf&&(n=Error(r(423),{cause:s}),Ro(Si(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=Si(s,a),l=Hf(t.stateNode,s,l),gf(t,l),hn!==4&&(hn=2)),!1;var c=Error(r(520),{cause:s});if(c=Si(c,a),Wo===null?Wo=[c]:Wo.push(c),hn!==4&&(hn=2),n===null)return!0;s=Si(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=Hf(a.stateNode,s,t),gf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(tr===null||!tr.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Hg(l),Gg(l,t,a,s),gf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Gf=Error(r(461)),vn=!1;function En(t,n,a,s){n.child=t===null?qm(n,null,a,s):Pr(n,t.child,a,s)}function Vg(t,n,a,s,l){a=a.render;var c=n.ref;if("ref"in s){var g={};for(var A in s)A!=="ref"&&(g[A]=s[A])}else g=s;return Nr(n),s=Ef(t,n,a,g,c,l),A=Tf(),t!==null&&!vn?(bf(t,n,l),xa(t,n,l)):(Se&&A&&Hl(n),n.flags|=1,En(t,n,s,l),n.child)}function kg(t,n,a,s,l){if(t===null){var c=a.type;return typeof c=="function"&&!ef(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,Xg(t,n,c,s,l)):(t=Bl(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!jf(t,l)){var g=c.memoizedProps;if(a=a.compare,a=a!==null?a:To,a(g,s)&&t.ref===n.ref)return xa(t,n,l)}return n.flags|=1,t=ha(c,s),t.ref=n.ref,t.return=n,n.child=t}function Xg(t,n,a,s,l){if(t!==null){var c=t.memoizedProps;if(To(c,s)&&t.ref===n.ref)if(vn=!1,n.pendingProps=s=c,jf(t,l))(t.flags&131072)!==0&&(vn=!0);else return n.lanes=t.lanes,xa(t,n,l)}return Vf(t,n,a,s,l)}function qg(t,n,a,s){var l=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~c}else s=0,n.child=null;return Wg(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&ql(n,c!==null?c.cachePool:null),c!==null?Zm(n,c):vf(),jm(n);else return s=n.lanes=536870912,Wg(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(ql(n,c.cachePool),Zm(n,c),ja(),n.memoizedState=null):(t!==null&&ql(n,null),vf(),ja());return En(t,n,l,a),n.child}function zo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Wg(t,n,a,s,l){var c=df();return c=c===null?null:{parent:gn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&ql(n,null),vf(),jm(n),t!==null&&wr(t,n,s,!0),n.childLanes=l,null}function lu(t,n){return n=uu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Yg(t,n,a){return Pr(n,t.child,null,a),t=lu(n,n.pendingProps),t.flags|=2,oi(n),n.memoizedState=null,t}function pM(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(s.mode==="hidden")return t=lu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},zo(null,t);if(Sf(n),(t=Je)?(t=x_(t,Ei),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:za!==null?{id:Xi,overflow:qi}:null,retryLane:536870912,hydrationErrors:null},a=Nm(t),a.return=n,n.child=a,Cn=n,Je=null)):t=null,t===null)throw Ga(n);return n.lanes=536870912,null}return lu(n,s)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(Sf(n),l)if(n.flags&256)n.flags&=-257,n=Yg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(vn||wr(t,n,a,!1),l=(a&t.childLanes)!==0,vn||l){if(Ya.current===null){if(s=Qe,s!==null&&(g=Ia(s,a),g!==0&&g!==c.retryLane))throw c.retryLane=g,br(t,g),ei(s,t,g),Gf;Cu()}n=Yg(t,n,a)}else t=c.treeContext,Je=bi(g.nextSibling),Cn=n,Se=!0,Ha=null,Ei=!1,t!==null&&Lm(n,t),n=lu(n,s),n.flags|=134221824;return n}return t=ha(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function ys(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Vf(t,n,a,s,l){return Nr(n),a=Ef(t,n,a,s,void 0,l),s=Tf(),t!==null&&!vn?(bf(t,n,l),xa(t,n,l)):(Se&&s&&Hl(n),n.flags|=1,En(t,n,a,l),n.child)}function Zg(t,n,a,s,l,c){return Nr(n),n.updateQueue=null,a=Qm(n,s,a,l),Km(t),s=Tf(),t!==null&&!vn?(bf(t,n,c),xa(t,n,c)):(Se&&s&&Hl(n),n.flags|=1,En(t,n,a,c),n.child)}function jg(t,n,a,s,l){if(Nr(n),n.stateNode===null){var c=ds,g=a.contextType;typeof g=="object"&&g!==null&&(c=Ln(g)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=zf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},pf(n),g=a.contextType,c.context=typeof g=="object"&&g!==null?Ln(g):ds,c.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(Bf(n,a,g,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&zf.enqueueReplaceState(c,c.state,null),Oo(n,s,c,l),Lo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var A=n.memoizedProps,F=Fr(a,A);c.props=F;var Q=c.context,ut=a.contextType;g=ds,typeof ut=="object"&&ut!==null&&(g=Ln(ut));var St=a.getDerivedStateFromProps;ut=typeof St=="function"||typeof c.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,ut||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(A||Q!==g)&&Pg(n,c,s,g),Xa=!1;var Z=n.memoizedState;c.state=Z,Oo(n,s,c,l),Lo(),Q=n.memoizedState,A||Z!==Q||Xa?(typeof St=="function"&&(Bf(n,a,St,s),Q=n.memoizedState),(F=Xa||Og(n,a,F,s,Z,Q,g))?(ut||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Q),c.props=s,c.state=Q,c.context=g,s=F):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,mf(t,n),g=n.memoizedProps,ut=Fr(a,g),c.props=ut,St=n.pendingProps,Z=c.context,Q=a.contextType,F=ds,typeof Q=="object"&&Q!==null&&(F=Ln(Q)),A=a.getDerivedStateFromProps,(Q=typeof A=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==St||Z!==F)&&Pg(n,c,s,F),Xa=!1,Z=n.memoizedState,c.state=Z,Oo(n,s,c,l),Lo();var ot=n.memoizedState;g!==St||Z!==ot||Xa||t!==null&&t.dependencies!==null&&kl(t.dependencies)?(typeof A=="function"&&(Bf(n,a,A,s),ot=n.memoizedState),(ut=Xa||Og(n,a,ut,s,Z,ot,F)||t!==null&&t.dependencies!==null&&kl(t.dependencies))?(Q||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,ot,F),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,ot,F)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=ot),c.props=s,c.state=ot,c.context=F,s=ut):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,ys(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Pr(n,t.child,null,l),n.child=Pr(n,null,a,l)):En(t,n,a,l),n.memoizedState=c.state,t=n.child):t=xa(t,n,l),t}function Kg(t,n,a,s){return Rr(),n.flags|=256,En(t,n,a,s),n.child}var kf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Xf(t){return{baseLanes:t,cachePool:zm()}}function qf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ci),t}function Qg(t,n,a){var s=n.pendingProps,l=!1,c=(n.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(Pn.current&2)!==0),g&&(l=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(l?Za(n):ja(),(t=Je)?(t=x_(t,Ei),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:za!==null?{id:Xi,overflow:qi}:null,retryLane:536870912,hydrationErrors:null},a=Nm(t),a.return=n,n.child=a,Cn=n,Je=null)):t=null,t===null)throw Ga(n);return Xd(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,l?(ja(),l=n.mode,c=uu({mode:"hidden",children:c},l),s=Ar(s,l,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=Xf(a),s.childLanes=qf(t,g,a),n.memoizedState=kf,zo(null,s)):(Za(n),Wf(n,c))}var A=t.memoizedState;if(A!==null){var F=A.dehydrated;if(F!==null)return mM(t,n,c,g,s,F,A,a)}return l?(ja(),l=s.fallback,c=n.mode,A=t.child,F=A.sibling,s=ha(A,{mode:"hidden",children:s.children}),s.subtreeFlags=A.subtreeFlags&1206910976,F!==null?l=ha(F,l):(l=Ar(l,c,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,zo(null,s),s=n.child,l=t.child.memoizedState,l===null?l=Xf(a):(c=l.cachePool,c!==null?(A=gn._currentValue,c=c.parent!==A?{parent:A,pool:A}:c):c=zm(),l={baseLanes:l.baseLanes|a,cachePool:c}),s.memoizedState=l,s.childLanes=qf(t,g,a),n.memoizedState=kf,zo(t.child,s)):(Za(n),a=t.child,t=a.sibling,a=ha(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function Wf(t,n){return n=uu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function uu(t,n){return t=Qn(22,t,null,n),t.lanes=0,t}function cu(t,n,a){return Pr(n,t.child,null,a),t=Wf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function mM(t,n,a,s,l,c,g,A){if(a)return n.flags&256?(Za(n),n.flags&=-257,cu(t,n,A)):n.memoizedState!==null?(ja(),n.child=t.child,n.flags|=128,null):(ja(),c=l.fallback,g=n.mode,l=uu({mode:"visible",children:l.children},g),c=Ar(c,g,A,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Pr(n,t.child,null,A),l=n.child,l.memoizedState=Xf(A),l.childLanes=qf(t,s,A),n.memoizedState=kf,zo(null,l));if(Za(n),Xd(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var F=s.dgst;return s=F,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,Ro({value:l,source:null,stack:null})),cu(t,n,A)}if(vn||wr(t,n,A,!1),s=(A&t.childLanes)!==0,vn||s){if(Ya.current!==null)return cu(t,n,A);if(s=Qe,s!==null&&(l=Ia(s,A),l!==0&&l!==g.retryLane))throw g.retryLane=l,br(t,l),ei(s,t,l),Gf;return kd(c)||Cu(),cu(t,n,A)}return kd(c)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,Je=bi(c.nextSibling),Cn=n,Se=!0,Ha=null,Ei=!1,t!==null&&Lm(n,t),n=Wf(n,l.children),n.flags|=134221824,n)}function Jg(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Vl(t.return,n,a)}function $g(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Ql(a)===null&&(n=t),t=t.sibling}return n}function fu(t,n,a,s,l,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:c}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=s,g.tail=a,g.tailMode=l,g.treeForkCount=c)}function Yf(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Zf(t,n,a){var s=n.pendingProps,l=s.revealOrder,c=s.tail;s=s.children;var g=Pn.current;if(n.flags&128)return Po(n,g),null;var A=(g&2)!==0;if(A?(g=g&1|2,n.flags|=128):g&=1,Po(n,g),l==="backwards"&&t!==null?(Yf(t),En(t,n,s,a),Yf(t)):En(t,n,s,a),s=Se?Ao:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Jg(t,a,n);else if(t.tag===19)Jg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=$g(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,Yf(n)),fu(n,!0,l,null,c,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&Ql(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}fu(n,!0,a,null,c,s);break;case"together":fu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=$g(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),fu(n,!1,l,a,c,s)}return n.child}function t0(t,n,a){var s=n.pendingProps;return Va(n,n.type,s.value),En(t,n,s.children,a),n.child}function xa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),$a|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(wr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ha(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ha(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function jf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&kl(t)))}function gM(t,n,a){switch(n.tag){case 3:Mn(n,n.stateNode.containerInfo),Va(n,gn,t.memoizedState.cache),Rr();break;case 27:case 5:An(n);break;case 4:Mn(n,n.stateNode.containerInfo);break;case 10:Va(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Sf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Za(n),n.flags|=128,null;s=wr(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?Qg(t,n,a):(Za(n),t=xa(t,n,a),t!==null?t.sibling:null)}Za(n);break;case 19:if(n.flags&128)return Zf(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(wr(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return Zf(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Po(n,Pn.current),s)break;return null;case 22:return n.lanes=0,qg(t,n,a,n.pendingProps);case 24:Va(n,gn,t.memoizedState.cache)}return xa(t,n,a)}function e0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)vn=!0;else{if(!jf(t,a)&&(n.flags&128)===0)return vn=!1,gM(t,n,a);vn=(t.flags&131072)!==0}else vn=!1,Se&&(n.flags&1048576)!==0&&Um(n,Ao,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Lr(n.elementType),n.type=t,typeof t=="function")ef(t)?(s=Fr(t,s),n.tag=1,n=jg(null,n,t,s,a)):(n.tag=0,n=Vf(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===Y){n.tag=11,n=Vg(null,n,t,s,a);break t}else if(l===rt){n.tag=14,n=kg(null,n,t,s,a);break t}else if(l===it){n.tag=10,n.type=t,n=t0(null,n,a);break t}}throw n=Ht(t)||t,Error(r(306,n,""))}}return n;case 0:return Vf(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=Fr(s,n.pendingProps),jg(t,n,s,l,a);case 3:t:{if(Mn(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;l=c.element,mf(t,n),Oo(n,s,null,a);var g=n.memoizedState;if(s=g.cache,Va(n,gn,s),s!==c.cache&&uf(n,[gn],a,!0),Lo(),s=g.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=Kg(t,n,s,a);break t}else if(s!==l){l=Si(Error(r(424)),n),Ro(l),n=Kg(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Je=bi(t.firstChild),Cn=n,Se=!0,Ha=null,Ei=!0,a=qm(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Rr(),s===l){n=xa(t,n,a);break t}En(t,n,s,a)}n=n.child}return n;case 26:return ys(t,n),t===null?(a=A_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=r_(n.type,n.pendingProps,an.current,n)):n.memoizedState=A_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return An(n),t===null&&Se&&(s=n.stateNode=y_(n.type,n.pendingProps,an.current),Cn=n,Ei=!0,l=Je,ir(n.type)?(qd=l,Je=bi(s.firstChild)):Je=l),En(t,n,n.pendingProps.children,a),ys(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((l=s=Je)&&(s=cy(s,n.type,n.pendingProps,Ei),s!==null?(n.stateNode=s,Cn=n,Je=bi(s.firstChild),Ei=!1,l=!0):l=!1),l||Ga(n)),An(n),l=n.type,c=n.pendingProps,g=t!==null?t.memoizedProps:null,s=c.children,Id(l,c)?s=null:g!==null&&Id(l,g)&&(n.flags|=32),n.memoizedState!==null&&(l=Ef(t,n,rM,null,null,a),Hs._currentValue=l),ys(t,n),En(t,n,s,a),n.child;case 6:return t===null&&Se&&((t=a=Je)&&(a=fy(a,n.pendingProps,Ei),a!==null?(n.stateNode=a,Cn=n,Je=null,t=!0):t=!1),t||Ga(n)),null;case 13:return Qg(t,n,a);case 4:return Mn(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Pr(n,null,s,a):En(t,n,s,a),n.child;case 11:return Vg(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,ys(t,n),En(t,n,s,a),n.child;case 8:return En(t,n,n.pendingProps.children,a),n.child;case 12:return En(t,n,n.pendingProps.children,a),n.child;case 10:return t0(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,Nr(n),l=Ln(l),s=s(l),n.flags|=1,En(t,n,s,a),n.child;case 14:return kg(t,n,n.type,n.pendingProps,a);case 15:return Xg(t,n,n.type,n.pendingProps,a);case 19:return Zf(t,n,a);case 31:return pM(t,n,a);case 22:return qg(t,n,a,n.pendingProps);case 24:return Nr(n),s=Ln(gn),t===null?(l=df(),l===null&&(l=Qe,c=cf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:s,cache:l},pf(n),Va(n,gn,l)):((t.lanes&a)!==0&&(mf(t,n),Oo(n,null,null,a),Lo()),l=t.memoizedState,c=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Va(n,gn,s)):(s=c.cache,Va(n,gn,s),s!==l.cache&&uf(n,[gn],a,!0))),En(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:Se&&Hl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:ys(t,n),En(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Sa(t){t.flags|=4}function Kf(t,n,a,s,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?N_(n,s):N_(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(I0())t.flags|=8192;else throw Or=Yl,hf}else t.flags&=-16777217}function n0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!D_(n))if(I0())t.flags|=8192;else throw Or=Yl,hf}function du(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?ts():536870912,t.lanes|=n,Rs|=n)}function Ho(t,n){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function $e(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function _M(t,n,a){var s=n.pendingProps;switch(rf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(n),null;case 1:return $e(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ga(gn),W(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ms(n)?Sa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,of())),$e(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(Sa(n),c!==null?($e(n),n0(n,c)):($e(n),Kf(n,l,null,s,a))):c?c!==t.memoizedState?(Sa(n),$e(n),n0(n,c)):($e(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&Sa(n),$e(n),Kf(n,l,t,s,a)),null;case 27:if(Fe(n),a=an.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Sa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}t=en.current,ms(n)?Om(n):(t=y_(l,s,a),n.stateNode=t,Sa(n))}return $e(n),n.subtreeFlags&=-33554433,null;case 5:if(Fe(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Sa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}if(c=en.current,ms(n))Om(n);else{var g=Qo(an.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?g.createElement(l,{is:s.is}):g.createElement(l)}}c[yn]=n,c[Un]=s;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=c;t:switch(Fn(c,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&Sa(n)}}return $e(n),n.subtreeFlags&=-33554433,Kf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&Sa(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=an.current,ms(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=Cn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[yn]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||e_(t.nodeValue,a)),t||Ga(n,!0)}else t=Qo(t).createTextNode(s),t[yn]=n,n.stateNode=t}return $e(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=ms(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[yn]=n}else Rr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),t=!1}else a=of(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(oi(n),n):(oi(n),null);if((n.flags&128)!==0)throw Error(r(558))}return $e(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=ms(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[yn]=n}else Rr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),l=!1}else l=of(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(oi(n),n):(oi(n),null)}return oi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),du(n,n.updateQueue),$e(n),null);case 4:return W(),t===null&&Dd(n.stateNode.containerInfo),n.flags|=67108864,$e(n),null;case 10:return ga(n.type),$e(n),null;case 19:if(Mf(n),s=n.memoizedState,s===null)return $e(n),null;if(l=(n.flags&128)!==0,c=s.rendering,c===null)if(l)Ho(s,!1);else{if(hn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=Ql(t),c!==null){for(n.flags|=128,Ho(s,!1),t=c.updateQueue,n.updateQueue=t,du(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)wm(a,t),a=a.sibling;return Po(n,Pn.current&1|2),Se&&pa(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&dt()>Tu&&(n.flags|=128,l=!0,Ho(s,!1),n.lanes=4194304)}else{if(!l)if(t=Ql(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,du(n,t),Ho(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!Se)return $e(n),null}else 2*dt()-s.renderingStartTime>Tu&&a!==536870912&&(n.flags|=128,l=!0,Ho(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=dt(),t.sibling=null,c=Pn.current,c=l?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||Se?Po(n,c):(a=c,ne(On,n),ne(Pn,a),Hn===null&&(Hn=n)),Se&&pa(n,s.treeForkCount),t}return $e(n),null;case 22:case 23:return oi(n),xf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&($e(n),n.subtreeFlags&6&&(n.flags|=8192)):$e(n),a=n.updateQueue,a!==null&&du(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&De(Ur),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ga(gn),$e(n),null;case 25:return null;case 30:return n.flags|=33554432,$e(n),null}throw Error(r(156,n.tag))}function vM(t,n){switch(rf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ga(gn),W(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Fe(n),null;case 31:if(n.memoizedState!==null){if(oi(n),n.alternate===null)throw Error(r(340));Rr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(oi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Rr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Mf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return W(),null;case 10:return ga(n.type),null;case 22:case 23:return oi(n),xf(),t!==null&&De(Ur),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ga(gn),null;case 25:return null;default:return null}}function i0(t,n){switch(rf(n),n.tag){case 3:ga(gn),W();break;case 26:case 27:case 5:Fe(n);break;case 4:W();break;case 31:n.memoizedState!==null&&oi(n);break;case 13:oi(n);break;case 19:Mf(n);break;case 10:ga(n.type);break;case 22:case 23:oi(n),xf(),t!==null&&De(Ur);break;case 24:ga(gn)}}function Go(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var c=a.create,g=a.inst;s=c(),g.destroy=s}a=a.next}while(a!==l)}}catch(A){Ye(n,n.return,A)}}function Ka(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var c=l.next;s=c;do{if((s.tag&t)===t){var g=s.inst,A=g.destroy;if(A!==void 0){g.destroy=void 0,l=n;var F=a,Q=A;try{Q()}catch(ut){Ye(l,F,ut)}}}s=s.next}while(s!==c)}}catch(ut){Ye(n,n.return,ut)}}function a0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Ym(n,a)}catch(s){Ye(t,t.return,s)}}}function r0(t,n,a){a.props=Fr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Ye(t,n,s)}}function Wi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,c=fa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=d_(c)),s=l.ref;break;case 7:if(t.stateNode===null){var g=new di(t);_(t.child,!1,ly,g,void 0,void 0),t.stateNode=g}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(A){Ye(t,n,A)}}function In(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){Ye(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Ye(t,n,l)}else a.current=null}function hu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)v_(t.stateNode,n[a])}function s0(t){for(var n=t.return;n!==null&&(Jf(n)&&v_(t.stateNode,n.stateNode),!Qf(n));)n=n.return}function Vo(t){for(var n=t.return;n!==null&&(Jf(n)&&uy(t.stateNode,n.stateNode),!Qf(n));)n=n.return}function Qf(t){return t.tag===5||t.tag===3||t.tag===27}function Jf(t){return t&&t.tag===7&&t.stateNode!==null}function $f(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){Ye(t,t.return,l)}}function td(t,n,a){try{var s=t.stateNode;XM(s,t.type,a,n),s[Un]=n}catch(l){Ye(t,t.return,l)}}function o0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ir(t.type)||t.tag===4}function ed(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||o0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ir(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function nd(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ki)),hu(t,s),le=!0;else if(l!==4&&(l===27&&(hu(t,s),s=null,ir(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(nd(t,n,a,s),t=t.sibling;t!==null;)nd(t,n,a,s),t=t.sibling}function pu(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),hu(t,s),le=!0;else if(l!==4&&(l===27&&(hu(t,s),s=null,ir(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(pu(t,n,a,s),t=t.sibling;t!==null;)pu(t,n,a,s),t=t.sibling}function l0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Fn(n,s,a),n[yn]=t,n[Un]=a}catch(c){Ye(t,t.return,c)}}var mu=!1,li=null;function u0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(mu=!0)}var Yi=null;function c0(){var t=Yi;return Yi=null,t}var Jn=0;function Es(t,n,a,s,l){return Jn=0,f0(t.child,n,a,s,l)}function f0(t,n,a,s,l){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(s!==null){var A=zd(g);s.push(A),A.view&&(c=!0)}else c||zd(g).view&&(c=!0);mu=!0,c_(g,Jn===0?n:n+"_"+Jn,a),Jn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||f0(t.child,n,a,s,l)&&(c=!0));t=t.sibling}return c}function Zi(t,n){for(;t!==null;)t.tag===5?f_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Zi(t.child,n)),t=t.sibling}function gu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(gu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=da(n.default,n.share),n!=="none"&&(Es(t,a,n,null,!1)||Zi(t.child,!1))}t=t.sibling}}function id(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=fa(s,a),c=da(s.default,a.paired?s.share:s.enter);c!=="none"?Es(t,l,c,null,!1)?(gu(t),a.paired||n||Ds(t,s.onEnter)):Zi(t.child,!1):gu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)id(t,n),t=t.sibling;else gu(t)}function ad(t){if(li!==null&&li.size!==0){var n=li;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var c=da(a.default,a.share);if(c!=="none"&&(Es(t,s,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Ds(t,a.onShare)):Zi(t.child,!1)),n.delete(s),n.size===0)break}}}ad(t)}t=t.sibling}}}function rd(t){if(t.tag===30){var n=t.memoizedProps,a=fa(n,t.stateNode),s=li!==null?li.get(a):void 0,l=da(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(Es(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,li.delete(a),Ds(t,n.onShare)):Ds(t,n.onExit):Zi(t.child,!1)),li!==null&&ad(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)rd(t),t=t.sibling;else li!==null&&ad(t)}function d0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=fa(n,t.stateNode);n=da(n.default,n.update),t.flags&=-5,n!=="none"&&Es(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&d0(t);t=t.sibling}}function sd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Zi(t.child,!1))}sd(t)}t=t.sibling}}function _u(t){if(t.tag===30)t.stateNode.paired=null,Zi(t.child,!1),sd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)_u(t),t=t.sibling;else sd(t)}function h0(t){for(t=t.child;t!==null;)t.tag===30?Zi(t.child,!1):(t.subtreeFlags&33554432)!==0&&h0(t),t=t.sibling}function od(t,n,a,s,l,c,g){for(var A=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(c!==null&&Jn<c.length){var Q=c[Jn],ut=zd(F);(Q.view||ut.view)&&(A=!0);var St;if(St=(t.flags&4)===0)if(ut.clip)St=!0;else{St=Q.rect;var Z=ut.rect;St=St.y!==Z.y||St.x!==Z.x||St.height!==Z.height||St.width!==Z.width}St&&(t.flags|=4),ut.abs?ut=!Q.abs:(Q=Q.rect,ut=ut.rect,ut=Q.height!==ut.height||Q.width!==ut.width),ut&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&c_(F,Jn===0?a:a+"_"+Jn,l),A&&(t.flags&4)!==0||(Yi===null&&(Yi=[]),Yi.push(F,Jn===0?s:s+"_"+Jn,n.memoizedProps)),Jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:od(t,n.child,a,s,l,c,g)&&(A=!0));n=n.sibling}return A}function p0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=fa(a,s),c=da(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,s=t;var A=t.child;Jn=0,l=od(s,A,l,l,c,g,!1),(t.flags&4)!==0&&l&&Ds(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&p0(t);t=t.sibling}}var wn=!1,ke=!1,ji=!1,ld=!1,m0=typeof WeakSet=="function"?WeakSet:Set,Nn=null,Ki=!1,ko=!1,vu=!1,ud=!1;function xM(t,n,a){if(t=t.containerInfo,Od=Gs,t=xm(t),Zc(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{s.nodeType,g.nodeType}catch{s=null;break t}var A=0,F=-1,Q=-1,ut=0,St=0,Z=t,ot=null;e:for(;;){for(var zt;Z!==s||c!==0&&Z.nodeType!==3||(F=A+c),Z!==g||l!==0&&Z.nodeType!==3||(Q=A+l),Z.nodeType===3&&(A+=Z.nodeValue.length),(zt=Z.firstChild)!==null;)ot=Z,Z=zt;for(;;){if(Z===t)break e;if(ot===s&&++ut===c&&(F=A),ot===g&&++St===l&&(Q=A),(zt=Z.nextSibling)!==null)break;Z=ot,ot=Z.parentNode}Z=zt}s=F===-1||Q===-1?null:{start:F,end:Q}}else s=null}s=s||{start:0,end:0}}else s=null;for(Pd={focusedElem:t,selectionRange:s},Gs=!1,a=(a&335544064)===a,Nn=n,n=a?9270:1024;Nn!==null;){if(t=Nn,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&rd(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&u0(t),xu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&rd(s),xu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&u0(t),xu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Nn=s):(a&&d0(t),xu(a))}}li=null}function xu(t){for(;Nn!==null;){var n=Nn,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var g=Fr(n.type,l);a=c.getSnapshotBeforeUpdate(g,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(A){Ye(n,n.return,A)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Vd(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Vd(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=fa(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=da(l.default,l.update),l!=="none"&&Es(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Nn=s;break}Nn=n.return}}function g0(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Qi(t,a),s&4&&Go(5,a);break;case 1:if(Qi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Ye(a,a.return,g)}else{var l=Fr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Ye(a,a.return,g)}}s&64&&a0(a),s&512&&Wi(a,a.return);break;case 3:if(Qi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Ym(t,n)}catch(g){Ye(a,a.return,g)}}break;case 27:n===null&&s&4&&l0(a);case 26:case 5:Qi(t,a),n===null&&s&4&&$f(a),s&512&&Wi(a,a.return);break;case 12:Qi(t,a);break;case 31:Qi(t,a),s&4&&S0(t,a);break;case 13:Qi(t,a),s&4&&M0(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=DM.bind(null,a),dy(t,a))));break;case 22:if(s=a.memoizedState!==null||wn,!s){var c=n!==null&&n.memoizedState!==null||ke;n=wn,l=ke,wn=s,(ke=c)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Oi(t,a,s)):Qi(t,a),wn=n,ke=l}break;case 30:Qi(t,a),s&512&&Wi(a,a.return);break;case 7:s&512&&Wi(a,a.return);default:Qi(t,a)}}function cd(t,n){for(t=t.child;t!==null;)_0(t,n),t=t.sibling}function _0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(F){Ye(t,t.return,F)}fd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,le=!0}catch(F){Ye(t,t.return,F)}break;case 18:try{var A=t.stateNode;n?u_(A,!0):u_(t.stateNode,!1)}catch(F){Ye(t,t.return,F)}break;case 22:case 23:t.memoizedState===null&&cd(t,n);break;default:cd(t,n)}}function fd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:_0(a,s);break t;case 22:a.memoizedState===null&&fd(a,s);break t;default:fd(a,s)}}t=t.sibling}}function v0(t){var n=t.alternate;n!==null&&(t.alternate=null,v0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Lt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var nn=null,$n=!1;function Ui(t,n,a){for(a=a.child;a!==null;)x0(t,n,a),a=a.sibling}function x0(t,n,a){if(ie&&typeof ie.onCommitFiberUnmount=="function")try{ie.onCommitFiberUnmount(Kt,a)}catch{}switch(a.tag){case 26:ke||In(a,n),Ui(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ke&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ke||In(a,n),Vo(a);var s=nn,l=$n;ir(a.type)&&(nn=a.stateNode,$n=!1),Ui(t,n,a),E_(a.stateNode,a.type,a.memoizedProps),nn=s,$n=l;break;case 5:ke||In(a,n),Vo(a);case 6:if(a.tag===6&&Vo(a),s=nn,l=$n,nn=null,Ui(t,n,a),nn=s,$n=l,nn!==null)if($n)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(a.stateNode),le=!0}catch(c){Ye(a,n,c)}else try{nn.removeChild(a.stateNode),le=!0}catch(c){Ye(a,n,c)}break;case 18:nn!==null&&($n?(t=nn,l_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Vs(t)):l_(nn,a.stateNode));break;case 4:s=nn,l=$n,nn=a.stateNode.containerInfo,$n=!0,Ui(t,n,a),nn=s,$n=l;break;case 0:case 11:case 14:case 15:Ka(2,a,n),ke||Ka(4,a,n),Ui(t,n,a);break;case 1:ke||(In(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&r0(a,n,s)),Ui(t,n,a);break;case 21:Ui(t,n,a);break;case 22:ke=(s=ke)||a.memoizedState!==null,Ui(t,n,a),ke=s;break;case 30:In(a,n),Ui(t,n,a);break;case 7:ke||In(a,n),Ui(t,n,a);break;default:Ui(t,n,a)}}function S0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Vs(t)}catch(a){Ye(n,n.return,a)}}}function M0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Vs(t)}catch(a){Ye(n,n.return,a)}}function SM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new m0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new m0),n;default:throw Error(r(435,t.tag))}}function Su(t,n){var a=SM(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=UM.bind(null,t,s);s.then(l,l)}})}function Wn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l],g=t,A=n,F=A;t:for(;F!==null;){switch(F.tag){case 27:if(ir(F.type)){nn=F.stateNode,$n=!1;break t}break;case 5:nn=F.stateNode,$n=!1;break t;case 3:case 4:nn=F.stateNode.containerInfo,$n=!0;break t}F=F.return}if(nn===null)throw Error(r(160));x0(g,A,c),nn=null,$n=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)y0(n,t,a),n=n.sibling}var Li=null;function y0(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var g=s[c];g.ref.impl=g.nextImpl}Wn(n,t,a),Yn(t),l&4&&(Ka(3,t,t.return),Go(3,t),Ka(5,t,t.return));break;case 1:Wn(n,t,a),Yn(t),l&512&&(ke||s===null||In(s,s.return)),l&64&&wn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Li,Wn(n,t,a),Yn(t),l&512&&(ke||s===null||In(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(wn)t.stateNode=r_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Ut]||s[yn]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Fn(s,n,a),s[yn]=t,Ft(s),n=s;break t;case"link":if(c=w_("link","href",l).get(n+(a.href||""))){for(g=0;g<c.length;g++)if(s=c[g],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(g,1);break e}}s=l.createElement(n),Fn(s,n,a),l.head.appendChild(s);break;case"meta":if(c=w_("meta","content",l).get(n+(a.content||""))){for(g=0;g<c.length;g++)if(s=c[g],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(g,1);break e}}s=l.createElement(n),Fn(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[yn]=t,Ft(s),n=s}t.stateNode=n}else wn||jd(c,t.type,t.stateNode);else t.stateNode=C_(c,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||ke||n.parentNode.removeChild(n)):l.count--,a===null?wn||jd(c,t.type,t.stateNode):C_(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&td(t,t.memoizedProps,s.memoizedProps);break;case 27:Wn(n,t,a),Yn(t),l&512&&(ke||s===null||In(s,s.return)),s!==null&&l&4&&td(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=ji,ji=!1,Wn(n,t,a),ji=c,Yn(t),l&512&&(ke||s===null||In(s,s.return)),t.flags&32){n=t.stateNode;try{rs(n,""),le=!0}catch(ut){Ye(t,t.return,ut)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,td(t,n,s!==null?s.memoizedProps:n)),l&1024&&(ld=!0);break;case 6:if(Wn(n,t,a),Yn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,le=!0}catch(ut){Ye(t,t.return,ut)}}break;case 3:if(le=!1,Pu=null,c=Li,Li=Jo(n.containerInfo),Wn(n,t,a),Li=c,Yn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Vs(n.containerInfo)}catch(ut){Ye(t,t.return,ut)}ld&&(ld=!1,E0(t)),le=!1;break;case 4:l=ji,ji=wn,s=yr(),c=Li,Li=Jo(t.stateNode.containerInfo),Wn(n,t,a),Yn(t),Li=c,le&&ko&&(vu=!0),le=s,ji=l;break;case 12:Wn(n,t,a),Yn(t);break;case 31:Wn(n,t,a),Yn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Su(t,n)));break;case 13:Wn(n,t,a),Yn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Eu=dt()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Su(t,n)));break;case 22:c=t.memoizedState!==null,g=s!==null&&s.memoizedState!==null;var A=wn,F=ke,Q=ji;wn=A||c,ji=Q||c,ke=F||g,Wn(n,t,a),ke=F,ji=Q,wn=A,Yn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||g||wn||ke||(n=g||ke,a=wn,s=ke,wn=c||wn,ke=n,Qa(t,2),wn=a,ke=s),!c&&ji||cd(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Su(t,a))));break;case 19:Wn(n,t,a),Yn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Su(t,n)));break;case 30:l&512&&(ke||s===null||In(s,s.return)),l=yr(),c=ko,g=(a&335544064)===a,A=t.memoizedProps,ko=g&&da(A.default,A.update)!=="none",Wn(n,t,a),Yn(t),g&&s!==null&&le&&(t.flags|=4),ko=c,le=l;break;case 21:break;case 7:l&512&&(ke||s===null||In(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Wn(n,t,a),Yn(t)}}function Yn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(o0(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(Jf(l)){var c=l.stateNode;s===null?s=[c]:s.push(c)}if(Qf(l))break;l=l.return}var g=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var A=a.stateNode,F=ed(t);pu(t,F,A,g);break;case 5:var Q=a.stateNode;a.flags&32&&(rs(Q,""),a.flags&=-33);var ut=ed(t);pu(t,ut,Q,g);break;case 3:case 4:var St=a.stateNode.containerInfo,Z=ed(t);nd(t,Z,St,g);break;default:throw Error(r(161))}}catch(ot){Ye(t,t.return,ot)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function E0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;E0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gs=!0,n.reset(),Gs=!1),t=t.sibling}}function Ts(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)T0(n,t),n=n.sibling;else p0(n)}function T0(t,n){var a=t.alternate;if(a===null)id(t,!1);else switch(t.tag){case 3:if(ud=Ki=!1,c0(),Ts(n,t),!Ki&&!vu){if(t=Yi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];f_(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ud=!0}Yi=null;break;case 5:Ts(n,t);break;case 4:s=Ki,Ki=!1,Ts(n,t),Ki&&(vu=!0),Ki=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?id(t,!1):Ts(n,t));break;case 30:s=Ki,l=c0(),Ki=!1,Ts(n,t),Ki&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;n=fa(c,g),g=fa(a.memoizedProps,g);var A=da(c.default,c.update);A==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Jn=0,n=od(t,a,n,g,A,c,!0),Jn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ds(t,t.memoizedProps.onUpdate),Yi=l):l!==null&&(l.push.apply(l,Yi),Yi=l),Ki=(t.flags&32)!==0?!0:s;break;default:Ts(n,t)}}function Qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)g0(t,n.alternate,n),n=n.sibling}function Qa(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Ka(4,a,a.return),Qa(a,s);break;case 1:In(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&r0(a,a.return,l),Qa(a,s);break;case 27:(s&2)!==0&&E_(a.stateNode,a.type,a.memoizedProps);case 5:In(a,a.return),a.tag!==5&&a.tag!==27||Vo(a),Qa(a,s);break;case 6:Vo(a);break;case 26:In(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||ke||l.parentNode.removeChild(l),Qa(a,s);break;case 22:a.memoizedState===null&&Qa(a,s);break;case 30:In(a,a.return),Qa(a,s);break;case 7:In(a,a.return);default:Qa(a,s)}t=t.sibling}}function Oi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,c=n,g=c.flags,A=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Oi(l,c,a),Go(4,c);break;case 1:if(Oi(l,c,a),s=c,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(ut){Ye(s,s.return,ut)}if(s=c,l=s.updateQueue,l!==null){var F=s.stateNode;try{var Q=l.shared.hiddenCallbacks;if(Q!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Q.length;l++)Wm(Q[l],F)}catch(ut){Ye(s,s.return,ut)}}A&&g&64&&a0(c),Wi(c,c.return);break;case 27:(a&2)!==0&&l0(c);case 5:c.tag!==5&&c.tag!==27||s0(c),Oi(l,c,a),A&&s===null&&g&4&&$f(c),Wi(c,c.return);break;case 6:s0(c);break;case 26:F=c.stateNode,c.memoizedState!==null||F===null||wn||jd(Jo(F.ownerDocument),c.type,F),Oi(l,c,a),A&&s===null&&g&4&&$f(c),Wi(c,c.return);break;case 12:Oi(l,c,a);break;case 31:Oi(l,c,a),A&&g&4&&S0(l,c);break;case 13:Oi(l,c,a),A&&g&4&&M0(l,c);break;case 22:c.memoizedState===null&&Oi(l,c,a),Wi(c,c.return);break;case 30:Oi(l,c,a),Wi(c,c.return);break;case 7:Wi(c,c.return);default:Oi(l,c,a)}n=n.sibling}}function dd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Co(a))}function hd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Co(t))}function Ti(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)b0(t,n,a,s),n=n.sibling;else l&&h0(n)}function b0(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&_u(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Ti(t,n,a,s),c&2048&&Go(9,n);break;case 1:Ti(t,n,a,s);break;case 3:Ti(t,n,a,s),l&&ud&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Co(c)));break;case 12:if(c&2048){Ti(t,n,a,s),c=n.stateNode;try{var g=n.memoizedProps,A=g.id,F=g.onPostCommit;typeof F=="function"&&F(A,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Q){Ye(n,n.return,Q)}}else Ti(t,n,a,s);break;case 31:Ti(t,n,a,s);break;case 13:Ti(t,n,a,s);break;case 23:break;case 22:g=n.stateNode,A=n.alternate,n.memoizedState!==null?(l&&A!==null&&A.memoizedState===null&&_u(A),g._visibility&2?Ti(t,n,a,s):Xo(t,n)):(l&&A!==null&&A.memoizedState!==null&&_u(n),g._visibility&2?Ti(t,n,a,s):(g._visibility|=2,bs(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&dd(A,n);break;case 24:Ti(t,n,a,s),c&2048&&hd(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(Zi(c.child,!0),Zi(n.child,!0))),Ti(t,n,a,s);break;default:Ti(t,n,a,s)}}function bs(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,g=n,A=a,F=s,Q=g.flags;switch(g.tag){case 0:case 11:case 15:bs(c,g,A,F,l),Go(8,g);break;case 23:break;case 22:var ut=g.stateNode;g.memoizedState!==null?ut._visibility&2?bs(c,g,A,F,l):Xo(c,g):(ut._visibility|=2,bs(c,g,A,F,l)),l&&Q&2048&&dd(g.alternate,g);break;case 24:bs(c,g,A,F,l),l&&Q&2048&&hd(g.alternate,g);break;default:bs(c,g,A,F,l)}n=n.sibling}}function Xo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:Xo(a,s),l&2048&&dd(s.alternate,s);break;case 24:Xo(a,s),l&2048&&hd(s.alternate,s);break;default:Xo(a,s)}n=n.sibling}}var Br=8192;function zr(t,n,a){if(t.subtreeFlags&Br)for(t=t.child;t!==null;)A0(t,n,a),t=t.sibling}function A0(t,n,a){switch(t.tag){case 26:zr(t,n,a),t.flags&Br&&(t.memoizedState!==null?Ay(a,Li,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&L_(a,t)));break;case 5:zr(t,n,a),t.flags&Br&&(t=t.stateNode,(n&335544128)===n&&L_(a,t));break;case 3:case 4:var s=Li;Li=Jo(t.stateNode.containerInfo),zr(t,n,a),Li=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Br,Br=16777216,zr(t,n,a),Br=s):zr(t,n,a));break;case 30:if((t.flags&Br)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,li===null&&(li=new Map),li.set(s,l)}zr(t,n,a);break;default:zr(t,n,a)}}function R0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function qo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Nn=s,w0(s,t)}R0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)C0(t),t=t.sibling}function C0(t){switch(t.tag){case 0:case 11:case 15:qo(t),t.flags&2048&&Ka(9,t,t.return);break;case 3:qo(t);break;case 12:qo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Mu(t)):qo(t);break;default:qo(t)}}function Mu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Nn=s,w0(s,t)}R0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ka(8,n,n.return),Mu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Mu(n));break;default:Mu(n)}t=t.sibling}}function w0(t,n){for(;Nn!==null;){var a=Nn;switch(a.tag){case 0:case 11:case 15:Ka(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Co(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Nn=s;else t:for(a=t;Nn!==null;){s=Nn;var l=s.sibling,c=s.return;if(v0(s),s===a){Nn=null;break t}if(l!==null){l.return=c,Nn=l;break t}Nn=c}}}var MM={getCacheForType:function(t){var n=Ln(gn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Ln(gn).controller.signal}},yM=typeof WeakMap=="function"?WeakMap:Map,Ge=0,Qe=null,ye=null,be=0,We=0,ui=null,Ja=!1,As=!1,pd=!1,Ma=0,hn=0,$a=0,Hr=0,yu=0,ci=0,Rs=0,Wo=null,ti=null,md=!1,Eu=0,N0=0,Tu=1/0,bu=null,tr=null,ln=0,Pi=null,Gr=null,Ji=0,gd=0,_d=null,D0=null,Cs=null,ws=null,Ns=null,Yo=0,Au=null;function fi(){return(Ge&2)!==0&&be!==0?be&-be:yt.T!==null?Rd():go()}function U0(){if(ci===0)if((be&536870912)===0||Se){var t=ai;ai<<=1,(ai&3932160)===0&&(ai=262144),ci=t}else ci=536870912;return t=On.current,t!==null&&(t.flags|=32),ci}function Ds(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=d_(fa(t.memoizedProps,a))),ws===null&&(ws=[]),ws.push(n.bind(null,s))}}function ei(t,n,a){(t===Qe&&(We===2||We===9)||t.cancelPendingCommit!==null)&&(Us(t,0),er(t,be,ci,!1)),Pa(t,a),((Ge&2)===0||t!==Qe)&&(t===Qe&&((Ge&2)===0&&(Hr|=a),hn===4&&er(t,be,ci,!1)),$i(t))}function L0(t,n,a){if((Ge&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Oa(t,n),l=s?bM(t,n):xd(t,n,!0),c=s;do{if(l===0){As&&!s&&er(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!EM(a)){l=xd(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var A=t;l=Wo;var F=A.current.memoizedState.isDehydrated;if(F&&(Us(A,g).flags|=256),g=xd(A,g,!1),g!==2&&g!==6){if(pd&&!F){A.errorRecoveryDisabledLanes|=c,Hr|=c,l=4;break t}c=ti,ti=l,c!==null&&(ti===null?ti=c:ti.push.apply(ti,c))}l=g}if(c=!1,l!==2)continue}}if(l===1){Us(t,0),er(t,n,0,!0);break}t:{switch(s=t,c=l,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:er(s,n,ci,!Ja);break t;case 2:ti=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=Eu+300-dt(),10<l)){if(er(s,n,ci,!Ja),$r(s,0,!0)!==0)break t;Ji=n,s.timeoutHandle=Bd(O0.bind(null,s,a,ti,bu,md,n,ci,Hr,Rs,Ja,c,"Throttled",-0,0),l);break t}O0(s,a,ti,bu,md,n,ci,Hr,Rs,Ja,c,null,-0,0)}}break}while(!0);$i(t)}function O0(t,n,a,s,l,c,g,A,F,Q,ut,St,Z,ot){t.timeoutHandle=-1;var zt=n.subtreeFlags,jt=(c&335544064)===c;if(St=null,(jt||zt&8192||(zt&16785408)===16785408)&&(St={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ki},li=null,A0(n,c,St),jt&&(zt=St,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(zt.count++,zt.waitingForViewTransition=!0,zt=el.bind(zt),jt.finished.then(zt,zt))),zt=(c&62914560)===c?Eu-dt():(c&4194048)===c?N0-dt():0,zt=Ry(St,zt),zt!==null)){Ji=c,t.cancelPendingCommit=zt(V0.bind(null,t,n,c,a,s,l,g,A,F,Q,ut,St,null,Z,ot)),er(t,c,g,!Q);return}V0(t,n,c,a,s,l,g,A,F,Q,ut,St)}function EM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],c=l.getSnapshot;l=l.value;try{if(!si(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function er(t,n,a,s){n=fo(t,n),n&=~yu,n&=~Hr,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var c=31-qt(l),g=1<<c;s[c]=-1,l&=~g}a!==0&&ho(t,a,n)}function Ru(){return(Ge&6)===0?(Zo(0),!1):!0}function vd(){if(ye!==null){if(We===0)var t=ye.return;else t=ye,ma=Cr=null,Af(t),vs=null,Do=0,t=ye;for(;t!==null;)i0(t.alternate,t),t=t.return;ye=null}}function Us(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,YM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Ji=0,vd(),Qe=t,ye=a=ha(t.current,null),be=n,We=0,ui=null,Ja=!1,As=Oa(t,n),pd=!1,Rs=ci=yu=Hr=$a=hn=0,ti=Wo=null,md=!1,Ma=fo(t,n),Pl(),a}function P0(t,n){ge=null,yt.H=su,n===_s||n===Wl?(n=Vm(),We=3):n===hf?(n=Vm(),We=4):We=n===Gf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ui=n,ye===null&&(hn=1,ou(t,Si(n,t.current)))}function I0(){var t=On.current;return t===null?!0:(be&4194048)===be?Hn===null:(be&62914560)===be||(be&536870912)!==0?t===Hn:!1}function F0(){var t=yt.H;return yt.H=su,t===null?su:t}function B0(){var t=yt.A;return yt.A=MM,t}function Cu(){hn=4,Ja||(be&4194048)!==be&&On.current!==null||(As=!0),($a&134217727)===0&&(Hr&134217727)===0||Qe===null||er(Qe,be,ci,!1)}function xd(t,n,a){var s=Ge;Ge|=2;var l=F0(),c=B0();(Qe!==t||be!==n)&&(bu=null,Us(t,n)),n=!1;var g=hn;t:do try{if(We!==0&&ye!==null){var A=ye,F=ui;switch(We){case 8:vd(),g=6;break t;case 3:case 2:case 9:case 6:On.current===null&&(n=!0);var Q=We;if(We=0,ui=null,Ls(t,A,F,Q),a&&As){g=0;break t}break;default:Q=We,We=0,ui=null,Ls(t,A,F,Q)}}TM(),g=hn;break}catch(ut){P0(t,ut)}while(!0);return n&&t.shellSuspendCounter++,ma=Cr=null,Ge=s,yt.H=l,yt.A=c,ye===null&&(Qe=null,be=0,Pl()),g}function TM(){for(;ye!==null;)z0(ye)}function bM(t,n){var a=Ge;Ge|=2;var s=F0(),l=B0();Qe!==t||be!==n?(bu=null,Tu=dt()+500,Us(t,n)):As=Oa(t,n);t:do try{if(We!==0&&ye!==null){n=ye;var c=ui;e:switch(We){case 1:We=0,ui=null,Ls(t,n,c,1);break;case 2:case 9:if(Hm(c)){We=0,ui=null,H0(n);break}n=function(){We!==2&&We!==9||Qe!==t||(We=7),$i(t)},c.then(n,n);break t;case 3:We=7;break t;case 4:We=5;break t;case 7:Hm(c)?(We=0,ui=null,H0(n)):(We=0,ui=null,Ls(t,n,c,7));break;case 5:var g=null;switch(ye.tag){case 26:g=ye.memoizedState;case 5:case 27:var A=ye;if(g?D_(g):A.stateNode.complete){We=0,ui=null;var F=A.sibling;if(F!==null)ye=F;else{var Q=A.return;Q!==null?(ye=Q,wu(Q)):ye=null}break e}}We=0,ui=null,Ls(t,n,c,5);break;case 6:We=0,ui=null,Ls(t,n,c,6);break;case 8:vd(),hn=6;break t;default:throw Error(r(462))}}AM();break}catch(ut){P0(t,ut)}while(!0);return ma=Cr=null,yt.H=s,yt.A=l,Ge=a,ye!==null?0:(Qe=null,be=0,Pl(),hn)}function AM(){for(;ye!==null&&!Nt();)z0(ye)}function z0(t){var n=e0(t.alternate,t,Ma);t.memoizedProps=t.pendingProps,n===null?wu(t):ye=n}function H0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Zg(a,n,n.pendingProps,n.type,void 0,be);break;case 11:n=Zg(a,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:Af(n);var s=n;s===Cn&&(Se?(Gl(s),s.tag===5&&s.stateNode!=null&&(Je=s.stateNode)):(Gl(s),Se=!0));default:i0(a,n),n=ye=wm(n,Ma),n=e0(a,n,Ma)}t.memoizedProps=t.pendingProps,n===null?wu(t):ye=n}function Ls(t,n,a,s){ma=Cr=null,Af(n),vs=null,Do=0;var l=n.return;try{if(hM(t,l,n,a,be)){hn=1,ou(t,Si(a,t.current)),ye=null;return}}catch(c){if(l!==null)throw ye=l,c;hn=1,ou(t,Si(a,t.current)),ye=null;return}n.flags&32768?(Se||s===1?t=!0:As||(be&536870912)!==0?t=!1:(Ja=t=!0,(s===2||s===9||s===3||s===6)&&(s=On.current,s!==null&&s.tag===13&&(s.flags|=16384))),G0(n,t)):wu(n)}function wu(t){var n=t;do{if((n.flags&32768)!==0){G0(n,Ja);return}t=n.return;var a=_M(n.alternate,n,Ma);if(a!==null){ye=a;return}if(n=n.sibling,n!==null){ye=n;return}ye=n=t}while(n!==null);hn===0&&(hn=5)}function G0(t,n){do{var a=vM(t.alternate,t);if(a!==null){a.flags&=32767,ye=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){ye=t;return}ye=t=a}while(t!==null);hn=6,ye=null}function V0(t,n,a,s,l,c,g,A,F,Q,ut,St){t.cancelPendingCommit=null;do Nu();while(ln!==0);if((Ge&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Qe&&(ye=Qe=null,be=0),Gr=n,Pi=t,Ji=a,_d=l,D0=s,RM(t,n,a,g,A,F,St)}}function RM(t,n,a,s,l,c,g){var A=n.lanes|n.childLanes;if(gd=A,A|=$c,ns(t,a,A,s,l,c),ws=null,(a&335544064)===a?(Ns=eM(t),s=10262):(Ns=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,LM(mt,function(){return Ed(),null})):(t.callbackNode=null,t.callbackPriority=0),mu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=yt.T,yt.T=null,l=Dt.p,Dt.p=2,c=Ge,Ge|=4;try{xM(t,n,a)}finally{Ge=c,Dt.p=l,yt.T=s}}ln=1,mu?Cs=$M(g,t.containerInfo,Ns,Sd,Md,wM,yd,Ed,CM):(Sd(),Md(),yd())}function CM(t){if(ln!==0){var n=Pi.onRecoverableError;n(t,{componentStack:null})}}function wM(){ln===3&&(ln=0,T0(Gr,Pi),ln=4)}function Sd(){if(ln===1){ln=0;var t=Pi,n=Gr,a=Ji,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=yt.T,yt.T=null;var l=Dt.p;Dt.p=2;var c=Ge;Ge|=4;try{ko=vu=!1,y0(n,t,a),a=Pd;var g=xm(t.containerInfo),A=a.focusedElem,F=a.selectionRange;if(g!==A&&A&&A.ownerDocument&&vm(A.ownerDocument.documentElement,A)){if(F!==null&&Zc(A)){var Q=F.start,ut=F.end;if(ut===void 0&&(ut=Q),"selectionStart"in A)A.selectionStart=Q,A.selectionEnd=Math.min(ut,A.value.length);else{var St=A.ownerDocument||document,Z=St&&St.defaultView||window;if(Z.getSelection){var ot=Z.getSelection(),zt=A.textContent.length,jt=Math.min(F.start,zt),_e=F.end===void 0?jt:Math.min(F.end,zt);!ot.extend&&jt>_e&&(g=_e,_e=jt,jt=g);var K=_m(A,jt),G=_m(A,_e);if(K&&G&&(ot.rangeCount!==1||ot.anchorNode!==K.node||ot.anchorOffset!==K.offset||ot.focusNode!==G.node||ot.focusOffset!==G.offset)){var nt=St.createRange();nt.setStart(K.node,K.offset),ot.removeAllRanges(),jt>_e?(ot.addRange(nt),ot.extend(G.node,G.offset)):(nt.setEnd(G.node,G.offset),ot.addRange(nt))}}}}for(St=[],ot=A;ot=ot.parentNode;)ot.nodeType===1&&St.push({element:ot,left:ot.scrollLeft,top:ot.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<St.length;A++){var xt=St[A];xt.element.scrollLeft=xt.left,xt.element.scrollTop=xt.top}}Gs=!!Od,Pd=Od=null}finally{Ge=c,Dt.p=l,yt.T=s}}t.current=n,ln=2}}function Md(){if(ln===2){ln=0;var t=Pi,n=Gr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=yt.T,yt.T=null;var s=Dt.p;Dt.p=2;var l=Ge;Ge|=4;try{g0(t,n.alternate,n)}finally{Ge=l,Dt.p=s,yt.T=a}}ln=3}}function yd(){if(ln===4||ln===3){ln=0;var t=Cs;Cs=null,Ot();var n=Pi,a=Gr,s=Ji,l=D0,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?ln=5:(ln=0,Gr=Pi=null,k0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(tr=null),is(s),a=a.stateNode,ie&&typeof ie.onCommitFiberRoot=="function")try{ie.onCommitFiberRoot(Kt,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=yt.T,c=Dt.p,Dt.p=2,yt.T=null;try{for(var g=n.onRecoverableError,A=0;A<l.length;A++){var F=l[A];g(F.value,{componentStack:F.stack})}}finally{yt.T=a,Dt.p=c}}if(l=ws,g=Ns,Ns=null,l!==null&&(ws=null,g===null&&(g=[]),t!==null))for(F=0;F<l.length;F++)a=(0,l[F])(g),a!==void 0&&t.finished.finally(a);(Ji&3)!==0&&Nu(),$i(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===Au?Yo++:(Yo=0,Au=n):(Yo=0,Au=null),Zo(0)}}function k0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Co(n)))}function Nu(){return Cs!==null&&(Cs.skipTransition(),Cs=null),Sd(),Md(),yd(),Ed()}function Ed(){if(ln!==5)return!1;var t=Pi,n=gd;gd=0;var a=is(Ji),s=yt.T,l=Dt.p;try{Dt.p=32>a?32:a,yt.T=null,a=_d,_d=null;var c=Pi,g=Ji;if(ln=0,Gr=Pi=null,Ji=0,(Ge&6)!==0)throw Error(r(331));var A=Ge;if(Ge|=4,C0(c.current),b0(c,c.current,g,a),Ge=A,Zo(0,!1),ie&&typeof ie.onPostCommitFiberRoot=="function")try{ie.onPostCommitFiberRoot(Kt,c)}catch{}return!0}finally{Dt.p=l,yt.T=s,k0(t,n)}}function X0(t,n,a){n=Si(a,n),n=Hf(t.stateNode,n,2),t=Wa(t,n,2),t!==null&&(Pa(t,2),$i(t))}function Ye(t,n,a){if(t.tag===3)X0(t,t,a);else for(;n!==null;){if(n.tag===3){X0(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(tr===null||!tr.has(s))){t=Si(a,t),a=Hg(2),s=Wa(n,a,2),s!==null&&(Gg(a,s,n,t),Pa(s,2),$i(s));break}}n=n.return}}function Td(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new yM;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(pd=!0,l.add(a),t=NM.bind(null,t,n,a),n.then(t,t))}function NM(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Qe===t&&(be&a)===a&&((hn===4||hn===3&&(be&62914560)===be&&300>dt()-Eu)&&(Ge&2)===0?Us(t,0):yu|=a,Rs===be&&(Rs=0)),$i(t)}function q0(t,n){n===0&&(n=ts()),t=br(t,n),t!==null&&(Pa(t,n),$i(t))}function DM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),q0(t,a)}function UM(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),q0(t,a)}function LM(t,n){return At(t,n)}var Os=null,Ps=null,bd=!1,Du=!1,Ad=!1,nr=0;function $i(t){t!==Ps&&t.next===null&&(Ps===null?Os=Ps=t:Ps=Ps.next=t),Du=!0,bd||(bd=!0,PM())}function Zo(t,n){if(!Ad&&Du){Ad=!0;do for(var a=!1,s=Os;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var c=0;else{var g=s.suspendedLanes,A=s.pingedLanes;c=(1<<31-qt(42|t)+1)-1,c&=l&~(g&~A),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,j0(s,c))}else c=be,c=$r(s,s===Qe?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||Oa(s,c)||(a=!0,j0(s,c));s=s.next}while(a);Ad=!1}}function OM(){W0()}function W0(){Du=bd=!1;var t=0;nr!==0&&WM()&&(t=nr);for(var n=dt(),a=null,s=Os;s!==null;){var l=s.next,c=Y0(s,n);c===0?(s.next=null,a===null?Os=l:a.next=l,l===null&&(Ps=a)):(a=s,(t!==0||(c&3)!==0)&&(Du=!0)),s=l}ln!==0&&ln!==5||Zo(t),nr!==0&&(nr=0)}function Y0(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-qt(c),A=1<<g,F=l[g];F===-1?((A&a)===0||(A&s)!==0)&&(l[g]=la(A,n)):F<=n&&(t.expiredLanes|=A),c&=~A}if(n=Qe,a=be,a=$r(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(We===2||We===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&vt(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Oa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&vt(s),is(a)){case 2:case 8:a=P;break;case 32:a=mt;break;case 268435456:a=Ct;break;default:a=mt}return s=Z0.bind(null,t),a=At(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&vt(s),t.callbackPriority=2,t.callbackNode=null,2}function Z0(t,n){if(ln!==0&&ln!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Nu()&&t.callbackNode!==a)return null;var s=be;return s=$r(t,t===Qe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(L0(t,s,n),Y0(t,dt()),t.callbackNode!=null&&t.callbackNode===a?Z0.bind(null,t):null)}function j0(t,n){if(Nu())return null;L0(t,n,!0)}function PM(){ZM(function(){(Ge&6)!==0?At(bt,OM):W0()})}function Rd(){if(nr===0){var t=Dr;t===0&&(t=rn,rn<<=1,(rn&261888)===0&&(rn=256)),nr=t}return nr}function K0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Rl(t)}function IM(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var c=K0((l[Un]||null).action),g=s.submitter;g&&(n=(n=g[Un]||null)?K0(n.formAction):g.getAttribute("formAction"),n!==null&&(c=n,g=null));var A=new Dl("action","action",null,s,l);t.push({event:A,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(nr!==0){var F=new FormData(l,g);Pf(a,{pending:!0,data:F,method:l.method,action:c},null,F)}}else typeof c=="function"&&(A.preventDefault(),F=new FormData(l,g),Pf(a,{pending:!0,data:F,method:l.method,action:c},c,F))},currentTarget:l}]})}}for(var Cd=0;Cd<Jc.length;Cd++){var wd=Jc[Cd],FM=wd.toLowerCase(),BM=wd[0].toUpperCase()+wd.slice(1);Di(FM,"on"+BM)}Di(ym,"onAnimationEnd"),Di(Em,"onAnimationIteration"),Di(Tm,"onAnimationStart"),Di("dblclick","onDoubleClick"),Di("focusin","onFocus"),Di("focusout","onBlur"),Di(YS,"onTransitionRun"),Di(ZS,"onTransitionStart"),Di(jS,"onTransitionCancel"),Di(bm,"onTransitionEnd"),on("onMouseEnter",["mouseout","mouseover"]),on("onMouseLeave",["mouseout","mouseover"]),on("onPointerEnter",["pointerout","pointerover"]),on("onPointerLeave",["pointerout","pointerover"]),Ce("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ce("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ce("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ce("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ce("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ce("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(jo));function Q0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var g=s.length-1;0<=g;g--){var A=s[g],F=A.instance,Q=A.currentTarget;if(A=A.listener,F!==c&&l.isPropagationStopped())break t;c=A,l.currentTarget=Q;try{c(l)}catch(ut){Ol(ut)}l.currentTarget=null,c=F}else for(g=0;g<s.length;g++){if(A=s[g],F=A.instance,Q=A.currentTarget,A=A.listener,F!==c&&l.isPropagationStopped())break t;c=A,l.currentTarget=Q;try{c(l)}catch(ut){Ol(ut)}l.currentTarget=null,c=F}}}}function Ee(t,n){var a=n[H];a===void 0&&(a=n[H]=new Set);var s=t+"__bubble";a.has(s)||(J0(n,t,2,!1),a.add(s))}function Nd(t,n,a){var s=0;n&&(s|=4),J0(a,t,s,n)}var Uu="_reactListening"+Math.random().toString(36).slice(2);function Dd(t){if(!t[Uu]){t[Uu]=!0,sn.forEach(function(a){a!=="selectionchange"&&(zM.has(a)||Nd(a,!1,t),Nd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Uu]||(n[Uu]=!0,Nd("selectionchange",!1,n))}}function J0(t,n,a,s){switch(G_(n)){case 2:var l=Dy;break;case 8:l=Uy;break;default:l=Qd}a=l.bind(null,n,a,t),l=void 0,!Bc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Ud(t,n,a,s,l){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var g=s.tag;if(g===3||g===4){var A=s.stateNode.containerInfo;if(A===l)break;if(g===4)for(g=s.return;g!==null;){var F=g.tag;if((F===3||F===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;A!==null;){if(g=Bt(A),g===null)return;if(F=g.tag,F===5||F===6||F===26||F===27){s=c=g;continue t}A=A.parentNode}}s=s.return}Jp(function(){var Q=c,ut=Ic(a),St=[];t:{var Z=Am.get(t);if(Z!==void 0){var ot=Dl,zt=t;switch(t){case"keypress":if(wl(a)===0)break t;case"keydown":case"keyup":ot=ES;break;case"focusin":zt="focus",ot=Vc;break;case"focusout":zt="blur",ot=Vc;break;case"beforeblur":case"afterblur":ot=Vc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ot=em;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ot=fS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ot=CS;break;case ym:case Em:case Tm:ot=pS;break;case bm:ot=NS;break;case"scroll":case"scrollend":ot=uS;break;case"wheel":ot=US;break;case"copy":case"cut":case"paste":ot=gS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ot=im;break;case"submit":ot=AS;break;case"toggle":case"beforetoggle":ot=OS}var jt=(n&4)!==0,_e=!jt&&(t==="scroll"||t==="scrollend"),K=jt?Z!==null?Z+"Capture":null:Z;jt=[];for(var G=Q,nt;G!==null;){var xt=G;if(nt=xt.stateNode,xt=xt.tag,xt!==5&&xt!==26&&xt!==27||nt===null||K===null||(xt=_o(G,K),xt!=null&&jt.push(Ko(G,xt,nt))),_e)break;G=G.return}0<jt.length&&(Z=new ot(Z,zt,null,a,ut),St.push({event:Z,listeners:jt}))}}if((n&7)===0){t:{if(ot=t==="mouseover"||t==="pointerover",Z=t==="mouseout"||t==="pointerout",ot&&a!==Pc&&(zt=a.relatedTarget||a.fromElement)&&(Bt(zt)||zt[R]))break t;(Z||ot)&&(zt=ut.window===ut?ut:(ot=ut.ownerDocument)?ot.defaultView||ot.parentWindow:window,Z?(ot=a.relatedTarget||a.toElement,Z=Q,ot=ot?Bt(ot):null,ot!==null&&(_e=f(ot),jt=ot.tag,ot!==_e||jt!==5&&jt!==27&&jt!==6)&&(ot=null)):(Z=null,ot=Q),Z!==ot&&(jt=em,xt="onMouseLeave",K="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(jt=im,xt="onPointerLeave",K="onPointerEnter",G="pointer"),_e=Z==null?zt:se(Z),nt=ot==null?zt:se(ot),zt=new jt(xt,G+"leave",Z,a,ut),zt.target=_e,zt.relatedTarget=nt,xt=null,Bt(ut)===Q&&(jt=new jt(K,G+"enter",ot,a,ut),jt.target=nt,jt.relatedTarget=_e,xt=jt),_e=xt,jt=Z&&ot?I(Z,ot,HM):null,Z!==null&&$0(St,zt,Z,jt,!1),ot!==null&&_e!==null&&$0(St,_e,ot,jt,!0)))}t:{if(Z=Q?se(Q):window,ot=Z.nodeName&&Z.nodeName.toLowerCase(),ot==="select"||ot==="input"&&Z.type==="file")var Wt=fm;else if(um(Z))if(dm)Wt=XS;else{Wt=VS;var Ae=GS}else ot=Z.nodeName,!ot||ot.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?Q&&Oc(Q.elementType)&&(Wt=fm):Wt=kS;if(Wt&&(Wt=Wt(t,Q))){cm(St,Wt,a,ut);break t}Ae&&Ae(t,Z,Q)}switch(Ae=Q?se(Q):window,t){case"focusin":(um(Ae)||Ae.contentEditable==="true")&&(us=Ae,jc=Q,bo=null);break;case"focusout":bo=jc=us=null;break;case"mousedown":Kc=!0;break;case"contextmenu":case"mouseup":case"dragend":Kc=!1,Sm(St,a,ut);break;case"selectionchange":if(WS)break;case"keydown":case"keyup":Sm(St,a,ut)}var te;if(Xc)t:{switch(t){case"compositionstart":var oe="onCompositionStart";break t;case"compositionend":oe="onCompositionEnd";break t;case"compositionupdate":oe="onCompositionUpdate";break t}oe=void 0}else ls?om(t,a)&&(oe="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(oe="onCompositionStart");oe&&(am&&a.locale!=="ko"&&(ls||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&ls&&(te=$p()):(Fa=ut,zc="value"in Fa?Fa.value:Fa.textContent,ls=!0)),Ae=Lu(Q,oe),0<Ae.length&&(oe=new nm(oe,t,null,a,ut),St.push({event:oe,listeners:Ae}),te?oe.data=te:(te=lm(a),te!==null&&(oe.data=te)))),(te=IS?FS(t,a):BS(t,a))&&(oe=Lu(Q,"onBeforeInput"),0<oe.length&&(Ae=new nm("onBeforeInput","beforeinput",null,a,ut),St.push({event:Ae,listeners:oe}),Ae.data=te)),IM(St,t,Q,a,ut)}Q0(St,n)})}function Ko(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Lu(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=_o(t,a),l!=null&&s.unshift(Ko(t,l,c)),l=_o(t,n),l!=null&&s.push(Ko(t,l,c))),t.tag===3)return s;t=t.return}return[]}function HM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function $0(t,n,a,s,l){for(var c=n._reactName,g=[];a!==null&&a!==s;){var A=a,F=A.alternate,Q=A.stateNode;if(A=A.tag,F!==null&&F===s)break;A!==5&&A!==26&&A!==27||Q===null||(F=Q,l?(Q=_o(a,c),Q!=null&&g.unshift(Ko(a,Q,F))):l||(Q=_o(a,c),Q!=null&&g.push(Ko(a,Q,F)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var GM=/\r\n?/g,VM=/\u0000|\uFFFD/g;function t_(t){return(typeof t=="string"?t:""+t).replace(GM,`
`).replace(VM,"")}function e_(t,n){return n=t_(n),t_(t)===n}function Ze(t,n,a,s,l,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||rs(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&rs(t,""+s);else return;break;case"className":gi(t,"class",s);break;case"tabIndex":gi(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":gi(t,a,s);break;case"style":Kp(t,s,c);return;case"data":if(n!=="object"){gi(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Rl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Ze(t,n,"name",l.name,l,null),Ze(t,n,"formEncType",l.formEncType,l,null),Ze(t,n,"formMethod",l.formMethod,l,null),Ze(t,n,"formTarget",l.formTarget,l,null)):(Ze(t,n,"encType",l.encType,l,null),Ze(t,n,"method",l.method,l,null),Ze(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Rl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=ki);return;case"onScroll":s!=null&&Ee("scroll",t);return;case"onScrollEnd":s!=null&&Ee("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Rl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Ee("beforetoggle",t),Ee("toggle",t),ri(t,"popover",s);break;case"xlinkActuate":me(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":me(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":me(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":me(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":me(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":me(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":me(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":me(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":me(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":ri(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=oS.get(a)||a,ri(t,a,s);else return}le=!0}function Ld(t,n,a,s,l,c){switch(a){case"style":Kp(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")rs(t,s);else if(typeof s=="number"||typeof s=="bigint")rs(t,""+s);else return;break;case"onScroll":s!=null&&Ee("scroll",t);return;case"onScrollEnd":s!=null&&Ee("scrollend",t);return;case"onClick":s!=null&&(t.onclick=ki);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!qe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[Un]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,l);break t}le=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):ri(t,a,s)}return}le=!0}function Fn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",t),Ee("load",t);var s=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var g=a[c];if(g!=null)switch(c){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ze(t,n,c,g,a,null)}}l&&Ze(t,n,"srcSet",a.srcSet,a,null),s&&Ze(t,n,"src",a.src,a,null);return;case"input":Ee("invalid",t);var A=c=g=l=null,F=null,Q=null;for(s in a)if(a.hasOwnProperty(s)){var ut=a[s];if(ut!=null)switch(s){case"name":l=ut;break;case"type":g=ut;break;case"checked":F=ut;break;case"defaultChecked":Q=ut;break;case"value":c=ut;break;case"defaultValue":A=ut;break;case"children":case"dangerouslySetInnerHTML":if(ut!=null)throw Error(r(137,n));break;default:Ze(t,n,s,ut,a,null)}}Wp(t,c,A,F,Q,g,l,!1);return;case"select":Ee("invalid",t),s=g=c=null;for(l in a)if(a.hasOwnProperty(l)&&(A=a[l],A!=null))switch(l){case"value":c=A;break;case"defaultValue":g=A;break;case"multiple":s=A;default:Ze(t,n,l,A,a,null)}n=c,a=g,t.multiple=!!s,n!=null?as(t,!!s,n,!1):a!=null&&as(t,!!s,a,!0);return;case"textarea":Ee("invalid",t),c=l=s=null;for(g in a)if(a.hasOwnProperty(g)&&(A=a[g],A!=null))switch(g){case"value":s=A;break;case"defaultValue":l=A;break;case"children":c=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(r(91));break;default:Ze(t,n,g,A,a,null)}Zp(t,s,l,c);return;case"option":for(F in a)if(a.hasOwnProperty(F)&&(s=a[F],s!=null))switch(F){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Ze(t,n,F,s,a,null)}return;case"dialog":Ee("beforetoggle",t),Ee("toggle",t),Ee("cancel",t),Ee("close",t);break;case"iframe":case"object":Ee("load",t);break;case"video":case"audio":for(s=0;s<jo.length;s++)Ee(jo[s],t);break;case"image":Ee("error",t),Ee("load",t);break;case"details":Ee("toggle",t);break;case"embed":case"source":case"link":Ee("error",t),Ee("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(s=a[Q],s!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ze(t,n,Q,s,a,null)}return;default:if(Oc(n)){for(ut in a)a.hasOwnProperty(ut)&&(s=a[ut],s!==void 0&&Ld(t,n,ut,s,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(s=a[A],s!=null&&Ze(t,n,A,s,a,null))}var kM={};function XM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,g=null,A=null,F=null,Q=null,ut=null;for(ot in a){var St=a[ot];if(a.hasOwnProperty(ot)&&St!=null)switch(ot){case"checked":break;case"value":break;case"defaultValue":F=St;default:s.hasOwnProperty(ot)||Ze(t,n,ot,null,s,St)}}for(var Z in s){var ot=s[Z];if(St=a[Z],s.hasOwnProperty(Z)&&(ot!=null||St!=null))switch(Z){case"type":ot!==St&&(le=!0),c=ot;break;case"name":ot!==St&&(le=!0),l=ot;break;case"checked":ot!==St&&(le=!0),Q=ot;break;case"defaultChecked":ot!==St&&(le=!0),ut=ot;break;case"value":ot!==St&&(le=!0),g=ot;break;case"defaultValue":ot!==St&&(le=!0),A=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(r(137,n));break;default:ot!==St&&Ze(t,n,Z,ot,s,St)}}Uc(t,g,A,F,Q,ut,c,l);return;case"select":ot=g=A=Z=null;for(c in a)if(F=a[c],a.hasOwnProperty(c)&&F!=null)switch(c){case"value":break;case"multiple":ot=F;default:s.hasOwnProperty(c)||Ze(t,n,c,null,s,F)}for(l in s)if(c=s[l],F=a[l],s.hasOwnProperty(l)&&(c!=null||F!=null))switch(l){case"value":c!==F&&(le=!0),Z=c;break;case"defaultValue":c!==F&&(le=!0),A=c;break;case"multiple":c!==F&&(le=!0),g=c;default:c!==F&&Ze(t,n,l,c,s,F)}n=A,a=g,s=ot,Z!=null?as(t,!!a,Z,!1):!!s!=!!a&&(n!=null?as(t,!!a,n,!0):as(t,!!a,a?[]:"",!1));return;case"textarea":ot=Z=null;for(A in a)if(l=a[A],a.hasOwnProperty(A)&&l!=null&&!s.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Ze(t,n,A,null,s,l)}for(g in s)if(l=s[g],c=a[g],s.hasOwnProperty(g)&&(l!=null||c!=null))switch(g){case"value":l!==c&&(le=!0),Z=l;break;case"defaultValue":l!==c&&(le=!0),ot=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==c&&Ze(t,n,g,l,s,c)}Yp(t,Z,ot);return;case"option":for(var zt in a)if(Z=a[zt],a.hasOwnProperty(zt)&&Z!=null&&!s.hasOwnProperty(zt))switch(zt){case"selected":t.selected=!1;break;default:Ze(t,n,zt,null,s,Z)}for(F in s)if(Z=s[F],ot=a[F],s.hasOwnProperty(F)&&Z!==ot&&(Z!=null||ot!=null))switch(F){case"selected":Z!==ot&&(le=!0),t.selected=Z&&typeof Z!="function"&&typeof Z!="symbol";break;default:Ze(t,n,F,Z,s,ot)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in a)Z=a[jt],a.hasOwnProperty(jt)&&Z!=null&&!s.hasOwnProperty(jt)&&Ze(t,n,jt,null,s,Z);for(Q in s)if(Z=s[Q],ot=a[Q],s.hasOwnProperty(Q)&&Z!==ot&&(Z!=null||ot!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(r(137,n));break;default:Ze(t,n,Q,Z,s,ot)}return;default:if(Oc(n)){for(var _e in a)Z=a[_e],a.hasOwnProperty(_e)&&Z!==void 0&&!s.hasOwnProperty(_e)&&Ld(t,n,_e,void 0,s,Z);for(ut in s)Z=s[ut],ot=a[ut],!s.hasOwnProperty(ut)||Z===ot||Z===void 0&&ot===void 0||Ld(t,n,ut,Z,s,ot);return}}for(var K in a)Z=a[K],a.hasOwnProperty(K)&&Z!=null&&!s.hasOwnProperty(K)&&Ze(t,n,K,null,s,Z);for(St in s)Z=s[St],ot=a[St],!s.hasOwnProperty(St)||Z===ot||Z==null&&ot==null||Ze(t,n,St,Z,s,ot)}function n_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function qM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],c=l.transferSize,g=l.initiatorType,A=l.duration;if(c&&A&&n_(g)){for(g=0,A=l.responseEnd,s+=1;s<a.length;s++){var F=a[s],Q=F.startTime;if(Q>A)break;var ut=F.transferSize,St=F.initiatorType;ut&&n_(St)&&(F=F.responseEnd,g+=ut*(F<A?1:(A-Q)/(F-Q)))}if(--s,n+=8*(c+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Od=null,Pd=null;function Qo(t){return t.nodeType===9?t:t.ownerDocument}function i_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function a_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function r_(t,n,a,s){return a=Qo(a).createElement(t),a[yn]=s,a[Un]=n,Fn(a,t,n),Ft(a),a}function Id(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Fd=null;function WM(){var t=window.event;return t&&t.type==="popstate"?t===Fd?!1:(Fd=t,!0):(Fd=null,!1)}var Bd=typeof setTimeout=="function"?setTimeout:void 0,YM=typeof clearTimeout=="function"?clearTimeout:void 0,s_=typeof Promise=="function"?Promise:void 0,o_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Bd,ZM=typeof queueMicrotask=="function"?queueMicrotask:typeof s_<"u"?function(t){return s_.resolve(null).then(t).catch(jM)}:Bd;function jM(t){setTimeout(function(){throw t})}function ir(t){return t==="head"}function l_(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Vs(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Wd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Wd(a);for(var c=a.firstChild;c;){var g=c.nextSibling,A=c.nodeName;c[Ut]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=g}}else a==="body"&&Wd(t.ownerDocument.body);a=l}while(a);Vs(n)}function u_(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function c_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function f_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function KM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function zd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return KM(n,a,t)}function QM(t){return t.documentElement.clientHeight}function JM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function $M(t,n,a,s,l,c,g,A,F){var Q=n.nodeType===9?n:n.ownerDocument;try{var ut=Q.startViewTransition({update:function(){var Z=Q.defaultView,ot=Z.navigation&&Z.navigation.transition,zt=Q.fonts.status;s();var jt=[];if(zt==="loaded"&&(QM(Q),Q.fonts.status==="loading"&&jt.push(Q.fonts.ready)),zt=jt.length,t!==null)for(var _e=t.suspenseyImages,K=0,G=0;G<_e.length;G++){var nt=_e[G];if(!nt.complete){var xt=nt.getBoundingClientRect();if(0<xt.bottom&&0<xt.right&&xt.top<Z.innerHeight&&xt.left<Z.innerWidth){if(K+=U_(nt),K>Iu){jt.length=zt;break}nt=new Promise(JM.bind(nt)),jt.push(nt)}}}if(0<jt.length)return Z=Promise.race([Promise.all(jt),new Promise(function(Wt){return setTimeout(Wt,500)})]).then(l,l),(ot?Promise.allSettled([ot.finished,Z]):Z).then(c,c);if(l(),ot)return ot.finished.then(c,c);c()},types:a});Q.__reactViewTransition=ut;var St=[];return ut.ready.then(function(){for(var Z=Q.documentElement.getAnimations({subtree:!0}),ot=0;ot<Z.length;ot++){var zt=Z[ot],jt=zt.effect,_e=jt.pseudoElement;if(_e!=null&&_e.startsWith("::view-transition")){St.push(zt),zt=jt.getKeyframes();for(var K=_e=void 0,G=!0,nt=0;nt<zt.length;nt++){var xt=zt[nt],Wt=xt.width;if(_e===void 0)_e=Wt;else if(_e!==Wt){G=!1;break}if(Wt=xt.height,K===void 0)K=Wt;else if(K!==Wt){G=!1;break}delete xt.width,delete xt.height,xt.transform==="none"&&delete xt.transform}G&&_e!==void 0&&K!==void 0&&(jt.setKeyframes(zt),G=getComputedStyle(jt.target,jt.pseudoElement),G.width!==_e||G.height!==K)&&(G=zt[0],G.width=_e,G.height=K,G=zt[zt.length-1],G.width=_e,G.height=K,jt.setKeyframes(zt))}}g()},function(Z){Q.__reactViewTransition===ut&&(Q.__reactViewTransition=null);try{if(typeof Z=="object"&&Z!==null)switch(Z.name){case"InvalidStateError":(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null)}Z!==null&&F(Z)}finally{s(),l(),g()}}),ut.finished.finally(function(){for(var Z=0;Z<St.length;Z++)St[Z].cancel();Q.__reactViewTransition===ut&&(Q.__reactViewTransition=null),A()}),ut}catch{return s(),l(),g(),null}}function Vr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Vr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:y({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Vr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[l])}return s},Vr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function d_(t){return{name:t,group:new Vr("group",t),imagePair:new Vr("image-pair",t),old:new Vr("old",t),new:new Vr("new",t)}}function di(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}di.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(p_(c,t,n,a)===-1){var g=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(F){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),s!==null&&(l=g.removeEventListener.bind(g,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=Is(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:l}),_(this._fragmentFiber.child,!1,ty,t,A,s)}this._eventListeners=c}};function ty(t,n,a,s){return S(t).addEventListener(n,a,s),!1}di.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=p_(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var c=l.cleanup;l=Is(l.optionsOrUseCapture),_(this._fragmentFiber.child,!1,ey,t,a,l),s.splice(n,1),c!==null&&c()}};function ey(t,n,a,s){return S(t).removeEventListener(n,a,s),!1}function Is(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function h_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function p_(t,n,a,s){if(t.length===0)return-1;s=h_(s);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&h_(c.optionsOrUseCapture)===s)return l}return-1}di.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];s.addEventListener(c.type,c.attachedListener,Is(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],s.removeEventListener(c.type,c.attachedListener,Is(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},di.prototype.focus=function(t){_(this._fragmentFiber.child,!0,m_,t,void 0,void 0)};function m_(t,n){return t.tag===6?!1:(t=S(t),hy(t,n))}di.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,Hd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!m_(n[a],t);a--);};function Hd(t,n){return n.push(t),!1}di.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=S(t),t=Qo(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,ny,t,void 0,void 0))};function ny(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}di.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,iy,t,void 0,void 0)};function iy(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}di.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,ay,t,void 0,void 0);for(var a=n=0;a<Ii.length;a++){var s=Ii[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Ii[n++]=s}Ii.length=n}};function ay(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Ii=[],Gd=!1;function ry(t,n,a){Ii.push({fragmentInstance:t,observer:n,instance:a}),Gd||(Gd=!0,py(function(){Gd=!1;var s=Ii;Ii=[];for(var l=0;l<s.length;l++){var c=s[l];c.observer.unobserve(c.instance)}}))}di.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,sy,t,void 0,void 0),t};function sy(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}di.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},di.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,Hd,a,void 0,void 0);var s=S(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),l=S(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),A=l.compareDocumentPosition(t),F=g&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=s&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&l===t||F||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||oy(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function oy(t,n,a,s,l){var c=Bt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=x(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=I(a,c,z),n===null?n=!1:(_(n,!0,B,c,a),c=E,E=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=I(s,c,z),n===null?n=!1:(_(n,!0,U,c,s),c=E,D=E=null,n=c!==null)),n):!1}function g_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}di.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];_(this._fragmentFiber.child,!1,Hd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=b(this._fragmentFiber);if(s=a?s[1]||s[0]||x(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=S(s),g_(t,a);return}if(s=S(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=S(l),g_(l,a)):S(l).scrollIntoView(t),s+=a?-1:1}};function ly(t,n){return t=S(t),__(t,n),!1}function __(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function v_(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,Is(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var g=0,A=0;A<Ii.length;A++){var F=Ii[A];(F.fragmentInstance!==n||F.observer!==c||F.instance!==t)&&(Ii[g++]=F)}Ii.length=g,c.observe(t)}),__(t,n))}function uy(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,Is(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?ry(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Vd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Vd(a),Lt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function cy(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ut])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=bi(t.nextSibling),t===null)break}return null}function fy(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=bi(t.nextSibling),t===null))return null;return t}function x_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=bi(t.nextSibling),t===null))return null;return t}function kd(t){return t.data==="$?"||t.data==="$~"}function Xd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function dy(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function bi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var qd=null;function S_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return bi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function M_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function hy(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function py(t){o_(function(){o_(function(n){return t(n)})})}function y_(t,n,a){switch(n=Qo(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function E_(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&Ze(t,n,s,null,kM,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ki&&(t.onclick=null),Lt(t)}function Wd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Lt(t)}var Ai=new Map,T_=new Set;function Jo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ya=Dt.d;Dt.d={f:my,r:gy,D:_y,C:vy,L:xy,m:Sy,X:yy,S:My,M:Ey};function my(){var t=ya.f(),n=Ru();return t||n}function gy(t){var n=Yt(t);n!==null&&n.tag===5&&n.type==="form"?Ag(n):ya.r(t)}var Fs=typeof document>"u"?null:document;function b_(t,n,a){var s=Fs;if(s&&typeof n=="string"&&n){var l=vi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),T_.has(l)||(T_.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Fn(n,"link",t),Ft(n),s.head.appendChild(n)))}}function _y(t){ya.D(t),b_("dns-prefetch",t,null)}function vy(t,n){ya.C(t,n),b_("preconnect",t,n)}function xy(t,n,a){ya.L(t,n,a);var s=Fs;if(s&&t&&n){var l='link[rel="preload"][as="'+vi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+vi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+vi(a.imageSizes)+'"]')):l+='[href="'+vi(t)+'"]';var c=l;switch(n){case"style":c=Bs(t);break;case"script":c=zs(t)}if(!(Ai.has(c)||(t=y({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ai.set(c,t),s.querySelector(l)!==null||n==="style"&&s.querySelector($o(c))||n==="script"&&s.querySelector(tl(c))))){var g=s.createElement("link");Fn(g,"link",t),n==="style"&&(g[Xt]=!0,g.onload=g.onerror=function(){xe(g)}),Ft(g),s.head.appendChild(g)}}}function Sy(t,n){ya.m(t,n);var a=Fs;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+vi(s)+'"][href="'+vi(t)+'"]',c=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=zs(t)}if(!Ai.has(c)&&(t=y({rel:"modulepreload",href:t},n),Ai.set(c,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(tl(c)))return}s=a.createElement("link"),Fn(s,"link",t),Ft(s),a.head.appendChild(s)}}}function My(t,n,a){ya.S(t,n,a);var s=Fs;if(s&&t){var l=pe(s).hoistableStyles,c=Bs(t);n=n||"default";var g=l.get(c);if(!g){var A={loading:0,preload:null};if(g=s.querySelector($o(c)))A.loading=5;else{t=y({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ai.get(c))&&Yd(t,a);var F=g=s.createElement("link");Ft(F),Fn(F,"link",t),F._p=new Promise(function(Q,ut){F.onload=Q,F.onerror=ut}),F.addEventListener("load",function(){A.loading|=1}),F.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Ou(g,n,s)}g={type:"stylesheet",instance:g,count:1,state:A},l.set(c,g)}}}function yy(t,n){ya.X(t,n);var a=Fs;if(a&&t){var s=pe(a).hoistableScripts,l=zs(t),c=s.get(l);c||(c=a.querySelector(tl(l)),c||(t=y({src:t,async:!0},n),(n=Ai.get(l))&&Zd(t,n),c=a.createElement("script"),Ft(c),Fn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function Ey(t,n){ya.M(t,n);var a=Fs;if(a&&t){var s=pe(a).hoistableScripts,l=zs(t),c=s.get(l);c||(c=a.querySelector(tl(l)),c||(t=y({src:t,async:!0,type:"module"},n),(n=Ai.get(l))&&Zd(t,n),c=a.createElement("script"),Ft(c),Fn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function A_(t,n,a,s){var l=(l=an.current)?Jo(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Bs(a.href),n=pe(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Bs(a.href);var c=pe(l).hoistableStyles,g=c.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=l.querySelector($o(t)))?c._p||(g.instance=c,g.state.loading=5):(c=Ai.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ai.set(t,c)),Ty(l,t,c,g.state))),n&&s===null)throw Error(r(528,""));return g}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=zs(a),n=pe(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Bs(t){return'href="'+vi(t)+'"'}function $o(t){return'link[rel="stylesheet"]['+t+"]"}function R_(t){return y({},t,{"data-precedence":t.precedence,precedence:null})}function Ty(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Xt]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Xt]=!0,n.onload=n.onerror=xe.bind(null,n),Fn(n,"link",a),Ft(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function zs(t){return'[src="'+vi(t)+'"]'}function tl(t){return"script[async]"+t}function C_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+vi(a.href)+'"]');if(s)return n.instance=s,Ft(s),s;var l=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Ft(s),Fn(s,"style",l),Ou(s,a.precedence,t),n.instance=s;case"stylesheet":l=Bs(a.href);var c=t.querySelector($o(l));if(c)return n.state.loading|=4,n.instance=c,Ft(c),c;s=R_(a),(l=Ai.get(l))&&Yd(s,l),c=(t.ownerDocument||t).createElement("link"),Ft(c);var g=c;return g._p=new Promise(function(A,F){g.onload=A,g.onerror=F}),Fn(c,"link",s),n.state.loading|=4,Ou(c,a.precedence,t),n.instance=c;case"script":return c=zs(a.src),(l=t.querySelector(tl(c)))?(n.instance=l,Ft(l),l):(s=a,(l=Ai.get(c))&&(s=y({},a),Zd(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ft(l),Fn(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Ou(s,a.precedence,t));return n.instance}function Ou(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,c=l,g=0;g<s.length;g++){var A=s[g];if(A.dataset.precedence===n)c=A;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Yd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Zd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Pu=null;function w_(t,n,a){if(Pu===null){var s=new Map,l=Pu=new Map;l.set(a,s)}else l=Pu,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[Ut]||c[yn]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(n)||"";g=t+g;var A=s.get(g);A?A.push(c):s.set(g,[c])}}return s}function jd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function by(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function N_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function D_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function U_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function L_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=U_(n),t.suspenseyImages.push(n)),t=Cy.bind(t),n.decode().then(t,t))}function Ay(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Bs(s.href),c=n.querySelector($o(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=el.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Ft(c);return}c=n.ownerDocument||n,s=R_(s),(l=Ai.get(l))&&Yd(s,l),c=c.createElement("link"),Ft(c);var g=c;g._p=new Promise(function(A,F){g.onload=A,g.onerror=F}),Fn(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=el.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Iu=0;function Ry(t,n){return t.stylesheets&&t.count===0&&Bu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Bu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Iu===0&&(Iu=62500*qM());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Bu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Iu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function O_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Bu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function el(){this.count--,O_(this)}function Cy(){this.imgCount--,O_(this)}var Fu=null;function Bu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Fu=new Map,n.forEach(wy,t),Fu=null,el.call(t))}function wy(t,n){if(!(n.state.loading&4)){var a=Fu.get(t);if(a)var s=a.get(null);else{a=new Map,Fu.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var g=l[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),s=g)}s&&a.set(null,s)}l=n.instance,g=l.getAttribute("data-precedence"),c=a.get(g)||s,c===s&&a.set(null,l),a.set(g,l),this.count++,s=el.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Hs={$$typeof:it,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function Ny(t,n,a,s,l,c,g,A,F){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=es(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=es(0),this.hiddenUpdates=es(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function P_(t,n,a,s,l,c,g,A,F,Q,ut,St){return t=new Ny(t,n,a,g,F,Q,ut,St,A),n=1,c===!0&&(n|=24),c=Qn(3,null,null,n),t.current=c,c.stateNode=t,n=cf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},pf(c),t}function I_(t){return t?(t=ds,t):ds}function F_(t,n,a,s,l,c){l=I_(l),s.context===null?s.context=l:s.pendingContext=l,s=qa(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=Wa(t,s,n),a!==null&&(ei(a,t,n),Uo(a,t,n))}function B_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Kd(t,n){B_(t,n),(t=t.alternate)&&B_(t,n)}function z_(t){if(t.tag===13||t.tag===31){var n=br(t,67108864);n!==null&&ei(n,t,67108864),Kd(t,67108864)}}function H_(t){if(t.tag===13||t.tag===31){var n=fi();n=mo(n);var a=br(t,n);a!==null&&ei(a,t,n),Kd(t,n)}}var Gs=!0;function Dy(t,n,a,s){var l=yt.T;yt.T=null;var c=Dt.p;try{Dt.p=2,Qd(t,n,a,s)}finally{Dt.p=c,yt.T=l}}function Uy(t,n,a,s){var l=yt.T;yt.T=null;var c=Dt.p;try{Dt.p=8,Qd(t,n,a,s)}finally{Dt.p=c,yt.T=l}}function Qd(t,n,a,s){if(Gs){var l=Jd(s);if(l===null)Ud(t,n,s,zu,a),V_(t,s);else if(Oy(l,t,n,a,s))s.stopPropagation();else if(V_(t,s),n&4&&-1<Ly.indexOf(t)){for(;l!==null;){var c=Yt(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=wi(c.pendingLanes);if(g!==0){var A=c;for(A.pendingLanes|=2,A.entangledLanes|=2;g;){var F=1<<31-qt(g);A.entanglements[1]|=F,g&=~F}$i(c),(Ge&6)===0&&(Tu=dt()+500,Zo(0))}}break;case 31:case 13:A=br(c,2),A!==null&&ei(A,c,2),Ru(),Kd(c,2)}if(c=Jd(s),c===null&&Ud(t,n,s,zu,a),c===l)break;l=c}l!==null&&s.stopPropagation()}else Ud(t,n,s,null,a)}}function Jd(t){return t=Ic(t),$d(t)}var zu=null;function $d(t){if(zu=null,t=Bt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return zu=t,null}function G_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(j()){case bt:return 2;case P:return 8;case mt:case gt:return 32;case Ct:return 268435456;default:return 32}default:return 32}}var th=!1,ar=null,rr=null,sr=null,nl=new Map,il=new Map,or=[],Ly="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function V_(t,n){switch(t){case"focusin":case"focusout":ar=null;break;case"dragenter":case"dragleave":rr=null;break;case"mouseover":case"mouseout":sr=null;break;case"pointerover":case"pointerout":nl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":il.delete(n.pointerId)}}function al(t,n,a,s,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[l]},n!==null&&(n=Yt(n),n!==null&&z_(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function Oy(t,n,a,s,l){switch(n){case"focusin":return ar=al(ar,t,n,a,s,l),!0;case"dragenter":return rr=al(rr,t,n,a,s,l),!0;case"mouseover":return sr=al(sr,t,n,a,s,l),!0;case"pointerover":var c=l.pointerId;return nl.set(c,al(nl.get(c)||null,t,n,a,s,l)),!0;case"gotpointercapture":return c=l.pointerId,il.set(c,al(il.get(c)||null,t,n,a,s,l)),!0}return!1}function k_(t){var n=Bt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,bl(t.priority,function(){H_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,bl(t.priority,function(){H_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Hu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Jd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Pc=s,a.target.dispatchEvent(s),Pc=null}else return n=Yt(a),n!==null&&z_(n),t.blockedOn=a,!1;n.shift()}return!0}function X_(t,n,a){Hu(t)&&a.delete(n)}function Py(){th=!1,ar!==null&&Hu(ar)&&(ar=null),rr!==null&&Hu(rr)&&(rr=null),sr!==null&&Hu(sr)&&(sr=null),nl.forEach(X_),il.forEach(X_)}function Gu(t,n){t.blockedOn===n&&(t.blockedOn=null,th||(th=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Py)))}var Vu=null;function q_(t){Vu!==t&&(Vu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Vu===t&&(Vu=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if($d(s||a)===null)continue;break}var c=Yt(a);c!==null&&(t.splice(n,3),n-=3,Pf(c,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Vs(t){function n(F){return Gu(F,t)}ar!==null&&Gu(ar,t),rr!==null&&Gu(rr,t),sr!==null&&Gu(sr,t),nl.forEach(n),il.forEach(n);for(var a=0;a<or.length;a++){var s=or[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<or.length&&(a=or[0],a.blockedOn===null);)k_(a),a.blockedOn===null&&or.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],c=a[s+1],g=l[Un]||null;if(typeof c=="function")g||q_(a);else if(g){var A=null;if(c&&c.hasAttribute("formAction")){if(l=c,g=c[Un]||null)A=g.formAction;else if($d(l)!==null)continue}else A=g.action;typeof A=="function"?a[s+1]=A:(a.splice(s,3),s-=3),q_(a)}}}function W_(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function eh(t){this._internalRoot=t}ku.prototype.render=eh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=fi();F_(a,s,t,n,null,null)},ku.prototype.unmount=eh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;F_(t.current,2,null,t,null,null),Ru(),n[R]=null}};function ku(t){this._internalRoot=t}ku.prototype.unstable_scheduleHydration=function(t){if(t){var n=go();t={blockedOn:null,target:t,priority:n};for(var a=0;a<or.length&&n!==0&&n<or[a].priority;a++);or.splice(a,0,t),a===0&&k_(t)}};var Y_=e.version;if(Y_!=="19.3.1")throw Error(r(527,Y_,"19.3.1"));Dt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var Iy={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:yt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xu.isDisabled&&Xu.supportsFiber)try{Kt=Xu.inject(Iy),ie=Xu}catch{}}return sl.createRoot=function(t,n){if(!u(t))throw Error(r(299));var a=!1,s="",l=Ig,c=Fg,g=Bg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=P_(t,1,!1,null,null,a,s,null,l,c,g,W_),t[R]=n.current,Dd(t),new eh(n)},sl.hydrateRoot=function(t,n,a){if(!u(t))throw Error(r(299));var s=!1,l="",c=Ig,g=Fg,A=Bg,F=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=P_(t,1,!0,n,a??null,s,l,F,c,g,A,W_),n.context=I_(null),a=n.current,s=fi(),s=mo(s),l=qa(s),l.callback=null,Wa(a,l,s),a=s,n.current.lanes=a,Pa(n,a),$i(n),t[R]=n.current,Dd(t),new ku(n)},sl.version="19.3.1",sl}var iv;function Wy(){if(iv)return ah.exports;iv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),ah.exports=qy(),ah.exports}var Yy=Wy();const Sc=[{code:"en",label:"English (Career)",nativeName:"English"},{code:"ur",label:"Urdu",nativeName:"اردو"},{code:"pa",label:"Punjabi",nativeName:"پنجابی"},{code:"ps",label:"Pashto",nativeName:"پښتو"},{code:"sd",label:"Sindhi",nativeName:"سنڌي"},{code:"skr",label:"Saraiki",nativeName:"سرائیکی"},{code:"es",label:"Spanish",nativeName:"Español"},{code:"fr",label:"French",nativeName:"Français"},{code:"ja",label:"Japanese",nativeName:"日本語"},{code:"de",label:"German",nativeName:"Deutsch"},{code:"ko",label:"Korean",nativeName:"한국어"},{code:"zh",label:"Mandarin Chinese",nativeName:"中文"},{code:"ar",label:"Arabic",nativeName:"العربية"},{code:"hi",label:"Hindi",nativeName:"हिन्दी"},{code:"it",label:"Italian",nativeName:"Italiano"},{code:"pt",label:"Portuguese",nativeName:"Português"},{code:"tr",label:"Turkish",nativeName:"Türkçe"},{code:"ru",label:"Russian",nativeName:"Русский"},{code:"id",label:"Indonesian",nativeName:"Bahasa Indonesia"},{code:"nl",label:"Dutch",nativeName:"Nederlands"},{code:"sw",label:"Swahili",nativeName:"Kiswahili"},{code:"custom",label:"Any Other Language…",nativeName:"Type any"}],Zy=[{id:"classic",label:"Classic Global",badge:"WORLD #10",description:"Everyday open-ended categories in any language."},{id:"pk_career",label:"PK Career & Freelance",badge:"PAKISTAN PRO",description:"Interview, client-pitch and freelance vocabulary for working professionals."},{id:"pk_heritage",label:"Desi & Heritage",badge:"LOCAL PK",description:"Bazaars, monsoon, cuisine, cricket & crafts across Pakistani languages."}],ol=[{id:"kitchen-appliance",category:"Home & Kitchen",prompt:"Name something you find in a kitchen.",rarityHint:"Common answers score low; specific tools or rare appliances score high."},{id:"rainy-day",category:"Weather & Daily Life",prompt:"Name something you carry or wear on a rainy day.",rarityHint:'Think beyond "umbrella"—rain boots, poncho, or thermos earn rarity bonuses.'},{id:"morning-routine",category:"Actions & Habits",prompt:"Name an item you use during your morning routine.",rarityHint:"Speak a single dictionary word clearly (no abbreviations)."},{id:"street-market",category:"Food & Travel",prompt:"Name a fruit or vegetable you might buy at a market.",rarityHint:"Unexpected produce (e.g., pomegranate, artichoke) beats apples and bananas."}];function jy(o,e=""){if(o==="custom"){const r=(e||"").trim();return r?{code:r,label:r,nativeName:"Custom"}:{code:"en",label:"Your Chosen Language",nativeName:"Custom"}}return Sc.find(r=>r.code===o)||Sc[0]}function lx(o){if(!o||typeof o!="string")return"Unknown";const e=o.trim().toLowerCase(),i=Sc.find(r=>r.code!=="custom"&&r.code===e);return i?i.label.replace(" (Career)",""):e.charAt(0).toUpperCase()+e.slice(1)}const Ky={Unique:"tier-unique","Ultra Rare":"tier-ultra-rare",Rare:"tier-rare",Uncommon:"tier-uncommon",Common:"tier-common","No Search Match":"invalid",None:"invalid"};function ux(o){return Ky[o]||"tier-common"}const Fh=[{id:"launchpad",label:"Launchpad",km:0},{id:"low-orbit",label:"Low Orbit",km:2500},{id:"lunar-gate",label:"Lunar Gate",km:5e3},{id:"asteroid-belt",label:"Asteroid Belt",km:7500},{id:"deep-nebula",label:"Deep Nebula",km:1e4}];function cx(o){const e=Number.isFinite(o)?o:0;return Math.round(Math.min(100,Math.max(0,e))*100)}function Qy(o){const e=cx(o);return[...Fh].reverse().find(i=>e>=i.km)||Fh[0]}function Jy(o,e){return o<=0?`First time anyone said this out of ${e} crowd answers!`:`${o} prior ${o===1?"player":"players"} said this (out of ${e} total)`}function $y({isEvaluating:o,timedOut:e=!1,errorMessage:i,result:r,nextButtonLabel:u="Next Question →",onAdvanceQuestion:f}){if(o)return O.jsxs("section",{className:"card loading-card","aria-live":"polite",children:[O.jsx("strong",{children:"Evaluating with Gemini (25s timer paused)…"}),O.jsx("p",{className:"prompt-hint",children:"Checking validity, rarity, XP, and word origin fun fact."})]});if(e)return O.jsxs("section",{className:"card timeout-card","aria-live":"assertive",children:[O.jsxs("div",{className:"prompt-header",children:[O.jsx("span",{className:"badge invalid",children:"Time’s Up! (25s Limit Reached)"}),O.jsx("span",{className:"prompt-hint",children:"0 XP earned · Active streak reset"})]}),O.jsx("p",{style:{margin:"0 0 14px"},children:"You ran out of the 25-second window for this question. Shake it off and grab big XP on the next prompt!"}),f&&O.jsx("button",{type:"button",className:"btn btn-primary btn-full",onClick:f,children:u})]});if(i)return O.jsx("section",{className:"card","aria-live":"assertive",children:O.jsxs("div",{className:"alert alert-warning",role:"alert",children:[O.jsx("strong",{children:"Evaluation Error:"})," ",i]})});if(!r)return null;const d=ux(r.rarity_tier),h=Array.isArray(r.top_crowd_answers)?r.top_crowd_answers:[],p=cx(r.rarity_score),m=Qy(r.rarity_score),v=p/1e4;return O.jsxs("section",{className:"card result-card","aria-live":"polite",children:[O.jsxs("div",{className:"prompt-header",children:[O.jsxs("div",{className:"badge-row",children:[O.jsx("span",{className:`badge ${r.is_valid?"valid":"invalid"}`,children:r.is_valid?"Dictionary Word Verified":r.is_abbreviation?"Rejected: Abbreviation Banned":r.is_dictionary_word?"No XP — Streak Reset":"Rejected: Not in Dictionary"}),r.is_valid&&O.jsx("span",{className:`badge ${d}`,children:r.in_google_search===!1?`No Search Match · Lowest XP (${r.rarity_score}/100)`:`${r.rarity_tier} · ${r.rarity_score}/100 Rarity (model estimate)`}),r.daily_rank&&O.jsxs("span",{className:"badge tier-ultra-rare",children:["Daily Rank #",r.daily_rank," (",r.daily_total_xp," Daily XP)"]})]}),r.is_valid?O.jsxs("span",{className:"xp-delta",children:["+",r.xp_earned," XP"]}):O.jsx("span",{className:"prompt-hint",children:"0 XP"})]}),r.is_valid&&O.jsxs("div",{className:"altitude-wrap","aria-label":`Rarity altitude: climbed ${p.toLocaleString()} km to ${m.label}`,children:[O.jsxs("div",{className:"altitude-header",children:[O.jsxs("div",{children:[O.jsx("span",{className:"preview-label",children:"Rarity Altitude"}),O.jsxs("p",{className:"prompt-hint",style:{margin:0},children:[O.jsx("strong",{children:m.label})," · ",Jy(r.crowd_count,r.total_crowd_answers)]})]}),O.jsxs("span",{className:"altitude-km",children:[p.toLocaleString()," KM"]})]}),O.jsxs("div",{className:"altitude-stage",children:[O.jsx("div",{className:"altitude-milestones",children:[...Fh].reverse().map(_=>O.jsxs("div",{className:`altitude-mile ${p>=_.km?"is-reached":""} ${m.id===_.id?"is-current":""}`,children:[O.jsx("span",{children:_.label}),O.jsx("span",{className:"altitude-mile-km",children:_.km===0?"0 KM":`${_.km.toLocaleString()} KM`})]},_.id))}),O.jsxs("div",{className:"altitude-shaft",children:[O.jsx("span",{className:"altitude-rail","aria-hidden":"true"}),O.jsx("span",{className:"altitude-trail",style:{height:`calc((100% - 12px - var(--altitude-rocket-h)) * ${v})`},"aria-hidden":"true"}),O.jsx("span",{className:"altitude-rocket",style:{bottom:`calc(6px + (100% - 12px - var(--altitude-rocket-h)) * ${v})`},"aria-hidden":"true",children:O.jsxs("svg",{width:"44",height:"62",viewBox:"0 0 18 24",shapeRendering:"crispEdges",children:[O.jsx("rect",{x:"8",y:"0",width:"2",height:"2",fill:"#FFD88A"}),O.jsx("rect",{x:"7",y:"2",width:"4",height:"2",fill:"#F5B700"}),O.jsx("rect",{x:"6",y:"4",width:"6",height:"8",fill:"#DDE1FA"}),O.jsx("rect",{x:"7",y:"4",width:"4",height:"8",fill:"#EFF0FF"}),O.jsx("rect",{x:"7",y:"6",width:"4",height:"3",fill:"#006877"}),O.jsx("rect",{x:"8",y:"7",width:"2",height:"1",fill:"#5DE6FF"}),O.jsx("rect",{x:"4",y:"9",width:"2",height:"4",fill:"#EA6479"}),O.jsx("rect",{x:"12",y:"9",width:"2",height:"4",fill:"#EA6479"}),O.jsx("rect",{x:"3",y:"11",width:"1",height:"3",fill:"#A93349"}),O.jsx("rect",{x:"14",y:"11",width:"1",height:"3",fill:"#A93349"}),O.jsx("rect",{x:"6",y:"12",width:"6",height:"2",fill:"#414659"}),O.jsx("rect",{x:"7",y:"14",width:"4",height:"1",fill:"#2B3042"}),O.jsxs("g",{className:"altitude-flame",children:[O.jsx("rect",{x:"7",y:"15",width:"4",height:"2",fill:"#F5B700"}),O.jsx("rect",{x:"8",y:"17",width:"2",height:"3",fill:"#FFD88A"}),O.jsx("rect",{x:"8",y:"20",width:"2",height:"3",fill:"#5DE6FF"})]})]})})]})]})]}),O.jsxs("div",{className:"preview-grid",children:[O.jsxs("div",{className:"preview-cell",children:[O.jsx("span",{className:"preview-label",children:"What You Said / Typed"}),O.jsx("strong",{children:r.transcript||"—"})]}),O.jsxs("div",{className:"preview-cell",children:[O.jsx("span",{className:"preview-label",children:"Canonical Word"}),O.jsx("strong",{className:"mono",children:r.normalized_word||"—"})]}),O.jsxs("div",{className:"preview-cell",children:[O.jsx("span",{className:"preview-label",children:"Active Streak"}),O.jsxs("strong",{children:[r.streak," (Best: ",r.best_streak,")"]})]})]}),r.dictionary_definition&&O.jsxs("div",{className:"feedback-box",style:{marginTop:"10px"},children:[O.jsx("span",{className:"preview-label",children:"Dictionary Definition"}),O.jsx("p",{style:{margin:0},children:r.dictionary_definition})]}),r.word_fun_fact&&O.jsxs("div",{className:"fun-fact-box",children:[O.jsx("span",{className:"preview-label",children:"Word Meaning & Origin Fun Fact"}),O.jsx("p",{style:{margin:0},children:r.word_fun_fact})]}),Array.isArray(r.agent_trace)&&r.agent_trace.length>0&&O.jsxs("div",{className:"agent-trace-box",children:[O.jsx("span",{className:"preview-label",children:"Agent Tool Trace (Voice Referee & Coach)"}),O.jsx("ul",{className:"agent-trace-list",children:r.agent_trace.map((_,x)=>O.jsxs("li",{className:"mono",children:["> ",_]},`trace-${x}`))})]}),O.jsxs("div",{className:"feedback-box",children:[O.jsx("span",{className:"preview-label",children:"Judgment"}),O.jsx("p",{style:{margin:"0 0 8px"},children:r.reason}),O.jsx("span",{className:"preview-label",children:"Pronunciation & Script Tip"}),O.jsx("p",{style:{margin:0},children:r.pronunciation_feedback})]}),h.length>0&&O.jsxs("div",{className:"crowd-compare-box",children:[O.jsx("span",{className:"preview-label",children:"Most Common Crowd Answers"}),O.jsx("div",{className:"crowd-chip-row",children:h.map(_=>O.jsxs("span",{className:"crowd-chip",children:[_.word," ",O.jsxs("span",{className:"mono",children:["(",_.count,")"]})]},_.word))})]}),f&&O.jsx("div",{style:{marginTop:"14px"},children:O.jsx("button",{type:"button",className:"btn btn-primary btn-full",onClick:f,children:u})})]})}function tE(o){return!Number.isFinite(o)||o<=0?"—":`#${o}`}function eE({leaderboard:o,currentPlayerId:e}){if(!o)return O.jsxs("aside",{className:"card leaderboard-card","aria-label":"Daily ranking leaderboard",children:[O.jsx("h3",{className:"section-title",children:"Daily Ranking"}),O.jsx("p",{className:"prompt-hint",children:"Loading today’s rankings…"})]});const i=Array.isArray(o.entries)?o.entries:[];return O.jsxs("aside",{className:"card leaderboard-card","aria-label":"Daily ranking leaderboard",children:[O.jsxs("div",{className:"leaderboard-header",children:[O.jsxs("div",{children:[O.jsxs("h3",{className:"section-title",children:["Daily Ranking · ",o.challenge_date]}),O.jsxs("p",{className:"prompt-hint",children:["Ranked by ",O.jsx("strong",{children:"Total XP"})," gained across Today’s 10 Questions · Resets 00:00 UTC."]})]}),O.jsxs("div",{className:"your-rank-banner",children:[O.jsx("span",{className:"stat-pill streak",children:o.player_rank?`Your Rank: #${o.player_rank}`:"Unranked Today"}),O.jsxs("span",{className:"stat-pill xp",children:["Today: ",o.player_daily_xp||0," XP"]})]})]}),i.length===0?O.jsx("p",{className:"prompt-hint",children:"No valid answers yet today—claim #1 in any language!"}):O.jsx("div",{className:"leaderboard-list",children:i.map(r=>{const u=r.player_id===e,f=r.rank===1?"rank-gold":r.rank===2?"rank-silver":r.rank===3?"rank-bronze":"";return O.jsxs("div",{className:`leaderboard-row ${u?"is-you":""}`,children:[O.jsxs("div",{className:"leaderboard-left",children:[O.jsx("span",{className:`rank-badge mono ${f}`,children:tE(r.rank)}),O.jsxs("div",{children:[O.jsxs("strong",{className:"player-name",children:[r.display_name,u?" (You)":""]}),O.jsxs("div",{className:"leaderboard-sub",children:[O.jsx("span",{className:"lang-mini-chip",children:lx(r.target_language)}),O.jsx("span",{className:"mono",children:r.normalized_word}),O.jsxs("span",{className:"q-count-chip mono",children:[r.questions_answered,"/10 Qs"]})]})]})]}),O.jsxs("div",{className:"leaderboard-right",children:[O.jsx("span",{className:`badge ${ux(r.rarity_tier)}`,children:r.rarity_tier}),O.jsxs("span",{className:"xp-delta",children:[r.xp_earned," XP"]})]})]},`${r.player_id}-${r.rank}`)})})]})}function nE({challengeDate:o,dailyResults:e=[],playerRank:i,totalDailyXp:r=0,onReplayDaily:u,onSwitchToPractice:f}){const d=e.filter(h=>h&&h.xpEarned>0).length;return O.jsxs("section",{className:"card summary-card","aria-live":"polite",children:[O.jsxs("div",{className:"prompt-header",children:[O.jsxs("div",{children:[O.jsx("span",{className:"badge valid",children:"10 / 10 Daily Questions Complete"}),O.jsxs("h2",{className:"prompt-question",style:{marginTop:"8px"},children:["Daily Run Complete · ",o]})]}),O.jsxs("div",{className:"badge-row",children:[i&&O.jsxs("span",{className:"stat-pill streak",children:["Rank #",i]}),O.jsxs("span",{className:"xp-delta",children:[r," Daily XP"]})]})]}),O.jsxs("p",{className:"prompt-hint",children:["You answered ",O.jsxs("strong",{children:[d," of 10"]})," questions within the 25-second time limit! Replay the 10-question run in rarer words or new languages to beat your per-question bests and climb Today’s Ranking."]}),O.jsx("div",{className:"summary-list",children:e.map((h,p)=>O.jsxs("div",{className:"summary-row",children:[O.jsxs("span",{className:"mono",style:{fontWeight:800},children:["Q",p+1]}),O.jsx("span",{className:"summary-word",children:h!=null&&h.word?O.jsxs(O.Fragment,{children:[O.jsx("strong",{children:h.word})," ",O.jsx("span",{className:"lang-mini-chip",children:lx(h.language)})]}):O.jsx("span",{className:"prompt-hint",children:(h==null?void 0:h.status)==="timeout"?"Timed out (25s)":"Missed"})}),O.jsxs("span",{className:"mono",style:{fontWeight:700},children:["+",(h==null?void 0:h.xpEarned)||0," XP"]})]},`summary-${p+1}`))}),O.jsxs("div",{className:"action-row",style:{marginTop:"16px"},children:[O.jsx("button",{type:"button",className:"btn btn-secondary",onClick:f,children:"Practice Mode"}),O.jsx("button",{type:"button",className:"btn btn-primary",onClick:u,children:"Replay 10 Questions to Improve Score →"})]})]})}function iE({selectedLanguage:o,customLanguage:e="",onLanguageChange:i,onCustomLanguageChange:r,displayName:u="",onDisplayNameChange:f,streak:d=0,bestStreak:h=0,xp:p=0,pulseEnabled:m=!0,onTogglePulse:v,onResetProgress:_,pixelStage:x="orbit",onToggleBackground:M}){const[b,N]=Jt.useState(!0);function S(U){i&&i(U.target.value)}function E(U){r&&r(U.target.value.slice(0,40))}function D(U){f&&f(U.target.value.slice(0,24))}function B(){v&&v()}return O.jsxs("header",{className:"card header-bar",children:[O.jsxs("div",{className:"brand-row",children:[O.jsxs("div",{className:"brand-group",children:[O.jsx("div",{className:"brand-mark","aria-hidden":"true",children:"SO"}),O.jsxs("div",{children:[O.jsx("h1",{className:"brand-title",children:"StarOrbiter"}),O.jsx("p",{className:"brand-subtitle",children:"New daily question. Any language. Rare words win."})]})]}),O.jsxs("div",{className:"header-controls",children:[O.jsxs("span",{className:"stat-pill streak",title:`Best streak: ${h}`,children:["Streak: ",d]}),O.jsxs("span",{className:"stat-pill xp",title:`Best streak: ${h}`,children:["XP: ",p]}),O.jsxs("div",{className:"pulse-control-anchor",children:[O.jsx("button",{id:"pulse-safety-toggle",type:"button",className:`btn btn-compact pulse-toggle-btn ${m?"pulse-on":"pulse-off"}`,"aria-pressed":!m,onClick:B,title:"Toggle low-time red screen pulsing on or off for epilepsy / photosensitivity safety",children:m?"Red Pulse: ON":"Red Pulse: OFF (Safe)"}),b&&O.jsxs("div",{className:"pulse-hint-callout",role:"note",children:[O.jsx("span",{className:"pulse-hint-arrow","aria-hidden":"true",children:"▲"}),O.jsx("span",{children:m?"Epilepsy / photosensitive? Click above to turn OFF red pulsing.":"Safe Mode ON — low-time red pulsing is disabled."}),O.jsx("button",{type:"button",className:"pulse-hint-close","aria-label":"Dismiss pulse hint",onClick:()=>N(!1),children:"×"})]})]}),M&&O.jsxs("button",{type:"button",className:"btn btn-secondary btn-compact",onClick:M,title:"Change the background scene",children:["BG: ",x==="nebula"?"Nebula Warp":"Orbit Climb"]}),_&&O.jsx("button",{type:"button",className:"btn btn-secondary btn-compact",onClick:_,title:"Reset XP and streak for a fresh demo run",children:"Reset"})]})]}),O.jsxs("div",{className:"settings-toolbar",children:[O.jsxs("div",{className:"field-group",children:[O.jsx("label",{htmlFor:"player-name-input",className:"field-label",children:"Leaderboard Name"}),O.jsx("input",{id:"player-name-input",type:"text",className:"compact-input",value:u,onChange:D,placeholder:"Your nickname…",autoComplete:"off"})]}),O.jsxs("div",{className:"field-group",children:[O.jsx("label",{htmlFor:"target-language-select",className:"field-label",children:"Answer Language"}),O.jsx("select",{id:"target-language-select","aria-label":"Target language",className:"lang-select",value:o,onChange:S,children:Sc.map(U=>O.jsx("option",{value:U.code,children:U.code==="custom"?U.label:`${U.label} (${U.nativeName})`},U.code))})]}),o==="custom"&&O.jsxs("div",{className:"field-group custom-lang-group",children:[O.jsx("label",{htmlFor:"custom-language-input",className:"field-label",children:"Type Any Language"}),O.jsx("input",{id:"custom-language-input",type:"text",className:"compact-input",value:e,onChange:E,placeholder:"e.g., Tagalog, Greek, Yoruba, Punjabi…",autoComplete:"off"})]})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wp="187",aE=0,av=1,rE=2,hc=1,sE=2,hl=3,Zr=0,ii=1,Ca=2,no=0,ml=1,rv=2,sv=3,ov=4,oE=5,eo=100,lE=101,uE=102,cE=103,fE=104,dE=200,hE=201,pE=202,mE=203,fx=204,dx=205,gE=206,_E=207,vE=208,xE=209,SE=210,ME=211,yE=212,EE=213,TE=214,Bh=0,zh=1,Hh=2,gl=3,Gh=4,Vh=5,kh=6,Xh=7,Np=0,bE=1,AE=2,Da=0,hx=1,px=2,mx=3,gx=4,_x=5,vx=6,xx=7,Sx=300,ao=301,_l=302,lh=303,uh=304,qh=1e3,wa=1001,Wh=1002,zn=1003,RE=1004,qu=1005,ni=1006,ch=1007,gr=1008,mi=1009,Mx=1010,yx=1011,vl=1012,Dp=1013,sa=1014,ia=1015,oa=1016,Up=1017,Lp=1018,ro=1020,Ex=35902,Tx=35899,bx=1021,Ax=1022,aa=1023,vr=1026,_r=1027,Rx=1028,Op=1029,jr=1030,Pp=1031,Ip=1033,pc=33776,mc=33777,gc=33778,_c=33779,Yh=35840,Zh=35841,jh=35842,Kh=35843,Qh=36196,Jh=37492,$h=37496,tp=37488,ep=37489,Mc=37490,np=37491,ip=37808,ap=37809,rp=37810,sp=37811,op=37812,lp=37813,up=37814,cp=37815,fp=37816,dp=37817,hp=37818,pp=37819,mp=37820,gp=37821,_p=36492,vp=36494,xp=36495,Sp=36283,Mp=36284,yc=36285,yp=36286,CE=3200,Ep=0,wE=1,mr="",Ci="srgb",Ec="srgb-linear",Tc="linear",je="srgb",fh=7680,NE=519,DE=512,UE=513,LE=514,Cx=515,OE=516,PE=517,wx=518,Nx=519,IE=35044,lv="300 es",Vi=2e3,xl=2001;function FE(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function bc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function BE(){const o=bc("canvas");return o.style.display="block",o}const uv={};function cv(...o){const e="THREE."+o.shift();console.log(e,...o)}function Dx(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ue(...o){o=Dx(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Ve(...o){o=Dx(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function vc(...o){const e=o.join(" ");e in uv||(uv[e]=!0,ue(...o))}function zE(o,e,i){return new Promise(function(r,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}const HE={[Bh]:Bh,[Hh]:kh,[Gh]:Gh,[gl]:Vh,[zh]:zh,[kh]:Hh,[Xh]:Xh,[Vh]:gl};class Qr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const u=r[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const u=r.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,e);e.target=null}}}const Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dh=Math.PI/180,Tp=180/Math.PI;function Ml(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Gn[o&255]+Gn[o>>8&255]+Gn[o>>16&255]+Gn[o>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[i&63|128]+Gn[i>>8&255]+"-"+Gn[i>>16&255]+Gn[i>>24&255]+Gn[r&255]+Gn[r>>8&255]+Gn[r>>16&255]+Gn[r>>24&255]).toLowerCase()}function Ne(o,e,i){return Math.max(e,Math.min(i,o))}function GE(o,e){return(o%e+e)%e}function hh(o,e,i){return(1-i)*o+i*e}function VE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Fp(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kE(o,e){if(e.constructor===Float32Array)return o;const i=Fp(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function XE(o,e){if(e.constructor===Float32Array)return o;const i=Fp(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const Vp=class Vp{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6],this.y=u[1]*i+u[4]*r+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ne(this.x,e.x,i.x),this.y=Ne(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ne(this.x,e,i),this.y=Ne(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ne(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ne(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),u=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*r-d*u+e.x,this.y=f*u+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vp.prototype.isVector2=!0;let Oe=Vp;class lo{constructor(e=0,i=0,r=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=u}static slerpFlat(e,i,r,u,f,d,h){let p=r[u+0],m=r[u+1],v=r[u+2],_=r[u+3],x=f[d+0],M=f[d+1],b=f[d+2],N=f[d+3];if(_!==N||p!==x||m!==M||v!==b){let S=p*x+m*M+v*b+_*N;S<0&&(x=-x,M=-M,b=-b,N=-N,S=-S);let E=1-h;if(S<.9995){const D=Math.acos(S),B=Math.sin(D);E=Math.sin(E*D)/B,h=Math.sin(h*D)/B,p=p*E+x*h,m=m*E+M*h,v=v*E+b*h,_=_*E+N*h}else{p=p*E+x*h,m=m*E+M*h,v=v*E+b*h,_=_*E+N*h;const D=1/Math.sqrt(p*p+m*m+v*v+_*_);p*=D,m*=D,v*=D,_*=D}}e[i]=p,e[i+1]=m,e[i+2]=v,e[i+3]=_}static multiplyQuaternionsFlat(e,i,r,u,f,d){const h=r[u],p=r[u+1],m=r[u+2],v=r[u+3],_=f[d],x=f[d+1],M=f[d+2],b=f[d+3];return e[i]=h*b+v*_+p*M-m*x,e[i+1]=p*b+v*x+m*_-h*M,e[i+2]=m*b+v*M+h*x-p*_,e[i+3]=v*b-h*_-p*x-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,u){return this._x=e,this._y=i,this._z=r,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,u=e._y,f=e._z,d=e._order,h=Math.cos,p=Math.sin,m=h(r/2),v=h(u/2),_=h(f/2),x=p(r/2),M=p(u/2),b=p(f/2);switch(d){case"XYZ":this._x=x*v*_+m*M*b,this._y=m*M*_-x*v*b,this._z=m*v*b+x*M*_,this._w=m*v*_-x*M*b;break;case"YXZ":this._x=x*v*_+m*M*b,this._y=m*M*_-x*v*b,this._z=m*v*b-x*M*_,this._w=m*v*_+x*M*b;break;case"ZXY":this._x=x*v*_-m*M*b,this._y=m*M*_+x*v*b,this._z=m*v*b+x*M*_,this._w=m*v*_-x*M*b;break;case"ZYX":this._x=x*v*_-m*M*b,this._y=m*M*_+x*v*b,this._z=m*v*b-x*M*_,this._w=m*v*_+x*M*b;break;case"YZX":this._x=x*v*_+m*M*b,this._y=m*M*_+x*v*b,this._z=m*v*b-x*M*_,this._w=m*v*_-x*M*b;break;case"XZY":this._x=x*v*_-m*M*b,this._y=m*M*_-x*v*b,this._z=m*v*b+x*M*_,this._w=m*v*_+x*M*b;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,u=Math.sin(r);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],u=i[4],f=i[8],d=i[1],h=i[5],p=i[9],m=i[2],v=i[6],_=i[10],x=r+h+_;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-m)*M,this._z=(d-u)*M}else if(r>h&&r>_){const M=2*Math.sqrt(1+r-h-_);this._w=(v-p)/M,this._x=.25*M,this._y=(u+d)/M,this._z=(f+m)/M}else if(h>_){const M=2*Math.sqrt(1+h-r-_);this._w=(f-m)/M,this._x=(u+d)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+_-r-h);this._w=(d-u)/M,this._x=(f+m)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ne(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const u=Math.min(1,i/r);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,u=e._y,f=e._z,d=e._w,h=i._x,p=i._y,m=i._z,v=i._w;return this._x=r*v+d*h+u*m-f*p,this._y=u*v+d*p+f*h-r*m,this._z=f*v+d*m+r*p-u*h,this._w=d*v-r*h-u*p-f*m,this._onChangeCallback(),this}slerp(e,i){let r=e._x,u=e._y,f=e._z,d=e._w,h=this.dot(e);h<0&&(r=-r,u=-u,f=-f,d=-d,h=-h);let p=1-i;if(h<.9995){const m=Math.acos(h),v=Math.sin(m);p=Math.sin(p*m)/v,i=Math.sin(i*m)/v,this._x=this._x*p+r*i,this._y=this._y*p+u*i,this._z=this._z*p+f*i,this._w=this._w*p+d*i,this._onChangeCallback()}else this._x=this._x*p+r*i,this._y=this._y*p+u*i,this._z=this._z*p+f*i,this._w=this._w*p+d*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),u=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const kp=class kp{constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(fv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(fv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*u,this.y=f[1]*i+f[4]*r+f[7]*u,this.z=f[2]*i+f[5]*r+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=e.elements,d=1/(f[3]*i+f[7]*r+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*u+f[12])*d,this.y=(f[1]*i+f[5]*r+f[9]*u+f[13])*d,this.z=(f[2]*i+f[6]*r+f[10]*u+f[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,u=this.z,f=e.x,d=e.y,h=e.z,p=e.w,m=2*(d*u-h*r),v=2*(h*i-f*u),_=2*(f*r-d*i);return this.x=i+p*m+d*_-h*v,this.y=r+p*v+h*m-f*_,this.z=u+p*_+f*v-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*u,this.y=f[1]*i+f[5]*r+f[9]*u,this.z=f[2]*i+f[6]*r+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ne(this.x,e.x,i.x),this.y=Ne(this.y,e.y,i.y),this.z=Ne(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ne(this.x,e,i),this.y=Ne(this.y,e,i),this.z=Ne(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ne(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,u=e.y,f=e.z,d=i.x,h=i.y,p=i.z;return this.x=u*p-f*h,this.y=f*d-r*p,this.z=r*h-u*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return ph.copy(this).projectOnVector(e),this.sub(ph)}reflect(e){return this.sub(ph.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ne(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,u=this.z-e.z;return i*i+r*r+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const u=Math.sin(i)*e;return this.x=u*Math.sin(r),this.y=Math.cos(i)*e,this.z=u*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kp.prototype.isVector3=!0;let pt=kp;const ph=new pt,fv=new lo,Xp=class Xp{constructor(e,i,r,u,f,d,h,p,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,d,h,p,m)}set(e,i,r,u,f,d,h,p,m){const v=this.elements;return v[0]=e,v[1]=u,v[2]=h,v[3]=i,v[4]=f,v[5]=p,v[6]=r,v[7]=d,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,d=r[0],h=r[3],p=r[6],m=r[1],v=r[4],_=r[7],x=r[2],M=r[5],b=r[8],N=u[0],S=u[3],E=u[6],D=u[1],B=u[4],U=u[7],z=u[2],I=u[5],y=u[8];return f[0]=d*N+h*D+p*z,f[3]=d*S+h*B+p*I,f[6]=d*E+h*U+p*y,f[1]=m*N+v*D+_*z,f[4]=m*S+v*B+_*I,f[7]=m*E+v*U+_*y,f[2]=x*N+M*D+b*z,f[5]=x*S+M*B+b*I,f[8]=x*E+M*U+b*y,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],d=e[4],h=e[5],p=e[6],m=e[7],v=e[8];return i*d*v-i*h*m-r*f*v+r*h*p+u*f*m-u*d*p}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],d=e[4],h=e[5],p=e[6],m=e[7],v=e[8],_=v*d-h*m,x=h*p-v*f,M=m*f-d*p,b=i*_+r*x+u*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const N=1/b;return e[0]=_*N,e[1]=(u*m-v*r)*N,e[2]=(h*r-u*d)*N,e[3]=x*N,e[4]=(v*i-u*p)*N,e[5]=(u*f-h*i)*N,e[6]=M*N,e[7]=(r*p-m*i)*N,e[8]=(d*i-r*f)*N,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,u,f,d,h){const p=Math.cos(f),m=Math.sin(f);return this.set(r*p,r*m,-r*(p*d+m*h)+d+e,-u*m,u*p,-u*(-m*d+p*h)+h+i,0,0,1),this}scale(e,i){return vc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mh.makeScale(e,i)),this}rotate(e){return vc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mh.makeRotation(-e)),this}translate(e,i){return vc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<9;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xp.prototype.isMatrix3=!0;let fe=Xp;const mh=new fe,dv=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hv=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qE(){const o={enabled:!0,workingColorSpace:Ec,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===je&&(u.r=Ua(u.r),u.g=Ua(u.g),u.b=Ua(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===je&&(u.r=io(u.r),u.g=io(u.g),u.b=io(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===mr?Tc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[Ec]:{primaries:e,whitePoint:r,transfer:Tc,toXYZ:dv,fromXYZ:hv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ci},outputColorSpaceConfig:{drawingBufferColorSpace:Ci}},[Ci]:{primaries:e,whitePoint:r,transfer:je,toXYZ:dv,fromXYZ:hv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ci}}}),o}const we=qE();function Ua(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function io(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ks;class WE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{ks===void 0&&(ks=bc("canvas")),ks.width=e.width,ks.height=e.height;const u=ks.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),r=ks}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=bc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const u=r.getImageData(0,0,e.width,e.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=Ua(f[d]/255)*255;return r.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ua(i[r]/255)*255):i[r]=Ua(i[r]);return{data:i,width:e.width,height:e.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let YE=0;class Bp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:YE++}),this.uuid=Ml(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(gh(u[d].image)):f.push(gh(u[d]))}else f=gh(u);r.url=f}return i||(e.images[this.uuid]=r),r}}function gh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?WE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}let ZE=0;const _h=new pt;class jn extends Qr{constructor(e=jn.DEFAULT_IMAGE,i=jn.DEFAULT_MAPPING,r=wa,u=wa,f=ni,d=gr,h=aa,p=mi,m=jn.DEFAULT_ANISOTROPY,v=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ZE++}),this.uuid=Ml(),this.name="",this.source=new Bp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){ue(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){ue(`Texture.setValues(): property '${i}' does not exist.`);continue}u&&r&&u.isVector2&&r.isVector2||u&&r&&u.isVector3&&r.isVector3||u&&r&&u.isMatrix3&&r.isMatrix3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qh:e.x=e.x-Math.floor(e.x);break;case wa:e.x=e.x<0?0:1;break;case Wh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qh:e.y=e.y-Math.floor(e.y);break;case wa:e.y=e.y<0?0:1;break;case Wh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Sx;jn.DEFAULT_ANISOTROPY=1;const qp=class qp{constructor(e=0,i=0,r=0,u=1){this.x=e,this.y=i,this.z=r,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,u){return this.x=e,this.y=i,this.z=r,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*u+d[12]*f,this.y=d[1]*i+d[5]*r+d[9]*u+d[13]*f,this.z=d[2]*i+d[6]*r+d[10]*u+d[14]*f,this.w=d[3]*i+d[7]*r+d[11]*u+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,u,f;const p=e.elements,m=p[0],v=p[4],_=p[8],x=p[1],M=p[5],b=p[9],N=p[2],S=p[6],E=p[10];if(Math.abs(v-x)<.01&&Math.abs(_-N)<.01&&Math.abs(b-S)<.01){if(Math.abs(v+x)<.1&&Math.abs(_+N)<.1&&Math.abs(b+S)<.1&&Math.abs(m+M+E-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const B=(m+1)/2,U=(M+1)/2,z=(E+1)/2,I=(v+x)/4,y=(_+N)/4,C=(b+S)/4;return B>U&&B>z?B<.01?(r=0,u=.707106781,f=.707106781):(r=Math.sqrt(B),u=I/r,f=y/r):U>z?U<.01?(r=.707106781,u=0,f=.707106781):(u=Math.sqrt(U),r=I/u,f=C/u):z<.01?(r=.707106781,u=.707106781,f=0):(f=Math.sqrt(z),r=y/f,u=C/f),this.set(r,u,f,i),this}let D=Math.sqrt((S-b)*(S-b)+(_-N)*(_-N)+(x-v)*(x-v));return Math.abs(D)<.001&&(D=1),this.x=(S-b)/D,this.y=(_-N)/D,this.z=(x-v)/D,this.w=Math.acos((m+M+E-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ne(this.x,e.x,i.x),this.y=Ne(this.y,e.y,i.y),this.z=Ne(this.z,e.z,i.z),this.w=Ne(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ne(this.x,e,i),this.y=Ne(this.y,e,i),this.z=Ne(this.z,e,i),this.w=Ne(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ne(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qp.prototype.isVector4=!0;let un=qp;class jE extends Qr{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new un(0,0,e,i),this.scissorTest=!1,this.viewport=new un(0,0,e,i),this.textures=[];const u=r.count;for(let f=0;f<u;f++)this.textures[f]=new jn({width:e,height:i,depth:r.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=r,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new Bp(u)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ra extends jE{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Ux extends jn{constructor(e=null,i=1,r=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=zn,this.minFilter=zn,this.wrapR=wa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class KE extends jn{constructor(e=null,i=1,r=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=zn,this.minFilter=zn,this.wrapR=wa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Rc=class Rc{constructor(e,i,r,u,f,d,h,p,m,v,_,x,M,b,N,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,d,h,p,m,v,_,x,M,b,N,S)}set(e,i,r,u,f,d,h,p,m,v,_,x,M,b,N,S){const E=this.elements;return E[0]=e,E[4]=i,E[8]=r,E[12]=u,E[1]=f,E[5]=d,E[9]=h,E[13]=p,E[2]=m,E[6]=v,E[10]=_,E[14]=x,E[3]=M,E[7]=b,E[11]=N,E[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rc().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,r=e.elements,u=1/Xs.setFromMatrixColumn(e,0).length(),f=1/Xs.setFromMatrixColumn(e,1).length(),d=1/Xs.setFromMatrixColumn(e,2).length();return i[0]=r[0]*u,i[1]=r[1]*u,i[2]=r[2]*u,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,u=e.y,f=e.z,d=Math.cos(r),h=Math.sin(r),p=Math.cos(u),m=Math.sin(u),v=Math.cos(f),_=Math.sin(f);if(e.order==="XYZ"){const x=d*v,M=d*_,b=h*v,N=h*_;i[0]=p*v,i[4]=-p*_,i[8]=m,i[1]=M+b*m,i[5]=x-N*m,i[9]=-h*p,i[2]=N-x*m,i[6]=b+M*m,i[10]=d*p}else if(e.order==="YXZ"){const x=p*v,M=p*_,b=m*v,N=m*_;i[0]=x+N*h,i[4]=b*h-M,i[8]=d*m,i[1]=d*_,i[5]=d*v,i[9]=-h,i[2]=M*h-b,i[6]=N+x*h,i[10]=d*p}else if(e.order==="ZXY"){const x=p*v,M=p*_,b=m*v,N=m*_;i[0]=x-N*h,i[4]=-d*_,i[8]=b+M*h,i[1]=M+b*h,i[5]=d*v,i[9]=N-x*h,i[2]=-d*m,i[6]=h,i[10]=d*p}else if(e.order==="ZYX"){const x=d*v,M=d*_,b=h*v,N=h*_;i[0]=p*v,i[4]=b*m-M,i[8]=x*m+N,i[1]=p*_,i[5]=N*m+x,i[9]=M*m-b,i[2]=-m,i[6]=h*p,i[10]=d*p}else if(e.order==="YZX"){const x=d*p,M=d*m,b=h*p,N=h*m;i[0]=p*v,i[4]=N-x*_,i[8]=b*_+M,i[1]=_,i[5]=d*v,i[9]=-h*v,i[2]=-m*v,i[6]=M*_+b,i[10]=x-N*_}else if(e.order==="XZY"){const x=d*p,M=d*m,b=h*p,N=h*m;i[0]=p*v,i[4]=-_,i[8]=m*v,i[1]=x*_+N,i[5]=d*v,i[9]=M*_-b,i[2]=b*_-M,i[6]=h*v,i[10]=N*_+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(QE,e,JE)}lookAt(e,i,r){const u=this.elements;return hi.subVectors(e,i),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),ur.crossVectors(r,hi),ur.lengthSq()===0&&(Math.abs(r.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),ur.crossVectors(r,hi)),ur.normalize(),Wu.crossVectors(hi,ur),u[0]=ur.x,u[4]=Wu.x,u[8]=hi.x,u[1]=ur.y,u[5]=Wu.y,u[9]=hi.y,u[2]=ur.z,u[6]=Wu.z,u[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,d=r[0],h=r[4],p=r[8],m=r[12],v=r[1],_=r[5],x=r[9],M=r[13],b=r[2],N=r[6],S=r[10],E=r[14],D=r[3],B=r[7],U=r[11],z=r[15],I=u[0],y=u[4],C=u[8],$=u[12],V=u[1],q=u[5],tt=u[9],ht=u[13],X=u[2],it=u[6],Y=u[10],k=u[14],ct=u[3],rt=u[7],lt=u[11],Et=u[15];return f[0]=d*I+h*V+p*X+m*ct,f[4]=d*y+h*q+p*it+m*rt,f[8]=d*C+h*tt+p*Y+m*lt,f[12]=d*$+h*ht+p*k+m*Et,f[1]=v*I+_*V+x*X+M*ct,f[5]=v*y+_*q+x*it+M*rt,f[9]=v*C+_*tt+x*Y+M*lt,f[13]=v*$+_*ht+x*k+M*Et,f[2]=b*I+N*V+S*X+E*ct,f[6]=b*y+N*q+S*it+E*rt,f[10]=b*C+N*tt+S*Y+E*lt,f[14]=b*$+N*ht+S*k+E*Et,f[3]=D*I+B*V+U*X+z*ct,f[7]=D*y+B*q+U*it+z*rt,f[11]=D*C+B*tt+U*Y+z*lt,f[15]=D*$+B*ht+U*k+z*Et,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[12],d=e[1],h=e[5],p=e[9],m=e[13],v=e[2],_=e[6],x=e[10],M=e[14],b=e[3],N=e[7],S=e[11],E=e[15],D=p*M-m*x,B=h*M-m*_,U=h*x-p*_,z=d*M-m*v,I=d*x-p*v,y=d*_-h*v;return i*(N*D-S*B+E*U)-r*(b*D-S*z+E*I)+u*(b*B-N*z+E*y)-f*(b*U-N*I+S*y)}determinantAffine(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[1],d=e[5],h=e[9],p=e[2],m=e[6],v=e[10];return i*(d*v-h*m)-r*(f*v-h*p)+u*(f*m-d*p)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],d=e[4],h=e[5],p=e[6],m=e[7],v=e[8],_=e[9],x=e[10],M=e[11],b=e[12],N=e[13],S=e[14],E=e[15],D=i*h-r*d,B=i*p-u*d,U=i*m-f*d,z=r*p-u*h,I=r*m-f*h,y=u*m-f*p,C=v*N-_*b,$=v*S-x*b,V=v*E-M*b,q=_*S-x*N,tt=_*E-M*N,ht=x*E-M*S,X=D*ht-B*tt+U*q+z*V-I*$+y*C;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const it=1/X;return e[0]=(h*ht-p*tt+m*q)*it,e[1]=(u*tt-r*ht-f*q)*it,e[2]=(N*y-S*I+E*z)*it,e[3]=(x*I-_*y-M*z)*it,e[4]=(p*V-d*ht-m*$)*it,e[5]=(i*ht-u*V+f*$)*it,e[6]=(S*U-b*y-E*B)*it,e[7]=(v*y-x*U+M*B)*it,e[8]=(d*tt-h*V+m*C)*it,e[9]=(r*V-i*tt-f*C)*it,e[10]=(b*I-N*U+E*D)*it,e[11]=(_*U-v*I-M*D)*it,e[12]=(h*$-d*q-p*C)*it,e[13]=(i*q-r*$+u*C)*it,e[14]=(N*B-b*z-S*D)*it,e[15]=(v*z-_*B+x*D)*it,this}scale(e){const i=this.elements,r=e.x,u=e.y,f=e.z;return i[0]*=r,i[4]*=u,i[8]*=f,i[1]*=r,i[5]*=u,i[9]*=f,i[2]*=r,i[6]*=u,i[10]*=f,i[3]*=r,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,u))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),u=Math.sin(i),f=1-r,d=e.x,h=e.y,p=e.z,m=f*d,v=f*h;return this.set(m*d+r,m*h-u*p,m*p+u*h,0,m*h+u*p,v*h+r,v*p-u*d,0,m*p-u*h,v*p+u*d,f*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,u,f,d){return this.set(1,r,f,0,e,1,d,0,i,u,1,0,0,0,0,1),this}compose(e,i,r){const u=this.elements,f=i._x,d=i._y,h=i._z,p=i._w,m=f+f,v=d+d,_=h+h,x=f*m,M=f*v,b=f*_,N=d*v,S=d*_,E=h*_,D=p*m,B=p*v,U=p*_,z=r.x,I=r.y,y=r.z;return u[0]=(1-(N+E))*z,u[1]=(M+U)*z,u[2]=(b-B)*z,u[3]=0,u[4]=(M-U)*I,u[5]=(1-(x+E))*I,u[6]=(S+D)*I,u[7]=0,u[8]=(b+B)*y,u[9]=(S-D)*y,u[10]=(1-(x+N))*y,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,r){const u=this.elements;e.x=u[12],e.y=u[13],e.z=u[14];const f=this.determinantAffine();if(f===0)return r.set(1,1,1),i.identity(),this;let d=Xs.set(u[0],u[1],u[2]).length();const h=Xs.set(u[4],u[5],u[6]).length(),p=Xs.set(u[8],u[9],u[10]).length();f<0&&(d=-d),Fi.copy(this);const m=1/d,v=1/h,_=1/p;return Fi.elements[0]*=m,Fi.elements[1]*=m,Fi.elements[2]*=m,Fi.elements[4]*=v,Fi.elements[5]*=v,Fi.elements[6]*=v,Fi.elements[8]*=_,Fi.elements[9]*=_,Fi.elements[10]*=_,i.setFromRotationMatrix(Fi),r.x=d,r.y=h,r.z=p,this}makePerspective(e,i,r,u,f,d,h=Vi,p=!1){const m=this.elements,v=2*f/(i-e),_=2*f/(r-u),x=(i+e)/(i-e),M=(r+u)/(r-u);let b,N;if(p)b=f/(d-f),N=d*f/(d-f);else if(h===Vi)b=-(d+f)/(d-f),N=-2*d*f/(d-f);else if(h===xl)b=-d/(d-f),N=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=v,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=_,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=N,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,r,u,f,d,h=Vi,p=!1){const m=this.elements,v=2/(i-e),_=2/(r-u),x=-(i+e)/(i-e),M=-(r+u)/(r-u);let b,N;if(p)b=1/(d-f),N=d/(d-f);else if(h===Vi)b=-2/(d-f),N=-(d+f)/(d-f);else if(h===xl)b=-1/(d-f),N=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=v,m[4]=0,m[8]=0,m[12]=x,m[1]=0,m[5]=_,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=b,m[14]=N,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<16;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}};Rc.prototype.isMatrix4=!0;let cn=Rc;const Xs=new pt,Fi=new cn,QE=new pt(0,0,0),JE=new pt(1,1,1),ur=new pt,Wu=new pt,hi=new pt,pv=new cn,mv=new lo;class xr{constructor(e=0,i=0,r=0,u=xr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,u=this._order){return this._x=e,this._y=i,this._z=r,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const u=e.elements,f=u[0],d=u[4],h=u[8],p=u[1],m=u[5],v=u[9],_=u[2],x=u[6],M=u[10];switch(i){case"XYZ":this._y=Math.asin(Ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Ne(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Ne(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return pv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return mv.setFromEuler(this),this.setFromQuaternion(mv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xr.DEFAULT_ORDER="XYZ";class Lx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $E=0;const gv=new pt,qs=new lo,Ea=new cn,Yu=new pt,ll=new pt,tT=new pt,eT=new lo,_v=new pt(1,0,0),vv=new pt(0,1,0),xv=new pt(0,0,1),Sv={type:"added"},nT={type:"removed"},Ws={type:"childadded",child:null},vh={type:"childremoved",child:null};class kn extends Qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$E++}),this.uuid=Ml(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kn.DEFAULT_UP.clone();const e=new pt,i=new xr,r=new lo,u=new pt(1,1,1);function f(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new cn},normalMatrix:{value:new fe}}),this.matrix=new cn,this.matrixWorld=new cn,this.matrixAutoUpdate=kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return qs.setFromAxisAngle(e,i),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,i){return qs.setFromAxisAngle(e,i),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(_v,e)}rotateY(e){return this.rotateOnAxis(vv,e)}rotateZ(e){return this.rotateOnAxis(xv,e)}translateOnAxis(e,i){return gv.copy(e).applyQuaternion(this.quaternion),this.position.add(gv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(_v,e)}translateY(e){return this.translateOnAxis(vv,e)}translateZ(e){return this.translateOnAxis(xv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ea.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?Yu.copy(e):Yu.set(e,i,r);const u=this.parent;this.updateWorldMatrix(!0,!1),ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ea.lookAt(ll,Yu,this.up):Ea.lookAt(Yu,ll,this.up),this.quaternion.setFromRotationMatrix(Ea),u&&(Ea.extractRotation(u.matrixWorld),qs.setFromRotationMatrix(Ea),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sv),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(nT),vh.child=e,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ea.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ea.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ea),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sv),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,u=this.children.length;r<u;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,e,tT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,eT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,r=e.y,u=e.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*r-f[8]*u,f[13]+=r-f[1]*i-f[5]*r-f[9]*u,f[14]+=u-f[2]*i-f[6]*r-f[10]*u}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i,r=!1){const u=this.parent;if(e===!0&&u!==null&&u.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){const f=this.children;for(let d=0,h=f.length;d<h;d++)f[d].updateWorldMatrix(!1,!0,r)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,u.name=this.name,u.castShadow=this.castShadow,u.receiveShadow=this.receiveShadow,u.visible=this.visible,u.frustumCulled=this.frustumCulled,u.renderOrder=this.renderOrder,u.static=this.static,u.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.pivot!==null&&(u.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(u.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(u.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const _=p[m];f(e.shapes,_)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(f(e.materials,this.material[p]));u.material=h}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];u.animations.push(f(e.animations,p))}}if(i){const h=d(e.geometries),p=d(e.materials),m=d(e.textures),v=d(e.images),_=d(e.shapes),x=d(e.skeletons),M=d(e.animations),b=d(e.nodes);h.length>0&&(r.geometries=h),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),v.length>0&&(r.images=v),_.length>0&&(r.shapes=_),x.length>0&&(r.skeletons=x),M.length>0&&(r.animations=M),b.length>0&&(r.nodes=b)}return r.object=u,r;function d(h){const p=[];for(const m in h){const v=h[m];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const u=e.children[r];this.add(u.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}kn.DEFAULT_UP=new pt(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Na extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iT={type:"move"};class xh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Na,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Na,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new pt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new pt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Na,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new pt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new pt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let u=null,f=null,d=null;const h=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const N of e.hand.values()){const S=i.getJointPose(N,r),E=this._getHandJoint(m,N);S!==null&&(E.matrix.fromArray(S.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=S.radius),E.visible=S!==null}const v=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],x=v.position.distanceTo(_.position),M=.02,b=.005;m.inputState.pinching&&x>M+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&x<=M-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(u=i.getPose(e.targetRaySpace,r),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(iT)))}return h!==null&&(h.visible=u!==null),p!==null&&(p.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Na;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const Ox={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},Zu={h:0,s:0,l:0};function Sh(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Re{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,we.colorSpaceToWorking(this,i),this}setRGB(e,i,r,u=we.workingColorSpace){return this.r=e,this.g=i,this.b=r,we.colorSpaceToWorking(this,u),this}setHSL(e,i,r,u=we.workingColorSpace){if(e=GE(e,1),i=Ne(i,0,1),r=Ne(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,d=2*r-f;this.r=Sh(d,f,e+1/3),this.g=Sh(d,f,e),this.b=Sh(d,f,e-1/3)}return we.colorSpaceToWorking(this,u),this}setStyle(e,i=Ci){function r(f){f!==void 0&&parseFloat(f)<1&&ue("Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:ue("Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ci){const r=Ox[e.toLowerCase()];return r!==void 0?this.setHex(r,i):ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}copyLinearToSRGB(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ci){return we.workingToColorSpace(Vn.copy(this),e),Math.round(Ne(Vn.r*255,0,255))*65536+Math.round(Ne(Vn.g*255,0,255))*256+Math.round(Ne(Vn.b*255,0,255))}getHexString(e=Ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=we.workingColorSpace){we.workingToColorSpace(Vn.copy(this),i);const r=Vn.r,u=Vn.g,f=Vn.b,d=Math.max(r,u,f),h=Math.min(r,u,f);let p,m;const v=(h+d)/2;if(h===d)p=0,m=0;else{const _=d-h;switch(m=v<=.5?_/(d+h):_/(2-d-h),d){case r:p=(u-f)/_+(u<f?6:0);break;case u:p=(f-r)/_+2;break;case f:p=(r-u)/_+4;break}p/=6}return e.h=p,e.s=m,e.l=v,e}getRGB(e,i=we.workingColorSpace){return we.workingToColorSpace(Vn.copy(this),i),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=Ci){we.workingToColorSpace(Vn.copy(this),e);const i=Vn.r,r=Vn.g,u=Vn.b;return e!==Ci?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(u*255)})`}offsetHSL(e,i,r){return this.getHSL(cr),this.setHSL(cr.h+e,cr.s+i,cr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(cr),e.getHSL(Zu);const r=hh(cr.h,Zu.h,i),u=hh(cr.s,Zu.s,i),f=hh(cr.l,Zu.l,i);return this.setHSL(r,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*u,this.g=f[1]*i+f[4]*r+f[7]*u,this.b=f[2]*i+f[5]*r+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vn=new Re;Re.NAMES=Ox;class Cc{constructor(e,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=i,this.far=r}clone(){return new Cc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class aT extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Bi=new pt,Ta=new pt,Mh=new pt,ba=new pt,Ys=new pt,Zs=new pt,Mv=new pt,yh=new pt,Eh=new pt,Th=new pt,bh=new un,Ah=new un,Rh=new un;class Gi{constructor(e=new pt,i=new pt,r=new pt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,u){u.subVectors(r,i),Bi.subVectors(e,i),u.cross(Bi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,r,u,f){Bi.subVectors(u,i),Ta.subVectors(r,i),Mh.subVectors(e,i);const d=Bi.dot(Bi),h=Bi.dot(Ta),p=Bi.dot(Mh),m=Ta.dot(Ta),v=Ta.dot(Mh),_=d*m-h*h;if(_===0)return f.set(0,0,0),null;const x=1/_,M=(m*p-h*v)*x,b=(d*v-h*p)*x;return f.set(1-M-b,b,M)}static containsPoint(e,i,r,u){return this.getBarycoord(e,i,r,u,ba)===null?!1:ba.x>=0&&ba.y>=0&&ba.x+ba.y<=1}static getInterpolation(e,i,r,u,f,d,h,p){return this.getBarycoord(e,i,r,u,ba)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,ba.x),p.addScaledVector(d,ba.y),p.addScaledVector(h,ba.z),p)}static getInterpolatedAttribute(e,i,r,u,f,d){return bh.setScalar(0),Ah.setScalar(0),Rh.setScalar(0),bh.fromBufferAttribute(e,i),Ah.fromBufferAttribute(e,r),Rh.fromBufferAttribute(e,u),d.setScalar(0),d.addScaledVector(bh,f.x),d.addScaledVector(Ah,f.y),d.addScaledVector(Rh,f.z),d}static isFrontFacing(e,i,r,u){return Bi.subVectors(r,i),Ta.subVectors(e,i),Bi.cross(Ta).dot(u)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,u){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,r,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),Ta.subVectors(this.a,this.b),Bi.cross(Ta).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Gi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,u,f){return Gi.getInterpolation(e,this.a,this.b,this.c,i,r,u,f)}containsPoint(e){return Gi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,u=this.b,f=this.c;let d,h;Ys.subVectors(u,r),Zs.subVectors(f,r),yh.subVectors(e,r);const p=Ys.dot(yh),m=Zs.dot(yh);if(p<=0&&m<=0)return i.copy(r);Eh.subVectors(e,u);const v=Ys.dot(Eh),_=Zs.dot(Eh);if(v>=0&&_<=v)return i.copy(u);const x=p*_-v*m;if(x<=0&&p>=0&&v<=0&&p-v>0)return d=p/(p-v),i.copy(r).addScaledVector(Ys,d);Th.subVectors(e,f);const M=Ys.dot(Th),b=Zs.dot(Th);if(b>=0&&M<=b)return i.copy(f);const N=M*m-p*b;if(N<=0&&m>=0&&b<=0)return h=m/(m-b),i.copy(r).addScaledVector(Zs,h);const S=v*b-M*_;if(S<=0&&_-v>=0&&M-b>=0)return Mv.subVectors(f,u),h=(_-v)/(_-v+(M-b)),i.copy(u).addScaledVector(Mv,h);const E=1/(S+N+x);return d=N*E,h=x*E,i.copy(r).addScaledVector(Ys,d).addScaledVector(Zs,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class yl{constructor(e=new pt(1/0,1/0,1/0),i=new pt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(zi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(zi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=zi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,zi):zi.fromBufferAttribute(f,d),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ju.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ju.copy(r.boundingBox)),ju.applyMatrix4(e.matrixWorld),this.union(ju)}const u=e.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ul),Ku.subVectors(this.max,ul),js.subVectors(e.a,ul),Ks.subVectors(e.b,ul),Qs.subVectors(e.c,ul),fr.subVectors(Ks,js),dr.subVectors(Qs,Ks),kr.subVectors(js,Qs);let i=[0,-fr.z,fr.y,0,-dr.z,dr.y,0,-kr.z,kr.y,fr.z,0,-fr.x,dr.z,0,-dr.x,kr.z,0,-kr.x,-fr.y,fr.x,0,-dr.y,dr.x,0,-kr.y,kr.x,0];return!Ch(i,js,Ks,Qs,Ku)||(i=[1,0,0,0,1,0,0,0,1],!Ch(i,js,Ks,Qs,Ku))?!1:(Qu.crossVectors(fr,dr),i=[Qu.x,Qu.y,Qu.z],Ch(i,js,Ks,Qs,Ku))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Aa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Aa=[new pt,new pt,new pt,new pt,new pt,new pt,new pt,new pt],zi=new pt,ju=new yl,js=new pt,Ks=new pt,Qs=new pt,fr=new pt,dr=new pt,kr=new pt,ul=new pt,Ku=new pt,Qu=new pt,Xr=new pt;function Ch(o,e,i,r,u){for(let f=0,d=o.length-3;f<=d;f+=3){Xr.fromArray(o,f);const h=u.x*Math.abs(Xr.x)+u.y*Math.abs(Xr.y)+u.z*Math.abs(Xr.z),p=e.dot(Xr),m=i.dot(Xr),v=r.dot(Xr);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>h)return!1}return!0}const Sn=new pt,Ju=new Oe;let rT=0;class Yr extends Qr{constructor(e,i,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=IE,this.updateRanges=[],this.gpuType=ia,this.version=0,this._normalizationScale=e!==void 0?Fp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[r+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Ju.fromBufferAttribute(this,i),Ju.applyMatrix3(e),this.setXY(i,Ju.x,Ju.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix3(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix4(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyNormalMatrix(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.transformDirection(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,i,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this}setXYZW(e,i,r,u,f){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),u=this._normalize(u),f=this._normalize(f)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):kE(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):XE(e,this.array)}}class Px extends Yr{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Ix extends Yr{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class La extends Yr{constructor(e,i,r){super(new Float32Array(e),i,r)}}const sT=new yl,cl=new pt,wh=new pt;class zp{constructor(e=new pt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):sT.setFromPoints(e).getCenter(r);let u=0;for(let f=0,d=e.length;f<d;f++)u=Math.max(u,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cl.subVectors(e,this.center);const i=cl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),u=(r-this.radius)*.5;this.center.addScaledVector(cl,u/r),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cl.copy(e.center).add(wh)),this.expandByPoint(cl.copy(e.center).sub(wh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let oT=0;const Ri=new cn,Nh=new kn,Js=new pt,pi=new yl,fl=new yl,Dn=new pt;class Jr extends Qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oT++}),this.uuid=Ml(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(FE(e)?Ix:Px)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new fe().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,i,r){return Ri.makeTranslation(e,i,r),this.applyMatrix4(Ri),this}scale(e,i,r){return Ri.makeScale(e,i,r),this.applyMatrix4(Ri),this}lookAt(e){return Nh.lookAt(e),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let u=0,f=e.length;u<f;u++){const d=e[u];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new La(r,3))}else{const r=Math.min(e.length,i.count);for(let u=0;u<r;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new pt(-1/0,-1/0,-1/0),new pt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,u=i.length;r<u;r++){const f=i[r];pi.setFromBufferAttribute(f),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zp);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new pt,1/0);return}if(e){const r=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];fl.setFromBufferAttribute(h),this.morphTargetsRelative?(Dn.addVectors(pi.min,fl.min),pi.expandByPoint(Dn),Dn.addVectors(pi.max,fl.max),pi.expandByPoint(Dn)):(pi.expandByPoint(fl.min),pi.expandByPoint(fl.max))}pi.getCenter(r);let u=0;for(let f=0,d=e.count;f<d;f++)Dn.fromBufferAttribute(e,f),u=Math.max(u,r.distanceToSquared(Dn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],p=this.morphTargetsRelative;for(let m=0,v=h.count;m<v;m++)Dn.fromBufferAttribute(h,m),p&&(Js.fromBufferAttribute(e,m),Dn.add(Js)),u=Math.max(u,r.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,u=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==r.count)&&(d=new Yr(new Float32Array(4*r.count),4),this.setAttribute("tangent",d));const h=[],p=[],m=new Uint8Array(r.count);for(let $=0;$<r.count;$++)h[$]=new pt,p[$]=new pt;const v=new pt,_=new pt,x=new pt,M=new Oe,b=new Oe,N=new Oe,S=new pt,E=new pt;function D($,V,q){m[$]=m[V]=m[q]=1,v.fromBufferAttribute(r,$),_.fromBufferAttribute(r,V),x.fromBufferAttribute(r,q),M.fromBufferAttribute(f,$),b.fromBufferAttribute(f,V),N.fromBufferAttribute(f,q),_.sub(v),x.sub(v),b.sub(M),N.sub(M);const tt=1/(b.x*N.y-N.x*b.y);isFinite(tt)&&(S.copy(_).multiplyScalar(N.y).addScaledVector(x,-b.y).multiplyScalar(tt),E.copy(x).multiplyScalar(b.x).addScaledVector(_,-N.x).multiplyScalar(tt),h[$].add(S),h[V].add(S),h[q].add(S),p[$].add(E),p[V].add(E),p[q].add(E))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let $=0,V=B.length;$<V;++$){const q=B[$],tt=q.start,ht=q.count;for(let X=tt,it=tt+ht;X<it;X+=3)D(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const U=new pt,z=new pt,I=new pt,y=new pt;function C($){I.fromBufferAttribute(u,$),y.copy(I);const V=h[$];U.copy(V),U.sub(I.multiplyScalar(I.dot(V))).normalize(),z.crossVectors(y,V);const tt=z.dot(p[$])<0?-1:1;d.setXYZW($,U.x,U.y,U.z,tt)}for(let $=0,V=r.count;$<V;++$)m[$]&&C($);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Yr(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let x=0,M=r.count;x<M;x++)r.setXYZ(x,0,0,0);const u=new pt,f=new pt,d=new pt,h=new pt,p=new pt,m=new pt,v=new pt,_=new pt;if(e)for(let x=0,M=e.count;x<M;x+=3){const b=e.getX(x+0),N=e.getX(x+1),S=e.getX(x+2);u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,N),d.fromBufferAttribute(i,S),v.subVectors(d,f),_.subVectors(u,f),v.cross(_),h.fromBufferAttribute(r,b),p.fromBufferAttribute(r,N),m.fromBufferAttribute(r,S),h.add(v),p.add(v),m.add(v),r.setXYZ(b,h.x,h.y,h.z),r.setXYZ(N,p.x,p.y,p.z),r.setXYZ(S,m.x,m.y,m.z)}else for(let x=0,M=i.count;x<M;x+=3)u.fromBufferAttribute(i,x+0),f.fromBufferAttribute(i,x+1),d.fromBufferAttribute(i,x+2),v.subVectors(d,f),_.subVectors(u,f),v.cross(_),r.setXYZ(x+0,v.x,v.y,v.z),r.setXYZ(x+1,v.x,v.y,v.z),r.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Dn.fromBufferAttribute(e,i),Dn.normalize(),e.setXYZ(i,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(h,p){const m=h.array,v=h.itemSize,_=h.normalized,x=new m.constructor(p.length*v);let M=0,b=0;for(let N=0,S=p.length;N<S;N++){h.isInterleavedBufferAttribute?M=p[N]*h.data.stride+h.offset:M=p[N]*v;for(let E=0;E<v;E++)x[b++]=m[M++]}return new Yr(x,v,_)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Jr,r=this.index.array,u=this.attributes;for(const h in u){const p=u[h],m=e(p,r);i.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const p=[],m=f[h];for(let v=0,_=m.length;v<_;v++){const x=m[v],M=e(x,r);p.push(M)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const m=r[p];e.data.attributes[p]=m.toJSON(e.data)}const u={};let f=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let _=0,x=m.length;_<x;_++){const M=m[_];v.push(M.toJSON(e.data))}v.length>0&&(u[p]=v,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const u=e.attributes;for(const m in u){const v=u[m];this.setAttribute(m,v.clone(i))}const f=e.morphAttributes;for(const m in f){const v=[],_=f[m];for(let x=0,M=_.length;x<M;x++)v.push(_[x].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,v=d.length;m<v;m++){const _=d[m];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dh=new pt,lT=new pt,uT=new fe;class pr{constructor(e=new pt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,u){return this.normal.set(e,i,r),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const u=Dh.subVectors(r,i).cross(lT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,r=!0){const u=e.delta(Dh),f=this.normal.dot(u);if(f===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/f;return r===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(u,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||uT.getNormalMatrix(e),u=this.coplanarPoint(Dh).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let cT=0;class El extends Qr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cT++}),this.uuid=Ml(),this.name="",this.type="Material",this.blending=ml,this.side=Zr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fx,this.blendDst=dx,this.blendEquation=eo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=gl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=NE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fh,this.stencilZFail=fh,this.stencilZPass=fh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){ue(`Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){ue(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(r):u&&u.isVector2&&r&&r.isVector2||u&&u.isEuler&&r&&r.isEuler||u&&u.isVector3&&r&&r.isVector3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function u(f){const d=[];for(const h in f){const p=f[h];delete p.metadata,d.push(p)}return d}if(i){const f=u(e.textures),d=u(e.images);f.length>0&&(r.textures=f),d.length>0&&(r.images=d)}return r}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new pr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Oe().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const u=i.length;r=new Array(u);for(let f=0;f!==u;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ra=new pt,Uh=new pt,$u=new pt,tc=new pt;class fT{constructor(e=new pt,i=new pt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ra)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ra.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ra.copy(this.origin).addScaledVector(this.direction,i),Ra.distanceToSquared(e))}distanceSqToSegment(e,i,r,u){Uh.copy(e).add(i).multiplyScalar(.5),$u.copy(i).sub(e).normalize(),tc.copy(this.origin).sub(Uh);const f=e.distanceTo(i)*.5,d=-this.direction.dot($u),h=tc.dot(this.direction),p=-tc.dot($u),m=tc.lengthSq(),v=Math.abs(1-d*d);let _,x,M,b;if(v>0)if(_=d*p-h,x=d*h-p,b=f*v,_>=0)if(x>=-b)if(x<=b){const N=1/v;_*=N,x*=N,M=_*(_+d*x+2*h)+x*(d*_+x+2*p)+m}else x=f,_=Math.max(0,-(d*x+h)),M=-_*_+x*(x+2*p)+m;else x=-f,_=Math.max(0,-(d*x+h)),M=-_*_+x*(x+2*p)+m;else x<=-b?(_=Math.max(0,-(-d*f+h)),x=_>0?-f:Math.min(Math.max(-f,-p),f),M=-_*_+x*(x+2*p)+m):x<=b?(_=0,x=Math.min(Math.max(-f,-p),f),M=x*(x+2*p)+m):(_=Math.max(0,-(d*f+h)),x=_>0?f:Math.min(Math.max(-f,-p),f),M=-_*_+x*(x+2*p)+m);else x=d>0?-f:f,_=Math.max(0,-(d*x+h)),M=-_*_+x*(x+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,_),u&&u.copy(Uh).addScaledVector($u,x),M}intersectSphere(e,i){if(e.radius<0)return null;Ra.subVectors(e.center,this.origin);const r=Ra.dot(this.direction),u=Ra.dot(Ra)-r*r,f=e.radius*e.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=r-d,p=r+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,u,f,d,h,p;const m=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,x=this.origin;return m>=0?(r=(e.min.x-x.x)*m,u=(e.max.x-x.x)*m):(r=(e.max.x-x.x)*m,u=(e.min.x-x.x)*m),v>=0?(f=(e.min.y-x.y)*v,d=(e.max.y-x.y)*v):(f=(e.max.y-x.y)*v,d=(e.min.y-x.y)*v),r>d||f>u||((f>r||isNaN(r))&&(r=f),(d<u||isNaN(u))&&(u=d),_>=0?(h=(e.min.z-x.z)*_,p=(e.max.z-x.z)*_):(h=(e.max.z-x.z)*_,p=(e.min.z-x.z)*_),r>p||h>u)||((h>r||r!==r)&&(r=h),(p<u||u!==u)&&(u=p),u<0)?null:this.at(r>=0?r:u,i)}intersectsBox(e){return this.intersectBox(e,Ra)!==null}intersectTriangle(e,i,r,u,f){const d=this.origin,h=this.direction,p=h.x,m=h.y,v=h.z,_=e.x-d.x,x=e.y-d.y,M=e.z-d.z,b=i.x-d.x,N=i.y-d.y,S=i.z-d.z,E=r.x-d.x,D=r.y-d.y,B=r.z-d.z,U=Math.abs(p),z=Math.abs(m),I=Math.abs(v);let y,C,$,V,q,tt,ht,X,it,Y,k,ct;if(U>=z&&U>=I?($=p,tt=_,it=b,ct=E,p>=0?(y=m,C=v,V=x,q=M,ht=N,X=S,Y=D,k=B):(y=v,C=m,V=M,q=x,ht=S,X=N,Y=B,k=D)):z>=I?($=m,tt=x,it=N,ct=D,m>=0?(y=v,C=p,V=M,q=_,ht=S,X=b,Y=B,k=E):(y=p,C=v,V=_,q=M,ht=b,X=S,Y=E,k=B)):($=v,tt=M,it=S,ct=B,v>=0?(y=p,C=m,V=_,q=x,ht=b,X=N,Y=E,k=D):(y=m,C=p,V=x,q=_,ht=N,X=b,Y=D,k=E)),$===0)return null;const rt=y/$,lt=C/$,Et=1/$,Vt=V-rt*tt,ee=q-lt*tt,w=ht-rt*it,J=X-lt*it,_t=Y-rt*ct,Mt=k-lt*ct,Tt=_t*J-Mt*w,Ht=Vt*Mt-ee*_t,Qt=w*ee-J*Vt;if(u){if(Tt<0||Ht<0||Qt<0)return null}else if((Tt<0||Ht<0||Qt<0)&&(Tt>0||Ht>0||Qt>0))return null;const yt=Tt+Ht+Qt;if(yt===0)return null;const Dt=Et*(Tt*tt+Ht*it+Qt*ct);return(yt>0?Dt<0:Dt>0)?null:this.at(Dt/yt,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fx extends El{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=Np,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yv=new cn,qr=new fT,ec=new zp,Ev=new pt,nc=new pt,ic=new pt,ac=new pt,Lh=new pt,rc=new pt,Tv=new pt,sc=new pt;class Sr extends kn{constructor(e=new Jr,i=new Fx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const r=this.geometry,u=r.attributes.position,f=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(u,e);const h=this.morphTargetInfluences;if(f&&h){rc.set(0,0,0);for(let p=0,m=f.length;p<m;p++){const v=h[p],_=f[p];v!==0&&(Lh.fromBufferAttribute(_,e),d?rc.addScaledVector(Lh,v):rc.addScaledVector(Lh.sub(i),v))}i.add(rc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const r=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ec.copy(r.boundingSphere),ec.applyMatrix4(f),qr.copy(e.ray).recast(e.near),!(ec.containsPoint(qr.origin)===!1&&(qr.intersectSphere(ec,Ev)===null||qr.origin.distanceToSquared(Ev)>(e.far-e.near)**2))&&(yv.copy(f).invert(),qr.copy(e.ray).applyMatrix4(yv),!(r.boundingBox!==null&&qr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,qr)))}_computeIntersections(e,i,r){let u;const f=this.geometry,d=this.material,h=f.index,p=f.attributes.position,m=f.attributes.uv,v=f.attributes.uv1,_=f.attributes.normal,x=f.groups,M=f.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,N=x.length;b<N;b++){const S=x[b],E=d[S.materialIndex],D=Math.max(S.start,M.start),B=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let U=D,z=B;U<z;U+=3){const I=h.getX(U),y=h.getX(U+1),C=h.getX(U+2);u=oc(this,E,e,r,m,v,_,I,y,C),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=S.materialIndex,i.push(u))}}else{const b=Math.max(0,M.start),N=Math.min(h.count,M.start+M.count);for(let S=b,E=N;S<E;S+=3){const D=h.getX(S),B=h.getX(S+1),U=h.getX(S+2);u=oc(this,d,e,r,m,v,_,D,B,U),u&&(u.faceIndex=Math.floor(S/3),i.push(u))}}else if(p!==void 0)if(Array.isArray(d))for(let b=0,N=x.length;b<N;b++){const S=x[b],E=d[S.materialIndex],D=Math.max(S.start,M.start),B=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let U=D,z=B;U<z;U+=3){const I=U,y=U+1,C=U+2;u=oc(this,E,e,r,m,v,_,I,y,C),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=S.materialIndex,i.push(u))}}else{const b=Math.max(0,M.start),N=Math.min(p.count,M.start+M.count);for(let S=b,E=N;S<E;S+=3){const D=S,B=S+1,U=S+2;u=oc(this,d,e,r,m,v,_,D,B,U),u&&(u.faceIndex=Math.floor(S/3),i.push(u))}}}}function dT(o,e,i,r,u,f,d,h){let p;if(e.side===ii?p=r.intersectTriangle(d,f,u,!0,h):p=r.intersectTriangle(u,f,d,e.side===Zr,h),p===null)return null;sc.copy(h),sc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(sc);return m<i.near||m>i.far?null:{distance:m,point:sc.clone(),object:o}}function oc(o,e,i,r,u,f,d,h,p,m){o.getVertexPosition(h,nc),o.getVertexPosition(p,ic),o.getVertexPosition(m,ac);const v=dT(o,e,i,r,nc,ic,ac,Tv);if(v){const _=new pt;Gi.getBarycoord(Tv,nc,ic,ac,_),u&&(v.uv=Gi.getInterpolatedAttribute(u,h,p,m,_,new Oe)),f&&(v.uv1=Gi.getInterpolatedAttribute(f,h,p,m,_,new Oe)),d&&(v.normal=Gi.getInterpolatedAttribute(d,h,p,m,_,new pt),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const x={a:h,b:p,c:m,normal:new pt,materialIndex:0};Gi.getNormal(nc,ic,ac,x.normal),v.face=x,v.barycoord=_}return v}class hT extends jn{constructor(e=null,i=1,r=1,u,f,d,h,p,m=zn,v=zn,_,x){super(null,d,h,p,m,v,u,f,_,x),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wr=new zp,pT=new Oe(.5,.5),lc=new pt;class Sl{constructor(e=new pr,i=new pr,r=new pr,u=new pr,f=new pr,d=new pr){this.planes=[e,i,r,u,f,d]}set(e,i,r,u,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(r),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Vi,r=!1){const u=this.planes,f=e.elements,d=f[0],h=f[1],p=f[2],m=f[3],v=f[4],_=f[5],x=f[6],M=f[7],b=f[8],N=f[9],S=f[10],E=f[11],D=f[12],B=f[13],U=f[14],z=f[15];if(u[0].setComponents(m-d,M-v,E-b,z-D).normalize(),u[1].setComponents(m+d,M+v,E+b,z+D).normalize(),u[2].setComponents(m+h,M+_,E+N,z+B).normalize(),u[3].setComponents(m-h,M-_,E-N,z-B).normalize(),r)u[4].setComponents(p,x,S,U).normalize(),u[5].setComponents(m-p,M-x,E-S,z-U).normalize();else if(u[4].setComponents(m-p,M-x,E-S,z-U).normalize(),i===Vi)u[5].setComponents(m+p,M+x,E+S,z+U).normalize();else if(i===xl)u[5].setComponents(p,x,S,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Wr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){Wr.center.set(0,0,0);const i=pT.distanceTo(e.center);return Wr.radius=.7071067811865476+i,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){const i=this.planes,r=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const u=i[r];if(lc.x=u.normal.x>0?e.max.x:e.min.x,lc.y=u.normal.y>0?e.max.y:e.min.y,lc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(lc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const bv=new cn;class Hp{constructor(){this.coordinateSystem=Vi,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,r=this._frustums;for(let u=0;u<i.length;u++){const f=i[u];bv.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),r[u]===void 0&&(r[u]=new Sl),r[u].setFromProjectionMatrix(bv,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,r=e._frustums;for(let u=0;u<e._count;u++)i[u]===void 0&&(i[u]=new Sl),i[u].copy(r[u]);return this._count=e._count,this}clone(){return new Hp().copy(this)}}class Bx extends jn{constructor(e=[],i=ao,r,u,f,d,h,p,m,v){super(e,i,r,u,f,d,h,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class so extends jn{constructor(e,i,r=sa,u,f,d,h=zn,p=zn,m,v=vr,_=1){if(v!==vr&&v!==_r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:i,depth:_};super(x,u,f,d,h,p,v,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class zx extends so{constructor(e,i=sa,r=ao,u,f,d=zn,h=zn,p,m=vr){const v={width:e,height:e,depth:1},_=[v,v,v,v,v,v];super(e,e,i,r,u,f,d,h,p,m),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Hx extends jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class uo extends Jr{constructor(e=1,i=1,r=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const p=[],m=[],v=[],_=[];let x=0,M=0;b("z","y","x",-1,-1,r,i,e,d,f,0),b("z","y","x",1,-1,r,i,-e,d,f,1),b("x","z","y",1,1,e,r,i,u,d,2),b("x","z","y",1,-1,e,r,-i,u,d,3),b("x","y","z",1,-1,e,i,r,u,f,4),b("x","y","z",-1,-1,e,i,-r,u,f,5),this.setIndex(p),this.setAttribute("position",new La(m,3)),this.setAttribute("normal",new La(v,3)),this.setAttribute("uv",new La(_,2));function b(N,S,E,D,B,U,z,I,y,C,$){const V=U/y,q=z/C,tt=U/2,ht=z/2,X=I/2,it=y+1,Y=C+1;let k=0,ct=0;const rt=new pt;for(let lt=0;lt<Y;lt++){const Et=lt*q-ht;for(let Vt=0;Vt<it;Vt++){const ee=Vt*V-tt;rt[N]=ee*D,rt[S]=Et*B,rt[E]=X,m.push(rt.x,rt.y,rt.z),rt[N]=0,rt[S]=0,rt[E]=I>0?1:-1,v.push(rt.x,rt.y,rt.z),_.push(Vt/y),_.push(1-lt/C),k+=1}}for(let lt=0;lt<C;lt++)for(let Et=0;Et<y;Et++){const Vt=x+Et+it*lt,ee=x+Et+it*(lt+1),w=x+(Et+1)+it*(lt+1),J=x+(Et+1)+it*lt;p.push(Vt,ee,J),p.push(ee,w,J),ct+=6}h.addGroup(M,ct,$),M+=ct,x+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class wc extends Jr{constructor(e=1,i=1,r=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:u};const f=e/2,d=i/2,h=Math.floor(r),p=Math.floor(u),m=h+1,v=p+1,_=e/h,x=i/p,M=[],b=[],N=[],S=[];for(let E=0;E<v;E++){const D=E*x-d;for(let B=0;B<m;B++){const U=B*_-f;b.push(U,-D,0),N.push(0,0,1),S.push(B/h),S.push(1-E/p)}}for(let E=0;E<p;E++)for(let D=0;D<h;D++){const B=D+m*E,U=D+m*(E+1),z=D+1+m*(E+1),I=D+1+m*E;M.push(B,U,I),M.push(U,z,I)}this.setIndex(M),this.setAttribute("position",new La(b,3)),this.setAttribute("normal",new La(N,3)),this.setAttribute("uv",new La(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.width,e.height,e.widthSegments,e.heightSegments)}}function oo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const u=o[i][r];if(Av(u))u.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=u.clone();else if(Array.isArray(u))if(Av(u[0])){const f=[];for(let d=0,h=u.length;d<h;d++)f[d]=u[d].clone();e[i][r]=f}else e[i][r]=u.slice();else e[i][r]=u}}return e}function Zn(o){const e={};for(let i=0;i<o.length;i++){const r=oo(o[i]);for(const u in r)e[u]=r[u]}return e}function Av(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function mT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Gx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:we.workingColorSpace}const gT={clone:oo,merge:Zn};var _T=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kr extends El{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_T,this.fragmentShader=vT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=mT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?i.uniforms[u]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[u]={type:"m4",value:d.toArray()}:i.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const u in this.extensions)this.extensions[u]===!0&&(r[u]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const r in e.uniforms){const u=e.uniforms[r];switch(this.uniforms[r]={},u.type){case"t":this.uniforms[r].value=i[u.value]||null;break;case"c":this.uniforms[r].value=new Re().setHex(u.value);break;case"v2":this.uniforms[r].value=new Oe().fromArray(u.value);break;case"v3":this.uniforms[r].value=new pt().fromArray(u.value);break;case"v4":this.uniforms[r].value=new un().fromArray(u.value);break;case"m3":this.uniforms[r].value=new fe().fromArray(u.value);break;case"m4":this.uniforms[r].value=new cn().fromArray(u.value);break;default:this.uniforms[r].value=u.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class xT extends Kr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ST extends El{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ep,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=Np,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class MT extends El{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=CE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yT extends El{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Vx extends kn{static registerNode(e){this.prototype._lightNode=e}constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=i}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}const Oh=new cn,Rv=new pt,Cv=new pt;class ET{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new cn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sl,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera;Rv.setFromMatrixPosition(e.matrixWorld),i.position.copy(Rv),Cv.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Cv),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(e,i,r,u){Oh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(Oh,e.coordinateSystem,e.reversedDepth);const f=this._frameExtents,d=u?u.z/f.x:1,h=u?u.w/f.y:1,p=u?u.x/f.x:0,m=u?u.y/f.y:0;e.coordinateSystem===xl||e.reversedDepth?i.set(.5*d,0,0,.5*d+p,0,.5*h,0,.5*h+m,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+p,0,.5*h,0,.5*h+m,0,0,.5,.5,0,0,0,1),i.multiply(Oh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const uc=new pt,cc=new lo,ta=new pt;class kx extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new cn,this.projectionMatrix=new cn,this.projectionMatrixInverse=new cn,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uc,cc,ta),ta.x===1&&ta.y===1&&ta.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,cc,ta.set(1,1,1)).invert()}updateWorldMatrix(e,i,r=!1){super.updateWorldMatrix(e,i,r),this.matrixWorld.decompose(uc,cc,ta),ta.x===1&&ta.y===1&&ta.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,cc,ta.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const hr=new pt,wv=new Oe,Nv=new Oe;class Hi extends kx{constructor(e=50,i=1,r=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Tp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(dh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tp*2*Math.atan(Math.tan(dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hr.x,hr.y).multiplyScalar(-e/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(hr.x,hr.y).multiplyScalar(-e/hr.z)}getViewSize(e,i){return this.getViewBounds(e,wv,Nv),i.subVectors(Nv,wv)}setViewOffset(e,i,r,u,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(dh*.5*this.fov)/this.zoom,r=2*i,u=this.aspect*r,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;f+=d.offsetX*u/p,i-=d.offsetY*r/m,u*=d.width/p,r*=d.height/m}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class Xx extends kx{constructor(e=-1,i=1,r=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=r-e,d=r+e,h=u+i,p=u-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=v*this.view.offsetY,p=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class TT extends ET{constructor(){super(new Xx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qx extends Vx{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new TT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}class Wx extends Vx{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}const $s=-90,to=1;class bp extends kn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Hi($s,to,e,i);u.layers=this.layers,this.add(u);const f=new Hi($s,to,e,i);f.layers=this.layers,this.add(f);const d=new Hi($s,to,e,i);d.layers=this.layers,this.add(d);const h=new Hi($s,to,e,i);h.layers=this.layers,this.add(h);const p=new Hi($s,to,e,i);p.layers=this.layers,this.add(p);const m=new Hi($s,to,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,u,f,d,h,p]=i;for(const m of i)this.remove(m);if(e===Vi)r.up.set(0,1,0),r.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===xl)r.up.set(0,-1,0),r.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,p,m,v]=this.children,_=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const N=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(r,0,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(r,1,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(r,2,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(r,3,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(r,4,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),r.texture.mipmapsAutoUpdate=N,e.setRenderTarget(r,5,u),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,v),e.setRenderTarget(_,x,M),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class bT extends Hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class AT{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ue("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function Dv(o,e,i,r){const u=RT(r);switch(i){case bx:return o*e;case Rx:return o*e/u.components*u.byteLength;case Op:return o*e/u.components*u.byteLength;case jr:return o*e*2/u.components*u.byteLength;case Pp:return o*e*2/u.components*u.byteLength;case Ax:return o*e*3/u.components*u.byteLength;case aa:return o*e*4/u.components*u.byteLength;case Ip:return o*e*4/u.components*u.byteLength;case pc:case mc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case gc:case _c:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Zh:case Kh:return Math.max(o,16)*Math.max(e,8)/4;case Yh:case jh:return Math.max(o,8)*Math.max(e,8)/2;case Qh:case Jh:case tp:case ep:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case $h:case Mc:case np:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ip:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ap:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case rp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case sp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case op:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case lp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case up:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case cp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case fp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case dp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case hp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case pp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case mp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case gp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case _p:case vp:case xp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Sp:case Mp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case yc:case yp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function RT(o){switch(o){case mi:case Mx:return{byteLength:1,components:1};case vl:case yx:case oa:return{byteLength:2,components:1};case Up:case Lp:return{byteLength:2,components:4};case sa:case Dp:case ia:return{byteLength:4,components:1};case Ex:case Tx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wp}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yx(){let o=null,e=!1,i=null,r=null;function u(f,d){r=o.requestAnimationFrame(u),i(f,d)}return{start:function(){e!==!0&&i!==null&&o!==null&&(r=o.requestAnimationFrame(u),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function CT(o){const e=new WeakMap;function i(h,p){const m=h.array,v=h.usage,_=m.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,m,v),h.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:_}}function r(h,p,m){const v=p.array,_=p.updateRanges;if(o.bindBuffer(m,h),_.length===0)o.bufferSubData(m,0,v);else{_.sort((M,b)=>M.start-b.start);let x=0;for(let M=1;M<_.length;M++){const b=_[x],N=_[M];N.start<=b.start+b.count+1?b.count=Math.max(b.count,N.start+N.count-b.start):(++x,_[x]=N)}_.length=x+1;for(let M=0,b=_.length;M<b;M++){const N=_[M];o.bufferSubData(m,N.start*v.BYTES_PER_ELEMENT,v,N.start,N.count)}p.clearUpdateRanges()}p.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(o.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,h,p),m.version=h.version}}return{get:u,remove:f,update:d}}var wT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,NT=`#ifdef USE_ALPHAHASH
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
#endif`,DT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,UT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,LT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,OT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,PT=`#ifdef USE_AOMAP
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
#endif`,IT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,FT=`#ifdef USE_BATCHING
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
#endif`,BT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,HT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,GT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,VT=`#ifdef USE_IRIDESCENCE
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
#endif`,kT=`#ifdef USE_BUMPMAP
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
#endif`,XT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,WT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,YT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ZT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,KT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,QT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,JT=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,$T=`vec3 transformedNormal = objectNormal;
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
#endif`,tb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ib=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ab="gl_FragColor = linearToOutputTexel( gl_FragColor );",rb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ob=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lb=`#ifdef USE_ENVMAP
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
#endif`,ub=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,db=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mb=`#ifdef USE_GRADIENTMAP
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
}`,gb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_b=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xb=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Sb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Mb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,Ab=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,Rb=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Cb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Db=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ub=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ob=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ib=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bb=`#if defined( USE_POINTS_UV )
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
#endif`,zb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xb=`#ifdef USE_MORPHTARGETS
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
#endif`,qb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qb=`#ifdef USE_NORMALMAP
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
#endif`,Jb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$b=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,aA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,fA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,dA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,hA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,pA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mA=`#ifdef USE_SKINNING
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
#endif`,gA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_A=`#ifdef USE_SKINNING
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
#endif`,vA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,MA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yA=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,EA=`#ifdef USE_TRANSMISSION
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
#endif`,TA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,bA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,AA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,RA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const CA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wA=`uniform sampler2D t2D;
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
}`,NA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OA=`#include <common>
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
}`,PA=`#if DEPTH_PACKING == 3200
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
}`,IA=`#define DISTANCE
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
}`,FA=`#define DISTANCE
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
void main() {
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
}`,BA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HA=`uniform float scale;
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
}`,GA=`uniform vec3 diffuse;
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
}`,VA=`#include <common>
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
}`,kA=`uniform vec3 diffuse;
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
}`,XA=`#define LAMBERT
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
}`,qA=`#define LAMBERT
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
}`,WA=`#define MATCAP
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
}`,YA=`#define MATCAP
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
}`,ZA=`#define NORMAL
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
}`,jA=`#define NORMAL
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
}`,KA=`#define PHONG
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
}`,QA=`#define PHONG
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
}`,JA=`#define STANDARD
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
}`,$A=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,t1=`#define TOON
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
}`,e1=`#define TOON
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
}`,n1=`uniform float size;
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
}`,i1=`uniform vec3 diffuse;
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
}`,a1=`#include <common>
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
}`,r1=`uniform vec3 color;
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
}`,s1=`uniform float rotation;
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
}`,o1=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:wT,alphahash_pars_fragment:NT,alphamap_fragment:DT,alphamap_pars_fragment:UT,alphatest_fragment:LT,alphatest_pars_fragment:OT,aomap_fragment:PT,aomap_pars_fragment:IT,batching_pars_vertex:FT,batching_vertex:BT,begin_vertex:zT,beginnormal_vertex:HT,bsdfs:GT,iridescence_fragment:VT,bumpmap_pars_fragment:kT,clipping_planes_fragment:XT,clipping_planes_pars_fragment:qT,clipping_planes_pars_vertex:WT,clipping_planes_vertex:YT,color_fragment:ZT,color_pars_fragment:jT,color_pars_vertex:KT,color_vertex:QT,common:JT,defaultnormal_vertex:$T,displacementmap_pars_vertex:tb,displacementmap_vertex:eb,emissivemap_fragment:nb,emissivemap_pars_fragment:ib,colorspace_fragment:ab,colorspace_pars_fragment:rb,envmap_fragment:sb,envmap_common_pars_fragment:ob,envmap_pars_fragment:lb,envmap_pars_vertex:ub,envmap_physical_pars_fragment:Sb,envmap_vertex:cb,fog_vertex:fb,fog_pars_vertex:db,fog_fragment:hb,fog_pars_fragment:pb,gradientmap_pars_fragment:mb,lightmap_pars_fragment:gb,lights_lambert_fragment:_b,lights_lambert_pars_fragment:vb,lights_pars_begin:xb,lights_toon_fragment:Mb,lights_toon_pars_fragment:yb,lights_phong_fragment:Eb,lights_phong_pars_fragment:Tb,lights_physical_fragment:bb,lights_physical_pars_fragment:Ab,lights_fragment_begin:Rb,lights_fragment_maps:Cb,lights_fragment_end:wb,lightprobes_pars_fragment:Nb,logdepthbuf_fragment:Db,logdepthbuf_pars_fragment:Ub,logdepthbuf_pars_vertex:Lb,logdepthbuf_vertex:Ob,map_fragment:Pb,map_pars_fragment:Ib,map_particle_fragment:Fb,map_particle_pars_fragment:Bb,metalnessmap_fragment:zb,metalnessmap_pars_fragment:Hb,morphinstance_vertex:Gb,morphcolor_vertex:Vb,morphnormal_vertex:kb,morphtarget_pars_vertex:Xb,morphtarget_vertex:qb,normal_fragment_begin:Wb,normal_fragment_maps:Yb,normal_pars_fragment:Zb,normal_pars_vertex:jb,normal_vertex:Kb,normalmap_pars_fragment:Qb,clearcoat_normal_fragment_begin:Jb,clearcoat_normal_fragment_maps:$b,clearcoat_pars_fragment:tA,iridescence_pars_fragment:eA,opaque_fragment:nA,packing:iA,premultiplied_alpha_fragment:aA,project_vertex:rA,dithering_fragment:sA,dithering_pars_fragment:oA,roughnessmap_fragment:lA,roughnessmap_pars_fragment:uA,shadowmap_pars_fragment:cA,shadowmap_pars_vertex:fA,shadowmap_vertex:dA,shadowmask_pars_fragment:hA,skinbase_vertex:pA,skinning_pars_vertex:mA,skinning_vertex:gA,skinnormal_vertex:_A,specularmap_fragment:vA,specularmap_pars_fragment:xA,tonemapping_fragment:SA,tonemapping_pars_fragment:MA,transmission_fragment:yA,transmission_pars_fragment:EA,uv_pars_fragment:TA,uv_pars_vertex:bA,uv_vertex:AA,worldpos_vertex:RA,background_vert:CA,background_frag:wA,backgroundCube_vert:NA,backgroundCube_frag:DA,cube_vert:UA,cube_frag:LA,depth_vert:OA,depth_frag:PA,distance_vert:IA,distance_frag:FA,equirect_vert:BA,equirect_frag:zA,linedashed_vert:HA,linedashed_frag:GA,meshbasic_vert:VA,meshbasic_frag:kA,meshlambert_vert:XA,meshlambert_frag:qA,meshmatcap_vert:WA,meshmatcap_frag:YA,meshnormal_vert:ZA,meshnormal_frag:jA,meshphong_vert:KA,meshphong_frag:QA,meshphysical_vert:JA,meshphysical_frag:$A,meshtoon_vert:t1,meshtoon_frag:e1,points_vert:n1,points_frag:i1,shadow_vert:a1,shadow_frag:r1,sprite_vert:s1,sprite_frag:o1},kt={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},na={basic:{uniforms:Zn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Zn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Zn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Zn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Zn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Re(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Zn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Zn([kt.points,kt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Zn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Zn([kt.common,kt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Zn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Zn([kt.sprite,kt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Zn([kt.common,kt.displacementmap,{referencePosition:{value:new pt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Zn([kt.lights,kt.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};na.physical={uniforms:Zn([na.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const fc={r:0,b:0,g:0},l1=new cn,Zx=new fe;Zx.set(-1,0,0,0,1,0,0,0,1);function u1(o,e,i,r,u,f){const d=new Re(0);let h=u===!0?0:1,p,m,v=null,_=0,x=null;function M(D){let B=D.isScene===!0?D.background:null;if(B&&B.isTexture){const U=D.backgroundBlurriness>0;B=e.get(B,U)}return B}function b(D){let B=!1;const U=M(D);U===null?S(d,h):U&&U.isColor&&(S(U,1),B=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,f):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||B)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function N(D,B){const U=M(B);U&&U.isCubeTexture?(m===void 0&&(m=new Sr(new uo(1,1,1),new Kr({name:"BackgroundCubeMaterial",uniforms:oo(na.backgroundCube.uniforms),vertexShader:na.backgroundCube.vertexShader,fragmentShader:na.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(z,I,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(m)),m.material.uniforms.envMap.value=U,m.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(l1.makeRotationFromEuler(B.backgroundRotation)).transpose(),U.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(Zx),m.material.toneMapped=we.getTransfer(U.colorSpace)!==je,(v!==U||_!==U.version||x!==o.toneMapping)&&(m.material.needsUpdate=!0,v=U,_=U.version,x=o.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null)):U&&U.isTexture&&(p===void 0&&(p=new Sr(new wc(2,2),new Kr({name:"BackgroundMaterial",uniforms:oo(na.background.uniforms),vertexShader:na.background.vertexShader,fragmentShader:na.background.fragmentShader,side:Zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(p)),p.material.uniforms.t2D.value=U,p.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,p.material.toneMapped=we.getTransfer(U.colorSpace)!==je,U.matrixAutoUpdate===!0&&U.updateMatrix(),p.material.uniforms.uvTransform.value.copy(U.matrix),(v!==U||_!==U.version||x!==o.toneMapping)&&(p.material.needsUpdate=!0,v=U,_=U.version,x=o.toneMapping),p.layers.enableAll(),D.unshift(p,p.geometry,p.material,0,0,null))}function S(D,B){D.getRGB(fc,Gx(o)),i.buffers.color.setClear(fc.r,fc.g,fc.b,B,f)}function E(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(D,B=1){d.set(D),h=B,S(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(D){h=D,S(d,h)},render:b,addToRenderList:N,dispose:E}}function c1(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},u=x(null);let f=u,d=!1;function h(q,tt,ht,X,it){let Y=!1;const k=_(q,X,ht,tt);f!==k&&(f=k,m(f.object)),Y=M(q,X,ht,it),Y&&b(q,X,ht,it),it!==null&&e.update(it,o.ELEMENT_ARRAY_BUFFER),(Y||d)&&(d=!1,U(q,tt,ht,X),it!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(it).buffer))}function p(){return o.createVertexArray()}function m(q){return o.bindVertexArray(q)}function v(q){return o.deleteVertexArray(q)}function _(q,tt,ht,X){const it=X.wireframe===!0;let Y=r[tt.id];Y===void 0&&(Y={},r[tt.id]=Y);const k=q.isInstancedMesh===!0?q.id:0;let ct=Y[k];ct===void 0&&(ct={},Y[k]=ct);let rt=ct[ht.id];rt===void 0&&(rt={},ct[ht.id]=rt);let lt=rt[it];return lt===void 0&&(lt=x(p()),rt[it]=lt),lt}function x(q){const tt=[],ht=[],X=[];for(let it=0;it<i;it++)tt[it]=0,ht[it]=0,X[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:tt,enabledAttributes:ht,attributeDivisors:X,object:q,attributes:{},index:null}}function M(q,tt,ht,X){const it=f.attributes,Y=tt.attributes;let k=0;const ct=ht.getAttributes();for(const rt in ct)if(ct[rt].location>=0){const Et=it[rt];let Vt=Y[rt];if(Vt===void 0&&(rt==="instanceMatrix"&&q.instanceMatrix&&(Vt=q.instanceMatrix),rt==="instanceColor"&&q.instanceColor&&(Vt=q.instanceColor)),Et===void 0||Et.attribute!==Vt||Vt&&Et.data!==Vt.data)return!0;k++}return f.attributesNum!==k||f.index!==X}function b(q,tt,ht,X){const it={},Y=tt.attributes;let k=0;const ct=ht.getAttributes();for(const rt in ct)if(ct[rt].location>=0){let Et=Y[rt];Et===void 0&&(rt==="instanceMatrix"&&q.instanceMatrix&&(Et=q.instanceMatrix),rt==="instanceColor"&&q.instanceColor&&(Et=q.instanceColor));const Vt={};Vt.attribute=Et,Et&&Et.data&&(Vt.data=Et.data),it[rt]=Vt,k++}f.attributes=it,f.attributesNum=k,f.index=X}function N(){const q=f.newAttributes;for(let tt=0,ht=q.length;tt<ht;tt++)q[tt]=0}function S(q){E(q,0)}function E(q,tt){const ht=f.newAttributes,X=f.enabledAttributes,it=f.attributeDivisors;ht[q]=1,X[q]===0&&(o.enableVertexAttribArray(q),X[q]=1),it[q]!==tt&&(o.vertexAttribDivisor(q,tt),it[q]=tt)}function D(){const q=f.newAttributes,tt=f.enabledAttributes;for(let ht=0,X=tt.length;ht<X;ht++)tt[ht]!==q[ht]&&(o.disableVertexAttribArray(ht),tt[ht]=0)}function B(q,tt,ht,X,it,Y,k){k===!0?o.vertexAttribIPointer(q,tt,ht,it,Y):o.vertexAttribPointer(q,tt,ht,X,it,Y)}function U(q,tt,ht,X){N();const it=X.attributes,Y=ht.getAttributes(),k=tt.defaultAttributeValues;for(const ct in Y){const rt=Y[ct];if(rt.location>=0){let lt=it[ct];if(lt===void 0&&(ct==="instanceMatrix"&&q.instanceMatrix&&(lt=q.instanceMatrix),ct==="instanceColor"&&q.instanceColor&&(lt=q.instanceColor)),lt!==void 0){const Et=lt.normalized,Vt=lt.itemSize,ee=e.get(lt);if(ee===void 0)continue;const w=ee.buffer,J=ee.type,_t=ee.bytesPerElement,Mt=J===o.INT||J===o.UNSIGNED_INT||lt.gpuType===Dp;if(lt.isInterleavedBufferAttribute){const Tt=lt.data,Ht=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,Qt=lt.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let yt=0;yt<rt.locationSize;yt++)E(rt.location+yt,Tt.meshPerAttribute);q.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let yt=0;yt<rt.locationSize;yt++)S(rt.location+yt);o.bindBuffer(o.ARRAY_BUFFER,w);for(let yt=0;yt<rt.locationSize;yt++)B(rt.location+yt,Vt/rt.locationSize,J,Et,Ht*_t,(Qt+Vt/rt.locationSize*yt)*_t,Mt)}else{if(lt.isInstancedBufferAttribute){for(let Tt=0;Tt<rt.locationSize;Tt++)E(rt.location+Tt,lt.meshPerAttribute);q.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Tt=0;Tt<rt.locationSize;Tt++)S(rt.location+Tt);o.bindBuffer(o.ARRAY_BUFFER,w);for(let Tt=0;Tt<rt.locationSize;Tt++)B(rt.location+Tt,Vt/rt.locationSize,J,Et,Vt*_t,Vt/rt.locationSize*Tt*_t,Mt)}}else if(k!==void 0){const Et=k[ct];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(rt.location,Et);break;case 3:o.vertexAttrib3fv(rt.location,Et);break;case 4:o.vertexAttrib4fv(rt.location,Et);break;default:o.vertexAttrib1fv(rt.location,Et)}}}}D()}function z(){$();for(const q in r){const tt=r[q];for(const ht in tt){const X=tt[ht];for(const it in X){const Y=X[it];for(const k in Y)v(Y[k].object),delete Y[k];delete X[it]}}delete r[q]}}function I(q){if(r[q.id]===void 0)return;const tt=r[q.id];for(const ht in tt){const X=tt[ht];for(const it in X){const Y=X[it];for(const k in Y)v(Y[k].object),delete Y[k];delete X[it]}}delete r[q.id]}function y(q){for(const tt in r){const ht=r[tt];for(const X in ht){const it=ht[X];if(it[q.id]===void 0)continue;const Y=it[q.id];for(const k in Y)v(Y[k].object),delete Y[k];delete it[q.id]}}}function C(q){for(const tt in r){const ht=r[tt],X=q.isInstancedMesh===!0?q.id:0,it=ht[X];if(it!==void 0){for(const Y in it){const k=it[Y];for(const ct in k)v(k[ct].object),delete k[ct];delete it[Y]}delete ht[X],Object.keys(ht).length===0&&delete r[tt]}}}function $(){V(),d=!0,f!==u&&(f=u,m(f.object))}function V(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:$,resetDefaultState:V,dispose:z,releaseStatesOfGeometry:I,releaseStatesOfObject:C,releaseStatesOfProgram:y,initAttributes:N,enableAttribute:S,disableUnusedAttributes:D}}function f1(o,e,i){let r;function u(p){r=p}function f(p,m){o.drawArrays(r,p,m),i.update(m,r,1)}function d(p,m,v){v!==0&&(o.drawArraysInstanced(r,p,m,v),i.update(m,r,v))}function h(p,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,m,0,v);let x=0;for(let M=0;M<v;M++)x+=m[M];i.update(x,r,1)}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h}function d1(o,e,i,r){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(y){return!(y!==aa&&r.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(y){const C=y===oa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==mi&&y!==ia&&!C&&r.convert(y)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(y){if(y==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=p(m);v!==m&&(ue("WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const _=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=i.logarithmicDepthBuffer===!0&&_===!1;i.reversedDepthBuffer===!0&&_===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&_===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),E=o.getParameter(o.MAX_VERTEX_ATTRIBS),D=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),B=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=o.getParameter(o.MAX_SAMPLES),I=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:x,reversedDepthBuffer:_,maxTextures:M,maxVertexTextures:b,maxTextureSize:N,maxCubemapSize:S,maxAttributes:E,maxVertexUniforms:D,maxVaryings:B,maxFragmentUniforms:U,maxSamples:z,samples:I}}function h1(o){const e=this;let i=null,r=0,u=!1,f=!1;const d=new pr,h=new fe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const M=_.length!==0||x||r!==0||u;return u=x,r=_.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,x){i=v(_,x,0)},this.setState=function(_,x,M){const b=_.clippingPlanes,N=_.clipIntersection,S=_.clipShadows,E=o.get(_);if(!u||b===null||b.length===0||f&&!S)f?v(null):m();else{const D=f?0:r,B=D*4;let U=E.clippingState||null;p.value=U,U=v(b,x,B,M);for(let z=0;z!==B;++z)U[z]=i[z];E.clippingState=U,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=D}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(_,x,M,b){const N=_!==null?_.length:0;let S=null;if(N!==0){if(S=p.value,b!==!0||S===null){const E=M+N*4,D=x.matrixWorldInverse;h.getNormalMatrix(D),(S===null||S.length<E)&&(S=new Float32Array(E));for(let B=0,U=M;B!==N;++B,U+=4)d.copy(_[B]).applyMatrix4(D,h),d.normal.toArray(S,U),S[U+3]=d.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=N,e.numIntersection=0,S}}class Gp extends ra{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},u=[r,r,r,r,r,r];this.texture=new Bx(u),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new uo(5,5,5),f=new Kr({name:"CubemapFromEquirect",uniforms:oo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ii,blending:no});f.uniforms.tEquirect.value=i;const d=new Sr(u,f),h=i.minFilter;return i.minFilter===gr&&(i.minFilter=ni),new bp(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,r=!0,u=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,u);e.setRenderTarget(f)}}const Uv=256,p1=3,m1=20,jx=256,Kx=16,g1=3,_1=new pt,v1=new Re;class Ac{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bp(1,10,null),this._boxMesh=new Sr(new uo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,r=.1,u=100,f={}){const{size:d=256,position:h=_1}=f,p=this._renderer;this._setSize(d);const m=this._allocateTarget(),v=this._getSourceTarget(!0);i>0&&(v.texture.mipmapsAutoUpdate=!1);const _=p.autoClear,x=p.autoClearColor,M=p.autoClearDepth,b=p.autoClearStencil,N=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,N===null&&(e.background=p.getClearColor(v1));const S=new bp(r,u,v);return S.position.copy(h),S.update(p,e),p.autoClear=_,p.autoClearColor=x,p.autoClearDepth=M,p.autoClearStencil=b,e.background=N,i>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ov(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(Uv,VE(e))}_fromTexture(e,i){e.mapping===ao||e.mapping===_l?this._setSize(e.image.length===0?Uv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,i=Lv(e,!1,!1),r=Math.log2(e)-p1;for(let u=0;u<=r;u++)i.texture.mipmaps.push({width:e>>u,height:e>>u});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Lv(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,r){const u=this._boxMesh,f=this._cubeCamera;u.material=r,f.renderTarget=e,f.activeMipmapLevel=i;const d=e.width>>i;e.viewport.set(0,0,d,d),f.update(this._renderer,u),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===ao||e.mapping===_l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pv()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ov()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=x1(),this._integrationMaterial=S1());const i=this._cubeSize,r=e.texture.mipmaps.length-1,u=this._ggxMaterial.uniforms;u.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/Kx);for(let d=0;d<=r;d++){const h=Ac.lodToRoughness(d,r);if(d>r-g1)f.roughness.value=h,this._renderCube(e,d,this._integrationMaterial);else{const p=h>0?Math.log2(i)+.5*Math.log2(6/(jx*Math.pow(h,4)))+.5:0;u.roughness.value=h,u.lodBias.value=p,this._renderCube(e,d,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=M1());const r=this._blurMaterial,u=r.uniforms,f=this._sourceTarget;u.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,u.envMap.value=f.texture,this._renderCube(e,0,r),u.envMap.value=e.texture,this._renderCube(f,0,r)}}function Lv(o,e,i){return new Gp(o,{minFilter:gr,generateMipmaps:e,type:oa,colorSpace:Ec,depthBuffer:i})}function Tl(o,e,i){return new Kr({name:o,uniforms:e,vertexShader:ve.cube_vert,fragmentShader:i,side:ii,blending:no,depthTest:!1,depthWrite:!1})}function x1(){return Tl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function S1(){return Tl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function M1(){return Tl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ov(){return Tl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Pv(){return Tl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function y1(o){let e=new WeakMap,i=new WeakMap,r=null;function u(x,M=!1){return x==null?null:M?d(x):f(x)}function f(x){if(x&&x.isTexture){const M=x.mapping;if(M===lh||M===uh)if(e.has(x)){const b=e.get(x).texture;return h(b,x.mapping)}else{const b=x.image;if(b&&b.height>0){const N=new Gp(b.height);return N.fromEquirectangularTexture(o,x),e.set(x,N),x.addEventListener("dispose",m),h(N.texture,x.mapping)}else return null}}return x}function d(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const M=x.mapping,b=M===lh||M===uh,N=M===ao||M===_l;if(b||N){let S=i.get(x);const E=S!==void 0?S.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==E)return r===null&&(r=new Ac(o)),S=b?r.fromEquirectangular(x,S):r.fromCubemap(x,S),S.texture.pmremVersion=x.pmremVersion,i.set(x,S),S.texture;if(S!==void 0)return S.texture;{const D=x.image;return b&&D&&D.height>0||N&&D&&p(D)?(r===null&&(r=new Ac(o)),S=b?r.fromEquirectangular(x):r.fromCubemap(x),S.texture.pmremVersion=x.pmremVersion,i.set(x,S),x.addEventListener("dispose",v),S.texture):null}}}return x}function h(x,M){return M===lh?x.mapping=ao:M===uh&&(x.mapping=_l),x}function p(x){let M=0;const b=6;for(let N=0;N<b;N++)x[N]!==void 0&&M++;return M===b}function m(x){const M=x.target;M.removeEventListener("dispose",m);const b=e.get(M);b!==void 0&&(e.delete(M),b.dispose())}function v(x){const M=x.target;M.removeEventListener("dispose",v);const b=i.get(M);b!==void 0&&(i.delete(M),b.dispose())}function _(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:u,dispose:_}}function E1(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const u=o.getExtension(r);return e[r]=u,u}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const u=i(r);return u===null&&vc("WebGLRenderer: "+r+" extension not supported."),u}}}function T1(o,e,i,r){const u={},f=new WeakMap,d=new FinalizationRegistry(b=>delete u[b]);function h(b){p(b.target)}function p(b){b.index!==null&&e.remove(b.index);for(const S in b.attributes)e.remove(b.attributes[S]);b.removeEventListener("dispose",h),delete u[b.id],d.unregister(b);const N=f.get(b);N&&(e.remove(N),f.delete(b)),r.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,i.memory.geometries--}function m(b,N){return u[N.id]!==void 0||(N.addEventListener("dispose",h),u[N.id]=new WeakRef(N),d.register(N,N.id,N),i.memory.geometries++),N}function v(b){const N=b.attributes;for(const S in N)e.update(N[S],o.ARRAY_BUFFER)}function _(b){const N=b.index,S=b.attributes.position;let E=0;if(S===void 0)return;const D=N!==null?N.array.length:S.array.length/3-1,B=S.count>=65535?Ix:Px,U=new B(Math.ceil(D/3)*6,1),z=U.array;if(N!==null){const y=N.array;E=N.version;for(let C=0,$=0;C<D;C+=3){const V=y[C+0],q=y[C+1],tt=y[C+2];z[$++]=V,z[$++]=q,z[$++]=q,z[$++]=tt,z[$++]=tt,z[$++]=V}}else{E=S.version;for(let y=0,C=0;y<D;y+=3){const $=y+0,V=y+1,q=y+2;z[C++]=$,z[C++]=V,z[C++]=V,z[C++]=q,z[C++]=q,z[C++]=$}}U.version=E;const I=f.get(b);I&&e.remove(I),f.set(b,U)}function x(b){const N=f.get(b);if(N){const S=b.index;S!==null&&N.version<S.version&&_(b)}else _(b);return f.get(b)}function M(){for(const b in u){const N=u[b].deref();N!==void 0&&p(N)}}return{get:m,update:v,getWireframeAttribute:x,dispose:M}}function b1(o,e,i){let r;function u(_){r=_}let f,d;function h(_){f=_.type,d=_.bytesPerElement}function p(_,x){o.drawElements(r,x,f,_*d),i.update(x,r,1)}function m(_,x,M){M!==0&&(o.drawElementsInstanced(r,x,f,_*d,M),i.update(x,r,M))}function v(_,x,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,f,_,0,M);let N=0;for(let S=0;S<M;S++)N+=x[S];i.update(N,r,1)}this.setMode=u,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=v}function A1(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:Ve("WebGLInfo: Unknown draw mode:",d);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:r}}function R1(o,e,i){const r=new WeakMap,u=new un;function f(d,h,p){const m=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=v!==void 0?v.length:0;let x=r.get(h);if(x===void 0||x.count!==_){let V=function(){C.dispose(),r.delete(h),h.removeEventListener("dispose",V)};var M=V;x!==void 0&&x.texture.dispose();const b=h.morphAttributes.position!==void 0,N=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],D=h.morphAttributes.normal||[],B=h.morphAttributes.color||[];let U=0;b===!0&&(U=1),N===!0&&(U=2),S===!0&&(U=3);let z=h.attributes.position.count*U,I=1;z>e.maxTextureSize&&(I=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const y=new Float32Array(z*I*4*_),C=new Ux(y,z,I,_);C.type=ia,C.needsUpdate=!0;const $=U*4;for(let q=0;q<_;q++){const tt=E[q],ht=D[q],X=B[q],it=z*I*4*q;for(let Y=0;Y<tt.count;Y++){const k=Y*$;b===!0&&(u.fromBufferAttribute(tt,Y),y[it+k+0]=u.x,y[it+k+1]=u.y,y[it+k+2]=u.z,y[it+k+3]=0),N===!0&&(u.fromBufferAttribute(ht,Y),y[it+k+4]=u.x,y[it+k+5]=u.y,y[it+k+6]=u.z,y[it+k+7]=0),S===!0&&(u.fromBufferAttribute(X,Y),y[it+k+8]=u.x,y[it+k+9]=u.y,y[it+k+10]=u.z,y[it+k+11]=X.itemSize===4?u.w:1)}}x={count:_,texture:C,size:new Oe(z,I)},r.set(h,x),h.addEventListener("dispose",V)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let b=0;for(let S=0;S<m.length;S++)b+=m[S];const N=h.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",N),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function C1(o,e,i,r,u){let f=new WeakMap;function d(m){const v=u.render.frame,_=m.geometry,x=e.get(m,_);if(f.get(x)!==v&&(e.update(x),f.set(x,v)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),f.get(m)!==v&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),f.set(m,v))),m.isSkinnedMesh){const M=m.skeleton;f.get(M)!==v&&(M.update(),f.set(M,v))}return x}function h(){f=new WeakMap}function p(m){const v=m.target;v.removeEventListener("dispose",p),r.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:d,dispose:h}}const w1={[hx]:"LINEAR_TONE_MAPPING",[px]:"REINHARD_TONE_MAPPING",[mx]:"CINEON_TONE_MAPPING",[gx]:"ACES_FILMIC_TONE_MAPPING",[vx]:"AGX_TONE_MAPPING",[xx]:"NEUTRAL_TONE_MAPPING",[_x]:"CUSTOM_TONE_MAPPING"};function N1(o,e,i,r,u,f){const d=new ra(e,i,{type:o,depthBuffer:u,stencilBuffer:f,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,p=null,m=null;const v=new Jr;v.setAttribute("position",new La([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new La([0,2,0,0,2,0],2));const _=new xT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new Sr(v,_),M=new Xx(-1,1,1,-1,0,1);let b=null,N=null,S=!1,E,D=null,B=[],U=!1;this.setSize=function(z,I){d.setSize(z,I),h!==null&&h.setSize(z,I),p!==null&&p.setSize(z,I);for(let y=0;y<B.length;y++){const C=B[y];C.setSize&&C.setSize(z,I)}},this.setEffects=function(z){B=z,U=B.length>0&&B[0].isRenderPass===!0;const I=d.width,y=d.height;B.length>0&&h===null&&(h=new ra(I,y,{type:oa,depthBuffer:!1,stencilBuffer:!1}),p=new ra(I,y,{type:oa,depthBuffer:!1,stencilBuffer:!1}));const C=u===!0&&B.some($=>$.needsDepthTexture===!0);C!==(d.depthTexture!==null)&&(C===!0&&m===null&&(m=new so(I,y),f===!0&&(m.format=_r,m.type=ro)),d.dispose(),d.depthTexture=C?m:null,d.resolveDepthBuffer=C,d.storeMultisampledDepthBuffer=C);for(let $=0;$<B.length;$++){const V=B[$];V.setSize&&V.setSize(I,y),C&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(m)}},this.begin=function(z,I){if(S||z.toneMapping===Da&&B.length===0)return!1;if(D=I,I!==null){const y=I.width,C=I.height;(d.width!==y||d.height!==C)&&this.setSize(y,C)}return U===!1&&z.setRenderTarget(d),E=z.toneMapping,z.toneMapping=Da,!0},this.hasRenderPass=function(){return U},this.end=function(z,I){z.toneMapping=E,S=!0;let y=d,C=h;for(let $=0;$<B.length;$++){const V=B[$];V.enabled!==!1&&(V.render(z,C,y,I),V.needsSwap!==!1&&(y=C,C=C===h?p:h))}if(b!==z.outputColorSpace||N!==z.toneMapping){b=z.outputColorSpace,N=z.toneMapping,_.defines={},we.getTransfer(b)===je&&(_.defines.SRGB_TRANSFER="");const $=w1[N];$&&(_.defines[$]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=y.texture,z.setRenderTarget(D),z.render(x,M),D=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),v.dispose(),_.dispose()}}const Qx=new jn,Jx=new so(1,1),$x=new zx(1),tS=new Ux,eS=new KE,nS=new Bx,Iv=[],Fv=[],Bv=new Float32Array(16),zv=new Float32Array(9),Hv=new Float32Array(4);function co(o,e,i){const r=o[0];if(r<=0||r>0)return o;const u=e*i;let f=Iv[u];if(f===void 0&&(f=new Float32Array(u),Iv[u]=f),e!==0){r.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function Tn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function bn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Nc(o,e){let i=Fv[e];i===void 0&&(i=new Int32Array(e),Fv[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function D1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function U1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Tn(i,e))return;o.uniform2fv(this.addr,e),bn(i,e)}}function L1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Tn(i,e))return;o.uniform3fv(this.addr,e),bn(i,e)}}function O1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Tn(i,e))return;o.uniform4fv(this.addr,e),bn(i,e)}}function P1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Tn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),bn(i,e)}else{if(Tn(i,r))return;Hv.set(r),o.uniformMatrix2fv(this.addr,!1,Hv),bn(i,r)}}function I1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Tn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),bn(i,e)}else{if(Tn(i,r))return;zv.set(r),o.uniformMatrix3fv(this.addr,!1,zv),bn(i,r)}}function F1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Tn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),bn(i,e)}else{if(Tn(i,r))return;Bv.set(r),o.uniformMatrix4fv(this.addr,!1,Bv),bn(i,r)}}function B1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function z1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Tn(i,e))return;o.uniform2iv(this.addr,e),bn(i,e)}}function H1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Tn(i,e))return;o.uniform3iv(this.addr,e),bn(i,e)}}function G1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Tn(i,e))return;o.uniform4iv(this.addr,e),bn(i,e)}}function V1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function k1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Tn(i,e))return;o.uniform2uiv(this.addr,e),bn(i,e)}}function X1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Tn(i,e))return;o.uniform3uiv(this.addr,e),bn(i,e)}}function q1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Tn(i,e))return;o.uniform4uiv(this.addr,e),bn(i,e)}}function Dc(o){return o.version===0&&(o.compareFunction=Nx,o.needsUpdate=!0),o}function W1(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?f=Dc(Jx):f=Qx,i.setTexture2D(e||f,u)}function Y1(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture3D(e||eS,u)}function Z1(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=Dc($x):f=nS,i.setTextureCube(e||f,u)}function j1(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture2DArray(e||tS,u)}function K1(o){switch(o){case 5126:return D1;case 35664:return U1;case 35665:return L1;case 35666:return O1;case 35674:return P1;case 35675:return I1;case 35676:return F1;case 5124:case 35670:return B1;case 35667:case 35671:return z1;case 35668:case 35672:return H1;case 35669:case 35673:return G1;case 5125:return V1;case 36294:return k1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return j1}}function Q1(o,e){o.uniform1fv(this.addr,e)}function J1(o,e){const i=co(e,this.size,2);o.uniform2fv(this.addr,i)}function $1(o,e){const i=co(e,this.size,3);o.uniform3fv(this.addr,i)}function tR(o,e){const i=co(e,this.size,4);o.uniform4fv(this.addr,i)}function eR(o,e){const i=co(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function nR(o,e){const i=co(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function iR(o,e){const i=co(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function aR(o,e){o.uniform1iv(this.addr,e)}function rR(o,e){o.uniform2iv(this.addr,e)}function sR(o,e){o.uniform3iv(this.addr,e)}function oR(o,e){o.uniform4iv(this.addr,e)}function lR(o,e){o.uniform1uiv(this.addr,e)}function uR(o,e){o.uniform2uiv(this.addr,e)}function cR(o,e){o.uniform3uiv(this.addr,e)}function fR(o,e){o.uniform4uiv(this.addr,e)}function dR(o,e,i){const r=this.cache,u=e.length,f=Nc(i,u);Tn(r,f)||(o.uniform1iv(this.addr,f),bn(r,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=Dc(Jx):d=Qx;for(let h=0;h!==u;++h)i.setTexture2D(e[h]||d,f[h])}function hR(o,e,i){const r=this.cache,u=e.length,f=Nc(i,u);Tn(r,f)||(o.uniform1iv(this.addr,f),bn(r,f));for(let d=0;d!==u;++d)i.setTexture3D(e[d]||eS,f[d])}function pR(o,e,i){const r=this.cache,u=e.length,f=Nc(i,u);Tn(r,f)||(o.uniform1iv(this.addr,f),bn(r,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=Dc($x):d=nS;for(let h=0;h!==u;++h)i.setTextureCube(e[h]||d,f[h])}function mR(o,e,i){const r=this.cache,u=e.length,f=Nc(i,u);Tn(r,f)||(o.uniform1iv(this.addr,f),bn(r,f));for(let d=0;d!==u;++d)i.setTexture2DArray(e[d]||tS,f[d])}function gR(o){switch(o){case 5126:return Q1;case 35664:return J1;case 35665:return $1;case 35666:return tR;case 35674:return eR;case 35675:return nR;case 35676:return iR;case 5124:case 35670:return aR;case 35667:case 35671:return rR;case 35668:case 35672:return sR;case 35669:case 35673:return oR;case 5125:return lR;case 36294:return uR;case 36295:return cR;case 36296:return fR;case 35678:case 36198:case 36298:case 36306:case 35682:return dR;case 35679:case 36299:case 36307:return hR;case 35680:case 36300:case 36308:case 36293:return pR;case 36289:case 36303:case 36311:case 36292:return mR}}class _R{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=K1(i.type)}}class vR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=gR(i.type)}}class xR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(e,i[h.id],r)}}}const Ph=/(\w+)(\])?(\[|\.)?/g;function Gv(o,e){o.seq.push(e),o.map[e.id]=e}function SR(o,e,i){const r=o.name,u=r.length;for(Ph.lastIndex=0;;){const f=Ph.exec(r),d=Ph.lastIndex;let h=f[1];const p=f[2]==="]",m=f[3];if(p&&(h=h|0),m===void 0||m==="["&&d+2===u){Gv(i,m===void 0?new _R(h,o,e):new vR(h,o,e));break}else{let _=i.map[h];_===void 0&&(_=new xR(h),Gv(i,_)),i=_}}}class xc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<r;++d){const h=e.getActiveUniform(i,d),p=e.getUniformLocation(i,h.name);SR(h,p,this)}const u=[],f=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?u.push(d):f.push(d);u.length>0&&(this.seq=u.concat(f))}setValue(e,i,r,u){const f=this.map[i];f!==void 0&&f.setValue(e,r,u)}setOptional(e,i,r){const u=i[r];u!==void 0&&this.setValue(e,r,u)}static upload(e,i,r,u){for(let f=0,d=i.length;f!==d;++f){const h=i[f],p=r[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,u)}}static seqWithValue(e,i){const r=[];for(let u=0,f=e.length;u!==f;++u){const d=e[u];d.id in i&&r.push(d)}return r}}function Vv(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const MR=37297;let yR=0;function ER(o,e){const i=o.split(`
`),r=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=u;d<f;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const kv=new fe;function TR(o){we._getMatrix(kv,we.workingColorSpace,o);const e=`mat3( ${kv.elements.map(i=>i.toFixed(4))} )`;switch(we.getTransfer(o)){case Tc:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Xv(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+ER(o.getShaderSource(e),h)}else return f}function bR(o,e){const i=TR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const AR={[hx]:"Linear",[px]:"Reinhard",[mx]:"Cineon",[gx]:"ACESFilmic",[vx]:"AgX",[xx]:"Neutral",[_x]:"Custom"};function RR(o,e){const i=AR[e];return i===void 0?(ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const dc=new pt;function CR(){we.getLuminanceCoefficients(dc);const o=dc.x.toFixed(4),e=dc.y.toFixed(4),i=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pl).join(`
`)}function NR(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function DR(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<r;u++){const f=o.getActiveAttrib(e,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function pl(o){return o!==""}function qv(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wv(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const UR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ap(o){return o.replace(UR,LR)}function LR(o,e){const i=ve[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ap(i)}const OR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yv(o){return o.replace(OR,PR)}function PR(o,e,i,r){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function Zv(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}const IR={[hc]:"SHADOWMAP_TYPE_PCF",[hl]:"SHADOWMAP_TYPE_VSM"};function FR(o){return IR[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const BR={[_l]:"ENVMAP_MODE_REFRACTION"};function zR(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":BR[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const HR={[Np]:"ENVMAP_BLENDING_MULTIPLY",[bE]:"ENVMAP_BLENDING_MIX",[AE]:"ENVMAP_BLENDING_ADD"};function GR(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":HR[o.combine]||"ENVMAP_BLENDING_NONE"}function VR(o,e,i,r){const u=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=FR(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=zR(i),_=GR(i),x=wR(i),M=NR(f),b=u.createProgram();let N,S,E=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(N=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(pl).join(`
`),N.length>0&&(N+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(pl).join(`
`),S.length>0&&(S+=`
`)):(N=[Zv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pl).join(`
`),S=[Zv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Da?"#define TONE_MAPPING":"",i.toneMapping!==Da?ve.tonemapping_pars_fragment:"",i.toneMapping!==Da?RR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,bR("linearToOutputTexel",i.outputColorSpace),CR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(pl).join(`
`)),d=Ap(d),d=qv(d,i),d=Wv(d,i),h=Ap(h),h=qv(h,i),h=Wv(h,i),d=Yv(d),h=Yv(h),i.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,N=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,S=["#define varying in",i.glslVersion===lv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===lv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const D=E+N+d,B=E+S+h,U=Vv(u,u.VERTEX_SHADER,D),z=Vv(u,u.FRAGMENT_SHADER,B);u.attachShader(b,U),u.attachShader(b,z),i.index0AttributeName!==void 0?u.bindAttribLocation(b,0,i.index0AttributeName):i.hasPositionAttribute===!0&&u.bindAttribLocation(b,0,"position"),u.linkProgram(b);function I(V){if(o.debug.checkShaderErrors){const q=u.getProgramInfoLog(b)||"",tt=u.getShaderInfoLog(U)||"",ht=u.getShaderInfoLog(z)||"",X=q.trim(),it=tt.trim(),Y=ht.trim();let k=!0,ct=!0;if(u.getProgramParameter(b,u.LINK_STATUS)===!1)if(k=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,b,U,z);else{const rt=Xv(u,U,"vertex"),lt=Xv(u,z,"fragment");Ve("WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(b,u.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+X+`
`+rt+`
`+lt)}else X!==""?ue("WebGLProgram: Program Info Log:",X):(it===""||Y==="")&&(ct=!1);ct&&(V.diagnostics={runnable:k,programLog:X,vertexShader:{log:it,prefix:N},fragmentShader:{log:Y,prefix:S}})}u.deleteShader(U),u.deleteShader(z),y=new xc(u,b),C=DR(u,b)}let y;this.getUniforms=function(){return y===void 0&&I(this),y};let C;this.getAttributes=function(){return C===void 0&&I(this),C};let $=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=u.getProgramParameter(b,MR)),$},this.destroy=function(){r.releaseStatesOfProgram(this),u.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=yR++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=U,this.fragmentShader=z,this}let kR=0;class XR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,r){const u=this._getShaderCacheForMaterial(e);return u.has(i)===!1&&(u.add(i),i.usedTimes++),u.has(r)===!1&&(u.add(r),r.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new qR(e),i.set(e,r)),r}}class qR{constructor(e){this.id=kR++,this.code=e,this.usedTimes=0}}function WR(o){return o===jr||o===Mc||o===yc}function YR(o,e,i,r,u,f){const d=new Lx,h=new XR,p=new Set,m=[],v=new Map,_=r.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(y){return p.add(y),y===0?"uv":`uv${y}`}function b(y,C,$,V,q,tt){const ht=V.fog,X=q.geometry,it=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?V.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||it,Y),ct=x[y.type];let rt=r.precision;y.precision!==null&&(rt=r.getMaxPrecision(y.precision),rt!==y.precision&&ue("WebGLProgram.getParameters:",y.precision,"not supported, using",rt,"instead."));const lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Et=lt!==void 0?lt.length:0;let Vt=0;X.morphAttributes.position!==void 0&&(Vt=1),X.morphAttributes.normal!==void 0&&(Vt=2),X.morphAttributes.color!==void 0&&(Vt=3);let ee,w,J,_t;if(ct){const Gt=na[ct];ee=Gt.vertexShader,w=Gt.fragmentShader}else{ee=y.vertexShader,w=y.fragmentShader;const Gt=h.getVertexShaderStage(y),ze=h.getFragmentShaderStage(y);h.update(y,Gt,ze),J=Gt.id,_t=ze.id}const Mt=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),Ht=q.isInstancedMesh===!0,Qt=q.isBatchedMesh===!0,yt=!!y.map,Dt=!!y.matcap,re=!!k,de=re&&k.isPMREMTexture===!0,Xe=!!y.aoMap,Te=!!y.lightMap,De=!!y.bumpMap&&y.wireframe===!1,ne=!!y.normalMap,en=!!y.displacementMap,Pe=!!y.emissiveMap,an=!!y.metalnessMap,pn=!!y.roughnessMap,Mn=y.anisotropy>0,W=y.clearcoat>0,An=y.diffuseRoughness>0,Fe=y.dispersion>0,Be=y.retroreflectivity>0,It=y.iridescence>0,Ie=y.sheen>0,$t=y.transmission>0,ae=Mn&&!!y.anisotropyMap,L=W&&!!y.clearcoatMap,T=W&&!!y.clearcoatNormalMap,et=W&&!!y.clearcoatRoughnessMap,At=An&&!!y.diffuseRoughnessMap,vt=It&&!!y.iridescenceMap,Nt=It&&!!y.iridescenceThicknessMap,Ot=Ie&&!!y.sheenColorMap,dt=Ie&&!!y.sheenRoughnessMap,j=!!y.specularMap,bt=!!y.specularColorMap,P=!!y.specularIntensityMap,mt=$t&&!!y.transmissionMap,gt=$t&&!!y.thicknessMap,Ct=!!y.gradientMap,wt=!!y.alphaMap,Pt=y.alphaTest>0,Kt=!!y.alphaHash,ie=!!y.extensions;let Rt=Da;y.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(Rt=o.toneMapping);const qt=de?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,he={shaderID:ct,shaderType:y.type,shaderName:y.name,vertexShader:ee,fragmentShader:w,defines:y.defines,customVertexShaderID:J,customFragmentShaderID:_t,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:rt,batching:Qt,batchingColor:Qt&&q._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&q.instanceColor!==null,instancingMorph:Ht&&q.morphTexture!==null,outputColorSpace:Mt===null?o.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:yt,matcap:Dt,envMap:re,envMapMode:re&&k.mapping,envMapPMREM:de,envMapMaxLod:de?qt.length-1:null,envMapSize:de?qt[0].width:null,aoMap:Xe,lightMap:Te,bumpMap:De,normalMap:ne,displacementMap:en,emissiveMap:Pe,normalMapObjectSpace:ne&&y.normalMapType===wE,normalMapTangentSpace:ne&&y.normalMapType===Ep,packedNormalMap:ne&&y.normalMapType===Ep&&WR(y.normalMap.format),metalnessMap:an,roughnessMap:pn,anisotropy:Mn,anisotropyMap:ae,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:et,diffuseRoughness:An,diffuseRoughnessMap:At,dispersion:Fe,retroreflection:Be,iridescence:It,iridescenceMap:vt,iridescenceThicknessMap:Nt,sheen:Ie,sheenColorMap:Ot,sheenRoughnessMap:dt,specularMap:j,specularColorMap:bt,specularIntensityMap:P,transmission:$t,transmissionMap:mt,thicknessMap:gt,gradientMap:Ct,opaque:y.transparent===!1&&y.blending===ml&&y.alphaToCoverage===!1,alphaMap:wt,alphaTest:Pt,alphaHash:Kt,combine:y.combine,mapUv:yt&&M(y.map.channel),aoMapUv:Xe&&M(y.aoMap.channel),lightMapUv:Te&&M(y.lightMap.channel),bumpMapUv:De&&M(y.bumpMap.channel),normalMapUv:ne&&M(y.normalMap.channel),displacementMapUv:en&&M(y.displacementMap.channel),emissiveMapUv:Pe&&M(y.emissiveMap.channel),metalnessMapUv:an&&M(y.metalnessMap.channel),roughnessMapUv:pn&&M(y.roughnessMap.channel),anisotropyMapUv:ae&&M(y.anisotropyMap.channel),clearcoatMapUv:L&&M(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&M(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&M(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&M(y.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&M(y.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&M(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&M(y.sheenColorMap.channel),sheenRoughnessMapUv:dt&&M(y.sheenRoughnessMap.channel),specularMapUv:j&&M(y.specularMap.channel),specularColorMapUv:bt&&M(y.specularColorMap.channel),specularIntensityMapUv:P&&M(y.specularIntensityMap.channel),transmissionMapUv:mt&&M(y.transmissionMap.channel),thicknessMapUv:gt&&M(y.thicknessMap.channel),alphaMapUv:wt&&M(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ne||Mn),vertexNormals:!!X.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!X.attributes.uv&&(yt||wt),fog:!!ht,useFog:y.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||X.attributes.normal===void 0&&ne===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Tt,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Vt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:tt.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:y.dithering,shadowMapEnabled:o.shadowMap.enabled&&$.length>0,shadowMapType:o.shadowMap.type,toneMapping:Rt,decodeVideoTexture:yt&&y.map.isVideoTexture===!0&&we.getTransfer(y.map.colorSpace)===je,decodeVideoTextureEmissive:Pe&&y.emissiveMap.isVideoTexture===!0&&we.getTransfer(y.emissiveMap.colorSpace)===je,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ca,flipSided:y.side===ii,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ie&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&y.extensions.multiDraw===!0||Qt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return he.vertexUv1s=p.has(1),he.vertexUv2s=p.has(2),he.vertexUv3s=p.has(3),p.clear(),he}function N(y){const C=[];if(y.shaderID?C.push(y.shaderID):(C.push(y.customVertexShaderID),C.push(y.customFragmentShaderID)),y.defines!==void 0)for(const $ in y.defines)C.push($),C.push(y.defines[$]);return y.isRawShaderMaterial===!1&&(S(C,y),E(C,y),C.push(o.outputColorSpace)),C.push(y.customProgramCacheKey),C.join()}function S(y,C){y.push(C.precision),y.push(C.outputColorSpace),y.push(C.envMapMode),y.push(C.envMapPMREM),y.push(C.envMapMaxLod),y.push(C.envMapSize),y.push(C.mapUv),y.push(C.alphaMapUv),y.push(C.lightMapUv),y.push(C.aoMapUv),y.push(C.bumpMapUv),y.push(C.normalMapUv),y.push(C.displacementMapUv),y.push(C.emissiveMapUv),y.push(C.metalnessMapUv),y.push(C.roughnessMapUv),y.push(C.anisotropyMapUv),y.push(C.clearcoatMapUv),y.push(C.clearcoatNormalMapUv),y.push(C.clearcoatRoughnessMapUv),y.push(C.diffuseRoughnessMapUv),y.push(C.iridescenceMapUv),y.push(C.iridescenceThicknessMapUv),y.push(C.sheenColorMapUv),y.push(C.sheenRoughnessMapUv),y.push(C.specularMapUv),y.push(C.specularColorMapUv),y.push(C.specularIntensityMapUv),y.push(C.transmissionMapUv),y.push(C.thicknessMapUv),y.push(C.combine),y.push(C.fogExp2),y.push(C.sizeAttenuation),y.push(C.morphTargetsCount),y.push(C.numSunLights),y.push(C.numDirLights),y.push(C.numPointLights),y.push(C.numSpotLights),y.push(C.numSpotLightMaps),y.push(C.numHemiLights),y.push(C.numRectAreaLights),y.push(C.numSunLightShadows),y.push(C.numDirLightShadows),y.push(C.numPointLightShadows),y.push(C.numSpotLightShadows),y.push(C.numSpotLightShadowsWithMaps),y.push(C.numLightProbes),y.push(C.numLightProbeGrids),y.push(C.shadowMapType),y.push(C.toneMapping),y.push(C.numClippingPlanes),y.push(C.numClipIntersection),y.push(C.depthPacking)}function E(y,C){d.disableAll(),C.instancing&&d.enable(0),C.instancingColor&&d.enable(1),C.instancingMorph&&d.enable(2),C.matcap&&d.enable(3),C.envMap&&d.enable(4),C.normalMapObjectSpace&&d.enable(5),C.normalMapTangentSpace&&d.enable(6),C.clearcoat&&d.enable(7),C.iridescence&&d.enable(8),C.alphaTest&&d.enable(9),C.vertexColors&&d.enable(10),C.vertexAlphas&&d.enable(11),C.vertexUv1s&&d.enable(12),C.vertexUv2s&&d.enable(13),C.vertexUv3s&&d.enable(14),C.vertexTangents&&d.enable(15),C.anisotropy&&d.enable(16),C.alphaHash&&d.enable(17),C.batching&&d.enable(18),C.dispersion&&d.enable(19),C.retroreflection&&d.enable(24),C.diffuseRoughness&&d.enable(25),C.batchingColor&&d.enable(20),C.gradientMap&&d.enable(21),C.packedNormalMap&&d.enable(22),C.vertexNormals&&d.enable(23),y.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),C.numLightProbeGrids>0&&d.enable(22),C.hasPositionAttribute&&d.enable(23),y.push(d.mask)}function D(y){const C=x[y.type];let $;if(C){const V=na[C];$=gT.clone(V.uniforms)}else $=y.uniforms;return $}function B(y,C){let $=v.get(C);return $!==void 0?++$.usedTimes:($=new VR(o,C,y,u),m.push($),v.set(C,$)),$}function U(y){if(--y.usedTimes===0){const C=m.indexOf(y);m[C]=m[m.length-1],m.pop(),v.delete(y.cacheKey),y.destroy()}}function z(y){h.remove(y)}function I(){h.dispose()}return{getParameters:b,getProgramCacheKey:N,getUniforms:D,acquireProgram:B,releaseProgram:U,releaseShaderCache:z,programs:m,dispose:I}}function ZR(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function r(d){o.delete(d)}function u(d,h,p){o.get(d)[h]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:u,dispose:f}}function jR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function jv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Kv(){const o=[];let e=0;const i=[],r=[],u=[];function f(){e=0,i.length=0,r.length=0,u.length=0}function d(x){let M=0;return x.isInstancedMesh&&(M+=2),x.isSkinnedMesh&&(M+=1),M}function h(x,M,b,N,S,E){let D=o[e];return D===void 0?(D={id:x.id,object:x,geometry:M,material:b,materialVariant:d(x),groupOrder:N,renderOrder:x.renderOrder,z:S,group:E},o[e]=D):(D.id=x.id,D.object=x,D.geometry=M,D.material=b,D.materialVariant=d(x),D.groupOrder=N,D.renderOrder=x.renderOrder,D.z=S,D.group=E),e++,D}function p(x,M,b,N,S,E,D){D.reversedDepth===!0&&(S=-S);const B=h(x,M,b,N,S,E);b.transmission>0?r.push(B):b.transparent===!0?u.push(B):i.push(B)}function m(x,M,b,N,S,E){const D=h(x,M,b,N,S,E);b.transmission>0?r.unshift(D):b.transparent===!0?u.unshift(D):i.unshift(D)}function v(x,M){i.length>1&&i.sort(x||jR),r.length>1&&r.sort(M||jv),u.length>1&&u.sort(M||jv)}function _(){for(let x=e,M=o.length;x<M;x++){const b=o[x];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:u,init:f,push:p,unshift:m,finish:_,sort:v}}function KR(){let o=new WeakMap;function e(r,u){const f=o.get(r);let d;return f===void 0?(d=new Kv,o.set(r,[d])):u>=f.length?(d=new Kv,f.push(d)):d=f[u],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function QR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new pt,color:new Re};break;case"SpotLight":i={position:new pt,direction:new pt,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new pt,color:new Re,distance:0,decay:0};break;case"HemisphereLight":i={direction:new pt,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":i={color:new Re,position:new pt,halfWidth:new pt,halfHeight:new pt};break}return o[e.id]=i,i}}}function JR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let $R=0;function tC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function eC(o){const e=new QR,i=JR(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new pt);const u=new pt,f=new cn,d=new cn;function h(m){let v=0,_=0,x=0;for(let tt=0;tt<9;tt++)r.probe[tt].set(0,0,0);let M=0,b=0,N=0,S=0,E=0,D=0,B=0,U=0,z=0,I=0,y=0,C=0,$=0,V=0;m.sort(tC);for(let tt=0,ht=m.length;tt<ht;tt++){const X=m[tt],it=X.color,Y=X.intensity,k=X.distance;let ct=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===jr?ct=X.shadow.map.texture:ct=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)v+=it.r*Y,_+=it.g*Y,x+=it.b*Y;else if(X.isLightProbe){for(let rt=0;rt<9;rt++)r.probe[rt].addScaledVector(X.sh.coefficients[rt],Y);V++}else if(X.isSunLight){const rt=e.get(X);if(rt.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const lt=X.shadow,Et=i.get(X);Et.shadowIntensity=lt.intensity,Et.shadowBias=lt.bias,Et.shadowNormalBias=lt.normalBias,Et.shadowRadius=lt.radius,Et.shadowMapSize.copy(lt.mapSize).multiply(lt.getFrameExtents()),r.sunShadow[b]=Et,r.sunShadowMap[b]=ct;const Vt=lt.getViewportCount();for(let ee=0;ee<Vt;ee++)r.sunShadowMatrix[N+ee]=lt.getMatrix(ee),r.sunShadowCascade[N+ee]=lt._cascadeData[ee];N+=Vt,b++}r.sun[M]=rt,M++}else if(X.isDirectionalLight){const rt=e.get(X);if(rt.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const lt=X.shadow,Et=i.get(X);Et.shadowIntensity=lt.intensity,Et.shadowBias=lt.bias,Et.shadowNormalBias=lt.normalBias,Et.shadowRadius=lt.radius,Et.shadowMapSize=lt.mapSize,r.directionalShadow[S]=Et,r.directionalShadowMap[S]=ct,r.directionalShadowMatrix[S]=X.shadow.matrix,z++}r.directional[S]=rt,S++}else if(X.isSpotLight){const rt=e.get(X);rt.position.setFromMatrixPosition(X.matrixWorld),rt.color.copy(it).multiplyScalar(Y),rt.distance=k,rt.coneCos=Math.cos(X.angle),rt.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),rt.decay=X.decay,r.spot[D]=rt;const lt=X.shadow;if(X.map&&(r.spotLightMap[C]=X.map,C++,lt.updateMatrices(X),X.castShadow&&$++),r.spotLightMatrix[D]=lt.matrix,X.castShadow){const Et=i.get(X);Et.shadowIntensity=lt.intensity,Et.shadowBias=lt.bias,Et.shadowNormalBias=lt.normalBias,Et.shadowRadius=lt.radius,Et.shadowMapSize=lt.mapSize,r.spotShadow[D]=Et,r.spotShadowMap[D]=ct,y++}D++}else if(X.isRectAreaLight){const rt=e.get(X);rt.color.copy(it).multiplyScalar(Y),rt.halfWidth.set(X.width*.5,0,0),rt.halfHeight.set(0,X.height*.5,0),r.rectArea[B]=rt,B++}else if(X.isPointLight){const rt=e.get(X);if(rt.color.copy(X.color).multiplyScalar(X.intensity),rt.distance=X.distance,rt.decay=X.decay,X.castShadow){const lt=X.shadow,Et=i.get(X);Et.shadowIntensity=lt.intensity,Et.shadowBias=lt.bias,Et.shadowNormalBias=lt.normalBias,Et.shadowRadius=lt.radius,Et.shadowMapSize=lt.mapSize,Et.shadowCameraNear=lt.camera.near,Et.shadowCameraFar=lt.camera.far,r.pointShadow[E]=Et,r.pointShadowMap[E]=ct,r.pointShadowMatrix[E]=X.shadow.matrix,I++}r.point[E]=rt,E++}else if(X.isHemisphereLight){const rt=e.get(X);rt.skyColor.copy(X.color).multiplyScalar(Y),rt.groundColor.copy(X.groundColor).multiplyScalar(Y),r.hemi[U]=rt,U++}}B>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=kt.LTC_FLOAT_1,r.rectAreaLTC2=kt.LTC_FLOAT_2):(r.rectAreaLTC1=kt.LTC_HALF_1,r.rectAreaLTC2=kt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=_,r.ambient[2]=x;const q=r.hash;(q.sunLength!==M||q.directionalLength!==S||q.pointLength!==E||q.spotLength!==D||q.rectAreaLength!==B||q.hemiLength!==U||q.numSunShadows!==b||q.numDirectionalShadows!==z||q.numPointShadows!==I||q.numSpotShadows!==y||q.numSpotMaps!==C||q.numLightProbes!==V)&&(r.sun.length=M,r.directional.length=S,r.spot.length=D,r.rectArea.length=B,r.point.length=E,r.hemi.length=U,r.sunShadow.length=b,r.sunShadowMap.length=b,r.sunShadowMatrix.length=N,r.sunShadowCascade.length=N,r.directionalShadow.length=z,r.directionalShadowMap.length=z,r.directionalShadowMatrix.length=z,r.pointShadow.length=I,r.pointShadowMap.length=I,r.pointShadowMatrix.length=I,r.spotShadow.length=y,r.spotShadowMap.length=y,r.spotLightMatrix.length=y+C-$,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=$,r.numLightProbes=V,q.sunLength=M,q.directionalLength=S,q.pointLength=E,q.spotLength=D,q.rectAreaLength=B,q.hemiLength=U,q.numSunShadows=b,q.numDirectionalShadows=z,q.numPointShadows=I,q.numSpotShadows=y,q.numSpotMaps=C,q.numLightProbes=V,r.version=$R++)}function p(m,v){let _=0,x=0,M=0,b=0,N=0,S=0;const E=v.matrixWorldInverse;for(let D=0,B=m.length;D<B;D++){const U=m[D];if(U.isSunLight){const z=r.sun[_];z.direction.setFromMatrixPosition(U.matrixWorld),z.direction.transformDirection(E),_++}else if(U.isDirectionalLight){const z=r.directional[x];z.direction.setFromMatrixPosition(U.matrixWorld),u.setFromMatrixPosition(U.target.matrixWorld),z.direction.sub(u),z.direction.transformDirection(E),x++}else if(U.isSpotLight){const z=r.spot[b];z.position.setFromMatrixPosition(U.matrixWorld),z.position.applyMatrix4(E),z.direction.setFromMatrixPosition(U.matrixWorld),u.setFromMatrixPosition(U.target.matrixWorld),z.direction.sub(u),z.direction.transformDirection(E),b++}else if(U.isRectAreaLight){const z=r.rectArea[N];z.position.setFromMatrixPosition(U.matrixWorld),z.position.applyMatrix4(E),d.identity(),f.copy(U.matrixWorld),f.premultiply(E),d.extractRotation(f),z.halfWidth.set(U.width*.5,0,0),z.halfHeight.set(0,U.height*.5,0),z.halfWidth.applyMatrix4(d),z.halfHeight.applyMatrix4(d),N++}else if(U.isPointLight){const z=r.point[M];z.position.setFromMatrixPosition(U.matrixWorld),z.position.applyMatrix4(E),M++}else if(U.isHemisphereLight){const z=r.hemi[S];z.direction.setFromMatrixPosition(U.matrixWorld),z.direction.transformDirection(E),S++}}}return{setup:h,setupView:p,state:r}}function Qv(o){const e=new eC(o),i=[],r=[],u=[];function f(_){v.camera=_,i.length=0,r.length=0,u.length=0}function d(_){_.isLightProbeGrid?u.push(_):i.push(_)}function h(_){r.push(_)}function p(){e.setup(i),u.sort((_,x)=>_.priority-x.priority||_.id-x.id)}function m(_){e.setupView(i,_)}const v={lightsArray:i,shadowsArray:r,lightProbeGridArray:u,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:v,setupLights:p,setupLightsView:m,pushLight:d,pushShadow:h}}function nC(o){let e=new WeakMap;function i(u,f=0){const d=e.get(u);let h;return d===void 0?(h=new Qv(o),e.set(u,[h])):f>=d.length?(h=new Qv(o),d.push(h)):h=d[f],h}function r(){e=new WeakMap}return{get:i,dispose:r}}const iC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aC=`uniform sampler2D shadow_pass;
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
}`,rC=[new pt(1,0,0),new pt(-1,0,0),new pt(0,1,0),new pt(0,-1,0),new pt(0,0,1),new pt(0,0,-1)],sC=[new pt(0,-1,0),new pt(0,-1,0),new pt(0,0,1),new pt(0,0,-1),new pt(0,-1,0),new pt(0,-1,0)],Jv=new cn,dl=new pt,Ih=new pt;function oC(o,e,i){let r=new Sl;const u=new Oe,f=new Oe,d=new un,h=new MT,p=new yT,m={},v=i.maxTextureSize,_={[Zr]:ii,[ii]:Zr,[Ca]:Ca},x=new Kr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:iC,fragmentShader:aC}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const b=new Jr;b.setAttribute("position",new Yr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new Sr(b,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hc;let E=this.type;this.render=function(I,y,C){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||I.length===0)return;this.type===sE&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hc);const $=o.getRenderTarget(),V=o.getActiveCubeFace(),q=o.getActiveMipmapLevel(),tt=o.state;tt.setBlending(no),tt.buffers.depth.getReversed()===!0?tt.buffers.color.setClear(0,0,0,0):tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);const ht=E!==this.type;ht&&y.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(it=>it.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,it=I.length;X<it;X++){const Y=I[X],k=Y.shadow;if(k===void 0){ue("WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;u.copy(k.mapSize);const ct=k.getFrameExtents();u.multiply(ct),f.copy(k.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/ct.x),u.x=f.x*ct.x,k.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/ct.y),u.y=f.y*ct.y,k.mapSize.y=f.y));const rt=o.state.buffers.depth.getReversed();if(k.camera._reversedDepth=rt,k.map===null||ht===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===hl){if(Y.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ra(u.x,u.y,{format:jr,type:oa,minFilter:ni,magFilter:ni,generateMipmaps:!1}),k.map.texture.name=Y.name+".shadowMap",k.map.depthTexture=new so(u.x,u.y,ia),k.map.depthTexture.name=Y.name+".shadowMapDepth",k.map.depthTexture.format=vr,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=zn,k.map.depthTexture.magFilter=zn}else Y.isPointLight?(k.map=new Gp(u.x),k.map.depthTexture=new zx(u.x,sa)):(k.map=new ra(u.x,u.y),k.map.depthTexture=new so(u.x,u.y,sa)),k.map.depthTexture.name=Y.name+".shadowMap",k.map.depthTexture.format=vr,this.type===hc?(k.map.depthTexture.compareFunction=rt?wx:Cx,k.map.depthTexture.minFilter=ni,k.map.depthTexture.magFilter=ni):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=zn,k.map.depthTexture.magFilter=zn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==u.x||k.map.height!==u.y)&&k.map.setSize(u.x,u.y);const lt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Y.isPointLight!==!0&&k.updateMatrices(Y,C);const Et=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:C.layers;for(let Vt=0;Vt<lt;Vt++){const ee=k.getCamera(Vt);if(Y.isPointLight){const w=k.camera,J=k.matrix,_t=Y.distance||w.far;_t!==w.far&&(w.far=_t,w.updateProjectionMatrix()),dl.setFromMatrixPosition(Y.matrixWorld),w.position.copy(dl),Ih.copy(w.position),Ih.add(rC[Vt]),w.up.copy(sC[Vt]),w.lookAt(Ih),w.updateMatrixWorld(),J.makeTranslation(-dl.x,-dl.y,-dl.z),Jv.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Jv,w.coordinateSystem,w.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)o.setRenderTarget(k.map,Vt),o.clear();else{Vt===0&&(o.setRenderTarget(k.map),o.clear());const w=k.getViewport(Vt);d.set(f.x*w.x,f.y*w.y,f.x*w.z,f.y*w.w),tt.viewport(d)}r=k.getFrustum(Vt),U(y,C,ee,Y,Et,this.type)}k.isPointLightShadow!==!0&&this.type===hl&&D(k,C),k.needsUpdate=!1}E=this.type,S.needsUpdate=!1,o.setRenderTarget($,V,q)};function D(I,y){const C=e.update(N);x.defines.VSM_SAMPLES!==I.blurSamples&&(x.defines.VSM_SAMPLES=I.blurSamples,M.defines.VSM_SAMPLES=I.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),I.mapPass===null?I.mapPass=new ra(u.x,u.y,{format:jr,type:oa}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),x.uniforms.shadow_pass.value=I.map.depthTexture,x.uniforms.resolution.value.set(I.map.width,I.map.height),x.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(y,null,C,x,N,null),M.uniforms.shadow_pass.value=I.mapPass.texture,M.uniforms.resolution.value.set(I.map.width,I.map.height),M.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(y,null,C,M,N,null)}function B(I,y,C,$){let V=null;const q=C.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(q!==void 0)V=q;else if(V=C.isPointLight===!0?p:h,o.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const tt=V.uuid,ht=y.uuid;let X=m[tt];X===void 0&&(X={},m[tt]=X);let it=X[ht];it===void 0&&(it=V.clone(),X[ht]=it,y.addEventListener("dispose",z)),V=it}if(V.visible=y.visible,V.wireframe=y.wireframe,$===hl?V.side=y.shadowSide!==null?y.shadowSide:y.side:V.side=y.shadowSide!==null?y.shadowSide:_[y.side],V.alphaMap=y.alphaMap,V.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,V.map=y.map,V.clipShadows=y.clipShadows,V.clippingPlanes=y.clippingPlanes,V.clipIntersection=y.clipIntersection,V.displacementMap=y.displacementMap,V.displacementScale=y.displacementScale,V.displacementBias=y.displacementBias,V.wireframeLinewidth=y.wireframeLinewidth,V.linewidth=y.linewidth,C.isPointLight===!0&&V.isMeshDistanceMaterial===!0){const tt=o.properties.get(V);tt.light=C}return V}function U(I,y,C,$,V,q){if(I.visible===!1)return;if(I.layers.test(V)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&q===hl)&&(!I.frustumCulled||I.intersectsFrustum(r))){I.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,I.matrixWorld);const X=e.update(I),it=I.material;if(Array.isArray(it)){const Y=X.groups;for(let k=0,ct=Y.length;k<ct;k++){const rt=Y[k],lt=it[rt.materialIndex];if(lt&&lt.visible){const Et=B(I,lt,$,q);I.onBeforeShadow(o,I,y,C,X,Et,rt),o.renderBufferDirect(C,null,X,Et,I,rt),I.onAfterShadow(o,I,y,C,X,Et,rt)}}}else if(it.visible){const Y=B(I,it,$,q);I.onBeforeShadow(o,I,y,C,X,Y,null),o.renderBufferDirect(C,null,X,Y,I,null),I.onAfterShadow(o,I,y,C,X,Y,null)}}const ht=I.children;for(let X=0,it=ht.length;X<it;X++)U(ht[X],y,C,$,V,q)}function z(I){I.target.removeEventListener("dispose",z);for(const C in m){const $=m[C],V=I.target.uuid;V in $&&($[V].dispose(),delete $[V])}}}function lC(o,e){function i(){let P=!1;const mt=new un;let gt=null;const Ct=new un(0,0,0,0);return{setMask:function(wt){gt!==wt&&!P&&(o.colorMask(wt,wt,wt,wt),gt=wt)},setLocked:function(wt){P=wt},setClear:function(wt,Pt,Kt,ie,Rt){Rt===!0&&(wt*=ie,Pt*=ie,Kt*=ie),mt.set(wt,Pt,Kt,ie),Ct.equals(mt)===!1&&(o.clearColor(wt,Pt,Kt,ie),Ct.copy(mt))},reset:function(){P=!1,gt=null,Ct.set(-1,0,0,0)}}}function r(){let P=!1,mt=!1,gt=null,Ct=null,wt=null;return{setReversed:function(Pt){if(mt!==Pt){const Kt=e.get("EXT_clip_control");Pt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),mt=Pt;const ie=wt;wt=null,this.setClear(ie)}},getReversed:function(){return mt},setTest:function(Pt){Pt?Tt(o.DEPTH_TEST):Ht(o.DEPTH_TEST)},setMask:function(Pt){gt!==Pt&&!P&&(o.depthMask(Pt),gt=Pt)},setFunc:function(Pt){if(mt&&(Pt=HE[Pt]),Ct!==Pt){switch(Pt){case Bh:o.depthFunc(o.NEVER);break;case zh:o.depthFunc(o.ALWAYS);break;case Hh:o.depthFunc(o.LESS);break;case gl:o.depthFunc(o.LEQUAL);break;case Gh:o.depthFunc(o.EQUAL);break;case Vh:o.depthFunc(o.GEQUAL);break;case kh:o.depthFunc(o.GREATER);break;case Xh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ct=Pt}},setLocked:function(Pt){P=Pt},setClear:function(Pt){wt!==Pt&&(wt=Pt,mt&&(Pt=1-Pt),o.clearDepth(Pt))},reset:function(){P=!1,gt=null,Ct=null,wt=null,mt=!1}}}function u(){let P=!1,mt=null,gt=null,Ct=null,wt=null,Pt=null,Kt=null,ie=null,Rt=null;return{setTest:function(qt){P||(qt?Tt(o.STENCIL_TEST):Ht(o.STENCIL_TEST))},setMask:function(qt){mt!==qt&&!P&&(o.stencilMask(qt),mt=qt)},setFunc:function(qt,he,Gt){(gt!==qt||Ct!==he||wt!==Gt)&&(o.stencilFunc(qt,he,Gt),gt=qt,Ct=he,wt=Gt)},setOp:function(qt,he,Gt){(Pt!==qt||Kt!==he||ie!==Gt)&&(o.stencilOp(qt,he,Gt),Pt=qt,Kt=he,ie=Gt)},setLocked:function(qt){P=qt},setClear:function(qt){Rt!==qt&&(o.clearStencil(qt),Rt=qt)},reset:function(){P=!1,mt=null,gt=null,Ct=null,wt=null,Pt=null,Kt=null,ie=null,Rt=null}}}const f=new i,d=new r,h=new u;let p={};const m=new WeakMap;let v={},_={},x={},M=new WeakMap,b=[],N=null,S=!1,E=null,D=null,B=null,U=null,z=null,I=null,y=null,C=new Re(0,0,0),$=0,V=!1,q=null,tt=null,ht=null,X=null,it=null;const Y=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ct=0;const rt=o.getParameter(o.VERSION);rt.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(rt)[1]),k=ct>=1):rt.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),k=ct>=2);let lt=null,Et={};const Vt=o.getParameter(o.SCISSOR_BOX),ee=o.getParameter(o.VIEWPORT),w=new un().fromArray(Vt),J=new un().fromArray(ee);function _t(P,mt,gt,Ct){const wt=new Uint8Array(4),Pt=o.createTexture();o.bindTexture(P,Pt),o.texParameteri(P,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(P,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Kt=0;Kt<gt;Kt++)P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY?o.texImage3D(mt,0,o.RGBA,1,1,Ct,0,o.RGBA,o.UNSIGNED_BYTE,wt):o.texImage2D(mt+Kt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,wt);return Pt}const Mt={};Mt[o.TEXTURE_2D]=_t(o.TEXTURE_2D,o.TEXTURE_2D,1),Mt[o.TEXTURE_CUBE_MAP]=_t(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[o.TEXTURE_2D_ARRAY]=_t(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Mt[o.TEXTURE_3D]=_t(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),Tt(o.DEPTH_TEST),d.setFunc(gl),De(!1),ne(av),Tt(o.CULL_FACE),Xe(no);function Tt(P){v[P]!==!0&&(o.enable(P),v[P]=!0)}function Ht(P){v[P]!==!1&&(o.disable(P),v[P]=!1)}function Qt(P,mt){return x[P]!==mt?(o.bindFramebuffer(P,mt),x[P]=mt,P===o.DRAW_FRAMEBUFFER&&(x[o.FRAMEBUFFER]=mt),P===o.FRAMEBUFFER&&(x[o.DRAW_FRAMEBUFFER]=mt),!0):!1}function yt(P,mt){let gt=b,Ct=!1;if(P){gt=M.get(mt),gt===void 0&&(gt=[],M.set(mt,gt));const wt=P.textures;if(gt.length!==wt.length||gt[0]!==o.COLOR_ATTACHMENT0){for(let Pt=0,Kt=wt.length;Pt<Kt;Pt++)gt[Pt]=o.COLOR_ATTACHMENT0+Pt;gt.length=wt.length,Ct=!0}}else gt[0]!==o.BACK&&(gt[0]=o.BACK,Ct=!0);Ct&&o.drawBuffers(gt)}function Dt(P){return N!==P?(o.useProgram(P),N=P,!0):!1}const re={[eo]:o.FUNC_ADD,[lE]:o.FUNC_SUBTRACT,[uE]:o.FUNC_REVERSE_SUBTRACT};re[cE]=o.MIN,re[fE]=o.MAX;const de={[dE]:o.ZERO,[hE]:o.ONE,[pE]:o.SRC_COLOR,[fx]:o.SRC_ALPHA,[SE]:o.SRC_ALPHA_SATURATE,[vE]:o.DST_COLOR,[gE]:o.DST_ALPHA,[mE]:o.ONE_MINUS_SRC_COLOR,[dx]:o.ONE_MINUS_SRC_ALPHA,[xE]:o.ONE_MINUS_DST_COLOR,[_E]:o.ONE_MINUS_DST_ALPHA,[ME]:o.CONSTANT_COLOR,[yE]:o.ONE_MINUS_CONSTANT_COLOR,[EE]:o.CONSTANT_ALPHA,[TE]:o.ONE_MINUS_CONSTANT_ALPHA};function Xe(P,mt,gt,Ct,wt,Pt,Kt,ie,Rt,qt){if(P===no){S===!0&&(Ht(o.BLEND),S=!1);return}if(S===!1&&(Tt(o.BLEND),S=!0),P!==oE){if(P!==E||qt!==V){if((D!==eo||z!==eo)&&(o.blendEquation(o.FUNC_ADD),D=eo,z=eo),qt)switch(P){case ml:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case rv:o.blendFunc(o.ONE,o.ONE);break;case sv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ov:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Ve("WebGLState: Invalid blending: ",P);break}else switch(P){case ml:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case rv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case sv:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ov:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",P);break}B=null,U=null,I=null,y=null,C.set(0,0,0),$=0,E=P,V=qt}return}wt=wt||mt,Pt=Pt||gt,Kt=Kt||Ct,(mt!==D||wt!==z)&&(o.blendEquationSeparate(re[mt],re[wt]),D=mt,z=wt),(gt!==B||Ct!==U||Pt!==I||Kt!==y)&&(o.blendFuncSeparate(de[gt],de[Ct],de[Pt],de[Kt]),B=gt,U=Ct,I=Pt,y=Kt),(ie.equals(C)===!1||Rt!==$)&&(o.blendColor(ie.r,ie.g,ie.b,Rt),C.copy(ie),$=Rt),E=P,V=!1}function Te(P,mt){P.side===Ca?Ht(o.CULL_FACE):Tt(o.CULL_FACE);let gt=P.side===ii;mt&&(gt=!gt),De(gt),P.blending===ml&&P.transparent===!1?Xe(no):Xe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),d.setFunc(P.depthFunc),d.setTest(P.depthTest),d.setMask(P.depthWrite),f.setMask(P.colorWrite);const Ct=P.stencilWrite;h.setTest(Ct),Ct&&(h.setMask(P.stencilWriteMask),h.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),h.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Pe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Tt(o.SAMPLE_ALPHA_TO_COVERAGE):Ht(o.SAMPLE_ALPHA_TO_COVERAGE)}function De(P){q!==P&&(P?o.frontFace(o.CW):o.frontFace(o.CCW),q=P)}function ne(P){P!==aE?(Tt(o.CULL_FACE),P!==tt&&(P===av?o.cullFace(o.BACK):P===rE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ht(o.CULL_FACE),tt=P}function en(P){P!==ht&&(k&&o.lineWidth(P),ht=P)}function Pe(P,mt,gt){P?(Tt(o.POLYGON_OFFSET_FILL),(X!==mt||it!==gt)&&(X=mt,it=gt,d.getReversed()&&(mt=-mt,gt=-gt),o.polygonOffset(mt,gt))):Ht(o.POLYGON_OFFSET_FILL)}function an(P){P?Tt(o.SCISSOR_TEST):Ht(o.SCISSOR_TEST)}function pn(P){P===void 0&&(P=o.TEXTURE0+Y-1),lt!==P&&(o.activeTexture(P),lt=P)}function Mn(P,mt,gt){gt===void 0&&(lt===null?gt=o.TEXTURE0+Y-1:gt=lt);let Ct=Et[gt];Ct===void 0&&(Ct={type:void 0,texture:void 0},Et[gt]=Ct),(Ct.type!==P||Ct.texture!==mt)&&(lt!==gt&&(o.activeTexture(gt),lt=gt),o.bindTexture(P,mt||Mt[P]),Ct.type=P,Ct.texture=mt)}function W(){const P=Et[lt];P!==void 0&&P.type!==void 0&&(o.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function An(){try{o.compressedTexImage2D(...arguments)}catch(P){Ve("WebGLState:",P)}}function Fe(){try{o.compressedTexImage3D(...arguments)}catch(P){Ve("WebGLState:",P)}}function Be(){try{o.texSubImage2D(...arguments)}catch(P){Ve("WebGLState:",P)}}function It(){try{o.texSubImage3D(...arguments)}catch(P){Ve("WebGLState:",P)}}function Ie(){try{o.compressedTexSubImage2D(...arguments)}catch(P){Ve("WebGLState:",P)}}function $t(){try{o.compressedTexSubImage3D(...arguments)}catch(P){Ve("WebGLState:",P)}}function ae(){try{o.texStorage2D(...arguments)}catch(P){Ve("WebGLState:",P)}}function L(){try{o.texStorage3D(...arguments)}catch(P){Ve("WebGLState:",P)}}function T(){try{o.texImage2D(...arguments)}catch(P){Ve("WebGLState:",P)}}function et(){try{o.texImage3D(...arguments)}catch(P){Ve("WebGLState:",P)}}function At(P){return _[P]!==void 0?_[P]:o.getParameter(P)}function vt(P,mt){_[P]!==mt&&(o.pixelStorei(P,mt),_[P]=mt)}function Nt(P){w.equals(P)===!1&&(o.scissor(P.x,P.y,P.z,P.w),w.copy(P))}function Ot(P){J.equals(P)===!1&&(o.viewport(P.x,P.y,P.z,P.w),J.copy(P))}function dt(P,mt){let gt=m.get(mt);gt===void 0&&(gt=new WeakMap,m.set(mt,gt));let Ct=gt.get(P);Ct===void 0&&(Ct=o.getUniformBlockIndex(mt,P.name),o.uniformBlockBinding(mt,Ct,Ct),gt.set(P,Ct))}function j(P,mt,gt){const wt=m.get(mt).get(P);p[wt]!==gt&&(o.bindBufferBase(o.UNIFORM_BUFFER,wt,gt),p[wt]=gt)}function bt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),v={},_={},lt=null,Et={},x={},p={},M=new WeakMap,b=[],N=null,S=!1,E=null,D=null,B=null,U=null,z=null,I=null,y=null,C=new Re(0,0,0),$=0,V=!1,q=null,tt=null,ht=null,X=null,it=null,w.set(0,0,o.canvas.width,o.canvas.height),J.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:Tt,disable:Ht,bindFramebuffer:Qt,drawBuffers:yt,useProgram:Dt,setBlending:Xe,setMaterial:Te,setFlipSided:De,setCullFace:ne,setLineWidth:en,setPolygonOffset:Pe,setScissorTest:an,activeTexture:pn,bindTexture:Mn,unbindTexture:W,compressedTexImage2D:An,compressedTexImage3D:Fe,texImage2D:T,texImage3D:et,pixelStorei:vt,getParameter:At,updateUBOMapping:dt,uniformBlockBinding:j,texStorage2D:ae,texStorage3D:L,texSubImage2D:Be,texSubImage3D:It,compressedTexSubImage2D:Ie,compressedTexSubImage3D:$t,scissor:Nt,viewport:Ot,reset:bt}}function uC(o,e,i,r,u,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Oe,v=new WeakMap,_=new Set;let x;const M=new WeakMap,b=new Set,N=new FinalizationRegistry(L=>b.delete(L));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(L,T){return S?new OffscreenCanvas(L,T):bc("canvas")}function D(L,T,et){let At=1;const vt=ae(L);if((vt.width>et||vt.height>et)&&(At=et/Math.max(vt.width,vt.height)),At<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Nt=Math.floor(At*vt.width),Ot=Math.floor(At*vt.height);x===void 0&&(x=E(Nt,Ot));const dt=T?E(Nt,Ot):x;return dt.width=Nt,dt.height=Ot,dt.getContext("2d").drawImage(L,0,0,Nt,Ot),ue("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Nt+"x"+Ot+")."),dt}else return"data"in L&&ue("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),L;return L}function B(L){return L.generateMipmaps}function U(L){o.generateMipmap(L)}function z(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function I(L,T,et,At,vt,Nt=!1){if(L!==null){if(o[L]!==void 0)return o[L];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ot;At&&(Ot=e.get("EXT_texture_norm16"),Ot||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=T;if(T===o.RED&&(et===o.FLOAT&&(dt=o.R32F),et===o.HALF_FLOAT&&(dt=o.R16F),et===o.UNSIGNED_BYTE&&(dt=o.R8),et===o.UNSIGNED_SHORT&&Ot&&(dt=Ot.R16_EXT),et===o.SHORT&&Ot&&(dt=Ot.R16_SNORM_EXT)),T===o.RED_INTEGER&&(et===o.UNSIGNED_BYTE&&(dt=o.R8UI),et===o.UNSIGNED_SHORT&&(dt=o.R16UI),et===o.UNSIGNED_INT&&(dt=o.R32UI),et===o.BYTE&&(dt=o.R8I),et===o.SHORT&&(dt=o.R16I),et===o.INT&&(dt=o.R32I)),T===o.RG&&(et===o.FLOAT&&(dt=o.RG32F),et===o.HALF_FLOAT&&(dt=o.RG16F),et===o.UNSIGNED_BYTE&&(dt=o.RG8),et===o.UNSIGNED_SHORT&&Ot&&(dt=Ot.RG16_EXT),et===o.SHORT&&Ot&&(dt=Ot.RG16_SNORM_EXT)),T===o.RG_INTEGER&&(et===o.UNSIGNED_BYTE&&(dt=o.RG8UI),et===o.UNSIGNED_SHORT&&(dt=o.RG16UI),et===o.UNSIGNED_INT&&(dt=o.RG32UI),et===o.BYTE&&(dt=o.RG8I),et===o.SHORT&&(dt=o.RG16I),et===o.INT&&(dt=o.RG32I)),T===o.RGB_INTEGER&&(et===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),et===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),et===o.UNSIGNED_INT&&(dt=o.RGB32UI),et===o.BYTE&&(dt=o.RGB8I),et===o.SHORT&&(dt=o.RGB16I),et===o.INT&&(dt=o.RGB32I)),T===o.RGBA_INTEGER&&(et===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),et===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),et===o.UNSIGNED_INT&&(dt=o.RGBA32UI),et===o.BYTE&&(dt=o.RGBA8I),et===o.SHORT&&(dt=o.RGBA16I),et===o.INT&&(dt=o.RGBA32I)),T===o.RGB&&(et===o.UNSIGNED_SHORT&&Ot&&(dt=Ot.RGB16_EXT),et===o.SHORT&&Ot&&(dt=Ot.RGB16_SNORM_EXT),et===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),et===o.UNSIGNED_INT_10F_11F_11F_REV&&(dt=o.R11F_G11F_B10F)),T===o.RGBA){const j=Nt?Tc:we.getTransfer(vt);et===o.FLOAT&&(dt=o.RGBA32F),et===o.HALF_FLOAT&&(dt=o.RGBA16F),et===o.UNSIGNED_BYTE&&(dt=j===je?o.SRGB8_ALPHA8:o.RGBA8),et===o.UNSIGNED_SHORT&&Ot&&(dt=Ot.RGBA16_EXT),et===o.SHORT&&Ot&&(dt=Ot.RGBA16_SNORM_EXT),et===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),et===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),dt}function y(L,T){let et;return L?T===null||T===sa||T===ro?et=o.DEPTH24_STENCIL8:T===ia?et=o.DEPTH32F_STENCIL8:T===vl&&(et=o.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===sa||T===ro?et=o.DEPTH_COMPONENT24:T===ia?et=o.DEPTH_COMPONENT32F:T===vl&&(et=o.DEPTH_COMPONENT16),et}function C(L,T){return B(L)===!0||L.isFramebufferTexture&&L.minFilter!==zn&&L.minFilter!==ni?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function $(L){const T=new WeakRef(L);r.get(L).__ref=T,b.add(T),N.register(L,T,T)}function V(L){const T=r.get(L).__ref;T!==void 0&&(b.delete(T),N.unregister(T))}function q(L){ht(L.target)}function tt(L){X(L.target)}function ht(L){L.removeEventListener("dispose",q),V(L),Y(L),L.isVideoTexture&&v.delete(L),L.isHTMLTexture&&_.delete(L)}function X(L){L.removeEventListener("dispose",tt),V(L),ct(L)}function it(){for(const L of b){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?X(T):ht(T))}b.clear(),_.clear()}function Y(L){const T=r.get(L);if(T.__webglInit===void 0)return;const et=L.source,At=M.get(et);if(At){const vt=At[T.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&k(L),Object.keys(At).length===0&&M.delete(et)}r.remove(L)}function k(L){const T=r.get(L);o.deleteTexture(T.__webglTexture);const et=L.source,At=M.get(et);delete At[T.__cacheKey],d.memory.textures--}function ct(L){const T=r.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const et=L.depthTexture;if(et&&et.renderTarget===L&&ht(et),L.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(T.__webglFramebuffer[vt]))for(let Nt=0;Nt<T.__webglFramebuffer[vt].length;Nt++)o.deleteFramebuffer(T.__webglFramebuffer[vt][Nt]);else o.deleteFramebuffer(T.__webglFramebuffer[vt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[vt])}else{if(Array.isArray(T.__webglFramebuffer))for(let vt=0;vt<T.__webglFramebuffer.length;vt++)o.deleteFramebuffer(T.__webglFramebuffer[vt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let vt=0;vt<T.__webglColorRenderbuffer.length;vt++)T.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[vt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const At=L.textures;for(let vt=0,Nt=At.length;vt<Nt;vt++){const Ot=r.get(At[vt]);Ot.__webglTexture&&(o.deleteTexture(Ot.__webglTexture),d.memory.textures--),r.remove(At[vt])}r.remove(L)}let rt=0;function lt(){rt=0}function Et(){return rt}function Vt(L){rt=L}function ee(){const L=rt;return L>=u.maxTextures&&ue("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+u.maxTextures),rt+=1,L}function w(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function J(L,T){const et=r.get(L);if(L.isVideoTexture&&Ie(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&et.__version!==L.version){const At=L.image;if(At===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(et,L,T);return}}else L.isExternalTexture&&(et.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,et.__webglTexture,o.TEXTURE0+T)}function _t(L,T){const et=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&et.__version!==L.version){Te(et,L,T);return}else L.isExternalTexture&&(et.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,et.__webglTexture,o.TEXTURE0+T)}function Mt(L,T){const et=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&et.__version!==L.version){Te(et,L,T);return}i.bindTexture(o.TEXTURE_3D,et.__webglTexture,o.TEXTURE0+T)}function Tt(L,T){const et=r.get(L);if(L.version>0&&et.__version!==L.version){De(et,L,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture,o.TEXTURE0+T)}const Ht={[qh]:o.REPEAT,[wa]:o.CLAMP_TO_EDGE,[Wh]:o.MIRRORED_REPEAT},Qt={[zn]:o.NEAREST,[RE]:o.NEAREST_MIPMAP_NEAREST,[qu]:o.NEAREST_MIPMAP_LINEAR,[ni]:o.LINEAR,[ch]:o.LINEAR_MIPMAP_NEAREST,[gr]:o.LINEAR_MIPMAP_LINEAR},yt={[DE]:o.NEVER,[Nx]:o.ALWAYS,[UE]:o.LESS,[Cx]:o.LEQUAL,[LE]:o.EQUAL,[wx]:o.GEQUAL,[OE]:o.GREATER,[PE]:o.NOTEQUAL};function Dt(L,T){if(T.type===ia&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ni||T.magFilter===ch||T.magFilter===qu||T.magFilter===gr||T.minFilter===ni||T.minFilter===ch||T.minFilter===qu||T.minFilter===gr)&&ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,Ht[T.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,Ht[T.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,Ht[T.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,Qt[T.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,Qt[T.minFilter]),T.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,yt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===zn||T.minFilter!==qu&&T.minFilter!==gr||T.type===ia&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const et=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function re(L,T){let et=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",q),$(T));const At=T.source;let vt=M.get(At);vt===void 0&&(vt={},M.set(At,vt));const Nt=w(T);if(Nt!==L.__cacheKey){vt[Nt]===void 0&&(vt[Nt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,et=!0),vt[Nt].usedTimes++;const Ot=vt[L.__cacheKey];Ot!==void 0&&(vt[L.__cacheKey].usedTimes--,Ot.usedTimes===0&&k(T)),L.__cacheKey=Nt,L.__webglTexture=vt[Nt].texture}return et}function de(L,T,et){return Math.floor(Math.floor(L/et)/T)}function Xe(L,T,et,At){const Nt=L.updateRanges;if(Nt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,et,At,T.data);else{Nt.sort((P,mt)=>P.start-mt.start);let Ot=0;for(let P=1;P<Nt.length;P++){const mt=Nt[Ot],gt=Nt[P],Ct=mt.start+mt.count,wt=de(gt.start,T.width,4),Pt=de(mt.start,T.width,4);gt.start<=Ct+1&&wt===Pt&&de(gt.start+gt.count-1,T.width,4)===wt?mt.count=Math.max(mt.count,gt.start+gt.count-mt.start):(++Ot,Nt[Ot]=gt)}Nt.length=Ot+1;const dt=i.getParameter(o.UNPACK_ROW_LENGTH),j=i.getParameter(o.UNPACK_SKIP_PIXELS),bt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let P=0,mt=Nt.length;P<mt;P++){const gt=Nt[P],Ct=Math.floor(gt.start/4),wt=Math.ceil(gt.count/4),Pt=Ct%T.width,Kt=Math.floor(Ct/T.width),ie=wt,Rt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Kt),i.texSubImage2D(o.TEXTURE_2D,0,Pt,Kt,ie,Rt,et,At,T.data)}L.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,dt),i.pixelStorei(o.UNPACK_SKIP_PIXELS,j),i.pixelStorei(o.UNPACK_SKIP_ROWS,bt)}}function Te(L,T,et){let At=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(At=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(At=o.TEXTURE_3D);const vt=re(L,T),Nt=T.source;i.bindTexture(At,L.__webglTexture,o.TEXTURE0+et);const Ot=r.get(Nt);if(Nt.version!==Ot.__version||vt===!0){if(i.activeTexture(o.TEXTURE0+et),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Rt=we.getPrimaries(we.workingColorSpace),qt=T.colorSpace===mr?null:we.getPrimaries(T.colorSpace),he=T.colorSpace===mr||Rt===qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment);let j=D(T.image,!1,u.maxTextureSize);j=$t(T,j);const bt=f.convert(T.format,T.colorSpace),P=f.convert(T.type);let mt=I(T.internalFormat,bt,P,T.normalized,T.colorSpace,T.isVideoTexture);Dt(At,T);let gt;const Ct=T.mipmaps,wt=T.isVideoTexture!==!0,Pt=Ot.__version===void 0||vt===!0,Kt=Nt.dataReady,ie=C(T,j);if(T.isDepthTexture)mt=y(T.format===_r,T.type),Pt&&(wt?i.texStorage2D(o.TEXTURE_2D,1,mt,j.width,j.height):i.texImage2D(o.TEXTURE_2D,0,mt,j.width,j.height,0,bt,P,null));else if(T.isDataTexture)if(Ct.length>0){wt&&Pt&&i.texStorage2D(o.TEXTURE_2D,ie,mt,Ct[0].width,Ct[0].height);for(let Rt=0,qt=Ct.length;Rt<qt;Rt++)gt=Ct[Rt],wt?Kt&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,gt.width,gt.height,bt,P,gt.data):i.texImage2D(o.TEXTURE_2D,Rt,mt,gt.width,gt.height,0,bt,P,gt.data);T.generateMipmaps=!1}else wt?(Pt&&i.texStorage2D(o.TEXTURE_2D,ie,mt,j.width,j.height),Kt&&Xe(T,j,bt,P)):i.texImage2D(o.TEXTURE_2D,0,mt,j.width,j.height,0,bt,P,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){wt&&Pt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ie,mt,Ct[0].width,Ct[0].height,j.depth);for(let Rt=0,qt=Ct.length;Rt<qt;Rt++)if(gt=Ct[Rt],T.format!==aa)if(bt!==null)if(wt){if(Kt)if(T.layerUpdates.size>0){const he=Dv(gt.width,gt.height,T.format,T.type);for(const Gt of T.layerUpdates){const ze=gt.data.subarray(Gt*he/gt.data.BYTES_PER_ELEMENT,(Gt+1)*he/gt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,Gt,gt.width,gt.height,1,bt,ze)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,0,gt.width,gt.height,j.depth,bt,gt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Rt,mt,gt.width,gt.height,j.depth,0,gt.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Kt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,0,gt.width,gt.height,j.depth,bt,P,gt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Rt,mt,gt.width,gt.height,j.depth,0,bt,P,gt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{wt&&Pt&&i.texStorage2D(o.TEXTURE_2D,ie,mt,Ct[0].width,Ct[0].height);for(let Rt=0,qt=Ct.length;Rt<qt;Rt++)gt=Ct[Rt],T.format!==aa?bt!==null?wt?Kt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Rt,0,0,gt.width,gt.height,bt,gt.data):i.compressedTexImage2D(o.TEXTURE_2D,Rt,mt,gt.width,gt.height,0,gt.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Kt&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,gt.width,gt.height,bt,P,gt.data):i.texImage2D(o.TEXTURE_2D,Rt,mt,gt.width,gt.height,0,bt,P,gt.data)}else if(T.isDataArrayTexture)if(wt){if(Pt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,ie,mt,j.width,j.height,j.depth),Kt)if(T.layerUpdates.size>0){const Rt=Dv(j.width,j.height,T.format,T.type);for(const qt of T.layerUpdates){const he=j.data.subarray(qt*Rt/j.data.BYTES_PER_ELEMENT,(qt+1)*Rt/j.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,qt,j.width,j.height,1,bt,P,he)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,bt,P,j.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,mt,j.width,j.height,j.depth,0,bt,P,j.data);else if(T.isData3DTexture)wt?(Pt&&i.texStorage3D(o.TEXTURE_3D,ie,mt,j.width,j.height,j.depth),Kt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,bt,P,j.data)):i.texImage3D(o.TEXTURE_3D,0,mt,j.width,j.height,j.depth,0,bt,P,j.data);else if(T.isFramebufferTexture){if(Pt)if(wt)i.texStorage2D(o.TEXTURE_2D,ie,mt,j.width,j.height);else{let Rt=j.width,qt=j.height;for(let he=0;he<ie;he++)i.texImage2D(o.TEXTURE_2D,he,mt,Rt,qt,0,bt,P,null),Rt>>=1,qt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in o){const Rt=o.canvas;if(Rt.hasAttribute("layoutsubtree")||Rt.setAttribute("layoutsubtree","true"),j.parentNode!==Rt){Rt.appendChild(j),_.add(T),Rt.onpaint=qt=>{const he=qt.changedElements;for(const Gt of _)he.includes(Gt.image)&&(Gt.needsUpdate=!0)},Rt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,j);else{const he=o.RGBA,Gt=o.RGBA,ze=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,he,Gt,ze,j)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(wt&&Pt){const Rt=ae(Ct[0]);i.texStorage2D(o.TEXTURE_2D,ie,mt,Rt.width,Rt.height)}for(let Rt=0,qt=Ct.length;Rt<qt;Rt++)gt=Ct[Rt],wt?Kt&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,bt,P,gt):i.texImage2D(o.TEXTURE_2D,Rt,mt,bt,P,gt);T.generateMipmaps=!1}else if(wt){if(Pt){const Rt=ae(j);i.texStorage2D(o.TEXTURE_2D,ie,mt,Rt.width,Rt.height)}Kt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,bt,P,j)}else i.texImage2D(o.TEXTURE_2D,0,mt,bt,P,j);B(T)&&T.mipmapsAutoUpdate===!0&&U(At),Ot.__version=Nt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function De(L,T,et){if(T.image.length!==6)return;const At=re(L,T),vt=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+et);const Nt=r.get(vt);if(vt.version!==Nt.__version||At===!0){i.activeTexture(o.TEXTURE0+et);const Ot=we.getPrimaries(we.workingColorSpace),dt=T.colorSpace===mr?null:we.getPrimaries(T.colorSpace),j=T.colorSpace===mr||Ot===dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const bt=T.isCompressedTexture||T.image[0].isCompressedTexture,P=T.image[0]&&T.image[0].isDataTexture,mt=[];for(let Gt=0;Gt<6;Gt++)!bt&&!P?mt[Gt]=D(T.image[Gt],!0,u.maxCubemapSize):mt[Gt]=P?T.image[Gt].image:T.image[Gt],mt[Gt]=$t(T,mt[Gt]);const gt=mt[0],Ct=f.convert(T.format,T.colorSpace),wt=f.convert(T.type);let Pt=I(T.internalFormat,Ct,wt,T.normalized,T.colorSpace);const Kt=T.isVideoTexture!==!0,ie=Nt.__version===void 0||At===!0,Rt=vt.dataReady;let qt=C(T,gt);Dt(o.TEXTURE_CUBE_MAP,T);let he;if(T.isDepthTexture){if(Pt=y(T.format===_r,T.type),ie)if(Kt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Pt,gt.width,gt.height);else for(let Gt=0;Gt<6;Gt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Pt,gt.width,gt.height,0,Ct,wt,null)}else if(bt){Kt&&ie&&i.texStorage2D(o.TEXTURE_CUBE_MAP,qt,Pt,gt.width,gt.height);for(let Gt=0;Gt<6;Gt++){he=mt[Gt].mipmaps;for(let ze=0;ze<he.length;ze++){const rn=he[ze];T.format!==aa?Ct!==null?Kt?Rt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ze,0,0,rn.width,rn.height,Ct,rn.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ze,Pt,rn.width,rn.height,0,rn.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Rt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ze,0,0,rn.width,rn.height,Ct,wt,rn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ze,Pt,rn.width,rn.height,0,Ct,wt,rn.data)}}}else{if(he=T.mipmaps,Kt&&ie){he.length>0&&qt++;const Gt=ae(mt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,qt,Pt,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(P){Kt?Rt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,mt[Gt].width,mt[Gt].height,Ct,wt,mt[Gt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Pt,mt[Gt].width,mt[Gt].height,0,Ct,wt,mt[Gt].data);for(let ze=0;ze<he.length;ze++){const ai=he[ze].image[Gt].image;Kt?Rt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ze+1,0,0,ai.width,ai.height,Ct,wt,ai.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ze+1,Pt,ai.width,ai.height,0,Ct,wt,ai.data)}}else{Kt?Rt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,Ct,wt,mt[Gt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Pt,Ct,wt,mt[Gt]);for(let ze=0;ze<he.length;ze++){const rn=he[ze];Kt?Rt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ze+1,0,0,Ct,wt,rn.image[Gt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ze+1,Pt,Ct,wt,rn.image[Gt])}}}B(T)&&T.mipmapsAutoUpdate===!0&&U(o.TEXTURE_CUBE_MAP),Nt.__version=vt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ne(L,T,et,At,vt,Nt){const Ot=f.convert(et.format,et.colorSpace),dt=f.convert(et.type),j=I(et.internalFormat,Ot,dt,et.normalized,et.colorSpace),bt=r.get(T),P=r.get(et);if(P.__renderTarget=T,!bt.__hasExternalTextures){const mt=Math.max(1,T.width>>Nt),gt=Math.max(1,T.height>>Nt);vt===o.TEXTURE_3D||vt===o.TEXTURE_2D_ARRAY?i.texImage3D(vt,Nt,j,mt,gt,T.depth,0,Ot,dt,null):i.texImage2D(vt,Nt,j,mt,gt,0,Ot,dt,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),It(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,At,vt,P.__webglTexture,0,Be(T)):(vt===o.TEXTURE_2D||vt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,At,vt,P.__webglTexture,Nt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function en(L,T,et){if(o.bindRenderbuffer(o.RENDERBUFFER,L),T.depthBuffer){const At=T.depthTexture,vt=At&&At.isDepthTexture?At.type:null,Nt=y(T.stencilBuffer,vt),Ot=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;It(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Be(T),Nt,T.width,T.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,Be(T),Nt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Nt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ot,o.RENDERBUFFER,L)}else{const At=T.textures;for(let vt=0;vt<At.length;vt++){const Nt=At[vt],Ot=f.convert(Nt.format,Nt.colorSpace),dt=f.convert(Nt.type),j=I(Nt.internalFormat,Ot,dt,Nt.normalized,Nt.colorSpace);It(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Be(T),j,T.width,T.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,Be(T),j,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,j,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Pe(L,T,et){const At=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const vt=r.get(T.depthTexture);vt.__renderTarget=T;const Nt=At?T.depthTexture.image[0]:T.depthTexture.image;(!vt.__webglTexture||Nt.width!==T.width||Nt.height!==T.height)&&(Nt.width=T.width,Nt.height=T.height,T.depthTexture.needsUpdate=!0),At?Tt(T.depthTexture,0):J(T.depthTexture,0);const Ot=vt.__webglTexture,dt=Be(T),j=At?o.TEXTURE_CUBE_MAP_POSITIVE_X+et:o.TEXTURE_2D,bt=T.depthTexture.format===_r?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(T.depthTexture.format===vr)It(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,bt,j,Ot,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,bt,j,Ot,0);else if(T.depthTexture.format===_r)It(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,bt,j,Ot,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,bt,j,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(L){const T=r.get(L),et=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const At=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),At){const vt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,At.removeEventListener("dispose",vt)};At.addEventListener("dispose",vt),T.__depthDisposeCallback=vt}T.__boundDepthTexture=At}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(et)for(let At=0;At<6;At++)Pe(T.__webglFramebuffer[At],L,At);else L.texture.mipmaps.length>0?Pe(T.__webglFramebuffer[0],L,0):Pe(T.__webglFramebuffer,L,0);else if(et){T.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[At]),T.__webglDepthbuffer[At]===void 0)T.__webglDepthbuffer[At]=o.createRenderbuffer(),en(T.__webglDepthbuffer[At],L,!1);else{const vt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=T.__webglDepthbuffer[At];o.bindRenderbuffer(o.RENDERBUFFER,Nt),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,Nt)}}else if(L.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),en(T.__webglDepthbuffer,L,!1);else{const vt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Nt),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,Nt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function pn(L,T,et){const At=r.get(L);T!==void 0&&ne(At.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),et!==void 0&&an(L)}function Mn(L){const T=L.texture,et=r.get(L),At=r.get(T);L.addEventListener("dispose",tt),$(L);const vt=L.textures,Nt=L.isWebGLCubeRenderTarget===!0,Ot=vt.length>1;if(Ot||(At.__webglTexture===void 0&&(At.__webglTexture=o.createTexture()),At.__version=T.version,d.memory.textures++),Nt){et.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(T.mipmaps.length>0){et.__webglFramebuffer[dt]=[];for(let j=0;j<T.mipmaps.length;j++)et.__webglFramebuffer[dt][j]=o.createFramebuffer()}else et.__webglFramebuffer[dt]=o.createFramebuffer()}else{if(T.mipmaps.length>0){et.__webglFramebuffer=[];for(let dt=0;dt<T.mipmaps.length;dt++)et.__webglFramebuffer[dt]=o.createFramebuffer()}else et.__webglFramebuffer=o.createFramebuffer();if(Ot)for(let dt=0,j=vt.length;dt<j;dt++){const bt=r.get(vt[dt]);bt.__webglTexture===void 0&&(bt.__webglTexture=o.createTexture(),d.memory.textures++)}if(L.samples>0&&It(L)===!1){et.__webglMultisampledFramebuffer=o.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let dt=0;dt<vt.length;dt++){const j=vt[dt];et.__webglColorRenderbuffer[dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,et.__webglColorRenderbuffer[dt]);const bt=f.convert(j.format,j.colorSpace),P=f.convert(j.type),mt=I(j.internalFormat,bt,P,j.normalized,j.colorSpace,L.isXRRenderTarget===!0),gt=Be(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,gt,mt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.RENDERBUFFER,et.__webglColorRenderbuffer[dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(et.__webglDepthRenderbuffer=o.createRenderbuffer(),en(et.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Nt){i.bindTexture(o.TEXTURE_CUBE_MAP,At.__webglTexture),Dt(o.TEXTURE_CUBE_MAP,T);for(let dt=0;dt<6;dt++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)ne(et.__webglFramebuffer[dt][j],L,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,j);else ne(et.__webglFramebuffer[dt],L,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);B(T)?U(o.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(Ot){for(let dt=0,j=vt.length;dt<j;dt++){const bt=vt[dt],P=r.get(bt);let mt=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(mt,P.__webglTexture),Dt(mt,bt),ne(et.__webglFramebuffer,L,bt,o.COLOR_ATTACHMENT0+dt,mt,0),B(bt)&&U(mt)}i.unbindTexture()}else{let dt=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(dt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(dt,At.__webglTexture),Dt(dt,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)ne(et.__webglFramebuffer[j],L,T,o.COLOR_ATTACHMENT0,dt,j);else ne(et.__webglFramebuffer,L,T,o.COLOR_ATTACHMENT0,dt,0);B(T)?U(dt):T.mipmaps.length>0&&o.texParameteri(dt,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}L.depthBuffer&&an(L)}function W(L){const T=L.textures;for(let et=0,At=T.length;et<At;et++){const vt=T[et];if(B(vt)&&vt.mipmapsAutoUpdate===!0){const Nt=z(L),Ot=r.get(vt).__webglTexture;i.bindTexture(Nt,Ot),U(Nt),i.unbindTexture()}}}const An=[];function Fe(L){if(L.samples>0){if(It(L)===!1){const T=L.textures,et=L.width,At=L.height;let vt=o.COLOR_BUFFER_BIT;const Nt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=r.get(L),dt=T.length>1;if(dt)for(let bt=0;bt<T.length;bt++)i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+bt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+bt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let bt=0;bt<T.length;bt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(vt|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(vt|=o.STENCIL_BUFFER_BIT)),dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ot.__webglColorRenderbuffer[bt]);const P=r.get(T[bt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,P,0)}o.blitFramebuffer(0,0,et,At,0,0,et,At,vt,o.NEAREST),p===!0&&(An.length=0,An.push(o.COLOR_ATTACHMENT0+bt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&An.push(Nt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,An))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),dt)for(let bt=0;bt<T.length;bt++){i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+bt,o.RENDERBUFFER,Ot.__webglColorRenderbuffer[bt]);const P=r.get(T[bt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+bt,o.TEXTURE_2D,P,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&p){const T=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function Be(L){return Math.min(u.maxSamples,L.samples)}function It(L){const T=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ie(L){const T=d.render.frame;v.get(L)!==T&&(v.set(L,T),L.update())}function $t(L,T){const et=L.colorSpace,At=L.format,vt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||et!==Ec&&et!==mr&&(we.getTransfer(et)===je?(At!==aa||vt!==mi)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",et)),T}function ae(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=ee,this.resetTextureUnits=lt,this.getTextureUnits=Et,this.setTextureUnits=Vt,this.setTexture2D=J,this.setTexture2DArray=_t,this.setTexture3D=Mt,this.setTextureCube=Tt,this.rebindTextures=pn,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=It,this.dispose=it}function cC(o,e){function i(r,u=mr){let f;const d=we.getTransfer(u);if(r===mi)return o.UNSIGNED_BYTE;if(r===Up)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Lp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Ex)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Tx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===Mx)return o.BYTE;if(r===yx)return o.SHORT;if(r===vl)return o.UNSIGNED_SHORT;if(r===Dp)return o.INT;if(r===sa)return o.UNSIGNED_INT;if(r===ia)return o.FLOAT;if(r===oa)return o.HALF_FLOAT;if(r===bx)return o.ALPHA;if(r===Ax)return o.RGB;if(r===aa)return o.RGBA;if(r===vr)return o.DEPTH_COMPONENT;if(r===_r)return o.DEPTH_STENCIL;if(r===Rx)return o.RED;if(r===Op)return o.RED_INTEGER;if(r===jr)return o.RG;if(r===Pp)return o.RG_INTEGER;if(r===Ip)return o.RGBA_INTEGER;if(r===pc||r===mc||r===gc||r===_c)if(d===je)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===pc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===mc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===gc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===_c)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===pc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===mc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===gc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===_c)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Yh||r===Zh||r===jh||r===Kh)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===Yh)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Zh)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===jh)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Kh)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Qh||r===Jh||r===$h||r===tp||r===ep||r===Mc||r===np)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===Qh||r===Jh)return d===je?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===$h)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(r===tp)return f.COMPRESSED_R11_EAC;if(r===ep)return f.COMPRESSED_SIGNED_R11_EAC;if(r===Mc)return f.COMPRESSED_RG11_EAC;if(r===np)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===ip||r===ap||r===rp||r===sp||r===op||r===lp||r===up||r===cp||r===fp||r===dp||r===hp||r===pp||r===mp||r===gp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===ip)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ap)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===rp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===sp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===op)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===lp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===up)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===cp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===fp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===dp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===hp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===pp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===mp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===gp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===_p||r===vp||r===xp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===_p)return d===je?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===vp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===xp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Sp||r===Mp||r===yc||r===yp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Sp)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Mp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===yc)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===yp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ro?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const fC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dC=`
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

}`;class hC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new Hx(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Kr({vertexShader:fC,fragmentShader:dC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Sr(new wc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pC extends Qr{constructor(e,i){super();const r=this;let u=null,f=1,d=null,h="local-floor",p=1,m=null,v=null,_=null,x=null,M=null,b=null;const N=typeof XRWebGLBinding<"u",S=new hC,E={},D=i.getContextAttributes();let B=null,U=null;const z=[],I=[],y=new Oe;let C=null,$=null;const V=new Hi;V.viewport=new un;const q=new Hi;q.viewport=new un;const tt=[V,q],ht=new bT;let X=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let J=z[w];return J===void 0&&(J=new xh,z[w]=J),J.getTargetRaySpace()},this.getControllerGrip=function(w){let J=z[w];return J===void 0&&(J=new xh,z[w]=J),J.getGripSpace()},this.getHand=function(w){let J=z[w];return J===void 0&&(J=new xh,z[w]=J),J.getHandSpace()};function Y(w){const J=I.indexOf(w.inputSource);if(J===-1)return;const _t=z[J];_t!==void 0&&(_t.update(w.inputSource,w.frame,m||d),_t.dispatchEvent({type:w.type,data:w.inputSource}))}function k(){u.removeEventListener("select",Y),u.removeEventListener("selectstart",Y),u.removeEventListener("selectend",Y),u.removeEventListener("squeeze",Y),u.removeEventListener("squeezestart",Y),u.removeEventListener("squeezeend",Y),u.removeEventListener("end",k),u.removeEventListener("inputsourceschange",ct);for(let w=0;w<z.length;w++){const J=I[w];J!==null&&(I[w]=null,z[w].disconnect(J))}X=null,it=null,S.reset();for(const w in E)delete E[w];if(e.setRenderTarget(B),M=null,x=null,_=null,u=null,U=null,ee.stop(),r.isPresenting=!1,e.setPixelRatio(C),e.setSize(y.width,y.height,!1),$!==null){const w=$.camera;w.fov=$.fov,w.zoom=$.zoom,w.updateProjectionMatrix(),$=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){f=w,r.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){h=w,r.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(w){m=w},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return _===null&&N&&(_=new XRWebGLBinding(u,i)),_},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function(w){if(u=w,u!==null){if(B=e.getRenderTarget(),u.addEventListener("select",Y),u.addEventListener("selectstart",Y),u.addEventListener("selectend",Y),u.addEventListener("squeeze",Y),u.addEventListener("squeezestart",Y),u.addEventListener("squeezeend",Y),u.addEventListener("end",k),u.addEventListener("inputsourceschange",ct),D.xrCompatible!==!0&&await i.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(y),N&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Mt=null,Tt=null;D.depth&&(Tt=D.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,_t=D.stencil?_r:vr,Mt=D.stencil?ro:sa);const Ht={colorFormat:i.RGBA8,depthFormat:Tt,scaleFactor:f};_=this.getBinding(),x=_.createProjectionLayer(Ht),u.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),U=new ra(x.textureWidth,x.textureHeight,{format:aa,type:mi,depthTexture:new so(x.textureWidth,x.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const _t={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,i,_t),u.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new ra(M.framebufferWidth,M.framebufferHeight,{format:aa,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await u.requestReferenceSpace(h),ee.setContext(u),ee.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ct(w){for(let J=0;J<w.removed.length;J++){const _t=w.removed[J],Mt=I.indexOf(_t);Mt>=0&&(I[Mt]=null,z[Mt].disconnect(_t))}for(let J=0;J<w.added.length;J++){const _t=w.added[J];let Mt=I.indexOf(_t);if(Mt===-1){for(let Ht=0;Ht<z.length;Ht++)if(Ht>=I.length){I.push(_t),Mt=Ht;break}else if(I[Ht]===null){I[Ht]=_t,Mt=Ht;break}if(Mt===-1)break}const Tt=z[Mt];Tt&&Tt.connect(_t)}}function rt(w,J){J===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(J.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(u===null)return;let J=w.near,_t=w.far;S.texture!==null&&(S.depthNear>0&&(J=S.depthNear),S.depthFar>0&&(_t=S.depthFar)),ht.near=q.near=V.near=J,ht.far=q.far=V.far=_t,(X!==ht.near||it!==ht.far)&&(u.updateRenderState({depthNear:ht.near,depthFar:ht.far}),X=ht.near,it=ht.far),ht.layers.mask=w.layers.mask|6,V.layers.mask=ht.layers.mask&-5,q.layers.mask=ht.layers.mask&-3;const Mt=w.parent,Tt=ht.cameras;rt(ht,Mt);for(let Ht=0;Ht<Tt.length;Ht++)rt(Tt[Ht],Mt);ht.projectionMatrix.copy(V.projectionMatrix),ht.projectionMatrixInverse.copy(V.projectionMatrixInverse),$===null&&w.isPerspectiveCamera&&($={camera:w,fov:w.fov,zoom:w.zoom}),lt(w,ht,Mt)};function lt(w,J,_t){_t===null?w.matrix.copy(J.matrixWorld):(w.matrix.copy(_t.matrixWorld),w.matrix.invert(),w.matrix.multiply(J.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(J.projectionMatrix),w.projectionMatrixInverse.copy(J.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=Tp*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return ht},this.getFoveation=function(){if(!(x===null&&M===null))return p},this.setFoveation=function(w){p=w,x!==null&&(x.fixedFoveation=w),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=w)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(ht)},this.getCameraTexture=function(w){return E[w]};let Et=null;function Vt(w,J){if(v=J.getViewerPose(m||d),b=J,v!==null){const _t=v.views;M!==null&&(e.setRenderTargetFramebuffer(U,M.framebuffer),e.setRenderTarget(U));let Mt=!1;_t.length!==ht.cameras.length&&(ht.cameras.length=0,Mt=!0);for(let yt=0;yt<_t.length;yt++){const Dt=_t[yt];let re=null;if(M!==null)re=M.getViewport(Dt);else{const Xe=_.getViewSubImage(x,Dt);re=Xe.viewport,yt===0&&(e.setRenderTargetTextures(U,Xe.colorTexture,Xe.depthStencilTexture),e.setRenderTarget(U))}let de=tt[yt];de===void 0&&(de=new Hi,de.layers.enable(yt),de.viewport=new un,tt[yt]=de),de.matrix.fromArray(Dt.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(Dt.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(re.x,re.y,re.width,re.height),yt===0&&(ht.matrix.copy(de.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale)),Mt===!0&&ht.cameras.push(de)}const Tt=u.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&N){_=r.getBinding();const yt=_.getDepthInformation(_t[0]);yt&&yt.isValid&&yt.texture&&S.init(yt,u.renderState)}if(Tt&&Tt.includes("camera-access")&&N){e.state.unbindTexture(),_=r.getBinding();for(let yt=0;yt<_t.length;yt++){const Dt=_t[yt].camera;if(Dt){let re=E[Dt];re||(re=new Hx,E[Dt]=re);const de=_.getCameraImage(Dt);re.sourceTexture=de}}}}for(let _t=0;_t<z.length;_t++){const Mt=I[_t],Tt=z[_t];Mt!==null&&Tt!==void 0&&Tt.update(Mt,J,m||d)}Et&&Et(w,J),J.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:J}),b=null}const ee=new Yx;ee.setAnimationLoop(Vt),this.setAnimationLoop=function(w){Et=w},this.dispose=function(){}}}const mC=new cn,iS=new fe;iS.set(-1,0,0,0,1,0,0,0,1);function gC(o,e){function i(S,E){S.matrixAutoUpdate===!0&&S.updateMatrix(),E.value.copy(S.matrix)}function r(S,E){E.color.getRGB(S.fogColor.value,Gx(o)),E.isFog?(S.fogNear.value=E.near,S.fogFar.value=E.far):E.isFogExp2&&(S.fogDensity.value=E.density)}function u(S,E,D,B,U){E.isNodeMaterial?E.uniformsNeedUpdate=!1:E.isMeshBasicMaterial?f(S,E):E.isMeshLambertMaterial?(f(S,E),E.envMap&&(S.envMapIntensity.value=E.envMapIntensity)):E.isMeshToonMaterial?(f(S,E),_(S,E)):E.isMeshPhongMaterial?(f(S,E),v(S,E),E.envMap&&(S.envMapIntensity.value=E.envMapIntensity)):E.isMeshStandardMaterial?(f(S,E),x(S,E),E.isMeshPhysicalMaterial&&M(S,E,U)):E.isMeshMatcapMaterial?(f(S,E),b(S,E)):E.isMeshDepthMaterial?f(S,E):E.isMeshDistanceMaterial?(f(S,E),N(S,E)):E.isMeshNormalMaterial?f(S,E):E.isLineBasicMaterial?(d(S,E),E.isLineDashedMaterial&&h(S,E)):E.isPointsMaterial?p(S,E,D,B):E.isSpriteMaterial?m(S,E):E.isShadowMaterial?(S.color.value.copy(E.color),S.opacity.value=E.opacity):E.isShaderMaterial&&(E.uniformsNeedUpdate=!1)}function f(S,E){S.opacity.value=E.opacity,E.color&&S.diffuse.value.copy(E.color),E.emissive&&S.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity),E.map&&(S.map.value=E.map,i(E.map,S.mapTransform)),E.alphaMap&&(S.alphaMap.value=E.alphaMap,i(E.alphaMap,S.alphaMapTransform)),E.bumpMap&&(S.bumpMap.value=E.bumpMap,i(E.bumpMap,S.bumpMapTransform),S.bumpScale.value=E.bumpScale,E.side===ii&&(S.bumpScale.value*=-1)),E.normalMap&&(S.normalMap.value=E.normalMap,i(E.normalMap,S.normalMapTransform),S.normalScale.value.copy(E.normalScale),E.side===ii&&S.normalScale.value.negate()),E.displacementMap&&(S.displacementMap.value=E.displacementMap,i(E.displacementMap,S.displacementMapTransform),S.displacementScale.value=E.displacementScale,S.displacementBias.value=E.displacementBias),E.emissiveMap&&(S.emissiveMap.value=E.emissiveMap,i(E.emissiveMap,S.emissiveMapTransform)),E.specularMap&&(S.specularMap.value=E.specularMap,i(E.specularMap,S.specularMapTransform)),E.alphaTest>0&&(S.alphaTest.value=E.alphaTest);const D=e.get(E),B=D.envMap,U=D.envMapRotation;B&&(S.envMap.value=B,S.envMapRotation.value.setFromMatrix4(mC.makeRotationFromEuler(U)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(iS),S.reflectivity.value=E.reflectivity,S.ior.value=E.ior,S.refractionRatio.value=E.refractionRatio),E.lightMap&&(S.lightMap.value=E.lightMap,S.lightMapIntensity.value=E.lightMapIntensity,i(E.lightMap,S.lightMapTransform)),E.aoMap&&(S.aoMap.value=E.aoMap,S.aoMapIntensity.value=E.aoMapIntensity,i(E.aoMap,S.aoMapTransform))}function d(S,E){S.diffuse.value.copy(E.color),S.opacity.value=E.opacity,E.map&&(S.map.value=E.map,i(E.map,S.mapTransform))}function h(S,E){S.dashSize.value=E.dashSize,S.totalSize.value=E.dashSize+E.gapSize,S.scale.value=E.scale}function p(S,E,D,B){S.diffuse.value.copy(E.color),S.opacity.value=E.opacity,S.size.value=E.size*D,S.scale.value=B*.5,E.map&&(S.map.value=E.map,i(E.map,S.uvTransform)),E.alphaMap&&(S.alphaMap.value=E.alphaMap,i(E.alphaMap,S.alphaMapTransform)),E.alphaTest>0&&(S.alphaTest.value=E.alphaTest)}function m(S,E){S.diffuse.value.copy(E.color),S.opacity.value=E.opacity,S.rotation.value=E.rotation,E.map&&(S.map.value=E.map,i(E.map,S.mapTransform)),E.alphaMap&&(S.alphaMap.value=E.alphaMap,i(E.alphaMap,S.alphaMapTransform)),E.alphaTest>0&&(S.alphaTest.value=E.alphaTest)}function v(S,E){S.specular.value.copy(E.specular),S.shininess.value=Math.max(E.shininess,1e-4)}function _(S,E){E.gradientMap&&(S.gradientMap.value=E.gradientMap)}function x(S,E){S.metalness.value=E.metalness,E.metalnessMap&&(S.metalnessMap.value=E.metalnessMap,i(E.metalnessMap,S.metalnessMapTransform)),S.roughness.value=E.roughness,E.roughnessMap&&(S.roughnessMap.value=E.roughnessMap,i(E.roughnessMap,S.roughnessMapTransform)),E.envMap&&(S.envMapIntensity.value=E.envMapIntensity)}function M(S,E,D){S.ior.value=E.ior,E.diffuseRoughness>0&&(S.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=E.diffuseRoughnessMap,i(E.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),E.sheen>0&&(S.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),S.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap&&(S.sheenColorMap.value=E.sheenColorMap,i(E.sheenColorMap,S.sheenColorMapTransform)),E.sheenRoughnessMap&&(S.sheenRoughnessMap.value=E.sheenRoughnessMap,i(E.sheenRoughnessMap,S.sheenRoughnessMapTransform))),E.clearcoat>0&&(S.clearcoat.value=E.clearcoat,S.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap&&(S.clearcoatMap.value=E.clearcoatMap,i(E.clearcoatMap,S.clearcoatMapTransform)),E.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,i(E.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),E.clearcoatNormalMap&&(S.clearcoatNormalMap.value=E.clearcoatNormalMap,i(E.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===ii&&S.clearcoatNormalScale.value.negate())),E.dispersion>0&&(S.dispersion.value=E.dispersion),E.retroreflectivity>0&&(S.retroreflectivity.value=E.retroreflectivity),E.iridescence>0&&(S.iridescence.value=E.iridescence,S.iridescenceIOR.value=E.iridescenceIOR,S.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap&&(S.iridescenceMap.value=E.iridescenceMap,i(E.iridescenceMap,S.iridescenceMapTransform)),E.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=E.iridescenceThicknessMap,i(E.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),E.transmission>0&&(S.transmission.value=E.transmission,S.transmissionSamplerMap.value=D.texture,S.transmissionSamplerSize.value.set(D.width,D.height),E.transmissionMap&&(S.transmissionMap.value=E.transmissionMap,i(E.transmissionMap,S.transmissionMapTransform)),S.thickness.value=E.thickness,E.thicknessMap&&(S.thicknessMap.value=E.thicknessMap,i(E.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=E.attenuationDistance,S.attenuationColor.value.copy(E.attenuationColor)),E.anisotropy>0&&(S.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap&&(S.anisotropyMap.value=E.anisotropyMap,i(E.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=E.specularIntensity,S.specularColor.value.copy(E.specularColor),E.specularColorMap&&(S.specularColorMap.value=E.specularColorMap,i(E.specularColorMap,S.specularColorMapTransform)),E.specularIntensityMap&&(S.specularIntensityMap.value=E.specularIntensityMap,i(E.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,E){E.matcap&&(S.matcap.value=E.matcap)}function N(S,E){const D=e.get(E).light;S.referencePosition.value.setFromMatrixPosition(D.matrixWorld),S.nearDistance.value=D.shadow.camera.near,S.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:u}}function _C(o,e,i,r){let u={},f={};function d(D,B){const U=B.program;r.uniformBlockBinding(D,U,u[D.id])}function h(D,B){let U=u[D.id];U===void 0&&(b(D),U=p(D),u[D.id]=U,D.addEventListener("dispose",S));const z=B.program;r.updateUBOMapping(D,z);const I=e.render.frame;f[D.id]!==I&&(m(D),f[D.id]=I)}function p(D){const B=o.createBuffer(),U=D.__size,z=D.usage;return o.bindBuffer(o.UNIFORM_BUFFER,B),o.bufferData(o.UNIFORM_BUFFER,U,z),o.bindBuffer(o.UNIFORM_BUFFER,null),B}function m(D){const B=u[D.id],U=D.uniforms,z=D.__cache;o.bindBuffer(o.UNIFORM_BUFFER,B);for(let I=0,y=U.length;I<y;I++){const C=U[I];if(Array.isArray(C))for(let $=0,V=C.length;$<V;$++)v(C[$],I,$,z);else v(C,I,0,z)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function v(D,B,U,z){if(x(D,B,U,z)===!0){const I=D.__offset,y=D.value;if(Array.isArray(y)){let C=0;for(let $=0;$<y.length;$++){const V=y[$],q=N(V,!0);_(V,D.__data,C),C+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else _(y,D.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,I,D.__data)}}function _(D,B,U){typeof D=="number"||typeof D=="boolean"?B[U]=D:D.isMatrix3?(B[U]=D.elements[0],B[U+1]=D.elements[1],B[U+2]=D.elements[2],B[U+3]=0,B[U+4]=D.elements[3],B[U+5]=D.elements[4],B[U+6]=D.elements[5],B[U+7]=0,B[U+8]=D.elements[6],B[U+9]=D.elements[7],B[U+10]=D.elements[8],B[U+11]=0):ArrayBuffer.isView(D)?B.set(D.subarray(0,B.length-U),U):D.toArray(B,U)}function x(D,B,U,z){const I=D.value,y=B+"_"+U;if(Array.isArray(I)){z[y]===void 0&&(z[y]=[]);const C=z[y];let $=!1;for(let V=0;V<I.length;V++)M(I[V],C,V)===!0&&($=!0);return $}return M(I,z,y)}function M(D,B,U){if(B[U]===void 0)return typeof D=="number"||typeof D=="boolean"?B[U]=D:ArrayBuffer.isView(D)?B[U]=D.slice():B[U]=D.clone(),!0;{const z=B[U];if(typeof D=="number"||typeof D=="boolean"){if(z!==D)return B[U]=D,!0}else{if(ArrayBuffer.isView(D))return!0;if(z.equals(D)===!1)return z.copy(D),!0}}return!1}function b(D){const B=D.uniforms;let U=0;const z=16;for(let y=0,C=B.length;y<C;y++){const $=Array.isArray(B[y])?B[y]:[B[y]];for(let V=0,q=$.length;V<q;V++){const tt=$[V],ht=Array.isArray(tt.value)?tt.value:[tt.value],X=Array.isArray(B[y])||Array.isArray(tt.value);let it=U;for(let k=0,ct=ht.length;k<ct;k++){const rt=ht[k],lt=N(rt,X),Et=U%z,Vt=Et%lt.boundary,ee=Et+Vt;U+=Vt,ee!==0&&z-ee<lt.storage&&(U+=z-ee),k===0&&(it=U),U+=lt.storage}const Y=tt.type==="int"?Int32Array:tt.type==="uint"?Uint32Array:Float32Array;tt.__data=new Y((U-it)/Float32Array.BYTES_PER_ELEMENT),tt.__offset=it}}const I=U%z;return I>0&&(U+=z-I),D.__size=U,D.__cache={},this}function N(D,B){const U={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(U.boundary=4,U.storage=4):D.isVector2?(U.boundary=8,U.storage=8):D.isVector3||D.isColor?(U.boundary=16,U.storage=12):D.isVector4?(U.boundary=16,U.storage=16):D.isMatrix3?(U.boundary=16,U.storage=48):D.isMatrix4?(U.boundary=16,U.storage=64):D.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(D)?(U.boundary=16,U.storage=D.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",D),B===!0&&(U.boundary=16,U.storage=Math.ceil(U.storage/16)*16),U}function S(D){const B=D.target;B.removeEventListener("dispose",S),o.deleteBuffer(u[B.id]),delete u[B.id],delete f[B.id]}function E(){for(const D in u)o.deleteBuffer(u[D]);u={},f={}}return{bind:d,update:h,dispose:E}}const vC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ea=null;function xC(){return ea===null&&(ea=new hT(vC,16,16,jr,oa),ea.name="DFG_LUT",ea.minFilter=ni,ea.magFilter=ni,ea.wrapS=wa,ea.wrapT=wa,ea.generateMipmaps=!1,ea.needsUpdate=!0),ea}class SC{constructor(e={}){const{canvas:i=BE(),context:r=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:x=!1,outputBufferType:M=mi}=e;this.isWebGLRenderer=!0;let b;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=r.getContextAttributes().alpha}else b=d;const N=M,S=new Set([Ip,Pp,Op]),E=new Set([mi,sa,vl,ro,Up,Lp]),D=new Uint32Array(4),B=new Int32Array(4),U={textures:[],min:[],max:[],resolution:[]};let z=null,I=null;const y=[],C=[];let $=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Da,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const V=this;let q=!1,tt=null,ht=null,X=null,it=null;this._outputColorSpace=Ci;let Y=0,k=0,ct=null,rt=-1,lt=null;const Et=new un,Vt=new un;let ee=null;const w=new Re(0);let J=0,_t=i.width,Mt=i.height,Tt=1,Ht=null,Qt=null;const yt=new un(0,0,_t,Mt),Dt=new un(0,0,_t,Mt);let re=!1;const de=new Sl,Xe=new Hp;let Te=!1,De=!1;const ne=new cn,en=new pt,Pe=new un,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pn=!1;function Mn(){return ct===null?Tt:1}let W=r;function An(R,H){return i.getContext(R,H)}let Fe,Be,It,Ie,$t,ae,L,T,et,At,vt,Nt,Ot,dt,j,bt,P,mt,gt,Ct,wt,Pt,Kt;try{const R={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${wp}`),i.addEventListener("webglcontextlost",qt,!1),i.addEventListener("webglcontextrestored",he,!1),i.addEventListener("webglcontextcreationerror",Gt,!1),W===null){const H="webgl2";if(W=An(H,R),W===null)throw An(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(R){throw i.removeEventListener("webglcontextlost",qt,!1),i.removeEventListener("webglcontextrestored",he,!1),i.removeEventListener("webglcontextcreationerror",Gt,!1),Ve("WebGLRenderer: "+R.message),R}function ie(){Fe=new E1(W),Fe.init(),wt=new cC(W,Fe),Be=new d1(W,Fe,e,wt),It=new lC(W,Fe),Be.reversedDepthBuffer&&x&&It.buffers.depth.setReversed(!0),ht=W.createFramebuffer(),X=W.createFramebuffer(),it=W.createFramebuffer(),Ie=new A1(W),$t=new ZR,ae=new uC(W,Fe,It,$t,Be,wt,Ie),L=new y1(V),T=new CT(W),Pt=new c1(W,T),et=new T1(W,T,Ie,Pt),At=new C1(W,et,T,Pt,Ie),mt=new R1(W,Be,ae),j=new h1($t),vt=new YR(V,L,Fe,Be,Pt,j),Nt=new gC(V,$t),Ot=new KR,dt=new nC(Fe),P=new u1(V,L,It,At,b,p),bt=new oC(V,At,Be),Kt=new _C(W,Ie,Be,It),gt=new f1(W,Fe,Ie),Ct=new b1(W,Fe,Ie),Ie.programs=vt.programs,V.capabilities=Be,V.extensions=Fe,V.properties=$t,V.renderLists=Ot,V.shadowMap=bt,V.state=It,V.info=Ie}N!==mi&&($=new N1(N,i.width,i.height,h,u,f));const Rt=new pC(V,W);this.xr=Rt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const R=Fe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Fe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(R){R!==void 0&&(Tt=R,this.setSize(_t,Mt,!1))},this.getSize=function(R){return R.set(_t,Mt)},this.setSize=function(R,H,ft=!0){if(Rt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=R,Mt=H,i.width=Math.floor(R*Tt),i.height=Math.floor(H*Tt),ft===!0&&(i.style.width=R+"px",i.style.height=H+"px"),$!==null&&$.setSize(i.width,i.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(_t*Tt,Mt*Tt).floor()},this.setDrawingBufferSize=function(R,H,ft){_t=R,Mt=H,Tt=ft,i.width=Math.floor(R*ft),i.height=Math.floor(H*ft),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(N===mi){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Et)},this.getViewport=function(R){return R.copy(yt)},this.setViewport=function(R,H,ft,at){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,H,ft,at),It.viewport(Et.copy(yt).multiplyScalar(Mn()).round())},this.getScissor=function(R){return R.copy(Dt)},this.setScissor=function(R,H,ft,at){R.isVector4?Dt.set(R.x,R.y,R.z,R.w):Dt.set(R,H,ft,at),It.scissor(Vt.copy(Dt).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(R){It.setScissorTest(re=R)},this.setOpaqueSort=function(R){Ht=R},this.setTransparentSort=function(R){Qt=R},this.getClearColor=function(R){return R.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,ft=!0){let at=0;if(R){let st=!1;if(ct!==null){const Ut=ct.texture.format;st=S.has(Ut)}if(st){const Ut=ct.texture.type,Xt=E.has(Ut),Lt=P.getClearColor(),Bt=P.getClearAlpha(),Yt=Lt.r,se=Lt.g,pe=Lt.b;Xt?(D[0]=Yt,D[1]=se,D[2]=pe,D[3]=Bt,W.clearBufferuiv(W.COLOR,0,D)):(B[0]=Yt,B[1]=se,B[2]=pe,B[3]=Bt,W.clearBufferiv(W.COLOR,0,B))}else at|=W.COLOR_BUFFER_BIT}H&&(at|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(at|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&W.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),tt=R},this.dispose=function(){i.removeEventListener("webglcontextlost",qt,!1),i.removeEventListener("webglcontextrestored",he,!1),i.removeEventListener("webglcontextcreationerror",Gt,!1),P.dispose(),Ot.dispose(),dt.dispose(),ae.dispose(),$t.dispose(),L.dispose(),At.dispose(),et.dispose(),Pt.dispose(),Kt.dispose(),vt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",Oa),Rt.removeEventListener("sessionend",fo),la.stop()};function qt(R){R.preventDefault(),cv("WebGLRenderer: Context Lost."),q=!0}function he(){cv("WebGLRenderer: Context Restored."),q=!1;const R=Ie.autoReset,H=bt.enabled,ft=bt.autoUpdate,at=bt.needsUpdate,st=bt.type;ie(),Ie.autoReset=R,bt.enabled=H,bt.autoUpdate=ft,bt.needsUpdate=at,bt.type=st}function Gt(R){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ze(R){const H=R.target;H.removeEventListener("dispose",ze),rn(H)}function rn(R){ai(R),$t.remove(R)}function ai(R){const H=$t.get(R).programs;H!==void 0&&(H.forEach(function(ft){vt.releaseProgram(ft)}),R.isShaderMaterial&&vt.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,ft,at,st,Ut){H===null&&(H=an);const Xt=st.isMesh&&st.matrixWorld.determinantAffine()<0,Lt=bl(R,H,ft,at,st);It.setMaterial(at,Xt);let Bt=ft.index,Yt=1;if(at.wireframe===!0){if(Bt=et.getWireframeAttribute(ft),Bt===void 0)return;Yt=2}const se=ft.drawRange,pe=ft.attributes.position;let Ft=se.start*Yt,xe=(se.start+se.count)*Yt;Ut!==null&&(Ft=Math.max(Ft,Ut.start*Yt),xe=Math.min(xe,(Ut.start+Ut.count)*Yt)),Bt!==null?(Ft=Math.max(Ft,0),xe=Math.min(xe,Bt.count)):pe!=null&&(Ft=Math.max(Ft,0),xe=Math.min(xe,pe.count));const sn=xe-Ft;if(sn<0||sn===1/0)return;Pt.setup(st,at,Lt,ft,Bt);let qe,Ce=gt;if(Bt!==null&&(qe=T.get(Bt),Ce=Ct,Ce.setIndex(qe)),st.isMesh)at.wireframe===!0?(It.setLineWidth(at.wireframeLinewidth*Mn()),Ce.setMode(W.LINES)):Ce.setMode(W.TRIANGLES);else if(st.isLine){let on=at.linewidth;on===void 0&&(on=1),It.setLineWidth(on*Mn()),st.isLineSegments?Ce.setMode(W.LINES):st.isLineLoop?Ce.setMode(W.LINE_LOOP):Ce.setMode(W.LINE_STRIP)}else st.isPoints?Ce.setMode(W.POINTS):st.isSprite&&Ce.setMode(W.TRIANGLES);if(st.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))Ce.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{const on=st._multiDrawStarts,Zt=st._multiDrawCounts,Rn=st._multiDrawCount,Ue=Bt?T.get(Bt).bytesPerElement:1,ua=$t.get(at).currentProgram.getUniforms();for(let le=0;le<Rn;le++)ua.setValue(W,"_gl_DrawID",le),Ce.render(on[le]/Ue,Zt[le])}else if(st.isInstancedMesh)Ce.renderInstances(Ft,sn,st.count);else if(ft.isInstancedBufferGeometry){const on=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Zt=Math.min(ft.instanceCount,on);Ce.renderInstances(Ft,sn,Zt)}else Ce.render(Ft,sn)};function Mr(R,H,ft,at){tt!==null&&R.isNodeMaterial&&tt.setObject(at,R),Te===!0&&j.setState(R,ft,!1),R.transparent===!0&&R.side===Ca&&R.forceSinglePass===!1?(R.side=ii,R.needsUpdate=!0,Ia(R,H,at),R.side=Zr,R.needsUpdate=!0,Ia(R,H,at),R.side=Ca):Ia(R,H,at)}this.compile=function(R,H,ft=null){ft===null&&(ft=R),tt!==null&&tt.renderStart(R,H,ft),I=dt.get(ft),I.init(H),C.push(I),ft.traverseVisible(function(st){st.isLight&&st.layers.test(H.layers)&&(I.pushLight(st),st.castShadow&&I.pushShadow(st))}),R!==ft&&R.traverseVisible(function(st){st.isLight&&st.layers.test(H.layers)&&(I.pushLight(st),st.castShadow&&I.pushShadow(st))}),I.setupLights(),tt!==null&&tt.updateLights(I.state.lightsArray),De=this.localClippingEnabled,Te=j.init(this.clippingPlanes,De),Te===!0&&j.setGlobalState(this.clippingPlanes,H),tt!==null&&bt.render(I.state.shadowsArray,ft,H);const at=new Set;return R.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;const Ut=st.material;if(Ut)if(Array.isArray(Ut))for(let Xt=0;Xt<Ut.length;Xt++){const Lt=Ut[Xt];Mr(Lt,ft,H,st),at.add(Lt)}else Mr(Ut,ft,H,st),at.add(Ut)}),I=C.pop(),tt!==null&&tt.renderEnd(),at},this.compileAsync=function(R,H,ft=null){const at=this.compile(R,H,ft);return new Promise(st=>{function Ut(){if(at.forEach(function(Xt){const Bt=$t.get(Xt).currentProgram;(Bt===void 0||Bt.isReady())&&at.delete(Xt)}),at.size===0){st(R);return}setTimeout(Ut,10)}Fe.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let wi=null;function $r(R){wi&&wi(R)}function Oa(){la.stop()}function fo(){la.start()}const la=new Yx;la.setAnimationLoop($r),typeof self<"u"&&la.setContext(self),this.setAnimationLoop=function(R){wi=R,Rt.setAnimationLoop(R),R===null?la.stop():la.start()},Rt.addEventListener("sessionstart",Oa),Rt.addEventListener("sessionend",fo),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;tt!==null&&tt.renderStart(R,H);const ft=Rt.enabled===!0&&Rt.isPresenting===!0,at=$!==null&&(ct===null||ft)&&$.begin(V,ct);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(H),H=Rt.getCamera()),R.isScene===!0&&R.onBeforeRender(V,R,H,ct),I=dt.get(R,C.length),I.init(H),I.state.textureUnits=ae.getTextureUnits(),C.push(I),ne.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Xe.setFromArrayCamera(H):de.setFromProjectionMatrix(ne,Vi,H.reversedDepth),De=this.localClippingEnabled,Te=j.init(this.clippingPlanes,De),z=Ot.get(R,y.length),z.init(),y.push(z),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){const Xt=V.xr.getDepthSensingMesh();Xt!==null&&ts(Xt,H,-1/0,V.sortObjects)}ts(R,H,0,V.sortObjects),z.finish(),tt!==null&&tt.updateLights(I.state.lightsArray),V.sortObjects===!0&&z.sort(Ht,Qt),pn=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,pn&&P.addToRenderList(z,R),this.info.autoReset===!0&&this.info.reset(),Te===!0&&j.beginShadows();const st=I.state.shadowsArray;if(bt.render(st,R,H),Te===!0&&j.endShadows(),(at&&$.hasRenderPass())===!1){const Xt=z.opaque,Lt=z.transmissive;if(I.setupLights(),H.isArrayCamera){const Bt=H.cameras;if(Lt.length>0)for(let Yt=0,se=Bt.length;Yt<se;Yt++){const pe=Bt[Yt];Pa(Xt,Lt,R,pe)}pn&&P.render(R);for(let Yt=0,se=Bt.length;Yt<se;Yt++){const pe=Bt[Yt];es(z,R,pe,pe.viewport)}}else Lt.length>0&&Pa(Xt,Lt,R,H),pn&&P.render(R),es(z,R,H)}ct!==null&&k===0&&(ae.updateMultisampleRenderTarget(ct),ae.updateRenderTargetMipmap(ct)),at&&$.end(V),R.isScene===!0&&R.onAfterRender(V,R,H),Pt.resetDefaultState(),rt=-1,lt=null,C.pop(),C.length>0?(I=C[C.length-1],ae.setTextureUnits(I.state.textureUnits),Te===!0&&j.setGlobalState(V.clippingPlanes,I.state.camera)):I=null,y.pop(),y.length>0?z=y[y.length-1]:z=null,tt!==null&&tt.renderEnd()};function ts(R,H,ft,at){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)ft=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)I.pushLight(R),R.castShadow&&I.pushShadow(R);else if(R.isSprite){const Xt=H.isArrayCamera?Xe:de;if(!R.frustumCulled||R.intersectsFrustum(Xt)){at&&Pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ne);const Lt=At.update(R),Bt=R.material;Bt.visible&&z.push(R,Lt,Bt,ft,Pe.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){const Xt=H.isArrayCamera?Xe:de;if(!R.frustumCulled||R.intersectsFrustum(Xt)){const Lt=At.update(R),Bt=R.material;if(at&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Pe.copy(R.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Pe.copy(Lt.boundingSphere.center)),Pe.applyMatrix4(R.matrixWorld).applyMatrix4(ne)),Array.isArray(Bt)){const Yt=Lt.groups;for(let se=0,pe=Yt.length;se<pe;se++){const Ft=Yt[se],xe=Bt[Ft.materialIndex];xe&&xe.visible&&z.push(R,Lt,xe,ft,Pe.z,Ft,H)}}else Bt.visible&&z.push(R,Lt,Bt,ft,Pe.z,null,H)}}}const Ut=R.children;for(let Xt=0,Lt=Ut.length;Xt<Lt;Xt++)ts(Ut[Xt],H,ft,at)}function es(R,H,ft,at){const{opaque:st,transmissive:Ut,transparent:Xt}=R;I.setupLightsView(ft),Te===!0&&j.setGlobalState(V.clippingPlanes,ft),at&&It.viewport(Et.copy(at)),st.length>0&&ns(st,H,ft),Ut.length>0&&ns(Ut,H,ft),Xt.length>0&&ns(Xt,H,ft),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Pa(R,H,ft,at){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[at.id]===void 0){const Ft=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[at.id]=new ra(1,1,{generateMipmaps:!0,type:Ft?oa:mi,minFilter:gr,samples:Math.max(4,Be.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}const Ut=I.state.transmissionRenderTarget[at.id],Xt=at.viewport||Et;Ut.setSize(Xt.z*V.transmissionResolutionScale,Xt.w*V.transmissionResolutionScale);const Lt=V.getRenderTarget(),Bt=V.getActiveCubeFace(),Yt=V.getActiveMipmapLevel();V.setRenderTarget(Ut),V.getClearColor(w),J=V.getClearAlpha(),J<1&&V.setClearColor(16777215,.5),V.clear(),pn&&P.render(ft);const se=V.toneMapping;V.toneMapping=Da;const pe=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),I.setupLightsView(at),Te===!0&&j.setGlobalState(V.clippingPlanes,at),ns(R,ft,at),ae.updateMultisampleRenderTarget(Ut),ae.updateRenderTargetMipmap(Ut),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let xe=0,sn=H.length;xe<sn;xe++){const qe=H[xe],{object:Ce,geometry:on,material:Zt,group:Rn}=qe;if(Zt.side===Ca&&Ce.layers.test(at.layers)){const Ue=Zt.side;Zt.side=ii,Zt.needsUpdate=!0,ho(Ce,ft,at,on,Zt,Rn),Zt.side=Ue,Zt.needsUpdate=!0,Ft=!0}}Ft===!0&&(ae.updateMultisampleRenderTarget(Ut),ae.updateRenderTargetMipmap(Ut))}V.setRenderTarget(Lt,Bt,Yt),V.setClearColor(w,J),pe!==void 0&&(at.viewport=pe),V.toneMapping=se}function ns(R,H,ft){const at=H.isScene===!0?H.overrideMaterial:null;for(let st=0,Ut=R.length;st<Ut;st++){const Xt=R[st],{object:Lt,geometry:Bt,group:Yt}=Xt;let se=Xt.material;se.allowOverride===!0&&at!==null&&(se=at),Lt.layers.test(ft.layers)&&ho(Lt,H,ft,Bt,se,Yt)}}function ho(R,H,ft,at,st,Ut){tt!==null&&st.isNodeMaterial&&tt.setObject(R,st),R.onBeforeRender(V,H,ft,at,st,Ut),R.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),st.onBeforeRender(V,H,ft,at,R,Ut),st.transparent===!0&&st.side===Ca&&st.forceSinglePass===!1?(st.side=ii,st.needsUpdate=!0,V.renderBufferDirect(ft,H,at,st,R,Ut),st.side=Zr,st.needsUpdate=!0,V.renderBufferDirect(ft,H,at,st,R,Ut),st.side=Ca):V.renderBufferDirect(ft,H,at,st,R,Ut),R.onAfterRender(V,H,ft,at,st,Ut)}function po(R){let H=0;for(const ft of R)ft.texture!==null&&H++;return H}function Ia(R,H,ft){H.isScene!==!0&&(H=an);const at=$t.get(R),st=I.state.lights,Ut=I.state.shadowsArray,Xt=st.state.version,Lt=vt.getParameters(R,st.state,Ut,H,ft,I.state.lightProbeGridArray),Bt=vt.getProgramCacheKey(Lt);let Yt=at.programs;at.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,at.fog=H.fog;const se=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;at.envMap=L.get(R.envMap||at.environment,se),at.envMapRotation=at.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Yt===void 0&&(R.addEventListener("dispose",ze),Yt=new Map,at.programs=Yt,at.programVariants=new Map);let pe=Yt.get(Bt);if(pe!==void 0){if(at.currentProgram===pe&&at.lightsStateVersion===Xt)return go(R,Lt),pe}else Lt.uniforms=vt.getUniforms(R),tt!==null&&R.isNodeMaterial&&tt.build(R,ft,Lt),R.onBeforeCompile(Lt,V),pe=vt.acquireProgram(Lt,Bt),Yt.set(Bt,pe),at.uniforms=Lt.uniforms;const Ft=at.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ft.clippingPlanes=j.uniform),go(R,Lt),at.needsLights=yn(R),at.lightsStateVersion=Xt,at.needsLights&&(Ft.ambientLightColor.value=st.state.ambient,Ft.lightProbe.value=st.state.probe,Ft.sunLights.value=st.state.sun,Ft.sunLightShadows.value=st.state.sunShadow,Ft.directionalLights.value=st.state.directional,Ft.directionalLightShadows.value=st.state.directionalShadow,Ft.spotLights.value=st.state.spot,Ft.spotLightShadows.value=st.state.spotShadow,Ft.rectAreaLights.value=st.state.rectArea,Ft.ltc_1.value=st.state.rectAreaLTC1,Ft.ltc_2.value=st.state.rectAreaLTC2,Ft.pointLights.value=st.state.point,Ft.pointLightShadows.value=st.state.pointShadow,Ft.hemisphereLights.value=st.state.hemi,Ft.sunShadowMatrix.value=st.state.sunShadowMatrix,Ft.sunShadowCascade.value=st.state.sunShadowCascade,Ft.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Ft.spotLightMatrix.value=st.state.spotLightMatrix,Ft.spotLightMap.value=st.state.spotLightMap,Ft.pointShadowMatrix.value=st.state.pointShadowMatrix),at.numLightProbeGrids=po(I.state.lightProbeGridArray),at.currentProgram=pe,at.uniformsList=null,pe}function mo(R,H,ft,at,st){const Ut=$t.get(R),Xt=Ut.currentProgram.id+","+at+","+st;let Lt=Ut.programVariants.get(Xt);return Lt===void 0?(Lt=Ia(R,H,ft),Ut.programVariants.set(Xt,Lt)):(Ut.currentProgram=Lt,Ut.uniformsList=null,Ut.outputColorSpace=at,Ut.toneMapping=st),Lt}function is(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=xc.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function go(R,H){const ft=$t.get(R);ft.outputColorSpace=H.outputColorSpace,ft.batching=H.batching,ft.batchingColor=H.batchingColor,ft.instancing=H.instancing,ft.instancingColor=H.instancingColor,ft.instancingMorph=H.instancingMorph,ft.skinning=H.skinning,ft.morphTargets=H.morphTargets,ft.morphNormals=H.morphNormals,ft.morphColors=H.morphColors,ft.morphTargetsCount=H.morphTargetsCount,ft.numClippingPlanes=H.numClippingPlanes,ft.numIntersection=H.numClipIntersection,ft.vertexAlphas=H.vertexAlphas,ft.vertexTangents=H.vertexTangents,ft.toneMapping=H.toneMapping}function bl(R,H,ft,at,st){H.isScene!==!0&&(H=an),ae.resetTextureUnits();const Ut=H.fog,Xt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?H.environment:null,Lt=ct===null?V.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:we.workingColorSpace,Bt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Yt=L.get(at.envMap||Xt,Bt),se=at.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pe=!!ft.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Ft=!!ft.morphAttributes.position,xe=!!ft.morphAttributes.normal,sn=!!ft.morphAttributes.color;let qe=Da;at.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(qe=V.toneMapping);const Ce=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,on=Ce!==void 0?Ce.length:0,Zt=$t.get(at),Rn=I.state.lights;if(Te===!0&&(De===!0||R!==lt)){const tn=R===lt&&at.id===rt;j.setState(at,R,tn)}let Ue=!1,ua=!1;at.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Rn.state.version||st.isBatchedMesh&&Zt.batching===!1||!st.isBatchedMesh&&Zt.batching===!0||st.isBatchedMesh&&Zt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Zt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Zt.instancing===!1||!st.isInstancedMesh&&Zt.instancing===!0||st.isSkinnedMesh&&Zt.skinning===!1||!st.isSkinnedMesh&&Zt.skinning===!0||st.isInstancedMesh&&Zt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Zt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Zt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Zt.instancingMorph===!1&&st.morphTexture!==null||Zt.envMap!==Yt||at.fog===!0&&Zt.fog!==Ut||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==j.numPlanes||Zt.numIntersection!==j.numIntersection)||Zt.vertexAlphas!==se||Zt.vertexTangents!==pe||Zt.morphTargets!==Ft||Zt.morphNormals!==xe||Zt.morphColors!==sn||Zt.morphTargetsCount!==on||Zt.numLightProbeGrids!==po(I.state.lightProbeGridArray)?Ue=!0:(Zt.outputColorSpace!==Lt||Zt.toneMapping!==qe)&&(ua=!0):(Ue=!0,Zt.__version=at.version);let le=Zt.currentProgram;(Ue===!0||ua===!0)&&(le=ua===!0?mo(at,H,st,Lt,qe):Ia(at,H,st),tt&&at.isNodeMaterial&&tt.onUpdateProgram(at,le,Zt));let yr=!1,ri=!1,gi=!1;const me=le.getUniforms(),He=Zt.uniforms;if(It.useProgram(le.program)&&(yr=!0,ri=!0,gi=!0),at.id!==rt&&(rt=at.id,ri=!0),yr||lt!==R){It.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),me.setValue(W,"projectionMatrix",R.projectionMatrix),me.setValue(W,"viewMatrix",R.matrixWorldInverse);const fn=me.map.cameraPosition;fn!==void 0&&fn.setValue(W,en.setFromMatrixPosition(R.matrixWorld)),Be.logarithmicDepthBuffer&&me.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&me.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),lt!==R&&(lt=R,ri=!0,gi=!0)}if(Zt.needsLights&&(Rn.state.sunShadowMap.length>0&&me.setValue(W,"sunShadowMap",Rn.state.sunShadowMap,ae),Rn.state.directionalShadowMap.length>0&&me.setValue(W,"directionalShadowMap",Rn.state.directionalShadowMap,ae),Rn.state.spotShadowMap.length>0&&me.setValue(W,"spotShadowMap",Rn.state.spotShadowMap,ae),Rn.state.pointShadowMap.length>0&&me.setValue(W,"pointShadowMap",Rn.state.pointShadowMap,ae)),st.isSkinnedMesh){me.setOptional(W,st,"bindMatrix"),me.setOptional(W,st,"bindMatrixInverse");const tn=st.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),me.setValue(W,"boneTexture",tn.boneTexture,ae))}st.isBatchedMesh&&(me.setOptional(W,st,"batchingTexture"),me.setValue(W,"batchingTexture",st._matricesTexture,ae),me.setOptional(W,st,"batchingIdTexture"),me.setValue(W,"batchingIdTexture",st._indirectTexture,ae),me.setOptional(W,st,"batchingColorTexture"),st._colorsTexture!==null&&me.setValue(W,"batchingColorTexture",st._colorsTexture,ae));const Kn=ft.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&mt.update(st,ft,le),(ri||Zt.receiveShadow!==st.receiveShadow)&&(Zt.receiveShadow=st.receiveShadow,me.setValue(W,"receiveShadow",st.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&H.environment!==null&&(He.envMapIntensity.value=H.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=xC()),ri){if(me.setValue(W,"toneMappingExposure",V.toneMappingExposure),Zt.needsLights&&Ni(He,gi),Ut&&at.fog===!0&&Nt.refreshFogUniforms(He,Ut),Nt.refreshMaterialUniforms(He,at,Tt,Mt,I.state.transmissionRenderTarget[R.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){const tn=U;let fn=0;for(const _i of I.state.lightProbeGridArray)_i.texture!==null&&(tn.textures[fn]=_i.texture,tn.min[fn]=_i.boundingBox.min,tn.max[fn]=_i.boundingBox.max,tn.resolution[fn]=_i.resolution,fn++);for(const _i in tn)tn[_i].length=fn;He.probesSH.value=tn.textures,He.probesMin.value=tn.min,He.probesMax.value=tn.max,He.probesResolution.value=tn.resolution}xc.upload(W,is(Zt),He,ae)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(xc.upload(W,is(Zt),He,ae),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&me.setValue(W,"center",st.center),me.setValue(W,"modelViewMatrix",st.modelViewMatrix),me.setValue(W,"normalMatrix",st.normalMatrix),me.setValue(W,"modelMatrix",st.matrixWorld),at.uniformsGroups!==void 0){const tn=at.uniformsGroups;for(let fn=0,_i=tn.length;fn<_i;fn++){const Al=tn[fn];Kt.update(Al,le),Kt.bind(Al,le)}}return le}function Ni(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function yn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(R,H,ft){const at=$t.get(R);at.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),$t.get(R.texture).__webglTexture=H,$t.get(R.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ft,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){const ft=$t.get(R);ft.__webglFramebuffer=H,ft.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,ft=0){ct=R,Y=H,k=ft;let at=null,st=!1,Ut=!1;if(R){const Lt=$t.get(R);if(Lt.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(W.FRAMEBUFFER,Lt.__webglFramebuffer),Et.copy(R.viewport),Vt.copy(R.scissor),ee=R.scissorTest,It.viewport(Et),It.scissor(Vt),It.setScissorTest(ee),rt=-1;return}else if(Lt.__webglFramebuffer===void 0)ae.setupRenderTarget(R);else if(Lt.__hasExternalTextures)ae.rebindTextures(R,$t.get(R.texture).__webglTexture,$t.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const se=R.depthTexture;if(Lt.__boundDepthTexture!==se){if(se!==null&&$t.has(se)&&(R.width!==se.image.width||R.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(R)}}const Bt=R.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Ut=!0);const Yt=$t.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Yt[H])?at=Yt[H][ft]:at=Yt[H],st=!0):R.samples>0&&ae.useMultisampledRTT(R)===!1?at=$t.get(R).__webglMultisampledFramebuffer:Array.isArray(Yt)?at=Yt[ft]:at=Yt,Et.copy(R.viewport),Vt.copy(R.scissor),ee=R.scissorTest}else Et.copy(yt).multiplyScalar(Tt).floor(),Vt.copy(Dt).multiplyScalar(Tt).floor(),ee=re;if(ft!==0&&(at=ht),It.bindFramebuffer(W.FRAMEBUFFER,at)&&It.drawBuffers(R,at),It.viewport(Et),It.scissor(Vt),It.setScissorTest(ee),st){const Lt=$t.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,Lt.__webglTexture,ft)}else if(Ut){const Lt=H;for(let Bt=0;Bt<R.textures.length;Bt++){const Yt=$t.get(R.textures[Bt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Bt,Yt.__webglTexture,ft,Lt)}}else if(R!==null&&ft!==0){const Lt=$t.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Lt.__webglTexture,ft)}rt=-1};function Un(R){const H=$t.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=Be.textureFormatReadable(R.format),H.__typeReadable=Be.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,ft,at,st,Ut,Xt,Lt=0){if(!(R&&R.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=$t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(Bt=Bt[Xt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt){It.bindFramebuffer(W.FRAMEBUFFER,Bt);try{const Yt=R.textures[Lt],se=Yt.format,pe=Yt.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Lt);const Ft=Un(Yt);if(Ft.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-at&&ft>=0&&ft<=R.height-st&&W.readPixels(H,ft,at,st,wt.convert(se),wt.convert(pe),Ut)}finally{const Yt=ct!==null?$t.get(ct).__webglFramebuffer:null;It.bindFramebuffer(W.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(R,H,ft,at,st,Ut,Xt,Lt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=$t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(Bt=Bt[Xt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt)if(H>=0&&H<=R.width-at&&ft>=0&&ft<=R.height-st){It.bindFramebuffer(W.FRAMEBUFFER,Bt);const Yt=R.textures[Lt],se=Yt.format,pe=Yt.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Lt);const Ft=Un(Yt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,xe),W.bufferData(W.PIXEL_PACK_BUFFER,Ut.byteLength,W.STREAM_READ),W.readPixels(H,ft,at,st,wt.convert(se),wt.convert(pe),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const sn=ct!==null?$t.get(ct).__webglFramebuffer:null;It.bindFramebuffer(W.FRAMEBUFFER,sn);const qe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await zE(W,qe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,xe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ut),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(xe),W.deleteSync(qe),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,ft=0){const at=Math.pow(2,-ft),st=Math.floor(R.image.width*at),Ut=Math.floor(R.image.height*at),Xt=H!==null?H.x:0,Lt=H!==null?H.y:0;ae.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,ft,0,0,Xt,Lt,st,Ut),It.unbindTexture()},this.copyTextureToTexture=function(R,H,ft=null,at=null,st=0,Ut=0){let Xt,Lt,Bt,Yt,se,pe,Ft,xe,sn;const qe=R.isCompressedTexture?R.mipmaps[Ut]:R.image;if(ft!==null)Xt=ft.max.x-ft.min.x,Lt=ft.max.y-ft.min.y,Bt=ft.isBox3?ft.max.z-ft.min.z:1,Yt=ft.min.x,se=ft.min.y,pe=ft.isBox3?ft.min.z:0;else{const me=Math.pow(2,-st);Xt=Math.floor(qe.width*me),Lt=Math.floor(qe.height*me),R.isDataArrayTexture?Bt=qe.depth:R.isData3DTexture?Bt=Math.floor(qe.depth*me):Bt=1,Yt=0,se=0,pe=0}at!==null?(Ft=at.x,xe=at.y,sn=at.z):(Ft=0,xe=0,sn=0);const Ce=wt.convert(H.format),on=wt.convert(H.type);let Zt;H.isData3DTexture?(ae.setTexture3D(H,0),Zt=W.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ae.setTexture2DArray(H,0),Zt=W.TEXTURE_2D_ARRAY):(ae.setTexture2D(H,0),Zt=W.TEXTURE_2D),It.activeTexture(W.TEXTURE0),It.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,H.flipY),It.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),It.pixelStorei(W.UNPACK_ALIGNMENT,H.unpackAlignment);const Rn=It.getParameter(W.UNPACK_ROW_LENGTH),Ue=It.getParameter(W.UNPACK_IMAGE_HEIGHT),ua=It.getParameter(W.UNPACK_SKIP_PIXELS),le=It.getParameter(W.UNPACK_SKIP_ROWS),yr=It.getParameter(W.UNPACK_SKIP_IMAGES);It.pixelStorei(W.UNPACK_ROW_LENGTH,qe.width),It.pixelStorei(W.UNPACK_IMAGE_HEIGHT,qe.height),It.pixelStorei(W.UNPACK_SKIP_PIXELS,Yt),It.pixelStorei(W.UNPACK_SKIP_ROWS,se),It.pixelStorei(W.UNPACK_SKIP_IMAGES,pe);const ri=R.isDataArrayTexture||R.isData3DTexture,gi=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){const me=$t.get(R),He=$t.get(H),Kn=$t.get(me.__renderTarget),tn=$t.get(He.__renderTarget);It.bindFramebuffer(W.READ_FRAMEBUFFER,Kn.__webglFramebuffer),It.bindFramebuffer(W.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let fn=0;fn<Bt;fn++)ri&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,$t.get(R).__webglTexture,st,pe+fn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,$t.get(H).__webglTexture,Ut,sn+fn)),W.blitFramebuffer(Yt,se,Yt+Xt,se+Lt,Ft,xe,Ft+Xt,xe+Lt,W.DEPTH_BUFFER_BIT,W.NEAREST);It.bindFramebuffer(W.READ_FRAMEBUFFER,null),It.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(st!==0||R.isRenderTargetTexture||$t.has(R)){const me=$t.get(R),He=$t.get(H);It.bindFramebuffer(W.READ_FRAMEBUFFER,X),It.bindFramebuffer(W.DRAW_FRAMEBUFFER,it);for(let Kn=0;Kn<Bt;Kn++)ri?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,me.__webglTexture,st,pe+Kn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,me.__webglTexture,st),gi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,He.__webglTexture,Ut,sn+Kn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,He.__webglTexture,Ut),st!==0?W.blitFramebuffer(Yt,se,Yt+Xt,se+Lt,Ft,xe,Ft+Xt,xe+Lt,W.COLOR_BUFFER_BIT,W.NEAREST):gi?W.copyTexSubImage3D(Zt,Ut,Ft,xe,sn+Kn,Yt,se,Xt,Lt):W.copyTexSubImage2D(Zt,Ut,Ft,xe,Yt,se,Xt,Lt);It.bindFramebuffer(W.READ_FRAMEBUFFER,null),It.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else gi?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Zt,Ut,Ft,xe,sn,Xt,Lt,Bt,Ce,on,qe.data):H.isCompressedArrayTexture?W.compressedTexSubImage3D(Zt,Ut,Ft,xe,sn,Xt,Lt,Bt,Ce,qe.data):W.texSubImage3D(Zt,Ut,Ft,xe,sn,Xt,Lt,Bt,Ce,on,qe):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ut,Ft,xe,Xt,Lt,Ce,on,qe.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ut,Ft,xe,qe.width,qe.height,Ce,qe.data):W.texSubImage2D(W.TEXTURE_2D,Ut,Ft,xe,Xt,Lt,Ce,on,qe);It.pixelStorei(W.UNPACK_ROW_LENGTH,Rn),It.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ue),It.pixelStorei(W.UNPACK_SKIP_PIXELS,ua),It.pixelStorei(W.UNPACK_SKIP_ROWS,le),It.pixelStorei(W.UNPACK_SKIP_IMAGES,yr),Ut===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&W.generateMipmap(Zt),It.unbindTexture()},this.initRenderTarget=function(R){$t.get(R).__webglFramebuffer===void 0&&ae.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ae.setTextureCube(R,0):R.isData3DTexture?ae.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ae.setTexture2DArray(R,0):ae.setTexture2D(R,0),It.unbindTexture()},this.resetState=function(){Y=0,k=0,ct=null,It.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=we._getDrawingBufferColorSpace(e),i.unpackColorSpace=we._getUnpackColorSpace()}}const $v=4;function Me(o,e,i,r,u,f,d,h=!1){const p=new uo(o,e,i),m=h?new Fx({color:r}):new ST({color:r,flatShading:!0}),v=new Sr(p,m);return v.position.set(u,f,d),v}function MC(o){o.background=new Re(922404),o.fog=new Cc(1448748,18,46);const e=new Wx(14541306,.85),i=new qx(16767114,1.25);i.position.set(9,16,9),o.add(e,i),o.add(Me(48,3,26,527646,0,-7.2,-6)),o.add(Me(44,2.2,18,1448748,0,-5.4,-4)),o.add(Me(38,1.4,12,1711920,0,-4.1,-2)),o.add(Me(12,.7,12,2369851,0,-3.4,-1)),o.add(Me(10,.5,10,16103168,0,-3.05,-1)),o.add(Me(6.4,.4,6.4,527646,0,-2.85,-1)),o.add(Me(5.2,.3,5.2,52198,0,-2.7,-1));const r=new Na;r.add(Me(1.7,4.4,1.7,14541306,0,.4,0)),r.add(Me(.6,4.4,1.75,15724799,-.35,.4,0)),r.add(Me(1.7,1.2,1.7,16767114,0,3,0)),r.add(Me(.9,.7,.9,16103168,0,3.9,0)),r.add(Me(1.75,.36,1.75,7952640,0,1.95,0)),r.add(Me(1,1,1.75,20829,0,1.35,0)),r.add(Me(.55,.55,1.8,6153983,0,1.35,0,!0)),r.add(Me(.45,1.7,1.5,16755378,1.05,-.7,0)),r.add(Me(.45,1.7,1.5,16755378,-1.05,-.7,0)),r.add(Me(.35,.9,1.1,11088713,1.28,-1.2,0)),r.add(Me(.35,.9,1.1,11088713,-1.28,-1.2,0)),r.add(Me(1.3,.5,1.3,3093575,0,-1.95,0));const u=new Na;u.add(Me(1,1,1,16103168,0,-2.5,0,!0)),u.add(Me(.55,1.3,.55,16767114,0,-3.2,0,!0)),u.add(Me(.35,.7,.35,6153983,0,-4.1,0,!0)),r.add(u),r.position.set(0,.6,0),o.add(r);const f=[];[-6.5,6.5].forEach((p,m)=>{o.add(Me(.8,9,.8,2369851,p,-.2,-4.5)),o.add(Me(2.6,.5,.6,3093575,p,4.2,-4.5));for(let v=0;v<3;v+=1){const _=Me(.45,.45,.45,v===m?6153983:16767114,p+(v-1)*.7,4.2,-4.2,!0);o.add(_),f.push({mesh:_,phase:v*.9+m})}});const d=new Na;[[7,1.2,0],[9.6,1.6,.9],[10.8,1.8,1.6],[9.6,1.6,.9],[7,1.2,0]].forEach(([p,m,v],_)=>{const x=_===2;d.add(Me(p,m,1,x?3093575:1711920,0,v,0,!0))}),d.add(Me(13.4,.45,1.4,52198,0,1.9,0,!0)),d.position.set(-11.5,6.4,-20),o.add(d);const h=[];for(let p=0;p<26;p+=1){const m=[16767114,6153983,14541306,16755378],v=Me(.26,.26,.26,m[p%m.length],p*7%30-15,1.5+p*11%13,-8-p%5*3.4,!0);o.add(v),h.push({mesh:v,baseScale:.7+p%3*.25,phase:p*.53})}return{update(p){r.position.y=.6+Math.sin(p*1.6)*.22,u.scale.y=.82+Math.abs(Math.sin(p*6.2))*.5,f.forEach(m=>{m.mesh.scale.setScalar(.75+Math.abs(Math.sin(p*2.2+m.phase))*.55)}),h.forEach(m=>{const v=.35+Math.abs(Math.sin(p*1.9+m.phase))*.9;m.mesh.scale.setScalar(m.baseScale*v)})}}}function yC(o){o.background=new Re(527646),o.fog=new Cc(922404,15,40);const e=new Wx(10466047,.75),i=new qx(6153983,1.05);i.position.set(-8,13,9),o.add(e,i);const r=[Me(34,9,.6,1711920,-9,6.5,-22,!0),Me(26,7,.6,2365996,8,4.2,-24,!0),Me(22,5,.6,1059379,2,8.4,-20,!0)];r.forEach(p=>o.add(p));for(let p=0;p<12;p+=1){const m=-1-p*2.4,v=Me(52,.16,.16,p%3===0?52198:20829,0,-5.2-p*.06,m,!0);o.add(v)}for(let p=-6;p<=6;p+=1)o.add(Me(.14,.14,30,20829,p*4,-5.3,-14,!0));const u=new Na;for(let p=0;p<28;p+=1){const m=p/28*Math.PI*2,v=p%4===0?16755378:p%2===0?6153983:16767114;u.add(Me(.7,.7,.7,v,Math.cos(m)*7,1.2+Math.sin(m)*7,0,!0))}u.position.set(0,.4,-14),o.add(u);const f=new Na;f.add(Me(1.1,1.1,1.1,16755378,0,0,0,!0)),f.add(Me(2.4,.5,.5,16103168,-1.9,0,0,!0)),f.add(Me(1.6,.35,.35,16767114,-3.4,0,0,!0)),f.position.set(9.5,8.2,-16),o.add(f);const d=[];for(let p=0;p<9;p+=1){const m=Me(.6+p%3*.25,.5+p%2*.3,.6,p%2===0?3093575:2369851,p*9%24-12,-2.5+p*5%9,-6-p%4*3.2);o.add(m),d.push({mesh:m,baseY:m.position.y,phase:p*.7})}const h=[];for(let p=0;p<30;p+=1){const m=p%5===0?16767114:p%3===0?16755378:6153983,v=Me(.16,.16,1.6+p%4*.5,m,p*13%30-15,-3+p*7%12,0,!0);o.add(v),h.push({mesh:v,baseX:v.position.x,baseY:v.position.y,phase:p*1.7})}return{update(p){u.scale.setScalar(.94+Math.sin(p*1.5)*.06),u.rotation.z=p*.12,f.position.x=9.5-p*1.1%26,f.position.y=8.2+Math.sin(p*1.3)*.4,r.forEach((m,v)=>{m.position.x=(v===0?-9:v===1?8:2)+Math.sin(p*.16+v)*1.6}),d.forEach(m=>{m.mesh.position.y=m.baseY+Math.sin(p*1.1+m.phase)*.3,m.mesh.rotation.z=Math.sin(p*.7+m.phase)*.18}),h.forEach(m=>{const v=(p*9+m.phase)%34;m.mesh.position.z=-30+v,m.mesh.scale.setScalar(.4+v/34),m.mesh.position.x=m.baseX+Math.sin(p*.5+m.phase)*.4,m.mesh.position.y=m.baseY+Math.cos(p*.4+m.phase)*.3})}}}function EC({stage:o="orbit",animationPaused:e=!1}){const i=Jt.useRef(null),[r,u]=Jt.useState(!1);return Jt.useEffect(()=>{const f=i.current;if(!f)return;let d;try{d=new SC({antialias:!1,powerPreference:"low-power"})}catch{u(!0);return}d.setPixelRatio(1);const h=new aT,p=new Hi(48,16/9,.5,60);p.position.set(0,1.4,11.5),p.lookAt(0,.2,-4);const m=o==="nebula"?yC(h):MC(h);function v(){const b=Math.max(80,Math.floor(window.innerWidth/$v)),N=Math.max(80,Math.floor(window.innerHeight/$v));p.aspect=window.innerWidth/Math.max(1,window.innerHeight),p.updateProjectionMatrix(),d.setSize(b,N,!1)}v(),d.domElement.className="pixel-webgl-canvas",f.innerHTML="",f.appendChild(d.domElement);const _=new AT;let x=null;function M(){const b=_.getElapsedTime();m.update(e?0:b),d.render(h,p),e||(x=window.requestAnimationFrame(M))}return M(),window.addEventListener("resize",v),()=>{window.removeEventListener("resize",v),x!==null&&window.cancelAnimationFrame(x),h.traverse(b=>{b.geometry&&b.geometry.dispose(),b.material&&(Array.isArray(b.material)?b.material.forEach(N=>N.dispose()):b.material.dispose())}),d.dispose()}},[o,e]),O.jsx("div",{ref:i,className:`pixel-world-backdrop stage-${o} ${r?"webgl-fallback":""}`,"aria-hidden":"true"})}function TC(o){return Number.isFinite(o)?o<=5?"timer-danger":o<=10?"timer-warn":"timer-safe":"timer-safe"}function tx({gameMode:o="daily",onSelectGameMode:e,dailyChallenge:i,dailyIndex:r=0,dailyResults:u=[],isDailyRunStarted:f=!1,onStartDailyRun:d,secondsLeft:h=25,timerPercent:p=100,isTimerPaused:m=!1,promptItem:v,languageMeta:_,promptIndex:x=0,totalPrompts:M=4,onNextPractice:b}){var U,z;const N=o==="daily",S=((U=i==null?void 0:i.questions)==null?void 0:U.length)||10,E=((z=i==null?void 0:i.questions)==null?void 0:z[r])||null,D=N?E:v,B=TC(h);return O.jsxs("section",{className:"card prompt-card","aria-live":"polite",children:[O.jsxs("div",{className:"mode-tabs",role:"tablist","aria-label":"Question mode",children:[O.jsxs("button",{type:"button",role:"tab","aria-selected":N,className:`mode-tab ${N?"active":""}`,onClick:()=>e&&e("daily"),children:["Daily 10-Question Run",i!=null&&i.challenge_date?` · ${i.challenge_date}`:""]}),O.jsxs("button",{type:"button",role:"tab","aria-selected":!N,className:`mode-tab ${N?"":"active"}`,onClick:()=>e&&e("practice"),children:["Practice Deck (",x+1,"/",M,")"]})]}),N&&O.jsx("div",{className:"question-stepper","aria-label":"Daily 10-question progress",children:Array.from({length:S}).map((I,y)=>{const C=u[y];let $="upcoming";return y===r&&f?$="current":C&&($=C.xpEarned>0?"scored":"missed"),O.jsx("span",{className:`q-step-pill ${$}`,title:C?`Q${y+1}: +${C.xpEarned} XP`:`Question ${y+1}`,children:y+1},`q-step-${y+1}`)})}),N&&!f?O.jsxs("div",{className:"start-gate",children:[O.jsx("span",{className:"badge tier-ultra-rare",children:"Unique 10 Questions · 25s Timer · Dictionary Only · AI Coach Agent"}),O.jsx("h2",{className:"prompt-question",style:{marginTop:"10px"},children:"Speak Rare Dictionary Words. Climb the Daily Orbit."}),O.jsx("p",{className:"prompt-hint",children:"Every player draws 10 personalized questions (adapting to your weak spots!). Speak or type real dictionary words—no abbreviations—in English, Urdu, Punjabi, Pashto, Sindhi, Saraiki, or any world language."}),Array.isArray(i==null?void 0:i.adaptive_focus_categories)&&i.adaptive_focus_categories.length>0&&O.jsxs("div",{className:"adaptive-focus-banner mono",children:["[AI COACH MEMORY] Targeting weak spots this run:"," ",i.adaptive_focus_categories.join(" · ")]}),O.jsx("button",{type:"button",className:"btn btn-primary btn-large pixel-cta",onClick:d,disabled:!i,children:i?"▼ BEGIN 10-QUESTION RUN (25s) ▼":"LOADING AGENT DECK…"})]}):D?O.jsxs(O.Fragment,{children:[O.jsxs("div",{className:"countdown-hud",children:[O.jsxs("div",{className:"countdown-top-row",children:[O.jsx("span",{className:"question-counter",children:N?`Question ${r+1} of ${S}`:`Practice ${x+1} of ${M}`}),O.jsx("span",{className:`countdown-badge mono ${B}`,children:m?`Paused · ${h}s`:`${h}s left`})]}),O.jsx("div",{className:"countdown-track","aria-label":`${h} seconds remaining`,children:O.jsx("div",{className:`countdown-fill ${B}`,style:{width:`${p}%`}})})]}),O.jsxs("div",{className:"prompt-header",children:[O.jsxs("div",{className:"badge-row",children:[O.jsxs("span",{className:"badge",children:["Answer in ",_.label]}),O.jsx("span",{className:"badge category",children:D.category})]}),!N&&O.jsx("button",{type:"button",className:"btn btn-secondary btn-compact",onClick:b,children:"Skip Practice →"})]}),O.jsx("h2",{className:"prompt-question",children:D.prompt_text||D.prompt}),O.jsx("p",{className:"prompt-hint",children:D.rarity_hint||D.rarityHint})]}):O.jsx("p",{className:"prompt-hint",children:"Loading question…"})]})}const bC=80;function ex({languageLabel:o,isSubmitting:e=!1,isRoundLocked:i=!1,resetSignal:r="",pulseConfig:u=null,onSubmitText:f,onSwitchToVoice:d}){const[h,p]=Jt.useState(""),[m,v]=Jt.useState("");Jt.useEffect(()=>{p(""),v("")},[r]);function _(N){p(N.target.value.slice(0,bC)),m&&v("")}function x(N){if(N.preventDefault(),i||e)return;const S=h.trim();if(!S){v(`Please type a word or short phrase in ${o} before submitting.`);return}f&&f(S),p("")}const M=!!(u!=null&&u.isUrgent),b=M?{"--pulse-duration":`${u.pulseDurationSec}s`,"--pulse-alpha":u.intensity}:void 0;return O.jsxs("section",{className:`card ${M?"answer-urgent-pulse":""}`,style:b,"aria-label":"Text fallback answer input",children:[O.jsxs("div",{className:"alert alert-info",style:{marginBottom:"12px"},children:[O.jsx("strong",{children:"Noisy-Room Text Mode:"})," Type your ",o," word (native script or romanized) before the 25s timer expires."]}),O.jsxs("form",{className:"text-fallback-form",onSubmit:x,noValidate:!0,children:[O.jsxs("label",{htmlFor:"text-fallback-input",style:{fontWeight:700},children:["Your answer in ",o]}),O.jsx("input",{id:"text-fallback-input",type:"text",className:"text-input",placeholder:`Type a ${o} word…`,value:h,onChange:_,disabled:i||e,autoComplete:"off"}),m&&O.jsx("div",{className:"alert alert-warning",role:"alert",children:m}),O.jsxs("div",{className:"action-row",children:[O.jsx("button",{type:"button",className:"btn btn-link",onClick:d,disabled:e,children:"← Back to microphone"}),O.jsx("button",{type:"submit",className:"btn btn-primary",disabled:i||e,children:e?"Evaluating…":"Submit Typed Answer"})]})]})]})}const AC=["audio/webm;codecs=opus","audio/webm","audio/ogg;codecs=opus","audio/mp4"],RC=15;function CC(){return typeof window>"u"?{isSecureContext:!0,reason:""}:window.isSecureContext===!1?{isSecureContext:!1,reason:"Microphone capture requires HTTPS (or http://localhost). Switch to HTTPS or use the noisy-room text fallback below."}:{isSecureContext:!0,reason:""}}function wC(){if(typeof window>"u"||typeof window.MediaRecorder>"u"||typeof window.MediaRecorder.isTypeSupported!="function")return"";for(const o of AC)if(window.MediaRecorder.isTypeSupported(o))return o;return""}function NC(o){const e=(o==null?void 0:o.name)||"";return e==="NotAllowedError"||e==="PermissionDeniedError"?{code:"permission-denied",message:"Microphone permission was denied. Enable mic access in your browser or use the text fallback below."}:e==="NotFoundError"||e==="DevicesNotFoundError"?{code:"no-microphone",message:"No microphone was detected on this device. Use the text fallback below to keep playing."}:e==="NotReadableError"||e==="TrackStartError"?{code:"recording-failed",message:"Your microphone is busy in another app. Close the other app or switch to text input."}:{code:"recording-failed",message:"Could not start audio recording. Please try again or use text input."}}function DC(o){const e=Number.isFinite(o)&&o>0?Math.floor(o):0,i=String(Math.floor(e/60)).padStart(2,"0"),r=String(e%60).padStart(2,"0");return`${i}:${r}`}function UC(){var y;const o=CC(),e=o.isSecureContext,i=e&&typeof window<"u"&&!!((y=navigator==null?void 0:navigator.mediaDevices)!=null&&y.getUserMedia)&&typeof window.MediaRecorder<"u",[r,u]=Jt.useState(!1),[f,d]=Jt.useState(0),[h,p]=Jt.useState(null),[m,v]=Jt.useState(""),[_,x]=Jt.useState(""),[M,b]=Jt.useState(null),N=Jt.useRef(null),S=Jt.useRef(null),E=Jt.useRef([]),D=Jt.useRef(null),B=Jt.useCallback(()=>{D.current&&(clearInterval(D.current),D.current=null),S.current&&(S.current.getTracks().forEach(C=>C.stop()),S.current=null)},[]),U=Jt.useCallback(()=>{v(C=>(C&&URL.revokeObjectURL(C),"")),p(null),x(""),d(0),b(null)},[]),z=Jt.useCallback(()=>{const C=N.current;C&&C.state==="recording"?C.stop():(B(),u(!1))},[B]),I=Jt.useCallback(async()=>{if(!i){b({code:"unsupported",message:"Audio recording requires a modern browser over HTTPS or localhost. Use the text fallback below."});return}U();try{const C=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});S.current=C;const $=wC(),V=$?new MediaRecorder(C,{mimeType:$}):new MediaRecorder(C);E.current=[],N.current=V,V.ondataavailable=q=>{q.data&&q.data.size>0&&E.current.push(q.data)},V.onstop=()=>{B(),u(!1);const q=V.mimeType||$||"audio/webm",tt=new Blob(E.current,{type:q});if(E.current=[],tt.size===0){b({code:"recording-failed",message:"Captured audio was empty. Hold or record for at least 1 second, or use text input."});return}const ht=URL.createObjectURL(tt);p(tt),v(ht),x(q)},V.onerror=()=>{B(),u(!1),b({code:"recording-failed",message:"An audio recording error occurred. Please retry or use text input."})},V.start(250),u(!0),d(0),D.current=setInterval(()=>{d(q=>{const tt=q+1;return tt>=RC&&z(),tt})},1e3)}catch(C){B(),u(!1),b(NC(C))}},[B,i,U,z]);return Jt.useEffect(()=>()=>{const C=N.current;C&&C.state==="recording"&&C.stop(),B()},[B]),Jt.useEffect(()=>()=>{m&&URL.revokeObjectURL(m)},[m]),{isSecureContext:e,secureContextReason:o.reason,isSupported:i,isRecording:r,durationSeconds:f,audioBlob:h,audioUrl:m,mimeType:_,error:M,startRecording:I,stopRecording:z,resetRecording:U}}function nx({languageLabel:o,isSubmitting:e=!1,isRoundLocked:i=!1,resetSignal:r="",pulseConfig:u=null,onSubmitVoice:f,onSwitchToText:d}){const{isSecureContext:h,secureContextReason:p,isSupported:m,isRecording:v,durationSeconds:_,audioBlob:x,audioUrl:M,mimeType:b,error:N,startRecording:S,stopRecording:E,resetRecording:D}=UC();Jt.useEffect(()=>{i&&v&&E()},[i,v,E]),Jt.useEffect(()=>{D()},[r,D]);function B(){v?E():!i&&!e&&S()}function U(){!x||!f||i||e||f({blob:x,mimeType:b,durationSeconds:_})}const z=!!(u!=null&&u.isUrgent),I=z?{"--pulse-duration":`${u.pulseDurationSec}s`,"--pulse-alpha":u.intensity}:void 0;return O.jsxs("section",{className:`card recorder-panel ${z?"answer-urgent-pulse":""}`,style:I,"aria-label":"Voice answer recorder",children:[O.jsxs("div",{className:`recorder-hero ${v?"is-recording":""}`,children:[O.jsx("button",{type:"button",className:`mic-button ${v?"recording":""}`,onClick:B,disabled:!m||i||e,"aria-pressed":v,children:v?"Stop":"Speak"}),O.jsxs("div",{className:"timer-readout",children:[DC(_)," / 00:15 clip"]}),O.jsx("p",{className:"prompt-hint",children:i?"Round complete — review your feedback below and click Next Question.":v?`Listening… say your ${o} word clearly, then tap Stop.`:`Tap Speak and answer in ${o} before the 25s timer runs out.`})]}),!h&&O.jsx("div",{className:"alert alert-warning",role:"alert",children:p}),h&&!m&&O.jsx("div",{className:"alert alert-warning",role:"alert",children:"Browser microphone recording is unavailable in this browser. Use the text fallback below."}),N&&O.jsx("div",{className:"alert alert-warning",role:"alert",children:N.message}),M&&!i&&O.jsxs("div",{className:"audio-preview-box",children:[O.jsxs("strong",{children:["Recorded Clip Ready (",b||"audio",")"]}),O.jsx("audio",{controls:!0,src:M}),O.jsxs("div",{className:"action-row",children:[O.jsx("button",{type:"button",className:"btn btn-secondary",onClick:D,disabled:e,children:"Re-record"}),O.jsx("button",{type:"button",className:"btn btn-primary",onClick:U,disabled:e,children:e?"Evaluating…":"Submit Voice Answer"})]})]}),O.jsxs("div",{className:"action-row",children:[O.jsx("span",{className:"prompt-hint",children:"In a noisy room or mic blocked?"}),O.jsx("button",{type:"button",className:"btn btn-link",onClick:d,disabled:e,children:"Noisy room? Type instead →"})]})]})}function LC(o,e,i,r=!0){if(!r||!e||i||!Number.isFinite(o)||o<=0||o>=10)return{isUrgent:!1,pulseDurationSec:0,intensity:0};const u=Math.max(1,Math.min(9,Math.floor(o))),f=Number((.18+u*.1).toFixed(2)),d=Number((.58-u*.036).toFixed(2));return{isUrgent:!0,pulseDurationSec:f,intensity:d}}function OC({durationSeconds:o=25,isActive:e=!1,isPaused:i=!1,resetKey:r="",onExpire:u}){const f=Number.isFinite(o)&&o>0?o:25,[d,h]=Jt.useState(f),p=Jt.useRef(u),m=Jt.useRef(!1);Jt.useEffect(()=>{p.current=u},[u]),Jt.useEffect(()=>{h(f),m.current=!1},[r,f]),Jt.useEffect(()=>{if(!e||i)return;const _=setInterval(()=>{h(x=>x<=1?(clearInterval(_),m.current||(m.current=!0,p.current&&p.current()),0):x-1)},1e3);return()=>clearInterval(_)},[e,i,r]);const v=Math.max(0,Math.min(100,d/f*100));return{secondsLeft:d,progressPercent:v,isExpired:d<=0}}const PC=25e3,ix="starorbiter_player_id",Rp="starorbiter_display_name",aS="starorbiter_pulse_enabled",rS="starorbiter_age_confirmed";function IC(){try{const o=window.localStorage.getItem(aS);return o==="false"?!1:o==="true"?!0:!(typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)}catch{return!0}}function FC(o){const e=!!o;try{window.localStorage.setItem(aS,e?"true":"false")}catch{}return e}function BC(){try{return window.localStorage.getItem(rS)==="true"}catch{return!1}}function zC(){try{window.localStorage.setItem(rS,"true")}catch{}return!0}function ax(){try{const o=window.localStorage.getItem(ix);if(o&&o.trim())return o;const e=typeof crypto<"u"&&typeof crypto.randomUUID=="function"?`player-${crypto.randomUUID().slice(0,8)}`:"default-player";return window.localStorage.setItem(ix,e),e}catch{return"default-player"}}function HC(o=""){try{const e=window.localStorage.getItem(Rp);if(e&&e.trim())return e.trim().slice(0,24);const r=`Explorer-${(o||"").slice(-4)||"01"}`;return window.localStorage.setItem(Rp,r),r}catch{return"Explorer"}}function GC(o){const e=(o||"").slice(0,24);try{window.localStorage.setItem(Rp,e)}catch{}return e}function VC(o){const e=(o||"").toLowerCase();return e.includes("ogg")?"ogg":e.includes("mp4")||e.includes("m4a")?"m4a":"webm"}async function rx({targetLanguage:o,promptId:e,promptText:i,category:r="General",inputMode:u,playerId:f="default-player",displayName:d="Explorer",isDaily:h=!1,challengeDate:p="",questionIndex:m=0,audioBlob:v=null,mimeType:_="",textAnswer:x=""}){const M=new FormData;if(M.append("target_language",o),M.append("prompt_id",e),M.append("prompt_text",i),M.append("category",r||"General"),M.append("input_mode",u),M.append("player_id",f),M.append("display_name",d||"Explorer"),M.append("is_daily",h?"true":"false"),M.append("question_index",String(m)),p&&M.append("challenge_date",p),u==="voice"){if(!v)throw new Error("No recorded audio was found to evaluate.");const S=VC(_||v.type);M.append("audio_file",v,`answer.${S}`)}else M.append("text_answer",x);const b=new AbortController,N=setTimeout(()=>b.abort(),PC);try{const S=await fetch("/api/evaluate-speech",{method:"POST",body:M,signal:b.signal}),E=await S.json().catch(()=>null);if(!S.ok){const D=(E==null?void 0:E.detail)||`Server responded with status ${S.status}.`;throw new Error(D)}return E}catch(S){throw S.name==="AbortError"?new Error("Evaluation timed out after 25 seconds. Please try again."):S instanceof TypeError?new Error("Cannot reach backend API. Make sure FastAPI is running on port 8000."):S}finally{clearTimeout(N)}}async function kC({playerId:o="default-player",displayName:e="Explorer",isDaily:i=!0,challengeDate:r="",questionIndex:u=0}){const f=await fetch("/api/daily/timeout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({player_id:o,display_name:e||"Explorer",is_daily:!!i,challenge_date:r||null,question_index:u})}),d=await f.json().catch(()=>null);if(!f.ok)throw new Error((d==null?void 0:d.detail)||"Failed to record timer expiration.");return d}async function sx(o="default-player",e="default",i="classic"){const r=new URLSearchParams;o&&r.set("player_id",o),e&&r.set("run_seed",e),i&&r.set("track",i);const u=await fetch(`/api/daily?${r.toString()}`),f=await u.json().catch(()=>null);if(!u.ok)throw new Error((f==null?void 0:f.detail)||"Failed to load today’s daily questions.");return f}async function ox(o,e=""){const i=new URLSearchParams;o&&i.set("player_id",o),e&&i.set("date",e);const r=await fetch(`/api/leaderboard?${i.toString()}`),u=await r.json().catch(()=>null);if(!r.ok)throw new Error((u==null?void 0:u.detail)||"Failed to load daily leaderboard.");return u}async function XC(o){const e=`/api/progress?player_id=${encodeURIComponent(o)}`,i=await fetch(e),r=await i.json().catch(()=>null);if(!i.ok)throw new Error((r==null?void 0:r.detail)||"Failed to load player progress.");return r}async function qC(o){const e=`/api/progress/reset?player_id=${encodeURIComponent(o)}`,i=await fetch(e,{method:"POST"}),r=await i.json().catch(()=>null);if(!i.ok)throw new Error((r==null?void 0:r.detail)||"Failed to reset player progress.");return r}const WC=25;function YC(){var Ot,dt;const[o]=Jt.useState(()=>ax()),[e,i]=Jt.useState(()=>HC(ax())),[r,u]=Jt.useState("en"),[f,d]=Jt.useState(""),[h,p]=Jt.useState("classic"),[m,v]=Jt.useState("orbit"),[_,x]=Jt.useState("daily"),[M,b]=Jt.useState(null),[N,S]=Jt.useState(0),[E,D]=Jt.useState(()=>Array(10).fill(null)),[B,U]=Jt.useState(!1),[z,I]=Jt.useState(!1),[y,C]=Jt.useState(0),[$,V]=Jt.useState(0),[q,tt]=Jt.useState("voice"),[ht,X]=Jt.useState(null),[it,Y]=Jt.useState(!1),[k,ct]=Jt.useState(!1),[rt,lt]=Jt.useState(""),[Et,Vt]=Jt.useState(null),[ee,w]=Jt.useState(()=>IC()),[J,_t]=Jt.useState({xp:0,streak:0,bestStreak:0}),Mt=_==="daily",Tt=((Ot=M==null?void 0:M.questions)==null?void 0:Ot.length)||10,Ht=(M==null?void 0:M.time_limit_seconds)||WC,Qt=((dt=M==null?void 0:M.questions)==null?void 0:dt[N])||null,yt=ol[y%ol.length],Dt=jy(r,f),re=!!Et||k,de=Mt?B&&!z&&!re&&!!Qt:!re,Xe=it||!!rt,Te=`${_}-${h}-${N}-${y}-${$}-${B}`;Jt.useEffect(()=>{let j=!1;async function bt(){const P=`run-${Date.now()}`,[mt,gt,Ct]=await Promise.allSettled([sx(o,P,h),ox(o),XC(o)]);j||(mt.status==="fulfilled"&&b(mt.value),gt.status==="fulfilled"&&X(gt.value),Ct.status==="fulfilled"&&_t({xp:Ct.value.xp,streak:Ct.value.streak,bestStreak:Ct.value.best_streak}))}return bt(),()=>{j=!0}},[o,h]);const De=Jt.useCallback(async()=>{ct(!0),lt(""),Mt&&D(j=>{const bt=[...j];return bt[N]={status:"timeout",word:"",language:Dt.code,xpEarned:0},bt});try{const j=await kC({playerId:o,displayName:e,isDaily:Mt,challengeDate:(M==null?void 0:M.challenge_date)||"",questionIndex:Mt?N:0});_t(bt=>({xp:j.xp??bt.xp,streak:j.streak??0,bestStreak:j.best_streak??bt.bestStreak}))}catch{_t(j=>({...j,streak:0}))}},[M==null?void 0:M.challenge_date,N,e,Mt,Dt.code,o]),{secondsLeft:ne,progressPercent:en}=OC({durationSeconds:Ht,isActive:de,isPaused:Xe,resetKey:Te,onExpire:De}),Pe=LC(ne,de,Xe,ee),an=Pe.isUrgent?{"--pulse-duration":`${Pe.pulseDurationSec}s`,"--pulse-alpha":Pe.intensity}:void 0;async function pn(){if(B||z)try{const j=await sx(o,`run-${Date.now()}`,h);b(j)}catch{}S(0),D(Array(Tt).fill(null)),I(!1),U(!0),Vt(null),ct(!1),lt(""),V(j=>j+1)}function Mn(j){j!==h&&(p(j),x("daily"),U(!1),I(!1),S(0),D(Array(10).fill(null)),Vt(null),ct(!1),lt(""))}function W(){Vt(null),ct(!1),lt(""),V(j=>j+1),Mt?N+1>=Tt?I(!0):S(j=>j+1):C(j=>(j+1)%ol.length)}function An(j){i(GC(j))}function Fe(){w(j=>FC(!j))}function Be(){v(j=>j==="nebula"?"orbit":"nebula")}function It(j){u(j),lt("")}function Ie(j){x(j),Vt(null),ct(!1),lt(""),V(bt=>bt+1)}async function $t(){try{const j=await qC(o);_t({xp:j.xp,streak:j.streak,bestStreak:j.best_streak}),lt("")}catch(j){lt(j.message||"Could not reset progress.")}}function ae(){return r==="custom"&&!f.trim()?(lt("Please type the language you want to answer in (top bar) before submitting."),null):Mt?!Qt||!M?(lt("Today’s 10-question set is still loading. Make sure the backend is running."),null):{promptId:Qt.prompt_id,promptText:Qt.prompt_text,category:Qt.category,targetLang:Dt.code,challengeDate:M.challenge_date,questionIndex:N}:{promptId:yt.id,promptText:yt.prompt,category:yt.category,targetLang:Dt.code,challengeDate:"",questionIndex:0}}async function L(j){if(Vt(j),_t({xp:j.total_xp??0,streak:j.streak??0,bestStreak:j.best_streak??0}),Mt){D(bt=>{const P=[...bt];return P[N]={status:j.is_valid?"valid":"invalid",word:j.normalized_word||j.transcript||"",language:j.target_language,xpEarned:j.xp_earned||0},P});try{const bt=await ox(o,(M==null?void 0:M.challenge_date)||"");X(bt)}catch{}}}async function T({blob:j,mimeType:bt}){if(!j||it||re)return;const P=ae();if(P){Y(!0),lt("");try{const mt=await rx({targetLanguage:P.targetLang,promptId:P.promptId,promptText:P.promptText,category:P.category,inputMode:"voice",playerId:o,displayName:e,isDaily:Mt,challengeDate:P.challengeDate,questionIndex:P.questionIndex,audioBlob:j,mimeType:bt});await L(mt)}catch(mt){lt(mt.message||"Voice evaluation failed.")}finally{Y(!1)}}}async function et(j){const bt=(j||"").trim();if(!bt||it||re)return;const P=ae();if(P){Y(!0),lt("");try{const mt=await rx({targetLanguage:P.targetLang,promptId:P.promptId,promptText:P.promptText,category:P.category,inputMode:"text",playerId:o,displayName:e,isDaily:Mt,challengeDate:P.challengeDate,questionIndex:P.questionIndex,textAnswer:bt});await L(mt)}catch(mt){lt(mt.message||"Text evaluation failed.")}finally{Y(!1)}}}const At=Mt?N+1>=Tt?"▼ FINISH 10-QUESTION RUN ▼":`NEXT QUESTION (${N+2}/${Tt}) →`:"NEXT PRACTICE PROMPT →",vt=!Mt||B&&!z,Nt=vt&&!re;return O.jsxs("div",{className:`theme-root stage-${m}`,children:[O.jsx(EC,{stage:m,animationPaused:!ee}),O.jsx("div",{className:"crt-scanlines","aria-hidden":"true"}),Pe.isUrgent&&O.jsx("div",{className:"screen-urgent-overlay",style:an,"aria-hidden":"true"}),O.jsx("main",{className:`app-shell ${Nt?"focus-shell":""}`,children:Nt?O.jsxs("div",{className:"focus-stage",children:[O.jsx("div",{className:"focus-top-bar",children:O.jsxs("button",{type:"button",className:"btn btn-secondary btn-compact",onClick:Be,title:"Change the background scene",children:["BG: ",m==="nebula"?"Nebula Warp":"Orbit Climb"]})}),O.jsx("div",{className:"focus-question",children:O.jsx(tx,{gameMode:_,onSelectGameMode:Ie,dailyChallenge:M,dailyIndex:N,dailyResults:E,isDailyRunStarted:B,onStartDailyRun:pn,secondsLeft:ne,timerPercent:en,isTimerPaused:Xe||re,promptItem:yt,languageMeta:Dt,promptIndex:y,totalPrompts:ol.length,onNextPractice:W})}),O.jsx("div",{className:"focus-answer",children:q==="voice"?O.jsx(nx,{languageLabel:Dt.label,isSubmitting:it,isRoundLocked:re,resetSignal:Te,pulseConfig:Pe,onSubmitVoice:T,onSwitchToText:()=>tt("text")}):O.jsx(ex,{languageLabel:Dt.label,isSubmitting:it,isRoundLocked:re,resetSignal:Te,pulseConfig:Pe,onSubmitText:et,onSwitchToVoice:()=>tt("voice")})})]}):O.jsxs(O.Fragment,{children:[O.jsxs("div",{className:"pixel-hero-banner",children:[O.jsx("span",{className:"pixel-logo-title",children:"STARORBITER"}),O.jsx("span",{className:"pixel-logo-sub",children:"VOICE AGENT · 10 PROMPTS · 25s EACH · RAREST DICTIONARY WORD WINS"})]}),O.jsx(iE,{selectedLanguage:r,customLanguage:f,onLanguageChange:It,onCustomLanguageChange:d,displayName:e,onDisplayNameChange:An,streak:J.streak,bestStreak:J.bestStreak,xp:J.xp,pulseEnabled:ee,onTogglePulse:Fe,onResetProgress:$t,pixelStage:m,onToggleBackground:Be}),O.jsxs("div",{className:"arena-grid arena-grid--stacked",children:[O.jsxs("div",{className:"stage-column",children:[Mt&&z?O.jsx(nE,{challengeDate:(M==null?void 0:M.challenge_date)||"",dailyResults:E,playerRank:ht==null?void 0:ht.player_rank,totalDailyXp:(ht==null?void 0:ht.player_daily_xp)||0,onReplayDaily:pn,onSwitchToPractice:()=>Ie("practice")}):O.jsx(tx,{gameMode:_,onSelectGameMode:Ie,dailyChallenge:M,dailyIndex:N,dailyResults:E,isDailyRunStarted:B,onStartDailyRun:pn,secondsLeft:ne,timerPercent:en,isTimerPaused:Xe||re,promptItem:yt,languageMeta:Dt,promptIndex:y,totalPrompts:ol.length,onNextPractice:W}),vt&&!re&&(q==="voice"?O.jsx(nx,{languageLabel:Dt.label,isSubmitting:it,isRoundLocked:re,resetSignal:Te,pulseConfig:Pe,onSubmitVoice:T,onSwitchToText:()=>tt("text")}):O.jsx(ex,{languageLabel:Dt.label,isSubmitting:it,isRoundLocked:re,resetSignal:Te,pulseConfig:Pe,onSubmitText:et,onSwitchToVoice:()=>tt("voice")})),O.jsx($y,{isEvaluating:it,timedOut:k,errorMessage:rt,result:Et,nextButtonLabel:At,onAdvanceQuestion:re?W:null})]}),O.jsx("div",{className:"ranking-column ranking-column--bottom",children:O.jsx(eE,{leaderboard:ht,currentPlayerId:o})})]}),O.jsxs("footer",{className:"card bottom-dock","aria-label":"Prompt tracks and pixel stage selector",children:[O.jsxs("div",{className:"track-pill-group",children:[O.jsx("span",{className:"dock-label",children:"TRACKS:"}),Zy.map(j=>O.jsxs("button",{type:"button",className:`dock-pill ${h===j.id?"active":""}`,onClick:()=>Mn(j.id),title:j.description,children:[j.label," ",O.jsx("span",{className:"dock-badge",children:j.badge})]},j.id))]}),O.jsxs("div",{className:"stage-switcher",children:[O.jsx("span",{className:"dock-label",children:"STAGE:"}),O.jsx("button",{type:"button",className:`dock-pill ${m==="orbit"?"active":""}`,onClick:()=>v("orbit"),children:"Orbit Climb"}),O.jsx("button",{type:"button",className:`dock-pill ${m==="nebula"?"active":""}`,onClick:()=>v("nebula"),children:"Nebula Warp"})]})]})]})})]})}function ZC({onConfirm:o}){const[e,i]=Jt.useState(!1);return O.jsx("div",{className:"theme-root stage-orbit",children:O.jsx("div",{className:"age-gate-screen",children:O.jsxs("section",{className:"card age-gate-card","aria-labelledby":"age-gate-title",children:[O.jsx("span",{className:"age-gate-kicker",children:"STARBOUNDERS ARCADE · AGE CHECK"}),O.jsx("h1",{className:"age-gate-title",id:"age-gate-title",children:e?"NOT AVAILABLE":"ADULTS ONLY · 18+"}),e?O.jsxs(O.Fragment,{children:[O.jsx("p",{className:"age-gate-body",children:"StarOrbiter is a professional vocabulary trainer for working adults and is not available to visitors under 18. Close this tab, or come back once you are 18 or older."}),O.jsx("div",{className:"age-gate-actions",children:O.jsx("button",{type:"button",className:"btn btn-secondary btn-full",onClick:()=>i(!1),children:"← GO BACK"})})]}):O.jsxs(O.Fragment,{children:[O.jsx("p",{className:"age-gate-body",children:"StarOrbiter is a career vocabulary trainer for working professionals — interview practice, client pitching, and freelance vocabulary. It is built on the Google Gemini API, which is licensed for professional use by adults aged 18 or over."}),O.jsxs("ul",{className:"age-gate-list",children:[O.jsx("li",{children:"When you answer by voice, your recording is sent to Google's Gemini API to be transcribed and scored."}),O.jsx("li",{children:"Your audio is not stored on our servers after the answer is scored, and it is not used to train any model we control."}),O.jsx("li",{children:"Please do not record other people without their permission, and keep names, addresses and other personal details out of your answers."})]}),O.jsx("p",{className:"age-gate-note",children:"By continuing you confirm that you are 18 years of age or older."}),O.jsxs("div",{className:"age-gate-actions",children:[O.jsx("button",{type:"button",className:"btn btn-primary btn-full",onClick:o,children:"I AM 18 OR OLDER — ENTER"}),O.jsx("button",{type:"button",className:"btn btn-secondary btn-full",onClick:()=>i(!0),children:"I AM UNDER 18"})]})]})]})})})}function jC(){const[o,e]=Jt.useState(()=>BC());function i(){zC(),e(!0)}return o?O.jsx(YC,{}):O.jsx(ZC,{onConfirm:i})}function KC(){const o=document.getElementById("root");if(!o)throw new Error("Root element #root was not found in index.html");Yy.createRoot(o).render(O.jsx(Jt.StrictMode,{children:O.jsx(jC,{})}))}KC();

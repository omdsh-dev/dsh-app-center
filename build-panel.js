(()=>{var j0=Object.create;var Np=Object.defineProperty;var W0=Object.getOwnPropertyDescriptor;var X0=Object.getOwnPropertyNames;var Q0=Object.getPrototypeOf,K0=Object.prototype.hasOwnProperty;var Ht=(e,a)=>()=>(a||e((a={exports:{}}).exports,a),a.exports);var Z0=(e,a,t,i)=>{if(a&&typeof a=="object"||typeof a=="function")for(let r of X0(a))!K0.call(e,r)&&r!==t&&Np(e,r,{get:()=>a[r],enumerable:!(i=W0(a,r))||i.enumerable});return e};var ue=(e,a,t)=>(t=e!=null?j0(Q0(e)):{},Z0(a||!e||!e.__esModule?Np(t,"default",{value:e,enumerable:!0}):t,e));var Xp=Ht(ge=>{"use strict";var Vu=Symbol.for("react.transitional.element"),Y0=Symbol.for("react.portal"),$0=Symbol.for("react.fragment"),J0=Symbol.for("react.strict_mode"),e1=Symbol.for("react.profiler"),a1=Symbol.for("react.consumer"),t1=Symbol.for("react.context"),i1=Symbol.for("react.forward_ref"),r1=Symbol.for("react.suspense"),n1=Symbol.for("react.memo"),Hp=Symbol.for("react.lazy"),o1=Symbol.for("react.activity"),l1=Symbol.for("react.view_transition"),Pp=Symbol.iterator;function s1(e){return e===null||typeof e!="object"?null:(e=Pp&&e[Pp]||e["@@iterator"],typeof e=="function"?e:null)}var Up={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},qp=Object.assign,_p={};function Gr(e,a,t){this.props=e,this.context=a,this.refs=_p,this.updater=t||Up}Gr.prototype.isReactComponent={};Gr.prototype.setState=function(e,a){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,a,"setState")};Gr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Vp(){}Vp.prototype=Gr.prototype;function Gu(e,a,t){this.props=e,this.context=a,this.refs=_p,this.updater=t||Up}var ju=Gu.prototype=new Vp;ju.constructor=Gu;qp(ju,Gr.prototype);ju.isPureReactComponent=!0;var zp=Array.isArray;function _u(){}var $e={H:null,A:null,T:null,S:null},Gp=Object.prototype.hasOwnProperty;function Wu(e,a,t){var i=t.ref;return{$$typeof:Vu,type:e,key:a,ref:i!==void 0?i:null,props:t}}function u1(e,a){return Wu(e.type,a,e.props)}function Xu(e){return typeof e=="object"&&e!==null&&e.$$typeof===Vu}function d1(e){var a={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return a[t]})}var Fp=/\/+/g;function qu(e,a){return typeof e=="object"&&e!==null&&e.key!=null?d1(""+e.key):a.toString(36)}function c1(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(_u,_u):(e.status="pending",e.then(function(a){e.status==="pending"&&(e.status="fulfilled",e.value=a)},function(a){e.status==="pending"&&(e.status="rejected",e.reason=a)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Vr(e,a,t,i,r){var n=typeof e;(n==="undefined"||n==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(n){case"bigint":case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Vu:case Y0:o=!0;break;case Hp:return o=e._init,Vr(o(e._payload),a,t,i,r)}}if(o)return r=r(e),o=i===""?"."+qu(e,0):i,zp(r)?(t="",o!=null&&(t=o.replace(Fp,"$&/")+"/"),Vr(r,a,t,"",function(c){return c})):r!=null&&(Xu(r)&&(r=u1(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(Fp,"$&/")+"/")+o)),a.push(r)),1;o=0;var l=i===""?".":i+":";if(zp(e))for(var s=0;s<e.length;s++)i=e[s],n=l+qu(i,s),o+=Vr(i,a,t,n,r);else if(s=s1(e),typeof s=="function")for(e=s.call(e),s=0;!(i=e.next()).done;)i=i.value,n=l+qu(i,s++),o+=Vr(i,a,t,n,r);else if(n==="object"){if(typeof e.then=="function")return Vr(c1(e),a,t,i,r);throw a=String(e),Error("Objects are not valid as a React child (found: "+(a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)+"). If you meant to render a collection of children, use an array instead.")}return o}function Ll(e,a,t){if(e==null)return e;var i=[],r=0;return Vr(e,i,"","",function(n){return a.call(t,n,r++)}),i}function f1(e){if(e._status===-1){var a=e._result,t=a();t.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,t.status===void 0&&(t.status="fulfilled",t.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,t.status===void 0&&(t.status="rejected",t.reason=i))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Op=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function jp(e){var a=$e.T,t={};t.types=a!==null?a.types:null,$e.T=t;try{var i=e(),r=$e.S;r!==null&&r(t,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(_u,Op)}catch(n){Op(n)}finally{a!==null&&t.types!==null&&(a.types=t.types),$e.T=a}}function Wp(e){var a=$e.T;if(a!==null){var t=a.types;t===null?a.types=[e]:t.indexOf(e)===-1&&t.push(e)}else jp(Wp.bind(null,e))}var p1={map:Ll,forEach:function(e,a,t){Ll(e,function(){a.apply(this,arguments)},t)},count:function(e){var a=0;return Ll(e,function(){a++}),a},toArray:function(e){return Ll(e,function(a){return a})||[]},only:function(e){if(!Xu(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ge.Activity=o1;ge.Children=p1;ge.Component=Gr;ge.Fragment=$0;ge.Profiler=e1;ge.PureComponent=Gu;ge.StrictMode=J0;ge.Suspense=r1;ge.ViewTransition=l1;ge.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=$e;ge.__COMPILER_RUNTIME={__proto__:null,c:function(e){return $e.H.useMemoCache(e)}};ge.addTransitionType=Wp;ge.cache=function(e){return function(){return e.apply(null,arguments)}};ge.cacheSignal=function(){return null};ge.cloneElement=function(e,a,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=qp({},e.props),r=e.key;if(a!=null)for(n in a.key!==void 0&&(r=""+a.key),a)!Gp.call(a,n)||n==="key"||n==="__self"||n==="__source"||n==="ref"&&a.ref===void 0||(i[n]=a[n]);var n=arguments.length-2;if(n===1)i.children=t;else if(1<n){for(var o=Array(n),l=0;l<n;l++)o[l]=arguments[l+2];i.children=o}return Wu(e.type,r,i)};ge.createContext=function(e){return e={$$typeof:t1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:a1,_context:e},e};ge.createElement=function(e,a,t){var i,r={},n=null;if(a!=null)for(i in a.key!==void 0&&(n=""+a.key),a)Gp.call(a,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(r[i]=a[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),s=0;s<o;s++)l[s]=arguments[s+2];r.children=l}if(e&&e.defaultProps)for(i in o=e.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return Wu(e,n,r)};ge.createRef=function(){return{current:null}};ge.forwardRef=function(e){return{$$typeof:i1,render:e}};ge.isValidElement=Xu;ge.lazy=function(e){return{$$typeof:Hp,_payload:{_status:-1,_result:e},_init:f1}};ge.memo=function(e,a){return{$$typeof:n1,type:e,compare:a===void 0?null:a}};ge.startTransition=jp;ge.unstable_useCacheRefresh=function(){return $e.H.useCacheRefresh()};ge.use=function(e){return $e.H.use(e)};ge.useActionState=function(e,a,t){return $e.H.useActionState(e,a,t)};ge.useCallback=function(e,a){return $e.H.useCallback(e,a)};ge.useContext=function(e){return $e.H.useContext(e)};ge.useDebugValue=function(){};ge.useDeferredValue=function(e,a){return $e.H.useDeferredValue(e,a)};ge.useEffect=function(e,a){return $e.H.useEffect(e,a)};ge.useEffectEvent=function(e){return $e.H.useEffectEvent(e)};ge.useId=function(){return $e.H.useId()};ge.useImperativeHandle=function(e,a,t){return $e.H.useImperativeHandle(e,a,t)};ge.useInsertionEffect=function(e,a){return $e.H.useInsertionEffect(e,a)};ge.useLayoutEffect=function(e,a){return $e.H.useLayoutEffect(e,a)};ge.useMemo=function(e,a){return $e.H.useMemo(e,a)};ge.useOptimistic=function(e,a){return $e.H.useOptimistic(e,a)};ge.useReducer=function(e,a,t){return $e.H.useReducer(e,a,t)};ge.useRef=function(e){return $e.H.useRef(e)};ge.useState=function(e){return $e.H.useState(e)};ge.useSyncExternalStore=function(e,a,t){return $e.H.useSyncExternalStore(e,a,t)};ge.useTransition=function(){return $e.H.useTransition()};ge.version="19.3.1"});var ia=Ht((EC,Qp)=>{"use strict";Qp.exports=Xp()});var rh=Ht(ra=>{"use strict";function Yu(e,a){var t=e.length;e.push(a);e:for(;0<t;){var i=t-1>>>1,r=e[i];if(0<Sl(r,a))e[i]=a,e[t]=r,t=i;else break e}}function Ut(e){return e.length===0?null:e[0]}function kl(e){if(e.length===0)return null;var a=e[0],t=e.pop();if(t!==a){e[0]=t;e:for(var i=0,r=e.length,n=r>>>1;i<n;){var o=2*(i+1)-1,l=e[o],s=o+1,c=e[s];if(0>Sl(l,t))s<r&&0>Sl(c,l)?(e[i]=c,e[s]=t,i=s):(e[i]=l,e[o]=t,i=o);else if(s<r&&0>Sl(c,t))e[i]=c,e[s]=t,i=s;else break e}}return a}function Sl(e,a){var t=e.sortIndex-a.sortIndex;return t!==0?t:e.id-a.id}ra.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Kp=performance,ra.unstable_now=function(){return Kp.now()}):(Qu=Date,Zp=Qu.now(),ra.unstable_now=function(){return Qu.now()-Zp});var Kp,Qu,Zp,oi=[],Ci=[],h1=1,gt=null,Ra=3,$u=!1,Yn=!1,$n=!1,Ju=!1,Jp=typeof setTimeout=="function"?setTimeout:null,eh=typeof clearTimeout=="function"?clearTimeout:null,Yp=typeof setImmediate<"u"?setImmediate:null;function Cl(e){for(var a=Ut(Ci);a!==null;){if(a.callback===null)kl(Ci);else if(a.startTime<=e)kl(Ci),a.sortIndex=a.expirationTime,Yu(oi,a);else break;a=Ut(Ci)}}function ed(e){if($n=!1,Cl(e),!Yn)if(Ut(oi)!==null)Yn=!0,Wr||(Wr=!0,jr());else{var a=Ut(Ci);a!==null&&ad(ed,a.startTime-e)}}var Wr=!1,Jn=-1,ah=5,th=-1;function ih(){return Ju?!0:!(ra.unstable_now()-th<ah)}function Ku(){if(Ju=!1,Wr){var e=ra.unstable_now();th=e;var a=!0;try{e:{Yn=!1,$n&&($n=!1,eh(Jn),Jn=-1),$u=!0;var t=Ra;try{a:{for(Cl(e),gt=Ut(oi);gt!==null&&!(gt.expirationTime>e&&ih());){var i=gt.callback;if(typeof i=="function"){gt.callback=null,Ra=gt.priorityLevel;var r=i(gt.expirationTime<=e);if(e=ra.unstable_now(),typeof r=="function"){gt.callback=r,Cl(e),a=!0;break a}gt===Ut(oi)&&kl(oi),Cl(e)}else kl(oi);gt=Ut(oi)}if(gt!==null)a=!0;else{var n=Ut(Ci);n!==null&&ad(ed,n.startTime-e),a=!1}}break e}finally{gt=null,Ra=t,$u=!1}a=void 0}}finally{a?jr():Wr=!1}}}var jr;typeof Yp=="function"?jr=function(){Yp(Ku)}:typeof MessageChannel<"u"?(Zu=new MessageChannel,$p=Zu.port2,Zu.port1.onmessage=Ku,jr=function(){$p.postMessage(null)}):jr=function(){Jp(Ku,0)};var Zu,$p;function ad(e,a){Jn=Jp(function(){e(ra.unstable_now())},a)}ra.unstable_IdlePriority=5;ra.unstable_ImmediatePriority=1;ra.unstable_LowPriority=4;ra.unstable_NormalPriority=3;ra.unstable_Profiling=null;ra.unstable_UserBlockingPriority=2;ra.unstable_cancelCallback=function(e){e.callback=null};ra.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ah=0<e?Math.floor(1e3/e):5};ra.unstable_getCurrentPriorityLevel=function(){return Ra};ra.unstable_next=function(e){switch(Ra){case 1:case 2:case 3:var a=3;break;default:a=Ra}var t=Ra;Ra=a;try{return e()}finally{Ra=t}};ra.unstable_requestPaint=function(){Ju=!0};ra.unstable_runWithPriority=function(e,a){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var t=Ra;Ra=e;try{return a()}finally{Ra=t}};ra.unstable_scheduleCallback=function(e,a,t){var i=ra.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?i+t:i):t=i,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=t+r,e={id:h1++,callback:a,priorityLevel:e,startTime:t,expirationTime:r,sortIndex:-1},t>i?(e.sortIndex=t,Yu(Ci,e),Ut(oi)===null&&e===Ut(Ci)&&($n?(eh(Jn),Jn=-1):$n=!0,ad(ed,t-i))):(e.sortIndex=r,Yu(oi,e),Yn||$u||(Yn=!0,Wr||(Wr=!0,jr()))),e};ra.unstable_shouldYield=ih;ra.unstable_wrapCallback=function(e){var a=Ra;return function(){var t=Ra;Ra=a;try{return e.apply(this,arguments)}finally{Ra=t}}}});var oh=Ht((RC,nh)=>{"use strict";nh.exports=rh()});var uh=Ht(Na=>{"use strict";var m1=ia();function sh(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ki(){}var Oa={d:{f:ki,r:function(){throw Error(sh(522))},D:ki,C:ki,L:ki,m:ki,X:ki,S:ki,M:ki},p:0,findDOMNode:null},g1=Symbol.for("react.portal"),x1=Symbol.for("react.recoverable"),lh=Symbol.for("react.optimistic_key");function v1(e,a,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:g1,key:i==null?null:i===lh?lh:""+i,children:e,containerInfo:a,implementation:t}}var eo=m1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Il(e,a){if(e==="font")return"";if(typeof a=="string")return a==="use-credentials"?a:""}Na.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Oa;Na.browser=function(e){return{$$typeof:x1,_reason:e}};Na.createPortal=function(e,a){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)throw Error(sh(299));return v1(e,a,null,t)};Na.flushSync=function(e){var a=eo.T,t=Oa.p;try{if(eo.T=null,Oa.p=2,e)return e()}finally{eo.T=a,Oa.p=t,Oa.d.f()}};Na.preconnect=function(e,a){typeof e=="string"&&(a?(a=a.crossOrigin,a=typeof a=="string"?a==="use-credentials"?a:"":void 0):a=null,Oa.d.C(e,a))};Na.prefetchDNS=function(e){typeof e=="string"&&Oa.d.D(e)};Na.preinit=function(e,a){if(typeof e=="string"&&a&&typeof a.as=="string"){var t=a.as,i=Il(t,a.crossOrigin),r=typeof a.integrity=="string"?a.integrity:void 0,n=typeof a.fetchPriority=="string"?a.fetchPriority:void 0;t==="style"?Oa.d.S(e,typeof a.precedence=="string"?a.precedence:void 0,{crossOrigin:i,integrity:r,fetchPriority:n}):t==="script"&&Oa.d.X(e,{crossOrigin:i,integrity:r,fetchPriority:n,nonce:typeof a.nonce=="string"?a.nonce:void 0})}};Na.preinitModule=function(e,a){if(typeof e=="string")if(typeof a=="object"&&a!==null){if(a.as==null||a.as==="script"){var t=Il(a.as,a.crossOrigin);Oa.d.M(e,{crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}}else a==null&&Oa.d.M(e)};Na.preload=function(e,a){if(typeof e=="string"&&typeof a=="object"&&a!==null&&typeof a.as=="string"){var t=a.as,i=Il(t,a.crossOrigin);Oa.d.L(e,t,{crossOrigin:i,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,type:typeof a.type=="string"?a.type:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0,referrerPolicy:typeof a.referrerPolicy=="string"?a.referrerPolicy:void 0,imageSrcSet:typeof a.imageSrcSet=="string"?a.imageSrcSet:void 0,imageSizes:typeof a.imageSizes=="string"?a.imageSizes:void 0,media:typeof a.media=="string"?a.media:void 0})}};Na.preloadModule=function(e,a){if(typeof e=="string")if(a){var t=Il(a.as,a.crossOrigin);Oa.d.m(e,{as:typeof a.as=="string"&&a.as!=="script"?a.as:void 0,crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}else Oa.d.m(e)};Na.requestFormReset=function(e){Oa.d.r(e)};Na.unstable_batchedUpdates=function(e,a){return e(a)};Na.useFormState=function(e,a,t){return eo.H.useFormState(e,a,t)};Na.useFormStatus=function(){return eo.H.useHostTransitionStatus()};Na.version="19.3.1"});var Xr=Ht((PC,ch)=>{"use strict";function dh(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(dh)}catch(e){console.error(e)}}dh(),ch.exports=uh()});var Yv=Ht(lu=>{"use strict";var ba=oh(),Zm=ia(),b1=Xr();function R(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ym(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function _o(e){for(var a=e,t=a;t&&!t.alternate;)a=t,(a.flags&4098)!==0&&(e=a.return),t=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function $m(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function Jm(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function fh(e){if(_o(e)!==e)throw Error(R(188))}function y1(e){var a=e.alternate;if(!a){if(a=_o(e),a===null)throw Error(R(188));return a!==e?null:e}for(var t=e,i=a;;){var r=t.return;if(r===null)break;var n=r.alternate;if(n===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===n.child){for(n=r.child;n;){if(n===t)return fh(r),e;if(n===i)return fh(r),a;n=n.sibling}throw Error(R(188))}if(t.return!==i.return)t=r,i=n;else{for(var o=!1,l=r.child;l;){if(l===t){o=!0,t=r,i=n;break}if(l===i){o=!0,i=r,t=n;break}l=l.sibling}if(!o){for(l=n.child;l;){if(l===t){o=!0,t=n,i=r;break}if(l===i){o=!0,i=n,t=r;break}l=l.sibling}if(!o)throw Error(R(189))}}if(t.alternate!==i)throw Error(R(190))}if(t.tag!==3)throw Error(R(188));return t.stateNode.current===t?e:a}function eg(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=eg(e),a!==null)return a;e=e.sibling}return null}function Ka(e,a,t,i,r,n){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,i,r,n)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&Ka(e.child,a,t,i,r,n))return!0;e=e.sibling}return!1}function Cr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function ph(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function ag(e){var a=[null,null],t=Cr(e);return t===null||tg(a,e,t.child,{foundSelf:!1}),a}function tg(e,a,t,i){for(;t!==null;){if(t===a)i.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(i.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&tg(e,a,t.child,i))return!0;t=t.sibling}return!1}function va(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(R(559))}}var en=null,Rd=null;function w1(e,a,t){return e===t?!0:e===a?(en=e,!0):!1}function L1(e,a,t){return e===t?(Rd=e,!1):e===a?(Rd!==null&&(en=e),!0):!1}function hh(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Nd(e,a,t){for(var i=0,r=e;r;r=t(r))i++;r=0;for(var n=a;n;n=t(n))r++;for(;0<i-r;)e=t(e),i--;for(;0<r-i;)a=t(a),r--;for(;i--;){if(e===a||a!==null&&e===a.alternate)return e;e=t(e),a=t(a)}return null}var Qe=Object.assign,S1=Symbol.for("react.element"),Al=Symbol.for("react.transitional.element"),lo=Symbol.for("react.portal"),an=Symbol.for("react.fragment"),ig=Symbol.for("react.strict_mode"),Pd=Symbol.for("react.profiler"),rg=Symbol.for("react.consumer"),Wt=Symbol.for("react.context"),Gc=Symbol.for("react.forward_ref"),zd=Symbol.for("react.suspense"),Fd=Symbol.for("react.suspense_list"),jc=Symbol.for("react.memo"),Di=Symbol.for("react.lazy");Symbol.for("react.scope");var Od=Symbol.for("react.activity"),C1=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var k1=Symbol.for("react.memo_cache_sentinel"),Hd=Symbol.for("react.view_transition"),I1=Symbol.for("react.recoverable"),mh=Symbol.iterator;function ao(e){return e===null||typeof e!="object"?null:(e=mh&&e[mh]||e["@@iterator"],typeof e=="function"?e:null)}var A1=Symbol.for("react.client.reference");function Ud(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===A1?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case an:return"Fragment";case Pd:return"Profiler";case ig:return"StrictMode";case zd:return"Suspense";case Fd:return"SuspenseList";case Od:return"Activity";case Hd:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case lo:return"Portal";case Wt:return e.displayName||"Context";case rg:return(e._context.displayName||"Context")+".Consumer";case Gc:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case jc:return a=e.displayName||null,a!==null?a:Ud(e.type)||"Memo";case Di:a=e._payload,e=e._init;try{return Ud(e(a))}catch{}}return null}var so=Array.isArray,me=Zm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Be=b1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,cr={pending:!1,data:null,method:null,action:null},qd=[],tn=-1;function Jt(e){return{current:e}}function Da(e){0>tn||(e.current=qd[tn],qd[tn]=null,tn--)}function aa(e,a){tn++,qd[tn]=e.current,e.current=a}var Zt=Jt(null),Io=Jt(null),Oi=Jt(null),ps=Jt(null);function hs(e,a){switch(aa(Oi,a),aa(Io,e),aa(Zt,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?Dm(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=Dm(a),e=Iv(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Da(Zt),aa(Zt,e)}function Sn(){Da(Zt),Da(Io),Da(Oi)}function _d(e){var a=e.memoizedState;a!==null&&(Rn._currentValue=a.memoizedState,aa(ps,e)),a=Zt.current;var t=Iv(a,e.type);a!==t&&(aa(Io,e),aa(Zt,t))}function ms(e){Io.current===e&&(Da(Zt),Da(Io)),ps.current===e&&(Da(ps),Rn._currentValue=cr)}var td,gh;function Ai(e){if(td===void 0)try{throw Error()}catch(t){var a=t.stack.trim().match(/\n( *(at )?)/);td=a&&a[1]||"",gh=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+td+e+gh}var id=!1;function rd(e,a){if(!e||id)return"";id=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(a){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(b){var f=b}Reflect.construct(e,[],d)}else{try{d.call()}catch(b){f=b}d=!1;try{var p=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),d=!0,new e}finally{d&&(p!==void 0?Object.defineProperty(e.prototype,"props",p):delete e.prototype.props)}}}else{try{throw Error()}catch(b){f=b}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(b){if(b&&f&&typeof b.stack=="string")return[b.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var n=i.DetermineComponentFrameRoot(),o=n[0],l=n[1];if(o&&l){var s=o.split(`
`),c=l.split(`
`);for(r=i=0;i<s.length&&!s[i].includes("DetermineComponentFrameRoot");)i++;for(;r<c.length&&!c[r].includes("DetermineComponentFrameRoot");)r++;if(i===s.length||r===c.length)for(i=s.length-1,r=c.length-1;1<=i&&0<=r&&s[i]!==c[r];)r--;for(;1<=i&&0<=r;i--,r--)if(s[i]!==c[r]){if(i!==1||r!==1)do if(i--,r--,0>r||s[i]!==c[r]){var u=`
`+s[i].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=i&&0<=r);break}}}finally{id=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?Ai(t):""}function M1(e,a){switch(e.tag){case 26:case 27:case 5:return Ai(e.type);case 16:return Ai("Lazy");case 13:return e.child!==a&&a!==null?Ai("Suspense Fallback"):Ai("Suspense");case 19:return Ai("SuspenseList");case 0:case 15:return rd(e.type,!1);case 11:return rd(e.type.render,!1);case 1:return rd(e.type,!0);case 31:return Ai("Activity");case 30:return Ai("ViewTransition");default:return""}}function xh(e){try{var a="",t=null;do a+=M1(e,t),t=e,e=e.return;while(e);return a}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Vd=Object.prototype.hasOwnProperty,Wc=ba.unstable_scheduleCallback,nd=ba.unstable_cancelCallback,D1=ba.unstable_shouldYield,T1=ba.unstable_requestPaint,lt=ba.unstable_now,E1=ba.unstable_getCurrentPriorityLevel,ng=ba.unstable_ImmediatePriority,og=ba.unstable_UserBlockingPriority,gs=ba.unstable_NormalPriority,B1=ba.unstable_LowPriority,lg=ba.unstable_IdlePriority,R1=ba.log,N1=ba.unstable_setDisableYieldValue,Vo=null,st=null;function Bi(e){if(typeof R1=="function"&&N1(e),st&&typeof st.setStrictMode=="function")try{st.setStrictMode(Vo,e)}catch{}}var ut=Math.clz32?Math.clz32:F1,P1=Math.log,z1=Math.LN2;function F1(e){return e>>>=0,e===0?32:31-(P1(e)/z1|0)|0}var Ml=256,Dl=262144,Tl=4194304;function or(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function _s(e,a,t){var i=e.pendingLanes;if(i===0)return 0;var r=0,n=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var l=i&134217727;return l!==0?(i=l&~n,i!==0?r=or(i):(o&=l,o!==0?r=or(o):t||(t=l&~e,t!==0&&(r=or(t))))):(l=i&~n,l!==0?r=or(l):o!==0?r=or(o):t||(t=i&~e,t!==0&&(r=or(t)))),r===0?0:a!==0&&a!==r&&(a&n)===0&&(n=r&-r,t=a&-a,n>=t||n===32&&(t&4194048)!==0)?a:r}function Go(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function sg(e,a){(a&8)!==0&&(a|=a&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=a;0<t;){var i=31-ut(t),r=1<<i;a|=e[i],t&=~r}return a}function O1(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ug(){var e=Tl;return Tl<<=1,(Tl&62914560)===0&&(Tl=4194304),e}function od(e){for(var a=[],t=0;31>t;t++)a.push(e);return a}function jo(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function H1(e,a,t,i,r,n){var o=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,c=e.hiddenUpdates;for(t=o&~t;0<t;){var u=31-ut(t),d=1<<u;l[u]=0,s[u]=-1;var f=c[u];if(f!==null)for(c[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}t&=~d}i!==0&&dg(e,i,0),n!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=n&~(o&~a))}function dg(e,a,t){e.pendingLanes|=a,e.suspendedLanes&=~a;var i=31-ut(a);e.entangledLanes|=a,e.entanglements[i]=e.entanglements[i]|1073741824|t&261930}function cg(e,a){var t=e.entangledLanes|=a;for(e=e.entanglements;t;){var i=31-ut(t),r=1<<i;r&a|e[i]&a&&(e[i]|=a),t&=~r}}function fg(e,a){var t=a&-a;return t=(t&42)!==0?1:Xc(t),(t&(e.suspendedLanes|a))!==0?0:t}function Xc(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Qc(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function pg(){var e=Be.p;return e!==0?e:(e=window.event,e===void 0?32:Qv(e.type))}function vh(e,a){var t=Be.p;try{return Be.p=e,a()}finally{Be.p=t}}var bi=Math.random().toString(36).slice(2),Aa="__reactFiber$"+bi,Za="__reactProps$"+bi,zn="__reactContainer$"+bi,bh="__reactEvents$"+bi,U1="__reactListeners$"+bi,q1="__reactHandles$"+bi,yh="__reactResources$"+bi,Wo="__reactMarker$"+bi,xs="__reactLoad$"+bi;function Vs(e){delete e[Aa],delete e[Za],delete e[U1],delete e[q1]}function ur(e){var a;if(a=e[Aa])return a;for(var t=e.parentNode;t;){if(a=t[zn]||t[Aa]){if(t=a.alternate,a.child!==null||t!==null&&t.child!==null)for(e=Fm(e);e!==null;){if(t=e[Aa])return t;e=Fm(e)}return a}e=t,t=e.parentNode}return null}function Fn(e){if(e=e[Aa]||e[zn]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function uo(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(R(33))}function pn(e){var a=e[yh];return a||(a=e[yh]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function Sa(e){e[Wo]=!0}function hg(e){e[xs]=void 0}var mg=new Set,gg={};function kr(e,a){Cn(e,a),Cn(e+"Capture",a)}function Cn(e,a){for(gg[e]=a,e=0;e<a.length;e++)mg.add(a[e])}var _1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),wh={},Lh={};function V1(e){return Vd.call(Lh,e)?!0:Vd.call(wh,e)?!1:_1.test(e)?Lh[e]=!0:(wh[e]=!0,!1)}var Ae=!1;function Sh(){var e=Ae;return Ae=!1,e}function Ql(e,a,t){if(V1(a))if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var i=a.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,t)}}function El(e,a,t){if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,t)}}function li(e,a,t,i){if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(a,t,i)}}function it(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function xg(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function G1(e,a,t){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var r=i.get,n=i.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return r.call(this)},set:function(o){t=""+o,n.call(this,o)}}),Object.defineProperty(e,a,{enumerable:i.enumerable}),{getValue:function(){return t},setValue:function(o){t=""+o},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function Gd(e){if(!e._valueTracker){var a=xg(e)?"checked":"value";e._valueTracker=G1(e,a,""+e[a])}}function vg(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var t=a.getValue(),i="";return e&&(i=xg(e)?e.checked?"true":"false":e.value),e=i,e!==t?(a.setValue(e),!0):!1}var j1=/[\n"\\]/g;function wt(e){return e.replace(j1,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function jd(e,a,t,i,r,n,o,l){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),a!=null?o==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+it(a)):e.value!==""+it(a)&&(e.value=""+it(a)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),a!=null?o==="number"&&e.value==a?ld(e,it(e.value)):ld(e,it(a)):t!=null?ld(e,it(t)):i!=null&&e.removeAttribute("value"),r==null&&n!=null&&(e.defaultChecked=!!n),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+it(l):e.removeAttribute("name")}function bg(e,a,t,i,r,n,o,l){if(n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(e.type=n),a!=null||t!=null){if(!(n!=="submit"&&n!=="reset"||a!=null)){Gd(e);return}t=t!=null?""+it(t):"",a=a!=null?""+it(a):t,l||a===e.value||(e.value=a),e.defaultValue=a}i=i??r,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=l?e.checked:!!i,e.defaultChecked=!!i,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),Gd(e)}function ld(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function hn(e,a,t,i){if(e=e.options,a){a={};for(var r=0;r<t.length;r++)a["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=a.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&i&&(e[t].defaultSelected=!0)}else{for(t=""+it(t),a=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,i&&(e[r].defaultSelected=!0);return}a!==null||e[r].disabled||(a=e[r])}a!==null&&(a.selected=!0)}}function yg(e,a,t){if(a!=null&&(a=""+it(a),a!==e.value&&(e.value=a),t==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=t!=null?""+it(t):""}function wg(e,a,t,i){if(a==null){if(i!=null){if(t!=null)throw Error(R(92));if(so(i)){if(1<i.length)throw Error(R(93));i=i[0]}t=i}t==null&&(t=""),a=t}t=it(a),e.defaultValue=t,i=e.textContent,i===t&&i!==""&&i!==null&&(e.value=i),Gd(e)}function kn(e,a){if(a){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=a;return}}e.textContent=a}var W1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ch(e,a,t){var i=a.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?i?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":i?e.setProperty(a,t):typeof t!="number"||t===0||W1.has(a)?a==="float"?e.cssFloat=t:e[a]=(""+t).trim():e[a]=t+"px"}function Lg(e,a,t){if(a!=null&&typeof a!="object")throw Error(R(62));if(e=e.style,t!=null){for(var i in t)!t.hasOwnProperty(i)||a!=null&&a.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",Ae=!0);for(var r in a)i=a[r],a.hasOwnProperty(r)&&t[r]!==i&&(Ch(e,r,i),Ae=!0)}else for(var n in a)a.hasOwnProperty(n)&&Ch(e,n,a[n])}function Kc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var X1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Q1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Kl(e){return Q1.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Xt(){}var Wd=null;function Zc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var rn=null,mn=null;function kh(e){var a=Fn(e);if(a&&(e=a.stateNode)){var t=e[Za]||null;e:switch(e=a.stateNode,a.type){case"input":if(jd(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),a=t.name,t.type==="radio"&&a!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+wt(""+a)+'"][type="radio"]'),a=0;a<t.length;a++){var i=t[a];if(i!==e&&i.form===e.form){var r=i[Za]||null;if(!r)throw Error(R(90));jd(i,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(a=0;a<t.length;a++)i=t[a],i.form===e.form&&vg(i)}break e;case"textarea":yg(e,t.value,t.defaultValue);break e;case"select":a=t.value,a!=null&&hn(e,!!t.multiple,a,!1)}}}var sd=!1;function Sg(e,a,t){if(sd)return e(a,t);sd=!0;try{var i=e(a);return i}finally{if(sd=!1,(rn!==null||mn!==null)&&(iu(),rn&&(a=rn,e=mn,mn=rn=null,kh(a),e)))for(a=0;a<e.length;a++)kh(e[a])}}function Ao(e,a){var t=e.stateNode;if(t===null)return null;var i=t[Za]||null;if(i===null)return null;t=i[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(R(231,a,typeof t));return t}var pi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xd=!1;if(pi)try{Qr={},Object.defineProperty(Qr,"passive",{get:function(){Xd=!0}}),window.addEventListener("test",Qr,Qr),window.removeEventListener("test",Qr,Qr)}catch{Xd=!1}var Qr,Ri=null,Yc=null,Zl=null;function Cg(){if(Zl)return Zl;var e,a=Yc,t=a.length,i,r="value"in Ri?Ri.value:Ri.textContent,n=r.length;for(e=0;e<t&&a[e]===r[e];e++);var o=t-e;for(i=1;i<=o&&a[t-i]===r[n-i];i++);return Zl=r.slice(e,1<i?1-i:void 0)}function Yl(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function Bl(){return!0}function Ih(){return!1}function _a(e){function a(t,i,r,n,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=n,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(t=e[l],this[l]=t?t(n):n[l]);return this.isDefaultPrevented=(n.defaultPrevented!=null?n.defaultPrevented:n.returnValue===!1)?Bl:Ih,this.isPropagationStopped=Ih,this}return Qe(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Bl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Bl)},persist:function(){},isPersistent:Bl}),a}var Ji={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gs=_a(Ji),Xo=Qe({},Ji,{view:0,detail:0}),K1=_a(Xo),ud,dd,to,js=Qe({},Xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$c,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==to&&(to&&e.type==="mousemove"?(ud=e.screenX-to.screenX,dd=e.screenY-to.screenY):dd=ud=0,to=e),ud)},movementY:function(e){return"movementY"in e?e.movementY:dd}}),Ah=_a(js),Z1=Qe({},js,{dataTransfer:0}),Y1=_a(Z1),$1=Qe({},Xo,{relatedTarget:0}),cd=_a($1),J1=Qe({},Ji,{animationName:0,elapsedTime:0,pseudoElement:0}),ey=_a(J1),ay=Qe({},Ji,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ty=_a(ay),iy=Qe({},Ji,{data:0}),Mh=_a(iy),ry={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ny={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},oy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ly(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=oy[e])?!!a[e]:!1}function $c(){return ly}var sy=Qe({},Xo,{key:function(e){if(e.key){var a=ry[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=Yl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ny[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$c,charCode:function(e){return e.type==="keypress"?Yl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Yl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),uy=_a(sy),dy=Qe({},js,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Dh=_a(dy),cy=Qe({},Ji,{submitter:0}),fy=_a(cy),py=Qe({},Xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$c}),hy=_a(py),my=Qe({},Ji,{propertyName:0,elapsedTime:0,pseudoElement:0}),gy=_a(my),xy=Qe({},js,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),vy=_a(xy),by=Qe({},Ji,{newState:0,oldState:0,source:0}),yy=_a(by),wy=[9,13,27,32],Jc=pi&&"CompositionEvent"in window,po=null;pi&&"documentMode"in document&&(po=document.documentMode);var Ly=pi&&"TextEvent"in window&&!po,kg=pi&&(!Jc||po&&8<po&&11>=po),Th=" ",Eh=!1;function Ig(e,a){switch(e){case"keyup":return wy.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ag(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var nn=!1;function Sy(e,a){switch(e){case"compositionend":return Ag(a);case"keypress":return a.which!==32?null:(Eh=!0,Th);case"textInput":return e=a.data,e===Th&&Eh?null:e;default:return null}}function Cy(e,a){if(nn)return e==="compositionend"||!Jc&&Ig(e,a)?(e=Cg(),Zl=Yc=Ri=null,nn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return kg&&a.locale!=="ko"?null:a.data;default:return null}}var ky={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Bh(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!ky[e.type]:a==="textarea"}function Mg(e,a,t,i){rn?mn?mn.push(i):mn=[i]:rn=i,a=Hs(a,"onChange"),0<a.length&&(t=new Gs("onChange","change",null,t,i),e.push({event:t,listeners:a}))}var ho=null,Mo=null;function Iy(e){Sv(e,0)}function Ws(e){var a=uo(e);if(vg(a))return e}function Rh(e,a){if(e==="change")return a}var Dg=!1;pi&&(pi?(Nl="oninput"in document,Nl||(fd=document.createElement("div"),fd.setAttribute("oninput","return;"),Nl=typeof fd.oninput=="function"),Rl=Nl):Rl=!1,Dg=Rl&&(!document.documentMode||9<document.documentMode));var Rl,Nl,fd;function Nh(){ho&&(ho.detachEvent("onpropertychange",Tg),Mo=ho=null)}function Tg(e){if(e.propertyName==="value"&&Ws(Mo)){var a=[];Mg(a,Mo,e,Zc(e)),Sg(Iy,a)}}function Ay(e,a,t){e==="focusin"?(Nh(),ho=a,Mo=t,ho.attachEvent("onpropertychange",Tg)):e==="focusout"&&Nh()}function My(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ws(Mo)}function Dy(e,a){if(e==="click")return Ws(a)}function Ty(e,a){if(e==="input"||e==="change")return Ws(a)}function Ey(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var ct=typeof Object.is=="function"?Object.is:Ey;function Do(e,a){if(ct(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var t=Object.keys(e),i=Object.keys(a);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Vd.call(a,r)||!ct(e[r],a[r]))return!1}return!0}function Qd(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ph(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function zh(e,a){var t=Ph(e);e=0;for(var i;t;){if(t.nodeType===3){if(i=e+t.textContent.length,e<=a&&i>=a)return{node:t,offset:a-e};e=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Ph(t)}}function Eg(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?Eg(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function Bg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=Qd(e.document);a instanceof e.HTMLIFrameElement;){try{var t=typeof a.contentWindow.location.href=="string"}catch{t=!1}if(t)e=a.contentWindow;else break;a=Qd(e.document)}return a}function ef(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var By=pi&&"documentMode"in document&&11>=document.documentMode,on=null,Kd=null,mo=null,Zd=!1;function Fh(e,a,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Zd||on==null||on!==Qd(i)||(i=on,"selectionStart"in i&&ef(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),mo&&Do(mo,i)||(mo=i,i=Hs(Kd,"onSelect"),0<i.length&&(a=new Gs("onSelect","select",null,a,t),e.push({event:a,listeners:i}),a.target=on)))}function rr(e,a){var t={};return t[e.toLowerCase()]=a.toLowerCase(),t["Webkit"+e]="webkit"+a,t["Moz"+e]="moz"+a,t}var ln={animationend:rr("Animation","AnimationEnd"),animationiteration:rr("Animation","AnimationIteration"),animationstart:rr("Animation","AnimationStart"),transitionrun:rr("Transition","TransitionRun"),transitionstart:rr("Transition","TransitionStart"),transitioncancel:rr("Transition","TransitionCancel"),transitionend:rr("Transition","TransitionEnd")},pd={},Rg={};pi&&(Rg=document.createElement("div").style,"AnimationEvent"in window||(delete ln.animationend.animation,delete ln.animationiteration.animation,delete ln.animationstart.animation),"TransitionEvent"in window||delete ln.transitionend.transition);function Ir(e){if(pd[e])return pd[e];if(!ln[e])return e;var a=ln[e],t;for(t in a)if(a.hasOwnProperty(t)&&t in Rg)return pd[e]=a[t];return e}var Ng=Ir("animationend"),Pg=Ir("animationiteration"),zg=Ir("animationstart"),Ry=Ir("transitionrun"),Ny=Ir("transitionstart"),Py=Ir("transitioncancel"),Fg=Ir("transitionend"),Og=new Map,Yd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Yd.push("scrollEnd");function Et(e,a){Og.set(e,a),kr(a,[e])}var zy=0;function hi(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=Tt.identifierPrefix;var t=zy++;return e="_"+e+"t_"+t.toString(32)+"_",a.autoName=e}function Oh(e){if(e==null||typeof e=="string")return e;var a=null,t=Ln;if(t!==null)for(var i=0;i<t.length;i++){var r=e[t[i]];if(r!=null){if(r==="none")return"none";a=a==null?r:a+(" "+r)}}return a??e.default}function yi(e,a){return e=Oh(e),a=Oh(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var vs=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},vt=[],sn=0,af=0;function Xs(){for(var e=sn,a=af=sn=0;a<e;){var t=vt[a];vt[a++]=null;var i=vt[a];vt[a++]=null;var r=vt[a];vt[a++]=null;var n=vt[a];if(vt[a++]=null,i!==null&&r!==null){var o=i.pending;o===null?r.next=r:(r.next=o.next,o.next=r),i.pending=r}n!==0&&Hg(t,r,n)}}function Qs(e,a,t,i){vt[sn++]=e,vt[sn++]=a,vt[sn++]=t,vt[sn++]=i,af|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function tf(e,a,t,i){return Qs(e,a,t,i),bs(e)}function Ar(e,a){return Qs(e,null,null,a),bs(e)}function Hg(e,a,t){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t);for(var r=!1,n=e.return;n!==null;)n.childLanes|=t,i=n.alternate,i!==null&&(i.childLanes|=t),n.tag===22&&(e=n.stateNode,e===null||e._visibility&1||(r=!0)),e=n,n=n.return;return e.tag===3?(n=e.stateNode,r&&a!==null&&(r=31-ut(t),e=n.hiddenUpdates,i=e[r],i===null?e[r]=[a]:i.push(a),a.lane=t|536870912),n):null}function bs(e){if(50<ko)throw ko=0,ls=null,Error(R(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var un={};function Fy(e,a,t,i){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xa(e,a,t,i){return new Fy(e,a,t,i)}function rf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ci(e,a){var t=e.alternate;return t===null?(t=Xa(e.tag,a,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=a,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,a=e.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Ug(e,a){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,a=t.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function $l(e,a,t,i,r,n){var o=0;if(i=e,typeof i=="function")rf(i)&&(o=1);else if(typeof i=="string")o=uL(e,t,Zt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(i){case Od:return e=Xa(31,t,a,r),e.elementType=Od,e.lanes=n,e;case an:return fr(t.children,r,n,a);case ig:o=8,r|=24;break;case Pd:return e=Xa(12,t,a,r|2),e.elementType=Pd,e.lanes=n,e;case zd:return e=Xa(13,t,a,r),e.elementType=zd,e.lanes=n,e;case Fd:return e=Xa(19,t,a,r),e.elementType=Fd,e.lanes=n,e;case C1:case Hd:return e=r|32,e=Xa(30,t,a,e),e.elementType=Hd,e.lanes=n,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Wt:o=10;break e;case rg:o=9;break e;case Gc:o=11;break e;case jc:o=14;break e;case Di:o=16,i=null;break e}o=29,t=Error(R(130,e===null?"null":typeof e,"")),i=null}return a=Xa(o,t,a,r),a.elementType=e,a.type=i,a.lanes=n,a}function fr(e,a,t,i){return e=Xa(7,e,i,a),e.lanes=t,e}function hd(e,a,t){return e=Xa(6,e,null,a),e.lanes=t,e}function qg(e){var a=Xa(18,null,null,0);return a.stateNode=e,a}function md(e,a,t){return a=Xa(4,e.children!==null?e.children:[],e.key,a),a.lanes=t,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var Hh=new WeakMap;function Lt(e,a){if(typeof e=="object"&&e!==null){var t=Hh.get(e);return t!==void 0?t:(a={value:e,source:a,stack:xh(a)},Hh.set(e,a),a)}return{value:e,source:a,stack:xh(a)}}var dn=[],cn=0,ys=null,To=0,bt=[],yt=0,Qi=null,Qt=1,Kt="";function ui(e,a){dn[cn++]=To,dn[cn++]=ys,ys=e,To=a}function _g(e,a,t){bt[yt++]=Qt,bt[yt++]=Kt,bt[yt++]=Qi,Qi=e;var i=Qt;e=Kt;var r=32-ut(i)-1;i&=~(1<<r),t+=1;var n=32-ut(a)+r;if(30<n){var o=r-r%5;n=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Qt=1<<32-ut(a)+r|t<<r|i,Kt=n+e}else Qt=1<<n|t<<r|i,Kt=e}function Ks(e){e.return!==null&&(ui(e,1),_g(e,1,0))}function nf(e){for(;e===ys;)ys=dn[--cn],dn[cn]=null,To=dn[--cn],dn[cn]=null;for(;e===Qi;)Qi=bt[--yt],bt[yt]=null,Kt=bt[--yt],bt[yt]=null,Qt=bt[--yt],bt[yt]=null}function Vg(e,a){bt[yt++]=Qt,bt[yt++]=Kt,bt[yt++]=Qi,Qt=a.id,Kt=a.overflow,Qi=e}var Ca=null,ea=null,ye=!1,Hi=null,St=!1,$d=Error(R(519));function Ki(e){var a=Error(R(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Eo(Lt(a,e)),$d}function Uh(e){var a=e.stateNode,t=e.type,i=e.memoizedProps;switch(a[Aa]=e,a[Za]=i,t){case"dialog":Ce("cancel",a),Ce("close",a);break;case"iframe":case"object":case"embed":Ce("load",a);break;case"video":case"audio":for(t=0;t<Po.length;t++)Ce(Po[t],a);break;case"source":Ce("error",a);break;case"img":case"image":case"link":Ce("error",a),Ce("load",a);break;case"details":Ce("toggle",a);break;case"input":Ce("invalid",a),bg(a,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Ce("invalid",a);break;case"textarea":Ce("invalid",a),wg(a,i.value,i.defaultValue,i.children)}t=i.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||a.textContent===""+t||i.suppressHydrationWarning===!0||kv(a.textContent,t)?(i.popover!=null&&(Ce("beforetoggle",a),Ce("toggle",a)),i.onScroll!=null&&Ce("scroll",a),i.onScrollEnd!=null&&Ce("scrollend",a),i.onClick!=null&&(a.onclick=Xt),a=!0):a=!1,a||Ki(e,!0)}function ws(e){for(Ca=e.return;Ca;)switch(Ca.tag){case 5:case 31:case 13:St=!1;return;case 27:case 3:St=!0;return;default:Ca=Ca.return}}function Kr(e){if(e!==Ca)return!1;if(!ye)return ws(e),ye=!0,!1;var a=e.tag,t;if((t=a!==3&&a!==27)&&((t=a===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||zc(e.type,e.memoizedProps)),t=!t),t&&ea&&Ki(e),ws(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(R(317));ea=zm(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(R(317));ea=zm(e)}else a===27?(a=ea,er(e.type)?(e=Uc,Uc=null,ea=e):ea=a):ea=Ca?Ct(e.stateNode.nextSibling):null;return!0}function gr(){ea=Ca=null,ye=!1}function gd(){var e=Hi;return e!==null&&(ja===null?ja=e:ja.push.apply(ja,e),Hi=null),e}function Eo(e){Hi===null?Hi=[e]:Hi.push(e)}var Jd=Jt(null),Mr=null,di=null;function Ni(e,a,t){aa(Jd,a._currentValue),a._currentValue=t}function fi(e){e._currentValue=Jd.current,Da(Jd)}function Jl(e,a,t){for(;e!==null;){var i=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,i!==null&&(i.childLanes|=a)):i!==null&&(i.childLanes&a)!==a&&(i.childLanes|=a),e===t)break;e=e.return}}function ec(e,a,t,i){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var n=r.dependencies;if(n!==null){var o=r.child;n=n.firstContext;e:for(;n!==null;){var l=n;n=r;for(var s=0;s<a.length;s++)if(l.context===a[s]){n.lanes|=t,l=n.alternate,l!==null&&(l.lanes|=t),Jl(n.return,t,e),i||(o=null);break e}n=l.next}}else if(r.tag===18){if(o=r.return,o===null)throw Error(R(341));o.lanes|=t,n=o.alternate,n!==null&&(n.lanes|=t),Jl(o,t,e),o=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,o=r.alternate,o!==null&&(o.lanes|=t),Jl(r.return,t,e),o=r.child,o=o!==null?o.sibling:null):o=r.child;if(o!==null)o.return=r;else for(o=r;o!==null;){if(o===e){o=null;break}if(r=o.sibling,r!==null){r.return=o.return,o=r;break}o=o.return}r=o}}function xr(e,a,t,i){e=null;for(var r=a,n=!1;r!==null;){if(!n){if((r.flags&524288)!==0)n=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var o=r.alternate;if(o===null)throw Error(R(387));if(o=o.memoizedProps,o!==null){var l=r.type;ct(r.pendingProps.value,o.value)||(e!==null?e.push(l):e=[l])}}else if(r===ps.current){if(o=r.alternate,o===null)throw Error(R(387));o.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Rn):e=[Rn])}r=r.return}return e!==null&&ec(a,e,t,i),a.flags|=262144,e!==null}function Ls(e){for(e=e.firstContext;e!==null;){if(!ct(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function vr(e){Mr=e,di=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ma(e){return Gg(Mr,e)}function Pl(e,a){return Mr===null&&vr(e),Gg(e,a)}function Gg(e,a){var t=a._currentValue;if(a={context:a,memoizedValue:t,next:null},di===null){if(e===null)throw Error(R(308));di=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else di=di.next=a;return t}var Oy=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(t,i){e.push(i)}};this.abort=function(){a.aborted=!0,e.forEach(function(t){return t()})}},Hy=ba.unstable_scheduleCallback,Uy=ba.unstable_NormalPriority,ha={$$typeof:Wt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function of(){return{controller:new Oy,data:new Map,refCount:0}}function Qo(e){e.refCount--,e.refCount===0&&Hy(Uy,function(){e.controller.abort()})}function qh(e,a){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<a.length;e++){var i=a[e];t.indexOf(i)===-1&&t.push(i)}}}var co=null;function qy(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var go=null,ac=0,br=0,gn=null;function _y(e,a){if(go===null){var t=go=[];ac=0,br=Nf(),gn={status:"pending",value:void 0,then:function(i){t.push(i)}}}return ac++,a.then(_h,_h),a}function _h(){if(--ac===0&&(co=null,go!==null)){gn!==null&&(gn.status="fulfilled");var e=go;go=null,br=0,gn=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function Vy(e,a){var t=[],i={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){i.status="fulfilled",i.value=a;for(var r=0;r<t.length;r++)(0,t[r])(a)},function(r){for(i.status="rejected",i.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),i}var Vh=me.S;me.S=function(e,a){if(sv=lt(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&_y(e,a),co!==null)for(var t=Tn;t!==null;)qh(t,co),t=t.next;if(t=e.types,t!==null){for(var i=Tn;i!==null;)qh(i,t),i=i.next;if(br!==0){i=co,i===null&&(i=co=[]);for(var r=0;r<t.length;r++){var n=t[r];i.indexOf(n)===-1&&i.push(n)}}}Vh!==null&&Vh(e,a)};var pr=Jt(null);function lf(){var e=pr.current;return e!==null?e:Xe.pooledCache}function es(e,a){a===null?aa(pr,pr.current):aa(pr,a.pool)}function jg(){var e=lf();return e===null?null:{parent:ha._currentValue,pool:e}}var On=Error(R(460)),sf=Error(R(474)),Zs=Error(R(542)),Ss={then:function(){}};function Gh(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Wg(e,a,t){switch(t=e[t],t===void 0?e.push(a):t!==a&&(a.then(Xt,Xt),a=t),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Wh(e),e===void 0&&!("reason"in a)?Error(R(600)):e;default:if(typeof a.status=="string")a.then(Xt,Xt);else{if(e=Xe,e!==null&&100<e.shellSuspendCounter)throw Error(R(482));e=a,e.status="pending",e.then(function(i){if(a.status==="pending"){var r=a;r.status="fulfilled",r.value=i}},function(i){if(a.status==="pending"){var r=a;r.status="rejected",r.reason=i}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Wh(e),e}throw hr=a,On}}function lr(e){try{var a=e._init;return a(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(hr=t,On):t}}var hr=null;function jh(){if(hr===null)throw Error(R(459));var e=hr;return hr=null,e}function Wh(e){if(e===On||e===Zs)throw Error(R(483))}var xn=null,Bo=0;function zl(e){var a=Bo;return Bo+=1,xn===null&&(xn=[]),Wg(xn,e,a)}function Ii(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function Fl(e,a){throw a.$$typeof===S1?Error(R(525)):(e=Object.prototype.toString.call(a),Error(R(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function Xg(e){function a(h,g){if(e){var m=h.deletions;m===null?(h.deletions=[g],h.flags|=16):m.push(g)}}function t(h,g){if(!e)return null;for(;g!==null;)a(h,g),g=g.sibling;return null}function i(h){for(var g=new Map;h!==null;)h.key===null?g.set(h.index,h):g.set(h.key,h),h=h.sibling;return g}function r(h,g){return h=ci(h,g),h.index=0,h.sibling=null,h}function n(h,g,m){return h.index=m,e?(m=h.alternate,m!==null?(m=m.index,m<g?(h.flags|=2,g):m):(h.flags|=134217730,g)):(h.flags|=1048576,g)}function o(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function l(h,g,m,x){return g===null||g.tag!==6?(g=hd(m,h.mode,x),g.return=h,g):(g=r(g,m),g.return=h,g)}function s(h,g,m,x){var w=m.type;return w===an?(h=u(h,g,m.props.children,x,m.key),Ii(h,m),h):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Di&&lr(w)===g.type)?(g=r(g,m.props),Ii(g,m),g.return=h,g):(g=$l(m.type,m.key,m.props,null,h.mode,x),Ii(g,m),g.return=h,g)}function c(h,g,m,x){return g===null||g.tag!==4||g.stateNode.containerInfo!==m.containerInfo||g.stateNode.implementation!==m.implementation?(g=md(m,h.mode,x),g.return=h,g):(g=r(g,m.children||[]),g.return=h,g)}function u(h,g,m,x,w){return g===null||g.tag!==7?(g=fr(m,h.mode,x,w),g.return=h,g):(g=r(g,m),g.return=h,g)}function d(h,g,m){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=hd(""+g,h.mode,m),g.return=h,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Al:return m=$l(g.type,g.key,g.props,null,h.mode,m),Ii(m,g),m.return=h,m;case lo:return g=md(g,h.mode,m),g.return=h,g;case Di:return g=lr(g),d(h,g,m)}if(so(g)||ao(g))return g=fr(g,h.mode,m,null),g.return=h,g;if(typeof g.then=="function")return d(h,zl(g),m);if(g.$$typeof===Wt)return d(h,Pl(h,g),m);Fl(h,g)}return null}function f(h,g,m,x){var w=g!==null?g.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return w!==null?null:l(h,g,""+m,x);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Al:return m.key===w?s(h,g,m,x):null;case lo:return m.key===w?c(h,g,m,x):null;case Di:return m=lr(m),f(h,g,m,x)}if(so(m)||ao(m))return w!==null?null:u(h,g,m,x,null);if(typeof m.then=="function")return f(h,g,zl(m),x);if(m.$$typeof===Wt)return f(h,g,Pl(h,m),x);Fl(h,m)}return null}function p(h,g,m,x,w){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return h=h.get(m)||null,l(g,h,""+x,w);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Al:return h=h.get(x.key===null?m:x.key)||null,s(g,h,x,w);case lo:return h=h.get(x.key===null?m:x.key)||null,c(g,h,x,w);case Di:return x=lr(x),p(h,g,m,x,w)}if(so(x)||ao(x))return h=h.get(m)||null,u(g,h,x,w,null);if(typeof x.then=="function")return p(h,g,m,zl(x),w);if(x.$$typeof===Wt)return p(h,g,m,Pl(g,x),w);Fl(g,x)}return null}function b(h,g,m,x){for(var w=null,I=null,A=g,M=g=0,_=null;A!==null&&M<m.length;M++){A.index>M?(_=A,A=null):_=A.sibling;var U=f(h,A,m[M],x);if(U===null){A===null&&(A=_);break}e&&A&&U.alternate===null&&a(h,A),g=n(U,g,M),I===null?w=U:I.sibling=U,I=U,A=_}if(M===m.length)return t(h,A),ye&&ui(h,M),w;if(A===null){for(;M<m.length;M++)A=d(h,m[M],x),A!==null&&(g=n(A,g,M),I===null?w=A:I.sibling=A,I=A);return ye&&ui(h,M),w}for(A=i(A);M<m.length;M++)_=p(A,h,M,m[M],x),_!==null&&(e&&(U=_.alternate,U!==null&&A.delete(U.key===null?M:U.key)),g=n(_,g,M),I===null?w=_:I.sibling=_,I=_);return e&&A.forEach(function(K){return a(h,K)}),ye&&ui(h,M),w}function y(h,g,m,x){if(m==null)throw Error(R(151));for(var w=null,I=null,A=g,M=g=0,_=null,U=m.next();A!==null&&!U.done;M++,U=m.next()){A.index>M?(_=A,A=null):_=A.sibling;var K=f(h,A,U.value,x);if(K===null){A===null&&(A=_);break}e&&A&&K.alternate===null&&a(h,A),g=n(K,g,M),I===null?w=K:I.sibling=K,I=K,A=_}if(U.done)return t(h,A),ye&&ui(h,M),w;if(A===null){for(;!U.done;M++,U=m.next())U=d(h,U.value,x),U!==null&&(g=n(U,g,M),I===null?w=U:I.sibling=U,I=U);return ye&&ui(h,M),w}for(A=i(A);!U.done;M++,U=m.next())U=p(A,h,M,U.value,x),U!==null&&(e&&(_=U.alternate,_!==null&&A.delete(_.key===null?M:_.key)),g=n(U,g,M),I===null?w=U:I.sibling=U,I=U);return e&&A.forEach(function(q){return a(h,q)}),ye&&ui(h,M),w}function C(h,g,m,x){if(typeof m=="object"&&m!==null&&m.type===an&&m.key===null&&m.props.ref===void 0&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Al:e:{for(var w=m.key;g!==null;){if(g.key===w){if(w=m.type,w===an){if(g.tag===7){t(h,g.sibling),x=r(g,m.props.children),Ii(x,m),x.return=h,h=x;break e}}else if(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Di&&lr(w)===g.type){t(h,g.sibling),x=r(g,m.props),Ii(x,m),x.return=h,h=x;break e}t(h,g);break}else a(h,g);g=g.sibling}m.type===an?(x=fr(m.props.children,h.mode,x,m.key),Ii(x,m),x.return=h,h=x):(x=$l(m.type,m.key,m.props,null,h.mode,x),Ii(x,m),x.return=h,h=x)}return o(h);case lo:e:{for(w=m.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===m.containerInfo&&g.stateNode.implementation===m.implementation){t(h,g.sibling),x=r(g,m.children||[]),x.return=h,h=x;break e}else{t(h,g);break}else a(h,g);g=g.sibling}x=md(m,h.mode,x),x.return=h,h=x}return o(h);case Di:return m=lr(m),C(h,g,m,x)}if(so(m))return b(h,g,m,x);if(ao(m)){if(w=ao(m),typeof w!="function")throw Error(R(150));return m=w.call(m),y(h,g,m,x)}if(typeof m.then=="function")return C(h,g,zl(m),x);if(m.$$typeof===Wt)return C(h,g,Pl(h,m),x);Fl(h,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,g!==null&&g.tag===6?(t(h,g.sibling),x=r(g,m),x.return=h,h=x):(t(h,g),x=hd(m,h.mode,x),x.return=h,h=x),o(h)):t(h,g)}return function(h,g,m,x){try{Bo=0;var w=C(h,g,m,x);return xn=null,w}catch(A){if(A===On||A===Zs)throw A;var I=Xa(29,A,null,h.mode);return I.lanes=x,I.return=h,I}finally{}}}var yr=Xg(!0),Qg=Xg(!1),Ti=!1;function uf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function tc(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ui(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function qi(e,a,t){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(Ee&2)!==0){var r=i.pending;return r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a,a=bs(e),Hg(e,null,t),a}return Qs(e,i,a,t),bs(e)}function xo(e,a,t){if(a=a.updateQueue,a!==null&&(a=a.shared,(t&4194048)!==0)){var i=a.lanes;i&=e.pendingLanes,t|=i,a.lanes=t,cg(e,t)}}function xd(e,a){var t=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,n=null;if(t=t.firstBaseUpdate,t!==null){do{var o={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};n===null?r=n=o:n=n.next=o,t=t.next}while(t!==null);n===null?r=n=a:n=n.next=a}else r=n=a;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:n,shared:i.shared,callbacks:i.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=a:e.next=a,t.lastBaseUpdate=a}var ic=!1;function vo(){if(ic){var e=gn;if(e!==null)throw e}}function bo(e,a,t,i){ic=!1;var r=e.updateQueue;Ti=!1;var n=r.firstBaseUpdate,o=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var s=l,c=s.next;s.next=null,o===null?n=c:o.next=c,o=s;var u=e.alternate;u!==null&&(u=u.updateQueue,l=u.lastBaseUpdate,l!==o&&(l===null?u.firstBaseUpdate=c:l.next=c,u.lastBaseUpdate=s))}if(n!==null){var d=r.baseState;o=0,u=c=s=null,l=n;do{var f=l.lane&-536870913,p=f!==l.lane;if(p?(Ie&f)===f:(i&f)===f){f!==0&&f===br&&(ic=!0),u!==null&&(u=u.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var b=e,y=l;f=a;var C=t;switch(y.tag){case 1:if(b=y.payload,typeof b=="function"){d=b.call(C,d,f);break e}d=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=y.payload,f=typeof b=="function"?b.call(C,d,f):b,f==null)break e;d=Qe({},d,f);break e;case 2:Ti=!0}}f=l.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=r.callbacks,p===null?r.callbacks=[f]:p.push(f))}else p={lane:f,tag:l.tag,payload:l.payload,callback:l.callback,next:null},u===null?(c=u=p,s=d):u=u.next=p,o|=f;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;p=l,l=p.next,p.next=null,r.lastBaseUpdate=p,r.shared.pending=null}}while(!0);u===null&&(s=d),r.baseState=s,r.firstBaseUpdate=c,r.lastBaseUpdate=u,n===null&&(r.shared.lanes=0),$i|=o,e.lanes=o,e.memoizedState=d}}function Kg(e,a){if(typeof e!="function")throw Error(R(191,e));e.call(a)}function Zg(e,a){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)Kg(t[e],a)}var Zi=Jt(null),Cs=Jt(0);function Xh(e,a){e=vi,aa(Cs,e),aa(Zi,a),vi=e|a.baseLanes}function rc(){aa(Cs,vi),aa(Zi,Zi.current)}function df(){vi=Cs.current,Da(Zi),Da(Cs)}var Ba=Jt(null),Pa=null;function _i(e){var a=e.alternate;aa(Ta,Ta.current&1),aa(Ba,e),Pa===null&&(a===null||Zi.current!==null||a.memoizedState!==null)&&(Pa=e)}function nc(e){aa(Ta,Ta.current),aa(Ba,e),Pa===null&&(Pa=e)}function Yg(e){e.tag===22?(aa(Ta,Ta.current),aa(Ba,e),Pa===null&&(Pa=e)):Vi()}function Vi(){aa(Ta,Ta.current),aa(Ba,Ba.current)}function rt(e){Da(Ba),Pa===e&&(Pa=null),Da(Ta)}var Ta=Jt(0);function Ro(e,a){aa(Ba,Ba.current),aa(Ta,a)}function cf(e){Da(Ta),Da(Ba),Pa===e&&(Pa=null)}function ks(e){for(var a=e;a!==null;){if(a.tag===13){var t=a.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Hc(t)||Of(t)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var mi=0,ve=null,Ge=null,pa=null,Is=!1,vn=!1,wr=!1,As=0,No=0,bn=null,Gy=0;function sa(){throw Error(R(321))}function ff(e,a){if(a===null)return!1;for(var t=0;t<a.length&&t<e.length;t++)if(!ct(e[t],a[t]))return!1;return!0}function pf(e,a,t,i,r,n){return mi=n,ve=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,me.H=e===null||e.memoizedState===null?Mx:Dx,wr=!1,n=t(i,r),wr=!1,vn&&(n=Jg(a,t,i,r)),$g(e),n}function $g(e){me.H=Ms;var a=Ge!==null&&Ge.next!==null;if(mi=0,pa=Ge=ve=null,Is=!1,No=0,bn=null,a)throw Error(R(300));e===null||ma||(e=e.dependencies,e!==null&&Ls(e)&&(ma=!0))}function Jg(e,a,t,i){ve=e;var r=0;do{if(vn&&(bn=null),No=0,vn=!1,25<=r)throw Error(R(301));if(r+=1,pa=Ge=null,e.updateQueue!=null){var n=e.updateQueue;n.lastEffect=null,n.events=null,n.stores=null,n.memoCache!=null&&(n.memoCache.index=0)}me.H=$y,n=a(t,i)}while(vn);return n}function jy(){var e=me.H,a=e.useState()[0];return a=typeof a.then=="function"?Ko(a):a,e=e.useState()[0],(Ge!==null?Ge.memoizedState:null)!==e&&(ve.flags|=1024),a}function hf(){var e=As!==0;return As=0,e}function mf(e,a,t){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~t}function gf(e){if(Is){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}Is=!1}mi=0,pa=Ge=ve=null,vn=!1,No=As=0,bn=null}function qa(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pa===null?ve.memoizedState=pa=e:pa=pa.next=e,pa}function ca(){if(Ge===null){var e=ve.alternate;e=e!==null?e.memoizedState:null}else e=Ge.next;var a=pa===null?ve.memoizedState:pa.next;if(a!==null)pa=a,Ge=e;else{if(e===null)throw ve.alternate===null?Error(R(467)):Error(R(310));Ge=e,e={memoizedState:Ge.memoizedState,baseState:Ge.baseState,baseQueue:Ge.baseQueue,queue:Ge.queue,next:null},pa===null?ve.memoizedState=pa=e:pa=pa.next=e}return pa}function Ys(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ko(e){var a=No;return No+=1,bn===null&&(bn=[]),e=Wg(bn,e,a),a=ve,(pa===null?a.memoizedState:pa.next)===null&&(a=a.alternate,me.H=a===null||a.memoizedState===null?Mx:Dx),e}function $s(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ko(e);if(e.$$typeof===I1)return;if(e.$$typeof===Wt)return Ma(e)}throw Error(R(438,String(e)))}function xf(e){var a=null,t=ve.updateQueue;if(t!==null&&(a=t.memoCache),a==null){var i=ve.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(a={data:i.data.map(function(r){return r.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),t===null&&(t=Ys(),ve.updateQueue=t),t.memoCache=a,t=a.data[a.index],t===void 0)for(t=a.data[a.index]=Array(e),i=0;i<e;i++)t[i]=k1;return a.index++,t}function gi(e,a){return typeof a=="function"?a(e):a}function as(e){var a=ca();return vf(a,Ge,e)}function vf(e,a,t){var i=e.queue;if(i===null)throw Error(R(311));i.lastRenderedReducer=t;var r=e.baseQueue,n=i.pending;if(n!==null){if(r!==null){var o=r.next;r.next=n.next,n.next=o}a.baseQueue=r=n,i.pending=null}if(n=e.baseState,r===null)e.memoizedState=n;else{a=r.next;var l=o=null,s=null,c=a,u=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(Ie&d)===d:(mi&d)===d){var f=c.revertLane;if(f===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===br&&(u=!0);else if((mi&f)===f){c=c.next,f===br&&(u=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(l=s=d,o=n):s=s.next=d,ve.lanes|=f,$i|=f;d=c.action,wr&&t(n,d),n=c.hasEagerState?c.eagerState:t(n,d)}else f={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(l=s=f,o=n):s=s.next=f,ve.lanes|=d,$i|=d;c=c.next}while(c!==null&&c!==a);if(s===null?o=n:s.next=l,!ct(n,e.memoizedState)&&(ma=!0,u&&(t=gn,t!==null)))throw t;e.memoizedState=n,e.baseState=o,e.baseQueue=s,i.lastRenderedState=n}return r===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function vd(e){var a=ca(),t=a.queue;if(t===null)throw Error(R(311));t.lastRenderedReducer=e;var i=t.dispatch,r=t.pending,n=a.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do n=e(n,o.action),o=o.next;while(o!==r);ct(n,a.memoizedState)||(ma=!0),a.memoizedState=n,a.baseQueue===null&&(a.baseState=n),t.lastRenderedState=n}return[n,i]}function ex(e,a,t){var i=ve,r=ca(),n=ye;if(n){if(t===void 0)throw Error(R(407));t=t()}else t=a();var o=!ct((Ge||r).memoizedState,t);if(o&&(r.memoizedState=t,ma=!0),r=r.queue,bf(ix.bind(null,i,r,e),[e]),e=r.getSnapshot!==a||o||pa!==null&&(pa.memoizedState.tag&1)!==0,In(e?9:8,{destroy:void 0},tx.bind(null,i,r,t,a),null),e){if(i.flags|=2048,Xe===null)throw Error(R(349));n||(mi&127)!==0||ax(i,a,t)}return t}function ax(e,a,t){e.flags|=16384,e={getSnapshot:a,value:t},a=ve.updateQueue,a===null?(a=Ys(),ve.updateQueue=a,a.stores=[e]):(t=a.stores,t===null?a.stores=[e]:t.push(e))}function tx(e,a,t,i){a.value=t,a.getSnapshot=i,rx(a)&&nx(e)}function ix(e,a,t){return t(function(){rx(a)&&nx(e)})}function rx(e){var a=e.getSnapshot;e=e.value;try{var t=a();return!ct(e,t)}catch{return!0}}function nx(e){var a=Ar(e,2);a!==null&&Qa(a,e,2)}function oc(e){var a=qa();if(typeof e=="function"){var t=e;if(e=t(),wr){Bi(!0);try{t()}finally{Bi(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gi,lastRenderedState:e},a}function ox(e,a,t,i){return e.baseState=t,vf(e,Ge,typeof i=="function"?i:gi)}function Wy(e,a,t,i,r){if(eu(e))throw Error(R(485));if(e=a.action,e!==null){var n={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){n.listeners.push(o)}};me.T!==null?t(!0):n.isTransition=!1,i(n),t=a.pending,t===null?(n.next=a.pending=n,lx(a,n)):(n.next=t.next,a.pending=t.next=n)}}function lx(e,a){var t=a.action,i=a.payload,r=e.state;if(a.isTransition){var n=me.T,o={};o.types=n!==null?n.types:null,me.T=o;try{var l=t(r,i),s=me.S;s!==null&&s(o,l),Qh(e,a,l)}catch(c){lc(e,a,c)}finally{n!==null&&o.types!==null&&(n.types=o.types),me.T=n}}else try{n=t(r,i),Qh(e,a,n)}catch(c){lc(e,a,c)}}function Qh(e,a,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(i){Kh(e,a,i)},function(i){return lc(e,a,i)}):Kh(e,a,t)}function Kh(e,a,t){a.status="fulfilled",a.value=t,sx(a),e.state=t,a=e.pending,a!==null&&(t=a.next,t===a?e.pending=null:(t=t.next,a.next=t,lx(e,t)))}function lc(e,a,t){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do a.status="rejected",a.reason=t,sx(a),a=a.next;while(a!==i)}e.action=null}function sx(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function ux(e,a){return a}function Zh(e,a){if(ye){var t=Xe.formState;if(t!==null){e:{var i=ve;if(ye){if(ea){a:{for(var r=ea,n=St;r.nodeType!==8;){if(!n){r=null;break a}if(r=Ct(r.nextSibling),r===null){r=null;break a}}n=r.data,r=n==="F!"||n==="F"?r:null}if(r){ea=Ct(r.nextSibling),i=r.data==="F!";break e}}Ki(i)}i=!1}i&&(a=t[0])}}return t=qa(),t.memoizedState=t.baseState=a,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ux,lastRenderedState:a},t.queue=i,t=kx.bind(null,ve,i),i.dispatch=t,i=oc(!1),n=Sf.bind(null,ve,!1,i.queue),i=qa(),r={state:a,dispatch:null,action:e,pending:null},i.queue=r,t=Wy.bind(null,ve,r,n,t),r.dispatch=t,i.memoizedState=e,[a,t,!1]}function Yh(e){var a=ca();return dx(a,Ge,e)}function dx(e,a,t){if(a=vf(e,a,ux)[0],e=as(gi)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var i=Ko(a)}catch(o){throw o===On?Zs:o}else i=a;a=ca();var r=a.queue,n=r.dispatch;return t!==a.memoizedState&&(ve.flags|=2048,In(9,{destroy:void 0},Xy.bind(null,r,t),null)),[i,n,e]}function Xy(e,a){e.action=a}function $h(e){var a=ca(),t=Ge;if(t!==null)return dx(a,t,e);ca(),a=a.memoizedState,t=ca();var i=t.queue.dispatch;return t.memoizedState=e,[a,i,!1]}function In(e,a,t,i){return e={tag:e,create:t,deps:i,inst:a,next:null},a=ve.updateQueue,a===null&&(a=Ys(),ve.updateQueue=a),t=a.lastEffect,t===null?a.lastEffect=e.next=e:(i=t.next,t.next=e,e.next=i,a.lastEffect=e),e}function cx(){return ca().memoizedState}function ts(e,a,t,i){var r=qa();ve.flags|=e,r.memoizedState=In(1|a,{destroy:void 0},t,i===void 0?null:i)}function Js(e,a,t,i){var r=ca();i=i===void 0?null:i;var n=r.memoizedState.inst;Ge!==null&&i!==null&&ff(i,Ge.memoizedState.deps)?r.memoizedState=In(a,n,t,i):(ve.flags|=e,r.memoizedState=In(1|a,n,t,i))}function Jh(e,a){ts(8390656,8,e,a)}function bf(e,a){Js(2048,8,e,a)}function Qy(e){ve.flags|=4;var a=ve.updateQueue;if(a===null)a=Ys(),ve.updateQueue=a,a.events=[e];else{var t=a.events;t===null?a.events=[e]:t.push(e)}}function fx(e){var a=ca().memoizedState;return Qy({ref:a,nextImpl:e}),function(){if((Ee&2)!==0)throw Error(R(440));return a.impl.apply(void 0,arguments)}}function px(e,a){return Js(4,2,e,a)}function hx(e,a){return Js(4,4,e,a)}function mx(e,a){if(typeof a=="function"){e=e();var t=a(e);return function(){typeof t=="function"?t():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function gx(e,a,t){t=t!=null?t.concat([e]):null,Js(4,4,mx.bind(null,a,e),t)}function yf(){}function xx(e,a){var t=ca();a=a===void 0?null:a;var i=t.memoizedState;return a!==null&&ff(a,i[1])?i[0]:(t.memoizedState=[e,a],e)}function vx(e,a){var t=ca();a=a===void 0?null:a;var i=t.memoizedState;if(a!==null&&ff(a,i[1]))return i[0];if(i=e(),wr){Bi(!0);try{e()}finally{Bi(!1)}}return t.memoizedState=[i,a],i}function wf(e,a,t){return t===void 0||(mi&1073741824)!==0&&(Ie&261930)===0?e.memoizedState=a:(e.memoizedState=t,e=dv(),ve.lanes|=e,$i|=e,t)}function bx(e,a,t,i){return ct(t,a)?t:Zi.current!==null?(e=wf(e,t,i),ct(e,a)||(ma=!0),e):(mi&106)===0||(mi&1073741824)!==0&&(Ie&261930)===0?(ma=!0,e.memoizedState=t):(e=dv(),ve.lanes|=e,$i|=e,a)}function yx(e,a,t,i,r){var n=Be.p;Be.p=n!==0&&8>n?n:8;var o=me.T,l={};l.types=o!==null?o.types:null,me.T=l,Sf(e,!1,a,t);try{var s=r(),c=me.S;if(c!==null&&c(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var u=Vy(s,i);yo(e,a,u,dt(e))}else yo(e,a,i,dt(e))}catch(d){yo(e,a,{then:function(){},status:"rejected",reason:d},dt())}finally{Be.p=n,o!==null&&l.types!==null&&(o.types=l.types),me.T=o}}function Ky(){}function sc(e,a,t,i){if(e.tag!==5)throw Error(R(476));var r=wx(e).queue;yx(e,r,a,cr,t===null?Ky:function(){return Lx(e),t(i)})}function wx(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:cr,baseState:cr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:gi,lastRenderedState:cr},next:null};var t={};return a.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:gi,lastRenderedState:t},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function Lx(e){var a=wx(e);a.next===null&&(a=e.alternate.memoizedState),yo(e,a.next.queue,{},dt())}function Lf(){return Ma(Rn)}function Sx(){return ca().memoizedState}function Cx(){return ca().memoizedState}function Zy(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var t=dt();e=Ui(t);var i=qi(a,e,t);i!==null&&(Qa(i,a,t),xo(i,a,t)),a={cache:of()},e.payload=a;return}a=a.return}}function Yy(e,a,t){var i=dt();t={lane:i,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},eu(e)?Ix(a,t):(t=tf(e,a,t,i),t!==null&&(Qa(t,e,i),Ax(t,a,i)))}function kx(e,a,t){var i=dt();yo(e,a,t,i)}function yo(e,a,t,i){var r={lane:i,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(eu(e))Ix(a,r);else{var n=e.alternate;if(e.lanes===0&&(n===null||n.lanes===0)&&(n=a.lastRenderedReducer,n!==null))try{var o=a.lastRenderedState,l=n(o,t);if(r.hasEagerState=!0,r.eagerState=l,ct(l,o))return Qs(e,a,r,0),Xe===null&&Xs(),!1}catch{}finally{}if(t=tf(e,a,r,i),t!==null)return Qa(t,e,i),Ax(t,a,i),!0}return!1}function Sf(e,a,t,i){if(i={lane:2,revertLane:Nf(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},eu(e)){if(a)throw Error(R(479))}else a=tf(e,t,i,2),a!==null&&Qa(a,e,2)}function eu(e){var a=e.alternate;return e===ve||a!==null&&a===ve}function Ix(e,a){vn=Is=!0;var t=e.pending;t===null?a.next=a:(a.next=t.next,t.next=a),e.pending=a}function Ax(e,a,t){if((t&4194048)!==0){var i=a.lanes;i&=e.pendingLanes,t|=i,a.lanes=t,cg(e,t)}}var Ms={readContext:Ma,use:$s,useCallback:sa,useContext:sa,useEffect:sa,useImperativeHandle:sa,useLayoutEffect:sa,useInsertionEffect:sa,useMemo:sa,useReducer:sa,useRef:sa,useState:sa,useDebugValue:sa,useDeferredValue:sa,useTransition:sa,useSyncExternalStore:sa,useId:sa,useHostTransitionStatus:sa,useFormState:sa,useActionState:sa,useOptimistic:sa,useMemoCache:sa,useCacheRefresh:sa,useEffectEvent:sa},Mx={readContext:Ma,use:$s,useCallback:function(e,a){return qa().memoizedState=[e,a===void 0?null:a],e},useContext:Ma,useEffect:Jh,useImperativeHandle:function(e,a,t){t=t!=null?t.concat([e]):null,ts(4194308,4,mx.bind(null,a,e),t)},useLayoutEffect:function(e,a){return ts(4194308,4,e,a)},useInsertionEffect:function(e,a){ts(4,2,e,a)},useMemo:function(e,a){var t=qa();a=a===void 0?null:a;var i=e();if(wr){Bi(!0);try{e()}finally{Bi(!1)}}return t.memoizedState=[i,a],i},useReducer:function(e,a,t){var i=qa();if(t!==void 0){var r=t(a);if(wr){Bi(!0);try{t(a)}finally{Bi(!1)}}}else r=a;return i.memoizedState=i.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},i.queue=e,e=e.dispatch=Yy.bind(null,ve,e),[i.memoizedState,e]},useRef:function(e){var a=qa();return e={current:e},a.memoizedState=e},useState:function(e){e=oc(e);var a=e.queue,t=kx.bind(null,ve,a);return a.dispatch=t,[e.memoizedState,t]},useDebugValue:yf,useDeferredValue:function(e,a){var t=qa();return wf(t,e,a)},useTransition:function(){var e=oc(!1);return e=yx.bind(null,ve,e.queue,!0,!1),qa().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,t){var i=ve,r=qa();if(ye){if(t===void 0)throw Error(R(407));t=t()}else{if(t=a(),Xe===null)throw Error(R(349));(Ie&127)!==0||ax(i,a,t)}r.memoizedState=t;var n={value:t,getSnapshot:a};return r.queue=n,Jh(ix.bind(null,i,n,e),[e]),i.flags|=2048,In(9,{destroy:void 0},tx.bind(null,i,n,t,a),null),t},useId:function(){var e=qa(),a=Xe.identifierPrefix;if(ye){var t=Kt,i=Qt;t=(i&~(1<<32-ut(i)-1)).toString(32)+t,a="_"+a+"R_"+t,t=As++,0<t&&(a+="H"+t.toString(32)),a+="_"}else t=Gy++,a="_"+a+"r_"+t.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:Lf,useFormState:Zh,useActionState:Zh,useOptimistic:function(e){var a=qa();a.memoizedState=a.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=t,a=Sf.bind(null,ve,!0,t),t.dispatch=a,[e,a]},useMemoCache:xf,useCacheRefresh:function(){return qa().memoizedState=Zy.bind(null,ve)},useEffectEvent:function(e){var a=qa(),t={impl:e};return a.memoizedState=t,function(){if((Ee&2)!==0)throw Error(R(440));return t.impl.apply(void 0,arguments)}}},Dx={readContext:Ma,use:$s,useCallback:xx,useContext:Ma,useEffect:bf,useImperativeHandle:gx,useInsertionEffect:px,useLayoutEffect:hx,useMemo:vx,useReducer:as,useRef:cx,useState:function(){return as(gi)},useDebugValue:yf,useDeferredValue:function(e,a){var t=ca();return bx(t,Ge.memoizedState,e,a)},useTransition:function(){var e=as(gi)[0],a=ca().memoizedState;return[typeof e=="boolean"?e:Ko(e),a]},useSyncExternalStore:ex,useId:Sx,useHostTransitionStatus:Lf,useFormState:Yh,useActionState:Yh,useOptimistic:function(e,a){var t=ca();return ox(t,Ge,e,a)},useMemoCache:xf,useCacheRefresh:Cx,useEffectEvent:fx},$y={readContext:Ma,use:$s,useCallback:xx,useContext:Ma,useEffect:bf,useImperativeHandle:gx,useInsertionEffect:px,useLayoutEffect:hx,useMemo:vx,useReducer:vd,useRef:cx,useState:function(){return vd(gi)},useDebugValue:yf,useDeferredValue:function(e,a){var t=ca();return Ge===null?wf(t,e,a):bx(t,Ge.memoizedState,e,a)},useTransition:function(){var e=vd(gi)[0],a=ca().memoizedState;return[typeof e=="boolean"?e:Ko(e),a]},useSyncExternalStore:ex,useId:Sx,useHostTransitionStatus:Lf,useFormState:$h,useActionState:$h,useOptimistic:function(e,a){var t=ca();return Ge!==null?ox(t,Ge,e,a):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:xf,useCacheRefresh:Cx,useEffectEvent:fx};function bd(e,a,t,i){a=e.memoizedState,t=t(i,a),t=t==null?a:Qe({},a,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var uc={enqueueSetState:function(e,a,t){e=e._reactInternals;var i=dt(),r=Ui(i);r.payload=a,t!=null&&(r.callback=t),a=qi(e,r,i),a!==null&&(Qa(a,e,i),xo(a,e,i))},enqueueReplaceState:function(e,a,t){e=e._reactInternals;var i=dt(),r=Ui(i);r.tag=1,r.payload=a,t!=null&&(r.callback=t),a=qi(e,r,i),a!==null&&(Qa(a,e,i),xo(a,e,i))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var t=dt(),i=Ui(t);i.tag=2,a!=null&&(i.callback=a),a=qi(e,i,t),a!==null&&(Qa(a,e,t),xo(a,e,t))}};function em(e,a,t,i,r,n,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,n,o):a.prototype&&a.prototype.isPureReactComponent?!Do(t,i)||!Do(r,n):!0}function am(e,a,t,i){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(t,i),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(t,i),a.state!==e&&uc.enqueueReplaceState(a,a.state,null)}function Lr(e,a){var t=a;if("ref"in a){t={};for(var i in a)i!=="ref"&&(t[i]=a[i])}if(e=e.defaultProps){t===a&&(t=Qe({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function Tx(e){vs(e)}function Ex(e){console.error(e)}function Bx(e){vs(e)}function Ds(e,a){try{var t=e.onUncaughtError;t(a.value,{componentStack:a.stack})}catch(i){setTimeout(function(){throw i})}}function tm(e,a,t){try{var i=e.onCaughtError;i(t.value,{componentStack:t.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function dc(e,a,t){return t=Ui(t),t.tag=3,t.payload={element:null},t.callback=function(){Ds(e,a)},t}function Rx(e){return e=Ui(e),e.tag=3,e}function Nx(e,a,t,i){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var n=i.value;e.payload=function(){return r(n)},e.callback=function(){tm(a,t,i)}}var o=t.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){tm(a,t,i),typeof r!="function"&&(Gi===null?Gi=new Set([this]):Gi.add(this));var l=i.stack;this.componentDidCatch(i.value,{componentStack:l!==null?l:""})})}function Jy(e,a,t,i,r){if(t.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(a=t.alternate,a!==null&&xr(a,t,r,!0),t=Ba.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Pa===null?Fs():t.alternate===null&&ua===0&&(ua=3),t.flags&=-257,t.flags|=65536,t.lanes=r,i===Ss?t.flags|=16384:(a=t.updateQueue,a===null?t.updateQueue=new Set([i]):a.add(i),Id(e,i,r)),!1;case 22:return t.flags|=65536,i===Ss?t.flags|=16384:(a=t.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([i])},t.updateQueue=a):(t=a.retryQueue,t===null?a.retryQueue=new Set([i]):t.add(i)),Id(e,i,r)),!1}throw Error(R(435,t.tag))}return Id(e,i,r),Fs(),!1}if(ye)return a=Ba.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=r,i!==$d&&(e=Error(R(422),{cause:i}),Eo(Lt(e,t)))):(i!==$d&&(a=Error(R(423),{cause:i}),Eo(Lt(a,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,i=Lt(i,t),r=dc(e.stateNode,i,r),xd(e,r),ua!==4&&(ua=2)),!1;var n=Error(R(520),{cause:i});if(n=Lt(n,t),Co===null?Co=[n]:Co.push(n),ua!==4&&(ua=2),a===null)return!0;i=Lt(i,t),t=a;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=dc(t.stateNode,i,e),xd(t,e),!1;case 1:if(a=t.type,n=t.stateNode,(t.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||n!==null&&typeof n.componentDidCatch=="function"&&(Gi===null||!Gi.has(n))))return t.flags|=65536,r&=-r,t.lanes|=r,r=Rx(r),Nx(r,e,t,i),xd(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var Cf=Error(R(461)),ma=!1;function xa(e,a,t,i){a.child=e===null?Qg(a,null,t,i):yr(a,e.child,t,i)}function im(e,a,t,i,r){t=t.render;var n=a.ref;if("ref"in i){var o={};for(var l in i)l!=="ref"&&(o[l]=i[l])}else o=i;return vr(a),i=pf(e,a,t,o,n,r),l=hf(),e!==null&&!ma?(mf(e,a,r),xi(e,a,r)):(ye&&l&&Ks(a),a.flags|=1,xa(e,a,i,r),a.child)}function rm(e,a,t,i,r){if(e===null){var n=t.type;return typeof n=="function"&&!rf(n)&&n.defaultProps===void 0&&t.compare===null?(a.tag=15,a.type=n,Px(e,a,n,i,r)):(e=$l(t.type,null,i,a,a.mode,r),e.ref=a.ref,e.return=a,a.child=e)}if(n=e.child,!If(e,r)){var o=n.memoizedProps;if(t=t.compare,t=t!==null?t:Do,t(o,i)&&e.ref===a.ref)return xi(e,a,r)}return a.flags|=1,e=ci(n,i),e.ref=a.ref,e.return=a,a.child=e}function Px(e,a,t,i,r){if(e!==null){var n=e.memoizedProps;if(Do(n,i)&&e.ref===a.ref)if(ma=!1,a.pendingProps=i=n,If(e,r))(e.flags&131072)!==0&&(ma=!0);else return a.lanes=e.lanes,xi(e,a,r)}return cc(e,a,t,i,r)}function zx(e,a,t,i){var r=i.children,n=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((a.flags&128)!==0){if(n=n!==null?n.baseLanes|t:t,e!==null){for(i=a.child=e.child,r=0;i!==null;)r=r|i.lanes|i.childLanes,i=i.sibling;i=r&~n}else i=0,a.child=null;return nm(e,a,n,t,i)}if((t&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&es(a,n!==null?n.cachePool:null),n!==null?Xh(a,n):rc(),Yg(a);else return i=a.lanes=536870912,nm(e,a,n!==null?n.baseLanes|t:t,t,i)}else n!==null?(es(a,n.cachePool),Xh(a,n),Vi(),a.memoizedState=null):(e!==null&&es(a,null),rc(),Vi());return xa(e,a,r,t),a.child}function wo(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function nm(e,a,t,i,r){var n=lf();return n=n===null?null:{parent:ha._currentValue,pool:n},a.memoizedState={baseLanes:t,cachePool:n},e!==null&&es(a,null),rc(),Yg(a),e!==null&&xr(e,a,i,!0),a.childLanes=r,null}function is(e,a){return a=au({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function om(e,a,t){return yr(a,e.child,null,t),e=is(a,a.pendingProps),e.flags|=2,rt(a),a.memoizedState=null,e}function ew(e,a,t){var i=a.pendingProps,r=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(ye){if(i.mode==="hidden")return e=is(a,i),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},wo(null,e);if(nc(a),(e=ea)?(e=zv(e,St),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Qi!==null?{id:Qt,overflow:Kt}:null,retryLane:536870912,hydrationErrors:null},t=qg(e),t.return=a,a.child=t,Ca=a,ea=null)):e=null,e===null)throw Ki(a);return a.lanes=536870912,null}return is(a,i)}var n=e.memoizedState;if(n!==null){var o=n.dehydrated;if(nc(a),r)if(a.flags&256)a.flags&=-257,a=om(e,a,t);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(R(558));else if(ma||xr(e,a,t,!1),r=(t&e.childLanes)!==0,ma||r){if(Zi.current===null){if(i=Xe,i!==null&&(o=fg(i,t),o!==0&&o!==n.retryLane))throw n.retryLane=o,Ar(e,o),Qa(i,e,o),Cf;Fs()}a=om(e,a,t)}else e=n.treeContext,ea=Ct(o.nextSibling),Ca=a,ye=!0,Hi=null,St=!1,e!==null&&Vg(a,e),a=is(a,i),a.flags|=134221824;return a}return e=ci(e.child,{mode:i.mode,children:i.children}),e.ref=a.ref,a.child=e,e.return=a,e}function Yr(e,a){var t=a.ref;if(t===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(R(284));(e===null||e.ref!==t)&&(a.flags|=4194816)}}function cc(e,a,t,i,r){return vr(a),t=pf(e,a,t,i,void 0,r),i=hf(),e!==null&&!ma?(mf(e,a,r),xi(e,a,r)):(ye&&i&&Ks(a),a.flags|=1,xa(e,a,t,r),a.child)}function lm(e,a,t,i,r,n){return vr(a),a.updateQueue=null,t=Jg(a,i,t,r),$g(e),i=hf(),e!==null&&!ma?(mf(e,a,n),xi(e,a,n)):(ye&&i&&Ks(a),a.flags|=1,xa(e,a,t,n),a.child)}function sm(e,a,t,i,r){if(vr(a),a.stateNode===null){var n=un,o=t.contextType;typeof o=="object"&&o!==null&&(n=Ma(o)),n=new t(i,n),a.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=uc,a.stateNode=n,n._reactInternals=a,n=a.stateNode,n.props=i,n.state=a.memoizedState,n.refs={},uf(a),o=t.contextType,n.context=typeof o=="object"&&o!==null?Ma(o):un,n.state=a.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(bd(a,t,o,i),n.state=a.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof n.getSnapshotBeforeUpdate=="function"||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(o=n.state,typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount(),o!==n.state&&uc.enqueueReplaceState(n,n.state,null),bo(a,i,n,r),vo(),n.state=a.memoizedState),typeof n.componentDidMount=="function"&&(a.flags|=4194308),i=!0}else if(e===null){n=a.stateNode;var l=a.memoizedProps,s=Lr(t,l);n.props=s;var c=n.context,u=t.contextType;o=un,typeof u=="object"&&u!==null&&(o=Ma(u));var d=t.getDerivedStateFromProps;u=typeof d=="function"||typeof n.getSnapshotBeforeUpdate=="function",l=a.pendingProps!==l,u||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(l||c!==o)&&am(a,n,i,o),Ti=!1;var f=a.memoizedState;n.state=f,bo(a,i,n,r),vo(),c=a.memoizedState,l||f!==c||Ti?(typeof d=="function"&&(bd(a,t,d,i),c=a.memoizedState),(s=Ti||em(a,t,s,i,f,c,o))?(u||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount()),typeof n.componentDidMount=="function"&&(a.flags|=4194308)):(typeof n.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=i,a.memoizedState=c),n.props=i,n.state=c,n.context=o,i=s):(typeof n.componentDidMount=="function"&&(a.flags|=4194308),i=!1)}else{n=a.stateNode,tc(e,a),o=a.memoizedProps,u=Lr(t,o),n.props=u,d=a.pendingProps,f=n.context,c=t.contextType,s=un,typeof c=="object"&&c!==null&&(s=Ma(c)),l=t.getDerivedStateFromProps,(c=typeof l=="function"||typeof n.getSnapshotBeforeUpdate=="function")||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(o!==d||f!==s)&&am(a,n,i,s),Ti=!1,f=a.memoizedState,n.state=f,bo(a,i,n,r),vo();var p=a.memoizedState;o!==d||f!==p||Ti||e!==null&&e.dependencies!==null&&Ls(e.dependencies)?(typeof l=="function"&&(bd(a,t,l,i),p=a.memoizedState),(u=Ti||em(a,t,u,i,f,p,s)||e!==null&&e.dependencies!==null&&Ls(e.dependencies))?(c||typeof n.UNSAFE_componentWillUpdate!="function"&&typeof n.componentWillUpdate!="function"||(typeof n.componentWillUpdate=="function"&&n.componentWillUpdate(i,p,s),typeof n.UNSAFE_componentWillUpdate=="function"&&n.UNSAFE_componentWillUpdate(i,p,s)),typeof n.componentDidUpdate=="function"&&(a.flags|=4),typeof n.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof n.componentDidUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(a.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(a.flags|=1024),a.memoizedProps=i,a.memoizedState=p),n.props=i,n.state=p,n.context=s,i=u):(typeof n.componentDidUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(a.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(a.flags|=1024),i=!1)}return n=i,Yr(e,a),i=(a.flags&128)!==0,n||i?(n=a.stateNode,t=i&&typeof t.getDerivedStateFromError!="function"?null:n.render(),a.flags|=1,e!==null&&i?(a.child=yr(a,e.child,null,r),a.child=yr(a,null,t,r)):xa(e,a,t,r),a.memoizedState=n.state,e=a.child):e=xi(e,a,r),e}function um(e,a,t,i){return gr(),a.flags|=256,xa(e,a,t,i),a.child}var fc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function pc(e){return{baseLanes:e,cachePool:jg()}}function hc(e,a,t){return e=e!==null?e.childLanes&~t:0,a&&(e|=ot),e}function Fx(e,a,t){var i=a.pendingProps,r=!1,n=(a.flags&128)!==0,o;if((o=n)||(o=e!==null&&e.memoizedState===null?!1:(Ta.current&2)!==0),o&&(r=!0,a.flags&=-129),o=(a.flags&32)!==0,a.flags&=-33,e===null){if(ye){if(r?_i(a):Vi(),(e=ea)?(e=zv(e,St),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Qi!==null?{id:Qt,overflow:Kt}:null,retryLane:536870912,hydrationErrors:null},t=qg(e),t.return=a,a.child=t,Ca=a,ea=null)):e=null,e===null)throw Ki(a);return Of(e)?a.lanes=32:a.lanes=536870912,null}return n=i.children,i=i.fallback,r?(Vi(),r=a.mode,n=au({mode:"hidden",children:n},r),i=fr(i,r,t,null),n.return=a,i.return=a,n.sibling=i,a.child=n,i=a.child,i.memoizedState=pc(t),i.childLanes=hc(e,o,t),a.memoizedState=fc,wo(null,i)):(_i(a),kf(a,n))}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(s!==null)return aw(e,a,n,o,i,s,l,t)}return r?(Vi(),r=i.fallback,n=a.mode,l=e.child,s=l.sibling,i=ci(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&1206910976,s!==null?r=ci(s,r):(r=fr(r,n,t,null),r.flags|=2),r.return=a,i.return=a,i.sibling=r,a.child=i,wo(null,i),i=a.child,r=e.child.memoizedState,r===null?r=pc(t):(n=r.cachePool,n!==null?(l=ha._currentValue,n=n.parent!==l?{parent:l,pool:l}:n):n=jg(),r={baseLanes:r.baseLanes|t,cachePool:n}),i.memoizedState=r,i.childLanes=hc(e,o,t),a.memoizedState=fc,wo(e.child,i)):(_i(a),t=e.child,e=t.sibling,t=ci(t,{mode:"visible",children:i.children}),t.return=a,t.sibling=null,e!==null&&(o=a.deletions,o===null?(a.deletions=[e],a.flags|=16):o.push(e)),a.child=t,a.memoizedState=null,t)}function kf(e,a){return a=au({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function au(e,a){return e=Xa(22,e,null,a),e.lanes=0,e}function Ol(e,a,t){return yr(a,e.child,null,t),e=kf(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function aw(e,a,t,i,r,n,o,l){if(t)return a.flags&256?(_i(a),a.flags&=-257,Ol(e,a,l)):a.memoizedState!==null?(Vi(),a.child=e.child,a.flags|=128,null):(Vi(),n=r.fallback,o=a.mode,r=au({mode:"visible",children:r.children},o),n=fr(n,o,l,null),n.flags|=2,r.return=a,n.return=a,r.sibling=n,a.child=r,yr(a,e.child,null,l),r=a.child,r.memoizedState=pc(l),r.childLanes=hc(e,i,l),a.memoizedState=fc,wo(null,r));if(_i(a),Of(n)){if(i=n.nextSibling&&n.nextSibling.dataset,i)var s=i.dgst;return i=s,i!==""&&(r=Error(R(419)),r.stack="",r.digest=i,Eo({value:r,source:null,stack:null})),Ol(e,a,l)}if(ma||xr(e,a,l,!1),i=(l&e.childLanes)!==0,ma||i){if(Zi.current!==null)return Ol(e,a,l);if(i=Xe,i!==null&&(r=fg(i,l),r!==0&&r!==o.retryLane))throw o.retryLane=r,Ar(e,r),Qa(i,e,r),Cf;return Hc(n)||Fs(),Ol(e,a,l)}return Hc(n)?(a.flags|=192,a.child=e.child,null):(e=o.treeContext,ea=Ct(n.nextSibling),Ca=a,ye=!0,Hi=null,St=!1,e!==null&&Vg(a,e),a=kf(a,r.children),a.flags|=134221824,a)}function dm(e,a,t){e.lanes|=a;var i=e.alternate;i!==null&&(i.lanes|=a),Jl(e.return,a,t)}function cm(e){for(var a=null;e!==null;){var t=e.alternate;t!==null&&ks(t)===null&&(a=e),e=e.sibling}return a}function Hl(e,a,t,i,r,n){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r,treeForkCount:n}:(o.isBackwards=a,o.rendering=null,o.renderingStartTime=0,o.last=i,o.tail=t,o.tailMode=r,o.treeForkCount=n)}function yd(e){var a=e.child;for(e.child=null;a!==null;){var t=a.sibling;a.sibling=e.child,e.child=a,a=t}}function mc(e,a,t){var i=a.pendingProps,r=i.revealOrder,n=i.tail;i=i.children;var o=Ta.current;if(a.flags&128)return Ro(a,o),null;var l=(o&2)!==0;if(l?(o=o&1|2,a.flags|=128):o&=1,Ro(a,o),r==="backwards"&&e!==null?(yd(e),xa(e,a,i,t),yd(e)):xa(e,a,i,t),i=ye?To:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&dm(e,t,a);else if(e.tag===19)dm(e,t,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=cm(a.child),t===null?(r=a.child,a.child=null):(r=t.sibling,t.sibling=null,yd(a)),Hl(a,!0,r,null,n,i);break;case"unstable_legacy-backwards":for(t=null,r=a.child,a.child=null;r!==null;){if(e=r.alternate,e!==null&&ks(e)===null){a.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}Hl(a,!0,t,null,n,i);break;case"together":Hl(a,!1,null,null,void 0,i);break;case"independent":a.memoizedState=null;break;default:t=cm(a.child),t===null?(r=a.child,a.child=null):(r=t.sibling,t.sibling=null),Hl(a,!1,r,t,n,i)}return a.child}function fm(e,a,t){var i=a.pendingProps;return Ni(a,a.type,i.value),xa(e,a,i.children,t),a.child}function xi(e,a,t){if(e!==null&&(a.dependencies=e.dependencies),$i|=a.lanes,(t&a.childLanes)===0)if(e!==null){if(xr(e,a,t,!1),(t&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(R(153));if(a.child!==null){for(e=a.child,t=ci(e,e.pendingProps),a.child=t,t.return=a;e.sibling!==null;)e=e.sibling,t=t.sibling=ci(e,e.pendingProps),t.return=a;t.sibling=null}return a.child}function If(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&Ls(e)))}function tw(e,a,t){switch(a.tag){case 3:hs(a,a.stateNode.containerInfo),Ni(a,ha,e.memoizedState.cache),gr();break;case 27:case 5:_d(a);break;case 4:hs(a,a.stateNode.containerInfo);break;case 10:Ni(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,nc(a),null;break;case 13:var i=a.memoizedState;if(i!==null){if(i.dehydrated!==null)return _i(a),a.flags|=128,null;i=xr(e,a,t,!1);var r=a.child.childLanes;return i||(t&r)!==0?Fx(e,a,t):(_i(a),e=xi(e,a,t),e!==null?e.sibling:null)}_i(a);break;case 19:if(a.flags&128)return mc(e,a,t);if(r=(e.flags&128)!==0,i=(t&a.childLanes)!==0,i||(xr(e,a,t,!1),i=(t&a.childLanes)!==0),r){if(i)return mc(e,a,t);a.flags|=128}if(r=a.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ro(a,Ta.current),i)break;return null;case 22:return a.lanes=0,zx(e,a,t,a.pendingProps);case 24:Ni(a,ha,e.memoizedState.cache)}return xi(e,a,t)}function Ox(e,a,t){if(e!==null)if(e.memoizedProps!==a.pendingProps)ma=!0;else{if(!If(e,t)&&(a.flags&128)===0)return ma=!1,tw(e,a,t);ma=(e.flags&131072)!==0}else ma=!1,ye&&(a.flags&1048576)!==0&&_g(a,To,a.index);switch(a.lanes=0,a.tag){case 16:e:{var i=a.pendingProps;if(e=lr(a.elementType),a.type=e,typeof e=="function")rf(e)?(i=Lr(e,i),a.tag=1,a=sm(null,a,e,i,t)):(a.tag=0,a=cc(null,a,e,i,t));else{if(e!=null){var r=e.$$typeof;if(r===Gc){a.tag=11,a=im(null,a,e,i,t);break e}else if(r===jc){a.tag=14,a=rm(null,a,e,i,t);break e}else if(r===Wt){a.tag=10,a.type=e,a=fm(null,a,t);break e}}throw a=Ud(e)||e,Error(R(306,a,""))}}return a;case 0:return cc(e,a,a.type,a.pendingProps,t);case 1:return i=a.type,r=Lr(i,a.pendingProps),sm(e,a,i,r,t);case 3:e:{if(hs(a,a.stateNode.containerInfo),e===null)throw Error(R(387));i=a.pendingProps;var n=a.memoizedState;r=n.element,tc(e,a),bo(a,i,null,t);var o=a.memoizedState;if(i=o.cache,Ni(a,ha,i),i!==n.cache&&ec(a,[ha],t,!0),vo(),i=o.element,n.isDehydrated)if(n={element:i,isDehydrated:!1,cache:o.cache},a.updateQueue.baseState=n,a.memoizedState=n,a.flags&256){a=um(e,a,i,t);break e}else if(i!==r){r=Lt(Error(R(424)),a),Eo(r),a=um(e,a,i,t);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(ea=Ct(e.firstChild),Ca=a,ye=!0,Hi=null,St=!0,t=Qg(a,null,i,t),a.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(gr(),i===r){a=xi(e,a,t);break e}xa(e,a,i,t)}a=a.child}return a;case 26:return Yr(e,a),e===null?(t=Hm(a.type,null,a.pendingProps,null))?a.memoizedState=t:ye||(a.stateNode=Av(a.type,a.pendingProps,Oi.current,a)):a.memoizedState=Hm(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return _d(a),e===null&&ye&&(i=a.stateNode=Fv(a.type,a.pendingProps,Oi.current),Ca=a,St=!0,r=ea,er(a.type)?(Uc=r,ea=Ct(i.firstChild)):ea=r),xa(e,a,a.pendingProps.children,t),Yr(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&ye&&((r=i=ea)&&(i=Qw(i,a.type,a.pendingProps,St),i!==null?(a.stateNode=i,Ca=a,ea=Ct(i.firstChild),St=!1,r=!0):r=!1),r||Ki(a)),_d(a),r=a.type,n=a.pendingProps,o=e!==null?e.memoizedProps:null,i=n.children,zc(r,n)?i=null:o!==null&&zc(r,o)&&(a.flags|=32),a.memoizedState!==null&&(r=pf(e,a,jy,null,null,t),Rn._currentValue=r),Yr(e,a),xa(e,a,i,t),a.child;case 6:return e===null&&ye&&((e=t=ea)&&(t=Kw(t,a.pendingProps,St),t!==null?(a.stateNode=t,Ca=a,ea=null,e=!0):e=!1),e||Ki(a)),null;case 13:return Fx(e,a,t);case 4:return hs(a,a.stateNode.containerInfo),i=a.pendingProps,e===null?a.child=yr(a,null,i,t):xa(e,a,i,t),a.child;case 11:return im(e,a,a.type,a.pendingProps,t);case 7:return i=a.pendingProps,Yr(e,a),xa(e,a,i,t),a.child;case 8:return xa(e,a,a.pendingProps.children,t),a.child;case 12:return xa(e,a,a.pendingProps.children,t),a.child;case 10:return fm(e,a,t);case 9:return r=a.type._context,i=a.pendingProps.children,vr(a),r=Ma(r),i=i(r),a.flags|=1,xa(e,a,i,t),a.child;case 14:return rm(e,a,a.type,a.pendingProps,t);case 15:return Px(e,a,a.type,a.pendingProps,t);case 19:return mc(e,a,t);case 31:return ew(e,a,t);case 22:return zx(e,a,t,a.pendingProps);case 24:return vr(a),i=Ma(ha),e===null?(r=lf(),r===null&&(r=Xe,n=of(),r.pooledCache=n,n.refCount++,n!==null&&(r.pooledCacheLanes|=t),r=n),a.memoizedState={parent:i,cache:r},uf(a),Ni(a,ha,r)):((e.lanes&t)!==0&&(tc(e,a),bo(a,null,null,t),vo()),r=e.memoizedState,n=a.memoizedState,r.parent!==i?(r={parent:i,cache:i},a.memoizedState=r,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=r),Ni(a,ha,i)):(i=n.cache,Ni(a,ha,i),i!==r.cache&&ec(a,[ha],t,!0))),xa(e,a,a.pendingProps.children,t),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=a.pendingProps,i.name!=null&&i.name!=="auto"?a.flags|=e===null?18882560:18874368:ye&&Ks(a),e!==null&&e.memoizedProps.name!==i.name?a.flags|=4194816:Yr(e,a),xa(e,a,i.children,t),a.child;case 29:throw a.pendingProps}throw Error(R(156,a.tag))}function si(e){e.flags|=4}function wd(e,a,t,i,r){var n;if((n=(e.mode&32)!==0)&&(n=t===null?_m(a,i):_m(a,i)&&(i.src!==t.src||i.srcSet!==t.srcSet)),n){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(pv())e.flags|=8192;else throw hr=Ss,sf}else e.flags&=-16777217}function pm(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!qv(a))if(pv())e.flags|=8192;else throw hr=Ss,sf}function Ul(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?ug():536870912,e.lanes|=a,An|=a)}function io(e,a){if(!ye)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(a=e.tail,t=null;a!==null;)a.alternate!==null&&(t=a),a=a.sibling;t===null?e.tail=null:t.sibling=null}}function Je(e){var a=e.alternate!==null&&e.alternate.child===e.child,t=0,i=0;if(a)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&1206910976,i|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=i,e.childLanes=t,a}function iw(e,a,t){var i=a.pendingProps;switch(nf(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(a),null;case 1:return Je(a),null;case 3:return t=a.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),a.memoizedState.cache!==i&&(a.flags|=2048),fi(ha),Sn(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Kr(a)?si(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,gd())),Je(a),null;case 26:var r=a.type,n=a.memoizedState;return e===null?(si(a),n!==null?(Je(a),pm(a,n)):(Je(a),wd(a,r,null,i,t))):n?n!==e.memoizedState?(si(a),Je(a),pm(a,n)):(Je(a),a.flags&=-16777217):(e=e.memoizedProps,e!==i&&si(a),Je(a),wd(a,r,e,i,t)),null;case 27:if(ms(a),t=Oi.current,r=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==i&&si(a);else{if(!i){if(a.stateNode===null)throw Error(R(166));return Je(a),a.subtreeFlags&=-33554433,null}e=Zt.current,Kr(a)?Uh(a,e):(e=Fv(r,i,t),a.stateNode=e,si(a))}return Je(a),a.subtreeFlags&=-33554433,null;case 5:if(ms(a),r=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==i&&si(a);else{if(!i){if(a.stateNode===null)throw Error(R(166));return Je(a),a.subtreeFlags&=-33554433,null}if(n=Zt.current,Kr(a))Uh(a,n);else{var o=Fo(Oi.current);switch(n){case 1:n=o.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:n=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":n=o.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":n=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild);break;case"select":n=typeof i.is=="string"?o.createElement("select",{is:i.is}):o.createElement("select"),i.multiple?n.multiple=!0:i.size&&(n.size=i.size);break;default:n=typeof i.is=="string"?o.createElement(r,{is:i.is}):o.createElement(r)}}n[Aa]=a,n[Za]=i;e:for(o=a.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===a)break e;for(;o.sibling===null;){if(o.return===null||o.return===a)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}a.stateNode=n;e:switch(Ea(n,r,i),r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&si(a)}}return Je(a),a.subtreeFlags&=-33554433,wd(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,t),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==i&&si(a);else{if(typeof i!="string"&&a.stateNode===null)throw Error(R(166));if(e=Oi.current,Kr(a)){if(e=a.stateNode,t=a.memoizedProps,i=null,r=Ca,r!==null)switch(r.tag){case 27:case 5:i=r.memoizedProps}e[Aa]=a,e=!!(e.nodeValue===t||i!==null&&i.suppressHydrationWarning===!0||kv(e.nodeValue,t)),e||Ki(a,!0)}else e=Fo(e).createTextNode(i),e[Aa]=a,a.stateNode=e}return Je(a),null;case 31:if(t=a.memoizedState,e===null||e.memoizedState!==null){if(i=Kr(a),t!==null){if(e===null){if(!i)throw Error(R(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(R(557));e[Aa]=a}else gr(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Je(a),e=!1}else t=gd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return a.flags&256?(rt(a),a):(rt(a),null);if((a.flags&128)!==0)throw Error(R(558))}return Je(a),null;case 13:if(i=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Kr(a),i!==null&&i.dehydrated!==null){if(e===null){if(!r)throw Error(R(318));if(r=a.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(R(317));r[Aa]=a}else gr(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Je(a),r=!1}else r=gd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return a.flags&256?(rt(a),a):(rt(a),null)}return rt(a),(a.flags&128)!==0?(a.lanes=t,a):(t=i!==null,e=e!==null&&e.memoizedState!==null,t&&(i=a.child,r=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(r=i.alternate.memoizedState.cachePool.pool),n=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(n=i.memoizedState.cachePool.pool),n!==r&&(i.flags|=2048)),t!==e&&t&&(a.child.flags|=8192),Ul(a,a.updateQueue),Je(a),null);case 4:return Sn(),e===null&&Pf(a.stateNode.containerInfo),a.flags|=67108864,Je(a),null;case 10:return fi(a.type),Je(a),null;case 19:if(cf(a),i=a.memoizedState,i===null)return Je(a),null;if(r=(a.flags&128)!==0,n=i.rendering,n===null)if(r)io(i,!1);else{if(ua!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(n=ks(e),n!==null){for(a.flags|=128,io(i,!1),e=n.updateQueue,a.updateQueue=e,Ul(a,e),a.subtreeFlags=0,e=t,t=a.child;t!==null;)Ug(t,e),t=t.sibling;return Ro(a,Ta.current&1|2),ye&&ui(a,i.treeForkCount),a.child}e=e.sibling}i.tail!==null&&lt()>Ps&&(a.flags|=128,r=!0,io(i,!1),a.lanes=4194304)}else{if(!r)if(e=ks(n),e!==null){if(a.flags|=128,r=!0,e=e.updateQueue,a.updateQueue=e,Ul(a,e),io(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!n.alternate&&!ye)return Je(a),null}else 2*lt()-i.renderingStartTime>Ps&&t!==536870912&&(a.flags|=128,r=!0,io(i,!1),a.lanes=4194304);i.isBackwards?(n.sibling=a.child,a.child=n):(e=i.last,e!==null?e.sibling=n:a.child=n,i.last=n)}if(i.tail!==null){e=i.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=lt(),e.sibling=null,n=Ta.current,n=r?n&1|2:n&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!t||ye?Ro(a,n):(t=n,aa(Ba,a),aa(Ta,t),Pa===null&&(Pa=a)),ye&&ui(a,i.treeForkCount),e}return Je(a),null;case 22:case 23:return rt(a),df(),i=a.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(a.flags|=8192):i&&(a.flags|=8192),i?(t&536870912)!==0&&(a.flags&128)===0&&(Je(a),a.subtreeFlags&6&&(a.flags|=8192)):Je(a),t=a.updateQueue,t!==null&&Ul(a,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==t&&(a.flags|=2048),e!==null&&Da(pr),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),a.memoizedState.cache!==t&&(a.flags|=2048),fi(ha),Je(a),null;case 25:return null;case 30:return a.flags|=33554432,Je(a),null}throw Error(R(156,a.tag))}function rw(e,a){switch(nf(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return fi(ha),Sn(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return ms(a),null;case 31:if(a.memoizedState!==null){if(rt(a),a.alternate===null)throw Error(R(340));gr()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(rt(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(R(340));gr()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return cf(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return Sn(),null;case 10:return fi(a.type),null;case 22:case 23:return rt(a),df(),e!==null&&Da(pr),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return fi(ha),null;case 25:return null;default:return null}}function Hx(e,a){switch(nf(a),a.tag){case 3:fi(ha),Sn();break;case 26:case 27:case 5:ms(a);break;case 4:Sn();break;case 31:a.memoizedState!==null&&rt(a);break;case 13:rt(a);break;case 19:cf(a);break;case 10:fi(a.type);break;case 22:case 23:rt(a),df(),e!==null&&Da(pr);break;case 24:fi(ha)}}function Zo(e,a){try{var t=a.updateQueue,i=t!==null?t.lastEffect:null;if(i!==null){var r=i.next;t=r;do{if((t.tag&e)===e){i=void 0;var n=t.create,o=t.inst;i=n(),o.destroy=i}t=t.next}while(t!==r)}}catch(l){_e(a,a.return,l)}}function Yi(e,a,t){try{var i=a.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var n=r.next;i=n;do{if((i.tag&e)===e){var o=i.inst,l=o.destroy;if(l!==void 0){o.destroy=void 0,r=a;var s=t,c=l;try{c()}catch(u){_e(r,s,u)}}}i=i.next}while(i!==n)}}catch(u){_e(a,a.return,u)}}function Ux(e){var a=e.updateQueue;if(a!==null){var t=e.stateNode;try{Zg(a,t)}catch(i){_e(e,e.return,i)}}}function qx(e,a,t){t.props=Lr(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(i){_e(e,a,i)}}function Gt(e,a){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var r=e.stateNode,n=hi(e.memoizedProps,r);(r.ref===null||r.ref.name!==n)&&(r.ref=Ev(n)),i=r.ref;break;case 7:if(e.stateNode===null){var o=new ft(e);Ka(e.child,!1,Ww,o,void 0,void 0),e.stateNode=o}i=e.stateNode;break;default:i=e.stateNode}typeof t=="function"?e.refCleanup=t(i):t.current=i}}catch(l){_e(e,a,l)}}function Ia(e,a){var t=e.ref,i=e.refCleanup;if(t!==null)if(typeof i=="function")try{i()}catch(r){_e(e,a,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){_e(e,a,r)}else t.current=null}function Ts(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var t=0;t<a.length;t++)Pv(e.stateNode,a[t])}function hm(e){for(var a=e.return;a!==null&&(Mf(a)&&Pv(e.stateNode,a.stateNode),!Af(a));)a=a.return}function Lo(e){for(var a=e.return;a!==null&&(Mf(a)&&Xw(e.stateNode,a.stateNode),!Af(a));)a=a.return}function Af(e){return e.tag===5||e.tag===3||e.tag===27}function Mf(e){return e&&e.tag===7&&e.stateNode!==null}function gc(e){var a=e.type,t=e.memoizedProps,i=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":t.autoFocus&&i.focus();break e;case"img":t.src?i.src=t.src:t.srcSet&&(i.srcset=t.srcSet)}}catch(r){_e(e,e.return,r)}}function Ld(e,a,t){try{var i=e.stateNode;Mw(i,e.type,t,a),i[Za]=a}catch(r){_e(e,e.return,r)}}function _x(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&er(e.type)||e.tag===4}function Sd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||_x(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&er(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function xc(e,a,t,i){var r=e.tag;if(r===5||r===6)r=e.stateNode,a?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,a):(a=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.appendChild(r),t=t._reactRootContainer,t!=null||a.onclick!==null||(a.onclick=Xt)),Ts(e,i),Ae=!0;else if(r!==4&&(r===27&&(Ts(e,i),i=null,er(e.type)&&(t=e.stateNode,a=null)),e=e.child,e!==null))for(xc(e,a,t,i),e=e.sibling;e!==null;)xc(e,a,t,i),e=e.sibling}function Es(e,a,t,i){var r=e.tag;if(r===5||r===6)r=e.stateNode,a?t.insertBefore(r,a):t.appendChild(r),Ts(e,i),Ae=!0;else if(r!==4&&(r===27&&(Ts(e,i),i=null,er(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(Es(e,a,t,i),e=e.sibling;e!==null;)Es(e,a,t,i),e=e.sibling}function Vx(e){var a=e.stateNode,t=e.memoizedProps;try{for(var i=e.type,r=a.attributes;r.length;)a.removeAttributeNode(r[0]);Ea(a,i,t),a[Aa]=e,a[Za]=t}catch(n){_e(e,e.return,n)}}var Bs=!1,nt=null;function mm(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Bs=!0)}var jt=null;function gm(){var e=jt;return jt=null,e}var Wa=0;function Hn(e,a,t,i,r){return Wa=0,Gx(e.child,a,t,i,r)}function Gx(e,a,t,i,r){for(var n=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(i!==null){var l=Fc(o);i.push(l),l.view&&(n=!0)}else n||Fc(o).view&&(n=!0);Bs=!0,Mv(o,Wa===0?a:a+"_"+Wa,t),Wa++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||Gx(e.child,a,t,i,r)&&(n=!0));e=e.sibling}return n}function $t(e,a){for(;e!==null;)e.tag===5?Dv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||$t(e.child,a)),e=e.sibling}function rs(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(rs(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(R(544));var t=a.name;a=yi(a.default,a.share),a!=="none"&&(Hn(e,t,a,null,!1)||$t(e.child,!1))}e=e.sibling}}function vc(e,a){if(e.tag===30){var t=e.stateNode,i=e.memoizedProps,r=hi(i,t),n=yi(i.default,t.paired?i.share:i.enter);n!=="none"?Hn(e,r,n,null,!1)?(rs(e),t.paired||a||Mn(e,i.onEnter)):$t(e.child,!1):rs(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)vc(e,a),e=e.sibling;else rs(e)}function bc(e){if(nt!==null&&nt.size!==0){var a=nt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,i=t.name;if(i!=null&&i!=="auto"){var r=a.get(i);if(r!==void 0){var n=yi(t.default,t.share);if(n!=="none"&&(Hn(e,i,n,null,!1)?(n=e.stateNode,r.paired=n,n.paired=r,Mn(e,t.onShare)):$t(e.child,!1)),a.delete(i),a.size===0)break}}}bc(e)}e=e.sibling}}}function yc(e){if(e.tag===30){var a=e.memoizedProps,t=hi(a,e.stateNode),i=nt!==null?nt.get(t):void 0,r=yi(a.default,i!==void 0?a.share:a.exit);r!=="none"&&(Hn(e,t,r,null,!1)?i!==void 0?(r=e.stateNode,i.paired=r,r.paired=i,nt.delete(t),Mn(e,a.onShare)):Mn(e,a.onExit):$t(e.child,!1)),nt!==null&&bc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)yc(e),e=e.sibling;else nt!==null&&bc(e)}function jx(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,t=hi(a,e.stateNode);a=yi(a.default,a.update),e.flags&=-5,a!=="none"&&Hn(e,t,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&jx(e);e=e.sibling}}function wc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,$t(e.child,!1))}wc(e)}e=e.sibling}}function ns(e){if(e.tag===30)e.stateNode.paired=null,$t(e.child,!1),wc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ns(e),e=e.sibling;else wc(e)}function Wx(e){for(e=e.child;e!==null;)e.tag===30?$t(e.child,!1):(e.subtreeFlags&33554432)!==0&&Wx(e),e=e.sibling}function Df(e,a,t,i,r,n,o){for(var l=!1;a!==null;){if(a.tag===5){var s=a.stateNode;if(n!==null&&Wa<n.length){var c=n[Wa],u=Fc(s);(c.view||u.view)&&(l=!0);var d;if(d=(e.flags&4)===0)if(u.clip)d=!0;else{d=c.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}d&&(e.flags|=4),u.abs?u=!c.abs:(c=c.rect,u=u.rect,u=c.height!==u.height||c.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Mv(s,Wa===0?t:t+"_"+Wa,r),l&&(e.flags&4)!==0||(jt===null&&(jt=[]),jt.push(s,Wa===0?i:i+"_"+Wa,a.memoizedProps)),Wa++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&o?e.flags|=a.flags&32:Df(e,a.child,t,i,r,n,o)&&(l=!0));a=a.sibling}return l}function Xx(e,a){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,i=e.stateNode,r=hi(t,i),n=yi(t.default,t.update);if(a){i=i.clones;var o=i===null?null:i.map(Nw)}else o=e.memoizedState,e.memoizedState=null;i=e;var l=e.child;Wa=0,r=Df(i,l,r,r,n,o,!1),(e.flags&4)!==0&&r&&(a||Mn(e,t.onUpdate))}else(e.subtreeFlags&33554432)!==0&&Xx(e,a);e=e.sibling}}var wa=!1,ze=!1,qt=!1,Cd=!1,xm=typeof WeakSet=="function"?WeakSet:Set,La=null,_t=!1,fo=!1,Rs=!1,Lc=!1;function nw(e,a,t){if(e=e.containerInfo,Nc=Nn,e=Bg(e),ef(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var r=i.getSelection&&i.getSelection();if(r&&r.rangeCount!==0){i=r.anchorNode;var n=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{i.nodeType,o.nodeType}catch{i=null;break e}var l=0,s=-1,c=-1,u=0,d=0,f=e,p=null;a:for(;;){for(var b;f!==i||n!==0&&f.nodeType!==3||(s=l+n),f!==o||r!==0&&f.nodeType!==3||(c=l+r),f.nodeType===3&&(l+=f.nodeValue.length),(b=f.firstChild)!==null;)p=f,f=b;for(;;){if(f===e)break a;if(p===i&&++u===n&&(s=l),p===o&&++d===r&&(c=l),(b=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=b}i=s===-1||c===-1?null:{start:s,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(Pc={focusedElem:e,selectionRange:i},Nn=!1,t=(t&335544064)===t,La=a,a=t?9270:1024;La!==null;){if(e=La,t&&(i=e.deletions,i!==null))for(n=0;n<i.length;n++)t&&yc(i[n]);if(e.alternate===null&&(e.flags&2)!==0)t&&mm(e),ql(t);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&t&&yc(i),ql(t);continue}else if(i!==null&&i.memoizedState!==null){t&&mm(e),ql(t);continue}}i=e.child,(e.subtreeFlags&a)!==0&&i!==null?(i.return=e,La=i):(t&&jx(e),ql(t))}}nt=null}function ql(e){for(;La!==null;){var a=La,t=e,i=a.alternate,r=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((r&1024)!==0&&i!==null){t=void 0,r=i.memoizedProps,i=i.memoizedState;var n=a.stateNode;try{var o=Lr(a.type,r);t=n.getSnapshotBeforeUpdate(o,i),n.__reactInternalSnapshotBeforeUpdate=t}catch(l){_e(a,a.return,l)}}break;case 3:if((r&1024)!==0){if(i=a.stateNode.containerInfo,t=i.nodeType,t===9)Oc(i);else if(t===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Oc(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&i!==null&&(t=hi(i.memoizedProps,i.stateNode),r=a.memoizedProps,r=yi(r.default,r.update),r!=="none"&&Hn(i,t,r,i.memoizedState=[],!0));break;default:if((r&1024)!==0)throw Error(R(163))}if(i=a.sibling,i!==null){i.return=a.return,La=i;break}La=a.return}}function Qx(e,a,t){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Vt(e,t),i&4&&Zo(5,t);break;case 1:if(Vt(e,t),i&4)if(e=t.stateNode,a===null)try{e.componentDidMount()}catch(o){_e(t,t.return,o)}else{var r=Lr(t.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(r,a,e.__reactInternalSnapshotBeforeUpdate)}catch(o){_e(t,t.return,o)}}i&64&&Ux(t),i&512&&Gt(t,t.return);break;case 3:if(Vt(e,t),i&64&&(e=t.updateQueue,e!==null)){if(a=null,t.child!==null)switch(t.child.tag){case 27:case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}try{Zg(e,a)}catch(o){_e(t,t.return,o)}}break;case 27:a===null&&i&4&&Vx(t);case 26:case 5:Vt(e,t),a===null&&i&4&&gc(t),i&512&&Gt(t,t.return);break;case 12:Vt(e,t);break;case 31:Vt(e,t),i&4&&$x(e,t);break;case 13:Vt(e,t),i&4&&Jx(e,t),i&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=xw.bind(null,t),Zw(e,t))));break;case 22:if(i=t.memoizedState!==null||wa,!i){var n=a!==null&&a.memoizedState!==null||ze;a=wa,r=ze,wa=i,(ze=n)&&!r?(i=2,(t.subtreeFlags&8772)!==0&&(i|=1),At(e,t,i)):Vt(e,t),wa=a,ze=r}break;case 30:Vt(e,t),i&512&&Gt(t,t.return);break;case 7:i&512&&Gt(t,t.return);default:Vt(e,t)}}function Sc(e,a){for(e=e.child;e!==null;)Kx(e,a),e=e.sibling}function Kx(e,a){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(a){var i=t.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var r=e.stateNode,n=e.memoizedProps.style,o=n!=null&&n.hasOwnProperty("display")?n.display:null;r.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(s){_e(e,e.return,s)}Cc(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,Ae=!0}catch(s){_e(e,e.return,s)}break;case 18:try{var l=e.stateNode;a?Rm(l,!0):Rm(e.stateNode,!1)}catch(s){_e(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Sc(e,a);break;default:Sc(e,a)}}function Cc(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,i=a;switch(t.tag){case 4:Kx(t,i);break e;case 22:t.memoizedState===null&&Cc(t,i);break e;default:Cc(t,i)}}e=e.sibling}}function Zx(e){var a=e.alternate;a!==null&&(e.alternate=null,Zx(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&Vs(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var na=null,Ga=!1;function It(e,a,t){for(t=t.child;t!==null;)Yx(e,a,t),t=t.sibling}function Yx(e,a,t){if(st&&typeof st.onCommitFiberUnmount=="function")try{st.onCommitFiberUnmount(Vo,t)}catch{}switch(t.tag){case 26:ze||Ia(t,a),It(e,a,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!ze&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:ze||Ia(t,a),Lo(t);var i=na,r=Ga;er(t.type)&&(na=t.stateNode,Ga=!1),It(e,a,t),Ov(t.stateNode,t.type,t.memoizedProps),na=i,Ga=r;break;case 5:ze||Ia(t,a),Lo(t);case 6:if(t.tag===6&&Lo(t),i=na,r=Ga,na=null,It(e,a,t),na=i,Ga=r,na!==null)if(Ga)try{(na.nodeType===9?na.body:na.nodeName==="HTML"?na.ownerDocument.body:na).removeChild(t.stateNode),Ae=!0}catch(n){_e(t,a,n)}else try{na.removeChild(t.stateNode),Ae=!0}catch(n){_e(t,a,n)}break;case 18:na!==null&&(Ga?(e=na,Bm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),Pn(e)):Bm(na,t.stateNode));break;case 4:i=na,r=Ga,na=t.stateNode.containerInfo,Ga=!0,It(e,a,t),na=i,Ga=r;break;case 0:case 11:case 14:case 15:Yi(2,t,a),ze||Yi(4,t,a),It(e,a,t);break;case 1:ze||(Ia(t,a),i=t.stateNode,typeof i.componentWillUnmount=="function"&&qx(t,a,i)),It(e,a,t);break;case 21:It(e,a,t);break;case 22:ze=(i=ze)||t.memoizedState!==null,It(e,a,t),ze=i;break;case 30:Ia(t,a),It(e,a,t);break;case 7:ze||Ia(t,a),It(e,a,t);break;default:It(e,a,t)}}function $x(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Pn(e)}catch(t){_e(a,a.return,t)}}}function Jx(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Pn(e)}catch(t){_e(a,a.return,t)}}function ow(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new xm),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new xm),a;default:throw Error(R(435,e.tag))}}function _l(e,a){var t=ow(e);a.forEach(function(i){if(!t.has(i)){t.add(i);var r=vw.bind(null,e,i);i.then(r,r)}})}function Ha(e,a,t){var i=a.deletions;if(i!==null)for(var r=0;r<i.length;r++){var n=i[r],o=e,l=a,s=l;e:for(;s!==null;){switch(s.tag){case 27:if(er(s.type)){na=s.stateNode,Ga=!1;break e}break;case 5:na=s.stateNode,Ga=!1;break e;case 3:case 4:na=s.stateNode.containerInfo,Ga=!0;break e}s=s.return}if(na===null)throw Error(R(160));Yx(o,l,n),na=null,Ga=!1,o=n.alternate,o!==null&&(o.return=null),n.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)ev(a,e,t),a=a.sibling}var Mt=null;function ev(e,a,t){var i=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var n=0;n<i.length;n++){var o=i[n];o.ref.impl=o.nextImpl}Ha(a,e,t),Ua(e),r&4&&(Yi(3,e,e.return),Zo(3,e),Yi(5,e,e.return));break;case 1:Ha(a,e,t),Ua(e),r&512&&(ze||i===null||Ia(i,i.return)),r&64&&wa&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?a:t.concat(a))));break;case 26:if(n=Mt,Ha(a,e,t),Ua(e),r&512&&(ze||i===null||Ia(i,i.return)),r&4)if(r=i!==null?i.memoizedState:null,t=e.memoizedState,i===null)if(t===null)if(e.stateNode===null)if(wa)e.stateNode=Av(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,t=e.memoizedProps,r=n.ownerDocument||n;a:switch(a){case"title":i=r.getElementsByTagName("title")[0],(!i||i[Wo]||i[Aa]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=r.createElement(a),r.head.insertBefore(i,r.querySelector("head > title"))),Ea(i,a,t),i[Aa]=e,Sa(i),a=i;break e;case"link":if(n=qm("link","href",r).get(a+(t.href||""))){for(o=0;o<n.length;o++)if(i=n[o],i.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&i.getAttribute("rel")===(t.rel==null?null:t.rel)&&i.getAttribute("title")===(t.title==null?null:t.title)&&i.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){n.splice(o,1);break a}}i=r.createElement(a),Ea(i,a,t),r.head.appendChild(i);break;case"meta":if(n=qm("meta","content",r).get(a+(t.content||""))){for(o=0;o<n.length;o++)if(i=n[o],i.getAttribute("content")===(t.content==null?null:""+t.content)&&i.getAttribute("name")===(t.name==null?null:t.name)&&i.getAttribute("property")===(t.property==null?null:t.property)&&i.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&i.getAttribute("charset")===(t.charSet==null?null:t.charSet)){n.splice(o,1);break a}}i=r.createElement(a),Ea(i,a,t),r.head.appendChild(i);break;default:throw Error(R(468,a))}i[Aa]=e,Sa(i),a=i}e.stateNode=a}else wa||qc(n,e.type,e.stateNode);else e.stateNode=Um(n,t,e.memoizedProps);else r!==t?(r===null?(a=i.stateNode,a===null||ze||a.parentNode.removeChild(a)):r.count--,t===null?wa||qc(n,e.type,e.stateNode):Um(n,t,e.memoizedProps)):t===null&&e.stateNode!==null&&Ld(e,e.memoizedProps,i.memoizedProps);break;case 27:Ha(a,e,t),Ua(e),r&512&&(ze||i===null||Ia(i,i.return)),i!==null&&r&4&&Ld(e,e.memoizedProps,i.memoizedProps);break;case 5:if(n=qt,qt=!1,Ha(a,e,t),qt=n,Ua(e),r&512&&(ze||i===null||Ia(i,i.return)),e.flags&32){a=e.stateNode;try{kn(a,""),Ae=!0}catch(u){_e(e,e.return,u)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Ld(e,a,i!==null?i.memoizedProps:a)),r&1024&&(Cd=!0);break;case 6:if(Ha(a,e,t),Ua(e),r&4){if(e.stateNode===null)throw Error(R(162));a=e.memoizedProps,t=e.stateNode;try{t.nodeValue=a,Ae=!0}catch(u){_e(e,e.return,u)}}break;case 3:if(Ae=!1,us=null,n=Mt,Mt=Oo(a.containerInfo),Ha(a,e,t),Mt=n,Ua(e),r&4&&i!==null&&i.memoizedState.isDehydrated)try{Pn(a.containerInfo)}catch(u){_e(e,e.return,u)}Cd&&(Cd=!1,av(e)),Ae=!1;break;case 4:r=qt,qt=wa,i=Sh(),n=Mt,Mt=Oo(e.stateNode.containerInfo),Ha(a,e,t),Ua(e),Mt=n,Ae&&fo&&(Rs=!0),Ae=i,qt=r;break;case 12:Ha(a,e,t),Ua(e);break;case 31:Ha(a,e,t),Ua(e),r&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,_l(e,a)));break;case 13:Ha(a,e,t),Ua(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(tu=lt()),r&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,_l(e,a)));break;case 22:n=e.memoizedState!==null,o=i!==null&&i.memoizedState!==null;var l=wa,s=ze,c=qt;wa=l||n,qt=c||n,ze=s||o,Ha(a,e,t),ze=s,qt=c,wa=l,Ua(e),r&8192&&(a=e.stateNode,a._visibility=n?a._visibility&-2:a._visibility|1,!n||i===null||o||wa||ze||(a=o||ze,t=wa,i=ze,wa=n||wa,ze=a,Mi(e,2),wa=t,ze=i),!n&&qt||Sc(e,n)),r&4&&(a=e.updateQueue,a!==null&&(t=a.retryQueue,t!==null&&(a.retryQueue=null,_l(e,t))));break;case 19:Ha(a,e,t),Ua(e),r&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,_l(e,a)));break;case 30:r&512&&(ze||i===null||Ia(i,i.return)),r=Sh(),n=fo,o=(t&335544064)===t,l=e.memoizedProps,fo=o&&yi(l.default,l.update)!=="none",Ha(a,e,t),Ua(e),o&&i!==null&&Ae&&(e.flags|=4),fo=n,Ae=r;break;case 21:break;case 7:r&512&&(ze||i===null||Ia(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Ha(a,e,t),Ua(e)}}function Ua(e){var a=e.flags;if(a&2){try{for(var t,i=e.return;i!==null;){if(_x(i)){t=i;break}i=i.return}i=null;for(var r=e.return;r!==null;){if(Mf(r)){var n=r.stateNode;i===null?i=[n]:i.push(n)}if(Af(r))break;r=r.return}var o=i;if(t==null)throw Error(R(160));switch(t.tag){case 27:var l=t.stateNode,s=Sd(e);Es(e,s,l,o);break;case 5:var c=t.stateNode;t.flags&32&&(kn(c,""),t.flags&=-33);var u=Sd(e);Es(e,u,c,o);break;case 3:case 4:var d=t.stateNode.containerInfo,f=Sd(e);xc(e,f,d,o);break;default:throw Error(R(161))}}catch(p){_e(e,e.return,p)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function av(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;av(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,Nn=!0,a.reset(),Nn=!1),e=e.sibling}}function Zr(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)tv(a,e),a=a.sibling;else Xx(a,!1)}function tv(e,a){var t=e.alternate;if(t===null)vc(e,!1);else switch(e.tag){case 3:if(Lc=_t=!1,gm(),Zr(a,e),!_t&&!Rs){if(e=jt,e!==null)for(var i=0;i<e.length;i+=3){t=e[i];var r=e[i+1];Dv(t,e[i+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Lc=!0}jt=null;break;case 5:Zr(a,e);break;case 4:i=_t,_t=!1,Zr(a,e),_t&&(Rs=!0),_t=i;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?vc(e,!1):Zr(a,e));break;case 30:i=_t,r=gm(),_t=!1,Zr(a,e),_t&&(e.flags|=4);var n=e.memoizedProps,o=e.stateNode;a=hi(n,o),o=hi(t.memoizedProps,o);var l=yi(n.default,n.update);l==="none"?a=!1:(n=t.memoizedState,t.memoizedState=null,t=e.child,Wa=0,a=Df(e,t,a,o,l,n,!0),Wa!==(n===null?0:n.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(Mn(e,e.memoizedProps.onUpdate),jt=r):r!==null&&(r.push.apply(r,jt),jt=r),_t=(e.flags&32)!==0?!0:i;break;default:Zr(a,e)}}function Vt(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)Qx(e,a.alternate,a),a=a.sibling}function Mi(e,a){for(e=e.child;e!==null;){var t=e,i=a;switch(t.tag){case 0:case 11:case 14:case 15:Yi(4,t,t.return),Mi(t,i);break;case 1:Ia(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&qx(t,t.return,r),Mi(t,i);break;case 27:(i&2)!==0&&Ov(t.stateNode,t.type,t.memoizedProps);case 5:Ia(t,t.return),t.tag!==5&&t.tag!==27||Lo(t),Mi(t,i);break;case 6:Lo(t);break;case 26:Ia(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||ze||r.parentNode.removeChild(r),Mi(t,i);break;case 22:t.memoizedState===null&&Mi(t,i);break;case 30:Ia(t,t.return),Mi(t,i);break;case 7:Ia(t,t.return);default:Mi(t,i)}e=e.sibling}}function At(e,a,t){for(t=(a.subtreeFlags&8772)!==0?t:t&-2,a=a.child;a!==null;){var i=a.alternate,r=e,n=a,o=n.flags,l=(t&1)!==0;switch(n.tag){case 0:case 11:case 15:At(r,n,t),Zo(4,n);break;case 1:if(At(r,n,t),i=n,r=i.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(u){_e(i,i.return,u)}if(i=n,r=i.updateQueue,r!==null){var s=i.stateNode;try{var c=r.shared.hiddenCallbacks;if(c!==null)for(r.shared.hiddenCallbacks=null,r=0;r<c.length;r++)Kg(c[r],s)}catch(u){_e(i,i.return,u)}}l&&o&64&&Ux(n),Gt(n,n.return);break;case 27:(t&2)!==0&&Vx(n);case 5:n.tag!==5&&n.tag!==27||hm(n),At(r,n,t),l&&i===null&&o&4&&gc(n),Gt(n,n.return);break;case 6:hm(n);break;case 26:s=n.stateNode,n.memoizedState!==null||s===null||wa||qc(Oo(s.ownerDocument),n.type,s),At(r,n,t),l&&i===null&&o&4&&gc(n),Gt(n,n.return);break;case 12:At(r,n,t);break;case 31:At(r,n,t),l&&o&4&&$x(r,n);break;case 13:At(r,n,t),l&&o&4&&Jx(r,n);break;case 22:n.memoizedState===null&&At(r,n,t),Gt(n,n.return);break;case 30:At(r,n,t),Gt(n,n.return);break;case 7:Gt(n,n.return);default:At(r,n,t)}a=a.sibling}}function Tf(e,a){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&Qo(t))}function Ef(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Qo(e))}function xt(e,a,t,i){var r=(t&335544064)===t;if(a.subtreeFlags&(r?10262:10256))for(a=a.child;a!==null;)iv(e,a,t,i),a=a.sibling;else r&&Wx(a)}function iv(e,a,t,i){var r=(t&335544064)===t;r&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&ns(a);var n=a.flags;switch(a.tag){case 0:case 11:case 15:xt(e,a,t,i),n&2048&&Zo(9,a);break;case 1:xt(e,a,t,i);break;case 3:xt(e,a,t,i),r&&Lc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),n&2048&&(n=null,a.alternate!==null&&(n=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==n&&(a.refCount++,n!=null&&Qo(n)));break;case 12:if(n&2048){xt(e,a,t,i),n=a.stateNode;try{var o=a.memoizedProps,l=o.id,s=o.onPostCommit;typeof s=="function"&&s(l,a.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(c){_e(a,a.return,c)}}else xt(e,a,t,i);break;case 31:xt(e,a,t,i);break;case 13:xt(e,a,t,i);break;case 23:break;case 22:o=a.stateNode,l=a.alternate,a.memoizedState!==null?(r&&l!==null&&l.memoizedState===null&&ns(l),o._visibility&2?xt(e,a,t,i):So(e,a)):(r&&l!==null&&l.memoizedState!==null&&ns(a),o._visibility&2?xt(e,a,t,i):(o._visibility|=2,$r(e,a,t,i,(a.subtreeFlags&10256)!==0||!1))),n&2048&&Tf(l,a);break;case 24:xt(e,a,t,i),n&2048&&Ef(a.alternate,a);break;case 30:r&&(n=a.alternate,n!==null&&($t(n.child,!0),$t(a.child,!0))),xt(e,a,t,i);break;default:xt(e,a,t,i)}}function $r(e,a,t,i,r){for(r=r&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var n=e,o=a,l=t,s=i,c=o.flags;switch(o.tag){case 0:case 11:case 15:$r(n,o,l,s,r),Zo(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState!==null?u._visibility&2?$r(n,o,l,s,r):So(n,o):(u._visibility|=2,$r(n,o,l,s,r)),r&&c&2048&&Tf(o.alternate,o);break;case 24:$r(n,o,l,s,r),r&&c&2048&&Ef(o.alternate,o);break;default:$r(n,o,l,s,r)}a=a.sibling}}function So(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var t=e,i=a,r=i.flags;switch(i.tag){case 22:So(t,i),r&2048&&Tf(i.alternate,i);break;case 24:So(t,i),r&2048&&Ef(i.alternate,i);break;default:So(t,i)}a=a.sibling}}var sr=8192;function nr(e,a,t){if(e.subtreeFlags&sr)for(e=e.child;e!==null;)rv(e,a,t),e=e.sibling}function rv(e,a,t){switch(e.tag){case 26:nr(e,a,t),e.flags&sr&&(e.memoizedState!==null?dL(t,Mt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&Vm(t,e)));break;case 5:nr(e,a,t),e.flags&sr&&(e=e.stateNode,(a&335544128)===a&&Vm(t,e));break;case 3:case 4:var i=Mt;Mt=Oo(e.stateNode.containerInfo),nr(e,a,t),Mt=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=sr,sr=16777216,nr(e,a,t),sr=i):nr(e,a,t));break;case 30:if((e.flags&sr)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var r=e.stateNode;r.paired=null,nt===null&&(nt=new Map),nt.set(i,r)}nr(e,a,t);break;default:nr(e,a,t)}}function nv(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function ro(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var i=a[t];La=i,lv(i,e)}nv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ov(e),e=e.sibling}function ov(e){switch(e.tag){case 0:case 11:case 15:ro(e),e.flags&2048&&Yi(9,e,e.return);break;case 3:ro(e);break;case 12:ro(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,os(e)):ro(e);break;default:ro(e)}}function os(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var i=a[t];La=i,lv(i,e)}nv(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:Yi(8,a,a.return),os(a);break;case 22:t=a.stateNode,t._visibility&2&&(t._visibility&=-3,os(a));break;default:os(a)}e=e.sibling}}function lv(e,a){for(;La!==null;){var t=La;switch(t.tag){case 0:case 11:case 15:Yi(8,t,a);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var i=t.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Qo(t.memoizedState.cache)}if(i=t.child,i!==null)i.return=t,La=i;else e:for(t=e;La!==null;){i=La;var r=i.sibling,n=i.return;if(Zx(i),i===t){La=null;break e}if(r!==null){r.return=n,La=r;break e}La=n}}}var lw={getCacheForType:function(e){var a=Ma(ha),t=a.data.get(e);return t===void 0&&(t=e(),a.data.set(e,t)),t},cacheSignal:function(){return Ma(ha).controller.signal}},sw=typeof WeakMap=="function"?WeakMap:Map,Ee=0,Xe=null,ke=null,Ie=0,Ue=0,tt=null,Pi=!1,Un=!1,Bf=!1,vi=0,ua=0,$i=0,mr=0,Ns=0,ot=0,An=0,Co=null,ja=null,kc=!1,tu=0,sv=0,Ps=1/0,zs=null,Gi=null,la=0,Tt=null,Sr=null,Yt=0,Ic=0,Ac=null,uv=null,yn=null,wn=null,Ln=null,ko=0,ls=null;function dt(){return(Ee&2)!==0&&Ie!==0?Ie&-Ie:me.T!==null?Nf():pg()}function dv(){if(ot===0)if((Ie&536870912)===0||ye){var e=Dl;Dl<<=1,(Dl&3932160)===0&&(Dl=262144),ot=e}else ot=536870912;return e=Ba.current,e!==null&&(e.flags|=32),ot}function Mn(e,a){if(a!=null){var t=e.stateNode,i=t.ref;i===null&&(i=t.ref=Ev(hi(e.memoizedProps,t))),wn===null&&(wn=[]),wn.push(a.bind(null,i))}}function Qa(e,a,t){(e===Xe&&(Ue===2||Ue===9)||e.cancelPendingCommit!==null)&&(Dn(e,0),zi(e,Ie,ot,!1)),jo(e,t),((Ee&2)===0||e!==Xe)&&(e===Xe&&((Ee&2)===0&&(mr|=t),ua===4&&zi(e,Ie,ot,!1)),ei(e))}function cv(e,a,t){if((Ee&6)!==0)throw Error(R(327));var i=!t&&(a&127)===0&&(a&e.expiredLanes)===0||Go(e,a),r=i?cw(e,a):kd(e,a,!0),n=i;do{if(r===0){Un&&!i&&zi(e,a,0,!1);break}else{if(t=e.current.alternate,n&&!uw(t)){r=kd(e,a,!1),n=!1;continue}if(r===2){if(n=a,e.errorRecoveryDisabledLanes&n)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){a=o;e:{var l=e;r=Co;var s=l.current.memoizedState.isDehydrated;if(s&&(Dn(l,o).flags|=256),o=kd(l,o,!1),o!==2&&o!==6){if(Bf&&!s){l.errorRecoveryDisabledLanes|=n,mr|=n,r=4;break e}n=ja,ja=r,n!==null&&(ja===null?ja=n:ja.push.apply(ja,n))}r=o}if(n=!1,r!==2)continue}}if(r===1){Dn(e,0),zi(e,a,0,!0);break}e:{switch(i=e,n=r,n){case 0:case 1:throw Error(R(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:zi(i,a,ot,!Pi);break e;case 2:ja=null;break;case 3:case 5:break;default:throw Error(R(329))}if((a&62914560)===a&&(r=tu+300-lt(),10<r)){if(zi(i,a,ot,!Pi),_s(i,0,!0)!==0)break e;Yt=a,i.timeoutHandle=zf(vm.bind(null,i,t,ja,zs,kc,a,ot,mr,An,Pi,n,"Throttled",-0,0),r);break e}vm(i,t,ja,zs,kc,a,ot,mr,An,Pi,n,null,-0,0)}}break}while(!0);ei(e)}function vm(e,a,t,i,r,n,o,l,s,c,u,d,f,p){e.timeoutHandle=-1;var b=a.subtreeFlags,y=(n&335544064)===n;if(d=null,(y||b&8192||(b&16785408)===16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Xt},nt=null,rv(a,n,d),y&&(b=d,y=e.containerInfo,y=(y.nodeType===9?y:y.ownerDocument).__reactViewTransition,y!=null&&(b.count++,b.waitingForViewTransition=!0,b=Ho.bind(b),y.finished.then(b,b))),b=(n&62914560)===n?tu-lt():(n&4194048)===n?sv-lt():0,b=cL(d,b),b!==null)){Yt=n,e.cancelPendingCommit=b(ym.bind(null,e,a,n,t,i,r,o,l,s,c,u,d,null,f,p)),zi(e,n,o,!c);return}ym(e,a,n,t,i,r,o,l,s,c,u,d)}function uw(e){for(var a=e;;){var t=a.tag;if((t===0||t===11||t===15)&&a.flags&16384&&(t=a.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var i=0;i<t.length;i++){var r=t[i],n=r.getSnapshot;r=r.value;try{if(!ct(n(),r))return!1}catch{return!1}}if(t=a.child,a.subtreeFlags&16384&&t!==null)t.return=a,a=t;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function zi(e,a,t,i){a=sg(e,a),a&=~Ns,a&=~mr,e.suspendedLanes|=a,e.pingedLanes&=~a,i&&(e.warmLanes|=a),i=e.expirationTimes;for(var r=a;0<r;){var n=31-ut(r),o=1<<n;i[n]=-1,r&=~o}t!==0&&dg(e,t,a)}function iu(){return(Ee&6)===0?(Yo(0,!1),!1):!0}function Rf(){if(ke!==null){if(Ue===0)var e=ke.return;else e=ke,di=Mr=null,gf(e),xn=null,Bo=0,e=ke;for(;e!==null;)Hx(e.alternate,e),e=e.return;ke=null}}function Dn(e,a){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,Ew(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Yt=0,Rf(),Xe=e,ke=t=ci(e.current,null),Ie=a,Ue=0,tt=null,Pi=!1,Un=Go(e,a),Bf=!1,An=ot=Ns=mr=$i=ua=0,ja=Co=null,kc=!1,vi=sg(e,a),Xs(),t}function fv(e,a){ve=null,me.H=Ms,a===On||a===Zs?(a=jh(),Ue=3):a===sf?(a=jh(),Ue=4):Ue=a===Cf?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,tt=a,ke===null&&(ua=1,Ds(e,Lt(a,e.current)))}function pv(){var e=Ba.current;return e===null?!0:(Ie&4194048)===Ie?Pa===null:(Ie&62914560)===Ie||(Ie&536870912)!==0?e===Pa:!1}function hv(){var e=me.H;return me.H=Ms,e===null?Ms:e}function mv(){var e=me.A;return me.A=lw,e}function Fs(){ua=4,Pi||(Ie&4194048)!==Ie&&Ba.current!==null||(Un=!0),($i&134217727)===0&&(mr&134217727)===0||Xe===null||zi(Xe,Ie,ot,!1)}function kd(e,a,t){var i=Ee;Ee|=2;var r=hv(),n=mv();(Xe!==e||Ie!==a)&&(zs=null,Dn(e,a)),a=!1;var o=ua;e:do try{if(Ue!==0&&ke!==null){var l=ke,s=tt;switch(Ue){case 8:Rf(),o=6;break e;case 3:case 2:case 9:case 6:Ba.current===null&&(a=!0);var c=Ue;if(Ue=0,tt=null,fn(e,l,s,c),t&&Un){o=0;break e}break;default:c=Ue,Ue=0,tt=null,fn(e,l,s,c)}}dw(),o=ua;break}catch(u){fv(e,u)}while(!0);return a&&e.shellSuspendCounter++,di=Mr=null,Ee=i,me.H=r,me.A=n,ke===null&&(Xe=null,Ie=0,Xs()),o}function dw(){for(;ke!==null;)gv(ke)}function cw(e,a){var t=Ee;Ee|=2;var i=hv(),r=mv();Xe!==e||Ie!==a?(zs=null,Ps=lt()+500,Dn(e,a)):Un=Go(e,a);e:do try{if(Ue!==0&&ke!==null){a=ke;var n=tt;a:switch(Ue){case 1:Ue=0,tt=null,fn(e,a,n,1);break;case 2:case 9:if(Gh(n)){Ue=0,tt=null,bm(a);break}a=function(){Ue!==2&&Ue!==9||Xe!==e||(Ue=7),ei(e)},n.then(a,a);break e;case 3:Ue=7;break e;case 4:Ue=5;break e;case 7:Gh(n)?(Ue=0,tt=null,bm(a)):(Ue=0,tt=null,fn(e,a,n,7));break;case 5:var o=null;switch(ke.tag){case 26:o=ke.memoizedState;case 5:case 27:var l=ke;if(o?qv(o):l.stateNode.complete){Ue=0,tt=null;var s=l.sibling;if(s!==null)ke=s;else{var c=l.return;c!==null?(ke=c,ru(c)):ke=null}break a}}Ue=0,tt=null,fn(e,a,n,5);break;case 6:Ue=0,tt=null,fn(e,a,n,6);break;case 8:Rf(),ua=6;break e;default:throw Error(R(462))}}fw();break}catch(u){fv(e,u)}while(!0);return di=Mr=null,me.H=i,me.A=r,Ee=t,ke!==null?0:(Xe=null,Ie=0,Xs(),ua)}function fw(){for(;ke!==null&&!D1();)gv(ke)}function gv(e){var a=Ox(e.alternate,e,vi);e.memoizedProps=e.pendingProps,a===null?ru(e):ke=a}function bm(e){var a=e,t=a.alternate;switch(a.tag){case 15:case 0:a=lm(t,a,a.pendingProps,a.type,void 0,Ie);break;case 11:a=lm(t,a,a.pendingProps,a.type.render,a.ref,Ie);break;case 5:gf(a);var i=a;i===Ca&&(ye?(ws(i),i.tag===5&&i.stateNode!=null&&(ea=i.stateNode)):(ws(i),ye=!0));default:Hx(t,a),a=ke=Ug(a,vi),a=Ox(t,a,vi)}e.memoizedProps=e.pendingProps,a===null?ru(e):ke=a}function fn(e,a,t,i){di=Mr=null,gf(a),xn=null,Bo=0;var r=a.return;try{if(Jy(e,r,a,t,Ie)){ua=1,Ds(e,Lt(t,e.current)),ke=null;return}}catch(n){if(r!==null)throw ke=r,n;ua=1,Ds(e,Lt(t,e.current)),ke=null;return}a.flags&32768?(ye||i===1?e=!0:Un||(Ie&536870912)!==0?e=!1:(Pi=e=!0,(i===2||i===9||i===3||i===6)&&(i=Ba.current,i!==null&&i.tag===13&&(i.flags|=16384))),xv(a,e)):ru(a)}function ru(e){var a=e;do{if((a.flags&32768)!==0){xv(a,Pi);return}e=a.return;var t=iw(a.alternate,a,vi);if(t!==null){ke=t;return}if(a=a.sibling,a!==null){ke=a;return}ke=a=e}while(a!==null);ua===0&&(ua=5)}function xv(e,a){do{var t=rw(e.alternate,e);if(t!==null){t.flags&=32767,ke=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!a&&(e=e.sibling,e!==null)){ke=e;return}ke=e=t}while(e!==null);ua=6,ke=null}function ym(e,a,t,i,r,n,o,l,s,c,u,d){e.cancelPendingCommit=null;do nu();while(la!==0);if((Ee&6)!==0)throw Error(R(327));if(a!==null){if(a===e.current)throw Error(R(177));e===Xe&&(ke=Xe=null,Ie=0),Sr=a,Tt=e,Yt=t,Ac=r,uv=i,pw(e,a,t,o,l,s,d)}}function pw(e,a,t,i,r,n,o){var l=a.lanes|a.childLanes;if(Ic=l,l|=af,H1(e,t,l,i,r,n),wn=null,(t&335544064)===t?(Ln=qy(e),i=10262):(Ln=null,i=10256),(a.subtreeFlags&i)!==0||(a.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,bw(gs,function(){return Ec(),null})):(e.callbackNode=null,e.callbackPriority=0),Bs=!1,i=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||i){i=me.T,me.T=null,r=Be.p,Be.p=2,n=Ee,Ee|=4;try{nw(e,a,t)}finally{Ee=n,Be.p=r,me.T=i}}la=1,Bs?yn=Fw(o,e.containerInfo,Ln,Mc,Dc,mw,Tc,Ec,hw,null,null):(Mc(),Dc(),Tc())}function hw(e){if(la!==0){var a=Tt.onRecoverableError;a(e,{componentStack:null})}}function mw(){la===3&&(la=0,tv(Sr,Tt),la=4)}function Mc(){if(la===1){la=0;var e=Tt,a=Sr,t=Yt,i=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||i){i=me.T,me.T=null;var r=Be.p;Be.p=2;var n=Ee;Ee|=4;try{fo=Rs=!1,ev(a,e,t),t=Pc;var o=Bg(e.containerInfo),l=t.focusedElem,s=t.selectionRange;if(o!==l&&l&&l.ownerDocument&&Eg(l.ownerDocument.documentElement,l)){if(s!==null&&ef(l)){var c=s.start,u=s.end;if(u===void 0&&(u=c),"selectionStart"in l)l.selectionStart=c,l.selectionEnd=Math.min(u,l.value.length);else{var d=l.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),b=l.textContent.length,y=Math.min(s.start,b),C=s.end===void 0?y:Math.min(s.end,b);!p.extend&&y>C&&(o=C,C=y,y=o);var h=zh(l,y),g=zh(l,C);if(h&&g&&(p.rangeCount!==1||p.anchorNode!==h.node||p.anchorOffset!==h.offset||p.focusNode!==g.node||p.focusOffset!==g.offset)){var m=d.createRange();m.setStart(h.node,h.offset),p.removeAllRanges(),y>C?(p.addRange(m),p.extend(g.node,g.offset)):(m.setEnd(g.node,g.offset),p.addRange(m))}}}}for(d=[],p=l;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<d.length;l++){var x=d[l];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Nn=!!Nc,Pc=Nc=null}finally{Ee=n,Be.p=r,me.T=i}}e.current=a,la=2}}function Dc(){if(la===2){la=0;var e=Tt,a=Sr,t=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||t){t=me.T,me.T=null;var i=Be.p;Be.p=2;var r=Ee;Ee|=4;try{Qx(e,a.alternate,a)}finally{Ee=r,Be.p=i,me.T=t}}la=3}}function Tc(){if(la===4||la===3){la=0;var e=yn;yn=null,T1();var a=Tt,t=Sr,i=Yt,r=uv,n=(i&335544064)===i?10262:10256;if((t.subtreeFlags&n)!==0||(t.flags&n)!==0?la=5:(la=0,Sr=Tt=null,vv(a,a.pendingLanes)),n=a.pendingLanes,n===0&&(Gi=null),Qc(i),t=t.stateNode,st&&typeof st.onCommitFiberRoot=="function")try{st.onCommitFiberRoot(Vo,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=me.T,n=Be.p,Be.p=2,me.T=null;try{for(var o=a.onRecoverableError,l=0;l<r.length;l++){var s=r[l];o(s.value,{componentStack:s.stack})}}finally{me.T=t,Be.p=n}}if(r=wn,o=Ln,Ln=null,r!==null&&(wn=null,o===null&&(o=[]),e!==null))for(s=0;s<r.length;s++)t=(0,r[s])(o),t!==void 0&&e.finished.finally(t);(Yt&3)!==0&&nu(),ei(a),n=a.pendingLanes,(i&261930)!==0&&(n&42)!==0?a===ls?ko++:(ko=0,ls=a):(ko=0,ls=null),Yo(0,!1)}}function vv(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,Qo(a)))}function nu(){return yn!==null&&(yn.skipTransition(),yn=null),Mc(),Dc(),Tc(),Ec()}function Ec(){if(la!==5)return!1;var e=Tt,a=Ic;Ic=0;var t=Qc(Yt),i=me.T,r=Be.p;try{Be.p=32>t?32:t,me.T=null,t=Ac,Ac=null;var n=Tt,o=Yt;if(la=0,Sr=Tt=null,Yt=0,(Ee&6)!==0)throw Error(R(331));var l=Ee;if(Ee|=4,ov(n.current),iv(n,n.current,o,t),Ee=l,Yo(0,!1),st&&typeof st.onPostCommitFiberRoot=="function")try{st.onPostCommitFiberRoot(Vo,n)}catch{}return!0}finally{Be.p=r,me.T=i,vv(e,a)}}function wm(e,a,t){a=Lt(t,a),a=dc(e.stateNode,a,2),e=qi(e,a,2),e!==null&&(jo(e,2),ei(e))}function _e(e,a,t){if(e.tag===3)wm(e,e,t);else for(;a!==null;){if(a.tag===3){wm(a,e,t);break}else if(a.tag===1){var i=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Gi===null||!Gi.has(i))){e=Lt(t,e),t=Rx(2),i=qi(a,t,2),i!==null&&(Nx(t,i,a,e),jo(i,2),ei(i));break}}a=a.return}}function Id(e,a,t){var i=e.pingCache;if(i===null){i=e.pingCache=new sw;var r=new Set;i.set(a,r)}else r=i.get(a),r===void 0&&(r=new Set,i.set(a,r));r.has(t)||(Bf=!0,r.add(t),e=gw.bind(null,e,a,t),a.then(e,e))}function gw(e,a,t){var i=e.pingCache;i!==null&&i.delete(a),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,Xe===e&&(Ie&t)===t&&((ua===4||ua===3&&(Ie&62914560)===Ie&&300>lt()-tu)&&(Ee&2)===0?Dn(e,0):Ns|=t,An===Ie&&(An=0)),ei(e)}function bv(e,a){a===0&&(a=ug()),e=Ar(e,a),e!==null&&(jo(e,a),ei(e))}function xw(e){var a=e.memoizedState,t=0;a!==null&&(t=a.retryLane),bv(e,t)}function vw(e,a){var t=0;switch(e.tag){case 31:case 13:var i=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(R(314))}i!==null&&i.delete(a),bv(e,t)}function bw(e,a){return Wc(e,a)}var Tn=null,Jr=null,Bc=!1,Os=!1,Ad=!1,Fi=0;function ei(e){e!==Jr&&e.next===null&&(Jr===null?Tn=Jr=e:Jr=Jr.next=e),Os=!0,Bc||(Bc=!0,ww())}function Yo(e,a){if(!Ad&&Os){Ad=!0;do for(var t=!1,i=Tn;i!==null;){if(!a)if(e!==0){var r=i.pendingLanes;if(r===0)var n=0;else{var o=i.suspendedLanes,l=i.pingedLanes;n=(1<<31-ut(42|e)+1)-1,n&=r&~(o&~l),n=n&201326741?n&201326741|1:n?n|2:0}n!==0&&(t=!0,Lm(i,n))}else n=Ie,n=_s(i,i===Xe?n:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(n&3)===0||Go(i,n)||(t=!0,Lm(i,n));i=i.next}while(t);Ad=!1}}function yw(){yv()}function yv(){Os=Bc=!1;var e=0;Fi!==0&&Tw()&&(e=Fi);for(var a=lt(),t=null,i=Tn;i!==null;){var r=i.next,n=wv(i,a);n===0?(i.next=null,t===null?Tn=r:t.next=r,r===null&&(Jr=t)):(t=i,(e!==0||(n&3)!==0)&&(Os=!0)),i=r}la!==0&&la!==5||Yo(e,!1),Fi!==0&&(Fi=0)}function wv(e,a){for(var t=e.suspendedLanes,i=e.pingedLanes,r=e.expirationTimes,n=e.pendingLanes&-62914561;0<n;){var o=31-ut(n),l=1<<o,s=r[o];s===-1?((l&t)===0||(l&i)!==0)&&(r[o]=O1(l,a)):s<=a&&(e.expiredLanes|=l),n&=~l}if(a=Xe,t=Ie,t=_s(e,e===a?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,t===0||e===a&&(Ue===2||Ue===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&nd(i),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||Go(e,t)){if(a=t&-t,a===e.callbackPriority)return a;switch(i!==null&&nd(i),Qc(t)){case 2:case 8:t=og;break;case 32:t=gs;break;case 268435456:t=lg;break;default:t=gs}return i=Lv.bind(null,e),t=Wc(t,i),e.callbackPriority=a,e.callbackNode=t,a}return i!==null&&i!==null&&nd(i),e.callbackPriority=2,e.callbackNode=null,2}function Lv(e,a){if(la!==0&&la!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(nu()&&e.callbackNode!==t)return null;var i=Ie;return i=_s(e,e===Xe?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(cv(e,i,a),wv(e,lt()),e.callbackNode!=null&&e.callbackNode===t?Lv.bind(null,e):null)}function Lm(e,a){if(nu())return null;cv(e,a,!0)}function ww(){Bw(function(){(Ee&6)!==0?Wc(ng,yw):yv()})}function Nf(){if(Fi===0){var e=br;e===0&&(e=Ml,Ml<<=1,(Ml&261888)===0&&(Ml=256)),Fi=e}return Fi}function Sm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Kl(e)}function Lw(e,a,t,i,r){if(a==="submit"&&t&&t.stateNode===r){var n=Sm((r[Za]||null).action),o=i.submitter;o&&(a=(a=o[Za]||null)?Sm(a.formAction):o.getAttribute("formAction"),a!==null&&(n=a,o=null));var l=new Gs("action","action",null,i,r);e.push({event:l,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Fi!==0){var s=new FormData(r,o);sc(t,{pending:!0,data:s,method:r.method,action:n},null,s)}}else typeof n=="function"&&(l.preventDefault(),s=new FormData(r,o),sc(t,{pending:!0,data:s,method:r.method,action:n},n,s))},currentTarget:r}]})}}for(Vl=0;Vl<Yd.length;Vl++)Gl=Yd[Vl],Cm=Gl.toLowerCase(),km=Gl[0].toUpperCase()+Gl.slice(1),Et(Cm,"on"+km);var Gl,Cm,km,Vl;Et(Ng,"onAnimationEnd");Et(Pg,"onAnimationIteration");Et(zg,"onAnimationStart");Et("dblclick","onDoubleClick");Et("focusin","onFocus");Et("focusout","onBlur");Et(Ry,"onTransitionRun");Et(Ny,"onTransitionStart");Et(Py,"onTransitionCancel");Et(Fg,"onTransitionEnd");Cn("onMouseEnter",["mouseout","mouseover"]);Cn("onMouseLeave",["mouseout","mouseover"]);Cn("onPointerEnter",["pointerout","pointerover"]);Cn("onPointerLeave",["pointerout","pointerover"]);kr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));kr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));kr("onBeforeInput",["compositionend","keypress","textInput","paste"]);kr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));kr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));kr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Po="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Sw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Po));function Sv(e,a){a=(a&4)!==0;for(var t=0;t<e.length;t++){var i=e[t],r=i.event;i=i.listeners;e:{var n=void 0;if(a)for(var o=i.length-1;0<=o;o--){var l=i[o],s=l.instance,c=l.currentTarget;if(l=l.listener,s!==n&&r.isPropagationStopped())break e;n=l,r.currentTarget=c;try{n(r)}catch(u){vs(u)}r.currentTarget=null,n=s}else for(o=0;o<i.length;o++){if(l=i[o],s=l.instance,c=l.currentTarget,l=l.listener,s!==n&&r.isPropagationStopped())break e;n=l,r.currentTarget=c;try{n(r)}catch(u){vs(u)}r.currentTarget=null,n=s}}}}function Ce(e,a){var t=a[bh];t===void 0&&(t=a[bh]=new Set);var i=e+"__bubble";t.has(i)||(Cv(a,e,2,!1),t.add(i))}function Md(e,a,t){var i=0;a&&(i|=4),Cv(t,e,i,a)}var jl="_reactListening"+Math.random().toString(36).slice(2);function Pf(e){if(!e[jl]){e[jl]=!0,mg.forEach(function(t){t!=="selectionchange"&&(Sw.has(t)||Md(t,!1,e),Md(t,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[jl]||(a[jl]=!0,Md("selectionchange",!1,a))}}function Cv(e,a,t,i){switch(Qv(a)){case 2:var r=mL;break;case 8:r=gL;break;default:r=_f}t=r.bind(null,a,t,e),r=void 0,!Xd||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(r=!0),i?r!==void 0?e.addEventListener(a,t,{capture:!0,passive:r}):e.addEventListener(a,t,!0):r!==void 0?e.addEventListener(a,t,{passive:r}):e.addEventListener(a,t,!1)}function Dd(e,a,t,i,r){var n=i;if((a&1)===0&&(a&2)===0&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var l=i.stateNode.containerInfo;if(l===r)break;if(o===4)for(o=i.return;o!==null;){var s=o.tag;if((s===3||s===4)&&o.stateNode.containerInfo===r)return;o=o.return}for(;l!==null;){if(o=ur(l),o===null)return;if(s=o.tag,s===5||s===6||s===26||s===27){i=n=o;continue e}l=l.parentNode}}i=i.return}Sg(function(){var c=n,u=Zc(t),d=[];e:{var f=Og.get(e);if(f!==void 0){var p=Gs,b=e;switch(e){case"keypress":if(Yl(t)===0)break e;case"keydown":case"keyup":p=uy;break;case"focusin":b="focus",p=cd;break;case"focusout":b="blur",p=cd;break;case"beforeblur":case"afterblur":p=cd;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Ah;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=Y1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=hy;break;case Ng:case Pg:case zg:p=ey;break;case Fg:p=gy;break;case"scroll":case"scrollend":p=K1;break;case"wheel":p=vy;break;case"copy":case"cut":case"paste":p=ty;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Dh;break;case"submit":p=fy;break;case"toggle":case"beforetoggle":p=yy}var y=(a&4)!==0,C=!y&&(e==="scroll"||e==="scrollend"),h=y?f!==null?f+"Capture":null:f;y=[];for(var g=c,m;g!==null;){var x=g;if(m=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||m===null||h===null||(x=Ao(g,h),x!=null&&y.push(zo(g,x,m))),C)break;g=g.return}0<y.length&&(f=new p(f,b,null,t,u),d.push({event:f,listeners:y}))}}if((a&7)===0){e:{if(p=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",p&&t!==Wd&&(b=t.relatedTarget||t.fromElement)&&(ur(b)||b[zn]))break e;(f||p)&&(b=u.window===u?u:(p=u.ownerDocument)?p.defaultView||p.parentWindow:window,f?(p=t.relatedTarget||t.toElement,f=c,p=p?ur(p):null,p!==null&&(C=_o(p),y=p.tag,p!==C||y!==5&&y!==27&&y!==6)&&(p=null)):(f=null,p=c),f!==p&&(y=Ah,x="onMouseLeave",h="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(y=Dh,x="onPointerLeave",h="onPointerEnter",g="pointer"),C=f==null?b:uo(f),m=p==null?b:uo(p),b=new y(x,g+"leave",f,t,u),b.target=C,b.relatedTarget=m,x=null,ur(u)===c&&(y=new y(h,g+"enter",p,t,u),y.target=m,y.relatedTarget=C,x=y),C=x,y=f&&p?Nd(f,p,Cw):null,f!==null&&Im(d,b,f,y,!1),p!==null&&C!==null&&Im(d,C,p,y,!0)))}e:{if(f=c?uo(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var w=Rh;else if(Bh(f))if(Dg)w=Ty;else{w=My;var I=Ay}else p=f.nodeName,!p||p.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?c&&Kc(c.elementType)&&(w=Rh):w=Dy;if(w&&(w=w(e,c))){Mg(d,w,t,u);break e}I&&I(e,f,c)}switch(I=c?uo(c):window,e){case"focusin":(Bh(I)||I.contentEditable==="true")&&(on=I,Kd=c,mo=null);break;case"focusout":mo=Kd=on=null;break;case"mousedown":Zd=!0;break;case"contextmenu":case"mouseup":case"dragend":Zd=!1,Fh(d,t,u);break;case"selectionchange":if(By)break;case"keydown":case"keyup":Fh(d,t,u)}var A;if(Jc)e:{switch(e){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else nn?Ig(e,t)&&(M="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(kg&&t.locale!=="ko"&&(nn||M!=="onCompositionStart"?M==="onCompositionEnd"&&nn&&(A=Cg()):(Ri=u,Yc="value"in Ri?Ri.value:Ri.textContent,nn=!0)),I=Hs(c,M),0<I.length&&(M=new Mh(M,e,null,t,u),d.push({event:M,listeners:I}),A?M.data=A:(A=Ag(t),A!==null&&(M.data=A)))),(A=Ly?Sy(e,t):Cy(e,t))&&(M=Hs(c,"onBeforeInput"),0<M.length&&(I=new Mh("onBeforeInput","beforeinput",null,t,u),d.push({event:I,listeners:M}),I.data=A)),Lw(d,e,c,t,u)}Sv(d,a)})}function zo(e,a,t){return{instance:e,listener:a,currentTarget:t}}function Hs(e,a){for(var t=a+"Capture",i=[];e!==null;){var r=e,n=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||n===null||(r=Ao(e,t),r!=null&&i.unshift(zo(e,r,n)),r=Ao(e,a),r!=null&&i.push(zo(e,r,n))),e.tag===3)return i;e=e.return}return[]}function Cw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Im(e,a,t,i,r){for(var n=a._reactName,o=[];t!==null&&t!==i;){var l=t,s=l.alternate,c=l.stateNode;if(l=l.tag,s!==null&&s===i)break;l!==5&&l!==26&&l!==27||c===null||(s=c,r?(c=Ao(t,n),c!=null&&o.unshift(zo(t,c,s))):r||(c=Ao(t,n),c!=null&&o.push(zo(t,c,s)))),t=t.return}o.length!==0&&e.push({event:a,listeners:o})}var kw=/\r\n?/g,Iw=/\u0000|\uFFFD/g;function Am(e){return(typeof e=="string"?e:""+e).replace(kw,`
`).replace(Iw,"")}function kv(e,a){return a=Am(a),Am(e)===a}function qe(e,a,t,i,r,n){switch(t){case"children":if(typeof i=="string")a==="body"||a==="textarea"&&i===""||kn(e,i);else if(typeof i=="number"||typeof i=="bigint")a!=="body"&&kn(e,""+i);else return;break;case"className":El(e,"class",i);break;case"tabIndex":El(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":El(e,t,i);break;case"style":Lg(e,i,n);return;case"data":if(a!=="object"){El(e,"data",i);break}case"src":case"href":if(i===""&&(a!=="a"||t!=="href")){e.removeAttribute(t);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(t);break}i=Kl(i),e.setAttribute(t,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof n=="function"&&(t==="formAction"?(a!=="input"&&qe(e,a,"name",r.name,r,null),qe(e,a,"formEncType",r.formEncType,r,null),qe(e,a,"formMethod",r.formMethod,r,null),qe(e,a,"formTarget",r.formTarget,r,null)):(qe(e,a,"encType",r.encType,r,null),qe(e,a,"method",r.method,r,null),qe(e,a,"target",r.target,r,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(t);break}i=Kl(i),e.setAttribute(t,i);break;case"onClick":i!=null&&(e.onclick=Xt);return;case"onScroll":i!=null&&Ce("scroll",e);return;case"onScrollEnd":i!=null&&Ce("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(R(61));if(t=i.__html,t!=null){if(r.children!=null)throw Error(R(60));n?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}t=Kl(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(t,i):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":i===!0?e.setAttribute(t,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(t,i):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(t,i):e.removeAttribute(t);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(t):e.setAttribute(t,i);break;case"popover":Ce("beforetoggle",e),Ce("toggle",e),Ql(e,"popover",i);break;case"xlinkActuate":li(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":li(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":li(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":li(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":li(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":li(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":li(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":li(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":li(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Ql(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=X1.get(t)||t,Ql(e,t,i);else return}Ae=!0}function Rc(e,a,t,i,r,n){switch(t){case"style":Lg(e,i,n);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(R(61));if(t=i.__html,t!=null){if(r.children!=null)throw Error(R(60));n?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof i=="string")kn(e,i);else if(typeof i=="number"||typeof i=="bigint")kn(e,""+i);else return;break;case"onScroll":i!=null&&Ce("scroll",e);return;case"onScrollEnd":i!=null&&Ce("scrollend",e);return;case"onClick":i!=null&&(e.onclick=Xt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!gg.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),n=t.slice(2,r?t.length-7:void 0),a=e[Za]||null,a=a!=null?a[t]:null,typeof a=="function"&&e.removeEventListener(n,a,r),typeof i=="function")){typeof a!="function"&&a!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(n,i,r);break e}Ae=!0,t in e?e[t]=i:i===!0?e.setAttribute(t,""):Ql(e,t,i)}return}Ae=!0}function Ea(e,a,t){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ce("error",e),Ce("load",e);var i=!1,r=!1,n;for(n in t)if(t.hasOwnProperty(n)){var o=t[n];if(o!=null)switch(n){case"src":i=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(R(137,a));default:qe(e,a,n,o,t,null)}}r&&qe(e,a,"srcSet",t.srcSet,t,null),i&&qe(e,a,"src",t.src,t,null);return;case"input":Ce("invalid",e);var l=n=o=r=null,s=null,c=null;for(i in t)if(t.hasOwnProperty(i)){var u=t[i];if(u!=null)switch(i){case"name":r=u;break;case"type":o=u;break;case"checked":s=u;break;case"defaultChecked":c=u;break;case"value":n=u;break;case"defaultValue":l=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(R(137,a));break;default:qe(e,a,i,u,t,null)}}bg(e,n,l,s,c,o,r,!1);return;case"select":Ce("invalid",e),i=o=n=null;for(r in t)if(t.hasOwnProperty(r)&&(l=t[r],l!=null))switch(r){case"value":n=l;break;case"defaultValue":o=l;break;case"multiple":i=l;default:qe(e,a,r,l,t,null)}a=n,t=o,e.multiple=!!i,a!=null?hn(e,!!i,a,!1):t!=null&&hn(e,!!i,t,!0);return;case"textarea":Ce("invalid",e),n=r=i=null;for(o in t)if(t.hasOwnProperty(o)&&(l=t[o],l!=null))switch(o){case"value":i=l;break;case"defaultValue":r=l;break;case"children":n=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(R(91));break;default:qe(e,a,o,l,t,null)}wg(e,i,r,n);return;case"option":for(s in t)if(t.hasOwnProperty(s)&&(i=t[s],i!=null))switch(s){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:qe(e,a,s,i,t,null)}return;case"dialog":Ce("beforetoggle",e),Ce("toggle",e),Ce("cancel",e),Ce("close",e);break;case"iframe":case"object":Ce("load",e);break;case"video":case"audio":for(i=0;i<Po.length;i++)Ce(Po[i],e);break;case"image":Ce("error",e),Ce("load",e);break;case"details":Ce("toggle",e);break;case"embed":case"source":case"link":Ce("error",e),Ce("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in t)if(t.hasOwnProperty(c)&&(i=t[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(R(137,a));default:qe(e,a,c,i,t,null)}return;default:if(Kc(a)){for(u in t)t.hasOwnProperty(u)&&(i=t[u],i!==void 0&&Rc(e,a,u,i,t,void 0));return}}for(l in t)t.hasOwnProperty(l)&&(i=t[l],i!=null&&qe(e,a,l,i,t,null))}var Aw={};function Mw(e,a,t,i){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,n=null,o=null,l=null,s=null,c=null,u=null;for(p in t){var d=t[p];if(t.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":s=d;default:i.hasOwnProperty(p)||qe(e,a,p,null,i,d)}}for(var f in i){var p=i[f];if(d=t[f],i.hasOwnProperty(f)&&(p!=null||d!=null))switch(f){case"type":p!==d&&(Ae=!0),n=p;break;case"name":p!==d&&(Ae=!0),r=p;break;case"checked":p!==d&&(Ae=!0),c=p;break;case"defaultChecked":p!==d&&(Ae=!0),u=p;break;case"value":p!==d&&(Ae=!0),o=p;break;case"defaultValue":p!==d&&(Ae=!0),l=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(R(137,a));break;default:p!==d&&qe(e,a,f,p,i,d)}}jd(e,o,l,s,c,u,n,r);return;case"select":p=o=l=f=null;for(n in t)if(s=t[n],t.hasOwnProperty(n)&&s!=null)switch(n){case"value":break;case"multiple":p=s;default:i.hasOwnProperty(n)||qe(e,a,n,null,i,s)}for(r in i)if(n=i[r],s=t[r],i.hasOwnProperty(r)&&(n!=null||s!=null))switch(r){case"value":n!==s&&(Ae=!0),f=n;break;case"defaultValue":n!==s&&(Ae=!0),l=n;break;case"multiple":n!==s&&(Ae=!0),o=n;default:n!==s&&qe(e,a,r,n,i,s)}a=l,t=o,i=p,f!=null?hn(e,!!t,f,!1):!!i!=!!t&&(a!=null?hn(e,!!t,a,!0):hn(e,!!t,t?[]:"",!1));return;case"textarea":p=f=null;for(l in t)if(r=t[l],t.hasOwnProperty(l)&&r!=null&&!i.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:qe(e,a,l,null,i,r)}for(o in i)if(r=i[o],n=t[o],i.hasOwnProperty(o)&&(r!=null||n!=null))switch(o){case"value":r!==n&&(Ae=!0),f=r;break;case"defaultValue":r!==n&&(Ae=!0),p=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(R(91));break;default:r!==n&&qe(e,a,o,r,i,n)}yg(e,f,p);return;case"option":for(var b in t)if(f=t[b],t.hasOwnProperty(b)&&f!=null&&!i.hasOwnProperty(b))switch(b){case"selected":e.selected=!1;break;default:qe(e,a,b,null,i,f)}for(s in i)if(f=i[s],p=t[s],i.hasOwnProperty(s)&&f!==p&&(f!=null||p!=null))switch(s){case"selected":f!==p&&(Ae=!0),e.selected=f&&typeof f!="function"&&typeof f!="symbol";break;default:qe(e,a,s,f,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var y in t)f=t[y],t.hasOwnProperty(y)&&f!=null&&!i.hasOwnProperty(y)&&qe(e,a,y,null,i,f);for(c in i)if(f=i[c],p=t[c],i.hasOwnProperty(c)&&f!==p&&(f!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(R(137,a));break;default:qe(e,a,c,f,i,p)}return;default:if(Kc(a)){for(var C in t)f=t[C],t.hasOwnProperty(C)&&f!==void 0&&!i.hasOwnProperty(C)&&Rc(e,a,C,void 0,i,f);for(u in i)f=i[u],p=t[u],!i.hasOwnProperty(u)||f===p||f===void 0&&p===void 0||Rc(e,a,u,f,i,p);return}}for(var h in t)f=t[h],t.hasOwnProperty(h)&&f!=null&&!i.hasOwnProperty(h)&&qe(e,a,h,null,i,f);for(d in i)f=i[d],p=t[d],!i.hasOwnProperty(d)||f===p||f==null&&p==null||qe(e,a,d,f,i,p)}function Mm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Dw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,t=performance.getEntriesByType("resource"),i=0;i<t.length;i++){var r=t[i],n=r.transferSize,o=r.initiatorType,l=r.duration;if(n&&l&&Mm(o)){for(o=0,l=r.responseEnd,i+=1;i<t.length;i++){var s=t[i],c=s.startTime;if(c>l)break;var u=s.transferSize,d=s.initiatorType;u&&Mm(d)&&(s=s.responseEnd,o+=u*(s<l?1:(l-c)/(s-c)))}if(--i,a+=8*(n+o)/(r.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Nc=null,Pc=null;function Fo(e){return e.nodeType===9?e:e.ownerDocument}function Dm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Iv(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function Av(e,a,t,i){return t=Fo(t).createElement(e),t[Aa]=i,t[Za]=a,Ea(t,e,a),Sa(t),t}function zc(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var Td=null;function Tw(){var e=window.event;return e&&e.type==="popstate"?e===Td?!1:(Td=e,!0):(Td=null,!1)}var zf=typeof setTimeout=="function"?setTimeout:void 0,Ew=typeof clearTimeout=="function"?clearTimeout:void 0,Tm=typeof Promise=="function"?Promise:void 0,Em=typeof requestAnimationFrame=="function"?requestAnimationFrame:zf,Bw=typeof queueMicrotask=="function"?queueMicrotask:typeof Tm<"u"?function(e){return Tm.resolve(null).then(e).catch(Rw)}:zf;function Rw(e){setTimeout(function(){throw e})}function er(e){return e==="head"}function Bm(e,a){var t=a,i=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(i===0){e.removeChild(r),Pn(a);return}i--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")i++;else if(t==="html")Bd(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Bd(t);for(var n=t.firstChild;n;){var o=n.nextSibling,l=n.nodeName;n[Wo]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&n.rel.toLowerCase()==="stylesheet"||t.removeChild(n),n=o}}else t==="body"&&Bd(e.ownerDocument.body);t=r}while(t);Pn(a)}function Rm(e,a){var t=e;e=0;do{var i=t.nextSibling;if(t.nodeType===1?a?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(a?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),i&&i.nodeType===8)if(t=i.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=i}while(t)}function Mv(e,a,t){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(a=e.getClientRects(),a.length===1)var i=1;else for(var r=i=0;r<a.length;r++){var n=a[r];0<n.width&&0<n.height&&i++}i===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function Dv(e,a){e=e.style,a=a.style;var t=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(t=a.display,e.display=t==null||typeof t=="boolean"?"":t,t=a.margin,t!=null?e.margin=t:(t=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function Tv(e,a,t){return t=t.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function Fc(e){var a=e.getBoundingClientRect(),t=getComputedStyle(e);return Tv(a,t,e)}function Nw(e){var a=e.getBoundingClientRect();a=new DOMRect(a.x+2e4,a.y+2e4,a.width,a.height);var t=getComputedStyle(e);return Tv(a,t,e)}function Pw(e){return e.documentElement.clientHeight}function zw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Fw(e,a,t,i,r,n,o,l,s){var c=a.nodeType===9?a:a.ownerDocument;try{var u=c.startViewTransition({update:function(){var f=c.defaultView,p=f.navigation&&f.navigation.transition,b=c.fonts.status;i();var y=[];if(b==="loaded"&&(Pw(c),c.fonts.status==="loading"&&y.push(c.fonts.ready)),b=y.length,e!==null)for(var C=e.suspenseyImages,h=0,g=0;g<C.length;g++){var m=C[g];if(!m.complete){var x=m.getBoundingClientRect();if(0<x.bottom&&0<x.right&&x.top<f.innerHeight&&x.left<f.innerWidth){if(h+=_v(m),h>ds){y.length=b;break}m=new Promise(zw.bind(m)),y.push(m)}}}if(0<y.length)return f=Promise.race([Promise.all(y),new Promise(function(w){return setTimeout(w,500)})]).then(r,r),(p?Promise.allSettled([p.finished,f]):f).then(n,n);if(r(),p)return p.finished.then(n,n);n()},types:t});c.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var f=c.documentElement.getAnimations({subtree:!0}),p=0;p<f.length;p++){var b=f[p],y=b.effect,C=y.pseudoElement;if(C!=null&&C.startsWith("::view-transition")){d.push(b),b=y.getKeyframes();for(var h=C=void 0,g=!0,m=0;m<b.length;m++){var x=b[m],w=x.width;if(C===void 0)C=w;else if(C!==w){g=!1;break}if(w=x.height,h===void 0)h=w;else if(h!==w){g=!1;break}delete x.width,delete x.height,x.transform==="none"&&delete x.transform}g&&C!==void 0&&h!==void 0&&(y.setKeyframes(b),g=getComputedStyle(y.target,y.pseudoElement),g.width!==C||g.height!==h)&&(g=b[0],g.width=C,g.height=h,g=b[b.length-1],g.width=C,g.height=h,y.setKeyframes(b))}}o()},function(f){c.__reactViewTransition===u&&(c.__reactViewTransition=null);try{if(typeof f=="object"&&f!==null)switch(f.name){case"InvalidStateError":(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null)}f!==null&&s(f)}finally{i(),r(),o()}}),u.finished.finally(function(){for(var f=0;f<d.length;f++)d[f].cancel();c.__reactViewTransition===u&&(c.__reactViewTransition=null),l()}),u}catch{return i(),r(),o(),null}}function dr(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}dr.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:Qe({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)};dr.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,t=e.getAnimations({subtree:!0}),i=[],r=0;r<t.length;r++){var n=t[r].effect;n!==null&&n.target===e&&n.pseudoElement===a&&i.push(t[r])}return i};dr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Ev(e){return{name:e,group:new dr("group",e),imagePair:new dr("image-pair",e),old:new dr("old",e),new:new dr("new",e)}}function ft(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ft.prototype.addEventListener=function(e,a,t){var i=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(i=t.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var n=this._eventListeners;if(Bv(n,e,a,t)===-1){var o=this,l=a;t!=null&&typeof t!="boolean"&&t.once===!0&&(l=function(s){o.removeEventListener(e,a,t),typeof a=="function"?a.call(this,s):a.handleEvent(s)}),i!==null&&(r=o.removeEventListener.bind(o,e,a,t),i.addEventListener("abort",r,{once:!0}),r=i.removeEventListener.bind(i,"abort",r)),i=En(t),n.push({type:e,listener:a,optionsOrUseCapture:t,attachedListener:l,cleanup:r}),Ka(this._fragmentFiber.child,!1,Ow,e,l,i)}this._eventListeners=n}};function Ow(e,a,t,i){return va(e).addEventListener(a,t,i),!1}ft.prototype.removeEventListener=function(e,a,t){var i=this._eventListeners;if(i!==null&&(a=Bv(i,e,a,t),a!==-1)){var r=i[a];t=r.attachedListener;var n=r.cleanup;r=En(r.optionsOrUseCapture),Ka(this._fragmentFiber.child,!1,Hw,e,t,r),i.splice(a,1),n!==null&&n()}};function Hw(e,a,t,i){return va(e).removeEventListener(a,t,i),!1}function En(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Nm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Bv(e,a,t,i){if(e.length===0)return-1;i=Nm(i);for(var r=0;r<e.length;r++){var n=e[r];if(n.type===a&&n.listener===t&&Nm(n.optionsOrUseCapture)===i)return r}return-1}ft.prototype.dispatchEvent=function(e){var a=Cr(this._fragmentFiber);if(a===null)return!0;a=va(a);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var i=a.nodeType===9?a.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var n=t[r];i.addEventListener(n.type,n.attachedListener,En(n.optionsOrUseCapture))}if(a.appendChild(i),e=i.dispatchEvent(e),t)for(r=0;r<t.length;r++)n=t[r],i.removeEventListener(n.type,n.attachedListener,En(n.optionsOrUseCapture));return a.removeChild(i),e}return a.dispatchEvent(e)};ft.prototype.focus=function(e){Ka(this._fragmentFiber.child,!0,Rv,e,void 0,void 0)};function Rv(e,a){return e.tag===6?!1:(e=va(e),Yw(e,a))}ft.prototype.focusLast=function(e){var a=[];Ka(this._fragmentFiber.child,!0,Ff,a,void 0,void 0);for(var t=a.length-1;0<=t&&!Rv(a[t],e);t--);};function Ff(e,a){return a.push(e),!1}ft.prototype.blur=function(){var e=Cr(this._fragmentFiber);e!==null&&(e=va(e),e=Fo(e).activeElement,e!==null&&Ka(this._fragmentFiber.child,!1,Uw,e,void 0,void 0))};function Uw(e,a){return e.tag===6?!1:(e=va(e),e===a||e.contains(a)?(a.blur(),!0):!1)}ft.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Ka(this._fragmentFiber.child,!1,qw,e,void 0,void 0)};function qw(e,a){return e.tag===6||(e=va(e),a.observe(e)),!1}ft.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),Ka(this._fragmentFiber.child,!1,_w,e,void 0,void 0);for(var t=a=0;t<Dt.length;t++){var i=Dt[t];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Dt[a++]=i}Dt.length=a}};function _w(e,a){return e.tag===6||(e=va(e),a.unobserve(e)),!1}var Dt=[],Ed=!1;function Vw(e,a,t){Dt.push({fragmentInstance:e,observer:a,instance:t}),Ed||(Ed=!0,$w(function(){Ed=!1;var i=Dt;Dt=[];for(var r=0;r<i.length;r++){var n=i[r];n.observer.unobserve(n.instance)}}))}ft.prototype.getClientRects=function(){var e=[];return Ka(this._fragmentFiber.child,!1,Gw,e,void 0,void 0),e};function Gw(e,a){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),a.push.apply(a,t.getClientRects())}else e=va(e),a.push.apply(a,e.getClientRects());return!1}ft.prototype.getRootNode=function(e){var a=Cr(this._fragmentFiber);return a===null?this:va(a).getRootNode(e)};ft.prototype.compareDocumentPosition=function(e){var a=Cr(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];Ka(this._fragmentFiber.child,!1,Ff,t,void 0,void 0);var i=va(a);if(t.length===0){if(t=i,ph(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(t=a)}a=this._fragmentFiber;var r=i=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=ag(a)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=va(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=va(t[0]),r=va(t[t.length-1]);var n=ph(this._fragmentFiber)?a.parentElement:i;if(n==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=n.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,n=n.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=a.compareDocumentPosition(e),l=r.compareDocumentPosition(e),s=o&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=i&&n&&o&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,a=i&&a===e||n&&r===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&a===e||!n&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||jw(a,this._fragmentFiber,t[0],t[t.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function jw(e,a,t,i,r){var n=ur(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!n)e:{for(;n!==null;){if(n.tag===7&&(n===a||n.alternate===a)){t=!0;break e}n=n.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(n===null)return n=r.ownerDocument,r===n||r===n.documentElement||r===n.body;e:{for(n=a,a=Cr(a);n!==null;){if(!(n.tag!==5&&n.tag!==3&&n.tag!==27||n!==a&&n.alternate!==a)){n=!0;break e}n=n.return}n=!1}return n}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!n)&&!(a=n===t)&&(a=Nd(t,n,hh),a===null?a=!1:(Ka(a,!0,w1,n,t),n=en,en=null,a=n!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!n)&&!(a=n===i)&&(a=Nd(i,n,hh),a===null?a=!1:(Ka(a,!0,L1,n,i),n=en,Rd=en=null,a=n!==null)),a):!1}function Pm(e,a){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ft.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(R(566));var a=[];Ka(this._fragmentFiber.child,!1,Ff,a,void 0,void 0);var t=e!==!1;if(a.length===0){var i=ag(this._fragmentFiber);if(i=t?i[1]||i[0]||Cr(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=va(i),Pm(e,t);return}if(i=va(i),i.nodeType!==9){if(i.nodeType===11){t="host"in i?i.host:null,t!==null&&t.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=t?a.length-1:0;i!==(t?-1:a.length);){var r=a[i];r.tag===6?(r=va(r),Pm(r,t)):va(r).scrollIntoView(e),i+=t?-1:1}};function Ww(e,a){return e=va(e),Nv(e,a),!1}function Nv(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function Pv(e,a){var t=a._eventListeners;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];e.addEventListener(r.type,r.attachedListener,En(r.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(n){for(var o=0,l=0;l<Dt.length;l++){var s=Dt[l];(s.fragmentInstance!==a||s.observer!==n||s.instance!==e)&&(Dt[o++]=s)}Dt.length=o,n.observe(e)}),Nv(e,a))}function Xw(e,a){var t=a._eventListeners;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];e.removeEventListener(r.type,r.attachedListener,En(r.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(n){typeof n.rootMargin=="string"?Vw(a,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function Oc(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var t=a;switch(a=a.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Oc(t),Vs(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function Qw(e,a,t,i){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Wo])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(n=e.getAttribute("rel"),n==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(n!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(n=e.getAttribute("src"),(n!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&n&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var n=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===n)return e}else return e;if(e=Ct(e.nextSibling),e===null)break}return null}function Kw(e,a,t){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ct(e.nextSibling),e===null))return null;return e}function zv(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ct(e.nextSibling),e===null))return null;return e}function Hc(e){return e.data==="$?"||e.data==="$~"}function Of(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Zw(e,a){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||t.readyState!=="loading")a();else{var i=function(){a(),t.removeEventListener("DOMContentLoaded",i)};t.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Ct(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var Uc=null;function zm(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(a===0)return Ct(e.nextSibling);a--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||a++}e=e.nextSibling}return null}function Fm(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(a===0)return e;a--}else t!=="/$"&&t!=="/&"||a++}e=e.previousSibling}return null}function Yw(e,a){function t(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return i}function $w(e){Em(function(){Em(function(a){return e(a)})})}function Fv(e,a,t){switch(a=Fo(t),e){case"html":if(e=a.documentElement,!e)throw Error(R(452));return e;case"head":if(e=a.head,!e)throw Error(R(453));return e;case"body":if(e=a.body,!e)throw Error(R(454));return e;default:throw Error(R(451))}}function Ov(e,a,t){for(var i in t){var r=t[i];t.hasOwnProperty(i)&&r!=null&&qe(e,a,i,null,Aw,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Xt&&(e.onclick=null),Vs(e)}function Bd(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);Vs(e)}var kt=new Map,Om=new Set;function Oo(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var wi=Be.d;Be.d={f:Jw,r:eL,D:aL,C:tL,L:iL,m:rL,X:oL,S:nL,M:lL};function Jw(){var e=wi.f(),a=iu();return e||a}function eL(e){var a=Fn(e);a!==null&&a.tag===5&&a.type==="form"?Lx(a):wi.r(e)}var qn=typeof document>"u"?null:document;function Hv(e,a,t){var i=qn;if(i&&typeof a=="string"&&a){var r=wt(a);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),Om.has(r)||(Om.add(r),e={rel:e,crossOrigin:t,href:a},i.querySelector(r)===null&&(a=i.createElement("link"),Ea(a,"link",e),Sa(a),i.head.appendChild(a)))}}function aL(e){wi.D(e),Hv("dns-prefetch",e,null)}function tL(e,a){wi.C(e,a),Hv("preconnect",e,a)}function iL(e,a,t){wi.L(e,a,t);var i=qn;if(i&&e&&a){var r='link[rel="preload"][as="'+wt(a)+'"]';a==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+wt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+wt(t.imageSizes)+'"]')):r+='[href="'+wt(e)+'"]';var n=r;switch(a){case"style":n=Bn(e);break;case"script":n=_n(e)}if(!(kt.has(n)||(e=Qe({rel:"preload",href:a==="image"&&t&&t.imageSrcSet?void 0:e,as:a},t),kt.set(n,e),i.querySelector(r)!==null||a==="style"&&i.querySelector($o(n))||a==="script"&&i.querySelector(Jo(n))))){var o=i.createElement("link");Ea(o,"link",e),a==="style"&&(o[xs]=!0,o.onload=o.onerror=function(){hg(o)}),Sa(o),i.head.appendChild(o)}}}function rL(e,a){wi.m(e,a);var t=qn;if(t&&e){var i=a&&typeof a.as=="string"?a.as:"script",r='link[rel="modulepreload"][as="'+wt(i)+'"][href="'+wt(e)+'"]',n=r;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":n=_n(e)}if(!kt.has(n)&&(e=Qe({rel:"modulepreload",href:e},a),kt.set(n,e),t.querySelector(r)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Jo(n)))return}i=t.createElement("link"),Ea(i,"link",e),Sa(i),t.head.appendChild(i)}}}function nL(e,a,t){wi.S(e,a,t);var i=qn;if(i&&e){var r=pn(i).hoistableStyles,n=Bn(e);a=a||"default";var o=r.get(n);if(!o){var l={loading:0,preload:null};if(o=i.querySelector($o(n)))l.loading=5;else{e=Qe({rel:"stylesheet",href:e,"data-precedence":a},t),(t=kt.get(n))&&Hf(e,t);var s=o=i.createElement("link");Sa(s),Ea(s,"link",e),s._p=new Promise(function(c,u){s.onload=c,s.onerror=u}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,ss(o,a,i)}o={type:"stylesheet",instance:o,count:1,state:l},r.set(n,o)}}}function oL(e,a){wi.X(e,a);var t=qn;if(t&&e){var i=pn(t).hoistableScripts,r=_n(e),n=i.get(r);n||(n=t.querySelector(Jo(r)),n||(e=Qe({src:e,async:!0},a),(a=kt.get(r))&&Uf(e,a),n=t.createElement("script"),Sa(n),Ea(n,"link",e),t.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},i.set(r,n))}}function lL(e,a){wi.M(e,a);var t=qn;if(t&&e){var i=pn(t).hoistableScripts,r=_n(e),n=i.get(r);n||(n=t.querySelector(Jo(r)),n||(e=Qe({src:e,async:!0,type:"module"},a),(a=kt.get(r))&&Uf(e,a),n=t.createElement("script"),Sa(n),Ea(n,"link",e),t.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},i.set(r,n))}}function Hm(e,a,t,i){var r=(r=Oi.current)?Oo(r):null;if(!r)throw Error(R(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Bn(t.href),a=pn(r).hoistableStyles,i=a.get(t),i||(i={type:"style",instance:null,count:0,state:null},a.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Bn(t.href);var n=pn(r).hoistableStyles,o=n.get(e);if(o||(r=r.ownerDocument||r,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},n.set(e,o),(n=r.querySelector($o(e)))?n._p||(o.instance=n,o.state.loading=5):(n=kt.get(e),n||(n={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},kt.set(e,n)),sL(r,e,n,o.state))),a&&i===null)throw Error(R(528,""));return o}if(a&&i!==null)throw Error(R(529,""));return null;case"script":return a=t.async,t=t.src,typeof t=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(t=_n(t),a=pn(r).hoistableScripts,i=a.get(t),i||(i={type:"script",instance:null,count:0,state:null},a.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(R(444,e))}}function Bn(e){return'href="'+wt(e)+'"'}function $o(e){return'link[rel="stylesheet"]['+e+"]"}function Uv(e){return Qe({},e,{"data-precedence":e.precedence,precedence:null})}function sL(e,a,t,i){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[xs]!==!0){i.loading=1;return}}else a=e.createElement("link"),a[xs]=!0,a.onload=a.onerror=hg.bind(null,a),Ea(a,"link",t),Sa(a),e.head.appendChild(a);i.preload=a,a.addEventListener("load",function(){return i.loading|=1}),a.addEventListener("error",function(){return i.loading|=2})}function _n(e){return'[src="'+wt(e)+'"]'}function Jo(e){return"script[async]"+e}function Um(e,a,t){if(a.count++,a.instance===null)switch(a.type){case"style":var i=e.querySelector('style[data-href~="'+wt(t.href)+'"]');if(i)return a.instance=i,Sa(i),i;var r=Qe({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),Sa(i),Ea(i,"style",r),ss(i,t.precedence,e),a.instance=i;case"stylesheet":r=Bn(t.href);var n=e.querySelector($o(r));if(n)return a.state.loading|=4,a.instance=n,Sa(n),n;i=Uv(t),(r=kt.get(r))&&Hf(i,r),n=(e.ownerDocument||e).createElement("link"),Sa(n);var o=n;return o._p=new Promise(function(l,s){o.onload=l,o.onerror=s}),Ea(n,"link",i),a.state.loading|=4,ss(n,t.precedence,e),a.instance=n;case"script":return n=_n(t.src),(r=e.querySelector(Jo(n)))?(a.instance=r,Sa(r),r):(i=t,(r=kt.get(n))&&(i=Qe({},t),Uf(i,r)),e=e.ownerDocument||e,r=e.createElement("script"),Sa(r),Ea(r,"link",i),e.head.appendChild(r),a.instance=r);case"void":return null;default:throw Error(R(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(i=a.instance,a.state.loading|=4,ss(i,t.precedence,e));return a.instance}function ss(e,a,t){for(var i=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=i.length?i[i.length-1]:null,n=r,o=0;o<i.length;o++){var l=i[o];if(l.dataset.precedence===a)n=l;else if(n!==r)break}n?n.parentNode.insertBefore(e,n.nextSibling):(a=t.nodeType===9?t.head:t,a.insertBefore(e,a.firstChild))}function Hf(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function Uf(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var us=null;function qm(e,a,t){if(us===null){var i=new Map,r=us=new Map;r.set(t,i)}else r=us,i=r.get(t),i||(i=new Map,r.set(t,i));if(i.has(e))return i;for(i.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var n=t[r];if(!(n[Wo]||n[Aa]||e==="link"&&n.getAttribute("rel")==="stylesheet")&&n.namespaceURI!=="http://www.w3.org/2000/svg"){var o=n.getAttribute(a)||"";o=e+o;var l=i.get(o);l?l.push(n):i.set(o,[n])}}return i}function qc(e,a,t){e=e.ownerDocument||e,e.head.insertBefore(t,a==="title"?e.querySelector("head > title"):null)}function uL(e,a,t){if(t===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence=="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function _m(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function qv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function _v(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Vm(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=_v(a),e.suspenseyImages.push(a)),e=fL.bind(e),a.decode().then(e,e))}function dL(e,a,t,i){if(t.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var r=Bn(i.href),n=a.querySelector($o(r));if(n){a=n._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=Ho.bind(e),a.then(e,e)),t.state.loading|=4,t.instance=n,Sa(n);return}n=a.ownerDocument||a,i=Uv(i),(r=kt.get(r))&&Hf(i,r),n=n.createElement("link"),Sa(n);var o=n;o._p=new Promise(function(l,s){o.onload=l,o.onerror=s}),Ea(n,"link",i),t.instance=n}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,a),(a=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=Ho.bind(e),a.addEventListener("load",t),a.addEventListener("error",t))}}var ds=0;function cL(e,a){return e.stylesheets&&e.count===0&&cs(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var i=setTimeout(function(){if(e.stylesheets&&cs(e,e.stylesheets),e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}},6e4+a);0<e.imgBytes&&ds===0&&(ds=62500*Dw());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&cs(e,e.stylesheets),e.unsuspend)){var n=e.unsuspend;e.unsuspend=null,n()}},(e.imgBytes>ds?50:800)+a);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(r)}}:null}function Vv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)cs(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function Ho(){this.count--,Vv(this)}function fL(){this.imgCount--,Vv(this)}var Us=null;function cs(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Us=new Map,a.forEach(pL,e),Us=null,Ho.call(e))}function pL(e,a){if(!(a.state.loading&4)){var t=Us.get(e);if(t)var i=t.get(null);else{t=new Map,Us.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),n=0;n<r.length;n++){var o=r[n];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(t.set(o.dataset.precedence,o),i=o)}i&&t.set(null,i)}r=a.instance,o=r.getAttribute("data-precedence"),n=t.get(o)||i,n===i&&t.set(null,r),t.set(o,r),this.count++,i=Ho.bind(this),r.addEventListener("load",i),r.addEventListener("error",i),n?n.parentNode.insertBefore(r,n.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),a.state.loading|=4}}var Rn={$$typeof:Wt,Provider:null,Consumer:null,_currentValue:cr,_currentValue2:cr,_threadCount:0};function hL(e,a,t,i,r,n,o,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=od(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=od(0),this.hiddenUpdates=od(null),this.identifierPrefix=i,this.onUncaughtError=r,this.onCaughtError=n,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function Gv(e,a,t,i,r,n,o,l,s,c,u,d){return e=new hL(e,a,t,o,s,c,u,d,l),a=1,n===!0&&(a|=24),n=Xa(3,null,null,a),e.current=n,n.stateNode=e,a=of(),a.refCount++,e.pooledCache=a,a.refCount++,n.memoizedState={element:i,isDehydrated:t,cache:a},uf(n),e}function jv(e){return e?(e=un,e):un}function Wv(e,a,t,i,r,n){r=jv(r),i.context===null?i.context=r:i.pendingContext=r,i=Ui(a),i.payload={element:t},n=n===void 0?null:n,n!==null&&(i.callback=n),t=qi(e,i,a),t!==null&&(Qa(t,e,a),xo(t,e,a))}function Gm(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<a?t:a}}function qf(e,a){Gm(e,a),(e=e.alternate)&&Gm(e,a)}function Xv(e){if(e.tag===13||e.tag===31){var a=Ar(e,67108864);a!==null&&Qa(a,e,67108864),qf(e,67108864)}}function jm(e){if(e.tag===13||e.tag===31){var a=dt();a=Xc(a);var t=Ar(e,a);t!==null&&Qa(t,e,a),qf(e,a)}}var Nn=!0;function mL(e,a,t,i){var r=me.T;me.T=null;var n=Be.p;try{Be.p=2,_f(e,a,t,i)}finally{Be.p=n,me.T=r}}function gL(e,a,t,i){var r=me.T;me.T=null;var n=Be.p;try{Be.p=8,_f(e,a,t,i)}finally{Be.p=n,me.T=r}}function _f(e,a,t,i){if(Nn){var r=_c(i);if(r===null)Dd(e,a,i,qs,t),Wm(e,i);else if(vL(r,e,a,t,i))i.stopPropagation();else if(Wm(e,i),a&4&&-1<xL.indexOf(e)){for(;r!==null;){var n=Fn(r);if(n!==null)switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var o=or(n.pendingLanes);if(o!==0){var l=n;for(l.pendingLanes|=2,l.entangledLanes|=2;o;){var s=1<<31-ut(o);l.entanglements[1]|=s,o&=~s}ei(n),(Ee&6)===0&&(Ps=lt()+500,Yo(0,!1))}}break;case 31:case 13:l=Ar(n,2),l!==null&&Qa(l,n,2),iu(),qf(n,2)}if(n=_c(i),n===null&&Dd(e,a,i,qs,t),n===r)break;r=n}r!==null&&i.stopPropagation()}else Dd(e,a,i,null,t)}}function _c(e){return e=Zc(e),Vf(e)}var qs=null;function Vf(e){if(qs=null,e=ur(e),e!==null){var a=_o(e);if(a===null)e=null;else{var t=a.tag;if(t===13){if(e=$m(a),e!==null)return e;e=null}else if(t===31){if(e=Jm(a),e!==null)return e;e=null}else if(t===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return qs=e,null}function Qv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(E1()){case ng:return 2;case og:return 8;case gs:case B1:return 32;case lg:return 268435456;default:return 32}default:return 32}}var Vc=!1,ji=null,Wi=null,Xi=null,Uo=new Map,qo=new Map,Ei=[],xL="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Wm(e,a){switch(e){case"focusin":case"focusout":ji=null;break;case"dragenter":case"dragleave":Wi=null;break;case"mouseover":case"mouseout":Xi=null;break;case"pointerover":case"pointerout":Uo.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":qo.delete(a.pointerId)}}function no(e,a,t,i,r,n){return e===null||e.nativeEvent!==n?(e={blockedOn:a,domEventName:t,eventSystemFlags:i,nativeEvent:n,targetContainers:[r]},a!==null&&(a=Fn(a),a!==null&&Xv(a)),e):(e.eventSystemFlags|=i,a=e.targetContainers,r!==null&&a.indexOf(r)===-1&&a.push(r),e)}function vL(e,a,t,i,r){switch(a){case"focusin":return ji=no(ji,e,a,t,i,r),!0;case"dragenter":return Wi=no(Wi,e,a,t,i,r),!0;case"mouseover":return Xi=no(Xi,e,a,t,i,r),!0;case"pointerover":var n=r.pointerId;return Uo.set(n,no(Uo.get(n)||null,e,a,t,i,r)),!0;case"gotpointercapture":return n=r.pointerId,qo.set(n,no(qo.get(n)||null,e,a,t,i,r)),!0}return!1}function Kv(e){var a=ur(e.target);if(a!==null){var t=_o(a);if(t!==null){if(a=t.tag,a===13){if(a=$m(t),a!==null){e.blockedOn=a,vh(e.priority,function(){jm(t)});return}}else if(a===31){if(a=Jm(t),a!==null){e.blockedOn=a,vh(e.priority,function(){jm(t)});return}}else if(a===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function fs(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var t=_c(e.nativeEvent);if(t===null){t=e.nativeEvent;var i=new t.constructor(t.type,t);Wd=i,t.target.dispatchEvent(i),Wd=null}else return a=Fn(t),a!==null&&Xv(a),e.blockedOn=t,!1;a.shift()}return!0}function Xm(e,a,t){fs(e)&&t.delete(a)}function bL(){Vc=!1,ji!==null&&fs(ji)&&(ji=null),Wi!==null&&fs(Wi)&&(Wi=null),Xi!==null&&fs(Xi)&&(Xi=null),Uo.forEach(Xm),qo.forEach(Xm)}function Wl(e,a){e.blockedOn===a&&(e.blockedOn=null,Vc||(Vc=!0,ba.unstable_scheduleCallback(ba.unstable_NormalPriority,bL)))}var Xl=null;function Qm(e){Xl!==e&&(Xl=e,ba.unstable_scheduleCallback(ba.unstable_NormalPriority,function(){Xl===e&&(Xl=null);for(var a=0;a<e.length;a+=3){var t=e[a],i=e[a+1],r=e[a+2];if(typeof i!="function"){if(Vf(i||t)===null)continue;break}var n=Fn(t);n!==null&&(e.splice(a,3),a-=3,sc(n,{pending:!0,data:r,method:t.method,action:i},i,r))}}))}function Pn(e){function a(s){return Wl(s,e)}ji!==null&&Wl(ji,e),Wi!==null&&Wl(Wi,e),Xi!==null&&Wl(Xi,e),Uo.forEach(a),qo.forEach(a);for(var t=0;t<Ei.length;t++){var i=Ei[t];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Ei.length&&(t=Ei[0],t.blockedOn===null);)Kv(t),t.blockedOn===null&&Ei.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(i=0;i<t.length;i+=3){var r=t[i],n=t[i+1],o=r[Za]||null;if(typeof n=="function")o||Qm(t);else if(o){var l=null;if(n&&n.hasAttribute("formAction")){if(r=n,o=n[Za]||null)l=o.formAction;else if(Vf(r)!==null)continue}else l=o.action;typeof l=="function"?t[i+1]=l:(t.splice(i,3),i-=3),Qm(t)}}}function Zv(){function e(n){n.canIntercept&&n.info==="react-transition"&&n.intercept({handler:function(){return new Promise(function(o){return r=o})},focusReset:"manual",scroll:"manual"})}function a(){r!==null&&(r(),r=null),i||setTimeout(t,20)}function t(){if(!i&&!navigation.transition){var n=navigation.currentEntry;n&&n.url!=null&&navigation.navigate(n.url,{state:n.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(t,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),r!==null&&(r(),r=null)}}}function Gf(e){this._internalRoot=e}ou.prototype.render=Gf.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(R(409));var t=a.current,i=dt();Wv(t,i,e,a,null,null)};ou.prototype.unmount=Gf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;Wv(e.current,2,null,e,null,null),iu(),a[zn]=null}};function ou(e){this._internalRoot=e}ou.prototype.unstable_scheduleHydration=function(e){if(e){var a=pg();e={blockedOn:null,target:e,priority:a};for(var t=0;t<Ei.length&&a!==0&&a<Ei[t].priority;t++);Ei.splice(t,0,e),t===0&&Kv(e)}};var Km=Zm.version;if(Km!=="19.3.1")throw Error(R(527,Km,"19.3.1"));Be.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(R(188)):(e=Object.keys(e).join(","),Error(R(268,e)));return e=y1(a),e=e!==null?eg(e):null,e=e===null?null:e.stateNode,e};var yL={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:me,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(oo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!oo.isDisabled&&oo.supportsFiber))try{Vo=oo.inject(yL),st=oo}catch{}var oo;lu.createRoot=function(e,a){if(!Ym(e))throw Error(R(299));var t=!1,i="",r=Tx,n=Ex,o=Bx;return a!=null&&(a.unstable_strictMode===!0&&(t=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(n=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError)),a=Gv(e,1,!1,null,null,t,i,null,r,n,o,Zv),e[zn]=a.current,Pf(e),new Gf(a)};lu.hydrateRoot=function(e,a,t){if(!Ym(e))throw Error(R(299));var i=!1,r="",n=Tx,o=Ex,l=Bx,s=null;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(l=t.onRecoverableError),t.formState!==void 0&&(s=t.formState)),a=Gv(e,1,!0,a,t??null,i,r,s,n,o,l,Zv),a.context=jv(null),t=a.current,i=dt(),i=Xc(i),r=Ui(i),r.callback=null,qi(t,r,i),t=i,a.current.lanes=t,jo(a,t),ei(a),e[zn]=a.current,Pf(e),new ou(a)};lu.version="19.3.1"});var eb=Ht((FC,Jv)=>{"use strict";function $v(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($v)}catch(e){console.error(e)}}$v(),Jv.exports=Yv()});var tb=Ht(su=>{"use strict";var wL=Symbol.for("react.transitional.element"),LL=Symbol.for("react.fragment");function ab(e,a,t){var i=null;if(t!==void 0&&(i=""+t),a.key!==void 0&&(i=""+a.key),"key"in a){t={};for(var r in a)r!=="key"&&(t[r]=a[r])}else t=a;return a=t.ref,{$$typeof:wL,type:e,key:i,ref:a!==void 0?a:null,props:t}}su.Fragment=LL;su.jsx=ab;su.jsxs=ab});var Ve=Ht((HC,ib)=>{"use strict";ib.exports=tb()});var Se=ue(ia(),1),M0=ue(eb(),1);var se=ue(ia(),1),Sb=ue(Xr(),1),Va=ue(ia(),1),we=ue(ia(),1),Cb=ue(Xr(),1),B=ue(Ve(),1),Re=ue(Ve(),1),We=ue(ia(),1),Eb=ue(Xr(),1),ta=ue(Ve(),1),Ne=ue(ia(),1),je=ue(Ve(),1),de=ue(Ve(),1),ti=ue(ia(),1),ir=ue(ia(),1),ee=ue(Ve(),1),da=ue(ia(),1),ie=ue(Ve(),1),ya=ue(ia(),1),ae=ue(Ve(),1),v=ue(Ve(),1),_b=ue(Ve(),1),Su=ue(ia(),1),Vb=ue(Ve(),1),nl=ue(ia(),1),fp=ue(Ve(),1),Cu=ue(ia(),1),Gb=ue(Ve(),1),Pr=ue(ia(),1),dC=ue(Xr(),1),jb=ue(Ve(),1);function Bt({size:e=14,className:a}){let t=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,B.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:a?`dui-spinner ${a}`:"dui-spinner","aria-hidden":"true",focusable:"false",children:t.map((i,r)=>(0,B.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.25,strokeLinecap:"round",opacity:Number((.18+r/11*.82).toFixed(2)),transform:`rotate(${i} 8 8)`},i))})}function rb({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})}function SL({size:e=13,className:a}){return(0,B.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:(0,B.jsxs)("g",{transform:"rotate(180 8 8)",children:[(0,B.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})})}function $f({size:e=12,className:a}){return(0,B.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:a,"aria-hidden":"true",focusable:"false",children:(0,B.jsx)("path",{d:"M12.5 2.5H3.5C2.94772 2.5 2.5 2.94772 2.5 3.5V12.5C2.5 13.0523 2.94772 13.5 3.5 13.5H12.5C13.0523 13.5 13.5 13.0523 13.5 12.5V3.5C13.5 2.94772 13.0523 2.5 12.5 2.5Z",fill:"currentColor"})})}function CL({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:5,y:1.5,width:6,height:9,rx:3}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.35 8.675C3.075 11.3 5.2 13.125 8 13.125C10.8 13.125 12.925 11.3 13.65 8.675M8 13.125V15"})]})}function up({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.5 2.5L13.5 13.5",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M13.5 2.5L2.5 13.5",stroke:"currentColor"})]})}function Nr({size:e=12,className:a}){return(0,B.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.25 8.5L5.49732 11.7473C5.90519 12.1552 6.57263 12.1344 6.95426 11.7018L13.75 4",stroke:"currentColor"})})}function jf({size:e=12,className:a}){return(0,B.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6 12L9.29289 8.70711C9.68342 8.31658 9.68342 7.68342 9.29289 7.29289L6 4",stroke:"currentColor"})})}function Rr({size:e=12,className:a}){return(0,B.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6",stroke:"currentColor"})})}function tl({size:e=14,className:a}){return(0,B.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12 10L8.70711 6.70711C8.31658 6.31658 7.68342 6.31658 7.29289 6.70711L4 10",stroke:"currentColor"})})}function gu({size:e=13,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 2V14",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 8H14",stroke:"currentColor"})]})}function kL({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:6.5,stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4V8.5L11 10",stroke:"currentColor"})]})}function IL({size:e=13,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.28149 3.88831H14.7187",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.41602 3.88833V2.47962C5.41602 2.29282 5.52492 2.11366 5.71876 1.98157C5.9126 1.84948 6.17551 1.77527 6.44964 1.77527H9.55053C9.82466 1.77527 10.0876 1.84948 10.2814 1.98157C10.4753 2.11366 10.5842 2.29282 10.5842 2.47962V3.88833",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.57349 3.88831L3.19366 13.2943C3.21937 13.5502 3.33952 13.7872 3.53065 13.9593C3.72178 14.1313 3.97016 14.2259 4.22729 14.2246H11.7728C12.0299 14.2259 12.2783 14.1313 12.4694 13.9593C12.6605 13.7872 12.7807 13.5502 12.8064 13.2943L13.4266 3.88831",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.44946 6.98926V11.1238",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.55054 6.98926V11.1238",stroke:"currentColor"})]})}function AL({size:e=12,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.3329 7.91346C10.3996 7.95195 10.3996 8.04818 10.3329 8.08667L6.78304 10.1362C6.71638 10.1747 6.63304 10.1266 6.63304 10.0496L6.63304 5.95055C6.63304 5.87357 6.71638 5.82546 6.78304 5.86395L10.3329 7.91346Z",stroke:"currentColor"})]})}function nb({size:e=11,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01503 8.0001L5.6964 8.0001C6.41913 8.0001 6.78049 8.0001 7.12115 7.91951C7.4232 7.84804 7.71233 7.73014 7.97821 7.57C8.27809 7.38939 8.5364 7.13669 9.05303 6.63129L11.3281 4.40564",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01221 7.9999L5.6964 7.9999C6.41913 7.9999 6.78049 7.9999 7.12115 8.08049C7.4232 8.15196 7.71233 8.26986 7.97821 8.43C8.27809 8.61061 8.5364 8.86331 9.05303 9.36871L11.3281 11.5944",stroke:"currentColor"}),(0,B.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:3.3079,r:1.56962,stroke:"currentColor"}),(0,B.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:12.6921,r:1.56962,stroke:"currentColor"})]})}function bu({size:e=13,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:1.52075,y:4.07373,width:10.3932,height:10.3932,rx:2,stroke:"currentColor"}),(0,B.jsx)("path",{d:"M11.9792 1.53296C13.36 1.53296 14.4792 2.65225 14.4792 4.03296V9.42847C14.4792 10.3756 13.9521 11.1987 13.1755 11.6228V10.3298C13.3652 10.0787 13.4792 9.7674 13.4792 9.42847V4.03296C13.4792 3.20453 12.8077 2.53296 11.9792 2.53296H6.58374C6.27966 2.53301 5.99684 2.6235 5.7605 2.77905H4.42358C4.85652 2.03463 5.66056 1.53304 6.58374 1.53296H11.9792Z",fill:"currentColor"})]})}function ML({size:e=13,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4.29199V9.79199",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.708V11.708",stroke:"currentColor"})]})}function yu({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,B.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V13.2246C13.9996 14.0489 13.3036 14.6738 12.5 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5ZM3.5 2.32617C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H12.5C12.8004 13.6738 12.9996 13.4489 13 13.2246V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5Z",fill:"currentColor"})]})}function kb({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.5 5V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H5",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V5",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M14.5 11V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H11",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V11",stroke:"currentColor"}),(0,B.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:3,stroke:"currentColor"})]})}function dp({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.875 3C5.875 6.33333 7.54167 8 10.875 8C7.54167 8 5.875 9.66667 5.875 13C5.875 9.66667 4.20833 8 0.875 8C4.20833 8 5.875 6.33333 5.875 3Z",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 1.55823C12.375 3.39156 13.2917 4.30823 15.125 4.30823C13.2917 4.30823 12.375 5.22489 12.375 7.05823C12.375 5.22489 11.4583 4.30823 9.625 4.30823C11.4583 4.30823 12.375 3.39156 12.375 1.55823Z",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 10.4418C12.375 11.7751 13.0417 12.4418 14.375 12.4418C13.0417 12.4418 12.375 13.1084 12.375 14.4418C12.375 13.1084 11.7083 12.4418 10.375 12.4418C11.7083 12.4418 12.375 11.7751 12.375 10.4418Z",stroke:"currentColor"})]})}function wu({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.58727 11.8586C9.55061 11.8586 11.9529 9.45637 11.9529 6.49304C11.9529 3.5297 9.55061 1.12744 6.58727 1.12744C3.62394 1.12744 1.22168 3.5297 1.22168 6.49304C1.22168 9.45637 3.62394 11.8586 6.58727 11.8586Z",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2991 10.3933L14.7783 14.8725",stroke:"currentColor"})]})}function ob({size:e=12,className:a,filled:t=!1}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z",fill:t?"currentColor":"none",stroke:"currentColor",strokeLinejoin:"round"}),(0,B.jsx)("path",{d:"M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z",fill:"currentColor"})]})}function DL({size:e=12,className:a}){return(0,B.jsx)(Db,{size:e,className:a})}function TL({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,strokeLinecap:"round",strokeLinejoin:"round",className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8.481371 2.304371 a1.159971 1.159971 0 0 0-.962742 0 L2.547971 4.566371 a.580029 .580029 0 0 0 0 1.0614 l4.9764 2.267829 a1.159971 1.159971 0 0 0 .962829 0 l4.9764-2.262 a.580029 .580029 0 0 0 0-1.0614Z",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.199971 8 a.580029 .580029 0 0 0 .336429 .527829 l4.987971 2.267742 a1.159971 1.159971 0 0 0 .957 0 l4.9764-2.262 A.580029 .580029 0 0 0 13.800029 8",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.199971 10.899971 a.580029 .580029 0 0 0 .336429 .527829 l4.987971 2.267829 a1.159971 1.159971 0 0 0 .957 0 l4.9764-2.262 A.580029 .580029 0 0 0 13.800029 10.899971",stroke:"currentColor"})]})}function Ib({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 2.5H3.5C3.23478 2.5 2.98043 2.60536 2.79289 2.79289C2.60536 2.98043 2.5 3.23478 2.5 3.5V13.5C2.5 13.7652 2.60536 14.0196 2.79289 14.2071C2.98043 14.3946 3.23478 14.5 3.5 14.5H12.5C12.7652 14.5 13.0196 14.3946 13.2071 14.2071C13.3946 14.0196 13.5 13.7652 13.5 13.5V3.5C13.5 3.23478 13.3946 2.98043 13.2071 2.79289C13.0196 2.60536 12.7652 2.5 12.5 2.5H11",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 0.5V7.5",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 5L8 7.5L10.5 5",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 11H10.5",stroke:"currentColor"})]})}function Ab({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:".75 .75 14.5 14.5",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 5.71481C12.9673 8.39663 14.1182 11.5938 12.8562 12.8559C11.5942 14.1179 8.39706 12.9669 5.71518 10.2851C3.03333 7.60323 1.88236 4.40608 3.14441 3.14403C4.40644 1.882 7.6036 3.03297 10.2854 5.71481Z",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 10.2851C7.6036 12.9669 4.40644 14.1179 3.14441 12.8559C1.88236 11.5938 3.03333 8.39663 5.71518 5.71481C8.39706 3.03297 11.5942 1.882 12.8562 3.14403C14.1182 4.40608 12.9673 7.60323 10.2854 10.2851Z",stroke:"currentColor"}),(0,B.jsx)("path",{d:"M8.86291 8.0002C8.86291 8.47549 8.47762 8.86087 8.00224 8.86087C7.52694 8.86087 7.1416 8.47549 7.1416 8.0002C7.1416 7.52485 7.52694 7.13953 8.00224 7.13953C8.47762 7.13953 8.86291 7.52485 8.86291 8.0002Z",fill:"currentColor"})]})}function Mb({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 3L7 8L2 13",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9 13H14",stroke:"currentColor"})]})}function EL({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.27612 1.5L4.52612 14.5",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.4739 1.5L9.72388 14.5",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.39868 5.5H14.0681",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.93188 10.5H13.6013",stroke:"currentColor"})]})}function Db({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8.85596 2.19971H4.19971C3.09514 2.19971 2.19971 3.09514 2.19971 4.19971V11.8003C2.19971 12.9049 3.09514 13.8003 4.19971 13.8003H11.8003C12.9049 13.8003 13.8003 12.9049 13.8003 11.8003V7.89893",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.7849 8.23878L13.888 2.13574",stroke:"currentColor"})]})}function BL({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99986 14.0887C11.3626 14.0887 14.0886 11.3627 14.0886 7.99998C14.0886 4.63727 11.3626 1.91125 7.99986 1.91125C4.63715 1.91125 1.91113 4.63727 1.91113 7.99998C1.91113 11.3627 4.63715 14.0887 7.99986 14.0887Z",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.34619 8H13.6538",stroke:"currentColor",strokeLinecap:"square"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99976 14.0889C9.23509 14.0889 10.1743 11.3629 10.1743 8.00006C10.1743 4.63739 9.23509 1.91138 7.99976 1.91138",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99973 14.0889C6.76445 14.0889 5.8252 11.3629 5.8252 8.00006C5.8252 4.63739 6.76445 1.91138 7.99973 1.91138",stroke:"currentColor"})]})}function Tb({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.75 6.69646C5.75 6.29865 5.88196 5.90976 6.12919 5.57899C6.37643 5.24821 6.72783 4.99041 7.13896 4.83817C7.5501 4.68593 8.0025 4.6461 8.43895 4.72371C8.87541 4.80132 9.27632 4.99289 9.59099 5.27419C9.90566 5.55549 10.12 5.91388 10.2068 6.30406C10.2936 6.69423 10.249 7.09866 10.0787 7.4662C9.90843 7.83373 9.62004 8.14787 9.25003 8.36889C9.19476 8.4019 9.13803 8.43262 9.08004 8.46099C8.52566 8.73217 8 9.20817 8 9.82532",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.7416V11.7416",stroke:"currentColor"})]})}function RL({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,strokeLinecap:"round",strokeLinejoin:"round",className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:2.6,y:3.35,width:7.6,height:5.4,rx:1.8,stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.4 3.35V1.85",stroke:"currentColor"}),(0,B.jsx)("circle",{cx:5.05,cy:6.05,r:.65,fill:"currentColor"}),(0,B.jsx)("circle",{cx:7.75,cy:6.05,r:.65,fill:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.15 13.85C2.15 11.45 4 10.45 6.4 10.45C8.8 10.45 10.65 11.45 10.65 13.85",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.95 4.45H12.15C12.9 4.45 13.4 4.95 13.4 5.7V7.5C13.4 8.25 12.9 8.75 12.15 8.75H11.95",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.9 10.95C13.05 11.3 13.8 12.2 13.85 13.85",stroke:"currentColor"})]})}function NL({size:e=14,className:a}){return(0,B.jsxs)("svg",{width:e,height:e,viewBox:".5 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,B.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,B.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V7.61328L13 8.68164V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H8.32812L7.39258 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5Z",fill:"currentColor"}),(0,B.jsx)("path",{d:"M8.97212 14.3693C9.17511 14.5723 9.37811 14.7753 9.5811 14.9783C9.67012 14.8953 9.75914 14.8123 9.84815 14.7293C11.4505 13.2352 13.0528 11.7411 14.6551 10.247C14.7441 10.164 14.8331 10.081 14.9221 9.99803C14.5989 9.6748 14.2756 9.35157 13.9524 9.02834C13.8694 9.11736 13.7864 9.20637 13.7034 9.29539C12.2093 10.8977 10.7152 12.5 9.22113 14.1023C9.13813 14.1913 9.05513 14.2803 8.97212 14.3693Z",fill:"currentColor"}),(0,B.jsx)("path",{d:"M11.6323 13.7841C11.6323 14.0395 11.6323 14.295 11.6323 14.5504C11.6812 14.5523 11.7301 14.5543 11.779 14.5562C12.659 14.5913 13.539 14.6263 14.419 14.6614C14.4679 14.6633 14.5168 14.6653 14.5657 14.6672C14.5657 14.3339 14.5657 14.0006 14.5657 13.6672C14.5168 13.6692 14.4679 13.6711 14.419 13.6731C13.539 13.7081 12.659 13.7432 11.779 13.7783C11.7301 13.7802 11.6812 13.7821 11.6323 13.7841Z",fill:"currentColor"})]})}function lb(e,a,t){if(!t||t.length===0)return null;let i=Math.max(0,Math.min(a,e.length)),r=i;for(;r>0&&!/\s/.test(e[r-1]);)r-=1;let n=e.slice(r,i);if(!n)return null;let o=[...t].filter(l=>typeof l.char=="string"&&l.char.length>0).sort((l,s)=>s.char.length-l.char.length);for(let l of o)if(n.startsWith(l.char))return{trigger:l,char:l.char,startIndex:r,endIndex:i,query:n.slice(l.char.length)};return null}function Dr(e,a){if(!e)return 0;let t=e.toLowerCase();if(!t)return 0;if(t===a)return 100;if(t.startsWith(a))return 82;let i=t.indexOf(a);if(i>0){let d=t[i-1];return d===" "||d==="/"||d==="-"||d==="_"||d==="."?68-Math.min(12,i):52-Math.min(20,i)}let r=0,n=0,o=0,l=-1,s=-1;for(let d=0;d<t.length&&r<a.length;d+=1)t[d]===a[r]?(l===-1&&(l=d),s=d,r+=1,n+=1,n>o&&(o=n)):n=0;if(r<a.length)return 0;let c=Math.max(1,s-l+1),u=a.length/c;return Math.round(14+u*14+Math.min(10,o*2))}function PL(e,a){let t=a.trim().toLowerCase();if(!t)return 1;let i=[Dr(e.label,t)*1,Dr(e.value,t)*.92,Dr(e.secondaryLabel,t)*.78,Dr(e.description,t)*.65,Dr(e.meta,t)*.55,Dr(e.group,t)*.45,Dr(e.id,t)*.5];return Math.max(...i)}function cu(e){if(e.length===0)return{sections:[],flatItems:[],hasGroups:!1};let a=!1,t=new Map,i=[],r="\0__ungrouped__";for(let l of e){let s=typeof l.group=="string"?l.group.trim():"";s&&(a=!0);let c=s||r,u=t.get(c);u||(u=[],t.set(c,u),i.push(c)),u.push(l)}let n=[],o=[];for(let l of i){let s=t.get(l)??[],c=[];for(let u of s){let d=o.length;o.push(u),c.push({item:u,flatIndex:d})}n.push({group:l===r?null:l,items:c})}return{sections:n,flatItems:o,hasGroups:a}}function zL(e,a){let t=a.trim();if(!t)return[...e];let i=[];return e.forEach((r,n)=>{let o=PL(r,t);o>0&&i.push({item:r,score:o,index:n})}),i.sort((r,n)=>n.score-r.score||r.index-n.index),i.map(r=>r.item)}function FL(e,a,t,i="insert"){let r=e.slice(0,a.startIndex),n=e.slice(a.endIndex);if(i==="consume")return r.endsWith(" ")&&n.startsWith(" ")?{text:`${r}${n.slice(1)}`,cursor:r.length}:r.length===0&&n.startsWith(" ")?{text:n.slice(1),cursor:0}:{text:`${r}${n}`,cursor:r.length};let o=a.trigger.keepTriggerOnInsert??!0,l=t.value??t.label,s=t.insertText!==void 0?t.insertText:o?l.startsWith(a.char)?l:`${a.char}${l}`:l,u=s.length>0&&!/\s$/.test(s)&&!/^\s/.test(n)?`${s} `:s,d=`${r}${u}${n}`,f=r.length+u.length;return{text:d,cursor:f}}function OL(e,a){return e==="#"?a==="en"?"Tags":"\u6807\u7B7E":e==="@"?a==="en"?"References":"\u5F15\u7528":e==="/"?a==="en"?"Commands":"\u5FEB\u6377\u547D\u4EE4":a==="en"?"Suggestions":"\u5EFA\u8BAE"}function HL(e,a){if(e.icon!==void 0&&e.icon!==null)return e.icon;let t=(e.kind||"").toLowerCase();return t==="command"||a==="/"?(0,Re.jsx)(Mb,{size:15,className:"dui-trigger-item-icon"}):t==="folder"||t==="directory"?(0,Re.jsx)(TL,{size:15,className:"dui-trigger-item-icon"}):t==="note"||t==="file"||t==="doc"?(0,Re.jsx)(yu,{size:15,className:"dui-trigger-item-icon"}):t==="search"?(0,Re.jsx)(wu,{size:15,className:"dui-trigger-item-icon"}):t==="tag"||a==="#"?(0,Re.jsx)("span",{className:"dui-trigger-item-glyph","aria-hidden":"true",children:"#"}):a==="@"?(0,Re.jsx)("span",{className:"dui-trigger-item-glyph","aria-hidden":"true",children:"@"}):(0,Re.jsx)(dp,{size:15,className:"dui-trigger-item-icon"})}function UL(e){let a=e.margin??8,t=e.gap??6,i=Math.max(180,Math.round(e.viewportWidth||1024)),r=Math.max(160,Math.round(e.viewportHeight||768)),n=e.preferredMaxHeight??320,o=e.preferredPlacement??"above",l=Math.max(140,i-a*2),s=typeof e.anchorRect.width=="number"&&e.anchorRect.width>0?e.anchorRect.width:Math.max(0,e.anchorRect.right-e.anchorRect.left),c=Math.min(e.minWidth??200,l),u=Math.min(e.maxWidth??l,l),d=Math.round(Math.min(u,Math.max(c,s))),f=Math.max(a,i-d-a),p=Math.round(Math.max(a,Math.min(e.anchorRect.left,f))),b=e.anchorRect.top-a-t,y=r-e.anchorRect.bottom-a-t,C=Math.min(180,n),h=o;o==="above"&&b<C&&y>b?h="below":o==="below"&&y<C&&b>y&&(h="above");let g=Math.min(80,Math.max(48,r-a*2));if(h==="above"){let A=Math.round(r-e.anchorRect.top+t),M=Math.max(a,r-a-g),_=Math.max(a,Math.min(A,M)),U=Math.round(Math.min(n,Math.max(g,r-_-a)));return{left:p,bottom:_,width:d,maxHeight:U,placement:h}}let m=Math.round(e.anchorRect.bottom+t),x=Math.max(a,r-a-g),w=Math.max(a,Math.min(m,x)),I=Math.round(Math.min(n,Math.max(g,r-w-a)));return{left:p,top:w,width:d,maxHeight:I,placement:h}}var qL=typeof window<"u"?we.useLayoutEffect:we.useEffect;function sb({open:e,char:a,title:t,query:i,items:r,loading:n=!1,activeIndex:o,emptyText:l,placement:s="above",locale:c="zh",className:u,onHoverIndex:d,onSelectItem:f,popoverRef:p,anchorRef:b,portal:y=!0}){let C=(0,we.useRef)(null),h=(0,we.useRef)(null),[g,m]=(0,we.useState)(null),[x,w]=(0,we.useState)(void 0),I=(0,we.useMemo)(()=>cu(r),[r]),A=(0,we.useCallback)(T=>{h.current=T,p&&"current"in p&&(p.current=T)},[p]),M=y&&!!b&&typeof document<"u"&&!!document.body,_=(0,we.useCallback)(()=>{if(!M||typeof window>"u")return;let T=b?.current;if(!T)return;let H=T.getBoundingClientRect();m(UL({anchorRect:{top:H.top,bottom:H.bottom,left:H.left,right:H.right,width:H.width},viewportWidth:window.innerWidth,viewportHeight:window.innerHeight,preferredPlacement:s}));let P=T.closest("[data-theme]")?.getAttribute("data-theme")||void 0;w(P)},[b,s,M]);if(qL(()=>{if(!e||!M){m(null);return}_();let T=P=>{h.current&&P.target instanceof Node&&h.current.contains(P.target)||_()};window.addEventListener("resize",T),window.addEventListener("scroll",T,!0);let H=null;return b?.current&&typeof ResizeObserver<"u"&&(H=new ResizeObserver(()=>_()),H.observe(b.current)),()=>{window.removeEventListener("resize",T),window.removeEventListener("scroll",T,!0),H?.disconnect()}},[e,M,_,b]),(0,we.useEffect)(()=>{if(!e||!C.current)return;let T=C.current.querySelector('[data-active="true"]');T&&typeof T.scrollIntoView=="function"&&T.scrollIntoView({block:"nearest"})},[e,o,I.flatItems.length]),!e)return null;let U=t||OL(a,c),K=l||(c==="en"?"No matches":"\u6CA1\u6709\u5339\u914D\u9879"),q=I.flatItems.length,oe=q>0?Math.max(0,Math.min(o,q-1)):-1,N=!I.hasGroups||!!(i&&i.trim().length>0),G=M&&g!==null,Y=G?g.placement:s,le=G?{position:"fixed",left:`${g.left}px`,right:"auto",top:g.top!==void 0?`${g.top}px`:void 0,bottom:g.bottom!==void 0?`${g.bottom}px`:void 0,width:`${g.width}px`,maxHeight:`${g.maxHeight}px`}:void 0,$=(0,Re.jsxs)("div",{ref:A,className:[M?"dui-root dui-trigger-popover dui-trigger-popover-portaled":"dui-trigger-popover",u||""].filter(Boolean).join(" "),"data-theme":M?x:void 0,"data-placement":Y,"data-grouped":I.hasGroups?"true":void 0,style:le,role:"listbox","aria-label":U,children:[N&&(0,Re.jsxs)("div",{className:"dui-trigger-head",children:[(0,Re.jsxs)("div",{className:"dui-trigger-head-left",children:[a&&(0,Re.jsx)("span",{className:"dui-trigger-char-badge dui-mono","aria-hidden":"true",children:a}),(0,Re.jsx)("span",{className:"dui-trigger-title",children:U}),i&&(0,Re.jsx)("span",{className:"dui-trigger-query",children:i})]}),(0,Re.jsx)("span",{className:"dui-trigger-hint dui-num","aria-hidden":"true",children:"\u2191\u2193 \xB7 \u23CE"})]}),(0,Re.jsx)("div",{ref:C,className:"dui-trigger-list",children:n?(0,Re.jsxs)("div",{className:"dui-trigger-empty",children:[(0,Re.jsx)(Bt,{size:12}),(0,Re.jsx)("span",{children:c==="en"?"Loading\u2026":"\u52A0\u8F7D\u4E2D\u2026"})]}):q===0?(0,Re.jsx)("div",{className:"dui-trigger-empty",children:K}):I.sections.map((T,H)=>(0,Re.jsxs)("div",{className:"dui-trigger-group",role:"group","aria-label":T.group??void 0,children:[T.group&&(0,Re.jsx)("div",{className:"dui-trigger-group-label","aria-hidden":"true",children:T.group}),T.items.map(({item:P,flatIndex:L})=>{let k=L===oe,O=!!(P.description||P.meta);return(0,Re.jsxs)("button",{type:"button",role:"option","aria-selected":k,"data-active":k?"true":void 0,"data-kind":P.kind||void 0,className:"dui-trigger-item",onMouseDown:Q=>{Q.preventDefault()},onMouseEnter:()=>d?.(L),onClick:()=>f(P),children:[(0,Re.jsx)("span",{className:"dui-trigger-item-lead","aria-hidden":"true",children:HL(P,a)}),(0,Re.jsxs)("span",{className:"dui-trigger-item-main",children:[(0,Re.jsx)("span",{className:"dui-trigger-item-label",children:P.label}),P.secondaryLabel&&(0,Re.jsx)("span",{className:"dui-trigger-item-secondary",children:P.secondaryLabel})]}),O&&(0,Re.jsxs)("span",{className:"dui-trigger-item-aside",children:[P.description&&(0,Re.jsx)("span",{className:"dui-trigger-item-desc",title:P.description,children:P.description}),P.meta&&(0,Re.jsx)("span",{className:"dui-trigger-item-meta dui-num",children:P.meta})]})]},P.id)})]},T.group??`section-${H}`))})]});return M?(0,Cb.createPortal)($,document.body):$}function _L({value:e,onChange:a,textareaRef:t,anchorRef:i,portal:r=!0,triggers:n,disabled:o=!1,placement:l="above",locale:s="zh",onAddChip:c}){let[u,d]=(0,we.useState)(null),[f,p]=(0,we.useState)([]),[b,y]=(0,we.useState)(!1),[C,h]=(0,we.useState)(0),g=(0,we.useRef)(null),m=(0,we.useRef)(!1),x=(0,we.useRef)(null),w=(0,we.useRef)(0),I=(0,we.useRef)(e);I.current=e;let A=(0,we.useRef)(a);A.current=a;let M=(0,we.useRef)(c);M.current=c;let _=(0,we.useRef)(n);_.current=n;let U=!!(n&&n.length>0&&!o),K=(0,we.useCallback)(()=>{d(k=>(k&&(x.current=`${k.startIndex}:${k.char}:${k.query}`),null)),y(!1)},[]),q=(0,we.useCallback)((k,O)=>{if(!U||m.current){U||d(null);return}let Q=k??I.current,E=t.current,z=O!==void 0?O:E&&typeof E.selectionStart=="number"?E.selectionStart:Q.length,X=lb(Q,z,_.current);if(!X){x.current=null,d(null);return}let re=`${X.startIndex}:${X.char}:${X.query}`;if(x.current===re){d(null);return}x.current=null,d(X)},[U,t]);(0,we.useEffect)(()=>{U||(d(null),p([]),y(!1))},[U]),(0,we.useEffect)(()=>{if(!u)return;let k=`${u.char}${u.query}`;e.slice(u.startIndex,u.endIndex)!==k&&(d(null),y(!1))},[e,u]);let oe=u?.char,N=u?.query??"",G=u?.trigger;(0,we.useEffect)(()=>{if(!G){p([]),y(!1),h(0);return}let k=++w.current;if(h(0),G.getItems){try{let Q=G.getItems(N);if(Q&&typeof Q.then=="function")y(!0),Q.then(E=>{if(w.current!==k)return;let z=Array.isArray(E)?E:[];p(cu(z).flatItems),y(!1)}).catch(()=>{w.current===k&&(p([]),y(!1))});else{let E=Array.isArray(Q)?Q:[];p(cu(E).flatItems),y(!1)}}catch{p([]),y(!1)}return}let O=G.items??[];p(cu(zL(O,N)).flatItems),y(!1)},[G,oe,N]),(0,we.useEffect)(()=>{if(!u)return;let k=O=>{let Q=O.target;Q&&(t.current?.contains(Q)||g.current?.contains(Q)||K())};return document.addEventListener("mousedown",k),()=>document.removeEventListener("mousedown",k)},[u,K,t]);let Y=(0,we.useCallback)(k=>{if(!u)return;let O=u.trigger.onSelect?.(k);k.chip&&M.current?.(k.chip);let Q=O==="consume"?"consume":"insert",E=FL(I.current,u,k,Q),z=lb(E.text,E.cursor,_.current);x.current=z?`${z.startIndex}:${z.char}:${z.query}`:null,d(null),y(!1),A.current(E.text),typeof window<"u"&&window.requestAnimationFrame(()=>{let X=t.current;X&&(X.focus(),typeof X.setSelectionRange=="function"&&X.setSelectionRange(E.cursor,E.cursor))})},[u,t]),le=(0,we.useCallback)(k=>{if(!u)return!1;let O=k.nativeEvent;if(O.isComposing||m.current||O.keyCode===229)return!1;if(k.key==="Escape")return k.preventDefault(),k.stopPropagation(),K(),!0;if(f.length===0)return!1;if(k.key==="ArrowDown")return k.preventDefault(),k.stopPropagation(),h(Q=>(Q+1)%f.length),!0;if(k.key==="ArrowUp")return k.preventDefault(),k.stopPropagation(),h(Q=>(Q-1+f.length)%f.length),!0;if(k.key==="Enter"&&!k.shiftKey||k.key==="Tab"){k.preventDefault(),k.stopPropagation();let Q=Math.max(0,Math.min(C,f.length-1)),E=f[Q];return E&&Y(E),!0}return!1},[u,f,C,K,Y]),$=(0,we.useCallback)(()=>{m.current=!0},[]),T=(0,we.useCallback)(k=>{m.current=!1;let O=k.currentTarget;q(O.value,O.selectionStart??O.value.length)},[q]),H=!!u,P=i??t,L=(0,we.useMemo)(()=>({open:H,char:u?.char,title:u?.trigger.title,query:u?.query,items:f,loading:b,activeIndex:C,emptyText:u?.trigger.emptyText,placement:l,locale:s,onHoverIndex:h,onSelectItem:Y,popoverRef:g,anchorRef:P,portal:r}),[H,u,f,b,C,l,s,Y,P,r]);return{isOpen:H,activeTrigger:u,items:f,loading:b,activeIndex:C,setActiveIndex:h,selectItem:Y,dismiss:K,syncCursor:q,handleKeyDown:le,handleCompositionStart:$,handleCompositionEnd:T,popoverProps:L}}var ub={none:"Off",minimal:"Min",low:"Low",medium:"Medium",high:"High",xhigh:"XHigh",max:"Max"};function ai(e){return!!(e&&typeof e=="object"&&!Array.isArray(e))}function Wf(e){if(!ai(e))return null;let a=typeof e.provider=="string"?e.provider.trim():"",t=typeof e.model=="string"?e.model.trim():"";if(!a||!t)return null;let i=typeof e.reasoningEffort=="string"&&e.reasoningEffort.trim()?e.reasoningEffort.trim():void 0;return{provider:a,model:t,...i?{reasoningEffort:i}:{}}}function VL(e){if(typeof e=="string"&&e.trim()){let r=e.trim();return{id:r,name:Jf(r)}}if(!ai(e))return null;let a=typeof e.id=="string"?e.id.trim():"";if(!a)return null;let t=typeof e.name=="string"&&e.name.trim()?e.name.trim():Jf(a),i=typeof e.description=="string"&&e.description.trim()?e.description.trim():void 0;return{id:a,name:t,...i?{description:i}:{}}}function GL(e){if(!ai(e))return null;let a=typeof e.id=="string"?e.id.trim():"";if(!a)return null;let t=typeof e.name=="string"&&e.name.trim()?e.name.trim():a,i=typeof e.description=="string"&&e.description.trim()?e.description.trim():void 0,r;if(ai(e.reasoning)&&Array.isArray(e.reasoning.efforts)){let n=e.reasoning.efforts.map(VL).filter(o=>o!==null);if(n.length>0){let o=typeof e.reasoning.defaultEffort=="string"&&e.reasoning.defaultEffort.trim()?e.reasoning.defaultEffort.trim():void 0;r={efforts:n,...o?{defaultEffort:o}:{}}}}return{id:a,name:t,...i?{description:i}:{},...r?{reasoning:r}:{}}}function jL(e){if(!ai(e))return null;let a=typeof e.id=="string"?e.id.trim():"";if(!a)return null;let t=typeof e.name=="string"&&e.name.trim()?e.name.trim():a,r=(Array.isArray(e.models)?e.models:[]).map(GL).filter(n=>n!==null);return r.length===0?null:{id:a,name:t,models:r}}function Bb(e){if(!ai(e))return null;let a=ai(e.catalog)?e.catalog:e,t=Array.isArray(a.groups)?a.groups:Array.isArray(a.providers)?a.providers:null;if(!t)return null;let i=t.map(jL).filter(u=>u!==null);if(i.length===0)return null;let r=ai(e.effective)?Wf(e.effective.primary):null,n=ai(e.configured)?Wf(e.configured.primary):null,l=Wf(a.default)??r??n??null,s=Array.isArray(a.routableProviders)?a.routableProviders.filter(u=>typeof u=="string"&&u.length>0):void 0,c=Array.isArray(a.failures)?a.failures.filter(ai).map(u=>({id:typeof u.id=="string"?u.id:"",name:typeof u.name=="string"?u.name:"",message:typeof u.message=="string"?u.message:""})).filter(u=>u.id||u.message):void 0;return{default:l,...s?{routableProviders:s}:{},groups:i,...c&&c.length>0?{failures:c}:{}}}async function WL(){if(typeof globalThis>"u")return null;let a=globalThis.DSHApp;if(!a)return null;let t=[typeof a.agent?.getModelCatalog=="function"?()=>a.agent.getModelCatalog():void 0,typeof a.llm?.models=="function"?()=>a.llm.models():void 0,typeof a.llm?.getModels=="function"?()=>a.llm.getModels():void 0,typeof a.agent?.listModels=="function"?()=>a.agent.listModels():void 0];for(let i of t)if(i)try{let r=await i(),n=Bb(r);if(n&&n.groups.length>0)return n}catch{}return null}function XL(e){return!e||!Array.isArray(e.groups)?0:e.groups.reduce((a,t)=>a+t.models.length,0)}function QL(e,a){let t=a.trim().toLowerCase();if(!t)return[...e];let i=[];for(let r of e){let o=r.name.toLowerCase().includes(t)||r.id.toLowerCase().includes(t)?r.models:r.models.filter(l=>l.name.toLowerCase().includes(t)||l.id.toLowerCase().includes(t)||(l.description?l.description.toLowerCase().includes(t):!1));o.length>0&&i.push({...r,models:o})}return i}function Jf(e,a){let t=a?.find(r=>r.id===e);if(t?.name)return t.name;let i=e.trim().toLowerCase();return ub[i]?ub[i]:e.length>0?e[0].toUpperCase()+e.slice(1):e}function KL(e,a,t="zh"){let i=e&&e.groups.length>0&&e.groups[0].models.length>0?{provider:e.groups[0].id,model:e.groups[0].models[0].id,...e.groups[0].models[0].reasoning?.defaultEffort?{reasoningEffort:e.groups[0].models[0].reasoning.defaultEffort}:{}}:null,r=a??e?.default??i,n,o;if(r&&e&&(n=e.groups.find(d=>d.id===r.provider),o=n?.models.find(d=>d.id===r.model),!o))for(let d of e.groups){let f=d.models.find(p=>p.id===r.model);if(f){n=d,o=f;break}}let l=o?.reasoning?.efforts??[],s=l.length>0?r?.reasoningEffort&&l.some(d=>d.id===r.reasoningEffort)?r.reasoningEffort:o?.reasoning?.defaultEffort??l[0]?.id:r?.reasoningEffort,c=s?Jf(s,l):void 0,u=o?.name??r?.model??(t==="en"?"Default model":"\u9ED8\u8BA4\u6A21\u578B");return{selection:r,modelName:u,providerName:n?.name,matchedModel:o,effortId:s,effortLabel:c,supportedEfforts:l}}function ZL(e,a,t){let i=e.reasoning?.efforts??[],r;return i.length>0&&(r=t?.reasoningEffort&&i.some(o=>o.id===t.reasoningEffort)?t.reasoningEffort:e.reasoning?.defaultEffort??i[0]?.id),{provider:a,model:e.id,...r?{reasoningEffort:r}:{}}}function YL(e){let a=e.margin??8,t=e.gap??6,i=Math.max(180,Math.round(e.viewportWidth||1024)),r=Math.max(160,Math.round(e.viewportHeight||768)),n=e.preferredWidth??280,o=e.preferredMaxHeight??360,l=e.preferredPlacement??"above",s=Math.max(140,i-a*2),c=Math.round(Math.min(n,s)),u=e.triggerRect.right-c,d=Math.max(a,i-c-a),f=Math.round(Math.max(a,Math.min(u,d))),p=e.triggerRect.top-a-t,b=r-e.triggerRect.bottom-a-t,y=Math.min(200,o),C=l;l==="above"&&p<y&&b>p?C="below":l==="below"&&b<y&&p>b&&(C="above");let h=Math.min(80,Math.max(48,r-a*2));if(C==="above"){let I=Math.round(r-e.triggerRect.top+t),A=Math.max(a,r-a-h),M=Math.max(a,Math.min(I,A)),_=Math.round(Math.min(o,Math.max(h,r-M-a)));return{left:f,bottom:M,width:c,maxHeight:_,placement:C}}let g=Math.round(e.triggerRect.bottom+t),m=Math.max(a,r-a-h),x=Math.max(a,Math.min(g,m)),w=Math.round(Math.min(o,Math.max(h,r-x-a)));return{left:f,top:x,width:c,maxHeight:w,placement:C}}var $L=typeof window<"u"?We.useLayoutEffect:We.useEffect;function db({value:e,catalog:a,loadCatalog:t,onChange:i,disabled:r=!1,compact:n=!1,placement:o="above",autoSelectDefault:l=!1,locale:s="zh",className:c}){let[u,d]=(0,We.useState)(null),[f,p]=(0,We.useState)(!1),[b,y]=(0,We.useState)(!1),[C,h]=(0,We.useState)(!1),[g,m]=(0,We.useState)(""),[x,w]=(0,We.useState)(null),[I,A]=(0,We.useState)(void 0),M=(0,We.useRef)(null),_=(0,We.useRef)(null),U=(0,We.useRef)(null),K=(0,We.useRef)(null),q=(0,We.useRef)(!1),oe=(0,We.useCallback)(()=>{if(typeof window>"u")return;let k=_.current;if(!k)return;let O=k.getBoundingClientRect();w(YL({triggerRect:{top:O.top,bottom:O.bottom,left:O.left,right:O.right,width:O.width},viewportWidth:window.innerWidth,viewportHeight:window.innerHeight,preferredPlacement:o}));let Q=M.current?.closest("[data-theme]")?.getAttribute("data-theme")||void 0;A(Q)},[o]),N=a!==void 0?a:u,G=(0,We.useCallback)(async()=>{if(a===void 0){p(!0);try{let k=t?Bb(await t()):await WL();d(k),l&&!q.current&&!e&&k?.default&&i&&(q.current=!0,i(k.default))}catch{}finally{p(!1)}}},[a,t,l,e,i]);(0,We.useEffect)(()=>{if(a!==void 0){l&&!q.current&&!e&&a?.default&&i&&(q.current=!0,i(a.default));return}G()},[a,G,l,e,i]),$L(()=>{if(!C){w(null);return}oe();let k=Q=>{U.current&&Q.target instanceof Node&&U.current.contains(Q.target)||oe()};window.addEventListener("resize",k),window.addEventListener("scroll",k,!0);let O=null;return _.current&&typeof ResizeObserver<"u"&&(O=new ResizeObserver(()=>oe()),O.observe(_.current)),()=>{window.removeEventListener("resize",k),window.removeEventListener("scroll",k,!0),O?.disconnect()}},[C,oe]),(0,We.useEffect)(()=>{if(!C)return;let k=Q=>{let E=Q.target;E&&(M.current?.contains(E)||U.current?.contains(E)||h(!1))},O=Q=>{Q.key==="Escape"&&(Q.preventDefault(),h(!1),_.current?.focus())};return document.addEventListener("mousedown",k),document.addEventListener("keydown",O),()=>{document.removeEventListener("mousedown",k),document.removeEventListener("keydown",O)}},[C]);let Y=(0,We.useMemo)(()=>XL(N),[N]),le=Y>6;(0,We.useEffect)(()=>{C&&le&&K.current?.focus()},[C,le]);let $=(0,We.useMemo)(()=>KL(N,e,s),[N,e,s]),T=(0,We.useMemo)(()=>N?QL(N.groups,g):[],[N,g]);if(Y===0&&!e)return null;let H=async(k,O)=>{if(!i){O&&h(!1);return}y(!0);try{await i(k),O&&h(!1)}finally{y(!1)}},P=Y>0&&!r,L=$.effortLabel?`${$.modelName} \xB7 ${$.effortLabel}`:$.modelName;return(0,ta.jsxs)("div",{ref:M,className:["dui-model-selector",n?"dui-model-selector-compact":"",c||""].filter(Boolean).join(" "),children:[(0,ta.jsxs)("button",{ref:_,type:"button",className:"dui-model-trigger",disabled:r||b||!P,"aria-haspopup":"menu","aria-expanded":C,"aria-label":s==="en"?`Model: ${L}`:`\u9009\u62E9\u6A21\u578B\uFF1A${L}`,title:L,onClick:()=>{P&&(C?h(!1):(m(""),oe(),h(!0),a===void 0&&G()))},children:[(0,ta.jsx)("span",{className:"dui-model-trigger-name",children:$.modelName}),$.effortLabel&&(0,ta.jsx)("span",{className:"dui-model-trigger-effort",children:$.effortLabel}),b||f&&Y===0?(0,ta.jsx)(Bt,{size:11}):(0,ta.jsx)(Rr,{size:11,className:C?"dui-model-trigger-chevron dui-model-chevron-open":"dui-model-trigger-chevron"})]}),C&&(()=>{let k=typeof document<"u"&&!!document.body,O=x?.placement??o,Q=x?{position:"fixed",left:`${x.left}px`,right:"auto",top:x.top!==void 0?`${x.top}px`:void 0,bottom:x.bottom!==void 0?`${x.bottom}px`:void 0,width:`${x.width}px`,maxHeight:`${x.maxHeight}px`}:void 0,E=(0,ta.jsxs)("div",{ref:U,className:k?"dui-root dui-model-popover dui-model-popover-portaled":"dui-model-popover","data-theme":k?I:void 0,"data-placement":O,style:Q,role:"menu","aria-label":s==="en"?"Select model":"\u9009\u62E9\u6A21\u578B",children:[le&&(0,ta.jsxs)("div",{className:"dui-model-search-wrap",children:[(0,ta.jsx)(wu,{size:13,className:"dui-model-search-icon"}),(0,ta.jsx)("input",{ref:K,type:"text",className:"dui-model-search",value:g,placeholder:s==="en"?"Filter models\u2026":"\u641C\u7D22\u6A21\u578B\u2026","aria-label":s==="en"?"Filter models":"\u641C\u7D22\u6A21\u578B",onChange:z=>m(z.target.value)})]}),(0,ta.jsx)("div",{className:"dui-model-list",children:T.length===0?(0,ta.jsx)("div",{className:"dui-model-empty",children:s==="en"?"No matching models":"\u672A\u627E\u5230\u5339\u914D\u7684\u6A21\u578B"}):T.map(z=>(0,ta.jsxs)("div",{className:"dui-model-group",role:"group","aria-label":z.name,children:[(0,ta.jsx)("div",{className:"dui-model-group-label",children:z.name}),z.models.map(X=>{let re=$.selection?.provider===z.id&&$.selection?.model===X.id;return(0,ta.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":re,"data-selected":re?"true":void 0,className:"dui-model-option",disabled:b,onClick:()=>{let be=ZL(X,z.id,$.selection),W=!!(X.reasoning&&X.reasoning.efforts.length>0&&!re);H(be,!W)},children:[(0,ta.jsxs)("span",{className:"dui-model-option-main",children:[(0,ta.jsx)("span",{className:"dui-model-option-name",children:X.name}),X.description&&(0,ta.jsx)("span",{className:"dui-model-option-desc",children:X.description})]}),re&&(0,ta.jsx)("span",{className:"dui-model-option-check","aria-hidden":"true",children:(0,ta.jsx)(Nr,{size:13})})]},`${z.id}/${X.id}`)})]},z.id))}),$.supportedEfforts.length>0&&$.selection&&(0,ta.jsxs)("div",{className:"dui-model-effort-section",children:[(0,ta.jsx)("span",{className:"dui-model-effort-title",children:s==="en"?"Reasoning effort":"\u63A8\u7406\u5F3A\u5EA6"}),(0,ta.jsx)("div",{className:"dui-model-effort-pills",role:"group","aria-label":s==="en"?"Reasoning effort":"\u63A8\u7406\u5F3A\u5EA6",children:$.supportedEfforts.map(z=>{let X=$.effortId===z.id;return(0,ta.jsx)("button",{type:"button",className:"dui-model-effort-pill","data-active":X?"true":void 0,"aria-pressed":X,disabled:b,title:z.description||z.name,onClick:()=>{H({provider:$.selection.provider,model:$.selection.model,reasoningEffort:z.id},!0)},children:z.name},z.id)})})]})]});return k?(0,Eb.createPortal)(E,document.body):E})()]})}var al=16e3,JL=.25;function eS(e,a,t=al){if(e.length===0||a<=0)return new Float32Array(0);if(a===t)return e;let i=a/t,r=Math.max(1,Math.round(e.length/i)),n=new Float32Array(r);for(let o=0;o<r;o+=1){let l=o*i,s=Math.floor(l),c=Math.min(s+1,e.length-1),u=l-s;n[o]=e[s]*(1-u)+e[c]*u}return n}function aS(e,a=al){let n=e.length*2,o=new ArrayBuffer(44+n),l=new DataView(o),s=(u,d)=>{for(let f=0;f<d.length;f+=1)l.setUint8(u+f,d.charCodeAt(f))};s(0,"RIFF"),l.setUint32(4,36+n,!0),s(8,"WAVE"),s(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,a,!0),l.setUint32(28,a*1*2,!0),l.setUint16(32,1*2,!0),l.setUint16(34,16,!0),s(36,"data"),l.setUint32(40,n,!0);let c=44;for(let u=0;u<e.length;u+=1){let d=Math.max(-1,Math.min(1,e[u])),f=d<0?Math.round(d*32768):Math.round(d*32767);l.setInt16(c,f,!0),c+=2}return new Uint8Array(o)}function tS(e){let t=[];for(let i=0;i<e.length;i+=32768){let r=e.subarray(i,Math.min(i+32768,e.length)),n="";for(let o=0;o<r.length;o+=1)n+=String.fromCharCode(r[o]);t.push(n)}return btoa(t.join(""))}function iS(e){let a=0;for(let r of e)a+=r.length;let t=new Float32Array(a),i=0;for(let r of e)t.set(r,i),i+=r.length;return t}async function rS(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let a=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),t=window.AudioContext||window.webkitAudioContext;if(!t){for(let u of a.getTracks())u.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let i=new t;if(i.state==="suspended")try{await i.resume()}catch{}let r=i.createMediaStreamSource(a),n=i.createScriptProcessor(4096,1,1),o=i.createGain();o.gain.value=0;let l=[],s=!0;n.onaudioprocess=u=>{if(!s)return;let d=u.inputBuffer.getChannelData(0),f=new Float32Array(d.length);if(f.set(d),l.push(f),e){let p=0;for(let y=0;y<d.length;y+=1)p+=d[y]*d[y];let b=Math.sqrt(p/Math.max(1,d.length));e(Math.min(1,b*5))}},r.connect(n),n.connect(o),o.connect(i.destination);let c=()=>{s=!1;try{n.disconnect()}catch{}try{r.disconnect()}catch{}try{o.disconnect()}catch{}for(let u of a.getTracks())try{u.stop()}catch{}try{i.close()}catch{}};return{cancel:()=>{c()},stop:async()=>{let u=i.sampleRate||48e3;c();let d=iS(l),f=eS(d,u,al),p=f.length/al;if(p<JL)throw new Error("RECORDING_TOO_SHORT");let b=aS(f,al);return{audioBase64:tS(b),durationSeconds:p,byteLength:b.byteLength}}}}var cb=320,nS=2800,oS=[.55,.95,.72,1,.6];function fb(e){return e||(typeof globalThis>"u"?void 0:globalThis.DSHApp?.stt)}function uu(e){if(!e||typeof e!="object")return"";let a=e,t=a.value&&typeof a.value=="object"?a.value:null,i=a.text??a.transcript??t?.text??t?.transcript??"";return typeof i=="string"?i.trim():""}function pb({onTranscript:e,transcribeAudio:a,sttHelper:t,available:i,disabled:r=!1,compact:n=!1,iconOnly:o=!1,mode:l="hybrid",locale:s="zh",className:c}){let[u,d]=(0,Ne.useState)("idle"),[f,p]=(0,Ne.useState)("hold"),[b,y]=(0,Ne.useState)(0),[C,h]=(0,Ne.useState)(0),[g,m]=(0,Ne.useState)(null),x=(0,Ne.useRef)(null),w=(0,Ne.useRef)("idle"),I=(0,Ne.useRef)("hold"),A=(0,Ne.useRef)(0),M=(0,Ne.useRef)(0),_=(0,Ne.useRef)("none"),U=(0,Ne.useRef)(null),K=(0,Ne.useRef)(null),q=(0,Ne.useRef)(null);w.current=u,I.current=f;let oe=fb(t),N=!!(oe?.recordStart&&oe?.recordStop),G=!!oe?.startRecording,Y=typeof navigator<"u"&&!!navigator.mediaDevices?.getUserMedia&&!!(a||oe?.transcribe),le=i!==void 0?i:N||G||Y,$=(0,Ne.useCallback)(()=>{U.current!==null&&(window.clearInterval(U.current),U.current=null),K.current!==null&&(window.clearInterval(K.current),K.current=null)},[]),T=(0,Ne.useCallback)(()=>{q.current!==null&&(window.clearTimeout(q.current),q.current=null)},[]),H=(0,Ne.useCallback)((j,S)=>{T(),m({short:j,detail:S||j}),d("error"),q.current=window.setTimeout(()=>{m(null),d(F=>F==="error"?"idle":F)},nS)},[T]);(0,Ne.useEffect)(()=>()=>{$(),T(),x.current?.cancel().catch(()=>{}),x.current=null},[$,T]);let P=(0,Ne.useCallback)(async()=>{let j=fb(t);if(j?.recordStart&&j?.recordStop){let F=await j.recordStart();if(F&&F.ok===!1)throw new Error("HELPER_MIC_START_FAILED");return j.recordLevel&&(K.current=window.setInterval(()=>{j.recordLevel?.().then(Z=>{Z&&typeof Z.level=="number"&&y(Math.max(0,Math.min(1,Z.level)))}).catch(()=>{})},100)),{stop:async()=>{let Z=await j.recordStop({transcribe:!a}),ne=uu(Z);if(ne)return ne;if(Z?.wavBase64&&a)return(await a(Z.wavBase64)).trim();if(Z?.wavBase64&&j.transcribe)return uu(await j.transcribe({wavBase64:Z.wavBase64}));if(Z?.durationMs!==void 0&&Z.durationMs<250)throw new Error("RECORDING_TOO_SHORT");return""},cancel:async()=>{await j.recordCancel?.().catch(()=>{})}}}if(j?.startRecording&&!a){let F=await j.startRecording({onLevel:Z=>y(Math.max(0,Math.min(1,Z)))});return{stop:async()=>uu(await F.stop()),cancel:async()=>{await F.cancel().catch(()=>{})}}}let S=await rS(F=>{y(F)});return{stop:async()=>{let F=await S.stop();if(a)return(await a(F.audioBase64)).trim();if(j?.transcribe)return uu(await j.transcribe({wavBase64:F.audioBase64}));throw new Error("SPEECH_UNAVAILABLE")},cancel:async()=>{S.cancel()}}},[t,a]),L=(0,Ne.useCallback)(async()=>{$();let j=x.current;if(x.current=null,!j){d("idle"),h(0),y(0);return}d("transcribing"),y(0);try{let S=(await j.stop()).trim();S?(m(null),d("idle"),e(S)):H(s==="en"?"No speech detected":"\u672A\u8BC6\u522B\u5230\u8BED\u97F3")}catch(S){let F=S instanceof Error?S.message:String(S);F==="RECORDING_TOO_SHORT"?H(s==="en"?"Too short":"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED"):F==="SPEECH_UNAVAILABLE"?H(s==="en"?"Voice unavailable":"\u8BED\u97F3\u4E0D\u53EF\u7528"):H(s==="en"?"Transcription failed":"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",F)}finally{h(0)}},[$,s,e,H]),k=(0,Ne.useCallback)(()=>{$(),T(),w.current==="starting"&&(_.current="cancel");let j=x.current;x.current=null,j&&j.cancel().catch(()=>{}),m(null),d("idle"),y(0),h(0)},[T,$]),O=(0,Ne.useCallback)(async j=>{if(!(r||!le)&&!(w.current!=="idle"&&w.current!=="error")){T(),m(null),y(0),h(0),p(j),I.current=j,_.current="none",A.current=Date.now(),d("starting");try{let S=await P(),F=_.current;if(_.current="none",F==="cancel"){$(),await S.cancel().catch(()=>{}),d("idle");return}if(x.current=S,M.current=Date.now(),F==="finish"){await L();return}F==="lock"&&(p("locked"),I.current="locked"),d("recording"),U.current=window.setInterval(()=>{h((Date.now()-M.current)/1e3)},100)}catch(S){$(),_.current="none";let F=S instanceof Error?S.message:String(S);/Permission|NotAllowed|denied/i.test(F)?H(s==="en"?"Mic denied":"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",F):H(s==="en"?"Mic unavailable":"\u9EA6\u514B\u98CE\u4E0D\u53EF\u7528",F)}}},[le,T,$,r,L,s,H,P]);(0,Ne.useEffect)(()=>{if(u!=="recording"||f!=="locked")return;let j=S=>{S.key==="Escape"&&(S.preventDefault(),k())};return window.addEventListener("keydown",j),()=>window.removeEventListener("keydown",j)},[u,f,k]);let Q=(0,Ne.useCallback)(j=>{if(!(j.button!==0&&j.pointerType==="mouse")&&(j.preventDefault(),!(r||!le||w.current==="transcribing"))){if(w.current==="recording"&&I.current==="locked"){L();return}if(w.current==="starting"&&I.current==="locked"){k();return}if(l==="toggle"){O("locked");return}try{j.currentTarget.setPointerCapture(j.pointerId)}catch{}O("hold")}},[O,k,le,r,L,l]),E=(0,Ne.useCallback)(j=>{try{j.currentTarget.hasPointerCapture(j.pointerId)&&j.currentTarget.releasePointerCapture(j.pointerId)}catch{}if(l==="toggle"||I.current==="locked")return;let S=Date.now()-A.current;if(w.current==="starting"){l==="hybrid"&&S<cb?(_.current="lock",p("locked"),I.current="locked"):_.current="cancel";return}w.current==="recording"&&(l==="hybrid"&&S<cb?(p("locked"),I.current="locked"):L())},[L,l]),z=(0,Ne.useCallback)(j=>{if(j.key==="Escape"&&(w.current==="recording"||w.current==="starting")){j.preventDefault(),k();return}(j.key===" "||j.key==="Enter")&&!j.repeat&&(j.preventDefault(),w.current==="recording"?L():(w.current==="idle"||w.current==="error")&&O(l==="hold"?"hold":"locked"))},[O,k,L,l]),X=(0,Ne.useCallback)(j=>{l==="hold"&&(j.key===" "||j.key==="Enter")&&(j.preventDefault(),w.current==="recording"&&L())},[L,l]),re=u==="recording"&&f==="locked",be=u==="recording"&&f==="hold",W=le?u==="recording"?re?"recording-locked":"recording":u:"unavailable",ce=s==="en"?l==="hold"?"Hold to speak":l==="toggle"?"Voice":"Tap or hold":l==="hold"?"\u6309\u4F4F\u8BF4\u8BDD":l==="toggle"?"\u70B9\u51FB\u8BF4\u8BDD":"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",J=le?u==="error"&&g?g.detail:re?s==="en"?"Click to finish (Esc cancels)":"\u70B9\u51FB\u5B8C\u6210\uFF08Esc \u53D6\u6D88\uFF09":be?s==="en"?"Release to transcribe":"\u677E\u5F00\u5B8C\u6210\u8BC6\u522B":s==="en"?"Hold to speak or tap to lock recording":"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3":s==="en"?"Voice input unavailable":"\u8BED\u97F3\u8F93\u5165\u6682\u4E0D\u53EF\u7528",Ze=["dui-voice-capsule",n?"dui-voice-capsule-compact":"",o&&u==="idle"?"dui-voice-capsule-icon":"",c||""].filter(Boolean).join(" ");return(0,je.jsxs)("span",{className:Ze,"data-state":W,title:J,children:[(0,je.jsx)("button",{type:"button",className:"dui-voice-main",disabled:r||!le||u==="transcribing","aria-label":J,"aria-pressed":u==="recording",onPointerDown:Q,onPointerUp:E,onPointerCancel:()=>{I.current!=="locked"&&k()},onKeyDown:z,onKeyUp:X,children:u==="starting"||u==="transcribing"?(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)(Bt,{size:13}),(0,je.jsx)("span",{className:"dui-voice-text",children:u==="starting"?s==="en"?"Starting\u2026":"\u51C6\u5907\u4E2D\u2026":s==="en"?"Transcribing\u2026":"\u8BC6\u522B\u4E2D\u2026"})]}):u==="recording"?(0,je.jsxs)(je.Fragment,{children:[re?(0,je.jsx)("span",{className:"dui-voice-stop-dot","aria-hidden":"true",children:(0,je.jsx)($f,{size:8})}):(0,je.jsx)("span",{className:"dui-voice-rec-dot","aria-hidden":"true"}),(0,je.jsx)("span",{className:"dui-voice-bars","aria-hidden":"true",children:oS.map((j,S)=>{let F=Math.round(4+Math.min(1,b*j+.14)*10);return(0,je.jsx)("span",{className:"dui-voice-bar",style:{height:`${F}px`}},S)})}),(0,je.jsxs)("span",{className:"dui-voice-timer dui-num",children:[C.toFixed(1),"s"]}),(0,je.jsx)("span",{className:"dui-voice-hint",children:re?s==="en"?"Done":"\u70B9\u51FB\u5B8C\u6210":s==="en"?"Release":"\u677E\u5F00\u5B8C\u6210"})]}):u==="error"&&g?(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)(ML,{size:13}),(0,je.jsx)("span",{className:"dui-voice-text",role:"alert",children:g.short})]}):(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)(CL,{size:14}),!o&&(0,je.jsx)("span",{className:"dui-voice-text",children:le?ce:s==="en"?"No mic":"\u8BED\u97F3\u4E0D\u53EF\u7528"})]})}),re&&(0,je.jsx)("button",{type:"button",className:"dui-voice-cancel","aria-label":s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",title:s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",onClick:j=>{j.stopPropagation(),k()},children:(0,je.jsx)(up,{size:11})})]})}function lS(e){let{isRunning:a,hasText:t,supportSteerQueue:i,hasOnStop:r,disabled:n,submitting:o}=e,l=!n&&!o&&t;return a&&!t&&r?{primaryAction:"stop",enterMode:i?"steer":"send",canSend:!1,showQueueButton:!1,showSecondaryStop:!1}:a&&t&&i?{primaryAction:"steer",enterMode:"steer",canSend:l,showQueueButton:!0,showSecondaryStop:r}:{primaryAction:"send",enterMode:a&&i?"steer":"send",canSend:l,showQueueButton:!1,showSecondaryStop:!!(a&&t&&r)}}var sS=20;function uS(e,a){if(typeof a=="number"&&Number.isFinite(a)&&a>=1){let t=e==="compact-rect"?6:16;return Math.max(26,Math.round(a*sS+t))}return e==="compact-rect"?22:e==="hero"?54:36}function dS({value:e,defaultValue:a="",onChange:t,placeholder:i,autoFocus:r=!1,disabled:n=!1,submitting:o=!1,stopping:l=!1,maxInputHeight:s,minRows:c,variant:u="default",isRunning:d=!1,queuedCount:f=0,onSend:p,onStop:b,supportSteerQueue:y=!0,contextChips:C,onRemoveContextChip:h,onAddContextChip:g,triggers:m,triggerPlacement:x="above",showAddButton:w,addButtonLabel:I,onAddClick:A,leading:M,leftSlot:_,trailingExtra:U,footerLeft:K,footerRight:q,showVoice:oe=!0,voiceProps:N,showModelSelector:G=!1,model:Y,modelCatalog:le,loadModelCatalog:$,onModelChange:T,modelDisabled:H=!1,error:P=null,locale:L="zh",className:k,formClassName:O,inputRef:Q}){let[E,z]=(0,Va.useState)(a),X=e!==void 0,re=X?e:E,be=(0,Va.useRef)(null),W=(0,Va.useRef)(null),ce=(0,Va.useCallback)(te=>{be.current=te,typeof Q=="function"?Q(te):Q&&"current"in Q&&(Q.current=te)},[Q]),J=u==="compact-rect",Ze=u==="hero",j=uS(u,c),S=s??(J?128:Ze?200:160),F=c??(Ze?2:1),Z=(0,Va.useCallback)(te=>{X||z(te),t?.(te)},[X,t]),ne=_L({value:re,onChange:Z,textareaRef:be,anchorRef:W,portal:!(J&&x==="below"),triggers:m,disabled:n,placement:x,locale:L,onAddChip:g});(0,Va.useEffect)(()=>{r&&be.current?.focus()},[r]),(0,Va.useEffect)(()=>{let te=be.current;if(!te)return;if(re.length===0){te.style.height=`${j}px`,te.style.overflowY="hidden";return}te.style.height="auto";let Fa=te.scrollHeight,Hr=Math.min(S,Math.max(j,Fa));te.style.height=`${Hr}px`,te.style.overflowY=Fa>S?"auto":"hidden"},[re,S,j]);let oa=re.trim().length>0,Pe=(0,Va.useMemo)(()=>lS({isRunning:d,hasText:oa,supportSteerQueue:y,hasOnStop:!!b,disabled:n,submitting:o}),[d,oa,y,b,n,o]),Ft=(0,Va.useCallback)(te=>{if(!Pe.canSend)return;let Fa=re.trim();Fa&&(X||z(""),p(Fa,te))},[Pe.canSend,X,p,re]),Li=te=>{te?.preventDefault(),Pe.canSend&&Ft(Pe.enterMode)},Fr=(0,Va.useCallback)(te=>{let Fa=te.trim();if(!Fa)return;let Hr=re.trim();Z(Hr?`${Hr} ${Fa}`:Fa),be.current?.focus()},[Z,re]),Te=w??!!A,He=I||(L==="en"?"Add context or attachment":"\u6DFB\u52A0\u5185\u5BB9"),ka=i||(d&&y?L==="en"?"Type to steer (Enter) or queue (\u2318Enter)\u2026":"\u8F93\u5165\u5185\u5BB9\u63D2\u8BDD\uFF08Enter\uFF09\u6216\u6392\u961F\uFF08\u2318Enter\uFF09\u2026":L==="en"?"Ask anything\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),Ja=x==="below"?"below":"above",Le=()=>!f||f<=0?null:(0,de.jsx)("span",{className:"dui-composer-queued-pill dui-num",role:"status","aria-live":"polite",children:L==="en"?`${f} queued`:`\u5DF2\u6392\u961F ${f} \u6761`}),ht=()=>Te?(0,de.jsx)("button",{type:"button",className:"dui-composer-add-btn",disabled:n||!A,"aria-label":He,title:He,onClick:A,children:(0,de.jsx)(gu,{size:15})}):null,et=()=>(0,de.jsxs)("div",{className:"dui-composer-actions",children:[Pe.showQueueButton&&(0,de.jsx)("button",{type:"button",className:"dui-composer-queue-btn","data-action":"queue",disabled:!Pe.canSend,"aria-label":L==="en"?"Queue message":"\u6392\u961F\u53D1\u9001",title:L==="en"?"Queue message (\u2318Enter)":"\u6392\u961F\u53D1\u9001 (\u2318Enter)",onClick:()=>Ft("queue"),children:L==="en"?"Queue":"\u6392\u961F"}),Pe.showSecondaryStop&&b&&(0,de.jsx)("button",{type:"button",className:"dui-composer-stop-secondary","data-action":"stop-secondary",disabled:l,"aria-label":L==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:L==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:b,children:l?(0,de.jsx)(Bt,{size:12}):(0,de.jsx)($f,{size:10})}),Pe.primaryAction==="stop"&&b?(0,de.jsx)("button",{type:"button",className:"dui-composer-send dui-composer-send-stop","data-action":"stop",disabled:l,"aria-label":L==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:L==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:b,children:l?(0,de.jsx)(Bt,{size:13}):(0,de.jsx)($f,{size:11})}):Pe.primaryAction==="steer"?(0,de.jsxs)("button",{type:"submit",className:J?"dui-composer-send dui-composer-send-steer":"dui-composer-send dui-composer-send-steer dui-composer-send-steer-pill","data-action":"steer","data-mode":"steer",disabled:!Pe.canSend,"aria-busy":o||void 0,"aria-label":L==="en"?"Steer send":"\u63D2\u8BDD\u53D1\u9001",title:L==="en"?"Steer send (Enter)":"\u63D2\u8BDD\u53D1\u9001 (Enter)",children:[!J&&(0,de.jsx)("span",{className:"dui-composer-steer-label",children:L==="en"?"Steer":"\u63D2\u8BDD"}),o?(0,de.jsx)(Bt,{size:13}):(0,de.jsx)(rb,{size:J?14:15})]}):(0,de.jsx)("button",{type:"submit",className:"dui-composer-send","data-action":"send","data-mode":"send",disabled:!Pe.canSend,"aria-busy":o||void 0,"aria-label":L==="en"?"Send":"\u53D1\u9001",title:L==="en"?"Send (Enter)":"\u53D1\u9001 (Enter)",children:o?(0,de.jsx)(Bt,{size:13}):(0,de.jsx)(rb,{size:J?14:15})})]}),ri=()=>(0,de.jsx)("textarea",{ref:ce,rows:F,className:J?"dui-composer-textarea dui-dock-textarea":"dui-composer-textarea",value:re,disabled:n,placeholder:ka,onChange:te=>{let Fa=te.target.value;Z(Fa),ne.syncCursor(Fa,te.target.selectionStart??Fa.length)},onClick:te=>{ne.syncCursor(te.currentTarget.value,te.currentTarget.selectionStart??te.currentTarget.value.length)},onKeyUp:te=>{(te.key==="ArrowLeft"||te.key==="ArrowRight"||te.key==="Home"||te.key==="End")&&ne.syncCursor(te.currentTarget.value,te.currentTarget.selectionStart??te.currentTarget.value.length)},onCompositionStart:ne.handleCompositionStart,onCompositionEnd:ne.handleCompositionEnd,onKeyDown:te=>{if(!ne.handleKeyDown(te)&&!te.nativeEvent.isComposing){if(te.key==="Enter"&&(te.metaKey||te.ctrlKey)&&d&&y){te.preventDefault(),Pe.canSend&&Ft("queue");return}te.key==="Enter"&&!te.shiftKey&&!te.metaKey&&!te.ctrlKey&&!te.altKey&&(te.preventDefault(),Pe.canSend&&Ft(Pe.enterMode))}}}),Or=()=>!C||C.length===0?null:(0,de.jsx)("div",{className:J?"dui-context-bar dui-context-bar-compact":"dui-context-bar",role:"list","aria-label":L==="en"?"Attached context":"\u4E0A\u4E0B\u6587\u5F15\u7528",children:C.map(te=>(0,de.jsxs)("span",{className:"dui-context-chip","data-kind":te.kind||"text",role:"listitem",title:te.preview||te.label,children:[te.imageUrl?(0,de.jsx)("img",{className:"dui-context-chip-thumb",src:te.imageUrl,alt:""}):te.kind==="image"||te.kind==="region"?(0,de.jsx)(kb,{size:12,className:"dui-context-chip-icon"}):(0,de.jsx)(yu,{size:12,className:"dui-context-chip-icon"}),(0,de.jsx)("span",{className:"dui-context-chip-label",children:te.label}),te.meta&&(0,de.jsx)("span",{className:"dui-context-chip-meta dui-num",children:te.meta}),h&&(0,de.jsx)("button",{type:"button",className:"dui-context-chip-remove","aria-label":`${L==="en"?"Remove":"\u79FB\u9664"} ${te.label}`,onClick:()=>h(te.id),children:(0,de.jsx)(up,{size:10})})]},te.id))}),xl=J?!!(G||_||K||q):!!q;return(0,de.jsxs)("div",{className:["dui-root","dui-composer",k||""].filter(Boolean).join(" "),"data-variant":u,"data-running":d?"true":void 0,children:[x==="above"&&(0,de.jsx)(sb,{...ne.popoverProps}),(0,de.jsxs)("form",{ref:W,className:["dui-composer-card",O||""].filter(Boolean).join(" "),"data-composer-card":"",onSubmit:Li,children:[Or(),J?(0,de.jsxs)("div",{className:"dui-dock-input-row",children:[M&&(0,de.jsx)("div",{className:"dui-dock-leading",children:M}),ht(),ri(),(0,de.jsxs)("div",{className:"dui-dock-trailing",children:[Le(),oe&&(0,de.jsx)(pb,{compact:!0,iconOnly:!0,locale:L,disabled:n,...N,onTranscript:Fr}),et(),U]})]}):(0,de.jsxs)(de.Fragment,{children:[(0,de.jsxs)("div",{className:"dui-composer-scroll",children:[M&&(0,de.jsx)("div",{className:"dui-composer-leading",children:M}),ri()]}),(0,de.jsxs)("div",{className:"dui-composer-row",children:[(0,de.jsxs)("div",{className:"dui-composer-tools",children:[ht(),_,!xl&&K,Le()]}),(0,de.jsxs)("div",{className:"dui-composer-trailing",children:[G&&(0,de.jsx)(db,{compact:!0,placement:Ja,value:Y,catalog:le,loadCatalog:$,onChange:T,disabled:n||H,locale:L}),U,oe&&(0,de.jsx)(pb,{compact:!0,iconOnly:!0,locale:L,disabled:n,...N,onTranscript:Fr}),et()]})]})]}),xl&&(0,de.jsxs)("div",{className:"dui-dock-footer dui-composer-footer",children:[(0,de.jsxs)("div",{className:"dui-dock-footer-left",children:[J&&_,K]}),(0,de.jsxs)("div",{className:"dui-dock-footer-right",children:[J&&G&&(0,de.jsx)(db,{compact:!0,placement:Ja,value:Y,catalog:le,loadCatalog:$,onChange:T,disabled:n||H,locale:L}),q]})]}),P&&(0,de.jsx)("p",{className:"dui-dock-error dui-composer-error",role:"alert",children:P})]}),x==="below"&&(0,de.jsx)(sb,{...ne.popoverProps})]})}function Rt(e){let a=String(e??"").trim().toLowerCase();return a?a==="read_image"?"readImage":a==="read"||a==="read_file"?"read":a==="grep"||a==="glob"||a.endsWith("_inspect")?"search":a==="write"||a==="write_file"?"write":a==="edit"||a==="edit_file"||a==="apply_patch"?"edit":a==="bash"||a==="pwsh"||a==="exec_command"||a==="write_stdin"||a.startsWith("terminal_")?"commands":a==="run_code"?"code":a==="web_search"?"webSearch":a==="web_fetch"?"webFetch":a==="subagent"||a.startsWith("subagent_")?"subagents":a==="todo_write"||a==="create_goal"||a==="update_goal"||a==="get_goal"?"plan":a==="ask_user_question"||a==="request_user_input"?"questions":"tools":"tools"}function za(e,a=64){let t=e.replace(/\s+/g," ").trim();return t?t.length>a?`${t.slice(0,a-1)}\u2026`:t:""}function Xf(e){let a=e.trim().replace(/^\/Users\/[^/]+\//,"~/");if(a.length<=56)return a;let t=a.split("/").filter(Boolean);return t.length<=3?za(a,56):`\u2026/${t.slice(-3).join("/")}`}function Qf(e){let a=e.trim();try{let t=new URL(a),i=t.pathname&&t.pathname!=="/"?t.pathname:"";return za(`${t.host}${i}`,56)}catch{return za(a,56)}}function ep(e){if(!e)return null;if(typeof e=="object"&&!Array.isArray(e))return e;if(typeof e=="string"){let a=e.trim();if(a.startsWith("{")&&a.endsWith("}"))try{let t=JSON.parse(a);if(t&&typeof t=="object"&&!Array.isArray(t))return t}catch{return null}}return null}function pt(e,a){for(let t of a){let i=e[t];if(typeof i=="string"&&i.trim())return i.trim()}}function hb(e,a){for(let t of a){let i=e[t];if(typeof i=="string"&&i.trim())return i.replace(/\r\n/g,`
`)}}function cS(e){return e.replace(/\\n/g,`
`).replace(/\\r/g,"\r").replace(/\\t/g,"	").replace(/\\"/g,'"').replace(/\\\\/g,"\\")}function mb(e,a){let t=e.trim();if(t.startsWith("{"))for(let i of a){let n=new RegExp(`"${i}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)(?:"|$)`).exec(t);if(n&&n[1]){let o=cS(n[1]);if(o.trim())return o}}}function fu(e){let a=e.trim();return a.startsWith("{")&&(a.endsWith("}")||/"(?:code|description|script|source|command|file_path|path)"\s*:/.test(a))}function rl(e){let a=typeof e.input=="string"?e.input:"",t=typeof e.summary=="string"?e.summary.trim():"",i=ep(a),r=fu(t)?ep(t):null,n=(typeof e.code=="string"&&e.code.trim()?e.code.replace(/\r\n/g,`
`):"")||(i?hb(i,["code","script","source"])??"":"")||(r?hb(r,["code","script","source"])??"":"");!n&&a.trim().startsWith("{")&&(n=mb(a,["code","script","source"])??""),!n&&a.trim()&&!fu(a)&&(n=a.replace(/\r\n/g,`
`));let o=(i?pt(i,["description","title","label","summary"])??"":"")||(r?pt(r,["description","title","label","summary"])??"":"");if(!o&&t&&!fu(t)&&(o=t),!o&&a.trim().startsWith("{")){let l=mb(a,["description","title","label","summary"]);l&&(o=l.trim())}return{description:o.trim(),code:n,rawInput:a}}function tr(e,a){if(a==null)return;let t=Rt(e),i=ep(a);if(i){if(t==="read"||t==="readImage"||t==="write"||t==="edit"){let n=pt(i,["file_path","filePath","path","target_file","filename","file"]);if(n)return Xf(n)}if(t==="search"){let n=pt(i,["pattern","query","glob","path","dir","directory"]);if(n)return za(n)}if(t==="commands"){let n=pt(i,["command","cmd","script","chars","input"]);if(n)return za(n)}if(t==="code"){let n=pt(i,["description","title","label","summary"]);if(n)return za(n);let o=pt(i,["code","script","source"]);if(o){let l=o.split(`
`).map(s=>s.trim()).find(s=>s&&!s.startsWith("#")&&!s.startsWith("//")&&!s.startsWith("/*"));if(l)return za(l)}}if(t==="webSearch"){let n=pt(i,["query","q","search_term"]);if(n)return za(n)}if(t==="webFetch"){let n=pt(i,["url","uri","href"]);if(n)return Qf(n)}if(t==="subagents"){let n=pt(i,["description","task","title","name","prompt"]);if(n)return za(n)}if(t==="plan"){let n=pt(i,["title","goal","summary","description"]);if(n)return za(n)}if(t==="questions"){let n=pt(i,["question","title","header","prompt"]);if(n)return za(n)}let r=pt(i,["file_path","filePath","path","query","pattern","command","cmd","url","description","title","name","summary"]);return r?r.startsWith("http://")||r.startsWith("https://")?Qf(r):r.includes("/")&&!r.includes(" ")?Xf(r):za(r):void 0}if(typeof a=="string"){let r=a.trim();if(!r)return;if(t==="code"&&fu(r)){let n=rl({name:e,input:r});if(n.description)return za(n.description);if(n.code){let o=n.code.split(`
`).map(l=>l.trim()).find(l=>l&&!l.startsWith("#")&&!l.startsWith("//")&&!l.startsWith("/*"));if(o)return za(o)}return}return(t==="read"||t==="readImage"||t==="write"||t==="edit")&&r.includes("/")&&!r.includes(" ")?Xf(r):t==="webFetch"&&(r.startsWith("http://")||r.startsWith("https://"))?Qf(r):za(r)}}var fS={read:"\u5DF2\u8BFB\u53D6\u6587\u4EF6",readImage:"\u5DF2\u8BFB\u53D6\u56FE\u7247",write:"\u5DF2\u5199\u5165\u6587\u4EF6",search:"\u5DF2\u641C\u7D22\u4EE3\u7801",edit:"\u4FEE\u6539\u4E86\u6587\u4EF6",commands:"\u6267\u884C\u4E86\u547D\u4EE4",code:"\u8FD0\u884C\u4E86\u4EE3\u7801",webSearch:"\u641C\u7D22\u4E86\u7F51\u9875",webFetch:"\u83B7\u53D6\u4E86\u7F51\u9875",subagents:"\u534F\u8C03\u4E86\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u4E86\u8BA1\u5212",questions:"\u5B8C\u6210\u4E86\u63D0\u95EE",tools:"\u8C03\u7528\u4E86\u5DE5\u5177",context:"\u5DF2\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u5DF2\u5B8C\u6210\u5206\u6790"},pS={read:"Read files",readImage:"Read images",write:"Wrote files",search:"Searched code",edit:"Edited files",commands:"Ran commands",code:"Ran code",webSearch:"Searched the web",webFetch:"Fetched web pages",subagents:"Coordinated subagents",plan:"Updated plan",questions:"Asked questions",tools:"Used tools",context:"Loaded context",thinking:"Finished analyzing"};function el(e){return e&&e.charAt(0).toLowerCase()+e.slice(1)}function Rb(e,a="zh"){let t=a==="en";if(!e||e.length===0)return t?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let i=[];for(let d of e)if(typeof d=="string")d.trim()&&i.push(d);else if(d&&typeof d=="object"){if(Array.isArray(d.subCalls)&&d.subCalls.length>0)for(let f of d.subCalls)f&&typeof f.name=="string"&&f.name.trim()&&i.push(f.name);typeof d.name=="string"&&d.name.trim()&&i.push(d.name)}if(i.length===0)return t?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let r=new Map,n=new Map;i.forEach((d,f)=>{let p=Rt(d);r.set(p,(r.get(p)??0)+1),n.has(p)||n.set(p,f)});let o=[...r.keys()].sort((d,f)=>{let p=(r.get(f)??0)-(r.get(d)??0);return p!==0?p:(n.get(d)??0)-(n.get(f)??0)}),l=o.slice(0,3),s=o.length>3;if(t){let d=l.map(f=>pS[f]);return d.length===1?d[0]:d.length===2?`${d[0]} and ${el(d[1])}`:s?`${d[0]}, ${el(d[1])}, ${el(d[2])}, etc.`:`${d[0]}, ${el(d[1])}, and ${el(d[2])}`}let c=l.map(d=>fS[d]);if(c.length===1)return c[0];if(c.length===2)return c[0].startsWith("\u5DF2")&&c[1].startsWith("\u5DF2")?`${c[0]}\u548C${c[1].slice(1)}`:`${c[0]}\u3001${c[1]}`;let u=c.join("\u3001");return s?`${u}\u7B49`:u}var hS={read:"\u51C6\u5907\u8BFB\u53D6\u6587\u4EF6",readImage:"\u51C6\u5907\u8BFB\u53D6\u56FE\u7247",search:"\u51C6\u5907\u641C\u7D22\u4EE3\u7801",write:"\u51C6\u5907\u5199\u5165\u6587\u4EF6",edit:"\u51C6\u5907\u4FEE\u6539\u6587\u4EF6",commands:"\u51C6\u5907\u6267\u884C\u547D\u4EE4",code:"\u51C6\u5907\u8FD0\u884C\u4EE3\u7801",webSearch:"\u51C6\u5907\u8054\u7F51\u641C\u7D22",webFetch:"\u51C6\u5907\u83B7\u53D6\u7F51\u9875",subagents:"\u51C6\u5907\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u51C6\u5907\u66F4\u65B0\u8BA1\u5212",questions:"\u51C6\u5907\u63D0\u95EE",tools:"\u51C6\u5907\u8C03\u7528\u5DE5\u5177",context:"\u51C6\u5907\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u51C6\u5907\u601D\u8003"},mS={read:"Preparing to read files",readImage:"Preparing to read images",search:"Preparing to search code",write:"Preparing to write files",edit:"Preparing to edit files",commands:"Preparing to run command",code:"Preparing to run code",webSearch:"Preparing web search",webFetch:"Preparing to fetch page",subagents:"Preparing subagents",plan:"Preparing plan",questions:"Preparing question",tools:"Preparing tool call",context:"Preparing context",thinking:"Preparing to think"},gS={read:"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6",readImage:"\u6B63\u5728\u8BFB\u53D6\u56FE\u7247",search:"\u6B63\u5728\u641C\u7D22\u4EE3\u7801",write:"\u6B63\u5728\u5199\u5165\u6587\u4EF6",edit:"\u6B63\u5728\u4FEE\u6539\u6587\u4EF6",commands:"\u6B63\u5728\u6267\u884C\u547D\u4EE4",code:"\u6B63\u5728\u8FD0\u884C\u4EE3\u7801",webSearch:"\u6B63\u5728\u8054\u7F51\u641C\u7D22",webFetch:"\u6B63\u5728\u83B7\u53D6\u7F51\u9875",subagents:"\u6B63\u5728\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u6B63\u5728\u66F4\u65B0\u8BA1\u5212",questions:"\u6B63\u5728\u7B49\u5F85\u56DE\u7B54",tools:"\u6B63\u5728\u8C03\u7528\u5DE5\u5177",context:"\u6B63\u5728\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u601D\u8003\u4E2D"},xS={read:"Reading files",readImage:"Reading image",search:"Searching code",write:"Writing files",edit:"Editing files",commands:"Running command",code:"Running code",webSearch:"Searching web",webFetch:"Fetching page",subagents:"Coordinating subagents",plan:"Updating plan",questions:"Waiting for answer",tools:"Running tool",context:"Loading context",thinking:"Thinking"};function ar(e,a,t=!1,i,r="zh"){let n=r==="en",o=a?za(a,64):"";if(t){let s=n?mS[e]:hS[e];return o?`${s} \xB7 ${o}`:s}if(e==="thinking"){if(i&&i.length>0){let s=Rb(i,r);return n?`${s}, thinking next step`:`${s}\uFF0C\u601D\u8003\u4E0B\u4E00\u6B65`}return n?"Thinking":"\u601D\u8003\u4E2D"}let l=n?xS[e]:gS[e];return o?`${l} \xB7 ${o}`:l}var vS={read:"\u8BFB\u53D6\u6587\u4EF6",readImage:"\u8BFB\u53D6\u56FE\u7247",search:"\u641C\u7D22\u4EE3\u7801",write:"\u5199\u5165\u6587\u4EF6",edit:"\u4FEE\u6539\u6587\u4EF6",commands:"\u6267\u884C\u547D\u4EE4",code:"\u8FD0\u884C\u4EE3\u7801",webSearch:"\u8054\u7F51\u641C\u7D22",webFetch:"\u83B7\u53D6\u7F51\u9875",subagents:"\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u8BA1\u5212",questions:"\u53D1\u8D77\u63D0\u95EE",tools:"\u8C03\u7528\u5DE5\u5177",context:"\u4E0A\u4E0B\u6587\u6CE8\u5165",thinking:"\u601D\u8003"},bS={read:"Read file",readImage:"Read image",search:"Search code",write:"Write file",edit:"Edit file",commands:"Run command",code:"Run code",webSearch:"Web search",webFetch:"Fetch page",subagents:"Subagent",plan:"Update plan",questions:"Ask user",tools:"Tool call",context:"Context injection",thinking:"Thinking"};function ap(e,a="zh"){let t=Rt(e);return t==="tools"&&e.trim()?e.trim():a==="en"?bS[t]:vS[t]}function yS(e,a="zh"){if(e==null||!Number.isFinite(e)||e<0)return"";let t=a==="en";if(e<1e3)return t?"<1s":"\u4E0D\u5230 1 \u79D2";let i=Math.max(1,Math.round(e/1e3));if(i<60)return t?`${i}s`:`${i} \u79D2`;let r=Math.floor(i/60),n=i%60;return t?n>0?`${r}m ${n}s`:`${r}m`:n>0?`${r} \u5206 ${n} \u79D2`:`${r} \u5206`}function wS(e){let a=e.locale??"zh",t=a==="en";if(e.error)return t?"Failed":"\u5904\u7406\u5931\u8D25";let i=yS(e.durationMs,a);return i?t?`Completed in ${i}`:i.startsWith("\u4E0D\u5230")?`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6${i}`:`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6 ${i}`:t?"Completed":"\u5DF2\u5B8C\u6210"}function LS(e){return e.trim().replace(/^\/Users\/[^/]+\//,"~/")}function SS(e){let a=[],t=new Set,i=/(?:~\/|\/[^\s"'`<>()[\],;:]+\/)?(?:AGENTS|CLAUDE)\.md\b/gi,r;for(;(r=i.exec(e))!==null;){let n=LS(r[0]);t.has(n)||(t.add(n),a.push(n))}return a}function Kf(e,a,t){let i=e.trim();if(!i)return null;let r=(t??"").toLowerCase();if(r==="runtime-context")return{id:`ctx-${a}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:i};if(r==="skill-catalog"||r==="available_skills"||r==="skills")return{id:`ctx-${a}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:i};if(r==="time-context")return{id:`ctx-${a}-time-context`,label:"time-context",tags:["time-context"],content:i};let n=SS(i);if(n.length>0)return{id:`ctx-${a}-agents`,label:n.join(", "),tags:n,content:i};let o=i.toLowerCase();if(o.includes("runtime-context")||o.includes("runtime context")||o.includes("working directory")&&(o.includes("platform")||o.includes("shell")||o.includes("os"))||o.includes("operating system")&&o.includes("workspace"))return{id:`ctx-${a}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:i};if(o.includes("skill-catalog")||o.includes("available skills")||o.includes("skill.md"))return{id:`ctx-${a}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:i};if(o.includes("time-context")||/\b(?:current\s+(?:date|time)|today'?s\s+date|local\s+time)\b/i.test(i))return{id:`ctx-${a}-time-context`,label:"time-context",tags:["time-context"],content:i};let l=t?t.trim():"system-reminder";return{id:`ctx-${a}-${l.replace(/[^a-z0-9_-]/gi,"").toLowerCase()||"context"}`,label:l,content:i}}function pu(e){let a=String(e??"");if(!a)return[];let t=[],i=0,r=/<(runtime-context|skill-catalog|time-context|available_skills)\b[^>]*>([\s\S]*?)<\/\1>/gi,n=/<(system-reminder|skill_content)\b([^>]*)>([\s\S]*?)(?:<\/\1>|$)/gi,o;for(;(o=n.exec(a))!==null;){let l=o[1].toLowerCase(),s=o[2]??"",c=(o[3]??"").trim();if(!c)continue;if(l==="skill_content"){let b=/\bname\s*=\s*["']([^"']+)["']/i.exec(s)?.[1]?.trim()||"skill-content";t.push({id:`ctx-${i++}-skill`,label:b,tags:[b],content:c});continue}let u=!1;r.lastIndex=0;let d,f=[];for(;(d=r.exec(c))!==null;){u=!0,f.push([d.index,d.index+d[0].length]);let p=Kf(d[2],i++,d[1]);p&&t.push(p)}if(u){let p="",b=0;for(let[C,h]of f)p+=c.slice(b,C),b=h;p+=c.slice(b);let y=Kf(p,i++);y&&t.push(y)}else{let p=Kf(c,i++);p&&t.push(p)}}return t}function CS(e,a,t=500){let[i,r]=(0,ti.useState)(e),n=(0,ti.useRef)(Date.now()),o=(0,ti.useRef)(e),l=(0,ti.useRef)(null);return o.current=e,(0,ti.useEffect)(()=>{let s=()=>{l.current!==null&&(clearTimeout(l.current),l.current=null)};if(!a||t<=0){s(),i!==e&&(n.current=Date.now(),r(e));return}if(e===i){s();return}if(!i){s(),n.current=Date.now(),r(e);return}let c=Date.now()-n.current;if(c>=t){s(),n.current=Date.now(),r(e);return}s();let u=Math.max(16,t-c);return l.current=setTimeout(()=>{l.current=null,n.current=Date.now(),r(o.current)},u),s},[e,a,t,i]),a?i:e}function il({active:e=!1,children:a,className:t,as:i="span"}){return ti.default.createElement(i,{className:t?`dui-shimmer ${t}`:"dui-shimmer","data-active":e?"true":"false"},a)}var kS=/^(?:(dsh-ui)|visual(?:-(svg|html|diagram|chart|dsh-ui))?)(?:\s+(.*))?$/i,gb=/^(?:https?:\/\/|mailto:|#|\/(?!\/))/i,IS=/^\[((?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*)\]$/i;function AS(e){if(!e)return{};let a={},t=/title\s*=\s*(?:"([^"]+)"|'([^']+)'|(\S+))/i.exec(e);t&&(a.title=(t[1]??t[2]??t[3]??"").trim());let i=/caption\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(e);i&&(a.caption=(i[1]??i[2]??"").trim());let r=/height\s*=\s*(\d{2,4})/i.exec(e);return r&&(a.height=Number(r[1])),a}function MS(e,a,t,i){let r=AS(a),n=t.trim(),o=e?e.toLowerCase():void 0;if(!o&&n.startsWith("{")&&n.endsWith("}"))try{let u=JSON.parse(n),d=u.kind;if((d==="svg"||d==="html"||d==="diagram"||d==="chart"||d==="dsh-ui")&&typeof u.content=="string")return{kind:d,title:typeof u.title=="string"?u.title:r.title,caption:typeof u.caption=="string"?u.caption:r.caption,content:u.content,aspectRatio:typeof u.aspectRatio=="string"?u.aspectRatio:void 0,height:typeof u.height=="number"?u.height:r.height,rawLanguage:"visual",closed:i}}catch{}let l=r.title,s=r.caption;if(!l){let u=/^<!--\s*title:\s*(.+?)\s*-->/i.exec(n);u&&(l=u[1].trim())}if(!s){let u=/<!--\s*caption:\s*(.+?)\s*-->/i.exec(n);u&&(s=u[1].trim())}return{kind:o??(/<svg[\s>]/i.test(n)?"svg":"html"),...l?{title:l}:{},...s?{caption:s}:{},content:n,...r.height?{height:r.height}:{},rawLanguage:o==="dsh-ui"?"dsh-ui":e?`visual-${e.toLowerCase()}`:"visual",closed:i}}function tp(e){let a=e.trim();return a.startsWith("|")&&(a=a.slice(1)),a.endsWith("|")&&(a=a.slice(0,-1)),a.split("|").map(t=>t.trim())}function DS(e){let a=e.trim();if(!a.includes("-"))return!1;let t=tp(a);return t.length>0&&t.every(i=>/^:?-{2,}:?$/.test(i))}function TS(e){let a=e,t="";for(;a.length>0;){let i=a[a.length-1];if(/[.,;:!?'"，。；：！？、]/.test(i)){t=i+t,a=a.slice(0,-1);continue}if(i===")"){let r=(a.match(/\(/g)||[]).length;if((a.match(/\)/g)||[]).length>r){t=i+t,a=a.slice(0,-1);continue}}if(i==="]"){let r=(a.match(/\[/g)||[]).length;if((a.match(/\]/g)||[]).length>r){t=i+t,a=a.slice(0,-1);continue}}break}return{url:a,trailing:t}}function ES(e){let a=String(e??"").replace(/\r\n/g,`
`).split(`
`),t=[],i=0;for(;i<a.length;){let r=a[i]??"",n=r.trim();if(!n){i+=1;continue}let o=/^(`{3,}|~{3,})\s*(.*)$/.exec(n);if(o){let c=o[1],u=c[0],d=c.length,f=(o[2]??"").trim(),p=[],b=!1;for(i+=1;i<a.length;){let C=(a[i]??"").trim();if(C.startsWith(u.repeat(d))&&C.replace(new RegExp(`\\${u}`,"g"),"").trim()===""){b=!0,i+=1;break}p.push(a[i]??""),i+=1}let y=kS.exec(f);if(y){let C=y[1]||y[2],h=y[3];t.push({type:"visual",payload:MS(C,h,p.join(`
`),b)})}else t.push({type:"code",lang:f.split(/\s+/)[0]||"",code:p.join(`
`),closed:b});continue}if(n.startsWith("$$")){let c=/^\$\$(.+)\$\$$/.exec(n);if(c){t.push({type:"math",latex:c[1].trim()}),i+=1;continue}let u=[],d=n.slice(2).trim();for(d&&u.push(d),i+=1;i<a.length;){let f=(a[i]??"").trim();if(f.endsWith("$$")){let p=f.slice(0,-2).trim();p&&u.push(p),i+=1;break}u.push(a[i]??""),i+=1}t.push({type:"math",latex:u.join(`
`).trim()});continue}if(n.startsWith("\\[")){let c=/^\\\[(.+)\\\]$/.exec(n);if(c){t.push({type:"math",latex:c[1].trim()}),i+=1;continue}let u=[],d=n.slice(2).trim();for(d&&u.push(d),i+=1;i<a.length;){let f=(a[i]??"").trim();if(f.endsWith("\\]")){let p=f.slice(0,-2).trim();p&&u.push(p),i+=1;break}u.push(a[i]??""),i+=1}t.push({type:"math",latex:u.join(`
`).trim()});continue}if(/^(?:---+|\*\*\*+|___+)$/.test(n)){t.push({type:"hr"}),i+=1;continue}let l=/^(#{1,4})\s+(.+)$/.exec(n);if(l){t.push({type:"heading",level:Math.min(4,l[1].length),text:l[2].trim()}),i+=1;continue}if(/^>\s?/.test(n)){let c=[];for(;i<a.length&&/^>\s?/.test((a[i]??"").trim());)c.push((a[i]??"").trim().replace(/^>\s?/,"")),i+=1;t.push({type:"blockquote",lines:c});continue}if(n.includes("|")&&i+1<a.length&&DS(a[i+1]??"")){let c=tp(r);i+=2;let u=[];for(;i<a.length;){let d=(a[i]??"").trim();if(!d||!d.includes("|"))break;u.push(tp(d)),i+=1}t.push({type:"table",headers:c,rows:u});continue}if(/^\s*[-*•]\s+/.test(r)){let c=[];for(;i<a.length&&/^\s*[-*•]\s+/.test(a[i]??"");)c.push((a[i]??"").replace(/^\s*[-*•]\s+/,"")),i+=1;t.push({type:"ul",items:c});continue}if(/^\s*\d+[.)]\s+/.test(r)){let c=[];for(;i<a.length&&/^\s*\d+[.)]\s+/.test(a[i]??"");)c.push((a[i]??"").replace(/^\s*\d+[.)]\s+/,"")),i+=1;t.push({type:"ol",items:c});continue}let s=[r];for(i+=1;i<a.length;){let c=a[i]??"",u=c.trim();if(!u||/^(`{3,}|~{3,})/.test(u)||u.startsWith("$$")||u.startsWith("\\[")||/^(#{1,4})\s+/.test(u)||/^>\s?/.test(u)||/^\s*[-*•]\s+/.test(c)||/^\s*\d+[.)]\s+/.test(c)||/^(?:---+|\*\*\*+|___+)$/.test(u))break;s.push(c),i+=1}t.push({type:"paragraph",text:s.join(`
`)})}return t}function BS(e){let a=[],t=/(`[^`\n]+`|\[\[[^\]\n]+?\]\]|\[(?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*\]|\[[^\]\n]+\]\([^)\n]+\)|\\\((?:[^\\\n]|\\(?!\)))+?\\\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+?(?<!\s)\*|\$(?!\$)(?!\s)[^$\n]+?(?<!\s)\$|https?:\/\/[^\s<>"\u3000-\u303f\uff00-\uffef\u4e00-\u9fff]+)/gi,i=0,r;for(;(r=t.exec(e))!==null;){r.index>i&&a.push({type:"text",value:e.slice(i,r.index)});let n=r[0];if(n.startsWith("`")&&n.endsWith("`"))a.push({type:"code",value:n.slice(1,-1)});else if(n.startsWith("[[")&&n.endsWith("]]")){let o=n.slice(2,-2),l=o.indexOf("|"),s=(l>=0?o.slice(0,l):o).trim(),c=(l>=0?o.slice(l+1):o).trim();s?a.push({type:"citation",citation:{kind:"note",raw:n,noteRef:s,label:c||s}}):a.push({type:"text",value:n})}else if(IS.test(n)){let l=n.slice(1,-1).split(/\s*[,，、;；]\s*/).filter(Boolean),s=[];for(let c of l){let u=/(\d+)/.exec(c);u&&s.push(Number(u[1]))}if(s.length===1)a.push({type:"citation",citation:{kind:"page",raw:n,page:s[0],label:`p.${s[0]}`}});else if(s.length>1)for(let c of s)a.push({type:"citation",citation:{kind:"page",raw:`[p.${c}]`,page:c,label:`p.${c}`}});else a.push({type:"text",value:n})}else if(n.startsWith("[")&&n.includes("](")&&n.endsWith(")")){let o=n.indexOf("]("),l=n.slice(1,o),s=n.slice(o+2,-1).trim();gb.test(s)?a.push({type:"link",label:l,href:s}):a.push({type:"text",value:l})}else if(n.startsWith("\\(")&&n.endsWith("\\)")){let o=n.slice(2,-2).trim();o?a.push({type:"math",value:o}):a.push({type:"text",value:n})}else if(n.startsWith("**")&&n.endsWith("**"))a.push({type:"bold",value:n.slice(2,-2)});else if(n.startsWith("~~")&&n.endsWith("~~"))a.push({type:"strike",value:n.slice(2,-2)});else if(n.startsWith("*")&&n.endsWith("*"))a.push({type:"italic",value:n.slice(1,-1)});else if(n.startsWith("$")&&n.endsWith("$")){let o=n.slice(1,-1);/^\d[\d.,]*(\s+(to|and|-|–)\s+)?/i.test(o)&&!/[\\^_=+\-*/(){}]/.test(o)?a.push({type:"text",value:n}):a.push({type:"math",value:o})}else if(/^https?:\/\//i.test(n)){let{url:o,trailing:l}=TS(n);o&&gb.test(o)?(a.push({type:"link",label:o,href:o}),l&&a.push({type:"text",value:l})):a.push({type:"text",value:n})}else a.push({type:"text",value:n});i=r.index+n.length}return i<e.length&&a.push({type:"text",value:e.slice(i)}),a}function RS(e,a){let t=globalThis?.katex;if(!t||typeof t.renderToString!="function")return null;try{let i=t.renderToString(e,{displayMode:a,throwOnError:!0,strict:!1});return typeof i=="string"&&i.length>0&&!i.includes("katex-error")?i:null}catch{return null}}function NS(e){return e.replace(/<script[\s\S]*?<\/script>/gi,"").replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,"").replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,"").replace(/javascript\s*:/gi,"")}function PS({payload:e,locale:a}){return(0,ee.jsx)("div",{className:"dui-tray dui-visual-skeleton",role:"status","aria-live":"polite",children:(0,ee.jsxs)("div",{className:"dui-tray-inner dui-visual-skeleton-inner",children:[(0,ee.jsxs)("div",{className:"dui-visual-skeleton-row",children:[(0,ee.jsx)(Bt,{size:13,className:"dui-activity-spinner"}),(0,ee.jsx)("span",{className:"dui-visual-skeleton-label",children:e.title?a==="en"?`Generating visual view: ${e.title}\u2026`:`\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\uFF1A${e.title}\u2026`:a==="en"?"Generating visual view\u2026":"\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\u2026"})]}),(0,ee.jsxs)("div",{className:"dui-visual-skeleton-bars","aria-hidden":"true",children:[(0,ee.jsx)("span",{className:"dui-skeleton-line",style:{width:"78%"}}),(0,ee.jsx)("span",{className:"dui-skeleton-line",style:{width:"54%"}})]})]})})}function zS({payload:e,locale:a}){let[t,i]=(0,ir.useState)(!1),r=(0,ir.useMemo)(()=>e.kind==="svg"?NS(e.content):"",[e.kind,e.content]),n=()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(e.content).then(()=>{i(!0),window.setTimeout(()=>i(!1),1600)})};return(0,ee.jsxs)("div",{className:"dui-tray dui-visual-fallback",children:[(0,ee.jsxs)("div",{className:"dui-tray-head",children:[(0,ee.jsxs)("div",{className:"dui-visual-fallback-meta",children:[(0,ee.jsx)("span",{className:"dui-pill",children:e.kind.toUpperCase()}),e.title&&(0,ee.jsx)("span",{className:"dui-visual-fallback-title",children:e.title})]}),(0,ee.jsx)("button",{type:"button",className:"dui-icon-btn","aria-label":a==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",title:a==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",onClick:n,children:t?(0,ee.jsx)(Nr,{size:12}):(0,ee.jsx)(bu,{size:12})})]}),(0,ee.jsxs)("div",{className:"dui-tray-inner dui-visual-fallback-body",children:[e.kind==="svg"&&/<svg[\s>]/i.test(r)?(0,ee.jsx)("div",{className:"dui-visual-svg-stage",dangerouslySetInnerHTML:{__html:r}}):e.kind==="html"?(0,ee.jsx)("iframe",{className:"dui-visual-iframe",sandbox:"allow-scripts",title:e.title||"Visual preview",style:{height:e.height?`${Math.min(640,Math.max(160,e.height))}px`:"260px"},srcDoc:e.content}):(0,ee.jsx)("pre",{className:"dui-md-pre",children:(0,ee.jsx)("code",{children:e.content})}),e.caption&&(0,ee.jsx)("p",{className:"dui-visual-caption",children:e.caption})]})]})}function FS({lang:e,code:a,locale:t}){let[i,r]=(0,ir.useState)(!1);return(0,ee.jsxs)("div",{className:"dui-md-codewrap",children:[(0,ee.jsxs)("div",{className:"dui-md-codebar",children:[(0,ee.jsx)("span",{className:"dui-mono dui-md-codelang",children:e||"code"}),(0,ee.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":t==="en"?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(a).then(()=>{r(!0),window.setTimeout(()=>r(!1),1600)})},children:[i?(0,ee.jsx)(Nr,{size:11}):(0,ee.jsx)(bu,{size:11}),(0,ee.jsx)("span",{children:i?t==="en"?"Copied":"\u5DF2\u590D\u5236":t==="en"?"Copy":"\u590D\u5236"})]})]}),(0,ee.jsx)("pre",{className:"dui-md-pre",children:(0,ee.jsx)("code",{children:a})})]})}function Br({text:e,className:a,locale:t="zh",streaming:i=!1,renderMath:r,renderVisualBlock:n,onCitationClick:o}){let l=(0,ir.useMemo)(()=>ES(e),[e]),s=(d,f)=>{if(r)try{let p=r(d,f);if(p!=null)return p}catch{}else{let p=RS(d,f);if(p)return(0,ee.jsx)("span",{className:"dui-md-katex",dangerouslySetInnerHTML:{__html:p}})}return f?(0,ee.jsx)("pre",{className:"dui-md-pre",children:(0,ee.jsx)("code",{children:d})}):(0,ee.jsx)("code",{className:"dui-md-code",children:d})},c=(d,f=0)=>BS(d).map((b,y)=>{switch(b.type){case"text":return(0,ee.jsx)(ir.default.Fragment,{children:b.value},y);case"code":return(0,ee.jsx)("code",{className:"dui-md-code",children:b.value},y);case"bold":return(0,ee.jsx)("strong",{children:f<3?c(b.value,f+1):b.value},y);case"italic":return(0,ee.jsx)("em",{children:f<3?c(b.value,f+1):b.value},y);case"strike":return(0,ee.jsx)("del",{children:f<3?c(b.value,f+1):b.value},y);case"math":return(0,ee.jsx)("span",{className:"dui-md-math-inline",children:s(b.value,!1)},y);case"link":return(0,ee.jsx)("a",{className:"dui-md-link",href:b.href,target:b.href.startsWith("#")?void 0:"_blank",rel:"noopener noreferrer",children:b.label},y);case"citation":{let C=b.citation;return(0,ee.jsx)("button",{type:"button",className:"dui-citation-pill dui-num","data-kind":C.kind,title:C.kind==="page"?`${t==="en"?"Jump to page":"\u8DF3\u8F6C\u5230\u7B2C"} ${C.page}`:C.noteRef,onClick:()=>o?.(C),children:C.label},y)}}}),u=0;return(0,ee.jsx)("div",{className:a?`dui-md ${a}`:"dui-md",children:l.map((d,f)=>{switch(d.type){case"heading":{let p=`dui-md-heading dui-md-h${d.level}`;return(0,ee.jsx)("p",{className:p,role:"heading","aria-level":d.level+1,children:c(d.text)},f)}case"paragraph":return(0,ee.jsx)("p",{className:"dui-md-p",children:c(d.text)},f);case"code":return(0,ee.jsx)(FS,{lang:d.lang,code:d.code,locale:t},f);case"visual":{let p=u++;return i&&d.payload.closed===!1?(0,ee.jsx)("div",{className:"dui-md-visual",children:(0,ee.jsx)(PS,{payload:d.payload,locale:t})},f):(0,ee.jsx)("div",{className:"dui-md-visual",children:n?n(d.payload,p):(0,ee.jsx)(zS,{payload:d.payload,locale:t})},f)}case"math":return(0,ee.jsx)("div",{className:"dui-md-math-block",children:s(d.latex,!0)},f);case"ul":return(0,ee.jsx)("ul",{className:"dui-md-list",children:d.items.map((p,b)=>(0,ee.jsx)("li",{children:c(p)},b))},f);case"ol":return(0,ee.jsx)("ol",{className:"dui-md-list",children:d.items.map((p,b)=>(0,ee.jsx)("li",{children:c(p)},b))},f);case"blockquote":return(0,ee.jsx)("div",{className:"dui-md-quote",role:"note",children:d.lines.map((p,b)=>(0,ee.jsx)("p",{className:"dui-md-p",children:c(p)},b))},f);case"table":return(0,ee.jsx)("div",{className:"dui-md-table-wrap",children:(0,ee.jsxs)("table",{className:"dui-md-table",children:[(0,ee.jsx)("thead",{children:(0,ee.jsx)("tr",{children:d.headers.map((p,b)=>(0,ee.jsx)("th",{children:c(p)},b))})}),(0,ee.jsx)("tbody",{children:d.rows.map((p,b)=>(0,ee.jsx)("tr",{children:p.map((y,C)=>(0,ee.jsx)("td",{children:c(y)},C))},b))})]})},f);case"hr":return(0,ee.jsx)("hr",{className:"dui-md-hr"},f)}})})}var OS=["pinned","today","yesterday","last7days","older"];function Nb(e){if(e==null||e==="")return null;let a=typeof e=="number"?e:Date.parse(e);return Number.isFinite(a)?a:null}function HS(e,a){let t=a==="en";switch(e){case"pinned":return t?"Pinned":"\u7F6E\u9876";case"today":return t?"Today":"\u4ECA\u5929";case"yesterday":return t?"Yesterday":"\u6628\u5929";case"last7days":return t?"Last 7 days":"\u8FD1 7 \u5929";case"older":return t?"Older":"\u66F4\u65E9"}}function hu(e,a="\u65B0\u5BF9\u8BDD"){let t=String(e??"");if(!t.trim())return a;t=t.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi," ").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi," ").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi," ").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi," ").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi," ");let i=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*([\s\S]+)$/.exec(t);return i&&i[1].trim()&&(t=i[1]),t=t.replace(/(?:`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:`{3,}|~{3,})/g," ").replace(/(?:`{3,}|~{3,})[^\n]*[\s\S]*$/g," "),t=t.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]]+)\]\]/g,"$1").replace(/!\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/`([^`]+)`/g,"$1").replace(/^[#>\s\-*•]+/gm,"").replace(/^\s*\d+[.)]\s+/gm,"").replace(/(\*\*|__|~~|\*|_)/g,"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(),t?t.length<=48?t:`${t.slice(0,47).trimEnd()}\u2026`:a}function US(e,a){let t=Nb(e);if(t===null)return e?String(e):"";let i=Math.max(0,Math.floor((Date.now()-t)/1e3));if(i<45)return a==="en"?"Just now":"\u521A\u521A";let r=Math.floor(i/60);if(r<60)return a==="en"?`${r}m ago`:`${r} \u5206\u949F\u524D`;let n=Math.floor(r/60);if(n<24)return a==="en"?`${n}h ago`:`${n} \u5C0F\u65F6\u524D`;let o=Math.floor(n/24);if(o===1)return a==="en"?"Yesterday":"\u6628\u5929";if(o<7)return a==="en"?`${o}d ago`:`${o} \u5929\u524D`;let l=new Date(t);return`${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")}`}function qS(e,a){let t=a?.locale??"zh",i=a?.nowMs??Date.now(),r=new Date(i),n=new Date(r.getFullYear(),r.getMonth(),r.getDate()).getTime(),o=n-864e5,l=n-7*864e5,s={pinned:[],today:[],yesterday:[],last7days:[],older:[]};e.forEach((u,d)=>{let f=Nb(u.updatedAt),p={item:u,ts:f??-1/0,idx:d};u.pinned?s.pinned.push(p):f!==null&&f>=n?s.today.push(p):f!==null&&f>=o?s.yesterday.push(p):f!==null&&f>=l?s.last7days.push(p):s.older.push(p)});let c=[];for(let u of OS){let d=s[u];d.length!==0&&(d.sort((f,p)=>p.ts!==f.ts?p.ts-f.ts:f.idx-p.idx),c.push({key:u,label:HS(u,t),items:d.map(f=>f.item)}))}return c}function _S({sessions:e,activeSessionId:a,locale:t="zh",scopeFilters:i,activeScopeFilter:r,onScopeFilterChange:n,onSelectSession:o,onNewSession:l,onDeleteSession:s,onRenameSession:c,onTogglePinSession:u,onClose:d,pageSize:f=25,nowMs:p,className:b}){let y=t==="en",C=Math.max(1,Math.floor(f)),[h,g]=(0,da.useState)(""),[m,x]=(0,da.useState)(C),[w,I]=(0,da.useState)(-1),[A,M]=(0,da.useState)(null),[_,U]=(0,da.useState)(""),[K,q]=(0,da.useState)(null),oe=(0,da.useRef)(null),N=(0,da.useRef)(null),G=(0,da.useRef)(null);(0,da.useEffect)(()=>{x(C),I(-1)},[h,r,C]),(0,da.useEffect)(()=>{A&&N.current&&(N.current.focus(),N.current.select())},[A]),(0,da.useEffect)(()=>{K&&G.current&&G.current.focus()},[K]);let Y=(0,da.useMemo)(()=>{let E=h.trim().toLowerCase();return E?e.filter(z=>{let X=hu(z.title,"").toLowerCase(),re=(z.title||"").toLowerCase(),be=(z.preview||"").toLowerCase(),W=(z.scopeLabel||"").toLowerCase();return X.includes(E)||re.includes(E)||be.includes(E)||W.includes(E)}):e},[e,h]),le=(0,da.useMemo)(()=>qS(Y,{locale:t,nowMs:p}),[Y,t,p]),{visibleGroups:$,flatVisibleItems:T,totalMatchedCount:H,remainingCount:P}=(0,da.useMemo)(()=>{let E=[],z=[],X=m,re=0;for(let be of le){if(re+=be.items.length,X<=0)continue;let W=be.items.slice(0,X);W.length>0&&(z.push({key:be.key,label:be.label,totalInGroup:be.items.length,items:W}),E.push(...W),X-=W.length)}return{visibleGroups:z,flatVisibleItems:E,totalMatchedCount:re,remainingCount:Math.max(0,re-E.length)}},[le,m]),L=(0,da.useCallback)(E=>{let z=_.trim();M(null),z&&c&&c(E,z)},[_,c]),k=(0,da.useCallback)(E=>{q(null),M(E.id),U(hu(E.title,y?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"))},[y]),O=E=>{if(A){E.key==="Escape"&&(E.preventDefault(),E.stopPropagation(),M(null));return}if(K){E.key==="Escape"&&(E.preventDefault(),E.stopPropagation(),q(null));return}if(E.key==="ArrowDown"){if(T.length===0)return;E.preventDefault(),I(z=>(z+1)%T.length)}else if(E.key==="ArrowUp"){if(T.length===0)return;E.preventDefault(),I(z=>z<=0?T.length-1:z-1)}else if(E.key==="Enter"&&w>=0&&w<T.length){let z=T[w];z&&(E.preventDefault(),o?.(z.id),d?.())}else E.key==="Escape"&&(E.preventDefault(),E.stopPropagation(),h?g(""):d?.())},Q=0;return(0,ie.jsxs)("div",{className:b?`dui-history-panel ${b}`:"dui-history-panel",role:"dialog","aria-label":y?"Conversation history":"\u5386\u53F2\u5BF9\u8BDD\u5217\u8868",onKeyDown:O,children:[(0,ie.jsxs)("div",{className:"dui-history-drawer-head",children:[(0,ie.jsxs)("div",{className:"dui-history-drawer-head-left",children:[(0,ie.jsx)("span",{className:"dui-history-drawer-title",children:y?"History":"\u5386\u53F2\u5BF9\u8BDD"}),e.length>0&&(0,ie.jsx)("span",{className:"dui-history-count dui-num",children:e.length})]}),l&&(0,ie.jsxs)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{d?.(),l()},children:[(0,ie.jsx)(gu,{size:12}),(0,ie.jsx)("span",{children:y?"New chat":"\u65B0\u5EFA\u5BF9\u8BDD"})]})]}),(0,ie.jsxs)("div",{className:"dui-history-controls",children:[(0,ie.jsxs)("div",{className:"dui-history-search-box",children:[(0,ie.jsx)(wu,{size:13,className:"dui-history-search-icon"}),(0,ie.jsx)("input",{ref:oe,type:"text",className:"dui-history-search-input",value:h,placeholder:y?"Search conversations\u2026":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD\u2026","aria-label":y?"Search conversations":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD",onChange:E=>g(E.target.value)}),h&&(0,ie.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":y?"Clear search":"\u6E05\u9664\u641C\u7D22",onClick:()=>{g(""),oe.current?.focus()},children:(0,ie.jsx)(up,{size:11})})]}),i&&i.length>0&&(0,ie.jsx)("div",{className:"dui-history-scopes",role:"tablist","aria-label":y?"Filter by scope":"\u6309\u8303\u56F4\u7B5B\u9009",children:i.map(E=>{let z=E.id===r;return(0,ie.jsx)("button",{type:"button",role:"tab","aria-selected":z,className:"dui-history-scope-pill","data-active":z?"true":void 0,onClick:()=>n?.(E.id),children:E.label},E.id)})})]}),(0,ie.jsx)("div",{className:"dui-history-list",role:"listbox","aria-label":y?"Conversations":"\u5BF9\u8BDD\u5217\u8868",children:e.length===0?(0,ie.jsx)("div",{className:"dui-history-empty",children:y?"No past conversations yet.":"\u6682\u65E0\u5386\u53F2\u5BF9\u8BDD"}):H===0?(0,ie.jsxs)("div",{className:"dui-history-empty",children:[(0,ie.jsx)("p",{className:"dui-history-empty-text",children:y?"No matching conversations.":"\u672A\u627E\u5230\u5339\u914D\u7684\u5BF9\u8BDD"}),h&&(0,ie.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{g(""),oe.current?.focus()},children:y?"Clear search":"\u6E05\u9664\u641C\u7D22"})]}):(0,ie.jsxs)(ie.Fragment,{children:[$.map(E=>(0,ie.jsxs)("div",{className:"dui-history-group","data-group":E.key,children:[(0,ie.jsxs)("div",{className:"dui-history-group-head",children:[(0,ie.jsx)("span",{className:"dui-history-group-label",children:E.label}),(0,ie.jsx)("span",{className:"dui-history-group-count dui-num",children:E.totalInGroup})]}),E.items.map(z=>{let X=Q++,re=z.id===a||!!z.active,be=X===w,W=A===z.id,ce=K===z.id,J=hu(z.title,y?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"),Ze=US(z.updatedAt,t),j=typeof z.messageCount=="number"&&z.messageCount>0?y?`${z.messageCount}`:`${z.messageCount} \u6761`:null;return(0,ie.jsx)("div",{className:"dui-history-item","data-active":re?"true":void 0,"data-highlighted":be?"true":void 0,"data-confirming":ce?"true":void 0,"data-running":z.running?"true":void 0,"data-unread":z.unread?"true":void 0,role:"option","aria-selected":re,onMouseEnter:()=>I(X),children:W?(0,ie.jsxs)("div",{className:"dui-history-rename-row",children:[(0,ie.jsx)("input",{ref:N,type:"text",className:"dui-history-rename-input",value:_,"aria-label":y?"Rename conversation":"\u91CD\u547D\u540D\u5BF9\u8BDD",onChange:S=>U(S.target.value),onBlur:()=>L(z.id),onKeyDown:S=>{S.nativeEvent.isComposing||(S.key==="Enter"?(S.preventDefault(),L(z.id)):S.key==="Escape"&&(S.preventDefault(),S.stopPropagation(),M(null)))}}),(0,ie.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":y?"Save title":"\u4FDD\u5B58\u6807\u9898",onMouseDown:S=>S.preventDefault(),onClick:()=>L(z.id),children:(0,ie.jsx)(Nr,{size:12})})]}):(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsxs)("button",{type:"button",className:"dui-history-item-main",onClick:()=>{q(null),o?.(z.id),d?.()},children:[(0,ie.jsxs)("div",{className:"dui-history-item-top",children:[(0,ie.jsxs)("span",{className:"dui-history-item-title-wrap",children:[z.unread&&(0,ie.jsx)("span",{className:"dui-history-unread-dot","aria-label":y?"Unread":"\u672A\u8BFB",title:y?"Unread reply":"\u6709\u672A\u8BFB\u56DE\u590D"}),z.pinned&&(0,ie.jsx)(ob,{size:11,filled:!0,className:"dui-history-pin-badge"}),(0,ie.jsx)("span",{className:"dui-history-item-title",title:J,children:J})]}),(0,ie.jsxs)("span",{className:"dui-history-item-meta dui-num",children:[z.running&&(0,ie.jsxs)("span",{className:"dui-history-running-pill",children:[(0,ie.jsx)(Bt,{size:10}),(0,ie.jsx)("span",{children:y?"Running":"\u8FD0\u884C\u4E2D"})]}),j&&(0,ie.jsx)("span",{className:"dui-history-item-count",children:j}),Ze&&(0,ie.jsx)("span",{className:"dui-history-item-time",children:Ze})]})]}),(z.preview||z.scopeLabel)&&(0,ie.jsxs)("div",{className:"dui-history-item-sub",children:[z.scopeLabel&&(0,ie.jsx)("span",{className:"dui-history-item-scope",children:z.scopeLabel}),z.preview&&(0,ie.jsx)("span",{className:"dui-history-item-preview",children:z.preview})]})]}),ce?(0,ie.jsxs)("div",{className:"dui-history-delete-confirm",children:[(0,ie.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-danger",onClick:S=>{S.stopPropagation(),q(null),s?.(z.id)},children:y?"Confirm":"\u786E\u8BA4"}),(0,ie.jsx)("button",{ref:G,type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:S=>{S.stopPropagation(),q(null)},children:y?"Cancel":"\u53D6\u6D88"})]}):(u||c||s)&&(0,ie.jsxs)("div",{className:"dui-history-item-actions",children:[u&&(0,ie.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":z.pinned?y?`Unpin ${J}`:`\u53D6\u6D88\u7F6E\u9876 ${J}`:y?`Pin ${J}`:`\u7F6E\u9876 ${J}`,title:z.pinned?y?"Unpin":"\u53D6\u6D88\u7F6E\u9876":y?"Pin":"\u7F6E\u9876",onClick:S=>{S.stopPropagation(),u(z.id,!z.pinned)},children:(0,ie.jsx)(ob,{size:11,filled:!!z.pinned})}),c&&(0,ie.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${y?"Rename":"\u91CD\u547D\u540D"} ${J}`,title:y?"Rename":"\u91CD\u547D\u540D",onClick:S=>{S.stopPropagation(),k(z)},children:(0,ie.jsx)(DL,{size:11})}),s&&(0,ie.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${y?"Delete":"\u5220\u9664"} ${J}`,title:y?"Delete conversation":"\u5220\u9664\u6B64\u5BF9\u8BDD",onClick:S=>{S.stopPropagation(),M(null),q(z.id)},children:(0,ie.jsx)(IL,{size:11})})]})]})},z.id)})]},E.key)),P>0&&(0,ie.jsx)("div",{className:"dui-history-more-wrap",children:(0,ie.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle dui-history-more-btn dui-num",onClick:()=>x(E=>E+C),children:y?`Load more (${P} remaining)`:`\u52A0\u8F7D\u66F4\u591A\uFF08\u5269\u4F59 ${P} \u6761\uFF09`})})]})})]})}var VS=new Set(["pending","active","paused","blocked","done","retired"]),ip=["done","active","pending","blocked"];function Zf(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function GS(e){return typeof e=="string"&&VS.has(e)?e:"pending"}function jS(e){return Array.isArray(e)&&e.length===2&&typeof e[0]=="number"&&Number.isFinite(e[0])&&e[0]>=0&&typeof e[1]=="number"&&Number.isFinite(e[1])&&e[1]>0?[e[0],e[1]]:[0,1]}function cp(e){if(!Zf(e)||!Array.isArray(e.trees))return null;let a=[];for(let t of e.trees){if(!Zf(t)||typeof t.id!="string")continue;let i=[];if(Array.isArray(t.tasks))for(let r of t.tasks)!Zf(r)||typeof r.id!="string"||typeof r.title!="string"||i.push({id:r.id,parent:typeof r.parent=="string"?r.parent:null,title:r.title,description:typeof r.description=="string"?r.description:"",status:GS(r.status),done:jS(r.done),timeShare:typeof r.timeShare=="number"&&r.timeShare>0?r.timeShare:1,remaining:typeof r.remaining=="number"&&r.remaining>=0?r.remaining:void 0,mode:r.mode==="parallel"?"parallel":"serial",note:typeof r.note=="string"?r.note:"",details:typeof r.details=="string"?r.details:""});a.push({id:t.id,title:typeof t.title=="string"?t.title:void 0,tasks:i,createdAt:typeof t.createdAt=="number"?t.createdAt:void 0})}return{trees:a,activeTreeId:typeof e.activeTreeId=="string"?e.activeTreeId:null,error:typeof e.error=="string"?e.error:null}}function xb(e){return e==="active"||e==="blocked"?e:"pending"}function WS(e){let a=new Map;for(let n of e){if(n.status==="retired")continue;let o=a.get(n.parent);o?o.push(n):a.set(n.parent,[n])}let t=new Map,i=new Set,r=(n,o)=>{if(i.has(n))return;i.add(n);let l=a.get(n);if(!l||l.length===0)return;let s=l.map(m=>{let x=m.done??[0,1],w=r(m.id,m.mode??"serial");if(w)return t.set(m.id,w),{task:m,measure:w};let I=m.status==="done"?1:Math.min(1,x[0]/x[1]),A={done:I,active:0,pending:0,blocked:0};A[xb(m.status)]=1-I;let M={progress:I,status:m.status,remaining:m.status==="done"?0:m.remaining??null,parts:A};return t.set(m.id,M),{task:m,measure:M}}),c=Math.max(...l.map(m=>m.timeShare??1)),u=s.reduce((m,{task:x})=>m+(x.timeShare??1)/c,0),d=s.map(({measure:m})=>m.status),f=d.every(m=>m==="done")?"done":d.includes("active")?"active":d.includes("blocked")?"blocked":d.includes("paused")?"paused":"pending",p=f==="done"?1:Math.min(.9999,s.reduce((m,{task:x,measure:w})=>m+(x.timeShare??1)/c*w.progress,0)/Math.max(1e-4,u)),b=s.map(({measure:m})=>m.remaining??0),y=s.some(({measure:m})=>m.remaining===null)?null:o==="parallel"?Math.max(...b):b.reduce((m,x)=>m+x,0),C={done:p,active:0,pending:0,blocked:0};for(let{task:m,measure:x}of s){let w=(m.timeShare??1)/c/Math.max(1e-4,u);for(let I of ip)C[I]+=w*x.parts[I]}C.done=p;let h=C.active+C.pending+C.blocked;if(h>0)for(let m of["active","pending","blocked"])C[m]=C[m]/h*(1-p);else C[xb(f)]=1-p;let g={progress:p,status:f,remaining:y,parts:C};return t.set(n,g),g};return r(null,"serial"),t}function Lu({timeline:e,running:a=!1,title:t,locale:i="zh",collapsible:r=!1,defaultCollapsed:n=!1,autoCollapseOnComplete:o=!1,suppressEmptyWorkingPill:l=!1,className:s}){let c=(0,ya.useMemo)(()=>cp(e),[e]),[u,d]=(0,ya.useState)(()=>new Set),f=(0,ya.useMemo)(()=>{if(!c||c.trees.length===0)return null;if(c.activeTreeId){let L=c.trees.find(k=>k.id===c.activeTreeId);if(L)return L}return c.trees[c.trees.length-1]??null},[c]),p=(0,ya.useMemo)(()=>f?f.tasks.filter(L=>L.status!=="retired"):[],[f]),b=(0,ya.useMemo)(()=>WS(p),[p]),y=(0,ya.useMemo)(()=>{let L=new Map;for(let k of p){let O=L.get(k.parent);O?O.push(k):L.set(k.parent,[k])}return L},[p]),C=(0,ya.useMemo)(()=>{let L=new Map,k=E=>{let z=L.get(E);if(z)return z;let X=y.get(E)??[];if(X.length===0){let J={done:p.find(Ze=>Ze.id===E)?.status==="done"?1:0,total:1};return L.set(E,J),J}let re=0,be=0;for(let ce of X){let J=k(ce.id);re+=J.done,be+=J.total}let W={done:re,total:be};return L.set(E,W),W},O=0,Q=0;for(let E of p)(y.get(E.id)??[]).length===0&&(Q+=1,E.status==="done"&&(O+=1)),k(E.id);return{cache:L,allDone:O,allTotal:Q}},[p,y]),h=p.length>0&&(b.get(null)?.status==="done"||C.allTotal>0&&C.allDone>=C.allTotal),[g,m]=(0,ya.useState)(()=>r&&(n||o&&!a&&h)),x=(0,ya.useRef)(a),w=(0,ya.useRef)(h),I=(0,ya.useRef)(!1);(0,ya.useEffect)(()=>{let L=x.current,k=w.current;if(x.current=a,w.current=h,!(!r||!o)){if(L&&!a){m(!0);return}if(!L&&a&&!I.current){m(!1);return}!a&&!k&&h&&m(!0)}},[a,h,r,o]);let A=(0,ya.useCallback)(()=>{I.current=!0,m(L=>!L)},[]),M=(0,ya.useCallback)(L=>{d(k=>{let O=new Set(k);return O.has(L)?O.delete(L):O.add(L),O})},[]);if(!f||p.length===0)return a?l?null:(0,ae.jsx)("div",{className:"dui-inline-working",role:"status","aria-live":"polite",children:(0,ae.jsx)(il,{active:!0,children:i==="en"?"Thinking":"\u601D\u8003\u4E2D"})}):null;let _=b.get(null)??{progress:0,status:a?"active":"pending",remaining:null,parts:{done:0,active:0,pending:1,blocked:0}},U=Math.round(_.progress*100),K=Math.min(1,_.parts.done+_.parts.active),q=y.get(null)??[],oe=q.length===1?q[0]:void 0,G=oe!==void 0&&(y.get(oe.id)?.length??0)>0&&f.title!==void 0&&oe.title.trim()===f.title.trim()?y.get(oe.id)??[]:q,Y=t||f.title||(i==="en"?"Execution steps":"\u6267\u884C\u6B65\u9AA4"),le=L=>i==="en"?L==="blocked"?"Blocked":L==="paused"?"Paused":L:L==="blocked"?"\u5DF2\u963B\u585E":L==="paused"?"\u5DF2\u6682\u505C":L,$=L=>L==="done"?(0,ae.jsx)("span",{className:"dui-step-icon","data-status":"done","aria-hidden":"true",children:(0,ae.jsx)(Nr,{size:10})}):L==="active"?(0,ae.jsx)("span",{className:"dui-step-icon","data-status":"active","aria-hidden":"true",children:(0,ae.jsx)(Bt,{size:13})}):L==="blocked"||L==="paused"?(0,ae.jsx)("span",{className:"dui-step-icon","data-status":L,"aria-hidden":"true",children:(0,ae.jsx)("span",{className:"dui-dot","data-state":L==="blocked"?"error":"warn"})}):(0,ae.jsx)("span",{className:"dui-step-icon","data-status":"pending","aria-hidden":"true"}),T=(L,k,O=!1)=>{let Q=y.get(L.id)??[],E=Q.length>0,X=(b.get(L.id)??{progress:L.status==="done"?1:0,status:L.status,remaining:L.remaining??null,parts:{done:0,active:0,pending:1,blocked:0}}).status,re=E&&u.has(L.id),be=C.cache.get(L.id),W=E&&L.mode==="parallel"&&Q.length>1,ce=!E&&!!L.note&&(X==="active"||X==="blocked"||X==="paused"),J=(0,ae.jsxs)(ae.Fragment,{children:[$(X),(0,ae.jsxs)("div",{className:"dui-step-content",children:[(0,ae.jsxs)("div",{className:"dui-step-primary",children:[(0,ae.jsx)("span",{className:E||X==="active"?"dui-step-title dui-step-title-strong":"dui-step-title",title:L.title,children:L.title}),E&&L.mode==="parallel"&&(0,ae.jsxs)("span",{className:"dui-pill","data-tone":"accent",children:[(0,ae.jsx)(nb,{size:10}),(0,ae.jsx)("span",{children:i==="en"?"Parallel":"\u5E76\u884C"})]}),(0,ae.jsxs)("span",{className:"dui-step-meta dui-num",children:[!E&&(X==="blocked"||X==="paused")&&(0,ae.jsx)("span",{className:"dui-pill","data-tone":X==="blocked"?"danger":"warn",children:le(X)}),E&&be&&(0,ae.jsxs)("span",{children:[be.done,"/",be.total]}),E&&(0,ae.jsx)("span",{className:"dui-step-caret","data-open":re?void 0:"true","aria-hidden":"true",children:(0,ae.jsx)(jf,{size:12})})]})]}),ce&&(0,ae.jsx)("span",{className:"dui-step-note",title:L.note,children:L.note})]})]}),Ze=E?(0,ae.jsx)("button",{type:"button",className:"dui-step-row dui-step-row-btn","data-status":X==="active"&&k>0?"active":X==="blocked"?"blocked":void 0,"aria-expanded":!re,onClick:()=>M(L.id),children:J}):(0,ae.jsx)("div",{className:"dui-step-row","data-status":X,children:J}),j=Q.length>0?(0,ae.jsx)("div",{className:"dui-collapse","data-open":re?void 0:"true",children:(0,ae.jsx)("div",{className:"dui-collapse-body",children:W?(0,ae.jsx)("div",{className:"dui-step-parallel-grid",children:Q.map((S,F)=>(0,ae.jsxs)("div",{className:"dui-step-lane",children:[(0,ae.jsxs)("div",{className:"dui-step-lane-caption",children:[(0,ae.jsx)(nb,{size:10}),(0,ae.jsx)("span",{children:i==="en"?`Branch ${F+1}`:`\u5206\u652F ${F+1}`})]}),T(S,k+1,!0)]},S.id))}):(0,ae.jsx)("div",{className:"dui-step-children",children:Q.map(S=>T(S,k+1,!1))})})}):null;return O?(0,ae.jsxs)("div",{children:[Ze,j]},L.id):(0,ae.jsxs)("div",{className:"dui-step-group",children:[Ze,j]},L.id)},H=i==="en"?`${C.allDone}/${C.allTotal} steps`:`${C.allDone}/${C.allTotal} \u6B65`,P=r&&g;return(0,ae.jsx)("div",{className:s?`dui-step-wrap ${s}`:"dui-step-wrap","data-collapsed":P?"true":void 0,role:"region","aria-label":Y,children:P?(0,ae.jsxs)("button",{type:"button",className:"dui-step-compact-strip","aria-expanded":!1,onClick:A,children:[(0,ae.jsxs)("span",{className:"dui-step-overview-left",children:[(0,ae.jsx)("span",{className:"dui-step-caret","aria-hidden":"true",children:(0,ae.jsx)(jf,{size:12})}),(0,ae.jsx)("span",{className:"dui-step-compact-title",title:Y,children:Y}),(0,ae.jsx)("span",{className:"dui-step-compact-sep","aria-hidden":"true",children:"\xB7"}),(0,ae.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[H," \xB7 ",U,"%"]})]}),(0,ae.jsx)("span",{className:"dui-progress-track dui-progress-track-inline",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":U,"aria-label":Y,children:ip.map(L=>(0,ae.jsx)("span",{className:"dui-progress-seg","data-part":L,style:{width:`${Math.max(0,Math.min(1,_.parts[L]))*100}%`}},L))})]}):(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsxs)("div",{className:"dui-step-overview",children:[r?(0,ae.jsxs)("button",{type:"button",className:"dui-step-overview-toggle","aria-expanded":!0,onClick:A,children:[(0,ae.jsxs)("span",{className:"dui-step-overview-left",children:[(0,ae.jsx)("span",{className:"dui-step-caret","data-open":"true","aria-hidden":"true",children:(0,ae.jsx)(jf,{size:12})}),(0,ae.jsx)("span",{className:"dui-step-plan-title",title:Y,children:Y})]}),(0,ae.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[H," \xB7 ",U,"%"]})]}):(0,ae.jsxs)("div",{className:"dui-step-overview-top",children:[(0,ae.jsx)("span",{className:"dui-step-plan-title",title:Y,children:Y}),(0,ae.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[H," \xB7 ",U,"%"]})]}),(0,ae.jsxs)("div",{className:"dui-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":U,"aria-label":Y,children:[ip.map(L=>(0,ae.jsx)("span",{className:"dui-progress-seg","data-part":L,style:{width:`${Math.max(0,Math.min(1,_.parts[L]))*100}%`}},L)),(_.status==="active"||a)&&K>0&&(0,ae.jsx)("span",{className:"dui-progress-shimmer",style:{width:`${K*100}%`}})]})]}),(0,ae.jsx)("div",{className:"dui-collapse","data-open":"true",children:(0,ae.jsx)("div",{className:"dui-collapse-body",children:(0,ae.jsx)("div",{className:"dui-step-list",role:"tree","aria-label":Y,children:G.map(L=>T(L,0,!1))})})})]})})}function XS(e){let a=e.margin??8,t=e.gap??6,i=Math.max(200,e.viewportWidth||1024),r=Math.max(240,e.viewportHeight||768),n=e.preferredWidth??340,o=e.maxHeight??460,l=Math.min(n,Math.max(220,i-a*2)),s=e.triggerRect.right-l,c=Math.max(a,i-l-a),u=Math.round(Math.max(a,Math.min(s,c))),d=Math.round(Math.max(a,e.triggerRect.bottom+t)),f=Math.max(180,r-d-a),p=Math.round(Math.min(o,Math.floor(r*.72),f));return{left:u,top:d,width:Math.round(l),maxHeight:p}}var QS=2400,xu=2,du=8,rp=".dui-turn-final, .dui-latest-text, .dui-step-thought-inline, .dui-l4-well",np=".dui-user-bubble-text",vb=`${rp}, ${np}`,bb='input, textarea, select, button, [contenteditable="true"], .dui-selection-popover, .dui-user-attachments';function KS(e,a){let t=String(e??"").replace(/\r\n/g,`
`).trim();if(t.length<xu)return null;let i=a?.locale==="en"?"en":"zh",r=a?.source==="user"?"user":"assistant",n=typeof a?.maxPreviewChars=="number"&&Number.isFinite(a.maxPreviewChars)&&a.maxPreviewChars>=xu?Math.floor(a.maxPreviewChars):QS,o=t.length>n?`${t.slice(0,n-1).trimEnd()}\u2026`:t,l=t.replace(/\s+/g," ").trim(),s=i==="en"?22:18,c=l.length>s?`${l.slice(0,s).trimEnd()}\u2026`:l,u=i==="en"?`Quote: "${c}"`:`\u5F15\u7528\uFF1A\u300C${c}\u300D`,d=r==="user"?i==="en"?"Snippet":"\u5BF9\u8BDD\u7247\u6BB5":i==="en"?"AI reply":"AI \u56DE\u590D",f=typeof a?.now=="number"&&Number.isFinite(a.now)?Math.floor(a.now):Date.now();return{id:a?.id&&a.id.trim().length>0?a.id.trim():`quote-${f}`,kind:"text",label:u,preview:o,meta:d}}function ZS(e,a,t="zh"){if(!a||a.length===0)return e;let i=[];for(let l of a){if(!l)continue;let s=String(l.preview??l.label??"").replace(/\r\n/g,`
`).trim();if(!s)continue;let c=s.split(`
`).map(u=>u.length>0?`> ${u}`:">").join(`
`);i.push(c)}if(i.length===0)return e;let n=`${t==="en"?"[Quoted excerpt]":"\u3010\u5F15\u7528\u5BF9\u8BDD\u7247\u6BB5\u3011"}
${i.join(`

`)}`;return e.trim()?`${n}

${e}`:n}function yb(e){let{selectionRect:a,containerRect:t,viewportWidth:i,viewportHeight:r,popoverWidth:n=176,popoverHeight:o=34,gap:l=8,margin:s=8}=e,c=Math.max(t.left+s,s),u=Math.min(t.right-s,i-s),d=Math.max(t.top+s,s),f=Math.min(t.bottom-s,r-s),b=a.left+a.width/2-n/2,y=Math.min(Math.max(b,c),Math.max(c,u-n)),C=a.top-o-l,h=a.bottom+l,g="above",m=C;C<d&&h+o<=f?(g="below",m=h):C<d&&h+o>f&&(g="below",m=d);let x=Math.min(Math.max(m,d),Math.max(d,f-o));return{left:Math.round(y-t.left),top:Math.round(x-t.top),placement:g}}function wb(e){return e?e.nodeType===1?e:e.parentElement:null}function YS(e){if(!e||typeof window>"u"||typeof window.getSelection!="function")return null;let a=typeof document<"u"?document.activeElement:null;if(a&&e.contains(a)&&a.matches('input, textarea, select, [contenteditable="true"]'))return null;let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return null;let i=t.toString().replace(/\r\n/g,`
`).trim();if(i.length<xu)return null;let r=t.getRangeAt(0);if(!e.contains(r.startContainer)||!e.contains(r.endContainer))return null;let n=wb(r.startContainer),o=wb(r.endContainer);if(!n||!o||n.closest(bb)||o.closest(bb)&&(r.endOffset>0||n===o))return null;let l=n.closest(vb),s=o.closest(vb);if(!l&&!s)return null;let c=!!n.closest(np),u=!!o.closest(np),d=!!n.closest(rp),f=!!o.closest(rp),p=c&&!f||u&&!d?"user":"assistant",b=r.getBoundingClientRect();if(b.width===0&&b.height===0){let y=r.getClientRects();y.length>0&&(b=y[0])}return b.width===0&&b.height===0?null:{text:i,source:p,rect:{left:b.left,top:b.top,right:b.right,bottom:b.bottom,width:b.width,height:b.height}}}async function $S(e){let a=!1,t=globalThis.DSHApp?.system?.copyText;if(typeof t=="function")try{await t(e),a=!0}catch{}let i=typeof navigator<"u"?navigator.clipboard:void 0;if(i&&typeof i.writeText=="function")try{await i.writeText(e),a=!0}catch{}if(!a&&typeof document<"u"&&typeof document.execCommand=="function")try{document.execCommand("copy")}catch{}}function Tr(e,a){let t=String(e??"");if(!t)return"";if(t=t.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi,"").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi,"").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*$/gi,"").replace(/<command-message\b[^>]*>[\s\S]*$/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*$/gi,""),a?.unwrapUserWrapper!==!1){let i=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*\n?([\s\S]+)$/.exec(t);i&&i[1].trim().length>0&&(t=i[1])}return t.replace(/\n{3,}/g,`

`).trim()}function Gn(e){if(!(e==null||e==="")){if(typeof e=="string")return e;try{return JSON.stringify(e,null,2)}catch{return String(e)}}}function Pb(e,a){if(a)return"error";let t=typeof e=="string"?e.toLowerCase().trim():"";return t==="running"||t==="pending"||t==="in_progress"||t==="executing"?"running":t==="error"||t==="failed"||t==="rejected"?"error":"done"}function zb(e,a){return tr(e,a)}function mu(e){if(!e)return!1;let a=e.trim();return a.startsWith("{")&&(a.endsWith("}")||/"(?:code|description|script|source)"\s*:/.test(a))}function JS(e,a){if(!e||typeof e!="object"||Array.isArray(e))return null;let t=e,i=typeof t.name=="string"&&t.name.trim()||typeof t.toolName=="string"&&t.toolName.trim()||typeof t.tool=="string"&&t.tool.trim()||"tool",r=typeof t.id=="string"&&t.id||typeof t.callId=="string"&&t.callId||typeof t.toolCallId=="string"&&t.toolCallId||a,n=t.input??t.args??t.arguments,o=t.output??t.result??t.content??t.error,l=t.durationMs??t.duration_ms??t.elapsedMs,s=typeof l=="number"&&Number.isFinite(l)&&l>=0?l:void 0,c=n!==void 0?Gn(n):void 0,u=o!==void 0?Gn(o):void 0,d=typeof t.summary=="string"&&t.summary.trim()||zb(i,n);return{id:r,name:i,...d?{summary:d}:{},...c!==void 0?{input:c}:{},...u!==void 0?{output:u}:{},status:Pb(t.status,!!(t.isError??t.is_error??t.error)),...s!==void 0?{durationMs:s}:{}}}function op(e,a){if(!Array.isArray(e)||e.length===0)return;let t=[];return e.forEach((i,r)=>{let n=JS(i,`${a}-sub-${r}`);n&&t.push(n)}),t.length>0?t:void 0}function lp(e,a){if(!e||e.length===0)return a;if(!a||a.length===0)return e;let t=new Map,i=[];for(let r of e){let n={...r};t.set(n.id,n),i.push(n)}for(let r of a){let n=t.get(r.id);if(n)n.name==="tool"&&r.name&&r.name!=="tool"&&(n.name=r.name),!n.summary&&r.summary&&(n.summary=r.summary),!n.input&&r.input&&(n.input=r.input),r.output&&!n.output&&(n.output=r.output),n.durationMs===void 0&&r.durationMs!==void 0&&(n.durationMs=r.durationMs),r.status==="error"?n.status="error":n.status!=="error"&&r.status==="done"&&(n.status="done");else{let o={...r};t.set(o.id,o),i.push(o)}}return i}function Lb(e,a){if(!e||typeof e!="object"||Array.isArray(e))return null;let t=e,i=t.function&&typeof t.function=="object"&&!Array.isArray(t.function)?t.function:null,r=typeof t.name=="string"&&t.name.trim()||typeof t.toolName=="string"&&t.toolName.trim()||typeof i?.name=="string"&&i.name.trim()||"tool",n=typeof t.id=="string"&&t.id||typeof t.callId=="string"&&t.callId||typeof t.toolCallId=="string"&&t.toolCallId||typeof t.tool_call_id=="string"&&t.tool_call_id||a,o=t.input??t.args??t.arguments??i?.arguments,l=t.output??t.result??t.content??t.error,s=t.durationMs??t.duration_ms??t.elapsedMs,c=typeof s=="number"&&Number.isFinite(s)&&s>=0?s:void 0,u=o!==void 0?Gn(o):void 0,d=l!==void 0?Gn(l):void 0,f=typeof t.code=="string"&&t.code.trim().length>0?t.code.replace(/\r\n/g,`
`):void 0,p=typeof t.summary=="string"&&t.summary.trim()?t.summary.trim():void 0,b=op(t.subCalls??t.sub_calls??t.ptcSubCalls??t.children,n),y=f,C=p&&!mu(p)?p:void 0;if(Rt(r)==="code"){let h=rl({name:r,summary:p,input:u,code:f});!y&&h.code&&(y=h.code),!C&&h.description&&(C=h.description)}return C||(C=zb(r,o)),{id:n,name:r,...C?{summary:C}:{},status:Pb(t.status,!!(t.isError??t.is_error??t.error)),...c!==void 0?{durationMs:c}:{},...u!==void 0?{input:u}:{},...d!==void 0?{output:d}:{},...y!==void 0?{code:y}:{},...b?{subCalls:b}:{}}}function eC(e,a){(e.name==="tool"||!e.name)&&a.name&&a.name!=="tool"&&(e.name=a.name),(!e.summary||mu(e.summary))&&a.summary&&!mu(a.summary)&&(e.summary=a.summary),!e.input&&a.input&&(e.input=a.input),!e.output&&a.output&&(e.output=a.output),!e.code&&a.code&&(e.code=a.code),e.durationMs===void 0&&a.durationMs!==void 0&&(e.durationMs=a.durationMs),a.status==="error"?e.status="error":e.status!=="error"&&a.status==="done"&&(e.status="done");let t=lp(e.subCalls,a.subCalls);if(t&&t.length>0&&(e.subCalls=t),Rt(e.name)==="code"){let i=rl(e);!e.code&&i.code&&(e.code=i.code),(!e.summary||mu(e.summary))&&i.description&&(e.summary=i.description)}}function aC(e){if(!Array.isArray(e)||e.length===0)return[];let a=[];return e.forEach((t,i)=>{if(!t||typeof t!="object"||Array.isArray(t))return;let r=t,n=typeof r.content=="string"?r.content.trim():"",o=typeof r.label=="string"&&r.label.trim()?r.label.trim():"";if(!n&&!o)return;let l=Array.isArray(r.tags)?r.tags.filter(s=>typeof s=="string"&&s.trim().length>0):void 0;a.push({id:typeof r.id=="string"&&r.id||`ctx-rec-${i}`,label:o||(l?.[0]??"context"),...l&&l.length>0?{tags:l}:{},content:n})}),a}function Er(e,a){if(a.length===0)return e;let t=new Set(e.map(r=>`${r.label}::${r.content}`)),i=[...e];for(let r of a){let n=`${r.label}::${r.content}`;t.has(n)||(t.add(n),i.push(r))}return i}function tC(e){if(!Array.isArray(e)||e.length===0)return;let a=[];for(let t of e){if(!t||typeof t!="object"||Array.isArray(t))continue;let i=t,r=i.kind;(r==="svg"||r==="html"||r==="diagram"||r==="chart"||r==="dsh-ui")&&typeof i.content=="string"&&a.push({kind:r,content:i.content,...typeof i.title=="string"?{title:i.title}:{},...typeof i.caption=="string"?{caption:i.caption}:{},...typeof i.aspectRatio=="string"?{aspectRatio:i.aspectRatio}:{},...typeof i.height=="number"?{height:i.height}:{},...typeof i.rawLanguage=="string"?{rawLanguage:i.rawLanguage}:{},...typeof i.closed=="boolean"?{closed:i.closed}:{}})}return a.length>0?a:void 0}function Fb(e){let a=[],t=new Map,i=[];return e.forEach((r,n)=>{if(!r||typeof r!="object")return;let o=typeof r.role=="string"?r.role.toLowerCase().trim():"",l=!!(r.isMeta??r.is_meta??r.meta);if(o==="tool"||o==="tool_result"){let T=typeof r.toolCallId=="string"&&r.toolCallId||typeof r.tool_call_id=="string"&&r.tool_call_id||typeof r.tool_use_id=="string"&&r.tool_use_id||typeof r.callId=="string"&&r.callId||"",H=T?t.get(T):void 0;if(H){let P=Gn(r.output??r.content??r.result??r.text);P&&(H.output=P),r.isError||r.is_error||r.error?H.status="error":H.status==="running"&&(H.status="done");let L=r.durationMs??r.duration_ms;typeof L=="number"&&Number.isFinite(L)&&L>=0&&(H.durationMs=L);let k=op(r.subCalls??r.sub_calls??r.ptcSubCalls,H.id);k&&(H.subCalls=lp(H.subCalls,k))}return}if(o!=="user"&&o!=="assistant"&&o!=="system")return;let s=[],c=[],u=new Set,d=[],f=new Map,p=T=>{let H=T.trim();!H||u.has(H)||(u.add(H),c.push(H))},b=T=>{let H=f.get(T.id);H?eC(H,T):(d.push(T),f.set(T.id,T),t.set(T.id,T))},y=r.reasoningDurationMs??r.reasoning_duration_ms,C=typeof y=="number"&&Number.isFinite(y)&&y>=0?y:void 0,h=typeof r.text=="string"?r.text:"",g=h.trim().length>0;g&&s.push(h),typeof r.content=="string"?!g&&r.content.length>0&&s.push(r.content):Array.isArray(r.content)&&r.content.forEach((T,H)=>{if(typeof T=="string"){!g&&T.length>0&&s.push(T);return}if(!T||typeof T!="object")return;let P=T,L=typeof P.type=="string"?P.type.toLowerCase():"";if(L==="text"||L==="output_text"||L==="input_text")!g&&typeof P.text=="string"&&P.text.length>0&&s.push(P.text);else if(L==="thinking"||L==="reasoning"){let k=typeof P.thinking=="string"&&P.thinking||typeof P.reasoning=="string"&&P.reasoning||typeof P.text=="string"&&P.text||"";k&&p(k);let O=P.durationMs??P.duration_ms;C===void 0&&typeof O=="number"&&Number.isFinite(O)&&O>=0&&(C=O)}else if(L==="tool_use"||L==="tool-call"||L==="tool_call"){let k=Lb(P,`tool-${n}-${H}`);k&&b(k)}else if(L==="tool_result"||L==="tool-result"){let k=typeof P.tool_use_id=="string"&&P.tool_use_id||typeof P.toolCallId=="string"&&P.toolCallId||typeof P.tool_call_id=="string"&&P.tool_call_id||"",O=k?t.get(k):void 0;if(O){let Q=Gn(P.output??P.content??P.result);Q&&(O.output=Q),P.is_error||P.isError?O.status="error":O.status==="running"&&(O.status="done");let E=P.durationMs??P.duration_ms;typeof E=="number"&&Number.isFinite(E)&&E>=0&&(O.durationMs=E);let z=op(P.subCalls??P.sub_calls??P.ptcSubCalls,O.id);z&&(O.subCalls=lp(O.subCalls,z))}}});let m=typeof r.reasoning=="string"&&r.reasoning||typeof r.thinking=="string"&&r.thinking||typeof r.reasoning_content=="string"&&r.reasoning_content||typeof r.reasoningContent=="string"&&r.reasoningContent||"";if(m.trim()){let T=c.join(`

`).trim();m.trim()!==T&&p(m)}let x=r.tools??r.toolCalls??r.tool_calls;Array.isArray(x)&&x.forEach((T,H)=>{let P=Lb(T,`tool-${n}-t${H}`);P&&b(P)});let w=s.join(`
`),I=aC(r.contextInjections??r.context_injections),A=pu(w),M=Er(I,A),_=Tr(w,{unwrapUserWrapper:o==="user"}),U=c.join(`

`).trim()||void 0,K=r.timeline??r.todoTimeline,q=tC(r.visuals),oe=typeof r.error=="string"&&r.error.trim()?r.error.trim():void 0,N=!!r.streaming,G=r.turnDurationMs??r.turn_duration_ms,Y=typeof G=="number"&&Number.isFinite(G)&&G>=0?G:void 0,le=r.durationMs??r.duration_ms??r.elapsedMs,$=typeof le=="number"&&Number.isFinite(le)&&le>=0?le:void 0;if(o==="user"||o==="system"){M.length>0&&(i=Er(i,M));let T=Array.isArray(r.attachments)?r.attachments.filter(k=>!!(k&&typeof k=="object"&&typeof k.label=="string")):void 0;if(l||!_&&(!T||T.length===0))return;let H=r.createdAt??r.created_at??r.timestamp,P=typeof H=="string"||typeof H=="number"?H:void 0,L=typeof r.id=="string"&&r.id||typeof r.messageId=="string"&&r.messageId||`msg-${n}`;a.push({id:L,role:o,text:_,...T&&T.length>0?{attachments:T}:{},...P!==void 0?{createdAt:P}:{},...l?{isMeta:!0}:{}});return}else{let T=Er(i,M);if(i=[],!_&&!U&&d.length===0&&T.length===0&&!K&&(!q||q.length===0)&&!oe&&!N)return;let H=r.createdAt??r.created_at??r.timestamp,P=typeof H=="string"||typeof H=="number"?H:void 0,L=typeof r.id=="string"&&r.id||typeof r.messageId=="string"&&r.messageId||`msg-${n}`;a.push({id:L,role:"assistant",text:_,...P!==void 0?{createdAt:P}:{},...N?{streaming:!0}:{},...d.length>0?{tools:d}:{},...T.length>0?{contextInjections:T}:{},...$!==void 0?{durationMs:$}:{},...Y!==void 0?{turnDurationMs:Y}:{},...C!==void 0?{reasoningDurationMs:C}:{},...K!=null?{timeline:K}:{},...q?{visuals:q}:{},...oe?{error:oe}:{},...U?{reasoning:U}:{},...l?{isMeta:!0}:{}});return}}),a}function iC(e){let a=[],t=[],i=[],r=()=>{if(t.length===0)return;let n=t;t=[];let o=n.map(N=>Tr(N.text,{unwrapUserWrapper:!1})),l=n.some(N=>!!N.streaming),s=-1;for(let N=o.length-1;N>=0;N-=1)if(o[N].length>0){s=N;break}let c=s>=0&&n.slice(s+1).some(N=>!!(N.tools&&N.tools.length>0)),u=l&&c?-1:s,d=[],f,p,b,y,C,h,g=0,m=0,x=0,w=!1,I=new Set,A=[],M=new Set,_=(N,G,Y)=>{let le=`${N.label}::${N.content}`;M.has(le)||(M.add(le),d.push({id:`${G}:ctx:${N.id||Y}`,kind:"context",item:N}))};i.length>0&&(i.forEach((N,G)=>{_(N,n[0].id,G)}),i=[]);let U=N=>{if(N)for(let G of N){let Y=`${G.kind}::${G.title??""}::${G.content}`;I.has(Y)||(I.add(Y),A.push(G))}};n.forEach((N,G)=>{if(N.createdAt!==void 0){b=N.createdAt;let T=typeof N.createdAt=="number"?N.createdAt:Date.parse(N.createdAt);Number.isFinite(T)&&((C===void 0||T<C)&&(C=T),(h===void 0||T>h)&&(h=T))}N.timeline!==void 0&&N.timeline!==null&&(f=N.timeline),N.error&&(p=N.error),typeof N.turnDurationMs=="number"&&Number.isFinite(N.turnDurationMs)&&N.turnDurationMs>=0&&(y=y===void 0?N.turnDurationMs:Math.max(y,N.turnDurationMs)),typeof N.durationMs=="number"&&Number.isFinite(N.durationMs)&&N.durationMs>=0&&(g+=N.durationMs,m+=1),N.contextInjections&&N.contextInjections.length>0&&N.contextInjections.forEach((T,H)=>{_(T,N.id,H)});let Y=pu(N.text);Y.length>0&&Y.forEach((T,H)=>{_(T,`${N.id}:inline`,H)});let le=N.reasoning?Tr(N.reasoning,{unwrapUserWrapper:!1}):"";if(le){let T=!!(N.tools&&N.tools.length>0);d.push({id:`${N.id}:reasoning`,kind:"reasoning",text:le,streaming:!!(N.streaming&&!o[G]&&!T),...typeof N.reasoningDurationMs=="number"&&Number.isFinite(N.reasoningDurationMs)&&N.reasoningDurationMs>=0?{durationMs:N.reasoningDurationMs}:{}})}let $=o[G];$&&G!==u&&d.push({id:`${N.id}:thought`,kind:"thought",text:$,createdAt:N.createdAt}),N.tools&&N.tools.length>0&&N.tools.forEach((T,H)=>{typeof T.durationMs=="number"&&Number.isFinite(T.durationMs)&&T.durationMs>=0&&(x+=T.durationMs,w=!0),d.push({id:`${N.id}:tool:${T.id||H}`,kind:"tool",trace:T})}),G===u&&U(N.visuals)}),n.forEach((N,G)=>{G!==u&&U(N.visuals)});let K=u>=0?o[u]:"",q=C!==void 0&&h!==void 0&&h>C?h-C:void 0,oe=y!==void 0?y:q!==void 0?q:m>0?g:w?x:void 0;!K&&d.length===0&&f===void 0&&A.length===0&&!p&&!l||a.push({kind:"assistant-turn",id:n[0].id,streaming:l,...p?{error:p}:{},...b!==void 0?{createdAt:b}:{},...oe!==void 0?{durationMs:oe}:{},workSteps:d,...f!==void 0?{timeline:f}:{},finalText:K,finalVisuals:A,messages:n})};for(let n of e)if(n.role==="user"){let o=Er(n.contextInjections?[...n.contextInjections]:[],pu(n.text));o.length>0&&(i=Er(i,o));let l=Tr(n.text,{unwrapUserWrapper:!0}),s=!!(n.attachments&&n.attachments.length>0);if(n.isMeta||!l&&!s)continue;r(),a.push({kind:"user",id:n.id,message:n,text:l})}else if(n.role==="system"){let o=Er(n.contextInjections?[...n.contextInjections]:[],pu(n.text));o.length>0&&(i=Er(i,o));let l=Tr(n.text,{unwrapUserWrapper:!1});if(n.isMeta||!l)continue;r(),a.push({kind:"system",id:n.id,message:n,text:l})}else t.push(n);return r(),a}function rC(e){return e.status==="running"?!0:!!e.subCalls?.some(a=>a.status==="running")}function nC(e,a,t){let i=Rt(e.name);if(i==="code"){let n=rl(e),o=e.subCalls?[...e.subCalls].reverse().find(s=>s.status==="running"):void 0;if(o){let s=Rt(o.name),c=n.description||tr(o.name,o.summary??o.input);return{label:ar(s,c,!1,a,t),activityKind:s}}let l=n.description||tr(e.name,e.summary??e.input);return{label:ar("code",l,!1,a,t),activityKind:"code"}}let r=tr(e.name,e.summary??e.input);return{label:ar(i,r,!1,a,t),activityKind:i}}function Ob(e){let a=Math.max(0,Math.floor(e)),t=Math.floor(a/60),i=a%60;return`${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function Hb(e,a,t){if(!e)return{label:ar("thinking",void 0,!1,a,t),activityKind:"thinking",showSubagentPill:!1};let i=Math.max(0,Number(e.activeSubagents)||0),r=e.detail?.trim()||void 0;if(e.phase==="tool"&&e.toolName){let n=Rt(e.toolName),o=tr(e.toolName,r)??r;return{label:ar(n,o,!1,a,t),activityKind:n,showSubagentPill:n!=="subagents"&&i>0}}if(e.phase==="subagent"||i>0){let n=r||(i>0?t==="en"?`${i} active`:`${i} \u4E2A\u5E76\u884C`:void 0);return{label:ar("subagents",n,!1,a,t),activityKind:"subagents",showSubagentPill:!1}}return{label:ar("thinking",void 0,!1,a,t),activityKind:"thinking",showSubagentPill:!1}}function Vn(e){return e>=1e3?`${(e/1e3).toFixed(1)}s`:`${Math.round(e)}ms`}function vu({activity:e,size:a=14}){switch(e){case"context":return(0,v.jsx)(Ib,{size:a});case"thinking":return(0,v.jsx)(Ab,{size:a});case"read":case"readImage":case"webFetch":return(0,v.jsx)(yu,{size:a});case"search":return(0,v.jsx)(wu,{size:a});case"write":case"edit":return(0,v.jsx)(Db,{size:a});case"commands":return(0,v.jsx)(Mb,{size:a});case"code":return(0,v.jsx)(EL,{size:a});case"webSearch":return(0,v.jsx)(BL,{size:a});case"subagents":return(0,v.jsx)(RL,{size:a});case"plan":return(0,v.jsx)(NL,{size:a});case"questions":return(0,v.jsx)(Tb,{size:a});default:return(0,v.jsx)(dp,{size:a})}}function Ub(e){let a=e.trim();if(a.startsWith("{")&&a.endsWith("}")||a.startsWith("[")&&a.endsWith("]"))try{return JSON.stringify(JSON.parse(a),null,2)}catch{return e}return e}function oC({code:e,locale:a}){let[t,i]=(0,se.useState)(!1),r=a==="en";return(0,v.jsxs)("div",{className:"dui-md-codewrap dui-l4-code",children:[(0,v.jsxs)("div",{className:"dui-md-codebar",children:[(0,v.jsx)("span",{className:"dui-md-codelang dui-mono",children:"TypeScript"}),(0,v.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":r?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{let o=typeof navigator<"u"?navigator.clipboard:void 0;o&&typeof o.writeText=="function"&&o.writeText(e).then(()=>{i(!0),setTimeout(()=>i(!1),1600)})},children:[t?(0,v.jsx)(Nr,{size:12}):(0,v.jsx)(bu,{size:12}),(0,v.jsx)("span",{children:t?r?"Copied":"\u5DF2\u590D\u5236":r?"Copy":"\u590D\u5236"})]})]}),(0,v.jsx)("pre",{className:"dui-md-pre dui-l4-code-pre",children:(0,v.jsx)("code",{children:e})})]})}function lC({subCall:e,locale:a}){let[t,i]=(0,se.useState)(e.status==="error"),r=a==="en",n=Rt(e.name),o=ap(e.name,a),l=tr(e.name,e.summary??e.input)??"",s=!!(e.input||e.output),c=e.status==="running";return(0,v.jsxs)("div",{className:"dui-l4-subcall","data-status":e.status||"done","data-open":t?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l4-subcall-row",disabled:!s,"aria-expanded":s?t:void 0,onClick:()=>s&&i(u=>!u),children:[(0,v.jsxs)("span",{className:"dui-l4-subcall-icon","data-expandable":s?"true":void 0,"aria-hidden":"true",children:[(0,v.jsx)("span",{className:"dui-l4-subcall-icon-default",children:(0,v.jsx)(vu,{activity:n,size:13})}),s&&(0,v.jsx)("span",{className:"dui-l4-subcall-icon-chevron",children:t?(0,v.jsx)(tl,{size:12}):(0,v.jsx)(Rr,{size:12})})]}),(0,v.jsx)("span",{className:"dui-l4-subcall-copy",children:c?(0,v.jsx)(il,{active:!0,className:"dui-l3-shimmer",children:l?`${o} \xB7 ${l}`:o}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l4-subcall-primary",children:o}),l&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,v.jsx)("span",{className:"dui-l4-subcall-detail",title:l,children:l})]})]})}),(e.status==="error"||e.durationMs!==void 0)&&(0,v.jsxs)("span",{className:"dui-l3-meta dui-num",children:[e.status==="error"&&(0,v.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":r?"Error":"\u5931\u8D25"}),e.durationMs!==void 0&&(0,v.jsx)("span",{className:"dui-l3-dur",children:Vn(e.durationMs)})]})]}),s&&(0,v.jsx)("div",{className:"dui-collapse","data-open":t?"true":void 0,children:(0,v.jsx)("div",{className:"dui-collapse-body",children:(0,v.jsxs)("div",{className:"dui-l4-subcall-body",children:[e.input&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:r?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:Ub(e.input)})})]}),e.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:r?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.output})})]})]})})})]})}function sC({step:e,locale:a,renderMath:t,renderVisualBlock:i,onCitationClick:r}){let n=e.kind==="tool"&&e.trace.status==="error",[o,l]=(0,se.useState)(n),s=a==="en",c,u="",d="",f=!1,p,b,y=!1,C=e.kind==="tool"&&Rt(e.trace.name)==="code",h=C?rl(e.trace):null,g=e.kind==="tool"&&e.trace.subCalls?e.trace.subCalls:[],m=g.some(w=>w.status==="running");if(e.kind==="context")c=(0,v.jsx)(Ib,{size:14}),u=s?"Context injection":"\u4E0A\u4E0B\u6587\u6CE8\u5165",d=e.item.label,y=!!(e.item.content||e.item.tags&&e.item.tags.length>0);else if(e.kind==="reasoning"){let w=!!e.streaming;c=(0,v.jsx)(Ab,{size:14,className:w?"dui-thinking-pulse":void 0}),u=w?s?"Thinking":"\u601D\u8003\u4E2D":s?"Thinking":"\u601D\u8003",f=w,b=e.durationMs,y=e.text.trim().length>0}else if(e.kind==="thought"){c=(0,v.jsx)(Tb,{size:14}),u=s?"Intermediate analysis":"\u4E2D\u95F4\u5206\u6790";let w=e.text.replace(/\s+/g," ").trim();d=w.length>56?`${w.slice(0,55)}\u2026`:w,y=e.text.trim().length>0}else if(C&&h)c=(0,v.jsx)(vu,{activity:"code",size:14}),u=ap(e.trace.name,a),d=h.description||tr(e.trace.name,e.trace.summary??e.trace.input)||"",f=e.trace.status==="running"||m,p=e.trace.status||"done",b=e.trace.durationMs,y=!!(h.code||e.trace.input||e.trace.output||g.length>0);else{let w=Rt(e.trace.name);c=(0,v.jsx)(vu,{activity:w,size:14}),u=ap(e.trace.name,a),d=tr(e.trace.name,e.trace.summary??e.trace.input)??"",f=e.trace.status==="running",p=e.trace.status||"done",b=e.trace.durationMs,y=!!(e.trace.input||e.trace.output)}let x=g.length===1?g[0].name:g.length>1?s?`${g.length} calls`:`${g.length} \u6B21\u8C03\u7528`:"";return(0,v.jsxs)("div",{className:"dui-l3-step","data-kind":e.kind,"data-ptc":C?"true":void 0,"data-status":p,"data-open":o?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l3-row",disabled:!y,"aria-expanded":y?o:void 0,onClick:()=>y&&l(w=>!w),children:[(0,v.jsxs)("span",{className:"dui-l3-icon-slot","data-expandable":y?"true":void 0,"aria-hidden":"true",children:[(0,v.jsx)("span",{className:"dui-l3-icon-default",children:c}),y&&(0,v.jsx)("span",{className:"dui-l3-icon-chevron",children:o?(0,v.jsx)(tl,{size:13}):(0,v.jsx)(Rr,{size:13})})]}),(0,v.jsx)("span",{className:"dui-l3-copy",children:f?(0,v.jsx)(il,{active:!0,className:"dui-l3-shimmer",children:d?`${u} \xB7 ${d}`:u}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-primary",children:u}),d&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,v.jsx)("span",{className:"dui-l3-detail",title:d,children:d})]})]})}),(x||p==="error"||b!==void 0)&&(0,v.jsxs)("span",{className:"dui-l3-meta dui-num",children:[x&&(0,v.jsx)("span",{className:"dui-pill dui-l3-subcalls-pill","data-running":m?"true":void 0,children:m?(0,v.jsx)(il,{active:!0,children:x}):x}),p==="error"&&(0,v.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":s?"Error":"\u5931\u8D25"}),b!==void 0&&(0,v.jsx)("span",{className:"dui-l3-dur",children:Vn(b)})]})]}),y&&(0,v.jsx)("div",{className:"dui-collapse","data-open":o?"true":void 0,children:(0,v.jsx)("div",{className:"dui-collapse-body",children:(0,v.jsxs)("div",{className:"dui-l4-well","data-kind":e.kind,"data-ptc":C?"true":void 0,children:[e.kind==="context"&&(0,v.jsxs)(v.Fragment,{children:[e.item.tags&&e.item.tags.length>0&&(0,v.jsx)("div",{className:"dui-l4-tags",children:e.item.tags.map(w=>(0,v.jsxs)("span",{className:"dui-l4-tag",children:[(0,v.jsx)("span",{className:"dui-l4-tag-name",children:w}),(0,v.jsx)("span",{className:"dui-l4-tag-status",children:s?"loaded":"\u5DF2\u8F7D\u5165"})]},w))}),e.item.content&&(0,v.jsx)("pre",{className:"dui-l4-pre",children:e.item.content})]}),e.kind==="reasoning"&&(0,v.jsx)("div",{className:"dui-l4-reasoning-prose",children:(0,v.jsx)(Br,{text:e.text,locale:a,streaming:!!e.streaming,renderMath:t,renderVisualBlock:i,onCitationClick:r})}),e.kind==="thought"&&(0,v.jsx)(Br,{text:e.text,locale:a,renderMath:t,renderVisualBlock:i,onCitationClick:r}),e.kind==="tool"&&C&&h&&(0,v.jsxs)("div",{className:"dui-l4-ptc",children:[typeof e.trace.durationMs=="number"&&(0,v.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,v.jsx)("span",{className:"dui-pill",children:s?`Duration ${Vn(e.trace.durationMs)}`:`\u8017\u65F6 ${Vn(e.trace.durationMs)}`})}),h.code?(0,v.jsx)(oC,{code:h.code,locale:a}):e.trace.input?(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.input})})]}):null,g.length>0&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?`Sub-calls (${g.length})`:`\u5DE5\u5177\u8C03\u7528 (${g.length})`}),(0,v.jsx)("div",{className:"dui-l4-subcalls",children:g.map(w=>(0,v.jsx)(lC,{subCall:w,locale:a},w.id))})]}),e.trace.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.output})})]})]}),e.kind==="tool"&&!C&&(0,v.jsxs)("div",{className:"dui-l4-tool",children:[typeof e.trace.durationMs=="number"&&(0,v.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,v.jsx)("span",{className:"dui-pill",children:s?`Duration ${Vn(e.trace.durationMs)}`:`\u8017\u65F6 ${Vn(e.trace.durationMs)}`})}),e.trace.input&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:Ub(e.trace.input)})})]}),e.trace.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.output})})]})]})]})})})]})}function sp({steps:e,live:a,desiredLiveTitle:t,liveActivityKind:i="thinking",subagentCount:r=0,elapsedSec:n=0,recentAction:o,defaultOpen:l,locale:s,renderMath:c,renderVisualBlock:u,onCitationClick:d}){let[f,p]=(0,se.useState)(l);(0,se.useEffect)(()=>{l&&p(!0)},[l]);let b=(0,se.useMemo)(()=>e.filter(x=>x.kind==="tool").map(x=>x.trace),[e]),y=(0,se.useMemo)(()=>Rb(b,s),[b,s]),C=(0,se.useMemo)(()=>ar("thinking",void 0,!1,b,s),[b,s]),h=CS(t||C,a,500),g=e.length>0,m=g&&f;return(0,v.jsxs)("div",{className:"dui-l2-group","data-live":a?"true":void 0,"data-open":m?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l2-toggle",disabled:!g,"aria-expanded":g?m:void 0,onClick:()=>g&&p(x=>!x),children:[(0,v.jsx)("span",{className:"dui-l2-icon-slot","data-live-swap":a&&g?"true":void 0,"aria-hidden":"true",children:a?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l2-icon-live",children:(0,v.jsx)(vu,{activity:i,size:14})}),g&&(0,v.jsx)("span",{className:"dui-l2-icon-hover",children:m?(0,v.jsx)(tl,{size:13}):(0,v.jsx)(Rr,{size:13})})]}):(0,v.jsx)("span",{className:"dui-l2-chevron",children:m?(0,v.jsx)(tl,{size:13}):(0,v.jsx)(Rr,{size:13})})}),(0,v.jsx)("span",{className:"dui-l2-title-wrap",children:a?(0,v.jsx)(il,{active:!0,className:"dui-l2-shimmer",children:h}):(0,v.jsx)("span",{className:"dui-l2-label",children:y})}),a&&r>0&&(0,v.jsx)("span",{className:"dui-pill dui-num","data-tone":"accent",children:s==="en"?`${r} subagents`:`${r} \u4E2A\u5B50\u4EE3\u7406`}),a&&n>0&&(0,v.jsx)("span",{className:"dui-l2-timer dui-num",children:Ob(n)})]}),a&&o&&e.length===0&&(0,v.jsx)("div",{className:"dui-l2-recent",title:o,children:s==="en"?`Recent: ${o}`:`\u6700\u8FD1\u6B65\u9AA4\uFF1A${o}`}),m&&(0,v.jsx)("div",{className:"dui-l3-list",children:e.map(x=>(0,v.jsx)(sC,{step:x,locale:s,renderMath:c,renderVisualBlock:u,onCitationClick:d},x.id))})]})}function Yf({liveActivity:e,elapsedSec:a,locale:t}){let i=Hb(e,[],t),r=Math.max(0,Number(e?.activeSubagents)||0),n=e?.recentActions&&e.recentActions.length>0?e.recentActions[e.recentActions.length-1]:void 0;return(0,v.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,v.jsx)(sp,{steps:[],live:!0,desiredLiveTitle:i.label,liveActivityKind:i.activityKind,subagentCount:i.showSubagentPill?r:0,elapsedSec:a,recentAction:n,defaultOpen:!1,locale:t})})}function uC({turn:e,locale:a,foldCompletedTurns:t,collapsedReplyMode:i,timelineAutoCollapse:r,liveActivity:n,elapsedSec:o,renderMath:l,renderVisualBlock:s,onCitationClick:c}){let[u,d]=(0,se.useState)(()=>e.streaming||!t);(0,se.useEffect)(()=>{e.streaming?d(!0):d(!t)},[t,e.streaming]);let f=e.workSteps.length>0,p=(0,se.useMemo)(()=>{if(!e.streaming)return null;let h=[],g=null;for(let x of e.workSteps)x.kind==="tool"&&(rC(x.trace)?g=x.trace:h.push(x.trace));if(g){let x=nC(g,h,a);return{label:x.label,activityKind:x.activityKind,showSubagentPill:!1}}let m=[];for(let x of h){if(x.subCalls&&x.subCalls.length>0)for(let w of x.subCalls)m.push(w.name);m.push(x.name)}return Hb(n,m,a)},[e.streaming,e.workSteps,n,a]),b=(0,se.useMemo)(()=>wS({durationMs:e.durationMs,error:e.error,locale:a}),[e.durationMs,e.error,a]),y=Math.max(0,Number(n?.activeSubagents)||0),C=!u&&!e.streaming&&i==="all"?e.workSteps.filter(h=>h.kind==="thought"):[];return(0,v.jsxs)("div",{className:"dui-ai-turn","data-streaming":e.streaming?"true":void 0,children:[e.streaming?(0,v.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,v.jsx)(sp,{steps:e.workSteps,live:!0,desiredLiveTitle:p?.label,liveActivityKind:p?.activityKind??"thinking",subagentCount:p?.showSubagentPill?y:0,elapsedSec:o,defaultOpen:!t,locale:a,renderMath:l,renderVisualBlock:s,onCitationClick:c})}):f?(0,v.jsxs)("div",{className:"dui-l1-turn-process","data-open":u?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l1-toggle","aria-expanded":u,onClick:()=>d(h=>!h),children:[(0,v.jsx)("span",{className:"dui-l1-label dui-num",children:b}),(0,v.jsx)("span",{className:"dui-l1-chevron","aria-hidden":"true",children:u?(0,v.jsx)(tl,{size:13}):(0,v.jsx)(Rr,{size:13})})]}),u&&(0,v.jsx)("div",{className:"dui-l1-body",children:(0,v.jsx)(sp,{steps:e.workSteps,live:!1,defaultOpen:!0,locale:a,renderMath:l,renderVisualBlock:s,onCitationClick:c})})]}):null,C.map(h=>(0,v.jsx)("div",{className:"dui-step-thought-inline",children:(0,v.jsx)(Br,{text:h.text,locale:a,renderMath:l,renderVisualBlock:s,onCitationClick:c})},h.id)),e.timeline!==void 0&&e.timeline!==null&&(0,v.jsx)(Lu,{timeline:e.timeline,running:e.streaming,locale:a,collapsible:!0,autoCollapseOnComplete:r,defaultCollapsed:r&&!e.streaming,suppressEmptyWorkingPill:!0}),e.finalText.trim().length>0&&(0,v.jsx)("div",{className:"dui-turn-final",children:(0,v.jsx)(Br,{text:e.finalText,locale:a,streaming:e.streaming,renderMath:l,renderVisualBlock:s,onCitationClick:c})}),e.finalVisuals.length>0&&(0,v.jsx)("div",{className:"dui-turn-visuals",children:e.finalVisuals.map((h,g)=>s?(0,v.jsx)("div",{className:"dui-md-visual",children:s(h,g)},g):(0,v.jsx)(Br,{text:`\`\`\`${h.kind==="dsh-ui"?"dsh-ui":`visual-${h.kind}`}
${h.content}
\`\`\``,locale:a,streaming:e.streaming},g))}),e.error&&(0,v.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:e.error})]})}function qb({mode:e,locale:a="zh",compactMode:t=!1,className:i,stepDisplayMode:r="concise",foldCompletedTurns:n,collapsedReplyMode:o="final-only",timelineAutoCollapse:l=!0,showHeader:s,threadTitle:c,scopeLabel:u,sessions:d,activeSessionId:f,onSelectSession:p,onNewSession:b,onDeleteSession:y,onRenameSession:C,onTogglePinSession:h,historyScopeFilters:g,activeHistoryScopeFilter:m,onHistoryScopeFilterChange:x,headerActions:w,messages:I,emptyTitle:A,emptyDescription:M,emptyState:_,quickPrompts:U,renderMath:K,renderVisualBlock:q,onCitationClick:oe,appName:N,initialPrompt:G,lastAssistantText:Y,fallbackNarrative:le,liveActivity:$,timeline:T,customTimelineNode:H,approvalNode:P,askNode:L,isCompleted:k=!1,launching:O=!1,onLaunchBuiltApp:Q,onOpenAppDetail:E,completionTitle:z,completionDescription:X,isRunning:re=!1,queuedCount:be=0,elapsedSec:W=0,lastError:ce=null,notice:J=null,contextChips:Ze,onRemoveContextChip:j,onAddContextChip:S,enableSelectionQuote:F,showComposer:Z=!0,inputValue:ne,defaultInputValue:Oe="",onInputChange:oa,onSend:Pe,onStop:Ft,supportSteerQueue:Li=!0,sending:Fr=!1,stopping:Te=!1,placeholder:He,showVoice:ka=!0,voiceProps:Ja,showModelSelector:Le=!1,model:ht,modelCatalog:et,loadModelCatalog:ri,onModelChange:Or,modelDisabled:xl=!1,showAddButton:te,addButtonLabel:Fa,onAddClick:Hr,composerLeading:D0,composerTrailing:T0,triggers:E0,triggerPlacement:B0="above"}){let vl=e??(Array.isArray(I)?"chat":"build"),R0=n!==void 0?n:r!=="detailed",ni=F!==void 0?F:!!(Z||S),[Ur,Mu]=(0,se.useState)(!1),[Cp,kp]=(0,se.useState)(null),[Du,Tu]=(0,se.useState)(!1),[Ot,Eu]=(0,se.useState)([]),[fa,mt]=(0,se.useState)(null),bl=(0,se.useRef)(null),qr=(0,se.useRef)(null),Ip=(0,se.useRef)(null),Si=(0,se.useRef)(null),yl=(0,se.useRef)(null),wl=(0,se.useRef)(null),Bu=(0,se.useRef)(null),Ap=(0,se.useRef)(!1),Ru=(0,se.useRef)(!1),Mp=(0,se.useRef)(0),Nu=(0,se.useRef)({scrollTop:0,scrollLeft:0,winY:0,winX:0}),Pu=(0,se.useCallback)((V=!1)=>{let pe=qr.current;pe&&(V&&typeof pe.scrollTo=="function"?pe.scrollTo({top:pe.scrollHeight,behavior:"smooth"}):pe.scrollTop=pe.scrollHeight,Tu(!1))},[]);(0,se.useEffect)(()=>{let V=!!L;V&&!Ap.current&&window.requestAnimationFrame(()=>Pu(!1)),Ap.current=V},[L,Pu]);let Qn=Array.isArray(I)&&I.length>0,Kn=(0,se.useMemo)(()=>Qn?iC(I):[],[Qn,I]),N0=(0,se.useMemo)(()=>{if(Qn&&I){let V=I[I.length-1];return`${I.length}:${V?.id??""}:${V?.text.length??0}:${V?.tools?.length??0}:${re}:${k}`}return`${(Y??"").length}:${re}:${k}`},[Qn,I,Y,re,k]);(0,se.useEffect)(()=>{Du||window.requestAnimationFrame(()=>{let V=qr.current;V&&(V.scrollTop=V.scrollHeight)})},[N0,Du]);let zu=(0,se.useCallback)(()=>{if(typeof window>"u")return;let V=wl.current;if(!V)return;let pe=V.getBoundingClientRect(),he=XS({triggerRect:{left:pe.left,right:pe.right,top:pe.top,bottom:pe.bottom},viewportWidth:window.innerWidth,viewportHeight:window.innerHeight});kp({position:"fixed",top:`${he.top}px`,left:`${he.left}px`,width:`${he.width}px`,maxHeight:`${he.maxHeight}px`})},[]);(0,se.useLayoutEffect)(()=>{if(!Ur){kp(null);return}zu();let V=()=>zu();return window.addEventListener("resize",V),window.addEventListener("scroll",V,!0),()=>{window.removeEventListener("resize",V),window.removeEventListener("scroll",V,!0)}},[Ur,zu]),(0,se.useEffect)(()=>{if(!Ur)return;let V=pe=>{let he=pe.target;wl.current&&he&&wl.current.contains(he)||Bu.current&&he&&Bu.current.contains(he)||Mu(!1)};return document.addEventListener("mousedown",V),()=>{document.removeEventListener("mousedown",V)}},[Ur]);let P0=()=>{let V=qr.current;if(!V)return;let pe=V.scrollHeight-V.scrollTop-V.clientHeight;if(Tu(pe>72),fa){let he=Nu.current;(Math.abs(V.scrollTop-he.scrollTop)>=du||Math.abs(V.scrollLeft-he.scrollLeft)>=du)&&mt(null)}},Fu=(0,se.useCallback)(()=>{if(!ni)return;let V=YS(Ip.current),pe=bl.current;if(!V||!pe){mt(null);return}let he=pe.getBoundingClientRect(),ga=Si.current?.offsetWidth||(a==="en"?190:176),at=Si.current?.offsetHeight||34,Ye=yb({selectionRect:V.rect,containerRect:{left:he.left,top:he.top,right:he.right,bottom:he.bottom,width:he.width,height:he.height},viewportWidth:typeof window<"u"?window.innerWidth:he.width,viewportHeight:typeof window<"u"?window.innerHeight:he.height,popoverWidth:ga,popoverHeight:at});Nu.current={scrollTop:qr.current?.scrollTop??0,scrollLeft:qr.current?.scrollLeft??0,winY:typeof window<"u"?window.scrollY:0,winX:typeof window<"u"?window.scrollX:0},mt({text:V.text,source:V.source,selectionRect:V.rect,left:Ye.left,top:Ye.top,placement:Ye.placement})},[a,ni]);(0,se.useEffect)(()=>{ni||mt(null)},[ni]),(0,se.useEffect)(()=>{if(!ni)return;let V=()=>{Ru.current&&(Ru.current=!1,window.requestAnimationFrame(()=>{Fu()}))};return document.addEventListener("mouseup",V),()=>{document.removeEventListener("mouseup",V)}},[Fu,ni]),(0,se.useEffect)(()=>{if(!fa||!Si.current||!bl.current)return;let V=Si.current.offsetWidth,pe=Si.current.offsetHeight;if(V<=0||pe<=0)return;let he=bl.current.getBoundingClientRect(),ga=yb({selectionRect:fa.selectionRect,containerRect:{left:he.left,top:he.top,right:he.right,bottom:he.bottom,width:he.width,height:he.height},viewportWidth:typeof window<"u"?window.innerWidth:he.width,viewportHeight:typeof window<"u"?window.innerHeight:he.height,popoverWidth:V,popoverHeight:pe});(Math.abs(ga.left-fa.left)>1||Math.abs(ga.top-fa.top)>1||ga.placement!==fa.placement)&&mt(at=>at?{...at,left:ga.left,top:ga.top,placement:ga.placement}:null)},[fa]),(0,se.useEffect)(()=>{if(!fa)return;let V=Ye=>{Si.current&&Si.current.contains(Ye.target)||mt(null)},pe=Ye=>{Ye.key==="Escape"&&mt(null)},he=()=>{let Ye=typeof window<"u"?window.getSelection?.():null;(!Ye||Ye.isCollapsed||Ye.toString().trim().length<xu)&&mt(null)},ga=()=>{let Ye=Nu.current;(Math.abs(window.scrollY-Ye.winY)>=du||Math.abs(window.scrollX-Ye.winX)>=du)&&mt(null)},at=()=>{mt(null)};return document.addEventListener("mousedown",V),document.addEventListener("keydown",pe),document.addEventListener("selectionchange",he),window.addEventListener("scroll",ga,{passive:!0}),window.addEventListener("resize",at),()=>{document.removeEventListener("mousedown",V),document.removeEventListener("keydown",pe),document.removeEventListener("selectionchange",he),window.removeEventListener("scroll",ga),window.removeEventListener("resize",at)}},[fa]);let Dp=(0,se.useCallback)(()=>{let V=()=>{let pe=yl.current;if(!pe||pe.disabled)return;pe.focus();let he=pe.value.length;try{pe.setSelectionRange(he,he)}catch{}};V(),typeof window<"u"&&typeof window.requestAnimationFrame=="function"&&window.requestAnimationFrame(()=>{yl.current&&typeof document<"u"&&document.activeElement!==yl.current&&V()})},[]),z0=(0,se.useCallback)(()=>{if(!fa)return;let V=fa.text;mt(null),$S(V)},[fa]),F0=(0,se.useCallback)(()=>{if(!fa)return;let V=Date.now();Mp.current+=1;let pe=KS(fa.text,{source:fa.source,locale:a,now:V});if(mt(null),typeof window<"u")try{window.getSelection?.()?.removeAllRanges()}catch{}pe&&(S?S(pe):Eu(he=>{if(he.some(at=>at.preview===pe.preview))return he;let ga=he.some(at=>at.id===pe.id)?`${pe.id}-${Mp.current}`:pe.id;return[...he,ga===pe.id?pe:{...pe,id:ga}]}),Dp())},[Dp,a,S,fa]),O0=(0,se.useMemo)(()=>Ot.length===0?Ze:!Ze||Ze.length===0?Ot:[...Ze,...Ot],[Ze,Ot]),H0=(0,se.useCallback)(V=>{if(Ot.some(pe=>pe.id===V)){Eu(pe=>pe.filter(he=>he.id!==V));return}j?.(V)},[Ot,j]),U0=s!==void 0?s:!!(c||u||d&&d.length>0||b||p||w),q0=(0,se.useMemo)(()=>d?.find(V=>V.id===f||V.active),[d,f]),Zn=(0,se.useMemo)(()=>d?d.filter(V=>!!V.running).length:0,[d]),_r=(0,se.useMemo)(()=>d?d.filter(V=>!!V.unread).length:0,[d]),_0=vl==="build"?N||(a==="en"?"Build session":"\u6784\u5EFA\u4F1A\u8BDD"):a==="en"?"New conversation":"\u65B0\u5BF9\u8BDD",Tp=hu(c||q0?.title||"",_0),Ou=re&&!L&&!P,Ep=Tr(Y??"",{unwrapUserWrapper:!1}),Bp=G?Tr(G,{unwrapUserWrapper:!0}):"",V0=(0,se.useCallback)((V,pe)=>{if(Pe){if(Tu(!1),!S&&Ot.length>0){let he=ZS(V,Ot,a);return Eu([]),Pe(he,pe)}return Pe(V,pe)}},[Ot,a,S,Pe]),Hu=Kn.length>0?Kn[Kn.length-1]:null,G0=Hu!==null&&Hu.kind==="assistant-turn"&&Hu.streaming,Rp=()=>!k||!Q?null:(0,v.jsx)("div",{className:"dui-tray",children:(0,v.jsxs)("div",{className:"dui-tray-inner dui-completion-inner",children:[(0,v.jsxs)("div",{className:"dui-completion-left",children:[(0,v.jsx)("span",{className:"dui-completion-icon","aria-hidden":"true",children:(0,v.jsx)(Nr,{size:15})}),(0,v.jsxs)("div",{className:"dui-completion-copy",children:[(0,v.jsx)("h2",{className:"dui-completion-title",children:z||N||(a==="en"?"Ready to launch":"\u6784\u5EFA\u5B8C\u6210")}),(0,v.jsx)("p",{className:"dui-completion-desc",children:X||(a==="en"?"Your app is built and ready to open.":"\u5E94\u7528\u5DF2\u5B8C\u6210\u6784\u5EFA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002")})]})]}),(0,v.jsxs)("div",{className:"dui-completion-actions",children:[(0,v.jsxs)("button",{type:"button",className:"dui-btn dui-btn-primary",disabled:O,onClick:Q,children:[(0,v.jsx)(AL,{size:11}),(0,v.jsx)("span",{children:O?a==="en"?"Opening\u2026":"\u6B63\u5728\u6253\u5F00\u2026":a==="en"?"Open app":"\u7ACB\u5373\u6253\u5F00"})]}),E&&(0,v.jsx)("button",{type:"button",className:"dui-btn dui-btn-subtle",onClick:E,children:a==="en"?"Details":"\u67E5\u770B\u8BE6\u60C5"})]})]})}),Uu=()=>H||(T!=null?(0,v.jsx)(Lu,{timeline:T,running:re,locale:a,collapsible:l,autoCollapseOnComplete:l,defaultCollapsed:l&&!re,suppressEmptyWorkingPill:!0}):null);return(0,v.jsxs)("div",{className:["dui-root","dui-agent-view",t?"dui-agent-view-compact":"",i||""].filter(Boolean).join(" "),"data-mode":vl,children:[U0&&(0,v.jsxs)("header",{className:"dui-agent-header",children:[(0,v.jsxs)("div",{className:"dui-agent-header-left",children:[(0,v.jsx)("span",{className:"dui-agent-thread-title",title:Tp,children:Tp}),u&&(0,v.jsx)("span",{className:"dui-pill dui-scope-pill",title:u,children:u})]}),(0,v.jsxs)("div",{className:"dui-agent-header-right",children:[w,(d!==void 0||p)&&(0,v.jsxs)("div",{ref:wl,className:"dui-history-anchor",children:[(0,v.jsxs)("button",{type:"button",className:"dui-btn dui-btn-sm dui-btn-ghost dui-history-trigger","data-has-running":Zn>0?"true":void 0,"data-has-unread":_r>0?"true":void 0,"aria-haspopup":"dialog","aria-expanded":Ur,onClick:()=>Mu(V=>!V),children:[(0,v.jsx)(kL,{size:13}),(0,v.jsx)("span",{children:a==="en"?"History":"\u5386\u53F2\u5BF9\u8BDD"}),Zn>0&&(0,v.jsxs)("span",{className:"dui-history-live-badge dui-num",children:[(0,v.jsx)(Bt,{size:10}),(0,v.jsx)("span",{children:a==="en"?`${Zn} running`:`${Zn} \u8FD0\u884C\u4E2D`})]}),_r>0&&(0,v.jsxs)("span",{className:"dui-history-unread-badge dui-num","aria-label":a==="en"?`${_r} unread`:`${_r} \u6761\u672A\u8BFB`,children:[(0,v.jsx)("span",{className:"dui-history-unread-dot","aria-hidden":"true"}),(0,v.jsx)("span",{children:_r})]}),Zn===0&&_r===0&&d&&d.length>0&&(0,v.jsx)("span",{className:"dui-history-count dui-num",children:d.length}),(0,v.jsx)(Rr,{size:11})]}),Ur&&(()=>{let V=(0,v.jsx)("div",{ref:Bu,className:Cp?"dui-root dui-history-drawer dui-history-drawer-portaled":"dui-history-drawer",style:Cp??void 0,children:(0,v.jsx)(_S,{sessions:d??[],activeSessionId:f,locale:a,scopeFilters:g,activeScopeFilter:m,onScopeFilterChange:x,onSelectSession:p,onNewSession:b,onDeleteSession:y,onRenameSession:C,onTogglePinSession:h,onClose:()=>Mu(!1)})});return typeof document<"u"&&document.body?(0,Sb.createPortal)(V,document.body):V})()]}),b&&(0,v.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-sm","aria-label":a==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",title:a==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",onClick:b,children:(0,v.jsx)(gu,{size:14})})]})]}),(0,v.jsxs)("div",{ref:bl,className:"dui-stream-stage",children:[(0,v.jsx)("div",{ref:qr,className:"dui-stream-scroll",onScroll:P0,children:(0,v.jsxs)("div",{ref:Ip,className:"dui-stream",onMouseDown:ni?()=>{Ru.current=!0}:void 0,onKeyUp:ni?V=>{(V.shiftKey||V.key==="a"||V.key==="A")&&window.requestAnimationFrame(()=>Fu())}:void 0,children:[ce&&(0,v.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:ce}),J&&(0,v.jsx)("p",{className:"dui-notice","data-kind":J.kind,role:J.kind==="error"?"alert":"status",children:J.text}),Qn?(0,v.jsxs)("div",{className:"dui-chat-messages",children:[Kn.map((V,pe)=>{if(V.kind==="user"){let ga=V.message.attachments,at=!!(ga&&ga.length>0);return(0,v.jsx)("div",{className:"dui-user-row",children:(0,v.jsxs)("div",{className:"dui-user-bubble",children:[at&&ga&&(0,v.jsx)("div",{className:"dui-user-attachments",role:"list","aria-label":a==="en"?"Message attachments":"\u6D88\u606F\u9644\u4EF6",children:ga.map(Ye=>(0,v.jsxs)("span",{className:"dui-user-attachment-chip","data-kind":Ye.kind||"text",role:"listitem",title:Ye.preview||Ye.label,children:[Ye.imageUrl?(0,v.jsx)("img",{className:"dui-context-chip-thumb",src:Ye.imageUrl,alt:""}):Ye.kind==="image"||Ye.kind==="region"?(0,v.jsx)(kb,{size:11,className:"dui-context-chip-icon"}):(0,v.jsx)(yu,{size:11,className:"dui-context-chip-icon"}),(0,v.jsx)("span",{className:"dui-context-chip-label",children:Ye.label}),Ye.meta&&(0,v.jsx)("span",{className:"dui-context-chip-meta dui-num",children:Ye.meta})]},Ye.id))}),V.text&&(0,v.jsx)("div",{className:"dui-user-bubble-text",children:V.text})]})},V.id)}if(V.kind==="system")return(0,v.jsx)("div",{className:"dui-system-note",role:"note",children:V.text},V.id);let he=pe===Kn.length-1;return(0,v.jsx)(uC,{turn:V,locale:a,foldCompletedTurns:R0,collapsedReplyMode:o,timelineAutoCollapse:l,liveActivity:he?$:void 0,elapsedSec:he?W:void 0,renderMath:K,renderVisualBlock:q,onCitationClick:oe},V.id)}),Ou&&!G0&&(0,v.jsx)(Yf,{liveActivity:$,elapsedSec:W,locale:a}),P,L||(0,v.jsxs)(v.Fragment,{children:[Uu(),Rp()]})]}):vl==="build"?(0,v.jsxs)(v.Fragment,{children:[Bp&&(0,v.jsx)("div",{className:"dui-user-row",children:(0,v.jsx)("div",{className:"dui-user-bubble",children:(0,v.jsx)("div",{className:"dui-user-bubble-text",children:Bp})})}),(0,v.jsxs)("div",{className:"dui-ai-block",children:[Ou&&(0,v.jsx)(Yf,{liveActivity:$,elapsedSec:W,locale:a}),P,L||(0,v.jsxs)(v.Fragment,{children:[Uu(),Ep?(0,v.jsx)("div",{className:"dui-latest-text",role:"region","aria-label":a==="en"?"Latest reply":"\u6700\u65B0\u56DE\u590D",children:(0,v.jsx)(Br,{text:Ep,locale:a,streaming:re,renderMath:K,renderVisualBlock:q,onCitationClick:oe})}):le?(0,v.jsx)("p",{className:"dui-ai-prose",children:le}):null,Rp()]})]})]}):re?(0,v.jsxs)("div",{className:"dui-chat-messages",children:[Ou&&(0,v.jsx)(Yf,{liveActivity:$,elapsedSec:W,locale:a}),Uu(),P,L]}):_||(0,v.jsxs)("div",{className:"dui-chat-empty",children:[(0,v.jsx)("span",{className:"dui-chat-empty-badge","aria-hidden":"true",children:(0,v.jsx)(dp,{size:16})}),(0,v.jsx)("p",{className:"dui-chat-empty-title",children:A||(a==="en"?"Ask anything":"\u5F00\u59CB\u5BF9\u8BDD")}),M&&(0,v.jsx)("p",{className:"dui-chat-empty-desc",children:M}),U&&U.length>0&&Pe&&(0,v.jsx)("div",{className:"dui-quick-prompts",children:U.map(V=>(0,v.jsx)("button",{type:"button",className:"dui-quick-prompt-btn",onClick:()=>void Pe(V.prompt),children:V.label},V.id))})]})]})}),ni&&fa&&(0,v.jsxs)("div",{ref:Si,className:"dui-selection-popover",role:"toolbar","aria-label":a==="en"?"Selection actions":"\u5212\u8BCD\u64CD\u4F5C","data-placement":fa.placement,style:{left:`${fa.left}px`,top:`${fa.top}px`},onMouseDown:V=>V.preventDefault(),children:[(0,v.jsxs)("button",{type:"button",className:"dui-selection-popover-btn dui-selection-popover-btn-primary","data-action":"quote","aria-label":a==="en"?"Add to chat":"\u6DFB\u52A0\u5230\u5BF9\u8BDD",onClick:F0,children:[(0,v.jsx)(gu,{size:12}),(0,v.jsx)("span",{children:a==="en"?"Add to chat":"\u6DFB\u52A0\u5230\u5BF9\u8BDD"})]}),(0,v.jsx)("span",{className:"dui-selection-popover-sep","aria-hidden":"true"}),(0,v.jsxs)("button",{type:"button",className:"dui-selection-popover-btn","data-action":"copy","aria-label":a==="en"?"Copy":"\u590D\u5236",onClick:z0,children:[(0,v.jsx)(bu,{size:12}),(0,v.jsx)("span",{children:a==="en"?"Copy":"\u590D\u5236"})]})]}),Du&&(0,v.jsxs)("button",{type:"button",className:"dui-scroll-bottom-btn","aria-label":a==="en"?"Scroll to bottom":"\u56DE\u5230\u5E95\u90E8",onClick:()=>Pu(!0),children:[(0,v.jsx)(SL,{size:12}),(0,v.jsx)("span",{children:a==="en"?"Latest":"\u56DE\u5230\u5E95\u90E8"})]})]}),Z&&(0,v.jsx)("div",{className:"dui-composer-dock",children:(0,v.jsx)("div",{className:"dui-composer-anchor",children:(0,v.jsx)(dS,{inputRef:yl,value:ne,defaultValue:Oe,onChange:oa,placeholder:He||(vl==="build"?a==="en"?"Add follow-up instructions\u2026":"\u8865\u5145\u8981\u6C42\u6216\u8C03\u6574\u65B9\u5411\u2026":a==="en"?"Ask a question\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),isRunning:re,queuedCount:be,supportSteerQueue:Li,submitting:Fr,stopping:Te,onSend:V0,onStop:Ft,contextChips:O0,onRemoveContextChip:j||Ot.length>0?H0:void 0,onAddContextChip:S,triggers:E0,triggerPlacement:B0,showAddButton:te,addButtonLabel:Fa,onAddClick:Hr,leftSlot:D0,trailingExtra:T0,showVoice:ka,voiceProps:Ja,showModelSelector:Le,model:ht,modelCatalog:et,loadModelCatalog:ri,onModelChange:Or,modelDisabled:xl,locale:a})})})]})}var y0=ue(ia(),1);var Wb={panel:"APP \u4E2D\u5FC3",title:"APP \u4E2D\u5FC3",modeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",modeOrdinary:"\u666E\u901A\u7528\u6237",modeProfessional:"\u4E13\u4E1A\u7528\u6237",modeOrdinaryHint:"\u4E0D\u60F3\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeProfessionalHint:"\u6211\u9700\u8981\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeSwitchedOrdinary:"\u5DF2\u5207\u6362\u4E3A\u666E\u901A\u7528\u6237\u6A21\u5F0F\u3002",modeSwitchedProfessional:"\u5DF2\u5207\u6362\u4E3A\u4E13\u4E1A\u7528\u6237\u6A21\u5F0F\u3002",modeSaveError:"\u65E0\u6CD5\u4FDD\u5B58\u6A21\u5F0F\u3002\u672C\u6B21\u9009\u62E9\u53EA\u5728\u5F53\u524D\u7A97\u53E3\u6709\u6548\u3002",onboardingTitle:"\u6B22\u8FCE\u4F7F\u7528 APP \u4E2D\u5FC3",onboardingSubtitle:"\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\uFF0C\u4E4B\u540E\u968F\u65F6\u53EF\u5728\u8BBE\u7F6E\u4E2D\u5FC3\u8C03\u6574\u3002",onboardingUpdateBadge:"\u65B0\u7248\u5F15\u5BFC",onboardingStep1Label:"\u534F\u4F5C\u6A21\u5F0F",onboardingStep2Label:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",onboardingStepProgress:"\u7B2C {step} / {total} \u6B65",onboardingStep1Title:"\u9009\u62E9\u521B\u5EFA\u534F\u4F5C\u65B9\u5F0F",onboardingStep1Subtitle:"\u51B3\u5B9A\u65B0\u5EFA\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u5BF9\u9F50\u6280\u672F\u7EC6\u8282\u3002",onboardingStep2Title:"\u914D\u7F6E\u589E\u5F3A\u63D2\u4EF6\u7684\u4F5C\u7528\u8303\u56F4",onboardingStep2Subtitle:"APP \u4E2D\u5FC3\u5185\u7F6E\u4E86 Better PTC \u4E0E Better Ask \u4E24\u9879\u53EF\u914D\u7F6E\u8303\u56F4\u7684\u589E\u5F3A\u63D2\u4EF6\uFF0C\u5E76\u968F\u5305\u96C6\u6210\u5B98\u65B9 GenUI \u53EF\u89C6\u5316\u6E32\u67D3\u7EC4\u4EF6\u3002\u4FEE\u6539\u540E\u5373\u65F6\u751F\u6548\uFF0C\u65E0\u9700\u91CD\u542F\u3002",onboardingOrdinaryDescription:"\u4E0D\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF0C\u81EA\u52A8\u9009\u597D\u6846\u67B6\u4E0E\u4F9D\u8D56\uFF0C\u7528\u754C\u9762\u8349\u56FE\u786E\u8BA4\u540E\u76F4\u63A5\u6253\u5305\u3002",onboardingProfessionalDescription:"\u5148\u8BF4\u660E\u67B6\u6784\u3001\u6280\u672F\u6808\u9009\u62E9\u3001\u80FD\u529B\u6743\u9650\u4E0E\u53D6\u820D\uFF0C\u786E\u8BA4\u540E\u518D\u52A8\u624B\u6784\u5EFA\u3002",onboardingNext:"\u4E0B\u4E00\u6B65",onboardingPrev:"\u4E0A\u4E00\u6B65",onboardingFinish:"\u5B8C\u6210\u5E76\u5F00\u59CB",onboardingSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",onboardingCancelReturn:"\u8FD4\u56DE\u8BBE\u7F6E",onboardingSaveError:"\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",scopeAppCenterOnly:"\u4EC5 APP \u4E2D\u5FC3\u4F1A\u8BDD",scopeAllSessions:"\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",pluginScopePtcTitle:"Better PTC\uFF08\u7B49\u5F85\u671F\u95F4\u6682\u505C\u8BA1\u65F6\uFF09",pluginScopePtcDesc:"\u5728\u7B49\u5F85\u4F60\u56DE\u7B54\u95EE\u9898\u6216\u5BA1\u67E5\u65B9\u6848\u671F\u95F4\u81EA\u52A8\u6682\u505C PTC 60 \u79D2\u5012\u8BA1\u65F6\uFF0C\u907F\u514D\u957F\u4EFB\u52A1\u88AB\u610F\u5916\u8D85\u65F6\u4E2D\u65AD\u3002",pluginScopePtcStandardLabel:"\u666E\u901A PTC",pluginScopePtcStandardStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcStandardStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 60s \u8017\u5C3D",pluginScopePtcStandardResult:"\u8D85\u65F6\u4E2D\u65AD",pluginScopePtcBetterLabel:"Better PTC",pluginScopePtcBetterStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcBetterStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6",pluginScopePtcBetterResult:"\u6062\u590D\u5E76\u5B8C\u6210",pluginScopeAskTitle:"Better Ask\uFF08\u53EF\u89C6\u5316\u8349\u56FE\u63D0\u95EE\uFF09",pluginScopeAskDesc:"\u652F\u6301\u4EA4\u4E92\u5F0F\u754C\u9762\u8349\u56FE\u9884\u89C8\u3001\u5E76\u6392\u65B9\u6848\u5BF9\u6BD4\u4E0E\u66F4\u6E05\u6670\u7684\u63D0\u95EE\u5361\u7247\uFF0C\u70B9\u51FB\u4E0B\u65B9\u6807\u7B7E\u53EF\u76F4\u63A5\u4F53\u9A8C\u3002",pluginScopeAskPreviewBadge:"\u53EF\u4EA4\u4E92\u793A\u4F8B",pluginScopeAskPreviewTimer:"\u8BA1\u65F6\u5DF2\u6682\u505C",pluginScopeAskPreviewQ:"\u4F60\u66F4\u504F\u597D\u54EA\u79CD\u5DE5\u4F5C\u533A\u5E03\u5C40\uFF1F",pluginScopeAskTabA:"\u65B9\u6848 A \xB7 \u7D27\u51D1\u5206\u680F",pluginScopeAskTabB:"\u65B9\u6848 B \xB7 \u5361\u7247\u7F51\u683C",pluginScopeAskPreviewNoteA:"\u5DE6\u4FA7\u5927\u7EB2\u6811 + \u53F3\u4FA7\u4E13\u6CE8\u7F16\u8F91\u533A",pluginScopeAskPreviewNoteB:"\u53CC\u680F\u6982\u89C8\u5361\u7247 + \u5FEB\u901F\u7B5B\u9009\u9876\u680F",pluginScopeGenuiTitle:"GenUI\uFF08@changfenhuang/dsh-genui\uFF09",pluginScopeGenuiDesc:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E\u5B98\u65B9 GenUI \u6E32\u67D3\u80FD\u529B\uFF0C\u5728\u6240\u6709 DSH \u5BF9\u8BDD\u4E0E\u5185\u7F6E\u5E94\u7528\u4E2D\u652F\u6301\u4EA4\u4E92\u5F0F\u56FE\u8868\u3001Mermaid \u6D41\u7A0B\u56FE\u3001ECharts \u4E0E 3D \u89C6\u56FE\uFF1B\u53EF\u5728 DSH \u539F\u751F\u8BBE\u7F6E\u4E2D\u7BA1\u7406\u3002",pluginScopeGenuiBadge:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E",pluginScopeGenuiTagCharts:"ECharts \u56FE\u8868",pluginScopeGenuiTagMermaid:"Mermaid \u6D41\u7A0B\u56FE",pluginScopeGenuiTag3d:"3D / \u4EA4\u4E92\u89C6\u56FE",pluginScopeSaved:"\u5DF2\u66F4\u65B0\u63D2\u4EF6\u80FD\u529B\u8303\u56F4\uFF0C\u7ACB\u5373\u751F\u6548\u3002",pluginScopeSaveError:"\u66F4\u65B0\u63D2\u4EF6\u8303\u56F4\u5931\u8D25\uFF1A{error}",continue:"\u7EE7\u7EED",searchPlaceholder:"\u641C\u7D22\u5E94\u7528\u2026",searchEmptyTitle:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5E94\u7528",searchEmptyClear:"\u6E05\u7A7A\u641C\u7D22",installApp:"\u5B89\u88C5",installExternalApp:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",newAppShort:"\u65B0\u5EFA",newApp:"\u65B0\u5EFA\u5E94\u7528",settingsTitle:"\u8BBE\u7F6E\u4E2D\u5FC3",back:"\u8FD4\u56DE",backToList:"APP \u4E2D\u5FC3",refresh:"\u5237\u65B0",loadingApps:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026",myAppsSectionHeading:"\u6211\u7684\u5E94\u7528",displayModeLabel:"\u5C55\u793A\u5F62\u6001",displayMode_sidebar:"\u4EC5\u4FA7\u8FB9\u680F",displayMode_app:"\u4EC5\u72EC\u7ACB APP",displayMode_both:"\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",displayMode_floating:"\u60AC\u6D6E\u7A97 / \u5FEB\u6377\u952E",displayModeShort_sidebar:"\u4FA7\u8FB9\u680F",displayModeShort_app:"\u72EC\u7ACB APP",displayModeShort_both:"\u4FA7\u8FB9\u680F \xB7 APP",displayModeShort_floating:"\u60AC\u6D6E\u7A97",displayModeDesc_sidebar:"\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u4E2D\u5373\u5F00\u5373\u7528\uFF0C\u4E0D\u989D\u5916\u5360\u7528\u5E94\u7528\u7A0B\u5E8F\u76EE\u5F55",displayModeDesc_app:"\u6253\u5305\u5B89\u88C5\u5230 ~/Applications\uFF0C\u652F\u6301 Dock\u3001\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",displayModeDesc_both:"\u540C\u65F6\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u5E76\u5B89\u88C5\u72EC\u7ACB macOS \u5E94\u7528\u5305",displayModeDesc_floating:"\u5E38\u9A7B\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u8F7B\u91CF\u5316\u60AC\u6D6E\u7A97\uFF0C\u65E0\u9700\u4E3B\u754C\u9762\u6216\u72EC\u7ACB\u5E94\u7528\u5305",displayModeNoMainViewHint:"\u6B64\u5E94\u7528\u4E3A\u83DC\u5355\u680F/\u60AC\u6D6E\u7A97\u4E13\u7528\u5F62\u6001\uFF0C\u4EC5\u652F\u6301\u4F5C\u4E3A\u72EC\u7ACB APP \u8FD0\u884C\u3002",displayModeFloatingHint:"\u6B64\u5E94\u7528\u4E3A\u5168\u5C40\u60AC\u6D6E\u7A97 / \u5FEB\u6377\u952E\u5F62\u6001\uFF0C\u6309\u5FEB\u6377\u952E\u6216\u70B9\u51FB\u300C\u547C\u51FA\u300D\u5373\u53EF\u968F\u53EB\u968F\u5230\u3002",summonApp:"\u547C\u51FA",summonFloatingApp:"\u547C\u51FA\u60AC\u6D6E\u7A97",summonSuccess:"\u5DF2\u547C\u51FA\u300C{name}\u300D\u60AC\u6D6E\u7A97\u3002",summonError:"\u547C\u51FA\u60AC\u6D6E\u7A97\u5931\u8D25\uFF1A{error}",openInSidebar:"\u4FA7\u8FB9\u680F\u6253\u5F00",openStandaloneApp:"\u72EC\u7ACB APP \u6253\u5F00",openStandaloneShort:"\u72EC\u7ACB\u6253\u5F00",switchToBothAndOpen:"\u4EE5\u72EC\u7ACB APP \u6253\u5F00",switchingToApp:"\u6B63\u5728\u6253\u5305\u72EC\u7ACB APP\u2026",embeddedReload:"\u5237\u65B0\u9875\u9762",embeddedQuickEdit:"\u5FEB\u6377\u4FEE\u6539",embeddedQuickEditDrawerTitle:"\u5FEB\u6377\u4FEE\u6539\u8FDB\u5C55",embeddedQuickEditResizeHandle:"\u62D6\u62FD\u8C03\u6574\u5FEB\u6377\u4FEE\u6539\u62BD\u5C49\u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09",embeddedQuickEditPopout:"\u5728\u6784\u5EFA\u89C6\u56FE\u6253\u5F00",embeddedQuickEditDoneReloaded:"\u4FEE\u6539\u5DF2\u5B8C\u6210\uFF0C\u9875\u9762\u5DF2\u81EA\u52A8\u5237\u65B0\u3002",embeddedFloatingOpen:"\u547C\u51FA\u60AC\u6D6E\u7A97",embeddedFloatingOpened:"\u5DF2\u547C\u51FA\u60AC\u6D6E\u7A97\u3002",embeddedFloatingError:"\u65E0\u6CD5\u547C\u51FA\u60AC\u6D6E\u7A97\uFF1A{error}",embeddedSettings:"\u5E94\u7528\u8BBE\u7F6E",embeddedUnavailableTitle:"\u5E94\u7528\u89C6\u56FE\u6682\u4E0D\u53EF\u7528",embeddedUnavailableDesc:"\u672C\u5730\u5E95\u5EA7\u6865\u63A5\u5C1A\u672A\u5C31\u7EEA\u6216\u8BE5\u5E94\u7528\u7F3A\u5C11\u4E3B\u9875\u9762\u5165\u53E3\u3002",embeddedOpenTroubleshoot:"\u524D\u5F80\u81EA\u52A8\u6392\u969C",builtinSectionHeading:"\u5185\u7F6E\u63A8\u8350\u5E94\u7528",builtinSectionSubtitle:"\u5F00\u7BB1\u5373\u7528\uFF0C\u4E00\u952E\u56FA\u5B9A\u5230 DSH \u5DE6\u4FA7\u680F\u6216\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",builtinInstalledBadge:"\u5DF2\u5B89\u88C5",builtinUpdateBadge:"\u6709\u65B0\u7248\u672C",builtinInstallNow:"\u4E00\u952E\u5B89\u88C5",builtinInstalling:"\u5B89\u88C5\u4E2D\u2026",builtinInstallModalTitle:"\u9009\u62E9\u5B89\u88C5\u65B9\u5F0F",builtinInstallModalSubtitle:"\u9009\u62E9\u300C{name}\u300D\u5728 DSH \u4E2D\u7684\u5C55\u793A\u5F62\u6001\uFF0C\u5B89\u88C5\u540E\u968F\u65F6\u53EF\u5728\u7F16\u8F91\u4E2D\u4FEE\u6539\u3002",builtinInstallModeSidebarTitle:"\u4EC5\u4FA7\u8FB9\u680F\uFF08\u63A8\u8350\uFF09",builtinInstallModeSidebarDesc:"\u878D\u5165 DSH \u5DE6\u4FA7\u680F\uFF0C\u5373\u88C5\u5373\u7528",builtinInstallModeBothTitle:"\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",builtinInstallModeBothDesc:"\u4FA7\u680F\u5373\u5F00\uFF0C\u540C\u65F6\u5B89\u88C5\u5230 ~/Applications",builtinInstallModeAppTitle:"\u4EC5\u72EC\u7ACB APP",builtinInstallModeAppDesc:"\u4EC5\u6253\u5305\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",builtinInstallConfirmAction:"\u786E\u8BA4\u5B89\u88C5",builtinUpdateNow:"\u66F4\u65B0\u81F3 v{version}",builtinUpdating:"\u66F4\u65B0\u4E2D\u2026",builtinInstallSuccess:"\u5DF2\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u300C{name}\u300D\u3002",builtinUpdateSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3\u6700\u65B0\u7248\u672C\u3002",builtinInstallError:"\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u5931\u8D25\uFF1A{error}",builtinPreviewKnowledgeBadge:"\u6587\u6863 \xB7 \u77E5\u8BC6\u5E93",builtinPreviewKnowledgeExport:"DOCX / PPTX",builtinPreviewPaperBadge:"PDF \xB7 arXiv",builtinPreviewPaperAsk:"AI \u7CBE\u8BFB",builtinPreviewLiveIslandBadge:"3 \u9879\u8FD0\u884C\u4E2D",builtinPreviewLiveIslandCmd:"\u5411 DSH \u53D1\u9001\u5FEB\u6377\u6307\u4EE4\u2026",builtinPreviewSnapAction1:"\u5165\u968F\u8BB0",builtinPreviewSnapAction2:"\u98DE\u4E66\u4EFB\u52A1",builtinPreviewSnapPrompt:"\u4E00\u53E5\u8BDD\u5904\u7406\u622A\u56FE\u2026",builtinPreviewFlowSchedule:"\u6BCF\u65E5 09:00",builtinPreviewFlowCua:"CUA \u8FD0\u884C\u4E2D",builtinPreviewFlowSave:"\u5F52\u6863",builtinPreviewRehearsalSlide:"\u7B2C 4 \u9875",installModalTitle:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",installTabGithub:"GitHub",installTabNpm:"npm",installTabArchive:"\u538B\u7F29\u5305",installTabLocal:"\u672C\u5730\u8DEF\u5F84",installGithubPlaceholder:"owner/repo \u6216 https://github.com/owner/repo",installGithubRefLabel:"\u5206\u652F / \u6807\u7B7E\uFF08\u53EF\u9009\uFF09",installGithubRefPlaceholder:"\u5982 main \u6216 v1.0.0",installGithubSubpathLabel:"\u5B50\u76EE\u5F55\uFF08\u53EF\u9009\uFF09",installGithubSubpathPlaceholder:"\u5982 apps/my-tool",installNpmPlaceholder:"\u5305\u540D\u6216\u5305\u540D@\u7248\u672C\uFF0C\u5982 @org/dsh-tool@latest",installArchivePlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u672C\u5730 .zip / .tar.gz / .tgz \u6587\u4EF6\u8DEF\u5F84",installLocalPlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u5305\u542B app.json \u7684\u672C\u5730\u6587\u4EF6\u5939\u8DEF\u5F84",installBrowseFile:"\u9009\u62E9\u6587\u4EF6\u2026",installBrowseFolder:"\u9009\u62E9\u6587\u4EF6\u5939\u2026",installInspectAction:"\u89E3\u6790\u5E76\u9884\u89C8",installInspecting:"\u6B63\u5728\u89E3\u6790\u6765\u6E90\u2026",installInspectError:"\u89E3\u6790\u6765\u6E90\u5931\u8D25\uFF1A{error}",installLocationRequired:"\u8BF7\u5148\u8F93\u5165\u6216\u9009\u62E9\u5B89\u88C5\u6765\u6E90\u8DEF\u5F84\u3002",installCandidatesTitle:"\u68C0\u6D4B\u5230\u591A\u4E2A\u5E94\u7528\uFF0C\u8BF7\u9009\u62E9\u8981\u5B89\u88C5\u7684\u4E00\u9879",installCustomNameLabel:"\u81EA\u5B9A\u4E49\u5E94\u7528\u540D\u79F0\uFF08\u53EF\u9009\uFF09",installCustomNamePlaceholder:"\u7559\u7A7A\u5219\u4F7F\u7528\u9ED8\u8BA4\u540D\u79F0",installOverwriteLabel:"\u5DF2\u5B58\u5728\u540C ID \u5E94\u7528\uFF0C\u8986\u76D6\u66F4\u65B0\u5B89\u88C5",installConfirmAction:"\u786E\u8BA4\u5B89\u88C5",installConfirming:"\u6B63\u5728\u5B89\u88C5\u2026",installConfirmError:"\u5B89\u88C5\u5931\u8D25\uFF1A{error}",installSuccessTitle:"\u5DF2\u5B89\u88C5\u300C{name}\u300D",installSuccessDesc:"\u5E94\u7528\u5DF2\u5C31\u7EEA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002",installOpenNow:"\u7ACB\u5373\u6253\u5F00",installBackToSource:"\u66F4\u6362\u6765\u6E90",installSourceKind_github:"GitHub",installSourceKind_npm:"npm",installSourceKind_archive:"\u538B\u7F29\u5305",installSourceKind_local:"\u672C\u5730\u76EE\u5F55",installSourceKind_builtin:"\u5185\u7F6E\u5E94\u7528",installSourceKind_created:"\u672C\u5730\u521B\u5EFA",editAppAction:"\u7F16\u8F91",editModalTitle:"\u7F16\u8F91\u5E94\u7528\u4FE1\u606F",editNameLabel:"\u5E94\u7528\u540D\u79F0",editNamePlaceholder:"\u8F93\u5165\u5E94\u7528\u663E\u793A\u540D\u79F0",editDescLabel:"\u5E94\u7528\u7B80\u4ECB",editDescPlaceholder:"\u7B80\u77ED\u63CF\u8FF0\u8FD9\u4E2A\u5E94\u7528\u7684\u7528\u9014\u2026",editIconLabel:"\u5E94\u7528\u56FE\u6807",editIconTabTemplate:"\u5185\u7F6E\u56FE\u6807\u6A21\u677F",editIconTabUpload:"\u4E0A\u4F20\u672C\u5730\u56FE\u7247",editIconUploadAction:"\u9009\u62E9 SVG / PNG \u56FE\u7247",editIconUploadHint:"\u652F\u6301 SVG\u3001PNG\u3001WebP\uFF08\u6700\u5927 2 MB\uFF09\uFF0C\u5EFA\u8BAE\u65B9\u5F62\u56FE\u6807",editIconTooLarge:"\u56FE\u6807\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 2 MB\u3002",editIconInvalidType:"\u4EC5\u652F\u6301 SVG\u3001PNG\u3001JPEG \u6216 WebP \u683C\u5F0F\u56FE\u7247\u3002",editIconReset:"\u6062\u590D\u539F\u56FE\u6807",editSaveAction:"\u4FDD\u5B58\u66F4\u6539",editSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",editSaveSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u5E94\u7528\u4FE1\u606F\u3002",editSaveError:"\u4FDD\u5B58\u5E94\u7528\u4FE1\u606F\u5931\u8D25\uFF1A{error}",editNameRequired:"\u5E94\u7528\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A\u3002",checkUpdateAction:"\u68C0\u67E5\u66F4\u65B0",checkingUpdate:"\u68C0\u67E5\u4E2D\u2026",updateNowAction:"\u7ACB\u5373\u66F4\u65B0",updatingApp:"\u6B63\u5728\u66F4\u65B0\u2026",updateAvailableNotice:"\u53D1\u73B0\u65B0\u7248\u672C v{latest}\uFF08\u5F53\u524D v{current}\uFF09",updateUpToDateNotice:"\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08v{current}\uFF09\u3002",updateSuccessNotice:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3 v{version}\u3002",updateErrorNotice:"\u66F4\u65B0\u5931\u8D25\uFF1A{error}",emptyStudioHeading:"\u60F3\u7ED9\u4F60\u7684 Mac \u505A\u4E2A\u4EC0\u4E48\u5C0F\u5E94\u7528\uFF1F",emptyStudioSubtitle:"\u8BF4\u51FA\u4F60\u7684\u60F3\u6CD5\uFF0C\u5148\u770B\u754C\u9762\u8349\u56FE\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",emptyStudioPlaceholder:"\u4F8B\u5982\uFF1A\u6309 \u2325 Space \u5524\u51FA\u4E00\u4E2A\u684C\u9762\u5C0F\u6D6E\u7A97\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5E2E\u6211\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\u5E76\u8BFB\u51FA\u6765\u2026",emptyStudioSubmit:"\u5F00\u59CB\u8BBE\u8BA1",emptyStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",starterSectionHeading:"\u6216\u8005\u76F4\u63A5\u4ECE\u4E00\u4E2A\u5E38\u89C1\u5F62\u6001\u5F00\u59CB",starterUseAction:"\u7528\u6B64\u7075\u611F \u2192",starterVoiceName:"\u968F\u8EAB\u542C\u8BB0",starterVoiceForm:"\u60AC\u6D6E\u7A97 \xB7 \u2325Space",starterVoiceDesc:"\u6309\u4F4F\u5FEB\u6377\u952E\u968F\u65F6\u53E3\u8FF0\u63D0\u95EE\uFF0C\u81EA\u52A8\u8BFB\u51FA\u56DE\u7B54\u5E76\u6574\u7406\u8981\u70B9",starterVoicePrompt:"\u505A\u4E00\u4E2A\u6309 \u2325 Space \u5524\u51FA\u7684\u684C\u9762\u60AC\u6D6E\u7A97\u5E94\u7528\u300C\u968F\u8EAB\u542C\u8BB0\u300D\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5411 DSH \u63D0\u95EE\u6216\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\uFF0C\u5E76\u81EA\u52A8\u7528\u8BED\u97F3\u8BFB\u51FA\u56DE\u7B54\u4E0E\u6574\u7406\u8981\u70B9",starterVoicePreviewHint:"\u5E2E\u6211\u603B\u7ED3\u521A\u624D\u526A\u8D34\u677F\u2026",starterMorningName:"\u6668\u95F4\u64AD\u62A5",starterMorningForm:"\u83DC\u5355\u680F \xB7 \u6BCF\u65E5 09:00",starterMorningDesc:"\u6BCF\u5929 09:00 \u81EA\u52A8\u6C47\u603B\u65E5\u5386\u4E0E\u5F85\u529E\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5373\u53EF\u8FFD\u95EE",starterMorningPrompt:"\u505A\u4E00\u4E2A\u5E38\u9A7B\u83DC\u5355\u680F\u7684\u5E94\u7528\u300C\u6668\u95F4\u64AD\u62A5\u300D\uFF0C\u6BCF\u5929 09:00 \u5B9A\u65F6\u6C47\u603B\u4ECA\u65E5\u91CD\u70B9\u4E0E\u5F85\u529E\uFF0C\u652F\u6301\u4E00\u952E\u8BED\u97F3\u64AD\u62A5\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5F39\u7A97\u53EF\u76F4\u63A5\u7EE7\u7EED\u8FFD\u95EE",starterMorningPreviewTitle:"\u4ECA\u65E5 3 \u9879\u91CD\u70B9",starterMorningPreviewPlay:"\u25B6 \u64AD\u62A5",starterTidyName:"\u684C\u9762\u7406\u8D27\u5458",starterTidyForm:"\u72EC\u7ACB\u7A97\u53E3",starterTidyDesc:"\u4E00\u952E\u8BC6\u522B\u4E0B\u8F7D\u4E0E\u622A\u56FE\u76EE\u5F55\uFF0C\u81EA\u52A8\u91CD\u547D\u540D\u5F52\u6863\u5E76\u53D1\u7CFB\u7EDF\u901A\u77E5",starterTidyPrompt:"\u505A\u4E00\u4E2A\u72EC\u7ACB\u7A97\u53E3\u5E94\u7528\u300C\u684C\u9762\u7406\u8D27\u5458\u300D\uFF0C\u4E00\u952E\u626B\u63CF\u4E0B\u8F7D\u548C\u622A\u56FE\u6587\u4EF6\u5939\uFF0C\u81EA\u52A8\u5206\u7C7B\u91CD\u547D\u540D\u5E76\u5F52\u6863\u6574\u7406\uFF0C\u5B8C\u6210\u540E\u53D1\u9001 macOS \u7CFB\u7EDF\u901A\u77E5",starterTidyPreviewStatus:"\u5DF2\u5F52\u6863 14 \u9879",starterPomoName:"\u9759\u9ED8\u756A\u8304",starterPomoForm:"\u83DC\u5355\u680F\u8BA1\u65F6\u5668",starterPomoDesc:"\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u8BA1\u65F6\u5668\uFF0C\u652F\u6301\u5FEB\u6377\u952E\u5F00\u5173\u4E0E\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPrompt:"\u505A\u4E00\u4E2A\u4E0D\u9700\u8981\u8054\u7F51\u6216 AI \u7684\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u756A\u8304\u949F\u300C\u9759\u9ED8\u756A\u8304\u300D\uFF0C\u652F\u6301\u5168\u5C40\u5FEB\u6377\u952E\u5F00\u59CB/\u6682\u505C\u300125 \u5206\u949F\u4E13\u6CE8\u5012\u8BA1\u65F6\u4E0E\u6BCF\u65E5\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPreviewCaption:"\u4E13\u6CE8\u4E2D \xB7 \u65E0\u9700 AI",activeBuildRunning:"\u6B63\u5728\u6784\u5EFA\u4E2D",activeBuildPhaseThinking:"\u6B63\u5728\u6784\u601D\u65B9\u6848",activeBuildPhaseTool:"\u6B63\u5728\u7F16\u5199\u4E0E\u9A8C\u8BC1",activeBuildPhaseSubagent:"\u540E\u53F0\u5E76\u884C\u6784\u5EFA\u4E2D",activeBuildPhaseQuestion:"\u7B49\u5F85\u4F60\u7684\u786E\u8BA4",activeBuildPhaseApproval:"\u7B49\u5F85\u4F60\u7684\u5BA1\u6279",activeBuildReturn:"\u8FD4\u56DE\u6784\u5EFA\u89C6\u56FE \u2192",formFactor_window:"\u72EC\u7ACB\u7A97\u53E3",formFactor_floating:"\u60AC\u6D6E\u7A97",formFactor_tray:"\u83DC\u5355\u680F",openApp:"\u6253\u5F00",focusApp:"\u5207\u5230\u524D\u53F0",openingApp:"\u6B63\u5728\u6253\u5F00\u2026",quitApp:"\u9000\u51FA",quittingApp:"\u6B63\u5728\u9000\u51FA\u2026",quitSuccess:"\u5DF2\u9000\u51FA\u300C{name}\u300D\u3002",quitError:"\u9000\u51FA\u5E94\u7528\u5931\u8D25\uFF1A{error}",runningBadge:"\u8FD0\u884C\u4E2D",chatModify:"\u5BF9\u8BDD\u4FEE\u6539",continueChatModify:"\u7EE7\u7EED\u5BF9\u8BDD\u4FEE\u6539",packagedBadge:"\u5DF2\u5B89\u88C5",draftBadge:"\u8349\u7A3F",noDescription:"\u6682\u65E0\u5E94\u7528\u8BF4\u660E",launchSuccess:"\u5DF2\u6253\u5F00\u300C{name}\u300D\u3002",launchError:"\u6253\u5F00\u5E94\u7528\u5931\u8D25\uFF1A{error}",repackSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5230 {path}\u3002",repackError:"\u91CD\u65B0\u6253\u5305\u5931\u8D25\uFF1A{error}",deleteSuccess:"\u5DF2\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\u3002",deleteError:"\u5378\u8F7D\u5220\u9664\u5931\u8D25\uFF1A{error}",cap_agent:"\u667A\u80FD\u5BF9\u8BDD",cap_stt:"\u8BED\u97F3\u8F93\u5165",cap_tts:"\u8BED\u97F3\u6717\u8BFB",cap_cua:"\u684C\u9762\u64CD\u63A7",cap_schedule:"\u5B9A\u65F6\u8FD0\u884C",cap_mcp:"MCP",cap_skills:"Skills",cap_workspace:"\u5DE5\u4F5C\u533A",approvalBannerTitle:"\u684C\u9762\u64CD\u63A7\u786E\u8BA4",approvalPendingCount:"{count} \u9879\u5F85\u786E\u8BA4",approvalHighRisk:"\u9AD8\u98CE\u9669",approvalFromApp:"\u6765\u81EA {name}",approvalAllowOnce:"\u5141\u8BB8\u672C\u6B21",approvalAllowAlways:"\u59CB\u7EC8\u5141\u8BB8",approvalDeny:"\u62D2\u7EDD",approvalResolved:"\u5DF2\u63D0\u4EA4\u5BA1\u6279\u7ED3\u679C\u3002",approvalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",settingsSectionMode:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",settingsSectionAppModels:"\u5168\u5C40 APP \u6A21\u578B\u4E0E API",settingsSectionPlugins:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",settingsSectionHelper:"\u6743\u9650\u4E0E Helper \u72B6\u6001",settingsSectionHotkeys:"\u5168\u5C40\u5FEB\u6377\u952E",settingsSectionVoice:"\u8BED\u97F3\u4E0E\u6717\u8BFB",settingsSectionStorage:"\u6743\u9650\u4E0E\u672C\u5730\u76EE\u5F55",helperSectionDesc:"\u7531\u5355\u4E00\u5E38\u9A7B Helper App \u7EDF\u4E00\u6258\u7BA1\u7CFB\u7EDF\u9EA6\u514B\u98CE\u3001\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\uFF0C\u7528\u6237\u5E94\u7528\u91CD\u5EFA\u65F6\u65E0\u9700\u91CD\u590D\u6388\u6743\u3002",helperStatusTitle:"DSH App Center Helper",helperStatusRunning:"\u8FD0\u884C\u4E2D \xB7 PID {pid}",helperStatusInstalledStopped:"\u5DF2\u5B89\u88C5 \xB7 \u672A\u8FD0\u884C",helperStatusNotInstalled:"\u672A\u5B89\u88C5",helperMicLabel:"\u9EA6\u514B\u98CE\u6743\u9650",helperScreenRecordingLabel:"\u5C4F\u5E55\u5F55\u5236\u6743\u9650",helperAccessibilityLabel:"\u8F85\u52A9\u529F\u80FD\u6743\u9650",helperPermAuthorized:"\u5DF2\u6388\u6743",helperPermDenied:"\u5DF2\u62D2\u7EDD",helperPermNotDetermined:"\u5F85\u9996\u6B21\u8BF7\u6C42",helperPermUnknown:"\u672A\u77E5",helperPermTrusted:"\u5DF2\u6388\u6743",helperPermUntrusted:"\u672A\u6388\u6743",helperPermGrantBtn:"\u524D\u5F80\u6388\u6743",helperPermOpening:"\u6B63\u5728\u6253\u5F00\u7CFB\u7EDF\u8BBE\u7F6E\u2026",helperPermOpenError:"\u65E0\u6CD5\u6253\u5F00\u7CFB\u7EDF\u8BBE\u7F6E\uFF1A{error}",helperPermMicHint:"\u7528\u4E8E\u60AC\u6D6E\u7A97\u4E0E\u5FEB\u6377\u952E\u8BED\u97F3\u8F93\u5165",helperPermScreenHint:"\u7528\u4E8E\u5FEB\u6377\u952E\u7ACB\u5373\u622A\u5C4F\u4E0E\u6846\u9009\u622A\u5C4F",helperPermAccessibilityHint:"\u7528\u4E8E\u5212\u8BCD\u8BFB\u53D6\u9009\u4E2D\u6587\u672C\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",helperPermAllReadyDesc:"\u9EA6\u514B\u98CE\u3001\u5C4F\u5E55\u5F55\u5236\u4E0E\u8F85\u52A9\u529F\u80FD\u6743\u9650\u5747\u5DF2\u5C31\u7EEA\u3002",helperPermMissingDesc:"\u90E8\u5206\u7CFB\u7EDF\u6743\u9650\u5C1A\u672A\u5F00\u542F\uFF0C\u6309\u9700\u5728\u4E0B\u65B9\u524D\u5F80\u7CFB\u7EDF\u8BBE\u7F6E\u6388\u6743\u5373\u53EF\u3002",helperInstallStartBtn:"\u5B89\u88C5 / \u542F\u52A8 Helper",helperRestartBtn:"\u91CD\u542F Helper",helperInstalling:"\u6B63\u5728\u542F\u52A8\u2026",helperInstallDone:"Helper \u72B6\u6001\u5DF2\u66F4\u65B0\u3002",helperInstallError:"\u542F\u52A8 Helper \u5931\u8D25\uFF1A{error}",helperRefreshBtn:"\u5237\u65B0\u72B6\u6001",helperStatsSummary:"\u5DF2\u6CE8\u518C {hotkeys} \u4E2A\u5FEB\u6377\u952E \xB7 {panels} \u4E2A\u60AC\u6D6E\u7A97",settingsSectionSystemHotkeys:"\u7CFB\u7EDF\u901A\u7528\u5FEB\u6377\u952E",hotkeysSystemSectionDesc:"\u5168\u5C40\u4EFB\u610F\u754C\u9762\u53EF\u7528\uFF0C\u53EF\u8054\u52A8\u622A\u5C4F\u3001\u5212\u8BCD\u3001\u526A\u8D34\u677F\u3001\u76F4\u63A5 AI \u5904\u7406\u3001\u59D4\u6D3E DSH \u4E0E\u6240\u6709\u5DF2\u5B89\u88C5\u5E94\u7528\u3002",settingsSectionAppHotkeys:"\u5E94\u7528\u5FEB\u6377\u952E",hotkeysAppSectionDesc:"\u7ED1\u5B9A\u5230\u5177\u4F53\u5E94\u7528\u7684\u5FEB\u6377\u952E\uFF0C\u5305\u542B\u5E94\u7528\u5185\u7F6E\u5FEB\u6377\u952E\u53CA\u81EA\u5B9A\u4E49\u64CD\u4F5C\u3002",hotkeysSystemEmpty:"\u5C1A\u672A\u521B\u5EFA\u7CFB\u7EDF\u901A\u7528\u5FEB\u6377\u952E\uFF0C\u70B9\u51FB\u4E0B\u65B9\u4E00\u952E\u7528\u81EA\u7136\u8BED\u8A00\u521B\u5EFA\u3002",hotkeysSystemAddBtn:"\u65B0\u5EFA\u7CFB\u7EDF\u5FEB\u6377\u952E",hotkeysAppAddBtn:"\u65B0\u5EFA\u5E94\u7528\u5FEB\u6377\u952E",hotkeysScopeSystemBadge:"\u7CFB\u7EDF\u901A\u7528",hotkeysSectionDesc:"\u6240\u6709\u5E94\u7528\u5171\u4EAB\u7EDF\u4E00\u5FEB\u6377\u952E\u6CE8\u518C\u8868\uFF0C\u51B2\u7A81\u81EA\u52A8\u63D0\u793A\uFF0C\u4FEE\u6539\u540E\u5373\u65F6\u540C\u6B65\u5230 Helper\u3002",hotkeysEmpty:"\u5F53\u524D\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAppEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAction_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysAction_focusApp:"\u6253\u5F00 / \u805A\u7126\u5E94\u7528",hotkeysAction_workflow:"\u667A\u80FD\u7EC4\u5408\u6D41\u7A0B",hotkeysAction_custom:"\u81EA\u5B9A\u4E49\u52A8\u4F5C",hotkeysRecordPrompt:"\u6309\u4E0B\u7EC4\u5408\u952E\u2026",hotkeysRecordClickHint:"\u70B9\u51FB\u5F55\u5236\u5FEB\u6377\u952E\uFF08\u9700\u542B \u2318/\u2325/\u2303\uFF09",hotkeysRecordCancel:"Esc \u53D6\u6D88",hotkeysConflictBadge:"\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysConflictWithBinding:"\u4E0E\u300C{name}\u300D\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysConflictWithSystem:"\u4E0E macOS \u7CFB\u7EDF\u5FEB\u6377\u952E\u51B2\u7A81\uFF08{reason}\uFF09",hotkeysConflictUseSuggested:"\u4F7F\u7528\u63A8\u8350\u7EC4\u5408 ({shortcut})",hotkeysBuiltinBadge:"\u5185\u7F6E",hotkeysResetDefault:"\u6062\u590D\u9ED8\u8BA4",hotkeysTestRun:"\u8BD5\u8FD0\u884C",hotkeysTestRunning:"\u6B63\u5728\u8BD5\u8FD0\u884C\u2026",hotkeysTestTriggered:"\u5DF2\u89E6\u53D1\u8BD5\u8FD0\u884C\u300C{name}\u300D\u3002",hotkeysTestError:"\u8BD5\u8FD0\u884C\u5931\u8D25\uFF1A{error}",hotkeysEdit:"\u7F16\u8F91\u5FEB\u6377\u952E",hotkeysAddForApp:"\u6DFB\u52A0\u5FEB\u6377\u952E",hotkeysRemove:"\u79FB\u9664\u5FEB\u6377\u952E",hotkeysSaved:"\u5DF2\u66F4\u65B0\u5FEB\u6377\u952E\u914D\u7F6E\u3002",hotkeysCreated:"\u5DF2\u521B\u5EFA\u5FEB\u6377\u952E\u300C{name}\u300D\u3002",hotkeysRemoved:"\u5DF2\u79FB\u9664\u5FEB\u6377\u952E\u3002",hotkeysError:"\u66F4\u65B0\u5FEB\u6377\u952E\u5931\u8D25\uFF1A{error}",hotkeysEnableAria:"\u542F\u7528\u6216\u7981\u7528\u5FEB\u6377\u952E",hotkeysDetailSection:"\u5168\u5C40\u5FEB\u6377\u952E",hotkeysComposerTitleAddSystem:"\u65B0\u5EFA\u7CFB\u7EDF\u901A\u7528\u5FEB\u6377\u952E",hotkeysComposerTitleAdd:"\u6DFB\u52A0\u5168\u5C40\u5FEB\u6377\u952E",hotkeysComposerTitleEdit:"\u7F16\u8F91\u5FEB\u6377\u952E",hotkeysComposerTabAi:"\u5BF9\u8BDD\u63CF\u8FF0\u64CD\u4F5C",hotkeysComposerTabManual:"\u624B\u52A8\u914D\u7F6E",hotkeysComposerAppLabel:"\u6240\u5C5E\u5E94\u7528",hotkeysComposerAiLabel:"\u6309\u4E0B\u5FEB\u6377\u952E\u65F6\u505A\u4EC0\u4E48\uFF1F",hotkeysComposerAiPlaceholder:"\u76F4\u63A5\u7528\u4E00\u53E5\u8BDD\u63CF\u8FF0\u60F3\u505A\u7684\u4E8B\uFF0C\u4F8B\u5982\uFF1A\u6846\u9009\u622A\u5C4F\u53D1\u7ED9 AI \u89E3\u7B54\uFF0C\u6216\u5212\u8BCD\u7FFB\u8BD1\u6210\u4E2D\u6587\u2026",hotkeysComposerAiAppPlaceholder:"\u63CF\u8FF0\u6309\u4E0B\u5FEB\u6377\u952E\u8981\u505A\u4EC0\u4E48\uFF0C\u4F8B\u5982\uFF1A\u8BFB\u53D6\u526A\u8D34\u677F\u5E76\u641C\u7D22\u76F8\u5173\u7B14\u8BB0\u2026",hotkeysComposerCreateBtn:"\u521B\u5EFA\u5FEB\u6377\u952E",hotkeysComposerCreating:"AI \u6B63\u5728\u751F\u6210\u65B9\u6848\u2026",hotkeysComposerOrManual:"\u6216\u624B\u52A8\u914D\u7F6E \u2192",hotkeysComposerBackToQuick:"\u2190 \u8FD4\u56DE\u4E00\u53E5\u8BDD\u521B\u5EFA",hotkeysComposerEditAiTitle:"\u4E00\u53E5\u8BDD\u8BA9 AI \u4FEE\u6539\u65B9\u6848",hotkeysComposerEditAiPlaceholder:"\u4F8B\u5982\uFF1A\u6539\u6210\u6846\u9009\u622A\u5C4F\u5E76\u81EA\u52A8\u590D\u5236\u7ED3\u679C\uFF0C\u6216\u6539\u6210\u4EA4\u7ED9 DSH \u6DF1\u5EA6\u6392\u67E5\u2026",hotkeysComposerEditAiApply:"AI \u66F4\u65B0\u65B9\u6848",hotkeysComposerEditAiUpdating:"\u6B63\u5728\u66F4\u65B0\u65B9\u6848\u2026",hotkeysComposerEditAiUpdated:"\u5DF2\u6839\u636E\u6307\u4EE4\u66F4\u65B0\u65B9\u6848\uFF0C\u786E\u8BA4\u65E0\u8BEF\u540E\u70B9\u51FB\u4FDD\u5B58\u3002",hotkeysComposerAdvancedToggle:"\u9AD8\u7EA7\u624B\u52A8\u7F16\u8F91",hotkeysComposerAdvancedHint:"\u624B\u52A8\u8C03\u6574\u540D\u79F0\u3001\u9884\u91C7\u96C6\u8F93\u5165\u6E90\u3001\u52A8\u4F5C\u7C7B\u578B\u4E0E\u6BCF\u4E00\u6B65\u6267\u884C\u53C2\u6570",hotkeysComposerInputsLabel:"\u9884\u91C7\u96C6\u8F93\u5165\uFF08\u53EF\u591A\u9009\uFF0C\u4E0D\u9009\u5219\u7531 AI \u81EA\u52A8\u5224\u65AD\uFF09",hotkeysComposerInputsAutoHint:"\u672A\u52FE\u9009\uFF0CAI \u5C06\u81EA\u52A8\u5224\u65AD\u6240\u9700\u8F93\u5165",hotkeysComposerInputsSelectedCount:"\u5DF2\u9009 {count} \u9879\u8F93\u5165",hotkeysInput_prompt:"\u6D6E\u7A97\u8F93\u5165\u6846",hotkeysInputHint_prompt:"\u6309\u4E0B\u5FEB\u6377\u952E\u5F39\u51FA Spotlight \u8F93\u5165\u6846\u4F9B\u8865\u5145\u95EE\u9898",hotkeysInput_screenshotScreen:"\u7ACB\u5373\u622A\u5C4F",hotkeysInputHint_screenshotScreen:"\u9759\u9ED8\u622A\u53D6\u9F20\u6807\u6240\u5728\u5B8C\u6574\u5C4F\u5E55\u753B\u9762",hotkeysInput_screenshotRegion:"\u6846\u9009\u622A\u5C4F",hotkeysInputHint_screenshotRegion:"\u62C9\u6846\u622A\u53D6\u5C4F\u5E55\u5C40\u90E8\u533A\u57DF\u4F5C\u4E3A\u4E0A\u4E0B\u6587",hotkeysInput_clipboard:"\u8BFB\u526A\u8D34\u677F",hotkeysInputHint_clipboard:"\u81EA\u52A8\u8BFB\u53D6\u5F53\u524D\u526A\u8D34\u677F\u4E2D\u7684\u6587\u672C\u3001\u56FE\u7247\u6216\u6587\u4EF6",hotkeysInput_selection:"\u9009\u4E2D\u6587\u672C",hotkeysInputHint_selection:"\u83B7\u53D6\u5F53\u524D\u805A\u7126\u5E94\u7528\u7684\u5212\u8BCD\u9009\u4E2D\u6587\u672C\uFF08\u4E0D\u7834\u574F\u526A\u8D34\u677F\uFF09",hotkeysInput_voice:"\u7EAF\u8BED\u97F3",hotkeysInputHint_voice:"\u5F39\u51FA\u6D6E\u7A97\u5E76\u7ACB\u5373\u5F00\u59CB\u8BED\u97F3\u5F55\u97F3\u8F6C\u5199",hotkeysInspireSystem1:"\u5212\u8BCD\u7FFB\u8BD1\u6210\u4E2D\u6587",hotkeysInspireSystem2:"\u6846\u9009\u622A\u5C4F\u95EE AI",hotkeysInspireSystem3:"\u622A\u5F53\u524D\u5C4F\u5E55\u4EA4\u7ED9 DSH \u6392\u67E5",hotkeysInspireSystem4:"\u603B\u7ED3\u526A\u8D34\u677F\u8981\u70B9",hotkeysStepKind_aiPrompt:"AI \u5904\u7406",hotkeysStepKind_appCapability:"\u5E94\u7528\u529F\u80FD",hotkeysStepKind_delegateDsh:"\u59D4\u6D3E DSH",hotkeysStepKind_clipboardWrite:"\u5199\u5165\u526A\u8D34\u677F",hotkeysStepKind_openApp:"\u6253\u5F00\u5E94\u7528",hotkeysStepKind_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysStepAddKindLabel:"\u6B65\u9AA4\u7C7B\u578B",hotkeysStepPromptLabel:"\u63D0\u793A\u8BCD\u6A21\u677F",hotkeysStepPromptPlaceholder:`\u4F8B\u5982\uFF1A\u5C06\u4EE5\u4E0B\u5185\u5BB9\u7FFB\u8BD1\u6210\u6D41\u7545\u4E2D\u6587\uFF1A
{{input.selection}}`,hotkeysStepSystemPromptLabel:"\u7CFB\u7EDF\u63D0\u793A\u8BCD\uFF08\u53EF\u9009\uFF09",hotkeysStepSystemPromptPlaceholder:"\u53EF\u9009\u89D2\u8272\u6216\u8F93\u51FA\u683C\u5F0F\u7EA6\u675F\u2026",hotkeysStepRoleLabel:"\u6A21\u578B\u6863\u4F4D",hotkeysStepRolePrimary:"\u4E3B\u6A21\u578B",hotkeysStepRoleAuxiliary:"\u8F85\u52A9\u6A21\u578B\uFF08\u66F4\u5FEB\uFF09",hotkeysStepIncludeImages:"\u9644\u5E26\u622A\u5C4F / \u526A\u8D34\u677F\u56FE\u7247",hotkeysStepShowResult:"\u5728\u6D6E\u7A97\u5C55\u793A\u6D41\u5F0F\u7ED3\u679C",hotkeysStepDelegateTitleLabel:"DSH \u4F1A\u8BDD\u6807\u9898\uFF08\u53EF\u9009\uFF09",hotkeysStepDelegateTitlePlaceholder:"\u4F8B\u5982\uFF1A\u5C4F\u5E55\u5F02\u5E38\u6392\u67E5",hotkeysStepClipboardTextLabel:"\u5199\u5165\u5185\u5BB9\u6A21\u677F",hotkeysStepClipboardTextPlaceholder:"{{prev.text}}",hotkeysStepTargetAppLabel:"\u76EE\u6807\u5E94\u7528",hotkeysStepTemplateHint:"\u53EF\u7528\u53D8\u91CF\uFF1A{{input.text}}\u3001{{input.selection}}\u3001{{input.clipboard}}\u3001{{prev.text}}",hotkeysComposerNeedPrompt:"\u8BF7\u5148\u63CF\u8FF0\u6309\u4E0B\u5FEB\u6377\u952E\u65F6\u60F3\u8981\u505A\u4EC0\u4E48\u3002",hotkeysComposerAiGenerate:"\u751F\u6210\u64CD\u4F5C\u6B65\u9AA4",hotkeysComposerAiGenerating:"\u6B63\u5728\u7F16\u6392\u6B65\u9AA4\u2026",hotkeysComposerAiExamplesLabel:"\u5FEB\u6377\u7075\u611F",hotkeysComposerAiPlanReady:"\u5DF2\u751F\u6210 {count} \u6B65\u6267\u884C\u6D41\u7A0B",hotkeysComposerAiMatchedRule:"\u89C4\u5219\u5339\u914D",hotkeysComposerAiMatchedAi:"AI \u7F16\u6392",hotkeysComposerAiTweakManual:"\u5728\u624B\u52A8\u914D\u7F6E\u4E2D\u8C03\u6574\u53C2\u6570 \u2192",hotkeysComposerAiNoCapsHint:"\u5F53\u524D\u5E94\u7528\u53CA\u5DF2\u5B89\u88C5\u5E94\u7528\u6682\u65E0\u53EF\u7EC4\u5408\u7684\u5F00\u653E\u529F\u80FD\uFF0C\u8BF7\u5207\u6362\u5230\u300C\u624B\u52A8\u914D\u7F6E\u300D\u521B\u5EFA\u6253\u5F00\u5E94\u7528\u6216\u60AC\u6D6E\u7A97\u5FEB\u6377\u952E\u3002",hotkeysComposerAiError:"\u7F16\u6392\u6B65\u9AA4\u5931\u8D25\uFF1A{error}",hotkeysComposerActionTypeLabel:"\u5FEB\u6377\u952E\u52A8\u4F5C",hotkeysComposerWorkflowStepsLabel:"\u6267\u884C\u6B65\u9AA4\uFF08\u6309\u987A\u5E8F\u4F9D\u6B21\u8C03\u7528\uFF09",hotkeysComposerWorkflowAddStep:"\u6DFB\u52A0\u6B65\u9AA4",hotkeysComposerWorkflowPickerPlaceholder:"\u9009\u62E9\u8981\u8C03\u7528\u7684\u5E94\u7528\u529F\u80FD\u2026",hotkeysComposerWorkflowGroupSelf:"\u672C\u5E94\u7528\u529F\u80FD",hotkeysComposerWorkflowGroupOther:"\u5176\u4ED6\u5E94\u7528\u529F\u80FD",hotkeysComposerWorkflowEmpty:"\u6682\u672A\u6DFB\u52A0\u6B65\u9AA4\uFF0C\u8BF7\u4ECE\u4E0A\u65B9\u9009\u62E9\u6B65\u9AA4\u7C7B\u578B\u5E76\u70B9\u51FB\u300C\u6DFB\u52A0\u6B65\u9AA4\u300D\u3002",hotkeysComposerWorkflowInputLabel:"\u8F93\u5165\u53C2\u6570\uFF08JSON\uFF0C\u53EF\u9009\uFF09",hotkeysComposerWorkflowInputPlaceholder:'{"query": "{{prev.title}}"}',hotkeysComposerWorkflowInputHint:"\u652F\u6301\u7528 {{input.text}} / {{prev.xxx}} \u5F15\u7528\u4E0A\u4E00\u6B65\u8F93\u51FA\u5B57\u6BB5",hotkeysComposerWorkflowInputInvalid:"JSON \u683C\u5F0F\u6709\u8BEF\uFF0C\u8BF7\u68C0\u67E5\u62EC\u53F7\u4E0E\u5F15\u53F7\u3002",hotkeysComposerWorkflowStepMoveUp:"\u4E0A\u79FB\u6B65\u9AA4",hotkeysComposerWorkflowStepMoveDown:"\u4E0B\u79FB\u6B65\u9AA4",hotkeysComposerWorkflowStepRemove:"\u79FB\u9664\u6B65\u9AA4",hotkeysComposerNameLabel:"\u5FEB\u6377\u65B9\u5F0F\u540D\u79F0",hotkeysComposerNamePlaceholder:"\u4F8B\u5982\uFF1A\u6846\u9009\u622A\u5C4F\u95EE AI",hotkeysComposerShortcutLabel:"\u5F55\u5165\u5FEB\u6377\u952E",hotkeysComposerShortcutEmpty:"\u70B9\u51FB\u5F55\u5165\u5FEB\u6377\u952E",hotkeysComposerSave:"\u4FDD\u5B58\u4FEE\u6539",hotkeysComposerSaving:"\u4FDD\u5B58\u4E2D\u2026",hotkeysComposerNeedShortcut:"\u8BF7\u5148\u5F55\u5165\u4E00\u4E2A\u5305\u542B \u2318 / \u2325 / \u2303 \u7684\u5FEB\u6377\u952E\u3002",hotkeysComposerNeedSteps:"\u8BF7\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u529F\u80FD\u6B65\u9AA4\uFF0C\u6216\u9009\u62E9\u5176\u4ED6\u52A8\u4F5C\u7C7B\u578B\u3002",hotkeysComposerNeedApp:"\u8BF7\u5148\u9009\u62E9\u6240\u5C5E\u5E94\u7528\u3002",hotkeysComposerExampleSingle:"\u6267\u884C\u300C{action}\u300D",hotkeysComposerExampleChain:"\u5148{first}\uFF0C\u518D{second}",settingsAppModelsHint:"\u6240\u6709\u5185\u7F6E\u4E0E\u81EA\u5EFA\u5E94\u7528\u5171\u7528\u6B64\u6A21\u578B\u4E0E\u5E76\u53D1\u914D\u7F6E\uFF0C\u5E38\u89C4\u7FFB\u8BD1\u3001\u603B\u7ED3\u4E0E\u95EE\u7B54\u8D70\u65E0\u4F1A\u8BDD\u76F4\u8FDE\uFF0C\u4E0D\u6C61\u67D3\u4F1A\u8BDD\u5217\u8868",settingsLlmConcurrencyTitle:"\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyDesc:"\u6240\u6709 APP \u7684\u76F4\u8FDE LLM API \u8BF7\u6C42\u5171\u4EAB\u6B64\u5E76\u53D1\u4E0A\u9650\uFF081\u2013100\uFF0C\u9ED8\u8BA4 20\uFF09\uFF0C\u8D85\u51FA\u90E8\u5206\u81EA\u52A8\u6392\u961F",settingsLlmConcurrencyReset:"\u6062\u590D\u9ED8\u8BA4 (20)",settingsLlmConcurrencyQueueStatus:"\u5F53\u524D\u8FD0\u884C {active} \xB7 \u6392\u961F {queued}",settingsLlmConcurrencySaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570\u4E3A {value}\u3002",settingsLlmConcurrencySaveError:"\u66F4\u65B0\u5E76\u53D1\u4E0A\u9650\u5931\u8D25\uFF1A{error}",settingsLlmConcurrencyDecrease:"\u51CF\u5C11\u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyIncrease:"\u589E\u52A0\u6700\u5927\u5E76\u53D1\u6570",settingsPrimaryModelTitle:"\u4E3B\u6A21\u578B\uFF08\u6DF1\u5EA6\u95EE\u7B54\u4E0E\u62A5\u544A\u751F\u6210\uFF09",settingsPrimaryModelDesc:"\u7528\u4E8E\u6DF1\u5EA6\u95EE\u7B54\u3001\u8BBA\u6587\u5BFC\u8BFB\u3001Word/PPT \u62A5\u544A\u64B0\u5199\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 High",settingsAuxiliaryModelTitle:"\u8F85\u52A9\u6A21\u578B\uFF08\u7FFB\u8BD1\u3001\u6458\u8981\u4E0E\u5F52\u7C7B\uFF09",settingsAuxiliaryModelDesc:"\u7528\u4E8E\u9010\u9875\u7FFB\u8BD1\u3001\u7F51\u9875\u63D0\u70BC\u3001\u81EA\u52A8\u6807\u7B7E\u7B49\u8F7B\u91CF\u9AD8\u9891\u4EFB\u52A1\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 Low",settingsModelReset:"\u6062\u590D\u9ED8\u8BA4",settingsModelDefaultTag:"\u9ED8\u8BA4",settingsModelSaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u914D\u7F6E\u3002",settingsModelResetDone:"\u5DF2\u6062\u590D\u4E3A\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\u3002",settingsModelSaveError:"\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u5931\u8D25\uFF1A{error}",settingsReopenOnboardingTitle:"\u5F00\u59CB\u6307\u5F15\u4E0E\u529F\u80FD\u4ECB\u7ECD",settingsReopenOnboardingDesc:"\u91CD\u65B0\u6253\u5F00\u53EF\u89C6\u5316\u5F15\u5BFC\uFF0C\u67E5\u770B\u534F\u4F5C\u6A21\u5F0F\u4E0E\u589E\u5F3A\u63D2\u4EF6\u8BF4\u660E",settingsReopenOnboardingBtn:"\u91CD\u65B0\u6253\u5F00\u5F00\u59CB\u6307\u5F15",settingsSttTitle:"\u8BED\u97F3\u8F93\u5165\uFF08\u6309\u4F4F\u8BF4\u8BDD\uFF09",settingsTtsTitle:"\u8BED\u97F3\u6717\u8BFB\uFF08TTS\uFF09",settingsVoiceRemote:"\u5F53\u524D\u4F7F\u7528\u8FDC\u7AEF API \xB7 {provider}",settingsVoiceLocal:"\u5F53\u524D\u4F7F\u7528\u672C\u5730\u63D0\u4F9B\u5546 \xB7 {provider}",settingsVoiceUnavailable:"\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u670D\u52A1",settingsVoiceReady:"\u5DF2\u5C31\u7EEA",settingsVoiceNotReady:"\u672A\u5C31\u7EEA",settingsSyncVoice:"\u68C0\u6D4B\u5E76\u5207\u6362\u8FDC\u7AEF API",settingsSyncingVoice:"\u68C0\u6D4B\u4E2D\u2026",settingsSyncVoiceDone:"\u5DF2\u5237\u65B0\u8BED\u97F3\u4E0E\u6717\u8BFB\u670D\u52A1\u914D\u7F6E\u3002",settingsSyncVoiceError:"\u5237\u65B0\u8BED\u97F3\u914D\u7F6E\u5931\u8D25\uFF1A{error}",settingsCuaPolicyTitle:"\u684C\u9762\u64CD\u63A7 (CUA) \u9ED8\u8BA4\u7B56\u7565",settingsCuaPolicyDesc:"\u5F53\u72EC\u7ACB\u5E94\u7528\u8BF7\u6C42\u63A7\u5236\u5C4F\u5E55\u6216\u952E\u9F20\u65F6\u7684\u9ED8\u8BA4\u5904\u7406\u65B9\u5F0F",settingsCuaAsk:"\u6BCF\u6B21\u8BE2\u95EE",settingsCuaDeny:"\u59CB\u7EC8\u62D2\u7EDD",settingsCuaSaved:"\u5DF2\u66F4\u65B0\u684C\u9762\u64CD\u63A7\u9ED8\u8BA4\u7B56\u7565\u3002",settingsBridgeTitle:"\u7CFB\u7EDF\u5065\u5EB7\u4E0E\u81EA\u52A8\u6392\u969C",settingsBridgeReady:"\u8FD0\u884C\u6B63\u5E38",settingsBridgeOffline:"\u9700\u8981\u6392\u969C",settingsOpenTroubleshoot:"\u81EA\u52A8\u6392\u969C \u2192",settingsAppsDirTitle:"\u5E94\u7528\u6E90\u7801\u76EE\u5F55",settingsApplicationsDirTitle:"\u5E94\u7528\u5B89\u88C5\u76EE\u5F55",settingsOpenInFinder:"\u5728 Finder \u6253\u5F00",settingsOpenFinderError:"\u65E0\u6CD5\u5728 Finder \u6253\u5F00\uFF1A{error}",troubleshootTitle:"\u81EA\u52A8\u6392\u969C",troubleshootChecking:"\u6B63\u5728\u68C0\u6D4B\u7CFB\u7EDF\u4E0E\u5E95\u5EA7\u72B6\u6001\u2026",troubleshootRecheck:"\u91CD\u65B0\u68C0\u6D4B",troubleshootAutoFixAll:"\u4E00\u952E\u81EA\u52A8\u4FEE\u590D",troubleshootFixing:"\u6B63\u5728\u4FEE\u590D\u2026",troubleshootFixOne:"\u4FEE\u590D",troubleshootFixDone:"\u5DF2\u5B8C\u6210\u81EA\u52A8\u4FEE\u590D\u5E76\u91CD\u65B0\u68C0\u6D4B\u3002",troubleshootNothingToFix:"\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u9879\u5747\u5DF2\u6B63\u5E38\u3002",troubleshootError:"\u6392\u969C\u6267\u884C\u5931\u8D25\uFF1A{error}",troubleshootIncomingTitle:"\u6765\u81EA\u72EC\u7ACB\u5E94\u7528\u7684\u6392\u969C\u8BF7\u6C42",troubleshootOverallOk:"\u5E95\u5EA7\u4E0E\u5168\u90E8\u670D\u52A1\u8FD0\u884C\u6B63\u5E38",troubleshootOverallAttention:"\u68C0\u6D4B\u5230\u4EE5\u4E0B\u9879\u76EE\u9700\u8981\u5904\u7406",troubleshootShowDetails:"\u67E5\u770B\u6280\u672F\u8BE6\u60C5",troubleshootHideDetails:"\u6536\u8D77\u6280\u672F\u8BE6\u60C5",troubleshootStatusOk:"\u6B63\u5E38",troubleshootStatusWarn:"\u5F85\u4F18\u5316",troubleshootStatusError:"\u5F02\u5E38",troubleshootAllGoodHint:"\u73B0\u5728\u53EF\u4EE5\u76F4\u63A5\u56DE\u5230\u72EC\u7ACB\u5E94\u7528\u7EE7\u7EED\u4F7F\u7528\uFF0C\u5E95\u5EA7\u4F1A\u81EA\u52A8\u4FDD\u6301\u9759\u9ED8\u8FDE\u63A5\u3002",moreActions:"\u66F4\u591A",repackApp:"\u4EC5\u91CD\u65B0\u6253\u5305",repackingApp:"\u6253\u5305\u4E2D\u2026",repackAndRelaunch:"\u91CD\u88C5\u5E76\u91CD\u542F",repackingAndRelaunching:"\u6B63\u5728\u91CD\u88C5\u2026",repackRelaunchSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5E76\u91CD\u542F\u300C{name}\u300D\u3002",revealSourceInFinder:"\u5728 Finder \u663E\u793A\u6E90\u7801",revealBundleInFinder:"\u5728 Finder \u663E\u793A\u5E94\u7528",uninstallApp:"\u5378\u8F7D\u5220\u9664",uninstallConfirmTitle:"\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\uFF1F",uninstallConfirmBody:"\u5C06\u4ECE ~/Applications \u79FB\u9664\u5E94\u7528\u5305\uFF0C\u5E76\u53EF\u540C\u65F6\u5220\u9664\u672C\u5730\u6E90\u7801\u76EE\u5F55\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002",uninstallRemoveFiles:"\u540C\u65F6\u5220\u9664\u672C\u5730\u9879\u76EE\u76EE\u5F55\uFF08\u4E0D\u53EF\u6062\u590D\uFF09",cancel:"\u53D6\u6D88",confirmDelete:"\u5378\u8F7D\u5E76\u5220\u9664",deleting:"\u6B63\u5728\u79FB\u9664\u2026",dialogClose:"\u5173\u95ED",sessionsTitle:"\u5BF9\u8BDD\u8BB0\u5F55",sessionsTabBuild:"\u6784\u5EFA\u4E0E\u8FED\u4EE3",sessionsTabRuntime:"\u8FD0\u884C\u8BB0\u5F55",sessionsEmptyBuild:"\u6682\u65E0\u6784\u5EFA\u6216\u8FED\u4EE3\u8BB0\u5F55\u3002",sessionsEmptyRuntime:"\u8BE5\u5E94\u7528\u5C1A\u672A\u4EA7\u751F\u8FD0\u884C\u8BB0\u5F55\u3002",sessionUntitled:"\u672A\u547D\u540D\u4F1A\u8BDD",sessionRunning:"\u8FDB\u884C\u4E2D",returnToBuildView:"\u56DE\u5230\u6784\u5EFA\u89C6\u56FE",openRawSession:"\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD",studioTitle:"\u65B0\u5EFA\u5E94\u7528",studioHeaderSubtitle:"\u5148\u7528\u8349\u56FE\u786E\u8BA4\uFF0C\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",iterateTitle:"\u5BF9\u8BDD\u4FEE\u6539",iterateHeaderSubtitle:"\u5148\u8BF4\u660E\u4FEE\u6539\u76EE\u6807\uFF0C\u6D89\u53CA\u754C\u9762\u6539\u52A8\u65F6\u518D\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioHeading:"\u60F3\u5BF9\u300C{name}\u300D\u505A\u4EC0\u4E48\u4FEE\u6539\uFF1F",iterateStudioSubtitle:"\u5148\u544A\u8BC9\u6211\u4F60\u60F3\u6539\u4EC0\u4E48\uFF0C\u9700\u8981\u8C03\u6574\u754C\u9762\u65F6\u4F1A\u5148\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioPlaceholder:"\u4F8B\u5982\uFF1A\u8C03\u6574\u6D6E\u7A97\u5E03\u5C40\u3001\u65B0\u589E\u4E00\u4E2A\u5FEB\u6377\u952E\u3001\u4FEE\u590D\u67D0\u4E2A\u6309\u94AE\u4EA4\u4E92\u6216\u8865\u5145\u65B0\u529F\u80FD\u2026",iterateStudioSubmit:"\u5F00\u59CB\u4FEE\u6539",iterateStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",iterateStartError:"\u542F\u52A8\u4FEE\u6539\u5931\u8D25\uFF1A{error}",studioStartError:"\u542F\u52A8\u521B\u5EFA\u5931\u8D25\uFF1A{error}",studioDraftFallback:"\u65B0\u5EFA\u5E94\u7528",studioStatusWorking:"\u6784\u5EFA\u4E2D",studioStatusWaitingAsk:"\u5F85\u786E\u8BA4",studioStatusWaitingApproval:"\u7B49\u5F85\u5BA1\u6279",studioStatusCompleted:"\u5DF2\u5B8C\u6210",studioStatusIdle:"\u5DF2\u6682\u505C",studioStatusError:"\u9700\u5904\u7406",studioAppDetail:"\u5E94\u7528\u8BE6\u60C5",studioViewFullSession:"\u5B8C\u6574\u4F1A\u8BDD",studioAiName:"APP \u4E2D\u5FC3",studioNarrativeWorking:"\u6B63\u5728\u4E3A\u4F60\u89C4\u5212\u5E76\u6784\u5EFA\u8FD9\u4E2A macOS \u5E94\u7528\uFF0C\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u7B7E\u540D\u5E76\u88C5\u8FDB\u300C\u5E94\u7528\u7A0B\u5E8F\u300D\u3002",studioNarrativeAsk:"\u8BF7\u5148\u786E\u8BA4\u4E0B\u9762\u7684\u754C\u9762\u4E0E\u4EA4\u4E92\u65B9\u6848\uFF0C\u9009\u597D\u540E\u6211\u5C06\u7EE7\u7EED\u5B9E\u73B0\u5E76\u6253\u5305\u3002",studioNarrativeApproval:"\u6784\u5EFA\u8FC7\u7A0B\u89E6\u53D1\u4E86\u4E00\u9879\u9700\u8981\u4F60\u786E\u8BA4\u7684\u64CD\u4F5C\uFF0C\u8BF7\u5BA1\u6279\u540E\u7EE7\u7EED\u3002",studioNarrativeDone:"\u5DF2\u6784\u5EFA\u5E76\u7B7E\u540D\u5B8C\u6210\uFF0C\u968F\u65F6\u53EF\u4EE5\u6253\u5F00\u4F53\u9A8C\u6216\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u8C03\u6574\u3002",studioNarrativeIdle:"\u5F53\u524D\u6784\u5EFA\u5DF2\u6682\u505C\uFF0C\u4F60\u53EF\u4EE5\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\u6216\u5FAE\u8C03\u8981\u6C42\u3002",studioWorkingInline:"\u6B63\u5728\u8BBE\u8BA1\u4E0E\u6784\u5EFA\u2026",sessionApprovalBadge:"\u9700\u8981\u4F60\u7684\u5BA1\u6279",sessionApprovalFallbackReason:"\u6784\u5EFA\u52A9\u624B\u8BF7\u6C42\u6267\u884C\u8BE5\u64CD\u4F5C\uFF0C\u786E\u8BA4\u540E\u5C06\u7EE7\u7EED\u63A8\u8FDB\u3002",sessionApprovalAllowOnce:"\u5141\u8BB8\u672C\u6B21",sessionApprovalReject:"\u62D2\u7EDD",sessionApprovalResolving:"\u63D0\u4EA4\u4E2D\u2026",sessionApprovalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",sessionApprovalRemoteNotice:"\u5F53\u524D\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85\u5BA1\u6279\uFF0C\u8BF7\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u786E\u8BA4",sessionApprovalGoApprove:"\u524D\u5F80\u5BA1\u6279 \u2192",activityThinking:"\u6B63\u5728\u601D\u8003\u5E76\u89C4\u5212\u4E0B\u4E00\u6B65\u2026",activityWriteFile:"\u6B63\u5728\u7F16\u5199 {detail}",activityWriteFallback:"\u6B63\u5728\u7F16\u5199\u5E94\u7528\u4EE3\u7801\u2026",activityReadFile:"\u6B63\u5728\u67E5\u9605 {detail}",activityReadFallback:"\u6B63\u5728\u67E5\u9605\u9879\u76EE\u6587\u4EF6\u2026",activityRunBash:"\u6B63\u5728\u6267\u884C\u547D\u4EE4 {detail}",activityRunBashFallback:"\u6B63\u5728\u6267\u884C\u7EC8\u7AEF\u547D\u4EE4\u2026",activityWebSearch:"\u6B63\u5728\u68C0\u7D22\u8D44\u6599\u2026",activityWebSearchDetail:"\u6B63\u5728\u68C0\u7D22 {detail}",activityRunCode:"\u6B63\u5728\u6267\u884C\u6784\u5EFA\u811A\u672C\u2026",activityRunCodeDetail:"\u6B63\u5728\u6267\u884C {detail}",activitySubagent:"\u6B63\u5728\u534F\u8C03\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsRunning:"\u6B63\u5728\u5E76\u884C\u8FD0\u884C {count} \u4E2A\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsPill:"{count} \u4E2A\u5B50\u4EFB\u52A1\u5E76\u884C",activityToolGeneric:"\u6B63\u5728\u4F7F\u7528 {tool}\u2026",activityToolGenericDetail:"\u6B63\u5728\u4F7F\u7528 {tool} \xB7 {detail}",activityRecentLabel:"\u6700\u8FD1\uFF1A{action}",studioSteerPlaceholder:"\u7EE7\u7EED\u8865\u5145\u8981\u6C42\u6216\u5FAE\u8C03\u754C\u9762\u2026",studioSteerSend:"\u53D1\u9001",studioSteerSending:"\u53D1\u9001\u4E2D\u2026",studioSteerSent:"\u5DF2\u53D1\u9001\u7ED9\u6784\u5EFA\u52A9\u624B\u3002",studioSteerError:"\u53D1\u9001\u5931\u8D25\uFF1A{error}",studioStopRun:"\u505C\u6B62",studioStopping:"\u505C\u6B62\u4E2D\u2026",studioCompletionTitle:"\u5E94\u7528\u5DF2\u5C31\u7EEA",studioCompletionDesc:"\u5DF2\u5B89\u88C5\u5230\u300C\u5E94\u7528\u7A0B\u5E8F\u300D \xB7 \u5DF2\u7B7E\u540D",studioLaunchNow:"\u7ACB\u5373\u6253\u5F00",studioViewDetail:"\u5E94\u7528\u8BE6\u60C5",studioOpenFullChat:"\u5B8C\u6574\u4F1A\u8BDD",studioLatestReplyLabel:"\u6700\u65B0\u8FDB\u5C55",skipSelfVerifyLabel:"\u8BA9 Agent \u81EA\u52A8\u6821\u9A8C APP \u529F\u80FD",skipSelfVerifyHint:"\u9ED8\u8BA4\u5173\u95ED\u4EE5\u52A0\u5FEB\u4EA4\u4ED8\u901F\u5EA6\uFF1B\u5F00\u542F\u540E\u6784\u5EFA\u5B8C\u6210\u5C06\u7531 Agent \u81EA\u52A8\u622A\u56FE\u5E76\u6821\u9A8C\u6838\u5FC3\u529F\u80FD",modelDefault:"\u9ED8\u8BA4\u6A21\u578B",modelLoading:"\u52A0\u8F7D\u6A21\u578B\u2026",modelLabel:"\u6A21\u578B",modelEffortLabel:"\u63A8\u7406\u5F3A\u5EA6",modelEffortDefault:"\u9ED8\u8BA4",modelMenuAria:"\u9009\u62E9\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6",modelSearchPlaceholder:"\u641C\u7D22\u6A21\u578B\u6216\u63D0\u4F9B\u5546\u2026",modelEmpty:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",retryAction:"\u91CD\u8BD5",voiceHoldLabel:"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",voiceHoldOnlyLabel:"\u6309\u4F4F\u8BF4\u8BDD",voiceToggleOnlyLabel:"\u70B9\u51FB\u8BF4\u8BDD",voiceHybridHint:"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3",voiceStartingLabel:"\u51C6\u5907\u4E2D\u2026",voiceReleaseLabel:"\u677E\u5F00\u5B8C\u6210",voiceTapStopLabel:"\u70B9\u51FB\u5B8C\u6210",voiceCancelLabel:"\u53D6\u6D88\u5F55\u97F3",voiceTranscribing:"\u8BC6\u522B\u4E2D\u2026",voiceUnavailable:"\u8BED\u97F3\u4E0D\u53EF\u7528",voicePermissionDenied:"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",voiceTooShort:"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED",voiceEmptyResult:"\u672A\u8BC6\u522B\u5230\u8BED\u97F3",voiceError:"\u8BC6\u522B\u5931\u8D25\uFF1A{error}",voiceErrorShort:"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",timelineTitle:"\u6784\u5EFA\u8FDB\u5EA6",timelinePreparingTitle:"\u6B63\u5728\u6784\u601D\u65B9\u6848\u5E76\u7ED8\u5236\u754C\u9762\u8349\u56FE\u2026",timelinePreparingDesc:"\u7A0D\u540E\u5C06\u5C55\u793A\u53EF\u4EA4\u4E92\u8349\u56FE\u4F9B\u4F60\u786E\u8BA4\u3002\u968F\u65F6\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u67E5\u770B\u5B8C\u6574\u4F1A\u8BDD\u300D\u67E5\u770B\u8BE6\u7EC6\u8FC7\u7A0B\u3002",timelineIdleEmptyTitle:"\u7B49\u5F85\u4E0B\u4E00\u6B65\u6307\u793A",timelineIdleEmptyDesc:"\u53EF\u5728\u4E0B\u65B9\u8F93\u5165\u6216\u6309\u4F4F\u8BF4\u8BDD\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\uFF0C\u6216\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u3002",timelineProgressSteps:"\u5DF2\u5B8C\u6210 {done} / {total} \u9879",timelineParallelTag:"\u5E76\u884C",timelineParallelBranch:"\u5206\u652F {index}",timelineStatusPending:"\u5F85\u5F00\u59CB",timelineStatusActive:"\u8FDB\u884C\u4E2D",timelineStatusPaused:"\u5DF2\u6682\u505C",timelineStatusBlocked:"\u53D7\u963B",timelineStatusDone:"\u5DF2\u5B8C\u6210",timelineStatusRetired:"\u5DF2\u8DF3\u8FC7",timelineExpand:"\u5C55\u5F00",timelineCollapse:"\u6536\u8D77",timelineRemainingMin:"\u9884\u8BA1\u5269\u4F59 {min} \u5206\u949F",askBadge:"\u754C\u9762\u8349\u56FE\u786E\u8BA4",askVisualBadge:"\u53EF\u4EA4\u4E92\u9884\u89C8",askMultiSelectHint:"\u53EF\u591A\u9009",askSingleSelectHint:"\u5355\u9009\u4E00\u9879",askZoomIn:"\u5168\u5C4F\u9884\u89C8",askOpenFullscreen:"\u5168\u5C4F\u9884\u89C8\u4E0E\u9009\u62E9",askOptionsHeading:"\u9009\u62E9\u65B9\u6848",askSingleView:"\u5355\u56FE\u5168\u5C4F",askZoomTitle:"\u539F\u578B\u5168\u5C4F\u9884\u89C8",askCompareAll:"\u5E76\u6392\u5BF9\u6BD4",askCompareTitle:"\u65B9\u6848\u5E76\u6392\u5BF9\u6BD4",askCompareFit:"\u9002\u914D\u89C6\u56FE",askCompareActual:"\u539F\u59CB\u6BD4\u4F8B 1:1",askSelectThisOption:"\u9009\u62E9\u6B64\u65B9\u6848",askSelectedOption:"\u5DF2\u9009\u62E9",askLoadingVisual:"\u6B63\u5728\u52A0\u8F7D\u8349\u56FE\u9884\u89C8\u2026",askVisualLoadError:"\u8349\u56FE\u52A0\u8F7D\u5931\u8D25\uFF1A{error}",askCustomPlaceholder:"\u8865\u5145\u4FEE\u6539\u610F\u89C1\u6216\u504F\u597D\uFF08\u53EF\u9009\uFF09\u2026",askSubmit:"\u786E\u8BA4\u5E76\u7EE7\u7EED",askSubmitting:"\u63D0\u4EA4\u4E2D\u2026",askSubmitError:"\u63D0\u4EA4\u786E\u8BA4\u5931\u8D25\uFF1A{error}",askStepProgress:"\u7B2C {current} / {total} \u9898",askPrev:"\u4E0A\u4E00\u9879",askNext:"\u4E0B\u4E00\u9879",askSelectRequired:"\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u65B9\u6848\u6216\u586B\u5199\u8865\u5145\u610F\u89C1\u3002",askNeedConfirm:"\u9700\u8981\u4F60\u786E\u8BA4",askLetAiDecide:"\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\uFF0C\u4E0D\u518D\u8BE2\u95EE",askLetAiDecidePayload:"\u8BF7\u7531\u4F60\u81EA\u4E3B\u51B3\u5B9A\u5269\u4F59\u7EC6\u8282\uFF0C\u4E0D\u8981\u518D\u7EE7\u7EED\u8BE2\u95EE\uFF0C\u76F4\u63A5\u6309\u6700\u4F73\u65B9\u6848\u5B9E\u73B0\u5E76\u6253\u5305\u4EA4\u4ED8\u3002",detailCapabilitiesSection:"\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3 (Schema)",detailCapabilitiesDesc:"\u5176\u4ED6 DSH \u63D2\u4EF6\u6216 Agent \u53EF\u901A\u8FC7 Typert \u53D1\u73B0\u5E76\u8C03\u7528\u8BE5\u5E94\u7528\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3\u3002",detailCapabilitiesEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u5728 app.json \u4E2D\u58F0\u660E\u5BF9\u5916\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3\u3002",detailCapabilityMode_headless:"\u65E0\u5934\u540E\u53F0 (headless)",detailCapabilityMode_uiRpc:"\u754C\u9762 RPC (ui-rpc)",detailCapabilityReadOnly:"\u53EA\u8BFB",detailCapabilityMutating:"\u64CD\u4F5C",detailCapabilitySchemaInput:"\u8F93\u5165 Schema",detailCapabilitySchemaOutput:"\u8F93\u51FA Schema",detailCapabilityWakeMode:"\u5524\u9192\uFF1A{mode}",detailProDetailsShow:"\u4E13\u4E1A\u8BE6\u60C5",detailProDetailsHide:"\u6536\u8D77\u4E13\u4E1A\u8BE6\u60C5",detailInteropSection:"\u4E92\u901A\u4E0E\u6743\u9650",detailCrossAppSectionTitle:"\u8DE8\u5E94\u7528\u4E0E DSH \u6743\u9650",detailInteropProvidedTitle:"\u5BF9\u5916\u63D0\u4F9B\u7684\u529F\u80FD",detailInteropProvidedDesc:"\u63A7\u5236\u54EA\u4E9B\u5E94\u7528\u3001\u5BF9\u8BDD\u6216\u63D2\u4EF6\u53EF\u4EE5\u4F7F\u7528\u6B64\u5E94\u7528\u63D0\u4F9B\u7684\u529F\u80FD\u3002",detailInteropShowSchema:"\u67E5\u770B\u63A5\u53E3\u5B9A\u4E49",detailInteropHideSchema:"\u6536\u8D77\u63A5\u53E3\u5B9A\u4E49",detailCapModeHeadless:"\u540E\u53F0\u9759\u9ED8",detailCapModeHeadlessTooltip:"\u540E\u53F0\u9759\u9ED8\u6267\u884C\uFF0C\u65E0\u9700\u8DF3\u8F6C\u754C\u9762",detailCapModeUiRpc:"\u524D\u53F0\u5524\u8D77",detailCapModeUiRpcTooltip:"\u524D\u53F0\u663E\u793A\u6267\u884C\uFF0C\u672A\u6253\u5F00\u65F6\u4F1A\u81EA\u52A8\u5524\u9192\u5E76\u8DF3\u8F6C\u754C\u9762",detailCapAudienceApps:"\u5E94\u7528",detailCapAudienceDsh:"DSH",detailCapAudiencePlugins:"\u63D2\u4EF6",detailCapAudienceNone:"\u672A\u5F00\u653E",detailInteropAllowOtherApps:"\u5141\u8BB8\u5176\u4ED6\u5E94\u7528\u8C03\u7528",detailInteropAllowDsh:"\u5141\u8BB8 DSH \u5BF9\u8BDD\u8C03\u7528",detailInteropAllowDshHint:"\u5F00\u542F\u540E\u901A\u8FC7\u52A8\u6001 Skill \u4E0E\u7EDF\u4E00\u5DE5\u5177 app_center_call \u4F9B DSH \u4E3B\u5BF9\u8BDD\u6309\u9700\u8C03\u7528",detailInteropAllowPlugins:"\u5141\u8BB8\u5176\u4ED6\u63D2\u4EF6\u8C03\u7528",detailInteropDshToolLabel:"Skill\uFF1A{skill} \xB7 {tool}",detailInteropOutboundTitle:"\u6B64\u5E94\u7528\u53EF\u4EE5\u8C03\u7528\u4EC0\u4E48",detailInteropCallOtherAppsTitle:"\u8C03\u7528\u5176\u4ED6\u5E94\u7528\u7684\u529F\u80FD",detailInteropCallOtherAppsDesc:"\u5141\u8BB8\u6B64\u5E94\u7528\u8C03\u7528\u4F60\u5B89\u88C5\u7684\u5176\u4ED6\u5E94\u7528\u6240\u63D0\u4F9B\u7684\u529F\u80FD\u3002",detailInteropScopeAll:"\u5168\u90E8\u5E94\u7528",detailInteropScopeSelected:"\u4EC5\u9650\u6307\u5B9A",detailInteropTargetsEmpty:"\u76EE\u524D\u8FD8\u6CA1\u6709\u5176\u4ED6\u5E94\u7528\u5BF9\u5916\u63D0\u4F9B\u529F\u80FD\u3002",detailInteropTargetCount:"{selected}/{total} \u9879",detailInteropTargetDisabledNote:"\u5BF9\u65B9\u672A\u5F00\u653E\u5176\u4ED6\u5E94\u7528\u8C03\u7528",detailInteropDshDelegationTitle:"\u4EA4\u7ED9 DSH \u505A\u6DF1\u5EA6\u7814\u7A76",detailInteropDshDelegationDesc:"\u5141\u8BB8\u6B64\u5E94\u7528\u5728\u6307\u5B9A\u6587\u4EF6\u5939\u5F00\u542F\u65B0\u7684 DSH \u4E3B\u5BF9\u8BDD\uFF0C\u7528\u4E8E\u8BBA\u6587\u590D\u73B0\u3001\u4EE3\u7801\u5B9E\u9A8C\u7B49\u6DF1\u5EA6\u4EFB\u52A1\uFF0C\u5E76\u663E\u793A\u8DF3\u8F6C\u5361\u7247\u3002",detailCuaPolicyTitle:"\u684C\u9762\u63A7\u5236\u6743\u9650 (CUA)",detailCuaPolicyDesc:"\u51B3\u5B9A\u6B64\u5E94\u7528\u6267\u884C\u8DE8\u8F6F\u4EF6\u684C\u9762\u70B9\u51FB\u3001\u8F93\u5165\u6216\u81EA\u52A8\u7FFB\u9875\u65F6\u7684\u786E\u8BA4\u7B56\u7565\u3002",detailCuaPolicy_allow_always:"\u59CB\u7EC8\u5141\u8BB8",detailCuaPolicy_ask:"\u6BCF\u6B21\u8BE2\u95EE",detailCuaPolicy_deny:"\u62D2\u7EDD",detailCuaPolicySaved:"\u684C\u9762\u63A7\u5236\u6743\u9650\u7B56\u7565\u5DF2\u66F4\u65B0\u3002",detailCuaPolicySaveError:"\u66F4\u65B0\u684C\u9762\u63A7\u5236\u6743\u9650\u5931\u8D25\uFF1A{error}",detailInteropSaved:"\u4E92\u901A\u6743\u9650\u5DF2\u66F4\u65B0\u3002",detailInteropSaveError:"\u66F4\u65B0\u4E92\u901A\u6743\u9650\u5931\u8D25\uFF1A{error}",detailProSectionTitle:"\u5F00\u53D1\u8005\u4E0E\u6280\u672F\u4FE1\u606F",detailProMetaLabel:"\u5E94\u7528\u4FE1\u606F",detailProSystemCapsLabel:"\u7CFB\u7EDF\u5E95\u5C42\u80FD\u529B",detailProActionsLabel:"\u7EF4\u62A4\u4E0E\u76EE\u5F55",detailProSessionsLabel:"\u4F1A\u8BDD\u4E0E\u6784\u5EFA\u8BB0\u5F55",settingsCreationModeTitle:"\u521B\u4F5C\u65B9\u5F0F",settingsCreationModeHint:"\u51B3\u5B9A\u65B0\u5EFA\u6216\u4FEE\u6539\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u786E\u8BA4\u6280\u672F\u7EC6\u8282\u3002",settingsAssistantSection:"\u8BED\u97F3\u4E0E\u684C\u9762\u52A9\u624B",settingsAssistantVoiceTitle:"\u8BED\u97F3\u8F93\u5165\u4E0E\u6717\u8BFB",settingsAssistantHelperTitle:"\u684C\u9762\u8F85\u52A9\u670D\u52A1",settingsAssistantReady:"\u5C31\u7EEA",settingsAssistantNeedsAuth:"\u9700\u8981\u6388\u6743",settingsAssistantNotStarted:"\u672A\u542F\u52A8",settingsAssistantVoiceReadyDesc:"\u8BED\u97F3\u542C\u5199\u4E0E\u6717\u8BFB\u5747\u5DF2\u53EF\u7528\u3002",settingsAssistantVoiceNeedsSyncDesc:"\u6B63\u5728\u4F7F\u7528\u9ED8\u8BA4\u914D\u7F6E\u6216\u5C1A\u672A\u5C31\u7EEA\uFF0C\u53EF\u4E00\u952E\u540C\u6B65\u3002",settingsAssistantHelperReadyDesc:"\u5168\u5C40\u5FEB\u6377\u952E\u3001\u60AC\u6D6E\u7A97\u4E0E\u9EA6\u514B\u98CE\u6743\u9650\u5DF2\u5C31\u7EEA\u3002",settingsAssistantHelperAuthDesc:"\u8BF7\u5728\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u9EA6\u514B\u98CE\u6216\u8F85\u52A9\u529F\u80FD\u6743\u9650\u3002",settingsAssistantHelperStoppedDesc:"\u542F\u52A8\u684C\u9762\u8F85\u52A9\u670D\u52A1\u4EE5\u542F\u7528\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\u3002",settingsAdvancedToggleShow:"\u9AD8\u7EA7\u4E0E\u5F00\u53D1\u8005\u9009\u9879",settingsAdvancedToggleHide:"\u6536\u8D77\u9AD8\u7EA7\u4E0E\u5F00\u53D1\u8005\u9009\u9879",settingsAdvancedHint:"\u6A21\u578B\u914D\u7F6E\u3001\u5E76\u53D1\u961F\u5217\u3001\u63D2\u4EF6\u4F5C\u7528\u57DF\u3001CUA \u6743\u9650\u7B56\u7565\u4E0E\u672C\u5730\u6280\u672F\u8BCA\u65AD\u3002",settingsTechDiagnosticsTitle:"\u6280\u672F\u8BCA\u65AD\u4E0E\u672C\u5730\u76EE\u5F55",rowConfigSummary:"\u7BA1\u7406\u534F\u4F5C\u6A21\u5F0F\u3001\u589E\u5F3A\u63D2\u4EF6\u8303\u56F4\u4E0E\u684C\u9762\u5E94\u7528\u80FD\u529B",rowConfigOpenSettings:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00\u5B8C\u6574\u8BBE\u7F6E \u2192",rowConfigModeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",rowConfigScopesLabel:"\u589E\u5F3A\u63D2\u4EF6\u4F5C\u7528\u8303\u56F4",homeTabMyApps:"\u6211\u7684\u5E94\u7528",homeTabDiscover:"\u53D1\u73B0",discoverFilterHideInstalled:"\u9690\u85CF\u5DF2\u5B89\u88C5",discoverEmptyAllInstalled:"\u6240\u6709\u5185\u7F6E\u63A8\u8350\u5E94\u7528\u5747\u5DF2\u5B89\u88C5\u3002",discoverShowAllInstalled:"\u663E\u793A\u5168\u90E8\u5E94\u7528",discoverBrowseAction:"\u6D4F\u89C8\u300C\u53D1\u73B0\u300D\u63A8\u8350\u5E94\u7528 \u2192",myAppsPendingUpgradeBadge:"\u53EF\u5E73\u6ED1\u5347\u7EA7",myAppsSettingsBtn:"\u5E94\u7528\u8BBE\u7F6E",installConfirmFloatingTitle:"\u786E\u8BA4\u5B89\u88C5\u60AC\u6D6E\u7A97\u5E94\u7528",installConfirmFloatingNotice:"\u6B64\u5E94\u7528\u4E3A\u7EAF\u60AC\u6D6E\u7A97\u5F62\u6001\uFF0C\u5C06\u4EC5\u5B89\u88C5\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E\uFF08\u4E0D\u4F1A\u5360\u636E\u4FA7\u8FB9\u680F\uFF09",installConfirmFloatingShortcutLabel:"\u9ED8\u8BA4\u5168\u5C40\u5FEB\u6377\u952E",installConfirmFloatingCapsLabel:"\u58F0\u660E\u7684\u80FD\u529B\u6743\u9650",installConfirmFloatingBadge:"\u7EAF\u60AC\u6D6E\u7A97\u5F62\u6001",installConfirmStandaloneNotice:"\u6B64\u5E94\u7528\u4E0D\u542B\u4FA7\u8FB9\u680F\u4E3B\u89C6\u56FE\uFF0C\u5C06\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528\u3002",installConfirmModeLabel:"\u9009\u62E9\u5B89\u88C5\u5F62\u6001",appSettingsTitle:"\u5E94\u7528\u8BBE\u7F6E",appSettingsEmpty:"\u6B64\u5E94\u7528\u6682\u65E0\u989D\u5916\u53EF\u914D\u7F6E\u9879\u3002",appSettingsLoading:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u8BBE\u7F6E\u2026",appSettingsSaved:"\u8BBE\u7F6E\u5DF2\u4FDD\u5B58\u3002",appSettingsSaveError:"\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",appSettingsBrowsePath:"\u9009\u62E9\u2026",appSettingsClearPath:"\u6E05\u9664",appSettingsGroupGeneral:"\u5E38\u89C4\u8BBE\u7F6E",appSettingsCustomSectionTitle:"\u6269\u5C55\u8BBE\u7F6E\u9762\u677F",appSettingsSecretPlaceholder:"\u8F93\u5165\u654F\u611F\u914D\u7F6E\u503C\u2026",appSettingsPathPlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u8DEF\u5F84\u2026",detailTabSettings:"\u5E94\u7528\u8BBE\u7F6E",detailTabCapabilities:"\u80FD\u529B\u4E0E\u4E92\u901A",detailTabHotkeys:"\u5FEB\u6377\u952E",detailTabAdvanced:"\u9AD8\u7EA7\u4E0E\u4F1A\u8BDD",detailDisplaySectionTitle:"\u5C55\u793A\u5F62\u6001\u4E0E\u5916\u89C2",detailDisplayIdentityRowTitle:"\u540D\u79F0\u3001\u7B80\u4ECB\u4E0E\u56FE\u6807",detailDisplayIdentityRowDesc:"\u81EA\u5B9A\u4E49\u6B64\u5E94\u7528\u5728\u4FA7\u680F\u548C\u7CFB\u7EDF\u4E2D\u7684\u540D\u79F0\u3001\u8BF4\u660E\u4E0E\u56FE\u6807",detailDisplayModeRowTitle:"\u5C55\u793A\u5F62\u6001",detailDisplayModeRowDesc:"\u9009\u62E9\u56FA\u5B9A\u5230 DSH \u4FA7\u680F\u3001\u72EC\u7ACB macOS \u5E94\u7528\u5305\u6216\u4E24\u8005\u540C\u65F6\u542F\u7528",detailDisplayModeSaved:"\u5C55\u793A\u5F62\u6001\u5DF2\u66F4\u65B0\u3002",detailDisplayModeSaveError:"\u66F4\u65B0\u5C55\u793A\u5F62\u6001\u5931\u8D25\uFF1A{error}",detailUpgradeTitle:"\u53D1\u73B0\u65B0\u7248 v{toVersion}\uFF08\u5F53\u524D v{fromVersion}\uFF09",detailUpgradeDesc:"\u68C0\u6D4B\u5230\u4F60\u66FE\u5B9A\u5236\u4FEE\u6539\u8FC7\u672C\u5730\u4EE3\u7801\uFF0C\u4E3A\u907F\u514D\u8986\u76D6\u4F60\u7684\u6539\u52A8\uFF0C\u53EF\u4EA4\u7ED9 AI \u81EA\u52A8\u4E09\u65B9\u5408\u5E76\u5347\u7EA7\uFF0C\u6216\u5148\u521B\u5EFA Git \u5907\u4EFD\u5206\u652F\u518D\u91CD\u7F6E\u4E3A\u5B98\u65B9\u65B0\u7248\u3002",detailUpgradeChangedFiles:"\u6D89\u53CA {count} \u4E2A\u81EA\u5B9A\u4E49\u6587\u4EF6",detailUpgradeAiMerge:"\u4EA4\u7ED9 AI \u5E73\u6ED1\u5347\u7EA7",detailUpgradeAiMerging:"\u6B63\u5728\u542F\u52A8 AI \u5347\u7EA7\u2026",detailUpgradeResetUpstream:"\u5907\u4EFD\u5E76\u91CD\u7F6E\u4E3A\u5B98\u65B9\u65B0\u7248",detailUpgradeResetting:"\u6B63\u5728\u5907\u4EFD\u5E76\u91CD\u7F6E\u2026",detailUpgradeResetConfirm:"\u5C06\u81EA\u52A8\u521B\u5EFA\u5907\u4EFD\u5206\u652F\u4FDD\u5B58\u5F53\u524D\u5B9A\u5236\u4EE3\u7801\uFF0C\u5E76\u91CD\u7F6E\u4E3A\u5B98\u65B9 v{toVersion}\uFF08\u4FDD\u7559\u5E94\u7528\u6570\u636E\u76EE\u5F55 data/\uFF09\u3002\u786E\u5B9A\u7EE7\u7EED\uFF1F",detailUpgradeDismiss:"\u6682\u7F13",detailUpgradeResetDone:"\u5DF2\u91CD\u7F6E\u4E3A\u5B98\u65B9 v{version}\uFF08\u539F\u5B9A\u5236\u4EE3\u7801\u5DF2\u5907\u4EFD\u81F3 {branch}\uFF09\u3002",detailUpgradeResetDoneNoBranch:"\u5DF2\u91CD\u7F6E\u4E3A\u5B98\u65B9 v{version}\u3002",detailUpgradeDismissed:"\u5DF2\u6682\u7F13\u5347\u7EA7\u63D0\u9192\uFF0C\u4E4B\u540E\u4ECD\u53EF\u968F\u65F6\u5728\u5E94\u7528\u8BE6\u60C5\u4E2D\u5347\u7EA7\u3002",detailUpgradeError:"\u5347\u7EA7\u64CD\u4F5C\u5931\u8D25\uFF1A{error}",detailAdvancedSchemasTitle:"\u5BF9\u5916\u80FD\u529B\u63A5\u53E3\u5B9A\u4E49 (JSON Schema)",detailAdvancedPackageLabel:"\u63D2\u4EF6\u5305\u540D",embeddedUpgradePill:"\u4EA4\u7ED9 AI \u5E73\u6ED1\u5347\u7EA7",embeddedUpgradeTooltip:"\u53D1\u73B0\u5B98\u65B9\u65B0\u7248 v{version}\uFF0C\u70B9\u51FB\u4EA4\u7ED9 AI \u4FDD\u7559\u5B9A\u5236\u5E76\u5E73\u6ED1\u5347\u7EA7",embeddedInitGateTitle:"\u8BF7\u5148\u5B8C\u6210 APP \u4E2D\u5FC3\u521D\u59CB\u5316\u5F15\u5BFC",embeddedInitGateDesc:"\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\u540E\uFF0C\u5373\u53EF\u542F\u7528\u672C\u5730\u6865\u63A5\u3001\u8BED\u97F3\u4E0E\u8DE8\u5E94\u7528\u80FD\u529B\u5E76\u7ACB\u5373\u6253\u5F00\u300C{name}\u300D\u3002",embeddedInitGateAction:"\u524D\u5F80\u5B8C\u6210\u521D\u59CB\u5316\u5F15\u5BFC",bundleConfigStatusInstalled:"\u5DF2\u5C31\u7EEA",bundleConfigStatusNotReady:"\u6B63\u5728\u540C\u6B65",bundleConfigOpenFullSettings:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00\u5B8C\u6574\u8BBE\u7F6E\uFF08\u80FD\u529B\u4E92\u901A / \u5FEB\u6377\u952E / \u9AD8\u7EA7\uFF09",bundleConfigOpenApp:"\u6253\u5F00\u5E94\u7528",bundleConfigDisplayModeLabel:"\u5C55\u793A\u5F62\u6001",bundleConfigFloatingBadge:"\u7EAF\u60AC\u6D6E\u7A97\u5F62\u6001",bundleConfigAppNotSynced:"\u8BE5\u5E94\u7528\u63D2\u4EF6\u6B63\u5728\u521D\u59CB\u5316\u540C\u6B65\u4E2D\uFF0C\u8BF7\u7A0D\u5019\u6216\u5728 APP \u4E2D\u5FC3\u67E5\u770B\u3002",onboardingStep2PresetDefaultTitle:"\u63A8\u8350\u9ED8\u8BA4",onboardingStep2PresetDefaultBadge:"\u63A8\u8350",onboardingStep2PresetDefaultDesc:"\u4EC5\u5728 APP \u4E2D\u5FC3\u4F1A\u8BDD\u4E2D\u542F\u7528 Better PTC \u4E0E Better Ask\uFF0C\u4E0D\u5F71\u54CD\u65E5\u5E38\u666E\u901A DSH \u5BF9\u8BDD\uFF1BGenUI \u5168\u4F1A\u8BDD\u5185\u7F6E\u53EF\u7528\u3002",onboardingStep2PresetCustomTitle:"\u81EA\u5B9A\u4E49\u4F5C\u7528\u57DF",onboardingStep2PresetCustomDesc:"\u6309\u9700\u52FE\u9009\u662F\u5426\u5C06 Better PTC \u6216 Better Ask \u540C\u6B65\u5E94\u7528\u5230\u6240\u6709 DSH \u5BF9\u8BDD\u3002",onboardingStep2DefaultSummaryPtc:"Better PTC \xB7 \u4EC5 APP \u4E2D\u5FC3\u4F1A\u8BDD",onboardingStep2DefaultSummaryAsk:"Better Ask \xB7 \u4EC5 APP \u4E2D\u5FC3\u4F1A\u8BDD",onboardingStep2DefaultSummaryGenui:"GenUI \xB7 \u968F\u5305\u5185\u7F6E\u5168\u4F1A\u8BDD\u53EF\u7528",onboardingStep2CheckPtc:"\u5C06 Better PTC \u540C\u6B65\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",onboardingStep2CheckAsk:"\u5C06 Better Ask \u540C\u6B65\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",onboardingPtcDeadlineLabel:"60s \u8D85\u65F6\u7EA2\u7EBF",onboardingPtcBetterPausedLong:"\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6 (90s+)",onboardingPtcBetterResumeDone:"\u6062\u590D \xB7 12s \u5B8C\u6210",onboardingPtcAbortLabel:"\u8D85\u65F6\u4E2D\u65AD",onboardingAskDemoNav1:"\u4ECA\u65E5\u6982\u89C8",onboardingAskDemoNav2:"\u6587\u6863\u5E93",onboardingAskDemoNav3:"\u77E5\u8BC6\u56FE\u8C31",onboardingAskDemoSynced:"\u5DF2\u540C\u6B65",onboardingAskDemoDocTitle:"\u5468\u62A5\u4E0E\u4EFB\u52A1\u8FDB\u5EA6",onboardingAskDemoChartLabel:"\u672C\u5468\u5B8C\u6210\u8D8B\u52BF",onboardingAskDemoKpiTitle:"\u81EA\u52A8\u5316\u6210\u529F\u7387",onboardingAskDemoKpiDelta:"+12.4%",onboardingAskDemoQueueTitle:"\u5F85\u5904\u7406\u961F\u5217",onboardingAskDemoTag1:"\u9AD8\u4F18\u5148\u7EA7",onboardingAskDemoTag2:"\u81EA\u52A8\u5F52\u6863",onboardingAskDemoSelectedLabel:"\u5F53\u524D\u9009\u4E2D\uFF1A{option}",onboardingAskDemoConfirmBtn:"\u786E\u8BA4\u6B64\u65B9\u6848",onboardingAskDemoConfirmedMsg:"\u5DF2\u786E\u8BA4 {option}"};function Nt(e,a,t){let i=e(a,t);return t?i.replace(/\{(\w+)\}/g,(r,n)=>t[n]!==void 0?String(t[n]):`{${n}}`):i}var xe=ue(ia(),1);var ku=ue(ia(),1);var Xb=e=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e)?e:(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function Qb(e,a,t=[]){if(a==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:Xb(e),size:24,node:a,...t.length>0?{aliases:t}:{}}}var Kb=e=>{let a="",t=!1;for(let i of e){if(i==="-"||i==="_"||i<=" "){t=a.length>0;continue}a.length===0?a+=i.toLowerCase():a+=t?i.toUpperCase():i,t=!1}return a};var Zb=e=>{let a=Kb(e);return a.charAt(0).toUpperCase()+a.slice(1)};var ll=ue(ia(),1);var ol=(...e)=>{let a=new Set;for(let t of e)if(typeof t=="string")for(let i of t.split(/\s+/))i&&a.add(i);return[...a].join(" ")};var zr={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function pp(e){return e!=null}function Yb(e,a={}){let t=a.attributeNames??{},i=f=>t[f]??f,r=e.size??e.width??zr.width,n=e.size??e.height??zr.height,o=e.aliases?.filter(f=>typeof f=="string"&&f.trim()!=="").map(f=>`lucide-${f}`)??[],l=[...e.name?[`lucide-${e.name}`]:[],...o],s=a.className?.split(" ").filter(Boolean)??[],c=a.includeDefaultClasses===!1?ol(...s):ol("lucide",...l,...s),u=a.strokeWidth??zr["stroke-width"];if(a.absoluteStrokeWidth){let f=Number(u)*Number(e.size??e.width??zr.width)/Number(a.size??a.width??zr.width);Number.isFinite(f)&&(u=f)}return["svg",{...Object.entries(zr).reduce((f,[p,b])=>(f[i(p)]=b,f),{}),..."color"in a&&a.color&&{[i("stroke")]:a.color},..."size"in a&&pp(a.size)&&{[i("width")]:a.size,[i("height")]:a.size},..."width"in a&&pp(a.width)&&{[i("width")]:a.width},..."height"in a&&pp(a.height)&&{[i("height")]:a.height},[i("stroke-width")]:u,...c&&{[i("class")]:c},[i("viewBox")]:`0 0 ${r} ${n}`,...a.hasA11yProp===!1?{[i("aria-hidden")]:"true"}:{},..."attributes"in a&&a.attributes},e.node.map(f=>{let[p,b,y]=f,C=a.nonScalingStroke?{[i("vector-effect")]:"non-scaling-stroke",...b}:b;return y?[p,C,y]:[p,C]})]}function $b(e,a={}){return Yb(e,{...a,attributeNames:{...a.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var Jb=e=>{if(e==null||typeof e!="object")return!1;for(let a in e)if(Object.prototype.hasOwnProperty.call(e,a)&&(a.startsWith("aria-")||a==="role"||a==="title")&&e[a]!=null)return!0;return!1};var jn=ue(ia(),1),cC=(0,jn.createContext)({});var e0=()=>(0,jn.useContext)(cC);var a0=(0,ll.forwardRef)(({color:e,size:a,width:t,height:i,strokeWidth:r,absoluteStrokeWidth:n,nonScalingStroke:o,className:l="",children:s,iconNode:c=[],icon:u={node:c,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:b=2,absoluteStrokeWidth:y=!1,nonScalingStroke:C=!1,color:h="currentColor",className:g=""}=e0()??{},m=Jb(d),[x,w,I=[]]=$b(u,{color:e??h,width:t??a??p,height:i??a??p,strokeWidth:r??b,absoluteStrokeWidth:n??y,nonScalingStroke:o??C,className:ol(g,l),hasA11yProp:m,attributes:d});return(0,ll.createElement)(x,{ref:f,...w},[...I.map(([A,M])=>(0,ll.createElement)(A,M)),...Array.isArray(s)?s:[s]])});function Ya(e,a=[],t=[]){let i=typeof e=="string"?Qb(e,a,t):e,r=(0,ku.forwardRef)(({className:n,...o},l)=>(0,ku.createElement)(a0,{ref:l,icon:i,className:n,...o}));return i.name&&(r.displayName=Zb(i.name)),r}var t0={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};t0.node;var sl=Ya(t0);var i0={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};i0.node;var ul=Ya(i0);var r0={name:"external-link",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]};r0.node;var dl=Ya(r0);var n0={name:"maximize-2",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]};n0.node;var cl=Ya(n0);var o0={name:"mic",size:24,node:[["path",{d:"M12 19v3",key:"npa21l"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3",key:"s6n7sd"}]]};o0.node;var fl=Ya(o0);var l0={name:"square",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]};l0.node;var pl=Ya(l0);var s0={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};s0.node;var hl=Ya(s0);var Pt=ue(Ve(),1),hp=1.75,mp=1.65;function Iu({size:e=16,className:a,strokeWidth:t=hp}){return(0,Pt.jsx)(hl,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function u0({size:e=14,className:a,strokeWidth:t=hp}){return(0,Pt.jsx)(pl,{size:e,strokeWidth:t,fill:"currentColor",className:a,"aria-hidden":"true",focusable:"false"})}function d0({size:e=15,className:a,strokeWidth:t=mp}){return(0,Pt.jsx)(fl,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function c0({size:e=13,className:a,strokeWidth:t=mp}){return(0,Pt.jsx)(dl,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function ii({size:e=12,className:a,strokeWidth:t=2}){return(0,Pt.jsx)(sl,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function gp({size:e=12,className:a,strokeWidth:t=hp}){return(0,Pt.jsx)(ul,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function ml({size:e=13,className:a,strokeWidth:t=mp}){return(0,Pt.jsx)(cl,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function Wn({size:e=14,className:a}){let t=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,Pt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:a?`dsh-app-center-spinner ${a}`:"dsh-app-center-spinner","aria-hidden":"true",focusable:"false",children:t.map((i,r)=>(0,Pt.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",opacity:Number((.18+r/11*.82).toFixed(2)),transform:`rotate(${i} 8 8)`},i))})}var fe=ue(Ve(),1);function fC({children:e}){return xe.default.createElement(xe.default.Fragment,null,e)}function pC(){return!1}function hC(){return fC}var p0={default:null,routableProviders:[],groups:[],failures:[]};async function h0(e,a){return a?a():e?e.fetchCatalog():p0}async function m0(e,a){if(a.selectModelOverride){await a.selectModelOverride(e);return}!a.sessionId||!a.modelBridge||await a.modelBridge.applySessionModel(a.sessionId,e)}function mC(e){let a=e,t=new Set,i=()=>{for(let r of t)r()};return{getSnapshot:()=>a,subscribe:r=>(t.add(r),()=>{t.delete(r)}),set:r=>{a=r,i()},patch:r=>{a={...a,...r},i()}}}function f0(e,a){return e===a?!0:!e||!a?!1:e.provider===a.provider&&e.model===a.model&&(e.reasoningEffort??void 0)===(a.reasoningEffort??void 0)}function gC({modelBridge:e,entry:a,sessionId:t,value:i,disabled:r,autoSelectDefault:n=!0,onChange:o}){let l=(0,xe.useRef)(o);l.current=o;let s=(0,xe.useRef)(i);s.current=i;let c=(0,xe.useSyncExternalStore)((0,xe.useCallback)(m=>e.subscribeSessions(m),[e]),(0,xe.useCallback)(()=>e.getSessionsSnapshot(),[e])),u=(0,xe.useMemo)(()=>{if(!t||typeof a.inject!="function")return null;c?.byId?.[t];try{let m=a.inject(t);if(m&&typeof m.available=="boolean"&&m.directory&&typeof m.directory.getSnapshot=="function"&&typeof m.directory.subscribe=="function"&&typeof m.load=="function"&&typeof m.select=="function")return m}catch{}return null},[a,t,c]),d=(0,xe.useMemo)(()=>mC({current:i,routable:null,groups:[],failures:[],status:"idle",pending:null,error:null}),[e]);(0,xe.useEffect)(()=>{if(u)return;let m=d.getSnapshot();if(i&&!f0(m.current,i)){let x=m.groups.length>0?m.groups.some(w=>w.id===i.provider&&w.models.some(I=>I.id===i.model)):m.routable;d.patch({current:i,routable:x})}},[u,i,d]);let f=(0,xe.useCallback)(()=>{d.getSnapshot().status!=="loading"&&(d.patch({status:"loading",error:null}),h0(e).then(x=>{let w=s.current??d.getSnapshot().current??x.default,I=w?x.groups.some(A=>A.id===w.provider&&A.models.some(M=>M.id===w.model)):null;d.set({current:w,routable:I,groups:x.groups,failures:x.failures,status:"ready",pending:null,error:null}),n&&!s.current&&x.default&&l.current(x.default)}).catch(x=>{d.patch({status:"error",error:x instanceof Error?x.message:String(x)})}))},[e,d,n]);(0,xe.useEffect)(()=>{if(u){u.load();return}return f(),e.subscribeRemote(()=>{d.getSnapshot().groups.length===0&&f()})},[e,u,f,d]),(0,xe.useEffect)(()=>{if(!u)return;let m=()=>{let x=u.directory.getSnapshot()?.current;x&&!f0(x,s.current)&&l.current(x)};return m(),u.directory.subscribe(m)},[u]);let p=(0,xe.useCallback)(async m=>{let w=d.getSnapshot().groups.find(A=>A.id===m.provider)?.models.find(A=>A.id===m.model),I={provider:m.provider,model:m.model,...m.reasoningEffort!==void 0?{reasoningEffort:m.reasoningEffort}:w?.reasoning?.defaultEffort!==void 0?{reasoningEffort:w.reasoning.defaultEffort}:{}};d.patch({status:"selecting",pending:I,error:null});try{return t&&await m0(I,{modelBridge:e,sessionId:t}),await l.current(I),d.patch({current:I,routable:!0,status:"ready",pending:null,error:null}),{ok:!0,value:void 0}}catch(A){let M=A instanceof Error?A.message:String(A);return d.patch({status:"error",pending:null,error:M}),{ok:!1,error:{code:"app-center/select-failed",message:M}}}},[e,t,d]),b=(0,xe.useMemo)(()=>e.bindLocale(a.locale||"model"),[e,a.locale]),y=(0,xe.useCallback)((m,x,w)=>{let A=e.getSlotEntries(m)[0];if(A&&typeof A.component=="function"){let _=A.component,U=A.locale?e.bindLocale(A.locale):b;return xe.default.createElement(_,{...x,t:U})}return w&&"fallback"in w?w.fallback:x.model?.name??null},[e,b]),C=(0,xe.useCallback)(m=>{try{let x=e.resolveLocaleText?.(m);if(typeof x=="string")return x}catch{}return typeof m=="string"?m:""},[e]),h=a.component,g=u??{available:!0,directory:d,load:f,select:p};return xe.default.createElement(h,{locked:r,available:g.available,directory:g.directory,load:g.load,select:g.select,resolveText:C,t:b,renderSlot:y,useMobile:pC,useDocumentPortal:hC})}var xp=class extends xe.default.Component{constructor(a){super(a),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?this.props.fallback:this.props.children}};function xC({modelBridge:e,t:a,sessionId:t,value:i,disabled:r=!1,compact:n=!1,autoSelectDefault:o=!0,menuPlacement:l="up",onChange:s,loadCatalogOverride:c,selectModelOverride:u}){let[d,f]=(0,xe.useState)(p0),[p,b]=(0,xe.useState)(!1),[y,C]=(0,xe.useState)(!1),[h,g]=(0,xe.useState)(!1),[m,x]=(0,xe.useState)("root"),[w,I]=(0,xe.useState)(""),[A,M]=(0,xe.useState)(null),_=(0,xe.useRef)(null),U=(0,xe.useRef)(null),K=(0,xe.useCallback)(async()=>{b(!0),M(null);try{let L=await h0(e,c);f(L),o&&!i&&L.default&&s(L.default)}catch(L){M(L instanceof Error?L.message:String(L))}finally{b(!1)}},[e,c,i,s,o]);(0,xe.useEffect)(()=>{K()},[e,c]),(0,xe.useEffect)(()=>{if(!h)return;let L=O=>{_.current&&!_.current.contains(O.target)&&(g(!1),x("root"))},k=O=>{O.key==="Escape"&&(O.preventDefault(),m!=="root"?x("root"):g(!1))};return document.addEventListener("mousedown",L),document.addEventListener("keydown",k),()=>{document.removeEventListener("mousedown",L),document.removeEventListener("keydown",k)}},[h,m]),(0,xe.useEffect)(()=>{h&&m==="model"&&U.current?.focus()},[h,m]);let q=i??d.default,oe=(0,xe.useMemo)(()=>d.groups.flatMap(L=>L.models.map(k=>({group:L,model:k}))),[d.groups]),N=(0,xe.useMemo)(()=>{if(q)return oe.find(L=>L.group.id===q.provider&&L.model.id===q.model)},[oe,q]),G=N?.model.reasoning,Y=q?.reasoningEffort??G?.defaultEffort,le=(0,xe.useMemo)(()=>{if(!(!G||!Y))return G.efforts.find(L=>L.id===Y)?.name??Y},[G,Y]),$=(0,xe.useMemo)(()=>{let L=w.trim().toLowerCase();return L?d.groups.map(k=>({...k,models:k.models.filter(O=>O.name.toLowerCase().includes(L)||O.id.toLowerCase().includes(L)||k.name.toLowerCase().includes(L))})).filter(k=>k.models.length>0):d.groups},[d.groups,w]),T=async L=>{M(null),C(!0);try{await m0(L,{modelBridge:e,sessionId:t,selectModelOverride:u}),await s(L),g(!1),x("root")}catch(k){M(k instanceof Error?k.message:String(k))}finally{C(!1)}},H=N?.model.name??q?.model??a(p?"modelLoading":"modelDefault"),P=oe.length>4;return(0,fe.jsxs)("div",{ref:_,className:n?"dsh-app-center-model-wrap dsh-app-center-model-wrap-compact":"dsh-app-center-model-wrap",children:[(0,fe.jsxs)("button",{type:"button",className:"dsh-app-center-model-trigger",disabled:r||y,"aria-haspopup":"menu","aria-expanded":h,title:le?`${H} \xB7 ${le}`:H,onClick:()=>{h?(g(!1),x("root")):(I(""),x(G?"root":"model"),g(!0),K())},children:[(0,fe.jsx)("span",{className:"dsh-app-center-model-name",children:H}),le&&(0,fe.jsx)("span",{className:"dsh-app-center-model-effort",children:le}),y?(0,fe.jsx)(Wn,{size:11}):(0,fe.jsx)("svg",{className:"dsh-app-center-model-chevron","data-open":h?"true":void 0,width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,fe.jsx)("path",{d:"M4.5 6.25L8 9.75l3.5-3.5"})})]}),h&&(0,fe.jsxs)("div",{className:"dsh-app-center-model-menu","data-placement":l,role:"menu","aria-label":a("modelMenuAria"),children:[m==="root"&&(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>x("model"),children:[(0,fe.jsx)("span",{className:"dsh-app-center-model-row-label",children:a("modelLabel")}),(0,fe.jsx)("span",{className:"dsh-app-center-model-row-val",children:H}),(0,fe.jsx)(gp,{size:12})]}),G&&(0,fe.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>x("effort"),children:[(0,fe.jsx)("span",{className:"dsh-app-center-model-row-label",children:a("modelEffortLabel")}),(0,fe.jsx)("span",{className:"dsh-app-center-model-row-val",children:le??a("modelEffortDefault")}),(0,fe.jsx)(gp,{size:12})]})]}),m==="model"&&(0,fe.jsxs)(fe.Fragment,{children:[G&&(0,fe.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,fe.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>x("root"),children:["\u2039 ",a("modelLabel")]})}),P&&(0,fe.jsx)("div",{className:"dsh-app-center-model-search-row",children:(0,fe.jsx)("input",{ref:U,type:"text",className:"dsh-app-center-model-search",value:w,placeholder:a("modelSearchPlaceholder"),onChange:L=>I(L.target.value)})}),p&&d.groups.length===0&&(0,fe.jsx)("div",{className:"dsh-app-center-model-status",children:a("modelLoading")}),A&&(0,fe.jsxs)("div",{className:"dsh-app-center-model-err",children:[(0,fe.jsx)("span",{children:A}),(0,fe.jsx)("button",{type:"button",className:"dsh-app-center-model-retry",onClick:()=>void K(),children:a("retryAction")})]}),(0,fe.jsxs)("div",{className:"dsh-app-center-model-groups",children:[$.map(L=>(0,fe.jsxs)("div",{className:"dsh-app-center-model-group",children:[(0,fe.jsx)("div",{className:"dsh-app-center-model-group-title",children:L.name}),L.models.map(k=>{let O=q?.provider===L.id&&q?.model===k.id;return(0,fe.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":O,className:"dsh-app-center-model-opt","data-selected":O?"true":void 0,disabled:y,onClick:()=>{let Q=O?q?.reasoningEffort??k.reasoning?.defaultEffort:k.reasoning?.defaultEffort;T({provider:L.id,model:k.id,...Q?{reasoningEffort:Q}:{}})},children:[(0,fe.jsx)("span",{className:"dsh-app-center-model-opt-name",title:k.name,children:k.name}),O&&(0,fe.jsx)("span",{className:"dsh-app-center-model-check",children:(0,fe.jsx)(ii,{size:13})})]},`${L.id}/${k.id}`)})]},L.id)),!p&&$.length===0&&(0,fe.jsx)("div",{className:"dsh-app-center-model-status",children:a("modelEmpty")})]})]}),m==="effort"&&G&&q&&(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,fe.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>x("root"),children:["\u2039 ",a("modelEffortLabel")]})}),(0,fe.jsx)("div",{className:"dsh-app-center-model-groups",children:G.efforts.map(L=>{let k=Y===L.id;return(0,fe.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":k,className:"dsh-app-center-model-opt","data-selected":k?"true":void 0,disabled:y,onClick:()=>{T({provider:q.provider,model:q.model,reasoningEffort:L.id})},children:[(0,fe.jsx)("span",{className:"dsh-app-center-model-opt-name",children:L.name}),k&&(0,fe.jsx)("span",{className:"dsh-app-center-model-check",children:(0,fe.jsx)(ii,{size:13})})]},L.id)})})]})]})]})}function g0(e){let{modelBridge:a,sessionId:t,value:i,disabled:r=!1,autoSelectDefault:n=!0,onChange:o,loadCatalogOverride:l,selectModelOverride:s}=e,c=(0,xe.useMemo)(()=>!a||l||s?null:a.getNativeModelSlotEntry(),[a,l,s]),u=(0,fe.jsx)(xC,{...e});return a&&c?(0,fe.jsx)(xp,{fallback:u,children:(0,fe.jsx)(gC,{modelBridge:a,entry:c,sessionId:t,value:i,disabled:r,autoSelectDefault:n,onChange:o})}):u}var $a=ue(ia(),1);var vp=ue(Ve(),1),x0=()=>()=>{},vC=()=>{};function bC(e,a,t){let i=(0,$a.useSyncExternalStore)((0,$a.useCallback)(c=>e?e.subscribeSessions(c):x0(),[e]),(0,$a.useCallback)(()=>e?e.getSessionsSnapshot():void 0,[e])),r=(0,$a.useMemo)(()=>{try{return e?.getTimelineFace(a)}catch{return}},[e,a,i]),n=(0,$a.useSyncExternalStore)((0,$a.useCallback)(c=>r?r.subscribe(c):x0(),[r]),(0,$a.useCallback)(()=>r?r.getSnapshot():vC(),[r])),o=i?.projectionsBySession?.[a]?.values?.timeline,l=i?.byId?.[a]?.running;return{raw:n??o??t,liveRunning:l}}function bp({sessionBridge:e,t:a,sessionId:t,running:i,fallbackTimeline:r,suppressEmptyWorkingPill:n=!1,collapsible:o=!1,defaultCollapsed:l=!1,autoCollapseOnComplete:s=!1,className:c}){let{raw:u,liveRunning:d}=bC(e,t,r),f=d??i,p=(0,$a.useMemo)(()=>a("cancel")==="Cancel"?"en":"zh",[a]),b=(0,$a.useMemo)(()=>cp(u),[u]),y=(0,$a.useMemo)(()=>{if(!b||b.trees.length===0)return null;if(b.activeTreeId){let h=b.trees.find(g=>g.id===b.activeTreeId);if(h)return h}return b.trees[b.trees.length-1]??null},[b]);return!(0,$a.useMemo)(()=>!!(y&&y.tasks.some(h=>h.status!=="retired")),[y])&&!f?n?null:(0,vp.jsx)("p",{className:"dsh-app-center-idle-note",children:a("timelineIdleEmptyDesc")}):(0,vp.jsx)(Lu,{timeline:b??u,running:f,title:y?.title?void 0:a("timelineTitle"),locale:p,collapsible:o,defaultCollapsed:l,autoCollapseOnComplete:s,suppressEmptyWorkingPill:n,className:c})}var Me=ue(ia(),1);function yC(e,a,t=16e3){if(e.length===0||a<=0)return new Float32Array(0);if(a===t)return e;let i=a/t,r=Math.max(1,Math.round(e.length/i)),n=new Float32Array(r);for(let o=0;o<r;o+=1){let l=o*i,s=Math.floor(l),c=Math.min(s+1,e.length-1),u=l-s;n[o]=e[s]*(1-u)+e[c]*u}return n}function wC(e,a=16e3){let n=e.length*2,o=new ArrayBuffer(44+n),l=new DataView(o),s=(u,d)=>{for(let f=0;f<d.length;f+=1)l.setUint8(u+f,d.charCodeAt(f))};s(0,"RIFF"),l.setUint32(4,36+n,!0),s(8,"WAVE"),s(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,a,!0),l.setUint32(28,a*1*2,!0),l.setUint16(32,1*2,!0),l.setUint16(34,16,!0),s(36,"data"),l.setUint32(40,n,!0);let c=44;for(let u=0;u<e.length;u+=1){let d=Math.max(-1,Math.min(1,e[u])),f=d<0?Math.round(d*32768):Math.round(d*32767);l.setInt16(c,f,!0),c+=2}return new Uint8Array(o)}function LC(e){let t=[];for(let i=0;i<e.length;i+=32768){let r=e.subarray(i,Math.min(i+32768,e.length)),n="";for(let o=0;o<r.length;o+=1)n+=String.fromCharCode(r[o]);t.push(n)}return btoa(t.join(""))}function SC(e){let a=0;for(let r of e)a+=r.length;let t=new Float32Array(a),i=0;for(let r of e)t.set(r,i),i+=r.length;return t}async function yp(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let a=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),t=window.AudioContext||window.webkitAudioContext;if(!t){for(let u of a.getTracks())u.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let i=new t;if(i.state==="suspended")try{await i.resume()}catch{}let r=i.createMediaStreamSource(a),n=i.createScriptProcessor(4096,1,1),o=i.createGain();o.gain.value=0;let l=[],s=!0;n.onaudioprocess=u=>{if(!s)return;let d=u.inputBuffer.getChannelData(0),f=new Float32Array(d.length);if(f.set(d),l.push(f),e){let p=0;for(let y=0;y<d.length;y+=1)p+=d[y]*d[y];let b=Math.sqrt(p/Math.max(1,d.length));e(Math.min(1,b*5))}},r.connect(n),n.connect(o),o.connect(i.destination);let c=()=>{s=!1;try{n.disconnect()}catch{}try{r.disconnect()}catch{}try{o.disconnect()}catch{}for(let u of a.getTracks())try{u.stop()}catch{}try{i.close()}catch{}};return{cancel:()=>{c()},stop:async()=>{let u=i.sampleRate||48e3;c();let d=SC(l),f=yC(d,u,16e3),p=f.length/16e3;if(p<.25)throw new Error("RECORDING_TOO_SHORT");let b=wC(f,16e3);return{audioBase64:LC(b),durationSeconds:p,byteLength:b.byteLength}}}}var Fe=ue(Ve(),1);function v0(){if(typeof globalThis>"u")return null;let e=globalThis.DSHApp;return e?.stt&&typeof e.stt.recordStart=="function"&&typeof e.stt.recordStop=="function"?e.stt:null}var b0=320,CC=2800;function gl({speechBridge:e,t:a,speechAvailable:t,disabled:i=!1,compact:r=!1,mode:n="hybrid",transcribeAudioOverride:o,onTranscript:l}){let[s,c]=(0,Me.useState)("idle"),[u,d]=(0,Me.useState)("hold"),[f,p]=(0,Me.useState)(0),[b,y]=(0,Me.useState)(0),[C,h]=(0,Me.useState)(null),[g,m]=(0,Me.useState)(0),x=(0,Me.useRef)(null),w=(0,Me.useRef)("idle"),I=(0,Me.useRef)("hold"),A=(0,Me.useRef)(0),M=(0,Me.useRef)("none"),_=(0,Me.useRef)(null),U=(0,Me.useRef)(null),K=(0,Me.useRef)(0);w.current=s,I.current=u,(0,Me.useEffect)(()=>{if(e)return e.subscribeRemote(()=>m(W=>W+1))},[e]);let q=!!v0(),oe=t&&(!!o||(e?e.hasSpeechRemote():!1))||q,N=(0,Me.useCallback)(()=>{_.current!==null&&(window.clearInterval(_.current),_.current=null)},[]),G=(0,Me.useCallback)(()=>{U.current!==null&&(window.clearTimeout(U.current),U.current=null)},[]),Y=(0,Me.useCallback)((W,ce)=>{G(),h({short:W,detail:ce||W}),c("error"),U.current=window.setTimeout(()=>{h(null),c(J=>J==="error"?"idle":J)},CC)},[G]),le=(0,Me.useCallback)(W=>{W&&(W.kind==="browser"?W.session.cancel():(W.pollTimer!==null&&window.clearInterval(W.pollTimer),W.api.recordCancel?.().catch(()=>{})))},[]);(0,Me.useEffect)(()=>()=>{N(),G(),le(x.current),x.current=null},[le,N,G]);let $=(0,Me.useCallback)(async()=>{N();let W=x.current;if(x.current=null,!W){c("idle"),y(0),p(0);return}c("transcribing"),p(0);try{let ce="";if(W.kind==="helper"){W.pollTimer!==null&&window.clearInterval(W.pollTimer);let J=await W.api.recordStop({transcribe:!0});typeof J?.text=="string"&&J.text.trim()?ce=J.text.trim():typeof J?.wavBase64=="string"&&J.wavBase64&&(ce=o?await o(J.wavBase64):e?await e.transcribeAudio(J.wavBase64):"")}else{let J=await W.session.stop();ce=o?await o(J.audioBase64):e?await e.transcribeAudio(J.audioBase64):""}ce?(h(null),c("idle"),l(ce)):Y(a("voiceEmptyResult"))}catch(ce){let J=ce instanceof Error?ce.message:String(ce);J==="RECORDING_TOO_SHORT"?Y(a("voiceTooShort")):J==="SPEECH_UNAVAILABLE"?Y(a("voiceUnavailable")):Y(a("voiceErrorShort"),Nt(a,"voiceError",{error:J}))}finally{y(0)}},[N,e,l,Y,a,o]),T=(0,Me.useCallback)(()=>{N(),G(),w.current==="starting"&&(M.current="cancel"),le(x.current),x.current=null,h(null),c("idle"),p(0),y(0)},[le,G,N]),H=(0,Me.useCallback)(async W=>{if(!(i||!oe)&&!(w.current!=="idle"&&w.current!=="error")){G(),h(null),p(0),y(0),d(W),I.current=W,M.current="none",A.current=Date.now(),c("starting");try{let ce,J=v0();if(J)try{await J.recordStart();let j=typeof J.recordLevel=="function"?window.setInterval(()=>{J.recordLevel?.().then(S=>{typeof S?.level=="number"&&p(S.level)}).catch(()=>{})},120):null;ce={kind:"helper",api:J,pollTimer:j}}catch{ce={kind:"browser",session:await yp(S=>p(S))}}else ce={kind:"browser",session:await yp(S=>p(S))};let Ze=M.current;if(M.current="none",Ze==="cancel"){le(ce),c("idle");return}if(x.current=ce,K.current=Date.now(),Ze==="finish"){await $();return}Ze==="lock"&&(d("locked"),I.current="locked"),c("recording"),N(),_.current=window.setInterval(()=>{y((Date.now()-K.current)/1e3)},100)}catch(ce){M.current="none";let J=ce instanceof Error?ce.message:String(ce);/Permission|NotAllowed|denied/i.test(J)?Y(a("voicePermissionDenied"),J):Y(a("voiceErrorShort"),Nt(a,"voiceError",{error:J}))}}},[le,oe,G,N,i,$,Y,a]);(0,Me.useEffect)(()=>{if(s!=="recording"||u!=="locked")return;let W=ce=>{ce.key==="Escape"&&(ce.preventDefault(),T())};return window.addEventListener("keydown",W),()=>window.removeEventListener("keydown",W)},[s,u,T]);let P=(0,Me.useCallback)(W=>{if(!(W.button!==0&&W.pointerType==="mouse")&&(W.preventDefault(),!(i||!oe||w.current==="transcribing"))){if(w.current==="recording"&&I.current==="locked"){$();return}if(w.current==="starting"&&I.current==="locked"){T();return}if(n==="toggle"){H("locked");return}try{W.currentTarget.setPointerCapture(W.pointerId)}catch{}H("hold")}},[H,T,oe,i,$,n]),L=(0,Me.useCallback)(W=>{try{W.currentTarget.hasPointerCapture(W.pointerId)&&W.currentTarget.releasePointerCapture(W.pointerId)}catch{}if(n==="toggle"||I.current==="locked")return;let ce=Date.now()-A.current;if(w.current==="starting"){n==="hybrid"&&ce<b0?(M.current="lock",d("locked"),I.current="locked"):M.current="cancel";return}w.current==="recording"&&(n==="hybrid"&&ce<b0?(d("locked"),I.current="locked"):$())},[$,n]),k=(0,Me.useCallback)(W=>{if(W.key==="Escape"&&(w.current==="recording"||w.current==="starting")){W.preventDefault(),T();return}(W.key===" "||W.key==="Enter")&&!W.repeat&&(W.preventDefault(),w.current==="recording"?$():(w.current==="idle"||w.current==="error")&&H(n==="hold"?"hold":"locked"))},[H,T,$,n]),O=(0,Me.useCallback)(W=>{n==="hold"&&(W.key===" "||W.key==="Enter")&&(W.preventDefault(),w.current==="recording"&&$())},[$,n]),Q=a(n==="hold"?"voiceHoldOnlyLabel":n==="toggle"?"voiceToggleOnlyLabel":"voiceHoldLabel"),E=s==="recording"&&u==="locked",z=s==="recording"&&u==="hold",X=oe?s==="recording"?E?"recording-locked":"recording":s:"unavailable",re=oe?s==="error"&&C?C.detail:E?a("voiceTapStopLabel"):z?a("voiceReleaseLabel"):n==="hybrid"?a("voiceHybridHint"):Q:a("voiceUnavailable");return(0,Fe.jsxs)("span",{className:r?"dsh-app-center-voice-capsule dsh-app-center-voice-capsule-compact":"dsh-app-center-voice-capsule","data-state":X,title:re,children:[(0,Fe.jsx)("button",{type:"button",className:"dsh-app-center-voice-main",disabled:i||!oe||s==="transcribing","aria-label":re,"aria-pressed":s==="recording",onPointerDown:P,onPointerUp:L,onPointerCancel:()=>{I.current!=="locked"&&T()},onKeyDown:k,onKeyUp:O,children:s==="starting"||s==="transcribing"?(0,Fe.jsxs)(Fe.Fragment,{children:[(0,Fe.jsx)(Wn,{size:13}),(0,Fe.jsx)("span",{className:"dsh-app-center-voice-text",children:a(s==="starting"?"voiceStartingLabel":"voiceTranscribing")})]}):s==="recording"?(0,Fe.jsxs)(Fe.Fragment,{children:[E?(0,Fe.jsx)("span",{className:"dsh-app-center-voice-stop-dot","aria-hidden":"true",children:(0,Fe.jsx)(u0,{size:9})}):(0,Fe.jsx)("span",{className:"dsh-app-center-voice-rec-dot","aria-hidden":"true"}),(0,Fe.jsx)("span",{className:"dsh-app-center-voice-bars","aria-hidden":"true",children:[.55,.95,.72,1,.6].map((W,ce)=>{let J=Math.round(4+Math.min(1,f*W+.14)*10);return(0,Fe.jsx)("span",{className:"dsh-app-center-voice-bar",style:{height:`${J}px`}},ce)})}),(0,Fe.jsxs)("span",{className:"dsh-app-center-voice-timer dsh-app-center-num",children:[b.toFixed(1),"s"]}),(0,Fe.jsx)("span",{className:"dsh-app-center-voice-hint",children:a(E?"voiceTapStopLabel":"voiceReleaseLabel")})]}):s==="error"&&C?(0,Fe.jsxs)(Fe.Fragment,{children:[(0,Fe.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Fe.jsx)("circle",{cx:"8",cy:"8",r:"6"}),(0,Fe.jsx)("path",{d:"M8 5v3.5M8 11h.01"})]}),(0,Fe.jsx)("span",{className:"dsh-app-center-voice-text",role:"alert",children:C.short})]}):(0,Fe.jsxs)(Fe.Fragment,{children:[(0,Fe.jsx)(d0,{size:14}),(0,Fe.jsx)("span",{className:"dsh-app-center-voice-text",children:oe?Q:a("voiceUnavailable")})]})}),E&&(0,Fe.jsx)("button",{type:"button",className:"dsh-app-center-voice-cancel","aria-label":a("voiceCancelLabel"),title:a("voiceCancelLabel"),onClick:W=>{W.stopPropagation(),T()},children:(0,Fe.jsx)(Iu,{size:11})})]})}var zt=ue(Ve(),1);function kC(e){return e?{phase:e.phase==="tool"||e.phase==="subagent"?e.phase:"thinking",toolName:e.toolName,detail:e.detail,activeSubagents:e.activeSubagents,recentActions:e.recentActions}:null}function w0(e,a,t){if(t&&e.length<t.minCount)return a?{messages:[...e,{id:t.id,role:"user",text:t.text}],nextOptimistic:t}:{messages:e.length>0?e:[{id:t.id,role:"user",text:t.text}],nextOptimistic:null};if(a&&e.length>0){let i=e.length-1,r=e[i];if(r.role==="assistant"&&!r.streaming){let n=e.slice();return n[i]={...r,streaming:!0},{messages:n,nextOptimistic:null}}}return{messages:e,nextOptimistic:null}}function L0({sessionBridge:e,modelBridge:a,speechBridge:t,t:i,sessionId:r,appName:n,initialPrompt:o,isRunning:l,isCompleted:s,elapsedSec:c,lastError:u,notice:d,messages:f,lastAssistantText:p,fallbackNarrative:b,liveActivity:y,fallbackTimeline:C,approvalNode:h,askNode:g,compactMode:m=!1,steerText:x,sendingSteer:w,stopping:I,speechAvailable:A=!1,transcribeAudioOverride:M,onSteerChange:_,onSendSteer:U,onStop:K,selectedModel:q,onModelChange:oe,loadCatalogOverride:N,selectModelOverride:G,launching:Y=!1,onLaunchBuiltApp:le,onOpenAppDetail:$}){let T=(0,y0.useMemo)(()=>i("cancel")==="Cancel"?"en":"zh",[i]),H=l&&!g&&!h,P=(p??"").trim(),L=Q=>{let E=x.trim();_(E?`${E} ${Q}`:Q)},k=e?(0,zt.jsx)(bp,{sessionBridge:e,t:i,sessionId:r,running:l,fallbackTimeline:C,suppressEmptyWorkingPill:H||!!P,collapsible:!0,defaultCollapsed:s&&!l,autoCollapseOnComplete:!0}):C!=null?(0,zt.jsx)(bp,{t:i,sessionId:r,running:l,fallbackTimeline:C,suppressEmptyWorkingPill:!0,collapsible:!0,defaultCollapsed:s&&!l,autoCollapseOnComplete:!0}):null,O=(0,zt.jsxs)(zt.Fragment,{children:[(0,zt.jsx)(g0,{modelBridge:a,t:i,sessionId:r,value:q,compact:!0,disabled:w,onChange:oe,loadCatalogOverride:N,selectModelOverride:G}),(t||M)&&(0,zt.jsx)(gl,{speechBridge:t,t:i,speechAvailable:A,variant:"pill",compact:!0,disabled:w,transcribeAudioOverride:M,onTranscript:L})]});return(0,zt.jsx)("div",{className:m?"dsh-app-center-build-container dsh-app-center-build-container-compact":"dsh-app-center-build-container",children:(0,zt.jsx)(qb,{mode:"build",locale:T,compactMode:m,stepDisplayMode:"concise",collapsedReplyMode:"final-only",timelineAutoCollapse:!0,showHeader:!1,appName:n,initialPrompt:o,messages:f,lastAssistantText:p,fallbackNarrative:b,liveActivity:kC(y),customTimelineNode:k,approvalNode:h,askNode:g,isRunning:l,isCompleted:s,elapsedSec:c,lastError:u,notice:d,launching:Y,onLaunchBuiltApp:le,onOpenAppDetail:$,completionTitle:n||i("studioCompletionTitle"),completionDescription:i("studioCompletionDesc"),showComposer:!0,showVoice:!1,inputValue:x,onInputChange:_,onSend:(Q,E)=>U(Q,E),onStop:K,sending:w,stopping:I,placeholder:i("studioSteerPlaceholder"),composerTrailing:O})})}var S0=`
.dsh-app-center-page,
.dsh-app-center-dialog {
  /* ---- Exact Real DSH 0.4.0-rc.1 Host Token Mapping ---- */
  --ui-bg-canvas: var(--dsw-alias-bg-base);
  --ui-bg-base: var(--dsw-alias-bg-layer-1);
  --ui-bg-subtle: var(--dsw-alias-bg-module-platform);
  --ui-bg-muted: color-mix(in srgb, var(--dsw-alias-bg-module-platform) 76%, var(--dsw-alias-border-l2));
  --ui-bg-hover: var(--dsw-alias-interactive-bg-hover);
  --ui-bg-selected: var(--dsw-alias-interactive-bg-active, var(--dsw-alias-bg-module-platform));

  --ui-ink-1: var(--dsw-alias-label-primary);
  --ui-ink-2: var(--dsw-alias-label-secondary);
  --ui-ink-3: var(--dsw-alias-label-tertiary);
  --ui-ink-4: var(--dsw-alias-label-quaternary, var(--dsw-alias-label-tertiary));

  --ui-line-hairline: var(--dsw-alias-border-l1);
  --ui-line-1: var(--dsw-alias-border-l2);
  --ui-line-2: var(--dsw-alias-border-l3);
  --ui-line-3: var(--dsw-alias-border-l4, var(--dsw-alias-border-l3));

  /* Unified Accent Blue CTA (replaces clashing black --dsw-alias-button-primary-fill) */
  --ui-accent: var(--dsw-alias-state-business-primary);
  --ui-accent-hover: color-mix(in srgb, var(--dsw-alias-state-business-primary) 88%, var(--dsw-alias-label-primary));
  --ui-accent-soft: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent);
  --ui-accent-ring: color-mix(in srgb, var(--dsw-alias-state-business-primary) 26%, transparent);
  --ui-on-solid: var(--dsw-alias-label-primary-foreground);

  --ui-success: var(--dsw-alias-state-success-primary, var(--dsw-alias-state-business-primary));
  --ui-success-soft: color-mix(in srgb, var(--dsw-alias-state-success-primary, var(--dsw-alias-state-business-primary)) 11%, transparent);
  --ui-warn: var(--dsw-alias-state-warn-primary);
  --ui-warn-soft: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 11%, transparent);
  --ui-danger: var(--dsw-alias-state-error-primary);
  --ui-danger-soft: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);

  /* ---- Geometry & Density (Standard Production: 13.5px / 32px) ---- */
  --ui-base-size: 13.5px;
  --ui-base-leading: 20px;
  --ui-control-h: 32px;
  --ui-control-sm-h: 28px;
  --ui-control-lg-h: 38px;
  --ui-radius-xs: 5px;
  --ui-radius-sm: 8px;
  --ui-radius-md: 10px;
  --ui-radius-lg: 12px;
  --ui-radius-xl: 16px;
  --ui-tray-pad: 5px;

  /* ---- Critically Damped Motion (ZERO bounce / overshoot) ---- */
  --ui-dur-fast: 110ms;
  --ui-dur: 160ms;
  --ui-dur-collapse: 230ms;
  --ui-ease: cubic-bezier(0.22, 1, 0.36, 1);

  /* ---- Ambient Shadow Rings (Calm Hairline Production Depth) ---- */
  --ui-shadow-xs: 0 1px 2px color-mix(in srgb, var(--ui-ink-1) 3%, transparent);
  --ui-shadow-card: 0 0 0 1px var(--ui-line-hairline), 0 1px 2px color-mix(in srgb, var(--ui-ink-1) 3%, transparent);
  --ui-shadow-card-hover: 0 0 0 1px var(--ui-line-1), 0 10px 26px -12px color-mix(in srgb, var(--ui-ink-1) 13%, transparent);
  --ui-shadow-composer: 0 4px 18px -6px color-mix(in srgb, var(--ui-ink-1) 7%, transparent), 0 1px 3px color-mix(in srgb, var(--ui-ink-1) 4%, transparent);
  --ui-shadow-composer-focus: 0 0 0 1px var(--ui-accent), 0 0 0 3.5px var(--ui-accent-soft), 0 6px 22px -6px color-mix(in srgb, var(--ui-ink-1) 10%, transparent);
}

/* ---- Full-Bleed Borderless Shell ---- */

.dsh-app-center-page {
  position: relative;
  box-sizing: border-box;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: var(--ui-ink-1);
  background: var(--ui-bg-base);
  font-size: var(--ui-base-size);
  line-height: var(--ui-base-leading);
  letter-spacing: -0.006em;
  accent-color: var(--ui-accent);
  -webkit-font-smoothing: antialiased;
}

.dsh-app-center-view {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 28px clamp(20px, 4vw, 36px) 56px;
  box-sizing: border-box;
}

.dsh-app-center-scroll-onboarding {
  padding-top: calc(56px + var(--dsh-frame-top-clearance, 0px));
}

.dsh-app-center-container {
  box-sizing: border-box;
  width: 100%;
  max-width: 880px;
  margin: 0 auto;
}

.dsh-app-center-container-narrow {
  box-sizing: border-box;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
}

.dsh-app-center-container-detail {
  box-sizing: border-box;
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
}

.dsh-app-center-container-settings {
  box-sizing: border-box;
  width: 100%;
  max-width: 680px;
  margin: 0 auto;
}

.dsh-app-center-num {
  font-variant-numeric: tabular-nums;
}

.dsh-app-center-mono {
  font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0;
}

/* ---- Full-Bleed Borderless Top Bar (52px + macOS frame clearance) ---- */

.dsh-app-center-topbar {
  flex: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: calc(52px + var(--dsh-frame-top-clearance, 0px));
  padding: var(--dsh-frame-top-clearance, 0px) clamp(18px, 3vw, 28px) 0;
  border-bottom: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
}

.dsh-app-center-topbar-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-topbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-app-center-topbar-hint {
  font-size: 12px;
  color: var(--ui-ink-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-app-center-title {
  margin: 0;
  font-size: 15.5px;
  line-height: 22px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: var(--ui-ink-1);
}

.dsh-app-center-title-count {
  font-size: 12.5px;
  color: var(--ui-ink-3);
}

.dsh-app-center-breadcrumb {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-size: 13px;
  color: var(--ui-ink-3);
}

.dsh-app-center-breadcrumb-sep {
  color: var(--ui-ink-4);
  user-select: none;
}

.dsh-app-center-breadcrumb-current {
  color: var(--ui-ink-1);
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ---- Concentric Double-Tray (Active Build Banner, Completion Card, HITL, Mode Selector) ---- */

.dsh-app-center-tray {
  box-sizing: border-box;
  padding: var(--ui-tray-pad);
  border-radius: 17px;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-tray-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
  padding: 5px 12px 9px;
}

.dsh-app-center-tray-inner {
  box-sizing: border-box;
  border-radius: var(--ui-radius-lg);
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), var(--ui-shadow-xs);
}

/* ---- Compact Search Input (Soft Subtle Fill, Zero Harsh Border) ---- */

.dsh-app-center-search {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  width: 210px;
  padding: 0 8px 0 10px;
  border-radius: var(--ui-radius-sm);
  border: 0;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-3);
  transition: background-color var(--ui-dur) var(--ui-ease), box-shadow var(--ui-dur) var(--ui-ease);
}

.dsh-app-center-search:focus-within {
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-accent), 0 0 0 3px var(--ui-accent-soft);
  color: var(--ui-ink-1);
}

.dsh-app-center-search-icon {
  flex: none;
}

.dsh-app-center-search-input {
  width: 100%;
  min-width: 0;
  border: 0;
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 12.5px;
  outline: none;
  box-shadow: none;
  appearance: none;
  -webkit-appearance: none;
}

.dsh-app-center-search-input:focus,
.dsh-app-center-search-input:focus-visible {
  border: 0;
  outline: none;
  box-shadow: none;
}

.dsh-app-center-search-input::placeholder {
  color: var(--ui-ink-4);
}

.dsh-app-center-search-clear {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--ui-ink-3);
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-search-clear:hover {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-search-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 56px 16px;
  color: var(--ui-ink-2);
  font-size: 13.5px;
}

.dsh-app-center-loading-state {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 64px 16px;
  color: var(--ui-ink-3);
  font-size: 13px;
}

/* ---- Segmented Control ---- */

.dsh-app-center-mode-switch {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  box-sizing: border-box;
  height: var(--ui-control-h);
  padding: 2px;
  border-radius: calc(var(--ui-radius-sm) + 2px);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-mode-option {
  box-sizing: border-box;
  height: 28px;
  margin: 0;
  padding: 0 12px;
  border: 0;
  border-radius: var(--ui-radius-xs);
  background: transparent;
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12px;
  line-height: 17px;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

.dsh-app-center-mode-option[aria-pressed=true] {
  background: var(--ui-bg-base);
  color: var(--ui-ink-1);
  font-weight: 500;
  box-shadow: 0 0 0 1px var(--ui-line-hairline), var(--ui-shadow-xs);
}

@media (hover: hover) {
  .dsh-app-center-mode-option:hover:not([aria-pressed=true]) {
    color: var(--ui-ink-1);
  }
}

/* ---- Status Pills, Dots & Spinner ---- */

.dsh-app-center-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  border: 0;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font-size: 11.5px;
  line-height: 16px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.dsh-app-center-pill[data-tone='business'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-pill[data-tone='warn'] {
  background: var(--ui-warn-soft);
  color: var(--ui-warn);
}

.dsh-app-center-pill[data-tone='error'] {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

.dsh-app-center-pill[data-tone='success'] {
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

.dsh-app-center-status-inline {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--ui-ink-3);
  white-space: nowrap;
}

.dsh-app-center-status-inline[data-tone='success'] {
  color: var(--ui-success);
}

.dsh-app-center-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--ui-line-3);
}

.dsh-app-center-dot[data-state='online'],
.dsh-app-center-dot[data-state='done'] {
  background: var(--ui-success);
}

.dsh-app-center-dot[data-state='active'] {
  background: var(--ui-accent);
  animation: dsh-app-center-pulse 1.6s ease-in-out infinite;
}

.dsh-app-center-dot[data-state='warn'] {
  background: var(--ui-warn);
}

.dsh-app-center-dot[data-state='error'] {
  background: var(--ui-danger);
}

@keyframes dsh-app-center-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}

.dsh-app-center-spinner {
  flex: none;
  animation: dsh-app-center-spin 960ms linear infinite;
}

@keyframes dsh-app-center-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* ---- Buttons (Unified Accent Blue Primary + Soft Tonal Secondary) ---- */

.dsh-app-center-button {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: var(--ui-control-h);
  margin: 0;
  padding: 0 13px;
  border: 0;
  border-radius: var(--ui-radius-sm);
  font: inherit;
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  color: var(--ui-ink-1);
  background: transparent;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease, opacity var(--ui-dur-fast) ease, box-shadow var(--ui-dur-fast) ease;
}

.dsh-app-center-button:disabled {
  cursor: not-allowed;
  opacity: 0.42;
}

.dsh-app-center-button-primary {
  background: var(--ui-accent);
  color: var(--ui-on-solid);
}

.dsh-app-center-button-subtle {
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
}

.dsh-app-center-button-outline {
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
}

.dsh-app-center-button-ghost {
  color: var(--ui-ink-2);
}

.dsh-app-center-button-danger {
  color: var(--ui-danger);
  background: var(--ui-danger-soft);
}

.dsh-app-center-button-danger-solid {
  background: var(--ui-danger);
  color: var(--ui-on-solid);
}

.dsh-app-center-button-md {
  height: var(--ui-control-lg-h);
  padding: 0 20px;
  font-size: 13.5px;
  border-radius: var(--ui-radius-md);
}

.dsh-app-center-button-sm {
  height: var(--ui-control-sm-h);
  padding: 0 10px;
  font-size: 12px;
}

.dsh-app-center-button-icon {
  width: var(--ui-control-h);
  padding: 0;
}

.dsh-app-center-button-icon.dsh-app-center-button-sm {
  width: var(--ui-control-sm-h);
}

@media (hover: hover) {
  .dsh-app-center-button-primary:hover:not(:disabled) {
    background: var(--ui-accent-hover);
  }
  .dsh-app-center-button-subtle:hover:not(:disabled),
  .dsh-app-center-button-outline:hover:not(:disabled) {
    background: var(--ui-bg-selected);
  }
  .dsh-app-center-button-ghost:hover:not(:disabled) {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
  .dsh-app-center-button-danger:hover:not(:disabled) {
    background: color-mix(in srgb, var(--ui-danger) 16%, transparent);
  }
  .dsh-app-center-button-danger-solid:hover:not(:disabled) {
    opacity: 0.9;
  }
}

/* Focus rings ONLY on keyboard-navigated discrete controls \u2014 NEVER on text inputs/textareas */
.dsh-app-center-page :is(button, a, [role='button'], [role='radio'], [role='checkbox'], [role='switch'], [role='tab'], [role='combobox']):focus-visible,
.dsh-app-center-dialog :is(button, input[type='checkbox'], input[type='radio'], [role='combobox']):focus-visible {
  outline: 2px solid var(--ui-accent);
  outline-offset: 2px;
}

/* Strictly suppress accidental browser outline boxes on ALL text/number inputs & textareas */
.dsh-app-center-page :is(input:not([type='checkbox']):not([type='radio']), textarea),
.dsh-app-center-page :is(input:not([type='checkbox']):not([type='radio']), textarea):focus,
.dsh-app-center-page :is(input:not([type='checkbox']):not([type='radio']), textarea):focus-visible,
.dsh-app-center-dialog :is(input:not([type='checkbox']):not([type='radio']), textarea),
.dsh-app-center-dialog :is(input:not([type='checkbox']):not([type='radio']), textarea):focus,
.dsh-app-center-dialog :is(input:not([type='checkbox']):not([type='radio']), textarea):focus-visible {
  outline: none;
}

/* Prevent accidental bright text selection highlight when clicking chrome, tabs, switches, or toggle rows */
.dsh-app-center-page :is(
  button,
  [role='tab'],
  [role='switch'],
  [role='combobox'],
  .dsh-app-center-interop-toggle-row,
  .dsh-app-center-cap-summary-btn,
  .dsh-app-center-checkbox-row,
  .dsh-app-center-target-app-row,
  .dsh-app-center-target-action-row,
  .dsh-app-center-choice,
  .dsh-app-center-settings-row-title
),
.dsh-app-center-dialog :is(
  button,
  [role='tab'],
  [role='switch'],
  [role='combobox'],
  .dsh-app-center-checkbox-row
) {
  user-select: none;
  -webkit-user-select: none;
}

.dsh-app-center-icon-button {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--ui-radius-sm);
  background: transparent;
  color: var(--ui-ink-3);
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-icon-button:hover {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

/* ---- Notice ---- */

.dsh-app-center-notice {
  margin: 0 0 18px;
  padding: 9px 13px;
  border-radius: var(--ui-radius-md);
  border: 0;
  background: var(--ui-bg-subtle);
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-2);
}

.dsh-app-center-notice[data-kind=error] {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

/* ---- Streamlined Onboarding ---- */

.dsh-app-center-onboarding {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 660px;
  margin: 0 auto;
  gap: 24px;
}

.dsh-app-center-onboarding-hero {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: center;
}

.dsh-app-center-onboarding-title {
  margin: 0;
  font-size: 24px;
  line-height: 32px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--ui-ink-1);
}

.dsh-app-center-onboarding-subtitle {
  margin: 0;
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-ink-2);
}

.dsh-app-center-choices {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.dsh-app-center-choice {
  display: flex;
  flex-direction: column;
  gap: 6px;
  box-sizing: border-box;
  padding: 16px 18px;
  border: 0;
  border-radius: var(--ui-radius-lg);
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), var(--ui-shadow-xs);
  color: var(--ui-ink-1);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: box-shadow var(--ui-dur) var(--ui-ease), background-color var(--ui-dur-fast) ease;
}

.dsh-app-center-choice[data-selected=true] {
  background: color-mix(in srgb, var(--ui-accent) 4%, var(--ui-bg-base));
  box-shadow: 0 0 0 1.5px var(--ui-accent), var(--ui-shadow-xs);
}

@media (hover: hover) {
  .dsh-app-center-choice:hover:not([data-selected=true]) {
    box-shadow: 0 0 0 1px var(--ui-line-2), var(--ui-shadow-xs);
  }
}

.dsh-app-center-choice-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.dsh-app-center-choice-title {
  font-size: 14.5px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-choice-radio {
  flex: none;
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--ui-accent);
  cursor: pointer;
}

.dsh-app-center-radio-dot {
  flex: none;
  width: 15px;
  height: 15px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1.5px solid var(--ui-line-3);
  transition: border-color var(--ui-dur-fast) ease, border-width var(--ui-dur-fast) ease;
}

.dsh-app-center-radio-dot[data-selected='true'] {
  border-color: var(--ui-accent);
  border-width: 4.5px;
}

.dsh-app-center-choice-hint {
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
  color: var(--ui-ink-2);
}

.dsh-app-center-choice-description {
  font-size: 12.5px;
  line-height: 19px;
  color: var(--ui-ink-3);
}

.dsh-app-center-onboarding-actions {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

/* ---- Active Build Banner (Studio Re-entry on Home) ---- */

.dsh-app-center-active-builds {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 22px;
}

.dsh-app-center-active-build-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 16px;
  padding: 12px 15px;
}

.dsh-app-center-active-build-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1 1 240px;
}

.dsh-app-center-active-build-text {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px 10px;
  min-width: 0;
}

.dsh-app-center-active-build-name {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-active-build-meta {
  font-size: 12.5px;
  color: var(--ui-ink-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ---- HITL Permission Approval Tray ---- */

.dsh-app-center-approval-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 22px;
}

.dsh-app-center-approval-tray {
  background: color-mix(in srgb, var(--ui-warn) 7%, var(--ui-bg-subtle));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-warn) 28%, transparent);
}

.dsh-app-center-approval-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 16px;
  padding: 14px 16px;
}

.dsh-app-center-approval-body {
  flex: 1 1 300px;
  min-width: 0;
}

.dsh-app-center-approval-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
  color: var(--ui-ink-1);
}

.dsh-app-center-approval-icon {
  color: var(--ui-warn);
  flex: none;
}

.dsh-app-center-approval-summary {
  margin: 0;
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-ink-1);
}

.dsh-app-center-approval-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

/* ---- DSH-Native Composer Card & Sliding Switch (mirrors InputBar.module.css & Switch.module.css) ---- */

.dsh-app-center-instant-studio {
  width: 100%;
  max-width: var(--dsh-composer-card-max-width, 764px);
  margin: 20px auto 0;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.dsh-app-center-instant-hero {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-instant-heading {
  margin: 0;
  font-size: 26px;
  line-height: 34px;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--ui-ink-1);
}

.dsh-app-center-instant-sub {
  margin: 0;
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-ink-3);
}

.dsh-app-center-composer {
  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  max-width: var(--dsh-composer-card-max-width, 764px);
  margin: 0 auto;
  padding-top: 8px;
  border: 0;
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-panel, 16px);
  background: var(--dsw-specific-input-major, var(--ui-bg-base));
  box-shadow: var(--dsw-elevation-soft, var(--ui-shadow-composer));
  font-size: var(--dsh-content-font-size, 14px);
  line-height: calc(24px + var(--dsh-content-font-delta, 0px));
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
  transition: box-shadow var(--ui-dur) var(--ui-ease);
}

.dsh-app-center-composer:focus-within {
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l3, var(--ui-line-2));
}

.dsh-app-center-composer-scroll {
  max-height: 200px;
  overflow-y: auto;
  margin-right: 4px;
}

.dsh-app-center-textarea {
  display: block;
  width: 100%;
  min-height: 52px;
  max-height: 200px;
  box-sizing: border-box;
  margin: 0;
  padding: 4px 10px 0 14px;
  border: 0;
  background: transparent;
  color: var(--ui-ink-1);
  font-family: var(--dsw-font-family, inherit);
  font-size: inherit;
  line-height: inherit;
  resize: none;
  overflow-y: auto;
  outline: none;
  box-shadow: none;
  appearance: none;
  -webkit-appearance: none;
  caret-color: var(--dsw-alias-state-business-primary);
}

.dsh-app-center-textarea:focus,
.dsh-app-center-textarea:focus-visible {
  border: 0;
  outline: none;
  box-shadow: none;
}

.dsh-app-center-textarea-docked {
  min-height: 36px;
  max-height: 140px;
}

.dsh-app-center-textarea::placeholder {
  color: var(--dsw-alias-label-caption, var(--ui-ink-4));
}

.dsh-app-center-textarea:disabled {
  color: var(--ui-ink-3);
  cursor: not-allowed;
}

.dsh-app-center-composer-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 2px 8px 6px 12px;
  min-width: 0;
  container-type: inline-size;
}

.dsh-app-center-composer-tools,
.dsh-app-center-composer-trailing {
  display: flex;
  align-items: center;
  min-width: 0;
}

.dsh-app-center-composer-tools {
  gap: 12px;
}

.dsh-app-center-composer-trailing {
  flex: none;
  margin-left: auto;
  gap: 8px;
}

/* Native DSH-parity Toggle Switch (mirrors ui-primitives Switch.module.css) */
.dsh-app-center-switch-field {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 28px;
  user-select: none;
}

.dsh-app-center-switch {
  box-sizing: border-box;
  position: relative;
  flex: 0 0 auto;
  width: 32px;
  height: 18px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  background: var(--dsw-alias-border-l3, var(--ui-line-2));
  cursor: pointer;
  transition: background-color 140ms ease;
}

.dsh-app-center-switch[aria-checked='true'] {
  background: var(--dsw-alias-state-business-primary, var(--ui-accent));
}

.dsh-app-center-switch:disabled {
  cursor: default;
  opacity: 0.5;
}

.dsh-app-center-switch-thumb {
  display: block;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--dsw-static-neutral-bluish-00, white);
  box-shadow: var(--ui-shadow-xs);
  transition: transform 140ms var(--ui-ease);
}

.dsh-app-center-switch[aria-checked='false'] .dsh-app-center-switch-thumb {
  background: var(--dsw-alias-switch-thumb, var(--ui-bg-base));
}

.dsh-app-center-switch[aria-checked='true'] .dsh-app-center-switch-thumb {
  transform: translateX(14px);
}

.dsh-app-center-switch-label {
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-ink-2);
  cursor: pointer;
  white-space: nowrap;
  transition: color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-switch-field:hover .dsh-app-center-switch-label {
    color: var(--ui-ink-1);
  }
}

/* Primary 34px circular Send / Stop button (mirrors InputBar.module.css .primary) */
.dsh-app-center-composer-send {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--dsw-alias-button-info-fill, var(--ui-accent));
  color: var(--dsw-static-neutral-bluish-00, white);
  cursor: pointer;
  transform: translateY(-2px);
  transition: background-color 100ms ease, opacity 100ms ease;
}

.dsh-app-center-composer-send:disabled {
  opacity: 0.4;
  cursor: default;
}

.dsh-app-center-composer-send-stop {
  background: var(--dsw-alias-button-primary-fill, var(--ui-ink-1));
  color: var(--dsw-alias-label-primary-foreground, var(--ui-on-solid));
}

.dsh-app-center-composer-stop-secondary {
  display: grid;
  place-items: center;
  flex: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, opacity var(--ui-dur-fast) ease;
}

.dsh-app-center-composer-stop-secondary:disabled {
  opacity: 0.45;
  cursor: default;
}

@media (hover: hover) {
  .dsh-app-center-composer-send:hover:not(:disabled) {
    background: var(--dsw-alias-button-info-hover, var(--ui-accent-hover));
  }
  .dsh-app-center-composer-send-stop:hover:not(:disabled) {
    opacity: 0.88;
  }
  .dsh-app-center-composer-stop-secondary:hover:not(:disabled) {
    background: color-mix(in srgb, var(--ui-danger) 18%, transparent);
  }
}

.dsh-app-center-composer-submit {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 15px;
  border: 0;
  border-radius: 999px;
  background: var(--ui-accent);
  color: var(--ui-on-solid);
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, opacity var(--ui-dur-fast) ease;
}

.dsh-app-center-composer-submit-sm {
  height: 28px;
  padding: 0 12px;
  font-size: 12px;
}

.dsh-app-center-composer-submit:disabled {
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-3);
  cursor: not-allowed;
}

@media (hover: hover) {
  .dsh-app-center-composer-submit:hover:not(:disabled) {
    background: var(--ui-accent-hover);
  }
}

/* ---- Version B Tactile Miniature Desktop Previews ---- */

.dsh-app-center-starter-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dsh-app-center-quick-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-ink-3);
}

.dsh-app-center-starter-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.dsh-app-center-preview-card {
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 0;
  border: 0;
  border-radius: 14px;
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
  color: var(--ui-ink-1);
  font: inherit;
  text-align: left;
  overflow: hidden;
  cursor: pointer;
  transition: box-shadow var(--ui-dur) var(--ui-ease), transform var(--ui-dur) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-preview-card:hover {
    box-shadow: var(--ui-shadow-card-hover);
    transform: translateY(-1px);
  }
}

.dsh-app-center-mini-stage {
  height: 118px;
  background: var(--ui-bg-subtle);
  padding: 14px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.dsh-app-center-mini-stage-menubar {
  padding: 0;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
}

.dsh-app-center-mini-float {
  width: 226px;
  max-width: 100%;
  border-radius: 12px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 16px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-mini-float-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-app-center-mini-title {
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-mini-kbd {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font-size: 11px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

.dsh-app-center-mini-float-row {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.dsh-app-center-mini-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--ui-line-3);
}

.dsh-app-center-mini-dot[data-tone='accent'] {
  background: var(--ui-accent);
}

.dsh-app-center-mini-dot[data-tone='success'] {
  background: var(--ui-success);
}

.dsh-app-center-mini-wave {
  flex: none;
  display: inline-flex;
  align-items: flex-end;
  gap: 2px;
  height: 13px;
}

.dsh-app-center-mini-wave > span {
  width: 2px;
  border-radius: 999px;
  background: var(--ui-accent);
}

.dsh-app-center-mini-muted {
  font-size: 11.5px;
  line-height: 16px;
  color: var(--ui-ink-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-mini-menubar {
  height: 24px;
  padding: 0 12px;
  border-bottom: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-ink-2);
}

.dsh-app-center-mini-tray-mark {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--ui-accent);
}

.dsh-app-center-mini-popover-wrap {
  flex: 1;
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  padding: 8px 12px;
}

.dsh-app-center-mini-popover {
  width: 204px;
  max-width: 100%;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-mini-popover-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.dsh-app-center-mini-play {
  font-size: 11px;
  font-weight: 600;
  color: var(--ui-accent);
}

.dsh-app-center-mini-skel {
  height: 5px;
  border-radius: 999px;
  background: var(--ui-bg-muted);
}

.dsh-app-center-mini-window {
  width: 232px;
  max-width: 100%;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-mini-winbar {
  height: 24px;
  padding: 0 10px;
  border-bottom: 1px solid var(--ui-line-hairline);
  display: flex;
  align-items: center;
  gap: 4px;
}

.dsh-app-center-mini-traffic {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--ui-line-2);
}

.dsh-app-center-mini-winmeta {
  margin-left: auto;
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-success);
}

.dsh-app-center-mini-winbody {
  padding: 10px 11px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-mini-winrow {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dsh-app-center-mini-timer {
  width: 180px;
  border-radius: 12px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  padding: 11px 14px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-mini-timer-digits {
  font-size: 21px;
  line-height: 24px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--ui-ink-1);
}

.dsh-app-center-mini-timer-caption {
  font-size: 11px;
  color: var(--ui-ink-3);
}

.dsh-app-center-mini-timer-track {
  height: 4px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  overflow: hidden;
}

.dsh-app-center-mini-timer-fill {
  width: 66%;
  height: 100%;
  border-radius: 999px;
  background: var(--ui-accent);
}

.dsh-app-center-preview-foot {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 14px 14px;
}

.dsh-app-center-preview-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-app-center-preview-name {
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-preview-form {
  flex: none;
  font-size: 11.5px;
  color: var(--ui-ink-3);
  white-space: nowrap;
}

.dsh-app-center-preview-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ---- Version B App Library Grid (Shadow-Ring Cards) ---- */

.dsh-app-center-app-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.dsh-app-center-app-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  border: 0;
  border-radius: 14px;
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
  cursor: pointer;
  transition: box-shadow var(--ui-dur) var(--ui-ease), transform var(--ui-dur) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-app-card:hover {
    box-shadow: var(--ui-shadow-card-hover);
    transform: translateY(-1px);
  }
}

.dsh-app-center-app-card-top {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

/* macOS Squircle Icon Tile (border-radius: 22%) */
.dsh-app-center-squircle {
  flex: none;
  width: 44px;
  height: 44px;
  aspect-ratio: 1 / 1;
  border-radius: 22%;
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.dsh-app-center-squircle img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dsh-app-center-squircle-sm {
  width: 38px;
  height: 38px;
}

.dsh-app-center-squircle-lg {
  width: 56px;
  height: 56px;
}

.dsh-app-center-app-info {
  flex: 1;
  min-width: 0;
}

.dsh-app-center-app-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-app-center-app-name {
  margin: 0;
  font-size: 14.5px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-form-meta {
  font-size: 12px;
  color: var(--ui-ink-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-app-center-app-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 19px;
  color: var(--ui-ink-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.dsh-app-center-chip-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.dsh-app-center-chip {
  display: inline-flex;
  align-items: center;
  min-height: 21px;
  max-width: 100%;
  box-sizing: border-box;
  padding: 2px 8px;
  border-radius: 999px;
  border: 0;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font-size: 11.5px;
  line-height: 16px;
}

.dsh-app-center-chip[data-risk='high'] {
  background: var(--ui-warn-soft);
  color: var(--ui-warn);
}

.dsh-app-center-app-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-app-foot-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.dsh-app-center-app-foot-actions .dsh-app-center-button-ghost {
  color: var(--ui-ink-3);
}

@media (hover: hover) {
  .dsh-app-center-app-foot-actions .dsh-app-center-button-ghost:hover:not(:disabled) {
    color: var(--ui-ink-1);
  }
}

/* ---- Dedicated Settings Center ---- */

.dsh-app-center-settings {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.dsh-app-center-settings-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-settings-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.dsh-app-center-settings-label {
  margin: 0;
  padding: 0 2px;
  font-size: 12px;
  line-height: 18px;
  font-weight: 500;
  color: var(--ui-ink-3);
}

.dsh-app-center-settings-card {
  border-radius: var(--ui-radius-lg);
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
  overflow: hidden;
}

.dsh-app-center-settings-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 16px;
  padding: 14px 16px;
}

.dsh-app-center-settings-row + .dsh-app-center-settings-row {
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-settings-row-info {
  flex: 1 1 260px;
  min-width: 0;
}

.dsh-app-center-settings-row-title {
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 500;
  color: var(--ui-ink-1);
}

.dsh-app-center-settings-row-desc {
  margin-top: 2px;
  font-size: 12px;
  line-height: 18px;
  color: var(--ui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ---- Frameless App Detail (Version B) ---- */

.dsh-app-center-menu-wrap {
  position: relative;
}

.dsh-app-center-popover-menu {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 40;
  min-width: 196px;
  padding: 5px;
  border-radius: var(--ui-radius-md);
  border: 0;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-1), var(--dsw-elevation-prominent);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dsh-app-center-menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 32px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--ui-radius-xs);
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 12.5px;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease;
}

.dsh-app-center-menu-item:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

@media (hover: hover) {
  .dsh-app-center-menu-item:hover:not(:disabled) {
    background: var(--ui-bg-hover);
  }
}

.dsh-app-center-menu-item-danger {
  color: var(--ui-danger);
}

.dsh-app-center-menu-sep {
  height: 1px;
  margin: 4px 6px;
  background: var(--ui-line-hairline);
}

/* Frameless Hero \u2014 NO outer card box, separated by crisp hairline */
.dsh-app-center-detail-hero {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 0 0 24px;
  border-bottom: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-detail-identity {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  min-width: 0;
}

.dsh-app-center-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 10px;
}

.dsh-app-center-detail-title {
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: -0.024em;
  color: var(--ui-ink-1);
}

.dsh-app-center-detail-meta {
  margin-top: 4px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-3);
}

.dsh-app-center-detail-desc {
  margin: 10px 0 0;
  font-size: 13.5px;
  line-height: 21px;
  color: var(--ui-ink-2);
}

.dsh-app-center-detail-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-app-center-detail-sessions {
  margin-top: 22px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

/* ---- Bottom-Underlined Tabs (Frameless) ---- */

.dsh-app-center-tabstrip {
  display: flex;
  align-items: center;
  gap: 20px;
  border-bottom: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 38px;
  padding: 0 2px;
  border: 0;
  background: transparent;
  color: var(--ui-ink-3);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: color var(--ui-dur-fast) ease;
}

.dsh-app-center-tab::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  border-radius: 999px 999px 0 0;
  background: transparent;
  transition: background-color var(--ui-dur-fast) ease;
}

.dsh-app-center-tab[aria-selected='true'] {
  color: var(--ui-ink-1);
}

.dsh-app-center-tab[aria-selected='true']::after {
  background: var(--ui-accent);
}

.dsh-app-center-tab-count {
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-ink-3);
}

/* ---- Frameless Conversations List ---- */

.dsh-app-center-session-body {
  padding-top: 8px;
}

.dsh-app-center-session-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dsh-app-center-session-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  box-sizing: border-box;
  min-height: 44px;
  padding: 8px 10px;
  margin: 0 -10px;
  width: calc(100% + 20px);
  border: 0;
  border-radius: var(--ui-radius-md);
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-session-row:hover {
    background: var(--ui-bg-subtle);
  }
}

.dsh-app-center-session-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-session-title {
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-session-right {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-ink-3);
}

.dsh-app-center-session-action-pill {
  font-size: 11.5px;
  font-weight: 500;
  color: var(--ui-accent);
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--ui-accent-soft);
  white-space: nowrap;
}

.dsh-app-center-session-empty {
  padding: 36px 16px;
  text-align: center;
  font-size: 13px;
  color: var(--ui-ink-3);
}

/* ---- Unified Self-Contained Dual-Mode Voice Capsule (Hold + Tap, zero external overflow) ---- */

.dsh-app-center-voice-capsule {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  height: 30px;
  max-width: 248px;
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, var(--ui-ink-2));
  overflow: hidden;
  user-select: none;
  touch-action: none;
  transition:
    background-color 140ms var(--ui-ease),
    color 140ms var(--ui-ease),
    box-shadow 140ms var(--ui-ease);
}

.dsh-app-center-voice-capsule-compact {
  height: 28px;
}

.dsh-app-center-voice-capsule[data-state='idle'] {
  border-radius: var(--dsw-radius-sm, 8px);
}

@media (hover: hover) {
  .dsh-app-center-voice-capsule[data-state='idle']:hover {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-voice-capsule[data-state='starting'],
.dsh-app-center-voice-capsule[data-state='transcribing'] {
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-voice-capsule[data-state='recording'],
.dsh-app-center-voice-capsule[data-state='recording-locked'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1px var(--ui-accent-ring);
}

.dsh-app-center-voice-capsule[data-state='error'] {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-danger) 28%, transparent);
}

.dsh-app-center-voice-capsule[data-state='unavailable'] {
  color: var(--ui-ink-3);
  opacity: 0.45;
}

.dsh-app-center-voice-main {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 100%;
  min-width: 0;
  padding: 0 9px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  white-space: nowrap;
  cursor: pointer;
}

.dsh-app-center-voice-main:disabled {
  cursor: not-allowed;
}

.dsh-app-center-voice-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-voice-hint {
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}

.dsh-app-center-voice-rec-dot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: currentColor;
  animation: dsh-app-center-pulse 1.1s ease-in-out infinite;
}

.dsh-app-center-voice-stop-dot {
  flex: none;
  width: 16px;
  height: 16px;
  border-radius: 999px;
  background: var(--ui-accent);
  color: var(--dsw-static-neutral-bluish-00, white);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dsh-app-center-voice-bars {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 14px;
}

.dsh-app-center-voice-bar {
  width: 2px;
  border-radius: 999px;
  background: currentColor;
  transition: height 80ms ease;
}

.dsh-app-center-voice-timer {
  flex: none;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.dsh-app-center-voice-cancel {
  appearance: none;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 100%;
  padding: 0 2px 0 0;
  border: 0;
  border-left: 1px solid color-mix(in srgb, var(--ui-accent) 22%, transparent);
  background: transparent;
  color: inherit;
  cursor: pointer;
  opacity: 0.78;
  transition: opacity 100ms ease, background-color 100ms ease;
}

@media (hover: hover) {
  .dsh-app-center-voice-cancel:hover {
    opacity: 1;
    background: color-mix(in srgb, var(--ui-accent) 14%, transparent);
  }
}

/* ---- DSH-Native Build Stream (mirrors ChatView.module.css & AssistantMarkdown.module.css) ---- */

.dsh-app-center-stream-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 20px clamp(18px, 4vw, 32px) 20px;
  box-sizing: border-box;
}

.dsh-app-center-stream {
  width: 100%;
  max-width: var(--dsh-chat-content-width, 748px);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.dsh-app-center-user-row {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.dsh-app-center-user-bubble {
  max-width: min(525px, 82%);
  padding: 10px 16px;
  border-radius: var(--dsw-radius-xl, 16px);
  background: var(--dsw-specific-bubble, var(--ui-bg-subtle));
  color: var(--ui-ink-1);
  font-size: var(--dsh-content-font-size, 14px);
  line-height: calc(22px + var(--dsh-content-font-delta, 0px));
  white-space: pre-wrap;
  word-break: break-word;
}

.dsh-app-center-ai-block {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-ai-prose {
  margin: 0;
  font-size: var(--dsh-content-font-size, 14px);
  line-height: calc(24px + var(--dsh-content-font-delta, 0px));
  color: var(--ui-ink-2);
}

/* Subtle DSH-native Running Activity Strip (mirrors ChatView.module.css .running) */
.dsh-app-center-running-strip {
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: var(--dsw-alias-label-deep-diving, var(--ui-ink-2));
}

.dsh-app-center-running-divider {
  width: 100%;
  height: 1px;
  margin: 2px 0 8px;
  background: var(--ui-line-hairline);
  pointer-events: none;
}

.dsh-app-center-running-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
}

.dsh-app-center-running-left {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-running-label {
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-ink-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-inline-working {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  font-size: 12.5px;
  font-weight: 500;
}

/* Inline Session Approval Card (CreateStudio) */
.dsh-app-center-approval-card-inner {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 15px 17px;
}

.dsh-app-center-approval-meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-app-center-approval-reason {
  margin: 0;
  font-size: 13.5px;
  line-height: 21px;
  color: var(--ui-ink-1);
  white-space: pre-wrap;
  word-break: break-word;
}

.dsh-app-center-approval-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--ui-line-hairline);
}

/* Live Working Activity Bar (CreateStudio Editorial Stream) */
.dsh-app-center-activity-bar {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 10px 14px;
  border-radius: var(--ui-radius-lg);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-activity-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
}

.dsh-app-center-activity-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-activity-spinner {
  color: var(--ui-accent);
  flex: none;
}

.dsh-app-center-activity-label {
  font-size: 13px;
  line-height: 19px;
  font-weight: 500;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-activity-timer {
  flex: none;
  font-size: 12px;
  line-height: 18px;
  color: var(--ui-ink-3);
  font-variant-numeric: tabular-nums;
}

.dsh-app-center-activity-recent {
  padding-inline-start: 22px;
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-completion-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
  padding: 15px 18px;
}

.dsh-app-center-completion-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.dsh-app-center-completion-icon {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--ui-success-soft);
  color: var(--ui-success);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dsh-app-center-completion-title {
  margin: 0;
  font-size: 14.5px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-completion-desc {
  margin: 2px 0 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-3);
}

/* DSH-Native Docked Bottom Composer Wrapper */
.dsh-app-center-steer-dock {
  flex: none;
  padding: 6px clamp(16px, 3vw, 28px) 12px;
  background: var(--ui-bg-base);
}

/* ---- Frameless Editorial Timeline Steps ---- */

.dsh-app-center-step-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-step-overview {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 0 2px;
}

.dsh-app-center-step-overview-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 12px;
  color: var(--ui-ink-3);
}

.dsh-app-center-step-plan-title {
  font-weight: 500;
  color: var(--ui-ink-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-progress-track {
  position: relative;
  display: flex;
  align-items: stretch;
  width: 100%;
  height: 4px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
}

.dsh-app-center-progress-seg {
  height: 100%;
  transition: width var(--ui-dur) var(--ui-ease);
}

.dsh-app-center-progress-seg[data-part='done'] {
  background: var(--ui-success);
}

.dsh-app-center-progress-seg[data-part='active'] {
  background: var(--ui-accent);
}

.dsh-app-center-progress-seg[data-part='blocked'] {
  background: var(--ui-danger);
}

.dsh-app-center-progress-seg[data-part='pending'] {
  background: transparent;
}

.dsh-app-center-progress-shimmer {
  position: absolute;
  inset-block: 0;
  left: 0;
  pointer-events: none;
  background: color-mix(in srgb, var(--ui-on-solid) 24%, transparent);
  animation: dsh-app-center-shimmer 2s ease-in-out infinite;
}

@keyframes dsh-app-center-shimmer {
  0%, 100% { opacity: 0.1; }
  50% { opacity: 0.45; }
}

.dsh-app-center-step-list {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.dsh-app-center-step-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dsh-app-center-step-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
  box-sizing: border-box;
  padding: 7px 10px;
  border: 0;
  border-radius: var(--ui-radius-md);
  background: transparent;
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 13px;
  line-height: 19px;
  text-align: left;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

.dsh-app-center-step-row-btn {
  cursor: pointer;
}

@media (hover: hover) {
  .dsh-app-center-step-row-btn:hover {
    background: var(--ui-bg-subtle);
  }
}

.dsh-app-center-step-row[data-status='active'] {
  background: var(--ui-accent-soft);
  color: var(--ui-ink-1);
}

.dsh-app-center-step-row[data-status='pending'] {
  color: var(--ui-ink-3);
}

.dsh-app-center-step-row[data-status='blocked'] {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

.dsh-app-center-step-icon {
  flex: none;
  width: 17px;
  height: 17px;
  margin-top: 1px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}

.dsh-app-center-step-icon[data-status='done'] {
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

.dsh-app-center-step-icon[data-status='active'] {
  color: var(--ui-accent);
}

.dsh-app-center-step-icon[data-status='blocked'] {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

.dsh-app-center-step-icon[data-status='paused'] {
  background: var(--ui-warn-soft);
  color: var(--ui-warn);
}

.dsh-app-center-step-icon[data-status='pending'] {
  border: 1.5px solid var(--ui-line-2);
}

.dsh-app-center-step-content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dsh-app-center-step-primary {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-app-center-step-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-step-title-strong {
  font-weight: 500;
  color: var(--ui-ink-1);
}

.dsh-app-center-step-meta {
  flex: none;
  margin-inline-start: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-ink-3);
}

.dsh-app-center-step-note {
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-step-caret {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  color: var(--ui-ink-3);
  transition: transform var(--ui-dur) var(--ui-ease);
}

.dsh-app-center-step-caret[data-open='true'] {
  transform: rotate(90deg);
}

.dsh-app-center-step-children {
  margin-inline-start: 18px;
  padding-inline-start: 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dsh-app-center-step-parallel-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 8px;
  margin-inline-start: 26px;
  padding: 4px 0 6px;
}

.dsh-app-center-step-lane {
  min-width: 0;
  padding: 8px 10px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
}

.dsh-app-center-step-lane-caption {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 4px;
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-ink-3);
}

.dsh-app-center-collapse {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--ui-dur-collapse) var(--ui-ease);
}

.dsh-app-center-collapse[data-open='true'] {
  grid-template-rows: 1fr;
}

.dsh-app-center-collapse-body {
  min-height: 0;
  overflow: hidden;
}

.dsh-app-center-idle-note {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-ink-3);
}

/* ---- Frameless Editorial Visual Ask Card ---- */

.dsh-app-center-ask-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px 16px;
  border-radius: var(--dsw-radius-lg, 12px);
  border: 1px solid var(--ui-line);
  background: var(--ui-bg-base);
  container-type: inline-size;
}

.dsh-app-center-ask-narrow-bar {
  display: none;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.dsh-app-center-ask-meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
}

.dsh-app-center-ask-title-block {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dsh-app-center-ask-question {
  margin: 0;
  font-size: 15.5px;
  line-height: 23px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--ui-ink-1);
}

.dsh-app-center-ask-detail {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-ink-2);
  white-space: pre-wrap;
}

.dsh-app-center-ask-split {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(240px, 0.85fr);
  gap: 14px;
  align-items: start;
}

.dsh-app-center-ask-option-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.dsh-app-center-embed-ask {
  width: 100%;
  min-width: 0;
}

.dsh-app-center-scaled-viewport {
  position: relative;
  width: 100%;
  height: 240px;
  overflow: hidden;
  background: var(--ui-bg-base);
}

.dsh-app-center-scaled-viewport-tall {
  height: 268px;
}

.dsh-app-center-scaled-viewport-compare {
  flex: 1;
  min-height: 0;
  height: auto;
}

.dsh-app-center-scaled-viewport[data-mode='actual'] {
  overflow: auto;
}

.dsh-app-center-scaled-iframe {
  display: block;
  border: 0;
  background: var(--ui-bg-base);
  transform-origin: top left;
}

.dsh-app-center-compare-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 16px;
  box-sizing: border-box;
  background: var(--ui-bg-subtle);
}

.dsh-app-center-compare-body-fill {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-compare-grid {
  display: grid;
  grid-template-columns: repeat(var(--compare-cols, 2), minmax(0, 1fr));
  gap: 14px;
}

.dsh-app-center-compare-grid-fill {
  flex: 1;
  min-height: 0;
  height: 100%;
  grid-auto-rows: minmax(0, 1fr);
}

.dsh-app-center-compare-pane {
  display: flex;
  flex-direction: column;
  min-height: 360px;
  border-radius: 12px;
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
  overflow: hidden;
}

.dsh-app-center-compare-grid-fill > .dsh-app-center-compare-pane {
  min-height: 0;
  height: 100%;
}

.dsh-app-center-compare-pane[data-selected='true'] {
  box-shadow: 0 0 0 1.5px var(--ui-accent), var(--ui-shadow-xs);
}

.dsh-app-center-compare-head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 12px;
  border-bottom: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
}

/* ---- True 100% Fullscreen Visual Ask Workbench via Native <dialog> Top Layer ---- */
.dsh-app-center-fs-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  display: flex;
  flex-direction: column;
  background: var(--ui-bg-base);
  color: var(--ui-ink-1);
  overflow: hidden;
}

.dsh-app-center-fs-overlay::backdrop {
  background: transparent;
}

.dsh-app-center-fs-header {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 16px;
  border-bottom: 1px solid var(--ui-line);
  background: var(--ui-bg-base);
}

.dsh-app-center-fs-title-group {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-fs-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-fs-single {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  background: var(--ui-bg-subtle);
}

.dsh-app-center-fs-top-strip {
  display: none;
}

.dsh-app-center-fs-sidebar {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
  padding: 12px;
  border-right: 1px solid var(--ui-line);
  background: var(--ui-bg-base);
  overflow-y: auto;
}

.dsh-app-center-fs-sidebar-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 600;
  color: var(--ui-ink-2);
  padding: 0 2px;
}

.dsh-app-center-fs-sidebar-detail {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--ui-ink-2);
  padding-bottom: 8px;
  border-bottom: 1px solid var(--ui-line-hairline);
  white-space: pre-wrap;
}

.dsh-app-center-fs-option-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-fs-option-card {
  appearance: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  padding: 11px 12px;
  border-radius: 10px;
  border: 1.5px solid var(--ui-line);
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
  text-align: left;
  font: inherit;
  cursor: pointer;
  transition: border-color 140ms ease, background-color 140ms ease, box-shadow 140ms ease;
}

.dsh-app-center-fs-option-card:hover {
  border-color: var(--ui-line-strong);
  background: var(--ui-hover);
}

.dsh-app-center-fs-option-card[data-viewing='true'] {
  border-color: color-mix(in srgb, var(--ui-accent) 60%, var(--ui-line-strong));
}

.dsh-app-center-fs-option-card[data-selected='true'] {
  border-color: var(--ui-accent);
  background: color-mix(in srgb, var(--ui-accent) 12%, var(--ui-bg-subtle));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ui-accent) 22%, transparent);
}

.dsh-app-center-fs-option-top {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.dsh-app-center-fs-option-title {
  flex: 1;
  min-width: 0;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 19px;
  color: var(--ui-ink-1);
  overflow-wrap: anywhere;
}

.dsh-app-center-fs-option-desc {
  margin: 0;
  padding-left: 24px;
  font-size: 12px;
  line-height: 17.5px;
  color: var(--ui-ink-2);
}

.dsh-app-center-fs-chip {
  flex: none;
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: 999px;
  background: var(--ui-accent);
  color: var(--dsw-static-neutral-bluish-00, white);
  font-size: 10.5px;
  font-weight: 600;
  white-space: nowrap;
}

.dsh-app-center-fs-stage {
  display: flex;
  min-width: 0;
  min-height: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--ui-bg-base);
}

.dsh-app-center-fs-top-btn {
  appearance: none;
  flex: 1 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 36px;
  padding: 6px 12px;
  border-radius: 9px;
  border: 1.5px solid var(--ui-line);
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
}

.dsh-app-center-fs-top-btn[data-viewing='true'] {
  border-color: color-mix(in srgb, var(--ui-accent) 60%, var(--ui-line-strong));
}

.dsh-app-center-fs-top-btn[data-selected='true'] {
  border-color: var(--ui-accent);
  background: color-mix(in srgb, var(--ui-accent) 14%, var(--ui-bg-subtle));
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--ui-accent) 26%, transparent);
  font-weight: 600;
}

.dsh-app-center-fs-top-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-fs-footer {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding: 10px 16px;
  border-top: 1px solid var(--ui-line);
  background: var(--ui-bg-base);
}

@container (max-width: 559px) {
  .dsh-app-center-ask-narrow-bar {
    display: flex;
  }

  .dsh-app-center-visual-frame-box {
    display: none;
  }

  .dsh-app-center-ask-split,
  .dsh-app-center-ask-option-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .dsh-app-center-fs-single {
    display: flex;
    flex-direction: column;
  }

  .dsh-app-center-fs-sidebar {
    display: none;
  }

  .dsh-app-center-fs-top-strip {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 12px;
    overflow-x: auto;
    flex: none;
    border-bottom: 1px solid var(--ui-line);
    background: var(--ui-bg-base);
  }

  .dsh-app-center-fs-stage {
    flex: 1;
  }

  .dsh-app-center-compare-grid {
    grid-template-columns: 1fr;
  }
}

.dsh-app-center-compare-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-dialog-header-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.dsh-app-center-ask-option-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-ask-option-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 13px;
  border: 0;
  border-radius: 14px;
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
  cursor: pointer;
  text-align: left;
  transition: box-shadow var(--ui-dur) var(--ui-ease), background-color var(--ui-dur-fast) ease, transform var(--ui-dur) var(--ui-ease);
}

.dsh-app-center-ask-option-card[data-selected='true'] {
  background: color-mix(in srgb, var(--ui-accent) 4%, var(--ui-bg-base));
  box-shadow: 0 0 0 1.5px var(--ui-accent), 0 4px 14px -4px color-mix(in srgb, var(--ui-accent) 18%, transparent);
}

@media (hover: hover) {
  .dsh-app-center-ask-option-card:hover:not([data-selected='true']) {
    box-shadow: var(--ui-shadow-card-hover);
    transform: translateY(-1px);
  }
}

.dsh-app-center-ask-option-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.dsh-app-center-ask-option-label {
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-ask-option-desc {
  margin: 2px 0 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-2);
}

.dsh-app-center-ask-check {
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  border: 1.5px solid var(--ui-line-3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ui-on-solid);
  background: transparent;
  transition: background-color var(--ui-dur-fast) ease, border-color var(--ui-dur-fast) ease;
}

.dsh-app-center-ask-check[data-multi='true'] {
  border-radius: var(--ui-radius-xs);
}

.dsh-app-center-ask-check[data-selected='true'] {
  border-color: var(--ui-accent);
  background: var(--ui-accent);
}

.dsh-app-center-visual-frame-box {
  position: relative;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  overflow: hidden;
}

.dsh-app-center-visual-frame-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 8px 5px 10px;
  border-bottom: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-subtle);
  font-size: 11.5px;
  font-weight: 500;
  color: var(--ui-ink-2);
}

.dsh-app-center-visual-iframe {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  min-height: 220px;
  border: 0;
  background: var(--ui-bg-base);
}

.dsh-app-center-visual-iframe-tall {
  aspect-ratio: 16 / 10;
  min-height: 340px;
}

.dsh-app-center-visual-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 16 / 10;
  min-height: 200px;
  padding: 16px;
  font-size: 12.5px;
  color: var(--ui-ink-3);
  text-align: center;
}

.dsh-app-center-ask-custom-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 8px 5px 14px;
  border-radius: 12px;
  border: 0;
  background: var(--ui-bg-subtle);
  transition: background-color var(--ui-dur) var(--ui-ease), box-shadow var(--ui-dur) var(--ui-ease);
}

.dsh-app-center-ask-custom-row:focus-within {
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-accent), 0 0 0 3px var(--ui-accent-soft);
}

.dsh-app-center-ask-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-ask-nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-app-center-ask-skip {
  font-size: 12.5px;
  color: var(--ui-ink-3);
}

/* ---- Dialogs & Lightbox (NO backdrop-filter blur) ---- */

.dsh-app-center-dialog {
  box-sizing: border-box;
  width: min(460px, calc(100vw - 32px));
  max-width: none;
  max-height: calc(100vh - 48px);
  margin: auto;
  padding: 0;
  overflow: auto;
  border: 0;
  border-radius: 14px;
  background: var(--ui-bg-base);
  color: var(--ui-ink-1);
  box-shadow: 0 0 0 1px var(--ui-line-1), var(--dsw-elevation-prominent);
  font: inherit;
}

.dsh-app-center-dialog-lightbox {
  width: min(1040px, calc(100vw - 48px));
  height: min(760px, calc(100vh - 56px));
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-dialog::backdrop {
  background: var(--dsw-alias-bg-mask-1);
}

.dsh-app-center-dialog-content {
  padding: 22px 26px 24px;
}

.dsh-app-center-dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.dsh-app-center-dialog-lightbox .dsh-app-center-dialog-header {
  padding: 12px 16px;
  border-bottom: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-subtle);
}

.dsh-app-center-lightbox-iframe {
  flex: 1;
  width: 100%;
  border: 0;
  background: var(--ui-bg-base);
}

.dsh-app-center-dialog-title {
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-dialog-description {
  margin: 8px 0 0;
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-ink-2);
}

.dsh-app-center-checkbox-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
  font-size: 13px;
  color: var(--ui-ink-1);
  cursor: pointer;
}

.dsh-app-center-dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 22px;
}

.dsh-app-center-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* ---- Shared Responsive Build View, Frameless Assistant Markdown & Fallback ModelSelector ---- */
.dsh-app-center-build-container {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  container-type: inline-size;
  container-name: build-view;
}

.dsh-app-center-build-container-compact .dsh-app-center-stream-scroll {
  padding: 14px 14px 12px;
}

.dsh-app-center-build-container-compact .dsh-app-center-stream {
  max-width: 100%;
  gap: 12px;
}

.dsh-app-center-build-container-compact .dsh-app-center-steer-dock {
  padding: 4px 12px 10px;
}

/* Frameless Assistant Markdown (mirrors DSH AssistantMarkdown.module.css) */
.dsh-app-center-latest-text {
  color: var(--ui-ink-1);
  font-size: var(--dsh-content-font-size, 14px);
  line-height: calc(24px + var(--dsh-content-font-delta, 0px));
}

.dsh-app-center-md {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-md-p {
  margin: 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.dsh-app-center-md-heading {
  margin: 4px 0 0;
  font-size: var(--dsh-content-font-size, 14px);
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-md-list {
  margin: 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dsh-app-center-md-code {
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--ui-bg-subtle);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12.5px;
}

.dsh-app-center-md-pre {
  margin: 0;
  padding: 10px 12px;
  border-radius: var(--dsw-radius-md, 10px);
  background: var(--ui-bg-subtle);
  overflow-x: auto;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12.5px;
  line-height: 1.55;
}

/* Fallback ModelSelector (mirrors DSH ModelSelect.module.css ToggleButton + MenuSurface) */
.dsh-app-center-model-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-width: 0;
}

.dsh-app-center-model-trigger {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  max-width: min(280px, 45cqw);
  height: 28px;
  padding: 0 4px 0 8px;
  border: 0;
  border-radius: var(--dsw-radius-sm, 8px);
  background: transparent;
  color: var(--dsw-alias-label-secondary, var(--ui-ink-2));
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 100ms ease;
}

.dsh-app-center-model-wrap-compact .dsh-app-center-model-trigger {
  max-width: 180px;
}

.dsh-app-center-model-trigger:hover:not(:disabled) {
  background: var(--ui-bg-hover);
}

.dsh-app-center-model-trigger:disabled {
  color: var(--ui-ink-3);
  cursor: default;
}

.dsh-app-center-model-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-model-effort {
  flex-shrink: 1000;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-caption, var(--ui-ink-3));
}

.dsh-app-center-model-chevron {
  flex: none;
  color: var(--dsw-alias-label-caption, var(--ui-ink-3));
  transition: transform 120ms ease;
}

.dsh-app-center-model-chevron[data-open='true'] {
  transform: rotate(180deg);
}

.dsh-app-center-model-menu {
  position: absolute;
  bottom: calc(100% + 8px);
  right: 0;
  z-index: 60;
  min-width: 240px;
  max-width: min(360px, calc(100vw - 32px));
  max-height: min(340px, calc(100vh - 96px));
  display: flex;
  flex-direction: column;
  padding: 4px;
  border: 0;
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-lg, 12px);
  background: var(--ui-bg-base);
  box-shadow: var(--dsw-elevation-prominent, var(--ui-shadow-card-hover));
  color: var(--ui-ink-1);
}

.dsh-app-center-model-menu[data-placement='down'] {
  bottom: auto;
  top: calc(100% + 6px);
}

.dsh-app-center-model-row {
  appearance: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  height: 34px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
  text-align: left;
}

.dsh-app-center-model-row:hover {
  background: var(--ui-bg-hover);
}

.dsh-app-center-model-row-label {
  flex: 0 0 auto;
  white-space: nowrap;
}

.dsh-app-center-model-row-val {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: right;
  color: var(--ui-ink-3);
}

.dsh-app-center-model-pane-head {
  padding: 2px 4px 5px;
  border-bottom: 1px solid var(--ui-line-hairline);
  margin-bottom: 3px;
}

.dsh-app-center-model-back {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  padding: 2px 4px;
}

.dsh-app-center-model-back:hover {
  color: var(--ui-ink-1);
}

.dsh-app-center-model-search-row {
  padding: 2px 0 3px;
}

.dsh-app-center-model-search {
  width: 100%;
  height: 28px;
  padding: 0 8px;
  border-radius: var(--dsw-radius-md, 8px);
  border: 0;
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 12px;
  outline: none;
  box-sizing: border-box;
}

.dsh-app-center-model-search::placeholder {
  color: var(--dsw-alias-label-caption, var(--ui-ink-4));
}

.dsh-app-center-model-groups {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dsh-app-center-model-group-title {
  padding: 5px 8px 2px;
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-ink-3);
}

.dsh-app-center-model-opt {
  appearance: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  width: 100%;
  min-height: 34px;
  padding: 5px 7px;
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  line-height: 18px;
  cursor: pointer;
  text-align: left;
}

.dsh-app-center-model-opt:hover:not(:disabled) {
  background: var(--ui-bg-hover);
}

.dsh-app-center-model-opt-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-model-check {
  flex: 0 0 14px;
  display: grid;
  place-items: center;
  color: var(--ui-ink-1);
}

.dsh-app-center-model-status,
.dsh-app-center-model-err {
  padding: 8px;
  font-size: 12px;
  color: var(--ui-ink-2);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-app-center-model-retry {
  appearance: none;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  padding: 0;
  cursor: pointer;
}

@container build-view (max-width: 520px) {
  .dsh-app-center-stream-scroll {
    padding: 12px 12px 10px;
  }
  .dsh-app-center-stream {
    gap: 12px;
  }
  .dsh-app-center-steer-dock {
    padding: 4px 10px 10px;
  }
  .dsh-app-center-composer-row {
    gap: 8px;
  }
  .dsh-app-center-completion-inner {
    flex-direction: column;
    align-items: flex-start;
  }
}

@container build-view (max-width: 340px) {
  .dsh-app-center-composer-row {
    --dsh-composer-model-text-display: none;
    --dsh-composer-model-icon-display: block;
  }
  .dsh-app-center-hide-mini {
    display: none;
  }
  .dsh-app-center-latest-text {
    font-size: 13px;
    line-height: 21px;
  }
}

@media (max-width: 860px) {
  .dsh-app-center-compare-grid {
    grid-template-columns: 1fr;
  }
}

/* ---- Versioned Visual Onboarding Wizard (Stepper + Better PTC / Better Ask Previews) ---- */

.dsh-app-center-onboarding-wide {
  max-width: 720px;
}

.dsh-app-center-stepper-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.dsh-app-center-stepper-spacer {
  min-width: 64px;
}

.dsh-app-center-stepper {
  list-style: none;
  margin: 0;
  padding: 0;
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.dsh-app-center-stepper-item {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 10px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--ui-ink-3);
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

.dsh-app-center-stepper-item[data-state='active'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-stepper-item[data-state='done'] {
  color: var(--ui-ink-1);
}

.dsh-app-center-stepper-index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font-size: 11px;
  font-weight: 600;
}

.dsh-app-center-stepper-item[data-state='active'] .dsh-app-center-stepper-index {
  background: var(--ui-accent);
  color: var(--ui-on-solid);
}

.dsh-app-center-stepper-item[data-state='done'] .dsh-app-center-stepper-index {
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

.dsh-app-center-stepper-line {
  width: 28px;
  height: 1px;
  background: var(--ui-line-2);
}

.dsh-app-center-stepper-meta {
  min-width: 64px;
  text-align: right;
  font-size: 12px;
  color: var(--ui-ink-3);
}

.dsh-app-center-onboarding-badge-row {
  display: flex;
  justify-content: center;
  margin-bottom: 4px;
}

.dsh-app-center-onboarding-actions {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 22px;
}

.dsh-app-center-scope-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-scope-card {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-scope-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px 16px;
}

.dsh-app-center-scope-card-info {
  flex: 1 1 260px;
  min-width: 0;
}

.dsh-app-center-scope-card-title {
  margin: 0;
  font-size: 14.5px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-scope-card-desc {
  margin: 4px 0 0;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-2);
}

.dsh-app-center-demo-stage {
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  padding: 12px 14px;
}

/* Better PTC Timeline Comparison */
.dsh-app-center-ptc-compare {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-ptc-track {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-ptc-track-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-app-center-ptc-name {
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-ink-2);
}

.dsh-app-center-ptc-track-better .dsh-app-center-ptc-name {
  color: var(--ui-ink-1);
  font-weight: 600;
}

.dsh-app-center-ptc-bar {
  display: flex;
  align-items: stretch;
  gap: 3px;
  height: 26px;
}

.dsh-app-center-ptc-seg {
  box-sizing: border-box;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 0 8px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-app-center-ptc-seg-run {
  background: var(--ui-bg-base);
  color: var(--ui-ink-2);
  box-shadow: inset 0 0 0 1px var(--ui-line-1);
}

.dsh-app-center-ptc-seg-timeout {
  background: var(--ui-warn-soft);
  color: var(--ui-warn);
}

.dsh-app-center-ptc-seg-abort {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

.dsh-app-center-ptc-seg-paused {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-ptc-seg-done {
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

/* Better Ask Interactive Mini Preview */
.dsh-app-center-ask-demo-card {
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), var(--ui-shadow-xs);
  padding: 11px 13px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-ask-demo-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-app-center-ask-demo-head-left {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-app-center-ask-demo-q {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-ask-demo-tabs {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dsh-app-center-ask-demo-tab {
  padding: 4px 10px;
  border: 0;
  border-radius: 6px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease, box-shadow var(--ui-dur-fast) ease;
}

.dsh-app-center-ask-demo-tab[aria-selected='true'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1px var(--ui-accent-ring);
}

.dsh-app-center-ask-demo-wireframe {
  border-radius: 8px;
  background: var(--ui-bg-subtle);
  padding: 10px;
}

.dsh-app-center-ask-demo-split {
  display: grid;
  grid-template-columns: 84px minmax(0, 1fr);
  gap: 8px;
  min-height: 62px;
}

.dsh-app-center-ask-demo-pane-side,
.dsh-app-center-ask-demo-pane-main {
  border-radius: 6px;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-ask-demo-nav-active {
  height: 10px;
  width: 86%;
  border-radius: 4px;
  background: var(--ui-accent-soft);
}

.dsh-app-center-ask-demo-titlebar {
  height: 7px;
  width: 44%;
  border-radius: 999px;
  background: var(--ui-line-2);
}

.dsh-app-center-ask-demo-grid-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-ask-demo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.dsh-app-center-ask-demo-tile {
  border-radius: 6px;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  padding: 9px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-ask-demo-tile-accent {
  box-shadow: inset 0 0 0 1.5px var(--ui-accent);
  background: color-mix(in srgb, var(--ui-accent) 4%, var(--ui-bg-base));
}

.dsh-app-center-ask-demo-caption {
  font-size: 11px;
  color: var(--ui-ink-3);
}

.dsh-app-center-settings-row-desc-wrap {
  white-space: normal;
}

/* ---- Fused 34px Sidebar Embedded View ---- */

.dsh-app-center-embed-shell {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin: 0;
  padding: 0;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-header {
  flex: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 36px;
  min-height: 36px;
  padding: 0 10px 0 14px;
  border-bottom: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-header-left {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-embed-header-right {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: none;
}

.dsh-app-center-embed-icon {
  flex: none;
  width: 16px;
  height: 16px;
  border-radius: 22%;
  overflow: hidden;
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dsh-app-center-embed-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.dsh-app-center-embed-name {
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-embed-icon-btn {
  position: relative;
  appearance: none;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--ui-ink-3);
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

.dsh-app-center-embed-run-dot {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--ui-accent);
  box-shadow: 0 0 0 1.5px var(--ui-bg-base);
  animation: dsh-app-center-pulse 1.6s ease-in-out infinite;
  pointer-events: none;
}

@media (hover: hover) {
  .dsh-app-center-embed-icon-btn:hover:not(:disabled) {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-embed-icon-btn[data-active='true'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-embed-icon-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.dsh-app-center-embed-toast {
  font-size: 11.5px;
  color: var(--ui-ink-2);
  padding: 2px 8px;
  margin-right: 4px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-embed-toast[data-kind='error'] {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

.dsh-app-center-embed-workspace {
  flex: 1 1 auto;
  width: 100%;
  min-height: 0;
  display: flex;
  overflow: hidden;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-body {
  position: relative;
  flex: 1 1 auto;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-iframe {
  flex: 1 1 auto;
  width: 100%;
  height: 100%;
  min-height: 0;
  border: 0;
  margin: 0;
  padding: 0;
  display: block;
  background: var(--ui-bg-base);
}

/* True Fused Single-Bar Mode: transparent right-aligned host utility cluster overlaid inside the app's 44px topbar */
.dsh-app-center-embed-host-cluster {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 5;
  height: 44px;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 0 10px 0 8px;
  background: transparent;
  pointer-events: auto;
}

.dsh-app-center-embed-host-cluster::before {
  content: '';
  width: 1px;
  height: 16px;
  margin-right: 6px;
  border-radius: 999px;
  background: var(--ui-line-hairline);
  flex: none;
}

.dsh-app-center-embed-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 32px 20px;
  text-align: center;
}

.dsh-app-center-embed-empty-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-embed-empty-desc {
  margin: 0;
  font-size: 13px;
  color: var(--ui-ink-2);
}

.dsh-app-center-embed-empty-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}

/* ---- Library Stack & Built-in Recommended Apps Section ---- */

.dsh-app-center-library-stack {
  display: flex;
  flex-direction: column;
  gap: 36px;
}

.dsh-app-center-builtin-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-top: 28px;
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.dsh-app-center-section-title {
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--ui-ink-1);
}

.dsh-app-center-section-sub {
  margin: 3px 0 0;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-3);
}

.dsh-app-center-builtin-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.dsh-app-center-builtin-card {
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
  overflow: hidden;
  transition: box-shadow var(--ui-dur) var(--ui-ease), transform var(--ui-dur) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-builtin-card:hover {
    box-shadow: var(--ui-shadow-card-hover);
    transform: translateY(-1px);
  }
}

.dsh-app-center-mini-stage-builtin {
  height: 122px;
}

.dsh-app-center-builtin-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 11px;
  padding: 15px 16px 15px;
  min-width: 0;
}

.dsh-app-center-builtin-highlights {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 5px 6px;
  min-width: 0;
}

.dsh-app-center-builtin-highlights .dsh-app-center-chip {
  display: inline-block;
  max-width: 100%;
  height: 22px;
  min-height: 22px;
  padding: 0 9px;
  line-height: 22px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-app-center-builtin-foot {
  margin-top: auto;
  padding-top: 11px;
  border-top: 1px solid var(--ui-line-hairline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.dsh-app-center-compact-select {
  height: var(--ui-control-sm-h);
  padding: 0 8px;
  border-radius: var(--ui-radius-sm);
  border: 0;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-compact-select:hover:not(:disabled) {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-settings-card-overflow {
  overflow: visible;
}

.dsh-app-center-settings-group-hint {
  margin: -2px 2px 2px;
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-3);
}

.dsh-app-center-settings-row-title-line {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.dsh-app-center-settings-subtle-tag {
  font-size: 11px;
  line-height: 16px;
  color: var(--ui-ink-3);
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
}

.dsh-app-center-settings-model-controls {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
}

.dsh-app-center-settings-model-picker {
  display: inline-flex;
  align-items: center;
  padding: 1px 4px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-subtle);
}

/* Compact Numeric Stepper (Global API Max Concurrency) */
.dsh-app-center-stepper-control {
  display: inline-flex;
  align-items: center;
  height: var(--ui-control-h);
  padding: 2px;
  box-sizing: border-box;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  transition: background-color var(--ui-dur-fast) ease, box-shadow var(--ui-dur-fast) ease;
}

.dsh-app-center-stepper-control:focus-within {
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-accent), 0 0 0 3px var(--ui-accent-soft);
}

.dsh-app-center-stepper-btn {
  appearance: none;
  flex: none;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 14px;
  line-height: 1;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-stepper-btn:hover:not(:disabled) {
    background: var(--ui-bg-base);
    color: var(--ui-ink-1);
    box-shadow: var(--ui-shadow-xs);
  }
}

.dsh-app-center-stepper-btn:disabled {
  opacity: 0.36;
  cursor: not-allowed;
}

.dsh-app-center-stepper-field {
  width: 40px;
  height: 26px;
  padding: 0 2px;
  border: 0;
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  text-align: center;
  outline: none;
}

.dsh-app-center-stepper-field:disabled {
  color: var(--ui-ink-3);
  cursor: not-allowed;
}

/* Miniature Previews for Built-in Apps */
.dsh-app-center-mini-builtin-doc {
  width: 248px;
  max-width: 100%;
  height: 86px;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  display: grid;
  grid-template-columns: 68px minmax(0, 1fr);
  overflow: hidden;
}

.dsh-app-center-mini-builtin-doc-side {
  padding: 9px 8px;
  border-right: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-subtle);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-mini-builtin-nav-active {
  height: 9px;
  width: 88%;
  border-radius: 4px;
  background: var(--ui-accent-soft);
}

.dsh-app-center-mini-builtin-doc-main {
  padding: 9px 10px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.dsh-app-center-mini-builtin-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.dsh-app-center-mini-builtin-paper {
  width: 248px;
  max-width: 100%;
  height: 86px;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  overflow: hidden;
}

.dsh-app-center-mini-builtin-paper-page {
  height: 100%;
  box-sizing: border-box;
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-mini-builtin-cols {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.dsh-app-center-mini-builtin-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-mini-builtin-hl {
  height: 7px;
  width: 86%;
  border-radius: 3px;
  background: var(--ui-accent-soft);
}

/* Built-in Preview: Live Island */
.dsh-app-center-mini-builtin-island {
  width: 248px;
  max-width: 100%;
  height: 86px;
  box-sizing: border-box;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
}

.dsh-app-center-mini-island-pill {
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-mini-island-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--ui-accent);
  flex-shrink: 0;
}

.dsh-app-center-mini-island-tracks {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.dsh-app-center-mini-island-track {
  height: 5px;
  width: 100%;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  overflow: hidden;
}

.dsh-app-center-mini-island-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--ui-accent);
}

.dsh-app-center-mini-island-fill-alt {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--ui-success);
}

.dsh-app-center-mini-island-cmd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 3px 6px 3px 8px;
  border-radius: 7px;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-mini-island-cmd-text {
  font-size: 9.5px;
  color: var(--ui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Built-in Preview: Snap Pilot */
.dsh-app-center-mini-builtin-snap {
  width: 248px;
  max-width: 100%;
  height: 86px;
  box-sizing: border-box;
  padding: 7px 9px;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
}

.dsh-app-center-mini-snap-canvas {
  flex: 1;
  border-radius: 7px;
  background: var(--ui-bg-subtle);
  padding: 6px 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dsh-app-center-mini-snap-crop {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 5px;
  border: 1px dashed var(--ui-accent);
  background: color-mix(in srgb, var(--ui-accent) 6%, transparent);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px;
  box-sizing: border-box;
}

.dsh-app-center-mini-snap-pin {
  width: 14px;
  height: 14px;
  border-radius: 999px;
  background: var(--ui-accent);
  color: var(--ui-bg-base);
  font-size: 8.5px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dsh-app-center-mini-snap-pin-b {
  background: var(--ui-success);
}

.dsh-app-center-mini-snap-rect {
  width: 56px;
  height: 16px;
  border-radius: 4px;
  border: 1.5px solid var(--ui-accent);
  background: var(--ui-accent-soft);
}

.dsh-app-center-mini-snap-bar {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}

.dsh-app-center-mini-snap-prompt {
  flex: 1;
  min-width: 0;
  font-size: 9px;
  color: var(--ui-ink-3);
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--ui-bg-subtle);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Built-in Preview: Flow Pilot */
.dsh-app-center-mini-builtin-flow {
  width: 248px;
  max-width: 100%;
  height: 86px;
  box-sizing: border-box;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
}

.dsh-app-center-mini-flow-cua {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 9.5px;
  font-weight: 500;
  color: var(--ui-accent);
}

.dsh-app-center-mini-flow-chain {
  display: flex;
  align-items: center;
  gap: 4px;
}

.dsh-app-center-mini-flow-node {
  flex: 1;
  min-width: 0;
  padding: 6px 7px;
  border-radius: 7px;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.dsh-app-center-mini-flow-node-active {
  background: var(--ui-accent-soft);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 28%, transparent);
}

.dsh-app-center-mini-flow-tag {
  font-size: 9px;
  font-weight: 600;
  color: var(--ui-ink-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-app-center-mini-flow-link {
  width: 10px;
  height: 1.5px;
  background: var(--ui-line-strong);
  flex-shrink: 0;
}

/* Built-in Preview: Rehearsal Coach */
.dsh-app-center-mini-builtin-rehearsal {
  width: 248px;
  max-width: 100%;
  height: 86px;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  display: grid;
  grid-template-columns: minmax(0, 1fr) 74px;
  overflow: hidden;
}

.dsh-app-center-mini-rehearsal-slide {
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-mini-rehearsal-coach {
  padding: 7px 8px;
  border-left: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-subtle);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
}

.dsh-app-center-mini-rehearsal-wave {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 20px;
}

.dsh-app-center-mini-rehearsal-wave span {
  width: 3px;
  border-radius: 999px;
  background: var(--ui-accent);
}

.dsh-app-center-mini-rehearsal-radar {
  display: block;
}

.dsh-app-center-mini-radar-grid {
  fill: none;
  stroke: var(--ui-line-strong);
  stroke-width: 1;
}

.dsh-app-center-mini-radar-shape {
  fill: var(--ui-accent-soft);
  stroke: var(--ui-accent);
  stroke-width: 1.4;
}

/* Built-in Install Mode Dialog */
.dsh-app-center-install-mode-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 14px 0 4px;
}

.dsh-app-center-install-mode-option {
  display: flex;
  align-items: center;
  gap: 11px;
  width: 100%;
  padding: 11px 12px;
  border: 0;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-1);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 140ms ease, box-shadow 140ms ease;
}

.dsh-app-center-install-mode-option:hover {
  background: var(--ui-bg-hover);
}

.dsh-app-center-install-mode-option[data-selected='true'] {
  background: var(--ui-accent-soft);
  box-shadow: inset 0 0 0 1.5px var(--ui-accent);
}

.dsh-app-center-install-mode-icon {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.dsh-app-center-install-mode-option[data-selected='true'] .dsh-app-center-install-mode-icon {
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 26%, transparent);
}

.dsh-app-center-install-mode-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dsh-app-center-install-mode-title {
  font-size: 13px;
  font-weight: 560;
  color: var(--ui-ink-1);
}

.dsh-app-center-install-mode-desc {
  font-size: 12px;
  color: var(--ui-ink-3);
}

.dsh-app-center-install-mode-check {
  width: 18px;
  height: 18px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ui-accent);
  flex-shrink: 0;
}

/* ---- Install & Edit Modals ---- */

.dsh-app-center-dialog-wide {
  width: min(560px, calc(100vw - 32px));
}

.dsh-app-center-modal-notice {
  margin: 14px 0 0;
}

.dsh-app-center-modal-form {
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-field-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.dsh-app-center-field-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 4px 10px;
}

.dsh-app-center-field-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-ink-2);
  white-space: nowrap;
  flex: none;
}

.dsh-app-center-field-hint {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-3);
  min-width: 0;
}

.dsh-app-center-field-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.dsh-app-center-input-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dsh-app-center-text-input {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: var(--ui-control-h);
  padding: 0 11px;
  border-radius: var(--ui-radius-sm);
  border: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  outline: none;
  transition: background-color var(--ui-dur-fast) ease, border-color var(--ui-dur-fast) ease, box-shadow var(--ui-dur-fast) ease;
}

.dsh-app-center-text-input:focus {
  background: var(--ui-bg-base);
  border-color: var(--ui-accent);
  box-shadow: 0 0 0 2px var(--ui-accent-soft);
}

.dsh-app-center-text-input::placeholder {
  color: var(--ui-ink-4);
}

.dsh-app-center-install-preview-card {
  padding: 13px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-candidate-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-candidate-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 11px;
  border-radius: var(--ui-radius-sm);
  border: 1px solid var(--ui-line-1);
  background: var(--ui-bg-base);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}

.dsh-app-center-candidate-option[data-selected='true'] {
  border-color: var(--ui-accent);
  background: var(--ui-accent-soft);
  font-weight: 500;
}

.dsh-app-center-candidate-option-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-display-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.dsh-app-center-display-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
  padding: 11px 12px;
  border-radius: var(--ui-radius-md);
  border: 0;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: box-shadow var(--ui-dur-fast) ease, background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-display-card:hover:not(:disabled):not([data-selected='true']) {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-display-card[data-selected='true'] {
  background: color-mix(in srgb, var(--ui-accent) 6%, var(--ui-bg-base));
  box-shadow: inset 0 0 0 1.5px var(--ui-accent), var(--ui-shadow-xs);
  color: var(--ui-ink-1);
}

.dsh-app-center-display-card:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.dsh-app-center-display-card-title {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-display-card-desc {
  font-size: 11px;
  line-height: 15px;
  color: var(--ui-ink-3);
}

.dsh-app-center-dialog-actions-split {
  justify-content: space-between;
}

.dsh-app-center-dialog-actions-group {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.dsh-app-center-install-done {
  margin-top: 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
}

.dsh-app-center-install-done-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

/* Edit Modal Icon Picker */
.dsh-app-center-edit-top {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.dsh-app-center-edit-fields {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-icon-picker-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-tone-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-app-center-tone-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 2px;
  border-radius: 999px;
  border: 1.5px solid transparent;
  background: transparent;
  cursor: pointer;
}

.dsh-app-center-tone-btn[data-selected='true'] {
  border-color: var(--ui-accent);
}

.dsh-app-center-tone-img {
  width: 16px;
  height: 16px;
  display: block;
}

.dsh-app-center-template-grid {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: 6px;
}

.dsh-app-center-template-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3px;
  border-radius: 10px;
  border: 1.5px solid transparent;
  background: transparent;
  cursor: pointer;
}

.dsh-app-center-template-btn[data-selected='true'] {
  border-color: var(--ui-accent);
  background: var(--ui-accent-soft);
}

.dsh-app-center-template-btn img {
  width: 34px;
  height: 34px;
  border-radius: 22%;
  display: block;
}

.dsh-app-center-upload-zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 20px 16px;
  border-radius: var(--ui-radius-md);
  border: 1px dashed var(--ui-line-3);
  background: var(--ui-bg-subtle);
  text-align: center;
}

.dsh-app-center-update-banner {
  margin-bottom: 18px;
}

/* ---- Centralized Global Hotkeys Manager ---- */

.dsh-app-center-detail-hotkeys {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-hotkey-empty {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding: 14px 16px;
}

.dsh-app-center-hotkey-empty-text {
  font-size: 12.5px;
  color: var(--ui-ink-3);
}

.dsh-app-center-hotkey-controls {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-app-center-hotkey-recorder {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  min-width: 92px;
  justify-content: center;
  padding: 0 10px;
  border-radius: var(--ui-radius-sm);
  border: 0;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--ui-dur-fast) ease, box-shadow var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-hotkey-recorder:hover:not(:disabled) {
    background: var(--ui-bg-hover);
    box-shadow: inset 0 0 0 1px var(--ui-line-1);
  }
}

.dsh-app-center-hotkey-recorder[data-recording='true'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1.5px var(--ui-accent);
}

.dsh-app-center-hotkey-add-bar {
  padding: 8px 12px;
  border-top: 1px solid var(--ui-line-hairline);
  display: flex;
  justify-content: flex-start;
}

/* ---- Exposed Capabilities (Schema) Section in App Detail ---- */

.dsh-app-center-detail-capabilities {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-cap-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 13px 16px;
}

.dsh-app-center-cap-item + .dsh-app-center-cap-item {
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-cap-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-app-center-cap-name-row {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;
}

.dsh-app-center-cap-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-cap-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-2);
}

.dsh-app-center-cap-schemas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 8px;
}

.dsh-app-center-cap-schema-box {
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dsh-app-center-cap-schema-label {
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-ink-3);
}

.dsh-app-center-cap-schema-code {
  margin: 0;
  font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 11.5px;
  line-height: 16px;
  color: var(--ui-ink-2);
  white-space: pre-wrap;
  word-break: break-word;
  max-height: 140px;
  overflow: auto;
}

/* ---- Plugins Row Config Entry (plugins.row.config) ---- */

.dsh-app-center-row-config {
  height: auto;
  overflow: visible;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 4px 0;
  color: var(--ui-ink-1);
}

.dsh-app-center-row-config-foot {
  display: flex;
  align-items: stretch;
  margin-top: 2px;
}

/* Full-width prominent action bar in DSH Native Plugins settings (plugins.bundle.config & plugins.row.config) */
.dsh-app-center-full-cta-btn {
  appearance: none;
  box-sizing: border-box;
  width: 100%;
  min-height: 40px;
  padding: 9px 14px;
  border: 0;
  border-radius: var(--ui-radius-md);
  background: var(--ui-accent-soft);
  box-shadow: inset 0 0 0 1px var(--ui-accent-ring);
  color: var(--ui-accent);
  font: inherit;
  font-size: 13px;
  line-height: 19px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-full-cta-lead {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-app-center-full-cta-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-full-cta-arrow {
  flex: none;
  transition: transform var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-full-cta-btn:hover:not(:disabled) {
    background: color-mix(in srgb, var(--ui-accent) 15%, transparent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 42%, transparent);
  }
  .dsh-app-center-full-cta-btn:hover:not(:disabled) .dsh-app-center-full-cta-arrow {
    transform: translateX(2px);
  }
}

/* Unified Custom Dropdown Select (UiSelect in UiControls.tsx) */
.dsh-app-center-ui-select {
  position: relative;
  display: inline-flex;
  min-width: 0;
}

.dsh-app-center-ui-select-full {
  display: flex;
  flex: 1 1 auto;
  width: 100%;
}

.dsh-app-center-ui-select-trigger {
  appearance: none;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: var(--ui-control-h);
  padding: 0 10px 0 11px;
  border-radius: var(--ui-radius-sm);
  border: 1px solid var(--ui-line-1);
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  line-height: 19px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  text-align: left;
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    border-color var(--ui-dur-fast) var(--ui-ease),
    box-shadow var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-ui-select-trigger[data-placeholder='true'] {
  color: var(--ui-ink-3);
}

.dsh-app-center-ui-select-trigger[data-open='true'] {
  background: var(--ui-bg-base);
  border-color: var(--ui-accent);
  box-shadow: 0 0 0 2px var(--ui-accent-soft);
}

.dsh-app-center-ui-select-trigger:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

@media (hover: hover) {
  .dsh-app-center-ui-select-trigger:hover:not(:disabled):not([data-open='true']) {
    background: var(--ui-bg-base);
    border-color: var(--ui-line-2);
  }
}

.dsh-app-center-ui-select-value {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-ui-select-chevron {
  flex: none;
  color: var(--ui-ink-3);
  transition: transform var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-ui-select-chevron-open {
  transform: rotate(180deg);
  color: var(--ui-accent);
}

.dsh-app-center-ui-select-menu {
  position: fixed;
  z-index: 200;
  box-sizing: border-box;
  max-width: min(340px, calc(100vw - 16px));
  overflow-y: auto;
  padding: 5px;
  border-radius: var(--ui-radius-md);
  border: 1px solid var(--ui-line-1);
  background: var(--ui-bg-base);
  box-shadow:
    0 12px 28px -8px color-mix(in srgb, var(--ui-ink-1) 16%, transparent),
    0 2px 6px color-mix(in srgb, var(--ui-ink-1) 6%, transparent);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dsh-app-center-ui-select-group {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.dsh-app-center-ui-select-group + .dsh-app-center-ui-select-group {
  margin-top: 4px;
  padding-top: 4px;
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-ui-select-group-label {
  padding: 4px 8px 3px;
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-ink-3);
  user-select: none;
}

.dsh-app-center-ui-select-option {
  appearance: none;
  box-sizing: border-box;
  width: 100%;
  padding: 6px 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  line-height: 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease;
}

.dsh-app-center-ui-select-option[data-active='true'] {
  background: var(--ui-bg-hover);
}

.dsh-app-center-ui-select-option[data-selected='true'] {
  background: var(--ui-bg-selected);
  font-weight: 500;
}

.dsh-app-center-ui-select-option:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.dsh-app-center-ui-select-option-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.dsh-app-center-ui-select-option-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-ui-select-option-desc {
  font-size: 11.5px;
  line-height: 15px;
  color: var(--ui-ink-3);
  font-weight: 400;
}

.dsh-app-center-ui-select-option-check {
  flex: none;
  width: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ui-accent);
}

.dsh-app-center-slot-inline {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dsh-app-center-slot-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* ---- Consumer-First Interop & Permissions + 2-Level Checklist + Pro Details ---- */

.dsh-app-center-pro-toggle {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: var(--ui-control-sm-h);
  padding: 0 10px;
  border-radius: var(--ui-radius-sm);
  border: 0;
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-pro-toggle:hover:not(:disabled) {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
    box-shadow: inset 0 0 0 1px var(--ui-line-1);
  }
}

.dsh-app-center-pro-toggle[aria-pressed='true'],
.dsh-app-center-pro-toggle[aria-expanded='true'] {
  background: var(--ui-bg-selected);
  color: var(--ui-ink-1);
  box-shadow: inset 0 0 0 1px var(--ui-line-2);
}

.dsh-app-center-interop-section {
  margin-top: 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* ---- Crisp Icon-Anchored Top-Level Detail Sections ---- */

.dsh-app-center-detail-section {
  margin-top: 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 26px;
}

.dsh-app-center-section-title {
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  font-weight: 600;
  color: var(--ui-ink-2);
  letter-spacing: -0.008em;
}

.dsh-app-center-section-icon {
  color: var(--ui-ink-3);
  flex: none;
}

.dsh-app-center-row-lead {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-row-badge {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-row-badge[data-tone='business'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 18%, transparent);
}

.dsh-app-center-row-badge[data-tone='success'] {
  background: var(--ui-success-soft);
  color: var(--ui-success);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-success) 18%, transparent);
}

.dsh-app-center-row-badge[data-tone='warning'] {
  background: var(--ui-warn-soft);
  color: var(--ui-warn);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-warn) 22%, transparent);
}

/* ---- Collapsible Capability Summary Rows ---- */

.dsh-app-center-cap-row-item {
  display: flex;
  flex-direction: column;
}

.dsh-app-center-cap-row-item + .dsh-app-center-cap-row-item {
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-cap-summary-btn {
  appearance: none;
  border: 0;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  min-height: 66px;
  padding: 13px 16px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-cap-summary-btn:hover {
    background: var(--ui-bg-hover);
  }
}

.dsh-app-center-cap-summary-btn:focus-visible {
  outline: 2px solid var(--ui-accent);
  outline-offset: -2px;
}

.dsh-app-center-cap-summary-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-cap-summary-title-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  min-width: 0;
}

.dsh-app-center-mode-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 0 7px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  flex: none;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
}

.dsh-app-center-mode-badge[data-tone='success'] {
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

.dsh-app-center-mode-badge[data-tone='business'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-cap-summary-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-3);
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  overflow: hidden;
}

.dsh-app-center-cap-summary-desc[data-expanded='true'] {
  display: block;
  -webkit-line-clamp: unset;
  overflow: visible;
}

.dsh-app-center-cap-summary-right {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex: none;
}

.dsh-app-center-audience-list {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 5px;
}

.dsh-app-center-audience-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 22px;
  padding: 0 7px;
  border-radius: 6px;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
}

.dsh-app-center-audience-badge[data-tone='business'] {
  background: var(--ui-accent-soft);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 22%, transparent);
  color: var(--ui-accent);
}

.dsh-app-center-audience-badge[data-tone='muted'] {
  background: transparent;
  color: var(--ui-ink-4);
}

.dsh-app-center-cap-chevron {
  color: var(--ui-ink-3);
  flex: none;
  transition: transform var(--ui-dur) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-cap-chevron-open {
  transform: rotate(90deg);
  color: var(--ui-ink-1);
}

.dsh-app-center-cap-expand-wrap {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--ui-dur-collapse) var(--ui-ease);
}

.dsh-app-center-cap-expand-wrap[data-open='true'] {
  grid-template-rows: 1fr;
}

.dsh-app-center-cap-expand-inner {
  overflow: hidden;
  min-height: 0;
}

.dsh-app-center-cap-expand-panel {
  border-top: 1px solid var(--ui-line-hairline);
  padding: 12px 16px 14px 60px;
  background: color-mix(in srgb, var(--ui-bg-subtle) 45%, var(--ui-bg-base));
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-cap-perm-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-interop-toggle-lead {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-interop-toggle-icon {
  color: var(--ui-ink-3);
  flex: none;
  margin-top: 2px;
}

.dsh-app-center-target-picker-indented {
  padding: 0 16px 14px 60px;
}

@media (max-width: 580px) {
  .dsh-app-center-cap-expand-panel,
  .dsh-app-center-target-picker-indented {
    padding-left: 16px;
  }

  .dsh-app-center-audience-list {
    display: none;
  }
}

/* ---- Hotkey Step Chain & Dual-Mode Shortcut Composer ---- */

.dsh-app-center-hotkey-chain {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 6px;
}

.dsh-app-center-hotkey-chain-step {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: var(--ui-ink-2);
}

.dsh-app-center-hotkey-chain-arrow {
  color: var(--ui-ink-4);
}

.dsh-app-center-select-input {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: var(--ui-control-h);
  padding: 0 10px;
  border-radius: var(--ui-radius-sm);
  border: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  outline: none;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), border-color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-select-input:focus {
  background: var(--ui-bg-base);
  border-color: var(--ui-accent);
  box-shadow: 0 0 0 3px var(--ui-accent-soft);
}

.dsh-app-center-textarea-input {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 8px 11px;
  border-radius: var(--ui-radius-sm);
  border: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  line-height: 19px;
  resize: none;
  outline: none;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), border-color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-textarea-input:focus {
  background: var(--ui-bg-base);
  border-color: var(--ui-accent);
  box-shadow: 0 0 0 3px var(--ui-accent-soft);
}

.dsh-app-center-textarea-input[data-invalid='true'] {
  border-color: var(--ui-danger);
  box-shadow: 0 0 0 2px var(--ui-danger-soft);
}

.dsh-app-center-field-error {
  font-size: 11.5px;
  color: var(--ui-danger);
}

.dsh-app-center-composer-tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px;
  padding: 3px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-composer-tab {
  appearance: none;
  border: 0;
  height: 32px;
  padding: 0 12px;
  border-radius: var(--ui-radius-sm);
  background: transparent;
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-composer-tab[aria-selected='true'] {
  background: var(--ui-bg-base);
  color: var(--ui-ink-1);
  box-shadow: var(--ui-shadow-xs);
}

.dsh-app-center-composer-pane {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dsh-app-center-composer-examples {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-composer-examples-label {
  font-size: 11.5px;
  font-weight: 500;
  color: var(--ui-ink-3);
}

.dsh-app-center-example-chip {
  appearance: none;
  border: 0;
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-example-chip:hover:not(:disabled) {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-composer-ai-actions {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.dsh-app-center-plan-preview {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-plan-preview-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-app-center-plan-preview-title {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-plan-preview-summary {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-2);
}

.dsh-app-center-plan-steps {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-plan-step-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-plan-step-num {
  width: 20px;
  height: 20px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font-size: 11px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}

.dsh-app-center-plan-step-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-plan-step-title {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-plan-step-meta {
  font-size: 11.5px;
  color: var(--ui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-action-type-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.dsh-app-center-action-type-btn {
  appearance: none;
  border: 0;
  height: 36px;
  padding: 0 10px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-action-type-btn[data-selected='true'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1.5px var(--ui-accent);
}

.dsh-app-center-workflow-empty {
  padding: 12px 14px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  font-size: 12px;
  color: var(--ui-ink-3);
}

.dsh-app-center-workflow-editor-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-workflow-step-card {
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  overflow: hidden;
}

.dsh-app-center-workflow-step-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
}

.dsh-app-center-workflow-step-head-left {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-workflow-step-title {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-workflow-step-app {
  font-size: 11.5px;
  color: var(--ui-ink-3);
  white-space: nowrap;
}

.dsh-app-center-workflow-step-btns {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex: none;
}

.dsh-app-center-workflow-step-body {
  padding: 9px 10px 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

/* ---- Unified Floating Toast Viewport (Bottom-Center, Zero Layout Shift) ---- */

@keyframes dsh-app-center-toast-enter {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dsh-app-center-toast-viewport {
  position: absolute;
  left: 50%;
  bottom: 20px;
  transform: translateX(-50%);
  z-index: 60;
  width: min(440px, calc(100% - 32px));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  pointer-events: none;
}

.dsh-app-center-toast {
  pointer-events: auto;
  box-sizing: border-box;
  max-width: 100%;
  min-height: 38px;
  padding: 7px 8px 7px 11px;
  border-radius: 999px;
  background: var(--ui-bg-base);
  color: var(--ui-ink-1);
  box-shadow:
    0 0 0 1px var(--ui-line-1),
    var(--dsw-elevation-prominent, 0 10px 28px -8px color-mix(in srgb, var(--ui-ink-1) 18%, transparent));
  display: inline-flex;
  align-items: center;
  gap: 9px;
  animation: dsh-app-center-toast-enter var(--ui-dur) var(--ui-ease) both;
}

.dsh-app-center-toast[data-kind='error'] {
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--ui-danger) 28%, var(--ui-line-1)),
    var(--dsw-elevation-prominent, 0 10px 28px -8px color-mix(in srgb, var(--ui-ink-1) 18%, transparent));
}

.dsh-app-center-toast-icon {
  width: 22px;
  height: 22px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

.dsh-app-center-toast-icon[data-kind='error'] {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

.dsh-app-center-toast-text {
  font-size: 13px;
  line-height: 18px;
  font-weight: 500;
  color: var(--ui-ink-1);
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.dsh-app-center-toast-close {
  appearance: none;
  border: 0;
  width: 24px;
  height: 24px;
  padding: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--ui-ink-3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: none;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-toast-close:hover {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-app-center-toast {
    animation: none;
  }
}

.dsh-app-center-composer-common {
  padding-top: 12px;
  border-top: 1px solid var(--ui-line-hairline);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-hotkey-recorder-full {
  width: 100%;
  height: var(--ui-control-h);
}

/* ---- Universal QuickInputBox + 6 Pre-Input Chips + Hotkey Conflict Check + Helper 3-Perms ---- */

.dsh-app-center-settings-label-icon {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dsh-app-center-helper-perms {
  border-top: 1px solid var(--ui-line-hairline);
  padding: 6px 12px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: var(--ui-bg-subtle);
}

.dsh-app-center-helper-perm-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 7px 10px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-helper-perm-left {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-helper-perm-icon {
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: var(--ui-radius-xs);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-3);
}

.dsh-app-center-helper-perm-icon[data-granted='true'] {
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

.dsh-app-center-helper-perm-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.dsh-app-center-helper-perm-label {
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
  color: var(--ui-ink-1);
}

.dsh-app-center-helper-perm-hint {
  font-size: 11.5px;
  line-height: 16px;
  color: var(--ui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-helper-perm-right {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-app-center-quick-input {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-quick-input-compact {
  gap: 8px;
}

.dsh-app-center-quick-input-box {
  display: flex;
  flex-direction: column;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-1), var(--ui-shadow-xs);
  transition: box-shadow var(--ui-dur) var(--ui-ease), background-color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-quick-input-box:focus-within {
  box-shadow: 0 0 0 1px var(--ui-accent), 0 0 0 3px var(--ui-accent-soft);
}

.dsh-app-center-quick-input-box[data-disabled='true'] {
  opacity: 0.65;
}

.dsh-app-center-quick-input-textarea {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 10px 12px 6px;
  border: 0;
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13.5px;
  line-height: 20px;
  resize: none;
  outline: none;
}

.dsh-app-center-quick-input-compact .dsh-app-center-quick-input-textarea {
  padding: 8px 11px 4px;
  font-size: 13px;
  line-height: 19px;
}

.dsh-app-center-quick-input-textarea::placeholder {
  color: var(--ui-ink-4);
}

.dsh-app-center-quick-input-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 8px 8px 10px;
}

.dsh-app-center-quick-input-bar-left,
.dsh-app-center-quick-input-bar-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dsh-app-center-input-sources {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-input-sources-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.dsh-app-center-input-sources-label {
  font-size: 11.5px;
  font-weight: 500;
  color: var(--ui-ink-2);
}

.dsh-app-center-input-sources-hint {
  font-size: 11.5px;
  color: var(--ui-ink-3);
}

.dsh-app-center-input-source-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.dsh-app-center-source-chip {
  appearance: none;
  border: 0;
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-source-chip:hover:not(:disabled):not([data-active='true']) {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
    box-shadow: inset 0 0 0 1px var(--ui-line-1);
  }
}

.dsh-app-center-source-chip[data-active='true'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1.5px var(--ui-accent);
}

.dsh-app-center-source-chip:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.dsh-app-center-hotkey-subline {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px 8px;
  margin-top: 2px;
}

.dsh-app-center-hotkey-inputs-strip {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
}

.dsh-app-center-hotkey-input-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 19px;
  padding: 0 6px;
  border-radius: 5px;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  font-size: 11px;
  line-height: 15px;
  font-weight: 500;
  white-space: nowrap;
}

.dsh-app-center-hotkey-recorder-lg {
  width: 100%;
  height: 40px;
  font-size: 13.5px;
  border-radius: var(--ui-radius-md);
}

.dsh-app-center-hotkey-recorder[data-conflict='true']:not([data-recording='true']) {
  background: var(--ui-warn-soft);
  color: var(--ui-warn);
  box-shadow: inset 0 0 0 1.5px var(--ui-warn);
}

.dsh-app-center-conflict-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
  padding: 8px 11px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-warn-soft);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-warn) 24%, transparent);
}

.dsh-app-center-conflict-text {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  line-height: 17px;
  font-weight: 500;
  color: var(--ui-warn);
}

.dsh-app-center-conflict-suggest-chip {
  appearance: none;
  border: 0;
  height: 25px;
  padding: 0 9px;
  border-radius: 999px;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-1), var(--ui-shadow-xs);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-conflict-suggest-chip:hover {
    background: var(--ui-bg-hover);
    color: var(--ui-accent);
  }
}

.dsh-app-center-edit-summary {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 14px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-edit-summary-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.dsh-app-center-edit-summary-title-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-app-center-edit-summary-name {
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-edit-summary-flow {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 8px;
  font-size: 12px;
  color: var(--ui-ink-2);
}

.dsh-app-center-notice-compact {
  margin: 6px 0 0;
  padding: 7px 11px;
  font-size: 12px;
}

.dsh-app-center-advanced-trigger-sm {
  padding: 10px 12px;
}

.dsh-app-center-advanced-trigger[data-expanded='true'] {
  background: var(--ui-bg-selected);
  box-shadow: inset 0 0 0 1px var(--ui-line-1);
}

.dsh-app-center-advanced-trigger-chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  color: var(--ui-ink-3);
  transition: transform 180ms var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-advanced-trigger-chevron[data-expanded='true'] {
  transform: rotate(180deg);
  color: var(--ui-ink-1);
}

.dsh-app-center-advanced-body-modal {
  margin-top: 10px;
}

/* ---- Side-by-Side Expandable Hotkey Edit Dialog ---- */

.dsh-app-center-dialog-hotkey {
  transition: width 220ms var(--ui-ease);
}

.dsh-app-center-dialog-hotkey[data-split='true'] {
  width: min(980px, calc(100vw - 40px));
  max-height: min(86vh, 760px);
  overflow: hidden;
}

.dsh-app-center-hotkey-dialog-content[data-split='true'] {
  box-sizing: border-box;
  max-height: min(86vh, 760px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-hotkey-modal-body[data-split='true'] {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-hotkey-edit-layout {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-hotkey-edit-primary {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.dsh-app-center-hotkey-edit-layout[data-split='true'] {
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(310px, 370px) minmax(0, 1fr);
  gap: 0;
  align-items: stretch;
  overflow: hidden;
}

.dsh-app-center-hotkey-edit-layout[data-split='true'] .dsh-app-center-hotkey-edit-primary {
  overflow-y: auto;
  padding-right: 20px;
  padding-bottom: 4px;
}

.dsh-app-center-hotkey-edit-advanced {
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  padding-left: 20px;
  padding-bottom: 4px;
  border-left: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-hotkey-dialog-content[data-split='true'] .dsh-app-center-dialog-actions {
  flex: none;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--ui-line-hairline);
}

@media (max-width: 820px) {
  .dsh-app-center-dialog-hotkey[data-split='true'] {
    width: min(560px, calc(100vw - 32px));
    overflow: auto;
  }

  .dsh-app-center-hotkey-dialog-content[data-split='true'],
  .dsh-app-center-hotkey-modal-body[data-split='true'] {
    max-height: none;
    overflow: visible;
  }

  .dsh-app-center-hotkey-edit-layout[data-split='true'] {
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow: visible;
  }

  .dsh-app-center-hotkey-edit-layout[data-split='true'] .dsh-app-center-hotkey-edit-primary {
    overflow: visible;
    padding-right: 0;
  }

  .dsh-app-center-hotkey-edit-advanced {
    overflow: visible;
    padding-left: 0;
    padding-top: 14px;
    border-left: 0;
    border-top: 1px solid var(--ui-line-hairline);
  }
}

.dsh-app-center-step-label-inline {
  min-width: 0;
  flex: 1;
  height: 24px;
  padding: 0 7px;
  border: 1px solid transparent;
  border-radius: var(--ui-radius-xs);
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  outline: none;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), border-color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-step-label-inline:hover {
  background: var(--ui-bg-subtle);
}

.dsh-app-center-step-label-inline:focus {
  background: var(--ui-bg-base);
  border-color: var(--ui-accent);
}

.dsh-app-center-step-checks {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 14px;
}

.dsh-app-center-interop-subhead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 6px;
}

.dsh-app-center-interop-subtitle {
  margin: 0;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-ink-2);
}

.dsh-app-center-interop-action-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
}

.dsh-app-center-interop-action-item + .dsh-app-center-interop-action-item {
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-interop-action-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.dsh-app-center-interop-action-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
  line-height: 20px;
}

.dsh-app-center-interop-action-desc {
  margin: 2px 0 0;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-3);
}

.dsh-app-center-interop-toggles {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-interop-toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 24px;
}

.dsh-app-center-interop-toggle-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.dsh-app-center-interop-toggle-label {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--ui-ink-1);
  line-height: 18px;
}

.dsh-app-center-interop-toggle-hint {
  font-size: 11.5px;
  color: var(--ui-ink-3);
  line-height: 16px;
}

.dsh-app-center-interop-schema-panel {
  margin-top: 2px;
  padding-top: 10px;
  border-top: 1px solid var(--ui-line-hairline);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* 2-Level Expandable Target Checklist */
.dsh-app-center-target-picker {
  padding: 0 16px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-target-scope-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}

.dsh-app-center-target-tree {
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  overflow: hidden;
}

.dsh-app-center-target-node + .dsh-app-center-target-node {
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-target-app-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  min-height: 36px;
  background: transparent;
  transition: background-color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-target-app-row:hover {
    background: var(--ui-bg-hover);
  }
}

.dsh-app-center-target-expand-btn {
  appearance: none;
  border: 0;
  width: 22px;
  height: 22px;
  padding: 0;
  border-radius: var(--ui-radius-xs);
  background: transparent;
  color: var(--ui-ink-3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: none;
}

@media (hover: hover) {
  .dsh-app-center-target-expand-btn:hover {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-target-check {
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--ui-accent);
  cursor: pointer;
  flex: none;
}

.dsh-app-center-target-icon {
  width: 20px;
  height: 20px;
  border-radius: 5px;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  flex: none;
}

.dsh-app-center-target-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.dsh-app-center-target-app-name {
  flex: 1;
  min-width: 0;
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}

.dsh-app-center-target-children-wrap {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--ui-dur-collapse) var(--ui-ease);
}

.dsh-app-center-target-children-wrap[data-open='true'] {
  grid-template-rows: 1fr;
}

.dsh-app-center-target-children {
  overflow: hidden;
  min-height: 0;
}

.dsh-app-center-target-action-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 7px 12px 7px 42px;
  border-top: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-target-action-row:hover {
    background: var(--ui-bg-hover);
  }
}

.dsh-app-center-target-action-row[data-dimmed='true'] {
  opacity: 0.62;
}

.dsh-app-center-target-action-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-target-action-title-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.dsh-app-center-target-action-title {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--ui-ink-1);
}

.dsh-app-center-target-action-desc {
  font-size: 11.5px;
  line-height: 16px;
  color: var(--ui-ink-3);
}

.dsh-app-center-target-empty {
  padding: 12px 14px;
  font-size: 12.5px;
  color: var(--ui-ink-3);
}

/* Pro / Advanced Collapsible Container */
.dsh-app-center-pro-panel {
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid var(--ui-line-hairline);
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.dsh-app-center-advanced-disclosure {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-advanced-trigger {
  appearance: none;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 16px;
  border: 0;
  border-radius: var(--ui-radius-lg);
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
  color: var(--ui-ink-1);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-advanced-trigger:hover {
    background: var(--ui-bg-subtle);
  }
}

.dsh-app-center-advanced-trigger-left {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.dsh-app-center-advanced-trigger-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-advanced-trigger-desc {
  font-size: 12px;
  color: var(--ui-ink-3);
}

.dsh-app-center-advanced-body {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

/* ---- Unified dsh-app-center-ui (.dui-*) Mapped Purely to DSH Host Tokens ---- */

.dsh-app-center-page .dui-root {
  --dui-font-sans: var(--dsw-font-family, inherit);
  --dui-font-mono: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  --dui-base-size: var(--ui-base-size);
  --dui-base-leading: var(--ui-base-leading);
  --dui-control-h: var(--ui-control-h);
  --dui-control-sm-h: var(--ui-control-sm-h);
  --dui-radius-xs: var(--ui-radius-xs);
  --dui-radius-sm: var(--ui-radius-sm);
  --dui-radius-md: var(--ui-radius-md);
  --dui-radius-lg: var(--ui-radius-lg);
  --dui-radius-xl: var(--ui-radius-xl);
  --dui-tray-pad: 4px;
  --dui-dur-fast: var(--ui-dur-fast);
  --dui-dur: var(--ui-dur);
  --dui-dur-collapse: var(--ui-dur-collapse);
  --dui-ease: var(--ui-ease);
  --dui-bg-canvas: var(--ui-bg-canvas);
  --dui-bg-base: var(--ui-bg-base);
  --dui-bg-subtle: var(--ui-bg-subtle);
  --dui-bg-muted: var(--ui-bg-muted);
  --dui-bg-hover: var(--ui-bg-hover);
  --dui-bg-selected: var(--ui-bg-selected);
  --dui-bg-bubble: var(--dsw-specific-bubble, var(--ui-bg-subtle));
  --dui-bg-composer: var(--dsw-specific-input-major, var(--ui-bg-base));
  --dui-ink-1: var(--ui-ink-1);
  --dui-ink-2: var(--ui-ink-2);
  --dui-ink-3: var(--ui-ink-3);
  --dui-ink-4: var(--ui-ink-4);
  --dui-border: var(--ui-line-hairline);
  --dui-line-hairline: var(--ui-line-hairline);
  --dui-line-1: var(--ui-line-1);
  --dui-line-2: var(--ui-line-2);
  --dui-accent: var(--ui-accent);
  --dui-accent-hover: var(--ui-accent-hover);
  --dui-accent-soft: var(--ui-accent-soft);
  --dui-accent-ring: var(--ui-accent-ring);
  --dui-on-solid: var(--ui-on-solid);
  --dui-success: var(--ui-success);
  --dui-success-soft: var(--ui-success-soft);
  --dui-warn: var(--ui-warn);
  --dui-warn-soft: var(--ui-warn-soft);
  --dui-danger: var(--ui-danger);
  --dui-danger-soft: var(--ui-danger-soft);
  --dui-shadow-xs: var(--ui-shadow-xs);
  --dui-shadow-card: var(--ui-shadow-card);
  --dui-shadow-popover: 0 0 0 1px var(--ui-line-1), var(--dsw-elevation-prominent, var(--ui-shadow-card-hover));
  --dui-shadow-float: 0 0 0 1px var(--ui-line-1), var(--dsw-elevation-prominent, var(--ui-shadow-card-hover));
  --dui-shadow-composer: var(--dsw-elevation-soft, var(--ui-shadow-composer));
  --dui-shadow-composer-focus: var(--ui-shadow-composer-focus);
  box-sizing: border-box;
  color: var(--dui-ink-1);
  font-size: var(--dui-base-size);
  line-height: var(--dui-base-leading);
}

.dsh-app-center-page .dui-root *,
.dsh-app-center-page .dui-root *::before,
.dsh-app-center-page .dui-root *::after {
  box-sizing: border-box;
}

.dsh-app-center-page .dui-num { font-variant-numeric: tabular-nums; }
.dsh-app-center-page .dui-mono { font-family: var(--dui-font-mono); font-size: 12px; }
.dsh-app-center-page .dui-spinner { flex: none; animation: dsh-app-center-spin 960ms linear infinite; }

.dsh-app-center-page .dui-tray {
  padding: var(--dui-tray-pad);
  border-radius: var(--dui-radius-xl);
  background: var(--dui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
}
.dsh-app-center-page .dui-tray-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 10px 6px;
}
.dsh-app-center-page .dui-tray-inner {
  border-radius: var(--dui-radius-lg);
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-card);
}

.dsh-app-center-page .dui-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: var(--dui-control-h);
  padding: 0 12px;
  border-radius: var(--dui-radius-sm);
  border: 0;
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-btn-sm { height: var(--dui-control-sm-h); padding: 0 10px; font-size: 12px; }
.dsh-app-center-page .dui-btn-xs { height: 24px; padding: 0 8px; font-size: 12px; border-radius: 6px; }
.dsh-app-center-page .dui-btn-primary { background: var(--dui-accent); color: var(--dui-on-solid); }
.dsh-app-center-page .dui-btn-primary:hover:not(:disabled) { background: var(--dui-accent-hover); }
.dsh-app-center-page .dui-btn-subtle { background: var(--dui-bg-subtle); color: var(--dui-ink-1); }
.dsh-app-center-page .dui-btn-ghost { background: transparent; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-btn-danger { background: var(--dui-danger-soft); color: var(--dui-danger); }
.dsh-app-center-page .dui-btn:disabled { opacity: 0.44; cursor: not-allowed; }

.dsh-app-center-page .dui-icon-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dui-radius-sm);
  background: transparent;
  color: var(--dui-ink-2);
  cursor: pointer;
}
.dsh-app-center-page .dui-icon-btn-sm { width: 28px; height: 28px; }
.dsh-app-center-page .dui-icon-btn-xs { width: 22px; height: 22px; }

.dsh-app-center-page .dui-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 0 7px;
  border-radius: 999px;
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
  font-size: 11.5px;
  font-weight: 500;
  white-space: nowrap;
}
.dsh-app-center-page .dui-pill[data-tone='accent'] { background: var(--dui-accent-soft); color: var(--dui-accent); }
.dsh-app-center-page .dui-pill[data-tone='warn'] { background: var(--dui-warn-soft); color: var(--dui-warn); }
.dsh-app-center-page .dui-pill[data-tone='danger'] { background: var(--dui-danger-soft); color: var(--dui-danger); }

.dsh-app-center-page .dui-collapse {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--dui-dur-collapse) var(--dui-ease);
}
.dsh-app-center-page .dui-collapse[data-open='true'] { grid-template-rows: 1fr; }
.dsh-app-center-page .dui-collapse-body { overflow: hidden; min-height: 0; }

.dsh-app-center-page .dui-notice {
  margin: 0;
  padding: 9px 12px;
  border-radius: var(--dui-radius-md);
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
  font-size: 12.5px;
}
.dsh-app-center-page .dui-notice[data-kind='error'] { background: var(--dui-danger-soft); color: var(--dui-danger); }

.dsh-app-center-page .dui-agent-view {
  container-type: inline-size;
  flex: 1;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--dui-bg-base);
  color: var(--dui-ink-1);
  overflow: hidden;
}
.dsh-app-center-page .dui-agent-header {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 44px;
  padding: 6px 14px;
  border-bottom: 1px solid var(--dui-line-hairline);
  background: var(--dui-bg-base);
}
.dsh-app-center-page .dui-agent-header-left { display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1; }
.dsh-app-center-page .dui-agent-thread-title { font-size: 13.5px; font-weight: 600; color: var(--dui-ink-1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-scope-pill { max-width: 160px; overflow: hidden; text-overflow: ellipsis; }
.dsh-app-center-page .dui-agent-header-right { display: flex; align-items: center; gap: 4px; flex: none; }

/* Unified History Switcher & Panel (.dui-history-*) */
.dsh-app-center-page .dui-history-anchor { position: relative; }
.dsh-app-center-page .dui-history-trigger { gap: 5px; }
.dsh-app-center-page .dui-history-trigger[data-has-unread='true'] {
  background: var(--dui-accent-soft);
  color: var(--dui-accent);
  box-shadow: inset 0 0 0 1px var(--dui-accent-ring);
}
.dsh-app-center-page .dui-history-trigger[data-has-unread='true']:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dui-accent) 16%, transparent);
}
.dsh-app-center-page .dui-history-count { font-size: 11px; padding: 1px 5px; border-radius: 999px; background: var(--dui-bg-subtle); color: var(--dui-ink-3); }
.dsh-app-center-page .dui-history-live-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--dui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  color: var(--dui-ink-2);
  white-space: nowrap;
}
.dsh-app-center-page .dui-history-unread-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--dui-accent);
  color: var(--dui-on-solid);
  line-height: 1.3;
  white-space: nowrap;
}
.dsh-app-center-page .dui-history-unread-badge .dui-history-unread-dot {
  background: var(--dui-on-solid);
  width: 5px;
  height: 5px;
}
.dsh-app-center-page .dui-history-unread-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--dui-accent);
  flex: none;
}
.dsh-app-center-page .dui-history-running-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10.5px;
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--dui-accent-soft);
  color: var(--dui-accent);
  white-space: nowrap;
}
.dsh-app-center-page .dui-history-drawer {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 40;
  width: min(340px, calc(100vw - 24px));
  max-height: min(460px, 72vh);
  display: flex;
  flex-direction: column;
  border-radius: var(--dui-radius-lg);
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-popover);
  overflow: hidden;
}
.dsh-app-center-page .dui-history-panel {
  display: flex;
  flex-direction: column;
  min-height: 0;
  max-height: inherit;
  height: 100%;
  background: var(--dui-bg-base);
  color: var(--dui-ink-1);
}
.dsh-app-center-page .dui-history-drawer-head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--dui-line-hairline);
}
.dsh-app-center-page .dui-history-drawer-head-left { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-app-center-page .dui-history-drawer-title { font-size: 12.5px; font-weight: 600; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-history-controls {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--dui-line-hairline);
  background: var(--dui-bg-base);
}
.dsh-app-center-page .dui-history-search-box {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 8px;
  border-radius: var(--dui-radius-sm);
  background: var(--dui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  transition: box-shadow var(--dui-dur-fast) var(--dui-ease), background-color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-history-search-box:focus-within {
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-accent), 0 0 0 3px var(--dui-accent-soft);
}
.dsh-app-center-page .dui-history-search-icon { flex: none; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-history-search-input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 12.5px;
}
.dsh-app-center-page .dui-history-search-input::placeholder { color: var(--dui-ink-4); }
.dsh-app-center-page .dui-history-scopes { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }
.dsh-app-center-page .dui-history-scope-pill {
  appearance: none;
  border: 0;
  height: 24px;
  padding: 0 9px;
  border-radius: 6px;
  background: transparent;
  color: var(--dui-ink-3);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-history-scope-pill:hover { background: var(--dui-bg-hover); color: var(--dui-ink-1); }
.dsh-app-center-page .dui-history-scope-pill[data-active='true'] { background: var(--dui-bg-selected); color: var(--dui-ink-1); }
.dsh-app-center-page .dui-history-list { flex: 1; min-height: 0; overflow-y: auto; padding: 6px; display: flex; flex-direction: column; gap: 8px; }
.dsh-app-center-page .dui-history-group { display: flex; flex-direction: column; gap: 2px; }
.dsh-app-center-page .dui-history-group-head { display: flex; align-items: center; justify-content: space-between; padding: 4px 8px 2px; font-size: 11px; font-weight: 500; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-history-group-count { font-size: 11px; color: var(--dui-ink-4); }
.dsh-app-center-page .dui-history-empty { padding: 22px 12px; text-align: center; font-size: 12.5px; color: var(--dui-ink-3); display: flex; flex-direction: column; align-items: center; gap: 8px; }
.dsh-app-center-page .dui-history-empty-text { margin: 0; }
.dsh-app-center-page .dui-history-item { display: flex; align-items: center; gap: 4px; border-radius: var(--dui-radius-sm); transition: background-color var(--dui-dur-fast) var(--dui-ease); }
.dsh-app-center-page .dui-history-item:hover,
.dsh-app-center-page .dui-history-item[data-highlighted='true'] { background: var(--dui-bg-hover); }
.dsh-app-center-page .dui-history-item[data-active='true'] { background: var(--dui-bg-selected); }
.dsh-app-center-page .dui-history-item-main {
  flex: 1;
  min-width: 0;
  appearance: none;
  border: 0;
  background: transparent;
  color: inherit;
  text-align: left;
  padding: 7px 8px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font: inherit;
}
.dsh-app-center-page .dui-history-item-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.dsh-app-center-page .dui-history-item-title-wrap { display: inline-flex; align-items: center; gap: 5px; min-width: 0; flex: 1; }
.dsh-app-center-page .dui-history-pin-badge { flex: none; color: var(--dui-accent); }
.dsh-app-center-page .dui-history-item-title { font-size: 13px; font-weight: 500; color: var(--dui-ink-1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-history-item[data-active='true'] .dui-history-item-title,
.dsh-app-center-page .dui-history-item[data-unread='true'] .dui-history-item-title { font-weight: 600; color: var(--dui-ink-1); }
.dsh-app-center-page .dui-history-item-meta { flex: none; display: inline-flex; align-items: center; gap: 5px; }
.dsh-app-center-page .dui-history-item-count { font-size: 10.5px; padding: 1px 5px; border-radius: 999px; background: var(--dui-bg-subtle); color: var(--dui-ink-3); }
.dsh-app-center-page .dui-history-item-time { flex: none; font-size: 11px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-history-item-sub { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-app-center-page .dui-history-item-scope { flex: none; font-size: 11px; color: var(--dui-ink-3); background: var(--dui-bg-subtle); padding: 0 5px; border-radius: 4px; }
.dsh-app-center-page .dui-history-item-preview { font-size: 12px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-history-item-actions { flex: none; display: inline-flex; align-items: center; gap: 2px; margin-right: 4px; opacity: 0; transition: opacity var(--dui-dur-fast) var(--dui-ease); }
.dsh-app-center-page .dui-history-item:hover .dui-history-item-actions,
.dsh-app-center-page .dui-history-item:focus-within .dui-history-item-actions,
.dsh-app-center-page .dui-history-item[data-active='true'] .dui-history-item-actions,
.dsh-app-center-page .dui-history-item[data-highlighted='true'] .dui-history-item-actions { opacity: 1; }
.dsh-app-center-page .dui-history-rename-row { flex: 1; min-width: 0; display: flex; align-items: center; gap: 4px; padding: 4px 6px; }
.dsh-app-center-page .dui-history-rename-input {
  flex: 1;
  min-width: 0;
  height: 26px;
  padding: 0 7px;
  border: 0;
  border-radius: 6px;
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-accent), 0 0 0 2.5px var(--dui-accent-soft);
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 12.5px;
  outline: none;
}
.dsh-app-center-page .dui-history-delete-confirm { flex: none; display: inline-flex; align-items: center; gap: 4px; padding-right: 6px; }
.dsh-app-center-page .dui-history-more-wrap { padding: 4px 2px 2px; }
.dsh-app-center-page .dui-history-more-btn { width: 100%; justify-content: center; }

.dsh-app-center-page .dui-stream-stage {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.dsh-app-center-page .dui-stream-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 18px clamp(14px, 3vw, 28px) 20px;
}
.dsh-app-center-page .dui-stream {
  width: 100%;
  max-width: var(--dsh-chat-content-width, 748px);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.dsh-app-center-page .dui-chat-messages { display: flex; flex-direction: column; gap: 18px; }
.dsh-app-center-page .dui-user-row { display: flex; justify-content: flex-end; }
.dsh-app-center-page .dui-user-bubble {
  max-width: min(525px, 82%);
  padding: 10px 15px;
  border-radius: 16px;
  background: var(--dui-bg-bubble);
  color: var(--dui-ink-1);
  font-size: var(--dsh-content-font-size, 14px);
  line-height: 22px;
  white-space: pre-wrap;
  word-break: break-word;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.dsh-app-center-page .dui-user-attachments {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.dsh-app-center-page .dui-user-attachment-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  max-width: 220px;
  height: 22px;
  padding: 0 7px;
  border-radius: 6px;
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  font-size: 11.5px;
  line-height: 1;
  color: var(--dui-ink-2);
  white-space: nowrap;
}
.dsh-app-center-page .dui-user-bubble-text {
  white-space: pre-wrap;
  word-break: break-word;
}
.dsh-app-center-page .dui-ai-block,
.dsh-app-center-page .dui-ai-turn { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.dsh-app-center-page .dui-ai-prose { margin: 0; font-size: var(--dsh-content-font-size, 14px); line-height: 24px; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-system-note { align-self: center; padding: 4px 10px; border-radius: 999px; background: var(--dui-bg-subtle); color: var(--dui-ink-3); font-size: 12px; }
.dsh-app-center-page .dui-chat-empty { padding: 36px 16px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px; }
.dsh-app-center-page .dui-chat-empty-badge { width: 36px; height: 36px; border-radius: 10px; background: var(--dui-bg-subtle); color: var(--dui-ink-2); display: inline-flex; align-items: center; justify-content: center; }
.dsh-app-center-page .dui-chat-empty-title { margin: 0; font-size: 14px; font-weight: 600; color: var(--dui-ink-1); }
.dsh-app-center-page .dui-chat-empty-desc { margin: 0; max-width: 360px; font-size: 12.5px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-quick-prompts { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-top: 6px; }
.dsh-app-center-page .dui-quick-prompt-btn {
  appearance: none;
  border: 0;
  border-radius: 999px;
  padding: 6px 12px;
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-quick-prompt-btn:hover { background: var(--dui-bg-muted); color: var(--dui-ink-1); }

.dsh-app-center-page .dui-scroll-bottom-btn {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 15;
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 11px;
  border: 0;
  border-radius: 999px;
  background: var(--dui-bg-base);
  color: var(--dui-ink-2);
  box-shadow: var(--dui-shadow-popover);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.dsh-app-center-page .dui-running-strip { display: flex; flex-direction: column; gap: 5px; padding-top: 4px; }
.dsh-app-center-page .dui-running-divider { height: 1px; background: var(--dui-line-hairline); }
.dsh-app-center-page .dui-running-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.dsh-app-center-page .dui-running-left { display: flex; align-items: center; gap: 7px; min-width: 0; flex: 1; }
.dsh-app-center-page .dui-activity-spinner { color: var(--dui-accent); }
.dsh-app-center-page .dui-running-label { font-size: 13px; color: var(--dui-ink-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-activity-timer { flex: none; font-size: 12px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-activity-recent { font-size: 12px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-inline-working {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 26px;
  padding: 2px 0;
  color: var(--dui-ink-3);
  font-size: 13px;
  align-self: flex-start;
}

/* Exact DSH TextShimmer Loading Sweep (.dui-shimmer) */
@keyframes dui-shimmer-sweep {
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
}
.dsh-app-center-page .dui-shimmer {
  display: inline-block;
  color: var(--dui-ink-2);
}
.dsh-app-center-page .dui-shimmer[data-active='true'] {
  color: transparent;
  background-image: linear-gradient(
    90deg,
    var(--dui-ink-3) 0%,
    var(--dui-ink-3) 34%,
    var(--dui-ink-1) 50%,
    var(--dui-ink-3) 66%,
    var(--dui-ink-3) 100%
  );
  background-size: 240% 100%;
  background-position: 100% 0;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: dui-shimmer-sweep 1.85s linear infinite;
}

/* DSH Native 4-Layer Agent Process Hierarchy (.dui-l1-* .. .dui-l4-*) */
.dsh-app-center-page .dui-l1-turn-process { display: flex; flex-direction: column; min-width: 0; }
.dsh-app-center-page .dui-l1-toggle {
  appearance: none;
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 24px;
  padding: 2px 0;
  border: 0;
  border-radius: var(--dui-radius-xs);
  background: transparent;
  color: var(--dui-ink-3);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  cursor: pointer;
  transition: color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-l1-toggle:hover { color: var(--dui-ink-1); }
.dsh-app-center-page .dui-l1-label { white-space: nowrap; }
.dsh-app-center-page .dui-l1-chevron { display: inline-flex; align-items: center; justify-content: center; color: inherit; }
.dsh-app-center-page .dui-l1-body {
  margin-top: 6px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--dui-line-hairline);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dsh-app-center-page .dui-l2-group { display: flex; flex-direction: column; min-width: 0; }
.dsh-app-center-page .dui-l1-body .dui-l2-group { padding-left: 4px; }
.dsh-app-center-page .dui-l2-toggle {
  appearance: none;
  align-self: flex-start;
  max-width: 100%;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 26px;
  padding: 2px 0;
  border: 0;
  border-radius: var(--dui-radius-xs);
  background: transparent;
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: left;
  cursor: pointer;
  transition: color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-l2-toggle:hover:not(:disabled) { color: var(--dui-ink-1); }
.dsh-app-center-page .dui-l2-toggle:disabled { cursor: default; }
.dsh-app-center-page .dui-l2-icon-slot { width: 16px; height: 16px; display: inline-flex; align-items: center; justify-content: center; color: var(--dui-ink-3); flex: none; }
.dsh-app-center-page .dui-l2-chevron,
.dsh-app-center-page .dui-l2-icon-live,
.dsh-app-center-page .dui-l2-icon-hover { display: inline-flex; align-items: center; justify-content: center; }
.dsh-app-center-page .dui-l2-icon-slot[data-live-swap='true'] .dui-l2-icon-hover { display: none; }
.dsh-app-center-page .dui-l2-toggle:hover:not(:disabled) .dui-l2-icon-slot[data-live-swap='true'] .dui-l2-icon-live { display: none; }
.dsh-app-center-page .dui-l2-toggle:hover:not(:disabled) .dui-l2-icon-slot[data-live-swap='true'] .dui-l2-icon-hover { display: inline-flex; }
.dsh-app-center-page .dui-l2-title-wrap { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-l2-label,
.dsh-app-center-page .dui-l2-shimmer { font-size: 13px; line-height: 20px; }
.dsh-app-center-page .dui-l2-timer { flex: none; margin-left: 4px; font-size: 12px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-l2-recent { padding-left: 22px; margin-top: 2px; font-size: 12px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.dsh-app-center-page .dui-l3-list { padding-left: 18px; margin-top: 4px; display: flex; flex-direction: column; gap: 2px; }
.dsh-app-center-page .dui-l3-step { display: flex; flex-direction: column; min-width: 0; }
.dsh-app-center-page .dui-l3-row {
  appearance: none;
  width: 100%;
  min-height: 28px;
  padding: 3px 6px 3px 2px;
  border: 0;
  border-radius: var(--dui-radius-xs);
  background: transparent;
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 12.5px;
  line-height: 19px;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  transition: color var(--dui-dur-fast) var(--dui-ease), background-color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-l3-row:hover:not(:disabled) { color: var(--dui-ink-1); background: var(--dui-bg-hover); }
.dsh-app-center-page .dui-l3-row:disabled { cursor: default; }
.dsh-app-center-page .dui-l3-icon-slot { width: 16px; height: 16px; display: inline-flex; align-items: center; justify-content: center; color: var(--dui-ink-3); flex: none; }
.dsh-app-center-page .dui-l3-icon-default { display: inline-flex; align-items: center; justify-content: center; }
.dsh-app-center-page .dui-l3-icon-chevron { display: none; align-items: center; justify-content: center; }
.dsh-app-center-page .dui-l3-row:hover:not(:disabled) .dui-l3-icon-slot[data-expandable='true'] .dui-l3-icon-default,
.dsh-app-center-page .dui-l3-step[data-open='true'] .dui-l3-icon-slot[data-expandable='true'] .dui-l3-icon-default { display: none; }
.dsh-app-center-page .dui-l3-row:hover:not(:disabled) .dui-l3-icon-slot[data-expandable='true'] .dui-l3-icon-chevron,
.dsh-app-center-page .dui-l3-step[data-open='true'] .dui-l3-icon-slot[data-expandable='true'] .dui-l3-icon-chevron { display: inline-flex; }
.dsh-app-center-page .dui-l3-copy { display: inline-flex; align-items: center; gap: 5px; min-width: 0; flex: 1; overflow: hidden; }
.dsh-app-center-page .dui-l3-primary { flex: none; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-l3-row:hover:not(:disabled) .dui-l3-primary,
.dsh-app-center-page .dui-l3-step[data-open='true'] .dui-l3-primary { color: var(--dui-ink-1); }
.dsh-app-center-page .dui-l3-sep { flex: none; color: var(--dui-ink-4); }
.dsh-app-center-page .dui-l3-detail { min-width: 0; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-l3-shimmer { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-l3-meta { display: inline-flex; align-items: center; gap: 6px; flex: none; margin-left: auto; }
.dsh-app-center-page .dui-l3-dur { font-size: 11.5px; color: var(--dui-ink-3); }
@keyframes dui-thinking-breath {
  0%, 100% { opacity: 0.48; }
  50% { opacity: 1; }
}
.dsh-app-center-page .dui-thinking-pulse { animation: dui-thinking-breath 1.8s var(--dui-ease) infinite; }
.dsh-app-center-page .dui-l3-subcalls-pill { height: 18px; padding: 0 6px; font-size: 11px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-l3-subcalls-pill[data-running='true'] { background: var(--dui-bg-muted); }

.dsh-app-center-page .dui-l4-well {
  margin: 4px 0 8px 20px;
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--dui-bg-subtle);
  max-height: 280px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dsh-app-center-page .dui-l4-well[data-ptc='true'] { max-height: 420px; }
.dsh-app-center-page .dui-l4-tags { display: flex; flex-wrap: wrap; gap: 10px; padding-bottom: 6px; border-bottom: 1px solid var(--dui-line-hairline); }
.dsh-app-center-page .dui-l4-tag { display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-l4-tag-name { font-family: var(--dui-font-mono); font-size: 11.5px; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-l4-tag-status { font-size: 11px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-l4-pre { margin: 0; font-family: var(--dui-font-mono); font-size: 12px; line-height: 18px; color: var(--dui-ink-2); white-space: pre-wrap; word-break: break-word; }
.dsh-app-center-page .dui-l4-prose { font-size: 12.5px; line-height: 19px; color: var(--dui-ink-2); white-space: pre-wrap; word-break: break-word; }
.dsh-app-center-page .dui-l4-reasoning-prose { font-size: 12.5px; line-height: 19px; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-l4-reasoning-prose .dui-md { gap: 7px; font-size: 12.5px; line-height: 19px; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-l4-reasoning-prose .dui-md-heading { margin-top: 4px; font-size: 13px; line-height: 19px; color: var(--dui-ink-1); }
.dsh-app-center-page .dui-l4-reasoning-prose .dui-md-code { font-size: 11.5px; background: var(--dui-bg-muted); }
.dsh-app-center-page .dui-l4-tool,
.dsh-app-center-page .dui-l4-ptc { display: flex; flex-direction: column; gap: 10px; }
.dsh-app-center-page .dui-l4-code { background: var(--dui-bg-base); }
.dsh-app-center-page .dui-l4-code-pre { padding: 9px 11px; font-size: 11.5px; line-height: 17.5px; }
.dsh-app-center-page .dui-l4-subcalls { display: flex; flex-direction: column; gap: 3px; }
.dsh-app-center-page .dui-l4-subcall {
  display: flex;
  flex-direction: column;
  border-radius: var(--dui-radius-sm);
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  overflow: hidden;
}
.dsh-app-center-page .dui-l4-subcall-row {
  appearance: none;
  width: 100%;
  min-height: 26px;
  padding: 4px 8px;
  border: 0;
  background: transparent;
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: color var(--dui-dur-fast) var(--dui-ease), background-color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-l4-subcall-row:hover:not(:disabled) { color: var(--dui-ink-1); background: var(--dui-bg-hover); }
.dsh-app-center-page .dui-l4-subcall-row:disabled { cursor: default; }
.dsh-app-center-page .dui-l4-subcall-icon { width: 14px; height: 14px; display: inline-flex; align-items: center; justify-content: center; color: var(--dui-ink-3); flex: none; }
.dsh-app-center-page .dui-l4-subcall-icon-default { display: inline-flex; align-items: center; justify-content: center; }
.dsh-app-center-page .dui-l4-subcall-icon-chevron { display: none; align-items: center; justify-content: center; }
.dsh-app-center-page .dui-l4-subcall-row:hover:not(:disabled) .dui-l4-subcall-icon[data-expandable='true'] .dui-l4-subcall-icon-default,
.dsh-app-center-page .dui-l4-subcall[data-open='true'] .dui-l4-subcall-icon[data-expandable='true'] .dui-l4-subcall-icon-default { display: none; }
.dsh-app-center-page .dui-l4-subcall-row:hover:not(:disabled) .dui-l4-subcall-icon[data-expandable='true'] .dui-l4-subcall-icon-chevron,
.dsh-app-center-page .dui-l4-subcall[data-open='true'] .dui-l4-subcall-icon[data-expandable='true'] .dui-l4-subcall-icon-chevron { display: inline-flex; }
.dsh-app-center-page .dui-l4-subcall-copy { display: inline-flex; align-items: center; gap: 5px; min-width: 0; flex: 1; overflow: hidden; }
.dsh-app-center-page .dui-l4-subcall-primary { flex: none; font-weight: 500; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-l4-subcall-row:hover:not(:disabled) .dui-l4-subcall-primary,
.dsh-app-center-page .dui-l4-subcall[data-open='true'] .dui-l4-subcall-primary { color: var(--dui-ink-1); }
.dsh-app-center-page .dui-l4-subcall-detail { min-width: 0; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-l4-subcall-body {
  padding: 8px 10px;
  border-top: 1px solid var(--dui-line-hairline);
  background: var(--dui-bg-subtle);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dsh-app-center-page .dui-l4-tool-meta { display: flex; align-items: center; gap: 6px; }
.dsh-app-center-page .dui-l4-section { display: flex; flex-direction: column; gap: 4px; }
.dsh-app-center-page .dui-l4-section-label { font-size: 11px; font-weight: 500; color: var(--dui-ink-3); }

/* Work Steps, Reasoning, Tool Trace & Turn Final */
.dsh-app-center-page .dui-work-steps { display: flex; flex-direction: column; gap: 6px; }
.dsh-app-center-page .dui-work-summary {
  appearance: none;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 32px;
  padding: 5px 10px;
  border: 0;
  border-radius: var(--dui-radius-md);
  background: var(--dui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 12.5px;
  text-align: left;
  cursor: pointer;
}
.dsh-app-center-page .dui-work-summary:hover { background: var(--dui-bg-hover); color: var(--dui-ink-1); }
.dsh-app-center-page .dui-work-summary-left { display: flex; align-items: center; gap: 7px; min-width: 0; flex: 1; }
.dsh-app-center-page .dui-work-summary-icon { display: inline-flex; align-items: center; justify-content: center; color: var(--dui-ink-3); flex: none; }
.dsh-app-center-page .dui-work-summary-label { font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-work-summary-right { display: inline-flex; align-items: center; gap: 7px; flex: none; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-work-steps-list { display: flex; flex-direction: column; gap: 6px; padding: 6px; border-radius: var(--dui-radius-md); background: var(--dui-bg-subtle); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); }
.dsh-app-center-page .dui-work-steps-list .dui-tool-card { background: var(--dui-bg-base); }
.dsh-app-center-page .dui-reasoning-card { border-radius: var(--dui-radius-sm); background: var(--dui-bg-base); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); overflow: hidden; }
.dsh-app-center-page .dui-reasoning-head { appearance: none; width: 100%; border: 0; background: transparent; color: var(--dui-ink-2); padding: 6px 9px; display: flex; align-items: center; justify-content: space-between; gap: 8px; font: inherit; font-size: 12px; text-align: left; cursor: pointer; }
.dsh-app-center-page .dui-reasoning-head:hover { background: var(--dui-bg-hover); }
.dsh-app-center-page .dui-reasoning-head-left { display: flex; align-items: center; gap: 6px; min-width: 0; flex: 1; }
.dsh-app-center-page .dui-reasoning-label { flex: none; font-weight: 500; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-reasoning-preview { color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-reasoning-body { padding: 8px 10px; border-top: 1px solid var(--dui-line-hairline); }
.dsh-app-center-page .dui-reasoning-text { margin: 0; font-size: 12.5px; line-height: 19px; color: var(--dui-ink-2); white-space: pre-wrap; word-break: break-word; }
.dsh-app-center-page .dui-step-thought { padding: 8px 10px; border-radius: var(--dui-radius-sm); background: var(--dui-bg-base); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); display: flex; flex-direction: column; gap: 6px; }
.dsh-app-center-page .dui-step-thought-head { display: flex; align-items: center; gap: 6px; }
.dsh-app-center-page .dui-turn-final { min-width: 0; }
.dsh-app-center-page .dui-tool-list { display: flex; flex-direction: column; gap: 6px; }
.dsh-app-center-page .dui-tool-card { border-radius: var(--dui-radius-md); background: var(--dui-bg-subtle); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); overflow: hidden; }
.dsh-app-center-page .dui-tool-head { width: 100%; appearance: none; border: 0; background: transparent; color: inherit; padding: 7px 10px; display: flex; align-items: center; justify-content: space-between; gap: 8px; font: inherit; cursor: pointer; text-align: left; }
.dsh-app-center-page .dui-tool-head:disabled { cursor: default; }
.dsh-app-center-page .dui-tool-head-left { display: flex; align-items: center; gap: 7px; min-width: 0; flex: 1; }
.dsh-app-center-page .dui-tool-icon { width: 20px; height: 20px; border-radius: 6px; background: var(--dui-bg-base); color: var(--dui-ink-2); display: inline-flex; align-items: center; justify-content: center; flex: none; }
.dsh-app-center-page .dui-tool-name { font-weight: 500; color: var(--dui-ink-1); flex: none; }
.dsh-app-center-page .dui-tool-summary { font-size: 12px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-tool-head-right { display: flex; align-items: center; gap: 7px; flex: none; }
.dsh-app-center-page .dui-tool-dur { font-size: 11.5px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-tool-body { padding: 0 10px 10px; display: flex; flex-direction: column; gap: 8px; border-top: 1px solid var(--dui-line-hairline); }
.dsh-app-center-page .dui-tool-section-label { margin: 8px 0 4px; font-size: 11px; font-weight: 500; color: var(--dui-ink-3); }

.dsh-app-center-page .dui-completion-inner {
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}
.dsh-app-center-page .dui-completion-left { display: flex; align-items: center; gap: 12px; min-width: 0; flex: 1; }
.dsh-app-center-page .dui-completion-icon {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: var(--dui-success-soft);
  color: var(--dui-success);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}
.dsh-app-center-page .dui-completion-copy { min-width: 0; flex: 1; }
.dsh-app-center-page .dui-completion-title { margin: 0; font-size: 14px; font-weight: 600; color: var(--dui-ink-1); }
.dsh-app-center-page .dui-completion-desc { margin: 2px 0 0; font-size: 12px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-completion-actions { display: flex; align-items: center; gap: 8px; }

.dsh-app-center-page .dui-md { display: flex; flex-direction: column; gap: 9px; font-size: var(--dsh-content-font-size, 14px); line-height: 23px; color: var(--dui-ink-1); word-break: break-word; }
.dsh-app-center-page .dui-md-p { margin: 0; white-space: pre-wrap; }
.dsh-app-center-page .dui-md-heading { margin: 4px 0 0; font-weight: 600; color: var(--dui-ink-1); }
.dsh-app-center-page .dui-md-list { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 4px; }
.dsh-app-center-page .dui-md-code { font-family: var(--dui-font-mono); font-size: 12px; padding: 1px 5px; border-radius: 5px; background: var(--dui-bg-subtle); }
.dsh-app-center-page .dui-md-codewrap { border-radius: var(--dui-radius-md); background: var(--dui-bg-subtle); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); overflow: hidden; }
.dsh-app-center-page .dui-md-codebar { display: flex; align-items: center; justify-content: space-between; padding: 5px 10px; border-bottom: 1px solid var(--dui-line-hairline); }
.dsh-app-center-page .dui-md-codelang { font-size: 11px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-code-copy { appearance: none; border: 0; background: transparent; color: var(--dui-ink-3); font: inherit; font-size: 11.5px; display: inline-flex; align-items: center; gap: 4px; padding: 2px 6px; border-radius: 5px; cursor: pointer; }
.dsh-app-center-page .dui-md-pre { margin: 0; padding: 10px 12px; overflow-x: auto; font-family: var(--dui-font-mono); font-size: 12px; line-height: 18px; }
.dsh-app-center-page .dui-md-quote { padding: 9px 12px; border-radius: var(--dui-radius-md); background: var(--dui-bg-subtle); color: var(--dui-ink-2); }
.dsh-app-center-page .dui-md-link { color: var(--dui-accent); text-decoration: none; }
.dsh-app-center-page .dui-md-hr { border: 0; height: 1px; background: var(--dui-line-hairline); margin: 4px 0; }
.dsh-app-center-page .dui-md-table-wrap { overflow-x: auto; border-radius: var(--dui-radius-md); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); }
.dsh-app-center-page .dui-md-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
.dsh-app-center-page .dui-md-table th,
.dsh-app-center-page .dui-md-table td { padding: 7px 10px; text-align: left; border-bottom: 1px solid var(--dui-line-hairline); }
.dsh-app-center-page .dui-md-table th { background: var(--dui-bg-subtle); font-weight: 600; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-md-h1 { font-size: 16.5px; line-height: 24px; }
.dsh-app-center-page .dui-md-h2 { font-size: 15px; line-height: 22px; }
.dsh-app-center-page .dui-md-h3 { font-size: 14px; line-height: 20px; }
.dsh-app-center-page .dui-md-h4 { font-size: 13.5px; line-height: 20px; }
.dsh-app-center-page .dui-md-math-block { overflow-x: auto; padding: 8px 12px; border-radius: var(--dui-radius-md); background: var(--dui-bg-subtle); text-align: center; }
.dsh-app-center-page .dui-md-math-inline { display: inline-block; vertical-align: baseline; }
.dsh-app-center-page .dui-md-katex { display: inline-block; max-width: 100%; }
.dsh-app-center-page .dui-visual-skeleton-inner { padding: 12px 14px; display: flex; flex-direction: column; gap: 10px; }
.dsh-app-center-page .dui-visual-skeleton-row { display: flex; align-items: center; gap: 8px; }
.dsh-app-center-page .dui-visual-skeleton-label { font-size: 12.5px; font-weight: 500; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-visual-skeleton-bars { display: flex; flex-direction: column; gap: 6px; }
.dsh-app-center-page .dui-skeleton-line { display: block; height: 8px; border-radius: 999px; background: var(--dui-bg-muted); }
.dsh-app-center-page .dui-citation-pill {
  appearance: none;
  display: inline-flex;
  align-items: center;
  height: 19px;
  padding: 0 6px;
  margin: 0 2px;
  border: 0;
  border-radius: 5px;
  background: var(--dui-accent-soft);
  color: var(--dui-accent);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1;
  vertical-align: 1px;
  cursor: pointer;
}
.dsh-app-center-page .dui-visual-fallback-meta { display: flex; align-items: center; gap: 8px; min-width: 0; }
.dsh-app-center-page .dui-visual-fallback-title { font-size: 12.5px; font-weight: 500; color: var(--dui-ink-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-visual-fallback-body { padding: 12px; overflow: hidden; }
.dsh-app-center-page .dui-visual-svg-stage { display: flex; justify-content: center; overflow-x: auto; }
.dsh-app-center-page .dui-visual-svg-stage svg { max-width: 100%; height: auto; }
.dsh-app-center-page .dui-visual-iframe { width: 100%; border: 0; border-radius: var(--dui-radius-sm); background: var(--dui-bg-base); }
.dsh-app-center-page .dui-visual-caption { margin: 8px 0 0; font-size: 12px; color: var(--dui-ink-3); text-align: center; }
.dsh-app-center-page .dui-context-bar { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px 10px 4px; }
.dsh-app-center-page .dui-context-bar-compact { padding: 4px 2px 6px; }
.dsh-app-center-page .dui-context-chip { display: inline-flex; align-items: center; gap: 5px; max-width: 220px; height: 26px; padding: 0 6px 0 8px; border-radius: 7px; background: var(--dui-bg-subtle); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); font-size: 12px; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-context-chip-icon { flex: none; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-context-chip-thumb { width: 16px; height: 16px; border-radius: 3px; object-fit: cover; flex: none; }
.dsh-app-center-page .dui-context-chip-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-context-chip-meta { flex: none; font-size: 11px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-context-chip-remove { appearance: none; border: 0; width: 16px; height: 16px; padding: 0; border-radius: 4px; background: transparent; color: var(--dui-ink-3); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; flex: none; }
.dsh-app-center-page .dui-context-chip-remove:hover { background: var(--dui-bg-hover); color: var(--dui-ink-1); }

.dsh-app-center-page .dui-step-wrap { display: flex; flex-direction: column; gap: 8px; }
.dsh-app-center-page .dui-step-compact-strip {
  appearance: none;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 28px;
  padding: 5px 2px;
  border: 0;
  border-top: 1px solid var(--dui-line-hairline);
  border-bottom: 1px solid var(--dui-line-hairline);
  border-radius: 0;
  background: transparent;
  color: var(--dui-ink-3);
  font: inherit;
  font-size: 12.5px;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-step-compact-strip:hover { color: var(--dui-ink-1); }
.dsh-app-center-page .dui-step-compact-title { font-weight: 500; color: var(--dui-ink-1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-step-compact-sep { color: var(--dui-ink-4); flex: none; }
.dsh-app-center-page .dui-step-overview { display: flex; flex-direction: column; gap: 6px; }
.dsh-app-center-page .dui-step-overview-top,
.dsh-app-center-page .dui-step-overview-toggle { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; color: var(--dui-ink-3); border: 0; background: transparent; padding: 2px 0; font: inherit; cursor: pointer; }
.dsh-app-center-page .dui-step-overview-left { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-app-center-page .dui-step-overview-stat { flex: none; font-size: 12px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-step-plan-title { font-weight: 500; color: var(--dui-ink-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-progress-track { position: relative; height: 4px; border-radius: 999px; background: var(--dui-bg-subtle); display: flex; overflow: hidden; }
.dsh-app-center-page .dui-progress-track-inline { width: 56px; flex: none; }
.dsh-app-center-page .dui-progress-seg { height: 100%; transition: width var(--dui-dur) var(--dui-ease); }
.dsh-app-center-page .dui-progress-seg[data-part='done'] { background: var(--dui-success); }
.dsh-app-center-page .dui-progress-seg[data-part='active'] { background: var(--dui-accent); }
.dsh-app-center-page .dui-progress-seg[data-part='blocked'] { background: var(--dui-danger); }
.dsh-app-center-page .dui-progress-shimmer { position: absolute; inset: 0 auto 0 0; background: linear-gradient(90deg, transparent, var(--dui-accent-soft), transparent); pointer-events: none; }
.dsh-app-center-page .dui-dot { width: 6px; height: 6px; border-radius: 999px; background: var(--dui-ink-4); display: inline-block; flex: none; }
.dsh-app-center-page .dui-dot[data-state='ok'] { background: var(--dui-success); }
.dsh-app-center-page .dui-dot[data-state='accent'] { background: var(--dui-accent); }
.dsh-app-center-page .dui-dot[data-state='warn'] { background: var(--dui-warn); }
.dsh-app-center-page .dui-dot[data-state='error'] { background: var(--dui-danger); }
.dsh-app-center-page .dui-step-list,
.dsh-app-center-page .dui-step-group { display: flex; flex-direction: column; gap: 2px; }
.dsh-app-center-page .dui-step-row { display: flex; align-items: flex-start; gap: 8px; padding: 6px 8px; border-radius: var(--dui-radius-sm); }
.dsh-app-center-page .dui-step-row-btn { width: 100%; appearance: none; border: 0; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.dsh-app-center-page .dui-step-row[data-status='active'] { background: var(--dui-accent-soft); }
.dsh-app-center-page .dui-step-icon { width: 17px; height: 17px; margin-top: 1px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; flex: none; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-step-icon[data-status='done'] { background: var(--dui-success-soft); color: var(--dui-success); }
.dsh-app-center-page .dui-step-icon[data-status='active'] { color: var(--dui-accent); }
.dsh-app-center-page .dui-step-icon[data-status='pending']::after {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1.4px solid var(--dui-line-2);
}
.dsh-app-center-page .dui-step-content { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dsh-app-center-page .dui-step-primary { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-app-center-page .dui-step-title { font-size: 13px; color: var(--dui-ink-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-step-title-strong { font-weight: 500; color: var(--dui-ink-1); }
.dsh-app-center-page .dui-step-meta { margin-left: auto; display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; color: var(--dui-ink-3); flex: none; }
.dsh-app-center-page .dui-step-note { font-size: 12px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-step-caret { display: inline-flex; align-items: center; transition: transform var(--dui-dur) var(--dui-ease); }
.dsh-app-center-page .dui-step-caret[data-open='true'] { transform: rotate(90deg); }
.dsh-app-center-page .dui-step-children { padding-left: 20px; display: flex; flex-direction: column; gap: 2px; }
.dsh-app-center-page .dui-step-parallel-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 8px; padding: 4px 0 4px 20px; }
.dsh-app-center-page .dui-step-lane { padding: 6px; border-radius: var(--dui-radius-sm); background: var(--dui-bg-subtle); }
.dsh-app-center-page .dui-step-lane-caption { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; color: var(--dui-ink-3); margin-bottom: 4px; padding: 0 4px; }

/* Unified Global ChatComposer (.dui-composer-*) */
.dsh-app-center-page .dui-composer-dock { flex: none; padding: 6px clamp(12px, 3vw, 24px) 12px; background: var(--dui-bg-base); }
.dsh-app-center-page .dui-composer-anchor {
  position: relative;
  width: 100%;
  max-width: var(--dsh-chat-content-width, 748px);
  margin: 0 auto;
}
.dsh-app-center-page .dui-composer {
  position: relative;
  width: 100%;
}
.dsh-app-center-page .dui-composer-card {
  width: 100%;
  max-width: var(--dsh-chat-content-width, 748px);
  margin: 0 auto;
  border-radius: var(--dsw-radius-panel, 16px);
  background: var(--dui-bg-composer);
  box-shadow: var(--dui-shadow-composer);
  transition: box-shadow var(--dui-dur) var(--dui-ease), border-color var(--dui-dur-fast) var(--dui-ease);
  overflow: visible;
}
.dsh-app-center-page .dui-composer-card:focus-within { box-shadow: var(--dui-shadow-composer-focus); }
.dsh-app-center-page .dui-composer[data-variant='hero'] .dui-composer-card {
  border-radius: 18px;
  box-shadow: var(--dui-shadow-float);
}
.dsh-app-center-page .dui-composer[data-variant='hero'] .dui-composer-card:focus-within {
  box-shadow: var(--dui-shadow-composer-focus);
}
.dsh-app-center-page .dui-composer[data-variant='hero'] .dui-composer-scroll {
  padding: 14px 16px 6px;
}
.dsh-app-center-page .dui-composer[data-variant='hero'] .dui-composer-textarea {
  min-height: 54px;
  font-size: 14.5px;
  line-height: 22px;
}
.dsh-app-center-page .dui-composer[data-variant='hero'] .dui-composer-row {
  padding: 6px 12px 11px;
}
.dsh-app-center-page .dui-composer[data-variant='compact-rect'] .dui-composer-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  min-height: 44px;
  padding: 6px 8px 6px 12px;
  border-radius: var(--dui-radius-md);
  border: 1px solid var(--dui-line-1);
  background: var(--dui-bg-base);
  box-shadow: none;
}
.dsh-app-center-page .dui-composer[data-variant='compact-rect'] .dui-composer-card:focus-within {
  border-color: color-mix(in srgb, var(--dui-accent) 52%, var(--dui-line-1));
  box-shadow: none;
}
.dsh-app-center-page .dui-composer[data-variant='compact-rect'] .dui-composer-send {
  width: 28px;
  height: 28px;
}
.dsh-app-center-page .dui-composer-scroll {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 12px 4px;
}
.dsh-app-center-page .dui-composer-leading {
  flex: none;
  display: inline-flex;
  align-items: center;
  padding-top: 2px;
}
.dsh-app-center-page .dui-composer-textarea {
  flex: 1;
  min-width: 0;
  width: 100%;
  min-height: 36px;
  border: 0;
  outline: none;
  resize: none;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  font-size: var(--dsh-content-font-size, 14px);
  line-height: 22px;
  padding: 0;
}
.dsh-app-center-page .dui-composer-textarea::placeholder { color: var(--dui-ink-4); }
.dsh-app-center-page .dui-composer-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 2px 8px 7px 12px; }
.dsh-app-center-page .dui-composer-tools,
.dsh-app-center-page .dui-composer-trailing { display: flex; align-items: center; gap: 5px; min-width: 0; }
.dsh-app-center-page .dui-composer-add-btn {
  appearance: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--dui-ink-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: none;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-composer-add-btn:hover:not(:disabled) {
  background: var(--dui-bg-hover);
  color: var(--dui-ink-1);
}
.dsh-app-center-page .dui-composer-add-btn:disabled { opacity: 0.4; cursor: not-allowed; }
.dsh-app-center-page .dui-composer-queued-pill {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  background: var(--dui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  color: var(--dui-ink-2);
  font-size: 11.5px;
  font-weight: 500;
  white-space: nowrap;
  flex: none;
}
.dsh-app-center-page .dui-composer-actions {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
}
.dsh-app-center-page .dui-composer-queue-btn {
  appearance: none;
  height: 28px;
  padding: 0 10px;
  border: 0;
  border-radius: 999px;
  background: var(--dui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  white-space: nowrap;
  flex: none;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease), opacity var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-composer-queue-btn:hover:not(:disabled) {
  background: var(--dui-bg-muted);
  color: var(--dui-ink-1);
}
.dsh-app-center-page .dui-composer-queue-btn:disabled { opacity: 0.42; cursor: not-allowed; }
.dsh-app-center-page .dui-composer-send {
  appearance: none;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--dui-accent);
  color: var(--dui-on-solid);
  font: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: none;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), opacity var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-composer-send:hover:not(:disabled) { background: var(--dui-accent-hover); }
.dsh-app-center-page .dui-composer-send:disabled { opacity: 0.36; cursor: not-allowed; }
.dsh-app-center-page .dui-composer-send-steer-pill {
  width: auto;
  height: 30px;
  padding: 0 10px 0 11px;
  gap: 4px;
  font-size: 12px;
  font-weight: 500;
}
.dsh-app-center-page .dui-composer-steer-label { line-height: 1; }
.dsh-app-center-page .dui-composer-send-stop { background: var(--dui-ink-1); color: var(--dui-bg-base); }
.dsh-app-center-page .dui-composer-send-stop:hover:not(:disabled) { background: var(--dui-ink-2); }
.dsh-app-center-page .dui-composer-stop-secondary {
  appearance: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: none;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-composer-stop-secondary:hover:not(:disabled) {
  background: var(--dui-bg-muted);
  color: var(--dui-ink-1);
}
.dsh-app-center-page .dui-composer-footer { padding: 6px 12px 9px; }
.dsh-app-center-page .dui-composer[data-variant='compact-rect'] .dui-composer-footer { padding: 4px 2px 0; }
.dsh-app-center-page .dui-composer-error { padding: 0 12px 8px; }
.dsh-app-center-page .dui-composer[data-variant='compact-rect'] .dui-composer-error { padding: 0 2px; }
.dsh-app-center-page .dui-composer .dui-voice-capsule-icon {
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background: transparent;
  color: var(--dui-ink-2);
}
.dsh-app-center-page .dui-composer .dui-voice-capsule-icon:hover {
  background: var(--dui-bg-hover);
  color: var(--dui-ink-1);
}

/* Global ModelSelectorPopover (.dui-model-*) */
.dsh-app-center-page .dui-model-selector {
  position: relative;
  display: inline-flex;
  align-items: center;
  flex: 0 1 auto;
  min-width: 0;
}
.dsh-app-center-page .dui-model-trigger {
  appearance: none;
  height: 28px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--dui-radius-sm);
  background: transparent;
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 230px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-model-trigger:hover:not(:disabled),
.dsh-app-center-page .dui-model-trigger[aria-expanded='true'] {
  background: var(--dui-bg-hover);
  color: var(--dui-ink-1);
}
.dsh-app-center-page .dui-model-trigger:disabled { opacity: 0.45; cursor: not-allowed; }
.dsh-app-center-page .dui-model-trigger-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-model-trigger-effort { flex: none; font-size: 11.5px; font-weight: 400; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-model-trigger-chevron { flex: none; color: var(--dui-ink-3); transition: transform var(--dui-dur-fast) var(--dui-ease); }
.dsh-app-center-page .dui-model-chevron-open { transform: rotate(180deg); }
.dsh-app-center-page .dui-model-popover {
  position: absolute;
  right: 0;
  z-index: 70;
  width: 280px;
  max-width: min(320px, 86vw);
  border-radius: 14px;
  border: 1px solid var(--dui-line-1);
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-popover);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: dui-trigger-enter var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-model-popover[data-placement='above'] { bottom: calc(100% + 6px); }
.dsh-app-center-page .dui-model-popover[data-placement='below'] { top: calc(100% + 6px); }
.dsh-app-center-page .dui-model-search-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--dui-line-hairline);
}
.dsh-app-center-page .dui-model-search-icon { flex: none; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-model-search {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 12.5px;
}
.dsh-app-center-page .dui-model-search::placeholder { color: var(--dui-ink-4); }
.dsh-app-center-page .dui-model-list {
  max-height: 248px;
  overflow-y: auto;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.dsh-app-center-page .dui-model-group { display: flex; flex-direction: column; gap: 1px; }
.dsh-app-center-page .dui-model-group-label {
  padding: 4px 8px 3px;
  font-size: 11px;
  font-weight: 500;
  color: var(--dui-ink-3);
  user-select: none;
}
.dsh-app-center-page .dui-model-option {
  appearance: none;
  width: 100%;
  padding: 7px 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  text-align: left;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  cursor: pointer;
  transition: background-color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-model-option:hover:not(:disabled) { background: var(--dui-bg-hover); }
.dsh-app-center-page .dui-model-option[data-selected='true'] { background: var(--dui-bg-selected); }
.dsh-app-center-page .dui-model-option-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.dsh-app-center-page .dui-model-option-name { font-size: 12.5px; font-weight: 500; color: var(--dui-ink-1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-model-option-desc { font-size: 11.5px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-model-option-check { flex: none; color: var(--dui-accent); display: inline-flex; align-items: center; }
.dsh-app-center-page .dui-model-empty { padding: 14px 10px; text-align: center; font-size: 12px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-model-effort-section {
  padding: 8px 10px 9px;
  border-top: 1px solid var(--dui-line-hairline);
  background: var(--dui-bg-subtle);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.dsh-app-center-page .dui-model-effort-title { font-size: 11px; font-weight: 500; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-model-effort-pills { display: flex; flex-wrap: wrap; gap: 4px; }
.dsh-app-center-page .dui-model-effort-pill {
  appearance: none;
  flex: 1 1 auto;
  min-width: 44px;
  height: 26px;
  padding: 0 8px;
  border: 0;
  border-radius: 7px;
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-model-effort-pill:hover:not(:disabled) {
  background: var(--dui-bg-hover);
  color: var(--dui-ink-1);
}
.dsh-app-center-page .dui-model-effort-pill[data-active='true'] {
  background: var(--dui-bg-selected);
  color: var(--dui-ink-1);
  box-shadow: inset 0 0 0 1px var(--dui-line-2);
  font-weight: 600;
}

/* Unified VoiceButton (.dui-voice-*) */
.dsh-app-center-page .dui-voice-capsule {
  display: inline-flex;
  align-items: center;
  height: 30px;
  max-width: 240px;
  border-radius: var(--dui-radius-sm);
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
  overflow: hidden;
  flex: none;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease), box-shadow var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-voice-capsule-compact { height: 28px; }
.dsh-app-center-page .dui-voice-capsule-icon { width: 30px; }
.dsh-app-center-page .dui-voice-capsule[data-state='recording'],
.dsh-app-center-page .dui-voice-capsule[data-state='recording-locked'] {
  border-radius: 999px;
  background: var(--dui-accent-soft);
  color: var(--dui-accent);
  box-shadow: inset 0 0 0 1px var(--dui-accent-ring);
}
.dsh-app-center-page .dui-voice-capsule[data-state='error'] {
  border-radius: 999px;
  background: var(--dui-danger-soft);
  color: var(--dui-danger);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dui-danger) 28%, transparent);
}
.dsh-app-center-page .dui-voice-capsule[data-state='unavailable'] { opacity: 0.45; }
.dsh-app-center-page .dui-voice-main {
  appearance: none;
  border: 0;
  height: 100%;
  padding: 0 9px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
  white-space: nowrap;
}
.dsh-app-center-page .dui-voice-capsule-icon .dui-voice-main { width: 100%; padding: 0; }
.dsh-app-center-page .dui-voice-main:disabled { cursor: not-allowed; }
.dsh-app-center-page .dui-voice-text,
.dsh-app-center-page .dui-voice-hint { overflow: hidden; text-overflow: ellipsis; }
.dsh-app-center-page .dui-voice-cancel {
  appearance: none;
  border: 0;
  width: 24px;
  height: 100%;
  padding: 0;
  background: color-mix(in srgb, var(--dui-accent) 10%, transparent);
  color: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.dsh-app-center-page .dui-voice-cancel:hover { background: color-mix(in srgb, var(--dui-accent) 18%, transparent); }
.dsh-app-center-page .dui-voice-rec-dot { width: 7px; height: 7px; border-radius: 50%; background: currentColor; flex: none; }
.dsh-app-center-page .dui-voice-stop-dot { display: inline-flex; align-items: center; justify-content: center; flex: none; }
.dsh-app-center-page .dui-voice-bars { display: inline-flex; align-items: center; gap: 2px; height: 14px; }
.dsh-app-center-page .dui-voice-bar { width: 2px; border-radius: 999px; background: currentColor; transition: height 80ms var(--dui-ease); }
.dsh-app-center-page .dui-voice-timer { font-size: 11.5px; }

/* CompactChatDock (.dui-compact-dock / .dui-dock-*) */
.dsh-app-center-page .dui-compact-dock { width: 100%; display: flex; flex-direction: column; gap: 8px; }
.dsh-app-center-page .dui-dock-anchor { position: relative; width: 100%; }
.dsh-app-center-page .dui-dock-shell {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 10px;
  border-radius: 15px;
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-composer);
  transition: box-shadow var(--dui-dur) var(--dui-ease);
}
.dsh-app-center-page .dui-compact-dock-elevated .dui-dock-shell { box-shadow: var(--dui-shadow-float); }
.dsh-app-center-page .dui-dock-shell:focus-within { box-shadow: var(--dui-shadow-composer-focus); }
.dsh-app-center-page .dui-compact-dock-rect { gap: 6px; }
.dsh-app-center-page .dui-compact-dock-rect .dui-dock-shell,
.dsh-app-center-page .dui-compact-dock-rect.dui-compact-dock-elevated .dui-dock-shell {
  min-height: 44px;
  padding: 6px 8px 6px 10px;
  gap: 4px;
  border-radius: var(--dui-radius-md);
  border: 1px solid var(--dui-line-1);
  background: var(--dui-bg-base);
  box-shadow: none;
  transition: border-color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-compact-dock-rect .dui-dock-shell:focus-within {
  border-color: color-mix(in srgb, var(--dui-accent) 52%, var(--dui-line-1));
  box-shadow: none;
}
.dsh-app-center-page .dui-compact-dock-rect .dui-dock-input-row { align-items: center; min-height: 30px; gap: 6px; }
.dsh-app-center-page .dui-compact-dock-rect .dui-dock-textarea { min-width: 120px; min-height: 22px; padding: 1px 0; font-size: 13px; line-height: 20px; overflow-y: hidden; }
.dsh-app-center-page .dui-compact-dock-rect .dui-composer-send { width: 28px; height: 28px; }
.dsh-app-center-page .dui-compact-dock-rect .dui-dock-response {
  border-radius: var(--dui-radius-md);
  border: 1px solid var(--dui-line-1);
  box-shadow: none;
}
.dsh-app-center-page .dui-compact-dock-rect .dui-trigger-popover[data-placement='below'] {
  position: relative;
  top: auto;
  bottom: auto;
  margin-top: 4px;
  border-radius: var(--dui-radius-md);
  border: 1px solid var(--dui-line-1);
  box-shadow: none;
}

/* Unified Composer Trigger Autocomplete Popover (# / @ / /) */
@keyframes dui-trigger-enter {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.dsh-app-center-page .dui-trigger-popover {
  position: absolute;
  left: 0;
  right: 0;
  z-index: 60;
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  border: 1px solid var(--dui-line-1);
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-popover);
  overflow: hidden;
  animation: dui-trigger-enter var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-trigger-popover[data-placement='above'] { bottom: calc(100% + 6px); }
.dsh-app-center-page .dui-trigger-popover[data-placement='below'] { top: calc(100% + 6px); }
.dsh-app-center-page .dui-trigger-head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--dui-line-hairline);
  background: var(--dui-bg-subtle);
}
.dsh-app-center-page .dui-trigger-head-left { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-app-center-page .dui-trigger-char-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: var(--dui-radius-xs);
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  color: var(--dui-ink-2);
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  flex: none;
}
.dsh-app-center-page .dui-trigger-title { font-size: 11.5px; font-weight: 600; color: var(--dui-ink-2); white-space: nowrap; }
.dsh-app-center-page .dui-trigger-query { font-size: 11.5px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-trigger-hint { flex: none; font-size: 11px; color: var(--dui-ink-4); white-space: nowrap; }
.dsh-app-center-page .dui-trigger-list { max-height: 280px; overflow-y: auto; padding: 6px; display: flex; flex-direction: column; gap: 6px; }
.dsh-app-center-page .dui-trigger-group { display: flex; flex-direction: column; gap: 1px; }
.dsh-app-center-page .dui-trigger-group-label {
  padding: 4px 10px 3px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--dui-ink-3);
  user-select: none;
}
.dsh-app-center-page .dui-trigger-item {
  appearance: none;
  border: 0;
  width: 100%;
  padding: 7px 10px;
  border-radius: 9px;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-trigger-item:hover { background: var(--dui-bg-hover); }
.dsh-app-center-page .dui-trigger-item[data-active='true'] { background: var(--dui-bg-selected); }
.dsh-app-center-page .dui-trigger-item-lead {
  flex: none;
  width: 18px;
  height: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dui-ink-2);
}
.dsh-app-center-page .dui-trigger-item[data-active='true'] .dui-trigger-item-lead { color: var(--dui-ink-1); }
.dsh-app-center-page .dui-trigger-item-icon { flex: none; }
.dsh-app-center-page .dui-trigger-item-glyph { font-family: var(--dui-font-mono); font-size: 13px; font-weight: 600; line-height: 1; }
.dsh-app-center-page .dui-trigger-item-main { flex: 1 1 auto; min-width: 0; display: flex; align-items: baseline; gap: 6px; overflow: hidden; }
.dsh-app-center-page .dui-trigger-item-label { font-size: 13px; font-weight: 500; color: var(--dui-ink-1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-trigger-item-secondary { font-size: 12px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-trigger-item-aside { flex: 0 1 auto; max-width: 48%; min-width: 0; display: inline-flex; align-items: center; justify-content: flex-end; gap: 6px; margin-left: auto; }
.dsh-app-center-page .dui-trigger-item-meta {
  flex: none;
  font-size: 11px;
  color: var(--dui-ink-3);
  background: var(--dui-bg-subtle);
  padding: 1px 6px;
  border-radius: var(--dui-radius-xs);
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-app-center-page .dui-trigger-item-desc { font-size: 12px; line-height: 17px; color: var(--dui-ink-3); text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-trigger-empty { display: flex; align-items: center; justify-content: center; gap: 6px; padding: 14px 10px; font-size: 12px; color: var(--dui-ink-3); }

.dsh-app-center-page .dui-dock-input-row { display: flex; align-items: center; gap: 8px; }
.dsh-app-center-page .dui-dock-leading { flex: none; display: inline-flex; align-items: center; }
.dsh-app-center-page .dui-dock-textarea {
  flex: 1;
  min-width: 0;
  min-height: 34px;
  border: 0;
  outline: none;
  resize: none;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 13.5px;
  line-height: 20px;
  padding: 7px 2px;
}
.dsh-app-center-page .dui-dock-textarea::placeholder { color: var(--dui-ink-4); }
.dsh-app-center-page .dui-dock-trailing { display: flex; align-items: center; gap: 6px; flex: none; }
.dsh-app-center-page .dui-dock-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 2px 0;
  border-top: 1px solid var(--dui-line-hairline);
}
.dsh-app-center-page .dui-dock-footer-left,
.dsh-app-center-page .dui-dock-footer-right { display: flex; align-items: center; gap: 8px; min-width: 0; }
.dsh-app-center-page .dui-dock-error { margin: 0; padding: 0 2px; font-size: 12px; color: var(--dui-danger); }

.dsh-app-center-page .dui-dock-response {
  padding: 10px 12px;
  border-radius: 13px;
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-popover);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dsh-app-center-page .dui-dock-response-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.dsh-app-center-page .dui-dock-response-title-row { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-app-center-page .dui-dock-status-icon { display: inline-flex; align-items: center; justify-content: center; width: 18px; height: 18px; border-radius: 999px; }
.dsh-app-center-page .dui-dock-status-icon[data-tone='success'] { background: var(--dui-success-soft); color: var(--dui-success); }
.dsh-app-center-page .dui-dock-status-icon[data-tone='danger'] { background: var(--dui-danger-soft); color: var(--dui-danger); }
.dsh-app-center-page .dui-dock-response-title { font-size: 12.5px; font-weight: 600; color: var(--dui-ink-1); }
.dsh-app-center-page .dui-dock-response-body { max-height: 220px; overflow-y: auto; }
.dsh-app-center-page .dui-dock-response-detail { margin: 0; font-size: 12px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-dock-response-actions { display: flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 6px; }

.dsh-app-center-page .dui-switch-field { display: inline-flex; align-items: center; gap: 7px; font-size: 12px; color: var(--dui-ink-2); cursor: pointer; user-select: none; }
.dsh-app-center-page .dui-switch {
  appearance: none;
  position: relative;
  width: 30px;
  height: 17px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  background: var(--dui-line-2);
  cursor: pointer;
  flex: none;
  transition: background-color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-switch[aria-checked='true'] { background: var(--dui-accent); }
.dsh-app-center-page .dui-switch-thumb {
  display: block;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: var(--dui-on-solid);
  transition: transform var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-switch[aria-checked='true'] .dui-switch-thumb { transform: translateX(13px); }

/* Cross-Mode QuickEditOverlay (.dui-quick-edit / .dui-qe-*) */
.dsh-app-center-page .dui-quick-edit {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: color-mix(in srgb, var(--dui-ink-1) 14%, transparent);
  user-select: none;
  -webkit-user-select: none;
  overflow: hidden;
}
.dsh-app-center-page .dui-quick-edit[data-position='absolute'] { position: absolute; }
.dsh-app-center-page .dui-qe-backdrop-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; }
.dsh-app-center-page .dui-qe-canvas { position: absolute; inset: 0; cursor: crosshair; touch-action: none; }
.dsh-app-center-page .dui-qe-toolbar {
  position: absolute;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 4px 6px;
  border-radius: 12px;
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-float);
}
.dsh-app-center-page .dui-qe-tool-btn {
  appearance: none;
  border: 0;
  height: 28px;
  padding: 0 9px;
  border-radius: 7px;
  background: transparent;
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-qe-tool-btn:hover:not(:disabled) { background: var(--dui-bg-hover); color: var(--dui-ink-1); }
.dsh-app-center-page .dui-qe-tool-btn:disabled { opacity: 0.36; cursor: not-allowed; }
.dsh-app-center-page .dui-qe-tool-btn[data-active='true'] { background: var(--dui-accent); color: var(--dui-on-solid); }
.dsh-app-center-page .dui-qe-tool-icon { width: 28px; padding: 0; }
.dsh-app-center-page .dui-qe-sep { width: 1px; height: 15px; background: var(--dui-line-1); margin: 0 3px; }
.dsh-app-center-page .dui-qe-dock-wrap {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  width: min(580px, calc(100% - 28px));
}
.dsh-app-center-page .dui-qe-hint { font-size: 11.5px; color: var(--dui-ink-3); white-space: nowrap; }

/* Resizable Split Panels & Drag Handles (.dui-resizable-* / .dui-resize-*) */
.dsh-app-center-page .dui-resizable-panel {
  position: relative;
  flex: 0 0 auto;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: visible;
  transition: width var(--dui-dur) var(--dui-ease);
}

.dsh-app-center-page .dui-resizable-panel[data-dragging='true'] {
  transition: none;
  user-select: none;
  -webkit-user-select: none;
}

.dsh-app-center-page .dui-resizable-panel[data-collapsed='true'] {
  overflow: hidden;
  pointer-events: none;
}

.dsh-app-center-page .dui-resizable-panel-content {
  flex: 1;
  min-width: 0;
  min-height: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-page .dui-resize-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 8px;
  z-index: 30;
  cursor: col-resize;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  display: flex;
  align-items: stretch;
  justify-content: center;
  background: transparent;
}

.dsh-app-center-page .dui-resize-handle[data-side='left'] { right: -4px; }
.dsh-app-center-page .dui-resize-handle[data-side='right'] { left: -4px; }

.dsh-app-center-page .dui-resize-handle::after {
  content: '';
  width: 1px;
  height: 100%;
  background: var(--dui-border);
  transition: background-color var(--dui-dur-fast) var(--dui-ease), width var(--dui-dur-fast) var(--dui-ease);
}

.dsh-app-center-page .dui-resize-handle:hover::after,
.dsh-app-center-page .dui-resize-handle:focus-visible::after,
.dsh-app-center-page .dui-resize-handle[data-dragging='true']::after {
  width: 2px;
  background: var(--dui-accent);
}

.dsh-app-center-page .dui-resize-handle:focus-visible { outline: none; }

.dsh-app-center-page .dui-resize-shield {
  position: fixed;
  inset: 0;
  z-index: 9999;
  cursor: col-resize;
  background: transparent;
  user-select: none;
  -webkit-user-select: none;
}

/* Shared dsh-app-center-ui WorkflowDagCanvas compact mode (100% theme tokens) */
.dsh-app-center-hotkey-dag-wrap {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  min-width: 0;
}

.dsh-app-center-page .dui-dag-compact {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
  min-width: 0;
}

.dsh-app-center-page .dui-dag-compact-connector {
  color: var(--dui-ink-4);
  font-size: 11px;
  line-height: 1;
  flex-shrink: 0;
}

.dsh-app-center-page .dui-dag-compact-col {
  display: inline-flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.dsh-app-center-page .dui-dag-compact-col[data-parallel='true'] {
  padding: 3px 5px;
  border-radius: var(--dui-radius-sm);
  background: var(--dui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
}

.dsh-app-center-page .dui-dag-compact-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 210px;
  height: 22px;
  padding: 0 7px;
  border: 0;
  border-radius: 6px;
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 11.5px;
  line-height: 1;
  text-align: left;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), box-shadow var(--dui-dur-fast) var(--dui-ease);
}

.dsh-app-center-page .dui-dag-compact-chip[data-selected='true'] {
  background: var(--dui-accent-soft);
  box-shadow: inset 0 0 0 1px var(--dui-accent);
}

.dsh-app-center-page .dui-dag-compact-chip[data-disabled='true'] {
  opacity: 0.52;
}

.dsh-app-center-page .dui-dag-compact-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dui-ink-3);
  flex-shrink: 0;
}

.dsh-app-center-page .dui-dag-compact-chip[data-tone='accent'] .dui-dag-compact-icon {
  color: var(--dui-accent);
}

.dsh-app-center-page .dui-dag-compact-chip[data-tone='success'] .dui-dag-compact-icon {
  color: var(--dui-success);
}

.dsh-app-center-page .dui-dag-compact-chip[data-tone='warn'] .dui-dag-compact-icon {
  color: var(--dui-warn);
}

.dsh-app-center-page .dui-dag-compact-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-page .dui-dag-status-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--dui-line-2);
  flex-shrink: 0;
}

.dsh-app-center-page .dui-dag-status-dot[data-status='running'] {
  background: var(--dui-accent);
}

.dsh-app-center-page .dui-dag-status-dot[data-status='waiting'] {
  background: var(--dui-warn);
}

.dsh-app-center-page .dui-dag-status-dot[data-status='done'] {
  background: var(--dui-success);
}

.dsh-app-center-page .dui-dag-status-dot[data-status='error'] {
  background: var(--dui-danger);
}

/* ---- Home 2-Tab Navigation (My Apps / Discover) & Explicit Install Confirmation ---- */

.dsh-app-center-home-tabs {
  margin-left: 6px;
}

.dsh-app-center-home-tabs .dsh-app-center-mode-option {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.dsh-app-center-home-tab-count {
  font-size: 11px;
  color: var(--ui-ink-3);
}

.dsh-app-center-discover-view {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.dsh-app-center-discover-bar {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 16px;
}

.dsh-app-center-discover-cta-row {
  display: flex;
  justify-content: center;
  margin: -8px 0 -4px;
}

.dsh-app-center-install-modal-app-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-floating-confirm-card {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-floating-confirm-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.dsh-app-center-floating-confirm-text {
  margin: 0;
  font-size: 12.5px;
  line-height: 19px;
  color: var(--ui-ink-2);
}

/* ---- Reusable Declarative App Settings Form (AppSettingsForm.tsx) ---- */

.dsh-app-center-settings-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dsh-app-center-settings-form-compact {
  gap: 12px;
}

.dsh-app-center-settings-form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-settings-form-group-title {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  font-weight: 500;
  color: var(--ui-ink-3);
}

.dsh-app-center-settings-form-loading,
.dsh-app-center-settings-form-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 20px 16px;
  border-radius: var(--ui-radius-lg);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  font-size: 12.5px;
  color: var(--ui-ink-3);
}

.dsh-app-center-settings-row-stack {
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
}

.dsh-app-center-settings-row-stack > .dsh-app-center-settings-row-info {
  flex: none;
}

.dsh-app-center-settings-control-select {
  min-width: 156px;
  max-width: 240px;
  flex: none;
}

.dsh-app-center-settings-control-num {
  width: 96px;
  flex: none;
  text-align: right;
}

.dsh-app-center-settings-path-row {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.dsh-app-center-settings-path-row .dsh-app-center-text-input {
  flex: 1;
  min-width: 0;
}

.dsh-app-center-settings-custom-frame-wrap {
  border-radius: var(--ui-radius-lg);
  overflow: hidden;
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
}

.dsh-app-center-settings-custom-frame {
  display: block;
  width: 100%;
  min-height: 280px;
  border: 0;
  background: var(--ui-bg-base);
}

/* ---- 4-Tab App Detail & Smooth AI Upgrade Banner ---- */

.dsh-app-center-detail-tabs {
  margin-top: 18px;
}

.dsh-app-center-detail-tab-panel {
  margin-top: 18px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.dsh-app-center-upgrade-tray {
  background: color-mix(in srgb, var(--ui-accent) 6%, var(--ui-bg-subtle));
  box-shadow: inset 0 0 0 1px var(--ui-accent-ring);
}

.dsh-app-center-upgrade-card {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-upgrade-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}

.dsh-app-center-upgrade-title-row {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.dsh-app-center-upgrade-title {
  margin: 0;
  font-size: 13.5px;
  line-height: 19px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-upgrade-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 19px;
  color: var(--ui-ink-2);
}

.dsh-app-center-upgrade-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-app-center-schema-list-card {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-button-danger {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

@media (hover: hover) {
  .dsh-app-center-button-danger:hover:not(:disabled) {
    background: color-mix(in srgb, var(--ui-danger) 16%, transparent);
  }
}

/* ---- Embedded App View: Upgrade Pill & Uninitialized Onboarding Gate ---- */

.dsh-app-center-embed-upgrade-pill {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 9px;
  margin-right: 4px;
  border: 0;
  border-radius: 999px;
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1px var(--ui-accent-ring);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-embed-upgrade-pill:hover:not(:disabled) {
    background: color-mix(in srgb, var(--ui-accent) 16%, transparent);
  }
}

.dsh-app-center-embed-upgrade-pill:disabled {
  opacity: 0.55;
  cursor: default;
}

.dsh-app-center-embed-gate {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px 20px;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-gate-tray {
  width: 100%;
  max-width: 440px;
}

.dsh-app-center-embed-gate-card {
  padding: 26px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
}

.dsh-app-center-embed-gate-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 2px;
}

/* ---- Native DSH Plugin Bundle Config (plugins.bundle.config) ---- */

.dsh-app-center-bundle-config {
  height: auto;
  overflow: visible;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 4px 0;
}

/* ---- Onboarding v4: Responsive Scroll Shell + Sticky Footer + Default/Custom + 60s PTC Line + Hi-Fi Ask ---- */

.dsh-app-center-onboarding-shell {
  flex: 1;
  min-height: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-onboarding-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: calc(28px + var(--dsh-frame-top-clearance, 0px)) clamp(16px, 4vw, 32px) 28px;
  box-sizing: border-box;
}

.dsh-app-center-onboarding-footer {
  flex: none;
  border-top: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
  padding: 12px clamp(16px, 4vw, 32px);
}

.dsh-app-center-onboarding-footer-inner {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.dsh-app-center-choice-title-row {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.dsh-app-center-scope-summary-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-scope-checks-card {
  padding: 4px 0;
}

.dsh-app-center-scope-check-row {
  align-items: flex-start;
  padding: 11px 14px;
  border-bottom: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-scope-check-row:last-child {
  border-bottom: 0;
}

.dsh-app-center-scope-check-row input[type='checkbox'] {
  margin-top: 3px;
}

.dsh-app-center-scope-check-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.dsh-app-center-scope-check-label {
  font-size: 13px;
  line-height: 19px;
  font-weight: 500;
  color: var(--ui-ink-1);
}

.dsh-app-center-scope-check-desc {
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-3);
}

/* Better PTC v4 Shared 60s Vertical Red Line */
.dsh-app-center-ptc-compare-v4 {
  gap: 6px;
}

.dsh-app-center-ptc-deadline-row {
  position: relative;
  height: 18px;
}

.dsh-app-center-ptc-deadline-badge {
  position: absolute;
  left: 56%;
  top: 0;
  transform: translateX(-50%);
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
  font-size: 10.5px;
  font-weight: 600;
  line-height: 16px;
  white-space: nowrap;
}

.dsh-app-center-ptc-tracks-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 2px;
}

.dsh-app-center-ptc-deadline-line {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 56%;
  width: 0;
  border-left: 1.5px dashed var(--ui-danger);
  z-index: 2;
  pointer-events: none;
}

.dsh-app-center-ptc-bar-v4 {
  position: relative;
  z-index: 1;
  gap: 0;
  background: color-mix(in srgb, var(--ui-bg-base) 55%, transparent);
  border-radius: 6px;
}

.dsh-app-center-ptc-bar-v4 .dsh-app-center-ptc-seg {
  border-inline: 1px solid var(--ui-bg-subtle);
}

.dsh-app-center-ptc-bar-v4 .dsh-app-center-ptc-seg-paused {
  justify-content: flex-start;
  padding: 0 10px;
}

/* Better Ask v4 High-Fidelity Interactive Prototype Comparison */
.dsh-app-center-ask-demo-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dsh-app-center-ask-demo-tab[data-selected='true'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1px var(--ui-accent-ring);
}

.dsh-app-center-ask-demo-radio {
  width: 11px;
  height: 11px;
  border-radius: 999px;
  box-sizing: border-box;
  border: 1.5px solid var(--ui-line-3);
  background: var(--ui-bg-base);
  flex: none;
}

.dsh-app-center-ask-demo-radio[data-selected='true'] {
  border-color: var(--ui-accent);
  border-width: 3.5px;
}

.dsh-app-center-ask-hifi-split {
  display: grid;
  grid-template-columns: 104px minmax(0, 1fr);
  gap: 8px;
}

.dsh-app-center-ask-hifi-sidebar {
  border-radius: 7px;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dsh-app-center-ask-hifi-nav {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 6px;
  border-radius: 5px;
  font-size: 11px;
  line-height: 14px;
  color: var(--ui-ink-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-app-center-ask-hifi-nav-active {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  font-weight: 500;
}

.dsh-app-center-ask-hifi-dot {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--ui-line-3);
  flex: none;
}

.dsh-app-center-ask-hifi-dot[data-tone='accent'] {
  background: var(--ui-accent);
}

.dsh-app-center-ask-hifi-main {
  border-radius: 7px;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}

.dsh-app-center-ask-hifi-main-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.dsh-app-center-ask-hifi-title {
  font-size: 11.5px;
  line-height: 15px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-ask-hifi-badge {
  flex: none;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 600;
  line-height: 14px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
}

.dsh-app-center-ask-hifi-badge[data-tone='success'] {
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

.dsh-app-center-ask-hifi-badge[data-tone='warn'] {
  background: var(--ui-warn-soft);
  color: var(--ui-warn);
}

.dsh-app-center-ask-hifi-chart-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 8px;
  border-radius: 6px;
  background: var(--ui-bg-subtle);
}

.dsh-app-center-ask-hifi-bars {
  display: flex;
  align-items: flex-end;
  gap: 4px;
  height: 28px;
}

.dsh-app-center-ask-hifi-bar {
  width: 8px;
  border-radius: 3px 3px 1px 1px;
  background: color-mix(in srgb, var(--ui-accent) 42%, var(--ui-bg-muted));
}

.dsh-app-center-ask-hifi-bar-peak {
  background: var(--ui-accent);
}

.dsh-app-center-ask-hifi-chart-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1px;
}

.dsh-app-center-ask-hifi-metric {
  font-size: 13px;
  line-height: 16px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-ask-hifi-bento {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.dsh-app-center-ask-hifi-bento-card {
  border-radius: 7px;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  padding: 9px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-ask-hifi-bento-accent {
  box-shadow: inset 0 0 0 1.5px var(--ui-accent);
  background: color-mix(in srgb, var(--ui-accent) 5%, var(--ui-bg-base));
}

.dsh-app-center-ask-hifi-bento-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.dsh-app-center-ask-hifi-kpi {
  font-size: 18px;
  line-height: 22px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-ask-hifi-progress {
  height: 4px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  overflow: hidden;
}

.dsh-app-center-ask-hifi-progress > span {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--ui-accent);
}

.dsh-app-center-ask-hifi-tags {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
}

.dsh-app-center-ask-hifi-tag {
  padding: 2px 7px;
  border-radius: 5px;
  font-size: 10.5px;
  font-weight: 500;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
}

.dsh-app-center-ask-hifi-tag[data-tone='accent'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-ask-demo-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--ui-line-hairline);
}

@media (max-width: 760px) {
  .dsh-app-center-app-grid,
  .dsh-app-center-starter-grid,
  .dsh-app-center-builtin-grid,
  .dsh-app-center-ask-split,
  .dsh-app-center-ask-option-grid,
  .dsh-app-center-ask-hifi-bento,
  .dsh-app-center-display-grid,
  .dsh-app-center-field-grid-2 {
    grid-template-columns: 1fr;
  }
  .dsh-app-center-ask-hifi-split {
    grid-template-columns: 1fr;
  }
  .dsh-app-center-template-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .dsh-app-center-topbar-hint {
    display: none;
  }
}

@media (max-width: 640px) {
  .dsh-app-center-choices {
    grid-template-columns: 1fr;
  }
  .dsh-app-center-search {
    width: 148px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-app-center-page *,
  .dsh-app-center-page *::before,
  .dsh-app-center-page *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
  .dsh-app-center-page .dui-shimmer[data-active='true'] {
    background-image: none;
    color: var(--dui-ink-2);
    -webkit-text-fill-color: currentColor;
  }
}
`;var Ke=ue(ia(),1);var D=ue(Ve(),1),wp=900;function Lp(e,a){if(typeof a=="string"&&a.trim().length>0)return a;if(typeof e?.html=="string"&&e.html.trim().length>0)return e.html}function Sp(e,a){if(typeof a=="string"&&a.trim().length>0)return a.trim();if(typeof e?.path=="string"&&e.path.trim().length>0)return e.path.trim()}function C0({html:e,title:a,variant:t="card",fitMode:i="fit"}){let r=(0,Ke.useRef)(null),[n,o]=(0,Ke.useState)({width:0,height:0});(0,Ke.useEffect)(()=>{let d=r.current;if(!d)return;let f=()=>{let p=d.getBoundingClientRect();o(b=>Math.abs(b.width-p.width)<1&&Math.abs(b.height-p.height)<1?b:{width:p.width,height:p.height})};if(f(),typeof ResizeObserver=="function"){let p=new ResizeObserver(f);return p.observe(d),()=>p.disconnect()}return window.addEventListener("resize",f),()=>window.removeEventListener("resize",f)},[]);let l=i==="fit"&&n.width>0&&n.width<wp,s=l?n.width/wp:1,c=l?{width:`${wp}px`,height:`${Math.max(240,Math.ceil((n.height||240)/s))}px`,transform:`scale(${s})`}:{width:"100%",height:"100%"},u=["dsh-app-center-scaled-viewport",t==="tall"?"dsh-app-center-scaled-viewport-tall":"",t==="compare"?"dsh-app-center-scaled-viewport-compare":""].filter(Boolean).join(" ");return(0,D.jsx)("div",{ref:r,className:u,"data-mode":i,children:(0,D.jsx)("iframe",{className:"dsh-app-center-scaled-iframe",style:c,sandbox:"allow-scripts",srcDoc:e,title:a})})}function Au({t:e,title:a,state:t,tall:i=!1,onZoom:r}){return(0,D.jsxs)("div",{className:"dsh-app-center-visual-frame-box",onClick:n=>n.stopPropagation(),children:[(0,D.jsxs)("div",{className:"dsh-app-center-visual-frame-toolbar",children:[(0,D.jsx)("span",{children:a}),t?.status==="ready"&&t.html&&(0,D.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",onClick:n=>{n.stopPropagation(),r(a,t.html)},children:[(0,D.jsx)(ml,{size:12}),(0,D.jsx)("span",{children:e("askZoomIn")})]})]}),!t||t.status==="loading"?(0,D.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:e("askLoadingVisual")}):t.status==="error"||!t.html?(0,D.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:Nt(e,"askVisualLoadError",{error:t.error??"empty"})}):(0,D.jsx)(C0,{html:t.html,title:a,variant:i?"tall":"card",fitMode:"fit"})]})}function k0({speechBridge:e,t:a,ask:t,speechAvailable:i,loadVisualOverride:r,transcribeAudioOverride:n,onSubmitted:o}){let[l,s]=(0,Ke.useState)(0),[c,u]=(0,Ke.useState)(0),[d,f]=(0,Ke.useState)({}),[p,b]=(0,Ke.useState)({}),[y,C]=(0,Ke.useState)({}),[h,g]=(0,Ke.useState)(!1),[m,x]=(0,Ke.useState)(null),[w,I]=(0,Ke.useState)(null),A=(0,Ke.useId)(),M=(0,Ke.useRef)(null);(0,Ke.useEffect)(()=>{let S=M.current;if(S){if(w){if(!S.open&&typeof S.showModal=="function")try{S.showModal()}catch{}}else if(S.open&&typeof S.close=="function")try{S.close()}catch{}}},[w]),(0,Ke.useEffect)(()=>{s(0),u(0),f({}),b({}),g(!1),x(null),I(null)},[t.key]),(0,Ke.useEffect)(()=>{u(0),I(null)},[l]),(0,Ke.useEffect)(()=>{if(!w)return;let S=F=>{F.key==="Escape"&&(F.preventDefault(),I(null))};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[w]);let _=(0,Ke.useMemo)(()=>{let S=new Set;for(let F of t.questions){let Z=F.html,ne=Lp(F.visual,Z),Oe=Sp(F.visual,F.visualPath);!ne&&Oe&&S.add(Oe);for(let oa of F.options??[]){let Pe=oa.html,Ft=Lp(oa.visual,Pe),Li=Sp(oa.visual,oa.visualPath);!Ft&&Li&&S.add(Li)}}return[...S]},[t]);(0,Ke.useEffect)(()=>{let S=!1;for(let F of _)C(ne=>ne[F]?ne:{...ne,[F]:{status:"loading"}}),(r?r(F).then(ne=>({html:ne})):Promise.reject(new Error("Visual loader unavailable"))).then(ne=>{S||C(Oe=>({...Oe,[F]:{status:"ready",html:ne.html}}))}).catch(ne=>{if(S)return;let Oe=ne instanceof Error?ne.message:String(ne);C(oa=>({...oa,[F]:{status:"error",error:Oe}}))});return()=>{S=!0}},[r,_]);let U=(0,Ke.useCallback)((S,F,Z)=>{let ne=Lp(S,Z);if(ne)return{status:"ready",html:ne};if(S?.error)return{status:"error",error:S.error};let Oe=Sp(S,F);if(Oe)return y[Oe]??{status:"loading"}},[y]),K=t.questions,q=K[l]??K[0];if(!q)return null;let oe=d[q.id]??[],N=p[q.id]??"",G=!!q.multiSelect,Y=S=>{x(null),f(F=>{let Z=F[q.id]??[];if(G){let ne=Z.includes(S);return{...F,[q.id]:ne?Z.filter(Oe=>Oe!==S):[...Z,S]}}return{...F,[q.id]:[S]}})},le=S=>{x(null),b(F=>({...F,[q.id]:S}))},$=S=>{x(null),b(F=>{let Z=(F[q.id]??"").trim();return{...F,[q.id]:Z?`${Z} ${S}`:S}})},T=q.html,H=U(q.visual,q.visualPath,T),P=q.options??[],L=P.map(S=>U(S.visual,S.visualPath,S.html)),k=L.some(S=>S!==void 0),O=P.map((S,F)=>({opt:S,state:L[F]})).filter(S=>S.state!==void 0),Q=H!==void 0||k,E=oe.length>0||N.trim().length>0||P.length===0,z=async()=>{if(!E){x(a("askSelectRequired"));return}g(!0),x(null);try{let S=K.map(F=>{let Z=d[F.id]??[],ne=(p[F.id]??"").trim();return{id:F.id,selected:Z,...ne?{custom:ne}:{}}});t.resolve({answers:S}),o?.()}catch(S){let F=S instanceof Error?S.message:String(S);x(Nt(a,"askSubmitError",{error:F})),g(!1)}},X=()=>{if(!h){g(!0),x(null);try{let S=a("askLetAiDecidePayload"),F=K.map(Z=>({id:Z.id,selected:[],custom:S}));t.resolve({answers:F}),o?.()}catch(S){let F=S instanceof Error?S.message:String(S);x(Nt(a,"askSubmitError",{error:F})),g(!1)}}},re=(0,Ke.useMemo)(()=>{let S=[];return H!==void 0&&S.push({id:"question-visual",title:q.header||q.question,state:H}),P.forEach((F,Z)=>{let ne=L[Z];ne!==void 0&&S.push({id:`option-${Z}`,title:F.label,optionLabel:F.label,optionIndex:Z,state:ne})}),S},[q.header,q.question,P,L,H]),be=(S,F="single")=>{let Z=k&&re.some(Oe=>Oe.id===`option-${c}`)?`option-${c}`:re[0]?.id,ne=S||Z;ne&&I({activeId:ne,mode:F,fitMode:"fit"})},W=(S,F)=>{let Z=`option-${F}`;re.some(ne=>ne.id===Z)&&(u(F),I(ne=>ne?{...ne,activeId:Z}:null)),Y(S.label)},ce=()=>(0,D.jsx)("div",{className:k?"dsh-app-center-ask-option-grid":"dsh-app-center-ask-option-list",children:P.map((S,F)=>{let Z=oe.includes(S.label),ne=L[F];return(0,D.jsxs)("div",{role:G?"checkbox":"radio","aria-checked":Z,tabIndex:0,className:"dsh-app-center-ask-option-card","data-selected":Z?"true":void 0,onClick:()=>Y(S.label),onKeyDown:Oe=>{(Oe.key==="Enter"||Oe.key===" ")&&(Oe.preventDefault(),Y(S.label))},children:[(0,D.jsxs)("div",{className:"dsh-app-center-ask-option-head",children:[(0,D.jsxs)("div",{children:[(0,D.jsx)("div",{className:"dsh-app-center-ask-option-label",children:S.label}),S.description&&(0,D.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:S.description})]}),(0,D.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":G?"true":void 0,"data-selected":Z?"true":void 0,"aria-hidden":"true",children:Z&&(0,D.jsx)(ii,{size:11})})]}),ne&&(0,D.jsx)(Au,{t:a,title:S.label,state:ne,onZoom:()=>be(`option-${F}`,"single")})]},S.label)})}),J=k?"tabs":q.visualLayout==="split"||H!==void 0?"split":"grid",Ze=()=>{let S=Math.min(c,Math.max(0,P.length-1)),F=P[S],Z=L[S];return F?(0,D.jsxs)("div",{className:"dsh-app-center-ask-option-list",children:[(0,D.jsx)("div",{className:"dsh-app-center-tabstrip",role:"tablist",children:P.map((ne,Oe)=>{let oa=oe.includes(ne.label);return(0,D.jsxs)("button",{type:"button",role:"tab","aria-selected":Oe===S,className:"dsh-app-center-tab","data-selected":oa?"true":void 0,onClick:()=>{u(Oe),G||Y(ne.label)},children:[G&&(0,D.jsx)("span",{role:"checkbox","aria-checked":oa,className:"dsh-app-center-ask-check","data-multi":"true","data-selected":oa?"true":void 0,onClick:Pe=>{Pe.stopPropagation(),u(Oe),Y(ne.label)},children:oa&&(0,D.jsx)(ii,{size:10})}),(0,D.jsx)("span",{children:ne.label}),!G&&oa&&(0,D.jsx)(ii,{size:11})]},ne.label)})}),F.description&&(0,D.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:F.description}),Z&&(0,D.jsx)(Au,{t:a,title:F.label,state:Z,tall:!0,onZoom:()=>be(`option-${S}`,"single")})]}):null},j=w?re.find(S=>S.id===w.activeId)??re[0]:void 0;return(0,D.jsxs)("section",{className:"dsh-app-center-ask-section","aria-live":"polite",children:[(0,D.jsxs)("div",{className:"dsh-app-center-ask-meta-row",children:[(0,D.jsxs)("div",{className:"dsh-app-center-chip-row",children:[(0,D.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:q.header||a("askNeedConfirm")}),Q&&(0,D.jsx)("span",{className:"dsh-app-center-pill",children:a("askVisualBadge")}),(0,D.jsx)("span",{className:"dsh-app-center-pill",children:a(G?"askMultiSelectHint":"askSingleSelectHint")})]}),(0,D.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[re.length>0&&(0,D.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>be(void 0,"single"),children:[(0,D.jsx)(ml,{size:12}),(0,D.jsx)("span",{children:a("askZoomIn")})]}),O.length>=2&&(0,D.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>be(void 0,"compare"),children:[(0,D.jsx)(ml,{size:12}),(0,D.jsx)("span",{children:a("askCompareAll")})]}),K.length>1&&(0,D.jsx)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:Nt(a,"askStepProgress",{current:l+1,total:K.length})})]})]}),(0,D.jsxs)("div",{className:"dsh-app-center-ask-title-block",children:[(0,D.jsx)("h2",{className:"dsh-app-center-ask-question",children:q.question}),q.detail&&(0,D.jsx)("p",{className:"dsh-app-center-ask-detail",children:q.detail})]}),re.length>0&&(0,D.jsxs)("div",{className:"dsh-app-center-ask-narrow-bar",children:[(0,D.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",style:{flex:"1 1 auto"},onClick:()=>be(void 0,"single"),children:[(0,D.jsx)(ml,{size:12}),(0,D.jsx)("span",{children:a("askOpenFullscreen")})]}),O.length>=2&&(0,D.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",onClick:()=>be(void 0,"compare"),children:(0,D.jsx)("span",{children:a("askCompareAll")})})]}),J==="tabs"?Ze():J==="split"&&H?(0,D.jsxs)("div",{className:"dsh-app-center-ask-split",children:[(0,D.jsx)(Au,{t:a,title:q.header||a("askZoomTitle"),state:H,tall:!0,onZoom:()=>be("question-visual","single")}),ce()]}):(0,D.jsxs)(D.Fragment,{children:[H&&(0,D.jsx)(Au,{t:a,title:q.header||a("askZoomTitle"),state:H,tall:!0,onZoom:()=>be("question-visual","single")}),P.length>0&&ce()]}),(0,D.jsxs)("div",{className:"dsh-app-center-ask-custom-row",children:[(0,D.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:N,placeholder:a("askCustomPlaceholder"),onChange:S=>le(S.target.value)}),(e||n)&&(0,D.jsx)(gl,{speechBridge:e,t:a,speechAvailable:i,compact:!0,disabled:h,transcribeAudioOverride:n,onTranscript:$})]}),m&&(0,D.jsx)("p",{className:"dsh-app-center-notice","data-kind":"error",role:"alert",children:m}),(0,D.jsxs)("div",{className:"dsh-app-center-ask-footer",children:[(0,D.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[K.length>1&&l>0&&(0,D.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",disabled:h,onClick:()=>s(S=>Math.max(0,S-1)),children:a("askPrev")}),(0,D.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:h,onClick:X,children:a("askLetAiDecide")})]}),(0,D.jsx)("div",{className:"dsh-app-center-ask-nav",children:K.length>1&&l<K.length-1?(0,D.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!E,onClick:()=>s(S=>Math.min(K.length-1,S+1)),children:a("askNext")}):(0,D.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:h||!E,onClick:()=>void z(),children:a(h?"askSubmitting":"askSubmit")})})]}),w&&j&&(0,D.jsxs)("dialog",{ref:M,className:"dsh-app-center-fs-overlay","aria-modal":"true","aria-labelledby":A,onCancel:S=>{S.preventDefault(),I(null)},children:[(0,D.jsxs)("div",{className:"dsh-app-center-fs-header",children:[(0,D.jsxs)("div",{className:"dsh-app-center-fs-title-group",children:[(0,D.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:a("askVisualBadge")}),(0,D.jsx)("h3",{id:A,className:"dsh-app-center-fs-title",title:q.question,children:q.question}),K.length>1&&(0,D.jsxs)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:[l+1," / ",K.length]})]}),(0,D.jsxs)("div",{className:"dsh-app-center-dialog-header-actions",children:[w.mode==="compare"&&(0,D.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>I(S=>S?{...S,fitMode:S.fitMode==="fit"?"actual":"fit"}:null),children:w.fitMode==="fit"?a("askCompareActual"):a("askCompareFit")}),re.length>1&&(0,D.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>I(S=>S?{...S,mode:S.mode==="compare"?"single":"compare"}:null),children:w.mode==="compare"?a("askSingleView"):a("askCompareAll")}),(0,D.jsx)("button",{type:"button",className:"dsh-app-center-icon-button","aria-label":a("dialogClose"),title:a("dialogClose"),onClick:()=>I(null),children:(0,D.jsx)(Iu,{size:16})})]})]}),w.mode==="compare"?(0,D.jsx)("div",{className:O.length<=3?"dsh-app-center-compare-body dsh-app-center-compare-body-fill":"dsh-app-center-compare-body",children:(0,D.jsx)("div",{className:O.length<=3?"dsh-app-center-compare-grid dsh-app-center-compare-grid-fill":"dsh-app-center-compare-grid",style:{"--compare-cols":String(Math.max(1,Math.min(O.length,3)))},children:O.map(({opt:S,state:F})=>{let Z=oe.includes(S.label);return(0,D.jsxs)("div",{className:"dsh-app-center-compare-pane","data-selected":Z?"true":void 0,children:[(0,D.jsxs)("div",{className:"dsh-app-center-compare-head",children:[(0,D.jsx)("span",{className:"dsh-app-center-compare-title",title:S.label,children:S.label}),(0,D.jsxs)("button",{type:"button",className:Z?"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm":"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>Y(S.label),children:[Z&&(0,D.jsx)(ii,{size:11}),(0,D.jsx)("span",{children:a(Z?"askSelectedOption":"askSelectThisOption")})]})]}),!F||F.status==="loading"?(0,D.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:a("askLoadingVisual")}):F.status==="error"||!F.html?(0,D.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:Nt(a,"askVisualLoadError",{error:F.error??"empty"})}):(0,D.jsx)(C0,{html:F.html,title:S.label,variant:"compare",fitMode:w.fitMode})]},S.label)})})}):(0,D.jsxs)("div",{className:"dsh-app-center-fs-single",children:[P.length>0&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("div",{className:"dsh-app-center-fs-top-strip",role:G?"group":"radiogroup",children:P.map((S,F)=>{let Z=oe.includes(S.label),ne=j.id===`option-${F}`;return(0,D.jsxs)("button",{type:"button",role:G?"checkbox":"radio","aria-checked":Z,className:"dsh-app-center-fs-top-btn","data-viewing":ne?"true":void 0,"data-selected":Z?"true":void 0,onClick:()=>W(S,F),children:[(0,D.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":G?"true":void 0,"data-selected":Z?"true":void 0,"aria-hidden":"true",children:Z&&(0,D.jsx)(ii,{size:10})}),(0,D.jsx)("span",{className:"dsh-app-center-fs-top-label",children:S.label}),Z&&(0,D.jsx)("span",{className:"dsh-app-center-fs-chip",children:a("askSelectedOption")})]},`fs-top-${S.label}`)})}),(0,D.jsxs)("aside",{className:"dsh-app-center-fs-sidebar","aria-label":a("askOptionsHeading"),children:[(0,D.jsxs)("div",{className:"dsh-app-center-fs-sidebar-head",children:[(0,D.jsx)("span",{children:a("askOptionsHeading")}),(0,D.jsx)("span",{className:"dsh-app-center-num",children:P.length})]}),q.detail&&(0,D.jsx)("p",{className:"dsh-app-center-fs-sidebar-detail",children:q.detail}),(0,D.jsx)("div",{className:"dsh-app-center-fs-option-list",role:G?"group":"radiogroup",children:P.map((S,F)=>{let Z=oe.includes(S.label),ne=j.id===`option-${F}`;return(0,D.jsxs)("button",{type:"button",role:G?"checkbox":"radio","aria-checked":Z,className:"dsh-app-center-fs-option-card","data-viewing":ne?"true":void 0,"data-selected":Z?"true":void 0,onClick:()=>W(S,F),children:[(0,D.jsxs)("div",{className:"dsh-app-center-fs-option-top",children:[(0,D.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":G?"true":void 0,"data-selected":Z?"true":void 0,"aria-hidden":"true",children:Z&&(0,D.jsx)(ii,{size:10})}),(0,D.jsx)("span",{className:"dsh-app-center-fs-option-title",children:S.label}),Z&&(0,D.jsx)("span",{className:"dsh-app-center-fs-chip",children:a("askSelectedOption")})]}),S.description&&(0,D.jsx)("p",{className:"dsh-app-center-fs-option-desc",children:S.description})]},`fs-side-${S.label}`)})})]})]}),(0,D.jsx)("div",{className:"dsh-app-center-fs-stage",children:j.state.status==="ready"&&j.state.html?(0,D.jsx)("iframe",{className:"dsh-app-center-lightbox-iframe",sandbox:"allow-scripts",srcDoc:j.state.html,title:j.title}):(0,D.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:j.state.status==="error"?Nt(a,"askVisualLoadError",{error:j.state.error??"empty"}):a("askLoadingVisual")})})]}),(0,D.jsxs)("div",{className:"dsh-app-center-fs-footer",children:[(0,D.jsxs)("div",{className:"dsh-app-center-ask-custom-row",style:{flex:"1 1 220px"},children:[(0,D.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:N,placeholder:a("askCustomPlaceholder"),onChange:S=>le(S.target.value)}),(e||n)&&(0,D.jsx)(gl,{speechBridge:e,t:a,speechAvailable:i,compact:!0,disabled:h,transcribeAudioOverride:n,onTranscript:$})]}),(0,D.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[(0,D.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:h,onClick:X,children:a("askLetAiDecide")}),K.length>1&&l<K.length-1?(0,D.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!E,onClick:()=>s(S=>Math.min(K.length-1,S+1)),children:a("askNext")}):(0,D.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:h||!E,onClick:()=>void z(),children:a(h?"askSubmitting":"askSubmit")})]})]})]})]})}var De=ue(Ve(),1);function IC(e){return e.some(a=>typeof a.visualPath=="string"&&a.visualPath.trim()!==""||a.visual!==void 0?!0:(a.options??[]).some(t=>typeof t.visualPath=="string"&&t.visualPath.trim()!==""||t.visual!==void 0))}var AC=`
:root {
  color-scheme: light dark;
  --dsw-alias-bg-base: #FFFFFF;
  --dsw-alias-bg-layer-0: #F4F5F7;
  --dsw-alias-bg-layer-1: #FFFFFF;
  --dsw-alias-bg-layer-2: #F0F2F5;
  --dsw-alias-bg-layer-3: #E6E9EE;
  --dsw-alias-bg-module-platform: #F5F6F8;
  --dsw-specific-input-major: #FFFFFF;
  --dsw-specific-bubble: #F2F4F8;
  --dsw-alias-label-primary: #111214;
  --dsw-alias-label-secondary: #525866;
  --dsw-alias-label-tertiary: #8A909E;
  --dsw-alias-label-caption: #9BA1AE;
  --dsw-alias-label-primary-foreground: #FFFFFF;
  --dsw-alias-switch-thumb: #FFFFFF;
  --dsw-alias-border-l1: rgba(17, 18, 20, 0.08);
  --dsw-alias-border-l2: rgba(17, 18, 20, 0.13);
  --dsw-alias-border-l3: rgba(17, 18, 20, 0.22);
  --dsw-alias-interactive-bg-hover: rgba(17, 18, 20, 0.05);
  --dsw-alias-interactive-bg-active: rgba(17, 18, 20, 0.09);
  --dsw-alias-state-business-primary: #3964FE;
  --dsw-alias-state-success-primary: #16A34A;
  --dsw-alias-state-warn-primary: #D97706;
  --dsw-alias-state-error-primary: #DC2626;
  --dsw-alias-button-info-fill: #3964FE;
  --dsw-alias-button-info-hover: #2E56E8;
  --dsw-alias-button-primary-fill: #111214;
  --dsw-radius-sm: 8px;
  --dsw-radius-md: 10px;
  --dsw-radius-lg: 12px;
  --dsw-radius-xl: 16px;
  --dsw-radius-panel: 16px;
  --dsw-elevation-soft: 0 0 0 1px var(--dsw-elevation-stroke-color, var(--dsw-alias-border-l2)), 0 4px 16px -4px rgba(17, 18, 20, 0.08);
  --dsw-elevation-prominent: 0 0 0 1px var(--dsw-elevation-stroke-color, var(--dsw-alias-border-l1)), 0 12px 32px rgba(17, 18, 20, 0.14);
}
@media (prefers-color-scheme: dark) {
  :root {
    --dsw-alias-bg-base: #181A1F;
    --dsw-alias-bg-layer-0: #16181D;
    --dsw-alias-bg-layer-1: #1E2026;
    --dsw-alias-bg-layer-2: #252830;
    --dsw-alias-bg-layer-3: #2E323C;
    --dsw-alias-bg-module-platform: #23262E;
    --dsw-specific-input-major: #252830;
    --dsw-specific-bubble: #2A2E38;
    --dsw-alias-label-primary: #EBEDF0;
    --dsw-alias-label-secondary: #A0A6B2;
    --dsw-alias-label-tertiary: #6C7280;
    --dsw-alias-label-caption: #81858C;
    --dsw-alias-label-primary-foreground: #FFFFFF;
    --dsw-alias-switch-thumb: #EBEDF0;
    --dsw-alias-border-l1: rgba(255, 255, 255, 0.09);
    --dsw-alias-border-l2: rgba(255, 255, 255, 0.14);
    --dsw-alias-border-l3: rgba(255, 255, 255, 0.24);
    --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.06);
    --dsw-alias-interactive-bg-active: rgba(255, 255, 255, 0.10);
    --dsw-alias-state-business-primary: #679EFE;
    --dsw-alias-state-success-primary: #4ADE80;
    --dsw-alias-state-warn-primary: #FBBF24;
    --dsw-alias-state-error-primary: #F87171;
    --dsw-alias-button-info-fill: #679EFE;
    --dsw-alias-button-info-hover: #7AAAFF;
    --dsw-alias-button-primary-fill: #EBEDF0;
    --dsw-elevation-soft: 0 0 0 1px var(--dsw-elevation-stroke-color, var(--dsw-alias-border-l2)), 0 4px 18px -4px rgba(0, 0, 0, 0.36);
    --dsw-elevation-prominent: 0 0 0 1px var(--dsw-elevation-stroke-color, var(--dsw-alias-border-l1)), 0 12px 34px rgba(0, 0, 0, 0.48);
  }
}
.dsh-bp-root {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100vh;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-0) 86%, transparent);
  color: var(--dsw-alias-label-primary);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif;
}
.dsh-bp-header {
  flex: none;
  height: 38px;
  padding: 0 10px 0 82px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  user-select: none;
  -webkit-user-select: none;
}
.dsh-bp-title-group {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}
.dsh-bp-title {
  font-size: 12.5px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-bp-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: none;
}
.dsh-bp-icon-btn {
  appearance: none;
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.dsh-bp-icon-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.dsh-bp-icon-btn[data-active="true"] {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent);
  color: var(--dsw-alias-state-business-primary);
}
.dsh-bp-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.dsh-bp-mini {
  padding: 10px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.dsh-bp-mini-text {
  font-size: 12.5px;
  color: var(--dsw-alias-label-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
}
.dsh-bp-attention-card {
  padding: 12px 14px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, var(--dsw-alias-bg-layer-1));
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 30%, transparent);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 12.5px;
}
`,Xn=(e,a)=>{let i=Wb[e]??e;return a?i.replace(/\{(\w+)\}/g,(r,n)=>a[n]!==void 0?String(a[n]):`{${n}}`):i};function MC({cfg:e}){let[a,t]=(0,Se.useState)(e.appName),[i,r]=(0,Se.useState)(void 0),[n,o]=(0,Se.useState)(!0),[l,s]=(0,Se.useState)(!0),[c,u]=(0,Se.useState)(void 0),[d,f]=(0,Se.useState)(null),[p,b]=(0,Se.useState)(void 0),[y,C]=(0,Se.useState)([]),[h,g]=(0,Se.useState)([]),[m,x]=(0,Se.useState)(null),[w,I]=(0,Se.useState)(!1),[A,M]=(0,Se.useState)(null),[_,U]=(0,Se.useState)(0),[K,q]=(0,Se.useState)(""),[oe,N]=(0,Se.useState)(!1),[G,Y]=(0,Se.useState)(!1),[le,$]=(0,Se.useState)(null),[T,H]=(0,Se.useState)(null),[P,L]=(0,Se.useState)(!0),[k,O]=(0,Se.useState)(!1),Q=(0,Se.useRef)(Date.now()),E=(0,Se.useRef)(!1),z=(0,Se.useRef)(null),X=(0,Se.useCallback)(async(Te,He)=>{let ka=new Headers(He?.headers||{});ka.set("Authorization",`Bearer ${e.token}`),ka.set("X-DSH-App-Id",e.appId),He?.body&&!ka.has("Content-Type")&&ka.set("Content-Type","application/json");let Ja=await fetch(`${e.httpUrl}${Te}`,{...He,headers:ka}),Le=await Ja.json().catch(()=>({}));if(!Ja.ok)throw new Error(Le.error||`HTTP ${Ja.status}`);return Le},[e]);(0,Se.useEffect)(()=>{if(!n)return;let Te=window.setInterval(()=>{U(Math.max(0,Math.floor((Date.now()-Q.current)/1e3)))},1e3);return()=>window.clearInterval(Te)},[n]),(0,Se.useEffect)(()=>{let Te=!1,He,ka=async()=>{if(Te)return;let Ja=n;try{let Le=await X(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/status`);if(Te)return;let ht=!!Le.running;if(Ja=ht,o(ht),ht&&s(!0),typeof Le.appName=="string"&&Le.appName&&t(Le.appName),typeof Le.initialPrompt=="string"&&Le.initialPrompt&&r(Le.initialPrompt),Le.timeline!==void 0&&Le.timeline!==null&&u(Le.timeline),f(Le.liveActivity??null),typeof Le.lastAssistantText=="string"&&Le.lastAssistantText.trim()&&b(Le.lastAssistantText),Array.isArray(Le.messages)){let ri=Fb(Le.messages),Or=w0(ri,ht,z.current);z.current=Or.nextOptimistic,C(Or.messages)}g(Array.isArray(Le.pendingInput)?Le.pendingInput:[]);let et=Le.pendingQuestion;et&&typeof et.key=="string"&&Array.isArray(et.questions)&&et.questions.length>0?x(ri=>ri?.key===et.key?ri:et):x(null),typeof Le.speechAvailable=="boolean"&&I(Le.speechAvailable),M(typeof Le.lastError=="string"?Le.lastError:null)}catch{}Te||(He=window.setTimeout(()=>{ka()},Ja?1200:3e3))};return ka(),()=>{Te=!0,He!==void 0&&window.clearTimeout(He)}},[X,e.sessionId]);let re=(0,Se.useMemo)(()=>!!(m&&IC(m.questions)),[m]);(0,Se.useEffect)(()=>{re?(k&&O(!1),E.current||(E.current=!0,window.dshBuildPanel?.expandForVisual({minWidth:860,minHeight:660}).catch(()=>{}))):E.current&&(E.current=!1,window.dshBuildPanel?.restoreFromVisual().catch(()=>{}))},[re,k]);let be=(0,Se.useCallback)(async Te=>{let He=await X(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/visual?path=${encodeURIComponent(Te)}`);if(typeof He.html!="string")throw new Error("Empty HTML visual response");return He.html},[X,e.sessionId]),W=(0,Se.useCallback)(async Te=>{let He=await X("/v1/app/iterate/stt",{method:"POST",body:JSON.stringify({audioBase64:Te})});return String(He.text??He.transcript??He.value?.text??"").trim()},[X]),ce=(0,Se.useMemo)(()=>m?{key:m.key,sessionId:e.sessionId,questions:m.questions,resolve:Te=>{X(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({answers:Te.answers,callId:m.callId})}).then(()=>{x(null),o(!0),s(!0)}).catch(He=>{$({kind:"error",text:He instanceof Error?He.message:String(He)})})},reject:()=>{X(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({cancel:!0,callId:m.callId})}).catch(()=>{}),x(null)}}:null,[m,X,e.sessionId]),J=(0,Se.useCallback)(async()=>(await X("/v1/agent/model-catalog")).catalog??{default:null,routableProviders:[],groups:[],failures:[]},[X]),Ze=(0,Se.useCallback)(async Te=>{await X(`/v1/agent/sessions/${encodeURIComponent(e.sessionId)}/select-model`,{method:"POST",body:JSON.stringify(Te)})},[X,e.sessionId]),j=async(Te,He)=>{let ka=(Te??K).trim();if(!ka||oe)return;let Ja=He==="steer"||He==="queue"?He:n?"steer":"queue";N(!0),$(null);try{await X(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/steer`,{method:"POST",body:JSON.stringify({text:ka,mode:Ja})});let Le=`bp-opt-${Date.now()}`;C(ht=>{let et=ht.length+1;return z.current={id:Le,text:ka,minCount:et},[...ht,{id:Le,role:"user",text:ka,createdAt:Date.now()}]}),q(""),n||(Q.current=Date.now(),U(0)),o(!0),s(!0),$({kind:"status",text:Xn("studioSteerSent")})}catch(Le){$({kind:"error",text:Le instanceof Error?Le.message:String(Le)})}finally{N(!1)}},S=async()=>{if(!G){Y(!0);try{await X(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/cancel`,{method:"POST",body:"{}"}),o(!1)}catch{}finally{Y(!1)}}},F=()=>{let Te=!P;L(Te),window.dshBuildPanel?.setAlwaysOnTop(Te).catch(()=>{})},Z=()=>{let Te=!k;O(Te),window.dshBuildPanel?.setCollapsed(Te).catch(()=>{})},ne=()=>{window.dshBuildPanel?.openAppCenter({view:"create",sessionId:e.sessionId}).catch(()=>{})},Oe=!!ce||h.includes("question"),oa=h.includes("approval")||h.includes("other"),Pe=!n&&!Oe&&!oa&&l&&!A,Ft=oa?(0,De.jsxs)("div",{className:"dsh-bp-attention-card",role:"alert",children:[(0,De.jsx)("span",{children:"\u6784\u5EFA\u52A9\u624B\u9700\u8981\u64CD\u4F5C\u6743\u9650\u786E\u8BA4"}),(0,De.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",onClick:ne,children:(0,De.jsx)("span",{children:"\u524D\u5F80 APP \u4E2D\u5FC3\u5904\u7406"})})]}):void 0,Li=ce?(0,De.jsx)(k0,{t:Xn,ask:ce,appId:e.appId,speechAvailable:w,loadVisualOverride:be,transcribeAudioOverride:W,onSubmitted:()=>{o(!0),s(!0)}}):void 0,Fr=oa?"\u5F85\u5BA1\u6279":Oe?"\u5F85\u786E\u8BA4":A?"\u5931\u8D25":n?"\u6784\u5EFA\u4E2D":Pe?"\u5DF2\u5B8C\u6210":"\u5C31\u7EEA";return(0,De.jsxs)("div",{className:"dsh-app-center-page dsh-bp-root",children:[(0,De.jsx)("style",{children:AC+`
`+S0}),(0,De.jsxs)("header",{className:"dsh-bp-header","data-dsh-drag":"",children:[(0,De.jsxs)("div",{className:"dsh-bp-title-group",children:[n&&!Oe&&!oa?(0,De.jsx)(Wn,{size:12}):(0,De.jsx)("span",{className:"dsh-app-center-dot","data-state":Oe||oa?"warn":A?"error":Pe?"done":"idle"}),(0,De.jsx)("span",{className:"dsh-bp-title",title:a,children:a}),(0,De.jsx)("span",{className:"dsh-app-center-pill",children:Fr})]}),(0,De.jsxs)("div",{className:"dsh-bp-actions","data-dsh-no-drag":"",children:[(0,De.jsx)("button",{type:"button",className:"dsh-bp-icon-btn","data-active":P?"true":void 0,title:P?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876","aria-label":P?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876",onClick:F,children:(0,De.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:P?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,De.jsx)("path",{d:"M5.5 2.25h5l-.65 3.6 1.9 1.9v1.25h-7.5V7.75l1.9-1.9-.65-3.6z"}),(0,De.jsx)("path",{d:"M8 9v4.75",fill:"none"})]})}),(0,De.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:k?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761","aria-label":k?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761",onClick:Z,children:(0,De.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:k?(0,De.jsx)("path",{d:"M4 6l4 4 4-4"}):(0,De.jsx)("path",{d:"M4 10l4-4 4 4"})})}),(0,De.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00","aria-label":"\u5728 APP \u4E2D\u5FC3\u6253\u5F00",onClick:ne,children:(0,De.jsx)(c0,{size:13})})]})]}),k?(0,De.jsxs)("div",{className:"dsh-bp-mini",children:[(0,De.jsx)("span",{className:"dsh-bp-mini-text",children:p?.split(`
`)[0]||d?.detail||"\u6B63\u5728\u4FEE\u6539\u5E94\u7528\u2026"}),(0,De.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:Z,children:"\u5C55\u5F00"})]}):(0,De.jsx)("div",{className:"dsh-bp-body",children:(0,De.jsx)(L0,{t:Xn,sessionId:e.sessionId,appId:e.appId,appName:a,initialPrompt:i,isRunning:n,isCompleted:Pe,elapsedSec:_,lastError:A,notice:le,messages:y,lastAssistantText:p,fallbackNarrative:Xn(Pe?"studioNarrativeDone":n?"studioNarrativeWorking":"studioNarrativeIdle"),liveActivity:d,fallbackTimeline:c,approvalNode:Ft,askNode:Li,compactMode:!0,steerText:K,sendingSteer:oe,stopping:G,speechAvailable:w,transcribeAudioOverride:W,onSteerChange:q,onSendSteer:(Te,He)=>void j(Te,He),onStop:()=>void S(),selectedModel:T,onModelChange:H,loadCatalogOverride:J,selectModelOverride:Ze})})]})}var I0=document.getElementById("root"),A0=window.__DSH_BUILD_PANEL_CONFIG__;I0&&A0&&(0,M0.createRoot)(I0).render((0,De.jsx)(MC,{cfg:A0}));})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/Icon.mjs:
  (**
   * @license lucide-react v1.96.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

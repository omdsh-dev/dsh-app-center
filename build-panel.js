(()=>{var z0=Object.create;var Ap=Object.defineProperty;var F0=Object.getOwnPropertyDescriptor;var O0=Object.getOwnPropertyNames;var H0=Object.getPrototypeOf,U0=Object.prototype.hasOwnProperty;var Ot=(e,a)=>()=>(a||e((a={exports:{}}).exports,a),a.exports);var q0=(e,a,t,i)=>{if(a&&typeof a=="object"||typeof a=="function")for(let r of O0(a))!U0.call(e,r)&&r!==t&&Ap(e,r,{get:()=>a[r],enumerable:!(i=F0(a,r))||i.enumerable});return e};var fe=(e,a,t)=>(t=e!=null?z0(H0(e)):{},q0(a||!e||!e.__esModule?Ap(t,"default",{value:e,enumerable:!0}):t,e));var Up=Ot(he=>{"use strict";var Ou=Symbol.for("react.transitional.element"),_0=Symbol.for("react.portal"),G0=Symbol.for("react.fragment"),V0=Symbol.for("react.strict_mode"),j0=Symbol.for("react.profiler"),X0=Symbol.for("react.consumer"),W0=Symbol.for("react.context"),Q0=Symbol.for("react.forward_ref"),Z0=Symbol.for("react.suspense"),K0=Symbol.for("react.memo"),Bp=Symbol.for("react.lazy"),Y0=Symbol.for("react.activity"),J0=Symbol.for("react.view_transition"),Dp=Symbol.iterator;function $0(e){return e===null||typeof e!="object"?null:(e=Dp&&e[Dp]||e["@@iterator"],typeof e=="function"?e:null)}var Rp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Pp=Object.assign,Np={};function qr(e,a,t){this.props=e,this.context=a,this.refs=Np,this.updater=t||Rp}qr.prototype.isReactComponent={};qr.prototype.setState=function(e,a){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,a,"setState")};qr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function zp(){}zp.prototype=qr.prototype;function Hu(e,a,t){this.props=e,this.context=a,this.refs=Np,this.updater=t||Rp}var Uu=Hu.prototype=new zp;Uu.constructor=Hu;Pp(Uu,qr.prototype);Uu.isPureReactComponent=!0;var Tp=Array.isArray;function Fu(){}var Ye={H:null,A:null,T:null,S:null},Fp=Object.prototype.hasOwnProperty;function qu(e,a,t){var i=t.ref;return{$$typeof:Ou,type:e,key:a,ref:i!==void 0?i:null,props:t}}function e1(e,a){return qu(e.type,a,e.props)}function _u(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ou}function a1(e){var a={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return a[t]})}var Mp=/\/+/g;function zu(e,a){return typeof e=="object"&&e!==null&&e.key!=null?a1(""+e.key):a.toString(36)}function t1(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Fu,Fu):(e.status="pending",e.then(function(a){e.status==="pending"&&(e.status="fulfilled",e.value=a)},function(a){e.status==="pending"&&(e.status="rejected",e.reason=a)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Ur(e,a,t,i,r){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var n=!1;if(e===null)n=!0;else switch(o){case"bigint":case"string":case"number":n=!0;break;case"object":switch(e.$$typeof){case Ou:case _0:n=!0;break;case Bp:return n=e._init,Ur(n(e._payload),a,t,i,r)}}if(n)return r=r(e),n=i===""?"."+zu(e,0):i,Tp(r)?(t="",n!=null&&(t=n.replace(Mp,"$&/")+"/"),Ur(r,a,t,"",function(c){return c})):r!=null&&(_u(r)&&(r=e1(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(Mp,"$&/")+"/")+n)),a.push(r)),1;n=0;var l=i===""?".":i+":";if(Tp(e))for(var s=0;s<e.length;s++)i=e[s],o=l+zu(i,s),n+=Ur(i,a,t,o,r);else if(s=$0(e),typeof s=="function")for(e=s.call(e),s=0;!(i=e.next()).done;)i=i.value,o=l+zu(i,s++),n+=Ur(i,a,t,o,r);else if(o==="object"){if(typeof e.then=="function")return Ur(t1(e),a,t,i,r);throw a=String(e),Error("Objects are not valid as a React child (found: "+(a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)+"). If you meant to render a collection of children, use an array instead.")}return n}function vl(e,a,t){if(e==null)return e;var i=[],r=0;return Ur(e,i,"","",function(o){return a.call(t,o,r++)}),i}function i1(e){if(e._status===-1){var a=e._result,t=a();t.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,t.status===void 0&&(t.status="fulfilled",t.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,t.status===void 0&&(t.status="rejected",t.reason=i))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ep=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Op(e){var a=Ye.T,t={};t.types=a!==null?a.types:null,Ye.T=t;try{var i=e(),r=Ye.S;r!==null&&r(t,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Fu,Ep)}catch(o){Ep(o)}finally{a!==null&&t.types!==null&&(a.types=t.types),Ye.T=a}}function Hp(e){var a=Ye.T;if(a!==null){var t=a.types;t===null?a.types=[e]:t.indexOf(e)===-1&&t.push(e)}else Op(Hp.bind(null,e))}var r1={map:vl,forEach:function(e,a,t){vl(e,function(){a.apply(this,arguments)},t)},count:function(e){var a=0;return vl(e,function(){a++}),a},toArray:function(e){return vl(e,function(a){return a})||[]},only:function(e){if(!_u(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};he.Activity=Y0;he.Children=r1;he.Component=qr;he.Fragment=G0;he.Profiler=j0;he.PureComponent=Hu;he.StrictMode=V0;he.Suspense=Z0;he.ViewTransition=J0;he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ye;he.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ye.H.useMemoCache(e)}};he.addTransitionType=Hp;he.cache=function(e){return function(){return e.apply(null,arguments)}};he.cacheSignal=function(){return null};he.cloneElement=function(e,a,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=Pp({},e.props),r=e.key;if(a!=null)for(o in a.key!==void 0&&(r=""+a.key),a)!Fp.call(a,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&a.ref===void 0||(i[o]=a[o]);var o=arguments.length-2;if(o===1)i.children=t;else if(1<o){for(var n=Array(o),l=0;l<o;l++)n[l]=arguments[l+2];i.children=n}return qu(e.type,r,i)};he.createContext=function(e){return e={$$typeof:W0,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:X0,_context:e},e};he.createElement=function(e,a,t){var i,r={},o=null;if(a!=null)for(i in a.key!==void 0&&(o=""+a.key),a)Fp.call(a,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(r[i]=a[i]);var n=arguments.length-2;if(n===1)r.children=t;else if(1<n){for(var l=Array(n),s=0;s<n;s++)l[s]=arguments[s+2];r.children=l}if(e&&e.defaultProps)for(i in n=e.defaultProps,n)r[i]===void 0&&(r[i]=n[i]);return qu(e,o,r)};he.createRef=function(){return{current:null}};he.forwardRef=function(e){return{$$typeof:Q0,render:e}};he.isValidElement=_u;he.lazy=function(e){return{$$typeof:Bp,_payload:{_status:-1,_result:e},_init:i1}};he.memo=function(e,a){return{$$typeof:K0,type:e,compare:a===void 0?null:a}};he.startTransition=Op;he.unstable_useCacheRefresh=function(){return Ye.H.useCacheRefresh()};he.use=function(e){return Ye.H.use(e)};he.useActionState=function(e,a,t){return Ye.H.useActionState(e,a,t)};he.useCallback=function(e,a){return Ye.H.useCallback(e,a)};he.useContext=function(e){return Ye.H.useContext(e)};he.useDebugValue=function(){};he.useDeferredValue=function(e,a){return Ye.H.useDeferredValue(e,a)};he.useEffect=function(e,a){return Ye.H.useEffect(e,a)};he.useEffectEvent=function(e){return Ye.H.useEffectEvent(e)};he.useId=function(){return Ye.H.useId()};he.useImperativeHandle=function(e,a,t){return Ye.H.useImperativeHandle(e,a,t)};he.useInsertionEffect=function(e,a){return Ye.H.useInsertionEffect(e,a)};he.useLayoutEffect=function(e,a){return Ye.H.useLayoutEffect(e,a)};he.useMemo=function(e,a){return Ye.H.useMemo(e,a)};he.useOptimistic=function(e,a){return Ye.H.useOptimistic(e,a)};he.useReducer=function(e,a,t){return Ye.H.useReducer(e,a,t)};he.useRef=function(e){return Ye.H.useRef(e)};he.useState=function(e){return Ye.H.useState(e)};he.useSyncExternalStore=function(e,a,t){return Ye.H.useSyncExternalStore(e,a,t)};he.useTransition=function(){return Ye.H.useTransition()};he.version="19.3.1"});var ta=Ot((gC,qp)=>{"use strict";qp.exports=Up()});var Yp=Ot(ia=>{"use strict";function Xu(e,a){var t=e.length;e.push(a);e:for(;0<t;){var i=t-1>>>1,r=e[i];if(0<bl(r,a))e[i]=a,e[t]=r,t=i;else break e}}function Ht(e){return e.length===0?null:e[0]}function wl(e){if(e.length===0)return null;var a=e[0],t=e.pop();if(t!==a){e[0]=t;e:for(var i=0,r=e.length,o=r>>>1;i<o;){var n=2*(i+1)-1,l=e[n],s=n+1,c=e[s];if(0>bl(l,t))s<r&&0>bl(c,l)?(e[i]=c,e[s]=t,i=s):(e[i]=l,e[n]=t,i=n);else if(s<r&&0>bl(c,t))e[i]=c,e[s]=t,i=s;else break e}}return a}function bl(e,a){var t=e.sortIndex-a.sortIndex;return t!==0?t:e.id-a.id}ia.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(_p=performance,ia.unstable_now=function(){return _p.now()}):(Gu=Date,Gp=Gu.now(),ia.unstable_now=function(){return Gu.now()-Gp});var _p,Gu,Gp,oi=[],Si=[],o1=1,gt=null,Ra=3,Wu=!1,Qo=!1,Zo=!1,Qu=!1,Xp=typeof setTimeout=="function"?setTimeout:null,Wp=typeof clearTimeout=="function"?clearTimeout:null,Vp=typeof setImmediate<"u"?setImmediate:null;function yl(e){for(var a=Ht(Si);a!==null;){if(a.callback===null)wl(Si);else if(a.startTime<=e)wl(Si),a.sortIndex=a.expirationTime,Xu(oi,a);else break;a=Ht(Si)}}function Zu(e){if(Zo=!1,yl(e),!Qo)if(Ht(oi)!==null)Qo=!0,Gr||(Gr=!0,_r());else{var a=Ht(Si);a!==null&&Ku(Zu,a.startTime-e)}}var Gr=!1,Ko=-1,Qp=5,Zp=-1;function Kp(){return Qu?!0:!(ia.unstable_now()-Zp<Qp)}function Vu(){if(Qu=!1,Gr){var e=ia.unstable_now();Zp=e;var a=!0;try{e:{Qo=!1,Zo&&(Zo=!1,Wp(Ko),Ko=-1),Wu=!0;var t=Ra;try{a:{for(yl(e),gt=Ht(oi);gt!==null&&!(gt.expirationTime>e&&Kp());){var i=gt.callback;if(typeof i=="function"){gt.callback=null,Ra=gt.priorityLevel;var r=i(gt.expirationTime<=e);if(e=ia.unstable_now(),typeof r=="function"){gt.callback=r,yl(e),a=!0;break a}gt===Ht(oi)&&wl(oi),yl(e)}else wl(oi);gt=Ht(oi)}if(gt!==null)a=!0;else{var o=Ht(Si);o!==null&&Ku(Zu,o.startTime-e),a=!1}}break e}finally{gt=null,Ra=t,Wu=!1}a=void 0}}finally{a?_r():Gr=!1}}}var _r;typeof Vp=="function"?_r=function(){Vp(Vu)}:typeof MessageChannel<"u"?(ju=new MessageChannel,jp=ju.port2,ju.port1.onmessage=Vu,_r=function(){jp.postMessage(null)}):_r=function(){Xp(Vu,0)};var ju,jp;function Ku(e,a){Ko=Xp(function(){e(ia.unstable_now())},a)}ia.unstable_IdlePriority=5;ia.unstable_ImmediatePriority=1;ia.unstable_LowPriority=4;ia.unstable_NormalPriority=3;ia.unstable_Profiling=null;ia.unstable_UserBlockingPriority=2;ia.unstable_cancelCallback=function(e){e.callback=null};ia.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Qp=0<e?Math.floor(1e3/e):5};ia.unstable_getCurrentPriorityLevel=function(){return Ra};ia.unstable_next=function(e){switch(Ra){case 1:case 2:case 3:var a=3;break;default:a=Ra}var t=Ra;Ra=a;try{return e()}finally{Ra=t}};ia.unstable_requestPaint=function(){Qu=!0};ia.unstable_runWithPriority=function(e,a){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var t=Ra;Ra=e;try{return a()}finally{Ra=t}};ia.unstable_scheduleCallback=function(e,a,t){var i=ia.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?i+t:i):t=i,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=t+r,e={id:o1++,callback:a,priorityLevel:e,startTime:t,expirationTime:r,sortIndex:-1},t>i?(e.sortIndex=t,Xu(Si,e),Ht(oi)===null&&e===Ht(Si)&&(Zo?(Wp(Ko),Ko=-1):Zo=!0,Ku(Zu,t-i))):(e.sortIndex=r,Xu(oi,e),Qo||Wu||(Qo=!0,Gr||(Gr=!0,_r()))),e};ia.unstable_shouldYield=Kp;ia.unstable_wrapCallback=function(e){var a=Ra;return function(){var t=Ra;Ra=a;try{return e.apply(this,arguments)}finally{Ra=t}}}});var $p=Ot((vC,Jp)=>{"use strict";Jp.exports=Yp()});var th=Ot(Pa=>{"use strict";var n1=ta();function ah(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ci(){}var Oa={d:{f:Ci,r:function(){throw Error(ah(522))},D:Ci,C:Ci,L:Ci,m:Ci,X:Ci,S:Ci,M:Ci},p:0,findDOMNode:null},l1=Symbol.for("react.portal"),s1=Symbol.for("react.recoverable"),eh=Symbol.for("react.optimistic_key");function u1(e,a,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l1,key:i==null?null:i===eh?eh:""+i,children:e,containerInfo:a,implementation:t}}var Yo=n1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Ll(e,a){if(e==="font")return"";if(typeof a=="string")return a==="use-credentials"?a:""}Pa.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Oa;Pa.browser=function(e){return{$$typeof:s1,_reason:e}};Pa.createPortal=function(e,a){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)throw Error(ah(299));return u1(e,a,null,t)};Pa.flushSync=function(e){var a=Yo.T,t=Oa.p;try{if(Yo.T=null,Oa.p=2,e)return e()}finally{Yo.T=a,Oa.p=t,Oa.d.f()}};Pa.preconnect=function(e,a){typeof e=="string"&&(a?(a=a.crossOrigin,a=typeof a=="string"?a==="use-credentials"?a:"":void 0):a=null,Oa.d.C(e,a))};Pa.prefetchDNS=function(e){typeof e=="string"&&Oa.d.D(e)};Pa.preinit=function(e,a){if(typeof e=="string"&&a&&typeof a.as=="string"){var t=a.as,i=Ll(t,a.crossOrigin),r=typeof a.integrity=="string"?a.integrity:void 0,o=typeof a.fetchPriority=="string"?a.fetchPriority:void 0;t==="style"?Oa.d.S(e,typeof a.precedence=="string"?a.precedence:void 0,{crossOrigin:i,integrity:r,fetchPriority:o}):t==="script"&&Oa.d.X(e,{crossOrigin:i,integrity:r,fetchPriority:o,nonce:typeof a.nonce=="string"?a.nonce:void 0})}};Pa.preinitModule=function(e,a){if(typeof e=="string")if(typeof a=="object"&&a!==null){if(a.as==null||a.as==="script"){var t=Ll(a.as,a.crossOrigin);Oa.d.M(e,{crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}}else a==null&&Oa.d.M(e)};Pa.preload=function(e,a){if(typeof e=="string"&&typeof a=="object"&&a!==null&&typeof a.as=="string"){var t=a.as,i=Ll(t,a.crossOrigin);Oa.d.L(e,t,{crossOrigin:i,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,type:typeof a.type=="string"?a.type:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0,referrerPolicy:typeof a.referrerPolicy=="string"?a.referrerPolicy:void 0,imageSrcSet:typeof a.imageSrcSet=="string"?a.imageSrcSet:void 0,imageSizes:typeof a.imageSizes=="string"?a.imageSizes:void 0,media:typeof a.media=="string"?a.media:void 0})}};Pa.preloadModule=function(e,a){if(typeof e=="string")if(a){var t=Ll(a.as,a.crossOrigin);Oa.d.m(e,{as:typeof a.as=="string"&&a.as!=="script"?a.as:void 0,crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}else Oa.d.m(e)};Pa.requestFormReset=function(e){Oa.d.r(e)};Pa.unstable_batchedUpdates=function(e,a){return e(a)};Pa.useFormState=function(e,a,t){return Yo.H.useFormState(e,a,t)};Pa.useFormStatus=function(){return Yo.H.useHostTransitionStatus()};Pa.version="19.3.1"});var oh=Ot((yC,rh)=>{"use strict";function ih(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ih)}catch(e){console.error(e)}}ih(),rh.exports=th()});var jv=Ot(iu=>{"use strict";var ba=$p(),Vm=ta(),d1=oh();function E(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function jm(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Hn(e){for(var a=e,t=a;t&&!t.alternate;)a=t,(a.flags&4098)!==0&&(e=a.return),t=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function Xm(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function Wm(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function nh(e){if(Hn(e)!==e)throw Error(E(188))}function c1(e){var a=e.alternate;if(!a){if(a=Hn(e),a===null)throw Error(E(188));return a!==e?null:e}for(var t=e,i=a;;){var r=t.return;if(r===null)break;var o=r.alternate;if(o===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===o.child){for(o=r.child;o;){if(o===t)return nh(r),e;if(o===i)return nh(r),a;o=o.sibling}throw Error(E(188))}if(t.return!==i.return)t=r,i=o;else{for(var n=!1,l=r.child;l;){if(l===t){n=!0,t=r,i=o;break}if(l===i){n=!0,i=r,t=o;break}l=l.sibling}if(!n){for(l=o.child;l;){if(l===t){n=!0,t=o,i=r;break}if(l===i){n=!0,i=o,t=r;break}l=l.sibling}if(!n)throw Error(E(189))}}if(t.alternate!==i)throw Error(E(190))}if(t.tag!==3)throw Error(E(188));return t.stateNode.current===t?e:a}function Qm(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=Qm(e),a!==null)return a;e=e.sibling}return null}function Qa(e,a,t,i,r,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,i,r,o)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&Qa(e.child,a,t,i,r,o))return!0;e=e.sibling}return!1}function kr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function lh(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function Zm(e){var a=[null,null],t=kr(e);return t===null||Km(a,e,t.child,{foundSelf:!1}),a}function Km(e,a,t,i){for(;t!==null;){if(t===a)i.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(i.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&Km(e,a,t.child,i))return!0;t=t.sibling}return!1}function va(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(E(559))}}var Kr=null,Dd=null;function f1(e,a,t){return e===t?!0:e===a?(Kr=e,!0):!1}function p1(e,a,t){return e===t?(Dd=e,!1):e===a?(Dd!==null&&(Kr=e),!0):!1}function sh(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Td(e,a,t){for(var i=0,r=e;r;r=t(r))i++;r=0;for(var o=a;o;o=t(o))r++;for(;0<i-r;)e=t(e),i--;for(;0<r-i;)a=t(a),r--;for(;i--;){if(e===a||a!==null&&e===a.alternate)return e;e=t(e),a=t(a)}return null}var Qe=Object.assign,h1=Symbol.for("react.element"),Sl=Symbol.for("react.transitional.element"),on=Symbol.for("react.portal"),Yr=Symbol.for("react.fragment"),Ym=Symbol.for("react.strict_mode"),Md=Symbol.for("react.profiler"),Jm=Symbol.for("react.consumer"),jt=Symbol.for("react.context"),Hc=Symbol.for("react.forward_ref"),Ed=Symbol.for("react.suspense"),Bd=Symbol.for("react.suspense_list"),Uc=Symbol.for("react.memo"),Di=Symbol.for("react.lazy");Symbol.for("react.scope");var Rd=Symbol.for("react.activity"),m1=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var g1=Symbol.for("react.memo_cache_sentinel"),Pd=Symbol.for("react.view_transition"),x1=Symbol.for("react.recoverable"),uh=Symbol.iterator;function Jo(e){return e===null||typeof e!="object"?null:(e=uh&&e[uh]||e["@@iterator"],typeof e=="function"?e:null)}var v1=Symbol.for("react.client.reference");function Nd(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===v1?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Yr:return"Fragment";case Md:return"Profiler";case Ym:return"StrictMode";case Ed:return"Suspense";case Bd:return"SuspenseList";case Rd:return"Activity";case Pd:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case on:return"Portal";case jt:return e.displayName||"Context";case Jm:return(e._context.displayName||"Context")+".Consumer";case Hc:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Uc:return a=e.displayName||null,a!==null?a:Nd(e.type)||"Memo";case Di:a=e._payload,e=e._init;try{return Nd(e(a))}catch{}}return null}var nn=Array.isArray,pe=Vm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Re=d1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,fr={pending:!1,data:null,method:null,action:null},zd=[],Jr=-1;function Jt(e){return{current:e}}function Ta(e){0>Jr||(e.current=zd[Jr],zd[Jr]=null,Jr--)}function ea(e,a){Jr++,zd[Jr]=e.current,e.current=a}var Zt=Jt(null),Sn=Jt(null),Fi=Jt(null),us=Jt(null);function ds(e,a){switch(ea(Fi,a),ea(Sn,e),ea(Zt,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?Sm(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=Sm(a),e=yv(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ta(Zt),ea(Zt,e)}function bo(){Ta(Zt),Ta(Sn),Ta(Fi)}function Fd(e){var a=e.memoizedState;a!==null&&(To._currentValue=a.memoizedState,ea(us,e)),a=Zt.current;var t=yv(a,e.type);a!==t&&(ea(Sn,e),ea(Zt,t))}function cs(e){Sn.current===e&&(Ta(Zt),Ta(Sn)),us.current===e&&(Ta(us),To._currentValue=fr)}var Yu,dh;function Ii(e){if(Yu===void 0)try{throw Error()}catch(t){var a=t.stack.trim().match(/\n( *(at )?)/);Yu=a&&a[1]||"",dh=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Yu+e+dh}var Ju=!1;function $u(e,a){if(!e||Ju)return"";Ju=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(a){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(b){var f=b}Reflect.construct(e,[],d)}else{try{d.call()}catch(b){f=b}d=!1;try{var p=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),d=!0,new e}finally{d&&(p!==void 0?Object.defineProperty(e.prototype,"props",p):delete e.prototype.props)}}}else{try{throw Error()}catch(b){f=b}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(b){if(b&&f&&typeof b.stack=="string")return[b.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=i.DetermineComponentFrameRoot(),n=o[0],l=o[1];if(n&&l){var s=n.split(`
`),c=l.split(`
`);for(r=i=0;i<s.length&&!s[i].includes("DetermineComponentFrameRoot");)i++;for(;r<c.length&&!c[r].includes("DetermineComponentFrameRoot");)r++;if(i===s.length||r===c.length)for(i=s.length-1,r=c.length-1;1<=i&&0<=r&&s[i]!==c[r];)r--;for(;1<=i&&0<=r;i--,r--)if(s[i]!==c[r]){if(i!==1||r!==1)do if(i--,r--,0>r||s[i]!==c[r]){var u=`
`+s[i].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=i&&0<=r);break}}}finally{Ju=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?Ii(t):""}function b1(e,a){switch(e.tag){case 26:case 27:case 5:return Ii(e.type);case 16:return Ii("Lazy");case 13:return e.child!==a&&a!==null?Ii("Suspense Fallback"):Ii("Suspense");case 19:return Ii("SuspenseList");case 0:case 15:return $u(e.type,!1);case 11:return $u(e.type.render,!1);case 1:return $u(e.type,!0);case 31:return Ii("Activity");case 30:return Ii("ViewTransition");default:return""}}function ch(e){try{var a="",t=null;do a+=b1(e,t),t=e,e=e.return;while(e);return a}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Od=Object.prototype.hasOwnProperty,qc=ba.unstable_scheduleCallback,ed=ba.unstable_cancelCallback,y1=ba.unstable_shouldYield,w1=ba.unstable_requestPaint,lt=ba.unstable_now,L1=ba.unstable_getCurrentPriorityLevel,$m=ba.unstable_ImmediatePriority,eg=ba.unstable_UserBlockingPriority,fs=ba.unstable_NormalPriority,S1=ba.unstable_LowPriority,ag=ba.unstable_IdlePriority,C1=ba.log,k1=ba.unstable_setDisableYieldValue,Un=null,st=null;function Ei(e){if(typeof C1=="function"&&k1(e),st&&typeof st.setStrictMode=="function")try{st.setStrictMode(Un,e)}catch{}}var ut=Math.clz32?Math.clz32:D1,I1=Math.log,A1=Math.LN2;function D1(e){return e>>>=0,e===0?32:31-(I1(e)/A1|0)|0}var Cl=256,kl=262144,Il=4194304;function lr(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Os(e,a,t){var i=e.pendingLanes;if(i===0)return 0;var r=0,o=e.suspendedLanes,n=e.pingedLanes;e=e.warmLanes;var l=i&134217727;return l!==0?(i=l&~o,i!==0?r=lr(i):(n&=l,n!==0?r=lr(n):t||(t=l&~e,t!==0&&(r=lr(t))))):(l=i&~o,l!==0?r=lr(l):n!==0?r=lr(n):t||(t=i&~e,t!==0&&(r=lr(t)))),r===0?0:a!==0&&a!==r&&(a&o)===0&&(o=r&-r,t=a&-a,o>=t||o===32&&(t&4194048)!==0)?a:r}function qn(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function tg(e,a){(a&8)!==0&&(a|=a&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=a;0<t;){var i=31-ut(t),r=1<<i;a|=e[i],t&=~r}return a}function T1(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ig(){var e=Il;return Il<<=1,(Il&62914560)===0&&(Il=4194304),e}function ad(e){for(var a=[],t=0;31>t;t++)a.push(e);return a}function _n(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function M1(e,a,t,i,r,o){var n=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,c=e.hiddenUpdates;for(t=n&~t;0<t;){var u=31-ut(t),d=1<<u;l[u]=0,s[u]=-1;var f=c[u];if(f!==null)for(c[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}t&=~d}i!==0&&rg(e,i,0),o!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=o&~(n&~a))}function rg(e,a,t){e.pendingLanes|=a,e.suspendedLanes&=~a;var i=31-ut(a);e.entangledLanes|=a,e.entanglements[i]=e.entanglements[i]|1073741824|t&261930}function og(e,a){var t=e.entangledLanes|=a;for(e=e.entanglements;t;){var i=31-ut(t),r=1<<i;r&a|e[i]&a&&(e[i]|=a),t&=~r}}function ng(e,a){var t=a&-a;return t=(t&42)!==0?1:_c(t),(t&(e.suspendedLanes|a))!==0?0:t}function _c(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Gc(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function lg(){var e=Re.p;return e!==0?e:(e=window.event,e===void 0?32:_v(e.type))}function fh(e,a){var t=Re.p;try{return Re.p=e,a()}finally{Re.p=t}}var vi=Math.random().toString(36).slice(2),Aa="__reactFiber$"+vi,Za="__reactProps$"+vi,Bo="__reactContainer$"+vi,ph="__reactEvents$"+vi,E1="__reactListeners$"+vi,B1="__reactHandles$"+vi,hh="__reactResources$"+vi,Gn="__reactMarker$"+vi,ps="__reactLoad$"+vi;function Hs(e){delete e[Aa],delete e[Za],delete e[E1],delete e[B1]}function dr(e){var a;if(a=e[Aa])return a;for(var t=e.parentNode;t;){if(a=t[Bo]||t[Aa]){if(t=a.alternate,a.child!==null||t!==null&&t.child!==null)for(e=Em(e);e!==null;){if(t=e[Aa])return t;e=Em(e)}return a}e=t,t=e.parentNode}return null}function Ro(e){if(e=e[Aa]||e[Bo]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function ln(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(E(33))}function so(e){var a=e[hh];return a||(a=e[hh]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function Ca(e){e[Gn]=!0}function sg(e){e[ps]=void 0}var ug=new Set,dg={};function Ir(e,a){yo(e,a),yo(e+"Capture",a)}function yo(e,a){for(dg[e]=a,e=0;e<a.length;e++)ug.add(a[e])}var R1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),mh={},gh={};function P1(e){return Od.call(gh,e)?!0:Od.call(mh,e)?!1:R1.test(e)?gh[e]=!0:(mh[e]=!0,!1)}var De=!1;function xh(){var e=De;return De=!1,e}function Vl(e,a,t){if(P1(a))if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var i=a.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,t)}}function Al(e,a,t){if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,t)}}function ni(e,a,t,i){if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(a,t,i)}}function it(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function cg(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function N1(e,a,t){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var r=i.get,o=i.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return r.call(this)},set:function(n){t=""+n,o.call(this,n)}}),Object.defineProperty(e,a,{enumerable:i.enumerable}),{getValue:function(){return t},setValue:function(n){t=""+n},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function Hd(e){if(!e._valueTracker){var a=cg(e)?"checked":"value";e._valueTracker=N1(e,a,""+e[a])}}function fg(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var t=a.getValue(),i="";return e&&(i=cg(e)?e.checked?"true":"false":e.value),e=i,e!==t?(a.setValue(e),!0):!1}var z1=/[\n"\\]/g;function wt(e){return e.replace(z1,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function Ud(e,a,t,i,r,o,n,l){e.name="",n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"?e.type=n:e.removeAttribute("type"),a!=null?n==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+it(a)):e.value!==""+it(a)&&(e.value=""+it(a)):n!=="submit"&&n!=="reset"||e.removeAttribute("value"),a!=null?n==="number"&&e.value==a?td(e,it(e.value)):td(e,it(a)):t!=null?td(e,it(t)):i!=null&&e.removeAttribute("value"),r==null&&o!=null&&(e.defaultChecked=!!o),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+it(l):e.removeAttribute("name")}function pg(e,a,t,i,r,o,n,l){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),a!=null||t!=null){if(!(o!=="submit"&&o!=="reset"||a!=null)){Hd(e);return}t=t!=null?""+it(t):"",a=a!=null?""+it(a):t,l||a===e.value||(e.value=a),e.defaultValue=a}i=i??r,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=l?e.checked:!!i,e.defaultChecked=!!i,n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(e.name=n),Hd(e)}function td(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function uo(e,a,t,i){if(e=e.options,a){a={};for(var r=0;r<t.length;r++)a["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=a.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&i&&(e[t].defaultSelected=!0)}else{for(t=""+it(t),a=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,i&&(e[r].defaultSelected=!0);return}a!==null||e[r].disabled||(a=e[r])}a!==null&&(a.selected=!0)}}function hg(e,a,t){if(a!=null&&(a=""+it(a),a!==e.value&&(e.value=a),t==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=t!=null?""+it(t):""}function mg(e,a,t,i){if(a==null){if(i!=null){if(t!=null)throw Error(E(92));if(nn(i)){if(1<i.length)throw Error(E(93));i=i[0]}t=i}t==null&&(t=""),a=t}t=it(a),e.defaultValue=t,i=e.textContent,i===t&&i!==""&&i!==null&&(e.value=i),Hd(e)}function wo(e,a){if(a){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=a;return}}e.textContent=a}var F1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function vh(e,a,t){var i=a.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?i?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":i?e.setProperty(a,t):typeof t!="number"||t===0||F1.has(a)?a==="float"?e.cssFloat=t:e[a]=(""+t).trim():e[a]=t+"px"}function gg(e,a,t){if(a!=null&&typeof a!="object")throw Error(E(62));if(e=e.style,t!=null){for(var i in t)!t.hasOwnProperty(i)||a!=null&&a.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",De=!0);for(var r in a)i=a[r],a.hasOwnProperty(r)&&t[r]!==i&&(vh(e,r,i),De=!0)}else for(var o in a)a.hasOwnProperty(o)&&vh(e,o,a[o])}function Vc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var O1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),H1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function jl(e){return H1.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Xt(){}var qd=null;function jc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var $r=null,co=null;function bh(e){var a=Ro(e);if(a&&(e=a.stateNode)){var t=e[Za]||null;e:switch(e=a.stateNode,a.type){case"input":if(Ud(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),a=t.name,t.type==="radio"&&a!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+wt(""+a)+'"][type="radio"]'),a=0;a<t.length;a++){var i=t[a];if(i!==e&&i.form===e.form){var r=i[Za]||null;if(!r)throw Error(E(90));Ud(i,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(a=0;a<t.length;a++)i=t[a],i.form===e.form&&fg(i)}break e;case"textarea":hg(e,t.value,t.defaultValue);break e;case"select":a=t.value,a!=null&&uo(e,!!t.multiple,a,!1)}}}var id=!1;function xg(e,a,t){if(id)return e(a,t);id=!0;try{var i=e(a);return i}finally{if(id=!1,($r!==null||co!==null)&&($s(),$r&&(a=$r,e=co,co=$r=null,bh(a),e)))for(a=0;a<e.length;a++)bh(e[a])}}function Cn(e,a){var t=e.stateNode;if(t===null)return null;var i=t[Za]||null;if(i===null)return null;t=i[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(E(231,a,typeof t));return t}var fi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_d=!1;if(fi)try{Vr={},Object.defineProperty(Vr,"passive",{get:function(){_d=!0}}),window.addEventListener("test",Vr,Vr),window.removeEventListener("test",Vr,Vr)}catch{_d=!1}var Vr,Bi=null,Xc=null,Xl=null;function vg(){if(Xl)return Xl;var e,a=Xc,t=a.length,i,r="value"in Bi?Bi.value:Bi.textContent,o=r.length;for(e=0;e<t&&a[e]===r[e];e++);var n=t-e;for(i=1;i<=n&&a[t-i]===r[o-i];i++);return Xl=r.slice(e,1<i?1-i:void 0)}function Wl(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function Dl(){return!0}function yh(){return!1}function _a(e){function a(t,i,r,o,n){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=o,this.target=n,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(t=e[l],this[l]=t?t(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Dl:yh,this.isPropagationStopped=yh,this}return Qe(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Dl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Dl)},persist:function(){},isPersistent:Dl}),a}var Ji={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Us=_a(Ji),Vn=Qe({},Ji,{view:0,detail:0}),U1=_a(Vn),rd,od,$o,qs=Qe({},Vn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==$o&&($o&&e.type==="mousemove"?(rd=e.screenX-$o.screenX,od=e.screenY-$o.screenY):od=rd=0,$o=e),rd)},movementY:function(e){return"movementY"in e?e.movementY:od}}),wh=_a(qs),q1=Qe({},qs,{dataTransfer:0}),_1=_a(q1),G1=Qe({},Vn,{relatedTarget:0}),nd=_a(G1),V1=Qe({},Ji,{animationName:0,elapsedTime:0,pseudoElement:0}),j1=_a(V1),X1=Qe({},Ji,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),W1=_a(X1),Q1=Qe({},Ji,{data:0}),Lh=_a(Q1),Z1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},K1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Y1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function J1(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=Y1[e])?!!a[e]:!1}function Wc(){return J1}var $1=Qe({},Vn,{key:function(e){if(e.key){var a=Z1[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=Wl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?K1[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wc,charCode:function(e){return e.type==="keypress"?Wl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Wl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ey=_a($1),ay=Qe({},qs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Sh=_a(ay),ty=Qe({},Ji,{submitter:0}),iy=_a(ty),ry=Qe({},Vn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wc}),oy=_a(ry),ny=Qe({},Ji,{propertyName:0,elapsedTime:0,pseudoElement:0}),ly=_a(ny),sy=Qe({},qs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),uy=_a(sy),dy=Qe({},Ji,{newState:0,oldState:0,source:0}),cy=_a(dy),fy=[9,13,27,32],Qc=fi&&"CompositionEvent"in window,dn=null;fi&&"documentMode"in document&&(dn=document.documentMode);var py=fi&&"TextEvent"in window&&!dn,bg=fi&&(!Qc||dn&&8<dn&&11>=dn),Ch=" ",kh=!1;function yg(e,a){switch(e){case"keyup":return fy.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var eo=!1;function hy(e,a){switch(e){case"compositionend":return wg(a);case"keypress":return a.which!==32?null:(kh=!0,Ch);case"textInput":return e=a.data,e===Ch&&kh?null:e;default:return null}}function my(e,a){if(eo)return e==="compositionend"||!Qc&&yg(e,a)?(e=vg(),Xl=Xc=Bi=null,eo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return bg&&a.locale!=="ko"?null:a.data;default:return null}}var gy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ih(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!gy[e.type]:a==="textarea"}function Lg(e,a,t,i){$r?co?co.push(i):co=[i]:$r=i,a=Ns(a,"onChange"),0<a.length&&(t=new Us("onChange","change",null,t,i),e.push({event:t,listeners:a}))}var cn=null,kn=null;function xy(e){xv(e,0)}function _s(e){var a=ln(e);if(fg(a))return e}function Ah(e,a){if(e==="change")return a}var Sg=!1;fi&&(fi?(Ml="oninput"in document,Ml||(ld=document.createElement("div"),ld.setAttribute("oninput","return;"),Ml=typeof ld.oninput=="function"),Tl=Ml):Tl=!1,Sg=Tl&&(!document.documentMode||9<document.documentMode));var Tl,Ml,ld;function Dh(){cn&&(cn.detachEvent("onpropertychange",Cg),kn=cn=null)}function Cg(e){if(e.propertyName==="value"&&_s(kn)){var a=[];Lg(a,kn,e,jc(e)),xg(xy,a)}}function vy(e,a,t){e==="focusin"?(Dh(),cn=a,kn=t,cn.attachEvent("onpropertychange",Cg)):e==="focusout"&&Dh()}function by(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return _s(kn)}function yy(e,a){if(e==="click")return _s(a)}function wy(e,a){if(e==="input"||e==="change")return _s(a)}function Ly(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var ct=typeof Object.is=="function"?Object.is:Ly;function In(e,a){if(ct(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var t=Object.keys(e),i=Object.keys(a);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Od.call(a,r)||!ct(e[r],a[r]))return!1}return!0}function Gd(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Th(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Mh(e,a){var t=Th(e);e=0;for(var i;t;){if(t.nodeType===3){if(i=e+t.textContent.length,e<=a&&i>=a)return{node:t,offset:a-e};e=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Th(t)}}function kg(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?kg(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function Ig(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=Gd(e.document);a instanceof e.HTMLIFrameElement;){try{var t=typeof a.contentWindow.location.href=="string"}catch{t=!1}if(t)e=a.contentWindow;else break;a=Gd(e.document)}return a}function Zc(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var Sy=fi&&"documentMode"in document&&11>=document.documentMode,ao=null,Vd=null,fn=null,jd=!1;function Eh(e,a,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;jd||ao==null||ao!==Gd(i)||(i=ao,"selectionStart"in i&&Zc(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),fn&&In(fn,i)||(fn=i,i=Ns(Vd,"onSelect"),0<i.length&&(a=new Us("onSelect","select",null,a,t),e.push({event:a,listeners:i}),a.target=ao)))}function or(e,a){var t={};return t[e.toLowerCase()]=a.toLowerCase(),t["Webkit"+e]="webkit"+a,t["Moz"+e]="moz"+a,t}var to={animationend:or("Animation","AnimationEnd"),animationiteration:or("Animation","AnimationIteration"),animationstart:or("Animation","AnimationStart"),transitionrun:or("Transition","TransitionRun"),transitionstart:or("Transition","TransitionStart"),transitioncancel:or("Transition","TransitionCancel"),transitionend:or("Transition","TransitionEnd")},sd={},Ag={};fi&&(Ag=document.createElement("div").style,"AnimationEvent"in window||(delete to.animationend.animation,delete to.animationiteration.animation,delete to.animationstart.animation),"TransitionEvent"in window||delete to.transitionend.transition);function Ar(e){if(sd[e])return sd[e];if(!to[e])return e;var a=to[e],t;for(t in a)if(a.hasOwnProperty(t)&&t in Ag)return sd[e]=a[t];return e}var Dg=Ar("animationend"),Tg=Ar("animationiteration"),Mg=Ar("animationstart"),Cy=Ar("transitionrun"),ky=Ar("transitionstart"),Iy=Ar("transitioncancel"),Eg=Ar("transitionend"),Bg=new Map,Xd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Xd.push("scrollEnd");function Et(e,a){Bg.set(e,a),Ir(a,[e])}var Ay=0;function pi(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=Mt.identifierPrefix;var t=Ay++;return e="_"+e+"t_"+t.toString(32)+"_",a.autoName=e}function Bh(e){if(e==null||typeof e=="string")return e;var a=null,t=vo;if(t!==null)for(var i=0;i<t.length;i++){var r=e[t[i]];if(r!=null){if(r==="none")return"none";a=a==null?r:a+(" "+r)}}return a??e.default}function bi(e,a){return e=Bh(e),a=Bh(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var hs=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},vt=[],io=0,Kc=0;function Gs(){for(var e=io,a=Kc=io=0;a<e;){var t=vt[a];vt[a++]=null;var i=vt[a];vt[a++]=null;var r=vt[a];vt[a++]=null;var o=vt[a];if(vt[a++]=null,i!==null&&r!==null){var n=i.pending;n===null?r.next=r:(r.next=n.next,n.next=r),i.pending=r}o!==0&&Rg(t,r,o)}}function Vs(e,a,t,i){vt[io++]=e,vt[io++]=a,vt[io++]=t,vt[io++]=i,Kc|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Yc(e,a,t,i){return Vs(e,a,t,i),ms(e)}function Dr(e,a){return Vs(e,null,null,a),ms(e)}function Rg(e,a,t){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t);for(var r=!1,o=e.return;o!==null;)o.childLanes|=t,i=o.alternate,i!==null&&(i.childLanes|=t),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(r=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,r&&a!==null&&(r=31-ut(t),e=o.hiddenUpdates,i=e[r],i===null?e[r]=[a]:i.push(a),a.lane=t|536870912),o):null}function ms(e){if(50<Ln)throw Ln=0,is=null,Error(E(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var ro={};function Dy(e,a,t,i){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xa(e,a,t,i){return new Dy(e,a,t,i)}function Jc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function di(e,a){var t=e.alternate;return t===null?(t=Xa(e.tag,a,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=a,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,a=e.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Pg(e,a){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,a=t.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function Ql(e,a,t,i,r,o){var n=0;if(i=e,typeof i=="function")Jc(i)&&(n=1);else if(typeof i=="string")n=eL(e,t,Zt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(i){case Rd:return e=Xa(31,t,a,r),e.elementType=Rd,e.lanes=o,e;case Yr:return pr(t.children,r,o,a);case Ym:n=8,r|=24;break;case Md:return e=Xa(12,t,a,r|2),e.elementType=Md,e.lanes=o,e;case Ed:return e=Xa(13,t,a,r),e.elementType=Ed,e.lanes=o,e;case Bd:return e=Xa(19,t,a,r),e.elementType=Bd,e.lanes=o,e;case m1:case Pd:return e=r|32,e=Xa(30,t,a,e),e.elementType=Pd,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case jt:n=10;break e;case Jm:n=9;break e;case Hc:n=11;break e;case Uc:n=14;break e;case Di:n=16,i=null;break e}n=29,t=Error(E(130,e===null?"null":typeof e,"")),i=null}return a=Xa(n,t,a,r),a.elementType=e,a.type=i,a.lanes=o,a}function pr(e,a,t,i){return e=Xa(7,e,i,a),e.lanes=t,e}function ud(e,a,t){return e=Xa(6,e,null,a),e.lanes=t,e}function Ng(e){var a=Xa(18,null,null,0);return a.stateNode=e,a}function dd(e,a,t){return a=Xa(4,e.children!==null?e.children:[],e.key,a),a.lanes=t,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var Rh=new WeakMap;function Lt(e,a){if(typeof e=="object"&&e!==null){var t=Rh.get(e);return t!==void 0?t:(a={value:e,source:a,stack:ch(a)},Rh.set(e,a),a)}return{value:e,source:a,stack:ch(a)}}var oo=[],no=0,gs=null,An=0,bt=[],yt=0,Wi=null,Wt=1,Qt="";function si(e,a){oo[no++]=An,oo[no++]=gs,gs=e,An=a}function zg(e,a,t){bt[yt++]=Wt,bt[yt++]=Qt,bt[yt++]=Wi,Wi=e;var i=Wt;e=Qt;var r=32-ut(i)-1;i&=~(1<<r),t+=1;var o=32-ut(a)+r;if(30<o){var n=r-r%5;o=(i&(1<<n)-1).toString(32),i>>=n,r-=n,Wt=1<<32-ut(a)+r|t<<r|i,Qt=o+e}else Wt=1<<o|t<<r|i,Qt=e}function js(e){e.return!==null&&(si(e,1),zg(e,1,0))}function $c(e){for(;e===gs;)gs=oo[--no],oo[no]=null,An=oo[--no],oo[no]=null;for(;e===Wi;)Wi=bt[--yt],bt[yt]=null,Qt=bt[--yt],bt[yt]=null,Wt=bt[--yt],bt[yt]=null}function Fg(e,a){bt[yt++]=Wt,bt[yt++]=Qt,bt[yt++]=Wi,Wt=a.id,Qt=a.overflow,Wi=e}var ka=null,$e=null,ve=!1,Oi=null,St=!1,Wd=Error(E(519));function Qi(e){var a=Error(E(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Dn(Lt(a,e)),Wd}function Ph(e){var a=e.stateNode,t=e.type,i=e.memoizedProps;switch(a[Aa]=e,a[Za]=i,t){case"dialog":Se("cancel",a),Se("close",a);break;case"iframe":case"object":case"embed":Se("load",a);break;case"video":case"audio":for(t=0;t<Bn.length;t++)Se(Bn[t],a);break;case"source":Se("error",a);break;case"img":case"image":case"link":Se("error",a),Se("load",a);break;case"details":Se("toggle",a);break;case"input":Se("invalid",a),pg(a,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Se("invalid",a);break;case"textarea":Se("invalid",a),mg(a,i.value,i.defaultValue,i.children)}t=i.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||a.textContent===""+t||i.suppressHydrationWarning===!0||bv(a.textContent,t)?(i.popover!=null&&(Se("beforetoggle",a),Se("toggle",a)),i.onScroll!=null&&Se("scroll",a),i.onScrollEnd!=null&&Se("scrollend",a),i.onClick!=null&&(a.onclick=Xt),a=!0):a=!1,a||Qi(e,!0)}function xs(e){for(ka=e.return;ka;)switch(ka.tag){case 5:case 31:case 13:St=!1;return;case 27:case 3:St=!0;return;default:ka=ka.return}}function jr(e){if(e!==ka)return!1;if(!ve)return xs(e),ve=!0,!1;var a=e.tag,t;if((t=a!==3&&a!==27)&&((t=a===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||Ec(e.type,e.memoizedProps)),t=!t),t&&$e&&Qi(e),xs(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));$e=Mm(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));$e=Mm(e)}else a===27?(a=$e,$i(e.type)?(e=Nc,Nc=null,$e=e):$e=a):$e=ka?Ct(e.stateNode.nextSibling):null;return!0}function xr(){$e=ka=null,ve=!1}function cd(){var e=Oi;return e!==null&&(Va===null?Va=e:Va.push.apply(Va,e),Oi=null),e}function Dn(e){Oi===null?Oi=[e]:Oi.push(e)}var Qd=Jt(null),Tr=null,ui=null;function Ri(e,a,t){ea(Qd,a._currentValue),a._currentValue=t}function ci(e){e._currentValue=Qd.current,Ta(Qd)}function Zl(e,a,t){for(;e!==null;){var i=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,i!==null&&(i.childLanes|=a)):i!==null&&(i.childLanes&a)!==a&&(i.childLanes|=a),e===t)break;e=e.return}}function Zd(e,a,t,i){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var o=r.dependencies;if(o!==null){var n=r.child;o=o.firstContext;e:for(;o!==null;){var l=o;o=r;for(var s=0;s<a.length;s++)if(l.context===a[s]){o.lanes|=t,l=o.alternate,l!==null&&(l.lanes|=t),Zl(o.return,t,e),i||(n=null);break e}o=l.next}}else if(r.tag===18){if(n=r.return,n===null)throw Error(E(341));n.lanes|=t,o=n.alternate,o!==null&&(o.lanes|=t),Zl(n,t,e),n=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,n=r.alternate,n!==null&&(n.lanes|=t),Zl(r.return,t,e),n=r.child,n=n!==null?n.sibling:null):n=r.child;if(n!==null)n.return=r;else for(n=r;n!==null;){if(n===e){n=null;break}if(r=n.sibling,r!==null){r.return=n.return,n=r;break}n=n.return}r=n}}function vr(e,a,t,i){e=null;for(var r=a,o=!1;r!==null;){if(!o){if((r.flags&524288)!==0)o=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var n=r.alternate;if(n===null)throw Error(E(387));if(n=n.memoizedProps,n!==null){var l=r.type;ct(r.pendingProps.value,n.value)||(e!==null?e.push(l):e=[l])}}else if(r===us.current){if(n=r.alternate,n===null)throw Error(E(387));n.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(To):e=[To])}r=r.return}return e!==null&&Zd(a,e,t,i),a.flags|=262144,e!==null}function vs(e){for(e=e.firstContext;e!==null;){if(!ct(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function br(e){Tr=e,ui=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Da(e){return Og(Tr,e)}function El(e,a){return Tr===null&&br(e),Og(e,a)}function Og(e,a){var t=a._currentValue;if(a={context:a,memoizedValue:t,next:null},ui===null){if(e===null)throw Error(E(308));ui=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else ui=ui.next=a;return t}var Ty=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(t,i){e.push(i)}};this.abort=function(){a.aborted=!0,e.forEach(function(t){return t()})}},My=ba.unstable_scheduleCallback,Ey=ba.unstable_NormalPriority,ha={$$typeof:jt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ef(){return{controller:new Ty,data:new Map,refCount:0}}function jn(e){e.refCount--,e.refCount===0&&My(Ey,function(){e.controller.abort()})}function Nh(e,a){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<a.length;e++){var i=a[e];t.indexOf(i)===-1&&t.push(i)}}}var sn=null;function By(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var pn=null,Kd=0,yr=0,fo=null;function Ry(e,a){if(pn===null){var t=pn=[];Kd=0,yr=Tf(),fo={status:"pending",value:void 0,then:function(i){t.push(i)}}}return Kd++,a.then(zh,zh),a}function zh(){if(--Kd===0&&(sn=null,pn!==null)){fo!==null&&(fo.status="fulfilled");var e=pn;pn=null,yr=0,fo=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function Py(e,a){var t=[],i={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){i.status="fulfilled",i.value=a;for(var r=0;r<t.length;r++)(0,t[r])(a)},function(r){for(i.status="rejected",i.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),i}var Fh=pe.S;pe.S=function(e,a){if(tv=lt(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&Ry(e,a),sn!==null)for(var t=Io;t!==null;)Nh(t,sn),t=t.next;if(t=e.types,t!==null){for(var i=Io;i!==null;)Nh(i,t),i=i.next;if(yr!==0){i=sn,i===null&&(i=sn=[]);for(var r=0;r<t.length;r++){var o=t[r];i.indexOf(o)===-1&&i.push(o)}}}Fh!==null&&Fh(e,a)};var hr=Jt(null);function af(){var e=hr.current;return e!==null?e:We.pooledCache}function Kl(e,a){a===null?ea(hr,hr.current):ea(hr,a.pool)}function Hg(){var e=af();return e===null?null:{parent:ha._currentValue,pool:e}}var Po=Error(E(460)),tf=Error(E(474)),Xs=Error(E(542)),bs={then:function(){}};function Oh(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ug(e,a,t){switch(t=e[t],t===void 0?e.push(a):t!==a&&(a.then(Xt,Xt),a=t),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Uh(e),e===void 0&&!("reason"in a)?Error(E(600)):e;default:if(typeof a.status=="string")a.then(Xt,Xt);else{if(e=We,e!==null&&100<e.shellSuspendCounter)throw Error(E(482));e=a,e.status="pending",e.then(function(i){if(a.status==="pending"){var r=a;r.status="fulfilled",r.value=i}},function(i){if(a.status==="pending"){var r=a;r.status="rejected",r.reason=i}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Uh(e),e}throw mr=a,Po}}function sr(e){try{var a=e._init;return a(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(mr=t,Po):t}}var mr=null;function Hh(){if(mr===null)throw Error(E(459));var e=mr;return mr=null,e}function Uh(e){if(e===Po||e===Xs)throw Error(E(483))}var po=null,Tn=0;function Bl(e){var a=Tn;return Tn+=1,po===null&&(po=[]),Ug(po,e,a)}function ki(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function Rl(e,a){throw a.$$typeof===h1?Error(E(525)):(e=Object.prototype.toString.call(a),Error(E(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function qg(e){function a(h,g){if(e){var m=h.deletions;m===null?(h.deletions=[g],h.flags|=16):m.push(g)}}function t(h,g){if(!e)return null;for(;g!==null;)a(h,g),g=g.sibling;return null}function i(h){for(var g=new Map;h!==null;)h.key===null?g.set(h.index,h):g.set(h.key,h),h=h.sibling;return g}function r(h,g){return h=di(h,g),h.index=0,h.sibling=null,h}function o(h,g,m){return h.index=m,e?(m=h.alternate,m!==null?(m=m.index,m<g?(h.flags|=2,g):m):(h.flags|=134217730,g)):(h.flags|=1048576,g)}function n(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function l(h,g,m,x){return g===null||g.tag!==6?(g=ud(m,h.mode,x),g.return=h,g):(g=r(g,m),g.return=h,g)}function s(h,g,m,x){var L=m.type;return L===Yr?(h=u(h,g,m.props.children,x,m.key),ki(h,m),h):g!==null&&(g.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===Di&&sr(L)===g.type)?(g=r(g,m.props),ki(g,m),g.return=h,g):(g=Ql(m.type,m.key,m.props,null,h.mode,x),ki(g,m),g.return=h,g)}function c(h,g,m,x){return g===null||g.tag!==4||g.stateNode.containerInfo!==m.containerInfo||g.stateNode.implementation!==m.implementation?(g=dd(m,h.mode,x),g.return=h,g):(g=r(g,m.children||[]),g.return=h,g)}function u(h,g,m,x,L){return g===null||g.tag!==7?(g=pr(m,h.mode,x,L),g.return=h,g):(g=r(g,m),g.return=h,g)}function d(h,g,m){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=ud(""+g,h.mode,m),g.return=h,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Sl:return m=Ql(g.type,g.key,g.props,null,h.mode,m),ki(m,g),m.return=h,m;case on:return g=dd(g,h.mode,m),g.return=h,g;case Di:return g=sr(g),d(h,g,m)}if(nn(g)||Jo(g))return g=pr(g,h.mode,m,null),g.return=h,g;if(typeof g.then=="function")return d(h,Bl(g),m);if(g.$$typeof===jt)return d(h,El(h,g),m);Rl(h,g)}return null}function f(h,g,m,x){var L=g!==null?g.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return L!==null?null:l(h,g,""+m,x);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Sl:return m.key===L?s(h,g,m,x):null;case on:return m.key===L?c(h,g,m,x):null;case Di:return m=sr(m),f(h,g,m,x)}if(nn(m)||Jo(m))return L!==null?null:u(h,g,m,x,null);if(typeof m.then=="function")return f(h,g,Bl(m),x);if(m.$$typeof===jt)return f(h,g,El(h,m),x);Rl(h,m)}return null}function p(h,g,m,x,L){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return h=h.get(m)||null,l(g,h,""+x,L);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Sl:return h=h.get(x.key===null?m:x.key)||null,s(g,h,x,L);case on:return h=h.get(x.key===null?m:x.key)||null,c(g,h,x,L);case Di:return x=sr(x),p(h,g,m,x,L)}if(nn(x)||Jo(x))return h=h.get(m)||null,u(g,h,x,L,null);if(typeof x.then=="function")return p(h,g,m,Bl(x),L);if(x.$$typeof===jt)return p(h,g,m,El(g,x),L);Rl(g,x)}return null}function b(h,g,m,x){for(var L=null,I=null,k=g,D=g=0,U=null;k!==null&&D<m.length;D++){k.index>D?(U=k,k=null):U=k.sibling;var H=f(h,k,m[D],x);if(H===null){k===null&&(k=U);break}e&&k&&H.alternate===null&&a(h,k),g=o(H,g,D),I===null?L=H:I.sibling=H,I=H,k=U}if(D===m.length)return t(h,k),ve&&si(h,D),L;if(k===null){for(;D<m.length;D++)k=d(h,m[D],x),k!==null&&(g=o(k,g,D),I===null?L=k:I.sibling=k,I=k);return ve&&si(h,D),L}for(k=i(k);D<m.length;D++)U=p(k,h,D,m[D],x),U!==null&&(e&&(H=U.alternate,H!==null&&k.delete(H.key===null?D:H.key)),g=o(U,g,D),I===null?L=U:I.sibling=U,I=U);return e&&k.forEach(function(K){return a(h,K)}),ve&&si(h,D),L}function y(h,g,m,x){if(m==null)throw Error(E(151));for(var L=null,I=null,k=g,D=g=0,U=null,H=m.next();k!==null&&!H.done;D++,H=m.next()){k.index>D?(U=k,k=null):U=k.sibling;var K=f(h,k,H.value,x);if(K===null){k===null&&(k=U);break}e&&k&&K.alternate===null&&a(h,k),g=o(K,g,D),I===null?L=K:I.sibling=K,I=K,k=U}if(H.done)return t(h,k),ve&&si(h,D),L;if(k===null){for(;!H.done;D++,H=m.next())H=d(h,H.value,x),H!==null&&(g=o(H,g,D),I===null?L=H:I.sibling=H,I=H);return ve&&si(h,D),L}for(k=i(k);!H.done;D++,H=m.next())H=p(k,h,D,H.value,x),H!==null&&(e&&(U=H.alternate,U!==null&&k.delete(U.key===null?D:U.key)),g=o(H,g,D),I===null?L=H:I.sibling=H,I=H);return e&&k.forEach(function(F){return a(h,F)}),ve&&si(h,D),L}function C(h,g,m,x){if(typeof m=="object"&&m!==null&&m.type===Yr&&m.key===null&&m.props.ref===void 0&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Sl:e:{for(var L=m.key;g!==null;){if(g.key===L){if(L=m.type,L===Yr){if(g.tag===7){t(h,g.sibling),x=r(g,m.props.children),ki(x,m),x.return=h,h=x;break e}}else if(g.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===Di&&sr(L)===g.type){t(h,g.sibling),x=r(g,m.props),ki(x,m),x.return=h,h=x;break e}t(h,g);break}else a(h,g);g=g.sibling}m.type===Yr?(x=pr(m.props.children,h.mode,x,m.key),ki(x,m),x.return=h,h=x):(x=Ql(m.type,m.key,m.props,null,h.mode,x),ki(x,m),x.return=h,h=x)}return n(h);case on:e:{for(L=m.key;g!==null;){if(g.key===L)if(g.tag===4&&g.stateNode.containerInfo===m.containerInfo&&g.stateNode.implementation===m.implementation){t(h,g.sibling),x=r(g,m.children||[]),x.return=h,h=x;break e}else{t(h,g);break}else a(h,g);g=g.sibling}x=dd(m,h.mode,x),x.return=h,h=x}return n(h);case Di:return m=sr(m),C(h,g,m,x)}if(nn(m))return b(h,g,m,x);if(Jo(m)){if(L=Jo(m),typeof L!="function")throw Error(E(150));return m=L.call(m),y(h,g,m,x)}if(typeof m.then=="function")return C(h,g,Bl(m),x);if(m.$$typeof===jt)return C(h,g,El(h,m),x);Rl(h,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,g!==null&&g.tag===6?(t(h,g.sibling),x=r(g,m),x.return=h,h=x):(t(h,g),x=ud(m,h.mode,x),x.return=h,h=x),n(h)):t(h,g)}return function(h,g,m,x){try{Tn=0;var L=C(h,g,m,x);return po=null,L}catch(k){if(k===Po||k===Xs)throw k;var I=Xa(29,k,null,h.mode);return I.lanes=x,I.return=h,I}finally{}}}var wr=qg(!0),_g=qg(!1),Ti=!1;function rf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Yd(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Hi(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ui(e,a,t){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(Be&2)!==0){var r=i.pending;return r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a,a=ms(e),Rg(e,null,t),a}return Vs(e,i,a,t),ms(e)}function hn(e,a,t){if(a=a.updateQueue,a!==null&&(a=a.shared,(t&4194048)!==0)){var i=a.lanes;i&=e.pendingLanes,t|=i,a.lanes=t,og(e,t)}}function fd(e,a){var t=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,o=null;if(t=t.firstBaseUpdate,t!==null){do{var n={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};o===null?r=o=n:o=o.next=n,t=t.next}while(t!==null);o===null?r=o=a:o=o.next=a}else r=o=a;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:o,shared:i.shared,callbacks:i.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=a:e.next=a,t.lastBaseUpdate=a}var Jd=!1;function mn(){if(Jd){var e=fo;if(e!==null)throw e}}function gn(e,a,t,i){Jd=!1;var r=e.updateQueue;Ti=!1;var o=r.firstBaseUpdate,n=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var s=l,c=s.next;s.next=null,n===null?o=c:n.next=c,n=s;var u=e.alternate;u!==null&&(u=u.updateQueue,l=u.lastBaseUpdate,l!==n&&(l===null?u.firstBaseUpdate=c:l.next=c,u.lastBaseUpdate=s))}if(o!==null){var d=r.baseState;n=0,u=c=s=null,l=o;do{var f=l.lane&-536870913,p=f!==l.lane;if(p?(ke&f)===f:(i&f)===f){f!==0&&f===yr&&(Jd=!0),u!==null&&(u=u.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var b=e,y=l;f=a;var C=t;switch(y.tag){case 1:if(b=y.payload,typeof b=="function"){d=b.call(C,d,f);break e}d=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=y.payload,f=typeof b=="function"?b.call(C,d,f):b,f==null)break e;d=Qe({},d,f);break e;case 2:Ti=!0}}f=l.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=r.callbacks,p===null?r.callbacks=[f]:p.push(f))}else p={lane:f,tag:l.tag,payload:l.payload,callback:l.callback,next:null},u===null?(c=u=p,s=d):u=u.next=p,n|=f;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;p=l,l=p.next,p.next=null,r.lastBaseUpdate=p,r.shared.pending=null}}while(!0);u===null&&(s=d),r.baseState=s,r.firstBaseUpdate=c,r.lastBaseUpdate=u,o===null&&(r.shared.lanes=0),Yi|=n,e.lanes=n,e.memoizedState=d}}function Gg(e,a){if(typeof e!="function")throw Error(E(191,e));e.call(a)}function Vg(e,a){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)Gg(t[e],a)}var Zi=Jt(null),ys=Jt(0);function qh(e,a){e=xi,ea(ys,e),ea(Zi,a),xi=e|a.baseLanes}function $d(){ea(ys,xi),ea(Zi,Zi.current)}function of(){xi=ys.current,Ta(Zi),Ta(ys)}var Ba=Jt(null),Na=null;function qi(e){var a=e.alternate;ea(Ma,Ma.current&1),ea(Ba,e),Na===null&&(a===null||Zi.current!==null||a.memoizedState!==null)&&(Na=e)}function ec(e){ea(Ma,Ma.current),ea(Ba,e),Na===null&&(Na=e)}function jg(e){e.tag===22?(ea(Ma,Ma.current),ea(Ba,e),Na===null&&(Na=e)):_i()}function _i(){ea(Ma,Ma.current),ea(Ba,Ba.current)}function rt(e){Ta(Ba),Na===e&&(Na=null),Ta(Ma)}var Ma=Jt(0);function Mn(e,a){ea(Ba,Ba.current),ea(Ma,a)}function nf(e){Ta(Ma),Ta(Ba),Na===e&&(Na=null)}function ws(e){for(var a=e;a!==null;){if(a.tag===13){var t=a.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Pc(t)||Rf(t)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var hi=0,xe=null,Ge=null,pa=null,Ls=!1,ho=!1,Lr=!1,Ss=0,En=0,mo=null,Ny=0;function na(){throw Error(E(321))}function lf(e,a){if(a===null)return!1;for(var t=0;t<a.length&&t<e.length;t++)if(!ct(e[t],a[t]))return!1;return!0}function sf(e,a,t,i,r,o){return hi=o,xe=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,pe.H=e===null||e.memoizedState===null?Lx:Sx,Lr=!1,o=t(i,r),Lr=!1,ho&&(o=Wg(a,t,i,r)),Xg(e),o}function Xg(e){pe.H=Cs;var a=Ge!==null&&Ge.next!==null;if(hi=0,pa=Ge=xe=null,Ls=!1,En=0,mo=null,a)throw Error(E(300));e===null||ma||(e=e.dependencies,e!==null&&vs(e)&&(ma=!0))}function Wg(e,a,t,i){xe=e;var r=0;do{if(ho&&(mo=null),En=0,ho=!1,25<=r)throw Error(E(301));if(r+=1,pa=Ge=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}pe.H=Gy,o=a(t,i)}while(ho);return o}function zy(){var e=pe.H,a=e.useState()[0];return a=typeof a.then=="function"?Xn(a):a,e=e.useState()[0],(Ge!==null?Ge.memoizedState:null)!==e&&(xe.flags|=1024),a}function uf(){var e=Ss!==0;return Ss=0,e}function df(e,a,t){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~t}function cf(e){if(Ls){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}Ls=!1}hi=0,pa=Ge=xe=null,ho=!1,En=Ss=0,mo=null}function qa(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pa===null?xe.memoizedState=pa=e:pa=pa.next=e,pa}function ua(){if(Ge===null){var e=xe.alternate;e=e!==null?e.memoizedState:null}else e=Ge.next;var a=pa===null?xe.memoizedState:pa.next;if(a!==null)pa=a,Ge=e;else{if(e===null)throw xe.alternate===null?Error(E(467)):Error(E(310));Ge=e,e={memoizedState:Ge.memoizedState,baseState:Ge.baseState,baseQueue:Ge.baseQueue,queue:Ge.queue,next:null},pa===null?xe.memoizedState=pa=e:pa=pa.next=e}return pa}function Ws(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xn(e){var a=En;return En+=1,mo===null&&(mo=[]),e=Ug(mo,e,a),a=xe,(pa===null?a.memoizedState:pa.next)===null&&(a=a.alternate,pe.H=a===null||a.memoizedState===null?Lx:Sx),e}function Qs(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Xn(e);if(e.$$typeof===x1)return;if(e.$$typeof===jt)return Da(e)}throw Error(E(438,String(e)))}function ff(e){var a=null,t=xe.updateQueue;if(t!==null&&(a=t.memoCache),a==null){var i=xe.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(a={data:i.data.map(function(r){return r.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),t===null&&(t=Ws(),xe.updateQueue=t),t.memoCache=a,t=a.data[a.index],t===void 0)for(t=a.data[a.index]=Array(e),i=0;i<e;i++)t[i]=g1;return a.index++,t}function mi(e,a){return typeof a=="function"?a(e):a}function Yl(e){var a=ua();return pf(a,Ge,e)}function pf(e,a,t){var i=e.queue;if(i===null)throw Error(E(311));i.lastRenderedReducer=t;var r=e.baseQueue,o=i.pending;if(o!==null){if(r!==null){var n=r.next;r.next=o.next,o.next=n}a.baseQueue=r=o,i.pending=null}if(o=e.baseState,r===null)e.memoizedState=o;else{a=r.next;var l=n=null,s=null,c=a,u=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(ke&d)===d:(hi&d)===d){var f=c.revertLane;if(f===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===yr&&(u=!0);else if((hi&f)===f){c=c.next,f===yr&&(u=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(l=s=d,n=o):s=s.next=d,xe.lanes|=f,Yi|=f;d=c.action,Lr&&t(o,d),o=c.hasEagerState?c.eagerState:t(o,d)}else f={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(l=s=f,n=o):s=s.next=f,xe.lanes|=d,Yi|=d;c=c.next}while(c!==null&&c!==a);if(s===null?n=o:s.next=l,!ct(o,e.memoizedState)&&(ma=!0,u&&(t=fo,t!==null)))throw t;e.memoizedState=o,e.baseState=n,e.baseQueue=s,i.lastRenderedState=o}return r===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function pd(e){var a=ua(),t=a.queue;if(t===null)throw Error(E(311));t.lastRenderedReducer=e;var i=t.dispatch,r=t.pending,o=a.memoizedState;if(r!==null){t.pending=null;var n=r=r.next;do o=e(o,n.action),n=n.next;while(n!==r);ct(o,a.memoizedState)||(ma=!0),a.memoizedState=o,a.baseQueue===null&&(a.baseState=o),t.lastRenderedState=o}return[o,i]}function Qg(e,a,t){var i=xe,r=ua(),o=ve;if(o){if(t===void 0)throw Error(E(407));t=t()}else t=a();var n=!ct((Ge||r).memoizedState,t);if(n&&(r.memoizedState=t,ma=!0),r=r.queue,hf(Yg.bind(null,i,r,e),[e]),e=r.getSnapshot!==a||n||pa!==null&&(pa.memoizedState.tag&1)!==0,Lo(e?9:8,{destroy:void 0},Kg.bind(null,i,r,t,a),null),e){if(i.flags|=2048,We===null)throw Error(E(349));o||(hi&127)!==0||Zg(i,a,t)}return t}function Zg(e,a,t){e.flags|=16384,e={getSnapshot:a,value:t},a=xe.updateQueue,a===null?(a=Ws(),xe.updateQueue=a,a.stores=[e]):(t=a.stores,t===null?a.stores=[e]:t.push(e))}function Kg(e,a,t,i){a.value=t,a.getSnapshot=i,Jg(a)&&$g(e)}function Yg(e,a,t){return t(function(){Jg(a)&&$g(e)})}function Jg(e){var a=e.getSnapshot;e=e.value;try{var t=a();return!ct(e,t)}catch{return!0}}function $g(e){var a=Dr(e,2);a!==null&&Wa(a,e,2)}function ac(e){var a=qa();if(typeof e=="function"){var t=e;if(e=t(),Lr){Ei(!0);try{t()}finally{Ei(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:mi,lastRenderedState:e},a}function ex(e,a,t,i){return e.baseState=t,pf(e,Ge,typeof i=="function"?i:mi)}function Fy(e,a,t,i,r){if(Ks(e))throw Error(E(485));if(e=a.action,e!==null){var o={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(n){o.listeners.push(n)}};pe.T!==null?t(!0):o.isTransition=!1,i(o),t=a.pending,t===null?(o.next=a.pending=o,ax(a,o)):(o.next=t.next,a.pending=t.next=o)}}function ax(e,a){var t=a.action,i=a.payload,r=e.state;if(a.isTransition){var o=pe.T,n={};n.types=o!==null?o.types:null,pe.T=n;try{var l=t(r,i),s=pe.S;s!==null&&s(n,l),_h(e,a,l)}catch(c){tc(e,a,c)}finally{o!==null&&n.types!==null&&(o.types=n.types),pe.T=o}}else try{o=t(r,i),_h(e,a,o)}catch(c){tc(e,a,c)}}function _h(e,a,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(i){Gh(e,a,i)},function(i){return tc(e,a,i)}):Gh(e,a,t)}function Gh(e,a,t){a.status="fulfilled",a.value=t,tx(a),e.state=t,a=e.pending,a!==null&&(t=a.next,t===a?e.pending=null:(t=t.next,a.next=t,ax(e,t)))}function tc(e,a,t){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do a.status="rejected",a.reason=t,tx(a),a=a.next;while(a!==i)}e.action=null}function tx(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function ix(e,a){return a}function Vh(e,a){if(ve){var t=We.formState;if(t!==null){e:{var i=xe;if(ve){if($e){a:{for(var r=$e,o=St;r.nodeType!==8;){if(!o){r=null;break a}if(r=Ct(r.nextSibling),r===null){r=null;break a}}o=r.data,r=o==="F!"||o==="F"?r:null}if(r){$e=Ct(r.nextSibling),i=r.data==="F!";break e}}Qi(i)}i=!1}i&&(a=t[0])}}return t=qa(),t.memoizedState=t.baseState=a,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ix,lastRenderedState:a},t.queue=i,t=bx.bind(null,xe,i),i.dispatch=t,i=ac(!1),o=vf.bind(null,xe,!1,i.queue),i=qa(),r={state:a,dispatch:null,action:e,pending:null},i.queue=r,t=Fy.bind(null,xe,r,o,t),r.dispatch=t,i.memoizedState=e,[a,t,!1]}function jh(e){var a=ua();return rx(a,Ge,e)}function rx(e,a,t){if(a=pf(e,a,ix)[0],e=Yl(mi)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var i=Xn(a)}catch(n){throw n===Po?Xs:n}else i=a;a=ua();var r=a.queue,o=r.dispatch;return t!==a.memoizedState&&(xe.flags|=2048,Lo(9,{destroy:void 0},Oy.bind(null,r,t),null)),[i,o,e]}function Oy(e,a){e.action=a}function Xh(e){var a=ua(),t=Ge;if(t!==null)return rx(a,t,e);ua(),a=a.memoizedState,t=ua();var i=t.queue.dispatch;return t.memoizedState=e,[a,i,!1]}function Lo(e,a,t,i){return e={tag:e,create:t,deps:i,inst:a,next:null},a=xe.updateQueue,a===null&&(a=Ws(),xe.updateQueue=a),t=a.lastEffect,t===null?a.lastEffect=e.next=e:(i=t.next,t.next=e,e.next=i,a.lastEffect=e),e}function ox(){return ua().memoizedState}function Jl(e,a,t,i){var r=qa();xe.flags|=e,r.memoizedState=Lo(1|a,{destroy:void 0},t,i===void 0?null:i)}function Zs(e,a,t,i){var r=ua();i=i===void 0?null:i;var o=r.memoizedState.inst;Ge!==null&&i!==null&&lf(i,Ge.memoizedState.deps)?r.memoizedState=Lo(a,o,t,i):(xe.flags|=e,r.memoizedState=Lo(1|a,o,t,i))}function Wh(e,a){Jl(8390656,8,e,a)}function hf(e,a){Zs(2048,8,e,a)}function Hy(e){xe.flags|=4;var a=xe.updateQueue;if(a===null)a=Ws(),xe.updateQueue=a,a.events=[e];else{var t=a.events;t===null?a.events=[e]:t.push(e)}}function nx(e){var a=ua().memoizedState;return Hy({ref:a,nextImpl:e}),function(){if((Be&2)!==0)throw Error(E(440));return a.impl.apply(void 0,arguments)}}function lx(e,a){return Zs(4,2,e,a)}function sx(e,a){return Zs(4,4,e,a)}function ux(e,a){if(typeof a=="function"){e=e();var t=a(e);return function(){typeof t=="function"?t():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function dx(e,a,t){t=t!=null?t.concat([e]):null,Zs(4,4,ux.bind(null,a,e),t)}function mf(){}function cx(e,a){var t=ua();a=a===void 0?null:a;var i=t.memoizedState;return a!==null&&lf(a,i[1])?i[0]:(t.memoizedState=[e,a],e)}function fx(e,a){var t=ua();a=a===void 0?null:a;var i=t.memoizedState;if(a!==null&&lf(a,i[1]))return i[0];if(i=e(),Lr){Ei(!0);try{e()}finally{Ei(!1)}}return t.memoizedState=[i,a],i}function gf(e,a,t){return t===void 0||(hi&1073741824)!==0&&(ke&261930)===0?e.memoizedState=a:(e.memoizedState=t,e=rv(),xe.lanes|=e,Yi|=e,t)}function px(e,a,t,i){return ct(t,a)?t:Zi.current!==null?(e=gf(e,t,i),ct(e,a)||(ma=!0),e):(hi&106)===0||(hi&1073741824)!==0&&(ke&261930)===0?(ma=!0,e.memoizedState=t):(e=rv(),xe.lanes|=e,Yi|=e,a)}function hx(e,a,t,i,r){var o=Re.p;Re.p=o!==0&&8>o?o:8;var n=pe.T,l={};l.types=n!==null?n.types:null,pe.T=l,vf(e,!1,a,t);try{var s=r(),c=pe.S;if(c!==null&&c(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var u=Py(s,i);xn(e,a,u,dt(e))}else xn(e,a,i,dt(e))}catch(d){xn(e,a,{then:function(){},status:"rejected",reason:d},dt())}finally{Re.p=o,n!==null&&l.types!==null&&(n.types=l.types),pe.T=n}}function Uy(){}function ic(e,a,t,i){if(e.tag!==5)throw Error(E(476));var r=mx(e).queue;hx(e,r,a,fr,t===null?Uy:function(){return gx(e),t(i)})}function mx(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:fr,baseState:fr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:mi,lastRenderedState:fr},next:null};var t={};return a.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:mi,lastRenderedState:t},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function gx(e){var a=mx(e);a.next===null&&(a=e.alternate.memoizedState),xn(e,a.next.queue,{},dt())}function xf(){return Da(To)}function xx(){return ua().memoizedState}function vx(){return ua().memoizedState}function qy(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var t=dt();e=Hi(t);var i=Ui(a,e,t);i!==null&&(Wa(i,a,t),hn(i,a,t)),a={cache:ef()},e.payload=a;return}a=a.return}}function _y(e,a,t){var i=dt();t={lane:i,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Ks(e)?yx(a,t):(t=Yc(e,a,t,i),t!==null&&(Wa(t,e,i),wx(t,a,i)))}function bx(e,a,t){var i=dt();xn(e,a,t,i)}function xn(e,a,t,i){var r={lane:i,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ks(e))yx(a,r);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=a.lastRenderedReducer,o!==null))try{var n=a.lastRenderedState,l=o(n,t);if(r.hasEagerState=!0,r.eagerState=l,ct(l,n))return Vs(e,a,r,0),We===null&&Gs(),!1}catch{}finally{}if(t=Yc(e,a,r,i),t!==null)return Wa(t,e,i),wx(t,a,i),!0}return!1}function vf(e,a,t,i){if(i={lane:2,revertLane:Tf(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Ks(e)){if(a)throw Error(E(479))}else a=Yc(e,t,i,2),a!==null&&Wa(a,e,2)}function Ks(e){var a=e.alternate;return e===xe||a!==null&&a===xe}function yx(e,a){ho=Ls=!0;var t=e.pending;t===null?a.next=a:(a.next=t.next,t.next=a),e.pending=a}function wx(e,a,t){if((t&4194048)!==0){var i=a.lanes;i&=e.pendingLanes,t|=i,a.lanes=t,og(e,t)}}var Cs={readContext:Da,use:Qs,useCallback:na,useContext:na,useEffect:na,useImperativeHandle:na,useLayoutEffect:na,useInsertionEffect:na,useMemo:na,useReducer:na,useRef:na,useState:na,useDebugValue:na,useDeferredValue:na,useTransition:na,useSyncExternalStore:na,useId:na,useHostTransitionStatus:na,useFormState:na,useActionState:na,useOptimistic:na,useMemoCache:na,useCacheRefresh:na,useEffectEvent:na},Lx={readContext:Da,use:Qs,useCallback:function(e,a){return qa().memoizedState=[e,a===void 0?null:a],e},useContext:Da,useEffect:Wh,useImperativeHandle:function(e,a,t){t=t!=null?t.concat([e]):null,Jl(4194308,4,ux.bind(null,a,e),t)},useLayoutEffect:function(e,a){return Jl(4194308,4,e,a)},useInsertionEffect:function(e,a){Jl(4,2,e,a)},useMemo:function(e,a){var t=qa();a=a===void 0?null:a;var i=e();if(Lr){Ei(!0);try{e()}finally{Ei(!1)}}return t.memoizedState=[i,a],i},useReducer:function(e,a,t){var i=qa();if(t!==void 0){var r=t(a);if(Lr){Ei(!0);try{t(a)}finally{Ei(!1)}}}else r=a;return i.memoizedState=i.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},i.queue=e,e=e.dispatch=_y.bind(null,xe,e),[i.memoizedState,e]},useRef:function(e){var a=qa();return e={current:e},a.memoizedState=e},useState:function(e){e=ac(e);var a=e.queue,t=bx.bind(null,xe,a);return a.dispatch=t,[e.memoizedState,t]},useDebugValue:mf,useDeferredValue:function(e,a){var t=qa();return gf(t,e,a)},useTransition:function(){var e=ac(!1);return e=hx.bind(null,xe,e.queue,!0,!1),qa().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,t){var i=xe,r=qa();if(ve){if(t===void 0)throw Error(E(407));t=t()}else{if(t=a(),We===null)throw Error(E(349));(ke&127)!==0||Zg(i,a,t)}r.memoizedState=t;var o={value:t,getSnapshot:a};return r.queue=o,Wh(Yg.bind(null,i,o,e),[e]),i.flags|=2048,Lo(9,{destroy:void 0},Kg.bind(null,i,o,t,a),null),t},useId:function(){var e=qa(),a=We.identifierPrefix;if(ve){var t=Qt,i=Wt;t=(i&~(1<<32-ut(i)-1)).toString(32)+t,a="_"+a+"R_"+t,t=Ss++,0<t&&(a+="H"+t.toString(32)),a+="_"}else t=Ny++,a="_"+a+"r_"+t.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:xf,useFormState:Vh,useActionState:Vh,useOptimistic:function(e){var a=qa();a.memoizedState=a.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=t,a=vf.bind(null,xe,!0,t),t.dispatch=a,[e,a]},useMemoCache:ff,useCacheRefresh:function(){return qa().memoizedState=qy.bind(null,xe)},useEffectEvent:function(e){var a=qa(),t={impl:e};return a.memoizedState=t,function(){if((Be&2)!==0)throw Error(E(440));return t.impl.apply(void 0,arguments)}}},Sx={readContext:Da,use:Qs,useCallback:cx,useContext:Da,useEffect:hf,useImperativeHandle:dx,useInsertionEffect:lx,useLayoutEffect:sx,useMemo:fx,useReducer:Yl,useRef:ox,useState:function(){return Yl(mi)},useDebugValue:mf,useDeferredValue:function(e,a){var t=ua();return px(t,Ge.memoizedState,e,a)},useTransition:function(){var e=Yl(mi)[0],a=ua().memoizedState;return[typeof e=="boolean"?e:Xn(e),a]},useSyncExternalStore:Qg,useId:xx,useHostTransitionStatus:xf,useFormState:jh,useActionState:jh,useOptimistic:function(e,a){var t=ua();return ex(t,Ge,e,a)},useMemoCache:ff,useCacheRefresh:vx,useEffectEvent:nx},Gy={readContext:Da,use:Qs,useCallback:cx,useContext:Da,useEffect:hf,useImperativeHandle:dx,useInsertionEffect:lx,useLayoutEffect:sx,useMemo:fx,useReducer:pd,useRef:ox,useState:function(){return pd(mi)},useDebugValue:mf,useDeferredValue:function(e,a){var t=ua();return Ge===null?gf(t,e,a):px(t,Ge.memoizedState,e,a)},useTransition:function(){var e=pd(mi)[0],a=ua().memoizedState;return[typeof e=="boolean"?e:Xn(e),a]},useSyncExternalStore:Qg,useId:xx,useHostTransitionStatus:xf,useFormState:Xh,useActionState:Xh,useOptimistic:function(e,a){var t=ua();return Ge!==null?ex(t,Ge,e,a):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:ff,useCacheRefresh:vx,useEffectEvent:nx};function hd(e,a,t,i){a=e.memoizedState,t=t(i,a),t=t==null?a:Qe({},a,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var rc={enqueueSetState:function(e,a,t){e=e._reactInternals;var i=dt(),r=Hi(i);r.payload=a,t!=null&&(r.callback=t),a=Ui(e,r,i),a!==null&&(Wa(a,e,i),hn(a,e,i))},enqueueReplaceState:function(e,a,t){e=e._reactInternals;var i=dt(),r=Hi(i);r.tag=1,r.payload=a,t!=null&&(r.callback=t),a=Ui(e,r,i),a!==null&&(Wa(a,e,i),hn(a,e,i))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var t=dt(),i=Hi(t);i.tag=2,a!=null&&(i.callback=a),a=Ui(e,i,t),a!==null&&(Wa(a,e,t),hn(a,e,t))}};function Qh(e,a,t,i,r,o,n){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,o,n):a.prototype&&a.prototype.isPureReactComponent?!In(t,i)||!In(r,o):!0}function Zh(e,a,t,i){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(t,i),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(t,i),a.state!==e&&rc.enqueueReplaceState(a,a.state,null)}function Sr(e,a){var t=a;if("ref"in a){t={};for(var i in a)i!=="ref"&&(t[i]=a[i])}if(e=e.defaultProps){t===a&&(t=Qe({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function Cx(e){hs(e)}function kx(e){console.error(e)}function Ix(e){hs(e)}function ks(e,a){try{var t=e.onUncaughtError;t(a.value,{componentStack:a.stack})}catch(i){setTimeout(function(){throw i})}}function Kh(e,a,t){try{var i=e.onCaughtError;i(t.value,{componentStack:t.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function oc(e,a,t){return t=Hi(t),t.tag=3,t.payload={element:null},t.callback=function(){ks(e,a)},t}function Ax(e){return e=Hi(e),e.tag=3,e}function Dx(e,a,t,i){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var o=i.value;e.payload=function(){return r(o)},e.callback=function(){Kh(a,t,i)}}var n=t.stateNode;n!==null&&typeof n.componentDidCatch=="function"&&(e.callback=function(){Kh(a,t,i),typeof r!="function"&&(Gi===null?Gi=new Set([this]):Gi.add(this));var l=i.stack;this.componentDidCatch(i.value,{componentStack:l!==null?l:""})})}function Vy(e,a,t,i,r){if(t.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(a=t.alternate,a!==null&&vr(a,t,r,!0),t=Ba.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Na===null?Rs():t.alternate===null&&la===0&&(la=3),t.flags&=-257,t.flags|=65536,t.lanes=r,i===bs?t.flags|=16384:(a=t.updateQueue,a===null?t.updateQueue=new Set([i]):a.add(i),wd(e,i,r)),!1;case 22:return t.flags|=65536,i===bs?t.flags|=16384:(a=t.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([i])},t.updateQueue=a):(t=a.retryQueue,t===null?a.retryQueue=new Set([i]):t.add(i)),wd(e,i,r)),!1}throw Error(E(435,t.tag))}return wd(e,i,r),Rs(),!1}if(ve)return a=Ba.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=r,i!==Wd&&(e=Error(E(422),{cause:i}),Dn(Lt(e,t)))):(i!==Wd&&(a=Error(E(423),{cause:i}),Dn(Lt(a,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,i=Lt(i,t),r=oc(e.stateNode,i,r),fd(e,r),la!==4&&(la=2)),!1;var o=Error(E(520),{cause:i});if(o=Lt(o,t),wn===null?wn=[o]:wn.push(o),la!==4&&(la=2),a===null)return!0;i=Lt(i,t),t=a;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=oc(t.stateNode,i,e),fd(t,e),!1;case 1:if(a=t.type,o=t.stateNode,(t.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(Gi===null||!Gi.has(o))))return t.flags|=65536,r&=-r,t.lanes|=r,r=Ax(r),Dx(r,e,t,i),fd(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var bf=Error(E(461)),ma=!1;function xa(e,a,t,i){a.child=e===null?_g(a,null,t,i):wr(a,e.child,t,i)}function Yh(e,a,t,i,r){t=t.render;var o=a.ref;if("ref"in i){var n={};for(var l in i)l!=="ref"&&(n[l]=i[l])}else n=i;return br(a),i=sf(e,a,t,n,o,r),l=uf(),e!==null&&!ma?(df(e,a,r),gi(e,a,r)):(ve&&l&&js(a),a.flags|=1,xa(e,a,i,r),a.child)}function Jh(e,a,t,i,r){if(e===null){var o=t.type;return typeof o=="function"&&!Jc(o)&&o.defaultProps===void 0&&t.compare===null?(a.tag=15,a.type=o,Tx(e,a,o,i,r)):(e=Ql(t.type,null,i,a,a.mode,r),e.ref=a.ref,e.return=a,a.child=e)}if(o=e.child,!wf(e,r)){var n=o.memoizedProps;if(t=t.compare,t=t!==null?t:In,t(n,i)&&e.ref===a.ref)return gi(e,a,r)}return a.flags|=1,e=di(o,i),e.ref=a.ref,e.return=a,a.child=e}function Tx(e,a,t,i,r){if(e!==null){var o=e.memoizedProps;if(In(o,i)&&e.ref===a.ref)if(ma=!1,a.pendingProps=i=o,wf(e,r))(e.flags&131072)!==0&&(ma=!0);else return a.lanes=e.lanes,gi(e,a,r)}return nc(e,a,t,i,r)}function Mx(e,a,t,i){var r=i.children,o=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((a.flags&128)!==0){if(o=o!==null?o.baseLanes|t:t,e!==null){for(i=a.child=e.child,r=0;i!==null;)r=r|i.lanes|i.childLanes,i=i.sibling;i=r&~o}else i=0,a.child=null;return $h(e,a,o,t,i)}if((t&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&Kl(a,o!==null?o.cachePool:null),o!==null?qh(a,o):$d(),jg(a);else return i=a.lanes=536870912,$h(e,a,o!==null?o.baseLanes|t:t,t,i)}else o!==null?(Kl(a,o.cachePool),qh(a,o),_i(),a.memoizedState=null):(e!==null&&Kl(a,null),$d(),_i());return xa(e,a,r,t),a.child}function vn(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function $h(e,a,t,i,r){var o=af();return o=o===null?null:{parent:ha._currentValue,pool:o},a.memoizedState={baseLanes:t,cachePool:o},e!==null&&Kl(a,null),$d(),jg(a),e!==null&&vr(e,a,i,!0),a.childLanes=r,null}function $l(e,a){return a=Ys({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function em(e,a,t){return wr(a,e.child,null,t),e=$l(a,a.pendingProps),e.flags|=2,rt(a),a.memoizedState=null,e}function jy(e,a,t){var i=a.pendingProps,r=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(ve){if(i.mode==="hidden")return e=$l(a,i),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},vn(null,e);if(ec(a),(e=$e)?(e=Mv(e,St),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Wi!==null?{id:Wt,overflow:Qt}:null,retryLane:536870912,hydrationErrors:null},t=Ng(e),t.return=a,a.child=t,ka=a,$e=null)):e=null,e===null)throw Qi(a);return a.lanes=536870912,null}return $l(a,i)}var o=e.memoizedState;if(o!==null){var n=o.dehydrated;if(ec(a),r)if(a.flags&256)a.flags&=-257,a=em(e,a,t);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(E(558));else if(ma||vr(e,a,t,!1),r=(t&e.childLanes)!==0,ma||r){if(Zi.current===null){if(i=We,i!==null&&(n=ng(i,t),n!==0&&n!==o.retryLane))throw o.retryLane=n,Dr(e,n),Wa(i,e,n),bf;Rs()}a=em(e,a,t)}else e=o.treeContext,$e=Ct(n.nextSibling),ka=a,ve=!0,Oi=null,St=!1,e!==null&&Fg(a,e),a=$l(a,i),a.flags|=134221824;return a}return e=di(e.child,{mode:i.mode,children:i.children}),e.ref=a.ref,a.child=e,e.return=a,e}function Wr(e,a){var t=a.ref;if(t===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(E(284));(e===null||e.ref!==t)&&(a.flags|=4194816)}}function nc(e,a,t,i,r){return br(a),t=sf(e,a,t,i,void 0,r),i=uf(),e!==null&&!ma?(df(e,a,r),gi(e,a,r)):(ve&&i&&js(a),a.flags|=1,xa(e,a,t,r),a.child)}function am(e,a,t,i,r,o){return br(a),a.updateQueue=null,t=Wg(a,i,t,r),Xg(e),i=uf(),e!==null&&!ma?(df(e,a,o),gi(e,a,o)):(ve&&i&&js(a),a.flags|=1,xa(e,a,t,o),a.child)}function tm(e,a,t,i,r){if(br(a),a.stateNode===null){var o=ro,n=t.contextType;typeof n=="object"&&n!==null&&(o=Da(n)),o=new t(i,o),a.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=rc,a.stateNode=o,o._reactInternals=a,o=a.stateNode,o.props=i,o.state=a.memoizedState,o.refs={},rf(a),n=t.contextType,o.context=typeof n=="object"&&n!==null?Da(n):ro,o.state=a.memoizedState,n=t.getDerivedStateFromProps,typeof n=="function"&&(hd(a,t,n,i),o.state=a.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(n=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),n!==o.state&&rc.enqueueReplaceState(o,o.state,null),gn(a,i,o,r),mn(),o.state=a.memoizedState),typeof o.componentDidMount=="function"&&(a.flags|=4194308),i=!0}else if(e===null){o=a.stateNode;var l=a.memoizedProps,s=Sr(t,l);o.props=s;var c=o.context,u=t.contextType;n=ro,typeof u=="object"&&u!==null&&(n=Da(u));var d=t.getDerivedStateFromProps;u=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function",l=a.pendingProps!==l,u||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l||c!==n)&&Zh(a,o,i,n),Ti=!1;var f=a.memoizedState;o.state=f,gn(a,i,o,r),mn(),c=a.memoizedState,l||f!==c||Ti?(typeof d=="function"&&(hd(a,t,d,i),c=a.memoizedState),(s=Ti||Qh(a,t,s,i,f,c,n))?(u||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(a.flags|=4194308)):(typeof o.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=i,a.memoizedState=c),o.props=i,o.state=c,o.context=n,i=s):(typeof o.componentDidMount=="function"&&(a.flags|=4194308),i=!1)}else{o=a.stateNode,Yd(e,a),n=a.memoizedProps,u=Sr(t,n),o.props=u,d=a.pendingProps,f=o.context,c=t.contextType,s=ro,typeof c=="object"&&c!==null&&(s=Da(c)),l=t.getDerivedStateFromProps,(c=typeof l=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(n!==d||f!==s)&&Zh(a,o,i,s),Ti=!1,f=a.memoizedState,o.state=f,gn(a,i,o,r),mn();var p=a.memoizedState;n!==d||f!==p||Ti||e!==null&&e.dependencies!==null&&vs(e.dependencies)?(typeof l=="function"&&(hd(a,t,l,i),p=a.memoizedState),(u=Ti||Qh(a,t,u,i,f,p,s)||e!==null&&e.dependencies!==null&&vs(e.dependencies))?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,p,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,p,s)),typeof o.componentDidUpdate=="function"&&(a.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof o.componentDidUpdate!="function"||n===e.memoizedProps&&f===e.memoizedState||(a.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||n===e.memoizedProps&&f===e.memoizedState||(a.flags|=1024),a.memoizedProps=i,a.memoizedState=p),o.props=i,o.state=p,o.context=s,i=u):(typeof o.componentDidUpdate!="function"||n===e.memoizedProps&&f===e.memoizedState||(a.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||n===e.memoizedProps&&f===e.memoizedState||(a.flags|=1024),i=!1)}return o=i,Wr(e,a),i=(a.flags&128)!==0,o||i?(o=a.stateNode,t=i&&typeof t.getDerivedStateFromError!="function"?null:o.render(),a.flags|=1,e!==null&&i?(a.child=wr(a,e.child,null,r),a.child=wr(a,null,t,r)):xa(e,a,t,r),a.memoizedState=o.state,e=a.child):e=gi(e,a,r),e}function im(e,a,t,i){return xr(),a.flags|=256,xa(e,a,t,i),a.child}var lc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sc(e){return{baseLanes:e,cachePool:Hg()}}function uc(e,a,t){return e=e!==null?e.childLanes&~t:0,a&&(e|=nt),e}function Ex(e,a,t){var i=a.pendingProps,r=!1,o=(a.flags&128)!==0,n;if((n=o)||(n=e!==null&&e.memoizedState===null?!1:(Ma.current&2)!==0),n&&(r=!0,a.flags&=-129),n=(a.flags&32)!==0,a.flags&=-33,e===null){if(ve){if(r?qi(a):_i(),(e=$e)?(e=Mv(e,St),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Wi!==null?{id:Wt,overflow:Qt}:null,retryLane:536870912,hydrationErrors:null},t=Ng(e),t.return=a,a.child=t,ka=a,$e=null)):e=null,e===null)throw Qi(a);return Rf(e)?a.lanes=32:a.lanes=536870912,null}return o=i.children,i=i.fallback,r?(_i(),r=a.mode,o=Ys({mode:"hidden",children:o},r),i=pr(i,r,t,null),o.return=a,i.return=a,o.sibling=i,a.child=o,i=a.child,i.memoizedState=sc(t),i.childLanes=uc(e,n,t),a.memoizedState=lc,vn(null,i)):(qi(a),yf(a,o))}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(s!==null)return Xy(e,a,o,n,i,s,l,t)}return r?(_i(),r=i.fallback,o=a.mode,l=e.child,s=l.sibling,i=di(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&1206910976,s!==null?r=di(s,r):(r=pr(r,o,t,null),r.flags|=2),r.return=a,i.return=a,i.sibling=r,a.child=i,vn(null,i),i=a.child,r=e.child.memoizedState,r===null?r=sc(t):(o=r.cachePool,o!==null?(l=ha._currentValue,o=o.parent!==l?{parent:l,pool:l}:o):o=Hg(),r={baseLanes:r.baseLanes|t,cachePool:o}),i.memoizedState=r,i.childLanes=uc(e,n,t),a.memoizedState=lc,vn(e.child,i)):(qi(a),t=e.child,e=t.sibling,t=di(t,{mode:"visible",children:i.children}),t.return=a,t.sibling=null,e!==null&&(n=a.deletions,n===null?(a.deletions=[e],a.flags|=16):n.push(e)),a.child=t,a.memoizedState=null,t)}function yf(e,a){return a=Ys({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function Ys(e,a){return e=Xa(22,e,null,a),e.lanes=0,e}function Pl(e,a,t){return wr(a,e.child,null,t),e=yf(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function Xy(e,a,t,i,r,o,n,l){if(t)return a.flags&256?(qi(a),a.flags&=-257,Pl(e,a,l)):a.memoizedState!==null?(_i(),a.child=e.child,a.flags|=128,null):(_i(),o=r.fallback,n=a.mode,r=Ys({mode:"visible",children:r.children},n),o=pr(o,n,l,null),o.flags|=2,r.return=a,o.return=a,r.sibling=o,a.child=r,wr(a,e.child,null,l),r=a.child,r.memoizedState=sc(l),r.childLanes=uc(e,i,l),a.memoizedState=lc,vn(null,r));if(qi(a),Rf(o)){if(i=o.nextSibling&&o.nextSibling.dataset,i)var s=i.dgst;return i=s,i!==""&&(r=Error(E(419)),r.stack="",r.digest=i,Dn({value:r,source:null,stack:null})),Pl(e,a,l)}if(ma||vr(e,a,l,!1),i=(l&e.childLanes)!==0,ma||i){if(Zi.current!==null)return Pl(e,a,l);if(i=We,i!==null&&(r=ng(i,l),r!==0&&r!==n.retryLane))throw n.retryLane=r,Dr(e,r),Wa(i,e,r),bf;return Pc(o)||Rs(),Pl(e,a,l)}return Pc(o)?(a.flags|=192,a.child=e.child,null):(e=n.treeContext,$e=Ct(o.nextSibling),ka=a,ve=!0,Oi=null,St=!1,e!==null&&Fg(a,e),a=yf(a,r.children),a.flags|=134221824,a)}function rm(e,a,t){e.lanes|=a;var i=e.alternate;i!==null&&(i.lanes|=a),Zl(e.return,a,t)}function om(e){for(var a=null;e!==null;){var t=e.alternate;t!==null&&ws(t)===null&&(a=e),e=e.sibling}return a}function Nl(e,a,t,i,r,o){var n=e.memoizedState;n===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r,treeForkCount:o}:(n.isBackwards=a,n.rendering=null,n.renderingStartTime=0,n.last=i,n.tail=t,n.tailMode=r,n.treeForkCount=o)}function md(e){var a=e.child;for(e.child=null;a!==null;){var t=a.sibling;a.sibling=e.child,e.child=a,a=t}}function dc(e,a,t){var i=a.pendingProps,r=i.revealOrder,o=i.tail;i=i.children;var n=Ma.current;if(a.flags&128)return Mn(a,n),null;var l=(n&2)!==0;if(l?(n=n&1|2,a.flags|=128):n&=1,Mn(a,n),r==="backwards"&&e!==null?(md(e),xa(e,a,i,t),md(e)):xa(e,a,i,t),i=ve?An:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&rm(e,t,a);else if(e.tag===19)rm(e,t,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=om(a.child),t===null?(r=a.child,a.child=null):(r=t.sibling,t.sibling=null,md(a)),Nl(a,!0,r,null,o,i);break;case"unstable_legacy-backwards":for(t=null,r=a.child,a.child=null;r!==null;){if(e=r.alternate,e!==null&&ws(e)===null){a.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}Nl(a,!0,t,null,o,i);break;case"together":Nl(a,!1,null,null,void 0,i);break;case"independent":a.memoizedState=null;break;default:t=om(a.child),t===null?(r=a.child,a.child=null):(r=t.sibling,t.sibling=null),Nl(a,!1,r,t,o,i)}return a.child}function nm(e,a,t){var i=a.pendingProps;return Ri(a,a.type,i.value),xa(e,a,i.children,t),a.child}function gi(e,a,t){if(e!==null&&(a.dependencies=e.dependencies),Yi|=a.lanes,(t&a.childLanes)===0)if(e!==null){if(vr(e,a,t,!1),(t&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(E(153));if(a.child!==null){for(e=a.child,t=di(e,e.pendingProps),a.child=t,t.return=a;e.sibling!==null;)e=e.sibling,t=t.sibling=di(e,e.pendingProps),t.return=a;t.sibling=null}return a.child}function wf(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&vs(e)))}function Wy(e,a,t){switch(a.tag){case 3:ds(a,a.stateNode.containerInfo),Ri(a,ha,e.memoizedState.cache),xr();break;case 27:case 5:Fd(a);break;case 4:ds(a,a.stateNode.containerInfo);break;case 10:Ri(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,ec(a),null;break;case 13:var i=a.memoizedState;if(i!==null){if(i.dehydrated!==null)return qi(a),a.flags|=128,null;i=vr(e,a,t,!1);var r=a.child.childLanes;return i||(t&r)!==0?Ex(e,a,t):(qi(a),e=gi(e,a,t),e!==null?e.sibling:null)}qi(a);break;case 19:if(a.flags&128)return dc(e,a,t);if(r=(e.flags&128)!==0,i=(t&a.childLanes)!==0,i||(vr(e,a,t,!1),i=(t&a.childLanes)!==0),r){if(i)return dc(e,a,t);a.flags|=128}if(r=a.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Mn(a,Ma.current),i)break;return null;case 22:return a.lanes=0,Mx(e,a,t,a.pendingProps);case 24:Ri(a,ha,e.memoizedState.cache)}return gi(e,a,t)}function Bx(e,a,t){if(e!==null)if(e.memoizedProps!==a.pendingProps)ma=!0;else{if(!wf(e,t)&&(a.flags&128)===0)return ma=!1,Wy(e,a,t);ma=(e.flags&131072)!==0}else ma=!1,ve&&(a.flags&1048576)!==0&&zg(a,An,a.index);switch(a.lanes=0,a.tag){case 16:e:{var i=a.pendingProps;if(e=sr(a.elementType),a.type=e,typeof e=="function")Jc(e)?(i=Sr(e,i),a.tag=1,a=tm(null,a,e,i,t)):(a.tag=0,a=nc(null,a,e,i,t));else{if(e!=null){var r=e.$$typeof;if(r===Hc){a.tag=11,a=Yh(null,a,e,i,t);break e}else if(r===Uc){a.tag=14,a=Jh(null,a,e,i,t);break e}else if(r===jt){a.tag=10,a.type=e,a=nm(null,a,t);break e}}throw a=Nd(e)||e,Error(E(306,a,""))}}return a;case 0:return nc(e,a,a.type,a.pendingProps,t);case 1:return i=a.type,r=Sr(i,a.pendingProps),tm(e,a,i,r,t);case 3:e:{if(ds(a,a.stateNode.containerInfo),e===null)throw Error(E(387));i=a.pendingProps;var o=a.memoizedState;r=o.element,Yd(e,a),gn(a,i,null,t);var n=a.memoizedState;if(i=n.cache,Ri(a,ha,i),i!==o.cache&&Zd(a,[ha],t,!0),mn(),i=n.element,o.isDehydrated)if(o={element:i,isDehydrated:!1,cache:n.cache},a.updateQueue.baseState=o,a.memoizedState=o,a.flags&256){a=im(e,a,i,t);break e}else if(i!==r){r=Lt(Error(E(424)),a),Dn(r),a=im(e,a,i,t);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for($e=Ct(e.firstChild),ka=a,ve=!0,Oi=null,St=!0,t=_g(a,null,i,t),a.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(xr(),i===r){a=gi(e,a,t);break e}xa(e,a,i,t)}a=a.child}return a;case 26:return Wr(e,a),e===null?(t=Rm(a.type,null,a.pendingProps,null))?a.memoizedState=t:ve||(a.stateNode=wv(a.type,a.pendingProps,Fi.current,a)):a.memoizedState=Rm(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return Fd(a),e===null&&ve&&(i=a.stateNode=Ev(a.type,a.pendingProps,Fi.current),ka=a,St=!0,r=$e,$i(a.type)?(Nc=r,$e=Ct(i.firstChild)):$e=r),xa(e,a,a.pendingProps.children,t),Wr(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&ve&&((r=i=$e)&&(i=Hw(i,a.type,a.pendingProps,St),i!==null?(a.stateNode=i,ka=a,$e=Ct(i.firstChild),St=!1,r=!0):r=!1),r||Qi(a)),Fd(a),r=a.type,o=a.pendingProps,n=e!==null?e.memoizedProps:null,i=o.children,Ec(r,o)?i=null:n!==null&&Ec(r,n)&&(a.flags|=32),a.memoizedState!==null&&(r=sf(e,a,zy,null,null,t),To._currentValue=r),Wr(e,a),xa(e,a,i,t),a.child;case 6:return e===null&&ve&&((e=t=$e)&&(t=Uw(t,a.pendingProps,St),t!==null?(a.stateNode=t,ka=a,$e=null,e=!0):e=!1),e||Qi(a)),null;case 13:return Ex(e,a,t);case 4:return ds(a,a.stateNode.containerInfo),i=a.pendingProps,e===null?a.child=wr(a,null,i,t):xa(e,a,i,t),a.child;case 11:return Yh(e,a,a.type,a.pendingProps,t);case 7:return i=a.pendingProps,Wr(e,a),xa(e,a,i,t),a.child;case 8:return xa(e,a,a.pendingProps.children,t),a.child;case 12:return xa(e,a,a.pendingProps.children,t),a.child;case 10:return nm(e,a,t);case 9:return r=a.type._context,i=a.pendingProps.children,br(a),r=Da(r),i=i(r),a.flags|=1,xa(e,a,i,t),a.child;case 14:return Jh(e,a,a.type,a.pendingProps,t);case 15:return Tx(e,a,a.type,a.pendingProps,t);case 19:return dc(e,a,t);case 31:return jy(e,a,t);case 22:return Mx(e,a,t,a.pendingProps);case 24:return br(a),i=Da(ha),e===null?(r=af(),r===null&&(r=We,o=ef(),r.pooledCache=o,o.refCount++,o!==null&&(r.pooledCacheLanes|=t),r=o),a.memoizedState={parent:i,cache:r},rf(a),Ri(a,ha,r)):((e.lanes&t)!==0&&(Yd(e,a),gn(a,null,null,t),mn()),r=e.memoizedState,o=a.memoizedState,r.parent!==i?(r={parent:i,cache:i},a.memoizedState=r,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=r),Ri(a,ha,i)):(i=o.cache,Ri(a,ha,i),i!==r.cache&&Zd(a,[ha],t,!0))),xa(e,a,a.pendingProps.children,t),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=a.pendingProps,i.name!=null&&i.name!=="auto"?a.flags|=e===null?18882560:18874368:ve&&js(a),e!==null&&e.memoizedProps.name!==i.name?a.flags|=4194816:Wr(e,a),xa(e,a,i.children,t),a.child;case 29:throw a.pendingProps}throw Error(E(156,a.tag))}function li(e){e.flags|=4}function gd(e,a,t,i,r){var o;if((o=(e.mode&32)!==0)&&(o=t===null?zm(a,i):zm(a,i)&&(i.src!==t.src||i.srcSet!==t.srcSet)),o){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(lv())e.flags|=8192;else throw mr=bs,tf}else e.flags&=-16777217}function lm(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Nv(a))if(lv())e.flags|=8192;else throw mr=bs,tf}function zl(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?ig():536870912,e.lanes|=a,So|=a)}function en(e,a){if(!ve)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(a=e.tail,t=null;a!==null;)a.alternate!==null&&(t=a),a=a.sibling;t===null?e.tail=null:t.sibling=null}}function Je(e){var a=e.alternate!==null&&e.alternate.child===e.child,t=0,i=0;if(a)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&1206910976,i|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=i,e.childLanes=t,a}function Qy(e,a,t){var i=a.pendingProps;switch($c(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(a),null;case 1:return Je(a),null;case 3:return t=a.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),a.memoizedState.cache!==i&&(a.flags|=2048),ci(ha),bo(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(jr(a)?li(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,cd())),Je(a),null;case 26:var r=a.type,o=a.memoizedState;return e===null?(li(a),o!==null?(Je(a),lm(a,o)):(Je(a),gd(a,r,null,i,t))):o?o!==e.memoizedState?(li(a),Je(a),lm(a,o)):(Je(a),a.flags&=-16777217):(e=e.memoizedProps,e!==i&&li(a),Je(a),gd(a,r,e,i,t)),null;case 27:if(cs(a),t=Fi.current,r=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==i&&li(a);else{if(!i){if(a.stateNode===null)throw Error(E(166));return Je(a),a.subtreeFlags&=-33554433,null}e=Zt.current,jr(a)?Ph(a,e):(e=Ev(r,i,t),a.stateNode=e,li(a))}return Je(a),a.subtreeFlags&=-33554433,null;case 5:if(cs(a),r=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==i&&li(a);else{if(!i){if(a.stateNode===null)throw Error(E(166));return Je(a),a.subtreeFlags&=-33554433,null}if(o=Zt.current,jr(a))Ph(a,o);else{var n=Pn(Fi.current);switch(o){case 1:o=n.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:o=n.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":o=n.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":o=n.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":o=n.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof i.is=="string"?n.createElement("select",{is:i.is}):n.createElement("select"),i.multiple?o.multiple=!0:i.size&&(o.size=i.size);break;default:o=typeof i.is=="string"?n.createElement(r,{is:i.is}):n.createElement(r)}}o[Aa]=a,o[Za]=i;e:for(n=a.child;n!==null;){if(n.tag===5||n.tag===6)o.appendChild(n.stateNode);else if(n.tag!==4&&n.tag!==27&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===a)break e;for(;n.sibling===null;){if(n.return===null||n.return===a)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}a.stateNode=o;e:switch(Ea(o,r,i),r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&li(a)}}return Je(a),a.subtreeFlags&=-33554433,gd(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,t),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==i&&li(a);else{if(typeof i!="string"&&a.stateNode===null)throw Error(E(166));if(e=Fi.current,jr(a)){if(e=a.stateNode,t=a.memoizedProps,i=null,r=ka,r!==null)switch(r.tag){case 27:case 5:i=r.memoizedProps}e[Aa]=a,e=!!(e.nodeValue===t||i!==null&&i.suppressHydrationWarning===!0||bv(e.nodeValue,t)),e||Qi(a,!0)}else e=Pn(e).createTextNode(i),e[Aa]=a,a.stateNode=e}return Je(a),null;case 31:if(t=a.memoizedState,e===null||e.memoizedState!==null){if(i=jr(a),t!==null){if(e===null){if(!i)throw Error(E(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(557));e[Aa]=a}else xr(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Je(a),e=!1}else t=cd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return a.flags&256?(rt(a),a):(rt(a),null);if((a.flags&128)!==0)throw Error(E(558))}return Je(a),null;case 13:if(i=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=jr(a),i!==null&&i.dehydrated!==null){if(e===null){if(!r)throw Error(E(318));if(r=a.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(E(317));r[Aa]=a}else xr(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Je(a),r=!1}else r=cd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return a.flags&256?(rt(a),a):(rt(a),null)}return rt(a),(a.flags&128)!==0?(a.lanes=t,a):(t=i!==null,e=e!==null&&e.memoizedState!==null,t&&(i=a.child,r=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(r=i.alternate.memoizedState.cachePool.pool),o=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(o=i.memoizedState.cachePool.pool),o!==r&&(i.flags|=2048)),t!==e&&t&&(a.child.flags|=8192),zl(a,a.updateQueue),Je(a),null);case 4:return bo(),e===null&&Mf(a.stateNode.containerInfo),a.flags|=67108864,Je(a),null;case 10:return ci(a.type),Je(a),null;case 19:if(nf(a),i=a.memoizedState,i===null)return Je(a),null;if(r=(a.flags&128)!==0,o=i.rendering,o===null)if(r)en(i,!1);else{if(la!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(o=ws(e),o!==null){for(a.flags|=128,en(i,!1),e=o.updateQueue,a.updateQueue=e,zl(a,e),a.subtreeFlags=0,e=t,t=a.child;t!==null;)Pg(t,e),t=t.sibling;return Mn(a,Ma.current&1|2),ve&&si(a,i.treeForkCount),a.child}e=e.sibling}i.tail!==null&&lt()>Es&&(a.flags|=128,r=!0,en(i,!1),a.lanes=4194304)}else{if(!r)if(e=ws(o),e!==null){if(a.flags|=128,r=!0,e=e.updateQueue,a.updateQueue=e,zl(a,e),en(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!o.alternate&&!ve)return Je(a),null}else 2*lt()-i.renderingStartTime>Es&&t!==536870912&&(a.flags|=128,r=!0,en(i,!1),a.lanes=4194304);i.isBackwards?(o.sibling=a.child,a.child=o):(e=i.last,e!==null?e.sibling=o:a.child=o,i.last=o)}if(i.tail!==null){e=i.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=lt(),e.sibling=null,o=Ma.current,o=r?o&1|2:o&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!t||ve?Mn(a,o):(t=o,ea(Ba,a),ea(Ma,t),Na===null&&(Na=a)),ve&&si(a,i.treeForkCount),e}return Je(a),null;case 22:case 23:return rt(a),of(),i=a.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(a.flags|=8192):i&&(a.flags|=8192),i?(t&536870912)!==0&&(a.flags&128)===0&&(Je(a),a.subtreeFlags&6&&(a.flags|=8192)):Je(a),t=a.updateQueue,t!==null&&zl(a,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==t&&(a.flags|=2048),e!==null&&Ta(hr),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),a.memoizedState.cache!==t&&(a.flags|=2048),ci(ha),Je(a),null;case 25:return null;case 30:return a.flags|=33554432,Je(a),null}throw Error(E(156,a.tag))}function Zy(e,a){switch($c(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return ci(ha),bo(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return cs(a),null;case 31:if(a.memoizedState!==null){if(rt(a),a.alternate===null)throw Error(E(340));xr()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(rt(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(E(340));xr()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return nf(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return bo(),null;case 10:return ci(a.type),null;case 22:case 23:return rt(a),of(),e!==null&&Ta(hr),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return ci(ha),null;case 25:return null;default:return null}}function Rx(e,a){switch($c(a),a.tag){case 3:ci(ha),bo();break;case 26:case 27:case 5:cs(a);break;case 4:bo();break;case 31:a.memoizedState!==null&&rt(a);break;case 13:rt(a);break;case 19:nf(a);break;case 10:ci(a.type);break;case 22:case 23:rt(a),of(),e!==null&&Ta(hr);break;case 24:ci(ha)}}function Wn(e,a){try{var t=a.updateQueue,i=t!==null?t.lastEffect:null;if(i!==null){var r=i.next;t=r;do{if((t.tag&e)===e){i=void 0;var o=t.create,n=t.inst;i=o(),n.destroy=i}t=t.next}while(t!==r)}}catch(l){qe(a,a.return,l)}}function Ki(e,a,t){try{var i=a.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var o=r.next;i=o;do{if((i.tag&e)===e){var n=i.inst,l=n.destroy;if(l!==void 0){n.destroy=void 0,r=a;var s=t,c=l;try{c()}catch(u){qe(r,s,u)}}}i=i.next}while(i!==o)}}catch(u){qe(a,a.return,u)}}function Px(e){var a=e.updateQueue;if(a!==null){var t=e.stateNode;try{Vg(a,t)}catch(i){qe(e,e.return,i)}}}function Nx(e,a,t){t.props=Sr(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(i){qe(e,a,i)}}function Gt(e,a){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var r=e.stateNode,o=pi(e.memoizedProps,r);(r.ref===null||r.ref.name!==o)&&(r.ref=kv(o)),i=r.ref;break;case 7:if(e.stateNode===null){var n=new ft(e);Qa(e.child,!1,Fw,n,void 0,void 0),e.stateNode=n}i=e.stateNode;break;default:i=e.stateNode}typeof t=="function"?e.refCleanup=t(i):t.current=i}}catch(l){qe(e,a,l)}}function Ia(e,a){var t=e.ref,i=e.refCleanup;if(t!==null)if(typeof i=="function")try{i()}catch(r){qe(e,a,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){qe(e,a,r)}else t.current=null}function Is(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var t=0;t<a.length;t++)Tv(e.stateNode,a[t])}function sm(e){for(var a=e.return;a!==null&&(Sf(a)&&Tv(e.stateNode,a.stateNode),!Lf(a));)a=a.return}function bn(e){for(var a=e.return;a!==null&&(Sf(a)&&Ow(e.stateNode,a.stateNode),!Lf(a));)a=a.return}function Lf(e){return e.tag===5||e.tag===3||e.tag===27}function Sf(e){return e&&e.tag===7&&e.stateNode!==null}function cc(e){var a=e.type,t=e.memoizedProps,i=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":t.autoFocus&&i.focus();break e;case"img":t.src?i.src=t.src:t.srcSet&&(i.srcset=t.srcSet)}}catch(r){qe(e,e.return,r)}}function xd(e,a,t){try{var i=e.stateNode;bw(i,e.type,t,a),i[Za]=a}catch(r){qe(e,e.return,r)}}function zx(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&$i(e.type)||e.tag===4}function vd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||zx(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&$i(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function fc(e,a,t,i){var r=e.tag;if(r===5||r===6)r=e.stateNode,a?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,a):(a=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.appendChild(r),t=t._reactRootContainer,t!=null||a.onclick!==null||(a.onclick=Xt)),Is(e,i),De=!0;else if(r!==4&&(r===27&&(Is(e,i),i=null,$i(e.type)&&(t=e.stateNode,a=null)),e=e.child,e!==null))for(fc(e,a,t,i),e=e.sibling;e!==null;)fc(e,a,t,i),e=e.sibling}function As(e,a,t,i){var r=e.tag;if(r===5||r===6)r=e.stateNode,a?t.insertBefore(r,a):t.appendChild(r),Is(e,i),De=!0;else if(r!==4&&(r===27&&(Is(e,i),i=null,$i(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(As(e,a,t,i),e=e.sibling;e!==null;)As(e,a,t,i),e=e.sibling}function Fx(e){var a=e.stateNode,t=e.memoizedProps;try{for(var i=e.type,r=a.attributes;r.length;)a.removeAttributeNode(r[0]);Ea(a,i,t),a[Aa]=e,a[Za]=t}catch(o){qe(e,e.return,o)}}var Ds=!1,ot=null;function um(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ds=!0)}var Vt=null;function dm(){var e=Vt;return Vt=null,e}var ja=0;function No(e,a,t,i,r){return ja=0,Ox(e.child,a,t,i,r)}function Ox(e,a,t,i,r){for(var o=!1;e!==null;){if(e.tag===5){var n=e.stateNode;if(i!==null){var l=Bc(n);i.push(l),l.view&&(o=!0)}else o||Bc(n).view&&(o=!0);Ds=!0,Lv(n,ja===0?a:a+"_"+ja,t),ja++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||Ox(e.child,a,t,i,r)&&(o=!0));e=e.sibling}return o}function Yt(e,a){for(;e!==null;)e.tag===5?Sv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||Yt(e.child,a)),e=e.sibling}function es(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(es(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(E(544));var t=a.name;a=bi(a.default,a.share),a!=="none"&&(No(e,t,a,null,!1)||Yt(e.child,!1))}e=e.sibling}}function pc(e,a){if(e.tag===30){var t=e.stateNode,i=e.memoizedProps,r=pi(i,t),o=bi(i.default,t.paired?i.share:i.enter);o!=="none"?No(e,r,o,null,!1)?(es(e),t.paired||a||Co(e,i.onEnter)):Yt(e.child,!1):es(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)pc(e,a),e=e.sibling;else es(e)}function hc(e){if(ot!==null&&ot.size!==0){var a=ot;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,i=t.name;if(i!=null&&i!=="auto"){var r=a.get(i);if(r!==void 0){var o=bi(t.default,t.share);if(o!=="none"&&(No(e,i,o,null,!1)?(o=e.stateNode,r.paired=o,o.paired=r,Co(e,t.onShare)):Yt(e.child,!1)),a.delete(i),a.size===0)break}}}hc(e)}e=e.sibling}}}function mc(e){if(e.tag===30){var a=e.memoizedProps,t=pi(a,e.stateNode),i=ot!==null?ot.get(t):void 0,r=bi(a.default,i!==void 0?a.share:a.exit);r!=="none"&&(No(e,t,r,null,!1)?i!==void 0?(r=e.stateNode,i.paired=r,r.paired=i,ot.delete(t),Co(e,a.onShare)):Co(e,a.onExit):Yt(e.child,!1)),ot!==null&&hc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)mc(e),e=e.sibling;else ot!==null&&hc(e)}function Hx(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,t=pi(a,e.stateNode);a=bi(a.default,a.update),e.flags&=-5,a!=="none"&&No(e,t,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Hx(e);e=e.sibling}}function gc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,Yt(e.child,!1))}gc(e)}e=e.sibling}}function as(e){if(e.tag===30)e.stateNode.paired=null,Yt(e.child,!1),gc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)as(e),e=e.sibling;else gc(e)}function Ux(e){for(e=e.child;e!==null;)e.tag===30?Yt(e.child,!1):(e.subtreeFlags&33554432)!==0&&Ux(e),e=e.sibling}function Cf(e,a,t,i,r,o,n){for(var l=!1;a!==null;){if(a.tag===5){var s=a.stateNode;if(o!==null&&ja<o.length){var c=o[ja],u=Bc(s);(c.view||u.view)&&(l=!0);var d;if(d=(e.flags&4)===0)if(u.clip)d=!0;else{d=c.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}d&&(e.flags|=4),u.abs?u=!c.abs:(c=c.rect,u=u.rect,u=c.height!==u.height||c.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Lv(s,ja===0?t:t+"_"+ja,r),l&&(e.flags&4)!==0||(Vt===null&&(Vt=[]),Vt.push(s,ja===0?i:i+"_"+ja,a.memoizedProps)),ja++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&n?e.flags|=a.flags&32:Cf(e,a.child,t,i,r,o,n)&&(l=!0));a=a.sibling}return l}function qx(e,a){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,i=e.stateNode,r=pi(t,i),o=bi(t.default,t.update);if(a){i=i.clones;var n=i===null?null:i.map(kw)}else n=e.memoizedState,e.memoizedState=null;i=e;var l=e.child;ja=0,r=Cf(i,l,r,r,o,n,!1),(e.flags&4)!==0&&r&&(a||Co(e,t.onUpdate))}else(e.subtreeFlags&33554432)!==0&&qx(e,a);e=e.sibling}}var La=!1,Fe=!1,Ut=!1,bd=!1,cm=typeof WeakSet=="function"?WeakSet:Set,Sa=null,qt=!1,un=!1,Ts=!1,xc=!1;function Ky(e,a,t){if(e=e.containerInfo,Tc=Mo,e=Ig(e),Zc(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var r=i.getSelection&&i.getSelection();if(r&&r.rangeCount!==0){i=r.anchorNode;var o=r.anchorOffset,n=r.focusNode;r=r.focusOffset;try{i.nodeType,n.nodeType}catch{i=null;break e}var l=0,s=-1,c=-1,u=0,d=0,f=e,p=null;a:for(;;){for(var b;f!==i||o!==0&&f.nodeType!==3||(s=l+o),f!==n||r!==0&&f.nodeType!==3||(c=l+r),f.nodeType===3&&(l+=f.nodeValue.length),(b=f.firstChild)!==null;)p=f,f=b;for(;;){if(f===e)break a;if(p===i&&++u===o&&(s=l),p===n&&++d===r&&(c=l),(b=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=b}i=s===-1||c===-1?null:{start:s,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(Mc={focusedElem:e,selectionRange:i},Mo=!1,t=(t&335544064)===t,Sa=a,a=t?9270:1024;Sa!==null;){if(e=Sa,t&&(i=e.deletions,i!==null))for(o=0;o<i.length;o++)t&&mc(i[o]);if(e.alternate===null&&(e.flags&2)!==0)t&&um(e),Fl(t);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&t&&mc(i),Fl(t);continue}else if(i!==null&&i.memoizedState!==null){t&&um(e),Fl(t);continue}}i=e.child,(e.subtreeFlags&a)!==0&&i!==null?(i.return=e,Sa=i):(t&&Hx(e),Fl(t))}}ot=null}function Fl(e){for(;Sa!==null;){var a=Sa,t=e,i=a.alternate,r=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((r&1024)!==0&&i!==null){t=void 0,r=i.memoizedProps,i=i.memoizedState;var o=a.stateNode;try{var n=Sr(a.type,r);t=o.getSnapshotBeforeUpdate(n,i),o.__reactInternalSnapshotBeforeUpdate=t}catch(l){qe(a,a.return,l)}}break;case 3:if((r&1024)!==0){if(i=a.stateNode.containerInfo,t=i.nodeType,t===9)Rc(i);else if(t===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Rc(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&i!==null&&(t=pi(i.memoizedProps,i.stateNode),r=a.memoizedProps,r=bi(r.default,r.update),r!=="none"&&No(i,t,r,i.memoizedState=[],!0));break;default:if((r&1024)!==0)throw Error(E(163))}if(i=a.sibling,i!==null){i.return=a.return,Sa=i;break}Sa=a.return}}function _x(e,a,t){var i=t.flags;switch(t.tag){case 0:case 11:case 15:_t(e,t),i&4&&Wn(5,t);break;case 1:if(_t(e,t),i&4)if(e=t.stateNode,a===null)try{e.componentDidMount()}catch(n){qe(t,t.return,n)}else{var r=Sr(t.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(r,a,e.__reactInternalSnapshotBeforeUpdate)}catch(n){qe(t,t.return,n)}}i&64&&Px(t),i&512&&Gt(t,t.return);break;case 3:if(_t(e,t),i&64&&(e=t.updateQueue,e!==null)){if(a=null,t.child!==null)switch(t.child.tag){case 27:case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}try{Vg(e,a)}catch(n){qe(t,t.return,n)}}break;case 27:a===null&&i&4&&Fx(t);case 26:case 5:_t(e,t),a===null&&i&4&&cc(t),i&512&&Gt(t,t.return);break;case 12:_t(e,t);break;case 31:_t(e,t),i&4&&Xx(e,t);break;case 13:_t(e,t),i&4&&Wx(e,t),i&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=sw.bind(null,t),qw(e,t))));break;case 22:if(i=t.memoizedState!==null||La,!i){var o=a!==null&&a.memoizedState!==null||Fe;a=La,r=Fe,La=i,(Fe=o)&&!r?(i=2,(t.subtreeFlags&8772)!==0&&(i|=1),At(e,t,i)):_t(e,t),La=a,Fe=r}break;case 30:_t(e,t),i&512&&Gt(t,t.return);break;case 7:i&512&&Gt(t,t.return);default:_t(e,t)}}function vc(e,a){for(e=e.child;e!==null;)Gx(e,a),e=e.sibling}function Gx(e,a){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(a){var i=t.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var r=e.stateNode,o=e.memoizedProps.style,n=o!=null&&o.hasOwnProperty("display")?o.display:null;r.style.display=n==null||typeof n=="boolean"?"":(""+n).trim()}}catch(s){qe(e,e.return,s)}bc(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,De=!0}catch(s){qe(e,e.return,s)}break;case 18:try{var l=e.stateNode;a?Am(l,!0):Am(e.stateNode,!1)}catch(s){qe(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&vc(e,a);break;default:vc(e,a)}}function bc(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,i=a;switch(t.tag){case 4:Gx(t,i);break e;case 22:t.memoizedState===null&&bc(t,i);break e;default:bc(t,i)}}e=e.sibling}}function Vx(e){var a=e.alternate;a!==null&&(e.alternate=null,Vx(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&Hs(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ra=null,Ga=!1;function It(e,a,t){for(t=t.child;t!==null;)jx(e,a,t),t=t.sibling}function jx(e,a,t){if(st&&typeof st.onCommitFiberUnmount=="function")try{st.onCommitFiberUnmount(Un,t)}catch{}switch(t.tag){case 26:Fe||Ia(t,a),It(e,a,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Fe&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Fe||Ia(t,a),bn(t);var i=ra,r=Ga;$i(t.type)&&(ra=t.stateNode,Ga=!1),It(e,a,t),Bv(t.stateNode,t.type,t.memoizedProps),ra=i,Ga=r;break;case 5:Fe||Ia(t,a),bn(t);case 6:if(t.tag===6&&bn(t),i=ra,r=Ga,ra=null,It(e,a,t),ra=i,Ga=r,ra!==null)if(Ga)try{(ra.nodeType===9?ra.body:ra.nodeName==="HTML"?ra.ownerDocument.body:ra).removeChild(t.stateNode),De=!0}catch(o){qe(t,a,o)}else try{ra.removeChild(t.stateNode),De=!0}catch(o){qe(t,a,o)}break;case 18:ra!==null&&(Ga?(e=ra,Im(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),Eo(e)):Im(ra,t.stateNode));break;case 4:i=ra,r=Ga,ra=t.stateNode.containerInfo,Ga=!0,It(e,a,t),ra=i,Ga=r;break;case 0:case 11:case 14:case 15:Ki(2,t,a),Fe||Ki(4,t,a),It(e,a,t);break;case 1:Fe||(Ia(t,a),i=t.stateNode,typeof i.componentWillUnmount=="function"&&Nx(t,a,i)),It(e,a,t);break;case 21:It(e,a,t);break;case 22:Fe=(i=Fe)||t.memoizedState!==null,It(e,a,t),Fe=i;break;case 30:Ia(t,a),It(e,a,t);break;case 7:Fe||Ia(t,a),It(e,a,t);break;default:It(e,a,t)}}function Xx(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Eo(e)}catch(t){qe(a,a.return,t)}}}function Wx(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Eo(e)}catch(t){qe(a,a.return,t)}}function Yy(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new cm),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new cm),a;default:throw Error(E(435,e.tag))}}function Ol(e,a){var t=Yy(e);a.forEach(function(i){if(!t.has(i)){t.add(i);var r=uw.bind(null,e,i);i.then(r,r)}})}function Ha(e,a,t){var i=a.deletions;if(i!==null)for(var r=0;r<i.length;r++){var o=i[r],n=e,l=a,s=l;e:for(;s!==null;){switch(s.tag){case 27:if($i(s.type)){ra=s.stateNode,Ga=!1;break e}break;case 5:ra=s.stateNode,Ga=!1;break e;case 3:case 4:ra=s.stateNode.containerInfo,Ga=!0;break e}s=s.return}if(ra===null)throw Error(E(160));jx(n,l,o),ra=null,Ga=!1,n=o.alternate,n!==null&&(n.return=null),o.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)Qx(a,e,t),a=a.sibling}var Dt=null;function Qx(e,a,t){var i=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var o=0;o<i.length;o++){var n=i[o];n.ref.impl=n.nextImpl}Ha(a,e,t),Ua(e),r&4&&(Ki(3,e,e.return),Wn(3,e),Ki(5,e,e.return));break;case 1:Ha(a,e,t),Ua(e),r&512&&(Fe||i===null||Ia(i,i.return)),r&64&&La&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?a:t.concat(a))));break;case 26:if(o=Dt,Ha(a,e,t),Ua(e),r&512&&(Fe||i===null||Ia(i,i.return)),r&4)if(r=i!==null?i.memoizedState:null,t=e.memoizedState,i===null)if(t===null)if(e.stateNode===null)if(La)e.stateNode=wv(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,t=e.memoizedProps,r=o.ownerDocument||o;a:switch(a){case"title":i=r.getElementsByTagName("title")[0],(!i||i[Gn]||i[Aa]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=r.createElement(a),r.head.insertBefore(i,r.querySelector("head > title"))),Ea(i,a,t),i[Aa]=e,Ca(i),a=i;break e;case"link":if(o=Nm("link","href",r).get(a+(t.href||""))){for(n=0;n<o.length;n++)if(i=o[n],i.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&i.getAttribute("rel")===(t.rel==null?null:t.rel)&&i.getAttribute("title")===(t.title==null?null:t.title)&&i.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){o.splice(n,1);break a}}i=r.createElement(a),Ea(i,a,t),r.head.appendChild(i);break;case"meta":if(o=Nm("meta","content",r).get(a+(t.content||""))){for(n=0;n<o.length;n++)if(i=o[n],i.getAttribute("content")===(t.content==null?null:""+t.content)&&i.getAttribute("name")===(t.name==null?null:t.name)&&i.getAttribute("property")===(t.property==null?null:t.property)&&i.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&i.getAttribute("charset")===(t.charSet==null?null:t.charSet)){o.splice(n,1);break a}}i=r.createElement(a),Ea(i,a,t),r.head.appendChild(i);break;default:throw Error(E(468,a))}i[Aa]=e,Ca(i),a=i}e.stateNode=a}else La||zc(o,e.type,e.stateNode);else e.stateNode=Pm(o,t,e.memoizedProps);else r!==t?(r===null?(a=i.stateNode,a===null||Fe||a.parentNode.removeChild(a)):r.count--,t===null?La||zc(o,e.type,e.stateNode):Pm(o,t,e.memoizedProps)):t===null&&e.stateNode!==null&&xd(e,e.memoizedProps,i.memoizedProps);break;case 27:Ha(a,e,t),Ua(e),r&512&&(Fe||i===null||Ia(i,i.return)),i!==null&&r&4&&xd(e,e.memoizedProps,i.memoizedProps);break;case 5:if(o=Ut,Ut=!1,Ha(a,e,t),Ut=o,Ua(e),r&512&&(Fe||i===null||Ia(i,i.return)),e.flags&32){a=e.stateNode;try{wo(a,""),De=!0}catch(u){qe(e,e.return,u)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,xd(e,a,i!==null?i.memoizedProps:a)),r&1024&&(bd=!0);break;case 6:if(Ha(a,e,t),Ua(e),r&4){if(e.stateNode===null)throw Error(E(162));a=e.memoizedProps,t=e.stateNode;try{t.nodeValue=a,De=!0}catch(u){qe(e,e.return,u)}}break;case 3:if(De=!1,os=null,o=Dt,Dt=Nn(a.containerInfo),Ha(a,e,t),Dt=o,Ua(e),r&4&&i!==null&&i.memoizedState.isDehydrated)try{Eo(a.containerInfo)}catch(u){qe(e,e.return,u)}bd&&(bd=!1,Zx(e)),De=!1;break;case 4:r=Ut,Ut=La,i=xh(),o=Dt,Dt=Nn(e.stateNode.containerInfo),Ha(a,e,t),Ua(e),Dt=o,De&&un&&(Ts=!0),De=i,Ut=r;break;case 12:Ha(a,e,t),Ua(e);break;case 31:Ha(a,e,t),Ua(e),r&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Ol(e,a)));break;case 13:Ha(a,e,t),Ua(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Js=lt()),r&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Ol(e,a)));break;case 22:o=e.memoizedState!==null,n=i!==null&&i.memoizedState!==null;var l=La,s=Fe,c=Ut;La=l||o,Ut=c||o,Fe=s||n,Ha(a,e,t),Fe=s,Ut=c,La=l,Ua(e),r&8192&&(a=e.stateNode,a._visibility=o?a._visibility&-2:a._visibility|1,!o||i===null||n||La||Fe||(a=n||Fe,t=La,i=Fe,La=o||La,Fe=a,Ai(e,2),La=t,Fe=i),!o&&Ut||vc(e,o)),r&4&&(a=e.updateQueue,a!==null&&(t=a.retryQueue,t!==null&&(a.retryQueue=null,Ol(e,t))));break;case 19:Ha(a,e,t),Ua(e),r&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Ol(e,a)));break;case 30:r&512&&(Fe||i===null||Ia(i,i.return)),r=xh(),o=un,n=(t&335544064)===t,l=e.memoizedProps,un=n&&bi(l.default,l.update)!=="none",Ha(a,e,t),Ua(e),n&&i!==null&&De&&(e.flags|=4),un=o,De=r;break;case 21:break;case 7:r&512&&(Fe||i===null||Ia(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Ha(a,e,t),Ua(e)}}function Ua(e){var a=e.flags;if(a&2){try{for(var t,i=e.return;i!==null;){if(zx(i)){t=i;break}i=i.return}i=null;for(var r=e.return;r!==null;){if(Sf(r)){var o=r.stateNode;i===null?i=[o]:i.push(o)}if(Lf(r))break;r=r.return}var n=i;if(t==null)throw Error(E(160));switch(t.tag){case 27:var l=t.stateNode,s=vd(e);As(e,s,l,n);break;case 5:var c=t.stateNode;t.flags&32&&(wo(c,""),t.flags&=-33);var u=vd(e);As(e,u,c,n);break;case 3:case 4:var d=t.stateNode.containerInfo,f=vd(e);fc(e,f,d,n);break;default:throw Error(E(161))}}catch(p){qe(e,e.return,p)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function Zx(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;Zx(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,Mo=!0,a.reset(),Mo=!1),e=e.sibling}}function Xr(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)Kx(a,e),a=a.sibling;else qx(a,!1)}function Kx(e,a){var t=e.alternate;if(t===null)pc(e,!1);else switch(e.tag){case 3:if(xc=qt=!1,dm(),Xr(a,e),!qt&&!Ts){if(e=Vt,e!==null)for(var i=0;i<e.length;i+=3){t=e[i];var r=e[i+1];Sv(t,e[i+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),xc=!0}Vt=null;break;case 5:Xr(a,e);break;case 4:i=qt,qt=!1,Xr(a,e),qt&&(Ts=!0),qt=i;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?pc(e,!1):Xr(a,e));break;case 30:i=qt,r=dm(),qt=!1,Xr(a,e),qt&&(e.flags|=4);var o=e.memoizedProps,n=e.stateNode;a=pi(o,n),n=pi(t.memoizedProps,n);var l=bi(o.default,o.update);l==="none"?a=!1:(o=t.memoizedState,t.memoizedState=null,t=e.child,ja=0,a=Cf(e,t,a,n,l,o,!0),ja!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(Co(e,e.memoizedProps.onUpdate),Vt=r):r!==null&&(r.push.apply(r,Vt),Vt=r),qt=(e.flags&32)!==0?!0:i;break;default:Xr(a,e)}}function _t(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)_x(e,a.alternate,a),a=a.sibling}function Ai(e,a){for(e=e.child;e!==null;){var t=e,i=a;switch(t.tag){case 0:case 11:case 14:case 15:Ki(4,t,t.return),Ai(t,i);break;case 1:Ia(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&Nx(t,t.return,r),Ai(t,i);break;case 27:(i&2)!==0&&Bv(t.stateNode,t.type,t.memoizedProps);case 5:Ia(t,t.return),t.tag!==5&&t.tag!==27||bn(t),Ai(t,i);break;case 6:bn(t);break;case 26:Ia(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||Fe||r.parentNode.removeChild(r),Ai(t,i);break;case 22:t.memoizedState===null&&Ai(t,i);break;case 30:Ia(t,t.return),Ai(t,i);break;case 7:Ia(t,t.return);default:Ai(t,i)}e=e.sibling}}function At(e,a,t){for(t=(a.subtreeFlags&8772)!==0?t:t&-2,a=a.child;a!==null;){var i=a.alternate,r=e,o=a,n=o.flags,l=(t&1)!==0;switch(o.tag){case 0:case 11:case 15:At(r,o,t),Wn(4,o);break;case 1:if(At(r,o,t),i=o,r=i.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(u){qe(i,i.return,u)}if(i=o,r=i.updateQueue,r!==null){var s=i.stateNode;try{var c=r.shared.hiddenCallbacks;if(c!==null)for(r.shared.hiddenCallbacks=null,r=0;r<c.length;r++)Gg(c[r],s)}catch(u){qe(i,i.return,u)}}l&&n&64&&Px(o),Gt(o,o.return);break;case 27:(t&2)!==0&&Fx(o);case 5:o.tag!==5&&o.tag!==27||sm(o),At(r,o,t),l&&i===null&&n&4&&cc(o),Gt(o,o.return);break;case 6:sm(o);break;case 26:s=o.stateNode,o.memoizedState!==null||s===null||La||zc(Nn(s.ownerDocument),o.type,s),At(r,o,t),l&&i===null&&n&4&&cc(o),Gt(o,o.return);break;case 12:At(r,o,t);break;case 31:At(r,o,t),l&&n&4&&Xx(r,o);break;case 13:At(r,o,t),l&&n&4&&Wx(r,o);break;case 22:o.memoizedState===null&&At(r,o,t),Gt(o,o.return);break;case 30:At(r,o,t),Gt(o,o.return);break;case 7:Gt(o,o.return);default:At(r,o,t)}a=a.sibling}}function kf(e,a){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&jn(t))}function If(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&jn(e))}function xt(e,a,t,i){var r=(t&335544064)===t;if(a.subtreeFlags&(r?10262:10256))for(a=a.child;a!==null;)Yx(e,a,t,i),a=a.sibling;else r&&Ux(a)}function Yx(e,a,t,i){var r=(t&335544064)===t;r&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&as(a);var o=a.flags;switch(a.tag){case 0:case 11:case 15:xt(e,a,t,i),o&2048&&Wn(9,a);break;case 1:xt(e,a,t,i);break;case 3:xt(e,a,t,i),r&&xc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,a.alternate!==null&&(o=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==o&&(a.refCount++,o!=null&&jn(o)));break;case 12:if(o&2048){xt(e,a,t,i),o=a.stateNode;try{var n=a.memoizedProps,l=n.id,s=n.onPostCommit;typeof s=="function"&&s(l,a.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(c){qe(a,a.return,c)}}else xt(e,a,t,i);break;case 31:xt(e,a,t,i);break;case 13:xt(e,a,t,i);break;case 23:break;case 22:n=a.stateNode,l=a.alternate,a.memoizedState!==null?(r&&l!==null&&l.memoizedState===null&&as(l),n._visibility&2?xt(e,a,t,i):yn(e,a)):(r&&l!==null&&l.memoizedState!==null&&as(a),n._visibility&2?xt(e,a,t,i):(n._visibility|=2,Qr(e,a,t,i,(a.subtreeFlags&10256)!==0||!1))),o&2048&&kf(l,a);break;case 24:xt(e,a,t,i),o&2048&&If(a.alternate,a);break;case 30:r&&(o=a.alternate,o!==null&&(Yt(o.child,!0),Yt(a.child,!0))),xt(e,a,t,i);break;default:xt(e,a,t,i)}}function Qr(e,a,t,i,r){for(r=r&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var o=e,n=a,l=t,s=i,c=n.flags;switch(n.tag){case 0:case 11:case 15:Qr(o,n,l,s,r),Wn(8,n);break;case 23:break;case 22:var u=n.stateNode;n.memoizedState!==null?u._visibility&2?Qr(o,n,l,s,r):yn(o,n):(u._visibility|=2,Qr(o,n,l,s,r)),r&&c&2048&&kf(n.alternate,n);break;case 24:Qr(o,n,l,s,r),r&&c&2048&&If(n.alternate,n);break;default:Qr(o,n,l,s,r)}a=a.sibling}}function yn(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var t=e,i=a,r=i.flags;switch(i.tag){case 22:yn(t,i),r&2048&&kf(i.alternate,i);break;case 24:yn(t,i),r&2048&&If(i.alternate,i);break;default:yn(t,i)}a=a.sibling}}var ur=8192;function nr(e,a,t){if(e.subtreeFlags&ur)for(e=e.child;e!==null;)Jx(e,a,t),e=e.sibling}function Jx(e,a,t){switch(e.tag){case 26:nr(e,a,t),e.flags&ur&&(e.memoizedState!==null?aL(t,Dt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&Fm(t,e)));break;case 5:nr(e,a,t),e.flags&ur&&(e=e.stateNode,(a&335544128)===a&&Fm(t,e));break;case 3:case 4:var i=Dt;Dt=Nn(e.stateNode.containerInfo),nr(e,a,t),Dt=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=ur,ur=16777216,nr(e,a,t),ur=i):nr(e,a,t));break;case 30:if((e.flags&ur)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var r=e.stateNode;r.paired=null,ot===null&&(ot=new Map),ot.set(i,r)}nr(e,a,t);break;default:nr(e,a,t)}}function $x(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function an(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var i=a[t];Sa=i,av(i,e)}$x(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ev(e),e=e.sibling}function ev(e){switch(e.tag){case 0:case 11:case 15:an(e),e.flags&2048&&Ki(9,e,e.return);break;case 3:an(e);break;case 12:an(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,ts(e)):an(e);break;default:an(e)}}function ts(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var i=a[t];Sa=i,av(i,e)}$x(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:Ki(8,a,a.return),ts(a);break;case 22:t=a.stateNode,t._visibility&2&&(t._visibility&=-3,ts(a));break;default:ts(a)}e=e.sibling}}function av(e,a){for(;Sa!==null;){var t=Sa;switch(t.tag){case 0:case 11:case 15:Ki(8,t,a);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var i=t.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:jn(t.memoizedState.cache)}if(i=t.child,i!==null)i.return=t,Sa=i;else e:for(t=e;Sa!==null;){i=Sa;var r=i.sibling,o=i.return;if(Vx(i),i===t){Sa=null;break e}if(r!==null){r.return=o,Sa=r;break e}Sa=o}}}var Jy={getCacheForType:function(e){var a=Da(ha),t=a.data.get(e);return t===void 0&&(t=e(),a.data.set(e,t)),t},cacheSignal:function(){return Da(ha).controller.signal}},$y=typeof WeakMap=="function"?WeakMap:Map,Be=0,We=null,Ce=null,ke=0,He=0,tt=null,Pi=!1,zo=!1,Af=!1,xi=0,la=0,Yi=0,gr=0,Ms=0,nt=0,So=0,wn=null,Va=null,yc=!1,Js=0,tv=0,Es=1/0,Bs=null,Gi=null,oa=0,Mt=null,Cr=null,Kt=0,wc=0,Lc=null,iv=null,go=null,xo=null,vo=null,Ln=0,is=null;function dt(){return(Be&2)!==0&&ke!==0?ke&-ke:pe.T!==null?Tf():lg()}function rv(){if(nt===0)if((ke&536870912)===0||ve){var e=kl;kl<<=1,(kl&3932160)===0&&(kl=262144),nt=e}else nt=536870912;return e=Ba.current,e!==null&&(e.flags|=32),nt}function Co(e,a){if(a!=null){var t=e.stateNode,i=t.ref;i===null&&(i=t.ref=kv(pi(e.memoizedProps,t))),xo===null&&(xo=[]),xo.push(a.bind(null,i))}}function Wa(e,a,t){(e===We&&(He===2||He===9)||e.cancelPendingCommit!==null)&&(ko(e,0),Ni(e,ke,nt,!1)),_n(e,t),((Be&2)===0||e!==We)&&(e===We&&((Be&2)===0&&(gr|=t),la===4&&Ni(e,ke,nt,!1)),$t(e))}function ov(e,a,t){if((Be&6)!==0)throw Error(E(327));var i=!t&&(a&127)===0&&(a&e.expiredLanes)===0||qn(e,a),r=i?tw(e,a):yd(e,a,!0),o=i;do{if(r===0){zo&&!i&&Ni(e,a,0,!1);break}else{if(t=e.current.alternate,o&&!ew(t)){r=yd(e,a,!1),o=!1;continue}if(r===2){if(o=a,e.errorRecoveryDisabledLanes&o)var n=0;else n=e.pendingLanes&-536870913,n=n!==0?n:n&536870912?536870912:0;if(n!==0){a=n;e:{var l=e;r=wn;var s=l.current.memoizedState.isDehydrated;if(s&&(ko(l,n).flags|=256),n=yd(l,n,!1),n!==2&&n!==6){if(Af&&!s){l.errorRecoveryDisabledLanes|=o,gr|=o,r=4;break e}o=Va,Va=r,o!==null&&(Va===null?Va=o:Va.push.apply(Va,o))}r=n}if(o=!1,r!==2)continue}}if(r===1){ko(e,0),Ni(e,a,0,!0);break}e:{switch(i=e,o=r,o){case 0:case 1:throw Error(E(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:Ni(i,a,nt,!Pi);break e;case 2:Va=null;break;case 3:case 5:break;default:throw Error(E(329))}if((a&62914560)===a&&(r=Js+300-lt(),10<r)){if(Ni(i,a,nt,!Pi),Os(i,0,!0)!==0)break e;Kt=a,i.timeoutHandle=Ef(fm.bind(null,i,t,Va,Bs,yc,a,nt,gr,So,Pi,o,"Throttled",-0,0),r);break e}fm(i,t,Va,Bs,yc,a,nt,gr,So,Pi,o,null,-0,0)}}break}while(!0);$t(e)}function fm(e,a,t,i,r,o,n,l,s,c,u,d,f,p){e.timeoutHandle=-1;var b=a.subtreeFlags,y=(o&335544064)===o;if(d=null,(y||b&8192||(b&16785408)===16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Xt},ot=null,Jx(a,o,d),y&&(b=d,y=e.containerInfo,y=(y.nodeType===9?y:y.ownerDocument).__reactViewTransition,y!=null&&(b.count++,b.waitingForViewTransition=!0,b=zn.bind(b),y.finished.then(b,b))),b=(o&62914560)===o?Js-lt():(o&4194048)===o?tv-lt():0,b=tL(d,b),b!==null)){Kt=o,e.cancelPendingCommit=b(hm.bind(null,e,a,o,t,i,r,n,l,s,c,u,d,null,f,p)),Ni(e,o,n,!c);return}hm(e,a,o,t,i,r,n,l,s,c,u,d)}function ew(e){for(var a=e;;){var t=a.tag;if((t===0||t===11||t===15)&&a.flags&16384&&(t=a.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var i=0;i<t.length;i++){var r=t[i],o=r.getSnapshot;r=r.value;try{if(!ct(o(),r))return!1}catch{return!1}}if(t=a.child,a.subtreeFlags&16384&&t!==null)t.return=a,a=t;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function Ni(e,a,t,i){a=tg(e,a),a&=~Ms,a&=~gr,e.suspendedLanes|=a,e.pingedLanes&=~a,i&&(e.warmLanes|=a),i=e.expirationTimes;for(var r=a;0<r;){var o=31-ut(r),n=1<<o;i[o]=-1,r&=~n}t!==0&&rg(e,t,a)}function $s(){return(Be&6)===0?(Qn(0,!1),!1):!0}function Df(){if(Ce!==null){if(He===0)var e=Ce.return;else e=Ce,ui=Tr=null,cf(e),po=null,Tn=0,e=Ce;for(;e!==null;)Rx(e.alternate,e),e=e.return;Ce=null}}function ko(e,a){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,Lw(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Kt=0,Df(),We=e,Ce=t=di(e.current,null),ke=a,He=0,tt=null,Pi=!1,zo=qn(e,a),Af=!1,So=nt=Ms=gr=Yi=la=0,Va=wn=null,yc=!1,xi=tg(e,a),Gs(),t}function nv(e,a){xe=null,pe.H=Cs,a===Po||a===Xs?(a=Hh(),He=3):a===tf?(a=Hh(),He=4):He=a===bf?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,tt=a,Ce===null&&(la=1,ks(e,Lt(a,e.current)))}function lv(){var e=Ba.current;return e===null?!0:(ke&4194048)===ke?Na===null:(ke&62914560)===ke||(ke&536870912)!==0?e===Na:!1}function sv(){var e=pe.H;return pe.H=Cs,e===null?Cs:e}function uv(){var e=pe.A;return pe.A=Jy,e}function Rs(){la=4,Pi||(ke&4194048)!==ke&&Ba.current!==null||(zo=!0),(Yi&134217727)===0&&(gr&134217727)===0||We===null||Ni(We,ke,nt,!1)}function yd(e,a,t){var i=Be;Be|=2;var r=sv(),o=uv();(We!==e||ke!==a)&&(Bs=null,ko(e,a)),a=!1;var n=la;e:do try{if(He!==0&&Ce!==null){var l=Ce,s=tt;switch(He){case 8:Df(),n=6;break e;case 3:case 2:case 9:case 6:Ba.current===null&&(a=!0);var c=He;if(He=0,tt=null,lo(e,l,s,c),t&&zo){n=0;break e}break;default:c=He,He=0,tt=null,lo(e,l,s,c)}}aw(),n=la;break}catch(u){nv(e,u)}while(!0);return a&&e.shellSuspendCounter++,ui=Tr=null,Be=i,pe.H=r,pe.A=o,Ce===null&&(We=null,ke=0,Gs()),n}function aw(){for(;Ce!==null;)dv(Ce)}function tw(e,a){var t=Be;Be|=2;var i=sv(),r=uv();We!==e||ke!==a?(Bs=null,Es=lt()+500,ko(e,a)):zo=qn(e,a);e:do try{if(He!==0&&Ce!==null){a=Ce;var o=tt;a:switch(He){case 1:He=0,tt=null,lo(e,a,o,1);break;case 2:case 9:if(Oh(o)){He=0,tt=null,pm(a);break}a=function(){He!==2&&He!==9||We!==e||(He=7),$t(e)},o.then(a,a);break e;case 3:He=7;break e;case 4:He=5;break e;case 7:Oh(o)?(He=0,tt=null,pm(a)):(He=0,tt=null,lo(e,a,o,7));break;case 5:var n=null;switch(Ce.tag){case 26:n=Ce.memoizedState;case 5:case 27:var l=Ce;if(n?Nv(n):l.stateNode.complete){He=0,tt=null;var s=l.sibling;if(s!==null)Ce=s;else{var c=l.return;c!==null?(Ce=c,eu(c)):Ce=null}break a}}He=0,tt=null,lo(e,a,o,5);break;case 6:He=0,tt=null,lo(e,a,o,6);break;case 8:Df(),la=6;break e;default:throw Error(E(462))}}iw();break}catch(u){nv(e,u)}while(!0);return ui=Tr=null,pe.H=i,pe.A=r,Be=t,Ce!==null?0:(We=null,ke=0,Gs(),la)}function iw(){for(;Ce!==null&&!y1();)dv(Ce)}function dv(e){var a=Bx(e.alternate,e,xi);e.memoizedProps=e.pendingProps,a===null?eu(e):Ce=a}function pm(e){var a=e,t=a.alternate;switch(a.tag){case 15:case 0:a=am(t,a,a.pendingProps,a.type,void 0,ke);break;case 11:a=am(t,a,a.pendingProps,a.type.render,a.ref,ke);break;case 5:cf(a);var i=a;i===ka&&(ve?(xs(i),i.tag===5&&i.stateNode!=null&&($e=i.stateNode)):(xs(i),ve=!0));default:Rx(t,a),a=Ce=Pg(a,xi),a=Bx(t,a,xi)}e.memoizedProps=e.pendingProps,a===null?eu(e):Ce=a}function lo(e,a,t,i){ui=Tr=null,cf(a),po=null,Tn=0;var r=a.return;try{if(Vy(e,r,a,t,ke)){la=1,ks(e,Lt(t,e.current)),Ce=null;return}}catch(o){if(r!==null)throw Ce=r,o;la=1,ks(e,Lt(t,e.current)),Ce=null;return}a.flags&32768?(ve||i===1?e=!0:zo||(ke&536870912)!==0?e=!1:(Pi=e=!0,(i===2||i===9||i===3||i===6)&&(i=Ba.current,i!==null&&i.tag===13&&(i.flags|=16384))),cv(a,e)):eu(a)}function eu(e){var a=e;do{if((a.flags&32768)!==0){cv(a,Pi);return}e=a.return;var t=Qy(a.alternate,a,xi);if(t!==null){Ce=t;return}if(a=a.sibling,a!==null){Ce=a;return}Ce=a=e}while(a!==null);la===0&&(la=5)}function cv(e,a){do{var t=Zy(e.alternate,e);if(t!==null){t.flags&=32767,Ce=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!a&&(e=e.sibling,e!==null)){Ce=e;return}Ce=e=t}while(e!==null);la=6,Ce=null}function hm(e,a,t,i,r,o,n,l,s,c,u,d){e.cancelPendingCommit=null;do au();while(oa!==0);if((Be&6)!==0)throw Error(E(327));if(a!==null){if(a===e.current)throw Error(E(177));e===We&&(Ce=We=null,ke=0),Cr=a,Mt=e,Kt=t,Lc=r,iv=i,rw(e,a,t,n,l,s,d)}}function rw(e,a,t,i,r,o,n){var l=a.lanes|a.childLanes;if(wc=l,l|=Kc,M1(e,t,l,i,r,o),xo=null,(t&335544064)===t?(vo=By(e),i=10262):(vo=null,i=10256),(a.subtreeFlags&i)!==0||(a.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,dw(fs,function(){return Ic(),null})):(e.callbackNode=null,e.callbackPriority=0),Ds=!1,i=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||i){i=pe.T,pe.T=null,r=Re.p,Re.p=2,o=Be,Be|=4;try{Ky(e,a,t)}finally{Be=o,Re.p=r,pe.T=i}}oa=1,Ds?go=Dw(n,e.containerInfo,vo,Sc,Cc,nw,kc,Ic,ow,null,null):(Sc(),Cc(),kc())}function ow(e){if(oa!==0){var a=Mt.onRecoverableError;a(e,{componentStack:null})}}function nw(){oa===3&&(oa=0,Kx(Cr,Mt),oa=4)}function Sc(){if(oa===1){oa=0;var e=Mt,a=Cr,t=Kt,i=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||i){i=pe.T,pe.T=null;var r=Re.p;Re.p=2;var o=Be;Be|=4;try{un=Ts=!1,Qx(a,e,t),t=Mc;var n=Ig(e.containerInfo),l=t.focusedElem,s=t.selectionRange;if(n!==l&&l&&l.ownerDocument&&kg(l.ownerDocument.documentElement,l)){if(s!==null&&Zc(l)){var c=s.start,u=s.end;if(u===void 0&&(u=c),"selectionStart"in l)l.selectionStart=c,l.selectionEnd=Math.min(u,l.value.length);else{var d=l.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),b=l.textContent.length,y=Math.min(s.start,b),C=s.end===void 0?y:Math.min(s.end,b);!p.extend&&y>C&&(n=C,C=y,y=n);var h=Mh(l,y),g=Mh(l,C);if(h&&g&&(p.rangeCount!==1||p.anchorNode!==h.node||p.anchorOffset!==h.offset||p.focusNode!==g.node||p.focusOffset!==g.offset)){var m=d.createRange();m.setStart(h.node,h.offset),p.removeAllRanges(),y>C?(p.addRange(m),p.extend(g.node,g.offset)):(m.setEnd(g.node,g.offset),p.addRange(m))}}}}for(d=[],p=l;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<d.length;l++){var x=d[l];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Mo=!!Tc,Mc=Tc=null}finally{Be=o,Re.p=r,pe.T=i}}e.current=a,oa=2}}function Cc(){if(oa===2){oa=0;var e=Mt,a=Cr,t=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||t){t=pe.T,pe.T=null;var i=Re.p;Re.p=2;var r=Be;Be|=4;try{_x(e,a.alternate,a)}finally{Be=r,Re.p=i,pe.T=t}}oa=3}}function kc(){if(oa===4||oa===3){oa=0;var e=go;go=null,w1();var a=Mt,t=Cr,i=Kt,r=iv,o=(i&335544064)===i?10262:10256;if((t.subtreeFlags&o)!==0||(t.flags&o)!==0?oa=5:(oa=0,Cr=Mt=null,fv(a,a.pendingLanes)),o=a.pendingLanes,o===0&&(Gi=null),Gc(i),t=t.stateNode,st&&typeof st.onCommitFiberRoot=="function")try{st.onCommitFiberRoot(Un,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=pe.T,o=Re.p,Re.p=2,pe.T=null;try{for(var n=a.onRecoverableError,l=0;l<r.length;l++){var s=r[l];n(s.value,{componentStack:s.stack})}}finally{pe.T=t,Re.p=o}}if(r=xo,n=vo,vo=null,r!==null&&(xo=null,n===null&&(n=[]),e!==null))for(s=0;s<r.length;s++)t=(0,r[s])(n),t!==void 0&&e.finished.finally(t);(Kt&3)!==0&&au(),$t(a),o=a.pendingLanes,(i&261930)!==0&&(o&42)!==0?a===is?Ln++:(Ln=0,is=a):(Ln=0,is=null),Qn(0,!1)}}function fv(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,jn(a)))}function au(){return go!==null&&(go.skipTransition(),go=null),Sc(),Cc(),kc(),Ic()}function Ic(){if(oa!==5)return!1;var e=Mt,a=wc;wc=0;var t=Gc(Kt),i=pe.T,r=Re.p;try{Re.p=32>t?32:t,pe.T=null,t=Lc,Lc=null;var o=Mt,n=Kt;if(oa=0,Cr=Mt=null,Kt=0,(Be&6)!==0)throw Error(E(331));var l=Be;if(Be|=4,ev(o.current),Yx(o,o.current,n,t),Be=l,Qn(0,!1),st&&typeof st.onPostCommitFiberRoot=="function")try{st.onPostCommitFiberRoot(Un,o)}catch{}return!0}finally{Re.p=r,pe.T=i,fv(e,a)}}function mm(e,a,t){a=Lt(t,a),a=oc(e.stateNode,a,2),e=Ui(e,a,2),e!==null&&(_n(e,2),$t(e))}function qe(e,a,t){if(e.tag===3)mm(e,e,t);else for(;a!==null;){if(a.tag===3){mm(a,e,t);break}else if(a.tag===1){var i=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Gi===null||!Gi.has(i))){e=Lt(t,e),t=Ax(2),i=Ui(a,t,2),i!==null&&(Dx(t,i,a,e),_n(i,2),$t(i));break}}a=a.return}}function wd(e,a,t){var i=e.pingCache;if(i===null){i=e.pingCache=new $y;var r=new Set;i.set(a,r)}else r=i.get(a),r===void 0&&(r=new Set,i.set(a,r));r.has(t)||(Af=!0,r.add(t),e=lw.bind(null,e,a,t),a.then(e,e))}function lw(e,a,t){var i=e.pingCache;i!==null&&i.delete(a),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,We===e&&(ke&t)===t&&((la===4||la===3&&(ke&62914560)===ke&&300>lt()-Js)&&(Be&2)===0?ko(e,0):Ms|=t,So===ke&&(So=0)),$t(e)}function pv(e,a){a===0&&(a=ig()),e=Dr(e,a),e!==null&&(_n(e,a),$t(e))}function sw(e){var a=e.memoizedState,t=0;a!==null&&(t=a.retryLane),pv(e,t)}function uw(e,a){var t=0;switch(e.tag){case 31:case 13:var i=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(E(314))}i!==null&&i.delete(a),pv(e,t)}function dw(e,a){return qc(e,a)}var Io=null,Zr=null,Ac=!1,Ps=!1,Ld=!1,zi=0;function $t(e){e!==Zr&&e.next===null&&(Zr===null?Io=Zr=e:Zr=Zr.next=e),Ps=!0,Ac||(Ac=!0,fw())}function Qn(e,a){if(!Ld&&Ps){Ld=!0;do for(var t=!1,i=Io;i!==null;){if(!a)if(e!==0){var r=i.pendingLanes;if(r===0)var o=0;else{var n=i.suspendedLanes,l=i.pingedLanes;o=(1<<31-ut(42|e)+1)-1,o&=r&~(n&~l),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(t=!0,gm(i,o))}else o=ke,o=Os(i,i===We?o:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(o&3)===0||qn(i,o)||(t=!0,gm(i,o));i=i.next}while(t);Ld=!1}}function cw(){hv()}function hv(){Ps=Ac=!1;var e=0;zi!==0&&ww()&&(e=zi);for(var a=lt(),t=null,i=Io;i!==null;){var r=i.next,o=mv(i,a);o===0?(i.next=null,t===null?Io=r:t.next=r,r===null&&(Zr=t)):(t=i,(e!==0||(o&3)!==0)&&(Ps=!0)),i=r}oa!==0&&oa!==5||Qn(e,!1),zi!==0&&(zi=0)}function mv(e,a){for(var t=e.suspendedLanes,i=e.pingedLanes,r=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var n=31-ut(o),l=1<<n,s=r[n];s===-1?((l&t)===0||(l&i)!==0)&&(r[n]=T1(l,a)):s<=a&&(e.expiredLanes|=l),o&=~l}if(a=We,t=ke,t=Os(e,e===a?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,t===0||e===a&&(He===2||He===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&ed(i),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||qn(e,t)){if(a=t&-t,a===e.callbackPriority)return a;switch(i!==null&&ed(i),Gc(t)){case 2:case 8:t=eg;break;case 32:t=fs;break;case 268435456:t=ag;break;default:t=fs}return i=gv.bind(null,e),t=qc(t,i),e.callbackPriority=a,e.callbackNode=t,a}return i!==null&&i!==null&&ed(i),e.callbackPriority=2,e.callbackNode=null,2}function gv(e,a){if(oa!==0&&oa!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(au()&&e.callbackNode!==t)return null;var i=ke;return i=Os(e,e===We?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(ov(e,i,a),mv(e,lt()),e.callbackNode!=null&&e.callbackNode===t?gv.bind(null,e):null)}function gm(e,a){if(au())return null;ov(e,a,!0)}function fw(){Sw(function(){(Be&6)!==0?qc($m,cw):hv()})}function Tf(){if(zi===0){var e=yr;e===0&&(e=Cl,Cl<<=1,(Cl&261888)===0&&(Cl=256)),zi=e}return zi}function xm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:jl(e)}function pw(e,a,t,i,r){if(a==="submit"&&t&&t.stateNode===r){var o=xm((r[Za]||null).action),n=i.submitter;n&&(a=(a=n[Za]||null)?xm(a.formAction):n.getAttribute("formAction"),a!==null&&(o=a,n=null));var l=new Us("action","action",null,i,r);e.push({event:l,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(zi!==0){var s=new FormData(r,n);ic(t,{pending:!0,data:s,method:r.method,action:o},null,s)}}else typeof o=="function"&&(l.preventDefault(),s=new FormData(r,n),ic(t,{pending:!0,data:s,method:r.method,action:o},o,s))},currentTarget:r}]})}}for(Hl=0;Hl<Xd.length;Hl++)Ul=Xd[Hl],vm=Ul.toLowerCase(),bm=Ul[0].toUpperCase()+Ul.slice(1),Et(vm,"on"+bm);var Ul,vm,bm,Hl;Et(Dg,"onAnimationEnd");Et(Tg,"onAnimationIteration");Et(Mg,"onAnimationStart");Et("dblclick","onDoubleClick");Et("focusin","onFocus");Et("focusout","onBlur");Et(Cy,"onTransitionRun");Et(ky,"onTransitionStart");Et(Iy,"onTransitionCancel");Et(Eg,"onTransitionEnd");yo("onMouseEnter",["mouseout","mouseover"]);yo("onMouseLeave",["mouseout","mouseover"]);yo("onPointerEnter",["pointerout","pointerover"]);yo("onPointerLeave",["pointerout","pointerover"]);Ir("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ir("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ir("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ir("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ir("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ir("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Bn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Bn));function xv(e,a){a=(a&4)!==0;for(var t=0;t<e.length;t++){var i=e[t],r=i.event;i=i.listeners;e:{var o=void 0;if(a)for(var n=i.length-1;0<=n;n--){var l=i[n],s=l.instance,c=l.currentTarget;if(l=l.listener,s!==o&&r.isPropagationStopped())break e;o=l,r.currentTarget=c;try{o(r)}catch(u){hs(u)}r.currentTarget=null,o=s}else for(n=0;n<i.length;n++){if(l=i[n],s=l.instance,c=l.currentTarget,l=l.listener,s!==o&&r.isPropagationStopped())break e;o=l,r.currentTarget=c;try{o(r)}catch(u){hs(u)}r.currentTarget=null,o=s}}}}function Se(e,a){var t=a[ph];t===void 0&&(t=a[ph]=new Set);var i=e+"__bubble";t.has(i)||(vv(a,e,2,!1),t.add(i))}function Sd(e,a,t){var i=0;a&&(i|=4),vv(t,e,i,a)}var ql="_reactListening"+Math.random().toString(36).slice(2);function Mf(e){if(!e[ql]){e[ql]=!0,ug.forEach(function(t){t!=="selectionchange"&&(hw.has(t)||Sd(t,!1,e),Sd(t,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[ql]||(a[ql]=!0,Sd("selectionchange",!1,a))}}function vv(e,a,t,i){switch(_v(a)){case 2:var r=nL;break;case 8:r=lL;break;default:r=Ff}t=r.bind(null,a,t,e),r=void 0,!_d||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(r=!0),i?r!==void 0?e.addEventListener(a,t,{capture:!0,passive:r}):e.addEventListener(a,t,!0):r!==void 0?e.addEventListener(a,t,{passive:r}):e.addEventListener(a,t,!1)}function Cd(e,a,t,i,r){var o=i;if((a&1)===0&&(a&2)===0&&i!==null)e:for(;;){if(i===null)return;var n=i.tag;if(n===3||n===4){var l=i.stateNode.containerInfo;if(l===r)break;if(n===4)for(n=i.return;n!==null;){var s=n.tag;if((s===3||s===4)&&n.stateNode.containerInfo===r)return;n=n.return}for(;l!==null;){if(n=dr(l),n===null)return;if(s=n.tag,s===5||s===6||s===26||s===27){i=o=n;continue e}l=l.parentNode}}i=i.return}xg(function(){var c=o,u=jc(t),d=[];e:{var f=Bg.get(e);if(f!==void 0){var p=Us,b=e;switch(e){case"keypress":if(Wl(t)===0)break e;case"keydown":case"keyup":p=ey;break;case"focusin":b="focus",p=nd;break;case"focusout":b="blur",p=nd;break;case"beforeblur":case"afterblur":p=nd;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=wh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=_1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=oy;break;case Dg:case Tg:case Mg:p=j1;break;case Eg:p=ly;break;case"scroll":case"scrollend":p=U1;break;case"wheel":p=uy;break;case"copy":case"cut":case"paste":p=W1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Sh;break;case"submit":p=iy;break;case"toggle":case"beforetoggle":p=cy}var y=(a&4)!==0,C=!y&&(e==="scroll"||e==="scrollend"),h=y?f!==null?f+"Capture":null:f;y=[];for(var g=c,m;g!==null;){var x=g;if(m=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||m===null||h===null||(x=Cn(g,h),x!=null&&y.push(Rn(g,x,m))),C)break;g=g.return}0<y.length&&(f=new p(f,b,null,t,u),d.push({event:f,listeners:y}))}}if((a&7)===0){e:{if(p=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",p&&t!==qd&&(b=t.relatedTarget||t.fromElement)&&(dr(b)||b[Bo]))break e;(f||p)&&(b=u.window===u?u:(p=u.ownerDocument)?p.defaultView||p.parentWindow:window,f?(p=t.relatedTarget||t.toElement,f=c,p=p?dr(p):null,p!==null&&(C=Hn(p),y=p.tag,p!==C||y!==5&&y!==27&&y!==6)&&(p=null)):(f=null,p=c),f!==p&&(y=wh,x="onMouseLeave",h="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(y=Sh,x="onPointerLeave",h="onPointerEnter",g="pointer"),C=f==null?b:ln(f),m=p==null?b:ln(p),b=new y(x,g+"leave",f,t,u),b.target=C,b.relatedTarget=m,x=null,dr(u)===c&&(y=new y(h,g+"enter",p,t,u),y.target=m,y.relatedTarget=C,x=y),C=x,y=f&&p?Td(f,p,mw):null,f!==null&&ym(d,b,f,y,!1),p!==null&&C!==null&&ym(d,C,p,y,!0)))}e:{if(f=c?ln(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var L=Ah;else if(Ih(f))if(Sg)L=wy;else{L=by;var I=vy}else p=f.nodeName,!p||p.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?c&&Vc(c.elementType)&&(L=Ah):L=yy;if(L&&(L=L(e,c))){Lg(d,L,t,u);break e}I&&I(e,f,c)}switch(I=c?ln(c):window,e){case"focusin":(Ih(I)||I.contentEditable==="true")&&(ao=I,Vd=c,fn=null);break;case"focusout":fn=Vd=ao=null;break;case"mousedown":jd=!0;break;case"contextmenu":case"mouseup":case"dragend":jd=!1,Eh(d,t,u);break;case"selectionchange":if(Sy)break;case"keydown":case"keyup":Eh(d,t,u)}var k;if(Qc)e:{switch(e){case"compositionstart":var D="onCompositionStart";break e;case"compositionend":D="onCompositionEnd";break e;case"compositionupdate":D="onCompositionUpdate";break e}D=void 0}else eo?yg(e,t)&&(D="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(D="onCompositionStart");D&&(bg&&t.locale!=="ko"&&(eo||D!=="onCompositionStart"?D==="onCompositionEnd"&&eo&&(k=vg()):(Bi=u,Xc="value"in Bi?Bi.value:Bi.textContent,eo=!0)),I=Ns(c,D),0<I.length&&(D=new Lh(D,e,null,t,u),d.push({event:D,listeners:I}),k?D.data=k:(k=wg(t),k!==null&&(D.data=k)))),(k=py?hy(e,t):my(e,t))&&(D=Ns(c,"onBeforeInput"),0<D.length&&(I=new Lh("onBeforeInput","beforeinput",null,t,u),d.push({event:I,listeners:D}),I.data=k)),pw(d,e,c,t,u)}xv(d,a)})}function Rn(e,a,t){return{instance:e,listener:a,currentTarget:t}}function Ns(e,a){for(var t=a+"Capture",i=[];e!==null;){var r=e,o=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||o===null||(r=Cn(e,t),r!=null&&i.unshift(Rn(e,r,o)),r=Cn(e,a),r!=null&&i.push(Rn(e,r,o))),e.tag===3)return i;e=e.return}return[]}function mw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function ym(e,a,t,i,r){for(var o=a._reactName,n=[];t!==null&&t!==i;){var l=t,s=l.alternate,c=l.stateNode;if(l=l.tag,s!==null&&s===i)break;l!==5&&l!==26&&l!==27||c===null||(s=c,r?(c=Cn(t,o),c!=null&&n.unshift(Rn(t,c,s))):r||(c=Cn(t,o),c!=null&&n.push(Rn(t,c,s)))),t=t.return}n.length!==0&&e.push({event:a,listeners:n})}var gw=/\r\n?/g,xw=/\u0000|\uFFFD/g;function wm(e){return(typeof e=="string"?e:""+e).replace(gw,`
`).replace(xw,"")}function bv(e,a){return a=wm(a),wm(e)===a}function Ue(e,a,t,i,r,o){switch(t){case"children":if(typeof i=="string")a==="body"||a==="textarea"&&i===""||wo(e,i);else if(typeof i=="number"||typeof i=="bigint")a!=="body"&&wo(e,""+i);else return;break;case"className":Al(e,"class",i);break;case"tabIndex":Al(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Al(e,t,i);break;case"style":gg(e,i,o);return;case"data":if(a!=="object"){Al(e,"data",i);break}case"src":case"href":if(i===""&&(a!=="a"||t!=="href")){e.removeAttribute(t);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(t);break}i=jl(i),e.setAttribute(t,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(t==="formAction"?(a!=="input"&&Ue(e,a,"name",r.name,r,null),Ue(e,a,"formEncType",r.formEncType,r,null),Ue(e,a,"formMethod",r.formMethod,r,null),Ue(e,a,"formTarget",r.formTarget,r,null)):(Ue(e,a,"encType",r.encType,r,null),Ue(e,a,"method",r.method,r,null),Ue(e,a,"target",r.target,r,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(t);break}i=jl(i),e.setAttribute(t,i);break;case"onClick":i!=null&&(e.onclick=Xt);return;case"onScroll":i!=null&&Se("scroll",e);return;case"onScrollEnd":i!=null&&Se("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(E(61));if(t=i.__html,t!=null){if(r.children!=null)throw Error(E(60));o?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}t=jl(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(t,i):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":i===!0?e.setAttribute(t,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(t,i):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(t,i):e.removeAttribute(t);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(t):e.setAttribute(t,i);break;case"popover":Se("beforetoggle",e),Se("toggle",e),Vl(e,"popover",i);break;case"xlinkActuate":ni(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":ni(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":ni(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":ni(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":ni(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":ni(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":ni(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":ni(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":ni(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Vl(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=O1.get(t)||t,Vl(e,t,i);else return}De=!0}function Dc(e,a,t,i,r,o){switch(t){case"style":gg(e,i,o);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(E(61));if(t=i.__html,t!=null){if(r.children!=null)throw Error(E(60));o?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof i=="string")wo(e,i);else if(typeof i=="number"||typeof i=="bigint")wo(e,""+i);else return;break;case"onScroll":i!=null&&Se("scroll",e);return;case"onScrollEnd":i!=null&&Se("scrollend",e);return;case"onClick":i!=null&&(e.onclick=Xt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!dg.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),o=t.slice(2,r?t.length-7:void 0),a=e[Za]||null,a=a!=null?a[t]:null,typeof a=="function"&&e.removeEventListener(o,a,r),typeof i=="function")){typeof a!="function"&&a!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(o,i,r);break e}De=!0,t in e?e[t]=i:i===!0?e.setAttribute(t,""):Vl(e,t,i)}return}De=!0}function Ea(e,a,t){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Se("error",e),Se("load",e);var i=!1,r=!1,o;for(o in t)if(t.hasOwnProperty(o)){var n=t[o];if(n!=null)switch(o){case"src":i=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(E(137,a));default:Ue(e,a,o,n,t,null)}}r&&Ue(e,a,"srcSet",t.srcSet,t,null),i&&Ue(e,a,"src",t.src,t,null);return;case"input":Se("invalid",e);var l=o=n=r=null,s=null,c=null;for(i in t)if(t.hasOwnProperty(i)){var u=t[i];if(u!=null)switch(i){case"name":r=u;break;case"type":n=u;break;case"checked":s=u;break;case"defaultChecked":c=u;break;case"value":o=u;break;case"defaultValue":l=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(E(137,a));break;default:Ue(e,a,i,u,t,null)}}pg(e,o,l,s,c,n,r,!1);return;case"select":Se("invalid",e),i=n=o=null;for(r in t)if(t.hasOwnProperty(r)&&(l=t[r],l!=null))switch(r){case"value":o=l;break;case"defaultValue":n=l;break;case"multiple":i=l;default:Ue(e,a,r,l,t,null)}a=o,t=n,e.multiple=!!i,a!=null?uo(e,!!i,a,!1):t!=null&&uo(e,!!i,t,!0);return;case"textarea":Se("invalid",e),o=r=i=null;for(n in t)if(t.hasOwnProperty(n)&&(l=t[n],l!=null))switch(n){case"value":i=l;break;case"defaultValue":r=l;break;case"children":o=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(E(91));break;default:Ue(e,a,n,l,t,null)}mg(e,i,r,o);return;case"option":for(s in t)if(t.hasOwnProperty(s)&&(i=t[s],i!=null))switch(s){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:Ue(e,a,s,i,t,null)}return;case"dialog":Se("beforetoggle",e),Se("toggle",e),Se("cancel",e),Se("close",e);break;case"iframe":case"object":Se("load",e);break;case"video":case"audio":for(i=0;i<Bn.length;i++)Se(Bn[i],e);break;case"image":Se("error",e),Se("load",e);break;case"details":Se("toggle",e);break;case"embed":case"source":case"link":Se("error",e),Se("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in t)if(t.hasOwnProperty(c)&&(i=t[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(E(137,a));default:Ue(e,a,c,i,t,null)}return;default:if(Vc(a)){for(u in t)t.hasOwnProperty(u)&&(i=t[u],i!==void 0&&Dc(e,a,u,i,t,void 0));return}}for(l in t)t.hasOwnProperty(l)&&(i=t[l],i!=null&&Ue(e,a,l,i,t,null))}var vw={};function bw(e,a,t,i){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,o=null,n=null,l=null,s=null,c=null,u=null;for(p in t){var d=t[p];if(t.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":s=d;default:i.hasOwnProperty(p)||Ue(e,a,p,null,i,d)}}for(var f in i){var p=i[f];if(d=t[f],i.hasOwnProperty(f)&&(p!=null||d!=null))switch(f){case"type":p!==d&&(De=!0),o=p;break;case"name":p!==d&&(De=!0),r=p;break;case"checked":p!==d&&(De=!0),c=p;break;case"defaultChecked":p!==d&&(De=!0),u=p;break;case"value":p!==d&&(De=!0),n=p;break;case"defaultValue":p!==d&&(De=!0),l=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(E(137,a));break;default:p!==d&&Ue(e,a,f,p,i,d)}}Ud(e,n,l,s,c,u,o,r);return;case"select":p=n=l=f=null;for(o in t)if(s=t[o],t.hasOwnProperty(o)&&s!=null)switch(o){case"value":break;case"multiple":p=s;default:i.hasOwnProperty(o)||Ue(e,a,o,null,i,s)}for(r in i)if(o=i[r],s=t[r],i.hasOwnProperty(r)&&(o!=null||s!=null))switch(r){case"value":o!==s&&(De=!0),f=o;break;case"defaultValue":o!==s&&(De=!0),l=o;break;case"multiple":o!==s&&(De=!0),n=o;default:o!==s&&Ue(e,a,r,o,i,s)}a=l,t=n,i=p,f!=null?uo(e,!!t,f,!1):!!i!=!!t&&(a!=null?uo(e,!!t,a,!0):uo(e,!!t,t?[]:"",!1));return;case"textarea":p=f=null;for(l in t)if(r=t[l],t.hasOwnProperty(l)&&r!=null&&!i.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:Ue(e,a,l,null,i,r)}for(n in i)if(r=i[n],o=t[n],i.hasOwnProperty(n)&&(r!=null||o!=null))switch(n){case"value":r!==o&&(De=!0),f=r;break;case"defaultValue":r!==o&&(De=!0),p=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(E(91));break;default:r!==o&&Ue(e,a,n,r,i,o)}hg(e,f,p);return;case"option":for(var b in t)if(f=t[b],t.hasOwnProperty(b)&&f!=null&&!i.hasOwnProperty(b))switch(b){case"selected":e.selected=!1;break;default:Ue(e,a,b,null,i,f)}for(s in i)if(f=i[s],p=t[s],i.hasOwnProperty(s)&&f!==p&&(f!=null||p!=null))switch(s){case"selected":f!==p&&(De=!0),e.selected=f&&typeof f!="function"&&typeof f!="symbol";break;default:Ue(e,a,s,f,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var y in t)f=t[y],t.hasOwnProperty(y)&&f!=null&&!i.hasOwnProperty(y)&&Ue(e,a,y,null,i,f);for(c in i)if(f=i[c],p=t[c],i.hasOwnProperty(c)&&f!==p&&(f!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(E(137,a));break;default:Ue(e,a,c,f,i,p)}return;default:if(Vc(a)){for(var C in t)f=t[C],t.hasOwnProperty(C)&&f!==void 0&&!i.hasOwnProperty(C)&&Dc(e,a,C,void 0,i,f);for(u in i)f=i[u],p=t[u],!i.hasOwnProperty(u)||f===p||f===void 0&&p===void 0||Dc(e,a,u,f,i,p);return}}for(var h in t)f=t[h],t.hasOwnProperty(h)&&f!=null&&!i.hasOwnProperty(h)&&Ue(e,a,h,null,i,f);for(d in i)f=i[d],p=t[d],!i.hasOwnProperty(d)||f===p||f==null&&p==null||Ue(e,a,d,f,i,p)}function Lm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function yw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,t=performance.getEntriesByType("resource"),i=0;i<t.length;i++){var r=t[i],o=r.transferSize,n=r.initiatorType,l=r.duration;if(o&&l&&Lm(n)){for(n=0,l=r.responseEnd,i+=1;i<t.length;i++){var s=t[i],c=s.startTime;if(c>l)break;var u=s.transferSize,d=s.initiatorType;u&&Lm(d)&&(s=s.responseEnd,n+=u*(s<l?1:(l-c)/(s-c)))}if(--i,a+=8*(o+n)/(r.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Tc=null,Mc=null;function Pn(e){return e.nodeType===9?e:e.ownerDocument}function Sm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function yv(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function wv(e,a,t,i){return t=Pn(t).createElement(e),t[Aa]=i,t[Za]=a,Ea(t,e,a),Ca(t),t}function Ec(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var kd=null;function ww(){var e=window.event;return e&&e.type==="popstate"?e===kd?!1:(kd=e,!0):(kd=null,!1)}var Ef=typeof setTimeout=="function"?setTimeout:void 0,Lw=typeof clearTimeout=="function"?clearTimeout:void 0,Cm=typeof Promise=="function"?Promise:void 0,km=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ef,Sw=typeof queueMicrotask=="function"?queueMicrotask:typeof Cm<"u"?function(e){return Cm.resolve(null).then(e).catch(Cw)}:Ef;function Cw(e){setTimeout(function(){throw e})}function $i(e){return e==="head"}function Im(e,a){var t=a,i=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(i===0){e.removeChild(r),Eo(a);return}i--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")i++;else if(t==="html")Ad(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Ad(t);for(var o=t.firstChild;o;){var n=o.nextSibling,l=o.nodeName;o[Gn]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&o.rel.toLowerCase()==="stylesheet"||t.removeChild(o),o=n}}else t==="body"&&Ad(e.ownerDocument.body);t=r}while(t);Eo(a)}function Am(e,a){var t=e;e=0;do{var i=t.nextSibling;if(t.nodeType===1?a?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(a?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),i&&i.nodeType===8)if(t=i.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=i}while(t)}function Lv(e,a,t){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(a=e.getClientRects(),a.length===1)var i=1;else for(var r=i=0;r<a.length;r++){var o=a[r];0<o.width&&0<o.height&&i++}i===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function Sv(e,a){e=e.style,a=a.style;var t=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(t=a.display,e.display=t==null||typeof t=="boolean"?"":t,t=a.margin,t!=null?e.margin=t:(t=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function Cv(e,a,t){return t=t.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function Bc(e){var a=e.getBoundingClientRect(),t=getComputedStyle(e);return Cv(a,t,e)}function kw(e){var a=e.getBoundingClientRect();a=new DOMRect(a.x+2e4,a.y+2e4,a.width,a.height);var t=getComputedStyle(e);return Cv(a,t,e)}function Iw(e){return e.documentElement.clientHeight}function Aw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Dw(e,a,t,i,r,o,n,l,s){var c=a.nodeType===9?a:a.ownerDocument;try{var u=c.startViewTransition({update:function(){var f=c.defaultView,p=f.navigation&&f.navigation.transition,b=c.fonts.status;i();var y=[];if(b==="loaded"&&(Iw(c),c.fonts.status==="loading"&&y.push(c.fonts.ready)),b=y.length,e!==null)for(var C=e.suspenseyImages,h=0,g=0;g<C.length;g++){var m=C[g];if(!m.complete){var x=m.getBoundingClientRect();if(0<x.bottom&&0<x.right&&x.top<f.innerHeight&&x.left<f.innerWidth){if(h+=zv(m),h>ns){y.length=b;break}m=new Promise(Aw.bind(m)),y.push(m)}}}if(0<y.length)return f=Promise.race([Promise.all(y),new Promise(function(L){return setTimeout(L,500)})]).then(r,r),(p?Promise.allSettled([p.finished,f]):f).then(o,o);if(r(),p)return p.finished.then(o,o);o()},types:t});c.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var f=c.documentElement.getAnimations({subtree:!0}),p=0;p<f.length;p++){var b=f[p],y=b.effect,C=y.pseudoElement;if(C!=null&&C.startsWith("::view-transition")){d.push(b),b=y.getKeyframes();for(var h=C=void 0,g=!0,m=0;m<b.length;m++){var x=b[m],L=x.width;if(C===void 0)C=L;else if(C!==L){g=!1;break}if(L=x.height,h===void 0)h=L;else if(h!==L){g=!1;break}delete x.width,delete x.height,x.transform==="none"&&delete x.transform}g&&C!==void 0&&h!==void 0&&(y.setKeyframes(b),g=getComputedStyle(y.target,y.pseudoElement),g.width!==C||g.height!==h)&&(g=b[0],g.width=C,g.height=h,g=b[b.length-1],g.width=C,g.height=h,y.setKeyframes(b))}}n()},function(f){c.__reactViewTransition===u&&(c.__reactViewTransition=null);try{if(typeof f=="object"&&f!==null)switch(f.name){case"InvalidStateError":(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null)}f!==null&&s(f)}finally{i(),r(),n()}}),u.finished.finally(function(){for(var f=0;f<d.length;f++)d[f].cancel();c.__reactViewTransition===u&&(c.__reactViewTransition=null),l()}),u}catch{return i(),r(),n(),null}}function cr(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}cr.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:Qe({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)};cr.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,t=e.getAnimations({subtree:!0}),i=[],r=0;r<t.length;r++){var o=t[r].effect;o!==null&&o.target===e&&o.pseudoElement===a&&i.push(t[r])}return i};cr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function kv(e){return{name:e,group:new cr("group",e),imagePair:new cr("image-pair",e),old:new cr("old",e),new:new cr("new",e)}}function ft(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ft.prototype.addEventListener=function(e,a,t){var i=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(i=t.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(Iv(o,e,a,t)===-1){var n=this,l=a;t!=null&&typeof t!="boolean"&&t.once===!0&&(l=function(s){n.removeEventListener(e,a,t),typeof a=="function"?a.call(this,s):a.handleEvent(s)}),i!==null&&(r=n.removeEventListener.bind(n,e,a,t),i.addEventListener("abort",r,{once:!0}),r=i.removeEventListener.bind(i,"abort",r)),i=Ao(t),o.push({type:e,listener:a,optionsOrUseCapture:t,attachedListener:l,cleanup:r}),Qa(this._fragmentFiber.child,!1,Tw,e,l,i)}this._eventListeners=o}};function Tw(e,a,t,i){return va(e).addEventListener(a,t,i),!1}ft.prototype.removeEventListener=function(e,a,t){var i=this._eventListeners;if(i!==null&&(a=Iv(i,e,a,t),a!==-1)){var r=i[a];t=r.attachedListener;var o=r.cleanup;r=Ao(r.optionsOrUseCapture),Qa(this._fragmentFiber.child,!1,Mw,e,t,r),i.splice(a,1),o!==null&&o()}};function Mw(e,a,t,i){return va(e).removeEventListener(a,t,i),!1}function Ao(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Dm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Iv(e,a,t,i){if(e.length===0)return-1;i=Dm(i);for(var r=0;r<e.length;r++){var o=e[r];if(o.type===a&&o.listener===t&&Dm(o.optionsOrUseCapture)===i)return r}return-1}ft.prototype.dispatchEvent=function(e){var a=kr(this._fragmentFiber);if(a===null)return!0;a=va(a);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var i=a.nodeType===9?a.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var o=t[r];i.addEventListener(o.type,o.attachedListener,Ao(o.optionsOrUseCapture))}if(a.appendChild(i),e=i.dispatchEvent(e),t)for(r=0;r<t.length;r++)o=t[r],i.removeEventListener(o.type,o.attachedListener,Ao(o.optionsOrUseCapture));return a.removeChild(i),e}return a.dispatchEvent(e)};ft.prototype.focus=function(e){Qa(this._fragmentFiber.child,!0,Av,e,void 0,void 0)};function Av(e,a){return e.tag===6?!1:(e=va(e),_w(e,a))}ft.prototype.focusLast=function(e){var a=[];Qa(this._fragmentFiber.child,!0,Bf,a,void 0,void 0);for(var t=a.length-1;0<=t&&!Av(a[t],e);t--);};function Bf(e,a){return a.push(e),!1}ft.prototype.blur=function(){var e=kr(this._fragmentFiber);e!==null&&(e=va(e),e=Pn(e).activeElement,e!==null&&Qa(this._fragmentFiber.child,!1,Ew,e,void 0,void 0))};function Ew(e,a){return e.tag===6?!1:(e=va(e),e===a||e.contains(a)?(a.blur(),!0):!1)}ft.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Qa(this._fragmentFiber.child,!1,Bw,e,void 0,void 0)};function Bw(e,a){return e.tag===6||(e=va(e),a.observe(e)),!1}ft.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),Qa(this._fragmentFiber.child,!1,Rw,e,void 0,void 0);for(var t=a=0;t<Tt.length;t++){var i=Tt[t];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Tt[a++]=i}Tt.length=a}};function Rw(e,a){return e.tag===6||(e=va(e),a.unobserve(e)),!1}var Tt=[],Id=!1;function Pw(e,a,t){Tt.push({fragmentInstance:e,observer:a,instance:t}),Id||(Id=!0,Gw(function(){Id=!1;var i=Tt;Tt=[];for(var r=0;r<i.length;r++){var o=i[r];o.observer.unobserve(o.instance)}}))}ft.prototype.getClientRects=function(){var e=[];return Qa(this._fragmentFiber.child,!1,Nw,e,void 0,void 0),e};function Nw(e,a){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),a.push.apply(a,t.getClientRects())}else e=va(e),a.push.apply(a,e.getClientRects());return!1}ft.prototype.getRootNode=function(e){var a=kr(this._fragmentFiber);return a===null?this:va(a).getRootNode(e)};ft.prototype.compareDocumentPosition=function(e){var a=kr(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];Qa(this._fragmentFiber.child,!1,Bf,t,void 0,void 0);var i=va(a);if(t.length===0){if(t=i,lh(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(t=a)}a=this._fragmentFiber;var r=i=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=Zm(a)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=va(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=va(t[0]),r=va(t[t.length-1]);var o=lh(this._fragmentFiber)?a.parentElement:i;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=o.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var n=a.compareDocumentPosition(e),l=r.compareDocumentPosition(e),s=n&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=i&&o&&n&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,a=i&&a===e||o&&r===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&a===e||!o&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:n,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||zw(a,this._fragmentFiber,t[0],t[t.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function zw(e,a,t,i,r){var o=dr(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===a||o.alternate===a)){t=!0;break e}o=o.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=r.ownerDocument,r===o||r===o.documentElement||r===o.body;e:{for(o=a,a=kr(a);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==a&&o.alternate!==a)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!o)&&!(a=o===t)&&(a=Td(t,o,sh),a===null?a=!1:(Qa(a,!0,f1,o,t),o=Kr,Kr=null,a=o!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!o)&&!(a=o===i)&&(a=Td(i,o,sh),a===null?a=!1:(Qa(a,!0,p1,o,i),o=Kr,Dd=Kr=null,a=o!==null)),a):!1}function Tm(e,a){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ft.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(E(566));var a=[];Qa(this._fragmentFiber.child,!1,Bf,a,void 0,void 0);var t=e!==!1;if(a.length===0){var i=Zm(this._fragmentFiber);if(i=t?i[1]||i[0]||kr(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=va(i),Tm(e,t);return}if(i=va(i),i.nodeType!==9){if(i.nodeType===11){t="host"in i?i.host:null,t!==null&&t.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=t?a.length-1:0;i!==(t?-1:a.length);){var r=a[i];r.tag===6?(r=va(r),Tm(r,t)):va(r).scrollIntoView(e),i+=t?-1:1}};function Fw(e,a){return e=va(e),Dv(e,a),!1}function Dv(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function Tv(e,a){var t=a._eventListeners;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];e.addEventListener(r.type,r.attachedListener,Ao(r.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(o){for(var n=0,l=0;l<Tt.length;l++){var s=Tt[l];(s.fragmentInstance!==a||s.observer!==o||s.instance!==e)&&(Tt[n++]=s)}Tt.length=n,o.observe(e)}),Dv(e,a))}function Ow(e,a){var t=a._eventListeners;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];e.removeEventListener(r.type,r.attachedListener,Ao(r.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(o){typeof o.rootMargin=="string"?Pw(a,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function Rc(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var t=a;switch(a=a.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Rc(t),Hs(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function Hw(e,a,t,i){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Gn])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var o=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=Ct(e.nextSibling),e===null)break}return null}function Uw(e,a,t){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ct(e.nextSibling),e===null))return null;return e}function Mv(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ct(e.nextSibling),e===null))return null;return e}function Pc(e){return e.data==="$?"||e.data==="$~"}function Rf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function qw(e,a){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||t.readyState!=="loading")a();else{var i=function(){a(),t.removeEventListener("DOMContentLoaded",i)};t.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Ct(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var Nc=null;function Mm(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(a===0)return Ct(e.nextSibling);a--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||a++}e=e.nextSibling}return null}function Em(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(a===0)return e;a--}else t!=="/$"&&t!=="/&"||a++}e=e.previousSibling}return null}function _w(e,a){function t(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return i}function Gw(e){km(function(){km(function(a){return e(a)})})}function Ev(e,a,t){switch(a=Pn(t),e){case"html":if(e=a.documentElement,!e)throw Error(E(452));return e;case"head":if(e=a.head,!e)throw Error(E(453));return e;case"body":if(e=a.body,!e)throw Error(E(454));return e;default:throw Error(E(451))}}function Bv(e,a,t){for(var i in t){var r=t[i];t.hasOwnProperty(i)&&r!=null&&Ue(e,a,i,null,vw,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Xt&&(e.onclick=null),Hs(e)}function Ad(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);Hs(e)}var kt=new Map,Bm=new Set;function Nn(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var yi=Re.d;Re.d={f:Vw,r:jw,D:Xw,C:Ww,L:Qw,m:Zw,X:Yw,S:Kw,M:Jw};function Vw(){var e=yi.f(),a=$s();return e||a}function jw(e){var a=Ro(e);a!==null&&a.tag===5&&a.type==="form"?gx(a):yi.r(e)}var Fo=typeof document>"u"?null:document;function Rv(e,a,t){var i=Fo;if(i&&typeof a=="string"&&a){var r=wt(a);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),Bm.has(r)||(Bm.add(r),e={rel:e,crossOrigin:t,href:a},i.querySelector(r)===null&&(a=i.createElement("link"),Ea(a,"link",e),Ca(a),i.head.appendChild(a)))}}function Xw(e){yi.D(e),Rv("dns-prefetch",e,null)}function Ww(e,a){yi.C(e,a),Rv("preconnect",e,a)}function Qw(e,a,t){yi.L(e,a,t);var i=Fo;if(i&&e&&a){var r='link[rel="preload"][as="'+wt(a)+'"]';a==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+wt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+wt(t.imageSizes)+'"]')):r+='[href="'+wt(e)+'"]';var o=r;switch(a){case"style":o=Do(e);break;case"script":o=Oo(e)}if(!(kt.has(o)||(e=Qe({rel:"preload",href:a==="image"&&t&&t.imageSrcSet?void 0:e,as:a},t),kt.set(o,e),i.querySelector(r)!==null||a==="style"&&i.querySelector(Zn(o))||a==="script"&&i.querySelector(Kn(o))))){var n=i.createElement("link");Ea(n,"link",e),a==="style"&&(n[ps]=!0,n.onload=n.onerror=function(){sg(n)}),Ca(n),i.head.appendChild(n)}}}function Zw(e,a){yi.m(e,a);var t=Fo;if(t&&e){var i=a&&typeof a.as=="string"?a.as:"script",r='link[rel="modulepreload"][as="'+wt(i)+'"][href="'+wt(e)+'"]',o=r;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Oo(e)}if(!kt.has(o)&&(e=Qe({rel:"modulepreload",href:e},a),kt.set(o,e),t.querySelector(r)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Kn(o)))return}i=t.createElement("link"),Ea(i,"link",e),Ca(i),t.head.appendChild(i)}}}function Kw(e,a,t){yi.S(e,a,t);var i=Fo;if(i&&e){var r=so(i).hoistableStyles,o=Do(e);a=a||"default";var n=r.get(o);if(!n){var l={loading:0,preload:null};if(n=i.querySelector(Zn(o)))l.loading=5;else{e=Qe({rel:"stylesheet",href:e,"data-precedence":a},t),(t=kt.get(o))&&Pf(e,t);var s=n=i.createElement("link");Ca(s),Ea(s,"link",e),s._p=new Promise(function(c,u){s.onload=c,s.onerror=u}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,rs(n,a,i)}n={type:"stylesheet",instance:n,count:1,state:l},r.set(o,n)}}}function Yw(e,a){yi.X(e,a);var t=Fo;if(t&&e){var i=so(t).hoistableScripts,r=Oo(e),o=i.get(r);o||(o=t.querySelector(Kn(r)),o||(e=Qe({src:e,async:!0},a),(a=kt.get(r))&&Nf(e,a),o=t.createElement("script"),Ca(o),Ea(o,"link",e),t.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},i.set(r,o))}}function Jw(e,a){yi.M(e,a);var t=Fo;if(t&&e){var i=so(t).hoistableScripts,r=Oo(e),o=i.get(r);o||(o=t.querySelector(Kn(r)),o||(e=Qe({src:e,async:!0,type:"module"},a),(a=kt.get(r))&&Nf(e,a),o=t.createElement("script"),Ca(o),Ea(o,"link",e),t.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},i.set(r,o))}}function Rm(e,a,t,i){var r=(r=Fi.current)?Nn(r):null;if(!r)throw Error(E(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Do(t.href),a=so(r).hoistableStyles,i=a.get(t),i||(i={type:"style",instance:null,count:0,state:null},a.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Do(t.href);var o=so(r).hoistableStyles,n=o.get(e);if(n||(r=r.ownerDocument||r,n={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,n),(o=r.querySelector(Zn(e)))?o._p||(n.instance=o,n.state.loading=5):(o=kt.get(e),o||(o={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},kt.set(e,o)),$w(r,e,o,n.state))),a&&i===null)throw Error(E(528,""));return n}if(a&&i!==null)throw Error(E(529,""));return null;case"script":return a=t.async,t=t.src,typeof t=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(t=Oo(t),a=so(r).hoistableScripts,i=a.get(t),i||(i={type:"script",instance:null,count:0,state:null},a.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(E(444,e))}}function Do(e){return'href="'+wt(e)+'"'}function Zn(e){return'link[rel="stylesheet"]['+e+"]"}function Pv(e){return Qe({},e,{"data-precedence":e.precedence,precedence:null})}function $w(e,a,t,i){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[ps]!==!0){i.loading=1;return}}else a=e.createElement("link"),a[ps]=!0,a.onload=a.onerror=sg.bind(null,a),Ea(a,"link",t),Ca(a),e.head.appendChild(a);i.preload=a,a.addEventListener("load",function(){return i.loading|=1}),a.addEventListener("error",function(){return i.loading|=2})}function Oo(e){return'[src="'+wt(e)+'"]'}function Kn(e){return"script[async]"+e}function Pm(e,a,t){if(a.count++,a.instance===null)switch(a.type){case"style":var i=e.querySelector('style[data-href~="'+wt(t.href)+'"]');if(i)return a.instance=i,Ca(i),i;var r=Qe({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),Ca(i),Ea(i,"style",r),rs(i,t.precedence,e),a.instance=i;case"stylesheet":r=Do(t.href);var o=e.querySelector(Zn(r));if(o)return a.state.loading|=4,a.instance=o,Ca(o),o;i=Pv(t),(r=kt.get(r))&&Pf(i,r),o=(e.ownerDocument||e).createElement("link"),Ca(o);var n=o;return n._p=new Promise(function(l,s){n.onload=l,n.onerror=s}),Ea(o,"link",i),a.state.loading|=4,rs(o,t.precedence,e),a.instance=o;case"script":return o=Oo(t.src),(r=e.querySelector(Kn(o)))?(a.instance=r,Ca(r),r):(i=t,(r=kt.get(o))&&(i=Qe({},t),Nf(i,r)),e=e.ownerDocument||e,r=e.createElement("script"),Ca(r),Ea(r,"link",i),e.head.appendChild(r),a.instance=r);case"void":return null;default:throw Error(E(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(i=a.instance,a.state.loading|=4,rs(i,t.precedence,e));return a.instance}function rs(e,a,t){for(var i=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=i.length?i[i.length-1]:null,o=r,n=0;n<i.length;n++){var l=i[n];if(l.dataset.precedence===a)o=l;else if(o!==r)break}o?o.parentNode.insertBefore(e,o.nextSibling):(a=t.nodeType===9?t.head:t,a.insertBefore(e,a.firstChild))}function Pf(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function Nf(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var os=null;function Nm(e,a,t){if(os===null){var i=new Map,r=os=new Map;r.set(t,i)}else r=os,i=r.get(t),i||(i=new Map,r.set(t,i));if(i.has(e))return i;for(i.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var o=t[r];if(!(o[Gn]||o[Aa]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var n=o.getAttribute(a)||"";n=e+n;var l=i.get(n);l?l.push(o):i.set(n,[o])}}return i}function zc(e,a,t){e=e.ownerDocument||e,e.head.insertBefore(t,a==="title"?e.querySelector("head > title"):null)}function eL(e,a,t){if(t===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence=="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function zm(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function Nv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function zv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Fm(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=zv(a),e.suspenseyImages.push(a)),e=iL.bind(e),a.decode().then(e,e))}function aL(e,a,t,i){if(t.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var r=Do(i.href),o=a.querySelector(Zn(r));if(o){a=o._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=zn.bind(e),a.then(e,e)),t.state.loading|=4,t.instance=o,Ca(o);return}o=a.ownerDocument||a,i=Pv(i),(r=kt.get(r))&&Pf(i,r),o=o.createElement("link"),Ca(o);var n=o;n._p=new Promise(function(l,s){n.onload=l,n.onerror=s}),Ea(o,"link",i),t.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,a),(a=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=zn.bind(e),a.addEventListener("load",t),a.addEventListener("error",t))}}var ns=0;function tL(e,a){return e.stylesheets&&e.count===0&&ls(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var i=setTimeout(function(){if(e.stylesheets&&ls(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+a);0<e.imgBytes&&ns===0&&(ns=62500*yw());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ls(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>ns?50:800)+a);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(r)}}:null}function Fv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ls(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function zn(){this.count--,Fv(this)}function iL(){this.imgCount--,Fv(this)}var zs=null;function ls(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,zs=new Map,a.forEach(rL,e),zs=null,zn.call(e))}function rL(e,a){if(!(a.state.loading&4)){var t=zs.get(e);if(t)var i=t.get(null);else{t=new Map,zs.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<r.length;o++){var n=r[o];(n.nodeName==="LINK"||n.getAttribute("media")!=="not all")&&(t.set(n.dataset.precedence,n),i=n)}i&&t.set(null,i)}r=a.instance,n=r.getAttribute("data-precedence"),o=t.get(n)||i,o===i&&t.set(null,r),t.set(n,r),this.count++,i=zn.bind(this),r.addEventListener("load",i),r.addEventListener("error",i),o?o.parentNode.insertBefore(r,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),a.state.loading|=4}}var To={$$typeof:jt,Provider:null,Consumer:null,_currentValue:fr,_currentValue2:fr,_threadCount:0};function oL(e,a,t,i,r,o,n,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ad(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ad(0),this.hiddenUpdates=ad(null),this.identifierPrefix=i,this.onUncaughtError=r,this.onCaughtError=o,this.onRecoverableError=n,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function Ov(e,a,t,i,r,o,n,l,s,c,u,d){return e=new oL(e,a,t,n,s,c,u,d,l),a=1,o===!0&&(a|=24),o=Xa(3,null,null,a),e.current=o,o.stateNode=e,a=ef(),a.refCount++,e.pooledCache=a,a.refCount++,o.memoizedState={element:i,isDehydrated:t,cache:a},rf(o),e}function Hv(e){return e?(e=ro,e):ro}function Uv(e,a,t,i,r,o){r=Hv(r),i.context===null?i.context=r:i.pendingContext=r,i=Hi(a),i.payload={element:t},o=o===void 0?null:o,o!==null&&(i.callback=o),t=Ui(e,i,a),t!==null&&(Wa(t,e,a),hn(t,e,a))}function Om(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<a?t:a}}function zf(e,a){Om(e,a),(e=e.alternate)&&Om(e,a)}function qv(e){if(e.tag===13||e.tag===31){var a=Dr(e,67108864);a!==null&&Wa(a,e,67108864),zf(e,67108864)}}function Hm(e){if(e.tag===13||e.tag===31){var a=dt();a=_c(a);var t=Dr(e,a);t!==null&&Wa(t,e,a),zf(e,a)}}var Mo=!0;function nL(e,a,t,i){var r=pe.T;pe.T=null;var o=Re.p;try{Re.p=2,Ff(e,a,t,i)}finally{Re.p=o,pe.T=r}}function lL(e,a,t,i){var r=pe.T;pe.T=null;var o=Re.p;try{Re.p=8,Ff(e,a,t,i)}finally{Re.p=o,pe.T=r}}function Ff(e,a,t,i){if(Mo){var r=Fc(i);if(r===null)Cd(e,a,i,Fs,t),Um(e,i);else if(uL(r,e,a,t,i))i.stopPropagation();else if(Um(e,i),a&4&&-1<sL.indexOf(e)){for(;r!==null;){var o=Ro(r);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var n=lr(o.pendingLanes);if(n!==0){var l=o;for(l.pendingLanes|=2,l.entangledLanes|=2;n;){var s=1<<31-ut(n);l.entanglements[1]|=s,n&=~s}$t(o),(Be&6)===0&&(Es=lt()+500,Qn(0,!1))}}break;case 31:case 13:l=Dr(o,2),l!==null&&Wa(l,o,2),$s(),zf(o,2)}if(o=Fc(i),o===null&&Cd(e,a,i,Fs,t),o===r)break;r=o}r!==null&&i.stopPropagation()}else Cd(e,a,i,null,t)}}function Fc(e){return e=jc(e),Of(e)}var Fs=null;function Of(e){if(Fs=null,e=dr(e),e!==null){var a=Hn(e);if(a===null)e=null;else{var t=a.tag;if(t===13){if(e=Xm(a),e!==null)return e;e=null}else if(t===31){if(e=Wm(a),e!==null)return e;e=null}else if(t===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return Fs=e,null}function _v(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(L1()){case $m:return 2;case eg:return 8;case fs:case S1:return 32;case ag:return 268435456;default:return 32}default:return 32}}var Oc=!1,Vi=null,ji=null,Xi=null,Fn=new Map,On=new Map,Mi=[],sL="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Um(e,a){switch(e){case"focusin":case"focusout":Vi=null;break;case"dragenter":case"dragleave":ji=null;break;case"mouseover":case"mouseout":Xi=null;break;case"pointerover":case"pointerout":Fn.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":On.delete(a.pointerId)}}function tn(e,a,t,i,r,o){return e===null||e.nativeEvent!==o?(e={blockedOn:a,domEventName:t,eventSystemFlags:i,nativeEvent:o,targetContainers:[r]},a!==null&&(a=Ro(a),a!==null&&qv(a)),e):(e.eventSystemFlags|=i,a=e.targetContainers,r!==null&&a.indexOf(r)===-1&&a.push(r),e)}function uL(e,a,t,i,r){switch(a){case"focusin":return Vi=tn(Vi,e,a,t,i,r),!0;case"dragenter":return ji=tn(ji,e,a,t,i,r),!0;case"mouseover":return Xi=tn(Xi,e,a,t,i,r),!0;case"pointerover":var o=r.pointerId;return Fn.set(o,tn(Fn.get(o)||null,e,a,t,i,r)),!0;case"gotpointercapture":return o=r.pointerId,On.set(o,tn(On.get(o)||null,e,a,t,i,r)),!0}return!1}function Gv(e){var a=dr(e.target);if(a!==null){var t=Hn(a);if(t!==null){if(a=t.tag,a===13){if(a=Xm(t),a!==null){e.blockedOn=a,fh(e.priority,function(){Hm(t)});return}}else if(a===31){if(a=Wm(t),a!==null){e.blockedOn=a,fh(e.priority,function(){Hm(t)});return}}else if(a===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ss(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var t=Fc(e.nativeEvent);if(t===null){t=e.nativeEvent;var i=new t.constructor(t.type,t);qd=i,t.target.dispatchEvent(i),qd=null}else return a=Ro(t),a!==null&&qv(a),e.blockedOn=t,!1;a.shift()}return!0}function qm(e,a,t){ss(e)&&t.delete(a)}function dL(){Oc=!1,Vi!==null&&ss(Vi)&&(Vi=null),ji!==null&&ss(ji)&&(ji=null),Xi!==null&&ss(Xi)&&(Xi=null),Fn.forEach(qm),On.forEach(qm)}function _l(e,a){e.blockedOn===a&&(e.blockedOn=null,Oc||(Oc=!0,ba.unstable_scheduleCallback(ba.unstable_NormalPriority,dL)))}var Gl=null;function _m(e){Gl!==e&&(Gl=e,ba.unstable_scheduleCallback(ba.unstable_NormalPriority,function(){Gl===e&&(Gl=null);for(var a=0;a<e.length;a+=3){var t=e[a],i=e[a+1],r=e[a+2];if(typeof i!="function"){if(Of(i||t)===null)continue;break}var o=Ro(t);o!==null&&(e.splice(a,3),a-=3,ic(o,{pending:!0,data:r,method:t.method,action:i},i,r))}}))}function Eo(e){function a(s){return _l(s,e)}Vi!==null&&_l(Vi,e),ji!==null&&_l(ji,e),Xi!==null&&_l(Xi,e),Fn.forEach(a),On.forEach(a);for(var t=0;t<Mi.length;t++){var i=Mi[t];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Mi.length&&(t=Mi[0],t.blockedOn===null);)Gv(t),t.blockedOn===null&&Mi.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(i=0;i<t.length;i+=3){var r=t[i],o=t[i+1],n=r[Za]||null;if(typeof o=="function")n||_m(t);else if(n){var l=null;if(o&&o.hasAttribute("formAction")){if(r=o,n=o[Za]||null)l=n.formAction;else if(Of(r)!==null)continue}else l=n.action;typeof l=="function"?t[i+1]=l:(t.splice(i,3),i-=3),_m(t)}}}function Vv(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(n){return r=n})},focusReset:"manual",scroll:"manual"})}function a(){r!==null&&(r(),r=null),i||setTimeout(t,20)}function t(){if(!i&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(t,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),r!==null&&(r(),r=null)}}}function Hf(e){this._internalRoot=e}tu.prototype.render=Hf.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(E(409));var t=a.current,i=dt();Uv(t,i,e,a,null,null)};tu.prototype.unmount=Hf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;Uv(e.current,2,null,e,null,null),$s(),a[Bo]=null}};function tu(e){this._internalRoot=e}tu.prototype.unstable_scheduleHydration=function(e){if(e){var a=lg();e={blockedOn:null,target:e,priority:a};for(var t=0;t<Mi.length&&a!==0&&a<Mi[t].priority;t++);Mi.splice(t,0,e),t===0&&Gv(e)}};var Gm=Vm.version;if(Gm!=="19.3.1")throw Error(E(527,Gm,"19.3.1"));Re.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(E(188)):(e=Object.keys(e).join(","),Error(E(268,e)));return e=c1(a),e=e!==null?Qm(e):null,e=e===null?null:e.stateNode,e};var cL={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:pe,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(rn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!rn.isDisabled&&rn.supportsFiber))try{Un=rn.inject(cL),st=rn}catch{}var rn;iu.createRoot=function(e,a){if(!jm(e))throw Error(E(299));var t=!1,i="",r=Cx,o=kx,n=Ix;return a!=null&&(a.unstable_strictMode===!0&&(t=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(o=a.onCaughtError),a.onRecoverableError!==void 0&&(n=a.onRecoverableError)),a=Ov(e,1,!1,null,null,t,i,null,r,o,n,Vv),e[Bo]=a.current,Mf(e),new Hf(a)};iu.hydrateRoot=function(e,a,t){if(!jm(e))throw Error(E(299));var i=!1,r="",o=Cx,n=kx,l=Ix,s=null;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(n=t.onCaughtError),t.onRecoverableError!==void 0&&(l=t.onRecoverableError),t.formState!==void 0&&(s=t.formState)),a=Ov(e,1,!0,a,t??null,i,r,s,o,n,l,Vv),a.context=Hv(null),t=a.current,i=dt(),i=_c(i),r=Hi(i),r.callback=null,Ui(t,r,i),t=i,a.current.lanes=t,_n(a,t),$t(a),e[Bo]=a.current,Mf(e),new tu(a)};iu.version="19.3.1"});var Qv=Ot((LC,Wv)=>{"use strict";function Xv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Xv)}catch(e){console.error(e)}}Xv(),Wv.exports=jv()});var Kv=Ot(ru=>{"use strict";var fL=Symbol.for("react.transitional.element"),pL=Symbol.for("react.fragment");function Zv(e,a,t){var i=null;if(t!==void 0&&(i=""+t),a.key!==void 0&&(i=""+a.key),"key"in a){t={};for(var r in a)r!=="key"&&(t[r]=a[r])}else t=a;return a=t.ref,{$$typeof:fL,type:e,key:i,ref:a!==void 0?a:null,props:t}}ru.Fragment=pL;ru.jsx=Zv;ru.jsxs=Zv});var Ve=Ot((CC,Yv)=>{"use strict";Yv.exports=Kv()});var Le=fe(ta(),1),v0=fe(Qv(),1);var de=fe(ta(),1),Ka=fe(ta(),1),ze=fe(ta(),1),T=fe(Ve(),1),Pe=fe(Ve(),1),da=fe(ta(),1),aa=fe(Ve(),1),Ne=fe(ta(),1),je=fe(Ve(),1),se=fe(Ve(),1),ai=fe(ta(),1),tr=fe(ta(),1),Y=fe(Ve(),1),sa=fe(ta(),1),ae=fe(Ve(),1),ya=fe(ta(),1),$=fe(Ve(),1),v=fe(Ve(),1),Rb=fe(Ve(),1),bu=fe(ta(),1),Pb=fe(Ve(),1),tl=fe(ta(),1),lp=fe(Ve(),1),yu=fe(ta(),1),Nb=fe(Ve(),1);function Bt({size:e=14,className:a}){let t=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,T.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:a?`dui-spinner ${a}`:"dui-spinner","aria-hidden":"true",focusable:"false",children:t.map((i,r)=>(0,T.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.25,strokeLinecap:"round",opacity:Number((.18+r/11*.82).toFixed(2)),transform:`rotate(${i} 8 8)`},i))})}function Jv({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})}function hL({size:e=13,className:a}){return(0,T.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:(0,T.jsxs)("g",{transform:"rotate(180 8 8)",children:[(0,T.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})})}function Wf({size:e=12,className:a}){return(0,T.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:a,"aria-hidden":"true",focusable:"false",children:(0,T.jsx)("path",{d:"M12.5 2.5H3.5C2.94772 2.5 2.5 2.94772 2.5 3.5V12.5C2.5 13.0523 2.94772 13.5 3.5 13.5H12.5C13.0523 13.5 13.5 13.0523 13.5 12.5V3.5C13.5 2.94772 13.0523 2.5 12.5 2.5Z",fill:"currentColor"})})}function mL({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:5,y:1.5,width:6,height:9,rx:3}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.35 8.675C3.075 11.3 5.2 13.125 8 13.125C10.8 13.125 12.925 11.3 13.65 8.675M8 13.125V15"})]})}function rp({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.5 2.5L13.5 13.5",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M13.5 2.5L2.5 13.5",stroke:"currentColor"})]})}function Nr({size:e=12,className:a}){return(0,T.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.25 8.5L5.49732 11.7473C5.90519 12.1552 6.57263 12.1344 6.95426 11.7018L13.75 4",stroke:"currentColor"})})}function Uf({size:e=12,className:a}){return(0,T.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6 12L9.29289 8.70711C9.68342 8.31658 9.68342 7.68342 9.29289 7.29289L6 4",stroke:"currentColor"})})}function Pr({size:e=12,className:a}){return(0,T.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6",stroke:"currentColor"})})}function $n({size:e=14,className:a}){return(0,T.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12 10L8.70711 6.70711C8.31658 6.31658 7.68342 6.31658 7.29289 6.70711L4 10",stroke:"currentColor"})})}function fu({size:e=13,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 2V14",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 8H14",stroke:"currentColor"})]})}function gL({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:6.5,stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4V8.5L11 10",stroke:"currentColor"})]})}function xL({size:e=13,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.28149 3.88831H14.7187",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.41602 3.88833V2.47962C5.41602 2.29282 5.52492 2.11366 5.71876 1.98157C5.9126 1.84948 6.17551 1.77527 6.44964 1.77527H9.55053C9.82466 1.77527 10.0876 1.84948 10.2814 1.98157C10.4753 2.11366 10.5842 2.29282 10.5842 2.47962V3.88833",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.57349 3.88831L3.19366 13.2943C3.21937 13.5502 3.33952 13.7872 3.53065 13.9593C3.72178 14.1313 3.97016 14.2259 4.22729 14.2246H11.7728C12.0299 14.2259 12.2783 14.1313 12.4694 13.9593C12.6605 13.7872 12.7807 13.5502 12.8064 13.2943L13.4266 3.88831",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.44946 6.98926V11.1238",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.55054 6.98926V11.1238",stroke:"currentColor"})]})}function vL({size:e=12,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.3329 7.91346C10.3996 7.95195 10.3996 8.04818 10.3329 8.08667L6.78304 10.1362C6.71638 10.1747 6.63304 10.1266 6.63304 10.0496L6.63304 5.95055C6.63304 5.87357 6.71638 5.82546 6.78304 5.86395L10.3329 7.91346Z",stroke:"currentColor"})]})}function $v({size:e=11,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01503 8.0001L5.6964 8.0001C6.41913 8.0001 6.78049 8.0001 7.12115 7.91951C7.4232 7.84804 7.71233 7.73014 7.97821 7.57C8.27809 7.38939 8.5364 7.13669 9.05303 6.63129L11.3281 4.40564",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01221 7.9999L5.6964 7.9999C6.41913 7.9999 6.78049 7.9999 7.12115 8.08049C7.4232 8.15196 7.71233 8.26986 7.97821 8.43C8.27809 8.61061 8.5364 8.86331 9.05303 9.36871L11.3281 11.5944",stroke:"currentColor"}),(0,T.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:3.3079,r:1.56962,stroke:"currentColor"}),(0,T.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:12.6921,r:1.56962,stroke:"currentColor"})]})}function mu({size:e=13,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:1.52075,y:4.07373,width:10.3932,height:10.3932,rx:2,stroke:"currentColor"}),(0,T.jsx)("path",{d:"M11.9792 1.53296C13.36 1.53296 14.4792 2.65225 14.4792 4.03296V9.42847C14.4792 10.3756 13.9521 11.1987 13.1755 11.6228V10.3298C13.3652 10.0787 13.4792 9.7674 13.4792 9.42847V4.03296C13.4792 3.20453 12.8077 2.53296 11.9792 2.53296H6.58374C6.27966 2.53301 5.99684 2.6235 5.7605 2.77905H4.42358C4.85652 2.03463 5.66056 1.53304 6.58374 1.53296H11.9792Z",fill:"currentColor"})]})}function bL({size:e=13,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4.29199V9.79199",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.708V11.708",stroke:"currentColor"})]})}function gu({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,T.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V13.2246C13.9996 14.0489 13.3036 14.6738 12.5 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5ZM3.5 2.32617C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H12.5C12.8004 13.6738 12.9996 13.4489 13 13.2246V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5Z",fill:"currentColor"})]})}function xb({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.5 5V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H5",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V5",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M14.5 11V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H11",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V11",stroke:"currentColor"}),(0,T.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:3,stroke:"currentColor"})]})}function op({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.875 3C5.875 6.33333 7.54167 8 10.875 8C7.54167 8 5.875 9.66667 5.875 13C5.875 9.66667 4.20833 8 0.875 8C4.20833 8 5.875 6.33333 5.875 3Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 1.55823C12.375 3.39156 13.2917 4.30823 15.125 4.30823C13.2917 4.30823 12.375 5.22489 12.375 7.05823C12.375 5.22489 11.4583 4.30823 9.625 4.30823C11.4583 4.30823 12.375 3.39156 12.375 1.55823Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 10.4418C12.375 11.7751 13.0417 12.4418 14.375 12.4418C13.0417 12.4418 12.375 13.1084 12.375 14.4418C12.375 13.1084 11.7083 12.4418 10.375 12.4418C11.7083 12.4418 12.375 11.7751 12.375 10.4418Z",stroke:"currentColor"})]})}function xu({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.58727 11.8586C9.55061 11.8586 11.9529 9.45637 11.9529 6.49304C11.9529 3.5297 9.55061 1.12744 6.58727 1.12744C3.62394 1.12744 1.22168 3.5297 1.22168 6.49304C1.22168 9.45637 3.62394 11.8586 6.58727 11.8586Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2991 10.3933L14.7783 14.8725",stroke:"currentColor"})]})}function eb({size:e=12,className:a,filled:t=!1}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z",fill:t?"currentColor":"none",stroke:"currentColor",strokeLinejoin:"round"}),(0,T.jsx)("path",{d:"M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z",fill:"currentColor"})]})}function yL({size:e=12,className:a}){return(0,T.jsx)(wb,{size:e,className:a})}function wL({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,strokeLinecap:"round",strokeLinejoin:"round",className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8.481371 2.304371 a1.159971 1.159971 0 0 0-.962742 0 L2.547971 4.566371 a.580029 .580029 0 0 0 0 1.0614 l4.9764 2.267829 a1.159971 1.159971 0 0 0 .962829 0 l4.9764-2.262 a.580029 .580029 0 0 0 0-1.0614Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.199971 8 a.580029 .580029 0 0 0 .336429 .527829 l4.987971 2.267742 a1.159971 1.159971 0 0 0 .957 0 l4.9764-2.262 A.580029 .580029 0 0 0 13.800029 8",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.199971 10.899971 a.580029 .580029 0 0 0 .336429 .527829 l4.987971 2.267829 a1.159971 1.159971 0 0 0 .957 0 l4.9764-2.262 A.580029 .580029 0 0 0 13.800029 10.899971",stroke:"currentColor"})]})}function vb({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 2.5H3.5C3.23478 2.5 2.98043 2.60536 2.79289 2.79289C2.60536 2.98043 2.5 3.23478 2.5 3.5V13.5C2.5 13.7652 2.60536 14.0196 2.79289 14.2071C2.98043 14.3946 3.23478 14.5 3.5 14.5H12.5C12.7652 14.5 13.0196 14.3946 13.2071 14.2071C13.3946 14.0196 13.5 13.7652 13.5 13.5V3.5C13.5 3.23478 13.3946 2.98043 13.2071 2.79289C13.0196 2.60536 12.7652 2.5 12.5 2.5H11",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 0.5V7.5",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 5L8 7.5L10.5 5",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 11H10.5",stroke:"currentColor"})]})}function bb({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:".75 .75 14.5 14.5",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 5.71481C12.9673 8.39663 14.1182 11.5938 12.8562 12.8559C11.5942 14.1179 8.39706 12.9669 5.71518 10.2851C3.03333 7.60323 1.88236 4.40608 3.14441 3.14403C4.40644 1.882 7.6036 3.03297 10.2854 5.71481Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 10.2851C7.6036 12.9669 4.40644 14.1179 3.14441 12.8559C1.88236 11.5938 3.03333 8.39663 5.71518 5.71481C8.39706 3.03297 11.5942 1.882 12.8562 3.14403C14.1182 4.40608 12.9673 7.60323 10.2854 10.2851Z",stroke:"currentColor"}),(0,T.jsx)("path",{d:"M8.86291 8.0002C8.86291 8.47549 8.47762 8.86087 8.00224 8.86087C7.52694 8.86087 7.1416 8.47549 7.1416 8.0002C7.1416 7.52485 7.52694 7.13953 8.00224 7.13953C8.47762 7.13953 8.86291 7.52485 8.86291 8.0002Z",fill:"currentColor"})]})}function yb({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 3L7 8L2 13",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9 13H14",stroke:"currentColor"})]})}function LL({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.27612 1.5L4.52612 14.5",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.4739 1.5L9.72388 14.5",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.39868 5.5H14.0681",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.93188 10.5H13.6013",stroke:"currentColor"})]})}function wb({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8.85596 2.19971H4.19971C3.09514 2.19971 2.19971 3.09514 2.19971 4.19971V11.8003C2.19971 12.9049 3.09514 13.8003 4.19971 13.8003H11.8003C12.9049 13.8003 13.8003 12.9049 13.8003 11.8003V7.89893",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.7849 8.23878L13.888 2.13574",stroke:"currentColor"})]})}function SL({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99986 14.0887C11.3626 14.0887 14.0886 11.3627 14.0886 7.99998C14.0886 4.63727 11.3626 1.91125 7.99986 1.91125C4.63715 1.91125 1.91113 4.63727 1.91113 7.99998C1.91113 11.3627 4.63715 14.0887 7.99986 14.0887Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.34619 8H13.6538",stroke:"currentColor",strokeLinecap:"square"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99976 14.0889C9.23509 14.0889 10.1743 11.3629 10.1743 8.00006C10.1743 4.63739 9.23509 1.91138 7.99976 1.91138",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99973 14.0889C6.76445 14.0889 5.8252 11.3629 5.8252 8.00006C5.8252 4.63739 6.76445 1.91138 7.99973 1.91138",stroke:"currentColor"})]})}function Lb({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.75 6.69646C5.75 6.29865 5.88196 5.90976 6.12919 5.57899C6.37643 5.24821 6.72783 4.99041 7.13896 4.83817C7.5501 4.68593 8.0025 4.6461 8.43895 4.72371C8.87541 4.80132 9.27632 4.99289 9.59099 5.27419C9.90566 5.55549 10.12 5.91388 10.2068 6.30406C10.2936 6.69423 10.249 7.09866 10.0787 7.4662C9.90843 7.83373 9.62004 8.14787 9.25003 8.36889C9.19476 8.4019 9.13803 8.43262 9.08004 8.46099C8.52566 8.73217 8 9.20817 8 9.82532",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.7416V11.7416",stroke:"currentColor"})]})}function CL({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,strokeLinecap:"round",strokeLinejoin:"round",className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:2.6,y:3.35,width:7.6,height:5.4,rx:1.8,stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.4 3.35V1.85",stroke:"currentColor"}),(0,T.jsx)("circle",{cx:5.05,cy:6.05,r:.65,fill:"currentColor"}),(0,T.jsx)("circle",{cx:7.75,cy:6.05,r:.65,fill:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.15 13.85C2.15 11.45 4 10.45 6.4 10.45C8.8 10.45 10.65 11.45 10.65 13.85",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.95 4.45H12.15C12.9 4.45 13.4 4.95 13.4 5.7V7.5C13.4 8.25 12.9 8.75 12.15 8.75H11.95",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.9 10.95C13.05 11.3 13.8 12.2 13.85 13.85",stroke:"currentColor"})]})}function kL({size:e=14,className:a}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:".5 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,T.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V7.61328L13 8.68164V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H8.32812L7.39258 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5Z",fill:"currentColor"}),(0,T.jsx)("path",{d:"M8.97212 14.3693C9.17511 14.5723 9.37811 14.7753 9.5811 14.9783C9.67012 14.8953 9.75914 14.8123 9.84815 14.7293C11.4505 13.2352 13.0528 11.7411 14.6551 10.247C14.7441 10.164 14.8331 10.081 14.9221 9.99803C14.5989 9.6748 14.2756 9.35157 13.9524 9.02834C13.8694 9.11736 13.7864 9.20637 13.7034 9.29539C12.2093 10.8977 10.7152 12.5 9.22113 14.1023C9.13813 14.1913 9.05513 14.2803 8.97212 14.3693Z",fill:"currentColor"}),(0,T.jsx)("path",{d:"M11.6323 13.7841C11.6323 14.0395 11.6323 14.295 11.6323 14.5504C11.6812 14.5523 11.7301 14.5543 11.779 14.5562C12.659 14.5913 13.539 14.6263 14.419 14.6614C14.4679 14.6633 14.5168 14.6653 14.5657 14.6672C14.5657 14.3339 14.5657 14.0006 14.5657 13.6672C14.5168 13.6692 14.4679 13.6711 14.419 13.6731C13.539 13.7081 12.659 13.7432 11.779 13.7783C11.7301 13.7802 11.6812 13.7821 11.6323 13.7841Z",fill:"currentColor"})]})}function ab(e,a,t){if(!t||t.length===0)return null;let i=Math.max(0,Math.min(a,e.length)),r=i;for(;r>0&&!/\s/.test(e[r-1]);)r-=1;let o=e.slice(r,i);if(!o)return null;let n=[...t].filter(l=>typeof l.char=="string"&&l.char.length>0).sort((l,s)=>s.char.length-l.char.length);for(let l of n)if(o.startsWith(l.char))return{trigger:l,char:l.char,startIndex:r,endIndex:i,query:o.slice(l.char.length)};return null}function Mr(e,a){if(!e)return 0;let t=e.toLowerCase();if(!t)return 0;if(t===a)return 100;if(t.startsWith(a))return 82;let i=t.indexOf(a);if(i>0){let d=t[i-1];return d===" "||d==="/"||d==="-"||d==="_"||d==="."?68-Math.min(12,i):52-Math.min(20,i)}let r=0,o=0,n=0,l=-1,s=-1;for(let d=0;d<t.length&&r<a.length;d+=1)t[d]===a[r]?(l===-1&&(l=d),s=d,r+=1,o+=1,o>n&&(n=o)):o=0;if(r<a.length)return 0;let c=Math.max(1,s-l+1),u=a.length/c;return Math.round(14+u*14+Math.min(10,n*2))}function IL(e,a){let t=a.trim().toLowerCase();if(!t)return 1;let i=[Mr(e.label,t)*1,Mr(e.value,t)*.92,Mr(e.secondaryLabel,t)*.78,Mr(e.description,t)*.65,Mr(e.meta,t)*.55,Mr(e.group,t)*.45,Mr(e.id,t)*.5];return Math.max(...i)}function lu(e){if(e.length===0)return{sections:[],flatItems:[],hasGroups:!1};let a=!1,t=new Map,i=[],r="\0__ungrouped__";for(let l of e){let s=typeof l.group=="string"?l.group.trim():"";s&&(a=!0);let c=s||r,u=t.get(c);u||(u=[],t.set(c,u),i.push(c)),u.push(l)}let o=[],n=[];for(let l of i){let s=t.get(l)??[],c=[];for(let u of s){let d=n.length;n.push(u),c.push({item:u,flatIndex:d})}o.push({group:l===r?null:l,items:c})}return{sections:o,flatItems:n,hasGroups:a}}function AL(e,a){let t=a.trim();if(!t)return[...e];let i=[];return e.forEach((r,o)=>{let n=IL(r,t);n>0&&i.push({item:r,score:n,index:o})}),i.sort((r,o)=>o.score-r.score||r.index-o.index),i.map(r=>r.item)}function DL(e,a,t,i="insert"){let r=e.slice(0,a.startIndex),o=e.slice(a.endIndex);if(i==="consume")return r.endsWith(" ")&&o.startsWith(" ")?{text:`${r}${o.slice(1)}`,cursor:r.length}:r.length===0&&o.startsWith(" ")?{text:o.slice(1),cursor:0}:{text:`${r}${o}`,cursor:r.length};let n=a.trigger.keepTriggerOnInsert??!0,l=t.value??t.label,s=t.insertText!==void 0?t.insertText:n?l.startsWith(a.char)?l:`${a.char}${l}`:l,u=s.length>0&&!/\s$/.test(s)&&!/^\s/.test(o)?`${s} `:s,d=`${r}${u}${o}`,f=r.length+u.length;return{text:d,cursor:f}}function TL(e,a){return e==="#"?a==="en"?"Tags":"\u6807\u7B7E":e==="@"?a==="en"?"References":"\u5F15\u7528":e==="/"?a==="en"?"Commands":"\u5FEB\u6377\u547D\u4EE4":a==="en"?"Suggestions":"\u5EFA\u8BAE"}function ML(e,a){if(e.icon!==void 0&&e.icon!==null)return e.icon;let t=(e.kind||"").toLowerCase();return t==="command"||a==="/"?(0,Pe.jsx)(yb,{size:15,className:"dui-trigger-item-icon"}):t==="folder"||t==="directory"?(0,Pe.jsx)(wL,{size:15,className:"dui-trigger-item-icon"}):t==="note"||t==="file"||t==="doc"?(0,Pe.jsx)(gu,{size:15,className:"dui-trigger-item-icon"}):t==="search"?(0,Pe.jsx)(xu,{size:15,className:"dui-trigger-item-icon"}):t==="tag"||a==="#"?(0,Pe.jsx)("span",{className:"dui-trigger-item-glyph","aria-hidden":"true",children:"#"}):a==="@"?(0,Pe.jsx)("span",{className:"dui-trigger-item-glyph","aria-hidden":"true",children:"@"}):(0,Pe.jsx)(op,{size:15,className:"dui-trigger-item-icon"})}function tb({open:e,char:a,title:t,query:i,items:r,loading:o=!1,activeIndex:n,emptyText:l,placement:s="above",locale:c="zh",className:u,onHoverIndex:d,onSelectItem:f,popoverRef:p}){let b=(0,ze.useRef)(null),y=(0,ze.useMemo)(()=>lu(r),[r]);if((0,ze.useEffect)(()=>{if(!e||!b.current)return;let L=b.current.querySelector('[data-active="true"]');L&&typeof L.scrollIntoView=="function"&&L.scrollIntoView({block:"nearest"})},[e,n,y.flatItems.length]),!e)return null;let C=t||TL(a,c),h=l||(c==="en"?"No matches":"\u6CA1\u6709\u5339\u914D\u9879"),g=y.flatItems.length,m=g>0?Math.max(0,Math.min(n,g-1)):-1,x=!y.hasGroups||!!(i&&i.trim().length>0);return(0,Pe.jsxs)("div",{ref:p,className:["dui-trigger-popover",u||""].filter(Boolean).join(" "),"data-placement":s,"data-grouped":y.hasGroups?"true":void 0,role:"listbox","aria-label":C,children:[x&&(0,Pe.jsxs)("div",{className:"dui-trigger-head",children:[(0,Pe.jsxs)("div",{className:"dui-trigger-head-left",children:[a&&(0,Pe.jsx)("span",{className:"dui-trigger-char-badge dui-mono","aria-hidden":"true",children:a}),(0,Pe.jsx)("span",{className:"dui-trigger-title",children:C}),i&&(0,Pe.jsx)("span",{className:"dui-trigger-query",children:i})]}),(0,Pe.jsx)("span",{className:"dui-trigger-hint dui-num","aria-hidden":"true",children:"\u2191\u2193 \xB7 \u23CE"})]}),(0,Pe.jsx)("div",{ref:b,className:"dui-trigger-list",children:o?(0,Pe.jsxs)("div",{className:"dui-trigger-empty",children:[(0,Pe.jsx)(Bt,{size:12}),(0,Pe.jsx)("span",{children:c==="en"?"Loading\u2026":"\u52A0\u8F7D\u4E2D\u2026"})]}):g===0?(0,Pe.jsx)("div",{className:"dui-trigger-empty",children:h}):y.sections.map((L,I)=>(0,Pe.jsxs)("div",{className:"dui-trigger-group",role:"group","aria-label":L.group??void 0,children:[L.group&&(0,Pe.jsx)("div",{className:"dui-trigger-group-label","aria-hidden":"true",children:L.group}),L.items.map(({item:k,flatIndex:D})=>{let U=D===m,H=!!(k.description||k.meta);return(0,Pe.jsxs)("button",{type:"button",role:"option","aria-selected":U,"data-active":U?"true":void 0,"data-kind":k.kind||void 0,className:"dui-trigger-item",onMouseDown:K=>{K.preventDefault()},onMouseEnter:()=>d?.(D),onClick:()=>f(k),children:[(0,Pe.jsx)("span",{className:"dui-trigger-item-lead","aria-hidden":"true",children:ML(k,a)}),(0,Pe.jsxs)("span",{className:"dui-trigger-item-main",children:[(0,Pe.jsx)("span",{className:"dui-trigger-item-label",children:k.label}),k.secondaryLabel&&(0,Pe.jsx)("span",{className:"dui-trigger-item-secondary",children:k.secondaryLabel})]}),H&&(0,Pe.jsxs)("span",{className:"dui-trigger-item-aside",children:[k.description&&(0,Pe.jsx)("span",{className:"dui-trigger-item-desc",title:k.description,children:k.description}),k.meta&&(0,Pe.jsx)("span",{className:"dui-trigger-item-meta dui-num",children:k.meta})]})]},k.id)})]},L.group??`section-${I}`))})]})}function EL({value:e,onChange:a,textareaRef:t,triggers:i,disabled:r=!1,placement:o="above",locale:n="zh",onAddChip:l}){let[s,c]=(0,ze.useState)(null),[u,d]=(0,ze.useState)([]),[f,p]=(0,ze.useState)(!1),[b,y]=(0,ze.useState)(0),C=(0,ze.useRef)(null),h=(0,ze.useRef)(!1),g=(0,ze.useRef)(null),m=(0,ze.useRef)(0),x=(0,ze.useRef)(e);x.current=e;let L=(0,ze.useRef)(a);L.current=a;let I=(0,ze.useRef)(l);I.current=l;let k=(0,ze.useRef)(i);k.current=i;let D=!!(i&&i.length>0&&!r),U=(0,ze.useCallback)(()=>{c(M=>(M&&(g.current=`${M.startIndex}:${M.char}:${M.query}`),null)),p(!1)},[]),H=(0,ze.useCallback)((M,z)=>{if(!D||h.current){D||c(null);return}let w=M??x.current,R=t.current,Q=z!==void 0?z:R&&typeof R.selectionStart=="number"?R.selectionStart:w.length,ue=ab(w,Q,k.current);if(!ue){g.current=null,c(null);return}let O=`${ue.startIndex}:${ue.char}:${ue.query}`;if(g.current===O){c(null);return}g.current=null,c(ue)},[D,t]);(0,ze.useEffect)(()=>{D||(c(null),d([]),p(!1))},[D]),(0,ze.useEffect)(()=>{if(!s)return;let M=`${s.char}${s.query}`;e.slice(s.startIndex,s.endIndex)!==M&&(c(null),p(!1))},[e,s]);let K=s?.char,F=s?.query??"",re=s?.trigger;(0,ze.useEffect)(()=>{if(!re){d([]),p(!1),y(0);return}let M=++m.current;if(y(0),re.getItems){try{let w=re.getItems(F);if(w&&typeof w.then=="function")p(!0),w.then(R=>{if(m.current!==M)return;let Q=Array.isArray(R)?R:[];d(lu(Q).flatItems),p(!1)}).catch(()=>{m.current===M&&(d([]),p(!1))});else{let R=Array.isArray(w)?w:[];d(lu(R).flatItems),p(!1)}}catch{d([]),p(!1)}return}let z=re.items??[];d(lu(AL(z,F)).flatItems),p(!1)},[re,K,F]),(0,ze.useEffect)(()=>{if(!s)return;let M=z=>{let w=z.target;w&&(t.current?.contains(w)||C.current?.contains(w)||U())};return document.addEventListener("mousedown",M),()=>document.removeEventListener("mousedown",M)},[s,U,t]);let B=(0,ze.useCallback)(M=>{if(!s)return;let z=s.trigger.onSelect?.(M);M.chip&&I.current?.(M.chip);let w=z==="consume"?"consume":"insert",R=DL(x.current,s,M,w),Q=ab(R.text,R.cursor,k.current);g.current=Q?`${Q.startIndex}:${Q.char}:${Q.query}`:null,c(null),p(!1),L.current(R.text),typeof window<"u"&&window.requestAnimationFrame(()=>{let ue=t.current;ue&&(ue.focus(),typeof ue.setSelectionRange=="function"&&ue.setSelectionRange(R.cursor,R.cursor))})},[s,t]),j=(0,ze.useCallback)(M=>{if(!s)return!1;let z=M.nativeEvent;if(z.isComposing||h.current||z.keyCode===229)return!1;if(M.key==="Escape")return M.preventDefault(),M.stopPropagation(),U(),!0;if(u.length===0)return!1;if(M.key==="ArrowDown")return M.preventDefault(),M.stopPropagation(),y(w=>(w+1)%u.length),!0;if(M.key==="ArrowUp")return M.preventDefault(),M.stopPropagation(),y(w=>(w-1+u.length)%u.length),!0;if(M.key==="Enter"&&!M.shiftKey||M.key==="Tab"){M.preventDefault(),M.stopPropagation();let w=Math.max(0,Math.min(b,u.length-1)),R=u[w];return R&&B(R),!0}return!1},[s,u,b,U,B]),J=(0,ze.useCallback)(()=>{h.current=!0},[]),X=(0,ze.useCallback)(M=>{h.current=!1;let z=M.currentTarget;H(z.value,z.selectionStart??z.value.length)},[H]),Z=!!s,P=(0,ze.useMemo)(()=>({open:Z,char:s?.char,title:s?.trigger.title,query:s?.query,items:u,loading:f,activeIndex:b,emptyText:s?.trigger.emptyText,placement:o,locale:n,onHoverIndex:y,onSelectItem:B,popoverRef:C}),[Z,s,u,f,b,o,n,B]);return{isOpen:Z,activeTrigger:s,items:u,loading:f,activeIndex:b,setActiveIndex:y,selectItem:B,dismiss:U,syncCursor:H,handleKeyDown:j,handleCompositionStart:J,handleCompositionEnd:X,popoverProps:P}}var ib={none:"Off",minimal:"Min",low:"Low",medium:"Medium",high:"High",xhigh:"XHigh",max:"Max"};function ei(e){return!!(e&&typeof e=="object"&&!Array.isArray(e))}function qf(e){if(!ei(e))return null;let a=typeof e.provider=="string"?e.provider.trim():"",t=typeof e.model=="string"?e.model.trim():"";if(!a||!t)return null;let i=typeof e.reasoningEffort=="string"&&e.reasoningEffort.trim()?e.reasoningEffort.trim():void 0;return{provider:a,model:t,...i?{reasoningEffort:i}:{}}}function BL(e){if(typeof e=="string"&&e.trim()){let r=e.trim();return{id:r,name:Qf(r)}}if(!ei(e))return null;let a=typeof e.id=="string"?e.id.trim():"";if(!a)return null;let t=typeof e.name=="string"&&e.name.trim()?e.name.trim():Qf(a),i=typeof e.description=="string"&&e.description.trim()?e.description.trim():void 0;return{id:a,name:t,...i?{description:i}:{}}}function RL(e){if(!ei(e))return null;let a=typeof e.id=="string"?e.id.trim():"";if(!a)return null;let t=typeof e.name=="string"&&e.name.trim()?e.name.trim():a,i=typeof e.description=="string"&&e.description.trim()?e.description.trim():void 0,r;if(ei(e.reasoning)&&Array.isArray(e.reasoning.efforts)){let o=e.reasoning.efforts.map(BL).filter(n=>n!==null);if(o.length>0){let n=typeof e.reasoning.defaultEffort=="string"&&e.reasoning.defaultEffort.trim()?e.reasoning.defaultEffort.trim():void 0;r={efforts:o,...n?{defaultEffort:n}:{}}}}return{id:a,name:t,...i?{description:i}:{},...r?{reasoning:r}:{}}}function PL(e){if(!ei(e))return null;let a=typeof e.id=="string"?e.id.trim():"";if(!a)return null;let t=typeof e.name=="string"&&e.name.trim()?e.name.trim():a,r=(Array.isArray(e.models)?e.models:[]).map(RL).filter(o=>o!==null);return r.length===0?null:{id:a,name:t,models:r}}function Sb(e){if(!ei(e))return null;let a=ei(e.catalog)?e.catalog:e,t=Array.isArray(a.groups)?a.groups:Array.isArray(a.providers)?a.providers:null;if(!t)return null;let i=t.map(PL).filter(u=>u!==null);if(i.length===0)return null;let r=ei(e.effective)?qf(e.effective.primary):null,o=ei(e.configured)?qf(e.configured.primary):null,l=qf(a.default)??r??o??null,s=Array.isArray(a.routableProviders)?a.routableProviders.filter(u=>typeof u=="string"&&u.length>0):void 0,c=Array.isArray(a.failures)?a.failures.filter(ei).map(u=>({id:typeof u.id=="string"?u.id:"",name:typeof u.name=="string"?u.name:"",message:typeof u.message=="string"?u.message:""})).filter(u=>u.id||u.message):void 0;return{default:l,...s?{routableProviders:s}:{},groups:i,...c&&c.length>0?{failures:c}:{}}}async function NL(){if(typeof globalThis>"u")return null;let a=globalThis.DSHApp;if(!a)return null;let t=[typeof a.agent?.getModelCatalog=="function"?()=>a.agent.getModelCatalog():void 0,typeof a.llm?.models=="function"?()=>a.llm.models():void 0,typeof a.llm?.getModels=="function"?()=>a.llm.getModels():void 0,typeof a.agent?.listModels=="function"?()=>a.agent.listModels():void 0];for(let i of t)if(i)try{let r=await i(),o=Sb(r);if(o&&o.groups.length>0)return o}catch{}return null}function zL(e){return!e||!Array.isArray(e.groups)?0:e.groups.reduce((a,t)=>a+t.models.length,0)}function FL(e,a){let t=a.trim().toLowerCase();if(!t)return[...e];let i=[];for(let r of e){let n=r.name.toLowerCase().includes(t)||r.id.toLowerCase().includes(t)?r.models:r.models.filter(l=>l.name.toLowerCase().includes(t)||l.id.toLowerCase().includes(t)||(l.description?l.description.toLowerCase().includes(t):!1));n.length>0&&i.push({...r,models:n})}return i}function Qf(e,a){let t=a?.find(r=>r.id===e);if(t?.name)return t.name;let i=e.trim().toLowerCase();return ib[i]?ib[i]:e.length>0?e[0].toUpperCase()+e.slice(1):e}function OL(e,a,t="zh"){let i=e&&e.groups.length>0&&e.groups[0].models.length>0?{provider:e.groups[0].id,model:e.groups[0].models[0].id,...e.groups[0].models[0].reasoning?.defaultEffort?{reasoningEffort:e.groups[0].models[0].reasoning.defaultEffort}:{}}:null,r=a??e?.default??i,o,n;if(r&&e&&(o=e.groups.find(d=>d.id===r.provider),n=o?.models.find(d=>d.id===r.model),!n))for(let d of e.groups){let f=d.models.find(p=>p.id===r.model);if(f){o=d,n=f;break}}let l=n?.reasoning?.efforts??[],s=l.length>0?r?.reasoningEffort&&l.some(d=>d.id===r.reasoningEffort)?r.reasoningEffort:n?.reasoning?.defaultEffort??l[0]?.id:r?.reasoningEffort,c=s?Qf(s,l):void 0,u=n?.name??r?.model??(t==="en"?"Default model":"\u9ED8\u8BA4\u6A21\u578B");return{selection:r,modelName:u,providerName:o?.name,matchedModel:n,effortId:s,effortLabel:c,supportedEfforts:l}}function HL(e,a,t){let i=e.reasoning?.efforts??[],r;return i.length>0&&(r=t?.reasoningEffort&&i.some(n=>n.id===t.reasoningEffort)?t.reasoningEffort:e.reasoning?.defaultEffort??i[0]?.id),{provider:a,model:e.id,...r?{reasoningEffort:r}:{}}}function rb({value:e,catalog:a,loadCatalog:t,onChange:i,disabled:r=!1,compact:o=!1,placement:n="above",autoSelectDefault:l=!1,locale:s="zh",className:c}){let[u,d]=(0,da.useState)(null),[f,p]=(0,da.useState)(!1),[b,y]=(0,da.useState)(!1),[C,h]=(0,da.useState)(!1),[g,m]=(0,da.useState)(""),x=(0,da.useRef)(null),L=(0,da.useRef)(null),I=(0,da.useRef)(null),k=(0,da.useRef)(!1),D=a!==void 0?a:u,U=(0,da.useCallback)(async()=>{if(a===void 0){p(!0);try{let X=t?Sb(await t()):await NL();d(X),l&&!k.current&&!e&&X?.default&&i&&(k.current=!0,i(X.default))}catch{}finally{p(!1)}}},[a,t,l,e,i]);(0,da.useEffect)(()=>{if(a!==void 0){l&&!k.current&&!e&&a?.default&&i&&(k.current=!0,i(a.default));return}U()},[a,U,l,e,i]),(0,da.useEffect)(()=>{if(!C)return;let X=P=>{x.current&&!x.current.contains(P.target)&&h(!1)},Z=P=>{P.key==="Escape"&&(P.preventDefault(),h(!1),L.current?.focus())};return document.addEventListener("mousedown",X),document.addEventListener("keydown",Z),()=>{document.removeEventListener("mousedown",X),document.removeEventListener("keydown",Z)}},[C]);let H=(0,da.useMemo)(()=>zL(D),[D]),K=H>6;(0,da.useEffect)(()=>{C&&K&&I.current?.focus()},[C,K]);let F=(0,da.useMemo)(()=>OL(D,e,s),[D,e,s]),re=(0,da.useMemo)(()=>D?FL(D.groups,g):[],[D,g]);if(H===0&&!e)return null;let B=async(X,Z)=>{if(!i){Z&&h(!1);return}y(!0);try{await i(X),Z&&h(!1)}finally{y(!1)}},j=H>0&&!r,J=F.effortLabel?`${F.modelName} \xB7 ${F.effortLabel}`:F.modelName;return(0,aa.jsxs)("div",{ref:x,className:["dui-model-selector",o?"dui-model-selector-compact":"",c||""].filter(Boolean).join(" "),children:[(0,aa.jsxs)("button",{ref:L,type:"button",className:"dui-model-trigger",disabled:r||b||!j,"aria-haspopup":"menu","aria-expanded":C,"aria-label":s==="en"?`Model: ${J}`:`\u9009\u62E9\u6A21\u578B\uFF1A${J}`,title:J,onClick:()=>{j&&(C?h(!1):(m(""),h(!0),a===void 0&&U()))},children:[(0,aa.jsx)("span",{className:"dui-model-trigger-name",children:F.modelName}),F.effortLabel&&(0,aa.jsx)("span",{className:"dui-model-trigger-effort",children:F.effortLabel}),b||f&&H===0?(0,aa.jsx)(Bt,{size:11}):(0,aa.jsx)(Pr,{size:11,className:C?"dui-model-trigger-chevron dui-model-chevron-open":"dui-model-trigger-chevron"})]}),C&&(0,aa.jsxs)("div",{className:"dui-model-popover","data-placement":n,role:"menu","aria-label":s==="en"?"Select model":"\u9009\u62E9\u6A21\u578B",children:[K&&(0,aa.jsxs)("div",{className:"dui-model-search-wrap",children:[(0,aa.jsx)(xu,{size:13,className:"dui-model-search-icon"}),(0,aa.jsx)("input",{ref:I,type:"text",className:"dui-model-search",value:g,placeholder:s==="en"?"Filter models\u2026":"\u641C\u7D22\u6A21\u578B\u2026","aria-label":s==="en"?"Filter models":"\u641C\u7D22\u6A21\u578B",onChange:X=>m(X.target.value)})]}),(0,aa.jsx)("div",{className:"dui-model-list",children:re.length===0?(0,aa.jsx)("div",{className:"dui-model-empty",children:s==="en"?"No matching models":"\u672A\u627E\u5230\u5339\u914D\u7684\u6A21\u578B"}):re.map(X=>(0,aa.jsxs)("div",{className:"dui-model-group",role:"group","aria-label":X.name,children:[(0,aa.jsx)("div",{className:"dui-model-group-label",children:X.name}),X.models.map(Z=>{let P=F.selection?.provider===X.id&&F.selection?.model===Z.id;return(0,aa.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":P,"data-selected":P?"true":void 0,className:"dui-model-option",disabled:b,onClick:()=>{let M=HL(Z,X.id,F.selection),z=!!(Z.reasoning&&Z.reasoning.efforts.length>0&&!P);B(M,!z)},children:[(0,aa.jsxs)("span",{className:"dui-model-option-main",children:[(0,aa.jsx)("span",{className:"dui-model-option-name",children:Z.name}),Z.description&&(0,aa.jsx)("span",{className:"dui-model-option-desc",children:Z.description})]}),P&&(0,aa.jsx)("span",{className:"dui-model-option-check","aria-hidden":"true",children:(0,aa.jsx)(Nr,{size:13})})]},`${X.id}/${Z.id}`)})]},X.id))}),F.supportedEfforts.length>0&&F.selection&&(0,aa.jsxs)("div",{className:"dui-model-effort-section",children:[(0,aa.jsx)("span",{className:"dui-model-effort-title",children:s==="en"?"Reasoning effort":"\u63A8\u7406\u5F3A\u5EA6"}),(0,aa.jsx)("div",{className:"dui-model-effort-pills",role:"group","aria-label":s==="en"?"Reasoning effort":"\u63A8\u7406\u5F3A\u5EA6",children:F.supportedEfforts.map(X=>{let Z=F.effortId===X.id;return(0,aa.jsx)("button",{type:"button",className:"dui-model-effort-pill","data-active":Z?"true":void 0,"aria-pressed":Z,disabled:b,title:X.description||X.name,onClick:()=>{B({provider:F.selection.provider,model:F.selection.model,reasoningEffort:X.id},!0)},children:X.name},X.id)})})]})]})]})}var Jn=16e3,UL=.25;function qL(e,a,t=Jn){if(e.length===0||a<=0)return new Float32Array(0);if(a===t)return e;let i=a/t,r=Math.max(1,Math.round(e.length/i)),o=new Float32Array(r);for(let n=0;n<r;n+=1){let l=n*i,s=Math.floor(l),c=Math.min(s+1,e.length-1),u=l-s;o[n]=e[s]*(1-u)+e[c]*u}return o}function _L(e,a=Jn){let o=e.length*2,n=new ArrayBuffer(44+o),l=new DataView(n),s=(u,d)=>{for(let f=0;f<d.length;f+=1)l.setUint8(u+f,d.charCodeAt(f))};s(0,"RIFF"),l.setUint32(4,36+o,!0),s(8,"WAVE"),s(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,a,!0),l.setUint32(28,a*1*2,!0),l.setUint16(32,1*2,!0),l.setUint16(34,16,!0),s(36,"data"),l.setUint32(40,o,!0);let c=44;for(let u=0;u<e.length;u+=1){let d=Math.max(-1,Math.min(1,e[u])),f=d<0?Math.round(d*32768):Math.round(d*32767);l.setInt16(c,f,!0),c+=2}return new Uint8Array(n)}function GL(e){let t=[];for(let i=0;i<e.length;i+=32768){let r=e.subarray(i,Math.min(i+32768,e.length)),o="";for(let n=0;n<r.length;n+=1)o+=String.fromCharCode(r[n]);t.push(o)}return btoa(t.join(""))}function VL(e){let a=0;for(let r of e)a+=r.length;let t=new Float32Array(a),i=0;for(let r of e)t.set(r,i),i+=r.length;return t}async function jL(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let a=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),t=window.AudioContext||window.webkitAudioContext;if(!t){for(let u of a.getTracks())u.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let i=new t;if(i.state==="suspended")try{await i.resume()}catch{}let r=i.createMediaStreamSource(a),o=i.createScriptProcessor(4096,1,1),n=i.createGain();n.gain.value=0;let l=[],s=!0;o.onaudioprocess=u=>{if(!s)return;let d=u.inputBuffer.getChannelData(0),f=new Float32Array(d.length);if(f.set(d),l.push(f),e){let p=0;for(let y=0;y<d.length;y+=1)p+=d[y]*d[y];let b=Math.sqrt(p/Math.max(1,d.length));e(Math.min(1,b*5))}},r.connect(o),o.connect(n),n.connect(i.destination);let c=()=>{s=!1;try{o.disconnect()}catch{}try{r.disconnect()}catch{}try{n.disconnect()}catch{}for(let u of a.getTracks())try{u.stop()}catch{}try{i.close()}catch{}};return{cancel:()=>{c()},stop:async()=>{let u=i.sampleRate||48e3;c();let d=VL(l),f=qL(d,u,Jn),p=f.length/Jn;if(p<UL)throw new Error("RECORDING_TOO_SHORT");let b=_L(f,Jn);return{audioBase64:GL(b),durationSeconds:p,byteLength:b.byteLength}}}}var ob=320,XL=2800,WL=[.55,.95,.72,1,.6];function nb(e){return e||(typeof globalThis>"u"?void 0:globalThis.DSHApp?.stt)}function ou(e){if(!e||typeof e!="object")return"";let a=e,t=a.value&&typeof a.value=="object"?a.value:null,i=a.text??a.transcript??t?.text??t?.transcript??"";return typeof i=="string"?i.trim():""}function lb({onTranscript:e,transcribeAudio:a,sttHelper:t,available:i,disabled:r=!1,compact:o=!1,iconOnly:n=!1,mode:l="hybrid",locale:s="zh",className:c}){let[u,d]=(0,Ne.useState)("idle"),[f,p]=(0,Ne.useState)("hold"),[b,y]=(0,Ne.useState)(0),[C,h]=(0,Ne.useState)(0),[g,m]=(0,Ne.useState)(null),x=(0,Ne.useRef)(null),L=(0,Ne.useRef)("idle"),I=(0,Ne.useRef)("hold"),k=(0,Ne.useRef)(0),D=(0,Ne.useRef)(0),U=(0,Ne.useRef)("none"),H=(0,Ne.useRef)(null),K=(0,Ne.useRef)(null),F=(0,Ne.useRef)(null);L.current=u,I.current=f;let re=nb(t),B=!!(re?.recordStart&&re?.recordStop),j=!!re?.startRecording,J=typeof navigator<"u"&&!!navigator.mediaDevices?.getUserMedia&&!!(a||re?.transcribe),X=i!==void 0?i:B||j||J,Z=(0,Ne.useCallback)(()=>{H.current!==null&&(window.clearInterval(H.current),H.current=null),K.current!==null&&(window.clearInterval(K.current),K.current=null)},[]),P=(0,Ne.useCallback)(()=>{F.current!==null&&(window.clearTimeout(F.current),F.current=null)},[]),M=(0,Ne.useCallback)((q,S)=>{P(),m({short:q,detail:S||q}),d("error"),F.current=window.setTimeout(()=>{m(null),d(N=>N==="error"?"idle":N)},XL)},[P]);(0,Ne.useEffect)(()=>()=>{Z(),P(),x.current?.cancel().catch(()=>{}),x.current=null},[Z,P]);let z=(0,Ne.useCallback)(async()=>{let q=nb(t);if(q?.recordStart&&q?.recordStop){let N=await q.recordStart();if(N&&N.ok===!1)throw new Error("HELPER_MIC_START_FAILED");return q.recordLevel&&(K.current=window.setInterval(()=>{q.recordLevel?.().then(W=>{W&&typeof W.level=="number"&&y(Math.max(0,Math.min(1,W.level)))}).catch(()=>{})},100)),{stop:async()=>{let W=await q.recordStop({transcribe:!a}),le=ou(W);if(le)return le;if(W?.wavBase64&&a)return(await a(W.wavBase64)).trim();if(W?.wavBase64&&q.transcribe)return ou(await q.transcribe({wavBase64:W.wavBase64}));if(W?.durationMs!==void 0&&W.durationMs<250)throw new Error("RECORDING_TOO_SHORT");return""},cancel:async()=>{await q.recordCancel?.().catch(()=>{})}}}if(q?.startRecording&&!a){let N=await q.startRecording({onLevel:W=>y(Math.max(0,Math.min(1,W)))});return{stop:async()=>ou(await N.stop()),cancel:async()=>{await N.cancel().catch(()=>{})}}}let S=await jL(N=>{y(N)});return{stop:async()=>{let N=await S.stop();if(a)return(await a(N.audioBase64)).trim();if(q?.transcribe)return ou(await q.transcribe({wavBase64:N.audioBase64}));throw new Error("SPEECH_UNAVAILABLE")},cancel:async()=>{S.cancel()}}},[t,a]),w=(0,Ne.useCallback)(async()=>{Z();let q=x.current;if(x.current=null,!q){d("idle"),h(0),y(0);return}d("transcribing"),y(0);try{let S=(await q.stop()).trim();S?(m(null),d("idle"),e(S)):M(s==="en"?"No speech detected":"\u672A\u8BC6\u522B\u5230\u8BED\u97F3")}catch(S){let N=S instanceof Error?S.message:String(S);N==="RECORDING_TOO_SHORT"?M(s==="en"?"Too short":"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED"):N==="SPEECH_UNAVAILABLE"?M(s==="en"?"Voice unavailable":"\u8BED\u97F3\u4E0D\u53EF\u7528"):M(s==="en"?"Transcription failed":"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",N)}finally{h(0)}},[Z,s,e,M]),R=(0,Ne.useCallback)(()=>{Z(),P(),L.current==="starting"&&(U.current="cancel");let q=x.current;x.current=null,q&&q.cancel().catch(()=>{}),m(null),d("idle"),y(0),h(0)},[P,Z]),Q=(0,Ne.useCallback)(async q=>{if(!(r||!X)&&!(L.current!=="idle"&&L.current!=="error")){P(),m(null),y(0),h(0),p(q),I.current=q,U.current="none",k.current=Date.now(),d("starting");try{let S=await z(),N=U.current;if(U.current="none",N==="cancel"){Z(),await S.cancel().catch(()=>{}),d("idle");return}if(x.current=S,D.current=Date.now(),N==="finish"){await w();return}N==="lock"&&(p("locked"),I.current="locked"),d("recording"),H.current=window.setInterval(()=>{h((Date.now()-D.current)/1e3)},100)}catch(S){Z(),U.current="none";let N=S instanceof Error?S.message:String(S);/Permission|NotAllowed|denied/i.test(N)?M(s==="en"?"Mic denied":"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",N):M(s==="en"?"Mic unavailable":"\u9EA6\u514B\u98CE\u4E0D\u53EF\u7528",N)}}},[X,P,Z,r,w,s,M,z]);(0,Ne.useEffect)(()=>{if(u!=="recording"||f!=="locked")return;let q=S=>{S.key==="Escape"&&(S.preventDefault(),R())};return window.addEventListener("keydown",q),()=>window.removeEventListener("keydown",q)},[u,f,R]);let ue=(0,Ne.useCallback)(q=>{if(!(q.button!==0&&q.pointerType==="mouse")&&(q.preventDefault(),!(r||!X||L.current==="transcribing"))){if(L.current==="recording"&&I.current==="locked"){w();return}if(L.current==="starting"&&I.current==="locked"){R();return}if(l==="toggle"){Q("locked");return}try{q.currentTarget.setPointerCapture(q.pointerId)}catch{}Q("hold")}},[Q,R,X,r,w,l]),O=(0,Ne.useCallback)(q=>{try{q.currentTarget.hasPointerCapture(q.pointerId)&&q.currentTarget.releasePointerCapture(q.pointerId)}catch{}if(l==="toggle"||I.current==="locked")return;let S=Date.now()-k.current;if(L.current==="starting"){l==="hybrid"&&S<ob?(U.current="lock",p("locked"),I.current="locked"):U.current="cancel";return}L.current==="recording"&&(l==="hybrid"&&S<ob?(p("locked"),I.current="locked"):w())},[w,l]),G=(0,Ne.useCallback)(q=>{if(q.key==="Escape"&&(L.current==="recording"||L.current==="starting")){q.preventDefault(),R();return}(q.key===" "||q.key==="Enter")&&!q.repeat&&(q.preventDefault(),L.current==="recording"?w():(L.current==="idle"||L.current==="error")&&Q(l==="hold"?"hold":"locked"))},[Q,R,w,l]),ne=(0,Ne.useCallback)(q=>{l==="hold"&&(q.key===" "||q.key==="Enter")&&(q.preventDefault(),L.current==="recording"&&w())},[w,l]),oe=u==="recording"&&f==="locked",be=u==="recording"&&f==="hold",V=X?u==="recording"?oe?"recording-locked":"recording":u:"unavailable",ie=s==="en"?l==="hold"?"Hold to speak":l==="toggle"?"Voice":"Tap or hold":l==="hold"?"\u6309\u4F4F\u8BF4\u8BDD":l==="toggle"?"\u70B9\u51FB\u8BF4\u8BDD":"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",te=X?u==="error"&&g?g.detail:oe?s==="en"?"Click to finish (Esc cancels)":"\u70B9\u51FB\u5B8C\u6210\uFF08Esc \u53D6\u6D88\uFF09":be?s==="en"?"Release to transcribe":"\u677E\u5F00\u5B8C\u6210\u8BC6\u522B":s==="en"?"Hold to speak or tap to lock recording":"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3":s==="en"?"Voice input unavailable":"\u8BED\u97F3\u8F93\u5165\u6682\u4E0D\u53EF\u7528",Xe=["dui-voice-capsule",o?"dui-voice-capsule-compact":"",n&&u==="idle"?"dui-voice-capsule-icon":"",c||""].filter(Boolean).join(" ");return(0,je.jsxs)("span",{className:Xe,"data-state":V,title:te,children:[(0,je.jsx)("button",{type:"button",className:"dui-voice-main",disabled:r||!X||u==="transcribing","aria-label":te,"aria-pressed":u==="recording",onPointerDown:ue,onPointerUp:O,onPointerCancel:()=>{I.current!=="locked"&&R()},onKeyDown:G,onKeyUp:ne,children:u==="starting"||u==="transcribing"?(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)(Bt,{size:13}),(0,je.jsx)("span",{className:"dui-voice-text",children:u==="starting"?s==="en"?"Starting\u2026":"\u51C6\u5907\u4E2D\u2026":s==="en"?"Transcribing\u2026":"\u8BC6\u522B\u4E2D\u2026"})]}):u==="recording"?(0,je.jsxs)(je.Fragment,{children:[oe?(0,je.jsx)("span",{className:"dui-voice-stop-dot","aria-hidden":"true",children:(0,je.jsx)(Wf,{size:8})}):(0,je.jsx)("span",{className:"dui-voice-rec-dot","aria-hidden":"true"}),(0,je.jsx)("span",{className:"dui-voice-bars","aria-hidden":"true",children:WL.map((q,S)=>{let N=Math.round(4+Math.min(1,b*q+.14)*10);return(0,je.jsx)("span",{className:"dui-voice-bar",style:{height:`${N}px`}},S)})}),(0,je.jsxs)("span",{className:"dui-voice-timer dui-num",children:[C.toFixed(1),"s"]}),(0,je.jsx)("span",{className:"dui-voice-hint",children:oe?s==="en"?"Done":"\u70B9\u51FB\u5B8C\u6210":s==="en"?"Release":"\u677E\u5F00\u5B8C\u6210"})]}):u==="error"&&g?(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)(bL,{size:13}),(0,je.jsx)("span",{className:"dui-voice-text",role:"alert",children:g.short})]}):(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)(mL,{size:14}),!n&&(0,je.jsx)("span",{className:"dui-voice-text",children:X?ie:s==="en"?"No mic":"\u8BED\u97F3\u4E0D\u53EF\u7528"})]})}),oe&&(0,je.jsx)("button",{type:"button",className:"dui-voice-cancel","aria-label":s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",title:s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",onClick:q=>{q.stopPropagation(),R()},children:(0,je.jsx)(rp,{size:11})})]})}function QL(e){let{isRunning:a,hasText:t,supportSteerQueue:i,hasOnStop:r,disabled:o,submitting:n}=e,l=!o&&!n&&t;return a&&!t&&r?{primaryAction:"stop",enterMode:i?"steer":"send",canSend:!1,showQueueButton:!1,showSecondaryStop:!1}:a&&t&&i?{primaryAction:"steer",enterMode:"steer",canSend:l,showQueueButton:!0,showSecondaryStop:r}:{primaryAction:"send",enterMode:a&&i?"steer":"send",canSend:l,showQueueButton:!1,showSecondaryStop:!!(a&&t&&r)}}var ZL=20;function KL(e,a){if(typeof a=="number"&&Number.isFinite(a)&&a>=1){let t=e==="compact-rect"?6:16;return Math.max(26,Math.round(a*ZL+t))}return e==="compact-rect"?22:e==="hero"?54:36}function YL({value:e,defaultValue:a="",onChange:t,placeholder:i,autoFocus:r=!1,disabled:o=!1,submitting:n=!1,stopping:l=!1,maxInputHeight:s,minRows:c,variant:u="default",isRunning:d=!1,queuedCount:f=0,onSend:p,onStop:b,supportSteerQueue:y=!0,contextChips:C,onRemoveContextChip:h,onAddContextChip:g,triggers:m,triggerPlacement:x="above",showAddButton:L,addButtonLabel:I,onAddClick:k,leading:D,leftSlot:U,trailingExtra:H,footerLeft:K,footerRight:F,showVoice:re=!0,voiceProps:B,showModelSelector:j=!1,model:J,modelCatalog:X,loadModelCatalog:Z,onModelChange:P,modelDisabled:M=!1,error:z=null,locale:w="zh",className:R,formClassName:Q,inputRef:ue}){let[O,G]=(0,Ka.useState)(a),ne=e!==void 0,oe=ne?e:O,be=(0,Ka.useRef)(null),V=(0,Ka.useCallback)(ee=>{be.current=ee,typeof ue=="function"?ue(ee):ue&&"current"in ue&&(ue.current=ee)},[ue]),ie=u==="compact-rect",te=u==="hero",Xe=KL(u,c),q=s??(ie?128:te?200:160),S=c??(te?2:1),N=(0,Ka.useCallback)(ee=>{ne||G(ee),t?.(ee)},[ne,t]),W=EL({value:oe,onChange:N,textareaRef:be,triggers:m,disabled:o,placement:x,locale:w,onAddChip:g});(0,Ka.useEffect)(()=>{r&&be.current?.focus()},[r]),(0,Ka.useEffect)(()=>{let ee=be.current;if(!ee)return;if(oe.length===0){ee.style.height=`${Xe}px`,ee.style.overflowY="hidden";return}ee.style.height="auto";let Fa=ee.scrollHeight,Fr=Math.min(q,Math.max(Xe,Fa));ee.style.height=`${Fr}px`,ee.style.overflowY=Fa>q?"auto":"hidden"},[oe,q,Xe]);let Ee=oe.trim().length>0,Ie=(0,Ka.useMemo)(()=>QL({isRunning:d,hasText:Ee,supportSteerQueue:y,hasOnStop:!!b,disabled:o,submitting:n}),[d,Ee,y,b,o,n]),ca=(0,Ka.useCallback)(ee=>{if(!Ie.canSend)return;let Fa=oe.trim();Fa&&(ne||G(""),p(Fa,ee))},[Ie.canSend,ne,p,oe]),ir=ee=>{ee?.preventDefault(),Ie.canSend&&ca(Ie.enterMode)},ii=(0,Ka.useCallback)(ee=>{let Fa=ee.trim();if(!Fa)return;let Fr=oe.trim();N(Fr?`${Fr} ${Fa}`:Fa),be.current?.focus()},[N,oe]),Vo=L??!!k,Ae=I||(w==="en"?"Add context or attachment":"\u6DFB\u52A0\u5185\u5BB9"),_e=i||(d&&y?w==="en"?"Type to steer (Enter) or queue (\u2318Enter)\u2026":"\u8F93\u5165\u5185\u5BB9\u63D2\u8BDD\uFF08Enter\uFF09\u6216\u6392\u961F\uFF08\u2318Enter\uFF09\u2026":w==="en"?"Ask anything\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),wa=x==="below"?"below":"above",$a=()=>!f||f<=0?null:(0,se.jsx)("span",{className:"dui-composer-queued-pill dui-num",role:"status","aria-live":"polite",children:w==="en"?`${f} queued`:`\u5DF2\u6392\u961F ${f} \u6761`}),ye=()=>Vo?(0,se.jsx)("button",{type:"button",className:"dui-composer-add-btn",disabled:o||!k,"aria-label":Ae,title:Ae,onClick:k,children:(0,se.jsx)(fu,{size:15})}):null,ht=()=>(0,se.jsxs)("div",{className:"dui-composer-actions",children:[Ie.showQueueButton&&(0,se.jsx)("button",{type:"button",className:"dui-composer-queue-btn","data-action":"queue",disabled:!Ie.canSend,"aria-label":w==="en"?"Queue message":"\u6392\u961F\u53D1\u9001",title:w==="en"?"Queue message (\u2318Enter)":"\u6392\u961F\u53D1\u9001 (\u2318Enter)",onClick:()=>ca("queue"),children:w==="en"?"Queue":"\u6392\u961F"}),Ie.showSecondaryStop&&b&&(0,se.jsx)("button",{type:"button",className:"dui-composer-stop-secondary","data-action":"stop-secondary",disabled:l,"aria-label":w==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:w==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:b,children:l?(0,se.jsx)(Bt,{size:12}):(0,se.jsx)(Wf,{size:10})}),Ie.primaryAction==="stop"&&b?(0,se.jsx)("button",{type:"button",className:"dui-composer-send dui-composer-send-stop","data-action":"stop",disabled:l,"aria-label":w==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:w==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:b,children:l?(0,se.jsx)(Bt,{size:13}):(0,se.jsx)(Wf,{size:11})}):Ie.primaryAction==="steer"?(0,se.jsxs)("button",{type:"submit",className:ie?"dui-composer-send dui-composer-send-steer":"dui-composer-send dui-composer-send-steer dui-composer-send-steer-pill","data-action":"steer","data-mode":"steer",disabled:!Ie.canSend,"aria-busy":n||void 0,"aria-label":w==="en"?"Steer send":"\u63D2\u8BDD\u53D1\u9001",title:w==="en"?"Steer send (Enter)":"\u63D2\u8BDD\u53D1\u9001 (Enter)",children:[!ie&&(0,se.jsx)("span",{className:"dui-composer-steer-label",children:w==="en"?"Steer":"\u63D2\u8BDD"}),n?(0,se.jsx)(Bt,{size:13}):(0,se.jsx)(Jv,{size:ie?14:15})]}):(0,se.jsx)("button",{type:"submit",className:"dui-composer-send","data-action":"send","data-mode":"send",disabled:!Ie.canSend,"aria-busy":n||void 0,"aria-label":w==="en"?"Send":"\u53D1\u9001",title:w==="en"?"Send (Enter)":"\u53D1\u9001 (Enter)",children:n?(0,se.jsx)(Bt,{size:13}):(0,se.jsx)(Jv,{size:ie?14:15})})]}),et=()=>(0,se.jsx)("textarea",{ref:V,rows:S,className:ie?"dui-composer-textarea dui-dock-textarea":"dui-composer-textarea",value:oe,disabled:o,placeholder:_e,onChange:ee=>{let Fa=ee.target.value;N(Fa),W.syncCursor(Fa,ee.target.selectionStart??Fa.length)},onClick:ee=>{W.syncCursor(ee.currentTarget.value,ee.currentTarget.selectionStart??ee.currentTarget.value.length)},onKeyUp:ee=>{(ee.key==="ArrowLeft"||ee.key==="ArrowRight"||ee.key==="Home"||ee.key==="End")&&W.syncCursor(ee.currentTarget.value,ee.currentTarget.selectionStart??ee.currentTarget.value.length)},onCompositionStart:W.handleCompositionStart,onCompositionEnd:W.handleCompositionEnd,onKeyDown:ee=>{if(!W.handleKeyDown(ee)&&!ee.nativeEvent.isComposing){if(ee.key==="Enter"&&(ee.metaKey||ee.ctrlKey)&&d&&y){ee.preventDefault(),Ie.canSend&&ca("queue");return}ee.key==="Enter"&&!ee.shiftKey&&!ee.metaKey&&!ee.ctrlKey&&!ee.altKey&&(ee.preventDefault(),Ie.canSend&&ca(Ie.enterMode))}}}),wi=()=>!C||C.length===0?null:(0,se.jsx)("div",{className:ie?"dui-context-bar dui-context-bar-compact":"dui-context-bar",role:"list","aria-label":w==="en"?"Attached context":"\u4E0A\u4E0B\u6587\u5F15\u7528",children:C.map(ee=>(0,se.jsxs)("span",{className:"dui-context-chip","data-kind":ee.kind||"text",role:"listitem",title:ee.preview||ee.label,children:[ee.imageUrl?(0,se.jsx)("img",{className:"dui-context-chip-thumb",src:ee.imageUrl,alt:""}):ee.kind==="image"||ee.kind==="region"?(0,se.jsx)(xb,{size:12,className:"dui-context-chip-icon"}):(0,se.jsx)(gu,{size:12,className:"dui-context-chip-icon"}),(0,se.jsx)("span",{className:"dui-context-chip-label",children:ee.label}),ee.meta&&(0,se.jsx)("span",{className:"dui-context-chip-meta dui-num",children:ee.meta}),h&&(0,se.jsx)("button",{type:"button",className:"dui-context-chip-remove","aria-label":`${w==="en"?"Remove":"\u79FB\u9664"} ${ee.label}`,onClick:()=>h(ee.id),children:(0,se.jsx)(rp,{size:10})})]},ee.id))}),rr=ie?!!(j||U||K||F):!!F;return(0,se.jsxs)("div",{className:["dui-root","dui-composer",R||""].filter(Boolean).join(" "),"data-variant":u,"data-running":d?"true":void 0,children:[x==="above"&&(0,se.jsx)(tb,{...W.popoverProps}),(0,se.jsxs)("form",{className:["dui-composer-card",Q||""].filter(Boolean).join(" "),"data-composer-card":"",onSubmit:ir,children:[wi(),ie?(0,se.jsxs)("div",{className:"dui-dock-input-row",children:[D&&(0,se.jsx)("div",{className:"dui-dock-leading",children:D}),ye(),et(),(0,se.jsxs)("div",{className:"dui-dock-trailing",children:[$a(),re&&(0,se.jsx)(lb,{compact:!0,iconOnly:!0,locale:w,disabled:o,...B,onTranscript:ii}),ht(),H]})]}):(0,se.jsxs)(se.Fragment,{children:[(0,se.jsxs)("div",{className:"dui-composer-scroll",children:[D&&(0,se.jsx)("div",{className:"dui-composer-leading",children:D}),et()]}),(0,se.jsxs)("div",{className:"dui-composer-row",children:[(0,se.jsxs)("div",{className:"dui-composer-tools",children:[ye(),U,!rr&&K,$a()]}),(0,se.jsxs)("div",{className:"dui-composer-trailing",children:[j&&(0,se.jsx)(rb,{compact:!0,placement:wa,value:J,catalog:X,loadCatalog:Z,onChange:P,disabled:o||M,locale:w}),H,re&&(0,se.jsx)(lb,{compact:!0,iconOnly:!0,locale:w,disabled:o,...B,onTranscript:ii}),ht()]})]})]}),rr&&(0,se.jsxs)("div",{className:"dui-dock-footer dui-composer-footer",children:[(0,se.jsxs)("div",{className:"dui-dock-footer-left",children:[ie&&U,K]}),(0,se.jsxs)("div",{className:"dui-dock-footer-right",children:[ie&&j&&(0,se.jsx)(rb,{compact:!0,placement:wa,value:J,catalog:X,loadCatalog:Z,onChange:P,disabled:o||M,locale:w}),F]})]}),z&&(0,se.jsx)("p",{className:"dui-dock-error dui-composer-error",role:"alert",children:z})]}),x==="below"&&(0,se.jsx)(tb,{...W.popoverProps})]})}function Rt(e){let a=String(e??"").trim().toLowerCase();return a?a==="read_image"?"readImage":a==="read"||a==="read_file"?"read":a==="grep"||a==="glob"||a.endsWith("_inspect")?"search":a==="write"||a==="write_file"?"write":a==="edit"||a==="edit_file"||a==="apply_patch"?"edit":a==="bash"||a==="pwsh"||a==="exec_command"||a==="write_stdin"||a.startsWith("terminal_")?"commands":a==="run_code"?"code":a==="web_search"?"webSearch":a==="web_fetch"?"webFetch":a==="subagent"||a.startsWith("subagent_")?"subagents":a==="todo_write"||a==="create_goal"||a==="update_goal"||a==="get_goal"?"plan":a==="ask_user_question"||a==="request_user_input"?"questions":"tools":"tools"}function za(e,a=64){let t=e.replace(/\s+/g," ").trim();return t?t.length>a?`${t.slice(0,a-1)}\u2026`:t:""}function _f(e){let a=e.trim().replace(/^\/Users\/[^/]+\//,"~/");if(a.length<=56)return a;let t=a.split("/").filter(Boolean);return t.length<=3?za(a,56):`\u2026/${t.slice(-3).join("/")}`}function Gf(e){let a=e.trim();try{let t=new URL(a),i=t.pathname&&t.pathname!=="/"?t.pathname:"";return za(`${t.host}${i}`,56)}catch{return za(a,56)}}function Zf(e){if(!e)return null;if(typeof e=="object"&&!Array.isArray(e))return e;if(typeof e=="string"){let a=e.trim();if(a.startsWith("{")&&a.endsWith("}"))try{let t=JSON.parse(a);if(t&&typeof t=="object"&&!Array.isArray(t))return t}catch{return null}}return null}function pt(e,a){for(let t of a){let i=e[t];if(typeof i=="string"&&i.trim())return i.trim()}}function sb(e,a){for(let t of a){let i=e[t];if(typeof i=="string"&&i.trim())return i.replace(/\r\n/g,`
`)}}function JL(e){return e.replace(/\\n/g,`
`).replace(/\\r/g,"\r").replace(/\\t/g,"	").replace(/\\"/g,'"').replace(/\\\\/g,"\\")}function ub(e,a){let t=e.trim();if(t.startsWith("{"))for(let i of a){let o=new RegExp(`"${i}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)(?:"|$)`).exec(t);if(o&&o[1]){let n=JL(o[1]);if(n.trim())return n}}}function su(e){let a=e.trim();return a.startsWith("{")&&(a.endsWith("}")||/"(?:code|description|script|source|command|file_path|path)"\s*:/.test(a))}function al(e){let a=typeof e.input=="string"?e.input:"",t=typeof e.summary=="string"?e.summary.trim():"",i=Zf(a),r=su(t)?Zf(t):null,o=(typeof e.code=="string"&&e.code.trim()?e.code.replace(/\r\n/g,`
`):"")||(i?sb(i,["code","script","source"])??"":"")||(r?sb(r,["code","script","source"])??"":"");!o&&a.trim().startsWith("{")&&(o=ub(a,["code","script","source"])??""),!o&&a.trim()&&!su(a)&&(o=a.replace(/\r\n/g,`
`));let n=(i?pt(i,["description","title","label","summary"])??"":"")||(r?pt(r,["description","title","label","summary"])??"":"");if(!n&&t&&!su(t)&&(n=t),!n&&a.trim().startsWith("{")){let l=ub(a,["description","title","label","summary"]);l&&(n=l.trim())}return{description:n.trim(),code:o,rawInput:a}}function ar(e,a){if(a==null)return;let t=Rt(e),i=Zf(a);if(i){if(t==="read"||t==="readImage"||t==="write"||t==="edit"){let o=pt(i,["file_path","filePath","path","target_file","filename","file"]);if(o)return _f(o)}if(t==="search"){let o=pt(i,["pattern","query","glob","path","dir","directory"]);if(o)return za(o)}if(t==="commands"){let o=pt(i,["command","cmd","script","chars","input"]);if(o)return za(o)}if(t==="code"){let o=pt(i,["description","title","label","summary"]);if(o)return za(o);let n=pt(i,["code","script","source"]);if(n){let l=n.split(`
`).map(s=>s.trim()).find(s=>s&&!s.startsWith("#")&&!s.startsWith("//")&&!s.startsWith("/*"));if(l)return za(l)}}if(t==="webSearch"){let o=pt(i,["query","q","search_term"]);if(o)return za(o)}if(t==="webFetch"){let o=pt(i,["url","uri","href"]);if(o)return Gf(o)}if(t==="subagents"){let o=pt(i,["description","task","title","name","prompt"]);if(o)return za(o)}if(t==="plan"){let o=pt(i,["title","goal","summary","description"]);if(o)return za(o)}if(t==="questions"){let o=pt(i,["question","title","header","prompt"]);if(o)return za(o)}let r=pt(i,["file_path","filePath","path","query","pattern","command","cmd","url","description","title","name","summary"]);return r?r.startsWith("http://")||r.startsWith("https://")?Gf(r):r.includes("/")&&!r.includes(" ")?_f(r):za(r):void 0}if(typeof a=="string"){let r=a.trim();if(!r)return;if(t==="code"&&su(r)){let o=al({name:e,input:r});if(o.description)return za(o.description);if(o.code){let n=o.code.split(`
`).map(l=>l.trim()).find(l=>l&&!l.startsWith("#")&&!l.startsWith("//")&&!l.startsWith("/*"));if(n)return za(n)}return}return(t==="read"||t==="readImage"||t==="write"||t==="edit")&&r.includes("/")&&!r.includes(" ")?_f(r):t==="webFetch"&&(r.startsWith("http://")||r.startsWith("https://"))?Gf(r):za(r)}}var $L={read:"\u5DF2\u8BFB\u53D6\u6587\u4EF6",readImage:"\u5DF2\u8BFB\u53D6\u56FE\u7247",write:"\u5DF2\u5199\u5165\u6587\u4EF6",search:"\u5DF2\u641C\u7D22\u4EE3\u7801",edit:"\u4FEE\u6539\u4E86\u6587\u4EF6",commands:"\u6267\u884C\u4E86\u547D\u4EE4",code:"\u8FD0\u884C\u4E86\u4EE3\u7801",webSearch:"\u641C\u7D22\u4E86\u7F51\u9875",webFetch:"\u83B7\u53D6\u4E86\u7F51\u9875",subagents:"\u534F\u8C03\u4E86\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u4E86\u8BA1\u5212",questions:"\u5B8C\u6210\u4E86\u63D0\u95EE",tools:"\u8C03\u7528\u4E86\u5DE5\u5177",context:"\u5DF2\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u5DF2\u5B8C\u6210\u5206\u6790"},eS={read:"Read files",readImage:"Read images",write:"Wrote files",search:"Searched code",edit:"Edited files",commands:"Ran commands",code:"Ran code",webSearch:"Searched the web",webFetch:"Fetched web pages",subagents:"Coordinated subagents",plan:"Updated plan",questions:"Asked questions",tools:"Used tools",context:"Loaded context",thinking:"Finished analyzing"};function Yn(e){return e&&e.charAt(0).toLowerCase()+e.slice(1)}function Cb(e,a="zh"){let t=a==="en";if(!e||e.length===0)return t?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let i=[];for(let d of e)if(typeof d=="string")d.trim()&&i.push(d);else if(d&&typeof d=="object"){if(Array.isArray(d.subCalls)&&d.subCalls.length>0)for(let f of d.subCalls)f&&typeof f.name=="string"&&f.name.trim()&&i.push(f.name);typeof d.name=="string"&&d.name.trim()&&i.push(d.name)}if(i.length===0)return t?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let r=new Map,o=new Map;i.forEach((d,f)=>{let p=Rt(d);r.set(p,(r.get(p)??0)+1),o.has(p)||o.set(p,f)});let n=[...r.keys()].sort((d,f)=>{let p=(r.get(f)??0)-(r.get(d)??0);return p!==0?p:(o.get(d)??0)-(o.get(f)??0)}),l=n.slice(0,3),s=n.length>3;if(t){let d=l.map(f=>eS[f]);return d.length===1?d[0]:d.length===2?`${d[0]} and ${Yn(d[1])}`:s?`${d[0]}, ${Yn(d[1])}, ${Yn(d[2])}, etc.`:`${d[0]}, ${Yn(d[1])}, and ${Yn(d[2])}`}let c=l.map(d=>$L[d]);if(c.length===1)return c[0];if(c.length===2)return c[0].startsWith("\u5DF2")&&c[1].startsWith("\u5DF2")?`${c[0]}\u548C${c[1].slice(1)}`:`${c[0]}\u3001${c[1]}`;let u=c.join("\u3001");return s?`${u}\u7B49`:u}var aS={read:"\u51C6\u5907\u8BFB\u53D6\u6587\u4EF6",readImage:"\u51C6\u5907\u8BFB\u53D6\u56FE\u7247",search:"\u51C6\u5907\u641C\u7D22\u4EE3\u7801",write:"\u51C6\u5907\u5199\u5165\u6587\u4EF6",edit:"\u51C6\u5907\u4FEE\u6539\u6587\u4EF6",commands:"\u51C6\u5907\u6267\u884C\u547D\u4EE4",code:"\u51C6\u5907\u8FD0\u884C\u4EE3\u7801",webSearch:"\u51C6\u5907\u8054\u7F51\u641C\u7D22",webFetch:"\u51C6\u5907\u83B7\u53D6\u7F51\u9875",subagents:"\u51C6\u5907\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u51C6\u5907\u66F4\u65B0\u8BA1\u5212",questions:"\u51C6\u5907\u63D0\u95EE",tools:"\u51C6\u5907\u8C03\u7528\u5DE5\u5177",context:"\u51C6\u5907\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u51C6\u5907\u601D\u8003"},tS={read:"Preparing to read files",readImage:"Preparing to read images",search:"Preparing to search code",write:"Preparing to write files",edit:"Preparing to edit files",commands:"Preparing to run command",code:"Preparing to run code",webSearch:"Preparing web search",webFetch:"Preparing to fetch page",subagents:"Preparing subagents",plan:"Preparing plan",questions:"Preparing question",tools:"Preparing tool call",context:"Preparing context",thinking:"Preparing to think"},iS={read:"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6",readImage:"\u6B63\u5728\u8BFB\u53D6\u56FE\u7247",search:"\u6B63\u5728\u641C\u7D22\u4EE3\u7801",write:"\u6B63\u5728\u5199\u5165\u6587\u4EF6",edit:"\u6B63\u5728\u4FEE\u6539\u6587\u4EF6",commands:"\u6B63\u5728\u6267\u884C\u547D\u4EE4",code:"\u6B63\u5728\u8FD0\u884C\u4EE3\u7801",webSearch:"\u6B63\u5728\u8054\u7F51\u641C\u7D22",webFetch:"\u6B63\u5728\u83B7\u53D6\u7F51\u9875",subagents:"\u6B63\u5728\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u6B63\u5728\u66F4\u65B0\u8BA1\u5212",questions:"\u6B63\u5728\u7B49\u5F85\u56DE\u7B54",tools:"\u6B63\u5728\u8C03\u7528\u5DE5\u5177",context:"\u6B63\u5728\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u601D\u8003\u4E2D"},rS={read:"Reading files",readImage:"Reading image",search:"Searching code",write:"Writing files",edit:"Editing files",commands:"Running command",code:"Running code",webSearch:"Searching web",webFetch:"Fetching page",subagents:"Coordinating subagents",plan:"Updating plan",questions:"Waiting for answer",tools:"Running tool",context:"Loading context",thinking:"Thinking"};function er(e,a,t=!1,i,r="zh"){let o=r==="en",n=a?za(a,64):"";if(t){let s=o?tS[e]:aS[e];return n?`${s} \xB7 ${n}`:s}if(e==="thinking"){if(i&&i.length>0){let s=Cb(i,r);return o?`${s}, thinking next step`:`${s}\uFF0C\u601D\u8003\u4E0B\u4E00\u6B65`}return o?"Thinking":"\u601D\u8003\u4E2D"}let l=o?rS[e]:iS[e];return n?`${l} \xB7 ${n}`:l}var oS={read:"\u8BFB\u53D6\u6587\u4EF6",readImage:"\u8BFB\u53D6\u56FE\u7247",search:"\u641C\u7D22\u4EE3\u7801",write:"\u5199\u5165\u6587\u4EF6",edit:"\u4FEE\u6539\u6587\u4EF6",commands:"\u6267\u884C\u547D\u4EE4",code:"\u8FD0\u884C\u4EE3\u7801",webSearch:"\u8054\u7F51\u641C\u7D22",webFetch:"\u83B7\u53D6\u7F51\u9875",subagents:"\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u8BA1\u5212",questions:"\u53D1\u8D77\u63D0\u95EE",tools:"\u8C03\u7528\u5DE5\u5177",context:"\u4E0A\u4E0B\u6587\u6CE8\u5165",thinking:"\u601D\u8003"},nS={read:"Read file",readImage:"Read image",search:"Search code",write:"Write file",edit:"Edit file",commands:"Run command",code:"Run code",webSearch:"Web search",webFetch:"Fetch page",subagents:"Subagent",plan:"Update plan",questions:"Ask user",tools:"Tool call",context:"Context injection",thinking:"Thinking"};function Kf(e,a="zh"){let t=Rt(e);return t==="tools"&&e.trim()?e.trim():a==="en"?nS[t]:oS[t]}function lS(e,a="zh"){if(e==null||!Number.isFinite(e)||e<0)return"";let t=a==="en";if(e<1e3)return t?"<1s":"\u4E0D\u5230 1 \u79D2";let i=Math.max(1,Math.round(e/1e3));if(i<60)return t?`${i}s`:`${i} \u79D2`;let r=Math.floor(i/60),o=i%60;return t?o>0?`${r}m ${o}s`:`${r}m`:o>0?`${r} \u5206 ${o} \u79D2`:`${r} \u5206`}function sS(e){let a=e.locale??"zh",t=a==="en";if(e.error)return t?"Failed":"\u5904\u7406\u5931\u8D25";let i=lS(e.durationMs,a);return i?t?`Completed in ${i}`:i.startsWith("\u4E0D\u5230")?`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6${i}`:`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6 ${i}`:t?"Completed":"\u5DF2\u5B8C\u6210"}function uS(e){return e.trim().replace(/^\/Users\/[^/]+\//,"~/")}function dS(e){let a=[],t=new Set,i=/(?:~\/|\/[^\s"'`<>()[\],;:]+\/)?(?:AGENTS|CLAUDE)\.md\b/gi,r;for(;(r=i.exec(e))!==null;){let o=uS(r[0]);t.has(o)||(t.add(o),a.push(o))}return a}function Vf(e,a,t){let i=e.trim();if(!i)return null;let r=(t??"").toLowerCase();if(r==="runtime-context")return{id:`ctx-${a}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:i};if(r==="skill-catalog"||r==="available_skills"||r==="skills")return{id:`ctx-${a}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:i};if(r==="time-context")return{id:`ctx-${a}-time-context`,label:"time-context",tags:["time-context"],content:i};let o=dS(i);if(o.length>0)return{id:`ctx-${a}-agents`,label:o.join(", "),tags:o,content:i};let n=i.toLowerCase();if(n.includes("runtime-context")||n.includes("runtime context")||n.includes("working directory")&&(n.includes("platform")||n.includes("shell")||n.includes("os"))||n.includes("operating system")&&n.includes("workspace"))return{id:`ctx-${a}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:i};if(n.includes("skill-catalog")||n.includes("available skills")||n.includes("skill.md"))return{id:`ctx-${a}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:i};if(n.includes("time-context")||/\b(?:current\s+(?:date|time)|today'?s\s+date|local\s+time)\b/i.test(i))return{id:`ctx-${a}-time-context`,label:"time-context",tags:["time-context"],content:i};let l=t?t.trim():"system-reminder";return{id:`ctx-${a}-${l.replace(/[^a-z0-9_-]/gi,"").toLowerCase()||"context"}`,label:l,content:i}}function uu(e){let a=String(e??"");if(!a)return[];let t=[],i=0,r=/<(runtime-context|skill-catalog|time-context|available_skills)\b[^>]*>([\s\S]*?)<\/\1>/gi,o=/<(system-reminder|skill_content)\b([^>]*)>([\s\S]*?)(?:<\/\1>|$)/gi,n;for(;(n=o.exec(a))!==null;){let l=n[1].toLowerCase(),s=n[2]??"",c=(n[3]??"").trim();if(!c)continue;if(l==="skill_content"){let b=/\bname\s*=\s*["']([^"']+)["']/i.exec(s)?.[1]?.trim()||"skill-content";t.push({id:`ctx-${i++}-skill`,label:b,tags:[b],content:c});continue}let u=!1;r.lastIndex=0;let d,f=[];for(;(d=r.exec(c))!==null;){u=!0,f.push([d.index,d.index+d[0].length]);let p=Vf(d[2],i++,d[1]);p&&t.push(p)}if(u){let p="",b=0;for(let[C,h]of f)p+=c.slice(b,C),b=h;p+=c.slice(b);let y=Vf(p,i++);y&&t.push(y)}else{let p=Vf(c,i++);p&&t.push(p)}}return t}function cS(e,a,t=500){let[i,r]=(0,ai.useState)(e),o=(0,ai.useRef)(Date.now()),n=(0,ai.useRef)(e),l=(0,ai.useRef)(null);return n.current=e,(0,ai.useEffect)(()=>{let s=()=>{l.current!==null&&(clearTimeout(l.current),l.current=null)};if(!a||t<=0){s(),i!==e&&(o.current=Date.now(),r(e));return}if(e===i){s();return}if(!i){s(),o.current=Date.now(),r(e);return}let c=Date.now()-o.current;if(c>=t){s(),o.current=Date.now(),r(e);return}s();let u=Math.max(16,t-c);return l.current=setTimeout(()=>{l.current=null,o.current=Date.now(),r(n.current)},u),s},[e,a,t,i]),a?i:e}function el({active:e=!1,children:a,className:t,as:i="span"}){return ai.default.createElement(i,{className:t?`dui-shimmer ${t}`:"dui-shimmer","data-active":e?"true":"false"},a)}var fS=/^(?:(dsh-ui)|visual(?:-(svg|html|diagram|chart|dsh-ui))?)(?:\s+(.*))?$/i,db=/^(?:https?:\/\/|mailto:|#|\/(?!\/))/i,pS=/^\[((?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*)\]$/i;function hS(e){if(!e)return{};let a={},t=/title\s*=\s*(?:"([^"]+)"|'([^']+)'|(\S+))/i.exec(e);t&&(a.title=(t[1]??t[2]??t[3]??"").trim());let i=/caption\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(e);i&&(a.caption=(i[1]??i[2]??"").trim());let r=/height\s*=\s*(\d{2,4})/i.exec(e);return r&&(a.height=Number(r[1])),a}function mS(e,a,t,i){let r=hS(a),o=t.trim(),n=e?e.toLowerCase():void 0;if(!n&&o.startsWith("{")&&o.endsWith("}"))try{let u=JSON.parse(o),d=u.kind;if((d==="svg"||d==="html"||d==="diagram"||d==="chart"||d==="dsh-ui")&&typeof u.content=="string")return{kind:d,title:typeof u.title=="string"?u.title:r.title,caption:typeof u.caption=="string"?u.caption:r.caption,content:u.content,aspectRatio:typeof u.aspectRatio=="string"?u.aspectRatio:void 0,height:typeof u.height=="number"?u.height:r.height,rawLanguage:"visual",closed:i}}catch{}let l=r.title,s=r.caption;if(!l){let u=/^<!--\s*title:\s*(.+?)\s*-->/i.exec(o);u&&(l=u[1].trim())}if(!s){let u=/<!--\s*caption:\s*(.+?)\s*-->/i.exec(o);u&&(s=u[1].trim())}return{kind:n??(/<svg[\s>]/i.test(o)?"svg":"html"),...l?{title:l}:{},...s?{caption:s}:{},content:o,...r.height?{height:r.height}:{},rawLanguage:n==="dsh-ui"?"dsh-ui":e?`visual-${e.toLowerCase()}`:"visual",closed:i}}function Yf(e){let a=e.trim();return a.startsWith("|")&&(a=a.slice(1)),a.endsWith("|")&&(a=a.slice(0,-1)),a.split("|").map(t=>t.trim())}function gS(e){let a=e.trim();if(!a.includes("-"))return!1;let t=Yf(a);return t.length>0&&t.every(i=>/^:?-{2,}:?$/.test(i))}function xS(e){let a=e,t="";for(;a.length>0;){let i=a[a.length-1];if(/[.,;:!?'"，。；：！？、]/.test(i)){t=i+t,a=a.slice(0,-1);continue}if(i===")"){let r=(a.match(/\(/g)||[]).length;if((a.match(/\)/g)||[]).length>r){t=i+t,a=a.slice(0,-1);continue}}if(i==="]"){let r=(a.match(/\[/g)||[]).length;if((a.match(/\]/g)||[]).length>r){t=i+t,a=a.slice(0,-1);continue}}break}return{url:a,trailing:t}}function vS(e){let a=String(e??"").replace(/\r\n/g,`
`).split(`
`),t=[],i=0;for(;i<a.length;){let r=a[i]??"",o=r.trim();if(!o){i+=1;continue}let n=/^(`{3,}|~{3,})\s*(.*)$/.exec(o);if(n){let c=n[1],u=c[0],d=c.length,f=(n[2]??"").trim(),p=[],b=!1;for(i+=1;i<a.length;){let C=(a[i]??"").trim();if(C.startsWith(u.repeat(d))&&C.replace(new RegExp(`\\${u}`,"g"),"").trim()===""){b=!0,i+=1;break}p.push(a[i]??""),i+=1}let y=fS.exec(f);if(y){let C=y[1]||y[2],h=y[3];t.push({type:"visual",payload:mS(C,h,p.join(`
`),b)})}else t.push({type:"code",lang:f.split(/\s+/)[0]||"",code:p.join(`
`),closed:b});continue}if(o.startsWith("$$")){let c=/^\$\$(.+)\$\$$/.exec(o);if(c){t.push({type:"math",latex:c[1].trim()}),i+=1;continue}let u=[],d=o.slice(2).trim();for(d&&u.push(d),i+=1;i<a.length;){let f=(a[i]??"").trim();if(f.endsWith("$$")){let p=f.slice(0,-2).trim();p&&u.push(p),i+=1;break}u.push(a[i]??""),i+=1}t.push({type:"math",latex:u.join(`
`).trim()});continue}if(o.startsWith("\\[")){let c=/^\\\[(.+)\\\]$/.exec(o);if(c){t.push({type:"math",latex:c[1].trim()}),i+=1;continue}let u=[],d=o.slice(2).trim();for(d&&u.push(d),i+=1;i<a.length;){let f=(a[i]??"").trim();if(f.endsWith("\\]")){let p=f.slice(0,-2).trim();p&&u.push(p),i+=1;break}u.push(a[i]??""),i+=1}t.push({type:"math",latex:u.join(`
`).trim()});continue}if(/^(?:---+|\*\*\*+|___+)$/.test(o)){t.push({type:"hr"}),i+=1;continue}let l=/^(#{1,4})\s+(.+)$/.exec(o);if(l){t.push({type:"heading",level:Math.min(4,l[1].length),text:l[2].trim()}),i+=1;continue}if(/^>\s?/.test(o)){let c=[];for(;i<a.length&&/^>\s?/.test((a[i]??"").trim());)c.push((a[i]??"").trim().replace(/^>\s?/,"")),i+=1;t.push({type:"blockquote",lines:c});continue}if(o.includes("|")&&i+1<a.length&&gS(a[i+1]??"")){let c=Yf(r);i+=2;let u=[];for(;i<a.length;){let d=(a[i]??"").trim();if(!d||!d.includes("|"))break;u.push(Yf(d)),i+=1}t.push({type:"table",headers:c,rows:u});continue}if(/^\s*[-*•]\s+/.test(r)){let c=[];for(;i<a.length&&/^\s*[-*•]\s+/.test(a[i]??"");)c.push((a[i]??"").replace(/^\s*[-*•]\s+/,"")),i+=1;t.push({type:"ul",items:c});continue}if(/^\s*\d+[.)]\s+/.test(r)){let c=[];for(;i<a.length&&/^\s*\d+[.)]\s+/.test(a[i]??"");)c.push((a[i]??"").replace(/^\s*\d+[.)]\s+/,"")),i+=1;t.push({type:"ol",items:c});continue}let s=[r];for(i+=1;i<a.length;){let c=a[i]??"",u=c.trim();if(!u||/^(`{3,}|~{3,})/.test(u)||u.startsWith("$$")||u.startsWith("\\[")||/^(#{1,4})\s+/.test(u)||/^>\s?/.test(u)||/^\s*[-*•]\s+/.test(c)||/^\s*\d+[.)]\s+/.test(c)||/^(?:---+|\*\*\*+|___+)$/.test(u))break;s.push(c),i+=1}t.push({type:"paragraph",text:s.join(`
`)})}return t}function bS(e){let a=[],t=/(`[^`\n]+`|\[\[[^\]\n]+?\]\]|\[(?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*\]|\[[^\]\n]+\]\([^)\n]+\)|\\\((?:[^\\\n]|\\(?!\)))+?\\\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+?(?<!\s)\*|\$(?!\$)(?!\s)[^$\n]+?(?<!\s)\$|https?:\/\/[^\s<>"\u3000-\u303f\uff00-\uffef\u4e00-\u9fff]+)/gi,i=0,r;for(;(r=t.exec(e))!==null;){r.index>i&&a.push({type:"text",value:e.slice(i,r.index)});let o=r[0];if(o.startsWith("`")&&o.endsWith("`"))a.push({type:"code",value:o.slice(1,-1)});else if(o.startsWith("[[")&&o.endsWith("]]")){let n=o.slice(2,-2),l=n.indexOf("|"),s=(l>=0?n.slice(0,l):n).trim(),c=(l>=0?n.slice(l+1):n).trim();s?a.push({type:"citation",citation:{kind:"note",raw:o,noteRef:s,label:c||s}}):a.push({type:"text",value:o})}else if(pS.test(o)){let l=o.slice(1,-1).split(/\s*[,，、;；]\s*/).filter(Boolean),s=[];for(let c of l){let u=/(\d+)/.exec(c);u&&s.push(Number(u[1]))}if(s.length===1)a.push({type:"citation",citation:{kind:"page",raw:o,page:s[0],label:`p.${s[0]}`}});else if(s.length>1)for(let c of s)a.push({type:"citation",citation:{kind:"page",raw:`[p.${c}]`,page:c,label:`p.${c}`}});else a.push({type:"text",value:o})}else if(o.startsWith("[")&&o.includes("](")&&o.endsWith(")")){let n=o.indexOf("]("),l=o.slice(1,n),s=o.slice(n+2,-1).trim();db.test(s)?a.push({type:"link",label:l,href:s}):a.push({type:"text",value:l})}else if(o.startsWith("\\(")&&o.endsWith("\\)")){let n=o.slice(2,-2).trim();n?a.push({type:"math",value:n}):a.push({type:"text",value:o})}else if(o.startsWith("**")&&o.endsWith("**"))a.push({type:"bold",value:o.slice(2,-2)});else if(o.startsWith("~~")&&o.endsWith("~~"))a.push({type:"strike",value:o.slice(2,-2)});else if(o.startsWith("*")&&o.endsWith("*"))a.push({type:"italic",value:o.slice(1,-1)});else if(o.startsWith("$")&&o.endsWith("$")){let n=o.slice(1,-1);/^\d[\d.,]*(\s+(to|and|-|–)\s+)?/i.test(n)&&!/[\\^_=+\-*/(){}]/.test(n)?a.push({type:"text",value:o}):a.push({type:"math",value:n})}else if(/^https?:\/\//i.test(o)){let{url:n,trailing:l}=xS(o);n&&db.test(n)?(a.push({type:"link",label:n,href:n}),l&&a.push({type:"text",value:l})):a.push({type:"text",value:o})}else a.push({type:"text",value:o});i=r.index+o.length}return i<e.length&&a.push({type:"text",value:e.slice(i)}),a}function yS(e,a){let t=globalThis?.katex;if(!t||typeof t.renderToString!="function")return null;try{let i=t.renderToString(e,{displayMode:a,throwOnError:!0,strict:!1});return typeof i=="string"&&i.length>0&&!i.includes("katex-error")?i:null}catch{return null}}function wS(e){return e.replace(/<script[\s\S]*?<\/script>/gi,"").replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,"").replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,"").replace(/javascript\s*:/gi,"")}function LS({payload:e,locale:a}){return(0,Y.jsx)("div",{className:"dui-tray dui-visual-skeleton",role:"status","aria-live":"polite",children:(0,Y.jsxs)("div",{className:"dui-tray-inner dui-visual-skeleton-inner",children:[(0,Y.jsxs)("div",{className:"dui-visual-skeleton-row",children:[(0,Y.jsx)(Bt,{size:13,className:"dui-activity-spinner"}),(0,Y.jsx)("span",{className:"dui-visual-skeleton-label",children:e.title?a==="en"?`Generating visual view: ${e.title}\u2026`:`\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\uFF1A${e.title}\u2026`:a==="en"?"Generating visual view\u2026":"\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\u2026"})]}),(0,Y.jsxs)("div",{className:"dui-visual-skeleton-bars","aria-hidden":"true",children:[(0,Y.jsx)("span",{className:"dui-skeleton-line",style:{width:"78%"}}),(0,Y.jsx)("span",{className:"dui-skeleton-line",style:{width:"54%"}})]})]})})}function SS({payload:e,locale:a}){let[t,i]=(0,tr.useState)(!1),r=(0,tr.useMemo)(()=>e.kind==="svg"?wS(e.content):"",[e.kind,e.content]),o=()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(e.content).then(()=>{i(!0),window.setTimeout(()=>i(!1),1600)})};return(0,Y.jsxs)("div",{className:"dui-tray dui-visual-fallback",children:[(0,Y.jsxs)("div",{className:"dui-tray-head",children:[(0,Y.jsxs)("div",{className:"dui-visual-fallback-meta",children:[(0,Y.jsx)("span",{className:"dui-pill",children:e.kind.toUpperCase()}),e.title&&(0,Y.jsx)("span",{className:"dui-visual-fallback-title",children:e.title})]}),(0,Y.jsx)("button",{type:"button",className:"dui-icon-btn","aria-label":a==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",title:a==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",onClick:o,children:t?(0,Y.jsx)(Nr,{size:12}):(0,Y.jsx)(mu,{size:12})})]}),(0,Y.jsxs)("div",{className:"dui-tray-inner dui-visual-fallback-body",children:[e.kind==="svg"&&/<svg[\s>]/i.test(r)?(0,Y.jsx)("div",{className:"dui-visual-svg-stage",dangerouslySetInnerHTML:{__html:r}}):e.kind==="html"?(0,Y.jsx)("iframe",{className:"dui-visual-iframe",sandbox:"allow-scripts",title:e.title||"Visual preview",style:{height:e.height?`${Math.min(640,Math.max(160,e.height))}px`:"260px"},srcDoc:e.content}):(0,Y.jsx)("pre",{className:"dui-md-pre",children:(0,Y.jsx)("code",{children:e.content})}),e.caption&&(0,Y.jsx)("p",{className:"dui-visual-caption",children:e.caption})]})]})}function CS({lang:e,code:a,locale:t}){let[i,r]=(0,tr.useState)(!1);return(0,Y.jsxs)("div",{className:"dui-md-codewrap",children:[(0,Y.jsxs)("div",{className:"dui-md-codebar",children:[(0,Y.jsx)("span",{className:"dui-mono dui-md-codelang",children:e||"code"}),(0,Y.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":t==="en"?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(a).then(()=>{r(!0),window.setTimeout(()=>r(!1),1600)})},children:[i?(0,Y.jsx)(Nr,{size:11}):(0,Y.jsx)(mu,{size:11}),(0,Y.jsx)("span",{children:i?t==="en"?"Copied":"\u5DF2\u590D\u5236":t==="en"?"Copy":"\u590D\u5236"})]})]}),(0,Y.jsx)("pre",{className:"dui-md-pre",children:(0,Y.jsx)("code",{children:a})})]})}function Rr({text:e,className:a,locale:t="zh",streaming:i=!1,renderMath:r,renderVisualBlock:o,onCitationClick:n}){let l=(0,tr.useMemo)(()=>vS(e),[e]),s=(d,f)=>{if(r)try{let p=r(d,f);if(p!=null)return p}catch{}else{let p=yS(d,f);if(p)return(0,Y.jsx)("span",{className:"dui-md-katex",dangerouslySetInnerHTML:{__html:p}})}return f?(0,Y.jsx)("pre",{className:"dui-md-pre",children:(0,Y.jsx)("code",{children:d})}):(0,Y.jsx)("code",{className:"dui-md-code",children:d})},c=(d,f=0)=>bS(d).map((b,y)=>{switch(b.type){case"text":return(0,Y.jsx)(tr.default.Fragment,{children:b.value},y);case"code":return(0,Y.jsx)("code",{className:"dui-md-code",children:b.value},y);case"bold":return(0,Y.jsx)("strong",{children:f<3?c(b.value,f+1):b.value},y);case"italic":return(0,Y.jsx)("em",{children:f<3?c(b.value,f+1):b.value},y);case"strike":return(0,Y.jsx)("del",{children:f<3?c(b.value,f+1):b.value},y);case"math":return(0,Y.jsx)("span",{className:"dui-md-math-inline",children:s(b.value,!1)},y);case"link":return(0,Y.jsx)("a",{className:"dui-md-link",href:b.href,target:b.href.startsWith("#")?void 0:"_blank",rel:"noopener noreferrer",children:b.label},y);case"citation":{let C=b.citation;return(0,Y.jsx)("button",{type:"button",className:"dui-citation-pill dui-num","data-kind":C.kind,title:C.kind==="page"?`${t==="en"?"Jump to page":"\u8DF3\u8F6C\u5230\u7B2C"} ${C.page}`:C.noteRef,onClick:()=>n?.(C),children:C.label},y)}}}),u=0;return(0,Y.jsx)("div",{className:a?`dui-md ${a}`:"dui-md",children:l.map((d,f)=>{switch(d.type){case"heading":{let p=`dui-md-heading dui-md-h${d.level}`;return(0,Y.jsx)("p",{className:p,role:"heading","aria-level":d.level+1,children:c(d.text)},f)}case"paragraph":return(0,Y.jsx)("p",{className:"dui-md-p",children:c(d.text)},f);case"code":return(0,Y.jsx)(CS,{lang:d.lang,code:d.code,locale:t},f);case"visual":{let p=u++;return i&&d.payload.closed===!1?(0,Y.jsx)("div",{className:"dui-md-visual",children:(0,Y.jsx)(LS,{payload:d.payload,locale:t})},f):(0,Y.jsx)("div",{className:"dui-md-visual",children:o?o(d.payload,p):(0,Y.jsx)(SS,{payload:d.payload,locale:t})},f)}case"math":return(0,Y.jsx)("div",{className:"dui-md-math-block",children:s(d.latex,!0)},f);case"ul":return(0,Y.jsx)("ul",{className:"dui-md-list",children:d.items.map((p,b)=>(0,Y.jsx)("li",{children:c(p)},b))},f);case"ol":return(0,Y.jsx)("ol",{className:"dui-md-list",children:d.items.map((p,b)=>(0,Y.jsx)("li",{children:c(p)},b))},f);case"blockquote":return(0,Y.jsx)("div",{className:"dui-md-quote",role:"note",children:d.lines.map((p,b)=>(0,Y.jsx)("p",{className:"dui-md-p",children:c(p)},b))},f);case"table":return(0,Y.jsx)("div",{className:"dui-md-table-wrap",children:(0,Y.jsxs)("table",{className:"dui-md-table",children:[(0,Y.jsx)("thead",{children:(0,Y.jsx)("tr",{children:d.headers.map((p,b)=>(0,Y.jsx)("th",{children:c(p)},b))})}),(0,Y.jsx)("tbody",{children:d.rows.map((p,b)=>(0,Y.jsx)("tr",{children:p.map((y,C)=>(0,Y.jsx)("td",{children:c(y)},C))},b))})]})},f);case"hr":return(0,Y.jsx)("hr",{className:"dui-md-hr"},f)}})})}var kS=["pinned","today","yesterday","last7days","older"];function kb(e){if(e==null||e==="")return null;let a=typeof e=="number"?e:Date.parse(e);return Number.isFinite(a)?a:null}function IS(e,a){let t=a==="en";switch(e){case"pinned":return t?"Pinned":"\u7F6E\u9876";case"today":return t?"Today":"\u4ECA\u5929";case"yesterday":return t?"Yesterday":"\u6628\u5929";case"last7days":return t?"Last 7 days":"\u8FD1 7 \u5929";case"older":return t?"Older":"\u66F4\u65E9"}}function du(e,a="\u65B0\u5BF9\u8BDD"){let t=String(e??"");if(!t.trim())return a;t=t.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi," ").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi," ").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi," ").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi," ").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi," ");let i=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*([\s\S]+)$/.exec(t);return i&&i[1].trim()&&(t=i[1]),t=t.replace(/(?:`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:`{3,}|~{3,})/g," ").replace(/(?:`{3,}|~{3,})[^\n]*[\s\S]*$/g," "),t=t.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]]+)\]\]/g,"$1").replace(/!\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/`([^`]+)`/g,"$1").replace(/^[#>\s\-*•]+/gm,"").replace(/^\s*\d+[.)]\s+/gm,"").replace(/(\*\*|__|~~|\*|_)/g,"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(),t?t.length<=48?t:`${t.slice(0,47).trimEnd()}\u2026`:a}function AS(e,a){let t=kb(e);if(t===null)return e?String(e):"";let i=Math.max(0,Math.floor((Date.now()-t)/1e3));if(i<45)return a==="en"?"Just now":"\u521A\u521A";let r=Math.floor(i/60);if(r<60)return a==="en"?`${r}m ago`:`${r} \u5206\u949F\u524D`;let o=Math.floor(r/60);if(o<24)return a==="en"?`${o}h ago`:`${o} \u5C0F\u65F6\u524D`;let n=Math.floor(o/24);if(n===1)return a==="en"?"Yesterday":"\u6628\u5929";if(n<7)return a==="en"?`${n}d ago`:`${n} \u5929\u524D`;let l=new Date(t);return`${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")}`}function DS(e,a){let t=a?.locale??"zh",i=a?.nowMs??Date.now(),r=new Date(i),o=new Date(r.getFullYear(),r.getMonth(),r.getDate()).getTime(),n=o-864e5,l=o-7*864e5,s={pinned:[],today:[],yesterday:[],last7days:[],older:[]};e.forEach((u,d)=>{let f=kb(u.updatedAt),p={item:u,ts:f??-1/0,idx:d};u.pinned?s.pinned.push(p):f!==null&&f>=o?s.today.push(p):f!==null&&f>=n?s.yesterday.push(p):f!==null&&f>=l?s.last7days.push(p):s.older.push(p)});let c=[];for(let u of kS){let d=s[u];d.length!==0&&(d.sort((f,p)=>p.ts!==f.ts?p.ts-f.ts:f.idx-p.idx),c.push({key:u,label:IS(u,t),items:d.map(f=>f.item)}))}return c}function TS({sessions:e,activeSessionId:a,locale:t="zh",scopeFilters:i,activeScopeFilter:r,onScopeFilterChange:o,onSelectSession:n,onNewSession:l,onDeleteSession:s,onRenameSession:c,onTogglePinSession:u,onClose:d,pageSize:f=25,nowMs:p,className:b}){let y=t==="en",C=Math.max(1,Math.floor(f)),[h,g]=(0,sa.useState)(""),[m,x]=(0,sa.useState)(C),[L,I]=(0,sa.useState)(-1),[k,D]=(0,sa.useState)(null),[U,H]=(0,sa.useState)(""),[K,F]=(0,sa.useState)(null),re=(0,sa.useRef)(null),B=(0,sa.useRef)(null),j=(0,sa.useRef)(null);(0,sa.useEffect)(()=>{x(C),I(-1)},[h,r,C]),(0,sa.useEffect)(()=>{k&&B.current&&(B.current.focus(),B.current.select())},[k]),(0,sa.useEffect)(()=>{K&&j.current&&j.current.focus()},[K]);let J=(0,sa.useMemo)(()=>{let O=h.trim().toLowerCase();return O?e.filter(G=>{let ne=du(G.title,"").toLowerCase(),oe=(G.title||"").toLowerCase(),be=(G.preview||"").toLowerCase(),V=(G.scopeLabel||"").toLowerCase();return ne.includes(O)||oe.includes(O)||be.includes(O)||V.includes(O)}):e},[e,h]),X=(0,sa.useMemo)(()=>DS(J,{locale:t,nowMs:p}),[J,t,p]),{visibleGroups:Z,flatVisibleItems:P,totalMatchedCount:M,remainingCount:z}=(0,sa.useMemo)(()=>{let O=[],G=[],ne=m,oe=0;for(let be of X){if(oe+=be.items.length,ne<=0)continue;let V=be.items.slice(0,ne);V.length>0&&(G.push({key:be.key,label:be.label,totalInGroup:be.items.length,items:V}),O.push(...V),ne-=V.length)}return{visibleGroups:G,flatVisibleItems:O,totalMatchedCount:oe,remainingCount:Math.max(0,oe-O.length)}},[X,m]),w=(0,sa.useCallback)(O=>{let G=U.trim();D(null),G&&c&&c(O,G)},[U,c]),R=(0,sa.useCallback)(O=>{F(null),D(O.id),H(du(O.title,y?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"))},[y]),Q=O=>{if(k){O.key==="Escape"&&(O.preventDefault(),O.stopPropagation(),D(null));return}if(K){O.key==="Escape"&&(O.preventDefault(),O.stopPropagation(),F(null));return}if(O.key==="ArrowDown"){if(P.length===0)return;O.preventDefault(),I(G=>(G+1)%P.length)}else if(O.key==="ArrowUp"){if(P.length===0)return;O.preventDefault(),I(G=>G<=0?P.length-1:G-1)}else if(O.key==="Enter"&&L>=0&&L<P.length){let G=P[L];G&&(O.preventDefault(),n?.(G.id),d?.())}else O.key==="Escape"&&(O.preventDefault(),O.stopPropagation(),h?g(""):d?.())},ue=0;return(0,ae.jsxs)("div",{className:b?`dui-history-panel ${b}`:"dui-history-panel",role:"dialog","aria-label":y?"Conversation history":"\u5386\u53F2\u5BF9\u8BDD\u5217\u8868",onKeyDown:Q,children:[(0,ae.jsxs)("div",{className:"dui-history-drawer-head",children:[(0,ae.jsxs)("div",{className:"dui-history-drawer-head-left",children:[(0,ae.jsx)("span",{className:"dui-history-drawer-title",children:y?"History":"\u5386\u53F2\u5BF9\u8BDD"}),e.length>0&&(0,ae.jsx)("span",{className:"dui-history-count dui-num",children:e.length})]}),l&&(0,ae.jsxs)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{d?.(),l()},children:[(0,ae.jsx)(fu,{size:12}),(0,ae.jsx)("span",{children:y?"New chat":"\u65B0\u5EFA\u5BF9\u8BDD"})]})]}),(0,ae.jsxs)("div",{className:"dui-history-controls",children:[(0,ae.jsxs)("div",{className:"dui-history-search-box",children:[(0,ae.jsx)(xu,{size:13,className:"dui-history-search-icon"}),(0,ae.jsx)("input",{ref:re,type:"text",className:"dui-history-search-input",value:h,placeholder:y?"Search conversations\u2026":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD\u2026","aria-label":y?"Search conversations":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD",onChange:O=>g(O.target.value)}),h&&(0,ae.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":y?"Clear search":"\u6E05\u9664\u641C\u7D22",onClick:()=>{g(""),re.current?.focus()},children:(0,ae.jsx)(rp,{size:11})})]}),i&&i.length>0&&(0,ae.jsx)("div",{className:"dui-history-scopes",role:"tablist","aria-label":y?"Filter by scope":"\u6309\u8303\u56F4\u7B5B\u9009",children:i.map(O=>{let G=O.id===r;return(0,ae.jsx)("button",{type:"button",role:"tab","aria-selected":G,className:"dui-history-scope-pill","data-active":G?"true":void 0,onClick:()=>o?.(O.id),children:O.label},O.id)})})]}),(0,ae.jsx)("div",{className:"dui-history-list",role:"listbox","aria-label":y?"Conversations":"\u5BF9\u8BDD\u5217\u8868",children:e.length===0?(0,ae.jsx)("div",{className:"dui-history-empty",children:y?"No past conversations yet.":"\u6682\u65E0\u5386\u53F2\u5BF9\u8BDD"}):M===0?(0,ae.jsxs)("div",{className:"dui-history-empty",children:[(0,ae.jsx)("p",{className:"dui-history-empty-text",children:y?"No matching conversations.":"\u672A\u627E\u5230\u5339\u914D\u7684\u5BF9\u8BDD"}),h&&(0,ae.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{g(""),re.current?.focus()},children:y?"Clear search":"\u6E05\u9664\u641C\u7D22"})]}):(0,ae.jsxs)(ae.Fragment,{children:[Z.map(O=>(0,ae.jsxs)("div",{className:"dui-history-group","data-group":O.key,children:[(0,ae.jsxs)("div",{className:"dui-history-group-head",children:[(0,ae.jsx)("span",{className:"dui-history-group-label",children:O.label}),(0,ae.jsx)("span",{className:"dui-history-group-count dui-num",children:O.totalInGroup})]}),O.items.map(G=>{let ne=ue++,oe=G.id===a||!!G.active,be=ne===L,V=k===G.id,ie=K===G.id,te=du(G.title,y?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"),Xe=AS(G.updatedAt,t),q=typeof G.messageCount=="number"&&G.messageCount>0?y?`${G.messageCount}`:`${G.messageCount} \u6761`:null;return(0,ae.jsx)("div",{className:"dui-history-item","data-active":oe?"true":void 0,"data-highlighted":be?"true":void 0,"data-confirming":ie?"true":void 0,"data-running":G.running?"true":void 0,"data-unread":G.unread?"true":void 0,role:"option","aria-selected":oe,onMouseEnter:()=>I(ne),children:V?(0,ae.jsxs)("div",{className:"dui-history-rename-row",children:[(0,ae.jsx)("input",{ref:B,type:"text",className:"dui-history-rename-input",value:U,"aria-label":y?"Rename conversation":"\u91CD\u547D\u540D\u5BF9\u8BDD",onChange:S=>H(S.target.value),onBlur:()=>w(G.id),onKeyDown:S=>{S.nativeEvent.isComposing||(S.key==="Enter"?(S.preventDefault(),w(G.id)):S.key==="Escape"&&(S.preventDefault(),S.stopPropagation(),D(null)))}}),(0,ae.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":y?"Save title":"\u4FDD\u5B58\u6807\u9898",onMouseDown:S=>S.preventDefault(),onClick:()=>w(G.id),children:(0,ae.jsx)(Nr,{size:12})})]}):(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsxs)("button",{type:"button",className:"dui-history-item-main",onClick:()=>{F(null),n?.(G.id),d?.()},children:[(0,ae.jsxs)("div",{className:"dui-history-item-top",children:[(0,ae.jsxs)("span",{className:"dui-history-item-title-wrap",children:[G.unread&&(0,ae.jsx)("span",{className:"dui-history-unread-dot","aria-label":y?"Unread":"\u672A\u8BFB",title:y?"Unread reply":"\u6709\u672A\u8BFB\u56DE\u590D"}),G.pinned&&(0,ae.jsx)(eb,{size:11,filled:!0,className:"dui-history-pin-badge"}),(0,ae.jsx)("span",{className:"dui-history-item-title",title:te,children:te})]}),(0,ae.jsxs)("span",{className:"dui-history-item-meta dui-num",children:[G.running&&(0,ae.jsxs)("span",{className:"dui-history-running-pill",children:[(0,ae.jsx)(Bt,{size:10}),(0,ae.jsx)("span",{children:y?"Running":"\u8FD0\u884C\u4E2D"})]}),q&&(0,ae.jsx)("span",{className:"dui-history-item-count",children:q}),Xe&&(0,ae.jsx)("span",{className:"dui-history-item-time",children:Xe})]})]}),(G.preview||G.scopeLabel)&&(0,ae.jsxs)("div",{className:"dui-history-item-sub",children:[G.scopeLabel&&(0,ae.jsx)("span",{className:"dui-history-item-scope",children:G.scopeLabel}),G.preview&&(0,ae.jsx)("span",{className:"dui-history-item-preview",children:G.preview})]})]}),ie?(0,ae.jsxs)("div",{className:"dui-history-delete-confirm",children:[(0,ae.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-danger",onClick:S=>{S.stopPropagation(),F(null),s?.(G.id)},children:y?"Confirm":"\u786E\u8BA4"}),(0,ae.jsx)("button",{ref:j,type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:S=>{S.stopPropagation(),F(null)},children:y?"Cancel":"\u53D6\u6D88"})]}):(u||c||s)&&(0,ae.jsxs)("div",{className:"dui-history-item-actions",children:[u&&(0,ae.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":G.pinned?y?`Unpin ${te}`:`\u53D6\u6D88\u7F6E\u9876 ${te}`:y?`Pin ${te}`:`\u7F6E\u9876 ${te}`,title:G.pinned?y?"Unpin":"\u53D6\u6D88\u7F6E\u9876":y?"Pin":"\u7F6E\u9876",onClick:S=>{S.stopPropagation(),u(G.id,!G.pinned)},children:(0,ae.jsx)(eb,{size:11,filled:!!G.pinned})}),c&&(0,ae.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${y?"Rename":"\u91CD\u547D\u540D"} ${te}`,title:y?"Rename":"\u91CD\u547D\u540D",onClick:S=>{S.stopPropagation(),R(G)},children:(0,ae.jsx)(yL,{size:11})}),s&&(0,ae.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${y?"Delete":"\u5220\u9664"} ${te}`,title:y?"Delete conversation":"\u5220\u9664\u6B64\u5BF9\u8BDD",onClick:S=>{S.stopPropagation(),D(null),F(G.id)},children:(0,ae.jsx)(xL,{size:11})})]})]})},G.id)})]},O.key)),z>0&&(0,ae.jsx)("div",{className:"dui-history-more-wrap",children:(0,ae.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle dui-history-more-btn dui-num",onClick:()=>x(O=>O+C),children:y?`Load more (${z} remaining)`:`\u52A0\u8F7D\u66F4\u591A\uFF08\u5269\u4F59 ${z} \u6761\uFF09`})})]})})]})}var MS=new Set(["pending","active","paused","blocked","done","retired"]),Jf=["done","active","pending","blocked"];function jf(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function ES(e){return typeof e=="string"&&MS.has(e)?e:"pending"}function BS(e){return Array.isArray(e)&&e.length===2&&typeof e[0]=="number"&&Number.isFinite(e[0])&&e[0]>=0&&typeof e[1]=="number"&&Number.isFinite(e[1])&&e[1]>0?[e[0],e[1]]:[0,1]}function np(e){if(!jf(e)||!Array.isArray(e.trees))return null;let a=[];for(let t of e.trees){if(!jf(t)||typeof t.id!="string")continue;let i=[];if(Array.isArray(t.tasks))for(let r of t.tasks)!jf(r)||typeof r.id!="string"||typeof r.title!="string"||i.push({id:r.id,parent:typeof r.parent=="string"?r.parent:null,title:r.title,description:typeof r.description=="string"?r.description:"",status:ES(r.status),done:BS(r.done),timeShare:typeof r.timeShare=="number"&&r.timeShare>0?r.timeShare:1,remaining:typeof r.remaining=="number"&&r.remaining>=0?r.remaining:void 0,mode:r.mode==="parallel"?"parallel":"serial",note:typeof r.note=="string"?r.note:"",details:typeof r.details=="string"?r.details:""});a.push({id:t.id,title:typeof t.title=="string"?t.title:void 0,tasks:i,createdAt:typeof t.createdAt=="number"?t.createdAt:void 0})}return{trees:a,activeTreeId:typeof e.activeTreeId=="string"?e.activeTreeId:null,error:typeof e.error=="string"?e.error:null}}function cb(e){return e==="active"||e==="blocked"?e:"pending"}function RS(e){let a=new Map;for(let o of e){if(o.status==="retired")continue;let n=a.get(o.parent);n?n.push(o):a.set(o.parent,[o])}let t=new Map,i=new Set,r=(o,n)=>{if(i.has(o))return;i.add(o);let l=a.get(o);if(!l||l.length===0)return;let s=l.map(m=>{let x=m.done??[0,1],L=r(m.id,m.mode??"serial");if(L)return t.set(m.id,L),{task:m,measure:L};let I=m.status==="done"?1:Math.min(1,x[0]/x[1]),k={done:I,active:0,pending:0,blocked:0};k[cb(m.status)]=1-I;let D={progress:I,status:m.status,remaining:m.status==="done"?0:m.remaining??null,parts:k};return t.set(m.id,D),{task:m,measure:D}}),c=Math.max(...l.map(m=>m.timeShare??1)),u=s.reduce((m,{task:x})=>m+(x.timeShare??1)/c,0),d=s.map(({measure:m})=>m.status),f=d.every(m=>m==="done")?"done":d.includes("active")?"active":d.includes("blocked")?"blocked":d.includes("paused")?"paused":"pending",p=f==="done"?1:Math.min(.9999,s.reduce((m,{task:x,measure:L})=>m+(x.timeShare??1)/c*L.progress,0)/Math.max(1e-4,u)),b=s.map(({measure:m})=>m.remaining??0),y=s.some(({measure:m})=>m.remaining===null)?null:n==="parallel"?Math.max(...b):b.reduce((m,x)=>m+x,0),C={done:p,active:0,pending:0,blocked:0};for(let{task:m,measure:x}of s){let L=(m.timeShare??1)/c/Math.max(1e-4,u);for(let I of Jf)C[I]+=L*x.parts[I]}C.done=p;let h=C.active+C.pending+C.blocked;if(h>0)for(let m of["active","pending","blocked"])C[m]=C[m]/h*(1-p);else C[cb(f)]=1-p;let g={progress:p,status:f,remaining:y,parts:C};return t.set(o,g),g};return r(null,"serial"),t}function vu({timeline:e,running:a=!1,title:t,locale:i="zh",collapsible:r=!1,defaultCollapsed:o=!1,autoCollapseOnComplete:n=!1,suppressEmptyWorkingPill:l=!1,className:s}){let c=(0,ya.useMemo)(()=>np(e),[e]),[u,d]=(0,ya.useState)(()=>new Set),f=(0,ya.useMemo)(()=>{if(!c||c.trees.length===0)return null;if(c.activeTreeId){let w=c.trees.find(R=>R.id===c.activeTreeId);if(w)return w}return c.trees[c.trees.length-1]??null},[c]),p=(0,ya.useMemo)(()=>f?f.tasks.filter(w=>w.status!=="retired"):[],[f]),b=(0,ya.useMemo)(()=>RS(p),[p]),y=(0,ya.useMemo)(()=>{let w=new Map;for(let R of p){let Q=w.get(R.parent);Q?Q.push(R):w.set(R.parent,[R])}return w},[p]),C=(0,ya.useMemo)(()=>{let w=new Map,R=O=>{let G=w.get(O);if(G)return G;let ne=y.get(O)??[];if(ne.length===0){let te={done:p.find(Xe=>Xe.id===O)?.status==="done"?1:0,total:1};return w.set(O,te),te}let oe=0,be=0;for(let ie of ne){let te=R(ie.id);oe+=te.done,be+=te.total}let V={done:oe,total:be};return w.set(O,V),V},Q=0,ue=0;for(let O of p)(y.get(O.id)??[]).length===0&&(ue+=1,O.status==="done"&&(Q+=1)),R(O.id);return{cache:w,allDone:Q,allTotal:ue}},[p,y]),h=p.length>0&&(b.get(null)?.status==="done"||C.allTotal>0&&C.allDone>=C.allTotal),[g,m]=(0,ya.useState)(()=>r&&(o||n&&!a&&h)),x=(0,ya.useRef)(a),L=(0,ya.useRef)(h),I=(0,ya.useRef)(!1);(0,ya.useEffect)(()=>{let w=x.current,R=L.current;if(x.current=a,L.current=h,!(!r||!n)){if(w&&!a){m(!0);return}if(!w&&a&&!I.current){m(!1);return}!a&&!R&&h&&m(!0)}},[a,h,r,n]);let k=(0,ya.useCallback)(()=>{I.current=!0,m(w=>!w)},[]),D=(0,ya.useCallback)(w=>{d(R=>{let Q=new Set(R);return Q.has(w)?Q.delete(w):Q.add(w),Q})},[]);if(!f||p.length===0)return a?l?null:(0,$.jsx)("div",{className:"dui-inline-working",role:"status","aria-live":"polite",children:(0,$.jsx)(el,{active:!0,children:i==="en"?"Thinking":"\u601D\u8003\u4E2D"})}):null;let U=b.get(null)??{progress:0,status:a?"active":"pending",remaining:null,parts:{done:0,active:0,pending:1,blocked:0}},H=Math.round(U.progress*100),K=Math.min(1,U.parts.done+U.parts.active),F=y.get(null)??[],re=F.length===1?F[0]:void 0,j=re!==void 0&&(y.get(re.id)?.length??0)>0&&f.title!==void 0&&re.title.trim()===f.title.trim()?y.get(re.id)??[]:F,J=t||f.title||(i==="en"?"Execution steps":"\u6267\u884C\u6B65\u9AA4"),X=w=>i==="en"?w==="blocked"?"Blocked":w==="paused"?"Paused":w:w==="blocked"?"\u5DF2\u963B\u585E":w==="paused"?"\u5DF2\u6682\u505C":w,Z=w=>w==="done"?(0,$.jsx)("span",{className:"dui-step-icon","data-status":"done","aria-hidden":"true",children:(0,$.jsx)(Nr,{size:10})}):w==="active"?(0,$.jsx)("span",{className:"dui-step-icon","data-status":"active","aria-hidden":"true",children:(0,$.jsx)(Bt,{size:13})}):w==="blocked"||w==="paused"?(0,$.jsx)("span",{className:"dui-step-icon","data-status":w,"aria-hidden":"true",children:(0,$.jsx)("span",{className:"dui-dot","data-state":w==="blocked"?"error":"warn"})}):(0,$.jsx)("span",{className:"dui-step-icon","data-status":"pending","aria-hidden":"true"}),P=(w,R,Q=!1)=>{let ue=y.get(w.id)??[],O=ue.length>0,ne=(b.get(w.id)??{progress:w.status==="done"?1:0,status:w.status,remaining:w.remaining??null,parts:{done:0,active:0,pending:1,blocked:0}}).status,oe=O&&u.has(w.id),be=C.cache.get(w.id),V=O&&w.mode==="parallel"&&ue.length>1,ie=!O&&!!w.note&&(ne==="active"||ne==="blocked"||ne==="paused"),te=(0,$.jsxs)($.Fragment,{children:[Z(ne),(0,$.jsxs)("div",{className:"dui-step-content",children:[(0,$.jsxs)("div",{className:"dui-step-primary",children:[(0,$.jsx)("span",{className:O||ne==="active"?"dui-step-title dui-step-title-strong":"dui-step-title",title:w.title,children:w.title}),O&&w.mode==="parallel"&&(0,$.jsxs)("span",{className:"dui-pill","data-tone":"accent",children:[(0,$.jsx)($v,{size:10}),(0,$.jsx)("span",{children:i==="en"?"Parallel":"\u5E76\u884C"})]}),(0,$.jsxs)("span",{className:"dui-step-meta dui-num",children:[!O&&(ne==="blocked"||ne==="paused")&&(0,$.jsx)("span",{className:"dui-pill","data-tone":ne==="blocked"?"danger":"warn",children:X(ne)}),O&&be&&(0,$.jsxs)("span",{children:[be.done,"/",be.total]}),O&&(0,$.jsx)("span",{className:"dui-step-caret","data-open":oe?void 0:"true","aria-hidden":"true",children:(0,$.jsx)(Uf,{size:12})})]})]}),ie&&(0,$.jsx)("span",{className:"dui-step-note",title:w.note,children:w.note})]})]}),Xe=O?(0,$.jsx)("button",{type:"button",className:"dui-step-row dui-step-row-btn","data-status":ne==="active"&&R>0?"active":ne==="blocked"?"blocked":void 0,"aria-expanded":!oe,onClick:()=>D(w.id),children:te}):(0,$.jsx)("div",{className:"dui-step-row","data-status":ne,children:te}),q=ue.length>0?(0,$.jsx)("div",{className:"dui-collapse","data-open":oe?void 0:"true",children:(0,$.jsx)("div",{className:"dui-collapse-body",children:V?(0,$.jsx)("div",{className:"dui-step-parallel-grid",children:ue.map((S,N)=>(0,$.jsxs)("div",{className:"dui-step-lane",children:[(0,$.jsxs)("div",{className:"dui-step-lane-caption",children:[(0,$.jsx)($v,{size:10}),(0,$.jsx)("span",{children:i==="en"?`Branch ${N+1}`:`\u5206\u652F ${N+1}`})]}),P(S,R+1,!0)]},S.id))}):(0,$.jsx)("div",{className:"dui-step-children",children:ue.map(S=>P(S,R+1,!1))})})}):null;return Q?(0,$.jsxs)("div",{children:[Xe,q]},w.id):(0,$.jsxs)("div",{className:"dui-step-group",children:[Xe,q]},w.id)},M=i==="en"?`${C.allDone}/${C.allTotal} steps`:`${C.allDone}/${C.allTotal} \u6B65`,z=r&&g;return(0,$.jsx)("div",{className:s?`dui-step-wrap ${s}`:"dui-step-wrap","data-collapsed":z?"true":void 0,role:"region","aria-label":J,children:z?(0,$.jsxs)("button",{type:"button",className:"dui-step-compact-strip","aria-expanded":!1,onClick:k,children:[(0,$.jsxs)("span",{className:"dui-step-overview-left",children:[(0,$.jsx)("span",{className:"dui-step-caret","aria-hidden":"true",children:(0,$.jsx)(Uf,{size:12})}),(0,$.jsx)("span",{className:"dui-step-compact-title",title:J,children:J}),(0,$.jsx)("span",{className:"dui-step-compact-sep","aria-hidden":"true",children:"\xB7"}),(0,$.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[M," \xB7 ",H,"%"]})]}),(0,$.jsx)("span",{className:"dui-progress-track dui-progress-track-inline",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":H,"aria-label":J,children:Jf.map(w=>(0,$.jsx)("span",{className:"dui-progress-seg","data-part":w,style:{width:`${Math.max(0,Math.min(1,U.parts[w]))*100}%`}},w))})]}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)("div",{className:"dui-step-overview",children:[r?(0,$.jsxs)("button",{type:"button",className:"dui-step-overview-toggle","aria-expanded":!0,onClick:k,children:[(0,$.jsxs)("span",{className:"dui-step-overview-left",children:[(0,$.jsx)("span",{className:"dui-step-caret","data-open":"true","aria-hidden":"true",children:(0,$.jsx)(Uf,{size:12})}),(0,$.jsx)("span",{className:"dui-step-plan-title",title:J,children:J})]}),(0,$.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[M," \xB7 ",H,"%"]})]}):(0,$.jsxs)("div",{className:"dui-step-overview-top",children:[(0,$.jsx)("span",{className:"dui-step-plan-title",title:J,children:J}),(0,$.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[M," \xB7 ",H,"%"]})]}),(0,$.jsxs)("div",{className:"dui-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":H,"aria-label":J,children:[Jf.map(w=>(0,$.jsx)("span",{className:"dui-progress-seg","data-part":w,style:{width:`${Math.max(0,Math.min(1,U.parts[w]))*100}%`}},w)),(U.status==="active"||a)&&K>0&&(0,$.jsx)("span",{className:"dui-progress-shimmer",style:{width:`${K*100}%`}})]})]}),(0,$.jsx)("div",{className:"dui-collapse","data-open":"true",children:(0,$.jsx)("div",{className:"dui-collapse-body",children:(0,$.jsx)("div",{className:"dui-step-list",role:"tree","aria-label":J,children:j.map(w=>P(w,0,!1))})})})]})})}var PS=2400,pu=2,nu=8,$f=".dui-turn-final, .dui-latest-text, .dui-step-thought-inline, .dui-l4-well",ep=".dui-user-bubble-text",fb=`${$f}, ${ep}`,pb='input, textarea, select, button, [contenteditable="true"], .dui-selection-popover, .dui-user-attachments';function NS(e,a){let t=String(e??"").replace(/\r\n/g,`
`).trim();if(t.length<pu)return null;let i=a?.locale==="en"?"en":"zh",r=a?.source==="user"?"user":"assistant",o=typeof a?.maxPreviewChars=="number"&&Number.isFinite(a.maxPreviewChars)&&a.maxPreviewChars>=pu?Math.floor(a.maxPreviewChars):PS,n=t.length>o?`${t.slice(0,o-1).trimEnd()}\u2026`:t,l=t.replace(/\s+/g," ").trim(),s=i==="en"?22:18,c=l.length>s?`${l.slice(0,s).trimEnd()}\u2026`:l,u=i==="en"?`Quote: "${c}"`:`\u5F15\u7528\uFF1A\u300C${c}\u300D`,d=r==="user"?i==="en"?"Snippet":"\u5BF9\u8BDD\u7247\u6BB5":i==="en"?"AI reply":"AI \u56DE\u590D",f=typeof a?.now=="number"&&Number.isFinite(a.now)?Math.floor(a.now):Date.now();return{id:a?.id&&a.id.trim().length>0?a.id.trim():`quote-${f}`,kind:"text",label:u,preview:n,meta:d}}function zS(e,a,t="zh"){if(!a||a.length===0)return e;let i=[];for(let l of a){if(!l)continue;let s=String(l.preview??l.label??"").replace(/\r\n/g,`
`).trim();if(!s)continue;let c=s.split(`
`).map(u=>u.length>0?`> ${u}`:">").join(`
`);i.push(c)}if(i.length===0)return e;let o=`${t==="en"?"[Quoted excerpt]":"\u3010\u5F15\u7528\u5BF9\u8BDD\u7247\u6BB5\u3011"}
${i.join(`

`)}`;return e.trim()?`${o}

${e}`:o}function hb(e){let{selectionRect:a,containerRect:t,viewportWidth:i,viewportHeight:r,popoverWidth:o=176,popoverHeight:n=34,gap:l=8,margin:s=8}=e,c=Math.max(t.left+s,s),u=Math.min(t.right-s,i-s),d=Math.max(t.top+s,s),f=Math.min(t.bottom-s,r-s),b=a.left+a.width/2-o/2,y=Math.min(Math.max(b,c),Math.max(c,u-o)),C=a.top-n-l,h=a.bottom+l,g="above",m=C;C<d&&h+n<=f?(g="below",m=h):C<d&&h+n>f&&(g="below",m=d);let x=Math.min(Math.max(m,d),Math.max(d,f-n));return{left:Math.round(y-t.left),top:Math.round(x-t.top),placement:g}}function mb(e){return e?e.nodeType===1?e:e.parentElement:null}function FS(e){if(!e||typeof window>"u"||typeof window.getSelection!="function")return null;let a=typeof document<"u"?document.activeElement:null;if(a&&e.contains(a)&&a.matches('input, textarea, select, [contenteditable="true"]'))return null;let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return null;let i=t.toString().replace(/\r\n/g,`
`).trim();if(i.length<pu)return null;let r=t.getRangeAt(0);if(!e.contains(r.startContainer)||!e.contains(r.endContainer))return null;let o=mb(r.startContainer),n=mb(r.endContainer);if(!o||!n||o.closest(pb)||n.closest(pb)&&(r.endOffset>0||o===n))return null;let l=o.closest(fb),s=n.closest(fb);if(!l&&!s)return null;let c=!!o.closest(ep),u=!!n.closest(ep),d=!!o.closest($f),f=!!n.closest($f),p=c&&!f||u&&!d?"user":"assistant",b=r.getBoundingClientRect();if(b.width===0&&b.height===0){let y=r.getClientRects();y.length>0&&(b=y[0])}return b.width===0&&b.height===0?null:{text:i,source:p,rect:{left:b.left,top:b.top,right:b.right,bottom:b.bottom,width:b.width,height:b.height}}}async function OS(e){let a=!1,t=globalThis.DSHApp?.system?.copyText;if(typeof t=="function")try{await t(e),a=!0}catch{}let i=typeof navigator<"u"?navigator.clipboard:void 0;if(i&&typeof i.writeText=="function")try{await i.writeText(e),a=!0}catch{}if(!a&&typeof document<"u"&&typeof document.execCommand=="function")try{document.execCommand("copy")}catch{}}function Er(e,a){let t=String(e??"");if(!t)return"";if(t=t.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi,"").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi,"").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*$/gi,"").replace(/<command-message\b[^>]*>[\s\S]*$/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*$/gi,""),a?.unwrapUserWrapper!==!1){let i=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*\n?([\s\S]+)$/.exec(t);i&&i[1].trim().length>0&&(t=i[1])}return t.replace(/\n{3,}/g,`

`).trim()}function Uo(e){if(!(e==null||e==="")){if(typeof e=="string")return e;try{return JSON.stringify(e,null,2)}catch{return String(e)}}}function Ib(e,a){if(a)return"error";let t=typeof e=="string"?e.toLowerCase().trim():"";return t==="running"||t==="pending"||t==="in_progress"||t==="executing"?"running":t==="error"||t==="failed"||t==="rejected"?"error":"done"}function Ab(e,a){return ar(e,a)}function cu(e){if(!e)return!1;let a=e.trim();return a.startsWith("{")&&(a.endsWith("}")||/"(?:code|description|script|source)"\s*:/.test(a))}function HS(e,a){if(!e||typeof e!="object"||Array.isArray(e))return null;let t=e,i=typeof t.name=="string"&&t.name.trim()||typeof t.toolName=="string"&&t.toolName.trim()||typeof t.tool=="string"&&t.tool.trim()||"tool",r=typeof t.id=="string"&&t.id||typeof t.callId=="string"&&t.callId||typeof t.toolCallId=="string"&&t.toolCallId||a,o=t.input??t.args??t.arguments,n=t.output??t.result??t.content??t.error,l=t.durationMs??t.duration_ms??t.elapsedMs,s=typeof l=="number"&&Number.isFinite(l)&&l>=0?l:void 0,c=o!==void 0?Uo(o):void 0,u=n!==void 0?Uo(n):void 0,d=typeof t.summary=="string"&&t.summary.trim()||Ab(i,o);return{id:r,name:i,...d?{summary:d}:{},...c!==void 0?{input:c}:{},...u!==void 0?{output:u}:{},status:Ib(t.status,!!(t.isError??t.is_error??t.error)),...s!==void 0?{durationMs:s}:{}}}function ap(e,a){if(!Array.isArray(e)||e.length===0)return;let t=[];return e.forEach((i,r)=>{let o=HS(i,`${a}-sub-${r}`);o&&t.push(o)}),t.length>0?t:void 0}function tp(e,a){if(!e||e.length===0)return a;if(!a||a.length===0)return e;let t=new Map,i=[];for(let r of e){let o={...r};t.set(o.id,o),i.push(o)}for(let r of a){let o=t.get(r.id);if(o)o.name==="tool"&&r.name&&r.name!=="tool"&&(o.name=r.name),!o.summary&&r.summary&&(o.summary=r.summary),!o.input&&r.input&&(o.input=r.input),r.output&&!o.output&&(o.output=r.output),o.durationMs===void 0&&r.durationMs!==void 0&&(o.durationMs=r.durationMs),r.status==="error"?o.status="error":o.status!=="error"&&r.status==="done"&&(o.status="done");else{let n={...r};t.set(n.id,n),i.push(n)}}return i}function gb(e,a){if(!e||typeof e!="object"||Array.isArray(e))return null;let t=e,i=t.function&&typeof t.function=="object"&&!Array.isArray(t.function)?t.function:null,r=typeof t.name=="string"&&t.name.trim()||typeof t.toolName=="string"&&t.toolName.trim()||typeof i?.name=="string"&&i.name.trim()||"tool",o=typeof t.id=="string"&&t.id||typeof t.callId=="string"&&t.callId||typeof t.toolCallId=="string"&&t.toolCallId||typeof t.tool_call_id=="string"&&t.tool_call_id||a,n=t.input??t.args??t.arguments??i?.arguments,l=t.output??t.result??t.content??t.error,s=t.durationMs??t.duration_ms??t.elapsedMs,c=typeof s=="number"&&Number.isFinite(s)&&s>=0?s:void 0,u=n!==void 0?Uo(n):void 0,d=l!==void 0?Uo(l):void 0,f=typeof t.code=="string"&&t.code.trim().length>0?t.code.replace(/\r\n/g,`
`):void 0,p=typeof t.summary=="string"&&t.summary.trim()?t.summary.trim():void 0,b=ap(t.subCalls??t.sub_calls??t.ptcSubCalls??t.children,o),y=f,C=p&&!cu(p)?p:void 0;if(Rt(r)==="code"){let h=al({name:r,summary:p,input:u,code:f});!y&&h.code&&(y=h.code),!C&&h.description&&(C=h.description)}return C||(C=Ab(r,n)),{id:o,name:r,...C?{summary:C}:{},status:Ib(t.status,!!(t.isError??t.is_error??t.error)),...c!==void 0?{durationMs:c}:{},...u!==void 0?{input:u}:{},...d!==void 0?{output:d}:{},...y!==void 0?{code:y}:{},...b?{subCalls:b}:{}}}function US(e,a){(e.name==="tool"||!e.name)&&a.name&&a.name!=="tool"&&(e.name=a.name),(!e.summary||cu(e.summary))&&a.summary&&!cu(a.summary)&&(e.summary=a.summary),!e.input&&a.input&&(e.input=a.input),!e.output&&a.output&&(e.output=a.output),!e.code&&a.code&&(e.code=a.code),e.durationMs===void 0&&a.durationMs!==void 0&&(e.durationMs=a.durationMs),a.status==="error"?e.status="error":e.status!=="error"&&a.status==="done"&&(e.status="done");let t=tp(e.subCalls,a.subCalls);if(t&&t.length>0&&(e.subCalls=t),Rt(e.name)==="code"){let i=al(e);!e.code&&i.code&&(e.code=i.code),(!e.summary||cu(e.summary))&&i.description&&(e.summary=i.description)}}function qS(e){if(!Array.isArray(e)||e.length===0)return[];let a=[];return e.forEach((t,i)=>{if(!t||typeof t!="object"||Array.isArray(t))return;let r=t,o=typeof r.content=="string"?r.content.trim():"",n=typeof r.label=="string"&&r.label.trim()?r.label.trim():"";if(!o&&!n)return;let l=Array.isArray(r.tags)?r.tags.filter(s=>typeof s=="string"&&s.trim().length>0):void 0;a.push({id:typeof r.id=="string"&&r.id||`ctx-rec-${i}`,label:n||(l?.[0]??"context"),...l&&l.length>0?{tags:l}:{},content:o})}),a}function Br(e,a){if(a.length===0)return e;let t=new Set(e.map(r=>`${r.label}::${r.content}`)),i=[...e];for(let r of a){let o=`${r.label}::${r.content}`;t.has(o)||(t.add(o),i.push(r))}return i}function _S(e){if(!Array.isArray(e)||e.length===0)return;let a=[];for(let t of e){if(!t||typeof t!="object"||Array.isArray(t))continue;let i=t,r=i.kind;(r==="svg"||r==="html"||r==="diagram"||r==="chart"||r==="dsh-ui")&&typeof i.content=="string"&&a.push({kind:r,content:i.content,...typeof i.title=="string"?{title:i.title}:{},...typeof i.caption=="string"?{caption:i.caption}:{},...typeof i.aspectRatio=="string"?{aspectRatio:i.aspectRatio}:{},...typeof i.height=="number"?{height:i.height}:{},...typeof i.rawLanguage=="string"?{rawLanguage:i.rawLanguage}:{},...typeof i.closed=="boolean"?{closed:i.closed}:{}})}return a.length>0?a:void 0}function Db(e){let a=[],t=new Map,i=[];return e.forEach((r,o)=>{if(!r||typeof r!="object")return;let n=typeof r.role=="string"?r.role.toLowerCase().trim():"",l=!!(r.isMeta??r.is_meta??r.meta);if(n==="tool"||n==="tool_result"){let P=typeof r.toolCallId=="string"&&r.toolCallId||typeof r.tool_call_id=="string"&&r.tool_call_id||typeof r.tool_use_id=="string"&&r.tool_use_id||typeof r.callId=="string"&&r.callId||"",M=P?t.get(P):void 0;if(M){let z=Uo(r.output??r.content??r.result??r.text);z&&(M.output=z),r.isError||r.is_error||r.error?M.status="error":M.status==="running"&&(M.status="done");let w=r.durationMs??r.duration_ms;typeof w=="number"&&Number.isFinite(w)&&w>=0&&(M.durationMs=w);let R=ap(r.subCalls??r.sub_calls??r.ptcSubCalls,M.id);R&&(M.subCalls=tp(M.subCalls,R))}return}if(n!=="user"&&n!=="assistant"&&n!=="system")return;let s=[],c=[],u=new Set,d=[],f=new Map,p=P=>{let M=P.trim();!M||u.has(M)||(u.add(M),c.push(M))},b=P=>{let M=f.get(P.id);M?US(M,P):(d.push(P),f.set(P.id,P),t.set(P.id,P))},y=r.reasoningDurationMs??r.reasoning_duration_ms,C=typeof y=="number"&&Number.isFinite(y)&&y>=0?y:void 0,h=typeof r.text=="string"?r.text:"",g=h.trim().length>0;g&&s.push(h),typeof r.content=="string"?!g&&r.content.length>0&&s.push(r.content):Array.isArray(r.content)&&r.content.forEach((P,M)=>{if(typeof P=="string"){!g&&P.length>0&&s.push(P);return}if(!P||typeof P!="object")return;let z=P,w=typeof z.type=="string"?z.type.toLowerCase():"";if(w==="text"||w==="output_text"||w==="input_text")!g&&typeof z.text=="string"&&z.text.length>0&&s.push(z.text);else if(w==="thinking"||w==="reasoning"){let R=typeof z.thinking=="string"&&z.thinking||typeof z.reasoning=="string"&&z.reasoning||typeof z.text=="string"&&z.text||"";R&&p(R);let Q=z.durationMs??z.duration_ms;C===void 0&&typeof Q=="number"&&Number.isFinite(Q)&&Q>=0&&(C=Q)}else if(w==="tool_use"||w==="tool-call"||w==="tool_call"){let R=gb(z,`tool-${o}-${M}`);R&&b(R)}else if(w==="tool_result"||w==="tool-result"){let R=typeof z.tool_use_id=="string"&&z.tool_use_id||typeof z.toolCallId=="string"&&z.toolCallId||typeof z.tool_call_id=="string"&&z.tool_call_id||"",Q=R?t.get(R):void 0;if(Q){let ue=Uo(z.output??z.content??z.result);ue&&(Q.output=ue),z.is_error||z.isError?Q.status="error":Q.status==="running"&&(Q.status="done");let O=z.durationMs??z.duration_ms;typeof O=="number"&&Number.isFinite(O)&&O>=0&&(Q.durationMs=O);let G=ap(z.subCalls??z.sub_calls??z.ptcSubCalls,Q.id);G&&(Q.subCalls=tp(Q.subCalls,G))}}});let m=typeof r.reasoning=="string"&&r.reasoning||typeof r.thinking=="string"&&r.thinking||typeof r.reasoning_content=="string"&&r.reasoning_content||typeof r.reasoningContent=="string"&&r.reasoningContent||"";if(m.trim()){let P=c.join(`

`).trim();m.trim()!==P&&p(m)}let x=r.tools??r.toolCalls??r.tool_calls;Array.isArray(x)&&x.forEach((P,M)=>{let z=gb(P,`tool-${o}-t${M}`);z&&b(z)});let L=s.join(`
`),I=qS(r.contextInjections??r.context_injections),k=uu(L),D=Br(I,k),U=Er(L,{unwrapUserWrapper:n==="user"}),H=c.join(`

`).trim()||void 0,K=r.timeline??r.todoTimeline,F=_S(r.visuals),re=typeof r.error=="string"&&r.error.trim()?r.error.trim():void 0,B=!!r.streaming,j=r.turnDurationMs??r.turn_duration_ms,J=typeof j=="number"&&Number.isFinite(j)&&j>=0?j:void 0,X=r.durationMs??r.duration_ms??r.elapsedMs,Z=typeof X=="number"&&Number.isFinite(X)&&X>=0?X:void 0;if(n==="user"||n==="system"){D.length>0&&(i=Br(i,D));let P=Array.isArray(r.attachments)?r.attachments.filter(R=>!!(R&&typeof R=="object"&&typeof R.label=="string")):void 0;if(l||!U&&(!P||P.length===0))return;let M=r.createdAt??r.created_at??r.timestamp,z=typeof M=="string"||typeof M=="number"?M:void 0,w=typeof r.id=="string"&&r.id||typeof r.messageId=="string"&&r.messageId||`msg-${o}`;a.push({id:w,role:n,text:U,...P&&P.length>0?{attachments:P}:{},...z!==void 0?{createdAt:z}:{},...l?{isMeta:!0}:{}});return}else{let P=Br(i,D);if(i=[],!U&&!H&&d.length===0&&P.length===0&&!K&&(!F||F.length===0)&&!re&&!B)return;let M=r.createdAt??r.created_at??r.timestamp,z=typeof M=="string"||typeof M=="number"?M:void 0,w=typeof r.id=="string"&&r.id||typeof r.messageId=="string"&&r.messageId||`msg-${o}`;a.push({id:w,role:"assistant",text:U,...z!==void 0?{createdAt:z}:{},...B?{streaming:!0}:{},...d.length>0?{tools:d}:{},...P.length>0?{contextInjections:P}:{},...Z!==void 0?{durationMs:Z}:{},...J!==void 0?{turnDurationMs:J}:{},...C!==void 0?{reasoningDurationMs:C}:{},...K!=null?{timeline:K}:{},...F?{visuals:F}:{},...re?{error:re}:{},...H?{reasoning:H}:{},...l?{isMeta:!0}:{}});return}}),a}function GS(e){let a=[],t=[],i=[],r=()=>{if(t.length===0)return;let o=t;t=[];let n=o.map(B=>Er(B.text,{unwrapUserWrapper:!1})),l=o.some(B=>!!B.streaming),s=-1;for(let B=n.length-1;B>=0;B-=1)if(n[B].length>0){s=B;break}let c=s>=0&&o.slice(s+1).some(B=>!!(B.tools&&B.tools.length>0)),u=l&&c?-1:s,d=[],f,p,b,y,C,h,g=0,m=0,x=0,L=!1,I=new Set,k=[],D=new Set,U=(B,j,J)=>{let X=`${B.label}::${B.content}`;D.has(X)||(D.add(X),d.push({id:`${j}:ctx:${B.id||J}`,kind:"context",item:B}))};i.length>0&&(i.forEach((B,j)=>{U(B,o[0].id,j)}),i=[]);let H=B=>{if(B)for(let j of B){let J=`${j.kind}::${j.title??""}::${j.content}`;I.has(J)||(I.add(J),k.push(j))}};o.forEach((B,j)=>{if(B.createdAt!==void 0){b=B.createdAt;let P=typeof B.createdAt=="number"?B.createdAt:Date.parse(B.createdAt);Number.isFinite(P)&&((C===void 0||P<C)&&(C=P),(h===void 0||P>h)&&(h=P))}B.timeline!==void 0&&B.timeline!==null&&(f=B.timeline),B.error&&(p=B.error),typeof B.turnDurationMs=="number"&&Number.isFinite(B.turnDurationMs)&&B.turnDurationMs>=0&&(y=y===void 0?B.turnDurationMs:Math.max(y,B.turnDurationMs)),typeof B.durationMs=="number"&&Number.isFinite(B.durationMs)&&B.durationMs>=0&&(g+=B.durationMs,m+=1),B.contextInjections&&B.contextInjections.length>0&&B.contextInjections.forEach((P,M)=>{U(P,B.id,M)});let J=uu(B.text);J.length>0&&J.forEach((P,M)=>{U(P,`${B.id}:inline`,M)});let X=B.reasoning?Er(B.reasoning,{unwrapUserWrapper:!1}):"";if(X){let P=!!(B.tools&&B.tools.length>0);d.push({id:`${B.id}:reasoning`,kind:"reasoning",text:X,streaming:!!(B.streaming&&!n[j]&&!P),...typeof B.reasoningDurationMs=="number"&&Number.isFinite(B.reasoningDurationMs)&&B.reasoningDurationMs>=0?{durationMs:B.reasoningDurationMs}:{}})}let Z=n[j];Z&&j!==u&&d.push({id:`${B.id}:thought`,kind:"thought",text:Z,createdAt:B.createdAt}),B.tools&&B.tools.length>0&&B.tools.forEach((P,M)=>{typeof P.durationMs=="number"&&Number.isFinite(P.durationMs)&&P.durationMs>=0&&(x+=P.durationMs,L=!0),d.push({id:`${B.id}:tool:${P.id||M}`,kind:"tool",trace:P})}),j===u&&H(B.visuals)}),o.forEach((B,j)=>{j!==u&&H(B.visuals)});let K=u>=0?n[u]:"",F=C!==void 0&&h!==void 0&&h>C?h-C:void 0,re=y!==void 0?y:F!==void 0?F:m>0?g:L?x:void 0;!K&&d.length===0&&f===void 0&&k.length===0&&!p&&!l||a.push({kind:"assistant-turn",id:o[0].id,streaming:l,...p?{error:p}:{},...b!==void 0?{createdAt:b}:{},...re!==void 0?{durationMs:re}:{},workSteps:d,...f!==void 0?{timeline:f}:{},finalText:K,finalVisuals:k,messages:o})};for(let o of e)if(o.role==="user"){let n=Br(o.contextInjections?[...o.contextInjections]:[],uu(o.text));n.length>0&&(i=Br(i,n));let l=Er(o.text,{unwrapUserWrapper:!0}),s=!!(o.attachments&&o.attachments.length>0);if(o.isMeta||!l&&!s)continue;r(),a.push({kind:"user",id:o.id,message:o,text:l})}else if(o.role==="system"){let n=Br(o.contextInjections?[...o.contextInjections]:[],uu(o.text));n.length>0&&(i=Br(i,n));let l=Er(o.text,{unwrapUserWrapper:!1});if(o.isMeta||!l)continue;r(),a.push({kind:"system",id:o.id,message:o,text:l})}else t.push(o);return r(),a}function VS(e){return e.status==="running"?!0:!!e.subCalls?.some(a=>a.status==="running")}function jS(e,a,t){let i=Rt(e.name);if(i==="code"){let o=al(e),n=e.subCalls?[...e.subCalls].reverse().find(s=>s.status==="running"):void 0;if(n){let s=Rt(n.name),c=o.description||ar(n.name,n.summary??n.input);return{label:er(s,c,!1,a,t),activityKind:s}}let l=o.description||ar(e.name,e.summary??e.input);return{label:er("code",l,!1,a,t),activityKind:"code"}}let r=ar(e.name,e.summary??e.input);return{label:er(i,r,!1,a,t),activityKind:i}}function Tb(e){let a=Math.max(0,Math.floor(e)),t=Math.floor(a/60),i=a%60;return`${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function Mb(e,a,t){if(!e)return{label:er("thinking",void 0,!1,a,t),activityKind:"thinking",showSubagentPill:!1};let i=Math.max(0,Number(e.activeSubagents)||0),r=e.detail?.trim()||void 0;if(e.phase==="tool"&&e.toolName){let o=Rt(e.toolName),n=ar(e.toolName,r)??r;return{label:er(o,n,!1,a,t),activityKind:o,showSubagentPill:o!=="subagents"&&i>0}}if(e.phase==="subagent"||i>0){let o=r||(i>0?t==="en"?`${i} active`:`${i} \u4E2A\u5E76\u884C`:void 0);return{label:er("subagents",o,!1,a,t),activityKind:"subagents",showSubagentPill:!1}}return{label:er("thinking",void 0,!1,a,t),activityKind:"thinking",showSubagentPill:!1}}function Ho(e){return e>=1e3?`${(e/1e3).toFixed(1)}s`:`${Math.round(e)}ms`}function hu({activity:e,size:a=14}){switch(e){case"context":return(0,v.jsx)(vb,{size:a});case"thinking":return(0,v.jsx)(bb,{size:a});case"read":case"readImage":case"webFetch":return(0,v.jsx)(gu,{size:a});case"search":return(0,v.jsx)(xu,{size:a});case"write":case"edit":return(0,v.jsx)(wb,{size:a});case"commands":return(0,v.jsx)(yb,{size:a});case"code":return(0,v.jsx)(LL,{size:a});case"webSearch":return(0,v.jsx)(SL,{size:a});case"subagents":return(0,v.jsx)(CL,{size:a});case"plan":return(0,v.jsx)(kL,{size:a});case"questions":return(0,v.jsx)(Lb,{size:a});default:return(0,v.jsx)(op,{size:a})}}function Eb(e){let a=e.trim();if(a.startsWith("{")&&a.endsWith("}")||a.startsWith("[")&&a.endsWith("]"))try{return JSON.stringify(JSON.parse(a),null,2)}catch{return e}return e}function XS({code:e,locale:a}){let[t,i]=(0,de.useState)(!1),r=a==="en";return(0,v.jsxs)("div",{className:"dui-md-codewrap dui-l4-code",children:[(0,v.jsxs)("div",{className:"dui-md-codebar",children:[(0,v.jsx)("span",{className:"dui-md-codelang dui-mono",children:"TypeScript"}),(0,v.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":r?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{let n=typeof navigator<"u"?navigator.clipboard:void 0;n&&typeof n.writeText=="function"&&n.writeText(e).then(()=>{i(!0),setTimeout(()=>i(!1),1600)})},children:[t?(0,v.jsx)(Nr,{size:12}):(0,v.jsx)(mu,{size:12}),(0,v.jsx)("span",{children:t?r?"Copied":"\u5DF2\u590D\u5236":r?"Copy":"\u590D\u5236"})]})]}),(0,v.jsx)("pre",{className:"dui-md-pre dui-l4-code-pre",children:(0,v.jsx)("code",{children:e})})]})}function WS({subCall:e,locale:a}){let[t,i]=(0,de.useState)(e.status==="error"),r=a==="en",o=Rt(e.name),n=Kf(e.name,a),l=ar(e.name,e.summary??e.input)??"",s=!!(e.input||e.output),c=e.status==="running";return(0,v.jsxs)("div",{className:"dui-l4-subcall","data-status":e.status||"done","data-open":t?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l4-subcall-row",disabled:!s,"aria-expanded":s?t:void 0,onClick:()=>s&&i(u=>!u),children:[(0,v.jsxs)("span",{className:"dui-l4-subcall-icon","data-expandable":s?"true":void 0,"aria-hidden":"true",children:[(0,v.jsx)("span",{className:"dui-l4-subcall-icon-default",children:(0,v.jsx)(hu,{activity:o,size:13})}),s&&(0,v.jsx)("span",{className:"dui-l4-subcall-icon-chevron",children:t?(0,v.jsx)($n,{size:12}):(0,v.jsx)(Pr,{size:12})})]}),(0,v.jsx)("span",{className:"dui-l4-subcall-copy",children:c?(0,v.jsx)(el,{active:!0,className:"dui-l3-shimmer",children:l?`${n} \xB7 ${l}`:n}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l4-subcall-primary",children:n}),l&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,v.jsx)("span",{className:"dui-l4-subcall-detail",title:l,children:l})]})]})}),(e.status==="error"||e.durationMs!==void 0)&&(0,v.jsxs)("span",{className:"dui-l3-meta dui-num",children:[e.status==="error"&&(0,v.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":r?"Error":"\u5931\u8D25"}),e.durationMs!==void 0&&(0,v.jsx)("span",{className:"dui-l3-dur",children:Ho(e.durationMs)})]})]}),s&&(0,v.jsx)("div",{className:"dui-collapse","data-open":t?"true":void 0,children:(0,v.jsx)("div",{className:"dui-collapse-body",children:(0,v.jsxs)("div",{className:"dui-l4-subcall-body",children:[e.input&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:r?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:Eb(e.input)})})]}),e.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:r?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.output})})]})]})})})]})}function QS({step:e,locale:a,renderMath:t,renderVisualBlock:i,onCitationClick:r}){let o=e.kind==="tool"&&e.trace.status==="error",[n,l]=(0,de.useState)(o),s=a==="en",c,u="",d="",f=!1,p,b,y=!1,C=e.kind==="tool"&&Rt(e.trace.name)==="code",h=C?al(e.trace):null,g=e.kind==="tool"&&e.trace.subCalls?e.trace.subCalls:[],m=g.some(L=>L.status==="running");if(e.kind==="context")c=(0,v.jsx)(vb,{size:14}),u=s?"Context injection":"\u4E0A\u4E0B\u6587\u6CE8\u5165",d=e.item.label,y=!!(e.item.content||e.item.tags&&e.item.tags.length>0);else if(e.kind==="reasoning"){let L=!!e.streaming;c=(0,v.jsx)(bb,{size:14,className:L?"dui-thinking-pulse":void 0}),u=L?s?"Thinking":"\u601D\u8003\u4E2D":s?"Thinking":"\u601D\u8003",f=L,b=e.durationMs,y=e.text.trim().length>0}else if(e.kind==="thought"){c=(0,v.jsx)(Lb,{size:14}),u=s?"Intermediate analysis":"\u4E2D\u95F4\u5206\u6790";let L=e.text.replace(/\s+/g," ").trim();d=L.length>56?`${L.slice(0,55)}\u2026`:L,y=e.text.trim().length>0}else if(C&&h)c=(0,v.jsx)(hu,{activity:"code",size:14}),u=Kf(e.trace.name,a),d=h.description||ar(e.trace.name,e.trace.summary??e.trace.input)||"",f=e.trace.status==="running"||m,p=e.trace.status||"done",b=e.trace.durationMs,y=!!(h.code||e.trace.input||e.trace.output||g.length>0);else{let L=Rt(e.trace.name);c=(0,v.jsx)(hu,{activity:L,size:14}),u=Kf(e.trace.name,a),d=ar(e.trace.name,e.trace.summary??e.trace.input)??"",f=e.trace.status==="running",p=e.trace.status||"done",b=e.trace.durationMs,y=!!(e.trace.input||e.trace.output)}let x=g.length===1?g[0].name:g.length>1?s?`${g.length} calls`:`${g.length} \u6B21\u8C03\u7528`:"";return(0,v.jsxs)("div",{className:"dui-l3-step","data-kind":e.kind,"data-ptc":C?"true":void 0,"data-status":p,"data-open":n?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l3-row",disabled:!y,"aria-expanded":y?n:void 0,onClick:()=>y&&l(L=>!L),children:[(0,v.jsxs)("span",{className:"dui-l3-icon-slot","data-expandable":y?"true":void 0,"aria-hidden":"true",children:[(0,v.jsx)("span",{className:"dui-l3-icon-default",children:c}),y&&(0,v.jsx)("span",{className:"dui-l3-icon-chevron",children:n?(0,v.jsx)($n,{size:13}):(0,v.jsx)(Pr,{size:13})})]}),(0,v.jsx)("span",{className:"dui-l3-copy",children:f?(0,v.jsx)(el,{active:!0,className:"dui-l3-shimmer",children:d?`${u} \xB7 ${d}`:u}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-primary",children:u}),d&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,v.jsx)("span",{className:"dui-l3-detail",title:d,children:d})]})]})}),(x||p==="error"||b!==void 0)&&(0,v.jsxs)("span",{className:"dui-l3-meta dui-num",children:[x&&(0,v.jsx)("span",{className:"dui-pill dui-l3-subcalls-pill","data-running":m?"true":void 0,children:m?(0,v.jsx)(el,{active:!0,children:x}):x}),p==="error"&&(0,v.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":s?"Error":"\u5931\u8D25"}),b!==void 0&&(0,v.jsx)("span",{className:"dui-l3-dur",children:Ho(b)})]})]}),y&&(0,v.jsx)("div",{className:"dui-collapse","data-open":n?"true":void 0,children:(0,v.jsx)("div",{className:"dui-collapse-body",children:(0,v.jsxs)("div",{className:"dui-l4-well","data-kind":e.kind,"data-ptc":C?"true":void 0,children:[e.kind==="context"&&(0,v.jsxs)(v.Fragment,{children:[e.item.tags&&e.item.tags.length>0&&(0,v.jsx)("div",{className:"dui-l4-tags",children:e.item.tags.map(L=>(0,v.jsxs)("span",{className:"dui-l4-tag",children:[(0,v.jsx)("span",{className:"dui-l4-tag-name",children:L}),(0,v.jsx)("span",{className:"dui-l4-tag-status",children:s?"loaded":"\u5DF2\u8F7D\u5165"})]},L))}),e.item.content&&(0,v.jsx)("pre",{className:"dui-l4-pre",children:e.item.content})]}),e.kind==="reasoning"&&(0,v.jsx)("div",{className:"dui-l4-reasoning-prose",children:(0,v.jsx)(Rr,{text:e.text,locale:a,streaming:!!e.streaming,renderMath:t,renderVisualBlock:i,onCitationClick:r})}),e.kind==="thought"&&(0,v.jsx)(Rr,{text:e.text,locale:a,renderMath:t,renderVisualBlock:i,onCitationClick:r}),e.kind==="tool"&&C&&h&&(0,v.jsxs)("div",{className:"dui-l4-ptc",children:[typeof e.trace.durationMs=="number"&&(0,v.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,v.jsx)("span",{className:"dui-pill",children:s?`Duration ${Ho(e.trace.durationMs)}`:`\u8017\u65F6 ${Ho(e.trace.durationMs)}`})}),h.code?(0,v.jsx)(XS,{code:h.code,locale:a}):e.trace.input?(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.input})})]}):null,g.length>0&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?`Sub-calls (${g.length})`:`\u5DE5\u5177\u8C03\u7528 (${g.length})`}),(0,v.jsx)("div",{className:"dui-l4-subcalls",children:g.map(L=>(0,v.jsx)(WS,{subCall:L,locale:a},L.id))})]}),e.trace.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.output})})]})]}),e.kind==="tool"&&!C&&(0,v.jsxs)("div",{className:"dui-l4-tool",children:[typeof e.trace.durationMs=="number"&&(0,v.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,v.jsx)("span",{className:"dui-pill",children:s?`Duration ${Ho(e.trace.durationMs)}`:`\u8017\u65F6 ${Ho(e.trace.durationMs)}`})}),e.trace.input&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:Eb(e.trace.input)})})]}),e.trace.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.output})})]})]})]})})})]})}function ip({steps:e,live:a,desiredLiveTitle:t,liveActivityKind:i="thinking",subagentCount:r=0,elapsedSec:o=0,recentAction:n,defaultOpen:l,locale:s,renderMath:c,renderVisualBlock:u,onCitationClick:d}){let[f,p]=(0,de.useState)(l);(0,de.useEffect)(()=>{l&&p(!0)},[l]);let b=(0,de.useMemo)(()=>e.filter(x=>x.kind==="tool").map(x=>x.trace),[e]),y=(0,de.useMemo)(()=>Cb(b,s),[b,s]),C=(0,de.useMemo)(()=>er("thinking",void 0,!1,b,s),[b,s]),h=cS(t||C,a,500),g=e.length>0,m=g&&f;return(0,v.jsxs)("div",{className:"dui-l2-group","data-live":a?"true":void 0,"data-open":m?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l2-toggle",disabled:!g,"aria-expanded":g?m:void 0,onClick:()=>g&&p(x=>!x),children:[(0,v.jsx)("span",{className:"dui-l2-icon-slot","data-live-swap":a&&g?"true":void 0,"aria-hidden":"true",children:a?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l2-icon-live",children:(0,v.jsx)(hu,{activity:i,size:14})}),g&&(0,v.jsx)("span",{className:"dui-l2-icon-hover",children:m?(0,v.jsx)($n,{size:13}):(0,v.jsx)(Pr,{size:13})})]}):(0,v.jsx)("span",{className:"dui-l2-chevron",children:m?(0,v.jsx)($n,{size:13}):(0,v.jsx)(Pr,{size:13})})}),(0,v.jsx)("span",{className:"dui-l2-title-wrap",children:a?(0,v.jsx)(el,{active:!0,className:"dui-l2-shimmer",children:h}):(0,v.jsx)("span",{className:"dui-l2-label",children:y})}),a&&r>0&&(0,v.jsx)("span",{className:"dui-pill dui-num","data-tone":"accent",children:s==="en"?`${r} subagents`:`${r} \u4E2A\u5B50\u4EE3\u7406`}),a&&o>0&&(0,v.jsx)("span",{className:"dui-l2-timer dui-num",children:Tb(o)})]}),a&&n&&e.length===0&&(0,v.jsx)("div",{className:"dui-l2-recent",title:n,children:s==="en"?`Recent: ${n}`:`\u6700\u8FD1\u6B65\u9AA4\uFF1A${n}`}),m&&(0,v.jsx)("div",{className:"dui-l3-list",children:e.map(x=>(0,v.jsx)(QS,{step:x,locale:s,renderMath:c,renderVisualBlock:u,onCitationClick:d},x.id))})]})}function Xf({liveActivity:e,elapsedSec:a,locale:t}){let i=Mb(e,[],t),r=Math.max(0,Number(e?.activeSubagents)||0),o=e?.recentActions&&e.recentActions.length>0?e.recentActions[e.recentActions.length-1]:void 0;return(0,v.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,v.jsx)(ip,{steps:[],live:!0,desiredLiveTitle:i.label,liveActivityKind:i.activityKind,subagentCount:i.showSubagentPill?r:0,elapsedSec:a,recentAction:o,defaultOpen:!1,locale:t})})}function ZS({turn:e,locale:a,foldCompletedTurns:t,collapsedReplyMode:i,timelineAutoCollapse:r,liveActivity:o,elapsedSec:n,renderMath:l,renderVisualBlock:s,onCitationClick:c}){let[u,d]=(0,de.useState)(()=>e.streaming||!t);(0,de.useEffect)(()=>{e.streaming?d(!0):d(!t)},[t,e.streaming]);let f=e.workSteps.length>0,p=(0,de.useMemo)(()=>{if(!e.streaming)return null;let h=[],g=null;for(let x of e.workSteps)x.kind==="tool"&&(VS(x.trace)?g=x.trace:h.push(x.trace));if(g){let x=jS(g,h,a);return{label:x.label,activityKind:x.activityKind,showSubagentPill:!1}}let m=[];for(let x of h){if(x.subCalls&&x.subCalls.length>0)for(let L of x.subCalls)m.push(L.name);m.push(x.name)}return Mb(o,m,a)},[e.streaming,e.workSteps,o,a]),b=(0,de.useMemo)(()=>sS({durationMs:e.durationMs,error:e.error,locale:a}),[e.durationMs,e.error,a]),y=Math.max(0,Number(o?.activeSubagents)||0),C=!u&&!e.streaming&&i==="all"?e.workSteps.filter(h=>h.kind==="thought"):[];return(0,v.jsxs)("div",{className:"dui-ai-turn","data-streaming":e.streaming?"true":void 0,children:[e.streaming?(0,v.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,v.jsx)(ip,{steps:e.workSteps,live:!0,desiredLiveTitle:p?.label,liveActivityKind:p?.activityKind??"thinking",subagentCount:p?.showSubagentPill?y:0,elapsedSec:n,defaultOpen:!t,locale:a,renderMath:l,renderVisualBlock:s,onCitationClick:c})}):f?(0,v.jsxs)("div",{className:"dui-l1-turn-process","data-open":u?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l1-toggle","aria-expanded":u,onClick:()=>d(h=>!h),children:[(0,v.jsx)("span",{className:"dui-l1-label dui-num",children:b}),(0,v.jsx)("span",{className:"dui-l1-chevron","aria-hidden":"true",children:u?(0,v.jsx)($n,{size:13}):(0,v.jsx)(Pr,{size:13})})]}),u&&(0,v.jsx)("div",{className:"dui-l1-body",children:(0,v.jsx)(ip,{steps:e.workSteps,live:!1,defaultOpen:!0,locale:a,renderMath:l,renderVisualBlock:s,onCitationClick:c})})]}):null,C.map(h=>(0,v.jsx)("div",{className:"dui-step-thought-inline",children:(0,v.jsx)(Rr,{text:h.text,locale:a,renderMath:l,renderVisualBlock:s,onCitationClick:c})},h.id)),e.timeline!==void 0&&e.timeline!==null&&(0,v.jsx)(vu,{timeline:e.timeline,running:e.streaming,locale:a,collapsible:!0,autoCollapseOnComplete:r,defaultCollapsed:r&&!e.streaming,suppressEmptyWorkingPill:!0}),e.finalText.trim().length>0&&(0,v.jsx)("div",{className:"dui-turn-final",children:(0,v.jsx)(Rr,{text:e.finalText,locale:a,streaming:e.streaming,renderMath:l,renderVisualBlock:s,onCitationClick:c})}),e.finalVisuals.length>0&&(0,v.jsx)("div",{className:"dui-turn-visuals",children:e.finalVisuals.map((h,g)=>s?(0,v.jsx)("div",{className:"dui-md-visual",children:s(h,g)},g):(0,v.jsx)(Rr,{text:`\`\`\`${h.kind==="dsh-ui"?"dsh-ui":`visual-${h.kind}`}
${h.content}
\`\`\``,locale:a,streaming:e.streaming},g))}),e.error&&(0,v.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:e.error})]})}function Bb({mode:e,locale:a="zh",compactMode:t=!1,className:i,stepDisplayMode:r="concise",foldCompletedTurns:o,collapsedReplyMode:n="final-only",timelineAutoCollapse:l=!0,showHeader:s,threadTitle:c,scopeLabel:u,sessions:d,activeSessionId:f,onSelectSession:p,onNewSession:b,onDeleteSession:y,onRenameSession:C,onTogglePinSession:h,historyScopeFilters:g,activeHistoryScopeFilter:m,onHistoryScopeFilterChange:x,headerActions:L,messages:I,emptyTitle:k,emptyDescription:D,emptyState:U,quickPrompts:H,renderMath:K,renderVisualBlock:F,onCitationClick:re,appName:B,initialPrompt:j,lastAssistantText:J,fallbackNarrative:X,liveActivity:Z,timeline:P,customTimelineNode:M,approvalNode:z,askNode:w,isCompleted:R=!1,launching:Q=!1,onLaunchBuiltApp:ue,onOpenAppDetail:O,completionTitle:G,completionDescription:ne,isRunning:oe=!1,queuedCount:be=0,elapsedSec:V=0,lastError:ie=null,notice:te=null,contextChips:Xe,onRemoveContextChip:q,onAddContextChip:S,enableSelectionQuote:N,showComposer:W=!0,inputValue:le,defaultInputValue:Ee="",onInputChange:Ie,onSend:ca,onStop:ir,supportSteerQueue:ii=!0,sending:Vo=!1,stopping:Ae=!1,placeholder:_e,showVoice:wa=!0,voiceProps:$a,showModelSelector:ye=!1,model:ht,modelCatalog:et,loadModelCatalog:wi,onModelChange:rr,modelDisabled:ee=!1,showAddButton:Fa,addButtonLabel:Fr,onAddClick:b0,composerLeading:y0,composerTrailing:w0,triggers:L0,triggerPlacement:S0="above"}){let hl=e??(Array.isArray(I)?"chat":"build"),C0=o!==void 0?o:r!=="detailed",ri=N!==void 0?N:!!(W||S),[ml,Cu]=(0,de.useState)(!1),[ku,Iu]=(0,de.useState)(!1),[Ft,Au]=(0,de.useState)([]),[fa,mt]=(0,de.useState)(null),gl=(0,de.useRef)(null),Or=(0,de.useRef)(null),bp=(0,de.useRef)(null),Li=(0,de.useRef)(null),xl=(0,de.useRef)(null),Du=(0,de.useRef)(null),yp=(0,de.useRef)(!1),Tu=(0,de.useRef)(!1),wp=(0,de.useRef)(0),Mu=(0,de.useRef)({scrollTop:0,scrollLeft:0,winY:0,winX:0}),Eu=(0,de.useCallback)((_=!1)=>{let ge=Or.current;ge&&(_&&typeof ge.scrollTo=="function"?ge.scrollTo({top:ge.scrollHeight,behavior:"smooth"}):ge.scrollTop=ge.scrollHeight,Iu(!1))},[]);(0,de.useEffect)(()=>{let _=!!w;_&&!yp.current&&window.requestAnimationFrame(()=>Eu(!1)),yp.current=_},[w,Eu]);let jo=Array.isArray(I)&&I.length>0,Xo=(0,de.useMemo)(()=>jo?GS(I):[],[jo,I]),k0=(0,de.useMemo)(()=>{if(jo&&I){let _=I[I.length-1];return`${I.length}:${_?.id??""}:${_?.text.length??0}:${_?.tools?.length??0}:${oe}:${R}`}return`${(J??"").length}:${oe}:${R}`},[jo,I,J,oe,R]);(0,de.useEffect)(()=>{ku||window.requestAnimationFrame(()=>{let _=Or.current;_&&(_.scrollTop=_.scrollHeight)})},[k0,ku]),(0,de.useEffect)(()=>{if(!ml)return;let _=ge=>{Du.current&&!Du.current.contains(ge.target)&&Cu(!1)};return document.addEventListener("mousedown",_),()=>{document.removeEventListener("mousedown",_)}},[ml]);let I0=()=>{let _=Or.current;if(!_)return;let ge=_.scrollHeight-_.scrollTop-_.clientHeight;if(Iu(ge>72),fa){let we=Mu.current;(Math.abs(_.scrollTop-we.scrollTop)>=nu||Math.abs(_.scrollLeft-we.scrollLeft)>=nu)&&mt(null)}},Bu=(0,de.useCallback)(()=>{if(!ri)return;let _=FS(bp.current),ge=gl.current;if(!_||!ge){mt(null);return}let we=ge.getBoundingClientRect(),ga=Li.current?.offsetWidth||(a==="en"?190:176),at=Li.current?.offsetHeight||34,Ke=hb({selectionRect:_.rect,containerRect:{left:we.left,top:we.top,right:we.right,bottom:we.bottom,width:we.width,height:we.height},viewportWidth:typeof window<"u"?window.innerWidth:we.width,viewportHeight:typeof window<"u"?window.innerHeight:we.height,popoverWidth:ga,popoverHeight:at});Mu.current={scrollTop:Or.current?.scrollTop??0,scrollLeft:Or.current?.scrollLeft??0,winY:typeof window<"u"?window.scrollY:0,winX:typeof window<"u"?window.scrollX:0},mt({text:_.text,source:_.source,selectionRect:_.rect,left:Ke.left,top:Ke.top,placement:Ke.placement})},[a,ri]);(0,de.useEffect)(()=>{ri||mt(null)},[ri]),(0,de.useEffect)(()=>{if(!ri)return;let _=()=>{Tu.current&&(Tu.current=!1,window.requestAnimationFrame(()=>{Bu()}))};return document.addEventListener("mouseup",_),()=>{document.removeEventListener("mouseup",_)}},[Bu,ri]),(0,de.useEffect)(()=>{if(!fa||!Li.current||!gl.current)return;let _=Li.current.offsetWidth,ge=Li.current.offsetHeight;if(_<=0||ge<=0)return;let we=gl.current.getBoundingClientRect(),ga=hb({selectionRect:fa.selectionRect,containerRect:{left:we.left,top:we.top,right:we.right,bottom:we.bottom,width:we.width,height:we.height},viewportWidth:typeof window<"u"?window.innerWidth:we.width,viewportHeight:typeof window<"u"?window.innerHeight:we.height,popoverWidth:_,popoverHeight:ge});(Math.abs(ga.left-fa.left)>1||Math.abs(ga.top-fa.top)>1||ga.placement!==fa.placement)&&mt(at=>at?{...at,left:ga.left,top:ga.top,placement:ga.placement}:null)},[fa]),(0,de.useEffect)(()=>{if(!fa)return;let _=Ke=>{Li.current&&Li.current.contains(Ke.target)||mt(null)},ge=Ke=>{Ke.key==="Escape"&&mt(null)},we=()=>{let Ke=typeof window<"u"?window.getSelection?.():null;(!Ke||Ke.isCollapsed||Ke.toString().trim().length<pu)&&mt(null)},ga=()=>{let Ke=Mu.current;(Math.abs(window.scrollY-Ke.winY)>=nu||Math.abs(window.scrollX-Ke.winX)>=nu)&&mt(null)},at=()=>{mt(null)};return document.addEventListener("mousedown",_),document.addEventListener("keydown",ge),document.addEventListener("selectionchange",we),window.addEventListener("scroll",ga,{passive:!0}),window.addEventListener("resize",at),()=>{document.removeEventListener("mousedown",_),document.removeEventListener("keydown",ge),document.removeEventListener("selectionchange",we),window.removeEventListener("scroll",ga),window.removeEventListener("resize",at)}},[fa]);let Lp=(0,de.useCallback)(()=>{let _=()=>{let ge=xl.current;if(!ge||ge.disabled)return;ge.focus();let we=ge.value.length;try{ge.setSelectionRange(we,we)}catch{}};_(),typeof window<"u"&&typeof window.requestAnimationFrame=="function"&&window.requestAnimationFrame(()=>{xl.current&&typeof document<"u"&&document.activeElement!==xl.current&&_()})},[]),A0=(0,de.useCallback)(()=>{if(!fa)return;let _=fa.text;mt(null),OS(_)},[fa]),D0=(0,de.useCallback)(()=>{if(!fa)return;let _=Date.now();wp.current+=1;let ge=NS(fa.text,{source:fa.source,locale:a,now:_});if(mt(null),typeof window<"u")try{window.getSelection?.()?.removeAllRanges()}catch{}ge&&(S?S(ge):Au(we=>{if(we.some(at=>at.preview===ge.preview))return we;let ga=we.some(at=>at.id===ge.id)?`${ge.id}-${wp.current}`:ge.id;return[...we,ga===ge.id?ge:{...ge,id:ga}]}),Lp())},[Lp,a,S,fa]),T0=(0,de.useMemo)(()=>Ft.length===0?Xe:!Xe||Xe.length===0?Ft:[...Xe,...Ft],[Xe,Ft]),M0=(0,de.useCallback)(_=>{if(Ft.some(ge=>ge.id===_)){Au(ge=>ge.filter(we=>we.id!==_));return}q?.(_)},[Ft,q]),E0=s!==void 0?s:!!(c||u||d&&d.length>0||b||p||L),B0=(0,de.useMemo)(()=>d?.find(_=>_.id===f||_.active),[d,f]),Wo=(0,de.useMemo)(()=>d?d.filter(_=>!!_.running).length:0,[d]),Hr=(0,de.useMemo)(()=>d?d.filter(_=>!!_.unread).length:0,[d]),R0=hl==="build"?B||(a==="en"?"Build session":"\u6784\u5EFA\u4F1A\u8BDD"):a==="en"?"New conversation":"\u65B0\u5BF9\u8BDD",Sp=du(c||B0?.title||"",R0),Ru=oe&&!w&&!z,Cp=Er(J??"",{unwrapUserWrapper:!1}),kp=j?Er(j,{unwrapUserWrapper:!0}):"",P0=(0,de.useCallback)((_,ge)=>{if(ca){if(Iu(!1),!S&&Ft.length>0){let we=zS(_,Ft,a);return Au([]),ca(we,ge)}return ca(_,ge)}},[Ft,a,S,ca]),Pu=Xo.length>0?Xo[Xo.length-1]:null,N0=Pu!==null&&Pu.kind==="assistant-turn"&&Pu.streaming,Ip=()=>!R||!ue?null:(0,v.jsx)("div",{className:"dui-tray",children:(0,v.jsxs)("div",{className:"dui-tray-inner dui-completion-inner",children:[(0,v.jsxs)("div",{className:"dui-completion-left",children:[(0,v.jsx)("span",{className:"dui-completion-icon","aria-hidden":"true",children:(0,v.jsx)(Nr,{size:15})}),(0,v.jsxs)("div",{className:"dui-completion-copy",children:[(0,v.jsx)("h2",{className:"dui-completion-title",children:G||B||(a==="en"?"Ready to launch":"\u6784\u5EFA\u5B8C\u6210")}),(0,v.jsx)("p",{className:"dui-completion-desc",children:ne||(a==="en"?"Your app is built and ready to open.":"\u5E94\u7528\u5DF2\u5B8C\u6210\u6784\u5EFA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002")})]})]}),(0,v.jsxs)("div",{className:"dui-completion-actions",children:[(0,v.jsxs)("button",{type:"button",className:"dui-btn dui-btn-primary",disabled:Q,onClick:ue,children:[(0,v.jsx)(vL,{size:11}),(0,v.jsx)("span",{children:Q?a==="en"?"Opening\u2026":"\u6B63\u5728\u6253\u5F00\u2026":a==="en"?"Open app":"\u7ACB\u5373\u6253\u5F00"})]}),O&&(0,v.jsx)("button",{type:"button",className:"dui-btn dui-btn-subtle",onClick:O,children:a==="en"?"Details":"\u67E5\u770B\u8BE6\u60C5"})]})]})}),Nu=()=>M||(P!=null?(0,v.jsx)(vu,{timeline:P,running:oe,locale:a,collapsible:l,autoCollapseOnComplete:l,defaultCollapsed:l&&!oe,suppressEmptyWorkingPill:!0}):null);return(0,v.jsxs)("div",{className:["dui-root","dui-agent-view",t?"dui-agent-view-compact":"",i||""].filter(Boolean).join(" "),"data-mode":hl,children:[E0&&(0,v.jsxs)("header",{className:"dui-agent-header",children:[(0,v.jsxs)("div",{className:"dui-agent-header-left",children:[(0,v.jsx)("span",{className:"dui-agent-thread-title",title:Sp,children:Sp}),u&&(0,v.jsx)("span",{className:"dui-pill dui-scope-pill",title:u,children:u})]}),(0,v.jsxs)("div",{className:"dui-agent-header-right",children:[L,(d!==void 0||p)&&(0,v.jsxs)("div",{ref:Du,className:"dui-history-anchor",children:[(0,v.jsxs)("button",{type:"button",className:"dui-btn dui-btn-sm dui-btn-ghost dui-history-trigger","data-has-running":Wo>0?"true":void 0,"data-has-unread":Hr>0?"true":void 0,"aria-haspopup":"dialog","aria-expanded":ml,onClick:()=>Cu(_=>!_),children:[(0,v.jsx)(gL,{size:13}),(0,v.jsx)("span",{children:a==="en"?"History":"\u5386\u53F2\u5BF9\u8BDD"}),Wo>0&&(0,v.jsxs)("span",{className:"dui-history-live-badge dui-num",children:[(0,v.jsx)(Bt,{size:10}),(0,v.jsx)("span",{children:a==="en"?`${Wo} running`:`${Wo} \u8FD0\u884C\u4E2D`})]}),Hr>0&&(0,v.jsxs)("span",{className:"dui-history-unread-badge dui-num","aria-label":a==="en"?`${Hr} unread`:`${Hr} \u6761\u672A\u8BFB`,children:[(0,v.jsx)("span",{className:"dui-history-unread-dot","aria-hidden":"true"}),(0,v.jsx)("span",{children:Hr})]}),Wo===0&&Hr===0&&d&&d.length>0&&(0,v.jsx)("span",{className:"dui-history-count dui-num",children:d.length}),(0,v.jsx)(Pr,{size:11})]}),ml&&(0,v.jsx)("div",{className:"dui-history-drawer",children:(0,v.jsx)(TS,{sessions:d??[],activeSessionId:f,locale:a,scopeFilters:g,activeScopeFilter:m,onScopeFilterChange:x,onSelectSession:p,onNewSession:b,onDeleteSession:y,onRenameSession:C,onTogglePinSession:h,onClose:()=>Cu(!1)})})]}),b&&(0,v.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-sm","aria-label":a==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",title:a==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",onClick:b,children:(0,v.jsx)(fu,{size:14})})]})]}),(0,v.jsxs)("div",{ref:gl,className:"dui-stream-stage",children:[(0,v.jsx)("div",{ref:Or,className:"dui-stream-scroll",onScroll:I0,children:(0,v.jsxs)("div",{ref:bp,className:"dui-stream",onMouseDown:ri?()=>{Tu.current=!0}:void 0,onKeyUp:ri?_=>{(_.shiftKey||_.key==="a"||_.key==="A")&&window.requestAnimationFrame(()=>Bu())}:void 0,children:[ie&&(0,v.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:ie}),te&&(0,v.jsx)("p",{className:"dui-notice","data-kind":te.kind,role:te.kind==="error"?"alert":"status",children:te.text}),jo?(0,v.jsxs)("div",{className:"dui-chat-messages",children:[Xo.map((_,ge)=>{if(_.kind==="user"){let ga=_.message.attachments,at=!!(ga&&ga.length>0);return(0,v.jsx)("div",{className:"dui-user-row",children:(0,v.jsxs)("div",{className:"dui-user-bubble",children:[at&&ga&&(0,v.jsx)("div",{className:"dui-user-attachments",role:"list","aria-label":a==="en"?"Message attachments":"\u6D88\u606F\u9644\u4EF6",children:ga.map(Ke=>(0,v.jsxs)("span",{className:"dui-user-attachment-chip","data-kind":Ke.kind||"text",role:"listitem",title:Ke.preview||Ke.label,children:[Ke.imageUrl?(0,v.jsx)("img",{className:"dui-context-chip-thumb",src:Ke.imageUrl,alt:""}):Ke.kind==="image"||Ke.kind==="region"?(0,v.jsx)(xb,{size:11,className:"dui-context-chip-icon"}):(0,v.jsx)(gu,{size:11,className:"dui-context-chip-icon"}),(0,v.jsx)("span",{className:"dui-context-chip-label",children:Ke.label}),Ke.meta&&(0,v.jsx)("span",{className:"dui-context-chip-meta dui-num",children:Ke.meta})]},Ke.id))}),_.text&&(0,v.jsx)("div",{className:"dui-user-bubble-text",children:_.text})]})},_.id)}if(_.kind==="system")return(0,v.jsx)("div",{className:"dui-system-note",role:"note",children:_.text},_.id);let we=ge===Xo.length-1;return(0,v.jsx)(ZS,{turn:_,locale:a,foldCompletedTurns:C0,collapsedReplyMode:n,timelineAutoCollapse:l,liveActivity:we?Z:void 0,elapsedSec:we?V:void 0,renderMath:K,renderVisualBlock:F,onCitationClick:re},_.id)}),Ru&&!N0&&(0,v.jsx)(Xf,{liveActivity:Z,elapsedSec:V,locale:a}),z,w||(0,v.jsxs)(v.Fragment,{children:[Nu(),Ip()]})]}):hl==="build"?(0,v.jsxs)(v.Fragment,{children:[kp&&(0,v.jsx)("div",{className:"dui-user-row",children:(0,v.jsx)("div",{className:"dui-user-bubble",children:(0,v.jsx)("div",{className:"dui-user-bubble-text",children:kp})})}),(0,v.jsxs)("div",{className:"dui-ai-block",children:[Ru&&(0,v.jsx)(Xf,{liveActivity:Z,elapsedSec:V,locale:a}),z,w||(0,v.jsxs)(v.Fragment,{children:[Nu(),Cp?(0,v.jsx)("div",{className:"dui-latest-text",role:"region","aria-label":a==="en"?"Latest reply":"\u6700\u65B0\u56DE\u590D",children:(0,v.jsx)(Rr,{text:Cp,locale:a,streaming:oe,renderMath:K,renderVisualBlock:F,onCitationClick:re})}):X?(0,v.jsx)("p",{className:"dui-ai-prose",children:X}):null,Ip()]})]})]}):oe?(0,v.jsxs)("div",{className:"dui-chat-messages",children:[Ru&&(0,v.jsx)(Xf,{liveActivity:Z,elapsedSec:V,locale:a}),Nu(),z,w]}):U||(0,v.jsxs)("div",{className:"dui-chat-empty",children:[(0,v.jsx)("span",{className:"dui-chat-empty-badge","aria-hidden":"true",children:(0,v.jsx)(op,{size:16})}),(0,v.jsx)("p",{className:"dui-chat-empty-title",children:k||(a==="en"?"Ask anything":"\u5F00\u59CB\u5BF9\u8BDD")}),D&&(0,v.jsx)("p",{className:"dui-chat-empty-desc",children:D}),H&&H.length>0&&ca&&(0,v.jsx)("div",{className:"dui-quick-prompts",children:H.map(_=>(0,v.jsx)("button",{type:"button",className:"dui-quick-prompt-btn",onClick:()=>void ca(_.prompt),children:_.label},_.id))})]})]})}),ri&&fa&&(0,v.jsxs)("div",{ref:Li,className:"dui-selection-popover",role:"toolbar","aria-label":a==="en"?"Selection actions":"\u5212\u8BCD\u64CD\u4F5C","data-placement":fa.placement,style:{left:`${fa.left}px`,top:`${fa.top}px`},onMouseDown:_=>_.preventDefault(),children:[(0,v.jsxs)("button",{type:"button",className:"dui-selection-popover-btn dui-selection-popover-btn-primary","data-action":"quote","aria-label":a==="en"?"Add to chat":"\u6DFB\u52A0\u5230\u5BF9\u8BDD",onClick:D0,children:[(0,v.jsx)(fu,{size:12}),(0,v.jsx)("span",{children:a==="en"?"Add to chat":"\u6DFB\u52A0\u5230\u5BF9\u8BDD"})]}),(0,v.jsx)("span",{className:"dui-selection-popover-sep","aria-hidden":"true"}),(0,v.jsxs)("button",{type:"button",className:"dui-selection-popover-btn","data-action":"copy","aria-label":a==="en"?"Copy":"\u590D\u5236",onClick:A0,children:[(0,v.jsx)(mu,{size:12}),(0,v.jsx)("span",{children:a==="en"?"Copy":"\u590D\u5236"})]})]}),ku&&(0,v.jsxs)("button",{type:"button",className:"dui-scroll-bottom-btn","aria-label":a==="en"?"Scroll to bottom":"\u56DE\u5230\u5E95\u90E8",onClick:()=>Eu(!0),children:[(0,v.jsx)(hL,{size:12}),(0,v.jsx)("span",{children:a==="en"?"Latest":"\u56DE\u5230\u5E95\u90E8"})]})]}),W&&(0,v.jsx)("div",{className:"dui-composer-dock",children:(0,v.jsx)("div",{className:"dui-composer-anchor",children:(0,v.jsx)(YL,{inputRef:xl,value:le,defaultValue:Ee,onChange:Ie,placeholder:_e||(hl==="build"?a==="en"?"Add follow-up instructions\u2026":"\u8865\u5145\u8981\u6C42\u6216\u8C03\u6574\u65B9\u5411\u2026":a==="en"?"Ask a question\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),isRunning:oe,queuedCount:be,supportSteerQueue:ii,submitting:Vo,stopping:Ae,onSend:P0,onStop:ir,contextChips:T0,onRemoveContextChip:q||Ft.length>0?M0:void 0,onAddContextChip:S,triggers:L0,triggerPlacement:S0,showAddButton:Fa,addButtonLabel:Fr,onAddClick:b0,leftSlot:y0,trailingExtra:w0,showVoice:wa,voiceProps:$a,showModelSelector:ye,model:ht,modelCatalog:et,loadModelCatalog:wi,onModelChange:rr,modelDisabled:ee,locale:a})})})]})}var d0=fe(ta(),1);var zb={panel:"APP \u4E2D\u5FC3",title:"APP \u4E2D\u5FC3",modeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",modeOrdinary:"\u666E\u901A\u7528\u6237",modeProfessional:"\u4E13\u4E1A\u7528\u6237",modeOrdinaryHint:"\u4E0D\u60F3\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeProfessionalHint:"\u6211\u9700\u8981\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeSwitchedOrdinary:"\u5DF2\u5207\u6362\u4E3A\u666E\u901A\u7528\u6237\u6A21\u5F0F\u3002",modeSwitchedProfessional:"\u5DF2\u5207\u6362\u4E3A\u4E13\u4E1A\u7528\u6237\u6A21\u5F0F\u3002",modeSaveError:"\u65E0\u6CD5\u4FDD\u5B58\u6A21\u5F0F\u3002\u672C\u6B21\u9009\u62E9\u53EA\u5728\u5F53\u524D\u7A97\u53E3\u6709\u6548\u3002",onboardingTitle:"\u6B22\u8FCE\u4F7F\u7528 APP \u4E2D\u5FC3",onboardingSubtitle:"\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\uFF0C\u4E4B\u540E\u968F\u65F6\u53EF\u5728\u8BBE\u7F6E\u4E2D\u5FC3\u8C03\u6574\u3002",onboardingUpdateBadge:"\u65B0\u7248\u5F15\u5BFC",onboardingStep1Label:"\u534F\u4F5C\u6A21\u5F0F",onboardingStep2Label:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",onboardingStepProgress:"\u7B2C {step} / {total} \u6B65",onboardingStep1Title:"\u9009\u62E9\u521B\u5EFA\u534F\u4F5C\u65B9\u5F0F",onboardingStep1Subtitle:"\u51B3\u5B9A\u65B0\u5EFA\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u5BF9\u9F50\u6280\u672F\u7EC6\u8282\u3002",onboardingStep2Title:"\u914D\u7F6E\u589E\u5F3A\u63D2\u4EF6\u7684\u4F5C\u7528\u8303\u56F4",onboardingStep2Subtitle:"APP \u4E2D\u5FC3\u5185\u7F6E\u4E86 Better PTC \u4E0E Better Ask \u4E24\u9879\u53EF\u914D\u7F6E\u8303\u56F4\u7684\u589E\u5F3A\u63D2\u4EF6\uFF0C\u5E76\u968F\u5305\u96C6\u6210\u5B98\u65B9 GenUI \u53EF\u89C6\u5316\u6E32\u67D3\u7EC4\u4EF6\u3002\u4FEE\u6539\u540E\u5373\u65F6\u751F\u6548\uFF0C\u65E0\u9700\u91CD\u542F\u3002",onboardingOrdinaryDescription:"\u4E0D\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF0C\u81EA\u52A8\u9009\u597D\u6846\u67B6\u4E0E\u4F9D\u8D56\uFF0C\u7528\u754C\u9762\u8349\u56FE\u786E\u8BA4\u540E\u76F4\u63A5\u6253\u5305\u3002",onboardingProfessionalDescription:"\u5148\u8BF4\u660E\u67B6\u6784\u3001\u6280\u672F\u6808\u9009\u62E9\u3001\u80FD\u529B\u6743\u9650\u4E0E\u53D6\u820D\uFF0C\u786E\u8BA4\u540E\u518D\u52A8\u624B\u6784\u5EFA\u3002",onboardingNext:"\u4E0B\u4E00\u6B65",onboardingPrev:"\u4E0A\u4E00\u6B65",onboardingFinish:"\u5B8C\u6210\u5E76\u5F00\u59CB",onboardingSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",onboardingCancelReturn:"\u8FD4\u56DE\u8BBE\u7F6E",onboardingSaveError:"\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",scopeAppCenterOnly:"\u4EC5 APP \u4E2D\u5FC3\u4F1A\u8BDD",scopeAllSessions:"\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",pluginScopePtcTitle:"Better PTC\uFF08\u7B49\u5F85\u671F\u95F4\u6682\u505C\u8BA1\u65F6\uFF09",pluginScopePtcDesc:"\u5728\u7B49\u5F85\u4F60\u56DE\u7B54\u95EE\u9898\u6216\u5BA1\u67E5\u65B9\u6848\u671F\u95F4\u81EA\u52A8\u6682\u505C PTC 60 \u79D2\u5012\u8BA1\u65F6\uFF0C\u907F\u514D\u957F\u4EFB\u52A1\u88AB\u610F\u5916\u8D85\u65F6\u4E2D\u65AD\u3002",pluginScopePtcStandardLabel:"\u666E\u901A PTC",pluginScopePtcStandardStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcStandardStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 60s \u8017\u5C3D",pluginScopePtcStandardResult:"\u8D85\u65F6\u4E2D\u65AD",pluginScopePtcBetterLabel:"Better PTC",pluginScopePtcBetterStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcBetterStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6",pluginScopePtcBetterResult:"\u6062\u590D\u5E76\u5B8C\u6210",pluginScopeAskTitle:"Better Ask\uFF08\u53EF\u89C6\u5316\u8349\u56FE\u63D0\u95EE\uFF09",pluginScopeAskDesc:"\u652F\u6301\u4EA4\u4E92\u5F0F\u754C\u9762\u8349\u56FE\u9884\u89C8\u3001\u5E76\u6392\u65B9\u6848\u5BF9\u6BD4\u4E0E\u66F4\u6E05\u6670\u7684\u63D0\u95EE\u5361\u7247\uFF0C\u70B9\u51FB\u4E0B\u65B9\u6807\u7B7E\u53EF\u76F4\u63A5\u4F53\u9A8C\u3002",pluginScopeAskPreviewBadge:"\u53EF\u4EA4\u4E92\u793A\u4F8B",pluginScopeAskPreviewTimer:"\u8BA1\u65F6\u5DF2\u6682\u505C",pluginScopeAskPreviewQ:"\u4F60\u66F4\u504F\u597D\u54EA\u79CD\u5DE5\u4F5C\u533A\u5E03\u5C40\uFF1F",pluginScopeAskTabA:"\u65B9\u6848 A \xB7 \u7D27\u51D1\u5206\u680F",pluginScopeAskTabB:"\u65B9\u6848 B \xB7 \u5361\u7247\u7F51\u683C",pluginScopeAskPreviewNoteA:"\u5DE6\u4FA7\u5927\u7EB2\u6811 + \u53F3\u4FA7\u4E13\u6CE8\u7F16\u8F91\u533A",pluginScopeAskPreviewNoteB:"\u53CC\u680F\u6982\u89C8\u5361\u7247 + \u5FEB\u901F\u7B5B\u9009\u9876\u680F",pluginScopeGenuiTitle:"GenUI\uFF08@changfenhuang/dsh-genui\uFF09",pluginScopeGenuiDesc:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E\u5B98\u65B9 GenUI \u6E32\u67D3\u80FD\u529B\uFF0C\u5728\u6240\u6709 DSH \u5BF9\u8BDD\u4E0E\u5185\u7F6E\u5E94\u7528\u4E2D\u652F\u6301\u4EA4\u4E92\u5F0F\u56FE\u8868\u3001Mermaid \u6D41\u7A0B\u56FE\u3001ECharts \u4E0E 3D \u89C6\u56FE\uFF1B\u53EF\u5728 DSH \u539F\u751F\u8BBE\u7F6E\u4E2D\u7BA1\u7406\u3002",pluginScopeGenuiBadge:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E",pluginScopeGenuiTagCharts:"ECharts \u56FE\u8868",pluginScopeGenuiTagMermaid:"Mermaid \u6D41\u7A0B\u56FE",pluginScopeGenuiTag3d:"3D / \u4EA4\u4E92\u89C6\u56FE",pluginScopeSaved:"\u5DF2\u66F4\u65B0\u63D2\u4EF6\u80FD\u529B\u8303\u56F4\uFF0C\u7ACB\u5373\u751F\u6548\u3002",pluginScopeSaveError:"\u66F4\u65B0\u63D2\u4EF6\u8303\u56F4\u5931\u8D25\uFF1A{error}",continue:"\u7EE7\u7EED",searchPlaceholder:"\u641C\u7D22\u5E94\u7528\u2026",searchEmptyTitle:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5E94\u7528",searchEmptyClear:"\u6E05\u7A7A\u641C\u7D22",installApp:"\u5B89\u88C5",installExternalApp:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",newAppShort:"\u65B0\u5EFA",newApp:"\u65B0\u5EFA\u5E94\u7528",settingsTitle:"\u8BBE\u7F6E\u4E2D\u5FC3",back:"\u8FD4\u56DE",backToList:"APP \u4E2D\u5FC3",refresh:"\u5237\u65B0",loadingApps:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026",myAppsSectionHeading:"\u6211\u7684\u5E94\u7528",displayModeLabel:"\u5C55\u793A\u5F62\u6001",displayMode_sidebar:"\u4EC5\u4FA7\u8FB9\u680F",displayMode_app:"\u4EC5\u72EC\u7ACB APP",displayMode_both:"\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",displayMode_floating:"\u60AC\u6D6E\u7A97 / \u5FEB\u6377\u952E",displayModeShort_sidebar:"\u4FA7\u8FB9\u680F",displayModeShort_app:"\u72EC\u7ACB APP",displayModeShort_both:"\u4FA7\u8FB9\u680F \xB7 APP",displayModeShort_floating:"\u60AC\u6D6E\u7A97",displayModeDesc_sidebar:"\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u4E2D\u5373\u5F00\u5373\u7528\uFF0C\u4E0D\u989D\u5916\u5360\u7528\u5E94\u7528\u7A0B\u5E8F\u76EE\u5F55",displayModeDesc_app:"\u6253\u5305\u5B89\u88C5\u5230 ~/Applications\uFF0C\u652F\u6301 Dock\u3001\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",displayModeDesc_both:"\u540C\u65F6\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u5E76\u5B89\u88C5\u72EC\u7ACB macOS \u5E94\u7528\u5305",displayModeDesc_floating:"\u5E38\u9A7B\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u8F7B\u91CF\u5316\u60AC\u6D6E\u7A97\uFF0C\u65E0\u9700\u4E3B\u754C\u9762\u6216\u72EC\u7ACB\u5E94\u7528\u5305",displayModeNoMainViewHint:"\u6B64\u5E94\u7528\u4E3A\u83DC\u5355\u680F/\u60AC\u6D6E\u7A97\u4E13\u7528\u5F62\u6001\uFF0C\u4EC5\u652F\u6301\u4F5C\u4E3A\u72EC\u7ACB APP \u8FD0\u884C\u3002",displayModeFloatingHint:"\u6B64\u5E94\u7528\u4E3A\u5168\u5C40\u60AC\u6D6E\u7A97 / \u5FEB\u6377\u952E\u5F62\u6001\uFF0C\u6309\u5FEB\u6377\u952E\u6216\u70B9\u51FB\u300C\u547C\u51FA\u300D\u5373\u53EF\u968F\u53EB\u968F\u5230\u3002",summonApp:"\u547C\u51FA",summonFloatingApp:"\u547C\u51FA\u60AC\u6D6E\u7A97",summonSuccess:"\u5DF2\u547C\u51FA\u300C{name}\u300D\u60AC\u6D6E\u7A97\u3002",summonError:"\u547C\u51FA\u60AC\u6D6E\u7A97\u5931\u8D25\uFF1A{error}",openInSidebar:"\u4FA7\u8FB9\u680F\u6253\u5F00",openStandaloneApp:"\u72EC\u7ACB APP \u6253\u5F00",openStandaloneShort:"\u72EC\u7ACB\u6253\u5F00",switchToBothAndOpen:"\u4EE5\u72EC\u7ACB APP \u6253\u5F00",switchingToApp:"\u6B63\u5728\u6253\u5305\u72EC\u7ACB APP\u2026",embeddedReload:"\u5237\u65B0\u9875\u9762",embeddedQuickEdit:"\u5FEB\u6377\u4FEE\u6539",embeddedQuickEditDrawerTitle:"\u5FEB\u6377\u4FEE\u6539\u8FDB\u5C55",embeddedQuickEditResizeHandle:"\u62D6\u62FD\u8C03\u6574\u5FEB\u6377\u4FEE\u6539\u62BD\u5C49\u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09",embeddedQuickEditPopout:"\u5728\u6784\u5EFA\u89C6\u56FE\u6253\u5F00",embeddedQuickEditDoneReloaded:"\u4FEE\u6539\u5DF2\u5B8C\u6210\uFF0C\u9875\u9762\u5DF2\u81EA\u52A8\u5237\u65B0\u3002",embeddedFloatingOpen:"\u547C\u51FA\u60AC\u6D6E\u7A97",embeddedFloatingOpened:"\u5DF2\u547C\u51FA\u60AC\u6D6E\u7A97\u3002",embeddedFloatingError:"\u65E0\u6CD5\u547C\u51FA\u60AC\u6D6E\u7A97\uFF1A{error}",embeddedSettings:"\u5E94\u7528\u8BBE\u7F6E",embeddedUnavailableTitle:"\u5E94\u7528\u89C6\u56FE\u6682\u4E0D\u53EF\u7528",embeddedUnavailableDesc:"\u672C\u5730\u5E95\u5EA7\u6865\u63A5\u5C1A\u672A\u5C31\u7EEA\u6216\u8BE5\u5E94\u7528\u7F3A\u5C11\u4E3B\u9875\u9762\u5165\u53E3\u3002",embeddedOpenTroubleshoot:"\u524D\u5F80\u81EA\u52A8\u6392\u969C",builtinSectionHeading:"\u5185\u7F6E\u63A8\u8350\u5E94\u7528",builtinSectionSubtitle:"\u5F00\u7BB1\u5373\u7528\uFF0C\u4E00\u952E\u56FA\u5B9A\u5230 DSH \u5DE6\u4FA7\u680F\u6216\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",builtinInstalledBadge:"\u5DF2\u5B89\u88C5",builtinUpdateBadge:"\u6709\u65B0\u7248\u672C",builtinInstallNow:"\u4E00\u952E\u5B89\u88C5",builtinInstalling:"\u5B89\u88C5\u4E2D\u2026",builtinInstallModalTitle:"\u9009\u62E9\u5B89\u88C5\u65B9\u5F0F",builtinInstallModalSubtitle:"\u9009\u62E9\u300C{name}\u300D\u5728 DSH \u4E2D\u7684\u5C55\u793A\u5F62\u6001\uFF0C\u5B89\u88C5\u540E\u968F\u65F6\u53EF\u5728\u7F16\u8F91\u4E2D\u4FEE\u6539\u3002",builtinInstallModeSidebarTitle:"\u4EC5\u4FA7\u8FB9\u680F\uFF08\u63A8\u8350\uFF09",builtinInstallModeSidebarDesc:"\u878D\u5165 DSH \u5DE6\u4FA7\u680F\uFF0C\u5373\u88C5\u5373\u7528",builtinInstallModeBothTitle:"\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",builtinInstallModeBothDesc:"\u4FA7\u680F\u5373\u5F00\uFF0C\u540C\u65F6\u5B89\u88C5\u5230 ~/Applications",builtinInstallModeAppTitle:"\u4EC5\u72EC\u7ACB APP",builtinInstallModeAppDesc:"\u4EC5\u6253\u5305\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",builtinInstallConfirmAction:"\u786E\u8BA4\u5B89\u88C5",builtinUpdateNow:"\u66F4\u65B0\u81F3 v{version}",builtinUpdating:"\u66F4\u65B0\u4E2D\u2026",builtinInstallSuccess:"\u5DF2\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u300C{name}\u300D\u3002",builtinUpdateSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3\u6700\u65B0\u7248\u672C\u3002",builtinInstallError:"\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u5931\u8D25\uFF1A{error}",builtinPreviewKnowledgeBadge:"\u6587\u6863 \xB7 \u77E5\u8BC6\u5E93",builtinPreviewKnowledgeExport:"DOCX / PPTX",builtinPreviewPaperBadge:"PDF \xB7 arXiv",builtinPreviewPaperAsk:"AI \u7CBE\u8BFB",builtinPreviewLiveIslandBadge:"3 \u9879\u8FD0\u884C\u4E2D",builtinPreviewLiveIslandCmd:"\u5411 DSH \u53D1\u9001\u5FEB\u6377\u6307\u4EE4\u2026",builtinPreviewSnapAction1:"\u5165\u968F\u8BB0",builtinPreviewSnapAction2:"\u98DE\u4E66\u4EFB\u52A1",builtinPreviewSnapPrompt:"\u4E00\u53E5\u8BDD\u5904\u7406\u622A\u56FE\u2026",builtinPreviewFlowSchedule:"\u6BCF\u65E5 09:00",builtinPreviewFlowCua:"CUA \u8FD0\u884C\u4E2D",builtinPreviewFlowSave:"\u5F52\u6863",builtinPreviewRehearsalSlide:"\u7B2C 4 \u9875",installModalTitle:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",installTabGithub:"GitHub",installTabNpm:"npm",installTabArchive:"\u538B\u7F29\u5305",installTabLocal:"\u672C\u5730\u8DEF\u5F84",installGithubPlaceholder:"owner/repo \u6216 https://github.com/owner/repo",installGithubRefLabel:"\u5206\u652F / \u6807\u7B7E\uFF08\u53EF\u9009\uFF09",installGithubRefPlaceholder:"\u5982 main \u6216 v1.0.0",installGithubSubpathLabel:"\u5B50\u76EE\u5F55\uFF08\u53EF\u9009\uFF09",installGithubSubpathPlaceholder:"\u5982 apps/my-tool",installNpmPlaceholder:"\u5305\u540D\u6216\u5305\u540D@\u7248\u672C\uFF0C\u5982 @org/dsh-tool@latest",installArchivePlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u672C\u5730 .zip / .tar.gz / .tgz \u6587\u4EF6\u8DEF\u5F84",installLocalPlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u5305\u542B app.json \u7684\u672C\u5730\u6587\u4EF6\u5939\u8DEF\u5F84",installBrowseFile:"\u9009\u62E9\u6587\u4EF6\u2026",installBrowseFolder:"\u9009\u62E9\u6587\u4EF6\u5939\u2026",installInspectAction:"\u89E3\u6790\u5E76\u9884\u89C8",installInspecting:"\u6B63\u5728\u89E3\u6790\u6765\u6E90\u2026",installInspectError:"\u89E3\u6790\u6765\u6E90\u5931\u8D25\uFF1A{error}",installLocationRequired:"\u8BF7\u5148\u8F93\u5165\u6216\u9009\u62E9\u5B89\u88C5\u6765\u6E90\u8DEF\u5F84\u3002",installCandidatesTitle:"\u68C0\u6D4B\u5230\u591A\u4E2A\u5E94\u7528\uFF0C\u8BF7\u9009\u62E9\u8981\u5B89\u88C5\u7684\u4E00\u9879",installCustomNameLabel:"\u81EA\u5B9A\u4E49\u5E94\u7528\u540D\u79F0\uFF08\u53EF\u9009\uFF09",installCustomNamePlaceholder:"\u7559\u7A7A\u5219\u4F7F\u7528\u9ED8\u8BA4\u540D\u79F0",installOverwriteLabel:"\u5DF2\u5B58\u5728\u540C ID \u5E94\u7528\uFF0C\u8986\u76D6\u66F4\u65B0\u5B89\u88C5",installConfirmAction:"\u786E\u8BA4\u5B89\u88C5",installConfirming:"\u6B63\u5728\u5B89\u88C5\u2026",installConfirmError:"\u5B89\u88C5\u5931\u8D25\uFF1A{error}",installSuccessTitle:"\u5DF2\u5B89\u88C5\u300C{name}\u300D",installSuccessDesc:"\u5E94\u7528\u5DF2\u5C31\u7EEA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002",installOpenNow:"\u7ACB\u5373\u6253\u5F00",installBackToSource:"\u66F4\u6362\u6765\u6E90",installSourceKind_github:"GitHub",installSourceKind_npm:"npm",installSourceKind_archive:"\u538B\u7F29\u5305",installSourceKind_local:"\u672C\u5730\u76EE\u5F55",installSourceKind_builtin:"\u5185\u7F6E\u5E94\u7528",installSourceKind_created:"\u672C\u5730\u521B\u5EFA",editAppAction:"\u7F16\u8F91",editModalTitle:"\u7F16\u8F91\u5E94\u7528\u4FE1\u606F",editNameLabel:"\u5E94\u7528\u540D\u79F0",editNamePlaceholder:"\u8F93\u5165\u5E94\u7528\u663E\u793A\u540D\u79F0",editDescLabel:"\u5E94\u7528\u7B80\u4ECB",editDescPlaceholder:"\u7B80\u77ED\u63CF\u8FF0\u8FD9\u4E2A\u5E94\u7528\u7684\u7528\u9014\u2026",editIconLabel:"\u5E94\u7528\u56FE\u6807",editIconTabTemplate:"\u5185\u7F6E\u56FE\u6807\u6A21\u677F",editIconTabUpload:"\u4E0A\u4F20\u672C\u5730\u56FE\u7247",editIconUploadAction:"\u9009\u62E9 SVG / PNG \u56FE\u7247",editIconUploadHint:"\u652F\u6301 SVG\u3001PNG\u3001WebP\uFF08\u6700\u5927 2 MB\uFF09\uFF0C\u5EFA\u8BAE\u65B9\u5F62\u56FE\u6807",editIconTooLarge:"\u56FE\u6807\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 2 MB\u3002",editIconInvalidType:"\u4EC5\u652F\u6301 SVG\u3001PNG\u3001JPEG \u6216 WebP \u683C\u5F0F\u56FE\u7247\u3002",editIconReset:"\u6062\u590D\u539F\u56FE\u6807",editSaveAction:"\u4FDD\u5B58\u66F4\u6539",editSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",editSaveSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u5E94\u7528\u4FE1\u606F\u3002",editSaveError:"\u4FDD\u5B58\u5E94\u7528\u4FE1\u606F\u5931\u8D25\uFF1A{error}",editNameRequired:"\u5E94\u7528\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A\u3002",checkUpdateAction:"\u68C0\u67E5\u66F4\u65B0",checkingUpdate:"\u68C0\u67E5\u4E2D\u2026",updateNowAction:"\u7ACB\u5373\u66F4\u65B0",updatingApp:"\u6B63\u5728\u66F4\u65B0\u2026",updateAvailableNotice:"\u53D1\u73B0\u65B0\u7248\u672C v{latest}\uFF08\u5F53\u524D v{current}\uFF09",updateUpToDateNotice:"\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08v{current}\uFF09\u3002",updateSuccessNotice:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3 v{version}\u3002",updateErrorNotice:"\u66F4\u65B0\u5931\u8D25\uFF1A{error}",emptyStudioHeading:"\u60F3\u7ED9\u4F60\u7684 Mac \u505A\u4E2A\u4EC0\u4E48\u5C0F\u5E94\u7528\uFF1F",emptyStudioSubtitle:"\u8BF4\u51FA\u4F60\u7684\u60F3\u6CD5\uFF0C\u5148\u770B\u754C\u9762\u8349\u56FE\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",emptyStudioPlaceholder:"\u4F8B\u5982\uFF1A\u6309 \u2325 Space \u5524\u51FA\u4E00\u4E2A\u684C\u9762\u5C0F\u6D6E\u7A97\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5E2E\u6211\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\u5E76\u8BFB\u51FA\u6765\u2026",emptyStudioSubmit:"\u5F00\u59CB\u8BBE\u8BA1",emptyStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",starterSectionHeading:"\u6216\u8005\u76F4\u63A5\u4ECE\u4E00\u4E2A\u5E38\u89C1\u5F62\u6001\u5F00\u59CB",starterUseAction:"\u7528\u6B64\u7075\u611F \u2192",starterVoiceName:"\u968F\u8EAB\u542C\u8BB0",starterVoiceForm:"\u60AC\u6D6E\u7A97 \xB7 \u2325Space",starterVoiceDesc:"\u6309\u4F4F\u5FEB\u6377\u952E\u968F\u65F6\u53E3\u8FF0\u63D0\u95EE\uFF0C\u81EA\u52A8\u8BFB\u51FA\u56DE\u7B54\u5E76\u6574\u7406\u8981\u70B9",starterVoicePrompt:"\u505A\u4E00\u4E2A\u6309 \u2325 Space \u5524\u51FA\u7684\u684C\u9762\u60AC\u6D6E\u7A97\u5E94\u7528\u300C\u968F\u8EAB\u542C\u8BB0\u300D\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5411 DSH \u63D0\u95EE\u6216\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\uFF0C\u5E76\u81EA\u52A8\u7528\u8BED\u97F3\u8BFB\u51FA\u56DE\u7B54\u4E0E\u6574\u7406\u8981\u70B9",starterVoicePreviewHint:"\u5E2E\u6211\u603B\u7ED3\u521A\u624D\u526A\u8D34\u677F\u2026",starterMorningName:"\u6668\u95F4\u64AD\u62A5",starterMorningForm:"\u83DC\u5355\u680F \xB7 \u6BCF\u65E5 09:00",starterMorningDesc:"\u6BCF\u5929 09:00 \u81EA\u52A8\u6C47\u603B\u65E5\u5386\u4E0E\u5F85\u529E\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5373\u53EF\u8FFD\u95EE",starterMorningPrompt:"\u505A\u4E00\u4E2A\u5E38\u9A7B\u83DC\u5355\u680F\u7684\u5E94\u7528\u300C\u6668\u95F4\u64AD\u62A5\u300D\uFF0C\u6BCF\u5929 09:00 \u5B9A\u65F6\u6C47\u603B\u4ECA\u65E5\u91CD\u70B9\u4E0E\u5F85\u529E\uFF0C\u652F\u6301\u4E00\u952E\u8BED\u97F3\u64AD\u62A5\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5F39\u7A97\u53EF\u76F4\u63A5\u7EE7\u7EED\u8FFD\u95EE",starterMorningPreviewTitle:"\u4ECA\u65E5 3 \u9879\u91CD\u70B9",starterMorningPreviewPlay:"\u25B6 \u64AD\u62A5",starterTidyName:"\u684C\u9762\u7406\u8D27\u5458",starterTidyForm:"\u72EC\u7ACB\u7A97\u53E3",starterTidyDesc:"\u4E00\u952E\u8BC6\u522B\u4E0B\u8F7D\u4E0E\u622A\u56FE\u76EE\u5F55\uFF0C\u81EA\u52A8\u91CD\u547D\u540D\u5F52\u6863\u5E76\u53D1\u7CFB\u7EDF\u901A\u77E5",starterTidyPrompt:"\u505A\u4E00\u4E2A\u72EC\u7ACB\u7A97\u53E3\u5E94\u7528\u300C\u684C\u9762\u7406\u8D27\u5458\u300D\uFF0C\u4E00\u952E\u626B\u63CF\u4E0B\u8F7D\u548C\u622A\u56FE\u6587\u4EF6\u5939\uFF0C\u81EA\u52A8\u5206\u7C7B\u91CD\u547D\u540D\u5E76\u5F52\u6863\u6574\u7406\uFF0C\u5B8C\u6210\u540E\u53D1\u9001 macOS \u7CFB\u7EDF\u901A\u77E5",starterTidyPreviewStatus:"\u5DF2\u5F52\u6863 14 \u9879",starterPomoName:"\u9759\u9ED8\u756A\u8304",starterPomoForm:"\u83DC\u5355\u680F\u8BA1\u65F6\u5668",starterPomoDesc:"\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u8BA1\u65F6\u5668\uFF0C\u652F\u6301\u5FEB\u6377\u952E\u5F00\u5173\u4E0E\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPrompt:"\u505A\u4E00\u4E2A\u4E0D\u9700\u8981\u8054\u7F51\u6216 AI \u7684\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u756A\u8304\u949F\u300C\u9759\u9ED8\u756A\u8304\u300D\uFF0C\u652F\u6301\u5168\u5C40\u5FEB\u6377\u952E\u5F00\u59CB/\u6682\u505C\u300125 \u5206\u949F\u4E13\u6CE8\u5012\u8BA1\u65F6\u4E0E\u6BCF\u65E5\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPreviewCaption:"\u4E13\u6CE8\u4E2D \xB7 \u65E0\u9700 AI",activeBuildRunning:"\u6B63\u5728\u6784\u5EFA\u4E2D",activeBuildPhaseThinking:"\u6B63\u5728\u6784\u601D\u65B9\u6848",activeBuildPhaseTool:"\u6B63\u5728\u7F16\u5199\u4E0E\u9A8C\u8BC1",activeBuildPhaseSubagent:"\u540E\u53F0\u5E76\u884C\u6784\u5EFA\u4E2D",activeBuildPhaseQuestion:"\u7B49\u5F85\u4F60\u7684\u786E\u8BA4",activeBuildPhaseApproval:"\u7B49\u5F85\u4F60\u7684\u5BA1\u6279",activeBuildReturn:"\u8FD4\u56DE\u6784\u5EFA\u89C6\u56FE \u2192",formFactor_window:"\u72EC\u7ACB\u7A97\u53E3",formFactor_floating:"\u60AC\u6D6E\u7A97",formFactor_tray:"\u83DC\u5355\u680F",openApp:"\u6253\u5F00",focusApp:"\u5207\u5230\u524D\u53F0",openingApp:"\u6B63\u5728\u6253\u5F00\u2026",quitApp:"\u9000\u51FA",quittingApp:"\u6B63\u5728\u9000\u51FA\u2026",quitSuccess:"\u5DF2\u9000\u51FA\u300C{name}\u300D\u3002",quitError:"\u9000\u51FA\u5E94\u7528\u5931\u8D25\uFF1A{error}",runningBadge:"\u8FD0\u884C\u4E2D",chatModify:"\u5BF9\u8BDD\u4FEE\u6539",continueChatModify:"\u7EE7\u7EED\u5BF9\u8BDD\u4FEE\u6539",packagedBadge:"\u5DF2\u5B89\u88C5",draftBadge:"\u8349\u7A3F",noDescription:"\u6682\u65E0\u5E94\u7528\u8BF4\u660E",launchSuccess:"\u5DF2\u6253\u5F00\u300C{name}\u300D\u3002",launchError:"\u6253\u5F00\u5E94\u7528\u5931\u8D25\uFF1A{error}",repackSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5230 {path}\u3002",repackError:"\u91CD\u65B0\u6253\u5305\u5931\u8D25\uFF1A{error}",deleteSuccess:"\u5DF2\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\u3002",deleteError:"\u5378\u8F7D\u5220\u9664\u5931\u8D25\uFF1A{error}",cap_agent:"\u667A\u80FD\u5BF9\u8BDD",cap_stt:"\u8BED\u97F3\u8F93\u5165",cap_tts:"\u8BED\u97F3\u6717\u8BFB",cap_cua:"\u684C\u9762\u64CD\u63A7",cap_schedule:"\u5B9A\u65F6\u8FD0\u884C",cap_mcp:"MCP",cap_skills:"Skills",cap_workspace:"\u5DE5\u4F5C\u533A",approvalBannerTitle:"\u684C\u9762\u64CD\u63A7\u786E\u8BA4",approvalPendingCount:"{count} \u9879\u5F85\u786E\u8BA4",approvalHighRisk:"\u9AD8\u98CE\u9669",approvalFromApp:"\u6765\u81EA {name}",approvalAllowOnce:"\u5141\u8BB8\u672C\u6B21",approvalAllowAlways:"\u59CB\u7EC8\u5141\u8BB8",approvalDeny:"\u62D2\u7EDD",approvalResolved:"\u5DF2\u63D0\u4EA4\u5BA1\u6279\u7ED3\u679C\u3002",approvalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",settingsSectionMode:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",settingsSectionAppModels:"\u5168\u5C40 APP \u6A21\u578B\u4E0E API",settingsSectionPlugins:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",settingsSectionHelper:"\u6743\u9650\u4E0E Helper \u72B6\u6001",settingsSectionHotkeys:"\u5168\u5C40\u5FEB\u6377\u952E",settingsSectionVoice:"\u8BED\u97F3\u4E0E\u6717\u8BFB",settingsSectionStorage:"\u6743\u9650\u4E0E\u672C\u5730\u76EE\u5F55",helperSectionDesc:"\u7531\u5355\u4E00\u5E38\u9A7B Helper App \u7EDF\u4E00\u6258\u7BA1\u7CFB\u7EDF\u9EA6\u514B\u98CE\u3001\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\uFF0C\u7528\u6237\u5E94\u7528\u91CD\u5EFA\u65F6\u65E0\u9700\u91CD\u590D\u6388\u6743\u3002",helperStatusTitle:"DSH App Center Helper",helperStatusRunning:"\u8FD0\u884C\u4E2D \xB7 PID {pid}",helperStatusInstalledStopped:"\u5DF2\u5B89\u88C5 \xB7 \u672A\u8FD0\u884C",helperStatusNotInstalled:"\u672A\u5B89\u88C5",helperMicLabel:"\u9EA6\u514B\u98CE\u6743\u9650",helperScreenRecordingLabel:"\u5C4F\u5E55\u5F55\u5236\u6743\u9650",helperAccessibilityLabel:"\u8F85\u52A9\u529F\u80FD\u6743\u9650",helperPermAuthorized:"\u5DF2\u6388\u6743",helperPermDenied:"\u5DF2\u62D2\u7EDD",helperPermNotDetermined:"\u5F85\u9996\u6B21\u8BF7\u6C42",helperPermUnknown:"\u672A\u77E5",helperPermTrusted:"\u5DF2\u6388\u6743",helperPermUntrusted:"\u672A\u6388\u6743",helperPermGrantBtn:"\u524D\u5F80\u6388\u6743",helperPermOpening:"\u6B63\u5728\u6253\u5F00\u7CFB\u7EDF\u8BBE\u7F6E\u2026",helperPermOpenError:"\u65E0\u6CD5\u6253\u5F00\u7CFB\u7EDF\u8BBE\u7F6E\uFF1A{error}",helperPermMicHint:"\u7528\u4E8E\u60AC\u6D6E\u7A97\u4E0E\u5FEB\u6377\u952E\u8BED\u97F3\u8F93\u5165",helperPermScreenHint:"\u7528\u4E8E\u5FEB\u6377\u952E\u7ACB\u5373\u622A\u5C4F\u4E0E\u6846\u9009\u622A\u5C4F",helperPermAccessibilityHint:"\u7528\u4E8E\u5212\u8BCD\u8BFB\u53D6\u9009\u4E2D\u6587\u672C\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",helperPermAllReadyDesc:"\u9EA6\u514B\u98CE\u3001\u5C4F\u5E55\u5F55\u5236\u4E0E\u8F85\u52A9\u529F\u80FD\u6743\u9650\u5747\u5DF2\u5C31\u7EEA\u3002",helperPermMissingDesc:"\u90E8\u5206\u7CFB\u7EDF\u6743\u9650\u5C1A\u672A\u5F00\u542F\uFF0C\u6309\u9700\u5728\u4E0B\u65B9\u524D\u5F80\u7CFB\u7EDF\u8BBE\u7F6E\u6388\u6743\u5373\u53EF\u3002",helperInstallStartBtn:"\u5B89\u88C5 / \u542F\u52A8 Helper",helperRestartBtn:"\u91CD\u542F Helper",helperInstalling:"\u6B63\u5728\u542F\u52A8\u2026",helperInstallDone:"Helper \u72B6\u6001\u5DF2\u66F4\u65B0\u3002",helperInstallError:"\u542F\u52A8 Helper \u5931\u8D25\uFF1A{error}",helperRefreshBtn:"\u5237\u65B0\u72B6\u6001",helperStatsSummary:"\u5DF2\u6CE8\u518C {hotkeys} \u4E2A\u5FEB\u6377\u952E \xB7 {panels} \u4E2A\u60AC\u6D6E\u7A97",settingsSectionSystemHotkeys:"\u7CFB\u7EDF\u901A\u7528\u5FEB\u6377\u952E",hotkeysSystemSectionDesc:"\u5168\u5C40\u4EFB\u610F\u754C\u9762\u53EF\u7528\uFF0C\u53EF\u8054\u52A8\u622A\u5C4F\u3001\u5212\u8BCD\u3001\u526A\u8D34\u677F\u3001\u76F4\u63A5 AI \u5904\u7406\u3001\u59D4\u6D3E DSH \u4E0E\u6240\u6709\u5DF2\u5B89\u88C5\u5E94\u7528\u3002",settingsSectionAppHotkeys:"\u5E94\u7528\u5FEB\u6377\u952E",hotkeysAppSectionDesc:"\u7ED1\u5B9A\u5230\u5177\u4F53\u5E94\u7528\u7684\u5FEB\u6377\u952E\uFF0C\u5305\u542B\u5E94\u7528\u5185\u7F6E\u5FEB\u6377\u952E\u53CA\u81EA\u5B9A\u4E49\u64CD\u4F5C\u3002",hotkeysSystemEmpty:"\u5C1A\u672A\u521B\u5EFA\u7CFB\u7EDF\u901A\u7528\u5FEB\u6377\u952E\uFF0C\u70B9\u51FB\u4E0B\u65B9\u4E00\u952E\u7528\u81EA\u7136\u8BED\u8A00\u521B\u5EFA\u3002",hotkeysSystemAddBtn:"\u65B0\u5EFA\u7CFB\u7EDF\u5FEB\u6377\u952E",hotkeysAppAddBtn:"\u65B0\u5EFA\u5E94\u7528\u5FEB\u6377\u952E",hotkeysScopeSystemBadge:"\u7CFB\u7EDF\u901A\u7528",hotkeysSectionDesc:"\u6240\u6709\u5E94\u7528\u5171\u4EAB\u7EDF\u4E00\u5FEB\u6377\u952E\u6CE8\u518C\u8868\uFF0C\u51B2\u7A81\u81EA\u52A8\u63D0\u793A\uFF0C\u4FEE\u6539\u540E\u5373\u65F6\u540C\u6B65\u5230 Helper\u3002",hotkeysEmpty:"\u5F53\u524D\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAppEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAction_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysAction_focusApp:"\u6253\u5F00 / \u805A\u7126\u5E94\u7528",hotkeysAction_workflow:"\u667A\u80FD\u7EC4\u5408\u6D41\u7A0B",hotkeysAction_custom:"\u81EA\u5B9A\u4E49\u52A8\u4F5C",hotkeysRecordPrompt:"\u6309\u4E0B\u7EC4\u5408\u952E\u2026",hotkeysRecordClickHint:"\u70B9\u51FB\u5F55\u5236\u5FEB\u6377\u952E\uFF08\u9700\u542B \u2318/\u2325/\u2303\uFF09",hotkeysRecordCancel:"Esc \u53D6\u6D88",hotkeysConflictBadge:"\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysConflictWithBinding:"\u4E0E\u300C{name}\u300D\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysConflictWithSystem:"\u4E0E macOS \u7CFB\u7EDF\u5FEB\u6377\u952E\u51B2\u7A81\uFF08{reason}\uFF09",hotkeysConflictUseSuggested:"\u4F7F\u7528\u63A8\u8350\u7EC4\u5408 ({shortcut})",hotkeysBuiltinBadge:"\u5185\u7F6E",hotkeysResetDefault:"\u6062\u590D\u9ED8\u8BA4",hotkeysTestRun:"\u8BD5\u8FD0\u884C",hotkeysTestRunning:"\u6B63\u5728\u8BD5\u8FD0\u884C\u2026",hotkeysTestTriggered:"\u5DF2\u89E6\u53D1\u8BD5\u8FD0\u884C\u300C{name}\u300D\u3002",hotkeysTestError:"\u8BD5\u8FD0\u884C\u5931\u8D25\uFF1A{error}",hotkeysEdit:"\u7F16\u8F91\u5FEB\u6377\u952E",hotkeysAddForApp:"\u6DFB\u52A0\u5FEB\u6377\u952E",hotkeysRemove:"\u79FB\u9664\u5FEB\u6377\u952E",hotkeysSaved:"\u5DF2\u66F4\u65B0\u5FEB\u6377\u952E\u914D\u7F6E\u3002",hotkeysCreated:"\u5DF2\u521B\u5EFA\u5FEB\u6377\u952E\u300C{name}\u300D\u3002",hotkeysRemoved:"\u5DF2\u79FB\u9664\u5FEB\u6377\u952E\u3002",hotkeysError:"\u66F4\u65B0\u5FEB\u6377\u952E\u5931\u8D25\uFF1A{error}",hotkeysEnableAria:"\u542F\u7528\u6216\u7981\u7528\u5FEB\u6377\u952E",hotkeysDetailSection:"\u5168\u5C40\u5FEB\u6377\u952E",hotkeysComposerTitleAddSystem:"\u65B0\u5EFA\u7CFB\u7EDF\u901A\u7528\u5FEB\u6377\u952E",hotkeysComposerTitleAdd:"\u6DFB\u52A0\u5168\u5C40\u5FEB\u6377\u952E",hotkeysComposerTitleEdit:"\u7F16\u8F91\u5FEB\u6377\u952E",hotkeysComposerTabAi:"\u5BF9\u8BDD\u63CF\u8FF0\u64CD\u4F5C",hotkeysComposerTabManual:"\u624B\u52A8\u914D\u7F6E",hotkeysComposerAppLabel:"\u6240\u5C5E\u5E94\u7528",hotkeysComposerAiLabel:"\u6309\u4E0B\u5FEB\u6377\u952E\u65F6\u505A\u4EC0\u4E48\uFF1F",hotkeysComposerAiPlaceholder:"\u76F4\u63A5\u7528\u4E00\u53E5\u8BDD\u63CF\u8FF0\u60F3\u505A\u7684\u4E8B\uFF0C\u4F8B\u5982\uFF1A\u6846\u9009\u622A\u5C4F\u53D1\u7ED9 AI \u89E3\u7B54\uFF0C\u6216\u5212\u8BCD\u7FFB\u8BD1\u6210\u4E2D\u6587\u2026",hotkeysComposerAiAppPlaceholder:"\u63CF\u8FF0\u6309\u4E0B\u5FEB\u6377\u952E\u8981\u505A\u4EC0\u4E48\uFF0C\u4F8B\u5982\uFF1A\u8BFB\u53D6\u526A\u8D34\u677F\u5E76\u641C\u7D22\u76F8\u5173\u7B14\u8BB0\u2026",hotkeysComposerCreateBtn:"\u521B\u5EFA\u5FEB\u6377\u952E",hotkeysComposerCreating:"AI \u6B63\u5728\u751F\u6210\u65B9\u6848\u2026",hotkeysComposerOrManual:"\u6216\u624B\u52A8\u914D\u7F6E \u2192",hotkeysComposerBackToQuick:"\u2190 \u8FD4\u56DE\u4E00\u53E5\u8BDD\u521B\u5EFA",hotkeysComposerEditAiTitle:"\u4E00\u53E5\u8BDD\u8BA9 AI \u4FEE\u6539\u65B9\u6848",hotkeysComposerEditAiPlaceholder:"\u4F8B\u5982\uFF1A\u6539\u6210\u6846\u9009\u622A\u5C4F\u5E76\u81EA\u52A8\u590D\u5236\u7ED3\u679C\uFF0C\u6216\u6539\u6210\u4EA4\u7ED9 DSH \u6DF1\u5EA6\u6392\u67E5\u2026",hotkeysComposerEditAiApply:"AI \u66F4\u65B0\u65B9\u6848",hotkeysComposerEditAiUpdating:"\u6B63\u5728\u66F4\u65B0\u65B9\u6848\u2026",hotkeysComposerEditAiUpdated:"\u5DF2\u6839\u636E\u6307\u4EE4\u66F4\u65B0\u65B9\u6848\uFF0C\u786E\u8BA4\u65E0\u8BEF\u540E\u70B9\u51FB\u4FDD\u5B58\u3002",hotkeysComposerAdvancedToggle:"\u9AD8\u7EA7\u624B\u52A8\u7F16\u8F91",hotkeysComposerAdvancedHint:"\u624B\u52A8\u8C03\u6574\u540D\u79F0\u3001\u9884\u91C7\u96C6\u8F93\u5165\u6E90\u3001\u52A8\u4F5C\u7C7B\u578B\u4E0E\u6BCF\u4E00\u6B65\u6267\u884C\u53C2\u6570",hotkeysComposerInputsLabel:"\u9884\u91C7\u96C6\u8F93\u5165\uFF08\u53EF\u591A\u9009\uFF0C\u4E0D\u9009\u5219\u7531 AI \u81EA\u52A8\u5224\u65AD\uFF09",hotkeysComposerInputsAutoHint:"\u672A\u52FE\u9009\uFF0CAI \u5C06\u81EA\u52A8\u5224\u65AD\u6240\u9700\u8F93\u5165",hotkeysComposerInputsSelectedCount:"\u5DF2\u9009 {count} \u9879\u8F93\u5165",hotkeysInput_prompt:"\u6D6E\u7A97\u8F93\u5165\u6846",hotkeysInputHint_prompt:"\u6309\u4E0B\u5FEB\u6377\u952E\u5F39\u51FA Spotlight \u8F93\u5165\u6846\u4F9B\u8865\u5145\u95EE\u9898",hotkeysInput_screenshotScreen:"\u7ACB\u5373\u622A\u5C4F",hotkeysInputHint_screenshotScreen:"\u9759\u9ED8\u622A\u53D6\u9F20\u6807\u6240\u5728\u5B8C\u6574\u5C4F\u5E55\u753B\u9762",hotkeysInput_screenshotRegion:"\u6846\u9009\u622A\u5C4F",hotkeysInputHint_screenshotRegion:"\u62C9\u6846\u622A\u53D6\u5C4F\u5E55\u5C40\u90E8\u533A\u57DF\u4F5C\u4E3A\u4E0A\u4E0B\u6587",hotkeysInput_clipboard:"\u8BFB\u526A\u8D34\u677F",hotkeysInputHint_clipboard:"\u81EA\u52A8\u8BFB\u53D6\u5F53\u524D\u526A\u8D34\u677F\u4E2D\u7684\u6587\u672C\u3001\u56FE\u7247\u6216\u6587\u4EF6",hotkeysInput_selection:"\u9009\u4E2D\u6587\u672C",hotkeysInputHint_selection:"\u83B7\u53D6\u5F53\u524D\u805A\u7126\u5E94\u7528\u7684\u5212\u8BCD\u9009\u4E2D\u6587\u672C\uFF08\u4E0D\u7834\u574F\u526A\u8D34\u677F\uFF09",hotkeysInput_voice:"\u7EAF\u8BED\u97F3",hotkeysInputHint_voice:"\u5F39\u51FA\u6D6E\u7A97\u5E76\u7ACB\u5373\u5F00\u59CB\u8BED\u97F3\u5F55\u97F3\u8F6C\u5199",hotkeysInspireSystem1:"\u5212\u8BCD\u7FFB\u8BD1\u6210\u4E2D\u6587",hotkeysInspireSystem2:"\u6846\u9009\u622A\u5C4F\u95EE AI",hotkeysInspireSystem3:"\u622A\u5F53\u524D\u5C4F\u5E55\u4EA4\u7ED9 DSH \u6392\u67E5",hotkeysInspireSystem4:"\u603B\u7ED3\u526A\u8D34\u677F\u8981\u70B9",hotkeysStepKind_aiPrompt:"AI \u5904\u7406",hotkeysStepKind_appCapability:"\u5E94\u7528\u529F\u80FD",hotkeysStepKind_delegateDsh:"\u59D4\u6D3E DSH",hotkeysStepKind_clipboardWrite:"\u5199\u5165\u526A\u8D34\u677F",hotkeysStepKind_openApp:"\u6253\u5F00\u5E94\u7528",hotkeysStepKind_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysStepAddKindLabel:"\u6B65\u9AA4\u7C7B\u578B",hotkeysStepPromptLabel:"\u63D0\u793A\u8BCD\u6A21\u677F",hotkeysStepPromptPlaceholder:`\u4F8B\u5982\uFF1A\u5C06\u4EE5\u4E0B\u5185\u5BB9\u7FFB\u8BD1\u6210\u6D41\u7545\u4E2D\u6587\uFF1A
{{input.selection}}`,hotkeysStepSystemPromptLabel:"\u7CFB\u7EDF\u63D0\u793A\u8BCD\uFF08\u53EF\u9009\uFF09",hotkeysStepSystemPromptPlaceholder:"\u53EF\u9009\u89D2\u8272\u6216\u8F93\u51FA\u683C\u5F0F\u7EA6\u675F\u2026",hotkeysStepRoleLabel:"\u6A21\u578B\u6863\u4F4D",hotkeysStepRolePrimary:"\u4E3B\u6A21\u578B",hotkeysStepRoleAuxiliary:"\u8F85\u52A9\u6A21\u578B\uFF08\u66F4\u5FEB\uFF09",hotkeysStepIncludeImages:"\u9644\u5E26\u622A\u5C4F / \u526A\u8D34\u677F\u56FE\u7247",hotkeysStepShowResult:"\u5728\u6D6E\u7A97\u5C55\u793A\u6D41\u5F0F\u7ED3\u679C",hotkeysStepDelegateTitleLabel:"DSH \u4F1A\u8BDD\u6807\u9898\uFF08\u53EF\u9009\uFF09",hotkeysStepDelegateTitlePlaceholder:"\u4F8B\u5982\uFF1A\u5C4F\u5E55\u5F02\u5E38\u6392\u67E5",hotkeysStepClipboardTextLabel:"\u5199\u5165\u5185\u5BB9\u6A21\u677F",hotkeysStepClipboardTextPlaceholder:"{{prev.text}}",hotkeysStepTargetAppLabel:"\u76EE\u6807\u5E94\u7528",hotkeysStepTemplateHint:"\u53EF\u7528\u53D8\u91CF\uFF1A{{input.text}}\u3001{{input.selection}}\u3001{{input.clipboard}}\u3001{{prev.text}}",hotkeysComposerNeedPrompt:"\u8BF7\u5148\u63CF\u8FF0\u6309\u4E0B\u5FEB\u6377\u952E\u65F6\u60F3\u8981\u505A\u4EC0\u4E48\u3002",hotkeysComposerAiGenerate:"\u751F\u6210\u64CD\u4F5C\u6B65\u9AA4",hotkeysComposerAiGenerating:"\u6B63\u5728\u7F16\u6392\u6B65\u9AA4\u2026",hotkeysComposerAiExamplesLabel:"\u5FEB\u6377\u7075\u611F",hotkeysComposerAiPlanReady:"\u5DF2\u751F\u6210 {count} \u6B65\u6267\u884C\u6D41\u7A0B",hotkeysComposerAiMatchedRule:"\u89C4\u5219\u5339\u914D",hotkeysComposerAiMatchedAi:"AI \u7F16\u6392",hotkeysComposerAiTweakManual:"\u5728\u624B\u52A8\u914D\u7F6E\u4E2D\u8C03\u6574\u53C2\u6570 \u2192",hotkeysComposerAiNoCapsHint:"\u5F53\u524D\u5E94\u7528\u53CA\u5DF2\u5B89\u88C5\u5E94\u7528\u6682\u65E0\u53EF\u7EC4\u5408\u7684\u5F00\u653E\u529F\u80FD\uFF0C\u8BF7\u5207\u6362\u5230\u300C\u624B\u52A8\u914D\u7F6E\u300D\u521B\u5EFA\u6253\u5F00\u5E94\u7528\u6216\u60AC\u6D6E\u7A97\u5FEB\u6377\u952E\u3002",hotkeysComposerAiError:"\u7F16\u6392\u6B65\u9AA4\u5931\u8D25\uFF1A{error}",hotkeysComposerActionTypeLabel:"\u5FEB\u6377\u952E\u52A8\u4F5C",hotkeysComposerWorkflowStepsLabel:"\u6267\u884C\u6B65\u9AA4\uFF08\u6309\u987A\u5E8F\u4F9D\u6B21\u8C03\u7528\uFF09",hotkeysComposerWorkflowAddStep:"\u6DFB\u52A0\u6B65\u9AA4",hotkeysComposerWorkflowPickerPlaceholder:"\u9009\u62E9\u8981\u8C03\u7528\u7684\u5E94\u7528\u529F\u80FD\u2026",hotkeysComposerWorkflowGroupSelf:"\u672C\u5E94\u7528\u529F\u80FD",hotkeysComposerWorkflowGroupOther:"\u5176\u4ED6\u5E94\u7528\u529F\u80FD",hotkeysComposerWorkflowEmpty:"\u6682\u672A\u6DFB\u52A0\u6B65\u9AA4\uFF0C\u8BF7\u4ECE\u4E0A\u65B9\u9009\u62E9\u6B65\u9AA4\u7C7B\u578B\u5E76\u70B9\u51FB\u300C\u6DFB\u52A0\u6B65\u9AA4\u300D\u3002",hotkeysComposerWorkflowInputLabel:"\u8F93\u5165\u53C2\u6570\uFF08JSON\uFF0C\u53EF\u9009\uFF09",hotkeysComposerWorkflowInputPlaceholder:'{"query": "{{prev.title}}"}',hotkeysComposerWorkflowInputHint:"\u652F\u6301\u7528 {{input.text}} / {{prev.xxx}} \u5F15\u7528\u4E0A\u4E00\u6B65\u8F93\u51FA\u5B57\u6BB5",hotkeysComposerWorkflowInputInvalid:"JSON \u683C\u5F0F\u6709\u8BEF\uFF0C\u8BF7\u68C0\u67E5\u62EC\u53F7\u4E0E\u5F15\u53F7\u3002",hotkeysComposerWorkflowStepMoveUp:"\u4E0A\u79FB\u6B65\u9AA4",hotkeysComposerWorkflowStepMoveDown:"\u4E0B\u79FB\u6B65\u9AA4",hotkeysComposerWorkflowStepRemove:"\u79FB\u9664\u6B65\u9AA4",hotkeysComposerNameLabel:"\u5FEB\u6377\u65B9\u5F0F\u540D\u79F0",hotkeysComposerNamePlaceholder:"\u4F8B\u5982\uFF1A\u6846\u9009\u622A\u5C4F\u95EE AI",hotkeysComposerShortcutLabel:"\u5F55\u5165\u5FEB\u6377\u952E",hotkeysComposerShortcutEmpty:"\u70B9\u51FB\u5F55\u5165\u5FEB\u6377\u952E",hotkeysComposerSave:"\u4FDD\u5B58\u4FEE\u6539",hotkeysComposerSaving:"\u4FDD\u5B58\u4E2D\u2026",hotkeysComposerNeedShortcut:"\u8BF7\u5148\u5F55\u5165\u4E00\u4E2A\u5305\u542B \u2318 / \u2325 / \u2303 \u7684\u5FEB\u6377\u952E\u3002",hotkeysComposerNeedSteps:"\u8BF7\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u529F\u80FD\u6B65\u9AA4\uFF0C\u6216\u9009\u62E9\u5176\u4ED6\u52A8\u4F5C\u7C7B\u578B\u3002",hotkeysComposerNeedApp:"\u8BF7\u5148\u9009\u62E9\u6240\u5C5E\u5E94\u7528\u3002",hotkeysComposerExampleSingle:"\u6267\u884C\u300C{action}\u300D",hotkeysComposerExampleChain:"\u5148{first}\uFF0C\u518D{second}",settingsAppModelsHint:"\u6240\u6709\u5185\u7F6E\u4E0E\u81EA\u5EFA\u5E94\u7528\u5171\u7528\u6B64\u6A21\u578B\u4E0E\u5E76\u53D1\u914D\u7F6E\uFF0C\u5E38\u89C4\u7FFB\u8BD1\u3001\u603B\u7ED3\u4E0E\u95EE\u7B54\u8D70\u65E0\u4F1A\u8BDD\u76F4\u8FDE\uFF0C\u4E0D\u6C61\u67D3\u4F1A\u8BDD\u5217\u8868",settingsLlmConcurrencyTitle:"\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyDesc:"\u6240\u6709 APP \u7684\u76F4\u8FDE LLM API \u8BF7\u6C42\u5171\u4EAB\u6B64\u5E76\u53D1\u4E0A\u9650\uFF081\u2013100\uFF0C\u9ED8\u8BA4 20\uFF09\uFF0C\u8D85\u51FA\u90E8\u5206\u81EA\u52A8\u6392\u961F",settingsLlmConcurrencyReset:"\u6062\u590D\u9ED8\u8BA4 (20)",settingsLlmConcurrencyQueueStatus:"\u5F53\u524D\u8FD0\u884C {active} \xB7 \u6392\u961F {queued}",settingsLlmConcurrencySaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570\u4E3A {value}\u3002",settingsLlmConcurrencySaveError:"\u66F4\u65B0\u5E76\u53D1\u4E0A\u9650\u5931\u8D25\uFF1A{error}",settingsLlmConcurrencyDecrease:"\u51CF\u5C11\u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyIncrease:"\u589E\u52A0\u6700\u5927\u5E76\u53D1\u6570",settingsPrimaryModelTitle:"\u4E3B\u6A21\u578B\uFF08\u6DF1\u5EA6\u95EE\u7B54\u4E0E\u62A5\u544A\u751F\u6210\uFF09",settingsPrimaryModelDesc:"\u7528\u4E8E\u6DF1\u5EA6\u95EE\u7B54\u3001\u8BBA\u6587\u5BFC\u8BFB\u3001Word/PPT \u62A5\u544A\u64B0\u5199\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 High",settingsAuxiliaryModelTitle:"\u8F85\u52A9\u6A21\u578B\uFF08\u7FFB\u8BD1\u3001\u6458\u8981\u4E0E\u5F52\u7C7B\uFF09",settingsAuxiliaryModelDesc:"\u7528\u4E8E\u9010\u9875\u7FFB\u8BD1\u3001\u7F51\u9875\u63D0\u70BC\u3001\u81EA\u52A8\u6807\u7B7E\u7B49\u8F7B\u91CF\u9AD8\u9891\u4EFB\u52A1\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 Low",settingsModelReset:"\u6062\u590D\u9ED8\u8BA4",settingsModelDefaultTag:"\u9ED8\u8BA4",settingsModelSaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u914D\u7F6E\u3002",settingsModelResetDone:"\u5DF2\u6062\u590D\u4E3A\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\u3002",settingsModelSaveError:"\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u5931\u8D25\uFF1A{error}",settingsReopenOnboardingTitle:"\u5F00\u59CB\u6307\u5F15\u4E0E\u529F\u80FD\u4ECB\u7ECD",settingsReopenOnboardingDesc:"\u91CD\u65B0\u6253\u5F00\u53EF\u89C6\u5316\u5F15\u5BFC\uFF0C\u67E5\u770B\u534F\u4F5C\u6A21\u5F0F\u4E0E\u589E\u5F3A\u63D2\u4EF6\u8BF4\u660E",settingsReopenOnboardingBtn:"\u91CD\u65B0\u6253\u5F00\u5F00\u59CB\u6307\u5F15",settingsSttTitle:"\u8BED\u97F3\u8F93\u5165\uFF08\u6309\u4F4F\u8BF4\u8BDD\uFF09",settingsTtsTitle:"\u8BED\u97F3\u6717\u8BFB\uFF08TTS\uFF09",settingsVoiceRemote:"\u5F53\u524D\u4F7F\u7528\u8FDC\u7AEF API \xB7 {provider}",settingsVoiceLocal:"\u5F53\u524D\u4F7F\u7528\u672C\u5730\u63D0\u4F9B\u5546 \xB7 {provider}",settingsVoiceUnavailable:"\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u670D\u52A1",settingsVoiceReady:"\u5DF2\u5C31\u7EEA",settingsVoiceNotReady:"\u672A\u5C31\u7EEA",settingsSyncVoice:"\u68C0\u6D4B\u5E76\u5207\u6362\u8FDC\u7AEF API",settingsSyncingVoice:"\u68C0\u6D4B\u4E2D\u2026",settingsSyncVoiceDone:"\u5DF2\u5237\u65B0\u8BED\u97F3\u4E0E\u6717\u8BFB\u670D\u52A1\u914D\u7F6E\u3002",settingsSyncVoiceError:"\u5237\u65B0\u8BED\u97F3\u914D\u7F6E\u5931\u8D25\uFF1A{error}",settingsCuaPolicyTitle:"\u684C\u9762\u64CD\u63A7 (CUA) \u9ED8\u8BA4\u7B56\u7565",settingsCuaPolicyDesc:"\u5F53\u72EC\u7ACB\u5E94\u7528\u8BF7\u6C42\u63A7\u5236\u5C4F\u5E55\u6216\u952E\u9F20\u65F6\u7684\u9ED8\u8BA4\u5904\u7406\u65B9\u5F0F",settingsCuaAsk:"\u6BCF\u6B21\u8BE2\u95EE",settingsCuaDeny:"\u59CB\u7EC8\u62D2\u7EDD",settingsCuaSaved:"\u5DF2\u66F4\u65B0\u684C\u9762\u64CD\u63A7\u9ED8\u8BA4\u7B56\u7565\u3002",settingsBridgeTitle:"\u7CFB\u7EDF\u5065\u5EB7\u4E0E\u81EA\u52A8\u6392\u969C",settingsBridgeReady:"\u8FD0\u884C\u6B63\u5E38",settingsBridgeOffline:"\u9700\u8981\u6392\u969C",settingsOpenTroubleshoot:"\u81EA\u52A8\u6392\u969C \u2192",settingsAppsDirTitle:"\u5E94\u7528\u6E90\u7801\u76EE\u5F55",settingsApplicationsDirTitle:"\u5E94\u7528\u5B89\u88C5\u76EE\u5F55",settingsOpenInFinder:"\u5728 Finder \u6253\u5F00",settingsOpenFinderError:"\u65E0\u6CD5\u5728 Finder \u6253\u5F00\uFF1A{error}",troubleshootTitle:"\u81EA\u52A8\u6392\u969C",troubleshootChecking:"\u6B63\u5728\u68C0\u6D4B\u7CFB\u7EDF\u4E0E\u5E95\u5EA7\u72B6\u6001\u2026",troubleshootRecheck:"\u91CD\u65B0\u68C0\u6D4B",troubleshootAutoFixAll:"\u4E00\u952E\u81EA\u52A8\u4FEE\u590D",troubleshootFixing:"\u6B63\u5728\u4FEE\u590D\u2026",troubleshootFixOne:"\u4FEE\u590D",troubleshootFixDone:"\u5DF2\u5B8C\u6210\u81EA\u52A8\u4FEE\u590D\u5E76\u91CD\u65B0\u68C0\u6D4B\u3002",troubleshootNothingToFix:"\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u9879\u5747\u5DF2\u6B63\u5E38\u3002",troubleshootError:"\u6392\u969C\u6267\u884C\u5931\u8D25\uFF1A{error}",troubleshootIncomingTitle:"\u6765\u81EA\u72EC\u7ACB\u5E94\u7528\u7684\u6392\u969C\u8BF7\u6C42",troubleshootOverallOk:"\u5E95\u5EA7\u4E0E\u5168\u90E8\u670D\u52A1\u8FD0\u884C\u6B63\u5E38",troubleshootOverallAttention:"\u68C0\u6D4B\u5230\u4EE5\u4E0B\u9879\u76EE\u9700\u8981\u5904\u7406",troubleshootShowDetails:"\u67E5\u770B\u6280\u672F\u8BE6\u60C5",troubleshootHideDetails:"\u6536\u8D77\u6280\u672F\u8BE6\u60C5",troubleshootStatusOk:"\u6B63\u5E38",troubleshootStatusWarn:"\u5F85\u4F18\u5316",troubleshootStatusError:"\u5F02\u5E38",troubleshootAllGoodHint:"\u73B0\u5728\u53EF\u4EE5\u76F4\u63A5\u56DE\u5230\u72EC\u7ACB\u5E94\u7528\u7EE7\u7EED\u4F7F\u7528\uFF0C\u5E95\u5EA7\u4F1A\u81EA\u52A8\u4FDD\u6301\u9759\u9ED8\u8FDE\u63A5\u3002",moreActions:"\u66F4\u591A",repackApp:"\u4EC5\u91CD\u65B0\u6253\u5305",repackingApp:"\u6253\u5305\u4E2D\u2026",repackAndRelaunch:"\u91CD\u88C5\u5E76\u91CD\u542F",repackingAndRelaunching:"\u6B63\u5728\u91CD\u88C5\u2026",repackRelaunchSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5E76\u91CD\u542F\u300C{name}\u300D\u3002",revealSourceInFinder:"\u5728 Finder \u663E\u793A\u6E90\u7801",revealBundleInFinder:"\u5728 Finder \u663E\u793A\u5E94\u7528",uninstallApp:"\u5378\u8F7D\u5220\u9664",uninstallConfirmTitle:"\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\uFF1F",uninstallConfirmBody:"\u5C06\u4ECE ~/Applications \u79FB\u9664\u5E94\u7528\u5305\uFF0C\u5E76\u53EF\u540C\u65F6\u5220\u9664\u672C\u5730\u6E90\u7801\u76EE\u5F55\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002",uninstallRemoveFiles:"\u540C\u65F6\u5220\u9664\u672C\u5730\u9879\u76EE\u76EE\u5F55\uFF08\u4E0D\u53EF\u6062\u590D\uFF09",cancel:"\u53D6\u6D88",confirmDelete:"\u5378\u8F7D\u5E76\u5220\u9664",deleting:"\u6B63\u5728\u79FB\u9664\u2026",dialogClose:"\u5173\u95ED",sessionsTitle:"\u5BF9\u8BDD\u8BB0\u5F55",sessionsTabBuild:"\u6784\u5EFA\u4E0E\u8FED\u4EE3",sessionsTabRuntime:"\u8FD0\u884C\u8BB0\u5F55",sessionsEmptyBuild:"\u6682\u65E0\u6784\u5EFA\u6216\u8FED\u4EE3\u8BB0\u5F55\u3002",sessionsEmptyRuntime:"\u8BE5\u5E94\u7528\u5C1A\u672A\u4EA7\u751F\u8FD0\u884C\u8BB0\u5F55\u3002",sessionUntitled:"\u672A\u547D\u540D\u4F1A\u8BDD",sessionRunning:"\u8FDB\u884C\u4E2D",returnToBuildView:"\u56DE\u5230\u6784\u5EFA\u89C6\u56FE",openRawSession:"\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD",studioTitle:"\u65B0\u5EFA\u5E94\u7528",studioHeaderSubtitle:"\u5148\u7528\u8349\u56FE\u786E\u8BA4\uFF0C\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",iterateTitle:"\u5BF9\u8BDD\u4FEE\u6539",iterateHeaderSubtitle:"\u5148\u8BF4\u660E\u4FEE\u6539\u76EE\u6807\uFF0C\u6D89\u53CA\u754C\u9762\u6539\u52A8\u65F6\u518D\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioHeading:"\u60F3\u5BF9\u300C{name}\u300D\u505A\u4EC0\u4E48\u4FEE\u6539\uFF1F",iterateStudioSubtitle:"\u5148\u544A\u8BC9\u6211\u4F60\u60F3\u6539\u4EC0\u4E48\uFF0C\u9700\u8981\u8C03\u6574\u754C\u9762\u65F6\u4F1A\u5148\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioPlaceholder:"\u4F8B\u5982\uFF1A\u8C03\u6574\u6D6E\u7A97\u5E03\u5C40\u3001\u65B0\u589E\u4E00\u4E2A\u5FEB\u6377\u952E\u3001\u4FEE\u590D\u67D0\u4E2A\u6309\u94AE\u4EA4\u4E92\u6216\u8865\u5145\u65B0\u529F\u80FD\u2026",iterateStudioSubmit:"\u5F00\u59CB\u4FEE\u6539",iterateStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",iterateStartError:"\u542F\u52A8\u4FEE\u6539\u5931\u8D25\uFF1A{error}",studioStartError:"\u542F\u52A8\u521B\u5EFA\u5931\u8D25\uFF1A{error}",studioDraftFallback:"\u65B0\u5EFA\u5E94\u7528",studioStatusWorking:"\u6784\u5EFA\u4E2D",studioStatusWaitingAsk:"\u5F85\u786E\u8BA4",studioStatusWaitingApproval:"\u7B49\u5F85\u5BA1\u6279",studioStatusCompleted:"\u5DF2\u5B8C\u6210",studioStatusIdle:"\u5DF2\u6682\u505C",studioStatusError:"\u9700\u5904\u7406",studioAppDetail:"\u5E94\u7528\u8BE6\u60C5",studioViewFullSession:"\u5B8C\u6574\u4F1A\u8BDD",studioAiName:"APP \u4E2D\u5FC3",studioNarrativeWorking:"\u6B63\u5728\u4E3A\u4F60\u89C4\u5212\u5E76\u6784\u5EFA\u8FD9\u4E2A macOS \u5E94\u7528\uFF0C\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u7B7E\u540D\u5E76\u88C5\u8FDB\u300C\u5E94\u7528\u7A0B\u5E8F\u300D\u3002",studioNarrativeAsk:"\u8BF7\u5148\u786E\u8BA4\u4E0B\u9762\u7684\u754C\u9762\u4E0E\u4EA4\u4E92\u65B9\u6848\uFF0C\u9009\u597D\u540E\u6211\u5C06\u7EE7\u7EED\u5B9E\u73B0\u5E76\u6253\u5305\u3002",studioNarrativeApproval:"\u6784\u5EFA\u8FC7\u7A0B\u89E6\u53D1\u4E86\u4E00\u9879\u9700\u8981\u4F60\u786E\u8BA4\u7684\u64CD\u4F5C\uFF0C\u8BF7\u5BA1\u6279\u540E\u7EE7\u7EED\u3002",studioNarrativeDone:"\u5DF2\u6784\u5EFA\u5E76\u7B7E\u540D\u5B8C\u6210\uFF0C\u968F\u65F6\u53EF\u4EE5\u6253\u5F00\u4F53\u9A8C\u6216\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u8C03\u6574\u3002",studioNarrativeIdle:"\u5F53\u524D\u6784\u5EFA\u5DF2\u6682\u505C\uFF0C\u4F60\u53EF\u4EE5\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\u6216\u5FAE\u8C03\u8981\u6C42\u3002",studioWorkingInline:"\u6B63\u5728\u8BBE\u8BA1\u4E0E\u6784\u5EFA\u2026",sessionApprovalBadge:"\u9700\u8981\u4F60\u7684\u5BA1\u6279",sessionApprovalFallbackReason:"\u6784\u5EFA\u52A9\u624B\u8BF7\u6C42\u6267\u884C\u8BE5\u64CD\u4F5C\uFF0C\u786E\u8BA4\u540E\u5C06\u7EE7\u7EED\u63A8\u8FDB\u3002",sessionApprovalAllowOnce:"\u5141\u8BB8\u672C\u6B21",sessionApprovalReject:"\u62D2\u7EDD",sessionApprovalResolving:"\u63D0\u4EA4\u4E2D\u2026",sessionApprovalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",sessionApprovalRemoteNotice:"\u5F53\u524D\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85\u5BA1\u6279\uFF0C\u8BF7\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u786E\u8BA4",sessionApprovalGoApprove:"\u524D\u5F80\u5BA1\u6279 \u2192",activityThinking:"\u6B63\u5728\u601D\u8003\u5E76\u89C4\u5212\u4E0B\u4E00\u6B65\u2026",activityWriteFile:"\u6B63\u5728\u7F16\u5199 {detail}",activityWriteFallback:"\u6B63\u5728\u7F16\u5199\u5E94\u7528\u4EE3\u7801\u2026",activityReadFile:"\u6B63\u5728\u67E5\u9605 {detail}",activityReadFallback:"\u6B63\u5728\u67E5\u9605\u9879\u76EE\u6587\u4EF6\u2026",activityRunBash:"\u6B63\u5728\u6267\u884C\u547D\u4EE4 {detail}",activityRunBashFallback:"\u6B63\u5728\u6267\u884C\u7EC8\u7AEF\u547D\u4EE4\u2026",activityWebSearch:"\u6B63\u5728\u68C0\u7D22\u8D44\u6599\u2026",activityWebSearchDetail:"\u6B63\u5728\u68C0\u7D22 {detail}",activityRunCode:"\u6B63\u5728\u6267\u884C\u6784\u5EFA\u811A\u672C\u2026",activityRunCodeDetail:"\u6B63\u5728\u6267\u884C {detail}",activitySubagent:"\u6B63\u5728\u534F\u8C03\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsRunning:"\u6B63\u5728\u5E76\u884C\u8FD0\u884C {count} \u4E2A\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsPill:"{count} \u4E2A\u5B50\u4EFB\u52A1\u5E76\u884C",activityToolGeneric:"\u6B63\u5728\u4F7F\u7528 {tool}\u2026",activityToolGenericDetail:"\u6B63\u5728\u4F7F\u7528 {tool} \xB7 {detail}",activityRecentLabel:"\u6700\u8FD1\uFF1A{action}",studioSteerPlaceholder:"\u7EE7\u7EED\u8865\u5145\u8981\u6C42\u6216\u5FAE\u8C03\u754C\u9762\u2026",studioSteerSend:"\u53D1\u9001",studioSteerSending:"\u53D1\u9001\u4E2D\u2026",studioSteerSent:"\u5DF2\u53D1\u9001\u7ED9\u6784\u5EFA\u52A9\u624B\u3002",studioSteerError:"\u53D1\u9001\u5931\u8D25\uFF1A{error}",studioStopRun:"\u505C\u6B62",studioStopping:"\u505C\u6B62\u4E2D\u2026",studioCompletionTitle:"\u5E94\u7528\u5DF2\u5C31\u7EEA",studioCompletionDesc:"\u5DF2\u5B89\u88C5\u5230\u300C\u5E94\u7528\u7A0B\u5E8F\u300D \xB7 \u5DF2\u7B7E\u540D",studioLaunchNow:"\u7ACB\u5373\u6253\u5F00",studioViewDetail:"\u5E94\u7528\u8BE6\u60C5",studioOpenFullChat:"\u5B8C\u6574\u4F1A\u8BDD",studioLatestReplyLabel:"\u6700\u65B0\u8FDB\u5C55",skipSelfVerifyLabel:"\u8BA9 Agent \u81EA\u52A8\u6821\u9A8C APP \u529F\u80FD",skipSelfVerifyHint:"\u9ED8\u8BA4\u5173\u95ED\u4EE5\u52A0\u5FEB\u4EA4\u4ED8\u901F\u5EA6\uFF1B\u5F00\u542F\u540E\u6784\u5EFA\u5B8C\u6210\u5C06\u7531 Agent \u81EA\u52A8\u622A\u56FE\u5E76\u6821\u9A8C\u6838\u5FC3\u529F\u80FD",modelDefault:"\u9ED8\u8BA4\u6A21\u578B",modelLoading:"\u52A0\u8F7D\u6A21\u578B\u2026",modelLabel:"\u6A21\u578B",modelEffortLabel:"\u63A8\u7406\u5F3A\u5EA6",modelEffortDefault:"\u9ED8\u8BA4",modelMenuAria:"\u9009\u62E9\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6",modelSearchPlaceholder:"\u641C\u7D22\u6A21\u578B\u6216\u63D0\u4F9B\u5546\u2026",modelEmpty:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",retryAction:"\u91CD\u8BD5",voiceHoldLabel:"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",voiceHoldOnlyLabel:"\u6309\u4F4F\u8BF4\u8BDD",voiceToggleOnlyLabel:"\u70B9\u51FB\u8BF4\u8BDD",voiceHybridHint:"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3",voiceStartingLabel:"\u51C6\u5907\u4E2D\u2026",voiceReleaseLabel:"\u677E\u5F00\u5B8C\u6210",voiceTapStopLabel:"\u70B9\u51FB\u5B8C\u6210",voiceCancelLabel:"\u53D6\u6D88\u5F55\u97F3",voiceTranscribing:"\u8BC6\u522B\u4E2D\u2026",voiceUnavailable:"\u8BED\u97F3\u4E0D\u53EF\u7528",voicePermissionDenied:"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",voiceTooShort:"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED",voiceEmptyResult:"\u672A\u8BC6\u522B\u5230\u8BED\u97F3",voiceError:"\u8BC6\u522B\u5931\u8D25\uFF1A{error}",voiceErrorShort:"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",timelineTitle:"\u6784\u5EFA\u8FDB\u5EA6",timelinePreparingTitle:"\u6B63\u5728\u6784\u601D\u65B9\u6848\u5E76\u7ED8\u5236\u754C\u9762\u8349\u56FE\u2026",timelinePreparingDesc:"\u7A0D\u540E\u5C06\u5C55\u793A\u53EF\u4EA4\u4E92\u8349\u56FE\u4F9B\u4F60\u786E\u8BA4\u3002\u968F\u65F6\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u67E5\u770B\u5B8C\u6574\u4F1A\u8BDD\u300D\u67E5\u770B\u8BE6\u7EC6\u8FC7\u7A0B\u3002",timelineIdleEmptyTitle:"\u7B49\u5F85\u4E0B\u4E00\u6B65\u6307\u793A",timelineIdleEmptyDesc:"\u53EF\u5728\u4E0B\u65B9\u8F93\u5165\u6216\u6309\u4F4F\u8BF4\u8BDD\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\uFF0C\u6216\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u3002",timelineProgressSteps:"\u5DF2\u5B8C\u6210 {done} / {total} \u9879",timelineParallelTag:"\u5E76\u884C",timelineParallelBranch:"\u5206\u652F {index}",timelineStatusPending:"\u5F85\u5F00\u59CB",timelineStatusActive:"\u8FDB\u884C\u4E2D",timelineStatusPaused:"\u5DF2\u6682\u505C",timelineStatusBlocked:"\u53D7\u963B",timelineStatusDone:"\u5DF2\u5B8C\u6210",timelineStatusRetired:"\u5DF2\u8DF3\u8FC7",timelineExpand:"\u5C55\u5F00",timelineCollapse:"\u6536\u8D77",timelineRemainingMin:"\u9884\u8BA1\u5269\u4F59 {min} \u5206\u949F",askBadge:"\u754C\u9762\u8349\u56FE\u786E\u8BA4",askVisualBadge:"\u53EF\u4EA4\u4E92\u9884\u89C8",askMultiSelectHint:"\u53EF\u591A\u9009",askSingleSelectHint:"\u5355\u9009\u4E00\u9879",askZoomIn:"\u5168\u5C4F\u9884\u89C8",askOpenFullscreen:"\u5168\u5C4F\u9884\u89C8\u4E0E\u9009\u62E9",askOptionsHeading:"\u9009\u62E9\u65B9\u6848",askSingleView:"\u5355\u56FE\u5168\u5C4F",askZoomTitle:"\u539F\u578B\u5168\u5C4F\u9884\u89C8",askCompareAll:"\u5E76\u6392\u5BF9\u6BD4",askCompareTitle:"\u65B9\u6848\u5E76\u6392\u5BF9\u6BD4",askCompareFit:"\u9002\u914D\u89C6\u56FE",askCompareActual:"\u539F\u59CB\u6BD4\u4F8B 1:1",askSelectThisOption:"\u9009\u62E9\u6B64\u65B9\u6848",askSelectedOption:"\u5DF2\u9009\u62E9",askLoadingVisual:"\u6B63\u5728\u52A0\u8F7D\u8349\u56FE\u9884\u89C8\u2026",askVisualLoadError:"\u8349\u56FE\u52A0\u8F7D\u5931\u8D25\uFF1A{error}",askCustomPlaceholder:"\u8865\u5145\u4FEE\u6539\u610F\u89C1\u6216\u504F\u597D\uFF08\u53EF\u9009\uFF09\u2026",askSubmit:"\u786E\u8BA4\u5E76\u7EE7\u7EED",askSubmitting:"\u63D0\u4EA4\u4E2D\u2026",askSubmitError:"\u63D0\u4EA4\u786E\u8BA4\u5931\u8D25\uFF1A{error}",askStepProgress:"\u7B2C {current} / {total} \u9898",askPrev:"\u4E0A\u4E00\u9879",askNext:"\u4E0B\u4E00\u9879",askSelectRequired:"\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u65B9\u6848\u6216\u586B\u5199\u8865\u5145\u610F\u89C1\u3002",askNeedConfirm:"\u9700\u8981\u4F60\u786E\u8BA4",askLetAiDecide:"\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\uFF0C\u4E0D\u518D\u8BE2\u95EE",askLetAiDecidePayload:"\u8BF7\u7531\u4F60\u81EA\u4E3B\u51B3\u5B9A\u5269\u4F59\u7EC6\u8282\uFF0C\u4E0D\u8981\u518D\u7EE7\u7EED\u8BE2\u95EE\uFF0C\u76F4\u63A5\u6309\u6700\u4F73\u65B9\u6848\u5B9E\u73B0\u5E76\u6253\u5305\u4EA4\u4ED8\u3002",detailCapabilitiesSection:"\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3 (Schema)",detailCapabilitiesDesc:"\u5176\u4ED6 DSH \u63D2\u4EF6\u6216 Agent \u53EF\u901A\u8FC7 Typert \u53D1\u73B0\u5E76\u8C03\u7528\u8BE5\u5E94\u7528\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3\u3002",detailCapabilitiesEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u5728 app.json \u4E2D\u58F0\u660E\u5BF9\u5916\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3\u3002",detailCapabilityMode_headless:"\u65E0\u5934\u540E\u53F0 (headless)",detailCapabilityMode_uiRpc:"\u754C\u9762 RPC (ui-rpc)",detailCapabilityReadOnly:"\u53EA\u8BFB",detailCapabilityMutating:"\u64CD\u4F5C",detailCapabilitySchemaInput:"\u8F93\u5165 Schema",detailCapabilitySchemaOutput:"\u8F93\u51FA Schema",detailCapabilityWakeMode:"\u5524\u9192\uFF1A{mode}",detailProDetailsShow:"\u4E13\u4E1A\u8BE6\u60C5",detailProDetailsHide:"\u6536\u8D77\u4E13\u4E1A\u8BE6\u60C5",detailInteropSection:"\u4E92\u901A\u4E0E\u6743\u9650",detailCrossAppSectionTitle:"\u8DE8\u5E94\u7528\u4E0E DSH \u6743\u9650",detailInteropProvidedTitle:"\u5BF9\u5916\u63D0\u4F9B\u7684\u529F\u80FD",detailInteropProvidedDesc:"\u63A7\u5236\u54EA\u4E9B\u5E94\u7528\u3001\u5BF9\u8BDD\u6216\u63D2\u4EF6\u53EF\u4EE5\u4F7F\u7528\u6B64\u5E94\u7528\u63D0\u4F9B\u7684\u529F\u80FD\u3002",detailInteropShowSchema:"\u67E5\u770B\u63A5\u53E3\u5B9A\u4E49",detailInteropHideSchema:"\u6536\u8D77\u63A5\u53E3\u5B9A\u4E49",detailCapModeHeadless:"\u540E\u53F0\u9759\u9ED8",detailCapModeHeadlessTooltip:"\u540E\u53F0\u9759\u9ED8\u6267\u884C\uFF0C\u65E0\u9700\u8DF3\u8F6C\u754C\u9762",detailCapModeUiRpc:"\u524D\u53F0\u5524\u8D77",detailCapModeUiRpcTooltip:"\u524D\u53F0\u663E\u793A\u6267\u884C\uFF0C\u672A\u6253\u5F00\u65F6\u4F1A\u81EA\u52A8\u5524\u9192\u5E76\u8DF3\u8F6C\u754C\u9762",detailCapAudienceApps:"\u5E94\u7528",detailCapAudienceDsh:"DSH",detailCapAudiencePlugins:"\u63D2\u4EF6",detailCapAudienceNone:"\u672A\u5F00\u653E",detailInteropAllowOtherApps:"\u5141\u8BB8\u5176\u4ED6\u5E94\u7528\u8C03\u7528",detailInteropAllowDsh:"\u5141\u8BB8 DSH \u5BF9\u8BDD\u8C03\u7528",detailInteropAllowDshHint:"\u5F00\u542F\u540E\u901A\u8FC7\u52A8\u6001 Skill \u4E0E\u7EDF\u4E00\u5DE5\u5177 app_center_call \u4F9B DSH \u4E3B\u5BF9\u8BDD\u6309\u9700\u8C03\u7528",detailInteropAllowPlugins:"\u5141\u8BB8\u5176\u4ED6\u63D2\u4EF6\u8C03\u7528",detailInteropDshToolLabel:"Skill\uFF1A{skill} \xB7 {tool}",detailInteropOutboundTitle:"\u6B64\u5E94\u7528\u53EF\u4EE5\u8C03\u7528\u4EC0\u4E48",detailInteropCallOtherAppsTitle:"\u8C03\u7528\u5176\u4ED6\u5E94\u7528\u7684\u529F\u80FD",detailInteropCallOtherAppsDesc:"\u5141\u8BB8\u6B64\u5E94\u7528\u8C03\u7528\u4F60\u5B89\u88C5\u7684\u5176\u4ED6\u5E94\u7528\u6240\u63D0\u4F9B\u7684\u529F\u80FD\u3002",detailInteropScopeAll:"\u5168\u90E8\u5E94\u7528",detailInteropScopeSelected:"\u4EC5\u9650\u6307\u5B9A",detailInteropTargetsEmpty:"\u76EE\u524D\u8FD8\u6CA1\u6709\u5176\u4ED6\u5E94\u7528\u5BF9\u5916\u63D0\u4F9B\u529F\u80FD\u3002",detailInteropTargetCount:"{selected}/{total} \u9879",detailInteropTargetDisabledNote:"\u5BF9\u65B9\u672A\u5F00\u653E\u5176\u4ED6\u5E94\u7528\u8C03\u7528",detailInteropDshDelegationTitle:"\u4EA4\u7ED9 DSH \u505A\u6DF1\u5EA6\u7814\u7A76",detailInteropDshDelegationDesc:"\u5141\u8BB8\u6B64\u5E94\u7528\u5728\u6307\u5B9A\u6587\u4EF6\u5939\u5F00\u542F\u65B0\u7684 DSH \u4E3B\u5BF9\u8BDD\uFF0C\u7528\u4E8E\u8BBA\u6587\u590D\u73B0\u3001\u4EE3\u7801\u5B9E\u9A8C\u7B49\u6DF1\u5EA6\u4EFB\u52A1\uFF0C\u5E76\u663E\u793A\u8DF3\u8F6C\u5361\u7247\u3002",detailCuaPolicyTitle:"\u684C\u9762\u63A7\u5236\u6743\u9650 (CUA)",detailCuaPolicyDesc:"\u51B3\u5B9A\u6B64\u5E94\u7528\u6267\u884C\u8DE8\u8F6F\u4EF6\u684C\u9762\u70B9\u51FB\u3001\u8F93\u5165\u6216\u81EA\u52A8\u7FFB\u9875\u65F6\u7684\u786E\u8BA4\u7B56\u7565\u3002",detailCuaPolicy_allow_always:"\u59CB\u7EC8\u5141\u8BB8",detailCuaPolicy_ask:"\u6BCF\u6B21\u8BE2\u95EE",detailCuaPolicy_deny:"\u62D2\u7EDD",detailCuaPolicySaved:"\u684C\u9762\u63A7\u5236\u6743\u9650\u7B56\u7565\u5DF2\u66F4\u65B0\u3002",detailCuaPolicySaveError:"\u66F4\u65B0\u684C\u9762\u63A7\u5236\u6743\u9650\u5931\u8D25\uFF1A{error}",detailInteropSaved:"\u4E92\u901A\u6743\u9650\u5DF2\u66F4\u65B0\u3002",detailInteropSaveError:"\u66F4\u65B0\u4E92\u901A\u6743\u9650\u5931\u8D25\uFF1A{error}",detailProSectionTitle:"\u5F00\u53D1\u8005\u4E0E\u6280\u672F\u4FE1\u606F",detailProMetaLabel:"\u5E94\u7528\u4FE1\u606F",detailProSystemCapsLabel:"\u7CFB\u7EDF\u5E95\u5C42\u80FD\u529B",detailProActionsLabel:"\u7EF4\u62A4\u4E0E\u76EE\u5F55",detailProSessionsLabel:"\u4F1A\u8BDD\u4E0E\u6784\u5EFA\u8BB0\u5F55",settingsCreationModeTitle:"\u521B\u4F5C\u65B9\u5F0F",settingsCreationModeHint:"\u51B3\u5B9A\u65B0\u5EFA\u6216\u4FEE\u6539\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u786E\u8BA4\u6280\u672F\u7EC6\u8282\u3002",settingsAssistantSection:"\u8BED\u97F3\u4E0E\u684C\u9762\u52A9\u624B",settingsAssistantVoiceTitle:"\u8BED\u97F3\u8F93\u5165\u4E0E\u6717\u8BFB",settingsAssistantHelperTitle:"\u684C\u9762\u8F85\u52A9\u670D\u52A1",settingsAssistantReady:"\u5C31\u7EEA",settingsAssistantNeedsAuth:"\u9700\u8981\u6388\u6743",settingsAssistantNotStarted:"\u672A\u542F\u52A8",settingsAssistantVoiceReadyDesc:"\u8BED\u97F3\u542C\u5199\u4E0E\u6717\u8BFB\u5747\u5DF2\u53EF\u7528\u3002",settingsAssistantVoiceNeedsSyncDesc:"\u6B63\u5728\u4F7F\u7528\u9ED8\u8BA4\u914D\u7F6E\u6216\u5C1A\u672A\u5C31\u7EEA\uFF0C\u53EF\u4E00\u952E\u540C\u6B65\u3002",settingsAssistantHelperReadyDesc:"\u5168\u5C40\u5FEB\u6377\u952E\u3001\u60AC\u6D6E\u7A97\u4E0E\u9EA6\u514B\u98CE\u6743\u9650\u5DF2\u5C31\u7EEA\u3002",settingsAssistantHelperAuthDesc:"\u8BF7\u5728\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u9EA6\u514B\u98CE\u6216\u8F85\u52A9\u529F\u80FD\u6743\u9650\u3002",settingsAssistantHelperStoppedDesc:"\u542F\u52A8\u684C\u9762\u8F85\u52A9\u670D\u52A1\u4EE5\u542F\u7528\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\u3002",settingsAdvancedToggleShow:"\u9AD8\u7EA7\u4E0E\u5F00\u53D1\u8005\u9009\u9879",settingsAdvancedToggleHide:"\u6536\u8D77\u9AD8\u7EA7\u4E0E\u5F00\u53D1\u8005\u9009\u9879",settingsAdvancedHint:"\u6A21\u578B\u914D\u7F6E\u3001\u5E76\u53D1\u961F\u5217\u3001\u63D2\u4EF6\u4F5C\u7528\u57DF\u3001CUA \u6743\u9650\u7B56\u7565\u4E0E\u672C\u5730\u6280\u672F\u8BCA\u65AD\u3002",settingsTechDiagnosticsTitle:"\u6280\u672F\u8BCA\u65AD\u4E0E\u672C\u5730\u76EE\u5F55",rowConfigSummary:"\u7BA1\u7406\u534F\u4F5C\u6A21\u5F0F\u3001\u589E\u5F3A\u63D2\u4EF6\u8303\u56F4\u4E0E\u684C\u9762\u5E94\u7528\u80FD\u529B",rowConfigOpenSettings:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00\u5B8C\u6574\u8BBE\u7F6E \u2192",rowConfigModeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",rowConfigScopesLabel:"\u589E\u5F3A\u63D2\u4EF6\u4F5C\u7528\u8303\u56F4",homeTabMyApps:"\u6211\u7684\u5E94\u7528",homeTabDiscover:"\u53D1\u73B0",discoverFilterHideInstalled:"\u9690\u85CF\u5DF2\u5B89\u88C5",discoverEmptyAllInstalled:"\u6240\u6709\u5185\u7F6E\u63A8\u8350\u5E94\u7528\u5747\u5DF2\u5B89\u88C5\u3002",discoverShowAllInstalled:"\u663E\u793A\u5168\u90E8\u5E94\u7528",discoverBrowseAction:"\u6D4F\u89C8\u300C\u53D1\u73B0\u300D\u63A8\u8350\u5E94\u7528 \u2192",myAppsPendingUpgradeBadge:"\u53EF\u5E73\u6ED1\u5347\u7EA7",myAppsSettingsBtn:"\u5E94\u7528\u8BBE\u7F6E",installConfirmFloatingTitle:"\u786E\u8BA4\u5B89\u88C5\u60AC\u6D6E\u7A97\u5E94\u7528",installConfirmFloatingNotice:"\u6B64\u5E94\u7528\u4E3A\u7EAF\u60AC\u6D6E\u7A97\u5F62\u6001\uFF0C\u5C06\u4EC5\u5B89\u88C5\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E\uFF08\u4E0D\u4F1A\u5360\u636E\u4FA7\u8FB9\u680F\uFF09",installConfirmFloatingShortcutLabel:"\u9ED8\u8BA4\u5168\u5C40\u5FEB\u6377\u952E",installConfirmFloatingCapsLabel:"\u58F0\u660E\u7684\u80FD\u529B\u6743\u9650",installConfirmFloatingBadge:"\u7EAF\u60AC\u6D6E\u7A97\u5F62\u6001",installConfirmStandaloneNotice:"\u6B64\u5E94\u7528\u4E0D\u542B\u4FA7\u8FB9\u680F\u4E3B\u89C6\u56FE\uFF0C\u5C06\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528\u3002",installConfirmModeLabel:"\u9009\u62E9\u5B89\u88C5\u5F62\u6001",appSettingsTitle:"\u5E94\u7528\u8BBE\u7F6E",appSettingsEmpty:"\u6B64\u5E94\u7528\u6682\u65E0\u989D\u5916\u53EF\u914D\u7F6E\u9879\u3002",appSettingsLoading:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u8BBE\u7F6E\u2026",appSettingsSaved:"\u8BBE\u7F6E\u5DF2\u4FDD\u5B58\u3002",appSettingsSaveError:"\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",appSettingsBrowsePath:"\u9009\u62E9\u2026",appSettingsClearPath:"\u6E05\u9664",appSettingsGroupGeneral:"\u5E38\u89C4\u8BBE\u7F6E",appSettingsCustomSectionTitle:"\u6269\u5C55\u8BBE\u7F6E\u9762\u677F",appSettingsSecretPlaceholder:"\u8F93\u5165\u654F\u611F\u914D\u7F6E\u503C\u2026",appSettingsPathPlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u8DEF\u5F84\u2026",detailTabSettings:"\u5E94\u7528\u8BBE\u7F6E",detailTabCapabilities:"\u80FD\u529B\u4E0E\u4E92\u901A",detailTabHotkeys:"\u5FEB\u6377\u952E",detailTabAdvanced:"\u9AD8\u7EA7\u4E0E\u4F1A\u8BDD",detailDisplaySectionTitle:"\u5C55\u793A\u5F62\u6001\u4E0E\u5916\u89C2",detailDisplayIdentityRowTitle:"\u540D\u79F0\u3001\u7B80\u4ECB\u4E0E\u56FE\u6807",detailDisplayIdentityRowDesc:"\u81EA\u5B9A\u4E49\u6B64\u5E94\u7528\u5728\u4FA7\u680F\u548C\u7CFB\u7EDF\u4E2D\u7684\u540D\u79F0\u3001\u8BF4\u660E\u4E0E\u56FE\u6807",detailDisplayModeRowTitle:"\u5C55\u793A\u5F62\u6001",detailDisplayModeRowDesc:"\u9009\u62E9\u56FA\u5B9A\u5230 DSH \u4FA7\u680F\u3001\u72EC\u7ACB macOS \u5E94\u7528\u5305\u6216\u4E24\u8005\u540C\u65F6\u542F\u7528",detailDisplayModeSaved:"\u5C55\u793A\u5F62\u6001\u5DF2\u66F4\u65B0\u3002",detailDisplayModeSaveError:"\u66F4\u65B0\u5C55\u793A\u5F62\u6001\u5931\u8D25\uFF1A{error}",detailUpgradeTitle:"\u53D1\u73B0\u65B0\u7248 v{toVersion}\uFF08\u5F53\u524D v{fromVersion}\uFF09",detailUpgradeDesc:"\u68C0\u6D4B\u5230\u4F60\u66FE\u5B9A\u5236\u4FEE\u6539\u8FC7\u672C\u5730\u4EE3\u7801\uFF0C\u4E3A\u907F\u514D\u8986\u76D6\u4F60\u7684\u6539\u52A8\uFF0C\u53EF\u4EA4\u7ED9 AI \u81EA\u52A8\u4E09\u65B9\u5408\u5E76\u5347\u7EA7\uFF0C\u6216\u5148\u521B\u5EFA Git \u5907\u4EFD\u5206\u652F\u518D\u91CD\u7F6E\u4E3A\u5B98\u65B9\u65B0\u7248\u3002",detailUpgradeChangedFiles:"\u6D89\u53CA {count} \u4E2A\u81EA\u5B9A\u4E49\u6587\u4EF6",detailUpgradeAiMerge:"\u4EA4\u7ED9 AI \u5E73\u6ED1\u5347\u7EA7",detailUpgradeAiMerging:"\u6B63\u5728\u542F\u52A8 AI \u5347\u7EA7\u2026",detailUpgradeResetUpstream:"\u5907\u4EFD\u5E76\u91CD\u7F6E\u4E3A\u5B98\u65B9\u65B0\u7248",detailUpgradeResetting:"\u6B63\u5728\u5907\u4EFD\u5E76\u91CD\u7F6E\u2026",detailUpgradeResetConfirm:"\u5C06\u81EA\u52A8\u521B\u5EFA\u5907\u4EFD\u5206\u652F\u4FDD\u5B58\u5F53\u524D\u5B9A\u5236\u4EE3\u7801\uFF0C\u5E76\u91CD\u7F6E\u4E3A\u5B98\u65B9 v{toVersion}\uFF08\u4FDD\u7559\u5E94\u7528\u6570\u636E\u76EE\u5F55 data/\uFF09\u3002\u786E\u5B9A\u7EE7\u7EED\uFF1F",detailUpgradeDismiss:"\u6682\u7F13",detailUpgradeResetDone:"\u5DF2\u91CD\u7F6E\u4E3A\u5B98\u65B9 v{version}\uFF08\u539F\u5B9A\u5236\u4EE3\u7801\u5DF2\u5907\u4EFD\u81F3 {branch}\uFF09\u3002",detailUpgradeResetDoneNoBranch:"\u5DF2\u91CD\u7F6E\u4E3A\u5B98\u65B9 v{version}\u3002",detailUpgradeDismissed:"\u5DF2\u6682\u7F13\u5347\u7EA7\u63D0\u9192\uFF0C\u4E4B\u540E\u4ECD\u53EF\u968F\u65F6\u5728\u5E94\u7528\u8BE6\u60C5\u4E2D\u5347\u7EA7\u3002",detailUpgradeError:"\u5347\u7EA7\u64CD\u4F5C\u5931\u8D25\uFF1A{error}",detailAdvancedSchemasTitle:"\u5BF9\u5916\u80FD\u529B\u63A5\u53E3\u5B9A\u4E49 (JSON Schema)",detailAdvancedPackageLabel:"\u63D2\u4EF6\u5305\u540D",embeddedUpgradePill:"\u4EA4\u7ED9 AI \u5E73\u6ED1\u5347\u7EA7",embeddedUpgradeTooltip:"\u53D1\u73B0\u5B98\u65B9\u65B0\u7248 v{version}\uFF0C\u70B9\u51FB\u4EA4\u7ED9 AI \u4FDD\u7559\u5B9A\u5236\u5E76\u5E73\u6ED1\u5347\u7EA7",embeddedInitGateTitle:"\u8BF7\u5148\u5B8C\u6210 APP \u4E2D\u5FC3\u521D\u59CB\u5316\u5F15\u5BFC",embeddedInitGateDesc:"\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\u540E\uFF0C\u5373\u53EF\u542F\u7528\u672C\u5730\u6865\u63A5\u3001\u8BED\u97F3\u4E0E\u8DE8\u5E94\u7528\u80FD\u529B\u5E76\u7ACB\u5373\u6253\u5F00\u300C{name}\u300D\u3002",embeddedInitGateAction:"\u524D\u5F80\u5B8C\u6210\u521D\u59CB\u5316\u5F15\u5BFC",bundleConfigStatusInstalled:"\u5DF2\u5C31\u7EEA",bundleConfigStatusNotReady:"\u6B63\u5728\u540C\u6B65",bundleConfigOpenFullSettings:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00\u5B8C\u6574\u8BBE\u7F6E\uFF08\u80FD\u529B\u4E92\u901A / \u5FEB\u6377\u952E / \u9AD8\u7EA7\uFF09",bundleConfigOpenApp:"\u6253\u5F00\u5E94\u7528",bundleConfigDisplayModeLabel:"\u5C55\u793A\u5F62\u6001",bundleConfigFloatingBadge:"\u7EAF\u60AC\u6D6E\u7A97\u5F62\u6001",bundleConfigAppNotSynced:"\u8BE5\u5E94\u7528\u63D2\u4EF6\u6B63\u5728\u521D\u59CB\u5316\u540C\u6B65\u4E2D\uFF0C\u8BF7\u7A0D\u5019\u6216\u5728 APP \u4E2D\u5FC3\u67E5\u770B\u3002",onboardingStep2PresetDefaultTitle:"\u63A8\u8350\u9ED8\u8BA4",onboardingStep2PresetDefaultBadge:"\u63A8\u8350",onboardingStep2PresetDefaultDesc:"\u4EC5\u5728 APP \u4E2D\u5FC3\u4F1A\u8BDD\u4E2D\u542F\u7528 Better PTC \u4E0E Better Ask\uFF0C\u4E0D\u5F71\u54CD\u65E5\u5E38\u666E\u901A DSH \u5BF9\u8BDD\uFF1BGenUI \u5168\u4F1A\u8BDD\u5185\u7F6E\u53EF\u7528\u3002",onboardingStep2PresetCustomTitle:"\u81EA\u5B9A\u4E49\u4F5C\u7528\u57DF",onboardingStep2PresetCustomDesc:"\u6309\u9700\u52FE\u9009\u662F\u5426\u5C06 Better PTC \u6216 Better Ask \u540C\u6B65\u5E94\u7528\u5230\u6240\u6709 DSH \u5BF9\u8BDD\u3002",onboardingStep2DefaultSummaryPtc:"Better PTC \xB7 \u4EC5 APP \u4E2D\u5FC3\u4F1A\u8BDD",onboardingStep2DefaultSummaryAsk:"Better Ask \xB7 \u4EC5 APP \u4E2D\u5FC3\u4F1A\u8BDD",onboardingStep2DefaultSummaryGenui:"GenUI \xB7 \u968F\u5305\u5185\u7F6E\u5168\u4F1A\u8BDD\u53EF\u7528",onboardingStep2CheckPtc:"\u5C06 Better PTC \u540C\u6B65\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",onboardingStep2CheckAsk:"\u5C06 Better Ask \u540C\u6B65\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",onboardingPtcDeadlineLabel:"60s \u8D85\u65F6\u7EA2\u7EBF",onboardingPtcBetterPausedLong:"\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6 (90s+)",onboardingPtcBetterResumeDone:"\u6062\u590D \xB7 12s \u5B8C\u6210",onboardingPtcAbortLabel:"\u8D85\u65F6\u4E2D\u65AD",onboardingAskDemoNav1:"\u4ECA\u65E5\u6982\u89C8",onboardingAskDemoNav2:"\u6587\u6863\u5E93",onboardingAskDemoNav3:"\u77E5\u8BC6\u56FE\u8C31",onboardingAskDemoSynced:"\u5DF2\u540C\u6B65",onboardingAskDemoDocTitle:"\u5468\u62A5\u4E0E\u4EFB\u52A1\u8FDB\u5EA6",onboardingAskDemoChartLabel:"\u672C\u5468\u5B8C\u6210\u8D8B\u52BF",onboardingAskDemoKpiTitle:"\u81EA\u52A8\u5316\u6210\u529F\u7387",onboardingAskDemoKpiDelta:"+12.4%",onboardingAskDemoQueueTitle:"\u5F85\u5904\u7406\u961F\u5217",onboardingAskDemoTag1:"\u9AD8\u4F18\u5148\u7EA7",onboardingAskDemoTag2:"\u81EA\u52A8\u5F52\u6863",onboardingAskDemoSelectedLabel:"\u5F53\u524D\u9009\u4E2D\uFF1A{option}",onboardingAskDemoConfirmBtn:"\u786E\u8BA4\u6B64\u65B9\u6848",onboardingAskDemoConfirmedMsg:"\u5DF2\u786E\u8BA4 {option}"};function Pt(e,a,t){let i=e(a,t);return t?i.replace(/\{(\w+)\}/g,(r,o)=>t[o]!==void 0?String(t[o]):`{${o}}`):i}var me=fe(ta(),1);var wu=fe(ta(),1);var Fb=e=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e)?e:(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function Ob(e,a,t=[]){if(a==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:Fb(e),size:24,node:a,...t.length>0?{aliases:t}:{}}}var Hb=e=>{let a="",t=!1;for(let i of e){if(i==="-"||i==="_"||i<=" "){t=a.length>0;continue}a.length===0?a+=i.toLowerCase():a+=t?i.toUpperCase():i,t=!1}return a};var Ub=e=>{let a=Hb(e);return a.charAt(0).toUpperCase()+a.slice(1)};var rl=fe(ta(),1);var il=(...e)=>{let a=new Set;for(let t of e)if(typeof t=="string")for(let i of t.split(/\s+/))i&&a.add(i);return[...a].join(" ")};var zr={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function sp(e){return e!=null}function qb(e,a={}){let t=a.attributeNames??{},i=f=>t[f]??f,r=e.size??e.width??zr.width,o=e.size??e.height??zr.height,n=e.aliases?.filter(f=>typeof f=="string"&&f.trim()!=="").map(f=>`lucide-${f}`)??[],l=[...e.name?[`lucide-${e.name}`]:[],...n],s=a.className?.split(" ").filter(Boolean)??[],c=a.includeDefaultClasses===!1?il(...s):il("lucide",...l,...s),u=a.strokeWidth??zr["stroke-width"];if(a.absoluteStrokeWidth){let f=Number(u)*Number(e.size??e.width??zr.width)/Number(a.size??a.width??zr.width);Number.isFinite(f)&&(u=f)}return["svg",{...Object.entries(zr).reduce((f,[p,b])=>(f[i(p)]=b,f),{}),..."color"in a&&a.color&&{[i("stroke")]:a.color},..."size"in a&&sp(a.size)&&{[i("width")]:a.size,[i("height")]:a.size},..."width"in a&&sp(a.width)&&{[i("width")]:a.width},..."height"in a&&sp(a.height)&&{[i("height")]:a.height},[i("stroke-width")]:u,...c&&{[i("class")]:c},[i("viewBox")]:`0 0 ${r} ${o}`,...a.hasA11yProp===!1?{[i("aria-hidden")]:"true"}:{},..."attributes"in a&&a.attributes},e.node.map(f=>{let[p,b,y]=f,C=a.nonScalingStroke?{[i("vector-effect")]:"non-scaling-stroke",...b}:b;return y?[p,C,y]:[p,C]})]}function _b(e,a={}){return qb(e,{...a,attributeNames:{...a.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var Gb=e=>{if(e==null||typeof e!="object")return!1;for(let a in e)if(Object.prototype.hasOwnProperty.call(e,a)&&(a.startsWith("aria-")||a==="role"||a==="title")&&e[a]!=null)return!0;return!1};var qo=fe(ta(),1),KS=(0,qo.createContext)({});var Vb=()=>(0,qo.useContext)(KS);var jb=(0,rl.forwardRef)(({color:e,size:a,width:t,height:i,strokeWidth:r,absoluteStrokeWidth:o,nonScalingStroke:n,className:l="",children:s,iconNode:c=[],icon:u={node:c,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:b=2,absoluteStrokeWidth:y=!1,nonScalingStroke:C=!1,color:h="currentColor",className:g=""}=Vb()??{},m=Gb(d),[x,L,I=[]]=_b(u,{color:e??h,width:t??a??p,height:i??a??p,strokeWidth:r??b,absoluteStrokeWidth:o??y,nonScalingStroke:n??C,className:il(g,l),hasA11yProp:m,attributes:d});return(0,rl.createElement)(x,{ref:f,...L},[...I.map(([k,D])=>(0,rl.createElement)(k,D)),...Array.isArray(s)?s:[s]])});function Ya(e,a=[],t=[]){let i=typeof e=="string"?Ob(e,a,t):e,r=(0,wu.forwardRef)(({className:o,...n},l)=>(0,wu.createElement)(jb,{ref:l,icon:i,className:o,...n}));return i.name&&(r.displayName=Ub(i.name)),r}var Xb={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};Xb.node;var ol=Ya(Xb);var Wb={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};Wb.node;var nl=Ya(Wb);var Qb={name:"external-link",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]};Qb.node;var ll=Ya(Qb);var Zb={name:"maximize-2",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]};Zb.node;var sl=Ya(Zb);var Kb={name:"mic",size:24,node:[["path",{d:"M12 19v3",key:"npa21l"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3",key:"s6n7sd"}]]};Kb.node;var ul=Ya(Kb);var Yb={name:"square",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]};Yb.node;var dl=Ya(Yb);var Jb={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};Jb.node;var cl=Ya(Jb);var Nt=fe(Ve(),1),up=1.75,dp=1.65;function Lu({size:e=16,className:a,strokeWidth:t=up}){return(0,Nt.jsx)(cl,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function $b({size:e=14,className:a,strokeWidth:t=up}){return(0,Nt.jsx)(dl,{size:e,strokeWidth:t,fill:"currentColor",className:a,"aria-hidden":"true",focusable:"false"})}function e0({size:e=15,className:a,strokeWidth:t=dp}){return(0,Nt.jsx)(ul,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function a0({size:e=13,className:a,strokeWidth:t=dp}){return(0,Nt.jsx)(ll,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function ti({size:e=12,className:a,strokeWidth:t=2}){return(0,Nt.jsx)(ol,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function cp({size:e=12,className:a,strokeWidth:t=up}){return(0,Nt.jsx)(nl,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function fl({size:e=13,className:a,strokeWidth:t=dp}){return(0,Nt.jsx)(sl,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function _o({size:e=14,className:a}){let t=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,Nt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:a?`dsh-app-center-spinner ${a}`:"dsh-app-center-spinner","aria-hidden":"true",focusable:"false",children:t.map((i,r)=>(0,Nt.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",opacity:Number((.18+r/11*.82).toFixed(2)),transform:`rotate(${i} 8 8)`},i))})}var ce=fe(Ve(),1);function YS({children:e}){return me.default.createElement(me.default.Fragment,null,e)}function JS(){return!1}function $S(){return YS}var i0={default:null,routableProviders:[],groups:[],failures:[]};async function r0(e,a){return a?a():e?e.fetchCatalog():i0}async function o0(e,a){if(a.selectModelOverride){await a.selectModelOverride(e);return}!a.sessionId||!a.modelBridge||await a.modelBridge.applySessionModel(a.sessionId,e)}function eC(e){let a=e,t=new Set,i=()=>{for(let r of t)r()};return{getSnapshot:()=>a,subscribe:r=>(t.add(r),()=>{t.delete(r)}),set:r=>{a=r,i()},patch:r=>{a={...a,...r},i()}}}function t0(e,a){return e===a?!0:!e||!a?!1:e.provider===a.provider&&e.model===a.model&&(e.reasoningEffort??void 0)===(a.reasoningEffort??void 0)}function aC({modelBridge:e,entry:a,sessionId:t,value:i,disabled:r,autoSelectDefault:o=!0,onChange:n}){let l=(0,me.useRef)(n);l.current=n;let s=(0,me.useRef)(i);s.current=i;let c=(0,me.useSyncExternalStore)((0,me.useCallback)(m=>e.subscribeSessions(m),[e]),(0,me.useCallback)(()=>e.getSessionsSnapshot(),[e])),u=(0,me.useMemo)(()=>{if(!t||typeof a.inject!="function")return null;c?.byId?.[t];try{let m=a.inject(t);if(m&&typeof m.available=="boolean"&&m.directory&&typeof m.directory.getSnapshot=="function"&&typeof m.directory.subscribe=="function"&&typeof m.load=="function"&&typeof m.select=="function")return m}catch{}return null},[a,t,c]),d=(0,me.useMemo)(()=>eC({current:i,routable:null,groups:[],failures:[],status:"idle",pending:null,error:null}),[e]);(0,me.useEffect)(()=>{if(u)return;let m=d.getSnapshot();if(i&&!t0(m.current,i)){let x=m.groups.length>0?m.groups.some(L=>L.id===i.provider&&L.models.some(I=>I.id===i.model)):m.routable;d.patch({current:i,routable:x})}},[u,i,d]);let f=(0,me.useCallback)(()=>{d.getSnapshot().status!=="loading"&&(d.patch({status:"loading",error:null}),r0(e).then(x=>{let L=s.current??d.getSnapshot().current??x.default,I=L?x.groups.some(k=>k.id===L.provider&&k.models.some(D=>D.id===L.model)):null;d.set({current:L,routable:I,groups:x.groups,failures:x.failures,status:"ready",pending:null,error:null}),o&&!s.current&&x.default&&l.current(x.default)}).catch(x=>{d.patch({status:"error",error:x instanceof Error?x.message:String(x)})}))},[e,d,o]);(0,me.useEffect)(()=>{if(u){u.load();return}return f(),e.subscribeRemote(()=>{d.getSnapshot().groups.length===0&&f()})},[e,u,f,d]),(0,me.useEffect)(()=>{if(!u)return;let m=()=>{let x=u.directory.getSnapshot()?.current;x&&!t0(x,s.current)&&l.current(x)};return m(),u.directory.subscribe(m)},[u]);let p=(0,me.useCallback)(async m=>{let L=d.getSnapshot().groups.find(k=>k.id===m.provider)?.models.find(k=>k.id===m.model),I={provider:m.provider,model:m.model,...m.reasoningEffort!==void 0?{reasoningEffort:m.reasoningEffort}:L?.reasoning?.defaultEffort!==void 0?{reasoningEffort:L.reasoning.defaultEffort}:{}};d.patch({status:"selecting",pending:I,error:null});try{return t&&await o0(I,{modelBridge:e,sessionId:t}),await l.current(I),d.patch({current:I,routable:!0,status:"ready",pending:null,error:null}),{ok:!0,value:void 0}}catch(k){let D=k instanceof Error?k.message:String(k);return d.patch({status:"error",pending:null,error:D}),{ok:!1,error:{code:"app-center/select-failed",message:D}}}},[e,t,d]),b=(0,me.useMemo)(()=>e.bindLocale(a.locale||"model"),[e,a.locale]),y=(0,me.useCallback)((m,x,L)=>{let k=e.getSlotEntries(m)[0];if(k&&typeof k.component=="function"){let U=k.component,H=k.locale?e.bindLocale(k.locale):b;return me.default.createElement(U,{...x,t:H})}return L&&"fallback"in L?L.fallback:x.model?.name??null},[e,b]),C=(0,me.useCallback)(m=>{try{let x=e.resolveLocaleText?.(m);if(typeof x=="string")return x}catch{}return typeof m=="string"?m:""},[e]),h=a.component,g=u??{available:!0,directory:d,load:f,select:p};return me.default.createElement(h,{locked:r,available:g.available,directory:g.directory,load:g.load,select:g.select,resolveText:C,t:b,renderSlot:y,useMobile:JS,useDocumentPortal:$S})}var fp=class extends me.default.Component{constructor(a){super(a),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?this.props.fallback:this.props.children}};function tC({modelBridge:e,t:a,sessionId:t,value:i,disabled:r=!1,compact:o=!1,autoSelectDefault:n=!0,menuPlacement:l="up",onChange:s,loadCatalogOverride:c,selectModelOverride:u}){let[d,f]=(0,me.useState)(i0),[p,b]=(0,me.useState)(!1),[y,C]=(0,me.useState)(!1),[h,g]=(0,me.useState)(!1),[m,x]=(0,me.useState)("root"),[L,I]=(0,me.useState)(""),[k,D]=(0,me.useState)(null),U=(0,me.useRef)(null),H=(0,me.useRef)(null),K=(0,me.useCallback)(async()=>{b(!0),D(null);try{let w=await r0(e,c);f(w),n&&!i&&w.default&&s(w.default)}catch(w){D(w instanceof Error?w.message:String(w))}finally{b(!1)}},[e,c,i,s,n]);(0,me.useEffect)(()=>{K()},[e,c]),(0,me.useEffect)(()=>{if(!h)return;let w=Q=>{U.current&&!U.current.contains(Q.target)&&(g(!1),x("root"))},R=Q=>{Q.key==="Escape"&&(Q.preventDefault(),m!=="root"?x("root"):g(!1))};return document.addEventListener("mousedown",w),document.addEventListener("keydown",R),()=>{document.removeEventListener("mousedown",w),document.removeEventListener("keydown",R)}},[h,m]),(0,me.useEffect)(()=>{h&&m==="model"&&H.current?.focus()},[h,m]);let F=i??d.default,re=(0,me.useMemo)(()=>d.groups.flatMap(w=>w.models.map(R=>({group:w,model:R}))),[d.groups]),B=(0,me.useMemo)(()=>{if(F)return re.find(w=>w.group.id===F.provider&&w.model.id===F.model)},[re,F]),j=B?.model.reasoning,J=F?.reasoningEffort??j?.defaultEffort,X=(0,me.useMemo)(()=>{if(!(!j||!J))return j.efforts.find(w=>w.id===J)?.name??J},[j,J]),Z=(0,me.useMemo)(()=>{let w=L.trim().toLowerCase();return w?d.groups.map(R=>({...R,models:R.models.filter(Q=>Q.name.toLowerCase().includes(w)||Q.id.toLowerCase().includes(w)||R.name.toLowerCase().includes(w))})).filter(R=>R.models.length>0):d.groups},[d.groups,L]),P=async w=>{D(null),C(!0);try{await o0(w,{modelBridge:e,sessionId:t,selectModelOverride:u}),await s(w),g(!1),x("root")}catch(R){D(R instanceof Error?R.message:String(R))}finally{C(!1)}},M=B?.model.name??F?.model??a(p?"modelLoading":"modelDefault"),z=re.length>4;return(0,ce.jsxs)("div",{ref:U,className:o?"dsh-app-center-model-wrap dsh-app-center-model-wrap-compact":"dsh-app-center-model-wrap",children:[(0,ce.jsxs)("button",{type:"button",className:"dsh-app-center-model-trigger",disabled:r||y,"aria-haspopup":"menu","aria-expanded":h,title:X?`${M} \xB7 ${X}`:M,onClick:()=>{h?(g(!1),x("root")):(I(""),x(j?"root":"model"),g(!0),K())},children:[(0,ce.jsx)("span",{className:"dsh-app-center-model-name",children:M}),X&&(0,ce.jsx)("span",{className:"dsh-app-center-model-effort",children:X}),y?(0,ce.jsx)(_o,{size:11}):(0,ce.jsx)("svg",{className:"dsh-app-center-model-chevron","data-open":h?"true":void 0,width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ce.jsx)("path",{d:"M4.5 6.25L8 9.75l3.5-3.5"})})]}),h&&(0,ce.jsxs)("div",{className:"dsh-app-center-model-menu","data-placement":l,role:"menu","aria-label":a("modelMenuAria"),children:[m==="root"&&(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>x("model"),children:[(0,ce.jsx)("span",{className:"dsh-app-center-model-row-label",children:a("modelLabel")}),(0,ce.jsx)("span",{className:"dsh-app-center-model-row-val",children:M}),(0,ce.jsx)(cp,{size:12})]}),j&&(0,ce.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>x("effort"),children:[(0,ce.jsx)("span",{className:"dsh-app-center-model-row-label",children:a("modelEffortLabel")}),(0,ce.jsx)("span",{className:"dsh-app-center-model-row-val",children:X??a("modelEffortDefault")}),(0,ce.jsx)(cp,{size:12})]})]}),m==="model"&&(0,ce.jsxs)(ce.Fragment,{children:[j&&(0,ce.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,ce.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>x("root"),children:["\u2039 ",a("modelLabel")]})}),z&&(0,ce.jsx)("div",{className:"dsh-app-center-model-search-row",children:(0,ce.jsx)("input",{ref:H,type:"text",className:"dsh-app-center-model-search",value:L,placeholder:a("modelSearchPlaceholder"),onChange:w=>I(w.target.value)})}),p&&d.groups.length===0&&(0,ce.jsx)("div",{className:"dsh-app-center-model-status",children:a("modelLoading")}),k&&(0,ce.jsxs)("div",{className:"dsh-app-center-model-err",children:[(0,ce.jsx)("span",{children:k}),(0,ce.jsx)("button",{type:"button",className:"dsh-app-center-model-retry",onClick:()=>void K(),children:a("retryAction")})]}),(0,ce.jsxs)("div",{className:"dsh-app-center-model-groups",children:[Z.map(w=>(0,ce.jsxs)("div",{className:"dsh-app-center-model-group",children:[(0,ce.jsx)("div",{className:"dsh-app-center-model-group-title",children:w.name}),w.models.map(R=>{let Q=F?.provider===w.id&&F?.model===R.id;return(0,ce.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":Q,className:"dsh-app-center-model-opt","data-selected":Q?"true":void 0,disabled:y,onClick:()=>{let ue=Q?F?.reasoningEffort??R.reasoning?.defaultEffort:R.reasoning?.defaultEffort;P({provider:w.id,model:R.id,...ue?{reasoningEffort:ue}:{}})},children:[(0,ce.jsx)("span",{className:"dsh-app-center-model-opt-name",title:R.name,children:R.name}),Q&&(0,ce.jsx)("span",{className:"dsh-app-center-model-check",children:(0,ce.jsx)(ti,{size:13})})]},`${w.id}/${R.id}`)})]},w.id)),!p&&Z.length===0&&(0,ce.jsx)("div",{className:"dsh-app-center-model-status",children:a("modelEmpty")})]})]}),m==="effort"&&j&&F&&(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,ce.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>x("root"),children:["\u2039 ",a("modelEffortLabel")]})}),(0,ce.jsx)("div",{className:"dsh-app-center-model-groups",children:j.efforts.map(w=>{let R=J===w.id;return(0,ce.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":R,className:"dsh-app-center-model-opt","data-selected":R?"true":void 0,disabled:y,onClick:()=>{P({provider:F.provider,model:F.model,reasoningEffort:w.id})},children:[(0,ce.jsx)("span",{className:"dsh-app-center-model-opt-name",children:w.name}),R&&(0,ce.jsx)("span",{className:"dsh-app-center-model-check",children:(0,ce.jsx)(ti,{size:13})})]},w.id)})})]})]})]})}function n0(e){let{modelBridge:a,sessionId:t,value:i,disabled:r=!1,autoSelectDefault:o=!0,onChange:n,loadCatalogOverride:l,selectModelOverride:s}=e,c=(0,me.useMemo)(()=>!a||l||s?null:a.getNativeModelSlotEntry(),[a,l,s]),u=(0,ce.jsx)(tC,{...e});return a&&c?(0,ce.jsx)(fp,{fallback:u,children:(0,ce.jsx)(aC,{modelBridge:a,entry:c,sessionId:t,value:i,disabled:r,autoSelectDefault:o,onChange:n})}):u}var Ja=fe(ta(),1);var pp=fe(Ve(),1),l0=()=>()=>{},iC=()=>{};function rC(e,a,t){let i=(0,Ja.useSyncExternalStore)((0,Ja.useCallback)(c=>e?e.subscribeSessions(c):l0(),[e]),(0,Ja.useCallback)(()=>e?e.getSessionsSnapshot():void 0,[e])),r=(0,Ja.useMemo)(()=>{try{return e?.getTimelineFace(a)}catch{return}},[e,a,i]),o=(0,Ja.useSyncExternalStore)((0,Ja.useCallback)(c=>r?r.subscribe(c):l0(),[r]),(0,Ja.useCallback)(()=>r?r.getSnapshot():iC(),[r])),n=i?.projectionsBySession?.[a]?.values?.timeline,l=i?.byId?.[a]?.running;return{raw:o??n??t,liveRunning:l}}function hp({sessionBridge:e,t:a,sessionId:t,running:i,fallbackTimeline:r,suppressEmptyWorkingPill:o=!1,collapsible:n=!1,defaultCollapsed:l=!1,autoCollapseOnComplete:s=!1,className:c}){let{raw:u,liveRunning:d}=rC(e,t,r),f=d??i,p=(0,Ja.useMemo)(()=>a("cancel")==="Cancel"?"en":"zh",[a]),b=(0,Ja.useMemo)(()=>np(u),[u]),y=(0,Ja.useMemo)(()=>{if(!b||b.trees.length===0)return null;if(b.activeTreeId){let h=b.trees.find(g=>g.id===b.activeTreeId);if(h)return h}return b.trees[b.trees.length-1]??null},[b]);return!(0,Ja.useMemo)(()=>!!(y&&y.tasks.some(h=>h.status!=="retired")),[y])&&!f?o?null:(0,pp.jsx)("p",{className:"dsh-app-center-idle-note",children:a("timelineIdleEmptyDesc")}):(0,pp.jsx)(vu,{timeline:b??u,running:f,title:y?.title?void 0:a("timelineTitle"),locale:p,collapsible:n,defaultCollapsed:l,autoCollapseOnComplete:s,suppressEmptyWorkingPill:o,className:c})}var Te=fe(ta(),1);function oC(e,a,t=16e3){if(e.length===0||a<=0)return new Float32Array(0);if(a===t)return e;let i=a/t,r=Math.max(1,Math.round(e.length/i)),o=new Float32Array(r);for(let n=0;n<r;n+=1){let l=n*i,s=Math.floor(l),c=Math.min(s+1,e.length-1),u=l-s;o[n]=e[s]*(1-u)+e[c]*u}return o}function nC(e,a=16e3){let o=e.length*2,n=new ArrayBuffer(44+o),l=new DataView(n),s=(u,d)=>{for(let f=0;f<d.length;f+=1)l.setUint8(u+f,d.charCodeAt(f))};s(0,"RIFF"),l.setUint32(4,36+o,!0),s(8,"WAVE"),s(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,a,!0),l.setUint32(28,a*1*2,!0),l.setUint16(32,1*2,!0),l.setUint16(34,16,!0),s(36,"data"),l.setUint32(40,o,!0);let c=44;for(let u=0;u<e.length;u+=1){let d=Math.max(-1,Math.min(1,e[u])),f=d<0?Math.round(d*32768):Math.round(d*32767);l.setInt16(c,f,!0),c+=2}return new Uint8Array(n)}function lC(e){let t=[];for(let i=0;i<e.length;i+=32768){let r=e.subarray(i,Math.min(i+32768,e.length)),o="";for(let n=0;n<r.length;n+=1)o+=String.fromCharCode(r[n]);t.push(o)}return btoa(t.join(""))}function sC(e){let a=0;for(let r of e)a+=r.length;let t=new Float32Array(a),i=0;for(let r of e)t.set(r,i),i+=r.length;return t}async function mp(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let a=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),t=window.AudioContext||window.webkitAudioContext;if(!t){for(let u of a.getTracks())u.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let i=new t;if(i.state==="suspended")try{await i.resume()}catch{}let r=i.createMediaStreamSource(a),o=i.createScriptProcessor(4096,1,1),n=i.createGain();n.gain.value=0;let l=[],s=!0;o.onaudioprocess=u=>{if(!s)return;let d=u.inputBuffer.getChannelData(0),f=new Float32Array(d.length);if(f.set(d),l.push(f),e){let p=0;for(let y=0;y<d.length;y+=1)p+=d[y]*d[y];let b=Math.sqrt(p/Math.max(1,d.length));e(Math.min(1,b*5))}},r.connect(o),o.connect(n),n.connect(i.destination);let c=()=>{s=!1;try{o.disconnect()}catch{}try{r.disconnect()}catch{}try{n.disconnect()}catch{}for(let u of a.getTracks())try{u.stop()}catch{}try{i.close()}catch{}};return{cancel:()=>{c()},stop:async()=>{let u=i.sampleRate||48e3;c();let d=sC(l),f=oC(d,u,16e3),p=f.length/16e3;if(p<.25)throw new Error("RECORDING_TOO_SHORT");let b=nC(f,16e3);return{audioBase64:lC(b),durationSeconds:p,byteLength:b.byteLength}}}}var Oe=fe(Ve(),1);function s0(){if(typeof globalThis>"u")return null;let e=globalThis.DSHApp;return e?.stt&&typeof e.stt.recordStart=="function"&&typeof e.stt.recordStop=="function"?e.stt:null}var u0=320,uC=2800;function pl({speechBridge:e,t:a,speechAvailable:t,disabled:i=!1,compact:r=!1,mode:o="hybrid",transcribeAudioOverride:n,onTranscript:l}){let[s,c]=(0,Te.useState)("idle"),[u,d]=(0,Te.useState)("hold"),[f,p]=(0,Te.useState)(0),[b,y]=(0,Te.useState)(0),[C,h]=(0,Te.useState)(null),[g,m]=(0,Te.useState)(0),x=(0,Te.useRef)(null),L=(0,Te.useRef)("idle"),I=(0,Te.useRef)("hold"),k=(0,Te.useRef)(0),D=(0,Te.useRef)("none"),U=(0,Te.useRef)(null),H=(0,Te.useRef)(null),K=(0,Te.useRef)(0);L.current=s,I.current=u,(0,Te.useEffect)(()=>{if(e)return e.subscribeRemote(()=>m(V=>V+1))},[e]);let F=!!s0(),re=t&&(!!n||(e?e.hasSpeechRemote():!1))||F,B=(0,Te.useCallback)(()=>{U.current!==null&&(window.clearInterval(U.current),U.current=null)},[]),j=(0,Te.useCallback)(()=>{H.current!==null&&(window.clearTimeout(H.current),H.current=null)},[]),J=(0,Te.useCallback)((V,ie)=>{j(),h({short:V,detail:ie||V}),c("error"),H.current=window.setTimeout(()=>{h(null),c(te=>te==="error"?"idle":te)},uC)},[j]),X=(0,Te.useCallback)(V=>{V&&(V.kind==="browser"?V.session.cancel():(V.pollTimer!==null&&window.clearInterval(V.pollTimer),V.api.recordCancel?.().catch(()=>{})))},[]);(0,Te.useEffect)(()=>()=>{B(),j(),X(x.current),x.current=null},[X,B,j]);let Z=(0,Te.useCallback)(async()=>{B();let V=x.current;if(x.current=null,!V){c("idle"),y(0),p(0);return}c("transcribing"),p(0);try{let ie="";if(V.kind==="helper"){V.pollTimer!==null&&window.clearInterval(V.pollTimer);let te=await V.api.recordStop({transcribe:!0});typeof te?.text=="string"&&te.text.trim()?ie=te.text.trim():typeof te?.wavBase64=="string"&&te.wavBase64&&(ie=n?await n(te.wavBase64):e?await e.transcribeAudio(te.wavBase64):"")}else{let te=await V.session.stop();ie=n?await n(te.audioBase64):e?await e.transcribeAudio(te.audioBase64):""}ie?(h(null),c("idle"),l(ie)):J(a("voiceEmptyResult"))}catch(ie){let te=ie instanceof Error?ie.message:String(ie);te==="RECORDING_TOO_SHORT"?J(a("voiceTooShort")):te==="SPEECH_UNAVAILABLE"?J(a("voiceUnavailable")):J(a("voiceErrorShort"),Pt(a,"voiceError",{error:te}))}finally{y(0)}},[B,e,l,J,a,n]),P=(0,Te.useCallback)(()=>{B(),j(),L.current==="starting"&&(D.current="cancel"),X(x.current),x.current=null,h(null),c("idle"),p(0),y(0)},[X,j,B]),M=(0,Te.useCallback)(async V=>{if(!(i||!re)&&!(L.current!=="idle"&&L.current!=="error")){j(),h(null),p(0),y(0),d(V),I.current=V,D.current="none",k.current=Date.now(),c("starting");try{let ie,te=s0();if(te)try{await te.recordStart();let q=typeof te.recordLevel=="function"?window.setInterval(()=>{te.recordLevel?.().then(S=>{typeof S?.level=="number"&&p(S.level)}).catch(()=>{})},120):null;ie={kind:"helper",api:te,pollTimer:q}}catch{ie={kind:"browser",session:await mp(S=>p(S))}}else ie={kind:"browser",session:await mp(S=>p(S))};let Xe=D.current;if(D.current="none",Xe==="cancel"){X(ie),c("idle");return}if(x.current=ie,K.current=Date.now(),Xe==="finish"){await Z();return}Xe==="lock"&&(d("locked"),I.current="locked"),c("recording"),B(),U.current=window.setInterval(()=>{y((Date.now()-K.current)/1e3)},100)}catch(ie){D.current="none";let te=ie instanceof Error?ie.message:String(ie);/Permission|NotAllowed|denied/i.test(te)?J(a("voicePermissionDenied"),te):J(a("voiceErrorShort"),Pt(a,"voiceError",{error:te}))}}},[X,re,j,B,i,Z,J,a]);(0,Te.useEffect)(()=>{if(s!=="recording"||u!=="locked")return;let V=ie=>{ie.key==="Escape"&&(ie.preventDefault(),P())};return window.addEventListener("keydown",V),()=>window.removeEventListener("keydown",V)},[s,u,P]);let z=(0,Te.useCallback)(V=>{if(!(V.button!==0&&V.pointerType==="mouse")&&(V.preventDefault(),!(i||!re||L.current==="transcribing"))){if(L.current==="recording"&&I.current==="locked"){Z();return}if(L.current==="starting"&&I.current==="locked"){P();return}if(o==="toggle"){M("locked");return}try{V.currentTarget.setPointerCapture(V.pointerId)}catch{}M("hold")}},[M,P,re,i,Z,o]),w=(0,Te.useCallback)(V=>{try{V.currentTarget.hasPointerCapture(V.pointerId)&&V.currentTarget.releasePointerCapture(V.pointerId)}catch{}if(o==="toggle"||I.current==="locked")return;let ie=Date.now()-k.current;if(L.current==="starting"){o==="hybrid"&&ie<u0?(D.current="lock",d("locked"),I.current="locked"):D.current="cancel";return}L.current==="recording"&&(o==="hybrid"&&ie<u0?(d("locked"),I.current="locked"):Z())},[Z,o]),R=(0,Te.useCallback)(V=>{if(V.key==="Escape"&&(L.current==="recording"||L.current==="starting")){V.preventDefault(),P();return}(V.key===" "||V.key==="Enter")&&!V.repeat&&(V.preventDefault(),L.current==="recording"?Z():(L.current==="idle"||L.current==="error")&&M(o==="hold"?"hold":"locked"))},[M,P,Z,o]),Q=(0,Te.useCallback)(V=>{o==="hold"&&(V.key===" "||V.key==="Enter")&&(V.preventDefault(),L.current==="recording"&&Z())},[Z,o]),ue=a(o==="hold"?"voiceHoldOnlyLabel":o==="toggle"?"voiceToggleOnlyLabel":"voiceHoldLabel"),O=s==="recording"&&u==="locked",G=s==="recording"&&u==="hold",ne=re?s==="recording"?O?"recording-locked":"recording":s:"unavailable",oe=re?s==="error"&&C?C.detail:O?a("voiceTapStopLabel"):G?a("voiceReleaseLabel"):o==="hybrid"?a("voiceHybridHint"):ue:a("voiceUnavailable");return(0,Oe.jsxs)("span",{className:r?"dsh-app-center-voice-capsule dsh-app-center-voice-capsule-compact":"dsh-app-center-voice-capsule","data-state":ne,title:oe,children:[(0,Oe.jsx)("button",{type:"button",className:"dsh-app-center-voice-main",disabled:i||!re||s==="transcribing","aria-label":oe,"aria-pressed":s==="recording",onPointerDown:z,onPointerUp:w,onPointerCancel:()=>{I.current!=="locked"&&P()},onKeyDown:R,onKeyUp:Q,children:s==="starting"||s==="transcribing"?(0,Oe.jsxs)(Oe.Fragment,{children:[(0,Oe.jsx)(_o,{size:13}),(0,Oe.jsx)("span",{className:"dsh-app-center-voice-text",children:a(s==="starting"?"voiceStartingLabel":"voiceTranscribing")})]}):s==="recording"?(0,Oe.jsxs)(Oe.Fragment,{children:[O?(0,Oe.jsx)("span",{className:"dsh-app-center-voice-stop-dot","aria-hidden":"true",children:(0,Oe.jsx)($b,{size:9})}):(0,Oe.jsx)("span",{className:"dsh-app-center-voice-rec-dot","aria-hidden":"true"}),(0,Oe.jsx)("span",{className:"dsh-app-center-voice-bars","aria-hidden":"true",children:[.55,.95,.72,1,.6].map((V,ie)=>{let te=Math.round(4+Math.min(1,f*V+.14)*10);return(0,Oe.jsx)("span",{className:"dsh-app-center-voice-bar",style:{height:`${te}px`}},ie)})}),(0,Oe.jsxs)("span",{className:"dsh-app-center-voice-timer dsh-app-center-num",children:[b.toFixed(1),"s"]}),(0,Oe.jsx)("span",{className:"dsh-app-center-voice-hint",children:a(O?"voiceTapStopLabel":"voiceReleaseLabel")})]}):s==="error"&&C?(0,Oe.jsxs)(Oe.Fragment,{children:[(0,Oe.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Oe.jsx)("circle",{cx:"8",cy:"8",r:"6"}),(0,Oe.jsx)("path",{d:"M8 5v3.5M8 11h.01"})]}),(0,Oe.jsx)("span",{className:"dsh-app-center-voice-text",role:"alert",children:C.short})]}):(0,Oe.jsxs)(Oe.Fragment,{children:[(0,Oe.jsx)(e0,{size:14}),(0,Oe.jsx)("span",{className:"dsh-app-center-voice-text",children:re?ue:a("voiceUnavailable")})]})}),O&&(0,Oe.jsx)("button",{type:"button",className:"dsh-app-center-voice-cancel","aria-label":a("voiceCancelLabel"),title:a("voiceCancelLabel"),onClick:V=>{V.stopPropagation(),P()},children:(0,Oe.jsx)(Lu,{size:11})})]})}var zt=fe(Ve(),1);function dC(e){return e?{phase:e.phase==="tool"||e.phase==="subagent"?e.phase:"thinking",toolName:e.toolName,detail:e.detail,activeSubagents:e.activeSubagents,recentActions:e.recentActions}:null}function c0(e,a,t){if(t&&e.length<t.minCount)return a?{messages:[...e,{id:t.id,role:"user",text:t.text}],nextOptimistic:t}:{messages:e.length>0?e:[{id:t.id,role:"user",text:t.text}],nextOptimistic:null};if(a&&e.length>0){let i=e.length-1,r=e[i];if(r.role==="assistant"&&!r.streaming){let o=e.slice();return o[i]={...r,streaming:!0},{messages:o,nextOptimistic:null}}}return{messages:e,nextOptimistic:null}}function f0({sessionBridge:e,modelBridge:a,speechBridge:t,t:i,sessionId:r,appName:o,initialPrompt:n,isRunning:l,isCompleted:s,elapsedSec:c,lastError:u,notice:d,messages:f,lastAssistantText:p,fallbackNarrative:b,liveActivity:y,fallbackTimeline:C,approvalNode:h,askNode:g,compactMode:m=!1,steerText:x,sendingSteer:L,stopping:I,speechAvailable:k=!1,transcribeAudioOverride:D,onSteerChange:U,onSendSteer:H,onStop:K,selectedModel:F,onModelChange:re,loadCatalogOverride:B,selectModelOverride:j,launching:J=!1,onLaunchBuiltApp:X,onOpenAppDetail:Z}){let P=(0,d0.useMemo)(()=>i("cancel")==="Cancel"?"en":"zh",[i]),M=l&&!g&&!h,z=(p??"").trim(),w=ue=>{let O=x.trim();U(O?`${O} ${ue}`:ue)},R=e?(0,zt.jsx)(hp,{sessionBridge:e,t:i,sessionId:r,running:l,fallbackTimeline:C,suppressEmptyWorkingPill:M||!!z,collapsible:!0,defaultCollapsed:s&&!l,autoCollapseOnComplete:!0}):C!=null?(0,zt.jsx)(hp,{t:i,sessionId:r,running:l,fallbackTimeline:C,suppressEmptyWorkingPill:!0,collapsible:!0,defaultCollapsed:s&&!l,autoCollapseOnComplete:!0}):null,Q=(0,zt.jsxs)(zt.Fragment,{children:[(0,zt.jsx)(n0,{modelBridge:a,t:i,sessionId:r,value:F,compact:!0,disabled:L,onChange:re,loadCatalogOverride:B,selectModelOverride:j}),(t||D)&&(0,zt.jsx)(pl,{speechBridge:t,t:i,speechAvailable:k,variant:"pill",compact:!0,disabled:L,transcribeAudioOverride:D,onTranscript:w})]});return(0,zt.jsx)("div",{className:m?"dsh-app-center-build-container dsh-app-center-build-container-compact":"dsh-app-center-build-container",children:(0,zt.jsx)(Bb,{mode:"build",locale:P,compactMode:m,stepDisplayMode:"concise",collapsedReplyMode:"final-only",timelineAutoCollapse:!0,showHeader:!1,appName:o,initialPrompt:n,messages:f,lastAssistantText:p,fallbackNarrative:b,liveActivity:dC(y),customTimelineNode:R,approvalNode:h,askNode:g,isRunning:l,isCompleted:s,elapsedSec:c,lastError:u,notice:d,launching:J,onLaunchBuiltApp:X,onOpenAppDetail:Z,completionTitle:o||i("studioCompletionTitle"),completionDescription:i("studioCompletionDesc"),showComposer:!0,showVoice:!1,inputValue:x,onInputChange:U,onSend:(ue,O)=>H(ue,O),onStop:K,sending:L,stopping:I,placeholder:i("studioSteerPlaceholder"),composerTrailing:Q})})}var p0=`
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

/* ---- Unified @deepseek-ai/dsh-app-ui (.dui-*) Mapped Purely to DSH Host Tokens ---- */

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

/* Shared @deepseek-ai/dsh-app-ui WorkflowDagCanvas compact mode (100% theme tokens) */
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
`;var Ze=fe(ta(),1);var A=fe(Ve(),1),gp=900;function xp(e,a){if(typeof a=="string"&&a.trim().length>0)return a;if(typeof e?.html=="string"&&e.html.trim().length>0)return e.html}function vp(e,a){if(typeof a=="string"&&a.trim().length>0)return a.trim();if(typeof e?.path=="string"&&e.path.trim().length>0)return e.path.trim()}function h0({html:e,title:a,variant:t="card",fitMode:i="fit"}){let r=(0,Ze.useRef)(null),[o,n]=(0,Ze.useState)({width:0,height:0});(0,Ze.useEffect)(()=>{let d=r.current;if(!d)return;let f=()=>{let p=d.getBoundingClientRect();n(b=>Math.abs(b.width-p.width)<1&&Math.abs(b.height-p.height)<1?b:{width:p.width,height:p.height})};if(f(),typeof ResizeObserver=="function"){let p=new ResizeObserver(f);return p.observe(d),()=>p.disconnect()}return window.addEventListener("resize",f),()=>window.removeEventListener("resize",f)},[]);let l=i==="fit"&&o.width>0&&o.width<gp,s=l?o.width/gp:1,c=l?{width:`${gp}px`,height:`${Math.max(240,Math.ceil((o.height||240)/s))}px`,transform:`scale(${s})`}:{width:"100%",height:"100%"},u=["dsh-app-center-scaled-viewport",t==="tall"?"dsh-app-center-scaled-viewport-tall":"",t==="compare"?"dsh-app-center-scaled-viewport-compare":""].filter(Boolean).join(" ");return(0,A.jsx)("div",{ref:r,className:u,"data-mode":i,children:(0,A.jsx)("iframe",{className:"dsh-app-center-scaled-iframe",style:c,sandbox:"allow-scripts",srcDoc:e,title:a})})}function Su({t:e,title:a,state:t,tall:i=!1,onZoom:r}){return(0,A.jsxs)("div",{className:"dsh-app-center-visual-frame-box",onClick:o=>o.stopPropagation(),children:[(0,A.jsxs)("div",{className:"dsh-app-center-visual-frame-toolbar",children:[(0,A.jsx)("span",{children:a}),t?.status==="ready"&&t.html&&(0,A.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",onClick:o=>{o.stopPropagation(),r(a,t.html)},children:[(0,A.jsx)(fl,{size:12}),(0,A.jsx)("span",{children:e("askZoomIn")})]})]}),!t||t.status==="loading"?(0,A.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:e("askLoadingVisual")}):t.status==="error"||!t.html?(0,A.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:Pt(e,"askVisualLoadError",{error:t.error??"empty"})}):(0,A.jsx)(h0,{html:t.html,title:a,variant:i?"tall":"card",fitMode:"fit"})]})}function m0({speechBridge:e,t:a,ask:t,speechAvailable:i,loadVisualOverride:r,transcribeAudioOverride:o,onSubmitted:n}){let[l,s]=(0,Ze.useState)(0),[c,u]=(0,Ze.useState)(0),[d,f]=(0,Ze.useState)({}),[p,b]=(0,Ze.useState)({}),[y,C]=(0,Ze.useState)({}),[h,g]=(0,Ze.useState)(!1),[m,x]=(0,Ze.useState)(null),[L,I]=(0,Ze.useState)(null),k=(0,Ze.useId)(),D=(0,Ze.useRef)(null);(0,Ze.useEffect)(()=>{let S=D.current;if(S){if(L){if(!S.open&&typeof S.showModal=="function")try{S.showModal()}catch{}}else if(S.open&&typeof S.close=="function")try{S.close()}catch{}}},[L]),(0,Ze.useEffect)(()=>{s(0),u(0),f({}),b({}),g(!1),x(null),I(null)},[t.key]),(0,Ze.useEffect)(()=>{u(0),I(null)},[l]),(0,Ze.useEffect)(()=>{if(!L)return;let S=N=>{N.key==="Escape"&&(N.preventDefault(),I(null))};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[L]);let U=(0,Ze.useMemo)(()=>{let S=new Set;for(let N of t.questions){let W=N.html,le=xp(N.visual,W),Ee=vp(N.visual,N.visualPath);!le&&Ee&&S.add(Ee);for(let Ie of N.options??[]){let ca=Ie.html,ir=xp(Ie.visual,ca),ii=vp(Ie.visual,Ie.visualPath);!ir&&ii&&S.add(ii)}}return[...S]},[t]);(0,Ze.useEffect)(()=>{let S=!1;for(let N of U)C(le=>le[N]?le:{...le,[N]:{status:"loading"}}),(r?r(N).then(le=>({html:le})):Promise.reject(new Error("Visual loader unavailable"))).then(le=>{S||C(Ee=>({...Ee,[N]:{status:"ready",html:le.html}}))}).catch(le=>{if(S)return;let Ee=le instanceof Error?le.message:String(le);C(Ie=>({...Ie,[N]:{status:"error",error:Ee}}))});return()=>{S=!0}},[r,U]);let H=(0,Ze.useCallback)((S,N,W)=>{let le=xp(S,W);if(le)return{status:"ready",html:le};if(S?.error)return{status:"error",error:S.error};let Ee=vp(S,N);if(Ee)return y[Ee]??{status:"loading"}},[y]),K=t.questions,F=K[l]??K[0];if(!F)return null;let re=d[F.id]??[],B=p[F.id]??"",j=!!F.multiSelect,J=S=>{x(null),f(N=>{let W=N[F.id]??[];if(j){let le=W.includes(S);return{...N,[F.id]:le?W.filter(Ee=>Ee!==S):[...W,S]}}return{...N,[F.id]:[S]}})},X=S=>{x(null),b(N=>({...N,[F.id]:S}))},Z=S=>{x(null),b(N=>{let W=(N[F.id]??"").trim();return{...N,[F.id]:W?`${W} ${S}`:S}})},P=F.html,M=H(F.visual,F.visualPath,P),z=F.options??[],w=z.map(S=>H(S.visual,S.visualPath,S.html)),R=w.some(S=>S!==void 0),Q=z.map((S,N)=>({opt:S,state:w[N]})).filter(S=>S.state!==void 0),ue=M!==void 0||R,O=re.length>0||B.trim().length>0||z.length===0,G=async()=>{if(!O){x(a("askSelectRequired"));return}g(!0),x(null);try{let S=K.map(N=>{let W=d[N.id]??[],le=(p[N.id]??"").trim();return{id:N.id,selected:W,...le?{custom:le}:{}}});t.resolve({answers:S}),n?.()}catch(S){let N=S instanceof Error?S.message:String(S);x(Pt(a,"askSubmitError",{error:N})),g(!1)}},ne=()=>{if(!h){g(!0),x(null);try{let S=a("askLetAiDecidePayload"),N=K.map(W=>({id:W.id,selected:[],custom:S}));t.resolve({answers:N}),n?.()}catch(S){let N=S instanceof Error?S.message:String(S);x(Pt(a,"askSubmitError",{error:N})),g(!1)}}},oe=(0,Ze.useMemo)(()=>{let S=[];return M!==void 0&&S.push({id:"question-visual",title:F.header||F.question,state:M}),z.forEach((N,W)=>{let le=w[W];le!==void 0&&S.push({id:`option-${W}`,title:N.label,optionLabel:N.label,optionIndex:W,state:le})}),S},[F.header,F.question,z,w,M]),be=(S,N="single")=>{let W=R&&oe.some(Ee=>Ee.id===`option-${c}`)?`option-${c}`:oe[0]?.id,le=S||W;le&&I({activeId:le,mode:N,fitMode:"fit"})},V=(S,N)=>{let W=`option-${N}`;oe.some(le=>le.id===W)&&(u(N),I(le=>le?{...le,activeId:W}:null)),J(S.label)},ie=()=>(0,A.jsx)("div",{className:R?"dsh-app-center-ask-option-grid":"dsh-app-center-ask-option-list",children:z.map((S,N)=>{let W=re.includes(S.label),le=w[N];return(0,A.jsxs)("div",{role:j?"checkbox":"radio","aria-checked":W,tabIndex:0,className:"dsh-app-center-ask-option-card","data-selected":W?"true":void 0,onClick:()=>J(S.label),onKeyDown:Ee=>{(Ee.key==="Enter"||Ee.key===" ")&&(Ee.preventDefault(),J(S.label))},children:[(0,A.jsxs)("div",{className:"dsh-app-center-ask-option-head",children:[(0,A.jsxs)("div",{children:[(0,A.jsx)("div",{className:"dsh-app-center-ask-option-label",children:S.label}),S.description&&(0,A.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:S.description})]}),(0,A.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":j?"true":void 0,"data-selected":W?"true":void 0,"aria-hidden":"true",children:W&&(0,A.jsx)(ti,{size:11})})]}),le&&(0,A.jsx)(Su,{t:a,title:S.label,state:le,onZoom:()=>be(`option-${N}`,"single")})]},S.label)})}),te=R?"tabs":F.visualLayout==="split"||M!==void 0?"split":"grid",Xe=()=>{let S=Math.min(c,Math.max(0,z.length-1)),N=z[S],W=w[S];return N?(0,A.jsxs)("div",{className:"dsh-app-center-ask-option-list",children:[(0,A.jsx)("div",{className:"dsh-app-center-tabstrip",role:"tablist",children:z.map((le,Ee)=>{let Ie=re.includes(le.label);return(0,A.jsxs)("button",{type:"button",role:"tab","aria-selected":Ee===S,className:"dsh-app-center-tab","data-selected":Ie?"true":void 0,onClick:()=>{u(Ee),j||J(le.label)},children:[j&&(0,A.jsx)("span",{role:"checkbox","aria-checked":Ie,className:"dsh-app-center-ask-check","data-multi":"true","data-selected":Ie?"true":void 0,onClick:ca=>{ca.stopPropagation(),u(Ee),J(le.label)},children:Ie&&(0,A.jsx)(ti,{size:10})}),(0,A.jsx)("span",{children:le.label}),!j&&Ie&&(0,A.jsx)(ti,{size:11})]},le.label)})}),N.description&&(0,A.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:N.description}),W&&(0,A.jsx)(Su,{t:a,title:N.label,state:W,tall:!0,onZoom:()=>be(`option-${S}`,"single")})]}):null},q=L?oe.find(S=>S.id===L.activeId)??oe[0]:void 0;return(0,A.jsxs)("section",{className:"dsh-app-center-ask-section","aria-live":"polite",children:[(0,A.jsxs)("div",{className:"dsh-app-center-ask-meta-row",children:[(0,A.jsxs)("div",{className:"dsh-app-center-chip-row",children:[(0,A.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:F.header||a("askNeedConfirm")}),ue&&(0,A.jsx)("span",{className:"dsh-app-center-pill",children:a("askVisualBadge")}),(0,A.jsx)("span",{className:"dsh-app-center-pill",children:a(j?"askMultiSelectHint":"askSingleSelectHint")})]}),(0,A.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[oe.length>0&&(0,A.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>be(void 0,"single"),children:[(0,A.jsx)(fl,{size:12}),(0,A.jsx)("span",{children:a("askZoomIn")})]}),Q.length>=2&&(0,A.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>be(void 0,"compare"),children:[(0,A.jsx)(fl,{size:12}),(0,A.jsx)("span",{children:a("askCompareAll")})]}),K.length>1&&(0,A.jsx)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:Pt(a,"askStepProgress",{current:l+1,total:K.length})})]})]}),(0,A.jsxs)("div",{className:"dsh-app-center-ask-title-block",children:[(0,A.jsx)("h2",{className:"dsh-app-center-ask-question",children:F.question}),F.detail&&(0,A.jsx)("p",{className:"dsh-app-center-ask-detail",children:F.detail})]}),oe.length>0&&(0,A.jsxs)("div",{className:"dsh-app-center-ask-narrow-bar",children:[(0,A.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",style:{flex:"1 1 auto"},onClick:()=>be(void 0,"single"),children:[(0,A.jsx)(fl,{size:12}),(0,A.jsx)("span",{children:a("askOpenFullscreen")})]}),Q.length>=2&&(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",onClick:()=>be(void 0,"compare"),children:(0,A.jsx)("span",{children:a("askCompareAll")})})]}),te==="tabs"?Xe():te==="split"&&M?(0,A.jsxs)("div",{className:"dsh-app-center-ask-split",children:[(0,A.jsx)(Su,{t:a,title:F.header||a("askZoomTitle"),state:M,tall:!0,onZoom:()=>be("question-visual","single")}),ie()]}):(0,A.jsxs)(A.Fragment,{children:[M&&(0,A.jsx)(Su,{t:a,title:F.header||a("askZoomTitle"),state:M,tall:!0,onZoom:()=>be("question-visual","single")}),z.length>0&&ie()]}),(0,A.jsxs)("div",{className:"dsh-app-center-ask-custom-row",children:[(0,A.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:B,placeholder:a("askCustomPlaceholder"),onChange:S=>X(S.target.value)}),(e||o)&&(0,A.jsx)(pl,{speechBridge:e,t:a,speechAvailable:i,compact:!0,disabled:h,transcribeAudioOverride:o,onTranscript:Z})]}),m&&(0,A.jsx)("p",{className:"dsh-app-center-notice","data-kind":"error",role:"alert",children:m}),(0,A.jsxs)("div",{className:"dsh-app-center-ask-footer",children:[(0,A.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[K.length>1&&l>0&&(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",disabled:h,onClick:()=>s(S=>Math.max(0,S-1)),children:a("askPrev")}),(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:h,onClick:ne,children:a("askLetAiDecide")})]}),(0,A.jsx)("div",{className:"dsh-app-center-ask-nav",children:K.length>1&&l<K.length-1?(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!O,onClick:()=>s(S=>Math.min(K.length-1,S+1)),children:a("askNext")}):(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:h||!O,onClick:()=>void G(),children:a(h?"askSubmitting":"askSubmit")})})]}),L&&q&&(0,A.jsxs)("dialog",{ref:D,className:"dsh-app-center-fs-overlay","aria-modal":"true","aria-labelledby":k,onCancel:S=>{S.preventDefault(),I(null)},children:[(0,A.jsxs)("div",{className:"dsh-app-center-fs-header",children:[(0,A.jsxs)("div",{className:"dsh-app-center-fs-title-group",children:[(0,A.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:a("askVisualBadge")}),(0,A.jsx)("h3",{id:k,className:"dsh-app-center-fs-title",title:F.question,children:F.question}),K.length>1&&(0,A.jsxs)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:[l+1," / ",K.length]})]}),(0,A.jsxs)("div",{className:"dsh-app-center-dialog-header-actions",children:[L.mode==="compare"&&(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>I(S=>S?{...S,fitMode:S.fitMode==="fit"?"actual":"fit"}:null),children:L.fitMode==="fit"?a("askCompareActual"):a("askCompareFit")}),oe.length>1&&(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>I(S=>S?{...S,mode:S.mode==="compare"?"single":"compare"}:null),children:L.mode==="compare"?a("askSingleView"):a("askCompareAll")}),(0,A.jsx)("button",{type:"button",className:"dsh-app-center-icon-button","aria-label":a("dialogClose"),title:a("dialogClose"),onClick:()=>I(null),children:(0,A.jsx)(Lu,{size:16})})]})]}),L.mode==="compare"?(0,A.jsx)("div",{className:Q.length<=3?"dsh-app-center-compare-body dsh-app-center-compare-body-fill":"dsh-app-center-compare-body",children:(0,A.jsx)("div",{className:Q.length<=3?"dsh-app-center-compare-grid dsh-app-center-compare-grid-fill":"dsh-app-center-compare-grid",style:{"--compare-cols":String(Math.max(1,Math.min(Q.length,3)))},children:Q.map(({opt:S,state:N})=>{let W=re.includes(S.label);return(0,A.jsxs)("div",{className:"dsh-app-center-compare-pane","data-selected":W?"true":void 0,children:[(0,A.jsxs)("div",{className:"dsh-app-center-compare-head",children:[(0,A.jsx)("span",{className:"dsh-app-center-compare-title",title:S.label,children:S.label}),(0,A.jsxs)("button",{type:"button",className:W?"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm":"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>J(S.label),children:[W&&(0,A.jsx)(ti,{size:11}),(0,A.jsx)("span",{children:a(W?"askSelectedOption":"askSelectThisOption")})]})]}),!N||N.status==="loading"?(0,A.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:a("askLoadingVisual")}):N.status==="error"||!N.html?(0,A.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:Pt(a,"askVisualLoadError",{error:N.error??"empty"})}):(0,A.jsx)(h0,{html:N.html,title:S.label,variant:"compare",fitMode:L.fitMode})]},S.label)})})}):(0,A.jsxs)("div",{className:"dsh-app-center-fs-single",children:[z.length>0&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("div",{className:"dsh-app-center-fs-top-strip",role:j?"group":"radiogroup",children:z.map((S,N)=>{let W=re.includes(S.label),le=q.id===`option-${N}`;return(0,A.jsxs)("button",{type:"button",role:j?"checkbox":"radio","aria-checked":W,className:"dsh-app-center-fs-top-btn","data-viewing":le?"true":void 0,"data-selected":W?"true":void 0,onClick:()=>V(S,N),children:[(0,A.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":j?"true":void 0,"data-selected":W?"true":void 0,"aria-hidden":"true",children:W&&(0,A.jsx)(ti,{size:10})}),(0,A.jsx)("span",{className:"dsh-app-center-fs-top-label",children:S.label}),W&&(0,A.jsx)("span",{className:"dsh-app-center-fs-chip",children:a("askSelectedOption")})]},`fs-top-${S.label}`)})}),(0,A.jsxs)("aside",{className:"dsh-app-center-fs-sidebar","aria-label":a("askOptionsHeading"),children:[(0,A.jsxs)("div",{className:"dsh-app-center-fs-sidebar-head",children:[(0,A.jsx)("span",{children:a("askOptionsHeading")}),(0,A.jsx)("span",{className:"dsh-app-center-num",children:z.length})]}),F.detail&&(0,A.jsx)("p",{className:"dsh-app-center-fs-sidebar-detail",children:F.detail}),(0,A.jsx)("div",{className:"dsh-app-center-fs-option-list",role:j?"group":"radiogroup",children:z.map((S,N)=>{let W=re.includes(S.label),le=q.id===`option-${N}`;return(0,A.jsxs)("button",{type:"button",role:j?"checkbox":"radio","aria-checked":W,className:"dsh-app-center-fs-option-card","data-viewing":le?"true":void 0,"data-selected":W?"true":void 0,onClick:()=>V(S,N),children:[(0,A.jsxs)("div",{className:"dsh-app-center-fs-option-top",children:[(0,A.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":j?"true":void 0,"data-selected":W?"true":void 0,"aria-hidden":"true",children:W&&(0,A.jsx)(ti,{size:10})}),(0,A.jsx)("span",{className:"dsh-app-center-fs-option-title",children:S.label}),W&&(0,A.jsx)("span",{className:"dsh-app-center-fs-chip",children:a("askSelectedOption")})]}),S.description&&(0,A.jsx)("p",{className:"dsh-app-center-fs-option-desc",children:S.description})]},`fs-side-${S.label}`)})})]})]}),(0,A.jsx)("div",{className:"dsh-app-center-fs-stage",children:q.state.status==="ready"&&q.state.html?(0,A.jsx)("iframe",{className:"dsh-app-center-lightbox-iframe",sandbox:"allow-scripts",srcDoc:q.state.html,title:q.title}):(0,A.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:q.state.status==="error"?Pt(a,"askVisualLoadError",{error:q.state.error??"empty"}):a("askLoadingVisual")})})]}),(0,A.jsxs)("div",{className:"dsh-app-center-fs-footer",children:[(0,A.jsxs)("div",{className:"dsh-app-center-ask-custom-row",style:{flex:"1 1 220px"},children:[(0,A.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:B,placeholder:a("askCustomPlaceholder"),onChange:S=>X(S.target.value)}),(e||o)&&(0,A.jsx)(pl,{speechBridge:e,t:a,speechAvailable:i,compact:!0,disabled:h,transcribeAudioOverride:o,onTranscript:Z})]}),(0,A.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:h,onClick:ne,children:a("askLetAiDecide")}),K.length>1&&l<K.length-1?(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!O,onClick:()=>s(S=>Math.min(K.length-1,S+1)),children:a("askNext")}):(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:h||!O,onClick:()=>void G(),children:a(h?"askSubmitting":"askSubmit")})]})]})]})]})}var Me=fe(Ve(),1);function cC(e){return e.some(a=>typeof a.visualPath=="string"&&a.visualPath.trim()!==""||a.visual!==void 0?!0:(a.options??[]).some(t=>typeof t.visualPath=="string"&&t.visualPath.trim()!==""||t.visual!==void 0))}var fC=`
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
`,Go=(e,a)=>{let i=zb[e]??e;return a?i.replace(/\{(\w+)\}/g,(r,o)=>a[o]!==void 0?String(a[o]):`{${o}}`):i};function pC({cfg:e}){let[a,t]=(0,Le.useState)(e.appName),[i,r]=(0,Le.useState)(void 0),[o,n]=(0,Le.useState)(!0),[l,s]=(0,Le.useState)(!0),[c,u]=(0,Le.useState)(void 0),[d,f]=(0,Le.useState)(null),[p,b]=(0,Le.useState)(void 0),[y,C]=(0,Le.useState)([]),[h,g]=(0,Le.useState)([]),[m,x]=(0,Le.useState)(null),[L,I]=(0,Le.useState)(!1),[k,D]=(0,Le.useState)(null),[U,H]=(0,Le.useState)(0),[K,F]=(0,Le.useState)(""),[re,B]=(0,Le.useState)(!1),[j,J]=(0,Le.useState)(!1),[X,Z]=(0,Le.useState)(null),[P,M]=(0,Le.useState)(null),[z,w]=(0,Le.useState)(!0),[R,Q]=(0,Le.useState)(!1),ue=(0,Le.useRef)(Date.now()),O=(0,Le.useRef)(!1),G=(0,Le.useRef)(null),ne=(0,Le.useCallback)(async(Ae,_e)=>{let wa=new Headers(_e?.headers||{});wa.set("Authorization",`Bearer ${e.token}`),wa.set("X-DSH-App-Id",e.appId),_e?.body&&!wa.has("Content-Type")&&wa.set("Content-Type","application/json");let $a=await fetch(`${e.httpUrl}${Ae}`,{..._e,headers:wa}),ye=await $a.json().catch(()=>({}));if(!$a.ok)throw new Error(ye.error||`HTTP ${$a.status}`);return ye},[e]);(0,Le.useEffect)(()=>{if(!o)return;let Ae=window.setInterval(()=>{H(Math.max(0,Math.floor((Date.now()-ue.current)/1e3)))},1e3);return()=>window.clearInterval(Ae)},[o]),(0,Le.useEffect)(()=>{let Ae=!1,_e,wa=async()=>{if(Ae)return;let $a=o;try{let ye=await ne(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/status`);if(Ae)return;let ht=!!ye.running;if($a=ht,n(ht),ht&&s(!0),typeof ye.appName=="string"&&ye.appName&&t(ye.appName),typeof ye.initialPrompt=="string"&&ye.initialPrompt&&r(ye.initialPrompt),ye.timeline!==void 0&&ye.timeline!==null&&u(ye.timeline),f(ye.liveActivity??null),typeof ye.lastAssistantText=="string"&&ye.lastAssistantText.trim()&&b(ye.lastAssistantText),Array.isArray(ye.messages)){let wi=Db(ye.messages),rr=c0(wi,ht,G.current);G.current=rr.nextOptimistic,C(rr.messages)}g(Array.isArray(ye.pendingInput)?ye.pendingInput:[]);let et=ye.pendingQuestion;et&&typeof et.key=="string"&&Array.isArray(et.questions)&&et.questions.length>0?x(wi=>wi?.key===et.key?wi:et):x(null),typeof ye.speechAvailable=="boolean"&&I(ye.speechAvailable),D(typeof ye.lastError=="string"?ye.lastError:null)}catch{}Ae||(_e=window.setTimeout(()=>{wa()},$a?1200:3e3))};return wa(),()=>{Ae=!0,_e!==void 0&&window.clearTimeout(_e)}},[ne,e.sessionId]);let oe=(0,Le.useMemo)(()=>!!(m&&cC(m.questions)),[m]);(0,Le.useEffect)(()=>{oe?(R&&Q(!1),O.current||(O.current=!0,window.dshBuildPanel?.expandForVisual({minWidth:860,minHeight:660}).catch(()=>{}))):O.current&&(O.current=!1,window.dshBuildPanel?.restoreFromVisual().catch(()=>{}))},[oe,R]);let be=(0,Le.useCallback)(async Ae=>{let _e=await ne(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/visual?path=${encodeURIComponent(Ae)}`);if(typeof _e.html!="string")throw new Error("Empty HTML visual response");return _e.html},[ne,e.sessionId]),V=(0,Le.useCallback)(async Ae=>{let _e=await ne("/v1/app/iterate/stt",{method:"POST",body:JSON.stringify({audioBase64:Ae})});return String(_e.text??_e.transcript??_e.value?.text??"").trim()},[ne]),ie=(0,Le.useMemo)(()=>m?{key:m.key,sessionId:e.sessionId,questions:m.questions,resolve:Ae=>{ne(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({answers:Ae.answers,callId:m.callId})}).then(()=>{x(null),n(!0),s(!0)}).catch(_e=>{Z({kind:"error",text:_e instanceof Error?_e.message:String(_e)})})},reject:()=>{ne(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({cancel:!0,callId:m.callId})}).catch(()=>{}),x(null)}}:null,[m,ne,e.sessionId]),te=(0,Le.useCallback)(async()=>(await ne("/v1/agent/model-catalog")).catalog??{default:null,routableProviders:[],groups:[],failures:[]},[ne]),Xe=(0,Le.useCallback)(async Ae=>{await ne(`/v1/agent/sessions/${encodeURIComponent(e.sessionId)}/select-model`,{method:"POST",body:JSON.stringify(Ae)})},[ne,e.sessionId]),q=async(Ae,_e)=>{let wa=(Ae??K).trim();if(!wa||re)return;let $a=_e==="steer"||_e==="queue"?_e:o?"steer":"queue";B(!0),Z(null);try{await ne(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/steer`,{method:"POST",body:JSON.stringify({text:wa,mode:$a})});let ye=`bp-opt-${Date.now()}`;C(ht=>{let et=ht.length+1;return G.current={id:ye,text:wa,minCount:et},[...ht,{id:ye,role:"user",text:wa,createdAt:Date.now()}]}),F(""),o||(ue.current=Date.now(),H(0)),n(!0),s(!0),Z({kind:"status",text:Go("studioSteerSent")})}catch(ye){Z({kind:"error",text:ye instanceof Error?ye.message:String(ye)})}finally{B(!1)}},S=async()=>{if(!j){J(!0);try{await ne(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/cancel`,{method:"POST",body:"{}"}),n(!1)}catch{}finally{J(!1)}}},N=()=>{let Ae=!z;w(Ae),window.dshBuildPanel?.setAlwaysOnTop(Ae).catch(()=>{})},W=()=>{let Ae=!R;Q(Ae),window.dshBuildPanel?.setCollapsed(Ae).catch(()=>{})},le=()=>{window.dshBuildPanel?.openAppCenter({view:"create",sessionId:e.sessionId}).catch(()=>{})},Ee=!!ie||h.includes("question"),Ie=h.includes("approval")||h.includes("other"),ca=!o&&!Ee&&!Ie&&l&&!k,ir=Ie?(0,Me.jsxs)("div",{className:"dsh-bp-attention-card",role:"alert",children:[(0,Me.jsx)("span",{children:"\u6784\u5EFA\u52A9\u624B\u9700\u8981\u64CD\u4F5C\u6743\u9650\u786E\u8BA4"}),(0,Me.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",onClick:le,children:(0,Me.jsx)("span",{children:"\u524D\u5F80 APP \u4E2D\u5FC3\u5904\u7406"})})]}):void 0,ii=ie?(0,Me.jsx)(m0,{t:Go,ask:ie,appId:e.appId,speechAvailable:L,loadVisualOverride:be,transcribeAudioOverride:V,onSubmitted:()=>{n(!0),s(!0)}}):void 0,Vo=Ie?"\u5F85\u5BA1\u6279":Ee?"\u5F85\u786E\u8BA4":k?"\u5931\u8D25":o?"\u6784\u5EFA\u4E2D":ca?"\u5DF2\u5B8C\u6210":"\u5C31\u7EEA";return(0,Me.jsxs)("div",{className:"dsh-app-center-page dsh-bp-root",children:[(0,Me.jsx)("style",{children:fC+`
`+p0}),(0,Me.jsxs)("header",{className:"dsh-bp-header","data-dsh-drag":"",children:[(0,Me.jsxs)("div",{className:"dsh-bp-title-group",children:[o&&!Ee&&!Ie?(0,Me.jsx)(_o,{size:12}):(0,Me.jsx)("span",{className:"dsh-app-center-dot","data-state":Ee||Ie?"warn":k?"error":ca?"done":"idle"}),(0,Me.jsx)("span",{className:"dsh-bp-title",title:a,children:a}),(0,Me.jsx)("span",{className:"dsh-app-center-pill",children:Vo})]}),(0,Me.jsxs)("div",{className:"dsh-bp-actions","data-dsh-no-drag":"",children:[(0,Me.jsx)("button",{type:"button",className:"dsh-bp-icon-btn","data-active":z?"true":void 0,title:z?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876","aria-label":z?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876",onClick:N,children:(0,Me.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:z?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Me.jsx)("path",{d:"M5.5 2.25h5l-.65 3.6 1.9 1.9v1.25h-7.5V7.75l1.9-1.9-.65-3.6z"}),(0,Me.jsx)("path",{d:"M8 9v4.75",fill:"none"})]})}),(0,Me.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:R?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761","aria-label":R?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761",onClick:W,children:(0,Me.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:R?(0,Me.jsx)("path",{d:"M4 6l4 4 4-4"}):(0,Me.jsx)("path",{d:"M4 10l4-4 4 4"})})}),(0,Me.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00","aria-label":"\u5728 APP \u4E2D\u5FC3\u6253\u5F00",onClick:le,children:(0,Me.jsx)(a0,{size:13})})]})]}),R?(0,Me.jsxs)("div",{className:"dsh-bp-mini",children:[(0,Me.jsx)("span",{className:"dsh-bp-mini-text",children:p?.split(`
`)[0]||d?.detail||"\u6B63\u5728\u4FEE\u6539\u5E94\u7528\u2026"}),(0,Me.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:W,children:"\u5C55\u5F00"})]}):(0,Me.jsx)("div",{className:"dsh-bp-body",children:(0,Me.jsx)(f0,{t:Go,sessionId:e.sessionId,appId:e.appId,appName:a,initialPrompt:i,isRunning:o,isCompleted:ca,elapsedSec:U,lastError:k,notice:X,messages:y,lastAssistantText:p,fallbackNarrative:Go(ca?"studioNarrativeDone":o?"studioNarrativeWorking":"studioNarrativeIdle"),liveActivity:d,fallbackTimeline:c,approvalNode:ir,askNode:ii,compactMode:!0,steerText:K,sendingSteer:re,stopping:j,speechAvailable:L,transcribeAudioOverride:V,onSteerChange:F,onSendSteer:(Ae,_e)=>void q(Ae,_e),onStop:()=>void S(),selectedModel:P,onModelChange:M,loadCatalogOverride:te,selectModelOverride:Xe})})]})}var g0=document.getElementById("root"),x0=window.__DSH_BUILD_PANEL_CONFIG__;g0&&x0&&(0,v0.createRoot)(g0).render((0,Me.jsx)(pC,{cfg:x0}));})();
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

(()=>{var j0=Object.create;var Pf=Object.defineProperty;var W0=Object.getOwnPropertyDescriptor;var X0=Object.getOwnPropertyNames;var Q0=Object.getPrototypeOf,K0=Object.prototype.hasOwnProperty;var Ht=(e,a)=>()=>(a||e((a={exports:{}}).exports,a),a.exports);var Z0=(e,a,t,i)=>{if(a&&typeof a=="object"||typeof a=="function")for(let r of X0(a))!K0.call(e,r)&&r!==t&&Pf(e,r,{get:()=>a[r],enumerable:!(i=W0(a,r))||i.enumerable});return e};var le=(e,a,t)=>(t=e!=null?j0(Q0(e)):{},Z0(a||!e||!e.__esModule?Pf(t,"default",{value:e,enumerable:!0}):t,e));var Xf=Ht(ge=>{"use strict";var Gd=Symbol.for("react.transitional.element"),Y0=Symbol.for("react.portal"),$0=Symbol.for("react.fragment"),J0=Symbol.for("react.strict_mode"),e1=Symbol.for("react.profiler"),a1=Symbol.for("react.consumer"),t1=Symbol.for("react.context"),i1=Symbol.for("react.forward_ref"),r1=Symbol.for("react.suspense"),o1=Symbol.for("react.memo"),Hf=Symbol.for("react.lazy"),n1=Symbol.for("react.activity"),l1=Symbol.for("react.view_transition"),Nf=Symbol.iterator;function s1(e){return e===null||typeof e!="object"?null:(e=Nf&&e[Nf]||e["@@iterator"],typeof e=="function"?e:null)}var Uf={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},qf=Object.assign,_f={};function Vr(e,a,t){this.props=e,this.context=a,this.refs=_f,this.updater=t||Uf}Vr.prototype.isReactComponent={};Vr.prototype.setState=function(e,a){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,a,"setState")};Vr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Gf(){}Gf.prototype=Vr.prototype;function Vd(e,a,t){this.props=e,this.context=a,this.refs=_f,this.updater=t||Uf}var jd=Vd.prototype=new Gf;jd.constructor=Vd;qf(jd,Vr.prototype);jd.isPureReactComponent=!0;var zf=Array.isArray;function _d(){}var Ye={H:null,A:null,T:null,S:null},Vf=Object.prototype.hasOwnProperty;function Wd(e,a,t){var i=t.ref;return{$$typeof:Gd,type:e,key:a,ref:i!==void 0?i:null,props:t}}function d1(e,a){return Wd(e.type,a,e.props)}function Xd(e){return typeof e=="object"&&e!==null&&e.$$typeof===Gd}function u1(e){var a={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return a[t]})}var Ff=/\/+/g;function qd(e,a){return typeof e=="object"&&e!==null&&e.key!=null?u1(""+e.key):a.toString(36)}function c1(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(_d,_d):(e.status="pending",e.then(function(a){e.status==="pending"&&(e.status="fulfilled",e.value=a)},function(a){e.status==="pending"&&(e.status="rejected",e.reason=a)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Gr(e,a,t,i,r){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var n=!1;if(e===null)n=!0;else switch(o){case"bigint":case"string":case"number":n=!0;break;case"object":switch(e.$$typeof){case Gd:case Y0:n=!0;break;case Hf:return n=e._init,Gr(n(e._payload),a,t,i,r)}}if(n)return r=r(e),n=i===""?"."+qd(e,0):i,zf(r)?(t="",n!=null&&(t=n.replace(Ff,"$&/")+"/"),Gr(r,a,t,"",function(c){return c})):r!=null&&(Xd(r)&&(r=d1(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(Ff,"$&/")+"/")+n)),a.push(r)),1;n=0;var l=i===""?".":i+":";if(zf(e))for(var s=0;s<e.length;s++)i=e[s],o=l+qd(i,s),n+=Gr(i,a,t,o,r);else if(s=s1(e),typeof s=="function")for(e=s.call(e),s=0;!(i=e.next()).done;)i=i.value,o=l+qd(i,s++),n+=Gr(i,a,t,o,r);else if(o==="object"){if(typeof e.then=="function")return Gr(c1(e),a,t,i,r);throw a=String(e),Error("Objects are not valid as a React child (found: "+(a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)+"). If you meant to render a collection of children, use an array instead.")}return n}function Sl(e,a,t){if(e==null)return e;var i=[],r=0;return Gr(e,i,"","",function(o){return a.call(t,o,r++)}),i}function p1(e){if(e._status===-1){var a=e._result,t=a();t.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,t.status===void 0&&(t.status="fulfilled",t.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,t.status===void 0&&(t.status="rejected",t.reason=i))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Of=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function jf(e){var a=Ye.T,t={};t.types=a!==null?a.types:null,Ye.T=t;try{var i=e(),r=Ye.S;r!==null&&r(t,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(_d,Of)}catch(o){Of(o)}finally{a!==null&&t.types!==null&&(a.types=t.types),Ye.T=a}}function Wf(e){var a=Ye.T;if(a!==null){var t=a.types;t===null?a.types=[e]:t.indexOf(e)===-1&&t.push(e)}else jf(Wf.bind(null,e))}var f1={map:Sl,forEach:function(e,a,t){Sl(e,function(){a.apply(this,arguments)},t)},count:function(e){var a=0;return Sl(e,function(){a++}),a},toArray:function(e){return Sl(e,function(a){return a})||[]},only:function(e){if(!Xd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ge.Activity=n1;ge.Children=f1;ge.Component=Vr;ge.Fragment=$0;ge.Profiler=e1;ge.PureComponent=Vd;ge.StrictMode=J0;ge.Suspense=r1;ge.ViewTransition=l1;ge.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ye;ge.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ye.H.useMemoCache(e)}};ge.addTransitionType=Wf;ge.cache=function(e){return function(){return e.apply(null,arguments)}};ge.cacheSignal=function(){return null};ge.cloneElement=function(e,a,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=qf({},e.props),r=e.key;if(a!=null)for(o in a.key!==void 0&&(r=""+a.key),a)!Vf.call(a,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&a.ref===void 0||(i[o]=a[o]);var o=arguments.length-2;if(o===1)i.children=t;else if(1<o){for(var n=Array(o),l=0;l<o;l++)n[l]=arguments[l+2];i.children=n}return Wd(e.type,r,i)};ge.createContext=function(e){return e={$$typeof:t1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:a1,_context:e},e};ge.createElement=function(e,a,t){var i,r={},o=null;if(a!=null)for(i in a.key!==void 0&&(o=""+a.key),a)Vf.call(a,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(r[i]=a[i]);var n=arguments.length-2;if(n===1)r.children=t;else if(1<n){for(var l=Array(n),s=0;s<n;s++)l[s]=arguments[s+2];r.children=l}if(e&&e.defaultProps)for(i in n=e.defaultProps,n)r[i]===void 0&&(r[i]=n[i]);return Wd(e,o,r)};ge.createRef=function(){return{current:null}};ge.forwardRef=function(e){return{$$typeof:i1,render:e}};ge.isValidElement=Xd;ge.lazy=function(e){return{$$typeof:Hf,_payload:{_status:-1,_result:e},_init:p1}};ge.memo=function(e,a){return{$$typeof:o1,type:e,compare:a===void 0?null:a}};ge.startTransition=jf;ge.unstable_useCacheRefresh=function(){return Ye.H.useCacheRefresh()};ge.use=function(e){return Ye.H.use(e)};ge.useActionState=function(e,a,t){return Ye.H.useActionState(e,a,t)};ge.useCallback=function(e,a){return Ye.H.useCallback(e,a)};ge.useContext=function(e){return Ye.H.useContext(e)};ge.useDebugValue=function(){};ge.useDeferredValue=function(e,a){return Ye.H.useDeferredValue(e,a)};ge.useEffect=function(e,a){return Ye.H.useEffect(e,a)};ge.useEffectEvent=function(e){return Ye.H.useEffectEvent(e)};ge.useId=function(){return Ye.H.useId()};ge.useImperativeHandle=function(e,a,t){return Ye.H.useImperativeHandle(e,a,t)};ge.useInsertionEffect=function(e,a){return Ye.H.useInsertionEffect(e,a)};ge.useLayoutEffect=function(e,a){return Ye.H.useLayoutEffect(e,a)};ge.useMemo=function(e,a){return Ye.H.useMemo(e,a)};ge.useOptimistic=function(e,a){return Ye.H.useOptimistic(e,a)};ge.useReducer=function(e,a,t){return Ye.H.useReducer(e,a,t)};ge.useRef=function(e){return Ye.H.useRef(e)};ge.useState=function(e){return Ye.H.useState(e)};ge.useSyncExternalStore=function(e,a,t){return Ye.H.useSyncExternalStore(e,a,t)};ge.useTransition=function(){return Ye.H.useTransition()};ge.version="19.3.1"});var ia=Ht((EC,Qf)=>{"use strict";Qf.exports=Xf()});var rh=Ht(ra=>{"use strict";function Yd(e,a){var t=e.length;e.push(a);e:for(;0<t;){var i=t-1>>>1,r=e[i];if(0<Ll(r,a))e[i]=a,e[t]=r,t=i;else break e}}function Ut(e){return e.length===0?null:e[0]}function kl(e){if(e.length===0)return null;var a=e[0],t=e.pop();if(t!==a){e[0]=t;e:for(var i=0,r=e.length,o=r>>>1;i<o;){var n=2*(i+1)-1,l=e[n],s=n+1,c=e[s];if(0>Ll(l,t))s<r&&0>Ll(c,l)?(e[i]=c,e[s]=t,i=s):(e[i]=l,e[n]=t,i=n);else if(s<r&&0>Ll(c,t))e[i]=c,e[s]=t,i=s;else break e}}return a}function Ll(e,a){var t=e.sortIndex-a.sortIndex;return t!==0?t:e.id-a.id}ra.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Kf=performance,ra.unstable_now=function(){return Kf.now()}):(Qd=Date,Zf=Qd.now(),ra.unstable_now=function(){return Qd.now()-Zf});var Kf,Qd,Zf,ni=[],Ci=[],h1=1,gt=null,Ra=3,$d=!1,Yo=!1,$o=!1,Jd=!1,Jf=typeof setTimeout=="function"?setTimeout:null,eh=typeof clearTimeout=="function"?clearTimeout:null,Yf=typeof setImmediate<"u"?setImmediate:null;function Cl(e){for(var a=Ut(Ci);a!==null;){if(a.callback===null)kl(Ci);else if(a.startTime<=e)kl(Ci),a.sortIndex=a.expirationTime,Yd(ni,a);else break;a=Ut(Ci)}}function eu(e){if($o=!1,Cl(e),!Yo)if(Ut(ni)!==null)Yo=!0,Wr||(Wr=!0,jr());else{var a=Ut(Ci);a!==null&&au(eu,a.startTime-e)}}var Wr=!1,Jo=-1,ah=5,th=-1;function ih(){return Jd?!0:!(ra.unstable_now()-th<ah)}function Kd(){if(Jd=!1,Wr){var e=ra.unstable_now();th=e;var a=!0;try{e:{Yo=!1,$o&&($o=!1,eh(Jo),Jo=-1),$d=!0;var t=Ra;try{a:{for(Cl(e),gt=Ut(ni);gt!==null&&!(gt.expirationTime>e&&ih());){var i=gt.callback;if(typeof i=="function"){gt.callback=null,Ra=gt.priorityLevel;var r=i(gt.expirationTime<=e);if(e=ra.unstable_now(),typeof r=="function"){gt.callback=r,Cl(e),a=!0;break a}gt===Ut(ni)&&kl(ni),Cl(e)}else kl(ni);gt=Ut(ni)}if(gt!==null)a=!0;else{var o=Ut(Ci);o!==null&&au(eu,o.startTime-e),a=!1}}break e}finally{gt=null,Ra=t,$d=!1}a=void 0}}finally{a?jr():Wr=!1}}}var jr;typeof Yf=="function"?jr=function(){Yf(Kd)}:typeof MessageChannel<"u"?(Zd=new MessageChannel,$f=Zd.port2,Zd.port1.onmessage=Kd,jr=function(){$f.postMessage(null)}):jr=function(){Jf(Kd,0)};var Zd,$f;function au(e,a){Jo=Jf(function(){e(ra.unstable_now())},a)}ra.unstable_IdlePriority=5;ra.unstable_ImmediatePriority=1;ra.unstable_LowPriority=4;ra.unstable_NormalPriority=3;ra.unstable_Profiling=null;ra.unstable_UserBlockingPriority=2;ra.unstable_cancelCallback=function(e){e.callback=null};ra.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ah=0<e?Math.floor(1e3/e):5};ra.unstable_getCurrentPriorityLevel=function(){return Ra};ra.unstable_next=function(e){switch(Ra){case 1:case 2:case 3:var a=3;break;default:a=Ra}var t=Ra;Ra=a;try{return e()}finally{Ra=t}};ra.unstable_requestPaint=function(){Jd=!0};ra.unstable_runWithPriority=function(e,a){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var t=Ra;Ra=e;try{return a()}finally{Ra=t}};ra.unstable_scheduleCallback=function(e,a,t){var i=ra.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?i+t:i):t=i,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=t+r,e={id:h1++,callback:a,priorityLevel:e,startTime:t,expirationTime:r,sortIndex:-1},t>i?(e.sortIndex=t,Yd(Ci,e),Ut(ni)===null&&e===Ut(Ci)&&($o?(eh(Jo),Jo=-1):$o=!0,au(eu,t-i))):(e.sortIndex=r,Yd(ni,e),Yo||$d||(Yo=!0,Wr||(Wr=!0,jr()))),e};ra.unstable_shouldYield=ih;ra.unstable_wrapCallback=function(e){var a=Ra;return function(){var t=Ra;Ra=a;try{return e.apply(this,arguments)}finally{Ra=t}}}});var nh=Ht((RC,oh)=>{"use strict";oh.exports=rh()});var dh=Ht(Pa=>{"use strict";var m1=ia();function sh(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ki(){}var Oa={d:{f:ki,r:function(){throw Error(sh(522))},D:ki,C:ki,L:ki,m:ki,X:ki,S:ki,M:ki},p:0,findDOMNode:null},g1=Symbol.for("react.portal"),x1=Symbol.for("react.recoverable"),lh=Symbol.for("react.optimistic_key");function b1(e,a,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:g1,key:i==null?null:i===lh?lh:""+i,children:e,containerInfo:a,implementation:t}}var en=m1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Il(e,a){if(e==="font")return"";if(typeof a=="string")return a==="use-credentials"?a:""}Pa.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Oa;Pa.browser=function(e){return{$$typeof:x1,_reason:e}};Pa.createPortal=function(e,a){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)throw Error(sh(299));return b1(e,a,null,t)};Pa.flushSync=function(e){var a=en.T,t=Oa.p;try{if(en.T=null,Oa.p=2,e)return e()}finally{en.T=a,Oa.p=t,Oa.d.f()}};Pa.preconnect=function(e,a){typeof e=="string"&&(a?(a=a.crossOrigin,a=typeof a=="string"?a==="use-credentials"?a:"":void 0):a=null,Oa.d.C(e,a))};Pa.prefetchDNS=function(e){typeof e=="string"&&Oa.d.D(e)};Pa.preinit=function(e,a){if(typeof e=="string"&&a&&typeof a.as=="string"){var t=a.as,i=Il(t,a.crossOrigin),r=typeof a.integrity=="string"?a.integrity:void 0,o=typeof a.fetchPriority=="string"?a.fetchPriority:void 0;t==="style"?Oa.d.S(e,typeof a.precedence=="string"?a.precedence:void 0,{crossOrigin:i,integrity:r,fetchPriority:o}):t==="script"&&Oa.d.X(e,{crossOrigin:i,integrity:r,fetchPriority:o,nonce:typeof a.nonce=="string"?a.nonce:void 0})}};Pa.preinitModule=function(e,a){if(typeof e=="string")if(typeof a=="object"&&a!==null){if(a.as==null||a.as==="script"){var t=Il(a.as,a.crossOrigin);Oa.d.M(e,{crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}}else a==null&&Oa.d.M(e)};Pa.preload=function(e,a){if(typeof e=="string"&&typeof a=="object"&&a!==null&&typeof a.as=="string"){var t=a.as,i=Il(t,a.crossOrigin);Oa.d.L(e,t,{crossOrigin:i,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,type:typeof a.type=="string"?a.type:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0,referrerPolicy:typeof a.referrerPolicy=="string"?a.referrerPolicy:void 0,imageSrcSet:typeof a.imageSrcSet=="string"?a.imageSrcSet:void 0,imageSizes:typeof a.imageSizes=="string"?a.imageSizes:void 0,media:typeof a.media=="string"?a.media:void 0})}};Pa.preloadModule=function(e,a){if(typeof e=="string")if(a){var t=Il(a.as,a.crossOrigin);Oa.d.m(e,{as:typeof a.as=="string"&&a.as!=="script"?a.as:void 0,crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}else Oa.d.m(e)};Pa.requestFormReset=function(e){Oa.d.r(e)};Pa.unstable_batchedUpdates=function(e,a){return e(a)};Pa.useFormState=function(e,a,t){return en.H.useFormState(e,a,t)};Pa.useFormStatus=function(){return en.H.useHostTransitionStatus()};Pa.version="19.3.1"});var Xr=Ht((NC,ch)=>{"use strict";function uh(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uh)}catch(e){console.error(e)}}uh(),ch.exports=dh()});var Yb=Ht(ld=>{"use strict";var va=nh(),Zm=ia(),v1=Xr();function R(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ym(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function _n(e){for(var a=e,t=a;t&&!t.alternate;)a=t,(a.flags&4098)!==0&&(e=a.return),t=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function $m(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function Jm(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function ph(e){if(_n(e)!==e)throw Error(R(188))}function y1(e){var a=e.alternate;if(!a){if(a=_n(e),a===null)throw Error(R(188));return a!==e?null:e}for(var t=e,i=a;;){var r=t.return;if(r===null)break;var o=r.alternate;if(o===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===o.child){for(o=r.child;o;){if(o===t)return ph(r),e;if(o===i)return ph(r),a;o=o.sibling}throw Error(R(188))}if(t.return!==i.return)t=r,i=o;else{for(var n=!1,l=r.child;l;){if(l===t){n=!0,t=r,i=o;break}if(l===i){n=!0,i=r,t=o;break}l=l.sibling}if(!n){for(l=o.child;l;){if(l===t){n=!0,t=o,i=r;break}if(l===i){n=!0,i=o,t=r;break}l=l.sibling}if(!n)throw Error(R(189))}}if(t.alternate!==i)throw Error(R(190))}if(t.tag!==3)throw Error(R(188));return t.stateNode.current===t?e:a}function eg(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=eg(e),a!==null)return a;e=e.sibling}return null}function Ka(e,a,t,i,r,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,i,r,o)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&Ka(e.child,a,t,i,r,o))return!0;e=e.sibling}return!1}function Cr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function fh(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function ag(e){var a=[null,null],t=Cr(e);return t===null||tg(a,e,t.child,{foundSelf:!1}),a}function tg(e,a,t,i){for(;t!==null;){if(t===a)i.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(i.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&tg(e,a,t.child,i))return!0;t=t.sibling}return!1}function ba(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(R(559))}}var eo=null,Ru=null;function w1(e,a,t){return e===t?!0:e===a?(eo=e,!0):!1}function S1(e,a,t){return e===t?(Ru=e,!1):e===a?(Ru!==null&&(eo=e),!0):!1}function hh(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Pu(e,a,t){for(var i=0,r=e;r;r=t(r))i++;r=0;for(var o=a;o;o=t(o))r++;for(;0<i-r;)e=t(e),i--;for(;0<r-i;)a=t(a),r--;for(;i--;){if(e===a||a!==null&&e===a.alternate)return e;e=t(e),a=t(a)}return null}var Qe=Object.assign,L1=Symbol.for("react.element"),Al=Symbol.for("react.transitional.element"),sn=Symbol.for("react.portal"),ao=Symbol.for("react.fragment"),ig=Symbol.for("react.strict_mode"),Nu=Symbol.for("react.profiler"),rg=Symbol.for("react.consumer"),Wt=Symbol.for("react.context"),Vc=Symbol.for("react.forward_ref"),zu=Symbol.for("react.suspense"),Fu=Symbol.for("react.suspense_list"),jc=Symbol.for("react.memo"),Mi=Symbol.for("react.lazy");Symbol.for("react.scope");var Ou=Symbol.for("react.activity"),C1=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var k1=Symbol.for("react.memo_cache_sentinel"),Hu=Symbol.for("react.view_transition"),I1=Symbol.for("react.recoverable"),mh=Symbol.iterator;function an(e){return e===null||typeof e!="object"?null:(e=mh&&e[mh]||e["@@iterator"],typeof e=="function"?e:null)}var A1=Symbol.for("react.client.reference");function Uu(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===A1?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ao:return"Fragment";case Nu:return"Profiler";case ig:return"StrictMode";case zu:return"Suspense";case Fu:return"SuspenseList";case Ou:return"Activity";case Hu:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case sn:return"Portal";case Wt:return e.displayName||"Context";case rg:return(e._context.displayName||"Context")+".Consumer";case Vc:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case jc:return a=e.displayName||null,a!==null?a:Uu(e.type)||"Memo";case Mi:a=e._payload,e=e._init;try{return Uu(e(a))}catch{}}return null}var dn=Array.isArray,he=Zm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Be=v1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,cr={pending:!1,data:null,method:null,action:null},qu=[],to=-1;function Jt(e){return{current:e}}function Ma(e){0>to||(e.current=qu[to],qu[to]=null,to--)}function ea(e,a){to++,qu[to]=e.current,e.current=a}var Zt=Jt(null),In=Jt(null),Oi=Jt(null),fs=Jt(null);function hs(e,a){switch(ea(Oi,a),ea(In,e),ea(Zt,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?Mm(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=Mm(a),e=Ib(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ma(Zt),ea(Zt,e)}function Lo(){Ma(Zt),Ma(In),Ma(Oi)}function _u(e){var a=e.memoizedState;a!==null&&(Ro._currentValue=a.memoizedState,ea(fs,e)),a=Zt.current;var t=Ib(a,e.type);a!==t&&(ea(In,e),ea(Zt,t))}function ms(e){In.current===e&&(Ma(Zt),Ma(In)),fs.current===e&&(Ma(fs),Ro._currentValue=cr)}var tu,gh;function Ai(e){if(tu===void 0)try{throw Error()}catch(t){var a=t.stack.trim().match(/\n( *(at )?)/);tu=a&&a[1]||"",gh=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+tu+e+gh}var iu=!1;function ru(e,a){if(!e||iu)return"";iu=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(a){var u=function(){throw Error()};if(Object.defineProperty(u.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(u,[])}catch(b){var p=b}Reflect.construct(e,[],u)}else{try{u.call()}catch(b){p=b}u=!1;try{var f=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),u=!0,new e}finally{u&&(f!==void 0?Object.defineProperty(e.prototype,"props",f):delete e.prototype.props)}}}else{try{throw Error()}catch(b){p=b}(u=e())&&typeof u.catch=="function"&&u.catch(function(){})}}catch(b){if(b&&p&&typeof b.stack=="string")return[b.stack,p.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=i.DetermineComponentFrameRoot(),n=o[0],l=o[1];if(n&&l){var s=n.split(`
`),c=l.split(`
`);for(r=i=0;i<s.length&&!s[i].includes("DetermineComponentFrameRoot");)i++;for(;r<c.length&&!c[r].includes("DetermineComponentFrameRoot");)r++;if(i===s.length||r===c.length)for(i=s.length-1,r=c.length-1;1<=i&&0<=r&&s[i]!==c[r];)r--;for(;1<=i&&0<=r;i--,r--)if(s[i]!==c[r]){if(i!==1||r!==1)do if(i--,r--,0>r||s[i]!==c[r]){var d=`
`+s[i].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=i&&0<=r);break}}}finally{iu=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?Ai(t):""}function D1(e,a){switch(e.tag){case 26:case 27:case 5:return Ai(e.type);case 16:return Ai("Lazy");case 13:return e.child!==a&&a!==null?Ai("Suspense Fallback"):Ai("Suspense");case 19:return Ai("SuspenseList");case 0:case 15:return ru(e.type,!1);case 11:return ru(e.type.render,!1);case 1:return ru(e.type,!0);case 31:return Ai("Activity");case 30:return Ai("ViewTransition");default:return""}}function xh(e){try{var a="",t=null;do a+=D1(e,t),t=e,e=e.return;while(e);return a}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Gu=Object.prototype.hasOwnProperty,Wc=va.unstable_scheduleCallback,ou=va.unstable_cancelCallback,M1=va.unstable_shouldYield,T1=va.unstable_requestPaint,lt=va.unstable_now,E1=va.unstable_getCurrentPriorityLevel,og=va.unstable_ImmediatePriority,ng=va.unstable_UserBlockingPriority,gs=va.unstable_NormalPriority,B1=va.unstable_LowPriority,lg=va.unstable_IdlePriority,R1=va.log,P1=va.unstable_setDisableYieldValue,Gn=null,st=null;function Bi(e){if(typeof R1=="function"&&P1(e),st&&typeof st.setStrictMode=="function")try{st.setStrictMode(Gn,e)}catch{}}var dt=Math.clz32?Math.clz32:F1,N1=Math.log,z1=Math.LN2;function F1(e){return e>>>=0,e===0?32:31-(N1(e)/z1|0)|0}var Dl=256,Ml=262144,Tl=4194304;function nr(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function _s(e,a,t){var i=e.pendingLanes;if(i===0)return 0;var r=0,o=e.suspendedLanes,n=e.pingedLanes;e=e.warmLanes;var l=i&134217727;return l!==0?(i=l&~o,i!==0?r=nr(i):(n&=l,n!==0?r=nr(n):t||(t=l&~e,t!==0&&(r=nr(t))))):(l=i&~o,l!==0?r=nr(l):n!==0?r=nr(n):t||(t=i&~e,t!==0&&(r=nr(t)))),r===0?0:a!==0&&a!==r&&(a&o)===0&&(o=r&-r,t=a&-a,o>=t||o===32&&(t&4194048)!==0)?a:r}function Vn(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function sg(e,a){(a&8)!==0&&(a|=a&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=a;0<t;){var i=31-dt(t),r=1<<i;a|=e[i],t&=~r}return a}function O1(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function dg(){var e=Tl;return Tl<<=1,(Tl&62914560)===0&&(Tl=4194304),e}function nu(e){for(var a=[],t=0;31>t;t++)a.push(e);return a}function jn(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function H1(e,a,t,i,r,o){var n=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,c=e.hiddenUpdates;for(t=n&~t;0<t;){var d=31-dt(t),u=1<<d;l[d]=0,s[d]=-1;var p=c[d];if(p!==null)for(c[d]=null,d=0;d<p.length;d++){var f=p[d];f!==null&&(f.lane&=-536870913)}t&=~u}i!==0&&ug(e,i,0),o!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=o&~(n&~a))}function ug(e,a,t){e.pendingLanes|=a,e.suspendedLanes&=~a;var i=31-dt(a);e.entangledLanes|=a,e.entanglements[i]=e.entanglements[i]|1073741824|t&261930}function cg(e,a){var t=e.entangledLanes|=a;for(e=e.entanglements;t;){var i=31-dt(t),r=1<<i;r&a|e[i]&a&&(e[i]|=a),t&=~r}}function pg(e,a){var t=a&-a;return t=(t&42)!==0?1:Xc(t),(t&(e.suspendedLanes|a))!==0?0:t}function Xc(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Qc(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function fg(){var e=Be.p;return e!==0?e:(e=window.event,e===void 0?32:Qb(e.type))}function bh(e,a){var t=Be.p;try{return Be.p=e,a()}finally{Be.p=t}}var vi=Math.random().toString(36).slice(2),Aa="__reactFiber$"+vi,Za="__reactProps$"+vi,zo="__reactContainer$"+vi,vh="__reactEvents$"+vi,U1="__reactListeners$"+vi,q1="__reactHandles$"+vi,yh="__reactResources$"+vi,Wn="__reactMarker$"+vi,xs="__reactLoad$"+vi;function Gs(e){delete e[Aa],delete e[Za],delete e[U1],delete e[q1]}function dr(e){var a;if(a=e[Aa])return a;for(var t=e.parentNode;t;){if(a=t[zo]||t[Aa]){if(t=a.alternate,a.child!==null||t!==null&&t.child!==null)for(e=Fm(e);e!==null;){if(t=e[Aa])return t;e=Fm(e)}return a}e=t,t=e.parentNode}return null}function Fo(e){if(e=e[Aa]||e[zo]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function un(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(R(33))}function fo(e){var a=e[yh];return a||(a=e[yh]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function La(e){e[Wn]=!0}function hg(e){e[xs]=void 0}var mg=new Set,gg={};function kr(e,a){Co(e,a),Co(e+"Capture",a)}function Co(e,a){for(gg[e]=a,e=0;e<a.length;e++)mg.add(a[e])}var _1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),wh={},Sh={};function G1(e){return Gu.call(Sh,e)?!0:Gu.call(wh,e)?!1:_1.test(e)?Sh[e]=!0:(wh[e]=!0,!1)}var Ae=!1;function Lh(){var e=Ae;return Ae=!1,e}function Ql(e,a,t){if(G1(a))if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var i=a.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,t)}}function El(e,a,t){if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,t)}}function li(e,a,t,i){if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(a,t,i)}}function it(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function xg(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function V1(e,a,t){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var r=i.get,o=i.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return r.call(this)},set:function(n){t=""+n,o.call(this,n)}}),Object.defineProperty(e,a,{enumerable:i.enumerable}),{getValue:function(){return t},setValue:function(n){t=""+n},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function Vu(e){if(!e._valueTracker){var a=xg(e)?"checked":"value";e._valueTracker=V1(e,a,""+e[a])}}function bg(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var t=a.getValue(),i="";return e&&(i=xg(e)?e.checked?"true":"false":e.value),e=i,e!==t?(a.setValue(e),!0):!1}var j1=/[\n"\\]/g;function wt(e){return e.replace(j1,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function ju(e,a,t,i,r,o,n,l){e.name="",n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"?e.type=n:e.removeAttribute("type"),a!=null?n==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+it(a)):e.value!==""+it(a)&&(e.value=""+it(a)):n!=="submit"&&n!=="reset"||e.removeAttribute("value"),a!=null?n==="number"&&e.value==a?lu(e,it(e.value)):lu(e,it(a)):t!=null?lu(e,it(t)):i!=null&&e.removeAttribute("value"),r==null&&o!=null&&(e.defaultChecked=!!o),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+it(l):e.removeAttribute("name")}function vg(e,a,t,i,r,o,n,l){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),a!=null||t!=null){if(!(o!=="submit"&&o!=="reset"||a!=null)){Vu(e);return}t=t!=null?""+it(t):"",a=a!=null?""+it(a):t,l||a===e.value||(e.value=a),e.defaultValue=a}i=i??r,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=l?e.checked:!!i,e.defaultChecked=!!i,n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(e.name=n),Vu(e)}function lu(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function ho(e,a,t,i){if(e=e.options,a){a={};for(var r=0;r<t.length;r++)a["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=a.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&i&&(e[t].defaultSelected=!0)}else{for(t=""+it(t),a=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,i&&(e[r].defaultSelected=!0);return}a!==null||e[r].disabled||(a=e[r])}a!==null&&(a.selected=!0)}}function yg(e,a,t){if(a!=null&&(a=""+it(a),a!==e.value&&(e.value=a),t==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=t!=null?""+it(t):""}function wg(e,a,t,i){if(a==null){if(i!=null){if(t!=null)throw Error(R(92));if(dn(i)){if(1<i.length)throw Error(R(93));i=i[0]}t=i}t==null&&(t=""),a=t}t=it(a),e.defaultValue=t,i=e.textContent,i===t&&i!==""&&i!==null&&(e.value=i),Vu(e)}function ko(e,a){if(a){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=a;return}}e.textContent=a}var W1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ch(e,a,t){var i=a.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?i?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":i?e.setProperty(a,t):typeof t!="number"||t===0||W1.has(a)?a==="float"?e.cssFloat=t:e[a]=(""+t).trim():e[a]=t+"px"}function Sg(e,a,t){if(a!=null&&typeof a!="object")throw Error(R(62));if(e=e.style,t!=null){for(var i in t)!t.hasOwnProperty(i)||a!=null&&a.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",Ae=!0);for(var r in a)i=a[r],a.hasOwnProperty(r)&&t[r]!==i&&(Ch(e,r,i),Ae=!0)}else for(var o in a)a.hasOwnProperty(o)&&Ch(e,o,a[o])}function Kc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var X1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Q1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Kl(e){return Q1.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Xt(){}var Wu=null;function Zc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var io=null,mo=null;function kh(e){var a=Fo(e);if(a&&(e=a.stateNode)){var t=e[Za]||null;e:switch(e=a.stateNode,a.type){case"input":if(ju(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),a=t.name,t.type==="radio"&&a!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+wt(""+a)+'"][type="radio"]'),a=0;a<t.length;a++){var i=t[a];if(i!==e&&i.form===e.form){var r=i[Za]||null;if(!r)throw Error(R(90));ju(i,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(a=0;a<t.length;a++)i=t[a],i.form===e.form&&bg(i)}break e;case"textarea":yg(e,t.value,t.defaultValue);break e;case"select":a=t.value,a!=null&&ho(e,!!t.multiple,a,!1)}}}var su=!1;function Lg(e,a,t){if(su)return e(a,t);su=!0;try{var i=e(a);return i}finally{if(su=!1,(io!==null||mo!==null)&&(id(),io&&(a=io,e=mo,mo=io=null,kh(a),e)))for(a=0;a<e.length;a++)kh(e[a])}}function An(e,a){var t=e.stateNode;if(t===null)return null;var i=t[Za]||null;if(i===null)return null;t=i[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(R(231,a,typeof t));return t}var fi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xu=!1;if(fi)try{Qr={},Object.defineProperty(Qr,"passive",{get:function(){Xu=!0}}),window.addEventListener("test",Qr,Qr),window.removeEventListener("test",Qr,Qr)}catch{Xu=!1}var Qr,Ri=null,Yc=null,Zl=null;function Cg(){if(Zl)return Zl;var e,a=Yc,t=a.length,i,r="value"in Ri?Ri.value:Ri.textContent,o=r.length;for(e=0;e<t&&a[e]===r[e];e++);var n=t-e;for(i=1;i<=n&&a[t-i]===r[o-i];i++);return Zl=r.slice(e,1<i?1-i:void 0)}function Yl(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function Bl(){return!0}function Ih(){return!1}function _a(e){function a(t,i,r,o,n){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=o,this.target=n,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(t=e[l],this[l]=t?t(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Bl:Ih,this.isPropagationStopped=Ih,this}return Qe(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Bl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Bl)},persist:function(){},isPersistent:Bl}),a}var Ji={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vs=_a(Ji),Xn=Qe({},Ji,{view:0,detail:0}),K1=_a(Xn),du,uu,tn,js=Qe({},Xn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$c,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==tn&&(tn&&e.type==="mousemove"?(du=e.screenX-tn.screenX,uu=e.screenY-tn.screenY):uu=du=0,tn=e),du)},movementY:function(e){return"movementY"in e?e.movementY:uu}}),Ah=_a(js),Z1=Qe({},js,{dataTransfer:0}),Y1=_a(Z1),$1=Qe({},Xn,{relatedTarget:0}),cu=_a($1),J1=Qe({},Ji,{animationName:0,elapsedTime:0,pseudoElement:0}),ey=_a(J1),ay=Qe({},Ji,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ty=_a(ay),iy=Qe({},Ji,{data:0}),Dh=_a(iy),ry={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},oy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ny={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ly(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=ny[e])?!!a[e]:!1}function $c(){return ly}var sy=Qe({},Xn,{key:function(e){if(e.key){var a=ry[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=Yl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?oy[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$c,charCode:function(e){return e.type==="keypress"?Yl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Yl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),dy=_a(sy),uy=Qe({},js,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Mh=_a(uy),cy=Qe({},Ji,{submitter:0}),py=_a(cy),fy=Qe({},Xn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$c}),hy=_a(fy),my=Qe({},Ji,{propertyName:0,elapsedTime:0,pseudoElement:0}),gy=_a(my),xy=Qe({},js,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),by=_a(xy),vy=Qe({},Ji,{newState:0,oldState:0,source:0}),yy=_a(vy),wy=[9,13,27,32],Jc=fi&&"CompositionEvent"in window,fn=null;fi&&"documentMode"in document&&(fn=document.documentMode);var Sy=fi&&"TextEvent"in window&&!fn,kg=fi&&(!Jc||fn&&8<fn&&11>=fn),Th=" ",Eh=!1;function Ig(e,a){switch(e){case"keyup":return wy.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ag(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ro=!1;function Ly(e,a){switch(e){case"compositionend":return Ag(a);case"keypress":return a.which!==32?null:(Eh=!0,Th);case"textInput":return e=a.data,e===Th&&Eh?null:e;default:return null}}function Cy(e,a){if(ro)return e==="compositionend"||!Jc&&Ig(e,a)?(e=Cg(),Zl=Yc=Ri=null,ro=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return kg&&a.locale!=="ko"?null:a.data;default:return null}}var ky={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Bh(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!ky[e.type]:a==="textarea"}function Dg(e,a,t,i){io?mo?mo.push(i):mo=[i]:io=i,a=Hs(a,"onChange"),0<a.length&&(t=new Vs("onChange","change",null,t,i),e.push({event:t,listeners:a}))}var hn=null,Dn=null;function Iy(e){Lb(e,0)}function Ws(e){var a=un(e);if(bg(a))return e}function Rh(e,a){if(e==="change")return a}var Mg=!1;fi&&(fi?(Pl="oninput"in document,Pl||(pu=document.createElement("div"),pu.setAttribute("oninput","return;"),Pl=typeof pu.oninput=="function"),Rl=Pl):Rl=!1,Mg=Rl&&(!document.documentMode||9<document.documentMode));var Rl,Pl,pu;function Ph(){hn&&(hn.detachEvent("onpropertychange",Tg),Dn=hn=null)}function Tg(e){if(e.propertyName==="value"&&Ws(Dn)){var a=[];Dg(a,Dn,e,Zc(e)),Lg(Iy,a)}}function Ay(e,a,t){e==="focusin"?(Ph(),hn=a,Dn=t,hn.attachEvent("onpropertychange",Tg)):e==="focusout"&&Ph()}function Dy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ws(Dn)}function My(e,a){if(e==="click")return Ws(a)}function Ty(e,a){if(e==="input"||e==="change")return Ws(a)}function Ey(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var ct=typeof Object.is=="function"?Object.is:Ey;function Mn(e,a){if(ct(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var t=Object.keys(e),i=Object.keys(a);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Gu.call(a,r)||!ct(e[r],a[r]))return!1}return!0}function Qu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Nh(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function zh(e,a){var t=Nh(e);e=0;for(var i;t;){if(t.nodeType===3){if(i=e+t.textContent.length,e<=a&&i>=a)return{node:t,offset:a-e};e=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Nh(t)}}function Eg(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?Eg(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function Bg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=Qu(e.document);a instanceof e.HTMLIFrameElement;){try{var t=typeof a.contentWindow.location.href=="string"}catch{t=!1}if(t)e=a.contentWindow;else break;a=Qu(e.document)}return a}function ep(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var By=fi&&"documentMode"in document&&11>=document.documentMode,oo=null,Ku=null,mn=null,Zu=!1;function Fh(e,a,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Zu||oo==null||oo!==Qu(i)||(i=oo,"selectionStart"in i&&ep(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),mn&&Mn(mn,i)||(mn=i,i=Hs(Ku,"onSelect"),0<i.length&&(a=new Vs("onSelect","select",null,a,t),e.push({event:a,listeners:i}),a.target=oo)))}function rr(e,a){var t={};return t[e.toLowerCase()]=a.toLowerCase(),t["Webkit"+e]="webkit"+a,t["Moz"+e]="moz"+a,t}var no={animationend:rr("Animation","AnimationEnd"),animationiteration:rr("Animation","AnimationIteration"),animationstart:rr("Animation","AnimationStart"),transitionrun:rr("Transition","TransitionRun"),transitionstart:rr("Transition","TransitionStart"),transitioncancel:rr("Transition","TransitionCancel"),transitionend:rr("Transition","TransitionEnd")},fu={},Rg={};fi&&(Rg=document.createElement("div").style,"AnimationEvent"in window||(delete no.animationend.animation,delete no.animationiteration.animation,delete no.animationstart.animation),"TransitionEvent"in window||delete no.transitionend.transition);function Ir(e){if(fu[e])return fu[e];if(!no[e])return e;var a=no[e],t;for(t in a)if(a.hasOwnProperty(t)&&t in Rg)return fu[e]=a[t];return e}var Pg=Ir("animationend"),Ng=Ir("animationiteration"),zg=Ir("animationstart"),Ry=Ir("transitionrun"),Py=Ir("transitionstart"),Ny=Ir("transitioncancel"),Fg=Ir("transitionend"),Og=new Map,Yu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Yu.push("scrollEnd");function Et(e,a){Og.set(e,a),kr(a,[e])}var zy=0;function hi(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=Tt.identifierPrefix;var t=zy++;return e="_"+e+"t_"+t.toString(32)+"_",a.autoName=e}function Oh(e){if(e==null||typeof e=="string")return e;var a=null,t=So;if(t!==null)for(var i=0;i<t.length;i++){var r=e[t[i]];if(r!=null){if(r==="none")return"none";a=a==null?r:a+(" "+r)}}return a??e.default}function yi(e,a){return e=Oh(e),a=Oh(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var bs=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},bt=[],lo=0,ap=0;function Xs(){for(var e=lo,a=ap=lo=0;a<e;){var t=bt[a];bt[a++]=null;var i=bt[a];bt[a++]=null;var r=bt[a];bt[a++]=null;var o=bt[a];if(bt[a++]=null,i!==null&&r!==null){var n=i.pending;n===null?r.next=r:(r.next=n.next,n.next=r),i.pending=r}o!==0&&Hg(t,r,o)}}function Qs(e,a,t,i){bt[lo++]=e,bt[lo++]=a,bt[lo++]=t,bt[lo++]=i,ap|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function tp(e,a,t,i){return Qs(e,a,t,i),vs(e)}function Ar(e,a){return Qs(e,null,null,a),vs(e)}function Hg(e,a,t){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t);for(var r=!1,o=e.return;o!==null;)o.childLanes|=t,i=o.alternate,i!==null&&(i.childLanes|=t),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(r=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,r&&a!==null&&(r=31-dt(t),e=o.hiddenUpdates,i=e[r],i===null?e[r]=[a]:i.push(a),a.lane=t|536870912),o):null}function vs(e){if(50<kn)throw kn=0,ls=null,Error(R(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var so={};function Fy(e,a,t,i){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xa(e,a,t,i){return new Fy(e,a,t,i)}function ip(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ci(e,a){var t=e.alternate;return t===null?(t=Xa(e.tag,a,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=a,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,a=e.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Ug(e,a){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,a=t.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function $l(e,a,t,i,r,o){var n=0;if(i=e,typeof i=="function")ip(i)&&(n=1);else if(typeof i=="string")n=dS(e,t,Zt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(i){case Ou:return e=Xa(31,t,a,r),e.elementType=Ou,e.lanes=o,e;case ao:return pr(t.children,r,o,a);case ig:n=8,r|=24;break;case Nu:return e=Xa(12,t,a,r|2),e.elementType=Nu,e.lanes=o,e;case zu:return e=Xa(13,t,a,r),e.elementType=zu,e.lanes=o,e;case Fu:return e=Xa(19,t,a,r),e.elementType=Fu,e.lanes=o,e;case C1:case Hu:return e=r|32,e=Xa(30,t,a,e),e.elementType=Hu,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Wt:n=10;break e;case rg:n=9;break e;case Vc:n=11;break e;case jc:n=14;break e;case Mi:n=16,i=null;break e}n=29,t=Error(R(130,e===null?"null":typeof e,"")),i=null}return a=Xa(n,t,a,r),a.elementType=e,a.type=i,a.lanes=o,a}function pr(e,a,t,i){return e=Xa(7,e,i,a),e.lanes=t,e}function hu(e,a,t){return e=Xa(6,e,null,a),e.lanes=t,e}function qg(e){var a=Xa(18,null,null,0);return a.stateNode=e,a}function mu(e,a,t){return a=Xa(4,e.children!==null?e.children:[],e.key,a),a.lanes=t,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var Hh=new WeakMap;function St(e,a){if(typeof e=="object"&&e!==null){var t=Hh.get(e);return t!==void 0?t:(a={value:e,source:a,stack:xh(a)},Hh.set(e,a),a)}return{value:e,source:a,stack:xh(a)}}var uo=[],co=0,ys=null,Tn=0,vt=[],yt=0,Qi=null,Qt=1,Kt="";function di(e,a){uo[co++]=Tn,uo[co++]=ys,ys=e,Tn=a}function _g(e,a,t){vt[yt++]=Qt,vt[yt++]=Kt,vt[yt++]=Qi,Qi=e;var i=Qt;e=Kt;var r=32-dt(i)-1;i&=~(1<<r),t+=1;var o=32-dt(a)+r;if(30<o){var n=r-r%5;o=(i&(1<<n)-1).toString(32),i>>=n,r-=n,Qt=1<<32-dt(a)+r|t<<r|i,Kt=o+e}else Qt=1<<o|t<<r|i,Kt=e}function Ks(e){e.return!==null&&(di(e,1),_g(e,1,0))}function rp(e){for(;e===ys;)ys=uo[--co],uo[co]=null,Tn=uo[--co],uo[co]=null;for(;e===Qi;)Qi=vt[--yt],vt[yt]=null,Kt=vt[--yt],vt[yt]=null,Qt=vt[--yt],vt[yt]=null}function Gg(e,a){vt[yt++]=Qt,vt[yt++]=Kt,vt[yt++]=Qi,Qt=a.id,Kt=a.overflow,Qi=e}var Ca=null,Je=null,ve=!1,Hi=null,Lt=!1,$u=Error(R(519));function Ki(e){var a=Error(R(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw En(St(a,e)),$u}function Uh(e){var a=e.stateNode,t=e.type,i=e.memoizedProps;switch(a[Aa]=e,a[Za]=i,t){case"dialog":Le("cancel",a),Le("close",a);break;case"iframe":case"object":case"embed":Le("load",a);break;case"video":case"audio":for(t=0;t<Nn.length;t++)Le(Nn[t],a);break;case"source":Le("error",a);break;case"img":case"image":case"link":Le("error",a),Le("load",a);break;case"details":Le("toggle",a);break;case"input":Le("invalid",a),vg(a,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Le("invalid",a);break;case"textarea":Le("invalid",a),wg(a,i.value,i.defaultValue,i.children)}t=i.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||a.textContent===""+t||i.suppressHydrationWarning===!0||kb(a.textContent,t)?(i.popover!=null&&(Le("beforetoggle",a),Le("toggle",a)),i.onScroll!=null&&Le("scroll",a),i.onScrollEnd!=null&&Le("scrollend",a),i.onClick!=null&&(a.onclick=Xt),a=!0):a=!1,a||Ki(e,!0)}function ws(e){for(Ca=e.return;Ca;)switch(Ca.tag){case 5:case 31:case 13:Lt=!1;return;case 27:case 3:Lt=!0;return;default:Ca=Ca.return}}function Kr(e){if(e!==Ca)return!1;if(!ve)return ws(e),ve=!0,!1;var a=e.tag,t;if((t=a!==3&&a!==27)&&((t=a===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||zc(e.type,e.memoizedProps)),t=!t),t&&Je&&Ki(e),ws(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(R(317));Je=zm(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(R(317));Je=zm(e)}else a===27?(a=Je,er(e.type)?(e=Uc,Uc=null,Je=e):Je=a):Je=Ca?Ct(e.stateNode.nextSibling):null;return!0}function gr(){Je=Ca=null,ve=!1}function gu(){var e=Hi;return e!==null&&(ja===null?ja=e:ja.push.apply(ja,e),Hi=null),e}function En(e){Hi===null?Hi=[e]:Hi.push(e)}var Ju=Jt(null),Dr=null,ui=null;function Pi(e,a,t){ea(Ju,a._currentValue),a._currentValue=t}function pi(e){e._currentValue=Ju.current,Ma(Ju)}function Jl(e,a,t){for(;e!==null;){var i=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,i!==null&&(i.childLanes|=a)):i!==null&&(i.childLanes&a)!==a&&(i.childLanes|=a),e===t)break;e=e.return}}function ec(e,a,t,i){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var o=r.dependencies;if(o!==null){var n=r.child;o=o.firstContext;e:for(;o!==null;){var l=o;o=r;for(var s=0;s<a.length;s++)if(l.context===a[s]){o.lanes|=t,l=o.alternate,l!==null&&(l.lanes|=t),Jl(o.return,t,e),i||(n=null);break e}o=l.next}}else if(r.tag===18){if(n=r.return,n===null)throw Error(R(341));n.lanes|=t,o=n.alternate,o!==null&&(o.lanes|=t),Jl(n,t,e),n=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,n=r.alternate,n!==null&&(n.lanes|=t),Jl(r.return,t,e),n=r.child,n=n!==null?n.sibling:null):n=r.child;if(n!==null)n.return=r;else for(n=r;n!==null;){if(n===e){n=null;break}if(r=n.sibling,r!==null){r.return=n.return,n=r;break}n=n.return}r=n}}function xr(e,a,t,i){e=null;for(var r=a,o=!1;r!==null;){if(!o){if((r.flags&524288)!==0)o=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var n=r.alternate;if(n===null)throw Error(R(387));if(n=n.memoizedProps,n!==null){var l=r.type;ct(r.pendingProps.value,n.value)||(e!==null?e.push(l):e=[l])}}else if(r===fs.current){if(n=r.alternate,n===null)throw Error(R(387));n.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Ro):e=[Ro])}r=r.return}return e!==null&&ec(a,e,t,i),a.flags|=262144,e!==null}function Ss(e){for(e=e.firstContext;e!==null;){if(!ct(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function br(e){Dr=e,ui=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Da(e){return Vg(Dr,e)}function Nl(e,a){return Dr===null&&br(e),Vg(e,a)}function Vg(e,a){var t=a._currentValue;if(a={context:a,memoizedValue:t,next:null},ui===null){if(e===null)throw Error(R(308));ui=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else ui=ui.next=a;return t}var Oy=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(t,i){e.push(i)}};this.abort=function(){a.aborted=!0,e.forEach(function(t){return t()})}},Hy=va.unstable_scheduleCallback,Uy=va.unstable_NormalPriority,ha={$$typeof:Wt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function op(){return{controller:new Oy,data:new Map,refCount:0}}function Qn(e){e.refCount--,e.refCount===0&&Hy(Uy,function(){e.controller.abort()})}function qh(e,a){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<a.length;e++){var i=a[e];t.indexOf(i)===-1&&t.push(i)}}}var cn=null;function qy(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var gn=null,ac=0,vr=0,go=null;function _y(e,a){if(gn===null){var t=gn=[];ac=0,vr=Rp(),go={status:"pending",value:void 0,then:function(i){t.push(i)}}}return ac++,a.then(_h,_h),a}function _h(){if(--ac===0&&(cn=null,gn!==null)){go!==null&&(go.status="fulfilled");var e=gn;gn=null,vr=0,go=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function Gy(e,a){var t=[],i={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){i.status="fulfilled",i.value=a;for(var r=0;r<t.length;r++)(0,t[r])(a)},function(r){for(i.status="rejected",i.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),i}var Gh=he.S;he.S=function(e,a){if(sb=lt(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&_y(e,a),cn!==null)for(var t=To;t!==null;)qh(t,cn),t=t.next;if(t=e.types,t!==null){for(var i=To;i!==null;)qh(i,t),i=i.next;if(vr!==0){i=cn,i===null&&(i=cn=[]);for(var r=0;r<t.length;r++){var o=t[r];i.indexOf(o)===-1&&i.push(o)}}}Gh!==null&&Gh(e,a)};var fr=Jt(null);function np(){var e=fr.current;return e!==null?e:Xe.pooledCache}function es(e,a){a===null?ea(fr,fr.current):ea(fr,a.pool)}function jg(){var e=np();return e===null?null:{parent:ha._currentValue,pool:e}}var Oo=Error(R(460)),lp=Error(R(474)),Zs=Error(R(542)),Ls={then:function(){}};function Vh(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Wg(e,a,t){switch(t=e[t],t===void 0?e.push(a):t!==a&&(a.then(Xt,Xt),a=t),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Wh(e),e===void 0&&!("reason"in a)?Error(R(600)):e;default:if(typeof a.status=="string")a.then(Xt,Xt);else{if(e=Xe,e!==null&&100<e.shellSuspendCounter)throw Error(R(482));e=a,e.status="pending",e.then(function(i){if(a.status==="pending"){var r=a;r.status="fulfilled",r.value=i}},function(i){if(a.status==="pending"){var r=a;r.status="rejected",r.reason=i}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Wh(e),e}throw hr=a,Oo}}function lr(e){try{var a=e._init;return a(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(hr=t,Oo):t}}var hr=null;function jh(){if(hr===null)throw Error(R(459));var e=hr;return hr=null,e}function Wh(e){if(e===Oo||e===Zs)throw Error(R(483))}var xo=null,Bn=0;function zl(e){var a=Bn;return Bn+=1,xo===null&&(xo=[]),Wg(xo,e,a)}function Ii(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function Fl(e,a){throw a.$$typeof===L1?Error(R(525)):(e=Object.prototype.toString.call(a),Error(R(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function Xg(e){function a(h,m){if(e){var g=h.deletions;g===null?(h.deletions=[m],h.flags|=16):g.push(m)}}function t(h,m){if(!e)return null;for(;m!==null;)a(h,m),m=m.sibling;return null}function i(h){for(var m=new Map;h!==null;)h.key===null?m.set(h.index,h):m.set(h.key,h),h=h.sibling;return m}function r(h,m){return h=ci(h,m),h.index=0,h.sibling=null,h}function o(h,m,g){return h.index=g,e?(g=h.alternate,g!==null?(g=g.index,g<m?(h.flags|=2,m):g):(h.flags|=134217730,m)):(h.flags|=1048576,m)}function n(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function l(h,m,g,x){return m===null||m.tag!==6?(m=hu(g,h.mode,x),m.return=h,m):(m=r(m,g),m.return=h,m)}function s(h,m,g,x){var w=g.type;return w===ao?(h=d(h,m,g.props.children,x,g.key),Ii(h,g),h):m!==null&&(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Mi&&lr(w)===m.type)?(m=r(m,g.props),Ii(m,g),m.return=h,m):(m=$l(g.type,g.key,g.props,null,h.mode,x),Ii(m,g),m.return=h,m)}function c(h,m,g,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==g.containerInfo||m.stateNode.implementation!==g.implementation?(m=mu(g,h.mode,x),m.return=h,m):(m=r(m,g.children||[]),m.return=h,m)}function d(h,m,g,x,w){return m===null||m.tag!==7?(m=pr(g,h.mode,x,w),m.return=h,m):(m=r(m,g),m.return=h,m)}function u(h,m,g){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=hu(""+m,h.mode,g),m.return=h,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Al:return g=$l(m.type,m.key,m.props,null,h.mode,g),Ii(g,m),g.return=h,g;case sn:return m=mu(m,h.mode,g),m.return=h,m;case Mi:return m=lr(m),u(h,m,g)}if(dn(m)||an(m))return m=pr(m,h.mode,g,null),m.return=h,m;if(typeof m.then=="function")return u(h,zl(m),g);if(m.$$typeof===Wt)return u(h,Nl(h,m),g);Fl(h,m)}return null}function p(h,m,g,x){var w=m!==null?m.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return w!==null?null:l(h,m,""+g,x);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Al:return g.key===w?s(h,m,g,x):null;case sn:return g.key===w?c(h,m,g,x):null;case Mi:return g=lr(g),p(h,m,g,x)}if(dn(g)||an(g))return w!==null?null:d(h,m,g,x,null);if(typeof g.then=="function")return p(h,m,zl(g),x);if(g.$$typeof===Wt)return p(h,m,Nl(h,g),x);Fl(h,g)}return null}function f(h,m,g,x,w){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return h=h.get(g)||null,l(m,h,""+x,w);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Al:return h=h.get(x.key===null?g:x.key)||null,s(m,h,x,w);case sn:return h=h.get(x.key===null?g:x.key)||null,c(m,h,x,w);case Mi:return x=lr(x),f(h,m,g,x,w)}if(dn(x)||an(x))return h=h.get(g)||null,d(m,h,x,w,null);if(typeof x.then=="function")return f(h,m,g,zl(x),w);if(x.$$typeof===Wt)return f(h,m,g,Nl(m,x),w);Fl(m,x)}return null}function b(h,m,g,x){for(var w=null,I=null,A=m,T=m=0,q=null;A!==null&&T<g.length;T++){A.index>T?(q=A,A=null):q=A.sibling;var _=p(h,A,g[T],x);if(_===null){A===null&&(A=q);break}e&&A&&_.alternate===null&&a(h,A),m=o(_,m,T),I===null?w=_:I.sibling=_,I=_,A=q}if(T===g.length)return t(h,A),ve&&di(h,T),w;if(A===null){for(;T<g.length;T++)A=u(h,g[T],x),A!==null&&(m=o(A,m,T),I===null?w=A:I.sibling=A,I=A);return ve&&di(h,T),w}for(A=i(A);T<g.length;T++)q=f(A,h,T,g[T],x),q!==null&&(e&&(_=q.alternate,_!==null&&A.delete(_.key===null?T:_.key)),m=o(q,m,T),I===null?w=q:I.sibling=q,I=q);return e&&A.forEach(function(K){return a(h,K)}),ve&&di(h,T),w}function y(h,m,g,x){if(g==null)throw Error(R(151));for(var w=null,I=null,A=m,T=m=0,q=null,_=g.next();A!==null&&!_.done;T++,_=g.next()){A.index>T?(q=A,A=null):q=A.sibling;var K=p(h,A,_.value,x);if(K===null){A===null&&(A=q);break}e&&A&&K.alternate===null&&a(h,A),m=o(K,m,T),I===null?w=K:I.sibling=K,I=K,A=q}if(_.done)return t(h,A),ve&&di(h,T),w;if(A===null){for(;!_.done;T++,_=g.next())_=u(h,_.value,x),_!==null&&(m=o(_,m,T),I===null?w=_:I.sibling=_,I=_);return ve&&di(h,T),w}for(A=i(A);!_.done;T++,_=g.next())_=f(A,h,T,_.value,x),_!==null&&(e&&(q=_.alternate,q!==null&&A.delete(q.key===null?T:q.key)),m=o(_,m,T),I===null?w=_:I.sibling=_,I=_);return e&&A.forEach(function(G){return a(h,G)}),ve&&di(h,T),w}function C(h,m,g,x){if(typeof g=="object"&&g!==null&&g.type===ao&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Al:e:{for(var w=g.key;m!==null;){if(m.key===w){if(w=g.type,w===ao){if(m.tag===7){t(h,m.sibling),x=r(m,g.props.children),Ii(x,g),x.return=h,h=x;break e}}else if(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Mi&&lr(w)===m.type){t(h,m.sibling),x=r(m,g.props),Ii(x,g),x.return=h,h=x;break e}t(h,m);break}else a(h,m);m=m.sibling}g.type===ao?(x=pr(g.props.children,h.mode,x,g.key),Ii(x,g),x.return=h,h=x):(x=$l(g.type,g.key,g.props,null,h.mode,x),Ii(x,g),x.return=h,h=x)}return n(h);case sn:e:{for(w=g.key;m!==null;){if(m.key===w)if(m.tag===4&&m.stateNode.containerInfo===g.containerInfo&&m.stateNode.implementation===g.implementation){t(h,m.sibling),x=r(m,g.children||[]),x.return=h,h=x;break e}else{t(h,m);break}else a(h,m);m=m.sibling}x=mu(g,h.mode,x),x.return=h,h=x}return n(h);case Mi:return g=lr(g),C(h,m,g,x)}if(dn(g))return b(h,m,g,x);if(an(g)){if(w=an(g),typeof w!="function")throw Error(R(150));return g=w.call(g),y(h,m,g,x)}if(typeof g.then=="function")return C(h,m,zl(g),x);if(g.$$typeof===Wt)return C(h,m,Nl(h,g),x);Fl(h,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,m!==null&&m.tag===6?(t(h,m.sibling),x=r(m,g),x.return=h,h=x):(t(h,m),x=hu(g,h.mode,x),x.return=h,h=x),n(h)):t(h,m)}return function(h,m,g,x){try{Bn=0;var w=C(h,m,g,x);return xo=null,w}catch(A){if(A===Oo||A===Zs)throw A;var I=Xa(29,A,null,h.mode);return I.lanes=x,I.return=h,I}finally{}}}var yr=Xg(!0),Qg=Xg(!1),Ti=!1;function sp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function tc(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ui(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function qi(e,a,t){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(Ee&2)!==0){var r=i.pending;return r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a,a=vs(e),Hg(e,null,t),a}return Qs(e,i,a,t),vs(e)}function xn(e,a,t){if(a=a.updateQueue,a!==null&&(a=a.shared,(t&4194048)!==0)){var i=a.lanes;i&=e.pendingLanes,t|=i,a.lanes=t,cg(e,t)}}function xu(e,a){var t=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,o=null;if(t=t.firstBaseUpdate,t!==null){do{var n={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};o===null?r=o=n:o=o.next=n,t=t.next}while(t!==null);o===null?r=o=a:o=o.next=a}else r=o=a;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:o,shared:i.shared,callbacks:i.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=a:e.next=a,t.lastBaseUpdate=a}var ic=!1;function bn(){if(ic){var e=go;if(e!==null)throw e}}function vn(e,a,t,i){ic=!1;var r=e.updateQueue;Ti=!1;var o=r.firstBaseUpdate,n=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var s=l,c=s.next;s.next=null,n===null?o=c:n.next=c,n=s;var d=e.alternate;d!==null&&(d=d.updateQueue,l=d.lastBaseUpdate,l!==n&&(l===null?d.firstBaseUpdate=c:l.next=c,d.lastBaseUpdate=s))}if(o!==null){var u=r.baseState;n=0,d=c=s=null,l=o;do{var p=l.lane&-536870913,f=p!==l.lane;if(f?(ke&p)===p:(i&p)===p){p!==0&&p===vr&&(ic=!0),d!==null&&(d=d.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var b=e,y=l;p=a;var C=t;switch(y.tag){case 1:if(b=y.payload,typeof b=="function"){u=b.call(C,u,p);break e}u=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=y.payload,p=typeof b=="function"?b.call(C,u,p):b,p==null)break e;u=Qe({},u,p);break e;case 2:Ti=!0}}p=l.callback,p!==null&&(e.flags|=64,f&&(e.flags|=8192),f=r.callbacks,f===null?r.callbacks=[p]:f.push(p))}else f={lane:p,tag:l.tag,payload:l.payload,callback:l.callback,next:null},d===null?(c=d=f,s=u):d=d.next=f,n|=p;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;f=l,l=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);d===null&&(s=u),r.baseState=s,r.firstBaseUpdate=c,r.lastBaseUpdate=d,o===null&&(r.shared.lanes=0),$i|=n,e.lanes=n,e.memoizedState=u}}function Kg(e,a){if(typeof e!="function")throw Error(R(191,e));e.call(a)}function Zg(e,a){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)Kg(t[e],a)}var Zi=Jt(null),Cs=Jt(0);function Xh(e,a){e=bi,ea(Cs,e),ea(Zi,a),bi=e|a.baseLanes}function rc(){ea(Cs,bi),ea(Zi,Zi.current)}function dp(){bi=Cs.current,Ma(Zi),Ma(Cs)}var Ba=Jt(null),Na=null;function _i(e){var a=e.alternate;ea(Ta,Ta.current&1),ea(Ba,e),Na===null&&(a===null||Zi.current!==null||a.memoizedState!==null)&&(Na=e)}function oc(e){ea(Ta,Ta.current),ea(Ba,e),Na===null&&(Na=e)}function Yg(e){e.tag===22?(ea(Ta,Ta.current),ea(Ba,e),Na===null&&(Na=e)):Gi()}function Gi(){ea(Ta,Ta.current),ea(Ba,Ba.current)}function rt(e){Ma(Ba),Na===e&&(Na=null),Ma(Ta)}var Ta=Jt(0);function Rn(e,a){ea(Ba,Ba.current),ea(Ta,a)}function up(e){Ma(Ta),Ma(Ba),Na===e&&(Na=null)}function ks(e){for(var a=e;a!==null;){if(a.tag===13){var t=a.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Hc(t)||Fp(t)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var mi=0,be=null,Ve=null,fa=null,Is=!1,bo=!1,wr=!1,As=0,Pn=0,vo=null,Vy=0;function sa(){throw Error(R(321))}function cp(e,a){if(a===null)return!1;for(var t=0;t<a.length&&t<e.length;t++)if(!ct(e[t],a[t]))return!1;return!0}function pp(e,a,t,i,r,o){return mi=o,be=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,he.H=e===null||e.memoizedState===null?Dx:Mx,wr=!1,o=t(i,r),wr=!1,bo&&(o=Jg(a,t,i,r)),$g(e),o}function $g(e){he.H=Ds;var a=Ve!==null&&Ve.next!==null;if(mi=0,fa=Ve=be=null,Is=!1,Pn=0,vo=null,a)throw Error(R(300));e===null||ma||(e=e.dependencies,e!==null&&Ss(e)&&(ma=!0))}function Jg(e,a,t,i){be=e;var r=0;do{if(bo&&(vo=null),Pn=0,bo=!1,25<=r)throw Error(R(301));if(r+=1,fa=Ve=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}he.H=$y,o=a(t,i)}while(bo);return o}function jy(){var e=he.H,a=e.useState()[0];return a=typeof a.then=="function"?Kn(a):a,e=e.useState()[0],(Ve!==null?Ve.memoizedState:null)!==e&&(be.flags|=1024),a}function fp(){var e=As!==0;return As=0,e}function hp(e,a,t){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~t}function mp(e){if(Is){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}Is=!1}mi=0,fa=Ve=be=null,bo=!1,Pn=As=0,vo=null}function qa(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fa===null?be.memoizedState=fa=e:fa=fa.next=e,fa}function ca(){if(Ve===null){var e=be.alternate;e=e!==null?e.memoizedState:null}else e=Ve.next;var a=fa===null?be.memoizedState:fa.next;if(a!==null)fa=a,Ve=e;else{if(e===null)throw be.alternate===null?Error(R(467)):Error(R(310));Ve=e,e={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},fa===null?be.memoizedState=fa=e:fa=fa.next=e}return fa}function Ys(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Kn(e){var a=Pn;return Pn+=1,vo===null&&(vo=[]),e=Wg(vo,e,a),a=be,(fa===null?a.memoizedState:fa.next)===null&&(a=a.alternate,he.H=a===null||a.memoizedState===null?Dx:Mx),e}function $s(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Kn(e);if(e.$$typeof===I1)return;if(e.$$typeof===Wt)return Da(e)}throw Error(R(438,String(e)))}function gp(e){var a=null,t=be.updateQueue;if(t!==null&&(a=t.memoCache),a==null){var i=be.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(a={data:i.data.map(function(r){return r.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),t===null&&(t=Ys(),be.updateQueue=t),t.memoCache=a,t=a.data[a.index],t===void 0)for(t=a.data[a.index]=Array(e),i=0;i<e;i++)t[i]=k1;return a.index++,t}function gi(e,a){return typeof a=="function"?a(e):a}function as(e){var a=ca();return xp(a,Ve,e)}function xp(e,a,t){var i=e.queue;if(i===null)throw Error(R(311));i.lastRenderedReducer=t;var r=e.baseQueue,o=i.pending;if(o!==null){if(r!==null){var n=r.next;r.next=o.next,o.next=n}a.baseQueue=r=o,i.pending=null}if(o=e.baseState,r===null)e.memoizedState=o;else{a=r.next;var l=n=null,s=null,c=a,d=!1;do{var u=c.lane&-536870913;if(u!==c.lane?(ke&u)===u:(mi&u)===u){var p=c.revertLane;if(p===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),u===vr&&(d=!0);else if((mi&p)===p){c=c.next,p===vr&&(d=!0);continue}else u={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(l=s=u,n=o):s=s.next=u,be.lanes|=p,$i|=p;u=c.action,wr&&t(o,u),o=c.hasEagerState?c.eagerState:t(o,u)}else p={lane:u,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(l=s=p,n=o):s=s.next=p,be.lanes|=u,$i|=u;c=c.next}while(c!==null&&c!==a);if(s===null?n=o:s.next=l,!ct(o,e.memoizedState)&&(ma=!0,d&&(t=go,t!==null)))throw t;e.memoizedState=o,e.baseState=n,e.baseQueue=s,i.lastRenderedState=o}return r===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function bu(e){var a=ca(),t=a.queue;if(t===null)throw Error(R(311));t.lastRenderedReducer=e;var i=t.dispatch,r=t.pending,o=a.memoizedState;if(r!==null){t.pending=null;var n=r=r.next;do o=e(o,n.action),n=n.next;while(n!==r);ct(o,a.memoizedState)||(ma=!0),a.memoizedState=o,a.baseQueue===null&&(a.baseState=o),t.lastRenderedState=o}return[o,i]}function ex(e,a,t){var i=be,r=ca(),o=ve;if(o){if(t===void 0)throw Error(R(407));t=t()}else t=a();var n=!ct((Ve||r).memoizedState,t);if(n&&(r.memoizedState=t,ma=!0),r=r.queue,bp(ix.bind(null,i,r,e),[e]),e=r.getSnapshot!==a||n||fa!==null&&(fa.memoizedState.tag&1)!==0,Io(e?9:8,{destroy:void 0},tx.bind(null,i,r,t,a),null),e){if(i.flags|=2048,Xe===null)throw Error(R(349));o||(mi&127)!==0||ax(i,a,t)}return t}function ax(e,a,t){e.flags|=16384,e={getSnapshot:a,value:t},a=be.updateQueue,a===null?(a=Ys(),be.updateQueue=a,a.stores=[e]):(t=a.stores,t===null?a.stores=[e]:t.push(e))}function tx(e,a,t,i){a.value=t,a.getSnapshot=i,rx(a)&&ox(e)}function ix(e,a,t){return t(function(){rx(a)&&ox(e)})}function rx(e){var a=e.getSnapshot;e=e.value;try{var t=a();return!ct(e,t)}catch{return!0}}function ox(e){var a=Ar(e,2);a!==null&&Qa(a,e,2)}function nc(e){var a=qa();if(typeof e=="function"){var t=e;if(e=t(),wr){Bi(!0);try{t()}finally{Bi(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gi,lastRenderedState:e},a}function nx(e,a,t,i){return e.baseState=t,xp(e,Ve,typeof i=="function"?i:gi)}function Wy(e,a,t,i,r){if(ed(e))throw Error(R(485));if(e=a.action,e!==null){var o={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(n){o.listeners.push(n)}};he.T!==null?t(!0):o.isTransition=!1,i(o),t=a.pending,t===null?(o.next=a.pending=o,lx(a,o)):(o.next=t.next,a.pending=t.next=o)}}function lx(e,a){var t=a.action,i=a.payload,r=e.state;if(a.isTransition){var o=he.T,n={};n.types=o!==null?o.types:null,he.T=n;try{var l=t(r,i),s=he.S;s!==null&&s(n,l),Qh(e,a,l)}catch(c){lc(e,a,c)}finally{o!==null&&n.types!==null&&(o.types=n.types),he.T=o}}else try{o=t(r,i),Qh(e,a,o)}catch(c){lc(e,a,c)}}function Qh(e,a,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(i){Kh(e,a,i)},function(i){return lc(e,a,i)}):Kh(e,a,t)}function Kh(e,a,t){a.status="fulfilled",a.value=t,sx(a),e.state=t,a=e.pending,a!==null&&(t=a.next,t===a?e.pending=null:(t=t.next,a.next=t,lx(e,t)))}function lc(e,a,t){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do a.status="rejected",a.reason=t,sx(a),a=a.next;while(a!==i)}e.action=null}function sx(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function dx(e,a){return a}function Zh(e,a){if(ve){var t=Xe.formState;if(t!==null){e:{var i=be;if(ve){if(Je){a:{for(var r=Je,o=Lt;r.nodeType!==8;){if(!o){r=null;break a}if(r=Ct(r.nextSibling),r===null){r=null;break a}}o=r.data,r=o==="F!"||o==="F"?r:null}if(r){Je=Ct(r.nextSibling),i=r.data==="F!";break e}}Ki(i)}i=!1}i&&(a=t[0])}}return t=qa(),t.memoizedState=t.baseState=a,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:dx,lastRenderedState:a},t.queue=i,t=kx.bind(null,be,i),i.dispatch=t,i=nc(!1),o=Sp.bind(null,be,!1,i.queue),i=qa(),r={state:a,dispatch:null,action:e,pending:null},i.queue=r,t=Wy.bind(null,be,r,o,t),r.dispatch=t,i.memoizedState=e,[a,t,!1]}function Yh(e){var a=ca();return ux(a,Ve,e)}function ux(e,a,t){if(a=xp(e,a,dx)[0],e=as(gi)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var i=Kn(a)}catch(n){throw n===Oo?Zs:n}else i=a;a=ca();var r=a.queue,o=r.dispatch;return t!==a.memoizedState&&(be.flags|=2048,Io(9,{destroy:void 0},Xy.bind(null,r,t),null)),[i,o,e]}function Xy(e,a){e.action=a}function $h(e){var a=ca(),t=Ve;if(t!==null)return ux(a,t,e);ca(),a=a.memoizedState,t=ca();var i=t.queue.dispatch;return t.memoizedState=e,[a,i,!1]}function Io(e,a,t,i){return e={tag:e,create:t,deps:i,inst:a,next:null},a=be.updateQueue,a===null&&(a=Ys(),be.updateQueue=a),t=a.lastEffect,t===null?a.lastEffect=e.next=e:(i=t.next,t.next=e,e.next=i,a.lastEffect=e),e}function cx(){return ca().memoizedState}function ts(e,a,t,i){var r=qa();be.flags|=e,r.memoizedState=Io(1|a,{destroy:void 0},t,i===void 0?null:i)}function Js(e,a,t,i){var r=ca();i=i===void 0?null:i;var o=r.memoizedState.inst;Ve!==null&&i!==null&&cp(i,Ve.memoizedState.deps)?r.memoizedState=Io(a,o,t,i):(be.flags|=e,r.memoizedState=Io(1|a,o,t,i))}function Jh(e,a){ts(8390656,8,e,a)}function bp(e,a){Js(2048,8,e,a)}function Qy(e){be.flags|=4;var a=be.updateQueue;if(a===null)a=Ys(),be.updateQueue=a,a.events=[e];else{var t=a.events;t===null?a.events=[e]:t.push(e)}}function px(e){var a=ca().memoizedState;return Qy({ref:a,nextImpl:e}),function(){if((Ee&2)!==0)throw Error(R(440));return a.impl.apply(void 0,arguments)}}function fx(e,a){return Js(4,2,e,a)}function hx(e,a){return Js(4,4,e,a)}function mx(e,a){if(typeof a=="function"){e=e();var t=a(e);return function(){typeof t=="function"?t():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function gx(e,a,t){t=t!=null?t.concat([e]):null,Js(4,4,mx.bind(null,a,e),t)}function vp(){}function xx(e,a){var t=ca();a=a===void 0?null:a;var i=t.memoizedState;return a!==null&&cp(a,i[1])?i[0]:(t.memoizedState=[e,a],e)}function bx(e,a){var t=ca();a=a===void 0?null:a;var i=t.memoizedState;if(a!==null&&cp(a,i[1]))return i[0];if(i=e(),wr){Bi(!0);try{e()}finally{Bi(!1)}}return t.memoizedState=[i,a],i}function yp(e,a,t){return t===void 0||(mi&1073741824)!==0&&(ke&261930)===0?e.memoizedState=a:(e.memoizedState=t,e=ub(),be.lanes|=e,$i|=e,t)}function vx(e,a,t,i){return ct(t,a)?t:Zi.current!==null?(e=yp(e,t,i),ct(e,a)||(ma=!0),e):(mi&106)===0||(mi&1073741824)!==0&&(ke&261930)===0?(ma=!0,e.memoizedState=t):(e=ub(),be.lanes|=e,$i|=e,a)}function yx(e,a,t,i,r){var o=Be.p;Be.p=o!==0&&8>o?o:8;var n=he.T,l={};l.types=n!==null?n.types:null,he.T=l,Sp(e,!1,a,t);try{var s=r(),c=he.S;if(c!==null&&c(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=Gy(s,i);yn(e,a,d,ut(e))}else yn(e,a,i,ut(e))}catch(u){yn(e,a,{then:function(){},status:"rejected",reason:u},ut())}finally{Be.p=o,n!==null&&l.types!==null&&(n.types=l.types),he.T=n}}function Ky(){}function sc(e,a,t,i){if(e.tag!==5)throw Error(R(476));var r=wx(e).queue;yx(e,r,a,cr,t===null?Ky:function(){return Sx(e),t(i)})}function wx(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:cr,baseState:cr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:gi,lastRenderedState:cr},next:null};var t={};return a.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:gi,lastRenderedState:t},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function Sx(e){var a=wx(e);a.next===null&&(a=e.alternate.memoizedState),yn(e,a.next.queue,{},ut())}function wp(){return Da(Ro)}function Lx(){return ca().memoizedState}function Cx(){return ca().memoizedState}function Zy(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var t=ut();e=Ui(t);var i=qi(a,e,t);i!==null&&(Qa(i,a,t),xn(i,a,t)),a={cache:op()},e.payload=a;return}a=a.return}}function Yy(e,a,t){var i=ut();t={lane:i,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},ed(e)?Ix(a,t):(t=tp(e,a,t,i),t!==null&&(Qa(t,e,i),Ax(t,a,i)))}function kx(e,a,t){var i=ut();yn(e,a,t,i)}function yn(e,a,t,i){var r={lane:i,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(ed(e))Ix(a,r);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=a.lastRenderedReducer,o!==null))try{var n=a.lastRenderedState,l=o(n,t);if(r.hasEagerState=!0,r.eagerState=l,ct(l,n))return Qs(e,a,r,0),Xe===null&&Xs(),!1}catch{}finally{}if(t=tp(e,a,r,i),t!==null)return Qa(t,e,i),Ax(t,a,i),!0}return!1}function Sp(e,a,t,i){if(i={lane:2,revertLane:Rp(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},ed(e)){if(a)throw Error(R(479))}else a=tp(e,t,i,2),a!==null&&Qa(a,e,2)}function ed(e){var a=e.alternate;return e===be||a!==null&&a===be}function Ix(e,a){bo=Is=!0;var t=e.pending;t===null?a.next=a:(a.next=t.next,t.next=a),e.pending=a}function Ax(e,a,t){if((t&4194048)!==0){var i=a.lanes;i&=e.pendingLanes,t|=i,a.lanes=t,cg(e,t)}}var Ds={readContext:Da,use:$s,useCallback:sa,useContext:sa,useEffect:sa,useImperativeHandle:sa,useLayoutEffect:sa,useInsertionEffect:sa,useMemo:sa,useReducer:sa,useRef:sa,useState:sa,useDebugValue:sa,useDeferredValue:sa,useTransition:sa,useSyncExternalStore:sa,useId:sa,useHostTransitionStatus:sa,useFormState:sa,useActionState:sa,useOptimistic:sa,useMemoCache:sa,useCacheRefresh:sa,useEffectEvent:sa},Dx={readContext:Da,use:$s,useCallback:function(e,a){return qa().memoizedState=[e,a===void 0?null:a],e},useContext:Da,useEffect:Jh,useImperativeHandle:function(e,a,t){t=t!=null?t.concat([e]):null,ts(4194308,4,mx.bind(null,a,e),t)},useLayoutEffect:function(e,a){return ts(4194308,4,e,a)},useInsertionEffect:function(e,a){ts(4,2,e,a)},useMemo:function(e,a){var t=qa();a=a===void 0?null:a;var i=e();if(wr){Bi(!0);try{e()}finally{Bi(!1)}}return t.memoizedState=[i,a],i},useReducer:function(e,a,t){var i=qa();if(t!==void 0){var r=t(a);if(wr){Bi(!0);try{t(a)}finally{Bi(!1)}}}else r=a;return i.memoizedState=i.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},i.queue=e,e=e.dispatch=Yy.bind(null,be,e),[i.memoizedState,e]},useRef:function(e){var a=qa();return e={current:e},a.memoizedState=e},useState:function(e){e=nc(e);var a=e.queue,t=kx.bind(null,be,a);return a.dispatch=t,[e.memoizedState,t]},useDebugValue:vp,useDeferredValue:function(e,a){var t=qa();return yp(t,e,a)},useTransition:function(){var e=nc(!1);return e=yx.bind(null,be,e.queue,!0,!1),qa().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,t){var i=be,r=qa();if(ve){if(t===void 0)throw Error(R(407));t=t()}else{if(t=a(),Xe===null)throw Error(R(349));(ke&127)!==0||ax(i,a,t)}r.memoizedState=t;var o={value:t,getSnapshot:a};return r.queue=o,Jh(ix.bind(null,i,o,e),[e]),i.flags|=2048,Io(9,{destroy:void 0},tx.bind(null,i,o,t,a),null),t},useId:function(){var e=qa(),a=Xe.identifierPrefix;if(ve){var t=Kt,i=Qt;t=(i&~(1<<32-dt(i)-1)).toString(32)+t,a="_"+a+"R_"+t,t=As++,0<t&&(a+="H"+t.toString(32)),a+="_"}else t=Vy++,a="_"+a+"r_"+t.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:wp,useFormState:Zh,useActionState:Zh,useOptimistic:function(e){var a=qa();a.memoizedState=a.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=t,a=Sp.bind(null,be,!0,t),t.dispatch=a,[e,a]},useMemoCache:gp,useCacheRefresh:function(){return qa().memoizedState=Zy.bind(null,be)},useEffectEvent:function(e){var a=qa(),t={impl:e};return a.memoizedState=t,function(){if((Ee&2)!==0)throw Error(R(440));return t.impl.apply(void 0,arguments)}}},Mx={readContext:Da,use:$s,useCallback:xx,useContext:Da,useEffect:bp,useImperativeHandle:gx,useInsertionEffect:fx,useLayoutEffect:hx,useMemo:bx,useReducer:as,useRef:cx,useState:function(){return as(gi)},useDebugValue:vp,useDeferredValue:function(e,a){var t=ca();return vx(t,Ve.memoizedState,e,a)},useTransition:function(){var e=as(gi)[0],a=ca().memoizedState;return[typeof e=="boolean"?e:Kn(e),a]},useSyncExternalStore:ex,useId:Lx,useHostTransitionStatus:wp,useFormState:Yh,useActionState:Yh,useOptimistic:function(e,a){var t=ca();return nx(t,Ve,e,a)},useMemoCache:gp,useCacheRefresh:Cx,useEffectEvent:px},$y={readContext:Da,use:$s,useCallback:xx,useContext:Da,useEffect:bp,useImperativeHandle:gx,useInsertionEffect:fx,useLayoutEffect:hx,useMemo:bx,useReducer:bu,useRef:cx,useState:function(){return bu(gi)},useDebugValue:vp,useDeferredValue:function(e,a){var t=ca();return Ve===null?yp(t,e,a):vx(t,Ve.memoizedState,e,a)},useTransition:function(){var e=bu(gi)[0],a=ca().memoizedState;return[typeof e=="boolean"?e:Kn(e),a]},useSyncExternalStore:ex,useId:Lx,useHostTransitionStatus:wp,useFormState:$h,useActionState:$h,useOptimistic:function(e,a){var t=ca();return Ve!==null?nx(t,Ve,e,a):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:gp,useCacheRefresh:Cx,useEffectEvent:px};function vu(e,a,t,i){a=e.memoizedState,t=t(i,a),t=t==null?a:Qe({},a,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var dc={enqueueSetState:function(e,a,t){e=e._reactInternals;var i=ut(),r=Ui(i);r.payload=a,t!=null&&(r.callback=t),a=qi(e,r,i),a!==null&&(Qa(a,e,i),xn(a,e,i))},enqueueReplaceState:function(e,a,t){e=e._reactInternals;var i=ut(),r=Ui(i);r.tag=1,r.payload=a,t!=null&&(r.callback=t),a=qi(e,r,i),a!==null&&(Qa(a,e,i),xn(a,e,i))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var t=ut(),i=Ui(t);i.tag=2,a!=null&&(i.callback=a),a=qi(e,i,t),a!==null&&(Qa(a,e,t),xn(a,e,t))}};function em(e,a,t,i,r,o,n){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,o,n):a.prototype&&a.prototype.isPureReactComponent?!Mn(t,i)||!Mn(r,o):!0}function am(e,a,t,i){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(t,i),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(t,i),a.state!==e&&dc.enqueueReplaceState(a,a.state,null)}function Sr(e,a){var t=a;if("ref"in a){t={};for(var i in a)i!=="ref"&&(t[i]=a[i])}if(e=e.defaultProps){t===a&&(t=Qe({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function Tx(e){bs(e)}function Ex(e){console.error(e)}function Bx(e){bs(e)}function Ms(e,a){try{var t=e.onUncaughtError;t(a.value,{componentStack:a.stack})}catch(i){setTimeout(function(){throw i})}}function tm(e,a,t){try{var i=e.onCaughtError;i(t.value,{componentStack:t.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function uc(e,a,t){return t=Ui(t),t.tag=3,t.payload={element:null},t.callback=function(){Ms(e,a)},t}function Rx(e){return e=Ui(e),e.tag=3,e}function Px(e,a,t,i){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var o=i.value;e.payload=function(){return r(o)},e.callback=function(){tm(a,t,i)}}var n=t.stateNode;n!==null&&typeof n.componentDidCatch=="function"&&(e.callback=function(){tm(a,t,i),typeof r!="function"&&(Vi===null?Vi=new Set([this]):Vi.add(this));var l=i.stack;this.componentDidCatch(i.value,{componentStack:l!==null?l:""})})}function Jy(e,a,t,i,r){if(t.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(a=t.alternate,a!==null&&xr(a,t,r,!0),t=Ba.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Na===null?Fs():t.alternate===null&&da===0&&(da=3),t.flags&=-257,t.flags|=65536,t.lanes=r,i===Ls?t.flags|=16384:(a=t.updateQueue,a===null?t.updateQueue=new Set([i]):a.add(i),Iu(e,i,r)),!1;case 22:return t.flags|=65536,i===Ls?t.flags|=16384:(a=t.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([i])},t.updateQueue=a):(t=a.retryQueue,t===null?a.retryQueue=new Set([i]):t.add(i)),Iu(e,i,r)),!1}throw Error(R(435,t.tag))}return Iu(e,i,r),Fs(),!1}if(ve)return a=Ba.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=r,i!==$u&&(e=Error(R(422),{cause:i}),En(St(e,t)))):(i!==$u&&(a=Error(R(423),{cause:i}),En(St(a,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,i=St(i,t),r=uc(e.stateNode,i,r),xu(e,r),da!==4&&(da=2)),!1;var o=Error(R(520),{cause:i});if(o=St(o,t),Cn===null?Cn=[o]:Cn.push(o),da!==4&&(da=2),a===null)return!0;i=St(i,t),t=a;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=uc(t.stateNode,i,e),xu(t,e),!1;case 1:if(a=t.type,o=t.stateNode,(t.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(Vi===null||!Vi.has(o))))return t.flags|=65536,r&=-r,t.lanes|=r,r=Rx(r),Px(r,e,t,i),xu(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var Lp=Error(R(461)),ma=!1;function xa(e,a,t,i){a.child=e===null?Qg(a,null,t,i):yr(a,e.child,t,i)}function im(e,a,t,i,r){t=t.render;var o=a.ref;if("ref"in i){var n={};for(var l in i)l!=="ref"&&(n[l]=i[l])}else n=i;return br(a),i=pp(e,a,t,n,o,r),l=fp(),e!==null&&!ma?(hp(e,a,r),xi(e,a,r)):(ve&&l&&Ks(a),a.flags|=1,xa(e,a,i,r),a.child)}function rm(e,a,t,i,r){if(e===null){var o=t.type;return typeof o=="function"&&!ip(o)&&o.defaultProps===void 0&&t.compare===null?(a.tag=15,a.type=o,Nx(e,a,o,i,r)):(e=$l(t.type,null,i,a,a.mode,r),e.ref=a.ref,e.return=a,a.child=e)}if(o=e.child,!kp(e,r)){var n=o.memoizedProps;if(t=t.compare,t=t!==null?t:Mn,t(n,i)&&e.ref===a.ref)return xi(e,a,r)}return a.flags|=1,e=ci(o,i),e.ref=a.ref,e.return=a,a.child=e}function Nx(e,a,t,i,r){if(e!==null){var o=e.memoizedProps;if(Mn(o,i)&&e.ref===a.ref)if(ma=!1,a.pendingProps=i=o,kp(e,r))(e.flags&131072)!==0&&(ma=!0);else return a.lanes=e.lanes,xi(e,a,r)}return cc(e,a,t,i,r)}function zx(e,a,t,i){var r=i.children,o=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((a.flags&128)!==0){if(o=o!==null?o.baseLanes|t:t,e!==null){for(i=a.child=e.child,r=0;i!==null;)r=r|i.lanes|i.childLanes,i=i.sibling;i=r&~o}else i=0,a.child=null;return om(e,a,o,t,i)}if((t&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&es(a,o!==null?o.cachePool:null),o!==null?Xh(a,o):rc(),Yg(a);else return i=a.lanes=536870912,om(e,a,o!==null?o.baseLanes|t:t,t,i)}else o!==null?(es(a,o.cachePool),Xh(a,o),Gi(),a.memoizedState=null):(e!==null&&es(a,null),rc(),Gi());return xa(e,a,r,t),a.child}function wn(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function om(e,a,t,i,r){var o=np();return o=o===null?null:{parent:ha._currentValue,pool:o},a.memoizedState={baseLanes:t,cachePool:o},e!==null&&es(a,null),rc(),Yg(a),e!==null&&xr(e,a,i,!0),a.childLanes=r,null}function is(e,a){return a=ad({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function nm(e,a,t){return yr(a,e.child,null,t),e=is(a,a.pendingProps),e.flags|=2,rt(a),a.memoizedState=null,e}function ew(e,a,t){var i=a.pendingProps,r=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(ve){if(i.mode==="hidden")return e=is(a,i),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},wn(null,e);if(oc(a),(e=Je)?(e=zb(e,Lt),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Qi!==null?{id:Qt,overflow:Kt}:null,retryLane:536870912,hydrationErrors:null},t=qg(e),t.return=a,a.child=t,Ca=a,Je=null)):e=null,e===null)throw Ki(a);return a.lanes=536870912,null}return is(a,i)}var o=e.memoizedState;if(o!==null){var n=o.dehydrated;if(oc(a),r)if(a.flags&256)a.flags&=-257,a=nm(e,a,t);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(R(558));else if(ma||xr(e,a,t,!1),r=(t&e.childLanes)!==0,ma||r){if(Zi.current===null){if(i=Xe,i!==null&&(n=pg(i,t),n!==0&&n!==o.retryLane))throw o.retryLane=n,Ar(e,n),Qa(i,e,n),Lp;Fs()}a=nm(e,a,t)}else e=o.treeContext,Je=Ct(n.nextSibling),Ca=a,ve=!0,Hi=null,Lt=!1,e!==null&&Gg(a,e),a=is(a,i),a.flags|=134221824;return a}return e=ci(e.child,{mode:i.mode,children:i.children}),e.ref=a.ref,a.child=e,e.return=a,e}function Yr(e,a){var t=a.ref;if(t===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(R(284));(e===null||e.ref!==t)&&(a.flags|=4194816)}}function cc(e,a,t,i,r){return br(a),t=pp(e,a,t,i,void 0,r),i=fp(),e!==null&&!ma?(hp(e,a,r),xi(e,a,r)):(ve&&i&&Ks(a),a.flags|=1,xa(e,a,t,r),a.child)}function lm(e,a,t,i,r,o){return br(a),a.updateQueue=null,t=Jg(a,i,t,r),$g(e),i=fp(),e!==null&&!ma?(hp(e,a,o),xi(e,a,o)):(ve&&i&&Ks(a),a.flags|=1,xa(e,a,t,o),a.child)}function sm(e,a,t,i,r){if(br(a),a.stateNode===null){var o=so,n=t.contextType;typeof n=="object"&&n!==null&&(o=Da(n)),o=new t(i,o),a.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=dc,a.stateNode=o,o._reactInternals=a,o=a.stateNode,o.props=i,o.state=a.memoizedState,o.refs={},sp(a),n=t.contextType,o.context=typeof n=="object"&&n!==null?Da(n):so,o.state=a.memoizedState,n=t.getDerivedStateFromProps,typeof n=="function"&&(vu(a,t,n,i),o.state=a.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(n=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),n!==o.state&&dc.enqueueReplaceState(o,o.state,null),vn(a,i,o,r),bn(),o.state=a.memoizedState),typeof o.componentDidMount=="function"&&(a.flags|=4194308),i=!0}else if(e===null){o=a.stateNode;var l=a.memoizedProps,s=Sr(t,l);o.props=s;var c=o.context,d=t.contextType;n=so,typeof d=="object"&&d!==null&&(n=Da(d));var u=t.getDerivedStateFromProps;d=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function",l=a.pendingProps!==l,d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l||c!==n)&&am(a,o,i,n),Ti=!1;var p=a.memoizedState;o.state=p,vn(a,i,o,r),bn(),c=a.memoizedState,l||p!==c||Ti?(typeof u=="function"&&(vu(a,t,u,i),c=a.memoizedState),(s=Ti||em(a,t,s,i,p,c,n))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(a.flags|=4194308)):(typeof o.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=i,a.memoizedState=c),o.props=i,o.state=c,o.context=n,i=s):(typeof o.componentDidMount=="function"&&(a.flags|=4194308),i=!1)}else{o=a.stateNode,tc(e,a),n=a.memoizedProps,d=Sr(t,n),o.props=d,u=a.pendingProps,p=o.context,c=t.contextType,s=so,typeof c=="object"&&c!==null&&(s=Da(c)),l=t.getDerivedStateFromProps,(c=typeof l=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(n!==u||p!==s)&&am(a,o,i,s),Ti=!1,p=a.memoizedState,o.state=p,vn(a,i,o,r),bn();var f=a.memoizedState;n!==u||p!==f||Ti||e!==null&&e.dependencies!==null&&Ss(e.dependencies)?(typeof l=="function"&&(vu(a,t,l,i),f=a.memoizedState),(d=Ti||em(a,t,d,i,p,f,s)||e!==null&&e.dependencies!==null&&Ss(e.dependencies))?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,f,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,f,s)),typeof o.componentDidUpdate=="function"&&(a.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof o.componentDidUpdate!="function"||n===e.memoizedProps&&p===e.memoizedState||(a.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||n===e.memoizedProps&&p===e.memoizedState||(a.flags|=1024),a.memoizedProps=i,a.memoizedState=f),o.props=i,o.state=f,o.context=s,i=d):(typeof o.componentDidUpdate!="function"||n===e.memoizedProps&&p===e.memoizedState||(a.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||n===e.memoizedProps&&p===e.memoizedState||(a.flags|=1024),i=!1)}return o=i,Yr(e,a),i=(a.flags&128)!==0,o||i?(o=a.stateNode,t=i&&typeof t.getDerivedStateFromError!="function"?null:o.render(),a.flags|=1,e!==null&&i?(a.child=yr(a,e.child,null,r),a.child=yr(a,null,t,r)):xa(e,a,t,r),a.memoizedState=o.state,e=a.child):e=xi(e,a,r),e}function dm(e,a,t,i){return gr(),a.flags|=256,xa(e,a,t,i),a.child}var pc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function fc(e){return{baseLanes:e,cachePool:jg()}}function hc(e,a,t){return e=e!==null?e.childLanes&~t:0,a&&(e|=nt),e}function Fx(e,a,t){var i=a.pendingProps,r=!1,o=(a.flags&128)!==0,n;if((n=o)||(n=e!==null&&e.memoizedState===null?!1:(Ta.current&2)!==0),n&&(r=!0,a.flags&=-129),n=(a.flags&32)!==0,a.flags&=-33,e===null){if(ve){if(r?_i(a):Gi(),(e=Je)?(e=zb(e,Lt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Qi!==null?{id:Qt,overflow:Kt}:null,retryLane:536870912,hydrationErrors:null},t=qg(e),t.return=a,a.child=t,Ca=a,Je=null)):e=null,e===null)throw Ki(a);return Fp(e)?a.lanes=32:a.lanes=536870912,null}return o=i.children,i=i.fallback,r?(Gi(),r=a.mode,o=ad({mode:"hidden",children:o},r),i=pr(i,r,t,null),o.return=a,i.return=a,o.sibling=i,a.child=o,i=a.child,i.memoizedState=fc(t),i.childLanes=hc(e,n,t),a.memoizedState=pc,wn(null,i)):(_i(a),Cp(a,o))}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(s!==null)return aw(e,a,o,n,i,s,l,t)}return r?(Gi(),r=i.fallback,o=a.mode,l=e.child,s=l.sibling,i=ci(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&1206910976,s!==null?r=ci(s,r):(r=pr(r,o,t,null),r.flags|=2),r.return=a,i.return=a,i.sibling=r,a.child=i,wn(null,i),i=a.child,r=e.child.memoizedState,r===null?r=fc(t):(o=r.cachePool,o!==null?(l=ha._currentValue,o=o.parent!==l?{parent:l,pool:l}:o):o=jg(),r={baseLanes:r.baseLanes|t,cachePool:o}),i.memoizedState=r,i.childLanes=hc(e,n,t),a.memoizedState=pc,wn(e.child,i)):(_i(a),t=e.child,e=t.sibling,t=ci(t,{mode:"visible",children:i.children}),t.return=a,t.sibling=null,e!==null&&(n=a.deletions,n===null?(a.deletions=[e],a.flags|=16):n.push(e)),a.child=t,a.memoizedState=null,t)}function Cp(e,a){return a=ad({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function ad(e,a){return e=Xa(22,e,null,a),e.lanes=0,e}function Ol(e,a,t){return yr(a,e.child,null,t),e=Cp(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function aw(e,a,t,i,r,o,n,l){if(t)return a.flags&256?(_i(a),a.flags&=-257,Ol(e,a,l)):a.memoizedState!==null?(Gi(),a.child=e.child,a.flags|=128,null):(Gi(),o=r.fallback,n=a.mode,r=ad({mode:"visible",children:r.children},n),o=pr(o,n,l,null),o.flags|=2,r.return=a,o.return=a,r.sibling=o,a.child=r,yr(a,e.child,null,l),r=a.child,r.memoizedState=fc(l),r.childLanes=hc(e,i,l),a.memoizedState=pc,wn(null,r));if(_i(a),Fp(o)){if(i=o.nextSibling&&o.nextSibling.dataset,i)var s=i.dgst;return i=s,i!==""&&(r=Error(R(419)),r.stack="",r.digest=i,En({value:r,source:null,stack:null})),Ol(e,a,l)}if(ma||xr(e,a,l,!1),i=(l&e.childLanes)!==0,ma||i){if(Zi.current!==null)return Ol(e,a,l);if(i=Xe,i!==null&&(r=pg(i,l),r!==0&&r!==n.retryLane))throw n.retryLane=r,Ar(e,r),Qa(i,e,r),Lp;return Hc(o)||Fs(),Ol(e,a,l)}return Hc(o)?(a.flags|=192,a.child=e.child,null):(e=n.treeContext,Je=Ct(o.nextSibling),Ca=a,ve=!0,Hi=null,Lt=!1,e!==null&&Gg(a,e),a=Cp(a,r.children),a.flags|=134221824,a)}function um(e,a,t){e.lanes|=a;var i=e.alternate;i!==null&&(i.lanes|=a),Jl(e.return,a,t)}function cm(e){for(var a=null;e!==null;){var t=e.alternate;t!==null&&ks(t)===null&&(a=e),e=e.sibling}return a}function Hl(e,a,t,i,r,o){var n=e.memoizedState;n===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r,treeForkCount:o}:(n.isBackwards=a,n.rendering=null,n.renderingStartTime=0,n.last=i,n.tail=t,n.tailMode=r,n.treeForkCount=o)}function yu(e){var a=e.child;for(e.child=null;a!==null;){var t=a.sibling;a.sibling=e.child,e.child=a,a=t}}function mc(e,a,t){var i=a.pendingProps,r=i.revealOrder,o=i.tail;i=i.children;var n=Ta.current;if(a.flags&128)return Rn(a,n),null;var l=(n&2)!==0;if(l?(n=n&1|2,a.flags|=128):n&=1,Rn(a,n),r==="backwards"&&e!==null?(yu(e),xa(e,a,i,t),yu(e)):xa(e,a,i,t),i=ve?Tn:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&um(e,t,a);else if(e.tag===19)um(e,t,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=cm(a.child),t===null?(r=a.child,a.child=null):(r=t.sibling,t.sibling=null,yu(a)),Hl(a,!0,r,null,o,i);break;case"unstable_legacy-backwards":for(t=null,r=a.child,a.child=null;r!==null;){if(e=r.alternate,e!==null&&ks(e)===null){a.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}Hl(a,!0,t,null,o,i);break;case"together":Hl(a,!1,null,null,void 0,i);break;case"independent":a.memoizedState=null;break;default:t=cm(a.child),t===null?(r=a.child,a.child=null):(r=t.sibling,t.sibling=null),Hl(a,!1,r,t,o,i)}return a.child}function pm(e,a,t){var i=a.pendingProps;return Pi(a,a.type,i.value),xa(e,a,i.children,t),a.child}function xi(e,a,t){if(e!==null&&(a.dependencies=e.dependencies),$i|=a.lanes,(t&a.childLanes)===0)if(e!==null){if(xr(e,a,t,!1),(t&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(R(153));if(a.child!==null){for(e=a.child,t=ci(e,e.pendingProps),a.child=t,t.return=a;e.sibling!==null;)e=e.sibling,t=t.sibling=ci(e,e.pendingProps),t.return=a;t.sibling=null}return a.child}function kp(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&Ss(e)))}function tw(e,a,t){switch(a.tag){case 3:hs(a,a.stateNode.containerInfo),Pi(a,ha,e.memoizedState.cache),gr();break;case 27:case 5:_u(a);break;case 4:hs(a,a.stateNode.containerInfo);break;case 10:Pi(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,oc(a),null;break;case 13:var i=a.memoizedState;if(i!==null){if(i.dehydrated!==null)return _i(a),a.flags|=128,null;i=xr(e,a,t,!1);var r=a.child.childLanes;return i||(t&r)!==0?Fx(e,a,t):(_i(a),e=xi(e,a,t),e!==null?e.sibling:null)}_i(a);break;case 19:if(a.flags&128)return mc(e,a,t);if(r=(e.flags&128)!==0,i=(t&a.childLanes)!==0,i||(xr(e,a,t,!1),i=(t&a.childLanes)!==0),r){if(i)return mc(e,a,t);a.flags|=128}if(r=a.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Rn(a,Ta.current),i)break;return null;case 22:return a.lanes=0,zx(e,a,t,a.pendingProps);case 24:Pi(a,ha,e.memoizedState.cache)}return xi(e,a,t)}function Ox(e,a,t){if(e!==null)if(e.memoizedProps!==a.pendingProps)ma=!0;else{if(!kp(e,t)&&(a.flags&128)===0)return ma=!1,tw(e,a,t);ma=(e.flags&131072)!==0}else ma=!1,ve&&(a.flags&1048576)!==0&&_g(a,Tn,a.index);switch(a.lanes=0,a.tag){case 16:e:{var i=a.pendingProps;if(e=lr(a.elementType),a.type=e,typeof e=="function")ip(e)?(i=Sr(e,i),a.tag=1,a=sm(null,a,e,i,t)):(a.tag=0,a=cc(null,a,e,i,t));else{if(e!=null){var r=e.$$typeof;if(r===Vc){a.tag=11,a=im(null,a,e,i,t);break e}else if(r===jc){a.tag=14,a=rm(null,a,e,i,t);break e}else if(r===Wt){a.tag=10,a.type=e,a=pm(null,a,t);break e}}throw a=Uu(e)||e,Error(R(306,a,""))}}return a;case 0:return cc(e,a,a.type,a.pendingProps,t);case 1:return i=a.type,r=Sr(i,a.pendingProps),sm(e,a,i,r,t);case 3:e:{if(hs(a,a.stateNode.containerInfo),e===null)throw Error(R(387));i=a.pendingProps;var o=a.memoizedState;r=o.element,tc(e,a),vn(a,i,null,t);var n=a.memoizedState;if(i=n.cache,Pi(a,ha,i),i!==o.cache&&ec(a,[ha],t,!0),bn(),i=n.element,o.isDehydrated)if(o={element:i,isDehydrated:!1,cache:n.cache},a.updateQueue.baseState=o,a.memoizedState=o,a.flags&256){a=dm(e,a,i,t);break e}else if(i!==r){r=St(Error(R(424)),a),En(r),a=dm(e,a,i,t);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Je=Ct(e.firstChild),Ca=a,ve=!0,Hi=null,Lt=!0,t=Qg(a,null,i,t),a.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(gr(),i===r){a=xi(e,a,t);break e}xa(e,a,i,t)}a=a.child}return a;case 26:return Yr(e,a),e===null?(t=Hm(a.type,null,a.pendingProps,null))?a.memoizedState=t:ve||(a.stateNode=Ab(a.type,a.pendingProps,Oi.current,a)):a.memoizedState=Hm(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return _u(a),e===null&&ve&&(i=a.stateNode=Fb(a.type,a.pendingProps,Oi.current),Ca=a,Lt=!0,r=Je,er(a.type)?(Uc=r,Je=Ct(i.firstChild)):Je=r),xa(e,a,a.pendingProps.children,t),Yr(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&ve&&((r=i=Je)&&(i=Qw(i,a.type,a.pendingProps,Lt),i!==null?(a.stateNode=i,Ca=a,Je=Ct(i.firstChild),Lt=!1,r=!0):r=!1),r||Ki(a)),_u(a),r=a.type,o=a.pendingProps,n=e!==null?e.memoizedProps:null,i=o.children,zc(r,o)?i=null:n!==null&&zc(r,n)&&(a.flags|=32),a.memoizedState!==null&&(r=pp(e,a,jy,null,null,t),Ro._currentValue=r),Yr(e,a),xa(e,a,i,t),a.child;case 6:return e===null&&ve&&((e=t=Je)&&(t=Kw(t,a.pendingProps,Lt),t!==null?(a.stateNode=t,Ca=a,Je=null,e=!0):e=!1),e||Ki(a)),null;case 13:return Fx(e,a,t);case 4:return hs(a,a.stateNode.containerInfo),i=a.pendingProps,e===null?a.child=yr(a,null,i,t):xa(e,a,i,t),a.child;case 11:return im(e,a,a.type,a.pendingProps,t);case 7:return i=a.pendingProps,Yr(e,a),xa(e,a,i,t),a.child;case 8:return xa(e,a,a.pendingProps.children,t),a.child;case 12:return xa(e,a,a.pendingProps.children,t),a.child;case 10:return pm(e,a,t);case 9:return r=a.type._context,i=a.pendingProps.children,br(a),r=Da(r),i=i(r),a.flags|=1,xa(e,a,i,t),a.child;case 14:return rm(e,a,a.type,a.pendingProps,t);case 15:return Nx(e,a,a.type,a.pendingProps,t);case 19:return mc(e,a,t);case 31:return ew(e,a,t);case 22:return zx(e,a,t,a.pendingProps);case 24:return br(a),i=Da(ha),e===null?(r=np(),r===null&&(r=Xe,o=op(),r.pooledCache=o,o.refCount++,o!==null&&(r.pooledCacheLanes|=t),r=o),a.memoizedState={parent:i,cache:r},sp(a),Pi(a,ha,r)):((e.lanes&t)!==0&&(tc(e,a),vn(a,null,null,t),bn()),r=e.memoizedState,o=a.memoizedState,r.parent!==i?(r={parent:i,cache:i},a.memoizedState=r,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=r),Pi(a,ha,i)):(i=o.cache,Pi(a,ha,i),i!==r.cache&&ec(a,[ha],t,!0))),xa(e,a,a.pendingProps.children,t),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=a.pendingProps,i.name!=null&&i.name!=="auto"?a.flags|=e===null?18882560:18874368:ve&&Ks(a),e!==null&&e.memoizedProps.name!==i.name?a.flags|=4194816:Yr(e,a),xa(e,a,i.children,t),a.child;case 29:throw a.pendingProps}throw Error(R(156,a.tag))}function si(e){e.flags|=4}function wu(e,a,t,i,r){var o;if((o=(e.mode&32)!==0)&&(o=t===null?_m(a,i):_m(a,i)&&(i.src!==t.src||i.srcSet!==t.srcSet)),o){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(fb())e.flags|=8192;else throw hr=Ls,lp}else e.flags&=-16777217}function fm(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!qb(a))if(fb())e.flags|=8192;else throw hr=Ls,lp}function Ul(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?dg():536870912,e.lanes|=a,Ao|=a)}function rn(e,a){if(!ve)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(a=e.tail,t=null;a!==null;)a.alternate!==null&&(t=a),a=a.sibling;t===null?e.tail=null:t.sibling=null}}function $e(e){var a=e.alternate!==null&&e.alternate.child===e.child,t=0,i=0;if(a)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&1206910976,i|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=i,e.childLanes=t,a}function iw(e,a,t){var i=a.pendingProps;switch(rp(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(a),null;case 1:return $e(a),null;case 3:return t=a.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),a.memoizedState.cache!==i&&(a.flags|=2048),pi(ha),Lo(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Kr(a)?si(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,gu())),$e(a),null;case 26:var r=a.type,o=a.memoizedState;return e===null?(si(a),o!==null?($e(a),fm(a,o)):($e(a),wu(a,r,null,i,t))):o?o!==e.memoizedState?(si(a),$e(a),fm(a,o)):($e(a),a.flags&=-16777217):(e=e.memoizedProps,e!==i&&si(a),$e(a),wu(a,r,e,i,t)),null;case 27:if(ms(a),t=Oi.current,r=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==i&&si(a);else{if(!i){if(a.stateNode===null)throw Error(R(166));return $e(a),a.subtreeFlags&=-33554433,null}e=Zt.current,Kr(a)?Uh(a,e):(e=Fb(r,i,t),a.stateNode=e,si(a))}return $e(a),a.subtreeFlags&=-33554433,null;case 5:if(ms(a),r=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==i&&si(a);else{if(!i){if(a.stateNode===null)throw Error(R(166));return $e(a),a.subtreeFlags&=-33554433,null}if(o=Zt.current,Kr(a))Uh(a,o);else{var n=Fn(Oi.current);switch(o){case 1:o=n.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:o=n.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":o=n.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":o=n.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":o=n.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof i.is=="string"?n.createElement("select",{is:i.is}):n.createElement("select"),i.multiple?o.multiple=!0:i.size&&(o.size=i.size);break;default:o=typeof i.is=="string"?n.createElement(r,{is:i.is}):n.createElement(r)}}o[Aa]=a,o[Za]=i;e:for(n=a.child;n!==null;){if(n.tag===5||n.tag===6)o.appendChild(n.stateNode);else if(n.tag!==4&&n.tag!==27&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===a)break e;for(;n.sibling===null;){if(n.return===null||n.return===a)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}a.stateNode=o;e:switch(Ea(o,r,i),r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&si(a)}}return $e(a),a.subtreeFlags&=-33554433,wu(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,t),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==i&&si(a);else{if(typeof i!="string"&&a.stateNode===null)throw Error(R(166));if(e=Oi.current,Kr(a)){if(e=a.stateNode,t=a.memoizedProps,i=null,r=Ca,r!==null)switch(r.tag){case 27:case 5:i=r.memoizedProps}e[Aa]=a,e=!!(e.nodeValue===t||i!==null&&i.suppressHydrationWarning===!0||kb(e.nodeValue,t)),e||Ki(a,!0)}else e=Fn(e).createTextNode(i),e[Aa]=a,a.stateNode=e}return $e(a),null;case 31:if(t=a.memoizedState,e===null||e.memoizedState!==null){if(i=Kr(a),t!==null){if(e===null){if(!i)throw Error(R(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(R(557));e[Aa]=a}else gr(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;$e(a),e=!1}else t=gu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return a.flags&256?(rt(a),a):(rt(a),null);if((a.flags&128)!==0)throw Error(R(558))}return $e(a),null;case 13:if(i=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Kr(a),i!==null&&i.dehydrated!==null){if(e===null){if(!r)throw Error(R(318));if(r=a.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(R(317));r[Aa]=a}else gr(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;$e(a),r=!1}else r=gu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return a.flags&256?(rt(a),a):(rt(a),null)}return rt(a),(a.flags&128)!==0?(a.lanes=t,a):(t=i!==null,e=e!==null&&e.memoizedState!==null,t&&(i=a.child,r=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(r=i.alternate.memoizedState.cachePool.pool),o=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(o=i.memoizedState.cachePool.pool),o!==r&&(i.flags|=2048)),t!==e&&t&&(a.child.flags|=8192),Ul(a,a.updateQueue),$e(a),null);case 4:return Lo(),e===null&&Pp(a.stateNode.containerInfo),a.flags|=67108864,$e(a),null;case 10:return pi(a.type),$e(a),null;case 19:if(up(a),i=a.memoizedState,i===null)return $e(a),null;if(r=(a.flags&128)!==0,o=i.rendering,o===null)if(r)rn(i,!1);else{if(da!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(o=ks(e),o!==null){for(a.flags|=128,rn(i,!1),e=o.updateQueue,a.updateQueue=e,Ul(a,e),a.subtreeFlags=0,e=t,t=a.child;t!==null;)Ug(t,e),t=t.sibling;return Rn(a,Ta.current&1|2),ve&&di(a,i.treeForkCount),a.child}e=e.sibling}i.tail!==null&&lt()>Ns&&(a.flags|=128,r=!0,rn(i,!1),a.lanes=4194304)}else{if(!r)if(e=ks(o),e!==null){if(a.flags|=128,r=!0,e=e.updateQueue,a.updateQueue=e,Ul(a,e),rn(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!o.alternate&&!ve)return $e(a),null}else 2*lt()-i.renderingStartTime>Ns&&t!==536870912&&(a.flags|=128,r=!0,rn(i,!1),a.lanes=4194304);i.isBackwards?(o.sibling=a.child,a.child=o):(e=i.last,e!==null?e.sibling=o:a.child=o,i.last=o)}if(i.tail!==null){e=i.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=lt(),e.sibling=null,o=Ta.current,o=r?o&1|2:o&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!t||ve?Rn(a,o):(t=o,ea(Ba,a),ea(Ta,t),Na===null&&(Na=a)),ve&&di(a,i.treeForkCount),e}return $e(a),null;case 22:case 23:return rt(a),dp(),i=a.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(a.flags|=8192):i&&(a.flags|=8192),i?(t&536870912)!==0&&(a.flags&128)===0&&($e(a),a.subtreeFlags&6&&(a.flags|=8192)):$e(a),t=a.updateQueue,t!==null&&Ul(a,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==t&&(a.flags|=2048),e!==null&&Ma(fr),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),a.memoizedState.cache!==t&&(a.flags|=2048),pi(ha),$e(a),null;case 25:return null;case 30:return a.flags|=33554432,$e(a),null}throw Error(R(156,a.tag))}function rw(e,a){switch(rp(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return pi(ha),Lo(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return ms(a),null;case 31:if(a.memoizedState!==null){if(rt(a),a.alternate===null)throw Error(R(340));gr()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(rt(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(R(340));gr()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return up(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return Lo(),null;case 10:return pi(a.type),null;case 22:case 23:return rt(a),dp(),e!==null&&Ma(fr),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return pi(ha),null;case 25:return null;default:return null}}function Hx(e,a){switch(rp(a),a.tag){case 3:pi(ha),Lo();break;case 26:case 27:case 5:ms(a);break;case 4:Lo();break;case 31:a.memoizedState!==null&&rt(a);break;case 13:rt(a);break;case 19:up(a);break;case 10:pi(a.type);break;case 22:case 23:rt(a),dp(),e!==null&&Ma(fr);break;case 24:pi(ha)}}function Zn(e,a){try{var t=a.updateQueue,i=t!==null?t.lastEffect:null;if(i!==null){var r=i.next;t=r;do{if((t.tag&e)===e){i=void 0;var o=t.create,n=t.inst;i=o(),n.destroy=i}t=t.next}while(t!==r)}}catch(l){_e(a,a.return,l)}}function Yi(e,a,t){try{var i=a.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var o=r.next;i=o;do{if((i.tag&e)===e){var n=i.inst,l=n.destroy;if(l!==void 0){n.destroy=void 0,r=a;var s=t,c=l;try{c()}catch(d){_e(r,s,d)}}}i=i.next}while(i!==o)}}catch(d){_e(a,a.return,d)}}function Ux(e){var a=e.updateQueue;if(a!==null){var t=e.stateNode;try{Zg(a,t)}catch(i){_e(e,e.return,i)}}}function qx(e,a,t){t.props=Sr(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(i){_e(e,a,i)}}function Vt(e,a){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var r=e.stateNode,o=hi(e.memoizedProps,r);(r.ref===null||r.ref.name!==o)&&(r.ref=Eb(o)),i=r.ref;break;case 7:if(e.stateNode===null){var n=new pt(e);Ka(e.child,!1,Ww,n,void 0,void 0),e.stateNode=n}i=e.stateNode;break;default:i=e.stateNode}typeof t=="function"?e.refCleanup=t(i):t.current=i}}catch(l){_e(e,a,l)}}function Ia(e,a){var t=e.ref,i=e.refCleanup;if(t!==null)if(typeof i=="function")try{i()}catch(r){_e(e,a,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){_e(e,a,r)}else t.current=null}function Ts(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var t=0;t<a.length;t++)Nb(e.stateNode,a[t])}function hm(e){for(var a=e.return;a!==null&&(Ap(a)&&Nb(e.stateNode,a.stateNode),!Ip(a));)a=a.return}function Sn(e){for(var a=e.return;a!==null&&(Ap(a)&&Xw(e.stateNode,a.stateNode),!Ip(a));)a=a.return}function Ip(e){return e.tag===5||e.tag===3||e.tag===27}function Ap(e){return e&&e.tag===7&&e.stateNode!==null}function gc(e){var a=e.type,t=e.memoizedProps,i=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":t.autoFocus&&i.focus();break e;case"img":t.src?i.src=t.src:t.srcSet&&(i.srcset=t.srcSet)}}catch(r){_e(e,e.return,r)}}function Su(e,a,t){try{var i=e.stateNode;Dw(i,e.type,t,a),i[Za]=a}catch(r){_e(e,e.return,r)}}function _x(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&er(e.type)||e.tag===4}function Lu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||_x(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&er(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function xc(e,a,t,i){var r=e.tag;if(r===5||r===6)r=e.stateNode,a?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,a):(a=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.appendChild(r),t=t._reactRootContainer,t!=null||a.onclick!==null||(a.onclick=Xt)),Ts(e,i),Ae=!0;else if(r!==4&&(r===27&&(Ts(e,i),i=null,er(e.type)&&(t=e.stateNode,a=null)),e=e.child,e!==null))for(xc(e,a,t,i),e=e.sibling;e!==null;)xc(e,a,t,i),e=e.sibling}function Es(e,a,t,i){var r=e.tag;if(r===5||r===6)r=e.stateNode,a?t.insertBefore(r,a):t.appendChild(r),Ts(e,i),Ae=!0;else if(r!==4&&(r===27&&(Ts(e,i),i=null,er(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(Es(e,a,t,i),e=e.sibling;e!==null;)Es(e,a,t,i),e=e.sibling}function Gx(e){var a=e.stateNode,t=e.memoizedProps;try{for(var i=e.type,r=a.attributes;r.length;)a.removeAttributeNode(r[0]);Ea(a,i,t),a[Aa]=e,a[Za]=t}catch(o){_e(e,e.return,o)}}var Bs=!1,ot=null;function mm(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Bs=!0)}var jt=null;function gm(){var e=jt;return jt=null,e}var Wa=0;function Ho(e,a,t,i,r){return Wa=0,Vx(e.child,a,t,i,r)}function Vx(e,a,t,i,r){for(var o=!1;e!==null;){if(e.tag===5){var n=e.stateNode;if(i!==null){var l=Fc(n);i.push(l),l.view&&(o=!0)}else o||Fc(n).view&&(o=!0);Bs=!0,Db(n,Wa===0?a:a+"_"+Wa,t),Wa++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||Vx(e.child,a,t,i,r)&&(o=!0));e=e.sibling}return o}function $t(e,a){for(;e!==null;)e.tag===5?Mb(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||$t(e.child,a)),e=e.sibling}function rs(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(rs(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(R(544));var t=a.name;a=yi(a.default,a.share),a!=="none"&&(Ho(e,t,a,null,!1)||$t(e.child,!1))}e=e.sibling}}function bc(e,a){if(e.tag===30){var t=e.stateNode,i=e.memoizedProps,r=hi(i,t),o=yi(i.default,t.paired?i.share:i.enter);o!=="none"?Ho(e,r,o,null,!1)?(rs(e),t.paired||a||Do(e,i.onEnter)):$t(e.child,!1):rs(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)bc(e,a),e=e.sibling;else rs(e)}function vc(e){if(ot!==null&&ot.size!==0){var a=ot;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,i=t.name;if(i!=null&&i!=="auto"){var r=a.get(i);if(r!==void 0){var o=yi(t.default,t.share);if(o!=="none"&&(Ho(e,i,o,null,!1)?(o=e.stateNode,r.paired=o,o.paired=r,Do(e,t.onShare)):$t(e.child,!1)),a.delete(i),a.size===0)break}}}vc(e)}e=e.sibling}}}function yc(e){if(e.tag===30){var a=e.memoizedProps,t=hi(a,e.stateNode),i=ot!==null?ot.get(t):void 0,r=yi(a.default,i!==void 0?a.share:a.exit);r!=="none"&&(Ho(e,t,r,null,!1)?i!==void 0?(r=e.stateNode,i.paired=r,r.paired=i,ot.delete(t),Do(e,a.onShare)):Do(e,a.onExit):$t(e.child,!1)),ot!==null&&vc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)yc(e),e=e.sibling;else ot!==null&&vc(e)}function jx(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,t=hi(a,e.stateNode);a=yi(a.default,a.update),e.flags&=-5,a!=="none"&&Ho(e,t,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&jx(e);e=e.sibling}}function wc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,$t(e.child,!1))}wc(e)}e=e.sibling}}function os(e){if(e.tag===30)e.stateNode.paired=null,$t(e.child,!1),wc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)os(e),e=e.sibling;else wc(e)}function Wx(e){for(e=e.child;e!==null;)e.tag===30?$t(e.child,!1):(e.subtreeFlags&33554432)!==0&&Wx(e),e=e.sibling}function Dp(e,a,t,i,r,o,n){for(var l=!1;a!==null;){if(a.tag===5){var s=a.stateNode;if(o!==null&&Wa<o.length){var c=o[Wa],d=Fc(s);(c.view||d.view)&&(l=!0);var u;if(u=(e.flags&4)===0)if(d.clip)u=!0;else{u=c.rect;var p=d.rect;u=u.y!==p.y||u.x!==p.x||u.height!==p.height||u.width!==p.width}u&&(e.flags|=4),d.abs?d=!c.abs:(c=c.rect,d=d.rect,d=c.height!==d.height||c.width!==d.width),d&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Db(s,Wa===0?t:t+"_"+Wa,r),l&&(e.flags&4)!==0||(jt===null&&(jt=[]),jt.push(s,Wa===0?i:i+"_"+Wa,a.memoizedProps)),Wa++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&n?e.flags|=a.flags&32:Dp(e,a.child,t,i,r,o,n)&&(l=!0));a=a.sibling}return l}function Xx(e,a){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,i=e.stateNode,r=hi(t,i),o=yi(t.default,t.update);if(a){i=i.clones;var n=i===null?null:i.map(Pw)}else n=e.memoizedState,e.memoizedState=null;i=e;var l=e.child;Wa=0,r=Dp(i,l,r,r,o,n,!1),(e.flags&4)!==0&&r&&(a||Do(e,t.onUpdate))}else(e.subtreeFlags&33554432)!==0&&Xx(e,a);e=e.sibling}}var wa=!1,ze=!1,qt=!1,Cu=!1,xm=typeof WeakSet=="function"?WeakSet:Set,Sa=null,_t=!1,pn=!1,Rs=!1,Sc=!1;function ow(e,a,t){if(e=e.containerInfo,Pc=Po,e=Bg(e),ep(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var r=i.getSelection&&i.getSelection();if(r&&r.rangeCount!==0){i=r.anchorNode;var o=r.anchorOffset,n=r.focusNode;r=r.focusOffset;try{i.nodeType,n.nodeType}catch{i=null;break e}var l=0,s=-1,c=-1,d=0,u=0,p=e,f=null;a:for(;;){for(var b;p!==i||o!==0&&p.nodeType!==3||(s=l+o),p!==n||r!==0&&p.nodeType!==3||(c=l+r),p.nodeType===3&&(l+=p.nodeValue.length),(b=p.firstChild)!==null;)f=p,p=b;for(;;){if(p===e)break a;if(f===i&&++d===o&&(s=l),f===n&&++u===r&&(c=l),(b=p.nextSibling)!==null)break;p=f,f=p.parentNode}p=b}i=s===-1||c===-1?null:{start:s,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(Nc={focusedElem:e,selectionRange:i},Po=!1,t=(t&335544064)===t,Sa=a,a=t?9270:1024;Sa!==null;){if(e=Sa,t&&(i=e.deletions,i!==null))for(o=0;o<i.length;o++)t&&yc(i[o]);if(e.alternate===null&&(e.flags&2)!==0)t&&mm(e),ql(t);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&t&&yc(i),ql(t);continue}else if(i!==null&&i.memoizedState!==null){t&&mm(e),ql(t);continue}}i=e.child,(e.subtreeFlags&a)!==0&&i!==null?(i.return=e,Sa=i):(t&&jx(e),ql(t))}}ot=null}function ql(e){for(;Sa!==null;){var a=Sa,t=e,i=a.alternate,r=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((r&1024)!==0&&i!==null){t=void 0,r=i.memoizedProps,i=i.memoizedState;var o=a.stateNode;try{var n=Sr(a.type,r);t=o.getSnapshotBeforeUpdate(n,i),o.__reactInternalSnapshotBeforeUpdate=t}catch(l){_e(a,a.return,l)}}break;case 3:if((r&1024)!==0){if(i=a.stateNode.containerInfo,t=i.nodeType,t===9)Oc(i);else if(t===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Oc(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&i!==null&&(t=hi(i.memoizedProps,i.stateNode),r=a.memoizedProps,r=yi(r.default,r.update),r!=="none"&&Ho(i,t,r,i.memoizedState=[],!0));break;default:if((r&1024)!==0)throw Error(R(163))}if(i=a.sibling,i!==null){i.return=a.return,Sa=i;break}Sa=a.return}}function Qx(e,a,t){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Gt(e,t),i&4&&Zn(5,t);break;case 1:if(Gt(e,t),i&4)if(e=t.stateNode,a===null)try{e.componentDidMount()}catch(n){_e(t,t.return,n)}else{var r=Sr(t.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(r,a,e.__reactInternalSnapshotBeforeUpdate)}catch(n){_e(t,t.return,n)}}i&64&&Ux(t),i&512&&Vt(t,t.return);break;case 3:if(Gt(e,t),i&64&&(e=t.updateQueue,e!==null)){if(a=null,t.child!==null)switch(t.child.tag){case 27:case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}try{Zg(e,a)}catch(n){_e(t,t.return,n)}}break;case 27:a===null&&i&4&&Gx(t);case 26:case 5:Gt(e,t),a===null&&i&4&&gc(t),i&512&&Vt(t,t.return);break;case 12:Gt(e,t);break;case 31:Gt(e,t),i&4&&$x(e,t);break;case 13:Gt(e,t),i&4&&Jx(e,t),i&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=xw.bind(null,t),Zw(e,t))));break;case 22:if(i=t.memoizedState!==null||wa,!i){var o=a!==null&&a.memoizedState!==null||ze;a=wa,r=ze,wa=i,(ze=o)&&!r?(i=2,(t.subtreeFlags&8772)!==0&&(i|=1),At(e,t,i)):Gt(e,t),wa=a,ze=r}break;case 30:Gt(e,t),i&512&&Vt(t,t.return);break;case 7:i&512&&Vt(t,t.return);default:Gt(e,t)}}function Lc(e,a){for(e=e.child;e!==null;)Kx(e,a),e=e.sibling}function Kx(e,a){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(a){var i=t.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var r=e.stateNode,o=e.memoizedProps.style,n=o!=null&&o.hasOwnProperty("display")?o.display:null;r.style.display=n==null||typeof n=="boolean"?"":(""+n).trim()}}catch(s){_e(e,e.return,s)}Cc(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,Ae=!0}catch(s){_e(e,e.return,s)}break;case 18:try{var l=e.stateNode;a?Rm(l,!0):Rm(e.stateNode,!1)}catch(s){_e(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Lc(e,a);break;default:Lc(e,a)}}function Cc(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,i=a;switch(t.tag){case 4:Kx(t,i);break e;case 22:t.memoizedState===null&&Cc(t,i);break e;default:Cc(t,i)}}e=e.sibling}}function Zx(e){var a=e.alternate;a!==null&&(e.alternate=null,Zx(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&Gs(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var oa=null,Va=!1;function It(e,a,t){for(t=t.child;t!==null;)Yx(e,a,t),t=t.sibling}function Yx(e,a,t){if(st&&typeof st.onCommitFiberUnmount=="function")try{st.onCommitFiberUnmount(Gn,t)}catch{}switch(t.tag){case 26:ze||Ia(t,a),It(e,a,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!ze&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:ze||Ia(t,a),Sn(t);var i=oa,r=Va;er(t.type)&&(oa=t.stateNode,Va=!1),It(e,a,t),Ob(t.stateNode,t.type,t.memoizedProps),oa=i,Va=r;break;case 5:ze||Ia(t,a),Sn(t);case 6:if(t.tag===6&&Sn(t),i=oa,r=Va,oa=null,It(e,a,t),oa=i,Va=r,oa!==null)if(Va)try{(oa.nodeType===9?oa.body:oa.nodeName==="HTML"?oa.ownerDocument.body:oa).removeChild(t.stateNode),Ae=!0}catch(o){_e(t,a,o)}else try{oa.removeChild(t.stateNode),Ae=!0}catch(o){_e(t,a,o)}break;case 18:oa!==null&&(Va?(e=oa,Bm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),No(e)):Bm(oa,t.stateNode));break;case 4:i=oa,r=Va,oa=t.stateNode.containerInfo,Va=!0,It(e,a,t),oa=i,Va=r;break;case 0:case 11:case 14:case 15:Yi(2,t,a),ze||Yi(4,t,a),It(e,a,t);break;case 1:ze||(Ia(t,a),i=t.stateNode,typeof i.componentWillUnmount=="function"&&qx(t,a,i)),It(e,a,t);break;case 21:It(e,a,t);break;case 22:ze=(i=ze)||t.memoizedState!==null,It(e,a,t),ze=i;break;case 30:Ia(t,a),It(e,a,t);break;case 7:ze||Ia(t,a),It(e,a,t);break;default:It(e,a,t)}}function $x(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{No(e)}catch(t){_e(a,a.return,t)}}}function Jx(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{No(e)}catch(t){_e(a,a.return,t)}}function nw(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new xm),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new xm),a;default:throw Error(R(435,e.tag))}}function _l(e,a){var t=nw(e);a.forEach(function(i){if(!t.has(i)){t.add(i);var r=bw.bind(null,e,i);i.then(r,r)}})}function Ha(e,a,t){var i=a.deletions;if(i!==null)for(var r=0;r<i.length;r++){var o=i[r],n=e,l=a,s=l;e:for(;s!==null;){switch(s.tag){case 27:if(er(s.type)){oa=s.stateNode,Va=!1;break e}break;case 5:oa=s.stateNode,Va=!1;break e;case 3:case 4:oa=s.stateNode.containerInfo,Va=!0;break e}s=s.return}if(oa===null)throw Error(R(160));Yx(n,l,o),oa=null,Va=!1,n=o.alternate,n!==null&&(n.return=null),o.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)eb(a,e,t),a=a.sibling}var Dt=null;function eb(e,a,t){var i=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var o=0;o<i.length;o++){var n=i[o];n.ref.impl=n.nextImpl}Ha(a,e,t),Ua(e),r&4&&(Yi(3,e,e.return),Zn(3,e),Yi(5,e,e.return));break;case 1:Ha(a,e,t),Ua(e),r&512&&(ze||i===null||Ia(i,i.return)),r&64&&wa&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?a:t.concat(a))));break;case 26:if(o=Dt,Ha(a,e,t),Ua(e),r&512&&(ze||i===null||Ia(i,i.return)),r&4)if(r=i!==null?i.memoizedState:null,t=e.memoizedState,i===null)if(t===null)if(e.stateNode===null)if(wa)e.stateNode=Ab(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,t=e.memoizedProps,r=o.ownerDocument||o;a:switch(a){case"title":i=r.getElementsByTagName("title")[0],(!i||i[Wn]||i[Aa]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=r.createElement(a),r.head.insertBefore(i,r.querySelector("head > title"))),Ea(i,a,t),i[Aa]=e,La(i),a=i;break e;case"link":if(o=qm("link","href",r).get(a+(t.href||""))){for(n=0;n<o.length;n++)if(i=o[n],i.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&i.getAttribute("rel")===(t.rel==null?null:t.rel)&&i.getAttribute("title")===(t.title==null?null:t.title)&&i.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){o.splice(n,1);break a}}i=r.createElement(a),Ea(i,a,t),r.head.appendChild(i);break;case"meta":if(o=qm("meta","content",r).get(a+(t.content||""))){for(n=0;n<o.length;n++)if(i=o[n],i.getAttribute("content")===(t.content==null?null:""+t.content)&&i.getAttribute("name")===(t.name==null?null:t.name)&&i.getAttribute("property")===(t.property==null?null:t.property)&&i.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&i.getAttribute("charset")===(t.charSet==null?null:t.charSet)){o.splice(n,1);break a}}i=r.createElement(a),Ea(i,a,t),r.head.appendChild(i);break;default:throw Error(R(468,a))}i[Aa]=e,La(i),a=i}e.stateNode=a}else wa||qc(o,e.type,e.stateNode);else e.stateNode=Um(o,t,e.memoizedProps);else r!==t?(r===null?(a=i.stateNode,a===null||ze||a.parentNode.removeChild(a)):r.count--,t===null?wa||qc(o,e.type,e.stateNode):Um(o,t,e.memoizedProps)):t===null&&e.stateNode!==null&&Su(e,e.memoizedProps,i.memoizedProps);break;case 27:Ha(a,e,t),Ua(e),r&512&&(ze||i===null||Ia(i,i.return)),i!==null&&r&4&&Su(e,e.memoizedProps,i.memoizedProps);break;case 5:if(o=qt,qt=!1,Ha(a,e,t),qt=o,Ua(e),r&512&&(ze||i===null||Ia(i,i.return)),e.flags&32){a=e.stateNode;try{ko(a,""),Ae=!0}catch(d){_e(e,e.return,d)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Su(e,a,i!==null?i.memoizedProps:a)),r&1024&&(Cu=!0);break;case 6:if(Ha(a,e,t),Ua(e),r&4){if(e.stateNode===null)throw Error(R(162));a=e.memoizedProps,t=e.stateNode;try{t.nodeValue=a,Ae=!0}catch(d){_e(e,e.return,d)}}break;case 3:if(Ae=!1,ds=null,o=Dt,Dt=On(a.containerInfo),Ha(a,e,t),Dt=o,Ua(e),r&4&&i!==null&&i.memoizedState.isDehydrated)try{No(a.containerInfo)}catch(d){_e(e,e.return,d)}Cu&&(Cu=!1,ab(e)),Ae=!1;break;case 4:r=qt,qt=wa,i=Lh(),o=Dt,Dt=On(e.stateNode.containerInfo),Ha(a,e,t),Ua(e),Dt=o,Ae&&pn&&(Rs=!0),Ae=i,qt=r;break;case 12:Ha(a,e,t),Ua(e);break;case 31:Ha(a,e,t),Ua(e),r&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,_l(e,a)));break;case 13:Ha(a,e,t),Ua(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(td=lt()),r&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,_l(e,a)));break;case 22:o=e.memoizedState!==null,n=i!==null&&i.memoizedState!==null;var l=wa,s=ze,c=qt;wa=l||o,qt=c||o,ze=s||n,Ha(a,e,t),ze=s,qt=c,wa=l,Ua(e),r&8192&&(a=e.stateNode,a._visibility=o?a._visibility&-2:a._visibility|1,!o||i===null||n||wa||ze||(a=n||ze,t=wa,i=ze,wa=o||wa,ze=a,Di(e,2),wa=t,ze=i),!o&&qt||Lc(e,o)),r&4&&(a=e.updateQueue,a!==null&&(t=a.retryQueue,t!==null&&(a.retryQueue=null,_l(e,t))));break;case 19:Ha(a,e,t),Ua(e),r&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,_l(e,a)));break;case 30:r&512&&(ze||i===null||Ia(i,i.return)),r=Lh(),o=pn,n=(t&335544064)===t,l=e.memoizedProps,pn=n&&yi(l.default,l.update)!=="none",Ha(a,e,t),Ua(e),n&&i!==null&&Ae&&(e.flags|=4),pn=o,Ae=r;break;case 21:break;case 7:r&512&&(ze||i===null||Ia(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Ha(a,e,t),Ua(e)}}function Ua(e){var a=e.flags;if(a&2){try{for(var t,i=e.return;i!==null;){if(_x(i)){t=i;break}i=i.return}i=null;for(var r=e.return;r!==null;){if(Ap(r)){var o=r.stateNode;i===null?i=[o]:i.push(o)}if(Ip(r))break;r=r.return}var n=i;if(t==null)throw Error(R(160));switch(t.tag){case 27:var l=t.stateNode,s=Lu(e);Es(e,s,l,n);break;case 5:var c=t.stateNode;t.flags&32&&(ko(c,""),t.flags&=-33);var d=Lu(e);Es(e,d,c,n);break;case 3:case 4:var u=t.stateNode.containerInfo,p=Lu(e);xc(e,p,u,n);break;default:throw Error(R(161))}}catch(f){_e(e,e.return,f)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function ab(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;ab(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,Po=!0,a.reset(),Po=!1),e=e.sibling}}function Zr(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)tb(a,e),a=a.sibling;else Xx(a,!1)}function tb(e,a){var t=e.alternate;if(t===null)bc(e,!1);else switch(e.tag){case 3:if(Sc=_t=!1,gm(),Zr(a,e),!_t&&!Rs){if(e=jt,e!==null)for(var i=0;i<e.length;i+=3){t=e[i];var r=e[i+1];Mb(t,e[i+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sc=!0}jt=null;break;case 5:Zr(a,e);break;case 4:i=_t,_t=!1,Zr(a,e),_t&&(Rs=!0),_t=i;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?bc(e,!1):Zr(a,e));break;case 30:i=_t,r=gm(),_t=!1,Zr(a,e),_t&&(e.flags|=4);var o=e.memoizedProps,n=e.stateNode;a=hi(o,n),n=hi(t.memoizedProps,n);var l=yi(o.default,o.update);l==="none"?a=!1:(o=t.memoizedState,t.memoizedState=null,t=e.child,Wa=0,a=Dp(e,t,a,n,l,o,!0),Wa!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(Do(e,e.memoizedProps.onUpdate),jt=r):r!==null&&(r.push.apply(r,jt),jt=r),_t=(e.flags&32)!==0?!0:i;break;default:Zr(a,e)}}function Gt(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)Qx(e,a.alternate,a),a=a.sibling}function Di(e,a){for(e=e.child;e!==null;){var t=e,i=a;switch(t.tag){case 0:case 11:case 14:case 15:Yi(4,t,t.return),Di(t,i);break;case 1:Ia(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&qx(t,t.return,r),Di(t,i);break;case 27:(i&2)!==0&&Ob(t.stateNode,t.type,t.memoizedProps);case 5:Ia(t,t.return),t.tag!==5&&t.tag!==27||Sn(t),Di(t,i);break;case 6:Sn(t);break;case 26:Ia(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||ze||r.parentNode.removeChild(r),Di(t,i);break;case 22:t.memoizedState===null&&Di(t,i);break;case 30:Ia(t,t.return),Di(t,i);break;case 7:Ia(t,t.return);default:Di(t,i)}e=e.sibling}}function At(e,a,t){for(t=(a.subtreeFlags&8772)!==0?t:t&-2,a=a.child;a!==null;){var i=a.alternate,r=e,o=a,n=o.flags,l=(t&1)!==0;switch(o.tag){case 0:case 11:case 15:At(r,o,t),Zn(4,o);break;case 1:if(At(r,o,t),i=o,r=i.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(d){_e(i,i.return,d)}if(i=o,r=i.updateQueue,r!==null){var s=i.stateNode;try{var c=r.shared.hiddenCallbacks;if(c!==null)for(r.shared.hiddenCallbacks=null,r=0;r<c.length;r++)Kg(c[r],s)}catch(d){_e(i,i.return,d)}}l&&n&64&&Ux(o),Vt(o,o.return);break;case 27:(t&2)!==0&&Gx(o);case 5:o.tag!==5&&o.tag!==27||hm(o),At(r,o,t),l&&i===null&&n&4&&gc(o),Vt(o,o.return);break;case 6:hm(o);break;case 26:s=o.stateNode,o.memoizedState!==null||s===null||wa||qc(On(s.ownerDocument),o.type,s),At(r,o,t),l&&i===null&&n&4&&gc(o),Vt(o,o.return);break;case 12:At(r,o,t);break;case 31:At(r,o,t),l&&n&4&&$x(r,o);break;case 13:At(r,o,t),l&&n&4&&Jx(r,o);break;case 22:o.memoizedState===null&&At(r,o,t),Vt(o,o.return);break;case 30:At(r,o,t),Vt(o,o.return);break;case 7:Vt(o,o.return);default:At(r,o,t)}a=a.sibling}}function Mp(e,a){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&Qn(t))}function Tp(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Qn(e))}function xt(e,a,t,i){var r=(t&335544064)===t;if(a.subtreeFlags&(r?10262:10256))for(a=a.child;a!==null;)ib(e,a,t,i),a=a.sibling;else r&&Wx(a)}function ib(e,a,t,i){var r=(t&335544064)===t;r&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&os(a);var o=a.flags;switch(a.tag){case 0:case 11:case 15:xt(e,a,t,i),o&2048&&Zn(9,a);break;case 1:xt(e,a,t,i);break;case 3:xt(e,a,t,i),r&&Sc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,a.alternate!==null&&(o=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==o&&(a.refCount++,o!=null&&Qn(o)));break;case 12:if(o&2048){xt(e,a,t,i),o=a.stateNode;try{var n=a.memoizedProps,l=n.id,s=n.onPostCommit;typeof s=="function"&&s(l,a.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(c){_e(a,a.return,c)}}else xt(e,a,t,i);break;case 31:xt(e,a,t,i);break;case 13:xt(e,a,t,i);break;case 23:break;case 22:n=a.stateNode,l=a.alternate,a.memoizedState!==null?(r&&l!==null&&l.memoizedState===null&&os(l),n._visibility&2?xt(e,a,t,i):Ln(e,a)):(r&&l!==null&&l.memoizedState!==null&&os(a),n._visibility&2?xt(e,a,t,i):(n._visibility|=2,$r(e,a,t,i,(a.subtreeFlags&10256)!==0||!1))),o&2048&&Mp(l,a);break;case 24:xt(e,a,t,i),o&2048&&Tp(a.alternate,a);break;case 30:r&&(o=a.alternate,o!==null&&($t(o.child,!0),$t(a.child,!0))),xt(e,a,t,i);break;default:xt(e,a,t,i)}}function $r(e,a,t,i,r){for(r=r&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var o=e,n=a,l=t,s=i,c=n.flags;switch(n.tag){case 0:case 11:case 15:$r(o,n,l,s,r),Zn(8,n);break;case 23:break;case 22:var d=n.stateNode;n.memoizedState!==null?d._visibility&2?$r(o,n,l,s,r):Ln(o,n):(d._visibility|=2,$r(o,n,l,s,r)),r&&c&2048&&Mp(n.alternate,n);break;case 24:$r(o,n,l,s,r),r&&c&2048&&Tp(n.alternate,n);break;default:$r(o,n,l,s,r)}a=a.sibling}}function Ln(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var t=e,i=a,r=i.flags;switch(i.tag){case 22:Ln(t,i),r&2048&&Mp(i.alternate,i);break;case 24:Ln(t,i),r&2048&&Tp(i.alternate,i);break;default:Ln(t,i)}a=a.sibling}}var sr=8192;function or(e,a,t){if(e.subtreeFlags&sr)for(e=e.child;e!==null;)rb(e,a,t),e=e.sibling}function rb(e,a,t){switch(e.tag){case 26:or(e,a,t),e.flags&sr&&(e.memoizedState!==null?uS(t,Dt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&Gm(t,e)));break;case 5:or(e,a,t),e.flags&sr&&(e=e.stateNode,(a&335544128)===a&&Gm(t,e));break;case 3:case 4:var i=Dt;Dt=On(e.stateNode.containerInfo),or(e,a,t),Dt=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=sr,sr=16777216,or(e,a,t),sr=i):or(e,a,t));break;case 30:if((e.flags&sr)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var r=e.stateNode;r.paired=null,ot===null&&(ot=new Map),ot.set(i,r)}or(e,a,t);break;default:or(e,a,t)}}function ob(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function on(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var i=a[t];Sa=i,lb(i,e)}ob(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)nb(e),e=e.sibling}function nb(e){switch(e.tag){case 0:case 11:case 15:on(e),e.flags&2048&&Yi(9,e,e.return);break;case 3:on(e);break;case 12:on(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,ns(e)):on(e);break;default:on(e)}}function ns(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var i=a[t];Sa=i,lb(i,e)}ob(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:Yi(8,a,a.return),ns(a);break;case 22:t=a.stateNode,t._visibility&2&&(t._visibility&=-3,ns(a));break;default:ns(a)}e=e.sibling}}function lb(e,a){for(;Sa!==null;){var t=Sa;switch(t.tag){case 0:case 11:case 15:Yi(8,t,a);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var i=t.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Qn(t.memoizedState.cache)}if(i=t.child,i!==null)i.return=t,Sa=i;else e:for(t=e;Sa!==null;){i=Sa;var r=i.sibling,o=i.return;if(Zx(i),i===t){Sa=null;break e}if(r!==null){r.return=o,Sa=r;break e}Sa=o}}}var lw={getCacheForType:function(e){var a=Da(ha),t=a.data.get(e);return t===void 0&&(t=e(),a.data.set(e,t)),t},cacheSignal:function(){return Da(ha).controller.signal}},sw=typeof WeakMap=="function"?WeakMap:Map,Ee=0,Xe=null,Ce=null,ke=0,Ue=0,tt=null,Ni=!1,Uo=!1,Ep=!1,bi=0,da=0,$i=0,mr=0,Ps=0,nt=0,Ao=0,Cn=null,ja=null,kc=!1,td=0,sb=0,Ns=1/0,zs=null,Vi=null,la=0,Tt=null,Lr=null,Yt=0,Ic=0,Ac=null,db=null,yo=null,wo=null,So=null,kn=0,ls=null;function ut(){return(Ee&2)!==0&&ke!==0?ke&-ke:he.T!==null?Rp():fg()}function ub(){if(nt===0)if((ke&536870912)===0||ve){var e=Ml;Ml<<=1,(Ml&3932160)===0&&(Ml=262144),nt=e}else nt=536870912;return e=Ba.current,e!==null&&(e.flags|=32),nt}function Do(e,a){if(a!=null){var t=e.stateNode,i=t.ref;i===null&&(i=t.ref=Eb(hi(e.memoizedProps,t))),wo===null&&(wo=[]),wo.push(a.bind(null,i))}}function Qa(e,a,t){(e===Xe&&(Ue===2||Ue===9)||e.cancelPendingCommit!==null)&&(Mo(e,0),zi(e,ke,nt,!1)),jn(e,t),((Ee&2)===0||e!==Xe)&&(e===Xe&&((Ee&2)===0&&(mr|=t),da===4&&zi(e,ke,nt,!1)),ei(e))}function cb(e,a,t){if((Ee&6)!==0)throw Error(R(327));var i=!t&&(a&127)===0&&(a&e.expiredLanes)===0||Vn(e,a),r=i?cw(e,a):ku(e,a,!0),o=i;do{if(r===0){Uo&&!i&&zi(e,a,0,!1);break}else{if(t=e.current.alternate,o&&!dw(t)){r=ku(e,a,!1),o=!1;continue}if(r===2){if(o=a,e.errorRecoveryDisabledLanes&o)var n=0;else n=e.pendingLanes&-536870913,n=n!==0?n:n&536870912?536870912:0;if(n!==0){a=n;e:{var l=e;r=Cn;var s=l.current.memoizedState.isDehydrated;if(s&&(Mo(l,n).flags|=256),n=ku(l,n,!1),n!==2&&n!==6){if(Ep&&!s){l.errorRecoveryDisabledLanes|=o,mr|=o,r=4;break e}o=ja,ja=r,o!==null&&(ja===null?ja=o:ja.push.apply(ja,o))}r=n}if(o=!1,r!==2)continue}}if(r===1){Mo(e,0),zi(e,a,0,!0);break}e:{switch(i=e,o=r,o){case 0:case 1:throw Error(R(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:zi(i,a,nt,!Ni);break e;case 2:ja=null;break;case 3:case 5:break;default:throw Error(R(329))}if((a&62914560)===a&&(r=td+300-lt(),10<r)){if(zi(i,a,nt,!Ni),_s(i,0,!0)!==0)break e;Yt=a,i.timeoutHandle=Np(bm.bind(null,i,t,ja,zs,kc,a,nt,mr,Ao,Ni,o,"Throttled",-0,0),r);break e}bm(i,t,ja,zs,kc,a,nt,mr,Ao,Ni,o,null,-0,0)}}break}while(!0);ei(e)}function bm(e,a,t,i,r,o,n,l,s,c,d,u,p,f){e.timeoutHandle=-1;var b=a.subtreeFlags,y=(o&335544064)===o;if(u=null,(y||b&8192||(b&16785408)===16785408)&&(u={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Xt},ot=null,rb(a,o,u),y&&(b=u,y=e.containerInfo,y=(y.nodeType===9?y:y.ownerDocument).__reactViewTransition,y!=null&&(b.count++,b.waitingForViewTransition=!0,b=Hn.bind(b),y.finished.then(b,b))),b=(o&62914560)===o?td-lt():(o&4194048)===o?sb-lt():0,b=cS(u,b),b!==null)){Yt=o,e.cancelPendingCommit=b(ym.bind(null,e,a,o,t,i,r,n,l,s,c,d,u,null,p,f)),zi(e,o,n,!c);return}ym(e,a,o,t,i,r,n,l,s,c,d,u)}function dw(e){for(var a=e;;){var t=a.tag;if((t===0||t===11||t===15)&&a.flags&16384&&(t=a.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var i=0;i<t.length;i++){var r=t[i],o=r.getSnapshot;r=r.value;try{if(!ct(o(),r))return!1}catch{return!1}}if(t=a.child,a.subtreeFlags&16384&&t!==null)t.return=a,a=t;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function zi(e,a,t,i){a=sg(e,a),a&=~Ps,a&=~mr,e.suspendedLanes|=a,e.pingedLanes&=~a,i&&(e.warmLanes|=a),i=e.expirationTimes;for(var r=a;0<r;){var o=31-dt(r),n=1<<o;i[o]=-1,r&=~n}t!==0&&ug(e,t,a)}function id(){return(Ee&6)===0?(Yn(0,!1),!1):!0}function Bp(){if(Ce!==null){if(Ue===0)var e=Ce.return;else e=Ce,ui=Dr=null,mp(e),xo=null,Bn=0,e=Ce;for(;e!==null;)Hx(e.alternate,e),e=e.return;Ce=null}}function Mo(e,a){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,Ew(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Yt=0,Bp(),Xe=e,Ce=t=ci(e.current,null),ke=a,Ue=0,tt=null,Ni=!1,Uo=Vn(e,a),Ep=!1,Ao=nt=Ps=mr=$i=da=0,ja=Cn=null,kc=!1,bi=sg(e,a),Xs(),t}function pb(e,a){be=null,he.H=Ds,a===Oo||a===Zs?(a=jh(),Ue=3):a===lp?(a=jh(),Ue=4):Ue=a===Lp?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,tt=a,Ce===null&&(da=1,Ms(e,St(a,e.current)))}function fb(){var e=Ba.current;return e===null?!0:(ke&4194048)===ke?Na===null:(ke&62914560)===ke||(ke&536870912)!==0?e===Na:!1}function hb(){var e=he.H;return he.H=Ds,e===null?Ds:e}function mb(){var e=he.A;return he.A=lw,e}function Fs(){da=4,Ni||(ke&4194048)!==ke&&Ba.current!==null||(Uo=!0),($i&134217727)===0&&(mr&134217727)===0||Xe===null||zi(Xe,ke,nt,!1)}function ku(e,a,t){var i=Ee;Ee|=2;var r=hb(),o=mb();(Xe!==e||ke!==a)&&(zs=null,Mo(e,a)),a=!1;var n=da;e:do try{if(Ue!==0&&Ce!==null){var l=Ce,s=tt;switch(Ue){case 8:Bp(),n=6;break e;case 3:case 2:case 9:case 6:Ba.current===null&&(a=!0);var c=Ue;if(Ue=0,tt=null,po(e,l,s,c),t&&Uo){n=0;break e}break;default:c=Ue,Ue=0,tt=null,po(e,l,s,c)}}uw(),n=da;break}catch(d){pb(e,d)}while(!0);return a&&e.shellSuspendCounter++,ui=Dr=null,Ee=i,he.H=r,he.A=o,Ce===null&&(Xe=null,ke=0,Xs()),n}function uw(){for(;Ce!==null;)gb(Ce)}function cw(e,a){var t=Ee;Ee|=2;var i=hb(),r=mb();Xe!==e||ke!==a?(zs=null,Ns=lt()+500,Mo(e,a)):Uo=Vn(e,a);e:do try{if(Ue!==0&&Ce!==null){a=Ce;var o=tt;a:switch(Ue){case 1:Ue=0,tt=null,po(e,a,o,1);break;case 2:case 9:if(Vh(o)){Ue=0,tt=null,vm(a);break}a=function(){Ue!==2&&Ue!==9||Xe!==e||(Ue=7),ei(e)},o.then(a,a);break e;case 3:Ue=7;break e;case 4:Ue=5;break e;case 7:Vh(o)?(Ue=0,tt=null,vm(a)):(Ue=0,tt=null,po(e,a,o,7));break;case 5:var n=null;switch(Ce.tag){case 26:n=Ce.memoizedState;case 5:case 27:var l=Ce;if(n?qb(n):l.stateNode.complete){Ue=0,tt=null;var s=l.sibling;if(s!==null)Ce=s;else{var c=l.return;c!==null?(Ce=c,rd(c)):Ce=null}break a}}Ue=0,tt=null,po(e,a,o,5);break;case 6:Ue=0,tt=null,po(e,a,o,6);break;case 8:Bp(),da=6;break e;default:throw Error(R(462))}}pw();break}catch(d){pb(e,d)}while(!0);return ui=Dr=null,he.H=i,he.A=r,Ee=t,Ce!==null?0:(Xe=null,ke=0,Xs(),da)}function pw(){for(;Ce!==null&&!M1();)gb(Ce)}function gb(e){var a=Ox(e.alternate,e,bi);e.memoizedProps=e.pendingProps,a===null?rd(e):Ce=a}function vm(e){var a=e,t=a.alternate;switch(a.tag){case 15:case 0:a=lm(t,a,a.pendingProps,a.type,void 0,ke);break;case 11:a=lm(t,a,a.pendingProps,a.type.render,a.ref,ke);break;case 5:mp(a);var i=a;i===Ca&&(ve?(ws(i),i.tag===5&&i.stateNode!=null&&(Je=i.stateNode)):(ws(i),ve=!0));default:Hx(t,a),a=Ce=Ug(a,bi),a=Ox(t,a,bi)}e.memoizedProps=e.pendingProps,a===null?rd(e):Ce=a}function po(e,a,t,i){ui=Dr=null,mp(a),xo=null,Bn=0;var r=a.return;try{if(Jy(e,r,a,t,ke)){da=1,Ms(e,St(t,e.current)),Ce=null;return}}catch(o){if(r!==null)throw Ce=r,o;da=1,Ms(e,St(t,e.current)),Ce=null;return}a.flags&32768?(ve||i===1?e=!0:Uo||(ke&536870912)!==0?e=!1:(Ni=e=!0,(i===2||i===9||i===3||i===6)&&(i=Ba.current,i!==null&&i.tag===13&&(i.flags|=16384))),xb(a,e)):rd(a)}function rd(e){var a=e;do{if((a.flags&32768)!==0){xb(a,Ni);return}e=a.return;var t=iw(a.alternate,a,bi);if(t!==null){Ce=t;return}if(a=a.sibling,a!==null){Ce=a;return}Ce=a=e}while(a!==null);da===0&&(da=5)}function xb(e,a){do{var t=rw(e.alternate,e);if(t!==null){t.flags&=32767,Ce=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!a&&(e=e.sibling,e!==null)){Ce=e;return}Ce=e=t}while(e!==null);da=6,Ce=null}function ym(e,a,t,i,r,o,n,l,s,c,d,u){e.cancelPendingCommit=null;do od();while(la!==0);if((Ee&6)!==0)throw Error(R(327));if(a!==null){if(a===e.current)throw Error(R(177));e===Xe&&(Ce=Xe=null,ke=0),Lr=a,Tt=e,Yt=t,Ac=r,db=i,fw(e,a,t,n,l,s,u)}}function fw(e,a,t,i,r,o,n){var l=a.lanes|a.childLanes;if(Ic=l,l|=ap,H1(e,t,l,i,r,o),wo=null,(t&335544064)===t?(So=qy(e),i=10262):(So=null,i=10256),(a.subtreeFlags&i)!==0||(a.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,vw(gs,function(){return Ec(),null})):(e.callbackNode=null,e.callbackPriority=0),Bs=!1,i=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||i){i=he.T,he.T=null,r=Be.p,Be.p=2,o=Ee,Ee|=4;try{ow(e,a,t)}finally{Ee=o,Be.p=r,he.T=i}}la=1,Bs?yo=Fw(n,e.containerInfo,So,Dc,Mc,mw,Tc,Ec,hw,null,null):(Dc(),Mc(),Tc())}function hw(e){if(la!==0){var a=Tt.onRecoverableError;a(e,{componentStack:null})}}function mw(){la===3&&(la=0,tb(Lr,Tt),la=4)}function Dc(){if(la===1){la=0;var e=Tt,a=Lr,t=Yt,i=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||i){i=he.T,he.T=null;var r=Be.p;Be.p=2;var o=Ee;Ee|=4;try{pn=Rs=!1,eb(a,e,t),t=Nc;var n=Bg(e.containerInfo),l=t.focusedElem,s=t.selectionRange;if(n!==l&&l&&l.ownerDocument&&Eg(l.ownerDocument.documentElement,l)){if(s!==null&&ep(l)){var c=s.start,d=s.end;if(d===void 0&&(d=c),"selectionStart"in l)l.selectionStart=c,l.selectionEnd=Math.min(d,l.value.length);else{var u=l.ownerDocument||document,p=u&&u.defaultView||window;if(p.getSelection){var f=p.getSelection(),b=l.textContent.length,y=Math.min(s.start,b),C=s.end===void 0?y:Math.min(s.end,b);!f.extend&&y>C&&(n=C,C=y,y=n);var h=zh(l,y),m=zh(l,C);if(h&&m&&(f.rangeCount!==1||f.anchorNode!==h.node||f.anchorOffset!==h.offset||f.focusNode!==m.node||f.focusOffset!==m.offset)){var g=u.createRange();g.setStart(h.node,h.offset),f.removeAllRanges(),y>C?(f.addRange(g),f.extend(m.node,m.offset)):(g.setEnd(m.node,m.offset),f.addRange(g))}}}}for(u=[],f=l;f=f.parentNode;)f.nodeType===1&&u.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<u.length;l++){var x=u[l];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Po=!!Pc,Nc=Pc=null}finally{Ee=o,Be.p=r,he.T=i}}e.current=a,la=2}}function Mc(){if(la===2){la=0;var e=Tt,a=Lr,t=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||t){t=he.T,he.T=null;var i=Be.p;Be.p=2;var r=Ee;Ee|=4;try{Qx(e,a.alternate,a)}finally{Ee=r,Be.p=i,he.T=t}}la=3}}function Tc(){if(la===4||la===3){la=0;var e=yo;yo=null,T1();var a=Tt,t=Lr,i=Yt,r=db,o=(i&335544064)===i?10262:10256;if((t.subtreeFlags&o)!==0||(t.flags&o)!==0?la=5:(la=0,Lr=Tt=null,bb(a,a.pendingLanes)),o=a.pendingLanes,o===0&&(Vi=null),Qc(i),t=t.stateNode,st&&typeof st.onCommitFiberRoot=="function")try{st.onCommitFiberRoot(Gn,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=he.T,o=Be.p,Be.p=2,he.T=null;try{for(var n=a.onRecoverableError,l=0;l<r.length;l++){var s=r[l];n(s.value,{componentStack:s.stack})}}finally{he.T=t,Be.p=o}}if(r=wo,n=So,So=null,r!==null&&(wo=null,n===null&&(n=[]),e!==null))for(s=0;s<r.length;s++)t=(0,r[s])(n),t!==void 0&&e.finished.finally(t);(Yt&3)!==0&&od(),ei(a),o=a.pendingLanes,(i&261930)!==0&&(o&42)!==0?a===ls?kn++:(kn=0,ls=a):(kn=0,ls=null),Yn(0,!1)}}function bb(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,Qn(a)))}function od(){return yo!==null&&(yo.skipTransition(),yo=null),Dc(),Mc(),Tc(),Ec()}function Ec(){if(la!==5)return!1;var e=Tt,a=Ic;Ic=0;var t=Qc(Yt),i=he.T,r=Be.p;try{Be.p=32>t?32:t,he.T=null,t=Ac,Ac=null;var o=Tt,n=Yt;if(la=0,Lr=Tt=null,Yt=0,(Ee&6)!==0)throw Error(R(331));var l=Ee;if(Ee|=4,nb(o.current),ib(o,o.current,n,t),Ee=l,Yn(0,!1),st&&typeof st.onPostCommitFiberRoot=="function")try{st.onPostCommitFiberRoot(Gn,o)}catch{}return!0}finally{Be.p=r,he.T=i,bb(e,a)}}function wm(e,a,t){a=St(t,a),a=uc(e.stateNode,a,2),e=qi(e,a,2),e!==null&&(jn(e,2),ei(e))}function _e(e,a,t){if(e.tag===3)wm(e,e,t);else for(;a!==null;){if(a.tag===3){wm(a,e,t);break}else if(a.tag===1){var i=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Vi===null||!Vi.has(i))){e=St(t,e),t=Rx(2),i=qi(a,t,2),i!==null&&(Px(t,i,a,e),jn(i,2),ei(i));break}}a=a.return}}function Iu(e,a,t){var i=e.pingCache;if(i===null){i=e.pingCache=new sw;var r=new Set;i.set(a,r)}else r=i.get(a),r===void 0&&(r=new Set,i.set(a,r));r.has(t)||(Ep=!0,r.add(t),e=gw.bind(null,e,a,t),a.then(e,e))}function gw(e,a,t){var i=e.pingCache;i!==null&&i.delete(a),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,Xe===e&&(ke&t)===t&&((da===4||da===3&&(ke&62914560)===ke&&300>lt()-td)&&(Ee&2)===0?Mo(e,0):Ps|=t,Ao===ke&&(Ao=0)),ei(e)}function vb(e,a){a===0&&(a=dg()),e=Ar(e,a),e!==null&&(jn(e,a),ei(e))}function xw(e){var a=e.memoizedState,t=0;a!==null&&(t=a.retryLane),vb(e,t)}function bw(e,a){var t=0;switch(e.tag){case 31:case 13:var i=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(R(314))}i!==null&&i.delete(a),vb(e,t)}function vw(e,a){return Wc(e,a)}var To=null,Jr=null,Bc=!1,Os=!1,Au=!1,Fi=0;function ei(e){e!==Jr&&e.next===null&&(Jr===null?To=Jr=e:Jr=Jr.next=e),Os=!0,Bc||(Bc=!0,ww())}function Yn(e,a){if(!Au&&Os){Au=!0;do for(var t=!1,i=To;i!==null;){if(!a)if(e!==0){var r=i.pendingLanes;if(r===0)var o=0;else{var n=i.suspendedLanes,l=i.pingedLanes;o=(1<<31-dt(42|e)+1)-1,o&=r&~(n&~l),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(t=!0,Sm(i,o))}else o=ke,o=_s(i,i===Xe?o:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(o&3)===0||Vn(i,o)||(t=!0,Sm(i,o));i=i.next}while(t);Au=!1}}function yw(){yb()}function yb(){Os=Bc=!1;var e=0;Fi!==0&&Tw()&&(e=Fi);for(var a=lt(),t=null,i=To;i!==null;){var r=i.next,o=wb(i,a);o===0?(i.next=null,t===null?To=r:t.next=r,r===null&&(Jr=t)):(t=i,(e!==0||(o&3)!==0)&&(Os=!0)),i=r}la!==0&&la!==5||Yn(e,!1),Fi!==0&&(Fi=0)}function wb(e,a){for(var t=e.suspendedLanes,i=e.pingedLanes,r=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var n=31-dt(o),l=1<<n,s=r[n];s===-1?((l&t)===0||(l&i)!==0)&&(r[n]=O1(l,a)):s<=a&&(e.expiredLanes|=l),o&=~l}if(a=Xe,t=ke,t=_s(e,e===a?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,t===0||e===a&&(Ue===2||Ue===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&ou(i),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||Vn(e,t)){if(a=t&-t,a===e.callbackPriority)return a;switch(i!==null&&ou(i),Qc(t)){case 2:case 8:t=ng;break;case 32:t=gs;break;case 268435456:t=lg;break;default:t=gs}return i=Sb.bind(null,e),t=Wc(t,i),e.callbackPriority=a,e.callbackNode=t,a}return i!==null&&i!==null&&ou(i),e.callbackPriority=2,e.callbackNode=null,2}function Sb(e,a){if(la!==0&&la!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(od()&&e.callbackNode!==t)return null;var i=ke;return i=_s(e,e===Xe?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(cb(e,i,a),wb(e,lt()),e.callbackNode!=null&&e.callbackNode===t?Sb.bind(null,e):null)}function Sm(e,a){if(od())return null;cb(e,a,!0)}function ww(){Bw(function(){(Ee&6)!==0?Wc(og,yw):yb()})}function Rp(){if(Fi===0){var e=vr;e===0&&(e=Dl,Dl<<=1,(Dl&261888)===0&&(Dl=256)),Fi=e}return Fi}function Lm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Kl(e)}function Sw(e,a,t,i,r){if(a==="submit"&&t&&t.stateNode===r){var o=Lm((r[Za]||null).action),n=i.submitter;n&&(a=(a=n[Za]||null)?Lm(a.formAction):n.getAttribute("formAction"),a!==null&&(o=a,n=null));var l=new Vs("action","action",null,i,r);e.push({event:l,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Fi!==0){var s=new FormData(r,n);sc(t,{pending:!0,data:s,method:r.method,action:o},null,s)}}else typeof o=="function"&&(l.preventDefault(),s=new FormData(r,n),sc(t,{pending:!0,data:s,method:r.method,action:o},o,s))},currentTarget:r}]})}}for(Gl=0;Gl<Yu.length;Gl++)Vl=Yu[Gl],Cm=Vl.toLowerCase(),km=Vl[0].toUpperCase()+Vl.slice(1),Et(Cm,"on"+km);var Vl,Cm,km,Gl;Et(Pg,"onAnimationEnd");Et(Ng,"onAnimationIteration");Et(zg,"onAnimationStart");Et("dblclick","onDoubleClick");Et("focusin","onFocus");Et("focusout","onBlur");Et(Ry,"onTransitionRun");Et(Py,"onTransitionStart");Et(Ny,"onTransitionCancel");Et(Fg,"onTransitionEnd");Co("onMouseEnter",["mouseout","mouseover"]);Co("onMouseLeave",["mouseout","mouseover"]);Co("onPointerEnter",["pointerout","pointerover"]);Co("onPointerLeave",["pointerout","pointerover"]);kr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));kr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));kr("onBeforeInput",["compositionend","keypress","textInput","paste"]);kr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));kr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));kr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Nn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Lw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Nn));function Lb(e,a){a=(a&4)!==0;for(var t=0;t<e.length;t++){var i=e[t],r=i.event;i=i.listeners;e:{var o=void 0;if(a)for(var n=i.length-1;0<=n;n--){var l=i[n],s=l.instance,c=l.currentTarget;if(l=l.listener,s!==o&&r.isPropagationStopped())break e;o=l,r.currentTarget=c;try{o(r)}catch(d){bs(d)}r.currentTarget=null,o=s}else for(n=0;n<i.length;n++){if(l=i[n],s=l.instance,c=l.currentTarget,l=l.listener,s!==o&&r.isPropagationStopped())break e;o=l,r.currentTarget=c;try{o(r)}catch(d){bs(d)}r.currentTarget=null,o=s}}}}function Le(e,a){var t=a[vh];t===void 0&&(t=a[vh]=new Set);var i=e+"__bubble";t.has(i)||(Cb(a,e,2,!1),t.add(i))}function Du(e,a,t){var i=0;a&&(i|=4),Cb(t,e,i,a)}var jl="_reactListening"+Math.random().toString(36).slice(2);function Pp(e){if(!e[jl]){e[jl]=!0,mg.forEach(function(t){t!=="selectionchange"&&(Lw.has(t)||Du(t,!1,e),Du(t,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[jl]||(a[jl]=!0,Du("selectionchange",!1,a))}}function Cb(e,a,t,i){switch(Qb(a)){case 2:var r=mS;break;case 8:r=gS;break;default:r=qp}t=r.bind(null,a,t,e),r=void 0,!Xu||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(r=!0),i?r!==void 0?e.addEventListener(a,t,{capture:!0,passive:r}):e.addEventListener(a,t,!0):r!==void 0?e.addEventListener(a,t,{passive:r}):e.addEventListener(a,t,!1)}function Mu(e,a,t,i,r){var o=i;if((a&1)===0&&(a&2)===0&&i!==null)e:for(;;){if(i===null)return;var n=i.tag;if(n===3||n===4){var l=i.stateNode.containerInfo;if(l===r)break;if(n===4)for(n=i.return;n!==null;){var s=n.tag;if((s===3||s===4)&&n.stateNode.containerInfo===r)return;n=n.return}for(;l!==null;){if(n=dr(l),n===null)return;if(s=n.tag,s===5||s===6||s===26||s===27){i=o=n;continue e}l=l.parentNode}}i=i.return}Lg(function(){var c=o,d=Zc(t),u=[];e:{var p=Og.get(e);if(p!==void 0){var f=Vs,b=e;switch(e){case"keypress":if(Yl(t)===0)break e;case"keydown":case"keyup":f=dy;break;case"focusin":b="focus",f=cu;break;case"focusout":b="blur",f=cu;break;case"beforeblur":case"afterblur":f=cu;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Ah;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=Y1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=hy;break;case Pg:case Ng:case zg:f=ey;break;case Fg:f=gy;break;case"scroll":case"scrollend":f=K1;break;case"wheel":f=by;break;case"copy":case"cut":case"paste":f=ty;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Mh;break;case"submit":f=py;break;case"toggle":case"beforetoggle":f=yy}var y=(a&4)!==0,C=!y&&(e==="scroll"||e==="scrollend"),h=y?p!==null?p+"Capture":null:p;y=[];for(var m=c,g;m!==null;){var x=m;if(g=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||g===null||h===null||(x=An(m,h),x!=null&&y.push(zn(m,x,g))),C)break;m=m.return}0<y.length&&(p=new f(p,b,null,t,d),u.push({event:p,listeners:y}))}}if((a&7)===0){e:{if(f=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",f&&t!==Wu&&(b=t.relatedTarget||t.fromElement)&&(dr(b)||b[zo]))break e;(p||f)&&(b=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,p?(f=t.relatedTarget||t.toElement,p=c,f=f?dr(f):null,f!==null&&(C=_n(f),y=f.tag,f!==C||y!==5&&y!==27&&y!==6)&&(f=null)):(p=null,f=c),p!==f&&(y=Ah,x="onMouseLeave",h="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(y=Mh,x="onPointerLeave",h="onPointerEnter",m="pointer"),C=p==null?b:un(p),g=f==null?b:un(f),b=new y(x,m+"leave",p,t,d),b.target=C,b.relatedTarget=g,x=null,dr(d)===c&&(y=new y(h,m+"enter",f,t,d),y.target=g,y.relatedTarget=C,x=y),C=x,y=p&&f?Pu(p,f,Cw):null,p!==null&&Im(u,b,p,y,!1),f!==null&&C!==null&&Im(u,C,f,y,!0)))}e:{if(p=c?un(c):window,f=p.nodeName&&p.nodeName.toLowerCase(),f==="select"||f==="input"&&p.type==="file")var w=Rh;else if(Bh(p))if(Mg)w=Ty;else{w=Dy;var I=Ay}else f=p.nodeName,!f||f.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?c&&Kc(c.elementType)&&(w=Rh):w=My;if(w&&(w=w(e,c))){Dg(u,w,t,d);break e}I&&I(e,p,c)}switch(I=c?un(c):window,e){case"focusin":(Bh(I)||I.contentEditable==="true")&&(oo=I,Ku=c,mn=null);break;case"focusout":mn=Ku=oo=null;break;case"mousedown":Zu=!0;break;case"contextmenu":case"mouseup":case"dragend":Zu=!1,Fh(u,t,d);break;case"selectionchange":if(By)break;case"keydown":case"keyup":Fh(u,t,d)}var A;if(Jc)e:{switch(e){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else ro?Ig(e,t)&&(T="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(T="onCompositionStart");T&&(kg&&t.locale!=="ko"&&(ro||T!=="onCompositionStart"?T==="onCompositionEnd"&&ro&&(A=Cg()):(Ri=d,Yc="value"in Ri?Ri.value:Ri.textContent,ro=!0)),I=Hs(c,T),0<I.length&&(T=new Dh(T,e,null,t,d),u.push({event:T,listeners:I}),A?T.data=A:(A=Ag(t),A!==null&&(T.data=A)))),(A=Sy?Ly(e,t):Cy(e,t))&&(T=Hs(c,"onBeforeInput"),0<T.length&&(I=new Dh("onBeforeInput","beforeinput",null,t,d),u.push({event:I,listeners:T}),I.data=A)),Sw(u,e,c,t,d)}Lb(u,a)})}function zn(e,a,t){return{instance:e,listener:a,currentTarget:t}}function Hs(e,a){for(var t=a+"Capture",i=[];e!==null;){var r=e,o=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||o===null||(r=An(e,t),r!=null&&i.unshift(zn(e,r,o)),r=An(e,a),r!=null&&i.push(zn(e,r,o))),e.tag===3)return i;e=e.return}return[]}function Cw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Im(e,a,t,i,r){for(var o=a._reactName,n=[];t!==null&&t!==i;){var l=t,s=l.alternate,c=l.stateNode;if(l=l.tag,s!==null&&s===i)break;l!==5&&l!==26&&l!==27||c===null||(s=c,r?(c=An(t,o),c!=null&&n.unshift(zn(t,c,s))):r||(c=An(t,o),c!=null&&n.push(zn(t,c,s)))),t=t.return}n.length!==0&&e.push({event:a,listeners:n})}var kw=/\r\n?/g,Iw=/\u0000|\uFFFD/g;function Am(e){return(typeof e=="string"?e:""+e).replace(kw,`
`).replace(Iw,"")}function kb(e,a){return a=Am(a),Am(e)===a}function qe(e,a,t,i,r,o){switch(t){case"children":if(typeof i=="string")a==="body"||a==="textarea"&&i===""||ko(e,i);else if(typeof i=="number"||typeof i=="bigint")a!=="body"&&ko(e,""+i);else return;break;case"className":El(e,"class",i);break;case"tabIndex":El(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":El(e,t,i);break;case"style":Sg(e,i,o);return;case"data":if(a!=="object"){El(e,"data",i);break}case"src":case"href":if(i===""&&(a!=="a"||t!=="href")){e.removeAttribute(t);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(t);break}i=Kl(i),e.setAttribute(t,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(t==="formAction"?(a!=="input"&&qe(e,a,"name",r.name,r,null),qe(e,a,"formEncType",r.formEncType,r,null),qe(e,a,"formMethod",r.formMethod,r,null),qe(e,a,"formTarget",r.formTarget,r,null)):(qe(e,a,"encType",r.encType,r,null),qe(e,a,"method",r.method,r,null),qe(e,a,"target",r.target,r,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(t);break}i=Kl(i),e.setAttribute(t,i);break;case"onClick":i!=null&&(e.onclick=Xt);return;case"onScroll":i!=null&&Le("scroll",e);return;case"onScrollEnd":i!=null&&Le("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(R(61));if(t=i.__html,t!=null){if(r.children!=null)throw Error(R(60));o?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}t=Kl(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(t,i):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":i===!0?e.setAttribute(t,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(t,i):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(t,i):e.removeAttribute(t);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(t):e.setAttribute(t,i);break;case"popover":Le("beforetoggle",e),Le("toggle",e),Ql(e,"popover",i);break;case"xlinkActuate":li(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":li(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":li(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":li(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":li(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":li(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":li(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":li(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":li(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Ql(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=X1.get(t)||t,Ql(e,t,i);else return}Ae=!0}function Rc(e,a,t,i,r,o){switch(t){case"style":Sg(e,i,o);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(R(61));if(t=i.__html,t!=null){if(r.children!=null)throw Error(R(60));o?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof i=="string")ko(e,i);else if(typeof i=="number"||typeof i=="bigint")ko(e,""+i);else return;break;case"onScroll":i!=null&&Le("scroll",e);return;case"onScrollEnd":i!=null&&Le("scrollend",e);return;case"onClick":i!=null&&(e.onclick=Xt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!gg.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),o=t.slice(2,r?t.length-7:void 0),a=e[Za]||null,a=a!=null?a[t]:null,typeof a=="function"&&e.removeEventListener(o,a,r),typeof i=="function")){typeof a!="function"&&a!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(o,i,r);break e}Ae=!0,t in e?e[t]=i:i===!0?e.setAttribute(t,""):Ql(e,t,i)}return}Ae=!0}function Ea(e,a,t){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Le("error",e),Le("load",e);var i=!1,r=!1,o;for(o in t)if(t.hasOwnProperty(o)){var n=t[o];if(n!=null)switch(o){case"src":i=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(R(137,a));default:qe(e,a,o,n,t,null)}}r&&qe(e,a,"srcSet",t.srcSet,t,null),i&&qe(e,a,"src",t.src,t,null);return;case"input":Le("invalid",e);var l=o=n=r=null,s=null,c=null;for(i in t)if(t.hasOwnProperty(i)){var d=t[i];if(d!=null)switch(i){case"name":r=d;break;case"type":n=d;break;case"checked":s=d;break;case"defaultChecked":c=d;break;case"value":o=d;break;case"defaultValue":l=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(R(137,a));break;default:qe(e,a,i,d,t,null)}}vg(e,o,l,s,c,n,r,!1);return;case"select":Le("invalid",e),i=n=o=null;for(r in t)if(t.hasOwnProperty(r)&&(l=t[r],l!=null))switch(r){case"value":o=l;break;case"defaultValue":n=l;break;case"multiple":i=l;default:qe(e,a,r,l,t,null)}a=o,t=n,e.multiple=!!i,a!=null?ho(e,!!i,a,!1):t!=null&&ho(e,!!i,t,!0);return;case"textarea":Le("invalid",e),o=r=i=null;for(n in t)if(t.hasOwnProperty(n)&&(l=t[n],l!=null))switch(n){case"value":i=l;break;case"defaultValue":r=l;break;case"children":o=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(R(91));break;default:qe(e,a,n,l,t,null)}wg(e,i,r,o);return;case"option":for(s in t)if(t.hasOwnProperty(s)&&(i=t[s],i!=null))switch(s){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:qe(e,a,s,i,t,null)}return;case"dialog":Le("beforetoggle",e),Le("toggle",e),Le("cancel",e),Le("close",e);break;case"iframe":case"object":Le("load",e);break;case"video":case"audio":for(i=0;i<Nn.length;i++)Le(Nn[i],e);break;case"image":Le("error",e),Le("load",e);break;case"details":Le("toggle",e);break;case"embed":case"source":case"link":Le("error",e),Le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in t)if(t.hasOwnProperty(c)&&(i=t[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(R(137,a));default:qe(e,a,c,i,t,null)}return;default:if(Kc(a)){for(d in t)t.hasOwnProperty(d)&&(i=t[d],i!==void 0&&Rc(e,a,d,i,t,void 0));return}}for(l in t)t.hasOwnProperty(l)&&(i=t[l],i!=null&&qe(e,a,l,i,t,null))}var Aw={};function Dw(e,a,t,i){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,o=null,n=null,l=null,s=null,c=null,d=null;for(f in t){var u=t[f];if(t.hasOwnProperty(f)&&u!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":s=u;default:i.hasOwnProperty(f)||qe(e,a,f,null,i,u)}}for(var p in i){var f=i[p];if(u=t[p],i.hasOwnProperty(p)&&(f!=null||u!=null))switch(p){case"type":f!==u&&(Ae=!0),o=f;break;case"name":f!==u&&(Ae=!0),r=f;break;case"checked":f!==u&&(Ae=!0),c=f;break;case"defaultChecked":f!==u&&(Ae=!0),d=f;break;case"value":f!==u&&(Ae=!0),n=f;break;case"defaultValue":f!==u&&(Ae=!0),l=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(R(137,a));break;default:f!==u&&qe(e,a,p,f,i,u)}}ju(e,n,l,s,c,d,o,r);return;case"select":f=n=l=p=null;for(o in t)if(s=t[o],t.hasOwnProperty(o)&&s!=null)switch(o){case"value":break;case"multiple":f=s;default:i.hasOwnProperty(o)||qe(e,a,o,null,i,s)}for(r in i)if(o=i[r],s=t[r],i.hasOwnProperty(r)&&(o!=null||s!=null))switch(r){case"value":o!==s&&(Ae=!0),p=o;break;case"defaultValue":o!==s&&(Ae=!0),l=o;break;case"multiple":o!==s&&(Ae=!0),n=o;default:o!==s&&qe(e,a,r,o,i,s)}a=l,t=n,i=f,p!=null?ho(e,!!t,p,!1):!!i!=!!t&&(a!=null?ho(e,!!t,a,!0):ho(e,!!t,t?[]:"",!1));return;case"textarea":f=p=null;for(l in t)if(r=t[l],t.hasOwnProperty(l)&&r!=null&&!i.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:qe(e,a,l,null,i,r)}for(n in i)if(r=i[n],o=t[n],i.hasOwnProperty(n)&&(r!=null||o!=null))switch(n){case"value":r!==o&&(Ae=!0),p=r;break;case"defaultValue":r!==o&&(Ae=!0),f=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(R(91));break;default:r!==o&&qe(e,a,n,r,i,o)}yg(e,p,f);return;case"option":for(var b in t)if(p=t[b],t.hasOwnProperty(b)&&p!=null&&!i.hasOwnProperty(b))switch(b){case"selected":e.selected=!1;break;default:qe(e,a,b,null,i,p)}for(s in i)if(p=i[s],f=t[s],i.hasOwnProperty(s)&&p!==f&&(p!=null||f!=null))switch(s){case"selected":p!==f&&(Ae=!0),e.selected=p&&typeof p!="function"&&typeof p!="symbol";break;default:qe(e,a,s,p,i,f)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var y in t)p=t[y],t.hasOwnProperty(y)&&p!=null&&!i.hasOwnProperty(y)&&qe(e,a,y,null,i,p);for(c in i)if(p=i[c],f=t[c],i.hasOwnProperty(c)&&p!==f&&(p!=null||f!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(R(137,a));break;default:qe(e,a,c,p,i,f)}return;default:if(Kc(a)){for(var C in t)p=t[C],t.hasOwnProperty(C)&&p!==void 0&&!i.hasOwnProperty(C)&&Rc(e,a,C,void 0,i,p);for(d in i)p=i[d],f=t[d],!i.hasOwnProperty(d)||p===f||p===void 0&&f===void 0||Rc(e,a,d,p,i,f);return}}for(var h in t)p=t[h],t.hasOwnProperty(h)&&p!=null&&!i.hasOwnProperty(h)&&qe(e,a,h,null,i,p);for(u in i)p=i[u],f=t[u],!i.hasOwnProperty(u)||p===f||p==null&&f==null||qe(e,a,u,p,i,f)}function Dm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Mw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,t=performance.getEntriesByType("resource"),i=0;i<t.length;i++){var r=t[i],o=r.transferSize,n=r.initiatorType,l=r.duration;if(o&&l&&Dm(n)){for(n=0,l=r.responseEnd,i+=1;i<t.length;i++){var s=t[i],c=s.startTime;if(c>l)break;var d=s.transferSize,u=s.initiatorType;d&&Dm(u)&&(s=s.responseEnd,n+=d*(s<l?1:(l-c)/(s-c)))}if(--i,a+=8*(o+n)/(r.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Pc=null,Nc=null;function Fn(e){return e.nodeType===9?e:e.ownerDocument}function Mm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ib(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function Ab(e,a,t,i){return t=Fn(t).createElement(e),t[Aa]=i,t[Za]=a,Ea(t,e,a),La(t),t}function zc(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var Tu=null;function Tw(){var e=window.event;return e&&e.type==="popstate"?e===Tu?!1:(Tu=e,!0):(Tu=null,!1)}var Np=typeof setTimeout=="function"?setTimeout:void 0,Ew=typeof clearTimeout=="function"?clearTimeout:void 0,Tm=typeof Promise=="function"?Promise:void 0,Em=typeof requestAnimationFrame=="function"?requestAnimationFrame:Np,Bw=typeof queueMicrotask=="function"?queueMicrotask:typeof Tm<"u"?function(e){return Tm.resolve(null).then(e).catch(Rw)}:Np;function Rw(e){setTimeout(function(){throw e})}function er(e){return e==="head"}function Bm(e,a){var t=a,i=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(i===0){e.removeChild(r),No(a);return}i--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")i++;else if(t==="html")Bu(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Bu(t);for(var o=t.firstChild;o;){var n=o.nextSibling,l=o.nodeName;o[Wn]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&o.rel.toLowerCase()==="stylesheet"||t.removeChild(o),o=n}}else t==="body"&&Bu(e.ownerDocument.body);t=r}while(t);No(a)}function Rm(e,a){var t=e;e=0;do{var i=t.nextSibling;if(t.nodeType===1?a?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(a?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),i&&i.nodeType===8)if(t=i.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=i}while(t)}function Db(e,a,t){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(a=e.getClientRects(),a.length===1)var i=1;else for(var r=i=0;r<a.length;r++){var o=a[r];0<o.width&&0<o.height&&i++}i===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function Mb(e,a){e=e.style,a=a.style;var t=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(t=a.display,e.display=t==null||typeof t=="boolean"?"":t,t=a.margin,t!=null?e.margin=t:(t=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function Tb(e,a,t){return t=t.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function Fc(e){var a=e.getBoundingClientRect(),t=getComputedStyle(e);return Tb(a,t,e)}function Pw(e){var a=e.getBoundingClientRect();a=new DOMRect(a.x+2e4,a.y+2e4,a.width,a.height);var t=getComputedStyle(e);return Tb(a,t,e)}function Nw(e){return e.documentElement.clientHeight}function zw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Fw(e,a,t,i,r,o,n,l,s){var c=a.nodeType===9?a:a.ownerDocument;try{var d=c.startViewTransition({update:function(){var p=c.defaultView,f=p.navigation&&p.navigation.transition,b=c.fonts.status;i();var y=[];if(b==="loaded"&&(Nw(c),c.fonts.status==="loading"&&y.push(c.fonts.ready)),b=y.length,e!==null)for(var C=e.suspenseyImages,h=0,m=0;m<C.length;m++){var g=C[m];if(!g.complete){var x=g.getBoundingClientRect();if(0<x.bottom&&0<x.right&&x.top<p.innerHeight&&x.left<p.innerWidth){if(h+=_b(g),h>us){y.length=b;break}g=new Promise(zw.bind(g)),y.push(g)}}}if(0<y.length)return p=Promise.race([Promise.all(y),new Promise(function(w){return setTimeout(w,500)})]).then(r,r),(f?Promise.allSettled([f.finished,p]):p).then(o,o);if(r(),f)return f.finished.then(o,o);o()},types:t});c.__reactViewTransition=d;var u=[];return d.ready.then(function(){for(var p=c.documentElement.getAnimations({subtree:!0}),f=0;f<p.length;f++){var b=p[f],y=b.effect,C=y.pseudoElement;if(C!=null&&C.startsWith("::view-transition")){u.push(b),b=y.getKeyframes();for(var h=C=void 0,m=!0,g=0;g<b.length;g++){var x=b[g],w=x.width;if(C===void 0)C=w;else if(C!==w){m=!1;break}if(w=x.height,h===void 0)h=w;else if(h!==w){m=!1;break}delete x.width,delete x.height,x.transform==="none"&&delete x.transform}m&&C!==void 0&&h!==void 0&&(y.setKeyframes(b),m=getComputedStyle(y.target,y.pseudoElement),m.width!==C||m.height!==h)&&(m=b[0],m.width=C,m.height=h,m=b[b.length-1],m.width=C,m.height=h,y.setKeyframes(b))}}n()},function(p){c.__reactViewTransition===d&&(c.__reactViewTransition=null);try{if(typeof p=="object"&&p!==null)switch(p.name){case"InvalidStateError":(p.message==="View transition was skipped because document visibility state is hidden."||p.message==="Skipping view transition because document visibility state has become hidden."||p.message==="Skipping view transition because viewport size changed."||p.message==="Transition was aborted because of invalid state")&&(p=null)}p!==null&&s(p)}finally{i(),r(),n()}}),d.finished.finally(function(){for(var p=0;p<u.length;p++)u[p].cancel();c.__reactViewTransition===d&&(c.__reactViewTransition=null),l()}),d}catch{return i(),r(),n(),null}}function ur(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}ur.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:Qe({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)};ur.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,t=e.getAnimations({subtree:!0}),i=[],r=0;r<t.length;r++){var o=t[r].effect;o!==null&&o.target===e&&o.pseudoElement===a&&i.push(t[r])}return i};ur.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Eb(e){return{name:e,group:new ur("group",e),imagePair:new ur("image-pair",e),old:new ur("old",e),new:new ur("new",e)}}function pt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}pt.prototype.addEventListener=function(e,a,t){var i=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(i=t.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(Bb(o,e,a,t)===-1){var n=this,l=a;t!=null&&typeof t!="boolean"&&t.once===!0&&(l=function(s){n.removeEventListener(e,a,t),typeof a=="function"?a.call(this,s):a.handleEvent(s)}),i!==null&&(r=n.removeEventListener.bind(n,e,a,t),i.addEventListener("abort",r,{once:!0}),r=i.removeEventListener.bind(i,"abort",r)),i=Eo(t),o.push({type:e,listener:a,optionsOrUseCapture:t,attachedListener:l,cleanup:r}),Ka(this._fragmentFiber.child,!1,Ow,e,l,i)}this._eventListeners=o}};function Ow(e,a,t,i){return ba(e).addEventListener(a,t,i),!1}pt.prototype.removeEventListener=function(e,a,t){var i=this._eventListeners;if(i!==null&&(a=Bb(i,e,a,t),a!==-1)){var r=i[a];t=r.attachedListener;var o=r.cleanup;r=Eo(r.optionsOrUseCapture),Ka(this._fragmentFiber.child,!1,Hw,e,t,r),i.splice(a,1),o!==null&&o()}};function Hw(e,a,t,i){return ba(e).removeEventListener(a,t,i),!1}function Eo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Pm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Bb(e,a,t,i){if(e.length===0)return-1;i=Pm(i);for(var r=0;r<e.length;r++){var o=e[r];if(o.type===a&&o.listener===t&&Pm(o.optionsOrUseCapture)===i)return r}return-1}pt.prototype.dispatchEvent=function(e){var a=Cr(this._fragmentFiber);if(a===null)return!0;a=ba(a);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var i=a.nodeType===9?a.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var o=t[r];i.addEventListener(o.type,o.attachedListener,Eo(o.optionsOrUseCapture))}if(a.appendChild(i),e=i.dispatchEvent(e),t)for(r=0;r<t.length;r++)o=t[r],i.removeEventListener(o.type,o.attachedListener,Eo(o.optionsOrUseCapture));return a.removeChild(i),e}return a.dispatchEvent(e)};pt.prototype.focus=function(e){Ka(this._fragmentFiber.child,!0,Rb,e,void 0,void 0)};function Rb(e,a){return e.tag===6?!1:(e=ba(e),Yw(e,a))}pt.prototype.focusLast=function(e){var a=[];Ka(this._fragmentFiber.child,!0,zp,a,void 0,void 0);for(var t=a.length-1;0<=t&&!Rb(a[t],e);t--);};function zp(e,a){return a.push(e),!1}pt.prototype.blur=function(){var e=Cr(this._fragmentFiber);e!==null&&(e=ba(e),e=Fn(e).activeElement,e!==null&&Ka(this._fragmentFiber.child,!1,Uw,e,void 0,void 0))};function Uw(e,a){return e.tag===6?!1:(e=ba(e),e===a||e.contains(a)?(a.blur(),!0):!1)}pt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Ka(this._fragmentFiber.child,!1,qw,e,void 0,void 0)};function qw(e,a){return e.tag===6||(e=ba(e),a.observe(e)),!1}pt.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),Ka(this._fragmentFiber.child,!1,_w,e,void 0,void 0);for(var t=a=0;t<Mt.length;t++){var i=Mt[t];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Mt[a++]=i}Mt.length=a}};function _w(e,a){return e.tag===6||(e=ba(e),a.unobserve(e)),!1}var Mt=[],Eu=!1;function Gw(e,a,t){Mt.push({fragmentInstance:e,observer:a,instance:t}),Eu||(Eu=!0,$w(function(){Eu=!1;var i=Mt;Mt=[];for(var r=0;r<i.length;r++){var o=i[r];o.observer.unobserve(o.instance)}}))}pt.prototype.getClientRects=function(){var e=[];return Ka(this._fragmentFiber.child,!1,Vw,e,void 0,void 0),e};function Vw(e,a){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),a.push.apply(a,t.getClientRects())}else e=ba(e),a.push.apply(a,e.getClientRects());return!1}pt.prototype.getRootNode=function(e){var a=Cr(this._fragmentFiber);return a===null?this:ba(a).getRootNode(e)};pt.prototype.compareDocumentPosition=function(e){var a=Cr(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];Ka(this._fragmentFiber.child,!1,zp,t,void 0,void 0);var i=ba(a);if(t.length===0){if(t=i,fh(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(t=a)}a=this._fragmentFiber;var r=i=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=ag(a)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=ba(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=ba(t[0]),r=ba(t[t.length-1]);var o=fh(this._fragmentFiber)?a.parentElement:i;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=o.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var n=a.compareDocumentPosition(e),l=r.compareDocumentPosition(e),s=n&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=i&&o&&n&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,a=i&&a===e||o&&r===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&a===e||!o&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:n,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||jw(a,this._fragmentFiber,t[0],t[t.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function jw(e,a,t,i,r){var o=dr(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===a||o.alternate===a)){t=!0;break e}o=o.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=r.ownerDocument,r===o||r===o.documentElement||r===o.body;e:{for(o=a,a=Cr(a);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==a&&o.alternate!==a)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!o)&&!(a=o===t)&&(a=Pu(t,o,hh),a===null?a=!1:(Ka(a,!0,w1,o,t),o=eo,eo=null,a=o!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!o)&&!(a=o===i)&&(a=Pu(i,o,hh),a===null?a=!1:(Ka(a,!0,S1,o,i),o=eo,Ru=eo=null,a=o!==null)),a):!1}function Nm(e,a){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}pt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(R(566));var a=[];Ka(this._fragmentFiber.child,!1,zp,a,void 0,void 0);var t=e!==!1;if(a.length===0){var i=ag(this._fragmentFiber);if(i=t?i[1]||i[0]||Cr(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=ba(i),Nm(e,t);return}if(i=ba(i),i.nodeType!==9){if(i.nodeType===11){t="host"in i?i.host:null,t!==null&&t.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=t?a.length-1:0;i!==(t?-1:a.length);){var r=a[i];r.tag===6?(r=ba(r),Nm(r,t)):ba(r).scrollIntoView(e),i+=t?-1:1}};function Ww(e,a){return e=ba(e),Pb(e,a),!1}function Pb(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function Nb(e,a){var t=a._eventListeners;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];e.addEventListener(r.type,r.attachedListener,Eo(r.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(o){for(var n=0,l=0;l<Mt.length;l++){var s=Mt[l];(s.fragmentInstance!==a||s.observer!==o||s.instance!==e)&&(Mt[n++]=s)}Mt.length=n,o.observe(e)}),Pb(e,a))}function Xw(e,a){var t=a._eventListeners;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];e.removeEventListener(r.type,r.attachedListener,Eo(r.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(o){typeof o.rootMargin=="string"?Gw(a,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function Oc(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var t=a;switch(a=a.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Oc(t),Gs(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function Qw(e,a,t,i){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Wn])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var o=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=Ct(e.nextSibling),e===null)break}return null}function Kw(e,a,t){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ct(e.nextSibling),e===null))return null;return e}function zb(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ct(e.nextSibling),e===null))return null;return e}function Hc(e){return e.data==="$?"||e.data==="$~"}function Fp(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Zw(e,a){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||t.readyState!=="loading")a();else{var i=function(){a(),t.removeEventListener("DOMContentLoaded",i)};t.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Ct(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var Uc=null;function zm(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(a===0)return Ct(e.nextSibling);a--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||a++}e=e.nextSibling}return null}function Fm(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(a===0)return e;a--}else t!=="/$"&&t!=="/&"||a++}e=e.previousSibling}return null}function Yw(e,a){function t(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return i}function $w(e){Em(function(){Em(function(a){return e(a)})})}function Fb(e,a,t){switch(a=Fn(t),e){case"html":if(e=a.documentElement,!e)throw Error(R(452));return e;case"head":if(e=a.head,!e)throw Error(R(453));return e;case"body":if(e=a.body,!e)throw Error(R(454));return e;default:throw Error(R(451))}}function Ob(e,a,t){for(var i in t){var r=t[i];t.hasOwnProperty(i)&&r!=null&&qe(e,a,i,null,Aw,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Xt&&(e.onclick=null),Gs(e)}function Bu(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);Gs(e)}var kt=new Map,Om=new Set;function On(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var wi=Be.d;Be.d={f:Jw,r:eS,D:aS,C:tS,L:iS,m:rS,X:nS,S:oS,M:lS};function Jw(){var e=wi.f(),a=id();return e||a}function eS(e){var a=Fo(e);a!==null&&a.tag===5&&a.type==="form"?Sx(a):wi.r(e)}var qo=typeof document>"u"?null:document;function Hb(e,a,t){var i=qo;if(i&&typeof a=="string"&&a){var r=wt(a);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),Om.has(r)||(Om.add(r),e={rel:e,crossOrigin:t,href:a},i.querySelector(r)===null&&(a=i.createElement("link"),Ea(a,"link",e),La(a),i.head.appendChild(a)))}}function aS(e){wi.D(e),Hb("dns-prefetch",e,null)}function tS(e,a){wi.C(e,a),Hb("preconnect",e,a)}function iS(e,a,t){wi.L(e,a,t);var i=qo;if(i&&e&&a){var r='link[rel="preload"][as="'+wt(a)+'"]';a==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+wt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+wt(t.imageSizes)+'"]')):r+='[href="'+wt(e)+'"]';var o=r;switch(a){case"style":o=Bo(e);break;case"script":o=_o(e)}if(!(kt.has(o)||(e=Qe({rel:"preload",href:a==="image"&&t&&t.imageSrcSet?void 0:e,as:a},t),kt.set(o,e),i.querySelector(r)!==null||a==="style"&&i.querySelector($n(o))||a==="script"&&i.querySelector(Jn(o))))){var n=i.createElement("link");Ea(n,"link",e),a==="style"&&(n[xs]=!0,n.onload=n.onerror=function(){hg(n)}),La(n),i.head.appendChild(n)}}}function rS(e,a){wi.m(e,a);var t=qo;if(t&&e){var i=a&&typeof a.as=="string"?a.as:"script",r='link[rel="modulepreload"][as="'+wt(i)+'"][href="'+wt(e)+'"]',o=r;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=_o(e)}if(!kt.has(o)&&(e=Qe({rel:"modulepreload",href:e},a),kt.set(o,e),t.querySelector(r)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Jn(o)))return}i=t.createElement("link"),Ea(i,"link",e),La(i),t.head.appendChild(i)}}}function oS(e,a,t){wi.S(e,a,t);var i=qo;if(i&&e){var r=fo(i).hoistableStyles,o=Bo(e);a=a||"default";var n=r.get(o);if(!n){var l={loading:0,preload:null};if(n=i.querySelector($n(o)))l.loading=5;else{e=Qe({rel:"stylesheet",href:e,"data-precedence":a},t),(t=kt.get(o))&&Op(e,t);var s=n=i.createElement("link");La(s),Ea(s,"link",e),s._p=new Promise(function(c,d){s.onload=c,s.onerror=d}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,ss(n,a,i)}n={type:"stylesheet",instance:n,count:1,state:l},r.set(o,n)}}}function nS(e,a){wi.X(e,a);var t=qo;if(t&&e){var i=fo(t).hoistableScripts,r=_o(e),o=i.get(r);o||(o=t.querySelector(Jn(r)),o||(e=Qe({src:e,async:!0},a),(a=kt.get(r))&&Hp(e,a),o=t.createElement("script"),La(o),Ea(o,"link",e),t.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},i.set(r,o))}}function lS(e,a){wi.M(e,a);var t=qo;if(t&&e){var i=fo(t).hoistableScripts,r=_o(e),o=i.get(r);o||(o=t.querySelector(Jn(r)),o||(e=Qe({src:e,async:!0,type:"module"},a),(a=kt.get(r))&&Hp(e,a),o=t.createElement("script"),La(o),Ea(o,"link",e),t.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},i.set(r,o))}}function Hm(e,a,t,i){var r=(r=Oi.current)?On(r):null;if(!r)throw Error(R(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Bo(t.href),a=fo(r).hoistableStyles,i=a.get(t),i||(i={type:"style",instance:null,count:0,state:null},a.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Bo(t.href);var o=fo(r).hoistableStyles,n=o.get(e);if(n||(r=r.ownerDocument||r,n={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,n),(o=r.querySelector($n(e)))?o._p||(n.instance=o,n.state.loading=5):(o=kt.get(e),o||(o={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},kt.set(e,o)),sS(r,e,o,n.state))),a&&i===null)throw Error(R(528,""));return n}if(a&&i!==null)throw Error(R(529,""));return null;case"script":return a=t.async,t=t.src,typeof t=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(t=_o(t),a=fo(r).hoistableScripts,i=a.get(t),i||(i={type:"script",instance:null,count:0,state:null},a.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(R(444,e))}}function Bo(e){return'href="'+wt(e)+'"'}function $n(e){return'link[rel="stylesheet"]['+e+"]"}function Ub(e){return Qe({},e,{"data-precedence":e.precedence,precedence:null})}function sS(e,a,t,i){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[xs]!==!0){i.loading=1;return}}else a=e.createElement("link"),a[xs]=!0,a.onload=a.onerror=hg.bind(null,a),Ea(a,"link",t),La(a),e.head.appendChild(a);i.preload=a,a.addEventListener("load",function(){return i.loading|=1}),a.addEventListener("error",function(){return i.loading|=2})}function _o(e){return'[src="'+wt(e)+'"]'}function Jn(e){return"script[async]"+e}function Um(e,a,t){if(a.count++,a.instance===null)switch(a.type){case"style":var i=e.querySelector('style[data-href~="'+wt(t.href)+'"]');if(i)return a.instance=i,La(i),i;var r=Qe({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),La(i),Ea(i,"style",r),ss(i,t.precedence,e),a.instance=i;case"stylesheet":r=Bo(t.href);var o=e.querySelector($n(r));if(o)return a.state.loading|=4,a.instance=o,La(o),o;i=Ub(t),(r=kt.get(r))&&Op(i,r),o=(e.ownerDocument||e).createElement("link"),La(o);var n=o;return n._p=new Promise(function(l,s){n.onload=l,n.onerror=s}),Ea(o,"link",i),a.state.loading|=4,ss(o,t.precedence,e),a.instance=o;case"script":return o=_o(t.src),(r=e.querySelector(Jn(o)))?(a.instance=r,La(r),r):(i=t,(r=kt.get(o))&&(i=Qe({},t),Hp(i,r)),e=e.ownerDocument||e,r=e.createElement("script"),La(r),Ea(r,"link",i),e.head.appendChild(r),a.instance=r);case"void":return null;default:throw Error(R(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(i=a.instance,a.state.loading|=4,ss(i,t.precedence,e));return a.instance}function ss(e,a,t){for(var i=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=i.length?i[i.length-1]:null,o=r,n=0;n<i.length;n++){var l=i[n];if(l.dataset.precedence===a)o=l;else if(o!==r)break}o?o.parentNode.insertBefore(e,o.nextSibling):(a=t.nodeType===9?t.head:t,a.insertBefore(e,a.firstChild))}function Op(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function Hp(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var ds=null;function qm(e,a,t){if(ds===null){var i=new Map,r=ds=new Map;r.set(t,i)}else r=ds,i=r.get(t),i||(i=new Map,r.set(t,i));if(i.has(e))return i;for(i.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var o=t[r];if(!(o[Wn]||o[Aa]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var n=o.getAttribute(a)||"";n=e+n;var l=i.get(n);l?l.push(o):i.set(n,[o])}}return i}function qc(e,a,t){e=e.ownerDocument||e,e.head.insertBefore(t,a==="title"?e.querySelector("head > title"):null)}function dS(e,a,t){if(t===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence=="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function _m(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function qb(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function _b(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Gm(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=_b(a),e.suspenseyImages.push(a)),e=pS.bind(e),a.decode().then(e,e))}function uS(e,a,t,i){if(t.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var r=Bo(i.href),o=a.querySelector($n(r));if(o){a=o._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=Hn.bind(e),a.then(e,e)),t.state.loading|=4,t.instance=o,La(o);return}o=a.ownerDocument||a,i=Ub(i),(r=kt.get(r))&&Op(i,r),o=o.createElement("link"),La(o);var n=o;n._p=new Promise(function(l,s){n.onload=l,n.onerror=s}),Ea(o,"link",i),t.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,a),(a=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=Hn.bind(e),a.addEventListener("load",t),a.addEventListener("error",t))}}var us=0;function cS(e,a){return e.stylesheets&&e.count===0&&cs(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var i=setTimeout(function(){if(e.stylesheets&&cs(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+a);0<e.imgBytes&&us===0&&(us=62500*Mw());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&cs(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>us?50:800)+a);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(r)}}:null}function Gb(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)cs(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function Hn(){this.count--,Gb(this)}function pS(){this.imgCount--,Gb(this)}var Us=null;function cs(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Us=new Map,a.forEach(fS,e),Us=null,Hn.call(e))}function fS(e,a){if(!(a.state.loading&4)){var t=Us.get(e);if(t)var i=t.get(null);else{t=new Map,Us.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<r.length;o++){var n=r[o];(n.nodeName==="LINK"||n.getAttribute("media")!=="not all")&&(t.set(n.dataset.precedence,n),i=n)}i&&t.set(null,i)}r=a.instance,n=r.getAttribute("data-precedence"),o=t.get(n)||i,o===i&&t.set(null,r),t.set(n,r),this.count++,i=Hn.bind(this),r.addEventListener("load",i),r.addEventListener("error",i),o?o.parentNode.insertBefore(r,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),a.state.loading|=4}}var Ro={$$typeof:Wt,Provider:null,Consumer:null,_currentValue:cr,_currentValue2:cr,_threadCount:0};function hS(e,a,t,i,r,o,n,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=nu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=nu(0),this.hiddenUpdates=nu(null),this.identifierPrefix=i,this.onUncaughtError=r,this.onCaughtError=o,this.onRecoverableError=n,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function Vb(e,a,t,i,r,o,n,l,s,c,d,u){return e=new hS(e,a,t,n,s,c,d,u,l),a=1,o===!0&&(a|=24),o=Xa(3,null,null,a),e.current=o,o.stateNode=e,a=op(),a.refCount++,e.pooledCache=a,a.refCount++,o.memoizedState={element:i,isDehydrated:t,cache:a},sp(o),e}function jb(e){return e?(e=so,e):so}function Wb(e,a,t,i,r,o){r=jb(r),i.context===null?i.context=r:i.pendingContext=r,i=Ui(a),i.payload={element:t},o=o===void 0?null:o,o!==null&&(i.callback=o),t=qi(e,i,a),t!==null&&(Qa(t,e,a),xn(t,e,a))}function Vm(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<a?t:a}}function Up(e,a){Vm(e,a),(e=e.alternate)&&Vm(e,a)}function Xb(e){if(e.tag===13||e.tag===31){var a=Ar(e,67108864);a!==null&&Qa(a,e,67108864),Up(e,67108864)}}function jm(e){if(e.tag===13||e.tag===31){var a=ut();a=Xc(a);var t=Ar(e,a);t!==null&&Qa(t,e,a),Up(e,a)}}var Po=!0;function mS(e,a,t,i){var r=he.T;he.T=null;var o=Be.p;try{Be.p=2,qp(e,a,t,i)}finally{Be.p=o,he.T=r}}function gS(e,a,t,i){var r=he.T;he.T=null;var o=Be.p;try{Be.p=8,qp(e,a,t,i)}finally{Be.p=o,he.T=r}}function qp(e,a,t,i){if(Po){var r=_c(i);if(r===null)Mu(e,a,i,qs,t),Wm(e,i);else if(bS(r,e,a,t,i))i.stopPropagation();else if(Wm(e,i),a&4&&-1<xS.indexOf(e)){for(;r!==null;){var o=Fo(r);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var n=nr(o.pendingLanes);if(n!==0){var l=o;for(l.pendingLanes|=2,l.entangledLanes|=2;n;){var s=1<<31-dt(n);l.entanglements[1]|=s,n&=~s}ei(o),(Ee&6)===0&&(Ns=lt()+500,Yn(0,!1))}}break;case 31:case 13:l=Ar(o,2),l!==null&&Qa(l,o,2),id(),Up(o,2)}if(o=_c(i),o===null&&Mu(e,a,i,qs,t),o===r)break;r=o}r!==null&&i.stopPropagation()}else Mu(e,a,i,null,t)}}function _c(e){return e=Zc(e),_p(e)}var qs=null;function _p(e){if(qs=null,e=dr(e),e!==null){var a=_n(e);if(a===null)e=null;else{var t=a.tag;if(t===13){if(e=$m(a),e!==null)return e;e=null}else if(t===31){if(e=Jm(a),e!==null)return e;e=null}else if(t===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return qs=e,null}function Qb(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(E1()){case og:return 2;case ng:return 8;case gs:case B1:return 32;case lg:return 268435456;default:return 32}default:return 32}}var Gc=!1,ji=null,Wi=null,Xi=null,Un=new Map,qn=new Map,Ei=[],xS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Wm(e,a){switch(e){case"focusin":case"focusout":ji=null;break;case"dragenter":case"dragleave":Wi=null;break;case"mouseover":case"mouseout":Xi=null;break;case"pointerover":case"pointerout":Un.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":qn.delete(a.pointerId)}}function nn(e,a,t,i,r,o){return e===null||e.nativeEvent!==o?(e={blockedOn:a,domEventName:t,eventSystemFlags:i,nativeEvent:o,targetContainers:[r]},a!==null&&(a=Fo(a),a!==null&&Xb(a)),e):(e.eventSystemFlags|=i,a=e.targetContainers,r!==null&&a.indexOf(r)===-1&&a.push(r),e)}function bS(e,a,t,i,r){switch(a){case"focusin":return ji=nn(ji,e,a,t,i,r),!0;case"dragenter":return Wi=nn(Wi,e,a,t,i,r),!0;case"mouseover":return Xi=nn(Xi,e,a,t,i,r),!0;case"pointerover":var o=r.pointerId;return Un.set(o,nn(Un.get(o)||null,e,a,t,i,r)),!0;case"gotpointercapture":return o=r.pointerId,qn.set(o,nn(qn.get(o)||null,e,a,t,i,r)),!0}return!1}function Kb(e){var a=dr(e.target);if(a!==null){var t=_n(a);if(t!==null){if(a=t.tag,a===13){if(a=$m(t),a!==null){e.blockedOn=a,bh(e.priority,function(){jm(t)});return}}else if(a===31){if(a=Jm(t),a!==null){e.blockedOn=a,bh(e.priority,function(){jm(t)});return}}else if(a===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ps(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var t=_c(e.nativeEvent);if(t===null){t=e.nativeEvent;var i=new t.constructor(t.type,t);Wu=i,t.target.dispatchEvent(i),Wu=null}else return a=Fo(t),a!==null&&Xb(a),e.blockedOn=t,!1;a.shift()}return!0}function Xm(e,a,t){ps(e)&&t.delete(a)}function vS(){Gc=!1,ji!==null&&ps(ji)&&(ji=null),Wi!==null&&ps(Wi)&&(Wi=null),Xi!==null&&ps(Xi)&&(Xi=null),Un.forEach(Xm),qn.forEach(Xm)}function Wl(e,a){e.blockedOn===a&&(e.blockedOn=null,Gc||(Gc=!0,va.unstable_scheduleCallback(va.unstable_NormalPriority,vS)))}var Xl=null;function Qm(e){Xl!==e&&(Xl=e,va.unstable_scheduleCallback(va.unstable_NormalPriority,function(){Xl===e&&(Xl=null);for(var a=0;a<e.length;a+=3){var t=e[a],i=e[a+1],r=e[a+2];if(typeof i!="function"){if(_p(i||t)===null)continue;break}var o=Fo(t);o!==null&&(e.splice(a,3),a-=3,sc(o,{pending:!0,data:r,method:t.method,action:i},i,r))}}))}function No(e){function a(s){return Wl(s,e)}ji!==null&&Wl(ji,e),Wi!==null&&Wl(Wi,e),Xi!==null&&Wl(Xi,e),Un.forEach(a),qn.forEach(a);for(var t=0;t<Ei.length;t++){var i=Ei[t];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Ei.length&&(t=Ei[0],t.blockedOn===null);)Kb(t),t.blockedOn===null&&Ei.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(i=0;i<t.length;i+=3){var r=t[i],o=t[i+1],n=r[Za]||null;if(typeof o=="function")n||Qm(t);else if(n){var l=null;if(o&&o.hasAttribute("formAction")){if(r=o,n=o[Za]||null)l=n.formAction;else if(_p(r)!==null)continue}else l=n.action;typeof l=="function"?t[i+1]=l:(t.splice(i,3),i-=3),Qm(t)}}}function Zb(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(n){return r=n})},focusReset:"manual",scroll:"manual"})}function a(){r!==null&&(r(),r=null),i||setTimeout(t,20)}function t(){if(!i&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(t,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),r!==null&&(r(),r=null)}}}function Gp(e){this._internalRoot=e}nd.prototype.render=Gp.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(R(409));var t=a.current,i=ut();Wb(t,i,e,a,null,null)};nd.prototype.unmount=Gp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;Wb(e.current,2,null,e,null,null),id(),a[zo]=null}};function nd(e){this._internalRoot=e}nd.prototype.unstable_scheduleHydration=function(e){if(e){var a=fg();e={blockedOn:null,target:e,priority:a};for(var t=0;t<Ei.length&&a!==0&&a<Ei[t].priority;t++);Ei.splice(t,0,e),t===0&&Kb(e)}};var Km=Zm.version;if(Km!=="19.3.1")throw Error(R(527,Km,"19.3.1"));Be.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(R(188)):(e=Object.keys(e).join(","),Error(R(268,e)));return e=y1(a),e=e!==null?eg(e):null,e=e===null?null:e.stateNode,e};var yS={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:he,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ln=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ln.isDisabled&&ln.supportsFiber))try{Gn=ln.inject(yS),st=ln}catch{}var ln;ld.createRoot=function(e,a){if(!Ym(e))throw Error(R(299));var t=!1,i="",r=Tx,o=Ex,n=Bx;return a!=null&&(a.unstable_strictMode===!0&&(t=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(o=a.onCaughtError),a.onRecoverableError!==void 0&&(n=a.onRecoverableError)),a=Vb(e,1,!1,null,null,t,i,null,r,o,n,Zb),e[zo]=a.current,Pp(e),new Gp(a)};ld.hydrateRoot=function(e,a,t){if(!Ym(e))throw Error(R(299));var i=!1,r="",o=Tx,n=Ex,l=Bx,s=null;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(n=t.onCaughtError),t.onRecoverableError!==void 0&&(l=t.onRecoverableError),t.formState!==void 0&&(s=t.formState)),a=Vb(e,1,!0,a,t??null,i,r,s,o,n,l,Zb),a.context=jb(null),t=a.current,i=ut(),i=Xc(i),r=Ui(i),r.callback=null,qi(t,r,i),t=i,a.current.lanes=t,jn(a,t),ei(a),e[zo]=a.current,Pp(e),new nd(a)};ld.version="19.3.1"});var ev=Ht((FC,Jb)=>{"use strict";function $b(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($b)}catch(e){console.error(e)}}$b(),Jb.exports=Yb()});var tv=Ht(sd=>{"use strict";var wS=Symbol.for("react.transitional.element"),SS=Symbol.for("react.fragment");function av(e,a,t){var i=null;if(t!==void 0&&(i=""+t),a.key!==void 0&&(i=""+a.key),"key"in a){t={};for(var r in a)r!=="key"&&(t[r]=a[r])}else t=a;return a=t.ref,{$$typeof:wS,type:e,key:i,ref:a!==void 0?a:null,props:t}}sd.Fragment=SS;sd.jsx=av;sd.jsxs=av});var Ge=Ht((HC,iv)=>{"use strict";iv.exports=tv()});var Se=le(ia(),1),D0=le(ev(),1);var ne=le(ia(),1),Lv=le(Xr(),1),Ga=le(ia(),1),ye=le(ia(),1),Cv=le(Xr(),1),E=le(Ge(),1),Re=le(Ge(),1),We=le(ia(),1),Ev=le(Xr(),1),aa=le(Ge(),1),Pe=le(ia(),1),je=le(Ge(),1),de=le(Ge(),1),ti=le(ia(),1),ir=le(ia(),1),J=le(Ge(),1),ua=le(ia(),1),ie=le(Ge(),1),ya=le(ia(),1),ae=le(Ge(),1),v=le(Ge(),1),_v=le(Ge(),1),Ld=le(ia(),1),Gv=le(Ge(),1),ol=le(ia(),1),pf=le(Ge(),1),Cd=le(ia(),1),Vv=le(Ge(),1),Nr=le(ia(),1),uC=le(Xr(),1),jv=le(Ge(),1);function Bt({size:e=14,className:a}){let t=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,E.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:a?`dui-spinner ${a}`:"dui-spinner","aria-hidden":"true",focusable:"false",children:t.map((i,r)=>(0,E.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.25,strokeLinecap:"round",opacity:Number((.18+r/11*.82).toFixed(2)),transform:`rotate(${i} 8 8)`},i))})}function rv({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})}function LS({size:e=13,className:a}){return(0,E.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:(0,E.jsxs)("g",{transform:"rotate(180 8 8)",children:[(0,E.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})})}function Yp({size:e=12,className:a}){return(0,E.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:a,"aria-hidden":"true",focusable:"false",children:(0,E.jsx)("path",{d:"M12.5 2.5H3.5C2.94772 2.5 2.5 2.94772 2.5 3.5V12.5C2.5 13.0523 2.94772 13.5 3.5 13.5H12.5C13.0523 13.5 13.5 13.0523 13.5 12.5V3.5C13.5 2.94772 13.0523 2.5 12.5 2.5Z",fill:"currentColor"})})}function CS({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:5,y:1.5,width:6,height:9,rx:3}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.35 8.675C3.075 11.3 5.2 13.125 8 13.125C10.8 13.125 12.925 11.3 13.65 8.675M8 13.125V15"})]})}function df({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.5 2.5L13.5 13.5",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M13.5 2.5L2.5 13.5",stroke:"currentColor"})]})}function Pr({size:e=12,className:a}){return(0,E.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.25 8.5L5.49732 11.7473C5.90519 12.1552 6.57263 12.1344 6.95426 11.7018L13.75 4",stroke:"currentColor"})})}function Vp({size:e=12,className:a}){return(0,E.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6 12L9.29289 8.70711C9.68342 8.31658 9.68342 7.68342 9.29289 7.29289L6 4",stroke:"currentColor"})})}function Rr({size:e=12,className:a}){return(0,E.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6",stroke:"currentColor"})})}function tl({size:e=14,className:a}){return(0,E.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12 10L8.70711 6.70711C8.31658 6.31658 7.68342 6.31658 7.29289 6.70711L4 10",stroke:"currentColor"})})}function gd({size:e=13,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 2V14",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 8H14",stroke:"currentColor"})]})}function kS({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:6.5,stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4V8.5L11 10",stroke:"currentColor"})]})}function IS({size:e=13,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.28149 3.88831H14.7187",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.41602 3.88833V2.47962C5.41602 2.29282 5.52492 2.11366 5.71876 1.98157C5.9126 1.84948 6.17551 1.77527 6.44964 1.77527H9.55053C9.82466 1.77527 10.0876 1.84948 10.2814 1.98157C10.4753 2.11366 10.5842 2.29282 10.5842 2.47962V3.88833",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.57349 3.88831L3.19366 13.2943C3.21937 13.5502 3.33952 13.7872 3.53065 13.9593C3.72178 14.1313 3.97016 14.2259 4.22729 14.2246H11.7728C12.0299 14.2259 12.2783 14.1313 12.4694 13.9593C12.6605 13.7872 12.7807 13.5502 12.8064 13.2943L13.4266 3.88831",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.44946 6.98926V11.1238",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.55054 6.98926V11.1238",stroke:"currentColor"})]})}function AS({size:e=12,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.3329 7.91346C10.3996 7.95195 10.3996 8.04818 10.3329 8.08667L6.78304 10.1362C6.71638 10.1747 6.63304 10.1266 6.63304 10.0496L6.63304 5.95055C6.63304 5.87357 6.71638 5.82546 6.78304 5.86395L10.3329 7.91346Z",stroke:"currentColor"})]})}function ov({size:e=11,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01503 8.0001L5.6964 8.0001C6.41913 8.0001 6.78049 8.0001 7.12115 7.91951C7.4232 7.84804 7.71233 7.73014 7.97821 7.57C8.27809 7.38939 8.5364 7.13669 9.05303 6.63129L11.3281 4.40564",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01221 7.9999L5.6964 7.9999C6.41913 7.9999 6.78049 7.9999 7.12115 8.08049C7.4232 8.15196 7.71233 8.26986 7.97821 8.43C8.27809 8.61061 8.5364 8.86331 9.05303 9.36871L11.3281 11.5944",stroke:"currentColor"}),(0,E.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:3.3079,r:1.56962,stroke:"currentColor"}),(0,E.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:12.6921,r:1.56962,stroke:"currentColor"})]})}function vd({size:e=13,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:1.52075,y:4.07373,width:10.3932,height:10.3932,rx:2,stroke:"currentColor"}),(0,E.jsx)("path",{d:"M11.9792 1.53296C13.36 1.53296 14.4792 2.65225 14.4792 4.03296V9.42847C14.4792 10.3756 13.9521 11.1987 13.1755 11.6228V10.3298C13.3652 10.0787 13.4792 9.7674 13.4792 9.42847V4.03296C13.4792 3.20453 12.8077 2.53296 11.9792 2.53296H6.58374C6.27966 2.53301 5.99684 2.6235 5.7605 2.77905H4.42358C4.85652 2.03463 5.66056 1.53304 6.58374 1.53296H11.9792Z",fill:"currentColor"})]})}function DS({size:e=13,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4.29199V9.79199",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.708V11.708",stroke:"currentColor"})]})}function yd({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,E.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V13.2246C13.9996 14.0489 13.3036 14.6738 12.5 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5ZM3.5 2.32617C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H12.5C12.8004 13.6738 12.9996 13.4489 13 13.2246V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5Z",fill:"currentColor"})]})}function kv({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.5 5V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H5",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V5",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M14.5 11V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H11",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V11",stroke:"currentColor"}),(0,E.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:3,stroke:"currentColor"})]})}function uf({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.875 3C5.875 6.33333 7.54167 8 10.875 8C7.54167 8 5.875 9.66667 5.875 13C5.875 9.66667 4.20833 8 0.875 8C4.20833 8 5.875 6.33333 5.875 3Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 1.55823C12.375 3.39156 13.2917 4.30823 15.125 4.30823C13.2917 4.30823 12.375 5.22489 12.375 7.05823C12.375 5.22489 11.4583 4.30823 9.625 4.30823C11.4583 4.30823 12.375 3.39156 12.375 1.55823Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 10.4418C12.375 11.7751 13.0417 12.4418 14.375 12.4418C13.0417 12.4418 12.375 13.1084 12.375 14.4418C12.375 13.1084 11.7083 12.4418 10.375 12.4418C11.7083 12.4418 12.375 11.7751 12.375 10.4418Z",stroke:"currentColor"})]})}function wd({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.58727 11.8586C9.55061 11.8586 11.9529 9.45637 11.9529 6.49304C11.9529 3.5297 9.55061 1.12744 6.58727 1.12744C3.62394 1.12744 1.22168 3.5297 1.22168 6.49304C1.22168 9.45637 3.62394 11.8586 6.58727 11.8586Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2991 10.3933L14.7783 14.8725",stroke:"currentColor"})]})}function nv({size:e=12,className:a,filled:t=!1}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z",fill:t?"currentColor":"none",stroke:"currentColor",strokeLinejoin:"round"}),(0,E.jsx)("path",{d:"M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z",fill:"currentColor"})]})}function MS({size:e=12,className:a}){return(0,E.jsx)(Mv,{size:e,className:a})}function TS({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,strokeLinecap:"round",strokeLinejoin:"round",className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8.481371 2.304371 a1.159971 1.159971 0 0 0-.962742 0 L2.547971 4.566371 a.580029 .580029 0 0 0 0 1.0614 l4.9764 2.267829 a1.159971 1.159971 0 0 0 .962829 0 l4.9764-2.262 a.580029 .580029 0 0 0 0-1.0614Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.199971 8 a.580029 .580029 0 0 0 .336429 .527829 l4.987971 2.267742 a1.159971 1.159971 0 0 0 .957 0 l4.9764-2.262 A.580029 .580029 0 0 0 13.800029 8",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.199971 10.899971 a.580029 .580029 0 0 0 .336429 .527829 l4.987971 2.267829 a1.159971 1.159971 0 0 0 .957 0 l4.9764-2.262 A.580029 .580029 0 0 0 13.800029 10.899971",stroke:"currentColor"})]})}function Iv({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 2.5H3.5C3.23478 2.5 2.98043 2.60536 2.79289 2.79289C2.60536 2.98043 2.5 3.23478 2.5 3.5V13.5C2.5 13.7652 2.60536 14.0196 2.79289 14.2071C2.98043 14.3946 3.23478 14.5 3.5 14.5H12.5C12.7652 14.5 13.0196 14.3946 13.2071 14.2071C13.3946 14.0196 13.5 13.7652 13.5 13.5V3.5C13.5 3.23478 13.3946 2.98043 13.2071 2.79289C13.0196 2.60536 12.7652 2.5 12.5 2.5H11",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 0.5V7.5",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 5L8 7.5L10.5 5",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 11H10.5",stroke:"currentColor"})]})}function Av({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:".75 .75 14.5 14.5",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 5.71481C12.9673 8.39663 14.1182 11.5938 12.8562 12.8559C11.5942 14.1179 8.39706 12.9669 5.71518 10.2851C3.03333 7.60323 1.88236 4.40608 3.14441 3.14403C4.40644 1.882 7.6036 3.03297 10.2854 5.71481Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 10.2851C7.6036 12.9669 4.40644 14.1179 3.14441 12.8559C1.88236 11.5938 3.03333 8.39663 5.71518 5.71481C8.39706 3.03297 11.5942 1.882 12.8562 3.14403C14.1182 4.40608 12.9673 7.60323 10.2854 10.2851Z",stroke:"currentColor"}),(0,E.jsx)("path",{d:"M8.86291 8.0002C8.86291 8.47549 8.47762 8.86087 8.00224 8.86087C7.52694 8.86087 7.1416 8.47549 7.1416 8.0002C7.1416 7.52485 7.52694 7.13953 8.00224 7.13953C8.47762 7.13953 8.86291 7.52485 8.86291 8.0002Z",fill:"currentColor"})]})}function Dv({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 3L7 8L2 13",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9 13H14",stroke:"currentColor"})]})}function ES({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.27612 1.5L4.52612 14.5",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.4739 1.5L9.72388 14.5",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.39868 5.5H14.0681",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.93188 10.5H13.6013",stroke:"currentColor"})]})}function Mv({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8.85596 2.19971H4.19971C3.09514 2.19971 2.19971 3.09514 2.19971 4.19971V11.8003C2.19971 12.9049 3.09514 13.8003 4.19971 13.8003H11.8003C12.9049 13.8003 13.8003 12.9049 13.8003 11.8003V7.89893",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.7849 8.23878L13.888 2.13574",stroke:"currentColor"})]})}function BS({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99986 14.0887C11.3626 14.0887 14.0886 11.3627 14.0886 7.99998C14.0886 4.63727 11.3626 1.91125 7.99986 1.91125C4.63715 1.91125 1.91113 4.63727 1.91113 7.99998C1.91113 11.3627 4.63715 14.0887 7.99986 14.0887Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.34619 8H13.6538",stroke:"currentColor",strokeLinecap:"square"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99976 14.0889C9.23509 14.0889 10.1743 11.3629 10.1743 8.00006C10.1743 4.63739 9.23509 1.91138 7.99976 1.91138",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99973 14.0889C6.76445 14.0889 5.8252 11.3629 5.8252 8.00006C5.8252 4.63739 6.76445 1.91138 7.99973 1.91138",stroke:"currentColor"})]})}function Tv({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.75 6.69646C5.75 6.29865 5.88196 5.90976 6.12919 5.57899C6.37643 5.24821 6.72783 4.99041 7.13896 4.83817C7.5501 4.68593 8.0025 4.6461 8.43895 4.72371C8.87541 4.80132 9.27632 4.99289 9.59099 5.27419C9.90566 5.55549 10.12 5.91388 10.2068 6.30406C10.2936 6.69423 10.249 7.09866 10.0787 7.4662C9.90843 7.83373 9.62004 8.14787 9.25003 8.36889C9.19476 8.4019 9.13803 8.43262 9.08004 8.46099C8.52566 8.73217 8 9.20817 8 9.82532",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.7416V11.7416",stroke:"currentColor"})]})}function RS({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,strokeLinecap:"round",strokeLinejoin:"round",className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:2.6,y:3.35,width:7.6,height:5.4,rx:1.8,stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.4 3.35V1.85",stroke:"currentColor"}),(0,E.jsx)("circle",{cx:5.05,cy:6.05,r:.65,fill:"currentColor"}),(0,E.jsx)("circle",{cx:7.75,cy:6.05,r:.65,fill:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.15 13.85C2.15 11.45 4 10.45 6.4 10.45C8.8 10.45 10.65 11.45 10.65 13.85",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.95 4.45H12.15C12.9 4.45 13.4 4.95 13.4 5.7V7.5C13.4 8.25 12.9 8.75 12.15 8.75H11.95",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.9 10.95C13.05 11.3 13.8 12.2 13.85 13.85",stroke:"currentColor"})]})}function PS({size:e=14,className:a}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:".5 0 16 16",fill:"none",strokeWidth:1,className:a,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,E.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V7.61328L13 8.68164V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H8.32812L7.39258 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5Z",fill:"currentColor"}),(0,E.jsx)("path",{d:"M8.97212 14.3693C9.17511 14.5723 9.37811 14.7753 9.5811 14.9783C9.67012 14.8953 9.75914 14.8123 9.84815 14.7293C11.4505 13.2352 13.0528 11.7411 14.6551 10.247C14.7441 10.164 14.8331 10.081 14.9221 9.99803C14.5989 9.6748 14.2756 9.35157 13.9524 9.02834C13.8694 9.11736 13.7864 9.20637 13.7034 9.29539C12.2093 10.8977 10.7152 12.5 9.22113 14.1023C9.13813 14.1913 9.05513 14.2803 8.97212 14.3693Z",fill:"currentColor"}),(0,E.jsx)("path",{d:"M11.6323 13.7841C11.6323 14.0395 11.6323 14.295 11.6323 14.5504C11.6812 14.5523 11.7301 14.5543 11.779 14.5562C12.659 14.5913 13.539 14.6263 14.419 14.6614C14.4679 14.6633 14.5168 14.6653 14.5657 14.6672C14.5657 14.3339 14.5657 14.0006 14.5657 13.6672C14.5168 13.6692 14.4679 13.6711 14.419 13.6731C13.539 13.7081 12.659 13.7432 11.779 13.7783C11.7301 13.7802 11.6812 13.7821 11.6323 13.7841Z",fill:"currentColor"})]})}function lv(e,a,t){if(!t||t.length===0)return null;let i=Math.max(0,Math.min(a,e.length)),r=i;for(;r>0&&!/\s/.test(e[r-1]);)r-=1;let o=e.slice(r,i);if(!o)return null;let n=[...t].filter(l=>typeof l.char=="string"&&l.char.length>0).sort((l,s)=>s.char.length-l.char.length);for(let l of n)if(o.startsWith(l.char))return{trigger:l,char:l.char,startIndex:r,endIndex:i,query:o.slice(l.char.length)};return null}function Mr(e,a){if(!e)return 0;let t=e.toLowerCase();if(!t)return 0;if(t===a)return 100;if(t.startsWith(a))return 82;let i=t.indexOf(a);if(i>0){let u=t[i-1];return u===" "||u==="/"||u==="-"||u==="_"||u==="."?68-Math.min(12,i):52-Math.min(20,i)}let r=0,o=0,n=0,l=-1,s=-1;for(let u=0;u<t.length&&r<a.length;u+=1)t[u]===a[r]?(l===-1&&(l=u),s=u,r+=1,o+=1,o>n&&(n=o)):o=0;if(r<a.length)return 0;let c=Math.max(1,s-l+1),d=a.length/c;return Math.round(14+d*14+Math.min(10,n*2))}function NS(e,a){let t=a.trim().toLowerCase();if(!t)return 1;let i=[Mr(e.label,t)*1,Mr(e.value,t)*.92,Mr(e.secondaryLabel,t)*.78,Mr(e.description,t)*.65,Mr(e.meta,t)*.55,Mr(e.group,t)*.45,Mr(e.id,t)*.5];return Math.max(...i)}function cd(e){if(e.length===0)return{sections:[],flatItems:[],hasGroups:!1};let a=!1,t=new Map,i=[],r="\0__ungrouped__";for(let l of e){let s=typeof l.group=="string"?l.group.trim():"";s&&(a=!0);let c=s||r,d=t.get(c);d||(d=[],t.set(c,d),i.push(c)),d.push(l)}let o=[],n=[];for(let l of i){let s=t.get(l)??[],c=[];for(let d of s){let u=n.length;n.push(d),c.push({item:d,flatIndex:u})}o.push({group:l===r?null:l,items:c})}return{sections:o,flatItems:n,hasGroups:a}}function zS(e,a){let t=a.trim();if(!t)return[...e];let i=[];return e.forEach((r,o)=>{let n=NS(r,t);n>0&&i.push({item:r,score:n,index:o})}),i.sort((r,o)=>o.score-r.score||r.index-o.index),i.map(r=>r.item)}function FS(e,a,t,i="insert"){let r=e.slice(0,a.startIndex),o=e.slice(a.endIndex);if(i==="consume")return r.endsWith(" ")&&o.startsWith(" ")?{text:`${r}${o.slice(1)}`,cursor:r.length}:r.length===0&&o.startsWith(" ")?{text:o.slice(1),cursor:0}:{text:`${r}${o}`,cursor:r.length};let n=a.trigger.keepTriggerOnInsert??!0,l=t.value??t.label,s=t.insertText!==void 0?t.insertText:n?l.startsWith(a.char)?l:`${a.char}${l}`:l,d=s.length>0&&!/\s$/.test(s)&&!/^\s/.test(o)?`${s} `:s,u=`${r}${d}${o}`,p=r.length+d.length;return{text:u,cursor:p}}function OS(e,a){return e==="#"?a==="en"?"Tags":"\u6807\u7B7E":e==="@"?a==="en"?"References":"\u5F15\u7528":e==="/"?a==="en"?"Commands":"\u5FEB\u6377\u547D\u4EE4":a==="en"?"Suggestions":"\u5EFA\u8BAE"}function HS(e,a){if(e.icon!==void 0&&e.icon!==null)return e.icon;let t=(e.kind||"").toLowerCase();return t==="command"||a==="/"?(0,Re.jsx)(Dv,{size:15,className:"dui-trigger-item-icon"}):t==="folder"||t==="directory"?(0,Re.jsx)(TS,{size:15,className:"dui-trigger-item-icon"}):t==="note"||t==="file"||t==="doc"?(0,Re.jsx)(yd,{size:15,className:"dui-trigger-item-icon"}):t==="search"?(0,Re.jsx)(wd,{size:15,className:"dui-trigger-item-icon"}):t==="tag"||a==="#"?(0,Re.jsx)("span",{className:"dui-trigger-item-glyph","aria-hidden":"true",children:"#"}):a==="@"?(0,Re.jsx)("span",{className:"dui-trigger-item-glyph","aria-hidden":"true",children:"@"}):(0,Re.jsx)(uf,{size:15,className:"dui-trigger-item-icon"})}function US(e){let a=e.margin??8,t=e.gap??6,i=Math.max(180,Math.round(e.viewportWidth||1024)),r=Math.max(160,Math.round(e.viewportHeight||768)),o=e.preferredMaxHeight??320,n=e.preferredPlacement??"above",l=Math.max(140,i-a*2),s=typeof e.anchorRect.width=="number"&&e.anchorRect.width>0?e.anchorRect.width:Math.max(0,e.anchorRect.right-e.anchorRect.left),c=Math.min(e.minWidth??200,l),d=Math.min(e.maxWidth??l,l),u=Math.round(Math.min(d,Math.max(c,s))),p=Math.max(a,i-u-a),f=Math.round(Math.max(a,Math.min(e.anchorRect.left,p))),b=e.anchorRect.top-a-t,y=r-e.anchorRect.bottom-a-t,C=Math.min(180,o),h=n;n==="above"&&b<C&&y>b?h="below":n==="below"&&y<C&&b>y&&(h="above");let m=Math.min(80,Math.max(48,r-a*2));if(h==="above"){let A=Math.round(r-e.anchorRect.top+t),T=Math.max(a,r-a-m),q=Math.max(a,Math.min(A,T)),_=Math.round(Math.min(o,Math.max(m,r-q-a)));return{left:f,bottom:q,width:u,maxHeight:_,placement:h}}let g=Math.round(e.anchorRect.bottom+t),x=Math.max(a,r-a-m),w=Math.max(a,Math.min(g,x)),I=Math.round(Math.min(o,Math.max(m,r-w-a)));return{left:f,top:w,width:u,maxHeight:I,placement:h}}var qS=typeof window<"u"?ye.useLayoutEffect:ye.useEffect;function sv({open:e,char:a,title:t,query:i,items:r,loading:o=!1,activeIndex:n,emptyText:l,placement:s="above",locale:c="zh",className:d,onHoverIndex:u,onSelectItem:p,popoverRef:f,anchorRef:b,portal:y=!0}){let C=(0,ye.useRef)(null),h=(0,ye.useRef)(null),[m,g]=(0,ye.useState)(null),[x,w]=(0,ye.useState)(void 0),I=(0,ye.useMemo)(()=>cd(r),[r]),A=(0,ye.useCallback)(D=>{h.current=D,f&&"current"in f&&(f.current=D)},[f]),T=y&&!!b&&typeof document<"u"&&!!document.body,q=(0,ye.useCallback)(()=>{if(!T||typeof window>"u")return;let D=b?.current;if(!D)return;let H=D.getBoundingClientRect();g(US({anchorRect:{top:H.top,bottom:H.bottom,left:H.left,right:H.right,width:H.width},viewportWidth:window.innerWidth,viewportHeight:window.innerHeight,preferredPlacement:s}));let N=D.closest("[data-theme]")?.getAttribute("data-theme")||void 0;w(N)},[b,s,T]);if(qS(()=>{if(!e||!T){g(null);return}q();let D=N=>{h.current&&N.target instanceof Node&&h.current.contains(N.target)||q()};window.addEventListener("resize",D),window.addEventListener("scroll",D,!0);let H=null;return b?.current&&typeof ResizeObserver<"u"&&(H=new ResizeObserver(()=>q()),H.observe(b.current)),()=>{window.removeEventListener("resize",D),window.removeEventListener("scroll",D,!0),H?.disconnect()}},[e,T,q,b]),(0,ye.useEffect)(()=>{if(!e||!C.current)return;let D=C.current.querySelector('[data-active="true"]');D&&typeof D.scrollIntoView=="function"&&D.scrollIntoView({block:"nearest"})},[e,n,I.flatItems.length]),!e)return null;let _=t||OS(a,c),K=l||(c==="en"?"No matches":"\u6CA1\u6709\u5339\u914D\u9879"),G=I.flatItems.length,se=G>0?Math.max(0,Math.min(n,G-1)):-1,B=!I.hasGroups||!!(i&&i.trim().length>0),W=T&&m!==null,Z=W?m.placement:s,oe=W?{position:"fixed",left:`${m.left}px`,right:"auto",top:m.top!==void 0?`${m.top}px`:void 0,bottom:m.bottom!==void 0?`${m.bottom}px`:void 0,width:`${m.width}px`,maxHeight:`${m.maxHeight}px`}:void 0,$=(0,Re.jsxs)("div",{ref:A,className:[T?"dui-root dui-trigger-popover dui-trigger-popover-portaled":"dui-trigger-popover",d||""].filter(Boolean).join(" "),"data-theme":T?x:void 0,"data-placement":Z,"data-grouped":I.hasGroups?"true":void 0,style:oe,role:"listbox","aria-label":_,children:[B&&(0,Re.jsxs)("div",{className:"dui-trigger-head",children:[(0,Re.jsxs)("div",{className:"dui-trigger-head-left",children:[a&&(0,Re.jsx)("span",{className:"dui-trigger-char-badge dui-mono","aria-hidden":"true",children:a}),(0,Re.jsx)("span",{className:"dui-trigger-title",children:_}),i&&(0,Re.jsx)("span",{className:"dui-trigger-query",children:i})]}),(0,Re.jsx)("span",{className:"dui-trigger-hint dui-num","aria-hidden":"true",children:"\u2191\u2193 \xB7 \u23CE"})]}),(0,Re.jsx)("div",{ref:C,className:"dui-trigger-list",children:o?(0,Re.jsxs)("div",{className:"dui-trigger-empty",children:[(0,Re.jsx)(Bt,{size:12}),(0,Re.jsx)("span",{children:c==="en"?"Loading\u2026":"\u52A0\u8F7D\u4E2D\u2026"})]}):G===0?(0,Re.jsx)("div",{className:"dui-trigger-empty",children:K}):I.sections.map((D,H)=>(0,Re.jsxs)("div",{className:"dui-trigger-group",role:"group","aria-label":D.group??void 0,children:[D.group&&(0,Re.jsx)("div",{className:"dui-trigger-group-label","aria-hidden":"true",children:D.group}),D.items.map(({item:N,flatIndex:S})=>{let k=S===se,U=!!(N.description||N.meta);return(0,Re.jsxs)("button",{type:"button",role:"option","aria-selected":k,"data-active":k?"true":void 0,"data-kind":N.kind||void 0,className:"dui-trigger-item",onMouseDown:Y=>{Y.preventDefault()},onMouseEnter:()=>u?.(S),onClick:()=>p(N),children:[(0,Re.jsx)("span",{className:"dui-trigger-item-lead","aria-hidden":"true",children:HS(N,a)}),(0,Re.jsxs)("span",{className:"dui-trigger-item-main",children:[(0,Re.jsx)("span",{className:"dui-trigger-item-label",children:N.label}),N.secondaryLabel&&(0,Re.jsx)("span",{className:"dui-trigger-item-secondary",children:N.secondaryLabel})]}),U&&(0,Re.jsxs)("span",{className:"dui-trigger-item-aside",children:[N.description&&(0,Re.jsx)("span",{className:"dui-trigger-item-desc",title:N.description,children:N.description}),N.meta&&(0,Re.jsx)("span",{className:"dui-trigger-item-meta dui-num",children:N.meta})]})]},N.id)})]},D.group??`section-${H}`))})]});return T?(0,Cv.createPortal)($,document.body):$}function _S({value:e,onChange:a,textareaRef:t,anchorRef:i,portal:r=!0,triggers:o,disabled:n=!1,placement:l="above",locale:s="zh",onAddChip:c}){let[d,u]=(0,ye.useState)(null),[p,f]=(0,ye.useState)([]),[b,y]=(0,ye.useState)(!1),[C,h]=(0,ye.useState)(0),m=(0,ye.useRef)(null),g=(0,ye.useRef)(!1),x=(0,ye.useRef)(null),w=(0,ye.useRef)(0),I=(0,ye.useRef)(e);I.current=e;let A=(0,ye.useRef)(a);A.current=a;let T=(0,ye.useRef)(c);T.current=c;let q=(0,ye.useRef)(o);q.current=o;let _=!!(o&&o.length>0&&!n),K=(0,ye.useCallback)(()=>{u(k=>(k&&(x.current=`${k.startIndex}:${k.char}:${k.query}`),null)),y(!1)},[]),G=(0,ye.useCallback)((k,U)=>{if(!_||g.current){_||u(null);return}let Y=k??I.current,P=t.current,z=U!==void 0?U:P&&typeof P.selectionStart=="number"?P.selectionStart:Y.length,Q=lv(Y,z,q.current);if(!Q){x.current=null,u(null);return}let ee=`${Q.startIndex}:${Q.char}:${Q.query}`;if(x.current===ee){u(null);return}x.current=null,u(Q)},[_,t]);(0,ye.useEffect)(()=>{_||(u(null),f([]),y(!1))},[_]),(0,ye.useEffect)(()=>{if(!d)return;let k=`${d.char}${d.query}`;e.slice(d.startIndex,d.endIndex)!==k&&(u(null),y(!1))},[e,d]);let se=d?.char,B=d?.query??"",W=d?.trigger;(0,ye.useEffect)(()=>{if(!W){f([]),y(!1),h(0);return}let k=++w.current;if(h(0),W.getItems){try{let Y=W.getItems(B);if(Y&&typeof Y.then=="function")y(!0),Y.then(P=>{if(w.current!==k)return;let z=Array.isArray(P)?P:[];f(cd(z).flatItems),y(!1)}).catch(()=>{w.current===k&&(f([]),y(!1))});else{let P=Array.isArray(Y)?Y:[];f(cd(P).flatItems),y(!1)}}catch{f([]),y(!1)}return}let U=W.items??[];f(cd(zS(U,B)).flatItems),y(!1)},[W,se,B]),(0,ye.useEffect)(()=>{if(!d)return;let k=U=>{let Y=U.target;Y&&(t.current?.contains(Y)||m.current?.contains(Y)||K())};return document.addEventListener("mousedown",k),()=>document.removeEventListener("mousedown",k)},[d,K,t]);let Z=(0,ye.useCallback)(k=>{if(!d)return;let U=d.trigger.onSelect?.(k);k.chip&&T.current?.(k.chip);let Y=U==="consume"?"consume":"insert",P=FS(I.current,d,k,Y),z=lv(P.text,P.cursor,q.current);x.current=z?`${z.startIndex}:${z.char}:${z.query}`:null,u(null),y(!1),A.current(P.text),typeof window<"u"&&window.requestAnimationFrame(()=>{let Q=t.current;Q&&(Q.focus(),typeof Q.setSelectionRange=="function"&&Q.setSelectionRange(P.cursor,P.cursor))})},[d,t]),oe=(0,ye.useCallback)(k=>{if(!d)return!1;let U=k.nativeEvent;if(U.isComposing||g.current||U.keyCode===229)return!1;if(k.key==="Escape")return k.preventDefault(),k.stopPropagation(),K(),!0;if(p.length===0)return!1;if(k.key==="ArrowDown")return k.preventDefault(),k.stopPropagation(),h(Y=>(Y+1)%p.length),!0;if(k.key==="ArrowUp")return k.preventDefault(),k.stopPropagation(),h(Y=>(Y-1+p.length)%p.length),!0;if(k.key==="Enter"&&!k.shiftKey||k.key==="Tab"){k.preventDefault(),k.stopPropagation();let Y=Math.max(0,Math.min(C,p.length-1)),P=p[Y];return P&&Z(P),!0}return!1},[d,p,C,K,Z]),$=(0,ye.useCallback)(()=>{g.current=!0},[]),D=(0,ye.useCallback)(k=>{g.current=!1;let U=k.currentTarget;G(U.value,U.selectionStart??U.value.length)},[G]),H=!!d,N=i??t,S=(0,ye.useMemo)(()=>({open:H,char:d?.char,title:d?.trigger.title,query:d?.query,items:p,loading:b,activeIndex:C,emptyText:d?.trigger.emptyText,placement:l,locale:s,onHoverIndex:h,onSelectItem:Z,popoverRef:m,anchorRef:N,portal:r}),[H,d,p,b,C,l,s,Z,N,r]);return{isOpen:H,activeTrigger:d,items:p,loading:b,activeIndex:C,setActiveIndex:h,selectItem:Z,dismiss:K,syncCursor:G,handleKeyDown:oe,handleCompositionStart:$,handleCompositionEnd:D,popoverProps:S}}var dv={none:"Off",minimal:"Min",low:"Low",medium:"Medium",high:"High",xhigh:"XHigh",max:"Max"};function ai(e){return!!(e&&typeof e=="object"&&!Array.isArray(e))}function jp(e){if(!ai(e))return null;let a=typeof e.provider=="string"?e.provider.trim():"",t=typeof e.model=="string"?e.model.trim():"";if(!a||!t)return null;let i=typeof e.reasoningEffort=="string"&&e.reasoningEffort.trim()?e.reasoningEffort.trim():void 0;return{provider:a,model:t,...i?{reasoningEffort:i}:{}}}function GS(e){if(typeof e=="string"&&e.trim()){let r=e.trim();return{id:r,name:$p(r)}}if(!ai(e))return null;let a=typeof e.id=="string"?e.id.trim():"";if(!a)return null;let t=typeof e.name=="string"&&e.name.trim()?e.name.trim():$p(a),i=typeof e.description=="string"&&e.description.trim()?e.description.trim():void 0;return{id:a,name:t,...i?{description:i}:{}}}function VS(e){if(!ai(e))return null;let a=typeof e.id=="string"?e.id.trim():"";if(!a)return null;let t=typeof e.name=="string"&&e.name.trim()?e.name.trim():a,i=typeof e.description=="string"&&e.description.trim()?e.description.trim():void 0,r;if(ai(e.reasoning)&&Array.isArray(e.reasoning.efforts)){let o=e.reasoning.efforts.map(GS).filter(n=>n!==null);if(o.length>0){let n=typeof e.reasoning.defaultEffort=="string"&&e.reasoning.defaultEffort.trim()?e.reasoning.defaultEffort.trim():void 0;r={efforts:o,...n?{defaultEffort:n}:{}}}}return{id:a,name:t,...i?{description:i}:{},...r?{reasoning:r}:{}}}function jS(e){if(!ai(e))return null;let a=typeof e.id=="string"?e.id.trim():"";if(!a)return null;let t=typeof e.name=="string"&&e.name.trim()?e.name.trim():a,r=(Array.isArray(e.models)?e.models:[]).map(VS).filter(o=>o!==null);return r.length===0?null:{id:a,name:t,models:r}}function Bv(e){if(!ai(e))return null;let a=ai(e.catalog)?e.catalog:e,t=Array.isArray(a.groups)?a.groups:Array.isArray(a.providers)?a.providers:null;if(!t)return null;let i=t.map(jS).filter(d=>d!==null);if(i.length===0)return null;let r=ai(e.effective)?jp(e.effective.primary):null,o=ai(e.configured)?jp(e.configured.primary):null,l=jp(a.default)??r??o??null,s=Array.isArray(a.routableProviders)?a.routableProviders.filter(d=>typeof d=="string"&&d.length>0):void 0,c=Array.isArray(a.failures)?a.failures.filter(ai).map(d=>({id:typeof d.id=="string"?d.id:"",name:typeof d.name=="string"?d.name:"",message:typeof d.message=="string"?d.message:""})).filter(d=>d.id||d.message):void 0;return{default:l,...s?{routableProviders:s}:{},groups:i,...c&&c.length>0?{failures:c}:{}}}async function WS(){if(typeof globalThis>"u")return null;let a=globalThis.DSHApp;if(!a)return null;let t=[typeof a.agent?.getModelCatalog=="function"?()=>a.agent.getModelCatalog():void 0,typeof a.llm?.models=="function"?()=>a.llm.models():void 0,typeof a.llm?.getModels=="function"?()=>a.llm.getModels():void 0,typeof a.agent?.listModels=="function"?()=>a.agent.listModels():void 0];for(let i of t)if(i)try{let r=await i(),o=Bv(r);if(o&&o.groups.length>0)return o}catch{}return null}function XS(e){return!e||!Array.isArray(e.groups)?0:e.groups.reduce((a,t)=>a+t.models.length,0)}function QS(e,a){let t=a.trim().toLowerCase();if(!t)return[...e];let i=[];for(let r of e){let n=r.name.toLowerCase().includes(t)||r.id.toLowerCase().includes(t)?r.models:r.models.filter(l=>l.name.toLowerCase().includes(t)||l.id.toLowerCase().includes(t)||(l.description?l.description.toLowerCase().includes(t):!1));n.length>0&&i.push({...r,models:n})}return i}function $p(e,a){let t=a?.find(r=>r.id===e);if(t?.name)return t.name;let i=e.trim().toLowerCase();return dv[i]?dv[i]:e.length>0?e[0].toUpperCase()+e.slice(1):e}function KS(e,a,t="zh"){let i=e&&e.groups.length>0&&e.groups[0].models.length>0?{provider:e.groups[0].id,model:e.groups[0].models[0].id,...e.groups[0].models[0].reasoning?.defaultEffort?{reasoningEffort:e.groups[0].models[0].reasoning.defaultEffort}:{}}:null,r=a??e?.default??i,o,n;if(r&&e&&(o=e.groups.find(u=>u.id===r.provider),n=o?.models.find(u=>u.id===r.model),!n))for(let u of e.groups){let p=u.models.find(f=>f.id===r.model);if(p){o=u,n=p;break}}let l=n?.reasoning?.efforts??[],s=l.length>0?r?.reasoningEffort&&l.some(u=>u.id===r.reasoningEffort)?r.reasoningEffort:n?.reasoning?.defaultEffort??l[0]?.id:r?.reasoningEffort,c=s?$p(s,l):void 0,d=n?.name??r?.model??(t==="en"?"Default model":"\u9ED8\u8BA4\u6A21\u578B");return{selection:r,modelName:d,providerName:o?.name,matchedModel:n,effortId:s,effortLabel:c,supportedEfforts:l}}function ZS(e,a,t){let i=e.reasoning?.efforts??[],r;return i.length>0&&(r=t?.reasoningEffort&&i.some(n=>n.id===t.reasoningEffort)?t.reasoningEffort:e.reasoning?.defaultEffort??i[0]?.id),{provider:a,model:e.id,...r?{reasoningEffort:r}:{}}}function YS(e){let a=e.margin??8,t=e.gap??6,i=Math.max(180,Math.round(e.viewportWidth||1024)),r=Math.max(160,Math.round(e.viewportHeight||768)),o=e.preferredWidth??280,n=e.preferredMaxHeight??360,l=e.preferredPlacement??"above",s=Math.max(140,i-a*2),c=Math.round(Math.min(o,s)),d=e.triggerRect.right-c,u=Math.max(a,i-c-a),p=Math.round(Math.max(a,Math.min(d,u))),f=e.triggerRect.top-a-t,b=r-e.triggerRect.bottom-a-t,y=Math.min(200,n),C=l;l==="above"&&f<y&&b>f?C="below":l==="below"&&b<y&&f>b&&(C="above");let h=Math.min(80,Math.max(48,r-a*2));if(C==="above"){let I=Math.round(r-e.triggerRect.top+t),A=Math.max(a,r-a-h),T=Math.max(a,Math.min(I,A)),q=Math.round(Math.min(n,Math.max(h,r-T-a)));return{left:p,bottom:T,width:c,maxHeight:q,placement:C}}let m=Math.round(e.triggerRect.bottom+t),g=Math.max(a,r-a-h),x=Math.max(a,Math.min(m,g)),w=Math.round(Math.min(n,Math.max(h,r-x-a)));return{left:p,top:x,width:c,maxHeight:w,placement:C}}var $S=typeof window<"u"?We.useLayoutEffect:We.useEffect;function uv({value:e,catalog:a,loadCatalog:t,onChange:i,disabled:r=!1,compact:o=!1,placement:n="above",autoSelectDefault:l=!1,locale:s="zh",className:c}){let[d,u]=(0,We.useState)(null),[p,f]=(0,We.useState)(!1),[b,y]=(0,We.useState)(!1),[C,h]=(0,We.useState)(!1),[m,g]=(0,We.useState)(""),[x,w]=(0,We.useState)(null),[I,A]=(0,We.useState)(void 0),T=(0,We.useRef)(null),q=(0,We.useRef)(null),_=(0,We.useRef)(null),K=(0,We.useRef)(null),G=(0,We.useRef)(!1),se=(0,We.useCallback)(()=>{if(typeof window>"u")return;let k=q.current;if(!k)return;let U=k.getBoundingClientRect();w(YS({triggerRect:{top:U.top,bottom:U.bottom,left:U.left,right:U.right,width:U.width},viewportWidth:window.innerWidth,viewportHeight:window.innerHeight,preferredPlacement:n}));let Y=T.current?.closest("[data-theme]")?.getAttribute("data-theme")||void 0;A(Y)},[n]),B=a!==void 0?a:d,W=(0,We.useCallback)(async()=>{if(a===void 0){f(!0);try{let k=t?Bv(await t()):await WS();u(k),l&&!G.current&&!e&&k?.default&&i&&(G.current=!0,i(k.default))}catch{}finally{f(!1)}}},[a,t,l,e,i]);(0,We.useEffect)(()=>{if(a!==void 0){l&&!G.current&&!e&&a?.default&&i&&(G.current=!0,i(a.default));return}W()},[a,W,l,e,i]),$S(()=>{if(!C){w(null);return}se();let k=Y=>{_.current&&Y.target instanceof Node&&_.current.contains(Y.target)||se()};window.addEventListener("resize",k),window.addEventListener("scroll",k,!0);let U=null;return q.current&&typeof ResizeObserver<"u"&&(U=new ResizeObserver(()=>se()),U.observe(q.current)),()=>{window.removeEventListener("resize",k),window.removeEventListener("scroll",k,!0),U?.disconnect()}},[C,se]),(0,We.useEffect)(()=>{if(!C)return;let k=Y=>{let P=Y.target;P&&(T.current?.contains(P)||_.current?.contains(P)||h(!1))},U=Y=>{Y.key==="Escape"&&(Y.preventDefault(),h(!1),q.current?.focus())};return document.addEventListener("mousedown",k),document.addEventListener("keydown",U),()=>{document.removeEventListener("mousedown",k),document.removeEventListener("keydown",U)}},[C]);let Z=(0,We.useMemo)(()=>XS(B),[B]),oe=Z>6;(0,We.useEffect)(()=>{C&&oe&&K.current?.focus()},[C,oe]);let $=(0,We.useMemo)(()=>KS(B,e,s),[B,e,s]),D=(0,We.useMemo)(()=>B?QS(B.groups,m):[],[B,m]);if(Z===0&&!e)return null;let H=async(k,U)=>{if(!i){U&&h(!1);return}y(!0);try{await i(k),U&&h(!1)}finally{y(!1)}},N=Z>0&&!r,S=$.effortLabel?`${$.modelName} \xB7 ${$.effortLabel}`:$.modelName;return(0,aa.jsxs)("div",{ref:T,className:["dui-model-selector",o?"dui-model-selector-compact":"",c||""].filter(Boolean).join(" "),children:[(0,aa.jsxs)("button",{ref:q,type:"button",className:"dui-model-trigger",disabled:r||b||!N,"aria-haspopup":"menu","aria-expanded":C,"aria-label":s==="en"?`Model: ${S}`:`\u9009\u62E9\u6A21\u578B\uFF1A${S}`,title:S,onClick:()=>{N&&(C?h(!1):(g(""),se(),h(!0),a===void 0&&W()))},children:[(0,aa.jsx)("span",{className:"dui-model-trigger-name",children:$.modelName}),$.effortLabel&&(0,aa.jsx)("span",{className:"dui-model-trigger-effort",children:$.effortLabel}),b||p&&Z===0?(0,aa.jsx)(Bt,{size:11}):(0,aa.jsx)(Rr,{size:11,className:C?"dui-model-trigger-chevron dui-model-chevron-open":"dui-model-trigger-chevron"})]}),C&&(()=>{let k=typeof document<"u"&&!!document.body,U=x?.placement??n,Y=x?{position:"fixed",left:`${x.left}px`,right:"auto",top:x.top!==void 0?`${x.top}px`:void 0,bottom:x.bottom!==void 0?`${x.bottom}px`:void 0,width:`${x.width}px`,maxHeight:`${x.maxHeight}px`}:void 0,P=(0,aa.jsxs)("div",{ref:_,className:k?"dui-root dui-model-popover dui-model-popover-portaled":"dui-model-popover","data-theme":k?I:void 0,"data-placement":U,style:Y,role:"menu","aria-label":s==="en"?"Select model":"\u9009\u62E9\u6A21\u578B",children:[oe&&(0,aa.jsxs)("div",{className:"dui-model-search-wrap",children:[(0,aa.jsx)(wd,{size:13,className:"dui-model-search-icon"}),(0,aa.jsx)("input",{ref:K,type:"text",className:"dui-model-search",value:m,placeholder:s==="en"?"Filter models\u2026":"\u641C\u7D22\u6A21\u578B\u2026","aria-label":s==="en"?"Filter models":"\u641C\u7D22\u6A21\u578B",onChange:z=>g(z.target.value)})]}),(0,aa.jsx)("div",{className:"dui-model-list",children:D.length===0?(0,aa.jsx)("div",{className:"dui-model-empty",children:s==="en"?"No matching models":"\u672A\u627E\u5230\u5339\u914D\u7684\u6A21\u578B"}):D.map(z=>(0,aa.jsxs)("div",{className:"dui-model-group",role:"group","aria-label":z.name,children:[(0,aa.jsx)("div",{className:"dui-model-group-label",children:z.name}),z.models.map(Q=>{let ee=$.selection?.provider===z.id&&$.selection?.model===Q.id;return(0,aa.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":ee,"data-selected":ee?"true":void 0,className:"dui-model-option",disabled:b,onClick:()=>{let me=ZS(Q,z.id,$.selection),Ie=!!(Q.reasoning&&Q.reasoning.efforts.length>0&&!ee);H(me,!Ie)},children:[(0,aa.jsxs)("span",{className:"dui-model-option-main",children:[(0,aa.jsx)("span",{className:"dui-model-option-name",children:Q.name}),Q.description&&(0,aa.jsx)("span",{className:"dui-model-option-desc",children:Q.description})]}),ee&&(0,aa.jsx)("span",{className:"dui-model-option-check","aria-hidden":"true",children:(0,aa.jsx)(Pr,{size:13})})]},`${z.id}/${Q.id}`)})]},z.id))}),$.supportedEfforts.length>0&&$.selection&&(0,aa.jsxs)("div",{className:"dui-model-effort-section",children:[(0,aa.jsx)("span",{className:"dui-model-effort-title",children:s==="en"?"Reasoning effort":"\u63A8\u7406\u5F3A\u5EA6"}),(0,aa.jsx)("div",{className:"dui-model-effort-pills",role:"group","aria-label":s==="en"?"Reasoning effort":"\u63A8\u7406\u5F3A\u5EA6",children:$.supportedEfforts.map(z=>{let Q=$.effortId===z.id;return(0,aa.jsx)("button",{type:"button",className:"dui-model-effort-pill","data-active":Q?"true":void 0,"aria-pressed":Q,disabled:b,title:z.description||z.name,onClick:()=>{H({provider:$.selection.provider,model:$.selection.model,reasoningEffort:z.id},!0)},children:z.name},z.id)})})]})]});return k?(0,Ev.createPortal)(P,document.body):P})()]})}var al=16e3,JS=.25;function eL(e,a,t=al){if(e.length===0||a<=0)return new Float32Array(0);if(a===t)return e;let i=a/t,r=Math.max(1,Math.round(e.length/i)),o=new Float32Array(r);for(let n=0;n<r;n+=1){let l=n*i,s=Math.floor(l),c=Math.min(s+1,e.length-1),d=l-s;o[n]=e[s]*(1-d)+e[c]*d}return o}function aL(e,a=al){let o=e.length*2,n=new ArrayBuffer(44+o),l=new DataView(n),s=(d,u)=>{for(let p=0;p<u.length;p+=1)l.setUint8(d+p,u.charCodeAt(p))};s(0,"RIFF"),l.setUint32(4,36+o,!0),s(8,"WAVE"),s(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,a,!0),l.setUint32(28,a*1*2,!0),l.setUint16(32,1*2,!0),l.setUint16(34,16,!0),s(36,"data"),l.setUint32(40,o,!0);let c=44;for(let d=0;d<e.length;d+=1){let u=Math.max(-1,Math.min(1,e[d])),p=u<0?Math.round(u*32768):Math.round(u*32767);l.setInt16(c,p,!0),c+=2}return new Uint8Array(n)}function tL(e){let t=[];for(let i=0;i<e.length;i+=32768){let r=e.subarray(i,Math.min(i+32768,e.length)),o="";for(let n=0;n<r.length;n+=1)o+=String.fromCharCode(r[n]);t.push(o)}return btoa(t.join(""))}function iL(e){let a=0;for(let r of e)a+=r.length;let t=new Float32Array(a),i=0;for(let r of e)t.set(r,i),i+=r.length;return t}async function rL(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let a=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),t=window.AudioContext||window.webkitAudioContext;if(!t){for(let d of a.getTracks())d.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let i=new t;if(i.state==="suspended")try{await i.resume()}catch{}let r=i.createMediaStreamSource(a),o=i.createScriptProcessor(4096,1,1),n=i.createGain();n.gain.value=0;let l=[],s=!0;o.onaudioprocess=d=>{if(!s)return;let u=d.inputBuffer.getChannelData(0),p=new Float32Array(u.length);if(p.set(u),l.push(p),e){let f=0;for(let y=0;y<u.length;y+=1)f+=u[y]*u[y];let b=Math.sqrt(f/Math.max(1,u.length));e(Math.min(1,b*5))}},r.connect(o),o.connect(n),n.connect(i.destination);let c=()=>{s=!1;try{o.disconnect()}catch{}try{r.disconnect()}catch{}try{n.disconnect()}catch{}for(let d of a.getTracks())try{d.stop()}catch{}try{i.close()}catch{}};return{cancel:()=>{c()},stop:async()=>{let d=i.sampleRate||48e3;c();let u=iL(l),p=eL(u,d,al),f=p.length/al;if(f<JS)throw new Error("RECORDING_TOO_SHORT");let b=aL(p,al);return{audioBase64:tL(b),durationSeconds:f,byteLength:b.byteLength}}}}var cv=320,oL=2800,nL=[.55,.95,.72,1,.6];function pv(e){return e||(typeof globalThis>"u"?void 0:globalThis.DSHApp?.stt)}function dd(e){if(!e||typeof e!="object")return"";let a=e,t=a.value&&typeof a.value=="object"?a.value:null,i=a.text??a.transcript??t?.text??t?.transcript??"";return typeof i=="string"?i.trim():""}function fv({onTranscript:e,transcribeAudio:a,sttHelper:t,available:i,disabled:r=!1,compact:o=!1,iconOnly:n=!1,mode:l="hybrid",locale:s="zh",className:c}){let[d,u]=(0,Pe.useState)("idle"),[p,f]=(0,Pe.useState)("hold"),[b,y]=(0,Pe.useState)(0),[C,h]=(0,Pe.useState)(0),[m,g]=(0,Pe.useState)(null),x=(0,Pe.useRef)(null),w=(0,Pe.useRef)("idle"),I=(0,Pe.useRef)("hold"),A=(0,Pe.useRef)(0),T=(0,Pe.useRef)(0),q=(0,Pe.useRef)("none"),_=(0,Pe.useRef)(null),K=(0,Pe.useRef)(null),G=(0,Pe.useRef)(null);w.current=d,I.current=p;let se=pv(t),B=!!(se?.recordStart&&se?.recordStop),W=!!se?.startRecording,Z=typeof navigator<"u"&&!!navigator.mediaDevices?.getUserMedia&&!!(a||se?.transcribe),oe=i!==void 0?i:B||W||Z,$=(0,Pe.useCallback)(()=>{_.current!==null&&(window.clearInterval(_.current),_.current=null),K.current!==null&&(window.clearInterval(K.current),K.current=null)},[]),D=(0,Pe.useCallback)(()=>{G.current!==null&&(window.clearTimeout(G.current),G.current=null)},[]),H=(0,Pe.useCallback)((F,L)=>{D(),g({short:F,detail:L||F}),u("error"),G.current=window.setTimeout(()=>{g(null),u(O=>O==="error"?"idle":O)},oL)},[D]);(0,Pe.useEffect)(()=>()=>{$(),D(),x.current?.cancel().catch(()=>{}),x.current=null},[$,D]);let N=(0,Pe.useCallback)(async()=>{let F=pv(t);if(F?.recordStart&&F?.recordStop){let O=await F.recordStart();if(O&&O.ok===!1)throw new Error("HELPER_MIC_START_FAILED");return F.recordLevel&&(K.current=window.setInterval(()=>{F.recordLevel?.().then(X=>{X&&typeof X.level=="number"&&y(Math.max(0,Math.min(1,X.level)))}).catch(()=>{})},100)),{stop:async()=>{let X=await F.recordStop({transcribe:!a}),re=dd(X);if(re)return re;if(X?.wavBase64&&a)return(await a(X.wavBase64)).trim();if(X?.wavBase64&&F.transcribe)return dd(await F.transcribe({wavBase64:X.wavBase64}));if(X?.durationMs!==void 0&&X.durationMs<250)throw new Error("RECORDING_TOO_SHORT");return""},cancel:async()=>{await F.recordCancel?.().catch(()=>{})}}}if(F?.startRecording&&!a){let O=await F.startRecording({onLevel:X=>y(Math.max(0,Math.min(1,X)))});return{stop:async()=>dd(await O.stop()),cancel:async()=>{await O.cancel().catch(()=>{})}}}let L=await rL(O=>{y(O)});return{stop:async()=>{let O=await L.stop();if(a)return(await a(O.audioBase64)).trim();if(F?.transcribe)return dd(await F.transcribe({wavBase64:O.audioBase64}));throw new Error("SPEECH_UNAVAILABLE")},cancel:async()=>{L.cancel()}}},[t,a]),S=(0,Pe.useCallback)(async()=>{$();let F=x.current;if(x.current=null,!F){u("idle"),h(0),y(0);return}u("transcribing"),y(0);try{let L=(await F.stop()).trim();L?(g(null),u("idle"),e(L)):H(s==="en"?"No speech detected":"\u672A\u8BC6\u522B\u5230\u8BED\u97F3")}catch(L){let O=L instanceof Error?L.message:String(L);O==="RECORDING_TOO_SHORT"?H(s==="en"?"Too short":"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED"):O==="SPEECH_UNAVAILABLE"?H(s==="en"?"Voice unavailable":"\u8BED\u97F3\u4E0D\u53EF\u7528"):H(s==="en"?"Transcription failed":"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",O)}finally{h(0)}},[$,s,e,H]),k=(0,Pe.useCallback)(()=>{$(),D(),w.current==="starting"&&(q.current="cancel");let F=x.current;x.current=null,F&&F.cancel().catch(()=>{}),g(null),u("idle"),y(0),h(0)},[D,$]),U=(0,Pe.useCallback)(async F=>{if(!(r||!oe)&&!(w.current!=="idle"&&w.current!=="error")){D(),g(null),y(0),h(0),f(F),I.current=F,q.current="none",A.current=Date.now(),u("starting");try{let L=await N(),O=q.current;if(q.current="none",O==="cancel"){$(),await L.cancel().catch(()=>{}),u("idle");return}if(x.current=L,T.current=Date.now(),O==="finish"){await S();return}O==="lock"&&(f("locked"),I.current="locked"),u("recording"),_.current=window.setInterval(()=>{h((Date.now()-T.current)/1e3)},100)}catch(L){$(),q.current="none";let O=L instanceof Error?L.message:String(L);/Permission|NotAllowed|denied/i.test(O)?H(s==="en"?"Mic denied":"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",O):H(s==="en"?"Mic unavailable":"\u9EA6\u514B\u98CE\u4E0D\u53EF\u7528",O)}}},[oe,D,$,r,S,s,H,N]);(0,Pe.useEffect)(()=>{if(d!=="recording"||p!=="locked")return;let F=L=>{L.key==="Escape"&&(L.preventDefault(),k())};return window.addEventListener("keydown",F),()=>window.removeEventListener("keydown",F)},[d,p,k]);let Y=(0,Pe.useCallback)(F=>{if(!(F.button!==0&&F.pointerType==="mouse")&&(F.preventDefault(),!(r||!oe||w.current==="transcribing"))){if(w.current==="recording"&&I.current==="locked"){S();return}if(w.current==="starting"&&I.current==="locked"){k();return}if(l==="toggle"){U("locked");return}try{F.currentTarget.setPointerCapture(F.pointerId)}catch{}U("hold")}},[U,k,oe,r,S,l]),P=(0,Pe.useCallback)(F=>{try{F.currentTarget.hasPointerCapture(F.pointerId)&&F.currentTarget.releasePointerCapture(F.pointerId)}catch{}if(l==="toggle"||I.current==="locked")return;let L=Date.now()-A.current;if(w.current==="starting"){l==="hybrid"&&L<cv?(q.current="lock",f("locked"),I.current="locked"):q.current="cancel";return}w.current==="recording"&&(l==="hybrid"&&L<cv?(f("locked"),I.current="locked"):S())},[S,l]),z=(0,Pe.useCallback)(F=>{if(F.key==="Escape"&&(w.current==="recording"||w.current==="starting")){F.preventDefault(),k();return}(F.key===" "||F.key==="Enter")&&!F.repeat&&(F.preventDefault(),w.current==="recording"?S():(w.current==="idle"||w.current==="error")&&U(l==="hold"?"hold":"locked"))},[U,k,S,l]),Q=(0,Pe.useCallback)(F=>{l==="hold"&&(F.key===" "||F.key==="Enter")&&(F.preventDefault(),w.current==="recording"&&S())},[S,l]),ee=d==="recording"&&p==="locked",me=d==="recording"&&p==="hold",Ie=oe?d==="recording"?ee?"recording-locked":"recording":d:"unavailable",ta=s==="en"?l==="hold"?"Hold to speak":l==="toggle"?"Voice":"Tap or hold":l==="hold"?"\u6309\u4F4F\u8BF4\u8BDD":l==="toggle"?"\u70B9\u51FB\u8BF4\u8BDD":"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",V=oe?d==="error"&&m?m.detail:ee?s==="en"?"Click to finish (Esc cancels)":"\u70B9\u51FB\u5B8C\u6210\uFF08Esc \u53D6\u6D88\uFF09":me?s==="en"?"Release to transcribe":"\u677E\u5F00\u5B8C\u6210\u8BC6\u522B":s==="en"?"Hold to speak or tap to lock recording":"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3":s==="en"?"Voice input unavailable":"\u8BED\u97F3\u8F93\u5165\u6682\u4E0D\u53EF\u7528",ue=["dui-voice-capsule",o?"dui-voice-capsule-compact":"",n&&d==="idle"?"dui-voice-capsule-icon":"",c||""].filter(Boolean).join(" ");return(0,je.jsxs)("span",{className:ue,"data-state":Ie,title:V,children:[(0,je.jsx)("button",{type:"button",className:"dui-voice-main",disabled:r||!oe||d==="transcribing","aria-label":V,"aria-pressed":d==="recording",onPointerDown:Y,onPointerUp:P,onPointerCancel:()=>{I.current!=="locked"&&k()},onKeyDown:z,onKeyUp:Q,children:d==="starting"||d==="transcribing"?(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)(Bt,{size:13}),(0,je.jsx)("span",{className:"dui-voice-text",children:d==="starting"?s==="en"?"Starting\u2026":"\u51C6\u5907\u4E2D\u2026":s==="en"?"Transcribing\u2026":"\u8BC6\u522B\u4E2D\u2026"})]}):d==="recording"?(0,je.jsxs)(je.Fragment,{children:[ee?(0,je.jsx)("span",{className:"dui-voice-stop-dot","aria-hidden":"true",children:(0,je.jsx)(Yp,{size:8})}):(0,je.jsx)("span",{className:"dui-voice-rec-dot","aria-hidden":"true"}),(0,je.jsx)("span",{className:"dui-voice-bars","aria-hidden":"true",children:nL.map((F,L)=>{let O=Math.round(4+Math.min(1,b*F+.14)*10);return(0,je.jsx)("span",{className:"dui-voice-bar",style:{height:`${O}px`}},L)})}),(0,je.jsxs)("span",{className:"dui-voice-timer dui-num",children:[C.toFixed(1),"s"]}),(0,je.jsx)("span",{className:"dui-voice-hint",children:ee?s==="en"?"Done":"\u70B9\u51FB\u5B8C\u6210":s==="en"?"Release":"\u677E\u5F00\u5B8C\u6210"})]}):d==="error"&&m?(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)(DS,{size:13}),(0,je.jsx)("span",{className:"dui-voice-text",role:"alert",children:m.short})]}):(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)(CS,{size:14}),!n&&(0,je.jsx)("span",{className:"dui-voice-text",children:oe?ta:s==="en"?"No mic":"\u8BED\u97F3\u4E0D\u53EF\u7528"})]})}),ee&&(0,je.jsx)("button",{type:"button",className:"dui-voice-cancel","aria-label":s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",title:s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",onClick:F=>{F.stopPropagation(),k()},children:(0,je.jsx)(df,{size:11})})]})}function lL(e){let{isRunning:a,hasText:t,supportSteerQueue:i,hasOnStop:r,disabled:o,submitting:n}=e,l=!o&&!n&&t;return a&&!t&&r?{primaryAction:"stop",enterMode:i?"steer":"send",canSend:!1,showQueueButton:!1,showSecondaryStop:!1}:a&&t&&i?{primaryAction:"steer",enterMode:"steer",canSend:l,showQueueButton:!0,showSecondaryStop:r}:{primaryAction:"send",enterMode:a&&i?"steer":"send",canSend:l,showQueueButton:!1,showSecondaryStop:!!(a&&t&&r)}}var sL=20;function dL(e,a){if(typeof a=="number"&&Number.isFinite(a)&&a>=1){let t=e==="compact-rect"?6:16;return Math.max(26,Math.round(a*sL+t))}return e==="compact-rect"?22:e==="hero"?54:36}function uL({value:e,defaultValue:a="",onChange:t,placeholder:i,autoFocus:r=!1,disabled:o=!1,submitting:n=!1,stopping:l=!1,maxInputHeight:s,minRows:c,variant:d="default",isRunning:u=!1,queuedCount:p=0,onSend:f,onStop:b,supportSteerQueue:y=!0,contextChips:C,onRemoveContextChip:h,onAddContextChip:m,triggers:g,triggerPlacement:x="above",showAddButton:w,addButtonLabel:I,onAddClick:A,leading:T,leftSlot:q,trailingExtra:_,footerLeft:K,footerRight:G,showVoice:se=!0,voiceProps:B,showModelSelector:W=!1,model:Z,modelCatalog:oe,loadModelCatalog:$,onModelChange:D,modelDisabled:H=!1,error:N=null,locale:S="zh",className:k,formClassName:U,inputRef:Y}){let[P,z]=(0,Ga.useState)(a),Q=e!==void 0,ee=Q?e:P,me=(0,Ga.useRef)(null),Ie=(0,Ga.useRef)(null),ta=(0,Ga.useCallback)(te=>{me.current=te,typeof Y=="function"?Y(te):Y&&"current"in Y&&(Y.current=te)},[Y]),V=d==="compact-rect",ue=d==="hero",F=dL(d,c),L=s??(V?128:ue?200:160),O=c??(ue?2:1),X=(0,Ga.useCallback)(te=>{Q||z(te),t?.(te)},[Q,t]),re=_S({value:ee,onChange:X,textareaRef:me,anchorRef:Ie,portal:!(V&&x==="below"),triggers:g,disabled:o,placement:x,locale:S,onAddChip:m});(0,Ga.useEffect)(()=>{r&&me.current?.focus()},[r]),(0,Ga.useEffect)(()=>{let te=me.current;if(!te)return;if(ee.length===0){te.style.height=`${F}px`,te.style.overflowY="hidden";return}te.style.height="auto";let Fa=te.scrollHeight,Hr=Math.min(L,Math.max(F,Fa));te.style.height=`${Hr}px`,te.style.overflowY=Fa>L?"auto":"hidden"},[ee,L,F]);let na=ee.trim().length>0,Ne=(0,Ga.useMemo)(()=>lL({isRunning:u,hasText:na,supportSteerQueue:y,hasOnStop:!!b,disabled:o,submitting:n}),[u,na,y,b,o,n]),Ft=(0,Ga.useCallback)(te=>{if(!Ne.canSend)return;let Fa=ee.trim();Fa&&(Q||z(""),f(Fa,te))},[Ne.canSend,Q,f,ee]),Si=te=>{te?.preventDefault(),Ne.canSend&&Ft(Ne.enterMode)},Fr=(0,Ga.useCallback)(te=>{let Fa=te.trim();if(!Fa)return;let Hr=ee.trim();X(Hr?`${Hr} ${Fa}`:Fa),me.current?.focus()},[X,ee]),Te=w??!!A,He=I||(S==="en"?"Add context or attachment":"\u6DFB\u52A0\u5185\u5BB9"),ka=i||(u&&y?S==="en"?"Type to steer (Enter) or queue (\u2318Enter)\u2026":"\u8F93\u5165\u5185\u5BB9\u63D2\u8BDD\uFF08Enter\uFF09\u6216\u6392\u961F\uFF08\u2318Enter\uFF09\u2026":S==="en"?"Ask anything\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),Ja=x==="below"?"below":"above",we=()=>!p||p<=0?null:(0,de.jsx)("span",{className:"dui-composer-queued-pill dui-num",role:"status","aria-live":"polite",children:S==="en"?`${p} queued`:`\u5DF2\u6392\u961F ${p} \u6761`}),ht=()=>Te?(0,de.jsx)("button",{type:"button",className:"dui-composer-add-btn",disabled:o||!A,"aria-label":He,title:He,onClick:A,children:(0,de.jsx)(gd,{size:15})}):null,et=()=>(0,de.jsxs)("div",{className:"dui-composer-actions",children:[Ne.showQueueButton&&(0,de.jsx)("button",{type:"button",className:"dui-composer-queue-btn","data-action":"queue",disabled:!Ne.canSend,"aria-label":S==="en"?"Queue message":"\u6392\u961F\u53D1\u9001",title:S==="en"?"Queue message (\u2318Enter)":"\u6392\u961F\u53D1\u9001 (\u2318Enter)",onClick:()=>Ft("queue"),children:S==="en"?"Queue":"\u6392\u961F"}),Ne.showSecondaryStop&&b&&(0,de.jsx)("button",{type:"button",className:"dui-composer-stop-secondary","data-action":"stop-secondary",disabled:l,"aria-label":S==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:S==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:b,children:l?(0,de.jsx)(Bt,{size:12}):(0,de.jsx)(Yp,{size:10})}),Ne.primaryAction==="stop"&&b?(0,de.jsx)("button",{type:"button",className:"dui-composer-send dui-composer-send-stop","data-action":"stop",disabled:l,"aria-label":S==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:S==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:b,children:l?(0,de.jsx)(Bt,{size:13}):(0,de.jsx)(Yp,{size:11})}):Ne.primaryAction==="steer"?(0,de.jsxs)("button",{type:"submit",className:V?"dui-composer-send dui-composer-send-steer":"dui-composer-send dui-composer-send-steer dui-composer-send-steer-pill","data-action":"steer","data-mode":"steer",disabled:!Ne.canSend,"aria-busy":n||void 0,"aria-label":S==="en"?"Steer send":"\u63D2\u8BDD\u53D1\u9001",title:S==="en"?"Steer send (Enter)":"\u63D2\u8BDD\u53D1\u9001 (Enter)",children:[!V&&(0,de.jsx)("span",{className:"dui-composer-steer-label",children:S==="en"?"Steer":"\u63D2\u8BDD"}),n?(0,de.jsx)(Bt,{size:13}):(0,de.jsx)(rv,{size:V?14:15})]}):(0,de.jsx)("button",{type:"submit",className:"dui-composer-send","data-action":"send","data-mode":"send",disabled:!Ne.canSend,"aria-busy":n||void 0,"aria-label":S==="en"?"Send":"\u53D1\u9001",title:S==="en"?"Send (Enter)":"\u53D1\u9001 (Enter)",children:n?(0,de.jsx)(Bt,{size:13}):(0,de.jsx)(rv,{size:V?14:15})})]}),ri=()=>(0,de.jsx)("textarea",{ref:ta,rows:O,className:V?"dui-composer-textarea dui-dock-textarea":"dui-composer-textarea",value:ee,disabled:o,placeholder:ka,onChange:te=>{let Fa=te.target.value;X(Fa),re.syncCursor(Fa,te.target.selectionStart??Fa.length)},onClick:te=>{re.syncCursor(te.currentTarget.value,te.currentTarget.selectionStart??te.currentTarget.value.length)},onKeyUp:te=>{(te.key==="ArrowLeft"||te.key==="ArrowRight"||te.key==="Home"||te.key==="End")&&re.syncCursor(te.currentTarget.value,te.currentTarget.selectionStart??te.currentTarget.value.length)},onCompositionStart:re.handleCompositionStart,onCompositionEnd:re.handleCompositionEnd,onKeyDown:te=>{if(!re.handleKeyDown(te)&&!te.nativeEvent.isComposing){if(te.key==="Enter"&&(te.metaKey||te.ctrlKey)&&u&&y){te.preventDefault(),Ne.canSend&&Ft("queue");return}te.key==="Enter"&&!te.shiftKey&&!te.metaKey&&!te.ctrlKey&&!te.altKey&&(te.preventDefault(),Ne.canSend&&Ft(Ne.enterMode))}}}),Or=()=>!C||C.length===0?null:(0,de.jsx)("div",{className:V?"dui-context-bar dui-context-bar-compact":"dui-context-bar",role:"list","aria-label":S==="en"?"Attached context":"\u4E0A\u4E0B\u6587\u5F15\u7528",children:C.map(te=>(0,de.jsxs)("span",{className:"dui-context-chip","data-kind":te.kind||"text",role:"listitem",title:te.preview||te.label,children:[te.imageUrl?(0,de.jsx)("img",{className:"dui-context-chip-thumb",src:te.imageUrl,alt:""}):te.kind==="image"||te.kind==="region"?(0,de.jsx)(kv,{size:12,className:"dui-context-chip-icon"}):(0,de.jsx)(yd,{size:12,className:"dui-context-chip-icon"}),(0,de.jsx)("span",{className:"dui-context-chip-label",children:te.label}),te.meta&&(0,de.jsx)("span",{className:"dui-context-chip-meta dui-num",children:te.meta}),h&&(0,de.jsx)("button",{type:"button",className:"dui-context-chip-remove","aria-label":`${S==="en"?"Remove":"\u79FB\u9664"} ${te.label}`,onClick:()=>h(te.id),children:(0,de.jsx)(df,{size:10})})]},te.id))}),xl=V?!!(W||q||K||G):!!G;return(0,de.jsxs)("div",{className:["dui-root","dui-composer",k||""].filter(Boolean).join(" "),"data-variant":d,"data-running":u?"true":void 0,children:[x==="above"&&(0,de.jsx)(sv,{...re.popoverProps}),(0,de.jsxs)("form",{ref:Ie,className:["dui-composer-card",U||""].filter(Boolean).join(" "),"data-composer-card":"",onSubmit:Si,children:[Or(),V?(0,de.jsxs)("div",{className:"dui-dock-input-row",children:[T&&(0,de.jsx)("div",{className:"dui-dock-leading",children:T}),ht(),ri(),(0,de.jsxs)("div",{className:"dui-dock-trailing",children:[we(),se&&(0,de.jsx)(fv,{compact:!0,iconOnly:!0,locale:S,disabled:o,...B,onTranscript:Fr}),et(),_]})]}):(0,de.jsxs)(de.Fragment,{children:[(0,de.jsxs)("div",{className:"dui-composer-scroll",children:[T&&(0,de.jsx)("div",{className:"dui-composer-leading",children:T}),ri()]}),(0,de.jsxs)("div",{className:"dui-composer-row",children:[(0,de.jsxs)("div",{className:"dui-composer-tools",children:[ht(),q,!xl&&K,we()]}),(0,de.jsxs)("div",{className:"dui-composer-trailing",children:[W&&(0,de.jsx)(uv,{compact:!0,placement:Ja,value:Z,catalog:oe,loadCatalog:$,onChange:D,disabled:o||H,locale:S}),_,se&&(0,de.jsx)(fv,{compact:!0,iconOnly:!0,locale:S,disabled:o,...B,onTranscript:Fr}),et()]})]})]}),xl&&(0,de.jsxs)("div",{className:"dui-dock-footer dui-composer-footer",children:[(0,de.jsxs)("div",{className:"dui-dock-footer-left",children:[V&&q,K]}),(0,de.jsxs)("div",{className:"dui-dock-footer-right",children:[V&&W&&(0,de.jsx)(uv,{compact:!0,placement:Ja,value:Z,catalog:oe,loadCatalog:$,onChange:D,disabled:o||H,locale:S}),G]})]}),N&&(0,de.jsx)("p",{className:"dui-dock-error dui-composer-error",role:"alert",children:N})]}),x==="below"&&(0,de.jsx)(sv,{...re.popoverProps})]})}function Rt(e){let a=String(e??"").trim().toLowerCase();return a?a==="read_image"?"readImage":a==="read"||a==="read_file"?"read":a==="grep"||a==="glob"||a.endsWith("_inspect")?"search":a==="write"||a==="write_file"?"write":a==="edit"||a==="edit_file"||a==="apply_patch"?"edit":a==="bash"||a==="pwsh"||a==="exec_command"||a==="write_stdin"||a.startsWith("terminal_")?"commands":a==="run_code"?"code":a==="web_search"?"webSearch":a==="web_fetch"?"webFetch":a==="subagent"||a.startsWith("subagent_")?"subagents":a==="todo_write"||a==="create_goal"||a==="update_goal"||a==="get_goal"?"plan":a==="ask_user_question"||a==="request_user_input"?"questions":"tools":"tools"}function za(e,a=64){let t=e.replace(/\s+/g," ").trim();return t?t.length>a?`${t.slice(0,a-1)}\u2026`:t:""}function Wp(e){let a=e.trim().replace(/^\/Users\/[^/]+\//,"~/");if(a.length<=56)return a;let t=a.split("/").filter(Boolean);return t.length<=3?za(a,56):`\u2026/${t.slice(-3).join("/")}`}function Xp(e){let a=e.trim();try{let t=new URL(a),i=t.pathname&&t.pathname!=="/"?t.pathname:"";return za(`${t.host}${i}`,56)}catch{return za(a,56)}}function Jp(e){if(!e)return null;if(typeof e=="object"&&!Array.isArray(e))return e;if(typeof e=="string"){let a=e.trim();if(a.startsWith("{")&&a.endsWith("}"))try{let t=JSON.parse(a);if(t&&typeof t=="object"&&!Array.isArray(t))return t}catch{return null}}return null}function ft(e,a){for(let t of a){let i=e[t];if(typeof i=="string"&&i.trim())return i.trim()}}function hv(e,a){for(let t of a){let i=e[t];if(typeof i=="string"&&i.trim())return i.replace(/\r\n/g,`
`)}}function cL(e){return e.replace(/\\n/g,`
`).replace(/\\r/g,"\r").replace(/\\t/g,"	").replace(/\\"/g,'"').replace(/\\\\/g,"\\")}function mv(e,a){let t=e.trim();if(t.startsWith("{"))for(let i of a){let o=new RegExp(`"${i}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)(?:"|$)`).exec(t);if(o&&o[1]){let n=cL(o[1]);if(n.trim())return n}}}function pd(e){let a=e.trim();return a.startsWith("{")&&(a.endsWith("}")||/"(?:code|description|script|source|command|file_path|path)"\s*:/.test(a))}function rl(e){let a=typeof e.input=="string"?e.input:"",t=typeof e.summary=="string"?e.summary.trim():"",i=Jp(a),r=pd(t)?Jp(t):null,o=(typeof e.code=="string"&&e.code.trim()?e.code.replace(/\r\n/g,`
`):"")||(i?hv(i,["code","script","source"])??"":"")||(r?hv(r,["code","script","source"])??"":"");!o&&a.trim().startsWith("{")&&(o=mv(a,["code","script","source"])??""),!o&&a.trim()&&!pd(a)&&(o=a.replace(/\r\n/g,`
`));let n=(i?ft(i,["description","title","label","summary"])??"":"")||(r?ft(r,["description","title","label","summary"])??"":"");if(!n&&t&&!pd(t)&&(n=t),!n&&a.trim().startsWith("{")){let l=mv(a,["description","title","label","summary"]);l&&(n=l.trim())}return{description:n.trim(),code:o,rawInput:a}}function tr(e,a){if(a==null)return;let t=Rt(e),i=Jp(a);if(i){if(t==="read"||t==="readImage"||t==="write"||t==="edit"){let o=ft(i,["file_path","filePath","path","target_file","filename","file"]);if(o)return Wp(o)}if(t==="search"){let o=ft(i,["pattern","query","glob","path","dir","directory"]);if(o)return za(o)}if(t==="commands"){let o=ft(i,["command","cmd","script","chars","input"]);if(o)return za(o)}if(t==="code"){let o=ft(i,["description","title","label","summary"]);if(o)return za(o);let n=ft(i,["code","script","source"]);if(n){let l=n.split(`
`).map(s=>s.trim()).find(s=>s&&!s.startsWith("#")&&!s.startsWith("//")&&!s.startsWith("/*"));if(l)return za(l)}}if(t==="webSearch"){let o=ft(i,["query","q","search_term"]);if(o)return za(o)}if(t==="webFetch"){let o=ft(i,["url","uri","href"]);if(o)return Xp(o)}if(t==="subagents"){let o=ft(i,["description","task","title","name","prompt"]);if(o)return za(o)}if(t==="plan"){let o=ft(i,["title","goal","summary","description"]);if(o)return za(o)}if(t==="questions"){let o=ft(i,["question","title","header","prompt"]);if(o)return za(o)}let r=ft(i,["file_path","filePath","path","query","pattern","command","cmd","url","description","title","name","summary"]);return r?r.startsWith("http://")||r.startsWith("https://")?Xp(r):r.includes("/")&&!r.includes(" ")?Wp(r):za(r):void 0}if(typeof a=="string"){let r=a.trim();if(!r)return;if(t==="code"&&pd(r)){let o=rl({name:e,input:r});if(o.description)return za(o.description);if(o.code){let n=o.code.split(`
`).map(l=>l.trim()).find(l=>l&&!l.startsWith("#")&&!l.startsWith("//")&&!l.startsWith("/*"));if(n)return za(n)}return}return(t==="read"||t==="readImage"||t==="write"||t==="edit")&&r.includes("/")&&!r.includes(" ")?Wp(r):t==="webFetch"&&(r.startsWith("http://")||r.startsWith("https://"))?Xp(r):za(r)}}var pL={read:"\u5DF2\u8BFB\u53D6\u6587\u4EF6",readImage:"\u5DF2\u8BFB\u53D6\u56FE\u7247",write:"\u5DF2\u5199\u5165\u6587\u4EF6",search:"\u5DF2\u641C\u7D22\u4EE3\u7801",edit:"\u4FEE\u6539\u4E86\u6587\u4EF6",commands:"\u6267\u884C\u4E86\u547D\u4EE4",code:"\u8FD0\u884C\u4E86\u4EE3\u7801",webSearch:"\u641C\u7D22\u4E86\u7F51\u9875",webFetch:"\u83B7\u53D6\u4E86\u7F51\u9875",subagents:"\u534F\u8C03\u4E86\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u4E86\u8BA1\u5212",questions:"\u5B8C\u6210\u4E86\u63D0\u95EE",tools:"\u8C03\u7528\u4E86\u5DE5\u5177",context:"\u5DF2\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u5DF2\u5B8C\u6210\u5206\u6790"},fL={read:"Read files",readImage:"Read images",write:"Wrote files",search:"Searched code",edit:"Edited files",commands:"Ran commands",code:"Ran code",webSearch:"Searched the web",webFetch:"Fetched web pages",subagents:"Coordinated subagents",plan:"Updated plan",questions:"Asked questions",tools:"Used tools",context:"Loaded context",thinking:"Finished analyzing"};function el(e){return e&&e.charAt(0).toLowerCase()+e.slice(1)}function Rv(e,a="zh"){let t=a==="en";if(!e||e.length===0)return t?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let i=[];for(let u of e)if(typeof u=="string")u.trim()&&i.push(u);else if(u&&typeof u=="object"){if(Array.isArray(u.subCalls)&&u.subCalls.length>0)for(let p of u.subCalls)p&&typeof p.name=="string"&&p.name.trim()&&i.push(p.name);typeof u.name=="string"&&u.name.trim()&&i.push(u.name)}if(i.length===0)return t?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let r=new Map,o=new Map;i.forEach((u,p)=>{let f=Rt(u);r.set(f,(r.get(f)??0)+1),o.has(f)||o.set(f,p)});let n=[...r.keys()].sort((u,p)=>{let f=(r.get(p)??0)-(r.get(u)??0);return f!==0?f:(o.get(u)??0)-(o.get(p)??0)}),l=n.slice(0,3),s=n.length>3;if(t){let u=l.map(p=>fL[p]);return u.length===1?u[0]:u.length===2?`${u[0]} and ${el(u[1])}`:s?`${u[0]}, ${el(u[1])}, ${el(u[2])}, etc.`:`${u[0]}, ${el(u[1])}, and ${el(u[2])}`}let c=l.map(u=>pL[u]);if(c.length===1)return c[0];if(c.length===2)return c[0].startsWith("\u5DF2")&&c[1].startsWith("\u5DF2")?`${c[0]}\u548C${c[1].slice(1)}`:`${c[0]}\u3001${c[1]}`;let d=c.join("\u3001");return s?`${d}\u7B49`:d}var hL={read:"\u51C6\u5907\u8BFB\u53D6\u6587\u4EF6",readImage:"\u51C6\u5907\u8BFB\u53D6\u56FE\u7247",search:"\u51C6\u5907\u641C\u7D22\u4EE3\u7801",write:"\u51C6\u5907\u5199\u5165\u6587\u4EF6",edit:"\u51C6\u5907\u4FEE\u6539\u6587\u4EF6",commands:"\u51C6\u5907\u6267\u884C\u547D\u4EE4",code:"\u51C6\u5907\u8FD0\u884C\u4EE3\u7801",webSearch:"\u51C6\u5907\u8054\u7F51\u641C\u7D22",webFetch:"\u51C6\u5907\u83B7\u53D6\u7F51\u9875",subagents:"\u51C6\u5907\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u51C6\u5907\u66F4\u65B0\u8BA1\u5212",questions:"\u51C6\u5907\u63D0\u95EE",tools:"\u51C6\u5907\u8C03\u7528\u5DE5\u5177",context:"\u51C6\u5907\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u51C6\u5907\u601D\u8003"},mL={read:"Preparing to read files",readImage:"Preparing to read images",search:"Preparing to search code",write:"Preparing to write files",edit:"Preparing to edit files",commands:"Preparing to run command",code:"Preparing to run code",webSearch:"Preparing web search",webFetch:"Preparing to fetch page",subagents:"Preparing subagents",plan:"Preparing plan",questions:"Preparing question",tools:"Preparing tool call",context:"Preparing context",thinking:"Preparing to think"},gL={read:"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6",readImage:"\u6B63\u5728\u8BFB\u53D6\u56FE\u7247",search:"\u6B63\u5728\u641C\u7D22\u4EE3\u7801",write:"\u6B63\u5728\u5199\u5165\u6587\u4EF6",edit:"\u6B63\u5728\u4FEE\u6539\u6587\u4EF6",commands:"\u6B63\u5728\u6267\u884C\u547D\u4EE4",code:"\u6B63\u5728\u8FD0\u884C\u4EE3\u7801",webSearch:"\u6B63\u5728\u8054\u7F51\u641C\u7D22",webFetch:"\u6B63\u5728\u83B7\u53D6\u7F51\u9875",subagents:"\u6B63\u5728\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u6B63\u5728\u66F4\u65B0\u8BA1\u5212",questions:"\u6B63\u5728\u7B49\u5F85\u56DE\u7B54",tools:"\u6B63\u5728\u8C03\u7528\u5DE5\u5177",context:"\u6B63\u5728\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u601D\u8003\u4E2D"},xL={read:"Reading files",readImage:"Reading image",search:"Searching code",write:"Writing files",edit:"Editing files",commands:"Running command",code:"Running code",webSearch:"Searching web",webFetch:"Fetching page",subagents:"Coordinating subagents",plan:"Updating plan",questions:"Waiting for answer",tools:"Running tool",context:"Loading context",thinking:"Thinking"};function ar(e,a,t=!1,i,r="zh"){let o=r==="en",n=a?za(a,64):"";if(t){let s=o?mL[e]:hL[e];return n?`${s} \xB7 ${n}`:s}if(e==="thinking"){if(i&&i.length>0){let s=Rv(i,r);return o?`${s}, thinking next step`:`${s}\uFF0C\u601D\u8003\u4E0B\u4E00\u6B65`}return o?"Thinking":"\u601D\u8003\u4E2D"}let l=o?xL[e]:gL[e];return n?`${l} \xB7 ${n}`:l}var bL={read:"\u8BFB\u53D6\u6587\u4EF6",readImage:"\u8BFB\u53D6\u56FE\u7247",search:"\u641C\u7D22\u4EE3\u7801",write:"\u5199\u5165\u6587\u4EF6",edit:"\u4FEE\u6539\u6587\u4EF6",commands:"\u6267\u884C\u547D\u4EE4",code:"\u8FD0\u884C\u4EE3\u7801",webSearch:"\u8054\u7F51\u641C\u7D22",webFetch:"\u83B7\u53D6\u7F51\u9875",subagents:"\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u8BA1\u5212",questions:"\u53D1\u8D77\u63D0\u95EE",tools:"\u8C03\u7528\u5DE5\u5177",context:"\u4E0A\u4E0B\u6587\u6CE8\u5165",thinking:"\u601D\u8003"},vL={read:"Read file",readImage:"Read image",search:"Search code",write:"Write file",edit:"Edit file",commands:"Run command",code:"Run code",webSearch:"Web search",webFetch:"Fetch page",subagents:"Subagent",plan:"Update plan",questions:"Ask user",tools:"Tool call",context:"Context injection",thinking:"Thinking"};function ef(e,a="zh"){let t=Rt(e);return t==="tools"&&e.trim()?e.trim():a==="en"?vL[t]:bL[t]}function yL(e,a="zh"){if(e==null||!Number.isFinite(e)||e<0)return"";let t=a==="en";if(e<1e3)return t?"<1s":"\u4E0D\u5230 1 \u79D2";let i=Math.max(1,Math.round(e/1e3));if(i<60)return t?`${i}s`:`${i} \u79D2`;let r=Math.floor(i/60),o=i%60;return t?o>0?`${r}m ${o}s`:`${r}m`:o>0?`${r} \u5206 ${o} \u79D2`:`${r} \u5206`}function wL(e){let a=e.locale??"zh",t=a==="en";if(e.error)return t?"Failed":"\u5904\u7406\u5931\u8D25";let i=yL(e.durationMs,a);return i?t?`Completed in ${i}`:i.startsWith("\u4E0D\u5230")?`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6${i}`:`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6 ${i}`:t?"Completed":"\u5DF2\u5B8C\u6210"}function SL(e){return e.trim().replace(/^\/Users\/[^/]+\//,"~/")}function LL(e){let a=[],t=new Set,i=/(?:~\/|\/[^\s"'`<>()[\],;:]+\/)?(?:AGENTS|CLAUDE)\.md\b/gi,r;for(;(r=i.exec(e))!==null;){let o=SL(r[0]);t.has(o)||(t.add(o),a.push(o))}return a}function Qp(e,a,t){let i=e.trim();if(!i)return null;let r=(t??"").toLowerCase();if(r==="runtime-context")return{id:`ctx-${a}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:i};if(r==="skill-catalog"||r==="available_skills"||r==="skills")return{id:`ctx-${a}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:i};if(r==="time-context")return{id:`ctx-${a}-time-context`,label:"time-context",tags:["time-context"],content:i};let o=LL(i);if(o.length>0)return{id:`ctx-${a}-agents`,label:o.join(", "),tags:o,content:i};let n=i.toLowerCase();if(n.includes("runtime-context")||n.includes("runtime context")||n.includes("working directory")&&(n.includes("platform")||n.includes("shell")||n.includes("os"))||n.includes("operating system")&&n.includes("workspace"))return{id:`ctx-${a}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:i};if(n.includes("skill-catalog")||n.includes("available skills")||n.includes("skill.md"))return{id:`ctx-${a}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:i};if(n.includes("time-context")||/\b(?:current\s+(?:date|time)|today'?s\s+date|local\s+time)\b/i.test(i))return{id:`ctx-${a}-time-context`,label:"time-context",tags:["time-context"],content:i};let l=t?t.trim():"system-reminder";return{id:`ctx-${a}-${l.replace(/[^a-z0-9_-]/gi,"").toLowerCase()||"context"}`,label:l,content:i}}function fd(e){let a=String(e??"");if(!a)return[];let t=[],i=0,r=/<(runtime-context|skill-catalog|time-context|available_skills)\b[^>]*>([\s\S]*?)<\/\1>/gi,o=/<(system-reminder|skill_content)\b([^>]*)>([\s\S]*?)(?:<\/\1>|$)/gi,n;for(;(n=o.exec(a))!==null;){let l=n[1].toLowerCase(),s=n[2]??"",c=(n[3]??"").trim();if(!c)continue;if(l==="skill_content"){let b=/\bname\s*=\s*["']([^"']+)["']/i.exec(s)?.[1]?.trim()||"skill-content";t.push({id:`ctx-${i++}-skill`,label:b,tags:[b],content:c});continue}let d=!1;r.lastIndex=0;let u,p=[];for(;(u=r.exec(c))!==null;){d=!0,p.push([u.index,u.index+u[0].length]);let f=Qp(u[2],i++,u[1]);f&&t.push(f)}if(d){let f="",b=0;for(let[C,h]of p)f+=c.slice(b,C),b=h;f+=c.slice(b);let y=Qp(f,i++);y&&t.push(y)}else{let f=Qp(c,i++);f&&t.push(f)}}return t}function CL(e,a,t=500){let[i,r]=(0,ti.useState)(e),o=(0,ti.useRef)(Date.now()),n=(0,ti.useRef)(e),l=(0,ti.useRef)(null);return n.current=e,(0,ti.useEffect)(()=>{let s=()=>{l.current!==null&&(clearTimeout(l.current),l.current=null)};if(!a||t<=0){s(),i!==e&&(o.current=Date.now(),r(e));return}if(e===i){s();return}if(!i){s(),o.current=Date.now(),r(e);return}let c=Date.now()-o.current;if(c>=t){s(),o.current=Date.now(),r(e);return}s();let d=Math.max(16,t-c);return l.current=setTimeout(()=>{l.current=null,o.current=Date.now(),r(n.current)},d),s},[e,a,t,i]),a?i:e}function il({active:e=!1,children:a,className:t,as:i="span"}){return ti.default.createElement(i,{className:t?`dui-shimmer ${t}`:"dui-shimmer","data-active":e?"true":"false"},a)}var kL=/^(?:(dsh-ui)|visual(?:-(svg|html|diagram|chart|dsh-ui))?)(?:\s+(.*))?$/i,gv=/^(?:https?:\/\/|mailto:|#|\/(?!\/))/i,IL=/^\[((?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*)\]$/i;function AL(e){if(!e)return{};let a={},t=/title\s*=\s*(?:"([^"]+)"|'([^']+)'|(\S+))/i.exec(e);t&&(a.title=(t[1]??t[2]??t[3]??"").trim());let i=/caption\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(e);i&&(a.caption=(i[1]??i[2]??"").trim());let r=/height\s*=\s*(\d{2,4})/i.exec(e);return r&&(a.height=Number(r[1])),a}function DL(e,a,t,i){let r=AL(a),o=t.trim(),n=e?e.toLowerCase():void 0;if(!n&&o.startsWith("{")&&o.endsWith("}"))try{let d=JSON.parse(o),u=d.kind;if((u==="svg"||u==="html"||u==="diagram"||u==="chart"||u==="dsh-ui")&&typeof d.content=="string")return{kind:u,title:typeof d.title=="string"?d.title:r.title,caption:typeof d.caption=="string"?d.caption:r.caption,content:d.content,aspectRatio:typeof d.aspectRatio=="string"?d.aspectRatio:void 0,height:typeof d.height=="number"?d.height:r.height,rawLanguage:"visual",closed:i}}catch{}let l=r.title,s=r.caption;if(!l){let d=/^<!--\s*title:\s*(.+?)\s*-->/i.exec(o);d&&(l=d[1].trim())}if(!s){let d=/<!--\s*caption:\s*(.+?)\s*-->/i.exec(o);d&&(s=d[1].trim())}return{kind:n??(/<svg[\s>]/i.test(o)?"svg":"html"),...l?{title:l}:{},...s?{caption:s}:{},content:o,...r.height?{height:r.height}:{},rawLanguage:n==="dsh-ui"?"dsh-ui":e?`visual-${e.toLowerCase()}`:"visual",closed:i}}function af(e){let a=e.trim();return a.startsWith("|")&&(a=a.slice(1)),a.endsWith("|")&&(a=a.slice(0,-1)),a.split("|").map(t=>t.trim())}function ML(e){let a=e.trim();if(!a.includes("-"))return!1;let t=af(a);return t.length>0&&t.every(i=>/^:?-{2,}:?$/.test(i))}function TL(e){let a=e,t="";for(;a.length>0;){let i=a[a.length-1];if(/[.,;:!?'"，。；：！？、]/.test(i)){t=i+t,a=a.slice(0,-1);continue}if(i===")"){let r=(a.match(/\(/g)||[]).length;if((a.match(/\)/g)||[]).length>r){t=i+t,a=a.slice(0,-1);continue}}if(i==="]"){let r=(a.match(/\[/g)||[]).length;if((a.match(/\]/g)||[]).length>r){t=i+t,a=a.slice(0,-1);continue}}break}return{url:a,trailing:t}}function EL(e){let a=String(e??"").replace(/\r\n/g,`
`).split(`
`),t=[],i=0;for(;i<a.length;){let r=a[i]??"",o=r.trim();if(!o){i+=1;continue}let n=/^(`{3,}|~{3,})\s*(.*)$/.exec(o);if(n){let c=n[1],d=c[0],u=c.length,p=(n[2]??"").trim(),f=[],b=!1;for(i+=1;i<a.length;){let C=(a[i]??"").trim();if(C.startsWith(d.repeat(u))&&C.replace(new RegExp(`\\${d}`,"g"),"").trim()===""){b=!0,i+=1;break}f.push(a[i]??""),i+=1}let y=kL.exec(p);if(y){let C=y[1]||y[2],h=y[3];t.push({type:"visual",payload:DL(C,h,f.join(`
`),b)})}else t.push({type:"code",lang:p.split(/\s+/)[0]||"",code:f.join(`
`),closed:b});continue}if(o.startsWith("$$")){let c=/^\$\$(.+)\$\$$/.exec(o);if(c){t.push({type:"math",latex:c[1].trim()}),i+=1;continue}let d=[],u=o.slice(2).trim();for(u&&d.push(u),i+=1;i<a.length;){let p=(a[i]??"").trim();if(p.endsWith("$$")){let f=p.slice(0,-2).trim();f&&d.push(f),i+=1;break}d.push(a[i]??""),i+=1}t.push({type:"math",latex:d.join(`
`).trim()});continue}if(o.startsWith("\\[")){let c=/^\\\[(.+)\\\]$/.exec(o);if(c){t.push({type:"math",latex:c[1].trim()}),i+=1;continue}let d=[],u=o.slice(2).trim();for(u&&d.push(u),i+=1;i<a.length;){let p=(a[i]??"").trim();if(p.endsWith("\\]")){let f=p.slice(0,-2).trim();f&&d.push(f),i+=1;break}d.push(a[i]??""),i+=1}t.push({type:"math",latex:d.join(`
`).trim()});continue}if(/^(?:---+|\*\*\*+|___+)$/.test(o)){t.push({type:"hr"}),i+=1;continue}let l=/^(#{1,4})\s+(.+)$/.exec(o);if(l){t.push({type:"heading",level:Math.min(4,l[1].length),text:l[2].trim()}),i+=1;continue}if(/^>\s?/.test(o)){let c=[];for(;i<a.length&&/^>\s?/.test((a[i]??"").trim());)c.push((a[i]??"").trim().replace(/^>\s?/,"")),i+=1;t.push({type:"blockquote",lines:c});continue}if(o.includes("|")&&i+1<a.length&&ML(a[i+1]??"")){let c=af(r);i+=2;let d=[];for(;i<a.length;){let u=(a[i]??"").trim();if(!u||!u.includes("|"))break;d.push(af(u)),i+=1}t.push({type:"table",headers:c,rows:d});continue}if(/^\s*[-*•]\s+/.test(r)){let c=[];for(;i<a.length&&/^\s*[-*•]\s+/.test(a[i]??"");)c.push((a[i]??"").replace(/^\s*[-*•]\s+/,"")),i+=1;t.push({type:"ul",items:c});continue}if(/^\s*\d+[.)]\s+/.test(r)){let c=[];for(;i<a.length&&/^\s*\d+[.)]\s+/.test(a[i]??"");)c.push((a[i]??"").replace(/^\s*\d+[.)]\s+/,"")),i+=1;t.push({type:"ol",items:c});continue}let s=[r];for(i+=1;i<a.length;){let c=a[i]??"",d=c.trim();if(!d||/^(`{3,}|~{3,})/.test(d)||d.startsWith("$$")||d.startsWith("\\[")||/^(#{1,4})\s+/.test(d)||/^>\s?/.test(d)||/^\s*[-*•]\s+/.test(c)||/^\s*\d+[.)]\s+/.test(c)||/^(?:---+|\*\*\*+|___+)$/.test(d))break;s.push(c),i+=1}t.push({type:"paragraph",text:s.join(`
`)})}return t}function BL(e){let a=[],t=/(`[^`\n]+`|\[\[[^\]\n]+?\]\]|\[(?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*\]|\[[^\]\n]+\]\([^)\n]+\)|\\\((?:[^\\\n]|\\(?!\)))+?\\\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+?(?<!\s)\*|\$(?!\$)(?!\s)[^$\n]+?(?<!\s)\$|https?:\/\/[^\s<>"\u3000-\u303f\uff00-\uffef\u4e00-\u9fff]+)/gi,i=0,r;for(;(r=t.exec(e))!==null;){r.index>i&&a.push({type:"text",value:e.slice(i,r.index)});let o=r[0];if(o.startsWith("`")&&o.endsWith("`"))a.push({type:"code",value:o.slice(1,-1)});else if(o.startsWith("[[")&&o.endsWith("]]")){let n=o.slice(2,-2),l=n.indexOf("|"),s=(l>=0?n.slice(0,l):n).trim(),c=(l>=0?n.slice(l+1):n).trim();s?a.push({type:"citation",citation:{kind:"note",raw:o,noteRef:s,label:c||s}}):a.push({type:"text",value:o})}else if(IL.test(o)){let l=o.slice(1,-1).split(/\s*[,，、;；]\s*/).filter(Boolean),s=[];for(let c of l){let d=/(\d+)/.exec(c);d&&s.push(Number(d[1]))}if(s.length===1)a.push({type:"citation",citation:{kind:"page",raw:o,page:s[0],label:`p.${s[0]}`}});else if(s.length>1)for(let c of s)a.push({type:"citation",citation:{kind:"page",raw:`[p.${c}]`,page:c,label:`p.${c}`}});else a.push({type:"text",value:o})}else if(o.startsWith("[")&&o.includes("](")&&o.endsWith(")")){let n=o.indexOf("]("),l=o.slice(1,n),s=o.slice(n+2,-1).trim();gv.test(s)?a.push({type:"link",label:l,href:s}):a.push({type:"text",value:l})}else if(o.startsWith("\\(")&&o.endsWith("\\)")){let n=o.slice(2,-2).trim();n?a.push({type:"math",value:n}):a.push({type:"text",value:o})}else if(o.startsWith("**")&&o.endsWith("**"))a.push({type:"bold",value:o.slice(2,-2)});else if(o.startsWith("~~")&&o.endsWith("~~"))a.push({type:"strike",value:o.slice(2,-2)});else if(o.startsWith("*")&&o.endsWith("*"))a.push({type:"italic",value:o.slice(1,-1)});else if(o.startsWith("$")&&o.endsWith("$")){let n=o.slice(1,-1);/^\d[\d.,]*(\s+(to|and|-|–)\s+)?/i.test(n)&&!/[\\^_=+\-*/(){}]/.test(n)?a.push({type:"text",value:o}):a.push({type:"math",value:n})}else if(/^https?:\/\//i.test(o)){let{url:n,trailing:l}=TL(o);n&&gv.test(n)?(a.push({type:"link",label:n,href:n}),l&&a.push({type:"text",value:l})):a.push({type:"text",value:o})}else a.push({type:"text",value:o});i=r.index+o.length}return i<e.length&&a.push({type:"text",value:e.slice(i)}),a}function RL(e,a){let t=globalThis?.katex;if(!t||typeof t.renderToString!="function")return null;try{let i=t.renderToString(e,{displayMode:a,throwOnError:!0,strict:!1});return typeof i=="string"&&i.length>0&&!i.includes("katex-error")?i:null}catch{return null}}function PL(e){return e.replace(/<script[\s\S]*?<\/script>/gi,"").replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,"").replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,"").replace(/javascript\s*:/gi,"")}function NL({payload:e,locale:a}){return(0,J.jsx)("div",{className:"dui-tray dui-visual-skeleton",role:"status","aria-live":"polite",children:(0,J.jsxs)("div",{className:"dui-tray-inner dui-visual-skeleton-inner",children:[(0,J.jsxs)("div",{className:"dui-visual-skeleton-row",children:[(0,J.jsx)(Bt,{size:13,className:"dui-activity-spinner"}),(0,J.jsx)("span",{className:"dui-visual-skeleton-label",children:e.title?a==="en"?`Generating visual view: ${e.title}\u2026`:`\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\uFF1A${e.title}\u2026`:a==="en"?"Generating visual view\u2026":"\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\u2026"})]}),(0,J.jsxs)("div",{className:"dui-visual-skeleton-bars","aria-hidden":"true",children:[(0,J.jsx)("span",{className:"dui-skeleton-line",style:{width:"78%"}}),(0,J.jsx)("span",{className:"dui-skeleton-line",style:{width:"54%"}})]})]})})}function zL({payload:e,locale:a}){let[t,i]=(0,ir.useState)(!1),r=(0,ir.useMemo)(()=>e.kind==="svg"?PL(e.content):"",[e.kind,e.content]),o=()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(e.content).then(()=>{i(!0),window.setTimeout(()=>i(!1),1600)})};return(0,J.jsxs)("div",{className:"dui-tray dui-visual-fallback",children:[(0,J.jsxs)("div",{className:"dui-tray-head",children:[(0,J.jsxs)("div",{className:"dui-visual-fallback-meta",children:[(0,J.jsx)("span",{className:"dui-pill",children:e.kind.toUpperCase()}),e.title&&(0,J.jsx)("span",{className:"dui-visual-fallback-title",children:e.title})]}),(0,J.jsx)("button",{type:"button",className:"dui-icon-btn","aria-label":a==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",title:a==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",onClick:o,children:t?(0,J.jsx)(Pr,{size:12}):(0,J.jsx)(vd,{size:12})})]}),(0,J.jsxs)("div",{className:"dui-tray-inner dui-visual-fallback-body",children:[e.kind==="svg"&&/<svg[\s>]/i.test(r)?(0,J.jsx)("div",{className:"dui-visual-svg-stage",dangerouslySetInnerHTML:{__html:r}}):e.kind==="html"?(0,J.jsx)("iframe",{className:"dui-visual-iframe",sandbox:"allow-scripts",title:e.title||"Visual preview",style:{height:e.height?`${Math.min(640,Math.max(160,e.height))}px`:"260px"},srcDoc:e.content}):(0,J.jsx)("pre",{className:"dui-md-pre",children:(0,J.jsx)("code",{children:e.content})}),e.caption&&(0,J.jsx)("p",{className:"dui-visual-caption",children:e.caption})]})]})}function FL({lang:e,code:a,locale:t}){let[i,r]=(0,ir.useState)(!1);return(0,J.jsxs)("div",{className:"dui-md-codewrap",children:[(0,J.jsxs)("div",{className:"dui-md-codebar",children:[(0,J.jsx)("span",{className:"dui-mono dui-md-codelang",children:e||"code"}),(0,J.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":t==="en"?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(a).then(()=>{r(!0),window.setTimeout(()=>r(!1),1600)})},children:[i?(0,J.jsx)(Pr,{size:11}):(0,J.jsx)(vd,{size:11}),(0,J.jsx)("span",{children:i?t==="en"?"Copied":"\u5DF2\u590D\u5236":t==="en"?"Copy":"\u590D\u5236"})]})]}),(0,J.jsx)("pre",{className:"dui-md-pre",children:(0,J.jsx)("code",{children:a})})]})}function Br({text:e,className:a,locale:t="zh",streaming:i=!1,renderMath:r,renderVisualBlock:o,onCitationClick:n}){let l=(0,ir.useMemo)(()=>EL(e),[e]),s=(u,p)=>{if(r)try{let f=r(u,p);if(f!=null)return f}catch{}else{let f=RL(u,p);if(f)return(0,J.jsx)("span",{className:"dui-md-katex",dangerouslySetInnerHTML:{__html:f}})}return p?(0,J.jsx)("pre",{className:"dui-md-pre",children:(0,J.jsx)("code",{children:u})}):(0,J.jsx)("code",{className:"dui-md-code",children:u})},c=(u,p=0)=>BL(u).map((b,y)=>{switch(b.type){case"text":return(0,J.jsx)(ir.default.Fragment,{children:b.value},y);case"code":return(0,J.jsx)("code",{className:"dui-md-code",children:b.value},y);case"bold":return(0,J.jsx)("strong",{children:p<3?c(b.value,p+1):b.value},y);case"italic":return(0,J.jsx)("em",{children:p<3?c(b.value,p+1):b.value},y);case"strike":return(0,J.jsx)("del",{children:p<3?c(b.value,p+1):b.value},y);case"math":return(0,J.jsx)("span",{className:"dui-md-math-inline",children:s(b.value,!1)},y);case"link":return(0,J.jsx)("a",{className:"dui-md-link",href:b.href,target:b.href.startsWith("#")?void 0:"_blank",rel:"noopener noreferrer",children:b.label},y);case"citation":{let C=b.citation;return(0,J.jsx)("button",{type:"button",className:"dui-citation-pill dui-num","data-kind":C.kind,title:C.kind==="page"?`${t==="en"?"Jump to page":"\u8DF3\u8F6C\u5230\u7B2C"} ${C.page}`:C.noteRef,onClick:()=>n?.(C),children:C.label},y)}}}),d=0;return(0,J.jsx)("div",{className:a?`dui-md ${a}`:"dui-md",children:l.map((u,p)=>{switch(u.type){case"heading":{let f=`dui-md-heading dui-md-h${u.level}`;return(0,J.jsx)("p",{className:f,role:"heading","aria-level":u.level+1,children:c(u.text)},p)}case"paragraph":return(0,J.jsx)("p",{className:"dui-md-p",children:c(u.text)},p);case"code":return(0,J.jsx)(FL,{lang:u.lang,code:u.code,locale:t},p);case"visual":{let f=d++;return i&&u.payload.closed===!1?(0,J.jsx)("div",{className:"dui-md-visual",children:(0,J.jsx)(NL,{payload:u.payload,locale:t})},p):(0,J.jsx)("div",{className:"dui-md-visual",children:o?o(u.payload,f):(0,J.jsx)(zL,{payload:u.payload,locale:t})},p)}case"math":return(0,J.jsx)("div",{className:"dui-md-math-block",children:s(u.latex,!0)},p);case"ul":return(0,J.jsx)("ul",{className:"dui-md-list",children:u.items.map((f,b)=>(0,J.jsx)("li",{children:c(f)},b))},p);case"ol":return(0,J.jsx)("ol",{className:"dui-md-list",children:u.items.map((f,b)=>(0,J.jsx)("li",{children:c(f)},b))},p);case"blockquote":return(0,J.jsx)("div",{className:"dui-md-quote",role:"note",children:u.lines.map((f,b)=>(0,J.jsx)("p",{className:"dui-md-p",children:c(f)},b))},p);case"table":return(0,J.jsx)("div",{className:"dui-md-table-wrap",children:(0,J.jsxs)("table",{className:"dui-md-table",children:[(0,J.jsx)("thead",{children:(0,J.jsx)("tr",{children:u.headers.map((f,b)=>(0,J.jsx)("th",{children:c(f)},b))})}),(0,J.jsx)("tbody",{children:u.rows.map((f,b)=>(0,J.jsx)("tr",{children:f.map((y,C)=>(0,J.jsx)("td",{children:c(y)},C))},b))})]})},p);case"hr":return(0,J.jsx)("hr",{className:"dui-md-hr"},p)}})})}var OL=["pinned","today","yesterday","last7days","older"];function Pv(e){if(e==null||e==="")return null;let a=typeof e=="number"?e:Date.parse(e);return Number.isFinite(a)?a:null}function HL(e,a){let t=a==="en";switch(e){case"pinned":return t?"Pinned":"\u7F6E\u9876";case"today":return t?"Today":"\u4ECA\u5929";case"yesterday":return t?"Yesterday":"\u6628\u5929";case"last7days":return t?"Last 7 days":"\u8FD1 7 \u5929";case"older":return t?"Older":"\u66F4\u65E9"}}function hd(e,a="\u65B0\u5BF9\u8BDD"){let t=String(e??"");if(!t.trim())return a;t=t.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi," ").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi," ").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi," ").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi," ").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi," ");let i=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*([\s\S]+)$/.exec(t);return i&&i[1].trim()&&(t=i[1]),t=t.replace(/(?:`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:`{3,}|~{3,})/g," ").replace(/(?:`{3,}|~{3,})[^\n]*[\s\S]*$/g," "),t=t.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]]+)\]\]/g,"$1").replace(/!\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/`([^`]+)`/g,"$1").replace(/^[#>\s\-*•]+/gm,"").replace(/^\s*\d+[.)]\s+/gm,"").replace(/(\*\*|__|~~|\*|_)/g,"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(),t?t.length<=48?t:`${t.slice(0,47).trimEnd()}\u2026`:a}function UL(e,a){let t=Pv(e);if(t===null)return e?String(e):"";let i=Math.max(0,Math.floor((Date.now()-t)/1e3));if(i<45)return a==="en"?"Just now":"\u521A\u521A";let r=Math.floor(i/60);if(r<60)return a==="en"?`${r}m ago`:`${r} \u5206\u949F\u524D`;let o=Math.floor(r/60);if(o<24)return a==="en"?`${o}h ago`:`${o} \u5C0F\u65F6\u524D`;let n=Math.floor(o/24);if(n===1)return a==="en"?"Yesterday":"\u6628\u5929";if(n<7)return a==="en"?`${n}d ago`:`${n} \u5929\u524D`;let l=new Date(t);return`${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")}`}function qL(e,a){let t=a?.locale??"zh",i=a?.nowMs??Date.now(),r=new Date(i),o=new Date(r.getFullYear(),r.getMonth(),r.getDate()).getTime(),n=o-864e5,l=o-7*864e5,s={pinned:[],today:[],yesterday:[],last7days:[],older:[]};e.forEach((d,u)=>{let p=Pv(d.updatedAt),f={item:d,ts:p??-1/0,idx:u};d.pinned?s.pinned.push(f):p!==null&&p>=o?s.today.push(f):p!==null&&p>=n?s.yesterday.push(f):p!==null&&p>=l?s.last7days.push(f):s.older.push(f)});let c=[];for(let d of OL){let u=s[d];u.length!==0&&(u.sort((p,f)=>f.ts!==p.ts?f.ts-p.ts:p.idx-f.idx),c.push({key:d,label:HL(d,t),items:u.map(p=>p.item)}))}return c}function _L({sessions:e,activeSessionId:a,locale:t="zh",scopeFilters:i,activeScopeFilter:r,onScopeFilterChange:o,onSelectSession:n,onNewSession:l,onDeleteSession:s,onRenameSession:c,onTogglePinSession:d,onClose:u,pageSize:p=25,nowMs:f,className:b}){let y=t==="en",C=Math.max(1,Math.floor(p)),[h,m]=(0,ua.useState)(""),[g,x]=(0,ua.useState)(C),[w,I]=(0,ua.useState)(-1),[A,T]=(0,ua.useState)(null),[q,_]=(0,ua.useState)(""),[K,G]=(0,ua.useState)(null),se=(0,ua.useRef)(null),B=(0,ua.useRef)(null),W=(0,ua.useRef)(null);(0,ua.useEffect)(()=>{x(C),I(-1)},[h,r,C]),(0,ua.useEffect)(()=>{A&&B.current&&(B.current.focus(),B.current.select())},[A]),(0,ua.useEffect)(()=>{K&&W.current&&W.current.focus()},[K]);let Z=(0,ua.useMemo)(()=>{let P=h.trim().toLowerCase();return P?e.filter(z=>{let Q=hd(z.title,"").toLowerCase(),ee=(z.title||"").toLowerCase(),me=(z.preview||"").toLowerCase(),Ie=(z.scopeLabel||"").toLowerCase();return Q.includes(P)||ee.includes(P)||me.includes(P)||Ie.includes(P)}):e},[e,h]),oe=(0,ua.useMemo)(()=>qL(Z,{locale:t,nowMs:f}),[Z,t,f]),{visibleGroups:$,flatVisibleItems:D,totalMatchedCount:H,remainingCount:N}=(0,ua.useMemo)(()=>{let P=[],z=[],Q=g,ee=0;for(let me of oe){if(ee+=me.items.length,Q<=0)continue;let Ie=me.items.slice(0,Q);Ie.length>0&&(z.push({key:me.key,label:me.label,totalInGroup:me.items.length,items:Ie}),P.push(...Ie),Q-=Ie.length)}return{visibleGroups:z,flatVisibleItems:P,totalMatchedCount:ee,remainingCount:Math.max(0,ee-P.length)}},[oe,g]),S=(0,ua.useCallback)(P=>{let z=q.trim();T(null),z&&c&&c(P,z)},[q,c]),k=(0,ua.useCallback)(P=>{G(null),T(P.id),_(hd(P.title,y?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"))},[y]),U=P=>{if(A){P.key==="Escape"&&(P.preventDefault(),P.stopPropagation(),T(null));return}if(K){P.key==="Escape"&&(P.preventDefault(),P.stopPropagation(),G(null));return}if(P.key==="ArrowDown"){if(D.length===0)return;P.preventDefault(),I(z=>(z+1)%D.length)}else if(P.key==="ArrowUp"){if(D.length===0)return;P.preventDefault(),I(z=>z<=0?D.length-1:z-1)}else if(P.key==="Enter"&&w>=0&&w<D.length){let z=D[w];z&&(P.preventDefault(),n?.(z.id),u?.())}else P.key==="Escape"&&(P.preventDefault(),P.stopPropagation(),h?m(""):u?.())},Y=0;return(0,ie.jsxs)("div",{className:b?`dui-history-panel ${b}`:"dui-history-panel",role:"dialog","aria-label":y?"Conversation history":"\u5386\u53F2\u5BF9\u8BDD\u5217\u8868",onKeyDown:U,children:[(0,ie.jsxs)("div",{className:"dui-history-drawer-head",children:[(0,ie.jsxs)("div",{className:"dui-history-drawer-head-left",children:[(0,ie.jsx)("span",{className:"dui-history-drawer-title",children:y?"History":"\u5386\u53F2\u5BF9\u8BDD"}),e.length>0&&(0,ie.jsx)("span",{className:"dui-history-count dui-num",children:e.length})]}),l&&(0,ie.jsxs)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{u?.(),l()},children:[(0,ie.jsx)(gd,{size:12}),(0,ie.jsx)("span",{children:y?"New chat":"\u65B0\u5EFA\u5BF9\u8BDD"})]})]}),(0,ie.jsxs)("div",{className:"dui-history-controls",children:[(0,ie.jsxs)("div",{className:"dui-history-search-box",children:[(0,ie.jsx)(wd,{size:13,className:"dui-history-search-icon"}),(0,ie.jsx)("input",{ref:se,type:"text",className:"dui-history-search-input",value:h,placeholder:y?"Search conversations\u2026":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD\u2026","aria-label":y?"Search conversations":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD",onChange:P=>m(P.target.value)}),h&&(0,ie.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":y?"Clear search":"\u6E05\u9664\u641C\u7D22",onClick:()=>{m(""),se.current?.focus()},children:(0,ie.jsx)(df,{size:11})})]}),i&&i.length>0&&(0,ie.jsx)("div",{className:"dui-history-scopes",role:"tablist","aria-label":y?"Filter by scope":"\u6309\u8303\u56F4\u7B5B\u9009",children:i.map(P=>{let z=P.id===r;return(0,ie.jsx)("button",{type:"button",role:"tab","aria-selected":z,className:"dui-history-scope-pill","data-active":z?"true":void 0,onClick:()=>o?.(P.id),children:P.label},P.id)})})]}),(0,ie.jsx)("div",{className:"dui-history-list",role:"listbox","aria-label":y?"Conversations":"\u5BF9\u8BDD\u5217\u8868",children:e.length===0?(0,ie.jsx)("div",{className:"dui-history-empty",children:y?"No past conversations yet.":"\u6682\u65E0\u5386\u53F2\u5BF9\u8BDD"}):H===0?(0,ie.jsxs)("div",{className:"dui-history-empty",children:[(0,ie.jsx)("p",{className:"dui-history-empty-text",children:y?"No matching conversations.":"\u672A\u627E\u5230\u5339\u914D\u7684\u5BF9\u8BDD"}),h&&(0,ie.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{m(""),se.current?.focus()},children:y?"Clear search":"\u6E05\u9664\u641C\u7D22"})]}):(0,ie.jsxs)(ie.Fragment,{children:[$.map(P=>(0,ie.jsxs)("div",{className:"dui-history-group","data-group":P.key,children:[(0,ie.jsxs)("div",{className:"dui-history-group-head",children:[(0,ie.jsx)("span",{className:"dui-history-group-label",children:P.label}),(0,ie.jsx)("span",{className:"dui-history-group-count dui-num",children:P.totalInGroup})]}),P.items.map(z=>{let Q=Y++,ee=z.id===a||!!z.active,me=Q===w,Ie=A===z.id,ta=K===z.id,V=hd(z.title,y?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"),ue=UL(z.updatedAt,t),F=typeof z.messageCount=="number"&&z.messageCount>0?y?`${z.messageCount}`:`${z.messageCount} \u6761`:null;return(0,ie.jsx)("div",{className:"dui-history-item","data-active":ee?"true":void 0,"data-highlighted":me?"true":void 0,"data-confirming":ta?"true":void 0,"data-running":z.running?"true":void 0,"data-unread":z.unread?"true":void 0,role:"option","aria-selected":ee,onMouseEnter:()=>I(Q),children:Ie?(0,ie.jsxs)("div",{className:"dui-history-rename-row",children:[(0,ie.jsx)("input",{ref:B,type:"text",className:"dui-history-rename-input",value:q,"aria-label":y?"Rename conversation":"\u91CD\u547D\u540D\u5BF9\u8BDD",onChange:L=>_(L.target.value),onBlur:()=>S(z.id),onKeyDown:L=>{L.nativeEvent.isComposing||(L.key==="Enter"?(L.preventDefault(),S(z.id)):L.key==="Escape"&&(L.preventDefault(),L.stopPropagation(),T(null)))}}),(0,ie.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":y?"Save title":"\u4FDD\u5B58\u6807\u9898",onMouseDown:L=>L.preventDefault(),onClick:()=>S(z.id),children:(0,ie.jsx)(Pr,{size:12})})]}):(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsxs)("button",{type:"button",className:"dui-history-item-main",onClick:()=>{G(null),n?.(z.id),u?.()},children:[(0,ie.jsxs)("div",{className:"dui-history-item-top",children:[(0,ie.jsxs)("span",{className:"dui-history-item-title-wrap",children:[z.unread&&(0,ie.jsx)("span",{className:"dui-history-unread-dot","aria-label":y?"Unread":"\u672A\u8BFB",title:y?"Unread reply":"\u6709\u672A\u8BFB\u56DE\u590D"}),z.pinned&&(0,ie.jsx)(nv,{size:11,filled:!0,className:"dui-history-pin-badge"}),(0,ie.jsx)("span",{className:"dui-history-item-title",title:V,children:V})]}),(0,ie.jsxs)("span",{className:"dui-history-item-meta dui-num",children:[z.running&&(0,ie.jsxs)("span",{className:"dui-history-running-pill",children:[(0,ie.jsx)(Bt,{size:10}),(0,ie.jsx)("span",{children:y?"Running":"\u8FD0\u884C\u4E2D"})]}),F&&(0,ie.jsx)("span",{className:"dui-history-item-count",children:F}),ue&&(0,ie.jsx)("span",{className:"dui-history-item-time",children:ue})]})]}),(z.preview||z.scopeLabel)&&(0,ie.jsxs)("div",{className:"dui-history-item-sub",children:[z.scopeLabel&&(0,ie.jsx)("span",{className:"dui-history-item-scope",children:z.scopeLabel}),z.preview&&(0,ie.jsx)("span",{className:"dui-history-item-preview",children:z.preview})]})]}),ta?(0,ie.jsxs)("div",{className:"dui-history-delete-confirm",children:[(0,ie.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-danger",onClick:L=>{L.stopPropagation(),G(null),s?.(z.id)},children:y?"Confirm":"\u786E\u8BA4"}),(0,ie.jsx)("button",{ref:W,type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:L=>{L.stopPropagation(),G(null)},children:y?"Cancel":"\u53D6\u6D88"})]}):(d||c||s)&&(0,ie.jsxs)("div",{className:"dui-history-item-actions",children:[d&&(0,ie.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":z.pinned?y?`Unpin ${V}`:`\u53D6\u6D88\u7F6E\u9876 ${V}`:y?`Pin ${V}`:`\u7F6E\u9876 ${V}`,title:z.pinned?y?"Unpin":"\u53D6\u6D88\u7F6E\u9876":y?"Pin":"\u7F6E\u9876",onClick:L=>{L.stopPropagation(),d(z.id,!z.pinned)},children:(0,ie.jsx)(nv,{size:11,filled:!!z.pinned})}),c&&(0,ie.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${y?"Rename":"\u91CD\u547D\u540D"} ${V}`,title:y?"Rename":"\u91CD\u547D\u540D",onClick:L=>{L.stopPropagation(),k(z)},children:(0,ie.jsx)(MS,{size:11})}),s&&(0,ie.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${y?"Delete":"\u5220\u9664"} ${V}`,title:y?"Delete conversation":"\u5220\u9664\u6B64\u5BF9\u8BDD",onClick:L=>{L.stopPropagation(),T(null),G(z.id)},children:(0,ie.jsx)(IS,{size:11})})]})]})},z.id)})]},P.key)),N>0&&(0,ie.jsx)("div",{className:"dui-history-more-wrap",children:(0,ie.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle dui-history-more-btn dui-num",onClick:()=>x(P=>P+C),children:y?`Load more (${N} remaining)`:`\u52A0\u8F7D\u66F4\u591A\uFF08\u5269\u4F59 ${N} \u6761\uFF09`})})]})})]})}var GL=new Set(["pending","active","paused","blocked","done","retired"]),tf=["done","active","pending","blocked"];function Kp(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function VL(e){return typeof e=="string"&&GL.has(e)?e:"pending"}function jL(e){return Array.isArray(e)&&e.length===2&&typeof e[0]=="number"&&Number.isFinite(e[0])&&e[0]>=0&&typeof e[1]=="number"&&Number.isFinite(e[1])&&e[1]>0?[e[0],e[1]]:[0,1]}function cf(e){if(!Kp(e)||!Array.isArray(e.trees))return null;let a=[];for(let t of e.trees){if(!Kp(t)||typeof t.id!="string")continue;let i=[];if(Array.isArray(t.tasks))for(let r of t.tasks)!Kp(r)||typeof r.id!="string"||typeof r.title!="string"||i.push({id:r.id,parent:typeof r.parent=="string"?r.parent:null,title:r.title,description:typeof r.description=="string"?r.description:"",status:VL(r.status),done:jL(r.done),timeShare:typeof r.timeShare=="number"&&r.timeShare>0?r.timeShare:1,remaining:typeof r.remaining=="number"&&r.remaining>=0?r.remaining:void 0,mode:r.mode==="parallel"?"parallel":"serial",note:typeof r.note=="string"?r.note:"",details:typeof r.details=="string"?r.details:""});a.push({id:t.id,title:typeof t.title=="string"?t.title:void 0,tasks:i,createdAt:typeof t.createdAt=="number"?t.createdAt:void 0})}return{trees:a,activeTreeId:typeof e.activeTreeId=="string"?e.activeTreeId:null,error:typeof e.error=="string"?e.error:null}}function xv(e){return e==="active"||e==="blocked"?e:"pending"}function WL(e){let a=new Map;for(let o of e){if(o.status==="retired")continue;let n=a.get(o.parent);n?n.push(o):a.set(o.parent,[o])}let t=new Map,i=new Set,r=(o,n)=>{if(i.has(o))return;i.add(o);let l=a.get(o);if(!l||l.length===0)return;let s=l.map(g=>{let x=g.done??[0,1],w=r(g.id,g.mode??"serial");if(w)return t.set(g.id,w),{task:g,measure:w};let I=g.status==="done"?1:Math.min(1,x[0]/x[1]),A={done:I,active:0,pending:0,blocked:0};A[xv(g.status)]=1-I;let T={progress:I,status:g.status,remaining:g.status==="done"?0:g.remaining??null,parts:A};return t.set(g.id,T),{task:g,measure:T}}),c=Math.max(...l.map(g=>g.timeShare??1)),d=s.reduce((g,{task:x})=>g+(x.timeShare??1)/c,0),u=s.map(({measure:g})=>g.status),p=u.every(g=>g==="done")?"done":u.includes("active")?"active":u.includes("blocked")?"blocked":u.includes("paused")?"paused":"pending",f=p==="done"?1:Math.min(.9999,s.reduce((g,{task:x,measure:w})=>g+(x.timeShare??1)/c*w.progress,0)/Math.max(1e-4,d)),b=s.map(({measure:g})=>g.remaining??0),y=s.some(({measure:g})=>g.remaining===null)?null:n==="parallel"?Math.max(...b):b.reduce((g,x)=>g+x,0),C={done:f,active:0,pending:0,blocked:0};for(let{task:g,measure:x}of s){let w=(g.timeShare??1)/c/Math.max(1e-4,d);for(let I of tf)C[I]+=w*x.parts[I]}C.done=f;let h=C.active+C.pending+C.blocked;if(h>0)for(let g of["active","pending","blocked"])C[g]=C[g]/h*(1-f);else C[xv(p)]=1-f;let m={progress:f,status:p,remaining:y,parts:C};return t.set(o,m),m};return r(null,"serial"),t}function Sd({timeline:e,running:a=!1,title:t,locale:i="zh",collapsible:r=!1,defaultCollapsed:o=!1,autoCollapseOnComplete:n=!1,suppressEmptyWorkingPill:l=!1,className:s}){let c=(0,ya.useMemo)(()=>cf(e),[e]),[d,u]=(0,ya.useState)(()=>new Set),p=(0,ya.useMemo)(()=>{if(!c||c.trees.length===0)return null;if(c.activeTreeId){let S=c.trees.find(k=>k.id===c.activeTreeId);if(S)return S}return c.trees[c.trees.length-1]??null},[c]),f=(0,ya.useMemo)(()=>p?p.tasks.filter(S=>S.status!=="retired"):[],[p]),b=(0,ya.useMemo)(()=>WL(f),[f]),y=(0,ya.useMemo)(()=>{let S=new Map;for(let k of f){let U=S.get(k.parent);U?U.push(k):S.set(k.parent,[k])}return S},[f]),C=(0,ya.useMemo)(()=>{let S=new Map,k=P=>{let z=S.get(P);if(z)return z;let Q=y.get(P)??[];if(Q.length===0){let V={done:f.find(ue=>ue.id===P)?.status==="done"?1:0,total:1};return S.set(P,V),V}let ee=0,me=0;for(let ta of Q){let V=k(ta.id);ee+=V.done,me+=V.total}let Ie={done:ee,total:me};return S.set(P,Ie),Ie},U=0,Y=0;for(let P of f)(y.get(P.id)??[]).length===0&&(Y+=1,P.status==="done"&&(U+=1)),k(P.id);return{cache:S,allDone:U,allTotal:Y}},[f,y]),h=f.length>0&&(b.get(null)?.status==="done"||C.allTotal>0&&C.allDone>=C.allTotal),[m,g]=(0,ya.useState)(()=>r&&(o||n&&!a&&h)),x=(0,ya.useRef)(a),w=(0,ya.useRef)(h),I=(0,ya.useRef)(!1);(0,ya.useEffect)(()=>{let S=x.current,k=w.current;if(x.current=a,w.current=h,!(!r||!n)){if(S&&!a){g(!0);return}if(!S&&a&&!I.current){g(!1);return}!a&&!k&&h&&g(!0)}},[a,h,r,n]);let A=(0,ya.useCallback)(()=>{I.current=!0,g(S=>!S)},[]),T=(0,ya.useCallback)(S=>{u(k=>{let U=new Set(k);return U.has(S)?U.delete(S):U.add(S),U})},[]);if(!p||f.length===0)return a?l?null:(0,ae.jsx)("div",{className:"dui-inline-working",role:"status","aria-live":"polite",children:(0,ae.jsx)(il,{active:!0,children:i==="en"?"Thinking":"\u601D\u8003\u4E2D"})}):null;let q=b.get(null)??{progress:0,status:a?"active":"pending",remaining:null,parts:{done:0,active:0,pending:1,blocked:0}},_=Math.round(q.progress*100),K=Math.min(1,q.parts.done+q.parts.active),G=y.get(null)??[],se=G.length===1?G[0]:void 0,W=se!==void 0&&(y.get(se.id)?.length??0)>0&&p.title!==void 0&&se.title.trim()===p.title.trim()?y.get(se.id)??[]:G,Z=t||p.title||(i==="en"?"Execution steps":"\u6267\u884C\u6B65\u9AA4"),oe=S=>i==="en"?S==="blocked"?"Blocked":S==="paused"?"Paused":S:S==="blocked"?"\u5DF2\u963B\u585E":S==="paused"?"\u5DF2\u6682\u505C":S,$=S=>S==="done"?(0,ae.jsx)("span",{className:"dui-step-icon","data-status":"done","aria-hidden":"true",children:(0,ae.jsx)(Pr,{size:10})}):S==="active"?(0,ae.jsx)("span",{className:"dui-step-icon","data-status":"active","aria-hidden":"true",children:(0,ae.jsx)(Bt,{size:13})}):S==="blocked"||S==="paused"?(0,ae.jsx)("span",{className:"dui-step-icon","data-status":S,"aria-hidden":"true",children:(0,ae.jsx)("span",{className:"dui-dot","data-state":S==="blocked"?"error":"warn"})}):(0,ae.jsx)("span",{className:"dui-step-icon","data-status":"pending","aria-hidden":"true"}),D=(S,k,U=!1)=>{let Y=y.get(S.id)??[],P=Y.length>0,Q=(b.get(S.id)??{progress:S.status==="done"?1:0,status:S.status,remaining:S.remaining??null,parts:{done:0,active:0,pending:1,blocked:0}}).status,ee=P&&d.has(S.id),me=C.cache.get(S.id),Ie=P&&S.mode==="parallel"&&Y.length>1,ta=!P&&!!S.note&&(Q==="active"||Q==="blocked"||Q==="paused"),V=(0,ae.jsxs)(ae.Fragment,{children:[$(Q),(0,ae.jsxs)("div",{className:"dui-step-content",children:[(0,ae.jsxs)("div",{className:"dui-step-primary",children:[(0,ae.jsx)("span",{className:P||Q==="active"?"dui-step-title dui-step-title-strong":"dui-step-title",title:S.title,children:S.title}),P&&S.mode==="parallel"&&(0,ae.jsxs)("span",{className:"dui-pill","data-tone":"accent",children:[(0,ae.jsx)(ov,{size:10}),(0,ae.jsx)("span",{children:i==="en"?"Parallel":"\u5E76\u884C"})]}),(0,ae.jsxs)("span",{className:"dui-step-meta dui-num",children:[!P&&(Q==="blocked"||Q==="paused")&&(0,ae.jsx)("span",{className:"dui-pill","data-tone":Q==="blocked"?"danger":"warn",children:oe(Q)}),P&&me&&(0,ae.jsxs)("span",{children:[me.done,"/",me.total]}),P&&(0,ae.jsx)("span",{className:"dui-step-caret","data-open":ee?void 0:"true","aria-hidden":"true",children:(0,ae.jsx)(Vp,{size:12})})]})]}),ta&&(0,ae.jsx)("span",{className:"dui-step-note",title:S.note,children:S.note})]})]}),ue=P?(0,ae.jsx)("button",{type:"button",className:"dui-step-row dui-step-row-btn","data-status":Q==="active"&&k>0?"active":Q==="blocked"?"blocked":void 0,"aria-expanded":!ee,onClick:()=>T(S.id),children:V}):(0,ae.jsx)("div",{className:"dui-step-row","data-status":Q,children:V}),F=Y.length>0?(0,ae.jsx)("div",{className:"dui-collapse","data-open":ee?void 0:"true",children:(0,ae.jsx)("div",{className:"dui-collapse-body",children:Ie?(0,ae.jsx)("div",{className:"dui-step-parallel-grid",children:Y.map((L,O)=>(0,ae.jsxs)("div",{className:"dui-step-lane",children:[(0,ae.jsxs)("div",{className:"dui-step-lane-caption",children:[(0,ae.jsx)(ov,{size:10}),(0,ae.jsx)("span",{children:i==="en"?`Branch ${O+1}`:`\u5206\u652F ${O+1}`})]}),D(L,k+1,!0)]},L.id))}):(0,ae.jsx)("div",{className:"dui-step-children",children:Y.map(L=>D(L,k+1,!1))})})}):null;return U?(0,ae.jsxs)("div",{children:[ue,F]},S.id):(0,ae.jsxs)("div",{className:"dui-step-group",children:[ue,F]},S.id)},H=i==="en"?`${C.allDone}/${C.allTotal} steps`:`${C.allDone}/${C.allTotal} \u6B65`,N=r&&m;return(0,ae.jsx)("div",{className:s?`dui-step-wrap ${s}`:"dui-step-wrap","data-collapsed":N?"true":void 0,role:"region","aria-label":Z,children:N?(0,ae.jsxs)("button",{type:"button",className:"dui-step-compact-strip","aria-expanded":!1,onClick:A,children:[(0,ae.jsxs)("span",{className:"dui-step-overview-left",children:[(0,ae.jsx)("span",{className:"dui-step-caret","aria-hidden":"true",children:(0,ae.jsx)(Vp,{size:12})}),(0,ae.jsx)("span",{className:"dui-step-compact-title",title:Z,children:Z}),(0,ae.jsx)("span",{className:"dui-step-compact-sep","aria-hidden":"true",children:"\xB7"}),(0,ae.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[H," \xB7 ",_,"%"]})]}),(0,ae.jsx)("span",{className:"dui-progress-track dui-progress-track-inline",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":_,"aria-label":Z,children:tf.map(S=>(0,ae.jsx)("span",{className:"dui-progress-seg","data-part":S,style:{width:`${Math.max(0,Math.min(1,q.parts[S]))*100}%`}},S))})]}):(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsxs)("div",{className:"dui-step-overview",children:[r?(0,ae.jsxs)("button",{type:"button",className:"dui-step-overview-toggle","aria-expanded":!0,onClick:A,children:[(0,ae.jsxs)("span",{className:"dui-step-overview-left",children:[(0,ae.jsx)("span",{className:"dui-step-caret","data-open":"true","aria-hidden":"true",children:(0,ae.jsx)(Vp,{size:12})}),(0,ae.jsx)("span",{className:"dui-step-plan-title",title:Z,children:Z})]}),(0,ae.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[H," \xB7 ",_,"%"]})]}):(0,ae.jsxs)("div",{className:"dui-step-overview-top",children:[(0,ae.jsx)("span",{className:"dui-step-plan-title",title:Z,children:Z}),(0,ae.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[H," \xB7 ",_,"%"]})]}),(0,ae.jsxs)("div",{className:"dui-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":_,"aria-label":Z,children:[tf.map(S=>(0,ae.jsx)("span",{className:"dui-progress-seg","data-part":S,style:{width:`${Math.max(0,Math.min(1,q.parts[S]))*100}%`}},S)),(q.status==="active"||a)&&K>0&&(0,ae.jsx)("span",{className:"dui-progress-shimmer",style:{width:`${K*100}%`}})]})]}),(0,ae.jsx)("div",{className:"dui-collapse","data-open":"true",children:(0,ae.jsx)("div",{className:"dui-collapse-body",children:(0,ae.jsx)("div",{className:"dui-step-list",role:"tree","aria-label":Z,children:W.map(S=>D(S,0,!1))})})})]})})}function XL(e){let a=e.margin??8,t=e.gap??6,i=Math.max(200,e.viewportWidth||1024),r=Math.max(240,e.viewportHeight||768),o=e.preferredWidth??340,n=e.maxHeight??460,l=Math.min(o,Math.max(220,i-a*2)),s=e.triggerRect.right-l,c=Math.max(a,i-l-a),d=Math.round(Math.max(a,Math.min(s,c))),u=Math.round(Math.max(a,e.triggerRect.bottom+t)),p=Math.max(180,r-u-a),f=Math.round(Math.min(n,Math.floor(r*.72),p));return{left:d,top:u,width:Math.round(l),maxHeight:f}}var QL=2400,xd=2,ud=8,rf=".dui-turn-final, .dui-latest-text, .dui-step-thought-inline, .dui-l4-well",of=".dui-user-bubble-text",bv=`${rf}, ${of}`,vv='input, textarea, select, button, [contenteditable="true"], .dui-selection-popover, .dui-user-attachments';function KL(e,a){let t=String(e??"").replace(/\r\n/g,`
`).trim();if(t.length<xd)return null;let i=a?.locale==="en"?"en":"zh",r=a?.source==="user"?"user":"assistant",o=typeof a?.maxPreviewChars=="number"&&Number.isFinite(a.maxPreviewChars)&&a.maxPreviewChars>=xd?Math.floor(a.maxPreviewChars):QL,n=t.length>o?`${t.slice(0,o-1).trimEnd()}\u2026`:t,l=t.replace(/\s+/g," ").trim(),s=i==="en"?22:18,c=l.length>s?`${l.slice(0,s).trimEnd()}\u2026`:l,d=i==="en"?`Quote: "${c}"`:`\u5F15\u7528\uFF1A\u300C${c}\u300D`,u=r==="user"?i==="en"?"Snippet":"\u5BF9\u8BDD\u7247\u6BB5":i==="en"?"AI reply":"AI \u56DE\u590D",p=typeof a?.now=="number"&&Number.isFinite(a.now)?Math.floor(a.now):Date.now();return{id:a?.id&&a.id.trim().length>0?a.id.trim():`quote-${p}`,kind:"text",label:d,preview:n,meta:u}}function ZL(e,a,t="zh"){if(!a||a.length===0)return e;let i=[];for(let l of a){if(!l)continue;let s=String(l.preview??l.label??"").replace(/\r\n/g,`
`).trim();if(!s)continue;let c=s.split(`
`).map(d=>d.length>0?`> ${d}`:">").join(`
`);i.push(c)}if(i.length===0)return e;let o=`${t==="en"?"[Quoted excerpt]":"\u3010\u5F15\u7528\u5BF9\u8BDD\u7247\u6BB5\u3011"}
${i.join(`

`)}`;return e.trim()?`${o}

${e}`:o}function yv(e){let{selectionRect:a,containerRect:t,viewportWidth:i,viewportHeight:r,popoverWidth:o=176,popoverHeight:n=34,gap:l=8,margin:s=8}=e,c=Math.max(t.left+s,s),d=Math.min(t.right-s,i-s),u=Math.max(t.top+s,s),p=Math.min(t.bottom-s,r-s),b=a.left+a.width/2-o/2,y=Math.min(Math.max(b,c),Math.max(c,d-o)),C=a.top-n-l,h=a.bottom+l,m="above",g=C;C<u&&h+n<=p?(m="below",g=h):C<u&&h+n>p&&(m="below",g=u);let x=Math.min(Math.max(g,u),Math.max(u,p-n));return{left:Math.round(y-t.left),top:Math.round(x-t.top),placement:m}}function wv(e){return e?e.nodeType===1?e:e.parentElement:null}function YL(e){if(!e||typeof window>"u"||typeof window.getSelection!="function")return null;let a=typeof document<"u"?document.activeElement:null;if(a&&e.contains(a)&&a.matches('input, textarea, select, [contenteditable="true"]'))return null;let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return null;let i=t.toString().replace(/\r\n/g,`
`).trim();if(i.length<xd)return null;let r=t.getRangeAt(0);if(!e.contains(r.startContainer)||!e.contains(r.endContainer))return null;let o=wv(r.startContainer),n=wv(r.endContainer);if(!o||!n||o.closest(vv)||n.closest(vv)&&(r.endOffset>0||o===n))return null;let l=o.closest(bv),s=n.closest(bv);if(!l&&!s)return null;let c=!!o.closest(of),d=!!n.closest(of),u=!!o.closest(rf),p=!!n.closest(rf),f=c&&!p||d&&!u?"user":"assistant",b=r.getBoundingClientRect();if(b.width===0&&b.height===0){let y=r.getClientRects();y.length>0&&(b=y[0])}return b.width===0&&b.height===0?null:{text:i,source:f,rect:{left:b.left,top:b.top,right:b.right,bottom:b.bottom,width:b.width,height:b.height}}}async function $L(e){let a=!1,t=globalThis.DSHApp?.system?.copyText;if(typeof t=="function")try{await t(e),a=!0}catch{}let i=typeof navigator<"u"?navigator.clipboard:void 0;if(i&&typeof i.writeText=="function")try{await i.writeText(e),a=!0}catch{}if(!a&&typeof document<"u"&&typeof document.execCommand=="function")try{document.execCommand("copy")}catch{}}function Tr(e,a){let t=String(e??"");if(!t)return"";if(t=t.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi,"").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi,"").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*$/gi,"").replace(/<command-message\b[^>]*>[\s\S]*$/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*$/gi,""),a?.unwrapUserWrapper!==!1){let i=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*\n?([\s\S]+)$/.exec(t);i&&i[1].trim().length>0&&(t=i[1])}return t.replace(/\n{3,}/g,`

`).trim()}function Vo(e){if(!(e==null||e==="")){if(typeof e=="string")return e;try{return JSON.stringify(e,null,2)}catch{return String(e)}}}function Nv(e,a){if(a)return"error";let t=typeof e=="string"?e.toLowerCase().trim():"";return t==="running"||t==="pending"||t==="in_progress"||t==="executing"?"running":t==="error"||t==="failed"||t==="rejected"?"error":"done"}function zv(e,a){return tr(e,a)}function md(e){if(!e)return!1;let a=e.trim();return a.startsWith("{")&&(a.endsWith("}")||/"(?:code|description|script|source)"\s*:/.test(a))}function JL(e,a){if(!e||typeof e!="object"||Array.isArray(e))return null;let t=e,i=typeof t.name=="string"&&t.name.trim()||typeof t.toolName=="string"&&t.toolName.trim()||typeof t.tool=="string"&&t.tool.trim()||"tool",r=typeof t.id=="string"&&t.id||typeof t.callId=="string"&&t.callId||typeof t.toolCallId=="string"&&t.toolCallId||a,o=t.input??t.args??t.arguments,n=t.output??t.result??t.content??t.error,l=t.durationMs??t.duration_ms??t.elapsedMs,s=typeof l=="number"&&Number.isFinite(l)&&l>=0?l:void 0,c=o!==void 0?Vo(o):void 0,d=n!==void 0?Vo(n):void 0,u=typeof t.summary=="string"&&t.summary.trim()||zv(i,o);return{id:r,name:i,...u?{summary:u}:{},...c!==void 0?{input:c}:{},...d!==void 0?{output:d}:{},status:Nv(t.status,!!(t.isError??t.is_error??t.error)),...s!==void 0?{durationMs:s}:{}}}function nf(e,a){if(!Array.isArray(e)||e.length===0)return;let t=[];return e.forEach((i,r)=>{let o=JL(i,`${a}-sub-${r}`);o&&t.push(o)}),t.length>0?t:void 0}function lf(e,a){if(!e||e.length===0)return a;if(!a||a.length===0)return e;let t=new Map,i=[];for(let r of e){let o={...r};t.set(o.id,o),i.push(o)}for(let r of a){let o=t.get(r.id);if(o)o.name==="tool"&&r.name&&r.name!=="tool"&&(o.name=r.name),!o.summary&&r.summary&&(o.summary=r.summary),!o.input&&r.input&&(o.input=r.input),r.output&&!o.output&&(o.output=r.output),o.durationMs===void 0&&r.durationMs!==void 0&&(o.durationMs=r.durationMs),r.status==="error"?o.status="error":o.status!=="error"&&r.status==="done"&&(o.status="done");else{let n={...r};t.set(n.id,n),i.push(n)}}return i}function Sv(e,a){if(!e||typeof e!="object"||Array.isArray(e))return null;let t=e,i=t.function&&typeof t.function=="object"&&!Array.isArray(t.function)?t.function:null,r=typeof t.name=="string"&&t.name.trim()||typeof t.toolName=="string"&&t.toolName.trim()||typeof i?.name=="string"&&i.name.trim()||"tool",o=typeof t.id=="string"&&t.id||typeof t.callId=="string"&&t.callId||typeof t.toolCallId=="string"&&t.toolCallId||typeof t.tool_call_id=="string"&&t.tool_call_id||a,n=t.input??t.args??t.arguments??i?.arguments,l=t.output??t.result??t.content??t.error,s=t.durationMs??t.duration_ms??t.elapsedMs,c=typeof s=="number"&&Number.isFinite(s)&&s>=0?s:void 0,d=n!==void 0?Vo(n):void 0,u=l!==void 0?Vo(l):void 0,p=typeof t.code=="string"&&t.code.trim().length>0?t.code.replace(/\r\n/g,`
`):void 0,f=typeof t.summary=="string"&&t.summary.trim()?t.summary.trim():void 0,b=nf(t.subCalls??t.sub_calls??t.ptcSubCalls??t.children,o),y=p,C=f&&!md(f)?f:void 0;if(Rt(r)==="code"){let h=rl({name:r,summary:f,input:d,code:p});!y&&h.code&&(y=h.code),!C&&h.description&&(C=h.description)}return C||(C=zv(r,n)),{id:o,name:r,...C?{summary:C}:{},status:Nv(t.status,!!(t.isError??t.is_error??t.error)),...c!==void 0?{durationMs:c}:{},...d!==void 0?{input:d}:{},...u!==void 0?{output:u}:{},...y!==void 0?{code:y}:{},...b?{subCalls:b}:{}}}function eC(e,a){(e.name==="tool"||!e.name)&&a.name&&a.name!=="tool"&&(e.name=a.name),(!e.summary||md(e.summary))&&a.summary&&!md(a.summary)&&(e.summary=a.summary),!e.input&&a.input&&(e.input=a.input),!e.output&&a.output&&(e.output=a.output),!e.code&&a.code&&(e.code=a.code),e.durationMs===void 0&&a.durationMs!==void 0&&(e.durationMs=a.durationMs),a.status==="error"?e.status="error":e.status!=="error"&&a.status==="done"&&(e.status="done");let t=lf(e.subCalls,a.subCalls);if(t&&t.length>0&&(e.subCalls=t),Rt(e.name)==="code"){let i=rl(e);!e.code&&i.code&&(e.code=i.code),(!e.summary||md(e.summary))&&i.description&&(e.summary=i.description)}}function aC(e){if(!Array.isArray(e)||e.length===0)return[];let a=[];return e.forEach((t,i)=>{if(!t||typeof t!="object"||Array.isArray(t))return;let r=t,o=typeof r.content=="string"?r.content.trim():"",n=typeof r.label=="string"&&r.label.trim()?r.label.trim():"";if(!o&&!n)return;let l=Array.isArray(r.tags)?r.tags.filter(s=>typeof s=="string"&&s.trim().length>0):void 0;a.push({id:typeof r.id=="string"&&r.id||`ctx-rec-${i}`,label:n||(l?.[0]??"context"),...l&&l.length>0?{tags:l}:{},content:o})}),a}function Er(e,a){if(a.length===0)return e;let t=new Set(e.map(r=>`${r.label}::${r.content}`)),i=[...e];for(let r of a){let o=`${r.label}::${r.content}`;t.has(o)||(t.add(o),i.push(r))}return i}function tC(e){if(!Array.isArray(e)||e.length===0)return;let a=[];for(let t of e){if(!t||typeof t!="object"||Array.isArray(t))continue;let i=t,r=i.kind;(r==="svg"||r==="html"||r==="diagram"||r==="chart"||r==="dsh-ui")&&typeof i.content=="string"&&a.push({kind:r,content:i.content,...typeof i.title=="string"?{title:i.title}:{},...typeof i.caption=="string"?{caption:i.caption}:{},...typeof i.aspectRatio=="string"?{aspectRatio:i.aspectRatio}:{},...typeof i.height=="number"?{height:i.height}:{},...typeof i.rawLanguage=="string"?{rawLanguage:i.rawLanguage}:{},...typeof i.closed=="boolean"?{closed:i.closed}:{}})}return a.length>0?a:void 0}function Fv(e){let a=[],t=new Map,i=[];return e.forEach((r,o)=>{if(!r||typeof r!="object")return;let n=typeof r.role=="string"?r.role.toLowerCase().trim():"",l=!!(r.isMeta??r.is_meta??r.meta);if(n==="tool"||n==="tool_result"){let D=typeof r.toolCallId=="string"&&r.toolCallId||typeof r.tool_call_id=="string"&&r.tool_call_id||typeof r.tool_use_id=="string"&&r.tool_use_id||typeof r.callId=="string"&&r.callId||"",H=D?t.get(D):void 0;if(H){let N=Vo(r.output??r.content??r.result??r.text);N&&(H.output=N),r.isError||r.is_error||r.error?H.status="error":H.status==="running"&&(H.status="done");let S=r.durationMs??r.duration_ms;typeof S=="number"&&Number.isFinite(S)&&S>=0&&(H.durationMs=S);let k=nf(r.subCalls??r.sub_calls??r.ptcSubCalls,H.id);k&&(H.subCalls=lf(H.subCalls,k))}return}if(n!=="user"&&n!=="assistant"&&n!=="system")return;let s=[],c=[],d=new Set,u=[],p=new Map,f=D=>{let H=D.trim();!H||d.has(H)||(d.add(H),c.push(H))},b=D=>{let H=p.get(D.id);H?eC(H,D):(u.push(D),p.set(D.id,D),t.set(D.id,D))},y=r.reasoningDurationMs??r.reasoning_duration_ms,C=typeof y=="number"&&Number.isFinite(y)&&y>=0?y:void 0,h=typeof r.text=="string"?r.text:"",m=h.trim().length>0;m&&s.push(h),typeof r.content=="string"?!m&&r.content.length>0&&s.push(r.content):Array.isArray(r.content)&&r.content.forEach((D,H)=>{if(typeof D=="string"){!m&&D.length>0&&s.push(D);return}if(!D||typeof D!="object")return;let N=D,S=typeof N.type=="string"?N.type.toLowerCase():"";if(S==="text"||S==="output_text"||S==="input_text")!m&&typeof N.text=="string"&&N.text.length>0&&s.push(N.text);else if(S==="thinking"||S==="reasoning"){let k=typeof N.thinking=="string"&&N.thinking||typeof N.reasoning=="string"&&N.reasoning||typeof N.text=="string"&&N.text||"";k&&f(k);let U=N.durationMs??N.duration_ms;C===void 0&&typeof U=="number"&&Number.isFinite(U)&&U>=0&&(C=U)}else if(S==="tool_use"||S==="tool-call"||S==="tool_call"){let k=Sv(N,`tool-${o}-${H}`);k&&b(k)}else if(S==="tool_result"||S==="tool-result"){let k=typeof N.tool_use_id=="string"&&N.tool_use_id||typeof N.toolCallId=="string"&&N.toolCallId||typeof N.tool_call_id=="string"&&N.tool_call_id||"",U=k?t.get(k):void 0;if(U){let Y=Vo(N.output??N.content??N.result);Y&&(U.output=Y),N.is_error||N.isError?U.status="error":U.status==="running"&&(U.status="done");let P=N.durationMs??N.duration_ms;typeof P=="number"&&Number.isFinite(P)&&P>=0&&(U.durationMs=P);let z=nf(N.subCalls??N.sub_calls??N.ptcSubCalls,U.id);z&&(U.subCalls=lf(U.subCalls,z))}}});let g=typeof r.reasoning=="string"&&r.reasoning||typeof r.thinking=="string"&&r.thinking||typeof r.reasoning_content=="string"&&r.reasoning_content||typeof r.reasoningContent=="string"&&r.reasoningContent||"";if(g.trim()){let D=c.join(`

`).trim();g.trim()!==D&&f(g)}let x=r.tools??r.toolCalls??r.tool_calls;Array.isArray(x)&&x.forEach((D,H)=>{let N=Sv(D,`tool-${o}-t${H}`);N&&b(N)});let w=s.join(`
`),I=aC(r.contextInjections??r.context_injections),A=fd(w),T=Er(I,A),q=Tr(w,{unwrapUserWrapper:n==="user"}),_=c.join(`

`).trim()||void 0,K=r.timeline??r.todoTimeline,G=tC(r.visuals),se=typeof r.error=="string"&&r.error.trim()?r.error.trim():void 0,B=!!r.streaming,W=r.turnDurationMs??r.turn_duration_ms,Z=typeof W=="number"&&Number.isFinite(W)&&W>=0?W:void 0,oe=r.durationMs??r.duration_ms??r.elapsedMs,$=typeof oe=="number"&&Number.isFinite(oe)&&oe>=0?oe:void 0;if(n==="user"||n==="system"){T.length>0&&(i=Er(i,T));let D=Array.isArray(r.attachments)?r.attachments.filter(k=>!!(k&&typeof k=="object"&&typeof k.label=="string")):void 0;if(l||!q&&(!D||D.length===0))return;let H=r.createdAt??r.created_at??r.timestamp,N=typeof H=="string"||typeof H=="number"?H:void 0,S=typeof r.id=="string"&&r.id||typeof r.messageId=="string"&&r.messageId||`msg-${o}`;a.push({id:S,role:n,text:q,...D&&D.length>0?{attachments:D}:{},...N!==void 0?{createdAt:N}:{},...l?{isMeta:!0}:{}});return}else{let D=Er(i,T);if(i=[],!q&&!_&&u.length===0&&D.length===0&&!K&&(!G||G.length===0)&&!se&&!B)return;let H=r.createdAt??r.created_at??r.timestamp,N=typeof H=="string"||typeof H=="number"?H:void 0,S=typeof r.id=="string"&&r.id||typeof r.messageId=="string"&&r.messageId||`msg-${o}`;a.push({id:S,role:"assistant",text:q,...N!==void 0?{createdAt:N}:{},...B?{streaming:!0}:{},...u.length>0?{tools:u}:{},...D.length>0?{contextInjections:D}:{},...$!==void 0?{durationMs:$}:{},...Z!==void 0?{turnDurationMs:Z}:{},...C!==void 0?{reasoningDurationMs:C}:{},...K!=null?{timeline:K}:{},...G?{visuals:G}:{},...se?{error:se}:{},..._?{reasoning:_}:{},...l?{isMeta:!0}:{}});return}}),a}function iC(e){let a=[],t=[],i=[],r=()=>{if(t.length===0)return;let o=t;t=[];let n=o.map(B=>Tr(B.text,{unwrapUserWrapper:!1})),l=o.some(B=>!!B.streaming),s=-1;for(let B=n.length-1;B>=0;B-=1)if(n[B].length>0){s=B;break}let c=s>=0&&o.slice(s+1).some(B=>!!(B.tools&&B.tools.length>0)),d=l&&c?-1:s,u=[],p,f,b,y,C,h,m=0,g=0,x=0,w=!1,I=new Set,A=[],T=new Set,q=(B,W,Z)=>{let oe=`${B.label}::${B.content}`;T.has(oe)||(T.add(oe),u.push({id:`${W}:ctx:${B.id||Z}`,kind:"context",item:B}))};i.length>0&&(i.forEach((B,W)=>{q(B,o[0].id,W)}),i=[]);let _=B=>{if(B)for(let W of B){let Z=`${W.kind}::${W.title??""}::${W.content}`;I.has(Z)||(I.add(Z),A.push(W))}};o.forEach((B,W)=>{if(B.createdAt!==void 0){b=B.createdAt;let D=typeof B.createdAt=="number"?B.createdAt:Date.parse(B.createdAt);Number.isFinite(D)&&((C===void 0||D<C)&&(C=D),(h===void 0||D>h)&&(h=D))}B.timeline!==void 0&&B.timeline!==null&&(p=B.timeline),B.error&&(f=B.error),typeof B.turnDurationMs=="number"&&Number.isFinite(B.turnDurationMs)&&B.turnDurationMs>=0&&(y=y===void 0?B.turnDurationMs:Math.max(y,B.turnDurationMs)),typeof B.durationMs=="number"&&Number.isFinite(B.durationMs)&&B.durationMs>=0&&(m+=B.durationMs,g+=1),B.contextInjections&&B.contextInjections.length>0&&B.contextInjections.forEach((D,H)=>{q(D,B.id,H)});let Z=fd(B.text);Z.length>0&&Z.forEach((D,H)=>{q(D,`${B.id}:inline`,H)});let oe=B.reasoning?Tr(B.reasoning,{unwrapUserWrapper:!1}):"";if(oe){let D=!!(B.tools&&B.tools.length>0);u.push({id:`${B.id}:reasoning`,kind:"reasoning",text:oe,streaming:!!(B.streaming&&!n[W]&&!D),...typeof B.reasoningDurationMs=="number"&&Number.isFinite(B.reasoningDurationMs)&&B.reasoningDurationMs>=0?{durationMs:B.reasoningDurationMs}:{}})}let $=n[W];$&&W!==d&&u.push({id:`${B.id}:thought`,kind:"thought",text:$,createdAt:B.createdAt}),B.tools&&B.tools.length>0&&B.tools.forEach((D,H)=>{typeof D.durationMs=="number"&&Number.isFinite(D.durationMs)&&D.durationMs>=0&&(x+=D.durationMs,w=!0),u.push({id:`${B.id}:tool:${D.id||H}`,kind:"tool",trace:D})}),W===d&&_(B.visuals)}),o.forEach((B,W)=>{W!==d&&_(B.visuals)});let K=d>=0?n[d]:"",G=C!==void 0&&h!==void 0&&h>C?h-C:void 0,se=y!==void 0?y:G!==void 0?G:g>0?m:w?x:void 0;!K&&u.length===0&&p===void 0&&A.length===0&&!f&&!l||a.push({kind:"assistant-turn",id:o[0].id,streaming:l,...f?{error:f}:{},...b!==void 0?{createdAt:b}:{},...se!==void 0?{durationMs:se}:{},workSteps:u,...p!==void 0?{timeline:p}:{},finalText:K,finalVisuals:A,messages:o})};for(let o of e)if(o.role==="user"){let n=Er(o.contextInjections?[...o.contextInjections]:[],fd(o.text));n.length>0&&(i=Er(i,n));let l=Tr(o.text,{unwrapUserWrapper:!0}),s=!!(o.attachments&&o.attachments.length>0);if(o.isMeta||!l&&!s)continue;r(),a.push({kind:"user",id:o.id,message:o,text:l})}else if(o.role==="system"){let n=Er(o.contextInjections?[...o.contextInjections]:[],fd(o.text));n.length>0&&(i=Er(i,n));let l=Tr(o.text,{unwrapUserWrapper:!1});if(o.isMeta||!l)continue;r(),a.push({kind:"system",id:o.id,message:o,text:l})}else t.push(o);return r(),a}function rC(e){return e.status==="running"?!0:!!e.subCalls?.some(a=>a.status==="running")}function oC(e,a,t){let i=Rt(e.name);if(i==="code"){let o=rl(e),n=e.subCalls?[...e.subCalls].reverse().find(s=>s.status==="running"):void 0;if(n){let s=Rt(n.name),c=o.description||tr(n.name,n.summary??n.input);return{label:ar(s,c,!1,a,t),activityKind:s}}let l=o.description||tr(e.name,e.summary??e.input);return{label:ar("code",l,!1,a,t),activityKind:"code"}}let r=tr(e.name,e.summary??e.input);return{label:ar(i,r,!1,a,t),activityKind:i}}function Ov(e){let a=Math.max(0,Math.floor(e)),t=Math.floor(a/60),i=a%60;return`${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function Hv(e,a,t){if(!e)return{label:ar("thinking",void 0,!1,a,t),activityKind:"thinking",showSubagentPill:!1};let i=Math.max(0,Number(e.activeSubagents)||0),r=e.detail?.trim()||void 0;if(e.phase==="tool"&&e.toolName){let o=Rt(e.toolName),n=tr(e.toolName,r)??r;return{label:ar(o,n,!1,a,t),activityKind:o,showSubagentPill:o!=="subagents"&&i>0}}if(e.phase==="subagent"||i>0){let o=r||(i>0?t==="en"?`${i} active`:`${i} \u4E2A\u5E76\u884C`:void 0);return{label:ar("subagents",o,!1,a,t),activityKind:"subagents",showSubagentPill:!1}}return{label:ar("thinking",void 0,!1,a,t),activityKind:"thinking",showSubagentPill:!1}}function Go(e){return e>=1e3?`${(e/1e3).toFixed(1)}s`:`${Math.round(e)}ms`}function bd({activity:e,size:a=14}){switch(e){case"context":return(0,v.jsx)(Iv,{size:a});case"thinking":return(0,v.jsx)(Av,{size:a});case"read":case"readImage":case"webFetch":return(0,v.jsx)(yd,{size:a});case"search":return(0,v.jsx)(wd,{size:a});case"write":case"edit":return(0,v.jsx)(Mv,{size:a});case"commands":return(0,v.jsx)(Dv,{size:a});case"code":return(0,v.jsx)(ES,{size:a});case"webSearch":return(0,v.jsx)(BS,{size:a});case"subagents":return(0,v.jsx)(RS,{size:a});case"plan":return(0,v.jsx)(PS,{size:a});case"questions":return(0,v.jsx)(Tv,{size:a});default:return(0,v.jsx)(uf,{size:a})}}function Uv(e){let a=e.trim();if(a.startsWith("{")&&a.endsWith("}")||a.startsWith("[")&&a.endsWith("]"))try{return JSON.stringify(JSON.parse(a),null,2)}catch{return e}return e}function nC({code:e,locale:a}){let[t,i]=(0,ne.useState)(!1),r=a==="en";return(0,v.jsxs)("div",{className:"dui-md-codewrap dui-l4-code",children:[(0,v.jsxs)("div",{className:"dui-md-codebar",children:[(0,v.jsx)("span",{className:"dui-md-codelang dui-mono",children:"TypeScript"}),(0,v.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":r?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{let n=typeof navigator<"u"?navigator.clipboard:void 0;n&&typeof n.writeText=="function"&&n.writeText(e).then(()=>{i(!0),setTimeout(()=>i(!1),1600)})},children:[t?(0,v.jsx)(Pr,{size:12}):(0,v.jsx)(vd,{size:12}),(0,v.jsx)("span",{children:t?r?"Copied":"\u5DF2\u590D\u5236":r?"Copy":"\u590D\u5236"})]})]}),(0,v.jsx)("pre",{className:"dui-md-pre dui-l4-code-pre",children:(0,v.jsx)("code",{children:e})})]})}function lC({subCall:e,locale:a}){let[t,i]=(0,ne.useState)(e.status==="error"),r=a==="en",o=Rt(e.name),n=ef(e.name,a),l=tr(e.name,e.summary??e.input)??"",s=!!(e.input||e.output),c=e.status==="running";return(0,v.jsxs)("div",{className:"dui-l4-subcall","data-status":e.status||"done","data-open":t?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l4-subcall-row",disabled:!s,"aria-expanded":s?t:void 0,onClick:()=>s&&i(d=>!d),children:[(0,v.jsxs)("span",{className:"dui-l4-subcall-icon","data-expandable":s?"true":void 0,"aria-hidden":"true",children:[(0,v.jsx)("span",{className:"dui-l4-subcall-icon-default",children:(0,v.jsx)(bd,{activity:o,size:13})}),s&&(0,v.jsx)("span",{className:"dui-l4-subcall-icon-chevron",children:t?(0,v.jsx)(tl,{size:12}):(0,v.jsx)(Rr,{size:12})})]}),(0,v.jsx)("span",{className:"dui-l4-subcall-copy",children:c?(0,v.jsx)(il,{active:!0,className:"dui-l3-shimmer",children:l?`${n} \xB7 ${l}`:n}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l4-subcall-primary",children:n}),l&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,v.jsx)("span",{className:"dui-l4-subcall-detail",title:l,children:l})]})]})}),(e.status==="error"||e.durationMs!==void 0)&&(0,v.jsxs)("span",{className:"dui-l3-meta dui-num",children:[e.status==="error"&&(0,v.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":r?"Error":"\u5931\u8D25"}),e.durationMs!==void 0&&(0,v.jsx)("span",{className:"dui-l3-dur",children:Go(e.durationMs)})]})]}),s&&(0,v.jsx)("div",{className:"dui-collapse","data-open":t?"true":void 0,children:(0,v.jsx)("div",{className:"dui-collapse-body",children:(0,v.jsxs)("div",{className:"dui-l4-subcall-body",children:[e.input&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:r?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:Uv(e.input)})})]}),e.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:r?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.output})})]})]})})})]})}function sC({step:e,locale:a,renderMath:t,renderVisualBlock:i,onCitationClick:r}){let o=e.kind==="tool"&&e.trace.status==="error",[n,l]=(0,ne.useState)(o),s=a==="en",c,d="",u="",p=!1,f,b,y=!1,C=e.kind==="tool"&&Rt(e.trace.name)==="code",h=C?rl(e.trace):null,m=e.kind==="tool"&&e.trace.subCalls?e.trace.subCalls:[],g=m.some(w=>w.status==="running");if(e.kind==="context")c=(0,v.jsx)(Iv,{size:14}),d=s?"Context injection":"\u4E0A\u4E0B\u6587\u6CE8\u5165",u=e.item.label,y=!!(e.item.content||e.item.tags&&e.item.tags.length>0);else if(e.kind==="reasoning"){let w=!!e.streaming;c=(0,v.jsx)(Av,{size:14,className:w?"dui-thinking-pulse":void 0}),d=w?s?"Thinking":"\u601D\u8003\u4E2D":s?"Thinking":"\u601D\u8003",p=w,b=e.durationMs,y=e.text.trim().length>0}else if(e.kind==="thought"){c=(0,v.jsx)(Tv,{size:14}),d=s?"Intermediate analysis":"\u4E2D\u95F4\u5206\u6790";let w=e.text.replace(/\s+/g," ").trim();u=w.length>56?`${w.slice(0,55)}\u2026`:w,y=e.text.trim().length>0}else if(C&&h)c=(0,v.jsx)(bd,{activity:"code",size:14}),d=ef(e.trace.name,a),u=h.description||tr(e.trace.name,e.trace.summary??e.trace.input)||"",p=e.trace.status==="running"||g,f=e.trace.status||"done",b=e.trace.durationMs,y=!!(h.code||e.trace.input||e.trace.output||m.length>0);else{let w=Rt(e.trace.name);c=(0,v.jsx)(bd,{activity:w,size:14}),d=ef(e.trace.name,a),u=tr(e.trace.name,e.trace.summary??e.trace.input)??"",p=e.trace.status==="running",f=e.trace.status||"done",b=e.trace.durationMs,y=!!(e.trace.input||e.trace.output)}let x=m.length===1?m[0].name:m.length>1?s?`${m.length} calls`:`${m.length} \u6B21\u8C03\u7528`:"";return(0,v.jsxs)("div",{className:"dui-l3-step","data-kind":e.kind,"data-ptc":C?"true":void 0,"data-status":f,"data-open":n?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l3-row",disabled:!y,"aria-expanded":y?n:void 0,onClick:()=>y&&l(w=>!w),children:[(0,v.jsxs)("span",{className:"dui-l3-icon-slot","data-expandable":y?"true":void 0,"aria-hidden":"true",children:[(0,v.jsx)("span",{className:"dui-l3-icon-default",children:c}),y&&(0,v.jsx)("span",{className:"dui-l3-icon-chevron",children:n?(0,v.jsx)(tl,{size:13}):(0,v.jsx)(Rr,{size:13})})]}),(0,v.jsx)("span",{className:"dui-l3-copy",children:p?(0,v.jsx)(il,{active:!0,className:"dui-l3-shimmer",children:u?`${d} \xB7 ${u}`:d}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-primary",children:d}),u&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,v.jsx)("span",{className:"dui-l3-detail",title:u,children:u})]})]})}),(x||f==="error"||b!==void 0)&&(0,v.jsxs)("span",{className:"dui-l3-meta dui-num",children:[x&&(0,v.jsx)("span",{className:"dui-pill dui-l3-subcalls-pill","data-running":g?"true":void 0,children:g?(0,v.jsx)(il,{active:!0,children:x}):x}),f==="error"&&(0,v.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":s?"Error":"\u5931\u8D25"}),b!==void 0&&(0,v.jsx)("span",{className:"dui-l3-dur",children:Go(b)})]})]}),y&&(0,v.jsx)("div",{className:"dui-collapse","data-open":n?"true":void 0,children:(0,v.jsx)("div",{className:"dui-collapse-body",children:(0,v.jsxs)("div",{className:"dui-l4-well","data-kind":e.kind,"data-ptc":C?"true":void 0,children:[e.kind==="context"&&(0,v.jsxs)(v.Fragment,{children:[e.item.tags&&e.item.tags.length>0&&(0,v.jsx)("div",{className:"dui-l4-tags",children:e.item.tags.map(w=>(0,v.jsxs)("span",{className:"dui-l4-tag",children:[(0,v.jsx)("span",{className:"dui-l4-tag-name",children:w}),(0,v.jsx)("span",{className:"dui-l4-tag-status",children:s?"loaded":"\u5DF2\u8F7D\u5165"})]},w))}),e.item.content&&(0,v.jsx)("pre",{className:"dui-l4-pre",children:e.item.content})]}),e.kind==="reasoning"&&(0,v.jsx)("div",{className:"dui-l4-reasoning-prose",children:(0,v.jsx)(Br,{text:e.text,locale:a,streaming:!!e.streaming,renderMath:t,renderVisualBlock:i,onCitationClick:r})}),e.kind==="thought"&&(0,v.jsx)(Br,{text:e.text,locale:a,renderMath:t,renderVisualBlock:i,onCitationClick:r}),e.kind==="tool"&&C&&h&&(0,v.jsxs)("div",{className:"dui-l4-ptc",children:[typeof e.trace.durationMs=="number"&&(0,v.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,v.jsx)("span",{className:"dui-pill",children:s?`Duration ${Go(e.trace.durationMs)}`:`\u8017\u65F6 ${Go(e.trace.durationMs)}`})}),h.code?(0,v.jsx)(nC,{code:h.code,locale:a}):e.trace.input?(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.input})})]}):null,m.length>0&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?`Sub-calls (${m.length})`:`\u5DE5\u5177\u8C03\u7528 (${m.length})`}),(0,v.jsx)("div",{className:"dui-l4-subcalls",children:m.map(w=>(0,v.jsx)(lC,{subCall:w,locale:a},w.id))})]}),e.trace.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.output})})]})]}),e.kind==="tool"&&!C&&(0,v.jsxs)("div",{className:"dui-l4-tool",children:[typeof e.trace.durationMs=="number"&&(0,v.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,v.jsx)("span",{className:"dui-pill",children:s?`Duration ${Go(e.trace.durationMs)}`:`\u8017\u65F6 ${Go(e.trace.durationMs)}`})}),e.trace.input&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:Uv(e.trace.input)})})]}),e.trace.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.output})})]})]})]})})})]})}function sf({steps:e,live:a,desiredLiveTitle:t,liveActivityKind:i="thinking",subagentCount:r=0,elapsedSec:o=0,recentAction:n,defaultOpen:l,locale:s,renderMath:c,renderVisualBlock:d,onCitationClick:u}){let[p,f]=(0,ne.useState)(l);(0,ne.useEffect)(()=>{l&&f(!0)},[l]);let b=(0,ne.useMemo)(()=>e.filter(x=>x.kind==="tool").map(x=>x.trace),[e]),y=(0,ne.useMemo)(()=>Rv(b,s),[b,s]),C=(0,ne.useMemo)(()=>ar("thinking",void 0,!1,b,s),[b,s]),h=CL(t||C,a,500),m=e.length>0,g=m&&p;return(0,v.jsxs)("div",{className:"dui-l2-group","data-live":a?"true":void 0,"data-open":g?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l2-toggle",disabled:!m,"aria-expanded":m?g:void 0,onClick:()=>m&&f(x=>!x),children:[(0,v.jsx)("span",{className:"dui-l2-icon-slot","data-live-swap":a&&m?"true":void 0,"aria-hidden":"true",children:a?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l2-icon-live",children:(0,v.jsx)(bd,{activity:i,size:14})}),m&&(0,v.jsx)("span",{className:"dui-l2-icon-hover",children:g?(0,v.jsx)(tl,{size:13}):(0,v.jsx)(Rr,{size:13})})]}):(0,v.jsx)("span",{className:"dui-l2-chevron",children:g?(0,v.jsx)(tl,{size:13}):(0,v.jsx)(Rr,{size:13})})}),(0,v.jsx)("span",{className:"dui-l2-title-wrap",children:a?(0,v.jsx)(il,{active:!0,className:"dui-l2-shimmer",children:h}):(0,v.jsx)("span",{className:"dui-l2-label",children:y})}),a&&r>0&&(0,v.jsx)("span",{className:"dui-pill dui-num","data-tone":"accent",children:s==="en"?`${r} subagents`:`${r} \u4E2A\u5B50\u4EE3\u7406`}),a&&o>0&&(0,v.jsx)("span",{className:"dui-l2-timer dui-num",children:Ov(o)})]}),a&&n&&e.length===0&&(0,v.jsx)("div",{className:"dui-l2-recent",title:n,children:s==="en"?`Recent: ${n}`:`\u6700\u8FD1\u6B65\u9AA4\uFF1A${n}`}),g&&(0,v.jsx)("div",{className:"dui-l3-list",children:e.map(x=>(0,v.jsx)(sC,{step:x,locale:s,renderMath:c,renderVisualBlock:d,onCitationClick:u},x.id))})]})}function Zp({liveActivity:e,elapsedSec:a,locale:t}){let i=Hv(e,[],t),r=Math.max(0,Number(e?.activeSubagents)||0),o=e?.recentActions&&e.recentActions.length>0?e.recentActions[e.recentActions.length-1]:void 0;return(0,v.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,v.jsx)(sf,{steps:[],live:!0,desiredLiveTitle:i.label,liveActivityKind:i.activityKind,subagentCount:i.showSubagentPill?r:0,elapsedSec:a,recentAction:o,defaultOpen:!1,locale:t})})}function dC({turn:e,locale:a,foldCompletedTurns:t,collapsedReplyMode:i,timelineAutoCollapse:r,liveActivity:o,elapsedSec:n,renderMath:l,renderVisualBlock:s,onCitationClick:c}){let[d,u]=(0,ne.useState)(()=>e.streaming||!t);(0,ne.useEffect)(()=>{e.streaming?u(!0):u(!t)},[t,e.streaming]);let p=e.workSteps.length>0,f=(0,ne.useMemo)(()=>{if(!e.streaming)return null;let h=[],m=null;for(let x of e.workSteps)x.kind==="tool"&&(rC(x.trace)?m=x.trace:h.push(x.trace));if(m){let x=oC(m,h,a);return{label:x.label,activityKind:x.activityKind,showSubagentPill:!1}}let g=[];for(let x of h){if(x.subCalls&&x.subCalls.length>0)for(let w of x.subCalls)g.push(w.name);g.push(x.name)}return Hv(o,g,a)},[e.streaming,e.workSteps,o,a]),b=(0,ne.useMemo)(()=>wL({durationMs:e.durationMs,error:e.error,locale:a}),[e.durationMs,e.error,a]),y=Math.max(0,Number(o?.activeSubagents)||0),C=!d&&!e.streaming&&i==="all"?e.workSteps.filter(h=>h.kind==="thought"):[];return(0,v.jsxs)("div",{className:"dui-ai-turn","data-streaming":e.streaming?"true":void 0,children:[e.streaming?(0,v.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,v.jsx)(sf,{steps:e.workSteps,live:!0,desiredLiveTitle:f?.label,liveActivityKind:f?.activityKind??"thinking",subagentCount:f?.showSubagentPill?y:0,elapsedSec:n,defaultOpen:!t,locale:a,renderMath:l,renderVisualBlock:s,onCitationClick:c})}):p?(0,v.jsxs)("div",{className:"dui-l1-turn-process","data-open":d?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l1-toggle","aria-expanded":d,onClick:()=>u(h=>!h),children:[(0,v.jsx)("span",{className:"dui-l1-label dui-num",children:b}),(0,v.jsx)("span",{className:"dui-l1-chevron","aria-hidden":"true",children:d?(0,v.jsx)(tl,{size:13}):(0,v.jsx)(Rr,{size:13})})]}),d&&(0,v.jsx)("div",{className:"dui-l1-body",children:(0,v.jsx)(sf,{steps:e.workSteps,live:!1,defaultOpen:!0,locale:a,renderMath:l,renderVisualBlock:s,onCitationClick:c})})]}):null,C.map(h=>(0,v.jsx)("div",{className:"dui-step-thought-inline",children:(0,v.jsx)(Br,{text:h.text,locale:a,renderMath:l,renderVisualBlock:s,onCitationClick:c})},h.id)),e.timeline!==void 0&&e.timeline!==null&&(0,v.jsx)(Sd,{timeline:e.timeline,running:e.streaming,locale:a,collapsible:!0,autoCollapseOnComplete:r,defaultCollapsed:r&&!e.streaming,suppressEmptyWorkingPill:!0}),e.finalText.trim().length>0&&(0,v.jsx)("div",{className:"dui-turn-final",children:(0,v.jsx)(Br,{text:e.finalText,locale:a,streaming:e.streaming,renderMath:l,renderVisualBlock:s,onCitationClick:c})}),e.finalVisuals.length>0&&(0,v.jsx)("div",{className:"dui-turn-visuals",children:e.finalVisuals.map((h,m)=>s?(0,v.jsx)("div",{className:"dui-md-visual",children:s(h,m)},m):(0,v.jsx)(Br,{text:`\`\`\`${h.kind==="dsh-ui"?"dsh-ui":`visual-${h.kind}`}
${h.content}
\`\`\``,locale:a,streaming:e.streaming},m))}),e.error&&(0,v.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:e.error})]})}function qv({mode:e,locale:a="zh",compactMode:t=!1,className:i,stepDisplayMode:r="concise",foldCompletedTurns:o,collapsedReplyMode:n="final-only",timelineAutoCollapse:l=!0,showHeader:s,threadTitle:c,scopeLabel:d,sessions:u,activeSessionId:p,onSelectSession:f,onNewSession:b,onDeleteSession:y,onRenameSession:C,onTogglePinSession:h,historyScopeFilters:m,activeHistoryScopeFilter:g,onHistoryScopeFilterChange:x,headerActions:w,messages:I,emptyTitle:A,emptyDescription:T,emptyState:q,quickPrompts:_,renderMath:K,renderVisualBlock:G,onCitationClick:se,appName:B,initialPrompt:W,lastAssistantText:Z,fallbackNarrative:oe,liveActivity:$,timeline:D,customTimelineNode:H,approvalNode:N,askNode:S,isCompleted:k=!1,launching:U=!1,onLaunchBuiltApp:Y,onOpenAppDetail:P,completionTitle:z,completionDescription:Q,isRunning:ee=!1,queuedCount:me=0,elapsedSec:Ie=0,lastError:ta=null,notice:V=null,contextChips:ue,onRemoveContextChip:F,onAddContextChip:L,enableSelectionQuote:O,showComposer:X=!0,inputValue:re,defaultInputValue:Oe="",onInputChange:na,onSend:Ne,onStop:Ft,supportSteerQueue:Si=!0,sending:Fr=!1,stopping:Te=!1,placeholder:He,showVoice:ka=!0,voiceProps:Ja,showModelSelector:we=!1,model:ht,modelCatalog:et,loadModelCatalog:ri,onModelChange:Or,modelDisabled:xl=!1,showAddButton:te,addButtonLabel:Fa,onAddClick:Hr,composerLeading:M0,composerTrailing:T0,triggers:E0,triggerPlacement:B0="above"}){let bl=e??(Array.isArray(I)?"chat":"build"),R0=o!==void 0?o:r!=="detailed",oi=O!==void 0?O:!!(X||L),[Ur,Dd]=(0,ne.useState)(!1),[Cf,kf]=(0,ne.useState)(null),[Md,Td]=(0,ne.useState)(!1),[Ot,Ed]=(0,ne.useState)([]),[pa,mt]=(0,ne.useState)(null),vl=(0,ne.useRef)(null),qr=(0,ne.useRef)(null),If=(0,ne.useRef)(null),Li=(0,ne.useRef)(null),yl=(0,ne.useRef)(null),wl=(0,ne.useRef)(null),Bd=(0,ne.useRef)(null),Af=(0,ne.useRef)(!1),Rd=(0,ne.useRef)(!1),Df=(0,ne.useRef)(0),Pd=(0,ne.useRef)({scrollTop:0,scrollLeft:0,winY:0,winX:0}),Nd=(0,ne.useCallback)((j=!1)=>{let pe=qr.current;pe&&(j&&typeof pe.scrollTo=="function"?pe.scrollTo({top:pe.scrollHeight,behavior:"smooth"}):pe.scrollTop=pe.scrollHeight,Td(!1))},[]);(0,ne.useEffect)(()=>{let j=!!S;j&&!Af.current&&window.requestAnimationFrame(()=>Nd(!1)),Af.current=j},[S,Nd]);let Qo=Array.isArray(I)&&I.length>0,Ko=(0,ne.useMemo)(()=>Qo?iC(I):[],[Qo,I]),P0=(0,ne.useMemo)(()=>{if(Qo&&I){let j=I[I.length-1];return`${I.length}:${j?.id??""}:${j?.text.length??0}:${j?.tools?.length??0}:${ee}:${k}`}return`${(Z??"").length}:${ee}:${k}`},[Qo,I,Z,ee,k]);(0,ne.useEffect)(()=>{Md||window.requestAnimationFrame(()=>{let j=qr.current;j&&(j.scrollTop=j.scrollHeight)})},[P0,Md]);let zd=(0,ne.useCallback)(()=>{if(typeof window>"u")return;let j=wl.current;if(!j)return;let pe=j.getBoundingClientRect(),fe=XL({triggerRect:{left:pe.left,right:pe.right,top:pe.top,bottom:pe.bottom},viewportWidth:window.innerWidth,viewportHeight:window.innerHeight});kf({position:"fixed",top:`${fe.top}px`,left:`${fe.left}px`,width:`${fe.width}px`,maxHeight:`${fe.maxHeight}px`})},[]);(0,ne.useLayoutEffect)(()=>{if(!Ur){kf(null);return}zd();let j=()=>zd();return window.addEventListener("resize",j),window.addEventListener("scroll",j,!0),()=>{window.removeEventListener("resize",j),window.removeEventListener("scroll",j,!0)}},[Ur,zd]),(0,ne.useEffect)(()=>{if(!Ur)return;let j=pe=>{let fe=pe.target;wl.current&&fe&&wl.current.contains(fe)||Bd.current&&fe&&Bd.current.contains(fe)||Dd(!1)};return document.addEventListener("mousedown",j),()=>{document.removeEventListener("mousedown",j)}},[Ur]);let N0=()=>{let j=qr.current;if(!j)return;let pe=j.scrollHeight-j.scrollTop-j.clientHeight;if(Td(pe>72),pa){let fe=Pd.current;(Math.abs(j.scrollTop-fe.scrollTop)>=ud||Math.abs(j.scrollLeft-fe.scrollLeft)>=ud)&&mt(null)}},Fd=(0,ne.useCallback)(()=>{if(!oi)return;let j=YL(If.current),pe=vl.current;if(!j||!pe){mt(null);return}let fe=pe.getBoundingClientRect(),ga=Li.current?.offsetWidth||(a==="en"?190:176),at=Li.current?.offsetHeight||34,Ze=yv({selectionRect:j.rect,containerRect:{left:fe.left,top:fe.top,right:fe.right,bottom:fe.bottom,width:fe.width,height:fe.height},viewportWidth:typeof window<"u"?window.innerWidth:fe.width,viewportHeight:typeof window<"u"?window.innerHeight:fe.height,popoverWidth:ga,popoverHeight:at});Pd.current={scrollTop:qr.current?.scrollTop??0,scrollLeft:qr.current?.scrollLeft??0,winY:typeof window<"u"?window.scrollY:0,winX:typeof window<"u"?window.scrollX:0},mt({text:j.text,source:j.source,selectionRect:j.rect,left:Ze.left,top:Ze.top,placement:Ze.placement})},[a,oi]);(0,ne.useEffect)(()=>{oi||mt(null)},[oi]),(0,ne.useEffect)(()=>{if(!oi)return;let j=()=>{Rd.current&&(Rd.current=!1,window.requestAnimationFrame(()=>{Fd()}))};return document.addEventListener("mouseup",j),()=>{document.removeEventListener("mouseup",j)}},[Fd,oi]),(0,ne.useEffect)(()=>{if(!pa||!Li.current||!vl.current)return;let j=Li.current.offsetWidth,pe=Li.current.offsetHeight;if(j<=0||pe<=0)return;let fe=vl.current.getBoundingClientRect(),ga=yv({selectionRect:pa.selectionRect,containerRect:{left:fe.left,top:fe.top,right:fe.right,bottom:fe.bottom,width:fe.width,height:fe.height},viewportWidth:typeof window<"u"?window.innerWidth:fe.width,viewportHeight:typeof window<"u"?window.innerHeight:fe.height,popoverWidth:j,popoverHeight:pe});(Math.abs(ga.left-pa.left)>1||Math.abs(ga.top-pa.top)>1||ga.placement!==pa.placement)&&mt(at=>at?{...at,left:ga.left,top:ga.top,placement:ga.placement}:null)},[pa]),(0,ne.useEffect)(()=>{if(!pa)return;let j=Ze=>{Li.current&&Li.current.contains(Ze.target)||mt(null)},pe=Ze=>{Ze.key==="Escape"&&mt(null)},fe=()=>{let Ze=typeof window<"u"?window.getSelection?.():null;(!Ze||Ze.isCollapsed||Ze.toString().trim().length<xd)&&mt(null)},ga=()=>{let Ze=Pd.current;(Math.abs(window.scrollY-Ze.winY)>=ud||Math.abs(window.scrollX-Ze.winX)>=ud)&&mt(null)},at=()=>{mt(null)};return document.addEventListener("mousedown",j),document.addEventListener("keydown",pe),document.addEventListener("selectionchange",fe),window.addEventListener("scroll",ga,{passive:!0}),window.addEventListener("resize",at),()=>{document.removeEventListener("mousedown",j),document.removeEventListener("keydown",pe),document.removeEventListener("selectionchange",fe),window.removeEventListener("scroll",ga),window.removeEventListener("resize",at)}},[pa]);let Mf=(0,ne.useCallback)(()=>{let j=()=>{let pe=yl.current;if(!pe||pe.disabled)return;pe.focus();let fe=pe.value.length;try{pe.setSelectionRange(fe,fe)}catch{}};j(),typeof window<"u"&&typeof window.requestAnimationFrame=="function"&&window.requestAnimationFrame(()=>{yl.current&&typeof document<"u"&&document.activeElement!==yl.current&&j()})},[]),z0=(0,ne.useCallback)(()=>{if(!pa)return;let j=pa.text;mt(null),$L(j)},[pa]),F0=(0,ne.useCallback)(()=>{if(!pa)return;let j=Date.now();Df.current+=1;let pe=KL(pa.text,{source:pa.source,locale:a,now:j});if(mt(null),typeof window<"u")try{window.getSelection?.()?.removeAllRanges()}catch{}pe&&(L?L(pe):Ed(fe=>{if(fe.some(at=>at.preview===pe.preview))return fe;let ga=fe.some(at=>at.id===pe.id)?`${pe.id}-${Df.current}`:pe.id;return[...fe,ga===pe.id?pe:{...pe,id:ga}]}),Mf())},[Mf,a,L,pa]),O0=(0,ne.useMemo)(()=>Ot.length===0?ue:!ue||ue.length===0?Ot:[...ue,...Ot],[ue,Ot]),H0=(0,ne.useCallback)(j=>{if(Ot.some(pe=>pe.id===j)){Ed(pe=>pe.filter(fe=>fe.id!==j));return}F?.(j)},[Ot,F]),U0=s!==void 0?s:!!(c||d||u&&u.length>0||b||f||w),q0=(0,ne.useMemo)(()=>u?.find(j=>j.id===p||j.active),[u,p]),Zo=(0,ne.useMemo)(()=>u?u.filter(j=>!!j.running).length:0,[u]),_r=(0,ne.useMemo)(()=>u?u.filter(j=>!!j.unread).length:0,[u]),_0=bl==="build"?B||(a==="en"?"Build session":"\u6784\u5EFA\u4F1A\u8BDD"):a==="en"?"New conversation":"\u65B0\u5BF9\u8BDD",Tf=hd(c||q0?.title||"",_0),Od=ee&&!S&&!N,Ef=Tr(Z??"",{unwrapUserWrapper:!1}),Bf=W?Tr(W,{unwrapUserWrapper:!0}):"",G0=(0,ne.useCallback)((j,pe)=>{if(Ne){if(Td(!1),!L&&Ot.length>0){let fe=ZL(j,Ot,a);return Ed([]),Ne(fe,pe)}return Ne(j,pe)}},[Ot,a,L,Ne]),Hd=Ko.length>0?Ko[Ko.length-1]:null,V0=Hd!==null&&Hd.kind==="assistant-turn"&&Hd.streaming,Rf=()=>!k||!Y?null:(0,v.jsx)("div",{className:"dui-tray",children:(0,v.jsxs)("div",{className:"dui-tray-inner dui-completion-inner",children:[(0,v.jsxs)("div",{className:"dui-completion-left",children:[(0,v.jsx)("span",{className:"dui-completion-icon","aria-hidden":"true",children:(0,v.jsx)(Pr,{size:15})}),(0,v.jsxs)("div",{className:"dui-completion-copy",children:[(0,v.jsx)("h2",{className:"dui-completion-title",children:z||B||(a==="en"?"Ready to launch":"\u6784\u5EFA\u5B8C\u6210")}),(0,v.jsx)("p",{className:"dui-completion-desc",children:Q||(a==="en"?"Your app is built and ready to open.":"\u5E94\u7528\u5DF2\u5B8C\u6210\u6784\u5EFA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002")})]})]}),(0,v.jsxs)("div",{className:"dui-completion-actions",children:[(0,v.jsxs)("button",{type:"button",className:"dui-btn dui-btn-primary",disabled:U,onClick:Y,children:[(0,v.jsx)(AS,{size:11}),(0,v.jsx)("span",{children:U?a==="en"?"Opening\u2026":"\u6B63\u5728\u6253\u5F00\u2026":a==="en"?"Open app":"\u7ACB\u5373\u6253\u5F00"})]}),P&&(0,v.jsx)("button",{type:"button",className:"dui-btn dui-btn-subtle",onClick:P,children:a==="en"?"Details":"\u67E5\u770B\u8BE6\u60C5"})]})]})}),Ud=()=>H||(D!=null?(0,v.jsx)(Sd,{timeline:D,running:ee,locale:a,collapsible:l,autoCollapseOnComplete:l,defaultCollapsed:l&&!ee,suppressEmptyWorkingPill:!0}):null);return(0,v.jsxs)("div",{className:["dui-root","dui-agent-view",t?"dui-agent-view-compact":"",i||""].filter(Boolean).join(" "),"data-mode":bl,children:[U0&&(0,v.jsxs)("header",{className:"dui-agent-header",children:[(0,v.jsxs)("div",{className:"dui-agent-header-left",children:[(0,v.jsx)("span",{className:"dui-agent-thread-title",title:Tf,children:Tf}),d&&(0,v.jsx)("span",{className:"dui-pill dui-scope-pill",title:d,children:d})]}),(0,v.jsxs)("div",{className:"dui-agent-header-right",children:[w,(u!==void 0||f)&&(0,v.jsxs)("div",{ref:wl,className:"dui-history-anchor",children:[(0,v.jsxs)("button",{type:"button",className:"dui-btn dui-btn-sm dui-btn-ghost dui-history-trigger","data-has-running":Zo>0?"true":void 0,"data-has-unread":_r>0?"true":void 0,"aria-haspopup":"dialog","aria-expanded":Ur,onClick:()=>Dd(j=>!j),children:[(0,v.jsx)(kS,{size:13}),(0,v.jsx)("span",{children:a==="en"?"History":"\u5386\u53F2\u5BF9\u8BDD"}),Zo>0&&(0,v.jsxs)("span",{className:"dui-history-live-badge dui-num",children:[(0,v.jsx)(Bt,{size:10}),(0,v.jsx)("span",{children:a==="en"?`${Zo} running`:`${Zo} \u8FD0\u884C\u4E2D`})]}),_r>0&&(0,v.jsxs)("span",{className:"dui-history-unread-badge dui-num","aria-label":a==="en"?`${_r} unread`:`${_r} \u6761\u672A\u8BFB`,children:[(0,v.jsx)("span",{className:"dui-history-unread-dot","aria-hidden":"true"}),(0,v.jsx)("span",{children:_r})]}),Zo===0&&_r===0&&u&&u.length>0&&(0,v.jsx)("span",{className:"dui-history-count dui-num",children:u.length}),(0,v.jsx)(Rr,{size:11})]}),Ur&&(()=>{let j=(0,v.jsx)("div",{ref:Bd,className:Cf?"dui-root dui-history-drawer dui-history-drawer-portaled":"dui-history-drawer",style:Cf??void 0,children:(0,v.jsx)(_L,{sessions:u??[],activeSessionId:p,locale:a,scopeFilters:m,activeScopeFilter:g,onScopeFilterChange:x,onSelectSession:f,onNewSession:b,onDeleteSession:y,onRenameSession:C,onTogglePinSession:h,onClose:()=>Dd(!1)})});return typeof document<"u"&&document.body?(0,Lv.createPortal)(j,document.body):j})()]}),b&&(0,v.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-sm","aria-label":a==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",title:a==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",onClick:b,children:(0,v.jsx)(gd,{size:14})})]})]}),(0,v.jsxs)("div",{ref:vl,className:"dui-stream-stage",children:[(0,v.jsx)("div",{ref:qr,className:"dui-stream-scroll",onScroll:N0,children:(0,v.jsxs)("div",{ref:If,className:"dui-stream",onMouseDown:oi?()=>{Rd.current=!0}:void 0,onKeyUp:oi?j=>{(j.shiftKey||j.key==="a"||j.key==="A")&&window.requestAnimationFrame(()=>Fd())}:void 0,children:[ta&&(0,v.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:ta}),V&&(0,v.jsx)("p",{className:"dui-notice","data-kind":V.kind,role:V.kind==="error"?"alert":"status",children:V.text}),Qo?(0,v.jsxs)("div",{className:"dui-chat-messages",children:[Ko.map((j,pe)=>{if(j.kind==="user"){let ga=j.message.attachments,at=!!(ga&&ga.length>0);return(0,v.jsx)("div",{className:"dui-user-row",children:(0,v.jsxs)("div",{className:"dui-user-bubble",children:[at&&ga&&(0,v.jsx)("div",{className:"dui-user-attachments",role:"list","aria-label":a==="en"?"Message attachments":"\u6D88\u606F\u9644\u4EF6",children:ga.map(Ze=>(0,v.jsxs)("span",{className:"dui-user-attachment-chip","data-kind":Ze.kind||"text",role:"listitem",title:Ze.preview||Ze.label,children:[Ze.imageUrl?(0,v.jsx)("img",{className:"dui-context-chip-thumb",src:Ze.imageUrl,alt:""}):Ze.kind==="image"||Ze.kind==="region"?(0,v.jsx)(kv,{size:11,className:"dui-context-chip-icon"}):(0,v.jsx)(yd,{size:11,className:"dui-context-chip-icon"}),(0,v.jsx)("span",{className:"dui-context-chip-label",children:Ze.label}),Ze.meta&&(0,v.jsx)("span",{className:"dui-context-chip-meta dui-num",children:Ze.meta})]},Ze.id))}),j.text&&(0,v.jsx)("div",{className:"dui-user-bubble-text",children:j.text})]})},j.id)}if(j.kind==="system")return(0,v.jsx)("div",{className:"dui-system-note",role:"note",children:j.text},j.id);let fe=pe===Ko.length-1;return(0,v.jsx)(dC,{turn:j,locale:a,foldCompletedTurns:R0,collapsedReplyMode:n,timelineAutoCollapse:l,liveActivity:fe?$:void 0,elapsedSec:fe?Ie:void 0,renderMath:K,renderVisualBlock:G,onCitationClick:se},j.id)}),Od&&!V0&&(0,v.jsx)(Zp,{liveActivity:$,elapsedSec:Ie,locale:a}),N,S||(0,v.jsxs)(v.Fragment,{children:[Ud(),Rf()]})]}):bl==="build"?(0,v.jsxs)(v.Fragment,{children:[Bf&&(0,v.jsx)("div",{className:"dui-user-row",children:(0,v.jsx)("div",{className:"dui-user-bubble",children:(0,v.jsx)("div",{className:"dui-user-bubble-text",children:Bf})})}),(0,v.jsxs)("div",{className:"dui-ai-block",children:[Od&&(0,v.jsx)(Zp,{liveActivity:$,elapsedSec:Ie,locale:a}),N,S||(0,v.jsxs)(v.Fragment,{children:[Ud(),Ef?(0,v.jsx)("div",{className:"dui-latest-text",role:"region","aria-label":a==="en"?"Latest reply":"\u6700\u65B0\u56DE\u590D",children:(0,v.jsx)(Br,{text:Ef,locale:a,streaming:ee,renderMath:K,renderVisualBlock:G,onCitationClick:se})}):oe?(0,v.jsx)("p",{className:"dui-ai-prose",children:oe}):null,Rf()]})]})]}):ee?(0,v.jsxs)("div",{className:"dui-chat-messages",children:[Od&&(0,v.jsx)(Zp,{liveActivity:$,elapsedSec:Ie,locale:a}),Ud(),N,S]}):q||(0,v.jsxs)("div",{className:"dui-chat-empty",children:[(0,v.jsx)("span",{className:"dui-chat-empty-badge","aria-hidden":"true",children:(0,v.jsx)(uf,{size:16})}),(0,v.jsx)("p",{className:"dui-chat-empty-title",children:A||(a==="en"?"Ask anything":"\u5F00\u59CB\u5BF9\u8BDD")}),T&&(0,v.jsx)("p",{className:"dui-chat-empty-desc",children:T}),_&&_.length>0&&Ne&&(0,v.jsx)("div",{className:"dui-quick-prompts",children:_.map(j=>(0,v.jsx)("button",{type:"button",className:"dui-quick-prompt-btn",onClick:()=>void Ne(j.prompt),children:j.label},j.id))})]})]})}),oi&&pa&&(0,v.jsxs)("div",{ref:Li,className:"dui-selection-popover",role:"toolbar","aria-label":a==="en"?"Selection actions":"\u5212\u8BCD\u64CD\u4F5C","data-placement":pa.placement,style:{left:`${pa.left}px`,top:`${pa.top}px`},onMouseDown:j=>j.preventDefault(),children:[(0,v.jsxs)("button",{type:"button",className:"dui-selection-popover-btn dui-selection-popover-btn-primary","data-action":"quote","aria-label":a==="en"?"Add to chat":"\u6DFB\u52A0\u5230\u5BF9\u8BDD",onClick:F0,children:[(0,v.jsx)(gd,{size:12}),(0,v.jsx)("span",{children:a==="en"?"Add to chat":"\u6DFB\u52A0\u5230\u5BF9\u8BDD"})]}),(0,v.jsx)("span",{className:"dui-selection-popover-sep","aria-hidden":"true"}),(0,v.jsxs)("button",{type:"button",className:"dui-selection-popover-btn","data-action":"copy","aria-label":a==="en"?"Copy":"\u590D\u5236",onClick:z0,children:[(0,v.jsx)(vd,{size:12}),(0,v.jsx)("span",{children:a==="en"?"Copy":"\u590D\u5236"})]})]}),Md&&(0,v.jsxs)("button",{type:"button",className:"dui-scroll-bottom-btn","aria-label":a==="en"?"Scroll to bottom":"\u56DE\u5230\u5E95\u90E8",onClick:()=>Nd(!0),children:[(0,v.jsx)(LS,{size:12}),(0,v.jsx)("span",{children:a==="en"?"Latest":"\u56DE\u5230\u5E95\u90E8"})]})]}),X&&(0,v.jsx)("div",{className:"dui-composer-dock",children:(0,v.jsx)("div",{className:"dui-composer-anchor",children:(0,v.jsx)(uL,{inputRef:yl,value:re,defaultValue:Oe,onChange:na,placeholder:He||(bl==="build"?a==="en"?"Add follow-up instructions\u2026":"\u8865\u5145\u8981\u6C42\u6216\u8C03\u6574\u65B9\u5411\u2026":a==="en"?"Ask a question\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),isRunning:ee,queuedCount:me,supportSteerQueue:Si,submitting:Fr,stopping:Te,onSend:G0,onStop:Ft,contextChips:O0,onRemoveContextChip:F||Ot.length>0?H0:void 0,onAddContextChip:L,triggers:E0,triggerPlacement:B0,showAddButton:te,addButtonLabel:Fa,onAddClick:Hr,leftSlot:M0,trailingExtra:T0,showVoice:ka,voiceProps:Ja,showModelSelector:we,model:ht,modelCatalog:et,loadModelCatalog:ri,onModelChange:Or,modelDisabled:xl,locale:a})})})]})}var y0=le(ia(),1);var Wv={panel:"APP \u4E2D\u5FC3",title:"APP \u4E2D\u5FC3",modeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",modeOrdinary:"\u666E\u901A\u7528\u6237",modeProfessional:"\u4E13\u4E1A\u7528\u6237",modeOrdinaryHint:"\u4E0D\u60F3\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeProfessionalHint:"\u6211\u9700\u8981\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeSwitchedOrdinary:"\u5DF2\u5207\u6362\u4E3A\u666E\u901A\u7528\u6237\u6A21\u5F0F\u3002",modeSwitchedProfessional:"\u5DF2\u5207\u6362\u4E3A\u4E13\u4E1A\u7528\u6237\u6A21\u5F0F\u3002",modeSaveError:"\u65E0\u6CD5\u4FDD\u5B58\u6A21\u5F0F\u3002\u672C\u6B21\u9009\u62E9\u53EA\u5728\u5F53\u524D\u7A97\u53E3\u6709\u6548\u3002",onboardingTitle:"\u6B22\u8FCE\u4F7F\u7528 APP \u4E2D\u5FC3",onboardingSubtitle:"\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\uFF0C\u4E4B\u540E\u968F\u65F6\u53EF\u5728\u8BBE\u7F6E\u4E2D\u5FC3\u8C03\u6574\u3002",onboardingUpdateBadge:"\u65B0\u7248\u5F15\u5BFC",onboardingStep1Label:"\u534F\u4F5C\u6A21\u5F0F",onboardingStep2Label:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",onboardingStepProgress:"\u7B2C {step} / {total} \u6B65",onboardingStep1Title:"\u9009\u62E9\u521B\u5EFA\u534F\u4F5C\u65B9\u5F0F",onboardingStep1Subtitle:"\u51B3\u5B9A\u65B0\u5EFA\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u5BF9\u9F50\u6280\u672F\u7EC6\u8282\u3002",onboardingStep2Title:"\u914D\u7F6E\u589E\u5F3A\u63D2\u4EF6\u7684\u4F5C\u7528\u8303\u56F4",onboardingStep2Subtitle:"APP \u4E2D\u5FC3\u5185\u7F6E\u4E86 Better PTC \u4E0E Better Ask \u4E24\u9879\u53EF\u914D\u7F6E\u8303\u56F4\u7684\u589E\u5F3A\u63D2\u4EF6\uFF0C\u5E76\u968F\u5305\u96C6\u6210\u5B98\u65B9 GenUI \u53EF\u89C6\u5316\u6E32\u67D3\u7EC4\u4EF6\u3002\u4FEE\u6539\u540E\u5373\u65F6\u751F\u6548\uFF0C\u65E0\u9700\u91CD\u542F\u3002",onboardingOrdinaryDescription:"\u4E0D\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF0C\u81EA\u52A8\u9009\u597D\u6846\u67B6\u4E0E\u4F9D\u8D56\uFF0C\u7528\u754C\u9762\u8349\u56FE\u786E\u8BA4\u540E\u76F4\u63A5\u6253\u5305\u3002",onboardingProfessionalDescription:"\u5148\u8BF4\u660E\u67B6\u6784\u3001\u6280\u672F\u6808\u9009\u62E9\u3001\u80FD\u529B\u6743\u9650\u4E0E\u53D6\u820D\uFF0C\u786E\u8BA4\u540E\u518D\u52A8\u624B\u6784\u5EFA\u3002",onboardingNext:"\u4E0B\u4E00\u6B65",onboardingPrev:"\u4E0A\u4E00\u6B65",onboardingFinish:"\u5B8C\u6210\u5E76\u5F00\u59CB",onboardingSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",onboardingCancelReturn:"\u8FD4\u56DE\u8BBE\u7F6E",onboardingSaveError:"\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",scopeAppCenterOnly:"\u4EC5 APP \u4E2D\u5FC3\u4F1A\u8BDD",scopeAllSessions:"\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",pluginScopePtcTitle:"Better PTC\uFF08\u7B49\u5F85\u671F\u95F4\u6682\u505C\u8BA1\u65F6\uFF09",pluginScopePtcDesc:"\u5728\u7B49\u5F85\u4F60\u56DE\u7B54\u95EE\u9898\u6216\u5BA1\u67E5\u65B9\u6848\u671F\u95F4\u81EA\u52A8\u6682\u505C PTC 60 \u79D2\u5012\u8BA1\u65F6\uFF0C\u907F\u514D\u957F\u4EFB\u52A1\u88AB\u610F\u5916\u8D85\u65F6\u4E2D\u65AD\u3002",pluginScopePtcStandardLabel:"\u666E\u901A PTC",pluginScopePtcStandardStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcStandardStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 60s \u8017\u5C3D",pluginScopePtcStandardResult:"\u8D85\u65F6\u4E2D\u65AD",pluginScopePtcBetterLabel:"Better PTC",pluginScopePtcBetterStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcBetterStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6",pluginScopePtcBetterResult:"\u6062\u590D\u5E76\u5B8C\u6210",pluginScopeAskTitle:"Better Ask\uFF08\u53EF\u89C6\u5316\u8349\u56FE\u63D0\u95EE\uFF09",pluginScopeAskDesc:"\u652F\u6301\u4EA4\u4E92\u5F0F\u754C\u9762\u8349\u56FE\u9884\u89C8\u3001\u5E76\u6392\u65B9\u6848\u5BF9\u6BD4\u4E0E\u66F4\u6E05\u6670\u7684\u63D0\u95EE\u5361\u7247\uFF0C\u70B9\u51FB\u4E0B\u65B9\u6807\u7B7E\u53EF\u76F4\u63A5\u4F53\u9A8C\u3002",pluginScopeAskPreviewBadge:"\u53EF\u4EA4\u4E92\u793A\u4F8B",pluginScopeAskPreviewTimer:"\u8BA1\u65F6\u5DF2\u6682\u505C",pluginScopeAskPreviewQ:"\u4F60\u66F4\u504F\u597D\u54EA\u79CD\u5DE5\u4F5C\u533A\u5E03\u5C40\uFF1F",pluginScopeAskTabA:"\u65B9\u6848 A \xB7 \u7D27\u51D1\u5206\u680F",pluginScopeAskTabB:"\u65B9\u6848 B \xB7 \u5361\u7247\u7F51\u683C",pluginScopeAskPreviewNoteA:"\u5DE6\u4FA7\u5927\u7EB2\u6811 + \u53F3\u4FA7\u4E13\u6CE8\u7F16\u8F91\u533A",pluginScopeAskPreviewNoteB:"\u53CC\u680F\u6982\u89C8\u5361\u7247 + \u5FEB\u901F\u7B5B\u9009\u9876\u680F",pluginScopeGenuiTitle:"GenUI\uFF08@changfenhuang/dsh-genui\uFF09",pluginScopeGenuiDesc:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E\u5B98\u65B9 GenUI \u6E32\u67D3\u80FD\u529B\uFF0C\u5728\u6240\u6709 DSH \u5BF9\u8BDD\u4E0E\u5185\u7F6E\u5E94\u7528\u4E2D\u652F\u6301\u4EA4\u4E92\u5F0F\u56FE\u8868\u3001Mermaid \u6D41\u7A0B\u56FE\u3001ECharts \u4E0E 3D \u89C6\u56FE\uFF1B\u53EF\u5728 DSH \u539F\u751F\u8BBE\u7F6E\u4E2D\u7BA1\u7406\u3002",pluginScopeGenuiBadge:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E",pluginScopeGenuiTagCharts:"ECharts \u56FE\u8868",pluginScopeGenuiTagMermaid:"Mermaid \u6D41\u7A0B\u56FE",pluginScopeGenuiTag3d:"3D / \u4EA4\u4E92\u89C6\u56FE",pluginScopeSaved:"\u5DF2\u66F4\u65B0\u63D2\u4EF6\u80FD\u529B\u8303\u56F4\uFF0C\u7ACB\u5373\u751F\u6548\u3002",pluginScopeSaveError:"\u66F4\u65B0\u63D2\u4EF6\u8303\u56F4\u5931\u8D25\uFF1A{error}",continue:"\u7EE7\u7EED",searchPlaceholder:"\u641C\u7D22\u5E94\u7528\u2026",searchEmptyTitle:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5E94\u7528",searchEmptyClear:"\u6E05\u7A7A\u641C\u7D22",installApp:"\u5B89\u88C5",installExternalApp:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",newAppShort:"\u65B0\u5EFA",newApp:"\u65B0\u5EFA\u5E94\u7528",settingsTitle:"\u8BBE\u7F6E\u4E2D\u5FC3",back:"\u8FD4\u56DE",backToList:"APP \u4E2D\u5FC3",refresh:"\u5237\u65B0",loadingApps:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026",myAppsSectionHeading:"\u6211\u7684\u5E94\u7528",displayModeLabel:"\u5C55\u793A\u5F62\u6001",displayMode_sidebar:"\u4EC5\u4FA7\u8FB9\u680F",displayMode_app:"\u4EC5\u72EC\u7ACB APP",displayMode_both:"\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",displayMode_floating:"\u60AC\u6D6E\u7A97 / \u5FEB\u6377\u952E",displayModeShort_sidebar:"\u4FA7\u8FB9\u680F",displayModeShort_app:"\u72EC\u7ACB APP",displayModeShort_both:"\u4FA7\u8FB9\u680F \xB7 APP",displayModeShort_floating:"\u60AC\u6D6E\u7A97",displayModeDesc_sidebar:"\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u4E2D\u5373\u5F00\u5373\u7528\uFF0C\u4E0D\u989D\u5916\u5360\u7528\u5E94\u7528\u7A0B\u5E8F\u76EE\u5F55",displayModeDesc_app:"\u6253\u5305\u5B89\u88C5\u5230 ~/Applications\uFF0C\u652F\u6301 Dock\u3001\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",displayModeDesc_both:"\u540C\u65F6\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u5E76\u5B89\u88C5\u72EC\u7ACB macOS \u5E94\u7528\u5305",displayModeDesc_floating:"\u5E38\u9A7B\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u8F7B\u91CF\u5316\u60AC\u6D6E\u7A97\uFF0C\u65E0\u9700\u4E3B\u754C\u9762\u6216\u72EC\u7ACB\u5E94\u7528\u5305",displayModeNoMainViewHint:"\u6B64\u5E94\u7528\u4E3A\u83DC\u5355\u680F/\u60AC\u6D6E\u7A97\u4E13\u7528\u5F62\u6001\uFF0C\u4EC5\u652F\u6301\u4F5C\u4E3A\u72EC\u7ACB APP \u8FD0\u884C\u3002",displayModeFloatingHint:"\u6B64\u5E94\u7528\u4E3A\u5168\u5C40\u60AC\u6D6E\u7A97 / \u5FEB\u6377\u952E\u5F62\u6001\uFF0C\u6309\u5FEB\u6377\u952E\u6216\u70B9\u51FB\u300C\u547C\u51FA\u300D\u5373\u53EF\u968F\u53EB\u968F\u5230\u3002",summonApp:"\u547C\u51FA",summonFloatingApp:"\u547C\u51FA\u60AC\u6D6E\u7A97",summonSuccess:"\u5DF2\u547C\u51FA\u300C{name}\u300D\u60AC\u6D6E\u7A97\u3002",summonError:"\u547C\u51FA\u60AC\u6D6E\u7A97\u5931\u8D25\uFF1A{error}",openInSidebar:"\u4FA7\u8FB9\u680F\u6253\u5F00",openStandaloneApp:"\u72EC\u7ACB APP \u6253\u5F00",openStandaloneShort:"\u72EC\u7ACB\u6253\u5F00",switchToBothAndOpen:"\u4EE5\u72EC\u7ACB APP \u6253\u5F00",switchingToApp:"\u6B63\u5728\u6253\u5305\u72EC\u7ACB APP\u2026",embeddedReload:"\u5237\u65B0\u9875\u9762",embeddedQuickEdit:"\u5FEB\u6377\u4FEE\u6539",embeddedQuickEditDrawerTitle:"\u5FEB\u6377\u4FEE\u6539\u8FDB\u5C55",embeddedQuickEditResizeHandle:"\u62D6\u62FD\u8C03\u6574\u5FEB\u6377\u4FEE\u6539\u62BD\u5C49\u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09",embeddedQuickEditPopout:"\u5728\u6784\u5EFA\u89C6\u56FE\u6253\u5F00",embeddedQuickEditDoneReloaded:"\u4FEE\u6539\u5DF2\u5B8C\u6210\uFF0C\u9875\u9762\u5DF2\u81EA\u52A8\u5237\u65B0\u3002",embeddedFloatingOpen:"\u547C\u51FA\u60AC\u6D6E\u7A97",embeddedFloatingOpened:"\u5DF2\u547C\u51FA\u60AC\u6D6E\u7A97\u3002",embeddedFloatingError:"\u65E0\u6CD5\u547C\u51FA\u60AC\u6D6E\u7A97\uFF1A{error}",embeddedSettings:"\u5E94\u7528\u8BBE\u7F6E",embeddedUnavailableTitle:"\u5E94\u7528\u89C6\u56FE\u6682\u4E0D\u53EF\u7528",embeddedUnavailableDesc:"\u672C\u5730\u5E95\u5EA7\u6865\u63A5\u5C1A\u672A\u5C31\u7EEA\u6216\u8BE5\u5E94\u7528\u7F3A\u5C11\u4E3B\u9875\u9762\u5165\u53E3\u3002",embeddedOpenTroubleshoot:"\u524D\u5F80\u81EA\u52A8\u6392\u969C",builtinSectionHeading:"\u5185\u7F6E\u63A8\u8350\u5E94\u7528",builtinSectionSubtitle:"\u5F00\u7BB1\u5373\u7528\uFF0C\u4E00\u952E\u56FA\u5B9A\u5230 DSH \u5DE6\u4FA7\u680F\u6216\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",builtinInstalledBadge:"\u5DF2\u5B89\u88C5",builtinUpdateBadge:"\u53EF\u66F4\u65B0",builtinInstallNow:"\u4E00\u952E\u5B89\u88C5",builtinInstallShort:"\u5B89\u88C5",builtinInstalling:"\u5B89\u88C5\u4E2D\u2026",builtinInstallModalTitle:"\u9009\u62E9\u5B89\u88C5\u65B9\u5F0F",builtinInstallModalSubtitle:"\u9009\u62E9\u300C{name}\u300D\u5728 DSH \u4E2D\u7684\u5C55\u793A\u5F62\u6001\uFF0C\u5B89\u88C5\u540E\u968F\u65F6\u53EF\u5728\u7F16\u8F91\u4E2D\u4FEE\u6539\u3002",builtinInstallModeSidebarTitle:"\u4EC5\u4FA7\u8FB9\u680F\uFF08\u63A8\u8350\uFF09",builtinInstallModeSidebarDesc:"\u878D\u5165 DSH \u5DE6\u4FA7\u680F\uFF0C\u5373\u88C5\u5373\u7528",builtinInstallModeBothTitle:"\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",builtinInstallModeBothDesc:"\u4FA7\u680F\u5373\u5F00\uFF0C\u540C\u65F6\u5B89\u88C5\u5230 ~/Applications",builtinInstallModeAppTitle:"\u4EC5\u72EC\u7ACB APP",builtinInstallModeAppDesc:"\u4EC5\u6253\u5305\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",builtinInstallConfirmAction:"\u786E\u8BA4\u5B89\u88C5",builtinUpdateNow:"\u66F4\u65B0\u81F3 v{version}",builtinUpdating:"\u66F4\u65B0\u4E2D\u2026",builtinInstallSuccess:"\u5DF2\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u300C{name}\u300D\u3002",builtinUpdateSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3\u6700\u65B0\u7248\u672C\u3002",builtinInstallError:"\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u5931\u8D25\uFF1A{error}",builtinPreviewKnowledgeBadge:"\u6587\u6863 \xB7 \u77E5\u8BC6\u5E93",builtinPreviewKnowledgeExport:"DOCX / PPTX",builtinPreviewPaperBadge:"PDF \xB7 arXiv",builtinPreviewPaperAsk:"AI \u7CBE\u8BFB",builtinPreviewLiveIslandBadge:"3 \u9879\u8FD0\u884C\u4E2D",builtinPreviewLiveIslandCmd:"\u5411 DSH \u53D1\u9001\u5FEB\u6377\u6307\u4EE4\u2026",builtinPreviewSnapAction1:"\u5165\u968F\u8BB0",builtinPreviewSnapAction2:"\u98DE\u4E66\u4EFB\u52A1",builtinPreviewSnapPrompt:"\u4E00\u53E5\u8BDD\u5904\u7406\u622A\u56FE\u2026",builtinPreviewFlowSchedule:"\u6BCF\u65E5 09:00",builtinPreviewFlowCua:"CUA \u8FD0\u884C\u4E2D",builtinPreviewFlowSave:"\u5F52\u6863",builtinPreviewRehearsalSlide:"\u7B2C 4 \u9875",installModalTitle:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",installTabGithub:"GitHub",installTabNpm:"npm",installTabArchive:"\u538B\u7F29\u5305",installTabLocal:"\u672C\u5730\u8DEF\u5F84",installGithubPlaceholder:"owner/repo \u6216 https://github.com/owner/repo",installGithubRefLabel:"\u5206\u652F / \u6807\u7B7E\uFF08\u53EF\u9009\uFF09",installGithubRefPlaceholder:"\u5982 main \u6216 v1.0.0",installGithubSubpathLabel:"\u5B50\u76EE\u5F55\uFF08\u53EF\u9009\uFF09",installGithubSubpathPlaceholder:"\u5982 apps/my-tool",installNpmPlaceholder:"\u5305\u540D\u6216\u5305\u540D@\u7248\u672C\uFF0C\u5982 @org/dsh-tool@latest",installArchivePlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u672C\u5730 .zip / .tar.gz / .tgz \u6587\u4EF6\u8DEF\u5F84",installLocalPlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u5305\u542B app.json \u7684\u672C\u5730\u6587\u4EF6\u5939\u8DEF\u5F84",installBrowseFile:"\u9009\u62E9\u6587\u4EF6\u2026",installBrowseFolder:"\u9009\u62E9\u6587\u4EF6\u5939\u2026",installInspectAction:"\u89E3\u6790\u5E76\u9884\u89C8",installInspecting:"\u6B63\u5728\u89E3\u6790\u6765\u6E90\u2026",installInspectError:"\u89E3\u6790\u6765\u6E90\u5931\u8D25\uFF1A{error}",installLocationRequired:"\u8BF7\u5148\u8F93\u5165\u6216\u9009\u62E9\u5B89\u88C5\u6765\u6E90\u8DEF\u5F84\u3002",installCandidatesTitle:"\u68C0\u6D4B\u5230\u591A\u4E2A\u5E94\u7528\uFF0C\u8BF7\u9009\u62E9\u8981\u5B89\u88C5\u7684\u4E00\u9879",installCustomNameLabel:"\u81EA\u5B9A\u4E49\u5E94\u7528\u540D\u79F0\uFF08\u53EF\u9009\uFF09",installCustomNamePlaceholder:"\u7559\u7A7A\u5219\u4F7F\u7528\u9ED8\u8BA4\u540D\u79F0",installOverwriteLabel:"\u5DF2\u5B58\u5728\u540C ID \u5E94\u7528\uFF0C\u8986\u76D6\u66F4\u65B0\u5B89\u88C5",installConfirmAction:"\u786E\u8BA4\u5B89\u88C5",installConfirming:"\u6B63\u5728\u5B89\u88C5\u2026",installConfirmError:"\u5B89\u88C5\u5931\u8D25\uFF1A{error}",installSuccessTitle:"\u5DF2\u5B89\u88C5\u300C{name}\u300D",installSuccessDesc:"\u5E94\u7528\u5DF2\u5C31\u7EEA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002",installOpenNow:"\u7ACB\u5373\u6253\u5F00",installBackToSource:"\u66F4\u6362\u6765\u6E90",installSourceKind_github:"GitHub",installSourceKind_npm:"npm",installSourceKind_archive:"\u538B\u7F29\u5305",installSourceKind_local:"\u672C\u5730\u76EE\u5F55",installSourceKind_builtin:"\u5185\u7F6E\u5E94\u7528",installSourceKind_created:"\u672C\u5730\u521B\u5EFA",editAppAction:"\u7F16\u8F91",editModalTitle:"\u7F16\u8F91\u5E94\u7528\u4FE1\u606F",editNameLabel:"\u5E94\u7528\u540D\u79F0",editNamePlaceholder:"\u8F93\u5165\u5E94\u7528\u663E\u793A\u540D\u79F0",editDescLabel:"\u5E94\u7528\u7B80\u4ECB",editDescPlaceholder:"\u7B80\u77ED\u63CF\u8FF0\u8FD9\u4E2A\u5E94\u7528\u7684\u7528\u9014\u2026",editIconLabel:"\u5E94\u7528\u56FE\u6807",editIconTabTemplate:"\u5185\u7F6E\u56FE\u6807\u6A21\u677F",editIconTabUpload:"\u4E0A\u4F20\u672C\u5730\u56FE\u7247",editIconUploadAction:"\u9009\u62E9 SVG / PNG \u56FE\u7247",editIconUploadHint:"\u652F\u6301 SVG\u3001PNG\u3001WebP\uFF08\u6700\u5927 2 MB\uFF09\uFF0C\u5EFA\u8BAE\u65B9\u5F62\u56FE\u6807",editIconTooLarge:"\u56FE\u6807\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 2 MB\u3002",editIconInvalidType:"\u4EC5\u652F\u6301 SVG\u3001PNG\u3001JPEG \u6216 WebP \u683C\u5F0F\u56FE\u7247\u3002",editIconReset:"\u6062\u590D\u539F\u56FE\u6807",editSaveAction:"\u4FDD\u5B58\u66F4\u6539",editSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",editSaveSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u5E94\u7528\u4FE1\u606F\u3002",editSaveError:"\u4FDD\u5B58\u5E94\u7528\u4FE1\u606F\u5931\u8D25\uFF1A{error}",editNameRequired:"\u5E94\u7528\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A\u3002",checkUpdateAction:"\u68C0\u67E5\u66F4\u65B0",checkingUpdate:"\u68C0\u67E5\u4E2D\u2026",updateNowAction:"\u7ACB\u5373\u66F4\u65B0",updatingApp:"\u6B63\u5728\u66F4\u65B0\u2026",updateAvailableNotice:"\u53D1\u73B0\u65B0\u7248\u672C v{latest}\uFF08\u5F53\u524D v{current}\uFF09",updateUpToDateNotice:"\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08v{current}\uFF09\u3002",updateSuccessNotice:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3 v{version}\u3002",updateErrorNotice:"\u66F4\u65B0\u5931\u8D25\uFF1A{error}",emptyStudioHeading:"\u60F3\u7ED9\u4F60\u7684 Mac \u505A\u4E2A\u4EC0\u4E48\u5C0F\u5E94\u7528\uFF1F",emptyStudioSubtitle:"\u8BF4\u51FA\u4F60\u7684\u60F3\u6CD5\uFF0C\u5148\u770B\u754C\u9762\u8349\u56FE\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",emptyStudioPlaceholder:"\u4F8B\u5982\uFF1A\u6309 \u2325 Space \u5524\u51FA\u4E00\u4E2A\u684C\u9762\u5C0F\u6D6E\u7A97\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5E2E\u6211\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\u5E76\u8BFB\u51FA\u6765\u2026",emptyStudioSubmit:"\u5F00\u59CB\u8BBE\u8BA1",emptyStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",starterSectionHeading:"\u6216\u8005\u76F4\u63A5\u4ECE\u4E00\u4E2A\u5E38\u89C1\u5F62\u6001\u5F00\u59CB",starterUseAction:"\u7528\u6B64\u7075\u611F \u2192",starterVoiceName:"\u968F\u8EAB\u542C\u8BB0",starterVoiceForm:"\u60AC\u6D6E\u7A97 \xB7 \u2325Space",starterVoiceDesc:"\u6309\u4F4F\u5FEB\u6377\u952E\u968F\u65F6\u53E3\u8FF0\u63D0\u95EE\uFF0C\u81EA\u52A8\u8BFB\u51FA\u56DE\u7B54\u5E76\u6574\u7406\u8981\u70B9",starterVoicePrompt:"\u505A\u4E00\u4E2A\u6309 \u2325 Space \u5524\u51FA\u7684\u684C\u9762\u60AC\u6D6E\u7A97\u5E94\u7528\u300C\u968F\u8EAB\u542C\u8BB0\u300D\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5411 DSH \u63D0\u95EE\u6216\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\uFF0C\u5E76\u81EA\u52A8\u7528\u8BED\u97F3\u8BFB\u51FA\u56DE\u7B54\u4E0E\u6574\u7406\u8981\u70B9",starterVoicePreviewHint:"\u5E2E\u6211\u603B\u7ED3\u521A\u624D\u526A\u8D34\u677F\u2026",starterMorningName:"\u6668\u95F4\u64AD\u62A5",starterMorningForm:"\u83DC\u5355\u680F \xB7 \u6BCF\u65E5 09:00",starterMorningDesc:"\u6BCF\u5929 09:00 \u81EA\u52A8\u6C47\u603B\u65E5\u5386\u4E0E\u5F85\u529E\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5373\u53EF\u8FFD\u95EE",starterMorningPrompt:"\u505A\u4E00\u4E2A\u5E38\u9A7B\u83DC\u5355\u680F\u7684\u5E94\u7528\u300C\u6668\u95F4\u64AD\u62A5\u300D\uFF0C\u6BCF\u5929 09:00 \u5B9A\u65F6\u6C47\u603B\u4ECA\u65E5\u91CD\u70B9\u4E0E\u5F85\u529E\uFF0C\u652F\u6301\u4E00\u952E\u8BED\u97F3\u64AD\u62A5\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5F39\u7A97\u53EF\u76F4\u63A5\u7EE7\u7EED\u8FFD\u95EE",starterMorningPreviewTitle:"\u4ECA\u65E5 3 \u9879\u91CD\u70B9",starterMorningPreviewPlay:"\u25B6 \u64AD\u62A5",starterTidyName:"\u684C\u9762\u7406\u8D27\u5458",starterTidyForm:"\u72EC\u7ACB\u7A97\u53E3",starterTidyDesc:"\u4E00\u952E\u8BC6\u522B\u4E0B\u8F7D\u4E0E\u622A\u56FE\u76EE\u5F55\uFF0C\u81EA\u52A8\u91CD\u547D\u540D\u5F52\u6863\u5E76\u53D1\u7CFB\u7EDF\u901A\u77E5",starterTidyPrompt:"\u505A\u4E00\u4E2A\u72EC\u7ACB\u7A97\u53E3\u5E94\u7528\u300C\u684C\u9762\u7406\u8D27\u5458\u300D\uFF0C\u4E00\u952E\u626B\u63CF\u4E0B\u8F7D\u548C\u622A\u56FE\u6587\u4EF6\u5939\uFF0C\u81EA\u52A8\u5206\u7C7B\u91CD\u547D\u540D\u5E76\u5F52\u6863\u6574\u7406\uFF0C\u5B8C\u6210\u540E\u53D1\u9001 macOS \u7CFB\u7EDF\u901A\u77E5",starterTidyPreviewStatus:"\u5DF2\u5F52\u6863 14 \u9879",starterPomoName:"\u9759\u9ED8\u756A\u8304",starterPomoForm:"\u83DC\u5355\u680F\u8BA1\u65F6\u5668",starterPomoDesc:"\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u8BA1\u65F6\u5668\uFF0C\u652F\u6301\u5FEB\u6377\u952E\u5F00\u5173\u4E0E\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPrompt:"\u505A\u4E00\u4E2A\u4E0D\u9700\u8981\u8054\u7F51\u6216 AI \u7684\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u756A\u8304\u949F\u300C\u9759\u9ED8\u756A\u8304\u300D\uFF0C\u652F\u6301\u5168\u5C40\u5FEB\u6377\u952E\u5F00\u59CB/\u6682\u505C\u300125 \u5206\u949F\u4E13\u6CE8\u5012\u8BA1\u65F6\u4E0E\u6BCF\u65E5\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPreviewCaption:"\u4E13\u6CE8\u4E2D \xB7 \u65E0\u9700 AI",activeBuildRunning:"\u6B63\u5728\u6784\u5EFA\u4E2D",activeBuildPhaseThinking:"\u6B63\u5728\u6784\u601D\u65B9\u6848",activeBuildPhaseTool:"\u6B63\u5728\u7F16\u5199\u4E0E\u9A8C\u8BC1",activeBuildPhaseSubagent:"\u540E\u53F0\u5E76\u884C\u6784\u5EFA\u4E2D",activeBuildPhaseQuestion:"\u7B49\u5F85\u4F60\u7684\u786E\u8BA4",activeBuildPhaseApproval:"\u7B49\u5F85\u4F60\u7684\u5BA1\u6279",activeBuildReturn:"\u8FD4\u56DE\u6784\u5EFA\u89C6\u56FE \u2192",formFactor_window:"\u72EC\u7ACB\u7A97\u53E3",formFactor_floating:"\u60AC\u6D6E\u7A97",formFactor_tray:"\u83DC\u5355\u680F",openApp:"\u6253\u5F00",focusApp:"\u5207\u5230\u524D\u53F0",openingApp:"\u6B63\u5728\u6253\u5F00\u2026",quitApp:"\u9000\u51FA",quittingApp:"\u6B63\u5728\u9000\u51FA\u2026",quitSuccess:"\u5DF2\u9000\u51FA\u300C{name}\u300D\u3002",quitError:"\u9000\u51FA\u5E94\u7528\u5931\u8D25\uFF1A{error}",runningBadge:"\u8FD0\u884C\u4E2D",chatModify:"\u5BF9\u8BDD\u4FEE\u6539",continueChatModify:"\u7EE7\u7EED\u5BF9\u8BDD\u4FEE\u6539",packagedBadge:"\u5DF2\u5B89\u88C5",draftBadge:"\u8349\u7A3F",noDescription:"\u6682\u65E0\u5E94\u7528\u8BF4\u660E",launchSuccess:"\u5DF2\u6253\u5F00\u300C{name}\u300D\u3002",launchError:"\u6253\u5F00\u5E94\u7528\u5931\u8D25\uFF1A{error}",repackSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5230 {path}\u3002",repackError:"\u91CD\u65B0\u6253\u5305\u5931\u8D25\uFF1A{error}",deleteSuccess:"\u5DF2\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\u3002",deleteError:"\u5378\u8F7D\u5220\u9664\u5931\u8D25\uFF1A{error}",cap_agent:"\u667A\u80FD\u5BF9\u8BDD",cap_stt:"\u8BED\u97F3\u8F93\u5165",cap_tts:"\u8BED\u97F3\u6717\u8BFB",cap_cua:"\u684C\u9762\u64CD\u63A7",cap_schedule:"\u5B9A\u65F6\u8FD0\u884C",cap_mcp:"MCP",cap_skills:"Skills",cap_workspace:"\u5DE5\u4F5C\u533A",approvalBannerTitle:"\u684C\u9762\u64CD\u63A7\u786E\u8BA4",approvalPendingCount:"{count} \u9879\u5F85\u786E\u8BA4",approvalHighRisk:"\u9AD8\u98CE\u9669",approvalFromApp:"\u6765\u81EA {name}",approvalAllowOnce:"\u5141\u8BB8\u672C\u6B21",approvalAllowAlways:"\u59CB\u7EC8\u5141\u8BB8",approvalDeny:"\u62D2\u7EDD",approvalResolved:"\u5DF2\u63D0\u4EA4\u5BA1\u6279\u7ED3\u679C\u3002",approvalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",settingsSectionMode:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",settingsSectionAppModels:"\u5168\u5C40 APP \u6A21\u578B\u4E0E API",settingsSectionPlugins:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",settingsSectionHelper:"\u6743\u9650\u4E0E Helper \u72B6\u6001",settingsSectionHotkeys:"\u5168\u5C40\u5FEB\u6377\u952E",settingsSectionVoice:"\u8BED\u97F3\u4E0E\u6717\u8BFB",settingsSectionStorage:"\u6743\u9650\u4E0E\u672C\u5730\u76EE\u5F55",helperSectionDesc:"\u7531\u5355\u4E00\u5E38\u9A7B Helper App \u7EDF\u4E00\u6258\u7BA1\u7CFB\u7EDF\u9EA6\u514B\u98CE\u3001\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\uFF0C\u7528\u6237\u5E94\u7528\u91CD\u5EFA\u65F6\u65E0\u9700\u91CD\u590D\u6388\u6743\u3002",helperStatusTitle:"DSH App Center Helper",helperStatusRunning:"\u8FD0\u884C\u4E2D \xB7 PID {pid}",helperStatusInstalledStopped:"\u5DF2\u5B89\u88C5 \xB7 \u672A\u8FD0\u884C",helperStatusNotInstalled:"\u672A\u5B89\u88C5",helperMicLabel:"\u9EA6\u514B\u98CE\u6743\u9650",helperScreenRecordingLabel:"\u5C4F\u5E55\u5F55\u5236\u6743\u9650",helperAccessibilityLabel:"\u8F85\u52A9\u529F\u80FD\u6743\u9650",helperPermAuthorized:"\u5DF2\u6388\u6743",helperPermDenied:"\u5DF2\u62D2\u7EDD",helperPermNotDetermined:"\u5F85\u9996\u6B21\u8BF7\u6C42",helperPermUnknown:"\u672A\u77E5",helperPermTrusted:"\u5DF2\u6388\u6743",helperPermUntrusted:"\u672A\u6388\u6743",helperPermGrantBtn:"\u524D\u5F80\u6388\u6743",helperPermOpening:"\u6B63\u5728\u6253\u5F00\u7CFB\u7EDF\u8BBE\u7F6E\u2026",helperPermOpenError:"\u65E0\u6CD5\u6253\u5F00\u7CFB\u7EDF\u8BBE\u7F6E\uFF1A{error}",helperPermMicHint:"\u7528\u4E8E\u60AC\u6D6E\u7A97\u4E0E\u5FEB\u6377\u952E\u8BED\u97F3\u8F93\u5165",helperPermScreenHint:"\u7528\u4E8E\u5FEB\u6377\u952E\u7ACB\u5373\u622A\u5C4F\u4E0E\u6846\u9009\u622A\u5C4F",helperPermAccessibilityHint:"\u7528\u4E8E\u5212\u8BCD\u8BFB\u53D6\u9009\u4E2D\u6587\u672C\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",helperPermAllReadyDesc:"\u9EA6\u514B\u98CE\u3001\u5C4F\u5E55\u5F55\u5236\u4E0E\u8F85\u52A9\u529F\u80FD\u6743\u9650\u5747\u5DF2\u5C31\u7EEA\u3002",helperPermMissingDesc:"\u90E8\u5206\u7CFB\u7EDF\u6743\u9650\u5C1A\u672A\u5F00\u542F\uFF0C\u6309\u9700\u5728\u4E0B\u65B9\u524D\u5F80\u7CFB\u7EDF\u8BBE\u7F6E\u6388\u6743\u5373\u53EF\u3002",helperInstallStartBtn:"\u5B89\u88C5 / \u542F\u52A8 Helper",helperRestartBtn:"\u91CD\u542F Helper",helperInstalling:"\u6B63\u5728\u542F\u52A8\u2026",helperInstallDone:"Helper \u72B6\u6001\u5DF2\u66F4\u65B0\u3002",helperInstallError:"\u542F\u52A8 Helper \u5931\u8D25\uFF1A{error}",helperRefreshBtn:"\u5237\u65B0\u72B6\u6001",helperStatsSummary:"\u5DF2\u6CE8\u518C {hotkeys} \u4E2A\u5FEB\u6377\u952E \xB7 {panels} \u4E2A\u60AC\u6D6E\u7A97",settingsSectionSystemHotkeys:"\u7CFB\u7EDF\u901A\u7528\u5FEB\u6377\u952E",hotkeysSystemSectionDesc:"\u5168\u5C40\u4EFB\u610F\u754C\u9762\u53EF\u7528\uFF0C\u53EF\u8054\u52A8\u622A\u5C4F\u3001\u5212\u8BCD\u3001\u526A\u8D34\u677F\u3001\u76F4\u63A5 AI \u5904\u7406\u3001\u59D4\u6D3E DSH \u4E0E\u6240\u6709\u5DF2\u5B89\u88C5\u5E94\u7528\u3002",settingsSectionAppHotkeys:"\u5E94\u7528\u5FEB\u6377\u952E",hotkeysAppSectionDesc:"\u7ED1\u5B9A\u5230\u5177\u4F53\u5E94\u7528\u7684\u5FEB\u6377\u952E\uFF0C\u5305\u542B\u5E94\u7528\u5185\u7F6E\u5FEB\u6377\u952E\u53CA\u81EA\u5B9A\u4E49\u64CD\u4F5C\u3002",hotkeysSystemEmpty:"\u5C1A\u672A\u521B\u5EFA\u7CFB\u7EDF\u901A\u7528\u5FEB\u6377\u952E\uFF0C\u70B9\u51FB\u4E0B\u65B9\u4E00\u952E\u7528\u81EA\u7136\u8BED\u8A00\u521B\u5EFA\u3002",hotkeysSystemAddBtn:"\u65B0\u5EFA\u7CFB\u7EDF\u5FEB\u6377\u952E",hotkeysAppAddBtn:"\u65B0\u5EFA\u5E94\u7528\u5FEB\u6377\u952E",hotkeysScopeSystemBadge:"\u7CFB\u7EDF\u901A\u7528",hotkeysSectionDesc:"\u6240\u6709\u5E94\u7528\u5171\u4EAB\u7EDF\u4E00\u5FEB\u6377\u952E\u6CE8\u518C\u8868\uFF0C\u51B2\u7A81\u81EA\u52A8\u63D0\u793A\uFF0C\u4FEE\u6539\u540E\u5373\u65F6\u540C\u6B65\u5230 Helper\u3002",hotkeysEmpty:"\u5F53\u524D\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAppEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAction_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysAction_focusApp:"\u6253\u5F00 / \u805A\u7126\u5E94\u7528",hotkeysAction_workflow:"\u667A\u80FD\u7EC4\u5408\u6D41\u7A0B",hotkeysAction_custom:"\u81EA\u5B9A\u4E49\u52A8\u4F5C",hotkeysRecordPrompt:"\u6309\u4E0B\u7EC4\u5408\u952E\u2026",hotkeysRecordClickHint:"\u70B9\u51FB\u5F55\u5236\u5FEB\u6377\u952E\uFF08\u9700\u542B \u2318/\u2325/\u2303\uFF09",hotkeysRecordCancel:"Esc \u53D6\u6D88",hotkeysConflictBadge:"\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysConflictWithBinding:"\u4E0E\u300C{name}\u300D\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysConflictWithSystem:"\u4E0E macOS \u7CFB\u7EDF\u5FEB\u6377\u952E\u51B2\u7A81\uFF08{reason}\uFF09",hotkeysConflictUseSuggested:"\u4F7F\u7528\u63A8\u8350\u7EC4\u5408 ({shortcut})",hotkeysBuiltinBadge:"\u5185\u7F6E",hotkeysResetDefault:"\u6062\u590D\u9ED8\u8BA4",hotkeysTestRun:"\u8BD5\u8FD0\u884C",hotkeysTestRunning:"\u6B63\u5728\u8BD5\u8FD0\u884C\u2026",hotkeysTestTriggered:"\u5DF2\u89E6\u53D1\u8BD5\u8FD0\u884C\u300C{name}\u300D\u3002",hotkeysTestError:"\u8BD5\u8FD0\u884C\u5931\u8D25\uFF1A{error}",hotkeysEdit:"\u7F16\u8F91\u5FEB\u6377\u952E",hotkeysAddForApp:"\u6DFB\u52A0\u5FEB\u6377\u952E",hotkeysRemove:"\u79FB\u9664\u5FEB\u6377\u952E",hotkeysSaved:"\u5DF2\u66F4\u65B0\u5FEB\u6377\u952E\u914D\u7F6E\u3002",hotkeysCreated:"\u5DF2\u521B\u5EFA\u5FEB\u6377\u952E\u300C{name}\u300D\u3002",hotkeysRemoved:"\u5DF2\u79FB\u9664\u5FEB\u6377\u952E\u3002",hotkeysError:"\u66F4\u65B0\u5FEB\u6377\u952E\u5931\u8D25\uFF1A{error}",hotkeysEnableAria:"\u542F\u7528\u6216\u7981\u7528\u5FEB\u6377\u952E",hotkeysDetailSection:"\u5168\u5C40\u5FEB\u6377\u952E",hotkeysComposerTitleAddSystem:"\u65B0\u5EFA\u7CFB\u7EDF\u901A\u7528\u5FEB\u6377\u952E",hotkeysComposerTitleAdd:"\u6DFB\u52A0\u5168\u5C40\u5FEB\u6377\u952E",hotkeysComposerTitleEdit:"\u7F16\u8F91\u5FEB\u6377\u952E",hotkeysComposerTabAi:"\u5BF9\u8BDD\u63CF\u8FF0\u64CD\u4F5C",hotkeysComposerTabManual:"\u624B\u52A8\u914D\u7F6E",hotkeysComposerAppLabel:"\u6240\u5C5E\u5E94\u7528",hotkeysComposerAiLabel:"\u6309\u4E0B\u5FEB\u6377\u952E\u65F6\u505A\u4EC0\u4E48\uFF1F",hotkeysComposerAiPlaceholder:"\u76F4\u63A5\u7528\u4E00\u53E5\u8BDD\u63CF\u8FF0\u60F3\u505A\u7684\u4E8B\uFF0C\u4F8B\u5982\uFF1A\u6846\u9009\u622A\u5C4F\u53D1\u7ED9 AI \u89E3\u7B54\uFF0C\u6216\u5212\u8BCD\u7FFB\u8BD1\u6210\u4E2D\u6587\u2026",hotkeysComposerAiAppPlaceholder:"\u63CF\u8FF0\u6309\u4E0B\u5FEB\u6377\u952E\u8981\u505A\u4EC0\u4E48\uFF0C\u4F8B\u5982\uFF1A\u8BFB\u53D6\u526A\u8D34\u677F\u5E76\u641C\u7D22\u76F8\u5173\u7B14\u8BB0\u2026",hotkeysComposerCreateBtn:"\u521B\u5EFA\u5FEB\u6377\u952E",hotkeysComposerCreating:"AI \u6B63\u5728\u751F\u6210\u65B9\u6848\u2026",hotkeysComposerOrManual:"\u6216\u624B\u52A8\u914D\u7F6E \u2192",hotkeysComposerBackToQuick:"\u2190 \u8FD4\u56DE\u4E00\u53E5\u8BDD\u521B\u5EFA",hotkeysComposerEditAiTitle:"\u4E00\u53E5\u8BDD\u8BA9 AI \u4FEE\u6539\u65B9\u6848",hotkeysComposerEditAiPlaceholder:"\u4F8B\u5982\uFF1A\u6539\u6210\u6846\u9009\u622A\u5C4F\u5E76\u81EA\u52A8\u590D\u5236\u7ED3\u679C\uFF0C\u6216\u6539\u6210\u4EA4\u7ED9 DSH \u6DF1\u5EA6\u6392\u67E5\u2026",hotkeysComposerEditAiApply:"AI \u66F4\u65B0\u65B9\u6848",hotkeysComposerEditAiUpdating:"\u6B63\u5728\u66F4\u65B0\u65B9\u6848\u2026",hotkeysComposerEditAiUpdated:"\u5DF2\u6839\u636E\u6307\u4EE4\u66F4\u65B0\u65B9\u6848\uFF0C\u786E\u8BA4\u65E0\u8BEF\u540E\u70B9\u51FB\u4FDD\u5B58\u3002",hotkeysComposerAdvancedToggle:"\u9AD8\u7EA7\u624B\u52A8\u7F16\u8F91",hotkeysComposerAdvancedHint:"\u624B\u52A8\u8C03\u6574\u540D\u79F0\u3001\u9884\u91C7\u96C6\u8F93\u5165\u6E90\u3001\u52A8\u4F5C\u7C7B\u578B\u4E0E\u6BCF\u4E00\u6B65\u6267\u884C\u53C2\u6570",hotkeysComposerInputsLabel:"\u9884\u91C7\u96C6\u8F93\u5165\uFF08\u53EF\u591A\u9009\uFF0C\u4E0D\u9009\u5219\u7531 AI \u81EA\u52A8\u5224\u65AD\uFF09",hotkeysComposerInputsAutoHint:"\u672A\u52FE\u9009\uFF0CAI \u5C06\u81EA\u52A8\u5224\u65AD\u6240\u9700\u8F93\u5165",hotkeysComposerInputsSelectedCount:"\u5DF2\u9009 {count} \u9879\u8F93\u5165",hotkeysInput_prompt:"\u6D6E\u7A97\u8F93\u5165\u6846",hotkeysInputHint_prompt:"\u6309\u4E0B\u5FEB\u6377\u952E\u5F39\u51FA Spotlight \u8F93\u5165\u6846\u4F9B\u8865\u5145\u95EE\u9898",hotkeysInput_screenshotScreen:"\u7ACB\u5373\u622A\u5C4F",hotkeysInputHint_screenshotScreen:"\u9759\u9ED8\u622A\u53D6\u9F20\u6807\u6240\u5728\u5B8C\u6574\u5C4F\u5E55\u753B\u9762",hotkeysInput_screenshotRegion:"\u6846\u9009\u622A\u5C4F",hotkeysInputHint_screenshotRegion:"\u62C9\u6846\u622A\u53D6\u5C4F\u5E55\u5C40\u90E8\u533A\u57DF\u4F5C\u4E3A\u4E0A\u4E0B\u6587",hotkeysInput_clipboard:"\u8BFB\u526A\u8D34\u677F",hotkeysInputHint_clipboard:"\u81EA\u52A8\u8BFB\u53D6\u5F53\u524D\u526A\u8D34\u677F\u4E2D\u7684\u6587\u672C\u3001\u56FE\u7247\u6216\u6587\u4EF6",hotkeysInput_selection:"\u9009\u4E2D\u6587\u672C",hotkeysInputHint_selection:"\u83B7\u53D6\u5F53\u524D\u805A\u7126\u5E94\u7528\u7684\u5212\u8BCD\u9009\u4E2D\u6587\u672C\uFF08\u4E0D\u7834\u574F\u526A\u8D34\u677F\uFF09",hotkeysInput_voice:"\u7EAF\u8BED\u97F3",hotkeysInputHint_voice:"\u5F39\u51FA\u6D6E\u7A97\u5E76\u7ACB\u5373\u5F00\u59CB\u8BED\u97F3\u5F55\u97F3\u8F6C\u5199",hotkeysInspireSystem1:"\u5212\u8BCD\u7FFB\u8BD1\u6210\u4E2D\u6587",hotkeysInspireSystem2:"\u6846\u9009\u622A\u5C4F\u95EE AI",hotkeysInspireSystem3:"\u622A\u5F53\u524D\u5C4F\u5E55\u4EA4\u7ED9 DSH \u6392\u67E5",hotkeysInspireSystem4:"\u603B\u7ED3\u526A\u8D34\u677F\u8981\u70B9",hotkeysStepKind_aiPrompt:"AI \u5904\u7406",hotkeysStepKind_appCapability:"\u5E94\u7528\u529F\u80FD",hotkeysStepKind_delegateDsh:"\u59D4\u6D3E DSH",hotkeysStepKind_clipboardWrite:"\u5199\u5165\u526A\u8D34\u677F",hotkeysStepKind_openApp:"\u6253\u5F00\u5E94\u7528",hotkeysStepKind_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysStepAddKindLabel:"\u6B65\u9AA4\u7C7B\u578B",hotkeysStepPromptLabel:"\u63D0\u793A\u8BCD\u6A21\u677F",hotkeysStepPromptPlaceholder:`\u4F8B\u5982\uFF1A\u5C06\u4EE5\u4E0B\u5185\u5BB9\u7FFB\u8BD1\u6210\u6D41\u7545\u4E2D\u6587\uFF1A
{{input.selection}}`,hotkeysStepSystemPromptLabel:"\u7CFB\u7EDF\u63D0\u793A\u8BCD\uFF08\u53EF\u9009\uFF09",hotkeysStepSystemPromptPlaceholder:"\u53EF\u9009\u89D2\u8272\u6216\u8F93\u51FA\u683C\u5F0F\u7EA6\u675F\u2026",hotkeysStepRoleLabel:"\u6A21\u578B\u6863\u4F4D",hotkeysStepRolePrimary:"\u4E3B\u6A21\u578B",hotkeysStepRoleAuxiliary:"\u8F85\u52A9\u6A21\u578B\uFF08\u66F4\u5FEB\uFF09",hotkeysStepIncludeImages:"\u9644\u5E26\u622A\u5C4F / \u526A\u8D34\u677F\u56FE\u7247",hotkeysStepShowResult:"\u5728\u6D6E\u7A97\u5C55\u793A\u6D41\u5F0F\u7ED3\u679C",hotkeysStepDelegateTitleLabel:"DSH \u4F1A\u8BDD\u6807\u9898\uFF08\u53EF\u9009\uFF09",hotkeysStepDelegateTitlePlaceholder:"\u4F8B\u5982\uFF1A\u5C4F\u5E55\u5F02\u5E38\u6392\u67E5",hotkeysStepClipboardTextLabel:"\u5199\u5165\u5185\u5BB9\u6A21\u677F",hotkeysStepClipboardTextPlaceholder:"{{prev.text}}",hotkeysStepTargetAppLabel:"\u76EE\u6807\u5E94\u7528",hotkeysStepTemplateHint:"\u53EF\u7528\u53D8\u91CF\uFF1A{{input.text}}\u3001{{input.selection}}\u3001{{input.clipboard}}\u3001{{prev.text}}",hotkeysComposerNeedPrompt:"\u8BF7\u5148\u63CF\u8FF0\u6309\u4E0B\u5FEB\u6377\u952E\u65F6\u60F3\u8981\u505A\u4EC0\u4E48\u3002",hotkeysComposerAiGenerate:"\u751F\u6210\u64CD\u4F5C\u6B65\u9AA4",hotkeysComposerAiGenerating:"\u6B63\u5728\u7F16\u6392\u6B65\u9AA4\u2026",hotkeysComposerAiExamplesLabel:"\u5FEB\u6377\u7075\u611F",hotkeysComposerAiPlanReady:"\u5DF2\u751F\u6210 {count} \u6B65\u6267\u884C\u6D41\u7A0B",hotkeysComposerAiMatchedRule:"\u89C4\u5219\u5339\u914D",hotkeysComposerAiMatchedAi:"AI \u7F16\u6392",hotkeysComposerAiTweakManual:"\u5728\u624B\u52A8\u914D\u7F6E\u4E2D\u8C03\u6574\u53C2\u6570 \u2192",hotkeysComposerAiNoCapsHint:"\u5F53\u524D\u5E94\u7528\u53CA\u5DF2\u5B89\u88C5\u5E94\u7528\u6682\u65E0\u53EF\u7EC4\u5408\u7684\u5F00\u653E\u529F\u80FD\uFF0C\u8BF7\u5207\u6362\u5230\u300C\u624B\u52A8\u914D\u7F6E\u300D\u521B\u5EFA\u6253\u5F00\u5E94\u7528\u6216\u60AC\u6D6E\u7A97\u5FEB\u6377\u952E\u3002",hotkeysComposerAiError:"\u7F16\u6392\u6B65\u9AA4\u5931\u8D25\uFF1A{error}",hotkeysComposerActionTypeLabel:"\u5FEB\u6377\u952E\u52A8\u4F5C",hotkeysComposerWorkflowStepsLabel:"\u6267\u884C\u6B65\u9AA4\uFF08\u6309\u987A\u5E8F\u4F9D\u6B21\u8C03\u7528\uFF09",hotkeysComposerWorkflowAddStep:"\u6DFB\u52A0\u6B65\u9AA4",hotkeysComposerWorkflowPickerPlaceholder:"\u9009\u62E9\u8981\u8C03\u7528\u7684\u5E94\u7528\u529F\u80FD\u2026",hotkeysComposerWorkflowGroupSelf:"\u672C\u5E94\u7528\u529F\u80FD",hotkeysComposerWorkflowGroupOther:"\u5176\u4ED6\u5E94\u7528\u529F\u80FD",hotkeysComposerWorkflowEmpty:"\u6682\u672A\u6DFB\u52A0\u6B65\u9AA4\uFF0C\u8BF7\u4ECE\u4E0A\u65B9\u9009\u62E9\u6B65\u9AA4\u7C7B\u578B\u5E76\u70B9\u51FB\u300C\u6DFB\u52A0\u6B65\u9AA4\u300D\u3002",hotkeysComposerWorkflowInputLabel:"\u8F93\u5165\u53C2\u6570\uFF08JSON\uFF0C\u53EF\u9009\uFF09",hotkeysComposerWorkflowInputPlaceholder:'{"query": "{{prev.title}}"}',hotkeysComposerWorkflowInputHint:"\u652F\u6301\u7528 {{input.text}} / {{prev.xxx}} \u5F15\u7528\u4E0A\u4E00\u6B65\u8F93\u51FA\u5B57\u6BB5",hotkeysComposerWorkflowInputInvalid:"JSON \u683C\u5F0F\u6709\u8BEF\uFF0C\u8BF7\u68C0\u67E5\u62EC\u53F7\u4E0E\u5F15\u53F7\u3002",hotkeysComposerWorkflowStepMoveUp:"\u4E0A\u79FB\u6B65\u9AA4",hotkeysComposerWorkflowStepMoveDown:"\u4E0B\u79FB\u6B65\u9AA4",hotkeysComposerWorkflowStepRemove:"\u79FB\u9664\u6B65\u9AA4",hotkeysComposerNameLabel:"\u5FEB\u6377\u65B9\u5F0F\u540D\u79F0",hotkeysComposerNamePlaceholder:"\u4F8B\u5982\uFF1A\u6846\u9009\u622A\u5C4F\u95EE AI",hotkeysComposerShortcutLabel:"\u5F55\u5165\u5FEB\u6377\u952E",hotkeysComposerShortcutEmpty:"\u70B9\u51FB\u5F55\u5165\u5FEB\u6377\u952E",hotkeysComposerSave:"\u4FDD\u5B58\u4FEE\u6539",hotkeysComposerSaving:"\u4FDD\u5B58\u4E2D\u2026",hotkeysComposerNeedShortcut:"\u8BF7\u5148\u5F55\u5165\u4E00\u4E2A\u5305\u542B \u2318 / \u2325 / \u2303 \u7684\u5FEB\u6377\u952E\u3002",hotkeysComposerNeedSteps:"\u8BF7\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u529F\u80FD\u6B65\u9AA4\uFF0C\u6216\u9009\u62E9\u5176\u4ED6\u52A8\u4F5C\u7C7B\u578B\u3002",hotkeysComposerNeedApp:"\u8BF7\u5148\u9009\u62E9\u6240\u5C5E\u5E94\u7528\u3002",hotkeysComposerExampleSingle:"\u6267\u884C\u300C{action}\u300D",hotkeysComposerExampleChain:"\u5148{first}\uFF0C\u518D{second}",settingsAppModelsHint:"\u6240\u6709\u5185\u7F6E\u4E0E\u81EA\u5EFA\u5E94\u7528\u5171\u7528\u6B64\u6A21\u578B\u4E0E\u5E76\u53D1\u914D\u7F6E\uFF0C\u5E38\u89C4\u7FFB\u8BD1\u3001\u603B\u7ED3\u4E0E\u95EE\u7B54\u8D70\u65E0\u4F1A\u8BDD\u76F4\u8FDE\uFF0C\u4E0D\u6C61\u67D3\u4F1A\u8BDD\u5217\u8868",settingsLlmConcurrencyTitle:"\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyDesc:"\u6240\u6709 APP \u7684\u76F4\u8FDE LLM API \u8BF7\u6C42\u5171\u4EAB\u6B64\u5E76\u53D1\u4E0A\u9650\uFF081\u2013100\uFF0C\u9ED8\u8BA4 20\uFF09\uFF0C\u8D85\u51FA\u90E8\u5206\u81EA\u52A8\u6392\u961F",settingsLlmConcurrencyReset:"\u6062\u590D\u9ED8\u8BA4 (20)",settingsLlmConcurrencyQueueStatus:"\u5F53\u524D\u8FD0\u884C {active} \xB7 \u6392\u961F {queued}",settingsLlmConcurrencySaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570\u4E3A {value}\u3002",settingsLlmConcurrencySaveError:"\u66F4\u65B0\u5E76\u53D1\u4E0A\u9650\u5931\u8D25\uFF1A{error}",settingsLlmConcurrencyDecrease:"\u51CF\u5C11\u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyIncrease:"\u589E\u52A0\u6700\u5927\u5E76\u53D1\u6570",settingsPrimaryModelTitle:"\u4E3B\u6A21\u578B\uFF08\u6DF1\u5EA6\u95EE\u7B54\u4E0E\u62A5\u544A\u751F\u6210\uFF09",settingsPrimaryModelDesc:"\u7528\u4E8E\u6DF1\u5EA6\u95EE\u7B54\u3001\u8BBA\u6587\u5BFC\u8BFB\u3001Word/PPT \u62A5\u544A\u64B0\u5199\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 High",settingsAuxiliaryModelTitle:"\u8F85\u52A9\u6A21\u578B\uFF08\u7FFB\u8BD1\u3001\u6458\u8981\u4E0E\u5F52\u7C7B\uFF09",settingsAuxiliaryModelDesc:"\u7528\u4E8E\u9010\u9875\u7FFB\u8BD1\u3001\u7F51\u9875\u63D0\u70BC\u3001\u81EA\u52A8\u6807\u7B7E\u7B49\u8F7B\u91CF\u9AD8\u9891\u4EFB\u52A1\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 Low",settingsModelReset:"\u6062\u590D\u9ED8\u8BA4",settingsModelDefaultTag:"\u9ED8\u8BA4",settingsModelSaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u914D\u7F6E\u3002",settingsModelResetDone:"\u5DF2\u6062\u590D\u4E3A\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\u3002",settingsModelSaveError:"\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u5931\u8D25\uFF1A{error}",settingsReopenOnboardingTitle:"\u5F00\u59CB\u6307\u5F15\u4E0E\u529F\u80FD\u4ECB\u7ECD",settingsReopenOnboardingDesc:"\u91CD\u65B0\u6253\u5F00\u53EF\u89C6\u5316\u5F15\u5BFC\uFF0C\u67E5\u770B\u534F\u4F5C\u6A21\u5F0F\u4E0E\u589E\u5F3A\u63D2\u4EF6\u8BF4\u660E",settingsReopenOnboardingBtn:"\u91CD\u65B0\u6253\u5F00\u5F00\u59CB\u6307\u5F15",settingsSttTitle:"\u8BED\u97F3\u8F93\u5165\uFF08\u6309\u4F4F\u8BF4\u8BDD\uFF09",settingsTtsTitle:"\u8BED\u97F3\u6717\u8BFB\uFF08TTS\uFF09",settingsVoiceRemote:"\u5F53\u524D\u4F7F\u7528\u8FDC\u7AEF API \xB7 {provider}",settingsVoiceLocal:"\u5F53\u524D\u4F7F\u7528\u672C\u5730\u63D0\u4F9B\u5546 \xB7 {provider}",settingsVoiceUnavailable:"\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u670D\u52A1",settingsVoiceReady:"\u5DF2\u5C31\u7EEA",settingsVoiceNotReady:"\u672A\u5C31\u7EEA",settingsSyncVoice:"\u68C0\u6D4B\u5E76\u5207\u6362\u8FDC\u7AEF API",settingsSyncingVoice:"\u68C0\u6D4B\u4E2D\u2026",settingsSyncVoiceDone:"\u5DF2\u5237\u65B0\u8BED\u97F3\u4E0E\u6717\u8BFB\u670D\u52A1\u914D\u7F6E\u3002",settingsSyncVoiceError:"\u5237\u65B0\u8BED\u97F3\u914D\u7F6E\u5931\u8D25\uFF1A{error}",settingsCuaPolicyTitle:"\u684C\u9762\u64CD\u63A7 (CUA) \u9ED8\u8BA4\u7B56\u7565",settingsCuaPolicyDesc:"\u5F53\u72EC\u7ACB\u5E94\u7528\u8BF7\u6C42\u63A7\u5236\u5C4F\u5E55\u6216\u952E\u9F20\u65F6\u7684\u9ED8\u8BA4\u5904\u7406\u65B9\u5F0F",settingsCuaAsk:"\u6BCF\u6B21\u8BE2\u95EE",settingsCuaDeny:"\u59CB\u7EC8\u62D2\u7EDD",settingsCuaSaved:"\u5DF2\u66F4\u65B0\u684C\u9762\u64CD\u63A7\u9ED8\u8BA4\u7B56\u7565\u3002",settingsBridgeTitle:"\u7CFB\u7EDF\u5065\u5EB7\u4E0E\u81EA\u52A8\u6392\u969C",settingsBridgeReady:"\u8FD0\u884C\u6B63\u5E38",settingsBridgeOffline:"\u9700\u8981\u6392\u969C",settingsOpenTroubleshoot:"\u81EA\u52A8\u6392\u969C \u2192",settingsAppsDirTitle:"\u5E94\u7528\u6E90\u7801\u76EE\u5F55",settingsApplicationsDirTitle:"\u5E94\u7528\u5B89\u88C5\u76EE\u5F55",settingsOpenInFinder:"\u5728 Finder \u6253\u5F00",settingsOpenFinderError:"\u65E0\u6CD5\u5728 Finder \u6253\u5F00\uFF1A{error}",troubleshootTitle:"\u81EA\u52A8\u6392\u969C",troubleshootChecking:"\u6B63\u5728\u68C0\u6D4B\u7CFB\u7EDF\u4E0E\u5E95\u5EA7\u72B6\u6001\u2026",troubleshootRecheck:"\u91CD\u65B0\u68C0\u6D4B",troubleshootAutoFixAll:"\u4E00\u952E\u81EA\u52A8\u4FEE\u590D",troubleshootFixing:"\u6B63\u5728\u4FEE\u590D\u2026",troubleshootFixOne:"\u4FEE\u590D",troubleshootFixDone:"\u5DF2\u5B8C\u6210\u81EA\u52A8\u4FEE\u590D\u5E76\u91CD\u65B0\u68C0\u6D4B\u3002",troubleshootNothingToFix:"\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u9879\u5747\u5DF2\u6B63\u5E38\u3002",troubleshootError:"\u6392\u969C\u6267\u884C\u5931\u8D25\uFF1A{error}",troubleshootIncomingTitle:"\u6765\u81EA\u72EC\u7ACB\u5E94\u7528\u7684\u6392\u969C\u8BF7\u6C42",troubleshootOverallOk:"\u5E95\u5EA7\u4E0E\u5168\u90E8\u670D\u52A1\u8FD0\u884C\u6B63\u5E38",troubleshootOverallAttention:"\u68C0\u6D4B\u5230\u4EE5\u4E0B\u9879\u76EE\u9700\u8981\u5904\u7406",troubleshootShowDetails:"\u67E5\u770B\u6280\u672F\u8BE6\u60C5",troubleshootHideDetails:"\u6536\u8D77\u6280\u672F\u8BE6\u60C5",troubleshootStatusOk:"\u6B63\u5E38",troubleshootStatusWarn:"\u5F85\u4F18\u5316",troubleshootStatusError:"\u5F02\u5E38",troubleshootAllGoodHint:"\u73B0\u5728\u53EF\u4EE5\u76F4\u63A5\u56DE\u5230\u72EC\u7ACB\u5E94\u7528\u7EE7\u7EED\u4F7F\u7528\uFF0C\u5E95\u5EA7\u4F1A\u81EA\u52A8\u4FDD\u6301\u9759\u9ED8\u8FDE\u63A5\u3002",moreActions:"\u66F4\u591A",repackApp:"\u4EC5\u91CD\u65B0\u6253\u5305",repackingApp:"\u6253\u5305\u4E2D\u2026",repackAndRelaunch:"\u91CD\u88C5\u5E76\u91CD\u542F",repackingAndRelaunching:"\u6B63\u5728\u91CD\u88C5\u2026",repackRelaunchSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5E76\u91CD\u542F\u300C{name}\u300D\u3002",revealSourceInFinder:"\u5728 Finder \u663E\u793A\u6E90\u7801",revealBundleInFinder:"\u5728 Finder \u663E\u793A\u5E94\u7528",uninstallApp:"\u5378\u8F7D\u5220\u9664",uninstallConfirmTitle:"\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\uFF1F",uninstallConfirmBody:"\u5C06\u4ECE ~/Applications \u79FB\u9664\u5E94\u7528\u5305\uFF0C\u5E76\u53EF\u540C\u65F6\u5220\u9664\u672C\u5730\u6E90\u7801\u76EE\u5F55\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002",uninstallRemoveFiles:"\u540C\u65F6\u5220\u9664\u672C\u5730\u9879\u76EE\u76EE\u5F55\uFF08\u4E0D\u53EF\u6062\u590D\uFF09",cancel:"\u53D6\u6D88",confirmDelete:"\u5378\u8F7D\u5E76\u5220\u9664",deleting:"\u6B63\u5728\u79FB\u9664\u2026",dialogClose:"\u5173\u95ED",sessionsTitle:"\u5BF9\u8BDD\u8BB0\u5F55",sessionsTabBuild:"\u6784\u5EFA\u4E0E\u8FED\u4EE3",sessionsTabRuntime:"\u8FD0\u884C\u8BB0\u5F55",sessionsEmptyBuild:"\u6682\u65E0\u6784\u5EFA\u6216\u8FED\u4EE3\u8BB0\u5F55\u3002",sessionsEmptyRuntime:"\u8BE5\u5E94\u7528\u5C1A\u672A\u4EA7\u751F\u8FD0\u884C\u8BB0\u5F55\u3002",sessionUntitled:"\u672A\u547D\u540D\u4F1A\u8BDD",sessionRunning:"\u8FDB\u884C\u4E2D",returnToBuildView:"\u56DE\u5230\u6784\u5EFA\u89C6\u56FE",openRawSession:"\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD",studioTitle:"\u65B0\u5EFA\u5E94\u7528",studioHeaderSubtitle:"\u5148\u7528\u8349\u56FE\u786E\u8BA4\uFF0C\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",iterateTitle:"\u5BF9\u8BDD\u4FEE\u6539",iterateHeaderSubtitle:"\u5148\u8BF4\u660E\u4FEE\u6539\u76EE\u6807\uFF0C\u6D89\u53CA\u754C\u9762\u6539\u52A8\u65F6\u518D\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioHeading:"\u60F3\u5BF9\u300C{name}\u300D\u505A\u4EC0\u4E48\u4FEE\u6539\uFF1F",iterateStudioSubtitle:"\u5148\u544A\u8BC9\u6211\u4F60\u60F3\u6539\u4EC0\u4E48\uFF0C\u9700\u8981\u8C03\u6574\u754C\u9762\u65F6\u4F1A\u5148\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioPlaceholder:"\u4F8B\u5982\uFF1A\u8C03\u6574\u6D6E\u7A97\u5E03\u5C40\u3001\u65B0\u589E\u4E00\u4E2A\u5FEB\u6377\u952E\u3001\u4FEE\u590D\u67D0\u4E2A\u6309\u94AE\u4EA4\u4E92\u6216\u8865\u5145\u65B0\u529F\u80FD\u2026",iterateStudioSubmit:"\u5F00\u59CB\u4FEE\u6539",iterateStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",iterateStartError:"\u542F\u52A8\u4FEE\u6539\u5931\u8D25\uFF1A{error}",studioStartError:"\u542F\u52A8\u521B\u5EFA\u5931\u8D25\uFF1A{error}",studioDraftFallback:"\u65B0\u5EFA\u5E94\u7528",studioStatusWorking:"\u6784\u5EFA\u4E2D",studioStatusWaitingAsk:"\u5F85\u786E\u8BA4",studioStatusWaitingApproval:"\u7B49\u5F85\u5BA1\u6279",studioStatusCompleted:"\u5DF2\u5B8C\u6210",studioStatusIdle:"\u5DF2\u6682\u505C",studioStatusError:"\u9700\u5904\u7406",studioAppDetail:"\u5E94\u7528\u8BE6\u60C5",studioViewFullSession:"\u5B8C\u6574\u4F1A\u8BDD",studioAiName:"APP \u4E2D\u5FC3",studioNarrativeWorking:"\u6B63\u5728\u4E3A\u4F60\u89C4\u5212\u5E76\u6784\u5EFA\u8FD9\u4E2A macOS \u5E94\u7528\uFF0C\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u7B7E\u540D\u5E76\u88C5\u8FDB\u300C\u5E94\u7528\u7A0B\u5E8F\u300D\u3002",studioNarrativeAsk:"\u8BF7\u5148\u786E\u8BA4\u4E0B\u9762\u7684\u754C\u9762\u4E0E\u4EA4\u4E92\u65B9\u6848\uFF0C\u9009\u597D\u540E\u6211\u5C06\u7EE7\u7EED\u5B9E\u73B0\u5E76\u6253\u5305\u3002",studioNarrativeApproval:"\u6784\u5EFA\u8FC7\u7A0B\u89E6\u53D1\u4E86\u4E00\u9879\u9700\u8981\u4F60\u786E\u8BA4\u7684\u64CD\u4F5C\uFF0C\u8BF7\u5BA1\u6279\u540E\u7EE7\u7EED\u3002",studioNarrativeDone:"\u5DF2\u6784\u5EFA\u5E76\u7B7E\u540D\u5B8C\u6210\uFF0C\u968F\u65F6\u53EF\u4EE5\u6253\u5F00\u4F53\u9A8C\u6216\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u8C03\u6574\u3002",studioNarrativeIdle:"\u5F53\u524D\u6784\u5EFA\u5DF2\u6682\u505C\uFF0C\u4F60\u53EF\u4EE5\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\u6216\u5FAE\u8C03\u8981\u6C42\u3002",studioWorkingInline:"\u6B63\u5728\u8BBE\u8BA1\u4E0E\u6784\u5EFA\u2026",sessionApprovalBadge:"\u9700\u8981\u4F60\u7684\u5BA1\u6279",sessionApprovalFallbackReason:"\u6784\u5EFA\u52A9\u624B\u8BF7\u6C42\u6267\u884C\u8BE5\u64CD\u4F5C\uFF0C\u786E\u8BA4\u540E\u5C06\u7EE7\u7EED\u63A8\u8FDB\u3002",sessionApprovalAllowOnce:"\u5141\u8BB8\u672C\u6B21",sessionApprovalReject:"\u62D2\u7EDD",sessionApprovalResolving:"\u63D0\u4EA4\u4E2D\u2026",sessionApprovalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",sessionApprovalRemoteNotice:"\u5F53\u524D\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85\u5BA1\u6279\uFF0C\u8BF7\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u786E\u8BA4",sessionApprovalGoApprove:"\u524D\u5F80\u5BA1\u6279 \u2192",activityThinking:"\u6B63\u5728\u601D\u8003\u5E76\u89C4\u5212\u4E0B\u4E00\u6B65\u2026",activityWriteFile:"\u6B63\u5728\u7F16\u5199 {detail}",activityWriteFallback:"\u6B63\u5728\u7F16\u5199\u5E94\u7528\u4EE3\u7801\u2026",activityReadFile:"\u6B63\u5728\u67E5\u9605 {detail}",activityReadFallback:"\u6B63\u5728\u67E5\u9605\u9879\u76EE\u6587\u4EF6\u2026",activityRunBash:"\u6B63\u5728\u6267\u884C\u547D\u4EE4 {detail}",activityRunBashFallback:"\u6B63\u5728\u6267\u884C\u7EC8\u7AEF\u547D\u4EE4\u2026",activityWebSearch:"\u6B63\u5728\u68C0\u7D22\u8D44\u6599\u2026",activityWebSearchDetail:"\u6B63\u5728\u68C0\u7D22 {detail}",activityRunCode:"\u6B63\u5728\u6267\u884C\u6784\u5EFA\u811A\u672C\u2026",activityRunCodeDetail:"\u6B63\u5728\u6267\u884C {detail}",activitySubagent:"\u6B63\u5728\u534F\u8C03\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsRunning:"\u6B63\u5728\u5E76\u884C\u8FD0\u884C {count} \u4E2A\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsPill:"{count} \u4E2A\u5B50\u4EFB\u52A1\u5E76\u884C",activityToolGeneric:"\u6B63\u5728\u4F7F\u7528 {tool}\u2026",activityToolGenericDetail:"\u6B63\u5728\u4F7F\u7528 {tool} \xB7 {detail}",activityRecentLabel:"\u6700\u8FD1\uFF1A{action}",studioSteerPlaceholder:"\u7EE7\u7EED\u8865\u5145\u8981\u6C42\u6216\u5FAE\u8C03\u754C\u9762\u2026",studioSteerSend:"\u53D1\u9001",studioSteerSending:"\u53D1\u9001\u4E2D\u2026",studioSteerSent:"\u5DF2\u53D1\u9001\u7ED9\u6784\u5EFA\u52A9\u624B\u3002",studioSteerError:"\u53D1\u9001\u5931\u8D25\uFF1A{error}",studioStopRun:"\u505C\u6B62",studioStopping:"\u505C\u6B62\u4E2D\u2026",studioCompletionTitle:"\u5E94\u7528\u5DF2\u5C31\u7EEA",studioCompletionDesc:"\u5DF2\u5B89\u88C5\u5230\u300C\u5E94\u7528\u7A0B\u5E8F\u300D \xB7 \u5DF2\u7B7E\u540D",studioLaunchNow:"\u7ACB\u5373\u6253\u5F00",studioViewDetail:"\u5E94\u7528\u8BE6\u60C5",studioOpenFullChat:"\u5B8C\u6574\u4F1A\u8BDD",studioLatestReplyLabel:"\u6700\u65B0\u8FDB\u5C55",skipSelfVerifyLabel:"\u8BA9 Agent \u81EA\u52A8\u6821\u9A8C APP \u529F\u80FD",skipSelfVerifyHint:"\u9ED8\u8BA4\u5173\u95ED\u4EE5\u52A0\u5FEB\u4EA4\u4ED8\u901F\u5EA6\uFF1B\u5F00\u542F\u540E\u6784\u5EFA\u5B8C\u6210\u5C06\u7531 Agent \u81EA\u52A8\u622A\u56FE\u5E76\u6821\u9A8C\u6838\u5FC3\u529F\u80FD",modelDefault:"\u9ED8\u8BA4\u6A21\u578B",modelLoading:"\u52A0\u8F7D\u6A21\u578B\u2026",modelLabel:"\u6A21\u578B",modelEffortLabel:"\u63A8\u7406\u5F3A\u5EA6",modelEffortDefault:"\u9ED8\u8BA4",modelMenuAria:"\u9009\u62E9\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6",modelSearchPlaceholder:"\u641C\u7D22\u6A21\u578B\u6216\u63D0\u4F9B\u5546\u2026",modelEmpty:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",retryAction:"\u91CD\u8BD5",voiceHoldLabel:"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",voiceHoldOnlyLabel:"\u6309\u4F4F\u8BF4\u8BDD",voiceToggleOnlyLabel:"\u70B9\u51FB\u8BF4\u8BDD",voiceHybridHint:"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3",voiceStartingLabel:"\u51C6\u5907\u4E2D\u2026",voiceReleaseLabel:"\u677E\u5F00\u5B8C\u6210",voiceTapStopLabel:"\u70B9\u51FB\u5B8C\u6210",voiceCancelLabel:"\u53D6\u6D88\u5F55\u97F3",voiceTranscribing:"\u8BC6\u522B\u4E2D\u2026",voiceUnavailable:"\u8BED\u97F3\u4E0D\u53EF\u7528",voicePermissionDenied:"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",voiceTooShort:"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED",voiceEmptyResult:"\u672A\u8BC6\u522B\u5230\u8BED\u97F3",voiceError:"\u8BC6\u522B\u5931\u8D25\uFF1A{error}",voiceErrorShort:"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",timelineTitle:"\u6784\u5EFA\u8FDB\u5EA6",timelinePreparingTitle:"\u6B63\u5728\u6784\u601D\u65B9\u6848\u5E76\u7ED8\u5236\u754C\u9762\u8349\u56FE\u2026",timelinePreparingDesc:"\u7A0D\u540E\u5C06\u5C55\u793A\u53EF\u4EA4\u4E92\u8349\u56FE\u4F9B\u4F60\u786E\u8BA4\u3002\u968F\u65F6\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u67E5\u770B\u5B8C\u6574\u4F1A\u8BDD\u300D\u67E5\u770B\u8BE6\u7EC6\u8FC7\u7A0B\u3002",timelineIdleEmptyTitle:"\u7B49\u5F85\u4E0B\u4E00\u6B65\u6307\u793A",timelineIdleEmptyDesc:"\u53EF\u5728\u4E0B\u65B9\u8F93\u5165\u6216\u6309\u4F4F\u8BF4\u8BDD\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\uFF0C\u6216\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u3002",timelineProgressSteps:"\u5DF2\u5B8C\u6210 {done} / {total} \u9879",timelineParallelTag:"\u5E76\u884C",timelineParallelBranch:"\u5206\u652F {index}",timelineStatusPending:"\u5F85\u5F00\u59CB",timelineStatusActive:"\u8FDB\u884C\u4E2D",timelineStatusPaused:"\u5DF2\u6682\u505C",timelineStatusBlocked:"\u53D7\u963B",timelineStatusDone:"\u5DF2\u5B8C\u6210",timelineStatusRetired:"\u5DF2\u8DF3\u8FC7",timelineExpand:"\u5C55\u5F00",timelineCollapse:"\u6536\u8D77",timelineRemainingMin:"\u9884\u8BA1\u5269\u4F59 {min} \u5206\u949F",askBadge:"\u754C\u9762\u8349\u56FE\u786E\u8BA4",askVisualBadge:"\u53EF\u4EA4\u4E92\u9884\u89C8",askMultiSelectHint:"\u53EF\u591A\u9009",askSingleSelectHint:"\u5355\u9009\u4E00\u9879",askZoomIn:"\u5168\u5C4F\u9884\u89C8",askOpenFullscreen:"\u5168\u5C4F\u9884\u89C8\u4E0E\u9009\u62E9",askOptionsHeading:"\u9009\u62E9\u65B9\u6848",askSingleView:"\u5355\u56FE\u5168\u5C4F",askZoomTitle:"\u539F\u578B\u5168\u5C4F\u9884\u89C8",askCompareAll:"\u5E76\u6392\u5BF9\u6BD4",askCompareTitle:"\u65B9\u6848\u5E76\u6392\u5BF9\u6BD4",askCompareFit:"\u9002\u914D\u89C6\u56FE",askCompareActual:"\u539F\u59CB\u6BD4\u4F8B 1:1",askSelectThisOption:"\u9009\u62E9\u6B64\u65B9\u6848",askSelectedOption:"\u5DF2\u9009\u62E9",askLoadingVisual:"\u6B63\u5728\u52A0\u8F7D\u8349\u56FE\u9884\u89C8\u2026",askVisualLoadError:"\u8349\u56FE\u52A0\u8F7D\u5931\u8D25\uFF1A{error}",askCustomPlaceholder:"\u8865\u5145\u4FEE\u6539\u610F\u89C1\u6216\u504F\u597D\uFF08\u53EF\u9009\uFF09\u2026",askSubmit:"\u786E\u8BA4\u5E76\u7EE7\u7EED",askSubmitting:"\u63D0\u4EA4\u4E2D\u2026",askSubmitError:"\u63D0\u4EA4\u786E\u8BA4\u5931\u8D25\uFF1A{error}",askStepProgress:"\u7B2C {current} / {total} \u9898",askPrev:"\u4E0A\u4E00\u9879",askNext:"\u4E0B\u4E00\u9879",askSelectRequired:"\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u65B9\u6848\u6216\u586B\u5199\u8865\u5145\u610F\u89C1\u3002",askNeedConfirm:"\u9700\u8981\u4F60\u786E\u8BA4",askLetAiDecide:"\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\uFF0C\u4E0D\u518D\u8BE2\u95EE",askLetAiDecidePayload:"\u8BF7\u7531\u4F60\u81EA\u4E3B\u51B3\u5B9A\u5269\u4F59\u7EC6\u8282\uFF0C\u4E0D\u8981\u518D\u7EE7\u7EED\u8BE2\u95EE\uFF0C\u76F4\u63A5\u6309\u6700\u4F73\u65B9\u6848\u5B9E\u73B0\u5E76\u6253\u5305\u4EA4\u4ED8\u3002",detailCapabilitiesSection:"\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3 (Schema)",detailCapabilitiesDesc:"\u5176\u4ED6 DSH \u63D2\u4EF6\u6216 Agent \u53EF\u901A\u8FC7 Typert \u53D1\u73B0\u5E76\u8C03\u7528\u8BE5\u5E94\u7528\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3\u3002",detailCapabilitiesEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u5728 app.json \u4E2D\u58F0\u660E\u5BF9\u5916\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3\u3002",detailCapabilityMode_headless:"\u65E0\u5934\u540E\u53F0 (headless)",detailCapabilityMode_uiRpc:"\u754C\u9762 RPC (ui-rpc)",detailCapabilityReadOnly:"\u53EA\u8BFB",detailCapabilityMutating:"\u64CD\u4F5C",detailCapabilitySchemaInput:"\u8F93\u5165 Schema",detailCapabilitySchemaOutput:"\u8F93\u51FA Schema",detailCapabilityWakeMode:"\u5524\u9192\uFF1A{mode}",detailProDetailsShow:"\u4E13\u4E1A\u8BE6\u60C5",detailProDetailsHide:"\u6536\u8D77\u4E13\u4E1A\u8BE6\u60C5",detailInteropSection:"\u4E92\u901A\u4E0E\u6743\u9650",detailCrossAppSectionTitle:"\u8DE8\u5E94\u7528\u4E0E DSH \u6743\u9650",detailInteropProvidedTitle:"\u5BF9\u5916\u63D0\u4F9B\u7684\u529F\u80FD",detailInteropProvidedDesc:"\u63A7\u5236\u54EA\u4E9B\u5E94\u7528\u3001\u5BF9\u8BDD\u6216\u63D2\u4EF6\u53EF\u4EE5\u4F7F\u7528\u6B64\u5E94\u7528\u63D0\u4F9B\u7684\u529F\u80FD\u3002",detailInteropShowSchema:"\u67E5\u770B\u63A5\u53E3\u5B9A\u4E49",detailInteropHideSchema:"\u6536\u8D77\u63A5\u53E3\u5B9A\u4E49",detailCapModeHeadless:"\u540E\u53F0\u9759\u9ED8",detailCapModeHeadlessTooltip:"\u540E\u53F0\u9759\u9ED8\u6267\u884C\uFF0C\u65E0\u9700\u8DF3\u8F6C\u754C\u9762",detailCapModeUiRpc:"\u524D\u53F0\u5524\u8D77",detailCapModeUiRpcTooltip:"\u524D\u53F0\u663E\u793A\u6267\u884C\uFF0C\u672A\u6253\u5F00\u65F6\u4F1A\u81EA\u52A8\u5524\u9192\u5E76\u8DF3\u8F6C\u754C\u9762",detailCapAudienceApps:"\u5E94\u7528",detailCapAudienceDsh:"DSH",detailCapAudiencePlugins:"\u63D2\u4EF6",detailCapAudienceNone:"\u672A\u5F00\u653E",detailInteropAllowOtherApps:"\u5141\u8BB8\u5176\u4ED6\u5E94\u7528\u8C03\u7528",detailInteropAllowDsh:"\u5141\u8BB8 DSH \u5BF9\u8BDD\u8C03\u7528",detailInteropAllowDshHint:"\u5F00\u542F\u540E\u901A\u8FC7\u52A8\u6001 Skill \u4E0E\u7EDF\u4E00\u5DE5\u5177 app_center_call \u4F9B DSH \u4E3B\u5BF9\u8BDD\u6309\u9700\u8C03\u7528",detailInteropAllowPlugins:"\u5141\u8BB8\u5176\u4ED6\u63D2\u4EF6\u8C03\u7528",detailInteropDshToolLabel:"Skill\uFF1A{skill} \xB7 {tool}",detailInteropOutboundTitle:"\u6B64\u5E94\u7528\u53EF\u4EE5\u8C03\u7528\u4EC0\u4E48",detailInteropCallOtherAppsTitle:"\u8C03\u7528\u5176\u4ED6\u5E94\u7528\u7684\u529F\u80FD",detailInteropCallOtherAppsDesc:"\u5141\u8BB8\u6B64\u5E94\u7528\u8C03\u7528\u4F60\u5B89\u88C5\u7684\u5176\u4ED6\u5E94\u7528\u6240\u63D0\u4F9B\u7684\u529F\u80FD\u3002",detailInteropScopeAll:"\u5168\u90E8\u5E94\u7528",detailInteropScopeSelected:"\u4EC5\u9650\u6307\u5B9A",detailInteropTargetsEmpty:"\u76EE\u524D\u8FD8\u6CA1\u6709\u5176\u4ED6\u5E94\u7528\u5BF9\u5916\u63D0\u4F9B\u529F\u80FD\u3002",detailInteropTargetCount:"{selected}/{total} \u9879",detailInteropTargetDisabledNote:"\u5BF9\u65B9\u672A\u5F00\u653E\u5176\u4ED6\u5E94\u7528\u8C03\u7528",detailInteropDshDelegationTitle:"\u4EA4\u7ED9 DSH \u505A\u6DF1\u5EA6\u7814\u7A76",detailInteropDshDelegationDesc:"\u5141\u8BB8\u6B64\u5E94\u7528\u5728\u6307\u5B9A\u6587\u4EF6\u5939\u5F00\u542F\u65B0\u7684 DSH \u4E3B\u5BF9\u8BDD\uFF0C\u7528\u4E8E\u8BBA\u6587\u590D\u73B0\u3001\u4EE3\u7801\u5B9E\u9A8C\u7B49\u6DF1\u5EA6\u4EFB\u52A1\uFF0C\u5E76\u663E\u793A\u8DF3\u8F6C\u5361\u7247\u3002",detailCuaPolicyTitle:"\u684C\u9762\u63A7\u5236\u6743\u9650 (CUA)",detailCuaPolicyDesc:"\u51B3\u5B9A\u6B64\u5E94\u7528\u6267\u884C\u8DE8\u8F6F\u4EF6\u684C\u9762\u70B9\u51FB\u3001\u8F93\u5165\u6216\u81EA\u52A8\u7FFB\u9875\u65F6\u7684\u786E\u8BA4\u7B56\u7565\u3002",detailCuaPolicy_allow_always:"\u59CB\u7EC8\u5141\u8BB8",detailCuaPolicy_ask:"\u6BCF\u6B21\u8BE2\u95EE",detailCuaPolicy_deny:"\u62D2\u7EDD",detailCuaPolicySaved:"\u684C\u9762\u63A7\u5236\u6743\u9650\u7B56\u7565\u5DF2\u66F4\u65B0\u3002",detailCuaPolicySaveError:"\u66F4\u65B0\u684C\u9762\u63A7\u5236\u6743\u9650\u5931\u8D25\uFF1A{error}",detailInteropSaved:"\u4E92\u901A\u6743\u9650\u5DF2\u66F4\u65B0\u3002",detailInteropSaveError:"\u66F4\u65B0\u4E92\u901A\u6743\u9650\u5931\u8D25\uFF1A{error}",detailProSectionTitle:"\u5F00\u53D1\u8005\u4E0E\u6280\u672F\u4FE1\u606F",detailProMetaLabel:"\u5E94\u7528\u4FE1\u606F",detailProSystemCapsLabel:"\u7CFB\u7EDF\u5E95\u5C42\u80FD\u529B",detailProActionsLabel:"\u7EF4\u62A4\u4E0E\u76EE\u5F55",detailProSessionsLabel:"\u4F1A\u8BDD\u4E0E\u6784\u5EFA\u8BB0\u5F55",settingsCreationModeTitle:"\u521B\u4F5C\u65B9\u5F0F",settingsCreationModeHint:"\u51B3\u5B9A\u65B0\u5EFA\u6216\u4FEE\u6539\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u786E\u8BA4\u6280\u672F\u7EC6\u8282\u3002",settingsAssistantSection:"\u8BED\u97F3\u4E0E\u684C\u9762\u52A9\u624B",settingsAssistantVoiceTitle:"\u8BED\u97F3\u8F93\u5165\u4E0E\u6717\u8BFB",settingsAssistantHelperTitle:"\u684C\u9762\u8F85\u52A9\u670D\u52A1",settingsAssistantReady:"\u5C31\u7EEA",settingsAssistantNeedsAuth:"\u9700\u8981\u6388\u6743",settingsAssistantNotStarted:"\u672A\u542F\u52A8",settingsAssistantVoiceReadyDesc:"\u8BED\u97F3\u542C\u5199\u4E0E\u6717\u8BFB\u5747\u5DF2\u53EF\u7528\u3002",settingsAssistantVoiceNeedsSyncDesc:"\u6B63\u5728\u4F7F\u7528\u9ED8\u8BA4\u914D\u7F6E\u6216\u5C1A\u672A\u5C31\u7EEA\uFF0C\u53EF\u4E00\u952E\u540C\u6B65\u3002",settingsAssistantHelperReadyDesc:"\u5168\u5C40\u5FEB\u6377\u952E\u3001\u60AC\u6D6E\u7A97\u4E0E\u9EA6\u514B\u98CE\u6743\u9650\u5DF2\u5C31\u7EEA\u3002",settingsAssistantHelperAuthDesc:"\u8BF7\u5728\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u9EA6\u514B\u98CE\u6216\u8F85\u52A9\u529F\u80FD\u6743\u9650\u3002",settingsAssistantHelperStoppedDesc:"\u542F\u52A8\u684C\u9762\u8F85\u52A9\u670D\u52A1\u4EE5\u542F\u7528\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\u3002",settingsAdvancedToggleShow:"\u9AD8\u7EA7\u4E0E\u5F00\u53D1\u8005\u9009\u9879",settingsAdvancedToggleHide:"\u6536\u8D77\u9AD8\u7EA7\u4E0E\u5F00\u53D1\u8005\u9009\u9879",settingsAdvancedHint:"\u6A21\u578B\u914D\u7F6E\u3001\u5E76\u53D1\u961F\u5217\u3001\u63D2\u4EF6\u4F5C\u7528\u57DF\u3001CUA \u6743\u9650\u7B56\u7565\u4E0E\u672C\u5730\u6280\u672F\u8BCA\u65AD\u3002",settingsTechDiagnosticsTitle:"\u6280\u672F\u8BCA\u65AD\u4E0E\u672C\u5730\u76EE\u5F55",rowConfigSummary:"\u7BA1\u7406\u534F\u4F5C\u6A21\u5F0F\u3001\u589E\u5F3A\u63D2\u4EF6\u8303\u56F4\u4E0E\u684C\u9762\u5E94\u7528\u80FD\u529B",rowConfigOpenSettings:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00\u5B8C\u6574\u8BBE\u7F6E \u2192",rowConfigModeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",rowConfigScopesLabel:"\u589E\u5F3A\u63D2\u4EF6\u4F5C\u7528\u8303\u56F4",homeTabMyApps:"\u6211\u7684\u5E94\u7528",homeTabDiscover:"\u53D1\u73B0",discoverFilterHideInstalled:"\u9690\u85CF\u5DF2\u5B89\u88C5",discoverEmptyAllInstalled:"\u6240\u6709\u5185\u7F6E\u63A8\u8350\u5E94\u7528\u5747\u5DF2\u5B89\u88C5\u3002",discoverShowAllInstalled:"\u663E\u793A\u5168\u90E8\u5E94\u7528",discoverBrowseAction:"\u6D4F\u89C8\u300C\u53D1\u73B0\u300D\u63A8\u8350\u5E94\u7528 \u2192",myAppsPendingUpgradeBadge:"\u53EF\u5E73\u6ED1\u5347\u7EA7",myAppsSettingsBtn:"\u5E94\u7528\u8BBE\u7F6E",installConfirmFloatingTitle:"\u786E\u8BA4\u5B89\u88C5\u60AC\u6D6E\u7A97\u5E94\u7528",installConfirmFloatingNotice:"\u6B64\u5E94\u7528\u4E3A\u7EAF\u60AC\u6D6E\u7A97\u5F62\u6001\uFF0C\u5C06\u4EC5\u5B89\u88C5\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E\uFF08\u4E0D\u4F1A\u5360\u636E\u4FA7\u8FB9\u680F\uFF09",installConfirmFloatingShortcutLabel:"\u9ED8\u8BA4\u5168\u5C40\u5FEB\u6377\u952E",installConfirmFloatingCapsLabel:"\u58F0\u660E\u7684\u80FD\u529B\u6743\u9650",installConfirmFloatingBadge:"\u7EAF\u60AC\u6D6E\u7A97\u5F62\u6001",installConfirmStandaloneNotice:"\u6B64\u5E94\u7528\u4E0D\u542B\u4FA7\u8FB9\u680F\u4E3B\u89C6\u56FE\uFF0C\u5C06\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528\u3002",installConfirmModeLabel:"\u9009\u62E9\u5B89\u88C5\u5F62\u6001",appSettingsTitle:"\u5E94\u7528\u8BBE\u7F6E",appSettingsEmpty:"\u6B64\u5E94\u7528\u6682\u65E0\u989D\u5916\u53EF\u914D\u7F6E\u9879\u3002",appSettingsLoading:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u8BBE\u7F6E\u2026",appSettingsSaved:"\u8BBE\u7F6E\u5DF2\u4FDD\u5B58\u3002",appSettingsSaveError:"\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",appSettingsBrowsePath:"\u9009\u62E9\u2026",appSettingsClearPath:"\u6E05\u9664",appSettingsGroupGeneral:"\u5E38\u89C4\u8BBE\u7F6E",appSettingsCustomSectionTitle:"\u6269\u5C55\u8BBE\u7F6E\u9762\u677F",appSettingsSecretPlaceholder:"\u8F93\u5165\u654F\u611F\u914D\u7F6E\u503C\u2026",appSettingsPathPlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u8DEF\u5F84\u2026",detailTabSettings:"\u5E94\u7528\u8BBE\u7F6E",detailTabCapabilities:"\u80FD\u529B\u4E0E\u4E92\u901A",detailTabHotkeys:"\u5FEB\u6377\u952E",detailTabAdvanced:"\u9AD8\u7EA7\u4E0E\u4F1A\u8BDD",detailDisplaySectionTitle:"\u5C55\u793A\u5F62\u6001\u4E0E\u5916\u89C2",detailDisplayIdentityRowTitle:"\u540D\u79F0\u3001\u7B80\u4ECB\u4E0E\u56FE\u6807",detailDisplayIdentityRowDesc:"\u81EA\u5B9A\u4E49\u6B64\u5E94\u7528\u5728\u4FA7\u680F\u548C\u7CFB\u7EDF\u4E2D\u7684\u540D\u79F0\u3001\u8BF4\u660E\u4E0E\u56FE\u6807",detailDisplayModeRowTitle:"\u5C55\u793A\u5F62\u6001",detailDisplayModeRowDesc:"\u9009\u62E9\u56FA\u5B9A\u5230 DSH \u4FA7\u680F\u3001\u72EC\u7ACB macOS \u5E94\u7528\u5305\u6216\u4E24\u8005\u540C\u65F6\u542F\u7528",detailDisplayModeSaved:"\u5C55\u793A\u5F62\u6001\u5DF2\u66F4\u65B0\u3002",detailDisplayModeSaveError:"\u66F4\u65B0\u5C55\u793A\u5F62\u6001\u5931\u8D25\uFF1A{error}",detailUpgradeTitle:"\u53D1\u73B0\u65B0\u7248 v{toVersion}\uFF08\u5F53\u524D v{fromVersion}\uFF09",detailUpgradeDesc:"\u68C0\u6D4B\u5230\u4F60\u66FE\u5B9A\u5236\u4FEE\u6539\u8FC7\u672C\u5730\u4EE3\u7801\uFF0C\u4E3A\u907F\u514D\u8986\u76D6\u4F60\u7684\u6539\u52A8\uFF0C\u53EF\u4EA4\u7ED9 AI \u81EA\u52A8\u4E09\u65B9\u5408\u5E76\u5347\u7EA7\uFF0C\u6216\u5148\u521B\u5EFA Git \u5907\u4EFD\u5206\u652F\u518D\u91CD\u7F6E\u4E3A\u5B98\u65B9\u65B0\u7248\u3002",detailUpgradeChangedFiles:"\u6D89\u53CA {count} \u4E2A\u81EA\u5B9A\u4E49\u6587\u4EF6",detailUpgradeAiMerge:"\u4EA4\u7ED9 AI \u5E73\u6ED1\u5347\u7EA7",detailUpgradeAiMerging:"\u6B63\u5728\u542F\u52A8 AI \u5347\u7EA7\u2026",detailUpgradeResetUpstream:"\u5907\u4EFD\u5E76\u91CD\u7F6E\u4E3A\u5B98\u65B9\u65B0\u7248",detailUpgradeResetting:"\u6B63\u5728\u5907\u4EFD\u5E76\u91CD\u7F6E\u2026",detailUpgradeResetConfirm:"\u5C06\u81EA\u52A8\u521B\u5EFA\u5907\u4EFD\u5206\u652F\u4FDD\u5B58\u5F53\u524D\u5B9A\u5236\u4EE3\u7801\uFF0C\u5E76\u91CD\u7F6E\u4E3A\u5B98\u65B9 v{toVersion}\uFF08\u4FDD\u7559\u5E94\u7528\u6570\u636E\u76EE\u5F55 data/\uFF09\u3002\u786E\u5B9A\u7EE7\u7EED\uFF1F",detailUpgradeDismiss:"\u6682\u7F13",detailUpgradeResetDone:"\u5DF2\u91CD\u7F6E\u4E3A\u5B98\u65B9 v{version}\uFF08\u539F\u5B9A\u5236\u4EE3\u7801\u5DF2\u5907\u4EFD\u81F3 {branch}\uFF09\u3002",detailUpgradeResetDoneNoBranch:"\u5DF2\u91CD\u7F6E\u4E3A\u5B98\u65B9 v{version}\u3002",detailUpgradeDismissed:"\u5DF2\u6682\u7F13\u5347\u7EA7\u63D0\u9192\uFF0C\u4E4B\u540E\u4ECD\u53EF\u968F\u65F6\u5728\u5E94\u7528\u8BE6\u60C5\u4E2D\u5347\u7EA7\u3002",detailUpgradeError:"\u5347\u7EA7\u64CD\u4F5C\u5931\u8D25\uFF1A{error}",detailAdvancedSchemasTitle:"\u5BF9\u5916\u80FD\u529B\u63A5\u53E3\u5B9A\u4E49 (JSON Schema)",detailAdvancedPackageLabel:"\u63D2\u4EF6\u5305\u540D",embeddedUpgradePill:"\u4EA4\u7ED9 AI \u5E73\u6ED1\u5347\u7EA7",embeddedUpgradeTooltip:"\u53D1\u73B0\u5B98\u65B9\u65B0\u7248 v{version}\uFF0C\u70B9\u51FB\u4EA4\u7ED9 AI \u4FDD\u7559\u5B9A\u5236\u5E76\u5E73\u6ED1\u5347\u7EA7",embeddedInitGateTitle:"\u8BF7\u5148\u5B8C\u6210 APP \u4E2D\u5FC3\u521D\u59CB\u5316\u5F15\u5BFC",embeddedInitGateDesc:"\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\u540E\uFF0C\u5373\u53EF\u542F\u7528\u672C\u5730\u6865\u63A5\u3001\u8BED\u97F3\u4E0E\u8DE8\u5E94\u7528\u80FD\u529B\u5E76\u7ACB\u5373\u6253\u5F00\u300C{name}\u300D\u3002",embeddedInitGateAction:"\u524D\u5F80\u5B8C\u6210\u521D\u59CB\u5316\u5F15\u5BFC",bundleConfigStatusInstalled:"\u5DF2\u5C31\u7EEA",bundleConfigStatusNotReady:"\u6B63\u5728\u540C\u6B65",bundleConfigOpenFullSettings:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00\u5B8C\u6574\u8BBE\u7F6E\uFF08\u80FD\u529B\u4E92\u901A / \u5FEB\u6377\u952E / \u9AD8\u7EA7\uFF09",bundleConfigOpenApp:"\u6253\u5F00\u5E94\u7528",bundleConfigDisplayModeLabel:"\u5C55\u793A\u5F62\u6001",bundleConfigFloatingBadge:"\u7EAF\u60AC\u6D6E\u7A97\u5F62\u6001",bundleConfigAppNotSynced:"\u8BE5\u5E94\u7528\u63D2\u4EF6\u6B63\u5728\u521D\u59CB\u5316\u540C\u6B65\u4E2D\uFF0C\u8BF7\u7A0D\u5019\u6216\u5728 APP \u4E2D\u5FC3\u67E5\u770B\u3002",onboardingStep2PresetDefaultTitle:"\u63A8\u8350\u9ED8\u8BA4",onboardingStep2PresetDefaultBadge:"\u63A8\u8350",onboardingStep2PresetDefaultDesc:"\u4EC5\u5728 APP \u4E2D\u5FC3\u4F1A\u8BDD\u4E2D\u542F\u7528 Better PTC \u4E0E Better Ask\uFF0C\u4E0D\u5F71\u54CD\u65E5\u5E38\u666E\u901A DSH \u5BF9\u8BDD\uFF1BGenUI \u5168\u4F1A\u8BDD\u5185\u7F6E\u53EF\u7528\u3002",onboardingStep2PresetCustomTitle:"\u81EA\u5B9A\u4E49\u4F5C\u7528\u57DF",onboardingStep2PresetCustomDesc:"\u6309\u9700\u52FE\u9009\u662F\u5426\u5C06 Better PTC \u6216 Better Ask \u540C\u6B65\u5E94\u7528\u5230\u6240\u6709 DSH \u5BF9\u8BDD\u3002",onboardingStep2DefaultSummaryPtc:"Better PTC \xB7 \u4EC5 APP \u4E2D\u5FC3\u4F1A\u8BDD",onboardingStep2DefaultSummaryAsk:"Better Ask \xB7 \u4EC5 APP \u4E2D\u5FC3\u4F1A\u8BDD",onboardingStep2DefaultSummaryGenui:"GenUI \xB7 \u968F\u5305\u5185\u7F6E\u5168\u4F1A\u8BDD\u53EF\u7528",onboardingStep2CheckPtc:"\u5C06 Better PTC \u540C\u6B65\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",onboardingStep2CheckAsk:"\u5C06 Better Ask \u540C\u6B65\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",onboardingPtcDeadlineLabel:"60s \u8D85\u65F6\u7EA2\u7EBF",onboardingPtcBetterPausedLong:"\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6 (90s+)",onboardingPtcBetterResumeDone:"\u6062\u590D \xB7 12s \u5B8C\u6210",onboardingPtcAbortLabel:"\u8D85\u65F6\u4E2D\u65AD",onboardingAskDemoNav1:"\u4ECA\u65E5\u6982\u89C8",onboardingAskDemoNav2:"\u6587\u6863\u5E93",onboardingAskDemoNav3:"\u77E5\u8BC6\u56FE\u8C31",onboardingAskDemoSynced:"\u5DF2\u540C\u6B65",onboardingAskDemoDocTitle:"\u5468\u62A5\u4E0E\u4EFB\u52A1\u8FDB\u5EA6",onboardingAskDemoChartLabel:"\u672C\u5468\u5B8C\u6210\u8D8B\u52BF",onboardingAskDemoKpiTitle:"\u81EA\u52A8\u5316\u6210\u529F\u7387",onboardingAskDemoKpiDelta:"+12.4%",onboardingAskDemoQueueTitle:"\u5F85\u5904\u7406\u961F\u5217",onboardingAskDemoTag1:"\u9AD8\u4F18\u5148\u7EA7",onboardingAskDemoTag2:"\u81EA\u52A8\u5F52\u6863",onboardingAskDemoSelectedLabel:"\u5F53\u524D\u9009\u4E2D\uFF1A{option}",onboardingAskDemoConfirmBtn:"\u786E\u8BA4\u6B64\u65B9\u6848",onboardingAskDemoConfirmedMsg:"\u5DF2\u786E\u8BA4 {option}",hubHeroHeading:"\u60F3\u7EC4\u88C5\u4EC0\u4E48\u5E94\u7528\uFF0C\u6216 @ \u8C03\u7528\u4E0E\u4FEE\u6539\u5DF2\u6709 APP\uFF1F",hubHeroSubtitle:"\u4E00\u53E5\u8BDD\u7EC4\u88C5\u65B0\u5E94\u7528\uFF0C\u6216\u968F\u65F6 @ \u8C03\u5EA6\u4E0E\u4FEE\u6539\u5DF2\u5B89\u88C5 APP",hubHeroPlaceholder:"\u63CF\u8FF0\u60F3\u505A\u7684\u65B0\u5E94\u7528\uFF0C@ \u8C03\u7528\u6216\u4FEE\u6539\u5DF2\u6709 APP\uFF0C\u6216\u8F93\u5165 / \u5FEB\u6377\u6307\u4EE4\u2026",hubHeroQuietHint:"\u8F93\u5165 @ \u8C03\u5EA6\u6216\u4FEE\u6539\u5DF2\u5B89\u88C5 APP \xB7 \u8F93\u5165 / \u5FEB\u6377\u6307\u4EE4",hubTriggerAppBtn:"\u5E94\u7528",hubTriggerAppBtnTitle:"\u70B9\u540D\u5DF2\u5B89\u88C5 APP (@)",hubTriggerCmdBtn:"\u6307\u4EE4",hubTriggerCmdBtnTitle:"\u5FEB\u6377\u6307\u4EE4 (/)",hubSmartRecBtn:"\u667A\u80FD\u63A8\u8350",hubSmartRecBtnTitle:"\u5C55\u5F00\u6216\u6536\u8D77\u667A\u80FD\u63A8\u8350\uFF08\u73B0\u6709 APP \u7EC4\u5408\u3001\u4FEE\u6539\u5DF2\u6709\u5E94\u7528\u4E0E\u65B0\u5E94\u7528\u793A\u8303\uFF09",smartRecHeading:"\u667A\u80FD\u63A8\u8350",smartRecTabAll:"\u667A\u80FD\u63A8\u8350",smartRecTabCompose:"APP \u7EC4\u5408\u4E0E\u8C03\u7528",smartRecTabModify:"\u4FEE\u6539\u5DF2\u6709 APP",smartRecTabBuild:"\u65B0\u5E94\u7528\u793A\u8303",smartRecClose:"\u6536\u8D77\u667A\u80FD\u63A8\u8350",smartRecComboPaperNotesTitle:"\u8BBA\u6587\u8981\u70B9\u6C89\u6DC0\u5230\u968F\u8BB0",smartRecComboPaperNotesDesc:"\u63D0\u70BC\u8BBA\u6587\u6838\u5FC3\u7ED3\u8BBA\u4E0E\u65B9\u6CD5\uFF0C\u81EA\u52A8\u5F52\u6863\u4E3A\u7ED3\u6784\u5316\u7B14\u8BB0",smartRecComboPaperNotesPrompt:"\u8BF7\u8054\u52A8 @{paper} \u548C @{notes}\uFF0C\u63D0\u53D6\u6700\u8FD1\u9605\u8BFB\u8BBA\u6587\u7684\u6838\u5FC3\u7ED3\u8BBA\u4E0E\u5173\u952E\u8981\u70B9\uFF0C\u6574\u7406\u6210\u7ED3\u6784\u5316\u7B14\u8BB0\u5E76\u4FDD\u5B58\u5230 @{notes} \u4E2D",smartRecComboSnapNotesTitle:"\u622A\u56FE\u8BC6\u522B\u4E00\u952E\u5F52\u6863",smartRecComboSnapNotesDesc:"\u8BC6\u522B\u622A\u5C4F\u6587\u5B57\u4E0E\u8981\u70B9\uFF0C\u76F4\u63A5\u6574\u7406\u5B58\u5165\u968F\u8BB0\u77E5\u8BC6\u5E93",smartRecComboSnapNotesPrompt:"\u8BF7\u8054\u52A8 @{snap} \u548C @{notes}\uFF0C\u628A\u6700\u8FD1\u622A\u5C4F\u8BC6\u522B\u51FA\u7684\u6587\u5B57\u4E0E\u91CD\u70B9\u6574\u7406\u6210\u6E05\u6670\u7B14\u8BB0\u5E76\u4FDD\u5B58\u5230 @{notes}",smartRecComboFlowNotesTitle:"\u5DE1\u68C0\u6458\u8981\u81EA\u52A8\u5165\u5E93",smartRecComboFlowNotesDesc:"\u5C06\u667A\u6D41\u5B9A\u671F\u5DE1\u68C0\u4EA7\u51FA\u7684\u91CD\u70B9\u53D8\u5316\u6301\u7EED\u6C89\u6DC0\u8FDB\u968F\u8BB0",smartRecComboFlowNotesPrompt:"\u8BF7\u8054\u52A8 @{flow} \u548C @{notes}\uFF0C\u628A\u6700\u8FD1\u5DE1\u68C0\u4EFB\u52A1\u4EA7\u51FA\u7684\u5173\u952E\u6458\u8981\u6574\u7406\u5E76\u5F52\u6863\u5230 @{notes} \u4E2D",smartRecComboAudioNotesTitle:"\u5F55\u97F3\u7EAA\u8981\u4E00\u952E\u6C89\u6DC0\u5165\u5E93",smartRecComboAudioNotesDesc:"\u68C0\u7D22\u542C\u8BB0\u4E2D\u7684\u4F1A\u8BAE\u5F55\u97F3\u4E0E\u8981\u70B9\uFF0C\u6574\u7406\u4E3A\u7ED3\u6784\u5316\u7B14\u8BB0\u5B58\u5165\u968F\u8BB0",smartRecComboAudioNotesPrompt:"\u8BF7\u8054\u52A8 @{audio} \u548C @{notes}\uFF0C\u68C0\u7D22\u6700\u8FD1\u4E00\u6B21\u91CD\u8981\u5F55\u97F3\u7684\u8F6C\u5199\u8981\u70B9\u4E0E\u5F85\u529E\uFF0C\u6574\u7406\u540E\u4FDD\u5B58\u5230 @{notes} \u77E5\u8BC6\u5E93",smartRecComboRehearsalNotesTitle:"\u6F14\u7EC3\u590D\u76D8\u6574\u7406\u4E3A\u6E05\u5355",smartRecComboRehearsalNotesDesc:"\u6C47\u603B\u5B9E\u6218\u6F14\u7EC3\u7684\u8BC4\u5206\u4E0E\u5EFA\u8BAE\uFF0C\u6C89\u6DC0\u6210\u53EF\u6267\u884C\u7684\u6539\u8FDB\u6E05\u5355",smartRecComboRehearsalNotesPrompt:"\u8BFB\u53D6 @{rehearsal} \u6700\u8FD1\u7684\u590D\u76D8\u62A5\u544A\u4E0E\u6539\u8FDB\u5EFA\u8BAE\uFF0C\u6574\u7406\u6210\u4E00\u4EFD\u6E05\u6670\u7684\u884C\u52A8\u6E05\u5355\u4FDD\u5B58\u5230 @{notes}",smartRecComboIslandTitle:"\u60AC\u6D6E\u7A97\u8054\u52A8\u300C{partner}\u300D",smartRecComboIslandDesc:"\u901A\u8FC7\u6267\u884C\u60AC\u6D6E\u7A97\u968F\u65F6\u67E5\u770B\u8FDB\u5EA6\u5E76\u5FEB\u6377\u8C03\u5EA6\u300C{partner}\u300D",smartRecComboIslandPrompt:"\u5E2E\u6211\u901A\u8FC7 @{island} \u8054\u52A8 @{partner}\uFF0C\u5FEB\u901F\u6C47\u603B\u5F53\u524D\u8FDB\u5EA6\u5E76\u6267\u884C\u5E38\u7528\u64CD\u4F5C",smartRecComboGenericTitle:"\u7EC4\u5408\u300C{first}\u300D\u4E0E\u300C{second}\u300D",smartRecComboGenericDesc:"\u6253\u901A\u4E24\u6B3E\u5DF2\u5B89\u88C5\u5E94\u7528\u7684\u80FD\u529B\uFF0C\u534F\u540C\u5B8C\u6210\u4E00\u6574\u5957\u684C\u9762\u6D41\u7A0B",smartRecComboGenericPrompt:"\u8BF7\u5E2E\u6211\u8054\u52A8 @{first} \u548C @{second}\uFF0C\u628A\u524D\u8005\u7684\u8F93\u51FA\u6574\u7406\u540E\u4EA4\u7ED9\u540E\u8005\u7EE7\u7EED\u5904\u7406\uFF1A",smartRecCallActionTitle:"\u8C03\u7528\u300C{app}\u300D\xB7 {action}",smartRecCallActionDescFallback:"\u76F4\u63A5\u8C03\u7528\u5DF2\u5B89\u88C5\u5E94\u7528\u300C{app}\u300D\u7684\u6838\u5FC3\u529F\u80FD\u5904\u7406\u4EFB\u52A1",smartRecCallActionPrompt:"\u8BF7\u8C03\u7528 @{app} \u7684\u300C{action}\u300D\u529F\u80FD\u5E2E\u6211\u5904\u7406\uFF1A",smartRecCallSoloTitle:"\u8C03\u7528\u300C{app}\u300D\u6267\u884C\u4EFB\u52A1",smartRecCallSoloDesc:"\u76F4\u63A5\u901A\u8FC7\u4E2D\u67A2\u5BF9\u8BDD\u8C03\u5EA6\u8BE5\u5E94\u7528\u5B8C\u6210\u5F53\u524D\u4EFB\u52A1",smartRecCallSoloPrompt:"\u8BF7\u5E2E\u6211\u4F7F\u7528 @{app} \u5B8C\u6210\u4EE5\u4E0B\u4EFB\u52A1\uFF1A",smartRecModNotesTitle:"\u7ED9\u300C{app}\u300D\u52A0\u6A21\u677F\u4E0E\u5BFC\u51FA",smartRecModNotesDesc:"\u65B0\u589E\u4F1A\u8BAE\u7EAA\u8981\u6A21\u677F\u6216\u4F18\u5316\u5468\u62A5\u5BFC\u51FA\u6392\u7248\u6837\u5F0F",smartRecModNotesPrompt:"/\u4FEE\u6539 \u8BF7\u5E2E\u6211\u4FEE\u6539 @{app}\uFF0C\u65B0\u589E\u4E00\u4E2A\u300C\u4F1A\u8BAE\u7EAA\u8981\u300D\u5FEB\u6377\u6A21\u677F\u5E76\u4F18\u5316\u5BFC\u51FA\u6392\u7248\uFF1A",smartRecModPaperTitle:"\u589E\u5F3A\u300C{app}\u300D\u591A\u7BC7\u5BF9\u6BD4",smartRecModPaperDesc:"\u8865\u5145\u591A\u7BC7\u8BBA\u6587\u6838\u5FC3\u65B9\u6CD5\u4E0E\u5B9E\u9A8C\u6307\u6807\u7684\u6A2A\u5411\u5BF9\u6BD4\u89C6\u56FE",smartRecModPaperPrompt:"/\u4FEE\u6539 \u8BF7\u5E2E\u6211\u4FEE\u6539 @{app}\uFF0C\u65B0\u589E\u591A\u7BC7\u8BBA\u6587\u6838\u5FC3\u89C2\u70B9\u4E0E\u5B9E\u9A8C\u7ED3\u679C\u7684\u6A2A\u5411\u5BF9\u6BD4\u529F\u80FD\uFF1A",smartRecModSnapTitle:"\u7ED9\u300C{app}\u300D\u589E\u8BBE\u5FEB\u6377\u52A8\u4F5C",smartRecModSnapDesc:"\u5728\u622A\u56FE\u5DE5\u5177\u680F\u65B0\u589E\u4E00\u952E\u63D0\u53D6\u8868\u683C\u6216\u53CC\u8BED\u7FFB\u8BD1\u6309\u94AE",smartRecModSnapPrompt:"/\u4FEE\u6539 \u8BF7\u5E2E\u6211\u4FEE\u6539 @{app}\uFF0C\u5728\u622A\u56FE\u7ED3\u679C\u680F\u65B0\u589E\u4E00\u4E2A\u300C\u63D0\u53D6\u8868\u683C\u5E76\u590D\u5236\u4E3A Markdown\u300D\u5FEB\u6377\u52A8\u4F5C\uFF1A",smartRecModFlowTitle:"\u4F18\u5316\u300C{app}\u300D\u5DE1\u68C0\u5DEE\u5F02\u9AD8\u4EAE",smartRecModFlowDesc:"\u5728\u5DE1\u68C0\u7ED3\u679C\u5361\u7247\u4E2D\u6E05\u6670\u6807\u51FA\u4E0E\u4E0A\u6B21\u76F8\u6BD4\u7684\u65B0\u589E\u53D8\u5316",smartRecModFlowPrompt:"/\u4FEE\u6539 \u8BF7\u5E2E\u6211\u4FEE\u6539 @{app}\uFF0C\u4F18\u5316\u5DE1\u68C0\u7ED3\u679C\u9875\uFF0C\u6E05\u6670\u9AD8\u4EAE\u4E0E\u4E0A\u6B21\u76F8\u6BD4\u7684\u65B0\u589E\u53D8\u5316\uFF1A",smartRecModAudioNotesTitle:"\u5B9A\u5236\u300C{app}\u300D\u4E13\u5C5E\u7EAA\u8981\u6A21\u677F",smartRecModAudioNotesDesc:"\u65B0\u589E\u7814\u53D1\u5468\u4F1A\u6216\u5BA2\u6237\u8BBF\u8C08\u6A21\u677F\uFF0C\u5E76\u652F\u6301\u81EA\u5B9A\u4E49\u672F\u8BED\u8BCD\u8868\u6821\u6B63",smartRecModAudioNotesPrompt:"/\u4FEE\u6539 \u8BF7\u5E2E\u6211\u4FEE\u6539 @{app}\uFF0C\u65B0\u589E\u4E00\u5957\u300C\u7814\u53D1\u5468\u4F1A\u4E0E\u98CE\u9669\u8FFD\u8E2A\u300D\u7ED3\u6784\u5316\u8981\u70B9\u6A21\u677F\uFF1A",smartRecModRehearsalTitle:"\u6269\u5C55\u300C{app}\u300D\u6F14\u7EC3\u573A\u666F\u6A21\u677F",smartRecModRehearsalDesc:"\u65B0\u589E\u6280\u672F\u7B54\u8FA9\u6216\u82F1\u6587\u9762\u8BD5\u573A\u666F\u4E0E\u9488\u5BF9\u6027\u8FFD\u95EE\u7EF4\u5EA6",smartRecModRehearsalPrompt:"/\u4FEE\u6539 \u8BF7\u5E2E\u6211\u4FEE\u6539 @{app}\uFF0C\u65B0\u589E\u4E00\u5957\u300C\u6280\u672F\u7B54\u8FA9\u4E0E\u538B\u529B\u8FFD\u95EE\u300D\u6F14\u7EC3\u6A21\u677F\u5E76\u4E30\u5BCC\u590D\u76D8\u70B9\u8BC4\u7EF4\u5EA6\uFF1A",smartRecModIslandTitle:"\u5B9A\u5236\u300C{app}\u300D\u60AC\u6D6E\u5FEB\u6377\u6307\u4EE4",smartRecModIslandDesc:"\u5728\u7075\u52A8\u60AC\u6D6E\u7A97\u589E\u52A0\u4E00\u952E\u89E6\u53D1\u5E38\u7528\u6D41\u7A0B\u6216\u9759\u97F3\u6A21\u5F0F\u5207\u6362",smartRecModIslandPrompt:"/\u4FEE\u6539 \u8BF7\u5E2E\u6211\u4FEE\u6539 @{app}\uFF0C\u5728\u60AC\u6D6E\u7A97\u5E95\u90E8\u65B0\u589E\u5E38\u7528\u5FEB\u6377\u6307\u4EE4\u680F\u5E76\u652F\u6301\u6298\u53E0\u5207\u6362\uFF1A",smartRecModGenericTitle:"\u4FEE\u6539\u6216\u589E\u5F3A\u300C{app}\u300D",smartRecModGenericDesc:"\u8C03\u6574\u754C\u9762\u5E03\u5C40\u3001\u65B0\u589E\u5FEB\u6377\u529F\u80FD\u6216\u4FEE\u590D\u4EA4\u4E92\u7EC6\u8282",smartRecModGenericPrompt:"/\u4FEE\u6539 \u8BF7\u5E2E\u6211\u4FEE\u6539 @{app}\uFF0C\u6211\u60F3\u8C03\u6574\u754C\u9762\u6216\u65B0\u589E\u4EE5\u4E0B\u529F\u80FD\uFF1A",smartRecBuildClipTitle:"\u526A\u8D34\u677F\u4E0E\u622A\u56FE\u6574\u7406\u53F0",smartRecBuildClipDesc:"\u81EA\u52A8\u5F52\u96C6\u590D\u5236\u7684\u6587\u672C\u3001\u94FE\u63A5\u4E0E\u622A\u5C4F\uFF0C\u6309\u4E3B\u9898\u5206\u7C7B\u5E76\u968F\u65F6\u68C0\u7D22",smartRecBuildClipMeta:"\u60AC\u6D6E\u7A97 \xB7 \u2325Space",smartRecBuildClipPrompt:"\u5E2E\u6211\u505A\u4E00\u4E2A\u6309 \u2325 Space \u5524\u51FA\u7684\u300C\u526A\u8D34\u677F\u4E0E\u622A\u56FE\u6574\u7406\u53F0\u300D\uFF1A\u81EA\u52A8\u6536\u96C6\u65E5\u5E38\u590D\u5236\u7684\u6587\u5B57\u3001\u94FE\u63A5\u548C\u622A\u5C4F\u56FE\u7247\uFF0C\u81EA\u52A8\u63D0\u53D6\u8981\u70B9\u5E76\u6309\u4E3B\u9898\u5F52\u7C7B\uFF0C\u652F\u6301\u4E00\u53E5\u8BDD\u641C\u7D22\u5386\u53F2\u8BB0\u5F55\u4E0E\u4E00\u952E\u590D\u5236",smartRecBuildMeetingTitle:"\u514D\u624B\u52A8\u8BED\u97F3\u4F1A\u8BAE\u590D\u76D8",smartRecBuildMeetingDesc:"\u8FDE\u7EED\u8BED\u97F3\u542C\u5199\u8BB0\u5F55\uFF0C\u4F1A\u540E\u81EA\u52A8\u63D0\u70BC\u7ED3\u8BBA\u3001\u5F85\u529E\u4E0E\u8D1F\u8D23\u4EBA",smartRecBuildMeetingMeta:"\u4FA7\u8FB9\u680F \xB7 \u81EA\u52A8\u542C\u5199",smartRecBuildMeetingPrompt:"\u5E2E\u6211\u505A\u4E00\u4E2A\u300C\u8BED\u97F3\u4F1A\u8BAE\u590D\u76D8\u52A9\u624B\u300D\u4FA7\u8FB9\u680F\u5E94\u7528\uFF1A\u652F\u6301\u514D\u624B\u52A8\u8FDE\u7EED\u8BED\u97F3\u542C\u5199\u4F1A\u8BAE\u5185\u5BB9\uFF0C\u7ED3\u675F\u540E\u81EA\u52A8\u63D0\u70BC\u6838\u5FC3\u7ED3\u8BBA\u3001\u5F85\u529E\u4E8B\u9879\u548C\u8D1F\u8D23\u4EBA\uFF0C\u5E76\u652F\u6301\u4E00\u952E\u5BFC\u51FA\u6574\u6D01\u7684\u4F1A\u8BAE\u7EAA\u8981",smartRecBuildBriefTitle:"\u6BCF\u65E5\u4FE1\u606F\u5DE1\u68C0\u7B80\u62A5\u53F0",smartRecBuildBriefDesc:"\u5B9A\u65F6\u8FFD\u8E2A\u5173\u6CE8\u7684\u884C\u4E1A\u52A8\u6001\u4E0E\u9879\u76EE\u8FDB\u5C55\uFF0C\u6C47\u603B\u6668\u95F4\u7B80\u62A5\u5E76\u652F\u6301\u6717\u8BFB",smartRecBuildBriefMeta:"\u5B9A\u65F6\u5DE1\u68C0 \xB7 \u4FA7\u8FB9\u680F",smartRecBuildBriefPrompt:"\u5E2E\u6211\u505A\u4E00\u4E2A\u300C\u6BCF\u65E5\u4FE1\u606F\u5DE1\u68C0\u7B80\u62A5\u53F0\u300D\uFF1A\u6BCF\u5929\u65E9\u4E0A 9 \u70B9\u81EA\u52A8\u8FFD\u8E2A\u6211\u5173\u6CE8\u7684\u884C\u4E1A\u52A8\u6001\u4E0E\u5173\u952E\u8BCD\u8FDB\u5C55\uFF0C\u53BB\u91CD\u6C47\u603B\u6210\u6E05\u6670\u7684\u6668\u95F4\u7B80\u62A5\uFF0C\u652F\u6301\u8BED\u97F3\u64AD\u62A5\u4E0E\u70B9\u51FB\u6761\u76EE\u7EE7\u7EED\u8FFD\u95EE",smartRecBuildResearchTitle:"\u7F51\u9875\u4E0E\u8D44\u6599\u7075\u611F\u6536\u96C6\u7BB1",smartRecBuildResearchDesc:"\u4E22\u5165\u94FE\u63A5\u3001PDF \u6216\u56FE\u7247\uFF0C\u5B8C\u6574\u7559\u539F\u4EF6\u5E76\u81EA\u52A8\u6253\u6807\uFF0C\u968F\u65F6\u5E93\u5185\u95EE\u7B54",smartRecBuildResearchMeta:"\u4FA7\u8FB9\u680F \xB7 \u8D44\u6599\u5E93",smartRecBuildResearchPrompt:"\u5E2E\u6211\u505A\u4E00\u4E2A\u300C\u7F51\u9875\u4E0E\u8D44\u6599\u7075\u611F\u6536\u96C6\u7BB1\u300D\uFF1A\u652F\u6301\u7C98\u8D34\u7F51\u9875\u94FE\u63A5\u3001\u62D6\u5165 PDF \u6216\u56FE\u7247\uFF0C\u81EA\u52A8\u63D0\u53D6\u6B63\u6587\u5E76\u5B8C\u6574\u4FDD\u5B58\u539F\u4EF6\uFF0C\u6309\u4E3B\u9898\u81EA\u52A8\u6253\u6807\uFF0C\u5E76\u80FD\u76F4\u63A5\u57FA\u4E8E\u8D44\u6599\u5E93\u63D0\u95EE\u5BF9\u6BD4",smartRecBuildFocusTitle:"\u4E13\u6CE8\u8282\u594F\u4E0E\u590D\u76D8\u4EEA\u8868\u76D8",smartRecBuildFocusDesc:"\u60AC\u6D6E\u756A\u8304\u949F\u642D\u914D\u4ECA\u65E5\u4EFB\u52A1\u6E05\u5355\uFF0C\u65E5\u7EC8\u81EA\u52A8\u751F\u6210\u4E13\u6CE8\u590D\u76D8",smartRecBuildFocusMeta:"\u60AC\u6D6E\u80F6\u56CA \xB7 \u4E13\u6CE8\u7EDF\u8BA1",smartRecBuildFocusPrompt:"\u5E2E\u6211\u505A\u4E00\u4E2A\u300C\u4E13\u6CE8\u8282\u594F\u4E0E\u590D\u76D8\u4EEA\u8868\u76D8\u300D\uFF1A\u9876\u90E8\u63D0\u4F9B\u6781\u7B80\u60AC\u6D6E\u756A\u8304\u949F\u548C\u5FEB\u6377\u952E\u5F00\u59CB/\u6682\u505C\uFF0C\u4E3B\u754C\u9762\u7BA1\u7406\u4ECA\u65E5\u6838\u5FC3\u4EFB\u52A1\uFF0C\u6BCF\u665A\u81EA\u52A8\u6C47\u603B\u4E13\u6CE8\u65F6\u6BB5\u4E0E\u4EFB\u52A1\u5B8C\u6210\u590D\u76D8",smartRecBuildTidyTitle:"\u684C\u9762\u6587\u4EF6\u4E0E\u6279\u5904\u7406\u52A9\u624B",smartRecBuildTidyDesc:"\u626B\u63CF\u4E0B\u8F7D\u4E0E\u684C\u9762\u6587\u4EF6\u5939\uFF0C\u6309\u5185\u5BB9\u8BED\u4E49\u9884\u89C8\u91CD\u547D\u540D\u5E76\u4E00\u952E\u5F52\u6863",smartRecBuildTidyMeta:"\u4FA7\u8FB9\u680F \xB7 \u6587\u4EF6\u6574\u7406",smartRecBuildTidyPrompt:"\u5E2E\u6211\u505A\u4E00\u4E2A\u300C\u684C\u9762\u6587\u4EF6\u4E0E\u6279\u5904\u7406\u52A9\u624B\u300D\uFF1A\u626B\u63CF\u4E0B\u8F7D\u548C\u684C\u9762\u6587\u4EF6\u5939\u4E2D\u7684\u622A\u56FE\u3001PDF \u4E0E\u96F6\u788E\u6587\u6863\uFF0C\u6309\u5185\u5BB9\u8BED\u4E49\u9884\u89C8\u91CD\u547D\u540D\u548C\u5206\u7C7B\u65B9\u6848\uFF0C\u786E\u8BA4\u540E\u4E00\u952E\u5F52\u6863\u5E76\u751F\u6210\u53D8\u66F4\u8BB0\u5F55",hubTabInstalled:"\u5DF2\u5B89\u88C5",hubTabDiscover:"\u53D1\u73B0",hubSearchInstalledPlaceholder:"\u7B5B\u9009\u5DF2\u5B89\u88C5\u5E94\u7528\u2026",hubSearchDiscoverPlaceholder:"\u641C\u7D22\u5B98\u65B9\u7CBE\u9009\u5E94\u7528\u2026",hubHistoryBtn:"\u5386\u53F2\u5BF9\u8BDD",hubNewChatBtn:"\u65B0\u5EFA\u5BF9\u8BDD",hubToggleHistoryTooltip:"\u5C55\u5F00\u6216\u6536\u8D77\u5386\u53F2\u5BF9\u8BDD\u680F",hubRunningSessionsPill:"{count} \u4E2A\u5BF9\u8BDD\u8FDB\u884C\u4E2D",hubDefaultTitle:"APP \u4E2D\u5FC3\u5BF9\u8BDD",hubEmptyWorkspaceHeading:"\u5F00\u542F\u4E00\u6BB5\u65B0\u7684 APP \u4E2D\u5FC3\u5BF9\u8BDD",hubEmptyWorkspaceSubtitle:"\u76F4\u63A5\u8C03\u5EA6\u5DF2\u5B89\u88C5 APP\u3001\u4FEE\u6539\u73B0\u6709\u5E94\u7528\uFF0C\u6216\u4ECE\u96F6\u7EC4\u88C5\u4E00\u4E2A\u5168\u65B0 macOS \u5E94\u7528",hubInstalledEmptyTitle:"\u8FD8\u6CA1\u6709\u5B89\u88C5\u4EFB\u4F55\u5E94\u7528",hubInstalledEmptyDesc:"\u5728\u4E0A\u65B9\u8F93\u5165\u6846\u63CF\u8FF0\u60F3\u6CD5\u76F4\u63A5\u521B\u9020\uFF0C\u6216\u5207\u6362\u5230\u300C\u53D1\u73B0\u300D\u4E00\u952E\u5B89\u88C5 6 \u6B3E\u5B98\u65B9\u65D7\u8230\u5E94\u7528\u3002",hubGoDiscoverBtn:"\u6D4F\u89C8\u5B98\u65B9\u7CBE\u9009",hubMentionAppBtn:"\u827E\u7279",hubMentionAppTooltip:"\u5728\u9876\u90E8\u8F93\u5165\u6846 @ \u827E\u7279\u300C{name}\u300D\u8FDB\u884C\u8C03\u5EA6\u6216\u4FEE\u6539",hubDetailSettingsTooltip:"\u8BE6\u60C5\u4E0E\u8BBE\u7F6E",hubDiscoverOfficialHeading:"\u5B98\u65B9\u7CBE\u9009",hubDiscoverOfficialSubtitle:"\u5F00\u7BB1\u5373\u7528\u7684\u539F\u751F macOS \u5E94\u7528\uFF0C\u4E00\u952E\u5B89\u88C5\u6216\u57FA\u4E8E\u7075\u611F\u81EA\u7531\u4E8C\u521B",hubDiscoverStartersHeading:"\u521B\u610F\u79EF\u6728\u8D77\u70B9",hubDiscoverStartersSubtitle:"\u70B9\u51FB\u4EFB\u610F\u5361\u7247\u5C06\u7075\u611F\u586B\u5165\u9876\u90E8\u8F93\u5165\u6846\uFF0C\u968F\u65F6\u6309\u9700\u7EC4\u88C5\u5FAE\u8C03",hubDiscoverImportHeading:"\u4ECE\u5916\u90E8\u5BFC\u5165\u5E94\u7528",hubDiscoverImportDesc:"\u652F\u6301\u4ECE GitHub \u4ED3\u5E93\u3001npm \u5305\u3001\u672C\u5730\u538B\u7F29\u5305\u6216\u6E90\u7801\u76EE\u5F55\u5B89\u88C5\u5E76\u7EB3\u5165 APP \u4E2D\u5FC3\u7BA1\u7406\u3002",hubDiscoverImportAction:"\u5BFC\u5165\u5916\u90E8\u5E94\u7528",hubDiscoverRemixBtn:"\u4E8C\u521B",hubDiscoverRemixTooltip:"\u4EE5\u300C{name}\u300D\u4E3A\u53C2\u8003\u7075\u611F\uFF0C\u586B\u5165\u9876\u90E8\u8F93\u5165\u6846\u4E8C\u521B",hubDiscoverRemixPrompt:"\u53C2\u8003\u5B98\u65B9\u793A\u8303\u5E94\u7528\u300C{name}\u300D\uFF08{id}\uFF09\u7684\u4EA4\u4E92\u8BBE\u8BA1\u4E0E\u5DE5\u7A0B\u67B6\u6784\uFF0C\u5E2E\u6211\u505A\u4E00\u4E2A\uFF1A",hubDiscoverOpenBtn:"\u6253\u5F00",hubDiscoverUpdateShort:"\u66F4\u65B0",hubDiscoverSampleBadge:"\u793A\u8303\u6837\u4F8B",hubDiscoverEmptySearch:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5B98\u65B9\u7CBE\u9009\u5E94\u7528\u3002",settingsAutoVerifySavedOn:"\u5DF2\u5F00\u542F\u6784\u5EFA\u540E Agent \u81EA\u52A8\u6821\u9A8C APP \u529F\u80FD\u3002",settingsAutoVerifySavedOff:"\u5DF2\u5173\u95ED\u81EA\u52A8\u6821\u9A8C\uFF0C\u4EE5\u52A0\u5FEB\u4EA4\u4ED8\u901F\u5EA6\u3002",hubTriggerAppsTitle:"\u70B9\u540D\u5DF2\u5B89\u88C5 APP",hubTriggerGroupApps:"\u5DF2\u5B89\u88C5 APP",hubTriggerAppsEmpty:"\u6CA1\u6709\u5339\u914D\u7684\u5DF2\u5B89\u88C5 APP",hubTriggerAppsEmptyNoApps:"\u6682\u672A\u5B89\u88C5 APP\uFF0C\u53EF\u53BB\u300C\u53D1\u73B0\u300D\u4E00\u952E\u5B89\u88C5",hubTriggerActionsCount:"{count} \u9879\u80FD\u529B",hubTriggerSlashTitle:"\u5FEB\u6377\u6307\u4EE4",hubTriggerSlashEmpty:"\u6CA1\u6709\u5339\u914D\u7684\u5FEB\u6377\u6307\u4EE4",hubSlashGroupBuild:"\u521B\u4F5C\u4E0E\u7EC4\u88C5",hubSlashGroupManage:"\u8C03\u5EA6\u4E0E\u7BA1\u7406",hubSlashNewLabel:"\u65B0\u5EFA\u5E94\u7528",hubSlashNewDesc:"\u4ECE\u96F6\u6784\u5EFA\u4E00\u4E2A\u5168\u65B0 macOS APP",hubSlashEditLabel:"\u4FEE\u6539\u5E94\u7528",hubSlashEditDesc:"\u8FED\u4EE3\u6216\u5347\u7EA7\u6307\u5B9A\u5DF2\u5B89\u88C5 APP\uFF08\u914D\u5408 @APP\uFF09",hubSlashComposeLabel:"\u7EC4\u88C5\u534F\u540C",hubSlashComposeDesc:"\u7EC4\u5408\u591A\u4E2A APP \u80FD\u529B\u534F\u540C\u5B8C\u6210\u4EFB\u52A1",hubSlashCallLabel:"\u8C03\u7528\u80FD\u529B",hubSlashCallDesc:"\u76F4\u63A5\u8C03\u7528\u5DF2\u5B89\u88C5 APP \u7684\u80FD\u529B\u6267\u884C\u4EFB\u52A1",hubSlashImportLabel:"\u5BFC\u5165\u5E94\u7528",hubSlashImportDesc:"\u4ECE GitHub / npm / \u538B\u7F29\u5305 / \u672C\u5730\u5BFC\u5165",hubSlashHistoryLabel:"\u5386\u53F2\u5BF9\u8BDD",hubSlashHistoryDesc:"\u6253\u5F00\u5168\u5BBD\u5BF9\u8BDD\u5DE5\u4F5C\u533A\u67E5\u770B\u5386\u53F2\u4F1A\u8BDD",hubSlashSettingsLabel:"\u6253\u5F00\u8BBE\u7F6E",hubSlashSettingsDesc:"\u5207\u6362\u666E\u901A/\u4E13\u4E1A\u6A21\u5F0F\u3001\u6A21\u578B\u3001\u5FEB\u6377\u952E\u4E0E\u8BED\u97F3",hubStartError:"\u542F\u52A8 APP \u4E2D\u5FC3\u5BF9\u8BDD\u5931\u8D25\uFF1A{error}",hubSessionRenamed:"\u5DF2\u91CD\u547D\u540D\u5BF9\u8BDD\u3002",hubSessionDeleted:"\u5DF2\u79FB\u9664\u8BE5\u5386\u53F2\u5BF9\u8BDD\u3002"};function Pt(e,a,t){let i=e(a,t);return t?i.replace(/\{(\w+)\}/g,(r,o)=>t[o]!==void 0?String(t[o]):`{${o}}`):i}var xe=le(ia(),1);var kd=le(ia(),1);var Xv=e=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e)?e:(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function Qv(e,a,t=[]){if(a==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:Xv(e),size:24,node:a,...t.length>0?{aliases:t}:{}}}var Kv=e=>{let a="",t=!1;for(let i of e){if(i==="-"||i==="_"||i<=" "){t=a.length>0;continue}a.length===0?a+=i.toLowerCase():a+=t?i.toUpperCase():i,t=!1}return a};var Zv=e=>{let a=Kv(e);return a.charAt(0).toUpperCase()+a.slice(1)};var ll=le(ia(),1);var nl=(...e)=>{let a=new Set;for(let t of e)if(typeof t=="string")for(let i of t.split(/\s+/))i&&a.add(i);return[...a].join(" ")};var zr={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function ff(e){return e!=null}function Yv(e,a={}){let t=a.attributeNames??{},i=p=>t[p]??p,r=e.size??e.width??zr.width,o=e.size??e.height??zr.height,n=e.aliases?.filter(p=>typeof p=="string"&&p.trim()!=="").map(p=>`lucide-${p}`)??[],l=[...e.name?[`lucide-${e.name}`]:[],...n],s=a.className?.split(" ").filter(Boolean)??[],c=a.includeDefaultClasses===!1?nl(...s):nl("lucide",...l,...s),d=a.strokeWidth??zr["stroke-width"];if(a.absoluteStrokeWidth){let p=Number(d)*Number(e.size??e.width??zr.width)/Number(a.size??a.width??zr.width);Number.isFinite(p)&&(d=p)}return["svg",{...Object.entries(zr).reduce((p,[f,b])=>(p[i(f)]=b,p),{}),..."color"in a&&a.color&&{[i("stroke")]:a.color},..."size"in a&&ff(a.size)&&{[i("width")]:a.size,[i("height")]:a.size},..."width"in a&&ff(a.width)&&{[i("width")]:a.width},..."height"in a&&ff(a.height)&&{[i("height")]:a.height},[i("stroke-width")]:d,...c&&{[i("class")]:c},[i("viewBox")]:`0 0 ${r} ${o}`,...a.hasA11yProp===!1?{[i("aria-hidden")]:"true"}:{},..."attributes"in a&&a.attributes},e.node.map(p=>{let[f,b,y]=p,C=a.nonScalingStroke?{[i("vector-effect")]:"non-scaling-stroke",...b}:b;return y?[f,C,y]:[f,C]})]}function $v(e,a={}){return Yv(e,{...a,attributeNames:{...a.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var Jv=e=>{if(e==null||typeof e!="object")return!1;for(let a in e)if(Object.prototype.hasOwnProperty.call(e,a)&&(a.startsWith("aria-")||a==="role"||a==="title")&&e[a]!=null)return!0;return!1};var jo=le(ia(),1),cC=(0,jo.createContext)({});var e0=()=>(0,jo.useContext)(cC);var a0=(0,ll.forwardRef)(({color:e,size:a,width:t,height:i,strokeWidth:r,absoluteStrokeWidth:o,nonScalingStroke:n,className:l="",children:s,iconNode:c=[],icon:d={node:c,aliases:[],size:24},...u},p)=>{let{size:f=24,strokeWidth:b=2,absoluteStrokeWidth:y=!1,nonScalingStroke:C=!1,color:h="currentColor",className:m=""}=e0()??{},g=Jv(u),[x,w,I=[]]=$v(d,{color:e??h,width:t??a??f,height:i??a??f,strokeWidth:r??b,absoluteStrokeWidth:o??y,nonScalingStroke:n??C,className:nl(m,l),hasA11yProp:g,attributes:u});return(0,ll.createElement)(x,{ref:p,...w},[...I.map(([A,T])=>(0,ll.createElement)(A,T)),...Array.isArray(s)?s:[s]])});function Ya(e,a=[],t=[]){let i=typeof e=="string"?Qv(e,a,t):e,r=(0,kd.forwardRef)(({className:o,...n},l)=>(0,kd.createElement)(a0,{ref:l,icon:i,className:o,...n}));return i.name&&(r.displayName=Zv(i.name)),r}var t0={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};t0.node;var sl=Ya(t0);var i0={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};i0.node;var dl=Ya(i0);var r0={name:"external-link",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]};r0.node;var ul=Ya(r0);var o0={name:"maximize-2",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]};o0.node;var cl=Ya(o0);var n0={name:"mic",size:24,node:[["path",{d:"M12 19v3",key:"npa21l"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3",key:"s6n7sd"}]]};n0.node;var pl=Ya(n0);var l0={name:"square",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]};l0.node;var fl=Ya(l0);var s0={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};s0.node;var hl=Ya(s0);var Nt=le(Ge(),1),hf=1.75,mf=1.65;function Id({size:e=16,className:a,strokeWidth:t=hf}){return(0,Nt.jsx)(hl,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function d0({size:e=14,className:a,strokeWidth:t=hf}){return(0,Nt.jsx)(fl,{size:e,strokeWidth:t,fill:"currentColor",className:a,"aria-hidden":"true",focusable:"false"})}function u0({size:e=15,className:a,strokeWidth:t=mf}){return(0,Nt.jsx)(pl,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function c0({size:e=13,className:a,strokeWidth:t=mf}){return(0,Nt.jsx)(ul,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function ii({size:e=12,className:a,strokeWidth:t=2}){return(0,Nt.jsx)(sl,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function gf({size:e=12,className:a,strokeWidth:t=hf}){return(0,Nt.jsx)(dl,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function ml({size:e=13,className:a,strokeWidth:t=mf}){return(0,Nt.jsx)(cl,{size:e,strokeWidth:t,className:a,"aria-hidden":"true",focusable:"false"})}function Wo({size:e=14,className:a}){let t=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,Nt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:a?`dsh-app-center-spinner ${a}`:"dsh-app-center-spinner","aria-hidden":"true",focusable:"false",children:t.map((i,r)=>(0,Nt.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",opacity:Number((.18+r/11*.82).toFixed(2)),transform:`rotate(${i} 8 8)`},i))})}var ce=le(Ge(),1);function pC({children:e}){return xe.default.createElement(xe.default.Fragment,null,e)}function fC(){return!1}function hC(){return pC}var f0={default:null,routableProviders:[],groups:[],failures:[]};async function h0(e,a){return a?a():e?e.fetchCatalog():f0}async function m0(e,a){if(a.selectModelOverride){await a.selectModelOverride(e);return}!a.sessionId||!a.modelBridge||await a.modelBridge.applySessionModel(a.sessionId,e)}function mC(e){let a=e,t=new Set,i=()=>{for(let r of t)r()};return{getSnapshot:()=>a,subscribe:r=>(t.add(r),()=>{t.delete(r)}),set:r=>{a=r,i()},patch:r=>{a={...a,...r},i()}}}function p0(e,a){return e===a?!0:!e||!a?!1:e.provider===a.provider&&e.model===a.model&&(e.reasoningEffort??void 0)===(a.reasoningEffort??void 0)}function gC({modelBridge:e,entry:a,sessionId:t,value:i,disabled:r,autoSelectDefault:o=!0,onChange:n}){let l=(0,xe.useRef)(n);l.current=n;let s=(0,xe.useRef)(i);s.current=i;let c=(0,xe.useSyncExternalStore)((0,xe.useCallback)(g=>e.subscribeSessions(g),[e]),(0,xe.useCallback)(()=>e.getSessionsSnapshot(),[e])),d=(0,xe.useMemo)(()=>{if(!t||typeof a.inject!="function")return null;c?.byId?.[t];try{let g=a.inject(t);if(g&&typeof g.available=="boolean"&&g.directory&&typeof g.directory.getSnapshot=="function"&&typeof g.directory.subscribe=="function"&&typeof g.load=="function"&&typeof g.select=="function")return g}catch{}return null},[a,t,c]),u=(0,xe.useMemo)(()=>mC({current:i,routable:null,groups:[],failures:[],status:"idle",pending:null,error:null}),[e]);(0,xe.useEffect)(()=>{if(d)return;let g=u.getSnapshot();if(i&&!p0(g.current,i)){let x=g.groups.length>0?g.groups.some(w=>w.id===i.provider&&w.models.some(I=>I.id===i.model)):g.routable;u.patch({current:i,routable:x})}},[d,i,u]);let p=(0,xe.useCallback)(()=>{u.getSnapshot().status!=="loading"&&(u.patch({status:"loading",error:null}),h0(e).then(x=>{let w=s.current??u.getSnapshot().current??x.default,I=w?x.groups.some(A=>A.id===w.provider&&A.models.some(T=>T.id===w.model)):null;u.set({current:w,routable:I,groups:x.groups,failures:x.failures,status:"ready",pending:null,error:null}),o&&!s.current&&x.default&&l.current(x.default)}).catch(x=>{u.patch({status:"error",error:x instanceof Error?x.message:String(x)})}))},[e,u,o]);(0,xe.useEffect)(()=>{if(d){d.load();return}return p(),e.subscribeRemote(()=>{u.getSnapshot().groups.length===0&&p()})},[e,d,p,u]),(0,xe.useEffect)(()=>{if(!d)return;let g=()=>{let x=d.directory.getSnapshot()?.current;x&&!p0(x,s.current)&&l.current(x)};return g(),d.directory.subscribe(g)},[d]);let f=(0,xe.useCallback)(async g=>{let w=u.getSnapshot().groups.find(A=>A.id===g.provider)?.models.find(A=>A.id===g.model),I={provider:g.provider,model:g.model,...g.reasoningEffort!==void 0?{reasoningEffort:g.reasoningEffort}:w?.reasoning?.defaultEffort!==void 0?{reasoningEffort:w.reasoning.defaultEffort}:{}};u.patch({status:"selecting",pending:I,error:null});try{return t&&await m0(I,{modelBridge:e,sessionId:t}),await l.current(I),u.patch({current:I,routable:!0,status:"ready",pending:null,error:null}),{ok:!0,value:void 0}}catch(A){let T=A instanceof Error?A.message:String(A);return u.patch({status:"error",pending:null,error:T}),{ok:!1,error:{code:"app-center/select-failed",message:T}}}},[e,t,u]),b=(0,xe.useMemo)(()=>e.bindLocale(a.locale||"model"),[e,a.locale]),y=(0,xe.useCallback)((g,x,w)=>{let A=e.getSlotEntries(g)[0];if(A&&typeof A.component=="function"){let q=A.component,_=A.locale?e.bindLocale(A.locale):b;return xe.default.createElement(q,{...x,t:_})}return w&&"fallback"in w?w.fallback:x.model?.name??null},[e,b]),C=(0,xe.useCallback)(g=>{try{let x=e.resolveLocaleText?.(g);if(typeof x=="string")return x}catch{}return typeof g=="string"?g:""},[e]),h=a.component,m=d??{available:!0,directory:u,load:p,select:f};return xe.default.createElement(h,{locked:r,available:m.available,directory:m.directory,load:m.load,select:m.select,resolveText:C,t:b,renderSlot:y,useMobile:fC,useDocumentPortal:hC})}var xf=class extends xe.default.Component{constructor(a){super(a),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?this.props.fallback:this.props.children}};function xC({modelBridge:e,t:a,sessionId:t,value:i,disabled:r=!1,compact:o=!1,autoSelectDefault:n=!0,menuPlacement:l="up",onChange:s,loadCatalogOverride:c,selectModelOverride:d}){let[u,p]=(0,xe.useState)(f0),[f,b]=(0,xe.useState)(!1),[y,C]=(0,xe.useState)(!1),[h,m]=(0,xe.useState)(!1),[g,x]=(0,xe.useState)("root"),[w,I]=(0,xe.useState)(""),[A,T]=(0,xe.useState)(null),q=(0,xe.useRef)(null),_=(0,xe.useRef)(null),K=(0,xe.useCallback)(async()=>{b(!0),T(null);try{let S=await h0(e,c);p(S),n&&!i&&S.default&&s(S.default)}catch(S){T(S instanceof Error?S.message:String(S))}finally{b(!1)}},[e,c,i,s,n]);(0,xe.useEffect)(()=>{K()},[e,c]),(0,xe.useEffect)(()=>{if(!h)return;let S=U=>{q.current&&!q.current.contains(U.target)&&(m(!1),x("root"))},k=U=>{U.key==="Escape"&&(U.preventDefault(),g!=="root"?x("root"):m(!1))};return document.addEventListener("mousedown",S),document.addEventListener("keydown",k),()=>{document.removeEventListener("mousedown",S),document.removeEventListener("keydown",k)}},[h,g]),(0,xe.useEffect)(()=>{h&&g==="model"&&_.current?.focus()},[h,g]);let G=i??u.default,se=(0,xe.useMemo)(()=>u.groups.flatMap(S=>S.models.map(k=>({group:S,model:k}))),[u.groups]),B=(0,xe.useMemo)(()=>{if(G)return se.find(S=>S.group.id===G.provider&&S.model.id===G.model)},[se,G]),W=B?.model.reasoning,Z=G?.reasoningEffort??W?.defaultEffort,oe=(0,xe.useMemo)(()=>{if(!(!W||!Z))return W.efforts.find(S=>S.id===Z)?.name??Z},[W,Z]),$=(0,xe.useMemo)(()=>{let S=w.trim().toLowerCase();return S?u.groups.map(k=>({...k,models:k.models.filter(U=>U.name.toLowerCase().includes(S)||U.id.toLowerCase().includes(S)||k.name.toLowerCase().includes(S))})).filter(k=>k.models.length>0):u.groups},[u.groups,w]),D=async S=>{T(null),C(!0);try{await m0(S,{modelBridge:e,sessionId:t,selectModelOverride:d}),await s(S),m(!1),x("root")}catch(k){T(k instanceof Error?k.message:String(k))}finally{C(!1)}},H=B?.model.name??G?.model??a(f?"modelLoading":"modelDefault"),N=se.length>4;return(0,ce.jsxs)("div",{ref:q,className:o?"dsh-app-center-model-wrap dsh-app-center-model-wrap-compact":"dsh-app-center-model-wrap",children:[(0,ce.jsxs)("button",{type:"button",className:"dsh-app-center-model-trigger",disabled:r||y,"aria-haspopup":"menu","aria-expanded":h,title:oe?`${H} \xB7 ${oe}`:H,onClick:()=>{h?(m(!1),x("root")):(I(""),x(W?"root":"model"),m(!0),K())},children:[(0,ce.jsx)("span",{className:"dsh-app-center-model-name",children:H}),oe&&(0,ce.jsx)("span",{className:"dsh-app-center-model-effort",children:oe}),y?(0,ce.jsx)(Wo,{size:11}):(0,ce.jsx)("svg",{className:"dsh-app-center-model-chevron","data-open":h?"true":void 0,width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ce.jsx)("path",{d:"M4.5 6.25L8 9.75l3.5-3.5"})})]}),h&&(0,ce.jsxs)("div",{className:"dsh-app-center-model-menu","data-placement":l,role:"menu","aria-label":a("modelMenuAria"),children:[g==="root"&&(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>x("model"),children:[(0,ce.jsx)("span",{className:"dsh-app-center-model-row-label",children:a("modelLabel")}),(0,ce.jsx)("span",{className:"dsh-app-center-model-row-val",children:H}),(0,ce.jsx)(gf,{size:12})]}),W&&(0,ce.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>x("effort"),children:[(0,ce.jsx)("span",{className:"dsh-app-center-model-row-label",children:a("modelEffortLabel")}),(0,ce.jsx)("span",{className:"dsh-app-center-model-row-val",children:oe??a("modelEffortDefault")}),(0,ce.jsx)(gf,{size:12})]})]}),g==="model"&&(0,ce.jsxs)(ce.Fragment,{children:[W&&(0,ce.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,ce.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>x("root"),children:["\u2039 ",a("modelLabel")]})}),N&&(0,ce.jsx)("div",{className:"dsh-app-center-model-search-row",children:(0,ce.jsx)("input",{ref:_,type:"text",className:"dsh-app-center-model-search",value:w,placeholder:a("modelSearchPlaceholder"),onChange:S=>I(S.target.value)})}),f&&u.groups.length===0&&(0,ce.jsx)("div",{className:"dsh-app-center-model-status",children:a("modelLoading")}),A&&(0,ce.jsxs)("div",{className:"dsh-app-center-model-err",children:[(0,ce.jsx)("span",{children:A}),(0,ce.jsx)("button",{type:"button",className:"dsh-app-center-model-retry",onClick:()=>void K(),children:a("retryAction")})]}),(0,ce.jsxs)("div",{className:"dsh-app-center-model-groups",children:[$.map(S=>(0,ce.jsxs)("div",{className:"dsh-app-center-model-group",children:[(0,ce.jsx)("div",{className:"dsh-app-center-model-group-title",children:S.name}),S.models.map(k=>{let U=G?.provider===S.id&&G?.model===k.id;return(0,ce.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":U,className:"dsh-app-center-model-opt","data-selected":U?"true":void 0,disabled:y,onClick:()=>{let Y=U?G?.reasoningEffort??k.reasoning?.defaultEffort:k.reasoning?.defaultEffort;D({provider:S.id,model:k.id,...Y?{reasoningEffort:Y}:{}})},children:[(0,ce.jsx)("span",{className:"dsh-app-center-model-opt-name",title:k.name,children:k.name}),U&&(0,ce.jsx)("span",{className:"dsh-app-center-model-check",children:(0,ce.jsx)(ii,{size:13})})]},`${S.id}/${k.id}`)})]},S.id)),!f&&$.length===0&&(0,ce.jsx)("div",{className:"dsh-app-center-model-status",children:a("modelEmpty")})]})]}),g==="effort"&&W&&G&&(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,ce.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>x("root"),children:["\u2039 ",a("modelEffortLabel")]})}),(0,ce.jsx)("div",{className:"dsh-app-center-model-groups",children:W.efforts.map(S=>{let k=Z===S.id;return(0,ce.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":k,className:"dsh-app-center-model-opt","data-selected":k?"true":void 0,disabled:y,onClick:()=>{D({provider:G.provider,model:G.model,reasoningEffort:S.id})},children:[(0,ce.jsx)("span",{className:"dsh-app-center-model-opt-name",children:S.name}),k&&(0,ce.jsx)("span",{className:"dsh-app-center-model-check",children:(0,ce.jsx)(ii,{size:13})})]},S.id)})})]})]})]})}function g0(e){let{modelBridge:a,sessionId:t,value:i,disabled:r=!1,autoSelectDefault:o=!0,onChange:n,loadCatalogOverride:l,selectModelOverride:s}=e,c=(0,xe.useMemo)(()=>!a||l||s?null:a.getNativeModelSlotEntry(),[a,l,s]),d=(0,ce.jsx)(xC,{...e});return a&&c?(0,ce.jsx)(xf,{fallback:d,children:(0,ce.jsx)(gC,{modelBridge:a,entry:c,sessionId:t,value:i,disabled:r,autoSelectDefault:o,onChange:n})}):d}var $a=le(ia(),1);var bf=le(Ge(),1),x0=()=>()=>{},bC=()=>{};function vC(e,a,t){let i=(0,$a.useSyncExternalStore)((0,$a.useCallback)(c=>e?e.subscribeSessions(c):x0(),[e]),(0,$a.useCallback)(()=>e?e.getSessionsSnapshot():void 0,[e])),r=(0,$a.useMemo)(()=>{try{return e?.getTimelineFace(a)}catch{return}},[e,a,i]),o=(0,$a.useSyncExternalStore)((0,$a.useCallback)(c=>r?r.subscribe(c):x0(),[r]),(0,$a.useCallback)(()=>r?r.getSnapshot():bC(),[r])),n=i?.projectionsBySession?.[a]?.values?.timeline,l=i?.byId?.[a]?.running;return{raw:o??n??t,liveRunning:l}}function vf({sessionBridge:e,t:a,sessionId:t,running:i,fallbackTimeline:r,suppressEmptyWorkingPill:o=!1,collapsible:n=!1,defaultCollapsed:l=!1,autoCollapseOnComplete:s=!1,className:c}){let{raw:d,liveRunning:u}=vC(e,t,r),p=u??i,f=(0,$a.useMemo)(()=>a("cancel")==="Cancel"?"en":"zh",[a]),b=(0,$a.useMemo)(()=>cf(d),[d]),y=(0,$a.useMemo)(()=>{if(!b||b.trees.length===0)return null;if(b.activeTreeId){let h=b.trees.find(m=>m.id===b.activeTreeId);if(h)return h}return b.trees[b.trees.length-1]??null},[b]);return!(0,$a.useMemo)(()=>!!(y&&y.tasks.some(h=>h.status!=="retired")),[y])&&!p?o?null:(0,bf.jsx)("p",{className:"dsh-app-center-idle-note",children:a("timelineIdleEmptyDesc")}):(0,bf.jsx)(Sd,{timeline:b??d,running:p,title:y?.title?void 0:a("timelineTitle"),locale:f,collapsible:n,defaultCollapsed:l,autoCollapseOnComplete:s,suppressEmptyWorkingPill:o,className:c})}var De=le(ia(),1);function yC(e,a,t=16e3){if(e.length===0||a<=0)return new Float32Array(0);if(a===t)return e;let i=a/t,r=Math.max(1,Math.round(e.length/i)),o=new Float32Array(r);for(let n=0;n<r;n+=1){let l=n*i,s=Math.floor(l),c=Math.min(s+1,e.length-1),d=l-s;o[n]=e[s]*(1-d)+e[c]*d}return o}function wC(e,a=16e3){let o=e.length*2,n=new ArrayBuffer(44+o),l=new DataView(n),s=(d,u)=>{for(let p=0;p<u.length;p+=1)l.setUint8(d+p,u.charCodeAt(p))};s(0,"RIFF"),l.setUint32(4,36+o,!0),s(8,"WAVE"),s(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,a,!0),l.setUint32(28,a*1*2,!0),l.setUint16(32,1*2,!0),l.setUint16(34,16,!0),s(36,"data"),l.setUint32(40,o,!0);let c=44;for(let d=0;d<e.length;d+=1){let u=Math.max(-1,Math.min(1,e[d])),p=u<0?Math.round(u*32768):Math.round(u*32767);l.setInt16(c,p,!0),c+=2}return new Uint8Array(n)}function SC(e){let t=[];for(let i=0;i<e.length;i+=32768){let r=e.subarray(i,Math.min(i+32768,e.length)),o="";for(let n=0;n<r.length;n+=1)o+=String.fromCharCode(r[n]);t.push(o)}return btoa(t.join(""))}function LC(e){let a=0;for(let r of e)a+=r.length;let t=new Float32Array(a),i=0;for(let r of e)t.set(r,i),i+=r.length;return t}async function yf(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let a=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),t=window.AudioContext||window.webkitAudioContext;if(!t){for(let d of a.getTracks())d.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let i=new t;if(i.state==="suspended")try{await i.resume()}catch{}let r=i.createMediaStreamSource(a),o=i.createScriptProcessor(4096,1,1),n=i.createGain();n.gain.value=0;let l=[],s=!0;o.onaudioprocess=d=>{if(!s)return;let u=d.inputBuffer.getChannelData(0),p=new Float32Array(u.length);if(p.set(u),l.push(p),e){let f=0;for(let y=0;y<u.length;y+=1)f+=u[y]*u[y];let b=Math.sqrt(f/Math.max(1,u.length));e(Math.min(1,b*5))}},r.connect(o),o.connect(n),n.connect(i.destination);let c=()=>{s=!1;try{o.disconnect()}catch{}try{r.disconnect()}catch{}try{n.disconnect()}catch{}for(let d of a.getTracks())try{d.stop()}catch{}try{i.close()}catch{}};return{cancel:()=>{c()},stop:async()=>{let d=i.sampleRate||48e3;c();let u=LC(l),p=yC(u,d,16e3),f=p.length/16e3;if(f<.25)throw new Error("RECORDING_TOO_SHORT");let b=wC(p,16e3);return{audioBase64:SC(b),durationSeconds:f,byteLength:b.byteLength}}}}var Fe=le(Ge(),1);function b0(){if(typeof globalThis>"u")return null;let e=globalThis.DSHApp;return e?.stt&&typeof e.stt.recordStart=="function"&&typeof e.stt.recordStop=="function"?e.stt:null}var v0=320,CC=2800;function gl({speechBridge:e,t:a,speechAvailable:t,disabled:i=!1,compact:r=!1,mode:o="hybrid",variant:n="pill",transcribeAudioOverride:l,onTranscript:s}){let[c,d]=(0,De.useState)("idle"),[u,p]=(0,De.useState)("hold"),[f,b]=(0,De.useState)(0),[y,C]=(0,De.useState)(0),[h,m]=(0,De.useState)(null),[g,x]=(0,De.useState)(0),w=(0,De.useRef)(null),I=(0,De.useRef)("idle"),A=(0,De.useRef)("hold"),T=(0,De.useRef)(0),q=(0,De.useRef)("none"),_=(0,De.useRef)(null),K=(0,De.useRef)(null),G=(0,De.useRef)(0);I.current=c,A.current=u,(0,De.useEffect)(()=>{if(e)return e.subscribeRemote(()=>x(V=>V+1))},[e]);let se=!!b0(),B=t&&(!!l||(e?e.hasSpeechRemote():!1))||se,W=(0,De.useCallback)(()=>{_.current!==null&&(window.clearInterval(_.current),_.current=null)},[]),Z=(0,De.useCallback)(()=>{K.current!==null&&(window.clearTimeout(K.current),K.current=null)},[]),oe=(0,De.useCallback)((V,ue)=>{Z(),m({short:V,detail:ue||V}),d("error"),K.current=window.setTimeout(()=>{m(null),d(F=>F==="error"?"idle":F)},CC)},[Z]),$=(0,De.useCallback)(V=>{V&&(V.kind==="browser"?V.session.cancel():(V.pollTimer!==null&&window.clearInterval(V.pollTimer),V.api.recordCancel?.().catch(()=>{})))},[]);(0,De.useEffect)(()=>()=>{W(),Z(),$(w.current),w.current=null},[$,W,Z]);let D=(0,De.useCallback)(async()=>{W();let V=w.current;if(w.current=null,!V){d("idle"),C(0),b(0);return}d("transcribing"),b(0);try{let ue="";if(V.kind==="helper"){V.pollTimer!==null&&window.clearInterval(V.pollTimer);let F=await V.api.recordStop({transcribe:!0});typeof F?.text=="string"&&F.text.trim()?ue=F.text.trim():typeof F?.wavBase64=="string"&&F.wavBase64&&(ue=l?await l(F.wavBase64):e?await e.transcribeAudio(F.wavBase64):"")}else{let F=await V.session.stop();ue=l?await l(F.audioBase64):e?await e.transcribeAudio(F.audioBase64):""}ue?(m(null),d("idle"),s(ue)):oe(a("voiceEmptyResult"))}catch(ue){let F=ue instanceof Error?ue.message:String(ue);F==="RECORDING_TOO_SHORT"?oe(a("voiceTooShort")):F==="SPEECH_UNAVAILABLE"?oe(a("voiceUnavailable")):oe(a("voiceErrorShort"),Pt(a,"voiceError",{error:F}))}finally{C(0)}},[W,e,s,oe,a,l]),H=(0,De.useCallback)(()=>{W(),Z(),I.current==="starting"&&(q.current="cancel"),$(w.current),w.current=null,m(null),d("idle"),b(0),C(0)},[$,Z,W]),N=(0,De.useCallback)(async V=>{if(!(i||!B)&&!(I.current!=="idle"&&I.current!=="error")){Z(),m(null),b(0),C(0),p(V),A.current=V,q.current="none",T.current=Date.now(),d("starting");try{let ue,F=b0();if(F)try{await F.recordStart();let O=typeof F.recordLevel=="function"?window.setInterval(()=>{F.recordLevel?.().then(X=>{typeof X?.level=="number"&&b(X.level)}).catch(()=>{})},120):null;ue={kind:"helper",api:F,pollTimer:O}}catch{ue={kind:"browser",session:await yf(X=>b(X))}}else ue={kind:"browser",session:await yf(X=>b(X))};let L=q.current;if(q.current="none",L==="cancel"){$(ue),d("idle");return}if(w.current=ue,G.current=Date.now(),L==="finish"){await D();return}L==="lock"&&(p("locked"),A.current="locked"),d("recording"),W(),_.current=window.setInterval(()=>{C((Date.now()-G.current)/1e3)},100)}catch(ue){q.current="none";let F=ue instanceof Error?ue.message:String(ue);/Permission|NotAllowed|denied/i.test(F)?oe(a("voicePermissionDenied"),F):oe(a("voiceErrorShort"),Pt(a,"voiceError",{error:F}))}}},[$,B,Z,W,i,D,oe,a]);(0,De.useEffect)(()=>{if(c!=="recording"||u!=="locked")return;let V=ue=>{ue.key==="Escape"&&(ue.preventDefault(),H())};return window.addEventListener("keydown",V),()=>window.removeEventListener("keydown",V)},[c,u,H]);let S=(0,De.useCallback)(V=>{if(!(V.button!==0&&V.pointerType==="mouse")&&(V.preventDefault(),!(i||!B||I.current==="transcribing"))){if(I.current==="recording"&&A.current==="locked"){D();return}if(I.current==="starting"&&A.current==="locked"){H();return}if(o==="toggle"){N("locked");return}try{V.currentTarget.setPointerCapture(V.pointerId)}catch{}N("hold")}},[N,H,B,i,D,o]),k=(0,De.useCallback)(V=>{try{V.currentTarget.hasPointerCapture(V.pointerId)&&V.currentTarget.releasePointerCapture(V.pointerId)}catch{}if(o==="toggle"||A.current==="locked")return;let ue=Date.now()-T.current;if(I.current==="starting"){o==="hybrid"&&ue<v0?(q.current="lock",p("locked"),A.current="locked"):q.current="cancel";return}I.current==="recording"&&(o==="hybrid"&&ue<v0?(p("locked"),A.current="locked"):D())},[D,o]),U=(0,De.useCallback)(V=>{if(V.key==="Escape"&&(I.current==="recording"||I.current==="starting")){V.preventDefault(),H();return}(V.key===" "||V.key==="Enter")&&!V.repeat&&(V.preventDefault(),I.current==="recording"?D():(I.current==="idle"||I.current==="error")&&N(o==="hold"?"hold":"locked"))},[N,H,D,o]),Y=(0,De.useCallback)(V=>{o==="hold"&&(V.key===" "||V.key==="Enter")&&(V.preventDefault(),I.current==="recording"&&D())},[D,o]),P=a(o==="hold"?"voiceHoldOnlyLabel":o==="toggle"?"voiceToggleOnlyLabel":"voiceHoldLabel"),z=c==="recording"&&u==="locked",Q=c==="recording"&&u==="hold",ee=B?c==="recording"?z?"recording-locked":"recording":c:"unavailable",me=B?c==="error"&&h?h.detail:z?a("voiceTapStopLabel"):Q?a("voiceReleaseLabel"):o==="hybrid"?a("voiceHybridHint"):P:a("voiceUnavailable"),Ie=[.55,.95,.72,1,.6],ta=n==="icon"&&(c==="idle"||!B);return(0,Fe.jsxs)("span",{className:["dsh-app-center-voice-capsule",r?"dsh-app-center-voice-capsule-compact":"",ta?"dsh-app-center-voice-capsule-icon":""].filter(Boolean).join(" "),"data-state":ee,title:me,children:[(0,Fe.jsx)("button",{type:"button",className:"dsh-app-center-voice-main",disabled:i||!B||c==="transcribing","aria-label":me,"aria-pressed":c==="recording",onPointerDown:S,onPointerUp:k,onPointerCancel:()=>{A.current!=="locked"&&H()},onKeyDown:U,onKeyUp:Y,children:c==="starting"||c==="transcribing"?(0,Fe.jsxs)(Fe.Fragment,{children:[(0,Fe.jsx)(Wo,{size:13}),(0,Fe.jsx)("span",{className:"dsh-app-center-voice-text",children:a(c==="starting"?"voiceStartingLabel":"voiceTranscribing")})]}):c==="recording"?(0,Fe.jsxs)(Fe.Fragment,{children:[z?(0,Fe.jsx)("span",{className:"dsh-app-center-voice-stop-dot","aria-hidden":"true",children:(0,Fe.jsx)(d0,{size:9})}):(0,Fe.jsx)("span",{className:"dsh-app-center-voice-rec-dot","aria-hidden":"true"}),(0,Fe.jsx)("span",{className:"dsh-app-center-voice-bars","aria-hidden":"true",children:Ie.map((V,ue)=>{let F=Math.round(4+Math.min(1,f*V+.14)*10);return(0,Fe.jsx)("span",{className:"dsh-app-center-voice-bar",style:{height:`${F}px`}},ue)})}),(0,Fe.jsxs)("span",{className:"dsh-app-center-voice-timer dsh-app-center-num",children:[y.toFixed(1),"s"]}),(0,Fe.jsx)("span",{className:"dsh-app-center-voice-hint",children:a(z?"voiceTapStopLabel":"voiceReleaseLabel")})]}):c==="error"&&h?(0,Fe.jsxs)(Fe.Fragment,{children:[(0,Fe.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Fe.jsx)("circle",{cx:"8",cy:"8",r:"6"}),(0,Fe.jsx)("path",{d:"M8 5v3.5M8 11h.01"})]}),(0,Fe.jsx)("span",{className:"dsh-app-center-voice-text",role:"alert",children:h.short})]}):(0,Fe.jsxs)(Fe.Fragment,{children:[(0,Fe.jsx)(u0,{size:ta?15:14}),!ta&&(0,Fe.jsx)("span",{className:"dsh-app-center-voice-text",children:B?P:a("voiceUnavailable")})]})}),z&&(0,Fe.jsx)("button",{type:"button",className:"dsh-app-center-voice-cancel","aria-label":a("voiceCancelLabel"),title:a("voiceCancelLabel"),onClick:V=>{V.stopPropagation(),H()},children:(0,Fe.jsx)(Id,{size:11})})]})}var zt=le(Ge(),1);function kC(e){return e?{phase:e.phase==="tool"||e.phase==="subagent"?e.phase:"thinking",toolName:e.toolName,detail:e.detail,activeSubagents:e.activeSubagents,recentActions:e.recentActions}:null}function w0(e,a,t){if(t&&e.length<t.minCount)return a?{messages:[...e,{id:t.id,role:"user",text:t.text}],nextOptimistic:t}:{messages:e.length>0?e:[{id:t.id,role:"user",text:t.text}],nextOptimistic:null};if(a&&e.length>0){let i=e.length-1,r=e[i];if(r.role==="assistant"&&!r.streaming){let o=e.slice();return o[i]={...r,streaming:!0},{messages:o,nextOptimistic:null}}}return{messages:e,nextOptimistic:null}}function S0({sessionBridge:e,modelBridge:a,speechBridge:t,t:i,sessionId:r,appName:o,initialPrompt:n,isRunning:l,isCompleted:s,elapsedSec:c,lastError:d,notice:u,messages:p,lastAssistantText:f,fallbackNarrative:b,liveActivity:y,fallbackTimeline:C,approvalNode:h,askNode:m,compactMode:g=!1,steerText:x,sendingSteer:w,stopping:I,speechAvailable:A=!1,transcribeAudioOverride:T,onSteerChange:q,onSendSteer:_,onStop:K,selectedModel:G,onModelChange:se,loadCatalogOverride:B,selectModelOverride:W,launching:Z=!1,onLaunchBuiltApp:oe,onOpenAppDetail:$,triggers:D,contextChips:H,onRemoveContextChip:N,onAddContextChip:S}){let k=(0,y0.useMemo)(()=>i("cancel")==="Cancel"?"en":"zh",[i]),U=l&&!m&&!h,Y=(f??"").trim(),P=ee=>{let me=x.trim();q(me?`${me} ${ee}`:ee)},z=e?(0,zt.jsx)(vf,{sessionBridge:e,t:i,sessionId:r,running:l,fallbackTimeline:C,suppressEmptyWorkingPill:U||!!Y,collapsible:!0,defaultCollapsed:s&&!l,autoCollapseOnComplete:!0}):C!=null?(0,zt.jsx)(vf,{t:i,sessionId:r,running:l,fallbackTimeline:C,suppressEmptyWorkingPill:!0,collapsible:!0,defaultCollapsed:s&&!l,autoCollapseOnComplete:!0}):null,Q=(0,zt.jsxs)(zt.Fragment,{children:[(0,zt.jsx)(g0,{modelBridge:a,t:i,sessionId:r,value:G,compact:!0,disabled:w,onChange:se,loadCatalogOverride:B,selectModelOverride:W}),(t||T)&&(0,zt.jsx)(gl,{speechBridge:t,t:i,speechAvailable:A,variant:"icon",compact:!0,disabled:w,transcribeAudioOverride:T,onTranscript:P})]});return(0,zt.jsx)("div",{className:g?"dsh-app-center-build-container dsh-app-center-build-container-compact":"dsh-app-center-build-container",children:(0,zt.jsx)(qv,{mode:"build",locale:k,compactMode:g,stepDisplayMode:"concise",collapsedReplyMode:"final-only",timelineAutoCollapse:!0,showHeader:!1,appName:o,initialPrompt:n,messages:p,lastAssistantText:f,fallbackNarrative:b,liveActivity:kC(y),customTimelineNode:z,approvalNode:h,askNode:m,isRunning:l,isCompleted:s,elapsedSec:c,lastError:d,notice:u,launching:Z,onLaunchBuiltApp:oe,onOpenAppDetail:$,completionTitle:o||i("studioCompletionTitle"),completionDescription:i("studioCompletionDesc"),showComposer:!0,showVoice:!1,inputValue:x,onInputChange:q,onSend:(ee,me)=>_(ee,me),onStop:K,sending:w,stopping:I,placeholder:i("studioSteerPlaceholder"),composerTrailing:Q,triggers:D,triggerPlacement:"above",contextChips:H,onRemoveContextChip:N,onAddContextChip:S})})}var L0=`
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

.dsh-app-center-button-tonal-accent {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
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
  .dsh-app-center-button-tonal-accent:hover:not(:disabled) {
    background: color-mix(in srgb, var(--ui-accent) 16%, transparent);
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
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.dsh-app-center-starter-card {
  appearance: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 13px 14px;
  border: 0;
  border-radius: 12px;
  background: color-mix(in srgb, var(--ui-bg-subtle) 44%, var(--ui-bg-base));
  box-shadow: 0 0 0 1px var(--ui-line-hairline), var(--ui-shadow-xs);
  color: var(--ui-ink-1);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    box-shadow var(--ui-dur) var(--ui-ease),
    transform var(--ui-dur) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-starter-card:hover {
    background: color-mix(in srgb, var(--ui-bg-subtle) 70%, var(--ui-bg-base));
    box-shadow: var(--ui-shadow-card-hover);
    transform: translateY(-1px);
  }
  .dsh-app-center-starter-card:hover .dsh-app-center-starter-arrow {
    opacity: 1;
    transform: translate(1px, -1px);
  }
}

.dsh-app-center-starter-card-head {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-app-center-starter-icon {
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: 7px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dsh-app-center-starter-title {
  flex: 1;
  min-width: 0;
  font-size: 13px;
  line-height: 18px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-starter-arrow {
  flex: none;
  color: var(--ui-ink-3);
  opacity: 0;
  transition: opacity var(--ui-dur-fast) var(--ui-ease), transform var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-starter-desc {
  margin: 0;
  font-size: 12px;
  line-height: 17.5px;
  color: var(--ui-ink-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.dsh-app-center-starter-meta {
  margin-top: auto;
  padding-top: 2px;
  font-size: 11px;
  color: var(--ui-ink-4);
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

/* ---- Version B App Library Grid (3-Col Equal-Height Elevated Cards) ---- */

.dsh-app-center-library-stack {
  display: flex;
  flex-direction: column;
  gap: 18px;
  container-type: inline-size;
  container-name: home-grid;
}

.dsh-app-center-app-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  align-items: stretch;
}

.dsh-app-center-app-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 15px 16px 12px;
  border: 0;
  border-radius: 14px;
  background: color-mix(in srgb, var(--ui-bg-subtle) 78%, var(--ui-bg-base));
  box-shadow: 0 0 0 1px var(--ui-line-hairline);
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    box-shadow var(--ui-dur) var(--ui-ease),
    transform var(--ui-dur) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-app-card:hover {
    background: var(--ui-bg-subtle);
    --dsw-elevation-stroke-color: var(--ui-line-1);
    box-shadow: var(--dsw-elevation-soft, 0 0 0 1px var(--ui-line-1));
    transform: translateY(-1px);
  }
}

.dsh-app-center-app-card-top {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
}

.dsh-app-center-card-open-btn {
  flex: none;
  margin-top: 1px;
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

.dsh-app-center-squircle-md {
  width: 40px;
  height: 40px;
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
  gap: 6px;
  min-width: 0;
}

.dsh-app-center-app-name {
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-form-meta {
  font-size: 11.5px;
  color: var(--ui-ink-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-app-center-app-desc {
  margin: 3px 0 0;
  min-height: 36px;
  font-size: 12.5px;
  line-height: 18px;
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
  gap: 8px;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--ui-line-hairline);
  min-width: 0;
}

.dsh-app-center-app-foot .dsh-app-center-status-inline {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
}

.dsh-app-center-app-foot-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: none;
}

.dsh-app-center-app-foot-actions .dsh-app-center-button-ghost {
  color: var(--ui-ink-3);
  padding: 0 7px;
}

.dsh-app-center-app-foot-actions .dsh-app-center-button-icon.dsh-app-center-button-sm {
  padding: 0;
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

.dsh-app-center-voice-capsule-icon {
  width: 30px;
  border-radius: 999px;
  flex: none;
}

.dsh-app-center-voice-capsule-compact.dsh-app-center-voice-capsule-icon {
  width: 28px;
  height: 28px;
  border-radius: 999px;
}

.dsh-app-center-voice-capsule-icon .dsh-app-center-voice-main {
  width: 100%;
  padding: 0;
}

.dsh-app-center-voice-capsule[data-state='idle'] {
  border-radius: var(--dsw-radius-sm, 8px);
}

.dsh-app-center-voice-capsule-icon[data-state='idle'] {
  border-radius: 999px;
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
  max-width: 260px;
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

:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled, .dui-root.dui-trigger-popover-portaled) .dui-num { font-variant-numeric: tabular-nums; }
.dsh-app-center-page .dui-mono { font-family: var(--dui-font-mono); font-size: 12px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-spinner { flex: none; animation: dsh-app-center-spin 960ms linear infinite; }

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

.dsh-app-center-page .dui-btn,
.dui-root.dui-history-drawer-portaled .dui-btn {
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
.dsh-app-center-page .dui-btn-sm,
.dui-root.dui-history-drawer-portaled .dui-btn-sm { height: var(--dui-control-sm-h); padding: 0 10px; font-size: 12px; }
.dsh-app-center-page .dui-btn-xs,
.dui-root.dui-history-drawer-portaled .dui-btn-xs { height: 24px; padding: 0 8px; font-size: 12px; border-radius: 6px; }
.dsh-app-center-page .dui-btn-primary,
.dui-root.dui-history-drawer-portaled .dui-btn-primary { background: var(--dui-accent); color: var(--dui-on-solid); }
.dsh-app-center-page .dui-btn-primary:hover:not(:disabled),
.dui-root.dui-history-drawer-portaled .dui-btn-primary:hover:not(:disabled) { background: var(--dui-accent-hover); }
.dsh-app-center-page .dui-btn-subtle,
.dui-root.dui-history-drawer-portaled .dui-btn-subtle { background: var(--dui-bg-subtle); color: var(--dui-ink-1); }
.dsh-app-center-page .dui-btn-subtle:hover:not(:disabled),
.dui-root.dui-history-drawer-portaled .dui-btn-subtle:hover:not(:disabled) { background: var(--dui-bg-hover); }
.dsh-app-center-page .dui-btn-ghost,
.dui-root.dui-history-drawer-portaled .dui-btn-ghost { background: transparent; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-btn-ghost:hover:not(:disabled),
.dui-root.dui-history-drawer-portaled .dui-btn-ghost:hover:not(:disabled) { background: var(--dui-bg-hover); color: var(--dui-ink-1); }
.dsh-app-center-page .dui-btn-danger,
.dui-root.dui-history-drawer-portaled .dui-btn-danger { background: var(--dui-danger-soft); color: var(--dui-danger); }
.dsh-app-center-page .dui-btn:disabled,
.dui-root.dui-history-drawer-portaled .dui-btn:disabled { opacity: 0.44; cursor: not-allowed; }

.dsh-app-center-page .dui-icon-btn,
.dui-root.dui-history-drawer-portaled .dui-icon-btn {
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
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-icon-btn:hover:not(:disabled),
.dui-root.dui-history-drawer-portaled .dui-icon-btn:hover:not(:disabled) { background: var(--dui-bg-hover); color: var(--dui-ink-1); }
.dsh-app-center-page .dui-icon-btn:disabled,
.dui-root.dui-history-drawer-portaled .dui-icon-btn:disabled { opacity: 0.4; cursor: not-allowed; }
.dsh-app-center-page .dui-icon-btn-sm,
.dui-root.dui-history-drawer-portaled .dui-icon-btn-sm { width: 28px; height: 28px; }
.dsh-app-center-page .dui-icon-btn-xs,
.dui-root.dui-history-drawer-portaled .dui-icon-btn-xs { width: 22px; height: 22px; }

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
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-count { font-size: 11px; padding: 1px 5px; border-radius: 999px; background: var(--dui-bg-subtle); color: var(--dui-ink-3); }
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
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-unread-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--dui-accent);
  flex: none;
}
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-running-pill {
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
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-panel {
  display: flex;
  flex-direction: column;
  min-height: 0;
  max-height: inherit;
  height: 100%;
  background: var(--dui-bg-base);
  color: var(--dui-ink-1);
}
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-drawer-head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--dui-line-hairline);
}
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-drawer-head-left { display: flex; align-items: center; gap: 6px; min-width: 0; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-drawer-title { font-size: 12.5px; font-weight: 600; color: var(--dui-ink-2); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-controls {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--dui-line-hairline);
  background: var(--dui-bg-base);
}
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-search-box {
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
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-search-box:focus-within {
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-accent), 0 0 0 3px var(--dui-accent-soft);
}
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-search-icon { flex: none; color: var(--dui-ink-3); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-search-input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 12.5px;
}
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-search-input::placeholder { color: var(--dui-ink-4); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-scopes { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-scope-pill {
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
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-scope-pill:hover { background: var(--dui-bg-hover); color: var(--dui-ink-1); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-scope-pill[data-active='true'] { background: var(--dui-bg-selected); color: var(--dui-ink-1); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-list { flex: 1; min-height: 0; overflow-y: auto; padding: 6px; display: flex; flex-direction: column; gap: 8px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-group { display: flex; flex-direction: column; gap: 2px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-group-head { display: flex; align-items: center; justify-content: space-between; padding: 4px 8px 2px; font-size: 11px; font-weight: 500; color: var(--dui-ink-3); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-group-count { font-size: 11px; color: var(--dui-ink-4); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-empty { padding: 22px 12px; text-align: center; font-size: 12.5px; color: var(--dui-ink-3); display: flex; flex-direction: column; align-items: center; gap: 8px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-empty-text { margin: 0; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item { display: flex; align-items: center; gap: 4px; border-radius: var(--dui-radius-sm); transition: background-color var(--dui-dur-fast) var(--dui-ease); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item:hover,
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item[data-highlighted='true'] { background: var(--dui-bg-hover); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item[data-active='true'] { background: var(--dui-bg-selected); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-main {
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
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-title-wrap { display: inline-flex; align-items: center; gap: 5px; min-width: 0; flex: 1; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-pin-badge { flex: none; color: var(--dui-accent); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-title { font-size: 13px; font-weight: 500; color: var(--dui-ink-1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item[data-active='true'] .dui-history-item-title,
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item[data-unread='true'] .dui-history-item-title { font-weight: 600; color: var(--dui-ink-1); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-meta { flex: none; display: inline-flex; align-items: center; gap: 5px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-count { font-size: 10.5px; padding: 1px 5px; border-radius: 999px; background: var(--dui-bg-subtle); color: var(--dui-ink-3); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-time { flex: none; font-size: 11px; color: var(--dui-ink-3); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-sub { display: flex; align-items: center; gap: 6px; min-width: 0; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-scope { flex: none; font-size: 11px; color: var(--dui-ink-3); background: var(--dui-bg-subtle); padding: 0 5px; border-radius: 4px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-preview { font-size: 12px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-actions { flex: none; display: inline-flex; align-items: center; gap: 2px; margin-right: 4px; opacity: 0; transition: opacity var(--dui-dur-fast) var(--dui-ease); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item:hover .dui-history-item-actions,
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item:focus-within .dui-history-item-actions,
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item[data-active='true'] .dui-history-item-actions,
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item[data-highlighted='true'] .dui-history-item-actions { opacity: 1; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-rename-row { flex: 1; min-width: 0; display: flex; align-items: center; gap: 4px; padding: 4px 6px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-rename-input {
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
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-delete-confirm { flex: none; display: inline-flex; align-items: center; gap: 4px; padding-right: 6px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-more-wrap { padding: 4px 2px 2px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-more-btn { width: 100%; justify-content: center; }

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
.dsh-app-center-page .dui-dot,
.dui-root.dui-history-drawer-portaled .dui-dot { width: 6px; height: 6px; border-radius: 999px; background: var(--dui-ink-4); display: inline-block; flex: none; }
.dsh-app-center-page .dui-dot[data-state='ok'],
.dui-root.dui-history-drawer-portaled .dui-dot[data-state='ok'] { background: var(--dui-success); }
.dsh-app-center-page .dui-dot[data-state='accent'],
.dui-root.dui-history-drawer-portaled .dui-dot[data-state='accent'] { background: var(--dui-accent); }
.dsh-app-center-page .dui-dot[data-state='warn'],
.dui-root.dui-history-drawer-portaled .dui-dot[data-state='warn'] { background: var(--dui-warn); }
.dsh-app-center-page .dui-dot[data-state='error'],
.dui-root.dui-history-drawer-portaled .dui-dot[data-state='error'] { background: var(--dui-danger); }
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
.dsh-app-center-page .dui-composer-row { display: flex; align-items: center; justify-content: space-between; flex-wrap: nowrap; gap: 10px; padding: 2px 8px 7px 12px; }
.dsh-app-center-page .dui-composer-tools { display: flex; align-items: center; gap: 4px; flex: 1 1 auto; min-width: 0; }
.dsh-app-center-page .dui-composer-trailing { display: flex; align-items: center; gap: 6px; flex: 0 1 auto; min-width: 0; }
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
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-search-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--dui-line-hairline);
}
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-search-icon { flex: none; color: var(--dui-ink-3); }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-search {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 12.5px;
}
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-search::placeholder { color: var(--dui-ink-4); }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-list {
  max-height: 248px;
  overflow-y: auto;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-group { display: flex; flex-direction: column; gap: 1px; }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-group-label {
  padding: 4px 8px 3px;
  font-size: 11px;
  font-weight: 500;
  color: var(--dui-ink-3);
  user-select: none;
}
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-option {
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
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-option:hover:not(:disabled) { background: var(--dui-bg-hover); }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-option[data-selected='true'] { background: var(--dui-bg-selected); }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-option-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-option-name { font-size: 12.5px; font-weight: 500; color: var(--dui-ink-1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-option-desc { font-size: 11.5px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-option-check { flex: none; color: var(--dui-accent); display: inline-flex; align-items: center; }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-empty { padding: 14px 10px; text-align: center; font-size: 12px; color: var(--dui-ink-3); }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-effort-section {
  padding: 8px 10px 9px;
  border-top: 1px solid var(--dui-line-hairline);
  background: var(--dui-bg-subtle);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-effort-title { font-size: 11px; font-weight: 500; color: var(--dui-ink-3); }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-effort-pills { display: flex; flex-wrap: wrap; gap: 4px; }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-effort-pill {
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
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-effort-pill:hover:not(:disabled) {
  background: var(--dui-bg-hover);
  color: var(--dui-ink-1);
}
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-effort-pill[data-active='true'] {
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

/* ---- Agent-Native App Center Hub Home (\u968F\u8BB0 HomeHub Inspired) ---- */

.dsh-app-center-home-scroll {
  padding: 24px clamp(20px, 3.5vw, 40px) 64px;
}

.dsh-app-center-container.dsh-app-center-home-stack {
  max-width: 1080px;
}

.dsh-app-center-home-stack {
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.dsh-app-center-topbar-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-3);
  font-size: 11px;
  font-weight: 500;
}

.dsh-app-center-hub-running-pill {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 10px;
  border: 0;
  border-radius: 999px;
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  user-select: none;
  transition: background-color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-hub-running-pill:hover {
  background: color-mix(in srgb, var(--ui-accent) 16%, transparent);
}

.dsh-app-center-hub-hero {
  width: 100%;
  max-width: 760px;
  margin: 14px auto 2px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-hub-hero-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 4px;
}

.dsh-app-center-hub-hero-title-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 4px 12px 4px 14px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-hub-hero-title-btn:hover {
    background: var(--ui-bg-hover);
  }
  .dsh-app-center-hub-hero-title-btn:hover .dsh-app-center-hub-hero-title-cue {
    opacity: 0.9;
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-hub-hero-title {
  margin: 0;
  font-size: 21px;
  line-height: 29px;
  font-weight: 600;
  letter-spacing: -0.022em;
  color: var(--ui-ink-1);
}

.dsh-app-center-hub-hero-title-cue {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ui-ink-3);
  opacity: 0.55;
  transition:
    transform var(--ui-dur) var(--ui-ease),
    opacity var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-hub-hero-title-btn[data-open='true'] .dsh-app-center-hub-hero-title-cue {
  transform: rotate(180deg);
  opacity: 0.9;
  color: var(--ui-accent);
}

.dsh-app-center-hub-hero-sub {
  margin: 0;
  max-width: 560px;
  font-size: 13px;
  line-height: 19px;
  color: var(--ui-ink-3);
}

.dsh-app-center-hub-composer-wrap {
  width: 100%;
}

/* Elevated Hero Composer Surface (DSH native dark-mode-safe tokens, zero white-glow shadow) */
.dsh-app-center-page .dsh-app-center-hub-composer-wrap .dui-composer[data-variant='hero'] .dui-composer-card,
.dsh-app-center-page .dsh-app-center-hub-empty-inner .dui-composer[data-variant='hero'] .dui-composer-card {
  max-width: none;
  border-radius: 16px;
  --dsw-elevation-stroke-color: var(--ui-line-1);
  background: var(--dsw-specific-input-major, color-mix(in srgb, var(--ui-bg-subtle) 85%, var(--ui-bg-base)));
  box-shadow: var(--dsw-elevation-soft, 0 0 0 1px var(--ui-line-1));
  transition:
    background-color var(--ui-dur) var(--ui-ease),
    box-shadow var(--ui-dur) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-page .dsh-app-center-hub-composer-wrap .dui-composer[data-variant='hero'] .dui-composer-card:hover,
  .dsh-app-center-page .dsh-app-center-hub-empty-inner .dui-composer[data-variant='hero'] .dui-composer-card:hover {
    --dsw-elevation-stroke-color: var(--ui-line-2);
    box-shadow: var(--dsw-elevation-soft, 0 0 0 1px var(--ui-line-2));
  }
}

.dsh-app-center-page .dsh-app-center-hub-composer-wrap .dui-composer[data-variant='hero'] .dui-composer-card:focus-within,
.dsh-app-center-page .dsh-app-center-hub-empty-inner .dui-composer[data-variant='hero'] .dui-composer-card:focus-within {
  --dsw-elevation-stroke-color: color-mix(in srgb, var(--ui-accent) 72%, var(--ui-line-2));
  background: var(--dsw-specific-input-major, var(--ui-bg-subtle));
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--ui-accent) 78%, var(--ui-line-2)),
    0 0 0 3.5px var(--ui-accent-soft),
    var(--dsw-elevation-soft, 0 0 0 1px var(--ui-accent));
}

.dsh-app-center-page .dsh-app-center-hub-composer-wrap .dui-composer[data-variant='hero'] .dui-composer-scroll,
.dsh-app-center-page .dsh-app-center-hub-empty-inner .dui-composer[data-variant='hero'] .dui-composer-scroll {
  padding: 16px 18px 8px;
}

.dsh-app-center-page .dsh-app-center-hub-composer-wrap .dui-composer[data-variant='hero'] .dui-composer-row,
.dsh-app-center-page .dsh-app-center-hub-empty-inner .dui-composer[data-variant='hero'] .dui-composer-row {
  padding: 6px 12px 12px 14px;
}

.dsh-app-center-hub-composer-left {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
  flex-wrap: nowrap;
}

.dsh-app-center-trigger-pill {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--ui-radius-sm);
  background: transparent;
  color: var(--ui-ink-3);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  flex: none;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-trigger-pill:hover:not(:disabled) {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-trigger-pill[data-active='true'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-trigger-pill:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.dsh-app-center-trigger-pill-glyph {
  font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 12px;
  font-weight: 600;
  opacity: 0.8;
}

/* ---- On-Demand Hero Smart Recommendations Drawer (Zero-Bounce Collapse) ---- */

.dsh-app-center-smart-recs-collapse {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  pointer-events: none;
  margin-top: -8px;
  transition:
    grid-template-rows var(--ui-dur-collapse) var(--ui-ease),
    opacity var(--ui-dur) var(--ui-ease),
    margin-top var(--ui-dur-collapse) var(--ui-ease);
}

.dsh-app-center-smart-recs-collapse[data-open='true'] {
  grid-template-rows: 1fr;
  opacity: 1;
  pointer-events: auto;
  margin-top: -2px;
}

.dsh-app-center-smart-recs-inner {
  min-height: 0;
  overflow: hidden;
  padding: 1px;
}

.dsh-app-center-smart-recs {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px 12px 12px;
  border-radius: 14px;
  background: color-mix(in srgb, var(--ui-bg-subtle) 72%, var(--ui-bg-base));
  box-shadow: 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-smart-recs-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-app-center-smart-recs-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
  min-width: 0;
}

.dsh-app-center-smart-rec-tab {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 25px;
  padding: 0 9px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--ui-ink-3);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-smart-rec-tab:hover {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-smart-rec-tab[data-active='true'] {
  background: var(--ui-bg-selected);
  color: var(--ui-ink-1);
}

.dsh-app-center-smart-rec-solo-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 0 4px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-ink-2);
}

.dsh-app-center-smart-rec-close {
  appearance: none;
  flex: none;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--ui-ink-3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-smart-rec-close:hover {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-smart-recs-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.dsh-app-center-smart-rec-card {
  appearance: none;
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 10px 12px;
  border: 0;
  border-radius: 10px;
  background: color-mix(in srgb, var(--ui-bg-base) 74%, var(--ui-bg-subtle));
  box-shadow: 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-1);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    box-shadow var(--ui-dur-fast) var(--ui-ease),
    transform var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-smart-rec-card:hover {
    background: color-mix(in srgb, var(--ui-bg-subtle) 82%, var(--ui-bg-base));
    box-shadow: 0 0 0 1px var(--ui-line-1);
    transform: translateY(-1px);
  }
  .dsh-app-center-smart-rec-card:hover .dsh-app-center-smart-rec-arrow {
    opacity: 1;
    transform: translate(1px, -1px);
  }
}

.dsh-app-center-smart-rec-card-top {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.dsh-app-center-smart-rec-icon {
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dsh-app-center-smart-rec-icon[data-category='compose'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-smart-rec-title {
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-smart-rec-badge {
  flex: 0 1 auto;
  max-width: 112px;
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-3);
  font-size: 11px;
  line-height: 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-smart-rec-arrow {
  flex: none;
  color: var(--ui-ink-3);
  opacity: 0;
  transition: opacity var(--ui-dur-fast) var(--ui-ease), transform var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-smart-rec-desc {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-3);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.dsh-app-center-hub-quiet-hint {
  font-size: 12px;
  color: var(--ui-ink-4);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  user-select: none;
}

/* Zero inner textarea focus outline (outer composer card uses :focus-within) */
.dsh-app-center-page .dui-composer-textarea:focus,
.dsh-app-center-page .dui-composer-textarea:focus-visible {
  outline: none;
  box-shadow: none;
}

/* ---- Segmented Tabs Bar (\u5DF2\u5B89\u88C5 | \u53D1\u73B0 + Contextual Search) ---- */

.dsh-app-center-home-tabs-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding-top: 12px;
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-segmented {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  user-select: none;
}

.dsh-app-center-segmented-tab {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 12px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-segmented-tab:hover {
  color: var(--ui-ink-1);
}

.dsh-app-center-segmented-tab[data-active='true'] {
  background: var(--ui-bg-base);
  color: var(--ui-ink-1);
  box-shadow: var(--ui-shadow-xs), 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-segmented-count {
  font-size: 11.5px;
  color: var(--ui-ink-3);
}

.dsh-app-center-segmented-tab[data-active='true'] .dsh-app-center-segmented-count {
  color: var(--ui-ink-2);
}

/* ---- Installed Empty State ---- */

.dsh-app-center-installed-empty {
  padding: 32px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
}

.dsh-app-center-installed-empty-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-installed-empty-desc {
  margin: 0;
  max-width: 440px;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-ink-3);
}

.dsh-app-center-installed-empty-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
}

/* ---- Discover Tab: 6 Official Flagship Cards (3-Col Equal-Height) + External Import ---- */

.dsh-app-center-discover-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  container-type: inline-size;
  container-name: home-grid;
}

.dsh-app-center-discover-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-discover-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.dsh-app-center-discover-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--ui-ink-1);
}

.dsh-app-center-discover-sub {
  margin: 2px 0 0;
  font-size: 12.5px;
  color: var(--ui-ink-3);
}

.dsh-app-center-discover-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  align-items: stretch;
}

.dsh-app-center-discover-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 15px 16px 12px;
  border-radius: 14px;
  background: color-mix(in srgb, var(--ui-bg-subtle) 78%, var(--ui-bg-base));
  box-shadow: 0 0 0 1px var(--ui-line-hairline);
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    box-shadow var(--ui-dur) var(--ui-ease),
    transform var(--ui-dur) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-discover-card:hover {
    background: var(--ui-bg-subtle);
    --dsw-elevation-stroke-color: var(--ui-line-1);
    box-shadow: var(--dsw-elevation-soft, 0 0 0 1px var(--ui-line-1));
    transform: translateY(-1px);
  }
}

.dsh-app-center-discover-card-top {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
}

.dsh-app-center-discover-ver {
  font-size: 11px;
  color: var(--ui-ink-3);
  flex: none;
}

.dsh-app-center-discover-status {
  display: inline-flex;
  align-items: center;
  height: 19px;
  padding: 0 6px;
  border-radius: 5px;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  flex: none;
}

.dsh-app-center-discover-status[data-tone='installed'] {
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-3);
}

.dsh-app-center-discover-status[data-tone='update'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-discover-foot {
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--ui-line-hairline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-app-center-discover-actions {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
}

@container home-grid (max-width: 920px) {
  .dsh-app-center-app-grid,
  .dsh-app-center-discover-grid,
  .dsh-app-center-starter-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container home-grid (max-width: 580px) {
  .dsh-app-center-app-grid,
  .dsh-app-center-discover-grid,
  .dsh-app-center-starter-grid {
    grid-template-columns: 1fr;
  }
}

.dsh-app-center-import-card {
  border-radius: 14px;
  background: color-mix(in srgb, var(--ui-bg-subtle) 64%, var(--ui-bg-base));
  box-shadow: 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-import-banner {
  padding: 16px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
}

.dsh-app-center-import-banner-copy {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-import-banner-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-import-banner-desc {
  margin: 0;
  font-size: 12.5px;
  color: var(--ui-ink-3);
}

.dsh-app-center-import-sources {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 2px;
}

.dsh-app-center-import-source-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 22px;
  padding: 0 8px;
  border-radius: 6px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font-size: 11.5px;
}

/* ---- Full-Width Immersive Hub Workspace + Collapsible History Sidebar ---- */

.dsh-app-center-hub-workspace {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: hidden;
  background: var(--ui-bg-base);
}

.dsh-app-center-hub-sidebar {
  flex: none;
  width: 268px;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
  overflow: hidden;
}

.dsh-app-center-hub-sidebar-inner {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.dsh-app-center-hub-main {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-hub-empty-stage {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px clamp(18px, 4vw, 36px) 48px;
}

.dsh-app-center-hub-empty-inner {
  width: 100%;
  max-width: 740px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.dsh-app-center-button-icon[data-active='true'] {
  background: var(--ui-bg-selected);
  color: var(--ui-ink-1);
}

/* ---- Portaled ComposerTriggerPopover on document.body (DSH Host Tokens ONLY) ---- */

.dsh-app-center-trigger-app-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 5px;
  overflow: hidden;
  flex: none;
}

.dsh-app-center-trigger-app-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* ---- Shared DSH Host Token Bridge for All Portaled dsh-app-center-ui Overlays ---- */

.dui-root.dui-trigger-popover-portaled,
.dui-root.dui-history-drawer-portaled,
.dui-root.dui-ui-select-menu-portaled,
.dui-root.dui-model-popover-portaled {
  --dui-font-sans: var(--dsw-font-family, inherit);
  --dui-font-mono: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  --dui-base-size: 13.5px;
  --dui-base-leading: 20px;
  --dui-control-h: 32px;
  --dui-control-sm-h: 28px;
  --dui-radius-xs: 5px;
  --dui-radius-sm: 8px;
  --dui-radius-md: 10px;
  --dui-radius-lg: 12px;
  --dui-radius-xl: 14px;
  --dui-dur-fast: 110ms;
  --dui-dur: 160ms;
  --dui-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --dui-bg-canvas: var(--dsw-alias-bg-layer-0, var(--dsw-alias-bg-layer-1));
  --dui-bg-base: var(--dsw-alias-bg-layer-1);
  --dui-bg-subtle: var(--dsw-alias-bg-module-platform);
  --dui-bg-muted: var(--dsw-alias-bg-module-platform);
  --dui-bg-hover: var(--dsw-alias-interactive-bg-hover);
  --dui-bg-selected: var(--dsw-alias-interactive-bg-active, var(--dsw-alias-bg-module-platform));
  --dui-ink-1: var(--dsw-alias-label-primary);
  --dui-ink-2: var(--dsw-alias-label-secondary);
  --dui-ink-3: var(--dsw-alias-label-tertiary);
  --dui-ink-4: var(--dsw-alias-label-quaternary, var(--dsw-alias-label-tertiary));
  --dui-border: var(--dsw-alias-border-l1);
  --dui-line-hairline: var(--dsw-alias-border-l1);
  --dui-line-1: var(--dsw-alias-border-l2);
  --dui-line-2: var(--dsw-alias-border-l3, var(--dsw-alias-border-l2));
  --dui-accent: var(--dsw-alias-state-business-primary);
  --dui-accent-hover: var(--dsw-alias-state-business-hover, var(--dsw-alias-state-business-primary));
  --dui-accent-soft: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent);
  --dui-on-solid: var(--dsw-alias-label-solid-primary, var(--dsw-alias-bg-layer-1));
  --dui-success: var(--dsw-alias-state-success-primary, var(--dsw-alias-state-business-primary));
  --dui-warn: var(--dsw-alias-state-warning-primary, var(--dsw-alias-label-secondary));
  --dui-danger: var(--dsw-alias-state-error-primary, var(--dsw-alias-label-primary));
  --dui-danger-soft: color-mix(in srgb, var(--dsw-alias-state-error-primary, var(--dsw-alias-label-primary)) 12%, transparent);
  --dui-shadow-popover: 0 0 0 1px var(--dsw-alias-border-l2), var(--dsw-elevation-prominent, 0 10px 26px -12px color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent));
  box-sizing: border-box;
  border: 1px solid var(--dui-line-1);
  background: var(--dui-bg-base);
  color: var(--dui-ink-1);
  box-shadow: var(--dui-shadow-popover);
  font-family: var(--dui-font-sans);
  font-size: var(--dui-base-size);
  line-height: var(--dui-base-leading);
}

.dui-root.dui-trigger-popover-portaled *,
.dui-root.dui-trigger-popover-portaled *::before,
.dui-root.dui-trigger-popover-portaled *::after,
.dui-root.dui-history-drawer-portaled *,
.dui-root.dui-history-drawer-portaled *::before,
.dui-root.dui-history-drawer-portaled *::after,
.dui-root.dui-ui-select-menu-portaled *,
.dui-root.dui-ui-select-menu-portaled *::before,
.dui-root.dui-ui-select-menu-portaled *::after,
.dui-root.dui-model-popover-portaled *,
.dui-root.dui-model-popover-portaled *::before,
.dui-root.dui-model-popover-portaled *::after {
  box-sizing: border-box;
}

.dui-root.dui-trigger-popover-portaled {
  z-index: 9999;
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  overflow: hidden;
  animation: dui-trigger-enter var(--dui-dur-fast) var(--dui-ease);
}

.dui-root.dui-history-drawer-portaled {
  position: fixed;
  right: auto;
  z-index: 9200;
  width: min(340px, calc(100vw - 24px));
  max-height: min(460px, 72vh);
  display: flex;
  flex-direction: column;
  border-radius: var(--dui-radius-lg);
  overflow: hidden;
  animation: dui-trigger-enter var(--dui-dur-fast) var(--dui-ease);
}

.dui-root.dui-model-popover-portaled {
  position: fixed;
  right: auto;
  top: auto;
  bottom: auto;
  z-index: 9220;
  width: 280px;
  max-width: calc(100vw - 16px);
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  overflow: hidden;
  animation: dui-trigger-enter var(--dui-dur-fast) var(--dui-ease);
}

.dui-root.dui-ui-select-menu-portaled {
  position: fixed;
  z-index: 9250;
  max-width: min(340px, calc(100vw - 16px));
  overflow-y: auto;
  padding: 5px;
  border-radius: var(--dui-radius-md);
  display: flex;
  flex-direction: column;
  gap: 2px;
  user-select: none;
  -webkit-user-select: none;
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-group {
  display: flex;
  flex-direction: column;
  gap: 1px;
  margin-top: 4px;
  padding-top: 4px;
  border-top: 1px solid var(--dui-line-hairline);
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-group:first-child {
  margin-top: 0;
  padding-top: 0;
  border-top: 0;
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-group-label {
  padding: 4px 8px 3px;
  font-size: 11px;
  font-weight: 500;
  color: var(--dui-ink-3);
  user-select: none;
  -webkit-user-select: none;
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option {
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  padding: 6px 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 13px;
  line-height: 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  text-align: left;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  outline: none;
  transition: background-color var(--dui-dur-fast) var(--dui-ease);
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option:hover:not(:disabled),
.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option:focus-visible,
.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option[data-active='true'] {
  outline: none;
  background: var(--dui-bg-hover);
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option[data-selected='true'] {
  background: var(--dui-bg-selected);
  font-weight: 500;
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option-desc {
  font-size: 11.5px;
  line-height: 16px;
  color: var(--dui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option-check {
  flex: none;
  color: var(--dui-accent);
  display: inline-flex;
  align-items: center;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--dui-line-hairline);
  background: var(--dui-bg-subtle);
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-head-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-char-badge {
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
  font-family: var(--dui-font-mono);
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  flex: none;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-title {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--dui-ink-2);
  white-space: nowrap;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-query {
  font-size: 11.5px;
  color: var(--dui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-hint {
  flex: none;
  font-size: 11px;
  color: var(--dui-ink-4);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-list {
  flex: 1;
  min-height: 0;
  max-height: 280px;
  overflow-y: auto;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-group {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-group-label {
  padding: 4px 10px 3px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--dui-ink-3);
  user-select: none;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item {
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

.dui-root.dui-trigger-popover-portaled .dui-trigger-item:hover {
  background: var(--dui-bg-hover);
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item[data-active='true'] {
  background: var(--dui-bg-selected);
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-lead {
  flex: none;
  width: 18px;
  height: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dui-ink-2);
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item[data-active='true'] .dui-trigger-item-lead {
  color: var(--dui-ink-1);
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-icon {
  flex: none;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-glyph {
  font-family: var(--dui-font-mono);
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: baseline;
  gap: 6px;
  overflow: hidden;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-label {
  font-size: 13px;
  font-weight: 500;
  color: var(--dui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-secondary {
  font-size: 12px;
  color: var(--dui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-aside {
  flex: 0 1 auto;
  max-width: 48%;
  min-width: 0;
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  margin-left: auto;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-meta {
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
  font-variant-numeric: tabular-nums;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-desc {
  font-size: 12px;
  line-height: 17px;
  color: var(--dui-ink-3);
  text-align: right;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 14px 10px;
  font-size: 12px;
  color: var(--dui-ink-3);
}

@media (max-width: 840px) {
  .dsh-app-center-hub-sidebar {
    position: absolute;
    inset: 0 auto 0 0;
    z-index: 30;
    width: min(296px, 84vw);
    box-shadow: var(--ui-shadow-card-hover);
  }
}

@media (max-width: 760px) {
  .dsh-app-center-starter-grid,
  .dsh-app-center-smart-recs-grid,
  .dsh-app-center-builtin-grid,
  .dsh-app-center-ask-split,
  .dsh-app-center-ask-option-grid,
  .dsh-app-center-ask-hifi-bento,
  .dsh-app-center-display-grid,
  .dsh-app-center-field-grid-2 {
    grid-template-columns: 1fr;
  }
  .dsh-app-center-hub-quiet-hint {
    display: none;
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
  .dsh-app-center-page *::after,
  .dui-root.dui-trigger-popover-portaled,
  .dui-root.dui-trigger-popover-portaled *,
  .dui-root.dui-history-drawer-portaled,
  .dui-root.dui-history-drawer-portaled *,
  .dui-root.dui-ui-select-menu-portaled,
  .dui-root.dui-ui-select-menu-portaled *,
  .dui-root.dui-model-popover-portaled,
  .dui-root.dui-model-popover-portaled * {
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
`;var Ke=le(ia(),1);var M=le(Ge(),1),wf=900;function Sf(e,a){if(typeof a=="string"&&a.trim().length>0)return a;if(typeof e?.html=="string"&&e.html.trim().length>0)return e.html}function Lf(e,a){if(typeof a=="string"&&a.trim().length>0)return a.trim();if(typeof e?.path=="string"&&e.path.trim().length>0)return e.path.trim()}function C0({html:e,title:a,variant:t="card",fitMode:i="fit"}){let r=(0,Ke.useRef)(null),[o,n]=(0,Ke.useState)({width:0,height:0});(0,Ke.useEffect)(()=>{let u=r.current;if(!u)return;let p=()=>{let f=u.getBoundingClientRect();n(b=>Math.abs(b.width-f.width)<1&&Math.abs(b.height-f.height)<1?b:{width:f.width,height:f.height})};if(p(),typeof ResizeObserver=="function"){let f=new ResizeObserver(p);return f.observe(u),()=>f.disconnect()}return window.addEventListener("resize",p),()=>window.removeEventListener("resize",p)},[]);let l=i==="fit"&&o.width>0&&o.width<wf,s=l?o.width/wf:1,c=l?{width:`${wf}px`,height:`${Math.max(240,Math.ceil((o.height||240)/s))}px`,transform:`scale(${s})`}:{width:"100%",height:"100%"},d=["dsh-app-center-scaled-viewport",t==="tall"?"dsh-app-center-scaled-viewport-tall":"",t==="compare"?"dsh-app-center-scaled-viewport-compare":""].filter(Boolean).join(" ");return(0,M.jsx)("div",{ref:r,className:d,"data-mode":i,children:(0,M.jsx)("iframe",{className:"dsh-app-center-scaled-iframe",style:c,sandbox:"allow-scripts",srcDoc:e,title:a})})}function Ad({t:e,title:a,state:t,tall:i=!1,onZoom:r}){return(0,M.jsxs)("div",{className:"dsh-app-center-visual-frame-box",onClick:o=>o.stopPropagation(),children:[(0,M.jsxs)("div",{className:"dsh-app-center-visual-frame-toolbar",children:[(0,M.jsx)("span",{children:a}),t?.status==="ready"&&t.html&&(0,M.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",onClick:o=>{o.stopPropagation(),r(a,t.html)},children:[(0,M.jsx)(ml,{size:12}),(0,M.jsx)("span",{children:e("askZoomIn")})]})]}),!t||t.status==="loading"?(0,M.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:e("askLoadingVisual")}):t.status==="error"||!t.html?(0,M.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:Pt(e,"askVisualLoadError",{error:t.error??"empty"})}):(0,M.jsx)(C0,{html:t.html,title:a,variant:i?"tall":"card",fitMode:"fit"})]})}function k0({speechBridge:e,t:a,ask:t,speechAvailable:i,loadVisualOverride:r,transcribeAudioOverride:o,onSubmitted:n}){let[l,s]=(0,Ke.useState)(0),[c,d]=(0,Ke.useState)(0),[u,p]=(0,Ke.useState)({}),[f,b]=(0,Ke.useState)({}),[y,C]=(0,Ke.useState)({}),[h,m]=(0,Ke.useState)(!1),[g,x]=(0,Ke.useState)(null),[w,I]=(0,Ke.useState)(null),A=(0,Ke.useId)(),T=(0,Ke.useRef)(null);(0,Ke.useEffect)(()=>{let L=T.current;if(L){if(w){if(!L.open&&typeof L.showModal=="function")try{L.showModal()}catch{}}else if(L.open&&typeof L.close=="function")try{L.close()}catch{}}},[w]),(0,Ke.useEffect)(()=>{s(0),d(0),p({}),b({}),m(!1),x(null),I(null)},[t.key]),(0,Ke.useEffect)(()=>{d(0),I(null)},[l]),(0,Ke.useEffect)(()=>{if(!w)return;let L=O=>{O.key==="Escape"&&(O.preventDefault(),I(null))};return window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)},[w]);let q=(0,Ke.useMemo)(()=>{let L=new Set;for(let O of t.questions){let X=O.html,re=Sf(O.visual,X),Oe=Lf(O.visual,O.visualPath);!re&&Oe&&L.add(Oe);for(let na of O.options??[]){let Ne=na.html,Ft=Sf(na.visual,Ne),Si=Lf(na.visual,na.visualPath);!Ft&&Si&&L.add(Si)}}return[...L]},[t]);(0,Ke.useEffect)(()=>{let L=!1;for(let O of q)C(re=>re[O]?re:{...re,[O]:{status:"loading"}}),(r?r(O).then(re=>({html:re})):Promise.reject(new Error("Visual loader unavailable"))).then(re=>{L||C(Oe=>({...Oe,[O]:{status:"ready",html:re.html}}))}).catch(re=>{if(L)return;let Oe=re instanceof Error?re.message:String(re);C(na=>({...na,[O]:{status:"error",error:Oe}}))});return()=>{L=!0}},[r,q]);let _=(0,Ke.useCallback)((L,O,X)=>{let re=Sf(L,X);if(re)return{status:"ready",html:re};if(L?.error)return{status:"error",error:L.error};let Oe=Lf(L,O);if(Oe)return y[Oe]??{status:"loading"}},[y]),K=t.questions,G=K[l]??K[0];if(!G)return null;let se=u[G.id]??[],B=f[G.id]??"",W=!!G.multiSelect,Z=L=>{x(null),p(O=>{let X=O[G.id]??[];if(W){let re=X.includes(L);return{...O,[G.id]:re?X.filter(Oe=>Oe!==L):[...X,L]}}return{...O,[G.id]:[L]}})},oe=L=>{x(null),b(O=>({...O,[G.id]:L}))},$=L=>{x(null),b(O=>{let X=(O[G.id]??"").trim();return{...O,[G.id]:X?`${X} ${L}`:L}})},D=G.html,H=_(G.visual,G.visualPath,D),N=G.options??[],S=N.map(L=>_(L.visual,L.visualPath,L.html)),k=S.some(L=>L!==void 0),U=N.map((L,O)=>({opt:L,state:S[O]})).filter(L=>L.state!==void 0),Y=H!==void 0||k,P=se.length>0||B.trim().length>0||N.length===0,z=async()=>{if(!P){x(a("askSelectRequired"));return}m(!0),x(null);try{let L=K.map(O=>{let X=u[O.id]??[],re=(f[O.id]??"").trim();return{id:O.id,selected:X,...re?{custom:re}:{}}});t.resolve({answers:L}),n?.()}catch(L){let O=L instanceof Error?L.message:String(L);x(Pt(a,"askSubmitError",{error:O})),m(!1)}},Q=()=>{if(!h){m(!0),x(null);try{let L=a("askLetAiDecidePayload"),O=K.map(X=>({id:X.id,selected:[],custom:L}));t.resolve({answers:O}),n?.()}catch(L){let O=L instanceof Error?L.message:String(L);x(Pt(a,"askSubmitError",{error:O})),m(!1)}}},ee=(0,Ke.useMemo)(()=>{let L=[];return H!==void 0&&L.push({id:"question-visual",title:G.header||G.question,state:H}),N.forEach((O,X)=>{let re=S[X];re!==void 0&&L.push({id:`option-${X}`,title:O.label,optionLabel:O.label,optionIndex:X,state:re})}),L},[G.header,G.question,N,S,H]),me=(L,O="single")=>{let X=k&&ee.some(Oe=>Oe.id===`option-${c}`)?`option-${c}`:ee[0]?.id,re=L||X;re&&I({activeId:re,mode:O,fitMode:"fit"})},Ie=(L,O)=>{let X=`option-${O}`;ee.some(re=>re.id===X)&&(d(O),I(re=>re?{...re,activeId:X}:null)),Z(L.label)},ta=()=>(0,M.jsx)("div",{className:k?"dsh-app-center-ask-option-grid":"dsh-app-center-ask-option-list",children:N.map((L,O)=>{let X=se.includes(L.label),re=S[O];return(0,M.jsxs)("div",{role:W?"checkbox":"radio","aria-checked":X,tabIndex:0,className:"dsh-app-center-ask-option-card","data-selected":X?"true":void 0,onClick:()=>Z(L.label),onKeyDown:Oe=>{(Oe.key==="Enter"||Oe.key===" ")&&(Oe.preventDefault(),Z(L.label))},children:[(0,M.jsxs)("div",{className:"dsh-app-center-ask-option-head",children:[(0,M.jsxs)("div",{children:[(0,M.jsx)("div",{className:"dsh-app-center-ask-option-label",children:L.label}),L.description&&(0,M.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:L.description})]}),(0,M.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":W?"true":void 0,"data-selected":X?"true":void 0,"aria-hidden":"true",children:X&&(0,M.jsx)(ii,{size:11})})]}),re&&(0,M.jsx)(Ad,{t:a,title:L.label,state:re,onZoom:()=>me(`option-${O}`,"single")})]},L.label)})}),V=k?"tabs":G.visualLayout==="split"||H!==void 0?"split":"grid",ue=()=>{let L=Math.min(c,Math.max(0,N.length-1)),O=N[L],X=S[L];return O?(0,M.jsxs)("div",{className:"dsh-app-center-ask-option-list",children:[(0,M.jsx)("div",{className:"dsh-app-center-tabstrip",role:"tablist",children:N.map((re,Oe)=>{let na=se.includes(re.label);return(0,M.jsxs)("button",{type:"button",role:"tab","aria-selected":Oe===L,className:"dsh-app-center-tab","data-selected":na?"true":void 0,onClick:()=>{d(Oe),W||Z(re.label)},children:[W&&(0,M.jsx)("span",{role:"checkbox","aria-checked":na,className:"dsh-app-center-ask-check","data-multi":"true","data-selected":na?"true":void 0,onClick:Ne=>{Ne.stopPropagation(),d(Oe),Z(re.label)},children:na&&(0,M.jsx)(ii,{size:10})}),(0,M.jsx)("span",{children:re.label}),!W&&na&&(0,M.jsx)(ii,{size:11})]},re.label)})}),O.description&&(0,M.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:O.description}),X&&(0,M.jsx)(Ad,{t:a,title:O.label,state:X,tall:!0,onZoom:()=>me(`option-${L}`,"single")})]}):null},F=w?ee.find(L=>L.id===w.activeId)??ee[0]:void 0;return(0,M.jsxs)("section",{className:"dsh-app-center-ask-section","aria-live":"polite",children:[(0,M.jsxs)("div",{className:"dsh-app-center-ask-meta-row",children:[(0,M.jsxs)("div",{className:"dsh-app-center-chip-row",children:[(0,M.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:G.header||a("askNeedConfirm")}),Y&&(0,M.jsx)("span",{className:"dsh-app-center-pill",children:a("askVisualBadge")}),(0,M.jsx)("span",{className:"dsh-app-center-pill",children:a(W?"askMultiSelectHint":"askSingleSelectHint")})]}),(0,M.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[ee.length>0&&(0,M.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>me(void 0,"single"),children:[(0,M.jsx)(ml,{size:12}),(0,M.jsx)("span",{children:a("askZoomIn")})]}),U.length>=2&&(0,M.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>me(void 0,"compare"),children:[(0,M.jsx)(ml,{size:12}),(0,M.jsx)("span",{children:a("askCompareAll")})]}),K.length>1&&(0,M.jsx)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:Pt(a,"askStepProgress",{current:l+1,total:K.length})})]})]}),(0,M.jsxs)("div",{className:"dsh-app-center-ask-title-block",children:[(0,M.jsx)("h2",{className:"dsh-app-center-ask-question",children:G.question}),G.detail&&(0,M.jsx)("p",{className:"dsh-app-center-ask-detail",children:G.detail})]}),ee.length>0&&(0,M.jsxs)("div",{className:"dsh-app-center-ask-narrow-bar",children:[(0,M.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",style:{flex:"1 1 auto"},onClick:()=>me(void 0,"single"),children:[(0,M.jsx)(ml,{size:12}),(0,M.jsx)("span",{children:a("askOpenFullscreen")})]}),U.length>=2&&(0,M.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",onClick:()=>me(void 0,"compare"),children:(0,M.jsx)("span",{children:a("askCompareAll")})})]}),V==="tabs"?ue():V==="split"&&H?(0,M.jsxs)("div",{className:"dsh-app-center-ask-split",children:[(0,M.jsx)(Ad,{t:a,title:G.header||a("askZoomTitle"),state:H,tall:!0,onZoom:()=>me("question-visual","single")}),ta()]}):(0,M.jsxs)(M.Fragment,{children:[H&&(0,M.jsx)(Ad,{t:a,title:G.header||a("askZoomTitle"),state:H,tall:!0,onZoom:()=>me("question-visual","single")}),N.length>0&&ta()]}),(0,M.jsxs)("div",{className:"dsh-app-center-ask-custom-row",children:[(0,M.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:B,placeholder:a("askCustomPlaceholder"),onChange:L=>oe(L.target.value)}),(e||o)&&(0,M.jsx)(gl,{speechBridge:e,t:a,speechAvailable:i,compact:!0,disabled:h,transcribeAudioOverride:o,onTranscript:$})]}),g&&(0,M.jsx)("p",{className:"dsh-app-center-notice","data-kind":"error",role:"alert",children:g}),(0,M.jsxs)("div",{className:"dsh-app-center-ask-footer",children:[(0,M.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[K.length>1&&l>0&&(0,M.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",disabled:h,onClick:()=>s(L=>Math.max(0,L-1)),children:a("askPrev")}),(0,M.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:h,onClick:Q,children:a("askLetAiDecide")})]}),(0,M.jsx)("div",{className:"dsh-app-center-ask-nav",children:K.length>1&&l<K.length-1?(0,M.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!P,onClick:()=>s(L=>Math.min(K.length-1,L+1)),children:a("askNext")}):(0,M.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:h||!P,onClick:()=>void z(),children:a(h?"askSubmitting":"askSubmit")})})]}),w&&F&&(0,M.jsxs)("dialog",{ref:T,className:"dsh-app-center-fs-overlay","aria-modal":"true","aria-labelledby":A,onCancel:L=>{L.preventDefault(),I(null)},children:[(0,M.jsxs)("div",{className:"dsh-app-center-fs-header",children:[(0,M.jsxs)("div",{className:"dsh-app-center-fs-title-group",children:[(0,M.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:a("askVisualBadge")}),(0,M.jsx)("h3",{id:A,className:"dsh-app-center-fs-title",title:G.question,children:G.question}),K.length>1&&(0,M.jsxs)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:[l+1," / ",K.length]})]}),(0,M.jsxs)("div",{className:"dsh-app-center-dialog-header-actions",children:[w.mode==="compare"&&(0,M.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>I(L=>L?{...L,fitMode:L.fitMode==="fit"?"actual":"fit"}:null),children:w.fitMode==="fit"?a("askCompareActual"):a("askCompareFit")}),ee.length>1&&(0,M.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>I(L=>L?{...L,mode:L.mode==="compare"?"single":"compare"}:null),children:w.mode==="compare"?a("askSingleView"):a("askCompareAll")}),(0,M.jsx)("button",{type:"button",className:"dsh-app-center-icon-button","aria-label":a("dialogClose"),title:a("dialogClose"),onClick:()=>I(null),children:(0,M.jsx)(Id,{size:16})})]})]}),w.mode==="compare"?(0,M.jsx)("div",{className:U.length<=3?"dsh-app-center-compare-body dsh-app-center-compare-body-fill":"dsh-app-center-compare-body",children:(0,M.jsx)("div",{className:U.length<=3?"dsh-app-center-compare-grid dsh-app-center-compare-grid-fill":"dsh-app-center-compare-grid",style:{"--compare-cols":String(Math.max(1,Math.min(U.length,3)))},children:U.map(({opt:L,state:O})=>{let X=se.includes(L.label);return(0,M.jsxs)("div",{className:"dsh-app-center-compare-pane","data-selected":X?"true":void 0,children:[(0,M.jsxs)("div",{className:"dsh-app-center-compare-head",children:[(0,M.jsx)("span",{className:"dsh-app-center-compare-title",title:L.label,children:L.label}),(0,M.jsxs)("button",{type:"button",className:X?"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm":"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>Z(L.label),children:[X&&(0,M.jsx)(ii,{size:11}),(0,M.jsx)("span",{children:a(X?"askSelectedOption":"askSelectThisOption")})]})]}),!O||O.status==="loading"?(0,M.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:a("askLoadingVisual")}):O.status==="error"||!O.html?(0,M.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:Pt(a,"askVisualLoadError",{error:O.error??"empty"})}):(0,M.jsx)(C0,{html:O.html,title:L.label,variant:"compare",fitMode:w.fitMode})]},L.label)})})}):(0,M.jsxs)("div",{className:"dsh-app-center-fs-single",children:[N.length>0&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("div",{className:"dsh-app-center-fs-top-strip",role:W?"group":"radiogroup",children:N.map((L,O)=>{let X=se.includes(L.label),re=F.id===`option-${O}`;return(0,M.jsxs)("button",{type:"button",role:W?"checkbox":"radio","aria-checked":X,className:"dsh-app-center-fs-top-btn","data-viewing":re?"true":void 0,"data-selected":X?"true":void 0,onClick:()=>Ie(L,O),children:[(0,M.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":W?"true":void 0,"data-selected":X?"true":void 0,"aria-hidden":"true",children:X&&(0,M.jsx)(ii,{size:10})}),(0,M.jsx)("span",{className:"dsh-app-center-fs-top-label",children:L.label}),X&&(0,M.jsx)("span",{className:"dsh-app-center-fs-chip",children:a("askSelectedOption")})]},`fs-top-${L.label}`)})}),(0,M.jsxs)("aside",{className:"dsh-app-center-fs-sidebar","aria-label":a("askOptionsHeading"),children:[(0,M.jsxs)("div",{className:"dsh-app-center-fs-sidebar-head",children:[(0,M.jsx)("span",{children:a("askOptionsHeading")}),(0,M.jsx)("span",{className:"dsh-app-center-num",children:N.length})]}),G.detail&&(0,M.jsx)("p",{className:"dsh-app-center-fs-sidebar-detail",children:G.detail}),(0,M.jsx)("div",{className:"dsh-app-center-fs-option-list",role:W?"group":"radiogroup",children:N.map((L,O)=>{let X=se.includes(L.label),re=F.id===`option-${O}`;return(0,M.jsxs)("button",{type:"button",role:W?"checkbox":"radio","aria-checked":X,className:"dsh-app-center-fs-option-card","data-viewing":re?"true":void 0,"data-selected":X?"true":void 0,onClick:()=>Ie(L,O),children:[(0,M.jsxs)("div",{className:"dsh-app-center-fs-option-top",children:[(0,M.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":W?"true":void 0,"data-selected":X?"true":void 0,"aria-hidden":"true",children:X&&(0,M.jsx)(ii,{size:10})}),(0,M.jsx)("span",{className:"dsh-app-center-fs-option-title",children:L.label}),X&&(0,M.jsx)("span",{className:"dsh-app-center-fs-chip",children:a("askSelectedOption")})]}),L.description&&(0,M.jsx)("p",{className:"dsh-app-center-fs-option-desc",children:L.description})]},`fs-side-${L.label}`)})})]})]}),(0,M.jsx)("div",{className:"dsh-app-center-fs-stage",children:F.state.status==="ready"&&F.state.html?(0,M.jsx)("iframe",{className:"dsh-app-center-lightbox-iframe",sandbox:"allow-scripts",srcDoc:F.state.html,title:F.title}):(0,M.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:F.state.status==="error"?Pt(a,"askVisualLoadError",{error:F.state.error??"empty"}):a("askLoadingVisual")})})]}),(0,M.jsxs)("div",{className:"dsh-app-center-fs-footer",children:[(0,M.jsxs)("div",{className:"dsh-app-center-ask-custom-row",style:{flex:"1 1 220px"},children:[(0,M.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:B,placeholder:a("askCustomPlaceholder"),onChange:L=>oe(L.target.value)}),(e||o)&&(0,M.jsx)(gl,{speechBridge:e,t:a,speechAvailable:i,compact:!0,disabled:h,transcribeAudioOverride:o,onTranscript:$})]}),(0,M.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[(0,M.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:h,onClick:Q,children:a("askLetAiDecide")}),K.length>1&&l<K.length-1?(0,M.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!P,onClick:()=>s(L=>Math.min(K.length-1,L+1)),children:a("askNext")}):(0,M.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:h||!P,onClick:()=>void z(),children:a(h?"askSubmitting":"askSubmit")})]})]})]})]})}var Me=le(Ge(),1);function IC(e){return e.some(a=>typeof a.visualPath=="string"&&a.visualPath.trim()!==""||a.visual!==void 0?!0:(a.options??[]).some(t=>typeof t.visualPath=="string"&&t.visualPath.trim()!==""||t.visual!==void 0))}var AC=`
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
`,Xo=(e,a)=>{let i=Wv[e]??e;return a?i.replace(/\{(\w+)\}/g,(r,o)=>a[o]!==void 0?String(a[o]):`{${o}}`):i};function DC({cfg:e}){let[a,t]=(0,Se.useState)(e.appName),[i,r]=(0,Se.useState)(void 0),[o,n]=(0,Se.useState)(!0),[l,s]=(0,Se.useState)(!0),[c,d]=(0,Se.useState)(void 0),[u,p]=(0,Se.useState)(null),[f,b]=(0,Se.useState)(void 0),[y,C]=(0,Se.useState)([]),[h,m]=(0,Se.useState)([]),[g,x]=(0,Se.useState)(null),[w,I]=(0,Se.useState)(!1),[A,T]=(0,Se.useState)(null),[q,_]=(0,Se.useState)(0),[K,G]=(0,Se.useState)(""),[se,B]=(0,Se.useState)(!1),[W,Z]=(0,Se.useState)(!1),[oe,$]=(0,Se.useState)(null),[D,H]=(0,Se.useState)(null),[N,S]=(0,Se.useState)(!0),[k,U]=(0,Se.useState)(!1),Y=(0,Se.useRef)(Date.now()),P=(0,Se.useRef)(!1),z=(0,Se.useRef)(null),Q=(0,Se.useCallback)(async(Te,He)=>{let ka=new Headers(He?.headers||{});ka.set("Authorization",`Bearer ${e.token}`),ka.set("X-DSH-App-Id",e.appId),He?.body&&!ka.has("Content-Type")&&ka.set("Content-Type","application/json");let Ja=await fetch(`${e.httpUrl}${Te}`,{...He,headers:ka}),we=await Ja.json().catch(()=>({}));if(!Ja.ok)throw new Error(we.error||`HTTP ${Ja.status}`);return we},[e]);(0,Se.useEffect)(()=>{if(!o)return;let Te=window.setInterval(()=>{_(Math.max(0,Math.floor((Date.now()-Y.current)/1e3)))},1e3);return()=>window.clearInterval(Te)},[o]),(0,Se.useEffect)(()=>{let Te=!1,He,ka=async()=>{if(Te)return;let Ja=o;try{let we=await Q(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/status`);if(Te)return;let ht=!!we.running;if(Ja=ht,n(ht),ht&&s(!0),typeof we.appName=="string"&&we.appName&&t(we.appName),typeof we.initialPrompt=="string"&&we.initialPrompt&&r(we.initialPrompt),we.timeline!==void 0&&we.timeline!==null&&d(we.timeline),p(we.liveActivity??null),typeof we.lastAssistantText=="string"&&we.lastAssistantText.trim()&&b(we.lastAssistantText),Array.isArray(we.messages)){let ri=Fv(we.messages),Or=w0(ri,ht,z.current);z.current=Or.nextOptimistic,C(Or.messages)}m(Array.isArray(we.pendingInput)?we.pendingInput:[]);let et=we.pendingQuestion;et&&typeof et.key=="string"&&Array.isArray(et.questions)&&et.questions.length>0?x(ri=>ri?.key===et.key?ri:et):x(null),typeof we.speechAvailable=="boolean"&&I(we.speechAvailable),T(typeof we.lastError=="string"?we.lastError:null)}catch{}Te||(He=window.setTimeout(()=>{ka()},Ja?1200:3e3))};return ka(),()=>{Te=!0,He!==void 0&&window.clearTimeout(He)}},[Q,e.sessionId]);let ee=(0,Se.useMemo)(()=>!!(g&&IC(g.questions)),[g]);(0,Se.useEffect)(()=>{ee?(k&&U(!1),P.current||(P.current=!0,window.dshBuildPanel?.expandForVisual({minWidth:860,minHeight:660}).catch(()=>{}))):P.current&&(P.current=!1,window.dshBuildPanel?.restoreFromVisual().catch(()=>{}))},[ee,k]);let me=(0,Se.useCallback)(async Te=>{let He=await Q(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/visual?path=${encodeURIComponent(Te)}`);if(typeof He.html!="string")throw new Error("Empty HTML visual response");return He.html},[Q,e.sessionId]),Ie=(0,Se.useCallback)(async Te=>{let He=await Q("/v1/app/iterate/stt",{method:"POST",body:JSON.stringify({audioBase64:Te})});return String(He.text??He.transcript??He.value?.text??"").trim()},[Q]),ta=(0,Se.useMemo)(()=>g?{key:g.key,sessionId:e.sessionId,questions:g.questions,resolve:Te=>{Q(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({answers:Te.answers,callId:g.callId})}).then(()=>{x(null),n(!0),s(!0)}).catch(He=>{$({kind:"error",text:He instanceof Error?He.message:String(He)})})},reject:()=>{Q(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({cancel:!0,callId:g.callId})}).catch(()=>{}),x(null)}}:null,[g,Q,e.sessionId]),V=(0,Se.useCallback)(async()=>(await Q("/v1/agent/model-catalog")).catalog??{default:null,routableProviders:[],groups:[],failures:[]},[Q]),ue=(0,Se.useCallback)(async Te=>{await Q(`/v1/agent/sessions/${encodeURIComponent(e.sessionId)}/select-model`,{method:"POST",body:JSON.stringify(Te)})},[Q,e.sessionId]),F=async(Te,He)=>{let ka=(Te??K).trim();if(!ka||se)return;let Ja=He==="steer"||He==="queue"?He:o?"steer":"queue";B(!0),$(null);try{await Q(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/steer`,{method:"POST",body:JSON.stringify({text:ka,mode:Ja})});let we=`bp-opt-${Date.now()}`;C(ht=>{let et=ht.length+1;return z.current={id:we,text:ka,minCount:et},[...ht,{id:we,role:"user",text:ka,createdAt:Date.now()}]}),G(""),o||(Y.current=Date.now(),_(0)),n(!0),s(!0),$({kind:"status",text:Xo("studioSteerSent")})}catch(we){$({kind:"error",text:we instanceof Error?we.message:String(we)})}finally{B(!1)}},L=async()=>{if(!W){Z(!0);try{await Q(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/cancel`,{method:"POST",body:"{}"}),n(!1)}catch{}finally{Z(!1)}}},O=()=>{let Te=!N;S(Te),window.dshBuildPanel?.setAlwaysOnTop(Te).catch(()=>{})},X=()=>{let Te=!k;U(Te),window.dshBuildPanel?.setCollapsed(Te).catch(()=>{})},re=()=>{window.dshBuildPanel?.openAppCenter({view:"create",sessionId:e.sessionId}).catch(()=>{})},Oe=!!ta||h.includes("question"),na=h.includes("approval")||h.includes("other"),Ne=!o&&!Oe&&!na&&l&&!A,Ft=na?(0,Me.jsxs)("div",{className:"dsh-bp-attention-card",role:"alert",children:[(0,Me.jsx)("span",{children:"\u6784\u5EFA\u52A9\u624B\u9700\u8981\u64CD\u4F5C\u6743\u9650\u786E\u8BA4"}),(0,Me.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",onClick:re,children:(0,Me.jsx)("span",{children:"\u524D\u5F80 APP \u4E2D\u5FC3\u5904\u7406"})})]}):void 0,Si=ta?(0,Me.jsx)(k0,{t:Xo,ask:ta,appId:e.appId,speechAvailable:w,loadVisualOverride:me,transcribeAudioOverride:Ie,onSubmitted:()=>{n(!0),s(!0)}}):void 0,Fr=na?"\u5F85\u5BA1\u6279":Oe?"\u5F85\u786E\u8BA4":A?"\u5931\u8D25":o?"\u6784\u5EFA\u4E2D":Ne?"\u5DF2\u5B8C\u6210":"\u5C31\u7EEA";return(0,Me.jsxs)("div",{className:"dsh-app-center-page dsh-bp-root",children:[(0,Me.jsx)("style",{children:AC+`
`+L0}),(0,Me.jsxs)("header",{className:"dsh-bp-header","data-dsh-drag":"",children:[(0,Me.jsxs)("div",{className:"dsh-bp-title-group",children:[o&&!Oe&&!na?(0,Me.jsx)(Wo,{size:12}):(0,Me.jsx)("span",{className:"dsh-app-center-dot","data-state":Oe||na?"warn":A?"error":Ne?"done":"idle"}),(0,Me.jsx)("span",{className:"dsh-bp-title",title:a,children:a}),(0,Me.jsx)("span",{className:"dsh-app-center-pill",children:Fr})]}),(0,Me.jsxs)("div",{className:"dsh-bp-actions","data-dsh-no-drag":"",children:[(0,Me.jsx)("button",{type:"button",className:"dsh-bp-icon-btn","data-active":N?"true":void 0,title:N?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876","aria-label":N?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876",onClick:O,children:(0,Me.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:N?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Me.jsx)("path",{d:"M5.5 2.25h5l-.65 3.6 1.9 1.9v1.25h-7.5V7.75l1.9-1.9-.65-3.6z"}),(0,Me.jsx)("path",{d:"M8 9v4.75",fill:"none"})]})}),(0,Me.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:k?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761","aria-label":k?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761",onClick:X,children:(0,Me.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:k?(0,Me.jsx)("path",{d:"M4 6l4 4 4-4"}):(0,Me.jsx)("path",{d:"M4 10l4-4 4 4"})})}),(0,Me.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00","aria-label":"\u5728 APP \u4E2D\u5FC3\u6253\u5F00",onClick:re,children:(0,Me.jsx)(c0,{size:13})})]})]}),k?(0,Me.jsxs)("div",{className:"dsh-bp-mini",children:[(0,Me.jsx)("span",{className:"dsh-bp-mini-text",children:f?.split(`
`)[0]||u?.detail||"\u6B63\u5728\u4FEE\u6539\u5E94\u7528\u2026"}),(0,Me.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:X,children:"\u5C55\u5F00"})]}):(0,Me.jsx)("div",{className:"dsh-bp-body",children:(0,Me.jsx)(S0,{t:Xo,sessionId:e.sessionId,appId:e.appId,appName:a,initialPrompt:i,isRunning:o,isCompleted:Ne,elapsedSec:q,lastError:A,notice:oe,messages:y,lastAssistantText:f,fallbackNarrative:Xo(Ne?"studioNarrativeDone":o?"studioNarrativeWorking":"studioNarrativeIdle"),liveActivity:u,fallbackTimeline:c,approvalNode:Ft,askNode:Si,compactMode:!0,steerText:K,sendingSteer:se,stopping:W,speechAvailable:w,transcribeAudioOverride:Ie,onSteerChange:G,onSendSteer:(Te,He)=>void F(Te,He),onStop:()=>void L(),selectedModel:D,onModelChange:H,loadCatalogOverride:V,selectModelOverride:ue})})]})}var I0=document.getElementById("root"),A0=window.__DSH_BUILD_PANEL_CONFIG__;I0&&A0&&(0,D0.createRoot)(I0).render((0,Me.jsx)(DC,{cfg:A0}));})();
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

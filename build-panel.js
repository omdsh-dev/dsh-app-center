(()=>{var $v=Object.create;var Ep=Object.defineProperty;var e0=Object.getOwnPropertyDescriptor;var t0=Object.getOwnPropertyNames;var a0=Object.getPrototypeOf,n0=Object.prototype.hasOwnProperty;var wa=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var i0=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of t0(t))!n0.call(e,i)&&i!==a&&Ep(e,i,{get:()=>t[i],enumerable:!(n=e0(t,i))||n.enumerable});return e};var he=(e,t,a)=>(a=e!=null?$v(a0(e)):{},i0(t||!e||!e.__esModule?Ep(a,"default",{value:e,enumerable:!0}):a,e));var Up=wa(ue=>{"use strict";var Is=Symbol.for("react.transitional.element"),r0=Symbol.for("react.portal"),l0=Symbol.for("react.fragment"),o0=Symbol.for("react.strict_mode"),s0=Symbol.for("react.profiler"),u0=Symbol.for("react.consumer"),c0=Symbol.for("react.context"),d0=Symbol.for("react.forward_ref"),p0=Symbol.for("react.suspense"),h0=Symbol.for("react.memo"),Dp=Symbol.for("react.lazy"),f0=Symbol.for("react.activity"),g0=Symbol.for("react.view_transition"),Ap=Symbol.iterator;function m0(e){return e===null||typeof e!="object"?null:(e=Ap&&e[Ap]||e["@@iterator"],typeof e=="function"?e:null)}var zp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Rp=Object.assign,Bp={};function fi(e,t,a){this.props=e,this.context=t,this.refs=Bp,this.updater=a||zp}fi.prototype.isReactComponent={};fi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};fi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Op(){}Op.prototype=fi.prototype;function Ps(e,t,a){this.props=e,this.context=t,this.refs=Bp,this.updater=a||zp}var Ys=Ps.prototype=new Op;Ys.constructor=Ps;Rp(Ys,fi.prototype);Ys.isPureReactComponent=!0;var Np=Array.isArray;function Gs(){}var Ve={H:null,A:null,T:null,S:null},_p=Object.prototype.hasOwnProperty;function Qs(e,t,a){var n=a.ref;return{$$typeof:Is,type:e,key:t,ref:n!==void 0?n:null,props:a}}function v0(e,t){return Qs(e.type,t,e.props)}function Xs(e){return typeof e=="object"&&e!==null&&e.$$typeof===Is}function b0(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var Tp=/\/+/g;function qs(e,t){return typeof e=="object"&&e!==null&&e.key!=null?b0(""+e.key):t.toString(36)}function x0(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Gs,Gs):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function hi(e,t,a,n,i){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(r){case"bigint":case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case Is:case r0:l=!0;break;case Dp:return l=e._init,hi(l(e._payload),t,a,n,i)}}if(l)return i=i(e),l=n===""?"."+qs(e,0):n,Np(i)?(a="",l!=null&&(a=l.replace(Tp,"$&/")+"/"),hi(i,t,a,"",function(u){return u})):i!=null&&(Xs(i)&&(i=v0(i,a+(i.key==null||e&&e.key===i.key?"":(""+i.key).replace(Tp,"$&/")+"/")+l)),t.push(i)),1;l=0;var o=n===""?".":n+":";if(Np(e))for(var s=0;s<e.length;s++)n=e[s],r=o+qs(n,s),l+=hi(n,t,a,r,i);else if(s=m0(e),typeof s=="function")for(e=s.call(e),s=0;!(n=e.next()).done;)n=n.value,r=o+qs(n,s++),l+=hi(n,t,a,r,i);else if(r==="object"){if(typeof e.then=="function")return hi(x0(e),t,a,n,i);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return l}function Bl(e,t,a){if(e==null)return e;var n=[],i=0;return hi(e,n,"","",function(r){return t.call(a,r,i++)}),n}function y0(e){if(e._status===-1){var t=e._result,a=t();a.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,a.status===void 0&&(a.status="fulfilled",a.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,a.status===void 0&&(a.status="rejected",a.reason=n))}),e._status===-1&&(e._status=0,e._result=a)}if(e._status===1)return e._result.default;throw e._result}var Mp=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Lp(e){var t=Ve.T,a={};a.types=t!==null?t.types:null,Ve.T=a;try{var n=e(),i=Ve.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(Gs,Mp)}catch(r){Mp(r)}finally{t!==null&&a.types!==null&&(t.types=a.types),Ve.T=t}}function Hp(e){var t=Ve.T;if(t!==null){var a=t.types;a===null?t.types=[e]:a.indexOf(e)===-1&&a.push(e)}else Lp(Hp.bind(null,e))}var w0={map:Bl,forEach:function(e,t,a){Bl(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Bl(e,function(){t++}),t},toArray:function(e){return Bl(e,function(t){return t})||[]},only:function(e){if(!Xs(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ue.Activity=f0;ue.Children=w0;ue.Component=fi;ue.Fragment=l0;ue.Profiler=s0;ue.PureComponent=Ps;ue.StrictMode=o0;ue.Suspense=p0;ue.ViewTransition=g0;ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ve;ue.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ve.H.useMemoCache(e)}};ue.addTransitionType=Hp;ue.cache=function(e){return function(){return e.apply(null,arguments)}};ue.cacheSignal=function(){return null};ue.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var n=Rp({},e.props),i=e.key;if(t!=null)for(r in t.key!==void 0&&(i=""+t.key),t)!_p.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(n[r]=t[r]);var r=arguments.length-2;if(r===1)n.children=a;else if(1<r){for(var l=Array(r),o=0;o<r;o++)l[o]=arguments[o+2];n.children=l}return Qs(e.type,i,n)};ue.createContext=function(e){return e={$$typeof:c0,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:u0,_context:e},e};ue.createElement=function(e,t,a){var n,i={},r=null;if(t!=null)for(n in t.key!==void 0&&(r=""+t.key),t)_p.call(t,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=t[n]);var l=arguments.length-2;if(l===1)i.children=a;else if(1<l){for(var o=Array(l),s=0;s<l;s++)o[s]=arguments[s+2];i.children=o}if(e&&e.defaultProps)for(n in l=e.defaultProps,l)i[n]===void 0&&(i[n]=l[n]);return Qs(e,r,i)};ue.createRef=function(){return{current:null}};ue.forwardRef=function(e){return{$$typeof:d0,render:e}};ue.isValidElement=Xs;ue.lazy=function(e){return{$$typeof:Dp,_payload:{_status:-1,_result:e},_init:y0}};ue.memo=function(e,t){return{$$typeof:h0,type:e,compare:t===void 0?null:t}};ue.startTransition=Lp;ue.unstable_useCacheRefresh=function(){return Ve.H.useCacheRefresh()};ue.use=function(e){return Ve.H.use(e)};ue.useActionState=function(e,t,a){return Ve.H.useActionState(e,t,a)};ue.useCallback=function(e,t){return Ve.H.useCallback(e,t)};ue.useContext=function(e){return Ve.H.useContext(e)};ue.useDebugValue=function(){};ue.useDeferredValue=function(e,t){return Ve.H.useDeferredValue(e,t)};ue.useEffect=function(e,t){return Ve.H.useEffect(e,t)};ue.useEffectEvent=function(e){return Ve.H.useEffectEvent(e)};ue.useId=function(){return Ve.H.useId()};ue.useImperativeHandle=function(e,t,a){return Ve.H.useImperativeHandle(e,t,a)};ue.useInsertionEffect=function(e,t){return Ve.H.useInsertionEffect(e,t)};ue.useLayoutEffect=function(e,t){return Ve.H.useLayoutEffect(e,t)};ue.useMemo=function(e,t){return Ve.H.useMemo(e,t)};ue.useOptimistic=function(e,t){return Ve.H.useOptimistic(e,t)};ue.useReducer=function(e,t,a){return Ve.H.useReducer(e,t,a)};ue.useRef=function(e){return Ve.H.useRef(e)};ue.useState=function(e){return Ve.H.useState(e)};ue.useSyncExternalStore=function(e,t,a){return Ve.H.useSyncExternalStore(e,t,a)};ue.useTransition=function(){return Ve.H.useTransition()};ue.version="19.3.1"});var ct=wa((fw,jp)=>{"use strict";jp.exports=Up()});var Zp=wa(Ye=>{"use strict";function Ws(e,t){var a=e.length;e.push(t);e:for(;0<a;){var n=a-1>>>1,i=e[n];if(0<Ol(i,t))e[n]=t,e[a]=i,a=n;else break e}}function ka(e){return e.length===0?null:e[0]}function Ll(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var n=0,i=e.length,r=i>>>1;n<r;){var l=2*(n+1)-1,o=e[l],s=l+1,u=e[s];if(0>Ol(o,a))s<i&&0>Ol(u,o)?(e[n]=u,e[s]=a,n=s):(e[n]=o,e[l]=a,n=l);else if(s<i&&0>Ol(u,a))e[n]=u,e[s]=a,n=s;else break e}}return t}function Ol(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}Ye.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Fp=performance,Ye.unstable_now=function(){return Fp.now()}):(Zs=Date,Vp=Zs.now(),Ye.unstable_now=function(){return Zs.now()-Vp});var Fp,Zs,Vp,ja=[],tn=[],k0=1,$t=null,St=3,$s=!1,Sr=!1,Cr=!1,eu=!1,Ip=typeof setTimeout=="function"?setTimeout:null,Pp=typeof clearTimeout=="function"?clearTimeout:null,qp=typeof setImmediate<"u"?setImmediate:null;function _l(e){for(var t=ka(tn);t!==null;){if(t.callback===null)Ll(tn);else if(t.startTime<=e)Ll(tn),t.sortIndex=t.expirationTime,Ws(ja,t);else break;t=ka(tn)}}function tu(e){if(Cr=!1,_l(e),!Sr)if(ka(ja)!==null)Sr=!0,mi||(mi=!0,gi());else{var t=ka(tn);t!==null&&au(tu,t.startTime-e)}}var mi=!1,Er=-1,Yp=5,Qp=-1;function Xp(){return eu?!0:!(Ye.unstable_now()-Qp<Yp)}function Ks(){if(eu=!1,mi){var e=Ye.unstable_now();Qp=e;var t=!0;try{e:{Sr=!1,Cr&&(Cr=!1,Pp(Er),Er=-1),$s=!0;var a=St;try{t:{for(_l(e),$t=ka(ja);$t!==null&&!($t.expirationTime>e&&Xp());){var n=$t.callback;if(typeof n=="function"){$t.callback=null,St=$t.priorityLevel;var i=n($t.expirationTime<=e);if(e=Ye.unstable_now(),typeof i=="function"){$t.callback=i,_l(e),t=!0;break t}$t===ka(ja)&&Ll(ja),_l(e)}else Ll(ja);$t=ka(ja)}if($t!==null)t=!0;else{var r=ka(tn);r!==null&&au(tu,r.startTime-e),t=!1}}break e}finally{$t=null,St=a,$s=!1}t=void 0}}finally{t?gi():mi=!1}}}var gi;typeof qp=="function"?gi=function(){qp(Ks)}:typeof MessageChannel<"u"?(Js=new MessageChannel,Gp=Js.port2,Js.port1.onmessage=Ks,gi=function(){Gp.postMessage(null)}):gi=function(){Ip(Ks,0)};var Js,Gp;function au(e,t){Er=Ip(function(){e(Ye.unstable_now())},t)}Ye.unstable_IdlePriority=5;Ye.unstable_ImmediatePriority=1;Ye.unstable_LowPriority=4;Ye.unstable_NormalPriority=3;Ye.unstable_Profiling=null;Ye.unstable_UserBlockingPriority=2;Ye.unstable_cancelCallback=function(e){e.callback=null};Ye.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Yp=0<e?Math.floor(1e3/e):5};Ye.unstable_getCurrentPriorityLevel=function(){return St};Ye.unstable_next=function(e){switch(St){case 1:case 2:case 3:var t=3;break;default:t=St}var a=St;St=t;try{return e()}finally{St=a}};Ye.unstable_requestPaint=function(){eu=!0};Ye.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=St;St=e;try{return t()}finally{St=a}};Ye.unstable_scheduleCallback=function(e,t,a){var n=Ye.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,e={id:k0++,callback:t,priorityLevel:e,startTime:a,expirationTime:i,sortIndex:-1},a>n?(e.sortIndex=a,Ws(tn,e),ka(ja)===null&&e===ka(tn)&&(Cr?(Pp(Er),Er=-1):Cr=!0,au(tu,a-n))):(e.sortIndex=i,Ws(ja,e),Sr||$s||(Sr=!0,mi||(mi=!0,gi()))),e};Ye.unstable_shouldYield=Xp;Ye.unstable_wrapCallback=function(e){var t=St;return function(){var a=St;St=t;try{return e.apply(this,arguments)}finally{St=a}}}});var Jp=wa((mw,Kp)=>{"use strict";Kp.exports=Zp()});var eh=wa(Ct=>{"use strict";var S0=ct();function $p(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function an(){}var Nt={d:{f:an,r:function(){throw Error($p(522))},D:an,C:an,L:an,m:an,X:an,S:an,M:an},p:0,findDOMNode:null},C0=Symbol.for("react.portal"),E0=Symbol.for("react.recoverable"),Wp=Symbol.for("react.optimistic_key");function A0(e,t,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:C0,key:n==null?null:n===Wp?Wp:""+n,children:e,containerInfo:t,implementation:a}}var Ar=S0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Hl(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Ct.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Nt;Ct.browser=function(e){return{$$typeof:E0,_reason:e}};Ct.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error($p(299));return A0(e,t,null,a)};Ct.flushSync=function(e){var t=Ar.T,a=Nt.p;try{if(Ar.T=null,Nt.p=2,e)return e()}finally{Ar.T=t,Nt.p=a,Nt.d.f()}};Ct.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Nt.d.C(e,t))};Ct.prefetchDNS=function(e){typeof e=="string"&&Nt.d.D(e)};Ct.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,n=Hl(a,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?Nt.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:r}):a==="script"&&Nt.d.X(e,{crossOrigin:n,integrity:i,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Ct.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=Hl(t.as,t.crossOrigin);Nt.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Nt.d.M(e)};Ct.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,n=Hl(a,t.crossOrigin);Nt.d.L(e,a,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Ct.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=Hl(t.as,t.crossOrigin);Nt.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Nt.d.m(e)};Ct.requestFormReset=function(e){Nt.d.r(e)};Ct.unstable_batchedUpdates=function(e,t){return e(t)};Ct.useFormState=function(e,t,a){return Ar.H.useFormState(e,t,a)};Ct.useFormStatus=function(){return Ar.H.useHostTransitionStatus()};Ct.version="19.3.1"});var nh=wa((bw,ah)=>{"use strict";function th(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(th)}catch(e){console.error(e)}}th(),ah.exports=eh()});var I1=wa(xs=>{"use strict";var ot=Jp(),Gf=ct(),N0=nh();function A(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function If(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function hl(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function Pf(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Yf(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ih(e){if(hl(e)!==e)throw Error(A(188))}function T0(e){var t=e.alternate;if(!t){if(t=hl(e),t===null)throw Error(A(188));return t!==e?null:e}for(var a=e,n=t;;){var i=a.return;if(i===null)break;var r=i.alternate;if(r===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===a)return ih(i),e;if(r===n)return ih(i),t;r=r.sibling}throw Error(A(188))}if(a.return!==n.return)a=i,n=r;else{for(var l=!1,o=i.child;o;){if(o===a){l=!0,a=i,n=r;break}if(o===n){l=!0,n=i,a=r;break}o=o.sibling}if(!l){for(o=r.child;o;){if(o===a){l=!0,a=r,n=i;break}if(o===n){l=!0,n=r,a=i;break}o=o.sibling}if(!l)throw Error(A(189))}}if(a.alternate!==n)throw Error(A(190))}if(a.tag!==3)throw Error(A(188));return a.stateNode.current===a?e:t}function Qf(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Qf(e),t!==null)return t;e=e.sibling}return null}function Ht(e,t,a,n,i,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,n,i,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Ht(e.child,t,a,n,i,r))return!0;e=e.sibling}return!1}function ii(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function rh(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Xf(e){var t=[null,null],a=ii(e);return a===null||Zf(t,e,a.child,{foundSelf:!1}),t}function Zf(e,t,a,n){for(;a!==null;){if(a===t)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&Zf(e,t,a.child,n))return!0;a=a.sibling}return!1}function lt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(A(559))}}var Si=null,Ou=null;function M0(e,t,a){return e===a?!0:e===t?(Si=e,!0):!1}function D0(e,t,a){return e===a?(Ou=e,!1):e===t?(Ou!==null&&(Si=e),!0):!1}function lh(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function _u(e,t,a){for(var n=0,i=e;i;i=a(i))n++;i=0;for(var r=t;r;r=a(r))i++;for(;0<n-i;)e=a(e),n--;for(;0<i-n;)t=a(t),i--;for(;n--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var je=Object.assign,z0=Symbol.for("react.element"),Ul=Symbol.for("react.transitional.element"),Br=Symbol.for("react.portal"),Ci=Symbol.for("react.fragment"),Kf=Symbol.for("react.strict_mode"),Lu=Symbol.for("react.profiler"),Jf=Symbol.for("react.consumer"),Ta=Symbol.for("react.context"),Pc=Symbol.for("react.forward_ref"),Hu=Symbol.for("react.suspense"),Uu=Symbol.for("react.suspense_list"),Yc=Symbol.for("react.memo"),on=Symbol.for("react.lazy");Symbol.for("react.scope");var ju=Symbol.for("react.activity"),R0=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var B0=Symbol.for("react.memo_cache_sentinel"),Fu=Symbol.for("react.view_transition"),O0=Symbol.for("react.recoverable"),oh=Symbol.iterator;function Nr(e){return e===null||typeof e!="object"?null:(e=oh&&e[oh]||e["@@iterator"],typeof e=="function"?e:null)}var _0=Symbol.for("react.client.reference");function Vu(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===_0?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ci:return"Fragment";case Lu:return"Profiler";case Kf:return"StrictMode";case Hu:return"Suspense";case Uu:return"SuspenseList";case ju:return"Activity";case Fu:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Br:return"Portal";case Ta:return e.displayName||"Context";case Jf:return(e._context.displayName||"Context")+".Consumer";case Pc:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Yc:return t=e.displayName||null,t!==null?t:Vu(e.type)||"Memo";case on:t=e._payload,e=e._init;try{return Vu(e(t))}catch{}}return null}var Or=Array.isArray,le=Gf.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ae=N0.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Pn={pending:!1,data:null,method:null,action:null},qu=[],Ei=-1;function _a(e){return{current:e}}function bt(e){0>Ei||(e.current=qu[Ei],qu[Ei]=null,Ei--)}function Ie(e,t){Ei++,qu[Ei]=e.current,e.current=t}var Ra=_a(null),Jr=_a(null),mn=_a(null),Eo=_a(null);function Ao(e,t){switch(Ie(mn,t),Ie(Jr,e),Ie(Ra,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?kf(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=kf(t),e=x1(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}bt(Ra),Ie(Ra,e)}function Pi(){bt(Ra),bt(Jr),bt(mn)}function Gu(e){var t=e.memoizedState;t!==null&&(tr._currentValue=t.memoizedState,Ie(Eo,e)),t=Ra.current;var a=x1(t,e.type);t!==a&&(Ie(Jr,e),Ie(Ra,a))}function No(e){Jr.current===e&&(bt(Ra),bt(Jr)),Eo.current===e&&(bt(Eo),tr._currentValue=Pn)}var nu,sh;function rn(e){if(nu===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);nu=t&&t[1]||"",sh=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+nu+e+sh}var iu=!1;function ru(e,t){if(!e||iu)return"";iu=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(y){var p=y}Reflect.construct(e,[],d)}else{try{d.call()}catch(y){p=y}d=!1;try{var h=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),d=!0,new e}finally{d&&(h!==void 0?Object.defineProperty(e.prototype,"props",h):delete e.prototype.props)}}}else{try{throw Error()}catch(y){p=y}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(y){if(y&&p&&typeof y.stack=="string")return[y.stack,p.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=n.DetermineComponentFrameRoot(),l=r[0],o=r[1];if(l&&o){var s=l.split(`
`),u=o.split(`
`);for(i=n=0;n<s.length&&!s[n].includes("DetermineComponentFrameRoot");)n++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(n===s.length||i===u.length)for(n=s.length-1,i=u.length-1;1<=n&&0<=i&&s[n]!==u[i];)i--;for(;1<=n&&0<=i;n--,i--)if(s[n]!==u[i]){if(n!==1||i!==1)do if(n--,i--,0>i||s[n]!==u[i]){var c=`
`+s[n].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=n&&0<=i);break}}}finally{iu=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?rn(a):""}function L0(e,t){switch(e.tag){case 26:case 27:case 5:return rn(e.type);case 16:return rn("Lazy");case 13:return e.child!==t&&t!==null?rn("Suspense Fallback"):rn("Suspense");case 19:return rn("SuspenseList");case 0:case 15:return ru(e.type,!1);case 11:return ru(e.type.render,!1);case 1:return ru(e.type,!0);case 31:return rn("Activity");case 30:return rn("ViewTransition");default:return""}}function uh(e){try{var t="",a=null;do t+=L0(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Iu=Object.prototype.hasOwnProperty,Qc=ot.unstable_scheduleCallback,lu=ot.unstable_cancelCallback,H0=ot.unstable_shouldYield,U0=ot.unstable_requestPaint,Yt=ot.unstable_now,j0=ot.unstable_getCurrentPriorityLevel,Wf=ot.unstable_ImmediatePriority,$f=ot.unstable_UserBlockingPriority,To=ot.unstable_NormalPriority,F0=ot.unstable_LowPriority,eg=ot.unstable_IdlePriority,V0=ot.log,q0=ot.unstable_setDisableYieldValue,fl=null,Qt=null;function cn(e){if(typeof V0=="function"&&q0(e),Qt&&typeof Qt.setStrictMode=="function")try{Qt.setStrictMode(fl,e)}catch{}}var Xt=Math.clz32?Math.clz32:P0,G0=Math.log,I0=Math.LN2;function P0(e){return e>>>=0,e===0?32:31-(G0(e)/I0|0)|0}var jl=256,Fl=262144,Vl=4194304;function Fn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function es(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var i=0,r=e.suspendedLanes,l=e.pingedLanes;e=e.warmLanes;var o=n&134217727;return o!==0?(n=o&~r,n!==0?i=Fn(n):(l&=o,l!==0?i=Fn(l):a||(a=o&~e,a!==0&&(i=Fn(a))))):(o=n&~r,o!==0?i=Fn(o):l!==0?i=Fn(l):a||(a=n&~e,a!==0&&(i=Fn(a)))),i===0?0:t!==0&&t!==i&&(t&r)===0&&(r=i&-i,a=t&-t,r>=a||r===32&&(a&4194048)!==0)?t:i}function gl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function tg(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var n=31-Xt(a),i=1<<n;t|=e[n],a&=~i}return t}function Y0(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ag(){var e=Vl;return Vl<<=1,(Vl&62914560)===0&&(Vl=4194304),e}function ou(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function ml(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Q0(e,t,a,n,i,r){var l=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var o=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(a=l&~a;0<a;){var c=31-Xt(a),d=1<<c;o[c]=0,s[c]=-1;var p=u[c];if(p!==null)for(u[c]=null,c=0;c<p.length;c++){var h=p[c];h!==null&&(h.lane&=-536870913)}a&=~d}n!==0&&ng(e,n,0),r!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=r&~(l&~t))}function ng(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-Xt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function ig(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-Xt(a),i=1<<n;i&t|e[n]&t&&(e[n]|=t),a&=~i}}function rg(e,t){var a=t&-t;return a=(a&42)!==0?1:Xc(a),(a&(e.suspendedLanes|t))!==0?0:a}function Xc(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Zc(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function lg(){var e=Ae.p;return e!==0?e:(e=window.event,e===void 0?32:V1(e.type))}function ch(e,t){var a=Ae.p;try{return Ae.p=e,t()}finally{Ae.p=a}}var Wa=Math.random().toString(36).slice(2),mt="__reactFiber$"+Wa,Ut="__reactProps$"+Wa,ir="__reactContainer$"+Wa,dh="__reactEvents$"+Wa,X0="__reactListeners$"+Wa,Z0="__reactHandles$"+Wa,ph="__reactResources$"+Wa,vl="__reactMarker$"+Wa,Mo="__reactLoad$"+Wa;function ts(e){delete e[mt],delete e[Ut],delete e[X0],delete e[Z0]}function Gn(e){var t;if(t=e[mt])return t;for(var a=e.parentNode;a;){if(t=a[ir]||a[mt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Df(e);e!==null;){if(a=e[mt])return a;e=Df(e)}return t}e=a,a=e.parentNode}return null}function rr(e){if(e=e[mt]||e[ir]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function _r(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(A(33))}function _i(e){var t=e[ph];return t||(t=e[ph]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ht(e){e[vl]=!0}function og(e){e[Mo]=void 0}var sg=new Set,ug={};function ri(e,t){Yi(e,t),Yi(e+"Capture",t)}function Yi(e,t){for(ug[e]=t,e=0;e<t.length;e++)sg.add(t[e])}var K0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),hh={},fh={};function J0(e){return Iu.call(fh,e)?!0:Iu.call(hh,e)?!1:K0.test(e)?fh[e]=!0:(hh[e]=!0,!1)}var we=!1;function gh(){var e=we;return we=!1,e}function ro(e,t,a){if(J0(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function ql(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function Fa(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,n)}}function qt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function cg(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function W0(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,r=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(l){a=""+l,r.call(this,l)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(l){a=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Pu(e){if(!e._valueTracker){var t=cg(e)?"checked":"value";e._valueTracker=W0(e,t,""+e[t])}}function dg(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=cg(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}var $0=/[\n"\\]/g;function ia(e){return e.replace($0,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Yu(e,t,a,n,i,r,l,o){e.name="",l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.type=l:e.removeAttribute("type"),t!=null?l==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+qt(t)):e.value!==""+qt(t)&&(e.value=""+qt(t)):l!=="submit"&&l!=="reset"||e.removeAttribute("value"),t!=null?l==="number"&&e.value==t?su(e,qt(e.value)):su(e,qt(t)):a!=null?su(e,qt(a)):n!=null&&e.removeAttribute("value"),i==null&&r!=null&&(e.defaultChecked=!!r),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+qt(o):e.removeAttribute("name")}function pg(e,t,a,n,i,r,l,o){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||a!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){Pu(e);return}a=a!=null?""+qt(a):"",t=t!=null?""+qt(t):a,o||t===e.value||(e.value=t),e.defaultValue=t}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=o?e.checked:!!n,e.defaultChecked=!!n,l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.name=l),Pu(e)}function su(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Li(e,t,a,n){if(e=e.options,t){t={};for(var i=0;i<a.length;i++)t["$"+a[i]]=!0;for(a=0;a<e.length;a++)i=t.hasOwnProperty("$"+e[a].value),e[a].selected!==i&&(e[a].selected=i),i&&n&&(e[a].defaultSelected=!0)}else{for(a=""+qt(a),t=null,i=0;i<e.length;i++){if(e[i].value===a){e[i].selected=!0,n&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function hg(e,t,a){if(t!=null&&(t=""+qt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+qt(a):""}function fg(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(A(92));if(Or(n)){if(1<n.length)throw Error(A(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=qt(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),Pu(e)}function Qi(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var eb=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function mh(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||eb.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function gg(e,t,a){if(t!=null&&typeof t!="object")throw Error(A(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="",we=!0);for(var i in t)n=t[i],t.hasOwnProperty(i)&&a[i]!==n&&(mh(e,i,n),we=!0)}else for(var r in t)t.hasOwnProperty(r)&&mh(e,r,t[r])}function Kc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var tb=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ab=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function lo(e){return ab.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ma(){}var Qu=null;function Jc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ai=null,Hi=null;function vh(e){var t=rr(e);if(t&&(e=t.stateNode)){var a=e[Ut]||null;e:switch(e=t.stateNode,t.type){case"input":if(Yu(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ia(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var i=n[Ut]||null;if(!i)throw Error(A(90));Yu(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&dg(n)}break e;case"textarea":hg(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Li(e,!!a.multiple,t,!1)}}}var uu=!1;function mg(e,t,a){if(uu)return e(t,a);uu=!0;try{var n=e(t);return n}finally{if(uu=!1,(Ai!==null||Hi!==null)&&(gs(),Ai&&(t=Ai,e=Hi,Hi=Ai=null,vh(t),e)))for(t=0;t<e.length;t++)vh(e[t])}}function Wr(e,t){var a=e.stateNode;if(a===null)return null;var n=a[Ut]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(A(231,t,typeof a));return a}var Ya=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xu=!1;if(Ya)try{vi={},Object.defineProperty(vi,"passive",{get:function(){Xu=!0}}),window.addEventListener("test",vi,vi),window.removeEventListener("test",vi,vi)}catch{Xu=!1}var vi,dn=null,Wc=null,oo=null;function vg(){if(oo)return oo;var e,t=Wc,a=t.length,n,i="value"in dn?dn.value:dn.textContent,r=i.length;for(e=0;e<a&&t[e]===i[e];e++);var l=a-e;for(n=1;n<=l&&t[a-n]===i[r-n];n++);return oo=i.slice(e,1<n?1-n:void 0)}function so(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Gl(){return!0}function bh(){return!1}function zt(e){function t(a,n,i,r,l){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=r,this.target=l,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(a=e[o],this[o]=a?a(r):r[o]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Gl:bh,this.isPropagationStopped=bh,this}return je(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Gl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Gl)},persist:function(){},isPersistent:Gl}),t}var zn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},as=zt(zn),bl=je({},zn,{view:0,detail:0}),nb=zt(bl),cu,du,Tr,ns=je({},bl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$c,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Tr&&(Tr&&e.type==="mousemove"?(cu=e.screenX-Tr.screenX,du=e.screenY-Tr.screenY):du=cu=0,Tr=e),cu)},movementY:function(e){return"movementY"in e?e.movementY:du}}),xh=zt(ns),ib=je({},ns,{dataTransfer:0}),rb=zt(ib),lb=je({},bl,{relatedTarget:0}),pu=zt(lb),ob=je({},zn,{animationName:0,elapsedTime:0,pseudoElement:0}),sb=zt(ob),ub=je({},zn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),cb=zt(ub),db=je({},zn,{data:0}),yh=zt(db),pb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},hb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gb(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=fb[e])?!!t[e]:!1}function $c(){return gb}var mb=je({},bl,{key:function(e){if(e.key){var t=pb[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=so(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?hb[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$c,charCode:function(e){return e.type==="keypress"?so(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?so(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),vb=zt(mb),bb=je({},ns,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wh=zt(bb),xb=je({},zn,{submitter:0}),yb=zt(xb),wb=je({},bl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$c}),kb=zt(wb),Sb=je({},zn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Cb=zt(Sb),Eb=je({},ns,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ab=zt(Eb),Nb=je({},zn,{newState:0,oldState:0,source:0}),Tb=zt(Nb),Mb=[9,13,27,32],ed=Ya&&"CompositionEvent"in window,Ur=null;Ya&&"documentMode"in document&&(Ur=document.documentMode);var Db=Ya&&"TextEvent"in window&&!Ur,bg=Ya&&(!ed||Ur&&8<Ur&&11>=Ur),kh=" ",Sh=!1;function xg(e,t){switch(e){case"keyup":return Mb.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function yg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ni=!1;function zb(e,t){switch(e){case"compositionend":return yg(t);case"keypress":return t.which!==32?null:(Sh=!0,kh);case"textInput":return e=t.data,e===kh&&Sh?null:e;default:return null}}function Rb(e,t){if(Ni)return e==="compositionend"||!ed&&xg(e,t)?(e=vg(),oo=Wc=dn=null,Ni=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return bg&&t.locale!=="ko"?null:t.data;default:return null}}var Bb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ch(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Bb[e.type]:t==="textarea"}function wg(e,t,a,n){Ai?Hi?Hi.push(n):Hi=[n]:Ai=n,t=Jo(t,"onChange"),0<t.length&&(a=new as("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var jr=null,$r=null;function Ob(e){m1(e,0)}function is(e){var t=_r(e);if(dg(t))return e}function Eh(e,t){if(e==="change")return t}var kg=!1;Ya&&(Ya?(Pl="oninput"in document,Pl||(hu=document.createElement("div"),hu.setAttribute("oninput","return;"),Pl=typeof hu.oninput=="function"),Il=Pl):Il=!1,kg=Il&&(!document.documentMode||9<document.documentMode));var Il,Pl,hu;function Ah(){jr&&(jr.detachEvent("onpropertychange",Sg),$r=jr=null)}function Sg(e){if(e.propertyName==="value"&&is($r)){var t=[];wg(t,$r,e,Jc(e)),mg(Ob,t)}}function _b(e,t,a){e==="focusin"?(Ah(),jr=t,$r=a,jr.attachEvent("onpropertychange",Sg)):e==="focusout"&&Ah()}function Lb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return is($r)}function Hb(e,t){if(e==="click")return is(t)}function Ub(e,t){if(e==="input"||e==="change")return is(t)}function jb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Kt=typeof Object.is=="function"?Object.is:jb;function el(e,t){if(Kt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!Iu.call(t,i)||!Kt(e[i],t[i]))return!1}return!0}function Zu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Nh(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Th(e,t){var a=Nh(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Nh(a)}}function Cg(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Cg(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Eg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Zu(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Zu(e.document)}return t}function td(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Fb=Ya&&"documentMode"in document&&11>=document.documentMode,Ti=null,Ku=null,Fr=null,Ju=!1;function Mh(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ju||Ti==null||Ti!==Zu(n)||(n=Ti,"selectionStart"in n&&td(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Fr&&el(Fr,n)||(Fr=n,n=Jo(Ku,"onSelect"),0<n.length&&(t=new as("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=Ti)))}function Un(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Mi={animationend:Un("Animation","AnimationEnd"),animationiteration:Un("Animation","AnimationIteration"),animationstart:Un("Animation","AnimationStart"),transitionrun:Un("Transition","TransitionRun"),transitionstart:Un("Transition","TransitionStart"),transitioncancel:Un("Transition","TransitionCancel"),transitionend:Un("Transition","TransitionEnd")},fu={},Ag={};Ya&&(Ag=document.createElement("div").style,"AnimationEvent"in window||(delete Mi.animationend.animation,delete Mi.animationiteration.animation,delete Mi.animationstart.animation),"TransitionEvent"in window||delete Mi.transitionend.transition);function li(e){if(fu[e])return fu[e];if(!Mi[e])return e;var t=Mi[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Ag)return fu[e]=t[a];return e}var Ng=li("animationend"),Tg=li("animationiteration"),Mg=li("animationstart"),Vb=li("transitionrun"),qb=li("transitionstart"),Gb=li("transitioncancel"),Dg=li("transitionend"),zg=new Map,Wu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Wu.push("scrollEnd");function ga(e,t){zg.set(e,t),ri(t,[e])}var Ib=0;function Qa(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=fa.identifierPrefix;var a=Ib++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function Dh(e){if(e==null||typeof e=="string")return e;var t=null,a=Ii;if(a!==null)for(var n=0;n<a.length;n++){var i=e[a[n]];if(i!=null){if(i==="none")return"none";t=t==null?i:t+(" "+i)}}return t??e.default}function $a(e,t){return e=Dh(e),t=Dh(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Do=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ta=[],Di=0,ad=0;function rs(){for(var e=Di,t=ad=Di=0;t<e;){var a=ta[t];ta[t++]=null;var n=ta[t];ta[t++]=null;var i=ta[t];ta[t++]=null;var r=ta[t];if(ta[t++]=null,n!==null&&i!==null){var l=n.pending;l===null?i.next=i:(i.next=l.next,l.next=i),n.pending=i}r!==0&&Rg(a,i,r)}}function ls(e,t,a,n){ta[Di++]=e,ta[Di++]=t,ta[Di++]=a,ta[Di++]=n,ad|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function nd(e,t,a,n){return ls(e,t,a,n),zo(e)}function oi(e,t){return ls(e,null,null,t),zo(e)}function Rg(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var i=!1,r=e.return;r!==null;)r.childLanes|=a,n=r.alternate,n!==null&&(n.childLanes|=a),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(i=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,i&&t!==null&&(i=31-Xt(a),e=r.hiddenUpdates,n=e[i],n===null?e[i]=[t]:n.push(t),t.lane=a|536870912),r):null}function zo(e){if(50<Kr)throw Kr=0,xo=null,Error(A(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var zi={};function Pb(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function _t(e,t,a,n){return new Pb(e,t,a,n)}function id(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ia(e,t){var a=e.alternate;return a===null?(a=_t(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Bg(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function uo(e,t,a,n,i,r){var l=0;if(n=e,typeof n=="function")id(n)&&(l=1);else if(typeof n=="string")l=vy(e,a,Ra.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(n){case ju:return e=_t(31,a,t,i),e.elementType=ju,e.lanes=r,e;case Ci:return Yn(a.children,i,r,t);case Kf:l=8,i|=24;break;case Lu:return e=_t(12,a,t,i|2),e.elementType=Lu,e.lanes=r,e;case Hu:return e=_t(13,a,t,i),e.elementType=Hu,e.lanes=r,e;case Uu:return e=_t(19,a,t,i),e.elementType=Uu,e.lanes=r,e;case R0:case Fu:return e=i|32,e=_t(30,a,t,e),e.elementType=Fu,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Ta:l=10;break e;case Jf:l=9;break e;case Pc:l=11;break e;case Yc:l=14;break e;case on:l=16,n=null;break e}l=29,a=Error(A(130,e===null?"null":typeof e,"")),n=null}return t=_t(l,a,t,i),t.elementType=e,t.type=n,t.lanes=r,t}function Yn(e,t,a,n){return e=_t(7,e,n,t),e.lanes=a,e}function gu(e,t,a){return e=_t(6,e,null,t),e.lanes=a,e}function Og(e){var t=_t(18,null,null,0);return t.stateNode=e,t}function mu(e,t,a){return t=_t(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var zh=new WeakMap;function ra(e,t){if(typeof e=="object"&&e!==null){var a=zh.get(e);return a!==void 0?a:(t={value:e,source:t,stack:uh(t)},zh.set(e,t),t)}return{value:e,source:t,stack:uh(t)}}var Ri=[],Bi=0,Ro=null,tl=0,aa=[],na=0,An=null,Da=1,za="";function qa(e,t){Ri[Bi++]=tl,Ri[Bi++]=Ro,Ro=e,tl=t}function _g(e,t,a){aa[na++]=Da,aa[na++]=za,aa[na++]=An,An=e;var n=Da;e=za;var i=32-Xt(n)-1;n&=~(1<<i),a+=1;var r=32-Xt(t)+i;if(30<r){var l=i-i%5;r=(n&(1<<l)-1).toString(32),n>>=l,i-=l,Da=1<<32-Xt(t)+i|a<<i|n,za=r+e}else Da=1<<r|a<<i|n,za=e}function os(e){e.return!==null&&(qa(e,1),_g(e,1,0))}function rd(e){for(;e===Ro;)Ro=Ri[--Bi],Ri[Bi]=null,tl=Ri[--Bi],Ri[Bi]=null;for(;e===An;)An=aa[--na],aa[na]=null,za=aa[--na],aa[na]=null,Da=aa[--na],aa[na]=null}function Lg(e,t){aa[na++]=Da,aa[na++]=za,aa[na++]=An,Da=t.id,za=t.overflow,An=e}var ft=null,Ge=null,fe=!1,vn=null,la=!1,$u=Error(A(519));function Nn(e){var t=Error(A(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw al(ra(t,e)),$u}function Rh(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[mt]=e,t[Ut]=n,a){case"dialog":ve("cancel",t),ve("close",t);break;case"iframe":case"object":case"embed":ve("load",t);break;case"video":case"audio":for(a=0;a<ll.length;a++)ve(ll[a],t);break;case"source":ve("error",t);break;case"img":case"image":case"link":ve("error",t),ve("load",t);break;case"details":ve("toggle",t);break;case"input":ve("invalid",t),pg(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":ve("invalid",t);break;case"textarea":ve("invalid",t),fg(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||b1(t.textContent,a)?(n.popover!=null&&(ve("beforetoggle",t),ve("toggle",t)),n.onScroll!=null&&ve("scroll",t),n.onScrollEnd!=null&&ve("scrollend",t),n.onClick!=null&&(t.onclick=Ma),t=!0):t=!1,t||Nn(e,!0)}function Bo(e){for(ft=e.return;ft;)switch(ft.tag){case 5:case 31:case 13:la=!1;return;case 27:case 3:la=!0;return;default:ft=ft.return}}function bi(e){if(e!==ft)return!1;if(!fe)return Bo(e),fe=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Hc(e.type,e.memoizedProps)),a=!a),a&&Ge&&Nn(e),Bo(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(A(317));Ge=Mf(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(A(317));Ge=Mf(e)}else t===27?(t=Ge,Rn(e.type)?(e=Vc,Vc=null,Ge=e):Ge=t):Ge=ft?oa(e.stateNode.nextSibling):null;return!0}function Kn(){Ge=ft=null,fe=!1}function vu(){var e=vn;return e!==null&&(Bt===null?Bt=e:Bt.push.apply(Bt,e),vn=null),e}function al(e){vn===null?vn=[e]:vn.push(e)}var ec=_a(null),si=null,Ga=null;function pn(e,t,a){Ie(ec,t._currentValue),t._currentValue=a}function Pa(e){e._currentValue=ec.current,bt(ec)}function co(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function tc(e,t,a,n){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var r=i.dependencies;if(r!==null){var l=i.child;r=r.firstContext;e:for(;r!==null;){var o=r;r=i;for(var s=0;s<t.length;s++)if(o.context===t[s]){r.lanes|=a,o=r.alternate,o!==null&&(o.lanes|=a),co(r.return,a,e),n||(l=null);break e}r=o.next}}else if(i.tag===18){if(l=i.return,l===null)throw Error(A(341));l.lanes|=a,r=l.alternate,r!==null&&(r.lanes|=a),co(l,a,e),l=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=a,l=i.alternate,l!==null&&(l.lanes|=a),co(i.return,a,e),l=i.child,l=l!==null?l.sibling:null):l=i.child;if(l!==null)l.return=i;else for(l=i;l!==null;){if(l===e){l=null;break}if(i=l.sibling,i!==null){i.return=l.return,l=i;break}l=l.return}i=l}}function Jn(e,t,a,n){e=null;for(var i=t,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var l=i.alternate;if(l===null)throw Error(A(387));if(l=l.memoizedProps,l!==null){var o=i.type;Kt(i.pendingProps.value,l.value)||(e!==null?e.push(o):e=[o])}}else if(i===Eo.current){if(l=i.alternate,l===null)throw Error(A(387));l.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(tr):e=[tr])}i=i.return}return e!==null&&tc(t,e,a,n),t.flags|=262144,e!==null}function Oo(e){for(e=e.firstContext;e!==null;){if(!Kt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Wn(e){si=e,Ga=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function vt(e){return Hg(si,e)}function Yl(e,t){return si===null&&Wn(e),Hg(e,t)}function Hg(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Ga===null){if(e===null)throw Error(A(308));Ga=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ga=Ga.next=t;return a}var Yb=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},Qb=ot.unstable_scheduleCallback,Xb=ot.unstable_NormalPriority,nt={$$typeof:Ta,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ld(){return{controller:new Yb,data:new Map,refCount:0}}function xl(e){e.refCount--,e.refCount===0&&Qb(Xb,function(){e.controller.abort()})}function Bh(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var n=t[e];a.indexOf(n)===-1&&a.push(n)}}}var Lr=null;function Zb(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Vr=null,ac=0,$n=0,Ui=null;function Kb(e,t){if(Vr===null){var a=Vr=[];ac=0,$n=Od(),Ui={status:"pending",value:void 0,then:function(n){a.push(n)}}}return ac++,t.then(Oh,Oh),t}function Oh(){if(--ac===0&&(Lr=null,Vr!==null)){Ui!==null&&(Ui.status="fulfilled");var e=Vr;Vr=null,$n=0,Ui=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Jb(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var i=0;i<a.length;i++)(0,a[i])(t)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var _h=le.S;le.S=function(e,t){if(t1=Yt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Kb(e,t),Lr!==null)for(var a=Wi;a!==null;)Bh(a,Lr),a=a.next;if(a=e.types,a!==null){for(var n=Wi;n!==null;)Bh(n,a),n=n.next;if($n!==0){n=Lr,n===null&&(n=Lr=[]);for(var i=0;i<a.length;i++){var r=a[i];n.indexOf(r)===-1&&n.push(r)}}}_h!==null&&_h(e,t)};var Qn=_a(null);function od(){var e=Qn.current;return e!==null?e:Ue.pooledCache}function po(e,t){t===null?Ie(Qn,Qn.current):Ie(Qn,t.pool)}function Ug(){var e=od();return e===null?null:{parent:nt._currentValue,pool:e}}var lr=Error(A(460)),sd=Error(A(474)),ss=Error(A(542)),_o={then:function(){}};function Lh(e){return e=e.status,e==="fulfilled"||e==="rejected"}function jg(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Ma,Ma),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Uh(e),e===void 0&&!("reason"in t)?Error(A(600)):e;default:if(typeof t.status=="string")t.then(Ma,Ma);else{if(e=Ue,e!==null&&100<e.shellSuspendCounter)throw Error(A(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=n}},function(n){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Uh(e),e}throw Xn=t,lr}}function Vn(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Xn=a,lr):a}}var Xn=null;function Hh(){if(Xn===null)throw Error(A(459));var e=Xn;return Xn=null,e}function Uh(e){if(e===lr||e===ss)throw Error(A(483))}var ji=null,nl=0;function Ql(e){var t=nl;return nl+=1,ji===null&&(ji=[]),jg(ji,e,t)}function nn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Xl(e,t){throw t.$$typeof===z0?Error(A(525)):(e=Object.prototype.toString.call(t),Error(A(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Fg(e){function t(g,m){if(e){var f=g.deletions;f===null?(g.deletions=[m],g.flags|=16):f.push(m)}}function a(g,m){if(!e)return null;for(;m!==null;)t(g,m),m=m.sibling;return null}function n(g){for(var m=new Map;g!==null;)g.key===null?m.set(g.index,g):m.set(g.key,g),g=g.sibling;return m}function i(g,m){return g=Ia(g,m),g.index=0,g.sibling=null,g}function r(g,m,f){return g.index=f,e?(f=g.alternate,f!==null?(f=f.index,f<m?(g.flags|=2,m):f):(g.flags|=134217730,m)):(g.flags|=1048576,m)}function l(g){return e&&g.alternate===null&&(g.flags|=134217730),g}function o(g,m,f,b){return m===null||m.tag!==6?(m=gu(f,g.mode,b),m.return=g,m):(m=i(m,f),m.return=g,m)}function s(g,m,f,b){var w=f.type;return w===Ci?(g=c(g,m,f.props.children,b,f.key),nn(g,f),g):m!==null&&(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===on&&Vn(w)===m.type)?(m=i(m,f.props),nn(m,f),m.return=g,m):(m=uo(f.type,f.key,f.props,null,g.mode,b),nn(m,f),m.return=g,m)}function u(g,m,f,b){return m===null||m.tag!==4||m.stateNode.containerInfo!==f.containerInfo||m.stateNode.implementation!==f.implementation?(m=mu(f,g.mode,b),m.return=g,m):(m=i(m,f.children||[]),m.return=g,m)}function c(g,m,f,b,w){return m===null||m.tag!==7?(m=Yn(f,g.mode,b,w),m.return=g,m):(m=i(m,f),m.return=g,m)}function d(g,m,f){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=gu(""+m,g.mode,f),m.return=g,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Ul:return f=uo(m.type,m.key,m.props,null,g.mode,f),nn(f,m),f.return=g,f;case Br:return m=mu(m,g.mode,f),m.return=g,m;case on:return m=Vn(m),d(g,m,f)}if(Or(m)||Nr(m))return m=Yn(m,g.mode,f,null),m.return=g,m;if(typeof m.then=="function")return d(g,Ql(m),f);if(m.$$typeof===Ta)return d(g,Yl(g,m),f);Xl(g,m)}return null}function p(g,m,f,b){var w=m!==null?m.key:null;if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return w!==null?null:o(g,m,""+f,b);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Ul:return f.key===w?s(g,m,f,b):null;case Br:return f.key===w?u(g,m,f,b):null;case on:return f=Vn(f),p(g,m,f,b)}if(Or(f)||Nr(f))return w!==null?null:c(g,m,f,b,null);if(typeof f.then=="function")return p(g,m,Ql(f),b);if(f.$$typeof===Ta)return p(g,m,Yl(g,f),b);Xl(g,f)}return null}function h(g,m,f,b,w){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return g=g.get(f)||null,o(m,g,""+b,w);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Ul:return g=g.get(b.key===null?f:b.key)||null,s(m,g,b,w);case Br:return g=g.get(b.key===null?f:b.key)||null,u(m,g,b,w);case on:return b=Vn(b),h(g,m,f,b,w)}if(Or(b)||Nr(b))return g=g.get(f)||null,c(m,g,b,w,null);if(typeof b.then=="function")return h(g,m,f,Ql(b),w);if(b.$$typeof===Ta)return h(g,m,f,Yl(m,b),w);Xl(m,b)}return null}function y(g,m,f,b){for(var w=null,T=null,M=m,R=m=0,q=null;M!==null&&R<f.length;R++){M.index>R?(q=M,M=null):q=M.sibling;var j=p(g,M,f[R],b);if(j===null){M===null&&(M=q);break}e&&M&&j.alternate===null&&t(g,M),m=r(j,m,R),T===null?w=j:T.sibling=j,T=j,M=q}if(R===f.length)return a(g,M),fe&&qa(g,R),w;if(M===null){for(;R<f.length;R++)M=d(g,f[R],b),M!==null&&(m=r(M,m,R),T===null?w=M:T.sibling=M,T=M);return fe&&qa(g,R),w}for(M=n(M);R<f.length;R++)q=h(M,g,R,f[R],b),q!==null&&(e&&(j=q.alternate,j!==null&&M.delete(j.key===null?R:j.key)),m=r(q,m,R),T===null?w=q:T.sibling=q,T=q);return e&&M.forEach(function(X){return t(g,X)}),fe&&qa(g,R),w}function x(g,m,f,b){if(f==null)throw Error(A(151));for(var w=null,T=null,M=m,R=m=0,q=null,j=f.next();M!==null&&!j.done;R++,j=f.next()){M.index>R?(q=M,M=null):q=M.sibling;var X=p(g,M,j.value,b);if(X===null){M===null&&(M=q);break}e&&M&&X.alternate===null&&t(g,M),m=r(X,m,R),T===null?w=X:T.sibling=X,T=X,M=q}if(j.done)return a(g,M),fe&&qa(g,R),w;if(M===null){for(;!j.done;R++,j=f.next())j=d(g,j.value,b),j!==null&&(m=r(j,m,R),T===null?w=j:T.sibling=j,T=j);return fe&&qa(g,R),w}for(M=n(M);!j.done;R++,j=f.next())j=h(M,g,R,j.value,b),j!==null&&(e&&(q=j.alternate,q!==null&&M.delete(q.key===null?R:q.key)),m=r(j,m,R),T===null?w=j:T.sibling=j,T=j);return e&&M.forEach(function(H){return t(g,H)}),fe&&qa(g,R),w}function C(g,m,f,b){if(typeof f=="object"&&f!==null&&f.type===Ci&&f.key===null&&f.props.ref===void 0&&(f=f.props.children),typeof f=="object"&&f!==null){switch(f.$$typeof){case Ul:e:{for(var w=f.key;m!==null;){if(m.key===w){if(w=f.type,w===Ci){if(m.tag===7){a(g,m.sibling),b=i(m,f.props.children),nn(b,f),b.return=g,g=b;break e}}else if(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===on&&Vn(w)===m.type){a(g,m.sibling),b=i(m,f.props),nn(b,f),b.return=g,g=b;break e}a(g,m);break}else t(g,m);m=m.sibling}f.type===Ci?(b=Yn(f.props.children,g.mode,b,f.key),nn(b,f),b.return=g,g=b):(b=uo(f.type,f.key,f.props,null,g.mode,b),nn(b,f),b.return=g,g=b)}return l(g);case Br:e:{for(w=f.key;m!==null;){if(m.key===w)if(m.tag===4&&m.stateNode.containerInfo===f.containerInfo&&m.stateNode.implementation===f.implementation){a(g,m.sibling),b=i(m,f.children||[]),b.return=g,g=b;break e}else{a(g,m);break}else t(g,m);m=m.sibling}b=mu(f,g.mode,b),b.return=g,g=b}return l(g);case on:return f=Vn(f),C(g,m,f,b)}if(Or(f))return y(g,m,f,b);if(Nr(f)){if(w=Nr(f),typeof w!="function")throw Error(A(150));return f=w.call(f),x(g,m,f,b)}if(typeof f.then=="function")return C(g,m,Ql(f),b);if(f.$$typeof===Ta)return C(g,m,Yl(g,f),b);Xl(g,f)}return typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint"?(f=""+f,m!==null&&m.tag===6?(a(g,m.sibling),b=i(m,f),b.return=g,g=b):(a(g,m),b=gu(f,g.mode,b),b.return=g,g=b),l(g)):a(g,m)}return function(g,m,f,b){try{nl=0;var w=C(g,m,f,b);return ji=null,w}catch(M){if(M===lr||M===ss)throw M;var T=_t(29,M,null,g.mode);return T.lanes=b,T.return=g,T}finally{}}}var ei=Fg(!0),Vg=Fg(!1),sn=!1;function ud(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function nc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function bn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function xn(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(Ee&2)!==0){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,t=zo(e),Rg(e,null,a),t}return ls(e,n,t,a),zo(e)}function qr(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,ig(e,a)}}function bu(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,r=null;if(a=a.firstBaseUpdate,a!==null){do{var l={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};r===null?i=r=l:r=r.next=l,a=a.next}while(a!==null);r===null?i=r=t:r=r.next=t}else i=r=t;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var ic=!1;function Gr(){if(ic){var e=Ui;if(e!==null)throw e}}function Ir(e,t,a,n){ic=!1;var i=e.updateQueue;sn=!1;var r=i.firstBaseUpdate,l=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var s=o,u=s.next;s.next=null,l===null?r=u:l.next=u,l=s;var c=e.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==l&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=s))}if(r!==null){var d=i.baseState;l=0,c=u=s=null,o=r;do{var p=o.lane&-536870913,h=p!==o.lane;if(h?(xe&p)===p:(n&p)===p){p!==0&&p===$n&&(ic=!0),c!==null&&(c=c.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var y=e,x=o;p=t;var C=a;switch(x.tag){case 1:if(y=x.payload,typeof y=="function"){d=y.call(C,d,p);break e}d=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=x.payload,p=typeof y=="function"?y.call(C,d,p):y,p==null)break e;d=je({},d,p);break e;case 2:sn=!0}}p=o.callback,p!==null&&(e.flags|=64,h&&(e.flags|=8192),h=i.callbacks,h===null?i.callbacks=[p]:h.push(p))}else h={lane:p,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=h,s=d):c=c.next=h,l|=p;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;h=o,o=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);c===null&&(s=d),i.baseState=s,i.firstBaseUpdate=u,i.lastBaseUpdate=c,r===null&&(i.shared.lanes=0),Dn|=l,e.lanes=l,e.memoizedState=d}}function qg(e,t){if(typeof e!="function")throw Error(A(191,e));e.call(t)}function Gg(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)qg(a[e],t)}var Tn=_a(null),Lo=_a(0);function jh(e,t){e=Ja,Ie(Lo,e),Ie(Tn,t),Ja=e|t.baseLanes}function rc(){Ie(Lo,Ja),Ie(Tn,Tn.current)}function cd(){Ja=Lo.current,bt(Tn),bt(Lo)}var wt=_a(null),Et=null;function yn(e){var t=e.alternate;Ie(xt,xt.current&1),Ie(wt,e),Et===null&&(t===null||Tn.current!==null||t.memoizedState!==null)&&(Et=e)}function lc(e){Ie(xt,xt.current),Ie(wt,e),Et===null&&(Et=e)}function Ig(e){e.tag===22?(Ie(xt,xt.current),Ie(wt,e),Et===null&&(Et=e)):wn()}function wn(){Ie(xt,xt.current),Ie(wt,wt.current)}function Gt(e){bt(wt),Et===e&&(Et=null),bt(xt)}var xt=_a(0);function il(e,t){Ie(wt,wt.current),Ie(xt,t)}function dd(e){bt(xt),bt(wt),Et===e&&(Et=null)}function Ho(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Fc(a)||Ud(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Xa=0,pe=null,_e=null,at=null,Uo=!1,Fi=!1,ti=!1,jo=0,rl=0,Vi=null,Wb=0;function Ke(){throw Error(A(321))}function pd(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Kt(e[a],t[a]))return!1;return!0}function hd(e,t,a,n,i,r){return Xa=r,pe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,le.H=e===null||e.memoizedState===null?wm:km,ti=!1,r=a(n,i),ti=!1,Fi&&(r=Yg(t,a,n,i)),Pg(e),r}function Pg(e){le.H=Fo;var t=_e!==null&&_e.next!==null;if(Xa=0,at=_e=pe=null,Uo=!1,rl=0,Vi=null,t)throw Error(A(300));e===null||it||(e=e.dependencies,e!==null&&Oo(e)&&(it=!0))}function Yg(e,t,a,n){pe=e;var i=0;do{if(Fi&&(Vi=null),rl=0,Fi=!1,25<=i)throw Error(A(301));if(i+=1,at=_e=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}le.H=lx,r=t(a,n)}while(Fi);return r}function $b(){var e=le.H,t=e.useState()[0];return t=typeof t.then=="function"?yl(t):t,e=e.useState()[0],(_e!==null?_e.memoizedState:null)!==e&&(pe.flags|=1024),t}function fd(){var e=jo!==0;return jo=0,e}function gd(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function md(e){if(Uo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Uo=!1}Xa=0,at=_e=pe=null,Fi=!1,rl=jo=0,Vi=null}function Dt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return at===null?pe.memoizedState=at=e:at=at.next=e,at}function $e(){if(_e===null){var e=pe.alternate;e=e!==null?e.memoizedState:null}else e=_e.next;var t=at===null?pe.memoizedState:at.next;if(t!==null)at=t,_e=e;else{if(e===null)throw pe.alternate===null?Error(A(467)):Error(A(310));_e=e,e={memoizedState:_e.memoizedState,baseState:_e.baseState,baseQueue:_e.baseQueue,queue:_e.queue,next:null},at===null?pe.memoizedState=at=e:at=at.next=e}return at}function us(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function yl(e){var t=rl;return rl+=1,Vi===null&&(Vi=[]),e=jg(Vi,e,t),t=pe,(at===null?t.memoizedState:at.next)===null&&(t=t.alternate,le.H=t===null||t.memoizedState===null?wm:km),e}function cs(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return yl(e);if(e.$$typeof===O0)return;if(e.$$typeof===Ta)return vt(e)}throw Error(A(438,String(e)))}function vd(e){var t=null,a=pe.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=pe.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=us(),pe.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=B0;return t.index++,a}function Za(e,t){return typeof t=="function"?t(e):t}function ho(e){var t=$e();return bd(t,_e,e)}function bd(e,t,a){var n=e.queue;if(n===null)throw Error(A(311));n.lastRenderedReducer=a;var i=e.baseQueue,r=n.pending;if(r!==null){if(i!==null){var l=i.next;i.next=r.next,r.next=l}t.baseQueue=i=r,n.pending=null}if(r=e.baseState,i===null)e.memoizedState=r;else{t=i.next;var o=l=null,s=null,u=t,c=!1;do{var d=u.lane&-536870913;if(d!==u.lane?(xe&d)===d:(Xa&d)===d){var p=u.revertLane;if(p===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),d===$n&&(c=!0);else if((Xa&p)===p){u=u.next,p===$n&&(c=!0);continue}else d={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(o=s=d,l=r):s=s.next=d,pe.lanes|=p,Dn|=p;d=u.action,ti&&a(r,d),r=u.hasEagerState?u.eagerState:a(r,d)}else p={lane:d,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(o=s=p,l=r):s=s.next=p,pe.lanes|=d,Dn|=d;u=u.next}while(u!==null&&u!==t);if(s===null?l=r:s.next=o,!Kt(r,e.memoizedState)&&(it=!0,c&&(a=Ui,a!==null)))throw a;e.memoizedState=r,e.baseState=l,e.baseQueue=s,n.lastRenderedState=r}return i===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function xu(e){var t=$e(),a=t.queue;if(a===null)throw Error(A(311));a.lastRenderedReducer=e;var n=a.dispatch,i=a.pending,r=t.memoizedState;if(i!==null){a.pending=null;var l=i=i.next;do r=e(r,l.action),l=l.next;while(l!==i);Kt(r,t.memoizedState)||(it=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),a.lastRenderedState=r}return[r,n]}function Qg(e,t,a){var n=pe,i=$e(),r=fe;if(r){if(a===void 0)throw Error(A(407));a=a()}else a=t();var l=!Kt((_e||i).memoizedState,a);if(l&&(i.memoizedState=a,it=!0),i=i.queue,xd(Kg.bind(null,n,i,e),[e]),e=i.getSnapshot!==t||l||at!==null&&(at.memoizedState.tag&1)!==0,Xi(e?9:8,{destroy:void 0},Zg.bind(null,n,i,a,t),null),e){if(n.flags|=2048,Ue===null)throw Error(A(349));r||(Xa&127)!==0||Xg(n,t,a)}return a}function Xg(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=pe.updateQueue,t===null?(t=us(),pe.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Zg(e,t,a,n){t.value=a,t.getSnapshot=n,Jg(t)&&Wg(e)}function Kg(e,t,a){return a(function(){Jg(t)&&Wg(e)})}function Jg(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Kt(e,a)}catch{return!0}}function Wg(e){var t=oi(e,2);t!==null&&Lt(t,e,2)}function oc(e){var t=Dt();if(typeof e=="function"){var a=e;if(e=a(),ti){cn(!0);try{a()}finally{cn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:e},t}function $g(e,t,a,n){return e.baseState=a,bd(e,_e,typeof n=="function"?n:Za)}function ex(e,t,a,n,i){if(ps(e))throw Error(A(485));if(e=t.action,e!==null){var r={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(l){r.listeners.push(l)}};le.T!==null?a(!0):r.isTransition=!1,n(r),a=t.pending,a===null?(r.next=t.pending=r,em(t,r)):(r.next=a.next,t.pending=a.next=r)}}function em(e,t){var a=t.action,n=t.payload,i=e.state;if(t.isTransition){var r=le.T,l={};l.types=r!==null?r.types:null,le.T=l;try{var o=a(i,n),s=le.S;s!==null&&s(l,o),Fh(e,t,o)}catch(u){sc(e,t,u)}finally{r!==null&&l.types!==null&&(r.types=l.types),le.T=r}}else try{r=a(i,n),Fh(e,t,r)}catch(u){sc(e,t,u)}}function Fh(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Vh(e,t,n)},function(n){return sc(e,t,n)}):Vh(e,t,a)}function Vh(e,t,a){t.status="fulfilled",t.value=a,tm(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,em(e,a)))}function sc(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,tm(t),t=t.next;while(t!==n)}e.action=null}function tm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function am(e,t){return t}function qh(e,t){if(fe){var a=Ue.formState;if(a!==null){e:{var n=pe;if(fe){if(Ge){t:{for(var i=Ge,r=la;i.nodeType!==8;){if(!r){i=null;break t}if(i=oa(i.nextSibling),i===null){i=null;break t}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){Ge=oa(i.nextSibling),n=i.data==="F!";break e}}Nn(n)}n=!1}n&&(t=a[0])}}return a=Dt(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:am,lastRenderedState:t},a.queue=n,a=bm.bind(null,pe,n),n.dispatch=a,n=oc(!1),r=Sd.bind(null,pe,!1,n.queue),n=Dt(),i={state:t,dispatch:null,action:e,pending:null},n.queue=i,a=ex.bind(null,pe,i,r,a),i.dispatch=a,n.memoizedState=e,[t,a,!1]}function Gh(e){var t=$e();return nm(t,_e,e)}function nm(e,t,a){if(t=bd(e,t,am)[0],e=ho(Za)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=yl(t)}catch(l){throw l===lr?ss:l}else n=t;t=$e();var i=t.queue,r=i.dispatch;return a!==t.memoizedState&&(pe.flags|=2048,Xi(9,{destroy:void 0},tx.bind(null,i,a),null)),[n,r,e]}function tx(e,t){e.action=t}function Ih(e){var t=$e(),a=_e;if(a!==null)return nm(t,a,e);$e(),t=t.memoizedState,a=$e();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function Xi(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=pe.updateQueue,t===null&&(t=us(),pe.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function im(){return $e().memoizedState}function fo(e,t,a,n){var i=Dt();pe.flags|=e,i.memoizedState=Xi(1|t,{destroy:void 0},a,n===void 0?null:n)}function ds(e,t,a,n){var i=$e();n=n===void 0?null:n;var r=i.memoizedState.inst;_e!==null&&n!==null&&pd(n,_e.memoizedState.deps)?i.memoizedState=Xi(t,r,a,n):(pe.flags|=e,i.memoizedState=Xi(1|t,r,a,n))}function Ph(e,t){fo(8390656,8,e,t)}function xd(e,t){ds(2048,8,e,t)}function ax(e){pe.flags|=4;var t=pe.updateQueue;if(t===null)t=us(),pe.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function rm(e){var t=$e().memoizedState;return ax({ref:t,nextImpl:e}),function(){if((Ee&2)!==0)throw Error(A(440));return t.impl.apply(void 0,arguments)}}function lm(e,t){return ds(4,2,e,t)}function om(e,t){return ds(4,4,e,t)}function sm(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function um(e,t,a){a=a!=null?a.concat([e]):null,ds(4,4,sm.bind(null,t,e),a)}function yd(){}function cm(e,t){var a=$e();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&pd(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function dm(e,t){var a=$e();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&pd(t,n[1]))return n[0];if(n=e(),ti){cn(!0);try{e()}finally{cn(!1)}}return a.memoizedState=[n,t],n}function wd(e,t,a){return a===void 0||(Xa&1073741824)!==0&&(xe&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=n1(),pe.lanes|=e,Dn|=e,a)}function pm(e,t,a,n){return Kt(a,t)?a:Tn.current!==null?(e=wd(e,a,n),Kt(e,t)||(it=!0),e):(Xa&106)===0||(Xa&1073741824)!==0&&(xe&261930)===0?(it=!0,e.memoizedState=a):(e=n1(),pe.lanes|=e,Dn|=e,t)}function hm(e,t,a,n,i){var r=Ae.p;Ae.p=r!==0&&8>r?r:8;var l=le.T,o={};o.types=l!==null?l.types:null,le.T=o,Sd(e,!1,t,a);try{var s=i(),u=le.S;if(u!==null&&u(o,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=Jb(s,n);Pr(e,t,c,Zt(e))}else Pr(e,t,n,Zt(e))}catch(d){Pr(e,t,{then:function(){},status:"rejected",reason:d},Zt())}finally{Ae.p=r,l!==null&&o.types!==null&&(l.types=o.types),le.T=l}}function nx(){}function uc(e,t,a,n){if(e.tag!==5)throw Error(A(476));var i=fm(e).queue;hm(e,i,t,Pn,a===null?nx:function(){return gm(e),a(n)})}function fm(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Pn,baseState:Pn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:Pn},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function gm(e){var t=fm(e);t.next===null&&(t=e.alternate.memoizedState),Pr(e,t.next.queue,{},Zt())}function kd(){return vt(tr)}function mm(){return $e().memoizedState}function vm(){return $e().memoizedState}function ix(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Zt();e=bn(a);var n=xn(t,e,a);n!==null&&(Lt(n,t,a),qr(n,t,a)),t={cache:ld()},e.payload=t;return}t=t.return}}function rx(e,t,a){var n=Zt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ps(e)?xm(t,a):(a=nd(e,t,a,n),a!==null&&(Lt(a,e,n),ym(a,t,n)))}function bm(e,t,a){var n=Zt();Pr(e,t,a,n)}function Pr(e,t,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(ps(e))xm(t,i);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var l=t.lastRenderedState,o=r(l,a);if(i.hasEagerState=!0,i.eagerState=o,Kt(o,l))return ls(e,t,i,0),Ue===null&&rs(),!1}catch{}finally{}if(a=nd(e,t,i,n),a!==null)return Lt(a,e,n),ym(a,t,n),!0}return!1}function Sd(e,t,a,n){if(n={lane:2,revertLane:Od(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ps(e)){if(t)throw Error(A(479))}else t=nd(e,a,n,2),t!==null&&Lt(t,e,2)}function ps(e){var t=e.alternate;return e===pe||t!==null&&t===pe}function xm(e,t){Fi=Uo=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function ym(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,ig(e,a)}}var Fo={readContext:vt,use:cs,useCallback:Ke,useContext:Ke,useEffect:Ke,useImperativeHandle:Ke,useLayoutEffect:Ke,useInsertionEffect:Ke,useMemo:Ke,useReducer:Ke,useRef:Ke,useState:Ke,useDebugValue:Ke,useDeferredValue:Ke,useTransition:Ke,useSyncExternalStore:Ke,useId:Ke,useHostTransitionStatus:Ke,useFormState:Ke,useActionState:Ke,useOptimistic:Ke,useMemoCache:Ke,useCacheRefresh:Ke,useEffectEvent:Ke},wm={readContext:vt,use:cs,useCallback:function(e,t){return Dt().memoizedState=[e,t===void 0?null:t],e},useContext:vt,useEffect:Ph,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,fo(4194308,4,sm.bind(null,t,e),a)},useLayoutEffect:function(e,t){return fo(4194308,4,e,t)},useInsertionEffect:function(e,t){fo(4,2,e,t)},useMemo:function(e,t){var a=Dt();t=t===void 0?null:t;var n=e();if(ti){cn(!0);try{e()}finally{cn(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=Dt();if(a!==void 0){var i=a(t);if(ti){cn(!0);try{a(t)}finally{cn(!1)}}}else i=t;return n.memoizedState=n.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},n.queue=e,e=e.dispatch=rx.bind(null,pe,e),[n.memoizedState,e]},useRef:function(e){var t=Dt();return e={current:e},t.memoizedState=e},useState:function(e){e=oc(e);var t=e.queue,a=bm.bind(null,pe,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:yd,useDeferredValue:function(e,t){var a=Dt();return wd(a,e,t)},useTransition:function(){var e=oc(!1);return e=hm.bind(null,pe,e.queue,!0,!1),Dt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=pe,i=Dt();if(fe){if(a===void 0)throw Error(A(407));a=a()}else{if(a=t(),Ue===null)throw Error(A(349));(xe&127)!==0||Xg(n,t,a)}i.memoizedState=a;var r={value:a,getSnapshot:t};return i.queue=r,Ph(Kg.bind(null,n,r,e),[e]),n.flags|=2048,Xi(9,{destroy:void 0},Zg.bind(null,n,r,a,t),null),a},useId:function(){var e=Dt(),t=Ue.identifierPrefix;if(fe){var a=za,n=Da;a=(n&~(1<<32-Xt(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=jo++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Wb++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:kd,useFormState:qh,useActionState:qh,useOptimistic:function(e){var t=Dt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Sd.bind(null,pe,!0,a),a.dispatch=t,[e,t]},useMemoCache:vd,useCacheRefresh:function(){return Dt().memoizedState=ix.bind(null,pe)},useEffectEvent:function(e){var t=Dt(),a={impl:e};return t.memoizedState=a,function(){if((Ee&2)!==0)throw Error(A(440));return a.impl.apply(void 0,arguments)}}},km={readContext:vt,use:cs,useCallback:cm,useContext:vt,useEffect:xd,useImperativeHandle:um,useInsertionEffect:lm,useLayoutEffect:om,useMemo:dm,useReducer:ho,useRef:im,useState:function(){return ho(Za)},useDebugValue:yd,useDeferredValue:function(e,t){var a=$e();return pm(a,_e.memoizedState,e,t)},useTransition:function(){var e=ho(Za)[0],t=$e().memoizedState;return[typeof e=="boolean"?e:yl(e),t]},useSyncExternalStore:Qg,useId:mm,useHostTransitionStatus:kd,useFormState:Gh,useActionState:Gh,useOptimistic:function(e,t){var a=$e();return $g(a,_e,e,t)},useMemoCache:vd,useCacheRefresh:vm,useEffectEvent:rm},lx={readContext:vt,use:cs,useCallback:cm,useContext:vt,useEffect:xd,useImperativeHandle:um,useInsertionEffect:lm,useLayoutEffect:om,useMemo:dm,useReducer:xu,useRef:im,useState:function(){return xu(Za)},useDebugValue:yd,useDeferredValue:function(e,t){var a=$e();return _e===null?wd(a,e,t):pm(a,_e.memoizedState,e,t)},useTransition:function(){var e=xu(Za)[0],t=$e().memoizedState;return[typeof e=="boolean"?e:yl(e),t]},useSyncExternalStore:Qg,useId:mm,useHostTransitionStatus:kd,useFormState:Ih,useActionState:Ih,useOptimistic:function(e,t){var a=$e();return _e!==null?$g(a,_e,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:vd,useCacheRefresh:vm,useEffectEvent:rm};function yu(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:je({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var cc={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Zt(),i=bn(n);i.payload=t,a!=null&&(i.callback=a),t=xn(e,i,n),t!==null&&(Lt(t,e,n),qr(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Zt(),i=bn(n);i.tag=1,i.payload=t,a!=null&&(i.callback=a),t=xn(e,i,n),t!==null&&(Lt(t,e,n),qr(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Zt(),n=bn(a);n.tag=2,t!=null&&(n.callback=t),t=xn(e,n,a),t!==null&&(Lt(t,e,a),qr(t,e,a))}};function Yh(e,t,a,n,i,r,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,r,l):t.prototype&&t.prototype.isPureReactComponent?!el(a,n)||!el(i,r):!0}function Qh(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&cc.enqueueReplaceState(t,t.state,null)}function ai(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=je({},a));for(var i in e)a[i]===void 0&&(a[i]=e[i])}return a}function Sm(e){Do(e)}function Cm(e){console.error(e)}function Em(e){Do(e)}function Vo(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function Xh(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function dc(e,t,a){return a=bn(a),a.tag=3,a.payload={element:null},a.callback=function(){Vo(e,t)},a}function Am(e){return e=bn(e),e.tag=3,e}function Nm(e,t,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var r=n.value;e.payload=function(){return i(r)},e.callback=function(){Xh(t,a,n)}}var l=a.stateNode;l!==null&&typeof l.componentDidCatch=="function"&&(e.callback=function(){Xh(t,a,n),typeof i!="function"&&(kn===null?kn=new Set([this]):kn.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function ox(e,t,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&Jn(t,a,i,!0),a=wt.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Et===null?Zo():a.alternate===null&&Je===0&&(Je=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===_o?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),Nu(e,n,i)),!1;case 22:return a.flags|=65536,n===_o?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),Nu(e,n,i)),!1}throw Error(A(435,a.tag))}return Nu(e,n,i),Zo(),!1}if(fe)return t=wt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,n!==$u&&(e=Error(A(422),{cause:n}),al(ra(e,a)))):(n!==$u&&(t=Error(A(423),{cause:n}),al(ra(t,a))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,n=ra(n,a),i=dc(e.stateNode,n,i),bu(e,i),Je!==4&&(Je=2)),!1;var r=Error(A(520),{cause:n});if(r=ra(r,a),Zr===null?Zr=[r]:Zr.push(r),Je!==4&&(Je=2),t===null)return!0;n=ra(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=i&-i,a.lanes|=e,e=dc(a.stateNode,n,e),bu(a,e),!1;case 1:if(t=a.type,r=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(kn===null||!kn.has(r))))return a.flags|=65536,i&=-i,a.lanes|=i,i=Am(i),Nm(i,e,a,n),bu(a,i),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Cd=Error(A(461)),it=!1;function rt(e,t,a,n){t.child=e===null?Vg(t,null,a,n):ei(t,e.child,a,n)}function Zh(e,t,a,n,i){a=a.render;var r=t.ref;if("ref"in n){var l={};for(var o in n)o!=="ref"&&(l[o]=n[o])}else l=n;return Wn(t),n=hd(e,t,a,l,r,i),o=fd(),e!==null&&!it?(gd(e,t,i),Ka(e,t,i)):(fe&&o&&os(t),t.flags|=1,rt(e,t,n,i),t.child)}function Kh(e,t,a,n,i){if(e===null){var r=a.type;return typeof r=="function"&&!id(r)&&r.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=r,Tm(e,t,r,n,i)):(e=uo(a.type,null,n,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!Ad(e,i)){var l=r.memoizedProps;if(a=a.compare,a=a!==null?a:el,a(l,n)&&e.ref===t.ref)return Ka(e,t,i)}return t.flags|=1,e=Ia(r,n),e.ref=t.ref,e.return=t,t.child=e}function Tm(e,t,a,n,i){if(e!==null){var r=e.memoizedProps;if(el(r,n)&&e.ref===t.ref)if(it=!1,t.pendingProps=n=r,Ad(e,i))(e.flags&131072)!==0&&(it=!0);else return t.lanes=e.lanes,Ka(e,t,i)}return pc(e,t,a,n,i)}function Mm(e,t,a,n){var i=n.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|a:a,e!==null){for(n=t.child=e.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~r}else n=0,t.child=null;return Jh(e,t,r,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&po(t,r!==null?r.cachePool:null),r!==null?jh(t,r):rc(),Ig(t);else return n=t.lanes=536870912,Jh(e,t,r!==null?r.baseLanes|a:a,a,n)}else r!==null?(po(t,r.cachePool),jh(t,r),wn(),t.memoizedState=null):(e!==null&&po(t,null),rc(),wn());return rt(e,t,i,a),t.child}function Yr(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Jh(e,t,a,n,i){var r=od();return r=r===null?null:{parent:nt._currentValue,pool:r},t.memoizedState={baseLanes:a,cachePool:r},e!==null&&po(t,null),rc(),Ig(t),e!==null&&Jn(e,t,n,!0),t.childLanes=i,null}function go(e,t){return t=hs({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Wh(e,t,a){return ei(t,e.child,null,a),e=go(t,t.pendingProps),e.flags|=2,Gt(t),t.memoizedState=null,e}function sx(e,t,a){var n=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(fe){if(n.mode==="hidden")return e=go(t,n),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Yr(null,e);if(lc(t),(e=Ge)?(e=M1(e,la),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:An!==null?{id:Da,overflow:za}:null,retryLane:536870912,hydrationErrors:null},a=Og(e),a.return=t,t.child=a,ft=t,Ge=null)):e=null,e===null)throw Nn(t);return t.lanes=536870912,null}return go(t,n)}var r=e.memoizedState;if(r!==null){var l=r.dehydrated;if(lc(t),i)if(t.flags&256)t.flags&=-257,t=Wh(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(A(558));else if(it||Jn(e,t,a,!1),i=(a&e.childLanes)!==0,it||i){if(Tn.current===null){if(n=Ue,n!==null&&(l=rg(n,a),l!==0&&l!==r.retryLane))throw r.retryLane=l,oi(e,l),Lt(n,e,l),Cd;Zo()}t=Wh(e,t,a)}else e=r.treeContext,Ge=oa(l.nextSibling),ft=t,fe=!0,vn=null,la=!1,e!==null&&Lg(t,e),t=go(t,n),t.flags|=134221824;return t}return e=Ia(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function yi(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(A(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function pc(e,t,a,n,i){return Wn(t),a=hd(e,t,a,n,void 0,i),n=fd(),e!==null&&!it?(gd(e,t,i),Ka(e,t,i)):(fe&&n&&os(t),t.flags|=1,rt(e,t,a,i),t.child)}function $h(e,t,a,n,i,r){return Wn(t),t.updateQueue=null,a=Yg(t,n,a,i),Pg(e),n=fd(),e!==null&&!it?(gd(e,t,r),Ka(e,t,r)):(fe&&n&&os(t),t.flags|=1,rt(e,t,a,r),t.child)}function ef(e,t,a,n,i){if(Wn(t),t.stateNode===null){var r=zi,l=a.contextType;typeof l=="object"&&l!==null&&(r=vt(l)),r=new a(n,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=cc,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=n,r.state=t.memoizedState,r.refs={},ud(t),l=a.contextType,r.context=typeof l=="object"&&l!==null?vt(l):zi,r.state=t.memoizedState,l=a.getDerivedStateFromProps,typeof l=="function"&&(yu(t,a,l,n),r.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(l=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),l!==r.state&&cc.enqueueReplaceState(r,r.state,null),Ir(t,n,r,i),Gr(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){r=t.stateNode;var o=t.memoizedProps,s=ai(a,o);r.props=s;var u=r.context,c=a.contextType;l=zi,typeof c=="object"&&c!==null&&(l=vt(c));var d=a.getDerivedStateFromProps;c=typeof d=="function"||typeof r.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,c||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o||u!==l)&&Qh(t,r,n,l),sn=!1;var p=t.memoizedState;r.state=p,Ir(t,n,r,i),Gr(),u=t.memoizedState,o||p!==u||sn?(typeof d=="function"&&(yu(t,a,d,n),u=t.memoizedState),(s=sn||Yh(t,a,s,n,p,u,l))?(c||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=u),r.props=n,r.state=u,r.context=l,n=s):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{r=t.stateNode,nc(e,t),l=t.memoizedProps,c=ai(a,l),r.props=c,d=t.pendingProps,p=r.context,u=a.contextType,s=zi,typeof u=="object"&&u!==null&&(s=vt(u)),o=a.getDerivedStateFromProps,(u=typeof o=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(l!==d||p!==s)&&Qh(t,r,n,s),sn=!1,p=t.memoizedState,r.state=p,Ir(t,n,r,i),Gr();var h=t.memoizedState;l!==d||p!==h||sn||e!==null&&e.dependencies!==null&&Oo(e.dependencies)?(typeof o=="function"&&(yu(t,a,o,n),h=t.memoizedState),(c=sn||Yh(t,a,c,n,p,h,s)||e!==null&&e.dependencies!==null&&Oo(e.dependencies))?(u||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(n,h,s),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(n,h,s)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||l===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=h),r.props=n,r.state=h,r.context=s,n=c):(typeof r.componentDidUpdate!="function"||l===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),n=!1)}return r=n,yi(e,t),n=(t.flags&128)!==0,r||n?(r=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&n?(t.child=ei(t,e.child,null,i),t.child=ei(t,null,a,i)):rt(e,t,a,i),t.memoizedState=r.state,e=t.child):e=Ka(e,t,i),e}function tf(e,t,a,n){return Kn(),t.flags|=256,rt(e,t,a,n),t.child}var hc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function fc(e){return{baseLanes:e,cachePool:Ug()}}function gc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Pt),e}function Dm(e,t,a){var n=t.pendingProps,i=!1,r=(t.flags&128)!==0,l;if((l=r)||(l=e!==null&&e.memoizedState===null?!1:(xt.current&2)!==0),l&&(i=!0,t.flags&=-129),l=(t.flags&32)!==0,t.flags&=-33,e===null){if(fe){if(i?yn(t):wn(),(e=Ge)?(e=M1(e,la),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:An!==null?{id:Da,overflow:za}:null,retryLane:536870912,hydrationErrors:null},a=Og(e),a.return=t,t.child=a,ft=t,Ge=null)):e=null,e===null)throw Nn(t);return Ud(e)?t.lanes=32:t.lanes=536870912,null}return r=n.children,n=n.fallback,i?(wn(),i=t.mode,r=hs({mode:"hidden",children:r},i),n=Yn(n,i,a,null),r.return=t,n.return=t,r.sibling=n,t.child=r,n=t.child,n.memoizedState=fc(a),n.childLanes=gc(e,l,a),t.memoizedState=hc,Yr(null,n)):(yn(t),Ed(t,r))}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(s!==null)return ux(e,t,r,l,n,s,o,a)}return i?(wn(),i=n.fallback,r=t.mode,o=e.child,s=o.sibling,n=Ia(o,{mode:"hidden",children:n.children}),n.subtreeFlags=o.subtreeFlags&1206910976,s!==null?i=Ia(s,i):(i=Yn(i,r,a,null),i.flags|=2),i.return=t,n.return=t,n.sibling=i,t.child=n,Yr(null,n),n=t.child,i=e.child.memoizedState,i===null?i=fc(a):(r=i.cachePool,r!==null?(o=nt._currentValue,r=r.parent!==o?{parent:o,pool:o}:r):r=Ug(),i={baseLanes:i.baseLanes|a,cachePool:r}),n.memoizedState=i,n.childLanes=gc(e,l,a),t.memoizedState=hc,Yr(e.child,n)):(yn(t),a=e.child,e=a.sibling,a=Ia(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(l=t.deletions,l===null?(t.deletions=[e],t.flags|=16):l.push(e)),t.child=a,t.memoizedState=null,a)}function Ed(e,t){return t=hs({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function hs(e,t){return e=_t(22,e,null,t),e.lanes=0,e}function Zl(e,t,a){return ei(t,e.child,null,a),e=Ed(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ux(e,t,a,n,i,r,l,o){if(a)return t.flags&256?(yn(t),t.flags&=-257,Zl(e,t,o)):t.memoizedState!==null?(wn(),t.child=e.child,t.flags|=128,null):(wn(),r=i.fallback,l=t.mode,i=hs({mode:"visible",children:i.children},l),r=Yn(r,l,o,null),r.flags|=2,i.return=t,r.return=t,i.sibling=r,t.child=i,ei(t,e.child,null,o),i=t.child,i.memoizedState=fc(o),i.childLanes=gc(e,n,o),t.memoizedState=hc,Yr(null,i));if(yn(t),Ud(r)){if(n=r.nextSibling&&r.nextSibling.dataset,n)var s=n.dgst;return n=s,n!==""&&(i=Error(A(419)),i.stack="",i.digest=n,al({value:i,source:null,stack:null})),Zl(e,t,o)}if(it||Jn(e,t,o,!1),n=(o&e.childLanes)!==0,it||n){if(Tn.current!==null)return Zl(e,t,o);if(n=Ue,n!==null&&(i=rg(n,o),i!==0&&i!==l.retryLane))throw l.retryLane=i,oi(e,i),Lt(n,e,i),Cd;return Fc(r)||Zo(),Zl(e,t,o)}return Fc(r)?(t.flags|=192,t.child=e.child,null):(e=l.treeContext,Ge=oa(r.nextSibling),ft=t,fe=!0,vn=null,la=!1,e!==null&&Lg(t,e),t=Ed(t,i.children),t.flags|=134221824,t)}function af(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),co(e.return,t,a)}function nf(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&Ho(a)===null&&(t=e),e=e.sibling}return t}function Kl(e,t,a,n,i,r){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:r}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=n,l.tail=a,l.tailMode=i,l.treeForkCount=r)}function wu(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function mc(e,t,a){var n=t.pendingProps,i=n.revealOrder,r=n.tail;n=n.children;var l=xt.current;if(t.flags&128)return il(t,l),null;var o=(l&2)!==0;if(o?(l=l&1|2,t.flags|=128):l&=1,il(t,l),i==="backwards"&&e!==null?(wu(e),rt(e,t,n,a),wu(e)):rt(e,t,n,a),n=fe?tl:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&af(e,a,t);else if(e.tag===19)af(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":a=nf(t.child),a===null?(i=t.child,t.child=null):(i=a.sibling,a.sibling=null,wu(t)),Kl(t,!0,i,null,r,n);break;case"unstable_legacy-backwards":for(a=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ho(e)===null){t.child=i;break}e=i.sibling,i.sibling=a,a=i,i=e}Kl(t,!0,a,null,r,n);break;case"together":Kl(t,!1,null,null,void 0,n);break;case"independent":t.memoizedState=null;break;default:a=nf(t.child),a===null?(i=t.child,t.child=null):(i=a.sibling,a.sibling=null),Kl(t,!1,i,a,r,n)}return t.child}function rf(e,t,a){var n=t.pendingProps;return pn(t,t.type,n.value),rt(e,t,n.children,a),t.child}function Ka(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Dn|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Jn(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(A(153));if(t.child!==null){for(e=t.child,a=Ia(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Ia(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Ad(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Oo(e)))}function cx(e,t,a){switch(t.tag){case 3:Ao(t,t.stateNode.containerInfo),pn(t,nt,e.memoizedState.cache),Kn();break;case 27:case 5:Gu(t);break;case 4:Ao(t,t.stateNode.containerInfo);break;case 10:pn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,lc(t),null;break;case 13:var n=t.memoizedState;if(n!==null){if(n.dehydrated!==null)return yn(t),t.flags|=128,null;n=Jn(e,t,a,!1);var i=t.child.childLanes;return n||(a&i)!==0?Dm(e,t,a):(yn(t),e=Ka(e,t,a),e!==null?e.sibling:null)}yn(t);break;case 19:if(t.flags&128)return mc(e,t,a);if(i=(e.flags&128)!==0,n=(a&t.childLanes)!==0,n||(Jn(e,t,a,!1),n=(a&t.childLanes)!==0),i){if(n)return mc(e,t,a);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),il(t,xt.current),n)break;return null;case 22:return t.lanes=0,Mm(e,t,a,t.pendingProps);case 24:pn(t,nt,e.memoizedState.cache)}return Ka(e,t,a)}function zm(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)it=!0;else{if(!Ad(e,a)&&(t.flags&128)===0)return it=!1,cx(e,t,a);it=(e.flags&131072)!==0}else it=!1,fe&&(t.flags&1048576)!==0&&_g(t,tl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Vn(t.elementType),t.type=e,typeof e=="function")id(e)?(n=ai(e,n),t.tag=1,t=ef(null,t,e,n,a)):(t.tag=0,t=pc(null,t,e,n,a));else{if(e!=null){var i=e.$$typeof;if(i===Pc){t.tag=11,t=Zh(null,t,e,n,a);break e}else if(i===Yc){t.tag=14,t=Kh(null,t,e,n,a);break e}else if(i===Ta){t.tag=10,t.type=e,t=rf(null,t,a);break e}}throw t=Vu(e)||e,Error(A(306,t,""))}}return t;case 0:return pc(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,i=ai(n,t.pendingProps),ef(e,t,n,i,a);case 3:e:{if(Ao(t,t.stateNode.containerInfo),e===null)throw Error(A(387));n=t.pendingProps;var r=t.memoizedState;i=r.element,nc(e,t),Ir(t,n,null,a);var l=t.memoizedState;if(n=l.cache,pn(t,nt,n),n!==r.cache&&tc(t,[nt],a,!0),Gr(),n=l.element,r.isDehydrated)if(r={element:n,isDehydrated:!1,cache:l.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=tf(e,t,n,a);break e}else if(n!==i){i=ra(Error(A(424)),t),al(i),t=tf(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ge=oa(e.firstChild),ft=t,fe=!0,vn=null,la=!0,a=Vg(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Kn(),n===i){t=Ka(e,t,a);break e}rt(e,t,n,a)}t=t.child}return t;case 26:return yi(e,t),e===null?(a=Rf(t.type,null,t.pendingProps,null))?t.memoizedState=a:fe||(t.stateNode=y1(t.type,t.pendingProps,mn.current,t)):t.memoizedState=Rf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Gu(t),e===null&&fe&&(n=t.stateNode=D1(t.type,t.pendingProps,mn.current),ft=t,la=!0,i=Ge,Rn(t.type)?(Vc=i,Ge=oa(n.firstChild)):Ge=i),rt(e,t,t.pendingProps.children,a),yi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&fe&&((i=n=Ge)&&(n=ay(n,t.type,t.pendingProps,la),n!==null?(t.stateNode=n,ft=t,Ge=oa(n.firstChild),la=!1,i=!0):i=!1),i||Nn(t)),Gu(t),i=t.type,r=t.pendingProps,l=e!==null?e.memoizedProps:null,n=r.children,Hc(i,r)?n=null:l!==null&&Hc(i,l)&&(t.flags|=32),t.memoizedState!==null&&(i=hd(e,t,$b,null,null,a),tr._currentValue=i),yi(e,t),rt(e,t,n,a),t.child;case 6:return e===null&&fe&&((e=a=Ge)&&(a=ny(a,t.pendingProps,la),a!==null?(t.stateNode=a,ft=t,Ge=null,e=!0):e=!1),e||Nn(t)),null;case 13:return Dm(e,t,a);case 4:return Ao(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=ei(t,null,n,a):rt(e,t,n,a),t.child;case 11:return Zh(e,t,t.type,t.pendingProps,a);case 7:return n=t.pendingProps,yi(e,t),rt(e,t,n,a),t.child;case 8:return rt(e,t,t.pendingProps.children,a),t.child;case 12:return rt(e,t,t.pendingProps.children,a),t.child;case 10:return rf(e,t,a);case 9:return i=t.type._context,n=t.pendingProps.children,Wn(t),i=vt(i),n=n(i),t.flags|=1,rt(e,t,n,a),t.child;case 14:return Kh(e,t,t.type,t.pendingProps,a);case 15:return Tm(e,t,t.type,t.pendingProps,a);case 19:return mc(e,t,a);case 31:return sx(e,t,a);case 22:return Mm(e,t,a,t.pendingProps);case 24:return Wn(t),n=vt(nt),e===null?(i=od(),i===null&&(i=Ue,r=ld(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=a),i=r),t.memoizedState={parent:n,cache:i},ud(t),pn(t,nt,i)):((e.lanes&a)!==0&&(nc(e,t),Ir(t,null,null,a),Gr()),i=e.memoizedState,r=t.memoizedState,i.parent!==n?(i={parent:n,cache:n},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),pn(t,nt,n)):(n=r.cache,pn(t,nt,n),n!==i.cache&&tc(t,[nt],a,!0))),rt(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=t.pendingProps,n.name!=null&&n.name!=="auto"?t.flags|=e===null?18882560:18874368:fe&&os(t),e!==null&&e.memoizedProps.name!==n.name?t.flags|=4194816:yi(e,t),rt(e,t,n.children,a),t.child;case 29:throw t.pendingProps}throw Error(A(156,t.tag))}function Va(e){e.flags|=4}function ku(e,t,a,n,i){var r;if((r=(e.mode&32)!==0)&&(r=a===null?_f(t,n):_f(t,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),r){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(l1())e.flags|=8192;else throw Xn=_o,sd}else e.flags&=-16777217}function lf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!O1(t))if(l1())e.flags|=8192;else throw Xn=_o,sd}function Jl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?ag():536870912,e.lanes|=t,Zi|=t)}function Mr(e,t){if(!fe)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function qe(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&1206910976,n|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function dx(e,t,a){var n=t.pendingProps;switch(rd(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(t),null;case 1:return qe(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Pa(nt),Pi(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(bi(t)?Va(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,vu())),qe(t),null;case 26:var i=t.type,r=t.memoizedState;return e===null?(Va(t),r!==null?(qe(t),lf(t,r)):(qe(t),ku(t,i,null,n,a))):r?r!==e.memoizedState?(Va(t),qe(t),lf(t,r)):(qe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&Va(t),qe(t),ku(t,i,e,n,a)),null;case 27:if(No(t),a=mn.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Va(t);else{if(!n){if(t.stateNode===null)throw Error(A(166));return qe(t),t.subtreeFlags&=-33554433,null}e=Ra.current,bi(t)?Rh(t,e):(e=D1(i,n,a),t.stateNode=e,Va(t))}return qe(t),t.subtreeFlags&=-33554433,null;case 5:if(No(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Va(t);else{if(!n){if(t.stateNode===null)throw Error(A(166));return qe(t),t.subtreeFlags&=-33554433,null}if(r=Ra.current,bi(t))Rh(t,r);else{var l=sl(mn.current);switch(r){case 1:r=l.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:r=l.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":r=l.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":r=l.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":r=l.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof n.is=="string"?l.createElement("select",{is:n.is}):l.createElement("select"),n.multiple?r.multiple=!0:n.size&&(r.size=n.size);break;default:r=typeof n.is=="string"?l.createElement(i,{is:n.is}):l.createElement(i)}}r[mt]=t,r[Ut]=n;e:for(l=t.child;l!==null;){if(l.tag===5||l.tag===6)r.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break e;for(;l.sibling===null;){if(l.return===null||l.return===t)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}t.stateNode=r;e:switch(yt(r,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Va(t)}}return qe(t),t.subtreeFlags&=-33554433,ku(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&Va(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(A(166));if(e=mn.current,bi(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,i=ft,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}e[mt]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||b1(e.nodeValue,a)),e||Nn(t,!0)}else e=sl(e).createTextNode(n),e[mt]=t,t.stateNode=e}return qe(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=bi(t),a!==null){if(e===null){if(!n)throw Error(A(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(A(557));e[mt]=t}else Kn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;qe(t),e=!1}else a=vu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Gt(t),t):(Gt(t),null);if((t.flags&128)!==0)throw Error(A(558))}return qe(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=bi(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(A(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(A(317));i[mt]=t}else Kn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;qe(t),i=!1}else i=vu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Gt(t),t):(Gt(t),null)}return Gt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==i&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Jl(t,t.updateQueue),qe(t),null);case 4:return Pi(),e===null&&_d(t.stateNode.containerInfo),t.flags|=67108864,qe(t),null;case 10:return Pa(t.type),qe(t),null;case 19:if(dd(t),n=t.memoizedState,n===null)return qe(t),null;if(i=(t.flags&128)!==0,r=n.rendering,r===null)if(i)Mr(n,!1);else{if(Je!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=Ho(e),r!==null){for(t.flags|=128,Mr(n,!1),e=r.updateQueue,t.updateQueue=e,Jl(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Bg(a,e),a=a.sibling;return il(t,xt.current&1|2),fe&&qa(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&Yt()>Qo&&(t.flags|=128,i=!0,Mr(n,!1),t.lanes=4194304)}else{if(!i)if(e=Ho(r),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Jl(t,e),Mr(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!r.alternate&&!fe)return qe(t),null}else 2*Yt()-n.renderingStartTime>Qo&&a!==536870912&&(t.flags|=128,i=!0,Mr(n,!1),t.lanes=4194304);n.isBackwards?(r.sibling=t.child,t.child=r):(e=n.last,e!==null?e.sibling=r:t.child=r,n.last=r)}if(n.tail!==null){e=n.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=e,n.tail=e.sibling,n.renderingStartTime=Yt(),e.sibling=null,r=xt.current,r=i?r&1|2:r&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||fe?il(t,r):(a=r,Ie(wt,t),Ie(xt,a),Et===null&&(Et=t)),fe&&qa(t,n.treeForkCount),e}return qe(t),null;case 22:case 23:return Gt(t),cd(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(qe(t),t.subtreeFlags&6&&(t.flags|=8192)):qe(t),a=t.updateQueue,a!==null&&Jl(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&bt(Qn),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Pa(nt),qe(t),null;case 25:return null;case 30:return t.flags|=33554432,qe(t),null}throw Error(A(156,t.tag))}function px(e,t){switch(rd(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Pa(nt),Pi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return No(t),null;case 31:if(t.memoizedState!==null){if(Gt(t),t.alternate===null)throw Error(A(340));Kn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Gt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(A(340));Kn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return dd(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Pi(),null;case 10:return Pa(t.type),null;case 22:case 23:return Gt(t),cd(),e!==null&&bt(Qn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Pa(nt),null;case 25:return null;default:return null}}function Rm(e,t){switch(rd(t),t.tag){case 3:Pa(nt),Pi();break;case 26:case 27:case 5:No(t);break;case 4:Pi();break;case 31:t.memoizedState!==null&&Gt(t);break;case 13:Gt(t);break;case 19:dd(t);break;case 10:Pa(t.type);break;case 22:case 23:Gt(t),cd(),e!==null&&bt(Qn);break;case 24:Pa(nt)}}function wl(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&e)===e){n=void 0;var r=a.create,l=a.inst;n=r(),l.destroy=n}a=a.next}while(a!==i)}}catch(o){Be(t,t.return,o)}}function Mn(e,t,a){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var r=i.next;n=r;do{if((n.tag&e)===e){var l=n.inst,o=l.destroy;if(o!==void 0){l.destroy=void 0,i=t;var s=a,u=o;try{u()}catch(c){Be(i,s,c)}}}n=n.next}while(n!==r)}}catch(c){Be(t,t.return,c)}}function Bm(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Gg(t,a)}catch(n){Be(e,e.return,n)}}}function Om(e,t,a){a.props=ai(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){Be(e,t,n)}}function Aa(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:var i=e.stateNode,r=Qa(e.memoizedProps,i);(i.ref===null||i.ref.name!==r)&&(i.ref=C1(r)),n=i.ref;break;case 7:if(e.stateNode===null){var l=new Jt(e);Ht(e.child,!1,ey,l,void 0,void 0),e.stateNode=l}n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(o){Be(e,t,o)}}function gt(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){Be(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){Be(e,t,i)}else a.current=null}function qo(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)T1(e.stateNode,t[a])}function of(e){for(var t=e.return;t!==null&&(Td(t)&&T1(e.stateNode,t.stateNode),!Nd(t));)t=t.return}function Qr(e){for(var t=e.return;t!==null&&(Td(t)&&ty(e.stateNode,t.stateNode),!Nd(t));)t=t.return}function Nd(e){return e.tag===5||e.tag===3||e.tag===27}function Td(e){return e&&e.tag===7&&e.stateNode!==null}function vc(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){Be(e,e.return,i)}}function Su(e,t,a){try{var n=e.stateNode;Lx(n,e.type,a,t),n[Ut]=t}catch(i){Be(e,e.return,i)}}function _m(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Rn(e.type)||e.tag===4}function Cu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||_m(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Rn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function bc(e,t,a,n){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(i,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(i),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Ma)),qo(e,n),we=!0;else if(i!==4&&(i===27&&(qo(e,n),n=null,Rn(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(bc(e,t,a,n),e=e.sibling;e!==null;)bc(e,t,a,n),e=e.sibling}function Go(e,t,a,n){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?a.insertBefore(i,t):a.appendChild(i),qo(e,n),we=!0;else if(i!==4&&(i===27&&(qo(e,n),n=null,Rn(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Go(e,t,a,n),e=e.sibling;e!==null;)Go(e,t,a,n),e=e.sibling}function Lm(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);yt(t,n,a),t[mt]=e,t[Ut]=a}catch(r){Be(e,e.return,r)}}var Io=!1,It=null;function sf(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Io=!0)}var Na=null;function uf(){var e=Na;return Na=null,e}var Ot=0;function or(e,t,a,n,i){return Ot=0,Hm(e.child,t,a,n,i)}function Hm(e,t,a,n,i){for(var r=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(n!==null){var o=Uc(l);n.push(o),o.view&&(r=!0)}else r||Uc(l).view&&(r=!0);Io=!0,w1(l,Ot===0?t:t+"_"+Ot,a),Ot++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Hm(e.child,t,a,n,i)&&(r=!0));e=e.sibling}return r}function Oa(e,t){for(;e!==null;)e.tag===5?k1(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Oa(e.child,t)),e=e.sibling}function mo(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(mo(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(A(544));var a=t.name;t=$a(t.default,t.share),t!=="none"&&(or(e,a,t,null,!1)||Oa(e.child,!1))}e=e.sibling}}function xc(e,t){if(e.tag===30){var a=e.stateNode,n=e.memoizedProps,i=Qa(n,a),r=$a(n.default,a.paired?n.share:n.enter);r!=="none"?or(e,i,r,null,!1)?(mo(e),a.paired||t||Ki(e,n.onEnter)):Oa(e.child,!1):mo(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)xc(e,t),e=e.sibling;else mo(e)}function yc(e){if(It!==null&&It.size!==0){var t=It;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var i=t.get(n);if(i!==void 0){var r=$a(a.default,a.share);if(r!=="none"&&(or(e,n,r,null,!1)?(r=e.stateNode,i.paired=r,r.paired=i,Ki(e,a.onShare)):Oa(e.child,!1)),t.delete(n),t.size===0)break}}}yc(e)}e=e.sibling}}}function wc(e){if(e.tag===30){var t=e.memoizedProps,a=Qa(t,e.stateNode),n=It!==null?It.get(a):void 0,i=$a(t.default,n!==void 0?t.share:t.exit);i!=="none"&&(or(e,a,i,null,!1)?n!==void 0?(i=e.stateNode,n.paired=i,i.paired=n,It.delete(a),Ki(e,t.onShare)):Ki(e,t.onExit):Oa(e.child,!1)),It!==null&&yc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)wc(e),e=e.sibling;else It!==null&&yc(e)}function Um(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=Qa(t,e.stateNode);t=$a(t.default,t.update),e.flags&=-5,t!=="none"&&or(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Um(e);e=e.sibling}}function kc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Oa(e.child,!1))}kc(e)}e=e.sibling}}function vo(e){if(e.tag===30)e.stateNode.paired=null,Oa(e.child,!1),kc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)vo(e),e=e.sibling;else kc(e)}function jm(e){for(e=e.child;e!==null;)e.tag===30?Oa(e.child,!1):(e.subtreeFlags&33554432)!==0&&jm(e),e=e.sibling}function Md(e,t,a,n,i,r,l){for(var o=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(r!==null&&Ot<r.length){var u=r[Ot],c=Uc(s);(u.view||c.view)&&(o=!0);var d;if(d=(e.flags&4)===0)if(c.clip)d=!0;else{d=u.rect;var p=c.rect;d=d.y!==p.y||d.x!==p.x||d.height!==p.height||d.width!==p.width}d&&(e.flags|=4),c.abs?c=!u.abs:(u=u.rect,c=c.rect,c=u.height!==c.height||u.width!==c.width),c&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&w1(s,Ot===0?a:a+"_"+Ot,i),o&&(e.flags&4)!==0||(Na===null&&(Na=[]),Na.push(s,Ot===0?n:n+"_"+Ot,t.memoizedProps)),Ot++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l?e.flags|=t.flags&32:Md(e,t.child,a,n,i,r,l)&&(o=!0));t=t.sibling}return o}function Fm(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,n=e.stateNode,i=Qa(a,n),r=$a(a.default,a.update);if(t){n=n.clones;var l=n===null?null:n.map(qx)}else l=e.memoizedState,e.memoizedState=null;n=e;var o=e.child;Ot=0,i=Md(n,o,i,i,r,l,!1),(e.flags&4)!==0&&i&&(t||Ki(e,a.onUpdate))}else(e.subtreeFlags&33554432)!==0&&Fm(e,t);e=e.sibling}}var dt=!1,Me=!1,Sa=!1,Eu=!1,cf=typeof WeakSet=="function"?WeakSet:Set,pt=null,Ca=!1,Hr=!1,Po=!1,Sc=!1;function hx(e,t,a){if(e=e.containerInfo,_c=ar,e=Eg(e),td(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,l=i.focusNode;i=i.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var o=0,s=-1,u=-1,c=0,d=0,p=e,h=null;t:for(;;){for(var y;p!==n||r!==0&&p.nodeType!==3||(s=o+r),p!==l||i!==0&&p.nodeType!==3||(u=o+i),p.nodeType===3&&(o+=p.nodeValue.length),(y=p.firstChild)!==null;)h=p,p=y;for(;;){if(p===e)break t;if(h===n&&++c===r&&(s=o),h===l&&++d===i&&(u=o),(y=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=y}n=s===-1||u===-1?null:{start:s,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(Lc={focusedElem:e,selectionRange:n},ar=!1,a=(a&335544064)===a,pt=t,t=a?9270:1024;pt!==null;){if(e=pt,a&&(n=e.deletions,n!==null))for(r=0;r<n.length;r++)a&&wc(n[r]);if(e.alternate===null&&(e.flags&2)!==0)a&&sf(e),Wl(a);else{if(e.tag===22){if(n=e.alternate,e.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&wc(n),Wl(a);continue}else if(n!==null&&n.memoizedState!==null){a&&sf(e),Wl(a);continue}}n=e.child,(e.subtreeFlags&t)!==0&&n!==null?(n.return=e,pt=n):(a&&Um(e),Wl(a))}}It=null}function Wl(e){for(;pt!==null;){var t=pt,a=e,n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&n!==null){a=void 0,i=n.memoizedProps,n=n.memoizedState;var r=t.stateNode;try{var l=ai(t.type,i);a=r.getSnapshotBeforeUpdate(l,n),r.__reactInternalSnapshotBeforeUpdate=a}catch(o){Be(t,t.return,o)}}break;case 3:if((i&1024)!==0){if(n=t.stateNode.containerInfo,a=n.nodeType,a===9)jc(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":jc(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=Qa(n.memoizedProps,n.stateNode),i=t.memoizedProps,i=$a(i.default,i.update),i!=="none"&&or(n,a,i,n.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(A(163))}if(n=t.sibling,n!==null){n.return=t.return,pt=n;break}pt=t.return}}function Vm(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Ea(e,a),n&4&&wl(5,a);break;case 1:if(Ea(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(l){Be(a,a.return,l)}else{var i=ai(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(l){Be(a,a.return,l)}}n&64&&Bm(a),n&512&&Aa(a,a.return);break;case 3:if(Ea(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Gg(e,t)}catch(l){Be(a,a.return,l)}}break;case 27:t===null&&n&4&&Lm(a);case 26:case 5:Ea(e,a),t===null&&n&4&&vc(a),n&512&&Aa(a,a.return);break;case 12:Ea(e,a);break;case 31:Ea(e,a),n&4&&Pm(e,a);break;case 13:Ea(e,a),n&4&&Ym(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Ex.bind(null,a),iy(e,a))));break;case 22:if(n=a.memoizedState!==null||dt,!n){var r=t!==null&&t.memoizedState!==null||Me;t=dt,i=Me,dt=n,(Me=r)&&!i?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),da(e,a,n)):Ea(e,a),dt=t,Me=i}break;case 30:Ea(e,a),n&512&&Aa(a,a.return);break;case 7:n&512&&Aa(a,a.return);default:Ea(e,a)}}function Cc(e,t){for(e=e.child;e!==null;)qm(e,t),e=e.sibling}function qm(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var i=e.stateNode,r=e.memoizedProps.style,l=r!=null&&r.hasOwnProperty("display")?r.display:null;i.style.display=l==null||typeof l=="boolean"?"":(""+l).trim()}}catch(s){Be(e,e.return,s)}Ec(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,we=!0}catch(s){Be(e,e.return,s)}break;case 18:try{var o=e.stateNode;t?Af(o,!0):Af(e.stateNode,!1)}catch(s){Be(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Cc(e,t);break;default:Cc(e,t)}}function Ec(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,n=t;switch(a.tag){case 4:qm(a,n);break e;case 22:a.memoizedState===null&&Ec(a,n);break e;default:Ec(a,n)}}e=e.sibling}}function Gm(e){var t=e.alternate;t!==null&&(e.alternate=null,Gm(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&ts(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Qe=null,Rt=!1;function ca(e,t,a){for(a=a.child;a!==null;)Im(e,t,a),a=a.sibling}function Im(e,t,a){if(Qt&&typeof Qt.onCommitFiberUnmount=="function")try{Qt.onCommitFiberUnmount(fl,a)}catch{}switch(a.tag){case 26:Me||gt(a,t),ca(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Me&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Me||gt(a,t),Qr(a);var n=Qe,i=Rt;Rn(a.type)&&(Qe=a.stateNode,Rt=!1),ca(e,t,a),z1(a.stateNode,a.type,a.memoizedProps),Qe=n,Rt=i;break;case 5:Me||gt(a,t),Qr(a);case 6:if(a.tag===6&&Qr(a),n=Qe,i=Rt,Qe=null,ca(e,t,a),Qe=n,Rt=i,Qe!==null)if(Rt)try{(Qe.nodeType===9?Qe.body:Qe.nodeName==="HTML"?Qe.ownerDocument.body:Qe).removeChild(a.stateNode),we=!0}catch(r){Be(a,t,r)}else try{Qe.removeChild(a.stateNode),we=!0}catch(r){Be(a,t,r)}break;case 18:Qe!==null&&(Rt?(e=Qe,Ef(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),nr(e)):Ef(Qe,a.stateNode));break;case 4:n=Qe,i=Rt,Qe=a.stateNode.containerInfo,Rt=!0,ca(e,t,a),Qe=n,Rt=i;break;case 0:case 11:case 14:case 15:Mn(2,a,t),Me||Mn(4,a,t),ca(e,t,a);break;case 1:Me||(gt(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Om(a,t,n)),ca(e,t,a);break;case 21:ca(e,t,a);break;case 22:Me=(n=Me)||a.memoizedState!==null,ca(e,t,a),Me=n;break;case 30:gt(a,t),ca(e,t,a);break;case 7:Me||gt(a,t),ca(e,t,a);break;default:ca(e,t,a)}}function Pm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{nr(e)}catch(a){Be(t,t.return,a)}}}function Ym(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{nr(e)}catch(a){Be(t,t.return,a)}}function fx(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new cf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new cf),t;default:throw Error(A(435,e.tag))}}function $l(e,t){var a=fx(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var i=Ax.bind(null,e,n);n.then(i,i)}})}function Tt(e,t,a){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i],l=e,o=t,s=o;e:for(;s!==null;){switch(s.tag){case 27:if(Rn(s.type)){Qe=s.stateNode,Rt=!1;break e}break;case 5:Qe=s.stateNode,Rt=!1;break e;case 3:case 4:Qe=s.stateNode.containerInfo,Rt=!0;break e}s=s.return}if(Qe===null)throw Error(A(160));Im(l,o,r),Qe=null,Rt=!1,l=r.alternate,l!==null&&(l.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Qm(t,e,a),t=t.sibling}var pa=null;function Qm(e,t,a){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(n=e.updateQueue,n=n!==null?n.events:null,n!==null))for(var r=0;r<n.length;r++){var l=n[r];l.ref.impl=l.nextImpl}Tt(t,e,a),Mt(e),i&4&&(Mn(3,e,e.return),wl(3,e),Mn(5,e,e.return));break;case 1:Tt(t,e,a),Mt(e),i&512&&(Me||n===null||gt(n,n.return)),i&64&&dt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(r=pa,Tt(t,e,a),Mt(e),i&512&&(Me||n===null||gt(n,n.return)),i&4)if(i=n!==null?n.memoizedState:null,a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null)if(dt)e.stateNode=y1(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,i=r.ownerDocument||r;t:switch(t){case"title":n=i.getElementsByTagName("title")[0],(!n||n[vl]||n[mt]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=i.createElement(t),i.head.insertBefore(n,i.querySelector("head > title"))),yt(n,t,a),n[mt]=e,ht(n),t=n;break e;case"link":if(r=Of("link","href",i).get(t+(a.href||""))){for(l=0;l<r.length;l++)if(n=r[l],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(l,1);break t}}n=i.createElement(t),yt(n,t,a),i.head.appendChild(n);break;case"meta":if(r=Of("meta","content",i).get(t+(a.content||""))){for(l=0;l<r.length;l++)if(n=r[l],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(l,1);break t}}n=i.createElement(t),yt(n,t,a),i.head.appendChild(n);break;default:throw Error(A(468,t))}n[mt]=e,ht(n),t=n}e.stateNode=t}else dt||qc(r,e.type,e.stateNode);else e.stateNode=Bf(r,a,e.memoizedProps);else i!==a?(i===null?(t=n.stateNode,t===null||Me||t.parentNode.removeChild(t)):i.count--,a===null?dt||qc(r,e.type,e.stateNode):Bf(r,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Su(e,e.memoizedProps,n.memoizedProps);break;case 27:Tt(t,e,a),Mt(e),i&512&&(Me||n===null||gt(n,n.return)),n!==null&&i&4&&Su(e,e.memoizedProps,n.memoizedProps);break;case 5:if(r=Sa,Sa=!1,Tt(t,e,a),Sa=r,Mt(e),i&512&&(Me||n===null||gt(n,n.return)),e.flags&32){t=e.stateNode;try{Qi(t,""),we=!0}catch(c){Be(e,e.return,c)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Su(e,t,n!==null?n.memoizedProps:t)),i&1024&&(Eu=!0);break;case 6:if(Tt(t,e,a),Mt(e),i&4){if(e.stateNode===null)throw Error(A(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,we=!0}catch(c){Be(e,e.return,c)}}break;case 3:if(we=!1,wo=null,r=pa,pa=ul(t.containerInfo),Tt(t,e,a),pa=r,Mt(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{nr(t.containerInfo)}catch(c){Be(e,e.return,c)}Eu&&(Eu=!1,Xm(e)),we=!1;break;case 4:i=Sa,Sa=dt,n=gh(),r=pa,pa=ul(e.stateNode.containerInfo),Tt(t,e,a),Mt(e),pa=r,we&&Hr&&(Po=!0),we=n,Sa=i;break;case 12:Tt(t,e,a),Mt(e);break;case 31:Tt(t,e,a),Mt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,$l(e,t)));break;case 13:Tt(t,e,a),Mt(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(fs=Yt()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,$l(e,t)));break;case 22:r=e.memoizedState!==null,l=n!==null&&n.memoizedState!==null;var o=dt,s=Me,u=Sa;dt=o||r,Sa=u||r,Me=s||l,Tt(t,e,a),Me=s,Sa=u,dt=o,Mt(e),i&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||n===null||l||dt||Me||(t=l||Me,a=dt,n=Me,dt=r||dt,Me=t,ln(e,2),dt=a,Me=n),!r&&Sa||Cc(e,r)),i&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,$l(e,a))));break;case 19:Tt(t,e,a),Mt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,$l(e,t)));break;case 30:i&512&&(Me||n===null||gt(n,n.return)),i=gh(),r=Hr,l=(a&335544064)===a,o=e.memoizedProps,Hr=l&&$a(o.default,o.update)!=="none",Tt(t,e,a),Mt(e),l&&n!==null&&we&&(e.flags|=4),Hr=r,we=i;break;case 21:break;case 7:i&512&&(Me||n===null||gt(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=e);default:Tt(t,e,a),Mt(e)}}function Mt(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(_m(n)){a=n;break}n=n.return}n=null;for(var i=e.return;i!==null;){if(Td(i)){var r=i.stateNode;n===null?n=[r]:n.push(r)}if(Nd(i))break;i=i.return}var l=n;if(a==null)throw Error(A(160));switch(a.tag){case 27:var o=a.stateNode,s=Cu(e);Go(e,s,o,l);break;case 5:var u=a.stateNode;a.flags&32&&(Qi(u,""),a.flags&=-33);var c=Cu(e);Go(e,c,u,l);break;case 3:case 4:var d=a.stateNode.containerInfo,p=Cu(e);bc(e,p,d,l);break;default:throw Error(A(161))}}catch(h){Be(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Xm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Xm(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,ar=!0,t.reset(),ar=!1),e=e.sibling}}function xi(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Zm(t,e),t=t.sibling;else Fm(t,!1)}function Zm(e,t){var a=e.alternate;if(a===null)xc(e,!1);else switch(e.tag){case 3:if(Sc=Ca=!1,uf(),xi(t,e),!Ca&&!Po){if(e=Na,e!==null)for(var n=0;n<e.length;n+=3){a=e[n];var i=e[n+1];k1(a,e[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sc=!0}Na=null;break;case 5:xi(t,e);break;case 4:n=Ca,Ca=!1,xi(t,e),Ca&&(Po=!0),Ca=n;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?xc(e,!1):xi(t,e));break;case 30:n=Ca,i=uf(),Ca=!1,xi(t,e),Ca&&(e.flags|=4);var r=e.memoizedProps,l=e.stateNode;t=Qa(r,l),l=Qa(a.memoizedProps,l);var o=$a(r.default,r.update);o==="none"?t=!1:(r=a.memoizedState,a.memoizedState=null,a=e.child,Ot=0,t=Md(e,a,t,l,o,r,!0),Ot!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Ki(e,e.memoizedProps.onUpdate),Na=i):i!==null&&(i.push.apply(i,Na),Na=i),Ca=(e.flags&32)!==0?!0:n;break;default:xi(t,e)}}function Ea(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Vm(e,t.alternate,t),t=t.sibling}function ln(e,t){for(e=e.child;e!==null;){var a=e,n=t;switch(a.tag){case 0:case 11:case 14:case 15:Mn(4,a,a.return),ln(a,n);break;case 1:gt(a,a.return);var i=a.stateNode;typeof i.componentWillUnmount=="function"&&Om(a,a.return,i),ln(a,n);break;case 27:(n&2)!==0&&z1(a.stateNode,a.type,a.memoizedProps);case 5:gt(a,a.return),a.tag!==5&&a.tag!==27||Qr(a),ln(a,n);break;case 6:Qr(a);break;case 26:gt(a,a.return),i=a.stateNode,a.memoizedState!==null||i===null||Me||i.parentNode.removeChild(i),ln(a,n);break;case 22:a.memoizedState===null&&ln(a,n);break;case 30:gt(a,a.return),ln(a,n);break;case 7:gt(a,a.return);default:ln(a,n)}e=e.sibling}}function da(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var n=t.alternate,i=e,r=t,l=r.flags,o=(a&1)!==0;switch(r.tag){case 0:case 11:case 15:da(i,r,a),wl(4,r);break;case 1:if(da(i,r,a),n=r,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(c){Be(n,n.return,c)}if(n=r,i=n.updateQueue,i!==null){var s=n.stateNode;try{var u=i.shared.hiddenCallbacks;if(u!==null)for(i.shared.hiddenCallbacks=null,i=0;i<u.length;i++)qg(u[i],s)}catch(c){Be(n,n.return,c)}}o&&l&64&&Bm(r),Aa(r,r.return);break;case 27:(a&2)!==0&&Lm(r);case 5:r.tag!==5&&r.tag!==27||of(r),da(i,r,a),o&&n===null&&l&4&&vc(r),Aa(r,r.return);break;case 6:of(r);break;case 26:s=r.stateNode,r.memoizedState!==null||s===null||dt||qc(ul(s.ownerDocument),r.type,s),da(i,r,a),o&&n===null&&l&4&&vc(r),Aa(r,r.return);break;case 12:da(i,r,a);break;case 31:da(i,r,a),o&&l&4&&Pm(i,r);break;case 13:da(i,r,a),o&&l&4&&Ym(i,r);break;case 22:r.memoizedState===null&&da(i,r,a),Aa(r,r.return);break;case 30:da(i,r,a),Aa(r,r.return);break;case 7:Aa(r,r.return);default:da(i,r,a)}t=t.sibling}}function Dd(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&xl(a))}function zd(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&xl(e))}function ea(e,t,a,n){var i=(a&335544064)===a;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Km(e,t,a,n),t=t.sibling;else i&&jm(t)}function Km(e,t,a,n){var i=(a&335544064)===a;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&vo(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:ea(e,t,a,n),r&2048&&wl(9,t);break;case 1:ea(e,t,a,n);break;case 3:ea(e,t,a,n),i&&Sc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&xl(r)));break;case 12:if(r&2048){ea(e,t,a,n),r=t.stateNode;try{var l=t.memoizedProps,o=l.id,s=l.onPostCommit;typeof s=="function"&&s(o,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(u){Be(t,t.return,u)}}else ea(e,t,a,n);break;case 31:ea(e,t,a,n);break;case 13:ea(e,t,a,n);break;case 23:break;case 22:l=t.stateNode,o=t.alternate,t.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&vo(o),l._visibility&2?ea(e,t,a,n):Xr(e,t)):(i&&o!==null&&o.memoizedState!==null&&vo(t),l._visibility&2?ea(e,t,a,n):(l._visibility|=2,wi(e,t,a,n,(t.subtreeFlags&10256)!==0||!1))),r&2048&&Dd(o,t);break;case 24:ea(e,t,a,n),r&2048&&zd(t.alternate,t);break;case 30:i&&(r=t.alternate,r!==null&&(Oa(r.child,!0),Oa(t.child,!0))),ea(e,t,a,n);break;default:ea(e,t,a,n)}}function wi(e,t,a,n,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,l=t,o=a,s=n,u=l.flags;switch(l.tag){case 0:case 11:case 15:wi(r,l,o,s,i),wl(8,l);break;case 23:break;case 22:var c=l.stateNode;l.memoizedState!==null?c._visibility&2?wi(r,l,o,s,i):Xr(r,l):(c._visibility|=2,wi(r,l,o,s,i)),i&&u&2048&&Dd(l.alternate,l);break;case 24:wi(r,l,o,s,i),i&&u&2048&&zd(l.alternate,l);break;default:wi(r,l,o,s,i)}t=t.sibling}}function Xr(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,i=n.flags;switch(n.tag){case 22:Xr(a,n),i&2048&&Dd(n.alternate,n);break;case 24:Xr(a,n),i&2048&&zd(n.alternate,n);break;default:Xr(a,n)}t=t.sibling}}var qn=8192;function jn(e,t,a){if(e.subtreeFlags&qn)for(e=e.child;e!==null;)Jm(e,t,a),e=e.sibling}function Jm(e,t,a){switch(e.tag){case 26:jn(e,t,a),e.flags&qn&&(e.memoizedState!==null?by(a,pa,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Lf(a,e)));break;case 5:jn(e,t,a),e.flags&qn&&(e=e.stateNode,(t&335544128)===t&&Lf(a,e));break;case 3:case 4:var n=pa;pa=ul(e.stateNode.containerInfo),jn(e,t,a),pa=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=qn,qn=16777216,jn(e,t,a),qn=n):jn(e,t,a));break;case 30:if((e.flags&qn)!==0&&(n=e.memoizedProps.name,n!=null&&n!=="auto")){var i=e.stateNode;i.paired=null,It===null&&(It=new Map),It.set(n,i)}jn(e,t,a);break;default:jn(e,t,a)}}function Wm(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Dr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];pt=n,e1(n,e)}Wm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)$m(e),e=e.sibling}function $m(e){switch(e.tag){case 0:case 11:case 15:Dr(e),e.flags&2048&&Mn(9,e,e.return);break;case 3:Dr(e);break;case 12:Dr(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,bo(e)):Dr(e);break;default:Dr(e)}}function bo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];pt=n,e1(n,e)}Wm(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Mn(8,t,t.return),bo(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,bo(t));break;default:bo(t)}e=e.sibling}}function e1(e,t){for(;pt!==null;){var a=pt;switch(a.tag){case 0:case 11:case 15:Mn(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:xl(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,pt=n;else e:for(a=e;pt!==null;){n=pt;var i=n.sibling,r=n.return;if(Gm(n),n===a){pt=null;break e}if(i!==null){i.return=r,pt=i;break e}pt=r}}}var gx={getCacheForType:function(e){var t=vt(nt),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return vt(nt).controller.signal}},mx=typeof WeakMap=="function"?WeakMap:Map,Ee=0,Ue=null,be=null,xe=0,ze=0,Vt=null,hn=!1,sr=!1,Rd=!1,Ja=0,Je=0,Dn=0,Zn=0,Yo=0,Pt=0,Zi=0,Zr=null,Bt=null,Ac=!1,fs=0,t1=0,Qo=1/0,Xo=null,kn=null,Ze=0,fa=null,ni=null,Ba=0,Nc=0,Tc=null,a1=null,qi=null,Gi=null,Ii=null,Kr=0,xo=null;function Zt(){return(Ee&2)!==0&&xe!==0?xe&-xe:le.T!==null?Od():lg()}function n1(){if(Pt===0)if((xe&536870912)===0||fe){var e=Fl;Fl<<=1,(Fl&3932160)===0&&(Fl=262144),Pt=e}else Pt=536870912;return e=wt.current,e!==null&&(e.flags|=32),Pt}function Ki(e,t){if(t!=null){var a=e.stateNode,n=a.ref;n===null&&(n=a.ref=C1(Qa(e.memoizedProps,a))),Gi===null&&(Gi=[]),Gi.push(t.bind(null,n))}}function Lt(e,t,a){(e===Ue&&(ze===2||ze===9)||e.cancelPendingCommit!==null)&&(Ji(e,0),fn(e,xe,Pt,!1)),ml(e,a),((Ee&2)===0||e!==Ue)&&(e===Ue&&((Ee&2)===0&&(Zn|=a),Je===4&&fn(e,xe,Pt,!1)),La(e))}function i1(e,t,a){if((Ee&6)!==0)throw Error(A(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||gl(e,t),i=n?xx(e,t):Au(e,t,!0),r=n;do{if(i===0){sr&&!n&&fn(e,t,0,!1);break}else{if(a=e.current.alternate,r&&!vx(a)){i=Au(e,t,!1),r=!1;continue}if(i===2){if(r=t,e.errorRecoveryDisabledLanes&r)var l=0;else l=e.pendingLanes&-536870913,l=l!==0?l:l&536870912?536870912:0;if(l!==0){t=l;e:{var o=e;i=Zr;var s=o.current.memoizedState.isDehydrated;if(s&&(Ji(o,l).flags|=256),l=Au(o,l,!1),l!==2&&l!==6){if(Rd&&!s){o.errorRecoveryDisabledLanes|=r,Zn|=r,i=4;break e}r=Bt,Bt=i,r!==null&&(Bt===null?Bt=r:Bt.push.apply(Bt,r))}i=l}if(r=!1,i!==2)continue}}if(i===1){Ji(e,0),fn(e,t,0,!0);break}e:{switch(n=e,r=i,r){case 0:case 1:throw Error(A(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:fn(n,t,Pt,!hn);break e;case 2:Bt=null;break;case 3:case 5:break;default:throw Error(A(329))}if((t&62914560)===t&&(i=fs+300-Yt(),10<i)){if(fn(n,t,Pt,!hn),es(n,0,!0)!==0)break e;Ba=t,n.timeoutHandle=Ld(df.bind(null,n,a,Bt,Xo,Ac,t,Pt,Zn,Zi,hn,r,"Throttled",-0,0),i);break e}df(n,a,Bt,Xo,Ac,t,Pt,Zn,Zi,hn,r,null,-0,0)}}break}while(!0);La(e)}function df(e,t,a,n,i,r,l,o,s,u,c,d,p,h){e.timeoutHandle=-1;var y=t.subtreeFlags,x=(r&335544064)===r;if(d=null,(x||y&8192||(y&16785408)===16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ma},It=null,Jm(t,r,d),x&&(y=d,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(y.count++,y.waitingForViewTransition=!0,y=cl.bind(y),x.finished.then(y,y))),y=(r&62914560)===r?fs-Yt():(r&4194048)===r?t1-Yt():0,y=xy(d,y),y!==null)){Ba=r,e.cancelPendingCommit=y(hf.bind(null,e,t,r,a,n,i,l,o,s,u,c,d,null,p,h)),fn(e,r,l,!u);return}hf(e,t,r,a,n,i,l,o,s,u,c,d)}function vx(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],r=i.getSnapshot;i=i.value;try{if(!Kt(r(),i))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function fn(e,t,a,n){t=tg(e,t),t&=~Yo,t&=~Zn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var i=t;0<i;){var r=31-Xt(i),l=1<<r;n[r]=-1,i&=~l}a!==0&&ng(e,a,t)}function gs(){return(Ee&6)===0?(kl(0,!1),!1):!0}function Bd(){if(be!==null){if(ze===0)var e=be.return;else e=be,Ga=si=null,md(e),ji=null,nl=0,e=be;for(;e!==null;)Rm(e.alternate,e),e=e.return;be=null}}function Ji(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,jx(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ba=0,Bd(),Ue=e,be=a=Ia(e.current,null),xe=t,ze=0,Vt=null,hn=!1,sr=gl(e,t),Rd=!1,Zi=Pt=Yo=Zn=Dn=Je=0,Bt=Zr=null,Ac=!1,Ja=tg(e,t),rs(),a}function r1(e,t){pe=null,le.H=Fo,t===lr||t===ss?(t=Hh(),ze=3):t===sd?(t=Hh(),ze=4):ze=t===Cd?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Vt=t,be===null&&(Je=1,Vo(e,ra(t,e.current)))}function l1(){var e=wt.current;return e===null?!0:(xe&4194048)===xe?Et===null:(xe&62914560)===xe||(xe&536870912)!==0?e===Et:!1}function o1(){var e=le.H;return le.H=Fo,e===null?Fo:e}function s1(){var e=le.A;return le.A=gx,e}function Zo(){Je=4,hn||(xe&4194048)!==xe&&wt.current!==null||(sr=!0),(Dn&134217727)===0&&(Zn&134217727)===0||Ue===null||fn(Ue,xe,Pt,!1)}function Au(e,t,a){var n=Ee;Ee|=2;var i=o1(),r=s1();(Ue!==e||xe!==t)&&(Xo=null,Ji(e,t)),t=!1;var l=Je;e:do try{if(ze!==0&&be!==null){var o=be,s=Vt;switch(ze){case 8:Bd(),l=6;break e;case 3:case 2:case 9:case 6:wt.current===null&&(t=!0);var u=ze;if(ze=0,Vt=null,Oi(e,o,s,u),a&&sr){l=0;break e}break;default:u=ze,ze=0,Vt=null,Oi(e,o,s,u)}}bx(),l=Je;break}catch(c){r1(e,c)}while(!0);return t&&e.shellSuspendCounter++,Ga=si=null,Ee=n,le.H=i,le.A=r,be===null&&(Ue=null,xe=0,rs()),l}function bx(){for(;be!==null;)u1(be)}function xx(e,t){var a=Ee;Ee|=2;var n=o1(),i=s1();Ue!==e||xe!==t?(Xo=null,Qo=Yt()+500,Ji(e,t)):sr=gl(e,t);e:do try{if(ze!==0&&be!==null){t=be;var r=Vt;t:switch(ze){case 1:ze=0,Vt=null,Oi(e,t,r,1);break;case 2:case 9:if(Lh(r)){ze=0,Vt=null,pf(t);break}t=function(){ze!==2&&ze!==9||Ue!==e||(ze=7),La(e)},r.then(t,t);break e;case 3:ze=7;break e;case 4:ze=5;break e;case 7:Lh(r)?(ze=0,Vt=null,pf(t)):(ze=0,Vt=null,Oi(e,t,r,7));break;case 5:var l=null;switch(be.tag){case 26:l=be.memoizedState;case 5:case 27:var o=be;if(l?O1(l):o.stateNode.complete){ze=0,Vt=null;var s=o.sibling;if(s!==null)be=s;else{var u=o.return;u!==null?(be=u,ms(u)):be=null}break t}}ze=0,Vt=null,Oi(e,t,r,5);break;case 6:ze=0,Vt=null,Oi(e,t,r,6);break;case 8:Bd(),Je=6;break e;default:throw Error(A(462))}}yx();break}catch(c){r1(e,c)}while(!0);return Ga=si=null,le.H=n,le.A=i,Ee=a,be!==null?0:(Ue=null,xe=0,rs(),Je)}function yx(){for(;be!==null&&!H0();)u1(be)}function u1(e){var t=zm(e.alternate,e,Ja);e.memoizedProps=e.pendingProps,t===null?ms(e):be=t}function pf(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=$h(a,t,t.pendingProps,t.type,void 0,xe);break;case 11:t=$h(a,t,t.pendingProps,t.type.render,t.ref,xe);break;case 5:md(t);var n=t;n===ft&&(fe?(Bo(n),n.tag===5&&n.stateNode!=null&&(Ge=n.stateNode)):(Bo(n),fe=!0));default:Rm(a,t),t=be=Bg(t,Ja),t=zm(a,t,Ja)}e.memoizedProps=e.pendingProps,t===null?ms(e):be=t}function Oi(e,t,a,n){Ga=si=null,md(t),ji=null,nl=0;var i=t.return;try{if(ox(e,i,t,a,xe)){Je=1,Vo(e,ra(a,e.current)),be=null;return}}catch(r){if(i!==null)throw be=i,r;Je=1,Vo(e,ra(a,e.current)),be=null;return}t.flags&32768?(fe||n===1?e=!0:sr||(xe&536870912)!==0?e=!1:(hn=e=!0,(n===2||n===9||n===3||n===6)&&(n=wt.current,n!==null&&n.tag===13&&(n.flags|=16384))),c1(t,e)):ms(t)}function ms(e){var t=e;do{if((t.flags&32768)!==0){c1(t,hn);return}e=t.return;var a=dx(t.alternate,t,Ja);if(a!==null){be=a;return}if(t=t.sibling,t!==null){be=t;return}be=t=e}while(t!==null);Je===0&&(Je=5)}function c1(e,t){do{var a=px(e.alternate,e);if(a!==null){a.flags&=32767,be=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){be=e;return}be=e=a}while(e!==null);Je=6,be=null}function hf(e,t,a,n,i,r,l,o,s,u,c,d){e.cancelPendingCommit=null;do vs();while(Ze!==0);if((Ee&6)!==0)throw Error(A(327));if(t!==null){if(t===e.current)throw Error(A(177));e===Ue&&(be=Ue=null,xe=0),ni=t,fa=e,Ba=a,Tc=i,a1=n,wx(e,t,a,l,o,s,d)}}function wx(e,t,a,n,i,r,l){var o=t.lanes|t.childLanes;if(Nc=o,o|=ad,Q0(e,a,o,n,i,r),Gi=null,(a&335544064)===a?(Ii=Zb(e),n=10262):(Ii=null,n=10256),(t.subtreeFlags&n)!==0||(t.flags&n)!==0?(e.callbackNode=null,e.callbackPriority=0,Nx(To,function(){return Rc(),null})):(e.callbackNode=null,e.callbackPriority=0),Io=!1,n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=le.T,le.T=null,i=Ae.p,Ae.p=2,r=Ee,Ee|=4;try{hx(e,t,a)}finally{Ee=r,Ae.p=i,le.T=n}}Ze=1,Io?qi=Px(l,e.containerInfo,Ii,Mc,Dc,Sx,zc,Rc,kx,null,null):(Mc(),Dc(),zc())}function kx(e){if(Ze!==0){var t=fa.onRecoverableError;t(e,{componentStack:null})}}function Sx(){Ze===3&&(Ze=0,Zm(ni,fa),Ze=4)}function Mc(){if(Ze===1){Ze=0;var e=fa,t=ni,a=Ba,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=le.T,le.T=null;var i=Ae.p;Ae.p=2;var r=Ee;Ee|=4;try{Hr=Po=!1,Qm(t,e,a),a=Lc;var l=Eg(e.containerInfo),o=a.focusedElem,s=a.selectionRange;if(l!==o&&o&&o.ownerDocument&&Cg(o.ownerDocument.documentElement,o)){if(s!==null&&td(o)){var u=s.start,c=s.end;if(c===void 0&&(c=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(c,o.value.length);else{var d=o.ownerDocument||document,p=d&&d.defaultView||window;if(p.getSelection){var h=p.getSelection(),y=o.textContent.length,x=Math.min(s.start,y),C=s.end===void 0?x:Math.min(s.end,y);!h.extend&&x>C&&(l=C,C=x,x=l);var g=Th(o,x),m=Th(o,C);if(g&&m&&(h.rangeCount!==1||h.anchorNode!==g.node||h.anchorOffset!==g.offset||h.focusNode!==m.node||h.focusOffset!==m.offset)){var f=d.createRange();f.setStart(g.node,g.offset),h.removeAllRanges(),x>C?(h.addRange(f),h.extend(m.node,m.offset)):(f.setEnd(m.node,m.offset),h.addRange(f))}}}}for(d=[],h=o;h=h.parentNode;)h.nodeType===1&&d.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var b=d[o];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}ar=!!_c,Lc=_c=null}finally{Ee=r,Ae.p=i,le.T=n}}e.current=t,Ze=2}}function Dc(){if(Ze===2){Ze=0;var e=fa,t=ni,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=le.T,le.T=null;var n=Ae.p;Ae.p=2;var i=Ee;Ee|=4;try{Vm(e,t.alternate,t)}finally{Ee=i,Ae.p=n,le.T=a}}Ze=3}}function zc(){if(Ze===4||Ze===3){Ze=0;var e=qi;qi=null,U0();var t=fa,a=ni,n=Ba,i=a1,r=(n&335544064)===n?10262:10256;if((a.subtreeFlags&r)!==0||(a.flags&r)!==0?Ze=5:(Ze=0,ni=fa=null,d1(t,t.pendingLanes)),r=t.pendingLanes,r===0&&(kn=null),Zc(n),a=a.stateNode,Qt&&typeof Qt.onCommitFiberRoot=="function")try{Qt.onCommitFiberRoot(fl,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=le.T,r=Ae.p,Ae.p=2,le.T=null;try{for(var l=t.onRecoverableError,o=0;o<i.length;o++){var s=i[o];l(s.value,{componentStack:s.stack})}}finally{le.T=a,Ae.p=r}}if(i=Gi,l=Ii,Ii=null,i!==null&&(Gi=null,l===null&&(l=[]),e!==null))for(s=0;s<i.length;s++)a=(0,i[s])(l),a!==void 0&&e.finished.finally(a);(Ba&3)!==0&&vs(),La(t),r=t.pendingLanes,(n&261930)!==0&&(r&42)!==0?t===xo?Kr++:(Kr=0,xo=t):(Kr=0,xo=null),kl(0,!1)}}function d1(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,xl(t)))}function vs(){return qi!==null&&(qi.skipTransition(),qi=null),Mc(),Dc(),zc(),Rc()}function Rc(){if(Ze!==5)return!1;var e=fa,t=Nc;Nc=0;var a=Zc(Ba),n=le.T,i=Ae.p;try{Ae.p=32>a?32:a,le.T=null,a=Tc,Tc=null;var r=fa,l=Ba;if(Ze=0,ni=fa=null,Ba=0,(Ee&6)!==0)throw Error(A(331));var o=Ee;if(Ee|=4,$m(r.current),Km(r,r.current,l,a),Ee=o,kl(0,!1),Qt&&typeof Qt.onPostCommitFiberRoot=="function")try{Qt.onPostCommitFiberRoot(fl,r)}catch{}return!0}finally{Ae.p=i,le.T=n,d1(e,t)}}function ff(e,t,a){t=ra(a,t),t=dc(e.stateNode,t,2),e=xn(e,t,2),e!==null&&(ml(e,2),La(e))}function Be(e,t,a){if(e.tag===3)ff(e,e,a);else for(;t!==null;){if(t.tag===3){ff(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(kn===null||!kn.has(n))){e=ra(a,e),a=Am(2),n=xn(t,a,2),n!==null&&(Nm(a,n,t,e),ml(n,2),La(n));break}}t=t.return}}function Nu(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new mx;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(a)||(Rd=!0,i.add(a),e=Cx.bind(null,e,t,a),t.then(e,e))}function Cx(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ue===e&&(xe&a)===a&&((Je===4||Je===3&&(xe&62914560)===xe&&300>Yt()-fs)&&(Ee&2)===0?Ji(e,0):Yo|=a,Zi===xe&&(Zi=0)),La(e)}function p1(e,t){t===0&&(t=ag()),e=oi(e,t),e!==null&&(ml(e,t),La(e))}function Ex(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),p1(e,a)}function Ax(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,i=e.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(A(314))}n!==null&&n.delete(t),p1(e,a)}function Nx(e,t){return Qc(e,t)}var Wi=null,ki=null,Bc=!1,Ko=!1,Tu=!1,gn=0;function La(e){e!==ki&&e.next===null&&(ki===null?Wi=ki=e:ki=ki.next=e),Ko=!0,Bc||(Bc=!0,Mx())}function kl(e,t){if(!Tu&&Ko){Tu=!0;do for(var a=!1,n=Wi;n!==null;){if(!t)if(e!==0){var i=n.pendingLanes;if(i===0)var r=0;else{var l=n.suspendedLanes,o=n.pingedLanes;r=(1<<31-Xt(42|e)+1)-1,r&=i&~(l&~o),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(a=!0,gf(n,r))}else r=xe,r=es(n,n===Ue?r:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(r&3)===0||gl(n,r)||(a=!0,gf(n,r));n=n.next}while(a);Tu=!1}}function Tx(){h1()}function h1(){Ko=Bc=!1;var e=0;gn!==0&&Ux()&&(e=gn);for(var t=Yt(),a=null,n=Wi;n!==null;){var i=n.next,r=f1(n,t);r===0?(n.next=null,a===null?Wi=i:a.next=i,i===null&&(ki=a)):(a=n,(e!==0||(r&3)!==0)&&(Ko=!0)),n=i}Ze!==0&&Ze!==5||kl(e,!1),gn!==0&&(gn=0)}function f1(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,i=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var l=31-Xt(r),o=1<<l,s=i[l];s===-1?((o&a)===0||(o&n)!==0)&&(i[l]=Y0(o,t)):s<=t&&(e.expiredLanes|=o),r&=~o}if(t=Ue,a=xe,a=es(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(ze===2||ze===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&lu(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||gl(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&lu(n),Zc(a)){case 2:case 8:a=$f;break;case 32:a=To;break;case 268435456:a=eg;break;default:a=To}return n=g1.bind(null,e),a=Qc(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&lu(n),e.callbackPriority=2,e.callbackNode=null,2}function g1(e,t){if(Ze!==0&&Ze!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(vs()&&e.callbackNode!==a)return null;var n=xe;return n=es(e,e===Ue?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(i1(e,n,t),f1(e,Yt()),e.callbackNode!=null&&e.callbackNode===a?g1.bind(null,e):null)}function gf(e,t){if(vs())return null;i1(e,t,!0)}function Mx(){Fx(function(){(Ee&6)!==0?Qc(Wf,Tx):h1()})}function Od(){if(gn===0){var e=$n;e===0&&(e=jl,jl<<=1,(jl&261888)===0&&(jl=256)),gn=e}return gn}function mf(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:lo(e)}function Dx(e,t,a,n,i){if(t==="submit"&&a&&a.stateNode===i){var r=mf((i[Ut]||null).action),l=n.submitter;l&&(t=(t=l[Ut]||null)?mf(t.formAction):l.getAttribute("formAction"),t!==null&&(r=t,l=null));var o=new as("action","action",null,n,i);e.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(gn!==0){var s=new FormData(i,l);uc(a,{pending:!0,data:s,method:i.method,action:r},null,s)}}else typeof r=="function"&&(o.preventDefault(),s=new FormData(i,l),uc(a,{pending:!0,data:s,method:i.method,action:r},r,s))},currentTarget:i}]})}}for(eo=0;eo<Wu.length;eo++)to=Wu[eo],vf=to.toLowerCase(),bf=to[0].toUpperCase()+to.slice(1),ga(vf,"on"+bf);var to,vf,bf,eo;ga(Ng,"onAnimationEnd");ga(Tg,"onAnimationIteration");ga(Mg,"onAnimationStart");ga("dblclick","onDoubleClick");ga("focusin","onFocus");ga("focusout","onBlur");ga(Vb,"onTransitionRun");ga(qb,"onTransitionStart");ga(Gb,"onTransitionCancel");ga(Dg,"onTransitionEnd");Yi("onMouseEnter",["mouseout","mouseover"]);Yi("onMouseLeave",["mouseout","mouseover"]);Yi("onPointerEnter",["pointerout","pointerover"]);Yi("onPointerLeave",["pointerout","pointerover"]);ri("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ri("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ri("onBeforeInput",["compositionend","keypress","textInput","paste"]);ri("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ri("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ri("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ll="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ll));function m1(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],i=n.event;n=n.listeners;e:{var r=void 0;if(t)for(var l=n.length-1;0<=l;l--){var o=n[l],s=o.instance,u=o.currentTarget;if(o=o.listener,s!==r&&i.isPropagationStopped())break e;r=o,i.currentTarget=u;try{r(i)}catch(c){Do(c)}i.currentTarget=null,r=s}else for(l=0;l<n.length;l++){if(o=n[l],s=o.instance,u=o.currentTarget,o=o.listener,s!==r&&i.isPropagationStopped())break e;r=o,i.currentTarget=u;try{r(i)}catch(c){Do(c)}i.currentTarget=null,r=s}}}}function ve(e,t){var a=t[dh];a===void 0&&(a=t[dh]=new Set);var n=e+"__bubble";a.has(n)||(v1(t,e,2,!1),a.add(n))}function Mu(e,t,a){var n=0;t&&(n|=4),v1(a,e,n,t)}var ao="_reactListening"+Math.random().toString(36).slice(2);function _d(e){if(!e[ao]){e[ao]=!0,sg.forEach(function(a){a!=="selectionchange"&&(zx.has(a)||Mu(a,!1,e),Mu(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ao]||(t[ao]=!0,Mu("selectionchange",!1,t))}}function v1(e,t,a,n){switch(V1(t)){case 2:var i=Sy;break;case 8:i=Cy;break;default:i=qd}a=i.bind(null,t,a,e),i=void 0,!Xu||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?e.addEventListener(t,a,{capture:!0,passive:i}):e.addEventListener(t,a,!0):i!==void 0?e.addEventListener(t,a,{passive:i}):e.addEventListener(t,a,!1)}function Du(e,t,a,n,i){var r=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var l=n.tag;if(l===3||l===4){var o=n.stateNode.containerInfo;if(o===i)break;if(l===4)for(l=n.return;l!==null;){var s=l.tag;if((s===3||s===4)&&l.stateNode.containerInfo===i)return;l=l.return}for(;o!==null;){if(l=Gn(o),l===null)return;if(s=l.tag,s===5||s===6||s===26||s===27){n=r=l;continue e}o=o.parentNode}}n=n.return}mg(function(){var u=r,c=Jc(a),d=[];e:{var p=zg.get(e);if(p!==void 0){var h=as,y=e;switch(e){case"keypress":if(so(a)===0)break e;case"keydown":case"keyup":h=vb;break;case"focusin":y="focus",h=pu;break;case"focusout":y="blur",h=pu;break;case"beforeblur":case"afterblur":h=pu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=xh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=rb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=kb;break;case Ng:case Tg:case Mg:h=sb;break;case Dg:h=Cb;break;case"scroll":case"scrollend":h=nb;break;case"wheel":h=Ab;break;case"copy":case"cut":case"paste":h=cb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=wh;break;case"submit":h=yb;break;case"toggle":case"beforetoggle":h=Tb}var x=(t&4)!==0,C=!x&&(e==="scroll"||e==="scrollend"),g=x?p!==null?p+"Capture":null:p;x=[];for(var m=u,f;m!==null;){var b=m;if(f=b.stateNode,b=b.tag,b!==5&&b!==26&&b!==27||f===null||g===null||(b=Wr(m,g),b!=null&&x.push(ol(m,b,f))),C)break;m=m.return}0<x.length&&(p=new h(p,y,null,a,c),d.push({event:p,listeners:x}))}}if((t&7)===0){e:{if(h=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",h&&a!==Qu&&(y=a.relatedTarget||a.fromElement)&&(Gn(y)||y[ir]))break e;(p||h)&&(y=c.window===c?c:(h=c.ownerDocument)?h.defaultView||h.parentWindow:window,p?(h=a.relatedTarget||a.toElement,p=u,h=h?Gn(h):null,h!==null&&(C=hl(h),x=h.tag,h!==C||x!==5&&x!==27&&x!==6)&&(h=null)):(p=null,h=u),p!==h&&(x=xh,b="onMouseLeave",g="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(x=wh,b="onPointerLeave",g="onPointerEnter",m="pointer"),C=p==null?y:_r(p),f=h==null?y:_r(h),y=new x(b,m+"leave",p,a,c),y.target=C,y.relatedTarget=f,b=null,Gn(c)===u&&(x=new x(g,m+"enter",h,a,c),x.target=f,x.relatedTarget=C,b=x),C=b,x=p&&h?_u(p,h,Rx):null,p!==null&&xf(d,y,p,x,!1),h!==null&&C!==null&&xf(d,C,h,x,!0)))}e:{if(p=u?_r(u):window,h=p.nodeName&&p.nodeName.toLowerCase(),h==="select"||h==="input"&&p.type==="file")var w=Eh;else if(Ch(p))if(kg)w=Ub;else{w=Lb;var T=_b}else h=p.nodeName,!h||h.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?u&&Kc(u.elementType)&&(w=Eh):w=Hb;if(w&&(w=w(e,u))){wg(d,w,a,c);break e}T&&T(e,p,u)}switch(T=u?_r(u):window,e){case"focusin":(Ch(T)||T.contentEditable==="true")&&(Ti=T,Ku=u,Fr=null);break;case"focusout":Fr=Ku=Ti=null;break;case"mousedown":Ju=!0;break;case"contextmenu":case"mouseup":case"dragend":Ju=!1,Mh(d,a,c);break;case"selectionchange":if(Fb)break;case"keydown":case"keyup":Mh(d,a,c)}var M;if(ed)e:{switch(e){case"compositionstart":var R="onCompositionStart";break e;case"compositionend":R="onCompositionEnd";break e;case"compositionupdate":R="onCompositionUpdate";break e}R=void 0}else Ni?xg(e,a)&&(R="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(R="onCompositionStart");R&&(bg&&a.locale!=="ko"&&(Ni||R!=="onCompositionStart"?R==="onCompositionEnd"&&Ni&&(M=vg()):(dn=c,Wc="value"in dn?dn.value:dn.textContent,Ni=!0)),T=Jo(u,R),0<T.length&&(R=new yh(R,e,null,a,c),d.push({event:R,listeners:T}),M?R.data=M:(M=yg(a),M!==null&&(R.data=M)))),(M=Db?zb(e,a):Rb(e,a))&&(R=Jo(u,"onBeforeInput"),0<R.length&&(T=new yh("onBeforeInput","beforeinput",null,a,c),d.push({event:T,listeners:R}),T.data=M)),Dx(d,e,u,a,c)}m1(d,t)})}function ol(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Jo(e,t){for(var a=t+"Capture",n=[];e!==null;){var i=e,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=Wr(e,a),i!=null&&n.unshift(ol(e,i,r)),i=Wr(e,t),i!=null&&n.push(ol(e,i,r))),e.tag===3)return n;e=e.return}return[]}function Rx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function xf(e,t,a,n,i){for(var r=t._reactName,l=[];a!==null&&a!==n;){var o=a,s=o.alternate,u=o.stateNode;if(o=o.tag,s!==null&&s===n)break;o!==5&&o!==26&&o!==27||u===null||(s=u,i?(u=Wr(a,r),u!=null&&l.unshift(ol(a,u,s))):i||(u=Wr(a,r),u!=null&&l.push(ol(a,u,s)))),a=a.return}l.length!==0&&e.push({event:t,listeners:l})}var Bx=/\r\n?/g,Ox=/\u0000|\uFFFD/g;function yf(e){return(typeof e=="string"?e:""+e).replace(Bx,`
`).replace(Ox,"")}function b1(e,t){return t=yf(t),yf(e)===t}function Re(e,t,a,n,i,r){switch(a){case"children":if(typeof n=="string")t==="body"||t==="textarea"&&n===""||Qi(e,n);else if(typeof n=="number"||typeof n=="bigint")t!=="body"&&Qi(e,""+n);else return;break;case"className":ql(e,"class",n);break;case"tabIndex":ql(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":ql(e,a,n);break;case"style":gg(e,n,r);return;case"data":if(t!=="object"){ql(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=lo(n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(a==="formAction"?(t!=="input"&&Re(e,t,"name",i.name,i,null),Re(e,t,"formEncType",i.formEncType,i,null),Re(e,t,"formMethod",i.formMethod,i,null),Re(e,t,"formTarget",i.formTarget,i,null)):(Re(e,t,"encType",i.encType,i,null),Re(e,t,"method",i.method,i,null),Re(e,t,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=lo(n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=Ma);return;case"onScroll":n!=null&&ve("scroll",e);return;case"onScrollEnd":n!=null&&ve("scrollend",e);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(A(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(A(60));r?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=lo(n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":ve("beforetoggle",e),ve("toggle",e),ro(e,"popover",n);break;case"xlinkActuate":Fa(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Fa(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Fa(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Fa(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Fa(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Fa(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Fa(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Fa(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Fa(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":ro(e,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=tb.get(a)||a,ro(e,a,n);else return}we=!0}function Oc(e,t,a,n,i,r){switch(a){case"style":gg(e,n,r);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(A(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(A(60));r?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof n=="string")Qi(e,n);else if(typeof n=="number"||typeof n=="bigint")Qi(e,""+n);else return;break;case"onScroll":n!=null&&ve("scroll",e);return;case"onScrollEnd":n!=null&&ve("scrollend",e);return;case"onClick":n!=null&&(e.onclick=Ma);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ug.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),r=a.slice(2,i?a.length-7:void 0),t=e[Ut]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(r,t,i),typeof n=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(r,n,i);break e}we=!0,a in e?e[a]=n:n===!0?e.setAttribute(a,""):ro(e,a,n)}return}we=!0}function yt(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ve("error",e),ve("load",e);var n=!1,i=!1,r;for(r in a)if(a.hasOwnProperty(r)){var l=a[r];if(l!=null)switch(r){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(A(137,t));default:Re(e,t,r,l,a,null)}}i&&Re(e,t,"srcSet",a.srcSet,a,null),n&&Re(e,t,"src",a.src,a,null);return;case"input":ve("invalid",e);var o=r=l=i=null,s=null,u=null;for(n in a)if(a.hasOwnProperty(n)){var c=a[n];if(c!=null)switch(n){case"name":i=c;break;case"type":l=c;break;case"checked":s=c;break;case"defaultChecked":u=c;break;case"value":r=c;break;case"defaultValue":o=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(A(137,t));break;default:Re(e,t,n,c,a,null)}}pg(e,r,o,s,u,l,i,!1);return;case"select":ve("invalid",e),n=l=r=null;for(i in a)if(a.hasOwnProperty(i)&&(o=a[i],o!=null))switch(i){case"value":r=o;break;case"defaultValue":l=o;break;case"multiple":n=o;default:Re(e,t,i,o,a,null)}t=r,a=l,e.multiple=!!n,t!=null?Li(e,!!n,t,!1):a!=null&&Li(e,!!n,a,!0);return;case"textarea":ve("invalid",e),r=i=n=null;for(l in a)if(a.hasOwnProperty(l)&&(o=a[l],o!=null))switch(l){case"value":n=o;break;case"defaultValue":i=o;break;case"children":r=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(A(91));break;default:Re(e,t,l,o,a,null)}fg(e,n,i,r);return;case"option":for(s in a)if(a.hasOwnProperty(s)&&(n=a[s],n!=null))switch(s){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:Re(e,t,s,n,a,null)}return;case"dialog":ve("beforetoggle",e),ve("toggle",e),ve("cancel",e),ve("close",e);break;case"iframe":case"object":ve("load",e);break;case"video":case"audio":for(n=0;n<ll.length;n++)ve(ll[n],e);break;case"image":ve("error",e),ve("load",e);break;case"details":ve("toggle",e);break;case"embed":case"source":case"link":ve("error",e),ve("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(n=a[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(A(137,t));default:Re(e,t,u,n,a,null)}return;default:if(Kc(t)){for(c in a)a.hasOwnProperty(c)&&(n=a[c],n!==void 0&&Oc(e,t,c,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&Re(e,t,o,n,a,null))}var _x={};function Lx(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,l=null,o=null,s=null,u=null,c=null;for(h in a){var d=a[h];if(a.hasOwnProperty(h)&&d!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":s=d;default:n.hasOwnProperty(h)||Re(e,t,h,null,n,d)}}for(var p in n){var h=n[p];if(d=a[p],n.hasOwnProperty(p)&&(h!=null||d!=null))switch(p){case"type":h!==d&&(we=!0),r=h;break;case"name":h!==d&&(we=!0),i=h;break;case"checked":h!==d&&(we=!0),u=h;break;case"defaultChecked":h!==d&&(we=!0),c=h;break;case"value":h!==d&&(we=!0),l=h;break;case"defaultValue":h!==d&&(we=!0),o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(A(137,t));break;default:h!==d&&Re(e,t,p,h,n,d)}}Yu(e,l,o,s,u,c,r,i);return;case"select":h=l=o=p=null;for(r in a)if(s=a[r],a.hasOwnProperty(r)&&s!=null)switch(r){case"value":break;case"multiple":h=s;default:n.hasOwnProperty(r)||Re(e,t,r,null,n,s)}for(i in n)if(r=n[i],s=a[i],n.hasOwnProperty(i)&&(r!=null||s!=null))switch(i){case"value":r!==s&&(we=!0),p=r;break;case"defaultValue":r!==s&&(we=!0),o=r;break;case"multiple":r!==s&&(we=!0),l=r;default:r!==s&&Re(e,t,i,r,n,s)}t=o,a=l,n=h,p!=null?Li(e,!!a,p,!1):!!n!=!!a&&(t!=null?Li(e,!!a,t,!0):Li(e,!!a,a?[]:"",!1));return;case"textarea":h=p=null;for(o in a)if(i=a[o],a.hasOwnProperty(o)&&i!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Re(e,t,o,null,n,i)}for(l in n)if(i=n[l],r=a[l],n.hasOwnProperty(l)&&(i!=null||r!=null))switch(l){case"value":i!==r&&(we=!0),p=i;break;case"defaultValue":i!==r&&(we=!0),h=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(A(91));break;default:i!==r&&Re(e,t,l,i,n,r)}hg(e,p,h);return;case"option":for(var y in a)if(p=a[y],a.hasOwnProperty(y)&&p!=null&&!n.hasOwnProperty(y))switch(y){case"selected":e.selected=!1;break;default:Re(e,t,y,null,n,p)}for(s in n)if(p=n[s],h=a[s],n.hasOwnProperty(s)&&p!==h&&(p!=null||h!=null))switch(s){case"selected":p!==h&&(we=!0),e.selected=p&&typeof p!="function"&&typeof p!="symbol";break;default:Re(e,t,s,p,n,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in a)p=a[x],a.hasOwnProperty(x)&&p!=null&&!n.hasOwnProperty(x)&&Re(e,t,x,null,n,p);for(u in n)if(p=n[u],h=a[u],n.hasOwnProperty(u)&&p!==h&&(p!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(A(137,t));break;default:Re(e,t,u,p,n,h)}return;default:if(Kc(t)){for(var C in a)p=a[C],a.hasOwnProperty(C)&&p!==void 0&&!n.hasOwnProperty(C)&&Oc(e,t,C,void 0,n,p);for(c in n)p=n[c],h=a[c],!n.hasOwnProperty(c)||p===h||p===void 0&&h===void 0||Oc(e,t,c,p,n,h);return}}for(var g in a)p=a[g],a.hasOwnProperty(g)&&p!=null&&!n.hasOwnProperty(g)&&Re(e,t,g,null,n,p);for(d in n)p=n[d],h=a[d],!n.hasOwnProperty(d)||p===h||p==null&&h==null||Re(e,t,d,p,n,h)}function wf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Hx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],r=i.transferSize,l=i.initiatorType,o=i.duration;if(r&&o&&wf(l)){for(l=0,o=i.responseEnd,n+=1;n<a.length;n++){var s=a[n],u=s.startTime;if(u>o)break;var c=s.transferSize,d=s.initiatorType;c&&wf(d)&&(s=s.responseEnd,l+=c*(s<o?1:(o-u)/(s-u)))}if(--n,t+=8*(r+l)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var _c=null,Lc=null;function sl(e){return e.nodeType===9?e:e.ownerDocument}function kf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function x1(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function y1(e,t,a,n){return a=sl(a).createElement(e),a[mt]=n,a[Ut]=t,yt(a,e,t),ht(a),a}function Hc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var zu=null;function Ux(){var e=window.event;return e&&e.type==="popstate"?e===zu?!1:(zu=e,!0):(zu=null,!1)}var Ld=typeof setTimeout=="function"?setTimeout:void 0,jx=typeof clearTimeout=="function"?clearTimeout:void 0,Sf=typeof Promise=="function"?Promise:void 0,Cf=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ld,Fx=typeof queueMicrotask=="function"?queueMicrotask:typeof Sf<"u"?function(e){return Sf.resolve(null).then(e).catch(Vx)}:Ld;function Vx(e){setTimeout(function(){throw e})}function Rn(e){return e==="head"}function Ef(e,t){var a=t,n=0;do{var i=a.nextSibling;if(e.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(i),nr(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Bu(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Bu(a);for(var r=a.firstChild;r;){var l=r.nextSibling,o=r.nodeName;r[vl]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&r.rel.toLowerCase()==="stylesheet"||a.removeChild(r),r=l}}else a==="body"&&Bu(e.ownerDocument.body);a=i}while(a);nr(t)}function Af(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function w1(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var n=1;else for(var i=n=0;i<t.length;i++){var r=t[i];0<r.width&&0<r.height&&n++}n===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function k1(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function S1(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Uc(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return S1(t,a,e)}function qx(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var a=getComputedStyle(e);return S1(t,a,e)}function Gx(e){return e.documentElement.clientHeight}function Ix(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Px(e,t,a,n,i,r,l,o,s){var u=t.nodeType===9?t:t.ownerDocument;try{var c=u.startViewTransition({update:function(){var p=u.defaultView,h=p.navigation&&p.navigation.transition,y=u.fonts.status;n();var x=[];if(y==="loaded"&&(Gx(u),u.fonts.status==="loading"&&x.push(u.fonts.ready)),y=x.length,e!==null)for(var C=e.suspenseyImages,g=0,m=0;m<C.length;m++){var f=C[m];if(!f.complete){var b=f.getBoundingClientRect();if(0<b.bottom&&0<b.right&&b.top<p.innerHeight&&b.left<p.innerWidth){if(g+=_1(f),g>ko){x.length=y;break}f=new Promise(Ix.bind(f)),x.push(f)}}}if(0<x.length)return p=Promise.race([Promise.all(x),new Promise(function(w){return setTimeout(w,500)})]).then(i,i),(h?Promise.allSettled([h.finished,p]):p).then(r,r);if(i(),h)return h.finished.then(r,r);r()},types:a});u.__reactViewTransition=c;var d=[];return c.ready.then(function(){for(var p=u.documentElement.getAnimations({subtree:!0}),h=0;h<p.length;h++){var y=p[h],x=y.effect,C=x.pseudoElement;if(C!=null&&C.startsWith("::view-transition")){d.push(y),y=x.getKeyframes();for(var g=C=void 0,m=!0,f=0;f<y.length;f++){var b=y[f],w=b.width;if(C===void 0)C=w;else if(C!==w){m=!1;break}if(w=b.height,g===void 0)g=w;else if(g!==w){m=!1;break}delete b.width,delete b.height,b.transform==="none"&&delete b.transform}m&&C!==void 0&&g!==void 0&&(x.setKeyframes(y),m=getComputedStyle(x.target,x.pseudoElement),m.width!==C||m.height!==g)&&(m=y[0],m.width=C,m.height=g,m=y[y.length-1],m.width=C,m.height=g,x.setKeyframes(y))}}l()},function(p){u.__reactViewTransition===c&&(u.__reactViewTransition=null);try{if(typeof p=="object"&&p!==null)switch(p.name){case"InvalidStateError":(p.message==="View transition was skipped because document visibility state is hidden."||p.message==="Skipping view transition because document visibility state has become hidden."||p.message==="Skipping view transition because viewport size changed."||p.message==="Transition was aborted because of invalid state")&&(p=null)}p!==null&&s(p)}finally{n(),i(),l()}}),c.finished.finally(function(){for(var p=0;p<d.length;p++)d[p].cancel();u.__reactViewTransition===c&&(u.__reactViewTransition=null),o()}),c}catch{return n(),i(),l(),null}}function In(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}In.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:je({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};In.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),n=[],i=0;i<a.length;i++){var r=a[i].effect;r!==null&&r.target===e&&r.pseudoElement===t&&n.push(a[i])}return n};In.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function C1(e){return{name:e,group:new In("group",e),imagePair:new In("image-pair",e),old:new In("old",e),new:new In("new",e)}}function Jt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Jt.prototype.addEventListener=function(e,t,a){var n=null,i=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(E1(r,e,t,a)===-1){var l=this,o=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(o=function(s){l.removeEventListener(e,t,a),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),n!==null&&(i=l.removeEventListener.bind(l,e,t,a),n.addEventListener("abort",i,{once:!0}),i=n.removeEventListener.bind(n,"abort",i)),n=$i(a),r.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:o,cleanup:i}),Ht(this._fragmentFiber.child,!1,Yx,e,o,n)}this._eventListeners=r}};function Yx(e,t,a,n){return lt(e).addEventListener(t,a,n),!1}Jt.prototype.removeEventListener=function(e,t,a){var n=this._eventListeners;if(n!==null&&(t=E1(n,e,t,a),t!==-1)){var i=n[t];a=i.attachedListener;var r=i.cleanup;i=$i(i.optionsOrUseCapture),Ht(this._fragmentFiber.child,!1,Qx,e,a,i),n.splice(t,1),r!==null&&r()}};function Qx(e,t,a,n){return lt(e).removeEventListener(t,a,n),!1}function $i(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Nf(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function E1(e,t,a,n){if(e.length===0)return-1;n=Nf(n);for(var i=0;i<e.length;i++){var r=e[i];if(r.type===t&&r.listener===a&&Nf(r.optionsOrUseCapture)===n)return i}return-1}Jt.prototype.dispatchEvent=function(e){var t=ii(this._fragmentFiber);if(t===null)return!0;t=lt(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var n=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var i=0;i<a.length;i++){var r=a[i];n.addEventListener(r.type,r.attachedListener,$i(r.optionsOrUseCapture))}if(t.appendChild(n),e=n.dispatchEvent(e),a)for(i=0;i<a.length;i++)r=a[i],n.removeEventListener(r.type,r.attachedListener,$i(r.optionsOrUseCapture));return t.removeChild(n),e}return t.dispatchEvent(e)};Jt.prototype.focus=function(e){Ht(this._fragmentFiber.child,!0,A1,e,void 0,void 0)};function A1(e,t){return e.tag===6?!1:(e=lt(e),ry(e,t))}Jt.prototype.focusLast=function(e){var t=[];Ht(this._fragmentFiber.child,!0,Hd,t,void 0,void 0);for(var a=t.length-1;0<=a&&!A1(t[a],e);a--);};function Hd(e,t){return t.push(e),!1}Jt.prototype.blur=function(){var e=ii(this._fragmentFiber);e!==null&&(e=lt(e),e=sl(e).activeElement,e!==null&&Ht(this._fragmentFiber.child,!1,Xx,e,void 0,void 0))};function Xx(e,t){return e.tag===6?!1:(e=lt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Jt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Ht(this._fragmentFiber.child,!1,Zx,e,void 0,void 0)};function Zx(e,t){return e.tag===6||(e=lt(e),t.observe(e)),!1}Jt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Ht(this._fragmentFiber.child,!1,Kx,e,void 0,void 0);for(var a=t=0;a<ha.length;a++){var n=ha[a];n.fragmentInstance===this&&n.observer===e?e.unobserve(n.instance):ha[t++]=n}ha.length=t}};function Kx(e,t){return e.tag===6||(e=lt(e),t.unobserve(e)),!1}var ha=[],Ru=!1;function Jx(e,t,a){ha.push({fragmentInstance:e,observer:t,instance:a}),Ru||(Ru=!0,ly(function(){Ru=!1;var n=ha;ha=[];for(var i=0;i<n.length;i++){var r=n[i];r.observer.unobserve(r.instance)}}))}Jt.prototype.getClientRects=function(){var e=[];return Ht(this._fragmentFiber.child,!1,Wx,e,void 0,void 0),e};function Wx(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=lt(e),t.push.apply(t,e.getClientRects());return!1}Jt.prototype.getRootNode=function(e){var t=ii(this._fragmentFiber);return t===null?this:lt(t).getRootNode(e)};Jt.prototype.compareDocumentPosition=function(e){var t=ii(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];Ht(this._fragmentFiber.child,!1,Hd,a,void 0,void 0);var n=lt(t);if(a.length===0){if(a=n,rh(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var i=n=a.compareDocumentPosition(e);return a===e?i=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=Xf(t)[1],a===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=lt(a).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=lt(a[0]),i=lt(a[a.length-1]);var r=rh(this._fragmentFiber)?t.parentElement:n;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var l=t.compareDocumentPosition(e),o=i.compareDocumentPosition(e),s=l&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=n&&r&&l&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=n&&t===e||r&&i===e||s||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&t===e||!r&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:l,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||$x(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function $x(e,t,a,n,i){var r=Gn(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){a=!0;break e}r=r.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=i.ownerDocument,i===r||i===r.documentElement||i===r.body;e:{for(r=t,t=ii(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===a)&&(t=_u(a,r,lh),t===null?t=!1:(Ht(t,!0,M0,r,a),r=Si,Si=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===n)&&(t=_u(n,r,lh),t===null?t=!1:(Ht(t,!0,D0,r,n),r=Si,Ou=Si=null,t=r!==null)),t):!1}function Tf(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Jt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(A(566));var t=[];Ht(this._fragmentFiber.child,!1,Hd,t,void 0,void 0);var a=e!==!1;if(t.length===0){var n=Xf(this._fragmentFiber);if(n=a?n[1]||n[0]||ii(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){e=lt(n),Tf(e,a);return}if(n=lt(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(e);return}n.scrollIntoView(e)}}for(n=a?t.length-1:0;n!==(a?-1:t.length);){var i=t[n];i.tag===6?(i=lt(i),Tf(i,a)):lt(i).scrollIntoView(e),n+=a?-1:1}};function ey(e,t){return e=lt(e),N1(e,t),!1}function N1(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function T1(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];e.addEventListener(i.type,i.attachedListener,$i(i.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(r){for(var l=0,o=0;o<ha.length;o++){var s=ha[o];(s.fragmentInstance!==t||s.observer!==r||s.instance!==e)&&(ha[l++]=s)}ha.length=l,r.observe(e)}),N1(e,t))}function ty(e,t){var a=t._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];e.removeEventListener(i.type,i.attachedListener,$i(i.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(r){typeof r.rootMargin=="string"?Jx(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function jc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":jc(a),ts(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function ay(e,t,a,n){for(;e.nodeType===1;){var i=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[vl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=oa(e.nextSibling),e===null)break}return null}function ny(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=oa(e.nextSibling),e===null))return null;return e}function M1(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=oa(e.nextSibling),e===null))return null;return e}function Fc(e){return e.data==="$?"||e.data==="$~"}function Ud(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function iy(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function oa(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Vc=null;function Mf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return oa(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function ry(e,t){function a(){n=!0}if(e.ownerDocument.activeElement===e)return!0;var n=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return n}function ly(e){Cf(function(){Cf(function(t){return e(t)})})}function D1(e,t,a){switch(t=sl(a),e){case"html":if(e=t.documentElement,!e)throw Error(A(452));return e;case"head":if(e=t.head,!e)throw Error(A(453));return e;case"body":if(e=t.body,!e)throw Error(A(454));return e;default:throw Error(A(451))}}function z1(e,t,a){for(var n in a){var i=a[n];a.hasOwnProperty(n)&&i!=null&&Re(e,t,n,null,_x,i)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ma&&(e.onclick=null),ts(e)}function Bu(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ts(e)}var sa=new Map,zf=new Set;function ul(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var en=Ae.d;Ae.d={f:oy,r:sy,D:uy,C:cy,L:dy,m:py,X:fy,S:hy,M:gy};function oy(){var e=en.f(),t=gs();return e||t}function sy(e){var t=rr(e);t!==null&&t.tag===5&&t.type==="form"?gm(t):en.r(e)}var ur=typeof document>"u"?null:document;function R1(e,t,a){var n=ur;if(n&&typeof t=="string"&&t){var i=ia(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),zf.has(i)||(zf.add(i),e={rel:e,crossOrigin:a,href:t},n.querySelector(i)===null&&(t=n.createElement("link"),yt(t,"link",e),ht(t),n.head.appendChild(t)))}}function uy(e){en.D(e),R1("dns-prefetch",e,null)}function cy(e,t){en.C(e,t),R1("preconnect",e,t)}function dy(e,t,a){en.L(e,t,a);var n=ur;if(n&&e&&t){var i='link[rel="preload"][as="'+ia(t)+'"]';t==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+ia(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+ia(a.imageSizes)+'"]')):i+='[href="'+ia(e)+'"]';var r=i;switch(t){case"style":r=er(e);break;case"script":r=cr(e)}if(!(sa.has(r)||(e=je({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),sa.set(r,e),n.querySelector(i)!==null||t==="style"&&n.querySelector(Sl(r))||t==="script"&&n.querySelector(Cl(r))))){var l=n.createElement("link");yt(l,"link",e),t==="style"&&(l[Mo]=!0,l.onload=l.onerror=function(){og(l)}),ht(l),n.head.appendChild(l)}}}function py(e,t){en.m(e,t);var a=ur;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+ia(n)+'"][href="'+ia(e)+'"]',r=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=cr(e)}if(!sa.has(r)&&(e=je({rel:"modulepreload",href:e},t),sa.set(r,e),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Cl(r)))return}n=a.createElement("link"),yt(n,"link",e),ht(n),a.head.appendChild(n)}}}function hy(e,t,a){en.S(e,t,a);var n=ur;if(n&&e){var i=_i(n).hoistableStyles,r=er(e);t=t||"default";var l=i.get(r);if(!l){var o={loading:0,preload:null};if(l=n.querySelector(Sl(r)))o.loading=5;else{e=je({rel:"stylesheet",href:e,"data-precedence":t},a),(a=sa.get(r))&&jd(e,a);var s=l=n.createElement("link");ht(s),yt(s,"link",e),s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),s.addEventListener("load",function(){o.loading|=1}),s.addEventListener("error",function(){o.loading|=2}),o.loading|=4,yo(l,t,n)}l={type:"stylesheet",instance:l,count:1,state:o},i.set(r,l)}}}function fy(e,t){en.X(e,t);var a=ur;if(a&&e){var n=_i(a).hoistableScripts,i=cr(e),r=n.get(i);r||(r=a.querySelector(Cl(i)),r||(e=je({src:e,async:!0},t),(t=sa.get(i))&&Fd(e,t),r=a.createElement("script"),ht(r),yt(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(i,r))}}function gy(e,t){en.M(e,t);var a=ur;if(a&&e){var n=_i(a).hoistableScripts,i=cr(e),r=n.get(i);r||(r=a.querySelector(Cl(i)),r||(e=je({src:e,async:!0,type:"module"},t),(t=sa.get(i))&&Fd(e,t),r=a.createElement("script"),ht(r),yt(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(i,r))}}function Rf(e,t,a,n){var i=(i=mn.current)?ul(i):null;if(!i)throw Error(A(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=er(a.href),t=_i(i).hoistableStyles,n=t.get(a),n||(n={type:"style",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=er(a.href);var r=_i(i).hoistableStyles,l=r.get(e);if(l||(i=i.ownerDocument||i,l={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,l),(r=i.querySelector(Sl(e)))?r._p||(l.instance=r,l.state.loading=5):(r=sa.get(e),r||(r={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},sa.set(e,r)),my(i,e,r,l.state))),t&&n===null)throw Error(A(528,""));return l}if(t&&n!==null)throw Error(A(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=cr(a),t=_i(i).hoistableScripts,n=t.get(a),n||(n={type:"script",instance:null,count:0,state:null},t.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(A(444,e))}}function er(e){return'href="'+ia(e)+'"'}function Sl(e){return'link[rel="stylesheet"]['+e+"]"}function B1(e){return je({},e,{"data-precedence":e.precedence,precedence:null})}function my(e,t,a,n){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Mo]!==!0){n.loading=1;return}}else t=e.createElement("link"),t[Mo]=!0,t.onload=t.onerror=og.bind(null,t),yt(t,"link",a),ht(t),e.head.appendChild(t);n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2})}function cr(e){return'[src="'+ia(e)+'"]'}function Cl(e){return"script[async]"+e}function Bf(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+ia(a.href)+'"]');if(n)return t.instance=n,ht(n),n;var i=je({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),ht(n),yt(n,"style",i),yo(n,a.precedence,e),t.instance=n;case"stylesheet":i=er(a.href);var r=e.querySelector(Sl(i));if(r)return t.state.loading|=4,t.instance=r,ht(r),r;n=B1(a),(i=sa.get(i))&&jd(n,i),r=(e.ownerDocument||e).createElement("link"),ht(r);var l=r;return l._p=new Promise(function(o,s){l.onload=o,l.onerror=s}),yt(r,"link",n),t.state.loading|=4,yo(r,a.precedence,e),t.instance=r;case"script":return r=cr(a.src),(i=e.querySelector(Cl(r)))?(t.instance=i,ht(i),i):(n=a,(i=sa.get(r))&&(n=je({},a),Fd(n,i)),e=e.ownerDocument||e,i=e.createElement("script"),ht(i),yt(i,"link",n),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(A(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,yo(n,a.precedence,e));return t.instance}function yo(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,r=i,l=0;l<n.length;l++){var o=n[l];if(o.dataset.precedence===t)r=o;else if(r!==i)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function jd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Fd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var wo=null;function Of(e,t,a){if(wo===null){var n=new Map,i=wo=new Map;i.set(a,n)}else i=wo,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),i=0;i<a.length;i++){var r=a[i];if(!(r[vl]||r[mt]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var l=r.getAttribute(t)||"";l=e+l;var o=n.get(l);o?o.push(r):n.set(l,[r])}}return n}function qc(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function vy(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function _f(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function O1(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function _1(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Lf(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=_1(t),e.suspenseyImages.push(t)),e=yy.bind(e),t.decode().then(e,e))}function by(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=er(n.href),r=t.querySelector(Sl(i));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=cl.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=r,ht(r);return}r=t.ownerDocument||t,n=B1(n),(i=sa.get(i))&&jd(n,i),r=r.createElement("link"),ht(r);var l=r;l._p=new Promise(function(o,s){l.onload=o,l.onerror=s}),yt(r,"link",n),a.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=cl.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var ko=0;function xy(e,t){return e.stylesheets&&e.count===0&&So(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&So(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&ko===0&&(ko=62500*Hx());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&So(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>ko?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function L1(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)So(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function cl(){this.count--,L1(this)}function yy(){this.imgCount--,L1(this)}var Wo=null;function So(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Wo=new Map,t.forEach(wy,e),Wo=null,cl.call(e))}function wy(e,t){if(!(t.state.loading&4)){var a=Wo.get(e);if(a)var n=a.get(null);else{a=new Map,Wo.set(e,a);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var l=i[r];(l.nodeName==="LINK"||l.getAttribute("media")!=="not all")&&(a.set(l.dataset.precedence,l),n=l)}n&&a.set(null,n)}i=t.instance,l=i.getAttribute("data-precedence"),r=a.get(l)||n,r===n&&a.set(null,i),a.set(l,i),this.count++,n=cl.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),r?r.parentNode.insertBefore(i,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var tr={$$typeof:Ta,Provider:null,Consumer:null,_currentValue:Pn,_currentValue2:Pn,_threadCount:0};function ky(e,t,a,n,i,r,l,o,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ou(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ou(0),this.hiddenUpdates=ou(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=l,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function H1(e,t,a,n,i,r,l,o,s,u,c,d){return e=new ky(e,t,a,l,s,u,c,d,o),t=1,r===!0&&(t|=24),r=_t(3,null,null,t),e.current=r,r.stateNode=e,t=ld(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:n,isDehydrated:a,cache:t},ud(r),e}function U1(e){return e?(e=zi,e):zi}function j1(e,t,a,n,i,r){i=U1(i),n.context===null?n.context=i:n.pendingContext=i,n=bn(t),n.payload={element:a},r=r===void 0?null:r,r!==null&&(n.callback=r),a=xn(e,n,t),a!==null&&(Lt(a,e,t),qr(a,e,t))}function Hf(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Vd(e,t){Hf(e,t),(e=e.alternate)&&Hf(e,t)}function F1(e){if(e.tag===13||e.tag===31){var t=oi(e,67108864);t!==null&&Lt(t,e,67108864),Vd(e,67108864)}}function Uf(e){if(e.tag===13||e.tag===31){var t=Zt();t=Xc(t);var a=oi(e,t);a!==null&&Lt(a,e,t),Vd(e,t)}}var ar=!0;function Sy(e,t,a,n){var i=le.T;le.T=null;var r=Ae.p;try{Ae.p=2,qd(e,t,a,n)}finally{Ae.p=r,le.T=i}}function Cy(e,t,a,n){var i=le.T;le.T=null;var r=Ae.p;try{Ae.p=8,qd(e,t,a,n)}finally{Ae.p=r,le.T=i}}function qd(e,t,a,n){if(ar){var i=Gc(n);if(i===null)Du(e,t,n,$o,a),jf(e,n);else if(Ay(i,e,t,a,n))n.stopPropagation();else if(jf(e,n),t&4&&-1<Ey.indexOf(e)){for(;i!==null;){var r=rr(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var l=Fn(r.pendingLanes);if(l!==0){var o=r;for(o.pendingLanes|=2,o.entangledLanes|=2;l;){var s=1<<31-Xt(l);o.entanglements[1]|=s,l&=~s}La(r),(Ee&6)===0&&(Qo=Yt()+500,kl(0,!1))}}break;case 31:case 13:o=oi(r,2),o!==null&&Lt(o,r,2),gs(),Vd(r,2)}if(r=Gc(n),r===null&&Du(e,t,n,$o,a),r===i)break;i=r}i!==null&&n.stopPropagation()}else Du(e,t,n,null,a)}}function Gc(e){return e=Jc(e),Gd(e)}var $o=null;function Gd(e){if($o=null,e=Gn(e),e!==null){var t=hl(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=Pf(t),e!==null)return e;e=null}else if(a===31){if(e=Yf(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return $o=e,null}function V1(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(j0()){case Wf:return 2;case $f:return 8;case To:case F0:return 32;case eg:return 268435456;default:return 32}default:return 32}}var Ic=!1,Sn=null,Cn=null,En=null,dl=new Map,pl=new Map,un=[],Ey="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function jf(e,t){switch(e){case"focusin":case"focusout":Sn=null;break;case"dragenter":case"dragleave":Cn=null;break;case"mouseover":case"mouseout":En=null;break;case"pointerover":case"pointerout":dl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":pl.delete(t.pointerId)}}function zr(e,t,a,n,i,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:r,targetContainers:[i]},t!==null&&(t=rr(t),t!==null&&F1(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ay(e,t,a,n,i){switch(t){case"focusin":return Sn=zr(Sn,e,t,a,n,i),!0;case"dragenter":return Cn=zr(Cn,e,t,a,n,i),!0;case"mouseover":return En=zr(En,e,t,a,n,i),!0;case"pointerover":var r=i.pointerId;return dl.set(r,zr(dl.get(r)||null,e,t,a,n,i)),!0;case"gotpointercapture":return r=i.pointerId,pl.set(r,zr(pl.get(r)||null,e,t,a,n,i)),!0}return!1}function q1(e){var t=Gn(e.target);if(t!==null){var a=hl(t);if(a!==null){if(t=a.tag,t===13){if(t=Pf(a),t!==null){e.blockedOn=t,ch(e.priority,function(){Uf(a)});return}}else if(t===31){if(t=Yf(a),t!==null){e.blockedOn=t,ch(e.priority,function(){Uf(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Co(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Gc(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Qu=n,a.target.dispatchEvent(n),Qu=null}else return t=rr(a),t!==null&&F1(t),e.blockedOn=a,!1;t.shift()}return!0}function Ff(e,t,a){Co(e)&&a.delete(t)}function Ny(){Ic=!1,Sn!==null&&Co(Sn)&&(Sn=null),Cn!==null&&Co(Cn)&&(Cn=null),En!==null&&Co(En)&&(En=null),dl.forEach(Ff),pl.forEach(Ff)}function no(e,t){e.blockedOn===t&&(e.blockedOn=null,Ic||(Ic=!0,ot.unstable_scheduleCallback(ot.unstable_NormalPriority,Ny)))}var io=null;function Vf(e){io!==e&&(io=e,ot.unstable_scheduleCallback(ot.unstable_NormalPriority,function(){io===e&&(io=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],i=e[t+2];if(typeof n!="function"){if(Gd(n||a)===null)continue;break}var r=rr(a);r!==null&&(e.splice(t,3),t-=3,uc(r,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function nr(e){function t(s){return no(s,e)}Sn!==null&&no(Sn,e),Cn!==null&&no(Cn,e),En!==null&&no(En,e),dl.forEach(t),pl.forEach(t);for(var a=0;a<un.length;a++){var n=un[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<un.length&&(a=un[0],a.blockedOn===null);)q1(a),a.blockedOn===null&&un.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],r=a[n+1],l=i[Ut]||null;if(typeof r=="function")l||Vf(a);else if(l){var o=null;if(r&&r.hasAttribute("formAction")){if(i=r,l=r[Ut]||null)o=l.formAction;else if(Gd(i)!==null)continue}else o=l.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),Vf(a)}}}function G1(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(l){return i=l})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function Id(e){this._internalRoot=e}bs.prototype.render=Id.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(A(409));var a=t.current,n=Zt();j1(a,n,e,t,null,null)};bs.prototype.unmount=Id.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;j1(e.current,2,null,e,null,null),gs(),t[ir]=null}};function bs(e){this._internalRoot=e}bs.prototype.unstable_scheduleHydration=function(e){if(e){var t=lg();e={blockedOn:null,target:e,priority:t};for(var a=0;a<un.length&&t!==0&&t<un[a].priority;a++);un.splice(a,0,e),a===0&&q1(e)}};var qf=Gf.version;if(qf!=="19.3.1")throw Error(A(527,qf,"19.3.1"));Ae.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(A(188)):(e=Object.keys(e).join(","),Error(A(268,e)));return e=T0(t),e=e!==null?Qf(e):null,e=e===null?null:e.stateNode,e};var Ty={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:le,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Rr=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Rr.isDisabled&&Rr.supportsFiber))try{fl=Rr.inject(Ty),Qt=Rr}catch{}var Rr;xs.createRoot=function(e,t){if(!If(e))throw Error(A(299));var a=!1,n="",i=Sm,r=Cm,l=Em;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=H1(e,1,!1,null,null,a,n,null,i,r,l,G1),e[ir]=t.current,_d(e),new Id(t)};xs.hydrateRoot=function(e,t,a){if(!If(e))throw Error(A(299));var n=!1,i="",r=Sm,l=Cm,o=Em,s=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(l=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(s=a.formState)),t=H1(e,1,!0,t,a??null,n,i,s,r,l,o,G1),t.context=U1(null),a=t.current,n=Zt(),n=Xc(n),i=bn(n),i.callback=null,xn(a,i,n),a=n,t.current.lanes=a,ml(t,a),La(t),e[ir]=t.current,_d(e),new bs(t)};xs.version="19.3.1"});var Q1=wa((yw,Y1)=>{"use strict";function P1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(P1)}catch(e){console.error(e)}}P1(),Y1.exports=I1()});var Z1=wa(ys=>{"use strict";var My=Symbol.for("react.transitional.element"),Dy=Symbol.for("react.fragment");function X1(e,t,a){var n=null;if(a!==void 0&&(n=""+a),t.key!==void 0&&(n=""+t.key),"key"in t){a={};for(var i in t)i!=="key"&&(a[i]=t[i])}else a=t;return t=a.ref,{$$typeof:My,type:e,key:n,ref:t!==void 0?t:null,props:a}}ys.Fragment=Dy;ys.jsx=X1;ys.jsxs=X1});var Xe=wa((kw,K1)=>{"use strict";K1.exports=Z1()});var me=he(ct(),1),Pv=he(Q1(),1);var ye=he(ct(),1),Ha=he(ct(),1),N=he(Xe(),1),_n=he(ct(),1),P=he(Xe(),1),We=he(ct(),1),Z=he(Xe(),1),st=he(ct(),1),Y=he(Xe(),1),Ne=he(ct(),1),Le=he(Xe(),1),v=he(Xe(),1),sp=he(ct(),1),Sv=he(Xe(),1),Ts=he(ct(),1),Cv=he(Xe(),1),Ms=he(ct(),1),up=he(Xe(),1);function ma(e){let t=String(e??"").trim().toLowerCase();return t?t==="read_image"?"readImage":t==="read"||t==="read_file"?"read":t==="grep"||t==="glob"||t.endsWith("_inspect")?"search":t==="write"||t==="write_file"?"write":t==="edit"||t==="edit_file"||t==="apply_patch"?"edit":t==="bash"||t==="pwsh"||t==="exec_command"||t==="write_stdin"||t.startsWith("terminal_")?"commands":t==="run_code"?"code":t==="web_search"?"webSearch":t==="web_fetch"?"webFetch":t==="subagent"||t.startsWith("subagent_")?"subagents":t==="todo_write"||t==="create_goal"||t==="update_goal"||t==="get_goal"?"plan":t==="ask_user_question"||t==="request_user_input"?"questions":"tools":"tools"}function At(e,t=64){let a=e.replace(/\s+/g," ").trim();return a?a.length>t?`${a.slice(0,t-1)}\u2026`:a:""}function Pd(e){let t=e.trim().replace(/^\/Users\/[^/]+\//,"~/");if(t.length<=56)return t;let a=t.split("/").filter(Boolean);return a.length<=3?At(t,56):`\u2026/${a.slice(-3).join("/")}`}function Yd(e){let t=e.trim();try{let a=new URL(t),n=a.pathname&&a.pathname!=="/"?a.pathname:"";return At(`${a.host}${n}`,56)}catch{return At(t,56)}}function Jd(e){if(!e)return null;if(typeof e=="object"&&!Array.isArray(e))return e;if(typeof e=="string"){let t=e.trim();if(t.startsWith("{")&&t.endsWith("}"))try{let a=JSON.parse(t);if(a&&typeof a=="object"&&!Array.isArray(a))return a}catch{return null}}return null}function Wt(e,t){for(let a of t){let n=e[a];if(typeof n=="string"&&n.trim())return n.trim()}}function J1(e,t){for(let a of t){let n=e[a];if(typeof n=="string"&&n.trim())return n.replace(/\r\n/g,`
`)}}function zy(e){return e.replace(/\\n/g,`
`).replace(/\\r/g,"\r").replace(/\\t/g,"	").replace(/\\"/g,'"').replace(/\\\\/g,"\\")}function W1(e,t){let a=e.trim();if(a.startsWith("{"))for(let n of t){let r=new RegExp(`"${n}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)(?:"|$)`).exec(a);if(r&&r[1]){let l=zy(r[1]);if(l.trim())return l}}}function ks(e){let t=e.trim();return t.startsWith("{")&&(t.endsWith("}")||/"(?:code|description|script|source|command|file_path|path)"\s*:/.test(t))}function Ml(e){let t=typeof e.input=="string"?e.input:"",a=typeof e.summary=="string"?e.summary.trim():"",n=Jd(t),i=ks(a)?Jd(a):null,r=(typeof e.code=="string"&&e.code.trim()?e.code.replace(/\r\n/g,`
`):"")||(n?J1(n,["code","script","source"])??"":"")||(i?J1(i,["code","script","source"])??"":"");!r&&t.trim().startsWith("{")&&(r=W1(t,["code","script","source"])??""),!r&&t.trim()&&!ks(t)&&(r=t.replace(/\r\n/g,`
`));let l=(n?Wt(n,["description","title","label","summary"])??"":"")||(i?Wt(i,["description","title","label","summary"])??"":"");if(!l&&a&&!ks(a)&&(l=a),!l&&t.trim().startsWith("{")){let o=W1(t,["description","title","label","summary"]);o&&(l=o.trim())}return{description:l.trim(),code:r,rawInput:t}}function On(e,t){if(t==null)return;let a=ma(e),n=Jd(t);if(n){if(a==="read"||a==="readImage"||a==="write"||a==="edit"){let r=Wt(n,["file_path","filePath","path","target_file","filename","file"]);if(r)return Pd(r)}if(a==="search"){let r=Wt(n,["pattern","query","glob","path","dir","directory"]);if(r)return At(r)}if(a==="commands"){let r=Wt(n,["command","cmd","script","chars","input"]);if(r)return At(r)}if(a==="code"){let r=Wt(n,["description","title","label","summary"]);if(r)return At(r);let l=Wt(n,["code","script","source"]);if(l){let o=l.split(`
`).map(s=>s.trim()).find(s=>s&&!s.startsWith("#")&&!s.startsWith("//")&&!s.startsWith("/*"));if(o)return At(o)}}if(a==="webSearch"){let r=Wt(n,["query","q","search_term"]);if(r)return At(r)}if(a==="webFetch"){let r=Wt(n,["url","uri","href"]);if(r)return Yd(r)}if(a==="subagents"){let r=Wt(n,["description","task","title","name","prompt"]);if(r)return At(r)}if(a==="plan"){let r=Wt(n,["title","goal","summary","description"]);if(r)return At(r)}if(a==="questions"){let r=Wt(n,["question","title","header","prompt"]);if(r)return At(r)}let i=Wt(n,["file_path","filePath","path","query","pattern","command","cmd","url","description","title","name","summary"]);return i?i.startsWith("http://")||i.startsWith("https://")?Yd(i):i.includes("/")&&!i.includes(" ")?Pd(i):At(i):void 0}if(typeof t=="string"){let i=t.trim();if(!i)return;if(a==="code"&&ks(i)){let r=Ml({name:e,input:i});if(r.description)return At(r.description);if(r.code){let l=r.code.split(`
`).map(o=>o.trim()).find(o=>o&&!o.startsWith("#")&&!o.startsWith("//")&&!o.startsWith("/*"));if(l)return At(l)}return}return(a==="read"||a==="readImage"||a==="write"||a==="edit")&&i.includes("/")&&!i.includes(" ")?Pd(i):a==="webFetch"&&(i.startsWith("http://")||i.startsWith("https://"))?Yd(i):At(i)}}var Ry={read:"\u5DF2\u8BFB\u53D6\u6587\u4EF6",readImage:"\u5DF2\u8BFB\u53D6\u56FE\u7247",write:"\u5DF2\u5199\u5165\u6587\u4EF6",search:"\u5DF2\u641C\u7D22\u4EE3\u7801",edit:"\u4FEE\u6539\u4E86\u6587\u4EF6",commands:"\u6267\u884C\u4E86\u547D\u4EE4",code:"\u8FD0\u884C\u4E86\u4EE3\u7801",webSearch:"\u641C\u7D22\u4E86\u7F51\u9875",webFetch:"\u83B7\u53D6\u4E86\u7F51\u9875",subagents:"\u534F\u8C03\u4E86\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u4E86\u8BA1\u5212",questions:"\u5B8C\u6210\u4E86\u63D0\u95EE",tools:"\u8C03\u7528\u4E86\u5DE5\u5177",context:"\u5DF2\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u5DF2\u5B8C\u6210\u5206\u6790"},By={read:"Read files",readImage:"Read images",write:"Wrote files",search:"Searched code",edit:"Edited files",commands:"Ran commands",code:"Ran code",webSearch:"Searched the web",webFetch:"Fetched web pages",subagents:"Coordinated subagents",plan:"Updated plan",questions:"Asked questions",tools:"Used tools",context:"Loaded context",thinking:"Finished analyzing"};function El(e){return e&&e.charAt(0).toLowerCase()+e.slice(1)}function lv(e,t="zh"){let a=t==="en";if(!e||e.length===0)return a?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let n=[];for(let d of e)if(typeof d=="string")d.trim()&&n.push(d);else if(d&&typeof d=="object"){if(Array.isArray(d.subCalls)&&d.subCalls.length>0)for(let p of d.subCalls)p&&typeof p.name=="string"&&p.name.trim()&&n.push(p.name);typeof d.name=="string"&&d.name.trim()&&n.push(d.name)}if(n.length===0)return a?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let i=new Map,r=new Map;n.forEach((d,p)=>{let h=ma(d);i.set(h,(i.get(h)??0)+1),r.has(h)||r.set(h,p)});let l=[...i.keys()].sort((d,p)=>{let h=(i.get(p)??0)-(i.get(d)??0);return h!==0?h:(r.get(d)??0)-(r.get(p)??0)}),o=l.slice(0,3),s=l.length>3;if(a){let d=o.map(p=>By[p]);return d.length===1?d[0]:d.length===2?`${d[0]} and ${El(d[1])}`:s?`${d[0]}, ${El(d[1])}, ${El(d[2])}, etc.`:`${d[0]}, ${El(d[1])}, and ${El(d[2])}`}let u=o.map(d=>Ry[d]);if(u.length===1)return u[0];if(u.length===2)return u[0].startsWith("\u5DF2")&&u[1].startsWith("\u5DF2")?`${u[0]}\u548C${u[1].slice(1)}`:`${u[0]}\u3001${u[1]}`;let c=u.join("\u3001");return s?`${c}\u7B49`:c}var Oy={read:"\u51C6\u5907\u8BFB\u53D6\u6587\u4EF6",readImage:"\u51C6\u5907\u8BFB\u53D6\u56FE\u7247",search:"\u51C6\u5907\u641C\u7D22\u4EE3\u7801",write:"\u51C6\u5907\u5199\u5165\u6587\u4EF6",edit:"\u51C6\u5907\u4FEE\u6539\u6587\u4EF6",commands:"\u51C6\u5907\u6267\u884C\u547D\u4EE4",code:"\u51C6\u5907\u8FD0\u884C\u4EE3\u7801",webSearch:"\u51C6\u5907\u8054\u7F51\u641C\u7D22",webFetch:"\u51C6\u5907\u83B7\u53D6\u7F51\u9875",subagents:"\u51C6\u5907\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u51C6\u5907\u66F4\u65B0\u8BA1\u5212",questions:"\u51C6\u5907\u63D0\u95EE",tools:"\u51C6\u5907\u8C03\u7528\u5DE5\u5177",context:"\u51C6\u5907\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u51C6\u5907\u601D\u8003"},_y={read:"Preparing to read files",readImage:"Preparing to read images",search:"Preparing to search code",write:"Preparing to write files",edit:"Preparing to edit files",commands:"Preparing to run command",code:"Preparing to run code",webSearch:"Preparing web search",webFetch:"Preparing to fetch page",subagents:"Preparing subagents",plan:"Preparing plan",questions:"Preparing question",tools:"Preparing tool call",context:"Preparing context",thinking:"Preparing to think"},Ly={read:"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6",readImage:"\u6B63\u5728\u8BFB\u53D6\u56FE\u7247",search:"\u6B63\u5728\u641C\u7D22\u4EE3\u7801",write:"\u6B63\u5728\u5199\u5165\u6587\u4EF6",edit:"\u6B63\u5728\u4FEE\u6539\u6587\u4EF6",commands:"\u6B63\u5728\u6267\u884C\u547D\u4EE4",code:"\u6B63\u5728\u8FD0\u884C\u4EE3\u7801",webSearch:"\u6B63\u5728\u8054\u7F51\u641C\u7D22",webFetch:"\u6B63\u5728\u83B7\u53D6\u7F51\u9875",subagents:"\u6B63\u5728\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u6B63\u5728\u66F4\u65B0\u8BA1\u5212",questions:"\u6B63\u5728\u7B49\u5F85\u56DE\u7B54",tools:"\u6B63\u5728\u8C03\u7528\u5DE5\u5177",context:"\u6B63\u5728\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u601D\u8003\u4E2D"},Hy={read:"Reading files",readImage:"Reading image",search:"Searching code",write:"Writing files",edit:"Editing files",commands:"Running command",code:"Running code",webSearch:"Searching web",webFetch:"Fetching page",subagents:"Coordinating subagents",plan:"Updating plan",questions:"Waiting for answer",tools:"Running tool",context:"Loading context",thinking:"Thinking"};function Bn(e,t,a=!1,n,i="zh"){let r=i==="en",l=t?At(t,64):"";if(a){let s=r?_y[e]:Oy[e];return l?`${s} \xB7 ${l}`:s}if(e==="thinking"){if(n&&n.length>0){let s=lv(n,i);return r?`${s}, thinking next step`:`${s}\uFF0C\u601D\u8003\u4E0B\u4E00\u6B65`}return r?"Thinking":"\u601D\u8003\u4E2D"}let o=r?Hy[e]:Ly[e];return l?`${o} \xB7 ${l}`:o}var Uy={read:"\u8BFB\u53D6\u6587\u4EF6",readImage:"\u8BFB\u53D6\u56FE\u7247",search:"\u641C\u7D22\u4EE3\u7801",write:"\u5199\u5165\u6587\u4EF6",edit:"\u4FEE\u6539\u6587\u4EF6",commands:"\u6267\u884C\u547D\u4EE4",code:"\u8FD0\u884C\u4EE3\u7801",webSearch:"\u8054\u7F51\u641C\u7D22",webFetch:"\u83B7\u53D6\u7F51\u9875",subagents:"\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u8BA1\u5212",questions:"\u53D1\u8D77\u63D0\u95EE",tools:"\u8C03\u7528\u5DE5\u5177",context:"\u4E0A\u4E0B\u6587\u6CE8\u5165",thinking:"\u601D\u8003"},jy={read:"Read file",readImage:"Read image",search:"Search code",write:"Write file",edit:"Edit file",commands:"Run command",code:"Run code",webSearch:"Web search",webFetch:"Fetch page",subagents:"Subagent",plan:"Update plan",questions:"Ask user",tools:"Tool call",context:"Context injection",thinking:"Thinking"};function Wd(e,t="zh"){let a=ma(e);return a==="tools"&&e.trim()?e.trim():t==="en"?jy[a]:Uy[a]}function Fy(e,t="zh"){if(e==null||!Number.isFinite(e)||e<0)return"";let a=t==="en";if(e<1e3)return a?"<1s":"\u4E0D\u5230 1 \u79D2";let n=Math.max(1,Math.round(e/1e3));if(n<60)return a?`${n}s`:`${n} \u79D2`;let i=Math.floor(n/60),r=n%60;return a?r>0?`${i}m ${r}s`:`${i}m`:r>0?`${i} \u5206 ${r} \u79D2`:`${i} \u5206`}function Vy(e){let t=e.locale??"zh",a=t==="en";if(e.error)return a?"Failed":"\u5904\u7406\u5931\u8D25";let n=Fy(e.durationMs,t);return n?a?`Completed in ${n}`:n.startsWith("\u4E0D\u5230")?`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6${n}`:`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6 ${n}`:a?"Completed":"\u5DF2\u5B8C\u6210"}function qy(e){return e.trim().replace(/^\/Users\/[^/]+\//,"~/")}function Gy(e){let t=[],a=new Set,n=/(?:~\/|\/[^\s"'`<>()[\],;:]+\/)?(?:AGENTS|CLAUDE)\.md\b/gi,i;for(;(i=n.exec(e))!==null;){let r=qy(i[0]);a.has(r)||(a.add(r),t.push(r))}return t}function Qd(e,t,a){let n=e.trim();if(!n)return null;let i=(a??"").toLowerCase();if(i==="runtime-context")return{id:`ctx-${t}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:n};if(i==="skill-catalog"||i==="available_skills"||i==="skills")return{id:`ctx-${t}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:n};if(i==="time-context")return{id:`ctx-${t}-time-context`,label:"time-context",tags:["time-context"],content:n};let r=Gy(n);if(r.length>0)return{id:`ctx-${t}-agents`,label:r.join(", "),tags:r,content:n};let l=n.toLowerCase();if(l.includes("runtime-context")||l.includes("runtime context")||l.includes("working directory")&&(l.includes("platform")||l.includes("shell")||l.includes("os"))||l.includes("operating system")&&l.includes("workspace"))return{id:`ctx-${t}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:n};if(l.includes("skill-catalog")||l.includes("available skills")||l.includes("skill.md"))return{id:`ctx-${t}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:n};if(l.includes("time-context")||/\b(?:current\s+(?:date|time)|today'?s\s+date|local\s+time)\b/i.test(n))return{id:`ctx-${t}-time-context`,label:"time-context",tags:["time-context"],content:n};let o=a?a.trim():"system-reminder";return{id:`ctx-${t}-${o.replace(/[^a-z0-9_-]/gi,"").toLowerCase()||"context"}`,label:o,content:n}}function Ss(e){let t=String(e??"");if(!t)return[];let a=[],n=0,i=/<(runtime-context|skill-catalog|time-context|available_skills)\b[^>]*>([\s\S]*?)<\/\1>/gi,r=/<(system-reminder|skill_content)\b([^>]*)>([\s\S]*?)(?:<\/\1>|$)/gi,l;for(;(l=r.exec(t))!==null;){let o=l[1].toLowerCase(),s=l[2]??"",u=(l[3]??"").trim();if(!u)continue;if(o==="skill_content"){let y=/\bname\s*=\s*["']([^"']+)["']/i.exec(s)?.[1]?.trim()||"skill-content";a.push({id:`ctx-${n++}-skill`,label:y,tags:[y],content:u});continue}let c=!1;i.lastIndex=0;let d,p=[];for(;(d=i.exec(u))!==null;){c=!0,p.push([d.index,d.index+d[0].length]);let h=Qd(d[2],n++,d[1]);h&&a.push(h)}if(c){let h="",y=0;for(let[C,g]of p)h+=u.slice(y,C),y=g;h+=u.slice(y);let x=Qd(h,n++);x&&a.push(x)}else{let h=Qd(u,n++);h&&a.push(h)}}return a}function Iy(e,t,a=500){let[n,i]=(0,Ha.useState)(e),r=(0,Ha.useRef)(Date.now()),l=(0,Ha.useRef)(e),o=(0,Ha.useRef)(null);return l.current=e,(0,Ha.useEffect)(()=>{let s=()=>{o.current!==null&&(clearTimeout(o.current),o.current=null)};if(!t||a<=0){s(),n!==e&&(r.current=Date.now(),i(e));return}if(e===n){s();return}if(!n){s(),r.current=Date.now(),i(e);return}let u=Date.now()-r.current;if(u>=a){s(),r.current=Date.now(),i(e);return}s();let c=Math.max(16,a-u);return o.current=setTimeout(()=>{o.current=null,r.current=Date.now(),i(l.current)},c),s},[e,t,a,n]),t?n:e}function Nl({active:e=!1,children:t,className:a,as:n="span"}){return Ha.default.createElement(n,{className:a?`dui-shimmer ${a}`:"dui-shimmer","data-active":e?"true":"false"},t)}function pr({size:e=14,className:t}){let a=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,N.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dui-spinner ${t}`:"dui-spinner","aria-hidden":"true",focusable:"false",children:a.map((n,i)=>(0,N.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.25,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${n} 8 8)`},n))})}function Py({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})}function Yy({size:e=13,className:t}){return(0,N.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,N.jsxs)("g",{transform:"rotate(180 8 8)",children:[(0,N.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})})}function $d({size:e=12,className:t}){return(0,N.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,N.jsx)("path",{d:"M12.5 2.5H3.5C2.94772 2.5 2.5 2.94772 2.5 3.5V12.5C2.5 13.0523 2.94772 13.5 3.5 13.5H12.5C13.0523 13.5 13.5 13.0523 13.5 12.5V3.5C13.5 2.94772 13.0523 2.5 12.5 2.5Z",fill:"currentColor"})})}function Qy({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:5,y:1.5,width:6,height:9,rx:3}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.35 8.675C3.075 11.3 5.2 13.125 8 13.125C10.8 13.125 12.925 11.3 13.65 8.675M8 13.125V15"})]})}function rp({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.5 2.5L13.5 13.5",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M13.5 2.5L2.5 13.5",stroke:"currentColor"})]})}function gr({size:e=12,className:t}){return(0,N.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.25 8.5L5.49732 11.7473C5.90519 12.1552 6.57263 12.1344 6.95426 11.7018L13.75 4",stroke:"currentColor"})})}function Xd({size:e=12,className:t}){return(0,N.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6 12L9.29289 8.70711C9.68342 8.31658 9.68342 7.68342 9.29289 7.29289L6 4",stroke:"currentColor"})})}function hr({size:e=12,className:t}){return(0,N.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6",stroke:"currentColor"})})}function Tl({size:e=14,className:t}){return(0,N.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12 10L8.70711 6.70711C8.31658 6.31658 7.68342 6.31658 7.29289 6.70711L4 10",stroke:"currentColor"})})}function ov({size:e=13,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 2V14",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 8H14",stroke:"currentColor"})]})}function Xy({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:6.5,stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4V8.5L11 10",stroke:"currentColor"})]})}function Zy({size:e=13,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.28149 3.88831H14.7187",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.41602 3.88833V2.47962C5.41602 2.29282 5.52492 2.11366 5.71876 1.98157C5.9126 1.84948 6.17551 1.77527 6.44964 1.77527H9.55053C9.82466 1.77527 10.0876 1.84948 10.2814 1.98157C10.4753 2.11366 10.5842 2.29282 10.5842 2.47962V3.88833",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.57349 3.88831L3.19366 13.2943C3.21937 13.5502 3.33952 13.7872 3.53065 13.9593C3.72178 14.1313 3.97016 14.2259 4.22729 14.2246H11.7728C12.0299 14.2259 12.2783 14.1313 12.4694 13.9593C12.6605 13.7872 12.7807 13.5502 12.8064 13.2943L13.4266 3.88831",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.44946 6.98926V11.1238",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.55054 6.98926V11.1238",stroke:"currentColor"})]})}function Ky({size:e=12,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.3329 7.91346C10.3996 7.95195 10.3996 8.04818 10.3329 8.08667L6.78304 10.1362C6.71638 10.1747 6.63304 10.1266 6.63304 10.0496L6.63304 5.95055C6.63304 5.87357 6.71638 5.82546 6.78304 5.86395L10.3329 7.91346Z",stroke:"currentColor"})]})}function $1({size:e=11,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01503 8.0001L5.6964 8.0001C6.41913 8.0001 6.78049 8.0001 7.12115 7.91951C7.4232 7.84804 7.71233 7.73014 7.97821 7.57C8.27809 7.38939 8.5364 7.13669 9.05303 6.63129L11.3281 4.40564",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01221 7.9999L5.6964 7.9999C6.41913 7.9999 6.78049 7.9999 7.12115 8.08049C7.4232 8.15196 7.71233 8.26986 7.97821 8.43C8.27809 8.61061 8.5364 8.86331 9.05303 9.36871L11.3281 11.5944",stroke:"currentColor"}),(0,N.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:3.3079,r:1.56962,stroke:"currentColor"}),(0,N.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:12.6921,r:1.56962,stroke:"currentColor"})]})}function lp({size:e=13,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:1.52075,y:4.07373,width:10.3932,height:10.3932,rx:2,stroke:"currentColor"}),(0,N.jsx)("path",{d:"M11.9792 1.53296C13.36 1.53296 14.4792 2.65225 14.4792 4.03296V9.42847C14.4792 10.3756 13.9521 11.1987 13.1755 11.6228V10.3298C13.3652 10.0787 13.4792 9.7674 13.4792 9.42847V4.03296C13.4792 3.20453 12.8077 2.53296 11.9792 2.53296H6.58374C6.27966 2.53301 5.99684 2.6235 5.7605 2.77905H4.42358C4.85652 2.03463 5.66056 1.53304 6.58374 1.53296H11.9792Z",fill:"currentColor"})]})}function Jy({size:e=13,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4.29199V9.79199",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.708V11.708",stroke:"currentColor"})]})}function sv({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,N.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V13.2246C13.9996 14.0489 13.3036 14.6738 12.5 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5ZM3.5 2.32617C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H12.5C12.8004 13.6738 12.9996 13.4489 13 13.2246V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5Z",fill:"currentColor"})]})}function Wy({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.5 5V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H5",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V5",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M14.5 11V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H11",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V11",stroke:"currentColor"}),(0,N.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:3,stroke:"currentColor"})]})}function uv({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.875 3C5.875 6.33333 7.54167 8 10.875 8C7.54167 8 5.875 9.66667 5.875 13C5.875 9.66667 4.20833 8 0.875 8C4.20833 8 5.875 6.33333 5.875 3Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 1.55823C12.375 3.39156 13.2917 4.30823 15.125 4.30823C13.2917 4.30823 12.375 5.22489 12.375 7.05823C12.375 5.22489 11.4583 4.30823 9.625 4.30823C11.4583 4.30823 12.375 3.39156 12.375 1.55823Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 10.4418C12.375 11.7751 13.0417 12.4418 14.375 12.4418C13.0417 12.4418 12.375 13.1084 12.375 14.4418C12.375 13.1084 11.7083 12.4418 10.375 12.4418C11.7083 12.4418 12.375 11.7751 12.375 10.4418Z",stroke:"currentColor"})]})}function cv({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.58727 11.8586C9.55061 11.8586 11.9529 9.45637 11.9529 6.49304C11.9529 3.5297 9.55061 1.12744 6.58727 1.12744C3.62394 1.12744 1.22168 3.5297 1.22168 6.49304C1.22168 9.45637 3.62394 11.8586 6.58727 11.8586Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2991 10.3933L14.7783 14.8725",stroke:"currentColor"})]})}function ev({size:e=12,className:t,filled:a=!1}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z",fill:a?"currentColor":"none",stroke:"currentColor",strokeLinejoin:"round"}),(0,N.jsx)("path",{d:"M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z",fill:"currentColor"})]})}function $y({size:e=12,className:t}){return(0,N.jsx)(hv,{size:e,className:t})}function dv({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 2.5H3.5C3.23478 2.5 2.98043 2.60536 2.79289 2.79289C2.60536 2.98043 2.5 3.23478 2.5 3.5V13.5C2.5 13.7652 2.60536 14.0196 2.79289 14.2071C2.98043 14.3946 3.23478 14.5 3.5 14.5H12.5C12.7652 14.5 13.0196 14.3946 13.2071 14.2071C13.3946 14.0196 13.5 13.7652 13.5 13.5V3.5C13.5 3.23478 13.3946 2.98043 13.2071 2.79289C13.0196 2.60536 12.7652 2.5 12.5 2.5H11",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 0.5V7.5",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 5L8 7.5L10.5 5",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 11H10.5",stroke:"currentColor"})]})}function pv({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:".75 .75 14.5 14.5",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 5.71481C12.9673 8.39663 14.1182 11.5938 12.8562 12.8559C11.5942 14.1179 8.39706 12.9669 5.71518 10.2851C3.03333 7.60323 1.88236 4.40608 3.14441 3.14403C4.40644 1.882 7.6036 3.03297 10.2854 5.71481Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 10.2851C7.6036 12.9669 4.40644 14.1179 3.14441 12.8559C1.88236 11.5938 3.03333 8.39663 5.71518 5.71481C8.39706 3.03297 11.5942 1.882 12.8562 3.14403C14.1182 4.40608 12.9673 7.60323 10.2854 10.2851Z",stroke:"currentColor"}),(0,N.jsx)("path",{d:"M8.86291 8.0002C8.86291 8.47549 8.47762 8.86087 8.00224 8.86087C7.52694 8.86087 7.1416 8.47549 7.1416 8.0002C7.1416 7.52485 7.52694 7.13953 8.00224 7.13953C8.47762 7.13953 8.86291 7.52485 8.86291 8.0002Z",fill:"currentColor"})]})}function e2({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 3L7 8L2 13",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9 13H14",stroke:"currentColor"})]})}function t2({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.27612 1.5L4.52612 14.5",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.4739 1.5L9.72388 14.5",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.39868 5.5H14.0681",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.93188 10.5H13.6013",stroke:"currentColor"})]})}function hv({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8.85596 2.19971H4.19971C3.09514 2.19971 2.19971 3.09514 2.19971 4.19971V11.8003C2.19971 12.9049 3.09514 13.8003 4.19971 13.8003H11.8003C12.9049 13.8003 13.8003 12.9049 13.8003 11.8003V7.89893",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.7849 8.23878L13.888 2.13574",stroke:"currentColor"})]})}function a2({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99986 14.0887C11.3626 14.0887 14.0886 11.3627 14.0886 7.99998C14.0886 4.63727 11.3626 1.91125 7.99986 1.91125C4.63715 1.91125 1.91113 4.63727 1.91113 7.99998C1.91113 11.3627 4.63715 14.0887 7.99986 14.0887Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.34619 8H13.6538",stroke:"currentColor",strokeLinecap:"square"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99976 14.0889C9.23509 14.0889 10.1743 11.3629 10.1743 8.00006C10.1743 4.63739 9.23509 1.91138 7.99976 1.91138",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99973 14.0889C6.76445 14.0889 5.8252 11.3629 5.8252 8.00006C5.8252 4.63739 6.76445 1.91138 7.99973 1.91138",stroke:"currentColor"})]})}function fv({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.75 6.69646C5.75 6.29865 5.88196 5.90976 6.12919 5.57899C6.37643 5.24821 6.72783 4.99041 7.13896 4.83817C7.5501 4.68593 8.0025 4.6461 8.43895 4.72371C8.87541 4.80132 9.27632 4.99289 9.59099 5.27419C9.90566 5.55549 10.12 5.91388 10.2068 6.30406C10.2936 6.69423 10.249 7.09866 10.0787 7.4662C9.90843 7.83373 9.62004 8.14787 9.25003 8.36889C9.19476 8.4019 9.13803 8.43262 9.08004 8.46099C8.52566 8.73217 8 9.20817 8 9.82532",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.7416V11.7416",stroke:"currentColor"})]})}function n2({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,strokeLinecap:"round",strokeLinejoin:"round",className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:2.6,y:3.35,width:7.6,height:5.4,rx:1.8,stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.4 3.35V1.85",stroke:"currentColor"}),(0,N.jsx)("circle",{cx:5.05,cy:6.05,r:.65,fill:"currentColor"}),(0,N.jsx)("circle",{cx:7.75,cy:6.05,r:.65,fill:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.15 13.85C2.15 11.45 4 10.45 6.4 10.45C8.8 10.45 10.65 11.45 10.65 13.85",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.95 4.45H12.15C12.9 4.45 13.4 4.95 13.4 5.7V7.5C13.4 8.25 12.9 8.75 12.15 8.75H11.95",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.9 10.95C13.05 11.3 13.8 12.2 13.85 13.85",stroke:"currentColor"})]})}function i2({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:".5 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,N.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V7.61328L13 8.68164V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H8.32812L7.39258 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5Z",fill:"currentColor"}),(0,N.jsx)("path",{d:"M8.97212 14.3693C9.17511 14.5723 9.37811 14.7753 9.5811 14.9783C9.67012 14.8953 9.75914 14.8123 9.84815 14.7293C11.4505 13.2352 13.0528 11.7411 14.6551 10.247C14.7441 10.164 14.8331 10.081 14.9221 9.99803C14.5989 9.6748 14.2756 9.35157 13.9524 9.02834C13.8694 9.11736 13.7864 9.20637 13.7034 9.29539C12.2093 10.8977 10.7152 12.5 9.22113 14.1023C9.13813 14.1913 9.05513 14.2803 8.97212 14.3693Z",fill:"currentColor"}),(0,N.jsx)("path",{d:"M11.6323 13.7841C11.6323 14.0395 11.6323 14.295 11.6323 14.5504C11.6812 14.5523 11.7301 14.5543 11.779 14.5562C12.659 14.5913 13.539 14.6263 14.419 14.6614C14.4679 14.6633 14.5168 14.6653 14.5657 14.6672C14.5657 14.3339 14.5657 14.0006 14.5657 13.6672C14.5168 13.6692 14.4679 13.6711 14.419 13.6731C13.539 13.7081 12.659 13.7432 11.779 13.7783C11.7301 13.7802 11.6812 13.7821 11.6323 13.7841Z",fill:"currentColor"})]})}var r2=/^(?:(dsh-ui)|visual(?:-(svg|html|diagram|chart|dsh-ui))?)(?:\s+(.*))?$/i,tv=/^(?:https?:\/\/|mailto:|#|\/(?!\/))/i,l2=/^\[((?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*)\]$/i;function o2(e){if(!e)return{};let t={},a=/title\s*=\s*(?:"([^"]+)"|'([^']+)'|(\S+))/i.exec(e);a&&(t.title=(a[1]??a[2]??a[3]??"").trim());let n=/caption\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(e);n&&(t.caption=(n[1]??n[2]??"").trim());let i=/height\s*=\s*(\d{2,4})/i.exec(e);return i&&(t.height=Number(i[1])),t}function s2(e,t,a,n){let i=o2(t),r=a.trim(),l=e?e.toLowerCase():void 0;if(!l&&r.startsWith("{")&&r.endsWith("}"))try{let c=JSON.parse(r),d=c.kind;if((d==="svg"||d==="html"||d==="diagram"||d==="chart"||d==="dsh-ui")&&typeof c.content=="string")return{kind:d,title:typeof c.title=="string"?c.title:i.title,caption:typeof c.caption=="string"?c.caption:i.caption,content:c.content,aspectRatio:typeof c.aspectRatio=="string"?c.aspectRatio:void 0,height:typeof c.height=="number"?c.height:i.height,rawLanguage:"visual",closed:n}}catch{}let o=i.title,s=i.caption;if(!o){let c=/^<!--\s*title:\s*(.+?)\s*-->/i.exec(r);c&&(o=c[1].trim())}if(!s){let c=/<!--\s*caption:\s*(.+?)\s*-->/i.exec(r);c&&(s=c[1].trim())}return{kind:l??(/<svg[\s>]/i.test(r)?"svg":"html"),...o?{title:o}:{},...s?{caption:s}:{},content:r,...i.height?{height:i.height}:{},rawLanguage:l==="dsh-ui"?"dsh-ui":e?`visual-${e.toLowerCase()}`:"visual",closed:n}}function ep(e){let t=e.trim();return t.startsWith("|")&&(t=t.slice(1)),t.endsWith("|")&&(t=t.slice(0,-1)),t.split("|").map(a=>a.trim())}function u2(e){let t=e.trim();if(!t.includes("-"))return!1;let a=ep(t);return a.length>0&&a.every(n=>/^:?-{2,}:?$/.test(n))}function c2(e){let t=e,a="";for(;t.length>0;){let n=t[t.length-1];if(/[.,;:!?'"，。；：！？、]/.test(n)){a=n+a,t=t.slice(0,-1);continue}if(n===")"){let i=(t.match(/\(/g)||[]).length;if((t.match(/\)/g)||[]).length>i){a=n+a,t=t.slice(0,-1);continue}}if(n==="]"){let i=(t.match(/\[/g)||[]).length;if((t.match(/\]/g)||[]).length>i){a=n+a,t=t.slice(0,-1);continue}}break}return{url:t,trailing:a}}function d2(e){let t=String(e??"").replace(/\r\n/g,`
`).split(`
`),a=[],n=0;for(;n<t.length;){let i=t[n]??"",r=i.trim();if(!r){n+=1;continue}let l=/^(`{3,}|~{3,})\s*(.*)$/.exec(r);if(l){let u=l[1],c=u[0],d=u.length,p=(l[2]??"").trim(),h=[],y=!1;for(n+=1;n<t.length;){let C=(t[n]??"").trim();if(C.startsWith(c.repeat(d))&&C.replace(new RegExp(`\\${c}`,"g"),"").trim()===""){y=!0,n+=1;break}h.push(t[n]??""),n+=1}let x=r2.exec(p);if(x){let C=x[1]||x[2],g=x[3];a.push({type:"visual",payload:s2(C,g,h.join(`
`),y)})}else a.push({type:"code",lang:p.split(/\s+/)[0]||"",code:h.join(`
`),closed:y});continue}if(r.startsWith("$$")){let u=/^\$\$(.+)\$\$$/.exec(r);if(u){a.push({type:"math",latex:u[1].trim()}),n+=1;continue}let c=[],d=r.slice(2).trim();for(d&&c.push(d),n+=1;n<t.length;){let p=(t[n]??"").trim();if(p.endsWith("$$")){let h=p.slice(0,-2).trim();h&&c.push(h),n+=1;break}c.push(t[n]??""),n+=1}a.push({type:"math",latex:c.join(`
`).trim()});continue}if(r.startsWith("\\[")){let u=/^\\\[(.+)\\\]$/.exec(r);if(u){a.push({type:"math",latex:u[1].trim()}),n+=1;continue}let c=[],d=r.slice(2).trim();for(d&&c.push(d),n+=1;n<t.length;){let p=(t[n]??"").trim();if(p.endsWith("\\]")){let h=p.slice(0,-2).trim();h&&c.push(h),n+=1;break}c.push(t[n]??""),n+=1}a.push({type:"math",latex:c.join(`
`).trim()});continue}if(/^(?:---+|\*\*\*+|___+)$/.test(r)){a.push({type:"hr"}),n+=1;continue}let o=/^(#{1,4})\s+(.+)$/.exec(r);if(o){a.push({type:"heading",level:Math.min(4,o[1].length),text:o[2].trim()}),n+=1;continue}if(/^>\s?/.test(r)){let u=[];for(;n<t.length&&/^>\s?/.test((t[n]??"").trim());)u.push((t[n]??"").trim().replace(/^>\s?/,"")),n+=1;a.push({type:"blockquote",lines:u});continue}if(r.includes("|")&&n+1<t.length&&u2(t[n+1]??"")){let u=ep(i);n+=2;let c=[];for(;n<t.length;){let d=(t[n]??"").trim();if(!d||!d.includes("|"))break;c.push(ep(d)),n+=1}a.push({type:"table",headers:u,rows:c});continue}if(/^\s*[-*•]\s+/.test(i)){let u=[];for(;n<t.length&&/^\s*[-*•]\s+/.test(t[n]??"");)u.push((t[n]??"").replace(/^\s*[-*•]\s+/,"")),n+=1;a.push({type:"ul",items:u});continue}if(/^\s*\d+[.)]\s+/.test(i)){let u=[];for(;n<t.length&&/^\s*\d+[.)]\s+/.test(t[n]??"");)u.push((t[n]??"").replace(/^\s*\d+[.)]\s+/,"")),n+=1;a.push({type:"ol",items:u});continue}let s=[i];for(n+=1;n<t.length;){let u=t[n]??"",c=u.trim();if(!c||/^(`{3,}|~{3,})/.test(c)||c.startsWith("$$")||c.startsWith("\\[")||/^(#{1,4})\s+/.test(c)||/^>\s?/.test(c)||/^\s*[-*•]\s+/.test(u)||/^\s*\d+[.)]\s+/.test(u)||/^(?:---+|\*\*\*+|___+)$/.test(c))break;s.push(u),n+=1}a.push({type:"paragraph",text:s.join(`
`)})}return a}function p2(e){let t=[],a=/(`[^`\n]+`|\[\[[^\]\n]+?\]\]|\[(?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*\]|\[[^\]\n]+\]\([^)\n]+\)|\\\((?:[^\\\n]|\\(?!\)))+?\\\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+?(?<!\s)\*|\$(?!\$)(?!\s)[^$\n]+?(?<!\s)\$|https?:\/\/[^\s<>"\u3000-\u303f\uff00-\uffef\u4e00-\u9fff]+)/gi,n=0,i;for(;(i=a.exec(e))!==null;){i.index>n&&t.push({type:"text",value:e.slice(n,i.index)});let r=i[0];if(r.startsWith("`")&&r.endsWith("`"))t.push({type:"code",value:r.slice(1,-1)});else if(r.startsWith("[[")&&r.endsWith("]]")){let l=r.slice(2,-2),o=l.indexOf("|"),s=(o>=0?l.slice(0,o):l).trim(),u=(o>=0?l.slice(o+1):l).trim();s?t.push({type:"citation",citation:{kind:"note",raw:r,noteRef:s,label:u||s}}):t.push({type:"text",value:r})}else if(l2.test(r)){let o=r.slice(1,-1).split(/\s*[,，、;；]\s*/).filter(Boolean),s=[];for(let u of o){let c=/(\d+)/.exec(u);c&&s.push(Number(c[1]))}if(s.length===1)t.push({type:"citation",citation:{kind:"page",raw:r,page:s[0],label:`p.${s[0]}`}});else if(s.length>1)for(let u of s)t.push({type:"citation",citation:{kind:"page",raw:`[p.${u}]`,page:u,label:`p.${u}`}});else t.push({type:"text",value:r})}else if(r.startsWith("[")&&r.includes("](")&&r.endsWith(")")){let l=r.indexOf("]("),o=r.slice(1,l),s=r.slice(l+2,-1).trim();tv.test(s)?t.push({type:"link",label:o,href:s}):t.push({type:"text",value:o})}else if(r.startsWith("\\(")&&r.endsWith("\\)")){let l=r.slice(2,-2).trim();l?t.push({type:"math",value:l}):t.push({type:"text",value:r})}else if(r.startsWith("**")&&r.endsWith("**"))t.push({type:"bold",value:r.slice(2,-2)});else if(r.startsWith("~~")&&r.endsWith("~~"))t.push({type:"strike",value:r.slice(2,-2)});else if(r.startsWith("*")&&r.endsWith("*"))t.push({type:"italic",value:r.slice(1,-1)});else if(r.startsWith("$")&&r.endsWith("$")){let l=r.slice(1,-1);/^\d[\d.,]*(\s+(to|and|-|–)\s+)?/i.test(l)&&!/[\\^_=+\-*/(){}]/.test(l)?t.push({type:"text",value:r}):t.push({type:"math",value:l})}else if(/^https?:\/\//i.test(r)){let{url:l,trailing:o}=c2(r);l&&tv.test(l)?(t.push({type:"link",label:l,href:l}),o&&t.push({type:"text",value:o})):t.push({type:"text",value:r})}else t.push({type:"text",value:r});n=i.index+r.length}return n<e.length&&t.push({type:"text",value:e.slice(n)}),t}function h2(e,t){let a=globalThis?.katex;if(!a||typeof a.renderToString!="function")return null;try{let n=a.renderToString(e,{displayMode:t,throwOnError:!0,strict:!1});return typeof n=="string"&&n.length>0&&!n.includes("katex-error")?n:null}catch{return null}}function f2(e){return e.replace(/<script[\s\S]*?<\/script>/gi,"").replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,"").replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,"").replace(/javascript\s*:/gi,"")}function g2({payload:e,locale:t}){return(0,P.jsx)("div",{className:"dui-tray dui-visual-skeleton",role:"status","aria-live":"polite",children:(0,P.jsxs)("div",{className:"dui-tray-inner dui-visual-skeleton-inner",children:[(0,P.jsxs)("div",{className:"dui-visual-skeleton-row",children:[(0,P.jsx)(pr,{size:13,className:"dui-activity-spinner"}),(0,P.jsx)("span",{className:"dui-visual-skeleton-label",children:e.title?t==="en"?`Generating visual view: ${e.title}\u2026`:`\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\uFF1A${e.title}\u2026`:t==="en"?"Generating visual view\u2026":"\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\u2026"})]}),(0,P.jsxs)("div",{className:"dui-visual-skeleton-bars","aria-hidden":"true",children:[(0,P.jsx)("span",{className:"dui-skeleton-line",style:{width:"78%"}}),(0,P.jsx)("span",{className:"dui-skeleton-line",style:{width:"54%"}})]})]})})}function m2({payload:e,locale:t}){let[a,n]=(0,_n.useState)(!1),i=(0,_n.useMemo)(()=>e.kind==="svg"?f2(e.content):"",[e.kind,e.content]),r=()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(e.content).then(()=>{n(!0),window.setTimeout(()=>n(!1),1600)})};return(0,P.jsxs)("div",{className:"dui-tray dui-visual-fallback",children:[(0,P.jsxs)("div",{className:"dui-tray-head",children:[(0,P.jsxs)("div",{className:"dui-visual-fallback-meta",children:[(0,P.jsx)("span",{className:"dui-pill",children:e.kind.toUpperCase()}),e.title&&(0,P.jsx)("span",{className:"dui-visual-fallback-title",children:e.title})]}),(0,P.jsx)("button",{type:"button",className:"dui-icon-btn","aria-label":t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",title:t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",onClick:r,children:a?(0,P.jsx)(gr,{size:12}):(0,P.jsx)(lp,{size:12})})]}),(0,P.jsxs)("div",{className:"dui-tray-inner dui-visual-fallback-body",children:[e.kind==="svg"&&/<svg[\s>]/i.test(i)?(0,P.jsx)("div",{className:"dui-visual-svg-stage",dangerouslySetInnerHTML:{__html:i}}):e.kind==="html"?(0,P.jsx)("iframe",{className:"dui-visual-iframe",sandbox:"allow-scripts",title:e.title||"Visual preview",style:{height:e.height?`${Math.min(640,Math.max(160,e.height))}px`:"260px"},srcDoc:e.content}):(0,P.jsx)("pre",{className:"dui-md-pre",children:(0,P.jsx)("code",{children:e.content})}),e.caption&&(0,P.jsx)("p",{className:"dui-visual-caption",children:e.caption})]})]})}function v2({lang:e,code:t,locale:a}){let[n,i]=(0,_n.useState)(!1);return(0,P.jsxs)("div",{className:"dui-md-codewrap",children:[(0,P.jsxs)("div",{className:"dui-md-codebar",children:[(0,P.jsx)("span",{className:"dui-mono dui-md-codelang",children:e||"code"}),(0,P.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":a==="en"?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).then(()=>{i(!0),window.setTimeout(()=>i(!1),1600)})},children:[n?(0,P.jsx)(gr,{size:11}):(0,P.jsx)(lp,{size:11}),(0,P.jsx)("span",{children:n?a==="en"?"Copied":"\u5DF2\u590D\u5236":a==="en"?"Copy":"\u590D\u5236"})]})]}),(0,P.jsx)("pre",{className:"dui-md-pre",children:(0,P.jsx)("code",{children:t})})]})}function di({text:e,className:t,locale:a="zh",streaming:n=!1,renderMath:i,renderVisualBlock:r,onCitationClick:l}){let o=(0,_n.useMemo)(()=>d2(e),[e]),s=(d,p)=>{if(i)try{let h=i(d,p);if(h!=null)return h}catch{}else{let h=h2(d,p);if(h)return(0,P.jsx)("span",{className:"dui-md-katex",dangerouslySetInnerHTML:{__html:h}})}return p?(0,P.jsx)("pre",{className:"dui-md-pre",children:(0,P.jsx)("code",{children:d})}):(0,P.jsx)("code",{className:"dui-md-code",children:d})},u=(d,p=0)=>p2(d).map((y,x)=>{switch(y.type){case"text":return(0,P.jsx)(_n.default.Fragment,{children:y.value},x);case"code":return(0,P.jsx)("code",{className:"dui-md-code",children:y.value},x);case"bold":return(0,P.jsx)("strong",{children:p<3?u(y.value,p+1):y.value},x);case"italic":return(0,P.jsx)("em",{children:p<3?u(y.value,p+1):y.value},x);case"strike":return(0,P.jsx)("del",{children:p<3?u(y.value,p+1):y.value},x);case"math":return(0,P.jsx)("span",{className:"dui-md-math-inline",children:s(y.value,!1)},x);case"link":return(0,P.jsx)("a",{className:"dui-md-link",href:y.href,target:y.href.startsWith("#")?void 0:"_blank",rel:"noopener noreferrer",children:y.label},x);case"citation":{let C=y.citation;return(0,P.jsx)("button",{type:"button",className:"dui-citation-pill dui-num","data-kind":C.kind,title:C.kind==="page"?`${a==="en"?"Jump to page":"\u8DF3\u8F6C\u5230\u7B2C"} ${C.page}`:C.noteRef,onClick:()=>l?.(C),children:C.label},x)}}}),c=0;return(0,P.jsx)("div",{className:t?`dui-md ${t}`:"dui-md",children:o.map((d,p)=>{switch(d.type){case"heading":{let h=`dui-md-heading dui-md-h${d.level}`;return(0,P.jsx)("p",{className:h,role:"heading","aria-level":d.level+1,children:u(d.text)},p)}case"paragraph":return(0,P.jsx)("p",{className:"dui-md-p",children:u(d.text)},p);case"code":return(0,P.jsx)(v2,{lang:d.lang,code:d.code,locale:a},p);case"visual":{let h=c++;return n&&d.payload.closed===!1?(0,P.jsx)("div",{className:"dui-md-visual",children:(0,P.jsx)(g2,{payload:d.payload,locale:a})},p):(0,P.jsx)("div",{className:"dui-md-visual",children:r?r(d.payload,h):(0,P.jsx)(m2,{payload:d.payload,locale:a})},p)}case"math":return(0,P.jsx)("div",{className:"dui-md-math-block",children:s(d.latex,!0)},p);case"ul":return(0,P.jsx)("ul",{className:"dui-md-list",children:d.items.map((h,y)=>(0,P.jsx)("li",{children:u(h)},y))},p);case"ol":return(0,P.jsx)("ol",{className:"dui-md-list",children:d.items.map((h,y)=>(0,P.jsx)("li",{children:u(h)},y))},p);case"blockquote":return(0,P.jsx)("div",{className:"dui-md-quote",role:"note",children:d.lines.map((h,y)=>(0,P.jsx)("p",{className:"dui-md-p",children:u(h)},y))},p);case"table":return(0,P.jsx)("div",{className:"dui-md-table-wrap",children:(0,P.jsxs)("table",{className:"dui-md-table",children:[(0,P.jsx)("thead",{children:(0,P.jsx)("tr",{children:d.headers.map((h,y)=>(0,P.jsx)("th",{children:u(h)},y))})}),(0,P.jsx)("tbody",{children:d.rows.map((h,y)=>(0,P.jsx)("tr",{children:h.map((x,C)=>(0,P.jsx)("td",{children:u(x)},C))},y))})]})},p);case"hr":return(0,P.jsx)("hr",{className:"dui-md-hr"},p)}})})}var b2=["pinned","today","yesterday","last7days","older"];function gv(e){if(e==null||e==="")return null;let t=typeof e=="number"?e:Date.parse(e);return Number.isFinite(t)?t:null}function x2(e,t){let a=t==="en";switch(e){case"pinned":return a?"Pinned":"\u7F6E\u9876";case"today":return a?"Today":"\u4ECA\u5929";case"yesterday":return a?"Yesterday":"\u6628\u5929";case"last7days":return a?"Last 7 days":"\u8FD1 7 \u5929";case"older":return a?"Older":"\u66F4\u65E9"}}function Cs(e,t="\u65B0\u5BF9\u8BDD"){let a=String(e??"");if(!a.trim())return t;a=a.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi," ").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi," ").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi," ").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi," ").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi," ");let n=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*([\s\S]+)$/.exec(a);return n&&n[1].trim()&&(a=n[1]),a=a.replace(/(?:`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:`{3,}|~{3,})/g," ").replace(/(?:`{3,}|~{3,})[^\n]*[\s\S]*$/g," "),a=a.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]]+)\]\]/g,"$1").replace(/!\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/`([^`]+)`/g,"$1").replace(/^[#>\s\-*•]+/gm,"").replace(/^\s*\d+[.)]\s+/gm,"").replace(/(\*\*|__|~~|\*|_)/g,"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(),a?a.length<=48?a:`${a.slice(0,47).trimEnd()}\u2026`:t}function y2(e,t){let a=gv(e);if(a===null)return e?String(e):"";let n=Math.max(0,Math.floor((Date.now()-a)/1e3));if(n<45)return t==="en"?"Just now":"\u521A\u521A";let i=Math.floor(n/60);if(i<60)return t==="en"?`${i}m ago`:`${i} \u5206\u949F\u524D`;let r=Math.floor(i/60);if(r<24)return t==="en"?`${r}h ago`:`${r} \u5C0F\u65F6\u524D`;let l=Math.floor(r/24);if(l===1)return t==="en"?"Yesterday":"\u6628\u5929";if(l<7)return t==="en"?`${l}d ago`:`${l} \u5929\u524D`;let o=new Date(a);return`${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`}function w2(e,t){let a=t?.locale??"zh",n=t?.nowMs??Date.now(),i=new Date(n),r=new Date(i.getFullYear(),i.getMonth(),i.getDate()).getTime(),l=r-864e5,o=r-7*864e5,s={pinned:[],today:[],yesterday:[],last7days:[],older:[]};e.forEach((c,d)=>{let p=gv(c.updatedAt),h={item:c,ts:p??-1/0,idx:d};c.pinned?s.pinned.push(h):p!==null&&p>=r?s.today.push(h):p!==null&&p>=l?s.yesterday.push(h):p!==null&&p>=o?s.last7days.push(h):s.older.push(h)});let u=[];for(let c of b2){let d=s[c];d.length!==0&&(d.sort((p,h)=>h.ts!==p.ts?h.ts-p.ts:p.idx-h.idx),u.push({key:c,label:x2(c,a),items:d.map(p=>p.item)}))}return u}function k2({sessions:e,activeSessionId:t,locale:a="zh",scopeFilters:n,activeScopeFilter:i,onScopeFilterChange:r,onSelectSession:l,onNewSession:o,onDeleteSession:s,onRenameSession:u,onTogglePinSession:c,onClose:d,pageSize:p=25,nowMs:h,className:y}){let x=a==="en",C=Math.max(1,Math.floor(p)),[g,m]=(0,We.useState)(""),[f,b]=(0,We.useState)(C),[w,T]=(0,We.useState)(-1),[M,R]=(0,We.useState)(null),[q,j]=(0,We.useState)(""),[X,H]=(0,We.useState)(null),ie=(0,We.useRef)(null),B=(0,We.useRef)(null),G=(0,We.useRef)(null);(0,We.useEffect)(()=>{b(C),T(-1)},[g,i,C]),(0,We.useEffect)(()=>{M&&B.current&&(B.current.focus(),B.current.select())},[M]),(0,We.useEffect)(()=>{X&&G.current&&G.current.focus()},[X]);let J=(0,We.useMemo)(()=>{let z=g.trim().toLowerCase();return z?e.filter(L=>{let $=Cs(L.title,"").toLowerCase(),ee=(L.title||"").toLowerCase(),ge=(L.preview||"").toLowerCase(),F=(L.scopeLabel||"").toLowerCase();return $.includes(z)||ee.includes(z)||ge.includes(z)||F.includes(z)}):e},[e,g]),oe=(0,We.useMemo)(()=>w2(J,{locale:a,nowMs:h}),[J,a,h]),{visibleGroups:re,flatVisibleItems:Q,totalMatchedCount:te,remainingCount:de}=(0,We.useMemo)(()=>{let z=[],L=[],$=f,ee=0;for(let ge of oe){if(ee+=ge.items.length,$<=0)continue;let F=ge.items.slice(0,$);F.length>0&&(L.push({key:ge.key,label:ge.label,totalInGroup:ge.items.length,items:F}),z.push(...F),$-=F.length)}return{visibleGroups:L,flatVisibleItems:z,totalMatchedCount:ee,remainingCount:Math.max(0,ee-z.length)}},[oe,f]),S=(0,We.useCallback)(z=>{let L=q.trim();R(null),L&&u&&u(z,L)},[q,u]),D=(0,We.useCallback)(z=>{H(null),R(z.id),j(Cs(z.title,x?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"))},[x]),_=z=>{if(M){z.key==="Escape"&&(z.preventDefault(),z.stopPropagation(),R(null));return}if(X){z.key==="Escape"&&(z.preventDefault(),z.stopPropagation(),H(null));return}if(z.key==="ArrowDown"){if(Q.length===0)return;z.preventDefault(),T(L=>(L+1)%Q.length)}else if(z.key==="ArrowUp"){if(Q.length===0)return;z.preventDefault(),T(L=>L<=0?Q.length-1:L-1)}else if(z.key==="Enter"&&w>=0&&w<Q.length){let L=Q[w];L&&(z.preventDefault(),l?.(L.id),d?.())}else z.key==="Escape"&&(z.preventDefault(),z.stopPropagation(),g?m(""):d?.())},se=0;return(0,Z.jsxs)("div",{className:y?`dui-history-panel ${y}`:"dui-history-panel",role:"dialog","aria-label":x?"Conversation history":"\u5386\u53F2\u5BF9\u8BDD\u5217\u8868",onKeyDown:_,children:[(0,Z.jsxs)("div",{className:"dui-history-drawer-head",children:[(0,Z.jsxs)("div",{className:"dui-history-drawer-head-left",children:[(0,Z.jsx)("span",{className:"dui-history-drawer-title",children:x?"History":"\u5386\u53F2\u5BF9\u8BDD"}),e.length>0&&(0,Z.jsx)("span",{className:"dui-history-count dui-num",children:e.length})]}),o&&(0,Z.jsxs)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{d?.(),o()},children:[(0,Z.jsx)(ov,{size:12}),(0,Z.jsx)("span",{children:x?"New chat":"\u65B0\u5EFA\u5BF9\u8BDD"})]})]}),(0,Z.jsxs)("div",{className:"dui-history-controls",children:[(0,Z.jsxs)("div",{className:"dui-history-search-box",children:[(0,Z.jsx)(cv,{size:13,className:"dui-history-search-icon"}),(0,Z.jsx)("input",{ref:ie,type:"text",className:"dui-history-search-input",value:g,placeholder:x?"Search conversations\u2026":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD\u2026","aria-label":x?"Search conversations":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD",onChange:z=>m(z.target.value)}),g&&(0,Z.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":x?"Clear search":"\u6E05\u9664\u641C\u7D22",onClick:()=>{m(""),ie.current?.focus()},children:(0,Z.jsx)(rp,{size:11})})]}),n&&n.length>0&&(0,Z.jsx)("div",{className:"dui-history-scopes",role:"tablist","aria-label":x?"Filter by scope":"\u6309\u8303\u56F4\u7B5B\u9009",children:n.map(z=>{let L=z.id===i;return(0,Z.jsx)("button",{type:"button",role:"tab","aria-selected":L,className:"dui-history-scope-pill","data-active":L?"true":void 0,onClick:()=>r?.(z.id),children:z.label},z.id)})})]}),(0,Z.jsx)("div",{className:"dui-history-list",role:"listbox","aria-label":x?"Conversations":"\u5BF9\u8BDD\u5217\u8868",children:e.length===0?(0,Z.jsx)("div",{className:"dui-history-empty",children:x?"No past conversations yet.":"\u6682\u65E0\u5386\u53F2\u5BF9\u8BDD"}):te===0?(0,Z.jsxs)("div",{className:"dui-history-empty",children:[(0,Z.jsx)("p",{className:"dui-history-empty-text",children:x?"No matching conversations.":"\u672A\u627E\u5230\u5339\u914D\u7684\u5BF9\u8BDD"}),g&&(0,Z.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{m(""),ie.current?.focus()},children:x?"Clear search":"\u6E05\u9664\u641C\u7D22"})]}):(0,Z.jsxs)(Z.Fragment,{children:[re.map(z=>(0,Z.jsxs)("div",{className:"dui-history-group","data-group":z.key,children:[(0,Z.jsxs)("div",{className:"dui-history-group-head",children:[(0,Z.jsx)("span",{className:"dui-history-group-label",children:z.label}),(0,Z.jsx)("span",{className:"dui-history-group-count dui-num",children:z.totalInGroup})]}),z.items.map(L=>{let $=se++,ee=L.id===t||!!L.active,ge=$===w,F=M===L.id,ae=X===L.id,K=Cs(L.title,x?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"),et=y2(L.updatedAt,a),U=typeof L.messageCount=="number"&&L.messageCount>0?x?`${L.messageCount}`:`${L.messageCount} \u6761`:null;return(0,Z.jsx)("div",{className:"dui-history-item","data-active":ee?"true":void 0,"data-highlighted":ge?"true":void 0,"data-confirming":ae?"true":void 0,role:"option","aria-selected":ee,onMouseEnter:()=>T($),children:F?(0,Z.jsxs)("div",{className:"dui-history-rename-row",children:[(0,Z.jsx)("input",{ref:B,type:"text",className:"dui-history-rename-input",value:q,"aria-label":x?"Rename conversation":"\u91CD\u547D\u540D\u5BF9\u8BDD",onChange:k=>j(k.target.value),onBlur:()=>S(L.id),onKeyDown:k=>{k.nativeEvent.isComposing||(k.key==="Enter"?(k.preventDefault(),S(L.id)):k.key==="Escape"&&(k.preventDefault(),k.stopPropagation(),R(null)))}}),(0,Z.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":x?"Save title":"\u4FDD\u5B58\u6807\u9898",onMouseDown:k=>k.preventDefault(),onClick:()=>S(L.id),children:(0,Z.jsx)(gr,{size:12})})]}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)("button",{type:"button",className:"dui-history-item-main",onClick:()=>{H(null),l?.(L.id),d?.()},children:[(0,Z.jsxs)("div",{className:"dui-history-item-top",children:[(0,Z.jsxs)("span",{className:"dui-history-item-title-wrap",children:[L.pinned&&(0,Z.jsx)(ev,{size:11,filled:!0,className:"dui-history-pin-badge"}),(0,Z.jsx)("span",{className:"dui-history-item-title",title:K,children:K})]}),(0,Z.jsxs)("span",{className:"dui-history-item-meta dui-num",children:[U&&(0,Z.jsx)("span",{className:"dui-history-item-count",children:U}),et&&(0,Z.jsx)("span",{className:"dui-history-item-time",children:et})]})]}),(L.preview||L.scopeLabel)&&(0,Z.jsxs)("div",{className:"dui-history-item-sub",children:[L.scopeLabel&&(0,Z.jsx)("span",{className:"dui-history-item-scope",children:L.scopeLabel}),L.preview&&(0,Z.jsx)("span",{className:"dui-history-item-preview",children:L.preview})]})]}),ae?(0,Z.jsxs)("div",{className:"dui-history-delete-confirm",children:[(0,Z.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-danger",onClick:k=>{k.stopPropagation(),H(null),s?.(L.id)},children:x?"Confirm":"\u786E\u8BA4"}),(0,Z.jsx)("button",{ref:G,type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:k=>{k.stopPropagation(),H(null)},children:x?"Cancel":"\u53D6\u6D88"})]}):(c||u||s)&&(0,Z.jsxs)("div",{className:"dui-history-item-actions",children:[c&&(0,Z.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":L.pinned?x?`Unpin ${K}`:`\u53D6\u6D88\u7F6E\u9876 ${K}`:x?`Pin ${K}`:`\u7F6E\u9876 ${K}`,title:L.pinned?x?"Unpin":"\u53D6\u6D88\u7F6E\u9876":x?"Pin":"\u7F6E\u9876",onClick:k=>{k.stopPropagation(),c(L.id,!L.pinned)},children:(0,Z.jsx)(ev,{size:11,filled:!!L.pinned})}),u&&(0,Z.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${x?"Rename":"\u91CD\u547D\u540D"} ${K}`,title:x?"Rename":"\u91CD\u547D\u540D",onClick:k=>{k.stopPropagation(),D(L)},children:(0,Z.jsx)($y,{size:11})}),s&&(0,Z.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${x?"Delete":"\u5220\u9664"} ${K}`,title:x?"Delete conversation":"\u5220\u9664\u6B64\u5BF9\u8BDD",onClick:k=>{k.stopPropagation(),R(null),H(L.id)},children:(0,Z.jsx)(Zy,{size:11})})]})]})},L.id)})]},z.key)),de>0&&(0,Z.jsx)("div",{className:"dui-history-more-wrap",children:(0,Z.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle dui-history-more-btn dui-num",onClick:()=>b(z=>z+C),children:x?`Load more (${de} remaining)`:`\u52A0\u8F7D\u66F4\u591A\uFF08\u5269\u4F59 ${de} \u6761\uFF09`})})]})})]})}var S2=new Set(["pending","active","paused","blocked","done","retired"]),tp=["done","active","pending","blocked"];function Zd(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function C2(e){return typeof e=="string"&&S2.has(e)?e:"pending"}function E2(e){return Array.isArray(e)&&e.length===2&&typeof e[0]=="number"&&Number.isFinite(e[0])&&e[0]>=0&&typeof e[1]=="number"&&Number.isFinite(e[1])&&e[1]>0?[e[0],e[1]]:[0,1]}function op(e){if(!Zd(e)||!Array.isArray(e.trees))return null;let t=[];for(let a of e.trees){if(!Zd(a)||typeof a.id!="string")continue;let n=[];if(Array.isArray(a.tasks))for(let i of a.tasks)!Zd(i)||typeof i.id!="string"||typeof i.title!="string"||n.push({id:i.id,parent:typeof i.parent=="string"?i.parent:null,title:i.title,description:typeof i.description=="string"?i.description:"",status:C2(i.status),done:E2(i.done),timeShare:typeof i.timeShare=="number"&&i.timeShare>0?i.timeShare:1,remaining:typeof i.remaining=="number"&&i.remaining>=0?i.remaining:void 0,mode:i.mode==="parallel"?"parallel":"serial",note:typeof i.note=="string"?i.note:"",details:typeof i.details=="string"?i.details:""});t.push({id:a.id,title:typeof a.title=="string"?a.title:void 0,tasks:n,createdAt:typeof a.createdAt=="number"?a.createdAt:void 0})}return{trees:t,activeTreeId:typeof e.activeTreeId=="string"?e.activeTreeId:null,error:typeof e.error=="string"?e.error:null}}function av(e){return e==="active"||e==="blocked"?e:"pending"}function A2(e){let t=new Map;for(let r of e){if(r.status==="retired")continue;let l=t.get(r.parent);l?l.push(r):t.set(r.parent,[r])}let a=new Map,n=new Set,i=(r,l)=>{if(n.has(r))return;n.add(r);let o=t.get(r);if(!o||o.length===0)return;let s=o.map(f=>{let b=f.done??[0,1],w=i(f.id,f.mode??"serial");if(w)return a.set(f.id,w),{task:f,measure:w};let T=f.status==="done"?1:Math.min(1,b[0]/b[1]),M={done:T,active:0,pending:0,blocked:0};M[av(f.status)]=1-T;let R={progress:T,status:f.status,remaining:f.status==="done"?0:f.remaining??null,parts:M};return a.set(f.id,R),{task:f,measure:R}}),u=Math.max(...o.map(f=>f.timeShare??1)),c=s.reduce((f,{task:b})=>f+(b.timeShare??1)/u,0),d=s.map(({measure:f})=>f.status),p=d.every(f=>f==="done")?"done":d.includes("active")?"active":d.includes("blocked")?"blocked":d.includes("paused")?"paused":"pending",h=p==="done"?1:Math.min(.9999,s.reduce((f,{task:b,measure:w})=>f+(b.timeShare??1)/u*w.progress,0)/Math.max(1e-4,c)),y=s.map(({measure:f})=>f.remaining??0),x=s.some(({measure:f})=>f.remaining===null)?null:l==="parallel"?Math.max(...y):y.reduce((f,b)=>f+b,0),C={done:h,active:0,pending:0,blocked:0};for(let{task:f,measure:b}of s){let w=(f.timeShare??1)/u/Math.max(1e-4,c);for(let T of tp)C[T]+=w*b.parts[T]}C.done=h;let g=C.active+C.pending+C.blocked;if(g>0)for(let f of["active","pending","blocked"])C[f]=C[f]/g*(1-h);else C[av(p)]=1-h;let m={progress:h,status:p,remaining:x,parts:C};return a.set(r,m),m};return i(null,"serial"),a}function Ns({timeline:e,running:t=!1,title:a,locale:n="zh",collapsible:i=!1,defaultCollapsed:r=!1,autoCollapseOnComplete:l=!1,suppressEmptyWorkingPill:o=!1,className:s}){let u=(0,st.useMemo)(()=>op(e),[e]),[c,d]=(0,st.useState)(()=>new Set),p=(0,st.useMemo)(()=>{if(!u||u.trees.length===0)return null;if(u.activeTreeId){let S=u.trees.find(D=>D.id===u.activeTreeId);if(S)return S}return u.trees[u.trees.length-1]??null},[u]),h=(0,st.useMemo)(()=>p?p.tasks.filter(S=>S.status!=="retired"):[],[p]),y=(0,st.useMemo)(()=>A2(h),[h]),x=(0,st.useMemo)(()=>{let S=new Map;for(let D of h){let _=S.get(D.parent);_?_.push(D):S.set(D.parent,[D])}return S},[h]),C=(0,st.useMemo)(()=>{let S=new Map,D=z=>{let L=S.get(z);if(L)return L;let $=x.get(z)??[];if($.length===0){let K={done:h.find(et=>et.id===z)?.status==="done"?1:0,total:1};return S.set(z,K),K}let ee=0,ge=0;for(let ae of $){let K=D(ae.id);ee+=K.done,ge+=K.total}let F={done:ee,total:ge};return S.set(z,F),F},_=0,se=0;for(let z of h)(x.get(z.id)??[]).length===0&&(se+=1,z.status==="done"&&(_+=1)),D(z.id);return{cache:S,allDone:_,allTotal:se}},[h,x]),g=h.length>0&&(y.get(null)?.status==="done"||C.allTotal>0&&C.allDone>=C.allTotal),[m,f]=(0,st.useState)(()=>i&&(r||l&&!t&&g)),b=(0,st.useRef)(t),w=(0,st.useRef)(g),T=(0,st.useRef)(!1);(0,st.useEffect)(()=>{let S=b.current,D=w.current;if(b.current=t,w.current=g,!(!i||!l)){if(S&&!t){f(!0);return}if(!S&&t&&!T.current){f(!1);return}!t&&!D&&g&&f(!0)}},[t,g,i,l]);let M=(0,st.useCallback)(()=>{T.current=!0,f(S=>!S)},[]),R=(0,st.useCallback)(S=>{d(D=>{let _=new Set(D);return _.has(S)?_.delete(S):_.add(S),_})},[]);if(!p||h.length===0)return t?o?null:(0,Y.jsx)("div",{className:"dui-inline-working",role:"status","aria-live":"polite",children:(0,Y.jsx)(Nl,{active:!0,children:n==="en"?"Thinking":"\u601D\u8003\u4E2D"})}):null;let q=y.get(null)??{progress:0,status:t?"active":"pending",remaining:null,parts:{done:0,active:0,pending:1,blocked:0}},j=Math.round(q.progress*100),X=Math.min(1,q.parts.done+q.parts.active),H=x.get(null)??[],ie=H.length===1?H[0]:void 0,G=ie!==void 0&&(x.get(ie.id)?.length??0)>0&&p.title!==void 0&&ie.title.trim()===p.title.trim()?x.get(ie.id)??[]:H,J=a||p.title||(n==="en"?"Execution steps":"\u6267\u884C\u6B65\u9AA4"),oe=S=>n==="en"?S==="blocked"?"Blocked":S==="paused"?"Paused":S:S==="blocked"?"\u5DF2\u963B\u585E":S==="paused"?"\u5DF2\u6682\u505C":S,re=S=>S==="done"?(0,Y.jsx)("span",{className:"dui-step-icon","data-status":"done","aria-hidden":"true",children:(0,Y.jsx)(gr,{size:10})}):S==="active"?(0,Y.jsx)("span",{className:"dui-step-icon","data-status":"active","aria-hidden":"true",children:(0,Y.jsx)(pr,{size:13})}):S==="blocked"||S==="paused"?(0,Y.jsx)("span",{className:"dui-step-icon","data-status":S,"aria-hidden":"true",children:(0,Y.jsx)("span",{className:"dui-dot","data-state":S==="blocked"?"error":"warn"})}):(0,Y.jsx)("span",{className:"dui-step-icon","data-status":"pending","aria-hidden":"true"}),Q=(S,D,_=!1)=>{let se=x.get(S.id)??[],z=se.length>0,$=(y.get(S.id)??{progress:S.status==="done"?1:0,status:S.status,remaining:S.remaining??null,parts:{done:0,active:0,pending:1,blocked:0}}).status,ee=z&&c.has(S.id),ge=C.cache.get(S.id),F=z&&S.mode==="parallel"&&se.length>1,ae=!z&&!!S.note&&($==="active"||$==="blocked"||$==="paused"),K=(0,Y.jsxs)(Y.Fragment,{children:[re($),(0,Y.jsxs)("div",{className:"dui-step-content",children:[(0,Y.jsxs)("div",{className:"dui-step-primary",children:[(0,Y.jsx)("span",{className:z||$==="active"?"dui-step-title dui-step-title-strong":"dui-step-title",title:S.title,children:S.title}),z&&S.mode==="parallel"&&(0,Y.jsxs)("span",{className:"dui-pill","data-tone":"accent",children:[(0,Y.jsx)($1,{size:10}),(0,Y.jsx)("span",{children:n==="en"?"Parallel":"\u5E76\u884C"})]}),(0,Y.jsxs)("span",{className:"dui-step-meta dui-num",children:[!z&&($==="blocked"||$==="paused")&&(0,Y.jsx)("span",{className:"dui-pill","data-tone":$==="blocked"?"danger":"warn",children:oe($)}),z&&ge&&(0,Y.jsxs)("span",{children:[ge.done,"/",ge.total]}),z&&(0,Y.jsx)("span",{className:"dui-step-caret","data-open":ee?void 0:"true","aria-hidden":"true",children:(0,Y.jsx)(Xd,{size:12})})]})]}),ae&&(0,Y.jsx)("span",{className:"dui-step-note",title:S.note,children:S.note})]})]}),et=z?(0,Y.jsx)("button",{type:"button",className:"dui-step-row dui-step-row-btn","data-status":$==="active"&&D>0?"active":$==="blocked"?"blocked":void 0,"aria-expanded":!ee,onClick:()=>R(S.id),children:K}):(0,Y.jsx)("div",{className:"dui-step-row","data-status":$,children:K}),U=se.length>0?(0,Y.jsx)("div",{className:"dui-collapse","data-open":ee?void 0:"true",children:(0,Y.jsx)("div",{className:"dui-collapse-body",children:F?(0,Y.jsx)("div",{className:"dui-step-parallel-grid",children:se.map((k,O)=>(0,Y.jsxs)("div",{className:"dui-step-lane",children:[(0,Y.jsxs)("div",{className:"dui-step-lane-caption",children:[(0,Y.jsx)($1,{size:10}),(0,Y.jsx)("span",{children:n==="en"?`Branch ${O+1}`:`\u5206\u652F ${O+1}`})]}),Q(k,D+1,!0)]},k.id))}):(0,Y.jsx)("div",{className:"dui-step-children",children:se.map(k=>Q(k,D+1,!1))})})}):null;return _?(0,Y.jsxs)("div",{children:[et,U]},S.id):(0,Y.jsxs)("div",{className:"dui-step-group",children:[et,U]},S.id)},te=n==="en"?`${C.allDone}/${C.allTotal} steps`:`${C.allDone}/${C.allTotal} \u6B65`,de=i&&m;return(0,Y.jsx)("div",{className:s?`dui-step-wrap ${s}`:"dui-step-wrap","data-collapsed":de?"true":void 0,role:"region","aria-label":J,children:de?(0,Y.jsxs)("button",{type:"button",className:"dui-step-compact-strip","aria-expanded":!1,onClick:M,children:[(0,Y.jsxs)("span",{className:"dui-step-overview-left",children:[(0,Y.jsx)("span",{className:"dui-step-caret","aria-hidden":"true",children:(0,Y.jsx)(Xd,{size:12})}),(0,Y.jsx)("span",{className:"dui-step-compact-title",title:J,children:J}),(0,Y.jsx)("span",{className:"dui-step-compact-sep","aria-hidden":"true",children:"\xB7"}),(0,Y.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[te," \xB7 ",j,"%"]})]}),(0,Y.jsx)("span",{className:"dui-progress-track dui-progress-track-inline",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":j,"aria-label":J,children:tp.map(S=>(0,Y.jsx)("span",{className:"dui-progress-seg","data-part":S,style:{width:`${Math.max(0,Math.min(1,q.parts[S]))*100}%`}},S))})]}):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)("div",{className:"dui-step-overview",children:[i?(0,Y.jsxs)("button",{type:"button",className:"dui-step-overview-toggle","aria-expanded":!0,onClick:M,children:[(0,Y.jsxs)("span",{className:"dui-step-overview-left",children:[(0,Y.jsx)("span",{className:"dui-step-caret","data-open":"true","aria-hidden":"true",children:(0,Y.jsx)(Xd,{size:12})}),(0,Y.jsx)("span",{className:"dui-step-plan-title",title:J,children:J})]}),(0,Y.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[te," \xB7 ",j,"%"]})]}):(0,Y.jsxs)("div",{className:"dui-step-overview-top",children:[(0,Y.jsx)("span",{className:"dui-step-plan-title",title:J,children:J}),(0,Y.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[te," \xB7 ",j,"%"]})]}),(0,Y.jsxs)("div",{className:"dui-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":j,"aria-label":J,children:[tp.map(S=>(0,Y.jsx)("span",{className:"dui-progress-seg","data-part":S,style:{width:`${Math.max(0,Math.min(1,q.parts[S]))*100}%`}},S)),(q.status==="active"||t)&&X>0&&(0,Y.jsx)("span",{className:"dui-progress-shimmer",style:{width:`${X*100}%`}})]})]}),(0,Y.jsx)("div",{className:"dui-collapse","data-open":"true",children:(0,Y.jsx)("div",{className:"dui-collapse-body",children:(0,Y.jsx)("div",{className:"dui-step-list",role:"tree","aria-label":J,children:G.map(S=>Q(S,0,!1))})})})]})})}var Al=16e3,N2=.25;function T2(e,t,a=Al){if(e.length===0||t<=0)return new Float32Array(0);if(t===a)return e;let n=t/a,i=Math.max(1,Math.round(e.length/n)),r=new Float32Array(i);for(let l=0;l<i;l+=1){let o=l*n,s=Math.floor(o),u=Math.min(s+1,e.length-1),c=o-s;r[l]=e[s]*(1-c)+e[u]*c}return r}function M2(e,t=Al){let r=e.length*2,l=new ArrayBuffer(44+r),o=new DataView(l),s=(c,d)=>{for(let p=0;p<d.length;p+=1)o.setUint8(c+p,d.charCodeAt(p))};s(0,"RIFF"),o.setUint32(4,36+r,!0),s(8,"WAVE"),s(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,1,!0),o.setUint32(24,t,!0),o.setUint32(28,t*1*2,!0),o.setUint16(32,1*2,!0),o.setUint16(34,16,!0),s(36,"data"),o.setUint32(40,r,!0);let u=44;for(let c=0;c<e.length;c+=1){let d=Math.max(-1,Math.min(1,e[c])),p=d<0?Math.round(d*32768):Math.round(d*32767);o.setInt16(u,p,!0),u+=2}return new Uint8Array(l)}function D2(e){let a=[];for(let n=0;n<e.length;n+=32768){let i=e.subarray(n,Math.min(n+32768,e.length)),r="";for(let l=0;l<i.length;l+=1)r+=String.fromCharCode(i[l]);a.push(r)}return btoa(a.join(""))}function z2(e){let t=0;for(let i of e)t+=i.length;let a=new Float32Array(t),n=0;for(let i of e)a.set(i,n),n+=i.length;return a}async function R2(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),a=window.AudioContext||window.webkitAudioContext;if(!a){for(let c of t.getTracks())c.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let n=new a;if(n.state==="suspended")try{await n.resume()}catch{}let i=n.createMediaStreamSource(t),r=n.createScriptProcessor(4096,1,1),l=n.createGain();l.gain.value=0;let o=[],s=!0;r.onaudioprocess=c=>{if(!s)return;let d=c.inputBuffer.getChannelData(0),p=new Float32Array(d.length);if(p.set(d),o.push(p),e){let h=0;for(let x=0;x<d.length;x+=1)h+=d[x]*d[x];let y=Math.sqrt(h/Math.max(1,d.length));e(Math.min(1,y*5))}},i.connect(r),r.connect(l),l.connect(n.destination);let u=()=>{s=!1;try{r.disconnect()}catch{}try{i.disconnect()}catch{}try{l.disconnect()}catch{}for(let c of t.getTracks())try{c.stop()}catch{}try{n.close()}catch{}};return{cancel:()=>{u()},stop:async()=>{let c=n.sampleRate||48e3;u();let d=z2(o),p=T2(d,c,Al),h=p.length/Al;if(h<N2)throw new Error("RECORDING_TOO_SHORT");let y=M2(p,Al);return{audioBase64:D2(y),durationSeconds:h,byteLength:y.byteLength}}}}var nv=320,B2=2800,O2=[.55,.95,.72,1,.6];function iv(e){return e||(typeof globalThis>"u"?void 0:globalThis.DSHApp?.stt)}function ws(e){if(!e||typeof e!="object")return"";let t=e,a=t.value&&typeof t.value=="object"?t.value:null,n=t.text??t.transcript??a?.text??a?.transcript??"";return typeof n=="string"?n.trim():""}function _2({onTranscript:e,transcribeAudio:t,sttHelper:a,available:n,disabled:i=!1,compact:r=!1,iconOnly:l=!1,mode:o="hybrid",locale:s="zh",className:u}){let[c,d]=(0,Ne.useState)("idle"),[p,h]=(0,Ne.useState)("hold"),[y,x]=(0,Ne.useState)(0),[C,g]=(0,Ne.useState)(0),[m,f]=(0,Ne.useState)(null),b=(0,Ne.useRef)(null),w=(0,Ne.useRef)("idle"),T=(0,Ne.useRef)("hold"),M=(0,Ne.useRef)(0),R=(0,Ne.useRef)(0),q=(0,Ne.useRef)("none"),j=(0,Ne.useRef)(null),X=(0,Ne.useRef)(null),H=(0,Ne.useRef)(null);w.current=c,T.current=p;let ie=iv(a),B=!!(ie?.recordStart&&ie?.recordStop),G=!!ie?.startRecording,J=typeof navigator<"u"&&!!navigator.mediaDevices?.getUserMedia&&!!(t||ie?.transcribe),oe=n!==void 0?n:B||G||J,re=(0,Ne.useCallback)(()=>{j.current!==null&&(window.clearInterval(j.current),j.current=null),X.current!==null&&(window.clearInterval(X.current),X.current=null)},[]),Q=(0,Ne.useCallback)(()=>{H.current!==null&&(window.clearTimeout(H.current),H.current=null)},[]),te=(0,Ne.useCallback)((U,k)=>{Q(),f({short:U,detail:k||U}),d("error"),H.current=window.setTimeout(()=>{f(null),d(O=>O==="error"?"idle":O)},B2)},[Q]);(0,Ne.useEffect)(()=>()=>{re(),Q(),b.current?.cancel().catch(()=>{}),b.current=null},[re,Q]);let de=(0,Ne.useCallback)(async()=>{let U=iv(a);if(U?.recordStart&&U?.recordStop){let O=await U.recordStart();if(O&&O.ok===!1)throw new Error("HELPER_MIC_START_FAILED");return U.recordLevel&&(X.current=window.setInterval(()=>{U.recordLevel?.().then(I=>{I&&typeof I.level=="number"&&x(Math.max(0,Math.min(1,I.level)))}).catch(()=>{})},100)),{stop:async()=>{let I=await U.recordStop({transcribe:!t}),W=ws(I);if(W)return W;if(I?.wavBase64&&t)return(await t(I.wavBase64)).trim();if(I?.wavBase64&&U.transcribe)return ws(await U.transcribe({wavBase64:I.wavBase64}));if(I?.durationMs!==void 0&&I.durationMs<250)throw new Error("RECORDING_TOO_SHORT");return""},cancel:async()=>{await U.recordCancel?.().catch(()=>{})}}}if(U?.startRecording&&!t){let O=await U.startRecording({onLevel:I=>x(Math.max(0,Math.min(1,I)))});return{stop:async()=>ws(await O.stop()),cancel:async()=>{await O.cancel().catch(()=>{})}}}let k=await R2(O=>{x(O)});return{stop:async()=>{let O=await k.stop();if(t)return(await t(O.audioBase64)).trim();if(U?.transcribe)return ws(await U.transcribe({wavBase64:O.audioBase64}));throw new Error("SPEECH_UNAVAILABLE")},cancel:async()=>{k.cancel()}}},[a,t]),S=(0,Ne.useCallback)(async()=>{re();let U=b.current;if(b.current=null,!U){d("idle"),g(0),x(0);return}d("transcribing"),x(0);try{let k=(await U.stop()).trim();k?(f(null),d("idle"),e(k)):te(s==="en"?"No speech detected":"\u672A\u8BC6\u522B\u5230\u8BED\u97F3")}catch(k){let O=k instanceof Error?k.message:String(k);O==="RECORDING_TOO_SHORT"?te(s==="en"?"Too short":"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED"):O==="SPEECH_UNAVAILABLE"?te(s==="en"?"Voice unavailable":"\u8BED\u97F3\u4E0D\u53EF\u7528"):te(s==="en"?"Transcription failed":"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",O)}finally{g(0)}},[re,s,e,te]),D=(0,Ne.useCallback)(()=>{re(),Q(),w.current==="starting"&&(q.current="cancel");let U=b.current;b.current=null,U&&U.cancel().catch(()=>{}),f(null),d("idle"),x(0),g(0)},[Q,re]),_=(0,Ne.useCallback)(async U=>{if(!(i||!oe)&&!(w.current!=="idle"&&w.current!=="error")){Q(),f(null),x(0),g(0),h(U),T.current=U,q.current="none",M.current=Date.now(),d("starting");try{let k=await de(),O=q.current;if(q.current="none",O==="cancel"){re(),await k.cancel().catch(()=>{}),d("idle");return}if(b.current=k,R.current=Date.now(),O==="finish"){await S();return}O==="lock"&&(h("locked"),T.current="locked"),d("recording"),j.current=window.setInterval(()=>{g((Date.now()-R.current)/1e3)},100)}catch(k){re(),q.current="none";let O=k instanceof Error?k.message:String(k);/Permission|NotAllowed|denied/i.test(O)?te(s==="en"?"Mic denied":"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",O):te(s==="en"?"Mic unavailable":"\u9EA6\u514B\u98CE\u4E0D\u53EF\u7528",O)}}},[oe,Q,re,i,S,s,te,de]);(0,Ne.useEffect)(()=>{if(c!=="recording"||p!=="locked")return;let U=k=>{k.key==="Escape"&&(k.preventDefault(),D())};return window.addEventListener("keydown",U),()=>window.removeEventListener("keydown",U)},[c,p,D]);let se=(0,Ne.useCallback)(U=>{if(!(U.button!==0&&U.pointerType==="mouse")&&(U.preventDefault(),!(i||!oe||w.current==="transcribing"))){if(w.current==="recording"&&T.current==="locked"){S();return}if(w.current==="starting"&&T.current==="locked"){D();return}if(o==="toggle"){_("locked");return}try{U.currentTarget.setPointerCapture(U.pointerId)}catch{}_("hold")}},[_,D,oe,i,S,o]),z=(0,Ne.useCallback)(U=>{try{U.currentTarget.hasPointerCapture(U.pointerId)&&U.currentTarget.releasePointerCapture(U.pointerId)}catch{}if(o==="toggle"||T.current==="locked")return;let k=Date.now()-M.current;if(w.current==="starting"){o==="hybrid"&&k<nv?(q.current="lock",h("locked"),T.current="locked"):q.current="cancel";return}w.current==="recording"&&(o==="hybrid"&&k<nv?(h("locked"),T.current="locked"):S())},[S,o]),L=(0,Ne.useCallback)(U=>{if(U.key==="Escape"&&(w.current==="recording"||w.current==="starting")){U.preventDefault(),D();return}(U.key===" "||U.key==="Enter")&&!U.repeat&&(U.preventDefault(),w.current==="recording"?S():(w.current==="idle"||w.current==="error")&&_(o==="hold"?"hold":"locked"))},[_,D,S,o]),$=(0,Ne.useCallback)(U=>{o==="hold"&&(U.key===" "||U.key==="Enter")&&(U.preventDefault(),w.current==="recording"&&S())},[S,o]),ee=c==="recording"&&p==="locked",ge=c==="recording"&&p==="hold",F=oe?c==="recording"?ee?"recording-locked":"recording":c:"unavailable",ae=s==="en"?o==="hold"?"Hold to speak":o==="toggle"?"Voice":"Tap or hold":o==="hold"?"\u6309\u4F4F\u8BF4\u8BDD":o==="toggle"?"\u70B9\u51FB\u8BF4\u8BDD":"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",K=oe?c==="error"&&m?m.detail:ee?s==="en"?"Click to finish (Esc cancels)":"\u70B9\u51FB\u5B8C\u6210\uFF08Esc \u53D6\u6D88\uFF09":ge?s==="en"?"Release to transcribe":"\u677E\u5F00\u5B8C\u6210\u8BC6\u522B":s==="en"?"Hold to speak or tap to lock recording":"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3":s==="en"?"Voice input unavailable":"\u8BED\u97F3\u8F93\u5165\u6682\u4E0D\u53EF\u7528",et=["dui-voice-capsule",r?"dui-voice-capsule-compact":"",l&&c==="idle"?"dui-voice-capsule-icon":"",u||""].filter(Boolean).join(" ");return(0,Le.jsxs)("span",{className:et,"data-state":F,title:K,children:[(0,Le.jsx)("button",{type:"button",className:"dui-voice-main",disabled:i||!oe||c==="transcribing","aria-label":K,"aria-pressed":c==="recording",onPointerDown:se,onPointerUp:z,onPointerCancel:()=>{T.current!=="locked"&&D()},onKeyDown:L,onKeyUp:$,children:c==="starting"||c==="transcribing"?(0,Le.jsxs)(Le.Fragment,{children:[(0,Le.jsx)(pr,{size:13}),(0,Le.jsx)("span",{className:"dui-voice-text",children:c==="starting"?s==="en"?"Starting\u2026":"\u51C6\u5907\u4E2D\u2026":s==="en"?"Transcribing\u2026":"\u8BC6\u522B\u4E2D\u2026"})]}):c==="recording"?(0,Le.jsxs)(Le.Fragment,{children:[ee?(0,Le.jsx)("span",{className:"dui-voice-stop-dot","aria-hidden":"true",children:(0,Le.jsx)($d,{size:8})}):(0,Le.jsx)("span",{className:"dui-voice-rec-dot","aria-hidden":"true"}),(0,Le.jsx)("span",{className:"dui-voice-bars","aria-hidden":"true",children:O2.map((U,k)=>{let O=Math.round(4+Math.min(1,y*U+.14)*10);return(0,Le.jsx)("span",{className:"dui-voice-bar",style:{height:`${O}px`}},k)})}),(0,Le.jsxs)("span",{className:"dui-voice-timer dui-num",children:[C.toFixed(1),"s"]}),(0,Le.jsx)("span",{className:"dui-voice-hint",children:ee?s==="en"?"Done":"\u70B9\u51FB\u5B8C\u6210":s==="en"?"Release":"\u677E\u5F00\u5B8C\u6210"})]}):c==="error"&&m?(0,Le.jsxs)(Le.Fragment,{children:[(0,Le.jsx)(Jy,{size:13}),(0,Le.jsx)("span",{className:"dui-voice-text",role:"alert",children:m.short})]}):(0,Le.jsxs)(Le.Fragment,{children:[(0,Le.jsx)(Qy,{size:14}),!l&&(0,Le.jsx)("span",{className:"dui-voice-text",children:oe?ae:s==="en"?"No mic":"\u8BED\u97F3\u4E0D\u53EF\u7528"})]})}),ee&&(0,Le.jsx)("button",{type:"button",className:"dui-voice-cancel","aria-label":s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",title:s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",onClick:U=>{U.stopPropagation(),D()},children:(0,Le.jsx)(rp,{size:11})})]})}function ui(e,t){let a=String(e??"");if(!a)return"";if(a=a.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi,"").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi,"").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*$/gi,"").replace(/<command-message\b[^>]*>[\s\S]*$/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*$/gi,""),t?.unwrapUserWrapper!==!1){let n=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*\n?([\s\S]+)$/.exec(a);n&&n[1].trim().length>0&&(a=n[1])}return a.replace(/\n{3,}/g,`

`).trim()}function fr(e){if(!(e==null||e==="")){if(typeof e=="string")return e;try{return JSON.stringify(e,null,2)}catch{return String(e)}}}function mv(e,t){if(t)return"error";let a=typeof e=="string"?e.toLowerCase().trim():"";return a==="running"||a==="pending"||a==="in_progress"||a==="executing"?"running":a==="error"||a==="failed"||a==="rejected"?"error":"done"}function vv(e,t){return On(e,t)}function Es(e){if(!e)return!1;let t=e.trim();return t.startsWith("{")&&(t.endsWith("}")||/"(?:code|description|script|source)"\s*:/.test(t))}function L2(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let a=e,n=typeof a.name=="string"&&a.name.trim()||typeof a.toolName=="string"&&a.toolName.trim()||typeof a.tool=="string"&&a.tool.trim()||"tool",i=typeof a.id=="string"&&a.id||typeof a.callId=="string"&&a.callId||typeof a.toolCallId=="string"&&a.toolCallId||t,r=a.input??a.args??a.arguments,l=a.output??a.result??a.content??a.error,o=a.durationMs??a.duration_ms??a.elapsedMs,s=typeof o=="number"&&Number.isFinite(o)&&o>=0?o:void 0,u=r!==void 0?fr(r):void 0,c=l!==void 0?fr(l):void 0,d=typeof a.summary=="string"&&a.summary.trim()||vv(n,r);return{id:i,name:n,...d?{summary:d}:{},...u!==void 0?{input:u}:{},...c!==void 0?{output:c}:{},status:mv(a.status,!!(a.isError??a.is_error??a.error)),...s!==void 0?{durationMs:s}:{}}}function ap(e,t){if(!Array.isArray(e)||e.length===0)return;let a=[];return e.forEach((n,i)=>{let r=L2(n,`${t}-sub-${i}`);r&&a.push(r)}),a.length>0?a:void 0}function np(e,t){if(!e||e.length===0)return t;if(!t||t.length===0)return e;let a=new Map,n=[];for(let i of e){let r={...i};a.set(r.id,r),n.push(r)}for(let i of t){let r=a.get(i.id);if(r)r.name==="tool"&&i.name&&i.name!=="tool"&&(r.name=i.name),!r.summary&&i.summary&&(r.summary=i.summary),!r.input&&i.input&&(r.input=i.input),i.output&&!r.output&&(r.output=i.output),r.durationMs===void 0&&i.durationMs!==void 0&&(r.durationMs=i.durationMs),i.status==="error"?r.status="error":r.status!=="error"&&i.status==="done"&&(r.status="done");else{let l={...i};a.set(l.id,l),n.push(l)}}return n}function rv(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let a=e,n=a.function&&typeof a.function=="object"&&!Array.isArray(a.function)?a.function:null,i=typeof a.name=="string"&&a.name.trim()||typeof a.toolName=="string"&&a.toolName.trim()||typeof n?.name=="string"&&n.name.trim()||"tool",r=typeof a.id=="string"&&a.id||typeof a.callId=="string"&&a.callId||typeof a.toolCallId=="string"&&a.toolCallId||typeof a.tool_call_id=="string"&&a.tool_call_id||t,l=a.input??a.args??a.arguments??n?.arguments,o=a.output??a.result??a.content??a.error,s=a.durationMs??a.duration_ms??a.elapsedMs,u=typeof s=="number"&&Number.isFinite(s)&&s>=0?s:void 0,c=l!==void 0?fr(l):void 0,d=o!==void 0?fr(o):void 0,p=typeof a.code=="string"&&a.code.trim().length>0?a.code.replace(/\r\n/g,`
`):void 0,h=typeof a.summary=="string"&&a.summary.trim()?a.summary.trim():void 0,y=ap(a.subCalls??a.sub_calls??a.ptcSubCalls??a.children,r),x=p,C=h&&!Es(h)?h:void 0;if(ma(i)==="code"){let g=Ml({name:i,summary:h,input:c,code:p});!x&&g.code&&(x=g.code),!C&&g.description&&(C=g.description)}return C||(C=vv(i,l)),{id:r,name:i,...C?{summary:C}:{},status:mv(a.status,!!(a.isError??a.is_error??a.error)),...u!==void 0?{durationMs:u}:{},...c!==void 0?{input:c}:{},...d!==void 0?{output:d}:{},...x!==void 0?{code:x}:{},...y?{subCalls:y}:{}}}function H2(e,t){(e.name==="tool"||!e.name)&&t.name&&t.name!=="tool"&&(e.name=t.name),(!e.summary||Es(e.summary))&&t.summary&&!Es(t.summary)&&(e.summary=t.summary),!e.input&&t.input&&(e.input=t.input),!e.output&&t.output&&(e.output=t.output),!e.code&&t.code&&(e.code=t.code),e.durationMs===void 0&&t.durationMs!==void 0&&(e.durationMs=t.durationMs),t.status==="error"?e.status="error":e.status!=="error"&&t.status==="done"&&(e.status="done");let a=np(e.subCalls,t.subCalls);if(a&&a.length>0&&(e.subCalls=a),ma(e.name)==="code"){let n=Ml(e);!e.code&&n.code&&(e.code=n.code),(!e.summary||Es(e.summary))&&n.description&&(e.summary=n.description)}}function U2(e){if(!Array.isArray(e)||e.length===0)return[];let t=[];return e.forEach((a,n)=>{if(!a||typeof a!="object"||Array.isArray(a))return;let i=a,r=typeof i.content=="string"?i.content.trim():"",l=typeof i.label=="string"&&i.label.trim()?i.label.trim():"";if(!r&&!l)return;let o=Array.isArray(i.tags)?i.tags.filter(s=>typeof s=="string"&&s.trim().length>0):void 0;t.push({id:typeof i.id=="string"&&i.id||`ctx-rec-${n}`,label:l||(o?.[0]??"context"),...o&&o.length>0?{tags:o}:{},content:r})}),t}function ci(e,t){if(t.length===0)return e;let a=new Set(e.map(i=>`${i.label}::${i.content}`)),n=[...e];for(let i of t){let r=`${i.label}::${i.content}`;a.has(r)||(a.add(r),n.push(i))}return n}function j2(e){if(!Array.isArray(e)||e.length===0)return;let t=[];for(let a of e){if(!a||typeof a!="object"||Array.isArray(a))continue;let n=a,i=n.kind;(i==="svg"||i==="html"||i==="diagram"||i==="chart"||i==="dsh-ui")&&typeof n.content=="string"&&t.push({kind:i,content:n.content,...typeof n.title=="string"?{title:n.title}:{},...typeof n.caption=="string"?{caption:n.caption}:{},...typeof n.aspectRatio=="string"?{aspectRatio:n.aspectRatio}:{},...typeof n.height=="number"?{height:n.height}:{},...typeof n.rawLanguage=="string"?{rawLanguage:n.rawLanguage}:{},...typeof n.closed=="boolean"?{closed:n.closed}:{}})}return t.length>0?t:void 0}function bv(e){let t=[],a=new Map,n=[];return e.forEach((i,r)=>{if(!i||typeof i!="object")return;let l=typeof i.role=="string"?i.role.toLowerCase().trim():"",o=!!(i.isMeta??i.is_meta??i.meta);if(l==="tool"||l==="tool_result"){let S=typeof i.toolCallId=="string"&&i.toolCallId||typeof i.tool_call_id=="string"&&i.tool_call_id||typeof i.tool_use_id=="string"&&i.tool_use_id||typeof i.callId=="string"&&i.callId||"",D=S?a.get(S):void 0;if(D){let _=fr(i.output??i.content??i.result??i.text);_&&(D.output=_),i.isError||i.is_error||i.error?D.status="error":D.status==="running"&&(D.status="done");let se=i.durationMs??i.duration_ms;typeof se=="number"&&Number.isFinite(se)&&se>=0&&(D.durationMs=se);let z=ap(i.subCalls??i.sub_calls??i.ptcSubCalls,D.id);z&&(D.subCalls=np(D.subCalls,z))}return}if(l!=="user"&&l!=="assistant"&&l!=="system")return;let s=[],u=[],c=new Set,d=[],p=new Map,h=S=>{let D=S.trim();!D||c.has(D)||(c.add(D),u.push(D))},y=S=>{let D=p.get(S.id);D?H2(D,S):(d.push(S),p.set(S.id,S),a.set(S.id,S))},x=i.reasoningDurationMs??i.reasoning_duration_ms,C=typeof x=="number"&&Number.isFinite(x)&&x>=0?x:void 0,g=typeof i.text=="string"?i.text:"",m=g.trim().length>0;m&&s.push(g),typeof i.content=="string"?!m&&i.content.length>0&&s.push(i.content):Array.isArray(i.content)&&i.content.forEach((S,D)=>{if(typeof S=="string"){!m&&S.length>0&&s.push(S);return}if(!S||typeof S!="object")return;let _=S,se=typeof _.type=="string"?_.type.toLowerCase():"";if(se==="text"||se==="output_text"||se==="input_text")!m&&typeof _.text=="string"&&_.text.length>0&&s.push(_.text);else if(se==="thinking"||se==="reasoning"){let z=typeof _.thinking=="string"&&_.thinking||typeof _.reasoning=="string"&&_.reasoning||typeof _.text=="string"&&_.text||"";z&&h(z);let L=_.durationMs??_.duration_ms;C===void 0&&typeof L=="number"&&Number.isFinite(L)&&L>=0&&(C=L)}else if(se==="tool_use"||se==="tool-call"||se==="tool_call"){let z=rv(_,`tool-${r}-${D}`);z&&y(z)}else if(se==="tool_result"||se==="tool-result"){let z=typeof _.tool_use_id=="string"&&_.tool_use_id||typeof _.toolCallId=="string"&&_.toolCallId||typeof _.tool_call_id=="string"&&_.tool_call_id||"",L=z?a.get(z):void 0;if(L){let $=fr(_.output??_.content??_.result);$&&(L.output=$),_.is_error||_.isError?L.status="error":L.status==="running"&&(L.status="done");let ee=_.durationMs??_.duration_ms;typeof ee=="number"&&Number.isFinite(ee)&&ee>=0&&(L.durationMs=ee);let ge=ap(_.subCalls??_.sub_calls??_.ptcSubCalls,L.id);ge&&(L.subCalls=np(L.subCalls,ge))}}});let f=typeof i.reasoning=="string"&&i.reasoning||typeof i.thinking=="string"&&i.thinking||typeof i.reasoning_content=="string"&&i.reasoning_content||typeof i.reasoningContent=="string"&&i.reasoningContent||"";if(f.trim()){let S=u.join(`

`).trim();f.trim()!==S&&h(f)}let b=i.tools??i.toolCalls??i.tool_calls;Array.isArray(b)&&b.forEach((S,D)=>{let _=rv(S,`tool-${r}-t${D}`);_&&y(_)});let w=s.join(`
`),T=U2(i.contextInjections??i.context_injections),M=Ss(w),R=ci(T,M),q=ui(w,{unwrapUserWrapper:l==="user"}),j=u.join(`

`).trim()||void 0,X=i.timeline??i.todoTimeline,H=j2(i.visuals),ie=typeof i.error=="string"&&i.error.trim()?i.error.trim():void 0,B=!!i.streaming,G=i.turnDurationMs??i.turn_duration_ms,J=typeof G=="number"&&Number.isFinite(G)&&G>=0?G:void 0,oe=i.durationMs??i.duration_ms??i.elapsedMs,re=typeof oe=="number"&&Number.isFinite(oe)&&oe>=0?oe:void 0;if(l==="user"||l==="system"){if(R.length>0&&(n=ci(n,R)),o||!q)return}else{let S=ci(n,R);if(n=[],!q&&!j&&d.length===0&&S.length===0&&!X&&(!H||H.length===0)&&!ie&&!B)return;let D=i.createdAt??i.created_at??i.timestamp,_=typeof D=="string"||typeof D=="number"?D:void 0,se=typeof i.id=="string"&&i.id||typeof i.messageId=="string"&&i.messageId||`msg-${r}`;t.push({id:se,role:"assistant",text:q,..._!==void 0?{createdAt:_}:{},...B?{streaming:!0}:{},...d.length>0?{tools:d}:{},...S.length>0?{contextInjections:S}:{},...re!==void 0?{durationMs:re}:{},...J!==void 0?{turnDurationMs:J}:{},...C!==void 0?{reasoningDurationMs:C}:{},...X!=null?{timeline:X}:{},...H?{visuals:H}:{},...ie?{error:ie}:{},...j?{reasoning:j}:{},...o?{isMeta:!0}:{}});return}let Q=i.createdAt??i.created_at??i.timestamp,te=typeof Q=="string"||typeof Q=="number"?Q:void 0,de=typeof i.id=="string"&&i.id||typeof i.messageId=="string"&&i.messageId||`msg-${r}`;t.push({id:de,role:l,text:q,...te!==void 0?{createdAt:te}:{},...o?{isMeta:!0}:{}})}),t}function F2(e){let t=[],a=[],n=[],i=()=>{if(a.length===0)return;let r=a;a=[];let l=r.map(B=>ui(B.text,{unwrapUserWrapper:!1})),o=r.some(B=>!!B.streaming),s=-1;for(let B=l.length-1;B>=0;B-=1)if(l[B].length>0){s=B;break}let u=s>=0&&r.slice(s+1).some(B=>!!(B.tools&&B.tools.length>0)),c=o&&u?-1:s,d=[],p,h,y,x,C,g,m=0,f=0,b=0,w=!1,T=new Set,M=[],R=new Set,q=(B,G,J)=>{let oe=`${B.label}::${B.content}`;R.has(oe)||(R.add(oe),d.push({id:`${G}:ctx:${B.id||J}`,kind:"context",item:B}))};n.length>0&&(n.forEach((B,G)=>{q(B,r[0].id,G)}),n=[]);let j=B=>{if(B)for(let G of B){let J=`${G.kind}::${G.title??""}::${G.content}`;T.has(J)||(T.add(J),M.push(G))}};r.forEach((B,G)=>{if(B.createdAt!==void 0){y=B.createdAt;let Q=typeof B.createdAt=="number"?B.createdAt:Date.parse(B.createdAt);Number.isFinite(Q)&&((C===void 0||Q<C)&&(C=Q),(g===void 0||Q>g)&&(g=Q))}B.timeline!==void 0&&B.timeline!==null&&(p=B.timeline),B.error&&(h=B.error),typeof B.turnDurationMs=="number"&&Number.isFinite(B.turnDurationMs)&&B.turnDurationMs>=0&&(x=x===void 0?B.turnDurationMs:Math.max(x,B.turnDurationMs)),typeof B.durationMs=="number"&&Number.isFinite(B.durationMs)&&B.durationMs>=0&&(m+=B.durationMs,f+=1),B.contextInjections&&B.contextInjections.length>0&&B.contextInjections.forEach((Q,te)=>{q(Q,B.id,te)});let J=Ss(B.text);J.length>0&&J.forEach((Q,te)=>{q(Q,`${B.id}:inline`,te)});let oe=B.reasoning?ui(B.reasoning,{unwrapUserWrapper:!1}):"";if(oe){let Q=!!(B.tools&&B.tools.length>0);d.push({id:`${B.id}:reasoning`,kind:"reasoning",text:oe,streaming:!!(B.streaming&&!l[G]&&!Q),...typeof B.reasoningDurationMs=="number"&&Number.isFinite(B.reasoningDurationMs)&&B.reasoningDurationMs>=0?{durationMs:B.reasoningDurationMs}:{}})}let re=l[G];re&&G!==c&&d.push({id:`${B.id}:thought`,kind:"thought",text:re,createdAt:B.createdAt}),B.tools&&B.tools.length>0&&B.tools.forEach((Q,te)=>{typeof Q.durationMs=="number"&&Number.isFinite(Q.durationMs)&&Q.durationMs>=0&&(b+=Q.durationMs,w=!0),d.push({id:`${B.id}:tool:${Q.id||te}`,kind:"tool",trace:Q})}),G===c&&j(B.visuals)}),r.forEach((B,G)=>{G!==c&&j(B.visuals)});let X=c>=0?l[c]:"",H=C!==void 0&&g!==void 0&&g>C?g-C:void 0,ie=x!==void 0?x:H!==void 0?H:f>0?m:w?b:void 0;!X&&d.length===0&&p===void 0&&M.length===0&&!h&&!o||t.push({kind:"assistant-turn",id:r[0].id,streaming:o,...h?{error:h}:{},...y!==void 0?{createdAt:y}:{},...ie!==void 0?{durationMs:ie}:{},workSteps:d,...p!==void 0?{timeline:p}:{},finalText:X,finalVisuals:M,messages:r})};for(let r of e)if(r.role==="user"){let l=ci(r.contextInjections?[...r.contextInjections]:[],Ss(r.text));l.length>0&&(n=ci(n,l));let o=ui(r.text,{unwrapUserWrapper:!0});if(r.isMeta||!o)continue;i(),t.push({kind:"user",id:r.id,message:r,text:o})}else if(r.role==="system"){let l=ci(r.contextInjections?[...r.contextInjections]:[],Ss(r.text));l.length>0&&(n=ci(n,l));let o=ui(r.text,{unwrapUserWrapper:!1});if(r.isMeta||!o)continue;i(),t.push({kind:"system",id:r.id,message:r,text:o})}else a.push(r);return i(),t}function V2(e){return e.status==="running"?!0:!!e.subCalls?.some(t=>t.status==="running")}function q2(e,t,a){let n=ma(e.name);if(n==="code"){let r=Ml(e),l=e.subCalls?[...e.subCalls].reverse().find(s=>s.status==="running"):void 0;if(l){let s=ma(l.name),u=r.description||On(l.name,l.summary??l.input);return{label:Bn(s,u,!1,t,a),activityKind:s}}let o=r.description||On(e.name,e.summary??e.input);return{label:Bn("code",o,!1,t,a),activityKind:"code"}}let i=On(e.name,e.summary??e.input);return{label:Bn(n,i,!1,t,a),activityKind:n}}function xv(e){let t=Math.max(0,Math.floor(e)),a=Math.floor(t/60),n=t%60;return`${String(a).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function yv(e,t,a){if(!e)return{label:Bn("thinking",void 0,!1,t,a),activityKind:"thinking",showSubagentPill:!1};let n=Math.max(0,Number(e.activeSubagents)||0),i=e.detail?.trim()||void 0;if(e.phase==="tool"&&e.toolName){let r=ma(e.toolName),l=On(e.toolName,i)??i;return{label:Bn(r,l,!1,t,a),activityKind:r,showSubagentPill:r!=="subagents"&&n>0}}if(e.phase==="subagent"||n>0){let r=i||(n>0?a==="en"?`${n} active`:`${n} \u4E2A\u5E76\u884C`:void 0);return{label:Bn("subagents",r,!1,t,a),activityKind:"subagents",showSubagentPill:!1}}return{label:Bn("thinking",void 0,!1,t,a),activityKind:"thinking",showSubagentPill:!1}}function dr(e){return e>=1e3?`${(e/1e3).toFixed(1)}s`:`${Math.round(e)}ms`}function As({activity:e,size:t=14}){switch(e){case"context":return(0,v.jsx)(dv,{size:t});case"thinking":return(0,v.jsx)(pv,{size:t});case"read":case"readImage":case"webFetch":return(0,v.jsx)(sv,{size:t});case"search":return(0,v.jsx)(cv,{size:t});case"write":case"edit":return(0,v.jsx)(hv,{size:t});case"commands":return(0,v.jsx)(e2,{size:t});case"code":return(0,v.jsx)(t2,{size:t});case"webSearch":return(0,v.jsx)(a2,{size:t});case"subagents":return(0,v.jsx)(n2,{size:t});case"plan":return(0,v.jsx)(i2,{size:t});case"questions":return(0,v.jsx)(fv,{size:t});default:return(0,v.jsx)(uv,{size:t})}}function wv(e){let t=e.trim();if(t.startsWith("{")&&t.endsWith("}")||t.startsWith("[")&&t.endsWith("]"))try{return JSON.stringify(JSON.parse(t),null,2)}catch{return e}return e}function G2({code:e,locale:t}){let[a,n]=(0,ye.useState)(!1),i=t==="en";return(0,v.jsxs)("div",{className:"dui-md-codewrap dui-l4-code",children:[(0,v.jsxs)("div",{className:"dui-md-codebar",children:[(0,v.jsx)("span",{className:"dui-md-codelang dui-mono",children:"TypeScript"}),(0,v.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":i?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{let l=typeof navigator<"u"?navigator.clipboard:void 0;l&&typeof l.writeText=="function"&&l.writeText(e).then(()=>{n(!0),setTimeout(()=>n(!1),1600)})},children:[a?(0,v.jsx)(gr,{size:12}):(0,v.jsx)(lp,{size:12}),(0,v.jsx)("span",{children:a?i?"Copied":"\u5DF2\u590D\u5236":i?"Copy":"\u590D\u5236"})]})]}),(0,v.jsx)("pre",{className:"dui-md-pre dui-l4-code-pre",children:(0,v.jsx)("code",{children:e})})]})}function I2({subCall:e,locale:t}){let[a,n]=(0,ye.useState)(e.status==="error"),i=t==="en",r=ma(e.name),l=Wd(e.name,t),o=On(e.name,e.summary??e.input)??"",s=!!(e.input||e.output),u=e.status==="running";return(0,v.jsxs)("div",{className:"dui-l4-subcall","data-status":e.status||"done","data-open":a?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l4-subcall-row",disabled:!s,"aria-expanded":s?a:void 0,onClick:()=>s&&n(c=>!c),children:[(0,v.jsxs)("span",{className:"dui-l4-subcall-icon","data-expandable":s?"true":void 0,"aria-hidden":"true",children:[(0,v.jsx)("span",{className:"dui-l4-subcall-icon-default",children:(0,v.jsx)(As,{activity:r,size:13})}),s&&(0,v.jsx)("span",{className:"dui-l4-subcall-icon-chevron",children:a?(0,v.jsx)(Tl,{size:12}):(0,v.jsx)(hr,{size:12})})]}),(0,v.jsx)("span",{className:"dui-l4-subcall-copy",children:u?(0,v.jsx)(Nl,{active:!0,className:"dui-l3-shimmer",children:o?`${l} \xB7 ${o}`:l}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l4-subcall-primary",children:l}),o&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,v.jsx)("span",{className:"dui-l4-subcall-detail",title:o,children:o})]})]})}),(e.status==="error"||e.durationMs!==void 0)&&(0,v.jsxs)("span",{className:"dui-l3-meta dui-num",children:[e.status==="error"&&(0,v.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":i?"Error":"\u5931\u8D25"}),e.durationMs!==void 0&&(0,v.jsx)("span",{className:"dui-l3-dur",children:dr(e.durationMs)})]})]}),s&&(0,v.jsx)("div",{className:"dui-collapse","data-open":a?"true":void 0,children:(0,v.jsx)("div",{className:"dui-collapse-body",children:(0,v.jsxs)("div",{className:"dui-l4-subcall-body",children:[e.input&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:i?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:wv(e.input)})})]}),e.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:i?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.output})})]})]})})})]})}function P2({step:e,locale:t,renderMath:a,renderVisualBlock:n,onCitationClick:i}){let r=e.kind==="tool"&&e.trace.status==="error",[l,o]=(0,ye.useState)(r),s=t==="en",u,c="",d="",p=!1,h,y,x=!1,C=e.kind==="tool"&&ma(e.trace.name)==="code",g=C?Ml(e.trace):null,m=e.kind==="tool"&&e.trace.subCalls?e.trace.subCalls:[],f=m.some(w=>w.status==="running");if(e.kind==="context")u=(0,v.jsx)(dv,{size:14}),c=s?"Context injection":"\u4E0A\u4E0B\u6587\u6CE8\u5165",d=e.item.label,x=!!(e.item.content||e.item.tags&&e.item.tags.length>0);else if(e.kind==="reasoning"){let w=!!e.streaming;u=(0,v.jsx)(pv,{size:14,className:w?"dui-thinking-pulse":void 0}),c=w?s?"Thinking":"\u601D\u8003\u4E2D":s?"Thinking":"\u601D\u8003",p=w,y=e.durationMs,x=e.text.trim().length>0}else if(e.kind==="thought"){u=(0,v.jsx)(fv,{size:14}),c=s?"Intermediate analysis":"\u4E2D\u95F4\u5206\u6790";let w=e.text.replace(/\s+/g," ").trim();d=w.length>56?`${w.slice(0,55)}\u2026`:w,x=e.text.trim().length>0}else if(C&&g)u=(0,v.jsx)(As,{activity:"code",size:14}),c=Wd(e.trace.name,t),d=g.description||On(e.trace.name,e.trace.summary??e.trace.input)||"",p=e.trace.status==="running"||f,h=e.trace.status||"done",y=e.trace.durationMs,x=!!(g.code||e.trace.input||e.trace.output||m.length>0);else{let w=ma(e.trace.name);u=(0,v.jsx)(As,{activity:w,size:14}),c=Wd(e.trace.name,t),d=On(e.trace.name,e.trace.summary??e.trace.input)??"",p=e.trace.status==="running",h=e.trace.status||"done",y=e.trace.durationMs,x=!!(e.trace.input||e.trace.output)}let b=m.length===1?m[0].name:m.length>1?s?`${m.length} calls`:`${m.length} \u6B21\u8C03\u7528`:"";return(0,v.jsxs)("div",{className:"dui-l3-step","data-kind":e.kind,"data-ptc":C?"true":void 0,"data-status":h,"data-open":l?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l3-row",disabled:!x,"aria-expanded":x?l:void 0,onClick:()=>x&&o(w=>!w),children:[(0,v.jsxs)("span",{className:"dui-l3-icon-slot","data-expandable":x?"true":void 0,"aria-hidden":"true",children:[(0,v.jsx)("span",{className:"dui-l3-icon-default",children:u}),x&&(0,v.jsx)("span",{className:"dui-l3-icon-chevron",children:l?(0,v.jsx)(Tl,{size:13}):(0,v.jsx)(hr,{size:13})})]}),(0,v.jsx)("span",{className:"dui-l3-copy",children:p?(0,v.jsx)(Nl,{active:!0,className:"dui-l3-shimmer",children:d?`${c} \xB7 ${d}`:c}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-primary",children:c}),d&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,v.jsx)("span",{className:"dui-l3-detail",title:d,children:d})]})]})}),(b||h==="error"||y!==void 0)&&(0,v.jsxs)("span",{className:"dui-l3-meta dui-num",children:[b&&(0,v.jsx)("span",{className:"dui-pill dui-l3-subcalls-pill","data-running":f?"true":void 0,children:f?(0,v.jsx)(Nl,{active:!0,children:b}):b}),h==="error"&&(0,v.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":s?"Error":"\u5931\u8D25"}),y!==void 0&&(0,v.jsx)("span",{className:"dui-l3-dur",children:dr(y)})]})]}),x&&(0,v.jsx)("div",{className:"dui-collapse","data-open":l?"true":void 0,children:(0,v.jsx)("div",{className:"dui-collapse-body",children:(0,v.jsxs)("div",{className:"dui-l4-well","data-kind":e.kind,"data-ptc":C?"true":void 0,children:[e.kind==="context"&&(0,v.jsxs)(v.Fragment,{children:[e.item.tags&&e.item.tags.length>0&&(0,v.jsx)("div",{className:"dui-l4-tags",children:e.item.tags.map(w=>(0,v.jsxs)("span",{className:"dui-l4-tag",children:[(0,v.jsx)("span",{className:"dui-l4-tag-name",children:w}),(0,v.jsx)("span",{className:"dui-l4-tag-status",children:s?"loaded":"\u5DF2\u8F7D\u5165"})]},w))}),e.item.content&&(0,v.jsx)("pre",{className:"dui-l4-pre",children:e.item.content})]}),e.kind==="reasoning"&&(0,v.jsx)("div",{className:"dui-l4-reasoning-prose",children:(0,v.jsx)(di,{text:e.text,locale:t,streaming:!!e.streaming,renderMath:a,renderVisualBlock:n,onCitationClick:i})}),e.kind==="thought"&&(0,v.jsx)(di,{text:e.text,locale:t,renderMath:a,renderVisualBlock:n,onCitationClick:i}),e.kind==="tool"&&C&&g&&(0,v.jsxs)("div",{className:"dui-l4-ptc",children:[typeof e.trace.durationMs=="number"&&(0,v.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,v.jsx)("span",{className:"dui-pill",children:s?`Duration ${dr(e.trace.durationMs)}`:`\u8017\u65F6 ${dr(e.trace.durationMs)}`})}),g.code?(0,v.jsx)(G2,{code:g.code,locale:t}):e.trace.input?(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.input})})]}):null,m.length>0&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?`Sub-calls (${m.length})`:`\u5DE5\u5177\u8C03\u7528 (${m.length})`}),(0,v.jsx)("div",{className:"dui-l4-subcalls",children:m.map(w=>(0,v.jsx)(I2,{subCall:w,locale:t},w.id))})]}),e.trace.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.output})})]})]}),e.kind==="tool"&&!C&&(0,v.jsxs)("div",{className:"dui-l4-tool",children:[typeof e.trace.durationMs=="number"&&(0,v.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,v.jsx)("span",{className:"dui-pill",children:s?`Duration ${dr(e.trace.durationMs)}`:`\u8017\u65F6 ${dr(e.trace.durationMs)}`})}),e.trace.input&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:wv(e.trace.input)})})]}),e.trace.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.output})})]})]})]})})})]})}function ip({steps:e,live:t,desiredLiveTitle:a,liveActivityKind:n="thinking",subagentCount:i=0,elapsedSec:r=0,recentAction:l,defaultOpen:o,locale:s,renderMath:u,renderVisualBlock:c,onCitationClick:d}){let[p,h]=(0,ye.useState)(o);(0,ye.useEffect)(()=>{o&&h(!0)},[o]);let y=(0,ye.useMemo)(()=>e.filter(b=>b.kind==="tool").map(b=>b.trace),[e]),x=(0,ye.useMemo)(()=>lv(y,s),[y,s]),C=(0,ye.useMemo)(()=>Bn("thinking",void 0,!1,y,s),[y,s]),g=Iy(a||C,t,500),m=e.length>0,f=m&&p;return(0,v.jsxs)("div",{className:"dui-l2-group","data-live":t?"true":void 0,"data-open":f?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l2-toggle",disabled:!m,"aria-expanded":m?f:void 0,onClick:()=>m&&h(b=>!b),children:[(0,v.jsx)("span",{className:"dui-l2-icon-slot","data-live-swap":t&&m?"true":void 0,"aria-hidden":"true",children:t?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l2-icon-live",children:(0,v.jsx)(As,{activity:n,size:14})}),m&&(0,v.jsx)("span",{className:"dui-l2-icon-hover",children:f?(0,v.jsx)(Tl,{size:13}):(0,v.jsx)(hr,{size:13})})]}):(0,v.jsx)("span",{className:"dui-l2-chevron",children:f?(0,v.jsx)(Tl,{size:13}):(0,v.jsx)(hr,{size:13})})}),(0,v.jsx)("span",{className:"dui-l2-title-wrap",children:t?(0,v.jsx)(Nl,{active:!0,className:"dui-l2-shimmer",children:g}):(0,v.jsx)("span",{className:"dui-l2-label",children:x})}),t&&i>0&&(0,v.jsx)("span",{className:"dui-pill dui-num","data-tone":"accent",children:s==="en"?`${i} subagents`:`${i} \u4E2A\u5B50\u4EE3\u7406`}),t&&r>0&&(0,v.jsx)("span",{className:"dui-l2-timer dui-num",children:xv(r)})]}),t&&l&&e.length===0&&(0,v.jsx)("div",{className:"dui-l2-recent",title:l,children:s==="en"?`Recent: ${l}`:`\u6700\u8FD1\u6B65\u9AA4\uFF1A${l}`}),f&&(0,v.jsx)("div",{className:"dui-l3-list",children:e.map(b=>(0,v.jsx)(P2,{step:b,locale:s,renderMath:u,renderVisualBlock:c,onCitationClick:d},b.id))})]})}function Kd({liveActivity:e,elapsedSec:t,locale:a}){let n=yv(e,[],a),i=Math.max(0,Number(e?.activeSubagents)||0),r=e?.recentActions&&e.recentActions.length>0?e.recentActions[e.recentActions.length-1]:void 0;return(0,v.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,v.jsx)(ip,{steps:[],live:!0,desiredLiveTitle:n.label,liveActivityKind:n.activityKind,subagentCount:n.showSubagentPill?i:0,elapsedSec:t,recentAction:r,defaultOpen:!1,locale:a})})}function Y2({turn:e,locale:t,foldCompletedTurns:a,collapsedReplyMode:n,timelineAutoCollapse:i,liveActivity:r,elapsedSec:l,renderMath:o,renderVisualBlock:s,onCitationClick:u}){let[c,d]=(0,ye.useState)(()=>e.streaming||!a);(0,ye.useEffect)(()=>{e.streaming?d(!0):d(!a)},[a,e.streaming]);let p=e.workSteps.length>0,h=(0,ye.useMemo)(()=>{if(!e.streaming)return null;let g=[],m=null;for(let b of e.workSteps)b.kind==="tool"&&(V2(b.trace)?m=b.trace:g.push(b.trace));if(m){let b=q2(m,g,t);return{label:b.label,activityKind:b.activityKind,showSubagentPill:!1}}let f=[];for(let b of g){if(b.subCalls&&b.subCalls.length>0)for(let w of b.subCalls)f.push(w.name);f.push(b.name)}return yv(r,f,t)},[e.streaming,e.workSteps,r,t]),y=(0,ye.useMemo)(()=>Vy({durationMs:e.durationMs,error:e.error,locale:t}),[e.durationMs,e.error,t]),x=Math.max(0,Number(r?.activeSubagents)||0),C=!c&&!e.streaming&&n==="all"?e.workSteps.filter(g=>g.kind==="thought"):[];return(0,v.jsxs)("div",{className:"dui-ai-turn","data-streaming":e.streaming?"true":void 0,children:[e.streaming?(0,v.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,v.jsx)(ip,{steps:e.workSteps,live:!0,desiredLiveTitle:h?.label,liveActivityKind:h?.activityKind??"thinking",subagentCount:h?.showSubagentPill?x:0,elapsedSec:l,defaultOpen:!a,locale:t,renderMath:o,renderVisualBlock:s,onCitationClick:u})}):p?(0,v.jsxs)("div",{className:"dui-l1-turn-process","data-open":c?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l1-toggle","aria-expanded":c,onClick:()=>d(g=>!g),children:[(0,v.jsx)("span",{className:"dui-l1-label dui-num",children:y}),(0,v.jsx)("span",{className:"dui-l1-chevron","aria-hidden":"true",children:c?(0,v.jsx)(Tl,{size:13}):(0,v.jsx)(hr,{size:13})})]}),c&&(0,v.jsx)("div",{className:"dui-l1-body",children:(0,v.jsx)(ip,{steps:e.workSteps,live:!1,defaultOpen:!0,locale:t,renderMath:o,renderVisualBlock:s,onCitationClick:u})})]}):null,C.map(g=>(0,v.jsx)("div",{className:"dui-step-thought-inline",children:(0,v.jsx)(di,{text:g.text,locale:t,renderMath:o,renderVisualBlock:s,onCitationClick:u})},g.id)),e.timeline!==void 0&&e.timeline!==null&&(0,v.jsx)(Ns,{timeline:e.timeline,running:e.streaming,locale:t,collapsible:!0,autoCollapseOnComplete:i,defaultCollapsed:i&&!e.streaming,suppressEmptyWorkingPill:!0}),e.finalText.trim().length>0&&(0,v.jsx)("div",{className:"dui-turn-final",children:(0,v.jsx)(di,{text:e.finalText,locale:t,streaming:e.streaming,renderMath:o,renderVisualBlock:s,onCitationClick:u})}),e.finalVisuals.length>0&&(0,v.jsx)("div",{className:"dui-turn-visuals",children:e.finalVisuals.map((g,m)=>s?(0,v.jsx)("div",{className:"dui-md-visual",children:s(g,m)},m):(0,v.jsx)(di,{text:`\`\`\`${g.kind==="dsh-ui"?"dsh-ui":`visual-${g.kind}`}
${g.content}
\`\`\``,locale:t,streaming:e.streaming},m))}),e.error&&(0,v.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:e.error})]})}var Q2=36,X2=148;function kv({mode:e,locale:t="zh",compactMode:a=!1,className:n,stepDisplayMode:i="concise",foldCompletedTurns:r,collapsedReplyMode:l="final-only",timelineAutoCollapse:o=!0,showHeader:s,threadTitle:u,scopeLabel:c,sessions:d,activeSessionId:p,onSelectSession:h,onNewSession:y,onDeleteSession:x,onRenameSession:C,onTogglePinSession:g,historyScopeFilters:m,activeHistoryScopeFilter:f,onHistoryScopeFilterChange:b,headerActions:w,messages:T,emptyTitle:M,emptyDescription:R,emptyState:q,quickPrompts:j,renderMath:X,renderVisualBlock:H,onCitationClick:ie,appName:B,initialPrompt:G,lastAssistantText:J,fallbackNarrative:oe,liveActivity:re,timeline:Q,customTimelineNode:te,approvalNode:de,askNode:S,isCompleted:D=!1,launching:_=!1,onLaunchBuiltApp:se,onOpenAppDetail:z,completionTitle:L,completionDescription:$,isRunning:ee=!1,elapsedSec:ge=0,lastError:F=null,notice:ae=null,contextChips:K,onRemoveContextChip:et,showComposer:U=!0,inputValue:k,defaultInputValue:O="",onInputChange:I,onSend:W,onStop:Ce,sending:Pe=!1,stopping:Ft=!1,placeholder:br,showVoice:pi=!0,voiceProps:Rs,composerLeading:Te,composerTrailing:He}){let kt=e??(Array.isArray(T)?"chat":"build"),xa=r!==void 0?r:i!=="detailed",[Oe,Ln]=(0,ye.useState)(O),ua=k!==void 0,ya=ua?k:Oe,[Hn,Bs]=(0,ye.useState)(!1),[Os,_s]=(0,ye.useState)(!1),Ls=(0,ye.useRef)(null),Rl=(0,ye.useRef)(null),Hs=(0,ye.useRef)(null),bp=(0,ye.useRef)(!1),xp=(0,ye.useCallback)(V=>{ua||Ln(V),I?.(V)},[ua,I]),Us=(0,ye.useCallback)((V=!1)=>{let tt=Rl.current;tt&&(V&&typeof tt.scrollTo=="function"?tt.scrollTo({top:tt.scrollHeight,behavior:"smooth"}):tt.scrollTop=tt.scrollHeight,_s(!1))},[]);(0,ye.useEffect)(()=>{let V=Ls.current;if(!V)return;V.style.height="auto";let tt=Math.min(X2,Math.max(Q2,V.scrollHeight));V.style.height=`${tt}px`},[ya]),(0,ye.useEffect)(()=>{let V=!!S;V&&!bp.current&&window.requestAnimationFrame(()=>Us(!1)),bp.current=V},[S,Us]);let xr=Array.isArray(T)&&T.length>0,yr=(0,ye.useMemo)(()=>xr?F2(T):[],[xr,T]),Yv=(0,ye.useMemo)(()=>{if(xr&&T){let V=T[T.length-1];return`${T.length}:${V?.id??""}:${V?.text.length??0}:${V?.tools?.length??0}:${ee}:${D}`}return`${(J??"").length}:${ee}:${D}`},[xr,T,J,ee,D]);(0,ye.useEffect)(()=>{Os||window.requestAnimationFrame(()=>{let V=Rl.current;V&&(V.scrollTop=V.scrollHeight)})},[Yv,Os]),(0,ye.useEffect)(()=>{if(!Hn)return;let V=tt=>{Hs.current&&!Hs.current.contains(tt.target)&&Bs(!1)};return document.addEventListener("mousedown",V),()=>{document.removeEventListener("mousedown",V)}},[Hn]);let Qv=()=>{let V=Rl.current;if(!V)return;let tt=V.scrollHeight-V.scrollTop-V.clientHeight;_s(tt>72)},Xv=s!==void 0?s:!!(u||c||d&&d.length>0||y||h||w),Zv=(0,ye.useMemo)(()=>d?.find(V=>V.id===p||V.active),[d,p]),Kv=kt==="build"?B||(t==="en"?"Build session":"\u6784\u5EFA\u4F1A\u8BDD"):t==="en"?"New conversation":"\u65B0\u5BF9\u8BDD",yp=Cs(u||Zv?.title||"",Kv),js=ee&&!S&&!de,wp=ui(J??"",{unwrapUserWrapper:!1}),kp=G?ui(G,{unwrapUserWrapper:!0}):"",wr=!Pe&&ya.trim().length>0&&!!W,Sp=V=>{if(V?.preventDefault(),!wr||!W)return;let tt=ya.trim();ua||Ln(""),_s(!1),W(tt)},Jv=V=>{let tt=V.trim();if(!tt)return;let kr=ya.trim();xp(kr?`${kr} ${tt}`:tt),Ls.current?.focus()},Fs=yr.length>0?yr[yr.length-1]:null,Wv=Fs!==null&&Fs.kind==="assistant-turn"&&Fs.streaming,Cp=()=>!D||!se?null:(0,v.jsx)("div",{className:"dui-tray",children:(0,v.jsxs)("div",{className:"dui-tray-inner dui-completion-inner",children:[(0,v.jsxs)("div",{className:"dui-completion-left",children:[(0,v.jsx)("span",{className:"dui-completion-icon","aria-hidden":"true",children:(0,v.jsx)(gr,{size:15})}),(0,v.jsxs)("div",{className:"dui-completion-copy",children:[(0,v.jsx)("h2",{className:"dui-completion-title",children:L||B||(t==="en"?"Ready to launch":"\u6784\u5EFA\u5B8C\u6210")}),(0,v.jsx)("p",{className:"dui-completion-desc",children:$||(t==="en"?"Your app is built and ready to open.":"\u5E94\u7528\u5DF2\u5B8C\u6210\u6784\u5EFA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002")})]})]}),(0,v.jsxs)("div",{className:"dui-completion-actions",children:[(0,v.jsxs)("button",{type:"button",className:"dui-btn dui-btn-primary",disabled:_,onClick:se,children:[(0,v.jsx)(Ky,{size:11}),(0,v.jsx)("span",{children:_?t==="en"?"Opening\u2026":"\u6B63\u5728\u6253\u5F00\u2026":t==="en"?"Open app":"\u7ACB\u5373\u6253\u5F00"})]}),z&&(0,v.jsx)("button",{type:"button",className:"dui-btn dui-btn-subtle",onClick:z,children:t==="en"?"Details":"\u67E5\u770B\u8BE6\u60C5"})]})]})}),Vs=()=>te||(Q!=null?(0,v.jsx)(Ns,{timeline:Q,running:ee,locale:t,collapsible:o,autoCollapseOnComplete:o,defaultCollapsed:o&&!ee,suppressEmptyWorkingPill:!0}):null);return(0,v.jsxs)("div",{className:["dui-root","dui-agent-view",a?"dui-agent-view-compact":"",n||""].filter(Boolean).join(" "),"data-mode":kt,children:[Xv&&(0,v.jsxs)("header",{className:"dui-agent-header",children:[(0,v.jsxs)("div",{className:"dui-agent-header-left",children:[(0,v.jsx)("span",{className:"dui-agent-thread-title",title:yp,children:yp}),c&&(0,v.jsx)("span",{className:"dui-pill dui-scope-pill",title:c,children:c})]}),(0,v.jsxs)("div",{className:"dui-agent-header-right",children:[w,(d!==void 0||h)&&(0,v.jsxs)("div",{ref:Hs,className:"dui-history-anchor",children:[(0,v.jsxs)("button",{type:"button",className:"dui-btn dui-btn-sm dui-btn-ghost dui-history-trigger","aria-haspopup":"dialog","aria-expanded":Hn,onClick:()=>Bs(V=>!V),children:[(0,v.jsx)(Xy,{size:13}),(0,v.jsx)("span",{children:t==="en"?"History":"\u5386\u53F2\u5BF9\u8BDD"}),d&&d.length>0&&(0,v.jsx)("span",{className:"dui-history-count dui-num",children:d.length}),(0,v.jsx)(hr,{size:11})]}),Hn&&(0,v.jsx)("div",{className:"dui-history-drawer",children:(0,v.jsx)(k2,{sessions:d??[],activeSessionId:p,locale:t,scopeFilters:m,activeScopeFilter:f,onScopeFilterChange:b,onSelectSession:h,onNewSession:y,onDeleteSession:x,onRenameSession:C,onTogglePinSession:g,onClose:()=>Bs(!1)})})]}),y&&(0,v.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-sm","aria-label":t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",title:t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",onClick:y,children:(0,v.jsx)(ov,{size:14})})]})]}),(0,v.jsxs)("div",{className:"dui-stream-stage",children:[(0,v.jsx)("div",{ref:Rl,className:"dui-stream-scroll",onScroll:Qv,children:(0,v.jsxs)("div",{className:"dui-stream",children:[F&&(0,v.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:F}),ae&&(0,v.jsx)("p",{className:"dui-notice","data-kind":ae.kind,role:ae.kind==="error"?"alert":"status",children:ae.text}),xr?(0,v.jsxs)("div",{className:"dui-chat-messages",children:[yr.map((V,tt)=>{if(V.kind==="user")return(0,v.jsx)("div",{className:"dui-user-row",children:(0,v.jsx)("div",{className:"dui-user-bubble",children:V.text})},V.id);if(V.kind==="system")return(0,v.jsx)("div",{className:"dui-system-note",role:"note",children:V.text},V.id);let kr=tt===yr.length-1;return(0,v.jsx)(Y2,{turn:V,locale:t,foldCompletedTurns:xa,collapsedReplyMode:l,timelineAutoCollapse:o,liveActivity:kr?re:void 0,elapsedSec:kr?ge:void 0,renderMath:X,renderVisualBlock:H,onCitationClick:ie},V.id)}),js&&!Wv&&(0,v.jsx)(Kd,{liveActivity:re,elapsedSec:ge,locale:t}),de,S||(0,v.jsxs)(v.Fragment,{children:[Vs(),Cp()]})]}):kt==="build"?(0,v.jsxs)(v.Fragment,{children:[kp&&(0,v.jsx)("div",{className:"dui-user-row",children:(0,v.jsx)("div",{className:"dui-user-bubble",children:kp})}),(0,v.jsxs)("div",{className:"dui-ai-block",children:[js&&(0,v.jsx)(Kd,{liveActivity:re,elapsedSec:ge,locale:t}),de,S||(0,v.jsxs)(v.Fragment,{children:[Vs(),wp?(0,v.jsx)("div",{className:"dui-latest-text",role:"region","aria-label":t==="en"?"Latest reply":"\u6700\u65B0\u56DE\u590D",children:(0,v.jsx)(di,{text:wp,locale:t,streaming:ee,renderMath:X,renderVisualBlock:H,onCitationClick:ie})}):oe?(0,v.jsx)("p",{className:"dui-ai-prose",children:oe}):null,Cp()]})]})]}):ee?(0,v.jsxs)("div",{className:"dui-chat-messages",children:[js&&(0,v.jsx)(Kd,{liveActivity:re,elapsedSec:ge,locale:t}),Vs(),de,S]}):q||(0,v.jsxs)("div",{className:"dui-chat-empty",children:[(0,v.jsx)("span",{className:"dui-chat-empty-badge","aria-hidden":"true",children:(0,v.jsx)(uv,{size:16})}),(0,v.jsx)("p",{className:"dui-chat-empty-title",children:M||(t==="en"?"Ask anything":"\u5F00\u59CB\u5BF9\u8BDD")}),R&&(0,v.jsx)("p",{className:"dui-chat-empty-desc",children:R}),j&&j.length>0&&W&&(0,v.jsx)("div",{className:"dui-quick-prompts",children:j.map(V=>(0,v.jsx)("button",{type:"button",className:"dui-quick-prompt-btn",onClick:()=>void W(V.prompt),children:V.label},V.id))})]})]})}),Os&&(0,v.jsxs)("button",{type:"button",className:"dui-scroll-bottom-btn","aria-label":t==="en"?"Scroll to bottom":"\u56DE\u5230\u5E95\u90E8",onClick:()=>Us(!0),children:[(0,v.jsx)(Yy,{size:12}),(0,v.jsx)("span",{children:t==="en"?"Latest":"\u56DE\u5230\u5E95\u90E8"})]})]}),U&&(0,v.jsx)("div",{className:"dui-composer-dock",children:(0,v.jsxs)("form",{className:"dui-composer-card","data-composer-card":"",onSubmit:Sp,children:[K&&K.length>0&&(0,v.jsx)("div",{className:"dui-context-bar",role:"list","aria-label":t==="en"?"Attached context":"\u4E0A\u4E0B\u6587\u5F15\u7528",children:K.map(V=>(0,v.jsxs)("span",{className:"dui-context-chip","data-kind":V.kind||"text",role:"listitem",title:V.preview||V.label,children:[V.imageUrl?(0,v.jsx)("img",{className:"dui-context-chip-thumb",src:V.imageUrl,alt:""}):V.kind==="image"||V.kind==="region"?(0,v.jsx)(Wy,{size:12,className:"dui-context-chip-icon"}):(0,v.jsx)(sv,{size:12,className:"dui-context-chip-icon"}),(0,v.jsx)("span",{className:"dui-context-chip-label",children:V.label}),V.meta&&(0,v.jsx)("span",{className:"dui-context-chip-meta dui-num",children:V.meta}),et&&(0,v.jsx)("button",{type:"button",className:"dui-context-chip-remove","aria-label":`${t==="en"?"Remove":"\u79FB\u9664"} ${V.label}`,onClick:()=>et(V.id),children:(0,v.jsx)(rp,{size:10})})]},V.id))}),(0,v.jsx)("div",{className:"dui-composer-scroll",children:(0,v.jsx)("textarea",{ref:Ls,rows:1,className:"dui-composer-textarea",value:ya,disabled:Pe,placeholder:br||(kt==="build"?t==="en"?"Add follow-up instructions\u2026":"\u8865\u5145\u8981\u6C42\u6216\u8C03\u6574\u65B9\u5411\u2026":t==="en"?"Ask a question\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),onChange:V=>xp(V.target.value),onKeyDown:V=>{V.nativeEvent.isComposing||V.key==="Enter"&&!V.shiftKey&&(V.preventDefault(),wr&&Sp())}})}),(0,v.jsxs)("div",{className:"dui-composer-row",children:[(0,v.jsx)("div",{className:"dui-composer-tools",children:Te}),(0,v.jsxs)("div",{className:"dui-composer-trailing",children:[He,pi&&(0,v.jsx)(_2,{compact:!0,locale:t,disabled:Pe,...Rs,onTranscript:Jv}),ee&&wr&&Ce&&(0,v.jsx)("button",{type:"button",className:"dui-composer-stop-secondary",disabled:Ft,"aria-label":t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:Ce,children:Ft?(0,v.jsx)(pr,{size:12}):(0,v.jsx)($d,{size:11})}),ee&&!wr&&Ce?(0,v.jsx)("button",{type:"button",className:"dui-composer-send dui-composer-send-stop",disabled:Ft,"aria-label":t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:Ce,children:Ft?(0,v.jsx)(pr,{size:14}):(0,v.jsx)($d,{size:12})}):(0,v.jsx)("button",{type:"submit",className:"dui-composer-send",disabled:!wr,"aria-busy":Pe||void 0,"aria-label":t==="en"?"Send":"\u53D1\u9001",title:t==="en"?"Send (Enter)":"\u53D1\u9001 (Enter)",children:Pe?(0,v.jsx)(pr,{size:14}):(0,v.jsx)(Py,{size:16})})]})]})]})})]})}var Hv=he(ct(),1);var Ev={panel:"APP \u4E2D\u5FC3",title:"APP \u4E2D\u5FC3",modeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",modeOrdinary:"\u666E\u901A\u7528\u6237",modeProfessional:"\u4E13\u4E1A\u7528\u6237",modeOrdinaryHint:"\u4E0D\u60F3\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeProfessionalHint:"\u6211\u9700\u8981\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeSwitchedOrdinary:"\u5DF2\u5207\u6362\u4E3A\u666E\u901A\u7528\u6237\u6A21\u5F0F\u3002",modeSwitchedProfessional:"\u5DF2\u5207\u6362\u4E3A\u4E13\u4E1A\u7528\u6237\u6A21\u5F0F\u3002",modeSaveError:"\u65E0\u6CD5\u4FDD\u5B58\u6A21\u5F0F\u3002\u672C\u6B21\u9009\u62E9\u53EA\u5728\u5F53\u524D\u7A97\u53E3\u6709\u6548\u3002",onboardingTitle:"\u6B22\u8FCE\u4F7F\u7528 APP \u4E2D\u5FC3",onboardingSubtitle:"\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\uFF0C\u4E4B\u540E\u968F\u65F6\u53EF\u5728\u8BBE\u7F6E\u4E2D\u5FC3\u8C03\u6574\u3002",onboardingUpdateBadge:"\u65B0\u7248\u5F15\u5BFC",onboardingStep1Label:"\u534F\u4F5C\u6A21\u5F0F",onboardingStep2Label:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",onboardingStepProgress:"\u7B2C {step} / {total} \u6B65",onboardingStep1Title:"\u9009\u62E9\u521B\u5EFA\u534F\u4F5C\u65B9\u5F0F",onboardingStep1Subtitle:"\u51B3\u5B9A\u65B0\u5EFA\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u5BF9\u9F50\u6280\u672F\u7EC6\u8282\u3002",onboardingStep2Title:"\u914D\u7F6E\u589E\u5F3A\u63D2\u4EF6\u7684\u4F5C\u7528\u8303\u56F4",onboardingStep2Subtitle:"APP \u4E2D\u5FC3\u5185\u7F6E\u4E86 Better PTC \u4E0E Better Ask \u4E24\u9879\u53EF\u914D\u7F6E\u8303\u56F4\u7684\u589E\u5F3A\u63D2\u4EF6\uFF0C\u5E76\u968F\u5305\u96C6\u6210\u5B98\u65B9 GenUI \u53EF\u89C6\u5316\u6E32\u67D3\u7EC4\u4EF6\u3002\u4FEE\u6539\u540E\u5373\u65F6\u751F\u6548\uFF0C\u65E0\u9700\u91CD\u542F\u3002",onboardingOrdinaryDescription:"\u4E0D\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF0C\u81EA\u52A8\u9009\u597D\u6846\u67B6\u4E0E\u4F9D\u8D56\uFF0C\u7528\u754C\u9762\u8349\u56FE\u786E\u8BA4\u540E\u76F4\u63A5\u6253\u5305\u3002",onboardingProfessionalDescription:"\u5148\u8BF4\u660E\u67B6\u6784\u3001\u6280\u672F\u6808\u9009\u62E9\u3001\u80FD\u529B\u6743\u9650\u4E0E\u53D6\u820D\uFF0C\u786E\u8BA4\u540E\u518D\u52A8\u624B\u6784\u5EFA\u3002",onboardingNext:"\u4E0B\u4E00\u6B65",onboardingPrev:"\u4E0A\u4E00\u6B65",onboardingFinish:"\u5B8C\u6210\u5E76\u5F00\u59CB",onboardingSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",onboardingCancelReturn:"\u8FD4\u56DE\u8BBE\u7F6E",onboardingSaveError:"\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",scopeAppCenterOnly:"\u4EC5 App Center \u4F1A\u8BDD",scopeAllSessions:"\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",pluginScopePtcTitle:"Better PTC\uFF08\u7B49\u5F85\u671F\u95F4\u6682\u505C\u8BA1\u65F6\uFF09",pluginScopePtcDesc:"\u5728\u7B49\u5F85\u4F60\u56DE\u7B54\u95EE\u9898\u6216\u5BA1\u67E5\u65B9\u6848\u671F\u95F4\u81EA\u52A8\u6682\u505C PTC 60 \u79D2\u5012\u8BA1\u65F6\uFF0C\u907F\u514D\u957F\u4EFB\u52A1\u88AB\u610F\u5916\u8D85\u65F6\u4E2D\u65AD\u3002",pluginScopePtcStandardLabel:"\u666E\u901A PTC",pluginScopePtcStandardStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcStandardStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 60s \u8017\u5C3D",pluginScopePtcStandardResult:"\u8D85\u65F6\u4E2D\u65AD",pluginScopePtcBetterLabel:"Better PTC",pluginScopePtcBetterStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcBetterStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6",pluginScopePtcBetterResult:"\u6062\u590D\u5E76\u5B8C\u6210",pluginScopeAskTitle:"Better Ask\uFF08\u53EF\u89C6\u5316\u8349\u56FE\u63D0\u95EE\uFF09",pluginScopeAskDesc:"\u652F\u6301\u4EA4\u4E92\u5F0F\u754C\u9762\u8349\u56FE\u9884\u89C8\u3001\u5E76\u6392\u65B9\u6848\u5BF9\u6BD4\u4E0E\u66F4\u6E05\u6670\u7684\u63D0\u95EE\u5361\u7247\uFF0C\u70B9\u51FB\u4E0B\u65B9\u6807\u7B7E\u53EF\u76F4\u63A5\u4F53\u9A8C\u3002",pluginScopeAskPreviewBadge:"\u53EF\u4EA4\u4E92\u793A\u4F8B",pluginScopeAskPreviewTimer:"\u8BA1\u65F6\u5DF2\u6682\u505C",pluginScopeAskPreviewQ:"\u4F60\u66F4\u504F\u597D\u54EA\u79CD\u5DE5\u4F5C\u533A\u5E03\u5C40\uFF1F",pluginScopeAskTabA:"\u65B9\u6848 A \xB7 \u7D27\u51D1\u5206\u680F",pluginScopeAskTabB:"\u65B9\u6848 B \xB7 \u5361\u7247\u7F51\u683C",pluginScopeAskPreviewNoteA:"\u5DE6\u4FA7\u5927\u7EB2\u6811 + \u53F3\u4FA7\u4E13\u6CE8\u7F16\u8F91\u533A",pluginScopeAskPreviewNoteB:"\u53CC\u680F\u6982\u89C8\u5361\u7247 + \u5FEB\u901F\u7B5B\u9009\u9876\u680F",pluginScopeGenuiTitle:"GenUI\uFF08@changfenhuang/dsh-genui\uFF09",pluginScopeGenuiDesc:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E\u5B98\u65B9 GenUI \u6E32\u67D3\u80FD\u529B\uFF0C\u5728\u6240\u6709 DSH \u5BF9\u8BDD\u4E0E\u5185\u7F6E\u5E94\u7528\u4E2D\u652F\u6301\u4EA4\u4E92\u5F0F\u56FE\u8868\u3001Mermaid \u6D41\u7A0B\u56FE\u3001ECharts \u4E0E 3D \u89C6\u56FE\uFF1B\u53EF\u5728 DSH \u539F\u751F\u8BBE\u7F6E\u4E2D\u7BA1\u7406\u3002",pluginScopeGenuiBadge:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E",pluginScopeGenuiTagCharts:"ECharts \u56FE\u8868",pluginScopeGenuiTagMermaid:"Mermaid \u6D41\u7A0B\u56FE",pluginScopeGenuiTag3d:"3D / \u4EA4\u4E92\u89C6\u56FE",pluginScopeSaved:"\u5DF2\u66F4\u65B0\u63D2\u4EF6\u80FD\u529B\u8303\u56F4\uFF0C\u7ACB\u5373\u751F\u6548\u3002",pluginScopeSaveError:"\u66F4\u65B0\u63D2\u4EF6\u8303\u56F4\u5931\u8D25\uFF1A{error}",continue:"\u7EE7\u7EED",searchPlaceholder:"\u641C\u7D22\u5E94\u7528\u2026",searchEmptyTitle:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5E94\u7528",searchEmptyClear:"\u6E05\u7A7A\u641C\u7D22",installApp:"\u5B89\u88C5",installExternalApp:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",newAppShort:"\u65B0\u5EFA",newApp:"\u65B0\u5EFA\u5E94\u7528",settingsTitle:"\u8BBE\u7F6E\u4E2D\u5FC3",back:"\u8FD4\u56DE",backToList:"APP \u4E2D\u5FC3",refresh:"\u5237\u65B0",loadingApps:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026",myAppsSectionHeading:"\u6211\u7684\u5E94\u7528",displayModeLabel:"\u5C55\u793A\u5F62\u6001",displayMode_sidebar:"\u4EC5\u4FA7\u8FB9\u680F",displayMode_app:"\u4EC5\u72EC\u7ACB APP",displayMode_both:"\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",displayModeShort_sidebar:"\u4FA7\u8FB9\u680F",displayModeShort_app:"\u72EC\u7ACB APP",displayModeShort_both:"\u4FA7\u8FB9\u680F \xB7 APP",displayModeDesc_sidebar:"\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u4E2D\u5373\u5F00\u5373\u7528\uFF0C\u4E0D\u989D\u5916\u5360\u7528\u5E94\u7528\u7A0B\u5E8F\u76EE\u5F55",displayModeDesc_app:"\u6253\u5305\u5B89\u88C5\u5230 ~/Applications\uFF0C\u652F\u6301 Dock\u3001\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",displayModeDesc_both:"\u540C\u65F6\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u5E76\u5B89\u88C5\u72EC\u7ACB macOS \u5E94\u7528\u5305",displayModeNoMainViewHint:"\u6B64\u5E94\u7528\u4E3A\u83DC\u5355\u680F/\u60AC\u6D6E\u7A97\u4E13\u7528\u5F62\u6001\uFF0C\u4EC5\u652F\u6301\u4F5C\u4E3A\u72EC\u7ACB APP \u8FD0\u884C\u3002",openInSidebar:"\u4FA7\u8FB9\u680F\u6253\u5F00",openStandaloneApp:"\u72EC\u7ACB APP \u6253\u5F00",openStandaloneShort:"\u72EC\u7ACB\u6253\u5F00",switchToBothAndOpen:"\u4EE5\u72EC\u7ACB APP \u6253\u5F00",switchingToApp:"\u6B63\u5728\u6253\u5305\u72EC\u7ACB APP\u2026",embeddedReload:"\u5237\u65B0\u9875\u9762",embeddedQuickEdit:"\u5FEB\u6377\u4FEE\u6539",embeddedQuickEditDrawerTitle:"\u5FEB\u6377\u4FEE\u6539\u8FDB\u5C55",embeddedQuickEditResizeHandle:"\u62D6\u62FD\u8C03\u6574\u5FEB\u6377\u4FEE\u6539\u62BD\u5C49\u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09",embeddedQuickEditPopout:"\u5728\u6784\u5EFA\u89C6\u56FE\u6253\u5F00",embeddedQuickEditDoneReloaded:"\u4FEE\u6539\u5DF2\u5B8C\u6210\uFF0C\u9875\u9762\u5DF2\u81EA\u52A8\u5237\u65B0\u3002",embeddedFloatingOpen:"\u547C\u51FA\u60AC\u6D6E\u7A97",embeddedFloatingOpened:"\u5DF2\u547C\u51FA\u60AC\u6D6E\u7A97\u3002",embeddedFloatingError:"\u65E0\u6CD5\u547C\u51FA\u60AC\u6D6E\u7A97\uFF1A{error}",embeddedSettings:"\u5E94\u7528\u8BBE\u7F6E",embeddedUnavailableTitle:"\u5E94\u7528\u89C6\u56FE\u6682\u4E0D\u53EF\u7528",embeddedUnavailableDesc:"\u672C\u5730\u5E95\u5EA7\u6865\u63A5\u5C1A\u672A\u5C31\u7EEA\u6216\u8BE5\u5E94\u7528\u7F3A\u5C11\u4E3B\u9875\u9762\u5165\u53E3\u3002",embeddedOpenTroubleshoot:"\u524D\u5F80\u81EA\u52A8\u6392\u969C",builtinSectionHeading:"\u5185\u7F6E\u63A8\u8350\u5E94\u7528",builtinSectionSubtitle:"\u5F00\u7BB1\u5373\u7528\uFF0C\u4E00\u952E\u56FA\u5B9A\u5230 DSH \u5DE6\u4FA7\u680F\u6216\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",builtinInstalledBadge:"\u5DF2\u5B89\u88C5",builtinUpdateBadge:"\u6709\u65B0\u7248\u672C",builtinInstallNow:"\u4E00\u952E\u5B89\u88C5",builtinInstalling:"\u5B89\u88C5\u4E2D\u2026",builtinUpdateNow:"\u66F4\u65B0\u81F3 v{version}",builtinUpdating:"\u66F4\u65B0\u4E2D\u2026",builtinInstallSuccess:"\u5DF2\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u300C{name}\u300D\u3002",builtinUpdateSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3\u6700\u65B0\u7248\u672C\u3002",builtinInstallError:"\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u5931\u8D25\uFF1A{error}",builtinPreviewKnowledgeBadge:"\u6587\u6863 \xB7 \u77E5\u8BC6\u5E93",builtinPreviewKnowledgeExport:"DOCX / PPTX",builtinPreviewPaperBadge:"PDF \xB7 arXiv",builtinPreviewPaperAsk:"AI \u7CBE\u8BFB",installModalTitle:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",installTabGithub:"GitHub",installTabNpm:"npm",installTabArchive:"\u538B\u7F29\u5305",installTabLocal:"\u672C\u5730\u8DEF\u5F84",installGithubPlaceholder:"owner/repo \u6216 https://github.com/owner/repo",installGithubRefLabel:"\u5206\u652F / \u6807\u7B7E\uFF08\u53EF\u9009\uFF09",installGithubRefPlaceholder:"\u5982 main \u6216 v1.0.0",installGithubSubpathLabel:"\u5B50\u76EE\u5F55\uFF08\u53EF\u9009\uFF09",installGithubSubpathPlaceholder:"\u5982 apps/my-tool",installNpmPlaceholder:"\u5305\u540D\u6216\u5305\u540D@\u7248\u672C\uFF0C\u5982 @org/dsh-tool@latest",installArchivePlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u672C\u5730 .zip / .tar.gz / .tgz \u6587\u4EF6\u8DEF\u5F84",installLocalPlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u5305\u542B app.json \u7684\u672C\u5730\u6587\u4EF6\u5939\u8DEF\u5F84",installBrowseFile:"\u9009\u62E9\u6587\u4EF6\u2026",installBrowseFolder:"\u9009\u62E9\u6587\u4EF6\u5939\u2026",installInspectAction:"\u89E3\u6790\u5E76\u9884\u89C8",installInspecting:"\u6B63\u5728\u89E3\u6790\u6765\u6E90\u2026",installInspectError:"\u89E3\u6790\u6765\u6E90\u5931\u8D25\uFF1A{error}",installLocationRequired:"\u8BF7\u5148\u8F93\u5165\u6216\u9009\u62E9\u5B89\u88C5\u6765\u6E90\u8DEF\u5F84\u3002",installCandidatesTitle:"\u68C0\u6D4B\u5230\u591A\u4E2A\u5E94\u7528\uFF0C\u8BF7\u9009\u62E9\u8981\u5B89\u88C5\u7684\u4E00\u9879",installCustomNameLabel:"\u81EA\u5B9A\u4E49\u5E94\u7528\u540D\u79F0\uFF08\u53EF\u9009\uFF09",installCustomNamePlaceholder:"\u7559\u7A7A\u5219\u4F7F\u7528\u9ED8\u8BA4\u540D\u79F0",installOverwriteLabel:"\u5DF2\u5B58\u5728\u540C ID \u5E94\u7528\uFF0C\u8986\u76D6\u66F4\u65B0\u5B89\u88C5",installConfirmAction:"\u786E\u8BA4\u5B89\u88C5",installConfirming:"\u6B63\u5728\u5B89\u88C5\u2026",installConfirmError:"\u5B89\u88C5\u5931\u8D25\uFF1A{error}",installSuccessTitle:"\u5DF2\u5B89\u88C5\u300C{name}\u300D",installSuccessDesc:"\u5E94\u7528\u5DF2\u5C31\u7EEA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002",installOpenNow:"\u7ACB\u5373\u6253\u5F00",installBackToSource:"\u66F4\u6362\u6765\u6E90",installSourceKind_github:"GitHub",installSourceKind_npm:"npm",installSourceKind_archive:"\u538B\u7F29\u5305",installSourceKind_local:"\u672C\u5730\u76EE\u5F55",installSourceKind_builtin:"\u5185\u7F6E\u5E94\u7528",installSourceKind_created:"\u672C\u5730\u521B\u5EFA",editAppAction:"\u7F16\u8F91",editModalTitle:"\u7F16\u8F91\u5E94\u7528\u4FE1\u606F",editNameLabel:"\u5E94\u7528\u540D\u79F0",editNamePlaceholder:"\u8F93\u5165\u5E94\u7528\u663E\u793A\u540D\u79F0",editDescLabel:"\u5E94\u7528\u7B80\u4ECB",editDescPlaceholder:"\u7B80\u77ED\u63CF\u8FF0\u8FD9\u4E2A\u5E94\u7528\u7684\u7528\u9014\u2026",editIconLabel:"\u5E94\u7528\u56FE\u6807",editIconTabTemplate:"\u5185\u7F6E\u56FE\u6807\u6A21\u677F",editIconTabUpload:"\u4E0A\u4F20\u672C\u5730\u56FE\u7247",editIconUploadAction:"\u9009\u62E9 SVG / PNG \u56FE\u7247",editIconUploadHint:"\u652F\u6301 SVG\u3001PNG\u3001WebP\uFF08\u6700\u5927 2 MB\uFF09\uFF0C\u5EFA\u8BAE\u65B9\u5F62\u56FE\u6807",editIconTooLarge:"\u56FE\u6807\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 2 MB\u3002",editIconInvalidType:"\u4EC5\u652F\u6301 SVG\u3001PNG\u3001JPEG \u6216 WebP \u683C\u5F0F\u56FE\u7247\u3002",editIconReset:"\u6062\u590D\u539F\u56FE\u6807",editSaveAction:"\u4FDD\u5B58\u66F4\u6539",editSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",editSaveSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u5E94\u7528\u4FE1\u606F\u3002",editSaveError:"\u4FDD\u5B58\u5E94\u7528\u4FE1\u606F\u5931\u8D25\uFF1A{error}",editNameRequired:"\u5E94\u7528\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A\u3002",checkUpdateAction:"\u68C0\u67E5\u66F4\u65B0",checkingUpdate:"\u68C0\u67E5\u4E2D\u2026",updateNowAction:"\u7ACB\u5373\u66F4\u65B0",updatingApp:"\u6B63\u5728\u66F4\u65B0\u2026",updateAvailableNotice:"\u53D1\u73B0\u65B0\u7248\u672C v{latest}\uFF08\u5F53\u524D v{current}\uFF09",updateUpToDateNotice:"\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08v{current}\uFF09\u3002",updateSuccessNotice:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3 v{version}\u3002",updateErrorNotice:"\u66F4\u65B0\u5931\u8D25\uFF1A{error}",emptyStudioHeading:"\u60F3\u7ED9\u4F60\u7684 Mac \u505A\u4E2A\u4EC0\u4E48\u5C0F\u5E94\u7528\uFF1F",emptyStudioSubtitle:"\u8BF4\u51FA\u4F60\u7684\u60F3\u6CD5\uFF0C\u5148\u770B\u754C\u9762\u8349\u56FE\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",emptyStudioPlaceholder:"\u4F8B\u5982\uFF1A\u6309 \u2325 Space \u5524\u51FA\u4E00\u4E2A\u684C\u9762\u5C0F\u6D6E\u7A97\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5E2E\u6211\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\u5E76\u8BFB\u51FA\u6765\u2026",emptyStudioSubmit:"\u5F00\u59CB\u8BBE\u8BA1",emptyStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",starterSectionHeading:"\u6216\u8005\u76F4\u63A5\u4ECE\u4E00\u4E2A\u5E38\u89C1\u5F62\u6001\u5F00\u59CB",starterUseAction:"\u7528\u6B64\u7075\u611F \u2192",starterVoiceName:"\u968F\u8EAB\u542C\u8BB0",starterVoiceForm:"\u60AC\u6D6E\u7A97 \xB7 \u2325Space",starterVoiceDesc:"\u6309\u4F4F\u5FEB\u6377\u952E\u968F\u65F6\u53E3\u8FF0\u63D0\u95EE\uFF0C\u81EA\u52A8\u8BFB\u51FA\u56DE\u7B54\u5E76\u6574\u7406\u8981\u70B9",starterVoicePrompt:"\u505A\u4E00\u4E2A\u6309 \u2325 Space \u5524\u51FA\u7684\u684C\u9762\u60AC\u6D6E\u7A97\u5E94\u7528\u300C\u968F\u8EAB\u542C\u8BB0\u300D\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5411 DSH \u63D0\u95EE\u6216\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\uFF0C\u5E76\u81EA\u52A8\u7528\u8BED\u97F3\u8BFB\u51FA\u56DE\u7B54\u4E0E\u6574\u7406\u8981\u70B9",starterVoicePreviewHint:"\u5E2E\u6211\u603B\u7ED3\u521A\u624D\u526A\u8D34\u677F\u2026",starterMorningName:"\u6668\u95F4\u64AD\u62A5",starterMorningForm:"\u83DC\u5355\u680F \xB7 \u6BCF\u65E5 09:00",starterMorningDesc:"\u6BCF\u5929 09:00 \u81EA\u52A8\u6C47\u603B\u65E5\u5386\u4E0E\u5F85\u529E\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5373\u53EF\u8FFD\u95EE",starterMorningPrompt:"\u505A\u4E00\u4E2A\u5E38\u9A7B\u83DC\u5355\u680F\u7684\u5E94\u7528\u300C\u6668\u95F4\u64AD\u62A5\u300D\uFF0C\u6BCF\u5929 09:00 \u5B9A\u65F6\u6C47\u603B\u4ECA\u65E5\u91CD\u70B9\u4E0E\u5F85\u529E\uFF0C\u652F\u6301\u4E00\u952E\u8BED\u97F3\u64AD\u62A5\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5F39\u7A97\u53EF\u76F4\u63A5\u7EE7\u7EED\u8FFD\u95EE",starterMorningPreviewTitle:"\u4ECA\u65E5 3 \u9879\u91CD\u70B9",starterMorningPreviewPlay:"\u25B6 \u64AD\u62A5",starterTidyName:"\u684C\u9762\u7406\u8D27\u5458",starterTidyForm:"\u72EC\u7ACB\u7A97\u53E3",starterTidyDesc:"\u4E00\u952E\u8BC6\u522B\u4E0B\u8F7D\u4E0E\u622A\u56FE\u76EE\u5F55\uFF0C\u81EA\u52A8\u91CD\u547D\u540D\u5F52\u6863\u5E76\u53D1\u7CFB\u7EDF\u901A\u77E5",starterTidyPrompt:"\u505A\u4E00\u4E2A\u72EC\u7ACB\u7A97\u53E3\u5E94\u7528\u300C\u684C\u9762\u7406\u8D27\u5458\u300D\uFF0C\u4E00\u952E\u626B\u63CF\u4E0B\u8F7D\u548C\u622A\u56FE\u6587\u4EF6\u5939\uFF0C\u81EA\u52A8\u5206\u7C7B\u91CD\u547D\u540D\u5E76\u5F52\u6863\u6574\u7406\uFF0C\u5B8C\u6210\u540E\u53D1\u9001 macOS \u7CFB\u7EDF\u901A\u77E5",starterTidyPreviewStatus:"\u5DF2\u5F52\u6863 14 \u9879",starterPomoName:"\u9759\u9ED8\u756A\u8304",starterPomoForm:"\u83DC\u5355\u680F\u8BA1\u65F6\u5668",starterPomoDesc:"\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u8BA1\u65F6\u5668\uFF0C\u652F\u6301\u5FEB\u6377\u952E\u5F00\u5173\u4E0E\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPrompt:"\u505A\u4E00\u4E2A\u4E0D\u9700\u8981\u8054\u7F51\u6216 AI \u7684\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u756A\u8304\u949F\u300C\u9759\u9ED8\u756A\u8304\u300D\uFF0C\u652F\u6301\u5168\u5C40\u5FEB\u6377\u952E\u5F00\u59CB/\u6682\u505C\u300125 \u5206\u949F\u4E13\u6CE8\u5012\u8BA1\u65F6\u4E0E\u6BCF\u65E5\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPreviewCaption:"\u4E13\u6CE8\u4E2D \xB7 \u65E0\u9700 AI",activeBuildRunning:"\u6B63\u5728\u6784\u5EFA\u4E2D",activeBuildPhaseThinking:"\u6B63\u5728\u6784\u601D\u65B9\u6848",activeBuildPhaseTool:"\u6B63\u5728\u7F16\u5199\u4E0E\u9A8C\u8BC1",activeBuildPhaseSubagent:"\u540E\u53F0\u5E76\u884C\u6784\u5EFA\u4E2D",activeBuildPhaseQuestion:"\u7B49\u5F85\u4F60\u7684\u786E\u8BA4",activeBuildPhaseApproval:"\u7B49\u5F85\u4F60\u7684\u5BA1\u6279",activeBuildReturn:"\u8FD4\u56DE\u6784\u5EFA\u89C6\u56FE \u2192",formFactor_window:"\u72EC\u7ACB\u7A97\u53E3",formFactor_floating:"\u60AC\u6D6E\u7A97",formFactor_tray:"\u83DC\u5355\u680F",openApp:"\u6253\u5F00",focusApp:"\u5207\u5230\u524D\u53F0",openingApp:"\u6B63\u5728\u6253\u5F00\u2026",quitApp:"\u9000\u51FA",quittingApp:"\u6B63\u5728\u9000\u51FA\u2026",quitSuccess:"\u5DF2\u9000\u51FA\u300C{name}\u300D\u3002",quitError:"\u9000\u51FA\u5E94\u7528\u5931\u8D25\uFF1A{error}",runningBadge:"\u8FD0\u884C\u4E2D",chatModify:"\u5BF9\u8BDD\u4FEE\u6539",continueChatModify:"\u7EE7\u7EED\u5BF9\u8BDD\u4FEE\u6539",packagedBadge:"\u5DF2\u5B89\u88C5",draftBadge:"\u8349\u7A3F",noDescription:"\u6682\u65E0\u5E94\u7528\u8BF4\u660E",launchSuccess:"\u5DF2\u6253\u5F00\u300C{name}\u300D\u3002",launchError:"\u6253\u5F00\u5E94\u7528\u5931\u8D25\uFF1A{error}",repackSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5230 {path}\u3002",repackError:"\u91CD\u65B0\u6253\u5305\u5931\u8D25\uFF1A{error}",deleteSuccess:"\u5DF2\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\u3002",deleteError:"\u5378\u8F7D\u5220\u9664\u5931\u8D25\uFF1A{error}",cap_agent:"\u667A\u80FD\u5BF9\u8BDD",cap_stt:"\u8BED\u97F3\u8F93\u5165",cap_tts:"\u8BED\u97F3\u6717\u8BFB",cap_cua:"\u684C\u9762\u64CD\u63A7",cap_schedule:"\u5B9A\u65F6\u8FD0\u884C",cap_mcp:"MCP",cap_skills:"Skills",cap_workspace:"\u5DE5\u4F5C\u533A",approvalBannerTitle:"\u684C\u9762\u64CD\u63A7\u786E\u8BA4",approvalPendingCount:"{count} \u9879\u5F85\u786E\u8BA4",approvalHighRisk:"\u9AD8\u98CE\u9669",approvalFromApp:"\u6765\u81EA {name}",approvalAllowOnce:"\u5141\u8BB8\u672C\u6B21",approvalAllowAlways:"\u59CB\u7EC8\u5141\u8BB8",approvalDeny:"\u62D2\u7EDD",approvalResolved:"\u5DF2\u63D0\u4EA4\u5BA1\u6279\u7ED3\u679C\u3002",approvalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",settingsSectionMode:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",settingsSectionAppModels:"\u5168\u5C40 APP \u6A21\u578B\u4E0E API",settingsSectionPlugins:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",settingsSectionHelper:"\u6743\u9650\u4E0E Helper \u72B6\u6001",settingsSectionHotkeys:"\u5168\u5C40\u5FEB\u6377\u952E",settingsSectionVoice:"\u8BED\u97F3\u4E0E\u6717\u8BFB",settingsSectionStorage:"\u6743\u9650\u4E0E\u672C\u5730\u76EE\u5F55",helperSectionDesc:"\u7531\u5355\u4E00\u5E38\u9A7B Helper App \u7EDF\u4E00\u6258\u7BA1\u7CFB\u7EDF\u9EA6\u514B\u98CE\u3001\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\uFF0C\u7528\u6237\u5E94\u7528\u91CD\u5EFA\u65F6\u65E0\u9700\u91CD\u590D\u6388\u6743\u3002",helperStatusTitle:"DSH App Center Helper",helperStatusRunning:"\u8FD0\u884C\u4E2D \xB7 PID {pid}",helperStatusInstalledStopped:"\u5DF2\u5B89\u88C5 \xB7 \u672A\u8FD0\u884C",helperStatusNotInstalled:"\u672A\u5B89\u88C5",helperMicLabel:"\u9EA6\u514B\u98CE\u6743\u9650",helperAccessibilityLabel:"\u8F85\u52A9\u529F\u80FD\u6743\u9650",helperPermAuthorized:"\u5DF2\u6388\u6743",helperPermDenied:"\u5DF2\u62D2\u7EDD",helperPermNotDetermined:"\u5F85\u9996\u6B21\u8BF7\u6C42",helperPermUnknown:"\u672A\u77E5",helperPermTrusted:"\u5DF2\u6388\u6743",helperPermUntrusted:"\u672A\u6388\u6743",helperInstallStartBtn:"\u5B89\u88C5 / \u542F\u52A8 Helper",helperRestartBtn:"\u91CD\u542F Helper",helperInstalling:"\u6B63\u5728\u542F\u52A8\u2026",helperInstallDone:"Helper \u72B6\u6001\u5DF2\u66F4\u65B0\u3002",helperInstallError:"\u542F\u52A8 Helper \u5931\u8D25\uFF1A{error}",helperRefreshBtn:"\u5237\u65B0\u72B6\u6001",helperStatsSummary:"\u5DF2\u6CE8\u518C {hotkeys} \u4E2A\u5FEB\u6377\u952E \xB7 {panels} \u4E2A\u60AC\u6D6E\u7A97",hotkeysSectionDesc:"\u6240\u6709\u5E94\u7528\u5171\u4EAB\u7EDF\u4E00\u5FEB\u6377\u952E\u6CE8\u518C\u8868\uFF0C\u51B2\u7A81\u81EA\u52A8\u63D0\u793A\uFF0C\u4FEE\u6539\u540E\u5373\u65F6\u540C\u6B65\u5230 Helper\u3002",hotkeysEmpty:"\u5F53\u524D\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAppEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAction_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysAction_focusApp:"\u6253\u5F00 / \u805A\u7126\u5E94\u7528",hotkeysAction_workflow:"\u7EC4\u5408\u529F\u80FD\u6B65\u9AA4",hotkeysAction_custom:"\u81EA\u5B9A\u4E49\u52A8\u4F5C",hotkeysRecordPrompt:"\u6309\u4E0B\u7EC4\u5408\u952E\u2026",hotkeysRecordClickHint:"\u70B9\u51FB\u5F55\u5236\u5FEB\u6377\u952E\uFF08\u9700\u542B \u2318/\u2325/\u2303\uFF09",hotkeysRecordCancel:"Esc \u53D6\u6D88",hotkeysConflictBadge:"\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysBuiltinBadge:"\u5185\u7F6E",hotkeysResetDefault:"\u6062\u590D\u9ED8\u8BA4",hotkeysEdit:"\u7F16\u8F91\u5FEB\u6377\u952E",hotkeysAddForApp:"\u6DFB\u52A0\u5FEB\u6377\u952E",hotkeysRemove:"\u79FB\u9664\u5FEB\u6377\u952E",hotkeysSaved:"\u5DF2\u66F4\u65B0\u5FEB\u6377\u952E\u914D\u7F6E\u3002",hotkeysRemoved:"\u5DF2\u79FB\u9664\u5FEB\u6377\u952E\u3002",hotkeysError:"\u66F4\u65B0\u5FEB\u6377\u952E\u5931\u8D25\uFF1A{error}",hotkeysEnableAria:"\u542F\u7528\u6216\u7981\u7528\u5FEB\u6377\u952E",hotkeysDetailSection:"\u5168\u5C40\u5FEB\u6377\u952E",hotkeysComposerTitleAdd:"\u6DFB\u52A0\u5168\u5C40\u5FEB\u6377\u952E",hotkeysComposerTitleEdit:"\u7F16\u8F91\u5168\u5C40\u5FEB\u6377\u952E",hotkeysComposerTabAi:"\u5BF9\u8BDD\u63CF\u8FF0\u64CD\u4F5C",hotkeysComposerTabManual:"\u624B\u52A8\u914D\u7F6E",hotkeysComposerAppLabel:"\u6240\u5C5E\u5E94\u7528",hotkeysComposerAiLabel:"\u6309\u4E0B\u5FEB\u6377\u952E\u65F6\u60F3\u8981\u505A\u4EC0\u4E48\uFF1F",hotkeysComposerAiPlaceholder:"\u63CF\u8FF0\u6309\u4E0B\u5FEB\u6377\u952E\u8981\u505A\u4EC0\u4E48\uFF0C\u4F8B\u5982\uFF1A\u641C\u7D22\u6700\u8FD1\u4F1A\u8BAE\u7B14\u8BB0\u5E76\u6253\u5F00\u7B2C\u4E00\u7BC7",hotkeysComposerAiGenerate:"\u751F\u6210\u64CD\u4F5C\u6B65\u9AA4",hotkeysComposerAiGenerating:"\u6B63\u5728\u7F16\u6392\u6B65\u9AA4\u2026",hotkeysComposerAiExamplesLabel:"\u5FEB\u6377\u793A\u4F8B",hotkeysComposerAiPlanReady:"\u5DF2\u751F\u6210 {count} \u6B65\u6267\u884C\u6D41\u7A0B",hotkeysComposerAiMatchedRule:"\u89C4\u5219\u5339\u914D",hotkeysComposerAiMatchedAi:"AI \u7F16\u6392",hotkeysComposerAiTweakManual:"\u5728\u624B\u52A8\u914D\u7F6E\u4E2D\u8C03\u6574\u53C2\u6570 \u2192",hotkeysComposerAiNoCapsHint:"\u5F53\u524D\u5E94\u7528\u53CA\u5DF2\u5B89\u88C5\u5E94\u7528\u6682\u65E0\u53EF\u7EC4\u5408\u7684\u5F00\u653E\u529F\u80FD\uFF0C\u8BF7\u5207\u6362\u5230\u300C\u624B\u52A8\u914D\u7F6E\u300D\u521B\u5EFA\u6253\u5F00\u5E94\u7528\u6216\u60AC\u6D6E\u7A97\u5FEB\u6377\u952E\u3002",hotkeysComposerAiError:"\u7F16\u6392\u6B65\u9AA4\u5931\u8D25\uFF1A{error}",hotkeysComposerActionTypeLabel:"\u5FEB\u6377\u952E\u52A8\u4F5C",hotkeysComposerWorkflowStepsLabel:"\u6267\u884C\u6B65\u9AA4\uFF08\u6309\u987A\u5E8F\u4F9D\u6B21\u8C03\u7528\uFF09",hotkeysComposerWorkflowAddStep:"\u6DFB\u52A0\u6B65\u9AA4",hotkeysComposerWorkflowPickerPlaceholder:"\u9009\u62E9\u8981\u8C03\u7528\u7684\u5E94\u7528\u529F\u80FD\u2026",hotkeysComposerWorkflowGroupSelf:"\u672C\u5E94\u7528\u529F\u80FD",hotkeysComposerWorkflowGroupOther:"\u5176\u4ED6\u5E94\u7528\u529F\u80FD",hotkeysComposerWorkflowEmpty:"\u6682\u672A\u6DFB\u52A0\u6B65\u9AA4\uFF0C\u8BF7\u4ECE\u4E0A\u65B9\u9009\u62E9\u4E00\u4E2A\u529F\u80FD\u5E76\u70B9\u51FB\u300C\u6DFB\u52A0\u6B65\u9AA4\u300D\u3002",hotkeysComposerWorkflowInputLabel:"\u8F93\u5165\u53C2\u6570\uFF08JSON\uFF0C\u53EF\u9009\uFF09",hotkeysComposerWorkflowInputPlaceholder:'{"query": "{{prev.title}}"}',hotkeysComposerWorkflowInputHint:"\u652F\u6301\u7528 {{prev.xxx}} \u5F15\u7528\u4E0A\u4E00\u6B65\u8F93\u51FA\u5B57\u6BB5",hotkeysComposerWorkflowInputInvalid:"JSON \u683C\u5F0F\u6709\u8BEF\uFF0C\u8BF7\u68C0\u67E5\u62EC\u53F7\u4E0E\u5F15\u53F7\u3002",hotkeysComposerWorkflowStepMoveUp:"\u4E0A\u79FB\u6B65\u9AA4",hotkeysComposerWorkflowStepMoveDown:"\u4E0B\u79FB\u6B65\u9AA4",hotkeysComposerWorkflowStepRemove:"\u79FB\u9664\u6B65\u9AA4",hotkeysComposerNameLabel:"\u5FEB\u6377\u65B9\u5F0F\u540D\u79F0",hotkeysComposerNamePlaceholder:"\u4F8B\u5982\uFF1A\u6253\u5F00\u6700\u8FD1\u4F1A\u8BAE\u7B14\u8BB0",hotkeysComposerShortcutLabel:"\u5FEB\u6377\u952E",hotkeysComposerShortcutEmpty:"\u70B9\u51FB\u5F55\u5165\u5FEB\u6377\u952E",hotkeysComposerSave:"\u4FDD\u5B58\u5FEB\u6377\u952E",hotkeysComposerSaving:"\u4FDD\u5B58\u4E2D\u2026",hotkeysComposerNeedShortcut:"\u8BF7\u5148\u5F55\u5165\u4E00\u4E2A\u5305\u542B \u2318 / \u2325 / \u2303 \u7684\u5FEB\u6377\u952E\u3002",hotkeysComposerNeedSteps:"\u8BF7\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u529F\u80FD\u6B65\u9AA4\uFF0C\u6216\u9009\u62E9\u5176\u4ED6\u52A8\u4F5C\u7C7B\u578B\u3002",hotkeysComposerNeedApp:"\u8BF7\u5148\u9009\u62E9\u6240\u5C5E\u5E94\u7528\u3002",hotkeysComposerExampleSingle:"\u6267\u884C\u300C{action}\u300D",hotkeysComposerExampleChain:"\u5148{first}\uFF0C\u518D{second}",settingsAppModelsHint:"\u6240\u6709\u5185\u7F6E\u4E0E\u81EA\u5EFA\u5E94\u7528\u5171\u7528\u6B64\u6A21\u578B\u4E0E\u5E76\u53D1\u914D\u7F6E\uFF0C\u5E38\u89C4\u7FFB\u8BD1\u3001\u603B\u7ED3\u4E0E\u95EE\u7B54\u8D70\u65E0\u4F1A\u8BDD\u76F4\u8FDE\uFF0C\u4E0D\u6C61\u67D3\u4F1A\u8BDD\u5217\u8868",settingsLlmConcurrencyTitle:"\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyDesc:"\u6240\u6709 APP \u7684\u76F4\u8FDE LLM API \u8BF7\u6C42\u5171\u4EAB\u6B64\u5E76\u53D1\u4E0A\u9650\uFF081\u2013100\uFF0C\u9ED8\u8BA4 20\uFF09\uFF0C\u8D85\u51FA\u90E8\u5206\u81EA\u52A8\u6392\u961F",settingsLlmConcurrencyReset:"\u6062\u590D\u9ED8\u8BA4 (20)",settingsLlmConcurrencyQueueStatus:"\u5F53\u524D\u8FD0\u884C {active} \xB7 \u6392\u961F {queued}",settingsLlmConcurrencySaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570\u4E3A {value}\u3002",settingsLlmConcurrencySaveError:"\u66F4\u65B0\u5E76\u53D1\u4E0A\u9650\u5931\u8D25\uFF1A{error}",settingsLlmConcurrencyDecrease:"\u51CF\u5C11\u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyIncrease:"\u589E\u52A0\u6700\u5927\u5E76\u53D1\u6570",settingsPrimaryModelTitle:"\u4E3B\u6A21\u578B\uFF08\u6DF1\u5EA6\u95EE\u7B54\u4E0E\u62A5\u544A\u751F\u6210\uFF09",settingsPrimaryModelDesc:"\u7528\u4E8E\u6DF1\u5EA6\u95EE\u7B54\u3001\u8BBA\u6587\u5BFC\u8BFB\u3001Word/PPT \u62A5\u544A\u64B0\u5199\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 High",settingsAuxiliaryModelTitle:"\u8F85\u52A9\u6A21\u578B\uFF08\u7FFB\u8BD1\u3001\u6458\u8981\u4E0E\u5F52\u7C7B\uFF09",settingsAuxiliaryModelDesc:"\u7528\u4E8E\u9010\u9875\u7FFB\u8BD1\u3001\u7F51\u9875\u63D0\u70BC\u3001\u81EA\u52A8\u6807\u7B7E\u7B49\u8F7B\u91CF\u9AD8\u9891\u4EFB\u52A1\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 Low",settingsModelReset:"\u6062\u590D\u9ED8\u8BA4",settingsModelDefaultTag:"\u9ED8\u8BA4",settingsModelSaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u914D\u7F6E\u3002",settingsModelResetDone:"\u5DF2\u6062\u590D\u4E3A\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\u3002",settingsModelSaveError:"\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u5931\u8D25\uFF1A{error}",settingsReopenOnboardingTitle:"\u5F00\u59CB\u6307\u5F15\u4E0E\u529F\u80FD\u4ECB\u7ECD",settingsReopenOnboardingDesc:"\u91CD\u65B0\u6253\u5F00\u53EF\u89C6\u5316\u5F15\u5BFC\uFF0C\u67E5\u770B\u534F\u4F5C\u6A21\u5F0F\u4E0E\u589E\u5F3A\u63D2\u4EF6\u8BF4\u660E",settingsReopenOnboardingBtn:"\u91CD\u65B0\u6253\u5F00\u5F00\u59CB\u6307\u5F15",settingsSttTitle:"\u8BED\u97F3\u8F93\u5165\uFF08\u6309\u4F4F\u8BF4\u8BDD\uFF09",settingsTtsTitle:"\u8BED\u97F3\u6717\u8BFB\uFF08TTS\uFF09",settingsVoiceRemote:"\u5F53\u524D\u4F7F\u7528\u8FDC\u7AEF API \xB7 {provider}",settingsVoiceLocal:"\u5F53\u524D\u4F7F\u7528\u672C\u5730\u63D0\u4F9B\u5546 \xB7 {provider}",settingsVoiceUnavailable:"\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u670D\u52A1",settingsVoiceReady:"\u5DF2\u5C31\u7EEA",settingsVoiceNotReady:"\u672A\u5C31\u7EEA",settingsSyncVoice:"\u68C0\u6D4B\u5E76\u5207\u6362\u8FDC\u7AEF API",settingsSyncingVoice:"\u68C0\u6D4B\u4E2D\u2026",settingsSyncVoiceDone:"\u5DF2\u5237\u65B0\u8BED\u97F3\u4E0E\u6717\u8BFB\u670D\u52A1\u914D\u7F6E\u3002",settingsSyncVoiceError:"\u5237\u65B0\u8BED\u97F3\u914D\u7F6E\u5931\u8D25\uFF1A{error}",settingsCuaPolicyTitle:"\u684C\u9762\u64CD\u63A7 (CUA) \u9ED8\u8BA4\u7B56\u7565",settingsCuaPolicyDesc:"\u5F53\u72EC\u7ACB\u5E94\u7528\u8BF7\u6C42\u63A7\u5236\u5C4F\u5E55\u6216\u952E\u9F20\u65F6\u7684\u9ED8\u8BA4\u5904\u7406\u65B9\u5F0F",settingsCuaAsk:"\u6BCF\u6B21\u8BE2\u95EE",settingsCuaDeny:"\u59CB\u7EC8\u62D2\u7EDD",settingsCuaSaved:"\u5DF2\u66F4\u65B0\u684C\u9762\u64CD\u63A7\u9ED8\u8BA4\u7B56\u7565\u3002",settingsBridgeTitle:"\u7CFB\u7EDF\u5065\u5EB7\u4E0E\u81EA\u52A8\u6392\u969C",settingsBridgeReady:"\u8FD0\u884C\u6B63\u5E38",settingsBridgeOffline:"\u9700\u8981\u6392\u969C",settingsOpenTroubleshoot:"\u81EA\u52A8\u6392\u969C \u2192",settingsAppsDirTitle:"\u5E94\u7528\u6E90\u7801\u76EE\u5F55",settingsApplicationsDirTitle:"\u5E94\u7528\u5B89\u88C5\u76EE\u5F55",settingsOpenInFinder:"\u5728 Finder \u6253\u5F00",settingsOpenFinderError:"\u65E0\u6CD5\u5728 Finder \u6253\u5F00\uFF1A{error}",troubleshootTitle:"\u81EA\u52A8\u6392\u969C",troubleshootChecking:"\u6B63\u5728\u68C0\u6D4B\u7CFB\u7EDF\u4E0E\u5E95\u5EA7\u72B6\u6001\u2026",troubleshootRecheck:"\u91CD\u65B0\u68C0\u6D4B",troubleshootAutoFixAll:"\u4E00\u952E\u81EA\u52A8\u4FEE\u590D",troubleshootFixing:"\u6B63\u5728\u4FEE\u590D\u2026",troubleshootFixOne:"\u4FEE\u590D",troubleshootFixDone:"\u5DF2\u5B8C\u6210\u81EA\u52A8\u4FEE\u590D\u5E76\u91CD\u65B0\u68C0\u6D4B\u3002",troubleshootNothingToFix:"\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u9879\u5747\u5DF2\u6B63\u5E38\u3002",troubleshootError:"\u6392\u969C\u6267\u884C\u5931\u8D25\uFF1A{error}",troubleshootIncomingTitle:"\u6765\u81EA\u72EC\u7ACB\u5E94\u7528\u7684\u6392\u969C\u8BF7\u6C42",troubleshootOverallOk:"\u5E95\u5EA7\u4E0E\u5168\u90E8\u670D\u52A1\u8FD0\u884C\u6B63\u5E38",troubleshootOverallAttention:"\u68C0\u6D4B\u5230\u4EE5\u4E0B\u9879\u76EE\u9700\u8981\u5904\u7406",troubleshootShowDetails:"\u67E5\u770B\u6280\u672F\u8BE6\u60C5",troubleshootHideDetails:"\u6536\u8D77\u6280\u672F\u8BE6\u60C5",troubleshootStatusOk:"\u6B63\u5E38",troubleshootStatusWarn:"\u5F85\u4F18\u5316",troubleshootStatusError:"\u5F02\u5E38",troubleshootAllGoodHint:"\u73B0\u5728\u53EF\u4EE5\u76F4\u63A5\u56DE\u5230\u72EC\u7ACB\u5E94\u7528\u7EE7\u7EED\u4F7F\u7528\uFF0C\u5E95\u5EA7\u4F1A\u81EA\u52A8\u4FDD\u6301\u9759\u9ED8\u8FDE\u63A5\u3002",moreActions:"\u66F4\u591A",repackApp:"\u4EC5\u91CD\u65B0\u6253\u5305",repackingApp:"\u6253\u5305\u4E2D\u2026",repackAndRelaunch:"\u91CD\u88C5\u5E76\u91CD\u542F",repackingAndRelaunching:"\u6B63\u5728\u91CD\u88C5\u2026",repackRelaunchSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5E76\u91CD\u542F\u300C{name}\u300D\u3002",revealSourceInFinder:"\u5728 Finder \u663E\u793A\u6E90\u7801",revealBundleInFinder:"\u5728 Finder \u663E\u793A\u5E94\u7528",uninstallApp:"\u5378\u8F7D\u5220\u9664",uninstallConfirmTitle:"\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\uFF1F",uninstallConfirmBody:"\u5C06\u4ECE ~/Applications \u79FB\u9664\u5E94\u7528\u5305\uFF0C\u5E76\u53EF\u540C\u65F6\u5220\u9664\u672C\u5730\u6E90\u7801\u76EE\u5F55\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002",uninstallRemoveFiles:"\u540C\u65F6\u5220\u9664\u672C\u5730\u9879\u76EE\u76EE\u5F55\uFF08\u4E0D\u53EF\u6062\u590D\uFF09",cancel:"\u53D6\u6D88",confirmDelete:"\u5378\u8F7D\u5E76\u5220\u9664",deleting:"\u6B63\u5728\u79FB\u9664\u2026",dialogClose:"\u5173\u95ED",sessionsTitle:"\u5BF9\u8BDD\u8BB0\u5F55",sessionsTabBuild:"\u6784\u5EFA\u4E0E\u8FED\u4EE3",sessionsTabRuntime:"\u8FD0\u884C\u8BB0\u5F55",sessionsEmptyBuild:"\u6682\u65E0\u6784\u5EFA\u6216\u8FED\u4EE3\u8BB0\u5F55\u3002",sessionsEmptyRuntime:"\u8BE5\u5E94\u7528\u5C1A\u672A\u4EA7\u751F\u8FD0\u884C\u8BB0\u5F55\u3002",sessionUntitled:"\u672A\u547D\u540D\u4F1A\u8BDD",sessionRunning:"\u8FDB\u884C\u4E2D",returnToBuildView:"\u56DE\u5230\u6784\u5EFA\u89C6\u56FE",openRawSession:"\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD",studioTitle:"\u65B0\u5EFA\u5E94\u7528",studioHeaderSubtitle:"\u5148\u7528\u8349\u56FE\u786E\u8BA4\uFF0C\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",iterateTitle:"\u5BF9\u8BDD\u4FEE\u6539",iterateHeaderSubtitle:"\u5148\u8BF4\u660E\u4FEE\u6539\u76EE\u6807\uFF0C\u6D89\u53CA\u754C\u9762\u6539\u52A8\u65F6\u518D\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioHeading:"\u60F3\u5BF9\u300C{name}\u300D\u505A\u4EC0\u4E48\u4FEE\u6539\uFF1F",iterateStudioSubtitle:"\u5148\u544A\u8BC9\u6211\u4F60\u60F3\u6539\u4EC0\u4E48\uFF0C\u9700\u8981\u8C03\u6574\u754C\u9762\u65F6\u4F1A\u5148\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioPlaceholder:"\u4F8B\u5982\uFF1A\u8C03\u6574\u6D6E\u7A97\u5E03\u5C40\u3001\u65B0\u589E\u4E00\u4E2A\u5FEB\u6377\u952E\u3001\u4FEE\u590D\u67D0\u4E2A\u6309\u94AE\u4EA4\u4E92\u6216\u8865\u5145\u65B0\u529F\u80FD\u2026",iterateStudioSubmit:"\u5F00\u59CB\u4FEE\u6539",iterateStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",iterateStartError:"\u542F\u52A8\u4FEE\u6539\u5931\u8D25\uFF1A{error}",studioStartError:"\u542F\u52A8\u521B\u5EFA\u5931\u8D25\uFF1A{error}",studioDraftFallback:"\u65B0\u5EFA\u5E94\u7528",studioStatusWorking:"\u6784\u5EFA\u4E2D",studioStatusWaitingAsk:"\u5F85\u786E\u8BA4",studioStatusWaitingApproval:"\u7B49\u5F85\u5BA1\u6279",studioStatusCompleted:"\u5DF2\u5B8C\u6210",studioStatusIdle:"\u5DF2\u6682\u505C",studioStatusError:"\u9700\u5904\u7406",studioAppDetail:"\u5E94\u7528\u8BE6\u60C5",studioViewFullSession:"\u5B8C\u6574\u4F1A\u8BDD",studioAiName:"APP \u4E2D\u5FC3",studioNarrativeWorking:"\u6B63\u5728\u4E3A\u4F60\u89C4\u5212\u5E76\u6784\u5EFA\u8FD9\u4E2A macOS \u5E94\u7528\uFF0C\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u7B7E\u540D\u5E76\u88C5\u8FDB\u300C\u5E94\u7528\u7A0B\u5E8F\u300D\u3002",studioNarrativeAsk:"\u8BF7\u5148\u786E\u8BA4\u4E0B\u9762\u7684\u754C\u9762\u4E0E\u4EA4\u4E92\u65B9\u6848\uFF0C\u9009\u597D\u540E\u6211\u5C06\u7EE7\u7EED\u5B9E\u73B0\u5E76\u6253\u5305\u3002",studioNarrativeApproval:"\u6784\u5EFA\u8FC7\u7A0B\u89E6\u53D1\u4E86\u4E00\u9879\u9700\u8981\u4F60\u786E\u8BA4\u7684\u64CD\u4F5C\uFF0C\u8BF7\u5BA1\u6279\u540E\u7EE7\u7EED\u3002",studioNarrativeDone:"\u5DF2\u6784\u5EFA\u5E76\u7B7E\u540D\u5B8C\u6210\uFF0C\u968F\u65F6\u53EF\u4EE5\u6253\u5F00\u4F53\u9A8C\u6216\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u8C03\u6574\u3002",studioNarrativeIdle:"\u5F53\u524D\u6784\u5EFA\u5DF2\u6682\u505C\uFF0C\u4F60\u53EF\u4EE5\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\u6216\u5FAE\u8C03\u8981\u6C42\u3002",studioWorkingInline:"\u6B63\u5728\u8BBE\u8BA1\u4E0E\u6784\u5EFA\u2026",sessionApprovalBadge:"\u9700\u8981\u4F60\u7684\u5BA1\u6279",sessionApprovalFallbackReason:"\u6784\u5EFA\u52A9\u624B\u8BF7\u6C42\u6267\u884C\u8BE5\u64CD\u4F5C\uFF0C\u786E\u8BA4\u540E\u5C06\u7EE7\u7EED\u63A8\u8FDB\u3002",sessionApprovalAllowOnce:"\u5141\u8BB8\u672C\u6B21",sessionApprovalReject:"\u62D2\u7EDD",sessionApprovalResolving:"\u63D0\u4EA4\u4E2D\u2026",sessionApprovalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",sessionApprovalRemoteNotice:"\u5F53\u524D\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85\u5BA1\u6279\uFF0C\u8BF7\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u786E\u8BA4",sessionApprovalGoApprove:"\u524D\u5F80\u5BA1\u6279 \u2192",activityThinking:"\u6B63\u5728\u601D\u8003\u5E76\u89C4\u5212\u4E0B\u4E00\u6B65\u2026",activityWriteFile:"\u6B63\u5728\u7F16\u5199 {detail}",activityWriteFallback:"\u6B63\u5728\u7F16\u5199\u5E94\u7528\u4EE3\u7801\u2026",activityReadFile:"\u6B63\u5728\u67E5\u9605 {detail}",activityReadFallback:"\u6B63\u5728\u67E5\u9605\u9879\u76EE\u6587\u4EF6\u2026",activityRunBash:"\u6B63\u5728\u6267\u884C\u547D\u4EE4 {detail}",activityRunBashFallback:"\u6B63\u5728\u6267\u884C\u7EC8\u7AEF\u547D\u4EE4\u2026",activityWebSearch:"\u6B63\u5728\u68C0\u7D22\u8D44\u6599\u2026",activityWebSearchDetail:"\u6B63\u5728\u68C0\u7D22 {detail}",activityRunCode:"\u6B63\u5728\u6267\u884C\u6784\u5EFA\u811A\u672C\u2026",activityRunCodeDetail:"\u6B63\u5728\u6267\u884C {detail}",activitySubagent:"\u6B63\u5728\u534F\u8C03\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsRunning:"\u6B63\u5728\u5E76\u884C\u8FD0\u884C {count} \u4E2A\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsPill:"{count} \u4E2A\u5B50\u4EFB\u52A1\u5E76\u884C",activityToolGeneric:"\u6B63\u5728\u4F7F\u7528 {tool}\u2026",activityToolGenericDetail:"\u6B63\u5728\u4F7F\u7528 {tool} \xB7 {detail}",activityRecentLabel:"\u6700\u8FD1\uFF1A{action}",studioSteerPlaceholder:"\u7EE7\u7EED\u8865\u5145\u8981\u6C42\u6216\u5FAE\u8C03\u754C\u9762\u2026",studioSteerSend:"\u53D1\u9001",studioSteerSending:"\u53D1\u9001\u4E2D\u2026",studioSteerSent:"\u5DF2\u53D1\u9001\u7ED9\u6784\u5EFA\u52A9\u624B\u3002",studioSteerError:"\u53D1\u9001\u5931\u8D25\uFF1A{error}",studioStopRun:"\u505C\u6B62",studioStopping:"\u505C\u6B62\u4E2D\u2026",studioCompletionTitle:"\u5E94\u7528\u5DF2\u5C31\u7EEA",studioCompletionDesc:"\u5DF2\u5B89\u88C5\u5230\u300C\u5E94\u7528\u7A0B\u5E8F\u300D \xB7 \u5DF2\u7B7E\u540D",studioLaunchNow:"\u7ACB\u5373\u6253\u5F00",studioViewDetail:"\u5E94\u7528\u8BE6\u60C5",studioOpenFullChat:"\u5B8C\u6574\u4F1A\u8BDD",studioLatestReplyLabel:"\u6700\u65B0\u8FDB\u5C55",skipSelfVerifyLabel:"\u8BA9 Agent \u81EA\u52A8\u6821\u9A8C APP \u529F\u80FD",skipSelfVerifyHint:"\u9ED8\u8BA4\u5173\u95ED\u4EE5\u52A0\u5FEB\u4EA4\u4ED8\u901F\u5EA6\uFF1B\u5F00\u542F\u540E\u6784\u5EFA\u5B8C\u6210\u5C06\u7531 Agent \u81EA\u52A8\u622A\u56FE\u5E76\u6821\u9A8C\u6838\u5FC3\u529F\u80FD",modelDefault:"\u9ED8\u8BA4\u6A21\u578B",modelLoading:"\u52A0\u8F7D\u6A21\u578B\u2026",modelLabel:"\u6A21\u578B",modelEffortLabel:"\u63A8\u7406\u5F3A\u5EA6",modelEffortDefault:"\u9ED8\u8BA4",modelMenuAria:"\u9009\u62E9\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6",modelSearchPlaceholder:"\u641C\u7D22\u6A21\u578B\u6216\u63D0\u4F9B\u5546\u2026",modelEmpty:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",retryAction:"\u91CD\u8BD5",voiceHoldLabel:"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",voiceHoldOnlyLabel:"\u6309\u4F4F\u8BF4\u8BDD",voiceToggleOnlyLabel:"\u70B9\u51FB\u8BF4\u8BDD",voiceHybridHint:"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3",voiceStartingLabel:"\u51C6\u5907\u4E2D\u2026",voiceReleaseLabel:"\u677E\u5F00\u5B8C\u6210",voiceTapStopLabel:"\u70B9\u51FB\u5B8C\u6210",voiceCancelLabel:"\u53D6\u6D88\u5F55\u97F3",voiceTranscribing:"\u8BC6\u522B\u4E2D\u2026",voiceUnavailable:"\u8BED\u97F3\u4E0D\u53EF\u7528",voicePermissionDenied:"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",voiceTooShort:"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED",voiceEmptyResult:"\u672A\u8BC6\u522B\u5230\u8BED\u97F3",voiceError:"\u8BC6\u522B\u5931\u8D25\uFF1A{error}",voiceErrorShort:"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",timelineTitle:"\u6784\u5EFA\u8FDB\u5EA6",timelinePreparingTitle:"\u6B63\u5728\u6784\u601D\u65B9\u6848\u5E76\u7ED8\u5236\u754C\u9762\u8349\u56FE\u2026",timelinePreparingDesc:"\u7A0D\u540E\u5C06\u5C55\u793A\u53EF\u4EA4\u4E92\u8349\u56FE\u4F9B\u4F60\u786E\u8BA4\u3002\u968F\u65F6\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u67E5\u770B\u5B8C\u6574\u4F1A\u8BDD\u300D\u67E5\u770B\u8BE6\u7EC6\u8FC7\u7A0B\u3002",timelineIdleEmptyTitle:"\u7B49\u5F85\u4E0B\u4E00\u6B65\u6307\u793A",timelineIdleEmptyDesc:"\u53EF\u5728\u4E0B\u65B9\u8F93\u5165\u6216\u6309\u4F4F\u8BF4\u8BDD\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\uFF0C\u6216\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u3002",timelineProgressSteps:"\u5DF2\u5B8C\u6210 {done} / {total} \u9879",timelineParallelTag:"\u5E76\u884C",timelineParallelBranch:"\u5206\u652F {index}",timelineStatusPending:"\u5F85\u5F00\u59CB",timelineStatusActive:"\u8FDB\u884C\u4E2D",timelineStatusPaused:"\u5DF2\u6682\u505C",timelineStatusBlocked:"\u53D7\u963B",timelineStatusDone:"\u5DF2\u5B8C\u6210",timelineStatusRetired:"\u5DF2\u8DF3\u8FC7",timelineExpand:"\u5C55\u5F00",timelineCollapse:"\u6536\u8D77",timelineRemainingMin:"\u9884\u8BA1\u5269\u4F59 {min} \u5206\u949F",askBadge:"\u754C\u9762\u8349\u56FE\u786E\u8BA4",askVisualBadge:"\u53EF\u4EA4\u4E92\u9884\u89C8",askMultiSelectHint:"\u53EF\u591A\u9009",askSingleSelectHint:"\u5355\u9009\u4E00\u9879",askZoomIn:"\u5168\u5C4F\u9884\u89C8",askOpenFullscreen:"\u5168\u5C4F\u9884\u89C8\u4E0E\u9009\u62E9",askOptionsHeading:"\u9009\u62E9\u65B9\u6848",askSingleView:"\u5355\u56FE\u5168\u5C4F",askZoomTitle:"\u539F\u578B\u5168\u5C4F\u9884\u89C8",askCompareAll:"\u5E76\u6392\u5BF9\u6BD4",askCompareTitle:"\u65B9\u6848\u5E76\u6392\u5BF9\u6BD4",askCompareFit:"\u9002\u914D\u89C6\u56FE",askCompareActual:"\u539F\u59CB\u6BD4\u4F8B 1:1",askSelectThisOption:"\u9009\u62E9\u6B64\u65B9\u6848",askSelectedOption:"\u5DF2\u9009\u62E9",askLoadingVisual:"\u6B63\u5728\u52A0\u8F7D\u8349\u56FE\u9884\u89C8\u2026",askVisualLoadError:"\u8349\u56FE\u52A0\u8F7D\u5931\u8D25\uFF1A{error}",askCustomPlaceholder:"\u8865\u5145\u4FEE\u6539\u610F\u89C1\u6216\u504F\u597D\uFF08\u53EF\u9009\uFF09\u2026",askSubmit:"\u786E\u8BA4\u5E76\u7EE7\u7EED",askSubmitting:"\u63D0\u4EA4\u4E2D\u2026",askSubmitError:"\u63D0\u4EA4\u786E\u8BA4\u5931\u8D25\uFF1A{error}",askStepProgress:"\u7B2C {current} / {total} \u9898",askPrev:"\u4E0A\u4E00\u9879",askNext:"\u4E0B\u4E00\u9879",askSelectRequired:"\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u65B9\u6848\u6216\u586B\u5199\u8865\u5145\u610F\u89C1\u3002",askNeedConfirm:"\u9700\u8981\u4F60\u786E\u8BA4",askLetAiDecide:"\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\uFF0C\u4E0D\u518D\u8BE2\u95EE",askLetAiDecidePayload:"\u8BF7\u7531\u4F60\u81EA\u4E3B\u51B3\u5B9A\u5269\u4F59\u7EC6\u8282\uFF0C\u4E0D\u8981\u518D\u7EE7\u7EED\u8BE2\u95EE\uFF0C\u76F4\u63A5\u6309\u6700\u4F73\u65B9\u6848\u5B9E\u73B0\u5E76\u6253\u5305\u4EA4\u4ED8\u3002",detailCapabilitiesSection:"\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3 (Schema)",detailCapabilitiesDesc:"\u5176\u4ED6 DSH \u63D2\u4EF6\u6216 Agent \u53EF\u901A\u8FC7 Typert \u53D1\u73B0\u5E76\u8C03\u7528\u8BE5\u5E94\u7528\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3\u3002",detailCapabilitiesEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u5728 app.json \u4E2D\u58F0\u660E\u5BF9\u5916\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3\u3002",detailCapabilityMode_headless:"\u65E0\u5934\u540E\u53F0 (headless)",detailCapabilityMode_uiRpc:"\u754C\u9762 RPC (ui-rpc)",detailCapabilityReadOnly:"\u53EA\u8BFB",detailCapabilityMutating:"\u64CD\u4F5C",detailCapabilitySchemaInput:"\u8F93\u5165 Schema",detailCapabilitySchemaOutput:"\u8F93\u51FA Schema",detailCapabilityWakeMode:"\u5524\u9192\uFF1A{mode}",detailProDetailsShow:"\u4E13\u4E1A\u8BE6\u60C5",detailProDetailsHide:"\u6536\u8D77\u4E13\u4E1A\u8BE6\u60C5",detailInteropSection:"\u4E92\u901A\u4E0E\u6743\u9650",detailCrossAppSectionTitle:"\u8DE8\u5E94\u7528\u4E0E DSH \u6743\u9650",detailInteropProvidedTitle:"\u5BF9\u5916\u63D0\u4F9B\u7684\u529F\u80FD",detailInteropProvidedDesc:"\u63A7\u5236\u54EA\u4E9B\u5E94\u7528\u3001\u5BF9\u8BDD\u6216\u63D2\u4EF6\u53EF\u4EE5\u4F7F\u7528\u6B64\u5E94\u7528\u63D0\u4F9B\u7684\u529F\u80FD\u3002",detailInteropShowSchema:"\u67E5\u770B\u63A5\u53E3\u5B9A\u4E49",detailInteropHideSchema:"\u6536\u8D77\u63A5\u53E3\u5B9A\u4E49",detailCapModeHeadless:"\u540E\u53F0\u9759\u9ED8",detailCapModeHeadlessTooltip:"\u540E\u53F0\u9759\u9ED8\u6267\u884C\uFF0C\u65E0\u9700\u8DF3\u8F6C\u754C\u9762",detailCapModeUiRpc:"\u524D\u53F0\u5524\u8D77",detailCapModeUiRpcTooltip:"\u524D\u53F0\u663E\u793A\u6267\u884C\uFF0C\u672A\u6253\u5F00\u65F6\u4F1A\u81EA\u52A8\u5524\u9192\u5E76\u8DF3\u8F6C\u754C\u9762",detailCapAudienceApps:"\u5E94\u7528",detailCapAudienceDsh:"DSH",detailCapAudiencePlugins:"\u63D2\u4EF6",detailCapAudienceNone:"\u672A\u5F00\u653E",detailInteropAllowOtherApps:"\u5141\u8BB8\u5176\u4ED6\u5E94\u7528\u8C03\u7528",detailInteropAllowDsh:"\u5141\u8BB8 DSH \u5BF9\u8BDD\u8C03\u7528",detailInteropAllowDshHint:"\u5F00\u542F\u540E\u53EF\u5728 DSH \u4E3B\u5BF9\u8BDD\u4E2D\u76F4\u63A5\u8BA9 AI \u8C03\u7528\u6B64\u529F\u80FD",detailInteropAllowPlugins:"\u5141\u8BB8\u5176\u4ED6\u63D2\u4EF6\u8C03\u7528",detailInteropDshToolLabel:"DSH \u5DE5\u5177\u540D\uFF1A{name}",detailInteropOutboundTitle:"\u6B64\u5E94\u7528\u53EF\u4EE5\u8C03\u7528\u4EC0\u4E48",detailInteropCallOtherAppsTitle:"\u8C03\u7528\u5176\u4ED6\u5E94\u7528\u7684\u529F\u80FD",detailInteropCallOtherAppsDesc:"\u5141\u8BB8\u6B64\u5E94\u7528\u8C03\u7528\u4F60\u5B89\u88C5\u7684\u5176\u4ED6\u5E94\u7528\u6240\u63D0\u4F9B\u7684\u529F\u80FD\u3002",detailInteropScopeAll:"\u5168\u90E8\u5E94\u7528",detailInteropScopeSelected:"\u4EC5\u9650\u6307\u5B9A",detailInteropTargetsEmpty:"\u76EE\u524D\u8FD8\u6CA1\u6709\u5176\u4ED6\u5E94\u7528\u5BF9\u5916\u63D0\u4F9B\u529F\u80FD\u3002",detailInteropTargetCount:"{selected}/{total} \u9879",detailInteropTargetDisabledNote:"\u5BF9\u65B9\u672A\u5F00\u653E\u5176\u4ED6\u5E94\u7528\u8C03\u7528",detailInteropDshDelegationTitle:"\u4EA4\u7ED9 DSH \u505A\u6DF1\u5EA6\u7814\u7A76",detailInteropDshDelegationDesc:"\u5141\u8BB8\u6B64\u5E94\u7528\u5728\u6307\u5B9A\u6587\u4EF6\u5939\u5F00\u542F\u65B0\u7684 DSH \u4E3B\u5BF9\u8BDD\uFF0C\u7528\u4E8E\u8BBA\u6587\u590D\u73B0\u3001\u4EE3\u7801\u5B9E\u9A8C\u7B49\u6DF1\u5EA6\u4EFB\u52A1\uFF0C\u5E76\u663E\u793A\u8DF3\u8F6C\u5361\u7247\u3002",detailInteropSaved:"\u4E92\u901A\u6743\u9650\u5DF2\u66F4\u65B0\u3002",detailInteropSaveError:"\u66F4\u65B0\u4E92\u901A\u6743\u9650\u5931\u8D25\uFF1A{error}",detailProSectionTitle:"\u5F00\u53D1\u8005\u4E0E\u6280\u672F\u4FE1\u606F",detailProMetaLabel:"\u5E94\u7528\u4FE1\u606F",detailProSystemCapsLabel:"\u7CFB\u7EDF\u5E95\u5C42\u80FD\u529B",detailProActionsLabel:"\u7EF4\u62A4\u4E0E\u76EE\u5F55",detailProSessionsLabel:"\u4F1A\u8BDD\u4E0E\u6784\u5EFA\u8BB0\u5F55",settingsCreationModeTitle:"\u521B\u4F5C\u65B9\u5F0F",settingsCreationModeHint:"\u51B3\u5B9A\u65B0\u5EFA\u6216\u4FEE\u6539\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u786E\u8BA4\u6280\u672F\u7EC6\u8282\u3002",settingsAssistantSection:"\u8BED\u97F3\u4E0E\u684C\u9762\u52A9\u624B",settingsAssistantVoiceTitle:"\u8BED\u97F3\u8F93\u5165\u4E0E\u6717\u8BFB",settingsAssistantHelperTitle:"\u684C\u9762\u8F85\u52A9\u670D\u52A1",settingsAssistantReady:"\u5C31\u7EEA",settingsAssistantNeedsAuth:"\u9700\u8981\u6388\u6743",settingsAssistantNotStarted:"\u672A\u542F\u52A8",settingsAssistantVoiceReadyDesc:"\u8BED\u97F3\u542C\u5199\u4E0E\u6717\u8BFB\u5747\u5DF2\u53EF\u7528\u3002",settingsAssistantVoiceNeedsSyncDesc:"\u6B63\u5728\u4F7F\u7528\u9ED8\u8BA4\u914D\u7F6E\u6216\u5C1A\u672A\u5C31\u7EEA\uFF0C\u53EF\u4E00\u952E\u540C\u6B65\u3002",settingsAssistantHelperReadyDesc:"\u5168\u5C40\u5FEB\u6377\u952E\u3001\u60AC\u6D6E\u7A97\u4E0E\u9EA6\u514B\u98CE\u6743\u9650\u5DF2\u5C31\u7EEA\u3002",settingsAssistantHelperAuthDesc:"\u8BF7\u5728\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u9EA6\u514B\u98CE\u6216\u8F85\u52A9\u529F\u80FD\u6743\u9650\u3002",settingsAssistantHelperStoppedDesc:"\u542F\u52A8\u684C\u9762\u8F85\u52A9\u670D\u52A1\u4EE5\u542F\u7528\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\u3002",settingsAdvancedToggleShow:"\u9AD8\u7EA7\u4E0E\u5F00\u53D1\u8005\u9009\u9879",settingsAdvancedToggleHide:"\u6536\u8D77\u9AD8\u7EA7\u4E0E\u5F00\u53D1\u8005\u9009\u9879",settingsAdvancedHint:"\u6A21\u578B\u914D\u7F6E\u3001\u5E76\u53D1\u961F\u5217\u3001\u63D2\u4EF6\u4F5C\u7528\u57DF\u3001CUA \u6743\u9650\u7B56\u7565\u4E0E\u672C\u5730\u6280\u672F\u8BCA\u65AD\u3002",settingsTechDiagnosticsTitle:"\u6280\u672F\u8BCA\u65AD\u4E0E\u672C\u5730\u76EE\u5F55",rowConfigSummary:"\u7BA1\u7406\u534F\u4F5C\u6A21\u5F0F\u3001\u589E\u5F3A\u63D2\u4EF6\u8303\u56F4\u4E0E\u684C\u9762\u5E94\u7528\u80FD\u529B",rowConfigOpenSettings:"\u6253\u5F00 APP \u4E2D\u5FC3\u8BBE\u7F6E \u2192",rowConfigModeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",rowConfigScopesLabel:"\u589E\u5F3A\u63D2\u4EF6\u4F5C\u7528\u8303\u56F4"};function va(e,t,a){let n=e(t,a);return a?n.replace(/\{(\w+)\}/g,(i,r)=>a[r]!==void 0?String(a[r]):`{${r}}`):n}var ce=he(ct(),1);var ut=he(Xe(),1);function Ds({size:e=16,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})})}function Av({size:e=14,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("rect",{x:4,y:4,width:8,height:8,rx:1.5,fill:"currentColor"})})}function Nv({size:e=15,className:t}){return(0,ut.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,ut.jsx)("rect",{x:5.75,y:2.25,width:4.5,height:7.5,rx:2.25,stroke:"currentColor",strokeWidth:1.4}),(0,ut.jsx)("path",{d:"M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2M5.75 14h4.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round"})]})}function Tv({size:e=13,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M6.5 3.5H4a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 4 13.5h7a1.5 1.5 0 0 0 1.5-1.5V9.5M9.5 2.5h4v4M13.25 2.75L7.5 8.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function Ua({size:e=12,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M3.5 8.5l3 3 6-6.5",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})})}function cp({size:e=12,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M6 3.75L10.25 8 6 12.25",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})})}function Dl({size:e=13,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M9.5 2.75h3.75V6.5M13 3L9 7M6.5 13.25H2.75V9.5M3 13l4-4",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function mr({size:e=14,className:t}){let a=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dsh-app-center-spinner ${t}`:"dsh-app-center-spinner","aria-hidden":"true",focusable:"false",children:a.map((n,i)=>(0,ut.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${n} 8 8)`},n))})}var ne=he(Xe(),1);function Z2({children:e}){return ce.default.createElement(ce.default.Fragment,null,e)}function K2(){return!1}function J2(){return Z2}var Dv={default:null,routableProviders:[],groups:[],failures:[]};async function zv(e,t){return t?t():e?e.fetchCatalog():Dv}async function Rv(e,t){if(t.selectModelOverride){await t.selectModelOverride(e);return}!t.sessionId||!t.modelBridge||await t.modelBridge.applySessionModel(t.sessionId,e)}function W2(e){let t=e,a=new Set,n=()=>{for(let i of a)i()};return{getSnapshot:()=>t,subscribe:i=>(a.add(i),()=>{a.delete(i)}),set:i=>{t=i,n()},patch:i=>{t={...t,...i},n()}}}function Mv(e,t){return e===t?!0:!e||!t?!1:e.provider===t.provider&&e.model===t.model&&(e.reasoningEffort??void 0)===(t.reasoningEffort??void 0)}function $2({modelBridge:e,entry:t,sessionId:a,value:n,disabled:i,autoSelectDefault:r=!0,onChange:l}){let o=(0,ce.useRef)(l);o.current=l;let s=(0,ce.useRef)(n);s.current=n;let u=(0,ce.useSyncExternalStore)((0,ce.useCallback)(f=>e.subscribeSessions(f),[e]),(0,ce.useCallback)(()=>e.getSessionsSnapshot(),[e])),c=(0,ce.useMemo)(()=>{if(!a||typeof t.inject!="function")return null;u?.byId?.[a];try{let f=t.inject(a);if(f&&typeof f.available=="boolean"&&f.directory&&typeof f.directory.getSnapshot=="function"&&typeof f.directory.subscribe=="function"&&typeof f.load=="function"&&typeof f.select=="function")return f}catch{}return null},[t,a,u]),d=(0,ce.useMemo)(()=>W2({current:n,routable:null,groups:[],failures:[],status:"idle",pending:null,error:null}),[e]);(0,ce.useEffect)(()=>{if(c)return;let f=d.getSnapshot();if(n&&!Mv(f.current,n)){let b=f.groups.length>0?f.groups.some(w=>w.id===n.provider&&w.models.some(T=>T.id===n.model)):f.routable;d.patch({current:n,routable:b})}},[c,n,d]);let p=(0,ce.useCallback)(()=>{d.getSnapshot().status!=="loading"&&(d.patch({status:"loading",error:null}),zv(e).then(b=>{let w=s.current??d.getSnapshot().current??b.default,T=w?b.groups.some(M=>M.id===w.provider&&M.models.some(R=>R.id===w.model)):null;d.set({current:w,routable:T,groups:b.groups,failures:b.failures,status:"ready",pending:null,error:null}),r&&!s.current&&b.default&&o.current(b.default)}).catch(b=>{d.patch({status:"error",error:b instanceof Error?b.message:String(b)})}))},[e,d,r]);(0,ce.useEffect)(()=>{if(c){c.load();return}return p(),e.subscribeRemote(()=>{d.getSnapshot().groups.length===0&&p()})},[e,c,p,d]),(0,ce.useEffect)(()=>{if(!c)return;let f=()=>{let b=c.directory.getSnapshot()?.current;b&&!Mv(b,s.current)&&o.current(b)};return f(),c.directory.subscribe(f)},[c]);let h=(0,ce.useCallback)(async f=>{let w=d.getSnapshot().groups.find(M=>M.id===f.provider)?.models.find(M=>M.id===f.model),T={provider:f.provider,model:f.model,...f.reasoningEffort!==void 0?{reasoningEffort:f.reasoningEffort}:w?.reasoning?.defaultEffort!==void 0?{reasoningEffort:w.reasoning.defaultEffort}:{}};d.patch({status:"selecting",pending:T,error:null});try{return a&&await Rv(T,{modelBridge:e,sessionId:a}),await o.current(T),d.patch({current:T,routable:!0,status:"ready",pending:null,error:null}),{ok:!0,value:void 0}}catch(M){let R=M instanceof Error?M.message:String(M);return d.patch({status:"error",pending:null,error:R}),{ok:!1,error:{code:"app-center/select-failed",message:R}}}},[e,a,d]),y=(0,ce.useMemo)(()=>e.bindLocale(t.locale||"model"),[e,t.locale]),x=(0,ce.useCallback)((f,b,w)=>{let M=e.getSlotEntries(f)[0];if(M&&typeof M.component=="function"){let q=M.component,j=M.locale?e.bindLocale(M.locale):y;return ce.default.createElement(q,{...b,t:j})}return w&&"fallback"in w?w.fallback:b.model?.name??null},[e,y]),C=(0,ce.useCallback)(f=>{try{let b=e.resolveLocaleText?.(f);if(typeof b=="string")return b}catch{}return typeof f=="string"?f:""},[e]),g=t.component,m=c??{available:!0,directory:d,load:p,select:h};return ce.default.createElement(g,{locked:i,available:m.available,directory:m.directory,load:m.load,select:m.select,resolveText:C,t:y,renderSlot:x,useMobile:K2,useDocumentPortal:J2})}var dp=class extends ce.default.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?this.props.fallback:this.props.children}};function ew({modelBridge:e,t,sessionId:a,value:n,disabled:i=!1,compact:r=!1,autoSelectDefault:l=!0,menuPlacement:o="up",onChange:s,loadCatalogOverride:u,selectModelOverride:c}){let[d,p]=(0,ce.useState)(Dv),[h,y]=(0,ce.useState)(!1),[x,C]=(0,ce.useState)(!1),[g,m]=(0,ce.useState)(!1),[f,b]=(0,ce.useState)("root"),[w,T]=(0,ce.useState)(""),[M,R]=(0,ce.useState)(null),q=(0,ce.useRef)(null),j=(0,ce.useRef)(null),X=(0,ce.useCallback)(async()=>{y(!0),R(null);try{let S=await zv(e,u);p(S),l&&!n&&S.default&&s(S.default)}catch(S){R(S instanceof Error?S.message:String(S))}finally{y(!1)}},[e,u,n,s,l]);(0,ce.useEffect)(()=>{X()},[e,u]),(0,ce.useEffect)(()=>{if(!g)return;let S=_=>{q.current&&!q.current.contains(_.target)&&(m(!1),b("root"))},D=_=>{_.key==="Escape"&&(_.preventDefault(),f!=="root"?b("root"):m(!1))};return document.addEventListener("mousedown",S),document.addEventListener("keydown",D),()=>{document.removeEventListener("mousedown",S),document.removeEventListener("keydown",D)}},[g,f]),(0,ce.useEffect)(()=>{g&&f==="model"&&j.current?.focus()},[g,f]);let H=n??d.default,ie=(0,ce.useMemo)(()=>d.groups.flatMap(S=>S.models.map(D=>({group:S,model:D}))),[d.groups]),B=(0,ce.useMemo)(()=>{if(H)return ie.find(S=>S.group.id===H.provider&&S.model.id===H.model)},[ie,H]),G=B?.model.reasoning,J=H?.reasoningEffort??G?.defaultEffort,oe=(0,ce.useMemo)(()=>{if(!(!G||!J))return G.efforts.find(S=>S.id===J)?.name??J},[G,J]),re=(0,ce.useMemo)(()=>{let S=w.trim().toLowerCase();return S?d.groups.map(D=>({...D,models:D.models.filter(_=>_.name.toLowerCase().includes(S)||_.id.toLowerCase().includes(S)||D.name.toLowerCase().includes(S))})).filter(D=>D.models.length>0):d.groups},[d.groups,w]),Q=async S=>{R(null),C(!0);try{await Rv(S,{modelBridge:e,sessionId:a,selectModelOverride:c}),await s(S),m(!1),b("root")}catch(D){R(D instanceof Error?D.message:String(D))}finally{C(!1)}},te=B?.model.name??H?.model??t(h?"modelLoading":"modelDefault"),de=ie.length>4;return(0,ne.jsxs)("div",{ref:q,className:r?"dsh-app-center-model-wrap dsh-app-center-model-wrap-compact":"dsh-app-center-model-wrap",children:[(0,ne.jsxs)("button",{type:"button",className:"dsh-app-center-model-trigger",disabled:i||x,"aria-haspopup":"menu","aria-expanded":g,title:oe?`${te} \xB7 ${oe}`:te,onClick:()=>{g?(m(!1),b("root")):(T(""),b(G?"root":"model"),m(!0),X())},children:[(0,ne.jsx)("span",{className:"dsh-app-center-model-name",children:te}),oe&&(0,ne.jsx)("span",{className:"dsh-app-center-model-effort",children:oe}),x?(0,ne.jsx)(mr,{size:11}):(0,ne.jsx)("svg",{className:"dsh-app-center-model-chevron","data-open":g?"true":void 0,width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ne.jsx)("path",{d:"M4.5 6.25L8 9.75l3.5-3.5"})})]}),g&&(0,ne.jsxs)("div",{className:"dsh-app-center-model-menu","data-placement":o,role:"menu","aria-label":t("modelMenuAria"),children:[f==="root"&&(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>b("model"),children:[(0,ne.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelLabel")}),(0,ne.jsx)("span",{className:"dsh-app-center-model-row-val",children:te}),(0,ne.jsx)(cp,{size:12})]}),G&&(0,ne.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>b("effort"),children:[(0,ne.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelEffortLabel")}),(0,ne.jsx)("span",{className:"dsh-app-center-model-row-val",children:oe??t("modelEffortDefault")}),(0,ne.jsx)(cp,{size:12})]})]}),f==="model"&&(0,ne.jsxs)(ne.Fragment,{children:[G&&(0,ne.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,ne.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>b("root"),children:["\u2039 ",t("modelLabel")]})}),de&&(0,ne.jsx)("div",{className:"dsh-app-center-model-search-row",children:(0,ne.jsx)("input",{ref:j,type:"text",className:"dsh-app-center-model-search",value:w,placeholder:t("modelSearchPlaceholder"),onChange:S=>T(S.target.value)})}),h&&d.groups.length===0&&(0,ne.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelLoading")}),M&&(0,ne.jsxs)("div",{className:"dsh-app-center-model-err",children:[(0,ne.jsx)("span",{children:M}),(0,ne.jsx)("button",{type:"button",className:"dsh-app-center-model-retry",onClick:()=>void X(),children:t("retryAction")})]}),(0,ne.jsxs)("div",{className:"dsh-app-center-model-groups",children:[re.map(S=>(0,ne.jsxs)("div",{className:"dsh-app-center-model-group",children:[(0,ne.jsx)("div",{className:"dsh-app-center-model-group-title",children:S.name}),S.models.map(D=>{let _=H?.provider===S.id&&H?.model===D.id;return(0,ne.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":_,className:"dsh-app-center-model-opt","data-selected":_?"true":void 0,disabled:x,onClick:()=>{let se=_?H?.reasoningEffort??D.reasoning?.defaultEffort:D.reasoning?.defaultEffort;Q({provider:S.id,model:D.id,...se?{reasoningEffort:se}:{}})},children:[(0,ne.jsx)("span",{className:"dsh-app-center-model-opt-name",title:D.name,children:D.name}),_&&(0,ne.jsx)("span",{className:"dsh-app-center-model-check",children:(0,ne.jsx)(Ua,{size:13})})]},`${S.id}/${D.id}`)})]},S.id)),!h&&re.length===0&&(0,ne.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelEmpty")})]})]}),f==="effort"&&G&&H&&(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,ne.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>b("root"),children:["\u2039 ",t("modelEffortLabel")]})}),(0,ne.jsx)("div",{className:"dsh-app-center-model-groups",children:G.efforts.map(S=>{let D=J===S.id;return(0,ne.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":D,className:"dsh-app-center-model-opt","data-selected":D?"true":void 0,disabled:x,onClick:()=>{Q({provider:H.provider,model:H.model,reasoningEffort:S.id})},children:[(0,ne.jsx)("span",{className:"dsh-app-center-model-opt-name",children:S.name}),D&&(0,ne.jsx)("span",{className:"dsh-app-center-model-check",children:(0,ne.jsx)(Ua,{size:13})})]},S.id)})})]})]})]})}function Bv(e){let{modelBridge:t,sessionId:a,value:n,disabled:i=!1,autoSelectDefault:r=!0,onChange:l,loadCatalogOverride:o,selectModelOverride:s}=e,u=(0,ce.useMemo)(()=>!t||o||s?null:t.getNativeModelSlotEntry(),[t,o,s]),c=(0,ne.jsx)(ew,{...e});return t&&u?(0,ne.jsx)(dp,{fallback:c,children:(0,ne.jsx)($2,{modelBridge:t,entry:u,sessionId:a,value:n,disabled:i,autoSelectDefault:r,onChange:l})}):c}var jt=he(ct(),1);var pp=he(Xe(),1),Ov=()=>()=>{},tw=()=>{};function aw(e,t,a){let n=(0,jt.useSyncExternalStore)((0,jt.useCallback)(u=>e?e.subscribeSessions(u):Ov(),[e]),(0,jt.useCallback)(()=>e?e.getSessionsSnapshot():void 0,[e])),i=(0,jt.useMemo)(()=>{try{return e?.getTimelineFace(t)}catch{return}},[e,t,n]),r=(0,jt.useSyncExternalStore)((0,jt.useCallback)(u=>i?i.subscribe(u):Ov(),[i]),(0,jt.useCallback)(()=>i?i.getSnapshot():tw(),[i])),l=n?.projectionsBySession?.[t]?.values?.timeline,o=n?.byId?.[t]?.running;return{raw:r??l??a,liveRunning:o}}function hp({sessionBridge:e,t,sessionId:a,running:n,fallbackTimeline:i,suppressEmptyWorkingPill:r=!1,collapsible:l=!1,defaultCollapsed:o=!1,autoCollapseOnComplete:s=!1,className:u}){let{raw:c,liveRunning:d}=aw(e,a,i),p=d??n,h=(0,jt.useMemo)(()=>t("cancel")==="Cancel"?"en":"zh",[t]),y=(0,jt.useMemo)(()=>op(c),[c]),x=(0,jt.useMemo)(()=>{if(!y||y.trees.length===0)return null;if(y.activeTreeId){let g=y.trees.find(m=>m.id===y.activeTreeId);if(g)return g}return y.trees[y.trees.length-1]??null},[y]);return!(0,jt.useMemo)(()=>!!(x&&x.tasks.some(g=>g.status!=="retired")),[x])&&!p?r?null:(0,pp.jsx)("p",{className:"dsh-app-center-idle-note",children:t("timelineIdleEmptyDesc")}):(0,pp.jsx)(Ns,{timeline:y??c,running:p,title:x?.title?void 0:t("timelineTitle"),locale:h,collapsible:l,defaultCollapsed:o,autoCollapseOnComplete:s,suppressEmptyWorkingPill:r,className:u})}var ke=he(ct(),1);function nw(e,t,a=16e3){if(e.length===0||t<=0)return new Float32Array(0);if(t===a)return e;let n=t/a,i=Math.max(1,Math.round(e.length/n)),r=new Float32Array(i);for(let l=0;l<i;l+=1){let o=l*n,s=Math.floor(o),u=Math.min(s+1,e.length-1),c=o-s;r[l]=e[s]*(1-c)+e[u]*c}return r}function iw(e,t=16e3){let r=e.length*2,l=new ArrayBuffer(44+r),o=new DataView(l),s=(c,d)=>{for(let p=0;p<d.length;p+=1)o.setUint8(c+p,d.charCodeAt(p))};s(0,"RIFF"),o.setUint32(4,36+r,!0),s(8,"WAVE"),s(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,1,!0),o.setUint32(24,t,!0),o.setUint32(28,t*1*2,!0),o.setUint16(32,1*2,!0),o.setUint16(34,16,!0),s(36,"data"),o.setUint32(40,r,!0);let u=44;for(let c=0;c<e.length;c+=1){let d=Math.max(-1,Math.min(1,e[c])),p=d<0?Math.round(d*32768):Math.round(d*32767);o.setInt16(u,p,!0),u+=2}return new Uint8Array(l)}function rw(e){let a=[];for(let n=0;n<e.length;n+=32768){let i=e.subarray(n,Math.min(n+32768,e.length)),r="";for(let l=0;l<i.length;l+=1)r+=String.fromCharCode(i[l]);a.push(r)}return btoa(a.join(""))}function lw(e){let t=0;for(let i of e)t+=i.length;let a=new Float32Array(t),n=0;for(let i of e)a.set(i,n),n+=i.length;return a}async function fp(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),a=window.AudioContext||window.webkitAudioContext;if(!a){for(let c of t.getTracks())c.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let n=new a;if(n.state==="suspended")try{await n.resume()}catch{}let i=n.createMediaStreamSource(t),r=n.createScriptProcessor(4096,1,1),l=n.createGain();l.gain.value=0;let o=[],s=!0;r.onaudioprocess=c=>{if(!s)return;let d=c.inputBuffer.getChannelData(0),p=new Float32Array(d.length);if(p.set(d),o.push(p),e){let h=0;for(let x=0;x<d.length;x+=1)h+=d[x]*d[x];let y=Math.sqrt(h/Math.max(1,d.length));e(Math.min(1,y*5))}},i.connect(r),r.connect(l),l.connect(n.destination);let u=()=>{s=!1;try{r.disconnect()}catch{}try{i.disconnect()}catch{}try{l.disconnect()}catch{}for(let c of t.getTracks())try{c.stop()}catch{}try{n.close()}catch{}};return{cancel:()=>{u()},stop:async()=>{let c=n.sampleRate||48e3;u();let d=lw(o),p=nw(d,c,16e3),h=p.length/16e3;if(h<.25)throw new Error("RECORDING_TOO_SHORT");let y=iw(p,16e3);return{audioBase64:rw(y),durationSeconds:h,byteLength:y.byteLength}}}}var De=he(Xe(),1);function _v(){if(typeof globalThis>"u")return null;let e=globalThis.DSHApp;return e?.stt&&typeof e.stt.recordStart=="function"&&typeof e.stt.recordStop=="function"?e.stt:null}var Lv=320,ow=2800;function zl({speechBridge:e,t,speechAvailable:a,disabled:n=!1,compact:i=!1,mode:r="hybrid",transcribeAudioOverride:l,onTranscript:o}){let[s,u]=(0,ke.useState)("idle"),[c,d]=(0,ke.useState)("hold"),[p,h]=(0,ke.useState)(0),[y,x]=(0,ke.useState)(0),[C,g]=(0,ke.useState)(null),[m,f]=(0,ke.useState)(0),b=(0,ke.useRef)(null),w=(0,ke.useRef)("idle"),T=(0,ke.useRef)("hold"),M=(0,ke.useRef)(0),R=(0,ke.useRef)("none"),q=(0,ke.useRef)(null),j=(0,ke.useRef)(null),X=(0,ke.useRef)(0);w.current=s,T.current=c,(0,ke.useEffect)(()=>{if(e)return e.subscribeRemote(()=>f(F=>F+1))},[e]);let H=!!_v(),ie=a&&(!!l||(e?e.hasSpeechRemote():!1))||H,B=(0,ke.useCallback)(()=>{q.current!==null&&(window.clearInterval(q.current),q.current=null)},[]),G=(0,ke.useCallback)(()=>{j.current!==null&&(window.clearTimeout(j.current),j.current=null)},[]),J=(0,ke.useCallback)((F,ae)=>{G(),g({short:F,detail:ae||F}),u("error"),j.current=window.setTimeout(()=>{g(null),u(K=>K==="error"?"idle":K)},ow)},[G]),oe=(0,ke.useCallback)(F=>{F&&(F.kind==="browser"?F.session.cancel():(F.pollTimer!==null&&window.clearInterval(F.pollTimer),F.api.recordCancel?.().catch(()=>{})))},[]);(0,ke.useEffect)(()=>()=>{B(),G(),oe(b.current),b.current=null},[oe,B,G]);let re=(0,ke.useCallback)(async()=>{B();let F=b.current;if(b.current=null,!F){u("idle"),x(0),h(0);return}u("transcribing"),h(0);try{let ae="";if(F.kind==="helper"){F.pollTimer!==null&&window.clearInterval(F.pollTimer);let K=await F.api.recordStop({transcribe:!0});typeof K?.text=="string"&&K.text.trim()?ae=K.text.trim():typeof K?.wavBase64=="string"&&K.wavBase64&&(ae=l?await l(K.wavBase64):e?await e.transcribeAudio(K.wavBase64):"")}else{let K=await F.session.stop();ae=l?await l(K.audioBase64):e?await e.transcribeAudio(K.audioBase64):""}ae?(g(null),u("idle"),o(ae)):J(t("voiceEmptyResult"))}catch(ae){let K=ae instanceof Error?ae.message:String(ae);K==="RECORDING_TOO_SHORT"?J(t("voiceTooShort")):K==="SPEECH_UNAVAILABLE"?J(t("voiceUnavailable")):J(t("voiceErrorShort"),va(t,"voiceError",{error:K}))}finally{x(0)}},[B,e,o,J,t,l]),Q=(0,ke.useCallback)(()=>{B(),G(),w.current==="starting"&&(R.current="cancel"),oe(b.current),b.current=null,g(null),u("idle"),h(0),x(0)},[oe,G,B]),te=(0,ke.useCallback)(async F=>{if(!(n||!ie)&&!(w.current!=="idle"&&w.current!=="error")){G(),g(null),h(0),x(0),d(F),T.current=F,R.current="none",M.current=Date.now(),u("starting");try{let ae,K=_v();if(K)try{await K.recordStart();let U=typeof K.recordLevel=="function"?window.setInterval(()=>{K.recordLevel?.().then(k=>{typeof k?.level=="number"&&h(k.level)}).catch(()=>{})},120):null;ae={kind:"helper",api:K,pollTimer:U}}catch{ae={kind:"browser",session:await fp(k=>h(k))}}else ae={kind:"browser",session:await fp(k=>h(k))};let et=R.current;if(R.current="none",et==="cancel"){oe(ae),u("idle");return}if(b.current=ae,X.current=Date.now(),et==="finish"){await re();return}et==="lock"&&(d("locked"),T.current="locked"),u("recording"),B(),q.current=window.setInterval(()=>{x((Date.now()-X.current)/1e3)},100)}catch(ae){R.current="none";let K=ae instanceof Error?ae.message:String(ae);/Permission|NotAllowed|denied/i.test(K)?J(t("voicePermissionDenied"),K):J(t("voiceErrorShort"),va(t,"voiceError",{error:K}))}}},[oe,ie,G,B,n,re,J,t]);(0,ke.useEffect)(()=>{if(s!=="recording"||c!=="locked")return;let F=ae=>{ae.key==="Escape"&&(ae.preventDefault(),Q())};return window.addEventListener("keydown",F),()=>window.removeEventListener("keydown",F)},[s,c,Q]);let de=(0,ke.useCallback)(F=>{if(!(F.button!==0&&F.pointerType==="mouse")&&(F.preventDefault(),!(n||!ie||w.current==="transcribing"))){if(w.current==="recording"&&T.current==="locked"){re();return}if(w.current==="starting"&&T.current==="locked"){Q();return}if(r==="toggle"){te("locked");return}try{F.currentTarget.setPointerCapture(F.pointerId)}catch{}te("hold")}},[te,Q,ie,n,re,r]),S=(0,ke.useCallback)(F=>{try{F.currentTarget.hasPointerCapture(F.pointerId)&&F.currentTarget.releasePointerCapture(F.pointerId)}catch{}if(r==="toggle"||T.current==="locked")return;let ae=Date.now()-M.current;if(w.current==="starting"){r==="hybrid"&&ae<Lv?(R.current="lock",d("locked"),T.current="locked"):R.current="cancel";return}w.current==="recording"&&(r==="hybrid"&&ae<Lv?(d("locked"),T.current="locked"):re())},[re,r]),D=(0,ke.useCallback)(F=>{if(F.key==="Escape"&&(w.current==="recording"||w.current==="starting")){F.preventDefault(),Q();return}(F.key===" "||F.key==="Enter")&&!F.repeat&&(F.preventDefault(),w.current==="recording"?re():(w.current==="idle"||w.current==="error")&&te(r==="hold"?"hold":"locked"))},[te,Q,re,r]),_=(0,ke.useCallback)(F=>{r==="hold"&&(F.key===" "||F.key==="Enter")&&(F.preventDefault(),w.current==="recording"&&re())},[re,r]),se=t(r==="hold"?"voiceHoldOnlyLabel":r==="toggle"?"voiceToggleOnlyLabel":"voiceHoldLabel"),z=s==="recording"&&c==="locked",L=s==="recording"&&c==="hold",$=ie?s==="recording"?z?"recording-locked":"recording":s:"unavailable",ee=ie?s==="error"&&C?C.detail:z?t("voiceTapStopLabel"):L?t("voiceReleaseLabel"):r==="hybrid"?t("voiceHybridHint"):se:t("voiceUnavailable");return(0,De.jsxs)("span",{className:i?"dsh-app-center-voice-capsule dsh-app-center-voice-capsule-compact":"dsh-app-center-voice-capsule","data-state":$,title:ee,children:[(0,De.jsx)("button",{type:"button",className:"dsh-app-center-voice-main",disabled:n||!ie||s==="transcribing","aria-label":ee,"aria-pressed":s==="recording",onPointerDown:de,onPointerUp:S,onPointerCancel:()=>{T.current!=="locked"&&Q()},onKeyDown:D,onKeyUp:_,children:s==="starting"||s==="transcribing"?(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)(mr,{size:13}),(0,De.jsx)("span",{className:"dsh-app-center-voice-text",children:t(s==="starting"?"voiceStartingLabel":"voiceTranscribing")})]}):s==="recording"?(0,De.jsxs)(De.Fragment,{children:[z?(0,De.jsx)("span",{className:"dsh-app-center-voice-stop-dot","aria-hidden":"true",children:(0,De.jsx)(Av,{size:9})}):(0,De.jsx)("span",{className:"dsh-app-center-voice-rec-dot","aria-hidden":"true"}),(0,De.jsx)("span",{className:"dsh-app-center-voice-bars","aria-hidden":"true",children:[.55,.95,.72,1,.6].map((F,ae)=>{let K=Math.round(4+Math.min(1,p*F+.14)*10);return(0,De.jsx)("span",{className:"dsh-app-center-voice-bar",style:{height:`${K}px`}},ae)})}),(0,De.jsxs)("span",{className:"dsh-app-center-voice-timer dsh-app-center-num",children:[y.toFixed(1),"s"]}),(0,De.jsx)("span",{className:"dsh-app-center-voice-hint",children:t(z?"voiceTapStopLabel":"voiceReleaseLabel")})]}):s==="error"&&C?(0,De.jsxs)(De.Fragment,{children:[(0,De.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,De.jsx)("circle",{cx:"8",cy:"8",r:"6"}),(0,De.jsx)("path",{d:"M8 5v3.5M8 11h.01"})]}),(0,De.jsx)("span",{className:"dsh-app-center-voice-text",role:"alert",children:C.short})]}):(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)(Nv,{size:14}),(0,De.jsx)("span",{className:"dsh-app-center-voice-text",children:ie?se:t("voiceUnavailable")})]})}),z&&(0,De.jsx)("button",{type:"button",className:"dsh-app-center-voice-cancel","aria-label":t("voiceCancelLabel"),title:t("voiceCancelLabel"),onClick:F=>{F.stopPropagation(),Q()},children:(0,De.jsx)(Ds,{size:11})})]})}var ba=he(Xe(),1);function sw(e){return e?{phase:e.phase==="tool"||e.phase==="subagent"?e.phase:"thinking",toolName:e.toolName,detail:e.detail,activeSubagents:e.activeSubagents,recentActions:e.recentActions}:null}function Uv(e,t,a){if(a&&e.length<a.minCount)return t?{messages:[...e,{id:a.id,role:"user",text:a.text}],nextOptimistic:a}:{messages:e.length>0?e:[{id:a.id,role:"user",text:a.text}],nextOptimistic:null};if(t&&e.length>0){let n=e.length-1,i=e[n];if(i.role==="assistant"&&!i.streaming){let r=e.slice();return r[n]={...i,streaming:!0},{messages:r,nextOptimistic:null}}}return{messages:e,nextOptimistic:null}}function jv({sessionBridge:e,modelBridge:t,speechBridge:a,t:n,sessionId:i,appName:r,initialPrompt:l,isRunning:o,isCompleted:s,elapsedSec:u,lastError:c,notice:d,messages:p,lastAssistantText:h,fallbackNarrative:y,liveActivity:x,fallbackTimeline:C,approvalNode:g,askNode:m,compactMode:f=!1,steerText:b,sendingSteer:w,stopping:T,speechAvailable:M=!1,transcribeAudioOverride:R,onSteerChange:q,onSendSteer:j,onStop:X,selectedModel:H,onModelChange:ie,loadCatalogOverride:B,selectModelOverride:G,launching:J=!1,onLaunchBuiltApp:oe,onOpenAppDetail:re}){let Q=(0,Hv.useMemo)(()=>n("cancel")==="Cancel"?"en":"zh",[n]),te=o&&!m&&!g,de=(h??"").trim(),S=se=>{let z=b.trim();q(z?`${z} ${se}`:se)},D=e?(0,ba.jsx)(hp,{sessionBridge:e,t:n,sessionId:i,running:o,fallbackTimeline:C,suppressEmptyWorkingPill:te||!!de,collapsible:!0,defaultCollapsed:s&&!o,autoCollapseOnComplete:!0}):C!=null?(0,ba.jsx)(hp,{t:n,sessionId:i,running:o,fallbackTimeline:C,suppressEmptyWorkingPill:!0,collapsible:!0,defaultCollapsed:s&&!o,autoCollapseOnComplete:!0}):null,_=(0,ba.jsxs)(ba.Fragment,{children:[(0,ba.jsx)(Bv,{modelBridge:t,t:n,sessionId:i,value:H,compact:!0,disabled:w,onChange:ie,loadCatalogOverride:B,selectModelOverride:G}),(a||R)&&(0,ba.jsx)(zl,{speechBridge:a,t:n,speechAvailable:M,variant:"pill",compact:!0,disabled:w,transcribeAudioOverride:R,onTranscript:S})]});return(0,ba.jsx)("div",{className:f?"dsh-app-center-build-container dsh-app-center-build-container-compact":"dsh-app-center-build-container",children:(0,ba.jsx)(kv,{mode:"build",locale:Q,compactMode:f,stepDisplayMode:"concise",collapsedReplyMode:"final-only",timelineAutoCollapse:!0,showHeader:!1,appName:r,initialPrompt:l,messages:p,lastAssistantText:h,fallbackNarrative:y,liveActivity:sw(x),customTimelineNode:D,approvalNode:g,askNode:m,isRunning:o,isCompleted:s,elapsedSec:u,lastError:c,notice:d,launching:J,onLaunchBuiltApp:oe,onOpenAppDetail:re,completionTitle:r||n("studioCompletionTitle"),completionDescription:n("studioCompletionDesc"),showComposer:!0,showVoice:!1,inputValue:b,onInputChange:q,onSend:()=>j(),onStop:X,sending:w,stopping:T,placeholder:n("studioSteerPlaceholder"),composerTrailing:_})})}var Fv=`
.dsh-app-center-page,
.dsh-app-center-dialog {
  /* ---- Exact Real DSH 0.3.0-rc.4 Host Token Mapping ---- */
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

/* Focus rings ONLY on discrete interactive controls \u2014 NEVER on borderless inner inputs */
.dsh-app-center-page :is(button, a, [role='button'], [role='radio'], [role='checkbox'], [role='switch'], [role='tab']):focus-visible,
.dsh-app-center-dialog :is(button, input):focus-visible {
  outline: 2px solid var(--ui-accent);
  outline-offset: 2px;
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
  caret-color: var(--dsw-alias-state-business-primary);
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
  height: 21px;
  padding: 0 8px;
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

/* ---- Fused 34px Sidebar Embedded View + In-Place Quick-Edit Drawer ---- */

.dsh-app-center-embed-shell {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-header {
  flex: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: calc(34px + var(--dsh-frame-top-clearance, 0px));
  min-height: calc(34px + var(--dsh-frame-top-clearance, 0px));
  padding: var(--dsh-frame-top-clearance, 0px) 10px 0 12px;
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
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: hidden;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-body {
  position: relative;
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-drawer {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-drawer-head {
  flex: none;
  height: 36px;
  padding: 0 8px 0 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-bottom: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-drawer-title-group {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.dsh-app-center-embed-drawer-title {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-embed-drawer-actions {
  display: flex;
  align-items: center;
  gap: 2px;
}

.dsh-app-center-embed-drawer-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.dsh-app-center-embed-iframe {
  flex: 1;
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
  background: var(--ui-bg-base);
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
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-app-center-field-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-ink-2);
}

.dsh-app-center-field-hint {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-3);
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
  box-shadow: 0 0 0 3px var(--ui-accent-soft);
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
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 4px 0;
  color: var(--ui-ink-1);
}

.dsh-app-center-row-config-foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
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
.dsh-app-center-page .dui-history-count { font-size: 11px; padding: 1px 5px; border-radius: 999px; background: var(--dui-bg-subtle); color: var(--dui-ink-3); }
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
.dsh-app-center-page .dui-history-item[data-active='true'] .dui-history-item-title { font-weight: 600; }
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

.dsh-app-center-page .dui-composer-dock { flex: none; padding: 6px clamp(12px, 3vw, 24px) 12px; background: var(--dui-bg-base); }
.dsh-app-center-page .dui-composer-card {
  width: 100%;
  max-width: var(--dsh-chat-content-width, 748px);
  margin: 0 auto;
  border-radius: var(--dsw-radius-panel, 16px);
  background: var(--dui-bg-composer);
  box-shadow: var(--dui-shadow-composer);
  transition: box-shadow var(--dui-dur) var(--dui-ease);
}
.dsh-app-center-page .dui-composer-card:focus-within { box-shadow: var(--dui-shadow-composer-focus); }
.dsh-app-center-page .dui-composer-scroll { padding: 8px 12px 4px; }
.dsh-app-center-page .dui-composer-textarea {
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
.dsh-app-center-page .dui-composer-trailing { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-app-center-page .dui-composer-send {
  appearance: none;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--dui-accent);
  color: var(--dui-on-solid);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: none;
}
.dsh-app-center-page .dui-composer-send:disabled { opacity: 0.36; cursor: not-allowed; }
.dsh-app-center-page .dui-composer-send-stop { background: var(--dui-ink-1); color: var(--dui-bg-base); }
.dsh-app-center-page .dui-composer-stop-secondary {
  appearance: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--dui-danger-soft);
  color: var(--dui-danger);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: none;
}

/* Unified VoiceButton (.dui-voice-*) */
.dsh-app-center-page .dui-voice-capsule {
  display: inline-flex;
  align-items: center;
  height: 28px;
  max-width: 220px;
  border-radius: var(--dui-radius-sm);
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
  overflow: hidden;
  flex: none;
}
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
}
.dsh-app-center-page .dui-voice-main {
  appearance: none;
  border: 0;
  height: 100%;
  padding: 0 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 12px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  white-space: nowrap;
}
.dsh-app-center-page .dui-voice-cancel {
  appearance: none;
  border: 0;
  width: 22px;
  height: 100%;
  padding: 0;
  background: transparent;
  color: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.dsh-app-center-page .dui-voice-rec-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.dsh-app-center-page .dui-voice-bars { display: inline-flex; align-items: center; gap: 2px; height: 14px; }
.dsh-app-center-page .dui-voice-bar { width: 2px; border-radius: 999px; background: currentColor; }

/* CompactChatDock (.dui-compact-dock / .dui-dock-*) */
.dsh-app-center-page .dui-compact-dock { width: 100%; display: flex; flex-direction: column; gap: 8px; }
.dsh-app-center-page .dui-dock-shell {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 10px;
  border-radius: 15px;
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-float);
}
.dsh-app-center-page .dui-dock-shell:focus-within { box-shadow: var(--dui-shadow-composer-focus); }
.dsh-app-center-page .dui-dock-input-row { display: flex; align-items: center; gap: 8px; }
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
.dsh-app-center-page .dui-dock-footer-right { display: flex; align-items: center; gap: 8px; }
.dsh-app-center-page .dui-dock-error { margin: 0; font-size: 12px; color: var(--dui-danger); }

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

@media (max-width: 760px) {
  .dsh-app-center-app-grid,
  .dsh-app-center-starter-grid,
  .dsh-app-center-builtin-grid,
  .dsh-app-center-ask-split,
  .dsh-app-center-ask-option-grid,
  .dsh-app-center-display-grid,
  .dsh-app-center-field-grid-2 {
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
`;var Fe=he(ct(),1);var E=he(Xe(),1),gp=900;function mp(e,t){if(typeof t=="string"&&t.trim().length>0)return t;if(typeof e?.html=="string"&&e.html.trim().length>0)return e.html}function vp(e,t){if(typeof t=="string"&&t.trim().length>0)return t.trim();if(typeof e?.path=="string"&&e.path.trim().length>0)return e.path.trim()}function Vv({html:e,title:t,variant:a="card",fitMode:n="fit"}){let i=(0,Fe.useRef)(null),[r,l]=(0,Fe.useState)({width:0,height:0});(0,Fe.useEffect)(()=>{let d=i.current;if(!d)return;let p=()=>{let h=d.getBoundingClientRect();l(y=>Math.abs(y.width-h.width)<1&&Math.abs(y.height-h.height)<1?y:{width:h.width,height:h.height})};if(p(),typeof ResizeObserver=="function"){let h=new ResizeObserver(p);return h.observe(d),()=>h.disconnect()}return window.addEventListener("resize",p),()=>window.removeEventListener("resize",p)},[]);let o=n==="fit"&&r.width>0&&r.width<gp,s=o?r.width/gp:1,u=o?{width:`${gp}px`,height:`${Math.max(240,Math.ceil((r.height||240)/s))}px`,transform:`scale(${s})`}:{width:"100%",height:"100%"},c=["dsh-app-center-scaled-viewport",a==="tall"?"dsh-app-center-scaled-viewport-tall":"",a==="compare"?"dsh-app-center-scaled-viewport-compare":""].filter(Boolean).join(" ");return(0,E.jsx)("div",{ref:i,className:c,"data-mode":n,children:(0,E.jsx)("iframe",{className:"dsh-app-center-scaled-iframe",style:u,sandbox:"allow-scripts",srcDoc:e,title:t})})}function zs({t:e,title:t,state:a,tall:n=!1,onZoom:i}){return(0,E.jsxs)("div",{className:"dsh-app-center-visual-frame-box",onClick:r=>r.stopPropagation(),children:[(0,E.jsxs)("div",{className:"dsh-app-center-visual-frame-toolbar",children:[(0,E.jsx)("span",{children:t}),a?.status==="ready"&&a.html&&(0,E.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",onClick:r=>{r.stopPropagation(),i(t,a.html)},children:[(0,E.jsx)(Dl,{size:12}),(0,E.jsx)("span",{children:e("askZoomIn")})]})]}),!a||a.status==="loading"?(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:e("askLoadingVisual")}):a.status==="error"||!a.html?(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:va(e,"askVisualLoadError",{error:a.error??"empty"})}):(0,E.jsx)(Vv,{html:a.html,title:t,variant:n?"tall":"card",fitMode:"fit"})]})}function qv({speechBridge:e,t,ask:a,speechAvailable:n,loadVisualOverride:i,transcribeAudioOverride:r,onSubmitted:l}){let[o,s]=(0,Fe.useState)(0),[u,c]=(0,Fe.useState)(0),[d,p]=(0,Fe.useState)({}),[h,y]=(0,Fe.useState)({}),[x,C]=(0,Fe.useState)({}),[g,m]=(0,Fe.useState)(!1),[f,b]=(0,Fe.useState)(null),[w,T]=(0,Fe.useState)(null),M=(0,Fe.useId)(),R=(0,Fe.useRef)(null);(0,Fe.useEffect)(()=>{let k=R.current;if(k){if(w){if(!k.open&&typeof k.showModal=="function")try{k.showModal()}catch{}}else if(k.open&&typeof k.close=="function")try{k.close()}catch{}}},[w]),(0,Fe.useEffect)(()=>{s(0),c(0),p({}),y({}),m(!1),b(null),T(null)},[a.key]),(0,Fe.useEffect)(()=>{c(0),T(null)},[o]),(0,Fe.useEffect)(()=>{if(!w)return;let k=O=>{O.key==="Escape"&&(O.preventDefault(),T(null))};return window.addEventListener("keydown",k),()=>window.removeEventListener("keydown",k)},[w]);let q=(0,Fe.useMemo)(()=>{let k=new Set;for(let O of a.questions){let I=O.html,W=mp(O.visual,I),Ce=vp(O.visual,O.visualPath);!W&&Ce&&k.add(Ce);for(let Pe of O.options??[]){let Ft=Pe.html,br=mp(Pe.visual,Ft),pi=vp(Pe.visual,Pe.visualPath);!br&&pi&&k.add(pi)}}return[...k]},[a]);(0,Fe.useEffect)(()=>{let k=!1;for(let O of q)C(W=>W[O]?W:{...W,[O]:{status:"loading"}}),(i?i(O).then(W=>({html:W})):Promise.reject(new Error("Visual loader unavailable"))).then(W=>{k||C(Ce=>({...Ce,[O]:{status:"ready",html:W.html}}))}).catch(W=>{if(k)return;let Ce=W instanceof Error?W.message:String(W);C(Pe=>({...Pe,[O]:{status:"error",error:Ce}}))});return()=>{k=!0}},[i,q]);let j=(0,Fe.useCallback)((k,O,I)=>{let W=mp(k,I);if(W)return{status:"ready",html:W};if(k?.error)return{status:"error",error:k.error};let Ce=vp(k,O);if(Ce)return x[Ce]??{status:"loading"}},[x]),X=a.questions,H=X[o]??X[0];if(!H)return null;let ie=d[H.id]??[],B=h[H.id]??"",G=!!H.multiSelect,J=k=>{b(null),p(O=>{let I=O[H.id]??[];if(G){let W=I.includes(k);return{...O,[H.id]:W?I.filter(Ce=>Ce!==k):[...I,k]}}return{...O,[H.id]:[k]}})},oe=k=>{b(null),y(O=>({...O,[H.id]:k}))},re=k=>{b(null),y(O=>{let I=(O[H.id]??"").trim();return{...O,[H.id]:I?`${I} ${k}`:k}})},Q=H.html,te=j(H.visual,H.visualPath,Q),de=H.options??[],S=de.map(k=>j(k.visual,k.visualPath,k.html)),D=S.some(k=>k!==void 0),_=de.map((k,O)=>({opt:k,state:S[O]})).filter(k=>k.state!==void 0),se=te!==void 0||D,z=ie.length>0||B.trim().length>0||de.length===0,L=async()=>{if(!z){b(t("askSelectRequired"));return}m(!0),b(null);try{let k=X.map(O=>{let I=d[O.id]??[],W=(h[O.id]??"").trim();return{id:O.id,selected:I,...W?{custom:W}:{}}});a.resolve({answers:k}),l?.()}catch(k){let O=k instanceof Error?k.message:String(k);b(va(t,"askSubmitError",{error:O})),m(!1)}},$=()=>{if(!g){m(!0),b(null);try{let k=t("askLetAiDecidePayload"),O=X.map(I=>({id:I.id,selected:[],custom:k}));a.resolve({answers:O}),l?.()}catch(k){let O=k instanceof Error?k.message:String(k);b(va(t,"askSubmitError",{error:O})),m(!1)}}},ee=(0,Fe.useMemo)(()=>{let k=[];return te!==void 0&&k.push({id:"question-visual",title:H.header||H.question,state:te}),de.forEach((O,I)=>{let W=S[I];W!==void 0&&k.push({id:`option-${I}`,title:O.label,optionLabel:O.label,optionIndex:I,state:W})}),k},[H.header,H.question,de,S,te]),ge=(k,O="single")=>{let I=D&&ee.some(Ce=>Ce.id===`option-${u}`)?`option-${u}`:ee[0]?.id,W=k||I;W&&T({activeId:W,mode:O,fitMode:"fit"})},F=(k,O)=>{let I=`option-${O}`;ee.some(W=>W.id===I)&&(c(O),T(W=>W?{...W,activeId:I}:null)),J(k.label)},ae=()=>(0,E.jsx)("div",{className:D?"dsh-app-center-ask-option-grid":"dsh-app-center-ask-option-list",children:de.map((k,O)=>{let I=ie.includes(k.label),W=S[O];return(0,E.jsxs)("div",{role:G?"checkbox":"radio","aria-checked":I,tabIndex:0,className:"dsh-app-center-ask-option-card","data-selected":I?"true":void 0,onClick:()=>J(k.label),onKeyDown:Ce=>{(Ce.key==="Enter"||Ce.key===" ")&&(Ce.preventDefault(),J(k.label))},children:[(0,E.jsxs)("div",{className:"dsh-app-center-ask-option-head",children:[(0,E.jsxs)("div",{children:[(0,E.jsx)("div",{className:"dsh-app-center-ask-option-label",children:k.label}),k.description&&(0,E.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:k.description})]}),(0,E.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":G?"true":void 0,"data-selected":I?"true":void 0,"aria-hidden":"true",children:I&&(0,E.jsx)(Ua,{size:11})})]}),W&&(0,E.jsx)(zs,{t,title:k.label,state:W,onZoom:()=>ge(`option-${O}`,"single")})]},k.label)})}),K=D?"tabs":H.visualLayout==="split"||te!==void 0?"split":"grid",et=()=>{let k=Math.min(u,Math.max(0,de.length-1)),O=de[k],I=S[k];return O?(0,E.jsxs)("div",{className:"dsh-app-center-ask-option-list",children:[(0,E.jsx)("div",{className:"dsh-app-center-tabstrip",role:"tablist",children:de.map((W,Ce)=>{let Pe=ie.includes(W.label);return(0,E.jsxs)("button",{type:"button",role:"tab","aria-selected":Ce===k,className:"dsh-app-center-tab","data-selected":Pe?"true":void 0,onClick:()=>{c(Ce),G||J(W.label)},children:[G&&(0,E.jsx)("span",{role:"checkbox","aria-checked":Pe,className:"dsh-app-center-ask-check","data-multi":"true","data-selected":Pe?"true":void 0,onClick:Ft=>{Ft.stopPropagation(),c(Ce),J(W.label)},children:Pe&&(0,E.jsx)(Ua,{size:10})}),(0,E.jsx)("span",{children:W.label}),!G&&Pe&&(0,E.jsx)(Ua,{size:11})]},W.label)})}),O.description&&(0,E.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:O.description}),I&&(0,E.jsx)(zs,{t,title:O.label,state:I,tall:!0,onZoom:()=>ge(`option-${k}`,"single")})]}):null},U=w?ee.find(k=>k.id===w.activeId)??ee[0]:void 0;return(0,E.jsxs)("section",{className:"dsh-app-center-ask-section","aria-live":"polite",children:[(0,E.jsxs)("div",{className:"dsh-app-center-ask-meta-row",children:[(0,E.jsxs)("div",{className:"dsh-app-center-chip-row",children:[(0,E.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:H.header||t("askNeedConfirm")}),se&&(0,E.jsx)("span",{className:"dsh-app-center-pill",children:t("askVisualBadge")}),(0,E.jsx)("span",{className:"dsh-app-center-pill",children:t(G?"askMultiSelectHint":"askSingleSelectHint")})]}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[ee.length>0&&(0,E.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>ge(void 0,"single"),children:[(0,E.jsx)(Dl,{size:12}),(0,E.jsx)("span",{children:t("askZoomIn")})]}),_.length>=2&&(0,E.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>ge(void 0,"compare"),children:[(0,E.jsx)(Dl,{size:12}),(0,E.jsx)("span",{children:t("askCompareAll")})]}),X.length>1&&(0,E.jsx)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:va(t,"askStepProgress",{current:o+1,total:X.length})})]})]}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-title-block",children:[(0,E.jsx)("h2",{className:"dsh-app-center-ask-question",children:H.question}),H.detail&&(0,E.jsx)("p",{className:"dsh-app-center-ask-detail",children:H.detail})]}),ee.length>0&&(0,E.jsxs)("div",{className:"dsh-app-center-ask-narrow-bar",children:[(0,E.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",style:{flex:"1 1 auto"},onClick:()=>ge(void 0,"single"),children:[(0,E.jsx)(Dl,{size:12}),(0,E.jsx)("span",{children:t("askOpenFullscreen")})]}),_.length>=2&&(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",onClick:()=>ge(void 0,"compare"),children:(0,E.jsx)("span",{children:t("askCompareAll")})})]}),K==="tabs"?et():K==="split"&&te?(0,E.jsxs)("div",{className:"dsh-app-center-ask-split",children:[(0,E.jsx)(zs,{t,title:H.header||t("askZoomTitle"),state:te,tall:!0,onZoom:()=>ge("question-visual","single")}),ae()]}):(0,E.jsxs)(E.Fragment,{children:[te&&(0,E.jsx)(zs,{t,title:H.header||t("askZoomTitle"),state:te,tall:!0,onZoom:()=>ge("question-visual","single")}),de.length>0&&ae()]}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-custom-row",children:[(0,E.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:B,placeholder:t("askCustomPlaceholder"),onChange:k=>oe(k.target.value)}),(e||r)&&(0,E.jsx)(zl,{speechBridge:e,t,speechAvailable:n,compact:!0,disabled:g,transcribeAudioOverride:r,onTranscript:re})]}),f&&(0,E.jsx)("p",{className:"dsh-app-center-notice","data-kind":"error",role:"alert",children:f}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-footer",children:[(0,E.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[X.length>1&&o>0&&(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",disabled:g,onClick:()=>s(k=>Math.max(0,k-1)),children:t("askPrev")}),(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:g,onClick:$,children:t("askLetAiDecide")})]}),(0,E.jsx)("div",{className:"dsh-app-center-ask-nav",children:X.length>1&&o<X.length-1?(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!z,onClick:()=>s(k=>Math.min(X.length-1,k+1)),children:t("askNext")}):(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:g||!z,onClick:()=>void L(),children:t(g?"askSubmitting":"askSubmit")})})]}),w&&U&&(0,E.jsxs)("dialog",{ref:R,className:"dsh-app-center-fs-overlay","aria-modal":"true","aria-labelledby":M,onCancel:k=>{k.preventDefault(),T(null)},children:[(0,E.jsxs)("div",{className:"dsh-app-center-fs-header",children:[(0,E.jsxs)("div",{className:"dsh-app-center-fs-title-group",children:[(0,E.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:t("askVisualBadge")}),(0,E.jsx)("h3",{id:M,className:"dsh-app-center-fs-title",title:H.question,children:H.question}),X.length>1&&(0,E.jsxs)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:[o+1," / ",X.length]})]}),(0,E.jsxs)("div",{className:"dsh-app-center-dialog-header-actions",children:[w.mode==="compare"&&(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>T(k=>k?{...k,fitMode:k.fitMode==="fit"?"actual":"fit"}:null),children:w.fitMode==="fit"?t("askCompareActual"):t("askCompareFit")}),ee.length>1&&(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>T(k=>k?{...k,mode:k.mode==="compare"?"single":"compare"}:null),children:w.mode==="compare"?t("askSingleView"):t("askCompareAll")}),(0,E.jsx)("button",{type:"button",className:"dsh-app-center-icon-button","aria-label":t("dialogClose"),title:t("dialogClose"),onClick:()=>T(null),children:(0,E.jsx)(Ds,{size:16})})]})]}),w.mode==="compare"?(0,E.jsx)("div",{className:_.length<=3?"dsh-app-center-compare-body dsh-app-center-compare-body-fill":"dsh-app-center-compare-body",children:(0,E.jsx)("div",{className:_.length<=3?"dsh-app-center-compare-grid dsh-app-center-compare-grid-fill":"dsh-app-center-compare-grid",style:{"--compare-cols":String(Math.max(1,Math.min(_.length,3)))},children:_.map(({opt:k,state:O})=>{let I=ie.includes(k.label);return(0,E.jsxs)("div",{className:"dsh-app-center-compare-pane","data-selected":I?"true":void 0,children:[(0,E.jsxs)("div",{className:"dsh-app-center-compare-head",children:[(0,E.jsx)("span",{className:"dsh-app-center-compare-title",title:k.label,children:k.label}),(0,E.jsxs)("button",{type:"button",className:I?"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm":"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>J(k.label),children:[I&&(0,E.jsx)(Ua,{size:11}),(0,E.jsx)("span",{children:t(I?"askSelectedOption":"askSelectThisOption")})]})]}),!O||O.status==="loading"?(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:t("askLoadingVisual")}):O.status==="error"||!O.html?(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:va(t,"askVisualLoadError",{error:O.error??"empty"})}):(0,E.jsx)(Vv,{html:O.html,title:k.label,variant:"compare",fitMode:w.fitMode})]},k.label)})})}):(0,E.jsxs)("div",{className:"dsh-app-center-fs-single",children:[de.length>0&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("div",{className:"dsh-app-center-fs-top-strip",role:G?"group":"radiogroup",children:de.map((k,O)=>{let I=ie.includes(k.label),W=U.id===`option-${O}`;return(0,E.jsxs)("button",{type:"button",role:G?"checkbox":"radio","aria-checked":I,className:"dsh-app-center-fs-top-btn","data-viewing":W?"true":void 0,"data-selected":I?"true":void 0,onClick:()=>F(k,O),children:[(0,E.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":G?"true":void 0,"data-selected":I?"true":void 0,"aria-hidden":"true",children:I&&(0,E.jsx)(Ua,{size:10})}),(0,E.jsx)("span",{className:"dsh-app-center-fs-top-label",children:k.label}),I&&(0,E.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]},`fs-top-${k.label}`)})}),(0,E.jsxs)("aside",{className:"dsh-app-center-fs-sidebar","aria-label":t("askOptionsHeading"),children:[(0,E.jsxs)("div",{className:"dsh-app-center-fs-sidebar-head",children:[(0,E.jsx)("span",{children:t("askOptionsHeading")}),(0,E.jsx)("span",{className:"dsh-app-center-num",children:de.length})]}),H.detail&&(0,E.jsx)("p",{className:"dsh-app-center-fs-sidebar-detail",children:H.detail}),(0,E.jsx)("div",{className:"dsh-app-center-fs-option-list",role:G?"group":"radiogroup",children:de.map((k,O)=>{let I=ie.includes(k.label),W=U.id===`option-${O}`;return(0,E.jsxs)("button",{type:"button",role:G?"checkbox":"radio","aria-checked":I,className:"dsh-app-center-fs-option-card","data-viewing":W?"true":void 0,"data-selected":I?"true":void 0,onClick:()=>F(k,O),children:[(0,E.jsxs)("div",{className:"dsh-app-center-fs-option-top",children:[(0,E.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":G?"true":void 0,"data-selected":I?"true":void 0,"aria-hidden":"true",children:I&&(0,E.jsx)(Ua,{size:10})}),(0,E.jsx)("span",{className:"dsh-app-center-fs-option-title",children:k.label}),I&&(0,E.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]}),k.description&&(0,E.jsx)("p",{className:"dsh-app-center-fs-option-desc",children:k.description})]},`fs-side-${k.label}`)})})]})]}),(0,E.jsx)("div",{className:"dsh-app-center-fs-stage",children:U.state.status==="ready"&&U.state.html?(0,E.jsx)("iframe",{className:"dsh-app-center-lightbox-iframe",sandbox:"allow-scripts",srcDoc:U.state.html,title:U.title}):(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:U.state.status==="error"?va(t,"askVisualLoadError",{error:U.state.error??"empty"}):t("askLoadingVisual")})})]}),(0,E.jsxs)("div",{className:"dsh-app-center-fs-footer",children:[(0,E.jsxs)("div",{className:"dsh-app-center-ask-custom-row",style:{flex:"1 1 220px"},children:[(0,E.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:B,placeholder:t("askCustomPlaceholder"),onChange:k=>oe(k.target.value)}),(e||r)&&(0,E.jsx)(zl,{speechBridge:e,t,speechAvailable:n,compact:!0,disabled:g,transcribeAudioOverride:r,onTranscript:re})]}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:g,onClick:$,children:t("askLetAiDecide")}),X.length>1&&o<X.length-1?(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!z,onClick:()=>s(k=>Math.min(X.length-1,k+1)),children:t("askNext")}):(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:g||!z,onClick:()=>void L(),children:t(g?"askSubmitting":"askSubmit")})]})]})]})]})}var Se=he(Xe(),1);function uw(e){return e.some(t=>typeof t.visualPath=="string"&&t.visualPath.trim()!==""||t.visual!==void 0?!0:(t.options??[]).some(a=>typeof a.visualPath=="string"&&a.visualPath.trim()!==""||a.visual!==void 0))}var cw=`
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
`,vr=(e,t)=>{let n=Ev[e]??e;return t?n.replace(/\{(\w+)\}/g,(i,r)=>t[r]!==void 0?String(t[r]):`{${r}}`):n};function dw({cfg:e}){let[t,a]=(0,me.useState)(e.appName),[n,i]=(0,me.useState)(void 0),[r,l]=(0,me.useState)(!0),[o,s]=(0,me.useState)(!0),[u,c]=(0,me.useState)(void 0),[d,p]=(0,me.useState)(null),[h,y]=(0,me.useState)(void 0),[x,C]=(0,me.useState)([]),[g,m]=(0,me.useState)([]),[f,b]=(0,me.useState)(null),[w,T]=(0,me.useState)(!1),[M,R]=(0,me.useState)(null),[q,j]=(0,me.useState)(0),[X,H]=(0,me.useState)(""),[ie,B]=(0,me.useState)(!1),[G,J]=(0,me.useState)(!1),[oe,re]=(0,me.useState)(null),[Q,te]=(0,me.useState)(null),[de,S]=(0,me.useState)(!0),[D,_]=(0,me.useState)(!1),se=(0,me.useRef)(Date.now()),z=(0,me.useRef)(!1),L=(0,me.useRef)(null),$=(0,me.useCallback)(async(Te,He)=>{let kt=new Headers(He?.headers||{});kt.set("Authorization",`Bearer ${e.token}`),kt.set("X-DSH-App-Id",e.appId),He?.body&&!kt.has("Content-Type")&&kt.set("Content-Type","application/json");let xa=await fetch(`${e.httpUrl}${Te}`,{...He,headers:kt}),Oe=await xa.json().catch(()=>({}));if(!xa.ok)throw new Error(Oe.error||`HTTP ${xa.status}`);return Oe},[e]);(0,me.useEffect)(()=>{if(!r)return;let Te=window.setInterval(()=>{j(Math.max(0,Math.floor((Date.now()-se.current)/1e3)))},1e3);return()=>window.clearInterval(Te)},[r]),(0,me.useEffect)(()=>{let Te=!1,He,kt=async()=>{if(Te)return;let xa=r;try{let Oe=await $(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/status`);if(Te)return;let Ln=!!Oe.running;if(xa=Ln,l(Ln),Ln&&s(!0),typeof Oe.appName=="string"&&Oe.appName&&a(Oe.appName),typeof Oe.initialPrompt=="string"&&Oe.initialPrompt&&i(Oe.initialPrompt),Oe.timeline!==void 0&&Oe.timeline!==null&&c(Oe.timeline),p(Oe.liveActivity??null),typeof Oe.lastAssistantText=="string"&&Oe.lastAssistantText.trim()&&y(Oe.lastAssistantText),Array.isArray(Oe.messages)){let ya=bv(Oe.messages),Hn=Uv(ya,Ln,L.current);L.current=Hn.nextOptimistic,C(Hn.messages)}m(Array.isArray(Oe.pendingInput)?Oe.pendingInput:[]);let ua=Oe.pendingQuestion;ua&&typeof ua.key=="string"&&Array.isArray(ua.questions)&&ua.questions.length>0?b(ya=>ya?.key===ua.key?ya:ua):b(null),typeof Oe.speechAvailable=="boolean"&&T(Oe.speechAvailable),R(typeof Oe.lastError=="string"?Oe.lastError:null)}catch{}Te||(He=window.setTimeout(()=>{kt()},xa?1200:3e3))};return kt(),()=>{Te=!0,He!==void 0&&window.clearTimeout(He)}},[$,e.sessionId]);let ee=(0,me.useMemo)(()=>!!(f&&uw(f.questions)),[f]);(0,me.useEffect)(()=>{ee?(D&&_(!1),z.current||(z.current=!0,window.dshBuildPanel?.expandForVisual({minWidth:860,minHeight:660}).catch(()=>{}))):z.current&&(z.current=!1,window.dshBuildPanel?.restoreFromVisual().catch(()=>{}))},[ee,D]);let ge=(0,me.useCallback)(async Te=>{let He=await $(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/visual?path=${encodeURIComponent(Te)}`);if(typeof He.html!="string")throw new Error("Empty HTML visual response");return He.html},[$,e.sessionId]),F=(0,me.useCallback)(async Te=>{let He=await $("/v1/app/iterate/stt",{method:"POST",body:JSON.stringify({audioBase64:Te})});return String(He.text??He.transcript??He.value?.text??"").trim()},[$]),ae=(0,me.useMemo)(()=>f?{key:f.key,sessionId:e.sessionId,questions:f.questions,resolve:Te=>{$(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({answers:Te.answers,callId:f.callId})}).then(()=>{b(null),l(!0),s(!0)}).catch(He=>{re({kind:"error",text:He instanceof Error?He.message:String(He)})})},reject:()=>{$(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({cancel:!0,callId:f.callId})}).catch(()=>{}),b(null)}}:null,[f,$,e.sessionId]),K=(0,me.useCallback)(async()=>(await $("/v1/agent/model-catalog")).catalog??{default:null,routableProviders:[],groups:[],failures:[]},[$]),et=(0,me.useCallback)(async Te=>{await $(`/v1/agent/sessions/${encodeURIComponent(e.sessionId)}/select-model`,{method:"POST",body:JSON.stringify(Te)})},[$,e.sessionId]),U=async()=>{let Te=X.trim();if(!(!Te||ie)){B(!0),re(null);try{await $(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/steer`,{method:"POST",body:JSON.stringify({text:Te,mode:r?"steer":"queue"})});let He=`bp-opt-${Date.now()}`;C(kt=>{let xa=kt.length+1;return L.current={id:He,text:Te,minCount:xa},[...kt,{id:He,role:"user",text:Te,createdAt:Date.now()}]}),H(""),se.current=Date.now(),j(0),l(!0),s(!0),re({kind:"status",text:vr("studioSteerSent")})}catch(He){re({kind:"error",text:He instanceof Error?He.message:String(He)})}finally{B(!1)}}},k=async()=>{if(!G){J(!0);try{await $(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/cancel`,{method:"POST",body:"{}"}),l(!1)}catch{}finally{J(!1)}}},O=()=>{let Te=!de;S(Te),window.dshBuildPanel?.setAlwaysOnTop(Te).catch(()=>{})},I=()=>{let Te=!D;_(Te),window.dshBuildPanel?.setCollapsed(Te).catch(()=>{})},W=()=>{window.dshBuildPanel?.openAppCenter({view:"create",sessionId:e.sessionId}).catch(()=>{})},Ce=!!ae||g.includes("question"),Pe=g.includes("approval")||g.includes("other"),Ft=!r&&!Ce&&!Pe&&o&&!M,br=Pe?(0,Se.jsxs)("div",{className:"dsh-bp-attention-card",role:"alert",children:[(0,Se.jsx)("span",{children:"\u6784\u5EFA\u52A9\u624B\u9700\u8981\u64CD\u4F5C\u6743\u9650\u786E\u8BA4"}),(0,Se.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",onClick:W,children:(0,Se.jsx)("span",{children:"\u524D\u5F80 APP \u4E2D\u5FC3\u5904\u7406"})})]}):void 0,pi=ae?(0,Se.jsx)(qv,{t:vr,ask:ae,appId:e.appId,speechAvailable:w,loadVisualOverride:ge,transcribeAudioOverride:F,onSubmitted:()=>{l(!0),s(!0)}}):void 0,Rs=Pe?"\u5F85\u5BA1\u6279":Ce?"\u5F85\u786E\u8BA4":M?"\u5931\u8D25":r?"\u6784\u5EFA\u4E2D":Ft?"\u5DF2\u5B8C\u6210":"\u5C31\u7EEA";return(0,Se.jsxs)("div",{className:"dsh-app-center-page dsh-bp-root",children:[(0,Se.jsx)("style",{children:cw+`
`+Fv}),(0,Se.jsxs)("header",{className:"dsh-bp-header","data-dsh-drag":"",children:[(0,Se.jsxs)("div",{className:"dsh-bp-title-group",children:[r&&!Ce&&!Pe?(0,Se.jsx)(mr,{size:12}):(0,Se.jsx)("span",{className:"dsh-app-center-dot","data-state":Ce||Pe?"warn":M?"error":Ft?"done":"idle"}),(0,Se.jsx)("span",{className:"dsh-bp-title",title:t,children:t}),(0,Se.jsx)("span",{className:"dsh-app-center-pill",children:Rs})]}),(0,Se.jsxs)("div",{className:"dsh-bp-actions","data-dsh-no-drag":"",children:[(0,Se.jsx)("button",{type:"button",className:"dsh-bp-icon-btn","data-active":de?"true":void 0,title:de?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876","aria-label":de?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876",onClick:O,children:(0,Se.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:de?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Se.jsx)("path",{d:"M5.5 2.25h5l-.65 3.6 1.9 1.9v1.25h-7.5V7.75l1.9-1.9-.65-3.6z"}),(0,Se.jsx)("path",{d:"M8 9v4.75",fill:"none"})]})}),(0,Se.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:D?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761","aria-label":D?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761",onClick:I,children:(0,Se.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:D?(0,Se.jsx)("path",{d:"M4 6l4 4 4-4"}):(0,Se.jsx)("path",{d:"M4 10l4-4 4 4"})})}),(0,Se.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00","aria-label":"\u5728 APP \u4E2D\u5FC3\u6253\u5F00",onClick:W,children:(0,Se.jsx)(Tv,{size:13})})]})]}),D?(0,Se.jsxs)("div",{className:"dsh-bp-mini",children:[(0,Se.jsx)("span",{className:"dsh-bp-mini-text",children:h?.split(`
`)[0]||d?.detail||"\u6B63\u5728\u4FEE\u6539\u5E94\u7528\u2026"}),(0,Se.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:I,children:"\u5C55\u5F00"})]}):(0,Se.jsx)("div",{className:"dsh-bp-body",children:(0,Se.jsx)(jv,{t:vr,sessionId:e.sessionId,appId:e.appId,appName:t,initialPrompt:n,isRunning:r,isCompleted:Ft,elapsedSec:q,lastError:M,notice:oe,messages:x,lastAssistantText:h,fallbackNarrative:vr(Ft?"studioNarrativeDone":r?"studioNarrativeWorking":"studioNarrativeIdle"),liveActivity:d,fallbackTimeline:u,approvalNode:br,askNode:pi,compactMode:!0,steerText:X,sendingSteer:ie,stopping:G,speechAvailable:w,transcribeAudioOverride:F,onSteerChange:H,onSendSteer:()=>void U(),onStop:()=>void k(),selectedModel:Q,onModelChange:te,loadCatalogOverride:K,selectModelOverride:et})})]})}var Gv=document.getElementById("root"),Iv=window.__DSH_BUILD_PANEL_CONFIG__;Gv&&Iv&&(0,Pv.createRoot)(Gv).render((0,Se.jsx)(dw,{cfg:Iv}));})();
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
*/

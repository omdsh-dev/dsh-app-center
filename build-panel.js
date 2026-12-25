(()=>{var u0=Object.create;var zp=Object.defineProperty;var d0=Object.getOwnPropertyDescriptor;var p0=Object.getOwnPropertyNames;var f0=Object.getPrototypeOf,h0=Object.prototype.hasOwnProperty;var wn=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var g0=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of p0(t))!h0.call(e,i)&&i!==n&&zp(e,i,{get:()=>t[i],enumerable:!(a=d0(t,i))||a.enumerable});return e};var de=(e,t,n)=>(n=e!=null?u0(f0(e)):{},g0(t||!e||!e.__esModule?zp(n,"default",{value:e,enumerable:!0}):n,e));var Yp=wn(le=>{"use strict";var Qs=Symbol.for("react.transitional.element"),m0=Symbol.for("react.portal"),v0=Symbol.for("react.fragment"),b0=Symbol.for("react.strict_mode"),x0=Symbol.for("react.profiler"),y0=Symbol.for("react.consumer"),w0=Symbol.for("react.context"),k0=Symbol.for("react.forward_ref"),S0=Symbol.for("react.suspense"),A0=Symbol.for("react.memo"),Hp=Symbol.for("react.lazy"),C0=Symbol.for("react.activity"),T0=Symbol.for("react.view_transition"),Op=Symbol.iterator;function N0(e){return e===null||typeof e!="object"?null:(e=Op&&e[Op]||e["@@iterator"],typeof e=="function"?e:null)}var Up={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ip=Object.assign,Pp={};function mi(e,t,n){this.props=e,this.context=t,this.refs=Pp,this.updater=n||Up}mi.prototype.isReactComponent={};mi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};mi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Vp(){}Vp.prototype=mi.prototype;function Xs(e,t,n){this.props=e,this.context=t,this.refs=Pp,this.updater=n||Up}var Fs=Xs.prototype=new Vp;Fs.constructor=Xs;Ip(Fs,mi.prototype);Fs.isPureReactComponent=!0;var _p=Array.isArray;function Ys(){}var qe={H:null,A:null,T:null,S:null},jp=Object.prototype.hasOwnProperty;function Ks(e,t,n){var a=n.ref;return{$$typeof:Qs,type:e,key:t,ref:a!==void 0?a:null,props:n}}function E0(e,t){return Ks(e.type,t,e.props)}function Zs(e){return typeof e=="object"&&e!==null&&e.$$typeof===Qs}function M0(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Lp=/\/+/g;function Gs(e,t){return typeof e=="object"&&e!==null&&e.key!=null?M0(""+e.key):t.toString(36)}function R0(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Ys,Ys):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function gi(e,t,n,a,i){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(r){case"bigint":case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Qs:case m0:o=!0;break;case Hp:return o=e._init,gi(o(e._payload),t,n,a,i)}}if(o)return i=i(e),o=a===""?"."+Gs(e,0):a,_p(i)?(n="",o!=null&&(n=o.replace(Lp,"$&/")+"/"),gi(i,t,n,"",function(u){return u})):i!=null&&(Zs(i)&&(i=E0(i,n+(i.key==null||e&&e.key===i.key?"":(""+i.key).replace(Lp,"$&/")+"/")+o)),t.push(i)),1;o=0;var l=a===""?".":a+":";if(_p(e))for(var s=0;s<e.length;s++)a=e[s],r=l+Gs(a,s),o+=gi(a,t,n,r,i);else if(s=N0(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,r=l+Gs(a,s++),o+=gi(a,t,n,r,i);else if(r==="object"){if(typeof e.then=="function")return gi(R0(e),t,n,a,i);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return o}function Io(e,t,n){if(e==null)return e;var a=[],i=0;return gi(e,a,"","",function(r){return t.call(n,r,i++)}),a}function D0(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Bp=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function qp(e){var t=qe.T,n={};n.types=t!==null?t.types:null,qe.T=n;try{var a=e(),i=qe.S;i!==null&&i(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Ys,Bp)}catch(r){Bp(r)}finally{t!==null&&n.types!==null&&(t.types=n.types),qe.T=t}}function Gp(e){var t=qe.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else qp(Gp.bind(null,e))}var z0={map:Io,forEach:function(e,t,n){Io(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Io(e,function(){t++}),t},toArray:function(e){return Io(e,function(t){return t})||[]},only:function(e){if(!Zs(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};le.Activity=C0;le.Children=z0;le.Component=mi;le.Fragment=v0;le.Profiler=x0;le.PureComponent=Xs;le.StrictMode=b0;le.Suspense=S0;le.ViewTransition=T0;le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=qe;le.__COMPILER_RUNTIME={__proto__:null,c:function(e){return qe.H.useMemoCache(e)}};le.addTransitionType=Gp;le.cache=function(e){return function(){return e.apply(null,arguments)}};le.cacheSignal=function(){return null};le.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Ip({},e.props),i=e.key;if(t!=null)for(r in t.key!==void 0&&(i=""+t.key),t)!jp.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(a[r]=t[r]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];a.children=o}return Ks(e.type,i,a)};le.createContext=function(e){return e={$$typeof:w0,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:y0,_context:e},e};le.createElement=function(e,t,n){var a,i={},r=null;if(t!=null)for(a in t.key!==void 0&&(r=""+t.key),t)jp.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(i[a]=t[a]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var l=Array(o),s=0;s<o;s++)l[s]=arguments[s+2];i.children=l}if(e&&e.defaultProps)for(a in o=e.defaultProps,o)i[a]===void 0&&(i[a]=o[a]);return Ks(e,r,i)};le.createRef=function(){return{current:null}};le.forwardRef=function(e){return{$$typeof:k0,render:e}};le.isValidElement=Zs;le.lazy=function(e){return{$$typeof:Hp,_payload:{_status:-1,_result:e},_init:D0}};le.memo=function(e,t){return{$$typeof:A0,type:e,compare:t===void 0?null:t}};le.startTransition=qp;le.unstable_useCacheRefresh=function(){return qe.H.useCacheRefresh()};le.use=function(e){return qe.H.use(e)};le.useActionState=function(e,t,n){return qe.H.useActionState(e,t,n)};le.useCallback=function(e,t){return qe.H.useCallback(e,t)};le.useContext=function(e){return qe.H.useContext(e)};le.useDebugValue=function(){};le.useDeferredValue=function(e,t){return qe.H.useDeferredValue(e,t)};le.useEffect=function(e,t){return qe.H.useEffect(e,t)};le.useEffectEvent=function(e){return qe.H.useEffectEvent(e)};le.useId=function(){return qe.H.useId()};le.useImperativeHandle=function(e,t,n){return qe.H.useImperativeHandle(e,t,n)};le.useInsertionEffect=function(e,t){return qe.H.useInsertionEffect(e,t)};le.useLayoutEffect=function(e,t){return qe.H.useLayoutEffect(e,t)};le.useMemo=function(e,t){return qe.H.useMemo(e,t)};le.useOptimistic=function(e,t){return qe.H.useOptimistic(e,t)};le.useReducer=function(e,t,n){return qe.H.useReducer(e,t,n)};le.useRef=function(e){return qe.H.useRef(e)};le.useState=function(e){return qe.H.useState(e)};le.useSyncExternalStore=function(e,t,n){return qe.H.useSyncExternalStore(e,t,n)};le.useTransition=function(){return qe.H.useTransition()};le.version="19.3.1"});var Tt=wn((ik,Qp)=>{"use strict";Qp.exports=Yp()});var nf=wn(Xe=>{"use strict";function ec(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,i=e[a];if(0<Po(i,t))e[a]=t,e[n]=i,n=a;else break e}}function kn(e){return e.length===0?null:e[0]}function jo(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,i=e.length,r=i>>>1;a<r;){var o=2*(a+1)-1,l=e[o],s=o+1,u=e[s];if(0>Po(l,n))s<i&&0>Po(u,l)?(e[a]=u,e[s]=n,a=s):(e[a]=l,e[o]=n,a=o);else if(s<i&&0>Po(u,n))e[a]=u,e[s]=n,a=s;else break e}}return t}function Po(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Xe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Xp=performance,Xe.unstable_now=function(){return Xp.now()}):(Ws=Date,Fp=Ws.now(),Xe.unstable_now=function(){return Ws.now()-Fp});var Xp,Ws,Fp,jn=[],ia=[],O0=1,Jt=null,St=3,tc=!1,Sr=!1,Ar=!1,nc=!1,Wp=typeof setTimeout=="function"?setTimeout:null,Jp=typeof clearTimeout=="function"?clearTimeout:null,Kp=typeof setImmediate<"u"?setImmediate:null;function Vo(e){for(var t=kn(ia);t!==null;){if(t.callback===null)jo(ia);else if(t.startTime<=e)jo(ia),t.sortIndex=t.expirationTime,ec(jn,t);else break;t=kn(ia)}}function ac(e){if(Ar=!1,Vo(e),!Sr)if(kn(jn)!==null)Sr=!0,bi||(bi=!0,vi());else{var t=kn(ia);t!==null&&ic(ac,t.startTime-e)}}var bi=!1,Cr=-1,$p=5,ef=-1;function tf(){return nc?!0:!(Xe.unstable_now()-ef<$p)}function Js(){if(nc=!1,bi){var e=Xe.unstable_now();ef=e;var t=!0;try{e:{Sr=!1,Ar&&(Ar=!1,Jp(Cr),Cr=-1),tc=!0;var n=St;try{t:{for(Vo(e),Jt=kn(jn);Jt!==null&&!(Jt.expirationTime>e&&tf());){var a=Jt.callback;if(typeof a=="function"){Jt.callback=null,St=Jt.priorityLevel;var i=a(Jt.expirationTime<=e);if(e=Xe.unstable_now(),typeof i=="function"){Jt.callback=i,Vo(e),t=!0;break t}Jt===kn(jn)&&jo(jn),Vo(e)}else jo(jn);Jt=kn(jn)}if(Jt!==null)t=!0;else{var r=kn(ia);r!==null&&ic(ac,r.startTime-e),t=!1}}break e}finally{Jt=null,St=n,tc=!1}t=void 0}}finally{t?vi():bi=!1}}}var vi;typeof Kp=="function"?vi=function(){Kp(Js)}:typeof MessageChannel<"u"?($s=new MessageChannel,Zp=$s.port2,$s.port1.onmessage=Js,vi=function(){Zp.postMessage(null)}):vi=function(){Wp(Js,0)};var $s,Zp;function ic(e,t){Cr=Wp(function(){e(Xe.unstable_now())},t)}Xe.unstable_IdlePriority=5;Xe.unstable_ImmediatePriority=1;Xe.unstable_LowPriority=4;Xe.unstable_NormalPriority=3;Xe.unstable_Profiling=null;Xe.unstable_UserBlockingPriority=2;Xe.unstable_cancelCallback=function(e){e.callback=null};Xe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$p=0<e?Math.floor(1e3/e):5};Xe.unstable_getCurrentPriorityLevel=function(){return St};Xe.unstable_next=function(e){switch(St){case 1:case 2:case 3:var t=3;break;default:t=St}var n=St;St=t;try{return e()}finally{St=n}};Xe.unstable_requestPaint=function(){nc=!0};Xe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=St;St=e;try{return t()}finally{St=n}};Xe.unstable_scheduleCallback=function(e,t,n){var a=Xe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=n+i,e={id:O0++,callback:t,priorityLevel:e,startTime:n,expirationTime:i,sortIndex:-1},n>a?(e.sortIndex=n,ec(ia,e),kn(jn)===null&&e===kn(ia)&&(Ar?(Jp(Cr),Cr=-1):Ar=!0,ic(ac,n-a))):(e.sortIndex=i,ec(jn,e),Sr||tc||(Sr=!0,bi||(bi=!0,vi()))),e};Xe.unstable_shouldYield=tf;Xe.unstable_wrapCallback=function(e){var t=St;return function(){var n=St;St=t;try{return e.apply(this,arguments)}finally{St=n}}}});var rf=wn((ok,af)=>{"use strict";af.exports=nf()});var sf=wn(At=>{"use strict";var _0=Tt();function lf(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ra(){}var Nt={d:{f:ra,r:function(){throw Error(lf(522))},D:ra,C:ra,L:ra,m:ra,X:ra,S:ra,M:ra},p:0,findDOMNode:null},L0=Symbol.for("react.portal"),B0=Symbol.for("react.recoverable"),of=Symbol.for("react.optimistic_key");function H0(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:L0,key:a==null?null:a===of?of:""+a,children:e,containerInfo:t,implementation:n}}var Tr=_0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function qo(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}At.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Nt;At.browser=function(e){return{$$typeof:B0,_reason:e}};At.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(lf(299));return H0(e,t,null,n)};At.flushSync=function(e){var t=Tr.T,n=Nt.p;try{if(Tr.T=null,Nt.p=2,e)return e()}finally{Tr.T=t,Nt.p=n,Nt.d.f()}};At.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Nt.d.C(e,t))};At.prefetchDNS=function(e){typeof e=="string"&&Nt.d.D(e)};At.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=qo(n,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Nt.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:i,fetchPriority:r}):n==="script"&&Nt.d.X(e,{crossOrigin:a,integrity:i,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};At.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=qo(t.as,t.crossOrigin);Nt.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Nt.d.M(e)};At.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=qo(n,t.crossOrigin);Nt.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};At.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=qo(t.as,t.crossOrigin);Nt.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Nt.d.m(e)};At.requestFormReset=function(e){Nt.d.r(e)};At.unstable_batchedUpdates=function(e,t){return e(t)};At.useFormState=function(e,t,n){return Tr.H.useFormState(e,t,n)};At.useFormStatus=function(){return Tr.H.useHostTransitionStatus()};At.version="19.3.1"});var df=wn((sk,uf)=>{"use strict";function cf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(cf)}catch(e){console.error(e)}}cf(),uf.exports=sf()});var Wv=wn(As=>{"use strict";var st=rf(),Zh=Tt(),U0=df();function E(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Wh(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ho(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function Jh(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function $h(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function pf(e){if(ho(e)!==e)throw Error(E(188))}function I0(e){var t=e.alternate;if(!t){if(t=ho(e),t===null)throw Error(E(188));return t!==e?null:e}for(var n=e,a=t;;){var i=n.return;if(i===null)break;var r=i.alternate;if(r===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===n)return pf(i),e;if(r===a)return pf(i),t;r=r.sibling}throw Error(E(188))}if(n.return!==a.return)n=i,a=r;else{for(var o=!1,l=i.child;l;){if(l===n){o=!0,n=i,a=r;break}if(l===a){o=!0,a=i,n=r;break}l=l.sibling}if(!o){for(l=r.child;l;){if(l===n){o=!0,n=r,a=i;break}if(l===a){o=!0,a=r,n=i;break}l=l.sibling}if(!o)throw Error(E(189))}}if(n.alternate!==a)throw Error(E(190))}if(n.tag!==3)throw Error(E(188));return n.stateNode.current===n?e:t}function eg(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=eg(e),t!==null)return t;e=e.sibling}return null}function Ht(e,t,n,a,i,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,i,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Ht(e.child,t,n,a,i,r))return!0;e=e.sibling}return!1}function oi(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function ff(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function tg(e){var t=[null,null],n=oi(e);return n===null||ng(t,e,n.child,{foundSelf:!1}),t}function ng(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&ng(e,t,n.child,a))return!0;n=n.sibling}return!1}function lt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(E(559))}}var Ci=null,Bc=null;function P0(e,t,n){return e===n?!0:e===t?(Ci=e,!0):!1}function V0(e,t,n){return e===n?(Bc=e,!1):e===t?(Bc!==null&&(Ci=e),!0):!1}function hf(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Hc(e,t,n){for(var a=0,i=e;i;i=n(i))a++;i=0;for(var r=t;r;r=n(r))i++;for(;0<a-i;)e=n(e),a--;for(;0<i-a;)t=n(t),i--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Pe=Object.assign,j0=Symbol.for("react.element"),Go=Symbol.for("react.transitional.element"),Or=Symbol.for("react.portal"),Ti=Symbol.for("react.fragment"),ag=Symbol.for("react.strict_mode"),Uc=Symbol.for("react.profiler"),ig=Symbol.for("react.consumer"),En=Symbol.for("react.context"),Xu=Symbol.for("react.forward_ref"),Ic=Symbol.for("react.suspense"),Pc=Symbol.for("react.suspense_list"),Fu=Symbol.for("react.memo"),ca=Symbol.for("react.lazy");Symbol.for("react.scope");var Vc=Symbol.for("react.activity"),q0=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var G0=Symbol.for("react.memo_cache_sentinel"),jc=Symbol.for("react.view_transition"),Y0=Symbol.for("react.recoverable"),gf=Symbol.iterator;function Nr(e){return e===null||typeof e!="object"?null:(e=gf&&e[gf]||e["@@iterator"],typeof e=="function"?e:null)}var Q0=Symbol.for("react.client.reference");function qc(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Q0?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ti:return"Fragment";case Uc:return"Profiler";case ag:return"StrictMode";case Ic:return"Suspense";case Pc:return"SuspenseList";case Vc:return"Activity";case jc:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Or:return"Portal";case En:return e.displayName||"Context";case ig:return(e._context.displayName||"Context")+".Consumer";case Xu:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Fu:return t=e.displayName||null,t!==null?t:qc(e.type)||"Memo";case ca:t=e._payload,e=e._init;try{return qc(e(t))}catch{}}return null}var _r=Array.isArray,re=Zh.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Te=U0.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Xa={pending:!1,data:null,method:null,action:null},Gc=[],Ni=-1;function Ln(e){return{current:e}}function bt(e){0>Ni||(e.current=Gc[Ni],Gc[Ni]=null,Ni--)}function Qe(e,t){Ni++,Gc[Ni]=e.current,e.current=t}var zn=Ln(null),Wr=Ln(null),ba=Ln(null),Rl=Ln(null);function Dl(e,t){switch(Qe(ba,t),Qe(Wr,e),Qe(zn,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Mh(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Mh(t),e=Tv(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}bt(zn),Qe(zn,e)}function Xi(){bt(zn),bt(Wr),bt(ba)}function Yc(e){var t=e.memoizedState;t!==null&&(ar._currentValue=t.memoizedState,Qe(Rl,e)),t=zn.current;var n=Tv(t,e.type);t!==n&&(Qe(Wr,e),Qe(zn,n))}function zl(e){Wr.current===e&&(bt(zn),bt(Wr)),Rl.current===e&&(bt(Rl),ar._currentValue=Xa)}var rc,mf;function la(e){if(rc===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);rc=t&&t[1]||"",mf=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+rc+e+mf}var oc=!1;function lc(e,t){if(!e||oc)return"";oc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(x){var d=x}Reflect.construct(e,[],p)}else{try{p.call()}catch(x){d=x}p=!1;try{var f=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(f!==void 0?Object.defineProperty(e.prototype,"props",f):delete e.prototype.props)}}}else{try{throw Error()}catch(x){d=x}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(x){if(x&&d&&typeof x.stack=="string")return[x.stack,d.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=a.DetermineComponentFrameRoot(),o=r[0],l=r[1];if(o&&l){var s=o.split(`
`),u=l.split(`
`);for(i=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(a===s.length||i===u.length)for(a=s.length-1,i=u.length-1;1<=a&&0<=i&&s[a]!==u[i];)i--;for(;1<=a&&0<=i;a--,i--)if(s[a]!==u[i]){if(a!==1||i!==1)do if(a--,i--,0>i||s[a]!==u[i]){var c=`
`+s[a].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=a&&0<=i);break}}}finally{oc=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?la(n):""}function X0(e,t){switch(e.tag){case 26:case 27:case 5:return la(e.type);case 16:return la("Lazy");case 13:return e.child!==t&&t!==null?la("Suspense Fallback"):la("Suspense");case 19:return la("SuspenseList");case 0:case 15:return lc(e.type,!1);case 11:return lc(e.type.render,!1);case 1:return lc(e.type,!0);case 31:return la("Activity");case 30:return la("ViewTransition");default:return""}}function vf(e){try{var t="",n=null;do t+=X0(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Qc=Object.prototype.hasOwnProperty,Ku=st.unstable_scheduleCallback,sc=st.unstable_cancelCallback,F0=st.unstable_shouldYield,K0=st.unstable_requestPaint,Qt=st.unstable_now,Z0=st.unstable_getCurrentPriorityLevel,rg=st.unstable_ImmediatePriority,og=st.unstable_UserBlockingPriority,Ol=st.unstable_NormalPriority,W0=st.unstable_LowPriority,lg=st.unstable_IdlePriority,J0=st.log,$0=st.unstable_setDisableYieldValue,go=null,Xt=null;function pa(e){if(typeof J0=="function"&&$0(e),Xt&&typeof Xt.setStrictMode=="function")try{Xt.setStrictMode(go,e)}catch{}}var Ft=Math.clz32?Math.clz32:nx,ex=Math.log,tx=Math.LN2;function nx(e){return e>>>=0,e===0?32:31-(ex(e)/tx|0)|0}var Yo=256,Qo=262144,Xo=4194304;function ja(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function rs(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var i=0,r=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var l=a&134217727;return l!==0?(a=l&~r,a!==0?i=ja(a):(o&=l,o!==0?i=ja(o):n||(n=l&~e,n!==0&&(i=ja(n))))):(l=a&~r,l!==0?i=ja(l):o!==0?i=ja(o):n||(n=a&~e,n!==0&&(i=ja(n)))),i===0?0:t!==0&&t!==i&&(t&r)===0&&(r=i&-i,n=t&-t,r>=n||r===32&&(n&4194048)!==0)?t:i}function mo(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function sg(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Ft(n),i=1<<a;t|=e[a],n&=~i}return t}function ax(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cg(){var e=Xo;return Xo<<=1,(Xo&62914560)===0&&(Xo=4194304),e}function cc(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function vo(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ix(e,t,n,a,i,r){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(n=o&~n;0<n;){var c=31-Ft(n),p=1<<c;l[c]=0,s[c]=-1;var d=u[c];if(d!==null)for(u[c]=null,c=0;c<d.length;c++){var f=d[c];f!==null&&(f.lane&=-536870913)}n&=~p}a!==0&&ug(e,a,0),r!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=r&~(o&~t))}function ug(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Ft(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function dg(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Ft(n),i=1<<a;i&t|e[a]&t&&(e[a]|=t),n&=~i}}function pg(e,t){var n=t&-t;return n=(n&42)!==0?1:Zu(n),(n&(e.suspendedLanes|t))!==0?0:n}function Zu(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Wu(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function fg(){var e=Te.p;return e!==0?e:(e=window.event,e===void 0?32:Fv(e.type))}function bf(e,t){var n=Te.p;try{return Te.p=e,t()}finally{Te.p=n}}var ta=Math.random().toString(36).slice(2),mt="__reactFiber$"+ta,Ut="__reactProps$"+ta,or="__reactContainer$"+ta,xf="__reactEvents$"+ta,rx="__reactListeners$"+ta,ox="__reactHandles$"+ta,yf="__reactResources$"+ta,bo="__reactMarker$"+ta,_l="__reactLoad$"+ta;function os(e){delete e[mt],delete e[Ut],delete e[rx],delete e[ox]}function Ya(e){var t;if(t=e[mt])return t;for(var n=e.parentNode;n;){if(t=n[or]||n[mt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Hh(e);e!==null;){if(n=e[mt])return n;e=Hh(e)}return t}e=n,n=e.parentNode}return null}function lr(e){if(e=e[mt]||e[or]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Lr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(E(33))}function Hi(e){var t=e[yf];return t||(t=e[yf]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ft(e){e[bo]=!0}function hg(e){e[_l]=void 0}var gg=new Set,mg={};function li(e,t){Fi(e,t),Fi(e+"Capture",t)}function Fi(e,t){for(mg[e]=t,e=0;e<t.length;e++)gg.add(t[e])}var lx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),wf={},kf={};function sx(e){return Qc.call(kf,e)?!0:Qc.call(wf,e)?!1:lx.test(e)?kf[e]=!0:(wf[e]=!0,!1)}var we=!1;function Sf(){var e=we;return we=!1,e}function dl(e,t,n){if(sx(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Fo(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function qn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function jt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function vg(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function cx(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,r=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(o){n=""+o,r.call(this,o)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(o){n=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Xc(e){if(!e._valueTracker){var t=vg(e)?"checked":"value";e._valueTracker=cx(e,t,""+e[t])}}function bg(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=vg(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var ux=/[\n"\\]/g;function an(e){return e.replace(ux,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Fc(e,t,n,a,i,r,o,l){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),t!=null?o==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+jt(t)):e.value!==""+jt(t)&&(e.value=""+jt(t)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),t!=null?o==="number"&&e.value==t?uc(e,jt(e.value)):uc(e,jt(t)):n!=null?uc(e,jt(n)):a!=null&&e.removeAttribute("value"),i==null&&r!=null&&(e.defaultChecked=!!r),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+jt(l):e.removeAttribute("name")}function xg(e,t,n,a,i,r,o,l){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){Xc(e);return}n=n!=null?""+jt(n):"",t=t!=null?""+jt(t):n,l||t===e.value||(e.value=t),e.defaultValue=t}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=l?e.checked:!!a,e.defaultChecked=!!a,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),Xc(e)}function uc(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Ui(e,t,n,a){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&a&&(e[n].defaultSelected=!0)}else{for(n=""+jt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function yg(e,t,n){if(t!=null&&(t=""+jt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+jt(n):""}function wg(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(E(92));if(_r(a)){if(1<a.length)throw Error(E(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=jt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),Xc(e)}function Ki(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var dx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Af(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||dx.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function kg(e,t,n){if(t!=null&&typeof t!="object")throw Error(E(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",we=!0);for(var i in t)a=t[i],t.hasOwnProperty(i)&&n[i]!==a&&(Af(e,i,a),we=!0)}else for(var r in t)t.hasOwnProperty(r)&&Af(e,r,t[r])}function Ju(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var px=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),fx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function pl(e){return fx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Mn(){}var Kc=null;function $u(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ei=null,Ii=null;function Cf(e){var t=lr(e);if(t&&(e=t.stateNode)){var n=e[Ut]||null;e:switch(e=t.stateNode,t.type){case"input":if(Fc(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+an(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var i=a[Ut]||null;if(!i)throw Error(E(90));Fc(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&bg(a)}break e;case"textarea":yg(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Ui(e,!!n.multiple,t,!1)}}}var dc=!1;function Sg(e,t,n){if(dc)return e(t,n);dc=!0;try{var a=e(t);return a}finally{if(dc=!1,(Ei!==null||Ii!==null)&&(ys(),Ei&&(t=Ei,e=Ii,Ii=Ei=null,Cf(t),e)))for(t=0;t<e.length;t++)Cf(e[t])}}function Jr(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Ut]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(E(231,t,typeof n));return n}var Kn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zc=!1;if(Kn)try{xi={},Object.defineProperty(xi,"passive",{get:function(){Zc=!0}}),window.addEventListener("test",xi,xi),window.removeEventListener("test",xi,xi)}catch{Zc=!1}var xi,fa=null,ed=null,fl=null;function Ag(){if(fl)return fl;var e,t=ed,n=t.length,a,i="value"in fa?fa.value:fa.textContent,r=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(a=1;a<=o&&t[n-a]===i[r-a];a++);return fl=i.slice(e,1<a?1-a:void 0)}function hl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ko(){return!0}function Tf(){return!1}function Dt(e){function t(n,a,i,r,o){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=r,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(r):r[l]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Ko:Tf,this.isPropagationStopped=Tf,this}return Pe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ko)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ko)},persist:function(){},isPersistent:Ko}),t}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ls=Dt(Oa),xo=Pe({},Oa,{view:0,detail:0}),hx=Dt(xo),pc,fc,Er,ss=Pe({},xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:td,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Er&&(Er&&e.type==="mousemove"?(pc=e.screenX-Er.screenX,fc=e.screenY-Er.screenY):fc=pc=0,Er=e),pc)},movementY:function(e){return"movementY"in e?e.movementY:fc}}),Nf=Dt(ss),gx=Pe({},ss,{dataTransfer:0}),mx=Dt(gx),vx=Pe({},xo,{relatedTarget:0}),hc=Dt(vx),bx=Pe({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),xx=Dt(bx),yx=Pe({},Oa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),wx=Dt(yx),kx=Pe({},Oa,{data:0}),Ef=Dt(kx),Sx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ax={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Cx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Tx(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Cx[e])?!!t[e]:!1}function td(){return Tx}var Nx=Pe({},xo,{key:function(e){if(e.key){var t=Sx[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=hl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ax[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:td,charCode:function(e){return e.type==="keypress"?hl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?hl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ex=Dt(Nx),Mx=Pe({},ss,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Mf=Dt(Mx),Rx=Pe({},Oa,{submitter:0}),Dx=Dt(Rx),zx=Pe({},xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:td}),Ox=Dt(zx),_x=Pe({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Lx=Dt(_x),Bx=Pe({},ss,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Hx=Dt(Bx),Ux=Pe({},Oa,{newState:0,oldState:0,source:0}),Ix=Dt(Ux),Px=[9,13,27,32],nd=Kn&&"CompositionEvent"in window,Ur=null;Kn&&"documentMode"in document&&(Ur=document.documentMode);var Vx=Kn&&"TextEvent"in window&&!Ur,Cg=Kn&&(!nd||Ur&&8<Ur&&11>=Ur),Rf=" ",Df=!1;function Tg(e,t){switch(e){case"keyup":return Px.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ng(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Mi=!1;function jx(e,t){switch(e){case"compositionend":return Ng(t);case"keypress":return t.which!==32?null:(Df=!0,Rf);case"textInput":return e=t.data,e===Rf&&Df?null:e;default:return null}}function qx(e,t){if(Mi)return e==="compositionend"||!nd&&Tg(e,t)?(e=Ag(),fl=ed=fa=null,Mi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Cg&&t.locale!=="ko"?null:t.data;default:return null}}var Gx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zf(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Gx[e.type]:t==="textarea"}function Eg(e,t,n,a){Ei?Ii?Ii.push(a):Ii=[a]:Ei=a,t=ns(t,"onChange"),0<t.length&&(n=new ls("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Ir=null,$r=null;function Yx(e){Sv(e,0)}function cs(e){var t=Lr(e);if(bg(t))return e}function Of(e,t){if(e==="change")return t}var Mg=!1;Kn&&(Kn?(Wo="oninput"in document,Wo||(gc=document.createElement("div"),gc.setAttribute("oninput","return;"),Wo=typeof gc.oninput=="function"),Zo=Wo):Zo=!1,Mg=Zo&&(!document.documentMode||9<document.documentMode));var Zo,Wo,gc;function _f(){Ir&&(Ir.detachEvent("onpropertychange",Rg),$r=Ir=null)}function Rg(e){if(e.propertyName==="value"&&cs($r)){var t=[];Eg(t,$r,e,$u(e)),Sg(Yx,t)}}function Qx(e,t,n){e==="focusin"?(_f(),Ir=t,$r=n,Ir.attachEvent("onpropertychange",Rg)):e==="focusout"&&_f()}function Xx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return cs($r)}function Fx(e,t){if(e==="click")return cs(t)}function Kx(e,t){if(e==="input"||e==="change")return cs(t)}function Zx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Zt=typeof Object.is=="function"?Object.is:Zx;function eo(e,t){if(Zt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!Qc.call(t,i)||!Zt(e[i],t[i]))return!1}return!0}function Wc(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Lf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Bf(e,t){var n=Lf(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Lf(n)}}function Dg(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Dg(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function zg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Wc(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Wc(e.document)}return t}function ad(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Wx=Kn&&"documentMode"in document&&11>=document.documentMode,Ri=null,Jc=null,Pr=null,$c=!1;function Hf(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;$c||Ri==null||Ri!==Wc(a)||(a=Ri,"selectionStart"in a&&ad(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Pr&&eo(Pr,a)||(Pr=a,a=ns(Jc,"onSelect"),0<a.length&&(t=new ls("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=Ri)))}function Pa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Di={animationend:Pa("Animation","AnimationEnd"),animationiteration:Pa("Animation","AnimationIteration"),animationstart:Pa("Animation","AnimationStart"),transitionrun:Pa("Transition","TransitionRun"),transitionstart:Pa("Transition","TransitionStart"),transitioncancel:Pa("Transition","TransitionCancel"),transitionend:Pa("Transition","TransitionEnd")},mc={},Og={};Kn&&(Og=document.createElement("div").style,"AnimationEvent"in window||(delete Di.animationend.animation,delete Di.animationiteration.animation,delete Di.animationstart.animation),"TransitionEvent"in window||delete Di.transitionend.transition);function si(e){if(mc[e])return mc[e];if(!Di[e])return e;var t=Di[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Og)return mc[e]=t[n];return e}var _g=si("animationend"),Lg=si("animationiteration"),Bg=si("animationstart"),Jx=si("transitionrun"),$x=si("transitionstart"),ey=si("transitioncancel"),Hg=si("transitionend"),Ug=new Map,eu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");eu.push("scrollEnd");function gn(e,t){Ug.set(e,t),li(t,[e])}var ty=0;function Zn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=hn.identifierPrefix;var n=ty++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Uf(e){if(e==null||typeof e=="string")return e;var t=null,n=Qi;if(n!==null)for(var a=0;a<n.length;a++){var i=e[n[a]];if(i!=null){if(i==="none")return"none";t=t==null?i:t+(" "+i)}}return t??e.default}function na(e,t){return e=Uf(e),t=Uf(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Ll=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},en=[],zi=0,id=0;function us(){for(var e=zi,t=id=zi=0;t<e;){var n=en[t];en[t++]=null;var a=en[t];en[t++]=null;var i=en[t];en[t++]=null;var r=en[t];if(en[t++]=null,a!==null&&i!==null){var o=a.pending;o===null?i.next=i:(i.next=o.next,o.next=i),a.pending=i}r!==0&&Ig(n,i,r)}}function ds(e,t,n,a){en[zi++]=e,en[zi++]=t,en[zi++]=n,en[zi++]=a,id|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function rd(e,t,n,a){return ds(e,t,n,a),Bl(e)}function ci(e,t){return ds(e,null,null,t),Bl(e)}function Ig(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var i=!1,r=e.return;r!==null;)r.childLanes|=n,a=r.alternate,a!==null&&(a.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(i=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,i&&t!==null&&(i=31-Ft(n),e=r.hiddenUpdates,a=e[i],a===null?e[i]=[t]:a.push(t),t.lane=n|536870912),r):null}function Bl(e){if(50<Zr)throw Zr=0,Al=null,Error(E(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Oi={};function ny(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Lt(e,t,n,a){return new ny(e,t,n,a)}function od(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Xn(e,t){var n=e.alternate;return n===null?(n=Lt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Pg(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function gl(e,t,n,a,i,r){var o=0;if(a=e,typeof a=="function")od(a)&&(o=1);else if(typeof a=="string")o=E1(e,n,zn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Vc:return e=Lt(31,n,t,i),e.elementType=Vc,e.lanes=r,e;case Ti:return Fa(n.children,i,r,t);case ag:o=8,i|=24;break;case Uc:return e=Lt(12,n,t,i|2),e.elementType=Uc,e.lanes=r,e;case Ic:return e=Lt(13,n,t,i),e.elementType=Ic,e.lanes=r,e;case Pc:return e=Lt(19,n,t,i),e.elementType=Pc,e.lanes=r,e;case q0:case jc:return e=i|32,e=Lt(30,n,t,e),e.elementType=jc,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case En:o=10;break e;case ig:o=9;break e;case Xu:o=11;break e;case Fu:o=14;break e;case ca:o=16,a=null;break e}o=29,n=Error(E(130,e===null?"null":typeof e,"")),a=null}return t=Lt(o,n,t,i),t.elementType=e,t.type=a,t.lanes=r,t}function Fa(e,t,n,a){return e=Lt(7,e,a,t),e.lanes=n,e}function vc(e,t,n){return e=Lt(6,e,null,t),e.lanes=n,e}function Vg(e){var t=Lt(18,null,null,0);return t.stateNode=e,t}function bc(e,t,n){return t=Lt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var If=new WeakMap;function rn(e,t){if(typeof e=="object"&&e!==null){var n=If.get(e);return n!==void 0?n:(t={value:e,source:t,stack:vf(t)},If.set(e,t),t)}return{value:e,source:t,stack:vf(t)}}var _i=[],Li=0,Hl=null,to=0,tn=[],nn=0,Ea=null,Rn=1,Dn="";function Yn(e,t){_i[Li++]=to,_i[Li++]=Hl,Hl=e,to=t}function jg(e,t,n){tn[nn++]=Rn,tn[nn++]=Dn,tn[nn++]=Ea,Ea=e;var a=Rn;e=Dn;var i=32-Ft(a)-1;a&=~(1<<i),n+=1;var r=32-Ft(t)+i;if(30<r){var o=i-i%5;r=(a&(1<<o)-1).toString(32),a>>=o,i-=o,Rn=1<<32-Ft(t)+i|n<<i|a,Dn=r+e}else Rn=1<<r|n<<i|a,Dn=e}function ps(e){e.return!==null&&(Yn(e,1),jg(e,1,0))}function ld(e){for(;e===Hl;)Hl=_i[--Li],_i[Li]=null,to=_i[--Li],_i[Li]=null;for(;e===Ea;)Ea=tn[--nn],tn[nn]=null,Dn=tn[--nn],tn[nn]=null,Rn=tn[--nn],tn[nn]=null}function qg(e,t){tn[nn++]=Rn,tn[nn++]=Dn,tn[nn++]=Ea,Rn=t.id,Dn=t.overflow,Ea=e}var ht=null,Ye=null,pe=!1,xa=null,on=!1,tu=Error(E(519));function Ma(e){var t=Error(E(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw no(rn(t,e)),tu}function Pf(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[mt]=e,t[Ut]=a,n){case"dialog":he("cancel",t),he("close",t);break;case"iframe":case"object":case"embed":he("load",t);break;case"video":case"audio":for(n=0;n<oo.length;n++)he(oo[n],t);break;case"source":he("error",t);break;case"img":case"image":case"link":he("error",t),he("load",t);break;case"details":he("toggle",t);break;case"input":he("invalid",t),xg(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":he("invalid",t);break;case"textarea":he("invalid",t),wg(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||Cv(t.textContent,n)?(a.popover!=null&&(he("beforetoggle",t),he("toggle",t)),a.onScroll!=null&&he("scroll",t),a.onScrollEnd!=null&&he("scrollend",t),a.onClick!=null&&(t.onclick=Mn),t=!0):t=!1,t||Ma(e,!0)}function Ul(e){for(ht=e.return;ht;)switch(ht.tag){case 5:case 31:case 13:on=!1;return;case 27:case 3:on=!0;return;default:ht=ht.return}}function yi(e){if(e!==ht)return!1;if(!pe)return Ul(e),pe=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Iu(e.type,e.memoizedProps)),n=!n),n&&Ye&&Ma(e),Ul(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));Ye=Bh(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));Ye=Bh(e)}else t===27?(t=Ye,_a(e.type)?(e=qu,qu=null,Ye=e):Ye=t):Ye=ht?ln(e.stateNode.nextSibling):null;return!0}function Ja(){Ye=ht=null,pe=!1}function xc(){var e=xa;return e!==null&&(Ot===null?Ot=e:Ot.push.apply(Ot,e),xa=null),e}function no(e){xa===null?xa=[e]:xa.push(e)}var nu=Ln(null),ui=null,Qn=null;function ha(e,t,n){Qe(nu,t._currentValue),t._currentValue=n}function Fn(e){e._currentValue=nu.current,bt(nu)}function ml(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function au(e,t,n,a){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var r=i.dependencies;if(r!==null){var o=i.child;r=r.firstContext;e:for(;r!==null;){var l=r;r=i;for(var s=0;s<t.length;s++)if(l.context===t[s]){r.lanes|=n,l=r.alternate,l!==null&&(l.lanes|=n),ml(r.return,n,e),a||(o=null);break e}r=l.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(E(341));o.lanes|=n,r=o.alternate,r!==null&&(r.lanes|=n),ml(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),ml(i.return,n,e),o=i.child,o=o!==null?o.sibling:null):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function $a(e,t,n,a){e=null;for(var i=t,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(E(387));if(o=o.memoizedProps,o!==null){var l=i.type;Zt(i.pendingProps.value,o.value)||(e!==null?e.push(l):e=[l])}}else if(i===Rl.current){if(o=i.alternate,o===null)throw Error(E(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(ar):e=[ar])}i=i.return}return e!==null&&au(t,e,n,a),t.flags|=262144,e!==null}function Il(e){for(e=e.firstContext;e!==null;){if(!Zt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ei(e){ui=e,Qn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function vt(e){return Gg(ui,e)}function Jo(e,t){return ui===null&&ei(e),Gg(e,t)}function Gg(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Qn===null){if(e===null)throw Error(E(308));Qn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Qn=Qn.next=t;return n}var ay=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},iy=st.unstable_scheduleCallback,ry=st.unstable_NormalPriority,it={$$typeof:En,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function sd(){return{controller:new ay,data:new Map,refCount:0}}function yo(e){e.refCount--,e.refCount===0&&iy(ry,function(){e.controller.abort()})}function Vf(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var Br=null;function oy(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Vr=null,iu=0,ti=0,Pi=null;function ly(e,t){if(Vr===null){var n=Vr=[];iu=0,ti=Bd(),Pi={status:"pending",value:void 0,then:function(a){n.push(a)}}}return iu++,t.then(jf,jf),t}function jf(){if(--iu===0&&(Br=null,Vr!==null)){Pi!==null&&(Pi.status="fulfilled");var e=Vr;Vr=null,ti=0,Pi=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function sy(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var i=0;i<n.length;i++)(0,n[i])(t)},function(i){for(a.status="rejected",a.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var qf=re.S;re.S=function(e,t){if(sv=Qt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&ly(e,t),Br!==null)for(var n=er;n!==null;)Vf(n,Br),n=n.next;if(n=e.types,n!==null){for(var a=er;a!==null;)Vf(a,n),a=a.next;if(ti!==0){a=Br,a===null&&(a=Br=[]);for(var i=0;i<n.length;i++){var r=n[i];a.indexOf(r)===-1&&a.push(r)}}}qf!==null&&qf(e,t)};var Ka=Ln(null);function cd(){var e=Ka.current;return e!==null?e:Ie.pooledCache}function vl(e,t){t===null?Qe(Ka,Ka.current):Qe(Ka,t.pool)}function Yg(){var e=cd();return e===null?null:{parent:it._currentValue,pool:e}}var sr=Error(E(460)),ud=Error(E(474)),fs=Error(E(542)),Pl={then:function(){}};function Gf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Qg(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Mn,Mn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Qf(e),e===void 0&&!("reason"in t)?Error(E(600)):e;default:if(typeof t.status=="string")t.then(Mn,Mn);else{if(e=Ie,e!==null&&100<e.shellSuspendCounter)throw Error(E(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=a}},function(a){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Qf(e),e}throw Za=t,sr}}function qa(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Za=n,sr):n}}var Za=null;function Yf(){if(Za===null)throw Error(E(459));var e=Za;return Za=null,e}function Qf(e){if(e===sr||e===fs)throw Error(E(483))}var Vi=null,ao=0;function $o(e){var t=ao;return ao+=1,Vi===null&&(Vi=[]),Qg(Vi,e,t)}function oa(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function el(e,t){throw t.$$typeof===j0?Error(E(525)):(e=Object.prototype.toString.call(t),Error(E(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Xg(e){function t(m,h){if(e){var g=m.deletions;g===null?(m.deletions=[h],m.flags|=16):g.push(h)}}function n(m,h){if(!e)return null;for(;h!==null;)t(m,h),h=h.sibling;return null}function a(m){for(var h=new Map;m!==null;)m.key===null?h.set(m.index,m):h.set(m.key,m),m=m.sibling;return h}function i(m,h){return m=Xn(m,h),m.index=0,m.sibling=null,m}function r(m,h,g){return m.index=g,e?(g=m.alternate,g!==null?(g=g.index,g<h?(m.flags|=2,h):g):(m.flags|=134217730,h)):(m.flags|=1048576,h)}function o(m){return e&&m.alternate===null&&(m.flags|=134217730),m}function l(m,h,g,v){return h===null||h.tag!==6?(h=vc(g,m.mode,v),h.return=m,h):(h=i(h,g),h.return=m,h)}function s(m,h,g,v){var w=g.type;return w===Ti?(m=c(m,h,g.props.children,v,g.key),oa(m,g),m):h!==null&&(h.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===ca&&qa(w)===h.type)?(h=i(h,g.props),oa(h,g),h.return=m,h):(h=gl(g.type,g.key,g.props,null,m.mode,v),oa(h,g),h.return=m,h)}function u(m,h,g,v){return h===null||h.tag!==4||h.stateNode.containerInfo!==g.containerInfo||h.stateNode.implementation!==g.implementation?(h=bc(g,m.mode,v),h.return=m,h):(h=i(h,g.children||[]),h.return=m,h)}function c(m,h,g,v,w){return h===null||h.tag!==7?(h=Fa(g,m.mode,v,w),h.return=m,h):(h=i(h,g),h.return=m,h)}function p(m,h,g){if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return h=vc(""+h,m.mode,g),h.return=m,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Go:return g=gl(h.type,h.key,h.props,null,m.mode,g),oa(g,h),g.return=m,g;case Or:return h=bc(h,m.mode,g),h.return=m,h;case ca:return h=qa(h),p(m,h,g)}if(_r(h)||Nr(h))return h=Fa(h,m.mode,g,null),h.return=m,h;if(typeof h.then=="function")return p(m,$o(h),g);if(h.$$typeof===En)return p(m,Jo(m,h),g);el(m,h)}return null}function d(m,h,g,v){var w=h!==null?h.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return w!==null?null:l(m,h,""+g,v);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Go:return g.key===w?s(m,h,g,v):null;case Or:return g.key===w?u(m,h,g,v):null;case ca:return g=qa(g),d(m,h,g,v)}if(_r(g)||Nr(g))return w!==null?null:c(m,h,g,v,null);if(typeof g.then=="function")return d(m,h,$o(g),v);if(g.$$typeof===En)return d(m,h,Jo(m,g),v);el(m,g)}return null}function f(m,h,g,v,w){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return m=m.get(g)||null,l(h,m,""+v,w);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Go:return m=m.get(v.key===null?g:v.key)||null,s(h,m,v,w);case Or:return m=m.get(v.key===null?g:v.key)||null,u(h,m,v,w);case ca:return v=qa(v),f(m,h,g,v,w)}if(_r(v)||Nr(v))return m=m.get(g)||null,c(h,m,v,w,null);if(typeof v.then=="function")return f(m,h,g,$o(v),w);if(v.$$typeof===En)return f(m,h,g,Jo(h,v),w);el(h,v)}return null}function x(m,h,g,v){for(var w=null,T=null,M=h,R=h=0,j=null;M!==null&&R<g.length;R++){M.index>R?(j=M,M=null):j=M.sibling;var C=d(m,M,g[R],v);if(C===null){M===null&&(M=j);break}e&&M&&C.alternate===null&&t(m,M),h=r(C,h,R),T===null?w=C:T.sibling=C,T=C,M=j}if(R===g.length)return n(m,M),pe&&Yn(m,R),w;if(M===null){for(;R<g.length;R++)M=p(m,g[R],v),M!==null&&(h=r(M,h,R),T===null?w=M:T.sibling=M,T=M);return pe&&Yn(m,R),w}for(M=a(M);R<g.length;R++)j=f(M,m,R,g[R],v),j!==null&&(e&&(C=j.alternate,C!==null&&M.delete(C.key===null?R:C.key)),h=r(j,h,R),T===null?w=j:T.sibling=j,T=j);return e&&M.forEach(function(X){return t(m,X)}),pe&&Yn(m,R),w}function y(m,h,g,v){if(g==null)throw Error(E(151));for(var w=null,T=null,M=h,R=h=0,j=null,C=g.next();M!==null&&!C.done;R++,C=g.next()){M.index>R?(j=M,M=null):j=M.sibling;var X=d(m,M,C.value,v);if(X===null){M===null&&(M=j);break}e&&M&&X.alternate===null&&t(m,M),h=r(X,h,R),T===null?w=X:T.sibling=X,T=X,M=j}if(C.done)return n(m,M),pe&&Yn(m,R),w;if(M===null){for(;!C.done;R++,C=g.next())C=p(m,C.value,v),C!==null&&(h=r(C,h,R),T===null?w=C:T.sibling=C,T=C);return pe&&Yn(m,R),w}for(M=a(M);!C.done;R++,C=g.next())C=f(M,m,R,C.value,v),C!==null&&(e&&(j=C.alternate,j!==null&&M.delete(j.key===null?R:j.key)),h=r(C,h,R),T===null?w=C:T.sibling=C,T=C);return e&&M.forEach(function(Y){return t(m,Y)}),pe&&Yn(m,R),w}function A(m,h,g,v){if(typeof g=="object"&&g!==null&&g.type===Ti&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Go:e:{for(var w=g.key;h!==null;){if(h.key===w){if(w=g.type,w===Ti){if(h.tag===7){n(m,h.sibling),v=i(h,g.props.children),oa(v,g),v.return=m,m=v;break e}}else if(h.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===ca&&qa(w)===h.type){n(m,h.sibling),v=i(h,g.props),oa(v,g),v.return=m,m=v;break e}n(m,h);break}else t(m,h);h=h.sibling}g.type===Ti?(v=Fa(g.props.children,m.mode,v,g.key),oa(v,g),v.return=m,m=v):(v=gl(g.type,g.key,g.props,null,m.mode,v),oa(v,g),v.return=m,m=v)}return o(m);case Or:e:{for(w=g.key;h!==null;){if(h.key===w)if(h.tag===4&&h.stateNode.containerInfo===g.containerInfo&&h.stateNode.implementation===g.implementation){n(m,h.sibling),v=i(h,g.children||[]),v.return=m,m=v;break e}else{n(m,h);break}else t(m,h);h=h.sibling}v=bc(g,m.mode,v),v.return=m,m=v}return o(m);case ca:return g=qa(g),A(m,h,g,v)}if(_r(g))return x(m,h,g,v);if(Nr(g)){if(w=Nr(g),typeof w!="function")throw Error(E(150));return g=w.call(g),y(m,h,g,v)}if(typeof g.then=="function")return A(m,h,$o(g),v);if(g.$$typeof===En)return A(m,h,Jo(m,g),v);el(m,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,h!==null&&h.tag===6?(n(m,h.sibling),v=i(h,g),v.return=m,m=v):(n(m,h),v=vc(g,m.mode,v),v.return=m,m=v),o(m)):n(m,h)}return function(m,h,g,v){try{ao=0;var w=A(m,h,g,v);return Vi=null,w}catch(M){if(M===sr||M===fs)throw M;var T=Lt(29,M,null,m.mode);return T.lanes=v,T.return=m,T}finally{}}}var ni=Xg(!0),Fg=Xg(!1),ua=!1;function dd(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ru(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ya(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wa(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Ce&2)!==0){var i=a.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),a.pending=t,t=Bl(e),Ig(e,null,n),t}return ds(e,a,t,n),Bl(e)}function jr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,dg(e,n)}}function yc(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?i=r=o:r=r.next=o,n=n.next}while(n!==null);r===null?i=r=t:r=r.next=t}else i=r=t;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ou=!1;function qr(){if(ou){var e=Pi;if(e!==null)throw e}}function Gr(e,t,n,a){ou=!1;var i=e.updateQueue;ua=!1;var r=i.firstBaseUpdate,o=i.lastBaseUpdate,l=i.shared.pending;if(l!==null){i.shared.pending=null;var s=l,u=s.next;s.next=null,o===null?r=u:o.next=u,o=s;var c=e.alternate;c!==null&&(c=c.updateQueue,l=c.lastBaseUpdate,l!==o&&(l===null?c.firstBaseUpdate=u:l.next=u,c.lastBaseUpdate=s))}if(r!==null){var p=i.baseState;o=0,c=u=s=null,l=r;do{var d=l.lane&-536870913,f=d!==l.lane;if(f?(ve&d)===d:(a&d)===d){d!==0&&d===ti&&(ou=!0),c!==null&&(c=c.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var x=e,y=l;d=t;var A=n;switch(y.tag){case 1:if(x=y.payload,typeof x=="function"){p=x.call(A,p,d);break e}p=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=y.payload,d=typeof x=="function"?x.call(A,p,d):x,d==null)break e;p=Pe({},p,d);break e;case 2:ua=!0}}d=l.callback,d!==null&&(e.flags|=64,f&&(e.flags|=8192),f=i.callbacks,f===null?i.callbacks=[d]:f.push(d))}else f={lane:d,tag:l.tag,payload:l.payload,callback:l.callback,next:null},c===null?(u=c=f,s=p):c=c.next=f,o|=d;if(l=l.next,l===null){if(l=i.shared.pending,l===null)break;f=l,l=f.next,f.next=null,i.lastBaseUpdate=f,i.shared.pending=null}}while(!0);c===null&&(s=p),i.baseState=s,i.firstBaseUpdate=u,i.lastBaseUpdate=c,r===null&&(i.shared.lanes=0),za|=o,e.lanes=o,e.memoizedState=p}}function Kg(e,t){if(typeof e!="function")throw Error(E(191,e));e.call(t)}function Zg(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Kg(n[e],t)}var Ra=Ln(null),Vl=Ln(0);function Xf(e,t){e=ea,Qe(Vl,e),Qe(Ra,t),ea=e|t.baseLanes}function lu(){Qe(Vl,ea),Qe(Ra,Ra.current)}function pd(){ea=Vl.current,bt(Ra),bt(Vl)}var wt=Ln(null),Ct=null;function ka(e){var t=e.alternate;Qe(xt,xt.current&1),Qe(wt,e),Ct===null&&(t===null||Ra.current!==null||t.memoizedState!==null)&&(Ct=e)}function su(e){Qe(xt,xt.current),Qe(wt,e),Ct===null&&(Ct=e)}function Wg(e){e.tag===22?(Qe(xt,xt.current),Qe(wt,e),Ct===null&&(Ct=e)):Sa()}function Sa(){Qe(xt,xt.current),Qe(wt,wt.current)}function qt(e){bt(wt),Ct===e&&(Ct=null),bt(xt)}var xt=Ln(0);function io(e,t){Qe(wt,wt.current),Qe(xt,t)}function fd(e){bt(xt),bt(wt),Ct===e&&(Ct=null)}function jl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||ju(n)||Pd(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Wn=0,se=null,Be=null,at=null,ql=!1,ji=!1,ai=!1,Gl=0,ro=0,qi=null,cy=0;function We(){throw Error(E(321))}function hd(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Zt(e[n],t[n]))return!1;return!0}function gd(e,t,n,a,i,r){return Wn=r,se=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,re.H=e===null||e.memoizedState===null?Em:Mm,ai=!1,r=n(a,i),ai=!1,ji&&(r=$g(t,n,a,i)),Jg(e),r}function Jg(e){re.H=Yl;var t=Be!==null&&Be.next!==null;if(Wn=0,at=Be=se=null,ql=!1,ro=0,qi=null,t)throw Error(E(300));e===null||rt||(e=e.dependencies,e!==null&&Il(e)&&(rt=!0))}function $g(e,t,n,a){se=e;var i=0;do{if(ji&&(qi=null),ro=0,ji=!1,25<=i)throw Error(E(301));if(i+=1,at=Be=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}re.H=vy,r=t(n,a)}while(ji);return r}function uy(){var e=re.H,t=e.useState()[0];return t=typeof t.then=="function"?wo(t):t,e=e.useState()[0],(Be!==null?Be.memoizedState:null)!==e&&(se.flags|=1024),t}function md(){var e=Gl!==0;return Gl=0,e}function vd(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function bd(e){if(ql){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}ql=!1}Wn=0,at=Be=se=null,ji=!1,ro=Gl=0,qi=null}function Rt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return at===null?se.memoizedState=at=e:at=at.next=e,at}function tt(){if(Be===null){var e=se.alternate;e=e!==null?e.memoizedState:null}else e=Be.next;var t=at===null?se.memoizedState:at.next;if(t!==null)at=t,Be=e;else{if(e===null)throw se.alternate===null?Error(E(467)):Error(E(310));Be=e,e={memoizedState:Be.memoizedState,baseState:Be.baseState,baseQueue:Be.baseQueue,queue:Be.queue,next:null},at===null?se.memoizedState=at=e:at=at.next=e}return at}function hs(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function wo(e){var t=ro;return ro+=1,qi===null&&(qi=[]),e=Qg(qi,e,t),t=se,(at===null?t.memoizedState:at.next)===null&&(t=t.alternate,re.H=t===null||t.memoizedState===null?Em:Mm),e}function gs(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return wo(e);if(e.$$typeof===Y0)return;if(e.$$typeof===En)return vt(e)}throw Error(E(438,String(e)))}function xd(e){var t=null,n=se.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=se.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=hs(),se.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=G0;return t.index++,n}function Jn(e,t){return typeof t=="function"?t(e):t}function bl(e){var t=tt();return yd(t,Be,e)}function yd(e,t,n){var a=e.queue;if(a===null)throw Error(E(311));a.lastRenderedReducer=n;var i=e.baseQueue,r=a.pending;if(r!==null){if(i!==null){var o=i.next;i.next=r.next,r.next=o}t.baseQueue=i=r,a.pending=null}if(r=e.baseState,i===null)e.memoizedState=r;else{t=i.next;var l=o=null,s=null,u=t,c=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(ve&p)===p:(Wn&p)===p){var d=u.revertLane;if(d===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===ti&&(c=!0);else if((Wn&d)===d){u=u.next,d===ti&&(c=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=p,o=r):s=s.next=p,se.lanes|=d,za|=d;p=u.action,ai&&n(r,p),r=u.hasEagerState?u.eagerState:n(r,p)}else d={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=d,o=r):s=s.next=d,se.lanes|=p,za|=p;u=u.next}while(u!==null&&u!==t);if(s===null?o=r:s.next=l,!Zt(r,e.memoizedState)&&(rt=!0,c&&(n=Pi,n!==null)))throw n;e.memoizedState=r,e.baseState=o,e.baseQueue=s,a.lastRenderedState=r}return i===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function wc(e){var t=tt(),n=t.queue;if(n===null)throw Error(E(311));n.lastRenderedReducer=e;var a=n.dispatch,i=n.pending,r=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do r=e(r,o.action),o=o.next;while(o!==i);Zt(r,t.memoizedState)||(rt=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),n.lastRenderedState=r}return[r,a]}function em(e,t,n){var a=se,i=tt(),r=pe;if(r){if(n===void 0)throw Error(E(407));n=n()}else n=t();var o=!Zt((Be||i).memoizedState,n);if(o&&(i.memoizedState=n,rt=!0),i=i.queue,wd(am.bind(null,a,i,e),[e]),e=i.getSnapshot!==t||o||at!==null&&(at.memoizedState.tag&1)!==0,Zi(e?9:8,{destroy:void 0},nm.bind(null,a,i,n,t),null),e){if(a.flags|=2048,Ie===null)throw Error(E(349));r||(Wn&127)!==0||tm(a,t,n)}return n}function tm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=se.updateQueue,t===null?(t=hs(),se.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function nm(e,t,n,a){t.value=n,t.getSnapshot=a,im(t)&&rm(e)}function am(e,t,n){return n(function(){im(t)&&rm(e)})}function im(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Zt(e,n)}catch{return!0}}function rm(e){var t=ci(e,2);t!==null&&Bt(t,e,2)}function cu(e){var t=Rt();if(typeof e=="function"){var n=e;if(e=n(),ai){pa(!0);try{n()}finally{pa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jn,lastRenderedState:e},t}function om(e,t,n,a){return e.baseState=n,yd(e,Be,typeof a=="function"?a:Jn)}function dy(e,t,n,a,i){if(vs(e))throw Error(E(485));if(e=t.action,e!==null){var r={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){r.listeners.push(o)}};re.T!==null?n(!0):r.isTransition=!1,a(r),n=t.pending,n===null?(r.next=t.pending=r,lm(t,r)):(r.next=n.next,t.pending=n.next=r)}}function lm(e,t){var n=t.action,a=t.payload,i=e.state;if(t.isTransition){var r=re.T,o={};o.types=r!==null?r.types:null,re.T=o;try{var l=n(i,a),s=re.S;s!==null&&s(o,l),Ff(e,t,l)}catch(u){uu(e,t,u)}finally{r!==null&&o.types!==null&&(r.types=o.types),re.T=r}}else try{r=n(i,a),Ff(e,t,r)}catch(u){uu(e,t,u)}}function Ff(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){Kf(e,t,a)},function(a){return uu(e,t,a)}):Kf(e,t,n)}function Kf(e,t,n){t.status="fulfilled",t.value=n,sm(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,lm(e,n)))}function uu(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,sm(t),t=t.next;while(t!==a)}e.action=null}function sm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function cm(e,t){return t}function Zf(e,t){if(pe){var n=Ie.formState;if(n!==null){e:{var a=se;if(pe){if(Ye){t:{for(var i=Ye,r=on;i.nodeType!==8;){if(!r){i=null;break t}if(i=ln(i.nextSibling),i===null){i=null;break t}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){Ye=ln(i.nextSibling),a=i.data==="F!";break e}}Ma(a)}a=!1}a&&(t=n[0])}}return n=Rt(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:cm,lastRenderedState:t},n.queue=a,n=Cm.bind(null,se,a),a.dispatch=n,a=cu(!1),r=Cd.bind(null,se,!1,a.queue),a=Rt(),i={state:t,dispatch:null,action:e,pending:null},a.queue=i,n=dy.bind(null,se,i,r,n),i.dispatch=n,a.memoizedState=e,[t,n,!1]}function Wf(e){var t=tt();return um(t,Be,e)}function um(e,t,n){if(t=yd(e,t,cm)[0],e=bl(Jn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=wo(t)}catch(o){throw o===sr?fs:o}else a=t;t=tt();var i=t.queue,r=i.dispatch;return n!==t.memoizedState&&(se.flags|=2048,Zi(9,{destroy:void 0},py.bind(null,i,n),null)),[a,r,e]}function py(e,t){e.action=t}function Jf(e){var t=tt(),n=Be;if(n!==null)return um(t,n,e);tt(),t=t.memoizedState,n=tt();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function Zi(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=se.updateQueue,t===null&&(t=hs(),se.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function dm(){return tt().memoizedState}function xl(e,t,n,a){var i=Rt();se.flags|=e,i.memoizedState=Zi(1|t,{destroy:void 0},n,a===void 0?null:a)}function ms(e,t,n,a){var i=tt();a=a===void 0?null:a;var r=i.memoizedState.inst;Be!==null&&a!==null&&hd(a,Be.memoizedState.deps)?i.memoizedState=Zi(t,r,n,a):(se.flags|=e,i.memoizedState=Zi(1|t,r,n,a))}function $f(e,t){xl(8390656,8,e,t)}function wd(e,t){ms(2048,8,e,t)}function fy(e){se.flags|=4;var t=se.updateQueue;if(t===null)t=hs(),se.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function pm(e){var t=tt().memoizedState;return fy({ref:t,nextImpl:e}),function(){if((Ce&2)!==0)throw Error(E(440));return t.impl.apply(void 0,arguments)}}function fm(e,t){return ms(4,2,e,t)}function hm(e,t){return ms(4,4,e,t)}function gm(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function mm(e,t,n){n=n!=null?n.concat([e]):null,ms(4,4,gm.bind(null,t,e),n)}function kd(){}function vm(e,t){var n=tt();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&hd(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function bm(e,t){var n=tt();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&hd(t,a[1]))return a[0];if(a=e(),ai){pa(!0);try{e()}finally{pa(!1)}}return n.memoizedState=[a,t],a}function Sd(e,t,n){return n===void 0||(Wn&1073741824)!==0&&(ve&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=uv(),se.lanes|=e,za|=e,n)}function xm(e,t,n,a){return Zt(n,t)?n:Ra.current!==null?(e=Sd(e,n,a),Zt(e,t)||(rt=!0),e):(Wn&106)===0||(Wn&1073741824)!==0&&(ve&261930)===0?(rt=!0,e.memoizedState=n):(e=uv(),se.lanes|=e,za|=e,t)}function ym(e,t,n,a,i){var r=Te.p;Te.p=r!==0&&8>r?r:8;var o=re.T,l={};l.types=o!==null?o.types:null,re.T=l,Cd(e,!1,t,n);try{var s=i(),u=re.S;if(u!==null&&u(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=sy(s,a);Yr(e,t,c,Kt(e))}else Yr(e,t,a,Kt(e))}catch(p){Yr(e,t,{then:function(){},status:"rejected",reason:p},Kt())}finally{Te.p=r,o!==null&&l.types!==null&&(o.types=l.types),re.T=o}}function hy(){}function du(e,t,n,a){if(e.tag!==5)throw Error(E(476));var i=wm(e).queue;ym(e,i,t,Xa,n===null?hy:function(){return km(e),n(a)})}function wm(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Xa,baseState:Xa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jn,lastRenderedState:Xa},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function km(e){var t=wm(e);t.next===null&&(t=e.alternate.memoizedState),Yr(e,t.next.queue,{},Kt())}function Ad(){return vt(ar)}function Sm(){return tt().memoizedState}function Am(){return tt().memoizedState}function gy(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Kt();e=ya(n);var a=wa(t,e,n);a!==null&&(Bt(a,t,n),jr(a,t,n)),t={cache:sd()},e.payload=t;return}t=t.return}}function my(e,t,n){var a=Kt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},vs(e)?Tm(t,n):(n=rd(e,t,n,a),n!==null&&(Bt(n,e,a),Nm(n,t,a)))}function Cm(e,t,n){var a=Kt();Yr(e,t,n,a)}function Yr(e,t,n,a){var i={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(vs(e))Tm(t,i);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var o=t.lastRenderedState,l=r(o,n);if(i.hasEagerState=!0,i.eagerState=l,Zt(l,o))return ds(e,t,i,0),Ie===null&&us(),!1}catch{}finally{}if(n=rd(e,t,i,a),n!==null)return Bt(n,e,a),Nm(n,t,a),!0}return!1}function Cd(e,t,n,a){if(a={lane:2,revertLane:Bd(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},vs(e)){if(t)throw Error(E(479))}else t=rd(e,n,a,2),t!==null&&Bt(t,e,2)}function vs(e){var t=e.alternate;return e===se||t!==null&&t===se}function Tm(e,t){ji=ql=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Nm(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,dg(e,n)}}var Yl={readContext:vt,use:gs,useCallback:We,useContext:We,useEffect:We,useImperativeHandle:We,useLayoutEffect:We,useInsertionEffect:We,useMemo:We,useReducer:We,useRef:We,useState:We,useDebugValue:We,useDeferredValue:We,useTransition:We,useSyncExternalStore:We,useId:We,useHostTransitionStatus:We,useFormState:We,useActionState:We,useOptimistic:We,useMemoCache:We,useCacheRefresh:We,useEffectEvent:We},Em={readContext:vt,use:gs,useCallback:function(e,t){return Rt().memoizedState=[e,t===void 0?null:t],e},useContext:vt,useEffect:$f,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,xl(4194308,4,gm.bind(null,t,e),n)},useLayoutEffect:function(e,t){return xl(4194308,4,e,t)},useInsertionEffect:function(e,t){xl(4,2,e,t)},useMemo:function(e,t){var n=Rt();t=t===void 0?null:t;var a=e();if(ai){pa(!0);try{e()}finally{pa(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=Rt();if(n!==void 0){var i=n(t);if(ai){pa(!0);try{n(t)}finally{pa(!1)}}}else i=t;return a.memoizedState=a.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},a.queue=e,e=e.dispatch=my.bind(null,se,e),[a.memoizedState,e]},useRef:function(e){var t=Rt();return e={current:e},t.memoizedState=e},useState:function(e){e=cu(e);var t=e.queue,n=Cm.bind(null,se,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:kd,useDeferredValue:function(e,t){var n=Rt();return Sd(n,e,t)},useTransition:function(){var e=cu(!1);return e=ym.bind(null,se,e.queue,!0,!1),Rt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=se,i=Rt();if(pe){if(n===void 0)throw Error(E(407));n=n()}else{if(n=t(),Ie===null)throw Error(E(349));(ve&127)!==0||tm(a,t,n)}i.memoizedState=n;var r={value:n,getSnapshot:t};return i.queue=r,$f(am.bind(null,a,r,e),[e]),a.flags|=2048,Zi(9,{destroy:void 0},nm.bind(null,a,r,n,t),null),n},useId:function(){var e=Rt(),t=Ie.identifierPrefix;if(pe){var n=Dn,a=Rn;n=(a&~(1<<32-Ft(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Gl++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=cy++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Ad,useFormState:Zf,useActionState:Zf,useOptimistic:function(e){var t=Rt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Cd.bind(null,se,!0,n),n.dispatch=t,[e,t]},useMemoCache:xd,useCacheRefresh:function(){return Rt().memoizedState=gy.bind(null,se)},useEffectEvent:function(e){var t=Rt(),n={impl:e};return t.memoizedState=n,function(){if((Ce&2)!==0)throw Error(E(440));return n.impl.apply(void 0,arguments)}}},Mm={readContext:vt,use:gs,useCallback:vm,useContext:vt,useEffect:wd,useImperativeHandle:mm,useInsertionEffect:fm,useLayoutEffect:hm,useMemo:bm,useReducer:bl,useRef:dm,useState:function(){return bl(Jn)},useDebugValue:kd,useDeferredValue:function(e,t){var n=tt();return xm(n,Be.memoizedState,e,t)},useTransition:function(){var e=bl(Jn)[0],t=tt().memoizedState;return[typeof e=="boolean"?e:wo(e),t]},useSyncExternalStore:em,useId:Sm,useHostTransitionStatus:Ad,useFormState:Wf,useActionState:Wf,useOptimistic:function(e,t){var n=tt();return om(n,Be,e,t)},useMemoCache:xd,useCacheRefresh:Am,useEffectEvent:pm},vy={readContext:vt,use:gs,useCallback:vm,useContext:vt,useEffect:wd,useImperativeHandle:mm,useInsertionEffect:fm,useLayoutEffect:hm,useMemo:bm,useReducer:wc,useRef:dm,useState:function(){return wc(Jn)},useDebugValue:kd,useDeferredValue:function(e,t){var n=tt();return Be===null?Sd(n,e,t):xm(n,Be.memoizedState,e,t)},useTransition:function(){var e=wc(Jn)[0],t=tt().memoizedState;return[typeof e=="boolean"?e:wo(e),t]},useSyncExternalStore:em,useId:Sm,useHostTransitionStatus:Ad,useFormState:Jf,useActionState:Jf,useOptimistic:function(e,t){var n=tt();return Be!==null?om(n,Be,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:xd,useCacheRefresh:Am,useEffectEvent:pm};function kc(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:Pe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var pu={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Kt(),i=ya(a);i.payload=t,n!=null&&(i.callback=n),t=wa(e,i,a),t!==null&&(Bt(t,e,a),jr(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Kt(),i=ya(a);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=wa(e,i,a),t!==null&&(Bt(t,e,a),jr(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Kt(),a=ya(n);a.tag=2,t!=null&&(a.callback=t),t=wa(e,a,n),t!==null&&(Bt(t,e,n),jr(t,e,n))}};function eh(e,t,n,a,i,r,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,r,o):t.prototype&&t.prototype.isPureReactComponent?!eo(n,a)||!eo(i,r):!0}function th(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&pu.enqueueReplaceState(t,t.state,null)}function ii(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=Pe({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}function Rm(e){Ll(e)}function Dm(e){console.error(e)}function zm(e){Ll(e)}function Ql(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function nh(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function fu(e,t,n){return n=ya(n),n.tag=3,n.payload={element:null},n.callback=function(){Ql(e,t)},n}function Om(e){return e=ya(e),e.tag=3,e}function _m(e,t,n,a){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=a.value;e.payload=function(){return i(r)},e.callback=function(){nh(t,n,a)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){nh(t,n,a),typeof i!="function"&&(Aa===null?Aa=new Set([this]):Aa.add(this));var l=a.stack;this.componentDidCatch(a.value,{componentStack:l!==null?l:""})})}function by(e,t,n,a,i){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&$a(t,n,i,!0),n=wt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ct===null?es():n.alternate===null&&Je===0&&(Je=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===Pl?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Mc(e,a,i)),!1;case 22:return n.flags|=65536,a===Pl?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Mc(e,a,i)),!1}throw Error(E(435,n.tag))}return Mc(e,a,i),es(),!1}if(pe)return t=wt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,a!==tu&&(e=Error(E(422),{cause:a}),no(rn(e,n)))):(a!==tu&&(t=Error(E(423),{cause:a}),no(rn(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,a=rn(a,n),i=fu(e.stateNode,a,i),yc(e,i),Je!==4&&(Je=2)),!1;var r=Error(E(520),{cause:a});if(r=rn(r,n),Kr===null?Kr=[r]:Kr.push(r),Je!==4&&(Je=2),t===null)return!0;a=rn(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=fu(n.stateNode,a,e),yc(n,e),!1;case 1:if(t=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Aa===null||!Aa.has(r))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Om(i),_m(i,e,n,a),yc(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Td=Error(E(461)),rt=!1;function ot(e,t,n,a){t.child=e===null?Fg(t,null,n,a):ni(t,e.child,n,a)}function ah(e,t,n,a,i){n=n.render;var r=t.ref;if("ref"in a){var o={};for(var l in a)l!=="ref"&&(o[l]=a[l])}else o=a;return ei(t),a=gd(e,t,n,o,r,i),l=md(),e!==null&&!rt?(vd(e,t,i),$n(e,t,i)):(pe&&l&&ps(t),t.flags|=1,ot(e,t,a,i),t.child)}function ih(e,t,n,a,i){if(e===null){var r=n.type;return typeof r=="function"&&!od(r)&&r.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=r,Lm(e,t,r,a,i)):(e=gl(n.type,null,a,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!Ed(e,i)){var o=r.memoizedProps;if(n=n.compare,n=n!==null?n:eo,n(o,a)&&e.ref===t.ref)return $n(e,t,i)}return t.flags|=1,e=Xn(r,a),e.ref=t.ref,e.return=t,t.child=e}function Lm(e,t,n,a,i){if(e!==null){var r=e.memoizedProps;if(eo(r,a)&&e.ref===t.ref)if(rt=!1,t.pendingProps=a=r,Ed(e,i))(e.flags&131072)!==0&&(rt=!0);else return t.lanes=e.lanes,$n(e,t,i)}return hu(e,t,n,a,i)}function Bm(e,t,n,a){var i=a.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|n:n,e!==null){for(a=t.child=e.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~r}else a=0,t.child=null;return rh(e,t,r,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&vl(t,r!==null?r.cachePool:null),r!==null?Xf(t,r):lu(),Wg(t);else return a=t.lanes=536870912,rh(e,t,r!==null?r.baseLanes|n:n,n,a)}else r!==null?(vl(t,r.cachePool),Xf(t,r),Sa(),t.memoizedState=null):(e!==null&&vl(t,null),lu(),Sa());return ot(e,t,i,n),t.child}function Qr(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function rh(e,t,n,a,i){var r=cd();return r=r===null?null:{parent:it._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&vl(t,null),lu(),Wg(t),e!==null&&$a(e,t,a,!0),t.childLanes=i,null}function yl(e,t){return t=bs({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function oh(e,t,n){return ni(t,e.child,null,n),e=yl(t,t.pendingProps),e.flags|=2,qt(t),t.memoizedState=null,e}function xy(e,t,n){var a=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(pe){if(a.mode==="hidden")return e=yl(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Qr(null,e);if(su(t),(e=Ye)?(e=Bv(e,on),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ea!==null?{id:Rn,overflow:Dn}:null,retryLane:536870912,hydrationErrors:null},n=Vg(e),n.return=t,t.child=n,ht=t,Ye=null)):e=null,e===null)throw Ma(t);return t.lanes=536870912,null}return yl(t,a)}var r=e.memoizedState;if(r!==null){var o=r.dehydrated;if(su(t),i)if(t.flags&256)t.flags&=-257,t=oh(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(E(558));else if(rt||$a(e,t,n,!1),i=(n&e.childLanes)!==0,rt||i){if(Ra.current===null){if(a=Ie,a!==null&&(o=pg(a,n),o!==0&&o!==r.retryLane))throw r.retryLane=o,ci(e,o),Bt(a,e,o),Td;es()}t=oh(e,t,n)}else e=r.treeContext,Ye=ln(o.nextSibling),ht=t,pe=!0,xa=null,on=!1,e!==null&&qg(t,e),t=yl(t,a),t.flags|=134221824;return t}return e=Xn(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function ki(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(E(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function hu(e,t,n,a,i){return ei(t),n=gd(e,t,n,a,void 0,i),a=md(),e!==null&&!rt?(vd(e,t,i),$n(e,t,i)):(pe&&a&&ps(t),t.flags|=1,ot(e,t,n,i),t.child)}function lh(e,t,n,a,i,r){return ei(t),t.updateQueue=null,n=$g(t,a,n,i),Jg(e),a=md(),e!==null&&!rt?(vd(e,t,r),$n(e,t,r)):(pe&&a&&ps(t),t.flags|=1,ot(e,t,n,r),t.child)}function sh(e,t,n,a,i){if(ei(t),t.stateNode===null){var r=Oi,o=n.contextType;typeof o=="object"&&o!==null&&(r=vt(o)),r=new n(a,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=pu,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=a,r.state=t.memoizedState,r.refs={},dd(t),o=n.contextType,r.context=typeof o=="object"&&o!==null?vt(o):Oi,r.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o=="function"&&(kc(t,n,o,a),r.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(o=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),o!==r.state&&pu.enqueueReplaceState(r,r.state,null),Gr(t,a,r,i),qr(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){r=t.stateNode;var l=t.memoizedProps,s=ii(n,l);r.props=s;var u=r.context,c=n.contextType;o=Oi,typeof c=="object"&&c!==null&&(o=vt(c));var p=n.getDerivedStateFromProps;c=typeof p=="function"||typeof r.getSnapshotBeforeUpdate=="function",l=t.pendingProps!==l,c||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(l||u!==o)&&th(t,r,a,o),ua=!1;var d=t.memoizedState;r.state=d,Gr(t,a,r,i),qr(),u=t.memoizedState,l||d!==u||ua?(typeof p=="function"&&(kc(t,n,p,a),u=t.memoizedState),(s=ua||eh(t,n,s,a,d,u,o))?(c||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=u),r.props=a,r.state=u,r.context=o,a=s):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{r=t.stateNode,ru(e,t),o=t.memoizedProps,c=ii(n,o),r.props=c,p=t.pendingProps,d=r.context,u=n.contextType,s=Oi,typeof u=="object"&&u!==null&&(s=vt(u)),l=n.getDerivedStateFromProps,(u=typeof l=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o!==p||d!==s)&&th(t,r,a,s),ua=!1,d=t.memoizedState,r.state=d,Gr(t,a,r,i),qr();var f=t.memoizedState;o!==p||d!==f||ua||e!==null&&e.dependencies!==null&&Il(e.dependencies)?(typeof l=="function"&&(kc(t,n,l,a),f=t.memoizedState),(c=ua||eh(t,n,c,a,d,f,s)||e!==null&&e.dependencies!==null&&Il(e.dependencies))?(u||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,f,s),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,f,s)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=f),r.props=a,r.state=f,r.context=s,a=c):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),a=!1)}return r=a,ki(e,t),a=(t.flags&128)!==0,r||a?(r=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&a?(t.child=ni(t,e.child,null,i),t.child=ni(t,null,n,i)):ot(e,t,n,i),t.memoizedState=r.state,e=t.child):e=$n(e,t,i),e}function ch(e,t,n,a){return Ja(),t.flags|=256,ot(e,t,n,a),t.child}var gu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function mu(e){return{baseLanes:e,cachePool:Yg()}}function vu(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Yt),e}function Hm(e,t,n){var a=t.pendingProps,i=!1,r=(t.flags&128)!==0,o;if((o=r)||(o=e!==null&&e.memoizedState===null?!1:(xt.current&2)!==0),o&&(i=!0,t.flags&=-129),o=(t.flags&32)!==0,t.flags&=-33,e===null){if(pe){if(i?ka(t):Sa(),(e=Ye)?(e=Bv(e,on),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ea!==null?{id:Rn,overflow:Dn}:null,retryLane:536870912,hydrationErrors:null},n=Vg(e),n.return=t,t.child=n,ht=t,Ye=null)):e=null,e===null)throw Ma(t);return Pd(e)?t.lanes=32:t.lanes=536870912,null}return r=a.children,a=a.fallback,i?(Sa(),i=t.mode,r=bs({mode:"hidden",children:r},i),a=Fa(a,i,n,null),r.return=t,a.return=t,r.sibling=a,t.child=r,a=t.child,a.memoizedState=mu(n),a.childLanes=vu(e,o,n),t.memoizedState=gu,Qr(null,a)):(ka(t),Nd(t,r))}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(s!==null)return yy(e,t,r,o,a,s,l,n)}return i?(Sa(),i=a.fallback,r=t.mode,l=e.child,s=l.sibling,a=Xn(l,{mode:"hidden",children:a.children}),a.subtreeFlags=l.subtreeFlags&1206910976,s!==null?i=Xn(s,i):(i=Fa(i,r,n,null),i.flags|=2),i.return=t,a.return=t,a.sibling=i,t.child=a,Qr(null,a),a=t.child,i=e.child.memoizedState,i===null?i=mu(n):(r=i.cachePool,r!==null?(l=it._currentValue,r=r.parent!==l?{parent:l,pool:l}:r):r=Yg(),i={baseLanes:i.baseLanes|n,cachePool:r}),a.memoizedState=i,a.childLanes=vu(e,o,n),t.memoizedState=gu,Qr(e.child,a)):(ka(t),n=e.child,e=n.sibling,n=Xn(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Nd(e,t){return t=bs({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function bs(e,t){return e=Lt(22,e,null,t),e.lanes=0,e}function tl(e,t,n){return ni(t,e.child,null,n),e=Nd(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function yy(e,t,n,a,i,r,o,l){if(n)return t.flags&256?(ka(t),t.flags&=-257,tl(e,t,l)):t.memoizedState!==null?(Sa(),t.child=e.child,t.flags|=128,null):(Sa(),r=i.fallback,o=t.mode,i=bs({mode:"visible",children:i.children},o),r=Fa(r,o,l,null),r.flags|=2,i.return=t,r.return=t,i.sibling=r,t.child=i,ni(t,e.child,null,l),i=t.child,i.memoizedState=mu(l),i.childLanes=vu(e,a,l),t.memoizedState=gu,Qr(null,i));if(ka(t),Pd(r)){if(a=r.nextSibling&&r.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(i=Error(E(419)),i.stack="",i.digest=a,no({value:i,source:null,stack:null})),tl(e,t,l)}if(rt||$a(e,t,l,!1),a=(l&e.childLanes)!==0,rt||a){if(Ra.current!==null)return tl(e,t,l);if(a=Ie,a!==null&&(i=pg(a,l),i!==0&&i!==o.retryLane))throw o.retryLane=i,ci(e,i),Bt(a,e,i),Td;return ju(r)||es(),tl(e,t,l)}return ju(r)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,Ye=ln(r.nextSibling),ht=t,pe=!0,xa=null,on=!1,e!==null&&qg(t,e),t=Nd(t,i.children),t.flags|=134221824,t)}function uh(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),ml(e.return,t,n)}function dh(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&jl(n)===null&&(t=e),e=e.sibling}return t}function nl(e,t,n,a,i,r){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i,treeForkCount:r}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=n,o.tailMode=i,o.treeForkCount=r)}function Sc(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function bu(e,t,n){var a=t.pendingProps,i=a.revealOrder,r=a.tail;a=a.children;var o=xt.current;if(t.flags&128)return io(t,o),null;var l=(o&2)!==0;if(l?(o=o&1|2,t.flags|=128):o&=1,io(t,o),i==="backwards"&&e!==null?(Sc(e),ot(e,t,a,n),Sc(e)):ot(e,t,a,n),a=pe?to:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&uh(e,n,t);else if(e.tag===19)uh(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":n=dh(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,Sc(t)),nl(t,!0,i,null,r,a);break;case"unstable_legacy-backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&jl(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}nl(t,!0,n,null,r,a);break;case"together":nl(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=dh(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),nl(t,!1,i,n,r,a)}return t.child}function ph(e,t,n){var a=t.pendingProps;return ha(t,t.type,a.value),ot(e,t,a.children,n),t.child}function $n(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),za|=t.lanes,(n&t.childLanes)===0)if(e!==null){if($a(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(E(153));if(t.child!==null){for(e=t.child,n=Xn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Xn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ed(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Il(e)))}function wy(e,t,n){switch(t.tag){case 3:Dl(t,t.stateNode.containerInfo),ha(t,it,e.memoizedState.cache),Ja();break;case 27:case 5:Yc(t);break;case 4:Dl(t,t.stateNode.containerInfo);break;case 10:ha(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,su(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return ka(t),t.flags|=128,null;a=$a(e,t,n,!1);var i=t.child.childLanes;return a||(n&i)!==0?Hm(e,t,n):(ka(t),e=$n(e,t,n),e!==null?e.sibling:null)}ka(t);break;case 19:if(t.flags&128)return bu(e,t,n);if(i=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||($a(e,t,n,!1),a=(n&t.childLanes)!==0),i){if(a)return bu(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),io(t,xt.current),a)break;return null;case 22:return t.lanes=0,Bm(e,t,n,t.pendingProps);case 24:ha(t,it,e.memoizedState.cache)}return $n(e,t,n)}function Um(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)rt=!0;else{if(!Ed(e,n)&&(t.flags&128)===0)return rt=!1,wy(e,t,n);rt=(e.flags&131072)!==0}else rt=!1,pe&&(t.flags&1048576)!==0&&jg(t,to,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=qa(t.elementType),t.type=e,typeof e=="function")od(e)?(a=ii(e,a),t.tag=1,t=sh(null,t,e,a,n)):(t.tag=0,t=hu(null,t,e,a,n));else{if(e!=null){var i=e.$$typeof;if(i===Xu){t.tag=11,t=ah(null,t,e,a,n);break e}else if(i===Fu){t.tag=14,t=ih(null,t,e,a,n);break e}else if(i===En){t.tag=10,t.type=e,t=ph(null,t,n);break e}}throw t=qc(e)||e,Error(E(306,t,""))}}return t;case 0:return hu(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,i=ii(a,t.pendingProps),sh(e,t,a,i,n);case 3:e:{if(Dl(t,t.stateNode.containerInfo),e===null)throw Error(E(387));a=t.pendingProps;var r=t.memoizedState;i=r.element,ru(e,t),Gr(t,a,null,n);var o=t.memoizedState;if(a=o.cache,ha(t,it,a),a!==r.cache&&au(t,[it],n,!0),qr(),a=o.element,r.isDehydrated)if(r={element:a,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=ch(e,t,a,n);break e}else if(a!==i){i=rn(Error(E(424)),t),no(i),t=ch(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ye=ln(e.firstChild),ht=t,pe=!0,xa=null,on=!0,n=Fg(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Ja(),a===i){t=$n(e,t,n);break e}ot(e,t,a,n)}t=t.child}return t;case 26:return ki(e,t),e===null?(n=Ih(t.type,null,t.pendingProps,null))?t.memoizedState=n:pe||(t.stateNode=Nv(t.type,t.pendingProps,ba.current,t)):t.memoizedState=Ih(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Yc(t),e===null&&pe&&(a=t.stateNode=Hv(t.type,t.pendingProps,ba.current),ht=t,on=!0,i=Ye,_a(t.type)?(qu=i,Ye=ln(a.firstChild)):Ye=i),ot(e,t,t.pendingProps.children,n),ki(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&pe&&((i=a=Ye)&&(a=f1(a,t.type,t.pendingProps,on),a!==null?(t.stateNode=a,ht=t,Ye=ln(a.firstChild),on=!1,i=!0):i=!1),i||Ma(t)),Yc(t),i=t.type,r=t.pendingProps,o=e!==null?e.memoizedProps:null,a=r.children,Iu(i,r)?a=null:o!==null&&Iu(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=gd(e,t,uy,null,null,n),ar._currentValue=i),ki(e,t),ot(e,t,a,n),t.child;case 6:return e===null&&pe&&((e=n=Ye)&&(n=h1(n,t.pendingProps,on),n!==null?(t.stateNode=n,ht=t,Ye=null,e=!0):e=!1),e||Ma(t)),null;case 13:return Hm(e,t,n);case 4:return Dl(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=ni(t,null,a,n):ot(e,t,a,n),t.child;case 11:return ah(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,ki(e,t),ot(e,t,a,n),t.child;case 8:return ot(e,t,t.pendingProps.children,n),t.child;case 12:return ot(e,t,t.pendingProps.children,n),t.child;case 10:return ph(e,t,n);case 9:return i=t.type._context,a=t.pendingProps.children,ei(t),i=vt(i),a=a(i),t.flags|=1,ot(e,t,a,n),t.child;case 14:return ih(e,t,t.type,t.pendingProps,n);case 15:return Lm(e,t,t.type,t.pendingProps,n);case 19:return bu(e,t,n);case 31:return xy(e,t,n);case 22:return Bm(e,t,n,t.pendingProps);case 24:return ei(t),a=vt(it),e===null?(i=cd(),i===null&&(i=Ie,r=sd(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=n),i=r),t.memoizedState={parent:a,cache:i},dd(t),ha(t,it,i)):((e.lanes&n)!==0&&(ru(e,t),Gr(t,null,null,n),qr()),i=e.memoizedState,r=t.memoizedState,i.parent!==a?(i={parent:a,cache:a},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),ha(t,it,a)):(a=r.cache,ha(t,it,a),a!==i.cache&&au(t,[it],n,!0))),ot(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:pe&&ps(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:ki(e,t),ot(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(E(156,t.tag))}function Gn(e){e.flags|=4}function Ac(e,t,n,a,i){var r;if((r=(e.mode&32)!==0)&&(r=n===null?jh(t,a):jh(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),r){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(fv())e.flags|=8192;else throw Za=Pl,ud}else e.flags&=-16777217}function fh(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Vv(t))if(fv())e.flags|=8192;else throw Za=Pl,ud}function al(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?cg():536870912,e.lanes|=t,Wi|=t)}function Mr(e,t){if(!pe)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ge(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&1206910976,a|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function ky(e,t,n){var a=t.pendingProps;switch(ld(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ge(t),null;case 1:return Ge(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Fn(it),Xi(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(yi(t)?Gn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,xc())),Ge(t),null;case 26:var i=t.type,r=t.memoizedState;return e===null?(Gn(t),r!==null?(Ge(t),fh(t,r)):(Ge(t),Ac(t,i,null,a,n))):r?r!==e.memoizedState?(Gn(t),Ge(t),fh(t,r)):(Ge(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&Gn(t),Ge(t),Ac(t,i,e,a,n)),null;case 27:if(zl(t),n=ba.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Gn(t);else{if(!a){if(t.stateNode===null)throw Error(E(166));return Ge(t),t.subtreeFlags&=-33554433,null}e=zn.current,yi(t)?Pf(t,e):(e=Hv(i,a,n),t.stateNode=e,Gn(t))}return Ge(t),t.subtreeFlags&=-33554433,null;case 5:if(zl(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Gn(t);else{if(!a){if(t.stateNode===null)throw Error(E(166));return Ge(t),t.subtreeFlags&=-33554433,null}if(r=zn.current,yi(t))Pf(t,r);else{var o=so(ba.current);switch(r){case 1:r=o.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:r=o.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":r=o.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":r=o.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":r=o.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof a.is=="string"?o.createElement("select",{is:a.is}):o.createElement("select"),a.multiple?r.multiple=!0:a.size&&(r.size=a.size);break;default:r=typeof a.is=="string"?o.createElement(i,{is:a.is}):o.createElement(i)}}r[mt]=t,r[Ut]=a;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)r.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break e;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}t.stateNode=r;e:switch(yt(r,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Gn(t)}}return Ge(t),t.subtreeFlags&=-33554433,Ac(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Gn(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(E(166));if(e=ba.current,yi(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,i=ht,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}e[mt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Cv(e.nodeValue,n)),e||Ma(t,!0)}else e=so(e).createTextNode(a),e[mt]=t,t.stateNode=e}return Ge(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=yi(t),n!==null){if(e===null){if(!a)throw Error(E(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(557));e[mt]=t}else Ja(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ge(t),e=!1}else n=xc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(qt(t),t):(qt(t),null);if((t.flags&128)!==0)throw Error(E(558))}return Ge(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=yi(t),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(E(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(E(317));i[mt]=t}else Ja(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ge(t),i=!1}else i=xc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(qt(t),t):(qt(t),null)}return qt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==i&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),al(t,t.updateQueue),Ge(t),null);case 4:return Xi(),e===null&&Hd(t.stateNode.containerInfo),t.flags|=67108864,Ge(t),null;case 10:return Fn(t.type),Ge(t),null;case 19:if(fd(t),a=t.memoizedState,a===null)return Ge(t),null;if(i=(t.flags&128)!==0,r=a.rendering,r===null)if(i)Mr(a,!1);else{if(Je!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=jl(e),r!==null){for(t.flags|=128,Mr(a,!1),e=r.updateQueue,t.updateQueue=e,al(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Pg(n,e),n=n.sibling;return io(t,xt.current&1|2),pe&&Yn(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Qt()>Jl&&(t.flags|=128,i=!0,Mr(a,!1),t.lanes=4194304)}else{if(!i)if(e=jl(r),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,al(t,e),Mr(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!r.alternate&&!pe)return Ge(t),null}else 2*Qt()-a.renderingStartTime>Jl&&n!==536870912&&(t.flags|=128,i=!0,Mr(a,!1),t.lanes=4194304);a.isBackwards?(r.sibling=t.child,t.child=r):(e=a.last,e!==null?e.sibling=r:t.child=r,a.last=r)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Qt(),e.sibling=null,r=xt.current,r=i?r&1|2:r&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||pe?io(t,r):(n=r,Qe(wt,t),Qe(xt,n),Ct===null&&(Ct=t)),pe&&Yn(t,a.treeForkCount),e}return Ge(t),null;case 22:case 23:return qt(t),pd(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Ge(t),t.subtreeFlags&6&&(t.flags|=8192)):Ge(t),n=t.updateQueue,n!==null&&al(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&bt(Ka),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Fn(it),Ge(t),null;case 25:return null;case 30:return t.flags|=33554432,Ge(t),null}throw Error(E(156,t.tag))}function Sy(e,t){switch(ld(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Fn(it),Xi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return zl(t),null;case 31:if(t.memoizedState!==null){if(qt(t),t.alternate===null)throw Error(E(340));Ja()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(qt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(E(340));Ja()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return fd(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Xi(),null;case 10:return Fn(t.type),null;case 22:case 23:return qt(t),pd(),e!==null&&bt(Ka),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Fn(it),null;case 25:return null;default:return null}}function Im(e,t){switch(ld(t),t.tag){case 3:Fn(it),Xi();break;case 26:case 27:case 5:zl(t);break;case 4:Xi();break;case 31:t.memoizedState!==null&&qt(t);break;case 13:qt(t);break;case 19:fd(t);break;case 10:Fn(t.type);break;case 22:case 23:qt(t),pd(),e!==null&&bt(Ka);break;case 24:Fn(it)}}function ko(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){a=void 0;var r=n.create,o=n.inst;a=r(),o.destroy=a}n=n.next}while(n!==i)}}catch(l){_e(t,t.return,l)}}function Da(e,t,n){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var r=i.next;a=r;do{if((a.tag&e)===e){var o=a.inst,l=o.destroy;if(l!==void 0){o.destroy=void 0,i=t;var s=n,u=l;try{u()}catch(c){_e(i,s,c)}}}a=a.next}while(a!==r)}}catch(c){_e(t,t.return,c)}}function Pm(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Zg(t,n)}catch(a){_e(e,e.return,a)}}}function Vm(e,t,n){n.props=ii(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){_e(e,t,a)}}function Tn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var i=e.stateNode,r=Zn(e.memoizedProps,i);(i.ref===null||i.ref.name!==r)&&(i.ref=Dv(r)),a=i.ref;break;case 7:if(e.stateNode===null){var o=new Wt(e);Ht(e.child,!1,d1,o,void 0,void 0),e.stateNode=o}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(l){_e(e,t,l)}}function gt(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(i){_e(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){_e(e,t,i)}else n.current=null}function Xl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)Lv(e.stateNode,t[n])}function hh(e){for(var t=e.return;t!==null&&(Rd(t)&&Lv(e.stateNode,t.stateNode),!Md(t));)t=t.return}function Xr(e){for(var t=e.return;t!==null&&(Rd(t)&&p1(e.stateNode,t.stateNode),!Md(t));)t=t.return}function Md(e){return e.tag===5||e.tag===3||e.tag===27}function Rd(e){return e&&e.tag===7&&e.stateNode!==null}function xu(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){_e(e,e.return,i)}}function Cc(e,t,n){try{var a=e.stateNode;Xy(a,e.type,n,t),a[Ut]=t}catch(i){_e(e,e.return,i)}}function jm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&_a(e.type)||e.tag===4}function Tc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||jm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&_a(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function yu(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Mn)),Xl(e,a),we=!0;else if(i!==4&&(i===27&&(Xl(e,a),a=null,_a(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(yu(e,t,n,a),e=e.sibling;e!==null;)yu(e,t,n,a),e=e.sibling}function Fl(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Xl(e,a),we=!0;else if(i!==4&&(i===27&&(Xl(e,a),a=null,_a(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Fl(e,t,n,a),e=e.sibling;e!==null;)Fl(e,t,n,a),e=e.sibling}function qm(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);yt(t,a,n),t[mt]=e,t[Ut]=n}catch(r){_e(e,e.return,r)}}var Kl=!1,Gt=null;function gh(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Kl=!0)}var Nn=null;function mh(){var e=Nn;return Nn=null,e}var _t=0;function cr(e,t,n,a,i){return _t=0,Gm(e.child,t,n,a,i)}function Gm(e,t,n,a,i){for(var r=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(a!==null){var l=Pu(o);a.push(l),l.view&&(r=!0)}else r||Pu(o).view&&(r=!0);Kl=!0,Ev(o,_t===0?t:t+"_"+_t,n),_t++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Gm(e.child,t,n,a,i)&&(r=!0));e=e.sibling}return r}function _n(e,t){for(;e!==null;)e.tag===5?Mv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||_n(e.child,t)),e=e.sibling}function wl(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(wl(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(E(544));var n=t.name;t=na(t.default,t.share),t!=="none"&&(cr(e,n,t,null,!1)||_n(e.child,!1))}e=e.sibling}}function wu(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,i=Zn(a,n),r=na(a.default,n.paired?a.share:a.enter);r!=="none"?cr(e,i,r,null,!1)?(wl(e),n.paired||t||Ji(e,a.onEnter)):_n(e.child,!1):wl(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)wu(e,t),e=e.sibling;else wl(e)}function ku(e){if(Gt!==null&&Gt.size!==0){var t=Gt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var i=t.get(a);if(i!==void 0){var r=na(n.default,n.share);if(r!=="none"&&(cr(e,a,r,null,!1)?(r=e.stateNode,i.paired=r,r.paired=i,Ji(e,n.onShare)):_n(e.child,!1)),t.delete(a),t.size===0)break}}}ku(e)}e=e.sibling}}}function Su(e){if(e.tag===30){var t=e.memoizedProps,n=Zn(t,e.stateNode),a=Gt!==null?Gt.get(n):void 0,i=na(t.default,a!==void 0?t.share:t.exit);i!=="none"&&(cr(e,n,i,null,!1)?a!==void 0?(i=e.stateNode,a.paired=i,i.paired=a,Gt.delete(n),Ji(e,t.onShare)):Ji(e,t.onExit):_n(e.child,!1)),Gt!==null&&ku(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Su(e),e=e.sibling;else Gt!==null&&ku(e)}function Ym(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Zn(t,e.stateNode);t=na(t.default,t.update),e.flags&=-5,t!=="none"&&cr(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Ym(e);e=e.sibling}}function Au(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,_n(e.child,!1))}Au(e)}e=e.sibling}}function kl(e){if(e.tag===30)e.stateNode.paired=null,_n(e.child,!1),Au(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)kl(e),e=e.sibling;else Au(e)}function Qm(e){for(e=e.child;e!==null;)e.tag===30?_n(e.child,!1):(e.subtreeFlags&33554432)!==0&&Qm(e),e=e.sibling}function Dd(e,t,n,a,i,r,o){for(var l=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(r!==null&&_t<r.length){var u=r[_t],c=Pu(s);(u.view||c.view)&&(l=!0);var p;if(p=(e.flags&4)===0)if(c.clip)p=!0;else{p=u.rect;var d=c.rect;p=p.y!==d.y||p.x!==d.x||p.height!==d.height||p.width!==d.width}p&&(e.flags|=4),c.abs?c=!u.abs:(u=u.rect,c=c.rect,c=u.height!==c.height||u.width!==c.width),c&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Ev(s,_t===0?n:n+"_"+_t,i),l&&(e.flags&4)!==0||(Nn===null&&(Nn=[]),Nn.push(s,_t===0?a:a+"_"+_t,t.memoizedProps)),_t++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:Dd(e,t.child,n,a,i,r,o)&&(l=!0));t=t.sibling}return l}function Xm(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,i=Zn(n,a),r=na(n.default,n.update);if(t){a=a.clones;var o=a===null?null:a.map($y)}else o=e.memoizedState,e.memoizedState=null;a=e;var l=e.child;_t=0,i=Dd(a,l,i,i,r,o,!1),(e.flags&4)!==0&&i&&(t||Ji(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&Xm(e,t);e=e.sibling}}var dt=!1,Re=!1,Sn=!1,Nc=!1,vh=typeof WeakSet=="function"?WeakSet:Set,pt=null,An=!1,Hr=!1,Zl=!1,Cu=!1;function Ay(e,t,n){if(e=e.containerInfo,Hu=ir,e=zg(e),ad(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var r=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{a.nodeType,o.nodeType}catch{a=null;break e}var l=0,s=-1,u=-1,c=0,p=0,d=e,f=null;t:for(;;){for(var x;d!==a||r!==0&&d.nodeType!==3||(s=l+r),d!==o||i!==0&&d.nodeType!==3||(u=l+i),d.nodeType===3&&(l+=d.nodeValue.length),(x=d.firstChild)!==null;)f=d,d=x;for(;;){if(d===e)break t;if(f===a&&++c===r&&(s=l),f===o&&++p===i&&(u=l),(x=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=x}a=s===-1||u===-1?null:{start:s,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(Uu={focusedElem:e,selectionRange:a},ir=!1,n=(n&335544064)===n,pt=t,t=n?9270:1024;pt!==null;){if(e=pt,n&&(a=e.deletions,a!==null))for(r=0;r<a.length;r++)n&&Su(a[r]);if(e.alternate===null&&(e.flags&2)!==0)n&&gh(e),il(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&Su(a),il(n);continue}else if(a!==null&&a.memoizedState!==null){n&&gh(e),il(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,pt=a):(n&&Ym(e),il(n))}}Gt=null}function il(e){for(;pt!==null;){var t=pt,n=e,a=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&a!==null){n=void 0,i=a.memoizedProps,a=a.memoizedState;var r=t.stateNode;try{var o=ii(t.type,i);n=r.getSnapshotBeforeUpdate(o,a),r.__reactInternalSnapshotBeforeUpdate=n}catch(l){_e(t,t.return,l)}}break;case 3:if((i&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Vu(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Vu(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=Zn(a.memoizedProps,a.stateNode),i=t.memoizedProps,i=na(i.default,i.update),i!=="none"&&cr(a,n,i,a.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(E(163))}if(a=t.sibling,a!==null){a.return=t.return,pt=a;break}pt=t.return}}function Fm(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:Cn(e,n),a&4&&ko(5,n);break;case 1:if(Cn(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(o){_e(n,n.return,o)}else{var i=ii(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(o){_e(n,n.return,o)}}a&64&&Pm(n),a&512&&Tn(n,n.return);break;case 3:if(Cn(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Zg(e,t)}catch(o){_e(n,n.return,o)}}break;case 27:t===null&&a&4&&qm(n);case 26:case 5:Cn(e,n),t===null&&a&4&&xu(n),a&512&&Tn(n,n.return);break;case 12:Cn(e,n);break;case 31:Cn(e,n),a&4&&Jm(e,n);break;case 13:Cn(e,n),a&4&&$m(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=By.bind(null,n),g1(e,n))));break;case 22:if(a=n.memoizedState!==null||dt,!a){var r=t!==null&&t.memoizedState!==null||Re;t=dt,i=Re,dt=a,(Re=r)&&!i?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),dn(e,n,a)):Cn(e,n),dt=t,Re=i}break;case 30:Cn(e,n),a&512&&Tn(n,n.return);break;case 7:a&512&&Tn(n,n.return);default:Cn(e,n)}}function Tu(e,t){for(e=e.child;e!==null;)Km(e,t),e=e.sibling}function Km(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var i=e.stateNode,r=e.memoizedProps.style,o=r!=null&&r.hasOwnProperty("display")?r.display:null;i.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(s){_e(e,e.return,s)}Nu(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,we=!0}catch(s){_e(e,e.return,s)}break;case 18:try{var l=e.stateNode;t?Oh(l,!0):Oh(e.stateNode,!1)}catch(s){_e(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Tu(e,t);break;default:Tu(e,t)}}function Nu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:Km(n,a);break e;case 22:n.memoizedState===null&&Nu(n,a);break e;default:Nu(n,a)}}e=e.sibling}}function Zm(e){var t=e.alternate;t!==null&&(e.alternate=null,Zm(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&os(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Fe=null,zt=!1;function un(e,t,n){for(n=n.child;n!==null;)Wm(e,t,n),n=n.sibling}function Wm(e,t,n){if(Xt&&typeof Xt.onCommitFiberUnmount=="function")try{Xt.onCommitFiberUnmount(go,n)}catch{}switch(n.tag){case 26:Re||gt(n,t),un(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Re&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Re||gt(n,t),Xr(n);var a=Fe,i=zt;_a(n.type)&&(Fe=n.stateNode,zt=!1),un(e,t,n),Uv(n.stateNode,n.type,n.memoizedProps),Fe=a,zt=i;break;case 5:Re||gt(n,t),Xr(n);case 6:if(n.tag===6&&Xr(n),a=Fe,i=zt,Fe=null,un(e,t,n),Fe=a,zt=i,Fe!==null)if(zt)try{(Fe.nodeType===9?Fe.body:Fe.nodeName==="HTML"?Fe.ownerDocument.body:Fe).removeChild(n.stateNode),we=!0}catch(r){_e(n,t,r)}else try{Fe.removeChild(n.stateNode),we=!0}catch(r){_e(n,t,r)}break;case 18:Fe!==null&&(zt?(e=Fe,zh(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),rr(e)):zh(Fe,n.stateNode));break;case 4:a=Fe,i=zt,Fe=n.stateNode.containerInfo,zt=!0,un(e,t,n),Fe=a,zt=i;break;case 0:case 11:case 14:case 15:Da(2,n,t),Re||Da(4,n,t),un(e,t,n);break;case 1:Re||(gt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Vm(n,t,a)),un(e,t,n);break;case 21:un(e,t,n);break;case 22:Re=(a=Re)||n.memoizedState!==null,un(e,t,n),Re=a;break;case 30:gt(n,t),un(e,t,n);break;case 7:Re||gt(n,t),un(e,t,n);break;default:un(e,t,n)}}function Jm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{rr(e)}catch(n){_e(t,t.return,n)}}}function $m(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{rr(e)}catch(n){_e(t,t.return,n)}}function Cy(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new vh),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new vh),t;default:throw Error(E(435,e.tag))}}function rl(e,t){var n=Cy(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var i=Hy.bind(null,e,a);a.then(i,i)}})}function Et(e,t,n){var a=t.deletions;if(a!==null)for(var i=0;i<a.length;i++){var r=a[i],o=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 27:if(_a(s.type)){Fe=s.stateNode,zt=!1;break e}break;case 5:Fe=s.stateNode,zt=!1;break e;case 3:case 4:Fe=s.stateNode.containerInfo,zt=!0;break e}s=s.return}if(Fe===null)throw Error(E(160));Wm(o,l,r),Fe=null,zt=!1,o=r.alternate,o!==null&&(o.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ev(t,e,n),t=t.sibling}var pn=null;function ev(e,t,n){var a=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var r=0;r<a.length;r++){var o=a[r];o.ref.impl=o.nextImpl}Et(t,e,n),Mt(e),i&4&&(Da(3,e,e.return),ko(3,e),Da(5,e,e.return));break;case 1:Et(t,e,n),Mt(e),i&512&&(Re||a===null||gt(a,a.return)),i&64&&dt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(r=pn,Et(t,e,n),Mt(e),i&512&&(Re||a===null||gt(a,a.return)),i&4)if(i=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(dt)e.stateNode=Nv(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=r.ownerDocument||r;t:switch(t){case"title":a=i.getElementsByTagName("title")[0],(!a||a[bo]||a[mt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=i.createElement(t),i.head.insertBefore(a,i.querySelector("head > title"))),yt(a,t,n),a[mt]=e,ft(a),t=a;break e;case"link":if(r=Vh("link","href",i).get(t+(n.href||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break t}}a=i.createElement(t),yt(a,t,n),i.head.appendChild(a);break;case"meta":if(r=Vh("meta","content",i).get(t+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break t}}a=i.createElement(t),yt(a,t,n),i.head.appendChild(a);break;default:throw Error(E(468,t))}a[mt]=e,ft(a),t=a}e.stateNode=t}else dt||Gu(r,e.type,e.stateNode);else e.stateNode=Ph(r,n,e.memoizedProps);else i!==n?(i===null?(t=a.stateNode,t===null||Re||t.parentNode.removeChild(t)):i.count--,n===null?dt||Gu(r,e.type,e.stateNode):Ph(r,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Cc(e,e.memoizedProps,a.memoizedProps);break;case 27:Et(t,e,n),Mt(e),i&512&&(Re||a===null||gt(a,a.return)),a!==null&&i&4&&Cc(e,e.memoizedProps,a.memoizedProps);break;case 5:if(r=Sn,Sn=!1,Et(t,e,n),Sn=r,Mt(e),i&512&&(Re||a===null||gt(a,a.return)),e.flags&32){t=e.stateNode;try{Ki(t,""),we=!0}catch(c){_e(e,e.return,c)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Cc(e,t,a!==null?a.memoizedProps:t)),i&1024&&(Nc=!0);break;case 6:if(Et(t,e,n),Mt(e),i&4){if(e.stateNode===null)throw Error(E(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,we=!0}catch(c){_e(e,e.return,c)}}break;case 3:if(we=!1,Tl=null,r=pn,pn=co(t.containerInfo),Et(t,e,n),pn=r,Mt(e),i&4&&a!==null&&a.memoizedState.isDehydrated)try{rr(t.containerInfo)}catch(c){_e(e,e.return,c)}Nc&&(Nc=!1,tv(e)),we=!1;break;case 4:i=Sn,Sn=dt,a=Sf(),r=pn,pn=co(e.stateNode.containerInfo),Et(t,e,n),Mt(e),pn=r,we&&Hr&&(Zl=!0),we=a,Sn=i;break;case 12:Et(t,e,n),Mt(e);break;case 31:Et(t,e,n),Mt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,rl(e,t)));break;case 13:Et(t,e,n),Mt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(xs=Qt()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,rl(e,t)));break;case 22:r=e.memoizedState!==null,o=a!==null&&a.memoizedState!==null;var l=dt,s=Re,u=Sn;dt=l||r,Sn=u||r,Re=s||o,Et(t,e,n),Re=s,Sn=u,dt=l,Mt(e),i&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||a===null||o||dt||Re||(t=o||Re,n=dt,a=Re,dt=r||dt,Re=t,sa(e,2),dt=n,Re=a),!r&&Sn||Tu(e,r)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,rl(e,n))));break;case 19:Et(t,e,n),Mt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,rl(e,t)));break;case 30:i&512&&(Re||a===null||gt(a,a.return)),i=Sf(),r=Hr,o=(n&335544064)===n,l=e.memoizedProps,Hr=o&&na(l.default,l.update)!=="none",Et(t,e,n),Mt(e),o&&a!==null&&we&&(e.flags|=4),Hr=r,we=i;break;case 21:break;case 7:i&512&&(Re||a===null||gt(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:Et(t,e,n),Mt(e)}}function Mt(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(jm(a)){n=a;break}a=a.return}a=null;for(var i=e.return;i!==null;){if(Rd(i)){var r=i.stateNode;a===null?a=[r]:a.push(r)}if(Md(i))break;i=i.return}var o=a;if(n==null)throw Error(E(160));switch(n.tag){case 27:var l=n.stateNode,s=Tc(e);Fl(e,s,l,o);break;case 5:var u=n.stateNode;n.flags&32&&(Ki(u,""),n.flags&=-33);var c=Tc(e);Fl(e,c,u,o);break;case 3:case 4:var p=n.stateNode.containerInfo,d=Tc(e);yu(e,d,p,o);break;default:throw Error(E(161))}}catch(f){_e(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function tv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;tv(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,ir=!0,t.reset(),ir=!1),e=e.sibling}}function wi(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)nv(t,e),t=t.sibling;else Xm(t,!1)}function nv(e,t){var n=e.alternate;if(n===null)wu(e,!1);else switch(e.tag){case 3:if(Cu=An=!1,mh(),wi(t,e),!An&&!Zl){if(e=Nn,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var i=e[a+1];Mv(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Cu=!0}Nn=null;break;case 5:wi(t,e);break;case 4:a=An,An=!1,wi(t,e),An&&(Zl=!0),An=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?wu(e,!1):wi(t,e));break;case 30:a=An,i=mh(),An=!1,wi(t,e),An&&(e.flags|=4);var r=e.memoizedProps,o=e.stateNode;t=Zn(r,o),o=Zn(n.memoizedProps,o);var l=na(r.default,r.update);l==="none"?t=!1:(r=n.memoizedState,n.memoizedState=null,n=e.child,_t=0,t=Dd(e,n,t,o,l,r,!0),_t!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Ji(e,e.memoizedProps.onUpdate),Nn=i):i!==null&&(i.push.apply(i,Nn),Nn=i),An=(e.flags&32)!==0?!0:a;break;default:wi(t,e)}}function Cn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Fm(e,t.alternate,t),t=t.sibling}function sa(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:Da(4,n,n.return),sa(n,a);break;case 1:gt(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount=="function"&&Vm(n,n.return,i),sa(n,a);break;case 27:(a&2)!==0&&Uv(n.stateNode,n.type,n.memoizedProps);case 5:gt(n,n.return),n.tag!==5&&n.tag!==27||Xr(n),sa(n,a);break;case 6:Xr(n);break;case 26:gt(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||Re||i.parentNode.removeChild(i),sa(n,a);break;case 22:n.memoizedState===null&&sa(n,a);break;case 30:gt(n,n.return),sa(n,a);break;case 7:gt(n,n.return);default:sa(n,a)}e=e.sibling}}function dn(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,i=e,r=t,o=r.flags,l=(n&1)!==0;switch(r.tag){case 0:case 11:case 15:dn(i,r,n),ko(4,r);break;case 1:if(dn(i,r,n),a=r,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(c){_e(a,a.return,c)}if(a=r,i=a.updateQueue,i!==null){var s=a.stateNode;try{var u=i.shared.hiddenCallbacks;if(u!==null)for(i.shared.hiddenCallbacks=null,i=0;i<u.length;i++)Kg(u[i],s)}catch(c){_e(a,a.return,c)}}l&&o&64&&Pm(r),Tn(r,r.return);break;case 27:(n&2)!==0&&qm(r);case 5:r.tag!==5&&r.tag!==27||hh(r),dn(i,r,n),l&&a===null&&o&4&&xu(r),Tn(r,r.return);break;case 6:hh(r);break;case 26:s=r.stateNode,r.memoizedState!==null||s===null||dt||Gu(co(s.ownerDocument),r.type,s),dn(i,r,n),l&&a===null&&o&4&&xu(r),Tn(r,r.return);break;case 12:dn(i,r,n);break;case 31:dn(i,r,n),l&&o&4&&Jm(i,r);break;case 13:dn(i,r,n),l&&o&4&&$m(i,r);break;case 22:r.memoizedState===null&&dn(i,r,n),Tn(r,r.return);break;case 30:dn(i,r,n),Tn(r,r.return);break;case 7:Tn(r,r.return);default:dn(i,r,n)}t=t.sibling}}function zd(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&yo(n))}function Od(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&yo(e))}function $t(e,t,n,a){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)av(e,t,n,a),t=t.sibling;else i&&Qm(t)}function av(e,t,n,a){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&kl(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:$t(e,t,n,a),r&2048&&ko(9,t);break;case 1:$t(e,t,n,a);break;case 3:$t(e,t,n,a),i&&Cu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&yo(r)));break;case 12:if(r&2048){$t(e,t,n,a),r=t.stateNode;try{var o=t.memoizedProps,l=o.id,s=o.onPostCommit;typeof s=="function"&&s(l,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(u){_e(t,t.return,u)}}else $t(e,t,n,a);break;case 31:$t(e,t,n,a);break;case 13:$t(e,t,n,a);break;case 23:break;case 22:o=t.stateNode,l=t.alternate,t.memoizedState!==null?(i&&l!==null&&l.memoizedState===null&&kl(l),o._visibility&2?$t(e,t,n,a):Fr(e,t)):(i&&l!==null&&l.memoizedState!==null&&kl(t),o._visibility&2?$t(e,t,n,a):(o._visibility|=2,Si(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),r&2048&&zd(l,t);break;case 24:$t(e,t,n,a),r&2048&&Od(t.alternate,t);break;case 30:i&&(r=t.alternate,r!==null&&(_n(r.child,!0),_n(t.child,!0))),$t(e,t,n,a);break;default:$t(e,t,n,a)}}function Si(e,t,n,a,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,o=t,l=n,s=a,u=o.flags;switch(o.tag){case 0:case 11:case 15:Si(r,o,l,s,i),ko(8,o);break;case 23:break;case 22:var c=o.stateNode;o.memoizedState!==null?c._visibility&2?Si(r,o,l,s,i):Fr(r,o):(c._visibility|=2,Si(r,o,l,s,i)),i&&u&2048&&zd(o.alternate,o);break;case 24:Si(r,o,l,s,i),i&&u&2048&&Od(o.alternate,o);break;default:Si(r,o,l,s,i)}t=t.sibling}}function Fr(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,i=a.flags;switch(a.tag){case 22:Fr(n,a),i&2048&&zd(a.alternate,a);break;case 24:Fr(n,a),i&2048&&Od(a.alternate,a);break;default:Fr(n,a)}t=t.sibling}}var Ga=8192;function Va(e,t,n){if(e.subtreeFlags&Ga)for(e=e.child;e!==null;)iv(e,t,n),e=e.sibling}function iv(e,t,n){switch(e.tag){case 26:Va(e,t,n),e.flags&Ga&&(e.memoizedState!==null?M1(n,pn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&qh(n,e)));break;case 5:Va(e,t,n),e.flags&Ga&&(e=e.stateNode,(t&335544128)===t&&qh(n,e));break;case 3:case 4:var a=pn;pn=co(e.stateNode.containerInfo),Va(e,t,n),pn=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Ga,Ga=16777216,Va(e,t,n),Ga=a):Va(e,t,n));break;case 30:if((e.flags&Ga)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var i=e.stateNode;i.paired=null,Gt===null&&(Gt=new Map),Gt.set(a,i)}Va(e,t,n);break;default:Va(e,t,n)}}function rv(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Rr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];pt=a,lv(a,e)}rv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ov(e),e=e.sibling}function ov(e){switch(e.tag){case 0:case 11:case 15:Rr(e),e.flags&2048&&Da(9,e,e.return);break;case 3:Rr(e);break;case 12:Rr(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Sl(e)):Rr(e);break;default:Rr(e)}}function Sl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];pt=a,lv(a,e)}rv(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Da(8,t,t.return),Sl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Sl(t));break;default:Sl(t)}e=e.sibling}}function lv(e,t){for(;pt!==null;){var n=pt;switch(n.tag){case 0:case 11:case 15:Da(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:yo(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,pt=a;else e:for(n=e;pt!==null;){a=pt;var i=a.sibling,r=a.return;if(Zm(a),a===n){pt=null;break e}if(i!==null){i.return=r,pt=i;break e}pt=r}}}var Ty={getCacheForType:function(e){var t=vt(it),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return vt(it).controller.signal}},Ny=typeof WeakMap=="function"?WeakMap:Map,Ce=0,Ie=null,ge=null,ve=0,ze=0,Vt=null,ga=!1,ur=!1,_d=!1,ea=0,Je=0,za=0,Wa=0,Wl=0,Yt=0,Wi=0,Kr=null,Ot=null,Eu=!1,xs=0,sv=0,Jl=1/0,$l=null,Aa=null,Ke=0,hn=null,ri=null,On=0,Mu=0,Ru=null,cv=null,Gi=null,Yi=null,Qi=null,Zr=0,Al=null;function Kt(){return(Ce&2)!==0&&ve!==0?ve&-ve:re.T!==null?Bd():fg()}function uv(){if(Yt===0)if((ve&536870912)===0||pe){var e=Qo;Qo<<=1,(Qo&3932160)===0&&(Qo=262144),Yt=e}else Yt=536870912;return e=wt.current,e!==null&&(e.flags|=32),Yt}function Ji(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=Dv(Zn(e.memoizedProps,n))),Yi===null&&(Yi=[]),Yi.push(t.bind(null,a))}}function Bt(e,t,n){(e===Ie&&(ze===2||ze===9)||e.cancelPendingCommit!==null)&&($i(e,0),ma(e,ve,Yt,!1)),vo(e,n),((Ce&2)===0||e!==Ie)&&(e===Ie&&((Ce&2)===0&&(Wa|=n),Je===4&&ma(e,ve,Yt,!1)),Bn(e))}function dv(e,t,n){if((Ce&6)!==0)throw Error(E(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||mo(e,t),i=a?Ry(e,t):Ec(e,t,!0),r=a;do{if(i===0){ur&&!a&&ma(e,t,0,!1);break}else{if(n=e.current.alternate,r&&!Ey(n)){i=Ec(e,t,!1),r=!1;continue}if(i===2){if(r=t,e.errorRecoveryDisabledLanes&r)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){t=o;e:{var l=e;i=Kr;var s=l.current.memoizedState.isDehydrated;if(s&&($i(l,o).flags|=256),o=Ec(l,o,!1),o!==2&&o!==6){if(_d&&!s){l.errorRecoveryDisabledLanes|=r,Wa|=r,i=4;break e}r=Ot,Ot=i,r!==null&&(Ot===null?Ot=r:Ot.push.apply(Ot,r))}i=o}if(r=!1,i!==2)continue}}if(i===1){$i(e,0),ma(e,t,0,!0);break}e:{switch(a=e,r=i,r){case 0:case 1:throw Error(E(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ma(a,t,Yt,!ga);break e;case 2:Ot=null;break;case 3:case 5:break;default:throw Error(E(329))}if((t&62914560)===t&&(i=xs+300-Qt(),10<i)){if(ma(a,t,Yt,!ga),rs(a,0,!0)!==0)break e;On=t,a.timeoutHandle=Ud(bh.bind(null,a,n,Ot,$l,Eu,t,Yt,Wa,Wi,ga,r,"Throttled",-0,0),i);break e}bh(a,n,Ot,$l,Eu,t,Yt,Wa,Wi,ga,r,null,-0,0)}}break}while(!0);Bn(e)}function bh(e,t,n,a,i,r,o,l,s,u,c,p,d,f){e.timeoutHandle=-1;var x=t.subtreeFlags,y=(r&335544064)===r;if(p=null,(y||x&8192||(x&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Mn},Gt=null,iv(t,r,p),y&&(x=p,y=e.containerInfo,y=(y.nodeType===9?y:y.ownerDocument).__reactViewTransition,y!=null&&(x.count++,x.waitingForViewTransition=!0,x=uo.bind(x),y.finished.then(x,x))),x=(r&62914560)===r?xs-Qt():(r&4194048)===r?sv-Qt():0,x=R1(p,x),x!==null)){On=r,e.cancelPendingCommit=x(yh.bind(null,e,t,r,n,a,i,o,l,s,u,c,p,null,d,f)),ma(e,r,o,!u);return}yh(e,t,r,n,a,i,o,l,s,u,c,p)}function Ey(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],r=i.getSnapshot;i=i.value;try{if(!Zt(r(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ma(e,t,n,a){t=sg(e,t),t&=~Wl,t&=~Wa,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var i=t;0<i;){var r=31-Ft(i),o=1<<r;a[r]=-1,i&=~o}n!==0&&ug(e,n,t)}function ys(){return(Ce&6)===0?(So(0,!1),!1):!0}function Ld(){if(ge!==null){if(ze===0)var e=ge.return;else e=ge,Qn=ui=null,bd(e),Vi=null,ao=0,e=ge;for(;e!==null;)Im(e.alternate,e),e=e.return;ge=null}}function $i(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,Zy(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),On=0,Ld(),Ie=e,ge=n=Xn(e.current,null),ve=t,ze=0,Vt=null,ga=!1,ur=mo(e,t),_d=!1,Wi=Yt=Wl=Wa=za=Je=0,Ot=Kr=null,Eu=!1,ea=sg(e,t),us(),n}function pv(e,t){se=null,re.H=Yl,t===sr||t===fs?(t=Yf(),ze=3):t===ud?(t=Yf(),ze=4):ze=t===Td?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Vt=t,ge===null&&(Je=1,Ql(e,rn(t,e.current)))}function fv(){var e=wt.current;return e===null?!0:(ve&4194048)===ve?Ct===null:(ve&62914560)===ve||(ve&536870912)!==0?e===Ct:!1}function hv(){var e=re.H;return re.H=Yl,e===null?Yl:e}function gv(){var e=re.A;return re.A=Ty,e}function es(){Je=4,ga||(ve&4194048)!==ve&&wt.current!==null||(ur=!0),(za&134217727)===0&&(Wa&134217727)===0||Ie===null||ma(Ie,ve,Yt,!1)}function Ec(e,t,n){var a=Ce;Ce|=2;var i=hv(),r=gv();(Ie!==e||ve!==t)&&($l=null,$i(e,t)),t=!1;var o=Je;e:do try{if(ze!==0&&ge!==null){var l=ge,s=Vt;switch(ze){case 8:Ld(),o=6;break e;case 3:case 2:case 9:case 6:wt.current===null&&(t=!0);var u=ze;if(ze=0,Vt=null,Bi(e,l,s,u),n&&ur){o=0;break e}break;default:u=ze,ze=0,Vt=null,Bi(e,l,s,u)}}My(),o=Je;break}catch(c){pv(e,c)}while(!0);return t&&e.shellSuspendCounter++,Qn=ui=null,Ce=a,re.H=i,re.A=r,ge===null&&(Ie=null,ve=0,us()),o}function My(){for(;ge!==null;)mv(ge)}function Ry(e,t){var n=Ce;Ce|=2;var a=hv(),i=gv();Ie!==e||ve!==t?($l=null,Jl=Qt()+500,$i(e,t)):ur=mo(e,t);e:do try{if(ze!==0&&ge!==null){t=ge;var r=Vt;t:switch(ze){case 1:ze=0,Vt=null,Bi(e,t,r,1);break;case 2:case 9:if(Gf(r)){ze=0,Vt=null,xh(t);break}t=function(){ze!==2&&ze!==9||Ie!==e||(ze=7),Bn(e)},r.then(t,t);break e;case 3:ze=7;break e;case 4:ze=5;break e;case 7:Gf(r)?(ze=0,Vt=null,xh(t)):(ze=0,Vt=null,Bi(e,t,r,7));break;case 5:var o=null;switch(ge.tag){case 26:o=ge.memoizedState;case 5:case 27:var l=ge;if(o?Vv(o):l.stateNode.complete){ze=0,Vt=null;var s=l.sibling;if(s!==null)ge=s;else{var u=l.return;u!==null?(ge=u,ws(u)):ge=null}break t}}ze=0,Vt=null,Bi(e,t,r,5);break;case 6:ze=0,Vt=null,Bi(e,t,r,6);break;case 8:Ld(),Je=6;break e;default:throw Error(E(462))}}Dy();break}catch(c){pv(e,c)}while(!0);return Qn=ui=null,re.H=a,re.A=i,Ce=n,ge!==null?0:(Ie=null,ve=0,us(),Je)}function Dy(){for(;ge!==null&&!F0();)mv(ge)}function mv(e){var t=Um(e.alternate,e,ea);e.memoizedProps=e.pendingProps,t===null?ws(e):ge=t}function xh(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=lh(n,t,t.pendingProps,t.type,void 0,ve);break;case 11:t=lh(n,t,t.pendingProps,t.type.render,t.ref,ve);break;case 5:bd(t);var a=t;a===ht&&(pe?(Ul(a),a.tag===5&&a.stateNode!=null&&(Ye=a.stateNode)):(Ul(a),pe=!0));default:Im(n,t),t=ge=Pg(t,ea),t=Um(n,t,ea)}e.memoizedProps=e.pendingProps,t===null?ws(e):ge=t}function Bi(e,t,n,a){Qn=ui=null,bd(t),Vi=null,ao=0;var i=t.return;try{if(by(e,i,t,n,ve)){Je=1,Ql(e,rn(n,e.current)),ge=null;return}}catch(r){if(i!==null)throw ge=i,r;Je=1,Ql(e,rn(n,e.current)),ge=null;return}t.flags&32768?(pe||a===1?e=!0:ur||(ve&536870912)!==0?e=!1:(ga=e=!0,(a===2||a===9||a===3||a===6)&&(a=wt.current,a!==null&&a.tag===13&&(a.flags|=16384))),vv(t,e)):ws(t)}function ws(e){var t=e;do{if((t.flags&32768)!==0){vv(t,ga);return}e=t.return;var n=ky(t.alternate,t,ea);if(n!==null){ge=n;return}if(t=t.sibling,t!==null){ge=t;return}ge=t=e}while(t!==null);Je===0&&(Je=5)}function vv(e,t){do{var n=Sy(e.alternate,e);if(n!==null){n.flags&=32767,ge=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ge=e;return}ge=e=n}while(e!==null);Je=6,ge=null}function yh(e,t,n,a,i,r,o,l,s,u,c,p){e.cancelPendingCommit=null;do ks();while(Ke!==0);if((Ce&6)!==0)throw Error(E(327));if(t!==null){if(t===e.current)throw Error(E(177));e===Ie&&(ge=Ie=null,ve=0),ri=t,hn=e,On=n,Ru=i,cv=a,zy(e,t,n,o,l,s,p)}}function zy(e,t,n,a,i,r,o){var l=t.lanes|t.childLanes;if(Mu=l,l|=id,ix(e,n,l,a,i,r),Yi=null,(n&335544064)===n?(Qi=oy(e),a=10262):(Qi=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,Uy(Ol,function(){return _u(),null})):(e.callbackNode=null,e.callbackPriority=0),Kl=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=re.T,re.T=null,i=Te.p,Te.p=2,r=Ce,Ce|=4;try{Ay(e,t,n)}finally{Ce=r,Te.p=i,re.T=a}}Ke=1,Kl?Gi=n1(o,e.containerInfo,Qi,Du,zu,_y,Ou,_u,Oy,null,null):(Du(),zu(),Ou())}function Oy(e){if(Ke!==0){var t=hn.onRecoverableError;t(e,{componentStack:null})}}function _y(){Ke===3&&(Ke=0,nv(ri,hn),Ke=4)}function Du(){if(Ke===1){Ke=0;var e=hn,t=ri,n=On,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=re.T,re.T=null;var i=Te.p;Te.p=2;var r=Ce;Ce|=4;try{Hr=Zl=!1,ev(t,e,n),n=Uu;var o=zg(e.containerInfo),l=n.focusedElem,s=n.selectionRange;if(o!==l&&l&&l.ownerDocument&&Dg(l.ownerDocument.documentElement,l)){if(s!==null&&ad(l)){var u=s.start,c=s.end;if(c===void 0&&(c=u),"selectionStart"in l)l.selectionStart=u,l.selectionEnd=Math.min(c,l.value.length);else{var p=l.ownerDocument||document,d=p&&p.defaultView||window;if(d.getSelection){var f=d.getSelection(),x=l.textContent.length,y=Math.min(s.start,x),A=s.end===void 0?y:Math.min(s.end,x);!f.extend&&y>A&&(o=A,A=y,y=o);var m=Bf(l,y),h=Bf(l,A);if(m&&h&&(f.rangeCount!==1||f.anchorNode!==m.node||f.anchorOffset!==m.offset||f.focusNode!==h.node||f.focusOffset!==h.offset)){var g=p.createRange();g.setStart(m.node,m.offset),f.removeAllRanges(),y>A?(f.addRange(g),f.extend(h.node,h.offset)):(g.setEnd(h.node,h.offset),f.addRange(g))}}}}for(p=[],f=l;f=f.parentNode;)f.nodeType===1&&p.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<p.length;l++){var v=p[l];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}ir=!!Hu,Uu=Hu=null}finally{Ce=r,Te.p=i,re.T=a}}e.current=t,Ke=2}}function zu(){if(Ke===2){Ke=0;var e=hn,t=ri,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=re.T,re.T=null;var a=Te.p;Te.p=2;var i=Ce;Ce|=4;try{Fm(e,t.alternate,t)}finally{Ce=i,Te.p=a,re.T=n}}Ke=3}}function Ou(){if(Ke===4||Ke===3){Ke=0;var e=Gi;Gi=null,K0();var t=hn,n=ri,a=On,i=cv,r=(a&335544064)===a?10262:10256;if((n.subtreeFlags&r)!==0||(n.flags&r)!==0?Ke=5:(Ke=0,ri=hn=null,bv(t,t.pendingLanes)),r=t.pendingLanes,r===0&&(Aa=null),Wu(a),n=n.stateNode,Xt&&typeof Xt.onCommitFiberRoot=="function")try{Xt.onCommitFiberRoot(go,n,void 0,(n.current.flags&128)===128)}catch{}if(i!==null){n=re.T,r=Te.p,Te.p=2,re.T=null;try{for(var o=t.onRecoverableError,l=0;l<i.length;l++){var s=i[l];o(s.value,{componentStack:s.stack})}}finally{re.T=n,Te.p=r}}if(i=Yi,o=Qi,Qi=null,i!==null&&(Yi=null,o===null&&(o=[]),e!==null))for(s=0;s<i.length;s++)n=(0,i[s])(o),n!==void 0&&e.finished.finally(n);(On&3)!==0&&ks(),Bn(t),r=t.pendingLanes,(a&261930)!==0&&(r&42)!==0?t===Al?Zr++:(Zr=0,Al=t):(Zr=0,Al=null),So(0,!1)}}function bv(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,yo(t)))}function ks(){return Gi!==null&&(Gi.skipTransition(),Gi=null),Du(),zu(),Ou(),_u()}function _u(){if(Ke!==5)return!1;var e=hn,t=Mu;Mu=0;var n=Wu(On),a=re.T,i=Te.p;try{Te.p=32>n?32:n,re.T=null,n=Ru,Ru=null;var r=hn,o=On;if(Ke=0,ri=hn=null,On=0,(Ce&6)!==0)throw Error(E(331));var l=Ce;if(Ce|=4,ov(r.current),av(r,r.current,o,n),Ce=l,So(0,!1),Xt&&typeof Xt.onPostCommitFiberRoot=="function")try{Xt.onPostCommitFiberRoot(go,r)}catch{}return!0}finally{Te.p=i,re.T=a,bv(e,t)}}function wh(e,t,n){t=rn(n,t),t=fu(e.stateNode,t,2),e=wa(e,t,2),e!==null&&(vo(e,2),Bn(e))}function _e(e,t,n){if(e.tag===3)wh(e,e,n);else for(;t!==null;){if(t.tag===3){wh(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Aa===null||!Aa.has(a))){e=rn(n,e),n=Om(2),a=wa(t,n,2),a!==null&&(_m(n,a,t,e),vo(a,2),Bn(a));break}}t=t.return}}function Mc(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new Ny;var i=new Set;a.set(t,i)}else i=a.get(t),i===void 0&&(i=new Set,a.set(t,i));i.has(n)||(_d=!0,i.add(n),e=Ly.bind(null,e,t,n),t.then(e,e))}function Ly(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ie===e&&(ve&n)===n&&((Je===4||Je===3&&(ve&62914560)===ve&&300>Qt()-xs)&&(Ce&2)===0?$i(e,0):Wl|=n,Wi===ve&&(Wi=0)),Bn(e)}function xv(e,t){t===0&&(t=cg()),e=ci(e,t),e!==null&&(vo(e,t),Bn(e))}function By(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),xv(e,n)}function Hy(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(E(314))}a!==null&&a.delete(t),xv(e,n)}function Uy(e,t){return Ku(e,t)}var er=null,Ai=null,Lu=!1,ts=!1,Rc=!1,va=0;function Bn(e){e!==Ai&&e.next===null&&(Ai===null?er=Ai=e:Ai=Ai.next=e),ts=!0,Lu||(Lu=!0,Py())}function So(e,t){if(!Rc&&ts){Rc=!0;do for(var n=!1,a=er;a!==null;){if(!t)if(e!==0){var i=a.pendingLanes;if(i===0)var r=0;else{var o=a.suspendedLanes,l=a.pingedLanes;r=(1<<31-Ft(42|e)+1)-1,r&=i&~(o&~l),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,kh(a,r))}else r=ve,r=rs(a,a===Ie?r:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(r&3)===0||mo(a,r)||(n=!0,kh(a,r));a=a.next}while(n);Rc=!1}}function Iy(){yv()}function yv(){ts=Lu=!1;var e=0;va!==0&&Ky()&&(e=va);for(var t=Qt(),n=null,a=er;a!==null;){var i=a.next,r=wv(a,t);r===0?(a.next=null,n===null?er=i:n.next=i,i===null&&(Ai=n)):(n=a,(e!==0||(r&3)!==0)&&(ts=!0)),a=i}Ke!==0&&Ke!==5||So(e,!1),va!==0&&(va=0)}function wv(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,i=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var o=31-Ft(r),l=1<<o,s=i[o];s===-1?((l&n)===0||(l&a)!==0)&&(i[o]=ax(l,t)):s<=t&&(e.expiredLanes|=l),r&=~l}if(t=Ie,n=ve,n=rs(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(ze===2||ze===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&sc(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||mo(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&sc(a),Wu(n)){case 2:case 8:n=og;break;case 32:n=Ol;break;case 268435456:n=lg;break;default:n=Ol}return a=kv.bind(null,e),n=Ku(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&sc(a),e.callbackPriority=2,e.callbackNode=null,2}function kv(e,t){if(Ke!==0&&Ke!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(ks()&&e.callbackNode!==n)return null;var a=ve;return a=rs(e,e===Ie?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(dv(e,a,t),wv(e,Qt()),e.callbackNode!=null&&e.callbackNode===n?kv.bind(null,e):null)}function kh(e,t){if(ks())return null;dv(e,t,!0)}function Py(){Wy(function(){(Ce&6)!==0?Ku(rg,Iy):yv()})}function Bd(){if(va===0){var e=ti;e===0&&(e=Yo,Yo<<=1,(Yo&261888)===0&&(Yo=256)),va=e}return va}function Sh(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:pl(e)}function Vy(e,t,n,a,i){if(t==="submit"&&n&&n.stateNode===i){var r=Sh((i[Ut]||null).action),o=a.submitter;o&&(t=(t=o[Ut]||null)?Sh(t.formAction):o.getAttribute("formAction"),t!==null&&(r=t,o=null));var l=new ls("action","action",null,a,i);e.push({event:l,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(va!==0){var s=new FormData(i,o);du(n,{pending:!0,data:s,method:i.method,action:r},null,s)}}else typeof r=="function"&&(l.preventDefault(),s=new FormData(i,o),du(n,{pending:!0,data:s,method:i.method,action:r},r,s))},currentTarget:i}]})}}for(ol=0;ol<eu.length;ol++)ll=eu[ol],Ah=ll.toLowerCase(),Ch=ll[0].toUpperCase()+ll.slice(1),gn(Ah,"on"+Ch);var ll,Ah,Ch,ol;gn(_g,"onAnimationEnd");gn(Lg,"onAnimationIteration");gn(Bg,"onAnimationStart");gn("dblclick","onDoubleClick");gn("focusin","onFocus");gn("focusout","onBlur");gn(Jx,"onTransitionRun");gn($x,"onTransitionStart");gn(ey,"onTransitionCancel");gn(Hg,"onTransitionEnd");Fi("onMouseEnter",["mouseout","mouseover"]);Fi("onMouseLeave",["mouseout","mouseover"]);Fi("onPointerEnter",["pointerout","pointerover"]);Fi("onPointerLeave",["pointerout","pointerover"]);li("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));li("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));li("onBeforeInput",["compositionend","keypress","textInput","paste"]);li("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));li("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));li("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),jy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(oo));function Sv(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],i=a.event;a=a.listeners;e:{var r=void 0;if(t)for(var o=a.length-1;0<=o;o--){var l=a[o],s=l.instance,u=l.currentTarget;if(l=l.listener,s!==r&&i.isPropagationStopped())break e;r=l,i.currentTarget=u;try{r(i)}catch(c){Ll(c)}i.currentTarget=null,r=s}else for(o=0;o<a.length;o++){if(l=a[o],s=l.instance,u=l.currentTarget,l=l.listener,s!==r&&i.isPropagationStopped())break e;r=l,i.currentTarget=u;try{r(i)}catch(c){Ll(c)}i.currentTarget=null,r=s}}}}function he(e,t){var n=t[xf];n===void 0&&(n=t[xf]=new Set);var a=e+"__bubble";n.has(a)||(Av(t,e,2,!1),n.add(a))}function Dc(e,t,n){var a=0;t&&(a|=4),Av(n,e,a,t)}var sl="_reactListening"+Math.random().toString(36).slice(2);function Hd(e){if(!e[sl]){e[sl]=!0,gg.forEach(function(n){n!=="selectionchange"&&(jy.has(n)||Dc(n,!1,e),Dc(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[sl]||(t[sl]=!0,Dc("selectionchange",!1,t))}}function Av(e,t,n,a){switch(Fv(t)){case 2:var i=_1;break;case 8:i=L1;break;default:i=Gd}n=i.bind(null,t,n,e),i=void 0,!Zc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function zc(e,t,n,a,i){var r=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var l=a.stateNode.containerInfo;if(l===i)break;if(o===4)for(o=a.return;o!==null;){var s=o.tag;if((s===3||s===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;l!==null;){if(o=Ya(l),o===null)return;if(s=o.tag,s===5||s===6||s===26||s===27){a=r=o;continue e}l=l.parentNode}}a=a.return}Sg(function(){var u=r,c=$u(n),p=[];e:{var d=Ug.get(e);if(d!==void 0){var f=ls,x=e;switch(e){case"keypress":if(hl(n)===0)break e;case"keydown":case"keyup":f=Ex;break;case"focusin":x="focus",f=hc;break;case"focusout":x="blur",f=hc;break;case"beforeblur":case"afterblur":f=hc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Nf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=mx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=Ox;break;case _g:case Lg:case Bg:f=xx;break;case Hg:f=Lx;break;case"scroll":case"scrollend":f=hx;break;case"wheel":f=Hx;break;case"copy":case"cut":case"paste":f=wx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Mf;break;case"submit":f=Dx;break;case"toggle":case"beforetoggle":f=Ix}var y=(t&4)!==0,A=!y&&(e==="scroll"||e==="scrollend"),m=y?d!==null?d+"Capture":null:d;y=[];for(var h=u,g;h!==null;){var v=h;if(g=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||g===null||m===null||(v=Jr(h,m),v!=null&&y.push(lo(h,v,g))),A)break;h=h.return}0<y.length&&(d=new f(d,x,null,n,c),p.push({event:d,listeners:y}))}}if((t&7)===0){e:{if(f=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",f&&n!==Kc&&(x=n.relatedTarget||n.fromElement)&&(Ya(x)||x[or]))break e;(d||f)&&(x=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,d?(f=n.relatedTarget||n.toElement,d=u,f=f?Ya(f):null,f!==null&&(A=ho(f),y=f.tag,f!==A||y!==5&&y!==27&&y!==6)&&(f=null)):(d=null,f=u),d!==f&&(y=Nf,v="onMouseLeave",m="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(y=Mf,v="onPointerLeave",m="onPointerEnter",h="pointer"),A=d==null?x:Lr(d),g=f==null?x:Lr(f),x=new y(v,h+"leave",d,n,c),x.target=A,x.relatedTarget=g,v=null,Ya(c)===u&&(y=new y(m,h+"enter",f,n,c),y.target=g,y.relatedTarget=A,v=y),A=v,y=d&&f?Hc(d,f,qy):null,d!==null&&Th(p,x,d,y,!1),f!==null&&A!==null&&Th(p,A,f,y,!0)))}e:{if(d=u?Lr(u):window,f=d.nodeName&&d.nodeName.toLowerCase(),f==="select"||f==="input"&&d.type==="file")var w=Of;else if(zf(d))if(Mg)w=Kx;else{w=Xx;var T=Qx}else f=d.nodeName,!f||f.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&Ju(u.elementType)&&(w=Of):w=Fx;if(w&&(w=w(e,u))){Eg(p,w,n,c);break e}T&&T(e,d,u)}switch(T=u?Lr(u):window,e){case"focusin":(zf(T)||T.contentEditable==="true")&&(Ri=T,Jc=u,Pr=null);break;case"focusout":Pr=Jc=Ri=null;break;case"mousedown":$c=!0;break;case"contextmenu":case"mouseup":case"dragend":$c=!1,Hf(p,n,c);break;case"selectionchange":if(Wx)break;case"keydown":case"keyup":Hf(p,n,c)}var M;if(nd)e:{switch(e){case"compositionstart":var R="onCompositionStart";break e;case"compositionend":R="onCompositionEnd";break e;case"compositionupdate":R="onCompositionUpdate";break e}R=void 0}else Mi?Tg(e,n)&&(R="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(R="onCompositionStart");R&&(Cg&&n.locale!=="ko"&&(Mi||R!=="onCompositionStart"?R==="onCompositionEnd"&&Mi&&(M=Ag()):(fa=c,ed="value"in fa?fa.value:fa.textContent,Mi=!0)),T=ns(u,R),0<T.length&&(R=new Ef(R,e,null,n,c),p.push({event:R,listeners:T}),M?R.data=M:(M=Ng(n),M!==null&&(R.data=M)))),(M=Vx?jx(e,n):qx(e,n))&&(R=ns(u,"onBeforeInput"),0<R.length&&(T=new Ef("onBeforeInput","beforeinput",null,n,c),p.push({event:T,listeners:R}),T.data=M)),Vy(p,e,u,n,c)}Sv(p,t)})}function lo(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ns(e,t){for(var n=t+"Capture",a=[];e!==null;){var i=e,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=Jr(e,n),i!=null&&a.unshift(lo(e,i,r)),i=Jr(e,t),i!=null&&a.push(lo(e,i,r))),e.tag===3)return a;e=e.return}return[]}function qy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Th(e,t,n,a,i){for(var r=t._reactName,o=[];n!==null&&n!==a;){var l=n,s=l.alternate,u=l.stateNode;if(l=l.tag,s!==null&&s===a)break;l!==5&&l!==26&&l!==27||u===null||(s=u,i?(u=Jr(n,r),u!=null&&o.unshift(lo(n,u,s))):i||(u=Jr(n,r),u!=null&&o.push(lo(n,u,s)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Gy=/\r\n?/g,Yy=/\u0000|\uFFFD/g;function Nh(e){return(typeof e=="string"?e:""+e).replace(Gy,`
`).replace(Yy,"")}function Cv(e,t){return t=Nh(t),Nh(e)===t}function Oe(e,t,n,a,i,r){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Ki(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Ki(e,""+a);else return;break;case"className":Fo(e,"class",a);break;case"tabIndex":Fo(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Fo(e,n,a);break;case"style":kg(e,a,r);return;case"data":if(t!=="object"){Fo(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=pl(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(t!=="input"&&Oe(e,t,"name",i.name,i,null),Oe(e,t,"formEncType",i.formEncType,i,null),Oe(e,t,"formMethod",i.formMethod,i,null),Oe(e,t,"formTarget",i.formTarget,i,null)):(Oe(e,t,"encType",i.encType,i,null),Oe(e,t,"method",i.method,i,null),Oe(e,t,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=pl(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Mn);return;case"onScroll":a!=null&&he("scroll",e);return;case"onScrollEnd":a!=null&&he("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(E(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(E(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=pl(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":he("beforetoggle",e),he("toggle",e),dl(e,"popover",a);break;case"xlinkActuate":qn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":qn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":qn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":qn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":qn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":qn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":qn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":qn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":qn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":dl(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=px.get(n)||n,dl(e,n,a);else return}we=!0}function Bu(e,t,n,a,i,r){switch(n){case"style":kg(e,a,r);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(E(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(E(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")Ki(e,a);else if(typeof a=="number"||typeof a=="bigint")Ki(e,""+a);else return;break;case"onScroll":a!=null&&he("scroll",e);return;case"onScrollEnd":a!=null&&he("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Mn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!mg.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),r=n.slice(2,i?n.length-7:void 0),t=e[Ut]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(r,t,i),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(r,a,i);break e}we=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):dl(e,n,a)}return}we=!0}function yt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":he("error",e),he("load",e);var a=!1,i=!1,r;for(r in n)if(n.hasOwnProperty(r)){var o=n[r];if(o!=null)switch(r){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(E(137,t));default:Oe(e,t,r,o,n,null)}}i&&Oe(e,t,"srcSet",n.srcSet,n,null),a&&Oe(e,t,"src",n.src,n,null);return;case"input":he("invalid",e);var l=r=o=i=null,s=null,u=null;for(a in n)if(n.hasOwnProperty(a)){var c=n[a];if(c!=null)switch(a){case"name":i=c;break;case"type":o=c;break;case"checked":s=c;break;case"defaultChecked":u=c;break;case"value":r=c;break;case"defaultValue":l=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(E(137,t));break;default:Oe(e,t,a,c,n,null)}}xg(e,r,l,s,u,o,i,!1);return;case"select":he("invalid",e),a=o=r=null;for(i in n)if(n.hasOwnProperty(i)&&(l=n[i],l!=null))switch(i){case"value":r=l;break;case"defaultValue":o=l;break;case"multiple":a=l;default:Oe(e,t,i,l,n,null)}t=r,n=o,e.multiple=!!a,t!=null?Ui(e,!!a,t,!1):n!=null&&Ui(e,!!a,n,!0);return;case"textarea":he("invalid",e),r=i=a=null;for(o in n)if(n.hasOwnProperty(o)&&(l=n[o],l!=null))switch(o){case"value":a=l;break;case"defaultValue":i=l;break;case"children":r=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(E(91));break;default:Oe(e,t,o,l,n,null)}wg(e,a,i,r);return;case"option":for(s in n)if(n.hasOwnProperty(s)&&(a=n[s],a!=null))switch(s){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Oe(e,t,s,a,n,null)}return;case"dialog":he("beforetoggle",e),he("toggle",e),he("cancel",e),he("close",e);break;case"iframe":case"object":he("load",e);break;case"video":case"audio":for(a=0;a<oo.length;a++)he(oo[a],e);break;case"image":he("error",e),he("load",e);break;case"details":he("toggle",e);break;case"embed":case"source":case"link":he("error",e),he("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(a=n[u],a!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(E(137,t));default:Oe(e,t,u,a,n,null)}return;default:if(Ju(t)){for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!==void 0&&Bu(e,t,c,a,n,void 0));return}}for(l in n)n.hasOwnProperty(l)&&(a=n[l],a!=null&&Oe(e,t,l,a,n,null))}var Qy={};function Xy(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,o=null,l=null,s=null,u=null,c=null;for(f in n){var p=n[f];if(n.hasOwnProperty(f)&&p!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":s=p;default:a.hasOwnProperty(f)||Oe(e,t,f,null,a,p)}}for(var d in a){var f=a[d];if(p=n[d],a.hasOwnProperty(d)&&(f!=null||p!=null))switch(d){case"type":f!==p&&(we=!0),r=f;break;case"name":f!==p&&(we=!0),i=f;break;case"checked":f!==p&&(we=!0),u=f;break;case"defaultChecked":f!==p&&(we=!0),c=f;break;case"value":f!==p&&(we=!0),o=f;break;case"defaultValue":f!==p&&(we=!0),l=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(E(137,t));break;default:f!==p&&Oe(e,t,d,f,a,p)}}Fc(e,o,l,s,u,c,r,i);return;case"select":f=o=l=d=null;for(r in n)if(s=n[r],n.hasOwnProperty(r)&&s!=null)switch(r){case"value":break;case"multiple":f=s;default:a.hasOwnProperty(r)||Oe(e,t,r,null,a,s)}for(i in a)if(r=a[i],s=n[i],a.hasOwnProperty(i)&&(r!=null||s!=null))switch(i){case"value":r!==s&&(we=!0),d=r;break;case"defaultValue":r!==s&&(we=!0),l=r;break;case"multiple":r!==s&&(we=!0),o=r;default:r!==s&&Oe(e,t,i,r,a,s)}t=l,n=o,a=f,d!=null?Ui(e,!!n,d,!1):!!a!=!!n&&(t!=null?Ui(e,!!n,t,!0):Ui(e,!!n,n?[]:"",!1));return;case"textarea":f=d=null;for(l in n)if(i=n[l],n.hasOwnProperty(l)&&i!=null&&!a.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:Oe(e,t,l,null,a,i)}for(o in a)if(i=a[o],r=n[o],a.hasOwnProperty(o)&&(i!=null||r!=null))switch(o){case"value":i!==r&&(we=!0),d=i;break;case"defaultValue":i!==r&&(we=!0),f=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(E(91));break;default:i!==r&&Oe(e,t,o,i,a,r)}yg(e,d,f);return;case"option":for(var x in n)if(d=n[x],n.hasOwnProperty(x)&&d!=null&&!a.hasOwnProperty(x))switch(x){case"selected":e.selected=!1;break;default:Oe(e,t,x,null,a,d)}for(s in a)if(d=a[s],f=n[s],a.hasOwnProperty(s)&&d!==f&&(d!=null||f!=null))switch(s){case"selected":d!==f&&(we=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:Oe(e,t,s,d,a,f)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var y in n)d=n[y],n.hasOwnProperty(y)&&d!=null&&!a.hasOwnProperty(y)&&Oe(e,t,y,null,a,d);for(u in a)if(d=a[u],f=n[u],a.hasOwnProperty(u)&&d!==f&&(d!=null||f!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(E(137,t));break;default:Oe(e,t,u,d,a,f)}return;default:if(Ju(t)){for(var A in n)d=n[A],n.hasOwnProperty(A)&&d!==void 0&&!a.hasOwnProperty(A)&&Bu(e,t,A,void 0,a,d);for(c in a)d=a[c],f=n[c],!a.hasOwnProperty(c)||d===f||d===void 0&&f===void 0||Bu(e,t,c,d,a,f);return}}for(var m in n)d=n[m],n.hasOwnProperty(m)&&d!=null&&!a.hasOwnProperty(m)&&Oe(e,t,m,null,a,d);for(p in a)d=a[p],f=n[p],!a.hasOwnProperty(p)||d===f||d==null&&f==null||Oe(e,t,p,d,a,f)}function Eh(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Fy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var i=n[a],r=i.transferSize,o=i.initiatorType,l=i.duration;if(r&&l&&Eh(o)){for(o=0,l=i.responseEnd,a+=1;a<n.length;a++){var s=n[a],u=s.startTime;if(u>l)break;var c=s.transferSize,p=s.initiatorType;c&&Eh(p)&&(s=s.responseEnd,o+=c*(s<l?1:(l-u)/(s-u)))}if(--a,t+=8*(r+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Hu=null,Uu=null;function so(e){return e.nodeType===9?e:e.ownerDocument}function Mh(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Tv(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Nv(e,t,n,a){return n=so(n).createElement(e),n[mt]=a,n[Ut]=t,yt(n,e,t),ft(n),n}function Iu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Oc=null;function Ky(){var e=window.event;return e&&e.type==="popstate"?e===Oc?!1:(Oc=e,!0):(Oc=null,!1)}var Ud=typeof setTimeout=="function"?setTimeout:void 0,Zy=typeof clearTimeout=="function"?clearTimeout:void 0,Rh=typeof Promise=="function"?Promise:void 0,Dh=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ud,Wy=typeof queueMicrotask=="function"?queueMicrotask:typeof Rh<"u"?function(e){return Rh.resolve(null).then(e).catch(Jy)}:Ud;function Jy(e){setTimeout(function(){throw e})}function _a(e){return e==="head"}function zh(e,t){var n=t,a=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(i),rr(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")Lc(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Lc(n);for(var r=n.firstChild;r;){var o=r.nextSibling,l=r.nodeName;r[bo]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=o}}else n==="body"&&Lc(e.ownerDocument.body);n=i}while(n);rr(t)}function Oh(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function Ev(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var i=a=0;i<t.length;i++){var r=t[i];0<r.width&&0<r.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Mv(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Rv(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Pu(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return Rv(t,n,e)}function $y(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Rv(t,n,e)}function e1(e){return e.documentElement.clientHeight}function t1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function n1(e,t,n,a,i,r,o,l,s){var u=t.nodeType===9?t:t.ownerDocument;try{var c=u.startViewTransition({update:function(){var d=u.defaultView,f=d.navigation&&d.navigation.transition,x=u.fonts.status;a();var y=[];if(x==="loaded"&&(e1(u),u.fonts.status==="loading"&&y.push(u.fonts.ready)),x=y.length,e!==null)for(var A=e.suspenseyImages,m=0,h=0;h<A.length;h++){var g=A[h];if(!g.complete){var v=g.getBoundingClientRect();if(0<v.bottom&&0<v.right&&v.top<d.innerHeight&&v.left<d.innerWidth){if(m+=jv(g),m>Nl){y.length=x;break}g=new Promise(t1.bind(g)),y.push(g)}}}if(0<y.length)return d=Promise.race([Promise.all(y),new Promise(function(w){return setTimeout(w,500)})]).then(i,i),(f?Promise.allSettled([f.finished,d]):d).then(r,r);if(i(),f)return f.finished.then(r,r);r()},types:n});u.__reactViewTransition=c;var p=[];return c.ready.then(function(){for(var d=u.documentElement.getAnimations({subtree:!0}),f=0;f<d.length;f++){var x=d[f],y=x.effect,A=y.pseudoElement;if(A!=null&&A.startsWith("::view-transition")){p.push(x),x=y.getKeyframes();for(var m=A=void 0,h=!0,g=0;g<x.length;g++){var v=x[g],w=v.width;if(A===void 0)A=w;else if(A!==w){h=!1;break}if(w=v.height,m===void 0)m=w;else if(m!==w){h=!1;break}delete v.width,delete v.height,v.transform==="none"&&delete v.transform}h&&A!==void 0&&m!==void 0&&(y.setKeyframes(x),h=getComputedStyle(y.target,y.pseudoElement),h.width!==A||h.height!==m)&&(h=x[0],h.width=A,h.height=m,h=x[x.length-1],h.width=A,h.height=m,y.setKeyframes(x))}}o()},function(d){u.__reactViewTransition===c&&(u.__reactViewTransition=null);try{if(typeof d=="object"&&d!==null)switch(d.name){case"InvalidStateError":(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null)}d!==null&&s(d)}finally{a(),i(),o()}}),c.finished.finally(function(){for(var d=0;d<p.length;d++)p[d].cancel();u.__reactViewTransition===c&&(u.__reactViewTransition=null),l()}),c}catch{return a(),i(),o(),null}}function Qa(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Qa.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Pe({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Qa.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],i=0;i<n.length;i++){var r=n[i].effect;r!==null&&r.target===e&&r.pseudoElement===t&&a.push(n[i])}return a};Qa.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Dv(e){return{name:e,group:new Qa("group",e),imagePair:new Qa("image-pair",e),old:new Qa("old",e),new:new Qa("new",e)}}function Wt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Wt.prototype.addEventListener=function(e,t,n){var a=null,i=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(zv(r,e,t,n)===-1){var o=this,l=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(l=function(s){o.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),a!==null&&(i=o.removeEventListener.bind(o,e,t,n),a.addEventListener("abort",i,{once:!0}),i=a.removeEventListener.bind(a,"abort",i)),a=tr(n),r.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:l,cleanup:i}),Ht(this._fragmentFiber.child,!1,a1,e,l,a)}this._eventListeners=r}};function a1(e,t,n,a){return lt(e).addEventListener(t,n,a),!1}Wt.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=zv(a,e,t,n),t!==-1)){var i=a[t];n=i.attachedListener;var r=i.cleanup;i=tr(i.optionsOrUseCapture),Ht(this._fragmentFiber.child,!1,i1,e,n,i),a.splice(t,1),r!==null&&r()}};function i1(e,t,n,a){return lt(e).removeEventListener(t,n,a),!1}function tr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function _h(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function zv(e,t,n,a){if(e.length===0)return-1;a=_h(a);for(var i=0;i<e.length;i++){var r=e[i];if(r.type===t&&r.listener===n&&_h(r.optionsOrUseCapture)===a)return i}return-1}Wt.prototype.dispatchEvent=function(e){var t=oi(this._fragmentFiber);if(t===null)return!0;t=lt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var i=0;i<n.length;i++){var r=n[i];a.addEventListener(r.type,r.attachedListener,tr(r.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(i=0;i<n.length;i++)r=n[i],a.removeEventListener(r.type,r.attachedListener,tr(r.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};Wt.prototype.focus=function(e){Ht(this._fragmentFiber.child,!0,Ov,e,void 0,void 0)};function Ov(e,t){return e.tag===6?!1:(e=lt(e),m1(e,t))}Wt.prototype.focusLast=function(e){var t=[];Ht(this._fragmentFiber.child,!0,Id,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Ov(t[n],e);n--);};function Id(e,t){return t.push(e),!1}Wt.prototype.blur=function(){var e=oi(this._fragmentFiber);e!==null&&(e=lt(e),e=so(e).activeElement,e!==null&&Ht(this._fragmentFiber.child,!1,r1,e,void 0,void 0))};function r1(e,t){return e.tag===6?!1:(e=lt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Wt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Ht(this._fragmentFiber.child,!1,o1,e,void 0,void 0)};function o1(e,t){return e.tag===6||(e=lt(e),t.observe(e)),!1}Wt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Ht(this._fragmentFiber.child,!1,l1,e,void 0,void 0);for(var n=t=0;n<fn.length;n++){var a=fn[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):fn[t++]=a}fn.length=t}};function l1(e,t){return e.tag===6||(e=lt(e),t.unobserve(e)),!1}var fn=[],_c=!1;function s1(e,t,n){fn.push({fragmentInstance:e,observer:t,instance:n}),_c||(_c=!0,v1(function(){_c=!1;var a=fn;fn=[];for(var i=0;i<a.length;i++){var r=a[i];r.observer.unobserve(r.instance)}}))}Wt.prototype.getClientRects=function(){var e=[];return Ht(this._fragmentFiber.child,!1,c1,e,void 0,void 0),e};function c1(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=lt(e),t.push.apply(t,e.getClientRects());return!1}Wt.prototype.getRootNode=function(e){var t=oi(this._fragmentFiber);return t===null?this:lt(t).getRootNode(e)};Wt.prototype.compareDocumentPosition=function(e){var t=oi(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Ht(this._fragmentFiber.child,!1,Id,n,void 0,void 0);var a=lt(t);if(n.length===0){if(n=a,ff(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=a=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=tg(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=lt(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=lt(n[0]),i=lt(n[n.length-1]);var r=ff(this._fragmentFiber)?t.parentElement:a;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),l=i.compareDocumentPosition(e),s=o&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=a&&r&&o&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||r&&i===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!r&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||u1(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function u1(e,t,n,a,i){var r=Ya(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){n=!0;break e}r=r.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=i.ownerDocument,i===r||i===r.documentElement||i===r.body;e:{for(r=t,t=oi(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===n)&&(t=Hc(n,r,hf),t===null?t=!1:(Ht(t,!0,P0,r,n),r=Ci,Ci=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===a)&&(t=Hc(a,r,hf),t===null?t=!1:(Ht(t,!0,V0,r,a),r=Ci,Bc=Ci=null,t=r!==null)),t):!1}function Lh(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Wt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(E(566));var t=[];Ht(this._fragmentFiber.child,!1,Id,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=tg(this._fragmentFiber);if(a=n?a[1]||a[0]||oi(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=lt(a),Lh(e,n);return}if(a=lt(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var i=t[a];i.tag===6?(i=lt(i),Lh(i,n)):lt(i).scrollIntoView(e),a+=n?-1:1}};function d1(e,t){return e=lt(e),_v(e,t),!1}function _v(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Lv(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.addEventListener(i.type,i.attachedListener,tr(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){for(var o=0,l=0;l<fn.length;l++){var s=fn[l];(s.fragmentInstance!==t||s.observer!==r||s.instance!==e)&&(fn[o++]=s)}fn.length=o,r.observe(e)}),_v(e,t))}function p1(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.removeEventListener(i.type,i.attachedListener,tr(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){typeof r.rootMargin=="string"?s1(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Vu(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Vu(n),os(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function f1(e,t,n,a){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[bo])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=ln(e.nextSibling),e===null)break}return null}function h1(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ln(e.nextSibling),e===null))return null;return e}function Bv(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ln(e.nextSibling),e===null))return null;return e}function ju(e){return e.data==="$?"||e.data==="$~"}function Pd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function g1(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function ln(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var qu=null;function Bh(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return ln(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Hh(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function m1(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function v1(e){Dh(function(){Dh(function(t){return e(t)})})}function Hv(e,t,n){switch(t=so(n),e){case"html":if(e=t.documentElement,!e)throw Error(E(452));return e;case"head":if(e=t.head,!e)throw Error(E(453));return e;case"body":if(e=t.body,!e)throw Error(E(454));return e;default:throw Error(E(451))}}function Uv(e,t,n){for(var a in n){var i=n[a];n.hasOwnProperty(a)&&i!=null&&Oe(e,t,a,null,Qy,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Mn&&(e.onclick=null),os(e)}function Lc(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);os(e)}var sn=new Map,Uh=new Set;function co(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var aa=Te.d;Te.d={f:b1,r:x1,D:y1,C:w1,L:k1,m:S1,X:C1,S:A1,M:T1};function b1(){var e=aa.f(),t=ys();return e||t}function x1(e){var t=lr(e);t!==null&&t.tag===5&&t.type==="form"?km(t):aa.r(e)}var dr=typeof document>"u"?null:document;function Iv(e,t,n){var a=dr;if(a&&typeof t=="string"&&t){var i=an(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),Uh.has(i)||(Uh.add(i),e={rel:e,crossOrigin:n,href:t},a.querySelector(i)===null&&(t=a.createElement("link"),yt(t,"link",e),ft(t),a.head.appendChild(t)))}}function y1(e){aa.D(e),Iv("dns-prefetch",e,null)}function w1(e,t){aa.C(e,t),Iv("preconnect",e,t)}function k1(e,t,n){aa.L(e,t,n);var a=dr;if(a&&e&&t){var i='link[rel="preload"][as="'+an(t)+'"]';t==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+an(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+an(n.imageSizes)+'"]')):i+='[href="'+an(e)+'"]';var r=i;switch(t){case"style":r=nr(e);break;case"script":r=pr(e)}if(!(sn.has(r)||(e=Pe({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),sn.set(r,e),a.querySelector(i)!==null||t==="style"&&a.querySelector(Ao(r))||t==="script"&&a.querySelector(Co(r))))){var o=a.createElement("link");yt(o,"link",e),t==="style"&&(o[_l]=!0,o.onload=o.onerror=function(){hg(o)}),ft(o),a.head.appendChild(o)}}}function S1(e,t){aa.m(e,t);var n=dr;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+an(a)+'"][href="'+an(e)+'"]',r=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=pr(e)}if(!sn.has(r)&&(e=Pe({rel:"modulepreload",href:e},t),sn.set(r,e),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Co(r)))return}a=n.createElement("link"),yt(a,"link",e),ft(a),n.head.appendChild(a)}}}function A1(e,t,n){aa.S(e,t,n);var a=dr;if(a&&e){var i=Hi(a).hoistableStyles,r=nr(e);t=t||"default";var o=i.get(r);if(!o){var l={loading:0,preload:null};if(o=a.querySelector(Ao(r)))l.loading=5;else{e=Pe({rel:"stylesheet",href:e,"data-precedence":t},n),(n=sn.get(r))&&Vd(e,n);var s=o=a.createElement("link");ft(s),yt(s,"link",e),s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,Cl(o,t,a)}o={type:"stylesheet",instance:o,count:1,state:l},i.set(r,o)}}}function C1(e,t){aa.X(e,t);var n=dr;if(n&&e){var a=Hi(n).hoistableScripts,i=pr(e),r=a.get(i);r||(r=n.querySelector(Co(i)),r||(e=Pe({src:e,async:!0},t),(t=sn.get(i))&&jd(e,t),r=n.createElement("script"),ft(r),yt(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function T1(e,t){aa.M(e,t);var n=dr;if(n&&e){var a=Hi(n).hoistableScripts,i=pr(e),r=a.get(i);r||(r=n.querySelector(Co(i)),r||(e=Pe({src:e,async:!0,type:"module"},t),(t=sn.get(i))&&jd(e,t),r=n.createElement("script"),ft(r),yt(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function Ih(e,t,n,a){var i=(i=ba.current)?co(i):null;if(!i)throw Error(E(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=nr(n.href),t=Hi(i).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=nr(n.href);var r=Hi(i).hoistableStyles,o=r.get(e);if(o||(i=i.ownerDocument||i,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,o),(r=i.querySelector(Ao(e)))?r._p||(o.instance=r,o.state.loading=5):(r=sn.get(e),r||(r={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},sn.set(e,r)),N1(i,e,r,o.state))),t&&a===null)throw Error(E(528,""));return o}if(t&&a!==null)throw Error(E(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=pr(n),t=Hi(i).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(E(444,e))}}function nr(e){return'href="'+an(e)+'"'}function Ao(e){return'link[rel="stylesheet"]['+e+"]"}function Pv(e){return Pe({},e,{"data-precedence":e.precedence,precedence:null})}function N1(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[_l]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[_l]=!0,t.onload=t.onerror=hg.bind(null,t),yt(t,"link",n),ft(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function pr(e){return'[src="'+an(e)+'"]'}function Co(e){return"script[async]"+e}function Ph(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+an(n.href)+'"]');if(a)return t.instance=a,ft(a),a;var i=Pe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),ft(a),yt(a,"style",i),Cl(a,n.precedence,e),t.instance=a;case"stylesheet":i=nr(n.href);var r=e.querySelector(Ao(i));if(r)return t.state.loading|=4,t.instance=r,ft(r),r;a=Pv(n),(i=sn.get(i))&&Vd(a,i),r=(e.ownerDocument||e).createElement("link"),ft(r);var o=r;return o._p=new Promise(function(l,s){o.onload=l,o.onerror=s}),yt(r,"link",a),t.state.loading|=4,Cl(r,n.precedence,e),t.instance=r;case"script":return r=pr(n.src),(i=e.querySelector(Co(r)))?(t.instance=i,ft(i),i):(a=n,(i=sn.get(r))&&(a=Pe({},n),jd(a,i)),e=e.ownerDocument||e,i=e.createElement("script"),ft(i),yt(i,"link",a),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(E(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Cl(a,n.precedence,e));return t.instance}function Cl(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,r=i,o=0;o<a.length;o++){var l=a[o];if(l.dataset.precedence===t)r=l;else if(r!==i)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Vd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function jd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Tl=null;function Vh(e,t,n){if(Tl===null){var a=new Map,i=Tl=new Map;i.set(n,a)}else i=Tl,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var r=n[i];if(!(r[bo]||r[mt]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var o=r.getAttribute(t)||"";o=e+o;var l=a.get(o);l?l.push(r):a.set(o,[r])}}return a}function Gu(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function E1(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function jh(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Vv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function jv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function qh(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=jv(t),e.suspenseyImages.push(t)),e=D1.bind(e),t.decode().then(e,e))}function M1(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=nr(a.href),r=t.querySelector(Ao(i));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=uo.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=r,ft(r);return}r=t.ownerDocument||t,a=Pv(a),(i=sn.get(i))&&Vd(a,i),r=r.createElement("link"),ft(r);var o=r;o._p=new Promise(function(l,s){o.onload=l,o.onerror=s}),yt(r,"link",a),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=uo.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Nl=0;function R1(e,t){return e.stylesheets&&e.count===0&&El(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&El(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&Nl===0&&(Nl=62500*Fy());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&El(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Nl?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function qv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)El(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function uo(){this.count--,qv(this)}function D1(){this.imgCount--,qv(this)}var as=null;function El(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,as=new Map,t.forEach(z1,e),as=null,uo.call(e))}function z1(e,t){if(!(t.state.loading&4)){var n=as.get(e);if(n)var a=n.get(null);else{n=new Map,as.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var o=i[r];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(n.set(o.dataset.precedence,o),a=o)}a&&n.set(null,a)}i=t.instance,o=i.getAttribute("data-precedence"),r=n.get(o)||a,r===a&&n.set(null,i),n.set(o,i),this.count++,a=uo.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),r?r.parentNode.insertBefore(i,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var ar={$$typeof:En,Provider:null,Consumer:null,_currentValue:Xa,_currentValue2:Xa,_threadCount:0};function O1(e,t,n,a,i,r,o,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=cc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=cc(0),this.hiddenUpdates=cc(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function Gv(e,t,n,a,i,r,o,l,s,u,c,p){return e=new O1(e,t,n,o,s,u,c,p,l),t=1,r===!0&&(t|=24),r=Lt(3,null,null,t),e.current=r,r.stateNode=e,t=sd(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:a,isDehydrated:n,cache:t},dd(r),e}function Yv(e){return e?(e=Oi,e):Oi}function Qv(e,t,n,a,i,r){i=Yv(i),a.context===null?a.context=i:a.pendingContext=i,a=ya(t),a.payload={element:n},r=r===void 0?null:r,r!==null&&(a.callback=r),n=wa(e,a,t),n!==null&&(Bt(n,e,t),jr(n,e,t))}function Gh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function qd(e,t){Gh(e,t),(e=e.alternate)&&Gh(e,t)}function Xv(e){if(e.tag===13||e.tag===31){var t=ci(e,67108864);t!==null&&Bt(t,e,67108864),qd(e,67108864)}}function Yh(e){if(e.tag===13||e.tag===31){var t=Kt();t=Zu(t);var n=ci(e,t);n!==null&&Bt(n,e,t),qd(e,t)}}var ir=!0;function _1(e,t,n,a){var i=re.T;re.T=null;var r=Te.p;try{Te.p=2,Gd(e,t,n,a)}finally{Te.p=r,re.T=i}}function L1(e,t,n,a){var i=re.T;re.T=null;var r=Te.p;try{Te.p=8,Gd(e,t,n,a)}finally{Te.p=r,re.T=i}}function Gd(e,t,n,a){if(ir){var i=Yu(a);if(i===null)zc(e,t,a,is,n),Qh(e,a);else if(H1(i,e,t,n,a))a.stopPropagation();else if(Qh(e,a),t&4&&-1<B1.indexOf(e)){for(;i!==null;){var r=lr(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var o=ja(r.pendingLanes);if(o!==0){var l=r;for(l.pendingLanes|=2,l.entangledLanes|=2;o;){var s=1<<31-Ft(o);l.entanglements[1]|=s,o&=~s}Bn(r),(Ce&6)===0&&(Jl=Qt()+500,So(0,!1))}}break;case 31:case 13:l=ci(r,2),l!==null&&Bt(l,r,2),ys(),qd(r,2)}if(r=Yu(a),r===null&&zc(e,t,a,is,n),r===i)break;i=r}i!==null&&a.stopPropagation()}else zc(e,t,a,null,n)}}function Yu(e){return e=$u(e),Yd(e)}var is=null;function Yd(e){if(is=null,e=Ya(e),e!==null){var t=ho(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Jh(t),e!==null)return e;e=null}else if(n===31){if(e=$h(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return is=e,null}function Fv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Z0()){case rg:return 2;case og:return 8;case Ol:case W0:return 32;case lg:return 268435456;default:return 32}default:return 32}}var Qu=!1,Ca=null,Ta=null,Na=null,po=new Map,fo=new Map,da=[],B1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Qh(e,t){switch(e){case"focusin":case"focusout":Ca=null;break;case"dragenter":case"dragleave":Ta=null;break;case"mouseover":case"mouseout":Na=null;break;case"pointerover":case"pointerout":po.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":fo.delete(t.pointerId)}}function Dr(e,t,n,a,i,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:r,targetContainers:[i]},t!==null&&(t=lr(t),t!==null&&Xv(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function H1(e,t,n,a,i){switch(t){case"focusin":return Ca=Dr(Ca,e,t,n,a,i),!0;case"dragenter":return Ta=Dr(Ta,e,t,n,a,i),!0;case"mouseover":return Na=Dr(Na,e,t,n,a,i),!0;case"pointerover":var r=i.pointerId;return po.set(r,Dr(po.get(r)||null,e,t,n,a,i)),!0;case"gotpointercapture":return r=i.pointerId,fo.set(r,Dr(fo.get(r)||null,e,t,n,a,i)),!0}return!1}function Kv(e){var t=Ya(e.target);if(t!==null){var n=ho(t);if(n!==null){if(t=n.tag,t===13){if(t=Jh(n),t!==null){e.blockedOn=t,bf(e.priority,function(){Yh(n)});return}}else if(t===31){if(t=$h(n),t!==null){e.blockedOn=t,bf(e.priority,function(){Yh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ml(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Yu(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Kc=a,n.target.dispatchEvent(a),Kc=null}else return t=lr(n),t!==null&&Xv(t),e.blockedOn=n,!1;t.shift()}return!0}function Xh(e,t,n){Ml(e)&&n.delete(t)}function U1(){Qu=!1,Ca!==null&&Ml(Ca)&&(Ca=null),Ta!==null&&Ml(Ta)&&(Ta=null),Na!==null&&Ml(Na)&&(Na=null),po.forEach(Xh),fo.forEach(Xh)}function cl(e,t){e.blockedOn===t&&(e.blockedOn=null,Qu||(Qu=!0,st.unstable_scheduleCallback(st.unstable_NormalPriority,U1)))}var ul=null;function Fh(e){ul!==e&&(ul=e,st.unstable_scheduleCallback(st.unstable_NormalPriority,function(){ul===e&&(ul=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],i=e[t+2];if(typeof a!="function"){if(Yd(a||n)===null)continue;break}var r=lr(n);r!==null&&(e.splice(t,3),t-=3,du(r,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function rr(e){function t(s){return cl(s,e)}Ca!==null&&cl(Ca,e),Ta!==null&&cl(Ta,e),Na!==null&&cl(Na,e),po.forEach(t),fo.forEach(t);for(var n=0;n<da.length;n++){var a=da[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<da.length&&(n=da[0],n.blockedOn===null);)Kv(n),n.blockedOn===null&&da.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],r=n[a+1],o=i[Ut]||null;if(typeof r=="function")o||Fh(n);else if(o){var l=null;if(r&&r.hasAttribute("formAction")){if(i=r,o=r[Ut]||null)l=o.formAction;else if(Yd(i)!==null)continue}else l=o.action;typeof l=="function"?n[a+1]=l:(n.splice(a,3),a-=3),Fh(n)}}}function Zv(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(o){return i=o})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function Qd(e){this._internalRoot=e}Ss.prototype.render=Qd.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(E(409));var n=t.current,a=Kt();Qv(n,a,e,t,null,null)};Ss.prototype.unmount=Qd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Qv(e.current,2,null,e,null,null),ys(),t[or]=null}};function Ss(e){this._internalRoot=e}Ss.prototype.unstable_scheduleHydration=function(e){if(e){var t=fg();e={blockedOn:null,target:e,priority:t};for(var n=0;n<da.length&&t!==0&&t<da[n].priority;n++);da.splice(n,0,e),n===0&&Kv(e)}};var Kh=Zh.version;if(Kh!=="19.3.1")throw Error(E(527,Kh,"19.3.1"));Te.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(E(188)):(e=Object.keys(e).join(","),Error(E(268,e)));return e=I0(t),e=e!==null?eg(e):null,e=e===null?null:e.stateNode,e};var I1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:re,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(zr=__REACT_DEVTOOLS_GLOBAL_HOOK__,!zr.isDisabled&&zr.supportsFiber))try{go=zr.inject(I1),Xt=zr}catch{}var zr;As.createRoot=function(e,t){if(!Wh(e))throw Error(E(299));var n=!1,a="",i=Rm,r=Dm,o=zm;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Gv(e,1,!1,null,null,n,a,null,i,r,o,Zv),e[or]=t.current,Hd(e),new Qd(t)};As.hydrateRoot=function(e,t,n){if(!Wh(e))throw Error(E(299));var a=!1,i="",r=Rm,o=Dm,l=zm,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(o=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=Gv(e,1,!0,t,n??null,a,i,s,r,o,l,Zv),t.context=Yv(null),n=t.current,a=Kt(),a=Zu(a),i=ya(a),i.callback=null,wa(n,i,a),n=a,t.current.lanes=n,vo(t,n),Bn(t),e[or]=t.current,Hd(e),new Ss(t)};As.version="19.3.1"});var eb=wn((uk,$v)=>{"use strict";function Jv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Jv)}catch(e){console.error(e)}}Jv(),$v.exports=Wv()});var rb=wn(Cs=>{"use strict";var J1=Symbol.for("react.transitional.element"),$1=Symbol.for("react.fragment");function ib(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var i in t)i!=="key"&&(n[i]=t[i])}else n=t;return t=n.ref,{$$typeof:J1,type:e,key:a,ref:t!==void 0?t:null,props:n}}Cs.Fragment=$1;Cs.jsx=ib;Cs.jsxs=ib});var Ve=wn((fk,ob)=>{"use strict";ob.exports=rb()});var fe=de(Tt(),1),n0=de(eb(),1);var Ee=de(Tt(),1);var Hn=de(Tt(),1);function di(e){let t=String(e??"").trim().toLowerCase();return t?t==="read_image"?"readImage":t==="read"||t==="read_file"?"read":t==="grep"||t==="glob"||t.endsWith("_inspect")?"search":t==="write"||t==="write_file"?"write":t==="edit"||t==="edit_file"||t==="apply_patch"?"edit":t==="bash"||t==="pwsh"||t==="exec_command"||t==="write_stdin"||t.startsWith("terminal_")?"commands":t==="run_code"?"code":t==="web_search"?"webSearch":t==="web_fetch"?"webFetch":t==="subagent"||t.startsWith("subagent_")?"subagents":t==="todo_write"||t==="create_goal"||t==="update_goal"||t==="get_goal"?"plan":t==="ask_user_question"||t==="request_user_input"?"questions":"tools":"tools"}function It(e,t=64){let n=e.replace(/\s+/g," ").trim();return n?n.length>t?`${n.slice(0,t-1)}\u2026`:n:""}function Xd(e){let t=e.trim().replace(/^\/Users\/[^/]+\//,"~/");if(t.length<=56)return t;let n=t.split("/").filter(Boolean);return n.length<=3?It(t,56):`\u2026/${n.slice(-3).join("/")}`}function Fd(e){let t=e.trim();try{let n=new URL(t),a=n.pathname&&n.pathname!=="/"?n.pathname:"";return It(`${n.host}${a}`,56)}catch{return It(t,56)}}function P1(e){if(!e)return null;if(typeof e=="object"&&!Array.isArray(e))return e;if(typeof e=="string"){let t=e.trim();if(t.startsWith("{")&&t.endsWith("}"))try{let n=JSON.parse(t);if(n&&typeof n=="object"&&!Array.isArray(n))return n}catch{return null}}return null}function mn(e,t){for(let n of t){let a=e[n];if(typeof a=="string"&&a.trim())return a.trim()}}function No(e,t){if(t==null)return;let n=di(e),a=P1(t);if(a){if(n==="read"||n==="readImage"||n==="write"||n==="edit"){let r=mn(a,["file_path","filePath","path","target_file","filename","file"]);if(r)return Xd(r)}if(n==="search"){let r=mn(a,["pattern","query","glob","path","dir","directory"]);if(r)return It(r)}if(n==="commands"){let r=mn(a,["command","cmd","script","chars","input"]);if(r)return It(r)}if(n==="code"){let r=mn(a,["description","title","label","summary"]);if(r)return It(r);let o=mn(a,["code","script","source"]);if(o){let l=o.split(`
`).map(s=>s.trim()).find(s=>s&&!s.startsWith("#")&&!s.startsWith("//")&&!s.startsWith("/*"));if(l)return It(l)}}if(n==="webSearch"){let r=mn(a,["query","q","search_term"]);if(r)return It(r)}if(n==="webFetch"){let r=mn(a,["url","uri","href"]);if(r)return Fd(r)}if(n==="subagents"){let r=mn(a,["description","task","title","name","prompt"]);if(r)return It(r)}if(n==="plan"){let r=mn(a,["title","goal","summary","description"]);if(r)return It(r)}if(n==="questions"){let r=mn(a,["question","title","header","prompt"]);if(r)return It(r)}let i=mn(a,["file_path","filePath","path","query","pattern","command","cmd","url","description","title","name","summary"]);return i?i.startsWith("http://")||i.startsWith("https://")?Fd(i):i.includes("/")&&!i.includes(" ")?Xd(i):It(i):void 0}if(typeof t=="string"){let i=t.trim();return i?(n==="read"||n==="readImage"||n==="write"||n==="edit")&&i.includes("/")&&!i.includes(" ")?Xd(i):n==="webFetch"&&(i.startsWith("http://")||i.startsWith("https://"))?Fd(i):It(i):void 0}}var V1={read:"\u5DF2\u8BFB\u53D6\u6587\u4EF6",readImage:"\u5DF2\u8BFB\u53D6\u56FE\u7247",write:"\u5DF2\u5199\u5165\u6587\u4EF6",search:"\u5DF2\u641C\u7D22\u4EE3\u7801",edit:"\u4FEE\u6539\u4E86\u6587\u4EF6",commands:"\u6267\u884C\u4E86\u547D\u4EE4",code:"\u8FD0\u884C\u4E86\u4EE3\u7801",webSearch:"\u641C\u7D22\u4E86\u7F51\u9875",webFetch:"\u83B7\u53D6\u4E86\u7F51\u9875",subagents:"\u534F\u8C03\u4E86\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u4E86\u8BA1\u5212",questions:"\u5B8C\u6210\u4E86\u63D0\u95EE",tools:"\u8C03\u7528\u4E86\u5DE5\u5177",context:"\u5DF2\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u5DF2\u5B8C\u6210\u5206\u6790"},j1={read:"Read files",readImage:"Read images",write:"Wrote files",search:"Searched code",edit:"Edited files",commands:"Ran commands",code:"Ran code",webSearch:"Searched the web",webFetch:"Fetched web pages",subagents:"Coordinated subagents",plan:"Updated plan",questions:"Asked questions",tools:"Used tools",context:"Loaded context",thinking:"Finished analyzing"};function To(e){return e&&e.charAt(0).toLowerCase()+e.slice(1)}function Zd(e,t="zh"){let n=t==="en";if(!e||e.length===0)return n?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let a=new Map,i=new Map;e.forEach((c,p)=>{let d=di(c);a.set(d,(a.get(d)??0)+1),i.has(d)||i.set(d,p)});let r=[...a.keys()].sort((c,p)=>{let d=(a.get(p)??0)-(a.get(c)??0);return d!==0?d:(i.get(c)??0)-(i.get(p)??0)}),o=r.slice(0,3),l=r.length>3;if(n){let c=o.map(p=>j1[p]);return c.length===1?c[0]:c.length===2?`${c[0]} and ${To(c[1])}`:l?`${c[0]}, ${To(c[1])}, ${To(c[2])}, etc.`:`${c[0]}, ${To(c[1])}, and ${To(c[2])}`}let s=o.map(c=>V1[c]);if(s.length===1)return s[0];if(s.length===2)return s[0].startsWith("\u5DF2")&&s[1].startsWith("\u5DF2")?`${s[0]}\u548C${s[1].slice(1)}`:`${s[0]}\u3001${s[1]}`;let u=s.join("\u3001");return l?`${u}\u7B49`:u}var q1={read:"\u51C6\u5907\u8BFB\u53D6\u6587\u4EF6",readImage:"\u51C6\u5907\u8BFB\u53D6\u56FE\u7247",search:"\u51C6\u5907\u641C\u7D22\u4EE3\u7801",write:"\u51C6\u5907\u5199\u5165\u6587\u4EF6",edit:"\u51C6\u5907\u4FEE\u6539\u6587\u4EF6",commands:"\u51C6\u5907\u6267\u884C\u547D\u4EE4",code:"\u51C6\u5907\u8FD0\u884C\u4EE3\u7801",webSearch:"\u51C6\u5907\u8054\u7F51\u641C\u7D22",webFetch:"\u51C6\u5907\u83B7\u53D6\u7F51\u9875",subagents:"\u51C6\u5907\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u51C6\u5907\u66F4\u65B0\u8BA1\u5212",questions:"\u51C6\u5907\u63D0\u95EE",tools:"\u51C6\u5907\u8C03\u7528\u5DE5\u5177",context:"\u51C6\u5907\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u51C6\u5907\u601D\u8003"},G1={read:"Preparing to read files",readImage:"Preparing to read images",search:"Preparing to search code",write:"Preparing to write files",edit:"Preparing to edit files",commands:"Preparing to run command",code:"Preparing to run code",webSearch:"Preparing web search",webFetch:"Preparing to fetch page",subagents:"Preparing subagents",plan:"Preparing plan",questions:"Preparing question",tools:"Preparing tool call",context:"Preparing context",thinking:"Preparing to think"},Y1={read:"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6",readImage:"\u6B63\u5728\u8BFB\u53D6\u56FE\u7247",search:"\u6B63\u5728\u641C\u7D22\u4EE3\u7801",write:"\u6B63\u5728\u5199\u5165\u6587\u4EF6",edit:"\u6B63\u5728\u4FEE\u6539\u6587\u4EF6",commands:"\u6B63\u5728\u6267\u884C\u547D\u4EE4",code:"\u6B63\u5728\u8FD0\u884C\u4EE3\u7801",webSearch:"\u6B63\u5728\u8054\u7F51\u641C\u7D22",webFetch:"\u6B63\u5728\u83B7\u53D6\u7F51\u9875",subagents:"\u6B63\u5728\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u6B63\u5728\u66F4\u65B0\u8BA1\u5212",questions:"\u6B63\u5728\u7B49\u5F85\u56DE\u7B54",tools:"\u6B63\u5728\u8C03\u7528\u5DE5\u5177",context:"\u6B63\u5728\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u601D\u8003\u4E2D"},Q1={read:"Reading files",readImage:"Reading image",search:"Searching code",write:"Writing files",edit:"Editing files",commands:"Running command",code:"Running code",webSearch:"Searching web",webFetch:"Fetching page",subagents:"Coordinating subagents",plan:"Updating plan",questions:"Waiting for answer",tools:"Running tool",context:"Loading context",thinking:"Thinking"};function pi(e,t,n=!1,a,i="zh"){let r=i==="en",o=t?It(t,64):"";if(n){let s=r?G1[e]:q1[e];return o?`${s} \xB7 ${o}`:s}if(e==="thinking"){if(a&&a.length>0){let s=Zd(a,i);return r?`${s}, thinking next step`:`${s}\uFF0C\u601D\u8003\u4E0B\u4E00\u6B65`}return r?"Thinking":"\u601D\u8003\u4E2D"}let l=r?Q1[e]:Y1[e];return o?`${l} \xB7 ${o}`:l}var X1={read:"\u8BFB\u53D6\u6587\u4EF6",readImage:"\u8BFB\u53D6\u56FE\u7247",search:"\u641C\u7D22\u4EE3\u7801",write:"\u5199\u5165\u6587\u4EF6",edit:"\u4FEE\u6539\u6587\u4EF6",commands:"\u6267\u884C\u547D\u4EE4",code:"\u8FD0\u884C\u4EE3\u7801",webSearch:"\u8054\u7F51\u641C\u7D22",webFetch:"\u83B7\u53D6\u7F51\u9875",subagents:"\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u8BA1\u5212",questions:"\u53D1\u8D77\u63D0\u95EE",tools:"\u8C03\u7528\u5DE5\u5177",context:"\u4E0A\u4E0B\u6587\u6CE8\u5165",thinking:"\u601D\u8003"},F1={read:"Read file",readImage:"Read image",search:"Search code",write:"Write file",edit:"Edit file",commands:"Run command",code:"Run code",webSearch:"Web search",webFetch:"Fetch page",subagents:"Subagent",plan:"Update plan",questions:"Ask user",tools:"Tool call",context:"Context injection",thinking:"Thinking"};function tb(e,t="zh"){let n=di(e);return n==="tools"&&e.trim()?e.trim():t==="en"?F1[n]:X1[n]}function K1(e,t="zh"){if(e==null||!Number.isFinite(e)||e<0)return"";let n=t==="en";if(e<1e3)return n?"<1s":"\u4E0D\u5230 1 \u79D2";let a=Math.max(1,Math.round(e/1e3));if(a<60)return n?`${a}s`:`${a} \u79D2`;let i=Math.floor(a/60),r=a%60;return n?r>0?`${i}m ${r}s`:`${i}m`:r>0?`${i} \u5206 ${r} \u79D2`:`${i} \u5206`}function nb(e){let t=e.locale??"zh",n=t==="en";if(e.error)return n?"Failed":"\u5904\u7406\u5931\u8D25";let a=K1(e.durationMs,t);return a?n?`Completed in ${a}`:a.startsWith("\u4E0D\u5230")?`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6${a}`:`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6 ${a}`:n?"Completed":"\u5DF2\u5B8C\u6210"}function Z1(e){return e.trim().replace(/^\/Users\/[^/]+\//,"~/")}function W1(e){let t=[],n=new Set,a=/(?:~\/|\/[^\s"'`<>()[\],;:]+\/)?(?:AGENTS|CLAUDE)\.md\b/gi,i;for(;(i=a.exec(e))!==null;){let r=Z1(i[0]);n.has(r)||(n.add(r),t.push(r))}return t}function Kd(e,t,n){let a=e.trim();if(!a)return null;let i=(n??"").toLowerCase();if(i==="runtime-context")return{id:`ctx-${t}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:a};if(i==="skill-catalog"||i==="available_skills"||i==="skills")return{id:`ctx-${t}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:a};if(i==="time-context")return{id:`ctx-${t}-time-context`,label:"time-context",tags:["time-context"],content:a};let r=W1(a);if(r.length>0)return{id:`ctx-${t}-agents`,label:r.join(", "),tags:r,content:a};let o=a.toLowerCase();if(o.includes("runtime-context")||o.includes("runtime context")||o.includes("working directory")&&(o.includes("platform")||o.includes("shell")||o.includes("os"))||o.includes("operating system")&&o.includes("workspace"))return{id:`ctx-${t}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:a};if(o.includes("skill-catalog")||o.includes("available skills")||o.includes("skill.md"))return{id:`ctx-${t}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:a};if(o.includes("time-context")||/\b(?:current\s+(?:date|time)|today'?s\s+date|local\s+time)\b/i.test(a))return{id:`ctx-${t}-time-context`,label:"time-context",tags:["time-context"],content:a};let l=n?n.trim():"system-reminder";return{id:`ctx-${t}-${l.replace(/[^a-z0-9_-]/gi,"").toLowerCase()||"context"}`,label:l,content:a}}function Eo(e){let t=String(e??"");if(!t)return[];let n=[],a=0,i=/<(runtime-context|skill-catalog|time-context|available_skills)\b[^>]*>([\s\S]*?)<\/\1>/gi,r=/<(system-reminder|skill_content)\b([^>]*)>([\s\S]*?)(?:<\/\1>|$)/gi,o;for(;(o=r.exec(t))!==null;){let l=o[1].toLowerCase(),s=o[2]??"",u=(o[3]??"").trim();if(!u)continue;if(l==="skill_content"){let x=/\bname\s*=\s*["']([^"']+)["']/i.exec(s)?.[1]?.trim()||"skill-content";n.push({id:`ctx-${a++}-skill`,label:x,tags:[x],content:u});continue}let c=!1;i.lastIndex=0;let p,d=[];for(;(p=i.exec(u))!==null;){c=!0,d.push([p.index,p.index+p[0].length]);let f=Kd(p[2],a++,p[1]);f&&n.push(f)}if(c){let f="",x=0;for(let[A,m]of d)f+=u.slice(x,A),x=m;f+=u.slice(x);let y=Kd(f,a++);y&&n.push(y)}else{let f=Kd(u,a++);f&&n.push(f)}}return n}function ab(e,t,n=500){let[a,i]=(0,Hn.useState)(e),r=(0,Hn.useRef)(Date.now()),o=(0,Hn.useRef)(e),l=(0,Hn.useRef)(null);return o.current=e,(0,Hn.useEffect)(()=>{let s=()=>{l.current!==null&&(clearTimeout(l.current),l.current=null)};if(!t||n<=0){s(),a!==e&&(r.current=Date.now(),i(e));return}if(e===a){s();return}if(!a){s(),r.current=Date.now(),i(e);return}let u=Date.now()-r.current;if(u>=n){s(),r.current=Date.now(),i(e);return}s();let c=Math.max(16,n-u);return l.current=setTimeout(()=>{l.current=null,r.current=Date.now(),i(o.current)},c),s},[e,t,n,a]),t?a:e}function Mo({active:e=!1,children:t,className:n,as:a="span"}){return Hn.default.createElement(a,{className:n?`dui-shimmer ${n}`:"dui-shimmer","data-active":e?"true":"false"},t)}var z=de(Ve(),1);function Un({size:e=14,className:t}){let n=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dui-spinner ${t}`:"dui-spinner","aria-hidden":"true",focusable:"false",children:n.map((a,i)=>(0,z.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${a} 8 8)`},a))})}function lb({size:e=14,className:t}){return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,z.jsx)("path",{d:"M8 12.75V3.5M4 7.25L8 3.25l4 4",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})})}function sb({size:e=13,className:t}){return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,z.jsx)("path",{d:"M8 3.25v9.25M4 8.75L8 12.75l4-4",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round",strokeLinejoin:"round"})})}function Ro({size:e=12,className:t}){return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,z.jsx)("rect",{x:4,y:4,width:8,height:8,rx:1.6,fill:"currentColor"})})}function cb({size:e=14,className:t}){return(0,z.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,z.jsx)("rect",{x:5.75,y:2.25,width:4.5,height:7.5,rx:2.25,stroke:"currentColor",strokeWidth:1.4}),(0,z.jsx)("path",{d:"M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2M5.75 14h4.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round"})]})}function fr({size:e=14,className:t}){return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,z.jsx)("path",{d:"M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})})}function In({size:e=12,className:t}){return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,z.jsx)("path",{d:"M3.5 8.5l3 3 6-6.5",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})})}function Ts({size:e=12,className:t}){return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,z.jsx)("path",{d:"M6 3.75L10.25 8 6 12.25",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})})}function hr({size:e=12,className:t}){return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,z.jsx)("path",{d:"M3.75 6L8 10.25 12.25 6",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})})}function Do({size:e=14,className:t}){return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,z.jsx)("path",{d:"M3.75 10L8 5.75 12.25 10",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})})}function Ns({size:e=13,className:t}){return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,z.jsx)("path",{d:"M8 3.25v9.5M3.25 8h9.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})})}function ub({size:e=14,className:t}){return(0,z.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,z.jsx)("path",{d:"M2.75 8a5.25 5.25 0 1 0 1.4-3.58L2.75 5.8",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",strokeLinejoin:"round"}),(0,z.jsx)("path",{d:"M2.75 3.25v2.6h2.6",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",strokeLinejoin:"round"}),(0,z.jsx)("path",{d:"M8 5.25V8l2 1.25",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",strokeLinejoin:"round"})]})}function db({size:e=13,className:t}){return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,z.jsx)("path",{d:"M3.25 4.5h9.5M6 4.5V3.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75V4.5M4.5 4.5l.6 8.1a1 1 0 0 0 1 .9h3.8a1 1 0 0 0 1-.9l.6-8.1",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",strokeLinejoin:"round"})})}function pb({size:e=12,className:t}){return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,z.jsx)("path",{d:"M5 3.6v8.8L12.4 8 5 3.6z",fill:"currentColor"})})}function Wd({size:e=11,className:t}){return(0,z.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,z.jsx)("circle",{cx:4.5,cy:4,r:1.5,stroke:"currentColor",strokeWidth:1.3}),(0,z.jsx)("circle",{cx:4.5,cy:12,r:1.5,stroke:"currentColor",strokeWidth:1.3}),(0,z.jsx)("circle",{cx:11.5,cy:8,r:1.5,stroke:"currentColor",strokeWidth:1.3}),(0,z.jsx)("path",{d:"M4.5 5.5v5M4.5 8h5.5",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round"})]})}function Jd({size:e=13,className:t}){return(0,z.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,z.jsx)("rect",{x:5.25,y:5.25,width:8,height:8,rx:1.5,stroke:"currentColor",strokeWidth:1.35}),(0,z.jsx)("path",{d:"M10.75 5.25V3.75a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h1.5",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round"})]})}function fb({size:e=13,className:t}){return(0,z.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,z.jsx)("circle",{cx:8,cy:8,r:6,stroke:"currentColor",strokeWidth:1.45}),(0,z.jsx)("path",{d:"M8 5v3.4M8 11h.01",stroke:"currentColor",strokeWidth:1.55,strokeLinecap:"round"})]})}function hb({size:e=12,className:t}){return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,z.jsx)("path",{d:"M10.8 2.6a3.2 3.2 0 0 0-3.9 4.3L3.1 10.7a1.5 1.5 0 1 0 2.1 2.1l3.8-3.8a3.2 3.2 0 0 0 4.3-3.9l-1.9 1.9-1.6-.4-.4-1.6 1.4-2.4z",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round",strokeLinejoin:"round"})})}function $d({size:e=12,className:t}){return(0,z.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,z.jsx)("path",{d:"M4.25 2.5h5L12.5 5.75v7.75a1 1 0 0 1-1 1h-7.25a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1z",stroke:"currentColor",strokeWidth:1.3,strokeLinejoin:"round"}),(0,z.jsx)("path",{d:"M5.75 8h4.5M5.75 10.5h3",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round"})]})}function ep({size:e=12,className:t}){return(0,z.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,z.jsx)("rect",{x:2.5,y:3,width:11,height:10,rx:1.75,stroke:"currentColor",strokeWidth:1.3}),(0,z.jsx)("circle",{cx:6,cy:6.25,r:1,fill:"currentColor"}),(0,z.jsx)("path",{d:"M3.25 11.25l3-3 2.25 2 2-1.75 2.25 2.75",stroke:"currentColor",strokeWidth:1.25,strokeLinecap:"round",strokeLinejoin:"round"})]})}function gb({size:e=13,className:t}){return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,z.jsx)("path",{d:"M8 2l1.35 3.65L13 7l-3.65 1.35L8 12l-1.35-3.65L3 7l3.65-1.35L8 2z",stroke:"currentColor",strokeWidth:1.3,strokeLinejoin:"round"})})}function Es({size:e=13,className:t}){return(0,z.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,z.jsx)("circle",{cx:7.25,cy:7.25,r:4.5,stroke:"currentColor",strokeWidth:1.4}),(0,z.jsx)("path",{d:"M10.75 10.75L13.5 13.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})]})}function tp({size:e=12,className:t,filled:n=!1}){return(0,z.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,z.jsx)("path",{d:"M5.75 2.75h4.5l-.6 3.6 1.85 1.85v1.05H4.5V8.2l1.85-1.85-.6-3.6z",fill:n?"currentColor":"none",stroke:"currentColor",strokeWidth:1.3,strokeLinejoin:"round"}),(0,z.jsx)("path",{d:"M8 9.25V13.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round"})]})}function mb({size:e=12,className:t}){return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,z.jsx)("path",{d:"M11.2 2.6a1.45 1.45 0 0 1 2.05 2.05L6.1 11.8l-2.85.75.75-2.85 7.2-7.1z",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round",strokeLinejoin:"round"})})}function vb({size:e=12,className:t}){return(0,z.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,z.jsx)("path",{d:"M8 2.5L2.5 5.5 8 8.5l5.5-3L8 2.5z",stroke:"currentColor",strokeWidth:1.3,strokeLinejoin:"round"}),(0,z.jsx)("path",{d:"M2.5 8.25L8 11.25l5.5-3M2.5 10.75L8 13.75l5.5-3",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round",strokeLinejoin:"round"})]})}function np({size:e=14,className:t}){return(0,z.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,z.jsx)("path",{d:"M2.75 9.75v2.5a1.5 1.5 0 0 0 1.5 1.5h7.5a1.5 1.5 0 0 0 1.5-1.5v-2.5",stroke:"currentColor",strokeWidth:1.45,strokeLinecap:"round",strokeLinejoin:"round"}),(0,z.jsx)("path",{d:"M8 2.5v6.75M5.5 6.75L8 9.25l2.5-2.5",stroke:"currentColor",strokeWidth:1.45,strokeLinecap:"round",strokeLinejoin:"round"})]})}function ap({size:e=14,className:t}){return(0,z.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,z.jsx)("circle",{cx:8,cy:8,r:2,stroke:"currentColor",strokeWidth:1.4}),(0,z.jsx)("ellipse",{cx:8,cy:8,rx:5.75,ry:2.75,transform:"rotate(-30 8 8)",stroke:"currentColor",strokeWidth:1.35}),(0,z.jsx)("ellipse",{cx:8,cy:8,rx:5.75,ry:2.75,transform:"rotate(30 8 8)",stroke:"currentColor",strokeWidth:1.35})]})}function bb({size:e=14,className:t}){return(0,z.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,z.jsx)("rect",{x:2.25,y:3,width:11.5,height:10,rx:2,stroke:"currentColor",strokeWidth:1.45}),(0,z.jsx)("path",{d:"M4.75 6.5L7 8.25 4.75 10M8.25 10h2.75",stroke:"currentColor",strokeWidth:1.45,strokeLinecap:"round",strokeLinejoin:"round"})]})}function xb({size:e=14,className:t}){return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,z.jsx)("path",{d:"M5.25 5L2.5 8l2.75 3M10.75 5L13.5 8l-2.75 3M9.1 3.75L6.9 12.25",stroke:"currentColor",strokeWidth:1.45,strokeLinecap:"round",strokeLinejoin:"round"})})}function yb({size:e=14,className:t}){return(0,z.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,z.jsx)("path",{d:"M11.35 2.65a1.5 1.5 0 0 1 2.1 2.1L6.2 12l-3 .75.75-3 7.4-7.1z",stroke:"currentColor",strokeWidth:1.45,strokeLinecap:"round",strokeLinejoin:"round"}),(0,z.jsx)("path",{d:"M9.75 4.25l2 2",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round"})]})}function wb({size:e=14,className:t}){return(0,z.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,z.jsx)("circle",{cx:8,cy:8,r:5.75,stroke:"currentColor",strokeWidth:1.4}),(0,z.jsx)("ellipse",{cx:8,cy:8,rx:2.6,ry:5.75,stroke:"currentColor",strokeWidth:1.3}),(0,z.jsx)("path",{d:"M2.5 8h11",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round"})]})}function ip({size:e=14,className:t}){return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,z.jsx)("path",{d:"M3 4a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 13 4v5.25a1.5 1.5 0 0 1-1.5 1.5H6.5L3.5 13v-2.25A1.5 1.5 0 0 1 3 9.25V4z",stroke:"currentColor",strokeWidth:1.4,strokeLinejoin:"round"})})}var La=de(Tt(),1);var G=de(Ve(),1),ew=/^(?:(dsh-ui)|visual(?:-(svg|html|diagram|chart|dsh-ui))?)(?:\s+(.*))?$/i,kb=/^(?:https?:\/\/|mailto:|#|\/(?!\/))/i,tw=/^\[((?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*)\]$/i;function nw(e){if(!e)return{};let t={},n=/title\s*=\s*(?:"([^"]+)"|'([^']+)'|(\S+))/i.exec(e);n&&(t.title=(n[1]??n[2]??n[3]??"").trim());let a=/caption\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(e);a&&(t.caption=(a[1]??a[2]??"").trim());let i=/height\s*=\s*(\d{2,4})/i.exec(e);return i&&(t.height=Number(i[1])),t}function aw(e,t,n,a){let i=nw(t),r=n.trim(),o=e?e.toLowerCase():void 0;if(!o&&r.startsWith("{")&&r.endsWith("}"))try{let c=JSON.parse(r),p=c.kind;if((p==="svg"||p==="html"||p==="diagram"||p==="chart"||p==="dsh-ui")&&typeof c.content=="string")return{kind:p,title:typeof c.title=="string"?c.title:i.title,caption:typeof c.caption=="string"?c.caption:i.caption,content:c.content,aspectRatio:typeof c.aspectRatio=="string"?c.aspectRatio:void 0,height:typeof c.height=="number"?c.height:i.height,rawLanguage:"visual",closed:a}}catch{}let l=i.title,s=i.caption;if(!l){let c=/^<!--\s*title:\s*(.+?)\s*-->/i.exec(r);c&&(l=c[1].trim())}if(!s){let c=/<!--\s*caption:\s*(.+?)\s*-->/i.exec(r);c&&(s=c[1].trim())}return{kind:o??(/<svg[\s>]/i.test(r)?"svg":"html"),...l?{title:l}:{},...s?{caption:s}:{},content:r,...i.height?{height:i.height}:{},rawLanguage:o==="dsh-ui"?"dsh-ui":e?`visual-${e.toLowerCase()}`:"visual",closed:a}}function rp(e){let t=e.trim();return t.startsWith("|")&&(t=t.slice(1)),t.endsWith("|")&&(t=t.slice(0,-1)),t.split("|").map(n=>n.trim())}function iw(e){let t=e.trim();if(!t.includes("-"))return!1;let n=rp(t);return n.length>0&&n.every(a=>/^:?-{2,}:?$/.test(a))}function rw(e){let t=e,n="";for(;t.length>0;){let a=t[t.length-1];if(/[.,;:!?'"，。；：！？、]/.test(a)){n=a+n,t=t.slice(0,-1);continue}if(a===")"){let i=(t.match(/\(/g)||[]).length;if((t.match(/\)/g)||[]).length>i){n=a+n,t=t.slice(0,-1);continue}}if(a==="]"){let i=(t.match(/\[/g)||[]).length;if((t.match(/\]/g)||[]).length>i){n=a+n,t=t.slice(0,-1);continue}}break}return{url:t,trailing:n}}function ow(e){let t=String(e??"").replace(/\r\n/g,`
`).split(`
`),n=[],a=0;for(;a<t.length;){let i=t[a]??"",r=i.trim();if(!r){a+=1;continue}let o=/^(`{3,}|~{3,})\s*(.*)$/.exec(r);if(o){let u=o[1],c=u[0],p=u.length,d=(o[2]??"").trim(),f=[],x=!1;for(a+=1;a<t.length;){let A=(t[a]??"").trim();if(A.startsWith(c.repeat(p))&&A.replace(new RegExp(`\\${c}`,"g"),"").trim()===""){x=!0,a+=1;break}f.push(t[a]??""),a+=1}let y=ew.exec(d);if(y){let A=y[1]||y[2],m=y[3];n.push({type:"visual",payload:aw(A,m,f.join(`
`),x)})}else n.push({type:"code",lang:d.split(/\s+/)[0]||"",code:f.join(`
`),closed:x});continue}if(r.startsWith("$$")){let u=/^\$\$(.+)\$\$$/.exec(r);if(u){n.push({type:"math",latex:u[1].trim()}),a+=1;continue}let c=[],p=r.slice(2).trim();for(p&&c.push(p),a+=1;a<t.length;){let d=(t[a]??"").trim();if(d.endsWith("$$")){let f=d.slice(0,-2).trim();f&&c.push(f),a+=1;break}c.push(t[a]??""),a+=1}n.push({type:"math",latex:c.join(`
`).trim()});continue}if(r.startsWith("\\[")){let u=/^\\\[(.+)\\\]$/.exec(r);if(u){n.push({type:"math",latex:u[1].trim()}),a+=1;continue}let c=[],p=r.slice(2).trim();for(p&&c.push(p),a+=1;a<t.length;){let d=(t[a]??"").trim();if(d.endsWith("\\]")){let f=d.slice(0,-2).trim();f&&c.push(f),a+=1;break}c.push(t[a]??""),a+=1}n.push({type:"math",latex:c.join(`
`).trim()});continue}if(/^(?:---+|\*\*\*+|___+)$/.test(r)){n.push({type:"hr"}),a+=1;continue}let l=/^(#{1,4})\s+(.+)$/.exec(r);if(l){n.push({type:"heading",level:Math.min(4,l[1].length),text:l[2].trim()}),a+=1;continue}if(/^>\s?/.test(r)){let u=[];for(;a<t.length&&/^>\s?/.test((t[a]??"").trim());)u.push((t[a]??"").trim().replace(/^>\s?/,"")),a+=1;n.push({type:"blockquote",lines:u});continue}if(r.includes("|")&&a+1<t.length&&iw(t[a+1]??"")){let u=rp(i);a+=2;let c=[];for(;a<t.length;){let p=(t[a]??"").trim();if(!p||!p.includes("|"))break;c.push(rp(p)),a+=1}n.push({type:"table",headers:u,rows:c});continue}if(/^\s*[-*•]\s+/.test(i)){let u=[];for(;a<t.length&&/^\s*[-*•]\s+/.test(t[a]??"");)u.push((t[a]??"").replace(/^\s*[-*•]\s+/,"")),a+=1;n.push({type:"ul",items:u});continue}if(/^\s*\d+[.)]\s+/.test(i)){let u=[];for(;a<t.length&&/^\s*\d+[.)]\s+/.test(t[a]??"");)u.push((t[a]??"").replace(/^\s*\d+[.)]\s+/,"")),a+=1;n.push({type:"ol",items:u});continue}let s=[i];for(a+=1;a<t.length;){let u=t[a]??"",c=u.trim();if(!c||/^(`{3,}|~{3,})/.test(c)||c.startsWith("$$")||c.startsWith("\\[")||/^(#{1,4})\s+/.test(c)||/^>\s?/.test(c)||/^\s*[-*•]\s+/.test(u)||/^\s*\d+[.)]\s+/.test(u)||/^(?:---+|\*\*\*+|___+)$/.test(c))break;s.push(u),a+=1}n.push({type:"paragraph",text:s.join(`
`)})}return n}function lw(e){let t=[],n=/(`[^`\n]+`|\[\[[^\]\n]+?\]\]|\[(?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*\]|\[[^\]\n]+\]\([^)\n]+\)|\\\((?:[^\\\n]|\\(?!\)))+?\\\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+?(?<!\s)\*|\$(?!\$)(?!\s)[^$\n]+?(?<!\s)\$|https?:\/\/[^\s<>"\u3000-\u303f\uff00-\uffef\u4e00-\u9fff]+)/gi,a=0,i;for(;(i=n.exec(e))!==null;){i.index>a&&t.push({type:"text",value:e.slice(a,i.index)});let r=i[0];if(r.startsWith("`")&&r.endsWith("`"))t.push({type:"code",value:r.slice(1,-1)});else if(r.startsWith("[[")&&r.endsWith("]]")){let o=r.slice(2,-2),l=o.indexOf("|"),s=(l>=0?o.slice(0,l):o).trim(),u=(l>=0?o.slice(l+1):o).trim();s?t.push({type:"citation",citation:{kind:"note",raw:r,noteRef:s,label:u||s}}):t.push({type:"text",value:r})}else if(tw.test(r)){let l=r.slice(1,-1).split(/\s*[,，、;；]\s*/).filter(Boolean),s=[];for(let u of l){let c=/(\d+)/.exec(u);c&&s.push(Number(c[1]))}if(s.length===1)t.push({type:"citation",citation:{kind:"page",raw:r,page:s[0],label:`p.${s[0]}`}});else if(s.length>1)for(let u of s)t.push({type:"citation",citation:{kind:"page",raw:`[p.${u}]`,page:u,label:`p.${u}`}});else t.push({type:"text",value:r})}else if(r.startsWith("[")&&r.includes("](")&&r.endsWith(")")){let o=r.indexOf("]("),l=r.slice(1,o),s=r.slice(o+2,-1).trim();kb.test(s)?t.push({type:"link",label:l,href:s}):t.push({type:"text",value:l})}else if(r.startsWith("\\(")&&r.endsWith("\\)")){let o=r.slice(2,-2).trim();o?t.push({type:"math",value:o}):t.push({type:"text",value:r})}else if(r.startsWith("**")&&r.endsWith("**"))t.push({type:"bold",value:r.slice(2,-2)});else if(r.startsWith("~~")&&r.endsWith("~~"))t.push({type:"strike",value:r.slice(2,-2)});else if(r.startsWith("*")&&r.endsWith("*"))t.push({type:"italic",value:r.slice(1,-1)});else if(r.startsWith("$")&&r.endsWith("$")){let o=r.slice(1,-1);/^\d[\d.,]*(\s+(to|and|-|–)\s+)?/i.test(o)&&!/[\\^_=+\-*/(){}]/.test(o)?t.push({type:"text",value:r}):t.push({type:"math",value:o})}else if(/^https?:\/\//i.test(r)){let{url:o,trailing:l}=rw(r);o&&kb.test(o)?(t.push({type:"link",label:o,href:o}),l&&t.push({type:"text",value:l})):t.push({type:"text",value:r})}else t.push({type:"text",value:r});a=i.index+r.length}return a<e.length&&t.push({type:"text",value:e.slice(a)}),t}function sw(e,t){let n=globalThis?.katex;if(!n||typeof n.renderToString!="function")return null;try{let a=n.renderToString(e,{displayMode:t,throwOnError:!0,strict:!1});return typeof a=="string"&&a.length>0&&!a.includes("katex-error")?a:null}catch{return null}}function cw(e){return e.replace(/<script[\s\S]*?<\/script>/gi,"").replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,"").replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,"").replace(/javascript\s*:/gi,"")}function uw({payload:e,locale:t}){return(0,G.jsx)("div",{className:"dui-tray dui-visual-skeleton",role:"status","aria-live":"polite",children:(0,G.jsxs)("div",{className:"dui-tray-inner dui-visual-skeleton-inner",children:[(0,G.jsxs)("div",{className:"dui-visual-skeleton-row",children:[(0,G.jsx)(Un,{size:13,className:"dui-activity-spinner"}),(0,G.jsx)("span",{className:"dui-visual-skeleton-label",children:e.title?t==="en"?`Generating visual view: ${e.title}\u2026`:`\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\uFF1A${e.title}\u2026`:t==="en"?"Generating visual view\u2026":"\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\u2026"})]}),(0,G.jsxs)("div",{className:"dui-visual-skeleton-bars","aria-hidden":"true",children:[(0,G.jsx)("span",{className:"dui-skeleton-line",style:{width:"78%"}}),(0,G.jsx)("span",{className:"dui-skeleton-line",style:{width:"54%"}})]})]})})}function dw({payload:e,locale:t}){let[n,a]=(0,La.useState)(!1),i=(0,La.useMemo)(()=>e.kind==="svg"?cw(e.content):"",[e.kind,e.content]),r=()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(e.content).then(()=>{a(!0),window.setTimeout(()=>a(!1),1600)})};return(0,G.jsxs)("div",{className:"dui-tray dui-visual-fallback",children:[(0,G.jsxs)("div",{className:"dui-tray-head",children:[(0,G.jsxs)("div",{className:"dui-visual-fallback-meta",children:[(0,G.jsx)("span",{className:"dui-pill",children:e.kind.toUpperCase()}),e.title&&(0,G.jsx)("span",{className:"dui-visual-fallback-title",children:e.title})]}),(0,G.jsx)("button",{type:"button",className:"dui-icon-btn","aria-label":t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",title:t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",onClick:r,children:n?(0,G.jsx)(In,{size:12}):(0,G.jsx)(Jd,{size:12})})]}),(0,G.jsxs)("div",{className:"dui-tray-inner dui-visual-fallback-body",children:[e.kind==="svg"&&/<svg[\s>]/i.test(i)?(0,G.jsx)("div",{className:"dui-visual-svg-stage",dangerouslySetInnerHTML:{__html:i}}):e.kind==="html"?(0,G.jsx)("iframe",{className:"dui-visual-iframe",sandbox:"allow-scripts",title:e.title||"Visual preview",style:{height:e.height?`${Math.min(640,Math.max(160,e.height))}px`:"260px"},srcDoc:e.content}):(0,G.jsx)("pre",{className:"dui-md-pre",children:(0,G.jsx)("code",{children:e.content})}),e.caption&&(0,G.jsx)("p",{className:"dui-visual-caption",children:e.caption})]})]})}function pw({lang:e,code:t,locale:n}){let[a,i]=(0,La.useState)(!1);return(0,G.jsxs)("div",{className:"dui-md-codewrap",children:[(0,G.jsxs)("div",{className:"dui-md-codebar",children:[(0,G.jsx)("span",{className:"dui-mono dui-md-codelang",children:e||"code"}),(0,G.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":n==="en"?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).then(()=>{i(!0),window.setTimeout(()=>i(!1),1600)})},children:[a?(0,G.jsx)(In,{size:11}):(0,G.jsx)(Jd,{size:11}),(0,G.jsx)("span",{children:a?n==="en"?"Copied":"\u5DF2\u590D\u5236":n==="en"?"Copy":"\u590D\u5236"})]})]}),(0,G.jsx)("pre",{className:"dui-md-pre",children:(0,G.jsx)("code",{children:t})})]})}function gr({text:e,className:t,locale:n="zh",streaming:a=!1,renderMath:i,renderVisualBlock:r,onCitationClick:o}){let l=(0,La.useMemo)(()=>ow(e),[e]),s=(p,d)=>{if(i)try{let f=i(p,d);if(f!=null)return f}catch{}else{let f=sw(p,d);if(f)return(0,G.jsx)("span",{className:"dui-md-katex",dangerouslySetInnerHTML:{__html:f}})}return d?(0,G.jsx)("pre",{className:"dui-md-pre",children:(0,G.jsx)("code",{children:p})}):(0,G.jsx)("code",{className:"dui-md-code",children:p})},u=(p,d=0)=>lw(p).map((x,y)=>{switch(x.type){case"text":return(0,G.jsx)(La.default.Fragment,{children:x.value},y);case"code":return(0,G.jsx)("code",{className:"dui-md-code",children:x.value},y);case"bold":return(0,G.jsx)("strong",{children:d<3?u(x.value,d+1):x.value},y);case"italic":return(0,G.jsx)("em",{children:d<3?u(x.value,d+1):x.value},y);case"strike":return(0,G.jsx)("del",{children:d<3?u(x.value,d+1):x.value},y);case"math":return(0,G.jsx)("span",{className:"dui-md-math-inline",children:s(x.value,!1)},y);case"link":return(0,G.jsx)("a",{className:"dui-md-link",href:x.href,target:x.href.startsWith("#")?void 0:"_blank",rel:"noopener noreferrer",children:x.label},y);case"citation":{let A=x.citation;return(0,G.jsx)("button",{type:"button",className:"dui-citation-pill dui-num","data-kind":A.kind,title:A.kind==="page"?`${n==="en"?"Jump to page":"\u8DF3\u8F6C\u5230\u7B2C"} ${A.page}`:A.noteRef,onClick:()=>o?.(A),children:A.label},y)}}}),c=0;return(0,G.jsx)("div",{className:t?`dui-md ${t}`:"dui-md",children:l.map((p,d)=>{switch(p.type){case"heading":{let f=`dui-md-heading dui-md-h${p.level}`;return(0,G.jsx)("p",{className:f,role:"heading","aria-level":p.level+1,children:u(p.text)},d)}case"paragraph":return(0,G.jsx)("p",{className:"dui-md-p",children:u(p.text)},d);case"code":return(0,G.jsx)(pw,{lang:p.lang,code:p.code,locale:n},d);case"visual":{let f=c++;return a&&p.payload.closed===!1?(0,G.jsx)("div",{className:"dui-md-visual",children:(0,G.jsx)(uw,{payload:p.payload,locale:n})},d):(0,G.jsx)("div",{className:"dui-md-visual",children:r?r(p.payload,f):(0,G.jsx)(dw,{payload:p.payload,locale:n})},d)}case"math":return(0,G.jsx)("div",{className:"dui-md-math-block",children:s(p.latex,!0)},d);case"ul":return(0,G.jsx)("ul",{className:"dui-md-list",children:p.items.map((f,x)=>(0,G.jsx)("li",{children:u(f)},x))},d);case"ol":return(0,G.jsx)("ol",{className:"dui-md-list",children:p.items.map((f,x)=>(0,G.jsx)("li",{children:u(f)},x))},d);case"blockquote":return(0,G.jsx)("div",{className:"dui-md-quote",role:"note",children:p.lines.map((f,x)=>(0,G.jsx)("p",{className:"dui-md-p",children:u(f)},x))},d);case"table":return(0,G.jsx)("div",{className:"dui-md-table-wrap",children:(0,G.jsxs)("table",{className:"dui-md-table",children:[(0,G.jsx)("thead",{children:(0,G.jsx)("tr",{children:p.headers.map((f,x)=>(0,G.jsx)("th",{children:u(f)},x))})}),(0,G.jsx)("tbody",{children:p.rows.map((f,x)=>(0,G.jsx)("tr",{children:f.map((y,A)=>(0,G.jsx)("td",{children:u(y)},A))},x))})]})},d);case"hr":return(0,G.jsx)("hr",{className:"dui-md-hr"},d)}})})}var $e=de(Tt(),1);var K=de(Ve(),1),fw=["pinned","today","yesterday","last7days","older"];function Sb(e){if(e==null||e==="")return null;let t=typeof e=="number"?e:Date.parse(e);return Number.isFinite(t)?t:null}function hw(e,t){let n=t==="en";switch(e){case"pinned":return n?"Pinned":"\u7F6E\u9876";case"today":return n?"Today":"\u4ECA\u5929";case"yesterday":return n?"Yesterday":"\u6628\u5929";case"last7days":return n?"Last 7 days":"\u8FD1 7 \u5929";case"older":return n?"Older":"\u66F4\u65E9"}}function zo(e,t="\u65B0\u5BF9\u8BDD"){let n=String(e??"");if(!n.trim())return t;n=n.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi," ").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi," ").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi," ").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi," ").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi," ");let a=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*([\s\S]+)$/.exec(n);return a&&a[1].trim()&&(n=a[1]),n=n.replace(/(?:`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:`{3,}|~{3,})/g," ").replace(/(?:`{3,}|~{3,})[^\n]*[\s\S]*$/g," "),n=n.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]]+)\]\]/g,"$1").replace(/!\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/`([^`]+)`/g,"$1").replace(/^[#>\s\-*•]+/gm,"").replace(/^\s*\d+[.)]\s+/gm,"").replace(/(\*\*|__|~~|\*|_)/g,"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(),n?n.length<=48?n:`${n.slice(0,47).trimEnd()}\u2026`:t}function gw(e,t){let n=Sb(e);if(n===null)return e?String(e):"";let a=Math.max(0,Math.floor((Date.now()-n)/1e3));if(a<45)return t==="en"?"Just now":"\u521A\u521A";let i=Math.floor(a/60);if(i<60)return t==="en"?`${i}m ago`:`${i} \u5206\u949F\u524D`;let r=Math.floor(i/60);if(r<24)return t==="en"?`${r}h ago`:`${r} \u5C0F\u65F6\u524D`;let o=Math.floor(r/24);if(o===1)return t==="en"?"Yesterday":"\u6628\u5929";if(o<7)return t==="en"?`${o}d ago`:`${o} \u5929\u524D`;let l=new Date(n);return`${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")}`}function mw(e,t){let n=t?.locale??"zh",a=t?.nowMs??Date.now(),i=new Date(a),r=new Date(i.getFullYear(),i.getMonth(),i.getDate()).getTime(),o=r-864e5,l=r-7*864e5,s={pinned:[],today:[],yesterday:[],last7days:[],older:[]};e.forEach((c,p)=>{let d=Sb(c.updatedAt),f={item:c,ts:d??-1/0,idx:p};c.pinned?s.pinned.push(f):d!==null&&d>=r?s.today.push(f):d!==null&&d>=o?s.yesterday.push(f):d!==null&&d>=l?s.last7days.push(f):s.older.push(f)});let u=[];for(let c of fw){let p=s[c];p.length!==0&&(p.sort((d,f)=>f.ts!==d.ts?f.ts-d.ts:d.idx-f.idx),u.push({key:c,label:hw(c,n),items:p.map(d=>d.item)}))}return u}function Ab({sessions:e,activeSessionId:t,locale:n="zh",scopeFilters:a,activeScopeFilter:i,onScopeFilterChange:r,onSelectSession:o,onNewSession:l,onDeleteSession:s,onRenameSession:u,onTogglePinSession:c,onClose:p,pageSize:d=25,nowMs:f,className:x}){let y=n==="en",A=Math.max(1,Math.floor(d)),[m,h]=(0,$e.useState)(""),[g,v]=(0,$e.useState)(A),[w,T]=(0,$e.useState)(-1),[M,R]=(0,$e.useState)(null),[j,C]=(0,$e.useState)(""),[X,Y]=(0,$e.useState)(null),O=(0,$e.useRef)(null),J=(0,$e.useRef)(null),_=(0,$e.useRef)(null);(0,$e.useEffect)(()=>{v(A),T(-1)},[m,i,A]),(0,$e.useEffect)(()=>{M&&J.current&&(J.current.focus(),J.current.select())},[M]),(0,$e.useEffect)(()=>{X&&_.current&&_.current.focus()},[X]);let U=(0,$e.useMemo)(()=>{let L=m.trim().toLowerCase();return L?e.filter(P=>{let ae=zo(P.title,"").toLowerCase(),ue=(P.title||"").toLowerCase(),be=(P.preview||"").toLowerCase(),B=(P.scopeLabel||"").toLowerCase();return ae.includes(L)||ue.includes(L)||be.includes(L)||B.includes(L)}):e},[e,m]),$=(0,$e.useMemo)(()=>mw(U,{locale:n,nowMs:f}),[U,n,f]),{visibleGroups:ie,flatVisibleItems:oe,totalMatchedCount:xe,remainingCount:me}=(0,$e.useMemo)(()=>{let L=[],P=[],ae=g,ue=0;for(let be of $){if(ue+=be.items.length,ae<=0)continue;let B=be.items.slice(0,ae);B.length>0&&(P.push({key:be.key,label:be.label,totalInGroup:be.items.length,items:B}),L.push(...B),ae-=B.length)}return{visibleGroups:P,flatVisibleItems:L,totalMatchedCount:ue,remainingCount:Math.max(0,ue-L.length)}},[$,g]),S=(0,$e.useCallback)(L=>{let P=j.trim();R(null),P&&u&&u(L,P)},[j,u]),H=(0,$e.useCallback)(L=>{Y(null),R(L.id),C(zo(L.title,y?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"))},[y]),ne=L=>{if(M){L.key==="Escape"&&(L.preventDefault(),L.stopPropagation(),R(null));return}if(X){L.key==="Escape"&&(L.preventDefault(),L.stopPropagation(),Y(null));return}if(L.key==="ArrowDown"){if(oe.length===0)return;L.preventDefault(),T(P=>(P+1)%oe.length)}else if(L.key==="ArrowUp"){if(oe.length===0)return;L.preventDefault(),T(P=>P<=0?oe.length-1:P-1)}else if(L.key==="Enter"&&w>=0&&w<oe.length){let P=oe[w];P&&(L.preventDefault(),o?.(P.id),p?.())}else L.key==="Escape"&&(L.preventDefault(),L.stopPropagation(),m?h(""):p?.())},Ae=0;return(0,K.jsxs)("div",{className:x?`dui-history-panel ${x}`:"dui-history-panel",role:"dialog","aria-label":y?"Conversation history":"\u5386\u53F2\u5BF9\u8BDD\u5217\u8868",onKeyDown:ne,children:[(0,K.jsxs)("div",{className:"dui-history-drawer-head",children:[(0,K.jsxs)("div",{className:"dui-history-drawer-head-left",children:[(0,K.jsx)("span",{className:"dui-history-drawer-title",children:y?"History":"\u5386\u53F2\u5BF9\u8BDD"}),e.length>0&&(0,K.jsx)("span",{className:"dui-history-count dui-num",children:e.length})]}),l&&(0,K.jsxs)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{p?.(),l()},children:[(0,K.jsx)(Ns,{size:12}),(0,K.jsx)("span",{children:y?"New chat":"\u65B0\u5EFA\u5BF9\u8BDD"})]})]}),(0,K.jsxs)("div",{className:"dui-history-controls",children:[(0,K.jsxs)("div",{className:"dui-history-search-box",children:[(0,K.jsx)(Es,{size:13,className:"dui-history-search-icon"}),(0,K.jsx)("input",{ref:O,type:"text",className:"dui-history-search-input",value:m,placeholder:y?"Search conversations\u2026":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD\u2026","aria-label":y?"Search conversations":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD",onChange:L=>h(L.target.value)}),m&&(0,K.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":y?"Clear search":"\u6E05\u9664\u641C\u7D22",onClick:()=>{h(""),O.current?.focus()},children:(0,K.jsx)(fr,{size:11})})]}),a&&a.length>0&&(0,K.jsx)("div",{className:"dui-history-scopes",role:"tablist","aria-label":y?"Filter by scope":"\u6309\u8303\u56F4\u7B5B\u9009",children:a.map(L=>{let P=L.id===i;return(0,K.jsx)("button",{type:"button",role:"tab","aria-selected":P,className:"dui-history-scope-pill","data-active":P?"true":void 0,onClick:()=>r?.(L.id),children:L.label},L.id)})})]}),(0,K.jsx)("div",{className:"dui-history-list",role:"listbox","aria-label":y?"Conversations":"\u5BF9\u8BDD\u5217\u8868",children:e.length===0?(0,K.jsx)("div",{className:"dui-history-empty",children:y?"No past conversations yet.":"\u6682\u65E0\u5386\u53F2\u5BF9\u8BDD"}):xe===0?(0,K.jsxs)("div",{className:"dui-history-empty",children:[(0,K.jsx)("p",{className:"dui-history-empty-text",children:y?"No matching conversations.":"\u672A\u627E\u5230\u5339\u914D\u7684\u5BF9\u8BDD"}),m&&(0,K.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{h(""),O.current?.focus()},children:y?"Clear search":"\u6E05\u9664\u641C\u7D22"})]}):(0,K.jsxs)(K.Fragment,{children:[ie.map(L=>(0,K.jsxs)("div",{className:"dui-history-group","data-group":L.key,children:[(0,K.jsxs)("div",{className:"dui-history-group-head",children:[(0,K.jsx)("span",{className:"dui-history-group-label",children:L.label}),(0,K.jsx)("span",{className:"dui-history-group-count dui-num",children:L.totalInGroup})]}),L.items.map(P=>{let ae=Ae++,ue=P.id===t||!!P.active,be=ae===w,B=M===P.id,ee=X===P.id,Z=zo(P.title,y?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"),et=gw(P.updatedAt,n),q=typeof P.messageCount=="number"&&P.messageCount>0?y?`${P.messageCount}`:`${P.messageCount} \u6761`:null;return(0,K.jsx)("div",{className:"dui-history-item","data-active":ue?"true":void 0,"data-highlighted":be?"true":void 0,"data-confirming":ee?"true":void 0,role:"option","aria-selected":ue,onMouseEnter:()=>T(ae),children:B?(0,K.jsxs)("div",{className:"dui-history-rename-row",children:[(0,K.jsx)("input",{ref:J,type:"text",className:"dui-history-rename-input",value:j,"aria-label":y?"Rename conversation":"\u91CD\u547D\u540D\u5BF9\u8BDD",onChange:I=>C(I.target.value),onBlur:()=>S(P.id),onKeyDown:I=>{I.nativeEvent.isComposing||(I.key==="Enter"?(I.preventDefault(),S(P.id)):I.key==="Escape"&&(I.preventDefault(),I.stopPropagation(),R(null)))}}),(0,K.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":y?"Save title":"\u4FDD\u5B58\u6807\u9898",onMouseDown:I=>I.preventDefault(),onClick:()=>S(P.id),children:(0,K.jsx)(In,{size:12})})]}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("button",{type:"button",className:"dui-history-item-main",onClick:()=>{Y(null),o?.(P.id),p?.()},children:[(0,K.jsxs)("div",{className:"dui-history-item-top",children:[(0,K.jsxs)("span",{className:"dui-history-item-title-wrap",children:[P.pinned&&(0,K.jsx)(tp,{size:11,filled:!0,className:"dui-history-pin-badge"}),(0,K.jsx)("span",{className:"dui-history-item-title",title:Z,children:Z})]}),(0,K.jsxs)("span",{className:"dui-history-item-meta dui-num",children:[q&&(0,K.jsx)("span",{className:"dui-history-item-count",children:q}),et&&(0,K.jsx)("span",{className:"dui-history-item-time",children:et})]})]}),(P.preview||P.scopeLabel)&&(0,K.jsxs)("div",{className:"dui-history-item-sub",children:[P.scopeLabel&&(0,K.jsx)("span",{className:"dui-history-item-scope",children:P.scopeLabel}),P.preview&&(0,K.jsx)("span",{className:"dui-history-item-preview",children:P.preview})]})]}),ee?(0,K.jsxs)("div",{className:"dui-history-delete-confirm",children:[(0,K.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-danger",onClick:I=>{I.stopPropagation(),Y(null),s?.(P.id)},children:y?"Confirm":"\u786E\u8BA4"}),(0,K.jsx)("button",{ref:_,type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:I=>{I.stopPropagation(),Y(null)},children:y?"Cancel":"\u53D6\u6D88"})]}):(c||u||s)&&(0,K.jsxs)("div",{className:"dui-history-item-actions",children:[c&&(0,K.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":P.pinned?y?`Unpin ${Z}`:`\u53D6\u6D88\u7F6E\u9876 ${Z}`:y?`Pin ${Z}`:`\u7F6E\u9876 ${Z}`,title:P.pinned?y?"Unpin":"\u53D6\u6D88\u7F6E\u9876":y?"Pin":"\u7F6E\u9876",onClick:I=>{I.stopPropagation(),c(P.id,!P.pinned)},children:(0,K.jsx)(tp,{size:11,filled:!!P.pinned})}),u&&(0,K.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${y?"Rename":"\u91CD\u547D\u540D"} ${Z}`,title:y?"Rename":"\u91CD\u547D\u540D",onClick:I=>{I.stopPropagation(),H(P)},children:(0,K.jsx)(mb,{size:11})}),s&&(0,K.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${y?"Delete":"\u5220\u9664"} ${Z}`,title:y?"Delete conversation":"\u5220\u9664\u6B64\u5BF9\u8BDD",onClick:I=>{I.stopPropagation(),R(null),Y(P.id)},children:(0,K.jsx)(db,{size:11})})]})]})},P.id)})]},L.key)),me>0&&(0,K.jsx)("div",{className:"dui-history-more-wrap",children:(0,K.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle dui-history-more-btn dui-num",onClick:()=>v(L=>L+A),children:y?`Load more (${me} remaining)`:`\u52A0\u8F7D\u66F4\u591A\uFF08\u5269\u4F59 ${me} \u6761\uFF09`})})]})})]})}var ct=de(Tt(),1);var Q=de(Ve(),1),vw=new Set(["pending","active","paused","blocked","done","retired"]),lp=["done","active","pending","blocked"];function op(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function bw(e){return typeof e=="string"&&vw.has(e)?e:"pending"}function xw(e){return Array.isArray(e)&&e.length===2&&typeof e[0]=="number"&&Number.isFinite(e[0])&&e[0]>=0&&typeof e[1]=="number"&&Number.isFinite(e[1])&&e[1]>0?[e[0],e[1]]:[0,1]}function sp(e){if(!op(e)||!Array.isArray(e.trees))return null;let t=[];for(let n of e.trees){if(!op(n)||typeof n.id!="string")continue;let a=[];if(Array.isArray(n.tasks))for(let i of n.tasks)!op(i)||typeof i.id!="string"||typeof i.title!="string"||a.push({id:i.id,parent:typeof i.parent=="string"?i.parent:null,title:i.title,description:typeof i.description=="string"?i.description:"",status:bw(i.status),done:xw(i.done),timeShare:typeof i.timeShare=="number"&&i.timeShare>0?i.timeShare:1,remaining:typeof i.remaining=="number"&&i.remaining>=0?i.remaining:void 0,mode:i.mode==="parallel"?"parallel":"serial",note:typeof i.note=="string"?i.note:"",details:typeof i.details=="string"?i.details:""});t.push({id:n.id,title:typeof n.title=="string"?n.title:void 0,tasks:a,createdAt:typeof n.createdAt=="number"?n.createdAt:void 0})}return{trees:t,activeTreeId:typeof e.activeTreeId=="string"?e.activeTreeId:null,error:typeof e.error=="string"?e.error:null}}function Cb(e){return e==="active"||e==="blocked"?e:"pending"}function yw(e){let t=new Map;for(let r of e){if(r.status==="retired")continue;let o=t.get(r.parent);o?o.push(r):t.set(r.parent,[r])}let n=new Map,a=new Set,i=(r,o)=>{if(a.has(r))return;a.add(r);let l=t.get(r);if(!l||l.length===0)return;let s=l.map(g=>{let v=g.done??[0,1],w=i(g.id,g.mode??"serial");if(w)return n.set(g.id,w),{task:g,measure:w};let T=g.status==="done"?1:Math.min(1,v[0]/v[1]),M={done:T,active:0,pending:0,blocked:0};M[Cb(g.status)]=1-T;let R={progress:T,status:g.status,remaining:g.status==="done"?0:g.remaining??null,parts:M};return n.set(g.id,R),{task:g,measure:R}}),u=Math.max(...l.map(g=>g.timeShare??1)),c=s.reduce((g,{task:v})=>g+(v.timeShare??1)/u,0),p=s.map(({measure:g})=>g.status),d=p.every(g=>g==="done")?"done":p.includes("active")?"active":p.includes("blocked")?"blocked":p.includes("paused")?"paused":"pending",f=d==="done"?1:Math.min(.9999,s.reduce((g,{task:v,measure:w})=>g+(v.timeShare??1)/u*w.progress,0)/Math.max(1e-4,c)),x=s.map(({measure:g})=>g.remaining??0),y=s.some(({measure:g})=>g.remaining===null)?null:o==="parallel"?Math.max(...x):x.reduce((g,v)=>g+v,0),A={done:f,active:0,pending:0,blocked:0};for(let{task:g,measure:v}of s){let w=(g.timeShare??1)/u/Math.max(1e-4,c);for(let T of lp)A[T]+=w*v.parts[T]}A.done=f;let m=A.active+A.pending+A.blocked;if(m>0)for(let g of["active","pending","blocked"])A[g]=A[g]/m*(1-f);else A[Cb(d)]=1-f;let h={progress:f,status:d,remaining:y,parts:A};return n.set(r,h),h};return i(null,"serial"),n}function Oo({timeline:e,running:t=!1,title:n,locale:a="zh",collapsible:i=!1,defaultCollapsed:r=!1,autoCollapseOnComplete:o=!1,suppressEmptyWorkingPill:l=!1,className:s}){let u=(0,ct.useMemo)(()=>sp(e),[e]),[c,p]=(0,ct.useState)(()=>new Set),d=(0,ct.useMemo)(()=>{if(!u||u.trees.length===0)return null;if(u.activeTreeId){let S=u.trees.find(H=>H.id===u.activeTreeId);if(S)return S}return u.trees[u.trees.length-1]??null},[u]),f=(0,ct.useMemo)(()=>d?d.tasks.filter(S=>S.status!=="retired"):[],[d]),x=(0,ct.useMemo)(()=>yw(f),[f]),y=(0,ct.useMemo)(()=>{let S=new Map;for(let H of f){let ne=S.get(H.parent);ne?ne.push(H):S.set(H.parent,[H])}return S},[f]),A=(0,ct.useMemo)(()=>{let S=new Map,H=L=>{let P=S.get(L);if(P)return P;let ae=y.get(L)??[];if(ae.length===0){let Z={done:f.find(et=>et.id===L)?.status==="done"?1:0,total:1};return S.set(L,Z),Z}let ue=0,be=0;for(let ee of ae){let Z=H(ee.id);ue+=Z.done,be+=Z.total}let B={done:ue,total:be};return S.set(L,B),B},ne=0,Ae=0;for(let L of f)(y.get(L.id)??[]).length===0&&(Ae+=1,L.status==="done"&&(ne+=1)),H(L.id);return{cache:S,allDone:ne,allTotal:Ae}},[f,y]),m=f.length>0&&(x.get(null)?.status==="done"||A.allTotal>0&&A.allDone>=A.allTotal),[h,g]=(0,ct.useState)(()=>i&&(r||o&&!t&&m)),v=(0,ct.useRef)(t),w=(0,ct.useRef)(m),T=(0,ct.useRef)(!1);(0,ct.useEffect)(()=>{let S=v.current,H=w.current;if(v.current=t,w.current=m,!(!i||!o)){if(S&&!t){g(!0);return}if(!S&&t&&!T.current){g(!1);return}!t&&!H&&m&&g(!0)}},[t,m,i,o]);let M=(0,ct.useCallback)(()=>{T.current=!0,g(S=>!S)},[]),R=(0,ct.useCallback)(S=>{p(H=>{let ne=new Set(H);return ne.has(S)?ne.delete(S):ne.add(S),ne})},[]);if(!d||f.length===0)return t?l?null:(0,Q.jsx)("div",{className:"dui-inline-working",role:"status","aria-live":"polite",children:(0,Q.jsx)(Mo,{active:!0,children:a==="en"?"Thinking":"\u601D\u8003\u4E2D"})}):null;let j=x.get(null)??{progress:0,status:t?"active":"pending",remaining:null,parts:{done:0,active:0,pending:1,blocked:0}},C=Math.round(j.progress*100),X=Math.min(1,j.parts.done+j.parts.active),Y=y.get(null)??[],O=Y.length===1?Y[0]:void 0,_=O!==void 0&&(y.get(O.id)?.length??0)>0&&d.title!==void 0&&O.title.trim()===d.title.trim()?y.get(O.id)??[]:Y,U=n||d.title||(a==="en"?"Execution steps":"\u6267\u884C\u6B65\u9AA4"),$=S=>a==="en"?S==="blocked"?"Blocked":S==="paused"?"Paused":S:S==="blocked"?"\u5DF2\u963B\u585E":S==="paused"?"\u5DF2\u6682\u505C":S,ie=S=>S==="done"?(0,Q.jsx)("span",{className:"dui-step-icon","data-status":"done","aria-hidden":"true",children:(0,Q.jsx)(In,{size:10})}):S==="active"?(0,Q.jsx)("span",{className:"dui-step-icon","data-status":"active","aria-hidden":"true",children:(0,Q.jsx)(Un,{size:13})}):S==="blocked"||S==="paused"?(0,Q.jsx)("span",{className:"dui-step-icon","data-status":S,"aria-hidden":"true",children:(0,Q.jsx)("span",{className:"dui-dot","data-state":S==="blocked"?"error":"warn"})}):(0,Q.jsx)("span",{className:"dui-step-icon","data-status":"pending","aria-hidden":"true"}),oe=(S,H,ne=!1)=>{let Ae=y.get(S.id)??[],L=Ae.length>0,ae=(x.get(S.id)??{progress:S.status==="done"?1:0,status:S.status,remaining:S.remaining??null,parts:{done:0,active:0,pending:1,blocked:0}}).status,ue=L&&c.has(S.id),be=A.cache.get(S.id),B=L&&S.mode==="parallel"&&Ae.length>1,ee=!L&&!!S.note&&(ae==="active"||ae==="blocked"||ae==="paused"),Z=(0,Q.jsxs)(Q.Fragment,{children:[ie(ae),(0,Q.jsxs)("div",{className:"dui-step-content",children:[(0,Q.jsxs)("div",{className:"dui-step-primary",children:[(0,Q.jsx)("span",{className:L||ae==="active"?"dui-step-title dui-step-title-strong":"dui-step-title",title:S.title,children:S.title}),L&&S.mode==="parallel"&&(0,Q.jsxs)("span",{className:"dui-pill","data-tone":"accent",children:[(0,Q.jsx)(Wd,{size:10}),(0,Q.jsx)("span",{children:a==="en"?"Parallel":"\u5E76\u884C"})]}),(0,Q.jsxs)("span",{className:"dui-step-meta dui-num",children:[!L&&(ae==="blocked"||ae==="paused")&&(0,Q.jsx)("span",{className:"dui-pill","data-tone":ae==="blocked"?"danger":"warn",children:$(ae)}),L&&be&&(0,Q.jsxs)("span",{children:[be.done,"/",be.total]}),L&&(0,Q.jsx)("span",{className:"dui-step-caret","data-open":ue?void 0:"true","aria-hidden":"true",children:(0,Q.jsx)(Ts,{size:12})})]})]}),ee&&(0,Q.jsx)("span",{className:"dui-step-note",title:S.note,children:S.note})]})]}),et=L?(0,Q.jsx)("button",{type:"button",className:"dui-step-row dui-step-row-btn","data-status":ae==="active"&&H>0?"active":ae==="blocked"?"blocked":void 0,"aria-expanded":!ue,onClick:()=>R(S.id),children:Z}):(0,Q.jsx)("div",{className:"dui-step-row","data-status":ae,children:Z}),q=Ae.length>0?(0,Q.jsx)("div",{className:"dui-collapse","data-open":ue?void 0:"true",children:(0,Q.jsx)("div",{className:"dui-collapse-body",children:B?(0,Q.jsx)("div",{className:"dui-step-parallel-grid",children:Ae.map((I,k)=>(0,Q.jsxs)("div",{className:"dui-step-lane",children:[(0,Q.jsxs)("div",{className:"dui-step-lane-caption",children:[(0,Q.jsx)(Wd,{size:10}),(0,Q.jsx)("span",{children:a==="en"?`Branch ${k+1}`:`\u5206\u652F ${k+1}`})]}),oe(I,H+1,!0)]},I.id))}):(0,Q.jsx)("div",{className:"dui-step-children",children:Ae.map(I=>oe(I,H+1,!1))})})}):null;return ne?(0,Q.jsxs)("div",{children:[et,q]},S.id):(0,Q.jsxs)("div",{className:"dui-step-group",children:[et,q]},S.id)},xe=a==="en"?`${A.allDone}/${A.allTotal} steps`:`${A.allDone}/${A.allTotal} \u6B65`,me=i&&h;return(0,Q.jsx)("div",{className:s?`dui-step-wrap ${s}`:"dui-step-wrap","data-collapsed":me?"true":void 0,role:"region","aria-label":U,children:me?(0,Q.jsxs)("button",{type:"button",className:"dui-step-compact-strip","aria-expanded":!1,onClick:M,children:[(0,Q.jsxs)("span",{className:"dui-step-overview-left",children:[(0,Q.jsx)("span",{className:"dui-step-caret","aria-hidden":"true",children:(0,Q.jsx)(Ts,{size:12})}),(0,Q.jsx)("span",{className:"dui-step-compact-title",title:U,children:U}),(0,Q.jsx)("span",{className:"dui-step-compact-sep","aria-hidden":"true",children:"\xB7"}),(0,Q.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[xe," \xB7 ",C,"%"]})]}),(0,Q.jsx)("span",{className:"dui-progress-track dui-progress-track-inline",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":C,"aria-label":U,children:lp.map(S=>(0,Q.jsx)("span",{className:"dui-progress-seg","data-part":S,style:{width:`${Math.max(0,Math.min(1,j.parts[S]))*100}%`}},S))})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)("div",{className:"dui-step-overview",children:[i?(0,Q.jsxs)("button",{type:"button",className:"dui-step-overview-toggle","aria-expanded":!0,onClick:M,children:[(0,Q.jsxs)("span",{className:"dui-step-overview-left",children:[(0,Q.jsx)("span",{className:"dui-step-caret","data-open":"true","aria-hidden":"true",children:(0,Q.jsx)(Ts,{size:12})}),(0,Q.jsx)("span",{className:"dui-step-plan-title",title:U,children:U})]}),(0,Q.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[xe," \xB7 ",C,"%"]})]}):(0,Q.jsxs)("div",{className:"dui-step-overview-top",children:[(0,Q.jsx)("span",{className:"dui-step-plan-title",title:U,children:U}),(0,Q.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[xe," \xB7 ",C,"%"]})]}),(0,Q.jsxs)("div",{className:"dui-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":C,"aria-label":U,children:[lp.map(S=>(0,Q.jsx)("span",{className:"dui-progress-seg","data-part":S,style:{width:`${Math.max(0,Math.min(1,j.parts[S]))*100}%`}},S)),(j.status==="active"||t)&&X>0&&(0,Q.jsx)("span",{className:"dui-progress-shimmer",style:{width:`${X*100}%`}})]})]}),(0,Q.jsx)("div",{className:"dui-collapse","data-open":"true",children:(0,Q.jsx)("div",{className:"dui-collapse-body",children:(0,Q.jsx)("div",{className:"dui-step-list",role:"tree","aria-label":U,children:_.map(S=>oe(S,0,!1))})})})]})})}var Ne=de(Tt(),1);function ww(e,t,n=16e3){if(e.length===0||t<=0)return new Float32Array(0);if(t===n)return e;let a=t/n,i=Math.max(1,Math.round(e.length/a)),r=new Float32Array(i);for(let o=0;o<i;o+=1){let l=o*a,s=Math.floor(l),u=Math.min(s+1,e.length-1),c=l-s;r[o]=e[s]*(1-c)+e[u]*c}return r}function kw(e,t=16e3){let r=e.length*2,o=new ArrayBuffer(44+r),l=new DataView(o),s=(c,p)=>{for(let d=0;d<p.length;d+=1)l.setUint8(c+d,p.charCodeAt(d))};s(0,"RIFF"),l.setUint32(4,36+r,!0),s(8,"WAVE"),s(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,t,!0),l.setUint32(28,t*1*2,!0),l.setUint16(32,1*2,!0),l.setUint16(34,16,!0),s(36,"data"),l.setUint32(40,r,!0);let u=44;for(let c=0;c<e.length;c+=1){let p=Math.max(-1,Math.min(1,e[c])),d=p<0?Math.round(p*32768):Math.round(p*32767);l.setInt16(u,d,!0),u+=2}return new Uint8Array(o)}function Sw(e){let n=[];for(let a=0;a<e.length;a+=32768){let i=e.subarray(a,Math.min(a+32768,e.length)),r="";for(let o=0;o<i.length;o+=1)r+=String.fromCharCode(i[o]);n.push(r)}return btoa(n.join(""))}function Aw(e){let t=0;for(let i of e)t+=i.length;let n=new Float32Array(t),a=0;for(let i of e)n.set(i,a),a+=i.length;return n}async function Tb(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),n=window.AudioContext||window.webkitAudioContext;if(!n){for(let c of t.getTracks())c.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let a=new n;if(a.state==="suspended")try{await a.resume()}catch{}let i=a.createMediaStreamSource(t),r=a.createScriptProcessor(4096,1,1),o=a.createGain();o.gain.value=0;let l=[],s=!0;r.onaudioprocess=c=>{if(!s)return;let p=c.inputBuffer.getChannelData(0),d=new Float32Array(p.length);if(d.set(p),l.push(d),e){let f=0;for(let y=0;y<p.length;y+=1)f+=p[y]*p[y];let x=Math.sqrt(f/Math.max(1,p.length));e(Math.min(1,x*5))}},i.connect(r),r.connect(o),o.connect(a.destination);let u=()=>{s=!1;try{r.disconnect()}catch{}try{i.disconnect()}catch{}try{o.disconnect()}catch{}for(let c of t.getTracks())try{c.stop()}catch{}try{a.close()}catch{}};return{cancel:()=>{u()},stop:async()=>{let c=a.sampleRate||48e3;u();let p=Aw(l),d=ww(p,c,16e3),f=d.length/16e3;if(f<.25)throw new Error("RECORDING_TOO_SHORT");let x=kw(d,16e3);return{audioBase64:Sw(x),durationSeconds:f,byteLength:x.byteLength}}}}var He=de(Ve(),1),Nb=320,Cw=2800,Tw=[.55,.95,.72,1,.6];function Eb(e){return e||(typeof globalThis>"u"?void 0:globalThis.DSHApp?.stt)}function Ms(e){if(!e||typeof e!="object")return"";let t=e,n=t.value&&typeof t.value=="object"?t.value:null,a=t.text??t.transcript??n?.text??n?.transcript??"";return typeof a=="string"?a.trim():""}function Mb({onTranscript:e,transcribeAudio:t,sttHelper:n,available:a,disabled:i=!1,compact:r=!1,iconOnly:o=!1,mode:l="hybrid",locale:s="zh",className:u}){let[c,p]=(0,Ne.useState)("idle"),[d,f]=(0,Ne.useState)("hold"),[x,y]=(0,Ne.useState)(0),[A,m]=(0,Ne.useState)(0),[h,g]=(0,Ne.useState)(null),v=(0,Ne.useRef)(null),w=(0,Ne.useRef)("idle"),T=(0,Ne.useRef)("hold"),M=(0,Ne.useRef)(0),R=(0,Ne.useRef)(0),j=(0,Ne.useRef)("none"),C=(0,Ne.useRef)(null),X=(0,Ne.useRef)(null),Y=(0,Ne.useRef)(null);w.current=c,T.current=d;let O=Eb(n),J=!!(O?.recordStart&&O?.recordStop),_=!!O?.startRecording,U=typeof navigator<"u"&&!!navigator.mediaDevices?.getUserMedia&&!!(t||O?.transcribe),$=a!==void 0?a:J||_||U,ie=(0,Ne.useCallback)(()=>{C.current!==null&&(window.clearInterval(C.current),C.current=null),X.current!==null&&(window.clearInterval(X.current),X.current=null)},[]),oe=(0,Ne.useCallback)(()=>{Y.current!==null&&(window.clearTimeout(Y.current),Y.current=null)},[]),xe=(0,Ne.useCallback)((q,I)=>{oe(),g({short:q,detail:I||q}),p("error"),Y.current=window.setTimeout(()=>{g(null),p(k=>k==="error"?"idle":k)},Cw)},[oe]);(0,Ne.useEffect)(()=>()=>{ie(),oe(),v.current?.cancel().catch(()=>{}),v.current=null},[ie,oe]);let me=(0,Ne.useCallback)(async()=>{let q=Eb(n);if(q?.recordStart&&q?.recordStop){let k=await q.recordStart();if(k&&k.ok===!1)throw new Error("HELPER_MIC_START_FAILED");return q.recordLevel&&(X.current=window.setInterval(()=>{q.recordLevel?.().then(D=>{D&&typeof D.level=="number"&&y(Math.max(0,Math.min(1,D.level)))}).catch(()=>{})},100)),{stop:async()=>{let D=await q.recordStop({transcribe:!t}),F=Ms(D);if(F)return F;if(D?.wavBase64&&t)return(await t(D.wavBase64)).trim();if(D?.wavBase64&&q.transcribe)return Ms(await q.transcribe({wavBase64:D.wavBase64}));if(D?.durationMs!==void 0&&D.durationMs<250)throw new Error("RECORDING_TOO_SHORT");return""},cancel:async()=>{await q.recordCancel?.().catch(()=>{})}}}if(q?.startRecording&&!t){let k=await q.startRecording({onLevel:D=>y(Math.max(0,Math.min(1,D)))});return{stop:async()=>Ms(await k.stop()),cancel:async()=>{await k.cancel().catch(()=>{})}}}let I=await Tb(k=>{y(k)});return{stop:async()=>{let k=await I.stop();if(t)return(await t(k.audioBase64)).trim();if(q?.transcribe)return Ms(await q.transcribe({wavBase64:k.audioBase64}));throw new Error("SPEECH_UNAVAILABLE")},cancel:async()=>{I.cancel()}}},[n,t]),S=(0,Ne.useCallback)(async()=>{ie();let q=v.current;if(v.current=null,!q){p("idle"),m(0),y(0);return}p("transcribing"),y(0);try{let I=(await q.stop()).trim();I?(g(null),p("idle"),e(I)):xe(s==="en"?"No speech detected":"\u672A\u8BC6\u522B\u5230\u8BED\u97F3")}catch(I){let k=I instanceof Error?I.message:String(I);k==="RECORDING_TOO_SHORT"?xe(s==="en"?"Too short":"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED"):k==="SPEECH_UNAVAILABLE"?xe(s==="en"?"Voice unavailable":"\u8BED\u97F3\u4E0D\u53EF\u7528"):xe(s==="en"?"Transcription failed":"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",k)}finally{m(0)}},[ie,s,e,xe]),H=(0,Ne.useCallback)(()=>{ie(),oe(),w.current==="starting"&&(j.current="cancel");let q=v.current;v.current=null,q&&q.cancel().catch(()=>{}),g(null),p("idle"),y(0),m(0)},[oe,ie]),ne=(0,Ne.useCallback)(async q=>{if(!(i||!$)&&!(w.current!=="idle"&&w.current!=="error")){oe(),g(null),y(0),m(0),f(q),T.current=q,j.current="none",M.current=Date.now(),p("starting");try{let I=await me(),k=j.current;if(j.current="none",k==="cancel"){ie(),await I.cancel().catch(()=>{}),p("idle");return}if(v.current=I,R.current=Date.now(),k==="finish"){await S();return}k==="lock"&&(f("locked"),T.current="locked"),p("recording"),C.current=window.setInterval(()=>{m((Date.now()-R.current)/1e3)},100)}catch(I){ie(),j.current="none";let k=I instanceof Error?I.message:String(I);/Permission|NotAllowed|denied/i.test(k)?xe(s==="en"?"Mic denied":"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",k):xe(s==="en"?"Mic unavailable":"\u9EA6\u514B\u98CE\u4E0D\u53EF\u7528",k)}}},[$,oe,ie,i,S,s,xe,me]);(0,Ne.useEffect)(()=>{if(c!=="recording"||d!=="locked")return;let q=I=>{I.key==="Escape"&&(I.preventDefault(),H())};return window.addEventListener("keydown",q),()=>window.removeEventListener("keydown",q)},[c,d,H]);let Ae=(0,Ne.useCallback)(q=>{if(!(q.button!==0&&q.pointerType==="mouse")&&(q.preventDefault(),!(i||!$||w.current==="transcribing"))){if(w.current==="recording"&&T.current==="locked"){S();return}if(w.current==="starting"&&T.current==="locked"){H();return}if(l==="toggle"){ne("locked");return}try{q.currentTarget.setPointerCapture(q.pointerId)}catch{}ne("hold")}},[ne,H,$,i,S,l]),L=(0,Ne.useCallback)(q=>{try{q.currentTarget.hasPointerCapture(q.pointerId)&&q.currentTarget.releasePointerCapture(q.pointerId)}catch{}if(l==="toggle"||T.current==="locked")return;let I=Date.now()-M.current;if(w.current==="starting"){l==="hybrid"&&I<Nb?(j.current="lock",f("locked"),T.current="locked"):j.current="cancel";return}w.current==="recording"&&(l==="hybrid"&&I<Nb?(f("locked"),T.current="locked"):S())},[S,l]),P=(0,Ne.useCallback)(q=>{if(q.key==="Escape"&&(w.current==="recording"||w.current==="starting")){q.preventDefault(),H();return}(q.key===" "||q.key==="Enter")&&!q.repeat&&(q.preventDefault(),w.current==="recording"?S():(w.current==="idle"||w.current==="error")&&ne(l==="hold"?"hold":"locked"))},[ne,H,S,l]),ae=(0,Ne.useCallback)(q=>{l==="hold"&&(q.key===" "||q.key==="Enter")&&(q.preventDefault(),w.current==="recording"&&S())},[S,l]),ue=c==="recording"&&d==="locked",be=c==="recording"&&d==="hold",B=$?c==="recording"?ue?"recording-locked":"recording":c:"unavailable",ee=s==="en"?l==="hold"?"Hold to speak":l==="toggle"?"Voice":"Tap or hold":l==="hold"?"\u6309\u4F4F\u8BF4\u8BDD":l==="toggle"?"\u70B9\u51FB\u8BF4\u8BDD":"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",Z=$?c==="error"&&h?h.detail:ue?s==="en"?"Click to finish (Esc cancels)":"\u70B9\u51FB\u5B8C\u6210\uFF08Esc \u53D6\u6D88\uFF09":be?s==="en"?"Release to transcribe":"\u677E\u5F00\u5B8C\u6210\u8BC6\u522B":s==="en"?"Hold to speak or tap to lock recording":"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3":s==="en"?"Voice input unavailable":"\u8BED\u97F3\u8F93\u5165\u6682\u4E0D\u53EF\u7528",et=["dui-voice-capsule",r?"dui-voice-capsule-compact":"",o&&c==="idle"?"dui-voice-capsule-icon":"",u||""].filter(Boolean).join(" ");return(0,He.jsxs)("span",{className:et,"data-state":B,title:Z,children:[(0,He.jsx)("button",{type:"button",className:"dui-voice-main",disabled:i||!$||c==="transcribing","aria-label":Z,"aria-pressed":c==="recording",onPointerDown:Ae,onPointerUp:L,onPointerCancel:()=>{T.current!=="locked"&&H()},onKeyDown:P,onKeyUp:ae,children:c==="starting"||c==="transcribing"?(0,He.jsxs)(He.Fragment,{children:[(0,He.jsx)(Un,{size:13}),(0,He.jsx)("span",{className:"dui-voice-text",children:c==="starting"?s==="en"?"Starting\u2026":"\u51C6\u5907\u4E2D\u2026":s==="en"?"Transcribing\u2026":"\u8BC6\u522B\u4E2D\u2026"})]}):c==="recording"?(0,He.jsxs)(He.Fragment,{children:[ue?(0,He.jsx)("span",{className:"dui-voice-stop-dot","aria-hidden":"true",children:(0,He.jsx)(Ro,{size:8})}):(0,He.jsx)("span",{className:"dui-voice-rec-dot","aria-hidden":"true"}),(0,He.jsx)("span",{className:"dui-voice-bars","aria-hidden":"true",children:Tw.map((q,I)=>{let k=Math.round(4+Math.min(1,x*q+.14)*10);return(0,He.jsx)("span",{className:"dui-voice-bar",style:{height:`${k}px`}},I)})}),(0,He.jsxs)("span",{className:"dui-voice-timer dui-num",children:[A.toFixed(1),"s"]}),(0,He.jsx)("span",{className:"dui-voice-hint",children:ue?s==="en"?"Done":"\u70B9\u51FB\u5B8C\u6210":s==="en"?"Release":"\u677E\u5F00\u5B8C\u6210"})]}):c==="error"&&h?(0,He.jsxs)(He.Fragment,{children:[(0,He.jsx)(fb,{size:13}),(0,He.jsx)("span",{className:"dui-voice-text",role:"alert",children:h.short})]}):(0,He.jsxs)(He.Fragment,{children:[(0,He.jsx)(cb,{size:14}),!o&&(0,He.jsx)("span",{className:"dui-voice-text",children:$?ee:s==="en"?"No mic":"\u8BED\u97F3\u4E0D\u53EF\u7528"})]})}),ue&&(0,He.jsx)("button",{type:"button",className:"dui-voice-cancel","aria-label":s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",title:s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",onClick:q=>{q.stopPropagation(),H()},children:(0,He.jsx)(fr,{size:11})})]})}var b=de(Ve(),1);function Ba(e,t){let n=String(e??"");if(!n)return"";if(n=n.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi,"").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi,"").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*$/gi,"").replace(/<command-message\b[^>]*>[\s\S]*$/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*$/gi,""),t?.unwrapUserWrapper!==!1){let a=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*\n?([\s\S]+)$/.exec(n);a&&a[1].trim().length>0&&(n=a[1])}return n.replace(/\n{3,}/g,`

`).trim()}function Rs(e){if(!(e==null||e==="")){if(typeof e=="string")return e;try{return JSON.stringify(e,null,2)}catch{return String(e)}}}function Nw(e,t){if(t)return"error";let n=typeof e=="string"?e.toLowerCase().trim():"";return n==="running"||n==="pending"||n==="in_progress"||n==="executing"?"running":n==="error"||n==="failed"||n==="rejected"?"error":"done"}function Ew(e,t){return No(e,t)}function Rb(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let n=e,a=n.function&&typeof n.function=="object"&&!Array.isArray(n.function)?n.function:null,i=typeof n.name=="string"&&n.name.trim()||typeof n.toolName=="string"&&n.toolName.trim()||typeof a?.name=="string"&&a.name.trim()||"tool",r=typeof n.id=="string"&&n.id||typeof n.callId=="string"&&n.callId||typeof n.toolCallId=="string"&&n.toolCallId||typeof n.tool_call_id=="string"&&n.tool_call_id||t,o=n.input??n.args??n.arguments??a?.arguments,l=n.output??n.result??n.content??n.error,s=n.durationMs??n.duration_ms??n.elapsedMs,u=typeof s=="number"&&Number.isFinite(s)?s:void 0,c=typeof n.summary=="string"&&n.summary.trim()||Ew(i,o);return{id:r,name:i,...c?{summary:c}:{},status:Nw(n.status,!!(n.isError??n.is_error??n.error)),...u!==void 0?{durationMs:u}:{},...o!==void 0?{input:Rs(o)}:{},...l!==void 0?{output:Rs(l)}:{}}}function Mw(e){if(!Array.isArray(e)||e.length===0)return[];let t=[];return e.forEach((n,a)=>{if(!n||typeof n!="object"||Array.isArray(n))return;let i=n,r=typeof i.content=="string"?i.content.trim():"",o=typeof i.label=="string"&&i.label.trim()?i.label.trim():"";if(!r&&!o)return;let l=Array.isArray(i.tags)?i.tags.filter(s=>typeof s=="string"&&s.trim().length>0):void 0;t.push({id:typeof i.id=="string"&&i.id||`ctx-rec-${a}`,label:o||(l?.[0]??"context"),...l&&l.length>0?{tags:l}:{},content:r})}),t}function fi(e,t){if(t.length===0)return e;let n=new Set(e.map(i=>`${i.label}::${i.content}`)),a=[...e];for(let i of t){let r=`${i.label}::${i.content}`;n.has(r)||(n.add(r),a.push(i))}return a}function Rw(e){if(!Array.isArray(e)||e.length===0)return;let t=[];for(let n of e){if(!n||typeof n!="object"||Array.isArray(n))continue;let a=n,i=a.kind;(i==="svg"||i==="html"||i==="diagram"||i==="chart"||i==="dsh-ui")&&typeof a.content=="string"&&t.push({kind:i,content:a.content,...typeof a.title=="string"?{title:a.title}:{},...typeof a.caption=="string"?{caption:a.caption}:{},...typeof a.aspectRatio=="string"?{aspectRatio:a.aspectRatio}:{},...typeof a.height=="number"?{height:a.height}:{},...typeof a.rawLanguage=="string"?{rawLanguage:a.rawLanguage}:{},...typeof a.closed=="boolean"?{closed:a.closed}:{}})}return t.length>0?t:void 0}function pp(e){let t=[],n=new Map,a=[];return e.forEach((i,r)=>{if(!i||typeof i!="object")return;let o=typeof i.role=="string"?i.role.toLowerCase().trim():"",l=!!(i.isMeta??i.is_meta??i.meta);if(o==="tool"||o==="tool_result"){let O=typeof i.toolCallId=="string"&&i.toolCallId||typeof i.tool_call_id=="string"&&i.tool_call_id||typeof i.tool_use_id=="string"&&i.tool_use_id||typeof i.callId=="string"&&i.callId||"",J=O?n.get(O):void 0;if(J){let _=Rs(i.output??i.content??i.result??i.text);_&&(J.output=_),i.isError||i.is_error||i.error?J.status="error":J.status==="running"&&(J.status="done");let U=i.durationMs??i.duration_ms;typeof U=="number"&&Number.isFinite(U)&&(J.durationMs=U)}return}if(o!=="user"&&o!=="assistant"&&o!=="system")return;let s=[],u=[],c=[],p=i.text!==void 0?i.text:i.content;typeof p=="string"?s.push(p):Array.isArray(p)&&p.forEach((O,J)=>{if(typeof O=="string"){s.push(O);return}if(!O||typeof O!="object")return;let _=O,U=typeof _.type=="string"?_.type.toLowerCase():"";if(U==="text"||U==="output_text"||U==="input_text")typeof _.text=="string"&&s.push(_.text);else if(U==="thinking"||U==="reasoning"){let $=typeof _.thinking=="string"&&_.thinking||typeof _.reasoning=="string"&&_.reasoning||typeof _.text=="string"&&_.text||"";$&&u.push($)}else if(U==="tool_use"||U==="tool-call"||U==="tool_call"){let $=Rb(_,`tool-${r}-${J}`);$&&(c.push($),n.set($.id,$))}else if(U==="tool_result"||U==="tool-result"){let $=typeof _.tool_use_id=="string"&&_.tool_use_id||typeof _.toolCallId=="string"&&_.toolCallId||typeof _.tool_call_id=="string"&&_.tool_call_id||"",ie=$?n.get($):void 0;if(ie){let oe=Rs(_.output??_.content??_.result);oe&&(ie.output=oe),_.is_error||_.isError?ie.status="error":ie.status==="running"&&(ie.status="done")}}});let d=typeof i.reasoning=="string"&&i.reasoning||typeof i.thinking=="string"&&i.thinking||typeof i.reasoning_content=="string"&&i.reasoning_content||typeof i.reasoningContent=="string"&&i.reasoningContent||"";d&&u.push(d);let f=i.tools??i.toolCalls??i.tool_calls;Array.isArray(f)&&f.forEach((O,J)=>{let _=Rb(O,`tool-${r}-t${J}`);_&&(c.push(_),n.set(_.id,_))});let x=s.join(`
`),y=Mw(i.contextInjections??i.context_injections),A=Eo(x),m=fi(y,A),h=Ba(x,{unwrapUserWrapper:o==="user"}),g=u.join(`

`).trim()||void 0,v=i.timeline??i.todoTimeline,w=Rw(i.visuals),T=typeof i.error=="string"&&i.error.trim()?i.error.trim():void 0,M=!!i.streaming,R=i.durationMs??i.duration_ms??i.elapsedMs??i.turnDurationMs,j=typeof R=="number"&&Number.isFinite(R)&&R>=0?R:void 0;if(o==="user"||o==="system"){if(m.length>0&&(a=fi(a,m)),l||!h)return}else{let O=fi(a,m);if(a=[],!h&&!g&&c.length===0&&O.length===0&&!v&&(!w||w.length===0)&&!T&&!M)return;let J=i.createdAt??i.created_at??i.timestamp,_=typeof J=="string"||typeof J=="number"?J:void 0,U=typeof i.id=="string"&&i.id||typeof i.messageId=="string"&&i.messageId||`msg-${r}`;t.push({id:U,role:"assistant",text:h,..._!==void 0?{createdAt:_}:{},...M?{streaming:!0}:{},...c.length>0?{tools:c}:{},...O.length>0?{contextInjections:O}:{},...j!==void 0?{durationMs:j}:{},...v!=null?{timeline:v}:{},...w?{visuals:w}:{},...T?{error:T}:{},...g?{reasoning:g}:{},...l?{isMeta:!0}:{}});return}let C=i.createdAt??i.created_at??i.timestamp,X=typeof C=="string"||typeof C=="number"?C:void 0,Y=typeof i.id=="string"&&i.id||typeof i.messageId=="string"&&i.messageId||`msg-${r}`;t.push({id:Y,role:o,text:h,...X!==void 0?{createdAt:X}:{},...l?{isMeta:!0}:{}})}),t}function Db(e){let t=[],n=[],a=[],i=()=>{if(n.length===0)return;let r=n;n=[];let o=r.map(C=>Ba(C.text,{unwrapUserWrapper:!1})),l=r.some(C=>!!C.streaming),s=-1;for(let C=o.length-1;C>=0;C-=1)if(o[C].length>0){s=C;break}let u=s>=0&&r.slice(s+1).some(C=>!!(C.tools&&C.tools.length>0)),c=l&&u?-1:s,p=[],d,f,x,y=0,A=!1,m=0,h=!1,g=new Set,v=[],w=new Set,T=(C,X,Y)=>{let O=`${C.label}::${C.content}`;w.has(O)||(w.add(O),p.push({id:`${X}:ctx:${C.id||Y}`,kind:"context",item:C}))};a.length>0&&(a.forEach((C,X)=>{T(C,r[0].id,X)}),a=[]);let M=C=>{if(C)for(let X of C){let Y=`${X.kind}::${X.title??""}::${X.content}`;g.has(Y)||(g.add(Y),v.push(X))}};r.forEach((C,X)=>{C.createdAt!==void 0&&(x=C.createdAt),C.timeline!==void 0&&C.timeline!==null&&(d=C.timeline),C.error&&(f=C.error),typeof C.durationMs=="number"&&Number.isFinite(C.durationMs)&&C.durationMs>=0&&(y+=C.durationMs,A=!0),C.contextInjections&&C.contextInjections.length>0&&C.contextInjections.forEach((_,U)=>{T(_,C.id,U)});let Y=Eo(C.text);Y.length>0&&Y.forEach((_,U)=>{T(_,`${C.id}:inline`,U)});let O=C.reasoning?Ba(C.reasoning,{unwrapUserWrapper:!1}):"";O&&p.push({id:`${C.id}:reasoning`,kind:"reasoning",text:O,streaming:!!(C.streaming&&!o[X])});let J=o[X];J&&X!==c&&p.push({id:`${C.id}:thought`,kind:"thought",text:J,createdAt:C.createdAt}),C.tools&&C.tools.length>0&&C.tools.forEach((_,U)=>{typeof _.durationMs=="number"&&Number.isFinite(_.durationMs)&&_.durationMs>=0&&(m+=_.durationMs,h=!0),p.push({id:`${C.id}:tool:${_.id||U}`,kind:"tool",trace:_})}),X===c&&M(C.visuals)}),r.forEach((C,X)=>{X!==c&&M(C.visuals)});let R=c>=0?o[c]:"",j=A?y:h?m:void 0;!R&&p.length===0&&d===void 0&&v.length===0&&!f&&!l||t.push({kind:"assistant-turn",id:r[0].id,streaming:l,...f?{error:f}:{},...x!==void 0?{createdAt:x}:{},...j!==void 0?{durationMs:j}:{},workSteps:p,...d!==void 0?{timeline:d}:{},finalText:R,finalVisuals:v,messages:r})};for(let r of e)if(r.role==="user"){let o=fi(r.contextInjections?[...r.contextInjections]:[],Eo(r.text));o.length>0&&(a=fi(a,o));let l=Ba(r.text,{unwrapUserWrapper:!0});if(r.isMeta||!l)continue;i(),t.push({kind:"user",id:r.id,message:r,text:l})}else if(r.role==="system"){let o=fi(r.contextInjections?[...r.contextInjections]:[],Eo(r.text));o.length>0&&(a=fi(a,o));let l=Ba(r.text,{unwrapUserWrapper:!1});if(r.isMeta||!l)continue;i(),t.push({kind:"system",id:r.id,message:r,text:l})}else n.push(r);return i(),t}function fp(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),a=t%60;return`${String(n).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function zb(e,t,n){if(!e)return{label:pi("thinking",void 0,!1,t,n),activityKind:"thinking",showSubagentPill:!1};let a=Math.max(0,Number(e.activeSubagents)||0),i=e.detail?.trim()||void 0;if(e.phase==="tool"&&e.toolName){let r=di(e.toolName),o=No(e.toolName,i)??i;return{label:pi(r,o,!1,t,n),activityKind:r,showSubagentPill:r!=="subagents"&&a>0}}if(e.phase==="subagent"||a>0){let r=i||(a>0?n==="en"?`${a} active`:`${a} \u4E2A\u5E76\u884C`:void 0);return{label:pi("subagents",r,!1,t,n),activityKind:"subagents",showSubagentPill:!1}}return{label:pi("thinking",void 0,!1,t,n),activityKind:"thinking",showSubagentPill:!1}}function cp(e){return e>=1e3?`${(e/1e3).toFixed(1)}s`:`${Math.round(e)}ms`}function Ob({activity:e,size:t=14}){switch(e){case"context":return(0,b.jsx)(np,{size:t});case"thinking":return(0,b.jsx)(ap,{size:t});case"read":return(0,b.jsx)($d,{size:t});case"readImage":return(0,b.jsx)(ep,{size:t});case"search":return(0,b.jsx)(Es,{size:t});case"write":case"edit":return(0,b.jsx)(yb,{size:t});case"commands":return(0,b.jsx)(bb,{size:t});case"code":return(0,b.jsx)(xb,{size:t});case"webSearch":case"webFetch":return(0,b.jsx)(wb,{size:t});case"subagents":return(0,b.jsx)(vb,{size:t});case"plan":return(0,b.jsx)(In,{size:t});case"questions":return(0,b.jsx)(ip,{size:t});default:return(0,b.jsx)(hb,{size:t})}}function Dw({step:e,locale:t,renderMath:n,renderVisualBlock:a,onCitationClick:i}){let r=e.kind==="tool"&&e.trace.status==="error",[o,l]=(0,Ee.useState)(r),s=t==="en",u,c="",p="",d=!1,f,x,y=!1;if(e.kind==="context")u=(0,b.jsx)(np,{size:14}),c=s?"Context injection":"\u4E0A\u4E0B\u6587\u6CE8\u5165",p=e.item.label,y=!!(e.item.content||e.item.tags&&e.item.tags.length>0);else if(e.kind==="reasoning")u=(0,b.jsx)(ap,{size:14}),c=s?"Thinking":"\u601D\u8003",d=!!e.streaming,y=e.text.trim().length>0;else if(e.kind==="thought"){u=(0,b.jsx)(ip,{size:14}),c=s?"Intermediate analysis":"\u4E2D\u95F4\u5206\u6790";let A=e.text.replace(/\s+/g," ").trim();p=A.length>56?`${A.slice(0,55)}\u2026`:A,y=e.text.trim().length>0}else{let A=di(e.trace.name);u=(0,b.jsx)(Ob,{activity:A,size:14}),c=tb(e.trace.name,t),p=No(e.trace.name,e.trace.summary??e.trace.input)??"",d=e.trace.status==="running",f=e.trace.status||"done",x=e.trace.durationMs,y=!!(e.trace.input||e.trace.output)}return(0,b.jsxs)("div",{className:"dui-l3-step","data-kind":e.kind,"data-status":f,"data-open":o?"true":void 0,children:[(0,b.jsxs)("button",{type:"button",className:"dui-l3-row",disabled:!y,"aria-expanded":y?o:void 0,onClick:()=>y&&l(A=>!A),children:[(0,b.jsxs)("span",{className:"dui-l3-icon-slot","data-expandable":y?"true":void 0,"aria-hidden":"true",children:[(0,b.jsx)("span",{className:"dui-l3-icon-default",children:u}),y&&(0,b.jsx)("span",{className:"dui-l3-icon-chevron",children:o?(0,b.jsx)(Do,{size:13}):(0,b.jsx)(hr,{size:13})})]}),(0,b.jsx)("span",{className:"dui-l3-copy",children:d?(0,b.jsx)(Mo,{active:!0,className:"dui-l3-shimmer",children:p?`${c} \xB7 ${p}`:c}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:"dui-l3-primary",children:c}),p&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,b.jsx)("span",{className:"dui-l3-detail",title:p,children:p})]})]})}),(f==="error"||x!==void 0)&&(0,b.jsxs)("span",{className:"dui-l3-meta dui-num",children:[f==="error"&&(0,b.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":s?"Error":"\u5931\u8D25"}),x!==void 0&&(0,b.jsx)("span",{className:"dui-l3-dur",children:cp(x)})]})]}),y&&(0,b.jsx)("div",{className:"dui-collapse","data-open":o?"true":void 0,children:(0,b.jsx)("div",{className:"dui-collapse-body",children:(0,b.jsxs)("div",{className:"dui-l4-well","data-kind":e.kind,children:[e.kind==="context"&&(0,b.jsxs)(b.Fragment,{children:[e.item.tags&&e.item.tags.length>0&&(0,b.jsx)("div",{className:"dui-l4-tags",children:e.item.tags.map(A=>(0,b.jsxs)("span",{className:"dui-l4-tag",children:[(0,b.jsx)("span",{className:"dui-l4-tag-name",children:A}),(0,b.jsx)("span",{className:"dui-l4-tag-status",children:s?"loaded":"\u5DF2\u8F7D\u5165"})]},A))}),e.item.content&&(0,b.jsx)("pre",{className:"dui-l4-pre",children:e.item.content})]}),e.kind==="reasoning"&&(0,b.jsx)("div",{className:"dui-l4-prose",children:e.text}),e.kind==="thought"&&(0,b.jsx)(gr,{text:e.text,locale:t,renderMath:n,renderVisualBlock:a,onCitationClick:i}),e.kind==="tool"&&(0,b.jsxs)("div",{className:"dui-l4-tool",children:[typeof e.trace.durationMs=="number"&&(0,b.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,b.jsx)("span",{className:"dui-pill",children:s?`Duration ${cp(e.trace.durationMs)}`:`\u8017\u65F6 ${cp(e.trace.durationMs)}`})}),e.trace.input&&(0,b.jsxs)("div",{className:"dui-l4-section",children:[(0,b.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,b.jsx)("pre",{className:"dui-l4-pre",children:(0,b.jsx)("code",{children:e.trace.input})})]}),e.trace.output&&(0,b.jsxs)("div",{className:"dui-l4-section",children:[(0,b.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,b.jsx)("pre",{className:"dui-l4-pre",children:(0,b.jsx)("code",{children:e.trace.output})})]})]})]})})})]})}function dp({steps:e,live:t,desiredLiveTitle:n,liveActivityKind:a="thinking",subagentCount:i=0,elapsedSec:r=0,recentAction:o,defaultOpen:l,locale:s,renderMath:u,renderVisualBlock:c,onCitationClick:p}){let[d,f]=(0,Ee.useState)(l);(0,Ee.useEffect)(()=>{l&&f(!0)},[l]);let x=(0,Ee.useMemo)(()=>e.filter(v=>v.kind==="tool").map(v=>v.trace.name),[e]),y=(0,Ee.useMemo)(()=>Zd(x,s),[x,s]),A=(0,Ee.useMemo)(()=>pi("thinking",void 0,!1,x,s),[x,s]),m=ab(n||A,t,500),h=e.length>0,g=h&&d;return(0,b.jsxs)("div",{className:"dui-l2-group","data-live":t?"true":void 0,"data-open":g?"true":void 0,children:[(0,b.jsxs)("button",{type:"button",className:"dui-l2-toggle",disabled:!h,"aria-expanded":h?g:void 0,onClick:()=>h&&f(v=>!v),children:[(0,b.jsx)("span",{className:"dui-l2-icon-slot","data-live-swap":t&&h?"true":void 0,"aria-hidden":"true",children:t?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:"dui-l2-icon-live",children:(0,b.jsx)(Ob,{activity:a,size:14})}),h&&(0,b.jsx)("span",{className:"dui-l2-icon-hover",children:g?(0,b.jsx)(Do,{size:13}):(0,b.jsx)(hr,{size:13})})]}):(0,b.jsx)("span",{className:"dui-l2-chevron",children:g?(0,b.jsx)(Do,{size:13}):(0,b.jsx)(hr,{size:13})})}),(0,b.jsx)("span",{className:"dui-l2-title-wrap",children:t?(0,b.jsx)(Mo,{active:!0,className:"dui-l2-shimmer",children:m}):(0,b.jsx)("span",{className:"dui-l2-label",children:y})}),t&&i>0&&(0,b.jsx)("span",{className:"dui-pill dui-num","data-tone":"accent",children:s==="en"?`${i} subagents`:`${i} \u4E2A\u5B50\u4EE3\u7406`}),t&&r>0&&(0,b.jsx)("span",{className:"dui-l2-timer dui-num",children:fp(r)})]}),t&&o&&e.length===0&&(0,b.jsx)("div",{className:"dui-l2-recent",title:o,children:s==="en"?`Recent: ${o}`:`\u6700\u8FD1\u6B65\u9AA4\uFF1A${o}`}),g&&(0,b.jsx)("div",{className:"dui-l3-list",children:e.map(v=>(0,b.jsx)(Dw,{step:v,locale:s,renderMath:u,renderVisualBlock:c,onCitationClick:p},v.id))})]})}function up({liveActivity:e,elapsedSec:t,locale:n}){let a=zb(e,[],n),i=Math.max(0,Number(e?.activeSubagents)||0),r=e?.recentActions&&e.recentActions.length>0?e.recentActions[e.recentActions.length-1]:void 0;return(0,b.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,b.jsx)(dp,{steps:[],live:!0,desiredLiveTitle:a.label,liveActivityKind:a.activityKind,subagentCount:a.showSubagentPill?i:0,elapsedSec:t,recentAction:r,defaultOpen:!1,locale:n})})}function zw({turn:e,locale:t,foldCompletedTurns:n,collapsedReplyMode:a,timelineAutoCollapse:i,liveActivity:r,elapsedSec:o,renderMath:l,renderVisualBlock:s,onCitationClick:u}){let[c,p]=(0,Ee.useState)(()=>e.streaming||!n);(0,Ee.useEffect)(()=>{e.streaming?p(!0):p(!n)},[n,e.streaming]);let d=e.workSteps.length>0,f=(0,Ee.useMemo)(()=>{if(!e.streaming)return null;let m=[],h=null;for(let g of e.workSteps)g.kind==="tool"&&(g.trace.status==="running"?h=g.trace:m.push(g.trace.name));if(h){let g=di(h.name),v=No(h.name,h.summary??h.input);return{label:pi(g,v,!1,m,t),activityKind:g,showSubagentPill:!1}}return zb(r,m,t)},[e.streaming,e.workSteps,r,t]),x=(0,Ee.useMemo)(()=>nb({durationMs:e.durationMs,error:e.error,locale:t}),[e.durationMs,e.error,t]),y=Math.max(0,Number(r?.activeSubagents)||0),A=!c&&!e.streaming&&a==="all"?e.workSteps.filter(m=>m.kind==="thought"):[];return(0,b.jsxs)("div",{className:"dui-ai-turn","data-streaming":e.streaming?"true":void 0,children:[e.streaming?(0,b.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,b.jsx)(dp,{steps:e.workSteps,live:!0,desiredLiveTitle:f?.label,liveActivityKind:f?.activityKind??"thinking",subagentCount:f?.showSubagentPill?y:0,elapsedSec:o,defaultOpen:!n,locale:t,renderMath:l,renderVisualBlock:s,onCitationClick:u})}):d?(0,b.jsxs)("div",{className:"dui-l1-turn-process","data-open":c?"true":void 0,children:[(0,b.jsxs)("button",{type:"button",className:"dui-l1-toggle","aria-expanded":c,onClick:()=>p(m=>!m),children:[(0,b.jsx)("span",{className:"dui-l1-label dui-num",children:x}),(0,b.jsx)("span",{className:"dui-l1-chevron","aria-hidden":"true",children:c?(0,b.jsx)(Do,{size:13}):(0,b.jsx)(hr,{size:13})})]}),c&&(0,b.jsx)("div",{className:"dui-l1-body",children:(0,b.jsx)(dp,{steps:e.workSteps,live:!1,defaultOpen:!0,locale:t,renderMath:l,renderVisualBlock:s,onCitationClick:u})})]}):null,A.map(m=>(0,b.jsx)("div",{className:"dui-step-thought-inline",children:(0,b.jsx)(gr,{text:m.text,locale:t,renderMath:l,renderVisualBlock:s,onCitationClick:u})},m.id)),e.timeline!==void 0&&e.timeline!==null&&(0,b.jsx)(Oo,{timeline:e.timeline,running:e.streaming,locale:t,collapsible:!0,autoCollapseOnComplete:i,defaultCollapsed:i&&!e.streaming,suppressEmptyWorkingPill:!0}),e.finalText.trim().length>0&&(0,b.jsx)("div",{className:"dui-turn-final",children:(0,b.jsx)(gr,{text:e.finalText,locale:t,streaming:e.streaming,renderMath:l,renderVisualBlock:s,onCitationClick:u})}),e.finalVisuals.length>0&&(0,b.jsx)("div",{className:"dui-turn-visuals",children:e.finalVisuals.map((m,h)=>s?(0,b.jsx)("div",{className:"dui-md-visual",children:s(m,h)},h):(0,b.jsx)(gr,{text:`\`\`\`${m.kind==="dsh-ui"?"dsh-ui":`visual-${m.kind}`}
${m.content}
\`\`\``,locale:t,streaming:e.streaming},h))}),e.error&&(0,b.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:e.error})]})}var Ow=36,_w=148;function hp({mode:e,locale:t="zh",compactMode:n=!1,className:a,stepDisplayMode:i="concise",foldCompletedTurns:r,collapsedReplyMode:o="final-only",timelineAutoCollapse:l=!0,showHeader:s,threadTitle:u,scopeLabel:c,sessions:p,activeSessionId:d,onSelectSession:f,onNewSession:x,onDeleteSession:y,onRenameSession:A,onTogglePinSession:m,historyScopeFilters:h,activeHistoryScopeFilter:g,onHistoryScopeFilterChange:v,headerActions:w,messages:T,emptyTitle:M,emptyDescription:R,emptyState:j,quickPrompts:C,renderMath:X,renderVisualBlock:Y,onCitationClick:O,appName:J,initialPrompt:_,lastAssistantText:U,fallbackNarrative:$,liveActivity:ie,timeline:oe,customTimelineNode:xe,approvalNode:me,askNode:S,isCompleted:H=!1,launching:ne=!1,onLaunchBuiltApp:Ae,onOpenAppDetail:L,completionTitle:P,completionDescription:ae,isRunning:ue=!1,elapsedSec:be=0,lastError:B=null,notice:ee=null,contextChips:Z,onRemoveContextChip:et,showComposer:q=!0,inputValue:I,defaultInputValue:k="",onInputChange:D,onSend:F,onStop:W,sending:ye=!1,stopping:Ze=!1,placeholder:Ha,showVoice:br=!0,voiceProps:hi,composerLeading:Me,composerTrailing:Ue}){let kt=e??(Array.isArray(T)?"chat":"build"),xn=r!==void 0?r:i!=="detailed",[Le,Ua]=(0,Ee.useState)(k),cn=I!==void 0,yn=cn?I:Le,[Ia,Ls]=(0,Ee.useState)(!1),[Bs,Hs]=(0,Ee.useState)(!1),Us=(0,Ee.useRef)(null),Uo=(0,Ee.useRef)(null),Is=(0,Ee.useRef)(null),Cp=(0,Ee.useRef)(!1),Tp=(0,Ee.useCallback)(V=>{cn||Ua(V),D?.(V)},[cn,D]),Ps=(0,Ee.useCallback)((V=!1)=>{let nt=Uo.current;nt&&(V&&typeof nt.scrollTo=="function"?nt.scrollTo({top:nt.scrollHeight,behavior:"smooth"}):nt.scrollTop=nt.scrollHeight,Hs(!1))},[]);(0,Ee.useEffect)(()=>{let V=Us.current;if(!V)return;V.style.height="auto";let nt=Math.min(_w,Math.max(Ow,V.scrollHeight));V.style.height=`${nt}px`},[yn]),(0,Ee.useEffect)(()=>{let V=!!S;V&&!Cp.current&&window.requestAnimationFrame(()=>Ps(!1)),Cp.current=V},[S,Ps]);let xr=Array.isArray(T)&&T.length>0,yr=(0,Ee.useMemo)(()=>xr?Db(T):[],[xr,T]),a0=(0,Ee.useMemo)(()=>{if(xr&&T){let V=T[T.length-1];return`${T.length}:${V?.id??""}:${V?.text.length??0}:${V?.tools?.length??0}:${ue}:${H}`}return`${(U??"").length}:${ue}:${H}`},[xr,T,U,ue,H]);(0,Ee.useEffect)(()=>{Bs||window.requestAnimationFrame(()=>{let V=Uo.current;V&&(V.scrollTop=V.scrollHeight)})},[a0,Bs]),(0,Ee.useEffect)(()=>{if(!Ia)return;let V=nt=>{Is.current&&!Is.current.contains(nt.target)&&Ls(!1)};return document.addEventListener("mousedown",V),()=>{document.removeEventListener("mousedown",V)}},[Ia]);let i0=()=>{let V=Uo.current;if(!V)return;let nt=V.scrollHeight-V.scrollTop-V.clientHeight;Hs(nt>72)},r0=s!==void 0?s:!!(u||c||p&&p.length>0||x||f||w),o0=(0,Ee.useMemo)(()=>p?.find(V=>V.id===d||V.active),[p,d]),l0=kt==="build"?J||(t==="en"?"Build session":"\u6784\u5EFA\u4F1A\u8BDD"):t==="en"?"New conversation":"\u65B0\u5BF9\u8BDD",Np=zo(u||o0?.title||"",l0),Vs=ue&&!S&&!me,Ep=Ba(U??"",{unwrapUserWrapper:!1}),Mp=_?Ba(_,{unwrapUserWrapper:!0}):"",wr=!ye&&yn.trim().length>0&&!!F,Rp=V=>{if(V?.preventDefault(),!wr||!F)return;let nt=yn.trim();cn||Ua(""),Hs(!1),F(nt)},s0=V=>{let nt=V.trim();if(!nt)return;let kr=yn.trim();Tp(kr?`${kr} ${nt}`:nt),Us.current?.focus()},js=yr.length>0?yr[yr.length-1]:null,c0=js!==null&&js.kind==="assistant-turn"&&js.streaming,Dp=()=>!H||!Ae?null:(0,b.jsx)("div",{className:"dui-tray",children:(0,b.jsxs)("div",{className:"dui-tray-inner dui-completion-inner",children:[(0,b.jsxs)("div",{className:"dui-completion-left",children:[(0,b.jsx)("span",{className:"dui-completion-icon","aria-hidden":"true",children:(0,b.jsx)(In,{size:15})}),(0,b.jsxs)("div",{className:"dui-completion-copy",children:[(0,b.jsx)("h2",{className:"dui-completion-title",children:P||J||(t==="en"?"Ready to launch":"\u6784\u5EFA\u5B8C\u6210")}),(0,b.jsx)("p",{className:"dui-completion-desc",children:ae||(t==="en"?"Your app is built and ready to open.":"\u5E94\u7528\u5DF2\u5B8C\u6210\u6784\u5EFA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002")})]})]}),(0,b.jsxs)("div",{className:"dui-completion-actions",children:[(0,b.jsxs)("button",{type:"button",className:"dui-btn dui-btn-primary",disabled:ne,onClick:Ae,children:[(0,b.jsx)(pb,{size:11}),(0,b.jsx)("span",{children:ne?t==="en"?"Opening\u2026":"\u6B63\u5728\u6253\u5F00\u2026":t==="en"?"Open app":"\u7ACB\u5373\u6253\u5F00"})]}),L&&(0,b.jsx)("button",{type:"button",className:"dui-btn dui-btn-subtle",onClick:L,children:t==="en"?"Details":"\u67E5\u770B\u8BE6\u60C5"})]})]})}),qs=()=>xe||(oe!=null?(0,b.jsx)(Oo,{timeline:oe,running:ue,locale:t,collapsible:l,autoCollapseOnComplete:l,defaultCollapsed:l&&!ue,suppressEmptyWorkingPill:!0}):null);return(0,b.jsxs)("div",{className:["dui-root","dui-agent-view",n?"dui-agent-view-compact":"",a||""].filter(Boolean).join(" "),"data-mode":kt,children:[r0&&(0,b.jsxs)("header",{className:"dui-agent-header",children:[(0,b.jsxs)("div",{className:"dui-agent-header-left",children:[(0,b.jsx)("span",{className:"dui-agent-thread-title",title:Np,children:Np}),c&&(0,b.jsx)("span",{className:"dui-pill dui-scope-pill",title:c,children:c})]}),(0,b.jsxs)("div",{className:"dui-agent-header-right",children:[w,(p!==void 0||f)&&(0,b.jsxs)("div",{ref:Is,className:"dui-history-anchor",children:[(0,b.jsxs)("button",{type:"button",className:"dui-btn dui-btn-sm dui-btn-ghost dui-history-trigger","aria-haspopup":"dialog","aria-expanded":Ia,onClick:()=>Ls(V=>!V),children:[(0,b.jsx)(ub,{size:13}),(0,b.jsx)("span",{children:t==="en"?"History":"\u5386\u53F2\u5BF9\u8BDD"}),p&&p.length>0&&(0,b.jsx)("span",{className:"dui-history-count dui-num",children:p.length}),(0,b.jsx)(hr,{size:11})]}),Ia&&(0,b.jsx)("div",{className:"dui-history-drawer",children:(0,b.jsx)(Ab,{sessions:p??[],activeSessionId:d,locale:t,scopeFilters:h,activeScopeFilter:g,onScopeFilterChange:v,onSelectSession:f,onNewSession:x,onDeleteSession:y,onRenameSession:A,onTogglePinSession:m,onClose:()=>Ls(!1)})})]}),x&&(0,b.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-sm","aria-label":t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",title:t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",onClick:x,children:(0,b.jsx)(Ns,{size:14})})]})]}),(0,b.jsxs)("div",{className:"dui-stream-stage",children:[(0,b.jsx)("div",{ref:Uo,className:"dui-stream-scroll",onScroll:i0,children:(0,b.jsxs)("div",{className:"dui-stream",children:[B&&(0,b.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:B}),ee&&(0,b.jsx)("p",{className:"dui-notice","data-kind":ee.kind,role:ee.kind==="error"?"alert":"status",children:ee.text}),xr?(0,b.jsxs)("div",{className:"dui-chat-messages",children:[yr.map((V,nt)=>{if(V.kind==="user")return(0,b.jsx)("div",{className:"dui-user-row",children:(0,b.jsx)("div",{className:"dui-user-bubble",children:V.text})},V.id);if(V.kind==="system")return(0,b.jsx)("div",{className:"dui-system-note",role:"note",children:V.text},V.id);let kr=nt===yr.length-1;return(0,b.jsx)(zw,{turn:V,locale:t,foldCompletedTurns:xn,collapsedReplyMode:o,timelineAutoCollapse:l,liveActivity:kr?ie:void 0,elapsedSec:kr?be:void 0,renderMath:X,renderVisualBlock:Y,onCitationClick:O},V.id)}),Vs&&!c0&&(0,b.jsx)(up,{liveActivity:ie,elapsedSec:be,locale:t}),me,S||(0,b.jsxs)(b.Fragment,{children:[qs(),Dp()]})]}):kt==="build"?(0,b.jsxs)(b.Fragment,{children:[Mp&&(0,b.jsx)("div",{className:"dui-user-row",children:(0,b.jsx)("div",{className:"dui-user-bubble",children:Mp})}),(0,b.jsxs)("div",{className:"dui-ai-block",children:[Vs&&(0,b.jsx)(up,{liveActivity:ie,elapsedSec:be,locale:t}),me,S||(0,b.jsxs)(b.Fragment,{children:[qs(),Ep?(0,b.jsx)("div",{className:"dui-latest-text",role:"region","aria-label":t==="en"?"Latest reply":"\u6700\u65B0\u56DE\u590D",children:(0,b.jsx)(gr,{text:Ep,locale:t,streaming:ue,renderMath:X,renderVisualBlock:Y,onCitationClick:O})}):$?(0,b.jsx)("p",{className:"dui-ai-prose",children:$}):null,Dp()]})]})]}):ue?(0,b.jsxs)("div",{className:"dui-chat-messages",children:[Vs&&(0,b.jsx)(up,{liveActivity:ie,elapsedSec:be,locale:t}),qs(),me,S]}):j||(0,b.jsxs)("div",{className:"dui-chat-empty",children:[(0,b.jsx)("span",{className:"dui-chat-empty-badge","aria-hidden":"true",children:(0,b.jsx)(gb,{size:16})}),(0,b.jsx)("p",{className:"dui-chat-empty-title",children:M||(t==="en"?"Ask anything":"\u5F00\u59CB\u5BF9\u8BDD")}),R&&(0,b.jsx)("p",{className:"dui-chat-empty-desc",children:R}),C&&C.length>0&&F&&(0,b.jsx)("div",{className:"dui-quick-prompts",children:C.map(V=>(0,b.jsx)("button",{type:"button",className:"dui-quick-prompt-btn",onClick:()=>void F(V.prompt),children:V.label},V.id))})]})]})}),Bs&&(0,b.jsxs)("button",{type:"button",className:"dui-scroll-bottom-btn","aria-label":t==="en"?"Scroll to bottom":"\u56DE\u5230\u5E95\u90E8",onClick:()=>Ps(!0),children:[(0,b.jsx)(sb,{size:12}),(0,b.jsx)("span",{children:t==="en"?"Latest":"\u56DE\u5230\u5E95\u90E8"})]})]}),q&&(0,b.jsx)("div",{className:"dui-composer-dock",children:(0,b.jsxs)("form",{className:"dui-composer-card","data-composer-card":"",onSubmit:Rp,children:[Z&&Z.length>0&&(0,b.jsx)("div",{className:"dui-context-bar",role:"list","aria-label":t==="en"?"Attached context":"\u4E0A\u4E0B\u6587\u5F15\u7528",children:Z.map(V=>(0,b.jsxs)("span",{className:"dui-context-chip","data-kind":V.kind||"text",role:"listitem",title:V.preview||V.label,children:[V.imageUrl?(0,b.jsx)("img",{className:"dui-context-chip-thumb",src:V.imageUrl,alt:""}):V.kind==="image"||V.kind==="region"?(0,b.jsx)(ep,{size:12,className:"dui-context-chip-icon"}):(0,b.jsx)($d,{size:12,className:"dui-context-chip-icon"}),(0,b.jsx)("span",{className:"dui-context-chip-label",children:V.label}),V.meta&&(0,b.jsx)("span",{className:"dui-context-chip-meta dui-num",children:V.meta}),et&&(0,b.jsx)("button",{type:"button",className:"dui-context-chip-remove","aria-label":`${t==="en"?"Remove":"\u79FB\u9664"} ${V.label}`,onClick:()=>et(V.id),children:(0,b.jsx)(fr,{size:10})})]},V.id))}),(0,b.jsx)("div",{className:"dui-composer-scroll",children:(0,b.jsx)("textarea",{ref:Us,rows:1,className:"dui-composer-textarea",value:yn,disabled:ye,placeholder:Ha||(kt==="build"?t==="en"?"Add follow-up instructions\u2026":"\u8865\u5145\u8981\u6C42\u6216\u8C03\u6574\u65B9\u5411\u2026":t==="en"?"Ask a question\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),onChange:V=>Tp(V.target.value),onKeyDown:V=>{V.nativeEvent.isComposing||V.key==="Enter"&&!V.shiftKey&&(V.preventDefault(),wr&&Rp())}})}),(0,b.jsxs)("div",{className:"dui-composer-row",children:[(0,b.jsx)("div",{className:"dui-composer-tools",children:Me}),(0,b.jsxs)("div",{className:"dui-composer-trailing",children:[Ue,br&&(0,b.jsx)(Mb,{compact:!0,locale:t,disabled:ye,...hi,onTranscript:s0}),ue&&wr&&W&&(0,b.jsx)("button",{type:"button",className:"dui-composer-stop-secondary",disabled:Ze,"aria-label":t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:W,children:Ze?(0,b.jsx)(Un,{size:12}):(0,b.jsx)(Ro,{size:11})}),ue&&!wr&&W?(0,b.jsx)("button",{type:"button",className:"dui-composer-send dui-composer-send-stop",disabled:Ze,"aria-label":t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:W,children:Ze?(0,b.jsx)(Un,{size:14}):(0,b.jsx)(Ro,{size:12})}):(0,b.jsx)("button",{type:"submit",className:"dui-composer-send",disabled:!wr,"aria-busy":ye||void 0,"aria-label":t==="en"?"Send":"\u53D1\u9001",title:t==="en"?"Send (Enter)":"\u53D1\u9001 (Enter)",children:ye?(0,b.jsx)(Un,{size:14}):(0,b.jsx)(lb,{size:16})})]})]})]})})]})}var Fb=de(Tt(),1);var _b={panel:"APP \u4E2D\u5FC3",title:"APP \u4E2D\u5FC3",modeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",modeOrdinary:"\u666E\u901A\u7528\u6237",modeProfessional:"\u4E13\u4E1A\u7528\u6237",modeOrdinaryHint:"\u4E0D\u60F3\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeProfessionalHint:"\u6211\u9700\u8981\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeSwitchedOrdinary:"\u5DF2\u5207\u6362\u4E3A\u666E\u901A\u7528\u6237\u6A21\u5F0F\u3002",modeSwitchedProfessional:"\u5DF2\u5207\u6362\u4E3A\u4E13\u4E1A\u7528\u6237\u6A21\u5F0F\u3002",modeSaveError:"\u65E0\u6CD5\u4FDD\u5B58\u6A21\u5F0F\u3002\u672C\u6B21\u9009\u62E9\u53EA\u5728\u5F53\u524D\u7A97\u53E3\u6709\u6548\u3002",onboardingTitle:"\u6B22\u8FCE\u4F7F\u7528 APP \u4E2D\u5FC3",onboardingSubtitle:"\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\uFF0C\u4E4B\u540E\u968F\u65F6\u53EF\u5728\u8BBE\u7F6E\u4E2D\u5FC3\u8C03\u6574\u3002",onboardingUpdateBadge:"\u65B0\u7248\u5F15\u5BFC",onboardingStep1Label:"\u534F\u4F5C\u6A21\u5F0F",onboardingStep2Label:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",onboardingStepProgress:"\u7B2C {step} / {total} \u6B65",onboardingStep1Title:"\u9009\u62E9\u521B\u5EFA\u534F\u4F5C\u65B9\u5F0F",onboardingStep1Subtitle:"\u51B3\u5B9A\u65B0\u5EFA\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u5BF9\u9F50\u6280\u672F\u7EC6\u8282\u3002",onboardingStep2Title:"\u914D\u7F6E\u589E\u5F3A\u63D2\u4EF6\u7684\u4F5C\u7528\u8303\u56F4",onboardingStep2Subtitle:"APP \u4E2D\u5FC3\u5185\u7F6E\u4E86 Better PTC \u4E0E Better Ask \u4E24\u9879\u53EF\u914D\u7F6E\u8303\u56F4\u7684\u589E\u5F3A\u63D2\u4EF6\uFF0C\u5E76\u968F\u5305\u96C6\u6210\u5B98\u65B9 GenUI \u53EF\u89C6\u5316\u6E32\u67D3\u7EC4\u4EF6\u3002\u4FEE\u6539\u540E\u5373\u65F6\u751F\u6548\uFF0C\u65E0\u9700\u91CD\u542F\u3002",onboardingOrdinaryDescription:"\u4E0D\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF0C\u81EA\u52A8\u9009\u597D\u6846\u67B6\u4E0E\u4F9D\u8D56\uFF0C\u7528\u754C\u9762\u8349\u56FE\u786E\u8BA4\u540E\u76F4\u63A5\u6253\u5305\u3002",onboardingProfessionalDescription:"\u5148\u8BF4\u660E\u67B6\u6784\u3001\u6280\u672F\u6808\u9009\u62E9\u3001\u80FD\u529B\u6743\u9650\u4E0E\u53D6\u820D\uFF0C\u786E\u8BA4\u540E\u518D\u52A8\u624B\u6784\u5EFA\u3002",onboardingNext:"\u4E0B\u4E00\u6B65",onboardingPrev:"\u4E0A\u4E00\u6B65",onboardingFinish:"\u5B8C\u6210\u5E76\u5F00\u59CB",onboardingSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",onboardingCancelReturn:"\u8FD4\u56DE\u8BBE\u7F6E",onboardingSaveError:"\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",scopeAppCenterOnly:"\u4EC5 App Center \u4F1A\u8BDD",scopeAllSessions:"\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",pluginScopePtcTitle:"Better PTC\uFF08\u7B49\u5F85\u671F\u95F4\u6682\u505C\u8BA1\u65F6\uFF09",pluginScopePtcDesc:"\u5728\u7B49\u5F85\u4F60\u56DE\u7B54\u95EE\u9898\u6216\u5BA1\u67E5\u65B9\u6848\u671F\u95F4\u81EA\u52A8\u6682\u505C PTC 60 \u79D2\u5012\u8BA1\u65F6\uFF0C\u907F\u514D\u957F\u4EFB\u52A1\u88AB\u610F\u5916\u8D85\u65F6\u4E2D\u65AD\u3002",pluginScopePtcStandardLabel:"\u666E\u901A PTC",pluginScopePtcStandardStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcStandardStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 60s \u8017\u5C3D",pluginScopePtcStandardResult:"\u8D85\u65F6\u4E2D\u65AD",pluginScopePtcBetterLabel:"Better PTC",pluginScopePtcBetterStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcBetterStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6",pluginScopePtcBetterResult:"\u6062\u590D\u5E76\u5B8C\u6210",pluginScopeAskTitle:"Better Ask\uFF08\u53EF\u89C6\u5316\u8349\u56FE\u63D0\u95EE\uFF09",pluginScopeAskDesc:"\u652F\u6301\u4EA4\u4E92\u5F0F\u754C\u9762\u8349\u56FE\u9884\u89C8\u3001\u5E76\u6392\u65B9\u6848\u5BF9\u6BD4\u4E0E\u66F4\u6E05\u6670\u7684\u63D0\u95EE\u5361\u7247\uFF0C\u70B9\u51FB\u4E0B\u65B9\u6807\u7B7E\u53EF\u76F4\u63A5\u4F53\u9A8C\u3002",pluginScopeAskPreviewBadge:"\u53EF\u4EA4\u4E92\u793A\u4F8B",pluginScopeAskPreviewTimer:"\u8BA1\u65F6\u5DF2\u6682\u505C",pluginScopeAskPreviewQ:"\u4F60\u66F4\u504F\u597D\u54EA\u79CD\u5DE5\u4F5C\u533A\u5E03\u5C40\uFF1F",pluginScopeAskTabA:"\u65B9\u6848 A \xB7 \u7D27\u51D1\u5206\u680F",pluginScopeAskTabB:"\u65B9\u6848 B \xB7 \u5361\u7247\u7F51\u683C",pluginScopeAskPreviewNoteA:"\u5DE6\u4FA7\u5927\u7EB2\u6811 + \u53F3\u4FA7\u4E13\u6CE8\u7F16\u8F91\u533A",pluginScopeAskPreviewNoteB:"\u53CC\u680F\u6982\u89C8\u5361\u7247 + \u5FEB\u901F\u7B5B\u9009\u9876\u680F",pluginScopeGenuiTitle:"GenUI\uFF08@changfenhuang/dsh-genui\uFF09",pluginScopeGenuiDesc:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E\u5B98\u65B9 GenUI \u6E32\u67D3\u80FD\u529B\uFF0C\u5728\u6240\u6709 DSH \u5BF9\u8BDD\u4E0E\u5185\u7F6E\u5E94\u7528\u4E2D\u652F\u6301\u4EA4\u4E92\u5F0F\u56FE\u8868\u3001Mermaid \u6D41\u7A0B\u56FE\u3001ECharts \u4E0E 3D \u89C6\u56FE\uFF1B\u53EF\u5728 DSH \u539F\u751F\u8BBE\u7F6E\u4E2D\u7BA1\u7406\u3002",pluginScopeGenuiBadge:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E",pluginScopeGenuiTagCharts:"ECharts \u56FE\u8868",pluginScopeGenuiTagMermaid:"Mermaid \u6D41\u7A0B\u56FE",pluginScopeGenuiTag3d:"3D / \u4EA4\u4E92\u89C6\u56FE",pluginScopeSaved:"\u5DF2\u66F4\u65B0\u63D2\u4EF6\u80FD\u529B\u8303\u56F4\uFF0C\u7ACB\u5373\u751F\u6548\u3002",pluginScopeSaveError:"\u66F4\u65B0\u63D2\u4EF6\u8303\u56F4\u5931\u8D25\uFF1A{error}",continue:"\u7EE7\u7EED",searchPlaceholder:"\u641C\u7D22\u5E94\u7528\u2026",searchEmptyTitle:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5E94\u7528",searchEmptyClear:"\u6E05\u7A7A\u641C\u7D22",installApp:"\u5B89\u88C5",installExternalApp:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",newAppShort:"\u65B0\u5EFA",newApp:"\u65B0\u5EFA\u5E94\u7528",settingsTitle:"\u8BBE\u7F6E\u4E2D\u5FC3",back:"\u8FD4\u56DE",backToList:"APP \u4E2D\u5FC3",refresh:"\u5237\u65B0",loadingApps:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026",myAppsSectionHeading:"\u6211\u7684\u5E94\u7528",displayModeLabel:"\u5C55\u793A\u5F62\u6001",displayMode_sidebar:"\u4EC5\u4FA7\u8FB9\u680F",displayMode_app:"\u4EC5\u72EC\u7ACB APP",displayMode_both:"\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",displayModeShort_sidebar:"\u4FA7\u8FB9\u680F",displayModeShort_app:"\u72EC\u7ACB APP",displayModeShort_both:"\u4FA7\u8FB9\u680F \xB7 APP",displayModeDesc_sidebar:"\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u4E2D\u5373\u5F00\u5373\u7528\uFF0C\u4E0D\u989D\u5916\u5360\u7528\u5E94\u7528\u7A0B\u5E8F\u76EE\u5F55",displayModeDesc_app:"\u6253\u5305\u5B89\u88C5\u5230 ~/Applications\uFF0C\u652F\u6301 Dock\u3001\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",displayModeDesc_both:"\u540C\u65F6\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u5E76\u5B89\u88C5\u72EC\u7ACB macOS \u5E94\u7528\u5305",displayModeNoMainViewHint:"\u6B64\u5E94\u7528\u4E3A\u83DC\u5355\u680F/\u60AC\u6D6E\u7A97\u4E13\u7528\u5F62\u6001\uFF0C\u4EC5\u652F\u6301\u4F5C\u4E3A\u72EC\u7ACB APP \u8FD0\u884C\u3002",openInSidebar:"\u4FA7\u8FB9\u680F\u6253\u5F00",openStandaloneApp:"\u72EC\u7ACB APP \u6253\u5F00",openStandaloneShort:"\u72EC\u7ACB\u6253\u5F00",switchToBothAndOpen:"\u4EE5\u72EC\u7ACB APP \u6253\u5F00",switchingToApp:"\u6B63\u5728\u6253\u5305\u72EC\u7ACB APP\u2026",embeddedReload:"\u5237\u65B0\u9875\u9762",embeddedQuickEdit:"\u5FEB\u6377\u4FEE\u6539",embeddedQuickEditDrawerTitle:"\u5FEB\u6377\u4FEE\u6539\u8FDB\u5C55",embeddedQuickEditResizeHandle:"\u62D6\u62FD\u8C03\u6574\u5FEB\u6377\u4FEE\u6539\u62BD\u5C49\u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09",embeddedQuickEditPopout:"\u5728\u6784\u5EFA\u89C6\u56FE\u6253\u5F00",embeddedQuickEditDoneReloaded:"\u4FEE\u6539\u5DF2\u5B8C\u6210\uFF0C\u9875\u9762\u5DF2\u81EA\u52A8\u5237\u65B0\u3002",embeddedFloatingOpen:"\u547C\u51FA\u60AC\u6D6E\u7A97",embeddedFloatingOpened:"\u5DF2\u547C\u51FA\u60AC\u6D6E\u7A97\u3002",embeddedFloatingError:"\u65E0\u6CD5\u547C\u51FA\u60AC\u6D6E\u7A97\uFF1A{error}",embeddedSettings:"\u5E94\u7528\u8BBE\u7F6E",embeddedUnavailableTitle:"\u5E94\u7528\u89C6\u56FE\u6682\u4E0D\u53EF\u7528",embeddedUnavailableDesc:"\u672C\u5730\u5E95\u5EA7\u6865\u63A5\u5C1A\u672A\u5C31\u7EEA\u6216\u8BE5\u5E94\u7528\u7F3A\u5C11\u4E3B\u9875\u9762\u5165\u53E3\u3002",embeddedOpenTroubleshoot:"\u524D\u5F80\u81EA\u52A8\u6392\u969C",builtinSectionHeading:"\u5185\u7F6E\u63A8\u8350\u5E94\u7528",builtinSectionSubtitle:"\u5F00\u7BB1\u5373\u7528\uFF0C\u4E00\u952E\u56FA\u5B9A\u5230 DSH \u5DE6\u4FA7\u680F\u6216\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",builtinInstalledBadge:"\u5DF2\u5B89\u88C5",builtinUpdateBadge:"\u6709\u65B0\u7248\u672C",builtinInstallNow:"\u4E00\u952E\u5B89\u88C5",builtinInstalling:"\u5B89\u88C5\u4E2D\u2026",builtinUpdateNow:"\u66F4\u65B0\u81F3 v{version}",builtinUpdating:"\u66F4\u65B0\u4E2D\u2026",builtinInstallSuccess:"\u5DF2\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u300C{name}\u300D\u3002",builtinUpdateSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3\u6700\u65B0\u7248\u672C\u3002",builtinInstallError:"\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u5931\u8D25\uFF1A{error}",builtinPreviewKnowledgeBadge:"\u6587\u6863 \xB7 \u77E5\u8BC6\u5E93",builtinPreviewKnowledgeExport:"DOCX / PPTX",builtinPreviewPaperBadge:"PDF \xB7 arXiv",builtinPreviewPaperAsk:"AI \u7CBE\u8BFB",installModalTitle:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",installTabGithub:"GitHub",installTabNpm:"npm",installTabArchive:"\u538B\u7F29\u5305",installTabLocal:"\u672C\u5730\u8DEF\u5F84",installGithubPlaceholder:"owner/repo \u6216 https://github.com/owner/repo",installGithubRefLabel:"\u5206\u652F / \u6807\u7B7E\uFF08\u53EF\u9009\uFF09",installGithubRefPlaceholder:"\u5982 main \u6216 v1.0.0",installGithubSubpathLabel:"\u5B50\u76EE\u5F55\uFF08\u53EF\u9009\uFF09",installGithubSubpathPlaceholder:"\u5982 apps/my-tool",installNpmPlaceholder:"\u5305\u540D\u6216\u5305\u540D@\u7248\u672C\uFF0C\u5982 @org/dsh-tool@latest",installArchivePlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u672C\u5730 .zip / .tar.gz / .tgz \u6587\u4EF6\u8DEF\u5F84",installLocalPlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u5305\u542B app.json \u7684\u672C\u5730\u6587\u4EF6\u5939\u8DEF\u5F84",installBrowseFile:"\u9009\u62E9\u6587\u4EF6\u2026",installBrowseFolder:"\u9009\u62E9\u6587\u4EF6\u5939\u2026",installInspectAction:"\u89E3\u6790\u5E76\u9884\u89C8",installInspecting:"\u6B63\u5728\u89E3\u6790\u6765\u6E90\u2026",installInspectError:"\u89E3\u6790\u6765\u6E90\u5931\u8D25\uFF1A{error}",installLocationRequired:"\u8BF7\u5148\u8F93\u5165\u6216\u9009\u62E9\u5B89\u88C5\u6765\u6E90\u8DEF\u5F84\u3002",installCandidatesTitle:"\u68C0\u6D4B\u5230\u591A\u4E2A\u5E94\u7528\uFF0C\u8BF7\u9009\u62E9\u8981\u5B89\u88C5\u7684\u4E00\u9879",installCustomNameLabel:"\u81EA\u5B9A\u4E49\u5E94\u7528\u540D\u79F0\uFF08\u53EF\u9009\uFF09",installCustomNamePlaceholder:"\u7559\u7A7A\u5219\u4F7F\u7528\u9ED8\u8BA4\u540D\u79F0",installOverwriteLabel:"\u5DF2\u5B58\u5728\u540C ID \u5E94\u7528\uFF0C\u8986\u76D6\u66F4\u65B0\u5B89\u88C5",installConfirmAction:"\u786E\u8BA4\u5B89\u88C5",installConfirming:"\u6B63\u5728\u5B89\u88C5\u2026",installConfirmError:"\u5B89\u88C5\u5931\u8D25\uFF1A{error}",installSuccessTitle:"\u5DF2\u5B89\u88C5\u300C{name}\u300D",installSuccessDesc:"\u5E94\u7528\u5DF2\u5C31\u7EEA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002",installOpenNow:"\u7ACB\u5373\u6253\u5F00",installBackToSource:"\u66F4\u6362\u6765\u6E90",installSourceKind_github:"GitHub",installSourceKind_npm:"npm",installSourceKind_archive:"\u538B\u7F29\u5305",installSourceKind_local:"\u672C\u5730\u76EE\u5F55",installSourceKind_builtin:"\u5185\u7F6E\u5E94\u7528",installSourceKind_created:"\u672C\u5730\u521B\u5EFA",editAppAction:"\u7F16\u8F91",editModalTitle:"\u7F16\u8F91\u5E94\u7528\u4FE1\u606F",editNameLabel:"\u5E94\u7528\u540D\u79F0",editNamePlaceholder:"\u8F93\u5165\u5E94\u7528\u663E\u793A\u540D\u79F0",editDescLabel:"\u5E94\u7528\u7B80\u4ECB",editDescPlaceholder:"\u7B80\u77ED\u63CF\u8FF0\u8FD9\u4E2A\u5E94\u7528\u7684\u7528\u9014\u2026",editIconLabel:"\u5E94\u7528\u56FE\u6807",editIconTabTemplate:"\u5185\u7F6E\u56FE\u6807\u6A21\u677F",editIconTabUpload:"\u4E0A\u4F20\u672C\u5730\u56FE\u7247",editIconUploadAction:"\u9009\u62E9 SVG / PNG \u56FE\u7247",editIconUploadHint:"\u652F\u6301 SVG\u3001PNG\u3001WebP\uFF08\u6700\u5927 2 MB\uFF09\uFF0C\u5EFA\u8BAE\u65B9\u5F62\u56FE\u6807",editIconTooLarge:"\u56FE\u6807\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 2 MB\u3002",editIconInvalidType:"\u4EC5\u652F\u6301 SVG\u3001PNG\u3001JPEG \u6216 WebP \u683C\u5F0F\u56FE\u7247\u3002",editIconReset:"\u6062\u590D\u539F\u56FE\u6807",editSaveAction:"\u4FDD\u5B58\u66F4\u6539",editSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",editSaveSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u5E94\u7528\u4FE1\u606F\u3002",editSaveError:"\u4FDD\u5B58\u5E94\u7528\u4FE1\u606F\u5931\u8D25\uFF1A{error}",editNameRequired:"\u5E94\u7528\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A\u3002",checkUpdateAction:"\u68C0\u67E5\u66F4\u65B0",checkingUpdate:"\u68C0\u67E5\u4E2D\u2026",updateNowAction:"\u7ACB\u5373\u66F4\u65B0",updatingApp:"\u6B63\u5728\u66F4\u65B0\u2026",updateAvailableNotice:"\u53D1\u73B0\u65B0\u7248\u672C v{latest}\uFF08\u5F53\u524D v{current}\uFF09",updateUpToDateNotice:"\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08v{current}\uFF09\u3002",updateSuccessNotice:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3 v{version}\u3002",updateErrorNotice:"\u66F4\u65B0\u5931\u8D25\uFF1A{error}",emptyStudioHeading:"\u60F3\u7ED9\u4F60\u7684 Mac \u505A\u4E2A\u4EC0\u4E48\u5C0F\u5E94\u7528\uFF1F",emptyStudioSubtitle:"\u8BF4\u51FA\u4F60\u7684\u60F3\u6CD5\uFF0C\u5148\u770B\u754C\u9762\u8349\u56FE\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",emptyStudioPlaceholder:"\u4F8B\u5982\uFF1A\u6309 \u2325 Space \u5524\u51FA\u4E00\u4E2A\u684C\u9762\u5C0F\u6D6E\u7A97\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5E2E\u6211\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\u5E76\u8BFB\u51FA\u6765\u2026",emptyStudioSubmit:"\u5F00\u59CB\u8BBE\u8BA1",emptyStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",starterSectionHeading:"\u6216\u8005\u76F4\u63A5\u4ECE\u4E00\u4E2A\u5E38\u89C1\u5F62\u6001\u5F00\u59CB",starterUseAction:"\u7528\u6B64\u7075\u611F \u2192",starterVoiceName:"\u968F\u8EAB\u542C\u8BB0",starterVoiceForm:"\u60AC\u6D6E\u7A97 \xB7 \u2325Space",starterVoiceDesc:"\u6309\u4F4F\u5FEB\u6377\u952E\u968F\u65F6\u53E3\u8FF0\u63D0\u95EE\uFF0C\u81EA\u52A8\u8BFB\u51FA\u56DE\u7B54\u5E76\u6574\u7406\u8981\u70B9",starterVoicePrompt:"\u505A\u4E00\u4E2A\u6309 \u2325 Space \u5524\u51FA\u7684\u684C\u9762\u60AC\u6D6E\u7A97\u5E94\u7528\u300C\u968F\u8EAB\u542C\u8BB0\u300D\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5411 DSH \u63D0\u95EE\u6216\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\uFF0C\u5E76\u81EA\u52A8\u7528\u8BED\u97F3\u8BFB\u51FA\u56DE\u7B54\u4E0E\u6574\u7406\u8981\u70B9",starterVoicePreviewHint:"\u5E2E\u6211\u603B\u7ED3\u521A\u624D\u526A\u8D34\u677F\u2026",starterMorningName:"\u6668\u95F4\u64AD\u62A5",starterMorningForm:"\u83DC\u5355\u680F \xB7 \u6BCF\u65E5 09:00",starterMorningDesc:"\u6BCF\u5929 09:00 \u81EA\u52A8\u6C47\u603B\u65E5\u5386\u4E0E\u5F85\u529E\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5373\u53EF\u8FFD\u95EE",starterMorningPrompt:"\u505A\u4E00\u4E2A\u5E38\u9A7B\u83DC\u5355\u680F\u7684\u5E94\u7528\u300C\u6668\u95F4\u64AD\u62A5\u300D\uFF0C\u6BCF\u5929 09:00 \u5B9A\u65F6\u6C47\u603B\u4ECA\u65E5\u91CD\u70B9\u4E0E\u5F85\u529E\uFF0C\u652F\u6301\u4E00\u952E\u8BED\u97F3\u64AD\u62A5\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5F39\u7A97\u53EF\u76F4\u63A5\u7EE7\u7EED\u8FFD\u95EE",starterMorningPreviewTitle:"\u4ECA\u65E5 3 \u9879\u91CD\u70B9",starterMorningPreviewPlay:"\u25B6 \u64AD\u62A5",starterTidyName:"\u684C\u9762\u7406\u8D27\u5458",starterTidyForm:"\u72EC\u7ACB\u7A97\u53E3",starterTidyDesc:"\u4E00\u952E\u8BC6\u522B\u4E0B\u8F7D\u4E0E\u622A\u56FE\u76EE\u5F55\uFF0C\u81EA\u52A8\u91CD\u547D\u540D\u5F52\u6863\u5E76\u53D1\u7CFB\u7EDF\u901A\u77E5",starterTidyPrompt:"\u505A\u4E00\u4E2A\u72EC\u7ACB\u7A97\u53E3\u5E94\u7528\u300C\u684C\u9762\u7406\u8D27\u5458\u300D\uFF0C\u4E00\u952E\u626B\u63CF\u4E0B\u8F7D\u548C\u622A\u56FE\u6587\u4EF6\u5939\uFF0C\u81EA\u52A8\u5206\u7C7B\u91CD\u547D\u540D\u5E76\u5F52\u6863\u6574\u7406\uFF0C\u5B8C\u6210\u540E\u53D1\u9001 macOS \u7CFB\u7EDF\u901A\u77E5",starterTidyPreviewStatus:"\u5DF2\u5F52\u6863 14 \u9879",starterPomoName:"\u9759\u9ED8\u756A\u8304",starterPomoForm:"\u83DC\u5355\u680F\u8BA1\u65F6\u5668",starterPomoDesc:"\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u8BA1\u65F6\u5668\uFF0C\u652F\u6301\u5FEB\u6377\u952E\u5F00\u5173\u4E0E\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPrompt:"\u505A\u4E00\u4E2A\u4E0D\u9700\u8981\u8054\u7F51\u6216 AI \u7684\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u756A\u8304\u949F\u300C\u9759\u9ED8\u756A\u8304\u300D\uFF0C\u652F\u6301\u5168\u5C40\u5FEB\u6377\u952E\u5F00\u59CB/\u6682\u505C\u300125 \u5206\u949F\u4E13\u6CE8\u5012\u8BA1\u65F6\u4E0E\u6BCF\u65E5\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPreviewCaption:"\u4E13\u6CE8\u4E2D \xB7 \u65E0\u9700 AI",activeBuildRunning:"\u6B63\u5728\u6784\u5EFA\u4E2D",activeBuildPhaseThinking:"\u6B63\u5728\u6784\u601D\u65B9\u6848",activeBuildPhaseTool:"\u6B63\u5728\u7F16\u5199\u4E0E\u9A8C\u8BC1",activeBuildPhaseSubagent:"\u540E\u53F0\u5E76\u884C\u6784\u5EFA\u4E2D",activeBuildPhaseQuestion:"\u7B49\u5F85\u4F60\u7684\u786E\u8BA4",activeBuildPhaseApproval:"\u7B49\u5F85\u4F60\u7684\u5BA1\u6279",activeBuildReturn:"\u8FD4\u56DE\u6784\u5EFA\u89C6\u56FE \u2192",formFactor_window:"\u72EC\u7ACB\u7A97\u53E3",formFactor_floating:"\u60AC\u6D6E\u7A97",formFactor_tray:"\u83DC\u5355\u680F",openApp:"\u6253\u5F00",focusApp:"\u5207\u5230\u524D\u53F0",openingApp:"\u6B63\u5728\u6253\u5F00\u2026",quitApp:"\u9000\u51FA",quittingApp:"\u6B63\u5728\u9000\u51FA\u2026",quitSuccess:"\u5DF2\u9000\u51FA\u300C{name}\u300D\u3002",quitError:"\u9000\u51FA\u5E94\u7528\u5931\u8D25\uFF1A{error}",runningBadge:"\u8FD0\u884C\u4E2D",chatModify:"\u5BF9\u8BDD\u4FEE\u6539",continueChatModify:"\u7EE7\u7EED\u5BF9\u8BDD\u4FEE\u6539",packagedBadge:"\u5DF2\u5B89\u88C5",draftBadge:"\u8349\u7A3F",noDescription:"\u6682\u65E0\u5E94\u7528\u8BF4\u660E",launchSuccess:"\u5DF2\u6253\u5F00\u300C{name}\u300D\u3002",launchError:"\u6253\u5F00\u5E94\u7528\u5931\u8D25\uFF1A{error}",repackSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5230 {path}\u3002",repackError:"\u91CD\u65B0\u6253\u5305\u5931\u8D25\uFF1A{error}",deleteSuccess:"\u5DF2\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\u3002",deleteError:"\u5378\u8F7D\u5220\u9664\u5931\u8D25\uFF1A{error}",cap_agent:"\u667A\u80FD\u5BF9\u8BDD",cap_stt:"\u8BED\u97F3\u8F93\u5165",cap_tts:"\u8BED\u97F3\u6717\u8BFB",cap_cua:"\u684C\u9762\u64CD\u63A7",cap_schedule:"\u5B9A\u65F6\u8FD0\u884C",cap_mcp:"MCP",cap_skills:"Skills",cap_workspace:"\u5DE5\u4F5C\u533A",approvalBannerTitle:"\u684C\u9762\u64CD\u63A7\u786E\u8BA4",approvalPendingCount:"{count} \u9879\u5F85\u786E\u8BA4",approvalHighRisk:"\u9AD8\u98CE\u9669",approvalFromApp:"\u6765\u81EA {name}",approvalAllowOnce:"\u5141\u8BB8\u672C\u6B21",approvalAllowAlways:"\u59CB\u7EC8\u5141\u8BB8",approvalDeny:"\u62D2\u7EDD",approvalResolved:"\u5DF2\u63D0\u4EA4\u5BA1\u6279\u7ED3\u679C\u3002",approvalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",settingsSectionMode:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",settingsSectionAppModels:"\u5168\u5C40 APP \u6A21\u578B\u4E0E API",settingsSectionPlugins:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",settingsSectionHelper:"\u6743\u9650\u4E0E Helper \u72B6\u6001",settingsSectionHotkeys:"\u5168\u5C40\u5FEB\u6377\u952E",settingsSectionVoice:"\u8BED\u97F3\u4E0E\u6717\u8BFB",settingsSectionStorage:"\u6743\u9650\u4E0E\u672C\u5730\u76EE\u5F55",helperSectionDesc:"\u7531\u5355\u4E00\u5E38\u9A7B Helper App \u7EDF\u4E00\u6258\u7BA1\u7CFB\u7EDF\u9EA6\u514B\u98CE\u3001\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\uFF0C\u7528\u6237\u5E94\u7528\u91CD\u5EFA\u65F6\u65E0\u9700\u91CD\u590D\u6388\u6743\u3002",helperStatusTitle:"DSH App Center Helper",helperStatusRunning:"\u8FD0\u884C\u4E2D \xB7 PID {pid}",helperStatusInstalledStopped:"\u5DF2\u5B89\u88C5 \xB7 \u672A\u8FD0\u884C",helperStatusNotInstalled:"\u672A\u5B89\u88C5",helperMicLabel:"\u9EA6\u514B\u98CE\u6743\u9650",helperAccessibilityLabel:"\u8F85\u52A9\u529F\u80FD\u6743\u9650",helperPermAuthorized:"\u5DF2\u6388\u6743",helperPermDenied:"\u5DF2\u62D2\u7EDD",helperPermNotDetermined:"\u5F85\u9996\u6B21\u8BF7\u6C42",helperPermUnknown:"\u672A\u77E5",helperPermTrusted:"\u5DF2\u6388\u6743",helperPermUntrusted:"\u672A\u6388\u6743",helperInstallStartBtn:"\u5B89\u88C5 / \u542F\u52A8 Helper",helperRestartBtn:"\u91CD\u542F Helper",helperInstalling:"\u6B63\u5728\u542F\u52A8\u2026",helperInstallDone:"Helper \u72B6\u6001\u5DF2\u66F4\u65B0\u3002",helperInstallError:"\u542F\u52A8 Helper \u5931\u8D25\uFF1A{error}",helperRefreshBtn:"\u5237\u65B0\u72B6\u6001",helperStatsSummary:"\u5DF2\u6CE8\u518C {hotkeys} \u4E2A\u5FEB\u6377\u952E \xB7 {panels} \u4E2A\u60AC\u6D6E\u7A97",hotkeysSectionDesc:"\u6240\u6709\u5E94\u7528\u5171\u4EAB\u7EDF\u4E00\u5FEB\u6377\u952E\u6CE8\u518C\u8868\uFF0C\u51B2\u7A81\u81EA\u52A8\u63D0\u793A\uFF0C\u4FEE\u6539\u540E\u5373\u65F6\u540C\u6B65\u5230 Helper\u3002",hotkeysEmpty:"\u5F53\u524D\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAppEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAction_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysAction_focusApp:"\u805A\u7126\u5E94\u7528",hotkeysAction_custom:"\u81EA\u5B9A\u4E49\u52A8\u4F5C",hotkeysRecordPrompt:"\u6309\u4E0B\u7EC4\u5408\u952E\u2026",hotkeysRecordClickHint:"\u70B9\u51FB\u5F55\u5236\u5FEB\u6377\u952E\uFF08\u9700\u542B \u2318/\u2325/\u2303\uFF09",hotkeysRecordCancel:"Esc \u53D6\u6D88",hotkeysConflictBadge:"\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysAddForApp:"\u6DFB\u52A0\u5FEB\u6377\u952E",hotkeysRemove:"\u79FB\u9664\u5FEB\u6377\u952E",hotkeysSaved:"\u5DF2\u66F4\u65B0\u5FEB\u6377\u952E\u914D\u7F6E\u3002",hotkeysRemoved:"\u5DF2\u79FB\u9664\u5FEB\u6377\u952E\u3002",hotkeysError:"\u66F4\u65B0\u5FEB\u6377\u952E\u5931\u8D25\uFF1A{error}",hotkeysEnableAria:"\u542F\u7528\u6216\u7981\u7528\u5FEB\u6377\u952E",hotkeysDetailSection:"\u5168\u5C40\u5FEB\u6377\u952E",settingsAppModelsHint:"\u6240\u6709\u5185\u7F6E\u4E0E\u81EA\u5EFA\u5E94\u7528\u5171\u7528\u6B64\u6A21\u578B\u4E0E\u5E76\u53D1\u914D\u7F6E\uFF0C\u5E38\u89C4\u7FFB\u8BD1\u3001\u603B\u7ED3\u4E0E\u95EE\u7B54\u8D70\u65E0\u4F1A\u8BDD\u76F4\u8FDE\uFF0C\u4E0D\u6C61\u67D3\u4F1A\u8BDD\u5217\u8868",settingsLlmConcurrencyTitle:"\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyDesc:"\u6240\u6709 APP \u7684\u76F4\u8FDE LLM API \u8BF7\u6C42\u5171\u4EAB\u6B64\u5E76\u53D1\u4E0A\u9650\uFF081\u2013100\uFF0C\u9ED8\u8BA4 20\uFF09\uFF0C\u8D85\u51FA\u90E8\u5206\u81EA\u52A8\u6392\u961F",settingsLlmConcurrencyReset:"\u6062\u590D\u9ED8\u8BA4 (20)",settingsLlmConcurrencyQueueStatus:"\u5F53\u524D\u8FD0\u884C {active} \xB7 \u6392\u961F {queued}",settingsLlmConcurrencySaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570\u4E3A {value}\u3002",settingsLlmConcurrencySaveError:"\u66F4\u65B0\u5E76\u53D1\u4E0A\u9650\u5931\u8D25\uFF1A{error}",settingsLlmConcurrencyDecrease:"\u51CF\u5C11\u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyIncrease:"\u589E\u52A0\u6700\u5927\u5E76\u53D1\u6570",settingsPrimaryModelTitle:"\u4E3B\u6A21\u578B\uFF08\u6DF1\u5EA6\u95EE\u7B54\u4E0E\u62A5\u544A\u751F\u6210\uFF09",settingsPrimaryModelDesc:"\u7528\u4E8E\u6DF1\u5EA6\u95EE\u7B54\u3001\u8BBA\u6587\u5BFC\u8BFB\u3001Word/PPT \u62A5\u544A\u64B0\u5199\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 High",settingsAuxiliaryModelTitle:"\u8F85\u52A9\u6A21\u578B\uFF08\u7FFB\u8BD1\u3001\u6458\u8981\u4E0E\u5F52\u7C7B\uFF09",settingsAuxiliaryModelDesc:"\u7528\u4E8E\u9010\u9875\u7FFB\u8BD1\u3001\u7F51\u9875\u63D0\u70BC\u3001\u81EA\u52A8\u6807\u7B7E\u7B49\u8F7B\u91CF\u9AD8\u9891\u4EFB\u52A1\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 Low",settingsModelReset:"\u6062\u590D\u9ED8\u8BA4",settingsModelDefaultTag:"\u9ED8\u8BA4",settingsModelSaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u914D\u7F6E\u3002",settingsModelResetDone:"\u5DF2\u6062\u590D\u4E3A\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\u3002",settingsModelSaveError:"\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u5931\u8D25\uFF1A{error}",settingsReopenOnboardingTitle:"\u5F00\u59CB\u6307\u5F15\u4E0E\u529F\u80FD\u4ECB\u7ECD",settingsReopenOnboardingDesc:"\u91CD\u65B0\u6253\u5F00\u53EF\u89C6\u5316\u5F15\u5BFC\uFF0C\u67E5\u770B\u534F\u4F5C\u6A21\u5F0F\u4E0E\u589E\u5F3A\u63D2\u4EF6\u8BF4\u660E",settingsReopenOnboardingBtn:"\u91CD\u65B0\u6253\u5F00\u5F00\u59CB\u6307\u5F15",settingsSttTitle:"\u8BED\u97F3\u8F93\u5165\uFF08\u6309\u4F4F\u8BF4\u8BDD\uFF09",settingsTtsTitle:"\u8BED\u97F3\u6717\u8BFB\uFF08TTS\uFF09",settingsVoiceRemote:"\u5F53\u524D\u4F7F\u7528\u8FDC\u7AEF API \xB7 {provider}",settingsVoiceLocal:"\u5F53\u524D\u4F7F\u7528\u672C\u5730\u63D0\u4F9B\u5546 \xB7 {provider}",settingsVoiceUnavailable:"\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u670D\u52A1",settingsVoiceReady:"\u5DF2\u5C31\u7EEA",settingsVoiceNotReady:"\u672A\u5C31\u7EEA",settingsSyncVoice:"\u68C0\u6D4B\u5E76\u5207\u6362\u8FDC\u7AEF API",settingsSyncingVoice:"\u68C0\u6D4B\u4E2D\u2026",settingsSyncVoiceDone:"\u5DF2\u5237\u65B0\u8BED\u97F3\u4E0E\u6717\u8BFB\u670D\u52A1\u914D\u7F6E\u3002",settingsSyncVoiceError:"\u5237\u65B0\u8BED\u97F3\u914D\u7F6E\u5931\u8D25\uFF1A{error}",settingsCuaPolicyTitle:"\u684C\u9762\u64CD\u63A7 (CUA) \u9ED8\u8BA4\u7B56\u7565",settingsCuaPolicyDesc:"\u5F53\u72EC\u7ACB\u5E94\u7528\u8BF7\u6C42\u63A7\u5236\u5C4F\u5E55\u6216\u952E\u9F20\u65F6\u7684\u9ED8\u8BA4\u5904\u7406\u65B9\u5F0F",settingsCuaAsk:"\u6BCF\u6B21\u8BE2\u95EE",settingsCuaDeny:"\u59CB\u7EC8\u62D2\u7EDD",settingsCuaSaved:"\u5DF2\u66F4\u65B0\u684C\u9762\u64CD\u63A7\u9ED8\u8BA4\u7B56\u7565\u3002",settingsBridgeTitle:"\u7CFB\u7EDF\u5065\u5EB7\u4E0E\u81EA\u52A8\u6392\u969C",settingsBridgeReady:"\u8FD0\u884C\u6B63\u5E38",settingsBridgeOffline:"\u9700\u8981\u6392\u969C",settingsOpenTroubleshoot:"\u81EA\u52A8\u6392\u969C \u2192",settingsAppsDirTitle:"\u5E94\u7528\u6E90\u7801\u76EE\u5F55",settingsApplicationsDirTitle:"\u5E94\u7528\u5B89\u88C5\u76EE\u5F55",settingsOpenInFinder:"\u5728 Finder \u6253\u5F00",settingsOpenFinderError:"\u65E0\u6CD5\u5728 Finder \u6253\u5F00\uFF1A{error}",troubleshootTitle:"\u81EA\u52A8\u6392\u969C",troubleshootChecking:"\u6B63\u5728\u68C0\u6D4B\u7CFB\u7EDF\u4E0E\u5E95\u5EA7\u72B6\u6001\u2026",troubleshootRecheck:"\u91CD\u65B0\u68C0\u6D4B",troubleshootAutoFixAll:"\u4E00\u952E\u81EA\u52A8\u4FEE\u590D",troubleshootFixing:"\u6B63\u5728\u4FEE\u590D\u2026",troubleshootFixOne:"\u4FEE\u590D",troubleshootFixDone:"\u5DF2\u5B8C\u6210\u81EA\u52A8\u4FEE\u590D\u5E76\u91CD\u65B0\u68C0\u6D4B\u3002",troubleshootNothingToFix:"\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u9879\u5747\u5DF2\u6B63\u5E38\u3002",troubleshootError:"\u6392\u969C\u6267\u884C\u5931\u8D25\uFF1A{error}",troubleshootIncomingTitle:"\u6765\u81EA\u72EC\u7ACB\u5E94\u7528\u7684\u6392\u969C\u8BF7\u6C42",troubleshootOverallOk:"\u5E95\u5EA7\u4E0E\u5168\u90E8\u670D\u52A1\u8FD0\u884C\u6B63\u5E38",troubleshootOverallAttention:"\u68C0\u6D4B\u5230\u4EE5\u4E0B\u9879\u76EE\u9700\u8981\u5904\u7406",troubleshootShowDetails:"\u67E5\u770B\u6280\u672F\u8BE6\u60C5",troubleshootHideDetails:"\u6536\u8D77\u6280\u672F\u8BE6\u60C5",troubleshootStatusOk:"\u6B63\u5E38",troubleshootStatusWarn:"\u5F85\u4F18\u5316",troubleshootStatusError:"\u5F02\u5E38",troubleshootAllGoodHint:"\u73B0\u5728\u53EF\u4EE5\u76F4\u63A5\u56DE\u5230\u72EC\u7ACB\u5E94\u7528\u7EE7\u7EED\u4F7F\u7528\uFF0C\u5E95\u5EA7\u4F1A\u81EA\u52A8\u4FDD\u6301\u9759\u9ED8\u8FDE\u63A5\u3002",moreActions:"\u66F4\u591A",repackApp:"\u4EC5\u91CD\u65B0\u6253\u5305",repackingApp:"\u6253\u5305\u4E2D\u2026",repackAndRelaunch:"\u91CD\u88C5\u5E76\u91CD\u542F",repackingAndRelaunching:"\u6B63\u5728\u91CD\u88C5\u2026",repackRelaunchSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5E76\u91CD\u542F\u300C{name}\u300D\u3002",revealSourceInFinder:"\u5728 Finder \u663E\u793A\u6E90\u7801",revealBundleInFinder:"\u5728 Finder \u663E\u793A\u5E94\u7528",uninstallApp:"\u5378\u8F7D\u5220\u9664",uninstallConfirmTitle:"\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\uFF1F",uninstallConfirmBody:"\u5C06\u4ECE ~/Applications \u79FB\u9664\u5E94\u7528\u5305\uFF0C\u5E76\u53EF\u540C\u65F6\u5220\u9664\u672C\u5730\u6E90\u7801\u76EE\u5F55\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002",uninstallRemoveFiles:"\u540C\u65F6\u5220\u9664\u672C\u5730\u9879\u76EE\u76EE\u5F55\uFF08\u4E0D\u53EF\u6062\u590D\uFF09",cancel:"\u53D6\u6D88",confirmDelete:"\u5378\u8F7D\u5E76\u5220\u9664",deleting:"\u6B63\u5728\u79FB\u9664\u2026",dialogClose:"\u5173\u95ED",sessionsTitle:"\u5BF9\u8BDD\u8BB0\u5F55",sessionsTabBuild:"\u6784\u5EFA\u4E0E\u8FED\u4EE3",sessionsTabRuntime:"\u8FD0\u884C\u8BB0\u5F55",sessionsEmptyBuild:"\u6682\u65E0\u6784\u5EFA\u6216\u8FED\u4EE3\u8BB0\u5F55\u3002",sessionsEmptyRuntime:"\u8BE5\u5E94\u7528\u5C1A\u672A\u4EA7\u751F\u8FD0\u884C\u8BB0\u5F55\u3002",sessionUntitled:"\u672A\u547D\u540D\u4F1A\u8BDD",sessionRunning:"\u8FDB\u884C\u4E2D",returnToBuildView:"\u56DE\u5230\u6784\u5EFA\u89C6\u56FE",openRawSession:"\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD",studioTitle:"\u65B0\u5EFA\u5E94\u7528",studioHeaderSubtitle:"\u5148\u7528\u8349\u56FE\u786E\u8BA4\uFF0C\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",iterateTitle:"\u5BF9\u8BDD\u4FEE\u6539",iterateHeaderSubtitle:"\u5148\u8BF4\u660E\u4FEE\u6539\u76EE\u6807\uFF0C\u6D89\u53CA\u754C\u9762\u6539\u52A8\u65F6\u518D\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioHeading:"\u60F3\u5BF9\u300C{name}\u300D\u505A\u4EC0\u4E48\u4FEE\u6539\uFF1F",iterateStudioSubtitle:"\u5148\u544A\u8BC9\u6211\u4F60\u60F3\u6539\u4EC0\u4E48\uFF0C\u9700\u8981\u8C03\u6574\u754C\u9762\u65F6\u4F1A\u5148\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioPlaceholder:"\u4F8B\u5982\uFF1A\u8C03\u6574\u6D6E\u7A97\u5E03\u5C40\u3001\u65B0\u589E\u4E00\u4E2A\u5FEB\u6377\u952E\u3001\u4FEE\u590D\u67D0\u4E2A\u6309\u94AE\u4EA4\u4E92\u6216\u8865\u5145\u65B0\u529F\u80FD\u2026",iterateStudioSubmit:"\u5F00\u59CB\u4FEE\u6539",iterateStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",iterateStartError:"\u542F\u52A8\u4FEE\u6539\u5931\u8D25\uFF1A{error}",studioStartError:"\u542F\u52A8\u521B\u5EFA\u5931\u8D25\uFF1A{error}",studioDraftFallback:"\u65B0\u5EFA\u5E94\u7528",studioStatusWorking:"\u6784\u5EFA\u4E2D",studioStatusWaitingAsk:"\u5F85\u786E\u8BA4",studioStatusWaitingApproval:"\u7B49\u5F85\u5BA1\u6279",studioStatusCompleted:"\u5DF2\u5B8C\u6210",studioStatusIdle:"\u5DF2\u6682\u505C",studioStatusError:"\u9700\u5904\u7406",studioAppDetail:"\u5E94\u7528\u8BE6\u60C5",studioViewFullSession:"\u5B8C\u6574\u4F1A\u8BDD",studioAiName:"APP \u4E2D\u5FC3",studioNarrativeWorking:"\u6B63\u5728\u4E3A\u4F60\u89C4\u5212\u5E76\u6784\u5EFA\u8FD9\u4E2A macOS \u5E94\u7528\uFF0C\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u7B7E\u540D\u5E76\u88C5\u8FDB\u300C\u5E94\u7528\u7A0B\u5E8F\u300D\u3002",studioNarrativeAsk:"\u8BF7\u5148\u786E\u8BA4\u4E0B\u9762\u7684\u754C\u9762\u4E0E\u4EA4\u4E92\u65B9\u6848\uFF0C\u9009\u597D\u540E\u6211\u5C06\u7EE7\u7EED\u5B9E\u73B0\u5E76\u6253\u5305\u3002",studioNarrativeApproval:"\u6784\u5EFA\u8FC7\u7A0B\u89E6\u53D1\u4E86\u4E00\u9879\u9700\u8981\u4F60\u786E\u8BA4\u7684\u64CD\u4F5C\uFF0C\u8BF7\u5BA1\u6279\u540E\u7EE7\u7EED\u3002",studioNarrativeDone:"\u5DF2\u6784\u5EFA\u5E76\u7B7E\u540D\u5B8C\u6210\uFF0C\u968F\u65F6\u53EF\u4EE5\u6253\u5F00\u4F53\u9A8C\u6216\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u8C03\u6574\u3002",studioNarrativeIdle:"\u5F53\u524D\u6784\u5EFA\u5DF2\u6682\u505C\uFF0C\u4F60\u53EF\u4EE5\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\u6216\u5FAE\u8C03\u8981\u6C42\u3002",studioWorkingInline:"\u6B63\u5728\u8BBE\u8BA1\u4E0E\u6784\u5EFA\u2026",sessionApprovalBadge:"\u9700\u8981\u4F60\u7684\u5BA1\u6279",sessionApprovalFallbackReason:"\u6784\u5EFA\u52A9\u624B\u8BF7\u6C42\u6267\u884C\u8BE5\u64CD\u4F5C\uFF0C\u786E\u8BA4\u540E\u5C06\u7EE7\u7EED\u63A8\u8FDB\u3002",sessionApprovalAllowOnce:"\u5141\u8BB8\u672C\u6B21",sessionApprovalReject:"\u62D2\u7EDD",sessionApprovalResolving:"\u63D0\u4EA4\u4E2D\u2026",sessionApprovalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",sessionApprovalRemoteNotice:"\u5F53\u524D\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85\u5BA1\u6279\uFF0C\u8BF7\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u786E\u8BA4",sessionApprovalGoApprove:"\u524D\u5F80\u5BA1\u6279 \u2192",activityThinking:"\u6B63\u5728\u601D\u8003\u5E76\u89C4\u5212\u4E0B\u4E00\u6B65\u2026",activityWriteFile:"\u6B63\u5728\u7F16\u5199 {detail}",activityWriteFallback:"\u6B63\u5728\u7F16\u5199\u5E94\u7528\u4EE3\u7801\u2026",activityReadFile:"\u6B63\u5728\u67E5\u9605 {detail}",activityReadFallback:"\u6B63\u5728\u67E5\u9605\u9879\u76EE\u6587\u4EF6\u2026",activityRunBash:"\u6B63\u5728\u6267\u884C\u547D\u4EE4 {detail}",activityRunBashFallback:"\u6B63\u5728\u6267\u884C\u7EC8\u7AEF\u547D\u4EE4\u2026",activityWebSearch:"\u6B63\u5728\u68C0\u7D22\u8D44\u6599\u2026",activityWebSearchDetail:"\u6B63\u5728\u68C0\u7D22 {detail}",activityRunCode:"\u6B63\u5728\u6267\u884C\u6784\u5EFA\u811A\u672C\u2026",activityRunCodeDetail:"\u6B63\u5728\u6267\u884C {detail}",activitySubagent:"\u6B63\u5728\u534F\u8C03\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsRunning:"\u6B63\u5728\u5E76\u884C\u8FD0\u884C {count} \u4E2A\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsPill:"{count} \u4E2A\u5B50\u4EFB\u52A1\u5E76\u884C",activityToolGeneric:"\u6B63\u5728\u4F7F\u7528 {tool}\u2026",activityToolGenericDetail:"\u6B63\u5728\u4F7F\u7528 {tool} \xB7 {detail}",activityRecentLabel:"\u6700\u8FD1\uFF1A{action}",studioSteerPlaceholder:"\u7EE7\u7EED\u8865\u5145\u8981\u6C42\u6216\u5FAE\u8C03\u754C\u9762\u2026",studioSteerSend:"\u53D1\u9001",studioSteerSending:"\u53D1\u9001\u4E2D\u2026",studioSteerSent:"\u5DF2\u53D1\u9001\u7ED9\u6784\u5EFA\u52A9\u624B\u3002",studioSteerError:"\u53D1\u9001\u5931\u8D25\uFF1A{error}",studioStopRun:"\u505C\u6B62",studioStopping:"\u505C\u6B62\u4E2D\u2026",studioCompletionTitle:"\u5E94\u7528\u5DF2\u5C31\u7EEA",studioCompletionDesc:"\u5DF2\u5B89\u88C5\u5230\u300C\u5E94\u7528\u7A0B\u5E8F\u300D \xB7 \u5DF2\u7B7E\u540D",studioLaunchNow:"\u7ACB\u5373\u6253\u5F00",studioViewDetail:"\u5E94\u7528\u8BE6\u60C5",studioOpenFullChat:"\u5B8C\u6574\u4F1A\u8BDD",studioLatestReplyLabel:"\u6700\u65B0\u8FDB\u5C55",skipSelfVerifyLabel:"\u8BA9 Agent \u81EA\u52A8\u6821\u9A8C APP \u529F\u80FD",skipSelfVerifyHint:"\u9ED8\u8BA4\u5173\u95ED\u4EE5\u52A0\u5FEB\u4EA4\u4ED8\u901F\u5EA6\uFF1B\u5F00\u542F\u540E\u6784\u5EFA\u5B8C\u6210\u5C06\u7531 Agent \u81EA\u52A8\u622A\u56FE\u5E76\u6821\u9A8C\u6838\u5FC3\u529F\u80FD",modelDefault:"\u9ED8\u8BA4\u6A21\u578B",modelLoading:"\u52A0\u8F7D\u6A21\u578B\u2026",modelLabel:"\u6A21\u578B",modelEffortLabel:"\u63A8\u7406\u5F3A\u5EA6",modelEffortDefault:"\u9ED8\u8BA4",modelMenuAria:"\u9009\u62E9\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6",modelSearchPlaceholder:"\u641C\u7D22\u6A21\u578B\u6216\u63D0\u4F9B\u5546\u2026",modelEmpty:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",retryAction:"\u91CD\u8BD5",voiceHoldLabel:"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",voiceHoldOnlyLabel:"\u6309\u4F4F\u8BF4\u8BDD",voiceToggleOnlyLabel:"\u70B9\u51FB\u8BF4\u8BDD",voiceHybridHint:"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3",voiceStartingLabel:"\u51C6\u5907\u4E2D\u2026",voiceReleaseLabel:"\u677E\u5F00\u5B8C\u6210",voiceTapStopLabel:"\u70B9\u51FB\u5B8C\u6210",voiceCancelLabel:"\u53D6\u6D88\u5F55\u97F3",voiceTranscribing:"\u8BC6\u522B\u4E2D\u2026",voiceUnavailable:"\u8BED\u97F3\u4E0D\u53EF\u7528",voicePermissionDenied:"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",voiceTooShort:"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED",voiceEmptyResult:"\u672A\u8BC6\u522B\u5230\u8BED\u97F3",voiceError:"\u8BC6\u522B\u5931\u8D25\uFF1A{error}",voiceErrorShort:"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",timelineTitle:"\u6784\u5EFA\u8FDB\u5EA6",timelinePreparingTitle:"\u6B63\u5728\u6784\u601D\u65B9\u6848\u5E76\u7ED8\u5236\u754C\u9762\u8349\u56FE\u2026",timelinePreparingDesc:"\u7A0D\u540E\u5C06\u5C55\u793A\u53EF\u4EA4\u4E92\u8349\u56FE\u4F9B\u4F60\u786E\u8BA4\u3002\u968F\u65F6\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u67E5\u770B\u5B8C\u6574\u4F1A\u8BDD\u300D\u67E5\u770B\u8BE6\u7EC6\u8FC7\u7A0B\u3002",timelineIdleEmptyTitle:"\u7B49\u5F85\u4E0B\u4E00\u6B65\u6307\u793A",timelineIdleEmptyDesc:"\u53EF\u5728\u4E0B\u65B9\u8F93\u5165\u6216\u6309\u4F4F\u8BF4\u8BDD\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\uFF0C\u6216\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u3002",timelineProgressSteps:"\u5DF2\u5B8C\u6210 {done} / {total} \u9879",timelineParallelTag:"\u5E76\u884C",timelineParallelBranch:"\u5206\u652F {index}",timelineStatusPending:"\u5F85\u5F00\u59CB",timelineStatusActive:"\u8FDB\u884C\u4E2D",timelineStatusPaused:"\u5DF2\u6682\u505C",timelineStatusBlocked:"\u53D7\u963B",timelineStatusDone:"\u5DF2\u5B8C\u6210",timelineStatusRetired:"\u5DF2\u8DF3\u8FC7",timelineExpand:"\u5C55\u5F00",timelineCollapse:"\u6536\u8D77",timelineRemainingMin:"\u9884\u8BA1\u5269\u4F59 {min} \u5206\u949F",askBadge:"\u754C\u9762\u8349\u56FE\u786E\u8BA4",askVisualBadge:"\u53EF\u4EA4\u4E92\u9884\u89C8",askMultiSelectHint:"\u53EF\u591A\u9009",askSingleSelectHint:"\u5355\u9009\u4E00\u9879",askZoomIn:"\u5168\u5C4F\u9884\u89C8",askOpenFullscreen:"\u5168\u5C4F\u9884\u89C8\u4E0E\u9009\u62E9",askOptionsHeading:"\u9009\u62E9\u65B9\u6848",askSingleView:"\u5355\u56FE\u5168\u5C4F",askZoomTitle:"\u539F\u578B\u5168\u5C4F\u9884\u89C8",askCompareAll:"\u5E76\u6392\u5BF9\u6BD4",askCompareTitle:"\u65B9\u6848\u5E76\u6392\u5BF9\u6BD4",askCompareFit:"\u9002\u914D\u89C6\u56FE",askCompareActual:"\u539F\u59CB\u6BD4\u4F8B 1:1",askSelectThisOption:"\u9009\u62E9\u6B64\u65B9\u6848",askSelectedOption:"\u5DF2\u9009\u62E9",askLoadingVisual:"\u6B63\u5728\u52A0\u8F7D\u8349\u56FE\u9884\u89C8\u2026",askVisualLoadError:"\u8349\u56FE\u52A0\u8F7D\u5931\u8D25\uFF1A{error}",askCustomPlaceholder:"\u8865\u5145\u4FEE\u6539\u610F\u89C1\u6216\u504F\u597D\uFF08\u53EF\u9009\uFF09\u2026",askSubmit:"\u786E\u8BA4\u5E76\u7EE7\u7EED",askSubmitting:"\u63D0\u4EA4\u4E2D\u2026",askSubmitError:"\u63D0\u4EA4\u786E\u8BA4\u5931\u8D25\uFF1A{error}",askStepProgress:"\u7B2C {current} / {total} \u9898",askPrev:"\u4E0A\u4E00\u9879",askNext:"\u4E0B\u4E00\u9879",askSelectRequired:"\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u65B9\u6848\u6216\u586B\u5199\u8865\u5145\u610F\u89C1\u3002",askNeedConfirm:"\u9700\u8981\u4F60\u786E\u8BA4",askLetAiDecide:"\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\uFF0C\u4E0D\u518D\u8BE2\u95EE",askLetAiDecidePayload:"\u8BF7\u7531\u4F60\u81EA\u4E3B\u51B3\u5B9A\u5269\u4F59\u7EC6\u8282\uFF0C\u4E0D\u8981\u518D\u7EE7\u7EED\u8BE2\u95EE\uFF0C\u76F4\u63A5\u6309\u6700\u4F73\u65B9\u6848\u5B9E\u73B0\u5E76\u6253\u5305\u4EA4\u4ED8\u3002"};function vn(e,t,n){let a=e(t,n);return n?a.replace(/\{(\w+)\}/g,(i,r)=>n[r]!==void 0?String(n[r]):`{${r}}`):a}var ce=de(Tt(),1);var ut=de(Ve(),1);function Ds({size:e=16,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})})}function Lb({size:e=14,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("rect",{x:4,y:4,width:8,height:8,rx:1.5,fill:"currentColor"})})}function Bb({size:e=15,className:t}){return(0,ut.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,ut.jsx)("rect",{x:5.75,y:2.25,width:4.5,height:7.5,rx:2.25,stroke:"currentColor",strokeWidth:1.4}),(0,ut.jsx)("path",{d:"M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2M5.75 14h4.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round"})]})}function Hb({size:e=13,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M6.5 3.5H4a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 4 13.5h7a1.5 1.5 0 0 0 1.5-1.5V9.5M9.5 2.5h4v4M13.25 2.75L7.5 8.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function Pn({size:e=12,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M3.5 8.5l3 3 6-6.5",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})})}function gp({size:e=12,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M6 3.75L10.25 8 6 12.25",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})})}function _o({size:e=13,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M9.5 2.75h3.75V6.5M13 3L9 7M6.5 13.25H2.75V9.5M3 13l4-4",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function mr({size:e=14,className:t}){let n=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dsh-app-center-spinner ${t}`:"dsh-app-center-spinner","aria-hidden":"true",focusable:"false",children:n.map((a,i)=>(0,ut.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${a} 8 8)`},a))})}var Ub="/app-center";function Vn(e,t){if(typeof e.get=="function")try{return e.get(t)}catch{return}return e[t]}var Bw=new WeakMap,Ib=new WeakMap;function zs(e,t){if(!e)return()=>{};let n=Ib.get(e);return n||(n=new Set,Ib.set(e,n)),n.add(t),()=>{n?.delete(t)}}function Lo(e,t){let n=String(t),a=Bw.get(e)?.get(n);if(a!==void 0)return a;let i=Vn(e,`remote.${n}`);if(i!==void 0)return i;let r=Vn(e,"remote");if(r)try{return r[t]}catch{return}}function Hw(e){return Vn(e,"connection")}function mp(e){if(typeof e=="string"&&e.trim().length>0)return e;if(e&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message.trim().length>0)return t.message;if(typeof t.error=="string"&&t.error.trim().length>0)return t.error}return"RPC request failed"}async function Bo(e,t,n,a){let i=Hw(e);if(!i?.rpc?.call)throw new Error("DSH connection RPC is unavailable");let r=await i.rpc.call(Ub,t,n??{},a);if(!r||typeof r!="object")throw new Error(`Invalid RPC response for ${t}`);let o=r;if(o.ok===!1)throw new Error(mp(o.error));let l="value"in o?o.value:"data"in o?o.data:o;if(l&&typeof l=="object"){let s=l;if(s.ok===!1)throw new Error(mp(s.error));if(s.ok===!0&&"data"in s)return s.data;if(s.ok===!0&&"value"in s)return s.value}return l}function Pb(e){return typeof Lo(e,"speech")?.transcribe=="function"}async function vp(e,t,n){let a=Lo(e,"speech");if(typeof a?.transcribe!="function")throw new Error("SPEECH_UNAVAILABLE");let i=await a.transcribe({audioBase64:t},n??new AbortController().signal);if(!i||typeof i!="object")return"";let r=i;if(r.ok===!1)throw new Error(mp(r.error));if(r.ok===!0&&r.value&&typeof r.value=="object"){let o=r.value;return typeof o.text=="string"?o.text.trim():""}return typeof r.text=="string"?r.text.trim():""}var te=de(Ve(),1),Os={default:null,routableProviders:[],groups:[],failures:[]},Uw=()=>()=>{};function Iw(e){if(e&&typeof e=="object"&&"ok"in e){let t=e;if(t.ok===!0&&"value"in t)return t.value}return e}function Pw(e){let t=Iw(e);if(!t||typeof t!="object")return Os;let n=t,a=n.default&&typeof n.default=="object"?n.default:null,i=a&&typeof a.provider=="string"&&typeof a.model=="string"?{provider:a.provider,model:a.model,...typeof a.reasoningEffort=="string"?{reasoningEffort:a.reasoningEffort}:{}}:null,r=Array.isArray(n.groups)?n.groups.filter(l=>!!(l&&typeof l=="object")).map(l=>({id:String(l.id??""),name:String(l.name??l.id??""),models:Array.isArray(l.models)?l.models.filter(s=>!!(s&&typeof s=="object")).map(s=>{let u=s.reasoning&&typeof s.reasoning=="object"?s.reasoning:null,c=u&&Array.isArray(u.efforts)?u.efforts.filter(p=>!!(p&&typeof p=="object")).map(p=>({id:String(p.id??""),name:String(p.name??p.id??""),...typeof p.description=="string"?{description:p.description}:{}})).filter(p=>p.id.length>0):[];return{id:String(s.id??""),name:String(s.name??s.id??""),...typeof s.description=="string"?{description:s.description}:{},...c.length>0?{reasoning:{efforts:c,...typeof u?.defaultEffort=="string"?{defaultEffort:u.defaultEffort}:{}}}:{}}}).filter(s=>s.id.length>0):[]})).filter(l=>l.id.length>0&&l.models.length>0):[],o=Array.isArray(n.failures)?n.failures.filter(l=>!!(l&&typeof l=="object")).map(l=>({id:String(l.id??""),name:String(l.name??l.id??""),message:String(l.message??"")})).filter(l=>l.id.length>0):[];return{default:i,routableProviders:Array.isArray(n.routableProviders)?n.routableProviders.filter(l=>typeof l=="string"):r.map(l=>l.id),groups:r,failures:o}}async function jb(e,t){if(t)return t();if(!e)return Os;let n=Os,a=null,i=Lo(e,"session");if(typeof i?.modelCatalog=="function")try{let r=await i.modelCatalog();if(r&&typeof r=="object"&&r.ok===!1){let o=r.error;a=new Error(o?.message||o?.code||"modelCatalog failed")}else n=Pw(r)}catch(r){a=r}if(n.groups.length===0)try{let r=await Bo(e,"getModelCatalog",void 0);(r.groups.length>0||r.failures.length>0||!a)&&(n=r)}catch(r){a||(a=r)}if(n.groups.length===0&&n.failures.length===0&&a)throw a;return n}async function qb(e,t){if(t.selectModelOverride){await t.selectModelOverride(e);return}if(!t.sessionId||!t.ctx)return;let n=Lo(t.ctx,"session"),a=!1;if(typeof n?.selectModel=="function")try{let i=await n.selectModel({sessionId:t.sessionId,provider:e.provider,model:e.model,...e.reasoningEffort?{reasoningEffort:e.reasoningEffort}:{}});(!i||i.ok!==!1)&&(a=!0)}catch{}a||await Bo(t.ctx,"selectSessionModel",{sessionId:t.sessionId,provider:e.provider,model:e.model,...e.reasoningEffort?{reasoningEffort:e.reasoningEffort}:{}})}function Gb(e,t){if(!e)return[];let n=Vn(e,"slots");if(!n)return[];try{if(typeof n.entriesOfSlot=="function"){let a=n.entriesOfSlot(t);if(Array.isArray(a)&&a.length>0)return a}if(typeof n.entries=="function"){let a=n.entries(t);if(Array.isArray(a)&&a.length>0)return a}}catch{}return[]}function Vw(e){let t=e,n=new Set,a=()=>{for(let i of n)i()};return{getSnapshot:()=>t,subscribe:i=>(n.add(i),()=>{n.delete(i)}),set:i=>{t=i,a()},patch:i=>{t={...t,...i},a()}}}function Vb(e,t){return e===t?!0:!e||!t?!1:e.provider===t.provider&&e.model===t.model&&(e.reasoningEffort??void 0)===(t.reasoningEffort??void 0)}function jw({ctx:e,entry:t,sessionId:n,value:a,disabled:i,autoSelectDefault:r=!0,onChange:o}){let l=(0,ce.useRef)(o);l.current=o;let s=(0,ce.useRef)(a);s.current=a;let c=Vn(e,"sessions")?.list,p=(0,ce.useSyncExternalStore)((0,ce.useCallback)(v=>c?c.subscribe(v):Uw(),[c]),(0,ce.useCallback)(()=>c?c.getSnapshot():void 0,[c])),d=(0,ce.useMemo)(()=>{if(!n||typeof t.inject!="function")return null;p?.byId?.[n];try{let v=t.inject(n);if(v&&typeof v.available=="boolean"&&v.directory&&typeof v.directory.getSnapshot=="function"&&typeof v.directory.subscribe=="function"&&typeof v.load=="function"&&typeof v.select=="function")return v}catch{}return null},[t,n,p]),f=(0,ce.useMemo)(()=>Vw({current:a,routable:null,groups:[],failures:[],status:"idle",pending:null,error:null}),[e]);(0,ce.useEffect)(()=>{if(d)return;let v=f.getSnapshot();if(a&&!Vb(v.current,a)){let w=v.groups.length>0?v.groups.some(T=>T.id===a.provider&&T.models.some(M=>M.id===a.model)):v.routable;f.patch({current:a,routable:w})}},[d,a,f]);let x=(0,ce.useCallback)(()=>{f.getSnapshot().status!=="loading"&&(f.patch({status:"loading",error:null}),jb(e).then(w=>{let T=s.current??f.getSnapshot().current??w.default,M=T?w.groups.some(R=>R.id===T.provider&&R.models.some(j=>j.id===T.model)):null;f.set({current:T,routable:M,groups:w.groups,failures:w.failures,status:"ready",pending:null,error:null}),r&&!s.current&&w.default&&l.current(w.default)}).catch(w=>{f.patch({status:"error",error:w instanceof Error?w.message:String(w)})}))},[e,f]);(0,ce.useEffect)(()=>{if(d){d.load();return}return x(),zs(e,()=>{f.getSnapshot().groups.length===0&&x()})},[e,d,x,f]),(0,ce.useEffect)(()=>{if(!d)return;let v=()=>{let w=d.directory.getSnapshot()?.current;w&&!Vb(w,s.current)&&l.current(w)};return v(),d.directory.subscribe(v)},[d]);let y=(0,ce.useCallback)(async v=>{let T=f.getSnapshot().groups.find(R=>R.id===v.provider)?.models.find(R=>R.id===v.model),M={provider:v.provider,model:v.model,...v.reasoningEffort!==void 0?{reasoningEffort:v.reasoningEffort}:T?.reasoning?.defaultEffort!==void 0?{reasoningEffort:T.reasoning.defaultEffort}:{}};f.patch({status:"selecting",pending:M,error:null});try{return n&&await qb(M,{ctx:e,sessionId:n}),await l.current(M),f.patch({current:M,routable:!0,status:"ready",pending:null,error:null}),{ok:!0,value:void 0}}catch(R){let j=R instanceof Error?R.message:String(R);return f.patch({status:"error",pending:null,error:j}),{ok:!1,error:{code:"app-center/select-failed",message:j}}}},[e,n,f]),A=(0,ce.useMemo)(()=>{let v=Vn(e,"locale");if(typeof v?.bind=="function")try{return v.bind(t.locale||"model")}catch{}return w=>w},[e,t.locale]),m=(0,ce.useCallback)((v,w,T)=>{let R=Gb(e,v)[0];if(R&&typeof R.component=="function"){let C=R.component,X=Vn(e,"locale"),Y=R.locale&&typeof X?.bind=="function"?X.bind(R.locale):A;return ce.default.createElement(C,{...w,t:Y})}return T&&"fallback"in T?T.fallback:w.model?.name??null},[e,A]),h=t.component,g=d??{available:!0,directory:f,load:x,select:y};return ce.default.createElement(h,{locked:i,available:g.available,directory:g.directory,load:g.load,select:g.select,t:A,renderSlot:m})}var bp=class extends ce.default.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?this.props.fallback:this.props.children}};function qw({ctx:e,t,sessionId:n,value:a,disabled:i=!1,compact:r=!1,autoSelectDefault:o=!0,menuPlacement:l="up",onChange:s,loadCatalogOverride:u,selectModelOverride:c}){let[p,d]=(0,ce.useState)(Os),[f,x]=(0,ce.useState)(!1),[y,A]=(0,ce.useState)(!1),[m,h]=(0,ce.useState)(!1),[g,v]=(0,ce.useState)("root"),[w,T]=(0,ce.useState)(""),[M,R]=(0,ce.useState)(null),j=(0,ce.useRef)(null),C=(0,ce.useRef)(null),X=(0,ce.useCallback)(async()=>{x(!0),R(null);try{let S=await jb(e,u);d(S),o&&!a&&S.default&&s(S.default)}catch(S){R(S instanceof Error?S.message:String(S))}finally{x(!1)}},[e,u,a,s]);(0,ce.useEffect)(()=>{X()},[e,u]),(0,ce.useEffect)(()=>{if(!m)return;let S=ne=>{j.current&&!j.current.contains(ne.target)&&(h(!1),v("root"))},H=ne=>{ne.key==="Escape"&&(ne.preventDefault(),g!=="root"?v("root"):h(!1))};return document.addEventListener("mousedown",S),document.addEventListener("keydown",H),()=>{document.removeEventListener("mousedown",S),document.removeEventListener("keydown",H)}},[m,g]),(0,ce.useEffect)(()=>{m&&g==="model"&&C.current?.focus()},[m,g]);let Y=a??p.default,O=(0,ce.useMemo)(()=>p.groups.flatMap(S=>S.models.map(H=>({group:S,model:H}))),[p.groups]),J=(0,ce.useMemo)(()=>{if(Y)return O.find(S=>S.group.id===Y.provider&&S.model.id===Y.model)},[O,Y]),_=J?.model.reasoning,U=Y?.reasoningEffort??_?.defaultEffort,$=(0,ce.useMemo)(()=>{if(!(!_||!U))return _.efforts.find(S=>S.id===U)?.name??U},[_,U]),ie=(0,ce.useMemo)(()=>{let S=w.trim().toLowerCase();return S?p.groups.map(H=>({...H,models:H.models.filter(ne=>ne.name.toLowerCase().includes(S)||ne.id.toLowerCase().includes(S)||H.name.toLowerCase().includes(S))})).filter(H=>H.models.length>0):p.groups},[p.groups,w]),oe=async S=>{R(null),A(!0);try{await qb(S,{ctx:e,sessionId:n,selectModelOverride:c}),await s(S),h(!1),v("root")}catch(H){R(H instanceof Error?H.message:String(H))}finally{A(!1)}},xe=J?.model.name??Y?.model??t(f?"modelLoading":"modelDefault"),me=O.length>4;return(0,te.jsxs)("div",{ref:j,className:r?"dsh-app-center-model-wrap dsh-app-center-model-wrap-compact":"dsh-app-center-model-wrap",children:[(0,te.jsxs)("button",{type:"button",className:"dsh-app-center-model-trigger",disabled:i||y,"aria-haspopup":"menu","aria-expanded":m,title:$?`${xe} \xB7 ${$}`:xe,onClick:()=>{m?(h(!1),v("root")):(T(""),v(_?"root":"model"),h(!0),X())},children:[(0,te.jsx)("span",{className:"dsh-app-center-model-name",children:xe}),$&&(0,te.jsx)("span",{className:"dsh-app-center-model-effort",children:$}),y?(0,te.jsx)(mr,{size:11}):(0,te.jsx)("svg",{className:"dsh-app-center-model-chevron","data-open":m?"true":void 0,width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,te.jsx)("path",{d:"M4.5 6.25L8 9.75l3.5-3.5"})})]}),m&&(0,te.jsxs)("div",{className:"dsh-app-center-model-menu","data-placement":l,role:"menu","aria-label":t("modelMenuAria"),children:[g==="root"&&(0,te.jsxs)(te.Fragment,{children:[(0,te.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>v("model"),children:[(0,te.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelLabel")}),(0,te.jsx)("span",{className:"dsh-app-center-model-row-val",children:xe}),(0,te.jsx)(gp,{size:12})]}),_&&(0,te.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>v("effort"),children:[(0,te.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelEffortLabel")}),(0,te.jsx)("span",{className:"dsh-app-center-model-row-val",children:$??t("modelEffortDefault")}),(0,te.jsx)(gp,{size:12})]})]}),g==="model"&&(0,te.jsxs)(te.Fragment,{children:[_&&(0,te.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,te.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>v("root"),children:["\u2039 ",t("modelLabel")]})}),me&&(0,te.jsx)("div",{className:"dsh-app-center-model-search-row",children:(0,te.jsx)("input",{ref:C,type:"text",className:"dsh-app-center-model-search",value:w,placeholder:t("modelSearchPlaceholder"),onChange:S=>T(S.target.value)})}),f&&p.groups.length===0&&(0,te.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelLoading")}),M&&(0,te.jsxs)("div",{className:"dsh-app-center-model-err",children:[(0,te.jsx)("span",{children:M}),(0,te.jsx)("button",{type:"button",className:"dsh-app-center-model-retry",onClick:()=>void X(),children:t("retryAction")})]}),(0,te.jsxs)("div",{className:"dsh-app-center-model-groups",children:[ie.map(S=>(0,te.jsxs)("div",{className:"dsh-app-center-model-group",children:[(0,te.jsx)("div",{className:"dsh-app-center-model-group-title",children:S.name}),S.models.map(H=>{let ne=Y?.provider===S.id&&Y?.model===H.id;return(0,te.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":ne,className:"dsh-app-center-model-opt","data-selected":ne?"true":void 0,disabled:y,onClick:()=>{let Ae=ne?Y?.reasoningEffort??H.reasoning?.defaultEffort:H.reasoning?.defaultEffort;oe({provider:S.id,model:H.id,...Ae?{reasoningEffort:Ae}:{}})},children:[(0,te.jsx)("span",{className:"dsh-app-center-model-opt-name",title:H.name,children:H.name}),ne&&(0,te.jsx)("span",{className:"dsh-app-center-model-check",children:(0,te.jsx)(Pn,{size:13})})]},`${S.id}/${H.id}`)})]},S.id)),!f&&ie.length===0&&(0,te.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelEmpty")})]})]}),g==="effort"&&_&&Y&&(0,te.jsxs)(te.Fragment,{children:[(0,te.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,te.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>v("root"),children:["\u2039 ",t("modelEffortLabel")]})}),(0,te.jsx)("div",{className:"dsh-app-center-model-groups",children:_.efforts.map(S=>{let H=U===S.id;return(0,te.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":H,className:"dsh-app-center-model-opt","data-selected":H?"true":void 0,disabled:y,onClick:()=>{oe({provider:Y.provider,model:Y.model,reasoningEffort:S.id})},children:[(0,te.jsx)("span",{className:"dsh-app-center-model-opt-name",children:S.name}),H&&(0,te.jsx)("span",{className:"dsh-app-center-model-check",children:(0,te.jsx)(Pn,{size:13})})]},S.id)})})]})]})]})}function Yb(e){let{ctx:t,sessionId:n,value:a,disabled:i=!1,autoSelectDefault:r=!0,onChange:o,loadCatalogOverride:l,selectModelOverride:s}=e,u=(0,ce.useMemo)(()=>{if(!t||l||s)return null;let d=Gb(t,"conversation.input.model")[0];return d&&typeof d.component=="function"?d:null},[t,l,s]),c=(0,te.jsx)(qw,{...e});return t&&u?(0,te.jsx)(bp,{fallback:c,children:(0,te.jsx)(jw,{ctx:t,entry:u,sessionId:n,value:a,disabled:i,autoSelectDefault:r,onChange:o})}):c}var Pt=de(Tt(),1);var xp=de(Ve(),1),Gw=()=>()=>{},Yw=()=>{};function Qw(e,t,n){let a=Vn(e,"sessions"),i=a?.list,r=(0,Pt.useSyncExternalStore)((0,Pt.useCallback)(p=>i?i.subscribe(p):()=>{},[i]),(0,Pt.useCallback)(()=>i?i.getSnapshot():void 0,[i])),o=(0,Pt.useMemo)(()=>{try{return a?.binding?.(t)?.session.projections.faceOf("timeline")}catch{return}},[a,t,r]),l=(0,Pt.useSyncExternalStore)((0,Pt.useCallback)(p=>o?o.subscribe(p):Gw(),[o]),(0,Pt.useCallback)(()=>o?o.getSnapshot():Yw(),[o])),s=r?.projectionsBySession?.[t]?.values?.timeline,u=r?.byId?.[t]?.running;return{raw:l??s??n,liveRunning:u}}function yp({ctx:e,t,sessionId:n,running:a,fallbackTimeline:i,suppressEmptyWorkingPill:r=!1,collapsible:o=!1,defaultCollapsed:l=!1,autoCollapseOnComplete:s=!1,className:u}){let{raw:c,liveRunning:p}=Qw(e,n,i),d=p??a,f=(0,Pt.useMemo)(()=>t("cancel")==="Cancel"?"en":"zh",[t]),x=(0,Pt.useMemo)(()=>sp(c),[c]),y=(0,Pt.useMemo)(()=>{if(!x||x.trees.length===0)return null;if(x.activeTreeId){let m=x.trees.find(h=>h.id===x.activeTreeId);if(m)return m}return x.trees[x.trees.length-1]??null},[x]);return!(0,Pt.useMemo)(()=>!!(y&&y.tasks.some(m=>m.status!=="retired")),[y])&&!d?r?null:(0,xp.jsx)("p",{className:"dsh-app-center-idle-note",children:t("timelineIdleEmptyDesc")}):(0,xp.jsx)(Oo,{timeline:x??c,running:d,title:y?.title?void 0:t("timelineTitle"),locale:f,collapsible:o,defaultCollapsed:l,autoCollapseOnComplete:s,suppressEmptyWorkingPill:r,className:u})}var ke=de(Tt(),1);function Xw(e,t,n=16e3){if(e.length===0||t<=0)return new Float32Array(0);if(t===n)return e;let a=t/n,i=Math.max(1,Math.round(e.length/a)),r=new Float32Array(i);for(let o=0;o<i;o+=1){let l=o*a,s=Math.floor(l),u=Math.min(s+1,e.length-1),c=l-s;r[o]=e[s]*(1-c)+e[u]*c}return r}function Fw(e,t=16e3){let r=e.length*2,o=new ArrayBuffer(44+r),l=new DataView(o),s=(c,p)=>{for(let d=0;d<p.length;d+=1)l.setUint8(c+d,p.charCodeAt(d))};s(0,"RIFF"),l.setUint32(4,36+r,!0),s(8,"WAVE"),s(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,t,!0),l.setUint32(28,t*1*2,!0),l.setUint16(32,1*2,!0),l.setUint16(34,16,!0),s(36,"data"),l.setUint32(40,r,!0);let u=44;for(let c=0;c<e.length;c+=1){let p=Math.max(-1,Math.min(1,e[c])),d=p<0?Math.round(p*32768):Math.round(p*32767);l.setInt16(u,d,!0),u+=2}return new Uint8Array(o)}function Kw(e){let n=[];for(let a=0;a<e.length;a+=32768){let i=e.subarray(a,Math.min(a+32768,e.length)),r="";for(let o=0;o<i.length;o+=1)r+=String.fromCharCode(i[o]);n.push(r)}return btoa(n.join(""))}function Zw(e){let t=0;for(let i of e)t+=i.length;let n=new Float32Array(t),a=0;for(let i of e)n.set(i,a),a+=i.length;return n}async function wp(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),n=window.AudioContext||window.webkitAudioContext;if(!n){for(let c of t.getTracks())c.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let a=new n;if(a.state==="suspended")try{await a.resume()}catch{}let i=a.createMediaStreamSource(t),r=a.createScriptProcessor(4096,1,1),o=a.createGain();o.gain.value=0;let l=[],s=!0;r.onaudioprocess=c=>{if(!s)return;let p=c.inputBuffer.getChannelData(0),d=new Float32Array(p.length);if(d.set(p),l.push(d),e){let f=0;for(let y=0;y<p.length;y+=1)f+=p[y]*p[y];let x=Math.sqrt(f/Math.max(1,p.length));e(Math.min(1,x*5))}},i.connect(r),r.connect(o),o.connect(a.destination);let u=()=>{s=!1;try{r.disconnect()}catch{}try{i.disconnect()}catch{}try{o.disconnect()}catch{}for(let c of t.getTracks())try{c.stop()}catch{}try{a.close()}catch{}};return{cancel:()=>{u()},stop:async()=>{let c=a.sampleRate||48e3;u();let p=Zw(l),d=Xw(p,c,16e3),f=d.length/16e3;if(f<.25)throw new Error("RECORDING_TOO_SHORT");let x=Fw(d,16e3);return{audioBase64:Kw(x),durationSeconds:f,byteLength:x.byteLength}}}}var De=de(Ve(),1);function Qb(){if(typeof globalThis>"u")return null;let e=globalThis.DSHApp;return e?.stt&&typeof e.stt.recordStart=="function"&&typeof e.stt.recordStop=="function"?e.stt:null}var Xb=320,Ww=2800;function Ho({ctx:e,t,speechAvailable:n,disabled:a=!1,compact:i=!1,mode:r="hybrid",transcribeAudioOverride:o,onTranscript:l}){let[s,u]=(0,ke.useState)("idle"),[c,p]=(0,ke.useState)("hold"),[d,f]=(0,ke.useState)(0),[x,y]=(0,ke.useState)(0),[A,m]=(0,ke.useState)(null),[h,g]=(0,ke.useState)(0),v=(0,ke.useRef)(null),w=(0,ke.useRef)("idle"),T=(0,ke.useRef)("hold"),M=(0,ke.useRef)(0),R=(0,ke.useRef)("none"),j=(0,ke.useRef)(null),C=(0,ke.useRef)(null),X=(0,ke.useRef)(0);w.current=s,T.current=c,(0,ke.useEffect)(()=>{if(e)return zs(e,()=>g(B=>B+1))},[e]);let Y=!!Qb(),O=n&&(!!o||(e?Pb(e):!1))||Y,J=(0,ke.useCallback)(()=>{j.current!==null&&(window.clearInterval(j.current),j.current=null)},[]),_=(0,ke.useCallback)(()=>{C.current!==null&&(window.clearTimeout(C.current),C.current=null)},[]),U=(0,ke.useCallback)((B,ee)=>{_(),m({short:B,detail:ee||B}),u("error"),C.current=window.setTimeout(()=>{m(null),u(Z=>Z==="error"?"idle":Z)},Ww)},[_]),$=(0,ke.useCallback)(B=>{B&&(B.kind==="browser"?B.session.cancel():(B.pollTimer!==null&&window.clearInterval(B.pollTimer),B.api.recordCancel?.().catch(()=>{})))},[]);(0,ke.useEffect)(()=>()=>{J(),_(),$(v.current),v.current=null},[$,J,_]);let ie=(0,ke.useCallback)(async()=>{J();let B=v.current;if(v.current=null,!B){u("idle"),y(0),f(0);return}u("transcribing"),f(0);try{let ee="";if(B.kind==="helper"){B.pollTimer!==null&&window.clearInterval(B.pollTimer);let Z=await B.api.recordStop({transcribe:!0});typeof Z?.text=="string"&&Z.text.trim()?ee=Z.text.trim():typeof Z?.wavBase64=="string"&&Z.wavBase64&&(ee=o?await o(Z.wavBase64):e?await vp(e,Z.wavBase64):"")}else{let Z=await B.session.stop();ee=o?await o(Z.audioBase64):e?await vp(e,Z.audioBase64):""}ee?(m(null),u("idle"),l(ee)):U(t("voiceEmptyResult"))}catch(ee){let Z=ee instanceof Error?ee.message:String(ee);Z==="RECORDING_TOO_SHORT"?U(t("voiceTooShort")):Z==="SPEECH_UNAVAILABLE"?U(t("voiceUnavailable")):U(t("voiceErrorShort"),vn(t,"voiceError",{error:Z}))}finally{y(0)}},[J,e,l,U,t,o]),oe=(0,ke.useCallback)(()=>{J(),_(),w.current==="starting"&&(R.current="cancel"),$(v.current),v.current=null,m(null),u("idle"),f(0),y(0)},[$,_,J]),xe=(0,ke.useCallback)(async B=>{if(!(a||!O)&&!(w.current!=="idle"&&w.current!=="error")){_(),m(null),f(0),y(0),p(B),T.current=B,R.current="none",M.current=Date.now(),u("starting");try{let ee,Z=Qb();if(Z)try{await Z.recordStart();let q=typeof Z.recordLevel=="function"?window.setInterval(()=>{Z.recordLevel?.().then(I=>{typeof I?.level=="number"&&f(I.level)}).catch(()=>{})},120):null;ee={kind:"helper",api:Z,pollTimer:q}}catch{ee={kind:"browser",session:await wp(I=>f(I))}}else ee={kind:"browser",session:await wp(I=>f(I))};let et=R.current;if(R.current="none",et==="cancel"){$(ee),u("idle");return}if(v.current=ee,X.current=Date.now(),et==="finish"){await ie();return}et==="lock"&&(p("locked"),T.current="locked"),u("recording"),J(),j.current=window.setInterval(()=>{y((Date.now()-X.current)/1e3)},100)}catch(ee){R.current="none";let Z=ee instanceof Error?ee.message:String(ee);/Permission|NotAllowed|denied/i.test(Z)?U(t("voicePermissionDenied"),Z):U(t("voiceErrorShort"),vn(t,"voiceError",{error:Z}))}}},[$,O,_,J,a,ie,U,t]);(0,ke.useEffect)(()=>{if(s!=="recording"||c!=="locked")return;let B=ee=>{ee.key==="Escape"&&(ee.preventDefault(),oe())};return window.addEventListener("keydown",B),()=>window.removeEventListener("keydown",B)},[s,c,oe]);let me=(0,ke.useCallback)(B=>{if(!(B.button!==0&&B.pointerType==="mouse")&&(B.preventDefault(),!(a||!O||w.current==="transcribing"))){if(w.current==="recording"&&T.current==="locked"){ie();return}if(w.current==="starting"&&T.current==="locked"){oe();return}if(r==="toggle"){xe("locked");return}try{B.currentTarget.setPointerCapture(B.pointerId)}catch{}xe("hold")}},[xe,oe,O,a,ie,r]),S=(0,ke.useCallback)(B=>{try{B.currentTarget.hasPointerCapture(B.pointerId)&&B.currentTarget.releasePointerCapture(B.pointerId)}catch{}if(r==="toggle"||T.current==="locked")return;let ee=Date.now()-M.current;if(w.current==="starting"){r==="hybrid"&&ee<Xb?(R.current="lock",p("locked"),T.current="locked"):R.current="cancel";return}w.current==="recording"&&(r==="hybrid"&&ee<Xb?(p("locked"),T.current="locked"):ie())},[ie,r]),H=(0,ke.useCallback)(B=>{if(B.key==="Escape"&&(w.current==="recording"||w.current==="starting")){B.preventDefault(),oe();return}(B.key===" "||B.key==="Enter")&&!B.repeat&&(B.preventDefault(),w.current==="recording"?ie():(w.current==="idle"||w.current==="error")&&xe(r==="hold"?"hold":"locked"))},[xe,oe,ie,r]),ne=(0,ke.useCallback)(B=>{r==="hold"&&(B.key===" "||B.key==="Enter")&&(B.preventDefault(),w.current==="recording"&&ie())},[ie,r]),Ae=t(r==="hold"?"voiceHoldOnlyLabel":r==="toggle"?"voiceToggleOnlyLabel":"voiceHoldLabel"),L=s==="recording"&&c==="locked",P=s==="recording"&&c==="hold",ae=O?s==="recording"?L?"recording-locked":"recording":s:"unavailable",ue=O?s==="error"&&A?A.detail:L?t("voiceTapStopLabel"):P?t("voiceReleaseLabel"):r==="hybrid"?t("voiceHybridHint"):Ae:t("voiceUnavailable");return(0,De.jsxs)("span",{className:i?"dsh-app-center-voice-capsule dsh-app-center-voice-capsule-compact":"dsh-app-center-voice-capsule","data-state":ae,title:ue,children:[(0,De.jsx)("button",{type:"button",className:"dsh-app-center-voice-main",disabled:a||!O||s==="transcribing","aria-label":ue,"aria-pressed":s==="recording",onPointerDown:me,onPointerUp:S,onPointerCancel:()=>{T.current!=="locked"&&oe()},onKeyDown:H,onKeyUp:ne,children:s==="starting"||s==="transcribing"?(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)(mr,{size:13}),(0,De.jsx)("span",{className:"dsh-app-center-voice-text",children:t(s==="starting"?"voiceStartingLabel":"voiceTranscribing")})]}):s==="recording"?(0,De.jsxs)(De.Fragment,{children:[L?(0,De.jsx)("span",{className:"dsh-app-center-voice-stop-dot","aria-hidden":"true",children:(0,De.jsx)(Lb,{size:9})}):(0,De.jsx)("span",{className:"dsh-app-center-voice-rec-dot","aria-hidden":"true"}),(0,De.jsx)("span",{className:"dsh-app-center-voice-bars","aria-hidden":"true",children:[.55,.95,.72,1,.6].map((B,ee)=>{let Z=Math.round(4+Math.min(1,d*B+.14)*10);return(0,De.jsx)("span",{className:"dsh-app-center-voice-bar",style:{height:`${Z}px`}},ee)})}),(0,De.jsxs)("span",{className:"dsh-app-center-voice-timer dsh-app-center-num",children:[x.toFixed(1),"s"]}),(0,De.jsx)("span",{className:"dsh-app-center-voice-hint",children:t(L?"voiceTapStopLabel":"voiceReleaseLabel")})]}):s==="error"&&A?(0,De.jsxs)(De.Fragment,{children:[(0,De.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,De.jsx)("circle",{cx:"8",cy:"8",r:"6"}),(0,De.jsx)("path",{d:"M8 5v3.5M8 11h.01"})]}),(0,De.jsx)("span",{className:"dsh-app-center-voice-text",role:"alert",children:A.short})]}):(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)(Bb,{size:14}),(0,De.jsx)("span",{className:"dsh-app-center-voice-text",children:O?Ae:t("voiceUnavailable")})]})}),L&&(0,De.jsx)("button",{type:"button",className:"dsh-app-center-voice-cancel","aria-label":t("voiceCancelLabel"),title:t("voiceCancelLabel"),onClick:B=>{B.stopPropagation(),oe()},children:(0,De.jsx)(Ds,{size:11})})]})}var bn=de(Ve(),1);function Jw(e){return e?{phase:e.phase==="tool"||e.phase==="subagent"?e.phase:"thinking",toolName:e.toolName,detail:e.detail,activeSubagents:e.activeSubagents,recentActions:e.recentActions}:null}function Kb(e,t,n){if(n&&e.length<n.minCount)return t?{messages:[...e,{id:n.id,role:"user",text:n.text}],nextOptimistic:n}:{messages:e.length>0?e:[{id:n.id,role:"user",text:n.text}],nextOptimistic:null};if(t&&e.length>0){let a=e.length-1,i=e[a];if(i.role==="assistant"&&!i.streaming){let r=e.slice();return r[a]={...i,streaming:!0},{messages:r,nextOptimistic:null}}}return{messages:e,nextOptimistic:null}}function Zb({ctx:e,t,sessionId:n,appName:a,initialPrompt:i,isRunning:r,isCompleted:o,elapsedSec:l,lastError:s,notice:u,messages:c,lastAssistantText:p,fallbackNarrative:d,liveActivity:f,fallbackTimeline:x,approvalNode:y,askNode:A,compactMode:m=!1,steerText:h,sendingSteer:g,stopping:v,speechAvailable:w=!1,transcribeAudioOverride:T,onSteerChange:M,onSendSteer:R,onStop:j,selectedModel:C,onModelChange:X,loadCatalogOverride:Y,selectModelOverride:O,launching:J=!1,onLaunchBuiltApp:_,onOpenAppDetail:U}){let $=(0,Fb.useMemo)(()=>t("cancel")==="Cancel"?"en":"zh",[t]),ie=r&&!A&&!y,oe=(p??"").trim(),xe=H=>{let ne=h.trim();M(ne?`${ne} ${H}`:H)},me=e?(0,bn.jsx)(yp,{ctx:e,t,sessionId:n,running:r,fallbackTimeline:x,suppressEmptyWorkingPill:ie||!!oe,collapsible:!0,defaultCollapsed:o&&!r,autoCollapseOnComplete:!0}):x!=null?(0,bn.jsx)(yp,{ctx:{},t,sessionId:n,running:r,fallbackTimeline:x,suppressEmptyWorkingPill:!0,collapsible:!0,defaultCollapsed:o&&!r,autoCollapseOnComplete:!0}):null,S=(0,bn.jsxs)(bn.Fragment,{children:[(0,bn.jsx)(Yb,{ctx:e,t,sessionId:n,value:C,compact:!0,disabled:g,onChange:X,loadCatalogOverride:Y,selectModelOverride:O}),(e||T)&&(0,bn.jsx)(Ho,{ctx:e,t,speechAvailable:w,variant:"pill",compact:!0,disabled:g,transcribeAudioOverride:T,onTranscript:xe})]});return(0,bn.jsx)("div",{className:m?"dsh-app-center-build-container dsh-app-center-build-container-compact":"dsh-app-center-build-container",children:(0,bn.jsx)(hp,{mode:"build",locale:$,compactMode:m,stepDisplayMode:"concise",collapsedReplyMode:"final-only",timelineAutoCollapse:!0,showHeader:!1,appName:a,initialPrompt:i,messages:c,lastAssistantText:p,fallbackNarrative:d,liveActivity:Jw(f),customTimelineNode:me,approvalNode:y,askNode:A,isRunning:r,isCompleted:o,elapsedSec:l,lastError:s,notice:u,launching:J,onLaunchBuiltApp:_,onOpenAppDetail:U,completionTitle:a||t("studioCompletionTitle"),completionDescription:t("studioCompletionDesc"),showComposer:!0,showVoice:!1,inputValue:h,onInputChange:M,onSend:()=>R(),onStop:j,sending:g,stopping:v,placeholder:t("studioSteerPlaceholder"),composerTrailing:S})})}var Wb=`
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
.dsh-app-center-page .dui-l4-tags { display: flex; flex-wrap: wrap; gap: 10px; padding-bottom: 6px; border-bottom: 1px solid var(--dui-line-hairline); }
.dsh-app-center-page .dui-l4-tag { display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-l4-tag-name { font-family: var(--dui-font-mono); font-size: 11.5px; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-l4-tag-status { font-size: 11px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-l4-pre { margin: 0; font-family: var(--dui-font-mono); font-size: 12px; line-height: 18px; color: var(--dui-ink-2); white-space: pre-wrap; word-break: break-word; }
.dsh-app-center-page .dui-l4-prose { font-size: 12.5px; line-height: 19px; color: var(--dui-ink-2); white-space: pre-wrap; word-break: break-word; }
.dsh-app-center-page .dui-l4-tool { display: flex; flex-direction: column; gap: 8px; }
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
`;var je=de(Tt(),1);var N=de(Ve(),1),kp=900;function Sp(e,t){if(typeof t=="string"&&t.trim().length>0)return t;if(typeof e?.html=="string"&&e.html.trim().length>0)return e.html}function Ap(e,t){if(typeof t=="string"&&t.trim().length>0)return t.trim();if(typeof e?.path=="string"&&e.path.trim().length>0)return e.path.trim()}function Jb({html:e,title:t,variant:n="card",fitMode:a="fit"}){let i=(0,je.useRef)(null),[r,o]=(0,je.useState)({width:0,height:0});(0,je.useEffect)(()=>{let p=i.current;if(!p)return;let d=()=>{let f=p.getBoundingClientRect();o(x=>Math.abs(x.width-f.width)<1&&Math.abs(x.height-f.height)<1?x:{width:f.width,height:f.height})};if(d(),typeof ResizeObserver=="function"){let f=new ResizeObserver(d);return f.observe(p),()=>f.disconnect()}return window.addEventListener("resize",d),()=>window.removeEventListener("resize",d)},[]);let l=a==="fit"&&r.width>0&&r.width<kp,s=l?r.width/kp:1,u=l?{width:`${kp}px`,height:`${Math.max(240,Math.ceil((r.height||240)/s))}px`,transform:`scale(${s})`}:{width:"100%",height:"100%"},c=["dsh-app-center-scaled-viewport",n==="tall"?"dsh-app-center-scaled-viewport-tall":"",n==="compare"?"dsh-app-center-scaled-viewport-compare":""].filter(Boolean).join(" ");return(0,N.jsx)("div",{ref:i,className:c,"data-mode":a,children:(0,N.jsx)("iframe",{className:"dsh-app-center-scaled-iframe",style:u,sandbox:"allow-scripts",srcDoc:e,title:t})})}function _s({t:e,title:t,state:n,tall:a=!1,onZoom:i}){return(0,N.jsxs)("div",{className:"dsh-app-center-visual-frame-box",onClick:r=>r.stopPropagation(),children:[(0,N.jsxs)("div",{className:"dsh-app-center-visual-frame-toolbar",children:[(0,N.jsx)("span",{children:t}),n?.status==="ready"&&n.html&&(0,N.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",onClick:r=>{r.stopPropagation(),i(t,n.html)},children:[(0,N.jsx)(_o,{size:12}),(0,N.jsx)("span",{children:e("askZoomIn")})]})]}),!n||n.status==="loading"?(0,N.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:e("askLoadingVisual")}):n.status==="error"||!n.html?(0,N.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:vn(e,"askVisualLoadError",{error:n.error??"empty"})}):(0,N.jsx)(Jb,{html:n.html,title:t,variant:a?"tall":"card",fitMode:"fit"})]})}function $b({ctx:e,t,ask:n,appId:a,speechAvailable:i,loadVisualOverride:r,transcribeAudioOverride:o,onSubmitted:l}){let[s,u]=(0,je.useState)(0),[c,p]=(0,je.useState)(0),[d,f]=(0,je.useState)({}),[x,y]=(0,je.useState)({}),[A,m]=(0,je.useState)({}),[h,g]=(0,je.useState)(!1),[v,w]=(0,je.useState)(null),[T,M]=(0,je.useState)(null),R=(0,je.useId)(),j=(0,je.useRef)(null);(0,je.useEffect)(()=>{let k=j.current;if(k){if(T){if(!k.open&&typeof k.showModal=="function")try{k.showModal()}catch{}}else if(k.open&&typeof k.close=="function")try{k.close()}catch{}}},[T]),(0,je.useEffect)(()=>{u(0),p(0),f({}),y({}),g(!1),w(null),M(null)},[n.key]),(0,je.useEffect)(()=>{p(0),M(null)},[s]),(0,je.useEffect)(()=>{if(!T)return;let k=D=>{D.key==="Escape"&&(D.preventDefault(),M(null))};return window.addEventListener("keydown",k),()=>window.removeEventListener("keydown",k)},[T]);let C=(0,je.useMemo)(()=>{let k=new Set;for(let D of n.questions){let F=D.html,W=Sp(D.visual,F),ye=Ap(D.visual,D.visualPath);!W&&ye&&k.add(ye);for(let Ze of D.options??[]){let Ha=Ze.html,br=Sp(Ze.visual,Ha),hi=Ap(Ze.visual,Ze.visualPath);!br&&hi&&k.add(hi)}}return[...k]},[n]);(0,je.useEffect)(()=>{let k=!1;for(let D of C)m(W=>W[D]?W:{...W,[D]:{status:"loading"}}),(r?r(D).then(W=>({html:W})):e?Bo(e,"readVisualFile",{sessionId:n.sessionId,...a?{appId:a}:{},visualPath:D}):Promise.reject(new Error("Visual loader unavailable"))).then(W=>{k||m(ye=>({...ye,[D]:{status:"ready",html:W.html}}))}).catch(W=>{if(k)return;let ye=W instanceof Error?W.message:String(W);m(Ze=>({...Ze,[D]:{status:"error",error:ye}}))});return()=>{k=!0}},[e,n.sessionId,a,r,C]);let X=(0,je.useCallback)((k,D,F)=>{let W=Sp(k,F);if(W)return{status:"ready",html:W};if(k?.error)return{status:"error",error:k.error};let ye=Ap(k,D);if(ye)return A[ye]??{status:"loading"}},[A]),Y=n.questions,O=Y[s]??Y[0];if(!O)return null;let J=d[O.id]??[],_=x[O.id]??"",U=!!O.multiSelect,$=k=>{w(null),f(D=>{let F=D[O.id]??[];if(U){let W=F.includes(k);return{...D,[O.id]:W?F.filter(ye=>ye!==k):[...F,k]}}return{...D,[O.id]:[k]}})},ie=k=>{w(null),y(D=>({...D,[O.id]:k}))},oe=k=>{w(null),y(D=>{let F=(D[O.id]??"").trim();return{...D,[O.id]:F?`${F} ${k}`:k}})},xe=O.html,me=X(O.visual,O.visualPath,xe),S=O.options??[],H=S.map(k=>X(k.visual,k.visualPath,k.html)),ne=H.some(k=>k!==void 0),Ae=S.map((k,D)=>({opt:k,state:H[D]})).filter(k=>k.state!==void 0),L=me!==void 0||ne,P=J.length>0||_.trim().length>0||S.length===0,ae=async()=>{if(!P){w(t("askSelectRequired"));return}g(!0),w(null);try{let k=Y.map(D=>{let F=d[D.id]??[],W=(x[D.id]??"").trim();return{id:D.id,selected:F,...W?{custom:W}:{}}});n.resolve({answers:k}),l?.()}catch(k){let D=k instanceof Error?k.message:String(k);w(vn(t,"askSubmitError",{error:D})),g(!1)}},ue=()=>{if(!h){g(!0),w(null);try{let k=t("askLetAiDecidePayload"),D=Y.map(F=>({id:F.id,selected:[],custom:k}));n.resolve({answers:D}),l?.()}catch(k){let D=k instanceof Error?k.message:String(k);w(vn(t,"askSubmitError",{error:D})),g(!1)}}},be=(0,je.useMemo)(()=>{let k=[];return me!==void 0&&k.push({id:"question-visual",title:O.header||O.question,state:me}),S.forEach((D,F)=>{let W=H[F];W!==void 0&&k.push({id:`option-${F}`,title:D.label,optionLabel:D.label,optionIndex:F,state:W})}),k},[O.header,O.question,S,H,me]),B=(k,D="single")=>{let F=ne&&be.some(ye=>ye.id===`option-${c}`)?`option-${c}`:be[0]?.id,W=k||F;W&&M({activeId:W,mode:D,fitMode:"fit"})},ee=(k,D)=>{let F=`option-${D}`;be.some(W=>W.id===F)&&(p(D),M(W=>W?{...W,activeId:F}:null)),$(k.label)},Z=()=>(0,N.jsx)("div",{className:ne?"dsh-app-center-ask-option-grid":"dsh-app-center-ask-option-list",children:S.map((k,D)=>{let F=J.includes(k.label),W=H[D];return(0,N.jsxs)("div",{role:U?"checkbox":"radio","aria-checked":F,tabIndex:0,className:"dsh-app-center-ask-option-card","data-selected":F?"true":void 0,onClick:()=>$(k.label),onKeyDown:ye=>{(ye.key==="Enter"||ye.key===" ")&&(ye.preventDefault(),$(k.label))},children:[(0,N.jsxs)("div",{className:"dsh-app-center-ask-option-head",children:[(0,N.jsxs)("div",{children:[(0,N.jsx)("div",{className:"dsh-app-center-ask-option-label",children:k.label}),k.description&&(0,N.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:k.description})]}),(0,N.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":U?"true":void 0,"data-selected":F?"true":void 0,"aria-hidden":"true",children:F&&(0,N.jsx)(Pn,{size:11})})]}),W&&(0,N.jsx)(_s,{t,title:k.label,state:W,onZoom:()=>B(`option-${D}`,"single")})]},k.label)})}),et=ne?"tabs":O.visualLayout==="split"||me!==void 0?"split":"grid",q=()=>{let k=Math.min(c,Math.max(0,S.length-1)),D=S[k],F=H[k];return D?(0,N.jsxs)("div",{className:"dsh-app-center-ask-option-list",children:[(0,N.jsx)("div",{className:"dsh-app-center-tabstrip",role:"tablist",children:S.map((W,ye)=>{let Ze=J.includes(W.label);return(0,N.jsxs)("button",{type:"button",role:"tab","aria-selected":ye===k,className:"dsh-app-center-tab","data-selected":Ze?"true":void 0,onClick:()=>{p(ye),U||$(W.label)},children:[U&&(0,N.jsx)("span",{role:"checkbox","aria-checked":Ze,className:"dsh-app-center-ask-check","data-multi":"true","data-selected":Ze?"true":void 0,onClick:Ha=>{Ha.stopPropagation(),p(ye),$(W.label)},children:Ze&&(0,N.jsx)(Pn,{size:10})}),(0,N.jsx)("span",{children:W.label}),!U&&Ze&&(0,N.jsx)(Pn,{size:11})]},W.label)})}),D.description&&(0,N.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:D.description}),F&&(0,N.jsx)(_s,{t,title:D.label,state:F,tall:!0,onZoom:()=>B(`option-${k}`,"single")})]}):null},I=T?be.find(k=>k.id===T.activeId)??be[0]:void 0;return(0,N.jsxs)("section",{className:"dsh-app-center-ask-section","aria-live":"polite",children:[(0,N.jsxs)("div",{className:"dsh-app-center-ask-meta-row",children:[(0,N.jsxs)("div",{className:"dsh-app-center-chip-row",children:[(0,N.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:O.header||t("askNeedConfirm")}),L&&(0,N.jsx)("span",{className:"dsh-app-center-pill",children:t("askVisualBadge")}),(0,N.jsx)("span",{className:"dsh-app-center-pill",children:t(U?"askMultiSelectHint":"askSingleSelectHint")})]}),(0,N.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[be.length>0&&(0,N.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>B(void 0,"single"),children:[(0,N.jsx)(_o,{size:12}),(0,N.jsx)("span",{children:t("askZoomIn")})]}),Ae.length>=2&&(0,N.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>B(void 0,"compare"),children:[(0,N.jsx)(_o,{size:12}),(0,N.jsx)("span",{children:t("askCompareAll")})]}),Y.length>1&&(0,N.jsx)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:vn(t,"askStepProgress",{current:s+1,total:Y.length})})]})]}),(0,N.jsxs)("div",{className:"dsh-app-center-ask-title-block",children:[(0,N.jsx)("h2",{className:"dsh-app-center-ask-question",children:O.question}),O.detail&&(0,N.jsx)("p",{className:"dsh-app-center-ask-detail",children:O.detail})]}),be.length>0&&(0,N.jsxs)("div",{className:"dsh-app-center-ask-narrow-bar",children:[(0,N.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",style:{flex:"1 1 auto"},onClick:()=>B(void 0,"single"),children:[(0,N.jsx)(_o,{size:12}),(0,N.jsx)("span",{children:t("askOpenFullscreen")})]}),Ae.length>=2&&(0,N.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",onClick:()=>B(void 0,"compare"),children:(0,N.jsx)("span",{children:t("askCompareAll")})})]}),et==="tabs"?q():et==="split"&&me?(0,N.jsxs)("div",{className:"dsh-app-center-ask-split",children:[(0,N.jsx)(_s,{t,title:O.header||t("askZoomTitle"),state:me,tall:!0,onZoom:()=>B("question-visual","single")}),Z()]}):(0,N.jsxs)(N.Fragment,{children:[me&&(0,N.jsx)(_s,{t,title:O.header||t("askZoomTitle"),state:me,tall:!0,onZoom:()=>B("question-visual","single")}),S.length>0&&Z()]}),(0,N.jsxs)("div",{className:"dsh-app-center-ask-custom-row",children:[(0,N.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:_,placeholder:t("askCustomPlaceholder"),onChange:k=>ie(k.target.value)}),(e||o)&&(0,N.jsx)(Ho,{ctx:e,t,speechAvailable:i,compact:!0,disabled:h,transcribeAudioOverride:o,onTranscript:oe})]}),v&&(0,N.jsx)("p",{className:"dsh-app-center-notice","data-kind":"error",role:"alert",children:v}),(0,N.jsxs)("div",{className:"dsh-app-center-ask-footer",children:[(0,N.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[Y.length>1&&s>0&&(0,N.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",disabled:h,onClick:()=>u(k=>Math.max(0,k-1)),children:t("askPrev")}),(0,N.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:h,onClick:ue,children:t("askLetAiDecide")})]}),(0,N.jsx)("div",{className:"dsh-app-center-ask-nav",children:Y.length>1&&s<Y.length-1?(0,N.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!P,onClick:()=>u(k=>Math.min(Y.length-1,k+1)),children:t("askNext")}):(0,N.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:h||!P,onClick:()=>void ae(),children:t(h?"askSubmitting":"askSubmit")})})]}),T&&I&&(0,N.jsxs)("dialog",{ref:j,className:"dsh-app-center-fs-overlay","aria-modal":"true","aria-labelledby":R,onCancel:k=>{k.preventDefault(),M(null)},children:[(0,N.jsxs)("div",{className:"dsh-app-center-fs-header",children:[(0,N.jsxs)("div",{className:"dsh-app-center-fs-title-group",children:[(0,N.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:t("askVisualBadge")}),(0,N.jsx)("h3",{id:R,className:"dsh-app-center-fs-title",title:O.question,children:O.question}),Y.length>1&&(0,N.jsxs)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:[s+1," / ",Y.length]})]}),(0,N.jsxs)("div",{className:"dsh-app-center-dialog-header-actions",children:[T.mode==="compare"&&(0,N.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>M(k=>k?{...k,fitMode:k.fitMode==="fit"?"actual":"fit"}:null),children:T.fitMode==="fit"?t("askCompareActual"):t("askCompareFit")}),be.length>1&&(0,N.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>M(k=>k?{...k,mode:k.mode==="compare"?"single":"compare"}:null),children:T.mode==="compare"?t("askSingleView"):t("askCompareAll")}),(0,N.jsx)("button",{type:"button",className:"dsh-app-center-icon-button","aria-label":t("dialogClose"),title:t("dialogClose"),onClick:()=>M(null),children:(0,N.jsx)(Ds,{size:16})})]})]}),T.mode==="compare"?(0,N.jsx)("div",{className:Ae.length<=3?"dsh-app-center-compare-body dsh-app-center-compare-body-fill":"dsh-app-center-compare-body",children:(0,N.jsx)("div",{className:Ae.length<=3?"dsh-app-center-compare-grid dsh-app-center-compare-grid-fill":"dsh-app-center-compare-grid",style:{"--compare-cols":String(Math.max(1,Math.min(Ae.length,3)))},children:Ae.map(({opt:k,state:D})=>{let F=J.includes(k.label);return(0,N.jsxs)("div",{className:"dsh-app-center-compare-pane","data-selected":F?"true":void 0,children:[(0,N.jsxs)("div",{className:"dsh-app-center-compare-head",children:[(0,N.jsx)("span",{className:"dsh-app-center-compare-title",title:k.label,children:k.label}),(0,N.jsxs)("button",{type:"button",className:F?"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm":"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>$(k.label),children:[F&&(0,N.jsx)(Pn,{size:11}),(0,N.jsx)("span",{children:t(F?"askSelectedOption":"askSelectThisOption")})]})]}),!D||D.status==="loading"?(0,N.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:t("askLoadingVisual")}):D.status==="error"||!D.html?(0,N.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:vn(t,"askVisualLoadError",{error:D.error??"empty"})}):(0,N.jsx)(Jb,{html:D.html,title:k.label,variant:"compare",fitMode:T.fitMode})]},k.label)})})}):(0,N.jsxs)("div",{className:"dsh-app-center-fs-single",children:[S.length>0&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)("div",{className:"dsh-app-center-fs-top-strip",role:U?"group":"radiogroup",children:S.map((k,D)=>{let F=J.includes(k.label),W=I.id===`option-${D}`;return(0,N.jsxs)("button",{type:"button",role:U?"checkbox":"radio","aria-checked":F,className:"dsh-app-center-fs-top-btn","data-viewing":W?"true":void 0,"data-selected":F?"true":void 0,onClick:()=>ee(k,D),children:[(0,N.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":U?"true":void 0,"data-selected":F?"true":void 0,"aria-hidden":"true",children:F&&(0,N.jsx)(Pn,{size:10})}),(0,N.jsx)("span",{className:"dsh-app-center-fs-top-label",children:k.label}),F&&(0,N.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]},`fs-top-${k.label}`)})}),(0,N.jsxs)("aside",{className:"dsh-app-center-fs-sidebar","aria-label":t("askOptionsHeading"),children:[(0,N.jsxs)("div",{className:"dsh-app-center-fs-sidebar-head",children:[(0,N.jsx)("span",{children:t("askOptionsHeading")}),(0,N.jsx)("span",{className:"dsh-app-center-num",children:S.length})]}),O.detail&&(0,N.jsx)("p",{className:"dsh-app-center-fs-sidebar-detail",children:O.detail}),(0,N.jsx)("div",{className:"dsh-app-center-fs-option-list",role:U?"group":"radiogroup",children:S.map((k,D)=>{let F=J.includes(k.label),W=I.id===`option-${D}`;return(0,N.jsxs)("button",{type:"button",role:U?"checkbox":"radio","aria-checked":F,className:"dsh-app-center-fs-option-card","data-viewing":W?"true":void 0,"data-selected":F?"true":void 0,onClick:()=>ee(k,D),children:[(0,N.jsxs)("div",{className:"dsh-app-center-fs-option-top",children:[(0,N.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":U?"true":void 0,"data-selected":F?"true":void 0,"aria-hidden":"true",children:F&&(0,N.jsx)(Pn,{size:10})}),(0,N.jsx)("span",{className:"dsh-app-center-fs-option-title",children:k.label}),F&&(0,N.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]}),k.description&&(0,N.jsx)("p",{className:"dsh-app-center-fs-option-desc",children:k.description})]},`fs-side-${k.label}`)})})]})]}),(0,N.jsx)("div",{className:"dsh-app-center-fs-stage",children:I.state.status==="ready"&&I.state.html?(0,N.jsx)("iframe",{className:"dsh-app-center-lightbox-iframe",sandbox:"allow-scripts",srcDoc:I.state.html,title:I.title}):(0,N.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:I.state.status==="error"?vn(t,"askVisualLoadError",{error:I.state.error??"empty"}):t("askLoadingVisual")})})]}),(0,N.jsxs)("div",{className:"dsh-app-center-fs-footer",children:[(0,N.jsxs)("div",{className:"dsh-app-center-ask-custom-row",style:{flex:"1 1 220px"},children:[(0,N.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:_,placeholder:t("askCustomPlaceholder"),onChange:k=>ie(k.target.value)}),(e||o)&&(0,N.jsx)(Ho,{ctx:e,t,speechAvailable:i,compact:!0,disabled:h,transcribeAudioOverride:o,onTranscript:oe})]}),(0,N.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[(0,N.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:h,onClick:ue,children:t("askLetAiDecide")}),Y.length>1&&s<Y.length-1?(0,N.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!P,onClick:()=>u(k=>Math.min(Y.length-1,k+1)),children:t("askNext")}):(0,N.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:h||!P,onClick:()=>void ae(),children:t(h?"askSubmitting":"askSubmit")})]})]})]})]})}var Se=de(Ve(),1);function $w(e){return e.some(t=>typeof t.visualPath=="string"&&t.visualPath.trim()!==""||t.visual!==void 0?!0:(t.options??[]).some(n=>typeof n.visualPath=="string"&&n.visualPath.trim()!==""||n.visual!==void 0))}var ek=`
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
`,vr=(e,t)=>{let a=_b[e]??e;return t?a.replace(/\{(\w+)\}/g,(i,r)=>t[r]!==void 0?String(t[r]):`{${r}}`):a};function tk({cfg:e}){let[t,n]=(0,fe.useState)(e.appName),[a,i]=(0,fe.useState)(void 0),[r,o]=(0,fe.useState)(!0),[l,s]=(0,fe.useState)(!0),[u,c]=(0,fe.useState)(void 0),[p,d]=(0,fe.useState)(null),[f,x]=(0,fe.useState)(void 0),[y,A]=(0,fe.useState)([]),[m,h]=(0,fe.useState)([]),[g,v]=(0,fe.useState)(null),[w,T]=(0,fe.useState)(!1),[M,R]=(0,fe.useState)(null),[j,C]=(0,fe.useState)(0),[X,Y]=(0,fe.useState)(""),[O,J]=(0,fe.useState)(!1),[_,U]=(0,fe.useState)(!1),[$,ie]=(0,fe.useState)(null),[oe,xe]=(0,fe.useState)(null),[me,S]=(0,fe.useState)(!0),[H,ne]=(0,fe.useState)(!1),Ae=(0,fe.useRef)(Date.now()),L=(0,fe.useRef)(!1),P=(0,fe.useRef)(null),ae=(0,fe.useCallback)(async(Me,Ue)=>{let kt=new Headers(Ue?.headers||{});kt.set("Authorization",`Bearer ${e.token}`),kt.set("X-DSH-App-Id",e.appId),Ue?.body&&!kt.has("Content-Type")&&kt.set("Content-Type","application/json");let xn=await fetch(`${e.httpUrl}${Me}`,{...Ue,headers:kt}),Le=await xn.json().catch(()=>({}));if(!xn.ok)throw new Error(Le.error||`HTTP ${xn.status}`);return Le},[e]);(0,fe.useEffect)(()=>{if(!r)return;let Me=window.setInterval(()=>{C(Math.max(0,Math.floor((Date.now()-Ae.current)/1e3)))},1e3);return()=>window.clearInterval(Me)},[r]),(0,fe.useEffect)(()=>{let Me=!1,Ue,kt=async()=>{if(Me)return;let xn=r;try{let Le=await ae(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/status`);if(Me)return;let Ua=!!Le.running;if(xn=Ua,o(Ua),Ua&&s(!0),typeof Le.appName=="string"&&Le.appName&&n(Le.appName),typeof Le.initialPrompt=="string"&&Le.initialPrompt&&i(Le.initialPrompt),Le.timeline!==void 0&&Le.timeline!==null&&c(Le.timeline),d(Le.liveActivity??null),typeof Le.lastAssistantText=="string"&&Le.lastAssistantText.trim()&&x(Le.lastAssistantText),Array.isArray(Le.messages)){let yn=pp(Le.messages),Ia=Kb(yn,Ua,P.current);P.current=Ia.nextOptimistic,A(Ia.messages)}h(Array.isArray(Le.pendingInput)?Le.pendingInput:[]);let cn=Le.pendingQuestion;cn&&typeof cn.key=="string"&&Array.isArray(cn.questions)&&cn.questions.length>0?v(yn=>yn?.key===cn.key?yn:cn):v(null),typeof Le.speechAvailable=="boolean"&&T(Le.speechAvailable),R(typeof Le.lastError=="string"?Le.lastError:null)}catch{}Me||(Ue=window.setTimeout(()=>{kt()},xn?1200:3e3))};return kt(),()=>{Me=!0,Ue!==void 0&&window.clearTimeout(Ue)}},[ae,e.sessionId]);let ue=(0,fe.useMemo)(()=>!!(g&&$w(g.questions)),[g]);(0,fe.useEffect)(()=>{ue?(H&&ne(!1),L.current||(L.current=!0,window.dshBuildPanel?.expandForVisual({minWidth:860,minHeight:660}).catch(()=>{}))):L.current&&(L.current=!1,window.dshBuildPanel?.restoreFromVisual().catch(()=>{}))},[ue,H]);let be=(0,fe.useCallback)(async Me=>{let Ue=await ae(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/visual?path=${encodeURIComponent(Me)}`);if(typeof Ue.html!="string")throw new Error("Empty HTML visual response");return Ue.html},[ae,e.sessionId]),B=(0,fe.useCallback)(async Me=>{let Ue=await ae("/v1/app/iterate/stt",{method:"POST",body:JSON.stringify({audioBase64:Me})});return String(Ue.text??Ue.transcript??Ue.value?.text??"").trim()},[ae]),ee=(0,fe.useMemo)(()=>g?{key:g.key,sessionId:e.sessionId,questions:g.questions,resolve:Me=>{ae(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({answers:Me.answers,callId:g.callId})}).then(()=>{v(null),o(!0),s(!0)}).catch(Ue=>{ie({kind:"error",text:Ue instanceof Error?Ue.message:String(Ue)})})},reject:()=>{ae(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({cancel:!0,callId:g.callId})}).catch(()=>{}),v(null)}}:null,[g,ae,e.sessionId]),Z=(0,fe.useCallback)(async()=>(await ae("/v1/agent/model-catalog")).catalog??{default:null,routableProviders:[],groups:[],failures:[]},[ae]),et=(0,fe.useCallback)(async Me=>{await ae(`/v1/agent/sessions/${encodeURIComponent(e.sessionId)}/select-model`,{method:"POST",body:JSON.stringify(Me)})},[ae,e.sessionId]),q=async()=>{let Me=X.trim();if(!(!Me||O)){J(!0),ie(null);try{await ae(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/steer`,{method:"POST",body:JSON.stringify({text:Me,mode:r?"steer":"queue"})});let Ue=`bp-opt-${Date.now()}`;A(kt=>{let xn=kt.length+1;return P.current={id:Ue,text:Me,minCount:xn},[...kt,{id:Ue,role:"user",text:Me,createdAt:Date.now()}]}),Y(""),Ae.current=Date.now(),C(0),o(!0),s(!0),ie({kind:"status",text:vr("studioSteerSent")})}catch(Ue){ie({kind:"error",text:Ue instanceof Error?Ue.message:String(Ue)})}finally{J(!1)}}},I=async()=>{if(!_){U(!0);try{await ae(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/cancel`,{method:"POST",body:"{}"}),o(!1)}catch{}finally{U(!1)}}},k=()=>{let Me=!me;S(Me),window.dshBuildPanel?.setAlwaysOnTop(Me).catch(()=>{})},D=()=>{let Me=!H;ne(Me),window.dshBuildPanel?.setCollapsed(Me).catch(()=>{})},F=()=>{window.dshBuildPanel?.openAppCenter({view:"create",sessionId:e.sessionId}).catch(()=>{})},W=!!ee||m.includes("question"),ye=m.includes("approval")||m.includes("other"),Ze=!r&&!W&&!ye&&l&&!M,Ha=ye?(0,Se.jsxs)("div",{className:"dsh-bp-attention-card",role:"alert",children:[(0,Se.jsx)("span",{children:"\u6784\u5EFA\u52A9\u624B\u9700\u8981\u64CD\u4F5C\u6743\u9650\u786E\u8BA4"}),(0,Se.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",onClick:F,children:(0,Se.jsx)("span",{children:"\u524D\u5F80 APP \u4E2D\u5FC3\u5904\u7406"})})]}):void 0,br=ee?(0,Se.jsx)($b,{t:vr,ask:ee,appId:e.appId,speechAvailable:w,loadVisualOverride:be,transcribeAudioOverride:B,onSubmitted:()=>{o(!0),s(!0)}}):void 0,hi=ye?"\u5F85\u5BA1\u6279":W?"\u5F85\u786E\u8BA4":M?"\u5931\u8D25":r?"\u6784\u5EFA\u4E2D":Ze?"\u5DF2\u5B8C\u6210":"\u5C31\u7EEA";return(0,Se.jsxs)("div",{className:"dsh-app-center-page dsh-bp-root",children:[(0,Se.jsx)("style",{children:ek+`
`+Wb}),(0,Se.jsxs)("header",{className:"dsh-bp-header","data-dsh-drag":"",children:[(0,Se.jsxs)("div",{className:"dsh-bp-title-group",children:[r&&!W&&!ye?(0,Se.jsx)(mr,{size:12}):(0,Se.jsx)("span",{className:"dsh-app-center-dot","data-state":W||ye?"warn":M?"error":Ze?"done":"idle"}),(0,Se.jsx)("span",{className:"dsh-bp-title",title:t,children:t}),(0,Se.jsx)("span",{className:"dsh-app-center-pill",children:hi})]}),(0,Se.jsxs)("div",{className:"dsh-bp-actions","data-dsh-no-drag":"",children:[(0,Se.jsx)("button",{type:"button",className:"dsh-bp-icon-btn","data-active":me?"true":void 0,title:me?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876","aria-label":me?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876",onClick:k,children:(0,Se.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:me?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Se.jsx)("path",{d:"M5.5 2.25h5l-.65 3.6 1.9 1.9v1.25h-7.5V7.75l1.9-1.9-.65-3.6z"}),(0,Se.jsx)("path",{d:"M8 9v4.75",fill:"none"})]})}),(0,Se.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:H?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761","aria-label":H?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761",onClick:D,children:(0,Se.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:H?(0,Se.jsx)("path",{d:"M4 6l4 4 4-4"}):(0,Se.jsx)("path",{d:"M4 10l4-4 4 4"})})}),(0,Se.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00","aria-label":"\u5728 APP \u4E2D\u5FC3\u6253\u5F00",onClick:F,children:(0,Se.jsx)(Hb,{size:13})})]})]}),H?(0,Se.jsxs)("div",{className:"dsh-bp-mini",children:[(0,Se.jsx)("span",{className:"dsh-bp-mini-text",children:f?.split(`
`)[0]||p?.detail||"\u6B63\u5728\u4FEE\u6539\u5E94\u7528\u2026"}),(0,Se.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:D,children:"\u5C55\u5F00"})]}):(0,Se.jsx)("div",{className:"dsh-bp-body",children:(0,Se.jsx)(Zb,{t:vr,sessionId:e.sessionId,appId:e.appId,appName:t,initialPrompt:a,isRunning:r,isCompleted:Ze,elapsedSec:j,lastError:M,notice:$,messages:y,lastAssistantText:f,fallbackNarrative:vr(Ze?"studioNarrativeDone":r?"studioNarrativeWorking":"studioNarrativeIdle"),liveActivity:p,fallbackTimeline:u,approvalNode:Ha,askNode:br,compactMode:!0,steerText:X,sendingSteer:O,stopping:_,speechAvailable:w,transcribeAudioOverride:B,onSteerChange:Y,onSendSteer:()=>void q(),onStop:()=>void I(),selectedModel:oe,onModelChange:xe,loadCatalogOverride:Z,selectModelOverride:et})})]})}var e0=document.getElementById("root"),t0=window.__DSH_BUILD_PANEL_CONFIG__;e0&&t0&&(0,n0.createRoot)(e0).render((0,Se.jsx)(tk,{cfg:t0}));})();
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

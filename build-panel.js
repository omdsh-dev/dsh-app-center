(()=>{var l0=Object.create;var Op=Object.defineProperty;var s0=Object.getOwnPropertyDescriptor;var u0=Object.getOwnPropertyNames;var c0=Object.getPrototypeOf,d0=Object.prototype.hasOwnProperty;var kn=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var p0=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of u0(t))!d0.call(e,i)&&i!==n&&Op(e,i,{get:()=>t[i],enumerable:!(a=s0(t,i))||a.enumerable});return e};var he=(e,t,n)=>(n=e!=null?l0(c0(e)):{},p0(t||!e||!e.__esModule?Op(n,"default",{value:e,enumerable:!0}):n,e));var Qp=kn(ce=>{"use strict";var Ws=Symbol.for("react.transitional.element"),h0=Symbol.for("react.portal"),f0=Symbol.for("react.fragment"),g0=Symbol.for("react.strict_mode"),m0=Symbol.for("react.profiler"),v0=Symbol.for("react.consumer"),b0=Symbol.for("react.context"),x0=Symbol.for("react.forward_ref"),y0=Symbol.for("react.suspense"),w0=Symbol.for("react.memo"),Fp=Symbol.for("react.lazy"),k0=Symbol.for("react.activity"),S0=Symbol.for("react.view_transition"),_p=Symbol.iterator;function C0(e){return e===null||typeof e!="object"?null:(e=_p&&e[_p]||e["@@iterator"],typeof e=="function"?e:null)}var jp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Vp=Object.assign,qp={};function yi(e,t,n){this.props=e,this.context=t,this.refs=qp,this.updater=n||jp}yi.prototype.isReactComponent={};yi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};yi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ip(){}Ip.prototype=yi.prototype;function Js(e,t,n){this.props=e,this.context=t,this.refs=qp,this.updater=n||jp}var $s=Js.prototype=new Ip;$s.constructor=Js;Vp($s,yi.prototype);$s.isPureReactComponent=!0;var Lp=Array.isArray;function Ks(){}var Ie={H:null,A:null,T:null,S:null},Gp=Object.prototype.hasOwnProperty;function eu(e,t,n){var a=n.ref;return{$$typeof:Ws,type:e,key:t,ref:a!==void 0?a:null,props:n}}function E0(e,t){return eu(e.type,t,e.props)}function tu(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ws}function A0(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Hp=/\/+/g;function Zs(e,t){return typeof e=="object"&&e!==null&&e.key!=null?A0(""+e.key):t.toString(36)}function N0(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Ks,Ks):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function xi(e,t,n,a,i){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(r){case"bigint":case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Ws:case h0:o=!0;break;case Fp:return o=e._init,xi(o(e._payload),t,n,a,i)}}if(o)return i=i(e),o=a===""?"."+Zs(e,0):a,Lp(i)?(n="",o!=null&&(n=o.replace(Hp,"$&/")+"/"),xi(i,t,n,"",function(u){return u})):i!=null&&(tu(i)&&(i=E0(i,n+(i.key==null||e&&e.key===i.key?"":(""+i.key).replace(Hp,"$&/")+"/")+o)),t.push(i)),1;o=0;var l=a===""?".":a+":";if(Lp(e))for(var s=0;s<e.length;s++)a=e[s],r=l+Zs(a,s),o+=xi(a,t,n,r,i);else if(s=C0(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,r=l+Zs(a,s++),o+=xi(a,t,n,r,i);else if(r==="object"){if(typeof e.then=="function")return xi(N0(e),t,n,a,i);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return o}function qo(e,t,n){if(e==null)return e;var a=[],i=0;return xi(e,a,"","",function(r){return t.call(n,r,i++)}),a}function T0(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Up=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Pp(e){var t=Ie.T,n={};n.types=t!==null?t.types:null,Ie.T=n;try{var a=e(),i=Ie.S;i!==null&&i(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Ks,Up)}catch(r){Up(r)}finally{t!==null&&n.types!==null&&(t.types=n.types),Ie.T=t}}function Yp(e){var t=Ie.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Pp(Yp.bind(null,e))}var M0={map:qo,forEach:function(e,t,n){qo(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return qo(e,function(){t++}),t},toArray:function(e){return qo(e,function(t){return t})||[]},only:function(e){if(!tu(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ce.Activity=k0;ce.Children=M0;ce.Component=yi;ce.Fragment=f0;ce.Profiler=m0;ce.PureComponent=Js;ce.StrictMode=g0;ce.Suspense=y0;ce.ViewTransition=S0;ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ie;ce.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ie.H.useMemoCache(e)}};ce.addTransitionType=Yp;ce.cache=function(e){return function(){return e.apply(null,arguments)}};ce.cacheSignal=function(){return null};ce.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Vp({},e.props),i=e.key;if(t!=null)for(r in t.key!==void 0&&(i=""+t.key),t)!Gp.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(a[r]=t[r]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];a.children=o}return eu(e.type,i,a)};ce.createContext=function(e){return e={$$typeof:b0,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:v0,_context:e},e};ce.createElement=function(e,t,n){var a,i={},r=null;if(t!=null)for(a in t.key!==void 0&&(r=""+t.key),t)Gp.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(i[a]=t[a]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var l=Array(o),s=0;s<o;s++)l[s]=arguments[s+2];i.children=l}if(e&&e.defaultProps)for(a in o=e.defaultProps,o)i[a]===void 0&&(i[a]=o[a]);return eu(e,r,i)};ce.createRef=function(){return{current:null}};ce.forwardRef=function(e){return{$$typeof:x0,render:e}};ce.isValidElement=tu;ce.lazy=function(e){return{$$typeof:Fp,_payload:{_status:-1,_result:e},_init:T0}};ce.memo=function(e,t){return{$$typeof:w0,type:e,compare:t===void 0?null:t}};ce.startTransition=Pp;ce.unstable_useCacheRefresh=function(){return Ie.H.useCacheRefresh()};ce.use=function(e){return Ie.H.use(e)};ce.useActionState=function(e,t,n){return Ie.H.useActionState(e,t,n)};ce.useCallback=function(e,t){return Ie.H.useCallback(e,t)};ce.useContext=function(e){return Ie.H.useContext(e)};ce.useDebugValue=function(){};ce.useDeferredValue=function(e,t){return Ie.H.useDeferredValue(e,t)};ce.useEffect=function(e,t){return Ie.H.useEffect(e,t)};ce.useEffectEvent=function(e){return Ie.H.useEffectEvent(e)};ce.useId=function(){return Ie.H.useId()};ce.useImperativeHandle=function(e,t,n){return Ie.H.useImperativeHandle(e,t,n)};ce.useInsertionEffect=function(e,t){return Ie.H.useInsertionEffect(e,t)};ce.useLayoutEffect=function(e,t){return Ie.H.useLayoutEffect(e,t)};ce.useMemo=function(e,t){return Ie.H.useMemo(e,t)};ce.useOptimistic=function(e,t){return Ie.H.useOptimistic(e,t)};ce.useReducer=function(e,t,n){return Ie.H.useReducer(e,t,n)};ce.useRef=function(e){return Ie.H.useRef(e)};ce.useState=function(e){return Ie.H.useState(e)};ce.useSyncExternalStore=function(e,t,n){return Ie.H.useSyncExternalStore(e,t,n)};ce.useTransition=function(){return Ie.H.useTransition()};ce.version="19.3.1"});var lt=kn((Mw,Xp)=>{"use strict";Xp.exports=Qp()});var ih=kn(Ze=>{"use strict";function ru(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,i=e[a];if(0<Io(i,t))e[a]=t,e[n]=i,n=a;else break e}}function Sn(e){return e.length===0?null:e[0]}function Po(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,i=e.length,r=i>>>1;a<r;){var o=2*(a+1)-1,l=e[o],s=o+1,u=e[s];if(0>Io(l,n))s<i&&0>Io(u,l)?(e[a]=u,e[s]=n,a=s):(e[a]=l,e[o]=n,a=o);else if(s<i&&0>Io(u,n))e[a]=u,e[s]=n,a=s;else break e}}return t}function Io(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Ze.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Zp=performance,Ze.unstable_now=function(){return Zp.now()}):(nu=Date,Kp=nu.now(),Ze.unstable_now=function(){return nu.now()-Kp});var Zp,nu,Kp,jn=[],ia=[],D0=1,tn=null,Ct=3,ou=!1,Nr=!1,Tr=!1,lu=!1,$p=typeof setTimeout=="function"?setTimeout:null,eh=typeof clearTimeout=="function"?clearTimeout:null,Wp=typeof setImmediate<"u"?setImmediate:null;function Go(e){for(var t=Sn(ia);t!==null;){if(t.callback===null)Po(ia);else if(t.startTime<=e)Po(ia),t.sortIndex=t.expirationTime,ru(jn,t);else break;t=Sn(ia)}}function su(e){if(Tr=!1,Go(e),!Nr)if(Sn(jn)!==null)Nr=!0,ki||(ki=!0,wi());else{var t=Sn(ia);t!==null&&uu(su,t.startTime-e)}}var ki=!1,Mr=-1,th=5,nh=-1;function ah(){return lu?!0:!(Ze.unstable_now()-nh<th)}function au(){if(lu=!1,ki){var e=Ze.unstable_now();nh=e;var t=!0;try{e:{Nr=!1,Tr&&(Tr=!1,eh(Mr),Mr=-1),ou=!0;var n=Ct;try{t:{for(Go(e),tn=Sn(jn);tn!==null&&!(tn.expirationTime>e&&ah());){var a=tn.callback;if(typeof a=="function"){tn.callback=null,Ct=tn.priorityLevel;var i=a(tn.expirationTime<=e);if(e=Ze.unstable_now(),typeof i=="function"){tn.callback=i,Go(e),t=!0;break t}tn===Sn(jn)&&Po(jn),Go(e)}else Po(jn);tn=Sn(jn)}if(tn!==null)t=!0;else{var r=Sn(ia);r!==null&&uu(su,r.startTime-e),t=!1}}break e}finally{tn=null,Ct=n,ou=!1}t=void 0}}finally{t?wi():ki=!1}}}var wi;typeof Wp=="function"?wi=function(){Wp(au)}:typeof MessageChannel<"u"?(iu=new MessageChannel,Jp=iu.port2,iu.port1.onmessage=au,wi=function(){Jp.postMessage(null)}):wi=function(){$p(au,0)};var iu,Jp;function uu(e,t){Mr=$p(function(){e(Ze.unstable_now())},t)}Ze.unstable_IdlePriority=5;Ze.unstable_ImmediatePriority=1;Ze.unstable_LowPriority=4;Ze.unstable_NormalPriority=3;Ze.unstable_Profiling=null;Ze.unstable_UserBlockingPriority=2;Ze.unstable_cancelCallback=function(e){e.callback=null};Ze.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):th=0<e?Math.floor(1e3/e):5};Ze.unstable_getCurrentPriorityLevel=function(){return Ct};Ze.unstable_next=function(e){switch(Ct){case 1:case 2:case 3:var t=3;break;default:t=Ct}var n=Ct;Ct=t;try{return e()}finally{Ct=n}};Ze.unstable_requestPaint=function(){lu=!0};Ze.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Ct;Ct=e;try{return t()}finally{Ct=n}};Ze.unstable_scheduleCallback=function(e,t,n){var a=Ze.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=n+i,e={id:D0++,callback:t,priorityLevel:e,startTime:n,expirationTime:i,sortIndex:-1},n>a?(e.sortIndex=n,ru(ia,e),Sn(jn)===null&&e===Sn(ia)&&(Tr?(eh(Mr),Mr=-1):Tr=!0,uu(su,n-a))):(e.sortIndex=i,ru(jn,e),Nr||ou||(Nr=!0,ki||(ki=!0,wi()))),e};Ze.unstable_shouldYield=ah;Ze.unstable_wrapCallback=function(e){var t=Ct;return function(){var n=Ct;Ct=t;try{return e.apply(this,arguments)}finally{Ct=n}}}});var oh=kn((zw,rh)=>{"use strict";rh.exports=ih()});var uh=kn(Et=>{"use strict";var z0=lt();function sh(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ra(){}var Mt={d:{f:ra,r:function(){throw Error(sh(522))},D:ra,C:ra,L:ra,m:ra,X:ra,S:ra,M:ra},p:0,findDOMNode:null},R0=Symbol.for("react.portal"),B0=Symbol.for("react.recoverable"),lh=Symbol.for("react.optimistic_key");function O0(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:R0,key:a==null?null:a===lh?lh:""+a,children:e,containerInfo:t,implementation:n}}var Dr=z0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Yo(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Et.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Mt;Et.browser=function(e){return{$$typeof:B0,_reason:e}};Et.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(sh(299));return O0(e,t,null,n)};Et.flushSync=function(e){var t=Dr.T,n=Mt.p;try{if(Dr.T=null,Mt.p=2,e)return e()}finally{Dr.T=t,Mt.p=n,Mt.d.f()}};Et.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Mt.d.C(e,t))};Et.prefetchDNS=function(e){typeof e=="string"&&Mt.d.D(e)};Et.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=Yo(n,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Mt.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:i,fetchPriority:r}):n==="script"&&Mt.d.X(e,{crossOrigin:a,integrity:i,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Et.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Yo(t.as,t.crossOrigin);Mt.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Mt.d.M(e)};Et.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=Yo(n,t.crossOrigin);Mt.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Et.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Yo(t.as,t.crossOrigin);Mt.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Mt.d.m(e)};Et.requestFormReset=function(e){Mt.d.r(e)};Et.unstable_batchedUpdates=function(e,t){return e(t)};Et.useFormState=function(e,t,n){return Dr.H.useFormState(e,t,n)};Et.useFormStatus=function(){return Dr.H.useHostTransitionStatus()};Et.version="19.3.1"});var ph=kn((Bw,dh)=>{"use strict";function ch(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ch)}catch(e){console.error(e)}}ch(),dh.exports=uh()});var $1=kn(Ns=>{"use strict";var ct=oh(),Jf=lt(),_0=ph();function T(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function $f(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function bo(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function eg(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function tg(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function hh(e){if(bo(e)!==e)throw Error(T(188))}function L0(e){var t=e.alternate;if(!t){if(t=bo(e),t===null)throw Error(T(188));return t!==e?null:e}for(var n=e,a=t;;){var i=n.return;if(i===null)break;var r=i.alternate;if(r===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===n)return hh(i),e;if(r===a)return hh(i),t;r=r.sibling}throw Error(T(188))}if(n.return!==a.return)n=i,a=r;else{for(var o=!1,l=i.child;l;){if(l===n){o=!0,n=i,a=r;break}if(l===a){o=!0,a=i,n=r;break}l=l.sibling}if(!o){for(l=r.child;l;){if(l===n){o=!0,n=r,a=i;break}if(l===a){o=!0,a=r,n=i;break}l=l.sibling}if(!o)throw Error(T(189))}}if(n.alternate!==a)throw Error(T(190))}if(n.tag!==3)throw Error(T(188));return n.stateNode.current===n?e:t}function ng(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=ng(e),t!==null)return t;e=e.sibling}return null}function Ft(e,t,n,a,i,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,i,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Ft(e.child,t,n,a,i,r))return!0;e=e.sibling}return!1}function li(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function fh(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function ag(e){var t=[null,null],n=li(e);return n===null||ig(t,e,n.child,{foundSelf:!1}),t}function ig(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&ig(e,t,n.child,a))return!0;n=n.sibling}return!1}function ut(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(T(559))}}var Mi=null,Vu=null;function H0(e,t,n){return e===n?!0:e===t?(Mi=e,!0):!1}function U0(e,t,n){return e===n?(Vu=e,!1):e===t?(Vu!==null&&(Mi=e),!0):!1}function gh(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function qu(e,t,n){for(var a=0,i=e;i;i=n(i))a++;i=0;for(var r=t;r;r=n(r))i++;for(;0<a-i;)e=n(e),a--;for(;0<i-a;)t=n(t),i--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ve=Object.assign,F0=Symbol.for("react.element"),Qo=Symbol.for("react.transitional.element"),Hr=Symbol.for("react.portal"),Di=Symbol.for("react.fragment"),rg=Symbol.for("react.strict_mode"),Iu=Symbol.for("react.profiler"),og=Symbol.for("react.consumer"),Mn=Symbol.for("react.context"),Jc=Symbol.for("react.forward_ref"),Gu=Symbol.for("react.suspense"),Pu=Symbol.for("react.suspense_list"),$c=Symbol.for("react.memo"),ua=Symbol.for("react.lazy");Symbol.for("react.scope");var Yu=Symbol.for("react.activity"),j0=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var V0=Symbol.for("react.memo_cache_sentinel"),Qu=Symbol.for("react.view_transition"),q0=Symbol.for("react.recoverable"),mh=Symbol.iterator;function zr(e){return e===null||typeof e!="object"?null:(e=mh&&e[mh]||e["@@iterator"],typeof e=="function"?e:null)}var I0=Symbol.for("react.client.reference");function Xu(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===I0?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Di:return"Fragment";case Iu:return"Profiler";case rg:return"StrictMode";case Gu:return"Suspense";case Pu:return"SuspenseList";case Yu:return"Activity";case Qu:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Hr:return"Portal";case Mn:return e.displayName||"Context";case og:return(e._context.displayName||"Context")+".Consumer";case Jc:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case $c:return t=e.displayName||null,t!==null?t:Xu(e.type)||"Memo";case ua:t=e._payload,e=e._init;try{return Xu(e(t))}catch{}}return null}var Ur=Array.isArray,ue=Jf.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ne=_0.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Xa={pending:!1,data:null,method:null,action:null},Zu=[],zi=-1;function Ln(e){return{current:e}}function yt(e){0>zi||(e.current=Zu[zi],Zu[zi]=null,zi--)}function Ye(e,t){zi++,Zu[zi]=e.current,e.current=t}var Bn=Ln(null),to=Ln(null),ba=Ln(null),Bl=Ln(null);function Ol(e,t){switch(Ye(ba,t),Ye(to,e),Ye(Bn,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?zf(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=zf(t),e=T1(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}yt(Bn),Ye(Bn,e)}function Wi(){yt(Bn),yt(to),yt(ba)}function Ku(e){var t=e.memoizedState;t!==null&&(lr._currentValue=t.memoizedState,Ye(Bl,e)),t=Bn.current;var n=T1(t,e.type);t!==n&&(Ye(to,e),Ye(Bn,n))}function _l(e){to.current===e&&(yt(Bn),yt(to)),Bl.current===e&&(yt(Bl),lr._currentValue=Xa)}var cu,vh;function la(e){if(cu===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);cu=t&&t[1]||"",vh=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+cu+e+vh}var du=!1;function pu(e,t){if(!e||du)return"";du=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var c=function(){throw Error()};if(Object.defineProperty(c.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(c,[])}catch(y){var p=y}Reflect.construct(e,[],c)}else{try{c.call()}catch(y){p=y}c=!1;try{var h=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),c=!0,new e}finally{c&&(h!==void 0?Object.defineProperty(e.prototype,"props",h):delete e.prototype.props)}}}else{try{throw Error()}catch(y){p=y}(c=e())&&typeof c.catch=="function"&&c.catch(function(){})}}catch(y){if(y&&p&&typeof y.stack=="string")return[y.stack,p.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=a.DetermineComponentFrameRoot(),o=r[0],l=r[1];if(o&&l){var s=o.split(`
`),u=l.split(`
`);for(i=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(a===s.length||i===u.length)for(a=s.length-1,i=u.length-1;1<=a&&0<=i&&s[a]!==u[i];)i--;for(;1<=a&&0<=i;a--,i--)if(s[a]!==u[i]){if(a!==1||i!==1)do if(a--,i--,0>i||s[a]!==u[i]){var d=`
`+s[a].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=a&&0<=i);break}}}finally{du=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?la(n):""}function G0(e,t){switch(e.tag){case 26:case 27:case 5:return la(e.type);case 16:return la("Lazy");case 13:return e.child!==t&&t!==null?la("Suspense Fallback"):la("Suspense");case 19:return la("SuspenseList");case 0:case 15:return pu(e.type,!1);case 11:return pu(e.type.render,!1);case 1:return pu(e.type,!0);case 31:return la("Activity");case 30:return la("ViewTransition");default:return""}}function bh(e){try{var t="",n=null;do t+=G0(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Wu=Object.prototype.hasOwnProperty,ed=ct.unstable_scheduleCallback,hu=ct.unstable_cancelCallback,P0=ct.unstable_shouldYield,Y0=ct.unstable_requestPaint,Xt=ct.unstable_now,Q0=ct.unstable_getCurrentPriorityLevel,lg=ct.unstable_ImmediatePriority,sg=ct.unstable_UserBlockingPriority,Ll=ct.unstable_NormalPriority,X0=ct.unstable_LowPriority,ug=ct.unstable_IdlePriority,Z0=ct.log,K0=ct.unstable_setDisableYieldValue,xo=null,Zt=null;function pa(e){if(typeof Z0=="function"&&K0(e),Zt&&typeof Zt.setStrictMode=="function")try{Zt.setStrictMode(xo,e)}catch{}}var Kt=Math.clz32?Math.clz32:$0,W0=Math.log,J0=Math.LN2;function $0(e){return e>>>=0,e===0?32:31-(W0(e)/J0|0)|0}var Xo=256,Zo=262144,Ko=4194304;function Ia(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ss(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var i=0,r=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var l=a&134217727;return l!==0?(a=l&~r,a!==0?i=Ia(a):(o&=l,o!==0?i=Ia(o):n||(n=l&~e,n!==0&&(i=Ia(n))))):(l=a&~r,l!==0?i=Ia(l):o!==0?i=Ia(o):n||(n=a&~e,n!==0&&(i=Ia(n)))),i===0?0:t!==0&&t!==i&&(t&r)===0&&(r=i&-i,n=t&-t,r>=n||r===32&&(n&4194048)!==0)?t:i}function yo(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function cg(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Kt(n),i=1<<a;t|=e[a],n&=~i}return t}function eb(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function dg(){var e=Ko;return Ko<<=1,(Ko&62914560)===0&&(Ko=4194304),e}function fu(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function wo(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function tb(e,t,n,a,i,r){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(n=o&~n;0<n;){var d=31-Kt(n),c=1<<d;l[d]=0,s[d]=-1;var p=u[d];if(p!==null)for(u[d]=null,d=0;d<p.length;d++){var h=p[d];h!==null&&(h.lane&=-536870913)}n&=~c}a!==0&&pg(e,a,0),r!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=r&~(o&~t))}function pg(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Kt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function hg(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Kt(n),i=1<<a;i&t|e[a]&t&&(e[a]|=t),n&=~i}}function fg(e,t){var n=t&-t;return n=(n&42)!==0?1:td(n),(n&(e.suspendedLanes|t))!==0?0:n}function td(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function nd(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function gg(){var e=Ne.p;return e!==0?e:(e=window.event,e===void 0?32:K1(e.type))}function xh(e,t){var n=Ne.p;try{return Ne.p=e,t()}finally{Ne.p=n}}var $n=Math.random().toString(36).slice(2),bt="__reactFiber$"+$n,jt="__reactProps$"+$n,cr="__reactContainer$"+$n,yh="__reactEvents$"+$n,nb="__reactListeners$"+$n,ab="__reactHandles$"+$n,wh="__reactResources$"+$n,ko="__reactMarker$"+$n,Hl="__reactLoad$"+$n;function us(e){delete e[bt],delete e[jt],delete e[nb],delete e[ab]}function Ya(e){var t;if(t=e[bt])return t;for(var n=e.parentNode;n;){if(t=n[cr]||n[bt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ff(e);e!==null;){if(n=e[bt])return n;e=Ff(e)}return t}e=n,n=e.parentNode}return null}function dr(e){if(e=e[bt]||e[cr]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Fr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(T(33))}function Vi(e){var t=e[wh];return t||(t=e[wh]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function gt(e){e[ko]=!0}function mg(e){e[Hl]=void 0}var vg=new Set,bg={};function si(e,t){Ji(e,t),Ji(e+"Capture",t)}function Ji(e,t){for(bg[e]=t,e=0;e<t.length;e++)vg.add(t[e])}var ib=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),kh={},Sh={};function rb(e){return Wu.call(Sh,e)?!0:Wu.call(kh,e)?!1:ib.test(e)?Sh[e]=!0:(kh[e]=!0,!1)}var ke=!1;function Ch(){var e=ke;return ke=!1,e}function fl(e,t,n){if(rb(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Wo(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Vn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function Gt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function xg(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ob(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,r=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(o){n=""+o,r.call(this,o)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(o){n=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ju(e){if(!e._valueTracker){var t=xg(e)?"checked":"value";e._valueTracker=ob(e,t,""+e[t])}}function yg(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=xg(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var lb=/[\n"\\]/g;function ln(e){return e.replace(lb,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function $u(e,t,n,a,i,r,o,l){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),t!=null?o==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Gt(t)):e.value!==""+Gt(t)&&(e.value=""+Gt(t)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),t!=null?o==="number"&&e.value==t?gu(e,Gt(e.value)):gu(e,Gt(t)):n!=null?gu(e,Gt(n)):a!=null&&e.removeAttribute("value"),i==null&&r!=null&&(e.defaultChecked=!!r),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+Gt(l):e.removeAttribute("name")}function wg(e,t,n,a,i,r,o,l){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){Ju(e);return}n=n!=null?""+Gt(n):"",t=t!=null?""+Gt(t):n,l||t===e.value||(e.value=t),e.defaultValue=t}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=l?e.checked:!!a,e.defaultChecked=!!a,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),Ju(e)}function gu(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function qi(e,t,n,a){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&a&&(e[n].defaultSelected=!0)}else{for(n=""+Gt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function kg(e,t,n){if(t!=null&&(t=""+Gt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Gt(n):""}function Sg(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(T(92));if(Ur(a)){if(1<a.length)throw Error(T(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=Gt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),Ju(e)}function $i(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var sb=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Eh(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||sb.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Cg(e,t,n){if(t!=null&&typeof t!="object")throw Error(T(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",ke=!0);for(var i in t)a=t[i],t.hasOwnProperty(i)&&n[i]!==a&&(Eh(e,i,a),ke=!0)}else for(var r in t)t.hasOwnProperty(r)&&Eh(e,r,t[r])}function ad(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ub=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),cb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function gl(e){return cb.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Dn(){}var ec=null;function id(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ri=null,Ii=null;function Ah(e){var t=dr(e);if(t&&(e=t.stateNode)){var n=e[jt]||null;e:switch(e=t.stateNode,t.type){case"input":if($u(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ln(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var i=a[jt]||null;if(!i)throw Error(T(90));$u(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&yg(a)}break e;case"textarea":kg(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&qi(e,!!n.multiple,t,!1)}}}var mu=!1;function Eg(e,t,n){if(mu)return e(t,n);mu=!0;try{var a=e(t);return a}finally{if(mu=!1,(Ri!==null||Ii!==null)&&(Ss(),Ri&&(t=Ri,e=Ii,Ii=Ri=null,Ah(t),e)))for(t=0;t<e.length;t++)Ah(e[t])}}function no(e,t){var n=e.stateNode;if(n===null)return null;var a=n[jt]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(T(231,t,typeof n));return n}var Qn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),tc=!1;if(Qn)try{Si={},Object.defineProperty(Si,"passive",{get:function(){tc=!0}}),window.addEventListener("test",Si,Si),window.removeEventListener("test",Si,Si)}catch{tc=!1}var Si,ha=null,rd=null,ml=null;function Ag(){if(ml)return ml;var e,t=rd,n=t.length,a,i="value"in ha?ha.value:ha.textContent,r=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(a=1;a<=o&&t[n-a]===i[r-a];a++);return ml=i.slice(e,1<a?1-a:void 0)}function vl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Jo(){return!0}function Nh(){return!1}function Bt(e){function t(n,a,i,r,o){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=r,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(r):r[l]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Jo:Nh,this.isPropagationStopped=Nh,this}return Ve(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Jo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Jo)},persist:function(){},isPersistent:Jo}),t}var Ba={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},cs=Bt(Ba),So=Ve({},Ba,{view:0,detail:0}),db=Bt(So),vu,bu,Rr,ds=Ve({},So,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:od,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Rr&&(Rr&&e.type==="mousemove"?(vu=e.screenX-Rr.screenX,bu=e.screenY-Rr.screenY):bu=vu=0,Rr=e),vu)},movementY:function(e){return"movementY"in e?e.movementY:bu}}),Th=Bt(ds),pb=Ve({},ds,{dataTransfer:0}),hb=Bt(pb),fb=Ve({},So,{relatedTarget:0}),xu=Bt(fb),gb=Ve({},Ba,{animationName:0,elapsedTime:0,pseudoElement:0}),mb=Bt(gb),vb=Ve({},Ba,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),bb=Bt(vb),xb=Ve({},Ba,{data:0}),Mh=Bt(xb),yb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Sb(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=kb[e])?!!t[e]:!1}function od(){return Sb}var Cb=Ve({},So,{key:function(e){if(e.key){var t=yb[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=vl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?wb[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:od,charCode:function(e){return e.type==="keypress"?vl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?vl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Eb=Bt(Cb),Ab=Ve({},ds,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Dh=Bt(Ab),Nb=Ve({},Ba,{submitter:0}),Tb=Bt(Nb),Mb=Ve({},So,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:od}),Db=Bt(Mb),zb=Ve({},Ba,{propertyName:0,elapsedTime:0,pseudoElement:0}),Rb=Bt(zb),Bb=Ve({},ds,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ob=Bt(Bb),_b=Ve({},Ba,{newState:0,oldState:0,source:0}),Lb=Bt(_b),Hb=[9,13,27,32],ld=Qn&&"CompositionEvent"in window,qr=null;Qn&&"documentMode"in document&&(qr=document.documentMode);var Ub=Qn&&"TextEvent"in window&&!qr,Ng=Qn&&(!ld||qr&&8<qr&&11>=qr),zh=" ",Rh=!1;function Tg(e,t){switch(e){case"keyup":return Hb.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Mg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Bi=!1;function Fb(e,t){switch(e){case"compositionend":return Mg(t);case"keypress":return t.which!==32?null:(Rh=!0,zh);case"textInput":return e=t.data,e===zh&&Rh?null:e;default:return null}}function jb(e,t){if(Bi)return e==="compositionend"||!ld&&Tg(e,t)?(e=Ag(),ml=rd=ha=null,Bi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ng&&t.locale!=="ko"?null:t.data;default:return null}}var Vb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Bh(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Vb[e.type]:t==="textarea"}function Dg(e,t,n,a){Ri?Ii?Ii.push(a):Ii=[a]:Ri=a,t=rs(t,"onChange"),0<t.length&&(n=new cs("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Ir=null,ao=null;function qb(e){E1(e,0)}function ps(e){var t=Fr(e);if(yg(t))return e}function Oh(e,t){if(e==="change")return t}var zg=!1;Qn&&(Qn?(el="oninput"in document,el||(yu=document.createElement("div"),yu.setAttribute("oninput","return;"),el=typeof yu.oninput=="function"),$o=el):$o=!1,zg=$o&&(!document.documentMode||9<document.documentMode));var $o,el,yu;function _h(){Ir&&(Ir.detachEvent("onpropertychange",Rg),ao=Ir=null)}function Rg(e){if(e.propertyName==="value"&&ps(ao)){var t=[];Dg(t,ao,e,id(e)),Eg(qb,t)}}function Ib(e,t,n){e==="focusin"?(_h(),Ir=t,ao=n,Ir.attachEvent("onpropertychange",Rg)):e==="focusout"&&_h()}function Gb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ps(ao)}function Pb(e,t){if(e==="click")return ps(t)}function Yb(e,t){if(e==="input"||e==="change")return ps(t)}function Qb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Jt=typeof Object.is=="function"?Object.is:Qb;function io(e,t){if(Jt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!Wu.call(t,i)||!Jt(e[i],t[i]))return!1}return!0}function nc(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Lh(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Hh(e,t){var n=Lh(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Lh(n)}}function Bg(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Bg(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Og(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=nc(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=nc(e.document)}return t}function sd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Xb=Qn&&"documentMode"in document&&11>=document.documentMode,Oi=null,ac=null,Gr=null,ic=!1;function Uh(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ic||Oi==null||Oi!==nc(a)||(a=Oi,"selectionStart"in a&&sd(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Gr&&io(Gr,a)||(Gr=a,a=rs(ac,"onSelect"),0<a.length&&(t=new cs("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=Oi)))}function Va(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var _i={animationend:Va("Animation","AnimationEnd"),animationiteration:Va("Animation","AnimationIteration"),animationstart:Va("Animation","AnimationStart"),transitionrun:Va("Transition","TransitionRun"),transitionstart:Va("Transition","TransitionStart"),transitioncancel:Va("Transition","TransitionCancel"),transitionend:Va("Transition","TransitionEnd")},wu={},_g={};Qn&&(_g=document.createElement("div").style,"AnimationEvent"in window||(delete _i.animationend.animation,delete _i.animationiteration.animation,delete _i.animationstart.animation),"TransitionEvent"in window||delete _i.transitionend.transition);function ui(e){if(wu[e])return wu[e];if(!_i[e])return e;var t=_i[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in _g)return wu[e]=t[n];return e}var Lg=ui("animationend"),Hg=ui("animationiteration"),Ug=ui("animationstart"),Zb=ui("transitionrun"),Kb=ui("transitionstart"),Wb=ui("transitioncancel"),Fg=ui("transitionend"),jg=new Map,rc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");rc.push("scrollEnd");function vn(e,t){jg.set(e,t),si(t,[e])}var Jb=0;function Xn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=mn.identifierPrefix;var n=Jb++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Fh(e){if(e==null||typeof e=="string")return e;var t=null,n=Ki;if(n!==null)for(var a=0;a<n.length;a++){var i=e[n[a]];if(i!=null){if(i==="none")return"none";t=t==null?i:t+(" "+i)}}return t??e.default}function ea(e,t){return e=Fh(e),t=Fh(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Ul=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},an=[],Li=0,ud=0;function hs(){for(var e=Li,t=ud=Li=0;t<e;){var n=an[t];an[t++]=null;var a=an[t];an[t++]=null;var i=an[t];an[t++]=null;var r=an[t];if(an[t++]=null,a!==null&&i!==null){var o=a.pending;o===null?i.next=i:(i.next=o.next,o.next=i),a.pending=i}r!==0&&Vg(n,i,r)}}function fs(e,t,n,a){an[Li++]=e,an[Li++]=t,an[Li++]=n,an[Li++]=a,ud|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function cd(e,t,n,a){return fs(e,t,n,a),Fl(e)}function ci(e,t){return fs(e,null,null,t),Fl(e)}function Vg(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var i=!1,r=e.return;r!==null;)r.childLanes|=n,a=r.alternate,a!==null&&(a.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(i=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,i&&t!==null&&(i=31-Kt(n),e=r.hiddenUpdates,a=e[i],a===null?e[i]=[t]:a.push(t),t.lane=n|536870912),r):null}function Fl(e){if(50<eo)throw eo=0,Nl=null,Error(T(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Hi={};function $b(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ht(e,t,n,a){return new $b(e,t,n,a)}function dd(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Pn(e,t){var n=e.alternate;return n===null?(n=Ht(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function qg(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function bl(e,t,n,a,i,r){var o=0;if(a=e,typeof a=="function")dd(a)&&(o=1);else if(typeof a=="string")o=Ey(e,n,Bn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Yu:return e=Ht(31,n,t,i),e.elementType=Yu,e.lanes=r,e;case Di:return Za(n.children,i,r,t);case rg:o=8,i|=24;break;case Iu:return e=Ht(12,n,t,i|2),e.elementType=Iu,e.lanes=r,e;case Gu:return e=Ht(13,n,t,i),e.elementType=Gu,e.lanes=r,e;case Pu:return e=Ht(19,n,t,i),e.elementType=Pu,e.lanes=r,e;case j0:case Qu:return e=i|32,e=Ht(30,n,t,e),e.elementType=Qu,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Mn:o=10;break e;case og:o=9;break e;case Jc:o=11;break e;case $c:o=14;break e;case ua:o=16,a=null;break e}o=29,n=Error(T(130,e===null?"null":typeof e,"")),a=null}return t=Ht(o,n,t,i),t.elementType=e,t.type=a,t.lanes=r,t}function Za(e,t,n,a){return e=Ht(7,e,a,t),e.lanes=n,e}function ku(e,t,n){return e=Ht(6,e,null,t),e.lanes=n,e}function Ig(e){var t=Ht(18,null,null,0);return t.stateNode=e,t}function Su(e,t,n){return t=Ht(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var jh=new WeakMap;function sn(e,t){if(typeof e=="object"&&e!==null){var n=jh.get(e);return n!==void 0?n:(t={value:e,source:t,stack:bh(t)},jh.set(e,t),t)}return{value:e,source:t,stack:bh(t)}}var Ui=[],Fi=0,jl=null,ro=0,rn=[],on=0,Ta=null,zn=1,Rn="";function In(e,t){Ui[Fi++]=ro,Ui[Fi++]=jl,jl=e,ro=t}function Gg(e,t,n){rn[on++]=zn,rn[on++]=Rn,rn[on++]=Ta,Ta=e;var a=zn;e=Rn;var i=32-Kt(a)-1;a&=~(1<<i),n+=1;var r=32-Kt(t)+i;if(30<r){var o=i-i%5;r=(a&(1<<o)-1).toString(32),a>>=o,i-=o,zn=1<<32-Kt(t)+i|n<<i|a,Rn=r+e}else zn=1<<r|n<<i|a,Rn=e}function gs(e){e.return!==null&&(In(e,1),Gg(e,1,0))}function pd(e){for(;e===jl;)jl=Ui[--Fi],Ui[Fi]=null,ro=Ui[--Fi],Ui[Fi]=null;for(;e===Ta;)Ta=rn[--on],rn[on]=null,Rn=rn[--on],rn[on]=null,zn=rn[--on],rn[on]=null}function Pg(e,t){rn[on++]=zn,rn[on++]=Rn,rn[on++]=Ta,zn=t.id,Rn=t.overflow,Ta=e}var mt=null,Pe=null,fe=!1,xa=null,un=!1,oc=Error(T(519));function Ma(e){var t=Error(T(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw oo(sn(t,e)),oc}function Vh(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[bt]=e,t[jt]=a,n){case"dialog":ve("cancel",t),ve("close",t);break;case"iframe":case"object":case"embed":ve("load",t);break;case"video":case"audio":for(n=0;n<co.length;n++)ve(co[n],t);break;case"source":ve("error",t);break;case"img":case"image":case"link":ve("error",t),ve("load",t);break;case"details":ve("toggle",t);break;case"input":ve("invalid",t),wg(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":ve("invalid",t);break;case"textarea":ve("invalid",t),Sg(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||N1(t.textContent,n)?(a.popover!=null&&(ve("beforetoggle",t),ve("toggle",t)),a.onScroll!=null&&ve("scroll",t),a.onScrollEnd!=null&&ve("scrollend",t),a.onClick!=null&&(t.onclick=Dn),t=!0):t=!1,t||Ma(e,!0)}function Vl(e){for(mt=e.return;mt;)switch(mt.tag){case 5:case 31:case 13:un=!1;return;case 27:case 3:un=!0;return;default:mt=mt.return}}function Ci(e){if(e!==mt)return!1;if(!fe)return Vl(e),fe=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Gc(e.type,e.memoizedProps)),n=!n),n&&Pe&&Ma(e),Vl(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(317));Pe=Uf(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(317));Pe=Uf(e)}else t===27?(t=Pe,Oa(e.type)?(e=Xc,Xc=null,Pe=e):Pe=t):Pe=mt?cn(e.stateNode.nextSibling):null;return!0}function $a(){Pe=mt=null,fe=!1}function Cu(){var e=xa;return e!==null&&(_t===null?_t=e:_t.push.apply(_t,e),xa=null),e}function oo(e){xa===null?xa=[e]:xa.push(e)}var lc=Ln(null),di=null,Gn=null;function fa(e,t,n){Ye(lc,t._currentValue),t._currentValue=n}function Yn(e){e._currentValue=lc.current,yt(lc)}function xl(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function sc(e,t,n,a){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var r=i.dependencies;if(r!==null){var o=i.child;r=r.firstContext;e:for(;r!==null;){var l=r;r=i;for(var s=0;s<t.length;s++)if(l.context===t[s]){r.lanes|=n,l=r.alternate,l!==null&&(l.lanes|=n),xl(r.return,n,e),a||(o=null);break e}r=l.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(T(341));o.lanes|=n,r=o.alternate,r!==null&&(r.lanes|=n),xl(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),xl(i.return,n,e),o=i.child,o=o!==null?o.sibling:null):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function ei(e,t,n,a){e=null;for(var i=t,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(T(387));if(o=o.memoizedProps,o!==null){var l=i.type;Jt(i.pendingProps.value,o.value)||(e!==null?e.push(l):e=[l])}}else if(i===Bl.current){if(o=i.alternate,o===null)throw Error(T(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(lr):e=[lr])}i=i.return}return e!==null&&sc(t,e,n,a),t.flags|=262144,e!==null}function ql(e){for(e=e.firstContext;e!==null;){if(!Jt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ti(e){di=e,Gn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function xt(e){return Yg(di,e)}function tl(e,t){return di===null&&ti(e),Yg(e,t)}function Yg(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Gn===null){if(e===null)throw Error(T(308));Gn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Gn=Gn.next=t;return n}var ex=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},tx=ct.unstable_scheduleCallback,nx=ct.unstable_NormalPriority,rt={$$typeof:Mn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function hd(){return{controller:new ex,data:new Map,refCount:0}}function Co(e){e.refCount--,e.refCount===0&&tx(nx,function(){e.controller.abort()})}function qh(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var jr=null;function ax(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Pr=null,uc=0,ni=0,Gi=null;function ix(e,t){if(Pr===null){var n=Pr=[];uc=0,ni=Vd(),Gi={status:"pending",value:void 0,then:function(a){n.push(a)}}}return uc++,t.then(Ih,Ih),t}function Ih(){if(--uc===0&&(jr=null,Pr!==null)){Gi!==null&&(Gi.status="fulfilled");var e=Pr;Pr=null,ni=0,Gi=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function rx(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var i=0;i<n.length;i++)(0,n[i])(t)},function(i){for(a.status="rejected",a.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var Gh=ue.S;ue.S=function(e,t){if(c1=Xt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&ix(e,t),jr!==null)for(var n=ir;n!==null;)qh(n,jr),n=n.next;if(n=e.types,n!==null){for(var a=ir;a!==null;)qh(a,n),a=a.next;if(ni!==0){a=jr,a===null&&(a=jr=[]);for(var i=0;i<n.length;i++){var r=n[i];a.indexOf(r)===-1&&a.push(r)}}}Gh!==null&&Gh(e,t)};var Ka=Ln(null);function fd(){var e=Ka.current;return e!==null?e:je.pooledCache}function yl(e,t){t===null?Ye(Ka,Ka.current):Ye(Ka,t.pool)}function Qg(){var e=fd();return e===null?null:{parent:rt._currentValue,pool:e}}var pr=Error(T(460)),gd=Error(T(474)),ms=Error(T(542)),Il={then:function(){}};function Ph(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Xg(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Dn,Dn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Qh(e),e===void 0&&!("reason"in t)?Error(T(600)):e;default:if(typeof t.status=="string")t.then(Dn,Dn);else{if(e=je,e!==null&&100<e.shellSuspendCounter)throw Error(T(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=a}},function(a){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Qh(e),e}throw Wa=t,pr}}function Ga(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Wa=n,pr):n}}var Wa=null;function Yh(){if(Wa===null)throw Error(T(459));var e=Wa;return Wa=null,e}function Qh(e){if(e===pr||e===ms)throw Error(T(483))}var Pi=null,lo=0;function nl(e){var t=lo;return lo+=1,Pi===null&&(Pi=[]),Xg(Pi,e,t)}function oa(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function al(e,t){throw t.$$typeof===F0?Error(T(525)):(e=Object.prototype.toString.call(t),Error(T(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Zg(e){function t(m,f){if(e){var g=m.deletions;g===null?(m.deletions=[f],m.flags|=16):g.push(f)}}function n(m,f){if(!e)return null;for(;f!==null;)t(m,f),f=f.sibling;return null}function a(m){for(var f=new Map;m!==null;)m.key===null?f.set(m.index,m):f.set(m.key,m),m=m.sibling;return f}function i(m,f){return m=Pn(m,f),m.index=0,m.sibling=null,m}function r(m,f,g){return m.index=g,e?(g=m.alternate,g!==null?(g=g.index,g<f?(m.flags|=2,f):g):(m.flags|=134217730,f)):(m.flags|=1048576,f)}function o(m){return e&&m.alternate===null&&(m.flags|=134217730),m}function l(m,f,g,b){return f===null||f.tag!==6?(f=ku(g,m.mode,b),f.return=m,f):(f=i(f,g),f.return=m,f)}function s(m,f,g,b){var w=g.type;return w===Di?(m=d(m,f,g.props.children,b,g.key),oa(m,g),m):f!==null&&(f.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===ua&&Ga(w)===f.type)?(f=i(f,g.props),oa(f,g),f.return=m,f):(f=bl(g.type,g.key,g.props,null,m.mode,b),oa(f,g),f.return=m,f)}function u(m,f,g,b){return f===null||f.tag!==4||f.stateNode.containerInfo!==g.containerInfo||f.stateNode.implementation!==g.implementation?(f=Su(g,m.mode,b),f.return=m,f):(f=i(f,g.children||[]),f.return=m,f)}function d(m,f,g,b,w){return f===null||f.tag!==7?(f=Za(g,m.mode,b,w),f.return=m,f):(f=i(f,g),f.return=m,f)}function c(m,f,g){if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return f=ku(""+f,m.mode,g),f.return=m,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Qo:return g=bl(f.type,f.key,f.props,null,m.mode,g),oa(g,f),g.return=m,g;case Hr:return f=Su(f,m.mode,g),f.return=m,f;case ua:return f=Ga(f),c(m,f,g)}if(Ur(f)||zr(f))return f=Za(f,m.mode,g,null),f.return=m,f;if(typeof f.then=="function")return c(m,nl(f),g);if(f.$$typeof===Mn)return c(m,tl(m,f),g);al(m,f)}return null}function p(m,f,g,b){var w=f!==null?f.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return w!==null?null:l(m,f,""+g,b);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Qo:return g.key===w?s(m,f,g,b):null;case Hr:return g.key===w?u(m,f,g,b):null;case ua:return g=Ga(g),p(m,f,g,b)}if(Ur(g)||zr(g))return w!==null?null:d(m,f,g,b,null);if(typeof g.then=="function")return p(m,f,nl(g),b);if(g.$$typeof===Mn)return p(m,f,tl(m,g),b);al(m,g)}return null}function h(m,f,g,b,w){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return m=m.get(g)||null,l(f,m,""+b,w);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Qo:return m=m.get(b.key===null?g:b.key)||null,s(f,m,b,w);case Hr:return m=m.get(b.key===null?g:b.key)||null,u(f,m,b,w);case ua:return b=Ga(b),h(m,f,g,b,w)}if(Ur(b)||zr(b))return m=m.get(g)||null,d(f,m,b,w,null);if(typeof b.then=="function")return h(m,f,g,nl(b),w);if(b.$$typeof===Mn)return h(m,f,g,tl(f,b),w);al(f,b)}return null}function y(m,f,g,b){for(var w=null,M=null,D=f,z=f=0,q=null;D!==null&&z<g.length;z++){D.index>z?(q=D,D=null):q=D.sibling;var j=p(m,D,g[z],b);if(j===null){D===null&&(D=q);break}e&&D&&j.alternate===null&&t(m,D),f=r(j,f,z),M===null?w=j:M.sibling=j,M=j,D=q}if(z===g.length)return n(m,D),fe&&In(m,z),w;if(D===null){for(;z<g.length;z++)D=c(m,g[z],b),D!==null&&(f=r(D,f,z),M===null?w=D:M.sibling=D,M=D);return fe&&In(m,z),w}for(D=a(D);z<g.length;z++)q=h(D,m,z,g[z],b),q!==null&&(e&&(j=q.alternate,j!==null&&D.delete(j.key===null?z:j.key)),f=r(q,f,z),M===null?w=q:M.sibling=q,M=q);return e&&D.forEach(function(Z){return t(m,Z)}),fe&&In(m,z),w}function x(m,f,g,b){if(g==null)throw Error(T(151));for(var w=null,M=null,D=f,z=f=0,q=null,j=g.next();D!==null&&!j.done;z++,j=g.next()){D.index>z?(q=D,D=null):q=D.sibling;var Z=p(m,D,j.value,b);if(Z===null){D===null&&(D=q);break}e&&D&&Z.alternate===null&&t(m,D),f=r(Z,f,z),M===null?w=Z:M.sibling=Z,M=Z,D=q}if(j.done)return n(m,D),fe&&In(m,z),w;if(D===null){for(;!j.done;z++,j=g.next())j=c(m,j.value,b),j!==null&&(f=r(j,f,z),M===null?w=j:M.sibling=j,M=j);return fe&&In(m,z),w}for(D=a(D);!j.done;z++,j=g.next())j=h(D,m,z,j.value,b),j!==null&&(e&&(q=j.alternate,q!==null&&D.delete(q.key===null?z:q.key)),f=r(j,f,z),M===null?w=j:M.sibling=j,M=j);return e&&D.forEach(function(F){return t(m,F)}),fe&&In(m,z),w}function C(m,f,g,b){if(typeof g=="object"&&g!==null&&g.type===Di&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Qo:e:{for(var w=g.key;f!==null;){if(f.key===w){if(w=g.type,w===Di){if(f.tag===7){n(m,f.sibling),b=i(f,g.props.children),oa(b,g),b.return=m,m=b;break e}}else if(f.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===ua&&Ga(w)===f.type){n(m,f.sibling),b=i(f,g.props),oa(b,g),b.return=m,m=b;break e}n(m,f);break}else t(m,f);f=f.sibling}g.type===Di?(b=Za(g.props.children,m.mode,b,g.key),oa(b,g),b.return=m,m=b):(b=bl(g.type,g.key,g.props,null,m.mode,b),oa(b,g),b.return=m,m=b)}return o(m);case Hr:e:{for(w=g.key;f!==null;){if(f.key===w)if(f.tag===4&&f.stateNode.containerInfo===g.containerInfo&&f.stateNode.implementation===g.implementation){n(m,f.sibling),b=i(f,g.children||[]),b.return=m,m=b;break e}else{n(m,f);break}else t(m,f);f=f.sibling}b=Su(g,m.mode,b),b.return=m,m=b}return o(m);case ua:return g=Ga(g),C(m,f,g,b)}if(Ur(g))return y(m,f,g,b);if(zr(g)){if(w=zr(g),typeof w!="function")throw Error(T(150));return g=w.call(g),x(m,f,g,b)}if(typeof g.then=="function")return C(m,f,nl(g),b);if(g.$$typeof===Mn)return C(m,f,tl(m,g),b);al(m,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,f!==null&&f.tag===6?(n(m,f.sibling),b=i(f,g),b.return=m,m=b):(n(m,f),b=ku(g,m.mode,b),b.return=m,m=b),o(m)):n(m,f)}return function(m,f,g,b){try{lo=0;var w=C(m,f,g,b);return Pi=null,w}catch(D){if(D===pr||D===ms)throw D;var M=Ht(29,D,null,m.mode);return M.lanes=b,M.return=m,M}finally{}}}var ai=Zg(!0),Kg=Zg(!1),ca=!1;function md(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function cc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ya(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wa(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Ae&2)!==0){var i=a.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),a.pending=t,t=Fl(e),Vg(e,null,n),t}return fs(e,a,t,n),Fl(e)}function Yr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,hg(e,n)}}function Eu(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?i=r=o:r=r.next=o,n=n.next}while(n!==null);r===null?i=r=t:r=r.next=t}else i=r=t;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var dc=!1;function Qr(){if(dc){var e=Gi;if(e!==null)throw e}}function Xr(e,t,n,a){dc=!1;var i=e.updateQueue;ca=!1;var r=i.firstBaseUpdate,o=i.lastBaseUpdate,l=i.shared.pending;if(l!==null){i.shared.pending=null;var s=l,u=s.next;s.next=null,o===null?r=u:o.next=u,o=s;var d=e.alternate;d!==null&&(d=d.updateQueue,l=d.lastBaseUpdate,l!==o&&(l===null?d.firstBaseUpdate=u:l.next=u,d.lastBaseUpdate=s))}if(r!==null){var c=i.baseState;o=0,d=u=s=null,l=r;do{var p=l.lane&-536870913,h=p!==l.lane;if(h?(xe&p)===p:(a&p)===p){p!==0&&p===ni&&(dc=!0),d!==null&&(d=d.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var y=e,x=l;p=t;var C=n;switch(x.tag){case 1:if(y=x.payload,typeof y=="function"){c=y.call(C,c,p);break e}c=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=x.payload,p=typeof y=="function"?y.call(C,c,p):y,p==null)break e;c=Ve({},c,p);break e;case 2:ca=!0}}p=l.callback,p!==null&&(e.flags|=64,h&&(e.flags|=8192),h=i.callbacks,h===null?i.callbacks=[p]:h.push(p))}else h={lane:p,tag:l.tag,payload:l.payload,callback:l.callback,next:null},d===null?(u=d=h,s=c):d=d.next=h,o|=p;if(l=l.next,l===null){if(l=i.shared.pending,l===null)break;h=l,l=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);d===null&&(s=c),i.baseState=s,i.firstBaseUpdate=u,i.lastBaseUpdate=d,r===null&&(i.shared.lanes=0),Ra|=o,e.lanes=o,e.memoizedState=c}}function Wg(e,t){if(typeof e!="function")throw Error(T(191,e));e.call(t)}function Jg(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Wg(n[e],t)}var Da=Ln(null),Gl=Ln(0);function Xh(e,t){e=Jn,Ye(Gl,e),Ye(Da,t),Jn=e|t.baseLanes}function pc(){Ye(Gl,Jn),Ye(Da,Da.current)}function vd(){Jn=Gl.current,yt(Da),yt(Gl)}var St=Ln(null),At=null;function ka(e){var t=e.alternate;Ye(wt,wt.current&1),Ye(St,e),At===null&&(t===null||Da.current!==null||t.memoizedState!==null)&&(At=e)}function hc(e){Ye(wt,wt.current),Ye(St,e),At===null&&(At=e)}function $g(e){e.tag===22?(Ye(wt,wt.current),Ye(St,e),At===null&&(At=e)):Sa()}function Sa(){Ye(wt,wt.current),Ye(St,St.current)}function Pt(e){yt(St),At===e&&(At=null),yt(wt)}var wt=Ln(0);function so(e,t){Ye(St,St.current),Ye(wt,t)}function bd(e){yt(wt),yt(St),At===e&&(At=null)}function Pl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Qc(n)||Pd(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Zn=0,pe=null,Le=null,it=null,Yl=!1,Yi=!1,ii=!1,Ql=0,uo=0,Qi=null,ox=0;function $e(){throw Error(T(321))}function xd(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Jt(e[n],t[n]))return!1;return!0}function yd(e,t,n,a,i,r){return Zn=r,pe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ue.H=e===null||e.memoizedState===null?Dm:zm,ii=!1,r=n(a,i),ii=!1,Yi&&(r=tm(t,n,a,i)),em(e),r}function em(e){ue.H=Xl;var t=Le!==null&&Le.next!==null;if(Zn=0,it=Le=pe=null,Yl=!1,uo=0,Qi=null,t)throw Error(T(300));e===null||ot||(e=e.dependencies,e!==null&&ql(e)&&(ot=!0))}function tm(e,t,n,a){pe=e;var i=0;do{if(Yi&&(Qi=null),uo=0,Yi=!1,25<=i)throw Error(T(301));if(i+=1,it=Le=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}ue.H=fx,r=t(n,a)}while(Yi);return r}function lx(){var e=ue.H,t=e.useState()[0];return t=typeof t.then=="function"?Eo(t):t,e=e.useState()[0],(Le!==null?Le.memoizedState:null)!==e&&(pe.flags|=1024),t}function wd(){var e=Ql!==0;return Ql=0,e}function kd(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Sd(e){if(Yl){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Yl=!1}Zn=0,it=Le=pe=null,Yi=!1,uo=Ql=0,Qi=null}function Rt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return it===null?pe.memoizedState=it=e:it=it.next=e,it}function nt(){if(Le===null){var e=pe.alternate;e=e!==null?e.memoizedState:null}else e=Le.next;var t=it===null?pe.memoizedState:it.next;if(t!==null)it=t,Le=e;else{if(e===null)throw pe.alternate===null?Error(T(467)):Error(T(310));Le=e,e={memoizedState:Le.memoizedState,baseState:Le.baseState,baseQueue:Le.baseQueue,queue:Le.queue,next:null},it===null?pe.memoizedState=it=e:it=it.next=e}return it}function vs(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Eo(e){var t=uo;return uo+=1,Qi===null&&(Qi=[]),e=Xg(Qi,e,t),t=pe,(it===null?t.memoizedState:it.next)===null&&(t=t.alternate,ue.H=t===null||t.memoizedState===null?Dm:zm),e}function bs(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Eo(e);if(e.$$typeof===q0)return;if(e.$$typeof===Mn)return xt(e)}throw Error(T(438,String(e)))}function Cd(e){var t=null,n=pe.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=pe.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=vs(),pe.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=V0;return t.index++,n}function Kn(e,t){return typeof t=="function"?t(e):t}function wl(e){var t=nt();return Ed(t,Le,e)}function Ed(e,t,n){var a=e.queue;if(a===null)throw Error(T(311));a.lastRenderedReducer=n;var i=e.baseQueue,r=a.pending;if(r!==null){if(i!==null){var o=i.next;i.next=r.next,r.next=o}t.baseQueue=i=r,a.pending=null}if(r=e.baseState,i===null)e.memoizedState=r;else{t=i.next;var l=o=null,s=null,u=t,d=!1;do{var c=u.lane&-536870913;if(c!==u.lane?(xe&c)===c:(Zn&c)===c){var p=u.revertLane;if(p===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),c===ni&&(d=!0);else if((Zn&p)===p){u=u.next,p===ni&&(d=!0);continue}else c={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=c,o=r):s=s.next=c,pe.lanes|=p,Ra|=p;c=u.action,ii&&n(r,c),r=u.hasEagerState?u.eagerState:n(r,c)}else p={lane:c,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(l=s=p,o=r):s=s.next=p,pe.lanes|=c,Ra|=c;u=u.next}while(u!==null&&u!==t);if(s===null?o=r:s.next=l,!Jt(r,e.memoizedState)&&(ot=!0,d&&(n=Gi,n!==null)))throw n;e.memoizedState=r,e.baseState=o,e.baseQueue=s,a.lastRenderedState=r}return i===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Au(e){var t=nt(),n=t.queue;if(n===null)throw Error(T(311));n.lastRenderedReducer=e;var a=n.dispatch,i=n.pending,r=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do r=e(r,o.action),o=o.next;while(o!==i);Jt(r,t.memoizedState)||(ot=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),n.lastRenderedState=r}return[r,a]}function nm(e,t,n){var a=pe,i=nt(),r=fe;if(r){if(n===void 0)throw Error(T(407));n=n()}else n=t();var o=!Jt((Le||i).memoizedState,n);if(o&&(i.memoizedState=n,ot=!0),i=i.queue,Ad(rm.bind(null,a,i,e),[e]),e=i.getSnapshot!==t||o||it!==null&&(it.memoizedState.tag&1)!==0,er(e?9:8,{destroy:void 0},im.bind(null,a,i,n,t),null),e){if(a.flags|=2048,je===null)throw Error(T(349));r||(Zn&127)!==0||am(a,t,n)}return n}function am(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=pe.updateQueue,t===null?(t=vs(),pe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function im(e,t,n,a){t.value=n,t.getSnapshot=a,om(t)&&lm(e)}function rm(e,t,n){return n(function(){om(t)&&lm(e)})}function om(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Jt(e,n)}catch{return!0}}function lm(e){var t=ci(e,2);t!==null&&Ut(t,e,2)}function fc(e){var t=Rt();if(typeof e=="function"){var n=e;if(e=n(),ii){pa(!0);try{n()}finally{pa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kn,lastRenderedState:e},t}function sm(e,t,n,a){return e.baseState=n,Ed(e,Le,typeof a=="function"?a:Kn)}function sx(e,t,n,a,i){if(ys(e))throw Error(T(485));if(e=t.action,e!==null){var r={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){r.listeners.push(o)}};ue.T!==null?n(!0):r.isTransition=!1,a(r),n=t.pending,n===null?(r.next=t.pending=r,um(t,r)):(r.next=n.next,t.pending=n.next=r)}}function um(e,t){var n=t.action,a=t.payload,i=e.state;if(t.isTransition){var r=ue.T,o={};o.types=r!==null?r.types:null,ue.T=o;try{var l=n(i,a),s=ue.S;s!==null&&s(o,l),Zh(e,t,l)}catch(u){gc(e,t,u)}finally{r!==null&&o.types!==null&&(r.types=o.types),ue.T=r}}else try{r=n(i,a),Zh(e,t,r)}catch(u){gc(e,t,u)}}function Zh(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){Kh(e,t,a)},function(a){return gc(e,t,a)}):Kh(e,t,n)}function Kh(e,t,n){t.status="fulfilled",t.value=n,cm(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,um(e,n)))}function gc(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,cm(t),t=t.next;while(t!==a)}e.action=null}function cm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function dm(e,t){return t}function Wh(e,t){if(fe){var n=je.formState;if(n!==null){e:{var a=pe;if(fe){if(Pe){t:{for(var i=Pe,r=un;i.nodeType!==8;){if(!r){i=null;break t}if(i=cn(i.nextSibling),i===null){i=null;break t}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){Pe=cn(i.nextSibling),a=i.data==="F!";break e}}Ma(a)}a=!1}a&&(t=n[0])}}return n=Rt(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:dm,lastRenderedState:t},n.queue=a,n=Nm.bind(null,pe,a),a.dispatch=n,a=fc(!1),r=Dd.bind(null,pe,!1,a.queue),a=Rt(),i={state:t,dispatch:null,action:e,pending:null},a.queue=i,n=sx.bind(null,pe,i,r,n),i.dispatch=n,a.memoizedState=e,[t,n,!1]}function Jh(e){var t=nt();return pm(t,Le,e)}function pm(e,t,n){if(t=Ed(e,t,dm)[0],e=wl(Kn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Eo(t)}catch(o){throw o===pr?ms:o}else a=t;t=nt();var i=t.queue,r=i.dispatch;return n!==t.memoizedState&&(pe.flags|=2048,er(9,{destroy:void 0},ux.bind(null,i,n),null)),[a,r,e]}function ux(e,t){e.action=t}function $h(e){var t=nt(),n=Le;if(n!==null)return pm(t,n,e);nt(),t=t.memoizedState,n=nt();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function er(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=pe.updateQueue,t===null&&(t=vs(),pe.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function hm(){return nt().memoizedState}function kl(e,t,n,a){var i=Rt();pe.flags|=e,i.memoizedState=er(1|t,{destroy:void 0},n,a===void 0?null:a)}function xs(e,t,n,a){var i=nt();a=a===void 0?null:a;var r=i.memoizedState.inst;Le!==null&&a!==null&&xd(a,Le.memoizedState.deps)?i.memoizedState=er(t,r,n,a):(pe.flags|=e,i.memoizedState=er(1|t,r,n,a))}function ef(e,t){kl(8390656,8,e,t)}function Ad(e,t){xs(2048,8,e,t)}function cx(e){pe.flags|=4;var t=pe.updateQueue;if(t===null)t=vs(),pe.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function fm(e){var t=nt().memoizedState;return cx({ref:t,nextImpl:e}),function(){if((Ae&2)!==0)throw Error(T(440));return t.impl.apply(void 0,arguments)}}function gm(e,t){return xs(4,2,e,t)}function mm(e,t){return xs(4,4,e,t)}function vm(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function bm(e,t,n){n=n!=null?n.concat([e]):null,xs(4,4,vm.bind(null,t,e),n)}function Nd(){}function xm(e,t){var n=nt();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&xd(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function ym(e,t){var n=nt();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&xd(t,a[1]))return a[0];if(a=e(),ii){pa(!0);try{e()}finally{pa(!1)}}return n.memoizedState=[a,t],a}function Td(e,t,n){return n===void 0||(Zn&1073741824)!==0&&(xe&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=p1(),pe.lanes|=e,Ra|=e,n)}function wm(e,t,n,a){return Jt(n,t)?n:Da.current!==null?(e=Td(e,n,a),Jt(e,t)||(ot=!0),e):(Zn&106)===0||(Zn&1073741824)!==0&&(xe&261930)===0?(ot=!0,e.memoizedState=n):(e=p1(),pe.lanes|=e,Ra|=e,t)}function km(e,t,n,a,i){var r=Ne.p;Ne.p=r!==0&&8>r?r:8;var o=ue.T,l={};l.types=o!==null?o.types:null,ue.T=l,Dd(e,!1,t,n);try{var s=i(),u=ue.S;if(u!==null&&u(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=rx(s,a);Zr(e,t,d,Wt(e))}else Zr(e,t,a,Wt(e))}catch(c){Zr(e,t,{then:function(){},status:"rejected",reason:c},Wt())}finally{Ne.p=r,o!==null&&l.types!==null&&(o.types=l.types),ue.T=o}}function dx(){}function mc(e,t,n,a){if(e.tag!==5)throw Error(T(476));var i=Sm(e).queue;km(e,i,t,Xa,n===null?dx:function(){return Cm(e),n(a)})}function Sm(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Xa,baseState:Xa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kn,lastRenderedState:Xa},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Cm(e){var t=Sm(e);t.next===null&&(t=e.alternate.memoizedState),Zr(e,t.next.queue,{},Wt())}function Md(){return xt(lr)}function Em(){return nt().memoizedState}function Am(){return nt().memoizedState}function px(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Wt();e=ya(n);var a=wa(t,e,n);a!==null&&(Ut(a,t,n),Yr(a,t,n)),t={cache:hd()},e.payload=t;return}t=t.return}}function hx(e,t,n){var a=Wt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ys(e)?Tm(t,n):(n=cd(e,t,n,a),n!==null&&(Ut(n,e,a),Mm(n,t,a)))}function Nm(e,t,n){var a=Wt();Zr(e,t,n,a)}function Zr(e,t,n,a){var i={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(ys(e))Tm(t,i);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var o=t.lastRenderedState,l=r(o,n);if(i.hasEagerState=!0,i.eagerState=l,Jt(l,o))return fs(e,t,i,0),je===null&&hs(),!1}catch{}finally{}if(n=cd(e,t,i,a),n!==null)return Ut(n,e,a),Mm(n,t,a),!0}return!1}function Dd(e,t,n,a){if(a={lane:2,revertLane:Vd(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ys(e)){if(t)throw Error(T(479))}else t=cd(e,n,a,2),t!==null&&Ut(t,e,2)}function ys(e){var t=e.alternate;return e===pe||t!==null&&t===pe}function Tm(e,t){Yi=Yl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Mm(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,hg(e,n)}}var Xl={readContext:xt,use:bs,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useLayoutEffect:$e,useInsertionEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useSyncExternalStore:$e,useId:$e,useHostTransitionStatus:$e,useFormState:$e,useActionState:$e,useOptimistic:$e,useMemoCache:$e,useCacheRefresh:$e,useEffectEvent:$e},Dm={readContext:xt,use:bs,useCallback:function(e,t){return Rt().memoizedState=[e,t===void 0?null:t],e},useContext:xt,useEffect:ef,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,kl(4194308,4,vm.bind(null,t,e),n)},useLayoutEffect:function(e,t){return kl(4194308,4,e,t)},useInsertionEffect:function(e,t){kl(4,2,e,t)},useMemo:function(e,t){var n=Rt();t=t===void 0?null:t;var a=e();if(ii){pa(!0);try{e()}finally{pa(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=Rt();if(n!==void 0){var i=n(t);if(ii){pa(!0);try{n(t)}finally{pa(!1)}}}else i=t;return a.memoizedState=a.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},a.queue=e,e=e.dispatch=hx.bind(null,pe,e),[a.memoizedState,e]},useRef:function(e){var t=Rt();return e={current:e},t.memoizedState=e},useState:function(e){e=fc(e);var t=e.queue,n=Nm.bind(null,pe,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Nd,useDeferredValue:function(e,t){var n=Rt();return Td(n,e,t)},useTransition:function(){var e=fc(!1);return e=km.bind(null,pe,e.queue,!0,!1),Rt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=pe,i=Rt();if(fe){if(n===void 0)throw Error(T(407));n=n()}else{if(n=t(),je===null)throw Error(T(349));(xe&127)!==0||am(a,t,n)}i.memoizedState=n;var r={value:n,getSnapshot:t};return i.queue=r,ef(rm.bind(null,a,r,e),[e]),a.flags|=2048,er(9,{destroy:void 0},im.bind(null,a,r,n,t),null),n},useId:function(){var e=Rt(),t=je.identifierPrefix;if(fe){var n=Rn,a=zn;n=(a&~(1<<32-Kt(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Ql++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=ox++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Md,useFormState:Wh,useActionState:Wh,useOptimistic:function(e){var t=Rt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Dd.bind(null,pe,!0,n),n.dispatch=t,[e,t]},useMemoCache:Cd,useCacheRefresh:function(){return Rt().memoizedState=px.bind(null,pe)},useEffectEvent:function(e){var t=Rt(),n={impl:e};return t.memoizedState=n,function(){if((Ae&2)!==0)throw Error(T(440));return n.impl.apply(void 0,arguments)}}},zm={readContext:xt,use:bs,useCallback:xm,useContext:xt,useEffect:Ad,useImperativeHandle:bm,useInsertionEffect:gm,useLayoutEffect:mm,useMemo:ym,useReducer:wl,useRef:hm,useState:function(){return wl(Kn)},useDebugValue:Nd,useDeferredValue:function(e,t){var n=nt();return wm(n,Le.memoizedState,e,t)},useTransition:function(){var e=wl(Kn)[0],t=nt().memoizedState;return[typeof e=="boolean"?e:Eo(e),t]},useSyncExternalStore:nm,useId:Em,useHostTransitionStatus:Md,useFormState:Jh,useActionState:Jh,useOptimistic:function(e,t){var n=nt();return sm(n,Le,e,t)},useMemoCache:Cd,useCacheRefresh:Am,useEffectEvent:fm},fx={readContext:xt,use:bs,useCallback:xm,useContext:xt,useEffect:Ad,useImperativeHandle:bm,useInsertionEffect:gm,useLayoutEffect:mm,useMemo:ym,useReducer:Au,useRef:hm,useState:function(){return Au(Kn)},useDebugValue:Nd,useDeferredValue:function(e,t){var n=nt();return Le===null?Td(n,e,t):wm(n,Le.memoizedState,e,t)},useTransition:function(){var e=Au(Kn)[0],t=nt().memoizedState;return[typeof e=="boolean"?e:Eo(e),t]},useSyncExternalStore:nm,useId:Em,useHostTransitionStatus:Md,useFormState:$h,useActionState:$h,useOptimistic:function(e,t){var n=nt();return Le!==null?sm(n,Le,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Cd,useCacheRefresh:Am,useEffectEvent:fm};function Nu(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:Ve({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var vc={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Wt(),i=ya(a);i.payload=t,n!=null&&(i.callback=n),t=wa(e,i,a),t!==null&&(Ut(t,e,a),Yr(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Wt(),i=ya(a);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=wa(e,i,a),t!==null&&(Ut(t,e,a),Yr(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Wt(),a=ya(n);a.tag=2,t!=null&&(a.callback=t),t=wa(e,a,n),t!==null&&(Ut(t,e,n),Yr(t,e,n))}};function tf(e,t,n,a,i,r,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,r,o):t.prototype&&t.prototype.isPureReactComponent?!io(n,a)||!io(i,r):!0}function nf(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&vc.enqueueReplaceState(t,t.state,null)}function ri(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=Ve({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}function Rm(e){Ul(e)}function Bm(e){console.error(e)}function Om(e){Ul(e)}function Zl(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function af(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function bc(e,t,n){return n=ya(n),n.tag=3,n.payload={element:null},n.callback=function(){Zl(e,t)},n}function _m(e){return e=ya(e),e.tag=3,e}function Lm(e,t,n,a){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=a.value;e.payload=function(){return i(r)},e.callback=function(){af(t,n,a)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){af(t,n,a),typeof i!="function"&&(Ca===null?Ca=new Set([this]):Ca.add(this));var l=a.stack;this.componentDidCatch(a.value,{componentStack:l!==null?l:""})})}function gx(e,t,n,a,i){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&ei(t,n,i,!0),n=St.current,n!==null){switch(n.tag){case 31:case 13:case 19:return At===null?as():n.alternate===null&&et===0&&(et=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===Il?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Ou(e,a,i)),!1;case 22:return n.flags|=65536,a===Il?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Ou(e,a,i)),!1}throw Error(T(435,n.tag))}return Ou(e,a,i),as(),!1}if(fe)return t=St.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,a!==oc&&(e=Error(T(422),{cause:a}),oo(sn(e,n)))):(a!==oc&&(t=Error(T(423),{cause:a}),oo(sn(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,a=sn(a,n),i=bc(e.stateNode,a,i),Eu(e,i),et!==4&&(et=2)),!1;var r=Error(T(520),{cause:a});if(r=sn(r,n),$r===null?$r=[r]:$r.push(r),et!==4&&(et=2),t===null)return!0;a=sn(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=bc(n.stateNode,a,e),Eu(n,e),!1;case 1:if(t=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Ca===null||!Ca.has(r))))return n.flags|=65536,i&=-i,n.lanes|=i,i=_m(i),Lm(i,e,n,a),Eu(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var zd=Error(T(461)),ot=!1;function st(e,t,n,a){t.child=e===null?Kg(t,null,n,a):ai(t,e.child,n,a)}function rf(e,t,n,a,i){n=n.render;var r=t.ref;if("ref"in a){var o={};for(var l in a)l!=="ref"&&(o[l]=a[l])}else o=a;return ti(t),a=yd(e,t,n,o,r,i),l=wd(),e!==null&&!ot?(kd(e,t,i),Wn(e,t,i)):(fe&&l&&gs(t),t.flags|=1,st(e,t,a,i),t.child)}function of(e,t,n,a,i){if(e===null){var r=n.type;return typeof r=="function"&&!dd(r)&&r.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=r,Hm(e,t,r,a,i)):(e=bl(n.type,null,a,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!Bd(e,i)){var o=r.memoizedProps;if(n=n.compare,n=n!==null?n:io,n(o,a)&&e.ref===t.ref)return Wn(e,t,i)}return t.flags|=1,e=Pn(r,a),e.ref=t.ref,e.return=t,t.child=e}function Hm(e,t,n,a,i){if(e!==null){var r=e.memoizedProps;if(io(r,a)&&e.ref===t.ref)if(ot=!1,t.pendingProps=a=r,Bd(e,i))(e.flags&131072)!==0&&(ot=!0);else return t.lanes=e.lanes,Wn(e,t,i)}return xc(e,t,n,a,i)}function Um(e,t,n,a){var i=a.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|n:n,e!==null){for(a=t.child=e.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~r}else a=0,t.child=null;return lf(e,t,r,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&yl(t,r!==null?r.cachePool:null),r!==null?Xh(t,r):pc(),$g(t);else return a=t.lanes=536870912,lf(e,t,r!==null?r.baseLanes|n:n,n,a)}else r!==null?(yl(t,r.cachePool),Xh(t,r),Sa(),t.memoizedState=null):(e!==null&&yl(t,null),pc(),Sa());return st(e,t,i,n),t.child}function Kr(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function lf(e,t,n,a,i){var r=fd();return r=r===null?null:{parent:rt._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&yl(t,null),pc(),$g(t),e!==null&&ei(e,t,a,!0),t.childLanes=i,null}function Sl(e,t){return t=ws({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function sf(e,t,n){return ai(t,e.child,null,n),e=Sl(t,t.pendingProps),e.flags|=2,Pt(t),t.memoizedState=null,e}function mx(e,t,n){var a=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(fe){if(a.mode==="hidden")return e=Sl(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Kr(null,e);if(hc(t),(e=Pe)?(e=U1(e,un),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ta!==null?{id:zn,overflow:Rn}:null,retryLane:536870912,hydrationErrors:null},n=Ig(e),n.return=t,t.child=n,mt=t,Pe=null)):e=null,e===null)throw Ma(t);return t.lanes=536870912,null}return Sl(t,a)}var r=e.memoizedState;if(r!==null){var o=r.dehydrated;if(hc(t),i)if(t.flags&256)t.flags&=-257,t=sf(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(T(558));else if(ot||ei(e,t,n,!1),i=(n&e.childLanes)!==0,ot||i){if(Da.current===null){if(a=je,a!==null&&(o=fg(a,n),o!==0&&o!==r.retryLane))throw r.retryLane=o,ci(e,o),Ut(a,e,o),zd;as()}t=sf(e,t,n)}else e=r.treeContext,Pe=cn(o.nextSibling),mt=t,fe=!0,xa=null,un=!1,e!==null&&Pg(t,e),t=Sl(t,a),t.flags|=134221824;return t}return e=Pn(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ai(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(T(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function xc(e,t,n,a,i){return ti(t),n=yd(e,t,n,a,void 0,i),a=wd(),e!==null&&!ot?(kd(e,t,i),Wn(e,t,i)):(fe&&a&&gs(t),t.flags|=1,st(e,t,n,i),t.child)}function uf(e,t,n,a,i,r){return ti(t),t.updateQueue=null,n=tm(t,a,n,i),em(e),a=wd(),e!==null&&!ot?(kd(e,t,r),Wn(e,t,r)):(fe&&a&&gs(t),t.flags|=1,st(e,t,n,r),t.child)}function cf(e,t,n,a,i){if(ti(t),t.stateNode===null){var r=Hi,o=n.contextType;typeof o=="object"&&o!==null&&(r=xt(o)),r=new n(a,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=vc,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=a,r.state=t.memoizedState,r.refs={},md(t),o=n.contextType,r.context=typeof o=="object"&&o!==null?xt(o):Hi,r.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o=="function"&&(Nu(t,n,o,a),r.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(o=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),o!==r.state&&vc.enqueueReplaceState(r,r.state,null),Xr(t,a,r,i),Qr(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){r=t.stateNode;var l=t.memoizedProps,s=ri(n,l);r.props=s;var u=r.context,d=n.contextType;o=Hi,typeof d=="object"&&d!==null&&(o=xt(d));var c=n.getDerivedStateFromProps;d=typeof c=="function"||typeof r.getSnapshotBeforeUpdate=="function",l=t.pendingProps!==l,d||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(l||u!==o)&&nf(t,r,a,o),ca=!1;var p=t.memoizedState;r.state=p,Xr(t,a,r,i),Qr(),u=t.memoizedState,l||p!==u||ca?(typeof c=="function"&&(Nu(t,n,c,a),u=t.memoizedState),(s=ca||tf(t,n,s,a,p,u,o))?(d||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=u),r.props=a,r.state=u,r.context=o,a=s):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{r=t.stateNode,cc(e,t),o=t.memoizedProps,d=ri(n,o),r.props=d,c=t.pendingProps,p=r.context,u=n.contextType,s=Hi,typeof u=="object"&&u!==null&&(s=xt(u)),l=n.getDerivedStateFromProps,(u=typeof l=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o!==c||p!==s)&&nf(t,r,a,s),ca=!1,p=t.memoizedState,r.state=p,Xr(t,a,r,i),Qr();var h=t.memoizedState;o!==c||p!==h||ca||e!==null&&e.dependencies!==null&&ql(e.dependencies)?(typeof l=="function"&&(Nu(t,n,l,a),h=t.memoizedState),(d=ca||tf(t,n,d,a,p,h,s)||e!==null&&e.dependencies!==null&&ql(e.dependencies))?(u||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,h,s),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,h,s)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=h),r.props=a,r.state=h,r.context=s,a=d):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),a=!1)}return r=a,Ai(e,t),a=(t.flags&128)!==0,r||a?(r=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&a?(t.child=ai(t,e.child,null,i),t.child=ai(t,null,n,i)):st(e,t,n,i),t.memoizedState=r.state,e=t.child):e=Wn(e,t,i),e}function df(e,t,n,a){return $a(),t.flags|=256,st(e,t,n,a),t.child}var yc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wc(e){return{baseLanes:e,cachePool:Qg()}}function kc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Qt),e}function Fm(e,t,n){var a=t.pendingProps,i=!1,r=(t.flags&128)!==0,o;if((o=r)||(o=e!==null&&e.memoizedState===null?!1:(wt.current&2)!==0),o&&(i=!0,t.flags&=-129),o=(t.flags&32)!==0,t.flags&=-33,e===null){if(fe){if(i?ka(t):Sa(),(e=Pe)?(e=U1(e,un),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ta!==null?{id:zn,overflow:Rn}:null,retryLane:536870912,hydrationErrors:null},n=Ig(e),n.return=t,t.child=n,mt=t,Pe=null)):e=null,e===null)throw Ma(t);return Pd(e)?t.lanes=32:t.lanes=536870912,null}return r=a.children,a=a.fallback,i?(Sa(),i=t.mode,r=ws({mode:"hidden",children:r},i),a=Za(a,i,n,null),r.return=t,a.return=t,r.sibling=a,t.child=r,a=t.child,a.memoizedState=wc(n),a.childLanes=kc(e,o,n),t.memoizedState=yc,Kr(null,a)):(ka(t),Rd(t,r))}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(s!==null)return vx(e,t,r,o,a,s,l,n)}return i?(Sa(),i=a.fallback,r=t.mode,l=e.child,s=l.sibling,a=Pn(l,{mode:"hidden",children:a.children}),a.subtreeFlags=l.subtreeFlags&1206910976,s!==null?i=Pn(s,i):(i=Za(i,r,n,null),i.flags|=2),i.return=t,a.return=t,a.sibling=i,t.child=a,Kr(null,a),a=t.child,i=e.child.memoizedState,i===null?i=wc(n):(r=i.cachePool,r!==null?(l=rt._currentValue,r=r.parent!==l?{parent:l,pool:l}:r):r=Qg(),i={baseLanes:i.baseLanes|n,cachePool:r}),a.memoizedState=i,a.childLanes=kc(e,o,n),t.memoizedState=yc,Kr(e.child,a)):(ka(t),n=e.child,e=n.sibling,n=Pn(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Rd(e,t){return t=ws({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function ws(e,t){return e=Ht(22,e,null,t),e.lanes=0,e}function il(e,t,n){return ai(t,e.child,null,n),e=Rd(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function vx(e,t,n,a,i,r,o,l){if(n)return t.flags&256?(ka(t),t.flags&=-257,il(e,t,l)):t.memoizedState!==null?(Sa(),t.child=e.child,t.flags|=128,null):(Sa(),r=i.fallback,o=t.mode,i=ws({mode:"visible",children:i.children},o),r=Za(r,o,l,null),r.flags|=2,i.return=t,r.return=t,i.sibling=r,t.child=i,ai(t,e.child,null,l),i=t.child,i.memoizedState=wc(l),i.childLanes=kc(e,a,l),t.memoizedState=yc,Kr(null,i));if(ka(t),Pd(r)){if(a=r.nextSibling&&r.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(i=Error(T(419)),i.stack="",i.digest=a,oo({value:i,source:null,stack:null})),il(e,t,l)}if(ot||ei(e,t,l,!1),a=(l&e.childLanes)!==0,ot||a){if(Da.current!==null)return il(e,t,l);if(a=je,a!==null&&(i=fg(a,l),i!==0&&i!==o.retryLane))throw o.retryLane=i,ci(e,i),Ut(a,e,i),zd;return Qc(r)||as(),il(e,t,l)}return Qc(r)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,Pe=cn(r.nextSibling),mt=t,fe=!0,xa=null,un=!1,e!==null&&Pg(t,e),t=Rd(t,i.children),t.flags|=134221824,t)}function pf(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),xl(e.return,t,n)}function hf(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Pl(n)===null&&(t=e),e=e.sibling}return t}function rl(e,t,n,a,i,r){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i,treeForkCount:r}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=n,o.tailMode=i,o.treeForkCount=r)}function Tu(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Sc(e,t,n){var a=t.pendingProps,i=a.revealOrder,r=a.tail;a=a.children;var o=wt.current;if(t.flags&128)return so(t,o),null;var l=(o&2)!==0;if(l?(o=o&1|2,t.flags|=128):o&=1,so(t,o),i==="backwards"&&e!==null?(Tu(e),st(e,t,a,n),Tu(e)):st(e,t,a,n),a=fe?ro:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&pf(e,n,t);else if(e.tag===19)pf(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":n=hf(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,Tu(t)),rl(t,!0,i,null,r,a);break;case"unstable_legacy-backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Pl(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}rl(t,!0,n,null,r,a);break;case"together":rl(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=hf(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),rl(t,!1,i,n,r,a)}return t.child}function ff(e,t,n){var a=t.pendingProps;return fa(t,t.type,a.value),st(e,t,a.children,n),t.child}function Wn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ra|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ei(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(T(153));if(t.child!==null){for(e=t.child,n=Pn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Pn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Bd(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ql(e)))}function bx(e,t,n){switch(t.tag){case 3:Ol(t,t.stateNode.containerInfo),fa(t,rt,e.memoizedState.cache),$a();break;case 27:case 5:Ku(t);break;case 4:Ol(t,t.stateNode.containerInfo);break;case 10:fa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,hc(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return ka(t),t.flags|=128,null;a=ei(e,t,n,!1);var i=t.child.childLanes;return a||(n&i)!==0?Fm(e,t,n):(ka(t),e=Wn(e,t,n),e!==null?e.sibling:null)}ka(t);break;case 19:if(t.flags&128)return Sc(e,t,n);if(i=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(ei(e,t,n,!1),a=(n&t.childLanes)!==0),i){if(a)return Sc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),so(t,wt.current),a)break;return null;case 22:return t.lanes=0,Um(e,t,n,t.pendingProps);case 24:fa(t,rt,e.memoizedState.cache)}return Wn(e,t,n)}function jm(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ot=!0;else{if(!Bd(e,n)&&(t.flags&128)===0)return ot=!1,bx(e,t,n);ot=(e.flags&131072)!==0}else ot=!1,fe&&(t.flags&1048576)!==0&&Gg(t,ro,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Ga(t.elementType),t.type=e,typeof e=="function")dd(e)?(a=ri(e,a),t.tag=1,t=cf(null,t,e,a,n)):(t.tag=0,t=xc(null,t,e,a,n));else{if(e!=null){var i=e.$$typeof;if(i===Jc){t.tag=11,t=rf(null,t,e,a,n);break e}else if(i===$c){t.tag=14,t=of(null,t,e,a,n);break e}else if(i===Mn){t.tag=10,t.type=e,t=ff(null,t,n);break e}}throw t=Xu(e)||e,Error(T(306,t,""))}}return t;case 0:return xc(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,i=ri(a,t.pendingProps),cf(e,t,a,i,n);case 3:e:{if(Ol(t,t.stateNode.containerInfo),e===null)throw Error(T(387));a=t.pendingProps;var r=t.memoizedState;i=r.element,cc(e,t),Xr(t,a,null,n);var o=t.memoizedState;if(a=o.cache,fa(t,rt,a),a!==r.cache&&sc(t,[rt],n,!0),Qr(),a=o.element,r.isDehydrated)if(r={element:a,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=df(e,t,a,n);break e}else if(a!==i){i=sn(Error(T(424)),t),oo(i),t=df(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Pe=cn(e.firstChild),mt=t,fe=!0,xa=null,un=!0,n=Kg(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if($a(),a===i){t=Wn(e,t,n);break e}st(e,t,a,n)}t=t.child}return t;case 26:return Ai(e,t),e===null?(n=Vf(t.type,null,t.pendingProps,null))?t.memoizedState=n:fe||(t.stateNode=M1(t.type,t.pendingProps,ba.current,t)):t.memoizedState=Vf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ku(t),e===null&&fe&&(a=t.stateNode=F1(t.type,t.pendingProps,ba.current),mt=t,un=!0,i=Pe,Oa(t.type)?(Xc=i,Pe=cn(a.firstChild)):Pe=i),st(e,t,t.pendingProps.children,n),Ai(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&fe&&((i=a=Pe)&&(a=cy(a,t.type,t.pendingProps,un),a!==null?(t.stateNode=a,mt=t,Pe=cn(a.firstChild),un=!1,i=!0):i=!1),i||Ma(t)),Ku(t),i=t.type,r=t.pendingProps,o=e!==null?e.memoizedProps:null,a=r.children,Gc(i,r)?a=null:o!==null&&Gc(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=yd(e,t,lx,null,null,n),lr._currentValue=i),Ai(e,t),st(e,t,a,n),t.child;case 6:return e===null&&fe&&((e=n=Pe)&&(n=dy(n,t.pendingProps,un),n!==null?(t.stateNode=n,mt=t,Pe=null,e=!0):e=!1),e||Ma(t)),null;case 13:return Fm(e,t,n);case 4:return Ol(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=ai(t,null,a,n):st(e,t,a,n),t.child;case 11:return rf(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,Ai(e,t),st(e,t,a,n),t.child;case 8:return st(e,t,t.pendingProps.children,n),t.child;case 12:return st(e,t,t.pendingProps.children,n),t.child;case 10:return ff(e,t,n);case 9:return i=t.type._context,a=t.pendingProps.children,ti(t),i=xt(i),a=a(i),t.flags|=1,st(e,t,a,n),t.child;case 14:return of(e,t,t.type,t.pendingProps,n);case 15:return Hm(e,t,t.type,t.pendingProps,n);case 19:return Sc(e,t,n);case 31:return mx(e,t,n);case 22:return Um(e,t,n,t.pendingProps);case 24:return ti(t),a=xt(rt),e===null?(i=fd(),i===null&&(i=je,r=hd(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=n),i=r),t.memoizedState={parent:a,cache:i},md(t),fa(t,rt,i)):((e.lanes&n)!==0&&(cc(e,t),Xr(t,null,null,n),Qr()),i=e.memoizedState,r=t.memoizedState,i.parent!==a?(i={parent:a,cache:a},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),fa(t,rt,a)):(a=r.cache,fa(t,rt,a),a!==i.cache&&sc(t,[rt],n,!0))),st(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:fe&&gs(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:Ai(e,t),st(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(T(156,t.tag))}function qn(e){e.flags|=4}function Mu(e,t,n,a,i){var r;if((r=(e.mode&32)!==0)&&(r=n===null?Gf(t,a):Gf(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),r){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(g1())e.flags|=8192;else throw Wa=Il,gd}else e.flags&=-16777217}function gf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!I1(t))if(g1())e.flags|=8192;else throw Wa=Il,gd}function ol(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?dg():536870912,e.lanes|=t,tr|=t)}function Br(e,t){if(!fe)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ge(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&1206910976,a|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function xx(e,t,n){var a=t.pendingProps;switch(pd(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ge(t),null;case 1:return Ge(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Yn(rt),Wi(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ci(t)?qn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Cu())),Ge(t),null;case 26:var i=t.type,r=t.memoizedState;return e===null?(qn(t),r!==null?(Ge(t),gf(t,r)):(Ge(t),Mu(t,i,null,a,n))):r?r!==e.memoizedState?(qn(t),Ge(t),gf(t,r)):(Ge(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&qn(t),Ge(t),Mu(t,i,e,a,n)),null;case 27:if(_l(t),n=ba.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&qn(t);else{if(!a){if(t.stateNode===null)throw Error(T(166));return Ge(t),t.subtreeFlags&=-33554433,null}e=Bn.current,Ci(t)?Vh(t,e):(e=F1(i,a,n),t.stateNode=e,qn(t))}return Ge(t),t.subtreeFlags&=-33554433,null;case 5:if(_l(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&qn(t);else{if(!a){if(t.stateNode===null)throw Error(T(166));return Ge(t),t.subtreeFlags&=-33554433,null}if(r=Bn.current,Ci(t))Vh(t,r);else{var o=ho(ba.current);switch(r){case 1:r=o.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:r=o.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":r=o.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":r=o.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":r=o.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof a.is=="string"?o.createElement("select",{is:a.is}):o.createElement("select"),a.multiple?r.multiple=!0:a.size&&(r.size=a.size);break;default:r=typeof a.is=="string"?o.createElement(i,{is:a.is}):o.createElement(i)}}r[bt]=t,r[jt]=a;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)r.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break e;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}t.stateNode=r;e:switch(kt(r,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&qn(t)}}return Ge(t),t.subtreeFlags&=-33554433,Mu(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&qn(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(T(166));if(e=ba.current,Ci(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,i=mt,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}e[bt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||N1(e.nodeValue,n)),e||Ma(t,!0)}else e=ho(e).createTextNode(a),e[bt]=t,t.stateNode=e}return Ge(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Ci(t),n!==null){if(e===null){if(!a)throw Error(T(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(557));e[bt]=t}else $a(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ge(t),e=!1}else n=Cu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Pt(t),t):(Pt(t),null);if((t.flags&128)!==0)throw Error(T(558))}return Ge(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Ci(t),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(T(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(T(317));i[bt]=t}else $a(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ge(t),i=!1}else i=Cu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Pt(t),t):(Pt(t),null)}return Pt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==i&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),ol(t,t.updateQueue),Ge(t),null);case 4:return Wi(),e===null&&qd(t.stateNode.containerInfo),t.flags|=67108864,Ge(t),null;case 10:return Yn(t.type),Ge(t),null;case 19:if(bd(t),a=t.memoizedState,a===null)return Ge(t),null;if(i=(t.flags&128)!==0,r=a.rendering,r===null)if(i)Br(a,!1);else{if(et!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=Pl(e),r!==null){for(t.flags|=128,Br(a,!1),e=r.updateQueue,t.updateQueue=e,ol(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)qg(n,e),n=n.sibling;return so(t,wt.current&1|2),fe&&In(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Xt()>ts&&(t.flags|=128,i=!0,Br(a,!1),t.lanes=4194304)}else{if(!i)if(e=Pl(r),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,ol(t,e),Br(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!r.alternate&&!fe)return Ge(t),null}else 2*Xt()-a.renderingStartTime>ts&&n!==536870912&&(t.flags|=128,i=!0,Br(a,!1),t.lanes=4194304);a.isBackwards?(r.sibling=t.child,t.child=r):(e=a.last,e!==null?e.sibling=r:t.child=r,a.last=r)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Xt(),e.sibling=null,r=wt.current,r=i?r&1|2:r&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||fe?so(t,r):(n=r,Ye(St,t),Ye(wt,n),At===null&&(At=t)),fe&&In(t,a.treeForkCount),e}return Ge(t),null;case 22:case 23:return Pt(t),vd(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Ge(t),t.subtreeFlags&6&&(t.flags|=8192)):Ge(t),n=t.updateQueue,n!==null&&ol(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&yt(Ka),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Yn(rt),Ge(t),null;case 25:return null;case 30:return t.flags|=33554432,Ge(t),null}throw Error(T(156,t.tag))}function yx(e,t){switch(pd(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Yn(rt),Wi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return _l(t),null;case 31:if(t.memoizedState!==null){if(Pt(t),t.alternate===null)throw Error(T(340));$a()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Pt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(T(340));$a()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return bd(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Wi(),null;case 10:return Yn(t.type),null;case 22:case 23:return Pt(t),vd(),e!==null&&yt(Ka),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Yn(rt),null;case 25:return null;default:return null}}function Vm(e,t){switch(pd(t),t.tag){case 3:Yn(rt),Wi();break;case 26:case 27:case 5:_l(t);break;case 4:Wi();break;case 31:t.memoizedState!==null&&Pt(t);break;case 13:Pt(t);break;case 19:bd(t);break;case 10:Yn(t.type);break;case 22:case 23:Pt(t),vd(),e!==null&&yt(Ka);break;case 24:Yn(rt)}}function Ao(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){a=void 0;var r=n.create,o=n.inst;a=r(),o.destroy=a}n=n.next}while(n!==i)}}catch(l){_e(t,t.return,l)}}function za(e,t,n){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var r=i.next;a=r;do{if((a.tag&e)===e){var o=a.inst,l=o.destroy;if(l!==void 0){o.destroy=void 0,i=t;var s=n,u=l;try{u()}catch(d){_e(i,s,d)}}}a=a.next}while(a!==r)}}catch(d){_e(t,t.return,d)}}function qm(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Jg(t,n)}catch(a){_e(e,e.return,a)}}}function Im(e,t,n){n.props=ri(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){_e(e,t,a)}}function Nn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var i=e.stateNode,r=Xn(e.memoizedProps,i);(i.ref===null||i.ref.name!==r)&&(i.ref=B1(r)),a=i.ref;break;case 7:if(e.stateNode===null){var o=new $t(e);Ft(e.child,!1,sy,o,void 0,void 0),e.stateNode=o}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(l){_e(e,t,l)}}function vt(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(i){_e(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){_e(e,t,i)}else n.current=null}function Kl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)H1(e.stateNode,t[n])}function mf(e){for(var t=e.return;t!==null&&(_d(t)&&H1(e.stateNode,t.stateNode),!Od(t));)t=t.return}function Wr(e){for(var t=e.return;t!==null&&(_d(t)&&uy(e.stateNode,t.stateNode),!Od(t));)t=t.return}function Od(e){return e.tag===5||e.tag===3||e.tag===27}function _d(e){return e&&e.tag===7&&e.stateNode!==null}function Cc(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){_e(e,e.return,i)}}function Du(e,t,n){try{var a=e.stateNode;Gx(a,e.type,n,t),a[jt]=t}catch(i){_e(e,e.return,i)}}function Gm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Oa(e.type)||e.tag===4}function zu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Gm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Oa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ec(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Dn)),Kl(e,a),ke=!0;else if(i!==4&&(i===27&&(Kl(e,a),a=null,Oa(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Ec(e,t,n,a),e=e.sibling;e!==null;)Ec(e,t,n,a),e=e.sibling}function Wl(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Kl(e,a),ke=!0;else if(i!==4&&(i===27&&(Kl(e,a),a=null,Oa(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Wl(e,t,n,a),e=e.sibling;e!==null;)Wl(e,t,n,a),e=e.sibling}function Pm(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);kt(t,a,n),t[bt]=e,t[jt]=n}catch(r){_e(e,e.return,r)}}var Jl=!1,Yt=null;function vf(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Jl=!0)}var Tn=null;function bf(){var e=Tn;return Tn=null,e}var Lt=0;function hr(e,t,n,a,i){return Lt=0,Ym(e.child,t,n,a,i)}function Ym(e,t,n,a,i){for(var r=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(a!==null){var l=Pc(o);a.push(l),l.view&&(r=!0)}else r||Pc(o).view&&(r=!0);Jl=!0,D1(o,Lt===0?t:t+"_"+Lt,n),Lt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Ym(e.child,t,n,a,i)&&(r=!0));e=e.sibling}return r}function _n(e,t){for(;e!==null;)e.tag===5?z1(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||_n(e.child,t)),e=e.sibling}function Cl(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Cl(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(T(544));var n=t.name;t=ea(t.default,t.share),t!=="none"&&(hr(e,n,t,null,!1)||_n(e.child,!1))}e=e.sibling}}function Ac(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,i=Xn(a,n),r=ea(a.default,n.paired?a.share:a.enter);r!=="none"?hr(e,i,r,null,!1)?(Cl(e),n.paired||t||nr(e,a.onEnter)):_n(e.child,!1):Cl(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ac(e,t),e=e.sibling;else Cl(e)}function Nc(e){if(Yt!==null&&Yt.size!==0){var t=Yt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var i=t.get(a);if(i!==void 0){var r=ea(n.default,n.share);if(r!=="none"&&(hr(e,a,r,null,!1)?(r=e.stateNode,i.paired=r,r.paired=i,nr(e,n.onShare)):_n(e.child,!1)),t.delete(a),t.size===0)break}}}Nc(e)}e=e.sibling}}}function Tc(e){if(e.tag===30){var t=e.memoizedProps,n=Xn(t,e.stateNode),a=Yt!==null?Yt.get(n):void 0,i=ea(t.default,a!==void 0?t.share:t.exit);i!=="none"&&(hr(e,n,i,null,!1)?a!==void 0?(i=e.stateNode,a.paired=i,i.paired=a,Yt.delete(n),nr(e,t.onShare)):nr(e,t.onExit):_n(e.child,!1)),Yt!==null&&Nc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Tc(e),e=e.sibling;else Yt!==null&&Nc(e)}function Qm(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Xn(t,e.stateNode);t=ea(t.default,t.update),e.flags&=-5,t!=="none"&&hr(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Qm(e);e=e.sibling}}function Mc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,_n(e.child,!1))}Mc(e)}e=e.sibling}}function El(e){if(e.tag===30)e.stateNode.paired=null,_n(e.child,!1),Mc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)El(e),e=e.sibling;else Mc(e)}function Xm(e){for(e=e.child;e!==null;)e.tag===30?_n(e.child,!1):(e.subtreeFlags&33554432)!==0&&Xm(e),e=e.sibling}function Ld(e,t,n,a,i,r,o){for(var l=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(r!==null&&Lt<r.length){var u=r[Lt],d=Pc(s);(u.view||d.view)&&(l=!0);var c;if(c=(e.flags&4)===0)if(d.clip)c=!0;else{c=u.rect;var p=d.rect;c=c.y!==p.y||c.x!==p.x||c.height!==p.height||c.width!==p.width}c&&(e.flags|=4),d.abs?d=!u.abs:(u=u.rect,d=d.rect,d=u.height!==d.height||u.width!==d.width),d&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&D1(s,Lt===0?n:n+"_"+Lt,i),l&&(e.flags&4)!==0||(Tn===null&&(Tn=[]),Tn.push(s,Lt===0?a:a+"_"+Lt,t.memoizedProps)),Lt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:Ld(e,t.child,n,a,i,r,o)&&(l=!0));t=t.sibling}return l}function Zm(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,i=Xn(n,a),r=ea(n.default,n.update);if(t){a=a.clones;var o=a===null?null:a.map(Kx)}else o=e.memoizedState,e.memoizedState=null;a=e;var l=e.child;Lt=0,i=Ld(a,l,i,i,r,o,!1),(e.flags&4)!==0&&i&&(t||nr(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&Zm(e,t);e=e.sibling}}var ht=!1,De=!1,Cn=!1,Ru=!1,xf=typeof WeakSet=="function"?WeakSet:Set,ft=null,En=!1,Vr=!1,$l=!1,Dc=!1;function wx(e,t,n){if(e=e.containerInfo,qc=sr,e=Og(e),sd(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var r=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{a.nodeType,o.nodeType}catch{a=null;break e}var l=0,s=-1,u=-1,d=0,c=0,p=e,h=null;t:for(;;){for(var y;p!==a||r!==0&&p.nodeType!==3||(s=l+r),p!==o||i!==0&&p.nodeType!==3||(u=l+i),p.nodeType===3&&(l+=p.nodeValue.length),(y=p.firstChild)!==null;)h=p,p=y;for(;;){if(p===e)break t;if(h===a&&++d===r&&(s=l),h===o&&++c===i&&(u=l),(y=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=y}a=s===-1||u===-1?null:{start:s,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(Ic={focusedElem:e,selectionRange:a},sr=!1,n=(n&335544064)===n,ft=t,t=n?9270:1024;ft!==null;){if(e=ft,n&&(a=e.deletions,a!==null))for(r=0;r<a.length;r++)n&&Tc(a[r]);if(e.alternate===null&&(e.flags&2)!==0)n&&vf(e),ll(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&Tc(a),ll(n);continue}else if(a!==null&&a.memoizedState!==null){n&&vf(e),ll(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,ft=a):(n&&Qm(e),ll(n))}}Yt=null}function ll(e){for(;ft!==null;){var t=ft,n=e,a=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&a!==null){n=void 0,i=a.memoizedProps,a=a.memoizedState;var r=t.stateNode;try{var o=ri(t.type,i);n=r.getSnapshotBeforeUpdate(o,a),r.__reactInternalSnapshotBeforeUpdate=n}catch(l){_e(t,t.return,l)}}break;case 3:if((i&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Yc(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Yc(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=Xn(a.memoizedProps,a.stateNode),i=t.memoizedProps,i=ea(i.default,i.update),i!=="none"&&hr(a,n,i,a.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(T(163))}if(a=t.sibling,a!==null){a.return=t.return,ft=a;break}ft=t.return}}function Km(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:An(e,n),a&4&&Ao(5,n);break;case 1:if(An(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(o){_e(n,n.return,o)}else{var i=ri(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(o){_e(n,n.return,o)}}a&64&&qm(n),a&512&&Nn(n,n.return);break;case 3:if(An(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Jg(e,t)}catch(o){_e(n,n.return,o)}}break;case 27:t===null&&a&4&&Pm(n);case 26:case 5:An(e,n),t===null&&a&4&&Cc(n),a&512&&Nn(n,n.return);break;case 12:An(e,n);break;case 31:An(e,n),a&4&&e1(e,n);break;case 13:An(e,n),a&4&&t1(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Bx.bind(null,n),py(e,n))));break;case 22:if(a=n.memoizedState!==null||ht,!a){var r=t!==null&&t.memoizedState!==null||De;t=ht,i=De,ht=a,(De=r)&&!i?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),hn(e,n,a)):An(e,n),ht=t,De=i}break;case 30:An(e,n),a&512&&Nn(n,n.return);break;case 7:a&512&&Nn(n,n.return);default:An(e,n)}}function zc(e,t){for(e=e.child;e!==null;)Wm(e,t),e=e.sibling}function Wm(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var i=e.stateNode,r=e.memoizedProps.style,o=r!=null&&r.hasOwnProperty("display")?r.display:null;i.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(s){_e(e,e.return,s)}Rc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ke=!0}catch(s){_e(e,e.return,s)}break;case 18:try{var l=e.stateNode;t?_f(l,!0):_f(e.stateNode,!1)}catch(s){_e(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&zc(e,t);break;default:zc(e,t)}}function Rc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:Wm(n,a);break e;case 22:n.memoizedState===null&&Rc(n,a);break e;default:Rc(n,a)}}e=e.sibling}}function Jm(e){var t=e.alternate;t!==null&&(e.alternate=null,Jm(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&us(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ke=null,Ot=!1;function pn(e,t,n){for(n=n.child;n!==null;)$m(e,t,n),n=n.sibling}function $m(e,t,n){if(Zt&&typeof Zt.onCommitFiberUnmount=="function")try{Zt.onCommitFiberUnmount(xo,n)}catch{}switch(n.tag){case 26:De||vt(n,t),pn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!De&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:De||vt(n,t),Wr(n);var a=Ke,i=Ot;Oa(n.type)&&(Ke=n.stateNode,Ot=!1),pn(e,t,n),j1(n.stateNode,n.type,n.memoizedProps),Ke=a,Ot=i;break;case 5:De||vt(n,t),Wr(n);case 6:if(n.tag===6&&Wr(n),a=Ke,i=Ot,Ke=null,pn(e,t,n),Ke=a,Ot=i,Ke!==null)if(Ot)try{(Ke.nodeType===9?Ke.body:Ke.nodeName==="HTML"?Ke.ownerDocument.body:Ke).removeChild(n.stateNode),ke=!0}catch(r){_e(n,t,r)}else try{Ke.removeChild(n.stateNode),ke=!0}catch(r){_e(n,t,r)}break;case 18:Ke!==null&&(Ot?(e=Ke,Of(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),ur(e)):Of(Ke,n.stateNode));break;case 4:a=Ke,i=Ot,Ke=n.stateNode.containerInfo,Ot=!0,pn(e,t,n),Ke=a,Ot=i;break;case 0:case 11:case 14:case 15:za(2,n,t),De||za(4,n,t),pn(e,t,n);break;case 1:De||(vt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Im(n,t,a)),pn(e,t,n);break;case 21:pn(e,t,n);break;case 22:De=(a=De)||n.memoizedState!==null,pn(e,t,n),De=a;break;case 30:vt(n,t),pn(e,t,n);break;case 7:De||vt(n,t),pn(e,t,n);break;default:pn(e,t,n)}}function e1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ur(e)}catch(n){_e(t,t.return,n)}}}function t1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ur(e)}catch(n){_e(t,t.return,n)}}function kx(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new xf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new xf),t;default:throw Error(T(435,e.tag))}}function sl(e,t){var n=kx(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var i=Ox.bind(null,e,a);a.then(i,i)}})}function Dt(e,t,n){var a=t.deletions;if(a!==null)for(var i=0;i<a.length;i++){var r=a[i],o=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 27:if(Oa(s.type)){Ke=s.stateNode,Ot=!1;break e}break;case 5:Ke=s.stateNode,Ot=!1;break e;case 3:case 4:Ke=s.stateNode.containerInfo,Ot=!0;break e}s=s.return}if(Ke===null)throw Error(T(160));$m(o,l,r),Ke=null,Ot=!1,o=r.alternate,o!==null&&(o.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)n1(t,e,n),t=t.sibling}var fn=null;function n1(e,t,n){var a=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var r=0;r<a.length;r++){var o=a[r];o.ref.impl=o.nextImpl}Dt(t,e,n),zt(e),i&4&&(za(3,e,e.return),Ao(3,e),za(5,e,e.return));break;case 1:Dt(t,e,n),zt(e),i&512&&(De||a===null||vt(a,a.return)),i&64&&ht&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(r=fn,Dt(t,e,n),zt(e),i&512&&(De||a===null||vt(a,a.return)),i&4)if(i=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(ht)e.stateNode=M1(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=r.ownerDocument||r;t:switch(t){case"title":a=i.getElementsByTagName("title")[0],(!a||a[ko]||a[bt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=i.createElement(t),i.head.insertBefore(a,i.querySelector("head > title"))),kt(a,t,n),a[bt]=e,gt(a),t=a;break e;case"link":if(r=If("link","href",i).get(t+(n.href||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break t}}a=i.createElement(t),kt(a,t,n),i.head.appendChild(a);break;case"meta":if(r=If("meta","content",i).get(t+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break t}}a=i.createElement(t),kt(a,t,n),i.head.appendChild(a);break;default:throw Error(T(468,t))}a[bt]=e,gt(a),t=a}e.stateNode=t}else ht||Zc(r,e.type,e.stateNode);else e.stateNode=qf(r,n,e.memoizedProps);else i!==n?(i===null?(t=a.stateNode,t===null||De||t.parentNode.removeChild(t)):i.count--,n===null?ht||Zc(r,e.type,e.stateNode):qf(r,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Du(e,e.memoizedProps,a.memoizedProps);break;case 27:Dt(t,e,n),zt(e),i&512&&(De||a===null||vt(a,a.return)),a!==null&&i&4&&Du(e,e.memoizedProps,a.memoizedProps);break;case 5:if(r=Cn,Cn=!1,Dt(t,e,n),Cn=r,zt(e),i&512&&(De||a===null||vt(a,a.return)),e.flags&32){t=e.stateNode;try{$i(t,""),ke=!0}catch(d){_e(e,e.return,d)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Du(e,t,a!==null?a.memoizedProps:t)),i&1024&&(Ru=!0);break;case 6:if(Dt(t,e,n),zt(e),i&4){if(e.stateNode===null)throw Error(T(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,ke=!0}catch(d){_e(e,e.return,d)}}break;case 3:if(ke=!1,Ml=null,r=fn,fn=fo(t.containerInfo),Dt(t,e,n),fn=r,zt(e),i&4&&a!==null&&a.memoizedState.isDehydrated)try{ur(t.containerInfo)}catch(d){_e(e,e.return,d)}Ru&&(Ru=!1,a1(e)),ke=!1;break;case 4:i=Cn,Cn=ht,a=Ch(),r=fn,fn=fo(e.stateNode.containerInfo),Dt(t,e,n),zt(e),fn=r,ke&&Vr&&($l=!0),ke=a,Cn=i;break;case 12:Dt(t,e,n),zt(e);break;case 31:Dt(t,e,n),zt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,sl(e,t)));break;case 13:Dt(t,e,n),zt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ks=Xt()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,sl(e,t)));break;case 22:r=e.memoizedState!==null,o=a!==null&&a.memoizedState!==null;var l=ht,s=De,u=Cn;ht=l||r,Cn=u||r,De=s||o,Dt(t,e,n),De=s,Cn=u,ht=l,zt(e),i&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||a===null||o||ht||De||(t=o||De,n=ht,a=De,ht=r||ht,De=t,sa(e,2),ht=n,De=a),!r&&Cn||zc(e,r)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,sl(e,n))));break;case 19:Dt(t,e,n),zt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,sl(e,t)));break;case 30:i&512&&(De||a===null||vt(a,a.return)),i=Ch(),r=Vr,o=(n&335544064)===n,l=e.memoizedProps,Vr=o&&ea(l.default,l.update)!=="none",Dt(t,e,n),zt(e),o&&a!==null&&ke&&(e.flags|=4),Vr=r,ke=i;break;case 21:break;case 7:i&512&&(De||a===null||vt(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:Dt(t,e,n),zt(e)}}function zt(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Gm(a)){n=a;break}a=a.return}a=null;for(var i=e.return;i!==null;){if(_d(i)){var r=i.stateNode;a===null?a=[r]:a.push(r)}if(Od(i))break;i=i.return}var o=a;if(n==null)throw Error(T(160));switch(n.tag){case 27:var l=n.stateNode,s=zu(e);Wl(e,s,l,o);break;case 5:var u=n.stateNode;n.flags&32&&($i(u,""),n.flags&=-33);var d=zu(e);Wl(e,d,u,o);break;case 3:case 4:var c=n.stateNode.containerInfo,p=zu(e);Ec(e,p,c,o);break;default:throw Error(T(161))}}catch(h){_e(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function a1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;a1(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,sr=!0,t.reset(),sr=!1),e=e.sibling}}function Ei(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)i1(t,e),t=t.sibling;else Zm(t,!1)}function i1(e,t){var n=e.alternate;if(n===null)Ac(e,!1);else switch(e.tag){case 3:if(Dc=En=!1,bf(),Ei(t,e),!En&&!$l){if(e=Tn,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var i=e[a+1];z1(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Dc=!0}Tn=null;break;case 5:Ei(t,e);break;case 4:a=En,En=!1,Ei(t,e),En&&($l=!0),En=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Ac(e,!1):Ei(t,e));break;case 30:a=En,i=bf(),En=!1,Ei(t,e),En&&(e.flags|=4);var r=e.memoizedProps,o=e.stateNode;t=Xn(r,o),o=Xn(n.memoizedProps,o);var l=ea(r.default,r.update);l==="none"?t=!1:(r=n.memoizedState,n.memoizedState=null,n=e.child,Lt=0,t=Ld(e,n,t,o,l,r,!0),Lt!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(nr(e,e.memoizedProps.onUpdate),Tn=i):i!==null&&(i.push.apply(i,Tn),Tn=i),En=(e.flags&32)!==0?!0:a;break;default:Ei(t,e)}}function An(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Km(e,t.alternate,t),t=t.sibling}function sa(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:za(4,n,n.return),sa(n,a);break;case 1:vt(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount=="function"&&Im(n,n.return,i),sa(n,a);break;case 27:(a&2)!==0&&j1(n.stateNode,n.type,n.memoizedProps);case 5:vt(n,n.return),n.tag!==5&&n.tag!==27||Wr(n),sa(n,a);break;case 6:Wr(n);break;case 26:vt(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||De||i.parentNode.removeChild(i),sa(n,a);break;case 22:n.memoizedState===null&&sa(n,a);break;case 30:vt(n,n.return),sa(n,a);break;case 7:vt(n,n.return);default:sa(n,a)}e=e.sibling}}function hn(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,i=e,r=t,o=r.flags,l=(n&1)!==0;switch(r.tag){case 0:case 11:case 15:hn(i,r,n),Ao(4,r);break;case 1:if(hn(i,r,n),a=r,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(d){_e(a,a.return,d)}if(a=r,i=a.updateQueue,i!==null){var s=a.stateNode;try{var u=i.shared.hiddenCallbacks;if(u!==null)for(i.shared.hiddenCallbacks=null,i=0;i<u.length;i++)Wg(u[i],s)}catch(d){_e(a,a.return,d)}}l&&o&64&&qm(r),Nn(r,r.return);break;case 27:(n&2)!==0&&Pm(r);case 5:r.tag!==5&&r.tag!==27||mf(r),hn(i,r,n),l&&a===null&&o&4&&Cc(r),Nn(r,r.return);break;case 6:mf(r);break;case 26:s=r.stateNode,r.memoizedState!==null||s===null||ht||Zc(fo(s.ownerDocument),r.type,s),hn(i,r,n),l&&a===null&&o&4&&Cc(r),Nn(r,r.return);break;case 12:hn(i,r,n);break;case 31:hn(i,r,n),l&&o&4&&e1(i,r);break;case 13:hn(i,r,n),l&&o&4&&t1(i,r);break;case 22:r.memoizedState===null&&hn(i,r,n),Nn(r,r.return);break;case 30:hn(i,r,n),Nn(r,r.return);break;case 7:Nn(r,r.return);default:hn(i,r,n)}t=t.sibling}}function Hd(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Co(n))}function Ud(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Co(e))}function nn(e,t,n,a){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)r1(e,t,n,a),t=t.sibling;else i&&Xm(t)}function r1(e,t,n,a){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&El(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:nn(e,t,n,a),r&2048&&Ao(9,t);break;case 1:nn(e,t,n,a);break;case 3:nn(e,t,n,a),i&&Dc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&Co(r)));break;case 12:if(r&2048){nn(e,t,n,a),r=t.stateNode;try{var o=t.memoizedProps,l=o.id,s=o.onPostCommit;typeof s=="function"&&s(l,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(u){_e(t,t.return,u)}}else nn(e,t,n,a);break;case 31:nn(e,t,n,a);break;case 13:nn(e,t,n,a);break;case 23:break;case 22:o=t.stateNode,l=t.alternate,t.memoizedState!==null?(i&&l!==null&&l.memoizedState===null&&El(l),o._visibility&2?nn(e,t,n,a):Jr(e,t)):(i&&l!==null&&l.memoizedState!==null&&El(t),o._visibility&2?nn(e,t,n,a):(o._visibility|=2,Ni(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),r&2048&&Hd(l,t);break;case 24:nn(e,t,n,a),r&2048&&Ud(t.alternate,t);break;case 30:i&&(r=t.alternate,r!==null&&(_n(r.child,!0),_n(t.child,!0))),nn(e,t,n,a);break;default:nn(e,t,n,a)}}function Ni(e,t,n,a,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,o=t,l=n,s=a,u=o.flags;switch(o.tag){case 0:case 11:case 15:Ni(r,o,l,s,i),Ao(8,o);break;case 23:break;case 22:var d=o.stateNode;o.memoizedState!==null?d._visibility&2?Ni(r,o,l,s,i):Jr(r,o):(d._visibility|=2,Ni(r,o,l,s,i)),i&&u&2048&&Hd(o.alternate,o);break;case 24:Ni(r,o,l,s,i),i&&u&2048&&Ud(o.alternate,o);break;default:Ni(r,o,l,s,i)}t=t.sibling}}function Jr(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,i=a.flags;switch(a.tag){case 22:Jr(n,a),i&2048&&Hd(a.alternate,a);break;case 24:Jr(n,a),i&2048&&Ud(a.alternate,a);break;default:Jr(n,a)}t=t.sibling}}var Pa=8192;function qa(e,t,n){if(e.subtreeFlags&Pa)for(e=e.child;e!==null;)o1(e,t,n),e=e.sibling}function o1(e,t,n){switch(e.tag){case 26:qa(e,t,n),e.flags&Pa&&(e.memoizedState!==null?Ay(n,fn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Pf(n,e)));break;case 5:qa(e,t,n),e.flags&Pa&&(e=e.stateNode,(t&335544128)===t&&Pf(n,e));break;case 3:case 4:var a=fn;fn=fo(e.stateNode.containerInfo),qa(e,t,n),fn=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Pa,Pa=16777216,qa(e,t,n),Pa=a):qa(e,t,n));break;case 30:if((e.flags&Pa)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var i=e.stateNode;i.paired=null,Yt===null&&(Yt=new Map),Yt.set(a,i)}qa(e,t,n);break;default:qa(e,t,n)}}function l1(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Or(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];ft=a,u1(a,e)}l1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)s1(e),e=e.sibling}function s1(e){switch(e.tag){case 0:case 11:case 15:Or(e),e.flags&2048&&za(9,e,e.return);break;case 3:Or(e);break;case 12:Or(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Al(e)):Or(e);break;default:Or(e)}}function Al(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];ft=a,u1(a,e)}l1(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:za(8,t,t.return),Al(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Al(t));break;default:Al(t)}e=e.sibling}}function u1(e,t){for(;ft!==null;){var n=ft;switch(n.tag){case 0:case 11:case 15:za(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Co(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,ft=a;else e:for(n=e;ft!==null;){a=ft;var i=a.sibling,r=a.return;if(Jm(a),a===n){ft=null;break e}if(i!==null){i.return=r,ft=i;break e}ft=r}}}var Sx={getCacheForType:function(e){var t=xt(rt),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return xt(rt).controller.signal}},Cx=typeof WeakMap=="function"?WeakMap:Map,Ae=0,je=null,be=null,xe=0,Be=0,It=null,ga=!1,fr=!1,Fd=!1,Jn=0,et=0,Ra=0,Ja=0,es=0,Qt=0,tr=0,$r=null,_t=null,Bc=!1,ks=0,c1=0,ts=1/0,ns=null,Ca=null,Je=0,mn=null,oi=null,On=0,Oc=0,_c=null,d1=null,Xi=null,Zi=null,Ki=null,eo=0,Nl=null;function Wt(){return(Ae&2)!==0&&xe!==0?xe&-xe:ue.T!==null?Vd():gg()}function p1(){if(Qt===0)if((xe&536870912)===0||fe){var e=Zo;Zo<<=1,(Zo&3932160)===0&&(Zo=262144),Qt=e}else Qt=536870912;return e=St.current,e!==null&&(e.flags|=32),Qt}function nr(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=B1(Xn(e.memoizedProps,n))),Zi===null&&(Zi=[]),Zi.push(t.bind(null,a))}}function Ut(e,t,n){(e===je&&(Be===2||Be===9)||e.cancelPendingCommit!==null)&&(ar(e,0),ma(e,xe,Qt,!1)),wo(e,n),((Ae&2)===0||e!==je)&&(e===je&&((Ae&2)===0&&(Ja|=n),et===4&&ma(e,xe,Qt,!1)),Hn(e))}function h1(e,t,n){if((Ae&6)!==0)throw Error(T(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||yo(e,t),i=a?Nx(e,t):Bu(e,t,!0),r=a;do{if(i===0){fr&&!a&&ma(e,t,0,!1);break}else{if(n=e.current.alternate,r&&!Ex(n)){i=Bu(e,t,!1),r=!1;continue}if(i===2){if(r=t,e.errorRecoveryDisabledLanes&r)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){t=o;e:{var l=e;i=$r;var s=l.current.memoizedState.isDehydrated;if(s&&(ar(l,o).flags|=256),o=Bu(l,o,!1),o!==2&&o!==6){if(Fd&&!s){l.errorRecoveryDisabledLanes|=r,Ja|=r,i=4;break e}r=_t,_t=i,r!==null&&(_t===null?_t=r:_t.push.apply(_t,r))}i=o}if(r=!1,i!==2)continue}}if(i===1){ar(e,0),ma(e,t,0,!0);break}e:{switch(a=e,r=i,r){case 0:case 1:throw Error(T(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ma(a,t,Qt,!ga);break e;case 2:_t=null;break;case 3:case 5:break;default:throw Error(T(329))}if((t&62914560)===t&&(i=ks+300-Xt(),10<i)){if(ma(a,t,Qt,!ga),ss(a,0,!0)!==0)break e;On=t,a.timeoutHandle=Id(yf.bind(null,a,n,_t,ns,Bc,t,Qt,Ja,tr,ga,r,"Throttled",-0,0),i);break e}yf(a,n,_t,ns,Bc,t,Qt,Ja,tr,ga,r,null,-0,0)}}break}while(!0);Hn(e)}function yf(e,t,n,a,i,r,o,l,s,u,d,c,p,h){e.timeoutHandle=-1;var y=t.subtreeFlags,x=(r&335544064)===r;if(c=null,(x||y&8192||(y&16785408)===16785408)&&(c={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Dn},Yt=null,o1(t,r,c),x&&(y=c,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(y.count++,y.waitingForViewTransition=!0,y=go.bind(y),x.finished.then(y,y))),y=(r&62914560)===r?ks-Xt():(r&4194048)===r?c1-Xt():0,y=Ny(c,y),y!==null)){On=r,e.cancelPendingCommit=y(kf.bind(null,e,t,r,n,a,i,o,l,s,u,d,c,null,p,h)),ma(e,r,o,!u);return}kf(e,t,r,n,a,i,o,l,s,u,d,c)}function Ex(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],r=i.getSnapshot;i=i.value;try{if(!Jt(r(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ma(e,t,n,a){t=cg(e,t),t&=~es,t&=~Ja,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var i=t;0<i;){var r=31-Kt(i),o=1<<r;a[r]=-1,i&=~o}n!==0&&pg(e,n,t)}function Ss(){return(Ae&6)===0?(No(0,!1),!1):!0}function jd(){if(be!==null){if(Be===0)var e=be.return;else e=be,Gn=di=null,Sd(e),Pi=null,lo=0,e=be;for(;e!==null;)Vm(e.alternate,e),e=e.return;be=null}}function ar(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,Qx(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),On=0,jd(),je=e,be=n=Pn(e.current,null),xe=t,Be=0,It=null,ga=!1,fr=yo(e,t),Fd=!1,tr=Qt=es=Ja=Ra=et=0,_t=$r=null,Bc=!1,Jn=cg(e,t),hs(),n}function f1(e,t){pe=null,ue.H=Xl,t===pr||t===ms?(t=Yh(),Be=3):t===gd?(t=Yh(),Be=4):Be=t===zd?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,It=t,be===null&&(et=1,Zl(e,sn(t,e.current)))}function g1(){var e=St.current;return e===null?!0:(xe&4194048)===xe?At===null:(xe&62914560)===xe||(xe&536870912)!==0?e===At:!1}function m1(){var e=ue.H;return ue.H=Xl,e===null?Xl:e}function v1(){var e=ue.A;return ue.A=Sx,e}function as(){et=4,ga||(xe&4194048)!==xe&&St.current!==null||(fr=!0),(Ra&134217727)===0&&(Ja&134217727)===0||je===null||ma(je,xe,Qt,!1)}function Bu(e,t,n){var a=Ae;Ae|=2;var i=m1(),r=v1();(je!==e||xe!==t)&&(ns=null,ar(e,t)),t=!1;var o=et;e:do try{if(Be!==0&&be!==null){var l=be,s=It;switch(Be){case 8:jd(),o=6;break e;case 3:case 2:case 9:case 6:St.current===null&&(t=!0);var u=Be;if(Be=0,It=null,ji(e,l,s,u),n&&fr){o=0;break e}break;default:u=Be,Be=0,It=null,ji(e,l,s,u)}}Ax(),o=et;break}catch(d){f1(e,d)}while(!0);return t&&e.shellSuspendCounter++,Gn=di=null,Ae=a,ue.H=i,ue.A=r,be===null&&(je=null,xe=0,hs()),o}function Ax(){for(;be!==null;)b1(be)}function Nx(e,t){var n=Ae;Ae|=2;var a=m1(),i=v1();je!==e||xe!==t?(ns=null,ts=Xt()+500,ar(e,t)):fr=yo(e,t);e:do try{if(Be!==0&&be!==null){t=be;var r=It;t:switch(Be){case 1:Be=0,It=null,ji(e,t,r,1);break;case 2:case 9:if(Ph(r)){Be=0,It=null,wf(t);break}t=function(){Be!==2&&Be!==9||je!==e||(Be=7),Hn(e)},r.then(t,t);break e;case 3:Be=7;break e;case 4:Be=5;break e;case 7:Ph(r)?(Be=0,It=null,wf(t)):(Be=0,It=null,ji(e,t,r,7));break;case 5:var o=null;switch(be.tag){case 26:o=be.memoizedState;case 5:case 27:var l=be;if(o?I1(o):l.stateNode.complete){Be=0,It=null;var s=l.sibling;if(s!==null)be=s;else{var u=l.return;u!==null?(be=u,Cs(u)):be=null}break t}}Be=0,It=null,ji(e,t,r,5);break;case 6:Be=0,It=null,ji(e,t,r,6);break;case 8:jd(),et=6;break e;default:throw Error(T(462))}}Tx();break}catch(d){f1(e,d)}while(!0);return Gn=di=null,ue.H=a,ue.A=i,Ae=n,be!==null?0:(je=null,xe=0,hs(),et)}function Tx(){for(;be!==null&&!P0();)b1(be)}function b1(e){var t=jm(e.alternate,e,Jn);e.memoizedProps=e.pendingProps,t===null?Cs(e):be=t}function wf(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=uf(n,t,t.pendingProps,t.type,void 0,xe);break;case 11:t=uf(n,t,t.pendingProps,t.type.render,t.ref,xe);break;case 5:Sd(t);var a=t;a===mt&&(fe?(Vl(a),a.tag===5&&a.stateNode!=null&&(Pe=a.stateNode)):(Vl(a),fe=!0));default:Vm(n,t),t=be=qg(t,Jn),t=jm(n,t,Jn)}e.memoizedProps=e.pendingProps,t===null?Cs(e):be=t}function ji(e,t,n,a){Gn=di=null,Sd(t),Pi=null,lo=0;var i=t.return;try{if(gx(e,i,t,n,xe)){et=1,Zl(e,sn(n,e.current)),be=null;return}}catch(r){if(i!==null)throw be=i,r;et=1,Zl(e,sn(n,e.current)),be=null;return}t.flags&32768?(fe||a===1?e=!0:fr||(xe&536870912)!==0?e=!1:(ga=e=!0,(a===2||a===9||a===3||a===6)&&(a=St.current,a!==null&&a.tag===13&&(a.flags|=16384))),x1(t,e)):Cs(t)}function Cs(e){var t=e;do{if((t.flags&32768)!==0){x1(t,ga);return}e=t.return;var n=xx(t.alternate,t,Jn);if(n!==null){be=n;return}if(t=t.sibling,t!==null){be=t;return}be=t=e}while(t!==null);et===0&&(et=5)}function x1(e,t){do{var n=yx(e.alternate,e);if(n!==null){n.flags&=32767,be=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){be=e;return}be=e=n}while(e!==null);et=6,be=null}function kf(e,t,n,a,i,r,o,l,s,u,d,c){e.cancelPendingCommit=null;do Es();while(Je!==0);if((Ae&6)!==0)throw Error(T(327));if(t!==null){if(t===e.current)throw Error(T(177));e===je&&(be=je=null,xe=0),oi=t,mn=e,On=n,_c=i,d1=a,Mx(e,t,n,o,l,s,c)}}function Mx(e,t,n,a,i,r,o){var l=t.lanes|t.childLanes;if(Oc=l,l|=ud,tb(e,n,l,a,i,r),Zi=null,(n&335544064)===n?(Ki=ax(e),a=10262):(Ki=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,_x(Ll,function(){return Fc(),null})):(e.callbackNode=null,e.callbackPriority=0),Jl=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=ue.T,ue.T=null,i=Ne.p,Ne.p=2,r=Ae,Ae|=4;try{wx(e,t,n)}finally{Ae=r,Ne.p=i,ue.T=a}}Je=1,Jl?Xi=$x(o,e.containerInfo,Ki,Lc,Hc,zx,Uc,Fc,Dx,null,null):(Lc(),Hc(),Uc())}function Dx(e){if(Je!==0){var t=mn.onRecoverableError;t(e,{componentStack:null})}}function zx(){Je===3&&(Je=0,i1(oi,mn),Je=4)}function Lc(){if(Je===1){Je=0;var e=mn,t=oi,n=On,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=ue.T,ue.T=null;var i=Ne.p;Ne.p=2;var r=Ae;Ae|=4;try{Vr=$l=!1,n1(t,e,n),n=Ic;var o=Og(e.containerInfo),l=n.focusedElem,s=n.selectionRange;if(o!==l&&l&&l.ownerDocument&&Bg(l.ownerDocument.documentElement,l)){if(s!==null&&sd(l)){var u=s.start,d=s.end;if(d===void 0&&(d=u),"selectionStart"in l)l.selectionStart=u,l.selectionEnd=Math.min(d,l.value.length);else{var c=l.ownerDocument||document,p=c&&c.defaultView||window;if(p.getSelection){var h=p.getSelection(),y=l.textContent.length,x=Math.min(s.start,y),C=s.end===void 0?x:Math.min(s.end,y);!h.extend&&x>C&&(o=C,C=x,x=o);var m=Hh(l,x),f=Hh(l,C);if(m&&f&&(h.rangeCount!==1||h.anchorNode!==m.node||h.anchorOffset!==m.offset||h.focusNode!==f.node||h.focusOffset!==f.offset)){var g=c.createRange();g.setStart(m.node,m.offset),h.removeAllRanges(),x>C?(h.addRange(g),h.extend(f.node,f.offset)):(g.setEnd(f.node,f.offset),h.addRange(g))}}}}for(c=[],h=l;h=h.parentNode;)h.nodeType===1&&c.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<c.length;l++){var b=c[l];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sr=!!qc,Ic=qc=null}finally{Ae=r,Ne.p=i,ue.T=a}}e.current=t,Je=2}}function Hc(){if(Je===2){Je=0;var e=mn,t=oi,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=ue.T,ue.T=null;var a=Ne.p;Ne.p=2;var i=Ae;Ae|=4;try{Km(e,t.alternate,t)}finally{Ae=i,Ne.p=a,ue.T=n}}Je=3}}function Uc(){if(Je===4||Je===3){Je=0;var e=Xi;Xi=null,Y0();var t=mn,n=oi,a=On,i=d1,r=(a&335544064)===a?10262:10256;if((n.subtreeFlags&r)!==0||(n.flags&r)!==0?Je=5:(Je=0,oi=mn=null,y1(t,t.pendingLanes)),r=t.pendingLanes,r===0&&(Ca=null),nd(a),n=n.stateNode,Zt&&typeof Zt.onCommitFiberRoot=="function")try{Zt.onCommitFiberRoot(xo,n,void 0,(n.current.flags&128)===128)}catch{}if(i!==null){n=ue.T,r=Ne.p,Ne.p=2,ue.T=null;try{for(var o=t.onRecoverableError,l=0;l<i.length;l++){var s=i[l];o(s.value,{componentStack:s.stack})}}finally{ue.T=n,Ne.p=r}}if(i=Zi,o=Ki,Ki=null,i!==null&&(Zi=null,o===null&&(o=[]),e!==null))for(s=0;s<i.length;s++)n=(0,i[s])(o),n!==void 0&&e.finished.finally(n);(On&3)!==0&&Es(),Hn(t),r=t.pendingLanes,(a&261930)!==0&&(r&42)!==0?t===Nl?eo++:(eo=0,Nl=t):(eo=0,Nl=null),No(0,!1)}}function y1(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Co(t)))}function Es(){return Xi!==null&&(Xi.skipTransition(),Xi=null),Lc(),Hc(),Uc(),Fc()}function Fc(){if(Je!==5)return!1;var e=mn,t=Oc;Oc=0;var n=nd(On),a=ue.T,i=Ne.p;try{Ne.p=32>n?32:n,ue.T=null,n=_c,_c=null;var r=mn,o=On;if(Je=0,oi=mn=null,On=0,(Ae&6)!==0)throw Error(T(331));var l=Ae;if(Ae|=4,s1(r.current),r1(r,r.current,o,n),Ae=l,No(0,!1),Zt&&typeof Zt.onPostCommitFiberRoot=="function")try{Zt.onPostCommitFiberRoot(xo,r)}catch{}return!0}finally{Ne.p=i,ue.T=a,y1(e,t)}}function Sf(e,t,n){t=sn(n,t),t=bc(e.stateNode,t,2),e=wa(e,t,2),e!==null&&(wo(e,2),Hn(e))}function _e(e,t,n){if(e.tag===3)Sf(e,e,n);else for(;t!==null;){if(t.tag===3){Sf(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Ca===null||!Ca.has(a))){e=sn(n,e),n=_m(2),a=wa(t,n,2),a!==null&&(Lm(n,a,t,e),wo(a,2),Hn(a));break}}t=t.return}}function Ou(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new Cx;var i=new Set;a.set(t,i)}else i=a.get(t),i===void 0&&(i=new Set,a.set(t,i));i.has(n)||(Fd=!0,i.add(n),e=Rx.bind(null,e,t,n),t.then(e,e))}function Rx(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,je===e&&(xe&n)===n&&((et===4||et===3&&(xe&62914560)===xe&&300>Xt()-ks)&&(Ae&2)===0?ar(e,0):es|=n,tr===xe&&(tr=0)),Hn(e)}function w1(e,t){t===0&&(t=dg()),e=ci(e,t),e!==null&&(wo(e,t),Hn(e))}function Bx(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),w1(e,n)}function Ox(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(T(314))}a!==null&&a.delete(t),w1(e,n)}function _x(e,t){return ed(e,t)}var ir=null,Ti=null,jc=!1,is=!1,_u=!1,va=0;function Hn(e){e!==Ti&&e.next===null&&(Ti===null?ir=Ti=e:Ti=Ti.next=e),is=!0,jc||(jc=!0,Hx())}function No(e,t){if(!_u&&is){_u=!0;do for(var n=!1,a=ir;a!==null;){if(!t)if(e!==0){var i=a.pendingLanes;if(i===0)var r=0;else{var o=a.suspendedLanes,l=a.pingedLanes;r=(1<<31-Kt(42|e)+1)-1,r&=i&~(o&~l),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,Cf(a,r))}else r=xe,r=ss(a,a===je?r:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(r&3)===0||yo(a,r)||(n=!0,Cf(a,r));a=a.next}while(n);_u=!1}}function Lx(){k1()}function k1(){is=jc=!1;var e=0;va!==0&&Yx()&&(e=va);for(var t=Xt(),n=null,a=ir;a!==null;){var i=a.next,r=S1(a,t);r===0?(a.next=null,n===null?ir=i:n.next=i,i===null&&(Ti=n)):(n=a,(e!==0||(r&3)!==0)&&(is=!0)),a=i}Je!==0&&Je!==5||No(e,!1),va!==0&&(va=0)}function S1(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,i=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var o=31-Kt(r),l=1<<o,s=i[o];s===-1?((l&n)===0||(l&a)!==0)&&(i[o]=eb(l,t)):s<=t&&(e.expiredLanes|=l),r&=~l}if(t=je,n=xe,n=ss(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Be===2||Be===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&hu(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||yo(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&hu(a),nd(n)){case 2:case 8:n=sg;break;case 32:n=Ll;break;case 268435456:n=ug;break;default:n=Ll}return a=C1.bind(null,e),n=ed(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&hu(a),e.callbackPriority=2,e.callbackNode=null,2}function C1(e,t){if(Je!==0&&Je!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Es()&&e.callbackNode!==n)return null;var a=xe;return a=ss(e,e===je?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(h1(e,a,t),S1(e,Xt()),e.callbackNode!=null&&e.callbackNode===n?C1.bind(null,e):null)}function Cf(e,t){if(Es())return null;h1(e,t,!0)}function Hx(){Xx(function(){(Ae&6)!==0?ed(lg,Lx):k1()})}function Vd(){if(va===0){var e=ni;e===0&&(e=Xo,Xo<<=1,(Xo&261888)===0&&(Xo=256)),va=e}return va}function Ef(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:gl(e)}function Ux(e,t,n,a,i){if(t==="submit"&&n&&n.stateNode===i){var r=Ef((i[jt]||null).action),o=a.submitter;o&&(t=(t=o[jt]||null)?Ef(t.formAction):o.getAttribute("formAction"),t!==null&&(r=t,o=null));var l=new cs("action","action",null,a,i);e.push({event:l,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(va!==0){var s=new FormData(i,o);mc(n,{pending:!0,data:s,method:i.method,action:r},null,s)}}else typeof r=="function"&&(l.preventDefault(),s=new FormData(i,o),mc(n,{pending:!0,data:s,method:i.method,action:r},r,s))},currentTarget:i}]})}}for(ul=0;ul<rc.length;ul++)cl=rc[ul],Af=cl.toLowerCase(),Nf=cl[0].toUpperCase()+cl.slice(1),vn(Af,"on"+Nf);var cl,Af,Nf,ul;vn(Lg,"onAnimationEnd");vn(Hg,"onAnimationIteration");vn(Ug,"onAnimationStart");vn("dblclick","onDoubleClick");vn("focusin","onFocus");vn("focusout","onBlur");vn(Zb,"onTransitionRun");vn(Kb,"onTransitionStart");vn(Wb,"onTransitionCancel");vn(Fg,"onTransitionEnd");Ji("onMouseEnter",["mouseout","mouseover"]);Ji("onMouseLeave",["mouseout","mouseover"]);Ji("onPointerEnter",["pointerout","pointerover"]);Ji("onPointerLeave",["pointerout","pointerover"]);si("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));si("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));si("onBeforeInput",["compositionend","keypress","textInput","paste"]);si("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));si("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));si("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var co="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Fx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(co));function E1(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],i=a.event;a=a.listeners;e:{var r=void 0;if(t)for(var o=a.length-1;0<=o;o--){var l=a[o],s=l.instance,u=l.currentTarget;if(l=l.listener,s!==r&&i.isPropagationStopped())break e;r=l,i.currentTarget=u;try{r(i)}catch(d){Ul(d)}i.currentTarget=null,r=s}else for(o=0;o<a.length;o++){if(l=a[o],s=l.instance,u=l.currentTarget,l=l.listener,s!==r&&i.isPropagationStopped())break e;r=l,i.currentTarget=u;try{r(i)}catch(d){Ul(d)}i.currentTarget=null,r=s}}}}function ve(e,t){var n=t[yh];n===void 0&&(n=t[yh]=new Set);var a=e+"__bubble";n.has(a)||(A1(t,e,2,!1),n.add(a))}function Lu(e,t,n){var a=0;t&&(a|=4),A1(n,e,a,t)}var dl="_reactListening"+Math.random().toString(36).slice(2);function qd(e){if(!e[dl]){e[dl]=!0,vg.forEach(function(n){n!=="selectionchange"&&(Fx.has(n)||Lu(n,!1,e),Lu(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[dl]||(t[dl]=!0,Lu("selectionchange",!1,t))}}function A1(e,t,n,a){switch(K1(t)){case 2:var i=zy;break;case 8:i=Ry;break;default:i=Zd}n=i.bind(null,t,n,e),i=void 0,!tc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Hu(e,t,n,a,i){var r=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var l=a.stateNode.containerInfo;if(l===i)break;if(o===4)for(o=a.return;o!==null;){var s=o.tag;if((s===3||s===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;l!==null;){if(o=Ya(l),o===null)return;if(s=o.tag,s===5||s===6||s===26||s===27){a=r=o;continue e}l=l.parentNode}}a=a.return}Eg(function(){var u=r,d=id(n),c=[];e:{var p=jg.get(e);if(p!==void 0){var h=cs,y=e;switch(e){case"keypress":if(vl(n)===0)break e;case"keydown":case"keyup":h=Eb;break;case"focusin":y="focus",h=xu;break;case"focusout":y="blur",h=xu;break;case"beforeblur":case"afterblur":h=xu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Th;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=hb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Db;break;case Lg:case Hg:case Ug:h=mb;break;case Fg:h=Rb;break;case"scroll":case"scrollend":h=db;break;case"wheel":h=Ob;break;case"copy":case"cut":case"paste":h=bb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Dh;break;case"submit":h=Tb;break;case"toggle":case"beforetoggle":h=Lb}var x=(t&4)!==0,C=!x&&(e==="scroll"||e==="scrollend"),m=x?p!==null?p+"Capture":null:p;x=[];for(var f=u,g;f!==null;){var b=f;if(g=b.stateNode,b=b.tag,b!==5&&b!==26&&b!==27||g===null||m===null||(b=no(f,m),b!=null&&x.push(po(f,b,g))),C)break;f=f.return}0<x.length&&(p=new h(p,y,null,n,d),c.push({event:p,listeners:x}))}}if((t&7)===0){e:{if(h=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",h&&n!==ec&&(y=n.relatedTarget||n.fromElement)&&(Ya(y)||y[cr]))break e;(p||h)&&(y=d.window===d?d:(h=d.ownerDocument)?h.defaultView||h.parentWindow:window,p?(h=n.relatedTarget||n.toElement,p=u,h=h?Ya(h):null,h!==null&&(C=bo(h),x=h.tag,h!==C||x!==5&&x!==27&&x!==6)&&(h=null)):(p=null,h=u),p!==h&&(x=Th,b="onMouseLeave",m="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(x=Dh,b="onPointerLeave",m="onPointerEnter",f="pointer"),C=p==null?y:Fr(p),g=h==null?y:Fr(h),y=new x(b,f+"leave",p,n,d),y.target=C,y.relatedTarget=g,b=null,Ya(d)===u&&(x=new x(m,f+"enter",h,n,d),x.target=g,x.relatedTarget=C,b=x),C=b,x=p&&h?qu(p,h,jx):null,p!==null&&Tf(c,y,p,x,!1),h!==null&&C!==null&&Tf(c,C,h,x,!0)))}e:{if(p=u?Fr(u):window,h=p.nodeName&&p.nodeName.toLowerCase(),h==="select"||h==="input"&&p.type==="file")var w=Oh;else if(Bh(p))if(zg)w=Yb;else{w=Gb;var M=Ib}else h=p.nodeName,!h||h.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?u&&ad(u.elementType)&&(w=Oh):w=Pb;if(w&&(w=w(e,u))){Dg(c,w,n,d);break e}M&&M(e,p,u)}switch(M=u?Fr(u):window,e){case"focusin":(Bh(M)||M.contentEditable==="true")&&(Oi=M,ac=u,Gr=null);break;case"focusout":Gr=ac=Oi=null;break;case"mousedown":ic=!0;break;case"contextmenu":case"mouseup":case"dragend":ic=!1,Uh(c,n,d);break;case"selectionchange":if(Xb)break;case"keydown":case"keyup":Uh(c,n,d)}var D;if(ld)e:{switch(e){case"compositionstart":var z="onCompositionStart";break e;case"compositionend":z="onCompositionEnd";break e;case"compositionupdate":z="onCompositionUpdate";break e}z=void 0}else Bi?Tg(e,n)&&(z="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(z="onCompositionStart");z&&(Ng&&n.locale!=="ko"&&(Bi||z!=="onCompositionStart"?z==="onCompositionEnd"&&Bi&&(D=Ag()):(ha=d,rd="value"in ha?ha.value:ha.textContent,Bi=!0)),M=rs(u,z),0<M.length&&(z=new Mh(z,e,null,n,d),c.push({event:z,listeners:M}),D?z.data=D:(D=Mg(n),D!==null&&(z.data=D)))),(D=Ub?Fb(e,n):jb(e,n))&&(z=rs(u,"onBeforeInput"),0<z.length&&(M=new Mh("onBeforeInput","beforeinput",null,n,d),c.push({event:M,listeners:z}),M.data=D)),Ux(c,e,u,n,d)}E1(c,t)})}function po(e,t,n){return{instance:e,listener:t,currentTarget:n}}function rs(e,t){for(var n=t+"Capture",a=[];e!==null;){var i=e,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=no(e,n),i!=null&&a.unshift(po(e,i,r)),i=no(e,t),i!=null&&a.push(po(e,i,r))),e.tag===3)return a;e=e.return}return[]}function jx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Tf(e,t,n,a,i){for(var r=t._reactName,o=[];n!==null&&n!==a;){var l=n,s=l.alternate,u=l.stateNode;if(l=l.tag,s!==null&&s===a)break;l!==5&&l!==26&&l!==27||u===null||(s=u,i?(u=no(n,r),u!=null&&o.unshift(po(n,u,s))):i||(u=no(n,r),u!=null&&o.push(po(n,u,s)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Vx=/\r\n?/g,qx=/\u0000|\uFFFD/g;function Mf(e){return(typeof e=="string"?e:""+e).replace(Vx,`
`).replace(qx,"")}function N1(e,t){return t=Mf(t),Mf(e)===t}function Oe(e,t,n,a,i,r){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||$i(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&$i(e,""+a);else return;break;case"className":Wo(e,"class",a);break;case"tabIndex":Wo(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Wo(e,n,a);break;case"style":Cg(e,a,r);return;case"data":if(t!=="object"){Wo(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=gl(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(t!=="input"&&Oe(e,t,"name",i.name,i,null),Oe(e,t,"formEncType",i.formEncType,i,null),Oe(e,t,"formMethod",i.formMethod,i,null),Oe(e,t,"formTarget",i.formTarget,i,null)):(Oe(e,t,"encType",i.encType,i,null),Oe(e,t,"method",i.method,i,null),Oe(e,t,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=gl(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Dn);return;case"onScroll":a!=null&&ve("scroll",e);return;case"onScrollEnd":a!=null&&ve("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(T(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(T(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=gl(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":ve("beforetoggle",e),ve("toggle",e),fl(e,"popover",a);break;case"xlinkActuate":Vn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Vn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Vn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Vn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Vn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Vn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Vn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Vn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Vn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":fl(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=ub.get(n)||n,fl(e,n,a);else return}ke=!0}function Vc(e,t,n,a,i,r){switch(n){case"style":Cg(e,a,r);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(T(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(T(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")$i(e,a);else if(typeof a=="number"||typeof a=="bigint")$i(e,""+a);else return;break;case"onScroll":a!=null&&ve("scroll",e);return;case"onScrollEnd":a!=null&&ve("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Dn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!bg.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),r=n.slice(2,i?n.length-7:void 0),t=e[jt]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(r,t,i),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(r,a,i);break e}ke=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):fl(e,n,a)}return}ke=!0}function kt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ve("error",e),ve("load",e);var a=!1,i=!1,r;for(r in n)if(n.hasOwnProperty(r)){var o=n[r];if(o!=null)switch(r){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(T(137,t));default:Oe(e,t,r,o,n,null)}}i&&Oe(e,t,"srcSet",n.srcSet,n,null),a&&Oe(e,t,"src",n.src,n,null);return;case"input":ve("invalid",e);var l=r=o=i=null,s=null,u=null;for(a in n)if(n.hasOwnProperty(a)){var d=n[a];if(d!=null)switch(a){case"name":i=d;break;case"type":o=d;break;case"checked":s=d;break;case"defaultChecked":u=d;break;case"value":r=d;break;case"defaultValue":l=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(T(137,t));break;default:Oe(e,t,a,d,n,null)}}wg(e,r,l,s,u,o,i,!1);return;case"select":ve("invalid",e),a=o=r=null;for(i in n)if(n.hasOwnProperty(i)&&(l=n[i],l!=null))switch(i){case"value":r=l;break;case"defaultValue":o=l;break;case"multiple":a=l;default:Oe(e,t,i,l,n,null)}t=r,n=o,e.multiple=!!a,t!=null?qi(e,!!a,t,!1):n!=null&&qi(e,!!a,n,!0);return;case"textarea":ve("invalid",e),r=i=a=null;for(o in n)if(n.hasOwnProperty(o)&&(l=n[o],l!=null))switch(o){case"value":a=l;break;case"defaultValue":i=l;break;case"children":r=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(T(91));break;default:Oe(e,t,o,l,n,null)}Sg(e,a,i,r);return;case"option":for(s in n)if(n.hasOwnProperty(s)&&(a=n[s],a!=null))switch(s){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Oe(e,t,s,a,n,null)}return;case"dialog":ve("beforetoggle",e),ve("toggle",e),ve("cancel",e),ve("close",e);break;case"iframe":case"object":ve("load",e);break;case"video":case"audio":for(a=0;a<co.length;a++)ve(co[a],e);break;case"image":ve("error",e),ve("load",e);break;case"details":ve("toggle",e);break;case"embed":case"source":case"link":ve("error",e),ve("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(a=n[u],a!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(T(137,t));default:Oe(e,t,u,a,n,null)}return;default:if(ad(t)){for(d in n)n.hasOwnProperty(d)&&(a=n[d],a!==void 0&&Vc(e,t,d,a,n,void 0));return}}for(l in n)n.hasOwnProperty(l)&&(a=n[l],a!=null&&Oe(e,t,l,a,n,null))}var Ix={};function Gx(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,o=null,l=null,s=null,u=null,d=null;for(h in n){var c=n[h];if(n.hasOwnProperty(h)&&c!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":s=c;default:a.hasOwnProperty(h)||Oe(e,t,h,null,a,c)}}for(var p in a){var h=a[p];if(c=n[p],a.hasOwnProperty(p)&&(h!=null||c!=null))switch(p){case"type":h!==c&&(ke=!0),r=h;break;case"name":h!==c&&(ke=!0),i=h;break;case"checked":h!==c&&(ke=!0),u=h;break;case"defaultChecked":h!==c&&(ke=!0),d=h;break;case"value":h!==c&&(ke=!0),o=h;break;case"defaultValue":h!==c&&(ke=!0),l=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(T(137,t));break;default:h!==c&&Oe(e,t,p,h,a,c)}}$u(e,o,l,s,u,d,r,i);return;case"select":h=o=l=p=null;for(r in n)if(s=n[r],n.hasOwnProperty(r)&&s!=null)switch(r){case"value":break;case"multiple":h=s;default:a.hasOwnProperty(r)||Oe(e,t,r,null,a,s)}for(i in a)if(r=a[i],s=n[i],a.hasOwnProperty(i)&&(r!=null||s!=null))switch(i){case"value":r!==s&&(ke=!0),p=r;break;case"defaultValue":r!==s&&(ke=!0),l=r;break;case"multiple":r!==s&&(ke=!0),o=r;default:r!==s&&Oe(e,t,i,r,a,s)}t=l,n=o,a=h,p!=null?qi(e,!!n,p,!1):!!a!=!!n&&(t!=null?qi(e,!!n,t,!0):qi(e,!!n,n?[]:"",!1));return;case"textarea":h=p=null;for(l in n)if(i=n[l],n.hasOwnProperty(l)&&i!=null&&!a.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:Oe(e,t,l,null,a,i)}for(o in a)if(i=a[o],r=n[o],a.hasOwnProperty(o)&&(i!=null||r!=null))switch(o){case"value":i!==r&&(ke=!0),p=i;break;case"defaultValue":i!==r&&(ke=!0),h=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(T(91));break;default:i!==r&&Oe(e,t,o,i,a,r)}kg(e,p,h);return;case"option":for(var y in n)if(p=n[y],n.hasOwnProperty(y)&&p!=null&&!a.hasOwnProperty(y))switch(y){case"selected":e.selected=!1;break;default:Oe(e,t,y,null,a,p)}for(s in a)if(p=a[s],h=n[s],a.hasOwnProperty(s)&&p!==h&&(p!=null||h!=null))switch(s){case"selected":p!==h&&(ke=!0),e.selected=p&&typeof p!="function"&&typeof p!="symbol";break;default:Oe(e,t,s,p,a,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)p=n[x],n.hasOwnProperty(x)&&p!=null&&!a.hasOwnProperty(x)&&Oe(e,t,x,null,a,p);for(u in a)if(p=a[u],h=n[u],a.hasOwnProperty(u)&&p!==h&&(p!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(T(137,t));break;default:Oe(e,t,u,p,a,h)}return;default:if(ad(t)){for(var C in n)p=n[C],n.hasOwnProperty(C)&&p!==void 0&&!a.hasOwnProperty(C)&&Vc(e,t,C,void 0,a,p);for(d in a)p=a[d],h=n[d],!a.hasOwnProperty(d)||p===h||p===void 0&&h===void 0||Vc(e,t,d,p,a,h);return}}for(var m in n)p=n[m],n.hasOwnProperty(m)&&p!=null&&!a.hasOwnProperty(m)&&Oe(e,t,m,null,a,p);for(c in a)p=a[c],h=n[c],!a.hasOwnProperty(c)||p===h||p==null&&h==null||Oe(e,t,c,p,a,h)}function Df(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Px(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var i=n[a],r=i.transferSize,o=i.initiatorType,l=i.duration;if(r&&l&&Df(o)){for(o=0,l=i.responseEnd,a+=1;a<n.length;a++){var s=n[a],u=s.startTime;if(u>l)break;var d=s.transferSize,c=s.initiatorType;d&&Df(c)&&(s=s.responseEnd,o+=d*(s<l?1:(l-u)/(s-u)))}if(--a,t+=8*(r+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var qc=null,Ic=null;function ho(e){return e.nodeType===9?e:e.ownerDocument}function zf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function T1(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function M1(e,t,n,a){return n=ho(n).createElement(e),n[bt]=a,n[jt]=t,kt(n,e,t),gt(n),n}function Gc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Uu=null;function Yx(){var e=window.event;return e&&e.type==="popstate"?e===Uu?!1:(Uu=e,!0):(Uu=null,!1)}var Id=typeof setTimeout=="function"?setTimeout:void 0,Qx=typeof clearTimeout=="function"?clearTimeout:void 0,Rf=typeof Promise=="function"?Promise:void 0,Bf=typeof requestAnimationFrame=="function"?requestAnimationFrame:Id,Xx=typeof queueMicrotask=="function"?queueMicrotask:typeof Rf<"u"?function(e){return Rf.resolve(null).then(e).catch(Zx)}:Id;function Zx(e){setTimeout(function(){throw e})}function Oa(e){return e==="head"}function Of(e,t){var n=t,a=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(i),ur(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")ju(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,ju(n);for(var r=n.firstChild;r;){var o=r.nextSibling,l=r.nodeName;r[ko]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=o}}else n==="body"&&ju(e.ownerDocument.body);n=i}while(n);ur(t)}function _f(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function D1(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var i=a=0;i<t.length;i++){var r=t[i];0<r.width&&0<r.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function z1(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function R1(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Pc(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return R1(t,n,e)}function Kx(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return R1(t,n,e)}function Wx(e){return e.documentElement.clientHeight}function Jx(e){this.addEventListener("load",e),this.addEventListener("error",e)}function $x(e,t,n,a,i,r,o,l,s){var u=t.nodeType===9?t:t.ownerDocument;try{var d=u.startViewTransition({update:function(){var p=u.defaultView,h=p.navigation&&p.navigation.transition,y=u.fonts.status;a();var x=[];if(y==="loaded"&&(Wx(u),u.fonts.status==="loading"&&x.push(u.fonts.ready)),y=x.length,e!==null)for(var C=e.suspenseyImages,m=0,f=0;f<C.length;f++){var g=C[f];if(!g.complete){var b=g.getBoundingClientRect();if(0<b.bottom&&0<b.right&&b.top<p.innerHeight&&b.left<p.innerWidth){if(m+=G1(g),m>Dl){x.length=y;break}g=new Promise(Jx.bind(g)),x.push(g)}}}if(0<x.length)return p=Promise.race([Promise.all(x),new Promise(function(w){return setTimeout(w,500)})]).then(i,i),(h?Promise.allSettled([h.finished,p]):p).then(r,r);if(i(),h)return h.finished.then(r,r);r()},types:n});u.__reactViewTransition=d;var c=[];return d.ready.then(function(){for(var p=u.documentElement.getAnimations({subtree:!0}),h=0;h<p.length;h++){var y=p[h],x=y.effect,C=x.pseudoElement;if(C!=null&&C.startsWith("::view-transition")){c.push(y),y=x.getKeyframes();for(var m=C=void 0,f=!0,g=0;g<y.length;g++){var b=y[g],w=b.width;if(C===void 0)C=w;else if(C!==w){f=!1;break}if(w=b.height,m===void 0)m=w;else if(m!==w){f=!1;break}delete b.width,delete b.height,b.transform==="none"&&delete b.transform}f&&C!==void 0&&m!==void 0&&(x.setKeyframes(y),f=getComputedStyle(x.target,x.pseudoElement),f.width!==C||f.height!==m)&&(f=y[0],f.width=C,f.height=m,f=y[y.length-1],f.width=C,f.height=m,x.setKeyframes(y))}}o()},function(p){u.__reactViewTransition===d&&(u.__reactViewTransition=null);try{if(typeof p=="object"&&p!==null)switch(p.name){case"InvalidStateError":(p.message==="View transition was skipped because document visibility state is hidden."||p.message==="Skipping view transition because document visibility state has become hidden."||p.message==="Skipping view transition because viewport size changed."||p.message==="Transition was aborted because of invalid state")&&(p=null)}p!==null&&s(p)}finally{a(),i(),o()}}),d.finished.finally(function(){for(var p=0;p<c.length;p++)c[p].cancel();u.__reactViewTransition===d&&(u.__reactViewTransition=null),l()}),d}catch{return a(),i(),o(),null}}function Qa(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Qa.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ve({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Qa.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],i=0;i<n.length;i++){var r=n[i].effect;r!==null&&r.target===e&&r.pseudoElement===t&&a.push(n[i])}return a};Qa.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function B1(e){return{name:e,group:new Qa("group",e),imagePair:new Qa("image-pair",e),old:new Qa("old",e),new:new Qa("new",e)}}function $t(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}$t.prototype.addEventListener=function(e,t,n){var a=null,i=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(O1(r,e,t,n)===-1){var o=this,l=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(l=function(s){o.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),a!==null&&(i=o.removeEventListener.bind(o,e,t,n),a.addEventListener("abort",i,{once:!0}),i=a.removeEventListener.bind(a,"abort",i)),a=rr(n),r.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:l,cleanup:i}),Ft(this._fragmentFiber.child,!1,ey,e,l,a)}this._eventListeners=r}};function ey(e,t,n,a){return ut(e).addEventListener(t,n,a),!1}$t.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=O1(a,e,t,n),t!==-1)){var i=a[t];n=i.attachedListener;var r=i.cleanup;i=rr(i.optionsOrUseCapture),Ft(this._fragmentFiber.child,!1,ty,e,n,i),a.splice(t,1),r!==null&&r()}};function ty(e,t,n,a){return ut(e).removeEventListener(t,n,a),!1}function rr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Lf(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function O1(e,t,n,a){if(e.length===0)return-1;a=Lf(a);for(var i=0;i<e.length;i++){var r=e[i];if(r.type===t&&r.listener===n&&Lf(r.optionsOrUseCapture)===a)return i}return-1}$t.prototype.dispatchEvent=function(e){var t=li(this._fragmentFiber);if(t===null)return!0;t=ut(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var i=0;i<n.length;i++){var r=n[i];a.addEventListener(r.type,r.attachedListener,rr(r.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(i=0;i<n.length;i++)r=n[i],a.removeEventListener(r.type,r.attachedListener,rr(r.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};$t.prototype.focus=function(e){Ft(this._fragmentFiber.child,!0,_1,e,void 0,void 0)};function _1(e,t){return e.tag===6?!1:(e=ut(e),hy(e,t))}$t.prototype.focusLast=function(e){var t=[];Ft(this._fragmentFiber.child,!0,Gd,t,void 0,void 0);for(var n=t.length-1;0<=n&&!_1(t[n],e);n--);};function Gd(e,t){return t.push(e),!1}$t.prototype.blur=function(){var e=li(this._fragmentFiber);e!==null&&(e=ut(e),e=ho(e).activeElement,e!==null&&Ft(this._fragmentFiber.child,!1,ny,e,void 0,void 0))};function ny(e,t){return e.tag===6?!1:(e=ut(e),e===t||e.contains(t)?(t.blur(),!0):!1)}$t.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Ft(this._fragmentFiber.child,!1,ay,e,void 0,void 0)};function ay(e,t){return e.tag===6||(e=ut(e),t.observe(e)),!1}$t.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Ft(this._fragmentFiber.child,!1,iy,e,void 0,void 0);for(var n=t=0;n<gn.length;n++){var a=gn[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):gn[t++]=a}gn.length=t}};function iy(e,t){return e.tag===6||(e=ut(e),t.unobserve(e)),!1}var gn=[],Fu=!1;function ry(e,t,n){gn.push({fragmentInstance:e,observer:t,instance:n}),Fu||(Fu=!0,fy(function(){Fu=!1;var a=gn;gn=[];for(var i=0;i<a.length;i++){var r=a[i];r.observer.unobserve(r.instance)}}))}$t.prototype.getClientRects=function(){var e=[];return Ft(this._fragmentFiber.child,!1,oy,e,void 0,void 0),e};function oy(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=ut(e),t.push.apply(t,e.getClientRects());return!1}$t.prototype.getRootNode=function(e){var t=li(this._fragmentFiber);return t===null?this:ut(t).getRootNode(e)};$t.prototype.compareDocumentPosition=function(e){var t=li(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Ft(this._fragmentFiber.child,!1,Gd,n,void 0,void 0);var a=ut(t);if(n.length===0){if(n=a,fh(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=a=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=ag(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=ut(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=ut(n[0]),i=ut(n[n.length-1]);var r=fh(this._fragmentFiber)?t.parentElement:a;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),l=i.compareDocumentPosition(e),s=o&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=a&&r&&o&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||r&&i===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!r&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||ly(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function ly(e,t,n,a,i){var r=Ya(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){n=!0;break e}r=r.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=i.ownerDocument,i===r||i===r.documentElement||i===r.body;e:{for(r=t,t=li(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===n)&&(t=qu(n,r,gh),t===null?t=!1:(Ft(t,!0,H0,r,n),r=Mi,Mi=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===a)&&(t=qu(a,r,gh),t===null?t=!1:(Ft(t,!0,U0,r,a),r=Mi,Vu=Mi=null,t=r!==null)),t):!1}function Hf(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}$t.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(T(566));var t=[];Ft(this._fragmentFiber.child,!1,Gd,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=ag(this._fragmentFiber);if(a=n?a[1]||a[0]||li(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=ut(a),Hf(e,n);return}if(a=ut(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var i=t[a];i.tag===6?(i=ut(i),Hf(i,n)):ut(i).scrollIntoView(e),a+=n?-1:1}};function sy(e,t){return e=ut(e),L1(e,t),!1}function L1(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function H1(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.addEventListener(i.type,i.attachedListener,rr(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){for(var o=0,l=0;l<gn.length;l++){var s=gn[l];(s.fragmentInstance!==t||s.observer!==r||s.instance!==e)&&(gn[o++]=s)}gn.length=o,r.observe(e)}),L1(e,t))}function uy(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.removeEventListener(i.type,i.attachedListener,rr(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){typeof r.rootMargin=="string"?ry(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Yc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Yc(n),us(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function cy(e,t,n,a){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[ko])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=cn(e.nextSibling),e===null)break}return null}function dy(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=cn(e.nextSibling),e===null))return null;return e}function U1(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=cn(e.nextSibling),e===null))return null;return e}function Qc(e){return e.data==="$?"||e.data==="$~"}function Pd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function py(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function cn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Xc=null;function Uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return cn(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Ff(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function hy(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function fy(e){Bf(function(){Bf(function(t){return e(t)})})}function F1(e,t,n){switch(t=ho(n),e){case"html":if(e=t.documentElement,!e)throw Error(T(452));return e;case"head":if(e=t.head,!e)throw Error(T(453));return e;case"body":if(e=t.body,!e)throw Error(T(454));return e;default:throw Error(T(451))}}function j1(e,t,n){for(var a in n){var i=n[a];n.hasOwnProperty(a)&&i!=null&&Oe(e,t,a,null,Ix,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Dn&&(e.onclick=null),us(e)}function ju(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);us(e)}var dn=new Map,jf=new Set;function fo(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var ta=Ne.d;Ne.d={f:gy,r:my,D:vy,C:by,L:xy,m:yy,X:ky,S:wy,M:Sy};function gy(){var e=ta.f(),t=Ss();return e||t}function my(e){var t=dr(e);t!==null&&t.tag===5&&t.type==="form"?Cm(t):ta.r(e)}var gr=typeof document>"u"?null:document;function V1(e,t,n){var a=gr;if(a&&typeof t=="string"&&t){var i=ln(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),jf.has(i)||(jf.add(i),e={rel:e,crossOrigin:n,href:t},a.querySelector(i)===null&&(t=a.createElement("link"),kt(t,"link",e),gt(t),a.head.appendChild(t)))}}function vy(e){ta.D(e),V1("dns-prefetch",e,null)}function by(e,t){ta.C(e,t),V1("preconnect",e,t)}function xy(e,t,n){ta.L(e,t,n);var a=gr;if(a&&e&&t){var i='link[rel="preload"][as="'+ln(t)+'"]';t==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+ln(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+ln(n.imageSizes)+'"]')):i+='[href="'+ln(e)+'"]';var r=i;switch(t){case"style":r=or(e);break;case"script":r=mr(e)}if(!(dn.has(r)||(e=Ve({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),dn.set(r,e),a.querySelector(i)!==null||t==="style"&&a.querySelector(To(r))||t==="script"&&a.querySelector(Mo(r))))){var o=a.createElement("link");kt(o,"link",e),t==="style"&&(o[Hl]=!0,o.onload=o.onerror=function(){mg(o)}),gt(o),a.head.appendChild(o)}}}function yy(e,t){ta.m(e,t);var n=gr;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+ln(a)+'"][href="'+ln(e)+'"]',r=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=mr(e)}if(!dn.has(r)&&(e=Ve({rel:"modulepreload",href:e},t),dn.set(r,e),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Mo(r)))return}a=n.createElement("link"),kt(a,"link",e),gt(a),n.head.appendChild(a)}}}function wy(e,t,n){ta.S(e,t,n);var a=gr;if(a&&e){var i=Vi(a).hoistableStyles,r=or(e);t=t||"default";var o=i.get(r);if(!o){var l={loading:0,preload:null};if(o=a.querySelector(To(r)))l.loading=5;else{e=Ve({rel:"stylesheet",href:e,"data-precedence":t},n),(n=dn.get(r))&&Yd(e,n);var s=o=a.createElement("link");gt(s),kt(s,"link",e),s._p=new Promise(function(u,d){s.onload=u,s.onerror=d}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,Tl(o,t,a)}o={type:"stylesheet",instance:o,count:1,state:l},i.set(r,o)}}}function ky(e,t){ta.X(e,t);var n=gr;if(n&&e){var a=Vi(n).hoistableScripts,i=mr(e),r=a.get(i);r||(r=n.querySelector(Mo(i)),r||(e=Ve({src:e,async:!0},t),(t=dn.get(i))&&Qd(e,t),r=n.createElement("script"),gt(r),kt(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function Sy(e,t){ta.M(e,t);var n=gr;if(n&&e){var a=Vi(n).hoistableScripts,i=mr(e),r=a.get(i);r||(r=n.querySelector(Mo(i)),r||(e=Ve({src:e,async:!0,type:"module"},t),(t=dn.get(i))&&Qd(e,t),r=n.createElement("script"),gt(r),kt(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function Vf(e,t,n,a){var i=(i=ba.current)?fo(i):null;if(!i)throw Error(T(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=or(n.href),t=Vi(i).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=or(n.href);var r=Vi(i).hoistableStyles,o=r.get(e);if(o||(i=i.ownerDocument||i,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,o),(r=i.querySelector(To(e)))?r._p||(o.instance=r,o.state.loading=5):(r=dn.get(e),r||(r={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},dn.set(e,r)),Cy(i,e,r,o.state))),t&&a===null)throw Error(T(528,""));return o}if(t&&a!==null)throw Error(T(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=mr(n),t=Vi(i).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(T(444,e))}}function or(e){return'href="'+ln(e)+'"'}function To(e){return'link[rel="stylesheet"]['+e+"]"}function q1(e){return Ve({},e,{"data-precedence":e.precedence,precedence:null})}function Cy(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Hl]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[Hl]=!0,t.onload=t.onerror=mg.bind(null,t),kt(t,"link",n),gt(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function mr(e){return'[src="'+ln(e)+'"]'}function Mo(e){return"script[async]"+e}function qf(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+ln(n.href)+'"]');if(a)return t.instance=a,gt(a),a;var i=Ve({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),gt(a),kt(a,"style",i),Tl(a,n.precedence,e),t.instance=a;case"stylesheet":i=or(n.href);var r=e.querySelector(To(i));if(r)return t.state.loading|=4,t.instance=r,gt(r),r;a=q1(n),(i=dn.get(i))&&Yd(a,i),r=(e.ownerDocument||e).createElement("link"),gt(r);var o=r;return o._p=new Promise(function(l,s){o.onload=l,o.onerror=s}),kt(r,"link",a),t.state.loading|=4,Tl(r,n.precedence,e),t.instance=r;case"script":return r=mr(n.src),(i=e.querySelector(Mo(r)))?(t.instance=i,gt(i),i):(a=n,(i=dn.get(r))&&(a=Ve({},n),Qd(a,i)),e=e.ownerDocument||e,i=e.createElement("script"),gt(i),kt(i,"link",a),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(T(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Tl(a,n.precedence,e));return t.instance}function Tl(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,r=i,o=0;o<a.length;o++){var l=a[o];if(l.dataset.precedence===t)r=l;else if(r!==i)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Yd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Qd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Ml=null;function If(e,t,n){if(Ml===null){var a=new Map,i=Ml=new Map;i.set(n,a)}else i=Ml,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var r=n[i];if(!(r[ko]||r[bt]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var o=r.getAttribute(t)||"";o=e+o;var l=a.get(o);l?l.push(r):a.set(o,[r])}}return a}function Zc(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Ey(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Gf(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function I1(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function G1(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Pf(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=G1(t),e.suspenseyImages.push(t)),e=Ty.bind(e),t.decode().then(e,e))}function Ay(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=or(a.href),r=t.querySelector(To(i));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=go.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=r,gt(r);return}r=t.ownerDocument||t,a=q1(a),(i=dn.get(i))&&Yd(a,i),r=r.createElement("link"),gt(r);var o=r;o._p=new Promise(function(l,s){o.onload=l,o.onerror=s}),kt(r,"link",a),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=go.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Dl=0;function Ny(e,t){return e.stylesheets&&e.count===0&&zl(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&zl(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&Dl===0&&(Dl=62500*Px());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&zl(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Dl?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function P1(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)zl(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function go(){this.count--,P1(this)}function Ty(){this.imgCount--,P1(this)}var os=null;function zl(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,os=new Map,t.forEach(My,e),os=null,go.call(e))}function My(e,t){if(!(t.state.loading&4)){var n=os.get(e);if(n)var a=n.get(null);else{n=new Map,os.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var o=i[r];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(n.set(o.dataset.precedence,o),a=o)}a&&n.set(null,a)}i=t.instance,o=i.getAttribute("data-precedence"),r=n.get(o)||a,r===a&&n.set(null,i),n.set(o,i),this.count++,a=go.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),r?r.parentNode.insertBefore(i,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var lr={$$typeof:Mn,Provider:null,Consumer:null,_currentValue:Xa,_currentValue2:Xa,_threadCount:0};function Dy(e,t,n,a,i,r,o,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fu(0),this.hiddenUpdates=fu(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function Y1(e,t,n,a,i,r,o,l,s,u,d,c){return e=new Dy(e,t,n,o,s,u,d,c,l),t=1,r===!0&&(t|=24),r=Ht(3,null,null,t),e.current=r,r.stateNode=e,t=hd(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:a,isDehydrated:n,cache:t},md(r),e}function Q1(e){return e?(e=Hi,e):Hi}function X1(e,t,n,a,i,r){i=Q1(i),a.context===null?a.context=i:a.pendingContext=i,a=ya(t),a.payload={element:n},r=r===void 0?null:r,r!==null&&(a.callback=r),n=wa(e,a,t),n!==null&&(Ut(n,e,t),Yr(n,e,t))}function Yf(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Xd(e,t){Yf(e,t),(e=e.alternate)&&Yf(e,t)}function Z1(e){if(e.tag===13||e.tag===31){var t=ci(e,67108864);t!==null&&Ut(t,e,67108864),Xd(e,67108864)}}function Qf(e){if(e.tag===13||e.tag===31){var t=Wt();t=td(t);var n=ci(e,t);n!==null&&Ut(n,e,t),Xd(e,t)}}var sr=!0;function zy(e,t,n,a){var i=ue.T;ue.T=null;var r=Ne.p;try{Ne.p=2,Zd(e,t,n,a)}finally{Ne.p=r,ue.T=i}}function Ry(e,t,n,a){var i=ue.T;ue.T=null;var r=Ne.p;try{Ne.p=8,Zd(e,t,n,a)}finally{Ne.p=r,ue.T=i}}function Zd(e,t,n,a){if(sr){var i=Kc(a);if(i===null)Hu(e,t,a,ls,n),Xf(e,a);else if(Oy(i,e,t,n,a))a.stopPropagation();else if(Xf(e,a),t&4&&-1<By.indexOf(e)){for(;i!==null;){var r=dr(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var o=Ia(r.pendingLanes);if(o!==0){var l=r;for(l.pendingLanes|=2,l.entangledLanes|=2;o;){var s=1<<31-Kt(o);l.entanglements[1]|=s,o&=~s}Hn(r),(Ae&6)===0&&(ts=Xt()+500,No(0,!1))}}break;case 31:case 13:l=ci(r,2),l!==null&&Ut(l,r,2),Ss(),Xd(r,2)}if(r=Kc(a),r===null&&Hu(e,t,a,ls,n),r===i)break;i=r}i!==null&&a.stopPropagation()}else Hu(e,t,a,null,n)}}function Kc(e){return e=id(e),Kd(e)}var ls=null;function Kd(e){if(ls=null,e=Ya(e),e!==null){var t=bo(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=eg(t),e!==null)return e;e=null}else if(n===31){if(e=tg(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return ls=e,null}function K1(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Q0()){case lg:return 2;case sg:return 8;case Ll:case X0:return 32;case ug:return 268435456;default:return 32}default:return 32}}var Wc=!1,Ea=null,Aa=null,Na=null,mo=new Map,vo=new Map,da=[],By="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Xf(e,t){switch(e){case"focusin":case"focusout":Ea=null;break;case"dragenter":case"dragleave":Aa=null;break;case"mouseover":case"mouseout":Na=null;break;case"pointerover":case"pointerout":mo.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":vo.delete(t.pointerId)}}function _r(e,t,n,a,i,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:r,targetContainers:[i]},t!==null&&(t=dr(t),t!==null&&Z1(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Oy(e,t,n,a,i){switch(t){case"focusin":return Ea=_r(Ea,e,t,n,a,i),!0;case"dragenter":return Aa=_r(Aa,e,t,n,a,i),!0;case"mouseover":return Na=_r(Na,e,t,n,a,i),!0;case"pointerover":var r=i.pointerId;return mo.set(r,_r(mo.get(r)||null,e,t,n,a,i)),!0;case"gotpointercapture":return r=i.pointerId,vo.set(r,_r(vo.get(r)||null,e,t,n,a,i)),!0}return!1}function W1(e){var t=Ya(e.target);if(t!==null){var n=bo(t);if(n!==null){if(t=n.tag,t===13){if(t=eg(n),t!==null){e.blockedOn=t,xh(e.priority,function(){Qf(n)});return}}else if(t===31){if(t=tg(n),t!==null){e.blockedOn=t,xh(e.priority,function(){Qf(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Rl(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Kc(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);ec=a,n.target.dispatchEvent(a),ec=null}else return t=dr(n),t!==null&&Z1(t),e.blockedOn=n,!1;t.shift()}return!0}function Zf(e,t,n){Rl(e)&&n.delete(t)}function _y(){Wc=!1,Ea!==null&&Rl(Ea)&&(Ea=null),Aa!==null&&Rl(Aa)&&(Aa=null),Na!==null&&Rl(Na)&&(Na=null),mo.forEach(Zf),vo.forEach(Zf)}function pl(e,t){e.blockedOn===t&&(e.blockedOn=null,Wc||(Wc=!0,ct.unstable_scheduleCallback(ct.unstable_NormalPriority,_y)))}var hl=null;function Kf(e){hl!==e&&(hl=e,ct.unstable_scheduleCallback(ct.unstable_NormalPriority,function(){hl===e&&(hl=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],i=e[t+2];if(typeof a!="function"){if(Kd(a||n)===null)continue;break}var r=dr(n);r!==null&&(e.splice(t,3),t-=3,mc(r,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function ur(e){function t(s){return pl(s,e)}Ea!==null&&pl(Ea,e),Aa!==null&&pl(Aa,e),Na!==null&&pl(Na,e),mo.forEach(t),vo.forEach(t);for(var n=0;n<da.length;n++){var a=da[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<da.length&&(n=da[0],n.blockedOn===null);)W1(n),n.blockedOn===null&&da.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],r=n[a+1],o=i[jt]||null;if(typeof r=="function")o||Kf(n);else if(o){var l=null;if(r&&r.hasAttribute("formAction")){if(i=r,o=r[jt]||null)l=o.formAction;else if(Kd(i)!==null)continue}else l=o.action;typeof l=="function"?n[a+1]=l:(n.splice(a,3),a-=3),Kf(n)}}}function J1(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(o){return i=o})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function Wd(e){this._internalRoot=e}As.prototype.render=Wd.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(T(409));var n=t.current,a=Wt();X1(n,a,e,t,null,null)};As.prototype.unmount=Wd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;X1(e.current,2,null,e,null,null),Ss(),t[cr]=null}};function As(e){this._internalRoot=e}As.prototype.unstable_scheduleHydration=function(e){if(e){var t=gg();e={blockedOn:null,target:e,priority:t};for(var n=0;n<da.length&&t!==0&&t<da[n].priority;n++);da.splice(n,0,e),n===0&&W1(e)}};var Wf=Jf.version;if(Wf!=="19.3.1")throw Error(T(527,Wf,"19.3.1"));Ne.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(T(188)):(e=Object.keys(e).join(","),Error(T(268,e)));return e=L0(t),e=e!==null?ng(e):null,e=e===null?null:e.stateNode,e};var Ly={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ue,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Lr=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Lr.isDisabled&&Lr.supportsFiber))try{xo=Lr.inject(Ly),Zt=Lr}catch{}var Lr;Ns.createRoot=function(e,t){if(!$f(e))throw Error(T(299));var n=!1,a="",i=Rm,r=Bm,o=Om;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Y1(e,1,!1,null,null,n,a,null,i,r,o,J1),e[cr]=t.current,qd(e),new Wd(t)};Ns.hydrateRoot=function(e,t,n){if(!$f(e))throw Error(T(299));var a=!1,i="",r=Rm,o=Bm,l=Om,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(o=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=Y1(e,1,!0,t,n??null,a,i,s,r,o,l,J1),t.context=Q1(null),n=t.current,a=Wt(),a=td(a),i=ya(a),i.callback=null,wa(n,i,a),n=a,t.current.lanes=n,wo(t,n),Hn(t),e[cr]=t.current,qd(e),new As(t)};Ns.version="19.3.1"});var nv=kn((_w,tv)=>{"use strict";function ev(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ev)}catch(e){console.error(e)}}ev(),tv.exports=$1()});var iv=kn(Ts=>{"use strict";var Hy=Symbol.for("react.transitional.element"),Uy=Symbol.for("react.fragment");function av(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var i in t)i!=="key"&&(n[i]=t[i])}else n=t;return t=n.ref,{$$typeof:Hy,type:e,key:a,ref:t!==void 0?t:null,props:n}}Ts.Fragment=Uy;Ts.jsx=av;Ts.jsxs=av});var Qe=kn((Hw,rv)=>{"use strict";rv.exports=iv()});var me=he(lt(),1),$v=he(nv(),1);var ye=he(lt(),1),ze=he(lt(),1),A=he(Qe(),1),Ue=he(Qe(),1),Un=he(lt(),1),Ha=he(lt(),1),P=he(Qe(),1),tt=he(lt(),1),K=he(Qe(),1),dt=he(lt(),1),X=he(Qe(),1),Te=he(lt(),1),He=he(Qe(),1),v=he(Qe(),1),bp=he(lt(),1),zv=he(Qe(),1),Ls=he(lt(),1),Rv=he(Qe(),1),Lo=he(lt(),1),xp=he(Qe(),1);function fi({size:e=14,className:t}){let n=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,A.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dui-spinner ${t}`:"dui-spinner","aria-hidden":"true",focusable:"false",children:n.map((a,i)=>(0,A.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.25,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${a} 8 8)`},a))})}function Fy({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})}function jy({size:e=13,className:t}){return(0,A.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,A.jsxs)("g",{transform:"rotate(180 8 8)",children:[(0,A.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})})}function ip({size:e=12,className:t}){return(0,A.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,A.jsx)("path",{d:"M12.5 2.5H3.5C2.94772 2.5 2.5 2.94772 2.5 3.5V12.5C2.5 13.0523 2.94772 13.5 3.5 13.5H12.5C13.0523 13.5 13.5 13.0523 13.5 12.5V3.5C13.5 2.94772 13.0523 2.5 12.5 2.5Z",fill:"currentColor"})})}function Vy({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:5,y:1.5,width:6,height:9,rx:3}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.35 8.675C3.075 11.3 5.2 13.125 8 13.125C10.8 13.125 12.925 11.3 13.65 8.675M8 13.125V15"})]})}function pp({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.5 2.5L13.5 13.5",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M13.5 2.5L2.5 13.5",stroke:"currentColor"})]})}function yr({size:e=12,className:t}){return(0,A.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.25 8.5L5.49732 11.7473C5.90519 12.1552 6.57263 12.1344 6.95426 11.7018L13.75 4",stroke:"currentColor"})})}function Jd({size:e=12,className:t}){return(0,A.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6 12L9.29289 8.70711C9.68342 8.31658 9.68342 7.68342 9.29289 7.29289L6 4",stroke:"currentColor"})})}function br({size:e=12,className:t}){return(0,A.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6",stroke:"currentColor"})})}function Bo({size:e=14,className:t}){return(0,A.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12 10L8.70711 6.70711C8.31658 6.31658 7.68342 6.31658 7.29289 6.70711L4 10",stroke:"currentColor"})})}function mv({size:e=13,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 2V14",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 8H14",stroke:"currentColor"})]})}function qy({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:6.5,stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4V8.5L11 10",stroke:"currentColor"})]})}function Iy({size:e=13,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.28149 3.88831H14.7187",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.41602 3.88833V2.47962C5.41602 2.29282 5.52492 2.11366 5.71876 1.98157C5.9126 1.84948 6.17551 1.77527 6.44964 1.77527H9.55053C9.82466 1.77527 10.0876 1.84948 10.2814 1.98157C10.4753 2.11366 10.5842 2.29282 10.5842 2.47962V3.88833",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.57349 3.88831L3.19366 13.2943C3.21937 13.5502 3.33952 13.7872 3.53065 13.9593C3.72178 14.1313 3.97016 14.2259 4.22729 14.2246H11.7728C12.0299 14.2259 12.2783 14.1313 12.4694 13.9593C12.6605 13.7872 12.7807 13.5502 12.8064 13.2943L13.4266 3.88831",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.44946 6.98926V11.1238",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.55054 6.98926V11.1238",stroke:"currentColor"})]})}function Gy({size:e=12,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.3329 7.91346C10.3996 7.95195 10.3996 8.04818 10.3329 8.08667L6.78304 10.1362C6.71638 10.1747 6.63304 10.1266 6.63304 10.0496L6.63304 5.95055C6.63304 5.87357 6.71638 5.82546 6.78304 5.86395L10.3329 7.91346Z",stroke:"currentColor"})]})}function ov({size:e=11,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01503 8.0001L5.6964 8.0001C6.41913 8.0001 6.78049 8.0001 7.12115 7.91951C7.4232 7.84804 7.71233 7.73014 7.97821 7.57C8.27809 7.38939 8.5364 7.13669 9.05303 6.63129L11.3281 4.40564",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01221 7.9999L5.6964 7.9999C6.41913 7.9999 6.78049 7.9999 7.12115 8.08049C7.4232 8.15196 7.71233 8.26986 7.97821 8.43C8.27809 8.61061 8.5364 8.86331 9.05303 9.36871L11.3281 11.5944",stroke:"currentColor"}),(0,A.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:3.3079,r:1.56962,stroke:"currentColor"}),(0,A.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:12.6921,r:1.56962,stroke:"currentColor"})]})}function hp({size:e=13,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:1.52075,y:4.07373,width:10.3932,height:10.3932,rx:2,stroke:"currentColor"}),(0,A.jsx)("path",{d:"M11.9792 1.53296C13.36 1.53296 14.4792 2.65225 14.4792 4.03296V9.42847C14.4792 10.3756 13.9521 11.1987 13.1755 11.6228V10.3298C13.3652 10.0787 13.4792 9.7674 13.4792 9.42847V4.03296C13.4792 3.20453 12.8077 2.53296 11.9792 2.53296H6.58374C6.27966 2.53301 5.99684 2.6235 5.7605 2.77905H4.42358C4.85652 2.03463 5.66056 1.53304 6.58374 1.53296H11.9792Z",fill:"currentColor"})]})}function Py({size:e=13,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4.29199V9.79199",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.708V11.708",stroke:"currentColor"})]})}function fp({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,A.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V13.2246C13.9996 14.0489 13.3036 14.6738 12.5 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5ZM3.5 2.32617C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H12.5C12.8004 13.6738 12.9996 13.4489 13 13.2246V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5Z",fill:"currentColor"})]})}function Yy({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.5 5V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H5",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V5",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M14.5 11V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H11",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V11",stroke:"currentColor"}),(0,A.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:3,stroke:"currentColor"})]})}function gp({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.875 3C5.875 6.33333 7.54167 8 10.875 8C7.54167 8 5.875 9.66667 5.875 13C5.875 9.66667 4.20833 8 0.875 8C4.20833 8 5.875 6.33333 5.875 3Z",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 1.55823C12.375 3.39156 13.2917 4.30823 15.125 4.30823C13.2917 4.30823 12.375 5.22489 12.375 7.05823C12.375 5.22489 11.4583 4.30823 9.625 4.30823C11.4583 4.30823 12.375 3.39156 12.375 1.55823Z",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 10.4418C12.375 11.7751 13.0417 12.4418 14.375 12.4418C13.0417 12.4418 12.375 13.1084 12.375 14.4418C12.375 13.1084 11.7083 12.4418 10.375 12.4418C11.7083 12.4418 12.375 11.7751 12.375 10.4418Z",stroke:"currentColor"})]})}function mp({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.58727 11.8586C9.55061 11.8586 11.9529 9.45637 11.9529 6.49304C11.9529 3.5297 9.55061 1.12744 6.58727 1.12744C3.62394 1.12744 1.22168 3.5297 1.22168 6.49304C1.22168 9.45637 3.62394 11.8586 6.58727 11.8586Z",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2991 10.3933L14.7783 14.8725",stroke:"currentColor"})]})}function lv({size:e=12,className:t,filled:n=!1}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z",fill:n?"currentColor":"none",stroke:"currentColor",strokeLinejoin:"round"}),(0,A.jsx)("path",{d:"M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z",fill:"currentColor"})]})}function Qy({size:e=12,className:t}){return(0,A.jsx)(yv,{size:e,className:t})}function Xy({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,strokeLinecap:"round",strokeLinejoin:"round",className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8.481371 2.304371 a1.159971 1.159971 0 0 0-.962742 0 L2.547971 4.566371 a.580029 .580029 0 0 0 0 1.0614 l4.9764 2.267829 a1.159971 1.159971 0 0 0 .962829 0 l4.9764-2.262 a.580029 .580029 0 0 0 0-1.0614Z",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.199971 8 a.580029 .580029 0 0 0 .336429 .527829 l4.987971 2.267742 a1.159971 1.159971 0 0 0 .957 0 l4.9764-2.262 A.580029 .580029 0 0 0 13.800029 8",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.199971 10.899971 a.580029 .580029 0 0 0 .336429 .527829 l4.987971 2.267829 a1.159971 1.159971 0 0 0 .957 0 l4.9764-2.262 A.580029 .580029 0 0 0 13.800029 10.899971",stroke:"currentColor"})]})}function vv({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 2.5H3.5C3.23478 2.5 2.98043 2.60536 2.79289 2.79289C2.60536 2.98043 2.5 3.23478 2.5 3.5V13.5C2.5 13.7652 2.60536 14.0196 2.79289 14.2071C2.98043 14.3946 3.23478 14.5 3.5 14.5H12.5C12.7652 14.5 13.0196 14.3946 13.2071 14.2071C13.3946 14.0196 13.5 13.7652 13.5 13.5V3.5C13.5 3.23478 13.3946 2.98043 13.2071 2.79289C13.0196 2.60536 12.7652 2.5 12.5 2.5H11",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 0.5V7.5",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 5L8 7.5L10.5 5",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 11H10.5",stroke:"currentColor"})]})}function bv({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:".75 .75 14.5 14.5",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 5.71481C12.9673 8.39663 14.1182 11.5938 12.8562 12.8559C11.5942 14.1179 8.39706 12.9669 5.71518 10.2851C3.03333 7.60323 1.88236 4.40608 3.14441 3.14403C4.40644 1.882 7.6036 3.03297 10.2854 5.71481Z",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 10.2851C7.6036 12.9669 4.40644 14.1179 3.14441 12.8559C1.88236 11.5938 3.03333 8.39663 5.71518 5.71481C8.39706 3.03297 11.5942 1.882 12.8562 3.14403C14.1182 4.40608 12.9673 7.60323 10.2854 10.2851Z",stroke:"currentColor"}),(0,A.jsx)("path",{d:"M8.86291 8.0002C8.86291 8.47549 8.47762 8.86087 8.00224 8.86087C7.52694 8.86087 7.1416 8.47549 7.1416 8.0002C7.1416 7.52485 7.52694 7.13953 8.00224 7.13953C8.47762 7.13953 8.86291 7.52485 8.86291 8.0002Z",fill:"currentColor"})]})}function xv({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 3L7 8L2 13",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9 13H14",stroke:"currentColor"})]})}function Zy({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.27612 1.5L4.52612 14.5",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.4739 1.5L9.72388 14.5",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.39868 5.5H14.0681",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.93188 10.5H13.6013",stroke:"currentColor"})]})}function yv({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8.85596 2.19971H4.19971C3.09514 2.19971 2.19971 3.09514 2.19971 4.19971V11.8003C2.19971 12.9049 3.09514 13.8003 4.19971 13.8003H11.8003C12.9049 13.8003 13.8003 12.9049 13.8003 11.8003V7.89893",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.7849 8.23878L13.888 2.13574",stroke:"currentColor"})]})}function Ky({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99986 14.0887C11.3626 14.0887 14.0886 11.3627 14.0886 7.99998C14.0886 4.63727 11.3626 1.91125 7.99986 1.91125C4.63715 1.91125 1.91113 4.63727 1.91113 7.99998C1.91113 11.3627 4.63715 14.0887 7.99986 14.0887Z",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.34619 8H13.6538",stroke:"currentColor",strokeLinecap:"square"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99976 14.0889C9.23509 14.0889 10.1743 11.3629 10.1743 8.00006C10.1743 4.63739 9.23509 1.91138 7.99976 1.91138",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99973 14.0889C6.76445 14.0889 5.8252 11.3629 5.8252 8.00006C5.8252 4.63739 6.76445 1.91138 7.99973 1.91138",stroke:"currentColor"})]})}function wv({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.75 6.69646C5.75 6.29865 5.88196 5.90976 6.12919 5.57899C6.37643 5.24821 6.72783 4.99041 7.13896 4.83817C7.5501 4.68593 8.0025 4.6461 8.43895 4.72371C8.87541 4.80132 9.27632 4.99289 9.59099 5.27419C9.90566 5.55549 10.12 5.91388 10.2068 6.30406C10.2936 6.69423 10.249 7.09866 10.0787 7.4662C9.90843 7.83373 9.62004 8.14787 9.25003 8.36889C9.19476 8.4019 9.13803 8.43262 9.08004 8.46099C8.52566 8.73217 8 9.20817 8 9.82532",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.7416V11.7416",stroke:"currentColor"})]})}function Wy({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,strokeLinecap:"round",strokeLinejoin:"round",className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:2.6,y:3.35,width:7.6,height:5.4,rx:1.8,stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.4 3.35V1.85",stroke:"currentColor"}),(0,A.jsx)("circle",{cx:5.05,cy:6.05,r:.65,fill:"currentColor"}),(0,A.jsx)("circle",{cx:7.75,cy:6.05,r:.65,fill:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.15 13.85C2.15 11.45 4 10.45 6.4 10.45C8.8 10.45 10.65 11.45 10.65 13.85",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.95 4.45H12.15C12.9 4.45 13.4 4.95 13.4 5.7V7.5C13.4 8.25 12.9 8.75 12.15 8.75H11.95",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.9 10.95C13.05 11.3 13.8 12.2 13.85 13.85",stroke:"currentColor"})]})}function Jy({size:e=14,className:t}){return(0,A.jsxs)("svg",{width:e,height:e,viewBox:".5 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,A.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,A.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V7.61328L13 8.68164V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H8.32812L7.39258 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5Z",fill:"currentColor"}),(0,A.jsx)("path",{d:"M8.97212 14.3693C9.17511 14.5723 9.37811 14.7753 9.5811 14.9783C9.67012 14.8953 9.75914 14.8123 9.84815 14.7293C11.4505 13.2352 13.0528 11.7411 14.6551 10.247C14.7441 10.164 14.8331 10.081 14.9221 9.99803C14.5989 9.6748 14.2756 9.35157 13.9524 9.02834C13.8694 9.11736 13.7864 9.20637 13.7034 9.29539C12.2093 10.8977 10.7152 12.5 9.22113 14.1023C9.13813 14.1913 9.05513 14.2803 8.97212 14.3693Z",fill:"currentColor"}),(0,A.jsx)("path",{d:"M11.6323 13.7841C11.6323 14.0395 11.6323 14.295 11.6323 14.5504C11.6812 14.5523 11.7301 14.5543 11.779 14.5562C12.659 14.5913 13.539 14.6263 14.419 14.6614C14.4679 14.6633 14.5168 14.6653 14.5657 14.6672C14.5657 14.3339 14.5657 14.0006 14.5657 13.6672C14.5168 13.6692 14.4679 13.6711 14.419 13.6731C13.539 13.7081 12.659 13.7432 11.779 13.7783C11.7301 13.7802 11.6812 13.7821 11.6323 13.7841Z",fill:"currentColor"})]})}function sv(e,t,n){if(!n||n.length===0)return null;let a=Math.max(0,Math.min(t,e.length)),i=a;for(;i>0&&!/\s/.test(e[i-1]);)i-=1;let r=e.slice(i,a);if(!r)return null;let o=[...n].filter(l=>typeof l.char=="string"&&l.char.length>0).sort((l,s)=>s.char.length-l.char.length);for(let l of o)if(r.startsWith(l.char))return{trigger:l,char:l.char,startIndex:i,endIndex:a,query:r.slice(l.char.length)};return null}function Do(e,t){if(!e)return 0;let n=e.toLowerCase();if(!n)return 0;if(n===t)return 100;if(n.startsWith(t))return 82;let a=n.indexOf(t);if(a>0){let c=n[a-1];return c===" "||c==="/"||c==="-"||c==="_"||c==="."?68-Math.min(12,a):52-Math.min(20,a)}let i=0,r=0,o=0,l=-1,s=-1;for(let c=0;c<n.length&&i<t.length;c+=1)n[c]===t[i]?(l===-1&&(l=c),s=c,i+=1,r+=1,r>o&&(o=r)):r=0;if(i<t.length)return 0;let u=Math.max(1,s-l+1),d=t.length/u;return Math.round(14+d*14+Math.min(10,o*2))}function $y(e,t){let n=t.trim().toLowerCase();if(!n)return 1;let a=[Do(e.label,n)*1,Do(e.value,n)*.92,Do(e.description,n)*.65,Do(e.meta,n)*.55,Do(e.id,n)*.5];return Math.max(...a)}function e2(e,t){let n=t.trim();if(!n)return[...e];let a=[];return e.forEach((i,r)=>{let o=$y(i,n);o>0&&a.push({item:i,score:o,index:r})}),a.sort((i,r)=>r.score-i.score||i.index-r.index),a.map(i=>i.item)}function t2(e,t,n,a="insert"){let i=e.slice(0,t.startIndex),r=e.slice(t.endIndex);if(a==="consume")return i.endsWith(" ")&&r.startsWith(" ")?{text:`${i}${r.slice(1)}`,cursor:i.length}:i.length===0&&r.startsWith(" ")?{text:r.slice(1),cursor:0}:{text:`${i}${r}`,cursor:i.length};let o=t.trigger.keepTriggerOnInsert??!0,l=n.value??n.label,s=n.insertText!==void 0?n.insertText:o?l.startsWith(t.char)?l:`${t.char}${l}`:l,d=s.length>0&&!/\s$/.test(s)&&!/^\s/.test(r)?`${s} `:s,c=`${i}${d}${r}`,p=i.length+d.length;return{text:c,cursor:p}}function n2(e,t){return e==="#"?t==="en"?"Tags":"\u6807\u7B7E":e==="@"?t==="en"?"References":"\u5F15\u7528":e==="/"?t==="en"?"Commands":"\u5FEB\u6377\u547D\u4EE4":t==="en"?"Suggestions":"\u5EFA\u8BAE"}function a2(e,t){let n=(e.kind||"").toLowerCase();return n==="command"||t==="/"?(0,Ue.jsx)(xv,{size:13,className:"dui-trigger-item-icon"}):n==="folder"||n==="directory"?(0,Ue.jsx)(Xy,{size:13,className:"dui-trigger-item-icon"}):n==="note"||n==="file"||n==="doc"?(0,Ue.jsx)(fp,{size:13,className:"dui-trigger-item-icon"}):n==="search"?(0,Ue.jsx)(mp,{size:13,className:"dui-trigger-item-icon"}):n==="tag"||t==="#"?(0,Ue.jsx)("span",{className:"dui-trigger-item-glyph","aria-hidden":"true",children:"#"}):t==="@"?(0,Ue.jsx)("span",{className:"dui-trigger-item-glyph","aria-hidden":"true",children:"@"}):(0,Ue.jsx)(gp,{size:13,className:"dui-trigger-item-icon"})}function i2({open:e,char:t,title:n,query:a,items:i,loading:r=!1,activeIndex:o,emptyText:l,placement:s="above",locale:u="zh",className:d,onHoverIndex:c,onSelectItem:p,popoverRef:h}){let y=(0,ze.useRef)(null);if((0,ze.useEffect)(()=>{if(!e||!y.current)return;let f=y.current.querySelector('[data-active="true"]');f&&typeof f.scrollIntoView=="function"&&f.scrollIntoView({block:"nearest"})},[e,o,i.length]),!e)return null;let x=n||n2(t,u),C=l||(u==="en"?"No matches":"\u6CA1\u6709\u5339\u914D\u9879"),m=i.length>0?Math.max(0,Math.min(o,i.length-1)):-1;return(0,Ue.jsxs)("div",{ref:h,className:["dui-trigger-popover",d||""].filter(Boolean).join(" "),"data-placement":s,role:"listbox","aria-label":x,children:[(0,Ue.jsxs)("div",{className:"dui-trigger-head",children:[(0,Ue.jsxs)("div",{className:"dui-trigger-head-left",children:[t&&(0,Ue.jsx)("span",{className:"dui-trigger-char-badge dui-mono","aria-hidden":"true",children:t}),(0,Ue.jsx)("span",{className:"dui-trigger-title",children:x}),a&&(0,Ue.jsx)("span",{className:"dui-trigger-query",children:a})]}),(0,Ue.jsx)("span",{className:"dui-trigger-hint dui-num","aria-hidden":"true",children:"\u2191\u2193 \xB7 \u23CE"})]}),(0,Ue.jsx)("div",{ref:y,className:"dui-trigger-list",children:r?(0,Ue.jsxs)("div",{className:"dui-trigger-empty",children:[(0,Ue.jsx)(fi,{size:12}),(0,Ue.jsx)("span",{children:u==="en"?"Loading\u2026":"\u52A0\u8F7D\u4E2D\u2026"})]}):i.length===0?(0,Ue.jsx)("div",{className:"dui-trigger-empty",children:C}):i.map((f,g)=>{let b=g===m;return(0,Ue.jsxs)("button",{type:"button",role:"option","aria-selected":b,"data-active":b?"true":void 0,"data-kind":f.kind||void 0,className:"dui-trigger-item",onMouseDown:w=>{w.preventDefault()},onMouseEnter:()=>c?.(g),onClick:()=>p(f),children:[(0,Ue.jsx)("span",{className:"dui-trigger-item-lead","aria-hidden":"true",children:a2(f,t)}),(0,Ue.jsxs)("span",{className:"dui-trigger-item-body",children:[(0,Ue.jsxs)("span",{className:"dui-trigger-item-top",children:[(0,Ue.jsx)("span",{className:"dui-trigger-item-label",children:f.label}),f.meta&&(0,Ue.jsx)("span",{className:"dui-trigger-item-meta dui-num",children:f.meta})]}),f.description&&(0,Ue.jsx)("span",{className:"dui-trigger-item-desc",children:f.description})]})]},f.id)})})]})}function r2({value:e,onChange:t,textareaRef:n,triggers:a,disabled:i=!1,placement:r="above",locale:o="zh",onAddChip:l}){let[s,u]=(0,ze.useState)(null),[d,c]=(0,ze.useState)([]),[p,h]=(0,ze.useState)(!1),[y,x]=(0,ze.useState)(0),C=(0,ze.useRef)(null),m=(0,ze.useRef)(!1),f=(0,ze.useRef)(null),g=(0,ze.useRef)(0),b=(0,ze.useRef)(e);b.current=e;let w=(0,ze.useRef)(t);w.current=t;let M=(0,ze.useRef)(l);M.current=l;let D=(0,ze.useRef)(a);D.current=a;let z=!!(a&&a.length>0&&!i),q=(0,ze.useCallback)(()=>{u(L=>(L&&(f.current=`${L.startIndex}:${L.char}:${L.query}`),null)),h(!1)},[]),j=(0,ze.useCallback)((L,J)=>{if(!z||m.current){z||u(null);return}let k=L??b.current,N=n.current,_=J!==void 0?J:N&&typeof N.selectionStart=="number"?N.selectionStart:k.length,ee=sv(k,_,D.current);if(!ee){f.current=null,u(null);return}let B=`${ee.startIndex}:${ee.char}:${ee.query}`;if(f.current===B){u(null);return}f.current=null,u(ee)},[z,n]);(0,ze.useEffect)(()=>{z||(u(null),c([]),h(!1))},[z]),(0,ze.useEffect)(()=>{if(!s)return;let L=`${s.char}${s.query}`;e.slice(s.startIndex,s.endIndex)!==L&&(u(null),h(!1))},[e,s]);let Z=s?.char,F=s?.query??"",te=s?.trigger;(0,ze.useEffect)(()=>{if(!te){c([]),h(!1),x(0);return}let L=++g.current;if(x(0),te.getItems){try{let k=te.getItems(F);k&&typeof k.then=="function"?(h(!0),k.then(N=>{g.current===L&&(c(Array.isArray(N)?N:[]),h(!1))}).catch(()=>{g.current===L&&(c([]),h(!1))})):(c(Array.isArray(k)?k:[]),h(!1))}catch{c([]),h(!1)}return}let J=te.items??[];c(e2(J,F)),h(!1)},[te,Z,F]),(0,ze.useEffect)(()=>{if(!s)return;let L=J=>{let k=J.target;k&&(n.current?.contains(k)||C.current?.contains(k)||q())};return document.addEventListener("mousedown",L),()=>document.removeEventListener("mousedown",L)},[s,q,n]);let R=(0,ze.useCallback)(L=>{if(!s)return;let J=s.trigger.onSelect?.(L);L.chip&&M.current?.(L.chip);let k=J==="consume"?"consume":"insert",N=t2(b.current,s,L,k),_=sv(N.text,N.cursor,D.current);f.current=_?`${_.startIndex}:${_.char}:${_.query}`:null,u(null),h(!1),w.current(N.text),typeof window<"u"&&window.requestAnimationFrame(()=>{let ee=n.current;ee&&(ee.focus(),typeof ee.setSelectionRange=="function"&&ee.setSelectionRange(N.cursor,N.cursor))})},[s,n]),G=(0,ze.useCallback)(L=>{if(!s)return!1;let J=L.nativeEvent;if(J.isComposing||m.current||J.keyCode===229)return!1;if(L.key==="Escape")return L.preventDefault(),L.stopPropagation(),q(),!0;if(d.length===0)return!1;if(L.key==="ArrowDown")return L.preventDefault(),L.stopPropagation(),x(k=>(k+1)%d.length),!0;if(L.key==="ArrowUp")return L.preventDefault(),L.stopPropagation(),x(k=>(k-1+d.length)%d.length),!0;if(L.key==="Enter"&&!L.shiftKey||L.key==="Tab"){L.preventDefault(),L.stopPropagation();let k=Math.max(0,Math.min(y,d.length-1)),N=d[k];return N&&R(N),!0}return!1},[s,d,y,q,R]),W=(0,ze.useCallback)(()=>{m.current=!0},[]),se=(0,ze.useCallback)(L=>{m.current=!1;let J=L.currentTarget;j(J.value,J.selectionStart??J.value.length)},[j]),ae=!!s,Q=(0,ze.useMemo)(()=>({open:ae,char:s?.char,title:s?.trigger.title,query:s?.query,items:d,loading:p,activeIndex:y,emptyText:s?.trigger.emptyText,placement:r,locale:o,onHoverIndex:x,onSelectItem:R,popoverRef:C}),[ae,s,d,p,y,r,o,R]);return{isOpen:ae,activeTrigger:s,items:d,loading:p,activeIndex:y,setActiveIndex:x,selectItem:R,dismiss:q,syncCursor:j,handleKeyDown:G,handleCompositionStart:W,handleCompositionEnd:se,popoverProps:Q}}function bn(e){let t=String(e??"").trim().toLowerCase();return t?t==="read_image"?"readImage":t==="read"||t==="read_file"?"read":t==="grep"||t==="glob"||t.endsWith("_inspect")?"search":t==="write"||t==="write_file"?"write":t==="edit"||t==="edit_file"||t==="apply_patch"?"edit":t==="bash"||t==="pwsh"||t==="exec_command"||t==="write_stdin"||t.startsWith("terminal_")?"commands":t==="run_code"?"code":t==="web_search"?"webSearch":t==="web_fetch"?"webFetch":t==="subagent"||t.startsWith("subagent_")?"subagents":t==="todo_write"||t==="create_goal"||t==="update_goal"||t==="get_goal"?"plan":t==="ask_user_question"||t==="request_user_input"?"questions":"tools":"tools"}function Nt(e,t=64){let n=e.replace(/\s+/g," ").trim();return n?n.length>t?`${n.slice(0,t-1)}\u2026`:n:""}function $d(e){let t=e.trim().replace(/^\/Users\/[^/]+\//,"~/");if(t.length<=56)return t;let n=t.split("/").filter(Boolean);return n.length<=3?Nt(t,56):`\u2026/${n.slice(-3).join("/")}`}function ep(e){let t=e.trim();try{let n=new URL(t),a=n.pathname&&n.pathname!=="/"?n.pathname:"";return Nt(`${n.host}${a}`,56)}catch{return Nt(t,56)}}function rp(e){if(!e)return null;if(typeof e=="object"&&!Array.isArray(e))return e;if(typeof e=="string"){let t=e.trim();if(t.startsWith("{")&&t.endsWith("}"))try{let n=JSON.parse(t);if(n&&typeof n=="object"&&!Array.isArray(n))return n}catch{return null}}return null}function en(e,t){for(let n of t){let a=e[n];if(typeof a=="string"&&a.trim())return a.trim()}}function uv(e,t){for(let n of t){let a=e[n];if(typeof a=="string"&&a.trim())return a.replace(/\r\n/g,`
`)}}function o2(e){return e.replace(/\\n/g,`
`).replace(/\\r/g,"\r").replace(/\\t/g,"	").replace(/\\"/g,'"').replace(/\\\\/g,"\\")}function cv(e,t){let n=e.trim();if(n.startsWith("{"))for(let a of t){let r=new RegExp(`"${a}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)(?:"|$)`).exec(n);if(r&&r[1]){let o=o2(r[1]);if(o.trim())return o}}}function Ds(e){let t=e.trim();return t.startsWith("{")&&(t.endsWith("}")||/"(?:code|description|script|source|command|file_path|path)"\s*:/.test(t))}function _o(e){let t=typeof e.input=="string"?e.input:"",n=typeof e.summary=="string"?e.summary.trim():"",a=rp(t),i=Ds(n)?rp(n):null,r=(typeof e.code=="string"&&e.code.trim()?e.code.replace(/\r\n/g,`
`):"")||(a?uv(a,["code","script","source"])??"":"")||(i?uv(i,["code","script","source"])??"":"");!r&&t.trim().startsWith("{")&&(r=cv(t,["code","script","source"])??""),!r&&t.trim()&&!Ds(t)&&(r=t.replace(/\r\n/g,`
`));let o=(a?en(a,["description","title","label","summary"])??"":"")||(i?en(i,["description","title","label","summary"])??"":"");if(!o&&n&&!Ds(n)&&(o=n),!o&&t.trim().startsWith("{")){let l=cv(t,["description","title","label","summary"]);l&&(o=l.trim())}return{description:o.trim(),code:r,rawInput:t}}function La(e,t){if(t==null)return;let n=bn(e),a=rp(t);if(a){if(n==="read"||n==="readImage"||n==="write"||n==="edit"){let r=en(a,["file_path","filePath","path","target_file","filename","file"]);if(r)return $d(r)}if(n==="search"){let r=en(a,["pattern","query","glob","path","dir","directory"]);if(r)return Nt(r)}if(n==="commands"){let r=en(a,["command","cmd","script","chars","input"]);if(r)return Nt(r)}if(n==="code"){let r=en(a,["description","title","label","summary"]);if(r)return Nt(r);let o=en(a,["code","script","source"]);if(o){let l=o.split(`
`).map(s=>s.trim()).find(s=>s&&!s.startsWith("#")&&!s.startsWith("//")&&!s.startsWith("/*"));if(l)return Nt(l)}}if(n==="webSearch"){let r=en(a,["query","q","search_term"]);if(r)return Nt(r)}if(n==="webFetch"){let r=en(a,["url","uri","href"]);if(r)return ep(r)}if(n==="subagents"){let r=en(a,["description","task","title","name","prompt"]);if(r)return Nt(r)}if(n==="plan"){let r=en(a,["title","goal","summary","description"]);if(r)return Nt(r)}if(n==="questions"){let r=en(a,["question","title","header","prompt"]);if(r)return Nt(r)}let i=en(a,["file_path","filePath","path","query","pattern","command","cmd","url","description","title","name","summary"]);return i?i.startsWith("http://")||i.startsWith("https://")?ep(i):i.includes("/")&&!i.includes(" ")?$d(i):Nt(i):void 0}if(typeof t=="string"){let i=t.trim();if(!i)return;if(n==="code"&&Ds(i)){let r=_o({name:e,input:i});if(r.description)return Nt(r.description);if(r.code){let o=r.code.split(`
`).map(l=>l.trim()).find(l=>l&&!l.startsWith("#")&&!l.startsWith("//")&&!l.startsWith("/*"));if(o)return Nt(o)}return}return(n==="read"||n==="readImage"||n==="write"||n==="edit")&&i.includes("/")&&!i.includes(" ")?$d(i):n==="webFetch"&&(i.startsWith("http://")||i.startsWith("https://"))?ep(i):Nt(i)}}var l2={read:"\u5DF2\u8BFB\u53D6\u6587\u4EF6",readImage:"\u5DF2\u8BFB\u53D6\u56FE\u7247",write:"\u5DF2\u5199\u5165\u6587\u4EF6",search:"\u5DF2\u641C\u7D22\u4EE3\u7801",edit:"\u4FEE\u6539\u4E86\u6587\u4EF6",commands:"\u6267\u884C\u4E86\u547D\u4EE4",code:"\u8FD0\u884C\u4E86\u4EE3\u7801",webSearch:"\u641C\u7D22\u4E86\u7F51\u9875",webFetch:"\u83B7\u53D6\u4E86\u7F51\u9875",subagents:"\u534F\u8C03\u4E86\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u4E86\u8BA1\u5212",questions:"\u5B8C\u6210\u4E86\u63D0\u95EE",tools:"\u8C03\u7528\u4E86\u5DE5\u5177",context:"\u5DF2\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u5DF2\u5B8C\u6210\u5206\u6790"},s2={read:"Read files",readImage:"Read images",write:"Wrote files",search:"Searched code",edit:"Edited files",commands:"Ran commands",code:"Ran code",webSearch:"Searched the web",webFetch:"Fetched web pages",subagents:"Coordinated subagents",plan:"Updated plan",questions:"Asked questions",tools:"Used tools",context:"Loaded context",thinking:"Finished analyzing"};function zo(e){return e&&e.charAt(0).toLowerCase()+e.slice(1)}function kv(e,t="zh"){let n=t==="en";if(!e||e.length===0)return n?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let a=[];for(let c of e)if(typeof c=="string")c.trim()&&a.push(c);else if(c&&typeof c=="object"){if(Array.isArray(c.subCalls)&&c.subCalls.length>0)for(let p of c.subCalls)p&&typeof p.name=="string"&&p.name.trim()&&a.push(p.name);typeof c.name=="string"&&c.name.trim()&&a.push(c.name)}if(a.length===0)return n?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let i=new Map,r=new Map;a.forEach((c,p)=>{let h=bn(c);i.set(h,(i.get(h)??0)+1),r.has(h)||r.set(h,p)});let o=[...i.keys()].sort((c,p)=>{let h=(i.get(p)??0)-(i.get(c)??0);return h!==0?h:(r.get(c)??0)-(r.get(p)??0)}),l=o.slice(0,3),s=o.length>3;if(n){let c=l.map(p=>s2[p]);return c.length===1?c[0]:c.length===2?`${c[0]} and ${zo(c[1])}`:s?`${c[0]}, ${zo(c[1])}, ${zo(c[2])}, etc.`:`${c[0]}, ${zo(c[1])}, and ${zo(c[2])}`}let u=l.map(c=>l2[c]);if(u.length===1)return u[0];if(u.length===2)return u[0].startsWith("\u5DF2")&&u[1].startsWith("\u5DF2")?`${u[0]}\u548C${u[1].slice(1)}`:`${u[0]}\u3001${u[1]}`;let d=u.join("\u3001");return s?`${d}\u7B49`:d}var u2={read:"\u51C6\u5907\u8BFB\u53D6\u6587\u4EF6",readImage:"\u51C6\u5907\u8BFB\u53D6\u56FE\u7247",search:"\u51C6\u5907\u641C\u7D22\u4EE3\u7801",write:"\u51C6\u5907\u5199\u5165\u6587\u4EF6",edit:"\u51C6\u5907\u4FEE\u6539\u6587\u4EF6",commands:"\u51C6\u5907\u6267\u884C\u547D\u4EE4",code:"\u51C6\u5907\u8FD0\u884C\u4EE3\u7801",webSearch:"\u51C6\u5907\u8054\u7F51\u641C\u7D22",webFetch:"\u51C6\u5907\u83B7\u53D6\u7F51\u9875",subagents:"\u51C6\u5907\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u51C6\u5907\u66F4\u65B0\u8BA1\u5212",questions:"\u51C6\u5907\u63D0\u95EE",tools:"\u51C6\u5907\u8C03\u7528\u5DE5\u5177",context:"\u51C6\u5907\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u51C6\u5907\u601D\u8003"},c2={read:"Preparing to read files",readImage:"Preparing to read images",search:"Preparing to search code",write:"Preparing to write files",edit:"Preparing to edit files",commands:"Preparing to run command",code:"Preparing to run code",webSearch:"Preparing web search",webFetch:"Preparing to fetch page",subagents:"Preparing subagents",plan:"Preparing plan",questions:"Preparing question",tools:"Preparing tool call",context:"Preparing context",thinking:"Preparing to think"},d2={read:"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6",readImage:"\u6B63\u5728\u8BFB\u53D6\u56FE\u7247",search:"\u6B63\u5728\u641C\u7D22\u4EE3\u7801",write:"\u6B63\u5728\u5199\u5165\u6587\u4EF6",edit:"\u6B63\u5728\u4FEE\u6539\u6587\u4EF6",commands:"\u6B63\u5728\u6267\u884C\u547D\u4EE4",code:"\u6B63\u5728\u8FD0\u884C\u4EE3\u7801",webSearch:"\u6B63\u5728\u8054\u7F51\u641C\u7D22",webFetch:"\u6B63\u5728\u83B7\u53D6\u7F51\u9875",subagents:"\u6B63\u5728\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u6B63\u5728\u66F4\u65B0\u8BA1\u5212",questions:"\u6B63\u5728\u7B49\u5F85\u56DE\u7B54",tools:"\u6B63\u5728\u8C03\u7528\u5DE5\u5177",context:"\u6B63\u5728\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u601D\u8003\u4E2D"},p2={read:"Reading files",readImage:"Reading image",search:"Searching code",write:"Writing files",edit:"Editing files",commands:"Running command",code:"Running code",webSearch:"Searching web",webFetch:"Fetching page",subagents:"Coordinating subagents",plan:"Updating plan",questions:"Waiting for answer",tools:"Running tool",context:"Loading context",thinking:"Thinking"};function _a(e,t,n=!1,a,i="zh"){let r=i==="en",o=t?Nt(t,64):"";if(n){let s=r?c2[e]:u2[e];return o?`${s} \xB7 ${o}`:s}if(e==="thinking"){if(a&&a.length>0){let s=kv(a,i);return r?`${s}, thinking next step`:`${s}\uFF0C\u601D\u8003\u4E0B\u4E00\u6B65`}return r?"Thinking":"\u601D\u8003\u4E2D"}let l=r?p2[e]:d2[e];return o?`${l} \xB7 ${o}`:l}var h2={read:"\u8BFB\u53D6\u6587\u4EF6",readImage:"\u8BFB\u53D6\u56FE\u7247",search:"\u641C\u7D22\u4EE3\u7801",write:"\u5199\u5165\u6587\u4EF6",edit:"\u4FEE\u6539\u6587\u4EF6",commands:"\u6267\u884C\u547D\u4EE4",code:"\u8FD0\u884C\u4EE3\u7801",webSearch:"\u8054\u7F51\u641C\u7D22",webFetch:"\u83B7\u53D6\u7F51\u9875",subagents:"\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u8BA1\u5212",questions:"\u53D1\u8D77\u63D0\u95EE",tools:"\u8C03\u7528\u5DE5\u5177",context:"\u4E0A\u4E0B\u6587\u6CE8\u5165",thinking:"\u601D\u8003"},f2={read:"Read file",readImage:"Read image",search:"Search code",write:"Write file",edit:"Edit file",commands:"Run command",code:"Run code",webSearch:"Web search",webFetch:"Fetch page",subagents:"Subagent",plan:"Update plan",questions:"Ask user",tools:"Tool call",context:"Context injection",thinking:"Thinking"};function op(e,t="zh"){let n=bn(e);return n==="tools"&&e.trim()?e.trim():t==="en"?f2[n]:h2[n]}function g2(e,t="zh"){if(e==null||!Number.isFinite(e)||e<0)return"";let n=t==="en";if(e<1e3)return n?"<1s":"\u4E0D\u5230 1 \u79D2";let a=Math.max(1,Math.round(e/1e3));if(a<60)return n?`${a}s`:`${a} \u79D2`;let i=Math.floor(a/60),r=a%60;return n?r>0?`${i}m ${r}s`:`${i}m`:r>0?`${i} \u5206 ${r} \u79D2`:`${i} \u5206`}function m2(e){let t=e.locale??"zh",n=t==="en";if(e.error)return n?"Failed":"\u5904\u7406\u5931\u8D25";let a=g2(e.durationMs,t);return a?n?`Completed in ${a}`:a.startsWith("\u4E0D\u5230")?`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6${a}`:`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6 ${a}`:n?"Completed":"\u5DF2\u5B8C\u6210"}function v2(e){return e.trim().replace(/^\/Users\/[^/]+\//,"~/")}function b2(e){let t=[],n=new Set,a=/(?:~\/|\/[^\s"'`<>()[\],;:]+\/)?(?:AGENTS|CLAUDE)\.md\b/gi,i;for(;(i=a.exec(e))!==null;){let r=v2(i[0]);n.has(r)||(n.add(r),t.push(r))}return t}function tp(e,t,n){let a=e.trim();if(!a)return null;let i=(n??"").toLowerCase();if(i==="runtime-context")return{id:`ctx-${t}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:a};if(i==="skill-catalog"||i==="available_skills"||i==="skills")return{id:`ctx-${t}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:a};if(i==="time-context")return{id:`ctx-${t}-time-context`,label:"time-context",tags:["time-context"],content:a};let r=b2(a);if(r.length>0)return{id:`ctx-${t}-agents`,label:r.join(", "),tags:r,content:a};let o=a.toLowerCase();if(o.includes("runtime-context")||o.includes("runtime context")||o.includes("working directory")&&(o.includes("platform")||o.includes("shell")||o.includes("os"))||o.includes("operating system")&&o.includes("workspace"))return{id:`ctx-${t}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:a};if(o.includes("skill-catalog")||o.includes("available skills")||o.includes("skill.md"))return{id:`ctx-${t}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:a};if(o.includes("time-context")||/\b(?:current\s+(?:date|time)|today'?s\s+date|local\s+time)\b/i.test(a))return{id:`ctx-${t}-time-context`,label:"time-context",tags:["time-context"],content:a};let l=n?n.trim():"system-reminder";return{id:`ctx-${t}-${l.replace(/[^a-z0-9_-]/gi,"").toLowerCase()||"context"}`,label:l,content:a}}function zs(e){let t=String(e??"");if(!t)return[];let n=[],a=0,i=/<(runtime-context|skill-catalog|time-context|available_skills)\b[^>]*>([\s\S]*?)<\/\1>/gi,r=/<(system-reminder|skill_content)\b([^>]*)>([\s\S]*?)(?:<\/\1>|$)/gi,o;for(;(o=r.exec(t))!==null;){let l=o[1].toLowerCase(),s=o[2]??"",u=(o[3]??"").trim();if(!u)continue;if(l==="skill_content"){let y=/\bname\s*=\s*["']([^"']+)["']/i.exec(s)?.[1]?.trim()||"skill-content";n.push({id:`ctx-${a++}-skill`,label:y,tags:[y],content:u});continue}let d=!1;i.lastIndex=0;let c,p=[];for(;(c=i.exec(u))!==null;){d=!0,p.push([c.index,c.index+c[0].length]);let h=tp(c[2],a++,c[1]);h&&n.push(h)}if(d){let h="",y=0;for(let[C,m]of p)h+=u.slice(y,C),y=m;h+=u.slice(y);let x=tp(h,a++);x&&n.push(x)}else{let h=tp(u,a++);h&&n.push(h)}}return n}function x2(e,t,n=500){let[a,i]=(0,Un.useState)(e),r=(0,Un.useRef)(Date.now()),o=(0,Un.useRef)(e),l=(0,Un.useRef)(null);return o.current=e,(0,Un.useEffect)(()=>{let s=()=>{l.current!==null&&(clearTimeout(l.current),l.current=null)};if(!t||n<=0){s(),a!==e&&(r.current=Date.now(),i(e));return}if(e===a){s();return}if(!a){s(),r.current=Date.now(),i(e);return}let u=Date.now()-r.current;if(u>=n){s(),r.current=Date.now(),i(e);return}s();let d=Math.max(16,n-u);return l.current=setTimeout(()=>{l.current=null,r.current=Date.now(),i(o.current)},d),s},[e,t,n,a]),t?a:e}function Oo({active:e=!1,children:t,className:n,as:a="span"}){return Un.default.createElement(a,{className:n?`dui-shimmer ${n}`:"dui-shimmer","data-active":e?"true":"false"},t)}var y2=/^(?:(dsh-ui)|visual(?:-(svg|html|diagram|chart|dsh-ui))?)(?:\s+(.*))?$/i,dv=/^(?:https?:\/\/|mailto:|#|\/(?!\/))/i,w2=/^\[((?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*)\]$/i;function k2(e){if(!e)return{};let t={},n=/title\s*=\s*(?:"([^"]+)"|'([^']+)'|(\S+))/i.exec(e);n&&(t.title=(n[1]??n[2]??n[3]??"").trim());let a=/caption\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(e);a&&(t.caption=(a[1]??a[2]??"").trim());let i=/height\s*=\s*(\d{2,4})/i.exec(e);return i&&(t.height=Number(i[1])),t}function S2(e,t,n,a){let i=k2(t),r=n.trim(),o=e?e.toLowerCase():void 0;if(!o&&r.startsWith("{")&&r.endsWith("}"))try{let d=JSON.parse(r),c=d.kind;if((c==="svg"||c==="html"||c==="diagram"||c==="chart"||c==="dsh-ui")&&typeof d.content=="string")return{kind:c,title:typeof d.title=="string"?d.title:i.title,caption:typeof d.caption=="string"?d.caption:i.caption,content:d.content,aspectRatio:typeof d.aspectRatio=="string"?d.aspectRatio:void 0,height:typeof d.height=="number"?d.height:i.height,rawLanguage:"visual",closed:a}}catch{}let l=i.title,s=i.caption;if(!l){let d=/^<!--\s*title:\s*(.+?)\s*-->/i.exec(r);d&&(l=d[1].trim())}if(!s){let d=/<!--\s*caption:\s*(.+?)\s*-->/i.exec(r);d&&(s=d[1].trim())}return{kind:o??(/<svg[\s>]/i.test(r)?"svg":"html"),...l?{title:l}:{},...s?{caption:s}:{},content:r,...i.height?{height:i.height}:{},rawLanguage:o==="dsh-ui"?"dsh-ui":e?`visual-${e.toLowerCase()}`:"visual",closed:a}}function lp(e){let t=e.trim();return t.startsWith("|")&&(t=t.slice(1)),t.endsWith("|")&&(t=t.slice(0,-1)),t.split("|").map(n=>n.trim())}function C2(e){let t=e.trim();if(!t.includes("-"))return!1;let n=lp(t);return n.length>0&&n.every(a=>/^:?-{2,}:?$/.test(a))}function E2(e){let t=e,n="";for(;t.length>0;){let a=t[t.length-1];if(/[.,;:!?'"，。；：！？、]/.test(a)){n=a+n,t=t.slice(0,-1);continue}if(a===")"){let i=(t.match(/\(/g)||[]).length;if((t.match(/\)/g)||[]).length>i){n=a+n,t=t.slice(0,-1);continue}}if(a==="]"){let i=(t.match(/\[/g)||[]).length;if((t.match(/\]/g)||[]).length>i){n=a+n,t=t.slice(0,-1);continue}}break}return{url:t,trailing:n}}function A2(e){let t=String(e??"").replace(/\r\n/g,`
`).split(`
`),n=[],a=0;for(;a<t.length;){let i=t[a]??"",r=i.trim();if(!r){a+=1;continue}let o=/^(`{3,}|~{3,})\s*(.*)$/.exec(r);if(o){let u=o[1],d=u[0],c=u.length,p=(o[2]??"").trim(),h=[],y=!1;for(a+=1;a<t.length;){let C=(t[a]??"").trim();if(C.startsWith(d.repeat(c))&&C.replace(new RegExp(`\\${d}`,"g"),"").trim()===""){y=!0,a+=1;break}h.push(t[a]??""),a+=1}let x=y2.exec(p);if(x){let C=x[1]||x[2],m=x[3];n.push({type:"visual",payload:S2(C,m,h.join(`
`),y)})}else n.push({type:"code",lang:p.split(/\s+/)[0]||"",code:h.join(`
`),closed:y});continue}if(r.startsWith("$$")){let u=/^\$\$(.+)\$\$$/.exec(r);if(u){n.push({type:"math",latex:u[1].trim()}),a+=1;continue}let d=[],c=r.slice(2).trim();for(c&&d.push(c),a+=1;a<t.length;){let p=(t[a]??"").trim();if(p.endsWith("$$")){let h=p.slice(0,-2).trim();h&&d.push(h),a+=1;break}d.push(t[a]??""),a+=1}n.push({type:"math",latex:d.join(`
`).trim()});continue}if(r.startsWith("\\[")){let u=/^\\\[(.+)\\\]$/.exec(r);if(u){n.push({type:"math",latex:u[1].trim()}),a+=1;continue}let d=[],c=r.slice(2).trim();for(c&&d.push(c),a+=1;a<t.length;){let p=(t[a]??"").trim();if(p.endsWith("\\]")){let h=p.slice(0,-2).trim();h&&d.push(h),a+=1;break}d.push(t[a]??""),a+=1}n.push({type:"math",latex:d.join(`
`).trim()});continue}if(/^(?:---+|\*\*\*+|___+)$/.test(r)){n.push({type:"hr"}),a+=1;continue}let l=/^(#{1,4})\s+(.+)$/.exec(r);if(l){n.push({type:"heading",level:Math.min(4,l[1].length),text:l[2].trim()}),a+=1;continue}if(/^>\s?/.test(r)){let u=[];for(;a<t.length&&/^>\s?/.test((t[a]??"").trim());)u.push((t[a]??"").trim().replace(/^>\s?/,"")),a+=1;n.push({type:"blockquote",lines:u});continue}if(r.includes("|")&&a+1<t.length&&C2(t[a+1]??"")){let u=lp(i);a+=2;let d=[];for(;a<t.length;){let c=(t[a]??"").trim();if(!c||!c.includes("|"))break;d.push(lp(c)),a+=1}n.push({type:"table",headers:u,rows:d});continue}if(/^\s*[-*•]\s+/.test(i)){let u=[];for(;a<t.length&&/^\s*[-*•]\s+/.test(t[a]??"");)u.push((t[a]??"").replace(/^\s*[-*•]\s+/,"")),a+=1;n.push({type:"ul",items:u});continue}if(/^\s*\d+[.)]\s+/.test(i)){let u=[];for(;a<t.length&&/^\s*\d+[.)]\s+/.test(t[a]??"");)u.push((t[a]??"").replace(/^\s*\d+[.)]\s+/,"")),a+=1;n.push({type:"ol",items:u});continue}let s=[i];for(a+=1;a<t.length;){let u=t[a]??"",d=u.trim();if(!d||/^(`{3,}|~{3,})/.test(d)||d.startsWith("$$")||d.startsWith("\\[")||/^(#{1,4})\s+/.test(d)||/^>\s?/.test(d)||/^\s*[-*•]\s+/.test(u)||/^\s*\d+[.)]\s+/.test(u)||/^(?:---+|\*\*\*+|___+)$/.test(d))break;s.push(u),a+=1}n.push({type:"paragraph",text:s.join(`
`)})}return n}function N2(e){let t=[],n=/(`[^`\n]+`|\[\[[^\]\n]+?\]\]|\[(?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*\]|\[[^\]\n]+\]\([^)\n]+\)|\\\((?:[^\\\n]|\\(?!\)))+?\\\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+?(?<!\s)\*|\$(?!\$)(?!\s)[^$\n]+?(?<!\s)\$|https?:\/\/[^\s<>"\u3000-\u303f\uff00-\uffef\u4e00-\u9fff]+)/gi,a=0,i;for(;(i=n.exec(e))!==null;){i.index>a&&t.push({type:"text",value:e.slice(a,i.index)});let r=i[0];if(r.startsWith("`")&&r.endsWith("`"))t.push({type:"code",value:r.slice(1,-1)});else if(r.startsWith("[[")&&r.endsWith("]]")){let o=r.slice(2,-2),l=o.indexOf("|"),s=(l>=0?o.slice(0,l):o).trim(),u=(l>=0?o.slice(l+1):o).trim();s?t.push({type:"citation",citation:{kind:"note",raw:r,noteRef:s,label:u||s}}):t.push({type:"text",value:r})}else if(w2.test(r)){let l=r.slice(1,-1).split(/\s*[,，、;；]\s*/).filter(Boolean),s=[];for(let u of l){let d=/(\d+)/.exec(u);d&&s.push(Number(d[1]))}if(s.length===1)t.push({type:"citation",citation:{kind:"page",raw:r,page:s[0],label:`p.${s[0]}`}});else if(s.length>1)for(let u of s)t.push({type:"citation",citation:{kind:"page",raw:`[p.${u}]`,page:u,label:`p.${u}`}});else t.push({type:"text",value:r})}else if(r.startsWith("[")&&r.includes("](")&&r.endsWith(")")){let o=r.indexOf("]("),l=r.slice(1,o),s=r.slice(o+2,-1).trim();dv.test(s)?t.push({type:"link",label:l,href:s}):t.push({type:"text",value:l})}else if(r.startsWith("\\(")&&r.endsWith("\\)")){let o=r.slice(2,-2).trim();o?t.push({type:"math",value:o}):t.push({type:"text",value:r})}else if(r.startsWith("**")&&r.endsWith("**"))t.push({type:"bold",value:r.slice(2,-2)});else if(r.startsWith("~~")&&r.endsWith("~~"))t.push({type:"strike",value:r.slice(2,-2)});else if(r.startsWith("*")&&r.endsWith("*"))t.push({type:"italic",value:r.slice(1,-1)});else if(r.startsWith("$")&&r.endsWith("$")){let o=r.slice(1,-1);/^\d[\d.,]*(\s+(to|and|-|–)\s+)?/i.test(o)&&!/[\\^_=+\-*/(){}]/.test(o)?t.push({type:"text",value:r}):t.push({type:"math",value:o})}else if(/^https?:\/\//i.test(r)){let{url:o,trailing:l}=E2(r);o&&dv.test(o)?(t.push({type:"link",label:o,href:o}),l&&t.push({type:"text",value:l})):t.push({type:"text",value:r})}else t.push({type:"text",value:r});a=i.index+r.length}return a<e.length&&t.push({type:"text",value:e.slice(a)}),t}function T2(e,t){let n=globalThis?.katex;if(!n||typeof n.renderToString!="function")return null;try{let a=n.renderToString(e,{displayMode:t,throwOnError:!0,strict:!1});return typeof a=="string"&&a.length>0&&!a.includes("katex-error")?a:null}catch{return null}}function M2(e){return e.replace(/<script[\s\S]*?<\/script>/gi,"").replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,"").replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,"").replace(/javascript\s*:/gi,"")}function D2({payload:e,locale:t}){return(0,P.jsx)("div",{className:"dui-tray dui-visual-skeleton",role:"status","aria-live":"polite",children:(0,P.jsxs)("div",{className:"dui-tray-inner dui-visual-skeleton-inner",children:[(0,P.jsxs)("div",{className:"dui-visual-skeleton-row",children:[(0,P.jsx)(fi,{size:13,className:"dui-activity-spinner"}),(0,P.jsx)("span",{className:"dui-visual-skeleton-label",children:e.title?t==="en"?`Generating visual view: ${e.title}\u2026`:`\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\uFF1A${e.title}\u2026`:t==="en"?"Generating visual view\u2026":"\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\u2026"})]}),(0,P.jsxs)("div",{className:"dui-visual-skeleton-bars","aria-hidden":"true",children:[(0,P.jsx)("span",{className:"dui-skeleton-line",style:{width:"78%"}}),(0,P.jsx)("span",{className:"dui-skeleton-line",style:{width:"54%"}})]})]})})}function z2({payload:e,locale:t}){let[n,a]=(0,Ha.useState)(!1),i=(0,Ha.useMemo)(()=>e.kind==="svg"?M2(e.content):"",[e.kind,e.content]),r=()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(e.content).then(()=>{a(!0),window.setTimeout(()=>a(!1),1600)})};return(0,P.jsxs)("div",{className:"dui-tray dui-visual-fallback",children:[(0,P.jsxs)("div",{className:"dui-tray-head",children:[(0,P.jsxs)("div",{className:"dui-visual-fallback-meta",children:[(0,P.jsx)("span",{className:"dui-pill",children:e.kind.toUpperCase()}),e.title&&(0,P.jsx)("span",{className:"dui-visual-fallback-title",children:e.title})]}),(0,P.jsx)("button",{type:"button",className:"dui-icon-btn","aria-label":t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",title:t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",onClick:r,children:n?(0,P.jsx)(yr,{size:12}):(0,P.jsx)(hp,{size:12})})]}),(0,P.jsxs)("div",{className:"dui-tray-inner dui-visual-fallback-body",children:[e.kind==="svg"&&/<svg[\s>]/i.test(i)?(0,P.jsx)("div",{className:"dui-visual-svg-stage",dangerouslySetInnerHTML:{__html:i}}):e.kind==="html"?(0,P.jsx)("iframe",{className:"dui-visual-iframe",sandbox:"allow-scripts",title:e.title||"Visual preview",style:{height:e.height?`${Math.min(640,Math.max(160,e.height))}px`:"260px"},srcDoc:e.content}):(0,P.jsx)("pre",{className:"dui-md-pre",children:(0,P.jsx)("code",{children:e.content})}),e.caption&&(0,P.jsx)("p",{className:"dui-visual-caption",children:e.caption})]})]})}function R2({lang:e,code:t,locale:n}){let[a,i]=(0,Ha.useState)(!1);return(0,P.jsxs)("div",{className:"dui-md-codewrap",children:[(0,P.jsxs)("div",{className:"dui-md-codebar",children:[(0,P.jsx)("span",{className:"dui-mono dui-md-codelang",children:e||"code"}),(0,P.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":n==="en"?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).then(()=>{i(!0),window.setTimeout(()=>i(!1),1600)})},children:[a?(0,P.jsx)(yr,{size:11}):(0,P.jsx)(hp,{size:11}),(0,P.jsx)("span",{children:a?n==="en"?"Copied":"\u5DF2\u590D\u5236":n==="en"?"Copy":"\u590D\u5236"})]})]}),(0,P.jsx)("pre",{className:"dui-md-pre",children:(0,P.jsx)("code",{children:t})})]})}function gi({text:e,className:t,locale:n="zh",streaming:a=!1,renderMath:i,renderVisualBlock:r,onCitationClick:o}){let l=(0,Ha.useMemo)(()=>A2(e),[e]),s=(c,p)=>{if(i)try{let h=i(c,p);if(h!=null)return h}catch{}else{let h=T2(c,p);if(h)return(0,P.jsx)("span",{className:"dui-md-katex",dangerouslySetInnerHTML:{__html:h}})}return p?(0,P.jsx)("pre",{className:"dui-md-pre",children:(0,P.jsx)("code",{children:c})}):(0,P.jsx)("code",{className:"dui-md-code",children:c})},u=(c,p=0)=>N2(c).map((y,x)=>{switch(y.type){case"text":return(0,P.jsx)(Ha.default.Fragment,{children:y.value},x);case"code":return(0,P.jsx)("code",{className:"dui-md-code",children:y.value},x);case"bold":return(0,P.jsx)("strong",{children:p<3?u(y.value,p+1):y.value},x);case"italic":return(0,P.jsx)("em",{children:p<3?u(y.value,p+1):y.value},x);case"strike":return(0,P.jsx)("del",{children:p<3?u(y.value,p+1):y.value},x);case"math":return(0,P.jsx)("span",{className:"dui-md-math-inline",children:s(y.value,!1)},x);case"link":return(0,P.jsx)("a",{className:"dui-md-link",href:y.href,target:y.href.startsWith("#")?void 0:"_blank",rel:"noopener noreferrer",children:y.label},x);case"citation":{let C=y.citation;return(0,P.jsx)("button",{type:"button",className:"dui-citation-pill dui-num","data-kind":C.kind,title:C.kind==="page"?`${n==="en"?"Jump to page":"\u8DF3\u8F6C\u5230\u7B2C"} ${C.page}`:C.noteRef,onClick:()=>o?.(C),children:C.label},x)}}}),d=0;return(0,P.jsx)("div",{className:t?`dui-md ${t}`:"dui-md",children:l.map((c,p)=>{switch(c.type){case"heading":{let h=`dui-md-heading dui-md-h${c.level}`;return(0,P.jsx)("p",{className:h,role:"heading","aria-level":c.level+1,children:u(c.text)},p)}case"paragraph":return(0,P.jsx)("p",{className:"dui-md-p",children:u(c.text)},p);case"code":return(0,P.jsx)(R2,{lang:c.lang,code:c.code,locale:n},p);case"visual":{let h=d++;return a&&c.payload.closed===!1?(0,P.jsx)("div",{className:"dui-md-visual",children:(0,P.jsx)(D2,{payload:c.payload,locale:n})},p):(0,P.jsx)("div",{className:"dui-md-visual",children:r?r(c.payload,h):(0,P.jsx)(z2,{payload:c.payload,locale:n})},p)}case"math":return(0,P.jsx)("div",{className:"dui-md-math-block",children:s(c.latex,!0)},p);case"ul":return(0,P.jsx)("ul",{className:"dui-md-list",children:c.items.map((h,y)=>(0,P.jsx)("li",{children:u(h)},y))},p);case"ol":return(0,P.jsx)("ol",{className:"dui-md-list",children:c.items.map((h,y)=>(0,P.jsx)("li",{children:u(h)},y))},p);case"blockquote":return(0,P.jsx)("div",{className:"dui-md-quote",role:"note",children:c.lines.map((h,y)=>(0,P.jsx)("p",{className:"dui-md-p",children:u(h)},y))},p);case"table":return(0,P.jsx)("div",{className:"dui-md-table-wrap",children:(0,P.jsxs)("table",{className:"dui-md-table",children:[(0,P.jsx)("thead",{children:(0,P.jsx)("tr",{children:c.headers.map((h,y)=>(0,P.jsx)("th",{children:u(h)},y))})}),(0,P.jsx)("tbody",{children:c.rows.map((h,y)=>(0,P.jsx)("tr",{children:h.map((x,C)=>(0,P.jsx)("td",{children:u(x)},C))},y))})]})},p);case"hr":return(0,P.jsx)("hr",{className:"dui-md-hr"},p)}})})}var B2=["pinned","today","yesterday","last7days","older"];function Sv(e){if(e==null||e==="")return null;let t=typeof e=="number"?e:Date.parse(e);return Number.isFinite(t)?t:null}function O2(e,t){let n=t==="en";switch(e){case"pinned":return n?"Pinned":"\u7F6E\u9876";case"today":return n?"Today":"\u4ECA\u5929";case"yesterday":return n?"Yesterday":"\u6628\u5929";case"last7days":return n?"Last 7 days":"\u8FD1 7 \u5929";case"older":return n?"Older":"\u66F4\u65E9"}}function Rs(e,t="\u65B0\u5BF9\u8BDD"){let n=String(e??"");if(!n.trim())return t;n=n.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi," ").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi," ").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi," ").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi," ").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi," ");let a=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*([\s\S]+)$/.exec(n);return a&&a[1].trim()&&(n=a[1]),n=n.replace(/(?:`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:`{3,}|~{3,})/g," ").replace(/(?:`{3,}|~{3,})[^\n]*[\s\S]*$/g," "),n=n.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]]+)\]\]/g,"$1").replace(/!\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/`([^`]+)`/g,"$1").replace(/^[#>\s\-*•]+/gm,"").replace(/^\s*\d+[.)]\s+/gm,"").replace(/(\*\*|__|~~|\*|_)/g,"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(),n?n.length<=48?n:`${n.slice(0,47).trimEnd()}\u2026`:t}function _2(e,t){let n=Sv(e);if(n===null)return e?String(e):"";let a=Math.max(0,Math.floor((Date.now()-n)/1e3));if(a<45)return t==="en"?"Just now":"\u521A\u521A";let i=Math.floor(a/60);if(i<60)return t==="en"?`${i}m ago`:`${i} \u5206\u949F\u524D`;let r=Math.floor(i/60);if(r<24)return t==="en"?`${r}h ago`:`${r} \u5C0F\u65F6\u524D`;let o=Math.floor(r/24);if(o===1)return t==="en"?"Yesterday":"\u6628\u5929";if(o<7)return t==="en"?`${o}d ago`:`${o} \u5929\u524D`;let l=new Date(n);return`${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")}`}function L2(e,t){let n=t?.locale??"zh",a=t?.nowMs??Date.now(),i=new Date(a),r=new Date(i.getFullYear(),i.getMonth(),i.getDate()).getTime(),o=r-864e5,l=r-7*864e5,s={pinned:[],today:[],yesterday:[],last7days:[],older:[]};e.forEach((d,c)=>{let p=Sv(d.updatedAt),h={item:d,ts:p??-1/0,idx:c};d.pinned?s.pinned.push(h):p!==null&&p>=r?s.today.push(h):p!==null&&p>=o?s.yesterday.push(h):p!==null&&p>=l?s.last7days.push(h):s.older.push(h)});let u=[];for(let d of B2){let c=s[d];c.length!==0&&(c.sort((p,h)=>h.ts!==p.ts?h.ts-p.ts:p.idx-h.idx),u.push({key:d,label:O2(d,n),items:c.map(p=>p.item)}))}return u}function H2({sessions:e,activeSessionId:t,locale:n="zh",scopeFilters:a,activeScopeFilter:i,onScopeFilterChange:r,onSelectSession:o,onNewSession:l,onDeleteSession:s,onRenameSession:u,onTogglePinSession:d,onClose:c,pageSize:p=25,nowMs:h,className:y}){let x=n==="en",C=Math.max(1,Math.floor(p)),[m,f]=(0,tt.useState)(""),[g,b]=(0,tt.useState)(C),[w,M]=(0,tt.useState)(-1),[D,z]=(0,tt.useState)(null),[q,j]=(0,tt.useState)(""),[Z,F]=(0,tt.useState)(null),te=(0,tt.useRef)(null),R=(0,tt.useRef)(null),G=(0,tt.useRef)(null);(0,tt.useEffect)(()=>{b(C),M(-1)},[m,i,C]),(0,tt.useEffect)(()=>{D&&R.current&&(R.current.focus(),R.current.select())},[D]),(0,tt.useEffect)(()=>{Z&&G.current&&G.current.focus()},[Z]);let W=(0,tt.useMemo)(()=>{let B=m.trim().toLowerCase();return B?e.filter(H=>{let ie=Rs(H.title,"").toLowerCase(),re=(H.title||"").toLowerCase(),ge=(H.preview||"").toLowerCase(),I=(H.scopeLabel||"").toLowerCase();return ie.includes(B)||re.includes(B)||ge.includes(B)||I.includes(B)}):e},[e,m]),se=(0,tt.useMemo)(()=>L2(W,{locale:n,nowMs:h}),[W,n,h]),{visibleGroups:ae,flatVisibleItems:Q,totalMatchedCount:L,remainingCount:J}=(0,tt.useMemo)(()=>{let B=[],H=[],ie=g,re=0;for(let ge of se){if(re+=ge.items.length,ie<=0)continue;let I=ge.items.slice(0,ie);I.length>0&&(H.push({key:ge.key,label:ge.label,totalInGroup:ge.items.length,items:I}),B.push(...I),ie-=I.length)}return{visibleGroups:H,flatVisibleItems:B,totalMatchedCount:re,remainingCount:Math.max(0,re-B.length)}},[se,g]),k=(0,tt.useCallback)(B=>{let H=q.trim();z(null),H&&u&&u(B,H)},[q,u]),N=(0,tt.useCallback)(B=>{F(null),z(B.id),j(Rs(B.title,x?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"))},[x]),_=B=>{if(D){B.key==="Escape"&&(B.preventDefault(),B.stopPropagation(),z(null));return}if(Z){B.key==="Escape"&&(B.preventDefault(),B.stopPropagation(),F(null));return}if(B.key==="ArrowDown"){if(Q.length===0)return;B.preventDefault(),M(H=>(H+1)%Q.length)}else if(B.key==="ArrowUp"){if(Q.length===0)return;B.preventDefault(),M(H=>H<=0?Q.length-1:H-1)}else if(B.key==="Enter"&&w>=0&&w<Q.length){let H=Q[w];H&&(B.preventDefault(),o?.(H.id),c?.())}else B.key==="Escape"&&(B.preventDefault(),B.stopPropagation(),m?f(""):c?.())},ee=0;return(0,K.jsxs)("div",{className:y?`dui-history-panel ${y}`:"dui-history-panel",role:"dialog","aria-label":x?"Conversation history":"\u5386\u53F2\u5BF9\u8BDD\u5217\u8868",onKeyDown:_,children:[(0,K.jsxs)("div",{className:"dui-history-drawer-head",children:[(0,K.jsxs)("div",{className:"dui-history-drawer-head-left",children:[(0,K.jsx)("span",{className:"dui-history-drawer-title",children:x?"History":"\u5386\u53F2\u5BF9\u8BDD"}),e.length>0&&(0,K.jsx)("span",{className:"dui-history-count dui-num",children:e.length})]}),l&&(0,K.jsxs)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{c?.(),l()},children:[(0,K.jsx)(mv,{size:12}),(0,K.jsx)("span",{children:x?"New chat":"\u65B0\u5EFA\u5BF9\u8BDD"})]})]}),(0,K.jsxs)("div",{className:"dui-history-controls",children:[(0,K.jsxs)("div",{className:"dui-history-search-box",children:[(0,K.jsx)(mp,{size:13,className:"dui-history-search-icon"}),(0,K.jsx)("input",{ref:te,type:"text",className:"dui-history-search-input",value:m,placeholder:x?"Search conversations\u2026":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD\u2026","aria-label":x?"Search conversations":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD",onChange:B=>f(B.target.value)}),m&&(0,K.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":x?"Clear search":"\u6E05\u9664\u641C\u7D22",onClick:()=>{f(""),te.current?.focus()},children:(0,K.jsx)(pp,{size:11})})]}),a&&a.length>0&&(0,K.jsx)("div",{className:"dui-history-scopes",role:"tablist","aria-label":x?"Filter by scope":"\u6309\u8303\u56F4\u7B5B\u9009",children:a.map(B=>{let H=B.id===i;return(0,K.jsx)("button",{type:"button",role:"tab","aria-selected":H,className:"dui-history-scope-pill","data-active":H?"true":void 0,onClick:()=>r?.(B.id),children:B.label},B.id)})})]}),(0,K.jsx)("div",{className:"dui-history-list",role:"listbox","aria-label":x?"Conversations":"\u5BF9\u8BDD\u5217\u8868",children:e.length===0?(0,K.jsx)("div",{className:"dui-history-empty",children:x?"No past conversations yet.":"\u6682\u65E0\u5386\u53F2\u5BF9\u8BDD"}):L===0?(0,K.jsxs)("div",{className:"dui-history-empty",children:[(0,K.jsx)("p",{className:"dui-history-empty-text",children:x?"No matching conversations.":"\u672A\u627E\u5230\u5339\u914D\u7684\u5BF9\u8BDD"}),m&&(0,K.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{f(""),te.current?.focus()},children:x?"Clear search":"\u6E05\u9664\u641C\u7D22"})]}):(0,K.jsxs)(K.Fragment,{children:[ae.map(B=>(0,K.jsxs)("div",{className:"dui-history-group","data-group":B.key,children:[(0,K.jsxs)("div",{className:"dui-history-group-head",children:[(0,K.jsx)("span",{className:"dui-history-group-label",children:B.label}),(0,K.jsx)("span",{className:"dui-history-group-count dui-num",children:B.totalInGroup})]}),B.items.map(H=>{let ie=ee++,re=H.id===t||!!H.active,ge=ie===w,I=D===H.id,oe=Z===H.id,$=Rs(H.title,x?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"),at=_2(H.updatedAt,n),V=typeof H.messageCount=="number"&&H.messageCount>0?x?`${H.messageCount}`:`${H.messageCount} \u6761`:null;return(0,K.jsx)("div",{className:"dui-history-item","data-active":re?"true":void 0,"data-highlighted":ge?"true":void 0,"data-confirming":oe?"true":void 0,role:"option","aria-selected":re,onMouseEnter:()=>M(ie),children:I?(0,K.jsxs)("div",{className:"dui-history-rename-row",children:[(0,K.jsx)("input",{ref:R,type:"text",className:"dui-history-rename-input",value:q,"aria-label":x?"Rename conversation":"\u91CD\u547D\u540D\u5BF9\u8BDD",onChange:S=>j(S.target.value),onBlur:()=>k(H.id),onKeyDown:S=>{S.nativeEvent.isComposing||(S.key==="Enter"?(S.preventDefault(),k(H.id)):S.key==="Escape"&&(S.preventDefault(),S.stopPropagation(),z(null)))}}),(0,K.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":x?"Save title":"\u4FDD\u5B58\u6807\u9898",onMouseDown:S=>S.preventDefault(),onClick:()=>k(H.id),children:(0,K.jsx)(yr,{size:12})})]}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("button",{type:"button",className:"dui-history-item-main",onClick:()=>{F(null),o?.(H.id),c?.()},children:[(0,K.jsxs)("div",{className:"dui-history-item-top",children:[(0,K.jsxs)("span",{className:"dui-history-item-title-wrap",children:[H.pinned&&(0,K.jsx)(lv,{size:11,filled:!0,className:"dui-history-pin-badge"}),(0,K.jsx)("span",{className:"dui-history-item-title",title:$,children:$})]}),(0,K.jsxs)("span",{className:"dui-history-item-meta dui-num",children:[V&&(0,K.jsx)("span",{className:"dui-history-item-count",children:V}),at&&(0,K.jsx)("span",{className:"dui-history-item-time",children:at})]})]}),(H.preview||H.scopeLabel)&&(0,K.jsxs)("div",{className:"dui-history-item-sub",children:[H.scopeLabel&&(0,K.jsx)("span",{className:"dui-history-item-scope",children:H.scopeLabel}),H.preview&&(0,K.jsx)("span",{className:"dui-history-item-preview",children:H.preview})]})]}),oe?(0,K.jsxs)("div",{className:"dui-history-delete-confirm",children:[(0,K.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-danger",onClick:S=>{S.stopPropagation(),F(null),s?.(H.id)},children:x?"Confirm":"\u786E\u8BA4"}),(0,K.jsx)("button",{ref:G,type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:S=>{S.stopPropagation(),F(null)},children:x?"Cancel":"\u53D6\u6D88"})]}):(d||u||s)&&(0,K.jsxs)("div",{className:"dui-history-item-actions",children:[d&&(0,K.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":H.pinned?x?`Unpin ${$}`:`\u53D6\u6D88\u7F6E\u9876 ${$}`:x?`Pin ${$}`:`\u7F6E\u9876 ${$}`,title:H.pinned?x?"Unpin":"\u53D6\u6D88\u7F6E\u9876":x?"Pin":"\u7F6E\u9876",onClick:S=>{S.stopPropagation(),d(H.id,!H.pinned)},children:(0,K.jsx)(lv,{size:11,filled:!!H.pinned})}),u&&(0,K.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${x?"Rename":"\u91CD\u547D\u540D"} ${$}`,title:x?"Rename":"\u91CD\u547D\u540D",onClick:S=>{S.stopPropagation(),N(H)},children:(0,K.jsx)(Qy,{size:11})}),s&&(0,K.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${x?"Delete":"\u5220\u9664"} ${$}`,title:x?"Delete conversation":"\u5220\u9664\u6B64\u5BF9\u8BDD",onClick:S=>{S.stopPropagation(),z(null),F(H.id)},children:(0,K.jsx)(Iy,{size:11})})]})]})},H.id)})]},B.key)),J>0&&(0,K.jsx)("div",{className:"dui-history-more-wrap",children:(0,K.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle dui-history-more-btn dui-num",onClick:()=>b(B=>B+C),children:x?`Load more (${J} remaining)`:`\u52A0\u8F7D\u66F4\u591A\uFF08\u5269\u4F59 ${J} \u6761\uFF09`})})]})})]})}var U2=new Set(["pending","active","paused","blocked","done","retired"]),sp=["done","active","pending","blocked"];function np(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function F2(e){return typeof e=="string"&&U2.has(e)?e:"pending"}function j2(e){return Array.isArray(e)&&e.length===2&&typeof e[0]=="number"&&Number.isFinite(e[0])&&e[0]>=0&&typeof e[1]=="number"&&Number.isFinite(e[1])&&e[1]>0?[e[0],e[1]]:[0,1]}function vp(e){if(!np(e)||!Array.isArray(e.trees))return null;let t=[];for(let n of e.trees){if(!np(n)||typeof n.id!="string")continue;let a=[];if(Array.isArray(n.tasks))for(let i of n.tasks)!np(i)||typeof i.id!="string"||typeof i.title!="string"||a.push({id:i.id,parent:typeof i.parent=="string"?i.parent:null,title:i.title,description:typeof i.description=="string"?i.description:"",status:F2(i.status),done:j2(i.done),timeShare:typeof i.timeShare=="number"&&i.timeShare>0?i.timeShare:1,remaining:typeof i.remaining=="number"&&i.remaining>=0?i.remaining:void 0,mode:i.mode==="parallel"?"parallel":"serial",note:typeof i.note=="string"?i.note:"",details:typeof i.details=="string"?i.details:""});t.push({id:n.id,title:typeof n.title=="string"?n.title:void 0,tasks:a,createdAt:typeof n.createdAt=="number"?n.createdAt:void 0})}return{trees:t,activeTreeId:typeof e.activeTreeId=="string"?e.activeTreeId:null,error:typeof e.error=="string"?e.error:null}}function pv(e){return e==="active"||e==="blocked"?e:"pending"}function V2(e){let t=new Map;for(let r of e){if(r.status==="retired")continue;let o=t.get(r.parent);o?o.push(r):t.set(r.parent,[r])}let n=new Map,a=new Set,i=(r,o)=>{if(a.has(r))return;a.add(r);let l=t.get(r);if(!l||l.length===0)return;let s=l.map(g=>{let b=g.done??[0,1],w=i(g.id,g.mode??"serial");if(w)return n.set(g.id,w),{task:g,measure:w};let M=g.status==="done"?1:Math.min(1,b[0]/b[1]),D={done:M,active:0,pending:0,blocked:0};D[pv(g.status)]=1-M;let z={progress:M,status:g.status,remaining:g.status==="done"?0:g.remaining??null,parts:D};return n.set(g.id,z),{task:g,measure:z}}),u=Math.max(...l.map(g=>g.timeShare??1)),d=s.reduce((g,{task:b})=>g+(b.timeShare??1)/u,0),c=s.map(({measure:g})=>g.status),p=c.every(g=>g==="done")?"done":c.includes("active")?"active":c.includes("blocked")?"blocked":c.includes("paused")?"paused":"pending",h=p==="done"?1:Math.min(.9999,s.reduce((g,{task:b,measure:w})=>g+(b.timeShare??1)/u*w.progress,0)/Math.max(1e-4,d)),y=s.map(({measure:g})=>g.remaining??0),x=s.some(({measure:g})=>g.remaining===null)?null:o==="parallel"?Math.max(...y):y.reduce((g,b)=>g+b,0),C={done:h,active:0,pending:0,blocked:0};for(let{task:g,measure:b}of s){let w=(g.timeShare??1)/u/Math.max(1e-4,d);for(let M of sp)C[M]+=w*b.parts[M]}C.done=h;let m=C.active+C.pending+C.blocked;if(m>0)for(let g of["active","pending","blocked"])C[g]=C[g]/m*(1-h);else C[pv(p)]=1-h;let f={progress:h,status:p,remaining:x,parts:C};return n.set(r,f),f};return i(null,"serial"),n}function _s({timeline:e,running:t=!1,title:n,locale:a="zh",collapsible:i=!1,defaultCollapsed:r=!1,autoCollapseOnComplete:o=!1,suppressEmptyWorkingPill:l=!1,className:s}){let u=(0,dt.useMemo)(()=>vp(e),[e]),[d,c]=(0,dt.useState)(()=>new Set),p=(0,dt.useMemo)(()=>{if(!u||u.trees.length===0)return null;if(u.activeTreeId){let k=u.trees.find(N=>N.id===u.activeTreeId);if(k)return k}return u.trees[u.trees.length-1]??null},[u]),h=(0,dt.useMemo)(()=>p?p.tasks.filter(k=>k.status!=="retired"):[],[p]),y=(0,dt.useMemo)(()=>V2(h),[h]),x=(0,dt.useMemo)(()=>{let k=new Map;for(let N of h){let _=k.get(N.parent);_?_.push(N):k.set(N.parent,[N])}return k},[h]),C=(0,dt.useMemo)(()=>{let k=new Map,N=B=>{let H=k.get(B);if(H)return H;let ie=x.get(B)??[];if(ie.length===0){let $={done:h.find(at=>at.id===B)?.status==="done"?1:0,total:1};return k.set(B,$),$}let re=0,ge=0;for(let oe of ie){let $=N(oe.id);re+=$.done,ge+=$.total}let I={done:re,total:ge};return k.set(B,I),I},_=0,ee=0;for(let B of h)(x.get(B.id)??[]).length===0&&(ee+=1,B.status==="done"&&(_+=1)),N(B.id);return{cache:k,allDone:_,allTotal:ee}},[h,x]),m=h.length>0&&(y.get(null)?.status==="done"||C.allTotal>0&&C.allDone>=C.allTotal),[f,g]=(0,dt.useState)(()=>i&&(r||o&&!t&&m)),b=(0,dt.useRef)(t),w=(0,dt.useRef)(m),M=(0,dt.useRef)(!1);(0,dt.useEffect)(()=>{let k=b.current,N=w.current;if(b.current=t,w.current=m,!(!i||!o)){if(k&&!t){g(!0);return}if(!k&&t&&!M.current){g(!1);return}!t&&!N&&m&&g(!0)}},[t,m,i,o]);let D=(0,dt.useCallback)(()=>{M.current=!0,g(k=>!k)},[]),z=(0,dt.useCallback)(k=>{c(N=>{let _=new Set(N);return _.has(k)?_.delete(k):_.add(k),_})},[]);if(!p||h.length===0)return t?l?null:(0,X.jsx)("div",{className:"dui-inline-working",role:"status","aria-live":"polite",children:(0,X.jsx)(Oo,{active:!0,children:a==="en"?"Thinking":"\u601D\u8003\u4E2D"})}):null;let q=y.get(null)??{progress:0,status:t?"active":"pending",remaining:null,parts:{done:0,active:0,pending:1,blocked:0}},j=Math.round(q.progress*100),Z=Math.min(1,q.parts.done+q.parts.active),F=x.get(null)??[],te=F.length===1?F[0]:void 0,G=te!==void 0&&(x.get(te.id)?.length??0)>0&&p.title!==void 0&&te.title.trim()===p.title.trim()?x.get(te.id)??[]:F,W=n||p.title||(a==="en"?"Execution steps":"\u6267\u884C\u6B65\u9AA4"),se=k=>a==="en"?k==="blocked"?"Blocked":k==="paused"?"Paused":k:k==="blocked"?"\u5DF2\u963B\u585E":k==="paused"?"\u5DF2\u6682\u505C":k,ae=k=>k==="done"?(0,X.jsx)("span",{className:"dui-step-icon","data-status":"done","aria-hidden":"true",children:(0,X.jsx)(yr,{size:10})}):k==="active"?(0,X.jsx)("span",{className:"dui-step-icon","data-status":"active","aria-hidden":"true",children:(0,X.jsx)(fi,{size:13})}):k==="blocked"||k==="paused"?(0,X.jsx)("span",{className:"dui-step-icon","data-status":k,"aria-hidden":"true",children:(0,X.jsx)("span",{className:"dui-dot","data-state":k==="blocked"?"error":"warn"})}):(0,X.jsx)("span",{className:"dui-step-icon","data-status":"pending","aria-hidden":"true"}),Q=(k,N,_=!1)=>{let ee=x.get(k.id)??[],B=ee.length>0,ie=(y.get(k.id)??{progress:k.status==="done"?1:0,status:k.status,remaining:k.remaining??null,parts:{done:0,active:0,pending:1,blocked:0}}).status,re=B&&d.has(k.id),ge=C.cache.get(k.id),I=B&&k.mode==="parallel"&&ee.length>1,oe=!B&&!!k.note&&(ie==="active"||ie==="blocked"||ie==="paused"),$=(0,X.jsxs)(X.Fragment,{children:[ae(ie),(0,X.jsxs)("div",{className:"dui-step-content",children:[(0,X.jsxs)("div",{className:"dui-step-primary",children:[(0,X.jsx)("span",{className:B||ie==="active"?"dui-step-title dui-step-title-strong":"dui-step-title",title:k.title,children:k.title}),B&&k.mode==="parallel"&&(0,X.jsxs)("span",{className:"dui-pill","data-tone":"accent",children:[(0,X.jsx)(ov,{size:10}),(0,X.jsx)("span",{children:a==="en"?"Parallel":"\u5E76\u884C"})]}),(0,X.jsxs)("span",{className:"dui-step-meta dui-num",children:[!B&&(ie==="blocked"||ie==="paused")&&(0,X.jsx)("span",{className:"dui-pill","data-tone":ie==="blocked"?"danger":"warn",children:se(ie)}),B&&ge&&(0,X.jsxs)("span",{children:[ge.done,"/",ge.total]}),B&&(0,X.jsx)("span",{className:"dui-step-caret","data-open":re?void 0:"true","aria-hidden":"true",children:(0,X.jsx)(Jd,{size:12})})]})]}),oe&&(0,X.jsx)("span",{className:"dui-step-note",title:k.note,children:k.note})]})]}),at=B?(0,X.jsx)("button",{type:"button",className:"dui-step-row dui-step-row-btn","data-status":ie==="active"&&N>0?"active":ie==="blocked"?"blocked":void 0,"aria-expanded":!re,onClick:()=>z(k.id),children:$}):(0,X.jsx)("div",{className:"dui-step-row","data-status":ie,children:$}),V=ee.length>0?(0,X.jsx)("div",{className:"dui-collapse","data-open":re?void 0:"true",children:(0,X.jsx)("div",{className:"dui-collapse-body",children:I?(0,X.jsx)("div",{className:"dui-step-parallel-grid",children:ee.map((S,O)=>(0,X.jsxs)("div",{className:"dui-step-lane",children:[(0,X.jsxs)("div",{className:"dui-step-lane-caption",children:[(0,X.jsx)(ov,{size:10}),(0,X.jsx)("span",{children:a==="en"?`Branch ${O+1}`:`\u5206\u652F ${O+1}`})]}),Q(S,N+1,!0)]},S.id))}):(0,X.jsx)("div",{className:"dui-step-children",children:ee.map(S=>Q(S,N+1,!1))})})}):null;return _?(0,X.jsxs)("div",{children:[at,V]},k.id):(0,X.jsxs)("div",{className:"dui-step-group",children:[at,V]},k.id)},L=a==="en"?`${C.allDone}/${C.allTotal} steps`:`${C.allDone}/${C.allTotal} \u6B65`,J=i&&f;return(0,X.jsx)("div",{className:s?`dui-step-wrap ${s}`:"dui-step-wrap","data-collapsed":J?"true":void 0,role:"region","aria-label":W,children:J?(0,X.jsxs)("button",{type:"button",className:"dui-step-compact-strip","aria-expanded":!1,onClick:D,children:[(0,X.jsxs)("span",{className:"dui-step-overview-left",children:[(0,X.jsx)("span",{className:"dui-step-caret","aria-hidden":"true",children:(0,X.jsx)(Jd,{size:12})}),(0,X.jsx)("span",{className:"dui-step-compact-title",title:W,children:W}),(0,X.jsx)("span",{className:"dui-step-compact-sep","aria-hidden":"true",children:"\xB7"}),(0,X.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[L," \xB7 ",j,"%"]})]}),(0,X.jsx)("span",{className:"dui-progress-track dui-progress-track-inline",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":j,"aria-label":W,children:sp.map(k=>(0,X.jsx)("span",{className:"dui-progress-seg","data-part":k,style:{width:`${Math.max(0,Math.min(1,q.parts[k]))*100}%`}},k))})]}):(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("div",{className:"dui-step-overview",children:[i?(0,X.jsxs)("button",{type:"button",className:"dui-step-overview-toggle","aria-expanded":!0,onClick:D,children:[(0,X.jsxs)("span",{className:"dui-step-overview-left",children:[(0,X.jsx)("span",{className:"dui-step-caret","data-open":"true","aria-hidden":"true",children:(0,X.jsx)(Jd,{size:12})}),(0,X.jsx)("span",{className:"dui-step-plan-title",title:W,children:W})]}),(0,X.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[L," \xB7 ",j,"%"]})]}):(0,X.jsxs)("div",{className:"dui-step-overview-top",children:[(0,X.jsx)("span",{className:"dui-step-plan-title",title:W,children:W}),(0,X.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[L," \xB7 ",j,"%"]})]}),(0,X.jsxs)("div",{className:"dui-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":j,"aria-label":W,children:[sp.map(k=>(0,X.jsx)("span",{className:"dui-progress-seg","data-part":k,style:{width:`${Math.max(0,Math.min(1,q.parts[k]))*100}%`}},k)),(q.status==="active"||t)&&Z>0&&(0,X.jsx)("span",{className:"dui-progress-shimmer",style:{width:`${Z*100}%`}})]})]}),(0,X.jsx)("div",{className:"dui-collapse","data-open":"true",children:(0,X.jsx)("div",{className:"dui-collapse-body",children:(0,X.jsx)("div",{className:"dui-step-list",role:"tree","aria-label":W,children:G.map(k=>Q(k,0,!1))})})})]})})}var Ro=16e3,q2=.25;function I2(e,t,n=Ro){if(e.length===0||t<=0)return new Float32Array(0);if(t===n)return e;let a=t/n,i=Math.max(1,Math.round(e.length/a)),r=new Float32Array(i);for(let o=0;o<i;o+=1){let l=o*a,s=Math.floor(l),u=Math.min(s+1,e.length-1),d=l-s;r[o]=e[s]*(1-d)+e[u]*d}return r}function G2(e,t=Ro){let r=e.length*2,o=new ArrayBuffer(44+r),l=new DataView(o),s=(d,c)=>{for(let p=0;p<c.length;p+=1)l.setUint8(d+p,c.charCodeAt(p))};s(0,"RIFF"),l.setUint32(4,36+r,!0),s(8,"WAVE"),s(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,t,!0),l.setUint32(28,t*1*2,!0),l.setUint16(32,1*2,!0),l.setUint16(34,16,!0),s(36,"data"),l.setUint32(40,r,!0);let u=44;for(let d=0;d<e.length;d+=1){let c=Math.max(-1,Math.min(1,e[d])),p=c<0?Math.round(c*32768):Math.round(c*32767);l.setInt16(u,p,!0),u+=2}return new Uint8Array(o)}function P2(e){let n=[];for(let a=0;a<e.length;a+=32768){let i=e.subarray(a,Math.min(a+32768,e.length)),r="";for(let o=0;o<i.length;o+=1)r+=String.fromCharCode(i[o]);n.push(r)}return btoa(n.join(""))}function Y2(e){let t=0;for(let i of e)t+=i.length;let n=new Float32Array(t),a=0;for(let i of e)n.set(i,a),a+=i.length;return n}async function Q2(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),n=window.AudioContext||window.webkitAudioContext;if(!n){for(let d of t.getTracks())d.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let a=new n;if(a.state==="suspended")try{await a.resume()}catch{}let i=a.createMediaStreamSource(t),r=a.createScriptProcessor(4096,1,1),o=a.createGain();o.gain.value=0;let l=[],s=!0;r.onaudioprocess=d=>{if(!s)return;let c=d.inputBuffer.getChannelData(0),p=new Float32Array(c.length);if(p.set(c),l.push(p),e){let h=0;for(let x=0;x<c.length;x+=1)h+=c[x]*c[x];let y=Math.sqrt(h/Math.max(1,c.length));e(Math.min(1,y*5))}},i.connect(r),r.connect(o),o.connect(a.destination);let u=()=>{s=!1;try{r.disconnect()}catch{}try{i.disconnect()}catch{}try{o.disconnect()}catch{}for(let d of t.getTracks())try{d.stop()}catch{}try{a.close()}catch{}};return{cancel:()=>{u()},stop:async()=>{let d=a.sampleRate||48e3;u();let c=Y2(l),p=I2(c,d,Ro),h=p.length/Ro;if(h<q2)throw new Error("RECORDING_TOO_SHORT");let y=G2(p,Ro);return{audioBase64:P2(y),durationSeconds:h,byteLength:y.byteLength}}}}var hv=320,X2=2800,Z2=[.55,.95,.72,1,.6];function fv(e){return e||(typeof globalThis>"u"?void 0:globalThis.DSHApp?.stt)}function Ms(e){if(!e||typeof e!="object")return"";let t=e,n=t.value&&typeof t.value=="object"?t.value:null,a=t.text??t.transcript??n?.text??n?.transcript??"";return typeof a=="string"?a.trim():""}function K2({onTranscript:e,transcribeAudio:t,sttHelper:n,available:a,disabled:i=!1,compact:r=!1,iconOnly:o=!1,mode:l="hybrid",locale:s="zh",className:u}){let[d,c]=(0,Te.useState)("idle"),[p,h]=(0,Te.useState)("hold"),[y,x]=(0,Te.useState)(0),[C,m]=(0,Te.useState)(0),[f,g]=(0,Te.useState)(null),b=(0,Te.useRef)(null),w=(0,Te.useRef)("idle"),M=(0,Te.useRef)("hold"),D=(0,Te.useRef)(0),z=(0,Te.useRef)(0),q=(0,Te.useRef)("none"),j=(0,Te.useRef)(null),Z=(0,Te.useRef)(null),F=(0,Te.useRef)(null);w.current=d,M.current=p;let te=fv(n),R=!!(te?.recordStart&&te?.recordStop),G=!!te?.startRecording,W=typeof navigator<"u"&&!!navigator.mediaDevices?.getUserMedia&&!!(t||te?.transcribe),se=a!==void 0?a:R||G||W,ae=(0,Te.useCallback)(()=>{j.current!==null&&(window.clearInterval(j.current),j.current=null),Z.current!==null&&(window.clearInterval(Z.current),Z.current=null)},[]),Q=(0,Te.useCallback)(()=>{F.current!==null&&(window.clearTimeout(F.current),F.current=null)},[]),L=(0,Te.useCallback)((V,S)=>{Q(),g({short:V,detail:S||V}),c("error"),F.current=window.setTimeout(()=>{g(null),c(O=>O==="error"?"idle":O)},X2)},[Q]);(0,Te.useEffect)(()=>()=>{ae(),Q(),b.current?.cancel().catch(()=>{}),b.current=null},[ae,Q]);let J=(0,Te.useCallback)(async()=>{let V=fv(n);if(V?.recordStart&&V?.recordStop){let O=await V.recordStart();if(O&&O.ok===!1)throw new Error("HELPER_MIC_START_FAILED");return V.recordLevel&&(Z.current=window.setInterval(()=>{V.recordLevel?.().then(Y=>{Y&&typeof Y.level=="number"&&x(Math.max(0,Math.min(1,Y.level)))}).catch(()=>{})},100)),{stop:async()=>{let Y=await V.recordStop({transcribe:!t}),ne=Ms(Y);if(ne)return ne;if(Y?.wavBase64&&t)return(await t(Y.wavBase64)).trim();if(Y?.wavBase64&&V.transcribe)return Ms(await V.transcribe({wavBase64:Y.wavBase64}));if(Y?.durationMs!==void 0&&Y.durationMs<250)throw new Error("RECORDING_TOO_SHORT");return""},cancel:async()=>{await V.recordCancel?.().catch(()=>{})}}}if(V?.startRecording&&!t){let O=await V.startRecording({onLevel:Y=>x(Math.max(0,Math.min(1,Y)))});return{stop:async()=>Ms(await O.stop()),cancel:async()=>{await O.cancel().catch(()=>{})}}}let S=await Q2(O=>{x(O)});return{stop:async()=>{let O=await S.stop();if(t)return(await t(O.audioBase64)).trim();if(V?.transcribe)return Ms(await V.transcribe({wavBase64:O.audioBase64}));throw new Error("SPEECH_UNAVAILABLE")},cancel:async()=>{S.cancel()}}},[n,t]),k=(0,Te.useCallback)(async()=>{ae();let V=b.current;if(b.current=null,!V){c("idle"),m(0),x(0);return}c("transcribing"),x(0);try{let S=(await V.stop()).trim();S?(g(null),c("idle"),e(S)):L(s==="en"?"No speech detected":"\u672A\u8BC6\u522B\u5230\u8BED\u97F3")}catch(S){let O=S instanceof Error?S.message:String(S);O==="RECORDING_TOO_SHORT"?L(s==="en"?"Too short":"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED"):O==="SPEECH_UNAVAILABLE"?L(s==="en"?"Voice unavailable":"\u8BED\u97F3\u4E0D\u53EF\u7528"):L(s==="en"?"Transcription failed":"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",O)}finally{m(0)}},[ae,s,e,L]),N=(0,Te.useCallback)(()=>{ae(),Q(),w.current==="starting"&&(q.current="cancel");let V=b.current;b.current=null,V&&V.cancel().catch(()=>{}),g(null),c("idle"),x(0),m(0)},[Q,ae]),_=(0,Te.useCallback)(async V=>{if(!(i||!se)&&!(w.current!=="idle"&&w.current!=="error")){Q(),g(null),x(0),m(0),h(V),M.current=V,q.current="none",D.current=Date.now(),c("starting");try{let S=await J(),O=q.current;if(q.current="none",O==="cancel"){ae(),await S.cancel().catch(()=>{}),c("idle");return}if(b.current=S,z.current=Date.now(),O==="finish"){await k();return}O==="lock"&&(h("locked"),M.current="locked"),c("recording"),j.current=window.setInterval(()=>{m((Date.now()-z.current)/1e3)},100)}catch(S){ae(),q.current="none";let O=S instanceof Error?S.message:String(S);/Permission|NotAllowed|denied/i.test(O)?L(s==="en"?"Mic denied":"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",O):L(s==="en"?"Mic unavailable":"\u9EA6\u514B\u98CE\u4E0D\u53EF\u7528",O)}}},[se,Q,ae,i,k,s,L,J]);(0,Te.useEffect)(()=>{if(d!=="recording"||p!=="locked")return;let V=S=>{S.key==="Escape"&&(S.preventDefault(),N())};return window.addEventListener("keydown",V),()=>window.removeEventListener("keydown",V)},[d,p,N]);let ee=(0,Te.useCallback)(V=>{if(!(V.button!==0&&V.pointerType==="mouse")&&(V.preventDefault(),!(i||!se||w.current==="transcribing"))){if(w.current==="recording"&&M.current==="locked"){k();return}if(w.current==="starting"&&M.current==="locked"){N();return}if(l==="toggle"){_("locked");return}try{V.currentTarget.setPointerCapture(V.pointerId)}catch{}_("hold")}},[_,N,se,i,k,l]),B=(0,Te.useCallback)(V=>{try{V.currentTarget.hasPointerCapture(V.pointerId)&&V.currentTarget.releasePointerCapture(V.pointerId)}catch{}if(l==="toggle"||M.current==="locked")return;let S=Date.now()-D.current;if(w.current==="starting"){l==="hybrid"&&S<hv?(q.current="lock",h("locked"),M.current="locked"):q.current="cancel";return}w.current==="recording"&&(l==="hybrid"&&S<hv?(h("locked"),M.current="locked"):k())},[k,l]),H=(0,Te.useCallback)(V=>{if(V.key==="Escape"&&(w.current==="recording"||w.current==="starting")){V.preventDefault(),N();return}(V.key===" "||V.key==="Enter")&&!V.repeat&&(V.preventDefault(),w.current==="recording"?k():(w.current==="idle"||w.current==="error")&&_(l==="hold"?"hold":"locked"))},[_,N,k,l]),ie=(0,Te.useCallback)(V=>{l==="hold"&&(V.key===" "||V.key==="Enter")&&(V.preventDefault(),w.current==="recording"&&k())},[k,l]),re=d==="recording"&&p==="locked",ge=d==="recording"&&p==="hold",I=se?d==="recording"?re?"recording-locked":"recording":d:"unavailable",oe=s==="en"?l==="hold"?"Hold to speak":l==="toggle"?"Voice":"Tap or hold":l==="hold"?"\u6309\u4F4F\u8BF4\u8BDD":l==="toggle"?"\u70B9\u51FB\u8BF4\u8BDD":"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",$=se?d==="error"&&f?f.detail:re?s==="en"?"Click to finish (Esc cancels)":"\u70B9\u51FB\u5B8C\u6210\uFF08Esc \u53D6\u6D88\uFF09":ge?s==="en"?"Release to transcribe":"\u677E\u5F00\u5B8C\u6210\u8BC6\u522B":s==="en"?"Hold to speak or tap to lock recording":"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3":s==="en"?"Voice input unavailable":"\u8BED\u97F3\u8F93\u5165\u6682\u4E0D\u53EF\u7528",at=["dui-voice-capsule",r?"dui-voice-capsule-compact":"",o&&d==="idle"?"dui-voice-capsule-icon":"",u||""].filter(Boolean).join(" ");return(0,He.jsxs)("span",{className:at,"data-state":I,title:$,children:[(0,He.jsx)("button",{type:"button",className:"dui-voice-main",disabled:i||!se||d==="transcribing","aria-label":$,"aria-pressed":d==="recording",onPointerDown:ee,onPointerUp:B,onPointerCancel:()=>{M.current!=="locked"&&N()},onKeyDown:H,onKeyUp:ie,children:d==="starting"||d==="transcribing"?(0,He.jsxs)(He.Fragment,{children:[(0,He.jsx)(fi,{size:13}),(0,He.jsx)("span",{className:"dui-voice-text",children:d==="starting"?s==="en"?"Starting\u2026":"\u51C6\u5907\u4E2D\u2026":s==="en"?"Transcribing\u2026":"\u8BC6\u522B\u4E2D\u2026"})]}):d==="recording"?(0,He.jsxs)(He.Fragment,{children:[re?(0,He.jsx)("span",{className:"dui-voice-stop-dot","aria-hidden":"true",children:(0,He.jsx)(ip,{size:8})}):(0,He.jsx)("span",{className:"dui-voice-rec-dot","aria-hidden":"true"}),(0,He.jsx)("span",{className:"dui-voice-bars","aria-hidden":"true",children:Z2.map((V,S)=>{let O=Math.round(4+Math.min(1,y*V+.14)*10);return(0,He.jsx)("span",{className:"dui-voice-bar",style:{height:`${O}px`}},S)})}),(0,He.jsxs)("span",{className:"dui-voice-timer dui-num",children:[C.toFixed(1),"s"]}),(0,He.jsx)("span",{className:"dui-voice-hint",children:re?s==="en"?"Done":"\u70B9\u51FB\u5B8C\u6210":s==="en"?"Release":"\u677E\u5F00\u5B8C\u6210"})]}):d==="error"&&f?(0,He.jsxs)(He.Fragment,{children:[(0,He.jsx)(Py,{size:13}),(0,He.jsx)("span",{className:"dui-voice-text",role:"alert",children:f.short})]}):(0,He.jsxs)(He.Fragment,{children:[(0,He.jsx)(Vy,{size:14}),!o&&(0,He.jsx)("span",{className:"dui-voice-text",children:se?oe:s==="en"?"No mic":"\u8BED\u97F3\u4E0D\u53EF\u7528"})]})}),re&&(0,He.jsx)("button",{type:"button",className:"dui-voice-cancel","aria-label":s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",title:s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",onClick:V=>{V.stopPropagation(),N()},children:(0,He.jsx)(pp,{size:11})})]})}function pi(e,t){let n=String(e??"");if(!n)return"";if(n=n.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi,"").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi,"").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*$/gi,"").replace(/<command-message\b[^>]*>[\s\S]*$/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*$/gi,""),t?.unwrapUserWrapper!==!1){let a=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*\n?([\s\S]+)$/.exec(n);a&&a[1].trim().length>0&&(n=a[1])}return n.replace(/\n{3,}/g,`

`).trim()}function xr(e){if(!(e==null||e==="")){if(typeof e=="string")return e;try{return JSON.stringify(e,null,2)}catch{return String(e)}}}function Cv(e,t){if(t)return"error";let n=typeof e=="string"?e.toLowerCase().trim():"";return n==="running"||n==="pending"||n==="in_progress"||n==="executing"?"running":n==="error"||n==="failed"||n==="rejected"?"error":"done"}function Ev(e,t){return La(e,t)}function Bs(e){if(!e)return!1;let t=e.trim();return t.startsWith("{")&&(t.endsWith("}")||/"(?:code|description|script|source)"\s*:/.test(t))}function W2(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let n=e,a=typeof n.name=="string"&&n.name.trim()||typeof n.toolName=="string"&&n.toolName.trim()||typeof n.tool=="string"&&n.tool.trim()||"tool",i=typeof n.id=="string"&&n.id||typeof n.callId=="string"&&n.callId||typeof n.toolCallId=="string"&&n.toolCallId||t,r=n.input??n.args??n.arguments,o=n.output??n.result??n.content??n.error,l=n.durationMs??n.duration_ms??n.elapsedMs,s=typeof l=="number"&&Number.isFinite(l)&&l>=0?l:void 0,u=r!==void 0?xr(r):void 0,d=o!==void 0?xr(o):void 0,c=typeof n.summary=="string"&&n.summary.trim()||Ev(a,r);return{id:i,name:a,...c?{summary:c}:{},...u!==void 0?{input:u}:{},...d!==void 0?{output:d}:{},status:Cv(n.status,!!(n.isError??n.is_error??n.error)),...s!==void 0?{durationMs:s}:{}}}function up(e,t){if(!Array.isArray(e)||e.length===0)return;let n=[];return e.forEach((a,i)=>{let r=W2(a,`${t}-sub-${i}`);r&&n.push(r)}),n.length>0?n:void 0}function cp(e,t){if(!e||e.length===0)return t;if(!t||t.length===0)return e;let n=new Map,a=[];for(let i of e){let r={...i};n.set(r.id,r),a.push(r)}for(let i of t){let r=n.get(i.id);if(r)r.name==="tool"&&i.name&&i.name!=="tool"&&(r.name=i.name),!r.summary&&i.summary&&(r.summary=i.summary),!r.input&&i.input&&(r.input=i.input),i.output&&!r.output&&(r.output=i.output),r.durationMs===void 0&&i.durationMs!==void 0&&(r.durationMs=i.durationMs),i.status==="error"?r.status="error":r.status!=="error"&&i.status==="done"&&(r.status="done");else{let o={...i};n.set(o.id,o),a.push(o)}}return a}function gv(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let n=e,a=n.function&&typeof n.function=="object"&&!Array.isArray(n.function)?n.function:null,i=typeof n.name=="string"&&n.name.trim()||typeof n.toolName=="string"&&n.toolName.trim()||typeof a?.name=="string"&&a.name.trim()||"tool",r=typeof n.id=="string"&&n.id||typeof n.callId=="string"&&n.callId||typeof n.toolCallId=="string"&&n.toolCallId||typeof n.tool_call_id=="string"&&n.tool_call_id||t,o=n.input??n.args??n.arguments??a?.arguments,l=n.output??n.result??n.content??n.error,s=n.durationMs??n.duration_ms??n.elapsedMs,u=typeof s=="number"&&Number.isFinite(s)&&s>=0?s:void 0,d=o!==void 0?xr(o):void 0,c=l!==void 0?xr(l):void 0,p=typeof n.code=="string"&&n.code.trim().length>0?n.code.replace(/\r\n/g,`
`):void 0,h=typeof n.summary=="string"&&n.summary.trim()?n.summary.trim():void 0,y=up(n.subCalls??n.sub_calls??n.ptcSubCalls??n.children,r),x=p,C=h&&!Bs(h)?h:void 0;if(bn(i)==="code"){let m=_o({name:i,summary:h,input:d,code:p});!x&&m.code&&(x=m.code),!C&&m.description&&(C=m.description)}return C||(C=Ev(i,o)),{id:r,name:i,...C?{summary:C}:{},status:Cv(n.status,!!(n.isError??n.is_error??n.error)),...u!==void 0?{durationMs:u}:{},...d!==void 0?{input:d}:{},...c!==void 0?{output:c}:{},...x!==void 0?{code:x}:{},...y?{subCalls:y}:{}}}function J2(e,t){(e.name==="tool"||!e.name)&&t.name&&t.name!=="tool"&&(e.name=t.name),(!e.summary||Bs(e.summary))&&t.summary&&!Bs(t.summary)&&(e.summary=t.summary),!e.input&&t.input&&(e.input=t.input),!e.output&&t.output&&(e.output=t.output),!e.code&&t.code&&(e.code=t.code),e.durationMs===void 0&&t.durationMs!==void 0&&(e.durationMs=t.durationMs),t.status==="error"?e.status="error":e.status!=="error"&&t.status==="done"&&(e.status="done");let n=cp(e.subCalls,t.subCalls);if(n&&n.length>0&&(e.subCalls=n),bn(e.name)==="code"){let a=_o(e);!e.code&&a.code&&(e.code=a.code),(!e.summary||Bs(e.summary))&&a.description&&(e.summary=a.description)}}function $2(e){if(!Array.isArray(e)||e.length===0)return[];let t=[];return e.forEach((n,a)=>{if(!n||typeof n!="object"||Array.isArray(n))return;let i=n,r=typeof i.content=="string"?i.content.trim():"",o=typeof i.label=="string"&&i.label.trim()?i.label.trim():"";if(!r&&!o)return;let l=Array.isArray(i.tags)?i.tags.filter(s=>typeof s=="string"&&s.trim().length>0):void 0;t.push({id:typeof i.id=="string"&&i.id||`ctx-rec-${a}`,label:o||(l?.[0]??"context"),...l&&l.length>0?{tags:l}:{},content:r})}),t}function hi(e,t){if(t.length===0)return e;let n=new Set(e.map(i=>`${i.label}::${i.content}`)),a=[...e];for(let i of t){let r=`${i.label}::${i.content}`;n.has(r)||(n.add(r),a.push(i))}return a}function ew(e){if(!Array.isArray(e)||e.length===0)return;let t=[];for(let n of e){if(!n||typeof n!="object"||Array.isArray(n))continue;let a=n,i=a.kind;(i==="svg"||i==="html"||i==="diagram"||i==="chart"||i==="dsh-ui")&&typeof a.content=="string"&&t.push({kind:i,content:a.content,...typeof a.title=="string"?{title:a.title}:{},...typeof a.caption=="string"?{caption:a.caption}:{},...typeof a.aspectRatio=="string"?{aspectRatio:a.aspectRatio}:{},...typeof a.height=="number"?{height:a.height}:{},...typeof a.rawLanguage=="string"?{rawLanguage:a.rawLanguage}:{},...typeof a.closed=="boolean"?{closed:a.closed}:{}})}return t.length>0?t:void 0}function Av(e){let t=[],n=new Map,a=[];return e.forEach((i,r)=>{if(!i||typeof i!="object")return;let o=typeof i.role=="string"?i.role.toLowerCase().trim():"",l=!!(i.isMeta??i.is_meta??i.meta);if(o==="tool"||o==="tool_result"){let k=typeof i.toolCallId=="string"&&i.toolCallId||typeof i.tool_call_id=="string"&&i.tool_call_id||typeof i.tool_use_id=="string"&&i.tool_use_id||typeof i.callId=="string"&&i.callId||"",N=k?n.get(k):void 0;if(N){let _=xr(i.output??i.content??i.result??i.text);_&&(N.output=_),i.isError||i.is_error||i.error?N.status="error":N.status==="running"&&(N.status="done");let ee=i.durationMs??i.duration_ms;typeof ee=="number"&&Number.isFinite(ee)&&ee>=0&&(N.durationMs=ee);let B=up(i.subCalls??i.sub_calls??i.ptcSubCalls,N.id);B&&(N.subCalls=cp(N.subCalls,B))}return}if(o!=="user"&&o!=="assistant"&&o!=="system")return;let s=[],u=[],d=new Set,c=[],p=new Map,h=k=>{let N=k.trim();!N||d.has(N)||(d.add(N),u.push(N))},y=k=>{let N=p.get(k.id);N?J2(N,k):(c.push(k),p.set(k.id,k),n.set(k.id,k))},x=i.reasoningDurationMs??i.reasoning_duration_ms,C=typeof x=="number"&&Number.isFinite(x)&&x>=0?x:void 0,m=typeof i.text=="string"?i.text:"",f=m.trim().length>0;f&&s.push(m),typeof i.content=="string"?!f&&i.content.length>0&&s.push(i.content):Array.isArray(i.content)&&i.content.forEach((k,N)=>{if(typeof k=="string"){!f&&k.length>0&&s.push(k);return}if(!k||typeof k!="object")return;let _=k,ee=typeof _.type=="string"?_.type.toLowerCase():"";if(ee==="text"||ee==="output_text"||ee==="input_text")!f&&typeof _.text=="string"&&_.text.length>0&&s.push(_.text);else if(ee==="thinking"||ee==="reasoning"){let B=typeof _.thinking=="string"&&_.thinking||typeof _.reasoning=="string"&&_.reasoning||typeof _.text=="string"&&_.text||"";B&&h(B);let H=_.durationMs??_.duration_ms;C===void 0&&typeof H=="number"&&Number.isFinite(H)&&H>=0&&(C=H)}else if(ee==="tool_use"||ee==="tool-call"||ee==="tool_call"){let B=gv(_,`tool-${r}-${N}`);B&&y(B)}else if(ee==="tool_result"||ee==="tool-result"){let B=typeof _.tool_use_id=="string"&&_.tool_use_id||typeof _.toolCallId=="string"&&_.toolCallId||typeof _.tool_call_id=="string"&&_.tool_call_id||"",H=B?n.get(B):void 0;if(H){let ie=xr(_.output??_.content??_.result);ie&&(H.output=ie),_.is_error||_.isError?H.status="error":H.status==="running"&&(H.status="done");let re=_.durationMs??_.duration_ms;typeof re=="number"&&Number.isFinite(re)&&re>=0&&(H.durationMs=re);let ge=up(_.subCalls??_.sub_calls??_.ptcSubCalls,H.id);ge&&(H.subCalls=cp(H.subCalls,ge))}}});let g=typeof i.reasoning=="string"&&i.reasoning||typeof i.thinking=="string"&&i.thinking||typeof i.reasoning_content=="string"&&i.reasoning_content||typeof i.reasoningContent=="string"&&i.reasoningContent||"";if(g.trim()){let k=u.join(`

`).trim();g.trim()!==k&&h(g)}let b=i.tools??i.toolCalls??i.tool_calls;Array.isArray(b)&&b.forEach((k,N)=>{let _=gv(k,`tool-${r}-t${N}`);_&&y(_)});let w=s.join(`
`),M=$2(i.contextInjections??i.context_injections),D=zs(w),z=hi(M,D),q=pi(w,{unwrapUserWrapper:o==="user"}),j=u.join(`

`).trim()||void 0,Z=i.timeline??i.todoTimeline,F=ew(i.visuals),te=typeof i.error=="string"&&i.error.trim()?i.error.trim():void 0,R=!!i.streaming,G=i.turnDurationMs??i.turn_duration_ms,W=typeof G=="number"&&Number.isFinite(G)&&G>=0?G:void 0,se=i.durationMs??i.duration_ms??i.elapsedMs,ae=typeof se=="number"&&Number.isFinite(se)&&se>=0?se:void 0;if(o==="user"||o==="system"){if(z.length>0&&(a=hi(a,z)),l||!q)return}else{let k=hi(a,z);if(a=[],!q&&!j&&c.length===0&&k.length===0&&!Z&&(!F||F.length===0)&&!te&&!R)return;let N=i.createdAt??i.created_at??i.timestamp,_=typeof N=="string"||typeof N=="number"?N:void 0,ee=typeof i.id=="string"&&i.id||typeof i.messageId=="string"&&i.messageId||`msg-${r}`;t.push({id:ee,role:"assistant",text:q,..._!==void 0?{createdAt:_}:{},...R?{streaming:!0}:{},...c.length>0?{tools:c}:{},...k.length>0?{contextInjections:k}:{},...ae!==void 0?{durationMs:ae}:{},...W!==void 0?{turnDurationMs:W}:{},...C!==void 0?{reasoningDurationMs:C}:{},...Z!=null?{timeline:Z}:{},...F?{visuals:F}:{},...te?{error:te}:{},...j?{reasoning:j}:{},...l?{isMeta:!0}:{}});return}let Q=i.createdAt??i.created_at??i.timestamp,L=typeof Q=="string"||typeof Q=="number"?Q:void 0,J=typeof i.id=="string"&&i.id||typeof i.messageId=="string"&&i.messageId||`msg-${r}`;t.push({id:J,role:o,text:q,...L!==void 0?{createdAt:L}:{},...l?{isMeta:!0}:{}})}),t}function tw(e){let t=[],n=[],a=[],i=()=>{if(n.length===0)return;let r=n;n=[];let o=r.map(R=>pi(R.text,{unwrapUserWrapper:!1})),l=r.some(R=>!!R.streaming),s=-1;for(let R=o.length-1;R>=0;R-=1)if(o[R].length>0){s=R;break}let u=s>=0&&r.slice(s+1).some(R=>!!(R.tools&&R.tools.length>0)),d=l&&u?-1:s,c=[],p,h,y,x,C,m,f=0,g=0,b=0,w=!1,M=new Set,D=[],z=new Set,q=(R,G,W)=>{let se=`${R.label}::${R.content}`;z.has(se)||(z.add(se),c.push({id:`${G}:ctx:${R.id||W}`,kind:"context",item:R}))};a.length>0&&(a.forEach((R,G)=>{q(R,r[0].id,G)}),a=[]);let j=R=>{if(R)for(let G of R){let W=`${G.kind}::${G.title??""}::${G.content}`;M.has(W)||(M.add(W),D.push(G))}};r.forEach((R,G)=>{if(R.createdAt!==void 0){y=R.createdAt;let Q=typeof R.createdAt=="number"?R.createdAt:Date.parse(R.createdAt);Number.isFinite(Q)&&((C===void 0||Q<C)&&(C=Q),(m===void 0||Q>m)&&(m=Q))}R.timeline!==void 0&&R.timeline!==null&&(p=R.timeline),R.error&&(h=R.error),typeof R.turnDurationMs=="number"&&Number.isFinite(R.turnDurationMs)&&R.turnDurationMs>=0&&(x=x===void 0?R.turnDurationMs:Math.max(x,R.turnDurationMs)),typeof R.durationMs=="number"&&Number.isFinite(R.durationMs)&&R.durationMs>=0&&(f+=R.durationMs,g+=1),R.contextInjections&&R.contextInjections.length>0&&R.contextInjections.forEach((Q,L)=>{q(Q,R.id,L)});let W=zs(R.text);W.length>0&&W.forEach((Q,L)=>{q(Q,`${R.id}:inline`,L)});let se=R.reasoning?pi(R.reasoning,{unwrapUserWrapper:!1}):"";if(se){let Q=!!(R.tools&&R.tools.length>0);c.push({id:`${R.id}:reasoning`,kind:"reasoning",text:se,streaming:!!(R.streaming&&!o[G]&&!Q),...typeof R.reasoningDurationMs=="number"&&Number.isFinite(R.reasoningDurationMs)&&R.reasoningDurationMs>=0?{durationMs:R.reasoningDurationMs}:{}})}let ae=o[G];ae&&G!==d&&c.push({id:`${R.id}:thought`,kind:"thought",text:ae,createdAt:R.createdAt}),R.tools&&R.tools.length>0&&R.tools.forEach((Q,L)=>{typeof Q.durationMs=="number"&&Number.isFinite(Q.durationMs)&&Q.durationMs>=0&&(b+=Q.durationMs,w=!0),c.push({id:`${R.id}:tool:${Q.id||L}`,kind:"tool",trace:Q})}),G===d&&j(R.visuals)}),r.forEach((R,G)=>{G!==d&&j(R.visuals)});let Z=d>=0?o[d]:"",F=C!==void 0&&m!==void 0&&m>C?m-C:void 0,te=x!==void 0?x:F!==void 0?F:g>0?f:w?b:void 0;!Z&&c.length===0&&p===void 0&&D.length===0&&!h&&!l||t.push({kind:"assistant-turn",id:r[0].id,streaming:l,...h?{error:h}:{},...y!==void 0?{createdAt:y}:{},...te!==void 0?{durationMs:te}:{},workSteps:c,...p!==void 0?{timeline:p}:{},finalText:Z,finalVisuals:D,messages:r})};for(let r of e)if(r.role==="user"){let o=hi(r.contextInjections?[...r.contextInjections]:[],zs(r.text));o.length>0&&(a=hi(a,o));let l=pi(r.text,{unwrapUserWrapper:!0});if(r.isMeta||!l)continue;i(),t.push({kind:"user",id:r.id,message:r,text:l})}else if(r.role==="system"){let o=hi(r.contextInjections?[...r.contextInjections]:[],zs(r.text));o.length>0&&(a=hi(a,o));let l=pi(r.text,{unwrapUserWrapper:!1});if(r.isMeta||!l)continue;i(),t.push({kind:"system",id:r.id,message:r,text:l})}else n.push(r);return i(),t}function nw(e){return e.status==="running"?!0:!!e.subCalls?.some(t=>t.status==="running")}function aw(e,t,n){let a=bn(e.name);if(a==="code"){let r=_o(e),o=e.subCalls?[...e.subCalls].reverse().find(s=>s.status==="running"):void 0;if(o){let s=bn(o.name),u=r.description||La(o.name,o.summary??o.input);return{label:_a(s,u,!1,t,n),activityKind:s}}let l=r.description||La(e.name,e.summary??e.input);return{label:_a("code",l,!1,t,n),activityKind:"code"}}let i=La(e.name,e.summary??e.input);return{label:_a(a,i,!1,t,n),activityKind:a}}function Nv(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),a=t%60;return`${String(n).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function Tv(e,t,n){if(!e)return{label:_a("thinking",void 0,!1,t,n),activityKind:"thinking",showSubagentPill:!1};let a=Math.max(0,Number(e.activeSubagents)||0),i=e.detail?.trim()||void 0;if(e.phase==="tool"&&e.toolName){let r=bn(e.toolName),o=La(e.toolName,i)??i;return{label:_a(r,o,!1,t,n),activityKind:r,showSubagentPill:r!=="subagents"&&a>0}}if(e.phase==="subagent"||a>0){let r=i||(a>0?n==="en"?`${a} active`:`${a} \u4E2A\u5E76\u884C`:void 0);return{label:_a("subagents",r,!1,t,n),activityKind:"subagents",showSubagentPill:!1}}return{label:_a("thinking",void 0,!1,t,n),activityKind:"thinking",showSubagentPill:!1}}function vr(e){return e>=1e3?`${(e/1e3).toFixed(1)}s`:`${Math.round(e)}ms`}function Os({activity:e,size:t=14}){switch(e){case"context":return(0,v.jsx)(vv,{size:t});case"thinking":return(0,v.jsx)(bv,{size:t});case"read":case"readImage":case"webFetch":return(0,v.jsx)(fp,{size:t});case"search":return(0,v.jsx)(mp,{size:t});case"write":case"edit":return(0,v.jsx)(yv,{size:t});case"commands":return(0,v.jsx)(xv,{size:t});case"code":return(0,v.jsx)(Zy,{size:t});case"webSearch":return(0,v.jsx)(Ky,{size:t});case"subagents":return(0,v.jsx)(Wy,{size:t});case"plan":return(0,v.jsx)(Jy,{size:t});case"questions":return(0,v.jsx)(wv,{size:t});default:return(0,v.jsx)(gp,{size:t})}}function Mv(e){let t=e.trim();if(t.startsWith("{")&&t.endsWith("}")||t.startsWith("[")&&t.endsWith("]"))try{return JSON.stringify(JSON.parse(t),null,2)}catch{return e}return e}function iw({code:e,locale:t}){let[n,a]=(0,ye.useState)(!1),i=t==="en";return(0,v.jsxs)("div",{className:"dui-md-codewrap dui-l4-code",children:[(0,v.jsxs)("div",{className:"dui-md-codebar",children:[(0,v.jsx)("span",{className:"dui-md-codelang dui-mono",children:"TypeScript"}),(0,v.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":i?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{let o=typeof navigator<"u"?navigator.clipboard:void 0;o&&typeof o.writeText=="function"&&o.writeText(e).then(()=>{a(!0),setTimeout(()=>a(!1),1600)})},children:[n?(0,v.jsx)(yr,{size:12}):(0,v.jsx)(hp,{size:12}),(0,v.jsx)("span",{children:n?i?"Copied":"\u5DF2\u590D\u5236":i?"Copy":"\u590D\u5236"})]})]}),(0,v.jsx)("pre",{className:"dui-md-pre dui-l4-code-pre",children:(0,v.jsx)("code",{children:e})})]})}function rw({subCall:e,locale:t}){let[n,a]=(0,ye.useState)(e.status==="error"),i=t==="en",r=bn(e.name),o=op(e.name,t),l=La(e.name,e.summary??e.input)??"",s=!!(e.input||e.output),u=e.status==="running";return(0,v.jsxs)("div",{className:"dui-l4-subcall","data-status":e.status||"done","data-open":n?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l4-subcall-row",disabled:!s,"aria-expanded":s?n:void 0,onClick:()=>s&&a(d=>!d),children:[(0,v.jsxs)("span",{className:"dui-l4-subcall-icon","data-expandable":s?"true":void 0,"aria-hidden":"true",children:[(0,v.jsx)("span",{className:"dui-l4-subcall-icon-default",children:(0,v.jsx)(Os,{activity:r,size:13})}),s&&(0,v.jsx)("span",{className:"dui-l4-subcall-icon-chevron",children:n?(0,v.jsx)(Bo,{size:12}):(0,v.jsx)(br,{size:12})})]}),(0,v.jsx)("span",{className:"dui-l4-subcall-copy",children:u?(0,v.jsx)(Oo,{active:!0,className:"dui-l3-shimmer",children:l?`${o} \xB7 ${l}`:o}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l4-subcall-primary",children:o}),l&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,v.jsx)("span",{className:"dui-l4-subcall-detail",title:l,children:l})]})]})}),(e.status==="error"||e.durationMs!==void 0)&&(0,v.jsxs)("span",{className:"dui-l3-meta dui-num",children:[e.status==="error"&&(0,v.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":i?"Error":"\u5931\u8D25"}),e.durationMs!==void 0&&(0,v.jsx)("span",{className:"dui-l3-dur",children:vr(e.durationMs)})]})]}),s&&(0,v.jsx)("div",{className:"dui-collapse","data-open":n?"true":void 0,children:(0,v.jsx)("div",{className:"dui-collapse-body",children:(0,v.jsxs)("div",{className:"dui-l4-subcall-body",children:[e.input&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:i?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:Mv(e.input)})})]}),e.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:i?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.output})})]})]})})})]})}function ow({step:e,locale:t,renderMath:n,renderVisualBlock:a,onCitationClick:i}){let r=e.kind==="tool"&&e.trace.status==="error",[o,l]=(0,ye.useState)(r),s=t==="en",u,d="",c="",p=!1,h,y,x=!1,C=e.kind==="tool"&&bn(e.trace.name)==="code",m=C?_o(e.trace):null,f=e.kind==="tool"&&e.trace.subCalls?e.trace.subCalls:[],g=f.some(w=>w.status==="running");if(e.kind==="context")u=(0,v.jsx)(vv,{size:14}),d=s?"Context injection":"\u4E0A\u4E0B\u6587\u6CE8\u5165",c=e.item.label,x=!!(e.item.content||e.item.tags&&e.item.tags.length>0);else if(e.kind==="reasoning"){let w=!!e.streaming;u=(0,v.jsx)(bv,{size:14,className:w?"dui-thinking-pulse":void 0}),d=w?s?"Thinking":"\u601D\u8003\u4E2D":s?"Thinking":"\u601D\u8003",p=w,y=e.durationMs,x=e.text.trim().length>0}else if(e.kind==="thought"){u=(0,v.jsx)(wv,{size:14}),d=s?"Intermediate analysis":"\u4E2D\u95F4\u5206\u6790";let w=e.text.replace(/\s+/g," ").trim();c=w.length>56?`${w.slice(0,55)}\u2026`:w,x=e.text.trim().length>0}else if(C&&m)u=(0,v.jsx)(Os,{activity:"code",size:14}),d=op(e.trace.name,t),c=m.description||La(e.trace.name,e.trace.summary??e.trace.input)||"",p=e.trace.status==="running"||g,h=e.trace.status||"done",y=e.trace.durationMs,x=!!(m.code||e.trace.input||e.trace.output||f.length>0);else{let w=bn(e.trace.name);u=(0,v.jsx)(Os,{activity:w,size:14}),d=op(e.trace.name,t),c=La(e.trace.name,e.trace.summary??e.trace.input)??"",p=e.trace.status==="running",h=e.trace.status||"done",y=e.trace.durationMs,x=!!(e.trace.input||e.trace.output)}let b=f.length===1?f[0].name:f.length>1?s?`${f.length} calls`:`${f.length} \u6B21\u8C03\u7528`:"";return(0,v.jsxs)("div",{className:"dui-l3-step","data-kind":e.kind,"data-ptc":C?"true":void 0,"data-status":h,"data-open":o?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l3-row",disabled:!x,"aria-expanded":x?o:void 0,onClick:()=>x&&l(w=>!w),children:[(0,v.jsxs)("span",{className:"dui-l3-icon-slot","data-expandable":x?"true":void 0,"aria-hidden":"true",children:[(0,v.jsx)("span",{className:"dui-l3-icon-default",children:u}),x&&(0,v.jsx)("span",{className:"dui-l3-icon-chevron",children:o?(0,v.jsx)(Bo,{size:13}):(0,v.jsx)(br,{size:13})})]}),(0,v.jsx)("span",{className:"dui-l3-copy",children:p?(0,v.jsx)(Oo,{active:!0,className:"dui-l3-shimmer",children:c?`${d} \xB7 ${c}`:d}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-primary",children:d}),c&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,v.jsx)("span",{className:"dui-l3-detail",title:c,children:c})]})]})}),(b||h==="error"||y!==void 0)&&(0,v.jsxs)("span",{className:"dui-l3-meta dui-num",children:[b&&(0,v.jsx)("span",{className:"dui-pill dui-l3-subcalls-pill","data-running":g?"true":void 0,children:g?(0,v.jsx)(Oo,{active:!0,children:b}):b}),h==="error"&&(0,v.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":s?"Error":"\u5931\u8D25"}),y!==void 0&&(0,v.jsx)("span",{className:"dui-l3-dur",children:vr(y)})]})]}),x&&(0,v.jsx)("div",{className:"dui-collapse","data-open":o?"true":void 0,children:(0,v.jsx)("div",{className:"dui-collapse-body",children:(0,v.jsxs)("div",{className:"dui-l4-well","data-kind":e.kind,"data-ptc":C?"true":void 0,children:[e.kind==="context"&&(0,v.jsxs)(v.Fragment,{children:[e.item.tags&&e.item.tags.length>0&&(0,v.jsx)("div",{className:"dui-l4-tags",children:e.item.tags.map(w=>(0,v.jsxs)("span",{className:"dui-l4-tag",children:[(0,v.jsx)("span",{className:"dui-l4-tag-name",children:w}),(0,v.jsx)("span",{className:"dui-l4-tag-status",children:s?"loaded":"\u5DF2\u8F7D\u5165"})]},w))}),e.item.content&&(0,v.jsx)("pre",{className:"dui-l4-pre",children:e.item.content})]}),e.kind==="reasoning"&&(0,v.jsx)("div",{className:"dui-l4-reasoning-prose",children:(0,v.jsx)(gi,{text:e.text,locale:t,streaming:!!e.streaming,renderMath:n,renderVisualBlock:a,onCitationClick:i})}),e.kind==="thought"&&(0,v.jsx)(gi,{text:e.text,locale:t,renderMath:n,renderVisualBlock:a,onCitationClick:i}),e.kind==="tool"&&C&&m&&(0,v.jsxs)("div",{className:"dui-l4-ptc",children:[typeof e.trace.durationMs=="number"&&(0,v.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,v.jsx)("span",{className:"dui-pill",children:s?`Duration ${vr(e.trace.durationMs)}`:`\u8017\u65F6 ${vr(e.trace.durationMs)}`})}),m.code?(0,v.jsx)(iw,{code:m.code,locale:t}):e.trace.input?(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.input})})]}):null,f.length>0&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?`Sub-calls (${f.length})`:`\u5DE5\u5177\u8C03\u7528 (${f.length})`}),(0,v.jsx)("div",{className:"dui-l4-subcalls",children:f.map(w=>(0,v.jsx)(rw,{subCall:w,locale:t},w.id))})]}),e.trace.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.output})})]})]}),e.kind==="tool"&&!C&&(0,v.jsxs)("div",{className:"dui-l4-tool",children:[typeof e.trace.durationMs=="number"&&(0,v.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,v.jsx)("span",{className:"dui-pill",children:s?`Duration ${vr(e.trace.durationMs)}`:`\u8017\u65F6 ${vr(e.trace.durationMs)}`})}),e.trace.input&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:Mv(e.trace.input)})})]}),e.trace.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.output})})]})]})]})})})]})}function dp({steps:e,live:t,desiredLiveTitle:n,liveActivityKind:a="thinking",subagentCount:i=0,elapsedSec:r=0,recentAction:o,defaultOpen:l,locale:s,renderMath:u,renderVisualBlock:d,onCitationClick:c}){let[p,h]=(0,ye.useState)(l);(0,ye.useEffect)(()=>{l&&h(!0)},[l]);let y=(0,ye.useMemo)(()=>e.filter(b=>b.kind==="tool").map(b=>b.trace),[e]),x=(0,ye.useMemo)(()=>kv(y,s),[y,s]),C=(0,ye.useMemo)(()=>_a("thinking",void 0,!1,y,s),[y,s]),m=x2(n||C,t,500),f=e.length>0,g=f&&p;return(0,v.jsxs)("div",{className:"dui-l2-group","data-live":t?"true":void 0,"data-open":g?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l2-toggle",disabled:!f,"aria-expanded":f?g:void 0,onClick:()=>f&&h(b=>!b),children:[(0,v.jsx)("span",{className:"dui-l2-icon-slot","data-live-swap":t&&f?"true":void 0,"aria-hidden":"true",children:t?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l2-icon-live",children:(0,v.jsx)(Os,{activity:a,size:14})}),f&&(0,v.jsx)("span",{className:"dui-l2-icon-hover",children:g?(0,v.jsx)(Bo,{size:13}):(0,v.jsx)(br,{size:13})})]}):(0,v.jsx)("span",{className:"dui-l2-chevron",children:g?(0,v.jsx)(Bo,{size:13}):(0,v.jsx)(br,{size:13})})}),(0,v.jsx)("span",{className:"dui-l2-title-wrap",children:t?(0,v.jsx)(Oo,{active:!0,className:"dui-l2-shimmer",children:m}):(0,v.jsx)("span",{className:"dui-l2-label",children:x})}),t&&i>0&&(0,v.jsx)("span",{className:"dui-pill dui-num","data-tone":"accent",children:s==="en"?`${i} subagents`:`${i} \u4E2A\u5B50\u4EE3\u7406`}),t&&r>0&&(0,v.jsx)("span",{className:"dui-l2-timer dui-num",children:Nv(r)})]}),t&&o&&e.length===0&&(0,v.jsx)("div",{className:"dui-l2-recent",title:o,children:s==="en"?`Recent: ${o}`:`\u6700\u8FD1\u6B65\u9AA4\uFF1A${o}`}),g&&(0,v.jsx)("div",{className:"dui-l3-list",children:e.map(b=>(0,v.jsx)(ow,{step:b,locale:s,renderMath:u,renderVisualBlock:d,onCitationClick:c},b.id))})]})}function ap({liveActivity:e,elapsedSec:t,locale:n}){let a=Tv(e,[],n),i=Math.max(0,Number(e?.activeSubagents)||0),r=e?.recentActions&&e.recentActions.length>0?e.recentActions[e.recentActions.length-1]:void 0;return(0,v.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,v.jsx)(dp,{steps:[],live:!0,desiredLiveTitle:a.label,liveActivityKind:a.activityKind,subagentCount:a.showSubagentPill?i:0,elapsedSec:t,recentAction:r,defaultOpen:!1,locale:n})})}function lw({turn:e,locale:t,foldCompletedTurns:n,collapsedReplyMode:a,timelineAutoCollapse:i,liveActivity:r,elapsedSec:o,renderMath:l,renderVisualBlock:s,onCitationClick:u}){let[d,c]=(0,ye.useState)(()=>e.streaming||!n);(0,ye.useEffect)(()=>{e.streaming?c(!0):c(!n)},[n,e.streaming]);let p=e.workSteps.length>0,h=(0,ye.useMemo)(()=>{if(!e.streaming)return null;let m=[],f=null;for(let b of e.workSteps)b.kind==="tool"&&(nw(b.trace)?f=b.trace:m.push(b.trace));if(f){let b=aw(f,m,t);return{label:b.label,activityKind:b.activityKind,showSubagentPill:!1}}let g=[];for(let b of m){if(b.subCalls&&b.subCalls.length>0)for(let w of b.subCalls)g.push(w.name);g.push(b.name)}return Tv(r,g,t)},[e.streaming,e.workSteps,r,t]),y=(0,ye.useMemo)(()=>m2({durationMs:e.durationMs,error:e.error,locale:t}),[e.durationMs,e.error,t]),x=Math.max(0,Number(r?.activeSubagents)||0),C=!d&&!e.streaming&&a==="all"?e.workSteps.filter(m=>m.kind==="thought"):[];return(0,v.jsxs)("div",{className:"dui-ai-turn","data-streaming":e.streaming?"true":void 0,children:[e.streaming?(0,v.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,v.jsx)(dp,{steps:e.workSteps,live:!0,desiredLiveTitle:h?.label,liveActivityKind:h?.activityKind??"thinking",subagentCount:h?.showSubagentPill?x:0,elapsedSec:o,defaultOpen:!n,locale:t,renderMath:l,renderVisualBlock:s,onCitationClick:u})}):p?(0,v.jsxs)("div",{className:"dui-l1-turn-process","data-open":d?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l1-toggle","aria-expanded":d,onClick:()=>c(m=>!m),children:[(0,v.jsx)("span",{className:"dui-l1-label dui-num",children:y}),(0,v.jsx)("span",{className:"dui-l1-chevron","aria-hidden":"true",children:d?(0,v.jsx)(Bo,{size:13}):(0,v.jsx)(br,{size:13})})]}),d&&(0,v.jsx)("div",{className:"dui-l1-body",children:(0,v.jsx)(dp,{steps:e.workSteps,live:!1,defaultOpen:!0,locale:t,renderMath:l,renderVisualBlock:s,onCitationClick:u})})]}):null,C.map(m=>(0,v.jsx)("div",{className:"dui-step-thought-inline",children:(0,v.jsx)(gi,{text:m.text,locale:t,renderMath:l,renderVisualBlock:s,onCitationClick:u})},m.id)),e.timeline!==void 0&&e.timeline!==null&&(0,v.jsx)(_s,{timeline:e.timeline,running:e.streaming,locale:t,collapsible:!0,autoCollapseOnComplete:i,defaultCollapsed:i&&!e.streaming,suppressEmptyWorkingPill:!0}),e.finalText.trim().length>0&&(0,v.jsx)("div",{className:"dui-turn-final",children:(0,v.jsx)(gi,{text:e.finalText,locale:t,streaming:e.streaming,renderMath:l,renderVisualBlock:s,onCitationClick:u})}),e.finalVisuals.length>0&&(0,v.jsx)("div",{className:"dui-turn-visuals",children:e.finalVisuals.map((m,f)=>s?(0,v.jsx)("div",{className:"dui-md-visual",children:s(m,f)},f):(0,v.jsx)(gi,{text:`\`\`\`${m.kind==="dsh-ui"?"dsh-ui":`visual-${m.kind}`}
${m.content}
\`\`\``,locale:t,streaming:e.streaming},f))}),e.error&&(0,v.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:e.error})]})}var sw=36,uw=148;function Dv({mode:e,locale:t="zh",compactMode:n=!1,className:a,stepDisplayMode:i="concise",foldCompletedTurns:r,collapsedReplyMode:o="final-only",timelineAutoCollapse:l=!0,showHeader:s,threadTitle:u,scopeLabel:d,sessions:c,activeSessionId:p,onSelectSession:h,onNewSession:y,onDeleteSession:x,onRenameSession:C,onTogglePinSession:m,historyScopeFilters:f,activeHistoryScopeFilter:g,onHistoryScopeFilterChange:b,headerActions:w,messages:M,emptyTitle:D,emptyDescription:z,emptyState:q,quickPrompts:j,renderMath:Z,renderVisualBlock:F,onCitationClick:te,appName:R,initialPrompt:G,lastAssistantText:W,fallbackNarrative:se,liveActivity:ae,timeline:Q,customTimelineNode:L,approvalNode:J,askNode:k,isCompleted:N=!1,launching:_=!1,onLaunchBuiltApp:ee,onOpenAppDetail:B,completionTitle:H,completionDescription:ie,isRunning:re=!1,elapsedSec:ge=0,lastError:I=null,notice:oe=null,contextChips:$,onRemoveContextChip:at,onAddContextChip:V,showComposer:S=!0,inputValue:O,defaultInputValue:Y="",onInputChange:ne,onSend:we,onStop:We,sending:Tt=!1,stopping:na=!1,placeholder:mi,showVoice:Fs=!0,voiceProps:Me,composerLeading:Fe,composerTrailing:qt,triggers:wn}){let Ee=e??(Array.isArray(M)?"chat":"build"),vi=r!==void 0?r:i!=="detailed",[aa,Ua]=(0,ye.useState)(Y),Fa=O!==void 0,bi=Fa?O:aa,[Fo,js]=(0,ye.useState)(!1),[Vs,qs]=(0,ye.useState)(!1),jo=(0,ye.useRef)(null),Vo=(0,ye.useRef)(null),Is=(0,ye.useRef)(null),Tp=(0,ye.useRef)(!1),Gs=(0,ye.useCallback)(U=>{Fa||Ua(U),ne?.(U)},[Fa,ne]),ja=r2({value:bi,onChange:Gs,textareaRef:jo,triggers:wn,disabled:Tt,placement:"above",locale:t,onAddChip:V}),Ps=(0,ye.useCallback)((U=!1)=>{let Xe=Vo.current;Xe&&(U&&typeof Xe.scrollTo=="function"?Xe.scrollTo({top:Xe.scrollHeight,behavior:"smooth"}):Xe.scrollTop=Xe.scrollHeight,qs(!1))},[]);(0,ye.useEffect)(()=>{let U=jo.current;if(!U)return;U.style.height="auto";let Xe=Math.min(uw,Math.max(sw,U.scrollHeight));U.style.height=`${Xe}px`},[bi]),(0,ye.useEffect)(()=>{let U=!!k;U&&!Tp.current&&window.requestAnimationFrame(()=>Ps(!1)),Tp.current=U},[k,Ps]);let Sr=Array.isArray(M)&&M.length>0,Cr=(0,ye.useMemo)(()=>Sr?tw(M):[],[Sr,M]),e0=(0,ye.useMemo)(()=>{if(Sr&&M){let U=M[M.length-1];return`${M.length}:${U?.id??""}:${U?.text.length??0}:${U?.tools?.length??0}:${re}:${N}`}return`${(W??"").length}:${re}:${N}`},[Sr,M,W,re,N]);(0,ye.useEffect)(()=>{Vs||window.requestAnimationFrame(()=>{let U=Vo.current;U&&(U.scrollTop=U.scrollHeight)})},[e0,Vs]),(0,ye.useEffect)(()=>{if(!Fo)return;let U=Xe=>{Is.current&&!Is.current.contains(Xe.target)&&js(!1)};return document.addEventListener("mousedown",U),()=>{document.removeEventListener("mousedown",U)}},[Fo]);let t0=()=>{let U=Vo.current;if(!U)return;let Xe=U.scrollHeight-U.scrollTop-U.clientHeight;qs(Xe>72)},n0=s!==void 0?s:!!(u||d||c&&c.length>0||y||h||w),a0=(0,ye.useMemo)(()=>c?.find(U=>U.id===p||U.active),[c,p]),i0=Ee==="build"?R||(t==="en"?"Build session":"\u6784\u5EFA\u4F1A\u8BDD"):t==="en"?"New conversation":"\u65B0\u5BF9\u8BDD",Mp=Rs(u||a0?.title||"",i0),Ys=re&&!k&&!J,Dp=pi(W??"",{unwrapUserWrapper:!1}),zp=G?pi(G,{unwrapUserWrapper:!0}):"",Er=!Tt&&bi.trim().length>0&&!!we,Rp=U=>{if(U?.preventDefault(),!Er||!we)return;let Xe=bi.trim();Fa||Ua(""),qs(!1),we(Xe)},r0=U=>{let Xe=U.trim();if(!Xe)return;let Ar=bi.trim();Gs(Ar?`${Ar} ${Xe}`:Xe),jo.current?.focus()},Qs=Cr.length>0?Cr[Cr.length-1]:null,o0=Qs!==null&&Qs.kind==="assistant-turn"&&Qs.streaming,Bp=()=>!N||!ee?null:(0,v.jsx)("div",{className:"dui-tray",children:(0,v.jsxs)("div",{className:"dui-tray-inner dui-completion-inner",children:[(0,v.jsxs)("div",{className:"dui-completion-left",children:[(0,v.jsx)("span",{className:"dui-completion-icon","aria-hidden":"true",children:(0,v.jsx)(yr,{size:15})}),(0,v.jsxs)("div",{className:"dui-completion-copy",children:[(0,v.jsx)("h2",{className:"dui-completion-title",children:H||R||(t==="en"?"Ready to launch":"\u6784\u5EFA\u5B8C\u6210")}),(0,v.jsx)("p",{className:"dui-completion-desc",children:ie||(t==="en"?"Your app is built and ready to open.":"\u5E94\u7528\u5DF2\u5B8C\u6210\u6784\u5EFA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002")})]})]}),(0,v.jsxs)("div",{className:"dui-completion-actions",children:[(0,v.jsxs)("button",{type:"button",className:"dui-btn dui-btn-primary",disabled:_,onClick:ee,children:[(0,v.jsx)(Gy,{size:11}),(0,v.jsx)("span",{children:_?t==="en"?"Opening\u2026":"\u6B63\u5728\u6253\u5F00\u2026":t==="en"?"Open app":"\u7ACB\u5373\u6253\u5F00"})]}),B&&(0,v.jsx)("button",{type:"button",className:"dui-btn dui-btn-subtle",onClick:B,children:t==="en"?"Details":"\u67E5\u770B\u8BE6\u60C5"})]})]})}),Xs=()=>L||(Q!=null?(0,v.jsx)(_s,{timeline:Q,running:re,locale:t,collapsible:l,autoCollapseOnComplete:l,defaultCollapsed:l&&!re,suppressEmptyWorkingPill:!0}):null);return(0,v.jsxs)("div",{className:["dui-root","dui-agent-view",n?"dui-agent-view-compact":"",a||""].filter(Boolean).join(" "),"data-mode":Ee,children:[n0&&(0,v.jsxs)("header",{className:"dui-agent-header",children:[(0,v.jsxs)("div",{className:"dui-agent-header-left",children:[(0,v.jsx)("span",{className:"dui-agent-thread-title",title:Mp,children:Mp}),d&&(0,v.jsx)("span",{className:"dui-pill dui-scope-pill",title:d,children:d})]}),(0,v.jsxs)("div",{className:"dui-agent-header-right",children:[w,(c!==void 0||h)&&(0,v.jsxs)("div",{ref:Is,className:"dui-history-anchor",children:[(0,v.jsxs)("button",{type:"button",className:"dui-btn dui-btn-sm dui-btn-ghost dui-history-trigger","aria-haspopup":"dialog","aria-expanded":Fo,onClick:()=>js(U=>!U),children:[(0,v.jsx)(qy,{size:13}),(0,v.jsx)("span",{children:t==="en"?"History":"\u5386\u53F2\u5BF9\u8BDD"}),c&&c.length>0&&(0,v.jsx)("span",{className:"dui-history-count dui-num",children:c.length}),(0,v.jsx)(br,{size:11})]}),Fo&&(0,v.jsx)("div",{className:"dui-history-drawer",children:(0,v.jsx)(H2,{sessions:c??[],activeSessionId:p,locale:t,scopeFilters:f,activeScopeFilter:g,onScopeFilterChange:b,onSelectSession:h,onNewSession:y,onDeleteSession:x,onRenameSession:C,onTogglePinSession:m,onClose:()=>js(!1)})})]}),y&&(0,v.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-sm","aria-label":t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",title:t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",onClick:y,children:(0,v.jsx)(mv,{size:14})})]})]}),(0,v.jsxs)("div",{className:"dui-stream-stage",children:[(0,v.jsx)("div",{ref:Vo,className:"dui-stream-scroll",onScroll:t0,children:(0,v.jsxs)("div",{className:"dui-stream",children:[I&&(0,v.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:I}),oe&&(0,v.jsx)("p",{className:"dui-notice","data-kind":oe.kind,role:oe.kind==="error"?"alert":"status",children:oe.text}),Sr?(0,v.jsxs)("div",{className:"dui-chat-messages",children:[Cr.map((U,Xe)=>{if(U.kind==="user")return(0,v.jsx)("div",{className:"dui-user-row",children:(0,v.jsx)("div",{className:"dui-user-bubble",children:U.text})},U.id);if(U.kind==="system")return(0,v.jsx)("div",{className:"dui-system-note",role:"note",children:U.text},U.id);let Ar=Xe===Cr.length-1;return(0,v.jsx)(lw,{turn:U,locale:t,foldCompletedTurns:vi,collapsedReplyMode:o,timelineAutoCollapse:l,liveActivity:Ar?ae:void 0,elapsedSec:Ar?ge:void 0,renderMath:Z,renderVisualBlock:F,onCitationClick:te},U.id)}),Ys&&!o0&&(0,v.jsx)(ap,{liveActivity:ae,elapsedSec:ge,locale:t}),J,k||(0,v.jsxs)(v.Fragment,{children:[Xs(),Bp()]})]}):Ee==="build"?(0,v.jsxs)(v.Fragment,{children:[zp&&(0,v.jsx)("div",{className:"dui-user-row",children:(0,v.jsx)("div",{className:"dui-user-bubble",children:zp})}),(0,v.jsxs)("div",{className:"dui-ai-block",children:[Ys&&(0,v.jsx)(ap,{liveActivity:ae,elapsedSec:ge,locale:t}),J,k||(0,v.jsxs)(v.Fragment,{children:[Xs(),Dp?(0,v.jsx)("div",{className:"dui-latest-text",role:"region","aria-label":t==="en"?"Latest reply":"\u6700\u65B0\u56DE\u590D",children:(0,v.jsx)(gi,{text:Dp,locale:t,streaming:re,renderMath:Z,renderVisualBlock:F,onCitationClick:te})}):se?(0,v.jsx)("p",{className:"dui-ai-prose",children:se}):null,Bp()]})]})]}):re?(0,v.jsxs)("div",{className:"dui-chat-messages",children:[Ys&&(0,v.jsx)(ap,{liveActivity:ae,elapsedSec:ge,locale:t}),Xs(),J,k]}):q||(0,v.jsxs)("div",{className:"dui-chat-empty",children:[(0,v.jsx)("span",{className:"dui-chat-empty-badge","aria-hidden":"true",children:(0,v.jsx)(gp,{size:16})}),(0,v.jsx)("p",{className:"dui-chat-empty-title",children:D||(t==="en"?"Ask anything":"\u5F00\u59CB\u5BF9\u8BDD")}),z&&(0,v.jsx)("p",{className:"dui-chat-empty-desc",children:z}),j&&j.length>0&&we&&(0,v.jsx)("div",{className:"dui-quick-prompts",children:j.map(U=>(0,v.jsx)("button",{type:"button",className:"dui-quick-prompt-btn",onClick:()=>void we(U.prompt),children:U.label},U.id))})]})]})}),Vs&&(0,v.jsxs)("button",{type:"button",className:"dui-scroll-bottom-btn","aria-label":t==="en"?"Scroll to bottom":"\u56DE\u5230\u5E95\u90E8",onClick:()=>Ps(!0),children:[(0,v.jsx)(jy,{size:12}),(0,v.jsx)("span",{children:t==="en"?"Latest":"\u56DE\u5230\u5E95\u90E8"})]})]}),S&&(0,v.jsx)("div",{className:"dui-composer-dock",children:(0,v.jsxs)("div",{className:"dui-composer-anchor",children:[(0,v.jsx)(i2,{...ja.popoverProps}),(0,v.jsxs)("form",{className:"dui-composer-card","data-composer-card":"",onSubmit:Rp,children:[$&&$.length>0&&(0,v.jsx)("div",{className:"dui-context-bar",role:"list","aria-label":t==="en"?"Attached context":"\u4E0A\u4E0B\u6587\u5F15\u7528",children:$.map(U=>(0,v.jsxs)("span",{className:"dui-context-chip","data-kind":U.kind||"text",role:"listitem",title:U.preview||U.label,children:[U.imageUrl?(0,v.jsx)("img",{className:"dui-context-chip-thumb",src:U.imageUrl,alt:""}):U.kind==="image"||U.kind==="region"?(0,v.jsx)(Yy,{size:12,className:"dui-context-chip-icon"}):(0,v.jsx)(fp,{size:12,className:"dui-context-chip-icon"}),(0,v.jsx)("span",{className:"dui-context-chip-label",children:U.label}),U.meta&&(0,v.jsx)("span",{className:"dui-context-chip-meta dui-num",children:U.meta}),at&&(0,v.jsx)("button",{type:"button",className:"dui-context-chip-remove","aria-label":`${t==="en"?"Remove":"\u79FB\u9664"} ${U.label}`,onClick:()=>at(U.id),children:(0,v.jsx)(pp,{size:10})})]},U.id))}),(0,v.jsx)("div",{className:"dui-composer-scroll",children:(0,v.jsx)("textarea",{ref:jo,rows:1,className:"dui-composer-textarea",value:bi,disabled:Tt,placeholder:mi||(Ee==="build"?t==="en"?"Add follow-up instructions\u2026":"\u8865\u5145\u8981\u6C42\u6216\u8C03\u6574\u65B9\u5411\u2026":t==="en"?"Ask a question\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),onChange:U=>{let Xe=U.target.value;Gs(Xe),ja.syncCursor(Xe,U.target.selectionStart??Xe.length)},onClick:U=>{ja.syncCursor(U.currentTarget.value,U.currentTarget.selectionStart??U.currentTarget.value.length)},onKeyUp:U=>{(U.key==="ArrowLeft"||U.key==="ArrowRight"||U.key==="Home"||U.key==="End")&&ja.syncCursor(U.currentTarget.value,U.currentTarget.selectionStart??U.currentTarget.value.length)},onCompositionStart:ja.handleCompositionStart,onCompositionEnd:ja.handleCompositionEnd,onKeyDown:U=>{ja.handleKeyDown(U)||U.nativeEvent.isComposing||U.key==="Enter"&&!U.shiftKey&&(U.preventDefault(),Er&&Rp())}})}),(0,v.jsxs)("div",{className:"dui-composer-row",children:[(0,v.jsx)("div",{className:"dui-composer-tools",children:Fe}),(0,v.jsxs)("div",{className:"dui-composer-trailing",children:[qt,Fs&&(0,v.jsx)(K2,{compact:!0,locale:t,disabled:Tt,...Me,onTranscript:r0}),re&&Er&&We&&(0,v.jsx)("button",{type:"button",className:"dui-composer-stop-secondary",disabled:na,"aria-label":t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:We,children:na?(0,v.jsx)(fi,{size:12}):(0,v.jsx)(ip,{size:11})}),re&&!Er&&We?(0,v.jsx)("button",{type:"button",className:"dui-composer-send dui-composer-send-stop",disabled:na,"aria-label":t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:We,children:na?(0,v.jsx)(fi,{size:14}):(0,v.jsx)(ip,{size:12})}):(0,v.jsx)("button",{type:"submit",className:"dui-composer-send",disabled:!Er,"aria-busy":Tt||void 0,"aria-label":t==="en"?"Send":"\u53D1\u9001",title:t==="en"?"Send (Enter)":"\u53D1\u9001 (Enter)",children:Tt?(0,v.jsx)(fi,{size:14}):(0,v.jsx)(Fy,{size:16})})]})]})]})]})})]})}var Pv=he(lt(),1);var Bv={panel:"APP \u4E2D\u5FC3",title:"APP \u4E2D\u5FC3",modeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",modeOrdinary:"\u666E\u901A\u7528\u6237",modeProfessional:"\u4E13\u4E1A\u7528\u6237",modeOrdinaryHint:"\u4E0D\u60F3\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeProfessionalHint:"\u6211\u9700\u8981\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeSwitchedOrdinary:"\u5DF2\u5207\u6362\u4E3A\u666E\u901A\u7528\u6237\u6A21\u5F0F\u3002",modeSwitchedProfessional:"\u5DF2\u5207\u6362\u4E3A\u4E13\u4E1A\u7528\u6237\u6A21\u5F0F\u3002",modeSaveError:"\u65E0\u6CD5\u4FDD\u5B58\u6A21\u5F0F\u3002\u672C\u6B21\u9009\u62E9\u53EA\u5728\u5F53\u524D\u7A97\u53E3\u6709\u6548\u3002",onboardingTitle:"\u6B22\u8FCE\u4F7F\u7528 APP \u4E2D\u5FC3",onboardingSubtitle:"\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\uFF0C\u4E4B\u540E\u968F\u65F6\u53EF\u5728\u8BBE\u7F6E\u4E2D\u5FC3\u8C03\u6574\u3002",onboardingUpdateBadge:"\u65B0\u7248\u5F15\u5BFC",onboardingStep1Label:"\u534F\u4F5C\u6A21\u5F0F",onboardingStep2Label:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",onboardingStepProgress:"\u7B2C {step} / {total} \u6B65",onboardingStep1Title:"\u9009\u62E9\u521B\u5EFA\u534F\u4F5C\u65B9\u5F0F",onboardingStep1Subtitle:"\u51B3\u5B9A\u65B0\u5EFA\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u5BF9\u9F50\u6280\u672F\u7EC6\u8282\u3002",onboardingStep2Title:"\u914D\u7F6E\u589E\u5F3A\u63D2\u4EF6\u7684\u4F5C\u7528\u8303\u56F4",onboardingStep2Subtitle:"APP \u4E2D\u5FC3\u5185\u7F6E\u4E86 Better PTC \u4E0E Better Ask \u4E24\u9879\u53EF\u914D\u7F6E\u8303\u56F4\u7684\u589E\u5F3A\u63D2\u4EF6\uFF0C\u5E76\u968F\u5305\u96C6\u6210\u5B98\u65B9 GenUI \u53EF\u89C6\u5316\u6E32\u67D3\u7EC4\u4EF6\u3002\u4FEE\u6539\u540E\u5373\u65F6\u751F\u6548\uFF0C\u65E0\u9700\u91CD\u542F\u3002",onboardingOrdinaryDescription:"\u4E0D\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF0C\u81EA\u52A8\u9009\u597D\u6846\u67B6\u4E0E\u4F9D\u8D56\uFF0C\u7528\u754C\u9762\u8349\u56FE\u786E\u8BA4\u540E\u76F4\u63A5\u6253\u5305\u3002",onboardingProfessionalDescription:"\u5148\u8BF4\u660E\u67B6\u6784\u3001\u6280\u672F\u6808\u9009\u62E9\u3001\u80FD\u529B\u6743\u9650\u4E0E\u53D6\u820D\uFF0C\u786E\u8BA4\u540E\u518D\u52A8\u624B\u6784\u5EFA\u3002",onboardingNext:"\u4E0B\u4E00\u6B65",onboardingPrev:"\u4E0A\u4E00\u6B65",onboardingFinish:"\u5B8C\u6210\u5E76\u5F00\u59CB",onboardingSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",onboardingCancelReturn:"\u8FD4\u56DE\u8BBE\u7F6E",onboardingSaveError:"\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",scopeAppCenterOnly:"\u4EC5 App Center \u4F1A\u8BDD",scopeAllSessions:"\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",pluginScopePtcTitle:"Better PTC\uFF08\u7B49\u5F85\u671F\u95F4\u6682\u505C\u8BA1\u65F6\uFF09",pluginScopePtcDesc:"\u5728\u7B49\u5F85\u4F60\u56DE\u7B54\u95EE\u9898\u6216\u5BA1\u67E5\u65B9\u6848\u671F\u95F4\u81EA\u52A8\u6682\u505C PTC 60 \u79D2\u5012\u8BA1\u65F6\uFF0C\u907F\u514D\u957F\u4EFB\u52A1\u88AB\u610F\u5916\u8D85\u65F6\u4E2D\u65AD\u3002",pluginScopePtcStandardLabel:"\u666E\u901A PTC",pluginScopePtcStandardStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcStandardStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 60s \u8017\u5C3D",pluginScopePtcStandardResult:"\u8D85\u65F6\u4E2D\u65AD",pluginScopePtcBetterLabel:"Better PTC",pluginScopePtcBetterStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcBetterStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6",pluginScopePtcBetterResult:"\u6062\u590D\u5E76\u5B8C\u6210",pluginScopeAskTitle:"Better Ask\uFF08\u53EF\u89C6\u5316\u8349\u56FE\u63D0\u95EE\uFF09",pluginScopeAskDesc:"\u652F\u6301\u4EA4\u4E92\u5F0F\u754C\u9762\u8349\u56FE\u9884\u89C8\u3001\u5E76\u6392\u65B9\u6848\u5BF9\u6BD4\u4E0E\u66F4\u6E05\u6670\u7684\u63D0\u95EE\u5361\u7247\uFF0C\u70B9\u51FB\u4E0B\u65B9\u6807\u7B7E\u53EF\u76F4\u63A5\u4F53\u9A8C\u3002",pluginScopeAskPreviewBadge:"\u53EF\u4EA4\u4E92\u793A\u4F8B",pluginScopeAskPreviewTimer:"\u8BA1\u65F6\u5DF2\u6682\u505C",pluginScopeAskPreviewQ:"\u4F60\u66F4\u504F\u597D\u54EA\u79CD\u5DE5\u4F5C\u533A\u5E03\u5C40\uFF1F",pluginScopeAskTabA:"\u65B9\u6848 A \xB7 \u7D27\u51D1\u5206\u680F",pluginScopeAskTabB:"\u65B9\u6848 B \xB7 \u5361\u7247\u7F51\u683C",pluginScopeAskPreviewNoteA:"\u5DE6\u4FA7\u5927\u7EB2\u6811 + \u53F3\u4FA7\u4E13\u6CE8\u7F16\u8F91\u533A",pluginScopeAskPreviewNoteB:"\u53CC\u680F\u6982\u89C8\u5361\u7247 + \u5FEB\u901F\u7B5B\u9009\u9876\u680F",pluginScopeGenuiTitle:"GenUI\uFF08@changfenhuang/dsh-genui\uFF09",pluginScopeGenuiDesc:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E\u5B98\u65B9 GenUI \u6E32\u67D3\u80FD\u529B\uFF0C\u5728\u6240\u6709 DSH \u5BF9\u8BDD\u4E0E\u5185\u7F6E\u5E94\u7528\u4E2D\u652F\u6301\u4EA4\u4E92\u5F0F\u56FE\u8868\u3001Mermaid \u6D41\u7A0B\u56FE\u3001ECharts \u4E0E 3D \u89C6\u56FE\uFF1B\u53EF\u5728 DSH \u539F\u751F\u8BBE\u7F6E\u4E2D\u7BA1\u7406\u3002",pluginScopeGenuiBadge:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E",pluginScopeGenuiTagCharts:"ECharts \u56FE\u8868",pluginScopeGenuiTagMermaid:"Mermaid \u6D41\u7A0B\u56FE",pluginScopeGenuiTag3d:"3D / \u4EA4\u4E92\u89C6\u56FE",pluginScopeSaved:"\u5DF2\u66F4\u65B0\u63D2\u4EF6\u80FD\u529B\u8303\u56F4\uFF0C\u7ACB\u5373\u751F\u6548\u3002",pluginScopeSaveError:"\u66F4\u65B0\u63D2\u4EF6\u8303\u56F4\u5931\u8D25\uFF1A{error}",continue:"\u7EE7\u7EED",searchPlaceholder:"\u641C\u7D22\u5E94\u7528\u2026",searchEmptyTitle:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5E94\u7528",searchEmptyClear:"\u6E05\u7A7A\u641C\u7D22",installApp:"\u5B89\u88C5",installExternalApp:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",newAppShort:"\u65B0\u5EFA",newApp:"\u65B0\u5EFA\u5E94\u7528",settingsTitle:"\u8BBE\u7F6E\u4E2D\u5FC3",back:"\u8FD4\u56DE",backToList:"APP \u4E2D\u5FC3",refresh:"\u5237\u65B0",loadingApps:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026",myAppsSectionHeading:"\u6211\u7684\u5E94\u7528",displayModeLabel:"\u5C55\u793A\u5F62\u6001",displayMode_sidebar:"\u4EC5\u4FA7\u8FB9\u680F",displayMode_app:"\u4EC5\u72EC\u7ACB APP",displayMode_both:"\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",displayModeShort_sidebar:"\u4FA7\u8FB9\u680F",displayModeShort_app:"\u72EC\u7ACB APP",displayModeShort_both:"\u4FA7\u8FB9\u680F \xB7 APP",displayModeDesc_sidebar:"\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u4E2D\u5373\u5F00\u5373\u7528\uFF0C\u4E0D\u989D\u5916\u5360\u7528\u5E94\u7528\u7A0B\u5E8F\u76EE\u5F55",displayModeDesc_app:"\u6253\u5305\u5B89\u88C5\u5230 ~/Applications\uFF0C\u652F\u6301 Dock\u3001\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",displayModeDesc_both:"\u540C\u65F6\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u5E76\u5B89\u88C5\u72EC\u7ACB macOS \u5E94\u7528\u5305",displayModeNoMainViewHint:"\u6B64\u5E94\u7528\u4E3A\u83DC\u5355\u680F/\u60AC\u6D6E\u7A97\u4E13\u7528\u5F62\u6001\uFF0C\u4EC5\u652F\u6301\u4F5C\u4E3A\u72EC\u7ACB APP \u8FD0\u884C\u3002",openInSidebar:"\u4FA7\u8FB9\u680F\u6253\u5F00",openStandaloneApp:"\u72EC\u7ACB APP \u6253\u5F00",openStandaloneShort:"\u72EC\u7ACB\u6253\u5F00",switchToBothAndOpen:"\u4EE5\u72EC\u7ACB APP \u6253\u5F00",switchingToApp:"\u6B63\u5728\u6253\u5305\u72EC\u7ACB APP\u2026",embeddedReload:"\u5237\u65B0\u9875\u9762",embeddedQuickEdit:"\u5FEB\u6377\u4FEE\u6539",embeddedQuickEditDrawerTitle:"\u5FEB\u6377\u4FEE\u6539\u8FDB\u5C55",embeddedQuickEditResizeHandle:"\u62D6\u62FD\u8C03\u6574\u5FEB\u6377\u4FEE\u6539\u62BD\u5C49\u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09",embeddedQuickEditPopout:"\u5728\u6784\u5EFA\u89C6\u56FE\u6253\u5F00",embeddedQuickEditDoneReloaded:"\u4FEE\u6539\u5DF2\u5B8C\u6210\uFF0C\u9875\u9762\u5DF2\u81EA\u52A8\u5237\u65B0\u3002",embeddedFloatingOpen:"\u547C\u51FA\u60AC\u6D6E\u7A97",embeddedFloatingOpened:"\u5DF2\u547C\u51FA\u60AC\u6D6E\u7A97\u3002",embeddedFloatingError:"\u65E0\u6CD5\u547C\u51FA\u60AC\u6D6E\u7A97\uFF1A{error}",embeddedSettings:"\u5E94\u7528\u8BBE\u7F6E",embeddedUnavailableTitle:"\u5E94\u7528\u89C6\u56FE\u6682\u4E0D\u53EF\u7528",embeddedUnavailableDesc:"\u672C\u5730\u5E95\u5EA7\u6865\u63A5\u5C1A\u672A\u5C31\u7EEA\u6216\u8BE5\u5E94\u7528\u7F3A\u5C11\u4E3B\u9875\u9762\u5165\u53E3\u3002",embeddedOpenTroubleshoot:"\u524D\u5F80\u81EA\u52A8\u6392\u969C",builtinSectionHeading:"\u5185\u7F6E\u63A8\u8350\u5E94\u7528",builtinSectionSubtitle:"\u5F00\u7BB1\u5373\u7528\uFF0C\u4E00\u952E\u56FA\u5B9A\u5230 DSH \u5DE6\u4FA7\u680F\u6216\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",builtinInstalledBadge:"\u5DF2\u5B89\u88C5",builtinUpdateBadge:"\u6709\u65B0\u7248\u672C",builtinInstallNow:"\u4E00\u952E\u5B89\u88C5",builtinInstalling:"\u5B89\u88C5\u4E2D\u2026",builtinUpdateNow:"\u66F4\u65B0\u81F3 v{version}",builtinUpdating:"\u66F4\u65B0\u4E2D\u2026",builtinInstallSuccess:"\u5DF2\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u300C{name}\u300D\u3002",builtinUpdateSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3\u6700\u65B0\u7248\u672C\u3002",builtinInstallError:"\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u5931\u8D25\uFF1A{error}",builtinPreviewKnowledgeBadge:"\u6587\u6863 \xB7 \u77E5\u8BC6\u5E93",builtinPreviewKnowledgeExport:"DOCX / PPTX",builtinPreviewPaperBadge:"PDF \xB7 arXiv",builtinPreviewPaperAsk:"AI \u7CBE\u8BFB",installModalTitle:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",installTabGithub:"GitHub",installTabNpm:"npm",installTabArchive:"\u538B\u7F29\u5305",installTabLocal:"\u672C\u5730\u8DEF\u5F84",installGithubPlaceholder:"owner/repo \u6216 https://github.com/owner/repo",installGithubRefLabel:"\u5206\u652F / \u6807\u7B7E\uFF08\u53EF\u9009\uFF09",installGithubRefPlaceholder:"\u5982 main \u6216 v1.0.0",installGithubSubpathLabel:"\u5B50\u76EE\u5F55\uFF08\u53EF\u9009\uFF09",installGithubSubpathPlaceholder:"\u5982 apps/my-tool",installNpmPlaceholder:"\u5305\u540D\u6216\u5305\u540D@\u7248\u672C\uFF0C\u5982 @org/dsh-tool@latest",installArchivePlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u672C\u5730 .zip / .tar.gz / .tgz \u6587\u4EF6\u8DEF\u5F84",installLocalPlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u5305\u542B app.json \u7684\u672C\u5730\u6587\u4EF6\u5939\u8DEF\u5F84",installBrowseFile:"\u9009\u62E9\u6587\u4EF6\u2026",installBrowseFolder:"\u9009\u62E9\u6587\u4EF6\u5939\u2026",installInspectAction:"\u89E3\u6790\u5E76\u9884\u89C8",installInspecting:"\u6B63\u5728\u89E3\u6790\u6765\u6E90\u2026",installInspectError:"\u89E3\u6790\u6765\u6E90\u5931\u8D25\uFF1A{error}",installLocationRequired:"\u8BF7\u5148\u8F93\u5165\u6216\u9009\u62E9\u5B89\u88C5\u6765\u6E90\u8DEF\u5F84\u3002",installCandidatesTitle:"\u68C0\u6D4B\u5230\u591A\u4E2A\u5E94\u7528\uFF0C\u8BF7\u9009\u62E9\u8981\u5B89\u88C5\u7684\u4E00\u9879",installCustomNameLabel:"\u81EA\u5B9A\u4E49\u5E94\u7528\u540D\u79F0\uFF08\u53EF\u9009\uFF09",installCustomNamePlaceholder:"\u7559\u7A7A\u5219\u4F7F\u7528\u9ED8\u8BA4\u540D\u79F0",installOverwriteLabel:"\u5DF2\u5B58\u5728\u540C ID \u5E94\u7528\uFF0C\u8986\u76D6\u66F4\u65B0\u5B89\u88C5",installConfirmAction:"\u786E\u8BA4\u5B89\u88C5",installConfirming:"\u6B63\u5728\u5B89\u88C5\u2026",installConfirmError:"\u5B89\u88C5\u5931\u8D25\uFF1A{error}",installSuccessTitle:"\u5DF2\u5B89\u88C5\u300C{name}\u300D",installSuccessDesc:"\u5E94\u7528\u5DF2\u5C31\u7EEA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002",installOpenNow:"\u7ACB\u5373\u6253\u5F00",installBackToSource:"\u66F4\u6362\u6765\u6E90",installSourceKind_github:"GitHub",installSourceKind_npm:"npm",installSourceKind_archive:"\u538B\u7F29\u5305",installSourceKind_local:"\u672C\u5730\u76EE\u5F55",installSourceKind_builtin:"\u5185\u7F6E\u5E94\u7528",installSourceKind_created:"\u672C\u5730\u521B\u5EFA",editAppAction:"\u7F16\u8F91",editModalTitle:"\u7F16\u8F91\u5E94\u7528\u4FE1\u606F",editNameLabel:"\u5E94\u7528\u540D\u79F0",editNamePlaceholder:"\u8F93\u5165\u5E94\u7528\u663E\u793A\u540D\u79F0",editDescLabel:"\u5E94\u7528\u7B80\u4ECB",editDescPlaceholder:"\u7B80\u77ED\u63CF\u8FF0\u8FD9\u4E2A\u5E94\u7528\u7684\u7528\u9014\u2026",editIconLabel:"\u5E94\u7528\u56FE\u6807",editIconTabTemplate:"\u5185\u7F6E\u56FE\u6807\u6A21\u677F",editIconTabUpload:"\u4E0A\u4F20\u672C\u5730\u56FE\u7247",editIconUploadAction:"\u9009\u62E9 SVG / PNG \u56FE\u7247",editIconUploadHint:"\u652F\u6301 SVG\u3001PNG\u3001WebP\uFF08\u6700\u5927 2 MB\uFF09\uFF0C\u5EFA\u8BAE\u65B9\u5F62\u56FE\u6807",editIconTooLarge:"\u56FE\u6807\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 2 MB\u3002",editIconInvalidType:"\u4EC5\u652F\u6301 SVG\u3001PNG\u3001JPEG \u6216 WebP \u683C\u5F0F\u56FE\u7247\u3002",editIconReset:"\u6062\u590D\u539F\u56FE\u6807",editSaveAction:"\u4FDD\u5B58\u66F4\u6539",editSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",editSaveSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u5E94\u7528\u4FE1\u606F\u3002",editSaveError:"\u4FDD\u5B58\u5E94\u7528\u4FE1\u606F\u5931\u8D25\uFF1A{error}",editNameRequired:"\u5E94\u7528\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A\u3002",checkUpdateAction:"\u68C0\u67E5\u66F4\u65B0",checkingUpdate:"\u68C0\u67E5\u4E2D\u2026",updateNowAction:"\u7ACB\u5373\u66F4\u65B0",updatingApp:"\u6B63\u5728\u66F4\u65B0\u2026",updateAvailableNotice:"\u53D1\u73B0\u65B0\u7248\u672C v{latest}\uFF08\u5F53\u524D v{current}\uFF09",updateUpToDateNotice:"\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08v{current}\uFF09\u3002",updateSuccessNotice:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3 v{version}\u3002",updateErrorNotice:"\u66F4\u65B0\u5931\u8D25\uFF1A{error}",emptyStudioHeading:"\u60F3\u7ED9\u4F60\u7684 Mac \u505A\u4E2A\u4EC0\u4E48\u5C0F\u5E94\u7528\uFF1F",emptyStudioSubtitle:"\u8BF4\u51FA\u4F60\u7684\u60F3\u6CD5\uFF0C\u5148\u770B\u754C\u9762\u8349\u56FE\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",emptyStudioPlaceholder:"\u4F8B\u5982\uFF1A\u6309 \u2325 Space \u5524\u51FA\u4E00\u4E2A\u684C\u9762\u5C0F\u6D6E\u7A97\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5E2E\u6211\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\u5E76\u8BFB\u51FA\u6765\u2026",emptyStudioSubmit:"\u5F00\u59CB\u8BBE\u8BA1",emptyStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",starterSectionHeading:"\u6216\u8005\u76F4\u63A5\u4ECE\u4E00\u4E2A\u5E38\u89C1\u5F62\u6001\u5F00\u59CB",starterUseAction:"\u7528\u6B64\u7075\u611F \u2192",starterVoiceName:"\u968F\u8EAB\u542C\u8BB0",starterVoiceForm:"\u60AC\u6D6E\u7A97 \xB7 \u2325Space",starterVoiceDesc:"\u6309\u4F4F\u5FEB\u6377\u952E\u968F\u65F6\u53E3\u8FF0\u63D0\u95EE\uFF0C\u81EA\u52A8\u8BFB\u51FA\u56DE\u7B54\u5E76\u6574\u7406\u8981\u70B9",starterVoicePrompt:"\u505A\u4E00\u4E2A\u6309 \u2325 Space \u5524\u51FA\u7684\u684C\u9762\u60AC\u6D6E\u7A97\u5E94\u7528\u300C\u968F\u8EAB\u542C\u8BB0\u300D\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5411 DSH \u63D0\u95EE\u6216\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\uFF0C\u5E76\u81EA\u52A8\u7528\u8BED\u97F3\u8BFB\u51FA\u56DE\u7B54\u4E0E\u6574\u7406\u8981\u70B9",starterVoicePreviewHint:"\u5E2E\u6211\u603B\u7ED3\u521A\u624D\u526A\u8D34\u677F\u2026",starterMorningName:"\u6668\u95F4\u64AD\u62A5",starterMorningForm:"\u83DC\u5355\u680F \xB7 \u6BCF\u65E5 09:00",starterMorningDesc:"\u6BCF\u5929 09:00 \u81EA\u52A8\u6C47\u603B\u65E5\u5386\u4E0E\u5F85\u529E\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5373\u53EF\u8FFD\u95EE",starterMorningPrompt:"\u505A\u4E00\u4E2A\u5E38\u9A7B\u83DC\u5355\u680F\u7684\u5E94\u7528\u300C\u6668\u95F4\u64AD\u62A5\u300D\uFF0C\u6BCF\u5929 09:00 \u5B9A\u65F6\u6C47\u603B\u4ECA\u65E5\u91CD\u70B9\u4E0E\u5F85\u529E\uFF0C\u652F\u6301\u4E00\u952E\u8BED\u97F3\u64AD\u62A5\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5F39\u7A97\u53EF\u76F4\u63A5\u7EE7\u7EED\u8FFD\u95EE",starterMorningPreviewTitle:"\u4ECA\u65E5 3 \u9879\u91CD\u70B9",starterMorningPreviewPlay:"\u25B6 \u64AD\u62A5",starterTidyName:"\u684C\u9762\u7406\u8D27\u5458",starterTidyForm:"\u72EC\u7ACB\u7A97\u53E3",starterTidyDesc:"\u4E00\u952E\u8BC6\u522B\u4E0B\u8F7D\u4E0E\u622A\u56FE\u76EE\u5F55\uFF0C\u81EA\u52A8\u91CD\u547D\u540D\u5F52\u6863\u5E76\u53D1\u7CFB\u7EDF\u901A\u77E5",starterTidyPrompt:"\u505A\u4E00\u4E2A\u72EC\u7ACB\u7A97\u53E3\u5E94\u7528\u300C\u684C\u9762\u7406\u8D27\u5458\u300D\uFF0C\u4E00\u952E\u626B\u63CF\u4E0B\u8F7D\u548C\u622A\u56FE\u6587\u4EF6\u5939\uFF0C\u81EA\u52A8\u5206\u7C7B\u91CD\u547D\u540D\u5E76\u5F52\u6863\u6574\u7406\uFF0C\u5B8C\u6210\u540E\u53D1\u9001 macOS \u7CFB\u7EDF\u901A\u77E5",starterTidyPreviewStatus:"\u5DF2\u5F52\u6863 14 \u9879",starterPomoName:"\u9759\u9ED8\u756A\u8304",starterPomoForm:"\u83DC\u5355\u680F\u8BA1\u65F6\u5668",starterPomoDesc:"\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u8BA1\u65F6\u5668\uFF0C\u652F\u6301\u5FEB\u6377\u952E\u5F00\u5173\u4E0E\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPrompt:"\u505A\u4E00\u4E2A\u4E0D\u9700\u8981\u8054\u7F51\u6216 AI \u7684\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u756A\u8304\u949F\u300C\u9759\u9ED8\u756A\u8304\u300D\uFF0C\u652F\u6301\u5168\u5C40\u5FEB\u6377\u952E\u5F00\u59CB/\u6682\u505C\u300125 \u5206\u949F\u4E13\u6CE8\u5012\u8BA1\u65F6\u4E0E\u6BCF\u65E5\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPreviewCaption:"\u4E13\u6CE8\u4E2D \xB7 \u65E0\u9700 AI",activeBuildRunning:"\u6B63\u5728\u6784\u5EFA\u4E2D",activeBuildPhaseThinking:"\u6B63\u5728\u6784\u601D\u65B9\u6848",activeBuildPhaseTool:"\u6B63\u5728\u7F16\u5199\u4E0E\u9A8C\u8BC1",activeBuildPhaseSubagent:"\u540E\u53F0\u5E76\u884C\u6784\u5EFA\u4E2D",activeBuildPhaseQuestion:"\u7B49\u5F85\u4F60\u7684\u786E\u8BA4",activeBuildPhaseApproval:"\u7B49\u5F85\u4F60\u7684\u5BA1\u6279",activeBuildReturn:"\u8FD4\u56DE\u6784\u5EFA\u89C6\u56FE \u2192",formFactor_window:"\u72EC\u7ACB\u7A97\u53E3",formFactor_floating:"\u60AC\u6D6E\u7A97",formFactor_tray:"\u83DC\u5355\u680F",openApp:"\u6253\u5F00",focusApp:"\u5207\u5230\u524D\u53F0",openingApp:"\u6B63\u5728\u6253\u5F00\u2026",quitApp:"\u9000\u51FA",quittingApp:"\u6B63\u5728\u9000\u51FA\u2026",quitSuccess:"\u5DF2\u9000\u51FA\u300C{name}\u300D\u3002",quitError:"\u9000\u51FA\u5E94\u7528\u5931\u8D25\uFF1A{error}",runningBadge:"\u8FD0\u884C\u4E2D",chatModify:"\u5BF9\u8BDD\u4FEE\u6539",continueChatModify:"\u7EE7\u7EED\u5BF9\u8BDD\u4FEE\u6539",packagedBadge:"\u5DF2\u5B89\u88C5",draftBadge:"\u8349\u7A3F",noDescription:"\u6682\u65E0\u5E94\u7528\u8BF4\u660E",launchSuccess:"\u5DF2\u6253\u5F00\u300C{name}\u300D\u3002",launchError:"\u6253\u5F00\u5E94\u7528\u5931\u8D25\uFF1A{error}",repackSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5230 {path}\u3002",repackError:"\u91CD\u65B0\u6253\u5305\u5931\u8D25\uFF1A{error}",deleteSuccess:"\u5DF2\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\u3002",deleteError:"\u5378\u8F7D\u5220\u9664\u5931\u8D25\uFF1A{error}",cap_agent:"\u667A\u80FD\u5BF9\u8BDD",cap_stt:"\u8BED\u97F3\u8F93\u5165",cap_tts:"\u8BED\u97F3\u6717\u8BFB",cap_cua:"\u684C\u9762\u64CD\u63A7",cap_schedule:"\u5B9A\u65F6\u8FD0\u884C",cap_mcp:"MCP",cap_skills:"Skills",cap_workspace:"\u5DE5\u4F5C\u533A",approvalBannerTitle:"\u684C\u9762\u64CD\u63A7\u786E\u8BA4",approvalPendingCount:"{count} \u9879\u5F85\u786E\u8BA4",approvalHighRisk:"\u9AD8\u98CE\u9669",approvalFromApp:"\u6765\u81EA {name}",approvalAllowOnce:"\u5141\u8BB8\u672C\u6B21",approvalAllowAlways:"\u59CB\u7EC8\u5141\u8BB8",approvalDeny:"\u62D2\u7EDD",approvalResolved:"\u5DF2\u63D0\u4EA4\u5BA1\u6279\u7ED3\u679C\u3002",approvalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",settingsSectionMode:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",settingsSectionAppModels:"\u5168\u5C40 APP \u6A21\u578B\u4E0E API",settingsSectionPlugins:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",settingsSectionHelper:"\u6743\u9650\u4E0E Helper \u72B6\u6001",settingsSectionHotkeys:"\u5168\u5C40\u5FEB\u6377\u952E",settingsSectionVoice:"\u8BED\u97F3\u4E0E\u6717\u8BFB",settingsSectionStorage:"\u6743\u9650\u4E0E\u672C\u5730\u76EE\u5F55",helperSectionDesc:"\u7531\u5355\u4E00\u5E38\u9A7B Helper App \u7EDF\u4E00\u6258\u7BA1\u7CFB\u7EDF\u9EA6\u514B\u98CE\u3001\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\uFF0C\u7528\u6237\u5E94\u7528\u91CD\u5EFA\u65F6\u65E0\u9700\u91CD\u590D\u6388\u6743\u3002",helperStatusTitle:"DSH App Center Helper",helperStatusRunning:"\u8FD0\u884C\u4E2D \xB7 PID {pid}",helperStatusInstalledStopped:"\u5DF2\u5B89\u88C5 \xB7 \u672A\u8FD0\u884C",helperStatusNotInstalled:"\u672A\u5B89\u88C5",helperMicLabel:"\u9EA6\u514B\u98CE\u6743\u9650",helperAccessibilityLabel:"\u8F85\u52A9\u529F\u80FD\u6743\u9650",helperPermAuthorized:"\u5DF2\u6388\u6743",helperPermDenied:"\u5DF2\u62D2\u7EDD",helperPermNotDetermined:"\u5F85\u9996\u6B21\u8BF7\u6C42",helperPermUnknown:"\u672A\u77E5",helperPermTrusted:"\u5DF2\u6388\u6743",helperPermUntrusted:"\u672A\u6388\u6743",helperInstallStartBtn:"\u5B89\u88C5 / \u542F\u52A8 Helper",helperRestartBtn:"\u91CD\u542F Helper",helperInstalling:"\u6B63\u5728\u542F\u52A8\u2026",helperInstallDone:"Helper \u72B6\u6001\u5DF2\u66F4\u65B0\u3002",helperInstallError:"\u542F\u52A8 Helper \u5931\u8D25\uFF1A{error}",helperRefreshBtn:"\u5237\u65B0\u72B6\u6001",helperStatsSummary:"\u5DF2\u6CE8\u518C {hotkeys} \u4E2A\u5FEB\u6377\u952E \xB7 {panels} \u4E2A\u60AC\u6D6E\u7A97",hotkeysSectionDesc:"\u6240\u6709\u5E94\u7528\u5171\u4EAB\u7EDF\u4E00\u5FEB\u6377\u952E\u6CE8\u518C\u8868\uFF0C\u51B2\u7A81\u81EA\u52A8\u63D0\u793A\uFF0C\u4FEE\u6539\u540E\u5373\u65F6\u540C\u6B65\u5230 Helper\u3002",hotkeysEmpty:"\u5F53\u524D\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAppEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAction_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysAction_focusApp:"\u6253\u5F00 / \u805A\u7126\u5E94\u7528",hotkeysAction_workflow:"\u7EC4\u5408\u529F\u80FD\u6B65\u9AA4",hotkeysAction_custom:"\u81EA\u5B9A\u4E49\u52A8\u4F5C",hotkeysRecordPrompt:"\u6309\u4E0B\u7EC4\u5408\u952E\u2026",hotkeysRecordClickHint:"\u70B9\u51FB\u5F55\u5236\u5FEB\u6377\u952E\uFF08\u9700\u542B \u2318/\u2325/\u2303\uFF09",hotkeysRecordCancel:"Esc \u53D6\u6D88",hotkeysConflictBadge:"\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysBuiltinBadge:"\u5185\u7F6E",hotkeysResetDefault:"\u6062\u590D\u9ED8\u8BA4",hotkeysEdit:"\u7F16\u8F91\u5FEB\u6377\u952E",hotkeysAddForApp:"\u6DFB\u52A0\u5FEB\u6377\u952E",hotkeysRemove:"\u79FB\u9664\u5FEB\u6377\u952E",hotkeysSaved:"\u5DF2\u66F4\u65B0\u5FEB\u6377\u952E\u914D\u7F6E\u3002",hotkeysRemoved:"\u5DF2\u79FB\u9664\u5FEB\u6377\u952E\u3002",hotkeysError:"\u66F4\u65B0\u5FEB\u6377\u952E\u5931\u8D25\uFF1A{error}",hotkeysEnableAria:"\u542F\u7528\u6216\u7981\u7528\u5FEB\u6377\u952E",hotkeysDetailSection:"\u5168\u5C40\u5FEB\u6377\u952E",hotkeysComposerTitleAdd:"\u6DFB\u52A0\u5168\u5C40\u5FEB\u6377\u952E",hotkeysComposerTitleEdit:"\u7F16\u8F91\u5168\u5C40\u5FEB\u6377\u952E",hotkeysComposerTabAi:"\u5BF9\u8BDD\u63CF\u8FF0\u64CD\u4F5C",hotkeysComposerTabManual:"\u624B\u52A8\u914D\u7F6E",hotkeysComposerAppLabel:"\u6240\u5C5E\u5E94\u7528",hotkeysComposerAiLabel:"\u6309\u4E0B\u5FEB\u6377\u952E\u65F6\u60F3\u8981\u505A\u4EC0\u4E48\uFF1F",hotkeysComposerAiPlaceholder:"\u63CF\u8FF0\u6309\u4E0B\u5FEB\u6377\u952E\u8981\u505A\u4EC0\u4E48\uFF0C\u4F8B\u5982\uFF1A\u641C\u7D22\u6700\u8FD1\u4F1A\u8BAE\u7B14\u8BB0\u5E76\u6253\u5F00\u7B2C\u4E00\u7BC7",hotkeysComposerAiGenerate:"\u751F\u6210\u64CD\u4F5C\u6B65\u9AA4",hotkeysComposerAiGenerating:"\u6B63\u5728\u7F16\u6392\u6B65\u9AA4\u2026",hotkeysComposerAiExamplesLabel:"\u5FEB\u6377\u793A\u4F8B",hotkeysComposerAiPlanReady:"\u5DF2\u751F\u6210 {count} \u6B65\u6267\u884C\u6D41\u7A0B",hotkeysComposerAiMatchedRule:"\u89C4\u5219\u5339\u914D",hotkeysComposerAiMatchedAi:"AI \u7F16\u6392",hotkeysComposerAiTweakManual:"\u5728\u624B\u52A8\u914D\u7F6E\u4E2D\u8C03\u6574\u53C2\u6570 \u2192",hotkeysComposerAiNoCapsHint:"\u5F53\u524D\u5E94\u7528\u53CA\u5DF2\u5B89\u88C5\u5E94\u7528\u6682\u65E0\u53EF\u7EC4\u5408\u7684\u5F00\u653E\u529F\u80FD\uFF0C\u8BF7\u5207\u6362\u5230\u300C\u624B\u52A8\u914D\u7F6E\u300D\u521B\u5EFA\u6253\u5F00\u5E94\u7528\u6216\u60AC\u6D6E\u7A97\u5FEB\u6377\u952E\u3002",hotkeysComposerAiError:"\u7F16\u6392\u6B65\u9AA4\u5931\u8D25\uFF1A{error}",hotkeysComposerActionTypeLabel:"\u5FEB\u6377\u952E\u52A8\u4F5C",hotkeysComposerWorkflowStepsLabel:"\u6267\u884C\u6B65\u9AA4\uFF08\u6309\u987A\u5E8F\u4F9D\u6B21\u8C03\u7528\uFF09",hotkeysComposerWorkflowAddStep:"\u6DFB\u52A0\u6B65\u9AA4",hotkeysComposerWorkflowPickerPlaceholder:"\u9009\u62E9\u8981\u8C03\u7528\u7684\u5E94\u7528\u529F\u80FD\u2026",hotkeysComposerWorkflowGroupSelf:"\u672C\u5E94\u7528\u529F\u80FD",hotkeysComposerWorkflowGroupOther:"\u5176\u4ED6\u5E94\u7528\u529F\u80FD",hotkeysComposerWorkflowEmpty:"\u6682\u672A\u6DFB\u52A0\u6B65\u9AA4\uFF0C\u8BF7\u4ECE\u4E0A\u65B9\u9009\u62E9\u4E00\u4E2A\u529F\u80FD\u5E76\u70B9\u51FB\u300C\u6DFB\u52A0\u6B65\u9AA4\u300D\u3002",hotkeysComposerWorkflowInputLabel:"\u8F93\u5165\u53C2\u6570\uFF08JSON\uFF0C\u53EF\u9009\uFF09",hotkeysComposerWorkflowInputPlaceholder:'{"query": "{{prev.title}}"}',hotkeysComposerWorkflowInputHint:"\u652F\u6301\u7528 {{prev.xxx}} \u5F15\u7528\u4E0A\u4E00\u6B65\u8F93\u51FA\u5B57\u6BB5",hotkeysComposerWorkflowInputInvalid:"JSON \u683C\u5F0F\u6709\u8BEF\uFF0C\u8BF7\u68C0\u67E5\u62EC\u53F7\u4E0E\u5F15\u53F7\u3002",hotkeysComposerWorkflowStepMoveUp:"\u4E0A\u79FB\u6B65\u9AA4",hotkeysComposerWorkflowStepMoveDown:"\u4E0B\u79FB\u6B65\u9AA4",hotkeysComposerWorkflowStepRemove:"\u79FB\u9664\u6B65\u9AA4",hotkeysComposerNameLabel:"\u5FEB\u6377\u65B9\u5F0F\u540D\u79F0",hotkeysComposerNamePlaceholder:"\u4F8B\u5982\uFF1A\u6253\u5F00\u6700\u8FD1\u4F1A\u8BAE\u7B14\u8BB0",hotkeysComposerShortcutLabel:"\u5FEB\u6377\u952E",hotkeysComposerShortcutEmpty:"\u70B9\u51FB\u5F55\u5165\u5FEB\u6377\u952E",hotkeysComposerSave:"\u4FDD\u5B58\u5FEB\u6377\u952E",hotkeysComposerSaving:"\u4FDD\u5B58\u4E2D\u2026",hotkeysComposerNeedShortcut:"\u8BF7\u5148\u5F55\u5165\u4E00\u4E2A\u5305\u542B \u2318 / \u2325 / \u2303 \u7684\u5FEB\u6377\u952E\u3002",hotkeysComposerNeedSteps:"\u8BF7\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u529F\u80FD\u6B65\u9AA4\uFF0C\u6216\u9009\u62E9\u5176\u4ED6\u52A8\u4F5C\u7C7B\u578B\u3002",hotkeysComposerNeedApp:"\u8BF7\u5148\u9009\u62E9\u6240\u5C5E\u5E94\u7528\u3002",hotkeysComposerExampleSingle:"\u6267\u884C\u300C{action}\u300D",hotkeysComposerExampleChain:"\u5148{first}\uFF0C\u518D{second}",settingsAppModelsHint:"\u6240\u6709\u5185\u7F6E\u4E0E\u81EA\u5EFA\u5E94\u7528\u5171\u7528\u6B64\u6A21\u578B\u4E0E\u5E76\u53D1\u914D\u7F6E\uFF0C\u5E38\u89C4\u7FFB\u8BD1\u3001\u603B\u7ED3\u4E0E\u95EE\u7B54\u8D70\u65E0\u4F1A\u8BDD\u76F4\u8FDE\uFF0C\u4E0D\u6C61\u67D3\u4F1A\u8BDD\u5217\u8868",settingsLlmConcurrencyTitle:"\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyDesc:"\u6240\u6709 APP \u7684\u76F4\u8FDE LLM API \u8BF7\u6C42\u5171\u4EAB\u6B64\u5E76\u53D1\u4E0A\u9650\uFF081\u2013100\uFF0C\u9ED8\u8BA4 20\uFF09\uFF0C\u8D85\u51FA\u90E8\u5206\u81EA\u52A8\u6392\u961F",settingsLlmConcurrencyReset:"\u6062\u590D\u9ED8\u8BA4 (20)",settingsLlmConcurrencyQueueStatus:"\u5F53\u524D\u8FD0\u884C {active} \xB7 \u6392\u961F {queued}",settingsLlmConcurrencySaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570\u4E3A {value}\u3002",settingsLlmConcurrencySaveError:"\u66F4\u65B0\u5E76\u53D1\u4E0A\u9650\u5931\u8D25\uFF1A{error}",settingsLlmConcurrencyDecrease:"\u51CF\u5C11\u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyIncrease:"\u589E\u52A0\u6700\u5927\u5E76\u53D1\u6570",settingsPrimaryModelTitle:"\u4E3B\u6A21\u578B\uFF08\u6DF1\u5EA6\u95EE\u7B54\u4E0E\u62A5\u544A\u751F\u6210\uFF09",settingsPrimaryModelDesc:"\u7528\u4E8E\u6DF1\u5EA6\u95EE\u7B54\u3001\u8BBA\u6587\u5BFC\u8BFB\u3001Word/PPT \u62A5\u544A\u64B0\u5199\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 High",settingsAuxiliaryModelTitle:"\u8F85\u52A9\u6A21\u578B\uFF08\u7FFB\u8BD1\u3001\u6458\u8981\u4E0E\u5F52\u7C7B\uFF09",settingsAuxiliaryModelDesc:"\u7528\u4E8E\u9010\u9875\u7FFB\u8BD1\u3001\u7F51\u9875\u63D0\u70BC\u3001\u81EA\u52A8\u6807\u7B7E\u7B49\u8F7B\u91CF\u9AD8\u9891\u4EFB\u52A1\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 Low",settingsModelReset:"\u6062\u590D\u9ED8\u8BA4",settingsModelDefaultTag:"\u9ED8\u8BA4",settingsModelSaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u914D\u7F6E\u3002",settingsModelResetDone:"\u5DF2\u6062\u590D\u4E3A\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\u3002",settingsModelSaveError:"\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u5931\u8D25\uFF1A{error}",settingsReopenOnboardingTitle:"\u5F00\u59CB\u6307\u5F15\u4E0E\u529F\u80FD\u4ECB\u7ECD",settingsReopenOnboardingDesc:"\u91CD\u65B0\u6253\u5F00\u53EF\u89C6\u5316\u5F15\u5BFC\uFF0C\u67E5\u770B\u534F\u4F5C\u6A21\u5F0F\u4E0E\u589E\u5F3A\u63D2\u4EF6\u8BF4\u660E",settingsReopenOnboardingBtn:"\u91CD\u65B0\u6253\u5F00\u5F00\u59CB\u6307\u5F15",settingsSttTitle:"\u8BED\u97F3\u8F93\u5165\uFF08\u6309\u4F4F\u8BF4\u8BDD\uFF09",settingsTtsTitle:"\u8BED\u97F3\u6717\u8BFB\uFF08TTS\uFF09",settingsVoiceRemote:"\u5F53\u524D\u4F7F\u7528\u8FDC\u7AEF API \xB7 {provider}",settingsVoiceLocal:"\u5F53\u524D\u4F7F\u7528\u672C\u5730\u63D0\u4F9B\u5546 \xB7 {provider}",settingsVoiceUnavailable:"\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u670D\u52A1",settingsVoiceReady:"\u5DF2\u5C31\u7EEA",settingsVoiceNotReady:"\u672A\u5C31\u7EEA",settingsSyncVoice:"\u68C0\u6D4B\u5E76\u5207\u6362\u8FDC\u7AEF API",settingsSyncingVoice:"\u68C0\u6D4B\u4E2D\u2026",settingsSyncVoiceDone:"\u5DF2\u5237\u65B0\u8BED\u97F3\u4E0E\u6717\u8BFB\u670D\u52A1\u914D\u7F6E\u3002",settingsSyncVoiceError:"\u5237\u65B0\u8BED\u97F3\u914D\u7F6E\u5931\u8D25\uFF1A{error}",settingsCuaPolicyTitle:"\u684C\u9762\u64CD\u63A7 (CUA) \u9ED8\u8BA4\u7B56\u7565",settingsCuaPolicyDesc:"\u5F53\u72EC\u7ACB\u5E94\u7528\u8BF7\u6C42\u63A7\u5236\u5C4F\u5E55\u6216\u952E\u9F20\u65F6\u7684\u9ED8\u8BA4\u5904\u7406\u65B9\u5F0F",settingsCuaAsk:"\u6BCF\u6B21\u8BE2\u95EE",settingsCuaDeny:"\u59CB\u7EC8\u62D2\u7EDD",settingsCuaSaved:"\u5DF2\u66F4\u65B0\u684C\u9762\u64CD\u63A7\u9ED8\u8BA4\u7B56\u7565\u3002",settingsBridgeTitle:"\u7CFB\u7EDF\u5065\u5EB7\u4E0E\u81EA\u52A8\u6392\u969C",settingsBridgeReady:"\u8FD0\u884C\u6B63\u5E38",settingsBridgeOffline:"\u9700\u8981\u6392\u969C",settingsOpenTroubleshoot:"\u81EA\u52A8\u6392\u969C \u2192",settingsAppsDirTitle:"\u5E94\u7528\u6E90\u7801\u76EE\u5F55",settingsApplicationsDirTitle:"\u5E94\u7528\u5B89\u88C5\u76EE\u5F55",settingsOpenInFinder:"\u5728 Finder \u6253\u5F00",settingsOpenFinderError:"\u65E0\u6CD5\u5728 Finder \u6253\u5F00\uFF1A{error}",troubleshootTitle:"\u81EA\u52A8\u6392\u969C",troubleshootChecking:"\u6B63\u5728\u68C0\u6D4B\u7CFB\u7EDF\u4E0E\u5E95\u5EA7\u72B6\u6001\u2026",troubleshootRecheck:"\u91CD\u65B0\u68C0\u6D4B",troubleshootAutoFixAll:"\u4E00\u952E\u81EA\u52A8\u4FEE\u590D",troubleshootFixing:"\u6B63\u5728\u4FEE\u590D\u2026",troubleshootFixOne:"\u4FEE\u590D",troubleshootFixDone:"\u5DF2\u5B8C\u6210\u81EA\u52A8\u4FEE\u590D\u5E76\u91CD\u65B0\u68C0\u6D4B\u3002",troubleshootNothingToFix:"\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u9879\u5747\u5DF2\u6B63\u5E38\u3002",troubleshootError:"\u6392\u969C\u6267\u884C\u5931\u8D25\uFF1A{error}",troubleshootIncomingTitle:"\u6765\u81EA\u72EC\u7ACB\u5E94\u7528\u7684\u6392\u969C\u8BF7\u6C42",troubleshootOverallOk:"\u5E95\u5EA7\u4E0E\u5168\u90E8\u670D\u52A1\u8FD0\u884C\u6B63\u5E38",troubleshootOverallAttention:"\u68C0\u6D4B\u5230\u4EE5\u4E0B\u9879\u76EE\u9700\u8981\u5904\u7406",troubleshootShowDetails:"\u67E5\u770B\u6280\u672F\u8BE6\u60C5",troubleshootHideDetails:"\u6536\u8D77\u6280\u672F\u8BE6\u60C5",troubleshootStatusOk:"\u6B63\u5E38",troubleshootStatusWarn:"\u5F85\u4F18\u5316",troubleshootStatusError:"\u5F02\u5E38",troubleshootAllGoodHint:"\u73B0\u5728\u53EF\u4EE5\u76F4\u63A5\u56DE\u5230\u72EC\u7ACB\u5E94\u7528\u7EE7\u7EED\u4F7F\u7528\uFF0C\u5E95\u5EA7\u4F1A\u81EA\u52A8\u4FDD\u6301\u9759\u9ED8\u8FDE\u63A5\u3002",moreActions:"\u66F4\u591A",repackApp:"\u4EC5\u91CD\u65B0\u6253\u5305",repackingApp:"\u6253\u5305\u4E2D\u2026",repackAndRelaunch:"\u91CD\u88C5\u5E76\u91CD\u542F",repackingAndRelaunching:"\u6B63\u5728\u91CD\u88C5\u2026",repackRelaunchSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5E76\u91CD\u542F\u300C{name}\u300D\u3002",revealSourceInFinder:"\u5728 Finder \u663E\u793A\u6E90\u7801",revealBundleInFinder:"\u5728 Finder \u663E\u793A\u5E94\u7528",uninstallApp:"\u5378\u8F7D\u5220\u9664",uninstallConfirmTitle:"\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\uFF1F",uninstallConfirmBody:"\u5C06\u4ECE ~/Applications \u79FB\u9664\u5E94\u7528\u5305\uFF0C\u5E76\u53EF\u540C\u65F6\u5220\u9664\u672C\u5730\u6E90\u7801\u76EE\u5F55\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002",uninstallRemoveFiles:"\u540C\u65F6\u5220\u9664\u672C\u5730\u9879\u76EE\u76EE\u5F55\uFF08\u4E0D\u53EF\u6062\u590D\uFF09",cancel:"\u53D6\u6D88",confirmDelete:"\u5378\u8F7D\u5E76\u5220\u9664",deleting:"\u6B63\u5728\u79FB\u9664\u2026",dialogClose:"\u5173\u95ED",sessionsTitle:"\u5BF9\u8BDD\u8BB0\u5F55",sessionsTabBuild:"\u6784\u5EFA\u4E0E\u8FED\u4EE3",sessionsTabRuntime:"\u8FD0\u884C\u8BB0\u5F55",sessionsEmptyBuild:"\u6682\u65E0\u6784\u5EFA\u6216\u8FED\u4EE3\u8BB0\u5F55\u3002",sessionsEmptyRuntime:"\u8BE5\u5E94\u7528\u5C1A\u672A\u4EA7\u751F\u8FD0\u884C\u8BB0\u5F55\u3002",sessionUntitled:"\u672A\u547D\u540D\u4F1A\u8BDD",sessionRunning:"\u8FDB\u884C\u4E2D",returnToBuildView:"\u56DE\u5230\u6784\u5EFA\u89C6\u56FE",openRawSession:"\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD",studioTitle:"\u65B0\u5EFA\u5E94\u7528",studioHeaderSubtitle:"\u5148\u7528\u8349\u56FE\u786E\u8BA4\uFF0C\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",iterateTitle:"\u5BF9\u8BDD\u4FEE\u6539",iterateHeaderSubtitle:"\u5148\u8BF4\u660E\u4FEE\u6539\u76EE\u6807\uFF0C\u6D89\u53CA\u754C\u9762\u6539\u52A8\u65F6\u518D\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioHeading:"\u60F3\u5BF9\u300C{name}\u300D\u505A\u4EC0\u4E48\u4FEE\u6539\uFF1F",iterateStudioSubtitle:"\u5148\u544A\u8BC9\u6211\u4F60\u60F3\u6539\u4EC0\u4E48\uFF0C\u9700\u8981\u8C03\u6574\u754C\u9762\u65F6\u4F1A\u5148\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioPlaceholder:"\u4F8B\u5982\uFF1A\u8C03\u6574\u6D6E\u7A97\u5E03\u5C40\u3001\u65B0\u589E\u4E00\u4E2A\u5FEB\u6377\u952E\u3001\u4FEE\u590D\u67D0\u4E2A\u6309\u94AE\u4EA4\u4E92\u6216\u8865\u5145\u65B0\u529F\u80FD\u2026",iterateStudioSubmit:"\u5F00\u59CB\u4FEE\u6539",iterateStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",iterateStartError:"\u542F\u52A8\u4FEE\u6539\u5931\u8D25\uFF1A{error}",studioStartError:"\u542F\u52A8\u521B\u5EFA\u5931\u8D25\uFF1A{error}",studioDraftFallback:"\u65B0\u5EFA\u5E94\u7528",studioStatusWorking:"\u6784\u5EFA\u4E2D",studioStatusWaitingAsk:"\u5F85\u786E\u8BA4",studioStatusWaitingApproval:"\u7B49\u5F85\u5BA1\u6279",studioStatusCompleted:"\u5DF2\u5B8C\u6210",studioStatusIdle:"\u5DF2\u6682\u505C",studioStatusError:"\u9700\u5904\u7406",studioAppDetail:"\u5E94\u7528\u8BE6\u60C5",studioViewFullSession:"\u5B8C\u6574\u4F1A\u8BDD",studioAiName:"APP \u4E2D\u5FC3",studioNarrativeWorking:"\u6B63\u5728\u4E3A\u4F60\u89C4\u5212\u5E76\u6784\u5EFA\u8FD9\u4E2A macOS \u5E94\u7528\uFF0C\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u7B7E\u540D\u5E76\u88C5\u8FDB\u300C\u5E94\u7528\u7A0B\u5E8F\u300D\u3002",studioNarrativeAsk:"\u8BF7\u5148\u786E\u8BA4\u4E0B\u9762\u7684\u754C\u9762\u4E0E\u4EA4\u4E92\u65B9\u6848\uFF0C\u9009\u597D\u540E\u6211\u5C06\u7EE7\u7EED\u5B9E\u73B0\u5E76\u6253\u5305\u3002",studioNarrativeApproval:"\u6784\u5EFA\u8FC7\u7A0B\u89E6\u53D1\u4E86\u4E00\u9879\u9700\u8981\u4F60\u786E\u8BA4\u7684\u64CD\u4F5C\uFF0C\u8BF7\u5BA1\u6279\u540E\u7EE7\u7EED\u3002",studioNarrativeDone:"\u5DF2\u6784\u5EFA\u5E76\u7B7E\u540D\u5B8C\u6210\uFF0C\u968F\u65F6\u53EF\u4EE5\u6253\u5F00\u4F53\u9A8C\u6216\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u8C03\u6574\u3002",studioNarrativeIdle:"\u5F53\u524D\u6784\u5EFA\u5DF2\u6682\u505C\uFF0C\u4F60\u53EF\u4EE5\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\u6216\u5FAE\u8C03\u8981\u6C42\u3002",studioWorkingInline:"\u6B63\u5728\u8BBE\u8BA1\u4E0E\u6784\u5EFA\u2026",sessionApprovalBadge:"\u9700\u8981\u4F60\u7684\u5BA1\u6279",sessionApprovalFallbackReason:"\u6784\u5EFA\u52A9\u624B\u8BF7\u6C42\u6267\u884C\u8BE5\u64CD\u4F5C\uFF0C\u786E\u8BA4\u540E\u5C06\u7EE7\u7EED\u63A8\u8FDB\u3002",sessionApprovalAllowOnce:"\u5141\u8BB8\u672C\u6B21",sessionApprovalReject:"\u62D2\u7EDD",sessionApprovalResolving:"\u63D0\u4EA4\u4E2D\u2026",sessionApprovalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",sessionApprovalRemoteNotice:"\u5F53\u524D\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85\u5BA1\u6279\uFF0C\u8BF7\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u786E\u8BA4",sessionApprovalGoApprove:"\u524D\u5F80\u5BA1\u6279 \u2192",activityThinking:"\u6B63\u5728\u601D\u8003\u5E76\u89C4\u5212\u4E0B\u4E00\u6B65\u2026",activityWriteFile:"\u6B63\u5728\u7F16\u5199 {detail}",activityWriteFallback:"\u6B63\u5728\u7F16\u5199\u5E94\u7528\u4EE3\u7801\u2026",activityReadFile:"\u6B63\u5728\u67E5\u9605 {detail}",activityReadFallback:"\u6B63\u5728\u67E5\u9605\u9879\u76EE\u6587\u4EF6\u2026",activityRunBash:"\u6B63\u5728\u6267\u884C\u547D\u4EE4 {detail}",activityRunBashFallback:"\u6B63\u5728\u6267\u884C\u7EC8\u7AEF\u547D\u4EE4\u2026",activityWebSearch:"\u6B63\u5728\u68C0\u7D22\u8D44\u6599\u2026",activityWebSearchDetail:"\u6B63\u5728\u68C0\u7D22 {detail}",activityRunCode:"\u6B63\u5728\u6267\u884C\u6784\u5EFA\u811A\u672C\u2026",activityRunCodeDetail:"\u6B63\u5728\u6267\u884C {detail}",activitySubagent:"\u6B63\u5728\u534F\u8C03\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsRunning:"\u6B63\u5728\u5E76\u884C\u8FD0\u884C {count} \u4E2A\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsPill:"{count} \u4E2A\u5B50\u4EFB\u52A1\u5E76\u884C",activityToolGeneric:"\u6B63\u5728\u4F7F\u7528 {tool}\u2026",activityToolGenericDetail:"\u6B63\u5728\u4F7F\u7528 {tool} \xB7 {detail}",activityRecentLabel:"\u6700\u8FD1\uFF1A{action}",studioSteerPlaceholder:"\u7EE7\u7EED\u8865\u5145\u8981\u6C42\u6216\u5FAE\u8C03\u754C\u9762\u2026",studioSteerSend:"\u53D1\u9001",studioSteerSending:"\u53D1\u9001\u4E2D\u2026",studioSteerSent:"\u5DF2\u53D1\u9001\u7ED9\u6784\u5EFA\u52A9\u624B\u3002",studioSteerError:"\u53D1\u9001\u5931\u8D25\uFF1A{error}",studioStopRun:"\u505C\u6B62",studioStopping:"\u505C\u6B62\u4E2D\u2026",studioCompletionTitle:"\u5E94\u7528\u5DF2\u5C31\u7EEA",studioCompletionDesc:"\u5DF2\u5B89\u88C5\u5230\u300C\u5E94\u7528\u7A0B\u5E8F\u300D \xB7 \u5DF2\u7B7E\u540D",studioLaunchNow:"\u7ACB\u5373\u6253\u5F00",studioViewDetail:"\u5E94\u7528\u8BE6\u60C5",studioOpenFullChat:"\u5B8C\u6574\u4F1A\u8BDD",studioLatestReplyLabel:"\u6700\u65B0\u8FDB\u5C55",skipSelfVerifyLabel:"\u8BA9 Agent \u81EA\u52A8\u6821\u9A8C APP \u529F\u80FD",skipSelfVerifyHint:"\u9ED8\u8BA4\u5173\u95ED\u4EE5\u52A0\u5FEB\u4EA4\u4ED8\u901F\u5EA6\uFF1B\u5F00\u542F\u540E\u6784\u5EFA\u5B8C\u6210\u5C06\u7531 Agent \u81EA\u52A8\u622A\u56FE\u5E76\u6821\u9A8C\u6838\u5FC3\u529F\u80FD",modelDefault:"\u9ED8\u8BA4\u6A21\u578B",modelLoading:"\u52A0\u8F7D\u6A21\u578B\u2026",modelLabel:"\u6A21\u578B",modelEffortLabel:"\u63A8\u7406\u5F3A\u5EA6",modelEffortDefault:"\u9ED8\u8BA4",modelMenuAria:"\u9009\u62E9\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6",modelSearchPlaceholder:"\u641C\u7D22\u6A21\u578B\u6216\u63D0\u4F9B\u5546\u2026",modelEmpty:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",retryAction:"\u91CD\u8BD5",voiceHoldLabel:"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",voiceHoldOnlyLabel:"\u6309\u4F4F\u8BF4\u8BDD",voiceToggleOnlyLabel:"\u70B9\u51FB\u8BF4\u8BDD",voiceHybridHint:"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3",voiceStartingLabel:"\u51C6\u5907\u4E2D\u2026",voiceReleaseLabel:"\u677E\u5F00\u5B8C\u6210",voiceTapStopLabel:"\u70B9\u51FB\u5B8C\u6210",voiceCancelLabel:"\u53D6\u6D88\u5F55\u97F3",voiceTranscribing:"\u8BC6\u522B\u4E2D\u2026",voiceUnavailable:"\u8BED\u97F3\u4E0D\u53EF\u7528",voicePermissionDenied:"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",voiceTooShort:"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED",voiceEmptyResult:"\u672A\u8BC6\u522B\u5230\u8BED\u97F3",voiceError:"\u8BC6\u522B\u5931\u8D25\uFF1A{error}",voiceErrorShort:"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",timelineTitle:"\u6784\u5EFA\u8FDB\u5EA6",timelinePreparingTitle:"\u6B63\u5728\u6784\u601D\u65B9\u6848\u5E76\u7ED8\u5236\u754C\u9762\u8349\u56FE\u2026",timelinePreparingDesc:"\u7A0D\u540E\u5C06\u5C55\u793A\u53EF\u4EA4\u4E92\u8349\u56FE\u4F9B\u4F60\u786E\u8BA4\u3002\u968F\u65F6\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u67E5\u770B\u5B8C\u6574\u4F1A\u8BDD\u300D\u67E5\u770B\u8BE6\u7EC6\u8FC7\u7A0B\u3002",timelineIdleEmptyTitle:"\u7B49\u5F85\u4E0B\u4E00\u6B65\u6307\u793A",timelineIdleEmptyDesc:"\u53EF\u5728\u4E0B\u65B9\u8F93\u5165\u6216\u6309\u4F4F\u8BF4\u8BDD\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\uFF0C\u6216\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u3002",timelineProgressSteps:"\u5DF2\u5B8C\u6210 {done} / {total} \u9879",timelineParallelTag:"\u5E76\u884C",timelineParallelBranch:"\u5206\u652F {index}",timelineStatusPending:"\u5F85\u5F00\u59CB",timelineStatusActive:"\u8FDB\u884C\u4E2D",timelineStatusPaused:"\u5DF2\u6682\u505C",timelineStatusBlocked:"\u53D7\u963B",timelineStatusDone:"\u5DF2\u5B8C\u6210",timelineStatusRetired:"\u5DF2\u8DF3\u8FC7",timelineExpand:"\u5C55\u5F00",timelineCollapse:"\u6536\u8D77",timelineRemainingMin:"\u9884\u8BA1\u5269\u4F59 {min} \u5206\u949F",askBadge:"\u754C\u9762\u8349\u56FE\u786E\u8BA4",askVisualBadge:"\u53EF\u4EA4\u4E92\u9884\u89C8",askMultiSelectHint:"\u53EF\u591A\u9009",askSingleSelectHint:"\u5355\u9009\u4E00\u9879",askZoomIn:"\u5168\u5C4F\u9884\u89C8",askOpenFullscreen:"\u5168\u5C4F\u9884\u89C8\u4E0E\u9009\u62E9",askOptionsHeading:"\u9009\u62E9\u65B9\u6848",askSingleView:"\u5355\u56FE\u5168\u5C4F",askZoomTitle:"\u539F\u578B\u5168\u5C4F\u9884\u89C8",askCompareAll:"\u5E76\u6392\u5BF9\u6BD4",askCompareTitle:"\u65B9\u6848\u5E76\u6392\u5BF9\u6BD4",askCompareFit:"\u9002\u914D\u89C6\u56FE",askCompareActual:"\u539F\u59CB\u6BD4\u4F8B 1:1",askSelectThisOption:"\u9009\u62E9\u6B64\u65B9\u6848",askSelectedOption:"\u5DF2\u9009\u62E9",askLoadingVisual:"\u6B63\u5728\u52A0\u8F7D\u8349\u56FE\u9884\u89C8\u2026",askVisualLoadError:"\u8349\u56FE\u52A0\u8F7D\u5931\u8D25\uFF1A{error}",askCustomPlaceholder:"\u8865\u5145\u4FEE\u6539\u610F\u89C1\u6216\u504F\u597D\uFF08\u53EF\u9009\uFF09\u2026",askSubmit:"\u786E\u8BA4\u5E76\u7EE7\u7EED",askSubmitting:"\u63D0\u4EA4\u4E2D\u2026",askSubmitError:"\u63D0\u4EA4\u786E\u8BA4\u5931\u8D25\uFF1A{error}",askStepProgress:"\u7B2C {current} / {total} \u9898",askPrev:"\u4E0A\u4E00\u9879",askNext:"\u4E0B\u4E00\u9879",askSelectRequired:"\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u65B9\u6848\u6216\u586B\u5199\u8865\u5145\u610F\u89C1\u3002",askNeedConfirm:"\u9700\u8981\u4F60\u786E\u8BA4",askLetAiDecide:"\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\uFF0C\u4E0D\u518D\u8BE2\u95EE",askLetAiDecidePayload:"\u8BF7\u7531\u4F60\u81EA\u4E3B\u51B3\u5B9A\u5269\u4F59\u7EC6\u8282\uFF0C\u4E0D\u8981\u518D\u7EE7\u7EED\u8BE2\u95EE\uFF0C\u76F4\u63A5\u6309\u6700\u4F73\u65B9\u6848\u5B9E\u73B0\u5E76\u6253\u5305\u4EA4\u4ED8\u3002",detailCapabilitiesSection:"\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3 (Schema)",detailCapabilitiesDesc:"\u5176\u4ED6 DSH \u63D2\u4EF6\u6216 Agent \u53EF\u901A\u8FC7 Typert \u53D1\u73B0\u5E76\u8C03\u7528\u8BE5\u5E94\u7528\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3\u3002",detailCapabilitiesEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u5728 app.json \u4E2D\u58F0\u660E\u5BF9\u5916\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3\u3002",detailCapabilityMode_headless:"\u65E0\u5934\u540E\u53F0 (headless)",detailCapabilityMode_uiRpc:"\u754C\u9762 RPC (ui-rpc)",detailCapabilityReadOnly:"\u53EA\u8BFB",detailCapabilityMutating:"\u64CD\u4F5C",detailCapabilitySchemaInput:"\u8F93\u5165 Schema",detailCapabilitySchemaOutput:"\u8F93\u51FA Schema",detailCapabilityWakeMode:"\u5524\u9192\uFF1A{mode}",detailProDetailsShow:"\u4E13\u4E1A\u8BE6\u60C5",detailProDetailsHide:"\u6536\u8D77\u4E13\u4E1A\u8BE6\u60C5",detailInteropSection:"\u4E92\u901A\u4E0E\u6743\u9650",detailCrossAppSectionTitle:"\u8DE8\u5E94\u7528\u4E0E DSH \u6743\u9650",detailInteropProvidedTitle:"\u5BF9\u5916\u63D0\u4F9B\u7684\u529F\u80FD",detailInteropProvidedDesc:"\u63A7\u5236\u54EA\u4E9B\u5E94\u7528\u3001\u5BF9\u8BDD\u6216\u63D2\u4EF6\u53EF\u4EE5\u4F7F\u7528\u6B64\u5E94\u7528\u63D0\u4F9B\u7684\u529F\u80FD\u3002",detailInteropShowSchema:"\u67E5\u770B\u63A5\u53E3\u5B9A\u4E49",detailInteropHideSchema:"\u6536\u8D77\u63A5\u53E3\u5B9A\u4E49",detailCapModeHeadless:"\u540E\u53F0\u9759\u9ED8",detailCapModeHeadlessTooltip:"\u540E\u53F0\u9759\u9ED8\u6267\u884C\uFF0C\u65E0\u9700\u8DF3\u8F6C\u754C\u9762",detailCapModeUiRpc:"\u524D\u53F0\u5524\u8D77",detailCapModeUiRpcTooltip:"\u524D\u53F0\u663E\u793A\u6267\u884C\uFF0C\u672A\u6253\u5F00\u65F6\u4F1A\u81EA\u52A8\u5524\u9192\u5E76\u8DF3\u8F6C\u754C\u9762",detailCapAudienceApps:"\u5E94\u7528",detailCapAudienceDsh:"DSH",detailCapAudiencePlugins:"\u63D2\u4EF6",detailCapAudienceNone:"\u672A\u5F00\u653E",detailInteropAllowOtherApps:"\u5141\u8BB8\u5176\u4ED6\u5E94\u7528\u8C03\u7528",detailInteropAllowDsh:"\u5141\u8BB8 DSH \u5BF9\u8BDD\u8C03\u7528",detailInteropAllowDshHint:"\u5F00\u542F\u540E\u53EF\u5728 DSH \u4E3B\u5BF9\u8BDD\u4E2D\u76F4\u63A5\u8BA9 AI \u8C03\u7528\u6B64\u529F\u80FD",detailInteropAllowPlugins:"\u5141\u8BB8\u5176\u4ED6\u63D2\u4EF6\u8C03\u7528",detailInteropDshToolLabel:"DSH \u5DE5\u5177\u540D\uFF1A{name}",detailInteropOutboundTitle:"\u6B64\u5E94\u7528\u53EF\u4EE5\u8C03\u7528\u4EC0\u4E48",detailInteropCallOtherAppsTitle:"\u8C03\u7528\u5176\u4ED6\u5E94\u7528\u7684\u529F\u80FD",detailInteropCallOtherAppsDesc:"\u5141\u8BB8\u6B64\u5E94\u7528\u8C03\u7528\u4F60\u5B89\u88C5\u7684\u5176\u4ED6\u5E94\u7528\u6240\u63D0\u4F9B\u7684\u529F\u80FD\u3002",detailInteropScopeAll:"\u5168\u90E8\u5E94\u7528",detailInteropScopeSelected:"\u4EC5\u9650\u6307\u5B9A",detailInteropTargetsEmpty:"\u76EE\u524D\u8FD8\u6CA1\u6709\u5176\u4ED6\u5E94\u7528\u5BF9\u5916\u63D0\u4F9B\u529F\u80FD\u3002",detailInteropTargetCount:"{selected}/{total} \u9879",detailInteropTargetDisabledNote:"\u5BF9\u65B9\u672A\u5F00\u653E\u5176\u4ED6\u5E94\u7528\u8C03\u7528",detailInteropDshDelegationTitle:"\u4EA4\u7ED9 DSH \u505A\u6DF1\u5EA6\u7814\u7A76",detailInteropDshDelegationDesc:"\u5141\u8BB8\u6B64\u5E94\u7528\u5728\u6307\u5B9A\u6587\u4EF6\u5939\u5F00\u542F\u65B0\u7684 DSH \u4E3B\u5BF9\u8BDD\uFF0C\u7528\u4E8E\u8BBA\u6587\u590D\u73B0\u3001\u4EE3\u7801\u5B9E\u9A8C\u7B49\u6DF1\u5EA6\u4EFB\u52A1\uFF0C\u5E76\u663E\u793A\u8DF3\u8F6C\u5361\u7247\u3002",detailInteropSaved:"\u4E92\u901A\u6743\u9650\u5DF2\u66F4\u65B0\u3002",detailInteropSaveError:"\u66F4\u65B0\u4E92\u901A\u6743\u9650\u5931\u8D25\uFF1A{error}",detailProSectionTitle:"\u5F00\u53D1\u8005\u4E0E\u6280\u672F\u4FE1\u606F",detailProMetaLabel:"\u5E94\u7528\u4FE1\u606F",detailProSystemCapsLabel:"\u7CFB\u7EDF\u5E95\u5C42\u80FD\u529B",detailProActionsLabel:"\u7EF4\u62A4\u4E0E\u76EE\u5F55",detailProSessionsLabel:"\u4F1A\u8BDD\u4E0E\u6784\u5EFA\u8BB0\u5F55",settingsCreationModeTitle:"\u521B\u4F5C\u65B9\u5F0F",settingsCreationModeHint:"\u51B3\u5B9A\u65B0\u5EFA\u6216\u4FEE\u6539\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u786E\u8BA4\u6280\u672F\u7EC6\u8282\u3002",settingsAssistantSection:"\u8BED\u97F3\u4E0E\u684C\u9762\u52A9\u624B",settingsAssistantVoiceTitle:"\u8BED\u97F3\u8F93\u5165\u4E0E\u6717\u8BFB",settingsAssistantHelperTitle:"\u684C\u9762\u8F85\u52A9\u670D\u52A1",settingsAssistantReady:"\u5C31\u7EEA",settingsAssistantNeedsAuth:"\u9700\u8981\u6388\u6743",settingsAssistantNotStarted:"\u672A\u542F\u52A8",settingsAssistantVoiceReadyDesc:"\u8BED\u97F3\u542C\u5199\u4E0E\u6717\u8BFB\u5747\u5DF2\u53EF\u7528\u3002",settingsAssistantVoiceNeedsSyncDesc:"\u6B63\u5728\u4F7F\u7528\u9ED8\u8BA4\u914D\u7F6E\u6216\u5C1A\u672A\u5C31\u7EEA\uFF0C\u53EF\u4E00\u952E\u540C\u6B65\u3002",settingsAssistantHelperReadyDesc:"\u5168\u5C40\u5FEB\u6377\u952E\u3001\u60AC\u6D6E\u7A97\u4E0E\u9EA6\u514B\u98CE\u6743\u9650\u5DF2\u5C31\u7EEA\u3002",settingsAssistantHelperAuthDesc:"\u8BF7\u5728\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u9EA6\u514B\u98CE\u6216\u8F85\u52A9\u529F\u80FD\u6743\u9650\u3002",settingsAssistantHelperStoppedDesc:"\u542F\u52A8\u684C\u9762\u8F85\u52A9\u670D\u52A1\u4EE5\u542F\u7528\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\u3002",settingsAdvancedToggleShow:"\u9AD8\u7EA7\u4E0E\u5F00\u53D1\u8005\u9009\u9879",settingsAdvancedToggleHide:"\u6536\u8D77\u9AD8\u7EA7\u4E0E\u5F00\u53D1\u8005\u9009\u9879",settingsAdvancedHint:"\u6A21\u578B\u914D\u7F6E\u3001\u5E76\u53D1\u961F\u5217\u3001\u63D2\u4EF6\u4F5C\u7528\u57DF\u3001CUA \u6743\u9650\u7B56\u7565\u4E0E\u672C\u5730\u6280\u672F\u8BCA\u65AD\u3002",settingsTechDiagnosticsTitle:"\u6280\u672F\u8BCA\u65AD\u4E0E\u672C\u5730\u76EE\u5F55",rowConfigSummary:"\u7BA1\u7406\u534F\u4F5C\u6A21\u5F0F\u3001\u589E\u5F3A\u63D2\u4EF6\u8303\u56F4\u4E0E\u684C\u9762\u5E94\u7528\u80FD\u529B",rowConfigOpenSettings:"\u6253\u5F00 APP \u4E2D\u5FC3\u8BBE\u7F6E \u2192",rowConfigModeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",rowConfigScopesLabel:"\u589E\u5F3A\u63D2\u4EF6\u4F5C\u7528\u8303\u56F4"};function xn(e,t,n){let a=e(t,n);return n?a.replace(/\{(\w+)\}/g,(i,r)=>n[r]!==void 0?String(n[r]):`{${r}}`):a}var de=he(lt(),1);var pt=he(Qe(),1);function Hs({size:e=16,className:t}){return(0,pt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,pt.jsx)("path",{d:"M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})})}function Ov({size:e=14,className:t}){return(0,pt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,pt.jsx)("rect",{x:4,y:4,width:8,height:8,rx:1.5,fill:"currentColor"})})}function _v({size:e=15,className:t}){return(0,pt.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,pt.jsx)("rect",{x:5.75,y:2.25,width:4.5,height:7.5,rx:2.25,stroke:"currentColor",strokeWidth:1.4}),(0,pt.jsx)("path",{d:"M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2M5.75 14h4.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round"})]})}function Lv({size:e=13,className:t}){return(0,pt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,pt.jsx)("path",{d:"M6.5 3.5H4a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 4 13.5h7a1.5 1.5 0 0 0 1.5-1.5V9.5M9.5 2.5h4v4M13.25 2.75L7.5 8.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function Fn({size:e=12,className:t}){return(0,pt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,pt.jsx)("path",{d:"M3.5 8.5l3 3 6-6.5",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})})}function yp({size:e=12,className:t}){return(0,pt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,pt.jsx)("path",{d:"M6 3.75L10.25 8 6 12.25",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})})}function Ho({size:e=13,className:t}){return(0,pt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,pt.jsx)("path",{d:"M9.5 2.75h3.75V6.5M13 3L9 7M6.5 13.25H2.75V9.5M3 13l4-4",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function wr({size:e=14,className:t}){let n=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,pt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dsh-app-center-spinner ${t}`:"dsh-app-center-spinner","aria-hidden":"true",focusable:"false",children:n.map((a,i)=>(0,pt.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${a} 8 8)`},a))})}var le=he(Qe(),1);function cw({children:e}){return de.default.createElement(de.default.Fragment,null,e)}function dw(){return!1}function pw(){return cw}var Uv={default:null,routableProviders:[],groups:[],failures:[]};async function Fv(e,t){return t?t():e?e.fetchCatalog():Uv}async function jv(e,t){if(t.selectModelOverride){await t.selectModelOverride(e);return}!t.sessionId||!t.modelBridge||await t.modelBridge.applySessionModel(t.sessionId,e)}function hw(e){let t=e,n=new Set,a=()=>{for(let i of n)i()};return{getSnapshot:()=>t,subscribe:i=>(n.add(i),()=>{n.delete(i)}),set:i=>{t=i,a()},patch:i=>{t={...t,...i},a()}}}function Hv(e,t){return e===t?!0:!e||!t?!1:e.provider===t.provider&&e.model===t.model&&(e.reasoningEffort??void 0)===(t.reasoningEffort??void 0)}function fw({modelBridge:e,entry:t,sessionId:n,value:a,disabled:i,autoSelectDefault:r=!0,onChange:o}){let l=(0,de.useRef)(o);l.current=o;let s=(0,de.useRef)(a);s.current=a;let u=(0,de.useSyncExternalStore)((0,de.useCallback)(g=>e.subscribeSessions(g),[e]),(0,de.useCallback)(()=>e.getSessionsSnapshot(),[e])),d=(0,de.useMemo)(()=>{if(!n||typeof t.inject!="function")return null;u?.byId?.[n];try{let g=t.inject(n);if(g&&typeof g.available=="boolean"&&g.directory&&typeof g.directory.getSnapshot=="function"&&typeof g.directory.subscribe=="function"&&typeof g.load=="function"&&typeof g.select=="function")return g}catch{}return null},[t,n,u]),c=(0,de.useMemo)(()=>hw({current:a,routable:null,groups:[],failures:[],status:"idle",pending:null,error:null}),[e]);(0,de.useEffect)(()=>{if(d)return;let g=c.getSnapshot();if(a&&!Hv(g.current,a)){let b=g.groups.length>0?g.groups.some(w=>w.id===a.provider&&w.models.some(M=>M.id===a.model)):g.routable;c.patch({current:a,routable:b})}},[d,a,c]);let p=(0,de.useCallback)(()=>{c.getSnapshot().status!=="loading"&&(c.patch({status:"loading",error:null}),Fv(e).then(b=>{let w=s.current??c.getSnapshot().current??b.default,M=w?b.groups.some(D=>D.id===w.provider&&D.models.some(z=>z.id===w.model)):null;c.set({current:w,routable:M,groups:b.groups,failures:b.failures,status:"ready",pending:null,error:null}),r&&!s.current&&b.default&&l.current(b.default)}).catch(b=>{c.patch({status:"error",error:b instanceof Error?b.message:String(b)})}))},[e,c,r]);(0,de.useEffect)(()=>{if(d){d.load();return}return p(),e.subscribeRemote(()=>{c.getSnapshot().groups.length===0&&p()})},[e,d,p,c]),(0,de.useEffect)(()=>{if(!d)return;let g=()=>{let b=d.directory.getSnapshot()?.current;b&&!Hv(b,s.current)&&l.current(b)};return g(),d.directory.subscribe(g)},[d]);let h=(0,de.useCallback)(async g=>{let w=c.getSnapshot().groups.find(D=>D.id===g.provider)?.models.find(D=>D.id===g.model),M={provider:g.provider,model:g.model,...g.reasoningEffort!==void 0?{reasoningEffort:g.reasoningEffort}:w?.reasoning?.defaultEffort!==void 0?{reasoningEffort:w.reasoning.defaultEffort}:{}};c.patch({status:"selecting",pending:M,error:null});try{return n&&await jv(M,{modelBridge:e,sessionId:n}),await l.current(M),c.patch({current:M,routable:!0,status:"ready",pending:null,error:null}),{ok:!0,value:void 0}}catch(D){let z=D instanceof Error?D.message:String(D);return c.patch({status:"error",pending:null,error:z}),{ok:!1,error:{code:"app-center/select-failed",message:z}}}},[e,n,c]),y=(0,de.useMemo)(()=>e.bindLocale(t.locale||"model"),[e,t.locale]),x=(0,de.useCallback)((g,b,w)=>{let D=e.getSlotEntries(g)[0];if(D&&typeof D.component=="function"){let q=D.component,j=D.locale?e.bindLocale(D.locale):y;return de.default.createElement(q,{...b,t:j})}return w&&"fallback"in w?w.fallback:b.model?.name??null},[e,y]),C=(0,de.useCallback)(g=>{try{let b=e.resolveLocaleText?.(g);if(typeof b=="string")return b}catch{}return typeof g=="string"?g:""},[e]),m=t.component,f=d??{available:!0,directory:c,load:p,select:h};return de.default.createElement(m,{locked:i,available:f.available,directory:f.directory,load:f.load,select:f.select,resolveText:C,t:y,renderSlot:x,useMobile:dw,useDocumentPortal:pw})}var wp=class extends de.default.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?this.props.fallback:this.props.children}};function gw({modelBridge:e,t,sessionId:n,value:a,disabled:i=!1,compact:r=!1,autoSelectDefault:o=!0,menuPlacement:l="up",onChange:s,loadCatalogOverride:u,selectModelOverride:d}){let[c,p]=(0,de.useState)(Uv),[h,y]=(0,de.useState)(!1),[x,C]=(0,de.useState)(!1),[m,f]=(0,de.useState)(!1),[g,b]=(0,de.useState)("root"),[w,M]=(0,de.useState)(""),[D,z]=(0,de.useState)(null),q=(0,de.useRef)(null),j=(0,de.useRef)(null),Z=(0,de.useCallback)(async()=>{y(!0),z(null);try{let k=await Fv(e,u);p(k),o&&!a&&k.default&&s(k.default)}catch(k){z(k instanceof Error?k.message:String(k))}finally{y(!1)}},[e,u,a,s,o]);(0,de.useEffect)(()=>{Z()},[e,u]),(0,de.useEffect)(()=>{if(!m)return;let k=_=>{q.current&&!q.current.contains(_.target)&&(f(!1),b("root"))},N=_=>{_.key==="Escape"&&(_.preventDefault(),g!=="root"?b("root"):f(!1))};return document.addEventListener("mousedown",k),document.addEventListener("keydown",N),()=>{document.removeEventListener("mousedown",k),document.removeEventListener("keydown",N)}},[m,g]),(0,de.useEffect)(()=>{m&&g==="model"&&j.current?.focus()},[m,g]);let F=a??c.default,te=(0,de.useMemo)(()=>c.groups.flatMap(k=>k.models.map(N=>({group:k,model:N}))),[c.groups]),R=(0,de.useMemo)(()=>{if(F)return te.find(k=>k.group.id===F.provider&&k.model.id===F.model)},[te,F]),G=R?.model.reasoning,W=F?.reasoningEffort??G?.defaultEffort,se=(0,de.useMemo)(()=>{if(!(!G||!W))return G.efforts.find(k=>k.id===W)?.name??W},[G,W]),ae=(0,de.useMemo)(()=>{let k=w.trim().toLowerCase();return k?c.groups.map(N=>({...N,models:N.models.filter(_=>_.name.toLowerCase().includes(k)||_.id.toLowerCase().includes(k)||N.name.toLowerCase().includes(k))})).filter(N=>N.models.length>0):c.groups},[c.groups,w]),Q=async k=>{z(null),C(!0);try{await jv(k,{modelBridge:e,sessionId:n,selectModelOverride:d}),await s(k),f(!1),b("root")}catch(N){z(N instanceof Error?N.message:String(N))}finally{C(!1)}},L=R?.model.name??F?.model??t(h?"modelLoading":"modelDefault"),J=te.length>4;return(0,le.jsxs)("div",{ref:q,className:r?"dsh-app-center-model-wrap dsh-app-center-model-wrap-compact":"dsh-app-center-model-wrap",children:[(0,le.jsxs)("button",{type:"button",className:"dsh-app-center-model-trigger",disabled:i||x,"aria-haspopup":"menu","aria-expanded":m,title:se?`${L} \xB7 ${se}`:L,onClick:()=>{m?(f(!1),b("root")):(M(""),b(G?"root":"model"),f(!0),Z())},children:[(0,le.jsx)("span",{className:"dsh-app-center-model-name",children:L}),se&&(0,le.jsx)("span",{className:"dsh-app-center-model-effort",children:se}),x?(0,le.jsx)(wr,{size:11}):(0,le.jsx)("svg",{className:"dsh-app-center-model-chevron","data-open":m?"true":void 0,width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,le.jsx)("path",{d:"M4.5 6.25L8 9.75l3.5-3.5"})})]}),m&&(0,le.jsxs)("div",{className:"dsh-app-center-model-menu","data-placement":l,role:"menu","aria-label":t("modelMenuAria"),children:[g==="root"&&(0,le.jsxs)(le.Fragment,{children:[(0,le.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>b("model"),children:[(0,le.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelLabel")}),(0,le.jsx)("span",{className:"dsh-app-center-model-row-val",children:L}),(0,le.jsx)(yp,{size:12})]}),G&&(0,le.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>b("effort"),children:[(0,le.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelEffortLabel")}),(0,le.jsx)("span",{className:"dsh-app-center-model-row-val",children:se??t("modelEffortDefault")}),(0,le.jsx)(yp,{size:12})]})]}),g==="model"&&(0,le.jsxs)(le.Fragment,{children:[G&&(0,le.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,le.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>b("root"),children:["\u2039 ",t("modelLabel")]})}),J&&(0,le.jsx)("div",{className:"dsh-app-center-model-search-row",children:(0,le.jsx)("input",{ref:j,type:"text",className:"dsh-app-center-model-search",value:w,placeholder:t("modelSearchPlaceholder"),onChange:k=>M(k.target.value)})}),h&&c.groups.length===0&&(0,le.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelLoading")}),D&&(0,le.jsxs)("div",{className:"dsh-app-center-model-err",children:[(0,le.jsx)("span",{children:D}),(0,le.jsx)("button",{type:"button",className:"dsh-app-center-model-retry",onClick:()=>void Z(),children:t("retryAction")})]}),(0,le.jsxs)("div",{className:"dsh-app-center-model-groups",children:[ae.map(k=>(0,le.jsxs)("div",{className:"dsh-app-center-model-group",children:[(0,le.jsx)("div",{className:"dsh-app-center-model-group-title",children:k.name}),k.models.map(N=>{let _=F?.provider===k.id&&F?.model===N.id;return(0,le.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":_,className:"dsh-app-center-model-opt","data-selected":_?"true":void 0,disabled:x,onClick:()=>{let ee=_?F?.reasoningEffort??N.reasoning?.defaultEffort:N.reasoning?.defaultEffort;Q({provider:k.id,model:N.id,...ee?{reasoningEffort:ee}:{}})},children:[(0,le.jsx)("span",{className:"dsh-app-center-model-opt-name",title:N.name,children:N.name}),_&&(0,le.jsx)("span",{className:"dsh-app-center-model-check",children:(0,le.jsx)(Fn,{size:13})})]},`${k.id}/${N.id}`)})]},k.id)),!h&&ae.length===0&&(0,le.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelEmpty")})]})]}),g==="effort"&&G&&F&&(0,le.jsxs)(le.Fragment,{children:[(0,le.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,le.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>b("root"),children:["\u2039 ",t("modelEffortLabel")]})}),(0,le.jsx)("div",{className:"dsh-app-center-model-groups",children:G.efforts.map(k=>{let N=W===k.id;return(0,le.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":N,className:"dsh-app-center-model-opt","data-selected":N?"true":void 0,disabled:x,onClick:()=>{Q({provider:F.provider,model:F.model,reasoningEffort:k.id})},children:[(0,le.jsx)("span",{className:"dsh-app-center-model-opt-name",children:k.name}),N&&(0,le.jsx)("span",{className:"dsh-app-center-model-check",children:(0,le.jsx)(Fn,{size:13})})]},k.id)})})]})]})]})}function Vv(e){let{modelBridge:t,sessionId:n,value:a,disabled:i=!1,autoSelectDefault:r=!0,onChange:o,loadCatalogOverride:l,selectModelOverride:s}=e,u=(0,de.useMemo)(()=>!t||l||s?null:t.getNativeModelSlotEntry(),[t,l,s]),d=(0,le.jsx)(gw,{...e});return t&&u?(0,le.jsx)(wp,{fallback:d,children:(0,le.jsx)(fw,{modelBridge:t,entry:u,sessionId:n,value:a,disabled:i,autoSelectDefault:r,onChange:o})}):d}var Vt=he(lt(),1);var kp=he(Qe(),1),qv=()=>()=>{},mw=()=>{};function vw(e,t,n){let a=(0,Vt.useSyncExternalStore)((0,Vt.useCallback)(u=>e?e.subscribeSessions(u):qv(),[e]),(0,Vt.useCallback)(()=>e?e.getSessionsSnapshot():void 0,[e])),i=(0,Vt.useMemo)(()=>{try{return e?.getTimelineFace(t)}catch{return}},[e,t,a]),r=(0,Vt.useSyncExternalStore)((0,Vt.useCallback)(u=>i?i.subscribe(u):qv(),[i]),(0,Vt.useCallback)(()=>i?i.getSnapshot():mw(),[i])),o=a?.projectionsBySession?.[t]?.values?.timeline,l=a?.byId?.[t]?.running;return{raw:r??o??n,liveRunning:l}}function Sp({sessionBridge:e,t,sessionId:n,running:a,fallbackTimeline:i,suppressEmptyWorkingPill:r=!1,collapsible:o=!1,defaultCollapsed:l=!1,autoCollapseOnComplete:s=!1,className:u}){let{raw:d,liveRunning:c}=vw(e,n,i),p=c??a,h=(0,Vt.useMemo)(()=>t("cancel")==="Cancel"?"en":"zh",[t]),y=(0,Vt.useMemo)(()=>vp(d),[d]),x=(0,Vt.useMemo)(()=>{if(!y||y.trees.length===0)return null;if(y.activeTreeId){let m=y.trees.find(f=>f.id===y.activeTreeId);if(m)return m}return y.trees[y.trees.length-1]??null},[y]);return!(0,Vt.useMemo)(()=>!!(x&&x.tasks.some(m=>m.status!=="retired")),[x])&&!p?r?null:(0,kp.jsx)("p",{className:"dsh-app-center-idle-note",children:t("timelineIdleEmptyDesc")}):(0,kp.jsx)(_s,{timeline:y??d,running:p,title:x?.title?void 0:t("timelineTitle"),locale:h,collapsible:o,defaultCollapsed:l,autoCollapseOnComplete:s,suppressEmptyWorkingPill:r,className:u})}var Se=he(lt(),1);function bw(e,t,n=16e3){if(e.length===0||t<=0)return new Float32Array(0);if(t===n)return e;let a=t/n,i=Math.max(1,Math.round(e.length/a)),r=new Float32Array(i);for(let o=0;o<i;o+=1){let l=o*a,s=Math.floor(l),u=Math.min(s+1,e.length-1),d=l-s;r[o]=e[s]*(1-d)+e[u]*d}return r}function xw(e,t=16e3){let r=e.length*2,o=new ArrayBuffer(44+r),l=new DataView(o),s=(d,c)=>{for(let p=0;p<c.length;p+=1)l.setUint8(d+p,c.charCodeAt(p))};s(0,"RIFF"),l.setUint32(4,36+r,!0),s(8,"WAVE"),s(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,t,!0),l.setUint32(28,t*1*2,!0),l.setUint16(32,1*2,!0),l.setUint16(34,16,!0),s(36,"data"),l.setUint32(40,r,!0);let u=44;for(let d=0;d<e.length;d+=1){let c=Math.max(-1,Math.min(1,e[d])),p=c<0?Math.round(c*32768):Math.round(c*32767);l.setInt16(u,p,!0),u+=2}return new Uint8Array(o)}function yw(e){let n=[];for(let a=0;a<e.length;a+=32768){let i=e.subarray(a,Math.min(a+32768,e.length)),r="";for(let o=0;o<i.length;o+=1)r+=String.fromCharCode(i[o]);n.push(r)}return btoa(n.join(""))}function ww(e){let t=0;for(let i of e)t+=i.length;let n=new Float32Array(t),a=0;for(let i of e)n.set(i,a),a+=i.length;return n}async function Cp(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),n=window.AudioContext||window.webkitAudioContext;if(!n){for(let d of t.getTracks())d.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let a=new n;if(a.state==="suspended")try{await a.resume()}catch{}let i=a.createMediaStreamSource(t),r=a.createScriptProcessor(4096,1,1),o=a.createGain();o.gain.value=0;let l=[],s=!0;r.onaudioprocess=d=>{if(!s)return;let c=d.inputBuffer.getChannelData(0),p=new Float32Array(c.length);if(p.set(c),l.push(p),e){let h=0;for(let x=0;x<c.length;x+=1)h+=c[x]*c[x];let y=Math.sqrt(h/Math.max(1,c.length));e(Math.min(1,y*5))}},i.connect(r),r.connect(o),o.connect(a.destination);let u=()=>{s=!1;try{r.disconnect()}catch{}try{i.disconnect()}catch{}try{o.disconnect()}catch{}for(let d of t.getTracks())try{d.stop()}catch{}try{a.close()}catch{}};return{cancel:()=>{u()},stop:async()=>{let d=a.sampleRate||48e3;u();let c=ww(l),p=bw(c,d,16e3),h=p.length/16e3;if(h<.25)throw new Error("RECORDING_TOO_SHORT");let y=xw(p,16e3);return{audioBase64:yw(y),durationSeconds:h,byteLength:y.byteLength}}}}var Re=he(Qe(),1);function Iv(){if(typeof globalThis>"u")return null;let e=globalThis.DSHApp;return e?.stt&&typeof e.stt.recordStart=="function"&&typeof e.stt.recordStop=="function"?e.stt:null}var Gv=320,kw=2800;function Uo({speechBridge:e,t,speechAvailable:n,disabled:a=!1,compact:i=!1,mode:r="hybrid",transcribeAudioOverride:o,onTranscript:l}){let[s,u]=(0,Se.useState)("idle"),[d,c]=(0,Se.useState)("hold"),[p,h]=(0,Se.useState)(0),[y,x]=(0,Se.useState)(0),[C,m]=(0,Se.useState)(null),[f,g]=(0,Se.useState)(0),b=(0,Se.useRef)(null),w=(0,Se.useRef)("idle"),M=(0,Se.useRef)("hold"),D=(0,Se.useRef)(0),z=(0,Se.useRef)("none"),q=(0,Se.useRef)(null),j=(0,Se.useRef)(null),Z=(0,Se.useRef)(0);w.current=s,M.current=d,(0,Se.useEffect)(()=>{if(e)return e.subscribeRemote(()=>g(I=>I+1))},[e]);let F=!!Iv(),te=n&&(!!o||(e?e.hasSpeechRemote():!1))||F,R=(0,Se.useCallback)(()=>{q.current!==null&&(window.clearInterval(q.current),q.current=null)},[]),G=(0,Se.useCallback)(()=>{j.current!==null&&(window.clearTimeout(j.current),j.current=null)},[]),W=(0,Se.useCallback)((I,oe)=>{G(),m({short:I,detail:oe||I}),u("error"),j.current=window.setTimeout(()=>{m(null),u($=>$==="error"?"idle":$)},kw)},[G]),se=(0,Se.useCallback)(I=>{I&&(I.kind==="browser"?I.session.cancel():(I.pollTimer!==null&&window.clearInterval(I.pollTimer),I.api.recordCancel?.().catch(()=>{})))},[]);(0,Se.useEffect)(()=>()=>{R(),G(),se(b.current),b.current=null},[se,R,G]);let ae=(0,Se.useCallback)(async()=>{R();let I=b.current;if(b.current=null,!I){u("idle"),x(0),h(0);return}u("transcribing"),h(0);try{let oe="";if(I.kind==="helper"){I.pollTimer!==null&&window.clearInterval(I.pollTimer);let $=await I.api.recordStop({transcribe:!0});typeof $?.text=="string"&&$.text.trim()?oe=$.text.trim():typeof $?.wavBase64=="string"&&$.wavBase64&&(oe=o?await o($.wavBase64):e?await e.transcribeAudio($.wavBase64):"")}else{let $=await I.session.stop();oe=o?await o($.audioBase64):e?await e.transcribeAudio($.audioBase64):""}oe?(m(null),u("idle"),l(oe)):W(t("voiceEmptyResult"))}catch(oe){let $=oe instanceof Error?oe.message:String(oe);$==="RECORDING_TOO_SHORT"?W(t("voiceTooShort")):$==="SPEECH_UNAVAILABLE"?W(t("voiceUnavailable")):W(t("voiceErrorShort"),xn(t,"voiceError",{error:$}))}finally{x(0)}},[R,e,l,W,t,o]),Q=(0,Se.useCallback)(()=>{R(),G(),w.current==="starting"&&(z.current="cancel"),se(b.current),b.current=null,m(null),u("idle"),h(0),x(0)},[se,G,R]),L=(0,Se.useCallback)(async I=>{if(!(a||!te)&&!(w.current!=="idle"&&w.current!=="error")){G(),m(null),h(0),x(0),c(I),M.current=I,z.current="none",D.current=Date.now(),u("starting");try{let oe,$=Iv();if($)try{await $.recordStart();let V=typeof $.recordLevel=="function"?window.setInterval(()=>{$.recordLevel?.().then(S=>{typeof S?.level=="number"&&h(S.level)}).catch(()=>{})},120):null;oe={kind:"helper",api:$,pollTimer:V}}catch{oe={kind:"browser",session:await Cp(S=>h(S))}}else oe={kind:"browser",session:await Cp(S=>h(S))};let at=z.current;if(z.current="none",at==="cancel"){se(oe),u("idle");return}if(b.current=oe,Z.current=Date.now(),at==="finish"){await ae();return}at==="lock"&&(c("locked"),M.current="locked"),u("recording"),R(),q.current=window.setInterval(()=>{x((Date.now()-Z.current)/1e3)},100)}catch(oe){z.current="none";let $=oe instanceof Error?oe.message:String(oe);/Permission|NotAllowed|denied/i.test($)?W(t("voicePermissionDenied"),$):W(t("voiceErrorShort"),xn(t,"voiceError",{error:$}))}}},[se,te,G,R,a,ae,W,t]);(0,Se.useEffect)(()=>{if(s!=="recording"||d!=="locked")return;let I=oe=>{oe.key==="Escape"&&(oe.preventDefault(),Q())};return window.addEventListener("keydown",I),()=>window.removeEventListener("keydown",I)},[s,d,Q]);let J=(0,Se.useCallback)(I=>{if(!(I.button!==0&&I.pointerType==="mouse")&&(I.preventDefault(),!(a||!te||w.current==="transcribing"))){if(w.current==="recording"&&M.current==="locked"){ae();return}if(w.current==="starting"&&M.current==="locked"){Q();return}if(r==="toggle"){L("locked");return}try{I.currentTarget.setPointerCapture(I.pointerId)}catch{}L("hold")}},[L,Q,te,a,ae,r]),k=(0,Se.useCallback)(I=>{try{I.currentTarget.hasPointerCapture(I.pointerId)&&I.currentTarget.releasePointerCapture(I.pointerId)}catch{}if(r==="toggle"||M.current==="locked")return;let oe=Date.now()-D.current;if(w.current==="starting"){r==="hybrid"&&oe<Gv?(z.current="lock",c("locked"),M.current="locked"):z.current="cancel";return}w.current==="recording"&&(r==="hybrid"&&oe<Gv?(c("locked"),M.current="locked"):ae())},[ae,r]),N=(0,Se.useCallback)(I=>{if(I.key==="Escape"&&(w.current==="recording"||w.current==="starting")){I.preventDefault(),Q();return}(I.key===" "||I.key==="Enter")&&!I.repeat&&(I.preventDefault(),w.current==="recording"?ae():(w.current==="idle"||w.current==="error")&&L(r==="hold"?"hold":"locked"))},[L,Q,ae,r]),_=(0,Se.useCallback)(I=>{r==="hold"&&(I.key===" "||I.key==="Enter")&&(I.preventDefault(),w.current==="recording"&&ae())},[ae,r]),ee=t(r==="hold"?"voiceHoldOnlyLabel":r==="toggle"?"voiceToggleOnlyLabel":"voiceHoldLabel"),B=s==="recording"&&d==="locked",H=s==="recording"&&d==="hold",ie=te?s==="recording"?B?"recording-locked":"recording":s:"unavailable",re=te?s==="error"&&C?C.detail:B?t("voiceTapStopLabel"):H?t("voiceReleaseLabel"):r==="hybrid"?t("voiceHybridHint"):ee:t("voiceUnavailable");return(0,Re.jsxs)("span",{className:i?"dsh-app-center-voice-capsule dsh-app-center-voice-capsule-compact":"dsh-app-center-voice-capsule","data-state":ie,title:re,children:[(0,Re.jsx)("button",{type:"button",className:"dsh-app-center-voice-main",disabled:a||!te||s==="transcribing","aria-label":re,"aria-pressed":s==="recording",onPointerDown:J,onPointerUp:k,onPointerCancel:()=>{M.current!=="locked"&&Q()},onKeyDown:N,onKeyUp:_,children:s==="starting"||s==="transcribing"?(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsx)(wr,{size:13}),(0,Re.jsx)("span",{className:"dsh-app-center-voice-text",children:t(s==="starting"?"voiceStartingLabel":"voiceTranscribing")})]}):s==="recording"?(0,Re.jsxs)(Re.Fragment,{children:[B?(0,Re.jsx)("span",{className:"dsh-app-center-voice-stop-dot","aria-hidden":"true",children:(0,Re.jsx)(Ov,{size:9})}):(0,Re.jsx)("span",{className:"dsh-app-center-voice-rec-dot","aria-hidden":"true"}),(0,Re.jsx)("span",{className:"dsh-app-center-voice-bars","aria-hidden":"true",children:[.55,.95,.72,1,.6].map((I,oe)=>{let $=Math.round(4+Math.min(1,p*I+.14)*10);return(0,Re.jsx)("span",{className:"dsh-app-center-voice-bar",style:{height:`${$}px`}},oe)})}),(0,Re.jsxs)("span",{className:"dsh-app-center-voice-timer dsh-app-center-num",children:[y.toFixed(1),"s"]}),(0,Re.jsx)("span",{className:"dsh-app-center-voice-hint",children:t(B?"voiceTapStopLabel":"voiceReleaseLabel")})]}):s==="error"&&C?(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Re.jsx)("circle",{cx:"8",cy:"8",r:"6"}),(0,Re.jsx)("path",{d:"M8 5v3.5M8 11h.01"})]}),(0,Re.jsx)("span",{className:"dsh-app-center-voice-text",role:"alert",children:C.short})]}):(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsx)(_v,{size:14}),(0,Re.jsx)("span",{className:"dsh-app-center-voice-text",children:te?ee:t("voiceUnavailable")})]})}),B&&(0,Re.jsx)("button",{type:"button",className:"dsh-app-center-voice-cancel","aria-label":t("voiceCancelLabel"),title:t("voiceCancelLabel"),onClick:I=>{I.stopPropagation(),Q()},children:(0,Re.jsx)(Hs,{size:11})})]})}var yn=he(Qe(),1);function Sw(e){return e?{phase:e.phase==="tool"||e.phase==="subagent"?e.phase:"thinking",toolName:e.toolName,detail:e.detail,activeSubagents:e.activeSubagents,recentActions:e.recentActions}:null}function Yv(e,t,n){if(n&&e.length<n.minCount)return t?{messages:[...e,{id:n.id,role:"user",text:n.text}],nextOptimistic:n}:{messages:e.length>0?e:[{id:n.id,role:"user",text:n.text}],nextOptimistic:null};if(t&&e.length>0){let a=e.length-1,i=e[a];if(i.role==="assistant"&&!i.streaming){let r=e.slice();return r[a]={...i,streaming:!0},{messages:r,nextOptimistic:null}}}return{messages:e,nextOptimistic:null}}function Qv({sessionBridge:e,modelBridge:t,speechBridge:n,t:a,sessionId:i,appName:r,initialPrompt:o,isRunning:l,isCompleted:s,elapsedSec:u,lastError:d,notice:c,messages:p,lastAssistantText:h,fallbackNarrative:y,liveActivity:x,fallbackTimeline:C,approvalNode:m,askNode:f,compactMode:g=!1,steerText:b,sendingSteer:w,stopping:M,speechAvailable:D=!1,transcribeAudioOverride:z,onSteerChange:q,onSendSteer:j,onStop:Z,selectedModel:F,onModelChange:te,loadCatalogOverride:R,selectModelOverride:G,launching:W=!1,onLaunchBuiltApp:se,onOpenAppDetail:ae}){let Q=(0,Pv.useMemo)(()=>a("cancel")==="Cancel"?"en":"zh",[a]),L=l&&!f&&!m,J=(h??"").trim(),k=ee=>{let B=b.trim();q(B?`${B} ${ee}`:ee)},N=e?(0,yn.jsx)(Sp,{sessionBridge:e,t:a,sessionId:i,running:l,fallbackTimeline:C,suppressEmptyWorkingPill:L||!!J,collapsible:!0,defaultCollapsed:s&&!l,autoCollapseOnComplete:!0}):C!=null?(0,yn.jsx)(Sp,{t:a,sessionId:i,running:l,fallbackTimeline:C,suppressEmptyWorkingPill:!0,collapsible:!0,defaultCollapsed:s&&!l,autoCollapseOnComplete:!0}):null,_=(0,yn.jsxs)(yn.Fragment,{children:[(0,yn.jsx)(Vv,{modelBridge:t,t:a,sessionId:i,value:F,compact:!0,disabled:w,onChange:te,loadCatalogOverride:R,selectModelOverride:G}),(n||z)&&(0,yn.jsx)(Uo,{speechBridge:n,t:a,speechAvailable:D,variant:"pill",compact:!0,disabled:w,transcribeAudioOverride:z,onTranscript:k})]});return(0,yn.jsx)("div",{className:g?"dsh-app-center-build-container dsh-app-center-build-container-compact":"dsh-app-center-build-container",children:(0,yn.jsx)(Dv,{mode:"build",locale:Q,compactMode:g,stepDisplayMode:"concise",collapsedReplyMode:"final-only",timelineAutoCollapse:!0,showHeader:!1,appName:r,initialPrompt:o,messages:p,lastAssistantText:h,fallbackNarrative:y,liveActivity:Sw(x),customTimelineNode:N,approvalNode:m,askNode:f,isRunning:l,isCompleted:s,elapsedSec:u,lastError:d,notice:c,launching:W,onLaunchBuiltApp:se,onOpenAppDetail:ae,completionTitle:r||a("studioCompletionTitle"),completionDescription:a("studioCompletionDesc"),showComposer:!0,showVoice:!1,inputValue:b,onInputChange:q,onSend:()=>j(),onStop:Z,sending:w,stopping:M,placeholder:a("studioSteerPlaceholder"),composerTrailing:_})})}var Xv=`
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
  height: 34px;
  min-height: 34px;
  padding: 0 10px 0 12px;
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
.dsh-app-center-page .dui-composer-anchor {
  position: relative;
  width: 100%;
  max-width: var(--dsh-chat-content-width, 748px);
  margin: 0 auto;
}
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
.dsh-app-center-page .dui-compact-dock-rect .dui-dock-input-row { min-height: 30px; gap: 6px; }
.dsh-app-center-page .dui-compact-dock-rect .dui-dock-textarea { min-height: 26px; padding: 3px 2px; font-size: 13px; line-height: 20px; }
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
  border-radius: var(--dui-radius-lg);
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
.dsh-app-center-page .dui-trigger-list { max-height: 224px; overflow-y: auto; padding: 4px; display: flex; flex-direction: column; gap: 1px; }
.dsh-app-center-page .dui-trigger-item {
  appearance: none;
  border: 0;
  width: 100%;
  padding: 6px 8px;
  border-radius: var(--dui-radius-sm);
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  text-align: left;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  cursor: pointer;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-trigger-item:hover { background: var(--dui-bg-hover); }
.dsh-app-center-page .dui-trigger-item[data-active='true'] { background: var(--dui-bg-selected); }
.dsh-app-center-page .dui-trigger-item-lead {
  flex: none;
  width: 18px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dui-ink-3);
}
.dsh-app-center-page .dui-trigger-item[data-active='true'] .dui-trigger-item-lead { color: var(--dui-accent); }
.dsh-app-center-page .dui-trigger-item-icon { flex: none; }
.dsh-app-center-page .dui-trigger-item-glyph { font-family: var(--dui-font-mono); font-size: 12.5px; font-weight: 600; line-height: 1; }
.dsh-app-center-page .dui-trigger-item-body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.dsh-app-center-page .dui-trigger-item-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; }
.dsh-app-center-page .dui-trigger-item-label { font-size: 13px; font-weight: 500; color: var(--dui-ink-1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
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
.dsh-app-center-page .dui-trigger-item-desc { font-size: 12px; line-height: 17px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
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
`;var qe=he(lt(),1);var E=he(Qe(),1),Ep=900;function Ap(e,t){if(typeof t=="string"&&t.trim().length>0)return t;if(typeof e?.html=="string"&&e.html.trim().length>0)return e.html}function Np(e,t){if(typeof t=="string"&&t.trim().length>0)return t.trim();if(typeof e?.path=="string"&&e.path.trim().length>0)return e.path.trim()}function Zv({html:e,title:t,variant:n="card",fitMode:a="fit"}){let i=(0,qe.useRef)(null),[r,o]=(0,qe.useState)({width:0,height:0});(0,qe.useEffect)(()=>{let c=i.current;if(!c)return;let p=()=>{let h=c.getBoundingClientRect();o(y=>Math.abs(y.width-h.width)<1&&Math.abs(y.height-h.height)<1?y:{width:h.width,height:h.height})};if(p(),typeof ResizeObserver=="function"){let h=new ResizeObserver(p);return h.observe(c),()=>h.disconnect()}return window.addEventListener("resize",p),()=>window.removeEventListener("resize",p)},[]);let l=a==="fit"&&r.width>0&&r.width<Ep,s=l?r.width/Ep:1,u=l?{width:`${Ep}px`,height:`${Math.max(240,Math.ceil((r.height||240)/s))}px`,transform:`scale(${s})`}:{width:"100%",height:"100%"},d=["dsh-app-center-scaled-viewport",n==="tall"?"dsh-app-center-scaled-viewport-tall":"",n==="compare"?"dsh-app-center-scaled-viewport-compare":""].filter(Boolean).join(" ");return(0,E.jsx)("div",{ref:i,className:d,"data-mode":a,children:(0,E.jsx)("iframe",{className:"dsh-app-center-scaled-iframe",style:u,sandbox:"allow-scripts",srcDoc:e,title:t})})}function Us({t:e,title:t,state:n,tall:a=!1,onZoom:i}){return(0,E.jsxs)("div",{className:"dsh-app-center-visual-frame-box",onClick:r=>r.stopPropagation(),children:[(0,E.jsxs)("div",{className:"dsh-app-center-visual-frame-toolbar",children:[(0,E.jsx)("span",{children:t}),n?.status==="ready"&&n.html&&(0,E.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",onClick:r=>{r.stopPropagation(),i(t,n.html)},children:[(0,E.jsx)(Ho,{size:12}),(0,E.jsx)("span",{children:e("askZoomIn")})]})]}),!n||n.status==="loading"?(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:e("askLoadingVisual")}):n.status==="error"||!n.html?(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:xn(e,"askVisualLoadError",{error:n.error??"empty"})}):(0,E.jsx)(Zv,{html:n.html,title:t,variant:a?"tall":"card",fitMode:"fit"})]})}function Kv({speechBridge:e,t,ask:n,speechAvailable:a,loadVisualOverride:i,transcribeAudioOverride:r,onSubmitted:o}){let[l,s]=(0,qe.useState)(0),[u,d]=(0,qe.useState)(0),[c,p]=(0,qe.useState)({}),[h,y]=(0,qe.useState)({}),[x,C]=(0,qe.useState)({}),[m,f]=(0,qe.useState)(!1),[g,b]=(0,qe.useState)(null),[w,M]=(0,qe.useState)(null),D=(0,qe.useId)(),z=(0,qe.useRef)(null);(0,qe.useEffect)(()=>{let S=z.current;if(S){if(w){if(!S.open&&typeof S.showModal=="function")try{S.showModal()}catch{}}else if(S.open&&typeof S.close=="function")try{S.close()}catch{}}},[w]),(0,qe.useEffect)(()=>{s(0),d(0),p({}),y({}),f(!1),b(null),M(null)},[n.key]),(0,qe.useEffect)(()=>{d(0),M(null)},[l]),(0,qe.useEffect)(()=>{if(!w)return;let S=O=>{O.key==="Escape"&&(O.preventDefault(),M(null))};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[w]);let q=(0,qe.useMemo)(()=>{let S=new Set;for(let O of n.questions){let Y=O.html,ne=Ap(O.visual,Y),we=Np(O.visual,O.visualPath);!ne&&we&&S.add(we);for(let We of O.options??[]){let Tt=We.html,na=Ap(We.visual,Tt),mi=Np(We.visual,We.visualPath);!na&&mi&&S.add(mi)}}return[...S]},[n]);(0,qe.useEffect)(()=>{let S=!1;for(let O of q)C(ne=>ne[O]?ne:{...ne,[O]:{status:"loading"}}),(i?i(O).then(ne=>({html:ne})):Promise.reject(new Error("Visual loader unavailable"))).then(ne=>{S||C(we=>({...we,[O]:{status:"ready",html:ne.html}}))}).catch(ne=>{if(S)return;let we=ne instanceof Error?ne.message:String(ne);C(We=>({...We,[O]:{status:"error",error:we}}))});return()=>{S=!0}},[i,q]);let j=(0,qe.useCallback)((S,O,Y)=>{let ne=Ap(S,Y);if(ne)return{status:"ready",html:ne};if(S?.error)return{status:"error",error:S.error};let we=Np(S,O);if(we)return x[we]??{status:"loading"}},[x]),Z=n.questions,F=Z[l]??Z[0];if(!F)return null;let te=c[F.id]??[],R=h[F.id]??"",G=!!F.multiSelect,W=S=>{b(null),p(O=>{let Y=O[F.id]??[];if(G){let ne=Y.includes(S);return{...O,[F.id]:ne?Y.filter(we=>we!==S):[...Y,S]}}return{...O,[F.id]:[S]}})},se=S=>{b(null),y(O=>({...O,[F.id]:S}))},ae=S=>{b(null),y(O=>{let Y=(O[F.id]??"").trim();return{...O,[F.id]:Y?`${Y} ${S}`:S}})},Q=F.html,L=j(F.visual,F.visualPath,Q),J=F.options??[],k=J.map(S=>j(S.visual,S.visualPath,S.html)),N=k.some(S=>S!==void 0),_=J.map((S,O)=>({opt:S,state:k[O]})).filter(S=>S.state!==void 0),ee=L!==void 0||N,B=te.length>0||R.trim().length>0||J.length===0,H=async()=>{if(!B){b(t("askSelectRequired"));return}f(!0),b(null);try{let S=Z.map(O=>{let Y=c[O.id]??[],ne=(h[O.id]??"").trim();return{id:O.id,selected:Y,...ne?{custom:ne}:{}}});n.resolve({answers:S}),o?.()}catch(S){let O=S instanceof Error?S.message:String(S);b(xn(t,"askSubmitError",{error:O})),f(!1)}},ie=()=>{if(!m){f(!0),b(null);try{let S=t("askLetAiDecidePayload"),O=Z.map(Y=>({id:Y.id,selected:[],custom:S}));n.resolve({answers:O}),o?.()}catch(S){let O=S instanceof Error?S.message:String(S);b(xn(t,"askSubmitError",{error:O})),f(!1)}}},re=(0,qe.useMemo)(()=>{let S=[];return L!==void 0&&S.push({id:"question-visual",title:F.header||F.question,state:L}),J.forEach((O,Y)=>{let ne=k[Y];ne!==void 0&&S.push({id:`option-${Y}`,title:O.label,optionLabel:O.label,optionIndex:Y,state:ne})}),S},[F.header,F.question,J,k,L]),ge=(S,O="single")=>{let Y=N&&re.some(we=>we.id===`option-${u}`)?`option-${u}`:re[0]?.id,ne=S||Y;ne&&M({activeId:ne,mode:O,fitMode:"fit"})},I=(S,O)=>{let Y=`option-${O}`;re.some(ne=>ne.id===Y)&&(d(O),M(ne=>ne?{...ne,activeId:Y}:null)),W(S.label)},oe=()=>(0,E.jsx)("div",{className:N?"dsh-app-center-ask-option-grid":"dsh-app-center-ask-option-list",children:J.map((S,O)=>{let Y=te.includes(S.label),ne=k[O];return(0,E.jsxs)("div",{role:G?"checkbox":"radio","aria-checked":Y,tabIndex:0,className:"dsh-app-center-ask-option-card","data-selected":Y?"true":void 0,onClick:()=>W(S.label),onKeyDown:we=>{(we.key==="Enter"||we.key===" ")&&(we.preventDefault(),W(S.label))},children:[(0,E.jsxs)("div",{className:"dsh-app-center-ask-option-head",children:[(0,E.jsxs)("div",{children:[(0,E.jsx)("div",{className:"dsh-app-center-ask-option-label",children:S.label}),S.description&&(0,E.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:S.description})]}),(0,E.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":G?"true":void 0,"data-selected":Y?"true":void 0,"aria-hidden":"true",children:Y&&(0,E.jsx)(Fn,{size:11})})]}),ne&&(0,E.jsx)(Us,{t,title:S.label,state:ne,onZoom:()=>ge(`option-${O}`,"single")})]},S.label)})}),$=N?"tabs":F.visualLayout==="split"||L!==void 0?"split":"grid",at=()=>{let S=Math.min(u,Math.max(0,J.length-1)),O=J[S],Y=k[S];return O?(0,E.jsxs)("div",{className:"dsh-app-center-ask-option-list",children:[(0,E.jsx)("div",{className:"dsh-app-center-tabstrip",role:"tablist",children:J.map((ne,we)=>{let We=te.includes(ne.label);return(0,E.jsxs)("button",{type:"button",role:"tab","aria-selected":we===S,className:"dsh-app-center-tab","data-selected":We?"true":void 0,onClick:()=>{d(we),G||W(ne.label)},children:[G&&(0,E.jsx)("span",{role:"checkbox","aria-checked":We,className:"dsh-app-center-ask-check","data-multi":"true","data-selected":We?"true":void 0,onClick:Tt=>{Tt.stopPropagation(),d(we),W(ne.label)},children:We&&(0,E.jsx)(Fn,{size:10})}),(0,E.jsx)("span",{children:ne.label}),!G&&We&&(0,E.jsx)(Fn,{size:11})]},ne.label)})}),O.description&&(0,E.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:O.description}),Y&&(0,E.jsx)(Us,{t,title:O.label,state:Y,tall:!0,onZoom:()=>ge(`option-${S}`,"single")})]}):null},V=w?re.find(S=>S.id===w.activeId)??re[0]:void 0;return(0,E.jsxs)("section",{className:"dsh-app-center-ask-section","aria-live":"polite",children:[(0,E.jsxs)("div",{className:"dsh-app-center-ask-meta-row",children:[(0,E.jsxs)("div",{className:"dsh-app-center-chip-row",children:[(0,E.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:F.header||t("askNeedConfirm")}),ee&&(0,E.jsx)("span",{className:"dsh-app-center-pill",children:t("askVisualBadge")}),(0,E.jsx)("span",{className:"dsh-app-center-pill",children:t(G?"askMultiSelectHint":"askSingleSelectHint")})]}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[re.length>0&&(0,E.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>ge(void 0,"single"),children:[(0,E.jsx)(Ho,{size:12}),(0,E.jsx)("span",{children:t("askZoomIn")})]}),_.length>=2&&(0,E.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>ge(void 0,"compare"),children:[(0,E.jsx)(Ho,{size:12}),(0,E.jsx)("span",{children:t("askCompareAll")})]}),Z.length>1&&(0,E.jsx)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:xn(t,"askStepProgress",{current:l+1,total:Z.length})})]})]}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-title-block",children:[(0,E.jsx)("h2",{className:"dsh-app-center-ask-question",children:F.question}),F.detail&&(0,E.jsx)("p",{className:"dsh-app-center-ask-detail",children:F.detail})]}),re.length>0&&(0,E.jsxs)("div",{className:"dsh-app-center-ask-narrow-bar",children:[(0,E.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",style:{flex:"1 1 auto"},onClick:()=>ge(void 0,"single"),children:[(0,E.jsx)(Ho,{size:12}),(0,E.jsx)("span",{children:t("askOpenFullscreen")})]}),_.length>=2&&(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",onClick:()=>ge(void 0,"compare"),children:(0,E.jsx)("span",{children:t("askCompareAll")})})]}),$==="tabs"?at():$==="split"&&L?(0,E.jsxs)("div",{className:"dsh-app-center-ask-split",children:[(0,E.jsx)(Us,{t,title:F.header||t("askZoomTitle"),state:L,tall:!0,onZoom:()=>ge("question-visual","single")}),oe()]}):(0,E.jsxs)(E.Fragment,{children:[L&&(0,E.jsx)(Us,{t,title:F.header||t("askZoomTitle"),state:L,tall:!0,onZoom:()=>ge("question-visual","single")}),J.length>0&&oe()]}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-custom-row",children:[(0,E.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:R,placeholder:t("askCustomPlaceholder"),onChange:S=>se(S.target.value)}),(e||r)&&(0,E.jsx)(Uo,{speechBridge:e,t,speechAvailable:a,compact:!0,disabled:m,transcribeAudioOverride:r,onTranscript:ae})]}),g&&(0,E.jsx)("p",{className:"dsh-app-center-notice","data-kind":"error",role:"alert",children:g}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-footer",children:[(0,E.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[Z.length>1&&l>0&&(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",disabled:m,onClick:()=>s(S=>Math.max(0,S-1)),children:t("askPrev")}),(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:m,onClick:ie,children:t("askLetAiDecide")})]}),(0,E.jsx)("div",{className:"dsh-app-center-ask-nav",children:Z.length>1&&l<Z.length-1?(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!B,onClick:()=>s(S=>Math.min(Z.length-1,S+1)),children:t("askNext")}):(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:m||!B,onClick:()=>void H(),children:t(m?"askSubmitting":"askSubmit")})})]}),w&&V&&(0,E.jsxs)("dialog",{ref:z,className:"dsh-app-center-fs-overlay","aria-modal":"true","aria-labelledby":D,onCancel:S=>{S.preventDefault(),M(null)},children:[(0,E.jsxs)("div",{className:"dsh-app-center-fs-header",children:[(0,E.jsxs)("div",{className:"dsh-app-center-fs-title-group",children:[(0,E.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:t("askVisualBadge")}),(0,E.jsx)("h3",{id:D,className:"dsh-app-center-fs-title",title:F.question,children:F.question}),Z.length>1&&(0,E.jsxs)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:[l+1," / ",Z.length]})]}),(0,E.jsxs)("div",{className:"dsh-app-center-dialog-header-actions",children:[w.mode==="compare"&&(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>M(S=>S?{...S,fitMode:S.fitMode==="fit"?"actual":"fit"}:null),children:w.fitMode==="fit"?t("askCompareActual"):t("askCompareFit")}),re.length>1&&(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>M(S=>S?{...S,mode:S.mode==="compare"?"single":"compare"}:null),children:w.mode==="compare"?t("askSingleView"):t("askCompareAll")}),(0,E.jsx)("button",{type:"button",className:"dsh-app-center-icon-button","aria-label":t("dialogClose"),title:t("dialogClose"),onClick:()=>M(null),children:(0,E.jsx)(Hs,{size:16})})]})]}),w.mode==="compare"?(0,E.jsx)("div",{className:_.length<=3?"dsh-app-center-compare-body dsh-app-center-compare-body-fill":"dsh-app-center-compare-body",children:(0,E.jsx)("div",{className:_.length<=3?"dsh-app-center-compare-grid dsh-app-center-compare-grid-fill":"dsh-app-center-compare-grid",style:{"--compare-cols":String(Math.max(1,Math.min(_.length,3)))},children:_.map(({opt:S,state:O})=>{let Y=te.includes(S.label);return(0,E.jsxs)("div",{className:"dsh-app-center-compare-pane","data-selected":Y?"true":void 0,children:[(0,E.jsxs)("div",{className:"dsh-app-center-compare-head",children:[(0,E.jsx)("span",{className:"dsh-app-center-compare-title",title:S.label,children:S.label}),(0,E.jsxs)("button",{type:"button",className:Y?"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm":"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>W(S.label),children:[Y&&(0,E.jsx)(Fn,{size:11}),(0,E.jsx)("span",{children:t(Y?"askSelectedOption":"askSelectThisOption")})]})]}),!O||O.status==="loading"?(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:t("askLoadingVisual")}):O.status==="error"||!O.html?(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:xn(t,"askVisualLoadError",{error:O.error??"empty"})}):(0,E.jsx)(Zv,{html:O.html,title:S.label,variant:"compare",fitMode:w.fitMode})]},S.label)})})}):(0,E.jsxs)("div",{className:"dsh-app-center-fs-single",children:[J.length>0&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("div",{className:"dsh-app-center-fs-top-strip",role:G?"group":"radiogroup",children:J.map((S,O)=>{let Y=te.includes(S.label),ne=V.id===`option-${O}`;return(0,E.jsxs)("button",{type:"button",role:G?"checkbox":"radio","aria-checked":Y,className:"dsh-app-center-fs-top-btn","data-viewing":ne?"true":void 0,"data-selected":Y?"true":void 0,onClick:()=>I(S,O),children:[(0,E.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":G?"true":void 0,"data-selected":Y?"true":void 0,"aria-hidden":"true",children:Y&&(0,E.jsx)(Fn,{size:10})}),(0,E.jsx)("span",{className:"dsh-app-center-fs-top-label",children:S.label}),Y&&(0,E.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]},`fs-top-${S.label}`)})}),(0,E.jsxs)("aside",{className:"dsh-app-center-fs-sidebar","aria-label":t("askOptionsHeading"),children:[(0,E.jsxs)("div",{className:"dsh-app-center-fs-sidebar-head",children:[(0,E.jsx)("span",{children:t("askOptionsHeading")}),(0,E.jsx)("span",{className:"dsh-app-center-num",children:J.length})]}),F.detail&&(0,E.jsx)("p",{className:"dsh-app-center-fs-sidebar-detail",children:F.detail}),(0,E.jsx)("div",{className:"dsh-app-center-fs-option-list",role:G?"group":"radiogroup",children:J.map((S,O)=>{let Y=te.includes(S.label),ne=V.id===`option-${O}`;return(0,E.jsxs)("button",{type:"button",role:G?"checkbox":"radio","aria-checked":Y,className:"dsh-app-center-fs-option-card","data-viewing":ne?"true":void 0,"data-selected":Y?"true":void 0,onClick:()=>I(S,O),children:[(0,E.jsxs)("div",{className:"dsh-app-center-fs-option-top",children:[(0,E.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":G?"true":void 0,"data-selected":Y?"true":void 0,"aria-hidden":"true",children:Y&&(0,E.jsx)(Fn,{size:10})}),(0,E.jsx)("span",{className:"dsh-app-center-fs-option-title",children:S.label}),Y&&(0,E.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]}),S.description&&(0,E.jsx)("p",{className:"dsh-app-center-fs-option-desc",children:S.description})]},`fs-side-${S.label}`)})})]})]}),(0,E.jsx)("div",{className:"dsh-app-center-fs-stage",children:V.state.status==="ready"&&V.state.html?(0,E.jsx)("iframe",{className:"dsh-app-center-lightbox-iframe",sandbox:"allow-scripts",srcDoc:V.state.html,title:V.title}):(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:V.state.status==="error"?xn(t,"askVisualLoadError",{error:V.state.error??"empty"}):t("askLoadingVisual")})})]}),(0,E.jsxs)("div",{className:"dsh-app-center-fs-footer",children:[(0,E.jsxs)("div",{className:"dsh-app-center-ask-custom-row",style:{flex:"1 1 220px"},children:[(0,E.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:R,placeholder:t("askCustomPlaceholder"),onChange:S=>se(S.target.value)}),(e||r)&&(0,E.jsx)(Uo,{speechBridge:e,t,speechAvailable:a,compact:!0,disabled:m,transcribeAudioOverride:r,onTranscript:ae})]}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:m,onClick:ie,children:t("askLetAiDecide")}),Z.length>1&&l<Z.length-1?(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!B,onClick:()=>s(S=>Math.min(Z.length-1,S+1)),children:t("askNext")}):(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:m||!B,onClick:()=>void H(),children:t(m?"askSubmitting":"askSubmit")})]})]})]})]})}var Ce=he(Qe(),1);function Cw(e){return e.some(t=>typeof t.visualPath=="string"&&t.visualPath.trim()!==""||t.visual!==void 0?!0:(t.options??[]).some(n=>typeof n.visualPath=="string"&&n.visualPath.trim()!==""||n.visual!==void 0))}var Ew=`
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
`,kr=(e,t)=>{let a=Bv[e]??e;return t?a.replace(/\{(\w+)\}/g,(i,r)=>t[r]!==void 0?String(t[r]):`{${r}}`):a};function Aw({cfg:e}){let[t,n]=(0,me.useState)(e.appName),[a,i]=(0,me.useState)(void 0),[r,o]=(0,me.useState)(!0),[l,s]=(0,me.useState)(!0),[u,d]=(0,me.useState)(void 0),[c,p]=(0,me.useState)(null),[h,y]=(0,me.useState)(void 0),[x,C]=(0,me.useState)([]),[m,f]=(0,me.useState)([]),[g,b]=(0,me.useState)(null),[w,M]=(0,me.useState)(!1),[D,z]=(0,me.useState)(null),[q,j]=(0,me.useState)(0),[Z,F]=(0,me.useState)(""),[te,R]=(0,me.useState)(!1),[G,W]=(0,me.useState)(!1),[se,ae]=(0,me.useState)(null),[Q,L]=(0,me.useState)(null),[J,k]=(0,me.useState)(!0),[N,_]=(0,me.useState)(!1),ee=(0,me.useRef)(Date.now()),B=(0,me.useRef)(!1),H=(0,me.useRef)(null),ie=(0,me.useCallback)(async(Me,Fe)=>{let qt=new Headers(Fe?.headers||{});qt.set("Authorization",`Bearer ${e.token}`),qt.set("X-DSH-App-Id",e.appId),Fe?.body&&!qt.has("Content-Type")&&qt.set("Content-Type","application/json");let wn=await fetch(`${e.httpUrl}${Me}`,{...Fe,headers:qt}),Ee=await wn.json().catch(()=>({}));if(!wn.ok)throw new Error(Ee.error||`HTTP ${wn.status}`);return Ee},[e]);(0,me.useEffect)(()=>{if(!r)return;let Me=window.setInterval(()=>{j(Math.max(0,Math.floor((Date.now()-ee.current)/1e3)))},1e3);return()=>window.clearInterval(Me)},[r]),(0,me.useEffect)(()=>{let Me=!1,Fe,qt=async()=>{if(Me)return;let wn=r;try{let Ee=await ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/status`);if(Me)return;let vi=!!Ee.running;if(wn=vi,o(vi),vi&&s(!0),typeof Ee.appName=="string"&&Ee.appName&&n(Ee.appName),typeof Ee.initialPrompt=="string"&&Ee.initialPrompt&&i(Ee.initialPrompt),Ee.timeline!==void 0&&Ee.timeline!==null&&d(Ee.timeline),p(Ee.liveActivity??null),typeof Ee.lastAssistantText=="string"&&Ee.lastAssistantText.trim()&&y(Ee.lastAssistantText),Array.isArray(Ee.messages)){let Ua=Av(Ee.messages),Fa=Yv(Ua,vi,H.current);H.current=Fa.nextOptimistic,C(Fa.messages)}f(Array.isArray(Ee.pendingInput)?Ee.pendingInput:[]);let aa=Ee.pendingQuestion;aa&&typeof aa.key=="string"&&Array.isArray(aa.questions)&&aa.questions.length>0?b(Ua=>Ua?.key===aa.key?Ua:aa):b(null),typeof Ee.speechAvailable=="boolean"&&M(Ee.speechAvailable),z(typeof Ee.lastError=="string"?Ee.lastError:null)}catch{}Me||(Fe=window.setTimeout(()=>{qt()},wn?1200:3e3))};return qt(),()=>{Me=!0,Fe!==void 0&&window.clearTimeout(Fe)}},[ie,e.sessionId]);let re=(0,me.useMemo)(()=>!!(g&&Cw(g.questions)),[g]);(0,me.useEffect)(()=>{re?(N&&_(!1),B.current||(B.current=!0,window.dshBuildPanel?.expandForVisual({minWidth:860,minHeight:660}).catch(()=>{}))):B.current&&(B.current=!1,window.dshBuildPanel?.restoreFromVisual().catch(()=>{}))},[re,N]);let ge=(0,me.useCallback)(async Me=>{let Fe=await ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/visual?path=${encodeURIComponent(Me)}`);if(typeof Fe.html!="string")throw new Error("Empty HTML visual response");return Fe.html},[ie,e.sessionId]),I=(0,me.useCallback)(async Me=>{let Fe=await ie("/v1/app/iterate/stt",{method:"POST",body:JSON.stringify({audioBase64:Me})});return String(Fe.text??Fe.transcript??Fe.value?.text??"").trim()},[ie]),oe=(0,me.useMemo)(()=>g?{key:g.key,sessionId:e.sessionId,questions:g.questions,resolve:Me=>{ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({answers:Me.answers,callId:g.callId})}).then(()=>{b(null),o(!0),s(!0)}).catch(Fe=>{ae({kind:"error",text:Fe instanceof Error?Fe.message:String(Fe)})})},reject:()=>{ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({cancel:!0,callId:g.callId})}).catch(()=>{}),b(null)}}:null,[g,ie,e.sessionId]),$=(0,me.useCallback)(async()=>(await ie("/v1/agent/model-catalog")).catalog??{default:null,routableProviders:[],groups:[],failures:[]},[ie]),at=(0,me.useCallback)(async Me=>{await ie(`/v1/agent/sessions/${encodeURIComponent(e.sessionId)}/select-model`,{method:"POST",body:JSON.stringify(Me)})},[ie,e.sessionId]),V=async()=>{let Me=Z.trim();if(!(!Me||te)){R(!0),ae(null);try{await ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/steer`,{method:"POST",body:JSON.stringify({text:Me,mode:r?"steer":"queue"})});let Fe=`bp-opt-${Date.now()}`;C(qt=>{let wn=qt.length+1;return H.current={id:Fe,text:Me,minCount:wn},[...qt,{id:Fe,role:"user",text:Me,createdAt:Date.now()}]}),F(""),ee.current=Date.now(),j(0),o(!0),s(!0),ae({kind:"status",text:kr("studioSteerSent")})}catch(Fe){ae({kind:"error",text:Fe instanceof Error?Fe.message:String(Fe)})}finally{R(!1)}}},S=async()=>{if(!G){W(!0);try{await ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/cancel`,{method:"POST",body:"{}"}),o(!1)}catch{}finally{W(!1)}}},O=()=>{let Me=!J;k(Me),window.dshBuildPanel?.setAlwaysOnTop(Me).catch(()=>{})},Y=()=>{let Me=!N;_(Me),window.dshBuildPanel?.setCollapsed(Me).catch(()=>{})},ne=()=>{window.dshBuildPanel?.openAppCenter({view:"create",sessionId:e.sessionId}).catch(()=>{})},we=!!oe||m.includes("question"),We=m.includes("approval")||m.includes("other"),Tt=!r&&!we&&!We&&l&&!D,na=We?(0,Ce.jsxs)("div",{className:"dsh-bp-attention-card",role:"alert",children:[(0,Ce.jsx)("span",{children:"\u6784\u5EFA\u52A9\u624B\u9700\u8981\u64CD\u4F5C\u6743\u9650\u786E\u8BA4"}),(0,Ce.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",onClick:ne,children:(0,Ce.jsx)("span",{children:"\u524D\u5F80 APP \u4E2D\u5FC3\u5904\u7406"})})]}):void 0,mi=oe?(0,Ce.jsx)(Kv,{t:kr,ask:oe,appId:e.appId,speechAvailable:w,loadVisualOverride:ge,transcribeAudioOverride:I,onSubmitted:()=>{o(!0),s(!0)}}):void 0,Fs=We?"\u5F85\u5BA1\u6279":we?"\u5F85\u786E\u8BA4":D?"\u5931\u8D25":r?"\u6784\u5EFA\u4E2D":Tt?"\u5DF2\u5B8C\u6210":"\u5C31\u7EEA";return(0,Ce.jsxs)("div",{className:"dsh-app-center-page dsh-bp-root",children:[(0,Ce.jsx)("style",{children:Ew+`
`+Xv}),(0,Ce.jsxs)("header",{className:"dsh-bp-header","data-dsh-drag":"",children:[(0,Ce.jsxs)("div",{className:"dsh-bp-title-group",children:[r&&!we&&!We?(0,Ce.jsx)(wr,{size:12}):(0,Ce.jsx)("span",{className:"dsh-app-center-dot","data-state":we||We?"warn":D?"error":Tt?"done":"idle"}),(0,Ce.jsx)("span",{className:"dsh-bp-title",title:t,children:t}),(0,Ce.jsx)("span",{className:"dsh-app-center-pill",children:Fs})]}),(0,Ce.jsxs)("div",{className:"dsh-bp-actions","data-dsh-no-drag":"",children:[(0,Ce.jsx)("button",{type:"button",className:"dsh-bp-icon-btn","data-active":J?"true":void 0,title:J?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876","aria-label":J?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876",onClick:O,children:(0,Ce.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:J?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Ce.jsx)("path",{d:"M5.5 2.25h5l-.65 3.6 1.9 1.9v1.25h-7.5V7.75l1.9-1.9-.65-3.6z"}),(0,Ce.jsx)("path",{d:"M8 9v4.75",fill:"none"})]})}),(0,Ce.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:N?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761","aria-label":N?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761",onClick:Y,children:(0,Ce.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:N?(0,Ce.jsx)("path",{d:"M4 6l4 4 4-4"}):(0,Ce.jsx)("path",{d:"M4 10l4-4 4 4"})})}),(0,Ce.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00","aria-label":"\u5728 APP \u4E2D\u5FC3\u6253\u5F00",onClick:ne,children:(0,Ce.jsx)(Lv,{size:13})})]})]}),N?(0,Ce.jsxs)("div",{className:"dsh-bp-mini",children:[(0,Ce.jsx)("span",{className:"dsh-bp-mini-text",children:h?.split(`
`)[0]||c?.detail||"\u6B63\u5728\u4FEE\u6539\u5E94\u7528\u2026"}),(0,Ce.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:Y,children:"\u5C55\u5F00"})]}):(0,Ce.jsx)("div",{className:"dsh-bp-body",children:(0,Ce.jsx)(Qv,{t:kr,sessionId:e.sessionId,appId:e.appId,appName:t,initialPrompt:a,isRunning:r,isCompleted:Tt,elapsedSec:q,lastError:D,notice:se,messages:x,lastAssistantText:h,fallbackNarrative:kr(Tt?"studioNarrativeDone":r?"studioNarrativeWorking":"studioNarrativeIdle"),liveActivity:c,fallbackTimeline:u,approvalNode:na,askNode:mi,compactMode:!0,steerText:Z,sendingSteer:te,stopping:G,speechAvailable:w,transcribeAudioOverride:I,onSteerChange:F,onSendSteer:()=>void V(),onStop:()=>void S(),selectedModel:Q,onModelChange:L,loadCatalogOverride:$,selectModelOverride:at})})]})}var Wv=document.getElementById("root"),Jv=window.__DSH_BUILD_PANEL_CONFIG__;Wv&&Jv&&(0,$v.createRoot)(Wv).render((0,Ce.jsx)(Aw,{cfg:Jv}));})();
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

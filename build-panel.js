(()=>{var M0=Object.create;var Vp=Object.defineProperty;var D0=Object.getOwnPropertyDescriptor;var z0=Object.getOwnPropertyNames;var B0=Object.getPrototypeOf,R0=Object.prototype.hasOwnProperty;var Bn=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var O0=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of z0(t))!R0.call(e,i)&&i!==n&&Vp(e,i,{get:()=>t[i],enumerable:!(a=D0(t,i))||a.enumerable});return e};var ge=(e,t,n)=>(n=e!=null?M0(B0(e)):{},O0(t||!e||!e.__esModule?Vp(n,"default",{value:e,enumerable:!0}):n,e));var th=Bn(pe=>{"use strict";var ru=Symbol.for("react.transitional.element"),_0=Symbol.for("react.portal"),L0=Symbol.for("react.fragment"),H0=Symbol.for("react.strict_mode"),U0=Symbol.for("react.profiler"),F0=Symbol.for("react.consumer"),j0=Symbol.for("react.context"),I0=Symbol.for("react.forward_ref"),V0=Symbol.for("react.suspense"),q0=Symbol.for("react.memo"),Qp=Symbol.for("react.lazy"),P0=Symbol.for("react.activity"),G0=Symbol.for("react.view_transition"),qp=Symbol.iterator;function Y0(e){return e===null||typeof e!="object"?null:(e=qp&&e[qp]||e["@@iterator"],typeof e=="function"?e:null)}var Xp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Zp=Object.assign,Kp={};function Mi(e,t,n){this.props=e,this.context=t,this.refs=Kp,this.updater=n||Xp}Mi.prototype.isReactComponent={};Mi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Mi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Wp(){}Wp.prototype=Mi.prototype;function ou(e,t,n){this.props=e,this.context=t,this.refs=Kp,this.updater=n||Xp}var lu=ou.prototype=new Wp;lu.constructor=ou;Zp(lu,Mi.prototype);lu.isPureReactComponent=!0;var Pp=Array.isArray;function iu(){}var Qe={H:null,A:null,T:null,S:null},Jp=Object.prototype.hasOwnProperty;function su(e,t,n){var a=n.ref;return{$$typeof:ru,type:e,key:t,ref:a!==void 0?a:null,props:n}}function Q0(e,t){return su(e.type,t,e.props)}function uu(e){return typeof e=="object"&&e!==null&&e.$$typeof===ru}function X0(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Gp=/\/+/g;function au(e,t){return typeof e=="object"&&e!==null&&e.key!=null?X0(""+e.key):t.toString(36)}function Z0(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(iu,iu):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Ti(e,t,n,a,i){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(r){case"bigint":case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case ru:case _0:o=!0;break;case Qp:return o=e._init,Ti(o(e._payload),t,n,a,i)}}if(o)return i=i(e),o=a===""?"."+au(e,0):a,Pp(i)?(n="",o!=null&&(n=o.replace(Gp,"$&/")+"/"),Ti(i,t,n,"",function(d){return d})):i!=null&&(uu(i)&&(i=Q0(i,n+(i.key==null||e&&e.key===i.key?"":(""+i.key).replace(Gp,"$&/")+"/")+o)),t.push(i)),1;o=0;var l=a===""?".":a+":";if(Pp(e))for(var s=0;s<e.length;s++)a=e[s],r=l+au(a,s),o+=Ti(a,t,n,r,i);else if(s=Y0(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,r=l+au(a,s++),o+=Ti(a,t,n,r,i);else if(r==="object"){if(typeof e.then=="function")return Ti(Z0(e),t,n,a,i);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return o}function Zo(e,t,n){if(e==null)return e;var a=[],i=0;return Ti(e,a,"","",function(r){return t.call(n,r,i++)}),a}function K0(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Yp=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function $p(e){var t=Qe.T,n={};n.types=t!==null?t.types:null,Qe.T=n;try{var a=e(),i=Qe.S;i!==null&&i(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(iu,Yp)}catch(r){Yp(r)}finally{t!==null&&n.types!==null&&(t.types=n.types),Qe.T=t}}function eh(e){var t=Qe.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else $p(eh.bind(null,e))}var W0={map:Zo,forEach:function(e,t,n){Zo(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Zo(e,function(){t++}),t},toArray:function(e){return Zo(e,function(t){return t})||[]},only:function(e){if(!uu(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};pe.Activity=P0;pe.Children=W0;pe.Component=Mi;pe.Fragment=L0;pe.Profiler=U0;pe.PureComponent=ou;pe.StrictMode=H0;pe.Suspense=V0;pe.ViewTransition=G0;pe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Qe;pe.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Qe.H.useMemoCache(e)}};pe.addTransitionType=eh;pe.cache=function(e){return function(){return e.apply(null,arguments)}};pe.cacheSignal=function(){return null};pe.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Zp({},e.props),i=e.key;if(t!=null)for(r in t.key!==void 0&&(i=""+t.key),t)!Jp.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(a[r]=t[r]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];a.children=o}return su(e.type,i,a)};pe.createContext=function(e){return e={$$typeof:j0,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:F0,_context:e},e};pe.createElement=function(e,t,n){var a,i={},r=null;if(t!=null)for(a in t.key!==void 0&&(r=""+t.key),t)Jp.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(i[a]=t[a]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var l=Array(o),s=0;s<o;s++)l[s]=arguments[s+2];i.children=l}if(e&&e.defaultProps)for(a in o=e.defaultProps,o)i[a]===void 0&&(i[a]=o[a]);return su(e,r,i)};pe.createRef=function(){return{current:null}};pe.forwardRef=function(e){return{$$typeof:I0,render:e}};pe.isValidElement=uu;pe.lazy=function(e){return{$$typeof:Qp,_payload:{_status:-1,_result:e},_init:K0}};pe.memo=function(e,t){return{$$typeof:q0,type:e,compare:t===void 0?null:t}};pe.startTransition=$p;pe.unstable_useCacheRefresh=function(){return Qe.H.useCacheRefresh()};pe.use=function(e){return Qe.H.use(e)};pe.useActionState=function(e,t,n){return Qe.H.useActionState(e,t,n)};pe.useCallback=function(e,t){return Qe.H.useCallback(e,t)};pe.useContext=function(e){return Qe.H.useContext(e)};pe.useDebugValue=function(){};pe.useDeferredValue=function(e,t){return Qe.H.useDeferredValue(e,t)};pe.useEffect=function(e,t){return Qe.H.useEffect(e,t)};pe.useEffectEvent=function(e){return Qe.H.useEffectEvent(e)};pe.useId=function(){return Qe.H.useId()};pe.useImperativeHandle=function(e,t,n){return Qe.H.useImperativeHandle(e,t,n)};pe.useInsertionEffect=function(e,t){return Qe.H.useInsertionEffect(e,t)};pe.useLayoutEffect=function(e,t){return Qe.H.useLayoutEffect(e,t)};pe.useMemo=function(e,t){return Qe.H.useMemo(e,t)};pe.useOptimistic=function(e,t){return Qe.H.useOptimistic(e,t)};pe.useReducer=function(e,t,n){return Qe.H.useReducer(e,t,n)};pe.useRef=function(e){return Qe.H.useRef(e)};pe.useState=function(e){return Qe.H.useState(e)};pe.useSyncExternalStore=function(e,t,n){return Qe.H.useSyncExternalStore(e,t,n)};pe.useTransition=function(){return Qe.H.useTransition()};pe.version="19.3.1"});var lt=Bn((a5,nh)=>{"use strict";nh.exports=th()});var ph=Bn(Je=>{"use strict";function hu(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,i=e[a];if(0<Ko(i,t))e[a]=t,e[n]=i,n=a;else break e}}function Rn(e){return e.length===0?null:e[0]}function Jo(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,i=e.length,r=i>>>1;a<r;){var o=2*(a+1)-1,l=e[o],s=o+1,d=e[s];if(0>Ko(l,n))s<i&&0>Ko(d,l)?(e[a]=d,e[s]=n,a=s):(e[a]=l,e[o]=n,a=o);else if(s<i&&0>Ko(d,n))e[a]=d,e[s]=n,a=s;else break e}}return t}function Ko(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Je.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(ah=performance,Je.unstable_now=function(){return ah.now()}):(cu=Date,ih=cu.now(),Je.unstable_now=function(){return cu.now()-ih});var ah,cu,ih,Jn=[],fa=[],J0=1,cn=null,Mt=3,fu=!1,Or=!1,_r=!1,gu=!1,lh=typeof setTimeout=="function"?setTimeout:null,sh=typeof clearTimeout=="function"?clearTimeout:null,rh=typeof setImmediate<"u"?setImmediate:null;function Wo(e){for(var t=Rn(fa);t!==null;){if(t.callback===null)Jo(fa);else if(t.startTime<=e)Jo(fa),t.sortIndex=t.expirationTime,hu(Jn,t);else break;t=Rn(fa)}}function mu(e){if(_r=!1,Wo(e),!Or)if(Rn(Jn)!==null)Or=!0,zi||(zi=!0,Di());else{var t=Rn(fa);t!==null&&vu(mu,t.startTime-e)}}var zi=!1,Lr=-1,uh=5,ch=-1;function dh(){return gu?!0:!(Je.unstable_now()-ch<uh)}function du(){if(gu=!1,zi){var e=Je.unstable_now();ch=e;var t=!0;try{e:{Or=!1,_r&&(_r=!1,sh(Lr),Lr=-1),fu=!0;var n=Mt;try{t:{for(Wo(e),cn=Rn(Jn);cn!==null&&!(cn.expirationTime>e&&dh());){var a=cn.callback;if(typeof a=="function"){cn.callback=null,Mt=cn.priorityLevel;var i=a(cn.expirationTime<=e);if(e=Je.unstable_now(),typeof i=="function"){cn.callback=i,Wo(e),t=!0;break t}cn===Rn(Jn)&&Jo(Jn),Wo(e)}else Jo(Jn);cn=Rn(Jn)}if(cn!==null)t=!0;else{var r=Rn(fa);r!==null&&vu(mu,r.startTime-e),t=!1}}break e}finally{cn=null,Mt=n,fu=!1}t=void 0}}finally{t?Di():zi=!1}}}var Di;typeof rh=="function"?Di=function(){rh(du)}:typeof MessageChannel<"u"?(pu=new MessageChannel,oh=pu.port2,pu.port1.onmessage=du,Di=function(){oh.postMessage(null)}):Di=function(){lh(du,0)};var pu,oh;function vu(e,t){Lr=lh(function(){e(Je.unstable_now())},t)}Je.unstable_IdlePriority=5;Je.unstable_ImmediatePriority=1;Je.unstable_LowPriority=4;Je.unstable_NormalPriority=3;Je.unstable_Profiling=null;Je.unstable_UserBlockingPriority=2;Je.unstable_cancelCallback=function(e){e.callback=null};Je.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):uh=0<e?Math.floor(1e3/e):5};Je.unstable_getCurrentPriorityLevel=function(){return Mt};Je.unstable_next=function(e){switch(Mt){case 1:case 2:case 3:var t=3;break;default:t=Mt}var n=Mt;Mt=t;try{return e()}finally{Mt=n}};Je.unstable_requestPaint=function(){gu=!0};Je.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Mt;Mt=e;try{return t()}finally{Mt=n}};Je.unstable_scheduleCallback=function(e,t,n){var a=Je.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=n+i,e={id:J0++,callback:t,priorityLevel:e,startTime:n,expirationTime:i,sortIndex:-1},n>a?(e.sortIndex=n,hu(fa,e),Rn(Jn)===null&&e===Rn(fa)&&(_r?(sh(Lr),Lr=-1):_r=!0,vu(mu,n-a))):(e.sortIndex=i,hu(Jn,e),Or||fu||(Or=!0,zi||(zi=!0,Di()))),e};Je.unstable_shouldYield=dh;Je.unstable_wrapCallback=function(e){var t=Mt;return function(){var n=Mt;Mt=t;try{return e.apply(this,arguments)}finally{Mt=n}}}});var fh=Bn((r5,hh)=>{"use strict";hh.exports=ph()});var vh=Bn(Dt=>{"use strict";var $0=lt();function mh(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ga(){}var Rt={d:{f:ga,r:function(){throw Error(mh(522))},D:ga,C:ga,L:ga,m:ga,X:ga,S:ga,M:ga},p:0,findDOMNode:null},eb=Symbol.for("react.portal"),tb=Symbol.for("react.recoverable"),gh=Symbol.for("react.optimistic_key");function nb(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:eb,key:a==null?null:a===gh?gh:""+a,children:e,containerInfo:t,implementation:n}}var Hr=$0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function $o(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Dt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Rt;Dt.browser=function(e){return{$$typeof:tb,_reason:e}};Dt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(mh(299));return nb(e,t,null,n)};Dt.flushSync=function(e){var t=Hr.T,n=Rt.p;try{if(Hr.T=null,Rt.p=2,e)return e()}finally{Hr.T=t,Rt.p=n,Rt.d.f()}};Dt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Rt.d.C(e,t))};Dt.prefetchDNS=function(e){typeof e=="string"&&Rt.d.D(e)};Dt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=$o(n,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Rt.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:i,fetchPriority:r}):n==="script"&&Rt.d.X(e,{crossOrigin:a,integrity:i,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Dt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=$o(t.as,t.crossOrigin);Rt.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Rt.d.M(e)};Dt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=$o(n,t.crossOrigin);Rt.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Dt.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=$o(t.as,t.crossOrigin);Rt.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Rt.d.m(e)};Dt.requestFormReset=function(e){Rt.d.r(e)};Dt.unstable_batchedUpdates=function(e,t){return e(t)};Dt.useFormState=function(e,t,n){return Hr.H.useFormState(e,t,n)};Dt.useFormStatus=function(){return Hr.H.useHostTransitionStatus()};Dt.version="19.3.1"});var yh=Bn((l5,xh)=>{"use strict";function bh(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bh)}catch(e){console.error(e)}}bh(),xh.exports=vh()});var l1=Bn(Os=>{"use strict";var ht=fh(),og=lt(),ab=yh();function z(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function lg(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ao(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function sg(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ug(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function wh(e){if(Ao(e)!==e)throw Error(z(188))}function ib(e){var t=e.alternate;if(!t){if(t=Ao(e),t===null)throw Error(z(188));return t!==e?null:e}for(var n=e,a=t;;){var i=n.return;if(i===null)break;var r=i.alternate;if(r===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===n)return wh(i),e;if(r===a)return wh(i),t;r=r.sibling}throw Error(z(188))}if(n.return!==a.return)n=i,a=r;else{for(var o=!1,l=i.child;l;){if(l===n){o=!0,n=i,a=r;break}if(l===a){o=!0,a=i,n=r;break}l=l.sibling}if(!o){for(l=r.child;l;){if(l===n){o=!0,n=r,a=i;break}if(l===a){o=!0,a=r,n=i;break}l=l.sibling}if(!o)throw Error(z(189))}}if(n.alternate!==a)throw Error(z(190))}if(n.tag!==3)throw Error(z(188));return n.stateNode.current===n?e:t}function cg(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=cg(e),t!==null)return t;e=e.sibling}return null}function Pt(e,t,n,a,i,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,i,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Pt(e.child,t,n,a,i,r))return!0;e=e.sibling}return!1}function gi(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function kh(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function dg(e){var t=[null,null],n=gi(e);return n===null||pg(t,e,n.child,{foundSelf:!1}),t}function pg(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&pg(e,t,n.child,a))return!0;n=n.sibling}return!1}function pt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(z(559))}}var Ui=null,Zu=null;function rb(e,t,n){return e===n?!0:e===t?(Ui=e,!0):!1}function ob(e,t,n){return e===n?(Zu=e,!1):e===t?(Zu!==null&&(Ui=e),!0):!1}function Sh(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Ku(e,t,n){for(var a=0,i=e;i;i=n(i))a++;i=0;for(var r=t;r;r=n(r))i++;for(;0<a-i;)e=n(e),a--;for(;0<i-a;)t=n(t),i--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var qe=Object.assign,lb=Symbol.for("react.element"),el=Symbol.for("react.transitional.element"),Pr=Symbol.for("react.portal"),Fi=Symbol.for("react.fragment"),hg=Symbol.for("react.strict_mode"),Wu=Symbol.for("react.profiler"),fg=Symbol.for("react.consumer"),Fn=Symbol.for("react.context"),od=Symbol.for("react.forward_ref"),Ju=Symbol.for("react.suspense"),$u=Symbol.for("react.suspense_list"),ld=Symbol.for("react.memo"),xa=Symbol.for("react.lazy");Symbol.for("react.scope");var ec=Symbol.for("react.activity"),sb=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var ub=Symbol.for("react.memo_cache_sentinel"),tc=Symbol.for("react.view_transition"),cb=Symbol.for("react.recoverable"),Ch=Symbol.iterator;function Ur(e){return e===null||typeof e!="object"?null:(e=Ch&&e[Ch]||e["@@iterator"],typeof e=="function"?e:null)}var db=Symbol.for("react.client.reference");function nc(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===db?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Fi:return"Fragment";case Wu:return"Profiler";case hg:return"StrictMode";case Ju:return"Suspense";case $u:return"SuspenseList";case ec:return"Activity";case tc:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Pr:return"Portal";case Fn:return e.displayName||"Context";case fg:return(e._context.displayName||"Context")+".Consumer";case od:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ld:return t=e.displayName||null,t!==null?t:nc(e.type)||"Memo";case xa:t=e._payload,e=e._init;try{return nc(e(t))}catch{}}return null}var Gr=Array.isArray,ue=og.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,De=ab.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ni={pending:!1,data:null,method:null,action:null},ac=[],ji=-1;function Yn(e){return{current:e}}function At(e){0>ji||(e.current=ac[ji],ac[ji]=null,ji--)}function Ke(e,t){ji++,ac[ji]=e.current,e.current=t}var qn=Yn(null),so=Yn(null),Ta=Yn(null),jl=Yn(null);function Il(e,t){switch(Ke(Ta,t),Ke(so,e),Ke(qn,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Ff(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Ff(t),e=Lv(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}At(qn),Ke(qn,e)}function or(){At(qn),At(so),At(Ta)}function ic(e){var t=e.memoizedState;t!==null&&(mr._currentValue=t.memoizedState,Ke(jl,e)),t=qn.current;var n=Lv(t,e.type);t!==n&&(Ke(so,e),Ke(qn,n))}function Vl(e){so.current===e&&(At(qn),At(so)),jl.current===e&&(At(jl),mr._currentValue=ni)}var bu,Ah;function va(e){if(bu===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);bu=t&&t[1]||"",Ah=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+bu+e+Ah}var xu=!1;function yu(e,t){if(!e||xu)return"";xu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var c=function(){throw Error()};if(Object.defineProperty(c.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(c,[])}catch(y){var p=y}Reflect.construct(e,[],c)}else{try{c.call()}catch(y){p=y}c=!1;try{var h=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),c=!0,new e}finally{c&&(h!==void 0?Object.defineProperty(e.prototype,"props",h):delete e.prototype.props)}}}else{try{throw Error()}catch(y){p=y}(c=e())&&typeof c.catch=="function"&&c.catch(function(){})}}catch(y){if(y&&p&&typeof y.stack=="string")return[y.stack,p.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=a.DetermineComponentFrameRoot(),o=r[0],l=r[1];if(o&&l){var s=o.split(`
`),d=l.split(`
`);for(i=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;i<d.length&&!d[i].includes("DetermineComponentFrameRoot");)i++;if(a===s.length||i===d.length)for(a=s.length-1,i=d.length-1;1<=a&&0<=i&&s[a]!==d[i];)i--;for(;1<=a&&0<=i;a--,i--)if(s[a]!==d[i]){if(a!==1||i!==1)do if(a--,i--,0>i||s[a]!==d[i]){var u=`
`+s[a].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=a&&0<=i);break}}}finally{xu=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?va(n):""}function pb(e,t){switch(e.tag){case 26:case 27:case 5:return va(e.type);case 16:return va("Lazy");case 13:return e.child!==t&&t!==null?va("Suspense Fallback"):va("Suspense");case 19:return va("SuspenseList");case 0:case 15:return yu(e.type,!1);case 11:return yu(e.type.render,!1);case 1:return yu(e.type,!0);case 31:return va("Activity");case 30:return va("ViewTransition");default:return""}}function Eh(e){try{var t="",n=null;do t+=pb(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var rc=Object.prototype.hasOwnProperty,sd=ht.unstable_scheduleCallback,wu=ht.unstable_cancelCallback,hb=ht.unstable_shouldYield,fb=ht.unstable_requestPaint,tn=ht.unstable_now,gb=ht.unstable_getCurrentPriorityLevel,gg=ht.unstable_ImmediatePriority,mg=ht.unstable_UserBlockingPriority,ql=ht.unstable_NormalPriority,mb=ht.unstable_LowPriority,vg=ht.unstable_IdlePriority,vb=ht.log,bb=ht.unstable_setDisableYieldValue,Eo=null,nn=null;function ka(e){if(typeof vb=="function"&&bb(e),nn&&typeof nn.setStrictMode=="function")try{nn.setStrictMode(Eo,e)}catch{}}var an=Math.clz32?Math.clz32:wb,xb=Math.log,yb=Math.LN2;function wb(e){return e>>>=0,e===0?32:31-(xb(e)/yb|0)|0}var tl=256,nl=262144,al=4194304;function Wa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function gs(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var i=0,r=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var l=a&134217727;return l!==0?(a=l&~r,a!==0?i=Wa(a):(o&=l,o!==0?i=Wa(o):n||(n=l&~e,n!==0&&(i=Wa(n))))):(l=a&~r,l!==0?i=Wa(l):o!==0?i=Wa(o):n||(n=a&~e,n!==0&&(i=Wa(n)))),i===0?0:t!==0&&t!==i&&(t&r)===0&&(r=i&-i,n=t&-t,r>=n||r===32&&(n&4194048)!==0)?t:i}function No(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function bg(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-an(n),i=1<<a;t|=e[a],n&=~i}return t}function kb(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xg(){var e=al;return al<<=1,(al&62914560)===0&&(al=4194304),e}function ku(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function To(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Sb(e,t,n,a,i,r){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,d=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-an(n),c=1<<u;l[u]=0,s[u]=-1;var p=d[u];if(p!==null)for(d[u]=null,u=0;u<p.length;u++){var h=p[u];h!==null&&(h.lane&=-536870913)}n&=~c}a!==0&&yg(e,a,0),r!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=r&~(o&~t))}function yg(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-an(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function wg(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-an(n),i=1<<a;i&t|e[a]&t&&(e[a]|=t),n&=~i}}function kg(e,t){var n=t&-t;return n=(n&42)!==0?1:ud(n),(n&(e.suspendedLanes|t))!==0?0:n}function ud(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function cd(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Sg(){var e=De.p;return e!==0?e:(e=window.event,e===void 0?32:i1(e.type))}function Nh(e,t){var n=De.p;try{return De.p=e,t()}finally{De.p=n}}var da=Math.random().toString(36).slice(2),St="__reactFiber$"+da,Gt="__reactProps$"+da,xr="__reactContainer$"+da,Th="__reactEvents$"+da,Cb="__reactListeners$"+da,Ab="__reactHandles$"+da,Mh="__reactResources$"+da,Mo="__reactMarker$"+da,Pl="__reactLoad$"+da;function ms(e){delete e[St],delete e[Gt],delete e[Cb],delete e[Ab]}function ei(e){var t;if(t=e[St])return t;for(var n=e.parentNode;n;){if(t=n[xr]||n[St]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Qf(e);e!==null;){if(n=e[St])return n;e=Qf(e)}return t}e=n,n=e.parentNode}return null}function yr(e){if(e=e[St]||e[xr]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Yr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(z(33))}function Ki(e){var t=e[Mh];return t||(t=e[Mh]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function yt(e){e[Mo]=!0}function Cg(e){e[Pl]=void 0}var Ag=new Set,Eg={};function mi(e,t){lr(e,t),lr(e+"Capture",t)}function lr(e,t){for(Eg[e]=t,e=0;e<t.length;e++)Ag.add(t[e])}var Eb=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Dh={},zh={};function Nb(e){return rc.call(zh,e)?!0:rc.call(Dh,e)?!1:Eb.test(e)?zh[e]=!0:(Dh[e]=!0,!1)}var Ae=!1;function Bh(){var e=Ae;return Ae=!1,e}function wl(e,t,n){if(Nb(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function il(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function $n(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function Wt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ng(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Tb(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,r=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(o){n=""+o,r.call(this,o)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(o){n=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function oc(e){if(!e._valueTracker){var t=Ng(e)?"checked":"value";e._valueTracker=Tb(e,t,""+e[t])}}function Tg(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Ng(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var Mb=/[\n"\\]/g;function gn(e){return e.replace(Mb,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function lc(e,t,n,a,i,r,o,l){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),t!=null?o==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Wt(t)):e.value!==""+Wt(t)&&(e.value=""+Wt(t)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),t!=null?o==="number"&&e.value==t?Su(e,Wt(e.value)):Su(e,Wt(t)):n!=null?Su(e,Wt(n)):a!=null&&e.removeAttribute("value"),i==null&&r!=null&&(e.defaultChecked=!!r),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+Wt(l):e.removeAttribute("name")}function Mg(e,t,n,a,i,r,o,l){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){oc(e);return}n=n!=null?""+Wt(n):"",t=t!=null?""+Wt(t):n,l||t===e.value||(e.value=t),e.defaultValue=t}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=l?e.checked:!!a,e.defaultChecked=!!a,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),oc(e)}function Su(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Wi(e,t,n,a){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&a&&(e[n].defaultSelected=!0)}else{for(n=""+Wt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Dg(e,t,n){if(t!=null&&(t=""+Wt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Wt(n):""}function zg(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(z(92));if(Gr(a)){if(1<a.length)throw Error(z(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=Wt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),oc(e)}function sr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Db=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Rh(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||Db.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Bg(e,t,n){if(t!=null&&typeof t!="object")throw Error(z(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Ae=!0);for(var i in t)a=t[i],t.hasOwnProperty(i)&&n[i]!==a&&(Rh(e,i,a),Ae=!0)}else for(var r in t)t.hasOwnProperty(r)&&Rh(e,r,t[r])}function dd(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var zb=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Bb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function kl(e){return Bb.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function jn(){}var sc=null;function pd(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ii=null,Ji=null;function Oh(e){var t=yr(e);if(t&&(e=t.stateNode)){var n=e[Gt]||null;e:switch(e=t.stateNode,t.type){case"input":if(lc(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+gn(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var i=a[Gt]||null;if(!i)throw Error(z(90));lc(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&Tg(a)}break e;case"textarea":Dg(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Wi(e,!!n.multiple,t,!1)}}}var Cu=!1;function Rg(e,t,n){if(Cu)return e(t,n);Cu=!0;try{var a=e(t);return a}finally{if(Cu=!1,(Ii!==null||Ji!==null)&&(Ds(),Ii&&(t=Ii,e=Ji,Ji=Ii=null,Oh(t),e)))for(t=0;t<e.length;t++)Oh(e[t])}}function uo(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Gt]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(z(231,t,typeof n));return n}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),uc=!1;if(ra)try{Bi={},Object.defineProperty(Bi,"passive",{get:function(){uc=!0}}),window.addEventListener("test",Bi,Bi),window.removeEventListener("test",Bi,Bi)}catch{uc=!1}var Bi,Sa=null,hd=null,Sl=null;function Og(){if(Sl)return Sl;var e,t=hd,n=t.length,a,i="value"in Sa?Sa.value:Sa.textContent,r=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(a=1;a<=o&&t[n-a]===i[r-a];a++);return Sl=i.slice(e,1<a?1-a:void 0)}function Cl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function rl(){return!0}function _h(){return!1}function Ht(e){function t(n,a,i,r,o){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=r,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(r):r[l]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?rl:_h,this.isPropagationStopped=_h,this}return qe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=rl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=rl)},persist:function(){},isPersistent:rl}),t}var qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vs=Ht(qa),Do=qe({},qa,{view:0,detail:0}),Rb=Ht(Do),Au,Eu,Fr,bs=qe({},Do,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fd,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Fr&&(Fr&&e.type==="mousemove"?(Au=e.screenX-Fr.screenX,Eu=e.screenY-Fr.screenY):Eu=Au=0,Fr=e),Au)},movementY:function(e){return"movementY"in e?e.movementY:Eu}}),Lh=Ht(bs),Ob=qe({},bs,{dataTransfer:0}),_b=Ht(Ob),Lb=qe({},Do,{relatedTarget:0}),Nu=Ht(Lb),Hb=qe({},qa,{animationName:0,elapsedTime:0,pseudoElement:0}),Ub=Ht(Hb),Fb=qe({},qa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),jb=Ht(Fb),Ib=qe({},qa,{data:0}),Hh=Ht(Ib),Vb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},qb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Pb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Gb(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Pb[e])?!!t[e]:!1}function fd(){return Gb}var Yb=qe({},Do,{key:function(e){if(e.key){var t=Vb[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Cl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?qb[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fd,charCode:function(e){return e.type==="keypress"?Cl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Cl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Qb=Ht(Yb),Xb=qe({},bs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Uh=Ht(Xb),Zb=qe({},qa,{submitter:0}),Kb=Ht(Zb),Wb=qe({},Do,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fd}),Jb=Ht(Wb),$b=qe({},qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),ex=Ht($b),tx=qe({},bs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),nx=Ht(tx),ax=qe({},qa,{newState:0,oldState:0,source:0}),ix=Ht(ax),rx=[9,13,27,32],gd=ra&&"CompositionEvent"in window,Zr=null;ra&&"documentMode"in document&&(Zr=document.documentMode);var ox=ra&&"TextEvent"in window&&!Zr,_g=ra&&(!gd||Zr&&8<Zr&&11>=Zr),Fh=" ",jh=!1;function Lg(e,t){switch(e){case"keyup":return rx.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Vi=!1;function lx(e,t){switch(e){case"compositionend":return Hg(t);case"keypress":return t.which!==32?null:(jh=!0,Fh);case"textInput":return e=t.data,e===Fh&&jh?null:e;default:return null}}function sx(e,t){if(Vi)return e==="compositionend"||!gd&&Lg(e,t)?(e=Og(),Sl=hd=Sa=null,Vi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return _g&&t.locale!=="ko"?null:t.data;default:return null}}var ux={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ih(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!ux[e.type]:t==="textarea"}function Ug(e,t,n,a){Ii?Ji?Ji.push(a):Ji=[a]:Ii=a,t=ps(t,"onChange"),0<t.length&&(n=new vs("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Kr=null,co=null;function cx(e){Rv(e,0)}function xs(e){var t=Yr(e);if(Tg(t))return e}function Vh(e,t){if(e==="change")return t}var Fg=!1;ra&&(ra?(ll="oninput"in document,ll||(Tu=document.createElement("div"),Tu.setAttribute("oninput","return;"),ll=typeof Tu.oninput=="function"),ol=ll):ol=!1,Fg=ol&&(!document.documentMode||9<document.documentMode));var ol,ll,Tu;function qh(){Kr&&(Kr.detachEvent("onpropertychange",jg),co=Kr=null)}function jg(e){if(e.propertyName==="value"&&xs(co)){var t=[];Ug(t,co,e,pd(e)),Rg(cx,t)}}function dx(e,t,n){e==="focusin"?(qh(),Kr=t,co=n,Kr.attachEvent("onpropertychange",jg)):e==="focusout"&&qh()}function px(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return xs(co)}function hx(e,t){if(e==="click")return xs(t)}function fx(e,t){if(e==="input"||e==="change")return xs(t)}function gx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var on=typeof Object.is=="function"?Object.is:gx;function po(e,t){if(on(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!rc.call(t,i)||!on(e[i],t[i]))return!1}return!0}function cc(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ph(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Gh(e,t){var n=Ph(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ph(n)}}function Ig(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ig(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Vg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=cc(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=cc(e.document)}return t}function md(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var mx=ra&&"documentMode"in document&&11>=document.documentMode,qi=null,dc=null,Wr=null,pc=!1;function Yh(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;pc||qi==null||qi!==cc(a)||(a=qi,"selectionStart"in a&&md(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Wr&&po(Wr,a)||(Wr=a,a=ps(dc,"onSelect"),0<a.length&&(t=new vs("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=qi)))}function Za(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Pi={animationend:Za("Animation","AnimationEnd"),animationiteration:Za("Animation","AnimationIteration"),animationstart:Za("Animation","AnimationStart"),transitionrun:Za("Transition","TransitionRun"),transitionstart:Za("Transition","TransitionStart"),transitioncancel:Za("Transition","TransitionCancel"),transitionend:Za("Transition","TransitionEnd")},Mu={},qg={};ra&&(qg=document.createElement("div").style,"AnimationEvent"in window||(delete Pi.animationend.animation,delete Pi.animationiteration.animation,delete Pi.animationstart.animation),"TransitionEvent"in window||delete Pi.transitionend.transition);function vi(e){if(Mu[e])return Mu[e];if(!Pi[e])return e;var t=Pi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in qg)return Mu[e]=t[n];return e}var Pg=vi("animationend"),Gg=vi("animationiteration"),Yg=vi("animationstart"),vx=vi("transitionrun"),bx=vi("transitionstart"),xx=vi("transitioncancel"),Qg=vi("transitionend"),Xg=new Map,hc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");hc.push("scrollEnd");function Nn(e,t){Xg.set(e,t),mi(t,[e])}var yx=0;function oa(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=En.identifierPrefix;var n=yx++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Qh(e){if(e==null||typeof e=="string")return e;var t=null,n=rr;if(n!==null)for(var a=0;a<n.length;a++){var i=e[n[a]];if(i!=null){if(i==="none")return"none";t=t==null?i:t+(" "+i)}}return t??e.default}function pa(e,t){return e=Qh(e),t=Qh(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Gl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},pn=[],Gi=0,vd=0;function ys(){for(var e=Gi,t=vd=Gi=0;t<e;){var n=pn[t];pn[t++]=null;var a=pn[t];pn[t++]=null;var i=pn[t];pn[t++]=null;var r=pn[t];if(pn[t++]=null,a!==null&&i!==null){var o=a.pending;o===null?i.next=i:(i.next=o.next,o.next=i),a.pending=i}r!==0&&Zg(n,i,r)}}function ws(e,t,n,a){pn[Gi++]=e,pn[Gi++]=t,pn[Gi++]=n,pn[Gi++]=a,vd|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function bd(e,t,n,a){return ws(e,t,n,a),Yl(e)}function bi(e,t){return ws(e,null,null,t),Yl(e)}function Zg(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var i=!1,r=e.return;r!==null;)r.childLanes|=n,a=r.alternate,a!==null&&(a.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(i=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,i&&t!==null&&(i=31-an(n),e=r.hiddenUpdates,a=e[i],a===null?e[i]=[t]:a.push(t),t.lane=n|536870912),r):null}function Yl(e){if(50<lo)throw lo=0,Ol=null,Error(z(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Yi={};function wx(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vt(e,t,n,a){return new wx(e,t,n,a)}function xd(e){return e=e.prototype,!(!e||!e.isReactComponent)}function aa(e,t){var n=e.alternate;return n===null?(n=Vt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Kg(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Al(e,t,n,a,i,r){var o=0;if(a=e,typeof a=="function")xd(a)&&(o=1);else if(typeof a=="string")o=Qy(e,n,qn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case ec:return e=Vt(31,n,t,i),e.elementType=ec,e.lanes=r,e;case Fi:return ai(n.children,i,r,t);case hg:o=8,i|=24;break;case Wu:return e=Vt(12,n,t,i|2),e.elementType=Wu,e.lanes=r,e;case Ju:return e=Vt(13,n,t,i),e.elementType=Ju,e.lanes=r,e;case $u:return e=Vt(19,n,t,i),e.elementType=$u,e.lanes=r,e;case sb:case tc:return e=i|32,e=Vt(30,n,t,e),e.elementType=tc,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Fn:o=10;break e;case fg:o=9;break e;case od:o=11;break e;case ld:o=14;break e;case xa:o=16,a=null;break e}o=29,n=Error(z(130,e===null?"null":typeof e,"")),a=null}return t=Vt(o,n,t,i),t.elementType=e,t.type=a,t.lanes=r,t}function ai(e,t,n,a){return e=Vt(7,e,a,t),e.lanes=n,e}function Du(e,t,n){return e=Vt(6,e,null,t),e.lanes=n,e}function Wg(e){var t=Vt(18,null,null,0);return t.stateNode=e,t}function zu(e,t,n){return t=Vt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Xh=new WeakMap;function mn(e,t){if(typeof e=="object"&&e!==null){var n=Xh.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Eh(t)},Xh.set(e,t),t)}return{value:e,source:t,stack:Eh(t)}}var Qi=[],Xi=0,Ql=null,ho=0,hn=[],fn=0,Ua=null,In=1,Vn="";function ta(e,t){Qi[Xi++]=ho,Qi[Xi++]=Ql,Ql=e,ho=t}function Jg(e,t,n){hn[fn++]=In,hn[fn++]=Vn,hn[fn++]=Ua,Ua=e;var a=In;e=Vn;var i=32-an(a)-1;a&=~(1<<i),n+=1;var r=32-an(t)+i;if(30<r){var o=i-i%5;r=(a&(1<<o)-1).toString(32),a>>=o,i-=o,In=1<<32-an(t)+i|n<<i|a,Vn=r+e}else In=1<<r|n<<i|a,Vn=e}function ks(e){e.return!==null&&(ta(e,1),Jg(e,1,0))}function yd(e){for(;e===Ql;)Ql=Qi[--Xi],Qi[Xi]=null,ho=Qi[--Xi],Qi[Xi]=null;for(;e===Ua;)Ua=hn[--fn],hn[fn]=null,Vn=hn[--fn],hn[fn]=null,In=hn[--fn],hn[fn]=null}function $g(e,t){hn[fn++]=In,hn[fn++]=Vn,hn[fn++]=Ua,In=t.id,Vn=t.overflow,Ua=e}var wt=null,Ze=null,ve=!1,Ma=null,vn=!1,fc=Error(z(519));function Fa(e){var t=Error(z(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw fo(mn(t,e)),fc}function Zh(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[St]=e,t[Gt]=a,n){case"dialog":ye("cancel",t),ye("close",t);break;case"iframe":case"object":case"embed":ye("load",t);break;case"video":case"audio":for(n=0;n<bo.length;n++)ye(bo[n],t);break;case"source":ye("error",t);break;case"img":case"image":case"link":ye("error",t),ye("load",t);break;case"details":ye("toggle",t);break;case"input":ye("invalid",t),Mg(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":ye("invalid",t);break;case"textarea":ye("invalid",t),zg(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||_v(t.textContent,n)?(a.popover!=null&&(ye("beforetoggle",t),ye("toggle",t)),a.onScroll!=null&&ye("scroll",t),a.onScrollEnd!=null&&ye("scrollend",t),a.onClick!=null&&(t.onclick=jn),t=!0):t=!1,t||Fa(e,!0)}function Xl(e){for(wt=e.return;wt;)switch(wt.tag){case 5:case 31:case 13:vn=!1;return;case 27:case 3:vn=!0;return;default:wt=wt.return}}function Ri(e){if(e!==wt)return!1;if(!ve)return Xl(e),ve=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Jc(e.type,e.memoizedProps)),n=!n),n&&Ze&&Fa(e),Xl(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));Ze=Yf(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));Ze=Yf(e)}else t===27?(t=Ze,Pa(e.type)?(e=nd,nd=null,Ze=e):Ze=t):Ze=wt?bn(e.stateNode.nextSibling):null;return!0}function li(){Ze=wt=null,ve=!1}function Bu(){var e=Ma;return e!==null&&(jt===null?jt=e:jt.push.apply(jt,e),Ma=null),e}function fo(e){Ma===null?Ma=[e]:Ma.push(e)}var gc=Yn(null),xi=null,na=null;function Ca(e,t,n){Ke(gc,t._currentValue),t._currentValue=n}function ia(e){e._currentValue=gc.current,At(gc)}function El(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function mc(e,t,n,a){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var r=i.dependencies;if(r!==null){var o=i.child;r=r.firstContext;e:for(;r!==null;){var l=r;r=i;for(var s=0;s<t.length;s++)if(l.context===t[s]){r.lanes|=n,l=r.alternate,l!==null&&(l.lanes|=n),El(r.return,n,e),a||(o=null);break e}r=l.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(z(341));o.lanes|=n,r=o.alternate,r!==null&&(r.lanes|=n),El(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),El(i.return,n,e),o=i.child,o=o!==null?o.sibling:null):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function si(e,t,n,a){e=null;for(var i=t,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(z(387));if(o=o.memoizedProps,o!==null){var l=i.type;on(i.pendingProps.value,o.value)||(e!==null?e.push(l):e=[l])}}else if(i===jl.current){if(o=i.alternate,o===null)throw Error(z(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(mr):e=[mr])}i=i.return}return e!==null&&mc(t,e,n,a),t.flags|=262144,e!==null}function Zl(e){for(e=e.firstContext;e!==null;){if(!on(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ui(e){xi=e,na=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ct(e){return em(xi,e)}function sl(e,t){return xi===null&&ui(e),em(e,t)}function em(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},na===null){if(e===null)throw Error(z(308));na=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else na=na.next=t;return n}var kx=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Sx=ht.unstable_scheduleCallback,Cx=ht.unstable_NormalPriority,ut={$$typeof:Fn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function wd(){return{controller:new kx,data:new Map,refCount:0}}function zo(e){e.refCount--,e.refCount===0&&Sx(Cx,function(){e.controller.abort()})}function Kh(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var Qr=null;function Ax(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Jr=null,vc=0,ci=0,$i=null;function Ex(e,t){if(Jr===null){var n=Jr=[];vc=0,ci=Zd(),$i={status:"pending",value:void 0,then:function(a){n.push(a)}}}return vc++,t.then(Wh,Wh),t}function Wh(){if(--vc===0&&(Qr=null,Jr!==null)){$i!==null&&($i.status="fulfilled");var e=Jr;Jr=null,ci=0,$i=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Nx(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var i=0;i<n.length;i++)(0,n[i])(t)},function(i){for(a.status="rejected",a.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var Jh=ue.S;ue.S=function(e,t){if(bv=tn(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Ex(e,t),Qr!==null)for(var n=hr;n!==null;)Kh(n,Qr),n=n.next;if(n=e.types,n!==null){for(var a=hr;a!==null;)Kh(a,n),a=a.next;if(ci!==0){a=Qr,a===null&&(a=Qr=[]);for(var i=0;i<n.length;i++){var r=n[i];a.indexOf(r)===-1&&a.push(r)}}}Jh!==null&&Jh(e,t)};var ii=Yn(null);function kd(){var e=ii.current;return e!==null?e:Ve.pooledCache}function Nl(e,t){t===null?Ke(ii,ii.current):Ke(ii,t.pool)}function tm(){var e=kd();return e===null?null:{parent:ut._currentValue,pool:e}}var wr=Error(z(460)),Sd=Error(z(474)),Ss=Error(z(542)),Kl={then:function(){}};function $h(e){return e=e.status,e==="fulfilled"||e==="rejected"}function nm(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(jn,jn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,tf(e),e===void 0&&!("reason"in t)?Error(z(600)):e;default:if(typeof t.status=="string")t.then(jn,jn);else{if(e=Ve,e!==null&&100<e.shellSuspendCounter)throw Error(z(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=a}},function(a){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,tf(e),e}throw ri=t,wr}}function Ja(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(ri=n,wr):n}}var ri=null;function ef(){if(ri===null)throw Error(z(459));var e=ri;return ri=null,e}function tf(e){if(e===wr||e===Ss)throw Error(z(483))}var er=null,go=0;function ul(e){var t=go;return go+=1,er===null&&(er=[]),nm(er,e,t)}function ma(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function cl(e,t){throw t.$$typeof===lb?Error(z(525)):(e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function am(e){function t(f,m){if(e){var g=f.deletions;g===null?(f.deletions=[m],f.flags|=16):g.push(m)}}function n(f,m){if(!e)return null;for(;m!==null;)t(f,m),m=m.sibling;return null}function a(f){for(var m=new Map;f!==null;)f.key===null?m.set(f.index,f):m.set(f.key,f),f=f.sibling;return m}function i(f,m){return f=aa(f,m),f.index=0,f.sibling=null,f}function r(f,m,g){return f.index=g,e?(g=f.alternate,g!==null?(g=g.index,g<m?(f.flags|=2,m):g):(f.flags|=134217730,m)):(f.flags|=1048576,m)}function o(f){return e&&f.alternate===null&&(f.flags|=134217730),f}function l(f,m,g,v){return m===null||m.tag!==6?(m=Du(g,f.mode,v),m.return=f,m):(m=i(m,g),m.return=f,m)}function s(f,m,g,v){var k=g.type;return k===Fi?(f=u(f,m,g.props.children,v,g.key),ma(f,g),f):m!==null&&(m.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===xa&&Ja(k)===m.type)?(m=i(m,g.props),ma(m,g),m.return=f,m):(m=Al(g.type,g.key,g.props,null,f.mode,v),ma(m,g),m.return=f,m)}function d(f,m,g,v){return m===null||m.tag!==4||m.stateNode.containerInfo!==g.containerInfo||m.stateNode.implementation!==g.implementation?(m=zu(g,f.mode,v),m.return=f,m):(m=i(m,g.children||[]),m.return=f,m)}function u(f,m,g,v,k){return m===null||m.tag!==7?(m=ai(g,f.mode,v,k),m.return=f,m):(m=i(m,g),m.return=f,m)}function c(f,m,g){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Du(""+m,f.mode,g),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case el:return g=Al(m.type,m.key,m.props,null,f.mode,g),ma(g,m),g.return=f,g;case Pr:return m=zu(m,f.mode,g),m.return=f,m;case xa:return m=Ja(m),c(f,m,g)}if(Gr(m)||Ur(m))return m=ai(m,f.mode,g,null),m.return=f,m;if(typeof m.then=="function")return c(f,ul(m),g);if(m.$$typeof===Fn)return c(f,sl(f,m),g);cl(f,m)}return null}function p(f,m,g,v){var k=m!==null?m.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return k!==null?null:l(f,m,""+g,v);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case el:return g.key===k?s(f,m,g,v):null;case Pr:return g.key===k?d(f,m,g,v):null;case xa:return g=Ja(g),p(f,m,g,v)}if(Gr(g)||Ur(g))return k!==null?null:u(f,m,g,v,null);if(typeof g.then=="function")return p(f,m,ul(g),v);if(g.$$typeof===Fn)return p(f,m,sl(f,g),v);cl(f,g)}return null}function h(f,m,g,v,k){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return f=f.get(g)||null,l(m,f,""+v,k);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case el:return f=f.get(v.key===null?g:v.key)||null,s(m,f,v,k);case Pr:return f=f.get(v.key===null?g:v.key)||null,d(m,f,v,k);case xa:return v=Ja(v),h(f,m,g,v,k)}if(Gr(v)||Ur(v))return f=f.get(g)||null,u(m,f,v,k,null);if(typeof v.then=="function")return h(f,m,g,ul(v),k);if(v.$$typeof===Fn)return h(f,m,g,sl(m,v),k);cl(m,v)}return null}function y(f,m,g,v){for(var k=null,N=null,A=m,T=m=0,j=null;A!==null&&T<g.length;T++){A.index>T?(j=A,A=null):j=A.sibling;var F=p(f,A,g[T],v);if(F===null){A===null&&(A=j);break}e&&A&&F.alternate===null&&t(f,A),m=r(F,m,T),N===null?k=F:N.sibling=F,N=F,A=j}if(T===g.length)return n(f,A),ve&&ta(f,T),k;if(A===null){for(;T<g.length;T++)A=c(f,g[T],v),A!==null&&(m=r(A,m,T),N===null?k=A:N.sibling=A,N=A);return ve&&ta(f,T),k}for(A=a(A);T<g.length;T++)j=h(A,f,T,g[T],v),j!==null&&(e&&(F=j.alternate,F!==null&&A.delete(F.key===null?T:F.key)),m=r(j,m,T),N===null?k=j:N.sibling=j,N=j);return e&&A.forEach(function(X){return t(f,X)}),ve&&ta(f,T),k}function x(f,m,g,v){if(g==null)throw Error(z(151));for(var k=null,N=null,A=m,T=m=0,j=null,F=g.next();A!==null&&!F.done;T++,F=g.next()){A.index>T?(j=A,A=null):j=A.sibling;var X=p(f,A,F.value,v);if(X===null){A===null&&(A=j);break}e&&A&&X.alternate===null&&t(f,A),m=r(X,m,T),N===null?k=X:N.sibling=X,N=X,A=j}if(F.done)return n(f,A),ve&&ta(f,T),k;if(A===null){for(;!F.done;T++,F=g.next())F=c(f,F.value,v),F!==null&&(m=r(F,m,T),N===null?k=F:N.sibling=F,N=F);return ve&&ta(f,T),k}for(A=a(A);!F.done;T++,F=g.next())F=h(A,f,T,F.value,v),F!==null&&(e&&(j=F.alternate,j!==null&&A.delete(j.key===null?T:j.key)),m=r(F,m,T),N===null?k=F:N.sibling=F,N=F);return e&&A.forEach(function(L){return t(f,L)}),ve&&ta(f,T),k}function C(f,m,g,v){if(typeof g=="object"&&g!==null&&g.type===Fi&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case el:e:{for(var k=g.key;m!==null;){if(m.key===k){if(k=g.type,k===Fi){if(m.tag===7){n(f,m.sibling),v=i(m,g.props.children),ma(v,g),v.return=f,f=v;break e}}else if(m.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===xa&&Ja(k)===m.type){n(f,m.sibling),v=i(m,g.props),ma(v,g),v.return=f,f=v;break e}n(f,m);break}else t(f,m);m=m.sibling}g.type===Fi?(v=ai(g.props.children,f.mode,v,g.key),ma(v,g),v.return=f,f=v):(v=Al(g.type,g.key,g.props,null,f.mode,v),ma(v,g),v.return=f,f=v)}return o(f);case Pr:e:{for(k=g.key;m!==null;){if(m.key===k)if(m.tag===4&&m.stateNode.containerInfo===g.containerInfo&&m.stateNode.implementation===g.implementation){n(f,m.sibling),v=i(m,g.children||[]),v.return=f,f=v;break e}else{n(f,m);break}else t(f,m);m=m.sibling}v=zu(g,f.mode,v),v.return=f,f=v}return o(f);case xa:return g=Ja(g),C(f,m,g,v)}if(Gr(g))return y(f,m,g,v);if(Ur(g)){if(k=Ur(g),typeof k!="function")throw Error(z(150));return g=k.call(g),x(f,m,g,v)}if(typeof g.then=="function")return C(f,m,ul(g),v);if(g.$$typeof===Fn)return C(f,m,sl(f,g),v);cl(f,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,m!==null&&m.tag===6?(n(f,m.sibling),v=i(m,g),v.return=f,f=v):(n(f,m),v=Du(g,f.mode,v),v.return=f,f=v),o(f)):n(f,m)}return function(f,m,g,v){try{go=0;var k=C(f,m,g,v);return er=null,k}catch(A){if(A===wr||A===Ss)throw A;var N=Vt(29,A,null,f.mode);return N.lanes=v,N.return=f,N}finally{}}}var di=am(!0),im=am(!1),ya=!1;function Cd(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function bc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Da(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function za(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Me&2)!==0){var i=a.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),a.pending=t,t=Yl(e),Zg(e,null,n),t}return ws(e,a,t,n),Yl(e)}function $r(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,wg(e,n)}}function Ru(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?i=r=o:r=r.next=o,n=n.next}while(n!==null);r===null?i=r=t:r=r.next=t}else i=r=t;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var xc=!1;function eo(){if(xc){var e=$i;if(e!==null)throw e}}function to(e,t,n,a){xc=!1;var i=e.updateQueue;ya=!1;var r=i.firstBaseUpdate,o=i.lastBaseUpdate,l=i.shared.pending;if(l!==null){i.shared.pending=null;var s=l,d=s.next;s.next=null,o===null?r=d:o.next=d,o=s;var u=e.alternate;u!==null&&(u=u.updateQueue,l=u.lastBaseUpdate,l!==o&&(l===null?u.firstBaseUpdate=d:l.next=d,u.lastBaseUpdate=s))}if(r!==null){var c=i.baseState;o=0,u=d=s=null,l=r;do{var p=l.lane&-536870913,h=p!==l.lane;if(h?(ke&p)===p:(a&p)===p){p!==0&&p===ci&&(xc=!0),u!==null&&(u=u.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var y=e,x=l;p=t;var C=n;switch(x.tag){case 1:if(y=x.payload,typeof y=="function"){c=y.call(C,c,p);break e}c=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=x.payload,p=typeof y=="function"?y.call(C,c,p):y,p==null)break e;c=qe({},c,p);break e;case 2:ya=!0}}p=l.callback,p!==null&&(e.flags|=64,h&&(e.flags|=8192),h=i.callbacks,h===null?i.callbacks=[p]:h.push(p))}else h={lane:p,tag:l.tag,payload:l.payload,callback:l.callback,next:null},u===null?(d=u=h,s=c):u=u.next=h,o|=p;if(l=l.next,l===null){if(l=i.shared.pending,l===null)break;h=l,l=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);u===null&&(s=c),i.baseState=s,i.firstBaseUpdate=d,i.lastBaseUpdate=u,r===null&&(i.shared.lanes=0),Va|=o,e.lanes=o,e.memoizedState=c}}function rm(e,t){if(typeof e!="function")throw Error(z(191,e));e.call(t)}function om(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)rm(n[e],t)}var ja=Yn(null),Wl=Yn(0);function nf(e,t){e=ca,Ke(Wl,e),Ke(ja,t),ca=e|t.baseLanes}function yc(){Ke(Wl,ca),Ke(ja,ja.current)}function Ad(){ca=Wl.current,At(ja),At(Wl)}var Tt=Yn(null),zt=null;function Ba(e){var t=e.alternate;Ke(Et,Et.current&1),Ke(Tt,e),zt===null&&(t===null||ja.current!==null||t.memoizedState!==null)&&(zt=e)}function wc(e){Ke(Et,Et.current),Ke(Tt,e),zt===null&&(zt=e)}function lm(e){e.tag===22?(Ke(Et,Et.current),Ke(Tt,e),zt===null&&(zt=e)):Ra()}function Ra(){Ke(Et,Et.current),Ke(Tt,Tt.current)}function Jt(e){At(Tt),zt===e&&(zt=null),At(Et)}var Et=Yn(0);function mo(e,t){Ke(Tt,Tt.current),Ke(Et,t)}function Ed(e){At(Et),At(Tt),zt===e&&(zt=null)}function Jl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||td(n)||$d(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var la=0,me=null,je=null,st=null,$l=!1,tr=!1,pi=!1,es=0,vo=0,nr=null,Tx=0;function tt(){throw Error(z(321))}function Nd(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!on(e[n],t[n]))return!1;return!0}function Td(e,t,n,a,i,r){return la=r,me=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ue.H=e===null||e.memoizedState===null?Um:Fm,pi=!1,r=n(a,i),pi=!1,tr&&(r=um(t,n,a,i)),sm(e),r}function sm(e){ue.H=ts;var t=je!==null&&je.next!==null;if(la=0,st=je=me=null,$l=!1,vo=0,nr=null,t)throw Error(z(300));e===null||ct||(e=e.dependencies,e!==null&&Zl(e)&&(ct=!0))}function um(e,t,n,a){me=e;var i=0;do{if(tr&&(nr=null),vo=0,tr=!1,25<=i)throw Error(z(301));if(i+=1,st=je=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}ue.H=Lx,r=t(n,a)}while(tr);return r}function Mx(){var e=ue.H,t=e.useState()[0];return t=typeof t.then=="function"?Bo(t):t,e=e.useState()[0],(je!==null?je.memoizedState:null)!==e&&(me.flags|=1024),t}function Md(){var e=es!==0;return es=0,e}function Dd(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function zd(e){if($l){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}$l=!1}la=0,st=je=me=null,tr=!1,vo=es=0,nr=null}function Lt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return st===null?me.memoizedState=st=e:st=st.next=e,st}function rt(){if(je===null){var e=me.alternate;e=e!==null?e.memoizedState:null}else e=je.next;var t=st===null?me.memoizedState:st.next;if(t!==null)st=t,je=e;else{if(e===null)throw me.alternate===null?Error(z(467)):Error(z(310));je=e,e={memoizedState:je.memoizedState,baseState:je.baseState,baseQueue:je.baseQueue,queue:je.queue,next:null},st===null?me.memoizedState=st=e:st=st.next=e}return st}function Cs(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Bo(e){var t=vo;return vo+=1,nr===null&&(nr=[]),e=nm(nr,e,t),t=me,(st===null?t.memoizedState:st.next)===null&&(t=t.alternate,ue.H=t===null||t.memoizedState===null?Um:Fm),e}function As(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Bo(e);if(e.$$typeof===cb)return;if(e.$$typeof===Fn)return Ct(e)}throw Error(z(438,String(e)))}function Bd(e){var t=null,n=me.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=me.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Cs(),me.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=ub;return t.index++,n}function sa(e,t){return typeof t=="function"?t(e):t}function Tl(e){var t=rt();return Rd(t,je,e)}function Rd(e,t,n){var a=e.queue;if(a===null)throw Error(z(311));a.lastRenderedReducer=n;var i=e.baseQueue,r=a.pending;if(r!==null){if(i!==null){var o=i.next;i.next=r.next,r.next=o}t.baseQueue=i=r,a.pending=null}if(r=e.baseState,i===null)e.memoizedState=r;else{t=i.next;var l=o=null,s=null,d=t,u=!1;do{var c=d.lane&-536870913;if(c!==d.lane?(ke&c)===c:(la&c)===c){var p=d.revertLane;if(p===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),c===ci&&(u=!0);else if((la&p)===p){d=d.next,p===ci&&(u=!0);continue}else c={lane:0,revertLane:d.revertLane,gesture:null,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},s===null?(l=s=c,o=r):s=s.next=c,me.lanes|=p,Va|=p;c=d.action,pi&&n(r,c),r=d.hasEagerState?d.eagerState:n(r,c)}else p={lane:c,revertLane:d.revertLane,gesture:d.gesture,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},s===null?(l=s=p,o=r):s=s.next=p,me.lanes|=c,Va|=c;d=d.next}while(d!==null&&d!==t);if(s===null?o=r:s.next=l,!on(r,e.memoizedState)&&(ct=!0,u&&(n=$i,n!==null)))throw n;e.memoizedState=r,e.baseState=o,e.baseQueue=s,a.lastRenderedState=r}return i===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Ou(e){var t=rt(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var a=n.dispatch,i=n.pending,r=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do r=e(r,o.action),o=o.next;while(o!==i);on(r,t.memoizedState)||(ct=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),n.lastRenderedState=r}return[r,a]}function cm(e,t,n){var a=me,i=rt(),r=ve;if(r){if(n===void 0)throw Error(z(407));n=n()}else n=t();var o=!on((je||i).memoizedState,n);if(o&&(i.memoizedState=n,ct=!0),i=i.queue,Od(hm.bind(null,a,i,e),[e]),e=i.getSnapshot!==t||o||st!==null&&(st.memoizedState.tag&1)!==0,ur(e?9:8,{destroy:void 0},pm.bind(null,a,i,n,t),null),e){if(a.flags|=2048,Ve===null)throw Error(z(349));r||(la&127)!==0||dm(a,t,n)}return n}function dm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=me.updateQueue,t===null?(t=Cs(),me.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function pm(e,t,n,a){t.value=n,t.getSnapshot=a,fm(t)&&gm(e)}function hm(e,t,n){return n(function(){fm(t)&&gm(e)})}function fm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!on(e,n)}catch{return!0}}function gm(e){var t=bi(e,2);t!==null&&qt(t,e,2)}function kc(e){var t=Lt();if(typeof e=="function"){var n=e;if(e=n(),pi){ka(!0);try{n()}finally{ka(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:e},t}function mm(e,t,n,a){return e.baseState=n,Rd(e,je,typeof a=="function"?a:sa)}function Dx(e,t,n,a,i){if(Ns(e))throw Error(z(485));if(e=t.action,e!==null){var r={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){r.listeners.push(o)}};ue.T!==null?n(!0):r.isTransition=!1,a(r),n=t.pending,n===null?(r.next=t.pending=r,vm(t,r)):(r.next=n.next,t.pending=n.next=r)}}function vm(e,t){var n=t.action,a=t.payload,i=e.state;if(t.isTransition){var r=ue.T,o={};o.types=r!==null?r.types:null,ue.T=o;try{var l=n(i,a),s=ue.S;s!==null&&s(o,l),af(e,t,l)}catch(d){Sc(e,t,d)}finally{r!==null&&o.types!==null&&(r.types=o.types),ue.T=r}}else try{r=n(i,a),af(e,t,r)}catch(d){Sc(e,t,d)}}function af(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){rf(e,t,a)},function(a){return Sc(e,t,a)}):rf(e,t,n)}function rf(e,t,n){t.status="fulfilled",t.value=n,bm(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,vm(e,n)))}function Sc(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,bm(t),t=t.next;while(t!==a)}e.action=null}function bm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function xm(e,t){return t}function of(e,t){if(ve){var n=Ve.formState;if(n!==null){e:{var a=me;if(ve){if(Ze){t:{for(var i=Ze,r=vn;i.nodeType!==8;){if(!r){i=null;break t}if(i=bn(i.nextSibling),i===null){i=null;break t}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){Ze=bn(i.nextSibling),a=i.data==="F!";break e}}Fa(a)}a=!1}a&&(t=n[0])}}return n=Lt(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xm,lastRenderedState:t},n.queue=a,n=_m.bind(null,me,a),a.dispatch=n,a=kc(!1),r=Ud.bind(null,me,!1,a.queue),a=Lt(),i={state:t,dispatch:null,action:e,pending:null},a.queue=i,n=Dx.bind(null,me,i,r,n),i.dispatch=n,a.memoizedState=e,[t,n,!1]}function lf(e){var t=rt();return ym(t,je,e)}function ym(e,t,n){if(t=Rd(e,t,xm)[0],e=Tl(sa)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Bo(t)}catch(o){throw o===wr?Ss:o}else a=t;t=rt();var i=t.queue,r=i.dispatch;return n!==t.memoizedState&&(me.flags|=2048,ur(9,{destroy:void 0},zx.bind(null,i,n),null)),[a,r,e]}function zx(e,t){e.action=t}function sf(e){var t=rt(),n=je;if(n!==null)return ym(t,n,e);rt(),t=t.memoizedState,n=rt();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function ur(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=me.updateQueue,t===null&&(t=Cs(),me.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function wm(){return rt().memoizedState}function Ml(e,t,n,a){var i=Lt();me.flags|=e,i.memoizedState=ur(1|t,{destroy:void 0},n,a===void 0?null:a)}function Es(e,t,n,a){var i=rt();a=a===void 0?null:a;var r=i.memoizedState.inst;je!==null&&a!==null&&Nd(a,je.memoizedState.deps)?i.memoizedState=ur(t,r,n,a):(me.flags|=e,i.memoizedState=ur(1|t,r,n,a))}function uf(e,t){Ml(8390656,8,e,t)}function Od(e,t){Es(2048,8,e,t)}function Bx(e){me.flags|=4;var t=me.updateQueue;if(t===null)t=Cs(),me.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function km(e){var t=rt().memoizedState;return Bx({ref:t,nextImpl:e}),function(){if((Me&2)!==0)throw Error(z(440));return t.impl.apply(void 0,arguments)}}function Sm(e,t){return Es(4,2,e,t)}function Cm(e,t){return Es(4,4,e,t)}function Am(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Em(e,t,n){n=n!=null?n.concat([e]):null,Es(4,4,Am.bind(null,t,e),n)}function _d(){}function Nm(e,t){var n=rt();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&Nd(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Tm(e,t){var n=rt();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&Nd(t,a[1]))return a[0];if(a=e(),pi){ka(!0);try{e()}finally{ka(!1)}}return n.memoizedState=[a,t],a}function Ld(e,t,n){return n===void 0||(la&1073741824)!==0&&(ke&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=yv(),me.lanes|=e,Va|=e,n)}function Mm(e,t,n,a){return on(n,t)?n:ja.current!==null?(e=Ld(e,n,a),on(e,t)||(ct=!0),e):(la&106)===0||(la&1073741824)!==0&&(ke&261930)===0?(ct=!0,e.memoizedState=n):(e=yv(),me.lanes|=e,Va|=e,t)}function Dm(e,t,n,a,i){var r=De.p;De.p=r!==0&&8>r?r:8;var o=ue.T,l={};l.types=o!==null?o.types:null,ue.T=l,Ud(e,!1,t,n);try{var s=i(),d=ue.S;if(d!==null&&d(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var u=Nx(s,a);no(e,t,u,rn(e))}else no(e,t,a,rn(e))}catch(c){no(e,t,{then:function(){},status:"rejected",reason:c},rn())}finally{De.p=r,o!==null&&l.types!==null&&(o.types=l.types),ue.T=o}}function Rx(){}function Cc(e,t,n,a){if(e.tag!==5)throw Error(z(476));var i=zm(e).queue;Dm(e,i,t,ni,n===null?Rx:function(){return Bm(e),n(a)})}function zm(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ni,baseState:ni,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:ni},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Bm(e){var t=zm(e);t.next===null&&(t=e.alternate.memoizedState),no(e,t.next.queue,{},rn())}function Hd(){return Ct(mr)}function Rm(){return rt().memoizedState}function Om(){return rt().memoizedState}function Ox(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=rn();e=Da(n);var a=za(t,e,n);a!==null&&(qt(a,t,n),$r(a,t,n)),t={cache:wd()},e.payload=t;return}t=t.return}}function _x(e,t,n){var a=rn();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ns(e)?Lm(t,n):(n=bd(e,t,n,a),n!==null&&(qt(n,e,a),Hm(n,t,a)))}function _m(e,t,n){var a=rn();no(e,t,n,a)}function no(e,t,n,a){var i={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ns(e))Lm(t,i);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var o=t.lastRenderedState,l=r(o,n);if(i.hasEagerState=!0,i.eagerState=l,on(l,o))return ws(e,t,i,0),Ve===null&&ys(),!1}catch{}finally{}if(n=bd(e,t,i,a),n!==null)return qt(n,e,a),Hm(n,t,a),!0}return!1}function Ud(e,t,n,a){if(a={lane:2,revertLane:Zd(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ns(e)){if(t)throw Error(z(479))}else t=bd(e,n,a,2),t!==null&&qt(t,e,2)}function Ns(e){var t=e.alternate;return e===me||t!==null&&t===me}function Lm(e,t){tr=$l=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Hm(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,wg(e,n)}}var ts={readContext:Ct,use:As,useCallback:tt,useContext:tt,useEffect:tt,useImperativeHandle:tt,useLayoutEffect:tt,useInsertionEffect:tt,useMemo:tt,useReducer:tt,useRef:tt,useState:tt,useDebugValue:tt,useDeferredValue:tt,useTransition:tt,useSyncExternalStore:tt,useId:tt,useHostTransitionStatus:tt,useFormState:tt,useActionState:tt,useOptimistic:tt,useMemoCache:tt,useCacheRefresh:tt,useEffectEvent:tt},Um={readContext:Ct,use:As,useCallback:function(e,t){return Lt().memoizedState=[e,t===void 0?null:t],e},useContext:Ct,useEffect:uf,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Ml(4194308,4,Am.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ml(4194308,4,e,t)},useInsertionEffect:function(e,t){Ml(4,2,e,t)},useMemo:function(e,t){var n=Lt();t=t===void 0?null:t;var a=e();if(pi){ka(!0);try{e()}finally{ka(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=Lt();if(n!==void 0){var i=n(t);if(pi){ka(!0);try{n(t)}finally{ka(!1)}}}else i=t;return a.memoizedState=a.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},a.queue=e,e=e.dispatch=_x.bind(null,me,e),[a.memoizedState,e]},useRef:function(e){var t=Lt();return e={current:e},t.memoizedState=e},useState:function(e){e=kc(e);var t=e.queue,n=_m.bind(null,me,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:_d,useDeferredValue:function(e,t){var n=Lt();return Ld(n,e,t)},useTransition:function(){var e=kc(!1);return e=Dm.bind(null,me,e.queue,!0,!1),Lt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=me,i=Lt();if(ve){if(n===void 0)throw Error(z(407));n=n()}else{if(n=t(),Ve===null)throw Error(z(349));(ke&127)!==0||dm(a,t,n)}i.memoizedState=n;var r={value:n,getSnapshot:t};return i.queue=r,uf(hm.bind(null,a,r,e),[e]),a.flags|=2048,ur(9,{destroy:void 0},pm.bind(null,a,r,n,t),null),n},useId:function(){var e=Lt(),t=Ve.identifierPrefix;if(ve){var n=Vn,a=In;n=(a&~(1<<32-an(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=es++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=Tx++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Hd,useFormState:of,useActionState:of,useOptimistic:function(e){var t=Lt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ud.bind(null,me,!0,n),n.dispatch=t,[e,t]},useMemoCache:Bd,useCacheRefresh:function(){return Lt().memoizedState=Ox.bind(null,me)},useEffectEvent:function(e){var t=Lt(),n={impl:e};return t.memoizedState=n,function(){if((Me&2)!==0)throw Error(z(440));return n.impl.apply(void 0,arguments)}}},Fm={readContext:Ct,use:As,useCallback:Nm,useContext:Ct,useEffect:Od,useImperativeHandle:Em,useInsertionEffect:Sm,useLayoutEffect:Cm,useMemo:Tm,useReducer:Tl,useRef:wm,useState:function(){return Tl(sa)},useDebugValue:_d,useDeferredValue:function(e,t){var n=rt();return Mm(n,je.memoizedState,e,t)},useTransition:function(){var e=Tl(sa)[0],t=rt().memoizedState;return[typeof e=="boolean"?e:Bo(e),t]},useSyncExternalStore:cm,useId:Rm,useHostTransitionStatus:Hd,useFormState:lf,useActionState:lf,useOptimistic:function(e,t){var n=rt();return mm(n,je,e,t)},useMemoCache:Bd,useCacheRefresh:Om,useEffectEvent:km},Lx={readContext:Ct,use:As,useCallback:Nm,useContext:Ct,useEffect:Od,useImperativeHandle:Em,useInsertionEffect:Sm,useLayoutEffect:Cm,useMemo:Tm,useReducer:Ou,useRef:wm,useState:function(){return Ou(sa)},useDebugValue:_d,useDeferredValue:function(e,t){var n=rt();return je===null?Ld(n,e,t):Mm(n,je.memoizedState,e,t)},useTransition:function(){var e=Ou(sa)[0],t=rt().memoizedState;return[typeof e=="boolean"?e:Bo(e),t]},useSyncExternalStore:cm,useId:Rm,useHostTransitionStatus:Hd,useFormState:sf,useActionState:sf,useOptimistic:function(e,t){var n=rt();return je!==null?mm(n,je,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Bd,useCacheRefresh:Om,useEffectEvent:km};function _u(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:qe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ac={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=rn(),i=Da(a);i.payload=t,n!=null&&(i.callback=n),t=za(e,i,a),t!==null&&(qt(t,e,a),$r(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=rn(),i=Da(a);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=za(e,i,a),t!==null&&(qt(t,e,a),$r(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=rn(),a=Da(n);a.tag=2,t!=null&&(a.callback=t),t=za(e,a,n),t!==null&&(qt(t,e,n),$r(t,e,n))}};function cf(e,t,n,a,i,r,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,r,o):t.prototype&&t.prototype.isPureReactComponent?!po(n,a)||!po(i,r):!0}function df(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&Ac.enqueueReplaceState(t,t.state,null)}function hi(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=qe({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}function jm(e){Gl(e)}function Im(e){console.error(e)}function Vm(e){Gl(e)}function ns(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function pf(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Ec(e,t,n){return n=Da(n),n.tag=3,n.payload={element:null},n.callback=function(){ns(e,t)},n}function qm(e){return e=Da(e),e.tag=3,e}function Pm(e,t,n,a){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=a.value;e.payload=function(){return i(r)},e.callback=function(){pf(t,n,a)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){pf(t,n,a),typeof i!="function"&&(Oa===null?Oa=new Set([this]):Oa.add(this));var l=a.stack;this.componentDidCatch(a.value,{componentStack:l!==null?l:""})})}function Hx(e,t,n,a,i){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&si(t,n,i,!0),n=Tt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return zt===null?cs():n.alternate===null&&nt===0&&(nt=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===Kl?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Vu(e,a,i)),!1;case 22:return n.flags|=65536,a===Kl?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Vu(e,a,i)),!1}throw Error(z(435,n.tag))}return Vu(e,a,i),cs(),!1}if(ve)return t=Tt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,a!==fc&&(e=Error(z(422),{cause:a}),fo(mn(e,n)))):(a!==fc&&(t=Error(z(423),{cause:a}),fo(mn(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,a=mn(a,n),i=Ec(e.stateNode,a,i),Ru(e,i),nt!==4&&(nt=2)),!1;var r=Error(z(520),{cause:a});if(r=mn(r,n),oo===null?oo=[r]:oo.push(r),nt!==4&&(nt=2),t===null)return!0;a=mn(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Ec(n.stateNode,a,e),Ru(n,e),!1;case 1:if(t=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Oa===null||!Oa.has(r))))return n.flags|=65536,i&=-i,n.lanes|=i,i=qm(i),Pm(i,e,n,a),Ru(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Fd=Error(z(461)),ct=!1;function dt(e,t,n,a){t.child=e===null?im(t,null,n,a):di(t,e.child,n,a)}function hf(e,t,n,a,i){n=n.render;var r=t.ref;if("ref"in a){var o={};for(var l in a)l!=="ref"&&(o[l]=a[l])}else o=a;return ui(t),a=Td(e,t,n,o,r,i),l=Md(),e!==null&&!ct?(Dd(e,t,i),ua(e,t,i)):(ve&&l&&ks(t),t.flags|=1,dt(e,t,a,i),t.child)}function ff(e,t,n,a,i){if(e===null){var r=n.type;return typeof r=="function"&&!xd(r)&&r.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=r,Gm(e,t,r,a,i)):(e=Al(n.type,null,a,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!Id(e,i)){var o=r.memoizedProps;if(n=n.compare,n=n!==null?n:po,n(o,a)&&e.ref===t.ref)return ua(e,t,i)}return t.flags|=1,e=aa(r,a),e.ref=t.ref,e.return=t,t.child=e}function Gm(e,t,n,a,i){if(e!==null){var r=e.memoizedProps;if(po(r,a)&&e.ref===t.ref)if(ct=!1,t.pendingProps=a=r,Id(e,i))(e.flags&131072)!==0&&(ct=!0);else return t.lanes=e.lanes,ua(e,t,i)}return Nc(e,t,n,a,i)}function Ym(e,t,n,a){var i=a.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|n:n,e!==null){for(a=t.child=e.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~r}else a=0,t.child=null;return gf(e,t,r,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Nl(t,r!==null?r.cachePool:null),r!==null?nf(t,r):yc(),lm(t);else return a=t.lanes=536870912,gf(e,t,r!==null?r.baseLanes|n:n,n,a)}else r!==null?(Nl(t,r.cachePool),nf(t,r),Ra(),t.memoizedState=null):(e!==null&&Nl(t,null),yc(),Ra());return dt(e,t,i,n),t.child}function ao(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function gf(e,t,n,a,i){var r=kd();return r=r===null?null:{parent:ut._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&Nl(t,null),yc(),lm(t),e!==null&&si(e,t,a,!0),t.childLanes=i,null}function Dl(e,t){return t=Ts({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function mf(e,t,n){return di(t,e.child,null,n),e=Dl(t,t.pendingProps),e.flags|=2,Jt(t),t.memoizedState=null,e}function Ux(e,t,n){var a=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ve){if(a.mode==="hidden")return e=Dl(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ao(null,e);if(wc(t),(e=Ze)?(e=Yv(e,vn),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ua!==null?{id:In,overflow:Vn}:null,retryLane:536870912,hydrationErrors:null},n=Wg(e),n.return=t,t.child=n,wt=t,Ze=null)):e=null,e===null)throw Fa(t);return t.lanes=536870912,null}return Dl(t,a)}var r=e.memoizedState;if(r!==null){var o=r.dehydrated;if(wc(t),i)if(t.flags&256)t.flags&=-257,t=mf(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(z(558));else if(ct||si(e,t,n,!1),i=(n&e.childLanes)!==0,ct||i){if(ja.current===null){if(a=Ve,a!==null&&(o=kg(a,n),o!==0&&o!==r.retryLane))throw r.retryLane=o,bi(e,o),qt(a,e,o),Fd;cs()}t=mf(e,t,n)}else e=r.treeContext,Ze=bn(o.nextSibling),wt=t,ve=!0,Ma=null,vn=!1,e!==null&&$g(t,e),t=Dl(t,a),t.flags|=134221824;return t}return e=aa(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function _i(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(z(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Nc(e,t,n,a,i){return ui(t),n=Td(e,t,n,a,void 0,i),a=Md(),e!==null&&!ct?(Dd(e,t,i),ua(e,t,i)):(ve&&a&&ks(t),t.flags|=1,dt(e,t,n,i),t.child)}function vf(e,t,n,a,i,r){return ui(t),t.updateQueue=null,n=um(t,a,n,i),sm(e),a=Md(),e!==null&&!ct?(Dd(e,t,r),ua(e,t,r)):(ve&&a&&ks(t),t.flags|=1,dt(e,t,n,r),t.child)}function bf(e,t,n,a,i){if(ui(t),t.stateNode===null){var r=Yi,o=n.contextType;typeof o=="object"&&o!==null&&(r=Ct(o)),r=new n(a,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Ac,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=a,r.state=t.memoizedState,r.refs={},Cd(t),o=n.contextType,r.context=typeof o=="object"&&o!==null?Ct(o):Yi,r.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o=="function"&&(_u(t,n,o,a),r.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(o=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),o!==r.state&&Ac.enqueueReplaceState(r,r.state,null),to(t,a,r,i),eo(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){r=t.stateNode;var l=t.memoizedProps,s=hi(n,l);r.props=s;var d=r.context,u=n.contextType;o=Yi,typeof u=="object"&&u!==null&&(o=Ct(u));var c=n.getDerivedStateFromProps;u=typeof c=="function"||typeof r.getSnapshotBeforeUpdate=="function",l=t.pendingProps!==l,u||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(l||d!==o)&&df(t,r,a,o),ya=!1;var p=t.memoizedState;r.state=p,to(t,a,r,i),eo(),d=t.memoizedState,l||p!==d||ya?(typeof c=="function"&&(_u(t,n,c,a),d=t.memoizedState),(s=ya||cf(t,n,s,a,p,d,o))?(u||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=d),r.props=a,r.state=d,r.context=o,a=s):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{r=t.stateNode,bc(e,t),o=t.memoizedProps,u=hi(n,o),r.props=u,c=t.pendingProps,p=r.context,d=n.contextType,s=Yi,typeof d=="object"&&d!==null&&(s=Ct(d)),l=n.getDerivedStateFromProps,(d=typeof l=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o!==c||p!==s)&&df(t,r,a,s),ya=!1,p=t.memoizedState,r.state=p,to(t,a,r,i),eo();var h=t.memoizedState;o!==c||p!==h||ya||e!==null&&e.dependencies!==null&&Zl(e.dependencies)?(typeof l=="function"&&(_u(t,n,l,a),h=t.memoizedState),(u=ya||cf(t,n,u,a,p,h,s)||e!==null&&e.dependencies!==null&&Zl(e.dependencies))?(d||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,h,s),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,h,s)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=h),r.props=a,r.state=h,r.context=s,a=u):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),a=!1)}return r=a,_i(e,t),a=(t.flags&128)!==0,r||a?(r=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&a?(t.child=di(t,e.child,null,i),t.child=di(t,null,n,i)):dt(e,t,n,i),t.memoizedState=r.state,e=t.child):e=ua(e,t,i),e}function xf(e,t,n,a){return li(),t.flags|=256,dt(e,t,n,a),t.child}var Tc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Mc(e){return{baseLanes:e,cachePool:tm()}}function Dc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=en),e}function Qm(e,t,n){var a=t.pendingProps,i=!1,r=(t.flags&128)!==0,o;if((o=r)||(o=e!==null&&e.memoizedState===null?!1:(Et.current&2)!==0),o&&(i=!0,t.flags&=-129),o=(t.flags&32)!==0,t.flags&=-33,e===null){if(ve){if(i?Ba(t):Ra(),(e=Ze)?(e=Yv(e,vn),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ua!==null?{id:In,overflow:Vn}:null,retryLane:536870912,hydrationErrors:null},n=Wg(e),n.return=t,t.child=n,wt=t,Ze=null)):e=null,e===null)throw Fa(t);return $d(e)?t.lanes=32:t.lanes=536870912,null}return r=a.children,a=a.fallback,i?(Ra(),i=t.mode,r=Ts({mode:"hidden",children:r},i),a=ai(a,i,n,null),r.return=t,a.return=t,r.sibling=a,t.child=r,a=t.child,a.memoizedState=Mc(n),a.childLanes=Dc(e,o,n),t.memoizedState=Tc,ao(null,a)):(Ba(t),jd(t,r))}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(s!==null)return Fx(e,t,r,o,a,s,l,n)}return i?(Ra(),i=a.fallback,r=t.mode,l=e.child,s=l.sibling,a=aa(l,{mode:"hidden",children:a.children}),a.subtreeFlags=l.subtreeFlags&1206910976,s!==null?i=aa(s,i):(i=ai(i,r,n,null),i.flags|=2),i.return=t,a.return=t,a.sibling=i,t.child=a,ao(null,a),a=t.child,i=e.child.memoizedState,i===null?i=Mc(n):(r=i.cachePool,r!==null?(l=ut._currentValue,r=r.parent!==l?{parent:l,pool:l}:r):r=tm(),i={baseLanes:i.baseLanes|n,cachePool:r}),a.memoizedState=i,a.childLanes=Dc(e,o,n),t.memoizedState=Tc,ao(e.child,a)):(Ba(t),n=e.child,e=n.sibling,n=aa(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function jd(e,t){return t=Ts({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ts(e,t){return e=Vt(22,e,null,t),e.lanes=0,e}function dl(e,t,n){return di(t,e.child,null,n),e=jd(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Fx(e,t,n,a,i,r,o,l){if(n)return t.flags&256?(Ba(t),t.flags&=-257,dl(e,t,l)):t.memoizedState!==null?(Ra(),t.child=e.child,t.flags|=128,null):(Ra(),r=i.fallback,o=t.mode,i=Ts({mode:"visible",children:i.children},o),r=ai(r,o,l,null),r.flags|=2,i.return=t,r.return=t,i.sibling=r,t.child=i,di(t,e.child,null,l),i=t.child,i.memoizedState=Mc(l),i.childLanes=Dc(e,a,l),t.memoizedState=Tc,ao(null,i));if(Ba(t),$d(r)){if(a=r.nextSibling&&r.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(i=Error(z(419)),i.stack="",i.digest=a,fo({value:i,source:null,stack:null})),dl(e,t,l)}if(ct||si(e,t,l,!1),a=(l&e.childLanes)!==0,ct||a){if(ja.current!==null)return dl(e,t,l);if(a=Ve,a!==null&&(i=kg(a,l),i!==0&&i!==o.retryLane))throw o.retryLane=i,bi(e,i),qt(a,e,i),Fd;return td(r)||cs(),dl(e,t,l)}return td(r)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,Ze=bn(r.nextSibling),wt=t,ve=!0,Ma=null,vn=!1,e!==null&&$g(t,e),t=jd(t,i.children),t.flags|=134221824,t)}function yf(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),El(e.return,t,n)}function wf(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Jl(n)===null&&(t=e),e=e.sibling}return t}function pl(e,t,n,a,i,r){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i,treeForkCount:r}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=n,o.tailMode=i,o.treeForkCount=r)}function Lu(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function zc(e,t,n){var a=t.pendingProps,i=a.revealOrder,r=a.tail;a=a.children;var o=Et.current;if(t.flags&128)return mo(t,o),null;var l=(o&2)!==0;if(l?(o=o&1|2,t.flags|=128):o&=1,mo(t,o),i==="backwards"&&e!==null?(Lu(e),dt(e,t,a,n),Lu(e)):dt(e,t,a,n),a=ve?ho:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&yf(e,n,t);else if(e.tag===19)yf(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":n=wf(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,Lu(t)),pl(t,!0,i,null,r,a);break;case"unstable_legacy-backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Jl(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}pl(t,!0,n,null,r,a);break;case"together":pl(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=wf(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),pl(t,!1,i,n,r,a)}return t.child}function kf(e,t,n){var a=t.pendingProps;return Ca(t,t.type,a.value),dt(e,t,a.children,n),t.child}function ua(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Va|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(si(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,n=aa(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=aa(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Id(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Zl(e)))}function jx(e,t,n){switch(t.tag){case 3:Il(t,t.stateNode.containerInfo),Ca(t,ut,e.memoizedState.cache),li();break;case 27:case 5:ic(t);break;case 4:Il(t,t.stateNode.containerInfo);break;case 10:Ca(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,wc(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return Ba(t),t.flags|=128,null;a=si(e,t,n,!1);var i=t.child.childLanes;return a||(n&i)!==0?Qm(e,t,n):(Ba(t),e=ua(e,t,n),e!==null?e.sibling:null)}Ba(t);break;case 19:if(t.flags&128)return zc(e,t,n);if(i=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(si(e,t,n,!1),a=(n&t.childLanes)!==0),i){if(a)return zc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),mo(t,Et.current),a)break;return null;case 22:return t.lanes=0,Ym(e,t,n,t.pendingProps);case 24:Ca(t,ut,e.memoizedState.cache)}return ua(e,t,n)}function Xm(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ct=!0;else{if(!Id(e,n)&&(t.flags&128)===0)return ct=!1,jx(e,t,n);ct=(e.flags&131072)!==0}else ct=!1,ve&&(t.flags&1048576)!==0&&Jg(t,ho,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Ja(t.elementType),t.type=e,typeof e=="function")xd(e)?(a=hi(e,a),t.tag=1,t=bf(null,t,e,a,n)):(t.tag=0,t=Nc(null,t,e,a,n));else{if(e!=null){var i=e.$$typeof;if(i===od){t.tag=11,t=hf(null,t,e,a,n);break e}else if(i===ld){t.tag=14,t=ff(null,t,e,a,n);break e}else if(i===Fn){t.tag=10,t.type=e,t=kf(null,t,n);break e}}throw t=nc(e)||e,Error(z(306,t,""))}}return t;case 0:return Nc(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,i=hi(a,t.pendingProps),bf(e,t,a,i,n);case 3:e:{if(Il(t,t.stateNode.containerInfo),e===null)throw Error(z(387));a=t.pendingProps;var r=t.memoizedState;i=r.element,bc(e,t),to(t,a,null,n);var o=t.memoizedState;if(a=o.cache,Ca(t,ut,a),a!==r.cache&&mc(t,[ut],n,!0),eo(),a=o.element,r.isDehydrated)if(r={element:a,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=xf(e,t,a,n);break e}else if(a!==i){i=mn(Error(z(424)),t),fo(i),t=xf(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ze=bn(e.firstChild),wt=t,ve=!0,Ma=null,vn=!0,n=im(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(li(),a===i){t=ua(e,t,n);break e}dt(e,t,a,n)}t=t.child}return t;case 26:return _i(e,t),e===null?(n=Zf(t.type,null,t.pendingProps,null))?t.memoizedState=n:ve||(t.stateNode=Hv(t.type,t.pendingProps,Ta.current,t)):t.memoizedState=Zf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ic(t),e===null&&ve&&(a=t.stateNode=Qv(t.type,t.pendingProps,Ta.current),wt=t,vn=!0,i=Ze,Pa(t.type)?(nd=i,Ze=bn(a.firstChild)):Ze=i),dt(e,t,t.pendingProps.children,n),_i(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ve&&((i=a=Ze)&&(a=By(a,t.type,t.pendingProps,vn),a!==null?(t.stateNode=a,wt=t,Ze=bn(a.firstChild),vn=!1,i=!0):i=!1),i||Fa(t)),ic(t),i=t.type,r=t.pendingProps,o=e!==null?e.memoizedProps:null,a=r.children,Jc(i,r)?a=null:o!==null&&Jc(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=Td(e,t,Mx,null,null,n),mr._currentValue=i),_i(e,t),dt(e,t,a,n),t.child;case 6:return e===null&&ve&&((e=n=Ze)&&(n=Ry(n,t.pendingProps,vn),n!==null?(t.stateNode=n,wt=t,Ze=null,e=!0):e=!1),e||Fa(t)),null;case 13:return Qm(e,t,n);case 4:return Il(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=di(t,null,a,n):dt(e,t,a,n),t.child;case 11:return hf(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,_i(e,t),dt(e,t,a,n),t.child;case 8:return dt(e,t,t.pendingProps.children,n),t.child;case 12:return dt(e,t,t.pendingProps.children,n),t.child;case 10:return kf(e,t,n);case 9:return i=t.type._context,a=t.pendingProps.children,ui(t),i=Ct(i),a=a(i),t.flags|=1,dt(e,t,a,n),t.child;case 14:return ff(e,t,t.type,t.pendingProps,n);case 15:return Gm(e,t,t.type,t.pendingProps,n);case 19:return zc(e,t,n);case 31:return Ux(e,t,n);case 22:return Ym(e,t,n,t.pendingProps);case 24:return ui(t),a=Ct(ut),e===null?(i=kd(),i===null&&(i=Ve,r=wd(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=n),i=r),t.memoizedState={parent:a,cache:i},Cd(t),Ca(t,ut,i)):((e.lanes&n)!==0&&(bc(e,t),to(t,null,null,n),eo()),i=e.memoizedState,r=t.memoizedState,i.parent!==a?(i={parent:a,cache:a},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Ca(t,ut,a)):(a=r.cache,Ca(t,ut,a),a!==i.cache&&mc(t,[ut],n,!0))),dt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:ve&&ks(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:_i(e,t),dt(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(z(156,t.tag))}function ea(e){e.flags|=4}function Hu(e,t,n,a,i){var r;if((r=(e.mode&32)!==0)&&(r=n===null?Jf(t,a):Jf(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),r){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(Sv())e.flags|=8192;else throw ri=Kl,Sd}else e.flags&=-16777217}function Sf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Wv(t))if(Sv())e.flags|=8192;else throw ri=Kl,Sd}function hl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?xg():536870912,e.lanes|=t,cr|=t)}function jr(e,t){if(!ve)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Xe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&1206910976,a|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function Ix(e,t,n){var a=t.pendingProps;switch(yd(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Xe(t),null;case 1:return Xe(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),ia(ut),or(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ri(t)?ea(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Bu())),Xe(t),null;case 26:var i=t.type,r=t.memoizedState;return e===null?(ea(t),r!==null?(Xe(t),Sf(t,r)):(Xe(t),Hu(t,i,null,a,n))):r?r!==e.memoizedState?(ea(t),Xe(t),Sf(t,r)):(Xe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&ea(t),Xe(t),Hu(t,i,e,a,n)),null;case 27:if(Vl(t),n=Ta.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&ea(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return Xe(t),t.subtreeFlags&=-33554433,null}e=qn.current,Ri(t)?Zh(t,e):(e=Qv(i,a,n),t.stateNode=e,ea(t))}return Xe(t),t.subtreeFlags&=-33554433,null;case 5:if(Vl(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&ea(t);else{if(!a){if(t.stateNode===null)throw Error(z(166));return Xe(t),t.subtreeFlags&=-33554433,null}if(r=qn.current,Ri(t))Zh(t,r);else{var o=yo(Ta.current);switch(r){case 1:r=o.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:r=o.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":r=o.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":r=o.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":r=o.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof a.is=="string"?o.createElement("select",{is:a.is}):o.createElement("select"),a.multiple?r.multiple=!0:a.size&&(r.size=a.size);break;default:r=typeof a.is=="string"?o.createElement(i,{is:a.is}):o.createElement(i)}}r[St]=t,r[Gt]=a;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)r.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break e;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}t.stateNode=r;e:switch(Nt(r,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&ea(t)}}return Xe(t),t.subtreeFlags&=-33554433,Hu(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&ea(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(z(166));if(e=Ta.current,Ri(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,i=wt,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}e[St]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||_v(e.nodeValue,n)),e||Fa(t,!0)}else e=yo(e).createTextNode(a),e[St]=t,t.stateNode=e}return Xe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Ri(t),n!==null){if(e===null){if(!a)throw Error(z(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(557));e[St]=t}else li(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Xe(t),e=!1}else n=Bu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Jt(t),t):(Jt(t),null);if((t.flags&128)!==0)throw Error(z(558))}return Xe(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Ri(t),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(z(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(z(317));i[St]=t}else li(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Xe(t),i=!1}else i=Bu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Jt(t),t):(Jt(t),null)}return Jt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==i&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),hl(t,t.updateQueue),Xe(t),null);case 4:return or(),e===null&&Kd(t.stateNode.containerInfo),t.flags|=67108864,Xe(t),null;case 10:return ia(t.type),Xe(t),null;case 19:if(Ed(t),a=t.memoizedState,a===null)return Xe(t),null;if(i=(t.flags&128)!==0,r=a.rendering,r===null)if(i)jr(a,!1);else{if(nt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=Jl(e),r!==null){for(t.flags|=128,jr(a,!1),e=r.updateQueue,t.updateQueue=e,hl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Kg(n,e),n=n.sibling;return mo(t,Et.current&1|2),ve&&ta(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&tn()>ss&&(t.flags|=128,i=!0,jr(a,!1),t.lanes=4194304)}else{if(!i)if(e=Jl(r),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,hl(t,e),jr(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!r.alternate&&!ve)return Xe(t),null}else 2*tn()-a.renderingStartTime>ss&&n!==536870912&&(t.flags|=128,i=!0,jr(a,!1),t.lanes=4194304);a.isBackwards?(r.sibling=t.child,t.child=r):(e=a.last,e!==null?e.sibling=r:t.child=r,a.last=r)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=tn(),e.sibling=null,r=Et.current,r=i?r&1|2:r&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||ve?mo(t,r):(n=r,Ke(Tt,t),Ke(Et,n),zt===null&&(zt=t)),ve&&ta(t,a.treeForkCount),e}return Xe(t),null;case 22:case 23:return Jt(t),Ad(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Xe(t),t.subtreeFlags&6&&(t.flags|=8192)):Xe(t),n=t.updateQueue,n!==null&&hl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&At(ii),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ia(ut),Xe(t),null;case 25:return null;case 30:return t.flags|=33554432,Xe(t),null}throw Error(z(156,t.tag))}function Vx(e,t){switch(yd(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ia(ut),or(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Vl(t),null;case 31:if(t.memoizedState!==null){if(Jt(t),t.alternate===null)throw Error(z(340));li()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Jt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));li()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ed(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return or(),null;case 10:return ia(t.type),null;case 22:case 23:return Jt(t),Ad(),e!==null&&At(ii),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ia(ut),null;case 25:return null;default:return null}}function Zm(e,t){switch(yd(t),t.tag){case 3:ia(ut),or();break;case 26:case 27:case 5:Vl(t);break;case 4:or();break;case 31:t.memoizedState!==null&&Jt(t);break;case 13:Jt(t);break;case 19:Ed(t);break;case 10:ia(t.type);break;case 22:case 23:Jt(t),Ad(),e!==null&&At(ii);break;case 24:ia(ut)}}function Ro(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){a=void 0;var r=n.create,o=n.inst;a=r(),o.destroy=a}n=n.next}while(n!==i)}}catch(l){Fe(t,t.return,l)}}function Ia(e,t,n){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var r=i.next;a=r;do{if((a.tag&e)===e){var o=a.inst,l=o.destroy;if(l!==void 0){o.destroy=void 0,i=t;var s=n,d=l;try{d()}catch(u){Fe(i,s,u)}}}a=a.next}while(a!==r)}}catch(u){Fe(t,t.return,u)}}function Km(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{om(t,n)}catch(a){Fe(e,e.return,a)}}}function Wm(e,t,n){n.props=hi(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Fe(e,t,a)}}function Hn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var i=e.stateNode,r=oa(e.memoizedProps,i);(i.ref===null||i.ref.name!==r)&&(i.ref=Iv(r)),a=i.ref;break;case 7:if(e.stateNode===null){var o=new ln(e);Pt(e.child,!1,Dy,o,void 0,void 0),e.stateNode=o}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(l){Fe(e,t,l)}}function kt(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(i){Fe(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){Fe(e,t,i)}else n.current=null}function as(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)Gv(e.stateNode,t[n])}function Cf(e){for(var t=e.return;t!==null&&(qd(t)&&Gv(e.stateNode,t.stateNode),!Vd(t));)t=t.return}function io(e){for(var t=e.return;t!==null&&(qd(t)&&zy(e.stateNode,t.stateNode),!Vd(t));)t=t.return}function Vd(e){return e.tag===5||e.tag===3||e.tag===27}function qd(e){return e&&e.tag===7&&e.stateNode!==null}function Bc(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){Fe(e,e.return,i)}}function Uu(e,t,n){try{var a=e.stateNode;py(a,e.type,n,t),a[Gt]=t}catch(i){Fe(e,e.return,i)}}function Jm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Pa(e.type)||e.tag===4}function Fu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Jm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Pa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Rc(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=jn)),as(e,a),Ae=!0;else if(i!==4&&(i===27&&(as(e,a),a=null,Pa(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Rc(e,t,n,a),e=e.sibling;e!==null;)Rc(e,t,n,a),e=e.sibling}function is(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),as(e,a),Ae=!0;else if(i!==4&&(i===27&&(as(e,a),a=null,Pa(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(is(e,t,n,a),e=e.sibling;e!==null;)is(e,t,n,a),e=e.sibling}function $m(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Nt(t,a,n),t[St]=e,t[Gt]=n}catch(r){Fe(e,e.return,r)}}var rs=!1,$t=null;function Af(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(rs=!0)}var Un=null;function Ef(){var e=Un;return Un=null,e}var It=0;function kr(e,t,n,a,i){return It=0,ev(e.child,t,n,a,i)}function ev(e,t,n,a,i){for(var r=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(a!==null){var l=$c(o);a.push(l),l.view&&(r=!0)}else r||$c(o).view&&(r=!0);rs=!0,Uv(o,It===0?t:t+"_"+It,n),It++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||ev(e.child,t,n,a,i)&&(r=!0));e=e.sibling}return r}function Gn(e,t){for(;e!==null;)e.tag===5?Fv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Gn(e.child,t)),e=e.sibling}function zl(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(zl(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(z(544));var n=t.name;t=pa(t.default,t.share),t!=="none"&&(kr(e,n,t,null,!1)||Gn(e.child,!1))}e=e.sibling}}function Oc(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,i=oa(a,n),r=pa(a.default,n.paired?a.share:a.enter);r!=="none"?kr(e,i,r,null,!1)?(zl(e),n.paired||t||dr(e,a.onEnter)):Gn(e.child,!1):zl(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Oc(e,t),e=e.sibling;else zl(e)}function _c(e){if($t!==null&&$t.size!==0){var t=$t;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var i=t.get(a);if(i!==void 0){var r=pa(n.default,n.share);if(r!=="none"&&(kr(e,a,r,null,!1)?(r=e.stateNode,i.paired=r,r.paired=i,dr(e,n.onShare)):Gn(e.child,!1)),t.delete(a),t.size===0)break}}}_c(e)}e=e.sibling}}}function Lc(e){if(e.tag===30){var t=e.memoizedProps,n=oa(t,e.stateNode),a=$t!==null?$t.get(n):void 0,i=pa(t.default,a!==void 0?t.share:t.exit);i!=="none"&&(kr(e,n,i,null,!1)?a!==void 0?(i=e.stateNode,a.paired=i,i.paired=a,$t.delete(n),dr(e,t.onShare)):dr(e,t.onExit):Gn(e.child,!1)),$t!==null&&_c(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Lc(e),e=e.sibling;else $t!==null&&_c(e)}function tv(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=oa(t,e.stateNode);t=pa(t.default,t.update),e.flags&=-5,t!=="none"&&kr(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&tv(e);e=e.sibling}}function Hc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Gn(e.child,!1))}Hc(e)}e=e.sibling}}function Bl(e){if(e.tag===30)e.stateNode.paired=null,Gn(e.child,!1),Hc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Bl(e),e=e.sibling;else Hc(e)}function nv(e){for(e=e.child;e!==null;)e.tag===30?Gn(e.child,!1):(e.subtreeFlags&33554432)!==0&&nv(e),e=e.sibling}function Pd(e,t,n,a,i,r,o){for(var l=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(r!==null&&It<r.length){var d=r[It],u=$c(s);(d.view||u.view)&&(l=!0);var c;if(c=(e.flags&4)===0)if(u.clip)c=!0;else{c=d.rect;var p=u.rect;c=c.y!==p.y||c.x!==p.x||c.height!==p.height||c.width!==p.width}c&&(e.flags|=4),u.abs?u=!d.abs:(d=d.rect,u=u.rect,u=d.height!==u.height||d.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Uv(s,It===0?n:n+"_"+It,i),l&&(e.flags&4)!==0||(Un===null&&(Un=[]),Un.push(s,It===0?a:a+"_"+It,t.memoizedProps)),It++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:Pd(e,t.child,n,a,i,r,o)&&(l=!0));t=t.sibling}return l}function av(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,i=oa(n,a),r=pa(n.default,n.update);if(t){a=a.clones;var o=a===null?null:a.map(by)}else o=e.memoizedState,e.memoizedState=null;a=e;var l=e.child;It=0,i=Pd(a,l,i,i,r,o,!1),(e.flags&4)!==0&&i&&(t||dr(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&av(e,t);e=e.sibling}}var bt=!1,Oe=!1,On=!1,ju=!1,Nf=typeof WeakSet=="function"?WeakSet:Set,xt=null,_n=!1,Xr=!1,os=!1,Uc=!1;function qx(e,t,n){if(e=e.containerInfo,Kc=vr,e=Vg(e),md(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var r=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{a.nodeType,o.nodeType}catch{a=null;break e}var l=0,s=-1,d=-1,u=0,c=0,p=e,h=null;t:for(;;){for(var y;p!==a||r!==0&&p.nodeType!==3||(s=l+r),p!==o||i!==0&&p.nodeType!==3||(d=l+i),p.nodeType===3&&(l+=p.nodeValue.length),(y=p.firstChild)!==null;)h=p,p=y;for(;;){if(p===e)break t;if(h===a&&++u===r&&(s=l),h===o&&++c===i&&(d=l),(y=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=y}a=s===-1||d===-1?null:{start:s,end:d}}else a=null}a=a||{start:0,end:0}}else a=null;for(Wc={focusedElem:e,selectionRange:a},vr=!1,n=(n&335544064)===n,xt=t,t=n?9270:1024;xt!==null;){if(e=xt,n&&(a=e.deletions,a!==null))for(r=0;r<a.length;r++)n&&Lc(a[r]);if(e.alternate===null&&(e.flags&2)!==0)n&&Af(e),fl(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&Lc(a),fl(n);continue}else if(a!==null&&a.memoizedState!==null){n&&Af(e),fl(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,xt=a):(n&&tv(e),fl(n))}}$t=null}function fl(e){for(;xt!==null;){var t=xt,n=e,a=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&a!==null){n=void 0,i=a.memoizedProps,a=a.memoizedState;var r=t.stateNode;try{var o=hi(t.type,i);n=r.getSnapshotBeforeUpdate(o,a),r.__reactInternalSnapshotBeforeUpdate=n}catch(l){Fe(t,t.return,l)}}break;case 3:if((i&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)ed(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":ed(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=oa(a.memoizedProps,a.stateNode),i=t.memoizedProps,i=pa(i.default,i.update),i!=="none"&&kr(a,n,i,a.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(z(163))}if(a=t.sibling,a!==null){a.return=t.return,xt=a;break}xt=t.return}}function iv(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:Ln(e,n),a&4&&Ro(5,n);break;case 1:if(Ln(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(o){Fe(n,n.return,o)}else{var i=hi(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(o){Fe(n,n.return,o)}}a&64&&Km(n),a&512&&Hn(n,n.return);break;case 3:if(Ln(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{om(e,t)}catch(o){Fe(n,n.return,o)}}break;case 27:t===null&&a&4&&$m(n);case 26:case 5:Ln(e,n),t===null&&a&4&&Bc(n),a&512&&Hn(n,n.return);break;case 12:Ln(e,n);break;case 31:Ln(e,n),a&4&&sv(e,n);break;case 13:Ln(e,n),a&4&&uv(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=ty.bind(null,n),Oy(e,n))));break;case 22:if(a=n.memoizedState!==null||bt,!a){var r=t!==null&&t.memoizedState!==null||Oe;t=bt,i=Oe,bt=a,(Oe=r)&&!i?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),Sn(e,n,a)):Ln(e,n),bt=t,Oe=i}break;case 30:Ln(e,n),a&512&&Hn(n,n.return);break;case 7:a&512&&Hn(n,n.return);default:Ln(e,n)}}function Fc(e,t){for(e=e.child;e!==null;)rv(e,t),e=e.sibling}function rv(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var i=e.stateNode,r=e.memoizedProps.style,o=r!=null&&r.hasOwnProperty("display")?r.display:null;i.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(s){Fe(e,e.return,s)}jc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Ae=!0}catch(s){Fe(e,e.return,s)}break;case 18:try{var l=e.stateNode;t?qf(l,!0):qf(e.stateNode,!1)}catch(s){Fe(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Fc(e,t);break;default:Fc(e,t)}}function jc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:rv(n,a);break e;case 22:n.memoizedState===null&&jc(n,a);break e;default:jc(n,a)}}e=e.sibling}}function ov(e){var t=e.alternate;t!==null&&(e.alternate=null,ov(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&ms(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var $e=null,Ft=!1;function kn(e,t,n){for(n=n.child;n!==null;)lv(e,t,n),n=n.sibling}function lv(e,t,n){if(nn&&typeof nn.onCommitFiberUnmount=="function")try{nn.onCommitFiberUnmount(Eo,n)}catch{}switch(n.tag){case 26:Oe||kt(n,t),kn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Oe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Oe||kt(n,t),io(n);var a=$e,i=Ft;Pa(n.type)&&($e=n.stateNode,Ft=!1),kn(e,t,n),Xv(n.stateNode,n.type,n.memoizedProps),$e=a,Ft=i;break;case 5:Oe||kt(n,t),io(n);case 6:if(n.tag===6&&io(n),a=$e,i=Ft,$e=null,kn(e,t,n),$e=a,Ft=i,$e!==null)if(Ft)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(n.stateNode),Ae=!0}catch(r){Fe(n,t,r)}else try{$e.removeChild(n.stateNode),Ae=!0}catch(r){Fe(n,t,r)}break;case 18:$e!==null&&(Ft?(e=$e,Vf(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),br(e)):Vf($e,n.stateNode));break;case 4:a=$e,i=Ft,$e=n.stateNode.containerInfo,Ft=!0,kn(e,t,n),$e=a,Ft=i;break;case 0:case 11:case 14:case 15:Ia(2,n,t),Oe||Ia(4,n,t),kn(e,t,n);break;case 1:Oe||(kt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Wm(n,t,a)),kn(e,t,n);break;case 21:kn(e,t,n);break;case 22:Oe=(a=Oe)||n.memoizedState!==null,kn(e,t,n),Oe=a;break;case 30:kt(n,t),kn(e,t,n);break;case 7:Oe||kt(n,t),kn(e,t,n);break;default:kn(e,t,n)}}function sv(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{br(e)}catch(n){Fe(t,t.return,n)}}}function uv(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{br(e)}catch(n){Fe(t,t.return,n)}}function Px(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Nf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Nf),t;default:throw Error(z(435,e.tag))}}function gl(e,t){var n=Px(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var i=ny.bind(null,e,a);a.then(i,i)}})}function Ot(e,t,n){var a=t.deletions;if(a!==null)for(var i=0;i<a.length;i++){var r=a[i],o=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 27:if(Pa(s.type)){$e=s.stateNode,Ft=!1;break e}break;case 5:$e=s.stateNode,Ft=!1;break e;case 3:case 4:$e=s.stateNode.containerInfo,Ft=!0;break e}s=s.return}if($e===null)throw Error(z(160));lv(o,l,r),$e=null,Ft=!1,o=r.alternate,o!==null&&(o.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)cv(t,e,n),t=t.sibling}var Cn=null;function cv(e,t,n){var a=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var r=0;r<a.length;r++){var o=a[r];o.ref.impl=o.nextImpl}Ot(t,e,n),_t(e),i&4&&(Ia(3,e,e.return),Ro(3,e),Ia(5,e,e.return));break;case 1:Ot(t,e,n),_t(e),i&512&&(Oe||a===null||kt(a,a.return)),i&64&&bt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(r=Cn,Ot(t,e,n),_t(e),i&512&&(Oe||a===null||kt(a,a.return)),i&4)if(i=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(bt)e.stateNode=Hv(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=r.ownerDocument||r;t:switch(t){case"title":a=i.getElementsByTagName("title")[0],(!a||a[Mo]||a[St]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=i.createElement(t),i.head.insertBefore(a,i.querySelector("head > title"))),Nt(a,t,n),a[St]=e,yt(a),t=a;break e;case"link":if(r=Wf("link","href",i).get(t+(n.href||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break t}}a=i.createElement(t),Nt(a,t,n),i.head.appendChild(a);break;case"meta":if(r=Wf("meta","content",i).get(t+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break t}}a=i.createElement(t),Nt(a,t,n),i.head.appendChild(a);break;default:throw Error(z(468,t))}a[St]=e,yt(a),t=a}e.stateNode=t}else bt||ad(r,e.type,e.stateNode);else e.stateNode=Kf(r,n,e.memoizedProps);else i!==n?(i===null?(t=a.stateNode,t===null||Oe||t.parentNode.removeChild(t)):i.count--,n===null?bt||ad(r,e.type,e.stateNode):Kf(r,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Uu(e,e.memoizedProps,a.memoizedProps);break;case 27:Ot(t,e,n),_t(e),i&512&&(Oe||a===null||kt(a,a.return)),a!==null&&i&4&&Uu(e,e.memoizedProps,a.memoizedProps);break;case 5:if(r=On,On=!1,Ot(t,e,n),On=r,_t(e),i&512&&(Oe||a===null||kt(a,a.return)),e.flags&32){t=e.stateNode;try{sr(t,""),Ae=!0}catch(u){Fe(e,e.return,u)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Uu(e,t,a!==null?a.memoizedProps:t)),i&1024&&(ju=!0);break;case 6:if(Ot(t,e,n),_t(e),i&4){if(e.stateNode===null)throw Error(z(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Ae=!0}catch(u){Fe(e,e.return,u)}}break;case 3:if(Ae=!1,Ll=null,r=Cn,Cn=wo(t.containerInfo),Ot(t,e,n),Cn=r,_t(e),i&4&&a!==null&&a.memoizedState.isDehydrated)try{br(t.containerInfo)}catch(u){Fe(e,e.return,u)}ju&&(ju=!1,dv(e)),Ae=!1;break;case 4:i=On,On=bt,a=Bh(),r=Cn,Cn=wo(e.stateNode.containerInfo),Ot(t,e,n),_t(e),Cn=r,Ae&&Xr&&(os=!0),Ae=a,On=i;break;case 12:Ot(t,e,n),_t(e);break;case 31:Ot(t,e,n),_t(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,gl(e,t)));break;case 13:Ot(t,e,n),_t(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Ms=tn()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,gl(e,t)));break;case 22:r=e.memoizedState!==null,o=a!==null&&a.memoizedState!==null;var l=bt,s=Oe,d=On;bt=l||r,On=d||r,Oe=s||o,Ot(t,e,n),Oe=s,On=d,bt=l,_t(e),i&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||a===null||o||bt||Oe||(t=o||Oe,n=bt,a=Oe,bt=r||bt,Oe=t,ba(e,2),bt=n,Oe=a),!r&&On||Fc(e,r)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,gl(e,n))));break;case 19:Ot(t,e,n),_t(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,gl(e,t)));break;case 30:i&512&&(Oe||a===null||kt(a,a.return)),i=Bh(),r=Xr,o=(n&335544064)===n,l=e.memoizedProps,Xr=o&&pa(l.default,l.update)!=="none",Ot(t,e,n),_t(e),o&&a!==null&&Ae&&(e.flags|=4),Xr=r,Ae=i;break;case 21:break;case 7:i&512&&(Oe||a===null||kt(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:Ot(t,e,n),_t(e)}}function _t(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Jm(a)){n=a;break}a=a.return}a=null;for(var i=e.return;i!==null;){if(qd(i)){var r=i.stateNode;a===null?a=[r]:a.push(r)}if(Vd(i))break;i=i.return}var o=a;if(n==null)throw Error(z(160));switch(n.tag){case 27:var l=n.stateNode,s=Fu(e);is(e,s,l,o);break;case 5:var d=n.stateNode;n.flags&32&&(sr(d,""),n.flags&=-33);var u=Fu(e);is(e,u,d,o);break;case 3:case 4:var c=n.stateNode.containerInfo,p=Fu(e);Rc(e,p,c,o);break;default:throw Error(z(161))}}catch(h){Fe(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function dv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;dv(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,vr=!0,t.reset(),vr=!1),e=e.sibling}}function Oi(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)pv(t,e),t=t.sibling;else av(t,!1)}function pv(e,t){var n=e.alternate;if(n===null)Oc(e,!1);else switch(e.tag){case 3:if(Uc=_n=!1,Ef(),Oi(t,e),!_n&&!os){if(e=Un,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var i=e[a+1];Fv(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Uc=!0}Un=null;break;case 5:Oi(t,e);break;case 4:a=_n,_n=!1,Oi(t,e),_n&&(os=!0),_n=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Oc(e,!1):Oi(t,e));break;case 30:a=_n,i=Ef(),_n=!1,Oi(t,e),_n&&(e.flags|=4);var r=e.memoizedProps,o=e.stateNode;t=oa(r,o),o=oa(n.memoizedProps,o);var l=pa(r.default,r.update);l==="none"?t=!1:(r=n.memoizedState,n.memoizedState=null,n=e.child,It=0,t=Pd(e,n,t,o,l,r,!0),It!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(dr(e,e.memoizedProps.onUpdate),Un=i):i!==null&&(i.push.apply(i,Un),Un=i),_n=(e.flags&32)!==0?!0:a;break;default:Oi(t,e)}}function Ln(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)iv(e,t.alternate,t),t=t.sibling}function ba(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:Ia(4,n,n.return),ba(n,a);break;case 1:kt(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount=="function"&&Wm(n,n.return,i),ba(n,a);break;case 27:(a&2)!==0&&Xv(n.stateNode,n.type,n.memoizedProps);case 5:kt(n,n.return),n.tag!==5&&n.tag!==27||io(n),ba(n,a);break;case 6:io(n);break;case 26:kt(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||Oe||i.parentNode.removeChild(i),ba(n,a);break;case 22:n.memoizedState===null&&ba(n,a);break;case 30:kt(n,n.return),ba(n,a);break;case 7:kt(n,n.return);default:ba(n,a)}e=e.sibling}}function Sn(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,i=e,r=t,o=r.flags,l=(n&1)!==0;switch(r.tag){case 0:case 11:case 15:Sn(i,r,n),Ro(4,r);break;case 1:if(Sn(i,r,n),a=r,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(u){Fe(a,a.return,u)}if(a=r,i=a.updateQueue,i!==null){var s=a.stateNode;try{var d=i.shared.hiddenCallbacks;if(d!==null)for(i.shared.hiddenCallbacks=null,i=0;i<d.length;i++)rm(d[i],s)}catch(u){Fe(a,a.return,u)}}l&&o&64&&Km(r),Hn(r,r.return);break;case 27:(n&2)!==0&&$m(r);case 5:r.tag!==5&&r.tag!==27||Cf(r),Sn(i,r,n),l&&a===null&&o&4&&Bc(r),Hn(r,r.return);break;case 6:Cf(r);break;case 26:s=r.stateNode,r.memoizedState!==null||s===null||bt||ad(wo(s.ownerDocument),r.type,s),Sn(i,r,n),l&&a===null&&o&4&&Bc(r),Hn(r,r.return);break;case 12:Sn(i,r,n);break;case 31:Sn(i,r,n),l&&o&4&&sv(i,r);break;case 13:Sn(i,r,n),l&&o&4&&uv(i,r);break;case 22:r.memoizedState===null&&Sn(i,r,n),Hn(r,r.return);break;case 30:Sn(i,r,n),Hn(r,r.return);break;case 7:Hn(r,r.return);default:Sn(i,r,n)}t=t.sibling}}function Gd(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&zo(n))}function Yd(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&zo(e))}function dn(e,t,n,a){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)hv(e,t,n,a),t=t.sibling;else i&&nv(t)}function hv(e,t,n,a){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Bl(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:dn(e,t,n,a),r&2048&&Ro(9,t);break;case 1:dn(e,t,n,a);break;case 3:dn(e,t,n,a),i&&Uc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&zo(r)));break;case 12:if(r&2048){dn(e,t,n,a),r=t.stateNode;try{var o=t.memoizedProps,l=o.id,s=o.onPostCommit;typeof s=="function"&&s(l,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(d){Fe(t,t.return,d)}}else dn(e,t,n,a);break;case 31:dn(e,t,n,a);break;case 13:dn(e,t,n,a);break;case 23:break;case 22:o=t.stateNode,l=t.alternate,t.memoizedState!==null?(i&&l!==null&&l.memoizedState===null&&Bl(l),o._visibility&2?dn(e,t,n,a):ro(e,t)):(i&&l!==null&&l.memoizedState!==null&&Bl(t),o._visibility&2?dn(e,t,n,a):(o._visibility|=2,Li(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),r&2048&&Gd(l,t);break;case 24:dn(e,t,n,a),r&2048&&Yd(t.alternate,t);break;case 30:i&&(r=t.alternate,r!==null&&(Gn(r.child,!0),Gn(t.child,!0))),dn(e,t,n,a);break;default:dn(e,t,n,a)}}function Li(e,t,n,a,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,o=t,l=n,s=a,d=o.flags;switch(o.tag){case 0:case 11:case 15:Li(r,o,l,s,i),Ro(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState!==null?u._visibility&2?Li(r,o,l,s,i):ro(r,o):(u._visibility|=2,Li(r,o,l,s,i)),i&&d&2048&&Gd(o.alternate,o);break;case 24:Li(r,o,l,s,i),i&&d&2048&&Yd(o.alternate,o);break;default:Li(r,o,l,s,i)}t=t.sibling}}function ro(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,i=a.flags;switch(a.tag){case 22:ro(n,a),i&2048&&Gd(a.alternate,a);break;case 24:ro(n,a),i&2048&&Yd(a.alternate,a);break;default:ro(n,a)}t=t.sibling}}var $a=8192;function Ka(e,t,n){if(e.subtreeFlags&$a)for(e=e.child;e!==null;)fv(e,t,n),e=e.sibling}function fv(e,t,n){switch(e.tag){case 26:Ka(e,t,n),e.flags&$a&&(e.memoizedState!==null?Xy(n,Cn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&$f(n,e)));break;case 5:Ka(e,t,n),e.flags&$a&&(e=e.stateNode,(t&335544128)===t&&$f(n,e));break;case 3:case 4:var a=Cn;Cn=wo(e.stateNode.containerInfo),Ka(e,t,n),Cn=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=$a,$a=16777216,Ka(e,t,n),$a=a):Ka(e,t,n));break;case 30:if((e.flags&$a)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var i=e.stateNode;i.paired=null,$t===null&&($t=new Map),$t.set(a,i)}Ka(e,t,n);break;default:Ka(e,t,n)}}function gv(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ir(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];xt=a,vv(a,e)}gv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)mv(e),e=e.sibling}function mv(e){switch(e.tag){case 0:case 11:case 15:Ir(e),e.flags&2048&&Ia(9,e,e.return);break;case 3:Ir(e);break;case 12:Ir(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Rl(e)):Ir(e);break;default:Ir(e)}}function Rl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];xt=a,vv(a,e)}gv(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ia(8,t,t.return),Rl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Rl(t));break;default:Rl(t)}e=e.sibling}}function vv(e,t){for(;xt!==null;){var n=xt;switch(n.tag){case 0:case 11:case 15:Ia(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:zo(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,xt=a;else e:for(n=e;xt!==null;){a=xt;var i=a.sibling,r=a.return;if(ov(a),a===n){xt=null;break e}if(i!==null){i.return=r,xt=i;break e}xt=r}}}var Gx={getCacheForType:function(e){var t=Ct(ut),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ct(ut).controller.signal}},Yx=typeof WeakMap=="function"?WeakMap:Map,Me=0,Ve=null,we=null,ke=0,He=0,Kt=null,Aa=!1,Sr=!1,Qd=!1,ca=0,nt=0,Va=0,oi=0,ls=0,en=0,cr=0,oo=null,jt=null,Ic=!1,Ms=0,bv=0,ss=1/0,us=null,Oa=null,et=0,En=null,fi=null,Pn=0,Vc=0,qc=null,xv=null,ar=null,ir=null,rr=null,lo=0,Ol=null;function rn(){return(Me&2)!==0&&ke!==0?ke&-ke:ue.T!==null?Zd():Sg()}function yv(){if(en===0)if((ke&536870912)===0||ve){var e=nl;nl<<=1,(nl&3932160)===0&&(nl=262144),en=e}else en=536870912;return e=Tt.current,e!==null&&(e.flags|=32),en}function dr(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=Iv(oa(e.memoizedProps,n))),ir===null&&(ir=[]),ir.push(t.bind(null,a))}}function qt(e,t,n){(e===Ve&&(He===2||He===9)||e.cancelPendingCommit!==null)&&(pr(e,0),Ea(e,ke,en,!1)),To(e,n),((Me&2)===0||e!==Ve)&&(e===Ve&&((Me&2)===0&&(oi|=n),nt===4&&Ea(e,ke,en,!1)),Qn(e))}function wv(e,t,n){if((Me&6)!==0)throw Error(z(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||No(e,t),i=a?Zx(e,t):Iu(e,t,!0),r=a;do{if(i===0){Sr&&!a&&Ea(e,t,0,!1);break}else{if(n=e.current.alternate,r&&!Qx(n)){i=Iu(e,t,!1),r=!1;continue}if(i===2){if(r=t,e.errorRecoveryDisabledLanes&r)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){t=o;e:{var l=e;i=oo;var s=l.current.memoizedState.isDehydrated;if(s&&(pr(l,o).flags|=256),o=Iu(l,o,!1),o!==2&&o!==6){if(Qd&&!s){l.errorRecoveryDisabledLanes|=r,oi|=r,i=4;break e}r=jt,jt=i,r!==null&&(jt===null?jt=r:jt.push.apply(jt,r))}i=o}if(r=!1,i!==2)continue}}if(i===1){pr(e,0),Ea(e,t,0,!0);break}e:{switch(a=e,r=i,r){case 0:case 1:throw Error(z(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Ea(a,t,en,!Aa);break e;case 2:jt=null;break;case 3:case 5:break;default:throw Error(z(329))}if((t&62914560)===t&&(i=Ms+300-tn(),10<i)){if(Ea(a,t,en,!Aa),gs(a,0,!0)!==0)break e;Pn=t,a.timeoutHandle=Wd(Tf.bind(null,a,n,jt,us,Ic,t,en,oi,cr,Aa,r,"Throttled",-0,0),i);break e}Tf(a,n,jt,us,Ic,t,en,oi,cr,Aa,r,null,-0,0)}}break}while(!0);Qn(e)}function Tf(e,t,n,a,i,r,o,l,s,d,u,c,p,h){e.timeoutHandle=-1;var y=t.subtreeFlags,x=(r&335544064)===r;if(c=null,(x||y&8192||(y&16785408)===16785408)&&(c={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:jn},$t=null,fv(t,r,c),x&&(y=c,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(y.count++,y.waitingForViewTransition=!0,y=ko.bind(y),x.finished.then(y,y))),y=(r&62914560)===r?Ms-tn():(r&4194048)===r?bv-tn():0,y=Zy(c,y),y!==null)){Pn=r,e.cancelPendingCommit=y(Df.bind(null,e,t,r,n,a,i,o,l,s,d,u,c,null,p,h)),Ea(e,r,o,!d);return}Df(e,t,r,n,a,i,o,l,s,d,u,c)}function Qx(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],r=i.getSnapshot;i=i.value;try{if(!on(r(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ea(e,t,n,a){t=bg(e,t),t&=~ls,t&=~oi,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var i=t;0<i;){var r=31-an(i),o=1<<r;a[r]=-1,i&=~o}n!==0&&yg(e,n,t)}function Ds(){return(Me&6)===0?(Oo(0,!1),!1):!0}function Xd(){if(we!==null){if(He===0)var e=we.return;else e=we,na=xi=null,zd(e),er=null,go=0,e=we;for(;e!==null;)Zm(e.alternate,e),e=e.return;we=null}}function pr(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,gy(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Pn=0,Xd(),Ve=e,we=n=aa(e.current,null),ke=t,He=0,Kt=null,Aa=!1,Sr=No(e,t),Qd=!1,cr=en=ls=oi=Va=nt=0,jt=oo=null,Ic=!1,ca=bg(e,t),ys(),n}function kv(e,t){me=null,ue.H=ts,t===wr||t===Ss?(t=ef(),He=3):t===Sd?(t=ef(),He=4):He=t===Fd?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Kt=t,we===null&&(nt=1,ns(e,mn(t,e.current)))}function Sv(){var e=Tt.current;return e===null?!0:(ke&4194048)===ke?zt===null:(ke&62914560)===ke||(ke&536870912)!==0?e===zt:!1}function Cv(){var e=ue.H;return ue.H=ts,e===null?ts:e}function Av(){var e=ue.A;return ue.A=Gx,e}function cs(){nt=4,Aa||(ke&4194048)!==ke&&Tt.current!==null||(Sr=!0),(Va&134217727)===0&&(oi&134217727)===0||Ve===null||Ea(Ve,ke,en,!1)}function Iu(e,t,n){var a=Me;Me|=2;var i=Cv(),r=Av();(Ve!==e||ke!==t)&&(us=null,pr(e,t)),t=!1;var o=nt;e:do try{if(He!==0&&we!==null){var l=we,s=Kt;switch(He){case 8:Xd(),o=6;break e;case 3:case 2:case 9:case 6:Tt.current===null&&(t=!0);var d=He;if(He=0,Kt=null,Zi(e,l,s,d),n&&Sr){o=0;break e}break;default:d=He,He=0,Kt=null,Zi(e,l,s,d)}}Xx(),o=nt;break}catch(u){kv(e,u)}while(!0);return t&&e.shellSuspendCounter++,na=xi=null,Me=a,ue.H=i,ue.A=r,we===null&&(Ve=null,ke=0,ys()),o}function Xx(){for(;we!==null;)Ev(we)}function Zx(e,t){var n=Me;Me|=2;var a=Cv(),i=Av();Ve!==e||ke!==t?(us=null,ss=tn()+500,pr(e,t)):Sr=No(e,t);e:do try{if(He!==0&&we!==null){t=we;var r=Kt;t:switch(He){case 1:He=0,Kt=null,Zi(e,t,r,1);break;case 2:case 9:if($h(r)){He=0,Kt=null,Mf(t);break}t=function(){He!==2&&He!==9||Ve!==e||(He=7),Qn(e)},r.then(t,t);break e;case 3:He=7;break e;case 4:He=5;break e;case 7:$h(r)?(He=0,Kt=null,Mf(t)):(He=0,Kt=null,Zi(e,t,r,7));break;case 5:var o=null;switch(we.tag){case 26:o=we.memoizedState;case 5:case 27:var l=we;if(o?Wv(o):l.stateNode.complete){He=0,Kt=null;var s=l.sibling;if(s!==null)we=s;else{var d=l.return;d!==null?(we=d,zs(d)):we=null}break t}}He=0,Kt=null,Zi(e,t,r,5);break;case 6:He=0,Kt=null,Zi(e,t,r,6);break;case 8:Xd(),nt=6;break e;default:throw Error(z(462))}}Kx();break}catch(u){kv(e,u)}while(!0);return na=xi=null,ue.H=a,ue.A=i,Me=n,we!==null?0:(Ve=null,ke=0,ys(),nt)}function Kx(){for(;we!==null&&!hb();)Ev(we)}function Ev(e){var t=Xm(e.alternate,e,ca);e.memoizedProps=e.pendingProps,t===null?zs(e):we=t}function Mf(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=vf(n,t,t.pendingProps,t.type,void 0,ke);break;case 11:t=vf(n,t,t.pendingProps,t.type.render,t.ref,ke);break;case 5:zd(t);var a=t;a===wt&&(ve?(Xl(a),a.tag===5&&a.stateNode!=null&&(Ze=a.stateNode)):(Xl(a),ve=!0));default:Zm(n,t),t=we=Kg(t,ca),t=Xm(n,t,ca)}e.memoizedProps=e.pendingProps,t===null?zs(e):we=t}function Zi(e,t,n,a){na=xi=null,zd(t),er=null,go=0;var i=t.return;try{if(Hx(e,i,t,n,ke)){nt=1,ns(e,mn(n,e.current)),we=null;return}}catch(r){if(i!==null)throw we=i,r;nt=1,ns(e,mn(n,e.current)),we=null;return}t.flags&32768?(ve||a===1?e=!0:Sr||(ke&536870912)!==0?e=!1:(Aa=e=!0,(a===2||a===9||a===3||a===6)&&(a=Tt.current,a!==null&&a.tag===13&&(a.flags|=16384))),Nv(t,e)):zs(t)}function zs(e){var t=e;do{if((t.flags&32768)!==0){Nv(t,Aa);return}e=t.return;var n=Ix(t.alternate,t,ca);if(n!==null){we=n;return}if(t=t.sibling,t!==null){we=t;return}we=t=e}while(t!==null);nt===0&&(nt=5)}function Nv(e,t){do{var n=Vx(e.alternate,e);if(n!==null){n.flags&=32767,we=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){we=e;return}we=e=n}while(e!==null);nt=6,we=null}function Df(e,t,n,a,i,r,o,l,s,d,u,c){e.cancelPendingCommit=null;do Bs();while(et!==0);if((Me&6)!==0)throw Error(z(327));if(t!==null){if(t===e.current)throw Error(z(177));e===Ve&&(we=Ve=null,ke=0),fi=t,En=e,Pn=n,qc=i,xv=a,Wx(e,t,n,o,l,s,c)}}function Wx(e,t,n,a,i,r,o){var l=t.lanes|t.childLanes;if(Vc=l,l|=vd,Sb(e,n,l,a,i,r),ir=null,(n&335544064)===n?(rr=Ax(e),a=10262):(rr=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,ay(ql,function(){return Qc(),null})):(e.callbackNode=null,e.callbackPriority=0),rs=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=ue.T,ue.T=null,i=De.p,De.p=2,r=Me,Me|=4;try{qx(e,t,n)}finally{Me=r,De.p=i,ue.T=a}}et=1,rs?ar=wy(o,e.containerInfo,rr,Pc,Gc,$x,Yc,Qc,Jx,null,null):(Pc(),Gc(),Yc())}function Jx(e){if(et!==0){var t=En.onRecoverableError;t(e,{componentStack:null})}}function $x(){et===3&&(et=0,pv(fi,En),et=4)}function Pc(){if(et===1){et=0;var e=En,t=fi,n=Pn,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=ue.T,ue.T=null;var i=De.p;De.p=2;var r=Me;Me|=4;try{Xr=os=!1,cv(t,e,n),n=Wc;var o=Vg(e.containerInfo),l=n.focusedElem,s=n.selectionRange;if(o!==l&&l&&l.ownerDocument&&Ig(l.ownerDocument.documentElement,l)){if(s!==null&&md(l)){var d=s.start,u=s.end;if(u===void 0&&(u=d),"selectionStart"in l)l.selectionStart=d,l.selectionEnd=Math.min(u,l.value.length);else{var c=l.ownerDocument||document,p=c&&c.defaultView||window;if(p.getSelection){var h=p.getSelection(),y=l.textContent.length,x=Math.min(s.start,y),C=s.end===void 0?x:Math.min(s.end,y);!h.extend&&x>C&&(o=C,C=x,x=o);var f=Gh(l,x),m=Gh(l,C);if(f&&m&&(h.rangeCount!==1||h.anchorNode!==f.node||h.anchorOffset!==f.offset||h.focusNode!==m.node||h.focusOffset!==m.offset)){var g=c.createRange();g.setStart(f.node,f.offset),h.removeAllRanges(),x>C?(h.addRange(g),h.extend(m.node,m.offset)):(g.setEnd(m.node,m.offset),h.addRange(g))}}}}for(c=[],h=l;h=h.parentNode;)h.nodeType===1&&c.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<c.length;l++){var v=c[l];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}vr=!!Kc,Wc=Kc=null}finally{Me=r,De.p=i,ue.T=a}}e.current=t,et=2}}function Gc(){if(et===2){et=0;var e=En,t=fi,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=ue.T,ue.T=null;var a=De.p;De.p=2;var i=Me;Me|=4;try{iv(e,t.alternate,t)}finally{Me=i,De.p=a,ue.T=n}}et=3}}function Yc(){if(et===4||et===3){et=0;var e=ar;ar=null,fb();var t=En,n=fi,a=Pn,i=xv,r=(a&335544064)===a?10262:10256;if((n.subtreeFlags&r)!==0||(n.flags&r)!==0?et=5:(et=0,fi=En=null,Tv(t,t.pendingLanes)),r=t.pendingLanes,r===0&&(Oa=null),cd(a),n=n.stateNode,nn&&typeof nn.onCommitFiberRoot=="function")try{nn.onCommitFiberRoot(Eo,n,void 0,(n.current.flags&128)===128)}catch{}if(i!==null){n=ue.T,r=De.p,De.p=2,ue.T=null;try{for(var o=t.onRecoverableError,l=0;l<i.length;l++){var s=i[l];o(s.value,{componentStack:s.stack})}}finally{ue.T=n,De.p=r}}if(i=ir,o=rr,rr=null,i!==null&&(ir=null,o===null&&(o=[]),e!==null))for(s=0;s<i.length;s++)n=(0,i[s])(o),n!==void 0&&e.finished.finally(n);(Pn&3)!==0&&Bs(),Qn(t),r=t.pendingLanes,(a&261930)!==0&&(r&42)!==0?t===Ol?lo++:(lo=0,Ol=t):(lo=0,Ol=null),Oo(0,!1)}}function Tv(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,zo(t)))}function Bs(){return ar!==null&&(ar.skipTransition(),ar=null),Pc(),Gc(),Yc(),Qc()}function Qc(){if(et!==5)return!1;var e=En,t=Vc;Vc=0;var n=cd(Pn),a=ue.T,i=De.p;try{De.p=32>n?32:n,ue.T=null,n=qc,qc=null;var r=En,o=Pn;if(et=0,fi=En=null,Pn=0,(Me&6)!==0)throw Error(z(331));var l=Me;if(Me|=4,mv(r.current),hv(r,r.current,o,n),Me=l,Oo(0,!1),nn&&typeof nn.onPostCommitFiberRoot=="function")try{nn.onPostCommitFiberRoot(Eo,r)}catch{}return!0}finally{De.p=i,ue.T=a,Tv(e,t)}}function zf(e,t,n){t=mn(n,t),t=Ec(e.stateNode,t,2),e=za(e,t,2),e!==null&&(To(e,2),Qn(e))}function Fe(e,t,n){if(e.tag===3)zf(e,e,n);else for(;t!==null;){if(t.tag===3){zf(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Oa===null||!Oa.has(a))){e=mn(n,e),n=qm(2),a=za(t,n,2),a!==null&&(Pm(n,a,t,e),To(a,2),Qn(a));break}}t=t.return}}function Vu(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new Yx;var i=new Set;a.set(t,i)}else i=a.get(t),i===void 0&&(i=new Set,a.set(t,i));i.has(n)||(Qd=!0,i.add(n),e=ey.bind(null,e,t,n),t.then(e,e))}function ey(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ve===e&&(ke&n)===n&&((nt===4||nt===3&&(ke&62914560)===ke&&300>tn()-Ms)&&(Me&2)===0?pr(e,0):ls|=n,cr===ke&&(cr=0)),Qn(e)}function Mv(e,t){t===0&&(t=xg()),e=bi(e,t),e!==null&&(To(e,t),Qn(e))}function ty(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Mv(e,n)}function ny(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(z(314))}a!==null&&a.delete(t),Mv(e,n)}function ay(e,t){return sd(e,t)}var hr=null,Hi=null,Xc=!1,ds=!1,qu=!1,Na=0;function Qn(e){e!==Hi&&e.next===null&&(Hi===null?hr=Hi=e:Hi=Hi.next=e),ds=!0,Xc||(Xc=!0,ry())}function Oo(e,t){if(!qu&&ds){qu=!0;do for(var n=!1,a=hr;a!==null;){if(!t)if(e!==0){var i=a.pendingLanes;if(i===0)var r=0;else{var o=a.suspendedLanes,l=a.pingedLanes;r=(1<<31-an(42|e)+1)-1,r&=i&~(o&~l),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,Bf(a,r))}else r=ke,r=gs(a,a===Ve?r:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(r&3)===0||No(a,r)||(n=!0,Bf(a,r));a=a.next}while(n);qu=!1}}function iy(){Dv()}function Dv(){ds=Xc=!1;var e=0;Na!==0&&fy()&&(e=Na);for(var t=tn(),n=null,a=hr;a!==null;){var i=a.next,r=zv(a,t);r===0?(a.next=null,n===null?hr=i:n.next=i,i===null&&(Hi=n)):(n=a,(e!==0||(r&3)!==0)&&(ds=!0)),a=i}et!==0&&et!==5||Oo(e,!1),Na!==0&&(Na=0)}function zv(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,i=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var o=31-an(r),l=1<<o,s=i[o];s===-1?((l&n)===0||(l&a)!==0)&&(i[o]=kb(l,t)):s<=t&&(e.expiredLanes|=l),r&=~l}if(t=Ve,n=ke,n=gs(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(He===2||He===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&wu(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||No(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&wu(a),cd(n)){case 2:case 8:n=mg;break;case 32:n=ql;break;case 268435456:n=vg;break;default:n=ql}return a=Bv.bind(null,e),n=sd(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&wu(a),e.callbackPriority=2,e.callbackNode=null,2}function Bv(e,t){if(et!==0&&et!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Bs()&&e.callbackNode!==n)return null;var a=ke;return a=gs(e,e===Ve?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(wv(e,a,t),zv(e,tn()),e.callbackNode!=null&&e.callbackNode===n?Bv.bind(null,e):null)}function Bf(e,t){if(Bs())return null;wv(e,t,!0)}function ry(){my(function(){(Me&6)!==0?sd(gg,iy):Dv()})}function Zd(){if(Na===0){var e=ci;e===0&&(e=tl,tl<<=1,(tl&261888)===0&&(tl=256)),Na=e}return Na}function Rf(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:kl(e)}function oy(e,t,n,a,i){if(t==="submit"&&n&&n.stateNode===i){var r=Rf((i[Gt]||null).action),o=a.submitter;o&&(t=(t=o[Gt]||null)?Rf(t.formAction):o.getAttribute("formAction"),t!==null&&(r=t,o=null));var l=new vs("action","action",null,a,i);e.push({event:l,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Na!==0){var s=new FormData(i,o);Cc(n,{pending:!0,data:s,method:i.method,action:r},null,s)}}else typeof r=="function"&&(l.preventDefault(),s=new FormData(i,o),Cc(n,{pending:!0,data:s,method:i.method,action:r},r,s))},currentTarget:i}]})}}for(ml=0;ml<hc.length;ml++)vl=hc[ml],Of=vl.toLowerCase(),_f=vl[0].toUpperCase()+vl.slice(1),Nn(Of,"on"+_f);var vl,Of,_f,ml;Nn(Pg,"onAnimationEnd");Nn(Gg,"onAnimationIteration");Nn(Yg,"onAnimationStart");Nn("dblclick","onDoubleClick");Nn("focusin","onFocus");Nn("focusout","onBlur");Nn(vx,"onTransitionRun");Nn(bx,"onTransitionStart");Nn(xx,"onTransitionCancel");Nn(Qg,"onTransitionEnd");lr("onMouseEnter",["mouseout","mouseover"]);lr("onMouseLeave",["mouseout","mouseover"]);lr("onPointerEnter",["pointerout","pointerover"]);lr("onPointerLeave",["pointerout","pointerover"]);mi("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));mi("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));mi("onBeforeInput",["compositionend","keypress","textInput","paste"]);mi("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));mi("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));mi("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ly=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(bo));function Rv(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],i=a.event;a=a.listeners;e:{var r=void 0;if(t)for(var o=a.length-1;0<=o;o--){var l=a[o],s=l.instance,d=l.currentTarget;if(l=l.listener,s!==r&&i.isPropagationStopped())break e;r=l,i.currentTarget=d;try{r(i)}catch(u){Gl(u)}i.currentTarget=null,r=s}else for(o=0;o<a.length;o++){if(l=a[o],s=l.instance,d=l.currentTarget,l=l.listener,s!==r&&i.isPropagationStopped())break e;r=l,i.currentTarget=d;try{r(i)}catch(u){Gl(u)}i.currentTarget=null,r=s}}}}function ye(e,t){var n=t[Th];n===void 0&&(n=t[Th]=new Set);var a=e+"__bubble";n.has(a)||(Ov(t,e,2,!1),n.add(a))}function Pu(e,t,n){var a=0;t&&(a|=4),Ov(n,e,a,t)}var bl="_reactListening"+Math.random().toString(36).slice(2);function Kd(e){if(!e[bl]){e[bl]=!0,Ag.forEach(function(n){n!=="selectionchange"&&(ly.has(n)||Pu(n,!1,e),Pu(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[bl]||(t[bl]=!0,Pu("selectionchange",!1,t))}}function Ov(e,t,n,a){switch(i1(t)){case 2:var i=$y;break;case 8:i=e2;break;default:i=ap}n=i.bind(null,t,n,e),i=void 0,!uc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Gu(e,t,n,a,i){var r=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var l=a.stateNode.containerInfo;if(l===i)break;if(o===4)for(o=a.return;o!==null;){var s=o.tag;if((s===3||s===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;l!==null;){if(o=ei(l),o===null)return;if(s=o.tag,s===5||s===6||s===26||s===27){a=r=o;continue e}l=l.parentNode}}a=a.return}Rg(function(){var d=r,u=pd(n),c=[];e:{var p=Xg.get(e);if(p!==void 0){var h=vs,y=e;switch(e){case"keypress":if(Cl(n)===0)break e;case"keydown":case"keyup":h=Qb;break;case"focusin":y="focus",h=Nu;break;case"focusout":y="blur",h=Nu;break;case"beforeblur":case"afterblur":h=Nu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Lh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=_b;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Jb;break;case Pg:case Gg:case Yg:h=Ub;break;case Qg:h=ex;break;case"scroll":case"scrollend":h=Rb;break;case"wheel":h=nx;break;case"copy":case"cut":case"paste":h=jb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Uh;break;case"submit":h=Kb;break;case"toggle":case"beforetoggle":h=ix}var x=(t&4)!==0,C=!x&&(e==="scroll"||e==="scrollend"),f=x?p!==null?p+"Capture":null:p;x=[];for(var m=d,g;m!==null;){var v=m;if(g=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||g===null||f===null||(v=uo(m,f),v!=null&&x.push(xo(m,v,g))),C)break;m=m.return}0<x.length&&(p=new h(p,y,null,n,u),c.push({event:p,listeners:x}))}}if((t&7)===0){e:{if(h=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",h&&n!==sc&&(y=n.relatedTarget||n.fromElement)&&(ei(y)||y[xr]))break e;(p||h)&&(y=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,p?(h=n.relatedTarget||n.toElement,p=d,h=h?ei(h):null,h!==null&&(C=Ao(h),x=h.tag,h!==C||x!==5&&x!==27&&x!==6)&&(h=null)):(p=null,h=d),p!==h&&(x=Lh,v="onMouseLeave",f="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(x=Uh,v="onPointerLeave",f="onPointerEnter",m="pointer"),C=p==null?y:Yr(p),g=h==null?y:Yr(h),y=new x(v,m+"leave",p,n,u),y.target=C,y.relatedTarget=g,v=null,ei(u)===d&&(x=new x(f,m+"enter",h,n,u),x.target=g,x.relatedTarget=C,v=x),C=v,x=p&&h?Ku(p,h,sy):null,p!==null&&Lf(c,y,p,x,!1),h!==null&&C!==null&&Lf(c,C,h,x,!0)))}e:{if(p=d?Yr(d):window,h=p.nodeName&&p.nodeName.toLowerCase(),h==="select"||h==="input"&&p.type==="file")var k=Vh;else if(Ih(p))if(Fg)k=fx;else{k=px;var N=dx}else h=p.nodeName,!h||h.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?d&&dd(d.elementType)&&(k=Vh):k=hx;if(k&&(k=k(e,d))){Ug(c,k,n,u);break e}N&&N(e,p,d)}switch(N=d?Yr(d):window,e){case"focusin":(Ih(N)||N.contentEditable==="true")&&(qi=N,dc=d,Wr=null);break;case"focusout":Wr=dc=qi=null;break;case"mousedown":pc=!0;break;case"contextmenu":case"mouseup":case"dragend":pc=!1,Yh(c,n,u);break;case"selectionchange":if(mx)break;case"keydown":case"keyup":Yh(c,n,u)}var A;if(gd)e:{switch(e){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else Vi?Lg(e,n)&&(T="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(_g&&n.locale!=="ko"&&(Vi||T!=="onCompositionStart"?T==="onCompositionEnd"&&Vi&&(A=Og()):(Sa=u,hd="value"in Sa?Sa.value:Sa.textContent,Vi=!0)),N=ps(d,T),0<N.length&&(T=new Hh(T,e,null,n,u),c.push({event:T,listeners:N}),A?T.data=A:(A=Hg(n),A!==null&&(T.data=A)))),(A=ox?lx(e,n):sx(e,n))&&(T=ps(d,"onBeforeInput"),0<T.length&&(N=new Hh("onBeforeInput","beforeinput",null,n,u),c.push({event:N,listeners:T}),N.data=A)),oy(c,e,d,n,u)}Rv(c,t)})}function xo(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ps(e,t){for(var n=t+"Capture",a=[];e!==null;){var i=e,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=uo(e,n),i!=null&&a.unshift(xo(e,i,r)),i=uo(e,t),i!=null&&a.push(xo(e,i,r))),e.tag===3)return a;e=e.return}return[]}function sy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Lf(e,t,n,a,i){for(var r=t._reactName,o=[];n!==null&&n!==a;){var l=n,s=l.alternate,d=l.stateNode;if(l=l.tag,s!==null&&s===a)break;l!==5&&l!==26&&l!==27||d===null||(s=d,i?(d=uo(n,r),d!=null&&o.unshift(xo(n,d,s))):i||(d=uo(n,r),d!=null&&o.push(xo(n,d,s)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var uy=/\r\n?/g,cy=/\u0000|\uFFFD/g;function Hf(e){return(typeof e=="string"?e:""+e).replace(uy,`
`).replace(cy,"")}function _v(e,t){return t=Hf(t),Hf(e)===t}function Ue(e,t,n,a,i,r){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||sr(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&sr(e,""+a);else return;break;case"className":il(e,"class",a);break;case"tabIndex":il(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":il(e,n,a);break;case"style":Bg(e,a,r);return;case"data":if(t!=="object"){il(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=kl(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(t!=="input"&&Ue(e,t,"name",i.name,i,null),Ue(e,t,"formEncType",i.formEncType,i,null),Ue(e,t,"formMethod",i.formMethod,i,null),Ue(e,t,"formTarget",i.formTarget,i,null)):(Ue(e,t,"encType",i.encType,i,null),Ue(e,t,"method",i.method,i,null),Ue(e,t,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=kl(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=jn);return;case"onScroll":a!=null&&ye("scroll",e);return;case"onScrollEnd":a!=null&&ye("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(z(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=kl(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":ye("beforetoggle",e),ye("toggle",e),wl(e,"popover",a);break;case"xlinkActuate":$n(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":$n(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":$n(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":$n(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":$n(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":$n(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":$n(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":$n(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":$n(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":wl(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=zb.get(n)||n,wl(e,n,a);else return}Ae=!0}function Zc(e,t,n,a,i,r){switch(n){case"style":Bg(e,a,r);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(z(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(z(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")sr(e,a);else if(typeof a=="number"||typeof a=="bigint")sr(e,""+a);else return;break;case"onScroll":a!=null&&ye("scroll",e);return;case"onScrollEnd":a!=null&&ye("scrollend",e);return;case"onClick":a!=null&&(e.onclick=jn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Eg.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),r=n.slice(2,i?n.length-7:void 0),t=e[Gt]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(r,t,i),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(r,a,i);break e}Ae=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):wl(e,n,a)}return}Ae=!0}function Nt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",e),ye("load",e);var a=!1,i=!1,r;for(r in n)if(n.hasOwnProperty(r)){var o=n[r];if(o!=null)switch(r){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Ue(e,t,r,o,n,null)}}i&&Ue(e,t,"srcSet",n.srcSet,n,null),a&&Ue(e,t,"src",n.src,n,null);return;case"input":ye("invalid",e);var l=r=o=i=null,s=null,d=null;for(a in n)if(n.hasOwnProperty(a)){var u=n[a];if(u!=null)switch(a){case"name":i=u;break;case"type":o=u;break;case"checked":s=u;break;case"defaultChecked":d=u;break;case"value":r=u;break;case"defaultValue":l=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(z(137,t));break;default:Ue(e,t,a,u,n,null)}}Mg(e,r,l,s,d,o,i,!1);return;case"select":ye("invalid",e),a=o=r=null;for(i in n)if(n.hasOwnProperty(i)&&(l=n[i],l!=null))switch(i){case"value":r=l;break;case"defaultValue":o=l;break;case"multiple":a=l;default:Ue(e,t,i,l,n,null)}t=r,n=o,e.multiple=!!a,t!=null?Wi(e,!!a,t,!1):n!=null&&Wi(e,!!a,n,!0);return;case"textarea":ye("invalid",e),r=i=a=null;for(o in n)if(n.hasOwnProperty(o)&&(l=n[o],l!=null))switch(o){case"value":a=l;break;case"defaultValue":i=l;break;case"children":r=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(z(91));break;default:Ue(e,t,o,l,n,null)}zg(e,a,i,r);return;case"option":for(s in n)if(n.hasOwnProperty(s)&&(a=n[s],a!=null))switch(s){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Ue(e,t,s,a,n,null)}return;case"dialog":ye("beforetoggle",e),ye("toggle",e),ye("cancel",e),ye("close",e);break;case"iframe":case"object":ye("load",e);break;case"video":case"audio":for(a=0;a<bo.length;a++)ye(bo[a],e);break;case"image":ye("error",e),ye("load",e);break;case"details":ye("toggle",e);break;case"embed":case"source":case"link":ye("error",e),ye("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(d in n)if(n.hasOwnProperty(d)&&(a=n[d],a!=null))switch(d){case"children":case"dangerouslySetInnerHTML":throw Error(z(137,t));default:Ue(e,t,d,a,n,null)}return;default:if(dd(t)){for(u in n)n.hasOwnProperty(u)&&(a=n[u],a!==void 0&&Zc(e,t,u,a,n,void 0));return}}for(l in n)n.hasOwnProperty(l)&&(a=n[l],a!=null&&Ue(e,t,l,a,n,null))}var dy={};function py(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,o=null,l=null,s=null,d=null,u=null;for(h in n){var c=n[h];if(n.hasOwnProperty(h)&&c!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":s=c;default:a.hasOwnProperty(h)||Ue(e,t,h,null,a,c)}}for(var p in a){var h=a[p];if(c=n[p],a.hasOwnProperty(p)&&(h!=null||c!=null))switch(p){case"type":h!==c&&(Ae=!0),r=h;break;case"name":h!==c&&(Ae=!0),i=h;break;case"checked":h!==c&&(Ae=!0),d=h;break;case"defaultChecked":h!==c&&(Ae=!0),u=h;break;case"value":h!==c&&(Ae=!0),o=h;break;case"defaultValue":h!==c&&(Ae=!0),l=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(z(137,t));break;default:h!==c&&Ue(e,t,p,h,a,c)}}lc(e,o,l,s,d,u,r,i);return;case"select":h=o=l=p=null;for(r in n)if(s=n[r],n.hasOwnProperty(r)&&s!=null)switch(r){case"value":break;case"multiple":h=s;default:a.hasOwnProperty(r)||Ue(e,t,r,null,a,s)}for(i in a)if(r=a[i],s=n[i],a.hasOwnProperty(i)&&(r!=null||s!=null))switch(i){case"value":r!==s&&(Ae=!0),p=r;break;case"defaultValue":r!==s&&(Ae=!0),l=r;break;case"multiple":r!==s&&(Ae=!0),o=r;default:r!==s&&Ue(e,t,i,r,a,s)}t=l,n=o,a=h,p!=null?Wi(e,!!n,p,!1):!!a!=!!n&&(t!=null?Wi(e,!!n,t,!0):Wi(e,!!n,n?[]:"",!1));return;case"textarea":h=p=null;for(l in n)if(i=n[l],n.hasOwnProperty(l)&&i!=null&&!a.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:Ue(e,t,l,null,a,i)}for(o in a)if(i=a[o],r=n[o],a.hasOwnProperty(o)&&(i!=null||r!=null))switch(o){case"value":i!==r&&(Ae=!0),p=i;break;case"defaultValue":i!==r&&(Ae=!0),h=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(z(91));break;default:i!==r&&Ue(e,t,o,i,a,r)}Dg(e,p,h);return;case"option":for(var y in n)if(p=n[y],n.hasOwnProperty(y)&&p!=null&&!a.hasOwnProperty(y))switch(y){case"selected":e.selected=!1;break;default:Ue(e,t,y,null,a,p)}for(s in a)if(p=a[s],h=n[s],a.hasOwnProperty(s)&&p!==h&&(p!=null||h!=null))switch(s){case"selected":p!==h&&(Ae=!0),e.selected=p&&typeof p!="function"&&typeof p!="symbol";break;default:Ue(e,t,s,p,a,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)p=n[x],n.hasOwnProperty(x)&&p!=null&&!a.hasOwnProperty(x)&&Ue(e,t,x,null,a,p);for(d in a)if(p=a[d],h=n[d],a.hasOwnProperty(d)&&p!==h&&(p!=null||h!=null))switch(d){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(z(137,t));break;default:Ue(e,t,d,p,a,h)}return;default:if(dd(t)){for(var C in n)p=n[C],n.hasOwnProperty(C)&&p!==void 0&&!a.hasOwnProperty(C)&&Zc(e,t,C,void 0,a,p);for(u in a)p=a[u],h=n[u],!a.hasOwnProperty(u)||p===h||p===void 0&&h===void 0||Zc(e,t,u,p,a,h);return}}for(var f in n)p=n[f],n.hasOwnProperty(f)&&p!=null&&!a.hasOwnProperty(f)&&Ue(e,t,f,null,a,p);for(c in a)p=a[c],h=n[c],!a.hasOwnProperty(c)||p===h||p==null&&h==null||Ue(e,t,c,p,a,h)}function Uf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var i=n[a],r=i.transferSize,o=i.initiatorType,l=i.duration;if(r&&l&&Uf(o)){for(o=0,l=i.responseEnd,a+=1;a<n.length;a++){var s=n[a],d=s.startTime;if(d>l)break;var u=s.transferSize,c=s.initiatorType;u&&Uf(c)&&(s=s.responseEnd,o+=u*(s<l?1:(l-d)/(s-d)))}if(--a,t+=8*(r+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Kc=null,Wc=null;function yo(e){return e.nodeType===9?e:e.ownerDocument}function Ff(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Lv(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Hv(e,t,n,a){return n=yo(n).createElement(e),n[St]=a,n[Gt]=t,Nt(n,e,t),yt(n),n}function Jc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Yu=null;function fy(){var e=window.event;return e&&e.type==="popstate"?e===Yu?!1:(Yu=e,!0):(Yu=null,!1)}var Wd=typeof setTimeout=="function"?setTimeout:void 0,gy=typeof clearTimeout=="function"?clearTimeout:void 0,jf=typeof Promise=="function"?Promise:void 0,If=typeof requestAnimationFrame=="function"?requestAnimationFrame:Wd,my=typeof queueMicrotask=="function"?queueMicrotask:typeof jf<"u"?function(e){return jf.resolve(null).then(e).catch(vy)}:Wd;function vy(e){setTimeout(function(){throw e})}function Pa(e){return e==="head"}function Vf(e,t){var n=t,a=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(i),br(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")Xu(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Xu(n);for(var r=n.firstChild;r;){var o=r.nextSibling,l=r.nodeName;r[Mo]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=o}}else n==="body"&&Xu(e.ownerDocument.body);n=i}while(n);br(t)}function qf(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function Uv(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var i=a=0;i<t.length;i++){var r=t[i];0<r.width&&0<r.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Fv(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function jv(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function $c(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return jv(t,n,e)}function by(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return jv(t,n,e)}function xy(e){return e.documentElement.clientHeight}function yy(e){this.addEventListener("load",e),this.addEventListener("error",e)}function wy(e,t,n,a,i,r,o,l,s){var d=t.nodeType===9?t:t.ownerDocument;try{var u=d.startViewTransition({update:function(){var p=d.defaultView,h=p.navigation&&p.navigation.transition,y=d.fonts.status;a();var x=[];if(y==="loaded"&&(xy(d),d.fonts.status==="loading"&&x.push(d.fonts.ready)),y=x.length,e!==null)for(var C=e.suspenseyImages,f=0,m=0;m<C.length;m++){var g=C[m];if(!g.complete){var v=g.getBoundingClientRect();if(0<v.bottom&&0<v.right&&v.top<p.innerHeight&&v.left<p.innerWidth){if(f+=Jv(g),f>Hl){x.length=y;break}g=new Promise(yy.bind(g)),x.push(g)}}}if(0<x.length)return p=Promise.race([Promise.all(x),new Promise(function(k){return setTimeout(k,500)})]).then(i,i),(h?Promise.allSettled([h.finished,p]):p).then(r,r);if(i(),h)return h.finished.then(r,r);r()},types:n});d.__reactViewTransition=u;var c=[];return u.ready.then(function(){for(var p=d.documentElement.getAnimations({subtree:!0}),h=0;h<p.length;h++){var y=p[h],x=y.effect,C=x.pseudoElement;if(C!=null&&C.startsWith("::view-transition")){c.push(y),y=x.getKeyframes();for(var f=C=void 0,m=!0,g=0;g<y.length;g++){var v=y[g],k=v.width;if(C===void 0)C=k;else if(C!==k){m=!1;break}if(k=v.height,f===void 0)f=k;else if(f!==k){m=!1;break}delete v.width,delete v.height,v.transform==="none"&&delete v.transform}m&&C!==void 0&&f!==void 0&&(x.setKeyframes(y),m=getComputedStyle(x.target,x.pseudoElement),m.width!==C||m.height!==f)&&(m=y[0],m.width=C,m.height=f,m=y[y.length-1],m.width=C,m.height=f,x.setKeyframes(y))}}o()},function(p){d.__reactViewTransition===u&&(d.__reactViewTransition=null);try{if(typeof p=="object"&&p!==null)switch(p.name){case"InvalidStateError":(p.message==="View transition was skipped because document visibility state is hidden."||p.message==="Skipping view transition because document visibility state has become hidden."||p.message==="Skipping view transition because viewport size changed."||p.message==="Transition was aborted because of invalid state")&&(p=null)}p!==null&&s(p)}finally{a(),i(),o()}}),u.finished.finally(function(){for(var p=0;p<c.length;p++)c[p].cancel();d.__reactViewTransition===u&&(d.__reactViewTransition=null),l()}),u}catch{return a(),i(),o(),null}}function ti(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}ti.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:qe({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};ti.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],i=0;i<n.length;i++){var r=n[i].effect;r!==null&&r.target===e&&r.pseudoElement===t&&a.push(n[i])}return a};ti.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Iv(e){return{name:e,group:new ti("group",e),imagePair:new ti("image-pair",e),old:new ti("old",e),new:new ti("new",e)}}function ln(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ln.prototype.addEventListener=function(e,t,n){var a=null,i=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(Vv(r,e,t,n)===-1){var o=this,l=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(l=function(s){o.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),a!==null&&(i=o.removeEventListener.bind(o,e,t,n),a.addEventListener("abort",i,{once:!0}),i=a.removeEventListener.bind(a,"abort",i)),a=fr(n),r.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:l,cleanup:i}),Pt(this._fragmentFiber.child,!1,ky,e,l,a)}this._eventListeners=r}};function ky(e,t,n,a){return pt(e).addEventListener(t,n,a),!1}ln.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=Vv(a,e,t,n),t!==-1)){var i=a[t];n=i.attachedListener;var r=i.cleanup;i=fr(i.optionsOrUseCapture),Pt(this._fragmentFiber.child,!1,Sy,e,n,i),a.splice(t,1),r!==null&&r()}};function Sy(e,t,n,a){return pt(e).removeEventListener(t,n,a),!1}function fr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Pf(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Vv(e,t,n,a){if(e.length===0)return-1;a=Pf(a);for(var i=0;i<e.length;i++){var r=e[i];if(r.type===t&&r.listener===n&&Pf(r.optionsOrUseCapture)===a)return i}return-1}ln.prototype.dispatchEvent=function(e){var t=gi(this._fragmentFiber);if(t===null)return!0;t=pt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var i=0;i<n.length;i++){var r=n[i];a.addEventListener(r.type,r.attachedListener,fr(r.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(i=0;i<n.length;i++)r=n[i],a.removeEventListener(r.type,r.attachedListener,fr(r.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};ln.prototype.focus=function(e){Pt(this._fragmentFiber.child,!0,qv,e,void 0,void 0)};function qv(e,t){return e.tag===6?!1:(e=pt(e),_y(e,t))}ln.prototype.focusLast=function(e){var t=[];Pt(this._fragmentFiber.child,!0,Jd,t,void 0,void 0);for(var n=t.length-1;0<=n&&!qv(t[n],e);n--);};function Jd(e,t){return t.push(e),!1}ln.prototype.blur=function(){var e=gi(this._fragmentFiber);e!==null&&(e=pt(e),e=yo(e).activeElement,e!==null&&Pt(this._fragmentFiber.child,!1,Cy,e,void 0,void 0))};function Cy(e,t){return e.tag===6?!1:(e=pt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}ln.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Pt(this._fragmentFiber.child,!1,Ay,e,void 0,void 0)};function Ay(e,t){return e.tag===6||(e=pt(e),t.observe(e)),!1}ln.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Pt(this._fragmentFiber.child,!1,Ey,e,void 0,void 0);for(var n=t=0;n<An.length;n++){var a=An[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):An[t++]=a}An.length=t}};function Ey(e,t){return e.tag===6||(e=pt(e),t.unobserve(e)),!1}var An=[],Qu=!1;function Ny(e,t,n){An.push({fragmentInstance:e,observer:t,instance:n}),Qu||(Qu=!0,Ly(function(){Qu=!1;var a=An;An=[];for(var i=0;i<a.length;i++){var r=a[i];r.observer.unobserve(r.instance)}}))}ln.prototype.getClientRects=function(){var e=[];return Pt(this._fragmentFiber.child,!1,Ty,e,void 0,void 0),e};function Ty(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=pt(e),t.push.apply(t,e.getClientRects());return!1}ln.prototype.getRootNode=function(e){var t=gi(this._fragmentFiber);return t===null?this:pt(t).getRootNode(e)};ln.prototype.compareDocumentPosition=function(e){var t=gi(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Pt(this._fragmentFiber.child,!1,Jd,n,void 0,void 0);var a=pt(t);if(n.length===0){if(n=a,kh(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=a=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=dg(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=pt(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=pt(n[0]),i=pt(n[n.length-1]);var r=kh(this._fragmentFiber)?t.parentElement:a;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),l=i.compareDocumentPosition(e),s=o&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=a&&r&&o&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||r&&i===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!r&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||My(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function My(e,t,n,a,i){var r=ei(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){n=!0;break e}r=r.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=i.ownerDocument,i===r||i===r.documentElement||i===r.body;e:{for(r=t,t=gi(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===n)&&(t=Ku(n,r,Sh),t===null?t=!1:(Pt(t,!0,rb,r,n),r=Ui,Ui=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===a)&&(t=Ku(a,r,Sh),t===null?t=!1:(Pt(t,!0,ob,r,a),r=Ui,Zu=Ui=null,t=r!==null)),t):!1}function Gf(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ln.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(z(566));var t=[];Pt(this._fragmentFiber.child,!1,Jd,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=dg(this._fragmentFiber);if(a=n?a[1]||a[0]||gi(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=pt(a),Gf(e,n);return}if(a=pt(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var i=t[a];i.tag===6?(i=pt(i),Gf(i,n)):pt(i).scrollIntoView(e),a+=n?-1:1}};function Dy(e,t){return e=pt(e),Pv(e,t),!1}function Pv(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Gv(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.addEventListener(i.type,i.attachedListener,fr(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){for(var o=0,l=0;l<An.length;l++){var s=An[l];(s.fragmentInstance!==t||s.observer!==r||s.instance!==e)&&(An[o++]=s)}An.length=o,r.observe(e)}),Pv(e,t))}function zy(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.removeEventListener(i.type,i.attachedListener,fr(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){typeof r.rootMargin=="string"?Ny(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function ed(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":ed(n),ms(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function By(e,t,n,a){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Mo])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=bn(e.nextSibling),e===null)break}return null}function Ry(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=bn(e.nextSibling),e===null))return null;return e}function Yv(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=bn(e.nextSibling),e===null))return null;return e}function td(e){return e.data==="$?"||e.data==="$~"}function $d(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Oy(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function bn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var nd=null;function Yf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return bn(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Qf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function _y(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function Ly(e){If(function(){If(function(t){return e(t)})})}function Qv(e,t,n){switch(t=yo(n),e){case"html":if(e=t.documentElement,!e)throw Error(z(452));return e;case"head":if(e=t.head,!e)throw Error(z(453));return e;case"body":if(e=t.body,!e)throw Error(z(454));return e;default:throw Error(z(451))}}function Xv(e,t,n){for(var a in n){var i=n[a];n.hasOwnProperty(a)&&i!=null&&Ue(e,t,a,null,dy,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===jn&&(e.onclick=null),ms(e)}function Xu(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ms(e)}var xn=new Map,Xf=new Set;function wo(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var ha=De.d;De.d={f:Hy,r:Uy,D:Fy,C:jy,L:Iy,m:Vy,X:Py,S:qy,M:Gy};function Hy(){var e=ha.f(),t=Ds();return e||t}function Uy(e){var t=yr(e);t!==null&&t.tag===5&&t.type==="form"?Bm(t):ha.r(e)}var Cr=typeof document>"u"?null:document;function Zv(e,t,n){var a=Cr;if(a&&typeof t=="string"&&t){var i=gn(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),Xf.has(i)||(Xf.add(i),e={rel:e,crossOrigin:n,href:t},a.querySelector(i)===null&&(t=a.createElement("link"),Nt(t,"link",e),yt(t),a.head.appendChild(t)))}}function Fy(e){ha.D(e),Zv("dns-prefetch",e,null)}function jy(e,t){ha.C(e,t),Zv("preconnect",e,t)}function Iy(e,t,n){ha.L(e,t,n);var a=Cr;if(a&&e&&t){var i='link[rel="preload"][as="'+gn(t)+'"]';t==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+gn(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+gn(n.imageSizes)+'"]')):i+='[href="'+gn(e)+'"]';var r=i;switch(t){case"style":r=gr(e);break;case"script":r=Ar(e)}if(!(xn.has(r)||(e=qe({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),xn.set(r,e),a.querySelector(i)!==null||t==="style"&&a.querySelector(_o(r))||t==="script"&&a.querySelector(Lo(r))))){var o=a.createElement("link");Nt(o,"link",e),t==="style"&&(o[Pl]=!0,o.onload=o.onerror=function(){Cg(o)}),yt(o),a.head.appendChild(o)}}}function Vy(e,t){ha.m(e,t);var n=Cr;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+gn(a)+'"][href="'+gn(e)+'"]',r=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Ar(e)}if(!xn.has(r)&&(e=qe({rel:"modulepreload",href:e},t),xn.set(r,e),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Lo(r)))return}a=n.createElement("link"),Nt(a,"link",e),yt(a),n.head.appendChild(a)}}}function qy(e,t,n){ha.S(e,t,n);var a=Cr;if(a&&e){var i=Ki(a).hoistableStyles,r=gr(e);t=t||"default";var o=i.get(r);if(!o){var l={loading:0,preload:null};if(o=a.querySelector(_o(r)))l.loading=5;else{e=qe({rel:"stylesheet",href:e,"data-precedence":t},n),(n=xn.get(r))&&ep(e,n);var s=o=a.createElement("link");yt(s),Nt(s,"link",e),s._p=new Promise(function(d,u){s.onload=d,s.onerror=u}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,_l(o,t,a)}o={type:"stylesheet",instance:o,count:1,state:l},i.set(r,o)}}}function Py(e,t){ha.X(e,t);var n=Cr;if(n&&e){var a=Ki(n).hoistableScripts,i=Ar(e),r=a.get(i);r||(r=n.querySelector(Lo(i)),r||(e=qe({src:e,async:!0},t),(t=xn.get(i))&&tp(e,t),r=n.createElement("script"),yt(r),Nt(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function Gy(e,t){ha.M(e,t);var n=Cr;if(n&&e){var a=Ki(n).hoistableScripts,i=Ar(e),r=a.get(i);r||(r=n.querySelector(Lo(i)),r||(e=qe({src:e,async:!0,type:"module"},t),(t=xn.get(i))&&tp(e,t),r=n.createElement("script"),yt(r),Nt(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function Zf(e,t,n,a){var i=(i=Ta.current)?wo(i):null;if(!i)throw Error(z(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=gr(n.href),t=Ki(i).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=gr(n.href);var r=Ki(i).hoistableStyles,o=r.get(e);if(o||(i=i.ownerDocument||i,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,o),(r=i.querySelector(_o(e)))?r._p||(o.instance=r,o.state.loading=5):(r=xn.get(e),r||(r={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},xn.set(e,r)),Yy(i,e,r,o.state))),t&&a===null)throw Error(z(528,""));return o}if(t&&a!==null)throw Error(z(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Ar(n),t=Ki(i).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(z(444,e))}}function gr(e){return'href="'+gn(e)+'"'}function _o(e){return'link[rel="stylesheet"]['+e+"]"}function Kv(e){return qe({},e,{"data-precedence":e.precedence,precedence:null})}function Yy(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Pl]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[Pl]=!0,t.onload=t.onerror=Cg.bind(null,t),Nt(t,"link",n),yt(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function Ar(e){return'[src="'+gn(e)+'"]'}function Lo(e){return"script[async]"+e}function Kf(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+gn(n.href)+'"]');if(a)return t.instance=a,yt(a),a;var i=qe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),yt(a),Nt(a,"style",i),_l(a,n.precedence,e),t.instance=a;case"stylesheet":i=gr(n.href);var r=e.querySelector(_o(i));if(r)return t.state.loading|=4,t.instance=r,yt(r),r;a=Kv(n),(i=xn.get(i))&&ep(a,i),r=(e.ownerDocument||e).createElement("link"),yt(r);var o=r;return o._p=new Promise(function(l,s){o.onload=l,o.onerror=s}),Nt(r,"link",a),t.state.loading|=4,_l(r,n.precedence,e),t.instance=r;case"script":return r=Ar(n.src),(i=e.querySelector(Lo(r)))?(t.instance=i,yt(i),i):(a=n,(i=xn.get(r))&&(a=qe({},n),tp(a,i)),e=e.ownerDocument||e,i=e.createElement("script"),yt(i),Nt(i,"link",a),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(z(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,_l(a,n.precedence,e));return t.instance}function _l(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,r=i,o=0;o<a.length;o++){var l=a[o];if(l.dataset.precedence===t)r=l;else if(r!==i)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function ep(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function tp(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Ll=null;function Wf(e,t,n){if(Ll===null){var a=new Map,i=Ll=new Map;i.set(n,a)}else i=Ll,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var r=n[i];if(!(r[Mo]||r[St]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var o=r.getAttribute(t)||"";o=e+o;var l=a.get(o);l?l.push(r):a.set(o,[r])}}return a}function ad(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Qy(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Jf(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Wv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Jv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function $f(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Jv(t),e.suspenseyImages.push(t)),e=Ky.bind(e),t.decode().then(e,e))}function Xy(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=gr(a.href),r=t.querySelector(_o(i));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=ko.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=r,yt(r);return}r=t.ownerDocument||t,a=Kv(a),(i=xn.get(i))&&ep(a,i),r=r.createElement("link"),yt(r);var o=r;o._p=new Promise(function(l,s){o.onload=l,o.onerror=s}),Nt(r,"link",a),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=ko.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Hl=0;function Zy(e,t){return e.stylesheets&&e.count===0&&Ul(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&Ul(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&Hl===0&&(Hl=62500*hy());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Ul(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Hl?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function $v(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Ul(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function ko(){this.count--,$v(this)}function Ky(){this.imgCount--,$v(this)}var hs=null;function Ul(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,hs=new Map,t.forEach(Wy,e),hs=null,ko.call(e))}function Wy(e,t){if(!(t.state.loading&4)){var n=hs.get(e);if(n)var a=n.get(null);else{n=new Map,hs.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var o=i[r];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(n.set(o.dataset.precedence,o),a=o)}a&&n.set(null,a)}i=t.instance,o=i.getAttribute("data-precedence"),r=n.get(o)||a,r===a&&n.set(null,i),n.set(o,i),this.count++,a=ko.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),r?r.parentNode.insertBefore(i,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var mr={$$typeof:Fn,Provider:null,Consumer:null,_currentValue:ni,_currentValue2:ni,_threadCount:0};function Jy(e,t,n,a,i,r,o,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ku(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ku(0),this.hiddenUpdates=ku(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function e1(e,t,n,a,i,r,o,l,s,d,u,c){return e=new Jy(e,t,n,o,s,d,u,c,l),t=1,r===!0&&(t|=24),r=Vt(3,null,null,t),e.current=r,r.stateNode=e,t=wd(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:a,isDehydrated:n,cache:t},Cd(r),e}function t1(e){return e?(e=Yi,e):Yi}function n1(e,t,n,a,i,r){i=t1(i),a.context===null?a.context=i:a.pendingContext=i,a=Da(t),a.payload={element:n},r=r===void 0?null:r,r!==null&&(a.callback=r),n=za(e,a,t),n!==null&&(qt(n,e,t),$r(n,e,t))}function eg(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function np(e,t){eg(e,t),(e=e.alternate)&&eg(e,t)}function a1(e){if(e.tag===13||e.tag===31){var t=bi(e,67108864);t!==null&&qt(t,e,67108864),np(e,67108864)}}function tg(e){if(e.tag===13||e.tag===31){var t=rn();t=ud(t);var n=bi(e,t);n!==null&&qt(n,e,t),np(e,t)}}var vr=!0;function $y(e,t,n,a){var i=ue.T;ue.T=null;var r=De.p;try{De.p=2,ap(e,t,n,a)}finally{De.p=r,ue.T=i}}function e2(e,t,n,a){var i=ue.T;ue.T=null;var r=De.p;try{De.p=8,ap(e,t,n,a)}finally{De.p=r,ue.T=i}}function ap(e,t,n,a){if(vr){var i=id(a);if(i===null)Gu(e,t,a,fs,n),ng(e,a);else if(n2(i,e,t,n,a))a.stopPropagation();else if(ng(e,a),t&4&&-1<t2.indexOf(e)){for(;i!==null;){var r=yr(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var o=Wa(r.pendingLanes);if(o!==0){var l=r;for(l.pendingLanes|=2,l.entangledLanes|=2;o;){var s=1<<31-an(o);l.entanglements[1]|=s,o&=~s}Qn(r),(Me&6)===0&&(ss=tn()+500,Oo(0,!1))}}break;case 31:case 13:l=bi(r,2),l!==null&&qt(l,r,2),Ds(),np(r,2)}if(r=id(a),r===null&&Gu(e,t,a,fs,n),r===i)break;i=r}i!==null&&a.stopPropagation()}else Gu(e,t,a,null,n)}}function id(e){return e=pd(e),ip(e)}var fs=null;function ip(e){if(fs=null,e=ei(e),e!==null){var t=Ao(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=sg(t),e!==null)return e;e=null}else if(n===31){if(e=ug(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fs=e,null}function i1(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(gb()){case gg:return 2;case mg:return 8;case ql:case mb:return 32;case vg:return 268435456;default:return 32}default:return 32}}var rd=!1,_a=null,La=null,Ha=null,So=new Map,Co=new Map,wa=[],t2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ng(e,t){switch(e){case"focusin":case"focusout":_a=null;break;case"dragenter":case"dragleave":La=null;break;case"mouseover":case"mouseout":Ha=null;break;case"pointerover":case"pointerout":So.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Co.delete(t.pointerId)}}function Vr(e,t,n,a,i,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:r,targetContainers:[i]},t!==null&&(t=yr(t),t!==null&&a1(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function n2(e,t,n,a,i){switch(t){case"focusin":return _a=Vr(_a,e,t,n,a,i),!0;case"dragenter":return La=Vr(La,e,t,n,a,i),!0;case"mouseover":return Ha=Vr(Ha,e,t,n,a,i),!0;case"pointerover":var r=i.pointerId;return So.set(r,Vr(So.get(r)||null,e,t,n,a,i)),!0;case"gotpointercapture":return r=i.pointerId,Co.set(r,Vr(Co.get(r)||null,e,t,n,a,i)),!0}return!1}function r1(e){var t=ei(e.target);if(t!==null){var n=Ao(t);if(n!==null){if(t=n.tag,t===13){if(t=sg(n),t!==null){e.blockedOn=t,Nh(e.priority,function(){tg(n)});return}}else if(t===31){if(t=ug(n),t!==null){e.blockedOn=t,Nh(e.priority,function(){tg(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Fl(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=id(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);sc=a,n.target.dispatchEvent(a),sc=null}else return t=yr(n),t!==null&&a1(t),e.blockedOn=n,!1;t.shift()}return!0}function ag(e,t,n){Fl(e)&&n.delete(t)}function a2(){rd=!1,_a!==null&&Fl(_a)&&(_a=null),La!==null&&Fl(La)&&(La=null),Ha!==null&&Fl(Ha)&&(Ha=null),So.forEach(ag),Co.forEach(ag)}function xl(e,t){e.blockedOn===t&&(e.blockedOn=null,rd||(rd=!0,ht.unstable_scheduleCallback(ht.unstable_NormalPriority,a2)))}var yl=null;function ig(e){yl!==e&&(yl=e,ht.unstable_scheduleCallback(ht.unstable_NormalPriority,function(){yl===e&&(yl=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],i=e[t+2];if(typeof a!="function"){if(ip(a||n)===null)continue;break}var r=yr(n);r!==null&&(e.splice(t,3),t-=3,Cc(r,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function br(e){function t(s){return xl(s,e)}_a!==null&&xl(_a,e),La!==null&&xl(La,e),Ha!==null&&xl(Ha,e),So.forEach(t),Co.forEach(t);for(var n=0;n<wa.length;n++){var a=wa[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<wa.length&&(n=wa[0],n.blockedOn===null);)r1(n),n.blockedOn===null&&wa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],r=n[a+1],o=i[Gt]||null;if(typeof r=="function")o||ig(n);else if(o){var l=null;if(r&&r.hasAttribute("formAction")){if(i=r,o=r[Gt]||null)l=o.formAction;else if(ip(i)!==null)continue}else l=o.action;typeof l=="function"?n[a+1]=l:(n.splice(a,3),a-=3),ig(n)}}}function o1(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(o){return i=o})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function rp(e){this._internalRoot=e}Rs.prototype.render=rp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));var n=t.current,a=rn();n1(n,a,e,t,null,null)};Rs.prototype.unmount=rp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;n1(e.current,2,null,e,null,null),Ds(),t[xr]=null}};function Rs(e){this._internalRoot=e}Rs.prototype.unstable_scheduleHydration=function(e){if(e){var t=Sg();e={blockedOn:null,target:e,priority:t};for(var n=0;n<wa.length&&t!==0&&t<wa[n].priority;n++);wa.splice(n,0,e),n===0&&r1(e)}};var rg=og.version;if(rg!=="19.3.1")throw Error(z(527,rg,"19.3.1"));De.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=ib(t),e=e!==null?cg(e):null,e=e===null?null:e.stateNode,e};var i2={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ue,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(qr=__REACT_DEVTOOLS_GLOBAL_HOOK__,!qr.isDisabled&&qr.supportsFiber))try{Eo=qr.inject(i2),nn=qr}catch{}var qr;Os.createRoot=function(e,t){if(!lg(e))throw Error(z(299));var n=!1,a="",i=jm,r=Im,o=Vm;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=e1(e,1,!1,null,null,n,a,null,i,r,o,o1),e[xr]=t.current,Kd(e),new rp(t)};Os.hydrateRoot=function(e,t,n){if(!lg(e))throw Error(z(299));var a=!1,i="",r=jm,o=Im,l=Vm,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(o=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=e1(e,1,!0,t,n??null,a,i,s,r,o,l,o1),t.context=t1(null),n=t.current,a=rn(),a=ud(a),i=Da(a),i.callback=null,za(n,i,a),n=a,t.current.lanes=n,To(t,n),Qn(t),e[xr]=t.current,Kd(e),new Rs(t)};Os.version="19.3.1"});var c1=Bn((u5,u1)=>{"use strict";function s1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s1)}catch(e){console.error(e)}}s1(),u1.exports=l1()});var p1=Bn(_s=>{"use strict";var r2=Symbol.for("react.transitional.element"),o2=Symbol.for("react.fragment");function d1(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var i in t)i!=="key"&&(n[i]=t[i])}else n=t;return t=n.ref,{$$typeof:r2,type:e,key:a,ref:t!==void 0?t:null,props:n}}_s.Fragment=o2;_s.jsx=d1;_s.jsxs=d1});var Pe=Bn((d5,h1)=>{"use strict";h1.exports=p1()});var xe=ge(lt(),1),h0=ge(c1(),1);var Ee=ge(lt(),1),un=ge(lt(),1),Re=ge(lt(),1),M=ge(Pe(),1),ze=ge(Pe(),1),ot=ge(lt(),1),We=ge(Pe(),1),Be=ge(lt(),1),Ie=ge(Pe(),1),oe=ge(Pe(),1),Zn=ge(lt(),1),Qa=ge(lt(),1),K=ge(Pe(),1),at=ge(lt(),1),ne=ge(Pe(),1),ft=ge(lt(),1),$=ge(Pe(),1),b=ge(Pe(),1),G1=ge(Pe(),1),Ys=ge(lt(),1),Y1=ge(Pe(),1),Vo=ge(lt(),1),Np=ge(Pe(),1);function Tn({size:e=14,className:t}){let n=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,M.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dui-spinner ${t}`:"dui-spinner","aria-hidden":"true",focusable:"false",children:n.map((a,i)=>(0,M.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.25,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${a} 8 8)`},a))})}function f1({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})}function l2({size:e=13,className:t}){return(0,M.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,M.jsxs)("g",{transform:"rotate(180 8 8)",children:[(0,M.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})})}function hp({size:e=12,className:t}){return(0,M.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,M.jsx)("path",{d:"M12.5 2.5H3.5C2.94772 2.5 2.5 2.94772 2.5 3.5V12.5C2.5 13.0523 2.94772 13.5 3.5 13.5H12.5C13.0523 13.5 13.5 13.0523 13.5 12.5V3.5C13.5 2.94772 13.0523 2.5 12.5 2.5Z",fill:"currentColor"})})}function s2({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:5,y:1.5,width:6,height:9,rx:3}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.35 8.675C3.075 11.3 5.2 13.125 8 13.125C10.8 13.125 12.925 11.3 13.65 8.675M8 13.125V15"})]})}function kp({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.5 2.5L13.5 13.5",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M13.5 2.5L2.5 13.5",stroke:"currentColor"})]})}function Ai({size:e=12,className:t}){return(0,M.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.25 8.5L5.49732 11.7473C5.90519 12.1552 6.57263 12.1344 6.95426 11.7018L13.75 4",stroke:"currentColor"})})}function op({size:e=12,className:t}){return(0,M.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6 12L9.29289 8.70711C9.68342 8.31658 9.68342 7.68342 9.29289 7.29289L6 4",stroke:"currentColor"})})}function Ci({size:e=12,className:t}){return(0,M.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6",stroke:"currentColor"})})}function Fo({size:e=14,className:t}){return(0,M.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12 10L8.70711 6.70711C8.31658 6.31658 7.68342 6.31658 7.29289 6.70711L4 10",stroke:"currentColor"})})}function Sp({size:e=13,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 2V14",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 8H14",stroke:"currentColor"})]})}function u2({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:6.5,stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4V8.5L11 10",stroke:"currentColor"})]})}function c2({size:e=13,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.28149 3.88831H14.7187",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.41602 3.88833V2.47962C5.41602 2.29282 5.52492 2.11366 5.71876 1.98157C5.9126 1.84948 6.17551 1.77527 6.44964 1.77527H9.55053C9.82466 1.77527 10.0876 1.84948 10.2814 1.98157C10.4753 2.11366 10.5842 2.29282 10.5842 2.47962V3.88833",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.57349 3.88831L3.19366 13.2943C3.21937 13.5502 3.33952 13.7872 3.53065 13.9593C3.72178 14.1313 3.97016 14.2259 4.22729 14.2246H11.7728C12.0299 14.2259 12.2783 14.1313 12.4694 13.9593C12.6605 13.7872 12.7807 13.5502 12.8064 13.2943L13.4266 3.88831",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.44946 6.98926V11.1238",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.55054 6.98926V11.1238",stroke:"currentColor"})]})}function d2({size:e=12,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.3329 7.91346C10.3996 7.95195 10.3996 8.04818 10.3329 8.08667L6.78304 10.1362C6.71638 10.1747 6.63304 10.1266 6.63304 10.0496L6.63304 5.95055C6.63304 5.87357 6.71638 5.82546 6.78304 5.86395L10.3329 7.91346Z",stroke:"currentColor"})]})}function g1({size:e=11,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01503 8.0001L5.6964 8.0001C6.41913 8.0001 6.78049 8.0001 7.12115 7.91951C7.4232 7.84804 7.71233 7.73014 7.97821 7.57C8.27809 7.38939 8.5364 7.13669 9.05303 6.63129L11.3281 4.40564",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01221 7.9999L5.6964 7.9999C6.41913 7.9999 6.78049 7.9999 7.12115 8.08049C7.4232 8.15196 7.71233 8.26986 7.97821 8.43C8.27809 8.61061 8.5364 8.86331 9.05303 9.36871L11.3281 11.5944",stroke:"currentColor"}),(0,M.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:3.3079,r:1.56962,stroke:"currentColor"}),(0,M.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:12.6921,r:1.56962,stroke:"currentColor"})]})}function Cp({size:e=13,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:1.52075,y:4.07373,width:10.3932,height:10.3932,rx:2,stroke:"currentColor"}),(0,M.jsx)("path",{d:"M11.9792 1.53296C13.36 1.53296 14.4792 2.65225 14.4792 4.03296V9.42847C14.4792 10.3756 13.9521 11.1987 13.1755 11.6228V10.3298C13.3652 10.0787 13.4792 9.7674 13.4792 9.42847V4.03296C13.4792 3.20453 12.8077 2.53296 11.9792 2.53296H6.58374C6.27966 2.53301 5.99684 2.6235 5.7605 2.77905H4.42358C4.85652 2.03463 5.66056 1.53304 6.58374 1.53296H11.9792Z",fill:"currentColor"})]})}function p2({size:e=13,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4.29199V9.79199",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.708V11.708",stroke:"currentColor"})]})}function qs({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,M.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V13.2246C13.9996 14.0489 13.3036 14.6738 12.5 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5ZM3.5 2.32617C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H12.5C12.8004 13.6738 12.9996 13.4489 13 13.2246V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5Z",fill:"currentColor"})]})}function M1({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.5 5V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H5",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V5",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M14.5 11V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H11",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V11",stroke:"currentColor"}),(0,M.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:3,stroke:"currentColor"})]})}function Ap({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.875 3C5.875 6.33333 7.54167 8 10.875 8C7.54167 8 5.875 9.66667 5.875 13C5.875 9.66667 4.20833 8 0.875 8C4.20833 8 5.875 6.33333 5.875 3Z",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 1.55823C12.375 3.39156 13.2917 4.30823 15.125 4.30823C13.2917 4.30823 12.375 5.22489 12.375 7.05823C12.375 5.22489 11.4583 4.30823 9.625 4.30823C11.4583 4.30823 12.375 3.39156 12.375 1.55823Z",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 10.4418C12.375 11.7751 13.0417 12.4418 14.375 12.4418C13.0417 12.4418 12.375 13.1084 12.375 14.4418C12.375 13.1084 11.7083 12.4418 10.375 12.4418C11.7083 12.4418 12.375 11.7751 12.375 10.4418Z",stroke:"currentColor"})]})}function Ps({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.58727 11.8586C9.55061 11.8586 11.9529 9.45637 11.9529 6.49304C11.9529 3.5297 9.55061 1.12744 6.58727 1.12744C3.62394 1.12744 1.22168 3.5297 1.22168 6.49304C1.22168 9.45637 3.62394 11.8586 6.58727 11.8586Z",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2991 10.3933L14.7783 14.8725",stroke:"currentColor"})]})}function m1({size:e=12,className:t,filled:n=!1}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z",fill:n?"currentColor":"none",stroke:"currentColor",strokeLinejoin:"round"}),(0,M.jsx)("path",{d:"M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z",fill:"currentColor"})]})}function h2({size:e=12,className:t}){return(0,M.jsx)(R1,{size:e,className:t})}function f2({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,strokeLinecap:"round",strokeLinejoin:"round",className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8.481371 2.304371 a1.159971 1.159971 0 0 0-.962742 0 L2.547971 4.566371 a.580029 .580029 0 0 0 0 1.0614 l4.9764 2.267829 a1.159971 1.159971 0 0 0 .962829 0 l4.9764-2.262 a.580029 .580029 0 0 0 0-1.0614Z",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.199971 8 a.580029 .580029 0 0 0 .336429 .527829 l4.987971 2.267742 a1.159971 1.159971 0 0 0 .957 0 l4.9764-2.262 A.580029 .580029 0 0 0 13.800029 8",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.199971 10.899971 a.580029 .580029 0 0 0 .336429 .527829 l4.987971 2.267829 a1.159971 1.159971 0 0 0 .957 0 l4.9764-2.262 A.580029 .580029 0 0 0 13.800029 10.899971",stroke:"currentColor"})]})}function D1({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 2.5H3.5C3.23478 2.5 2.98043 2.60536 2.79289 2.79289C2.60536 2.98043 2.5 3.23478 2.5 3.5V13.5C2.5 13.7652 2.60536 14.0196 2.79289 14.2071C2.98043 14.3946 3.23478 14.5 3.5 14.5H12.5C12.7652 14.5 13.0196 14.3946 13.2071 14.2071C13.3946 14.0196 13.5 13.7652 13.5 13.5V3.5C13.5 3.23478 13.3946 2.98043 13.2071 2.79289C13.0196 2.60536 12.7652 2.5 12.5 2.5H11",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 0.5V7.5",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 5L8 7.5L10.5 5",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 11H10.5",stroke:"currentColor"})]})}function z1({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:".75 .75 14.5 14.5",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 5.71481C12.9673 8.39663 14.1182 11.5938 12.8562 12.8559C11.5942 14.1179 8.39706 12.9669 5.71518 10.2851C3.03333 7.60323 1.88236 4.40608 3.14441 3.14403C4.40644 1.882 7.6036 3.03297 10.2854 5.71481Z",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 10.2851C7.6036 12.9669 4.40644 14.1179 3.14441 12.8559C1.88236 11.5938 3.03333 8.39663 5.71518 5.71481C8.39706 3.03297 11.5942 1.882 12.8562 3.14403C14.1182 4.40608 12.9673 7.60323 10.2854 10.2851Z",stroke:"currentColor"}),(0,M.jsx)("path",{d:"M8.86291 8.0002C8.86291 8.47549 8.47762 8.86087 8.00224 8.86087C7.52694 8.86087 7.1416 8.47549 7.1416 8.0002C7.1416 7.52485 7.52694 7.13953 8.00224 7.13953C8.47762 7.13953 8.86291 7.52485 8.86291 8.0002Z",fill:"currentColor"})]})}function B1({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 3L7 8L2 13",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9 13H14",stroke:"currentColor"})]})}function g2({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.27612 1.5L4.52612 14.5",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.4739 1.5L9.72388 14.5",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.39868 5.5H14.0681",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.93188 10.5H13.6013",stroke:"currentColor"})]})}function R1({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8.85596 2.19971H4.19971C3.09514 2.19971 2.19971 3.09514 2.19971 4.19971V11.8003C2.19971 12.9049 3.09514 13.8003 4.19971 13.8003H11.8003C12.9049 13.8003 13.8003 12.9049 13.8003 11.8003V7.89893",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.7849 8.23878L13.888 2.13574",stroke:"currentColor"})]})}function m2({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99986 14.0887C11.3626 14.0887 14.0886 11.3627 14.0886 7.99998C14.0886 4.63727 11.3626 1.91125 7.99986 1.91125C4.63715 1.91125 1.91113 4.63727 1.91113 7.99998C1.91113 11.3627 4.63715 14.0887 7.99986 14.0887Z",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.34619 8H13.6538",stroke:"currentColor",strokeLinecap:"square"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99976 14.0889C9.23509 14.0889 10.1743 11.3629 10.1743 8.00006C10.1743 4.63739 9.23509 1.91138 7.99976 1.91138",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99973 14.0889C6.76445 14.0889 5.8252 11.3629 5.8252 8.00006C5.8252 4.63739 6.76445 1.91138 7.99973 1.91138",stroke:"currentColor"})]})}function O1({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.75 6.69646C5.75 6.29865 5.88196 5.90976 6.12919 5.57899C6.37643 5.24821 6.72783 4.99041 7.13896 4.83817C7.5501 4.68593 8.0025 4.6461 8.43895 4.72371C8.87541 4.80132 9.27632 4.99289 9.59099 5.27419C9.90566 5.55549 10.12 5.91388 10.2068 6.30406C10.2936 6.69423 10.249 7.09866 10.0787 7.4662C9.90843 7.83373 9.62004 8.14787 9.25003 8.36889C9.19476 8.4019 9.13803 8.43262 9.08004 8.46099C8.52566 8.73217 8 9.20817 8 9.82532",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.7416V11.7416",stroke:"currentColor"})]})}function v2({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,strokeLinecap:"round",strokeLinejoin:"round",className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:2.6,y:3.35,width:7.6,height:5.4,rx:1.8,stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.4 3.35V1.85",stroke:"currentColor"}),(0,M.jsx)("circle",{cx:5.05,cy:6.05,r:.65,fill:"currentColor"}),(0,M.jsx)("circle",{cx:7.75,cy:6.05,r:.65,fill:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.15 13.85C2.15 11.45 4 10.45 6.4 10.45C8.8 10.45 10.65 11.45 10.65 13.85",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.95 4.45H12.15C12.9 4.45 13.4 4.95 13.4 5.7V7.5C13.4 8.25 12.9 8.75 12.15 8.75H11.95",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.9 10.95C13.05 11.3 13.8 12.2 13.85 13.85",stroke:"currentColor"})]})}function b2({size:e=14,className:t}){return(0,M.jsxs)("svg",{width:e,height:e,viewBox:".5 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,M.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,M.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V7.61328L13 8.68164V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H8.32812L7.39258 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5Z",fill:"currentColor"}),(0,M.jsx)("path",{d:"M8.97212 14.3693C9.17511 14.5723 9.37811 14.7753 9.5811 14.9783C9.67012 14.8953 9.75914 14.8123 9.84815 14.7293C11.4505 13.2352 13.0528 11.7411 14.6551 10.247C14.7441 10.164 14.8331 10.081 14.9221 9.99803C14.5989 9.6748 14.2756 9.35157 13.9524 9.02834C13.8694 9.11736 13.7864 9.20637 13.7034 9.29539C12.2093 10.8977 10.7152 12.5 9.22113 14.1023C9.13813 14.1913 9.05513 14.2803 8.97212 14.3693Z",fill:"currentColor"}),(0,M.jsx)("path",{d:"M11.6323 13.7841C11.6323 14.0395 11.6323 14.295 11.6323 14.5504C11.6812 14.5523 11.7301 14.5543 11.779 14.5562C12.659 14.5913 13.539 14.6263 14.419 14.6614C14.4679 14.6633 14.5168 14.6653 14.5657 14.6672C14.5657 14.3339 14.5657 14.0006 14.5657 13.6672C14.5168 13.6692 14.4679 13.6711 14.419 13.6731C13.539 13.7081 12.659 13.7432 11.779 13.7783C11.7301 13.7802 11.6812 13.7821 11.6323 13.7841Z",fill:"currentColor"})]})}function v1(e,t,n){if(!n||n.length===0)return null;let a=Math.max(0,Math.min(t,e.length)),i=a;for(;i>0&&!/\s/.test(e[i-1]);)i-=1;let r=e.slice(i,a);if(!r)return null;let o=[...n].filter(l=>typeof l.char=="string"&&l.char.length>0).sort((l,s)=>s.char.length-l.char.length);for(let l of o)if(r.startsWith(l.char))return{trigger:l,char:l.char,startIndex:i,endIndex:a,query:r.slice(l.char.length)};return null}function yi(e,t){if(!e)return 0;let n=e.toLowerCase();if(!n)return 0;if(n===t)return 100;if(n.startsWith(t))return 82;let a=n.indexOf(t);if(a>0){let c=n[a-1];return c===" "||c==="/"||c==="-"||c==="_"||c==="."?68-Math.min(12,a):52-Math.min(20,a)}let i=0,r=0,o=0,l=-1,s=-1;for(let c=0;c<n.length&&i<t.length;c+=1)n[c]===t[i]?(l===-1&&(l=c),s=c,i+=1,r+=1,r>o&&(o=r)):r=0;if(i<t.length)return 0;let d=Math.max(1,s-l+1),u=t.length/d;return Math.round(14+u*14+Math.min(10,o*2))}function x2(e,t){let n=t.trim().toLowerCase();if(!n)return 1;let a=[yi(e.label,n)*1,yi(e.value,n)*.92,yi(e.secondaryLabel,n)*.78,yi(e.description,n)*.65,yi(e.meta,n)*.55,yi(e.group,n)*.45,yi(e.id,n)*.5];return Math.max(...a)}function Hs(e){if(e.length===0)return{sections:[],flatItems:[],hasGroups:!1};let t=!1,n=new Map,a=[],i="\0__ungrouped__";for(let l of e){let s=typeof l.group=="string"?l.group.trim():"";s&&(t=!0);let d=s||i,u=n.get(d);u||(u=[],n.set(d,u),a.push(d)),u.push(l)}let r=[],o=[];for(let l of a){let s=n.get(l)??[],d=[];for(let u of s){let c=o.length;o.push(u),d.push({item:u,flatIndex:c})}r.push({group:l===i?null:l,items:d})}return{sections:r,flatItems:o,hasGroups:t}}function y2(e,t){let n=t.trim();if(!n)return[...e];let a=[];return e.forEach((i,r)=>{let o=x2(i,n);o>0&&a.push({item:i,score:o,index:r})}),a.sort((i,r)=>r.score-i.score||i.index-r.index),a.map(i=>i.item)}function w2(e,t,n,a="insert"){let i=e.slice(0,t.startIndex),r=e.slice(t.endIndex);if(a==="consume")return i.endsWith(" ")&&r.startsWith(" ")?{text:`${i}${r.slice(1)}`,cursor:i.length}:i.length===0&&r.startsWith(" ")?{text:r.slice(1),cursor:0}:{text:`${i}${r}`,cursor:i.length};let o=t.trigger.keepTriggerOnInsert??!0,l=n.value??n.label,s=n.insertText!==void 0?n.insertText:o?l.startsWith(t.char)?l:`${t.char}${l}`:l,u=s.length>0&&!/\s$/.test(s)&&!/^\s/.test(r)?`${s} `:s,c=`${i}${u}${r}`,p=i.length+u.length;return{text:c,cursor:p}}function k2(e,t){return e==="#"?t==="en"?"Tags":"\u6807\u7B7E":e==="@"?t==="en"?"References":"\u5F15\u7528":e==="/"?t==="en"?"Commands":"\u5FEB\u6377\u547D\u4EE4":t==="en"?"Suggestions":"\u5EFA\u8BAE"}function S2(e,t){if(e.icon!==void 0&&e.icon!==null)return e.icon;let n=(e.kind||"").toLowerCase();return n==="command"||t==="/"?(0,ze.jsx)(B1,{size:15,className:"dui-trigger-item-icon"}):n==="folder"||n==="directory"?(0,ze.jsx)(f2,{size:15,className:"dui-trigger-item-icon"}):n==="note"||n==="file"||n==="doc"?(0,ze.jsx)(qs,{size:15,className:"dui-trigger-item-icon"}):n==="search"?(0,ze.jsx)(Ps,{size:15,className:"dui-trigger-item-icon"}):n==="tag"||t==="#"?(0,ze.jsx)("span",{className:"dui-trigger-item-glyph","aria-hidden":"true",children:"#"}):t==="@"?(0,ze.jsx)("span",{className:"dui-trigger-item-glyph","aria-hidden":"true",children:"@"}):(0,ze.jsx)(Ap,{size:15,className:"dui-trigger-item-icon"})}function b1({open:e,char:t,title:n,query:a,items:i,loading:r=!1,activeIndex:o,emptyText:l,placement:s="above",locale:d="zh",className:u,onHoverIndex:c,onSelectItem:p,popoverRef:h}){let y=(0,Re.useRef)(null),x=(0,Re.useMemo)(()=>Hs(i),[i]);if((0,Re.useEffect)(()=>{if(!e||!y.current)return;let k=y.current.querySelector('[data-active="true"]');k&&typeof k.scrollIntoView=="function"&&k.scrollIntoView({block:"nearest"})},[e,o,x.flatItems.length]),!e)return null;let C=n||k2(t,d),f=l||(d==="en"?"No matches":"\u6CA1\u6709\u5339\u914D\u9879"),m=x.flatItems.length,g=m>0?Math.max(0,Math.min(o,m-1)):-1,v=!x.hasGroups||!!(a&&a.trim().length>0);return(0,ze.jsxs)("div",{ref:h,className:["dui-trigger-popover",u||""].filter(Boolean).join(" "),"data-placement":s,"data-grouped":x.hasGroups?"true":void 0,role:"listbox","aria-label":C,children:[v&&(0,ze.jsxs)("div",{className:"dui-trigger-head",children:[(0,ze.jsxs)("div",{className:"dui-trigger-head-left",children:[t&&(0,ze.jsx)("span",{className:"dui-trigger-char-badge dui-mono","aria-hidden":"true",children:t}),(0,ze.jsx)("span",{className:"dui-trigger-title",children:C}),a&&(0,ze.jsx)("span",{className:"dui-trigger-query",children:a})]}),(0,ze.jsx)("span",{className:"dui-trigger-hint dui-num","aria-hidden":"true",children:"\u2191\u2193 \xB7 \u23CE"})]}),(0,ze.jsx)("div",{ref:y,className:"dui-trigger-list",children:r?(0,ze.jsxs)("div",{className:"dui-trigger-empty",children:[(0,ze.jsx)(Tn,{size:12}),(0,ze.jsx)("span",{children:d==="en"?"Loading\u2026":"\u52A0\u8F7D\u4E2D\u2026"})]}):m===0?(0,ze.jsx)("div",{className:"dui-trigger-empty",children:f}):x.sections.map((k,N)=>(0,ze.jsxs)("div",{className:"dui-trigger-group",role:"group","aria-label":k.group??void 0,children:[k.group&&(0,ze.jsx)("div",{className:"dui-trigger-group-label","aria-hidden":"true",children:k.group}),k.items.map(({item:A,flatIndex:T})=>{let j=T===g,F=!!(A.description||A.meta);return(0,ze.jsxs)("button",{type:"button",role:"option","aria-selected":j,"data-active":j?"true":void 0,"data-kind":A.kind||void 0,className:"dui-trigger-item",onMouseDown:X=>{X.preventDefault()},onMouseEnter:()=>c?.(T),onClick:()=>p(A),children:[(0,ze.jsx)("span",{className:"dui-trigger-item-lead","aria-hidden":"true",children:S2(A,t)}),(0,ze.jsxs)("span",{className:"dui-trigger-item-main",children:[(0,ze.jsx)("span",{className:"dui-trigger-item-label",children:A.label}),A.secondaryLabel&&(0,ze.jsx)("span",{className:"dui-trigger-item-secondary",children:A.secondaryLabel})]}),F&&(0,ze.jsxs)("span",{className:"dui-trigger-item-aside",children:[A.description&&(0,ze.jsx)("span",{className:"dui-trigger-item-desc",title:A.description,children:A.description}),A.meta&&(0,ze.jsx)("span",{className:"dui-trigger-item-meta dui-num",children:A.meta})]})]},A.id)})]},k.group??`section-${N}`))})]})}function C2({value:e,onChange:t,textareaRef:n,triggers:a,disabled:i=!1,placement:r="above",locale:o="zh",onAddChip:l}){let[s,d]=(0,Re.useState)(null),[u,c]=(0,Re.useState)([]),[p,h]=(0,Re.useState)(!1),[y,x]=(0,Re.useState)(0),C=(0,Re.useRef)(null),f=(0,Re.useRef)(!1),m=(0,Re.useRef)(null),g=(0,Re.useRef)(0),v=(0,Re.useRef)(e);v.current=e;let k=(0,Re.useRef)(t);k.current=t;let N=(0,Re.useRef)(l);N.current=l;let A=(0,Re.useRef)(a);A.current=a;let T=!!(a&&a.length>0&&!i),j=(0,Re.useCallback)(()=>{d(D=>(D&&(m.current=`${D.startIndex}:${D.char}:${D.query}`),null)),h(!1)},[]),F=(0,Re.useCallback)((D,_)=>{if(!T||f.current){T||d(null);return}let w=D??v.current,R=n.current,Y=_!==void 0?_:R&&typeof R.selectionStart=="number"?R.selectionStart:w.length,ce=v1(w,Y,A.current);if(!ce){m.current=null,d(null);return}let H=`${ce.startIndex}:${ce.char}:${ce.query}`;if(m.current===H){d(null);return}m.current=null,d(ce)},[T,n]);(0,Re.useEffect)(()=>{T||(d(null),c([]),h(!1))},[T]),(0,Re.useEffect)(()=>{if(!s)return;let D=`${s.char}${s.query}`;e.slice(s.startIndex,s.endIndex)!==D&&(d(null),h(!1))},[e,s]);let X=s?.char,L=s?.query??"",ae=s?.trigger;(0,Re.useEffect)(()=>{if(!ae){c([]),h(!1),x(0);return}let D=++g.current;if(x(0),ae.getItems){try{let w=ae.getItems(L);if(w&&typeof w.then=="function")h(!0),w.then(R=>{if(g.current!==D)return;let Y=Array.isArray(R)?R:[];c(Hs(Y).flatItems),h(!1)}).catch(()=>{g.current===D&&(c([]),h(!1))});else{let R=Array.isArray(w)?w:[];c(Hs(R).flatItems),h(!1)}}catch{c([]),h(!1)}return}let _=ae.items??[];c(Hs(y2(_,L)).flatItems),h(!1)},[ae,X,L]),(0,Re.useEffect)(()=>{if(!s)return;let D=_=>{let w=_.target;w&&(n.current?.contains(w)||C.current?.contains(w)||j())};return document.addEventListener("mousedown",D),()=>document.removeEventListener("mousedown",D)},[s,j,n]);let B=(0,Re.useCallback)(D=>{if(!s)return;let _=s.trigger.onSelect?.(D);D.chip&&N.current?.(D.chip);let w=_==="consume"?"consume":"insert",R=w2(v.current,s,D,w),Y=v1(R.text,R.cursor,A.current);m.current=Y?`${Y.startIndex}:${Y.char}:${Y.query}`:null,d(null),h(!1),k.current(R.text),typeof window<"u"&&window.requestAnimationFrame(()=>{let ce=n.current;ce&&(ce.focus(),typeof ce.setSelectionRange=="function"&&ce.setSelectionRange(R.cursor,R.cursor))})},[s,n]),P=(0,Re.useCallback)(D=>{if(!s)return!1;let _=D.nativeEvent;if(_.isComposing||f.current||_.keyCode===229)return!1;if(D.key==="Escape")return D.preventDefault(),D.stopPropagation(),j(),!0;if(u.length===0)return!1;if(D.key==="ArrowDown")return D.preventDefault(),D.stopPropagation(),x(w=>(w+1)%u.length),!0;if(D.key==="ArrowUp")return D.preventDefault(),D.stopPropagation(),x(w=>(w-1+u.length)%u.length),!0;if(D.key==="Enter"&&!D.shiftKey||D.key==="Tab"){D.preventDefault(),D.stopPropagation();let w=Math.max(0,Math.min(y,u.length-1)),R=u[w];return R&&B(R),!0}return!1},[s,u,y,j,B]),J=(0,Re.useCallback)(()=>{f.current=!0},[]),G=(0,Re.useCallback)(D=>{f.current=!1;let _=D.currentTarget;F(_.value,_.selectionStart??_.value.length)},[F]),Q=!!s,O=(0,Re.useMemo)(()=>({open:Q,char:s?.char,title:s?.trigger.title,query:s?.query,items:u,loading:p,activeIndex:y,emptyText:s?.trigger.emptyText,placement:r,locale:o,onHoverIndex:x,onSelectItem:B,popoverRef:C}),[Q,s,u,p,y,r,o,B]);return{isOpen:Q,activeTrigger:s,items:u,loading:p,activeIndex:y,setActiveIndex:x,selectItem:B,dismiss:j,syncCursor:F,handleKeyDown:P,handleCompositionStart:J,handleCompositionEnd:G,popoverProps:O}}var x1={none:"Off",minimal:"Min",low:"Low",medium:"Medium",high:"High",xhigh:"XHigh",max:"Max"};function Xn(e){return!!(e&&typeof e=="object"&&!Array.isArray(e))}function lp(e){if(!Xn(e))return null;let t=typeof e.provider=="string"?e.provider.trim():"",n=typeof e.model=="string"?e.model.trim():"";if(!t||!n)return null;let a=typeof e.reasoningEffort=="string"&&e.reasoningEffort.trim()?e.reasoningEffort.trim():void 0;return{provider:t,model:n,...a?{reasoningEffort:a}:{}}}function A2(e){if(typeof e=="string"&&e.trim()){let i=e.trim();return{id:i,name:fp(i)}}if(!Xn(e))return null;let t=typeof e.id=="string"?e.id.trim():"";if(!t)return null;let n=typeof e.name=="string"&&e.name.trim()?e.name.trim():fp(t),a=typeof e.description=="string"&&e.description.trim()?e.description.trim():void 0;return{id:t,name:n,...a?{description:a}:{}}}function E2(e){if(!Xn(e))return null;let t=typeof e.id=="string"?e.id.trim():"";if(!t)return null;let n=typeof e.name=="string"&&e.name.trim()?e.name.trim():t,a=typeof e.description=="string"&&e.description.trim()?e.description.trim():void 0,i;if(Xn(e.reasoning)&&Array.isArray(e.reasoning.efforts)){let r=e.reasoning.efforts.map(A2).filter(o=>o!==null);if(r.length>0){let o=typeof e.reasoning.defaultEffort=="string"&&e.reasoning.defaultEffort.trim()?e.reasoning.defaultEffort.trim():void 0;i={efforts:r,...o?{defaultEffort:o}:{}}}}return{id:t,name:n,...a?{description:a}:{},...i?{reasoning:i}:{}}}function N2(e){if(!Xn(e))return null;let t=typeof e.id=="string"?e.id.trim():"";if(!t)return null;let n=typeof e.name=="string"&&e.name.trim()?e.name.trim():t,i=(Array.isArray(e.models)?e.models:[]).map(E2).filter(r=>r!==null);return i.length===0?null:{id:t,name:n,models:i}}function _1(e){if(!Xn(e))return null;let t=Xn(e.catalog)?e.catalog:e,n=Array.isArray(t.groups)?t.groups:Array.isArray(t.providers)?t.providers:null;if(!n)return null;let a=n.map(N2).filter(u=>u!==null);if(a.length===0)return null;let i=Xn(e.effective)?lp(e.effective.primary):null,r=Xn(e.configured)?lp(e.configured.primary):null,l=lp(t.default)??i??r??null,s=Array.isArray(t.routableProviders)?t.routableProviders.filter(u=>typeof u=="string"&&u.length>0):void 0,d=Array.isArray(t.failures)?t.failures.filter(Xn).map(u=>({id:typeof u.id=="string"?u.id:"",name:typeof u.name=="string"?u.name:"",message:typeof u.message=="string"?u.message:""})).filter(u=>u.id||u.message):void 0;return{default:l,...s?{routableProviders:s}:{},groups:a,...d&&d.length>0?{failures:d}:{}}}async function T2(){if(typeof globalThis>"u")return null;let t=globalThis.DSHApp;if(!t)return null;let n=[typeof t.agent?.getModelCatalog=="function"?()=>t.agent.getModelCatalog():void 0,typeof t.llm?.models=="function"?()=>t.llm.models():void 0,typeof t.llm?.getModels=="function"?()=>t.llm.getModels():void 0,typeof t.agent?.listModels=="function"?()=>t.agent.listModels():void 0];for(let a of n)if(a)try{let i=await a(),r=_1(i);if(r&&r.groups.length>0)return r}catch{}return null}function M2(e){return!e||!Array.isArray(e.groups)?0:e.groups.reduce((t,n)=>t+n.models.length,0)}function D2(e,t){let n=t.trim().toLowerCase();if(!n)return[...e];let a=[];for(let i of e){let o=i.name.toLowerCase().includes(n)||i.id.toLowerCase().includes(n)?i.models:i.models.filter(l=>l.name.toLowerCase().includes(n)||l.id.toLowerCase().includes(n)||(l.description?l.description.toLowerCase().includes(n):!1));o.length>0&&a.push({...i,models:o})}return a}function fp(e,t){let n=t?.find(i=>i.id===e);if(n?.name)return n.name;let a=e.trim().toLowerCase();return x1[a]?x1[a]:e.length>0?e[0].toUpperCase()+e.slice(1):e}function z2(e,t,n="zh"){let a=e&&e.groups.length>0&&e.groups[0].models.length>0?{provider:e.groups[0].id,model:e.groups[0].models[0].id,...e.groups[0].models[0].reasoning?.defaultEffort?{reasoningEffort:e.groups[0].models[0].reasoning.defaultEffort}:{}}:null,i=t??e?.default??a,r,o;if(i&&e&&(r=e.groups.find(c=>c.id===i.provider),o=r?.models.find(c=>c.id===i.model),!o))for(let c of e.groups){let p=c.models.find(h=>h.id===i.model);if(p){r=c,o=p;break}}let l=o?.reasoning?.efforts??[],s=l.length>0?i?.reasoningEffort&&l.some(c=>c.id===i.reasoningEffort)?i.reasoningEffort:o?.reasoning?.defaultEffort??l[0]?.id:i?.reasoningEffort,d=s?fp(s,l):void 0,u=o?.name??i?.model??(n==="en"?"Default model":"\u9ED8\u8BA4\u6A21\u578B");return{selection:i,modelName:u,providerName:r?.name,matchedModel:o,effortId:s,effortLabel:d,supportedEfforts:l}}function B2(e,t,n){let a=e.reasoning?.efforts??[],i;return a.length>0&&(i=n?.reasoningEffort&&a.some(o=>o.id===n.reasoningEffort)?n.reasoningEffort:e.reasoning?.defaultEffort??a[0]?.id),{provider:t,model:e.id,...i?{reasoningEffort:i}:{}}}function y1({value:e,catalog:t,loadCatalog:n,onChange:a,disabled:i=!1,compact:r=!1,placement:o="above",autoSelectDefault:l=!1,locale:s="zh",className:d}){let[u,c]=(0,ot.useState)(null),[p,h]=(0,ot.useState)(!1),[y,x]=(0,ot.useState)(!1),[C,f]=(0,ot.useState)(!1),[m,g]=(0,ot.useState)(""),v=(0,ot.useRef)(null),k=(0,ot.useRef)(null),N=(0,ot.useRef)(null),A=(0,ot.useRef)(!1),T=t!==void 0?t:u,j=(0,ot.useCallback)(async()=>{if(t===void 0){h(!0);try{let G=n?_1(await n()):await T2();c(G),l&&!A.current&&!e&&G?.default&&a&&(A.current=!0,a(G.default))}catch{}finally{h(!1)}}},[t,n,l,e,a]);(0,ot.useEffect)(()=>{if(t!==void 0){l&&!A.current&&!e&&t?.default&&a&&(A.current=!0,a(t.default));return}j()},[t,j,l,e,a]),(0,ot.useEffect)(()=>{if(!C)return;let G=O=>{v.current&&!v.current.contains(O.target)&&f(!1)},Q=O=>{O.key==="Escape"&&(O.preventDefault(),f(!1),k.current?.focus())};return document.addEventListener("mousedown",G),document.addEventListener("keydown",Q),()=>{document.removeEventListener("mousedown",G),document.removeEventListener("keydown",Q)}},[C]);let F=(0,ot.useMemo)(()=>M2(T),[T]),X=F>6;(0,ot.useEffect)(()=>{C&&X&&N.current?.focus()},[C,X]);let L=(0,ot.useMemo)(()=>z2(T,e,s),[T,e,s]),ae=(0,ot.useMemo)(()=>T?D2(T.groups,m):[],[T,m]);if(F===0&&!e)return null;let B=async(G,Q)=>{if(!a){Q&&f(!1);return}x(!0);try{await a(G),Q&&f(!1)}finally{x(!1)}},P=F>0&&!i,J=L.effortLabel?`${L.modelName} \xB7 ${L.effortLabel}`:L.modelName;return(0,We.jsxs)("div",{ref:v,className:["dui-model-selector",r?"dui-model-selector-compact":"",d||""].filter(Boolean).join(" "),children:[(0,We.jsxs)("button",{ref:k,type:"button",className:"dui-model-trigger",disabled:i||y||!P,"aria-haspopup":"menu","aria-expanded":C,"aria-label":s==="en"?`Model: ${J}`:`\u9009\u62E9\u6A21\u578B\uFF1A${J}`,title:J,onClick:()=>{P&&(C?f(!1):(g(""),f(!0),t===void 0&&j()))},children:[(0,We.jsx)("span",{className:"dui-model-trigger-name",children:L.modelName}),L.effortLabel&&(0,We.jsx)("span",{className:"dui-model-trigger-effort",children:L.effortLabel}),y||p&&F===0?(0,We.jsx)(Tn,{size:11}):(0,We.jsx)(Ci,{size:11,className:C?"dui-model-trigger-chevron dui-model-chevron-open":"dui-model-trigger-chevron"})]}),C&&(0,We.jsxs)("div",{className:"dui-model-popover","data-placement":o,role:"menu","aria-label":s==="en"?"Select model":"\u9009\u62E9\u6A21\u578B",children:[X&&(0,We.jsxs)("div",{className:"dui-model-search-wrap",children:[(0,We.jsx)(Ps,{size:13,className:"dui-model-search-icon"}),(0,We.jsx)("input",{ref:N,type:"text",className:"dui-model-search",value:m,placeholder:s==="en"?"Filter models\u2026":"\u641C\u7D22\u6A21\u578B\u2026","aria-label":s==="en"?"Filter models":"\u641C\u7D22\u6A21\u578B",onChange:G=>g(G.target.value)})]}),(0,We.jsx)("div",{className:"dui-model-list",children:ae.length===0?(0,We.jsx)("div",{className:"dui-model-empty",children:s==="en"?"No matching models":"\u672A\u627E\u5230\u5339\u914D\u7684\u6A21\u578B"}):ae.map(G=>(0,We.jsxs)("div",{className:"dui-model-group",role:"group","aria-label":G.name,children:[(0,We.jsx)("div",{className:"dui-model-group-label",children:G.name}),G.models.map(Q=>{let O=L.selection?.provider===G.id&&L.selection?.model===Q.id;return(0,We.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":O,"data-selected":O?"true":void 0,className:"dui-model-option",disabled:y,onClick:()=>{let D=B2(Q,G.id,L.selection),_=!!(Q.reasoning&&Q.reasoning.efforts.length>0&&!O);B(D,!_)},children:[(0,We.jsxs)("span",{className:"dui-model-option-main",children:[(0,We.jsx)("span",{className:"dui-model-option-name",children:Q.name}),Q.description&&(0,We.jsx)("span",{className:"dui-model-option-desc",children:Q.description})]}),O&&(0,We.jsx)("span",{className:"dui-model-option-check","aria-hidden":"true",children:(0,We.jsx)(Ai,{size:13})})]},`${G.id}/${Q.id}`)})]},G.id))}),L.supportedEfforts.length>0&&L.selection&&(0,We.jsxs)("div",{className:"dui-model-effort-section",children:[(0,We.jsx)("span",{className:"dui-model-effort-title",children:s==="en"?"Reasoning effort":"\u63A8\u7406\u5F3A\u5EA6"}),(0,We.jsx)("div",{className:"dui-model-effort-pills",role:"group","aria-label":s==="en"?"Reasoning effort":"\u63A8\u7406\u5F3A\u5EA6",children:L.supportedEfforts.map(G=>{let Q=L.effortId===G.id;return(0,We.jsx)("button",{type:"button",className:"dui-model-effort-pill","data-active":Q?"true":void 0,"aria-pressed":Q,disabled:y,title:G.description||G.name,onClick:()=>{B({provider:L.selection.provider,model:L.selection.model,reasoningEffort:G.id},!0)},children:G.name},G.id)})})]})]})]})}var Uo=16e3,R2=.25;function O2(e,t,n=Uo){if(e.length===0||t<=0)return new Float32Array(0);if(t===n)return e;let a=t/n,i=Math.max(1,Math.round(e.length/a)),r=new Float32Array(i);for(let o=0;o<i;o+=1){let l=o*a,s=Math.floor(l),d=Math.min(s+1,e.length-1),u=l-s;r[o]=e[s]*(1-u)+e[d]*u}return r}function _2(e,t=Uo){let r=e.length*2,o=new ArrayBuffer(44+r),l=new DataView(o),s=(u,c)=>{for(let p=0;p<c.length;p+=1)l.setUint8(u+p,c.charCodeAt(p))};s(0,"RIFF"),l.setUint32(4,36+r,!0),s(8,"WAVE"),s(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,t,!0),l.setUint32(28,t*1*2,!0),l.setUint16(32,1*2,!0),l.setUint16(34,16,!0),s(36,"data"),l.setUint32(40,r,!0);let d=44;for(let u=0;u<e.length;u+=1){let c=Math.max(-1,Math.min(1,e[u])),p=c<0?Math.round(c*32768):Math.round(c*32767);l.setInt16(d,p,!0),d+=2}return new Uint8Array(o)}function L2(e){let n=[];for(let a=0;a<e.length;a+=32768){let i=e.subarray(a,Math.min(a+32768,e.length)),r="";for(let o=0;o<i.length;o+=1)r+=String.fromCharCode(i[o]);n.push(r)}return btoa(n.join(""))}function H2(e){let t=0;for(let i of e)t+=i.length;let n=new Float32Array(t),a=0;for(let i of e)n.set(i,a),a+=i.length;return n}async function U2(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),n=window.AudioContext||window.webkitAudioContext;if(!n){for(let u of t.getTracks())u.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let a=new n;if(a.state==="suspended")try{await a.resume()}catch{}let i=a.createMediaStreamSource(t),r=a.createScriptProcessor(4096,1,1),o=a.createGain();o.gain.value=0;let l=[],s=!0;r.onaudioprocess=u=>{if(!s)return;let c=u.inputBuffer.getChannelData(0),p=new Float32Array(c.length);if(p.set(c),l.push(p),e){let h=0;for(let x=0;x<c.length;x+=1)h+=c[x]*c[x];let y=Math.sqrt(h/Math.max(1,c.length));e(Math.min(1,y*5))}},i.connect(r),r.connect(o),o.connect(a.destination);let d=()=>{s=!1;try{r.disconnect()}catch{}try{i.disconnect()}catch{}try{o.disconnect()}catch{}for(let u of t.getTracks())try{u.stop()}catch{}try{a.close()}catch{}};return{cancel:()=>{d()},stop:async()=>{let u=a.sampleRate||48e3;d();let c=H2(l),p=O2(c,u,Uo),h=p.length/Uo;if(h<R2)throw new Error("RECORDING_TOO_SHORT");let y=_2(p,Uo);return{audioBase64:L2(y),durationSeconds:h,byteLength:y.byteLength}}}}var w1=320,F2=2800,j2=[.55,.95,.72,1,.6];function k1(e){return e||(typeof globalThis>"u"?void 0:globalThis.DSHApp?.stt)}function Ls(e){if(!e||typeof e!="object")return"";let t=e,n=t.value&&typeof t.value=="object"?t.value:null,a=t.text??t.transcript??n?.text??n?.transcript??"";return typeof a=="string"?a.trim():""}function S1({onTranscript:e,transcribeAudio:t,sttHelper:n,available:a,disabled:i=!1,compact:r=!1,iconOnly:o=!1,mode:l="hybrid",locale:s="zh",className:d}){let[u,c]=(0,Be.useState)("idle"),[p,h]=(0,Be.useState)("hold"),[y,x]=(0,Be.useState)(0),[C,f]=(0,Be.useState)(0),[m,g]=(0,Be.useState)(null),v=(0,Be.useRef)(null),k=(0,Be.useRef)("idle"),N=(0,Be.useRef)("hold"),A=(0,Be.useRef)(0),T=(0,Be.useRef)(0),j=(0,Be.useRef)("none"),F=(0,Be.useRef)(null),X=(0,Be.useRef)(null),L=(0,Be.useRef)(null);k.current=u,N.current=p;let ae=k1(n),B=!!(ae?.recordStart&&ae?.recordStop),P=!!ae?.startRecording,J=typeof navigator<"u"&&!!navigator.mediaDevices?.getUserMedia&&!!(t||ae?.transcribe),G=a!==void 0?a:B||P||J,Q=(0,Be.useCallback)(()=>{F.current!==null&&(window.clearInterval(F.current),F.current=null),X.current!==null&&(window.clearInterval(X.current),X.current=null)},[]),O=(0,Be.useCallback)(()=>{L.current!==null&&(window.clearTimeout(L.current),L.current=null)},[]),D=(0,Be.useCallback)((V,S)=>{O(),g({short:V,detail:S||V}),c("error"),L.current=window.setTimeout(()=>{g(null),c(U=>U==="error"?"idle":U)},F2)},[O]);(0,Be.useEffect)(()=>()=>{Q(),O(),v.current?.cancel().catch(()=>{}),v.current=null},[Q,O]);let _=(0,Be.useCallback)(async()=>{let V=k1(n);if(V?.recordStart&&V?.recordStop){let U=await V.recordStart();if(U&&U.ok===!1)throw new Error("HELPER_MIC_START_FAILED");return V.recordLevel&&(X.current=window.setInterval(()=>{V.recordLevel?.().then(Z=>{Z&&typeof Z.level=="number"&&x(Math.max(0,Math.min(1,Z.level)))}).catch(()=>{})},100)),{stop:async()=>{let Z=await V.recordStop({transcribe:!t}),W=Ls(Z);if(W)return W;if(Z?.wavBase64&&t)return(await t(Z.wavBase64)).trim();if(Z?.wavBase64&&V.transcribe)return Ls(await V.transcribe({wavBase64:Z.wavBase64}));if(Z?.durationMs!==void 0&&Z.durationMs<250)throw new Error("RECORDING_TOO_SHORT");return""},cancel:async()=>{await V.recordCancel?.().catch(()=>{})}}}if(V?.startRecording&&!t){let U=await V.startRecording({onLevel:Z=>x(Math.max(0,Math.min(1,Z)))});return{stop:async()=>Ls(await U.stop()),cancel:async()=>{await U.cancel().catch(()=>{})}}}let S=await U2(U=>{x(U)});return{stop:async()=>{let U=await S.stop();if(t)return(await t(U.audioBase64)).trim();if(V?.transcribe)return Ls(await V.transcribe({wavBase64:U.audioBase64}));throw new Error("SPEECH_UNAVAILABLE")},cancel:async()=>{S.cancel()}}},[n,t]),w=(0,Be.useCallback)(async()=>{Q();let V=v.current;if(v.current=null,!V){c("idle"),f(0),x(0);return}c("transcribing"),x(0);try{let S=(await V.stop()).trim();S?(g(null),c("idle"),e(S)):D(s==="en"?"No speech detected":"\u672A\u8BC6\u522B\u5230\u8BED\u97F3")}catch(S){let U=S instanceof Error?S.message:String(S);U==="RECORDING_TOO_SHORT"?D(s==="en"?"Too short":"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED"):U==="SPEECH_UNAVAILABLE"?D(s==="en"?"Voice unavailable":"\u8BED\u97F3\u4E0D\u53EF\u7528"):D(s==="en"?"Transcription failed":"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",U)}finally{f(0)}},[Q,s,e,D]),R=(0,Be.useCallback)(()=>{Q(),O(),k.current==="starting"&&(j.current="cancel");let V=v.current;v.current=null,V&&V.cancel().catch(()=>{}),g(null),c("idle"),x(0),f(0)},[O,Q]),Y=(0,Be.useCallback)(async V=>{if(!(i||!G)&&!(k.current!=="idle"&&k.current!=="error")){O(),g(null),x(0),f(0),h(V),N.current=V,j.current="none",A.current=Date.now(),c("starting");try{let S=await _(),U=j.current;if(j.current="none",U==="cancel"){Q(),await S.cancel().catch(()=>{}),c("idle");return}if(v.current=S,T.current=Date.now(),U==="finish"){await w();return}U==="lock"&&(h("locked"),N.current="locked"),c("recording"),F.current=window.setInterval(()=>{f((Date.now()-T.current)/1e3)},100)}catch(S){Q(),j.current="none";let U=S instanceof Error?S.message:String(S);/Permission|NotAllowed|denied/i.test(U)?D(s==="en"?"Mic denied":"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",U):D(s==="en"?"Mic unavailable":"\u9EA6\u514B\u98CE\u4E0D\u53EF\u7528",U)}}},[G,O,Q,i,w,s,D,_]);(0,Be.useEffect)(()=>{if(u!=="recording"||p!=="locked")return;let V=S=>{S.key==="Escape"&&(S.preventDefault(),R())};return window.addEventListener("keydown",V),()=>window.removeEventListener("keydown",V)},[u,p,R]);let ce=(0,Be.useCallback)(V=>{if(!(V.button!==0&&V.pointerType==="mouse")&&(V.preventDefault(),!(i||!G||k.current==="transcribing"))){if(k.current==="recording"&&N.current==="locked"){w();return}if(k.current==="starting"&&N.current==="locked"){R();return}if(l==="toggle"){Y("locked");return}try{V.currentTarget.setPointerCapture(V.pointerId)}catch{}Y("hold")}},[Y,R,G,i,w,l]),H=(0,Be.useCallback)(V=>{try{V.currentTarget.hasPointerCapture(V.pointerId)&&V.currentTarget.releasePointerCapture(V.pointerId)}catch{}if(l==="toggle"||N.current==="locked")return;let S=Date.now()-A.current;if(k.current==="starting"){l==="hybrid"&&S<w1?(j.current="lock",h("locked"),N.current="locked"):j.current="cancel";return}k.current==="recording"&&(l==="hybrid"&&S<w1?(h("locked"),N.current="locked"):w())},[w,l]),I=(0,Be.useCallback)(V=>{if(V.key==="Escape"&&(k.current==="recording"||k.current==="starting")){V.preventDefault(),R();return}(V.key===" "||V.key==="Enter")&&!V.repeat&&(V.preventDefault(),k.current==="recording"?w():(k.current==="idle"||k.current==="error")&&Y(l==="hold"?"hold":"locked"))},[Y,R,w,l]),ie=(0,Be.useCallback)(V=>{l==="hold"&&(V.key===" "||V.key==="Enter")&&(V.preventDefault(),k.current==="recording"&&w())},[w,l]),le=u==="recording"&&p==="locked",fe=u==="recording"&&p==="hold",q=G?u==="recording"?le?"recording-locked":"recording":u:"unavailable",re=s==="en"?l==="hold"?"Hold to speak":l==="toggle"?"Voice":"Tap or hold":l==="hold"?"\u6309\u4F4F\u8BF4\u8BDD":l==="toggle"?"\u70B9\u51FB\u8BF4\u8BDD":"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",te=G?u==="error"&&m?m.detail:le?s==="en"?"Click to finish (Esc cancels)":"\u70B9\u51FB\u5B8C\u6210\uFF08Esc \u53D6\u6D88\uFF09":fe?s==="en"?"Release to transcribe":"\u677E\u5F00\u5B8C\u6210\u8BC6\u522B":s==="en"?"Hold to speak or tap to lock recording":"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3":s==="en"?"Voice input unavailable":"\u8BED\u97F3\u8F93\u5165\u6682\u4E0D\u53EF\u7528",it=["dui-voice-capsule",r?"dui-voice-capsule-compact":"",o&&u==="idle"?"dui-voice-capsule-icon":"",d||""].filter(Boolean).join(" ");return(0,Ie.jsxs)("span",{className:it,"data-state":q,title:te,children:[(0,Ie.jsx)("button",{type:"button",className:"dui-voice-main",disabled:i||!G||u==="transcribing","aria-label":te,"aria-pressed":u==="recording",onPointerDown:ce,onPointerUp:H,onPointerCancel:()=>{N.current!=="locked"&&R()},onKeyDown:I,onKeyUp:ie,children:u==="starting"||u==="transcribing"?(0,Ie.jsxs)(Ie.Fragment,{children:[(0,Ie.jsx)(Tn,{size:13}),(0,Ie.jsx)("span",{className:"dui-voice-text",children:u==="starting"?s==="en"?"Starting\u2026":"\u51C6\u5907\u4E2D\u2026":s==="en"?"Transcribing\u2026":"\u8BC6\u522B\u4E2D\u2026"})]}):u==="recording"?(0,Ie.jsxs)(Ie.Fragment,{children:[le?(0,Ie.jsx)("span",{className:"dui-voice-stop-dot","aria-hidden":"true",children:(0,Ie.jsx)(hp,{size:8})}):(0,Ie.jsx)("span",{className:"dui-voice-rec-dot","aria-hidden":"true"}),(0,Ie.jsx)("span",{className:"dui-voice-bars","aria-hidden":"true",children:j2.map((V,S)=>{let U=Math.round(4+Math.min(1,y*V+.14)*10);return(0,Ie.jsx)("span",{className:"dui-voice-bar",style:{height:`${U}px`}},S)})}),(0,Ie.jsxs)("span",{className:"dui-voice-timer dui-num",children:[C.toFixed(1),"s"]}),(0,Ie.jsx)("span",{className:"dui-voice-hint",children:le?s==="en"?"Done":"\u70B9\u51FB\u5B8C\u6210":s==="en"?"Release":"\u677E\u5F00\u5B8C\u6210"})]}):u==="error"&&m?(0,Ie.jsxs)(Ie.Fragment,{children:[(0,Ie.jsx)(p2,{size:13}),(0,Ie.jsx)("span",{className:"dui-voice-text",role:"alert",children:m.short})]}):(0,Ie.jsxs)(Ie.Fragment,{children:[(0,Ie.jsx)(s2,{size:14}),!o&&(0,Ie.jsx)("span",{className:"dui-voice-text",children:G?re:s==="en"?"No mic":"\u8BED\u97F3\u4E0D\u53EF\u7528"})]})}),le&&(0,Ie.jsx)("button",{type:"button",className:"dui-voice-cancel","aria-label":s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",title:s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",onClick:V=>{V.stopPropagation(),R()},children:(0,Ie.jsx)(kp,{size:11})})]})}function I2(e){let{isRunning:t,hasText:n,supportSteerQueue:a,hasOnStop:i,disabled:r,submitting:o}=e,l=!r&&!o&&n;return t&&!n&&i?{primaryAction:"stop",enterMode:a?"steer":"send",canSend:!1,showQueueButton:!1,showSecondaryStop:!1}:t&&n&&a?{primaryAction:"steer",enterMode:"steer",canSend:l,showQueueButton:!0,showSecondaryStop:i}:{primaryAction:"send",enterMode:t&&a?"steer":"send",canSend:l,showQueueButton:!1,showSecondaryStop:!!(t&&n&&i)}}var V2=20;function q2(e,t){if(typeof t=="number"&&Number.isFinite(t)&&t>=1){let n=e==="compact-rect"?6:16;return Math.max(26,Math.round(t*V2+n))}return e==="compact-rect"?22:e==="hero"?54:36}function P2({value:e,defaultValue:t="",onChange:n,placeholder:a,autoFocus:i=!1,disabled:r=!1,submitting:o=!1,stopping:l=!1,maxInputHeight:s,minRows:d,variant:u="default",isRunning:c=!1,queuedCount:p=0,onSend:h,onStop:y,supportSteerQueue:x=!0,contextChips:C,onRemoveContextChip:f,onAddContextChip:m,triggers:g,triggerPlacement:v="above",showAddButton:k,addButtonLabel:N,onAddClick:A,leading:T,leftSlot:j,trailingExtra:F,footerLeft:X,footerRight:L,showVoice:ae=!0,voiceProps:B,showModelSelector:P=!1,model:J,modelCatalog:G,loadModelCatalog:Q,onModelChange:O,modelDisabled:D=!1,error:_=null,locale:w="zh",className:R,formClassName:Y}){let[ce,H]=(0,un.useState)(t),I=e!==void 0,ie=I?e:ce,le=(0,un.useRef)(null),fe=u==="compact-rect",q=u==="hero",re=q2(u,d),te=s??(fe?128:q?200:160),it=d??(q?2:1),V=(0,un.useCallback)(ee=>{I||H(ee),n?.(ee)},[I,n]),S=C2({value:ie,onChange:V,textareaRef:le,triggers:g,disabled:r,placement:v,locale:w,onAddChip:m});(0,un.useEffect)(()=>{i&&le.current?.focus()},[i]),(0,un.useEffect)(()=>{let ee=le.current;if(!ee)return;if(ie.length===0){ee.style.height=`${re}px`,ee.style.overflowY="hidden";return}ee.style.height="auto";let vt=ee.scrollHeight,Ei=Math.min(te,Math.max(re,vt));ee.style.height=`${Ei}px`,ee.style.overflowY=vt>te?"auto":"hidden"},[ie,te,re]);let Z=ie.trim().length>0,W=(0,un.useMemo)(()=>I2({isRunning:c,hasText:Z,supportSteerQueue:x,hasOnStop:!!y,disabled:r,submitting:o}),[c,Z,x,y,r,o]),Se=(0,un.useCallback)(ee=>{if(!W.canSend)return;let vt=ie.trim();vt&&(I||H(""),h(vt,ee))},[W.canSend,I,h,ie]),Ye=ee=>{ee?.preventDefault(),W.canSend&&Se(W.enterMode)},Qt=(0,un.useCallback)(ee=>{let vt=ee.trim();if(!vt)return;let Ei=ie.trim();V(Ei?`${Ei} ${vt}`:vt),le.current?.focus()},[V,ie]),Xa=k??!!A,Wn=N||(w==="en"?"Add context or attachment":"\u6DFB\u52A0\u5185\u5BB9"),Dr=a||(c&&x?w==="en"?"Type to steer (Enter) or queue (\u2318Enter)\u2026":"\u8F93\u5165\u5185\u5BB9\u63D2\u8BDD\uFF08Enter\uFF09\u6216\u6392\u961F\uFF08\u2318Enter\uFF09\u2026":w==="en"?"Ask anything\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),Ce=v==="below"?"below":"above",Le=()=>!p||p<=0?null:(0,oe.jsx)("span",{className:"dui-composer-queued-pill dui-num",role:"status","aria-live":"polite",children:w==="en"?`${p} queued`:`\u5DF2\u6392\u961F ${p} \u6761`}),mt=()=>Xa?(0,oe.jsx)("button",{type:"button",className:"dui-composer-add-btn",disabled:r||!A,"aria-label":Wn,title:Wn,onClick:A,children:(0,oe.jsx)(Sp,{size:15})}):null,Xt=()=>(0,oe.jsxs)("div",{className:"dui-composer-actions",children:[W.showQueueButton&&(0,oe.jsx)("button",{type:"button",className:"dui-composer-queue-btn","data-action":"queue",disabled:!W.canSend,"aria-label":w==="en"?"Queue message":"\u6392\u961F\u53D1\u9001",title:w==="en"?"Queue message (\u2318Enter)":"\u6392\u961F\u53D1\u9001 (\u2318Enter)",onClick:()=>Se("queue"),children:w==="en"?"Queue":"\u6392\u961F"}),W.showSecondaryStop&&y&&(0,oe.jsx)("button",{type:"button",className:"dui-composer-stop-secondary","data-action":"stop-secondary",disabled:l,"aria-label":w==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:w==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:y,children:l?(0,oe.jsx)(Tn,{size:12}):(0,oe.jsx)(hp,{size:10})}),W.primaryAction==="stop"&&y?(0,oe.jsx)("button",{type:"button",className:"dui-composer-send dui-composer-send-stop","data-action":"stop",disabled:l,"aria-label":w==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:w==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:y,children:l?(0,oe.jsx)(Tn,{size:13}):(0,oe.jsx)(hp,{size:11})}):W.primaryAction==="steer"?(0,oe.jsxs)("button",{type:"submit",className:fe?"dui-composer-send dui-composer-send-steer":"dui-composer-send dui-composer-send-steer dui-composer-send-steer-pill","data-action":"steer","data-mode":"steer",disabled:!W.canSend,"aria-busy":o||void 0,"aria-label":w==="en"?"Steer send":"\u63D2\u8BDD\u53D1\u9001",title:w==="en"?"Steer send (Enter)":"\u63D2\u8BDD\u53D1\u9001 (Enter)",children:[!fe&&(0,oe.jsx)("span",{className:"dui-composer-steer-label",children:w==="en"?"Steer":"\u63D2\u8BDD"}),o?(0,oe.jsx)(Tn,{size:13}):(0,oe.jsx)(f1,{size:fe?14:15})]}):(0,oe.jsx)("button",{type:"submit",className:"dui-composer-send","data-action":"send","data-mode":"send",disabled:!W.canSend,"aria-busy":o||void 0,"aria-label":w==="en"?"Send":"\u53D1\u9001",title:w==="en"?"Send (Enter)":"\u53D1\u9001 (Enter)",children:o?(0,oe.jsx)(Tn,{size:13}):(0,oe.jsx)(f1,{size:fe?14:15})})]}),be=()=>(0,oe.jsx)("textarea",{ref:le,rows:it,className:fe?"dui-composer-textarea dui-dock-textarea":"dui-composer-textarea",value:ie,disabled:r,placeholder:Dr,onChange:ee=>{let vt=ee.target.value;V(vt),S.syncCursor(vt,ee.target.selectionStart??vt.length)},onClick:ee=>{S.syncCursor(ee.currentTarget.value,ee.currentTarget.selectionStart??ee.currentTarget.value.length)},onKeyUp:ee=>{(ee.key==="ArrowLeft"||ee.key==="ArrowRight"||ee.key==="Home"||ee.key==="End")&&S.syncCursor(ee.currentTarget.value,ee.currentTarget.selectionStart??ee.currentTarget.value.length)},onCompositionStart:S.handleCompositionStart,onCompositionEnd:S.handleCompositionEnd,onKeyDown:ee=>{if(!S.handleKeyDown(ee)&&!ee.nativeEvent.isComposing){if(ee.key==="Enter"&&(ee.metaKey||ee.ctrlKey)&&c&&x){ee.preventDefault(),W.canSend&&Se("queue");return}ee.key==="Enter"&&!ee.shiftKey&&!ee.metaKey&&!ee.ctrlKey&&!ee.altKey&&(ee.preventDefault(),W.canSend&&Se(W.enterMode))}}}),yn=()=>!C||C.length===0?null:(0,oe.jsx)("div",{className:fe?"dui-context-bar dui-context-bar-compact":"dui-context-bar",role:"list","aria-label":w==="en"?"Attached context":"\u4E0A\u4E0B\u6587\u5F15\u7528",children:C.map(ee=>(0,oe.jsxs)("span",{className:"dui-context-chip","data-kind":ee.kind||"text",role:"listitem",title:ee.preview||ee.label,children:[ee.imageUrl?(0,oe.jsx)("img",{className:"dui-context-chip-thumb",src:ee.imageUrl,alt:""}):ee.kind==="image"||ee.kind==="region"?(0,oe.jsx)(M1,{size:12,className:"dui-context-chip-icon"}):(0,oe.jsx)(qs,{size:12,className:"dui-context-chip-icon"}),(0,oe.jsx)("span",{className:"dui-context-chip-label",children:ee.label}),ee.meta&&(0,oe.jsx)("span",{className:"dui-context-chip-meta dui-num",children:ee.meta}),f&&(0,oe.jsx)("button",{type:"button",className:"dui-context-chip-remove","aria-label":`${w==="en"?"Remove":"\u79FB\u9664"} ${ee.label}`,onClick:()=>f(ee.id),children:(0,oe.jsx)(kp,{size:10})})]},ee.id))}),Zt=fe?!!(P||j||X||L):!!L;return(0,oe.jsxs)("div",{className:["dui-root","dui-composer",R||""].filter(Boolean).join(" "),"data-variant":u,"data-running":c?"true":void 0,children:[v==="above"&&(0,oe.jsx)(b1,{...S.popoverProps}),(0,oe.jsxs)("form",{className:["dui-composer-card",Y||""].filter(Boolean).join(" "),"data-composer-card":"",onSubmit:Ye,children:[yn(),fe?(0,oe.jsxs)("div",{className:"dui-dock-input-row",children:[T&&(0,oe.jsx)("div",{className:"dui-dock-leading",children:T}),mt(),be(),(0,oe.jsxs)("div",{className:"dui-dock-trailing",children:[Le(),ae&&(0,oe.jsx)(S1,{compact:!0,iconOnly:!0,locale:w,disabled:r,...B,onTranscript:Qt}),Xt(),F]})]}):(0,oe.jsxs)(oe.Fragment,{children:[(0,oe.jsxs)("div",{className:"dui-composer-scroll",children:[T&&(0,oe.jsx)("div",{className:"dui-composer-leading",children:T}),be()]}),(0,oe.jsxs)("div",{className:"dui-composer-row",children:[(0,oe.jsxs)("div",{className:"dui-composer-tools",children:[mt(),j,!Zt&&X,Le()]}),(0,oe.jsxs)("div",{className:"dui-composer-trailing",children:[P&&(0,oe.jsx)(y1,{compact:!0,placement:Ce,value:J,catalog:G,loadCatalog:Q,onChange:O,disabled:r||D,locale:w}),F,ae&&(0,oe.jsx)(S1,{compact:!0,iconOnly:!0,locale:w,disabled:r,...B,onTranscript:Qt}),Xt()]})]})]}),Zt&&(0,oe.jsxs)("div",{className:"dui-dock-footer dui-composer-footer",children:[(0,oe.jsxs)("div",{className:"dui-dock-footer-left",children:[fe&&j,X]}),(0,oe.jsxs)("div",{className:"dui-dock-footer-right",children:[fe&&P&&(0,oe.jsx)(y1,{compact:!0,placement:Ce,value:J,catalog:G,loadCatalog:Q,onChange:O,disabled:r||D,locale:w}),L]})]}),_&&(0,oe.jsx)("p",{className:"dui-dock-error dui-composer-error",role:"alert",children:_})]}),v==="below"&&(0,oe.jsx)(b1,{...S.popoverProps})]})}function Mn(e){let t=String(e??"").trim().toLowerCase();return t?t==="read_image"?"readImage":t==="read"||t==="read_file"?"read":t==="grep"||t==="glob"||t.endsWith("_inspect")?"search":t==="write"||t==="write_file"?"write":t==="edit"||t==="edit_file"||t==="apply_patch"?"edit":t==="bash"||t==="pwsh"||t==="exec_command"||t==="write_stdin"||t.startsWith("terminal_")?"commands":t==="run_code"?"code":t==="web_search"?"webSearch":t==="web_fetch"?"webFetch":t==="subagent"||t.startsWith("subagent_")?"subagents":t==="todo_write"||t==="create_goal"||t==="update_goal"||t==="get_goal"?"plan":t==="ask_user_question"||t==="request_user_input"?"questions":"tools":"tools"}function Bt(e,t=64){let n=e.replace(/\s+/g," ").trim();return n?n.length>t?`${n.slice(0,t-1)}\u2026`:n:""}function sp(e){let t=e.trim().replace(/^\/Users\/[^/]+\//,"~/");if(t.length<=56)return t;let n=t.split("/").filter(Boolean);return n.length<=3?Bt(t,56):`\u2026/${n.slice(-3).join("/")}`}function up(e){let t=e.trim();try{let n=new URL(t),a=n.pathname&&n.pathname!=="/"?n.pathname:"";return Bt(`${n.host}${a}`,56)}catch{return Bt(t,56)}}function gp(e){if(!e)return null;if(typeof e=="object"&&!Array.isArray(e))return e;if(typeof e=="string"){let t=e.trim();if(t.startsWith("{")&&t.endsWith("}"))try{let n=JSON.parse(t);if(n&&typeof n=="object"&&!Array.isArray(n))return n}catch{return null}}return null}function sn(e,t){for(let n of t){let a=e[n];if(typeof a=="string"&&a.trim())return a.trim()}}function C1(e,t){for(let n of t){let a=e[n];if(typeof a=="string"&&a.trim())return a.replace(/\r\n/g,`
`)}}function G2(e){return e.replace(/\\n/g,`
`).replace(/\\r/g,"\r").replace(/\\t/g,"	").replace(/\\"/g,'"').replace(/\\\\/g,"\\")}function A1(e,t){let n=e.trim();if(n.startsWith("{"))for(let a of t){let r=new RegExp(`"${a}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)(?:"|$)`).exec(n);if(r&&r[1]){let o=G2(r[1]);if(o.trim())return o}}}function Us(e){let t=e.trim();return t.startsWith("{")&&(t.endsWith("}")||/"(?:code|description|script|source|command|file_path|path)"\s*:/.test(t))}function Io(e){let t=typeof e.input=="string"?e.input:"",n=typeof e.summary=="string"?e.summary.trim():"",a=gp(t),i=Us(n)?gp(n):null,r=(typeof e.code=="string"&&e.code.trim()?e.code.replace(/\r\n/g,`
`):"")||(a?C1(a,["code","script","source"])??"":"")||(i?C1(i,["code","script","source"])??"":"");!r&&t.trim().startsWith("{")&&(r=A1(t,["code","script","source"])??""),!r&&t.trim()&&!Us(t)&&(r=t.replace(/\r\n/g,`
`));let o=(a?sn(a,["description","title","label","summary"])??"":"")||(i?sn(i,["description","title","label","summary"])??"":"");if(!o&&n&&!Us(n)&&(o=n),!o&&t.trim().startsWith("{")){let l=A1(t,["description","title","label","summary"]);l&&(o=l.trim())}return{description:o.trim(),code:r,rawInput:t}}function Ya(e,t){if(t==null)return;let n=Mn(e),a=gp(t);if(a){if(n==="read"||n==="readImage"||n==="write"||n==="edit"){let r=sn(a,["file_path","filePath","path","target_file","filename","file"]);if(r)return sp(r)}if(n==="search"){let r=sn(a,["pattern","query","glob","path","dir","directory"]);if(r)return Bt(r)}if(n==="commands"){let r=sn(a,["command","cmd","script","chars","input"]);if(r)return Bt(r)}if(n==="code"){let r=sn(a,["description","title","label","summary"]);if(r)return Bt(r);let o=sn(a,["code","script","source"]);if(o){let l=o.split(`
`).map(s=>s.trim()).find(s=>s&&!s.startsWith("#")&&!s.startsWith("//")&&!s.startsWith("/*"));if(l)return Bt(l)}}if(n==="webSearch"){let r=sn(a,["query","q","search_term"]);if(r)return Bt(r)}if(n==="webFetch"){let r=sn(a,["url","uri","href"]);if(r)return up(r)}if(n==="subagents"){let r=sn(a,["description","task","title","name","prompt"]);if(r)return Bt(r)}if(n==="plan"){let r=sn(a,["title","goal","summary","description"]);if(r)return Bt(r)}if(n==="questions"){let r=sn(a,["question","title","header","prompt"]);if(r)return Bt(r)}let i=sn(a,["file_path","filePath","path","query","pattern","command","cmd","url","description","title","name","summary"]);return i?i.startsWith("http://")||i.startsWith("https://")?up(i):i.includes("/")&&!i.includes(" ")?sp(i):Bt(i):void 0}if(typeof t=="string"){let i=t.trim();if(!i)return;if(n==="code"&&Us(i)){let r=Io({name:e,input:i});if(r.description)return Bt(r.description);if(r.code){let o=r.code.split(`
`).map(l=>l.trim()).find(l=>l&&!l.startsWith("#")&&!l.startsWith("//")&&!l.startsWith("/*"));if(o)return Bt(o)}return}return(n==="read"||n==="readImage"||n==="write"||n==="edit")&&i.includes("/")&&!i.includes(" ")?sp(i):n==="webFetch"&&(i.startsWith("http://")||i.startsWith("https://"))?up(i):Bt(i)}}var Y2={read:"\u5DF2\u8BFB\u53D6\u6587\u4EF6",readImage:"\u5DF2\u8BFB\u53D6\u56FE\u7247",write:"\u5DF2\u5199\u5165\u6587\u4EF6",search:"\u5DF2\u641C\u7D22\u4EE3\u7801",edit:"\u4FEE\u6539\u4E86\u6587\u4EF6",commands:"\u6267\u884C\u4E86\u547D\u4EE4",code:"\u8FD0\u884C\u4E86\u4EE3\u7801",webSearch:"\u641C\u7D22\u4E86\u7F51\u9875",webFetch:"\u83B7\u53D6\u4E86\u7F51\u9875",subagents:"\u534F\u8C03\u4E86\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u4E86\u8BA1\u5212",questions:"\u5B8C\u6210\u4E86\u63D0\u95EE",tools:"\u8C03\u7528\u4E86\u5DE5\u5177",context:"\u5DF2\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u5DF2\u5B8C\u6210\u5206\u6790"},Q2={read:"Read files",readImage:"Read images",write:"Wrote files",search:"Searched code",edit:"Edited files",commands:"Ran commands",code:"Ran code",webSearch:"Searched the web",webFetch:"Fetched web pages",subagents:"Coordinated subagents",plan:"Updated plan",questions:"Asked questions",tools:"Used tools",context:"Loaded context",thinking:"Finished analyzing"};function Ho(e){return e&&e.charAt(0).toLowerCase()+e.slice(1)}function L1(e,t="zh"){let n=t==="en";if(!e||e.length===0)return n?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let a=[];for(let c of e)if(typeof c=="string")c.trim()&&a.push(c);else if(c&&typeof c=="object"){if(Array.isArray(c.subCalls)&&c.subCalls.length>0)for(let p of c.subCalls)p&&typeof p.name=="string"&&p.name.trim()&&a.push(p.name);typeof c.name=="string"&&c.name.trim()&&a.push(c.name)}if(a.length===0)return n?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let i=new Map,r=new Map;a.forEach((c,p)=>{let h=Mn(c);i.set(h,(i.get(h)??0)+1),r.has(h)||r.set(h,p)});let o=[...i.keys()].sort((c,p)=>{let h=(i.get(p)??0)-(i.get(c)??0);return h!==0?h:(r.get(c)??0)-(r.get(p)??0)}),l=o.slice(0,3),s=o.length>3;if(n){let c=l.map(p=>Q2[p]);return c.length===1?c[0]:c.length===2?`${c[0]} and ${Ho(c[1])}`:s?`${c[0]}, ${Ho(c[1])}, ${Ho(c[2])}, etc.`:`${c[0]}, ${Ho(c[1])}, and ${Ho(c[2])}`}let d=l.map(c=>Y2[c]);if(d.length===1)return d[0];if(d.length===2)return d[0].startsWith("\u5DF2")&&d[1].startsWith("\u5DF2")?`${d[0]}\u548C${d[1].slice(1)}`:`${d[0]}\u3001${d[1]}`;let u=d.join("\u3001");return s?`${u}\u7B49`:u}var X2={read:"\u51C6\u5907\u8BFB\u53D6\u6587\u4EF6",readImage:"\u51C6\u5907\u8BFB\u53D6\u56FE\u7247",search:"\u51C6\u5907\u641C\u7D22\u4EE3\u7801",write:"\u51C6\u5907\u5199\u5165\u6587\u4EF6",edit:"\u51C6\u5907\u4FEE\u6539\u6587\u4EF6",commands:"\u51C6\u5907\u6267\u884C\u547D\u4EE4",code:"\u51C6\u5907\u8FD0\u884C\u4EE3\u7801",webSearch:"\u51C6\u5907\u8054\u7F51\u641C\u7D22",webFetch:"\u51C6\u5907\u83B7\u53D6\u7F51\u9875",subagents:"\u51C6\u5907\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u51C6\u5907\u66F4\u65B0\u8BA1\u5212",questions:"\u51C6\u5907\u63D0\u95EE",tools:"\u51C6\u5907\u8C03\u7528\u5DE5\u5177",context:"\u51C6\u5907\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u51C6\u5907\u601D\u8003"},Z2={read:"Preparing to read files",readImage:"Preparing to read images",search:"Preparing to search code",write:"Preparing to write files",edit:"Preparing to edit files",commands:"Preparing to run command",code:"Preparing to run code",webSearch:"Preparing web search",webFetch:"Preparing to fetch page",subagents:"Preparing subagents",plan:"Preparing plan",questions:"Preparing question",tools:"Preparing tool call",context:"Preparing context",thinking:"Preparing to think"},K2={read:"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6",readImage:"\u6B63\u5728\u8BFB\u53D6\u56FE\u7247",search:"\u6B63\u5728\u641C\u7D22\u4EE3\u7801",write:"\u6B63\u5728\u5199\u5165\u6587\u4EF6",edit:"\u6B63\u5728\u4FEE\u6539\u6587\u4EF6",commands:"\u6B63\u5728\u6267\u884C\u547D\u4EE4",code:"\u6B63\u5728\u8FD0\u884C\u4EE3\u7801",webSearch:"\u6B63\u5728\u8054\u7F51\u641C\u7D22",webFetch:"\u6B63\u5728\u83B7\u53D6\u7F51\u9875",subagents:"\u6B63\u5728\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u6B63\u5728\u66F4\u65B0\u8BA1\u5212",questions:"\u6B63\u5728\u7B49\u5F85\u56DE\u7B54",tools:"\u6B63\u5728\u8C03\u7528\u5DE5\u5177",context:"\u6B63\u5728\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u601D\u8003\u4E2D"},W2={read:"Reading files",readImage:"Reading image",search:"Searching code",write:"Writing files",edit:"Editing files",commands:"Running command",code:"Running code",webSearch:"Searching web",webFetch:"Fetching page",subagents:"Coordinating subagents",plan:"Updating plan",questions:"Waiting for answer",tools:"Running tool",context:"Loading context",thinking:"Thinking"};function Ga(e,t,n=!1,a,i="zh"){let r=i==="en",o=t?Bt(t,64):"";if(n){let s=r?Z2[e]:X2[e];return o?`${s} \xB7 ${o}`:s}if(e==="thinking"){if(a&&a.length>0){let s=L1(a,i);return r?`${s}, thinking next step`:`${s}\uFF0C\u601D\u8003\u4E0B\u4E00\u6B65`}return r?"Thinking":"\u601D\u8003\u4E2D"}let l=r?W2[e]:K2[e];return o?`${l} \xB7 ${o}`:l}var J2={read:"\u8BFB\u53D6\u6587\u4EF6",readImage:"\u8BFB\u53D6\u56FE\u7247",search:"\u641C\u7D22\u4EE3\u7801",write:"\u5199\u5165\u6587\u4EF6",edit:"\u4FEE\u6539\u6587\u4EF6",commands:"\u6267\u884C\u547D\u4EE4",code:"\u8FD0\u884C\u4EE3\u7801",webSearch:"\u8054\u7F51\u641C\u7D22",webFetch:"\u83B7\u53D6\u7F51\u9875",subagents:"\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u8BA1\u5212",questions:"\u53D1\u8D77\u63D0\u95EE",tools:"\u8C03\u7528\u5DE5\u5177",context:"\u4E0A\u4E0B\u6587\u6CE8\u5165",thinking:"\u601D\u8003"},$2={read:"Read file",readImage:"Read image",search:"Search code",write:"Write file",edit:"Edit file",commands:"Run command",code:"Run code",webSearch:"Web search",webFetch:"Fetch page",subagents:"Subagent",plan:"Update plan",questions:"Ask user",tools:"Tool call",context:"Context injection",thinking:"Thinking"};function mp(e,t="zh"){let n=Mn(e);return n==="tools"&&e.trim()?e.trim():t==="en"?$2[n]:J2[n]}function ew(e,t="zh"){if(e==null||!Number.isFinite(e)||e<0)return"";let n=t==="en";if(e<1e3)return n?"<1s":"\u4E0D\u5230 1 \u79D2";let a=Math.max(1,Math.round(e/1e3));if(a<60)return n?`${a}s`:`${a} \u79D2`;let i=Math.floor(a/60),r=a%60;return n?r>0?`${i}m ${r}s`:`${i}m`:r>0?`${i} \u5206 ${r} \u79D2`:`${i} \u5206`}function tw(e){let t=e.locale??"zh",n=t==="en";if(e.error)return n?"Failed":"\u5904\u7406\u5931\u8D25";let a=ew(e.durationMs,t);return a?n?`Completed in ${a}`:a.startsWith("\u4E0D\u5230")?`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6${a}`:`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6 ${a}`:n?"Completed":"\u5DF2\u5B8C\u6210"}function nw(e){return e.trim().replace(/^\/Users\/[^/]+\//,"~/")}function aw(e){let t=[],n=new Set,a=/(?:~\/|\/[^\s"'`<>()[\],;:]+\/)?(?:AGENTS|CLAUDE)\.md\b/gi,i;for(;(i=a.exec(e))!==null;){let r=nw(i[0]);n.has(r)||(n.add(r),t.push(r))}return t}function cp(e,t,n){let a=e.trim();if(!a)return null;let i=(n??"").toLowerCase();if(i==="runtime-context")return{id:`ctx-${t}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:a};if(i==="skill-catalog"||i==="available_skills"||i==="skills")return{id:`ctx-${t}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:a};if(i==="time-context")return{id:`ctx-${t}-time-context`,label:"time-context",tags:["time-context"],content:a};let r=aw(a);if(r.length>0)return{id:`ctx-${t}-agents`,label:r.join(", "),tags:r,content:a};let o=a.toLowerCase();if(o.includes("runtime-context")||o.includes("runtime context")||o.includes("working directory")&&(o.includes("platform")||o.includes("shell")||o.includes("os"))||o.includes("operating system")&&o.includes("workspace"))return{id:`ctx-${t}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:a};if(o.includes("skill-catalog")||o.includes("available skills")||o.includes("skill.md"))return{id:`ctx-${t}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:a};if(o.includes("time-context")||/\b(?:current\s+(?:date|time)|today'?s\s+date|local\s+time)\b/i.test(a))return{id:`ctx-${t}-time-context`,label:"time-context",tags:["time-context"],content:a};let l=n?n.trim():"system-reminder";return{id:`ctx-${t}-${l.replace(/[^a-z0-9_-]/gi,"").toLowerCase()||"context"}`,label:l,content:a}}function Fs(e){let t=String(e??"");if(!t)return[];let n=[],a=0,i=/<(runtime-context|skill-catalog|time-context|available_skills)\b[^>]*>([\s\S]*?)<\/\1>/gi,r=/<(system-reminder|skill_content)\b([^>]*)>([\s\S]*?)(?:<\/\1>|$)/gi,o;for(;(o=r.exec(t))!==null;){let l=o[1].toLowerCase(),s=o[2]??"",d=(o[3]??"").trim();if(!d)continue;if(l==="skill_content"){let y=/\bname\s*=\s*["']([^"']+)["']/i.exec(s)?.[1]?.trim()||"skill-content";n.push({id:`ctx-${a++}-skill`,label:y,tags:[y],content:d});continue}let u=!1;i.lastIndex=0;let c,p=[];for(;(c=i.exec(d))!==null;){u=!0,p.push([c.index,c.index+c[0].length]);let h=cp(c[2],a++,c[1]);h&&n.push(h)}if(u){let h="",y=0;for(let[C,f]of p)h+=d.slice(y,C),y=f;h+=d.slice(y);let x=cp(h,a++);x&&n.push(x)}else{let h=cp(d,a++);h&&n.push(h)}}return n}function iw(e,t,n=500){let[a,i]=(0,Zn.useState)(e),r=(0,Zn.useRef)(Date.now()),o=(0,Zn.useRef)(e),l=(0,Zn.useRef)(null);return o.current=e,(0,Zn.useEffect)(()=>{let s=()=>{l.current!==null&&(clearTimeout(l.current),l.current=null)};if(!t||n<=0){s(),a!==e&&(r.current=Date.now(),i(e));return}if(e===a){s();return}if(!a){s(),r.current=Date.now(),i(e);return}let d=Date.now()-r.current;if(d>=n){s(),r.current=Date.now(),i(e);return}s();let u=Math.max(16,n-d);return l.current=setTimeout(()=>{l.current=null,r.current=Date.now(),i(o.current)},u),s},[e,t,n,a]),t?a:e}function jo({active:e=!1,children:t,className:n,as:a="span"}){return Zn.default.createElement(a,{className:n?`dui-shimmer ${n}`:"dui-shimmer","data-active":e?"true":"false"},t)}var rw=/^(?:(dsh-ui)|visual(?:-(svg|html|diagram|chart|dsh-ui))?)(?:\s+(.*))?$/i,E1=/^(?:https?:\/\/|mailto:|#|\/(?!\/))/i,ow=/^\[((?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*)\]$/i;function lw(e){if(!e)return{};let t={},n=/title\s*=\s*(?:"([^"]+)"|'([^']+)'|(\S+))/i.exec(e);n&&(t.title=(n[1]??n[2]??n[3]??"").trim());let a=/caption\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(e);a&&(t.caption=(a[1]??a[2]??"").trim());let i=/height\s*=\s*(\d{2,4})/i.exec(e);return i&&(t.height=Number(i[1])),t}function sw(e,t,n,a){let i=lw(t),r=n.trim(),o=e?e.toLowerCase():void 0;if(!o&&r.startsWith("{")&&r.endsWith("}"))try{let u=JSON.parse(r),c=u.kind;if((c==="svg"||c==="html"||c==="diagram"||c==="chart"||c==="dsh-ui")&&typeof u.content=="string")return{kind:c,title:typeof u.title=="string"?u.title:i.title,caption:typeof u.caption=="string"?u.caption:i.caption,content:u.content,aspectRatio:typeof u.aspectRatio=="string"?u.aspectRatio:void 0,height:typeof u.height=="number"?u.height:i.height,rawLanguage:"visual",closed:a}}catch{}let l=i.title,s=i.caption;if(!l){let u=/^<!--\s*title:\s*(.+?)\s*-->/i.exec(r);u&&(l=u[1].trim())}if(!s){let u=/<!--\s*caption:\s*(.+?)\s*-->/i.exec(r);u&&(s=u[1].trim())}return{kind:o??(/<svg[\s>]/i.test(r)?"svg":"html"),...l?{title:l}:{},...s?{caption:s}:{},content:r,...i.height?{height:i.height}:{},rawLanguage:o==="dsh-ui"?"dsh-ui":e?`visual-${e.toLowerCase()}`:"visual",closed:a}}function vp(e){let t=e.trim();return t.startsWith("|")&&(t=t.slice(1)),t.endsWith("|")&&(t=t.slice(0,-1)),t.split("|").map(n=>n.trim())}function uw(e){let t=e.trim();if(!t.includes("-"))return!1;let n=vp(t);return n.length>0&&n.every(a=>/^:?-{2,}:?$/.test(a))}function cw(e){let t=e,n="";for(;t.length>0;){let a=t[t.length-1];if(/[.,;:!?'"，。；：！？、]/.test(a)){n=a+n,t=t.slice(0,-1);continue}if(a===")"){let i=(t.match(/\(/g)||[]).length;if((t.match(/\)/g)||[]).length>i){n=a+n,t=t.slice(0,-1);continue}}if(a==="]"){let i=(t.match(/\[/g)||[]).length;if((t.match(/\]/g)||[]).length>i){n=a+n,t=t.slice(0,-1);continue}}break}return{url:t,trailing:n}}function dw(e){let t=String(e??"").replace(/\r\n/g,`
`).split(`
`),n=[],a=0;for(;a<t.length;){let i=t[a]??"",r=i.trim();if(!r){a+=1;continue}let o=/^(`{3,}|~{3,})\s*(.*)$/.exec(r);if(o){let d=o[1],u=d[0],c=d.length,p=(o[2]??"").trim(),h=[],y=!1;for(a+=1;a<t.length;){let C=(t[a]??"").trim();if(C.startsWith(u.repeat(c))&&C.replace(new RegExp(`\\${u}`,"g"),"").trim()===""){y=!0,a+=1;break}h.push(t[a]??""),a+=1}let x=rw.exec(p);if(x){let C=x[1]||x[2],f=x[3];n.push({type:"visual",payload:sw(C,f,h.join(`
`),y)})}else n.push({type:"code",lang:p.split(/\s+/)[0]||"",code:h.join(`
`),closed:y});continue}if(r.startsWith("$$")){let d=/^\$\$(.+)\$\$$/.exec(r);if(d){n.push({type:"math",latex:d[1].trim()}),a+=1;continue}let u=[],c=r.slice(2).trim();for(c&&u.push(c),a+=1;a<t.length;){let p=(t[a]??"").trim();if(p.endsWith("$$")){let h=p.slice(0,-2).trim();h&&u.push(h),a+=1;break}u.push(t[a]??""),a+=1}n.push({type:"math",latex:u.join(`
`).trim()});continue}if(r.startsWith("\\[")){let d=/^\\\[(.+)\\\]$/.exec(r);if(d){n.push({type:"math",latex:d[1].trim()}),a+=1;continue}let u=[],c=r.slice(2).trim();for(c&&u.push(c),a+=1;a<t.length;){let p=(t[a]??"").trim();if(p.endsWith("\\]")){let h=p.slice(0,-2).trim();h&&u.push(h),a+=1;break}u.push(t[a]??""),a+=1}n.push({type:"math",latex:u.join(`
`).trim()});continue}if(/^(?:---+|\*\*\*+|___+)$/.test(r)){n.push({type:"hr"}),a+=1;continue}let l=/^(#{1,4})\s+(.+)$/.exec(r);if(l){n.push({type:"heading",level:Math.min(4,l[1].length),text:l[2].trim()}),a+=1;continue}if(/^>\s?/.test(r)){let d=[];for(;a<t.length&&/^>\s?/.test((t[a]??"").trim());)d.push((t[a]??"").trim().replace(/^>\s?/,"")),a+=1;n.push({type:"blockquote",lines:d});continue}if(r.includes("|")&&a+1<t.length&&uw(t[a+1]??"")){let d=vp(i);a+=2;let u=[];for(;a<t.length;){let c=(t[a]??"").trim();if(!c||!c.includes("|"))break;u.push(vp(c)),a+=1}n.push({type:"table",headers:d,rows:u});continue}if(/^\s*[-*•]\s+/.test(i)){let d=[];for(;a<t.length&&/^\s*[-*•]\s+/.test(t[a]??"");)d.push((t[a]??"").replace(/^\s*[-*•]\s+/,"")),a+=1;n.push({type:"ul",items:d});continue}if(/^\s*\d+[.)]\s+/.test(i)){let d=[];for(;a<t.length&&/^\s*\d+[.)]\s+/.test(t[a]??"");)d.push((t[a]??"").replace(/^\s*\d+[.)]\s+/,"")),a+=1;n.push({type:"ol",items:d});continue}let s=[i];for(a+=1;a<t.length;){let d=t[a]??"",u=d.trim();if(!u||/^(`{3,}|~{3,})/.test(u)||u.startsWith("$$")||u.startsWith("\\[")||/^(#{1,4})\s+/.test(u)||/^>\s?/.test(u)||/^\s*[-*•]\s+/.test(d)||/^\s*\d+[.)]\s+/.test(d)||/^(?:---+|\*\*\*+|___+)$/.test(u))break;s.push(d),a+=1}n.push({type:"paragraph",text:s.join(`
`)})}return n}function pw(e){let t=[],n=/(`[^`\n]+`|\[\[[^\]\n]+?\]\]|\[(?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*\]|\[[^\]\n]+\]\([^)\n]+\)|\\\((?:[^\\\n]|\\(?!\)))+?\\\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+?(?<!\s)\*|\$(?!\$)(?!\s)[^$\n]+?(?<!\s)\$|https?:\/\/[^\s<>"\u3000-\u303f\uff00-\uffef\u4e00-\u9fff]+)/gi,a=0,i;for(;(i=n.exec(e))!==null;){i.index>a&&t.push({type:"text",value:e.slice(a,i.index)});let r=i[0];if(r.startsWith("`")&&r.endsWith("`"))t.push({type:"code",value:r.slice(1,-1)});else if(r.startsWith("[[")&&r.endsWith("]]")){let o=r.slice(2,-2),l=o.indexOf("|"),s=(l>=0?o.slice(0,l):o).trim(),d=(l>=0?o.slice(l+1):o).trim();s?t.push({type:"citation",citation:{kind:"note",raw:r,noteRef:s,label:d||s}}):t.push({type:"text",value:r})}else if(ow.test(r)){let l=r.slice(1,-1).split(/\s*[,，、;；]\s*/).filter(Boolean),s=[];for(let d of l){let u=/(\d+)/.exec(d);u&&s.push(Number(u[1]))}if(s.length===1)t.push({type:"citation",citation:{kind:"page",raw:r,page:s[0],label:`p.${s[0]}`}});else if(s.length>1)for(let d of s)t.push({type:"citation",citation:{kind:"page",raw:`[p.${d}]`,page:d,label:`p.${d}`}});else t.push({type:"text",value:r})}else if(r.startsWith("[")&&r.includes("](")&&r.endsWith(")")){let o=r.indexOf("]("),l=r.slice(1,o),s=r.slice(o+2,-1).trim();E1.test(s)?t.push({type:"link",label:l,href:s}):t.push({type:"text",value:l})}else if(r.startsWith("\\(")&&r.endsWith("\\)")){let o=r.slice(2,-2).trim();o?t.push({type:"math",value:o}):t.push({type:"text",value:r})}else if(r.startsWith("**")&&r.endsWith("**"))t.push({type:"bold",value:r.slice(2,-2)});else if(r.startsWith("~~")&&r.endsWith("~~"))t.push({type:"strike",value:r.slice(2,-2)});else if(r.startsWith("*")&&r.endsWith("*"))t.push({type:"italic",value:r.slice(1,-1)});else if(r.startsWith("$")&&r.endsWith("$")){let o=r.slice(1,-1);/^\d[\d.,]*(\s+(to|and|-|–)\s+)?/i.test(o)&&!/[\\^_=+\-*/(){}]/.test(o)?t.push({type:"text",value:r}):t.push({type:"math",value:o})}else if(/^https?:\/\//i.test(r)){let{url:o,trailing:l}=cw(r);o&&E1.test(o)?(t.push({type:"link",label:o,href:o}),l&&t.push({type:"text",value:l})):t.push({type:"text",value:r})}else t.push({type:"text",value:r});a=i.index+r.length}return a<e.length&&t.push({type:"text",value:e.slice(a)}),t}function hw(e,t){let n=globalThis?.katex;if(!n||typeof n.renderToString!="function")return null;try{let a=n.renderToString(e,{displayMode:t,throwOnError:!0,strict:!1});return typeof a=="string"&&a.length>0&&!a.includes("katex-error")?a:null}catch{return null}}function fw(e){return e.replace(/<script[\s\S]*?<\/script>/gi,"").replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,"").replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,"").replace(/javascript\s*:/gi,"")}function gw({payload:e,locale:t}){return(0,K.jsx)("div",{className:"dui-tray dui-visual-skeleton",role:"status","aria-live":"polite",children:(0,K.jsxs)("div",{className:"dui-tray-inner dui-visual-skeleton-inner",children:[(0,K.jsxs)("div",{className:"dui-visual-skeleton-row",children:[(0,K.jsx)(Tn,{size:13,className:"dui-activity-spinner"}),(0,K.jsx)("span",{className:"dui-visual-skeleton-label",children:e.title?t==="en"?`Generating visual view: ${e.title}\u2026`:`\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\uFF1A${e.title}\u2026`:t==="en"?"Generating visual view\u2026":"\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\u2026"})]}),(0,K.jsxs)("div",{className:"dui-visual-skeleton-bars","aria-hidden":"true",children:[(0,K.jsx)("span",{className:"dui-skeleton-line",style:{width:"78%"}}),(0,K.jsx)("span",{className:"dui-skeleton-line",style:{width:"54%"}})]})]})})}function mw({payload:e,locale:t}){let[n,a]=(0,Qa.useState)(!1),i=(0,Qa.useMemo)(()=>e.kind==="svg"?fw(e.content):"",[e.kind,e.content]),r=()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(e.content).then(()=>{a(!0),window.setTimeout(()=>a(!1),1600)})};return(0,K.jsxs)("div",{className:"dui-tray dui-visual-fallback",children:[(0,K.jsxs)("div",{className:"dui-tray-head",children:[(0,K.jsxs)("div",{className:"dui-visual-fallback-meta",children:[(0,K.jsx)("span",{className:"dui-pill",children:e.kind.toUpperCase()}),e.title&&(0,K.jsx)("span",{className:"dui-visual-fallback-title",children:e.title})]}),(0,K.jsx)("button",{type:"button",className:"dui-icon-btn","aria-label":t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",title:t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",onClick:r,children:n?(0,K.jsx)(Ai,{size:12}):(0,K.jsx)(Cp,{size:12})})]}),(0,K.jsxs)("div",{className:"dui-tray-inner dui-visual-fallback-body",children:[e.kind==="svg"&&/<svg[\s>]/i.test(i)?(0,K.jsx)("div",{className:"dui-visual-svg-stage",dangerouslySetInnerHTML:{__html:i}}):e.kind==="html"?(0,K.jsx)("iframe",{className:"dui-visual-iframe",sandbox:"allow-scripts",title:e.title||"Visual preview",style:{height:e.height?`${Math.min(640,Math.max(160,e.height))}px`:"260px"},srcDoc:e.content}):(0,K.jsx)("pre",{className:"dui-md-pre",children:(0,K.jsx)("code",{children:e.content})}),e.caption&&(0,K.jsx)("p",{className:"dui-visual-caption",children:e.caption})]})]})}function vw({lang:e,code:t,locale:n}){let[a,i]=(0,Qa.useState)(!1);return(0,K.jsxs)("div",{className:"dui-md-codewrap",children:[(0,K.jsxs)("div",{className:"dui-md-codebar",children:[(0,K.jsx)("span",{className:"dui-mono dui-md-codelang",children:e||"code"}),(0,K.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":n==="en"?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).then(()=>{i(!0),window.setTimeout(()=>i(!1),1600)})},children:[a?(0,K.jsx)(Ai,{size:11}):(0,K.jsx)(Cp,{size:11}),(0,K.jsx)("span",{children:a?n==="en"?"Copied":"\u5DF2\u590D\u5236":n==="en"?"Copy":"\u590D\u5236"})]})]}),(0,K.jsx)("pre",{className:"dui-md-pre",children:(0,K.jsx)("code",{children:t})})]})}function Si({text:e,className:t,locale:n="zh",streaming:a=!1,renderMath:i,renderVisualBlock:r,onCitationClick:o}){let l=(0,Qa.useMemo)(()=>dw(e),[e]),s=(c,p)=>{if(i)try{let h=i(c,p);if(h!=null)return h}catch{}else{let h=hw(c,p);if(h)return(0,K.jsx)("span",{className:"dui-md-katex",dangerouslySetInnerHTML:{__html:h}})}return p?(0,K.jsx)("pre",{className:"dui-md-pre",children:(0,K.jsx)("code",{children:c})}):(0,K.jsx)("code",{className:"dui-md-code",children:c})},d=(c,p=0)=>pw(c).map((y,x)=>{switch(y.type){case"text":return(0,K.jsx)(Qa.default.Fragment,{children:y.value},x);case"code":return(0,K.jsx)("code",{className:"dui-md-code",children:y.value},x);case"bold":return(0,K.jsx)("strong",{children:p<3?d(y.value,p+1):y.value},x);case"italic":return(0,K.jsx)("em",{children:p<3?d(y.value,p+1):y.value},x);case"strike":return(0,K.jsx)("del",{children:p<3?d(y.value,p+1):y.value},x);case"math":return(0,K.jsx)("span",{className:"dui-md-math-inline",children:s(y.value,!1)},x);case"link":return(0,K.jsx)("a",{className:"dui-md-link",href:y.href,target:y.href.startsWith("#")?void 0:"_blank",rel:"noopener noreferrer",children:y.label},x);case"citation":{let C=y.citation;return(0,K.jsx)("button",{type:"button",className:"dui-citation-pill dui-num","data-kind":C.kind,title:C.kind==="page"?`${n==="en"?"Jump to page":"\u8DF3\u8F6C\u5230\u7B2C"} ${C.page}`:C.noteRef,onClick:()=>o?.(C),children:C.label},x)}}}),u=0;return(0,K.jsx)("div",{className:t?`dui-md ${t}`:"dui-md",children:l.map((c,p)=>{switch(c.type){case"heading":{let h=`dui-md-heading dui-md-h${c.level}`;return(0,K.jsx)("p",{className:h,role:"heading","aria-level":c.level+1,children:d(c.text)},p)}case"paragraph":return(0,K.jsx)("p",{className:"dui-md-p",children:d(c.text)},p);case"code":return(0,K.jsx)(vw,{lang:c.lang,code:c.code,locale:n},p);case"visual":{let h=u++;return a&&c.payload.closed===!1?(0,K.jsx)("div",{className:"dui-md-visual",children:(0,K.jsx)(gw,{payload:c.payload,locale:n})},p):(0,K.jsx)("div",{className:"dui-md-visual",children:r?r(c.payload,h):(0,K.jsx)(mw,{payload:c.payload,locale:n})},p)}case"math":return(0,K.jsx)("div",{className:"dui-md-math-block",children:s(c.latex,!0)},p);case"ul":return(0,K.jsx)("ul",{className:"dui-md-list",children:c.items.map((h,y)=>(0,K.jsx)("li",{children:d(h)},y))},p);case"ol":return(0,K.jsx)("ol",{className:"dui-md-list",children:c.items.map((h,y)=>(0,K.jsx)("li",{children:d(h)},y))},p);case"blockquote":return(0,K.jsx)("div",{className:"dui-md-quote",role:"note",children:c.lines.map((h,y)=>(0,K.jsx)("p",{className:"dui-md-p",children:d(h)},y))},p);case"table":return(0,K.jsx)("div",{className:"dui-md-table-wrap",children:(0,K.jsxs)("table",{className:"dui-md-table",children:[(0,K.jsx)("thead",{children:(0,K.jsx)("tr",{children:c.headers.map((h,y)=>(0,K.jsx)("th",{children:d(h)},y))})}),(0,K.jsx)("tbody",{children:c.rows.map((h,y)=>(0,K.jsx)("tr",{children:h.map((x,C)=>(0,K.jsx)("td",{children:d(x)},C))},y))})]})},p);case"hr":return(0,K.jsx)("hr",{className:"dui-md-hr"},p)}})})}var bw=["pinned","today","yesterday","last7days","older"];function H1(e){if(e==null||e==="")return null;let t=typeof e=="number"?e:Date.parse(e);return Number.isFinite(t)?t:null}function xw(e,t){let n=t==="en";switch(e){case"pinned":return n?"Pinned":"\u7F6E\u9876";case"today":return n?"Today":"\u4ECA\u5929";case"yesterday":return n?"Yesterday":"\u6628\u5929";case"last7days":return n?"Last 7 days":"\u8FD1 7 \u5929";case"older":return n?"Older":"\u66F4\u65E9"}}function js(e,t="\u65B0\u5BF9\u8BDD"){let n=String(e??"");if(!n.trim())return t;n=n.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi," ").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi," ").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi," ").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi," ").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi," ");let a=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*([\s\S]+)$/.exec(n);return a&&a[1].trim()&&(n=a[1]),n=n.replace(/(?:`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:`{3,}|~{3,})/g," ").replace(/(?:`{3,}|~{3,})[^\n]*[\s\S]*$/g," "),n=n.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]]+)\]\]/g,"$1").replace(/!\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/`([^`]+)`/g,"$1").replace(/^[#>\s\-*•]+/gm,"").replace(/^\s*\d+[.)]\s+/gm,"").replace(/(\*\*|__|~~|\*|_)/g,"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(),n?n.length<=48?n:`${n.slice(0,47).trimEnd()}\u2026`:t}function yw(e,t){let n=H1(e);if(n===null)return e?String(e):"";let a=Math.max(0,Math.floor((Date.now()-n)/1e3));if(a<45)return t==="en"?"Just now":"\u521A\u521A";let i=Math.floor(a/60);if(i<60)return t==="en"?`${i}m ago`:`${i} \u5206\u949F\u524D`;let r=Math.floor(i/60);if(r<24)return t==="en"?`${r}h ago`:`${r} \u5C0F\u65F6\u524D`;let o=Math.floor(r/24);if(o===1)return t==="en"?"Yesterday":"\u6628\u5929";if(o<7)return t==="en"?`${o}d ago`:`${o} \u5929\u524D`;let l=new Date(n);return`${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")}`}function ww(e,t){let n=t?.locale??"zh",a=t?.nowMs??Date.now(),i=new Date(a),r=new Date(i.getFullYear(),i.getMonth(),i.getDate()).getTime(),o=r-864e5,l=r-7*864e5,s={pinned:[],today:[],yesterday:[],last7days:[],older:[]};e.forEach((u,c)=>{let p=H1(u.updatedAt),h={item:u,ts:p??-1/0,idx:c};u.pinned?s.pinned.push(h):p!==null&&p>=r?s.today.push(h):p!==null&&p>=o?s.yesterday.push(h):p!==null&&p>=l?s.last7days.push(h):s.older.push(h)});let d=[];for(let u of bw){let c=s[u];c.length!==0&&(c.sort((p,h)=>h.ts!==p.ts?h.ts-p.ts:p.idx-h.idx),d.push({key:u,label:xw(u,n),items:c.map(p=>p.item)}))}return d}function kw({sessions:e,activeSessionId:t,locale:n="zh",scopeFilters:a,activeScopeFilter:i,onScopeFilterChange:r,onSelectSession:o,onNewSession:l,onDeleteSession:s,onRenameSession:d,onTogglePinSession:u,onClose:c,pageSize:p=25,nowMs:h,className:y}){let x=n==="en",C=Math.max(1,Math.floor(p)),[f,m]=(0,at.useState)(""),[g,v]=(0,at.useState)(C),[k,N]=(0,at.useState)(-1),[A,T]=(0,at.useState)(null),[j,F]=(0,at.useState)(""),[X,L]=(0,at.useState)(null),ae=(0,at.useRef)(null),B=(0,at.useRef)(null),P=(0,at.useRef)(null);(0,at.useEffect)(()=>{v(C),N(-1)},[f,i,C]),(0,at.useEffect)(()=>{A&&B.current&&(B.current.focus(),B.current.select())},[A]),(0,at.useEffect)(()=>{X&&P.current&&P.current.focus()},[X]);let J=(0,at.useMemo)(()=>{let H=f.trim().toLowerCase();return H?e.filter(I=>{let ie=js(I.title,"").toLowerCase(),le=(I.title||"").toLowerCase(),fe=(I.preview||"").toLowerCase(),q=(I.scopeLabel||"").toLowerCase();return ie.includes(H)||le.includes(H)||fe.includes(H)||q.includes(H)}):e},[e,f]),G=(0,at.useMemo)(()=>ww(J,{locale:n,nowMs:h}),[J,n,h]),{visibleGroups:Q,flatVisibleItems:O,totalMatchedCount:D,remainingCount:_}=(0,at.useMemo)(()=>{let H=[],I=[],ie=g,le=0;for(let fe of G){if(le+=fe.items.length,ie<=0)continue;let q=fe.items.slice(0,ie);q.length>0&&(I.push({key:fe.key,label:fe.label,totalInGroup:fe.items.length,items:q}),H.push(...q),ie-=q.length)}return{visibleGroups:I,flatVisibleItems:H,totalMatchedCount:le,remainingCount:Math.max(0,le-H.length)}},[G,g]),w=(0,at.useCallback)(H=>{let I=j.trim();T(null),I&&d&&d(H,I)},[j,d]),R=(0,at.useCallback)(H=>{L(null),T(H.id),F(js(H.title,x?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"))},[x]),Y=H=>{if(A){H.key==="Escape"&&(H.preventDefault(),H.stopPropagation(),T(null));return}if(X){H.key==="Escape"&&(H.preventDefault(),H.stopPropagation(),L(null));return}if(H.key==="ArrowDown"){if(O.length===0)return;H.preventDefault(),N(I=>(I+1)%O.length)}else if(H.key==="ArrowUp"){if(O.length===0)return;H.preventDefault(),N(I=>I<=0?O.length-1:I-1)}else if(H.key==="Enter"&&k>=0&&k<O.length){let I=O[k];I&&(H.preventDefault(),o?.(I.id),c?.())}else H.key==="Escape"&&(H.preventDefault(),H.stopPropagation(),f?m(""):c?.())},ce=0;return(0,ne.jsxs)("div",{className:y?`dui-history-panel ${y}`:"dui-history-panel",role:"dialog","aria-label":x?"Conversation history":"\u5386\u53F2\u5BF9\u8BDD\u5217\u8868",onKeyDown:Y,children:[(0,ne.jsxs)("div",{className:"dui-history-drawer-head",children:[(0,ne.jsxs)("div",{className:"dui-history-drawer-head-left",children:[(0,ne.jsx)("span",{className:"dui-history-drawer-title",children:x?"History":"\u5386\u53F2\u5BF9\u8BDD"}),e.length>0&&(0,ne.jsx)("span",{className:"dui-history-count dui-num",children:e.length})]}),l&&(0,ne.jsxs)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{c?.(),l()},children:[(0,ne.jsx)(Sp,{size:12}),(0,ne.jsx)("span",{children:x?"New chat":"\u65B0\u5EFA\u5BF9\u8BDD"})]})]}),(0,ne.jsxs)("div",{className:"dui-history-controls",children:[(0,ne.jsxs)("div",{className:"dui-history-search-box",children:[(0,ne.jsx)(Ps,{size:13,className:"dui-history-search-icon"}),(0,ne.jsx)("input",{ref:ae,type:"text",className:"dui-history-search-input",value:f,placeholder:x?"Search conversations\u2026":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD\u2026","aria-label":x?"Search conversations":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD",onChange:H=>m(H.target.value)}),f&&(0,ne.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":x?"Clear search":"\u6E05\u9664\u641C\u7D22",onClick:()=>{m(""),ae.current?.focus()},children:(0,ne.jsx)(kp,{size:11})})]}),a&&a.length>0&&(0,ne.jsx)("div",{className:"dui-history-scopes",role:"tablist","aria-label":x?"Filter by scope":"\u6309\u8303\u56F4\u7B5B\u9009",children:a.map(H=>{let I=H.id===i;return(0,ne.jsx)("button",{type:"button",role:"tab","aria-selected":I,className:"dui-history-scope-pill","data-active":I?"true":void 0,onClick:()=>r?.(H.id),children:H.label},H.id)})})]}),(0,ne.jsx)("div",{className:"dui-history-list",role:"listbox","aria-label":x?"Conversations":"\u5BF9\u8BDD\u5217\u8868",children:e.length===0?(0,ne.jsx)("div",{className:"dui-history-empty",children:x?"No past conversations yet.":"\u6682\u65E0\u5386\u53F2\u5BF9\u8BDD"}):D===0?(0,ne.jsxs)("div",{className:"dui-history-empty",children:[(0,ne.jsx)("p",{className:"dui-history-empty-text",children:x?"No matching conversations.":"\u672A\u627E\u5230\u5339\u914D\u7684\u5BF9\u8BDD"}),f&&(0,ne.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{m(""),ae.current?.focus()},children:x?"Clear search":"\u6E05\u9664\u641C\u7D22"})]}):(0,ne.jsxs)(ne.Fragment,{children:[Q.map(H=>(0,ne.jsxs)("div",{className:"dui-history-group","data-group":H.key,children:[(0,ne.jsxs)("div",{className:"dui-history-group-head",children:[(0,ne.jsx)("span",{className:"dui-history-group-label",children:H.label}),(0,ne.jsx)("span",{className:"dui-history-group-count dui-num",children:H.totalInGroup})]}),H.items.map(I=>{let ie=ce++,le=I.id===t||!!I.active,fe=ie===k,q=A===I.id,re=X===I.id,te=js(I.title,x?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"),it=yw(I.updatedAt,n),V=typeof I.messageCount=="number"&&I.messageCount>0?x?`${I.messageCount}`:`${I.messageCount} \u6761`:null;return(0,ne.jsx)("div",{className:"dui-history-item","data-active":le?"true":void 0,"data-highlighted":fe?"true":void 0,"data-confirming":re?"true":void 0,"data-running":I.running?"true":void 0,"data-unread":I.unread?"true":void 0,role:"option","aria-selected":le,onMouseEnter:()=>N(ie),children:q?(0,ne.jsxs)("div",{className:"dui-history-rename-row",children:[(0,ne.jsx)("input",{ref:B,type:"text",className:"dui-history-rename-input",value:j,"aria-label":x?"Rename conversation":"\u91CD\u547D\u540D\u5BF9\u8BDD",onChange:S=>F(S.target.value),onBlur:()=>w(I.id),onKeyDown:S=>{S.nativeEvent.isComposing||(S.key==="Enter"?(S.preventDefault(),w(I.id)):S.key==="Escape"&&(S.preventDefault(),S.stopPropagation(),T(null)))}}),(0,ne.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":x?"Save title":"\u4FDD\u5B58\u6807\u9898",onMouseDown:S=>S.preventDefault(),onClick:()=>w(I.id),children:(0,ne.jsx)(Ai,{size:12})})]}):(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsxs)("button",{type:"button",className:"dui-history-item-main",onClick:()=>{L(null),o?.(I.id),c?.()},children:[(0,ne.jsxs)("div",{className:"dui-history-item-top",children:[(0,ne.jsxs)("span",{className:"dui-history-item-title-wrap",children:[I.unread&&(0,ne.jsx)("span",{className:"dui-history-unread-dot","aria-label":x?"Unread":"\u672A\u8BFB",title:x?"Unread reply":"\u6709\u672A\u8BFB\u56DE\u590D"}),I.pinned&&(0,ne.jsx)(m1,{size:11,filled:!0,className:"dui-history-pin-badge"}),(0,ne.jsx)("span",{className:"dui-history-item-title",title:te,children:te})]}),(0,ne.jsxs)("span",{className:"dui-history-item-meta dui-num",children:[I.running&&(0,ne.jsxs)("span",{className:"dui-history-running-pill",children:[(0,ne.jsx)(Tn,{size:10}),(0,ne.jsx)("span",{children:x?"Running":"\u8FD0\u884C\u4E2D"})]}),V&&(0,ne.jsx)("span",{className:"dui-history-item-count",children:V}),it&&(0,ne.jsx)("span",{className:"dui-history-item-time",children:it})]})]}),(I.preview||I.scopeLabel)&&(0,ne.jsxs)("div",{className:"dui-history-item-sub",children:[I.scopeLabel&&(0,ne.jsx)("span",{className:"dui-history-item-scope",children:I.scopeLabel}),I.preview&&(0,ne.jsx)("span",{className:"dui-history-item-preview",children:I.preview})]})]}),re?(0,ne.jsxs)("div",{className:"dui-history-delete-confirm",children:[(0,ne.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-danger",onClick:S=>{S.stopPropagation(),L(null),s?.(I.id)},children:x?"Confirm":"\u786E\u8BA4"}),(0,ne.jsx)("button",{ref:P,type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:S=>{S.stopPropagation(),L(null)},children:x?"Cancel":"\u53D6\u6D88"})]}):(u||d||s)&&(0,ne.jsxs)("div",{className:"dui-history-item-actions",children:[u&&(0,ne.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":I.pinned?x?`Unpin ${te}`:`\u53D6\u6D88\u7F6E\u9876 ${te}`:x?`Pin ${te}`:`\u7F6E\u9876 ${te}`,title:I.pinned?x?"Unpin":"\u53D6\u6D88\u7F6E\u9876":x?"Pin":"\u7F6E\u9876",onClick:S=>{S.stopPropagation(),u(I.id,!I.pinned)},children:(0,ne.jsx)(m1,{size:11,filled:!!I.pinned})}),d&&(0,ne.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${x?"Rename":"\u91CD\u547D\u540D"} ${te}`,title:x?"Rename":"\u91CD\u547D\u540D",onClick:S=>{S.stopPropagation(),R(I)},children:(0,ne.jsx)(h2,{size:11})}),s&&(0,ne.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${x?"Delete":"\u5220\u9664"} ${te}`,title:x?"Delete conversation":"\u5220\u9664\u6B64\u5BF9\u8BDD",onClick:S=>{S.stopPropagation(),T(null),L(I.id)},children:(0,ne.jsx)(c2,{size:11})})]})]})},I.id)})]},H.key)),_>0&&(0,ne.jsx)("div",{className:"dui-history-more-wrap",children:(0,ne.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle dui-history-more-btn dui-num",onClick:()=>v(H=>H+C),children:x?`Load more (${_} remaining)`:`\u52A0\u8F7D\u66F4\u591A\uFF08\u5269\u4F59 ${_} \u6761\uFF09`})})]})})]})}var Sw=new Set(["pending","active","paused","blocked","done","retired"]),bp=["done","active","pending","blocked"];function dp(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Cw(e){return typeof e=="string"&&Sw.has(e)?e:"pending"}function Aw(e){return Array.isArray(e)&&e.length===2&&typeof e[0]=="number"&&Number.isFinite(e[0])&&e[0]>=0&&typeof e[1]=="number"&&Number.isFinite(e[1])&&e[1]>0?[e[0],e[1]]:[0,1]}function Ep(e){if(!dp(e)||!Array.isArray(e.trees))return null;let t=[];for(let n of e.trees){if(!dp(n)||typeof n.id!="string")continue;let a=[];if(Array.isArray(n.tasks))for(let i of n.tasks)!dp(i)||typeof i.id!="string"||typeof i.title!="string"||a.push({id:i.id,parent:typeof i.parent=="string"?i.parent:null,title:i.title,description:typeof i.description=="string"?i.description:"",status:Cw(i.status),done:Aw(i.done),timeShare:typeof i.timeShare=="number"&&i.timeShare>0?i.timeShare:1,remaining:typeof i.remaining=="number"&&i.remaining>=0?i.remaining:void 0,mode:i.mode==="parallel"?"parallel":"serial",note:typeof i.note=="string"?i.note:"",details:typeof i.details=="string"?i.details:""});t.push({id:n.id,title:typeof n.title=="string"?n.title:void 0,tasks:a,createdAt:typeof n.createdAt=="number"?n.createdAt:void 0})}return{trees:t,activeTreeId:typeof e.activeTreeId=="string"?e.activeTreeId:null,error:typeof e.error=="string"?e.error:null}}function N1(e){return e==="active"||e==="blocked"?e:"pending"}function Ew(e){let t=new Map;for(let r of e){if(r.status==="retired")continue;let o=t.get(r.parent);o?o.push(r):t.set(r.parent,[r])}let n=new Map,a=new Set,i=(r,o)=>{if(a.has(r))return;a.add(r);let l=t.get(r);if(!l||l.length===0)return;let s=l.map(g=>{let v=g.done??[0,1],k=i(g.id,g.mode??"serial");if(k)return n.set(g.id,k),{task:g,measure:k};let N=g.status==="done"?1:Math.min(1,v[0]/v[1]),A={done:N,active:0,pending:0,blocked:0};A[N1(g.status)]=1-N;let T={progress:N,status:g.status,remaining:g.status==="done"?0:g.remaining??null,parts:A};return n.set(g.id,T),{task:g,measure:T}}),d=Math.max(...l.map(g=>g.timeShare??1)),u=s.reduce((g,{task:v})=>g+(v.timeShare??1)/d,0),c=s.map(({measure:g})=>g.status),p=c.every(g=>g==="done")?"done":c.includes("active")?"active":c.includes("blocked")?"blocked":c.includes("paused")?"paused":"pending",h=p==="done"?1:Math.min(.9999,s.reduce((g,{task:v,measure:k})=>g+(v.timeShare??1)/d*k.progress,0)/Math.max(1e-4,u)),y=s.map(({measure:g})=>g.remaining??0),x=s.some(({measure:g})=>g.remaining===null)?null:o==="parallel"?Math.max(...y):y.reduce((g,v)=>g+v,0),C={done:h,active:0,pending:0,blocked:0};for(let{task:g,measure:v}of s){let k=(g.timeShare??1)/d/Math.max(1e-4,u);for(let N of bp)C[N]+=k*v.parts[N]}C.done=h;let f=C.active+C.pending+C.blocked;if(f>0)for(let g of["active","pending","blocked"])C[g]=C[g]/f*(1-h);else C[N1(p)]=1-h;let m={progress:h,status:p,remaining:x,parts:C};return n.set(r,m),m};return i(null,"serial"),n}function Gs({timeline:e,running:t=!1,title:n,locale:a="zh",collapsible:i=!1,defaultCollapsed:r=!1,autoCollapseOnComplete:o=!1,suppressEmptyWorkingPill:l=!1,className:s}){let d=(0,ft.useMemo)(()=>Ep(e),[e]),[u,c]=(0,ft.useState)(()=>new Set),p=(0,ft.useMemo)(()=>{if(!d||d.trees.length===0)return null;if(d.activeTreeId){let w=d.trees.find(R=>R.id===d.activeTreeId);if(w)return w}return d.trees[d.trees.length-1]??null},[d]),h=(0,ft.useMemo)(()=>p?p.tasks.filter(w=>w.status!=="retired"):[],[p]),y=(0,ft.useMemo)(()=>Ew(h),[h]),x=(0,ft.useMemo)(()=>{let w=new Map;for(let R of h){let Y=w.get(R.parent);Y?Y.push(R):w.set(R.parent,[R])}return w},[h]),C=(0,ft.useMemo)(()=>{let w=new Map,R=H=>{let I=w.get(H);if(I)return I;let ie=x.get(H)??[];if(ie.length===0){let te={done:h.find(it=>it.id===H)?.status==="done"?1:0,total:1};return w.set(H,te),te}let le=0,fe=0;for(let re of ie){let te=R(re.id);le+=te.done,fe+=te.total}let q={done:le,total:fe};return w.set(H,q),q},Y=0,ce=0;for(let H of h)(x.get(H.id)??[]).length===0&&(ce+=1,H.status==="done"&&(Y+=1)),R(H.id);return{cache:w,allDone:Y,allTotal:ce}},[h,x]),f=h.length>0&&(y.get(null)?.status==="done"||C.allTotal>0&&C.allDone>=C.allTotal),[m,g]=(0,ft.useState)(()=>i&&(r||o&&!t&&f)),v=(0,ft.useRef)(t),k=(0,ft.useRef)(f),N=(0,ft.useRef)(!1);(0,ft.useEffect)(()=>{let w=v.current,R=k.current;if(v.current=t,k.current=f,!(!i||!o)){if(w&&!t){g(!0);return}if(!w&&t&&!N.current){g(!1);return}!t&&!R&&f&&g(!0)}},[t,f,i,o]);let A=(0,ft.useCallback)(()=>{N.current=!0,g(w=>!w)},[]),T=(0,ft.useCallback)(w=>{c(R=>{let Y=new Set(R);return Y.has(w)?Y.delete(w):Y.add(w),Y})},[]);if(!p||h.length===0)return t?l?null:(0,$.jsx)("div",{className:"dui-inline-working",role:"status","aria-live":"polite",children:(0,$.jsx)(jo,{active:!0,children:a==="en"?"Thinking":"\u601D\u8003\u4E2D"})}):null;let j=y.get(null)??{progress:0,status:t?"active":"pending",remaining:null,parts:{done:0,active:0,pending:1,blocked:0}},F=Math.round(j.progress*100),X=Math.min(1,j.parts.done+j.parts.active),L=x.get(null)??[],ae=L.length===1?L[0]:void 0,P=ae!==void 0&&(x.get(ae.id)?.length??0)>0&&p.title!==void 0&&ae.title.trim()===p.title.trim()?x.get(ae.id)??[]:L,J=n||p.title||(a==="en"?"Execution steps":"\u6267\u884C\u6B65\u9AA4"),G=w=>a==="en"?w==="blocked"?"Blocked":w==="paused"?"Paused":w:w==="blocked"?"\u5DF2\u963B\u585E":w==="paused"?"\u5DF2\u6682\u505C":w,Q=w=>w==="done"?(0,$.jsx)("span",{className:"dui-step-icon","data-status":"done","aria-hidden":"true",children:(0,$.jsx)(Ai,{size:10})}):w==="active"?(0,$.jsx)("span",{className:"dui-step-icon","data-status":"active","aria-hidden":"true",children:(0,$.jsx)(Tn,{size:13})}):w==="blocked"||w==="paused"?(0,$.jsx)("span",{className:"dui-step-icon","data-status":w,"aria-hidden":"true",children:(0,$.jsx)("span",{className:"dui-dot","data-state":w==="blocked"?"error":"warn"})}):(0,$.jsx)("span",{className:"dui-step-icon","data-status":"pending","aria-hidden":"true"}),O=(w,R,Y=!1)=>{let ce=x.get(w.id)??[],H=ce.length>0,ie=(y.get(w.id)??{progress:w.status==="done"?1:0,status:w.status,remaining:w.remaining??null,parts:{done:0,active:0,pending:1,blocked:0}}).status,le=H&&u.has(w.id),fe=C.cache.get(w.id),q=H&&w.mode==="parallel"&&ce.length>1,re=!H&&!!w.note&&(ie==="active"||ie==="blocked"||ie==="paused"),te=(0,$.jsxs)($.Fragment,{children:[Q(ie),(0,$.jsxs)("div",{className:"dui-step-content",children:[(0,$.jsxs)("div",{className:"dui-step-primary",children:[(0,$.jsx)("span",{className:H||ie==="active"?"dui-step-title dui-step-title-strong":"dui-step-title",title:w.title,children:w.title}),H&&w.mode==="parallel"&&(0,$.jsxs)("span",{className:"dui-pill","data-tone":"accent",children:[(0,$.jsx)(g1,{size:10}),(0,$.jsx)("span",{children:a==="en"?"Parallel":"\u5E76\u884C"})]}),(0,$.jsxs)("span",{className:"dui-step-meta dui-num",children:[!H&&(ie==="blocked"||ie==="paused")&&(0,$.jsx)("span",{className:"dui-pill","data-tone":ie==="blocked"?"danger":"warn",children:G(ie)}),H&&fe&&(0,$.jsxs)("span",{children:[fe.done,"/",fe.total]}),H&&(0,$.jsx)("span",{className:"dui-step-caret","data-open":le?void 0:"true","aria-hidden":"true",children:(0,$.jsx)(op,{size:12})})]})]}),re&&(0,$.jsx)("span",{className:"dui-step-note",title:w.note,children:w.note})]})]}),it=H?(0,$.jsx)("button",{type:"button",className:"dui-step-row dui-step-row-btn","data-status":ie==="active"&&R>0?"active":ie==="blocked"?"blocked":void 0,"aria-expanded":!le,onClick:()=>T(w.id),children:te}):(0,$.jsx)("div",{className:"dui-step-row","data-status":ie,children:te}),V=ce.length>0?(0,$.jsx)("div",{className:"dui-collapse","data-open":le?void 0:"true",children:(0,$.jsx)("div",{className:"dui-collapse-body",children:q?(0,$.jsx)("div",{className:"dui-step-parallel-grid",children:ce.map((S,U)=>(0,$.jsxs)("div",{className:"dui-step-lane",children:[(0,$.jsxs)("div",{className:"dui-step-lane-caption",children:[(0,$.jsx)(g1,{size:10}),(0,$.jsx)("span",{children:a==="en"?`Branch ${U+1}`:`\u5206\u652F ${U+1}`})]}),O(S,R+1,!0)]},S.id))}):(0,$.jsx)("div",{className:"dui-step-children",children:ce.map(S=>O(S,R+1,!1))})})}):null;return Y?(0,$.jsxs)("div",{children:[it,V]},w.id):(0,$.jsxs)("div",{className:"dui-step-group",children:[it,V]},w.id)},D=a==="en"?`${C.allDone}/${C.allTotal} steps`:`${C.allDone}/${C.allTotal} \u6B65`,_=i&&m;return(0,$.jsx)("div",{className:s?`dui-step-wrap ${s}`:"dui-step-wrap","data-collapsed":_?"true":void 0,role:"region","aria-label":J,children:_?(0,$.jsxs)("button",{type:"button",className:"dui-step-compact-strip","aria-expanded":!1,onClick:A,children:[(0,$.jsxs)("span",{className:"dui-step-overview-left",children:[(0,$.jsx)("span",{className:"dui-step-caret","aria-hidden":"true",children:(0,$.jsx)(op,{size:12})}),(0,$.jsx)("span",{className:"dui-step-compact-title",title:J,children:J}),(0,$.jsx)("span",{className:"dui-step-compact-sep","aria-hidden":"true",children:"\xB7"}),(0,$.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[D," \xB7 ",F,"%"]})]}),(0,$.jsx)("span",{className:"dui-progress-track dui-progress-track-inline",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":F,"aria-label":J,children:bp.map(w=>(0,$.jsx)("span",{className:"dui-progress-seg","data-part":w,style:{width:`${Math.max(0,Math.min(1,j.parts[w]))*100}%`}},w))})]}):(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)("div",{className:"dui-step-overview",children:[i?(0,$.jsxs)("button",{type:"button",className:"dui-step-overview-toggle","aria-expanded":!0,onClick:A,children:[(0,$.jsxs)("span",{className:"dui-step-overview-left",children:[(0,$.jsx)("span",{className:"dui-step-caret","data-open":"true","aria-hidden":"true",children:(0,$.jsx)(op,{size:12})}),(0,$.jsx)("span",{className:"dui-step-plan-title",title:J,children:J})]}),(0,$.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[D," \xB7 ",F,"%"]})]}):(0,$.jsxs)("div",{className:"dui-step-overview-top",children:[(0,$.jsx)("span",{className:"dui-step-plan-title",title:J,children:J}),(0,$.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[D," \xB7 ",F,"%"]})]}),(0,$.jsxs)("div",{className:"dui-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":F,"aria-label":J,children:[bp.map(w=>(0,$.jsx)("span",{className:"dui-progress-seg","data-part":w,style:{width:`${Math.max(0,Math.min(1,j.parts[w]))*100}%`}},w)),(j.status==="active"||t)&&X>0&&(0,$.jsx)("span",{className:"dui-progress-shimmer",style:{width:`${X*100}%`}})]})]}),(0,$.jsx)("div",{className:"dui-collapse","data-open":"true",children:(0,$.jsx)("div",{className:"dui-collapse-body",children:(0,$.jsx)("div",{className:"dui-step-list",role:"tree","aria-label":J,children:P.map(w=>O(w,0,!1))})})})]})})}function wi(e,t){let n=String(e??"");if(!n)return"";if(n=n.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi,"").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi,"").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*$/gi,"").replace(/<command-message\b[^>]*>[\s\S]*$/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*$/gi,""),t?.unwrapUserWrapper!==!1){let a=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*\n?([\s\S]+)$/.exec(n);a&&a[1].trim().length>0&&(n=a[1])}return n.replace(/\n{3,}/g,`

`).trim()}function Nr(e){if(!(e==null||e==="")){if(typeof e=="string")return e;try{return JSON.stringify(e,null,2)}catch{return String(e)}}}function U1(e,t){if(t)return"error";let n=typeof e=="string"?e.toLowerCase().trim():"";return n==="running"||n==="pending"||n==="in_progress"||n==="executing"?"running":n==="error"||n==="failed"||n==="rejected"?"error":"done"}function F1(e,t){return Ya(e,t)}function Is(e){if(!e)return!1;let t=e.trim();return t.startsWith("{")&&(t.endsWith("}")||/"(?:code|description|script|source)"\s*:/.test(t))}function Nw(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let n=e,a=typeof n.name=="string"&&n.name.trim()||typeof n.toolName=="string"&&n.toolName.trim()||typeof n.tool=="string"&&n.tool.trim()||"tool",i=typeof n.id=="string"&&n.id||typeof n.callId=="string"&&n.callId||typeof n.toolCallId=="string"&&n.toolCallId||t,r=n.input??n.args??n.arguments,o=n.output??n.result??n.content??n.error,l=n.durationMs??n.duration_ms??n.elapsedMs,s=typeof l=="number"&&Number.isFinite(l)&&l>=0?l:void 0,d=r!==void 0?Nr(r):void 0,u=o!==void 0?Nr(o):void 0,c=typeof n.summary=="string"&&n.summary.trim()||F1(a,r);return{id:i,name:a,...c?{summary:c}:{},...d!==void 0?{input:d}:{},...u!==void 0?{output:u}:{},status:U1(n.status,!!(n.isError??n.is_error??n.error)),...s!==void 0?{durationMs:s}:{}}}function xp(e,t){if(!Array.isArray(e)||e.length===0)return;let n=[];return e.forEach((a,i)=>{let r=Nw(a,`${t}-sub-${i}`);r&&n.push(r)}),n.length>0?n:void 0}function yp(e,t){if(!e||e.length===0)return t;if(!t||t.length===0)return e;let n=new Map,a=[];for(let i of e){let r={...i};n.set(r.id,r),a.push(r)}for(let i of t){let r=n.get(i.id);if(r)r.name==="tool"&&i.name&&i.name!=="tool"&&(r.name=i.name),!r.summary&&i.summary&&(r.summary=i.summary),!r.input&&i.input&&(r.input=i.input),i.output&&!r.output&&(r.output=i.output),r.durationMs===void 0&&i.durationMs!==void 0&&(r.durationMs=i.durationMs),i.status==="error"?r.status="error":r.status!=="error"&&i.status==="done"&&(r.status="done");else{let o={...i};n.set(o.id,o),a.push(o)}}return a}function T1(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let n=e,a=n.function&&typeof n.function=="object"&&!Array.isArray(n.function)?n.function:null,i=typeof n.name=="string"&&n.name.trim()||typeof n.toolName=="string"&&n.toolName.trim()||typeof a?.name=="string"&&a.name.trim()||"tool",r=typeof n.id=="string"&&n.id||typeof n.callId=="string"&&n.callId||typeof n.toolCallId=="string"&&n.toolCallId||typeof n.tool_call_id=="string"&&n.tool_call_id||t,o=n.input??n.args??n.arguments??a?.arguments,l=n.output??n.result??n.content??n.error,s=n.durationMs??n.duration_ms??n.elapsedMs,d=typeof s=="number"&&Number.isFinite(s)&&s>=0?s:void 0,u=o!==void 0?Nr(o):void 0,c=l!==void 0?Nr(l):void 0,p=typeof n.code=="string"&&n.code.trim().length>0?n.code.replace(/\r\n/g,`
`):void 0,h=typeof n.summary=="string"&&n.summary.trim()?n.summary.trim():void 0,y=xp(n.subCalls??n.sub_calls??n.ptcSubCalls??n.children,r),x=p,C=h&&!Is(h)?h:void 0;if(Mn(i)==="code"){let f=Io({name:i,summary:h,input:u,code:p});!x&&f.code&&(x=f.code),!C&&f.description&&(C=f.description)}return C||(C=F1(i,o)),{id:r,name:i,...C?{summary:C}:{},status:U1(n.status,!!(n.isError??n.is_error??n.error)),...d!==void 0?{durationMs:d}:{},...u!==void 0?{input:u}:{},...c!==void 0?{output:c}:{},...x!==void 0?{code:x}:{},...y?{subCalls:y}:{}}}function Tw(e,t){(e.name==="tool"||!e.name)&&t.name&&t.name!=="tool"&&(e.name=t.name),(!e.summary||Is(e.summary))&&t.summary&&!Is(t.summary)&&(e.summary=t.summary),!e.input&&t.input&&(e.input=t.input),!e.output&&t.output&&(e.output=t.output),!e.code&&t.code&&(e.code=t.code),e.durationMs===void 0&&t.durationMs!==void 0&&(e.durationMs=t.durationMs),t.status==="error"?e.status="error":e.status!=="error"&&t.status==="done"&&(e.status="done");let n=yp(e.subCalls,t.subCalls);if(n&&n.length>0&&(e.subCalls=n),Mn(e.name)==="code"){let a=Io(e);!e.code&&a.code&&(e.code=a.code),(!e.summary||Is(e.summary))&&a.description&&(e.summary=a.description)}}function Mw(e){if(!Array.isArray(e)||e.length===0)return[];let t=[];return e.forEach((n,a)=>{if(!n||typeof n!="object"||Array.isArray(n))return;let i=n,r=typeof i.content=="string"?i.content.trim():"",o=typeof i.label=="string"&&i.label.trim()?i.label.trim():"";if(!r&&!o)return;let l=Array.isArray(i.tags)?i.tags.filter(s=>typeof s=="string"&&s.trim().length>0):void 0;t.push({id:typeof i.id=="string"&&i.id||`ctx-rec-${a}`,label:o||(l?.[0]??"context"),...l&&l.length>0?{tags:l}:{},content:r})}),t}function ki(e,t){if(t.length===0)return e;let n=new Set(e.map(i=>`${i.label}::${i.content}`)),a=[...e];for(let i of t){let r=`${i.label}::${i.content}`;n.has(r)||(n.add(r),a.push(i))}return a}function Dw(e){if(!Array.isArray(e)||e.length===0)return;let t=[];for(let n of e){if(!n||typeof n!="object"||Array.isArray(n))continue;let a=n,i=a.kind;(i==="svg"||i==="html"||i==="diagram"||i==="chart"||i==="dsh-ui")&&typeof a.content=="string"&&t.push({kind:i,content:a.content,...typeof a.title=="string"?{title:a.title}:{},...typeof a.caption=="string"?{caption:a.caption}:{},...typeof a.aspectRatio=="string"?{aspectRatio:a.aspectRatio}:{},...typeof a.height=="number"?{height:a.height}:{},...typeof a.rawLanguage=="string"?{rawLanguage:a.rawLanguage}:{},...typeof a.closed=="boolean"?{closed:a.closed}:{}})}return t.length>0?t:void 0}function j1(e){let t=[],n=new Map,a=[];return e.forEach((i,r)=>{if(!i||typeof i!="object")return;let o=typeof i.role=="string"?i.role.toLowerCase().trim():"",l=!!(i.isMeta??i.is_meta??i.meta);if(o==="tool"||o==="tool_result"){let O=typeof i.toolCallId=="string"&&i.toolCallId||typeof i.tool_call_id=="string"&&i.tool_call_id||typeof i.tool_use_id=="string"&&i.tool_use_id||typeof i.callId=="string"&&i.callId||"",D=O?n.get(O):void 0;if(D){let _=Nr(i.output??i.content??i.result??i.text);_&&(D.output=_),i.isError||i.is_error||i.error?D.status="error":D.status==="running"&&(D.status="done");let w=i.durationMs??i.duration_ms;typeof w=="number"&&Number.isFinite(w)&&w>=0&&(D.durationMs=w);let R=xp(i.subCalls??i.sub_calls??i.ptcSubCalls,D.id);R&&(D.subCalls=yp(D.subCalls,R))}return}if(o!=="user"&&o!=="assistant"&&o!=="system")return;let s=[],d=[],u=new Set,c=[],p=new Map,h=O=>{let D=O.trim();!D||u.has(D)||(u.add(D),d.push(D))},y=O=>{let D=p.get(O.id);D?Tw(D,O):(c.push(O),p.set(O.id,O),n.set(O.id,O))},x=i.reasoningDurationMs??i.reasoning_duration_ms,C=typeof x=="number"&&Number.isFinite(x)&&x>=0?x:void 0,f=typeof i.text=="string"?i.text:"",m=f.trim().length>0;m&&s.push(f),typeof i.content=="string"?!m&&i.content.length>0&&s.push(i.content):Array.isArray(i.content)&&i.content.forEach((O,D)=>{if(typeof O=="string"){!m&&O.length>0&&s.push(O);return}if(!O||typeof O!="object")return;let _=O,w=typeof _.type=="string"?_.type.toLowerCase():"";if(w==="text"||w==="output_text"||w==="input_text")!m&&typeof _.text=="string"&&_.text.length>0&&s.push(_.text);else if(w==="thinking"||w==="reasoning"){let R=typeof _.thinking=="string"&&_.thinking||typeof _.reasoning=="string"&&_.reasoning||typeof _.text=="string"&&_.text||"";R&&h(R);let Y=_.durationMs??_.duration_ms;C===void 0&&typeof Y=="number"&&Number.isFinite(Y)&&Y>=0&&(C=Y)}else if(w==="tool_use"||w==="tool-call"||w==="tool_call"){let R=T1(_,`tool-${r}-${D}`);R&&y(R)}else if(w==="tool_result"||w==="tool-result"){let R=typeof _.tool_use_id=="string"&&_.tool_use_id||typeof _.toolCallId=="string"&&_.toolCallId||typeof _.tool_call_id=="string"&&_.tool_call_id||"",Y=R?n.get(R):void 0;if(Y){let ce=Nr(_.output??_.content??_.result);ce&&(Y.output=ce),_.is_error||_.isError?Y.status="error":Y.status==="running"&&(Y.status="done");let H=_.durationMs??_.duration_ms;typeof H=="number"&&Number.isFinite(H)&&H>=0&&(Y.durationMs=H);let I=xp(_.subCalls??_.sub_calls??_.ptcSubCalls,Y.id);I&&(Y.subCalls=yp(Y.subCalls,I))}}});let g=typeof i.reasoning=="string"&&i.reasoning||typeof i.thinking=="string"&&i.thinking||typeof i.reasoning_content=="string"&&i.reasoning_content||typeof i.reasoningContent=="string"&&i.reasoningContent||"";if(g.trim()){let O=d.join(`

`).trim();g.trim()!==O&&h(g)}let v=i.tools??i.toolCalls??i.tool_calls;Array.isArray(v)&&v.forEach((O,D)=>{let _=T1(O,`tool-${r}-t${D}`);_&&y(_)});let k=s.join(`
`),N=Mw(i.contextInjections??i.context_injections),A=Fs(k),T=ki(N,A),j=wi(k,{unwrapUserWrapper:o==="user"}),F=d.join(`

`).trim()||void 0,X=i.timeline??i.todoTimeline,L=Dw(i.visuals),ae=typeof i.error=="string"&&i.error.trim()?i.error.trim():void 0,B=!!i.streaming,P=i.turnDurationMs??i.turn_duration_ms,J=typeof P=="number"&&Number.isFinite(P)&&P>=0?P:void 0,G=i.durationMs??i.duration_ms??i.elapsedMs,Q=typeof G=="number"&&Number.isFinite(G)&&G>=0?G:void 0;if(o==="user"||o==="system"){T.length>0&&(a=ki(a,T));let O=Array.isArray(i.attachments)?i.attachments.filter(R=>!!(R&&typeof R=="object"&&typeof R.label=="string")):void 0;if(l||!j&&(!O||O.length===0))return;let D=i.createdAt??i.created_at??i.timestamp,_=typeof D=="string"||typeof D=="number"?D:void 0,w=typeof i.id=="string"&&i.id||typeof i.messageId=="string"&&i.messageId||`msg-${r}`;t.push({id:w,role:o,text:j,...O&&O.length>0?{attachments:O}:{},..._!==void 0?{createdAt:_}:{},...l?{isMeta:!0}:{}});return}else{let O=ki(a,T);if(a=[],!j&&!F&&c.length===0&&O.length===0&&!X&&(!L||L.length===0)&&!ae&&!B)return;let D=i.createdAt??i.created_at??i.timestamp,_=typeof D=="string"||typeof D=="number"?D:void 0,w=typeof i.id=="string"&&i.id||typeof i.messageId=="string"&&i.messageId||`msg-${r}`;t.push({id:w,role:"assistant",text:j,..._!==void 0?{createdAt:_}:{},...B?{streaming:!0}:{},...c.length>0?{tools:c}:{},...O.length>0?{contextInjections:O}:{},...Q!==void 0?{durationMs:Q}:{},...J!==void 0?{turnDurationMs:J}:{},...C!==void 0?{reasoningDurationMs:C}:{},...X!=null?{timeline:X}:{},...L?{visuals:L}:{},...ae?{error:ae}:{},...F?{reasoning:F}:{},...l?{isMeta:!0}:{}});return}}),t}function zw(e){let t=[],n=[],a=[],i=()=>{if(n.length===0)return;let r=n;n=[];let o=r.map(B=>wi(B.text,{unwrapUserWrapper:!1})),l=r.some(B=>!!B.streaming),s=-1;for(let B=o.length-1;B>=0;B-=1)if(o[B].length>0){s=B;break}let d=s>=0&&r.slice(s+1).some(B=>!!(B.tools&&B.tools.length>0)),u=l&&d?-1:s,c=[],p,h,y,x,C,f,m=0,g=0,v=0,k=!1,N=new Set,A=[],T=new Set,j=(B,P,J)=>{let G=`${B.label}::${B.content}`;T.has(G)||(T.add(G),c.push({id:`${P}:ctx:${B.id||J}`,kind:"context",item:B}))};a.length>0&&(a.forEach((B,P)=>{j(B,r[0].id,P)}),a=[]);let F=B=>{if(B)for(let P of B){let J=`${P.kind}::${P.title??""}::${P.content}`;N.has(J)||(N.add(J),A.push(P))}};r.forEach((B,P)=>{if(B.createdAt!==void 0){y=B.createdAt;let O=typeof B.createdAt=="number"?B.createdAt:Date.parse(B.createdAt);Number.isFinite(O)&&((C===void 0||O<C)&&(C=O),(f===void 0||O>f)&&(f=O))}B.timeline!==void 0&&B.timeline!==null&&(p=B.timeline),B.error&&(h=B.error),typeof B.turnDurationMs=="number"&&Number.isFinite(B.turnDurationMs)&&B.turnDurationMs>=0&&(x=x===void 0?B.turnDurationMs:Math.max(x,B.turnDurationMs)),typeof B.durationMs=="number"&&Number.isFinite(B.durationMs)&&B.durationMs>=0&&(m+=B.durationMs,g+=1),B.contextInjections&&B.contextInjections.length>0&&B.contextInjections.forEach((O,D)=>{j(O,B.id,D)});let J=Fs(B.text);J.length>0&&J.forEach((O,D)=>{j(O,`${B.id}:inline`,D)});let G=B.reasoning?wi(B.reasoning,{unwrapUserWrapper:!1}):"";if(G){let O=!!(B.tools&&B.tools.length>0);c.push({id:`${B.id}:reasoning`,kind:"reasoning",text:G,streaming:!!(B.streaming&&!o[P]&&!O),...typeof B.reasoningDurationMs=="number"&&Number.isFinite(B.reasoningDurationMs)&&B.reasoningDurationMs>=0?{durationMs:B.reasoningDurationMs}:{}})}let Q=o[P];Q&&P!==u&&c.push({id:`${B.id}:thought`,kind:"thought",text:Q,createdAt:B.createdAt}),B.tools&&B.tools.length>0&&B.tools.forEach((O,D)=>{typeof O.durationMs=="number"&&Number.isFinite(O.durationMs)&&O.durationMs>=0&&(v+=O.durationMs,k=!0),c.push({id:`${B.id}:tool:${O.id||D}`,kind:"tool",trace:O})}),P===u&&F(B.visuals)}),r.forEach((B,P)=>{P!==u&&F(B.visuals)});let X=u>=0?o[u]:"",L=C!==void 0&&f!==void 0&&f>C?f-C:void 0,ae=x!==void 0?x:L!==void 0?L:g>0?m:k?v:void 0;!X&&c.length===0&&p===void 0&&A.length===0&&!h&&!l||t.push({kind:"assistant-turn",id:r[0].id,streaming:l,...h?{error:h}:{},...y!==void 0?{createdAt:y}:{},...ae!==void 0?{durationMs:ae}:{},workSteps:c,...p!==void 0?{timeline:p}:{},finalText:X,finalVisuals:A,messages:r})};for(let r of e)if(r.role==="user"){let o=ki(r.contextInjections?[...r.contextInjections]:[],Fs(r.text));o.length>0&&(a=ki(a,o));let l=wi(r.text,{unwrapUserWrapper:!0}),s=!!(r.attachments&&r.attachments.length>0);if(r.isMeta||!l&&!s)continue;i(),t.push({kind:"user",id:r.id,message:r,text:l})}else if(r.role==="system"){let o=ki(r.contextInjections?[...r.contextInjections]:[],Fs(r.text));o.length>0&&(a=ki(a,o));let l=wi(r.text,{unwrapUserWrapper:!1});if(r.isMeta||!l)continue;i(),t.push({kind:"system",id:r.id,message:r,text:l})}else n.push(r);return i(),t}function Bw(e){return e.status==="running"?!0:!!e.subCalls?.some(t=>t.status==="running")}function Rw(e,t,n){let a=Mn(e.name);if(a==="code"){let r=Io(e),o=e.subCalls?[...e.subCalls].reverse().find(s=>s.status==="running"):void 0;if(o){let s=Mn(o.name),d=r.description||Ya(o.name,o.summary??o.input);return{label:Ga(s,d,!1,t,n),activityKind:s}}let l=r.description||Ya(e.name,e.summary??e.input);return{label:Ga("code",l,!1,t,n),activityKind:"code"}}let i=Ya(e.name,e.summary??e.input);return{label:Ga(a,i,!1,t,n),activityKind:a}}function I1(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),a=t%60;return`${String(n).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function V1(e,t,n){if(!e)return{label:Ga("thinking",void 0,!1,t,n),activityKind:"thinking",showSubagentPill:!1};let a=Math.max(0,Number(e.activeSubagents)||0),i=e.detail?.trim()||void 0;if(e.phase==="tool"&&e.toolName){let r=Mn(e.toolName),o=Ya(e.toolName,i)??i;return{label:Ga(r,o,!1,t,n),activityKind:r,showSubagentPill:r!=="subagents"&&a>0}}if(e.phase==="subagent"||a>0){let r=i||(a>0?n==="en"?`${a} active`:`${a} \u4E2A\u5E76\u884C`:void 0);return{label:Ga("subagents",r,!1,t,n),activityKind:"subagents",showSubagentPill:!1}}return{label:Ga("thinking",void 0,!1,t,n),activityKind:"thinking",showSubagentPill:!1}}function Er(e){return e>=1e3?`${(e/1e3).toFixed(1)}s`:`${Math.round(e)}ms`}function Vs({activity:e,size:t=14}){switch(e){case"context":return(0,b.jsx)(D1,{size:t});case"thinking":return(0,b.jsx)(z1,{size:t});case"read":case"readImage":case"webFetch":return(0,b.jsx)(qs,{size:t});case"search":return(0,b.jsx)(Ps,{size:t});case"write":case"edit":return(0,b.jsx)(R1,{size:t});case"commands":return(0,b.jsx)(B1,{size:t});case"code":return(0,b.jsx)(g2,{size:t});case"webSearch":return(0,b.jsx)(m2,{size:t});case"subagents":return(0,b.jsx)(v2,{size:t});case"plan":return(0,b.jsx)(b2,{size:t});case"questions":return(0,b.jsx)(O1,{size:t});default:return(0,b.jsx)(Ap,{size:t})}}function q1(e){let t=e.trim();if(t.startsWith("{")&&t.endsWith("}")||t.startsWith("[")&&t.endsWith("]"))try{return JSON.stringify(JSON.parse(t),null,2)}catch{return e}return e}function Ow({code:e,locale:t}){let[n,a]=(0,Ee.useState)(!1),i=t==="en";return(0,b.jsxs)("div",{className:"dui-md-codewrap dui-l4-code",children:[(0,b.jsxs)("div",{className:"dui-md-codebar",children:[(0,b.jsx)("span",{className:"dui-md-codelang dui-mono",children:"TypeScript"}),(0,b.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":i?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{let o=typeof navigator<"u"?navigator.clipboard:void 0;o&&typeof o.writeText=="function"&&o.writeText(e).then(()=>{a(!0),setTimeout(()=>a(!1),1600)})},children:[n?(0,b.jsx)(Ai,{size:12}):(0,b.jsx)(Cp,{size:12}),(0,b.jsx)("span",{children:n?i?"Copied":"\u5DF2\u590D\u5236":i?"Copy":"\u590D\u5236"})]})]}),(0,b.jsx)("pre",{className:"dui-md-pre dui-l4-code-pre",children:(0,b.jsx)("code",{children:e})})]})}function _w({subCall:e,locale:t}){let[n,a]=(0,Ee.useState)(e.status==="error"),i=t==="en",r=Mn(e.name),o=mp(e.name,t),l=Ya(e.name,e.summary??e.input)??"",s=!!(e.input||e.output),d=e.status==="running";return(0,b.jsxs)("div",{className:"dui-l4-subcall","data-status":e.status||"done","data-open":n?"true":void 0,children:[(0,b.jsxs)("button",{type:"button",className:"dui-l4-subcall-row",disabled:!s,"aria-expanded":s?n:void 0,onClick:()=>s&&a(u=>!u),children:[(0,b.jsxs)("span",{className:"dui-l4-subcall-icon","data-expandable":s?"true":void 0,"aria-hidden":"true",children:[(0,b.jsx)("span",{className:"dui-l4-subcall-icon-default",children:(0,b.jsx)(Vs,{activity:r,size:13})}),s&&(0,b.jsx)("span",{className:"dui-l4-subcall-icon-chevron",children:n?(0,b.jsx)(Fo,{size:12}):(0,b.jsx)(Ci,{size:12})})]}),(0,b.jsx)("span",{className:"dui-l4-subcall-copy",children:d?(0,b.jsx)(jo,{active:!0,className:"dui-l3-shimmer",children:l?`${o} \xB7 ${l}`:o}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:"dui-l4-subcall-primary",children:o}),l&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,b.jsx)("span",{className:"dui-l4-subcall-detail",title:l,children:l})]})]})}),(e.status==="error"||e.durationMs!==void 0)&&(0,b.jsxs)("span",{className:"dui-l3-meta dui-num",children:[e.status==="error"&&(0,b.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":i?"Error":"\u5931\u8D25"}),e.durationMs!==void 0&&(0,b.jsx)("span",{className:"dui-l3-dur",children:Er(e.durationMs)})]})]}),s&&(0,b.jsx)("div",{className:"dui-collapse","data-open":n?"true":void 0,children:(0,b.jsx)("div",{className:"dui-collapse-body",children:(0,b.jsxs)("div",{className:"dui-l4-subcall-body",children:[e.input&&(0,b.jsxs)("div",{className:"dui-l4-section",children:[(0,b.jsx)("div",{className:"dui-l4-section-label",children:i?"Input":"\u8F93\u5165"}),(0,b.jsx)("pre",{className:"dui-l4-pre",children:(0,b.jsx)("code",{children:q1(e.input)})})]}),e.output&&(0,b.jsxs)("div",{className:"dui-l4-section",children:[(0,b.jsx)("div",{className:"dui-l4-section-label",children:i?"Output":"\u8F93\u51FA"}),(0,b.jsx)("pre",{className:"dui-l4-pre",children:(0,b.jsx)("code",{children:e.output})})]})]})})})]})}function Lw({step:e,locale:t,renderMath:n,renderVisualBlock:a,onCitationClick:i}){let r=e.kind==="tool"&&e.trace.status==="error",[o,l]=(0,Ee.useState)(r),s=t==="en",d,u="",c="",p=!1,h,y,x=!1,C=e.kind==="tool"&&Mn(e.trace.name)==="code",f=C?Io(e.trace):null,m=e.kind==="tool"&&e.trace.subCalls?e.trace.subCalls:[],g=m.some(k=>k.status==="running");if(e.kind==="context")d=(0,b.jsx)(D1,{size:14}),u=s?"Context injection":"\u4E0A\u4E0B\u6587\u6CE8\u5165",c=e.item.label,x=!!(e.item.content||e.item.tags&&e.item.tags.length>0);else if(e.kind==="reasoning"){let k=!!e.streaming;d=(0,b.jsx)(z1,{size:14,className:k?"dui-thinking-pulse":void 0}),u=k?s?"Thinking":"\u601D\u8003\u4E2D":s?"Thinking":"\u601D\u8003",p=k,y=e.durationMs,x=e.text.trim().length>0}else if(e.kind==="thought"){d=(0,b.jsx)(O1,{size:14}),u=s?"Intermediate analysis":"\u4E2D\u95F4\u5206\u6790";let k=e.text.replace(/\s+/g," ").trim();c=k.length>56?`${k.slice(0,55)}\u2026`:k,x=e.text.trim().length>0}else if(C&&f)d=(0,b.jsx)(Vs,{activity:"code",size:14}),u=mp(e.trace.name,t),c=f.description||Ya(e.trace.name,e.trace.summary??e.trace.input)||"",p=e.trace.status==="running"||g,h=e.trace.status||"done",y=e.trace.durationMs,x=!!(f.code||e.trace.input||e.trace.output||m.length>0);else{let k=Mn(e.trace.name);d=(0,b.jsx)(Vs,{activity:k,size:14}),u=mp(e.trace.name,t),c=Ya(e.trace.name,e.trace.summary??e.trace.input)??"",p=e.trace.status==="running",h=e.trace.status||"done",y=e.trace.durationMs,x=!!(e.trace.input||e.trace.output)}let v=m.length===1?m[0].name:m.length>1?s?`${m.length} calls`:`${m.length} \u6B21\u8C03\u7528`:"";return(0,b.jsxs)("div",{className:"dui-l3-step","data-kind":e.kind,"data-ptc":C?"true":void 0,"data-status":h,"data-open":o?"true":void 0,children:[(0,b.jsxs)("button",{type:"button",className:"dui-l3-row",disabled:!x,"aria-expanded":x?o:void 0,onClick:()=>x&&l(k=>!k),children:[(0,b.jsxs)("span",{className:"dui-l3-icon-slot","data-expandable":x?"true":void 0,"aria-hidden":"true",children:[(0,b.jsx)("span",{className:"dui-l3-icon-default",children:d}),x&&(0,b.jsx)("span",{className:"dui-l3-icon-chevron",children:o?(0,b.jsx)(Fo,{size:13}):(0,b.jsx)(Ci,{size:13})})]}),(0,b.jsx)("span",{className:"dui-l3-copy",children:p?(0,b.jsx)(jo,{active:!0,className:"dui-l3-shimmer",children:c?`${u} \xB7 ${c}`:u}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:"dui-l3-primary",children:u}),c&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,b.jsx)("span",{className:"dui-l3-detail",title:c,children:c})]})]})}),(v||h==="error"||y!==void 0)&&(0,b.jsxs)("span",{className:"dui-l3-meta dui-num",children:[v&&(0,b.jsx)("span",{className:"dui-pill dui-l3-subcalls-pill","data-running":g?"true":void 0,children:g?(0,b.jsx)(jo,{active:!0,children:v}):v}),h==="error"&&(0,b.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":s?"Error":"\u5931\u8D25"}),y!==void 0&&(0,b.jsx)("span",{className:"dui-l3-dur",children:Er(y)})]})]}),x&&(0,b.jsx)("div",{className:"dui-collapse","data-open":o?"true":void 0,children:(0,b.jsx)("div",{className:"dui-collapse-body",children:(0,b.jsxs)("div",{className:"dui-l4-well","data-kind":e.kind,"data-ptc":C?"true":void 0,children:[e.kind==="context"&&(0,b.jsxs)(b.Fragment,{children:[e.item.tags&&e.item.tags.length>0&&(0,b.jsx)("div",{className:"dui-l4-tags",children:e.item.tags.map(k=>(0,b.jsxs)("span",{className:"dui-l4-tag",children:[(0,b.jsx)("span",{className:"dui-l4-tag-name",children:k}),(0,b.jsx)("span",{className:"dui-l4-tag-status",children:s?"loaded":"\u5DF2\u8F7D\u5165"})]},k))}),e.item.content&&(0,b.jsx)("pre",{className:"dui-l4-pre",children:e.item.content})]}),e.kind==="reasoning"&&(0,b.jsx)("div",{className:"dui-l4-reasoning-prose",children:(0,b.jsx)(Si,{text:e.text,locale:t,streaming:!!e.streaming,renderMath:n,renderVisualBlock:a,onCitationClick:i})}),e.kind==="thought"&&(0,b.jsx)(Si,{text:e.text,locale:t,renderMath:n,renderVisualBlock:a,onCitationClick:i}),e.kind==="tool"&&C&&f&&(0,b.jsxs)("div",{className:"dui-l4-ptc",children:[typeof e.trace.durationMs=="number"&&(0,b.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,b.jsx)("span",{className:"dui-pill",children:s?`Duration ${Er(e.trace.durationMs)}`:`\u8017\u65F6 ${Er(e.trace.durationMs)}`})}),f.code?(0,b.jsx)(Ow,{code:f.code,locale:t}):e.trace.input?(0,b.jsxs)("div",{className:"dui-l4-section",children:[(0,b.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,b.jsx)("pre",{className:"dui-l4-pre",children:(0,b.jsx)("code",{children:e.trace.input})})]}):null,m.length>0&&(0,b.jsxs)("div",{className:"dui-l4-section",children:[(0,b.jsx)("div",{className:"dui-l4-section-label",children:s?`Sub-calls (${m.length})`:`\u5DE5\u5177\u8C03\u7528 (${m.length})`}),(0,b.jsx)("div",{className:"dui-l4-subcalls",children:m.map(k=>(0,b.jsx)(_w,{subCall:k,locale:t},k.id))})]}),e.trace.output&&(0,b.jsxs)("div",{className:"dui-l4-section",children:[(0,b.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,b.jsx)("pre",{className:"dui-l4-pre",children:(0,b.jsx)("code",{children:e.trace.output})})]})]}),e.kind==="tool"&&!C&&(0,b.jsxs)("div",{className:"dui-l4-tool",children:[typeof e.trace.durationMs=="number"&&(0,b.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,b.jsx)("span",{className:"dui-pill",children:s?`Duration ${Er(e.trace.durationMs)}`:`\u8017\u65F6 ${Er(e.trace.durationMs)}`})}),e.trace.input&&(0,b.jsxs)("div",{className:"dui-l4-section",children:[(0,b.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,b.jsx)("pre",{className:"dui-l4-pre",children:(0,b.jsx)("code",{children:q1(e.trace.input)})})]}),e.trace.output&&(0,b.jsxs)("div",{className:"dui-l4-section",children:[(0,b.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,b.jsx)("pre",{className:"dui-l4-pre",children:(0,b.jsx)("code",{children:e.trace.output})})]})]})]})})})]})}function wp({steps:e,live:t,desiredLiveTitle:n,liveActivityKind:a="thinking",subagentCount:i=0,elapsedSec:r=0,recentAction:o,defaultOpen:l,locale:s,renderMath:d,renderVisualBlock:u,onCitationClick:c}){let[p,h]=(0,Ee.useState)(l);(0,Ee.useEffect)(()=>{l&&h(!0)},[l]);let y=(0,Ee.useMemo)(()=>e.filter(v=>v.kind==="tool").map(v=>v.trace),[e]),x=(0,Ee.useMemo)(()=>L1(y,s),[y,s]),C=(0,Ee.useMemo)(()=>Ga("thinking",void 0,!1,y,s),[y,s]),f=iw(n||C,t,500),m=e.length>0,g=m&&p;return(0,b.jsxs)("div",{className:"dui-l2-group","data-live":t?"true":void 0,"data-open":g?"true":void 0,children:[(0,b.jsxs)("button",{type:"button",className:"dui-l2-toggle",disabled:!m,"aria-expanded":m?g:void 0,onClick:()=>m&&h(v=>!v),children:[(0,b.jsx)("span",{className:"dui-l2-icon-slot","data-live-swap":t&&m?"true":void 0,"aria-hidden":"true",children:t?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:"dui-l2-icon-live",children:(0,b.jsx)(Vs,{activity:a,size:14})}),m&&(0,b.jsx)("span",{className:"dui-l2-icon-hover",children:g?(0,b.jsx)(Fo,{size:13}):(0,b.jsx)(Ci,{size:13})})]}):(0,b.jsx)("span",{className:"dui-l2-chevron",children:g?(0,b.jsx)(Fo,{size:13}):(0,b.jsx)(Ci,{size:13})})}),(0,b.jsx)("span",{className:"dui-l2-title-wrap",children:t?(0,b.jsx)(jo,{active:!0,className:"dui-l2-shimmer",children:f}):(0,b.jsx)("span",{className:"dui-l2-label",children:x})}),t&&i>0&&(0,b.jsx)("span",{className:"dui-pill dui-num","data-tone":"accent",children:s==="en"?`${i} subagents`:`${i} \u4E2A\u5B50\u4EE3\u7406`}),t&&r>0&&(0,b.jsx)("span",{className:"dui-l2-timer dui-num",children:I1(r)})]}),t&&o&&e.length===0&&(0,b.jsx)("div",{className:"dui-l2-recent",title:o,children:s==="en"?`Recent: ${o}`:`\u6700\u8FD1\u6B65\u9AA4\uFF1A${o}`}),g&&(0,b.jsx)("div",{className:"dui-l3-list",children:e.map(v=>(0,b.jsx)(Lw,{step:v,locale:s,renderMath:d,renderVisualBlock:u,onCitationClick:c},v.id))})]})}function pp({liveActivity:e,elapsedSec:t,locale:n}){let a=V1(e,[],n),i=Math.max(0,Number(e?.activeSubagents)||0),r=e?.recentActions&&e.recentActions.length>0?e.recentActions[e.recentActions.length-1]:void 0;return(0,b.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,b.jsx)(wp,{steps:[],live:!0,desiredLiveTitle:a.label,liveActivityKind:a.activityKind,subagentCount:a.showSubagentPill?i:0,elapsedSec:t,recentAction:r,defaultOpen:!1,locale:n})})}function Hw({turn:e,locale:t,foldCompletedTurns:n,collapsedReplyMode:a,timelineAutoCollapse:i,liveActivity:r,elapsedSec:o,renderMath:l,renderVisualBlock:s,onCitationClick:d}){let[u,c]=(0,Ee.useState)(()=>e.streaming||!n);(0,Ee.useEffect)(()=>{e.streaming?c(!0):c(!n)},[n,e.streaming]);let p=e.workSteps.length>0,h=(0,Ee.useMemo)(()=>{if(!e.streaming)return null;let f=[],m=null;for(let v of e.workSteps)v.kind==="tool"&&(Bw(v.trace)?m=v.trace:f.push(v.trace));if(m){let v=Rw(m,f,t);return{label:v.label,activityKind:v.activityKind,showSubagentPill:!1}}let g=[];for(let v of f){if(v.subCalls&&v.subCalls.length>0)for(let k of v.subCalls)g.push(k.name);g.push(v.name)}return V1(r,g,t)},[e.streaming,e.workSteps,r,t]),y=(0,Ee.useMemo)(()=>tw({durationMs:e.durationMs,error:e.error,locale:t}),[e.durationMs,e.error,t]),x=Math.max(0,Number(r?.activeSubagents)||0),C=!u&&!e.streaming&&a==="all"?e.workSteps.filter(f=>f.kind==="thought"):[];return(0,b.jsxs)("div",{className:"dui-ai-turn","data-streaming":e.streaming?"true":void 0,children:[e.streaming?(0,b.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,b.jsx)(wp,{steps:e.workSteps,live:!0,desiredLiveTitle:h?.label,liveActivityKind:h?.activityKind??"thinking",subagentCount:h?.showSubagentPill?x:0,elapsedSec:o,defaultOpen:!n,locale:t,renderMath:l,renderVisualBlock:s,onCitationClick:d})}):p?(0,b.jsxs)("div",{className:"dui-l1-turn-process","data-open":u?"true":void 0,children:[(0,b.jsxs)("button",{type:"button",className:"dui-l1-toggle","aria-expanded":u,onClick:()=>c(f=>!f),children:[(0,b.jsx)("span",{className:"dui-l1-label dui-num",children:y}),(0,b.jsx)("span",{className:"dui-l1-chevron","aria-hidden":"true",children:u?(0,b.jsx)(Fo,{size:13}):(0,b.jsx)(Ci,{size:13})})]}),u&&(0,b.jsx)("div",{className:"dui-l1-body",children:(0,b.jsx)(wp,{steps:e.workSteps,live:!1,defaultOpen:!0,locale:t,renderMath:l,renderVisualBlock:s,onCitationClick:d})})]}):null,C.map(f=>(0,b.jsx)("div",{className:"dui-step-thought-inline",children:(0,b.jsx)(Si,{text:f.text,locale:t,renderMath:l,renderVisualBlock:s,onCitationClick:d})},f.id)),e.timeline!==void 0&&e.timeline!==null&&(0,b.jsx)(Gs,{timeline:e.timeline,running:e.streaming,locale:t,collapsible:!0,autoCollapseOnComplete:i,defaultCollapsed:i&&!e.streaming,suppressEmptyWorkingPill:!0}),e.finalText.trim().length>0&&(0,b.jsx)("div",{className:"dui-turn-final",children:(0,b.jsx)(Si,{text:e.finalText,locale:t,streaming:e.streaming,renderMath:l,renderVisualBlock:s,onCitationClick:d})}),e.finalVisuals.length>0&&(0,b.jsx)("div",{className:"dui-turn-visuals",children:e.finalVisuals.map((f,m)=>s?(0,b.jsx)("div",{className:"dui-md-visual",children:s(f,m)},m):(0,b.jsx)(Si,{text:`\`\`\`${f.kind==="dsh-ui"?"dsh-ui":`visual-${f.kind}`}
${f.content}
\`\`\``,locale:t,streaming:e.streaming},m))}),e.error&&(0,b.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:e.error})]})}function P1({mode:e,locale:t="zh",compactMode:n=!1,className:a,stepDisplayMode:i="concise",foldCompletedTurns:r,collapsedReplyMode:o="final-only",timelineAutoCollapse:l=!0,showHeader:s,threadTitle:d,scopeLabel:u,sessions:c,activeSessionId:p,onSelectSession:h,onNewSession:y,onDeleteSession:x,onRenameSession:C,onTogglePinSession:f,historyScopeFilters:m,activeHistoryScopeFilter:g,onHistoryScopeFilterChange:v,headerActions:k,messages:N,emptyTitle:A,emptyDescription:T,emptyState:j,quickPrompts:F,renderMath:X,renderVisualBlock:L,onCitationClick:ae,appName:B,initialPrompt:P,lastAssistantText:J,fallbackNarrative:G,liveActivity:Q,timeline:O,customTimelineNode:D,approvalNode:_,askNode:w,isCompleted:R=!1,launching:Y=!1,onLaunchBuiltApp:ce,onOpenAppDetail:H,completionTitle:I,completionDescription:ie,isRunning:le=!1,queuedCount:fe=0,elapsedSec:q=0,lastError:re=null,notice:te=null,contextChips:it,onRemoveContextChip:V,onAddContextChip:S,showComposer:U=!0,inputValue:Z,defaultInputValue:W="",onInputChange:Se,onSend:Ye,onStop:Qt,supportSteerQueue:Xa=!0,sending:Wn=!1,stopping:Dr=!1,placeholder:Ce,showVoice:Le=!0,voiceProps:mt,showModelSelector:Xt=!1,model:be,modelCatalog:yn,loadModelCatalog:Zt,onModelChange:ee,modelDisabled:vt=!1,showAddButton:Ei,addButtonLabel:f0,onAddClick:g0,composerLeading:m0,composerTrailing:v0,triggers:b0,triggerPlacement:x0="above"}){let Go=e??(Array.isArray(N)?"chat":"build"),y0=r!==void 0?r:i!=="detailed",[Yo,Zs]=(0,Ee.useState)(!1),[Ks,Ws]=(0,Ee.useState)(!1),Qo=(0,Ee.useRef)(null),Js=(0,Ee.useRef)(null),Lp=(0,Ee.useRef)(!1),$s=(0,Ee.useCallback)((de=!1)=>{let Ut=Qo.current;Ut&&(de&&typeof Ut.scrollTo=="function"?Ut.scrollTo({top:Ut.scrollHeight,behavior:"smooth"}):Ut.scrollTop=Ut.scrollHeight,Ws(!1))},[]);(0,Ee.useEffect)(()=>{let de=!!w;de&&!Lp.current&&window.requestAnimationFrame(()=>$s(!1)),Lp.current=de},[w,$s]);let zr=Array.isArray(N)&&N.length>0,Br=(0,Ee.useMemo)(()=>zr?zw(N):[],[zr,N]),w0=(0,Ee.useMemo)(()=>{if(zr&&N){let de=N[N.length-1];return`${N.length}:${de?.id??""}:${de?.text.length??0}:${de?.tools?.length??0}:${le}:${R}`}return`${(J??"").length}:${le}:${R}`},[zr,N,J,le,R]);(0,Ee.useEffect)(()=>{Ks||window.requestAnimationFrame(()=>{let de=Qo.current;de&&(de.scrollTop=de.scrollHeight)})},[w0,Ks]),(0,Ee.useEffect)(()=>{if(!Yo)return;let de=Ut=>{Js.current&&!Js.current.contains(Ut.target)&&Zs(!1)};return document.addEventListener("mousedown",de),()=>{document.removeEventListener("mousedown",de)}},[Yo]);let k0=()=>{let de=Qo.current;if(!de)return;let Ut=de.scrollHeight-de.scrollTop-de.clientHeight;Ws(Ut>72)},S0=s!==void 0?s:!!(d||u||c&&c.length>0||y||h||k),C0=(0,Ee.useMemo)(()=>c?.find(de=>de.id===p||de.active),[c,p]),Rr=(0,Ee.useMemo)(()=>c?c.filter(de=>!!de.running).length:0,[c]),Ni=(0,Ee.useMemo)(()=>c?c.filter(de=>!!de.unread).length:0,[c]),A0=Go==="build"?B||(t==="en"?"Build session":"\u6784\u5EFA\u4F1A\u8BDD"):t==="en"?"New conversation":"\u65B0\u5BF9\u8BDD",Hp=js(d||C0?.title||"",A0),eu=le&&!w&&!_,Up=wi(J??"",{unwrapUserWrapper:!1}),Fp=P?wi(P,{unwrapUserWrapper:!0}):"",E0=(0,Ee.useCallback)((de,Ut)=>{if(Ye)return Ws(!1),Ye(de,Ut)},[Ye]),tu=Br.length>0?Br[Br.length-1]:null,N0=tu!==null&&tu.kind==="assistant-turn"&&tu.streaming,jp=()=>!R||!ce?null:(0,b.jsx)("div",{className:"dui-tray",children:(0,b.jsxs)("div",{className:"dui-tray-inner dui-completion-inner",children:[(0,b.jsxs)("div",{className:"dui-completion-left",children:[(0,b.jsx)("span",{className:"dui-completion-icon","aria-hidden":"true",children:(0,b.jsx)(Ai,{size:15})}),(0,b.jsxs)("div",{className:"dui-completion-copy",children:[(0,b.jsx)("h2",{className:"dui-completion-title",children:I||B||(t==="en"?"Ready to launch":"\u6784\u5EFA\u5B8C\u6210")}),(0,b.jsx)("p",{className:"dui-completion-desc",children:ie||(t==="en"?"Your app is built and ready to open.":"\u5E94\u7528\u5DF2\u5B8C\u6210\u6784\u5EFA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002")})]})]}),(0,b.jsxs)("div",{className:"dui-completion-actions",children:[(0,b.jsxs)("button",{type:"button",className:"dui-btn dui-btn-primary",disabled:Y,onClick:ce,children:[(0,b.jsx)(d2,{size:11}),(0,b.jsx)("span",{children:Y?t==="en"?"Opening\u2026":"\u6B63\u5728\u6253\u5F00\u2026":t==="en"?"Open app":"\u7ACB\u5373\u6253\u5F00"})]}),H&&(0,b.jsx)("button",{type:"button",className:"dui-btn dui-btn-subtle",onClick:H,children:t==="en"?"Details":"\u67E5\u770B\u8BE6\u60C5"})]})]})}),nu=()=>D||(O!=null?(0,b.jsx)(Gs,{timeline:O,running:le,locale:t,collapsible:l,autoCollapseOnComplete:l,defaultCollapsed:l&&!le,suppressEmptyWorkingPill:!0}):null);return(0,b.jsxs)("div",{className:["dui-root","dui-agent-view",n?"dui-agent-view-compact":"",a||""].filter(Boolean).join(" "),"data-mode":Go,children:[S0&&(0,b.jsxs)("header",{className:"dui-agent-header",children:[(0,b.jsxs)("div",{className:"dui-agent-header-left",children:[(0,b.jsx)("span",{className:"dui-agent-thread-title",title:Hp,children:Hp}),u&&(0,b.jsx)("span",{className:"dui-pill dui-scope-pill",title:u,children:u})]}),(0,b.jsxs)("div",{className:"dui-agent-header-right",children:[k,(c!==void 0||h)&&(0,b.jsxs)("div",{ref:Js,className:"dui-history-anchor",children:[(0,b.jsxs)("button",{type:"button",className:"dui-btn dui-btn-sm dui-btn-ghost dui-history-trigger","data-has-running":Rr>0?"true":void 0,"data-has-unread":Ni>0?"true":void 0,"aria-haspopup":"dialog","aria-expanded":Yo,onClick:()=>Zs(de=>!de),children:[(0,b.jsx)(u2,{size:13}),(0,b.jsx)("span",{children:t==="en"?"History":"\u5386\u53F2\u5BF9\u8BDD"}),Rr>0&&(0,b.jsxs)("span",{className:"dui-history-live-badge dui-num",children:[(0,b.jsx)(Tn,{size:10}),(0,b.jsx)("span",{children:t==="en"?`${Rr} running`:`${Rr} \u8FD0\u884C\u4E2D`})]}),Ni>0&&(0,b.jsxs)("span",{className:"dui-history-unread-badge dui-num","aria-label":t==="en"?`${Ni} unread`:`${Ni} \u6761\u672A\u8BFB`,children:[(0,b.jsx)("span",{className:"dui-history-unread-dot","aria-hidden":"true"}),(0,b.jsx)("span",{children:Ni})]}),Rr===0&&Ni===0&&c&&c.length>0&&(0,b.jsx)("span",{className:"dui-history-count dui-num",children:c.length}),(0,b.jsx)(Ci,{size:11})]}),Yo&&(0,b.jsx)("div",{className:"dui-history-drawer",children:(0,b.jsx)(kw,{sessions:c??[],activeSessionId:p,locale:t,scopeFilters:m,activeScopeFilter:g,onScopeFilterChange:v,onSelectSession:h,onNewSession:y,onDeleteSession:x,onRenameSession:C,onTogglePinSession:f,onClose:()=>Zs(!1)})})]}),y&&(0,b.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-sm","aria-label":t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",title:t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",onClick:y,children:(0,b.jsx)(Sp,{size:14})})]})]}),(0,b.jsxs)("div",{className:"dui-stream-stage",children:[(0,b.jsx)("div",{ref:Qo,className:"dui-stream-scroll",onScroll:k0,children:(0,b.jsxs)("div",{className:"dui-stream",children:[re&&(0,b.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:re}),te&&(0,b.jsx)("p",{className:"dui-notice","data-kind":te.kind,role:te.kind==="error"?"alert":"status",children:te.text}),zr?(0,b.jsxs)("div",{className:"dui-chat-messages",children:[Br.map((de,Ut)=>{if(de.kind==="user"){let Xo=de.message.attachments,T0=!!(Xo&&Xo.length>0);return(0,b.jsx)("div",{className:"dui-user-row",children:(0,b.jsxs)("div",{className:"dui-user-bubble",children:[T0&&Xo&&(0,b.jsx)("div",{className:"dui-user-attachments",role:"list","aria-label":t==="en"?"Message attachments":"\u6D88\u606F\u9644\u4EF6",children:Xo.map(wn=>(0,b.jsxs)("span",{className:"dui-user-attachment-chip","data-kind":wn.kind||"text",role:"listitem",title:wn.preview||wn.label,children:[wn.imageUrl?(0,b.jsx)("img",{className:"dui-context-chip-thumb",src:wn.imageUrl,alt:""}):wn.kind==="image"||wn.kind==="region"?(0,b.jsx)(M1,{size:11,className:"dui-context-chip-icon"}):(0,b.jsx)(qs,{size:11,className:"dui-context-chip-icon"}),(0,b.jsx)("span",{className:"dui-context-chip-label",children:wn.label}),wn.meta&&(0,b.jsx)("span",{className:"dui-context-chip-meta dui-num",children:wn.meta})]},wn.id))}),de.text&&(0,b.jsx)("div",{className:"dui-user-bubble-text",children:de.text})]})},de.id)}if(de.kind==="system")return(0,b.jsx)("div",{className:"dui-system-note",role:"note",children:de.text},de.id);let Ip=Ut===Br.length-1;return(0,b.jsx)(Hw,{turn:de,locale:t,foldCompletedTurns:y0,collapsedReplyMode:o,timelineAutoCollapse:l,liveActivity:Ip?Q:void 0,elapsedSec:Ip?q:void 0,renderMath:X,renderVisualBlock:L,onCitationClick:ae},de.id)}),eu&&!N0&&(0,b.jsx)(pp,{liveActivity:Q,elapsedSec:q,locale:t}),_,w||(0,b.jsxs)(b.Fragment,{children:[nu(),jp()]})]}):Go==="build"?(0,b.jsxs)(b.Fragment,{children:[Fp&&(0,b.jsx)("div",{className:"dui-user-row",children:(0,b.jsx)("div",{className:"dui-user-bubble",children:Fp})}),(0,b.jsxs)("div",{className:"dui-ai-block",children:[eu&&(0,b.jsx)(pp,{liveActivity:Q,elapsedSec:q,locale:t}),_,w||(0,b.jsxs)(b.Fragment,{children:[nu(),Up?(0,b.jsx)("div",{className:"dui-latest-text",role:"region","aria-label":t==="en"?"Latest reply":"\u6700\u65B0\u56DE\u590D",children:(0,b.jsx)(Si,{text:Up,locale:t,streaming:le,renderMath:X,renderVisualBlock:L,onCitationClick:ae})}):G?(0,b.jsx)("p",{className:"dui-ai-prose",children:G}):null,jp()]})]})]}):le?(0,b.jsxs)("div",{className:"dui-chat-messages",children:[eu&&(0,b.jsx)(pp,{liveActivity:Q,elapsedSec:q,locale:t}),nu(),_,w]}):j||(0,b.jsxs)("div",{className:"dui-chat-empty",children:[(0,b.jsx)("span",{className:"dui-chat-empty-badge","aria-hidden":"true",children:(0,b.jsx)(Ap,{size:16})}),(0,b.jsx)("p",{className:"dui-chat-empty-title",children:A||(t==="en"?"Ask anything":"\u5F00\u59CB\u5BF9\u8BDD")}),T&&(0,b.jsx)("p",{className:"dui-chat-empty-desc",children:T}),F&&F.length>0&&Ye&&(0,b.jsx)("div",{className:"dui-quick-prompts",children:F.map(de=>(0,b.jsx)("button",{type:"button",className:"dui-quick-prompt-btn",onClick:()=>void Ye(de.prompt),children:de.label},de.id))})]})]})}),Ks&&(0,b.jsxs)("button",{type:"button",className:"dui-scroll-bottom-btn","aria-label":t==="en"?"Scroll to bottom":"\u56DE\u5230\u5E95\u90E8",onClick:()=>$s(!0),children:[(0,b.jsx)(l2,{size:12}),(0,b.jsx)("span",{children:t==="en"?"Latest":"\u56DE\u5230\u5E95\u90E8"})]})]}),U&&(0,b.jsx)("div",{className:"dui-composer-dock",children:(0,b.jsx)("div",{className:"dui-composer-anchor",children:(0,b.jsx)(P2,{value:Z,defaultValue:W,onChange:Se,placeholder:Ce||(Go==="build"?t==="en"?"Add follow-up instructions\u2026":"\u8865\u5145\u8981\u6C42\u6216\u8C03\u6574\u65B9\u5411\u2026":t==="en"?"Ask a question\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),isRunning:le,queuedCount:fe,supportSteerQueue:Xa,submitting:Wn,stopping:Dr,onSend:E0,onStop:Qt,contextChips:it,onRemoveContextChip:V,onAddContextChip:S,triggers:b0,triggerPlacement:x0,showAddButton:Ei,addButtonLabel:f0,onAddClick:g0,leftSlot:m0,trailingExtra:v0,showVoice:Le,voiceProps:mt,showModelSelector:Xt,model:be,modelCatalog:yn,loadModelCatalog:Zt,onModelChange:ee,modelDisabled:vt,locale:t})})})]})}var r0=ge(lt(),1);var Q1={panel:"APP \u4E2D\u5FC3",title:"APP \u4E2D\u5FC3",modeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",modeOrdinary:"\u666E\u901A\u7528\u6237",modeProfessional:"\u4E13\u4E1A\u7528\u6237",modeOrdinaryHint:"\u4E0D\u60F3\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeProfessionalHint:"\u6211\u9700\u8981\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeSwitchedOrdinary:"\u5DF2\u5207\u6362\u4E3A\u666E\u901A\u7528\u6237\u6A21\u5F0F\u3002",modeSwitchedProfessional:"\u5DF2\u5207\u6362\u4E3A\u4E13\u4E1A\u7528\u6237\u6A21\u5F0F\u3002",modeSaveError:"\u65E0\u6CD5\u4FDD\u5B58\u6A21\u5F0F\u3002\u672C\u6B21\u9009\u62E9\u53EA\u5728\u5F53\u524D\u7A97\u53E3\u6709\u6548\u3002",onboardingTitle:"\u6B22\u8FCE\u4F7F\u7528 APP \u4E2D\u5FC3",onboardingSubtitle:"\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\uFF0C\u4E4B\u540E\u968F\u65F6\u53EF\u5728\u8BBE\u7F6E\u4E2D\u5FC3\u8C03\u6574\u3002",onboardingUpdateBadge:"\u65B0\u7248\u5F15\u5BFC",onboardingStep1Label:"\u534F\u4F5C\u6A21\u5F0F",onboardingStep2Label:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",onboardingStepProgress:"\u7B2C {step} / {total} \u6B65",onboardingStep1Title:"\u9009\u62E9\u521B\u5EFA\u534F\u4F5C\u65B9\u5F0F",onboardingStep1Subtitle:"\u51B3\u5B9A\u65B0\u5EFA\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u5BF9\u9F50\u6280\u672F\u7EC6\u8282\u3002",onboardingStep2Title:"\u914D\u7F6E\u589E\u5F3A\u63D2\u4EF6\u7684\u4F5C\u7528\u8303\u56F4",onboardingStep2Subtitle:"APP \u4E2D\u5FC3\u5185\u7F6E\u4E86 Better PTC \u4E0E Better Ask \u4E24\u9879\u53EF\u914D\u7F6E\u8303\u56F4\u7684\u589E\u5F3A\u63D2\u4EF6\uFF0C\u5E76\u968F\u5305\u96C6\u6210\u5B98\u65B9 GenUI \u53EF\u89C6\u5316\u6E32\u67D3\u7EC4\u4EF6\u3002\u4FEE\u6539\u540E\u5373\u65F6\u751F\u6548\uFF0C\u65E0\u9700\u91CD\u542F\u3002",onboardingOrdinaryDescription:"\u4E0D\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF0C\u81EA\u52A8\u9009\u597D\u6846\u67B6\u4E0E\u4F9D\u8D56\uFF0C\u7528\u754C\u9762\u8349\u56FE\u786E\u8BA4\u540E\u76F4\u63A5\u6253\u5305\u3002",onboardingProfessionalDescription:"\u5148\u8BF4\u660E\u67B6\u6784\u3001\u6280\u672F\u6808\u9009\u62E9\u3001\u80FD\u529B\u6743\u9650\u4E0E\u53D6\u820D\uFF0C\u786E\u8BA4\u540E\u518D\u52A8\u624B\u6784\u5EFA\u3002",onboardingNext:"\u4E0B\u4E00\u6B65",onboardingPrev:"\u4E0A\u4E00\u6B65",onboardingFinish:"\u5B8C\u6210\u5E76\u5F00\u59CB",onboardingSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",onboardingCancelReturn:"\u8FD4\u56DE\u8BBE\u7F6E",onboardingSaveError:"\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",scopeAppCenterOnly:"\u4EC5 App Center \u4F1A\u8BDD",scopeAllSessions:"\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",pluginScopePtcTitle:"Better PTC\uFF08\u7B49\u5F85\u671F\u95F4\u6682\u505C\u8BA1\u65F6\uFF09",pluginScopePtcDesc:"\u5728\u7B49\u5F85\u4F60\u56DE\u7B54\u95EE\u9898\u6216\u5BA1\u67E5\u65B9\u6848\u671F\u95F4\u81EA\u52A8\u6682\u505C PTC 60 \u79D2\u5012\u8BA1\u65F6\uFF0C\u907F\u514D\u957F\u4EFB\u52A1\u88AB\u610F\u5916\u8D85\u65F6\u4E2D\u65AD\u3002",pluginScopePtcStandardLabel:"\u666E\u901A PTC",pluginScopePtcStandardStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcStandardStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 60s \u8017\u5C3D",pluginScopePtcStandardResult:"\u8D85\u65F6\u4E2D\u65AD",pluginScopePtcBetterLabel:"Better PTC",pluginScopePtcBetterStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcBetterStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6",pluginScopePtcBetterResult:"\u6062\u590D\u5E76\u5B8C\u6210",pluginScopeAskTitle:"Better Ask\uFF08\u53EF\u89C6\u5316\u8349\u56FE\u63D0\u95EE\uFF09",pluginScopeAskDesc:"\u652F\u6301\u4EA4\u4E92\u5F0F\u754C\u9762\u8349\u56FE\u9884\u89C8\u3001\u5E76\u6392\u65B9\u6848\u5BF9\u6BD4\u4E0E\u66F4\u6E05\u6670\u7684\u63D0\u95EE\u5361\u7247\uFF0C\u70B9\u51FB\u4E0B\u65B9\u6807\u7B7E\u53EF\u76F4\u63A5\u4F53\u9A8C\u3002",pluginScopeAskPreviewBadge:"\u53EF\u4EA4\u4E92\u793A\u4F8B",pluginScopeAskPreviewTimer:"\u8BA1\u65F6\u5DF2\u6682\u505C",pluginScopeAskPreviewQ:"\u4F60\u66F4\u504F\u597D\u54EA\u79CD\u5DE5\u4F5C\u533A\u5E03\u5C40\uFF1F",pluginScopeAskTabA:"\u65B9\u6848 A \xB7 \u7D27\u51D1\u5206\u680F",pluginScopeAskTabB:"\u65B9\u6848 B \xB7 \u5361\u7247\u7F51\u683C",pluginScopeAskPreviewNoteA:"\u5DE6\u4FA7\u5927\u7EB2\u6811 + \u53F3\u4FA7\u4E13\u6CE8\u7F16\u8F91\u533A",pluginScopeAskPreviewNoteB:"\u53CC\u680F\u6982\u89C8\u5361\u7247 + \u5FEB\u901F\u7B5B\u9009\u9876\u680F",pluginScopeGenuiTitle:"GenUI\uFF08@changfenhuang/dsh-genui\uFF09",pluginScopeGenuiDesc:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E\u5B98\u65B9 GenUI \u6E32\u67D3\u80FD\u529B\uFF0C\u5728\u6240\u6709 DSH \u5BF9\u8BDD\u4E0E\u5185\u7F6E\u5E94\u7528\u4E2D\u652F\u6301\u4EA4\u4E92\u5F0F\u56FE\u8868\u3001Mermaid \u6D41\u7A0B\u56FE\u3001ECharts \u4E0E 3D \u89C6\u56FE\uFF1B\u53EF\u5728 DSH \u539F\u751F\u8BBE\u7F6E\u4E2D\u7BA1\u7406\u3002",pluginScopeGenuiBadge:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E",pluginScopeGenuiTagCharts:"ECharts \u56FE\u8868",pluginScopeGenuiTagMermaid:"Mermaid \u6D41\u7A0B\u56FE",pluginScopeGenuiTag3d:"3D / \u4EA4\u4E92\u89C6\u56FE",pluginScopeSaved:"\u5DF2\u66F4\u65B0\u63D2\u4EF6\u80FD\u529B\u8303\u56F4\uFF0C\u7ACB\u5373\u751F\u6548\u3002",pluginScopeSaveError:"\u66F4\u65B0\u63D2\u4EF6\u8303\u56F4\u5931\u8D25\uFF1A{error}",continue:"\u7EE7\u7EED",searchPlaceholder:"\u641C\u7D22\u5E94\u7528\u2026",searchEmptyTitle:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5E94\u7528",searchEmptyClear:"\u6E05\u7A7A\u641C\u7D22",installApp:"\u5B89\u88C5",installExternalApp:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",newAppShort:"\u65B0\u5EFA",newApp:"\u65B0\u5EFA\u5E94\u7528",settingsTitle:"\u8BBE\u7F6E\u4E2D\u5FC3",back:"\u8FD4\u56DE",backToList:"APP \u4E2D\u5FC3",refresh:"\u5237\u65B0",loadingApps:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026",myAppsSectionHeading:"\u6211\u7684\u5E94\u7528",displayModeLabel:"\u5C55\u793A\u5F62\u6001",displayMode_sidebar:"\u4EC5\u4FA7\u8FB9\u680F",displayMode_app:"\u4EC5\u72EC\u7ACB APP",displayMode_both:"\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",displayModeShort_sidebar:"\u4FA7\u8FB9\u680F",displayModeShort_app:"\u72EC\u7ACB APP",displayModeShort_both:"\u4FA7\u8FB9\u680F \xB7 APP",displayModeDesc_sidebar:"\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u4E2D\u5373\u5F00\u5373\u7528\uFF0C\u4E0D\u989D\u5916\u5360\u7528\u5E94\u7528\u7A0B\u5E8F\u76EE\u5F55",displayModeDesc_app:"\u6253\u5305\u5B89\u88C5\u5230 ~/Applications\uFF0C\u652F\u6301 Dock\u3001\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",displayModeDesc_both:"\u540C\u65F6\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u5E76\u5B89\u88C5\u72EC\u7ACB macOS \u5E94\u7528\u5305",displayModeNoMainViewHint:"\u6B64\u5E94\u7528\u4E3A\u83DC\u5355\u680F/\u60AC\u6D6E\u7A97\u4E13\u7528\u5F62\u6001\uFF0C\u4EC5\u652F\u6301\u4F5C\u4E3A\u72EC\u7ACB APP \u8FD0\u884C\u3002",openInSidebar:"\u4FA7\u8FB9\u680F\u6253\u5F00",openStandaloneApp:"\u72EC\u7ACB APP \u6253\u5F00",openStandaloneShort:"\u72EC\u7ACB\u6253\u5F00",switchToBothAndOpen:"\u4EE5\u72EC\u7ACB APP \u6253\u5F00",switchingToApp:"\u6B63\u5728\u6253\u5305\u72EC\u7ACB APP\u2026",embeddedReload:"\u5237\u65B0\u9875\u9762",embeddedQuickEdit:"\u5FEB\u6377\u4FEE\u6539",embeddedQuickEditDrawerTitle:"\u5FEB\u6377\u4FEE\u6539\u8FDB\u5C55",embeddedQuickEditResizeHandle:"\u62D6\u62FD\u8C03\u6574\u5FEB\u6377\u4FEE\u6539\u62BD\u5C49\u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09",embeddedQuickEditPopout:"\u5728\u6784\u5EFA\u89C6\u56FE\u6253\u5F00",embeddedQuickEditDoneReloaded:"\u4FEE\u6539\u5DF2\u5B8C\u6210\uFF0C\u9875\u9762\u5DF2\u81EA\u52A8\u5237\u65B0\u3002",embeddedFloatingOpen:"\u547C\u51FA\u60AC\u6D6E\u7A97",embeddedFloatingOpened:"\u5DF2\u547C\u51FA\u60AC\u6D6E\u7A97\u3002",embeddedFloatingError:"\u65E0\u6CD5\u547C\u51FA\u60AC\u6D6E\u7A97\uFF1A{error}",embeddedSettings:"\u5E94\u7528\u8BBE\u7F6E",embeddedUnavailableTitle:"\u5E94\u7528\u89C6\u56FE\u6682\u4E0D\u53EF\u7528",embeddedUnavailableDesc:"\u672C\u5730\u5E95\u5EA7\u6865\u63A5\u5C1A\u672A\u5C31\u7EEA\u6216\u8BE5\u5E94\u7528\u7F3A\u5C11\u4E3B\u9875\u9762\u5165\u53E3\u3002",embeddedOpenTroubleshoot:"\u524D\u5F80\u81EA\u52A8\u6392\u969C",builtinSectionHeading:"\u5185\u7F6E\u63A8\u8350\u5E94\u7528",builtinSectionSubtitle:"\u5F00\u7BB1\u5373\u7528\uFF0C\u4E00\u952E\u56FA\u5B9A\u5230 DSH \u5DE6\u4FA7\u680F\u6216\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",builtinInstalledBadge:"\u5DF2\u5B89\u88C5",builtinUpdateBadge:"\u6709\u65B0\u7248\u672C",builtinInstallNow:"\u4E00\u952E\u5B89\u88C5",builtinInstalling:"\u5B89\u88C5\u4E2D\u2026",builtinUpdateNow:"\u66F4\u65B0\u81F3 v{version}",builtinUpdating:"\u66F4\u65B0\u4E2D\u2026",builtinInstallSuccess:"\u5DF2\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u300C{name}\u300D\u3002",builtinUpdateSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3\u6700\u65B0\u7248\u672C\u3002",builtinInstallError:"\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u5931\u8D25\uFF1A{error}",builtinPreviewKnowledgeBadge:"\u6587\u6863 \xB7 \u77E5\u8BC6\u5E93",builtinPreviewKnowledgeExport:"DOCX / PPTX",builtinPreviewPaperBadge:"PDF \xB7 arXiv",builtinPreviewPaperAsk:"AI \u7CBE\u8BFB",installModalTitle:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",installTabGithub:"GitHub",installTabNpm:"npm",installTabArchive:"\u538B\u7F29\u5305",installTabLocal:"\u672C\u5730\u8DEF\u5F84",installGithubPlaceholder:"owner/repo \u6216 https://github.com/owner/repo",installGithubRefLabel:"\u5206\u652F / \u6807\u7B7E\uFF08\u53EF\u9009\uFF09",installGithubRefPlaceholder:"\u5982 main \u6216 v1.0.0",installGithubSubpathLabel:"\u5B50\u76EE\u5F55\uFF08\u53EF\u9009\uFF09",installGithubSubpathPlaceholder:"\u5982 apps/my-tool",installNpmPlaceholder:"\u5305\u540D\u6216\u5305\u540D@\u7248\u672C\uFF0C\u5982 @org/dsh-tool@latest",installArchivePlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u672C\u5730 .zip / .tar.gz / .tgz \u6587\u4EF6\u8DEF\u5F84",installLocalPlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u5305\u542B app.json \u7684\u672C\u5730\u6587\u4EF6\u5939\u8DEF\u5F84",installBrowseFile:"\u9009\u62E9\u6587\u4EF6\u2026",installBrowseFolder:"\u9009\u62E9\u6587\u4EF6\u5939\u2026",installInspectAction:"\u89E3\u6790\u5E76\u9884\u89C8",installInspecting:"\u6B63\u5728\u89E3\u6790\u6765\u6E90\u2026",installInspectError:"\u89E3\u6790\u6765\u6E90\u5931\u8D25\uFF1A{error}",installLocationRequired:"\u8BF7\u5148\u8F93\u5165\u6216\u9009\u62E9\u5B89\u88C5\u6765\u6E90\u8DEF\u5F84\u3002",installCandidatesTitle:"\u68C0\u6D4B\u5230\u591A\u4E2A\u5E94\u7528\uFF0C\u8BF7\u9009\u62E9\u8981\u5B89\u88C5\u7684\u4E00\u9879",installCustomNameLabel:"\u81EA\u5B9A\u4E49\u5E94\u7528\u540D\u79F0\uFF08\u53EF\u9009\uFF09",installCustomNamePlaceholder:"\u7559\u7A7A\u5219\u4F7F\u7528\u9ED8\u8BA4\u540D\u79F0",installOverwriteLabel:"\u5DF2\u5B58\u5728\u540C ID \u5E94\u7528\uFF0C\u8986\u76D6\u66F4\u65B0\u5B89\u88C5",installConfirmAction:"\u786E\u8BA4\u5B89\u88C5",installConfirming:"\u6B63\u5728\u5B89\u88C5\u2026",installConfirmError:"\u5B89\u88C5\u5931\u8D25\uFF1A{error}",installSuccessTitle:"\u5DF2\u5B89\u88C5\u300C{name}\u300D",installSuccessDesc:"\u5E94\u7528\u5DF2\u5C31\u7EEA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002",installOpenNow:"\u7ACB\u5373\u6253\u5F00",installBackToSource:"\u66F4\u6362\u6765\u6E90",installSourceKind_github:"GitHub",installSourceKind_npm:"npm",installSourceKind_archive:"\u538B\u7F29\u5305",installSourceKind_local:"\u672C\u5730\u76EE\u5F55",installSourceKind_builtin:"\u5185\u7F6E\u5E94\u7528",installSourceKind_created:"\u672C\u5730\u521B\u5EFA",editAppAction:"\u7F16\u8F91",editModalTitle:"\u7F16\u8F91\u5E94\u7528\u4FE1\u606F",editNameLabel:"\u5E94\u7528\u540D\u79F0",editNamePlaceholder:"\u8F93\u5165\u5E94\u7528\u663E\u793A\u540D\u79F0",editDescLabel:"\u5E94\u7528\u7B80\u4ECB",editDescPlaceholder:"\u7B80\u77ED\u63CF\u8FF0\u8FD9\u4E2A\u5E94\u7528\u7684\u7528\u9014\u2026",editIconLabel:"\u5E94\u7528\u56FE\u6807",editIconTabTemplate:"\u5185\u7F6E\u56FE\u6807\u6A21\u677F",editIconTabUpload:"\u4E0A\u4F20\u672C\u5730\u56FE\u7247",editIconUploadAction:"\u9009\u62E9 SVG / PNG \u56FE\u7247",editIconUploadHint:"\u652F\u6301 SVG\u3001PNG\u3001WebP\uFF08\u6700\u5927 2 MB\uFF09\uFF0C\u5EFA\u8BAE\u65B9\u5F62\u56FE\u6807",editIconTooLarge:"\u56FE\u6807\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 2 MB\u3002",editIconInvalidType:"\u4EC5\u652F\u6301 SVG\u3001PNG\u3001JPEG \u6216 WebP \u683C\u5F0F\u56FE\u7247\u3002",editIconReset:"\u6062\u590D\u539F\u56FE\u6807",editSaveAction:"\u4FDD\u5B58\u66F4\u6539",editSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",editSaveSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u5E94\u7528\u4FE1\u606F\u3002",editSaveError:"\u4FDD\u5B58\u5E94\u7528\u4FE1\u606F\u5931\u8D25\uFF1A{error}",editNameRequired:"\u5E94\u7528\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A\u3002",checkUpdateAction:"\u68C0\u67E5\u66F4\u65B0",checkingUpdate:"\u68C0\u67E5\u4E2D\u2026",updateNowAction:"\u7ACB\u5373\u66F4\u65B0",updatingApp:"\u6B63\u5728\u66F4\u65B0\u2026",updateAvailableNotice:"\u53D1\u73B0\u65B0\u7248\u672C v{latest}\uFF08\u5F53\u524D v{current}\uFF09",updateUpToDateNotice:"\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08v{current}\uFF09\u3002",updateSuccessNotice:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3 v{version}\u3002",updateErrorNotice:"\u66F4\u65B0\u5931\u8D25\uFF1A{error}",emptyStudioHeading:"\u60F3\u7ED9\u4F60\u7684 Mac \u505A\u4E2A\u4EC0\u4E48\u5C0F\u5E94\u7528\uFF1F",emptyStudioSubtitle:"\u8BF4\u51FA\u4F60\u7684\u60F3\u6CD5\uFF0C\u5148\u770B\u754C\u9762\u8349\u56FE\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",emptyStudioPlaceholder:"\u4F8B\u5982\uFF1A\u6309 \u2325 Space \u5524\u51FA\u4E00\u4E2A\u684C\u9762\u5C0F\u6D6E\u7A97\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5E2E\u6211\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\u5E76\u8BFB\u51FA\u6765\u2026",emptyStudioSubmit:"\u5F00\u59CB\u8BBE\u8BA1",emptyStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",starterSectionHeading:"\u6216\u8005\u76F4\u63A5\u4ECE\u4E00\u4E2A\u5E38\u89C1\u5F62\u6001\u5F00\u59CB",starterUseAction:"\u7528\u6B64\u7075\u611F \u2192",starterVoiceName:"\u968F\u8EAB\u542C\u8BB0",starterVoiceForm:"\u60AC\u6D6E\u7A97 \xB7 \u2325Space",starterVoiceDesc:"\u6309\u4F4F\u5FEB\u6377\u952E\u968F\u65F6\u53E3\u8FF0\u63D0\u95EE\uFF0C\u81EA\u52A8\u8BFB\u51FA\u56DE\u7B54\u5E76\u6574\u7406\u8981\u70B9",starterVoicePrompt:"\u505A\u4E00\u4E2A\u6309 \u2325 Space \u5524\u51FA\u7684\u684C\u9762\u60AC\u6D6E\u7A97\u5E94\u7528\u300C\u968F\u8EAB\u542C\u8BB0\u300D\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5411 DSH \u63D0\u95EE\u6216\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\uFF0C\u5E76\u81EA\u52A8\u7528\u8BED\u97F3\u8BFB\u51FA\u56DE\u7B54\u4E0E\u6574\u7406\u8981\u70B9",starterVoicePreviewHint:"\u5E2E\u6211\u603B\u7ED3\u521A\u624D\u526A\u8D34\u677F\u2026",starterMorningName:"\u6668\u95F4\u64AD\u62A5",starterMorningForm:"\u83DC\u5355\u680F \xB7 \u6BCF\u65E5 09:00",starterMorningDesc:"\u6BCF\u5929 09:00 \u81EA\u52A8\u6C47\u603B\u65E5\u5386\u4E0E\u5F85\u529E\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5373\u53EF\u8FFD\u95EE",starterMorningPrompt:"\u505A\u4E00\u4E2A\u5E38\u9A7B\u83DC\u5355\u680F\u7684\u5E94\u7528\u300C\u6668\u95F4\u64AD\u62A5\u300D\uFF0C\u6BCF\u5929 09:00 \u5B9A\u65F6\u6C47\u603B\u4ECA\u65E5\u91CD\u70B9\u4E0E\u5F85\u529E\uFF0C\u652F\u6301\u4E00\u952E\u8BED\u97F3\u64AD\u62A5\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5F39\u7A97\u53EF\u76F4\u63A5\u7EE7\u7EED\u8FFD\u95EE",starterMorningPreviewTitle:"\u4ECA\u65E5 3 \u9879\u91CD\u70B9",starterMorningPreviewPlay:"\u25B6 \u64AD\u62A5",starterTidyName:"\u684C\u9762\u7406\u8D27\u5458",starterTidyForm:"\u72EC\u7ACB\u7A97\u53E3",starterTidyDesc:"\u4E00\u952E\u8BC6\u522B\u4E0B\u8F7D\u4E0E\u622A\u56FE\u76EE\u5F55\uFF0C\u81EA\u52A8\u91CD\u547D\u540D\u5F52\u6863\u5E76\u53D1\u7CFB\u7EDF\u901A\u77E5",starterTidyPrompt:"\u505A\u4E00\u4E2A\u72EC\u7ACB\u7A97\u53E3\u5E94\u7528\u300C\u684C\u9762\u7406\u8D27\u5458\u300D\uFF0C\u4E00\u952E\u626B\u63CF\u4E0B\u8F7D\u548C\u622A\u56FE\u6587\u4EF6\u5939\uFF0C\u81EA\u52A8\u5206\u7C7B\u91CD\u547D\u540D\u5E76\u5F52\u6863\u6574\u7406\uFF0C\u5B8C\u6210\u540E\u53D1\u9001 macOS \u7CFB\u7EDF\u901A\u77E5",starterTidyPreviewStatus:"\u5DF2\u5F52\u6863 14 \u9879",starterPomoName:"\u9759\u9ED8\u756A\u8304",starterPomoForm:"\u83DC\u5355\u680F\u8BA1\u65F6\u5668",starterPomoDesc:"\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u8BA1\u65F6\u5668\uFF0C\u652F\u6301\u5FEB\u6377\u952E\u5F00\u5173\u4E0E\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPrompt:"\u505A\u4E00\u4E2A\u4E0D\u9700\u8981\u8054\u7F51\u6216 AI \u7684\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u756A\u8304\u949F\u300C\u9759\u9ED8\u756A\u8304\u300D\uFF0C\u652F\u6301\u5168\u5C40\u5FEB\u6377\u952E\u5F00\u59CB/\u6682\u505C\u300125 \u5206\u949F\u4E13\u6CE8\u5012\u8BA1\u65F6\u4E0E\u6BCF\u65E5\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPreviewCaption:"\u4E13\u6CE8\u4E2D \xB7 \u65E0\u9700 AI",activeBuildRunning:"\u6B63\u5728\u6784\u5EFA\u4E2D",activeBuildPhaseThinking:"\u6B63\u5728\u6784\u601D\u65B9\u6848",activeBuildPhaseTool:"\u6B63\u5728\u7F16\u5199\u4E0E\u9A8C\u8BC1",activeBuildPhaseSubagent:"\u540E\u53F0\u5E76\u884C\u6784\u5EFA\u4E2D",activeBuildPhaseQuestion:"\u7B49\u5F85\u4F60\u7684\u786E\u8BA4",activeBuildPhaseApproval:"\u7B49\u5F85\u4F60\u7684\u5BA1\u6279",activeBuildReturn:"\u8FD4\u56DE\u6784\u5EFA\u89C6\u56FE \u2192",formFactor_window:"\u72EC\u7ACB\u7A97\u53E3",formFactor_floating:"\u60AC\u6D6E\u7A97",formFactor_tray:"\u83DC\u5355\u680F",openApp:"\u6253\u5F00",focusApp:"\u5207\u5230\u524D\u53F0",openingApp:"\u6B63\u5728\u6253\u5F00\u2026",quitApp:"\u9000\u51FA",quittingApp:"\u6B63\u5728\u9000\u51FA\u2026",quitSuccess:"\u5DF2\u9000\u51FA\u300C{name}\u300D\u3002",quitError:"\u9000\u51FA\u5E94\u7528\u5931\u8D25\uFF1A{error}",runningBadge:"\u8FD0\u884C\u4E2D",chatModify:"\u5BF9\u8BDD\u4FEE\u6539",continueChatModify:"\u7EE7\u7EED\u5BF9\u8BDD\u4FEE\u6539",packagedBadge:"\u5DF2\u5B89\u88C5",draftBadge:"\u8349\u7A3F",noDescription:"\u6682\u65E0\u5E94\u7528\u8BF4\u660E",launchSuccess:"\u5DF2\u6253\u5F00\u300C{name}\u300D\u3002",launchError:"\u6253\u5F00\u5E94\u7528\u5931\u8D25\uFF1A{error}",repackSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5230 {path}\u3002",repackError:"\u91CD\u65B0\u6253\u5305\u5931\u8D25\uFF1A{error}",deleteSuccess:"\u5DF2\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\u3002",deleteError:"\u5378\u8F7D\u5220\u9664\u5931\u8D25\uFF1A{error}",cap_agent:"\u667A\u80FD\u5BF9\u8BDD",cap_stt:"\u8BED\u97F3\u8F93\u5165",cap_tts:"\u8BED\u97F3\u6717\u8BFB",cap_cua:"\u684C\u9762\u64CD\u63A7",cap_schedule:"\u5B9A\u65F6\u8FD0\u884C",cap_mcp:"MCP",cap_skills:"Skills",cap_workspace:"\u5DE5\u4F5C\u533A",approvalBannerTitle:"\u684C\u9762\u64CD\u63A7\u786E\u8BA4",approvalPendingCount:"{count} \u9879\u5F85\u786E\u8BA4",approvalHighRisk:"\u9AD8\u98CE\u9669",approvalFromApp:"\u6765\u81EA {name}",approvalAllowOnce:"\u5141\u8BB8\u672C\u6B21",approvalAllowAlways:"\u59CB\u7EC8\u5141\u8BB8",approvalDeny:"\u62D2\u7EDD",approvalResolved:"\u5DF2\u63D0\u4EA4\u5BA1\u6279\u7ED3\u679C\u3002",approvalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",settingsSectionMode:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",settingsSectionAppModels:"\u5168\u5C40 APP \u6A21\u578B\u4E0E API",settingsSectionPlugins:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",settingsSectionHelper:"\u6743\u9650\u4E0E Helper \u72B6\u6001",settingsSectionHotkeys:"\u5168\u5C40\u5FEB\u6377\u952E",settingsSectionVoice:"\u8BED\u97F3\u4E0E\u6717\u8BFB",settingsSectionStorage:"\u6743\u9650\u4E0E\u672C\u5730\u76EE\u5F55",helperSectionDesc:"\u7531\u5355\u4E00\u5E38\u9A7B Helper App \u7EDF\u4E00\u6258\u7BA1\u7CFB\u7EDF\u9EA6\u514B\u98CE\u3001\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\uFF0C\u7528\u6237\u5E94\u7528\u91CD\u5EFA\u65F6\u65E0\u9700\u91CD\u590D\u6388\u6743\u3002",helperStatusTitle:"DSH App Center Helper",helperStatusRunning:"\u8FD0\u884C\u4E2D \xB7 PID {pid}",helperStatusInstalledStopped:"\u5DF2\u5B89\u88C5 \xB7 \u672A\u8FD0\u884C",helperStatusNotInstalled:"\u672A\u5B89\u88C5",helperMicLabel:"\u9EA6\u514B\u98CE\u6743\u9650",helperScreenRecordingLabel:"\u5C4F\u5E55\u5F55\u5236\u6743\u9650",helperAccessibilityLabel:"\u8F85\u52A9\u529F\u80FD\u6743\u9650",helperPermAuthorized:"\u5DF2\u6388\u6743",helperPermDenied:"\u5DF2\u62D2\u7EDD",helperPermNotDetermined:"\u5F85\u9996\u6B21\u8BF7\u6C42",helperPermUnknown:"\u672A\u77E5",helperPermTrusted:"\u5DF2\u6388\u6743",helperPermUntrusted:"\u672A\u6388\u6743",helperPermGrantBtn:"\u524D\u5F80\u6388\u6743",helperPermOpening:"\u6B63\u5728\u6253\u5F00\u7CFB\u7EDF\u8BBE\u7F6E\u2026",helperPermOpenError:"\u65E0\u6CD5\u6253\u5F00\u7CFB\u7EDF\u8BBE\u7F6E\uFF1A{error}",helperPermMicHint:"\u7528\u4E8E\u60AC\u6D6E\u7A97\u4E0E\u5FEB\u6377\u952E\u8BED\u97F3\u8F93\u5165",helperPermScreenHint:"\u7528\u4E8E\u5FEB\u6377\u952E\u7ACB\u5373\u622A\u5C4F\u4E0E\u6846\u9009\u622A\u5C4F",helperPermAccessibilityHint:"\u7528\u4E8E\u5212\u8BCD\u8BFB\u53D6\u9009\u4E2D\u6587\u672C\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",helperPermAllReadyDesc:"\u9EA6\u514B\u98CE\u3001\u5C4F\u5E55\u5F55\u5236\u4E0E\u8F85\u52A9\u529F\u80FD\u6743\u9650\u5747\u5DF2\u5C31\u7EEA\u3002",helperPermMissingDesc:"\u90E8\u5206\u7CFB\u7EDF\u6743\u9650\u5C1A\u672A\u5F00\u542F\uFF0C\u6309\u9700\u5728\u4E0B\u65B9\u524D\u5F80\u7CFB\u7EDF\u8BBE\u7F6E\u6388\u6743\u5373\u53EF\u3002",helperInstallStartBtn:"\u5B89\u88C5 / \u542F\u52A8 Helper",helperRestartBtn:"\u91CD\u542F Helper",helperInstalling:"\u6B63\u5728\u542F\u52A8\u2026",helperInstallDone:"Helper \u72B6\u6001\u5DF2\u66F4\u65B0\u3002",helperInstallError:"\u542F\u52A8 Helper \u5931\u8D25\uFF1A{error}",helperRefreshBtn:"\u5237\u65B0\u72B6\u6001",helperStatsSummary:"\u5DF2\u6CE8\u518C {hotkeys} \u4E2A\u5FEB\u6377\u952E \xB7 {panels} \u4E2A\u60AC\u6D6E\u7A97",settingsSectionSystemHotkeys:"\u7CFB\u7EDF\u901A\u7528\u5FEB\u6377\u952E",hotkeysSystemSectionDesc:"\u5168\u5C40\u4EFB\u610F\u754C\u9762\u53EF\u7528\uFF0C\u53EF\u8054\u52A8\u622A\u5C4F\u3001\u5212\u8BCD\u3001\u526A\u8D34\u677F\u3001\u76F4\u63A5 AI \u5904\u7406\u3001\u59D4\u6D3E DSH \u4E0E\u6240\u6709\u5DF2\u5B89\u88C5\u5E94\u7528\u3002",settingsSectionAppHotkeys:"\u5E94\u7528\u5FEB\u6377\u952E",hotkeysAppSectionDesc:"\u7ED1\u5B9A\u5230\u5177\u4F53\u5E94\u7528\u7684\u5FEB\u6377\u952E\uFF0C\u5305\u542B\u5E94\u7528\u5185\u7F6E\u5FEB\u6377\u952E\u53CA\u81EA\u5B9A\u4E49\u64CD\u4F5C\u3002",hotkeysSystemEmpty:"\u5C1A\u672A\u521B\u5EFA\u7CFB\u7EDF\u901A\u7528\u5FEB\u6377\u952E\uFF0C\u70B9\u51FB\u4E0B\u65B9\u4E00\u952E\u7528\u81EA\u7136\u8BED\u8A00\u521B\u5EFA\u3002",hotkeysSystemAddBtn:"\u65B0\u5EFA\u7CFB\u7EDF\u5FEB\u6377\u952E",hotkeysAppAddBtn:"\u65B0\u5EFA\u5E94\u7528\u5FEB\u6377\u952E",hotkeysScopeSystemBadge:"\u7CFB\u7EDF\u901A\u7528",hotkeysSectionDesc:"\u6240\u6709\u5E94\u7528\u5171\u4EAB\u7EDF\u4E00\u5FEB\u6377\u952E\u6CE8\u518C\u8868\uFF0C\u51B2\u7A81\u81EA\u52A8\u63D0\u793A\uFF0C\u4FEE\u6539\u540E\u5373\u65F6\u540C\u6B65\u5230 Helper\u3002",hotkeysEmpty:"\u5F53\u524D\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAppEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAction_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysAction_focusApp:"\u6253\u5F00 / \u805A\u7126\u5E94\u7528",hotkeysAction_workflow:"\u667A\u80FD\u7EC4\u5408\u6D41\u7A0B",hotkeysAction_custom:"\u81EA\u5B9A\u4E49\u52A8\u4F5C",hotkeysRecordPrompt:"\u6309\u4E0B\u7EC4\u5408\u952E\u2026",hotkeysRecordClickHint:"\u70B9\u51FB\u5F55\u5236\u5FEB\u6377\u952E\uFF08\u9700\u542B \u2318/\u2325/\u2303\uFF09",hotkeysRecordCancel:"Esc \u53D6\u6D88",hotkeysConflictBadge:"\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysConflictWithBinding:"\u4E0E\u300C{name}\u300D\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysConflictWithSystem:"\u4E0E macOS \u7CFB\u7EDF\u5FEB\u6377\u952E\u51B2\u7A81\uFF08{reason}\uFF09",hotkeysConflictUseSuggested:"\u4F7F\u7528\u63A8\u8350\u7EC4\u5408 ({shortcut})",hotkeysBuiltinBadge:"\u5185\u7F6E",hotkeysResetDefault:"\u6062\u590D\u9ED8\u8BA4",hotkeysTestRun:"\u8BD5\u8FD0\u884C",hotkeysTestRunning:"\u6B63\u5728\u8BD5\u8FD0\u884C\u2026",hotkeysTestTriggered:"\u5DF2\u89E6\u53D1\u8BD5\u8FD0\u884C\u300C{name}\u300D\u3002",hotkeysTestError:"\u8BD5\u8FD0\u884C\u5931\u8D25\uFF1A{error}",hotkeysEdit:"\u7F16\u8F91\u5FEB\u6377\u952E",hotkeysAddForApp:"\u6DFB\u52A0\u5FEB\u6377\u952E",hotkeysRemove:"\u79FB\u9664\u5FEB\u6377\u952E",hotkeysSaved:"\u5DF2\u66F4\u65B0\u5FEB\u6377\u952E\u914D\u7F6E\u3002",hotkeysCreated:"\u5DF2\u521B\u5EFA\u5FEB\u6377\u952E\u300C{name}\u300D\u3002",hotkeysRemoved:"\u5DF2\u79FB\u9664\u5FEB\u6377\u952E\u3002",hotkeysError:"\u66F4\u65B0\u5FEB\u6377\u952E\u5931\u8D25\uFF1A{error}",hotkeysEnableAria:"\u542F\u7528\u6216\u7981\u7528\u5FEB\u6377\u952E",hotkeysDetailSection:"\u5168\u5C40\u5FEB\u6377\u952E",hotkeysComposerTitleAddSystem:"\u65B0\u5EFA\u7CFB\u7EDF\u901A\u7528\u5FEB\u6377\u952E",hotkeysComposerTitleAdd:"\u6DFB\u52A0\u5168\u5C40\u5FEB\u6377\u952E",hotkeysComposerTitleEdit:"\u7F16\u8F91\u5FEB\u6377\u952E",hotkeysComposerTabAi:"\u5BF9\u8BDD\u63CF\u8FF0\u64CD\u4F5C",hotkeysComposerTabManual:"\u624B\u52A8\u914D\u7F6E",hotkeysComposerAppLabel:"\u6240\u5C5E\u5E94\u7528",hotkeysComposerAiLabel:"\u6309\u4E0B\u5FEB\u6377\u952E\u65F6\u505A\u4EC0\u4E48\uFF1F",hotkeysComposerAiPlaceholder:"\u76F4\u63A5\u7528\u4E00\u53E5\u8BDD\u63CF\u8FF0\u60F3\u505A\u7684\u4E8B\uFF0C\u4F8B\u5982\uFF1A\u6846\u9009\u622A\u5C4F\u53D1\u7ED9 AI \u89E3\u7B54\uFF0C\u6216\u5212\u8BCD\u7FFB\u8BD1\u6210\u4E2D\u6587\u2026",hotkeysComposerAiAppPlaceholder:"\u63CF\u8FF0\u6309\u4E0B\u5FEB\u6377\u952E\u8981\u505A\u4EC0\u4E48\uFF0C\u4F8B\u5982\uFF1A\u8BFB\u53D6\u526A\u8D34\u677F\u5E76\u641C\u7D22\u76F8\u5173\u7B14\u8BB0\u2026",hotkeysComposerCreateBtn:"\u521B\u5EFA\u5FEB\u6377\u952E",hotkeysComposerCreating:"AI \u6B63\u5728\u751F\u6210\u65B9\u6848\u2026",hotkeysComposerOrManual:"\u6216\u624B\u52A8\u914D\u7F6E \u2192",hotkeysComposerBackToQuick:"\u2190 \u8FD4\u56DE\u4E00\u53E5\u8BDD\u521B\u5EFA",hotkeysComposerEditAiTitle:"\u4E00\u53E5\u8BDD\u8BA9 AI \u4FEE\u6539\u65B9\u6848",hotkeysComposerEditAiPlaceholder:"\u4F8B\u5982\uFF1A\u6539\u6210\u6846\u9009\u622A\u5C4F\u5E76\u81EA\u52A8\u590D\u5236\u7ED3\u679C\uFF0C\u6216\u6539\u6210\u4EA4\u7ED9 DSH \u6DF1\u5EA6\u6392\u67E5\u2026",hotkeysComposerEditAiApply:"AI \u66F4\u65B0\u65B9\u6848",hotkeysComposerEditAiUpdating:"\u6B63\u5728\u66F4\u65B0\u65B9\u6848\u2026",hotkeysComposerEditAiUpdated:"\u5DF2\u6839\u636E\u6307\u4EE4\u66F4\u65B0\u65B9\u6848\uFF0C\u786E\u8BA4\u65E0\u8BEF\u540E\u70B9\u51FB\u4FDD\u5B58\u3002",hotkeysComposerAdvancedToggle:"\u9AD8\u7EA7\u624B\u52A8\u7F16\u8F91",hotkeysComposerAdvancedHint:"\u624B\u52A8\u8C03\u6574\u540D\u79F0\u3001\u9884\u91C7\u96C6\u8F93\u5165\u6E90\u3001\u52A8\u4F5C\u7C7B\u578B\u4E0E\u6BCF\u4E00\u6B65\u6267\u884C\u53C2\u6570",hotkeysComposerInputsLabel:"\u9884\u91C7\u96C6\u8F93\u5165\uFF08\u53EF\u591A\u9009\uFF0C\u4E0D\u9009\u5219\u7531 AI \u81EA\u52A8\u5224\u65AD\uFF09",hotkeysComposerInputsAutoHint:"\u672A\u52FE\u9009\uFF0CAI \u5C06\u81EA\u52A8\u5224\u65AD\u6240\u9700\u8F93\u5165",hotkeysComposerInputsSelectedCount:"\u5DF2\u9009 {count} \u9879\u8F93\u5165",hotkeysInput_prompt:"\u6D6E\u7A97\u8F93\u5165\u6846",hotkeysInputHint_prompt:"\u6309\u4E0B\u5FEB\u6377\u952E\u5F39\u51FA Spotlight \u8F93\u5165\u6846\u4F9B\u8865\u5145\u95EE\u9898",hotkeysInput_screenshotScreen:"\u7ACB\u5373\u622A\u5C4F",hotkeysInputHint_screenshotScreen:"\u9759\u9ED8\u622A\u53D6\u9F20\u6807\u6240\u5728\u5B8C\u6574\u5C4F\u5E55\u753B\u9762",hotkeysInput_screenshotRegion:"\u6846\u9009\u622A\u5C4F",hotkeysInputHint_screenshotRegion:"\u62C9\u6846\u622A\u53D6\u5C4F\u5E55\u5C40\u90E8\u533A\u57DF\u4F5C\u4E3A\u4E0A\u4E0B\u6587",hotkeysInput_clipboard:"\u8BFB\u526A\u8D34\u677F",hotkeysInputHint_clipboard:"\u81EA\u52A8\u8BFB\u53D6\u5F53\u524D\u526A\u8D34\u677F\u4E2D\u7684\u6587\u672C\u3001\u56FE\u7247\u6216\u6587\u4EF6",hotkeysInput_selection:"\u9009\u4E2D\u6587\u672C",hotkeysInputHint_selection:"\u83B7\u53D6\u5F53\u524D\u805A\u7126\u5E94\u7528\u7684\u5212\u8BCD\u9009\u4E2D\u6587\u672C\uFF08\u4E0D\u7834\u574F\u526A\u8D34\u677F\uFF09",hotkeysInput_voice:"\u7EAF\u8BED\u97F3",hotkeysInputHint_voice:"\u5F39\u51FA\u6D6E\u7A97\u5E76\u7ACB\u5373\u5F00\u59CB\u8BED\u97F3\u5F55\u97F3\u8F6C\u5199",hotkeysInspireSystem1:"\u5212\u8BCD\u7FFB\u8BD1\u6210\u4E2D\u6587",hotkeysInspireSystem2:"\u6846\u9009\u622A\u5C4F\u95EE AI",hotkeysInspireSystem3:"\u622A\u5F53\u524D\u5C4F\u5E55\u4EA4\u7ED9 DSH \u6392\u67E5",hotkeysInspireSystem4:"\u603B\u7ED3\u526A\u8D34\u677F\u8981\u70B9",hotkeysStepKind_aiPrompt:"AI \u5904\u7406",hotkeysStepKind_appCapability:"\u5E94\u7528\u529F\u80FD",hotkeysStepKind_delegateDsh:"\u59D4\u6D3E DSH",hotkeysStepKind_clipboardWrite:"\u5199\u5165\u526A\u8D34\u677F",hotkeysStepKind_openApp:"\u6253\u5F00\u5E94\u7528",hotkeysStepKind_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysStepAddKindLabel:"\u6B65\u9AA4\u7C7B\u578B",hotkeysStepPromptLabel:"\u63D0\u793A\u8BCD\u6A21\u677F",hotkeysStepPromptPlaceholder:`\u4F8B\u5982\uFF1A\u5C06\u4EE5\u4E0B\u5185\u5BB9\u7FFB\u8BD1\u6210\u6D41\u7545\u4E2D\u6587\uFF1A
{{input.selection}}`,hotkeysStepSystemPromptLabel:"\u7CFB\u7EDF\u63D0\u793A\u8BCD\uFF08\u53EF\u9009\uFF09",hotkeysStepSystemPromptPlaceholder:"\u53EF\u9009\u89D2\u8272\u6216\u8F93\u51FA\u683C\u5F0F\u7EA6\u675F\u2026",hotkeysStepRoleLabel:"\u6A21\u578B\u6863\u4F4D",hotkeysStepRolePrimary:"\u4E3B\u6A21\u578B",hotkeysStepRoleAuxiliary:"\u8F85\u52A9\u6A21\u578B\uFF08\u66F4\u5FEB\uFF09",hotkeysStepIncludeImages:"\u9644\u5E26\u622A\u5C4F / \u526A\u8D34\u677F\u56FE\u7247",hotkeysStepShowResult:"\u5728\u6D6E\u7A97\u5C55\u793A\u6D41\u5F0F\u7ED3\u679C",hotkeysStepDelegateTitleLabel:"DSH \u4F1A\u8BDD\u6807\u9898\uFF08\u53EF\u9009\uFF09",hotkeysStepDelegateTitlePlaceholder:"\u4F8B\u5982\uFF1A\u5C4F\u5E55\u5F02\u5E38\u6392\u67E5",hotkeysStepClipboardTextLabel:"\u5199\u5165\u5185\u5BB9\u6A21\u677F",hotkeysStepClipboardTextPlaceholder:"{{prev.text}}",hotkeysStepTargetAppLabel:"\u76EE\u6807\u5E94\u7528",hotkeysStepTemplateHint:"\u53EF\u7528\u53D8\u91CF\uFF1A{{input.text}}\u3001{{input.selection}}\u3001{{input.clipboard}}\u3001{{prev.text}}",hotkeysComposerNeedPrompt:"\u8BF7\u5148\u63CF\u8FF0\u6309\u4E0B\u5FEB\u6377\u952E\u65F6\u60F3\u8981\u505A\u4EC0\u4E48\u3002",hotkeysComposerAiGenerate:"\u751F\u6210\u64CD\u4F5C\u6B65\u9AA4",hotkeysComposerAiGenerating:"\u6B63\u5728\u7F16\u6392\u6B65\u9AA4\u2026",hotkeysComposerAiExamplesLabel:"\u5FEB\u6377\u7075\u611F",hotkeysComposerAiPlanReady:"\u5DF2\u751F\u6210 {count} \u6B65\u6267\u884C\u6D41\u7A0B",hotkeysComposerAiMatchedRule:"\u89C4\u5219\u5339\u914D",hotkeysComposerAiMatchedAi:"AI \u7F16\u6392",hotkeysComposerAiTweakManual:"\u5728\u624B\u52A8\u914D\u7F6E\u4E2D\u8C03\u6574\u53C2\u6570 \u2192",hotkeysComposerAiNoCapsHint:"\u5F53\u524D\u5E94\u7528\u53CA\u5DF2\u5B89\u88C5\u5E94\u7528\u6682\u65E0\u53EF\u7EC4\u5408\u7684\u5F00\u653E\u529F\u80FD\uFF0C\u8BF7\u5207\u6362\u5230\u300C\u624B\u52A8\u914D\u7F6E\u300D\u521B\u5EFA\u6253\u5F00\u5E94\u7528\u6216\u60AC\u6D6E\u7A97\u5FEB\u6377\u952E\u3002",hotkeysComposerAiError:"\u7F16\u6392\u6B65\u9AA4\u5931\u8D25\uFF1A{error}",hotkeysComposerActionTypeLabel:"\u5FEB\u6377\u952E\u52A8\u4F5C",hotkeysComposerWorkflowStepsLabel:"\u6267\u884C\u6B65\u9AA4\uFF08\u6309\u987A\u5E8F\u4F9D\u6B21\u8C03\u7528\uFF09",hotkeysComposerWorkflowAddStep:"\u6DFB\u52A0\u6B65\u9AA4",hotkeysComposerWorkflowPickerPlaceholder:"\u9009\u62E9\u8981\u8C03\u7528\u7684\u5E94\u7528\u529F\u80FD\u2026",hotkeysComposerWorkflowGroupSelf:"\u672C\u5E94\u7528\u529F\u80FD",hotkeysComposerWorkflowGroupOther:"\u5176\u4ED6\u5E94\u7528\u529F\u80FD",hotkeysComposerWorkflowEmpty:"\u6682\u672A\u6DFB\u52A0\u6B65\u9AA4\uFF0C\u8BF7\u4ECE\u4E0A\u65B9\u9009\u62E9\u6B65\u9AA4\u7C7B\u578B\u5E76\u70B9\u51FB\u300C\u6DFB\u52A0\u6B65\u9AA4\u300D\u3002",hotkeysComposerWorkflowInputLabel:"\u8F93\u5165\u53C2\u6570\uFF08JSON\uFF0C\u53EF\u9009\uFF09",hotkeysComposerWorkflowInputPlaceholder:'{"query": "{{prev.title}}"}',hotkeysComposerWorkflowInputHint:"\u652F\u6301\u7528 {{input.text}} / {{prev.xxx}} \u5F15\u7528\u4E0A\u4E00\u6B65\u8F93\u51FA\u5B57\u6BB5",hotkeysComposerWorkflowInputInvalid:"JSON \u683C\u5F0F\u6709\u8BEF\uFF0C\u8BF7\u68C0\u67E5\u62EC\u53F7\u4E0E\u5F15\u53F7\u3002",hotkeysComposerWorkflowStepMoveUp:"\u4E0A\u79FB\u6B65\u9AA4",hotkeysComposerWorkflowStepMoveDown:"\u4E0B\u79FB\u6B65\u9AA4",hotkeysComposerWorkflowStepRemove:"\u79FB\u9664\u6B65\u9AA4",hotkeysComposerNameLabel:"\u5FEB\u6377\u65B9\u5F0F\u540D\u79F0",hotkeysComposerNamePlaceholder:"\u4F8B\u5982\uFF1A\u6846\u9009\u622A\u5C4F\u95EE AI",hotkeysComposerShortcutLabel:"\u5F55\u5165\u5FEB\u6377\u952E",hotkeysComposerShortcutEmpty:"\u70B9\u51FB\u5F55\u5165\u5FEB\u6377\u952E",hotkeysComposerSave:"\u4FDD\u5B58\u4FEE\u6539",hotkeysComposerSaving:"\u4FDD\u5B58\u4E2D\u2026",hotkeysComposerNeedShortcut:"\u8BF7\u5148\u5F55\u5165\u4E00\u4E2A\u5305\u542B \u2318 / \u2325 / \u2303 \u7684\u5FEB\u6377\u952E\u3002",hotkeysComposerNeedSteps:"\u8BF7\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u529F\u80FD\u6B65\u9AA4\uFF0C\u6216\u9009\u62E9\u5176\u4ED6\u52A8\u4F5C\u7C7B\u578B\u3002",hotkeysComposerNeedApp:"\u8BF7\u5148\u9009\u62E9\u6240\u5C5E\u5E94\u7528\u3002",hotkeysComposerExampleSingle:"\u6267\u884C\u300C{action}\u300D",hotkeysComposerExampleChain:"\u5148{first}\uFF0C\u518D{second}",settingsAppModelsHint:"\u6240\u6709\u5185\u7F6E\u4E0E\u81EA\u5EFA\u5E94\u7528\u5171\u7528\u6B64\u6A21\u578B\u4E0E\u5E76\u53D1\u914D\u7F6E\uFF0C\u5E38\u89C4\u7FFB\u8BD1\u3001\u603B\u7ED3\u4E0E\u95EE\u7B54\u8D70\u65E0\u4F1A\u8BDD\u76F4\u8FDE\uFF0C\u4E0D\u6C61\u67D3\u4F1A\u8BDD\u5217\u8868",settingsLlmConcurrencyTitle:"\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyDesc:"\u6240\u6709 APP \u7684\u76F4\u8FDE LLM API \u8BF7\u6C42\u5171\u4EAB\u6B64\u5E76\u53D1\u4E0A\u9650\uFF081\u2013100\uFF0C\u9ED8\u8BA4 20\uFF09\uFF0C\u8D85\u51FA\u90E8\u5206\u81EA\u52A8\u6392\u961F",settingsLlmConcurrencyReset:"\u6062\u590D\u9ED8\u8BA4 (20)",settingsLlmConcurrencyQueueStatus:"\u5F53\u524D\u8FD0\u884C {active} \xB7 \u6392\u961F {queued}",settingsLlmConcurrencySaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570\u4E3A {value}\u3002",settingsLlmConcurrencySaveError:"\u66F4\u65B0\u5E76\u53D1\u4E0A\u9650\u5931\u8D25\uFF1A{error}",settingsLlmConcurrencyDecrease:"\u51CF\u5C11\u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyIncrease:"\u589E\u52A0\u6700\u5927\u5E76\u53D1\u6570",settingsPrimaryModelTitle:"\u4E3B\u6A21\u578B\uFF08\u6DF1\u5EA6\u95EE\u7B54\u4E0E\u62A5\u544A\u751F\u6210\uFF09",settingsPrimaryModelDesc:"\u7528\u4E8E\u6DF1\u5EA6\u95EE\u7B54\u3001\u8BBA\u6587\u5BFC\u8BFB\u3001Word/PPT \u62A5\u544A\u64B0\u5199\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 High",settingsAuxiliaryModelTitle:"\u8F85\u52A9\u6A21\u578B\uFF08\u7FFB\u8BD1\u3001\u6458\u8981\u4E0E\u5F52\u7C7B\uFF09",settingsAuxiliaryModelDesc:"\u7528\u4E8E\u9010\u9875\u7FFB\u8BD1\u3001\u7F51\u9875\u63D0\u70BC\u3001\u81EA\u52A8\u6807\u7B7E\u7B49\u8F7B\u91CF\u9AD8\u9891\u4EFB\u52A1\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 Low",settingsModelReset:"\u6062\u590D\u9ED8\u8BA4",settingsModelDefaultTag:"\u9ED8\u8BA4",settingsModelSaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u914D\u7F6E\u3002",settingsModelResetDone:"\u5DF2\u6062\u590D\u4E3A\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\u3002",settingsModelSaveError:"\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u5931\u8D25\uFF1A{error}",settingsReopenOnboardingTitle:"\u5F00\u59CB\u6307\u5F15\u4E0E\u529F\u80FD\u4ECB\u7ECD",settingsReopenOnboardingDesc:"\u91CD\u65B0\u6253\u5F00\u53EF\u89C6\u5316\u5F15\u5BFC\uFF0C\u67E5\u770B\u534F\u4F5C\u6A21\u5F0F\u4E0E\u589E\u5F3A\u63D2\u4EF6\u8BF4\u660E",settingsReopenOnboardingBtn:"\u91CD\u65B0\u6253\u5F00\u5F00\u59CB\u6307\u5F15",settingsSttTitle:"\u8BED\u97F3\u8F93\u5165\uFF08\u6309\u4F4F\u8BF4\u8BDD\uFF09",settingsTtsTitle:"\u8BED\u97F3\u6717\u8BFB\uFF08TTS\uFF09",settingsVoiceRemote:"\u5F53\u524D\u4F7F\u7528\u8FDC\u7AEF API \xB7 {provider}",settingsVoiceLocal:"\u5F53\u524D\u4F7F\u7528\u672C\u5730\u63D0\u4F9B\u5546 \xB7 {provider}",settingsVoiceUnavailable:"\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u670D\u52A1",settingsVoiceReady:"\u5DF2\u5C31\u7EEA",settingsVoiceNotReady:"\u672A\u5C31\u7EEA",settingsSyncVoice:"\u68C0\u6D4B\u5E76\u5207\u6362\u8FDC\u7AEF API",settingsSyncingVoice:"\u68C0\u6D4B\u4E2D\u2026",settingsSyncVoiceDone:"\u5DF2\u5237\u65B0\u8BED\u97F3\u4E0E\u6717\u8BFB\u670D\u52A1\u914D\u7F6E\u3002",settingsSyncVoiceError:"\u5237\u65B0\u8BED\u97F3\u914D\u7F6E\u5931\u8D25\uFF1A{error}",settingsCuaPolicyTitle:"\u684C\u9762\u64CD\u63A7 (CUA) \u9ED8\u8BA4\u7B56\u7565",settingsCuaPolicyDesc:"\u5F53\u72EC\u7ACB\u5E94\u7528\u8BF7\u6C42\u63A7\u5236\u5C4F\u5E55\u6216\u952E\u9F20\u65F6\u7684\u9ED8\u8BA4\u5904\u7406\u65B9\u5F0F",settingsCuaAsk:"\u6BCF\u6B21\u8BE2\u95EE",settingsCuaDeny:"\u59CB\u7EC8\u62D2\u7EDD",settingsCuaSaved:"\u5DF2\u66F4\u65B0\u684C\u9762\u64CD\u63A7\u9ED8\u8BA4\u7B56\u7565\u3002",settingsBridgeTitle:"\u7CFB\u7EDF\u5065\u5EB7\u4E0E\u81EA\u52A8\u6392\u969C",settingsBridgeReady:"\u8FD0\u884C\u6B63\u5E38",settingsBridgeOffline:"\u9700\u8981\u6392\u969C",settingsOpenTroubleshoot:"\u81EA\u52A8\u6392\u969C \u2192",settingsAppsDirTitle:"\u5E94\u7528\u6E90\u7801\u76EE\u5F55",settingsApplicationsDirTitle:"\u5E94\u7528\u5B89\u88C5\u76EE\u5F55",settingsOpenInFinder:"\u5728 Finder \u6253\u5F00",settingsOpenFinderError:"\u65E0\u6CD5\u5728 Finder \u6253\u5F00\uFF1A{error}",troubleshootTitle:"\u81EA\u52A8\u6392\u969C",troubleshootChecking:"\u6B63\u5728\u68C0\u6D4B\u7CFB\u7EDF\u4E0E\u5E95\u5EA7\u72B6\u6001\u2026",troubleshootRecheck:"\u91CD\u65B0\u68C0\u6D4B",troubleshootAutoFixAll:"\u4E00\u952E\u81EA\u52A8\u4FEE\u590D",troubleshootFixing:"\u6B63\u5728\u4FEE\u590D\u2026",troubleshootFixOne:"\u4FEE\u590D",troubleshootFixDone:"\u5DF2\u5B8C\u6210\u81EA\u52A8\u4FEE\u590D\u5E76\u91CD\u65B0\u68C0\u6D4B\u3002",troubleshootNothingToFix:"\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u9879\u5747\u5DF2\u6B63\u5E38\u3002",troubleshootError:"\u6392\u969C\u6267\u884C\u5931\u8D25\uFF1A{error}",troubleshootIncomingTitle:"\u6765\u81EA\u72EC\u7ACB\u5E94\u7528\u7684\u6392\u969C\u8BF7\u6C42",troubleshootOverallOk:"\u5E95\u5EA7\u4E0E\u5168\u90E8\u670D\u52A1\u8FD0\u884C\u6B63\u5E38",troubleshootOverallAttention:"\u68C0\u6D4B\u5230\u4EE5\u4E0B\u9879\u76EE\u9700\u8981\u5904\u7406",troubleshootShowDetails:"\u67E5\u770B\u6280\u672F\u8BE6\u60C5",troubleshootHideDetails:"\u6536\u8D77\u6280\u672F\u8BE6\u60C5",troubleshootStatusOk:"\u6B63\u5E38",troubleshootStatusWarn:"\u5F85\u4F18\u5316",troubleshootStatusError:"\u5F02\u5E38",troubleshootAllGoodHint:"\u73B0\u5728\u53EF\u4EE5\u76F4\u63A5\u56DE\u5230\u72EC\u7ACB\u5E94\u7528\u7EE7\u7EED\u4F7F\u7528\uFF0C\u5E95\u5EA7\u4F1A\u81EA\u52A8\u4FDD\u6301\u9759\u9ED8\u8FDE\u63A5\u3002",moreActions:"\u66F4\u591A",repackApp:"\u4EC5\u91CD\u65B0\u6253\u5305",repackingApp:"\u6253\u5305\u4E2D\u2026",repackAndRelaunch:"\u91CD\u88C5\u5E76\u91CD\u542F",repackingAndRelaunching:"\u6B63\u5728\u91CD\u88C5\u2026",repackRelaunchSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5E76\u91CD\u542F\u300C{name}\u300D\u3002",revealSourceInFinder:"\u5728 Finder \u663E\u793A\u6E90\u7801",revealBundleInFinder:"\u5728 Finder \u663E\u793A\u5E94\u7528",uninstallApp:"\u5378\u8F7D\u5220\u9664",uninstallConfirmTitle:"\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\uFF1F",uninstallConfirmBody:"\u5C06\u4ECE ~/Applications \u79FB\u9664\u5E94\u7528\u5305\uFF0C\u5E76\u53EF\u540C\u65F6\u5220\u9664\u672C\u5730\u6E90\u7801\u76EE\u5F55\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002",uninstallRemoveFiles:"\u540C\u65F6\u5220\u9664\u672C\u5730\u9879\u76EE\u76EE\u5F55\uFF08\u4E0D\u53EF\u6062\u590D\uFF09",cancel:"\u53D6\u6D88",confirmDelete:"\u5378\u8F7D\u5E76\u5220\u9664",deleting:"\u6B63\u5728\u79FB\u9664\u2026",dialogClose:"\u5173\u95ED",sessionsTitle:"\u5BF9\u8BDD\u8BB0\u5F55",sessionsTabBuild:"\u6784\u5EFA\u4E0E\u8FED\u4EE3",sessionsTabRuntime:"\u8FD0\u884C\u8BB0\u5F55",sessionsEmptyBuild:"\u6682\u65E0\u6784\u5EFA\u6216\u8FED\u4EE3\u8BB0\u5F55\u3002",sessionsEmptyRuntime:"\u8BE5\u5E94\u7528\u5C1A\u672A\u4EA7\u751F\u8FD0\u884C\u8BB0\u5F55\u3002",sessionUntitled:"\u672A\u547D\u540D\u4F1A\u8BDD",sessionRunning:"\u8FDB\u884C\u4E2D",returnToBuildView:"\u56DE\u5230\u6784\u5EFA\u89C6\u56FE",openRawSession:"\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD",studioTitle:"\u65B0\u5EFA\u5E94\u7528",studioHeaderSubtitle:"\u5148\u7528\u8349\u56FE\u786E\u8BA4\uFF0C\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",iterateTitle:"\u5BF9\u8BDD\u4FEE\u6539",iterateHeaderSubtitle:"\u5148\u8BF4\u660E\u4FEE\u6539\u76EE\u6807\uFF0C\u6D89\u53CA\u754C\u9762\u6539\u52A8\u65F6\u518D\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioHeading:"\u60F3\u5BF9\u300C{name}\u300D\u505A\u4EC0\u4E48\u4FEE\u6539\uFF1F",iterateStudioSubtitle:"\u5148\u544A\u8BC9\u6211\u4F60\u60F3\u6539\u4EC0\u4E48\uFF0C\u9700\u8981\u8C03\u6574\u754C\u9762\u65F6\u4F1A\u5148\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioPlaceholder:"\u4F8B\u5982\uFF1A\u8C03\u6574\u6D6E\u7A97\u5E03\u5C40\u3001\u65B0\u589E\u4E00\u4E2A\u5FEB\u6377\u952E\u3001\u4FEE\u590D\u67D0\u4E2A\u6309\u94AE\u4EA4\u4E92\u6216\u8865\u5145\u65B0\u529F\u80FD\u2026",iterateStudioSubmit:"\u5F00\u59CB\u4FEE\u6539",iterateStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",iterateStartError:"\u542F\u52A8\u4FEE\u6539\u5931\u8D25\uFF1A{error}",studioStartError:"\u542F\u52A8\u521B\u5EFA\u5931\u8D25\uFF1A{error}",studioDraftFallback:"\u65B0\u5EFA\u5E94\u7528",studioStatusWorking:"\u6784\u5EFA\u4E2D",studioStatusWaitingAsk:"\u5F85\u786E\u8BA4",studioStatusWaitingApproval:"\u7B49\u5F85\u5BA1\u6279",studioStatusCompleted:"\u5DF2\u5B8C\u6210",studioStatusIdle:"\u5DF2\u6682\u505C",studioStatusError:"\u9700\u5904\u7406",studioAppDetail:"\u5E94\u7528\u8BE6\u60C5",studioViewFullSession:"\u5B8C\u6574\u4F1A\u8BDD",studioAiName:"APP \u4E2D\u5FC3",studioNarrativeWorking:"\u6B63\u5728\u4E3A\u4F60\u89C4\u5212\u5E76\u6784\u5EFA\u8FD9\u4E2A macOS \u5E94\u7528\uFF0C\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u7B7E\u540D\u5E76\u88C5\u8FDB\u300C\u5E94\u7528\u7A0B\u5E8F\u300D\u3002",studioNarrativeAsk:"\u8BF7\u5148\u786E\u8BA4\u4E0B\u9762\u7684\u754C\u9762\u4E0E\u4EA4\u4E92\u65B9\u6848\uFF0C\u9009\u597D\u540E\u6211\u5C06\u7EE7\u7EED\u5B9E\u73B0\u5E76\u6253\u5305\u3002",studioNarrativeApproval:"\u6784\u5EFA\u8FC7\u7A0B\u89E6\u53D1\u4E86\u4E00\u9879\u9700\u8981\u4F60\u786E\u8BA4\u7684\u64CD\u4F5C\uFF0C\u8BF7\u5BA1\u6279\u540E\u7EE7\u7EED\u3002",studioNarrativeDone:"\u5DF2\u6784\u5EFA\u5E76\u7B7E\u540D\u5B8C\u6210\uFF0C\u968F\u65F6\u53EF\u4EE5\u6253\u5F00\u4F53\u9A8C\u6216\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u8C03\u6574\u3002",studioNarrativeIdle:"\u5F53\u524D\u6784\u5EFA\u5DF2\u6682\u505C\uFF0C\u4F60\u53EF\u4EE5\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\u6216\u5FAE\u8C03\u8981\u6C42\u3002",studioWorkingInline:"\u6B63\u5728\u8BBE\u8BA1\u4E0E\u6784\u5EFA\u2026",sessionApprovalBadge:"\u9700\u8981\u4F60\u7684\u5BA1\u6279",sessionApprovalFallbackReason:"\u6784\u5EFA\u52A9\u624B\u8BF7\u6C42\u6267\u884C\u8BE5\u64CD\u4F5C\uFF0C\u786E\u8BA4\u540E\u5C06\u7EE7\u7EED\u63A8\u8FDB\u3002",sessionApprovalAllowOnce:"\u5141\u8BB8\u672C\u6B21",sessionApprovalReject:"\u62D2\u7EDD",sessionApprovalResolving:"\u63D0\u4EA4\u4E2D\u2026",sessionApprovalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",sessionApprovalRemoteNotice:"\u5F53\u524D\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85\u5BA1\u6279\uFF0C\u8BF7\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u786E\u8BA4",sessionApprovalGoApprove:"\u524D\u5F80\u5BA1\u6279 \u2192",activityThinking:"\u6B63\u5728\u601D\u8003\u5E76\u89C4\u5212\u4E0B\u4E00\u6B65\u2026",activityWriteFile:"\u6B63\u5728\u7F16\u5199 {detail}",activityWriteFallback:"\u6B63\u5728\u7F16\u5199\u5E94\u7528\u4EE3\u7801\u2026",activityReadFile:"\u6B63\u5728\u67E5\u9605 {detail}",activityReadFallback:"\u6B63\u5728\u67E5\u9605\u9879\u76EE\u6587\u4EF6\u2026",activityRunBash:"\u6B63\u5728\u6267\u884C\u547D\u4EE4 {detail}",activityRunBashFallback:"\u6B63\u5728\u6267\u884C\u7EC8\u7AEF\u547D\u4EE4\u2026",activityWebSearch:"\u6B63\u5728\u68C0\u7D22\u8D44\u6599\u2026",activityWebSearchDetail:"\u6B63\u5728\u68C0\u7D22 {detail}",activityRunCode:"\u6B63\u5728\u6267\u884C\u6784\u5EFA\u811A\u672C\u2026",activityRunCodeDetail:"\u6B63\u5728\u6267\u884C {detail}",activitySubagent:"\u6B63\u5728\u534F\u8C03\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsRunning:"\u6B63\u5728\u5E76\u884C\u8FD0\u884C {count} \u4E2A\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsPill:"{count} \u4E2A\u5B50\u4EFB\u52A1\u5E76\u884C",activityToolGeneric:"\u6B63\u5728\u4F7F\u7528 {tool}\u2026",activityToolGenericDetail:"\u6B63\u5728\u4F7F\u7528 {tool} \xB7 {detail}",activityRecentLabel:"\u6700\u8FD1\uFF1A{action}",studioSteerPlaceholder:"\u7EE7\u7EED\u8865\u5145\u8981\u6C42\u6216\u5FAE\u8C03\u754C\u9762\u2026",studioSteerSend:"\u53D1\u9001",studioSteerSending:"\u53D1\u9001\u4E2D\u2026",studioSteerSent:"\u5DF2\u53D1\u9001\u7ED9\u6784\u5EFA\u52A9\u624B\u3002",studioSteerError:"\u53D1\u9001\u5931\u8D25\uFF1A{error}",studioStopRun:"\u505C\u6B62",studioStopping:"\u505C\u6B62\u4E2D\u2026",studioCompletionTitle:"\u5E94\u7528\u5DF2\u5C31\u7EEA",studioCompletionDesc:"\u5DF2\u5B89\u88C5\u5230\u300C\u5E94\u7528\u7A0B\u5E8F\u300D \xB7 \u5DF2\u7B7E\u540D",studioLaunchNow:"\u7ACB\u5373\u6253\u5F00",studioViewDetail:"\u5E94\u7528\u8BE6\u60C5",studioOpenFullChat:"\u5B8C\u6574\u4F1A\u8BDD",studioLatestReplyLabel:"\u6700\u65B0\u8FDB\u5C55",skipSelfVerifyLabel:"\u8BA9 Agent \u81EA\u52A8\u6821\u9A8C APP \u529F\u80FD",skipSelfVerifyHint:"\u9ED8\u8BA4\u5173\u95ED\u4EE5\u52A0\u5FEB\u4EA4\u4ED8\u901F\u5EA6\uFF1B\u5F00\u542F\u540E\u6784\u5EFA\u5B8C\u6210\u5C06\u7531 Agent \u81EA\u52A8\u622A\u56FE\u5E76\u6821\u9A8C\u6838\u5FC3\u529F\u80FD",modelDefault:"\u9ED8\u8BA4\u6A21\u578B",modelLoading:"\u52A0\u8F7D\u6A21\u578B\u2026",modelLabel:"\u6A21\u578B",modelEffortLabel:"\u63A8\u7406\u5F3A\u5EA6",modelEffortDefault:"\u9ED8\u8BA4",modelMenuAria:"\u9009\u62E9\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6",modelSearchPlaceholder:"\u641C\u7D22\u6A21\u578B\u6216\u63D0\u4F9B\u5546\u2026",modelEmpty:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",retryAction:"\u91CD\u8BD5",voiceHoldLabel:"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",voiceHoldOnlyLabel:"\u6309\u4F4F\u8BF4\u8BDD",voiceToggleOnlyLabel:"\u70B9\u51FB\u8BF4\u8BDD",voiceHybridHint:"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3",voiceStartingLabel:"\u51C6\u5907\u4E2D\u2026",voiceReleaseLabel:"\u677E\u5F00\u5B8C\u6210",voiceTapStopLabel:"\u70B9\u51FB\u5B8C\u6210",voiceCancelLabel:"\u53D6\u6D88\u5F55\u97F3",voiceTranscribing:"\u8BC6\u522B\u4E2D\u2026",voiceUnavailable:"\u8BED\u97F3\u4E0D\u53EF\u7528",voicePermissionDenied:"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",voiceTooShort:"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED",voiceEmptyResult:"\u672A\u8BC6\u522B\u5230\u8BED\u97F3",voiceError:"\u8BC6\u522B\u5931\u8D25\uFF1A{error}",voiceErrorShort:"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",timelineTitle:"\u6784\u5EFA\u8FDB\u5EA6",timelinePreparingTitle:"\u6B63\u5728\u6784\u601D\u65B9\u6848\u5E76\u7ED8\u5236\u754C\u9762\u8349\u56FE\u2026",timelinePreparingDesc:"\u7A0D\u540E\u5C06\u5C55\u793A\u53EF\u4EA4\u4E92\u8349\u56FE\u4F9B\u4F60\u786E\u8BA4\u3002\u968F\u65F6\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u67E5\u770B\u5B8C\u6574\u4F1A\u8BDD\u300D\u67E5\u770B\u8BE6\u7EC6\u8FC7\u7A0B\u3002",timelineIdleEmptyTitle:"\u7B49\u5F85\u4E0B\u4E00\u6B65\u6307\u793A",timelineIdleEmptyDesc:"\u53EF\u5728\u4E0B\u65B9\u8F93\u5165\u6216\u6309\u4F4F\u8BF4\u8BDD\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\uFF0C\u6216\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u3002",timelineProgressSteps:"\u5DF2\u5B8C\u6210 {done} / {total} \u9879",timelineParallelTag:"\u5E76\u884C",timelineParallelBranch:"\u5206\u652F {index}",timelineStatusPending:"\u5F85\u5F00\u59CB",timelineStatusActive:"\u8FDB\u884C\u4E2D",timelineStatusPaused:"\u5DF2\u6682\u505C",timelineStatusBlocked:"\u53D7\u963B",timelineStatusDone:"\u5DF2\u5B8C\u6210",timelineStatusRetired:"\u5DF2\u8DF3\u8FC7",timelineExpand:"\u5C55\u5F00",timelineCollapse:"\u6536\u8D77",timelineRemainingMin:"\u9884\u8BA1\u5269\u4F59 {min} \u5206\u949F",askBadge:"\u754C\u9762\u8349\u56FE\u786E\u8BA4",askVisualBadge:"\u53EF\u4EA4\u4E92\u9884\u89C8",askMultiSelectHint:"\u53EF\u591A\u9009",askSingleSelectHint:"\u5355\u9009\u4E00\u9879",askZoomIn:"\u5168\u5C4F\u9884\u89C8",askOpenFullscreen:"\u5168\u5C4F\u9884\u89C8\u4E0E\u9009\u62E9",askOptionsHeading:"\u9009\u62E9\u65B9\u6848",askSingleView:"\u5355\u56FE\u5168\u5C4F",askZoomTitle:"\u539F\u578B\u5168\u5C4F\u9884\u89C8",askCompareAll:"\u5E76\u6392\u5BF9\u6BD4",askCompareTitle:"\u65B9\u6848\u5E76\u6392\u5BF9\u6BD4",askCompareFit:"\u9002\u914D\u89C6\u56FE",askCompareActual:"\u539F\u59CB\u6BD4\u4F8B 1:1",askSelectThisOption:"\u9009\u62E9\u6B64\u65B9\u6848",askSelectedOption:"\u5DF2\u9009\u62E9",askLoadingVisual:"\u6B63\u5728\u52A0\u8F7D\u8349\u56FE\u9884\u89C8\u2026",askVisualLoadError:"\u8349\u56FE\u52A0\u8F7D\u5931\u8D25\uFF1A{error}",askCustomPlaceholder:"\u8865\u5145\u4FEE\u6539\u610F\u89C1\u6216\u504F\u597D\uFF08\u53EF\u9009\uFF09\u2026",askSubmit:"\u786E\u8BA4\u5E76\u7EE7\u7EED",askSubmitting:"\u63D0\u4EA4\u4E2D\u2026",askSubmitError:"\u63D0\u4EA4\u786E\u8BA4\u5931\u8D25\uFF1A{error}",askStepProgress:"\u7B2C {current} / {total} \u9898",askPrev:"\u4E0A\u4E00\u9879",askNext:"\u4E0B\u4E00\u9879",askSelectRequired:"\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u65B9\u6848\u6216\u586B\u5199\u8865\u5145\u610F\u89C1\u3002",askNeedConfirm:"\u9700\u8981\u4F60\u786E\u8BA4",askLetAiDecide:"\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\uFF0C\u4E0D\u518D\u8BE2\u95EE",askLetAiDecidePayload:"\u8BF7\u7531\u4F60\u81EA\u4E3B\u51B3\u5B9A\u5269\u4F59\u7EC6\u8282\uFF0C\u4E0D\u8981\u518D\u7EE7\u7EED\u8BE2\u95EE\uFF0C\u76F4\u63A5\u6309\u6700\u4F73\u65B9\u6848\u5B9E\u73B0\u5E76\u6253\u5305\u4EA4\u4ED8\u3002",detailCapabilitiesSection:"\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3 (Schema)",detailCapabilitiesDesc:"\u5176\u4ED6 DSH \u63D2\u4EF6\u6216 Agent \u53EF\u901A\u8FC7 Typert \u53D1\u73B0\u5E76\u8C03\u7528\u8BE5\u5E94\u7528\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3\u3002",detailCapabilitiesEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u5728 app.json \u4E2D\u58F0\u660E\u5BF9\u5916\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3\u3002",detailCapabilityMode_headless:"\u65E0\u5934\u540E\u53F0 (headless)",detailCapabilityMode_uiRpc:"\u754C\u9762 RPC (ui-rpc)",detailCapabilityReadOnly:"\u53EA\u8BFB",detailCapabilityMutating:"\u64CD\u4F5C",detailCapabilitySchemaInput:"\u8F93\u5165 Schema",detailCapabilitySchemaOutput:"\u8F93\u51FA Schema",detailCapabilityWakeMode:"\u5524\u9192\uFF1A{mode}",detailProDetailsShow:"\u4E13\u4E1A\u8BE6\u60C5",detailProDetailsHide:"\u6536\u8D77\u4E13\u4E1A\u8BE6\u60C5",detailInteropSection:"\u4E92\u901A\u4E0E\u6743\u9650",detailCrossAppSectionTitle:"\u8DE8\u5E94\u7528\u4E0E DSH \u6743\u9650",detailInteropProvidedTitle:"\u5BF9\u5916\u63D0\u4F9B\u7684\u529F\u80FD",detailInteropProvidedDesc:"\u63A7\u5236\u54EA\u4E9B\u5E94\u7528\u3001\u5BF9\u8BDD\u6216\u63D2\u4EF6\u53EF\u4EE5\u4F7F\u7528\u6B64\u5E94\u7528\u63D0\u4F9B\u7684\u529F\u80FD\u3002",detailInteropShowSchema:"\u67E5\u770B\u63A5\u53E3\u5B9A\u4E49",detailInteropHideSchema:"\u6536\u8D77\u63A5\u53E3\u5B9A\u4E49",detailCapModeHeadless:"\u540E\u53F0\u9759\u9ED8",detailCapModeHeadlessTooltip:"\u540E\u53F0\u9759\u9ED8\u6267\u884C\uFF0C\u65E0\u9700\u8DF3\u8F6C\u754C\u9762",detailCapModeUiRpc:"\u524D\u53F0\u5524\u8D77",detailCapModeUiRpcTooltip:"\u524D\u53F0\u663E\u793A\u6267\u884C\uFF0C\u672A\u6253\u5F00\u65F6\u4F1A\u81EA\u52A8\u5524\u9192\u5E76\u8DF3\u8F6C\u754C\u9762",detailCapAudienceApps:"\u5E94\u7528",detailCapAudienceDsh:"DSH",detailCapAudiencePlugins:"\u63D2\u4EF6",detailCapAudienceNone:"\u672A\u5F00\u653E",detailInteropAllowOtherApps:"\u5141\u8BB8\u5176\u4ED6\u5E94\u7528\u8C03\u7528",detailInteropAllowDsh:"\u5141\u8BB8 DSH \u5BF9\u8BDD\u8C03\u7528",detailInteropAllowDshHint:"\u5F00\u542F\u540E\u53EF\u5728 DSH \u4E3B\u5BF9\u8BDD\u4E2D\u76F4\u63A5\u8BA9 AI \u8C03\u7528\u6B64\u529F\u80FD",detailInteropAllowPlugins:"\u5141\u8BB8\u5176\u4ED6\u63D2\u4EF6\u8C03\u7528",detailInteropDshToolLabel:"DSH \u5DE5\u5177\u540D\uFF1A{name}",detailInteropOutboundTitle:"\u6B64\u5E94\u7528\u53EF\u4EE5\u8C03\u7528\u4EC0\u4E48",detailInteropCallOtherAppsTitle:"\u8C03\u7528\u5176\u4ED6\u5E94\u7528\u7684\u529F\u80FD",detailInteropCallOtherAppsDesc:"\u5141\u8BB8\u6B64\u5E94\u7528\u8C03\u7528\u4F60\u5B89\u88C5\u7684\u5176\u4ED6\u5E94\u7528\u6240\u63D0\u4F9B\u7684\u529F\u80FD\u3002",detailInteropScopeAll:"\u5168\u90E8\u5E94\u7528",detailInteropScopeSelected:"\u4EC5\u9650\u6307\u5B9A",detailInteropTargetsEmpty:"\u76EE\u524D\u8FD8\u6CA1\u6709\u5176\u4ED6\u5E94\u7528\u5BF9\u5916\u63D0\u4F9B\u529F\u80FD\u3002",detailInteropTargetCount:"{selected}/{total} \u9879",detailInteropTargetDisabledNote:"\u5BF9\u65B9\u672A\u5F00\u653E\u5176\u4ED6\u5E94\u7528\u8C03\u7528",detailInteropDshDelegationTitle:"\u4EA4\u7ED9 DSH \u505A\u6DF1\u5EA6\u7814\u7A76",detailInteropDshDelegationDesc:"\u5141\u8BB8\u6B64\u5E94\u7528\u5728\u6307\u5B9A\u6587\u4EF6\u5939\u5F00\u542F\u65B0\u7684 DSH \u4E3B\u5BF9\u8BDD\uFF0C\u7528\u4E8E\u8BBA\u6587\u590D\u73B0\u3001\u4EE3\u7801\u5B9E\u9A8C\u7B49\u6DF1\u5EA6\u4EFB\u52A1\uFF0C\u5E76\u663E\u793A\u8DF3\u8F6C\u5361\u7247\u3002",detailInteropSaved:"\u4E92\u901A\u6743\u9650\u5DF2\u66F4\u65B0\u3002",detailInteropSaveError:"\u66F4\u65B0\u4E92\u901A\u6743\u9650\u5931\u8D25\uFF1A{error}",detailProSectionTitle:"\u5F00\u53D1\u8005\u4E0E\u6280\u672F\u4FE1\u606F",detailProMetaLabel:"\u5E94\u7528\u4FE1\u606F",detailProSystemCapsLabel:"\u7CFB\u7EDF\u5E95\u5C42\u80FD\u529B",detailProActionsLabel:"\u7EF4\u62A4\u4E0E\u76EE\u5F55",detailProSessionsLabel:"\u4F1A\u8BDD\u4E0E\u6784\u5EFA\u8BB0\u5F55",settingsCreationModeTitle:"\u521B\u4F5C\u65B9\u5F0F",settingsCreationModeHint:"\u51B3\u5B9A\u65B0\u5EFA\u6216\u4FEE\u6539\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u786E\u8BA4\u6280\u672F\u7EC6\u8282\u3002",settingsAssistantSection:"\u8BED\u97F3\u4E0E\u684C\u9762\u52A9\u624B",settingsAssistantVoiceTitle:"\u8BED\u97F3\u8F93\u5165\u4E0E\u6717\u8BFB",settingsAssistantHelperTitle:"\u684C\u9762\u8F85\u52A9\u670D\u52A1",settingsAssistantReady:"\u5C31\u7EEA",settingsAssistantNeedsAuth:"\u9700\u8981\u6388\u6743",settingsAssistantNotStarted:"\u672A\u542F\u52A8",settingsAssistantVoiceReadyDesc:"\u8BED\u97F3\u542C\u5199\u4E0E\u6717\u8BFB\u5747\u5DF2\u53EF\u7528\u3002",settingsAssistantVoiceNeedsSyncDesc:"\u6B63\u5728\u4F7F\u7528\u9ED8\u8BA4\u914D\u7F6E\u6216\u5C1A\u672A\u5C31\u7EEA\uFF0C\u53EF\u4E00\u952E\u540C\u6B65\u3002",settingsAssistantHelperReadyDesc:"\u5168\u5C40\u5FEB\u6377\u952E\u3001\u60AC\u6D6E\u7A97\u4E0E\u9EA6\u514B\u98CE\u6743\u9650\u5DF2\u5C31\u7EEA\u3002",settingsAssistantHelperAuthDesc:"\u8BF7\u5728\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u9EA6\u514B\u98CE\u6216\u8F85\u52A9\u529F\u80FD\u6743\u9650\u3002",settingsAssistantHelperStoppedDesc:"\u542F\u52A8\u684C\u9762\u8F85\u52A9\u670D\u52A1\u4EE5\u542F\u7528\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\u3002",settingsAdvancedToggleShow:"\u9AD8\u7EA7\u4E0E\u5F00\u53D1\u8005\u9009\u9879",settingsAdvancedToggleHide:"\u6536\u8D77\u9AD8\u7EA7\u4E0E\u5F00\u53D1\u8005\u9009\u9879",settingsAdvancedHint:"\u6A21\u578B\u914D\u7F6E\u3001\u5E76\u53D1\u961F\u5217\u3001\u63D2\u4EF6\u4F5C\u7528\u57DF\u3001CUA \u6743\u9650\u7B56\u7565\u4E0E\u672C\u5730\u6280\u672F\u8BCA\u65AD\u3002",settingsTechDiagnosticsTitle:"\u6280\u672F\u8BCA\u65AD\u4E0E\u672C\u5730\u76EE\u5F55",rowConfigSummary:"\u7BA1\u7406\u534F\u4F5C\u6A21\u5F0F\u3001\u589E\u5F3A\u63D2\u4EF6\u8303\u56F4\u4E0E\u684C\u9762\u5E94\u7528\u80FD\u529B",rowConfigOpenSettings:"\u6253\u5F00 APP \u4E2D\u5FC3\u8BBE\u7F6E \u2192",rowConfigModeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",rowConfigScopesLabel:"\u589E\u5F3A\u63D2\u4EF6\u4F5C\u7528\u8303\u56F4"};function Dn(e,t,n){let a=e(t,n);return n?a.replace(/\{(\w+)\}/g,(i,r)=>n[r]!==void 0?String(n[r]):`{${r}}`):a}var he=ge(lt(),1);var gt=ge(Pe(),1);function Qs({size:e=16,className:t}){return(0,gt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,gt.jsx)("path",{d:"M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})})}function X1({size:e=14,className:t}){return(0,gt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,gt.jsx)("rect",{x:4,y:4,width:8,height:8,rx:1.5,fill:"currentColor"})})}function Z1({size:e=15,className:t}){return(0,gt.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,gt.jsx)("rect",{x:5.75,y:2.25,width:4.5,height:7.5,rx:2.25,stroke:"currentColor",strokeWidth:1.4}),(0,gt.jsx)("path",{d:"M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2M5.75 14h4.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round"})]})}function K1({size:e=13,className:t}){return(0,gt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,gt.jsx)("path",{d:"M6.5 3.5H4a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 4 13.5h7a1.5 1.5 0 0 0 1.5-1.5V9.5M9.5 2.5h4v4M13.25 2.75L7.5 8.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function Kn({size:e=12,className:t}){return(0,gt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,gt.jsx)("path",{d:"M3.5 8.5l3 3 6-6.5",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})})}function Tp({size:e=12,className:t}){return(0,gt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,gt.jsx)("path",{d:"M6 3.75L10.25 8 6 12.25",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})})}function qo({size:e=13,className:t}){return(0,gt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,gt.jsx)("path",{d:"M9.5 2.75h3.75V6.5M13 3L9 7M6.5 13.25H2.75V9.5M3 13l4-4",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function Tr({size:e=14,className:t}){let n=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,gt.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dsh-app-center-spinner ${t}`:"dsh-app-center-spinner","aria-hidden":"true",focusable:"false",children:n.map((a,i)=>(0,gt.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${a} 8 8)`},a))})}var se=ge(Pe(),1);function Uw({children:e}){return he.default.createElement(he.default.Fragment,null,e)}function Fw(){return!1}function jw(){return Uw}var J1={default:null,routableProviders:[],groups:[],failures:[]};async function $1(e,t){return t?t():e?e.fetchCatalog():J1}async function e0(e,t){if(t.selectModelOverride){await t.selectModelOverride(e);return}!t.sessionId||!t.modelBridge||await t.modelBridge.applySessionModel(t.sessionId,e)}function Iw(e){let t=e,n=new Set,a=()=>{for(let i of n)i()};return{getSnapshot:()=>t,subscribe:i=>(n.add(i),()=>{n.delete(i)}),set:i=>{t=i,a()},patch:i=>{t={...t,...i},a()}}}function W1(e,t){return e===t?!0:!e||!t?!1:e.provider===t.provider&&e.model===t.model&&(e.reasoningEffort??void 0)===(t.reasoningEffort??void 0)}function Vw({modelBridge:e,entry:t,sessionId:n,value:a,disabled:i,autoSelectDefault:r=!0,onChange:o}){let l=(0,he.useRef)(o);l.current=o;let s=(0,he.useRef)(a);s.current=a;let d=(0,he.useSyncExternalStore)((0,he.useCallback)(g=>e.subscribeSessions(g),[e]),(0,he.useCallback)(()=>e.getSessionsSnapshot(),[e])),u=(0,he.useMemo)(()=>{if(!n||typeof t.inject!="function")return null;d?.byId?.[n];try{let g=t.inject(n);if(g&&typeof g.available=="boolean"&&g.directory&&typeof g.directory.getSnapshot=="function"&&typeof g.directory.subscribe=="function"&&typeof g.load=="function"&&typeof g.select=="function")return g}catch{}return null},[t,n,d]),c=(0,he.useMemo)(()=>Iw({current:a,routable:null,groups:[],failures:[],status:"idle",pending:null,error:null}),[e]);(0,he.useEffect)(()=>{if(u)return;let g=c.getSnapshot();if(a&&!W1(g.current,a)){let v=g.groups.length>0?g.groups.some(k=>k.id===a.provider&&k.models.some(N=>N.id===a.model)):g.routable;c.patch({current:a,routable:v})}},[u,a,c]);let p=(0,he.useCallback)(()=>{c.getSnapshot().status!=="loading"&&(c.patch({status:"loading",error:null}),$1(e).then(v=>{let k=s.current??c.getSnapshot().current??v.default,N=k?v.groups.some(A=>A.id===k.provider&&A.models.some(T=>T.id===k.model)):null;c.set({current:k,routable:N,groups:v.groups,failures:v.failures,status:"ready",pending:null,error:null}),r&&!s.current&&v.default&&l.current(v.default)}).catch(v=>{c.patch({status:"error",error:v instanceof Error?v.message:String(v)})}))},[e,c,r]);(0,he.useEffect)(()=>{if(u){u.load();return}return p(),e.subscribeRemote(()=>{c.getSnapshot().groups.length===0&&p()})},[e,u,p,c]),(0,he.useEffect)(()=>{if(!u)return;let g=()=>{let v=u.directory.getSnapshot()?.current;v&&!W1(v,s.current)&&l.current(v)};return g(),u.directory.subscribe(g)},[u]);let h=(0,he.useCallback)(async g=>{let k=c.getSnapshot().groups.find(A=>A.id===g.provider)?.models.find(A=>A.id===g.model),N={provider:g.provider,model:g.model,...g.reasoningEffort!==void 0?{reasoningEffort:g.reasoningEffort}:k?.reasoning?.defaultEffort!==void 0?{reasoningEffort:k.reasoning.defaultEffort}:{}};c.patch({status:"selecting",pending:N,error:null});try{return n&&await e0(N,{modelBridge:e,sessionId:n}),await l.current(N),c.patch({current:N,routable:!0,status:"ready",pending:null,error:null}),{ok:!0,value:void 0}}catch(A){let T=A instanceof Error?A.message:String(A);return c.patch({status:"error",pending:null,error:T}),{ok:!1,error:{code:"app-center/select-failed",message:T}}}},[e,n,c]),y=(0,he.useMemo)(()=>e.bindLocale(t.locale||"model"),[e,t.locale]),x=(0,he.useCallback)((g,v,k)=>{let A=e.getSlotEntries(g)[0];if(A&&typeof A.component=="function"){let j=A.component,F=A.locale?e.bindLocale(A.locale):y;return he.default.createElement(j,{...v,t:F})}return k&&"fallback"in k?k.fallback:v.model?.name??null},[e,y]),C=(0,he.useCallback)(g=>{try{let v=e.resolveLocaleText?.(g);if(typeof v=="string")return v}catch{}return typeof g=="string"?g:""},[e]),f=t.component,m=u??{available:!0,directory:c,load:p,select:h};return he.default.createElement(f,{locked:i,available:m.available,directory:m.directory,load:m.load,select:m.select,resolveText:C,t:y,renderSlot:x,useMobile:Fw,useDocumentPortal:jw})}var Mp=class extends he.default.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?this.props.fallback:this.props.children}};function qw({modelBridge:e,t,sessionId:n,value:a,disabled:i=!1,compact:r=!1,autoSelectDefault:o=!0,menuPlacement:l="up",onChange:s,loadCatalogOverride:d,selectModelOverride:u}){let[c,p]=(0,he.useState)(J1),[h,y]=(0,he.useState)(!1),[x,C]=(0,he.useState)(!1),[f,m]=(0,he.useState)(!1),[g,v]=(0,he.useState)("root"),[k,N]=(0,he.useState)(""),[A,T]=(0,he.useState)(null),j=(0,he.useRef)(null),F=(0,he.useRef)(null),X=(0,he.useCallback)(async()=>{y(!0),T(null);try{let w=await $1(e,d);p(w),o&&!a&&w.default&&s(w.default)}catch(w){T(w instanceof Error?w.message:String(w))}finally{y(!1)}},[e,d,a,s,o]);(0,he.useEffect)(()=>{X()},[e,d]),(0,he.useEffect)(()=>{if(!f)return;let w=Y=>{j.current&&!j.current.contains(Y.target)&&(m(!1),v("root"))},R=Y=>{Y.key==="Escape"&&(Y.preventDefault(),g!=="root"?v("root"):m(!1))};return document.addEventListener("mousedown",w),document.addEventListener("keydown",R),()=>{document.removeEventListener("mousedown",w),document.removeEventListener("keydown",R)}},[f,g]),(0,he.useEffect)(()=>{f&&g==="model"&&F.current?.focus()},[f,g]);let L=a??c.default,ae=(0,he.useMemo)(()=>c.groups.flatMap(w=>w.models.map(R=>({group:w,model:R}))),[c.groups]),B=(0,he.useMemo)(()=>{if(L)return ae.find(w=>w.group.id===L.provider&&w.model.id===L.model)},[ae,L]),P=B?.model.reasoning,J=L?.reasoningEffort??P?.defaultEffort,G=(0,he.useMemo)(()=>{if(!(!P||!J))return P.efforts.find(w=>w.id===J)?.name??J},[P,J]),Q=(0,he.useMemo)(()=>{let w=k.trim().toLowerCase();return w?c.groups.map(R=>({...R,models:R.models.filter(Y=>Y.name.toLowerCase().includes(w)||Y.id.toLowerCase().includes(w)||R.name.toLowerCase().includes(w))})).filter(R=>R.models.length>0):c.groups},[c.groups,k]),O=async w=>{T(null),C(!0);try{await e0(w,{modelBridge:e,sessionId:n,selectModelOverride:u}),await s(w),m(!1),v("root")}catch(R){T(R instanceof Error?R.message:String(R))}finally{C(!1)}},D=B?.model.name??L?.model??t(h?"modelLoading":"modelDefault"),_=ae.length>4;return(0,se.jsxs)("div",{ref:j,className:r?"dsh-app-center-model-wrap dsh-app-center-model-wrap-compact":"dsh-app-center-model-wrap",children:[(0,se.jsxs)("button",{type:"button",className:"dsh-app-center-model-trigger",disabled:i||x,"aria-haspopup":"menu","aria-expanded":f,title:G?`${D} \xB7 ${G}`:D,onClick:()=>{f?(m(!1),v("root")):(N(""),v(P?"root":"model"),m(!0),X())},children:[(0,se.jsx)("span",{className:"dsh-app-center-model-name",children:D}),G&&(0,se.jsx)("span",{className:"dsh-app-center-model-effort",children:G}),x?(0,se.jsx)(Tr,{size:11}):(0,se.jsx)("svg",{className:"dsh-app-center-model-chevron","data-open":f?"true":void 0,width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,se.jsx)("path",{d:"M4.5 6.25L8 9.75l3.5-3.5"})})]}),f&&(0,se.jsxs)("div",{className:"dsh-app-center-model-menu","data-placement":l,role:"menu","aria-label":t("modelMenuAria"),children:[g==="root"&&(0,se.jsxs)(se.Fragment,{children:[(0,se.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>v("model"),children:[(0,se.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelLabel")}),(0,se.jsx)("span",{className:"dsh-app-center-model-row-val",children:D}),(0,se.jsx)(Tp,{size:12})]}),P&&(0,se.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>v("effort"),children:[(0,se.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelEffortLabel")}),(0,se.jsx)("span",{className:"dsh-app-center-model-row-val",children:G??t("modelEffortDefault")}),(0,se.jsx)(Tp,{size:12})]})]}),g==="model"&&(0,se.jsxs)(se.Fragment,{children:[P&&(0,se.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,se.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>v("root"),children:["\u2039 ",t("modelLabel")]})}),_&&(0,se.jsx)("div",{className:"dsh-app-center-model-search-row",children:(0,se.jsx)("input",{ref:F,type:"text",className:"dsh-app-center-model-search",value:k,placeholder:t("modelSearchPlaceholder"),onChange:w=>N(w.target.value)})}),h&&c.groups.length===0&&(0,se.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelLoading")}),A&&(0,se.jsxs)("div",{className:"dsh-app-center-model-err",children:[(0,se.jsx)("span",{children:A}),(0,se.jsx)("button",{type:"button",className:"dsh-app-center-model-retry",onClick:()=>void X(),children:t("retryAction")})]}),(0,se.jsxs)("div",{className:"dsh-app-center-model-groups",children:[Q.map(w=>(0,se.jsxs)("div",{className:"dsh-app-center-model-group",children:[(0,se.jsx)("div",{className:"dsh-app-center-model-group-title",children:w.name}),w.models.map(R=>{let Y=L?.provider===w.id&&L?.model===R.id;return(0,se.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":Y,className:"dsh-app-center-model-opt","data-selected":Y?"true":void 0,disabled:x,onClick:()=>{let ce=Y?L?.reasoningEffort??R.reasoning?.defaultEffort:R.reasoning?.defaultEffort;O({provider:w.id,model:R.id,...ce?{reasoningEffort:ce}:{}})},children:[(0,se.jsx)("span",{className:"dsh-app-center-model-opt-name",title:R.name,children:R.name}),Y&&(0,se.jsx)("span",{className:"dsh-app-center-model-check",children:(0,se.jsx)(Kn,{size:13})})]},`${w.id}/${R.id}`)})]},w.id)),!h&&Q.length===0&&(0,se.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelEmpty")})]})]}),g==="effort"&&P&&L&&(0,se.jsxs)(se.Fragment,{children:[(0,se.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,se.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>v("root"),children:["\u2039 ",t("modelEffortLabel")]})}),(0,se.jsx)("div",{className:"dsh-app-center-model-groups",children:P.efforts.map(w=>{let R=J===w.id;return(0,se.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":R,className:"dsh-app-center-model-opt","data-selected":R?"true":void 0,disabled:x,onClick:()=>{O({provider:L.provider,model:L.model,reasoningEffort:w.id})},children:[(0,se.jsx)("span",{className:"dsh-app-center-model-opt-name",children:w.name}),R&&(0,se.jsx)("span",{className:"dsh-app-center-model-check",children:(0,se.jsx)(Kn,{size:13})})]},w.id)})})]})]})]})}function t0(e){let{modelBridge:t,sessionId:n,value:a,disabled:i=!1,autoSelectDefault:r=!0,onChange:o,loadCatalogOverride:l,selectModelOverride:s}=e,d=(0,he.useMemo)(()=>!t||l||s?null:t.getNativeModelSlotEntry(),[t,l,s]),u=(0,se.jsx)(qw,{...e});return t&&d?(0,se.jsx)(Mp,{fallback:u,children:(0,se.jsx)(Vw,{modelBridge:t,entry:d,sessionId:n,value:a,disabled:i,autoSelectDefault:r,onChange:o})}):u}var Yt=ge(lt(),1);var Dp=ge(Pe(),1),n0=()=>()=>{},Pw=()=>{};function Gw(e,t,n){let a=(0,Yt.useSyncExternalStore)((0,Yt.useCallback)(d=>e?e.subscribeSessions(d):n0(),[e]),(0,Yt.useCallback)(()=>e?e.getSessionsSnapshot():void 0,[e])),i=(0,Yt.useMemo)(()=>{try{return e?.getTimelineFace(t)}catch{return}},[e,t,a]),r=(0,Yt.useSyncExternalStore)((0,Yt.useCallback)(d=>i?i.subscribe(d):n0(),[i]),(0,Yt.useCallback)(()=>i?i.getSnapshot():Pw(),[i])),o=a?.projectionsBySession?.[t]?.values?.timeline,l=a?.byId?.[t]?.running;return{raw:r??o??n,liveRunning:l}}function zp({sessionBridge:e,t,sessionId:n,running:a,fallbackTimeline:i,suppressEmptyWorkingPill:r=!1,collapsible:o=!1,defaultCollapsed:l=!1,autoCollapseOnComplete:s=!1,className:d}){let{raw:u,liveRunning:c}=Gw(e,n,i),p=c??a,h=(0,Yt.useMemo)(()=>t("cancel")==="Cancel"?"en":"zh",[t]),y=(0,Yt.useMemo)(()=>Ep(u),[u]),x=(0,Yt.useMemo)(()=>{if(!y||y.trees.length===0)return null;if(y.activeTreeId){let f=y.trees.find(m=>m.id===y.activeTreeId);if(f)return f}return y.trees[y.trees.length-1]??null},[y]);return!(0,Yt.useMemo)(()=>!!(x&&x.tasks.some(f=>f.status!=="retired")),[x])&&!p?r?null:(0,Dp.jsx)("p",{className:"dsh-app-center-idle-note",children:t("timelineIdleEmptyDesc")}):(0,Dp.jsx)(Gs,{timeline:y??u,running:p,title:x?.title?void 0:t("timelineTitle"),locale:h,collapsible:o,defaultCollapsed:l,autoCollapseOnComplete:s,suppressEmptyWorkingPill:r,className:d})}var Ne=ge(lt(),1);function Yw(e,t,n=16e3){if(e.length===0||t<=0)return new Float32Array(0);if(t===n)return e;let a=t/n,i=Math.max(1,Math.round(e.length/a)),r=new Float32Array(i);for(let o=0;o<i;o+=1){let l=o*a,s=Math.floor(l),d=Math.min(s+1,e.length-1),u=l-s;r[o]=e[s]*(1-u)+e[d]*u}return r}function Qw(e,t=16e3){let r=e.length*2,o=new ArrayBuffer(44+r),l=new DataView(o),s=(u,c)=>{for(let p=0;p<c.length;p+=1)l.setUint8(u+p,c.charCodeAt(p))};s(0,"RIFF"),l.setUint32(4,36+r,!0),s(8,"WAVE"),s(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,t,!0),l.setUint32(28,t*1*2,!0),l.setUint16(32,1*2,!0),l.setUint16(34,16,!0),s(36,"data"),l.setUint32(40,r,!0);let d=44;for(let u=0;u<e.length;u+=1){let c=Math.max(-1,Math.min(1,e[u])),p=c<0?Math.round(c*32768):Math.round(c*32767);l.setInt16(d,p,!0),d+=2}return new Uint8Array(o)}function Xw(e){let n=[];for(let a=0;a<e.length;a+=32768){let i=e.subarray(a,Math.min(a+32768,e.length)),r="";for(let o=0;o<i.length;o+=1)r+=String.fromCharCode(i[o]);n.push(r)}return btoa(n.join(""))}function Zw(e){let t=0;for(let i of e)t+=i.length;let n=new Float32Array(t),a=0;for(let i of e)n.set(i,a),a+=i.length;return n}async function Bp(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),n=window.AudioContext||window.webkitAudioContext;if(!n){for(let u of t.getTracks())u.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let a=new n;if(a.state==="suspended")try{await a.resume()}catch{}let i=a.createMediaStreamSource(t),r=a.createScriptProcessor(4096,1,1),o=a.createGain();o.gain.value=0;let l=[],s=!0;r.onaudioprocess=u=>{if(!s)return;let c=u.inputBuffer.getChannelData(0),p=new Float32Array(c.length);if(p.set(c),l.push(p),e){let h=0;for(let x=0;x<c.length;x+=1)h+=c[x]*c[x];let y=Math.sqrt(h/Math.max(1,c.length));e(Math.min(1,y*5))}},i.connect(r),r.connect(o),o.connect(a.destination);let d=()=>{s=!1;try{r.disconnect()}catch{}try{i.disconnect()}catch{}try{o.disconnect()}catch{}for(let u of t.getTracks())try{u.stop()}catch{}try{a.close()}catch{}};return{cancel:()=>{d()},stop:async()=>{let u=a.sampleRate||48e3;d();let c=Zw(l),p=Yw(c,u,16e3),h=p.length/16e3;if(h<.25)throw new Error("RECORDING_TOO_SHORT");let y=Qw(p,16e3);return{audioBase64:Xw(y),durationSeconds:h,byteLength:y.byteLength}}}}var _e=ge(Pe(),1);function a0(){if(typeof globalThis>"u")return null;let e=globalThis.DSHApp;return e?.stt&&typeof e.stt.recordStart=="function"&&typeof e.stt.recordStop=="function"?e.stt:null}var i0=320,Kw=2800;function Po({speechBridge:e,t,speechAvailable:n,disabled:a=!1,compact:i=!1,mode:r="hybrid",transcribeAudioOverride:o,onTranscript:l}){let[s,d]=(0,Ne.useState)("idle"),[u,c]=(0,Ne.useState)("hold"),[p,h]=(0,Ne.useState)(0),[y,x]=(0,Ne.useState)(0),[C,f]=(0,Ne.useState)(null),[m,g]=(0,Ne.useState)(0),v=(0,Ne.useRef)(null),k=(0,Ne.useRef)("idle"),N=(0,Ne.useRef)("hold"),A=(0,Ne.useRef)(0),T=(0,Ne.useRef)("none"),j=(0,Ne.useRef)(null),F=(0,Ne.useRef)(null),X=(0,Ne.useRef)(0);k.current=s,N.current=u,(0,Ne.useEffect)(()=>{if(e)return e.subscribeRemote(()=>g(q=>q+1))},[e]);let L=!!a0(),ae=n&&(!!o||(e?e.hasSpeechRemote():!1))||L,B=(0,Ne.useCallback)(()=>{j.current!==null&&(window.clearInterval(j.current),j.current=null)},[]),P=(0,Ne.useCallback)(()=>{F.current!==null&&(window.clearTimeout(F.current),F.current=null)},[]),J=(0,Ne.useCallback)((q,re)=>{P(),f({short:q,detail:re||q}),d("error"),F.current=window.setTimeout(()=>{f(null),d(te=>te==="error"?"idle":te)},Kw)},[P]),G=(0,Ne.useCallback)(q=>{q&&(q.kind==="browser"?q.session.cancel():(q.pollTimer!==null&&window.clearInterval(q.pollTimer),q.api.recordCancel?.().catch(()=>{})))},[]);(0,Ne.useEffect)(()=>()=>{B(),P(),G(v.current),v.current=null},[G,B,P]);let Q=(0,Ne.useCallback)(async()=>{B();let q=v.current;if(v.current=null,!q){d("idle"),x(0),h(0);return}d("transcribing"),h(0);try{let re="";if(q.kind==="helper"){q.pollTimer!==null&&window.clearInterval(q.pollTimer);let te=await q.api.recordStop({transcribe:!0});typeof te?.text=="string"&&te.text.trim()?re=te.text.trim():typeof te?.wavBase64=="string"&&te.wavBase64&&(re=o?await o(te.wavBase64):e?await e.transcribeAudio(te.wavBase64):"")}else{let te=await q.session.stop();re=o?await o(te.audioBase64):e?await e.transcribeAudio(te.audioBase64):""}re?(f(null),d("idle"),l(re)):J(t("voiceEmptyResult"))}catch(re){let te=re instanceof Error?re.message:String(re);te==="RECORDING_TOO_SHORT"?J(t("voiceTooShort")):te==="SPEECH_UNAVAILABLE"?J(t("voiceUnavailable")):J(t("voiceErrorShort"),Dn(t,"voiceError",{error:te}))}finally{x(0)}},[B,e,l,J,t,o]),O=(0,Ne.useCallback)(()=>{B(),P(),k.current==="starting"&&(T.current="cancel"),G(v.current),v.current=null,f(null),d("idle"),h(0),x(0)},[G,P,B]),D=(0,Ne.useCallback)(async q=>{if(!(a||!ae)&&!(k.current!=="idle"&&k.current!=="error")){P(),f(null),h(0),x(0),c(q),N.current=q,T.current="none",A.current=Date.now(),d("starting");try{let re,te=a0();if(te)try{await te.recordStart();let V=typeof te.recordLevel=="function"?window.setInterval(()=>{te.recordLevel?.().then(S=>{typeof S?.level=="number"&&h(S.level)}).catch(()=>{})},120):null;re={kind:"helper",api:te,pollTimer:V}}catch{re={kind:"browser",session:await Bp(S=>h(S))}}else re={kind:"browser",session:await Bp(S=>h(S))};let it=T.current;if(T.current="none",it==="cancel"){G(re),d("idle");return}if(v.current=re,X.current=Date.now(),it==="finish"){await Q();return}it==="lock"&&(c("locked"),N.current="locked"),d("recording"),B(),j.current=window.setInterval(()=>{x((Date.now()-X.current)/1e3)},100)}catch(re){T.current="none";let te=re instanceof Error?re.message:String(re);/Permission|NotAllowed|denied/i.test(te)?J(t("voicePermissionDenied"),te):J(t("voiceErrorShort"),Dn(t,"voiceError",{error:te}))}}},[G,ae,P,B,a,Q,J,t]);(0,Ne.useEffect)(()=>{if(s!=="recording"||u!=="locked")return;let q=re=>{re.key==="Escape"&&(re.preventDefault(),O())};return window.addEventListener("keydown",q),()=>window.removeEventListener("keydown",q)},[s,u,O]);let _=(0,Ne.useCallback)(q=>{if(!(q.button!==0&&q.pointerType==="mouse")&&(q.preventDefault(),!(a||!ae||k.current==="transcribing"))){if(k.current==="recording"&&N.current==="locked"){Q();return}if(k.current==="starting"&&N.current==="locked"){O();return}if(r==="toggle"){D("locked");return}try{q.currentTarget.setPointerCapture(q.pointerId)}catch{}D("hold")}},[D,O,ae,a,Q,r]),w=(0,Ne.useCallback)(q=>{try{q.currentTarget.hasPointerCapture(q.pointerId)&&q.currentTarget.releasePointerCapture(q.pointerId)}catch{}if(r==="toggle"||N.current==="locked")return;let re=Date.now()-A.current;if(k.current==="starting"){r==="hybrid"&&re<i0?(T.current="lock",c("locked"),N.current="locked"):T.current="cancel";return}k.current==="recording"&&(r==="hybrid"&&re<i0?(c("locked"),N.current="locked"):Q())},[Q,r]),R=(0,Ne.useCallback)(q=>{if(q.key==="Escape"&&(k.current==="recording"||k.current==="starting")){q.preventDefault(),O();return}(q.key===" "||q.key==="Enter")&&!q.repeat&&(q.preventDefault(),k.current==="recording"?Q():(k.current==="idle"||k.current==="error")&&D(r==="hold"?"hold":"locked"))},[D,O,Q,r]),Y=(0,Ne.useCallback)(q=>{r==="hold"&&(q.key===" "||q.key==="Enter")&&(q.preventDefault(),k.current==="recording"&&Q())},[Q,r]),ce=t(r==="hold"?"voiceHoldOnlyLabel":r==="toggle"?"voiceToggleOnlyLabel":"voiceHoldLabel"),H=s==="recording"&&u==="locked",I=s==="recording"&&u==="hold",ie=ae?s==="recording"?H?"recording-locked":"recording":s:"unavailable",le=ae?s==="error"&&C?C.detail:H?t("voiceTapStopLabel"):I?t("voiceReleaseLabel"):r==="hybrid"?t("voiceHybridHint"):ce:t("voiceUnavailable");return(0,_e.jsxs)("span",{className:i?"dsh-app-center-voice-capsule dsh-app-center-voice-capsule-compact":"dsh-app-center-voice-capsule","data-state":ie,title:le,children:[(0,_e.jsx)("button",{type:"button",className:"dsh-app-center-voice-main",disabled:a||!ae||s==="transcribing","aria-label":le,"aria-pressed":s==="recording",onPointerDown:_,onPointerUp:w,onPointerCancel:()=>{N.current!=="locked"&&O()},onKeyDown:R,onKeyUp:Y,children:s==="starting"||s==="transcribing"?(0,_e.jsxs)(_e.Fragment,{children:[(0,_e.jsx)(Tr,{size:13}),(0,_e.jsx)("span",{className:"dsh-app-center-voice-text",children:t(s==="starting"?"voiceStartingLabel":"voiceTranscribing")})]}):s==="recording"?(0,_e.jsxs)(_e.Fragment,{children:[H?(0,_e.jsx)("span",{className:"dsh-app-center-voice-stop-dot","aria-hidden":"true",children:(0,_e.jsx)(X1,{size:9})}):(0,_e.jsx)("span",{className:"dsh-app-center-voice-rec-dot","aria-hidden":"true"}),(0,_e.jsx)("span",{className:"dsh-app-center-voice-bars","aria-hidden":"true",children:[.55,.95,.72,1,.6].map((q,re)=>{let te=Math.round(4+Math.min(1,p*q+.14)*10);return(0,_e.jsx)("span",{className:"dsh-app-center-voice-bar",style:{height:`${te}px`}},re)})}),(0,_e.jsxs)("span",{className:"dsh-app-center-voice-timer dsh-app-center-num",children:[y.toFixed(1),"s"]}),(0,_e.jsx)("span",{className:"dsh-app-center-voice-hint",children:t(H?"voiceTapStopLabel":"voiceReleaseLabel")})]}):s==="error"&&C?(0,_e.jsxs)(_e.Fragment,{children:[(0,_e.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,_e.jsx)("circle",{cx:"8",cy:"8",r:"6"}),(0,_e.jsx)("path",{d:"M8 5v3.5M8 11h.01"})]}),(0,_e.jsx)("span",{className:"dsh-app-center-voice-text",role:"alert",children:C.short})]}):(0,_e.jsxs)(_e.Fragment,{children:[(0,_e.jsx)(Z1,{size:14}),(0,_e.jsx)("span",{className:"dsh-app-center-voice-text",children:ae?ce:t("voiceUnavailable")})]})}),H&&(0,_e.jsx)("button",{type:"button",className:"dsh-app-center-voice-cancel","aria-label":t("voiceCancelLabel"),title:t("voiceCancelLabel"),onClick:q=>{q.stopPropagation(),O()},children:(0,_e.jsx)(Qs,{size:11})})]})}var zn=ge(Pe(),1);function Ww(e){return e?{phase:e.phase==="tool"||e.phase==="subagent"?e.phase:"thinking",toolName:e.toolName,detail:e.detail,activeSubagents:e.activeSubagents,recentActions:e.recentActions}:null}function o0(e,t,n){if(n&&e.length<n.minCount)return t?{messages:[...e,{id:n.id,role:"user",text:n.text}],nextOptimistic:n}:{messages:e.length>0?e:[{id:n.id,role:"user",text:n.text}],nextOptimistic:null};if(t&&e.length>0){let a=e.length-1,i=e[a];if(i.role==="assistant"&&!i.streaming){let r=e.slice();return r[a]={...i,streaming:!0},{messages:r,nextOptimistic:null}}}return{messages:e,nextOptimistic:null}}function l0({sessionBridge:e,modelBridge:t,speechBridge:n,t:a,sessionId:i,appName:r,initialPrompt:o,isRunning:l,isCompleted:s,elapsedSec:d,lastError:u,notice:c,messages:p,lastAssistantText:h,fallbackNarrative:y,liveActivity:x,fallbackTimeline:C,approvalNode:f,askNode:m,compactMode:g=!1,steerText:v,sendingSteer:k,stopping:N,speechAvailable:A=!1,transcribeAudioOverride:T,onSteerChange:j,onSendSteer:F,onStop:X,selectedModel:L,onModelChange:ae,loadCatalogOverride:B,selectModelOverride:P,launching:J=!1,onLaunchBuiltApp:G,onOpenAppDetail:Q}){let O=(0,r0.useMemo)(()=>a("cancel")==="Cancel"?"en":"zh",[a]),D=l&&!m&&!f,_=(h??"").trim(),w=ce=>{let H=v.trim();j(H?`${H} ${ce}`:ce)},R=e?(0,zn.jsx)(zp,{sessionBridge:e,t:a,sessionId:i,running:l,fallbackTimeline:C,suppressEmptyWorkingPill:D||!!_,collapsible:!0,defaultCollapsed:s&&!l,autoCollapseOnComplete:!0}):C!=null?(0,zn.jsx)(zp,{t:a,sessionId:i,running:l,fallbackTimeline:C,suppressEmptyWorkingPill:!0,collapsible:!0,defaultCollapsed:s&&!l,autoCollapseOnComplete:!0}):null,Y=(0,zn.jsxs)(zn.Fragment,{children:[(0,zn.jsx)(t0,{modelBridge:t,t:a,sessionId:i,value:L,compact:!0,disabled:k,onChange:ae,loadCatalogOverride:B,selectModelOverride:P}),(n||T)&&(0,zn.jsx)(Po,{speechBridge:n,t:a,speechAvailable:A,variant:"pill",compact:!0,disabled:k,transcribeAudioOverride:T,onTranscript:w})]});return(0,zn.jsx)("div",{className:g?"dsh-app-center-build-container dsh-app-center-build-container-compact":"dsh-app-center-build-container",children:(0,zn.jsx)(P1,{mode:"build",locale:O,compactMode:g,stepDisplayMode:"concise",collapsedReplyMode:"final-only",timelineAutoCollapse:!0,showHeader:!1,appName:r,initialPrompt:o,messages:p,lastAssistantText:h,fallbackNarrative:y,liveActivity:Ww(x),customTimelineNode:R,approvalNode:f,askNode:m,isRunning:l,isCompleted:s,elapsedSec:d,lastError:u,notice:c,launching:J,onLaunchBuiltApp:G,onOpenAppDetail:Q,completionTitle:r||a("studioCompletionTitle"),completionDescription:a("studioCompletionDesc"),showComposer:!0,showVoice:!1,inputValue:v,onInputChange:j,onSend:(ce,H)=>F(ce,H),onStop:X,sending:k,stopping:N,placeholder:a("studioSteerPlaceholder"),composerTrailing:Y})})}var s0=`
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
`;var Ge=ge(lt(),1);var E=ge(Pe(),1),Rp=900;function Op(e,t){if(typeof t=="string"&&t.trim().length>0)return t;if(typeof e?.html=="string"&&e.html.trim().length>0)return e.html}function _p(e,t){if(typeof t=="string"&&t.trim().length>0)return t.trim();if(typeof e?.path=="string"&&e.path.trim().length>0)return e.path.trim()}function u0({html:e,title:t,variant:n="card",fitMode:a="fit"}){let i=(0,Ge.useRef)(null),[r,o]=(0,Ge.useState)({width:0,height:0});(0,Ge.useEffect)(()=>{let c=i.current;if(!c)return;let p=()=>{let h=c.getBoundingClientRect();o(y=>Math.abs(y.width-h.width)<1&&Math.abs(y.height-h.height)<1?y:{width:h.width,height:h.height})};if(p(),typeof ResizeObserver=="function"){let h=new ResizeObserver(p);return h.observe(c),()=>h.disconnect()}return window.addEventListener("resize",p),()=>window.removeEventListener("resize",p)},[]);let l=a==="fit"&&r.width>0&&r.width<Rp,s=l?r.width/Rp:1,d=l?{width:`${Rp}px`,height:`${Math.max(240,Math.ceil((r.height||240)/s))}px`,transform:`scale(${s})`}:{width:"100%",height:"100%"},u=["dsh-app-center-scaled-viewport",n==="tall"?"dsh-app-center-scaled-viewport-tall":"",n==="compare"?"dsh-app-center-scaled-viewport-compare":""].filter(Boolean).join(" ");return(0,E.jsx)("div",{ref:i,className:u,"data-mode":a,children:(0,E.jsx)("iframe",{className:"dsh-app-center-scaled-iframe",style:d,sandbox:"allow-scripts",srcDoc:e,title:t})})}function Xs({t:e,title:t,state:n,tall:a=!1,onZoom:i}){return(0,E.jsxs)("div",{className:"dsh-app-center-visual-frame-box",onClick:r=>r.stopPropagation(),children:[(0,E.jsxs)("div",{className:"dsh-app-center-visual-frame-toolbar",children:[(0,E.jsx)("span",{children:t}),n?.status==="ready"&&n.html&&(0,E.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",onClick:r=>{r.stopPropagation(),i(t,n.html)},children:[(0,E.jsx)(qo,{size:12}),(0,E.jsx)("span",{children:e("askZoomIn")})]})]}),!n||n.status==="loading"?(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:e("askLoadingVisual")}):n.status==="error"||!n.html?(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:Dn(e,"askVisualLoadError",{error:n.error??"empty"})}):(0,E.jsx)(u0,{html:n.html,title:t,variant:a?"tall":"card",fitMode:"fit"})]})}function c0({speechBridge:e,t,ask:n,speechAvailable:a,loadVisualOverride:i,transcribeAudioOverride:r,onSubmitted:o}){let[l,s]=(0,Ge.useState)(0),[d,u]=(0,Ge.useState)(0),[c,p]=(0,Ge.useState)({}),[h,y]=(0,Ge.useState)({}),[x,C]=(0,Ge.useState)({}),[f,m]=(0,Ge.useState)(!1),[g,v]=(0,Ge.useState)(null),[k,N]=(0,Ge.useState)(null),A=(0,Ge.useId)(),T=(0,Ge.useRef)(null);(0,Ge.useEffect)(()=>{let S=T.current;if(S){if(k){if(!S.open&&typeof S.showModal=="function")try{S.showModal()}catch{}}else if(S.open&&typeof S.close=="function")try{S.close()}catch{}}},[k]),(0,Ge.useEffect)(()=>{s(0),u(0),p({}),y({}),m(!1),v(null),N(null)},[n.key]),(0,Ge.useEffect)(()=>{u(0),N(null)},[l]),(0,Ge.useEffect)(()=>{if(!k)return;let S=U=>{U.key==="Escape"&&(U.preventDefault(),N(null))};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[k]);let j=(0,Ge.useMemo)(()=>{let S=new Set;for(let U of n.questions){let Z=U.html,W=Op(U.visual,Z),Se=_p(U.visual,U.visualPath);!W&&Se&&S.add(Se);for(let Ye of U.options??[]){let Qt=Ye.html,Xa=Op(Ye.visual,Qt),Wn=_p(Ye.visual,Ye.visualPath);!Xa&&Wn&&S.add(Wn)}}return[...S]},[n]);(0,Ge.useEffect)(()=>{let S=!1;for(let U of j)C(W=>W[U]?W:{...W,[U]:{status:"loading"}}),(i?i(U).then(W=>({html:W})):Promise.reject(new Error("Visual loader unavailable"))).then(W=>{S||C(Se=>({...Se,[U]:{status:"ready",html:W.html}}))}).catch(W=>{if(S)return;let Se=W instanceof Error?W.message:String(W);C(Ye=>({...Ye,[U]:{status:"error",error:Se}}))});return()=>{S=!0}},[i,j]);let F=(0,Ge.useCallback)((S,U,Z)=>{let W=Op(S,Z);if(W)return{status:"ready",html:W};if(S?.error)return{status:"error",error:S.error};let Se=_p(S,U);if(Se)return x[Se]??{status:"loading"}},[x]),X=n.questions,L=X[l]??X[0];if(!L)return null;let ae=c[L.id]??[],B=h[L.id]??"",P=!!L.multiSelect,J=S=>{v(null),p(U=>{let Z=U[L.id]??[];if(P){let W=Z.includes(S);return{...U,[L.id]:W?Z.filter(Se=>Se!==S):[...Z,S]}}return{...U,[L.id]:[S]}})},G=S=>{v(null),y(U=>({...U,[L.id]:S}))},Q=S=>{v(null),y(U=>{let Z=(U[L.id]??"").trim();return{...U,[L.id]:Z?`${Z} ${S}`:S}})},O=L.html,D=F(L.visual,L.visualPath,O),_=L.options??[],w=_.map(S=>F(S.visual,S.visualPath,S.html)),R=w.some(S=>S!==void 0),Y=_.map((S,U)=>({opt:S,state:w[U]})).filter(S=>S.state!==void 0),ce=D!==void 0||R,H=ae.length>0||B.trim().length>0||_.length===0,I=async()=>{if(!H){v(t("askSelectRequired"));return}m(!0),v(null);try{let S=X.map(U=>{let Z=c[U.id]??[],W=(h[U.id]??"").trim();return{id:U.id,selected:Z,...W?{custom:W}:{}}});n.resolve({answers:S}),o?.()}catch(S){let U=S instanceof Error?S.message:String(S);v(Dn(t,"askSubmitError",{error:U})),m(!1)}},ie=()=>{if(!f){m(!0),v(null);try{let S=t("askLetAiDecidePayload"),U=X.map(Z=>({id:Z.id,selected:[],custom:S}));n.resolve({answers:U}),o?.()}catch(S){let U=S instanceof Error?S.message:String(S);v(Dn(t,"askSubmitError",{error:U})),m(!1)}}},le=(0,Ge.useMemo)(()=>{let S=[];return D!==void 0&&S.push({id:"question-visual",title:L.header||L.question,state:D}),_.forEach((U,Z)=>{let W=w[Z];W!==void 0&&S.push({id:`option-${Z}`,title:U.label,optionLabel:U.label,optionIndex:Z,state:W})}),S},[L.header,L.question,_,w,D]),fe=(S,U="single")=>{let Z=R&&le.some(Se=>Se.id===`option-${d}`)?`option-${d}`:le[0]?.id,W=S||Z;W&&N({activeId:W,mode:U,fitMode:"fit"})},q=(S,U)=>{let Z=`option-${U}`;le.some(W=>W.id===Z)&&(u(U),N(W=>W?{...W,activeId:Z}:null)),J(S.label)},re=()=>(0,E.jsx)("div",{className:R?"dsh-app-center-ask-option-grid":"dsh-app-center-ask-option-list",children:_.map((S,U)=>{let Z=ae.includes(S.label),W=w[U];return(0,E.jsxs)("div",{role:P?"checkbox":"radio","aria-checked":Z,tabIndex:0,className:"dsh-app-center-ask-option-card","data-selected":Z?"true":void 0,onClick:()=>J(S.label),onKeyDown:Se=>{(Se.key==="Enter"||Se.key===" ")&&(Se.preventDefault(),J(S.label))},children:[(0,E.jsxs)("div",{className:"dsh-app-center-ask-option-head",children:[(0,E.jsxs)("div",{children:[(0,E.jsx)("div",{className:"dsh-app-center-ask-option-label",children:S.label}),S.description&&(0,E.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:S.description})]}),(0,E.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":P?"true":void 0,"data-selected":Z?"true":void 0,"aria-hidden":"true",children:Z&&(0,E.jsx)(Kn,{size:11})})]}),W&&(0,E.jsx)(Xs,{t,title:S.label,state:W,onZoom:()=>fe(`option-${U}`,"single")})]},S.label)})}),te=R?"tabs":L.visualLayout==="split"||D!==void 0?"split":"grid",it=()=>{let S=Math.min(d,Math.max(0,_.length-1)),U=_[S],Z=w[S];return U?(0,E.jsxs)("div",{className:"dsh-app-center-ask-option-list",children:[(0,E.jsx)("div",{className:"dsh-app-center-tabstrip",role:"tablist",children:_.map((W,Se)=>{let Ye=ae.includes(W.label);return(0,E.jsxs)("button",{type:"button",role:"tab","aria-selected":Se===S,className:"dsh-app-center-tab","data-selected":Ye?"true":void 0,onClick:()=>{u(Se),P||J(W.label)},children:[P&&(0,E.jsx)("span",{role:"checkbox","aria-checked":Ye,className:"dsh-app-center-ask-check","data-multi":"true","data-selected":Ye?"true":void 0,onClick:Qt=>{Qt.stopPropagation(),u(Se),J(W.label)},children:Ye&&(0,E.jsx)(Kn,{size:10})}),(0,E.jsx)("span",{children:W.label}),!P&&Ye&&(0,E.jsx)(Kn,{size:11})]},W.label)})}),U.description&&(0,E.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:U.description}),Z&&(0,E.jsx)(Xs,{t,title:U.label,state:Z,tall:!0,onZoom:()=>fe(`option-${S}`,"single")})]}):null},V=k?le.find(S=>S.id===k.activeId)??le[0]:void 0;return(0,E.jsxs)("section",{className:"dsh-app-center-ask-section","aria-live":"polite",children:[(0,E.jsxs)("div",{className:"dsh-app-center-ask-meta-row",children:[(0,E.jsxs)("div",{className:"dsh-app-center-chip-row",children:[(0,E.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:L.header||t("askNeedConfirm")}),ce&&(0,E.jsx)("span",{className:"dsh-app-center-pill",children:t("askVisualBadge")}),(0,E.jsx)("span",{className:"dsh-app-center-pill",children:t(P?"askMultiSelectHint":"askSingleSelectHint")})]}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[le.length>0&&(0,E.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>fe(void 0,"single"),children:[(0,E.jsx)(qo,{size:12}),(0,E.jsx)("span",{children:t("askZoomIn")})]}),Y.length>=2&&(0,E.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>fe(void 0,"compare"),children:[(0,E.jsx)(qo,{size:12}),(0,E.jsx)("span",{children:t("askCompareAll")})]}),X.length>1&&(0,E.jsx)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:Dn(t,"askStepProgress",{current:l+1,total:X.length})})]})]}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-title-block",children:[(0,E.jsx)("h2",{className:"dsh-app-center-ask-question",children:L.question}),L.detail&&(0,E.jsx)("p",{className:"dsh-app-center-ask-detail",children:L.detail})]}),le.length>0&&(0,E.jsxs)("div",{className:"dsh-app-center-ask-narrow-bar",children:[(0,E.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",style:{flex:"1 1 auto"},onClick:()=>fe(void 0,"single"),children:[(0,E.jsx)(qo,{size:12}),(0,E.jsx)("span",{children:t("askOpenFullscreen")})]}),Y.length>=2&&(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",onClick:()=>fe(void 0,"compare"),children:(0,E.jsx)("span",{children:t("askCompareAll")})})]}),te==="tabs"?it():te==="split"&&D?(0,E.jsxs)("div",{className:"dsh-app-center-ask-split",children:[(0,E.jsx)(Xs,{t,title:L.header||t("askZoomTitle"),state:D,tall:!0,onZoom:()=>fe("question-visual","single")}),re()]}):(0,E.jsxs)(E.Fragment,{children:[D&&(0,E.jsx)(Xs,{t,title:L.header||t("askZoomTitle"),state:D,tall:!0,onZoom:()=>fe("question-visual","single")}),_.length>0&&re()]}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-custom-row",children:[(0,E.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:B,placeholder:t("askCustomPlaceholder"),onChange:S=>G(S.target.value)}),(e||r)&&(0,E.jsx)(Po,{speechBridge:e,t,speechAvailable:a,compact:!0,disabled:f,transcribeAudioOverride:r,onTranscript:Q})]}),g&&(0,E.jsx)("p",{className:"dsh-app-center-notice","data-kind":"error",role:"alert",children:g}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-footer",children:[(0,E.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[X.length>1&&l>0&&(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",disabled:f,onClick:()=>s(S=>Math.max(0,S-1)),children:t("askPrev")}),(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:f,onClick:ie,children:t("askLetAiDecide")})]}),(0,E.jsx)("div",{className:"dsh-app-center-ask-nav",children:X.length>1&&l<X.length-1?(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!H,onClick:()=>s(S=>Math.min(X.length-1,S+1)),children:t("askNext")}):(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:f||!H,onClick:()=>void I(),children:t(f?"askSubmitting":"askSubmit")})})]}),k&&V&&(0,E.jsxs)("dialog",{ref:T,className:"dsh-app-center-fs-overlay","aria-modal":"true","aria-labelledby":A,onCancel:S=>{S.preventDefault(),N(null)},children:[(0,E.jsxs)("div",{className:"dsh-app-center-fs-header",children:[(0,E.jsxs)("div",{className:"dsh-app-center-fs-title-group",children:[(0,E.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:t("askVisualBadge")}),(0,E.jsx)("h3",{id:A,className:"dsh-app-center-fs-title",title:L.question,children:L.question}),X.length>1&&(0,E.jsxs)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:[l+1," / ",X.length]})]}),(0,E.jsxs)("div",{className:"dsh-app-center-dialog-header-actions",children:[k.mode==="compare"&&(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>N(S=>S?{...S,fitMode:S.fitMode==="fit"?"actual":"fit"}:null),children:k.fitMode==="fit"?t("askCompareActual"):t("askCompareFit")}),le.length>1&&(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>N(S=>S?{...S,mode:S.mode==="compare"?"single":"compare"}:null),children:k.mode==="compare"?t("askSingleView"):t("askCompareAll")}),(0,E.jsx)("button",{type:"button",className:"dsh-app-center-icon-button","aria-label":t("dialogClose"),title:t("dialogClose"),onClick:()=>N(null),children:(0,E.jsx)(Qs,{size:16})})]})]}),k.mode==="compare"?(0,E.jsx)("div",{className:Y.length<=3?"dsh-app-center-compare-body dsh-app-center-compare-body-fill":"dsh-app-center-compare-body",children:(0,E.jsx)("div",{className:Y.length<=3?"dsh-app-center-compare-grid dsh-app-center-compare-grid-fill":"dsh-app-center-compare-grid",style:{"--compare-cols":String(Math.max(1,Math.min(Y.length,3)))},children:Y.map(({opt:S,state:U})=>{let Z=ae.includes(S.label);return(0,E.jsxs)("div",{className:"dsh-app-center-compare-pane","data-selected":Z?"true":void 0,children:[(0,E.jsxs)("div",{className:"dsh-app-center-compare-head",children:[(0,E.jsx)("span",{className:"dsh-app-center-compare-title",title:S.label,children:S.label}),(0,E.jsxs)("button",{type:"button",className:Z?"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm":"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>J(S.label),children:[Z&&(0,E.jsx)(Kn,{size:11}),(0,E.jsx)("span",{children:t(Z?"askSelectedOption":"askSelectThisOption")})]})]}),!U||U.status==="loading"?(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:t("askLoadingVisual")}):U.status==="error"||!U.html?(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:Dn(t,"askVisualLoadError",{error:U.error??"empty"})}):(0,E.jsx)(u0,{html:U.html,title:S.label,variant:"compare",fitMode:k.fitMode})]},S.label)})})}):(0,E.jsxs)("div",{className:"dsh-app-center-fs-single",children:[_.length>0&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("div",{className:"dsh-app-center-fs-top-strip",role:P?"group":"radiogroup",children:_.map((S,U)=>{let Z=ae.includes(S.label),W=V.id===`option-${U}`;return(0,E.jsxs)("button",{type:"button",role:P?"checkbox":"radio","aria-checked":Z,className:"dsh-app-center-fs-top-btn","data-viewing":W?"true":void 0,"data-selected":Z?"true":void 0,onClick:()=>q(S,U),children:[(0,E.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":P?"true":void 0,"data-selected":Z?"true":void 0,"aria-hidden":"true",children:Z&&(0,E.jsx)(Kn,{size:10})}),(0,E.jsx)("span",{className:"dsh-app-center-fs-top-label",children:S.label}),Z&&(0,E.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]},`fs-top-${S.label}`)})}),(0,E.jsxs)("aside",{className:"dsh-app-center-fs-sidebar","aria-label":t("askOptionsHeading"),children:[(0,E.jsxs)("div",{className:"dsh-app-center-fs-sidebar-head",children:[(0,E.jsx)("span",{children:t("askOptionsHeading")}),(0,E.jsx)("span",{className:"dsh-app-center-num",children:_.length})]}),L.detail&&(0,E.jsx)("p",{className:"dsh-app-center-fs-sidebar-detail",children:L.detail}),(0,E.jsx)("div",{className:"dsh-app-center-fs-option-list",role:P?"group":"radiogroup",children:_.map((S,U)=>{let Z=ae.includes(S.label),W=V.id===`option-${U}`;return(0,E.jsxs)("button",{type:"button",role:P?"checkbox":"radio","aria-checked":Z,className:"dsh-app-center-fs-option-card","data-viewing":W?"true":void 0,"data-selected":Z?"true":void 0,onClick:()=>q(S,U),children:[(0,E.jsxs)("div",{className:"dsh-app-center-fs-option-top",children:[(0,E.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":P?"true":void 0,"data-selected":Z?"true":void 0,"aria-hidden":"true",children:Z&&(0,E.jsx)(Kn,{size:10})}),(0,E.jsx)("span",{className:"dsh-app-center-fs-option-title",children:S.label}),Z&&(0,E.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]}),S.description&&(0,E.jsx)("p",{className:"dsh-app-center-fs-option-desc",children:S.description})]},`fs-side-${S.label}`)})})]})]}),(0,E.jsx)("div",{className:"dsh-app-center-fs-stage",children:V.state.status==="ready"&&V.state.html?(0,E.jsx)("iframe",{className:"dsh-app-center-lightbox-iframe",sandbox:"allow-scripts",srcDoc:V.state.html,title:V.title}):(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:V.state.status==="error"?Dn(t,"askVisualLoadError",{error:V.state.error??"empty"}):t("askLoadingVisual")})})]}),(0,E.jsxs)("div",{className:"dsh-app-center-fs-footer",children:[(0,E.jsxs)("div",{className:"dsh-app-center-ask-custom-row",style:{flex:"1 1 220px"},children:[(0,E.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:B,placeholder:t("askCustomPlaceholder"),onChange:S=>G(S.target.value)}),(e||r)&&(0,E.jsx)(Po,{speechBridge:e,t,speechAvailable:a,compact:!0,disabled:f,transcribeAudioOverride:r,onTranscript:Q})]}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:f,onClick:ie,children:t("askLetAiDecide")}),X.length>1&&l<X.length-1?(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!H,onClick:()=>s(S=>Math.min(X.length-1,S+1)),children:t("askNext")}):(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:f||!H,onClick:()=>void I(),children:t(f?"askSubmitting":"askSubmit")})]})]})]})]})}var Te=ge(Pe(),1);function Jw(e){return e.some(t=>typeof t.visualPath=="string"&&t.visualPath.trim()!==""||t.visual!==void 0?!0:(t.options??[]).some(n=>typeof n.visualPath=="string"&&n.visualPath.trim()!==""||n.visual!==void 0))}var $w=`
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
`,Mr=(e,t)=>{let a=Q1[e]??e;return t?a.replace(/\{(\w+)\}/g,(i,r)=>t[r]!==void 0?String(t[r]):`{${r}}`):a};function e5({cfg:e}){let[t,n]=(0,xe.useState)(e.appName),[a,i]=(0,xe.useState)(void 0),[r,o]=(0,xe.useState)(!0),[l,s]=(0,xe.useState)(!0),[d,u]=(0,xe.useState)(void 0),[c,p]=(0,xe.useState)(null),[h,y]=(0,xe.useState)(void 0),[x,C]=(0,xe.useState)([]),[f,m]=(0,xe.useState)([]),[g,v]=(0,xe.useState)(null),[k,N]=(0,xe.useState)(!1),[A,T]=(0,xe.useState)(null),[j,F]=(0,xe.useState)(0),[X,L]=(0,xe.useState)(""),[ae,B]=(0,xe.useState)(!1),[P,J]=(0,xe.useState)(!1),[G,Q]=(0,xe.useState)(null),[O,D]=(0,xe.useState)(null),[_,w]=(0,xe.useState)(!0),[R,Y]=(0,xe.useState)(!1),ce=(0,xe.useRef)(Date.now()),H=(0,xe.useRef)(!1),I=(0,xe.useRef)(null),ie=(0,xe.useCallback)(async(Ce,Le)=>{let mt=new Headers(Le?.headers||{});mt.set("Authorization",`Bearer ${e.token}`),mt.set("X-DSH-App-Id",e.appId),Le?.body&&!mt.has("Content-Type")&&mt.set("Content-Type","application/json");let Xt=await fetch(`${e.httpUrl}${Ce}`,{...Le,headers:mt}),be=await Xt.json().catch(()=>({}));if(!Xt.ok)throw new Error(be.error||`HTTP ${Xt.status}`);return be},[e]);(0,xe.useEffect)(()=>{if(!r)return;let Ce=window.setInterval(()=>{F(Math.max(0,Math.floor((Date.now()-ce.current)/1e3)))},1e3);return()=>window.clearInterval(Ce)},[r]),(0,xe.useEffect)(()=>{let Ce=!1,Le,mt=async()=>{if(Ce)return;let Xt=r;try{let be=await ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/status`);if(Ce)return;let yn=!!be.running;if(Xt=yn,o(yn),yn&&s(!0),typeof be.appName=="string"&&be.appName&&n(be.appName),typeof be.initialPrompt=="string"&&be.initialPrompt&&i(be.initialPrompt),be.timeline!==void 0&&be.timeline!==null&&u(be.timeline),p(be.liveActivity??null),typeof be.lastAssistantText=="string"&&be.lastAssistantText.trim()&&y(be.lastAssistantText),Array.isArray(be.messages)){let ee=j1(be.messages),vt=o0(ee,yn,I.current);I.current=vt.nextOptimistic,C(vt.messages)}m(Array.isArray(be.pendingInput)?be.pendingInput:[]);let Zt=be.pendingQuestion;Zt&&typeof Zt.key=="string"&&Array.isArray(Zt.questions)&&Zt.questions.length>0?v(ee=>ee?.key===Zt.key?ee:Zt):v(null),typeof be.speechAvailable=="boolean"&&N(be.speechAvailable),T(typeof be.lastError=="string"?be.lastError:null)}catch{}Ce||(Le=window.setTimeout(()=>{mt()},Xt?1200:3e3))};return mt(),()=>{Ce=!0,Le!==void 0&&window.clearTimeout(Le)}},[ie,e.sessionId]);let le=(0,xe.useMemo)(()=>!!(g&&Jw(g.questions)),[g]);(0,xe.useEffect)(()=>{le?(R&&Y(!1),H.current||(H.current=!0,window.dshBuildPanel?.expandForVisual({minWidth:860,minHeight:660}).catch(()=>{}))):H.current&&(H.current=!1,window.dshBuildPanel?.restoreFromVisual().catch(()=>{}))},[le,R]);let fe=(0,xe.useCallback)(async Ce=>{let Le=await ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/visual?path=${encodeURIComponent(Ce)}`);if(typeof Le.html!="string")throw new Error("Empty HTML visual response");return Le.html},[ie,e.sessionId]),q=(0,xe.useCallback)(async Ce=>{let Le=await ie("/v1/app/iterate/stt",{method:"POST",body:JSON.stringify({audioBase64:Ce})});return String(Le.text??Le.transcript??Le.value?.text??"").trim()},[ie]),re=(0,xe.useMemo)(()=>g?{key:g.key,sessionId:e.sessionId,questions:g.questions,resolve:Ce=>{ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({answers:Ce.answers,callId:g.callId})}).then(()=>{v(null),o(!0),s(!0)}).catch(Le=>{Q({kind:"error",text:Le instanceof Error?Le.message:String(Le)})})},reject:()=>{ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({cancel:!0,callId:g.callId})}).catch(()=>{}),v(null)}}:null,[g,ie,e.sessionId]),te=(0,xe.useCallback)(async()=>(await ie("/v1/agent/model-catalog")).catalog??{default:null,routableProviders:[],groups:[],failures:[]},[ie]),it=(0,xe.useCallback)(async Ce=>{await ie(`/v1/agent/sessions/${encodeURIComponent(e.sessionId)}/select-model`,{method:"POST",body:JSON.stringify(Ce)})},[ie,e.sessionId]),V=async(Ce,Le)=>{let mt=(Ce??X).trim();if(!mt||ae)return;let Xt=Le==="steer"||Le==="queue"?Le:r?"steer":"queue";B(!0),Q(null);try{await ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/steer`,{method:"POST",body:JSON.stringify({text:mt,mode:Xt})});let be=`bp-opt-${Date.now()}`;C(yn=>{let Zt=yn.length+1;return I.current={id:be,text:mt,minCount:Zt},[...yn,{id:be,role:"user",text:mt,createdAt:Date.now()}]}),L(""),r||(ce.current=Date.now(),F(0)),o(!0),s(!0),Q({kind:"status",text:Mr("studioSteerSent")})}catch(be){Q({kind:"error",text:be instanceof Error?be.message:String(be)})}finally{B(!1)}},S=async()=>{if(!P){J(!0);try{await ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/cancel`,{method:"POST",body:"{}"}),o(!1)}catch{}finally{J(!1)}}},U=()=>{let Ce=!_;w(Ce),window.dshBuildPanel?.setAlwaysOnTop(Ce).catch(()=>{})},Z=()=>{let Ce=!R;Y(Ce),window.dshBuildPanel?.setCollapsed(Ce).catch(()=>{})},W=()=>{window.dshBuildPanel?.openAppCenter({view:"create",sessionId:e.sessionId}).catch(()=>{})},Se=!!re||f.includes("question"),Ye=f.includes("approval")||f.includes("other"),Qt=!r&&!Se&&!Ye&&l&&!A,Xa=Ye?(0,Te.jsxs)("div",{className:"dsh-bp-attention-card",role:"alert",children:[(0,Te.jsx)("span",{children:"\u6784\u5EFA\u52A9\u624B\u9700\u8981\u64CD\u4F5C\u6743\u9650\u786E\u8BA4"}),(0,Te.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",onClick:W,children:(0,Te.jsx)("span",{children:"\u524D\u5F80 APP \u4E2D\u5FC3\u5904\u7406"})})]}):void 0,Wn=re?(0,Te.jsx)(c0,{t:Mr,ask:re,appId:e.appId,speechAvailable:k,loadVisualOverride:fe,transcribeAudioOverride:q,onSubmitted:()=>{o(!0),s(!0)}}):void 0,Dr=Ye?"\u5F85\u5BA1\u6279":Se?"\u5F85\u786E\u8BA4":A?"\u5931\u8D25":r?"\u6784\u5EFA\u4E2D":Qt?"\u5DF2\u5B8C\u6210":"\u5C31\u7EEA";return(0,Te.jsxs)("div",{className:"dsh-app-center-page dsh-bp-root",children:[(0,Te.jsx)("style",{children:$w+`
`+s0}),(0,Te.jsxs)("header",{className:"dsh-bp-header","data-dsh-drag":"",children:[(0,Te.jsxs)("div",{className:"dsh-bp-title-group",children:[r&&!Se&&!Ye?(0,Te.jsx)(Tr,{size:12}):(0,Te.jsx)("span",{className:"dsh-app-center-dot","data-state":Se||Ye?"warn":A?"error":Qt?"done":"idle"}),(0,Te.jsx)("span",{className:"dsh-bp-title",title:t,children:t}),(0,Te.jsx)("span",{className:"dsh-app-center-pill",children:Dr})]}),(0,Te.jsxs)("div",{className:"dsh-bp-actions","data-dsh-no-drag":"",children:[(0,Te.jsx)("button",{type:"button",className:"dsh-bp-icon-btn","data-active":_?"true":void 0,title:_?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876","aria-label":_?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876",onClick:U,children:(0,Te.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:_?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Te.jsx)("path",{d:"M5.5 2.25h5l-.65 3.6 1.9 1.9v1.25h-7.5V7.75l1.9-1.9-.65-3.6z"}),(0,Te.jsx)("path",{d:"M8 9v4.75",fill:"none"})]})}),(0,Te.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:R?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761","aria-label":R?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761",onClick:Z,children:(0,Te.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:R?(0,Te.jsx)("path",{d:"M4 6l4 4 4-4"}):(0,Te.jsx)("path",{d:"M4 10l4-4 4 4"})})}),(0,Te.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00","aria-label":"\u5728 APP \u4E2D\u5FC3\u6253\u5F00",onClick:W,children:(0,Te.jsx)(K1,{size:13})})]})]}),R?(0,Te.jsxs)("div",{className:"dsh-bp-mini",children:[(0,Te.jsx)("span",{className:"dsh-bp-mini-text",children:h?.split(`
`)[0]||c?.detail||"\u6B63\u5728\u4FEE\u6539\u5E94\u7528\u2026"}),(0,Te.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:Z,children:"\u5C55\u5F00"})]}):(0,Te.jsx)("div",{className:"dsh-bp-body",children:(0,Te.jsx)(l0,{t:Mr,sessionId:e.sessionId,appId:e.appId,appName:t,initialPrompt:a,isRunning:r,isCompleted:Qt,elapsedSec:j,lastError:A,notice:G,messages:x,lastAssistantText:h,fallbackNarrative:Mr(Qt?"studioNarrativeDone":r?"studioNarrativeWorking":"studioNarrativeIdle"),liveActivity:c,fallbackTimeline:d,approvalNode:Xa,askNode:Wn,compactMode:!0,steerText:X,sendingSteer:ae,stopping:P,speechAvailable:k,transcribeAudioOverride:q,onSteerChange:L,onSendSteer:(Ce,Le)=>void V(Ce,Le),onStop:()=>void S(),selectedModel:O,onModelChange:D,loadCatalogOverride:te,selectModelOverride:it})})]})}var d0=document.getElementById("root"),p0=window.__DSH_BUILD_PANEL_CONFIG__;d0&&p0&&(0,h0.createRoot)(d0).render((0,Te.jsx)(e5,{cfg:p0}));})();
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

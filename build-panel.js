(()=>{var W0=Object.create;var Ep=Object.defineProperty;var ev=Object.getOwnPropertyDescriptor;var tv=Object.getOwnPropertyNames;var nv=Object.getPrototypeOf,av=Object.prototype.hasOwnProperty;var kn=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var iv=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of tv(t))!av.call(e,i)&&i!==n&&Ep(e,i,{get:()=>t[i],enumerable:!(a=ev(t,i))||a.enumerable});return e};var fe=(e,t,n)=>(n=e!=null?W0(nv(e)):{},iv(t||!e||!e.__esModule?Ep(n,"default",{value:e,enumerable:!0}):n,e));var Up=kn(ue=>{"use strict";var Ys=Symbol.for("react.transitional.element"),rv=Symbol.for("react.portal"),lv=Symbol.for("react.fragment"),ov=Symbol.for("react.strict_mode"),sv=Symbol.for("react.profiler"),uv=Symbol.for("react.consumer"),cv=Symbol.for("react.context"),dv=Symbol.for("react.forward_ref"),pv=Symbol.for("react.suspense"),fv=Symbol.for("react.memo"),Dp=Symbol.for("react.lazy"),hv=Symbol.for("react.activity"),gv=Symbol.for("react.view_transition"),Np=Symbol.iterator;function mv(e){return e===null||typeof e!="object"?null:(e=Np&&e[Np]||e["@@iterator"],typeof e=="function"?e:null)}var zp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Bp=Object.assign,Rp={};function hi(e,t,n){this.props=e,this.context=t,this.refs=Rp,this.updater=n||zp}hi.prototype.isReactComponent={};hi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};hi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Op(){}Op.prototype=hi.prototype;function Ps(e,t,n){this.props=e,this.context=t,this.refs=Rp,this.updater=n||zp}var Qs=Ps.prototype=new Op;Qs.constructor=Ps;Bp(Qs,hi.prototype);Qs.isPureReactComponent=!0;var Ap=Array.isArray;function Gs(){}var Ve={H:null,A:null,T:null,S:null},_p=Object.prototype.hasOwnProperty;function Is(e,t,n){var a=n.ref;return{$$typeof:Ys,type:e,key:t,ref:a!==void 0?a:null,props:n}}function vv(e,t){return Is(e.type,t,e.props)}function Xs(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ys}function bv(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Tp=/\/+/g;function qs(e,t){return typeof e=="object"&&e!==null&&e.key!=null?bv(""+e.key):t.toString(36)}function xv(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Gs,Gs):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function fi(e,t,n,a,i){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(r){case"bigint":case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case Ys:case rv:l=!0;break;case Dp:return l=e._init,fi(l(e._payload),t,n,a,i)}}if(l)return i=i(e),l=a===""?"."+qs(e,0):a,Ap(i)?(n="",l!=null&&(n=l.replace(Tp,"$&/")+"/"),fi(i,t,n,"",function(u){return u})):i!=null&&(Xs(i)&&(i=vv(i,n+(i.key==null||e&&e.key===i.key?"":(""+i.key).replace(Tp,"$&/")+"/")+l)),t.push(i)),1;l=0;var o=a===""?".":a+":";if(Ap(e))for(var s=0;s<e.length;s++)a=e[s],r=o+qs(a,s),l+=fi(a,t,n,r,i);else if(s=mv(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,r=o+qs(a,s++),l+=fi(a,t,n,r,i);else if(r==="object"){if(typeof e.then=="function")return fi(xv(e),t,n,a,i);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return l}function Rl(e,t,n){if(e==null)return e;var a=[],i=0;return fi(e,a,"","",function(r){return t.call(n,r,i++)}),a}function yv(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Mp=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Lp(e){var t=Ve.T,n={};n.types=t!==null?t.types:null,Ve.T=n;try{var a=e(),i=Ve.S;i!==null&&i(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Gs,Mp)}catch(r){Mp(r)}finally{t!==null&&n.types!==null&&(t.types=n.types),Ve.T=t}}function Hp(e){var t=Ve.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Lp(Hp.bind(null,e))}var wv={map:Rl,forEach:function(e,t,n){Rl(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Rl(e,function(){t++}),t},toArray:function(e){return Rl(e,function(t){return t})||[]},only:function(e){if(!Xs(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ue.Activity=hv;ue.Children=wv;ue.Component=hi;ue.Fragment=lv;ue.Profiler=sv;ue.PureComponent=Ps;ue.StrictMode=ov;ue.Suspense=pv;ue.ViewTransition=gv;ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ve;ue.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ve.H.useMemoCache(e)}};ue.addTransitionType=Hp;ue.cache=function(e){return function(){return e.apply(null,arguments)}};ue.cacheSignal=function(){return null};ue.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Bp({},e.props),i=e.key;if(t!=null)for(r in t.key!==void 0&&(i=""+t.key),t)!_p.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(a[r]=t[r]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var l=Array(r),o=0;o<r;o++)l[o]=arguments[o+2];a.children=l}return Is(e.type,i,a)};ue.createContext=function(e){return e={$$typeof:cv,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:uv,_context:e},e};ue.createElement=function(e,t,n){var a,i={},r=null;if(t!=null)for(a in t.key!==void 0&&(r=""+t.key),t)_p.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(i[a]=t[a]);var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){for(var o=Array(l),s=0;s<l;s++)o[s]=arguments[s+2];i.children=o}if(e&&e.defaultProps)for(a in l=e.defaultProps,l)i[a]===void 0&&(i[a]=l[a]);return Is(e,r,i)};ue.createRef=function(){return{current:null}};ue.forwardRef=function(e){return{$$typeof:dv,render:e}};ue.isValidElement=Xs;ue.lazy=function(e){return{$$typeof:Dp,_payload:{_status:-1,_result:e},_init:yv}};ue.memo=function(e,t){return{$$typeof:fv,type:e,compare:t===void 0?null:t}};ue.startTransition=Lp;ue.unstable_useCacheRefresh=function(){return Ve.H.useCacheRefresh()};ue.use=function(e){return Ve.H.use(e)};ue.useActionState=function(e,t,n){return Ve.H.useActionState(e,t,n)};ue.useCallback=function(e,t){return Ve.H.useCallback(e,t)};ue.useContext=function(e){return Ve.H.useContext(e)};ue.useDebugValue=function(){};ue.useDeferredValue=function(e,t){return Ve.H.useDeferredValue(e,t)};ue.useEffect=function(e,t){return Ve.H.useEffect(e,t)};ue.useEffectEvent=function(e){return Ve.H.useEffectEvent(e)};ue.useId=function(){return Ve.H.useId()};ue.useImperativeHandle=function(e,t,n){return Ve.H.useImperativeHandle(e,t,n)};ue.useInsertionEffect=function(e,t){return Ve.H.useInsertionEffect(e,t)};ue.useLayoutEffect=function(e,t){return Ve.H.useLayoutEffect(e,t)};ue.useMemo=function(e,t){return Ve.H.useMemo(e,t)};ue.useOptimistic=function(e,t){return Ve.H.useOptimistic(e,t)};ue.useReducer=function(e,t,n){return Ve.H.useReducer(e,t,n)};ue.useRef=function(e){return Ve.H.useRef(e)};ue.useState=function(e){return Ve.H.useState(e)};ue.useSyncExternalStore=function(e,t,n){return Ve.H.useSyncExternalStore(e,t,n)};ue.useTransition=function(){return Ve.H.useTransition()};ue.version="19.3.1"});var ct=kn((d5,Fp)=>{"use strict";Fp.exports=Up()});var Zp=kn(Qe=>{"use strict";function $s(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,i=e[a];if(0<Ol(i,t))e[a]=t,e[n]=i,n=a;else break e}}function Sn(e){return e.length===0?null:e[0]}function Ll(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,i=e.length,r=i>>>1;a<r;){var l=2*(a+1)-1,o=e[l],s=l+1,u=e[s];if(0>Ol(o,n))s<i&&0>Ol(u,o)?(e[a]=u,e[s]=n,a=s):(e[a]=o,e[l]=n,a=l);else if(s<i&&0>Ol(u,n))e[a]=u,e[s]=n,a=s;else break e}}return t}function Ol(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Qe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(jp=performance,Qe.unstable_now=function(){return jp.now()}):(Zs=Date,Vp=Zs.now(),Qe.unstable_now=function(){return Zs.now()-Vp});var jp,Zs,Vp,jn=[],na=[],kv=1,Wt=null,St=3,Ws=!1,Sr=!1,Cr=!1,eu=!1,Yp=typeof setTimeout=="function"?setTimeout:null,Pp=typeof clearTimeout=="function"?clearTimeout:null,qp=typeof setImmediate<"u"?setImmediate:null;function _l(e){for(var t=Sn(na);t!==null;){if(t.callback===null)Ll(na);else if(t.startTime<=e)Ll(na),t.sortIndex=t.expirationTime,$s(jn,t);else break;t=Sn(na)}}function tu(e){if(Cr=!1,_l(e),!Sr)if(Sn(jn)!==null)Sr=!0,mi||(mi=!0,gi());else{var t=Sn(na);t!==null&&nu(tu,t.startTime-e)}}var mi=!1,Er=-1,Qp=5,Ip=-1;function Xp(){return eu?!0:!(Qe.unstable_now()-Ip<Qp)}function Ks(){if(eu=!1,mi){var e=Qe.unstable_now();Ip=e;var t=!0;try{e:{Sr=!1,Cr&&(Cr=!1,Pp(Er),Er=-1),Ws=!0;var n=St;try{t:{for(_l(e),Wt=Sn(jn);Wt!==null&&!(Wt.expirationTime>e&&Xp());){var a=Wt.callback;if(typeof a=="function"){Wt.callback=null,St=Wt.priorityLevel;var i=a(Wt.expirationTime<=e);if(e=Qe.unstable_now(),typeof i=="function"){Wt.callback=i,_l(e),t=!0;break t}Wt===Sn(jn)&&Ll(jn),_l(e)}else Ll(jn);Wt=Sn(jn)}if(Wt!==null)t=!0;else{var r=Sn(na);r!==null&&nu(tu,r.startTime-e),t=!1}}break e}finally{Wt=null,St=n,Ws=!1}t=void 0}}finally{t?gi():mi=!1}}}var gi;typeof qp=="function"?gi=function(){qp(Ks)}:typeof MessageChannel<"u"?(Js=new MessageChannel,Gp=Js.port2,Js.port1.onmessage=Ks,gi=function(){Gp.postMessage(null)}):gi=function(){Yp(Ks,0)};var Js,Gp;function nu(e,t){Er=Yp(function(){e(Qe.unstable_now())},t)}Qe.unstable_IdlePriority=5;Qe.unstable_ImmediatePriority=1;Qe.unstable_LowPriority=4;Qe.unstable_NormalPriority=3;Qe.unstable_Profiling=null;Qe.unstable_UserBlockingPriority=2;Qe.unstable_cancelCallback=function(e){e.callback=null};Qe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Qp=0<e?Math.floor(1e3/e):5};Qe.unstable_getCurrentPriorityLevel=function(){return St};Qe.unstable_next=function(e){switch(St){case 1:case 2:case 3:var t=3;break;default:t=St}var n=St;St=t;try{return e()}finally{St=n}};Qe.unstable_requestPaint=function(){eu=!0};Qe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=St;St=e;try{return t()}finally{St=n}};Qe.unstable_scheduleCallback=function(e,t,n){var a=Qe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=n+i,e={id:kv++,callback:t,priorityLevel:e,startTime:n,expirationTime:i,sortIndex:-1},n>a?(e.sortIndex=n,$s(na,e),Sn(jn)===null&&e===Sn(na)&&(Cr?(Pp(Er),Er=-1):Cr=!0,nu(tu,n-a))):(e.sortIndex=i,$s(jn,e),Sr||Ws||(Sr=!0,mi||(mi=!0,gi()))),e};Qe.unstable_shouldYield=Xp;Qe.unstable_wrapCallback=function(e){var t=St;return function(){var n=St;St=t;try{return e.apply(this,arguments)}finally{St=n}}}});var Jp=kn((f5,Kp)=>{"use strict";Kp.exports=Zp()});var ef=kn(Ct=>{"use strict";var Sv=ct();function Wp(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function aa(){}var At={d:{f:aa,r:function(){throw Error(Wp(522))},D:aa,C:aa,L:aa,m:aa,X:aa,S:aa,M:aa},p:0,findDOMNode:null},Cv=Symbol.for("react.portal"),Ev=Symbol.for("react.recoverable"),$p=Symbol.for("react.optimistic_key");function Nv(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Cv,key:a==null?null:a===$p?$p:""+a,children:e,containerInfo:t,implementation:n}}var Nr=Sv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Hl(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Ct.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=At;Ct.browser=function(e){return{$$typeof:Ev,_reason:e}};Ct.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Wp(299));return Nv(e,t,null,n)};Ct.flushSync=function(e){var t=Nr.T,n=At.p;try{if(Nr.T=null,At.p=2,e)return e()}finally{Nr.T=t,At.p=n,At.d.f()}};Ct.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,At.d.C(e,t))};Ct.prefetchDNS=function(e){typeof e=="string"&&At.d.D(e)};Ct.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=Hl(n,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?At.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:i,fetchPriority:r}):n==="script"&&At.d.X(e,{crossOrigin:a,integrity:i,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Ct.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Hl(t.as,t.crossOrigin);At.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&At.d.M(e)};Ct.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=Hl(n,t.crossOrigin);At.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Ct.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Hl(t.as,t.crossOrigin);At.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else At.d.m(e)};Ct.requestFormReset=function(e){At.d.r(e)};Ct.unstable_batchedUpdates=function(e,t){return e(t)};Ct.useFormState=function(e,t,n){return Nr.H.useFormState(e,t,n)};Ct.useFormStatus=function(){return Nr.H.useHostTransitionStatus()};Ct.version="19.3.1"});var af=kn((g5,nf)=>{"use strict";function tf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(tf)}catch(e){console.error(e)}}tf(),nf.exports=ef()});var Y1=kn(xs=>{"use strict";var ot=Jp(),Gh=ct(),Av=af();function A(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Yh(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function fl(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function Ph(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Qh(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function rf(e){if(fl(e)!==e)throw Error(A(188))}function Tv(e){var t=e.alternate;if(!t){if(t=fl(e),t===null)throw Error(A(188));return t!==e?null:e}for(var n=e,a=t;;){var i=n.return;if(i===null)break;var r=i.alternate;if(r===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===n)return rf(i),e;if(r===a)return rf(i),t;r=r.sibling}throw Error(A(188))}if(n.return!==a.return)n=i,a=r;else{for(var l=!1,o=i.child;o;){if(o===n){l=!0,n=i,a=r;break}if(o===a){l=!0,a=i,n=r;break}o=o.sibling}if(!l){for(o=r.child;o;){if(o===n){l=!0,n=r,a=i;break}if(o===a){l=!0,a=r,n=i;break}o=o.sibling}if(!l)throw Error(A(189))}}if(n.alternate!==a)throw Error(A(190))}if(n.tag!==3)throw Error(A(188));return n.stateNode.current===n?e:t}function Ih(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Ih(e),t!==null)return t;e=e.sibling}return null}function Ht(e,t,n,a,i,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,i,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Ht(e.child,t,n,a,i,r))return!0;e=e.sibling}return!1}function ii(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function lf(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Xh(e){var t=[null,null],n=ii(e);return n===null||Zh(t,e,n.child,{foundSelf:!1}),t}function Zh(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Zh(e,t,n.child,a))return!0;n=n.sibling}return!1}function lt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(A(559))}}var Si=null,Ou=null;function Mv(e,t,n){return e===n?!0:e===t?(Si=e,!0):!1}function Dv(e,t,n){return e===n?(Ou=e,!1):e===t?(Ou!==null&&(Si=e),!0):!1}function of(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function _u(e,t,n){for(var a=0,i=e;i;i=n(i))a++;i=0;for(var r=t;r;r=n(r))i++;for(;0<a-i;)e=n(e),a--;for(;0<i-a;)t=n(t),i--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Fe=Object.assign,zv=Symbol.for("react.element"),Ul=Symbol.for("react.transitional.element"),Rr=Symbol.for("react.portal"),Ci=Symbol.for("react.fragment"),Kh=Symbol.for("react.strict_mode"),Lu=Symbol.for("react.profiler"),Jh=Symbol.for("react.consumer"),Mn=Symbol.for("react.context"),Pc=Symbol.for("react.forward_ref"),Hu=Symbol.for("react.suspense"),Uu=Symbol.for("react.suspense_list"),Qc=Symbol.for("react.memo"),oa=Symbol.for("react.lazy");Symbol.for("react.scope");var Fu=Symbol.for("react.activity"),Bv=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var Rv=Symbol.for("react.memo_cache_sentinel"),ju=Symbol.for("react.view_transition"),Ov=Symbol.for("react.recoverable"),sf=Symbol.iterator;function Ar(e){return e===null||typeof e!="object"?null:(e=sf&&e[sf]||e["@@iterator"],typeof e=="function"?e:null)}var _v=Symbol.for("react.client.reference");function Vu(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===_v?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ci:return"Fragment";case Lu:return"Profiler";case Kh:return"StrictMode";case Hu:return"Suspense";case Uu:return"SuspenseList";case Fu:return"Activity";case ju:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Rr:return"Portal";case Mn:return e.displayName||"Context";case Jh:return(e._context.displayName||"Context")+".Consumer";case Pc:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Qc:return t=e.displayName||null,t!==null?t:Vu(e.type)||"Memo";case oa:t=e._payload,e=e._init;try{return Vu(e(t))}catch{}}return null}var Or=Array.isArray,le=Gh.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ne=Av.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Pa={pending:!1,data:null,method:null,action:null},qu=[],Ei=-1;function Ln(e){return{current:e}}function bt(e){0>Ei||(e.current=qu[Ei],qu[Ei]=null,Ei--)}function Ye(e,t){Ei++,qu[Ei]=e.current,e.current=t}var Rn=Ln(null),Jr=Ln(null),ma=Ln(null),Eo=Ln(null);function No(e,t){switch(Ye(ma,t),Ye(Jr,e),Ye(Rn,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?kh(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=kh(t),e=x1(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}bt(Rn),Ye(Rn,e)}function Pi(){bt(Rn),bt(Jr),bt(ma)}function Gu(e){var t=e.memoizedState;t!==null&&(tr._currentValue=t.memoizedState,Ye(Eo,e)),t=Rn.current;var n=x1(t,e.type);t!==n&&(Ye(Jr,e),Ye(Rn,n))}function Ao(e){Jr.current===e&&(bt(Rn),bt(Jr)),Eo.current===e&&(bt(Eo),tr._currentValue=Pa)}var au,uf;function ra(e){if(au===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);au=t&&t[1]||"",uf=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+au+e+uf}var iu=!1;function ru(e,t){if(!e||iu)return"";iu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(y){var p=y}Reflect.construct(e,[],d)}else{try{d.call()}catch(y){p=y}d=!1;try{var f=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),d=!0,new e}finally{d&&(f!==void 0?Object.defineProperty(e.prototype,"props",f):delete e.prototype.props)}}}else{try{throw Error()}catch(y){p=y}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(y){if(y&&p&&typeof y.stack=="string")return[y.stack,p.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=a.DetermineComponentFrameRoot(),l=r[0],o=r[1];if(l&&o){var s=l.split(`
`),u=o.split(`
`);for(i=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(a===s.length||i===u.length)for(a=s.length-1,i=u.length-1;1<=a&&0<=i&&s[a]!==u[i];)i--;for(;1<=a&&0<=i;a--,i--)if(s[a]!==u[i]){if(a!==1||i!==1)do if(a--,i--,0>i||s[a]!==u[i]){var c=`
`+s[a].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=a&&0<=i);break}}}finally{iu=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ra(n):""}function Lv(e,t){switch(e.tag){case 26:case 27:case 5:return ra(e.type);case 16:return ra("Lazy");case 13:return e.child!==t&&t!==null?ra("Suspense Fallback"):ra("Suspense");case 19:return ra("SuspenseList");case 0:case 15:return ru(e.type,!1);case 11:return ru(e.type.render,!1);case 1:return ru(e.type,!0);case 31:return ra("Activity");case 30:return ra("ViewTransition");default:return""}}function cf(e){try{var t="",n=null;do t+=Lv(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Yu=Object.prototype.hasOwnProperty,Ic=ot.unstable_scheduleCallback,lu=ot.unstable_cancelCallback,Hv=ot.unstable_shouldYield,Uv=ot.unstable_requestPaint,Qt=ot.unstable_now,Fv=ot.unstable_getCurrentPriorityLevel,$h=ot.unstable_ImmediatePriority,Wh=ot.unstable_UserBlockingPriority,To=ot.unstable_NormalPriority,jv=ot.unstable_LowPriority,eg=ot.unstable_IdlePriority,Vv=ot.log,qv=ot.unstable_setDisableYieldValue,hl=null,It=null;function ca(e){if(typeof Vv=="function"&&qv(e),It&&typeof It.setStrictMode=="function")try{It.setStrictMode(hl,e)}catch{}}var Xt=Math.clz32?Math.clz32:Pv,Gv=Math.log,Yv=Math.LN2;function Pv(e){return e>>>=0,e===0?32:31-(Gv(e)/Yv|0)|0}var Fl=256,jl=262144,Vl=4194304;function ja(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function es(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var i=0,r=e.suspendedLanes,l=e.pingedLanes;e=e.warmLanes;var o=a&134217727;return o!==0?(a=o&~r,a!==0?i=ja(a):(l&=o,l!==0?i=ja(l):n||(n=o&~e,n!==0&&(i=ja(n))))):(o=a&~r,o!==0?i=ja(o):l!==0?i=ja(l):n||(n=a&~e,n!==0&&(i=ja(n)))),i===0?0:t!==0&&t!==i&&(t&r)===0&&(r=i&-i,n=t&-t,r>=n||r===32&&(n&4194048)!==0)?t:i}function gl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function tg(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Xt(n),i=1<<a;t|=e[a],n&=~i}return t}function Qv(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ng(){var e=Vl;return Vl<<=1,(Vl&62914560)===0&&(Vl=4194304),e}function ou(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ml(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Iv(e,t,n,a,i,r){var l=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(n=l&~n;0<n;){var c=31-Xt(n),d=1<<c;o[c]=0,s[c]=-1;var p=u[c];if(p!==null)for(u[c]=null,c=0;c<p.length;c++){var f=p[c];f!==null&&(f.lane&=-536870913)}n&=~d}a!==0&&ag(e,a,0),r!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=r&~(l&~t))}function ag(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Xt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function ig(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Xt(n),i=1<<a;i&t|e[a]&t&&(e[a]|=t),n&=~i}}function rg(e,t){var n=t&-t;return n=(n&42)!==0?1:Xc(n),(n&(e.suspendedLanes|t))!==0?0:n}function Xc(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Zc(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function lg(){var e=Ne.p;return e!==0?e:(e=window.event,e===void 0?32:V1(e.type))}function df(e,t){var n=Ne.p;try{return Ne.p=e,t()}finally{Ne.p=n}}var Wn=Math.random().toString(36).slice(2),mt="__reactFiber$"+Wn,Ut="__reactProps$"+Wn,ir="__reactContainer$"+Wn,pf="__reactEvents$"+Wn,Xv="__reactListeners$"+Wn,Zv="__reactHandles$"+Wn,ff="__reactResources$"+Wn,vl="__reactMarker$"+Wn,Mo="__reactLoad$"+Wn;function ts(e){delete e[mt],delete e[Ut],delete e[Xv],delete e[Zv]}function Ga(e){var t;if(t=e[mt])return t;for(var n=e.parentNode;n;){if(t=n[ir]||n[mt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Dh(e);e!==null;){if(n=e[mt])return n;e=Dh(e)}return t}e=n,n=e.parentNode}return null}function rr(e){if(e=e[mt]||e[ir]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function _r(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(A(33))}function _i(e){var t=e[ff];return t||(t=e[ff]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ft(e){e[vl]=!0}function og(e){e[Mo]=void 0}var sg=new Set,ug={};function ri(e,t){Qi(e,t),Qi(e+"Capture",t)}function Qi(e,t){for(ug[e]=t,e=0;e<t.length;e++)sg.add(t[e])}var Kv=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),hf={},gf={};function Jv(e){return Yu.call(gf,e)?!0:Yu.call(hf,e)?!1:Kv.test(e)?gf[e]=!0:(hf[e]=!0,!1)}var we=!1;function mf(){var e=we;return we=!1,e}function ro(e,t,n){if(Jv(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function ql(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Vn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function qt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function cg(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function $v(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,r=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(l){n=""+l,r.call(this,l)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(l){n=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Pu(e){if(!e._valueTracker){var t=cg(e)?"checked":"value";e._valueTracker=$v(e,t,""+e[t])}}function dg(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=cg(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var Wv=/[\n"\\]/g;function rn(e){return e.replace(Wv,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Qu(e,t,n,a,i,r,l,o){e.name="",l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.type=l:e.removeAttribute("type"),t!=null?l==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+qt(t)):e.value!==""+qt(t)&&(e.value=""+qt(t)):l!=="submit"&&l!=="reset"||e.removeAttribute("value"),t!=null?l==="number"&&e.value==t?su(e,qt(e.value)):su(e,qt(t)):n!=null?su(e,qt(n)):a!=null&&e.removeAttribute("value"),i==null&&r!=null&&(e.defaultChecked=!!r),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+qt(o):e.removeAttribute("name")}function pg(e,t,n,a,i,r,l,o){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){Pu(e);return}n=n!=null?""+qt(n):"",t=t!=null?""+qt(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=o?e.checked:!!a,e.defaultChecked=!!a,l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.name=l),Pu(e)}function su(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Li(e,t,n,a){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&a&&(e[n].defaultSelected=!0)}else{for(n=""+qt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function fg(e,t,n){if(t!=null&&(t=""+qt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+qt(n):""}function hg(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(A(92));if(Or(a)){if(1<a.length)throw Error(A(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=qt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),Pu(e)}function Ii(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var eb=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function vf(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||eb.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function gg(e,t,n){if(t!=null&&typeof t!="object")throw Error(A(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",we=!0);for(var i in t)a=t[i],t.hasOwnProperty(i)&&n[i]!==a&&(vf(e,i,a),we=!0)}else for(var r in t)t.hasOwnProperty(r)&&vf(e,r,t[r])}function Kc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var tb=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),nb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function lo(e){return nb.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Dn(){}var Iu=null;function Jc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ni=null,Hi=null;function bf(e){var t=rr(e);if(t&&(e=t.stateNode)){var n=e[Ut]||null;e:switch(e=t.stateNode,t.type){case"input":if(Qu(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+rn(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var i=a[Ut]||null;if(!i)throw Error(A(90));Qu(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&dg(a)}break e;case"textarea":fg(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Li(e,!!n.multiple,t,!1)}}}var uu=!1;function mg(e,t,n){if(uu)return e(t,n);uu=!0;try{var a=e(t);return a}finally{if(uu=!1,(Ni!==null||Hi!==null)&&(gs(),Ni&&(t=Ni,e=Hi,Hi=Ni=null,bf(t),e)))for(t=0;t<e.length;t++)bf(e[t])}}function $r(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Ut]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(A(231,t,typeof n));return n}var In=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xu=!1;if(In)try{vi={},Object.defineProperty(vi,"passive",{get:function(){Xu=!0}}),window.addEventListener("test",vi,vi),window.removeEventListener("test",vi,vi)}catch{Xu=!1}var vi,da=null,$c=null,oo=null;function vg(){if(oo)return oo;var e,t=$c,n=t.length,a,i="value"in da?da.value:da.textContent,r=i.length;for(e=0;e<n&&t[e]===i[e];e++);var l=n-e;for(a=1;a<=l&&t[n-a]===i[r-a];a++);return oo=i.slice(e,1<a?1-a:void 0)}function so(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Gl(){return!0}function xf(){return!1}function zt(e){function t(n,a,i,r,l){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=r,this.target=l,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(r):r[o]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Gl:xf,this.isPropagationStopped=xf,this}return Fe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Gl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Gl)},persist:function(){},isPersistent:Gl}),t}var za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ns=zt(za),bl=Fe({},za,{view:0,detail:0}),ab=zt(bl),cu,du,Tr,as=Fe({},bl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Tr&&(Tr&&e.type==="mousemove"?(cu=e.screenX-Tr.screenX,du=e.screenY-Tr.screenY):du=cu=0,Tr=e),cu)},movementY:function(e){return"movementY"in e?e.movementY:du}}),yf=zt(as),ib=Fe({},as,{dataTransfer:0}),rb=zt(ib),lb=Fe({},bl,{relatedTarget:0}),pu=zt(lb),ob=Fe({},za,{animationName:0,elapsedTime:0,pseudoElement:0}),sb=zt(ob),ub=Fe({},za,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),cb=zt(ub),db=Fe({},za,{data:0}),wf=zt(db),pb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},fb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},hb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gb(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=hb[e])?!!t[e]:!1}function Wc(){return gb}var mb=Fe({},bl,{key:function(e){if(e.key){var t=pb[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=so(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?fb[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wc,charCode:function(e){return e.type==="keypress"?so(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?so(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),vb=zt(mb),bb=Fe({},as,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),kf=zt(bb),xb=Fe({},za,{submitter:0}),yb=zt(xb),wb=Fe({},bl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wc}),kb=zt(wb),Sb=Fe({},za,{propertyName:0,elapsedTime:0,pseudoElement:0}),Cb=zt(Sb),Eb=Fe({},as,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Nb=zt(Eb),Ab=Fe({},za,{newState:0,oldState:0,source:0}),Tb=zt(Ab),Mb=[9,13,27,32],ed=In&&"CompositionEvent"in window,Ur=null;In&&"documentMode"in document&&(Ur=document.documentMode);var Db=In&&"TextEvent"in window&&!Ur,bg=In&&(!ed||Ur&&8<Ur&&11>=Ur),Sf=" ",Cf=!1;function xg(e,t){switch(e){case"keyup":return Mb.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function yg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ai=!1;function zb(e,t){switch(e){case"compositionend":return yg(t);case"keypress":return t.which!==32?null:(Cf=!0,Sf);case"textInput":return e=t.data,e===Sf&&Cf?null:e;default:return null}}function Bb(e,t){if(Ai)return e==="compositionend"||!ed&&xg(e,t)?(e=vg(),oo=$c=da=null,Ai=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return bg&&t.locale!=="ko"?null:t.data;default:return null}}var Rb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ef(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Rb[e.type]:t==="textarea"}function wg(e,t,n,a){Ni?Hi?Hi.push(a):Hi=[a]:Ni=a,t=Jo(t,"onChange"),0<t.length&&(n=new ns("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Fr=null,Wr=null;function Ob(e){m1(e,0)}function is(e){var t=_r(e);if(dg(t))return e}function Nf(e,t){if(e==="change")return t}var kg=!1;In&&(In?(Pl="oninput"in document,Pl||(fu=document.createElement("div"),fu.setAttribute("oninput","return;"),Pl=typeof fu.oninput=="function"),Yl=Pl):Yl=!1,kg=Yl&&(!document.documentMode||9<document.documentMode));var Yl,Pl,fu;function Af(){Fr&&(Fr.detachEvent("onpropertychange",Sg),Wr=Fr=null)}function Sg(e){if(e.propertyName==="value"&&is(Wr)){var t=[];wg(t,Wr,e,Jc(e)),mg(Ob,t)}}function _b(e,t,n){e==="focusin"?(Af(),Fr=t,Wr=n,Fr.attachEvent("onpropertychange",Sg)):e==="focusout"&&Af()}function Lb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return is(Wr)}function Hb(e,t){if(e==="click")return is(t)}function Ub(e,t){if(e==="input"||e==="change")return is(t)}function Fb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Kt=typeof Object.is=="function"?Object.is:Fb;function el(e,t){if(Kt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!Yu.call(t,i)||!Kt(e[i],t[i]))return!1}return!0}function Zu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Tf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Mf(e,t){var n=Tf(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Tf(n)}}function Cg(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Cg(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Eg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Zu(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Zu(e.document)}return t}function td(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var jb=In&&"documentMode"in document&&11>=document.documentMode,Ti=null,Ku=null,jr=null,Ju=!1;function Df(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ju||Ti==null||Ti!==Zu(a)||(a=Ti,"selectionStart"in a&&td(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),jr&&el(jr,a)||(jr=a,a=Jo(Ku,"onSelect"),0<a.length&&(t=new ns("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=Ti)))}function Ua(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Mi={animationend:Ua("Animation","AnimationEnd"),animationiteration:Ua("Animation","AnimationIteration"),animationstart:Ua("Animation","AnimationStart"),transitionrun:Ua("Transition","TransitionRun"),transitionstart:Ua("Transition","TransitionStart"),transitioncancel:Ua("Transition","TransitionCancel"),transitionend:Ua("Transition","TransitionEnd")},hu={},Ng={};In&&(Ng=document.createElement("div").style,"AnimationEvent"in window||(delete Mi.animationend.animation,delete Mi.animationiteration.animation,delete Mi.animationstart.animation),"TransitionEvent"in window||delete Mi.transitionend.transition);function li(e){if(hu[e])return hu[e];if(!Mi[e])return e;var t=Mi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ng)return hu[e]=t[n];return e}var Ag=li("animationend"),Tg=li("animationiteration"),Mg=li("animationstart"),Vb=li("transitionrun"),qb=li("transitionstart"),Gb=li("transitioncancel"),Dg=li("transitionend"),zg=new Map,$u="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");$u.push("scrollEnd");function mn(e,t){zg.set(e,t),ri(t,[e])}var Yb=0;function Xn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=gn.identifierPrefix;var n=Yb++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function zf(e){if(e==null||typeof e=="string")return e;var t=null,n=Yi;if(n!==null)for(var a=0;a<n.length;a++){var i=e[n[a]];if(i!=null){if(i==="none")return"none";t=t==null?i:t+(" "+i)}}return t??e.default}function ea(e,t){return e=zf(e),t=zf(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Do=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},tn=[],Di=0,nd=0;function rs(){for(var e=Di,t=nd=Di=0;t<e;){var n=tn[t];tn[t++]=null;var a=tn[t];tn[t++]=null;var i=tn[t];tn[t++]=null;var r=tn[t];if(tn[t++]=null,a!==null&&i!==null){var l=a.pending;l===null?i.next=i:(i.next=l.next,l.next=i),a.pending=i}r!==0&&Bg(n,i,r)}}function ls(e,t,n,a){tn[Di++]=e,tn[Di++]=t,tn[Di++]=n,tn[Di++]=a,nd|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function ad(e,t,n,a){return ls(e,t,n,a),zo(e)}function oi(e,t){return ls(e,null,null,t),zo(e)}function Bg(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var i=!1,r=e.return;r!==null;)r.childLanes|=n,a=r.alternate,a!==null&&(a.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(i=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,i&&t!==null&&(i=31-Xt(n),e=r.hiddenUpdates,a=e[i],a===null?e[i]=[t]:a.push(t),t.lane=n|536870912),r):null}function zo(e){if(50<Kr)throw Kr=0,xo=null,Error(A(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var zi={};function Pb(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function _t(e,t,n,a){return new Pb(e,t,n,a)}function id(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Pn(e,t){var n=e.alternate;return n===null?(n=_t(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Rg(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function uo(e,t,n,a,i,r){var l=0;if(a=e,typeof a=="function")id(a)&&(l=1);else if(typeof a=="string")l=vy(e,n,Rn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Fu:return e=_t(31,n,t,i),e.elementType=Fu,e.lanes=r,e;case Ci:return Qa(n.children,i,r,t);case Kh:l=8,i|=24;break;case Lu:return e=_t(12,n,t,i|2),e.elementType=Lu,e.lanes=r,e;case Hu:return e=_t(13,n,t,i),e.elementType=Hu,e.lanes=r,e;case Uu:return e=_t(19,n,t,i),e.elementType=Uu,e.lanes=r,e;case Bv:case ju:return e=i|32,e=_t(30,n,t,e),e.elementType=ju,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Mn:l=10;break e;case Jh:l=9;break e;case Pc:l=11;break e;case Qc:l=14;break e;case oa:l=16,a=null;break e}l=29,n=Error(A(130,e===null?"null":typeof e,"")),a=null}return t=_t(l,n,t,i),t.elementType=e,t.type=a,t.lanes=r,t}function Qa(e,t,n,a){return e=_t(7,e,a,t),e.lanes=n,e}function gu(e,t,n){return e=_t(6,e,null,t),e.lanes=n,e}function Og(e){var t=_t(18,null,null,0);return t.stateNode=e,t}function mu(e,t,n){return t=_t(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Bf=new WeakMap;function ln(e,t){if(typeof e=="object"&&e!==null){var n=Bf.get(e);return n!==void 0?n:(t={value:e,source:t,stack:cf(t)},Bf.set(e,t),t)}return{value:e,source:t,stack:cf(t)}}var Bi=[],Ri=0,Bo=null,tl=0,nn=[],an=0,Na=null,zn=1,Bn="";function Gn(e,t){Bi[Ri++]=tl,Bi[Ri++]=Bo,Bo=e,tl=t}function _g(e,t,n){nn[an++]=zn,nn[an++]=Bn,nn[an++]=Na,Na=e;var a=zn;e=Bn;var i=32-Xt(a)-1;a&=~(1<<i),n+=1;var r=32-Xt(t)+i;if(30<r){var l=i-i%5;r=(a&(1<<l)-1).toString(32),a>>=l,i-=l,zn=1<<32-Xt(t)+i|n<<i|a,Bn=r+e}else zn=1<<r|n<<i|a,Bn=e}function os(e){e.return!==null&&(Gn(e,1),_g(e,1,0))}function rd(e){for(;e===Bo;)Bo=Bi[--Ri],Bi[Ri]=null,tl=Bi[--Ri],Bi[Ri]=null;for(;e===Na;)Na=nn[--an],nn[an]=null,Bn=nn[--an],nn[an]=null,zn=nn[--an],nn[an]=null}function Lg(e,t){nn[an++]=zn,nn[an++]=Bn,nn[an++]=Na,zn=t.id,Bn=t.overflow,Na=e}var ht=null,Ge=null,he=!1,va=null,on=!1,Wu=Error(A(519));function Aa(e){var t=Error(A(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw nl(ln(t,e)),Wu}function Rf(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[mt]=e,t[Ut]=a,n){case"dialog":ve("cancel",t),ve("close",t);break;case"iframe":case"object":case"embed":ve("load",t);break;case"video":case"audio":for(n=0;n<ll.length;n++)ve(ll[n],t);break;case"source":ve("error",t);break;case"img":case"image":case"link":ve("error",t),ve("load",t);break;case"details":ve("toggle",t);break;case"input":ve("invalid",t),pg(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":ve("invalid",t);break;case"textarea":ve("invalid",t),hg(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||b1(t.textContent,n)?(a.popover!=null&&(ve("beforetoggle",t),ve("toggle",t)),a.onScroll!=null&&ve("scroll",t),a.onScrollEnd!=null&&ve("scrollend",t),a.onClick!=null&&(t.onclick=Dn),t=!0):t=!1,t||Aa(e,!0)}function Ro(e){for(ht=e.return;ht;)switch(ht.tag){case 5:case 31:case 13:on=!1;return;case 27:case 3:on=!0;return;default:ht=ht.return}}function bi(e){if(e!==ht)return!1;if(!he)return Ro(e),he=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Hc(e.type,e.memoizedProps)),n=!n),n&&Ge&&Aa(e),Ro(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(A(317));Ge=Mh(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(A(317));Ge=Mh(e)}else t===27?(t=Ge,Ba(e.type)?(e=Vc,Vc=null,Ge=e):Ge=t):Ge=ht?sn(e.stateNode.nextSibling):null;return!0}function Ka(){Ge=ht=null,he=!1}function vu(){var e=va;return e!==null&&(Rt===null?Rt=e:Rt.push.apply(Rt,e),va=null),e}function nl(e){va===null?va=[e]:va.push(e)}var ec=Ln(null),si=null,Yn=null;function pa(e,t,n){Ye(ec,t._currentValue),t._currentValue=n}function Qn(e){e._currentValue=ec.current,bt(ec)}function co(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function tc(e,t,n,a){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var r=i.dependencies;if(r!==null){var l=i.child;r=r.firstContext;e:for(;r!==null;){var o=r;r=i;for(var s=0;s<t.length;s++)if(o.context===t[s]){r.lanes|=n,o=r.alternate,o!==null&&(o.lanes|=n),co(r.return,n,e),a||(l=null);break e}r=o.next}}else if(i.tag===18){if(l=i.return,l===null)throw Error(A(341));l.lanes|=n,r=l.alternate,r!==null&&(r.lanes|=n),co(l,n,e),l=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),co(i.return,n,e),l=i.child,l=l!==null?l.sibling:null):l=i.child;if(l!==null)l.return=i;else for(l=i;l!==null;){if(l===e){l=null;break}if(i=l.sibling,i!==null){i.return=l.return,l=i;break}l=l.return}i=l}}function Ja(e,t,n,a){e=null;for(var i=t,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var l=i.alternate;if(l===null)throw Error(A(387));if(l=l.memoizedProps,l!==null){var o=i.type;Kt(i.pendingProps.value,l.value)||(e!==null?e.push(o):e=[o])}}else if(i===Eo.current){if(l=i.alternate,l===null)throw Error(A(387));l.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(tr):e=[tr])}i=i.return}return e!==null&&tc(t,e,n,a),t.flags|=262144,e!==null}function Oo(e){for(e=e.firstContext;e!==null;){if(!Kt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function $a(e){si=e,Yn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function vt(e){return Hg(si,e)}function Ql(e,t){return si===null&&$a(e),Hg(e,t)}function Hg(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Yn===null){if(e===null)throw Error(A(308));Yn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Yn=Yn.next=t;return n}var Qb=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Ib=ot.unstable_scheduleCallback,Xb=ot.unstable_NormalPriority,at={$$typeof:Mn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ld(){return{controller:new Qb,data:new Map,refCount:0}}function xl(e){e.refCount--,e.refCount===0&&Ib(Xb,function(){e.controller.abort()})}function Of(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var Lr=null;function Zb(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Vr=null,nc=0,Wa=0,Ui=null;function Kb(e,t){if(Vr===null){var n=Vr=[];nc=0,Wa=Od(),Ui={status:"pending",value:void 0,then:function(a){n.push(a)}}}return nc++,t.then(_f,_f),t}function _f(){if(--nc===0&&(Lr=null,Vr!==null)){Ui!==null&&(Ui.status="fulfilled");var e=Vr;Vr=null,Wa=0,Ui=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Jb(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var i=0;i<n.length;i++)(0,n[i])(t)},function(i){for(a.status="rejected",a.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var Lf=le.S;le.S=function(e,t){if(t1=Qt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Kb(e,t),Lr!==null)for(var n=$i;n!==null;)Of(n,Lr),n=n.next;if(n=e.types,n!==null){for(var a=$i;a!==null;)Of(a,n),a=a.next;if(Wa!==0){a=Lr,a===null&&(a=Lr=[]);for(var i=0;i<n.length;i++){var r=n[i];a.indexOf(r)===-1&&a.push(r)}}}Lf!==null&&Lf(e,t)};var Ia=Ln(null);function od(){var e=Ia.current;return e!==null?e:Ue.pooledCache}function po(e,t){t===null?Ye(Ia,Ia.current):Ye(Ia,t.pool)}function Ug(){var e=od();return e===null?null:{parent:at._currentValue,pool:e}}var lr=Error(A(460)),sd=Error(A(474)),ss=Error(A(542)),_o={then:function(){}};function Hf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Fg(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Dn,Dn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Ff(e),e===void 0&&!("reason"in t)?Error(A(600)):e;default:if(typeof t.status=="string")t.then(Dn,Dn);else{if(e=Ue,e!==null&&100<e.shellSuspendCounter)throw Error(A(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=a}},function(a){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Ff(e),e}throw Xa=t,lr}}function Va(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Xa=n,lr):n}}var Xa=null;function Uf(){if(Xa===null)throw Error(A(459));var e=Xa;return Xa=null,e}function Ff(e){if(e===lr||e===ss)throw Error(A(483))}var Fi=null,al=0;function Il(e){var t=al;return al+=1,Fi===null&&(Fi=[]),Fg(Fi,e,t)}function ia(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Xl(e,t){throw t.$$typeof===zv?Error(A(525)):(e=Object.prototype.toString.call(t),Error(A(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function jg(e){function t(g,h){if(e){var m=g.deletions;m===null?(g.deletions=[h],g.flags|=16):m.push(h)}}function n(g,h){if(!e)return null;for(;h!==null;)t(g,h),h=h.sibling;return null}function a(g){for(var h=new Map;g!==null;)g.key===null?h.set(g.index,g):h.set(g.key,g),g=g.sibling;return h}function i(g,h){return g=Pn(g,h),g.index=0,g.sibling=null,g}function r(g,h,m){return g.index=m,e?(m=g.alternate,m!==null?(m=m.index,m<h?(g.flags|=2,h):m):(g.flags|=134217730,h)):(g.flags|=1048576,h)}function l(g){return e&&g.alternate===null&&(g.flags|=134217730),g}function o(g,h,m,b){return h===null||h.tag!==6?(h=gu(m,g.mode,b),h.return=g,h):(h=i(h,m),h.return=g,h)}function s(g,h,m,b){var k=m.type;return k===Ci?(g=c(g,h,m.props.children,b,m.key),ia(g,m),g):h!==null&&(h.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===oa&&Va(k)===h.type)?(h=i(h,m.props),ia(h,m),h.return=g,h):(h=uo(m.type,m.key,m.props,null,g.mode,b),ia(h,m),h.return=g,h)}function u(g,h,m,b){return h===null||h.tag!==4||h.stateNode.containerInfo!==m.containerInfo||h.stateNode.implementation!==m.implementation?(h=mu(m,g.mode,b),h.return=g,h):(h=i(h,m.children||[]),h.return=g,h)}function c(g,h,m,b,k){return h===null||h.tag!==7?(h=Qa(m,g.mode,b,k),h.return=g,h):(h=i(h,m),h.return=g,h)}function d(g,h,m){if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return h=gu(""+h,g.mode,m),h.return=g,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Ul:return m=uo(h.type,h.key,h.props,null,g.mode,m),ia(m,h),m.return=g,m;case Rr:return h=mu(h,g.mode,m),h.return=g,h;case oa:return h=Va(h),d(g,h,m)}if(Or(h)||Ar(h))return h=Qa(h,g.mode,m,null),h.return=g,h;if(typeof h.then=="function")return d(g,Il(h),m);if(h.$$typeof===Mn)return d(g,Ql(g,h),m);Xl(g,h)}return null}function p(g,h,m,b){var k=h!==null?h.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return k!==null?null:o(g,h,""+m,b);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Ul:return m.key===k?s(g,h,m,b):null;case Rr:return m.key===k?u(g,h,m,b):null;case oa:return m=Va(m),p(g,h,m,b)}if(Or(m)||Ar(m))return k!==null?null:c(g,h,m,b,null);if(typeof m.then=="function")return p(g,h,Il(m),b);if(m.$$typeof===Mn)return p(g,h,Ql(g,m),b);Xl(g,m)}return null}function f(g,h,m,b,k){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return g=g.get(m)||null,o(h,g,""+b,k);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Ul:return g=g.get(b.key===null?m:b.key)||null,s(h,g,b,k);case Rr:return g=g.get(b.key===null?m:b.key)||null,u(h,g,b,k);case oa:return b=Va(b),f(g,h,m,b,k)}if(Or(b)||Ar(b))return g=g.get(m)||null,c(h,g,b,k,null);if(typeof b.then=="function")return f(g,h,m,Il(b),k);if(b.$$typeof===Mn)return f(g,h,m,Ql(h,b),k);Xl(h,b)}return null}function y(g,h,m,b){for(var k=null,N=null,z=h,O=h=0,q=null;z!==null&&O<m.length;O++){z.index>O?(q=z,z=null):q=z.sibling;var F=p(g,z,m[O],b);if(F===null){z===null&&(z=q);break}e&&z&&F.alternate===null&&t(g,z),h=r(F,h,O),N===null?k=F:N.sibling=F,N=F,z=q}if(O===m.length)return n(g,z),he&&Gn(g,O),k;if(z===null){for(;O<m.length;O++)z=d(g,m[O],b),z!==null&&(h=r(z,h,O),N===null?k=z:N.sibling=z,N=z);return he&&Gn(g,O),k}for(z=a(z);O<m.length;O++)q=f(z,g,O,m[O],b),q!==null&&(e&&(F=q.alternate,F!==null&&z.delete(F.key===null?O:F.key)),h=r(q,h,O),N===null?k=q:N.sibling=q,N=q);return e&&z.forEach(function(X){return t(g,X)}),he&&Gn(g,O),k}function x(g,h,m,b){if(m==null)throw Error(A(151));for(var k=null,N=null,z=h,O=h=0,q=null,F=m.next();z!==null&&!F.done;O++,F=m.next()){z.index>O?(q=z,z=null):q=z.sibling;var X=p(g,z,F.value,b);if(X===null){z===null&&(z=q);break}e&&z&&X.alternate===null&&t(g,z),h=r(X,h,O),N===null?k=X:N.sibling=X,N=X,z=q}if(F.done)return n(g,z),he&&Gn(g,O),k;if(z===null){for(;!F.done;O++,F=m.next())F=d(g,F.value,b),F!==null&&(h=r(F,h,O),N===null?k=F:N.sibling=F,N=F);return he&&Gn(g,O),k}for(z=a(z);!F.done;O++,F=m.next())F=f(z,g,O,F.value,b),F!==null&&(e&&(q=F.alternate,q!==null&&z.delete(q.key===null?O:q.key)),h=r(F,h,O),N===null?k=F:N.sibling=F,N=F);return e&&z.forEach(function(H){return t(g,H)}),he&&Gn(g,O),k}function C(g,h,m,b){if(typeof m=="object"&&m!==null&&m.type===Ci&&m.key===null&&m.props.ref===void 0&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Ul:e:{for(var k=m.key;h!==null;){if(h.key===k){if(k=m.type,k===Ci){if(h.tag===7){n(g,h.sibling),b=i(h,m.props.children),ia(b,m),b.return=g,g=b;break e}}else if(h.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===oa&&Va(k)===h.type){n(g,h.sibling),b=i(h,m.props),ia(b,m),b.return=g,g=b;break e}n(g,h);break}else t(g,h);h=h.sibling}m.type===Ci?(b=Qa(m.props.children,g.mode,b,m.key),ia(b,m),b.return=g,g=b):(b=uo(m.type,m.key,m.props,null,g.mode,b),ia(b,m),b.return=g,g=b)}return l(g);case Rr:e:{for(k=m.key;h!==null;){if(h.key===k)if(h.tag===4&&h.stateNode.containerInfo===m.containerInfo&&h.stateNode.implementation===m.implementation){n(g,h.sibling),b=i(h,m.children||[]),b.return=g,g=b;break e}else{n(g,h);break}else t(g,h);h=h.sibling}b=mu(m,g.mode,b),b.return=g,g=b}return l(g);case oa:return m=Va(m),C(g,h,m,b)}if(Or(m))return y(g,h,m,b);if(Ar(m)){if(k=Ar(m),typeof k!="function")throw Error(A(150));return m=k.call(m),x(g,h,m,b)}if(typeof m.then=="function")return C(g,h,Il(m),b);if(m.$$typeof===Mn)return C(g,h,Ql(g,m),b);Xl(g,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,h!==null&&h.tag===6?(n(g,h.sibling),b=i(h,m),b.return=g,g=b):(n(g,h),b=gu(m,g.mode,b),b.return=g,g=b),l(g)):n(g,h)}return function(g,h,m,b){try{al=0;var k=C(g,h,m,b);return Fi=null,k}catch(z){if(z===lr||z===ss)throw z;var N=_t(29,z,null,g.mode);return N.lanes=b,N.return=g,N}finally{}}}var ei=jg(!0),Vg=jg(!1),sa=!1;function ud(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ac(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ba(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function xa(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Ee&2)!==0){var i=a.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),a.pending=t,t=zo(e),Bg(e,null,n),t}return ls(e,a,t,n),zo(e)}function qr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,ig(e,n)}}function bu(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var l={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?i=r=l:r=r.next=l,n=n.next}while(n!==null);r===null?i=r=t:r=r.next=t}else i=r=t;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ic=!1;function Gr(){if(ic){var e=Ui;if(e!==null)throw e}}function Yr(e,t,n,a){ic=!1;var i=e.updateQueue;sa=!1;var r=i.firstBaseUpdate,l=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var s=o,u=s.next;s.next=null,l===null?r=u:l.next=u,l=s;var c=e.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==l&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=s))}if(r!==null){var d=i.baseState;l=0,c=u=s=null,o=r;do{var p=o.lane&-536870913,f=p!==o.lane;if(f?(xe&p)===p:(a&p)===p){p!==0&&p===Wa&&(ic=!0),c!==null&&(c=c.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var y=e,x=o;p=t;var C=n;switch(x.tag){case 1:if(y=x.payload,typeof y=="function"){d=y.call(C,d,p);break e}d=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=x.payload,p=typeof y=="function"?y.call(C,d,p):y,p==null)break e;d=Fe({},d,p);break e;case 2:sa=!0}}p=o.callback,p!==null&&(e.flags|=64,f&&(e.flags|=8192),f=i.callbacks,f===null?i.callbacks=[p]:f.push(p))}else f={lane:p,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=f,s=d):c=c.next=f,l|=p;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;f=o,o=f.next,f.next=null,i.lastBaseUpdate=f,i.shared.pending=null}}while(!0);c===null&&(s=d),i.baseState=s,i.firstBaseUpdate=u,i.lastBaseUpdate=c,r===null&&(i.shared.lanes=0),Da|=l,e.lanes=l,e.memoizedState=d}}function qg(e,t){if(typeof e!="function")throw Error(A(191,e));e.call(t)}function Gg(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)qg(n[e],t)}var Ta=Ln(null),Lo=Ln(0);function jf(e,t){e=$n,Ye(Lo,e),Ye(Ta,t),$n=e|t.baseLanes}function rc(){Ye(Lo,$n),Ye(Ta,Ta.current)}function cd(){$n=Lo.current,bt(Ta),bt(Lo)}var wt=Ln(null),Et=null;function ya(e){var t=e.alternate;Ye(xt,xt.current&1),Ye(wt,e),Et===null&&(t===null||Ta.current!==null||t.memoizedState!==null)&&(Et=e)}function lc(e){Ye(xt,xt.current),Ye(wt,e),Et===null&&(Et=e)}function Yg(e){e.tag===22?(Ye(xt,xt.current),Ye(wt,e),Et===null&&(Et=e)):wa()}function wa(){Ye(xt,xt.current),Ye(wt,wt.current)}function Gt(e){bt(wt),Et===e&&(Et=null),bt(xt)}var xt=Ln(0);function il(e,t){Ye(wt,wt.current),Ye(xt,t)}function dd(e){bt(xt),bt(wt),Et===e&&(Et=null)}function Ho(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||jc(n)||Ud(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Zn=0,de=null,_e=null,nt=null,Uo=!1,ji=!1,ti=!1,Fo=0,rl=0,Vi=null,$b=0;function Ke(){throw Error(A(321))}function pd(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Kt(e[n],t[n]))return!1;return!0}function fd(e,t,n,a,i,r){return Zn=r,de=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,le.H=e===null||e.memoizedState===null?wm:km,ti=!1,r=n(a,i),ti=!1,ji&&(r=Qg(t,n,a,i)),Pg(e),r}function Pg(e){le.H=jo;var t=_e!==null&&_e.next!==null;if(Zn=0,nt=_e=de=null,Uo=!1,rl=0,Vi=null,t)throw Error(A(300));e===null||it||(e=e.dependencies,e!==null&&Oo(e)&&(it=!0))}function Qg(e,t,n,a){de=e;var i=0;do{if(ji&&(Vi=null),rl=0,ji=!1,25<=i)throw Error(A(301));if(i+=1,nt=_e=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}le.H=lx,r=t(n,a)}while(ji);return r}function Wb(){var e=le.H,t=e.useState()[0];return t=typeof t.then=="function"?yl(t):t,e=e.useState()[0],(_e!==null?_e.memoizedState:null)!==e&&(de.flags|=1024),t}function hd(){var e=Fo!==0;return Fo=0,e}function gd(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function md(e){if(Uo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Uo=!1}Zn=0,nt=_e=de=null,ji=!1,rl=Fo=0,Vi=null}function Dt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nt===null?de.memoizedState=nt=e:nt=nt.next=e,nt}function We(){if(_e===null){var e=de.alternate;e=e!==null?e.memoizedState:null}else e=_e.next;var t=nt===null?de.memoizedState:nt.next;if(t!==null)nt=t,_e=e;else{if(e===null)throw de.alternate===null?Error(A(467)):Error(A(310));_e=e,e={memoizedState:_e.memoizedState,baseState:_e.baseState,baseQueue:_e.baseQueue,queue:_e.queue,next:null},nt===null?de.memoizedState=nt=e:nt=nt.next=e}return nt}function us(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function yl(e){var t=rl;return rl+=1,Vi===null&&(Vi=[]),e=Fg(Vi,e,t),t=de,(nt===null?t.memoizedState:nt.next)===null&&(t=t.alternate,le.H=t===null||t.memoizedState===null?wm:km),e}function cs(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return yl(e);if(e.$$typeof===Ov)return;if(e.$$typeof===Mn)return vt(e)}throw Error(A(438,String(e)))}function vd(e){var t=null,n=de.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=de.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=us(),de.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=Rv;return t.index++,n}function Kn(e,t){return typeof t=="function"?t(e):t}function fo(e){var t=We();return bd(t,_e,e)}function bd(e,t,n){var a=e.queue;if(a===null)throw Error(A(311));a.lastRenderedReducer=n;var i=e.baseQueue,r=a.pending;if(r!==null){if(i!==null){var l=i.next;i.next=r.next,r.next=l}t.baseQueue=i=r,a.pending=null}if(r=e.baseState,i===null)e.memoizedState=r;else{t=i.next;var o=l=null,s=null,u=t,c=!1;do{var d=u.lane&-536870913;if(d!==u.lane?(xe&d)===d:(Zn&d)===d){var p=u.revertLane;if(p===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),d===Wa&&(c=!0);else if((Zn&p)===p){u=u.next,p===Wa&&(c=!0);continue}else d={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(o=s=d,l=r):s=s.next=d,de.lanes|=p,Da|=p;d=u.action,ti&&n(r,d),r=u.hasEagerState?u.eagerState:n(r,d)}else p={lane:d,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(o=s=p,l=r):s=s.next=p,de.lanes|=d,Da|=d;u=u.next}while(u!==null&&u!==t);if(s===null?l=r:s.next=o,!Kt(r,e.memoizedState)&&(it=!0,c&&(n=Ui,n!==null)))throw n;e.memoizedState=r,e.baseState=l,e.baseQueue=s,a.lastRenderedState=r}return i===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function xu(e){var t=We(),n=t.queue;if(n===null)throw Error(A(311));n.lastRenderedReducer=e;var a=n.dispatch,i=n.pending,r=t.memoizedState;if(i!==null){n.pending=null;var l=i=i.next;do r=e(r,l.action),l=l.next;while(l!==i);Kt(r,t.memoizedState)||(it=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),n.lastRenderedState=r}return[r,a]}function Ig(e,t,n){var a=de,i=We(),r=he;if(r){if(n===void 0)throw Error(A(407));n=n()}else n=t();var l=!Kt((_e||i).memoizedState,n);if(l&&(i.memoizedState=n,it=!0),i=i.queue,xd(Kg.bind(null,a,i,e),[e]),e=i.getSnapshot!==t||l||nt!==null&&(nt.memoizedState.tag&1)!==0,Xi(e?9:8,{destroy:void 0},Zg.bind(null,a,i,n,t),null),e){if(a.flags|=2048,Ue===null)throw Error(A(349));r||(Zn&127)!==0||Xg(a,t,n)}return n}function Xg(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=de.updateQueue,t===null?(t=us(),de.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Zg(e,t,n,a){t.value=n,t.getSnapshot=a,Jg(t)&&$g(e)}function Kg(e,t,n){return n(function(){Jg(t)&&$g(e)})}function Jg(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Kt(e,n)}catch{return!0}}function $g(e){var t=oi(e,2);t!==null&&Lt(t,e,2)}function oc(e){var t=Dt();if(typeof e=="function"){var n=e;if(e=n(),ti){ca(!0);try{n()}finally{ca(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kn,lastRenderedState:e},t}function Wg(e,t,n,a){return e.baseState=n,bd(e,_e,typeof a=="function"?a:Kn)}function ex(e,t,n,a,i){if(ps(e))throw Error(A(485));if(e=t.action,e!==null){var r={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(l){r.listeners.push(l)}};le.T!==null?n(!0):r.isTransition=!1,a(r),n=t.pending,n===null?(r.next=t.pending=r,em(t,r)):(r.next=n.next,t.pending=n.next=r)}}function em(e,t){var n=t.action,a=t.payload,i=e.state;if(t.isTransition){var r=le.T,l={};l.types=r!==null?r.types:null,le.T=l;try{var o=n(i,a),s=le.S;s!==null&&s(l,o),Vf(e,t,o)}catch(u){sc(e,t,u)}finally{r!==null&&l.types!==null&&(r.types=l.types),le.T=r}}else try{r=n(i,a),Vf(e,t,r)}catch(u){sc(e,t,u)}}function Vf(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){qf(e,t,a)},function(a){return sc(e,t,a)}):qf(e,t,n)}function qf(e,t,n){t.status="fulfilled",t.value=n,tm(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,em(e,n)))}function sc(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,tm(t),t=t.next;while(t!==a)}e.action=null}function tm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function nm(e,t){return t}function Gf(e,t){if(he){var n=Ue.formState;if(n!==null){e:{var a=de;if(he){if(Ge){t:{for(var i=Ge,r=on;i.nodeType!==8;){if(!r){i=null;break t}if(i=sn(i.nextSibling),i===null){i=null;break t}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){Ge=sn(i.nextSibling),a=i.data==="F!";break e}}Aa(a)}a=!1}a&&(t=n[0])}}return n=Dt(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:nm,lastRenderedState:t},n.queue=a,n=bm.bind(null,de,a),a.dispatch=n,a=oc(!1),r=Sd.bind(null,de,!1,a.queue),a=Dt(),i={state:t,dispatch:null,action:e,pending:null},a.queue=i,n=ex.bind(null,de,i,r,n),i.dispatch=n,a.memoizedState=e,[t,n,!1]}function Yf(e){var t=We();return am(t,_e,e)}function am(e,t,n){if(t=bd(e,t,nm)[0],e=fo(Kn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=yl(t)}catch(l){throw l===lr?ss:l}else a=t;t=We();var i=t.queue,r=i.dispatch;return n!==t.memoizedState&&(de.flags|=2048,Xi(9,{destroy:void 0},tx.bind(null,i,n),null)),[a,r,e]}function tx(e,t){e.action=t}function Pf(e){var t=We(),n=_e;if(n!==null)return am(t,n,e);We(),t=t.memoizedState,n=We();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function Xi(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=de.updateQueue,t===null&&(t=us(),de.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function im(){return We().memoizedState}function ho(e,t,n,a){var i=Dt();de.flags|=e,i.memoizedState=Xi(1|t,{destroy:void 0},n,a===void 0?null:a)}function ds(e,t,n,a){var i=We();a=a===void 0?null:a;var r=i.memoizedState.inst;_e!==null&&a!==null&&pd(a,_e.memoizedState.deps)?i.memoizedState=Xi(t,r,n,a):(de.flags|=e,i.memoizedState=Xi(1|t,r,n,a))}function Qf(e,t){ho(8390656,8,e,t)}function xd(e,t){ds(2048,8,e,t)}function nx(e){de.flags|=4;var t=de.updateQueue;if(t===null)t=us(),de.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function rm(e){var t=We().memoizedState;return nx({ref:t,nextImpl:e}),function(){if((Ee&2)!==0)throw Error(A(440));return t.impl.apply(void 0,arguments)}}function lm(e,t){return ds(4,2,e,t)}function om(e,t){return ds(4,4,e,t)}function sm(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function um(e,t,n){n=n!=null?n.concat([e]):null,ds(4,4,sm.bind(null,t,e),n)}function yd(){}function cm(e,t){var n=We();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&pd(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function dm(e,t){var n=We();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&pd(t,a[1]))return a[0];if(a=e(),ti){ca(!0);try{e()}finally{ca(!1)}}return n.memoizedState=[a,t],a}function wd(e,t,n){return n===void 0||(Zn&1073741824)!==0&&(xe&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=a1(),de.lanes|=e,Da|=e,n)}function pm(e,t,n,a){return Kt(n,t)?n:Ta.current!==null?(e=wd(e,n,a),Kt(e,t)||(it=!0),e):(Zn&106)===0||(Zn&1073741824)!==0&&(xe&261930)===0?(it=!0,e.memoizedState=n):(e=a1(),de.lanes|=e,Da|=e,t)}function fm(e,t,n,a,i){var r=Ne.p;Ne.p=r!==0&&8>r?r:8;var l=le.T,o={};o.types=l!==null?l.types:null,le.T=o,Sd(e,!1,t,n);try{var s=i(),u=le.S;if(u!==null&&u(o,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=Jb(s,a);Pr(e,t,c,Zt(e))}else Pr(e,t,a,Zt(e))}catch(d){Pr(e,t,{then:function(){},status:"rejected",reason:d},Zt())}finally{Ne.p=r,l!==null&&o.types!==null&&(l.types=o.types),le.T=l}}function ax(){}function uc(e,t,n,a){if(e.tag!==5)throw Error(A(476));var i=hm(e).queue;fm(e,i,t,Pa,n===null?ax:function(){return gm(e),n(a)})}function hm(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Pa,baseState:Pa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kn,lastRenderedState:Pa},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function gm(e){var t=hm(e);t.next===null&&(t=e.alternate.memoizedState),Pr(e,t.next.queue,{},Zt())}function kd(){return vt(tr)}function mm(){return We().memoizedState}function vm(){return We().memoizedState}function ix(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Zt();e=ba(n);var a=xa(t,e,n);a!==null&&(Lt(a,t,n),qr(a,t,n)),t={cache:ld()},e.payload=t;return}t=t.return}}function rx(e,t,n){var a=Zt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ps(e)?xm(t,n):(n=ad(e,t,n,a),n!==null&&(Lt(n,e,a),ym(n,t,a)))}function bm(e,t,n){var a=Zt();Pr(e,t,n,a)}function Pr(e,t,n,a){var i={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(ps(e))xm(t,i);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var l=t.lastRenderedState,o=r(l,n);if(i.hasEagerState=!0,i.eagerState=o,Kt(o,l))return ls(e,t,i,0),Ue===null&&rs(),!1}catch{}finally{}if(n=ad(e,t,i,a),n!==null)return Lt(n,e,a),ym(n,t,a),!0}return!1}function Sd(e,t,n,a){if(a={lane:2,revertLane:Od(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ps(e)){if(t)throw Error(A(479))}else t=ad(e,n,a,2),t!==null&&Lt(t,e,2)}function ps(e){var t=e.alternate;return e===de||t!==null&&t===de}function xm(e,t){ji=Uo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ym(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,ig(e,n)}}var jo={readContext:vt,use:cs,useCallback:Ke,useContext:Ke,useEffect:Ke,useImperativeHandle:Ke,useLayoutEffect:Ke,useInsertionEffect:Ke,useMemo:Ke,useReducer:Ke,useRef:Ke,useState:Ke,useDebugValue:Ke,useDeferredValue:Ke,useTransition:Ke,useSyncExternalStore:Ke,useId:Ke,useHostTransitionStatus:Ke,useFormState:Ke,useActionState:Ke,useOptimistic:Ke,useMemoCache:Ke,useCacheRefresh:Ke,useEffectEvent:Ke},wm={readContext:vt,use:cs,useCallback:function(e,t){return Dt().memoizedState=[e,t===void 0?null:t],e},useContext:vt,useEffect:Qf,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,ho(4194308,4,sm.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ho(4194308,4,e,t)},useInsertionEffect:function(e,t){ho(4,2,e,t)},useMemo:function(e,t){var n=Dt();t=t===void 0?null:t;var a=e();if(ti){ca(!0);try{e()}finally{ca(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=Dt();if(n!==void 0){var i=n(t);if(ti){ca(!0);try{n(t)}finally{ca(!1)}}}else i=t;return a.memoizedState=a.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},a.queue=e,e=e.dispatch=rx.bind(null,de,e),[a.memoizedState,e]},useRef:function(e){var t=Dt();return e={current:e},t.memoizedState=e},useState:function(e){e=oc(e);var t=e.queue,n=bm.bind(null,de,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:yd,useDeferredValue:function(e,t){var n=Dt();return wd(n,e,t)},useTransition:function(){var e=oc(!1);return e=fm.bind(null,de,e.queue,!0,!1),Dt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=de,i=Dt();if(he){if(n===void 0)throw Error(A(407));n=n()}else{if(n=t(),Ue===null)throw Error(A(349));(xe&127)!==0||Xg(a,t,n)}i.memoizedState=n;var r={value:n,getSnapshot:t};return i.queue=r,Qf(Kg.bind(null,a,r,e),[e]),a.flags|=2048,Xi(9,{destroy:void 0},Zg.bind(null,a,r,n,t),null),n},useId:function(){var e=Dt(),t=Ue.identifierPrefix;if(he){var n=Bn,a=zn;n=(a&~(1<<32-Xt(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Fo++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=$b++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:kd,useFormState:Gf,useActionState:Gf,useOptimistic:function(e){var t=Dt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Sd.bind(null,de,!0,n),n.dispatch=t,[e,t]},useMemoCache:vd,useCacheRefresh:function(){return Dt().memoizedState=ix.bind(null,de)},useEffectEvent:function(e){var t=Dt(),n={impl:e};return t.memoizedState=n,function(){if((Ee&2)!==0)throw Error(A(440));return n.impl.apply(void 0,arguments)}}},km={readContext:vt,use:cs,useCallback:cm,useContext:vt,useEffect:xd,useImperativeHandle:um,useInsertionEffect:lm,useLayoutEffect:om,useMemo:dm,useReducer:fo,useRef:im,useState:function(){return fo(Kn)},useDebugValue:yd,useDeferredValue:function(e,t){var n=We();return pm(n,_e.memoizedState,e,t)},useTransition:function(){var e=fo(Kn)[0],t=We().memoizedState;return[typeof e=="boolean"?e:yl(e),t]},useSyncExternalStore:Ig,useId:mm,useHostTransitionStatus:kd,useFormState:Yf,useActionState:Yf,useOptimistic:function(e,t){var n=We();return Wg(n,_e,e,t)},useMemoCache:vd,useCacheRefresh:vm,useEffectEvent:rm},lx={readContext:vt,use:cs,useCallback:cm,useContext:vt,useEffect:xd,useImperativeHandle:um,useInsertionEffect:lm,useLayoutEffect:om,useMemo:dm,useReducer:xu,useRef:im,useState:function(){return xu(Kn)},useDebugValue:yd,useDeferredValue:function(e,t){var n=We();return _e===null?wd(n,e,t):pm(n,_e.memoizedState,e,t)},useTransition:function(){var e=xu(Kn)[0],t=We().memoizedState;return[typeof e=="boolean"?e:yl(e),t]},useSyncExternalStore:Ig,useId:mm,useHostTransitionStatus:kd,useFormState:Pf,useActionState:Pf,useOptimistic:function(e,t){var n=We();return _e!==null?Wg(n,_e,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:vd,useCacheRefresh:vm,useEffectEvent:rm};function yu(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:Fe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var cc={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Zt(),i=ba(a);i.payload=t,n!=null&&(i.callback=n),t=xa(e,i,a),t!==null&&(Lt(t,e,a),qr(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Zt(),i=ba(a);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=xa(e,i,a),t!==null&&(Lt(t,e,a),qr(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Zt(),a=ba(n);a.tag=2,t!=null&&(a.callback=t),t=xa(e,a,n),t!==null&&(Lt(t,e,n),qr(t,e,n))}};function If(e,t,n,a,i,r,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,r,l):t.prototype&&t.prototype.isPureReactComponent?!el(n,a)||!el(i,r):!0}function Xf(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&cc.enqueueReplaceState(t,t.state,null)}function ni(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=Fe({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}function Sm(e){Do(e)}function Cm(e){console.error(e)}function Em(e){Do(e)}function Vo(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Zf(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function dc(e,t,n){return n=ba(n),n.tag=3,n.payload={element:null},n.callback=function(){Vo(e,t)},n}function Nm(e){return e=ba(e),e.tag=3,e}function Am(e,t,n,a){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=a.value;e.payload=function(){return i(r)},e.callback=function(){Zf(t,n,a)}}var l=n.stateNode;l!==null&&typeof l.componentDidCatch=="function"&&(e.callback=function(){Zf(t,n,a),typeof i!="function"&&(ka===null?ka=new Set([this]):ka.add(this));var o=a.stack;this.componentDidCatch(a.value,{componentStack:o!==null?o:""})})}function ox(e,t,n,a,i){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&Ja(t,n,i,!0),n=wt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Et===null?Zo():n.alternate===null&&Je===0&&(Je=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===_o?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Au(e,a,i)),!1;case 22:return n.flags|=65536,a===_o?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Au(e,a,i)),!1}throw Error(A(435,n.tag))}return Au(e,a,i),Zo(),!1}if(he)return t=wt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,a!==Wu&&(e=Error(A(422),{cause:a}),nl(ln(e,n)))):(a!==Wu&&(t=Error(A(423),{cause:a}),nl(ln(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,a=ln(a,n),i=dc(e.stateNode,a,i),bu(e,i),Je!==4&&(Je=2)),!1;var r=Error(A(520),{cause:a});if(r=ln(r,n),Zr===null?Zr=[r]:Zr.push(r),Je!==4&&(Je=2),t===null)return!0;a=ln(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=dc(n.stateNode,a,e),bu(n,e),!1;case 1:if(t=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(ka===null||!ka.has(r))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Nm(i),Am(i,e,n,a),bu(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Cd=Error(A(461)),it=!1;function rt(e,t,n,a){t.child=e===null?Vg(t,null,n,a):ei(t,e.child,n,a)}function Kf(e,t,n,a,i){n=n.render;var r=t.ref;if("ref"in a){var l={};for(var o in a)o!=="ref"&&(l[o]=a[o])}else l=a;return $a(t),a=fd(e,t,n,l,r,i),o=hd(),e!==null&&!it?(gd(e,t,i),Jn(e,t,i)):(he&&o&&os(t),t.flags|=1,rt(e,t,a,i),t.child)}function Jf(e,t,n,a,i){if(e===null){var r=n.type;return typeof r=="function"&&!id(r)&&r.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=r,Tm(e,t,r,a,i)):(e=uo(n.type,null,a,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!Nd(e,i)){var l=r.memoizedProps;if(n=n.compare,n=n!==null?n:el,n(l,a)&&e.ref===t.ref)return Jn(e,t,i)}return t.flags|=1,e=Pn(r,a),e.ref=t.ref,e.return=t,t.child=e}function Tm(e,t,n,a,i){if(e!==null){var r=e.memoizedProps;if(el(r,a)&&e.ref===t.ref)if(it=!1,t.pendingProps=a=r,Nd(e,i))(e.flags&131072)!==0&&(it=!0);else return t.lanes=e.lanes,Jn(e,t,i)}return pc(e,t,n,a,i)}function Mm(e,t,n,a){var i=a.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|n:n,e!==null){for(a=t.child=e.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~r}else a=0,t.child=null;return $f(e,t,r,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&po(t,r!==null?r.cachePool:null),r!==null?jf(t,r):rc(),Yg(t);else return a=t.lanes=536870912,$f(e,t,r!==null?r.baseLanes|n:n,n,a)}else r!==null?(po(t,r.cachePool),jf(t,r),wa(),t.memoizedState=null):(e!==null&&po(t,null),rc(),wa());return rt(e,t,i,n),t.child}function Qr(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function $f(e,t,n,a,i){var r=od();return r=r===null?null:{parent:at._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&po(t,null),rc(),Yg(t),e!==null&&Ja(e,t,a,!0),t.childLanes=i,null}function go(e,t){return t=fs({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Wf(e,t,n){return ei(t,e.child,null,n),e=go(t,t.pendingProps),e.flags|=2,Gt(t),t.memoizedState=null,e}function sx(e,t,n){var a=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(he){if(a.mode==="hidden")return e=go(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Qr(null,e);if(lc(t),(e=Ge)?(e=M1(e,on),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Na!==null?{id:zn,overflow:Bn}:null,retryLane:536870912,hydrationErrors:null},n=Og(e),n.return=t,t.child=n,ht=t,Ge=null)):e=null,e===null)throw Aa(t);return t.lanes=536870912,null}return go(t,a)}var r=e.memoizedState;if(r!==null){var l=r.dehydrated;if(lc(t),i)if(t.flags&256)t.flags&=-257,t=Wf(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(A(558));else if(it||Ja(e,t,n,!1),i=(n&e.childLanes)!==0,it||i){if(Ta.current===null){if(a=Ue,a!==null&&(l=rg(a,n),l!==0&&l!==r.retryLane))throw r.retryLane=l,oi(e,l),Lt(a,e,l),Cd;Zo()}t=Wf(e,t,n)}else e=r.treeContext,Ge=sn(l.nextSibling),ht=t,he=!0,va=null,on=!1,e!==null&&Lg(t,e),t=go(t,a),t.flags|=134221824;return t}return e=Pn(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function yi(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(A(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function pc(e,t,n,a,i){return $a(t),n=fd(e,t,n,a,void 0,i),a=hd(),e!==null&&!it?(gd(e,t,i),Jn(e,t,i)):(he&&a&&os(t),t.flags|=1,rt(e,t,n,i),t.child)}function eh(e,t,n,a,i,r){return $a(t),t.updateQueue=null,n=Qg(t,a,n,i),Pg(e),a=hd(),e!==null&&!it?(gd(e,t,r),Jn(e,t,r)):(he&&a&&os(t),t.flags|=1,rt(e,t,n,r),t.child)}function th(e,t,n,a,i){if($a(t),t.stateNode===null){var r=zi,l=n.contextType;typeof l=="object"&&l!==null&&(r=vt(l)),r=new n(a,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=cc,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=a,r.state=t.memoizedState,r.refs={},ud(t),l=n.contextType,r.context=typeof l=="object"&&l!==null?vt(l):zi,r.state=t.memoizedState,l=n.getDerivedStateFromProps,typeof l=="function"&&(yu(t,n,l,a),r.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(l=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),l!==r.state&&cc.enqueueReplaceState(r,r.state,null),Yr(t,a,r,i),Gr(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){r=t.stateNode;var o=t.memoizedProps,s=ni(n,o);r.props=s;var u=r.context,c=n.contextType;l=zi,typeof c=="object"&&c!==null&&(l=vt(c));var d=n.getDerivedStateFromProps;c=typeof d=="function"||typeof r.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,c||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o||u!==l)&&Xf(t,r,a,l),sa=!1;var p=t.memoizedState;r.state=p,Yr(t,a,r,i),Gr(),u=t.memoizedState,o||p!==u||sa?(typeof d=="function"&&(yu(t,n,d,a),u=t.memoizedState),(s=sa||If(t,n,s,a,p,u,l))?(c||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=u),r.props=a,r.state=u,r.context=l,a=s):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{r=t.stateNode,ac(e,t),l=t.memoizedProps,c=ni(n,l),r.props=c,d=t.pendingProps,p=r.context,u=n.contextType,s=zi,typeof u=="object"&&u!==null&&(s=vt(u)),o=n.getDerivedStateFromProps,(u=typeof o=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(l!==d||p!==s)&&Xf(t,r,a,s),sa=!1,p=t.memoizedState,r.state=p,Yr(t,a,r,i),Gr();var f=t.memoizedState;l!==d||p!==f||sa||e!==null&&e.dependencies!==null&&Oo(e.dependencies)?(typeof o=="function"&&(yu(t,n,o,a),f=t.memoizedState),(c=sa||If(t,n,c,a,p,f,s)||e!==null&&e.dependencies!==null&&Oo(e.dependencies))?(u||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,f,s),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,f,s)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||l===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=f),r.props=a,r.state=f,r.context=s,a=c):(typeof r.componentDidUpdate!="function"||l===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),a=!1)}return r=a,yi(e,t),a=(t.flags&128)!==0,r||a?(r=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&a?(t.child=ei(t,e.child,null,i),t.child=ei(t,null,n,i)):rt(e,t,n,i),t.memoizedState=r.state,e=t.child):e=Jn(e,t,i),e}function nh(e,t,n,a){return Ka(),t.flags|=256,rt(e,t,n,a),t.child}var fc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function hc(e){return{baseLanes:e,cachePool:Ug()}}function gc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Pt),e}function Dm(e,t,n){var a=t.pendingProps,i=!1,r=(t.flags&128)!==0,l;if((l=r)||(l=e!==null&&e.memoizedState===null?!1:(xt.current&2)!==0),l&&(i=!0,t.flags&=-129),l=(t.flags&32)!==0,t.flags&=-33,e===null){if(he){if(i?ya(t):wa(),(e=Ge)?(e=M1(e,on),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Na!==null?{id:zn,overflow:Bn}:null,retryLane:536870912,hydrationErrors:null},n=Og(e),n.return=t,t.child=n,ht=t,Ge=null)):e=null,e===null)throw Aa(t);return Ud(e)?t.lanes=32:t.lanes=536870912,null}return r=a.children,a=a.fallback,i?(wa(),i=t.mode,r=fs({mode:"hidden",children:r},i),a=Qa(a,i,n,null),r.return=t,a.return=t,r.sibling=a,t.child=r,a=t.child,a.memoizedState=hc(n),a.childLanes=gc(e,l,n),t.memoizedState=fc,Qr(null,a)):(ya(t),Ed(t,r))}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(s!==null)return ux(e,t,r,l,a,s,o,n)}return i?(wa(),i=a.fallback,r=t.mode,o=e.child,s=o.sibling,a=Pn(o,{mode:"hidden",children:a.children}),a.subtreeFlags=o.subtreeFlags&1206910976,s!==null?i=Pn(s,i):(i=Qa(i,r,n,null),i.flags|=2),i.return=t,a.return=t,a.sibling=i,t.child=a,Qr(null,a),a=t.child,i=e.child.memoizedState,i===null?i=hc(n):(r=i.cachePool,r!==null?(o=at._currentValue,r=r.parent!==o?{parent:o,pool:o}:r):r=Ug(),i={baseLanes:i.baseLanes|n,cachePool:r}),a.memoizedState=i,a.childLanes=gc(e,l,n),t.memoizedState=fc,Qr(e.child,a)):(ya(t),n=e.child,e=n.sibling,n=Pn(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(l=t.deletions,l===null?(t.deletions=[e],t.flags|=16):l.push(e)),t.child=n,t.memoizedState=null,n)}function Ed(e,t){return t=fs({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function fs(e,t){return e=_t(22,e,null,t),e.lanes=0,e}function Zl(e,t,n){return ei(t,e.child,null,n),e=Ed(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ux(e,t,n,a,i,r,l,o){if(n)return t.flags&256?(ya(t),t.flags&=-257,Zl(e,t,o)):t.memoizedState!==null?(wa(),t.child=e.child,t.flags|=128,null):(wa(),r=i.fallback,l=t.mode,i=fs({mode:"visible",children:i.children},l),r=Qa(r,l,o,null),r.flags|=2,i.return=t,r.return=t,i.sibling=r,t.child=i,ei(t,e.child,null,o),i=t.child,i.memoizedState=hc(o),i.childLanes=gc(e,a,o),t.memoizedState=fc,Qr(null,i));if(ya(t),Ud(r)){if(a=r.nextSibling&&r.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(i=Error(A(419)),i.stack="",i.digest=a,nl({value:i,source:null,stack:null})),Zl(e,t,o)}if(it||Ja(e,t,o,!1),a=(o&e.childLanes)!==0,it||a){if(Ta.current!==null)return Zl(e,t,o);if(a=Ue,a!==null&&(i=rg(a,o),i!==0&&i!==l.retryLane))throw l.retryLane=i,oi(e,i),Lt(a,e,i),Cd;return jc(r)||Zo(),Zl(e,t,o)}return jc(r)?(t.flags|=192,t.child=e.child,null):(e=l.treeContext,Ge=sn(r.nextSibling),ht=t,he=!0,va=null,on=!1,e!==null&&Lg(t,e),t=Ed(t,i.children),t.flags|=134221824,t)}function ah(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),co(e.return,t,n)}function ih(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ho(n)===null&&(t=e),e=e.sibling}return t}function Kl(e,t,n,a,i,r){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i,treeForkCount:r}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=a,l.tail=n,l.tailMode=i,l.treeForkCount=r)}function wu(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function mc(e,t,n){var a=t.pendingProps,i=a.revealOrder,r=a.tail;a=a.children;var l=xt.current;if(t.flags&128)return il(t,l),null;var o=(l&2)!==0;if(o?(l=l&1|2,t.flags|=128):l&=1,il(t,l),i==="backwards"&&e!==null?(wu(e),rt(e,t,a,n),wu(e)):rt(e,t,a,n),a=he?tl:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ah(e,n,t);else if(e.tag===19)ah(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":n=ih(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,wu(t)),Kl(t,!0,i,null,r,a);break;case"unstable_legacy-backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ho(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Kl(t,!0,n,null,r,a);break;case"together":Kl(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=ih(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Kl(t,!1,i,n,r,a)}return t.child}function rh(e,t,n){var a=t.pendingProps;return pa(t,t.type,a.value),rt(e,t,a.children,n),t.child}function Jn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Da|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Ja(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(A(153));if(t.child!==null){for(e=t.child,n=Pn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Pn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Nd(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Oo(e)))}function cx(e,t,n){switch(t.tag){case 3:No(t,t.stateNode.containerInfo),pa(t,at,e.memoizedState.cache),Ka();break;case 27:case 5:Gu(t);break;case 4:No(t,t.stateNode.containerInfo);break;case 10:pa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,lc(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return ya(t),t.flags|=128,null;a=Ja(e,t,n,!1);var i=t.child.childLanes;return a||(n&i)!==0?Dm(e,t,n):(ya(t),e=Jn(e,t,n),e!==null?e.sibling:null)}ya(t);break;case 19:if(t.flags&128)return mc(e,t,n);if(i=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(Ja(e,t,n,!1),a=(n&t.childLanes)!==0),i){if(a)return mc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),il(t,xt.current),a)break;return null;case 22:return t.lanes=0,Mm(e,t,n,t.pendingProps);case 24:pa(t,at,e.memoizedState.cache)}return Jn(e,t,n)}function zm(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)it=!0;else{if(!Nd(e,n)&&(t.flags&128)===0)return it=!1,cx(e,t,n);it=(e.flags&131072)!==0}else it=!1,he&&(t.flags&1048576)!==0&&_g(t,tl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Va(t.elementType),t.type=e,typeof e=="function")id(e)?(a=ni(e,a),t.tag=1,t=th(null,t,e,a,n)):(t.tag=0,t=pc(null,t,e,a,n));else{if(e!=null){var i=e.$$typeof;if(i===Pc){t.tag=11,t=Kf(null,t,e,a,n);break e}else if(i===Qc){t.tag=14,t=Jf(null,t,e,a,n);break e}else if(i===Mn){t.tag=10,t.type=e,t=rh(null,t,n);break e}}throw t=Vu(e)||e,Error(A(306,t,""))}}return t;case 0:return pc(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,i=ni(a,t.pendingProps),th(e,t,a,i,n);case 3:e:{if(No(t,t.stateNode.containerInfo),e===null)throw Error(A(387));a=t.pendingProps;var r=t.memoizedState;i=r.element,ac(e,t),Yr(t,a,null,n);var l=t.memoizedState;if(a=l.cache,pa(t,at,a),a!==r.cache&&tc(t,[at],n,!0),Gr(),a=l.element,r.isDehydrated)if(r={element:a,isDehydrated:!1,cache:l.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=nh(e,t,a,n);break e}else if(a!==i){i=ln(Error(A(424)),t),nl(i),t=nh(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ge=sn(e.firstChild),ht=t,he=!0,va=null,on=!0,n=Vg(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Ka(),a===i){t=Jn(e,t,n);break e}rt(e,t,a,n)}t=t.child}return t;case 26:return yi(e,t),e===null?(n=Bh(t.type,null,t.pendingProps,null))?t.memoizedState=n:he||(t.stateNode=y1(t.type,t.pendingProps,ma.current,t)):t.memoizedState=Bh(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Gu(t),e===null&&he&&(a=t.stateNode=D1(t.type,t.pendingProps,ma.current),ht=t,on=!0,i=Ge,Ba(t.type)?(Vc=i,Ge=sn(a.firstChild)):Ge=i),rt(e,t,t.pendingProps.children,n),yi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&he&&((i=a=Ge)&&(a=ny(a,t.type,t.pendingProps,on),a!==null?(t.stateNode=a,ht=t,Ge=sn(a.firstChild),on=!1,i=!0):i=!1),i||Aa(t)),Gu(t),i=t.type,r=t.pendingProps,l=e!==null?e.memoizedProps:null,a=r.children,Hc(i,r)?a=null:l!==null&&Hc(i,l)&&(t.flags|=32),t.memoizedState!==null&&(i=fd(e,t,Wb,null,null,n),tr._currentValue=i),yi(e,t),rt(e,t,a,n),t.child;case 6:return e===null&&he&&((e=n=Ge)&&(n=ay(n,t.pendingProps,on),n!==null?(t.stateNode=n,ht=t,Ge=null,e=!0):e=!1),e||Aa(t)),null;case 13:return Dm(e,t,n);case 4:return No(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=ei(t,null,a,n):rt(e,t,a,n),t.child;case 11:return Kf(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,yi(e,t),rt(e,t,a,n),t.child;case 8:return rt(e,t,t.pendingProps.children,n),t.child;case 12:return rt(e,t,t.pendingProps.children,n),t.child;case 10:return rh(e,t,n);case 9:return i=t.type._context,a=t.pendingProps.children,$a(t),i=vt(i),a=a(i),t.flags|=1,rt(e,t,a,n),t.child;case 14:return Jf(e,t,t.type,t.pendingProps,n);case 15:return Tm(e,t,t.type,t.pendingProps,n);case 19:return mc(e,t,n);case 31:return sx(e,t,n);case 22:return Mm(e,t,n,t.pendingProps);case 24:return $a(t),a=vt(at),e===null?(i=od(),i===null&&(i=Ue,r=ld(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=n),i=r),t.memoizedState={parent:a,cache:i},ud(t),pa(t,at,i)):((e.lanes&n)!==0&&(ac(e,t),Yr(t,null,null,n),Gr()),i=e.memoizedState,r=t.memoizedState,i.parent!==a?(i={parent:a,cache:a},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),pa(t,at,a)):(a=r.cache,pa(t,at,a),a!==i.cache&&tc(t,[at],n,!0))),rt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:he&&os(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:yi(e,t),rt(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(A(156,t.tag))}function qn(e){e.flags|=4}function ku(e,t,n,a,i){var r;if((r=(e.mode&32)!==0)&&(r=n===null?_h(t,a):_h(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),r){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(l1())e.flags|=8192;else throw Xa=_o,sd}else e.flags&=-16777217}function lh(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!O1(t))if(l1())e.flags|=8192;else throw Xa=_o,sd}function Jl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?ng():536870912,e.lanes|=t,Zi|=t)}function Mr(e,t){if(!he)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function qe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&1206910976,a|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function dx(e,t,n){var a=t.pendingProps;switch(rd(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(t),null;case 1:return qe(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Qn(at),Pi(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(bi(t)?qn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,vu())),qe(t),null;case 26:var i=t.type,r=t.memoizedState;return e===null?(qn(t),r!==null?(qe(t),lh(t,r)):(qe(t),ku(t,i,null,a,n))):r?r!==e.memoizedState?(qn(t),qe(t),lh(t,r)):(qe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&qn(t),qe(t),ku(t,i,e,a,n)),null;case 27:if(Ao(t),n=ma.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&qn(t);else{if(!a){if(t.stateNode===null)throw Error(A(166));return qe(t),t.subtreeFlags&=-33554433,null}e=Rn.current,bi(t)?Rf(t,e):(e=D1(i,a,n),t.stateNode=e,qn(t))}return qe(t),t.subtreeFlags&=-33554433,null;case 5:if(Ao(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&qn(t);else{if(!a){if(t.stateNode===null)throw Error(A(166));return qe(t),t.subtreeFlags&=-33554433,null}if(r=Rn.current,bi(t))Rf(t,r);else{var l=sl(ma.current);switch(r){case 1:r=l.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:r=l.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":r=l.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":r=l.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":r=l.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof a.is=="string"?l.createElement("select",{is:a.is}):l.createElement("select"),a.multiple?r.multiple=!0:a.size&&(r.size=a.size);break;default:r=typeof a.is=="string"?l.createElement(i,{is:a.is}):l.createElement(i)}}r[mt]=t,r[Ut]=a;e:for(l=t.child;l!==null;){if(l.tag===5||l.tag===6)r.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break e;for(;l.sibling===null;){if(l.return===null||l.return===t)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}t.stateNode=r;e:switch(yt(r,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&qn(t)}}return qe(t),t.subtreeFlags&=-33554433,ku(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&qn(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(A(166));if(e=ma.current,bi(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,i=ht,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}e[mt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||b1(e.nodeValue,n)),e||Aa(t,!0)}else e=sl(e).createTextNode(a),e[mt]=t,t.stateNode=e}return qe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=bi(t),n!==null){if(e===null){if(!a)throw Error(A(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(A(557));e[mt]=t}else Ka(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;qe(t),e=!1}else n=vu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Gt(t),t):(Gt(t),null);if((t.flags&128)!==0)throw Error(A(558))}return qe(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=bi(t),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(A(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(A(317));i[mt]=t}else Ka(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;qe(t),i=!1}else i=vu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Gt(t),t):(Gt(t),null)}return Gt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==i&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Jl(t,t.updateQueue),qe(t),null);case 4:return Pi(),e===null&&_d(t.stateNode.containerInfo),t.flags|=67108864,qe(t),null;case 10:return Qn(t.type),qe(t),null;case 19:if(dd(t),a=t.memoizedState,a===null)return qe(t),null;if(i=(t.flags&128)!==0,r=a.rendering,r===null)if(i)Mr(a,!1);else{if(Je!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=Ho(e),r!==null){for(t.flags|=128,Mr(a,!1),e=r.updateQueue,t.updateQueue=e,Jl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Rg(n,e),n=n.sibling;return il(t,xt.current&1|2),he&&Gn(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Qt()>Io&&(t.flags|=128,i=!0,Mr(a,!1),t.lanes=4194304)}else{if(!i)if(e=Ho(r),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Jl(t,e),Mr(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!r.alternate&&!he)return qe(t),null}else 2*Qt()-a.renderingStartTime>Io&&n!==536870912&&(t.flags|=128,i=!0,Mr(a,!1),t.lanes=4194304);a.isBackwards?(r.sibling=t.child,t.child=r):(e=a.last,e!==null?e.sibling=r:t.child=r,a.last=r)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Qt(),e.sibling=null,r=xt.current,r=i?r&1|2:r&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||he?il(t,r):(n=r,Ye(wt,t),Ye(xt,n),Et===null&&(Et=t)),he&&Gn(t,a.treeForkCount),e}return qe(t),null;case 22:case 23:return Gt(t),cd(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(qe(t),t.subtreeFlags&6&&(t.flags|=8192)):qe(t),n=t.updateQueue,n!==null&&Jl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&bt(Ia),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Qn(at),qe(t),null;case 25:return null;case 30:return t.flags|=33554432,qe(t),null}throw Error(A(156,t.tag))}function px(e,t){switch(rd(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Qn(at),Pi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ao(t),null;case 31:if(t.memoizedState!==null){if(Gt(t),t.alternate===null)throw Error(A(340));Ka()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Gt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(A(340));Ka()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return dd(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Pi(),null;case 10:return Qn(t.type),null;case 22:case 23:return Gt(t),cd(),e!==null&&bt(Ia),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Qn(at),null;case 25:return null;default:return null}}function Bm(e,t){switch(rd(t),t.tag){case 3:Qn(at),Pi();break;case 26:case 27:case 5:Ao(t);break;case 4:Pi();break;case 31:t.memoizedState!==null&&Gt(t);break;case 13:Gt(t);break;case 19:dd(t);break;case 10:Qn(t.type);break;case 22:case 23:Gt(t),cd(),e!==null&&bt(Ia);break;case 24:Qn(at)}}function wl(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){a=void 0;var r=n.create,l=n.inst;a=r(),l.destroy=a}n=n.next}while(n!==i)}}catch(o){Re(t,t.return,o)}}function Ma(e,t,n){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var r=i.next;a=r;do{if((a.tag&e)===e){var l=a.inst,o=l.destroy;if(o!==void 0){l.destroy=void 0,i=t;var s=n,u=o;try{u()}catch(c){Re(i,s,c)}}}a=a.next}while(a!==r)}}catch(c){Re(t,t.return,c)}}function Rm(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Gg(t,n)}catch(a){Re(e,e.return,a)}}}function Om(e,t,n){n.props=ni(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Re(e,t,a)}}function An(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var i=e.stateNode,r=Xn(e.memoizedProps,i);(i.ref===null||i.ref.name!==r)&&(i.ref=C1(r)),a=i.ref;break;case 7:if(e.stateNode===null){var l=new Jt(e);Ht(e.child,!1,ey,l,void 0,void 0),e.stateNode=l}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(o){Re(e,t,o)}}function gt(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(i){Re(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){Re(e,t,i)}else n.current=null}function qo(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)T1(e.stateNode,t[n])}function oh(e){for(var t=e.return;t!==null&&(Td(t)&&T1(e.stateNode,t.stateNode),!Ad(t));)t=t.return}function Ir(e){for(var t=e.return;t!==null&&(Td(t)&&ty(e.stateNode,t.stateNode),!Ad(t));)t=t.return}function Ad(e){return e.tag===5||e.tag===3||e.tag===27}function Td(e){return e&&e.tag===7&&e.stateNode!==null}function vc(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){Re(e,e.return,i)}}function Su(e,t,n){try{var a=e.stateNode;Lx(a,e.type,n,t),a[Ut]=t}catch(i){Re(e,e.return,i)}}function _m(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ba(e.type)||e.tag===4}function Cu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||_m(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ba(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function bc(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Dn)),qo(e,a),we=!0;else if(i!==4&&(i===27&&(qo(e,a),a=null,Ba(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(bc(e,t,n,a),e=e.sibling;e!==null;)bc(e,t,n,a),e=e.sibling}function Go(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),qo(e,a),we=!0;else if(i!==4&&(i===27&&(qo(e,a),a=null,Ba(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Go(e,t,n,a),e=e.sibling;e!==null;)Go(e,t,n,a),e=e.sibling}function Lm(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);yt(t,a,n),t[mt]=e,t[Ut]=n}catch(r){Re(e,e.return,r)}}var Yo=!1,Yt=null;function sh(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Yo=!0)}var Tn=null;function uh(){var e=Tn;return Tn=null,e}var Ot=0;function or(e,t,n,a,i){return Ot=0,Hm(e.child,t,n,a,i)}function Hm(e,t,n,a,i){for(var r=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(a!==null){var o=Uc(l);a.push(o),o.view&&(r=!0)}else r||Uc(l).view&&(r=!0);Yo=!0,w1(l,Ot===0?t:t+"_"+Ot,n),Ot++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Hm(e.child,t,n,a,i)&&(r=!0));e=e.sibling}return r}function _n(e,t){for(;e!==null;)e.tag===5?k1(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||_n(e.child,t)),e=e.sibling}function mo(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(mo(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(A(544));var n=t.name;t=ea(t.default,t.share),t!=="none"&&(or(e,n,t,null,!1)||_n(e.child,!1))}e=e.sibling}}function xc(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,i=Xn(a,n),r=ea(a.default,n.paired?a.share:a.enter);r!=="none"?or(e,i,r,null,!1)?(mo(e),n.paired||t||Ki(e,a.onEnter)):_n(e.child,!1):mo(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)xc(e,t),e=e.sibling;else mo(e)}function yc(e){if(Yt!==null&&Yt.size!==0){var t=Yt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var i=t.get(a);if(i!==void 0){var r=ea(n.default,n.share);if(r!=="none"&&(or(e,a,r,null,!1)?(r=e.stateNode,i.paired=r,r.paired=i,Ki(e,n.onShare)):_n(e.child,!1)),t.delete(a),t.size===0)break}}}yc(e)}e=e.sibling}}}function wc(e){if(e.tag===30){var t=e.memoizedProps,n=Xn(t,e.stateNode),a=Yt!==null?Yt.get(n):void 0,i=ea(t.default,a!==void 0?t.share:t.exit);i!=="none"&&(or(e,n,i,null,!1)?a!==void 0?(i=e.stateNode,a.paired=i,i.paired=a,Yt.delete(n),Ki(e,t.onShare)):Ki(e,t.onExit):_n(e.child,!1)),Yt!==null&&yc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)wc(e),e=e.sibling;else Yt!==null&&yc(e)}function Um(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Xn(t,e.stateNode);t=ea(t.default,t.update),e.flags&=-5,t!=="none"&&or(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Um(e);e=e.sibling}}function kc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,_n(e.child,!1))}kc(e)}e=e.sibling}}function vo(e){if(e.tag===30)e.stateNode.paired=null,_n(e.child,!1),kc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)vo(e),e=e.sibling;else kc(e)}function Fm(e){for(e=e.child;e!==null;)e.tag===30?_n(e.child,!1):(e.subtreeFlags&33554432)!==0&&Fm(e),e=e.sibling}function Md(e,t,n,a,i,r,l){for(var o=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(r!==null&&Ot<r.length){var u=r[Ot],c=Uc(s);(u.view||c.view)&&(o=!0);var d;if(d=(e.flags&4)===0)if(c.clip)d=!0;else{d=u.rect;var p=c.rect;d=d.y!==p.y||d.x!==p.x||d.height!==p.height||d.width!==p.width}d&&(e.flags|=4),c.abs?c=!u.abs:(u=u.rect,c=c.rect,c=u.height!==c.height||u.width!==c.width),c&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&w1(s,Ot===0?n:n+"_"+Ot,i),o&&(e.flags&4)!==0||(Tn===null&&(Tn=[]),Tn.push(s,Ot===0?a:a+"_"+Ot,t.memoizedProps)),Ot++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l?e.flags|=t.flags&32:Md(e,t.child,n,a,i,r,l)&&(o=!0));t=t.sibling}return o}function jm(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,i=Xn(n,a),r=ea(n.default,n.update);if(t){a=a.clones;var l=a===null?null:a.map(qx)}else l=e.memoizedState,e.memoizedState=null;a=e;var o=e.child;Ot=0,i=Md(a,o,i,i,r,l,!1),(e.flags&4)!==0&&i&&(t||Ki(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&jm(e,t);e=e.sibling}}var dt=!1,Me=!1,Cn=!1,Eu=!1,ch=typeof WeakSet=="function"?WeakSet:Set,pt=null,En=!1,Hr=!1,Po=!1,Sc=!1;function fx(e,t,n){if(e=e.containerInfo,_c=nr,e=Eg(e),td(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var r=i.anchorOffset,l=i.focusNode;i=i.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var o=0,s=-1,u=-1,c=0,d=0,p=e,f=null;t:for(;;){for(var y;p!==a||r!==0&&p.nodeType!==3||(s=o+r),p!==l||i!==0&&p.nodeType!==3||(u=o+i),p.nodeType===3&&(o+=p.nodeValue.length),(y=p.firstChild)!==null;)f=p,p=y;for(;;){if(p===e)break t;if(f===a&&++c===r&&(s=o),f===l&&++d===i&&(u=o),(y=p.nextSibling)!==null)break;p=f,f=p.parentNode}p=y}a=s===-1||u===-1?null:{start:s,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(Lc={focusedElem:e,selectionRange:a},nr=!1,n=(n&335544064)===n,pt=t,t=n?9270:1024;pt!==null;){if(e=pt,n&&(a=e.deletions,a!==null))for(r=0;r<a.length;r++)n&&wc(a[r]);if(e.alternate===null&&(e.flags&2)!==0)n&&sh(e),$l(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&wc(a),$l(n);continue}else if(a!==null&&a.memoizedState!==null){n&&sh(e),$l(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,pt=a):(n&&Um(e),$l(n))}}Yt=null}function $l(e){for(;pt!==null;){var t=pt,n=e,a=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&a!==null){n=void 0,i=a.memoizedProps,a=a.memoizedState;var r=t.stateNode;try{var l=ni(t.type,i);n=r.getSnapshotBeforeUpdate(l,a),r.__reactInternalSnapshotBeforeUpdate=n}catch(o){Re(t,t.return,o)}}break;case 3:if((i&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Fc(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Fc(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=Xn(a.memoizedProps,a.stateNode),i=t.memoizedProps,i=ea(i.default,i.update),i!=="none"&&or(a,n,i,a.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(A(163))}if(a=t.sibling,a!==null){a.return=t.return,pt=a;break}pt=t.return}}function Vm(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:Nn(e,n),a&4&&wl(5,n);break;case 1:if(Nn(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(l){Re(n,n.return,l)}else{var i=ni(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(l){Re(n,n.return,l)}}a&64&&Rm(n),a&512&&An(n,n.return);break;case 3:if(Nn(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Gg(e,t)}catch(l){Re(n,n.return,l)}}break;case 27:t===null&&a&4&&Lm(n);case 26:case 5:Nn(e,n),t===null&&a&4&&vc(n),a&512&&An(n,n.return);break;case 12:Nn(e,n);break;case 31:Nn(e,n),a&4&&Pm(e,n);break;case 13:Nn(e,n),a&4&&Qm(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ex.bind(null,n),iy(e,n))));break;case 22:if(a=n.memoizedState!==null||dt,!a){var r=t!==null&&t.memoizedState!==null||Me;t=dt,i=Me,dt=a,(Me=r)&&!i?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),pn(e,n,a)):Nn(e,n),dt=t,Me=i}break;case 30:Nn(e,n),a&512&&An(n,n.return);break;case 7:a&512&&An(n,n.return);default:Nn(e,n)}}function Cc(e,t){for(e=e.child;e!==null;)qm(e,t),e=e.sibling}function qm(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var i=e.stateNode,r=e.memoizedProps.style,l=r!=null&&r.hasOwnProperty("display")?r.display:null;i.style.display=l==null||typeof l=="boolean"?"":(""+l).trim()}}catch(s){Re(e,e.return,s)}Ec(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,we=!0}catch(s){Re(e,e.return,s)}break;case 18:try{var o=e.stateNode;t?Nh(o,!0):Nh(e.stateNode,!1)}catch(s){Re(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Cc(e,t);break;default:Cc(e,t)}}function Ec(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:qm(n,a);break e;case 22:n.memoizedState===null&&Ec(n,a);break e;default:Ec(n,a)}}e=e.sibling}}function Gm(e){var t=e.alternate;t!==null&&(e.alternate=null,Gm(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&ts(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ie=null,Bt=!1;function dn(e,t,n){for(n=n.child;n!==null;)Ym(e,t,n),n=n.sibling}function Ym(e,t,n){if(It&&typeof It.onCommitFiberUnmount=="function")try{It.onCommitFiberUnmount(hl,n)}catch{}switch(n.tag){case 26:Me||gt(n,t),dn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Me&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Me||gt(n,t),Ir(n);var a=Ie,i=Bt;Ba(n.type)&&(Ie=n.stateNode,Bt=!1),dn(e,t,n),z1(n.stateNode,n.type,n.memoizedProps),Ie=a,Bt=i;break;case 5:Me||gt(n,t),Ir(n);case 6:if(n.tag===6&&Ir(n),a=Ie,i=Bt,Ie=null,dn(e,t,n),Ie=a,Bt=i,Ie!==null)if(Bt)try{(Ie.nodeType===9?Ie.body:Ie.nodeName==="HTML"?Ie.ownerDocument.body:Ie).removeChild(n.stateNode),we=!0}catch(r){Re(n,t,r)}else try{Ie.removeChild(n.stateNode),we=!0}catch(r){Re(n,t,r)}break;case 18:Ie!==null&&(Bt?(e=Ie,Eh(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),ar(e)):Eh(Ie,n.stateNode));break;case 4:a=Ie,i=Bt,Ie=n.stateNode.containerInfo,Bt=!0,dn(e,t,n),Ie=a,Bt=i;break;case 0:case 11:case 14:case 15:Ma(2,n,t),Me||Ma(4,n,t),dn(e,t,n);break;case 1:Me||(gt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Om(n,t,a)),dn(e,t,n);break;case 21:dn(e,t,n);break;case 22:Me=(a=Me)||n.memoizedState!==null,dn(e,t,n),Me=a;break;case 30:gt(n,t),dn(e,t,n);break;case 7:Me||gt(n,t),dn(e,t,n);break;default:dn(e,t,n)}}function Pm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ar(e)}catch(n){Re(t,t.return,n)}}}function Qm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ar(e)}catch(n){Re(t,t.return,n)}}function hx(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new ch),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new ch),t;default:throw Error(A(435,e.tag))}}function Wl(e,t){var n=hx(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var i=Nx.bind(null,e,a);a.then(i,i)}})}function Tt(e,t,n){var a=t.deletions;if(a!==null)for(var i=0;i<a.length;i++){var r=a[i],l=e,o=t,s=o;e:for(;s!==null;){switch(s.tag){case 27:if(Ba(s.type)){Ie=s.stateNode,Bt=!1;break e}break;case 5:Ie=s.stateNode,Bt=!1;break e;case 3:case 4:Ie=s.stateNode.containerInfo,Bt=!0;break e}s=s.return}if(Ie===null)throw Error(A(160));Ym(l,o,r),Ie=null,Bt=!1,l=r.alternate,l!==null&&(l.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Im(t,e,n),t=t.sibling}var fn=null;function Im(e,t,n){var a=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var r=0;r<a.length;r++){var l=a[r];l.ref.impl=l.nextImpl}Tt(t,e,n),Mt(e),i&4&&(Ma(3,e,e.return),wl(3,e),Ma(5,e,e.return));break;case 1:Tt(t,e,n),Mt(e),i&512&&(Me||a===null||gt(a,a.return)),i&64&&dt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(r=fn,Tt(t,e,n),Mt(e),i&512&&(Me||a===null||gt(a,a.return)),i&4)if(i=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(dt)e.stateNode=y1(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=r.ownerDocument||r;t:switch(t){case"title":a=i.getElementsByTagName("title")[0],(!a||a[vl]||a[mt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=i.createElement(t),i.head.insertBefore(a,i.querySelector("head > title"))),yt(a,t,n),a[mt]=e,ft(a),t=a;break e;case"link":if(r=Oh("link","href",i).get(t+(n.href||""))){for(l=0;l<r.length;l++)if(a=r[l],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(l,1);break t}}a=i.createElement(t),yt(a,t,n),i.head.appendChild(a);break;case"meta":if(r=Oh("meta","content",i).get(t+(n.content||""))){for(l=0;l<r.length;l++)if(a=r[l],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(l,1);break t}}a=i.createElement(t),yt(a,t,n),i.head.appendChild(a);break;default:throw Error(A(468,t))}a[mt]=e,ft(a),t=a}e.stateNode=t}else dt||qc(r,e.type,e.stateNode);else e.stateNode=Rh(r,n,e.memoizedProps);else i!==n?(i===null?(t=a.stateNode,t===null||Me||t.parentNode.removeChild(t)):i.count--,n===null?dt||qc(r,e.type,e.stateNode):Rh(r,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Su(e,e.memoizedProps,a.memoizedProps);break;case 27:Tt(t,e,n),Mt(e),i&512&&(Me||a===null||gt(a,a.return)),a!==null&&i&4&&Su(e,e.memoizedProps,a.memoizedProps);break;case 5:if(r=Cn,Cn=!1,Tt(t,e,n),Cn=r,Mt(e),i&512&&(Me||a===null||gt(a,a.return)),e.flags&32){t=e.stateNode;try{Ii(t,""),we=!0}catch(c){Re(e,e.return,c)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Su(e,t,a!==null?a.memoizedProps:t)),i&1024&&(Eu=!0);break;case 6:if(Tt(t,e,n),Mt(e),i&4){if(e.stateNode===null)throw Error(A(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,we=!0}catch(c){Re(e,e.return,c)}}break;case 3:if(we=!1,wo=null,r=fn,fn=ul(t.containerInfo),Tt(t,e,n),fn=r,Mt(e),i&4&&a!==null&&a.memoizedState.isDehydrated)try{ar(t.containerInfo)}catch(c){Re(e,e.return,c)}Eu&&(Eu=!1,Xm(e)),we=!1;break;case 4:i=Cn,Cn=dt,a=mf(),r=fn,fn=ul(e.stateNode.containerInfo),Tt(t,e,n),Mt(e),fn=r,we&&Hr&&(Po=!0),we=a,Cn=i;break;case 12:Tt(t,e,n),Mt(e);break;case 31:Tt(t,e,n),Mt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Wl(e,t)));break;case 13:Tt(t,e,n),Mt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(hs=Qt()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Wl(e,t)));break;case 22:r=e.memoizedState!==null,l=a!==null&&a.memoizedState!==null;var o=dt,s=Me,u=Cn;dt=o||r,Cn=u||r,Me=s||l,Tt(t,e,n),Me=s,Cn=u,dt=o,Mt(e),i&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||a===null||l||dt||Me||(t=l||Me,n=dt,a=Me,dt=r||dt,Me=t,la(e,2),dt=n,Me=a),!r&&Cn||Cc(e,r)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Wl(e,n))));break;case 19:Tt(t,e,n),Mt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Wl(e,t)));break;case 30:i&512&&(Me||a===null||gt(a,a.return)),i=mf(),r=Hr,l=(n&335544064)===n,o=e.memoizedProps,Hr=l&&ea(o.default,o.update)!=="none",Tt(t,e,n),Mt(e),l&&a!==null&&we&&(e.flags|=4),Hr=r,we=i;break;case 21:break;case 7:i&512&&(Me||a===null||gt(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:Tt(t,e,n),Mt(e)}}function Mt(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(_m(a)){n=a;break}a=a.return}a=null;for(var i=e.return;i!==null;){if(Td(i)){var r=i.stateNode;a===null?a=[r]:a.push(r)}if(Ad(i))break;i=i.return}var l=a;if(n==null)throw Error(A(160));switch(n.tag){case 27:var o=n.stateNode,s=Cu(e);Go(e,s,o,l);break;case 5:var u=n.stateNode;n.flags&32&&(Ii(u,""),n.flags&=-33);var c=Cu(e);Go(e,c,u,l);break;case 3:case 4:var d=n.stateNode.containerInfo,p=Cu(e);bc(e,p,d,l);break;default:throw Error(A(161))}}catch(f){Re(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Xm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Xm(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,nr=!0,t.reset(),nr=!1),e=e.sibling}}function xi(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Zm(t,e),t=t.sibling;else jm(t,!1)}function Zm(e,t){var n=e.alternate;if(n===null)xc(e,!1);else switch(e.tag){case 3:if(Sc=En=!1,uh(),xi(t,e),!En&&!Po){if(e=Tn,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var i=e[a+1];k1(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sc=!0}Tn=null;break;case 5:xi(t,e);break;case 4:a=En,En=!1,xi(t,e),En&&(Po=!0),En=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?xc(e,!1):xi(t,e));break;case 30:a=En,i=uh(),En=!1,xi(t,e),En&&(e.flags|=4);var r=e.memoizedProps,l=e.stateNode;t=Xn(r,l),l=Xn(n.memoizedProps,l);var o=ea(r.default,r.update);o==="none"?t=!1:(r=n.memoizedState,n.memoizedState=null,n=e.child,Ot=0,t=Md(e,n,t,l,o,r,!0),Ot!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Ki(e,e.memoizedProps.onUpdate),Tn=i):i!==null&&(i.push.apply(i,Tn),Tn=i),En=(e.flags&32)!==0?!0:a;break;default:xi(t,e)}}function Nn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Vm(e,t.alternate,t),t=t.sibling}function la(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:Ma(4,n,n.return),la(n,a);break;case 1:gt(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount=="function"&&Om(n,n.return,i),la(n,a);break;case 27:(a&2)!==0&&z1(n.stateNode,n.type,n.memoizedProps);case 5:gt(n,n.return),n.tag!==5&&n.tag!==27||Ir(n),la(n,a);break;case 6:Ir(n);break;case 26:gt(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||Me||i.parentNode.removeChild(i),la(n,a);break;case 22:n.memoizedState===null&&la(n,a);break;case 30:gt(n,n.return),la(n,a);break;case 7:gt(n,n.return);default:la(n,a)}e=e.sibling}}function pn(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,i=e,r=t,l=r.flags,o=(n&1)!==0;switch(r.tag){case 0:case 11:case 15:pn(i,r,n),wl(4,r);break;case 1:if(pn(i,r,n),a=r,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(c){Re(a,a.return,c)}if(a=r,i=a.updateQueue,i!==null){var s=a.stateNode;try{var u=i.shared.hiddenCallbacks;if(u!==null)for(i.shared.hiddenCallbacks=null,i=0;i<u.length;i++)qg(u[i],s)}catch(c){Re(a,a.return,c)}}o&&l&64&&Rm(r),An(r,r.return);break;case 27:(n&2)!==0&&Lm(r);case 5:r.tag!==5&&r.tag!==27||oh(r),pn(i,r,n),o&&a===null&&l&4&&vc(r),An(r,r.return);break;case 6:oh(r);break;case 26:s=r.stateNode,r.memoizedState!==null||s===null||dt||qc(ul(s.ownerDocument),r.type,s),pn(i,r,n),o&&a===null&&l&4&&vc(r),An(r,r.return);break;case 12:pn(i,r,n);break;case 31:pn(i,r,n),o&&l&4&&Pm(i,r);break;case 13:pn(i,r,n),o&&l&4&&Qm(i,r);break;case 22:r.memoizedState===null&&pn(i,r,n),An(r,r.return);break;case 30:pn(i,r,n),An(r,r.return);break;case 7:An(r,r.return);default:pn(i,r,n)}t=t.sibling}}function Dd(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&xl(n))}function zd(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&xl(e))}function en(e,t,n,a){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Km(e,t,n,a),t=t.sibling;else i&&Fm(t)}function Km(e,t,n,a){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&vo(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:en(e,t,n,a),r&2048&&wl(9,t);break;case 1:en(e,t,n,a);break;case 3:en(e,t,n,a),i&&Sc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&xl(r)));break;case 12:if(r&2048){en(e,t,n,a),r=t.stateNode;try{var l=t.memoizedProps,o=l.id,s=l.onPostCommit;typeof s=="function"&&s(o,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(u){Re(t,t.return,u)}}else en(e,t,n,a);break;case 31:en(e,t,n,a);break;case 13:en(e,t,n,a);break;case 23:break;case 22:l=t.stateNode,o=t.alternate,t.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&vo(o),l._visibility&2?en(e,t,n,a):Xr(e,t)):(i&&o!==null&&o.memoizedState!==null&&vo(t),l._visibility&2?en(e,t,n,a):(l._visibility|=2,wi(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),r&2048&&Dd(o,t);break;case 24:en(e,t,n,a),r&2048&&zd(t.alternate,t);break;case 30:i&&(r=t.alternate,r!==null&&(_n(r.child,!0),_n(t.child,!0))),en(e,t,n,a);break;default:en(e,t,n,a)}}function wi(e,t,n,a,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,l=t,o=n,s=a,u=l.flags;switch(l.tag){case 0:case 11:case 15:wi(r,l,o,s,i),wl(8,l);break;case 23:break;case 22:var c=l.stateNode;l.memoizedState!==null?c._visibility&2?wi(r,l,o,s,i):Xr(r,l):(c._visibility|=2,wi(r,l,o,s,i)),i&&u&2048&&Dd(l.alternate,l);break;case 24:wi(r,l,o,s,i),i&&u&2048&&zd(l.alternate,l);break;default:wi(r,l,o,s,i)}t=t.sibling}}function Xr(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,i=a.flags;switch(a.tag){case 22:Xr(n,a),i&2048&&Dd(a.alternate,a);break;case 24:Xr(n,a),i&2048&&zd(a.alternate,a);break;default:Xr(n,a)}t=t.sibling}}var qa=8192;function Fa(e,t,n){if(e.subtreeFlags&qa)for(e=e.child;e!==null;)Jm(e,t,n),e=e.sibling}function Jm(e,t,n){switch(e.tag){case 26:Fa(e,t,n),e.flags&qa&&(e.memoizedState!==null?by(n,fn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Lh(n,e)));break;case 5:Fa(e,t,n),e.flags&qa&&(e=e.stateNode,(t&335544128)===t&&Lh(n,e));break;case 3:case 4:var a=fn;fn=ul(e.stateNode.containerInfo),Fa(e,t,n),fn=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=qa,qa=16777216,Fa(e,t,n),qa=a):Fa(e,t,n));break;case 30:if((e.flags&qa)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var i=e.stateNode;i.paired=null,Yt===null&&(Yt=new Map),Yt.set(a,i)}Fa(e,t,n);break;default:Fa(e,t,n)}}function $m(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Dr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];pt=a,e1(a,e)}$m(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Wm(e),e=e.sibling}function Wm(e){switch(e.tag){case 0:case 11:case 15:Dr(e),e.flags&2048&&Ma(9,e,e.return);break;case 3:Dr(e);break;case 12:Dr(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,bo(e)):Dr(e);break;default:Dr(e)}}function bo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];pt=a,e1(a,e)}$m(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ma(8,t,t.return),bo(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,bo(t));break;default:bo(t)}e=e.sibling}}function e1(e,t){for(;pt!==null;){var n=pt;switch(n.tag){case 0:case 11:case 15:Ma(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:xl(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,pt=a;else e:for(n=e;pt!==null;){a=pt;var i=a.sibling,r=a.return;if(Gm(a),a===n){pt=null;break e}if(i!==null){i.return=r,pt=i;break e}pt=r}}}var gx={getCacheForType:function(e){var t=vt(at),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return vt(at).controller.signal}},mx=typeof WeakMap=="function"?WeakMap:Map,Ee=0,Ue=null,be=null,xe=0,ze=0,Vt=null,fa=!1,sr=!1,Bd=!1,$n=0,Je=0,Da=0,Za=0,Qo=0,Pt=0,Zi=0,Zr=null,Rt=null,Nc=!1,hs=0,t1=0,Io=1/0,Xo=null,ka=null,Ze=0,gn=null,ai=null,On=0,Ac=0,Tc=null,n1=null,qi=null,Gi=null,Yi=null,Kr=0,xo=null;function Zt(){return(Ee&2)!==0&&xe!==0?xe&-xe:le.T!==null?Od():lg()}function a1(){if(Pt===0)if((xe&536870912)===0||he){var e=jl;jl<<=1,(jl&3932160)===0&&(jl=262144),Pt=e}else Pt=536870912;return e=wt.current,e!==null&&(e.flags|=32),Pt}function Ki(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=C1(Xn(e.memoizedProps,n))),Gi===null&&(Gi=[]),Gi.push(t.bind(null,a))}}function Lt(e,t,n){(e===Ue&&(ze===2||ze===9)||e.cancelPendingCommit!==null)&&(Ji(e,0),ha(e,xe,Pt,!1)),ml(e,n),((Ee&2)===0||e!==Ue)&&(e===Ue&&((Ee&2)===0&&(Za|=n),Je===4&&ha(e,xe,Pt,!1)),Hn(e))}function i1(e,t,n){if((Ee&6)!==0)throw Error(A(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||gl(e,t),i=a?xx(e,t):Nu(e,t,!0),r=a;do{if(i===0){sr&&!a&&ha(e,t,0,!1);break}else{if(n=e.current.alternate,r&&!vx(n)){i=Nu(e,t,!1),r=!1;continue}if(i===2){if(r=t,e.errorRecoveryDisabledLanes&r)var l=0;else l=e.pendingLanes&-536870913,l=l!==0?l:l&536870912?536870912:0;if(l!==0){t=l;e:{var o=e;i=Zr;var s=o.current.memoizedState.isDehydrated;if(s&&(Ji(o,l).flags|=256),l=Nu(o,l,!1),l!==2&&l!==6){if(Bd&&!s){o.errorRecoveryDisabledLanes|=r,Za|=r,i=4;break e}r=Rt,Rt=i,r!==null&&(Rt===null?Rt=r:Rt.push.apply(Rt,r))}i=l}if(r=!1,i!==2)continue}}if(i===1){Ji(e,0),ha(e,t,0,!0);break}e:{switch(a=e,r=i,r){case 0:case 1:throw Error(A(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ha(a,t,Pt,!fa);break e;case 2:Rt=null;break;case 3:case 5:break;default:throw Error(A(329))}if((t&62914560)===t&&(i=hs+300-Qt(),10<i)){if(ha(a,t,Pt,!fa),es(a,0,!0)!==0)break e;On=t,a.timeoutHandle=Ld(dh.bind(null,a,n,Rt,Xo,Nc,t,Pt,Za,Zi,fa,r,"Throttled",-0,0),i);break e}dh(a,n,Rt,Xo,Nc,t,Pt,Za,Zi,fa,r,null,-0,0)}}break}while(!0);Hn(e)}function dh(e,t,n,a,i,r,l,o,s,u,c,d,p,f){e.timeoutHandle=-1;var y=t.subtreeFlags,x=(r&335544064)===r;if(d=null,(x||y&8192||(y&16785408)===16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Dn},Yt=null,Jm(t,r,d),x&&(y=d,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(y.count++,y.waitingForViewTransition=!0,y=cl.bind(y),x.finished.then(y,y))),y=(r&62914560)===r?hs-Qt():(r&4194048)===r?t1-Qt():0,y=xy(d,y),y!==null)){On=r,e.cancelPendingCommit=y(fh.bind(null,e,t,r,n,a,i,l,o,s,u,c,d,null,p,f)),ha(e,r,l,!u);return}fh(e,t,r,n,a,i,l,o,s,u,c,d)}function vx(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],r=i.getSnapshot;i=i.value;try{if(!Kt(r(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ha(e,t,n,a){t=tg(e,t),t&=~Qo,t&=~Za,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var i=t;0<i;){var r=31-Xt(i),l=1<<r;a[r]=-1,i&=~l}n!==0&&ag(e,n,t)}function gs(){return(Ee&6)===0?(kl(0,!1),!1):!0}function Rd(){if(be!==null){if(ze===0)var e=be.return;else e=be,Yn=si=null,md(e),Fi=null,al=0,e=be;for(;e!==null;)Bm(e.alternate,e),e=e.return;be=null}}function Ji(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,Fx(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),On=0,Rd(),Ue=e,be=n=Pn(e.current,null),xe=t,ze=0,Vt=null,fa=!1,sr=gl(e,t),Bd=!1,Zi=Pt=Qo=Za=Da=Je=0,Rt=Zr=null,Nc=!1,$n=tg(e,t),rs(),n}function r1(e,t){de=null,le.H=jo,t===lr||t===ss?(t=Uf(),ze=3):t===sd?(t=Uf(),ze=4):ze=t===Cd?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Vt=t,be===null&&(Je=1,Vo(e,ln(t,e.current)))}function l1(){var e=wt.current;return e===null?!0:(xe&4194048)===xe?Et===null:(xe&62914560)===xe||(xe&536870912)!==0?e===Et:!1}function o1(){var e=le.H;return le.H=jo,e===null?jo:e}function s1(){var e=le.A;return le.A=gx,e}function Zo(){Je=4,fa||(xe&4194048)!==xe&&wt.current!==null||(sr=!0),(Da&134217727)===0&&(Za&134217727)===0||Ue===null||ha(Ue,xe,Pt,!1)}function Nu(e,t,n){var a=Ee;Ee|=2;var i=o1(),r=s1();(Ue!==e||xe!==t)&&(Xo=null,Ji(e,t)),t=!1;var l=Je;e:do try{if(ze!==0&&be!==null){var o=be,s=Vt;switch(ze){case 8:Rd(),l=6;break e;case 3:case 2:case 9:case 6:wt.current===null&&(t=!0);var u=ze;if(ze=0,Vt=null,Oi(e,o,s,u),n&&sr){l=0;break e}break;default:u=ze,ze=0,Vt=null,Oi(e,o,s,u)}}bx(),l=Je;break}catch(c){r1(e,c)}while(!0);return t&&e.shellSuspendCounter++,Yn=si=null,Ee=a,le.H=i,le.A=r,be===null&&(Ue=null,xe=0,rs()),l}function bx(){for(;be!==null;)u1(be)}function xx(e,t){var n=Ee;Ee|=2;var a=o1(),i=s1();Ue!==e||xe!==t?(Xo=null,Io=Qt()+500,Ji(e,t)):sr=gl(e,t);e:do try{if(ze!==0&&be!==null){t=be;var r=Vt;t:switch(ze){case 1:ze=0,Vt=null,Oi(e,t,r,1);break;case 2:case 9:if(Hf(r)){ze=0,Vt=null,ph(t);break}t=function(){ze!==2&&ze!==9||Ue!==e||(ze=7),Hn(e)},r.then(t,t);break e;case 3:ze=7;break e;case 4:ze=5;break e;case 7:Hf(r)?(ze=0,Vt=null,ph(t)):(ze=0,Vt=null,Oi(e,t,r,7));break;case 5:var l=null;switch(be.tag){case 26:l=be.memoizedState;case 5:case 27:var o=be;if(l?O1(l):o.stateNode.complete){ze=0,Vt=null;var s=o.sibling;if(s!==null)be=s;else{var u=o.return;u!==null?(be=u,ms(u)):be=null}break t}}ze=0,Vt=null,Oi(e,t,r,5);break;case 6:ze=0,Vt=null,Oi(e,t,r,6);break;case 8:Rd(),Je=6;break e;default:throw Error(A(462))}}yx();break}catch(c){r1(e,c)}while(!0);return Yn=si=null,le.H=a,le.A=i,Ee=n,be!==null?0:(Ue=null,xe=0,rs(),Je)}function yx(){for(;be!==null&&!Hv();)u1(be)}function u1(e){var t=zm(e.alternate,e,$n);e.memoizedProps=e.pendingProps,t===null?ms(e):be=t}function ph(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=eh(n,t,t.pendingProps,t.type,void 0,xe);break;case 11:t=eh(n,t,t.pendingProps,t.type.render,t.ref,xe);break;case 5:md(t);var a=t;a===ht&&(he?(Ro(a),a.tag===5&&a.stateNode!=null&&(Ge=a.stateNode)):(Ro(a),he=!0));default:Bm(n,t),t=be=Rg(t,$n),t=zm(n,t,$n)}e.memoizedProps=e.pendingProps,t===null?ms(e):be=t}function Oi(e,t,n,a){Yn=si=null,md(t),Fi=null,al=0;var i=t.return;try{if(ox(e,i,t,n,xe)){Je=1,Vo(e,ln(n,e.current)),be=null;return}}catch(r){if(i!==null)throw be=i,r;Je=1,Vo(e,ln(n,e.current)),be=null;return}t.flags&32768?(he||a===1?e=!0:sr||(xe&536870912)!==0?e=!1:(fa=e=!0,(a===2||a===9||a===3||a===6)&&(a=wt.current,a!==null&&a.tag===13&&(a.flags|=16384))),c1(t,e)):ms(t)}function ms(e){var t=e;do{if((t.flags&32768)!==0){c1(t,fa);return}e=t.return;var n=dx(t.alternate,t,$n);if(n!==null){be=n;return}if(t=t.sibling,t!==null){be=t;return}be=t=e}while(t!==null);Je===0&&(Je=5)}function c1(e,t){do{var n=px(e.alternate,e);if(n!==null){n.flags&=32767,be=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){be=e;return}be=e=n}while(e!==null);Je=6,be=null}function fh(e,t,n,a,i,r,l,o,s,u,c,d){e.cancelPendingCommit=null;do vs();while(Ze!==0);if((Ee&6)!==0)throw Error(A(327));if(t!==null){if(t===e.current)throw Error(A(177));e===Ue&&(be=Ue=null,xe=0),ai=t,gn=e,On=n,Tc=i,n1=a,wx(e,t,n,l,o,s,d)}}function wx(e,t,n,a,i,r,l){var o=t.lanes|t.childLanes;if(Ac=o,o|=nd,Iv(e,n,o,a,i,r),Gi=null,(n&335544064)===n?(Yi=Zb(e),a=10262):(Yi=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,Ax(To,function(){return Bc(),null})):(e.callbackNode=null,e.callbackPriority=0),Yo=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=le.T,le.T=null,i=Ne.p,Ne.p=2,r=Ee,Ee|=4;try{fx(e,t,n)}finally{Ee=r,Ne.p=i,le.T=a}}Ze=1,Yo?qi=Px(l,e.containerInfo,Yi,Mc,Dc,Sx,zc,Bc,kx,null,null):(Mc(),Dc(),zc())}function kx(e){if(Ze!==0){var t=gn.onRecoverableError;t(e,{componentStack:null})}}function Sx(){Ze===3&&(Ze=0,Zm(ai,gn),Ze=4)}function Mc(){if(Ze===1){Ze=0;var e=gn,t=ai,n=On,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=le.T,le.T=null;var i=Ne.p;Ne.p=2;var r=Ee;Ee|=4;try{Hr=Po=!1,Im(t,e,n),n=Lc;var l=Eg(e.containerInfo),o=n.focusedElem,s=n.selectionRange;if(l!==o&&o&&o.ownerDocument&&Cg(o.ownerDocument.documentElement,o)){if(s!==null&&td(o)){var u=s.start,c=s.end;if(c===void 0&&(c=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(c,o.value.length);else{var d=o.ownerDocument||document,p=d&&d.defaultView||window;if(p.getSelection){var f=p.getSelection(),y=o.textContent.length,x=Math.min(s.start,y),C=s.end===void 0?x:Math.min(s.end,y);!f.extend&&x>C&&(l=C,C=x,x=l);var g=Mf(o,x),h=Mf(o,C);if(g&&h&&(f.rangeCount!==1||f.anchorNode!==g.node||f.anchorOffset!==g.offset||f.focusNode!==h.node||f.focusOffset!==h.offset)){var m=d.createRange();m.setStart(g.node,g.offset),f.removeAllRanges(),x>C?(f.addRange(m),f.extend(h.node,h.offset)):(m.setEnd(h.node,h.offset),f.addRange(m))}}}}for(d=[],f=o;f=f.parentNode;)f.nodeType===1&&d.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var b=d[o];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}nr=!!_c,Lc=_c=null}finally{Ee=r,Ne.p=i,le.T=a}}e.current=t,Ze=2}}function Dc(){if(Ze===2){Ze=0;var e=gn,t=ai,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=le.T,le.T=null;var a=Ne.p;Ne.p=2;var i=Ee;Ee|=4;try{Vm(e,t.alternate,t)}finally{Ee=i,Ne.p=a,le.T=n}}Ze=3}}function zc(){if(Ze===4||Ze===3){Ze=0;var e=qi;qi=null,Uv();var t=gn,n=ai,a=On,i=n1,r=(a&335544064)===a?10262:10256;if((n.subtreeFlags&r)!==0||(n.flags&r)!==0?Ze=5:(Ze=0,ai=gn=null,d1(t,t.pendingLanes)),r=t.pendingLanes,r===0&&(ka=null),Zc(a),n=n.stateNode,It&&typeof It.onCommitFiberRoot=="function")try{It.onCommitFiberRoot(hl,n,void 0,(n.current.flags&128)===128)}catch{}if(i!==null){n=le.T,r=Ne.p,Ne.p=2,le.T=null;try{for(var l=t.onRecoverableError,o=0;o<i.length;o++){var s=i[o];l(s.value,{componentStack:s.stack})}}finally{le.T=n,Ne.p=r}}if(i=Gi,l=Yi,Yi=null,i!==null&&(Gi=null,l===null&&(l=[]),e!==null))for(s=0;s<i.length;s++)n=(0,i[s])(l),n!==void 0&&e.finished.finally(n);(On&3)!==0&&vs(),Hn(t),r=t.pendingLanes,(a&261930)!==0&&(r&42)!==0?t===xo?Kr++:(Kr=0,xo=t):(Kr=0,xo=null),kl(0,!1)}}function d1(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,xl(t)))}function vs(){return qi!==null&&(qi.skipTransition(),qi=null),Mc(),Dc(),zc(),Bc()}function Bc(){if(Ze!==5)return!1;var e=gn,t=Ac;Ac=0;var n=Zc(On),a=le.T,i=Ne.p;try{Ne.p=32>n?32:n,le.T=null,n=Tc,Tc=null;var r=gn,l=On;if(Ze=0,ai=gn=null,On=0,(Ee&6)!==0)throw Error(A(331));var o=Ee;if(Ee|=4,Wm(r.current),Km(r,r.current,l,n),Ee=o,kl(0,!1),It&&typeof It.onPostCommitFiberRoot=="function")try{It.onPostCommitFiberRoot(hl,r)}catch{}return!0}finally{Ne.p=i,le.T=a,d1(e,t)}}function hh(e,t,n){t=ln(n,t),t=dc(e.stateNode,t,2),e=xa(e,t,2),e!==null&&(ml(e,2),Hn(e))}function Re(e,t,n){if(e.tag===3)hh(e,e,n);else for(;t!==null;){if(t.tag===3){hh(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ka===null||!ka.has(a))){e=ln(n,e),n=Nm(2),a=xa(t,n,2),a!==null&&(Am(n,a,t,e),ml(a,2),Hn(a));break}}t=t.return}}function Au(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new mx;var i=new Set;a.set(t,i)}else i=a.get(t),i===void 0&&(i=new Set,a.set(t,i));i.has(n)||(Bd=!0,i.add(n),e=Cx.bind(null,e,t,n),t.then(e,e))}function Cx(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ue===e&&(xe&n)===n&&((Je===4||Je===3&&(xe&62914560)===xe&&300>Qt()-hs)&&(Ee&2)===0?Ji(e,0):Qo|=n,Zi===xe&&(Zi=0)),Hn(e)}function p1(e,t){t===0&&(t=ng()),e=oi(e,t),e!==null&&(ml(e,t),Hn(e))}function Ex(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),p1(e,n)}function Nx(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(A(314))}a!==null&&a.delete(t),p1(e,n)}function Ax(e,t){return Ic(e,t)}var $i=null,ki=null,Rc=!1,Ko=!1,Tu=!1,ga=0;function Hn(e){e!==ki&&e.next===null&&(ki===null?$i=ki=e:ki=ki.next=e),Ko=!0,Rc||(Rc=!0,Mx())}function kl(e,t){if(!Tu&&Ko){Tu=!0;do for(var n=!1,a=$i;a!==null;){if(!t)if(e!==0){var i=a.pendingLanes;if(i===0)var r=0;else{var l=a.suspendedLanes,o=a.pingedLanes;r=(1<<31-Xt(42|e)+1)-1,r&=i&~(l&~o),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,gh(a,r))}else r=xe,r=es(a,a===Ue?r:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(r&3)===0||gl(a,r)||(n=!0,gh(a,r));a=a.next}while(n);Tu=!1}}function Tx(){f1()}function f1(){Ko=Rc=!1;var e=0;ga!==0&&Ux()&&(e=ga);for(var t=Qt(),n=null,a=$i;a!==null;){var i=a.next,r=h1(a,t);r===0?(a.next=null,n===null?$i=i:n.next=i,i===null&&(ki=n)):(n=a,(e!==0||(r&3)!==0)&&(Ko=!0)),a=i}Ze!==0&&Ze!==5||kl(e,!1),ga!==0&&(ga=0)}function h1(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,i=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var l=31-Xt(r),o=1<<l,s=i[l];s===-1?((o&n)===0||(o&a)!==0)&&(i[l]=Qv(o,t)):s<=t&&(e.expiredLanes|=o),r&=~o}if(t=Ue,n=xe,n=es(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(ze===2||ze===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&lu(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||gl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&lu(a),Zc(n)){case 2:case 8:n=Wh;break;case 32:n=To;break;case 268435456:n=eg;break;default:n=To}return a=g1.bind(null,e),n=Ic(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&lu(a),e.callbackPriority=2,e.callbackNode=null,2}function g1(e,t){if(Ze!==0&&Ze!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(vs()&&e.callbackNode!==n)return null;var a=xe;return a=es(e,e===Ue?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(i1(e,a,t),h1(e,Qt()),e.callbackNode!=null&&e.callbackNode===n?g1.bind(null,e):null)}function gh(e,t){if(vs())return null;i1(e,t,!0)}function Mx(){jx(function(){(Ee&6)!==0?Ic($h,Tx):f1()})}function Od(){if(ga===0){var e=Wa;e===0&&(e=Fl,Fl<<=1,(Fl&261888)===0&&(Fl=256)),ga=e}return ga}function mh(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:lo(e)}function Dx(e,t,n,a,i){if(t==="submit"&&n&&n.stateNode===i){var r=mh((i[Ut]||null).action),l=a.submitter;l&&(t=(t=l[Ut]||null)?mh(t.formAction):l.getAttribute("formAction"),t!==null&&(r=t,l=null));var o=new ns("action","action",null,a,i);e.push({event:o,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(ga!==0){var s=new FormData(i,l);uc(n,{pending:!0,data:s,method:i.method,action:r},null,s)}}else typeof r=="function"&&(o.preventDefault(),s=new FormData(i,l),uc(n,{pending:!0,data:s,method:i.method,action:r},r,s))},currentTarget:i}]})}}for(eo=0;eo<$u.length;eo++)to=$u[eo],vh=to.toLowerCase(),bh=to[0].toUpperCase()+to.slice(1),mn(vh,"on"+bh);var to,vh,bh,eo;mn(Ag,"onAnimationEnd");mn(Tg,"onAnimationIteration");mn(Mg,"onAnimationStart");mn("dblclick","onDoubleClick");mn("focusin","onFocus");mn("focusout","onBlur");mn(Vb,"onTransitionRun");mn(qb,"onTransitionStart");mn(Gb,"onTransitionCancel");mn(Dg,"onTransitionEnd");Qi("onMouseEnter",["mouseout","mouseover"]);Qi("onMouseLeave",["mouseout","mouseover"]);Qi("onPointerEnter",["pointerout","pointerover"]);Qi("onPointerLeave",["pointerout","pointerover"]);ri("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ri("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ri("onBeforeInput",["compositionend","keypress","textInput","paste"]);ri("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ri("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ri("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ll="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ll));function m1(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],i=a.event;a=a.listeners;e:{var r=void 0;if(t)for(var l=a.length-1;0<=l;l--){var o=a[l],s=o.instance,u=o.currentTarget;if(o=o.listener,s!==r&&i.isPropagationStopped())break e;r=o,i.currentTarget=u;try{r(i)}catch(c){Do(c)}i.currentTarget=null,r=s}else for(l=0;l<a.length;l++){if(o=a[l],s=o.instance,u=o.currentTarget,o=o.listener,s!==r&&i.isPropagationStopped())break e;r=o,i.currentTarget=u;try{r(i)}catch(c){Do(c)}i.currentTarget=null,r=s}}}}function ve(e,t){var n=t[pf];n===void 0&&(n=t[pf]=new Set);var a=e+"__bubble";n.has(a)||(v1(t,e,2,!1),n.add(a))}function Mu(e,t,n){var a=0;t&&(a|=4),v1(n,e,a,t)}var no="_reactListening"+Math.random().toString(36).slice(2);function _d(e){if(!e[no]){e[no]=!0,sg.forEach(function(n){n!=="selectionchange"&&(zx.has(n)||Mu(n,!1,e),Mu(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[no]||(t[no]=!0,Mu("selectionchange",!1,t))}}function v1(e,t,n,a){switch(V1(t)){case 2:var i=Sy;break;case 8:i=Cy;break;default:i=qd}n=i.bind(null,t,n,e),i=void 0,!Xu||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Du(e,t,n,a,i){var r=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var l=a.tag;if(l===3||l===4){var o=a.stateNode.containerInfo;if(o===i)break;if(l===4)for(l=a.return;l!==null;){var s=l.tag;if((s===3||s===4)&&l.stateNode.containerInfo===i)return;l=l.return}for(;o!==null;){if(l=Ga(o),l===null)return;if(s=l.tag,s===5||s===6||s===26||s===27){a=r=l;continue e}o=o.parentNode}}a=a.return}mg(function(){var u=r,c=Jc(n),d=[];e:{var p=zg.get(e);if(p!==void 0){var f=ns,y=e;switch(e){case"keypress":if(so(n)===0)break e;case"keydown":case"keyup":f=vb;break;case"focusin":y="focus",f=pu;break;case"focusout":y="blur",f=pu;break;case"beforeblur":case"afterblur":f=pu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=yf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=rb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=kb;break;case Ag:case Tg:case Mg:f=sb;break;case Dg:f=Cb;break;case"scroll":case"scrollend":f=ab;break;case"wheel":f=Nb;break;case"copy":case"cut":case"paste":f=cb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=kf;break;case"submit":f=yb;break;case"toggle":case"beforetoggle":f=Tb}var x=(t&4)!==0,C=!x&&(e==="scroll"||e==="scrollend"),g=x?p!==null?p+"Capture":null:p;x=[];for(var h=u,m;h!==null;){var b=h;if(m=b.stateNode,b=b.tag,b!==5&&b!==26&&b!==27||m===null||g===null||(b=$r(h,g),b!=null&&x.push(ol(h,b,m))),C)break;h=h.return}0<x.length&&(p=new f(p,y,null,n,c),d.push({event:p,listeners:x}))}}if((t&7)===0){e:{if(f=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",f&&n!==Iu&&(y=n.relatedTarget||n.fromElement)&&(Ga(y)||y[ir]))break e;(p||f)&&(y=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,p?(f=n.relatedTarget||n.toElement,p=u,f=f?Ga(f):null,f!==null&&(C=fl(f),x=f.tag,f!==C||x!==5&&x!==27&&x!==6)&&(f=null)):(p=null,f=u),p!==f&&(x=yf,b="onMouseLeave",g="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(x=kf,b="onPointerLeave",g="onPointerEnter",h="pointer"),C=p==null?y:_r(p),m=f==null?y:_r(f),y=new x(b,h+"leave",p,n,c),y.target=C,y.relatedTarget=m,b=null,Ga(c)===u&&(x=new x(g,h+"enter",f,n,c),x.target=m,x.relatedTarget=C,b=x),C=b,x=p&&f?_u(p,f,Bx):null,p!==null&&xh(d,y,p,x,!1),f!==null&&C!==null&&xh(d,C,f,x,!0)))}e:{if(p=u?_r(u):window,f=p.nodeName&&p.nodeName.toLowerCase(),f==="select"||f==="input"&&p.type==="file")var k=Nf;else if(Ef(p))if(kg)k=Ub;else{k=Lb;var N=_b}else f=p.nodeName,!f||f.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?u&&Kc(u.elementType)&&(k=Nf):k=Hb;if(k&&(k=k(e,u))){wg(d,k,n,c);break e}N&&N(e,p,u)}switch(N=u?_r(u):window,e){case"focusin":(Ef(N)||N.contentEditable==="true")&&(Ti=N,Ku=u,jr=null);break;case"focusout":jr=Ku=Ti=null;break;case"mousedown":Ju=!0;break;case"contextmenu":case"mouseup":case"dragend":Ju=!1,Df(d,n,c);break;case"selectionchange":if(jb)break;case"keydown":case"keyup":Df(d,n,c)}var z;if(ed)e:{switch(e){case"compositionstart":var O="onCompositionStart";break e;case"compositionend":O="onCompositionEnd";break e;case"compositionupdate":O="onCompositionUpdate";break e}O=void 0}else Ai?xg(e,n)&&(O="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(O="onCompositionStart");O&&(bg&&n.locale!=="ko"&&(Ai||O!=="onCompositionStart"?O==="onCompositionEnd"&&Ai&&(z=vg()):(da=c,$c="value"in da?da.value:da.textContent,Ai=!0)),N=Jo(u,O),0<N.length&&(O=new wf(O,e,null,n,c),d.push({event:O,listeners:N}),z?O.data=z:(z=yg(n),z!==null&&(O.data=z)))),(z=Db?zb(e,n):Bb(e,n))&&(O=Jo(u,"onBeforeInput"),0<O.length&&(N=new wf("onBeforeInput","beforeinput",null,n,c),d.push({event:N,listeners:O}),N.data=z)),Dx(d,e,u,n,c)}m1(d,t)})}function ol(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jo(e,t){for(var n=t+"Capture",a=[];e!==null;){var i=e,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=$r(e,n),i!=null&&a.unshift(ol(e,i,r)),i=$r(e,t),i!=null&&a.push(ol(e,i,r))),e.tag===3)return a;e=e.return}return[]}function Bx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function xh(e,t,n,a,i){for(var r=t._reactName,l=[];n!==null&&n!==a;){var o=n,s=o.alternate,u=o.stateNode;if(o=o.tag,s!==null&&s===a)break;o!==5&&o!==26&&o!==27||u===null||(s=u,i?(u=$r(n,r),u!=null&&l.unshift(ol(n,u,s))):i||(u=$r(n,r),u!=null&&l.push(ol(n,u,s)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}var Rx=/\r\n?/g,Ox=/\u0000|\uFFFD/g;function yh(e){return(typeof e=="string"?e:""+e).replace(Rx,`
`).replace(Ox,"")}function b1(e,t){return t=yh(t),yh(e)===t}function Be(e,t,n,a,i,r){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Ii(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Ii(e,""+a);else return;break;case"className":ql(e,"class",a);break;case"tabIndex":ql(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":ql(e,n,a);break;case"style":gg(e,a,r);return;case"data":if(t!=="object"){ql(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=lo(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(t!=="input"&&Be(e,t,"name",i.name,i,null),Be(e,t,"formEncType",i.formEncType,i,null),Be(e,t,"formMethod",i.formMethod,i,null),Be(e,t,"formTarget",i.formTarget,i,null)):(Be(e,t,"encType",i.encType,i,null),Be(e,t,"method",i.method,i,null),Be(e,t,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=lo(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Dn);return;case"onScroll":a!=null&&ve("scroll",e);return;case"onScrollEnd":a!=null&&ve("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(A(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(A(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=lo(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":ve("beforetoggle",e),ve("toggle",e),ro(e,"popover",a);break;case"xlinkActuate":Vn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Vn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Vn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Vn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Vn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Vn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Vn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Vn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Vn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":ro(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=tb.get(n)||n,ro(e,n,a);else return}we=!0}function Oc(e,t,n,a,i,r){switch(n){case"style":gg(e,a,r);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(A(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(A(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")Ii(e,a);else if(typeof a=="number"||typeof a=="bigint")Ii(e,""+a);else return;break;case"onScroll":a!=null&&ve("scroll",e);return;case"onScrollEnd":a!=null&&ve("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Dn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ug.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),r=n.slice(2,i?n.length-7:void 0),t=e[Ut]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(r,t,i),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(r,a,i);break e}we=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):ro(e,n,a)}return}we=!0}function yt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ve("error",e),ve("load",e);var a=!1,i=!1,r;for(r in n)if(n.hasOwnProperty(r)){var l=n[r];if(l!=null)switch(r){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(A(137,t));default:Be(e,t,r,l,n,null)}}i&&Be(e,t,"srcSet",n.srcSet,n,null),a&&Be(e,t,"src",n.src,n,null);return;case"input":ve("invalid",e);var o=r=l=i=null,s=null,u=null;for(a in n)if(n.hasOwnProperty(a)){var c=n[a];if(c!=null)switch(a){case"name":i=c;break;case"type":l=c;break;case"checked":s=c;break;case"defaultChecked":u=c;break;case"value":r=c;break;case"defaultValue":o=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(A(137,t));break;default:Be(e,t,a,c,n,null)}}pg(e,r,o,s,u,l,i,!1);return;case"select":ve("invalid",e),a=l=r=null;for(i in n)if(n.hasOwnProperty(i)&&(o=n[i],o!=null))switch(i){case"value":r=o;break;case"defaultValue":l=o;break;case"multiple":a=o;default:Be(e,t,i,o,n,null)}t=r,n=l,e.multiple=!!a,t!=null?Li(e,!!a,t,!1):n!=null&&Li(e,!!a,n,!0);return;case"textarea":ve("invalid",e),r=i=a=null;for(l in n)if(n.hasOwnProperty(l)&&(o=n[l],o!=null))switch(l){case"value":a=o;break;case"defaultValue":i=o;break;case"children":r=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(A(91));break;default:Be(e,t,l,o,n,null)}hg(e,a,i,r);return;case"option":for(s in n)if(n.hasOwnProperty(s)&&(a=n[s],a!=null))switch(s){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Be(e,t,s,a,n,null)}return;case"dialog":ve("beforetoggle",e),ve("toggle",e),ve("cancel",e),ve("close",e);break;case"iframe":case"object":ve("load",e);break;case"video":case"audio":for(a=0;a<ll.length;a++)ve(ll[a],e);break;case"image":ve("error",e),ve("load",e);break;case"details":ve("toggle",e);break;case"embed":case"source":case"link":ve("error",e),ve("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(a=n[u],a!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(A(137,t));default:Be(e,t,u,a,n,null)}return;default:if(Kc(t)){for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!==void 0&&Oc(e,t,c,a,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(a=n[o],a!=null&&Be(e,t,o,a,n,null))}var _x={};function Lx(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,l=null,o=null,s=null,u=null,c=null;for(f in n){var d=n[f];if(n.hasOwnProperty(f)&&d!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":s=d;default:a.hasOwnProperty(f)||Be(e,t,f,null,a,d)}}for(var p in a){var f=a[p];if(d=n[p],a.hasOwnProperty(p)&&(f!=null||d!=null))switch(p){case"type":f!==d&&(we=!0),r=f;break;case"name":f!==d&&(we=!0),i=f;break;case"checked":f!==d&&(we=!0),u=f;break;case"defaultChecked":f!==d&&(we=!0),c=f;break;case"value":f!==d&&(we=!0),l=f;break;case"defaultValue":f!==d&&(we=!0),o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(A(137,t));break;default:f!==d&&Be(e,t,p,f,a,d)}}Qu(e,l,o,s,u,c,r,i);return;case"select":f=l=o=p=null;for(r in n)if(s=n[r],n.hasOwnProperty(r)&&s!=null)switch(r){case"value":break;case"multiple":f=s;default:a.hasOwnProperty(r)||Be(e,t,r,null,a,s)}for(i in a)if(r=a[i],s=n[i],a.hasOwnProperty(i)&&(r!=null||s!=null))switch(i){case"value":r!==s&&(we=!0),p=r;break;case"defaultValue":r!==s&&(we=!0),o=r;break;case"multiple":r!==s&&(we=!0),l=r;default:r!==s&&Be(e,t,i,r,a,s)}t=o,n=l,a=f,p!=null?Li(e,!!n,p,!1):!!a!=!!n&&(t!=null?Li(e,!!n,t,!0):Li(e,!!n,n?[]:"",!1));return;case"textarea":f=p=null;for(o in n)if(i=n[o],n.hasOwnProperty(o)&&i!=null&&!a.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Be(e,t,o,null,a,i)}for(l in a)if(i=a[l],r=n[l],a.hasOwnProperty(l)&&(i!=null||r!=null))switch(l){case"value":i!==r&&(we=!0),p=i;break;case"defaultValue":i!==r&&(we=!0),f=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(A(91));break;default:i!==r&&Be(e,t,l,i,a,r)}fg(e,p,f);return;case"option":for(var y in n)if(p=n[y],n.hasOwnProperty(y)&&p!=null&&!a.hasOwnProperty(y))switch(y){case"selected":e.selected=!1;break;default:Be(e,t,y,null,a,p)}for(s in a)if(p=a[s],f=n[s],a.hasOwnProperty(s)&&p!==f&&(p!=null||f!=null))switch(s){case"selected":p!==f&&(we=!0),e.selected=p&&typeof p!="function"&&typeof p!="symbol";break;default:Be(e,t,s,p,a,f)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)p=n[x],n.hasOwnProperty(x)&&p!=null&&!a.hasOwnProperty(x)&&Be(e,t,x,null,a,p);for(u in a)if(p=a[u],f=n[u],a.hasOwnProperty(u)&&p!==f&&(p!=null||f!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(A(137,t));break;default:Be(e,t,u,p,a,f)}return;default:if(Kc(t)){for(var C in n)p=n[C],n.hasOwnProperty(C)&&p!==void 0&&!a.hasOwnProperty(C)&&Oc(e,t,C,void 0,a,p);for(c in a)p=a[c],f=n[c],!a.hasOwnProperty(c)||p===f||p===void 0&&f===void 0||Oc(e,t,c,p,a,f);return}}for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!a.hasOwnProperty(g)&&Be(e,t,g,null,a,p);for(d in a)p=a[d],f=n[d],!a.hasOwnProperty(d)||p===f||p==null&&f==null||Be(e,t,d,p,a,f)}function wh(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Hx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var i=n[a],r=i.transferSize,l=i.initiatorType,o=i.duration;if(r&&o&&wh(l)){for(l=0,o=i.responseEnd,a+=1;a<n.length;a++){var s=n[a],u=s.startTime;if(u>o)break;var c=s.transferSize,d=s.initiatorType;c&&wh(d)&&(s=s.responseEnd,l+=c*(s<o?1:(o-u)/(s-u)))}if(--a,t+=8*(r+l)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var _c=null,Lc=null;function sl(e){return e.nodeType===9?e:e.ownerDocument}function kh(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function x1(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function y1(e,t,n,a){return n=sl(n).createElement(e),n[mt]=a,n[Ut]=t,yt(n,e,t),ft(n),n}function Hc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var zu=null;function Ux(){var e=window.event;return e&&e.type==="popstate"?e===zu?!1:(zu=e,!0):(zu=null,!1)}var Ld=typeof setTimeout=="function"?setTimeout:void 0,Fx=typeof clearTimeout=="function"?clearTimeout:void 0,Sh=typeof Promise=="function"?Promise:void 0,Ch=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ld,jx=typeof queueMicrotask=="function"?queueMicrotask:typeof Sh<"u"?function(e){return Sh.resolve(null).then(e).catch(Vx)}:Ld;function Vx(e){setTimeout(function(){throw e})}function Ba(e){return e==="head"}function Eh(e,t){var n=t,a=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(i),ar(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")Ru(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Ru(n);for(var r=n.firstChild;r;){var l=r.nextSibling,o=r.nodeName;r[vl]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=l}}else n==="body"&&Ru(e.ownerDocument.body);n=i}while(n);ar(t)}function Nh(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function w1(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var i=a=0;i<t.length;i++){var r=t[i];0<r.width&&0<r.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function k1(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function S1(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Uc(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return S1(t,n,e)}function qx(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return S1(t,n,e)}function Gx(e){return e.documentElement.clientHeight}function Yx(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Px(e,t,n,a,i,r,l,o,s){var u=t.nodeType===9?t:t.ownerDocument;try{var c=u.startViewTransition({update:function(){var p=u.defaultView,f=p.navigation&&p.navigation.transition,y=u.fonts.status;a();var x=[];if(y==="loaded"&&(Gx(u),u.fonts.status==="loading"&&x.push(u.fonts.ready)),y=x.length,e!==null)for(var C=e.suspenseyImages,g=0,h=0;h<C.length;h++){var m=C[h];if(!m.complete){var b=m.getBoundingClientRect();if(0<b.bottom&&0<b.right&&b.top<p.innerHeight&&b.left<p.innerWidth){if(g+=_1(m),g>ko){x.length=y;break}m=new Promise(Yx.bind(m)),x.push(m)}}}if(0<x.length)return p=Promise.race([Promise.all(x),new Promise(function(k){return setTimeout(k,500)})]).then(i,i),(f?Promise.allSettled([f.finished,p]):p).then(r,r);if(i(),f)return f.finished.then(r,r);r()},types:n});u.__reactViewTransition=c;var d=[];return c.ready.then(function(){for(var p=u.documentElement.getAnimations({subtree:!0}),f=0;f<p.length;f++){var y=p[f],x=y.effect,C=x.pseudoElement;if(C!=null&&C.startsWith("::view-transition")){d.push(y),y=x.getKeyframes();for(var g=C=void 0,h=!0,m=0;m<y.length;m++){var b=y[m],k=b.width;if(C===void 0)C=k;else if(C!==k){h=!1;break}if(k=b.height,g===void 0)g=k;else if(g!==k){h=!1;break}delete b.width,delete b.height,b.transform==="none"&&delete b.transform}h&&C!==void 0&&g!==void 0&&(x.setKeyframes(y),h=getComputedStyle(x.target,x.pseudoElement),h.width!==C||h.height!==g)&&(h=y[0],h.width=C,h.height=g,h=y[y.length-1],h.width=C,h.height=g,x.setKeyframes(y))}}l()},function(p){u.__reactViewTransition===c&&(u.__reactViewTransition=null);try{if(typeof p=="object"&&p!==null)switch(p.name){case"InvalidStateError":(p.message==="View transition was skipped because document visibility state is hidden."||p.message==="Skipping view transition because document visibility state has become hidden."||p.message==="Skipping view transition because viewport size changed."||p.message==="Transition was aborted because of invalid state")&&(p=null)}p!==null&&s(p)}finally{a(),i(),l()}}),c.finished.finally(function(){for(var p=0;p<d.length;p++)d[p].cancel();u.__reactViewTransition===c&&(u.__reactViewTransition=null),o()}),c}catch{return a(),i(),l(),null}}function Ya(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Ya.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Fe({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Ya.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],i=0;i<n.length;i++){var r=n[i].effect;r!==null&&r.target===e&&r.pseudoElement===t&&a.push(n[i])}return a};Ya.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function C1(e){return{name:e,group:new Ya("group",e),imagePair:new Ya("image-pair",e),old:new Ya("old",e),new:new Ya("new",e)}}function Jt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Jt.prototype.addEventListener=function(e,t,n){var a=null,i=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(E1(r,e,t,n)===-1){var l=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(s){l.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),a!==null&&(i=l.removeEventListener.bind(l,e,t,n),a.addEventListener("abort",i,{once:!0}),i=a.removeEventListener.bind(a,"abort",i)),a=Wi(n),r.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:i}),Ht(this._fragmentFiber.child,!1,Qx,e,o,a)}this._eventListeners=r}};function Qx(e,t,n,a){return lt(e).addEventListener(t,n,a),!1}Jt.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=E1(a,e,t,n),t!==-1)){var i=a[t];n=i.attachedListener;var r=i.cleanup;i=Wi(i.optionsOrUseCapture),Ht(this._fragmentFiber.child,!1,Ix,e,n,i),a.splice(t,1),r!==null&&r()}};function Ix(e,t,n,a){return lt(e).removeEventListener(t,n,a),!1}function Wi(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Ah(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function E1(e,t,n,a){if(e.length===0)return-1;a=Ah(a);for(var i=0;i<e.length;i++){var r=e[i];if(r.type===t&&r.listener===n&&Ah(r.optionsOrUseCapture)===a)return i}return-1}Jt.prototype.dispatchEvent=function(e){var t=ii(this._fragmentFiber);if(t===null)return!0;t=lt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var i=0;i<n.length;i++){var r=n[i];a.addEventListener(r.type,r.attachedListener,Wi(r.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(i=0;i<n.length;i++)r=n[i],a.removeEventListener(r.type,r.attachedListener,Wi(r.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};Jt.prototype.focus=function(e){Ht(this._fragmentFiber.child,!0,N1,e,void 0,void 0)};function N1(e,t){return e.tag===6?!1:(e=lt(e),ry(e,t))}Jt.prototype.focusLast=function(e){var t=[];Ht(this._fragmentFiber.child,!0,Hd,t,void 0,void 0);for(var n=t.length-1;0<=n&&!N1(t[n],e);n--);};function Hd(e,t){return t.push(e),!1}Jt.prototype.blur=function(){var e=ii(this._fragmentFiber);e!==null&&(e=lt(e),e=sl(e).activeElement,e!==null&&Ht(this._fragmentFiber.child,!1,Xx,e,void 0,void 0))};function Xx(e,t){return e.tag===6?!1:(e=lt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Jt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Ht(this._fragmentFiber.child,!1,Zx,e,void 0,void 0)};function Zx(e,t){return e.tag===6||(e=lt(e),t.observe(e)),!1}Jt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Ht(this._fragmentFiber.child,!1,Kx,e,void 0,void 0);for(var n=t=0;n<hn.length;n++){var a=hn[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):hn[t++]=a}hn.length=t}};function Kx(e,t){return e.tag===6||(e=lt(e),t.unobserve(e)),!1}var hn=[],Bu=!1;function Jx(e,t,n){hn.push({fragmentInstance:e,observer:t,instance:n}),Bu||(Bu=!0,ly(function(){Bu=!1;var a=hn;hn=[];for(var i=0;i<a.length;i++){var r=a[i];r.observer.unobserve(r.instance)}}))}Jt.prototype.getClientRects=function(){var e=[];return Ht(this._fragmentFiber.child,!1,$x,e,void 0,void 0),e};function $x(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=lt(e),t.push.apply(t,e.getClientRects());return!1}Jt.prototype.getRootNode=function(e){var t=ii(this._fragmentFiber);return t===null?this:lt(t).getRootNode(e)};Jt.prototype.compareDocumentPosition=function(e){var t=ii(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Ht(this._fragmentFiber.child,!1,Hd,n,void 0,void 0);var a=lt(t);if(n.length===0){if(n=a,lf(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=a=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Xh(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=lt(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=lt(n[0]),i=lt(n[n.length-1]);var r=lf(this._fragmentFiber)?t.parentElement:a;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var l=t.compareDocumentPosition(e),o=i.compareDocumentPosition(e),s=l&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=a&&r&&l&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||r&&i===e||s||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!r&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:l,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Wx(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Wx(e,t,n,a,i){var r=Ga(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){n=!0;break e}r=r.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=i.ownerDocument,i===r||i===r.documentElement||i===r.body;e:{for(r=t,t=ii(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===n)&&(t=_u(n,r,of),t===null?t=!1:(Ht(t,!0,Mv,r,n),r=Si,Si=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===a)&&(t=_u(a,r,of),t===null?t=!1:(Ht(t,!0,Dv,r,a),r=Si,Ou=Si=null,t=r!==null)),t):!1}function Th(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Jt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(A(566));var t=[];Ht(this._fragmentFiber.child,!1,Hd,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=Xh(this._fragmentFiber);if(a=n?a[1]||a[0]||ii(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=lt(a),Th(e,n);return}if(a=lt(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var i=t[a];i.tag===6?(i=lt(i),Th(i,n)):lt(i).scrollIntoView(e),a+=n?-1:1}};function ey(e,t){return e=lt(e),A1(e,t),!1}function A1(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function T1(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.addEventListener(i.type,i.attachedListener,Wi(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){for(var l=0,o=0;o<hn.length;o++){var s=hn[o];(s.fragmentInstance!==t||s.observer!==r||s.instance!==e)&&(hn[l++]=s)}hn.length=l,r.observe(e)}),A1(e,t))}function ty(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.removeEventListener(i.type,i.attachedListener,Wi(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){typeof r.rootMargin=="string"?Jx(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Fc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Fc(n),ts(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function ny(e,t,n,a){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[vl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=sn(e.nextSibling),e===null)break}return null}function ay(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=sn(e.nextSibling),e===null))return null;return e}function M1(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=sn(e.nextSibling),e===null))return null;return e}function jc(e){return e.data==="$?"||e.data==="$~"}function Ud(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function iy(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function sn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Vc=null;function Mh(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return sn(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Dh(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function ry(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function ly(e){Ch(function(){Ch(function(t){return e(t)})})}function D1(e,t,n){switch(t=sl(n),e){case"html":if(e=t.documentElement,!e)throw Error(A(452));return e;case"head":if(e=t.head,!e)throw Error(A(453));return e;case"body":if(e=t.body,!e)throw Error(A(454));return e;default:throw Error(A(451))}}function z1(e,t,n){for(var a in n){var i=n[a];n.hasOwnProperty(a)&&i!=null&&Be(e,t,a,null,_x,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Dn&&(e.onclick=null),ts(e)}function Ru(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ts(e)}var un=new Map,zh=new Set;function ul(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var ta=Ne.d;Ne.d={f:oy,r:sy,D:uy,C:cy,L:dy,m:py,X:hy,S:fy,M:gy};function oy(){var e=ta.f(),t=gs();return e||t}function sy(e){var t=rr(e);t!==null&&t.tag===5&&t.type==="form"?gm(t):ta.r(e)}var ur=typeof document>"u"?null:document;function B1(e,t,n){var a=ur;if(a&&typeof t=="string"&&t){var i=rn(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),zh.has(i)||(zh.add(i),e={rel:e,crossOrigin:n,href:t},a.querySelector(i)===null&&(t=a.createElement("link"),yt(t,"link",e),ft(t),a.head.appendChild(t)))}}function uy(e){ta.D(e),B1("dns-prefetch",e,null)}function cy(e,t){ta.C(e,t),B1("preconnect",e,t)}function dy(e,t,n){ta.L(e,t,n);var a=ur;if(a&&e&&t){var i='link[rel="preload"][as="'+rn(t)+'"]';t==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+rn(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+rn(n.imageSizes)+'"]')):i+='[href="'+rn(e)+'"]';var r=i;switch(t){case"style":r=er(e);break;case"script":r=cr(e)}if(!(un.has(r)||(e=Fe({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),un.set(r,e),a.querySelector(i)!==null||t==="style"&&a.querySelector(Sl(r))||t==="script"&&a.querySelector(Cl(r))))){var l=a.createElement("link");yt(l,"link",e),t==="style"&&(l[Mo]=!0,l.onload=l.onerror=function(){og(l)}),ft(l),a.head.appendChild(l)}}}function py(e,t){ta.m(e,t);var n=ur;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+rn(a)+'"][href="'+rn(e)+'"]',r=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=cr(e)}if(!un.has(r)&&(e=Fe({rel:"modulepreload",href:e},t),un.set(r,e),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Cl(r)))return}a=n.createElement("link"),yt(a,"link",e),ft(a),n.head.appendChild(a)}}}function fy(e,t,n){ta.S(e,t,n);var a=ur;if(a&&e){var i=_i(a).hoistableStyles,r=er(e);t=t||"default";var l=i.get(r);if(!l){var o={loading:0,preload:null};if(l=a.querySelector(Sl(r)))o.loading=5;else{e=Fe({rel:"stylesheet",href:e,"data-precedence":t},n),(n=un.get(r))&&Fd(e,n);var s=l=a.createElement("link");ft(s),yt(s,"link",e),s._p=new Promise(function(u,c){s.onload=u,s.onerror=c}),s.addEventListener("load",function(){o.loading|=1}),s.addEventListener("error",function(){o.loading|=2}),o.loading|=4,yo(l,t,a)}l={type:"stylesheet",instance:l,count:1,state:o},i.set(r,l)}}}function hy(e,t){ta.X(e,t);var n=ur;if(n&&e){var a=_i(n).hoistableScripts,i=cr(e),r=a.get(i);r||(r=n.querySelector(Cl(i)),r||(e=Fe({src:e,async:!0},t),(t=un.get(i))&&jd(e,t),r=n.createElement("script"),ft(r),yt(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function gy(e,t){ta.M(e,t);var n=ur;if(n&&e){var a=_i(n).hoistableScripts,i=cr(e),r=a.get(i);r||(r=n.querySelector(Cl(i)),r||(e=Fe({src:e,async:!0,type:"module"},t),(t=un.get(i))&&jd(e,t),r=n.createElement("script"),ft(r),yt(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function Bh(e,t,n,a){var i=(i=ma.current)?ul(i):null;if(!i)throw Error(A(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=er(n.href),t=_i(i).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=er(n.href);var r=_i(i).hoistableStyles,l=r.get(e);if(l||(i=i.ownerDocument||i,l={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,l),(r=i.querySelector(Sl(e)))?r._p||(l.instance=r,l.state.loading=5):(r=un.get(e),r||(r={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},un.set(e,r)),my(i,e,r,l.state))),t&&a===null)throw Error(A(528,""));return l}if(t&&a!==null)throw Error(A(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=cr(n),t=_i(i).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(A(444,e))}}function er(e){return'href="'+rn(e)+'"'}function Sl(e){return'link[rel="stylesheet"]['+e+"]"}function R1(e){return Fe({},e,{"data-precedence":e.precedence,precedence:null})}function my(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Mo]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[Mo]=!0,t.onload=t.onerror=og.bind(null,t),yt(t,"link",n),ft(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function cr(e){return'[src="'+rn(e)+'"]'}function Cl(e){return"script[async]"+e}function Rh(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+rn(n.href)+'"]');if(a)return t.instance=a,ft(a),a;var i=Fe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),ft(a),yt(a,"style",i),yo(a,n.precedence,e),t.instance=a;case"stylesheet":i=er(n.href);var r=e.querySelector(Sl(i));if(r)return t.state.loading|=4,t.instance=r,ft(r),r;a=R1(n),(i=un.get(i))&&Fd(a,i),r=(e.ownerDocument||e).createElement("link"),ft(r);var l=r;return l._p=new Promise(function(o,s){l.onload=o,l.onerror=s}),yt(r,"link",a),t.state.loading|=4,yo(r,n.precedence,e),t.instance=r;case"script":return r=cr(n.src),(i=e.querySelector(Cl(r)))?(t.instance=i,ft(i),i):(a=n,(i=un.get(r))&&(a=Fe({},n),jd(a,i)),e=e.ownerDocument||e,i=e.createElement("script"),ft(i),yt(i,"link",a),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(A(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,yo(a,n.precedence,e));return t.instance}function yo(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,r=i,l=0;l<a.length;l++){var o=a[l];if(o.dataset.precedence===t)r=o;else if(r!==i)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Fd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function jd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var wo=null;function Oh(e,t,n){if(wo===null){var a=new Map,i=wo=new Map;i.set(n,a)}else i=wo,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var r=n[i];if(!(r[vl]||r[mt]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var l=r.getAttribute(t)||"";l=e+l;var o=a.get(l);o?o.push(r):a.set(l,[r])}}return a}function qc(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function vy(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function _h(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function O1(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function _1(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Lh(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=_1(t),e.suspenseyImages.push(t)),e=yy.bind(e),t.decode().then(e,e))}function by(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=er(a.href),r=t.querySelector(Sl(i));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=cl.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=r,ft(r);return}r=t.ownerDocument||t,a=R1(a),(i=un.get(i))&&Fd(a,i),r=r.createElement("link"),ft(r);var l=r;l._p=new Promise(function(o,s){l.onload=o,l.onerror=s}),yt(r,"link",a),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=cl.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var ko=0;function xy(e,t){return e.stylesheets&&e.count===0&&So(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&So(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&ko===0&&(ko=62500*Hx());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&So(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>ko?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function L1(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)So(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function cl(){this.count--,L1(this)}function yy(){this.imgCount--,L1(this)}var $o=null;function So(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,$o=new Map,t.forEach(wy,e),$o=null,cl.call(e))}function wy(e,t){if(!(t.state.loading&4)){var n=$o.get(e);if(n)var a=n.get(null);else{n=new Map,$o.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var l=i[r];(l.nodeName==="LINK"||l.getAttribute("media")!=="not all")&&(n.set(l.dataset.precedence,l),a=l)}a&&n.set(null,a)}i=t.instance,l=i.getAttribute("data-precedence"),r=n.get(l)||a,r===a&&n.set(null,i),n.set(l,i),this.count++,a=cl.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),r?r.parentNode.insertBefore(i,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var tr={$$typeof:Mn,Provider:null,Consumer:null,_currentValue:Pa,_currentValue2:Pa,_threadCount:0};function ky(e,t,n,a,i,r,l,o,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ou(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ou(0),this.hiddenUpdates=ou(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=l,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function H1(e,t,n,a,i,r,l,o,s,u,c,d){return e=new ky(e,t,n,l,s,u,c,d,o),t=1,r===!0&&(t|=24),r=_t(3,null,null,t),e.current=r,r.stateNode=e,t=ld(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:a,isDehydrated:n,cache:t},ud(r),e}function U1(e){return e?(e=zi,e):zi}function F1(e,t,n,a,i,r){i=U1(i),a.context===null?a.context=i:a.pendingContext=i,a=ba(t),a.payload={element:n},r=r===void 0?null:r,r!==null&&(a.callback=r),n=xa(e,a,t),n!==null&&(Lt(n,e,t),qr(n,e,t))}function Hh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Vd(e,t){Hh(e,t),(e=e.alternate)&&Hh(e,t)}function j1(e){if(e.tag===13||e.tag===31){var t=oi(e,67108864);t!==null&&Lt(t,e,67108864),Vd(e,67108864)}}function Uh(e){if(e.tag===13||e.tag===31){var t=Zt();t=Xc(t);var n=oi(e,t);n!==null&&Lt(n,e,t),Vd(e,t)}}var nr=!0;function Sy(e,t,n,a){var i=le.T;le.T=null;var r=Ne.p;try{Ne.p=2,qd(e,t,n,a)}finally{Ne.p=r,le.T=i}}function Cy(e,t,n,a){var i=le.T;le.T=null;var r=Ne.p;try{Ne.p=8,qd(e,t,n,a)}finally{Ne.p=r,le.T=i}}function qd(e,t,n,a){if(nr){var i=Gc(a);if(i===null)Du(e,t,a,Wo,n),Fh(e,a);else if(Ny(i,e,t,n,a))a.stopPropagation();else if(Fh(e,a),t&4&&-1<Ey.indexOf(e)){for(;i!==null;){var r=rr(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var l=ja(r.pendingLanes);if(l!==0){var o=r;for(o.pendingLanes|=2,o.entangledLanes|=2;l;){var s=1<<31-Xt(l);o.entanglements[1]|=s,l&=~s}Hn(r),(Ee&6)===0&&(Io=Qt()+500,kl(0,!1))}}break;case 31:case 13:o=oi(r,2),o!==null&&Lt(o,r,2),gs(),Vd(r,2)}if(r=Gc(a),r===null&&Du(e,t,a,Wo,n),r===i)break;i=r}i!==null&&a.stopPropagation()}else Du(e,t,a,null,n)}}function Gc(e){return e=Jc(e),Gd(e)}var Wo=null;function Gd(e){if(Wo=null,e=Ga(e),e!==null){var t=fl(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Ph(t),e!==null)return e;e=null}else if(n===31){if(e=Qh(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Wo=e,null}function V1(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Fv()){case $h:return 2;case Wh:return 8;case To:case jv:return 32;case eg:return 268435456;default:return 32}default:return 32}}var Yc=!1,Sa=null,Ca=null,Ea=null,dl=new Map,pl=new Map,ua=[],Ey="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Fh(e,t){switch(e){case"focusin":case"focusout":Sa=null;break;case"dragenter":case"dragleave":Ca=null;break;case"mouseover":case"mouseout":Ea=null;break;case"pointerover":case"pointerout":dl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":pl.delete(t.pointerId)}}function zr(e,t,n,a,i,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:r,targetContainers:[i]},t!==null&&(t=rr(t),t!==null&&j1(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ny(e,t,n,a,i){switch(t){case"focusin":return Sa=zr(Sa,e,t,n,a,i),!0;case"dragenter":return Ca=zr(Ca,e,t,n,a,i),!0;case"mouseover":return Ea=zr(Ea,e,t,n,a,i),!0;case"pointerover":var r=i.pointerId;return dl.set(r,zr(dl.get(r)||null,e,t,n,a,i)),!0;case"gotpointercapture":return r=i.pointerId,pl.set(r,zr(pl.get(r)||null,e,t,n,a,i)),!0}return!1}function q1(e){var t=Ga(e.target);if(t!==null){var n=fl(t);if(n!==null){if(t=n.tag,t===13){if(t=Ph(n),t!==null){e.blockedOn=t,df(e.priority,function(){Uh(n)});return}}else if(t===31){if(t=Qh(n),t!==null){e.blockedOn=t,df(e.priority,function(){Uh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Co(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Gc(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Iu=a,n.target.dispatchEvent(a),Iu=null}else return t=rr(n),t!==null&&j1(t),e.blockedOn=n,!1;t.shift()}return!0}function jh(e,t,n){Co(e)&&n.delete(t)}function Ay(){Yc=!1,Sa!==null&&Co(Sa)&&(Sa=null),Ca!==null&&Co(Ca)&&(Ca=null),Ea!==null&&Co(Ea)&&(Ea=null),dl.forEach(jh),pl.forEach(jh)}function ao(e,t){e.blockedOn===t&&(e.blockedOn=null,Yc||(Yc=!0,ot.unstable_scheduleCallback(ot.unstable_NormalPriority,Ay)))}var io=null;function Vh(e){io!==e&&(io=e,ot.unstable_scheduleCallback(ot.unstable_NormalPriority,function(){io===e&&(io=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],i=e[t+2];if(typeof a!="function"){if(Gd(a||n)===null)continue;break}var r=rr(n);r!==null&&(e.splice(t,3),t-=3,uc(r,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function ar(e){function t(s){return ao(s,e)}Sa!==null&&ao(Sa,e),Ca!==null&&ao(Ca,e),Ea!==null&&ao(Ea,e),dl.forEach(t),pl.forEach(t);for(var n=0;n<ua.length;n++){var a=ua[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<ua.length&&(n=ua[0],n.blockedOn===null);)q1(n),n.blockedOn===null&&ua.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],r=n[a+1],l=i[Ut]||null;if(typeof r=="function")l||Vh(n);else if(l){var o=null;if(r&&r.hasAttribute("formAction")){if(i=r,l=r[Ut]||null)o=l.formAction;else if(Gd(i)!==null)continue}else o=l.action;typeof o=="function"?n[a+1]=o:(n.splice(a,3),a-=3),Vh(n)}}}function G1(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(l){return i=l})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function Yd(e){this._internalRoot=e}bs.prototype.render=Yd.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(A(409));var n=t.current,a=Zt();F1(n,a,e,t,null,null)};bs.prototype.unmount=Yd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;F1(e.current,2,null,e,null,null),gs(),t[ir]=null}};function bs(e){this._internalRoot=e}bs.prototype.unstable_scheduleHydration=function(e){if(e){var t=lg();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ua.length&&t!==0&&t<ua[n].priority;n++);ua.splice(n,0,e),n===0&&q1(e)}};var qh=Gh.version;if(qh!=="19.3.1")throw Error(A(527,qh,"19.3.1"));Ne.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(A(188)):(e=Object.keys(e).join(","),Error(A(268,e)));return e=Tv(t),e=e!==null?Ih(e):null,e=e===null?null:e.stateNode,e};var Ty={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:le,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Br=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Br.isDisabled&&Br.supportsFiber))try{hl=Br.inject(Ty),It=Br}catch{}var Br;xs.createRoot=function(e,t){if(!Yh(e))throw Error(A(299));var n=!1,a="",i=Sm,r=Cm,l=Em;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=H1(e,1,!1,null,null,n,a,null,i,r,l,G1),e[ir]=t.current,_d(e),new Yd(t)};xs.hydrateRoot=function(e,t,n){if(!Yh(e))throw Error(A(299));var a=!1,i="",r=Sm,l=Cm,o=Em,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(l=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=H1(e,1,!0,t,n??null,a,i,s,r,l,o,G1),t.context=U1(null),n=t.current,a=Zt(),a=Xc(a),i=ba(a),i.callback=null,xa(n,i,a),n=a,t.current.lanes=n,ml(t,n),Hn(t),e[ir]=t.current,_d(e),new bs(t)};xs.version="19.3.1"});var I1=kn((v5,Q1)=>{"use strict";function P1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(P1)}catch(e){console.error(e)}}P1(),Q1.exports=Y1()});var Z1=kn(ys=>{"use strict";var My=Symbol.for("react.transitional.element"),Dy=Symbol.for("react.fragment");function X1(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var i in t)i!=="key"&&(n[i]=t[i])}else n=t;return t=n.ref,{$$typeof:My,type:e,key:a,ref:t!==void 0?t:null,props:n}}ys.Fragment=Dy;ys.jsx=X1;ys.jsxs=X1});var Xe=kn((x5,K1)=>{"use strict";K1.exports=Z1()});var me=fe(ct(),1),P0=fe(I1(),1);var ye=fe(ct(),1),Un=fe(ct(),1),T=fe(Xe(),1),_a=fe(ct(),1),P=fe(Xe(),1),$e=fe(ct(),1),Z=fe(Xe(),1),st=fe(ct(),1),Q=fe(Xe(),1),Ae=fe(ct(),1),Le=fe(Xe(),1),v=fe(Xe(),1),sp=fe(ct(),1),S0=fe(Xe(),1),Ts=fe(ct(),1),C0=fe(Xe(),1),Ms=fe(ct(),1),up=fe(Xe(),1);function vn(e){let t=String(e??"").trim().toLowerCase();return t?t==="read_image"?"readImage":t==="read"||t==="read_file"?"read":t==="grep"||t==="glob"||t.endsWith("_inspect")?"search":t==="write"||t==="write_file"?"write":t==="edit"||t==="edit_file"||t==="apply_patch"?"edit":t==="bash"||t==="pwsh"||t==="exec_command"||t==="write_stdin"||t.startsWith("terminal_")?"commands":t==="run_code"?"code":t==="web_search"?"webSearch":t==="web_fetch"?"webFetch":t==="subagent"||t.startsWith("subagent_")?"subagents":t==="todo_write"||t==="create_goal"||t==="update_goal"||t==="get_goal"?"plan":t==="ask_user_question"||t==="request_user_input"?"questions":"tools":"tools"}function Nt(e,t=64){let n=e.replace(/\s+/g," ").trim();return n?n.length>t?`${n.slice(0,t-1)}\u2026`:n:""}function Pd(e){let t=e.trim().replace(/^\/Users\/[^/]+\//,"~/");if(t.length<=56)return t;let n=t.split("/").filter(Boolean);return n.length<=3?Nt(t,56):`\u2026/${n.slice(-3).join("/")}`}function Qd(e){let t=e.trim();try{let n=new URL(t),a=n.pathname&&n.pathname!=="/"?n.pathname:"";return Nt(`${n.host}${a}`,56)}catch{return Nt(t,56)}}function Jd(e){if(!e)return null;if(typeof e=="object"&&!Array.isArray(e))return e;if(typeof e=="string"){let t=e.trim();if(t.startsWith("{")&&t.endsWith("}"))try{let n=JSON.parse(t);if(n&&typeof n=="object"&&!Array.isArray(n))return n}catch{return null}}return null}function $t(e,t){for(let n of t){let a=e[n];if(typeof a=="string"&&a.trim())return a.trim()}}function J1(e,t){for(let n of t){let a=e[n];if(typeof a=="string"&&a.trim())return a.replace(/\r\n/g,`
`)}}function zy(e){return e.replace(/\\n/g,`
`).replace(/\\r/g,"\r").replace(/\\t/g,"	").replace(/\\"/g,'"').replace(/\\\\/g,"\\")}function $1(e,t){let n=e.trim();if(n.startsWith("{"))for(let a of t){let r=new RegExp(`"${a}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)(?:"|$)`).exec(n);if(r&&r[1]){let l=zy(r[1]);if(l.trim())return l}}}function ks(e){let t=e.trim();return t.startsWith("{")&&(t.endsWith("}")||/"(?:code|description|script|source|command|file_path|path)"\s*:/.test(t))}function Ml(e){let t=typeof e.input=="string"?e.input:"",n=typeof e.summary=="string"?e.summary.trim():"",a=Jd(t),i=ks(n)?Jd(n):null,r=(typeof e.code=="string"&&e.code.trim()?e.code.replace(/\r\n/g,`
`):"")||(a?J1(a,["code","script","source"])??"":"")||(i?J1(i,["code","script","source"])??"":"");!r&&t.trim().startsWith("{")&&(r=$1(t,["code","script","source"])??""),!r&&t.trim()&&!ks(t)&&(r=t.replace(/\r\n/g,`
`));let l=(a?$t(a,["description","title","label","summary"])??"":"")||(i?$t(i,["description","title","label","summary"])??"":"");if(!l&&n&&!ks(n)&&(l=n),!l&&t.trim().startsWith("{")){let o=$1(t,["description","title","label","summary"]);o&&(l=o.trim())}return{description:l.trim(),code:r,rawInput:t}}function Oa(e,t){if(t==null)return;let n=vn(e),a=Jd(t);if(a){if(n==="read"||n==="readImage"||n==="write"||n==="edit"){let r=$t(a,["file_path","filePath","path","target_file","filename","file"]);if(r)return Pd(r)}if(n==="search"){let r=$t(a,["pattern","query","glob","path","dir","directory"]);if(r)return Nt(r)}if(n==="commands"){let r=$t(a,["command","cmd","script","chars","input"]);if(r)return Nt(r)}if(n==="code"){let r=$t(a,["description","title","label","summary"]);if(r)return Nt(r);let l=$t(a,["code","script","source"]);if(l){let o=l.split(`
`).map(s=>s.trim()).find(s=>s&&!s.startsWith("#")&&!s.startsWith("//")&&!s.startsWith("/*"));if(o)return Nt(o)}}if(n==="webSearch"){let r=$t(a,["query","q","search_term"]);if(r)return Nt(r)}if(n==="webFetch"){let r=$t(a,["url","uri","href"]);if(r)return Qd(r)}if(n==="subagents"){let r=$t(a,["description","task","title","name","prompt"]);if(r)return Nt(r)}if(n==="plan"){let r=$t(a,["title","goal","summary","description"]);if(r)return Nt(r)}if(n==="questions"){let r=$t(a,["question","title","header","prompt"]);if(r)return Nt(r)}let i=$t(a,["file_path","filePath","path","query","pattern","command","cmd","url","description","title","name","summary"]);return i?i.startsWith("http://")||i.startsWith("https://")?Qd(i):i.includes("/")&&!i.includes(" ")?Pd(i):Nt(i):void 0}if(typeof t=="string"){let i=t.trim();if(!i)return;if(n==="code"&&ks(i)){let r=Ml({name:e,input:i});if(r.description)return Nt(r.description);if(r.code){let l=r.code.split(`
`).map(o=>o.trim()).find(o=>o&&!o.startsWith("#")&&!o.startsWith("//")&&!o.startsWith("/*"));if(l)return Nt(l)}return}return(n==="read"||n==="readImage"||n==="write"||n==="edit")&&i.includes("/")&&!i.includes(" ")?Pd(i):n==="webFetch"&&(i.startsWith("http://")||i.startsWith("https://"))?Qd(i):Nt(i)}}var By={read:"\u5DF2\u8BFB\u53D6\u6587\u4EF6",readImage:"\u5DF2\u8BFB\u53D6\u56FE\u7247",write:"\u5DF2\u5199\u5165\u6587\u4EF6",search:"\u5DF2\u641C\u7D22\u4EE3\u7801",edit:"\u4FEE\u6539\u4E86\u6587\u4EF6",commands:"\u6267\u884C\u4E86\u547D\u4EE4",code:"\u8FD0\u884C\u4E86\u4EE3\u7801",webSearch:"\u641C\u7D22\u4E86\u7F51\u9875",webFetch:"\u83B7\u53D6\u4E86\u7F51\u9875",subagents:"\u534F\u8C03\u4E86\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u4E86\u8BA1\u5212",questions:"\u5B8C\u6210\u4E86\u63D0\u95EE",tools:"\u8C03\u7528\u4E86\u5DE5\u5177",context:"\u5DF2\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u5DF2\u5B8C\u6210\u5206\u6790"},Ry={read:"Read files",readImage:"Read images",write:"Wrote files",search:"Searched code",edit:"Edited files",commands:"Ran commands",code:"Ran code",webSearch:"Searched the web",webFetch:"Fetched web pages",subagents:"Coordinated subagents",plan:"Updated plan",questions:"Asked questions",tools:"Used tools",context:"Loaded context",thinking:"Finished analyzing"};function El(e){return e&&e.charAt(0).toLowerCase()+e.slice(1)}function l0(e,t="zh"){let n=t==="en";if(!e||e.length===0)return n?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let a=[];for(let d of e)if(typeof d=="string")d.trim()&&a.push(d);else if(d&&typeof d=="object"){if(Array.isArray(d.subCalls)&&d.subCalls.length>0)for(let p of d.subCalls)p&&typeof p.name=="string"&&p.name.trim()&&a.push(p.name);typeof d.name=="string"&&d.name.trim()&&a.push(d.name)}if(a.length===0)return n?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let i=new Map,r=new Map;a.forEach((d,p)=>{let f=vn(d);i.set(f,(i.get(f)??0)+1),r.has(f)||r.set(f,p)});let l=[...i.keys()].sort((d,p)=>{let f=(i.get(p)??0)-(i.get(d)??0);return f!==0?f:(r.get(d)??0)-(r.get(p)??0)}),o=l.slice(0,3),s=l.length>3;if(n){let d=o.map(p=>Ry[p]);return d.length===1?d[0]:d.length===2?`${d[0]} and ${El(d[1])}`:s?`${d[0]}, ${El(d[1])}, ${El(d[2])}, etc.`:`${d[0]}, ${El(d[1])}, and ${El(d[2])}`}let u=o.map(d=>By[d]);if(u.length===1)return u[0];if(u.length===2)return u[0].startsWith("\u5DF2")&&u[1].startsWith("\u5DF2")?`${u[0]}\u548C${u[1].slice(1)}`:`${u[0]}\u3001${u[1]}`;let c=u.join("\u3001");return s?`${c}\u7B49`:c}var Oy={read:"\u51C6\u5907\u8BFB\u53D6\u6587\u4EF6",readImage:"\u51C6\u5907\u8BFB\u53D6\u56FE\u7247",search:"\u51C6\u5907\u641C\u7D22\u4EE3\u7801",write:"\u51C6\u5907\u5199\u5165\u6587\u4EF6",edit:"\u51C6\u5907\u4FEE\u6539\u6587\u4EF6",commands:"\u51C6\u5907\u6267\u884C\u547D\u4EE4",code:"\u51C6\u5907\u8FD0\u884C\u4EE3\u7801",webSearch:"\u51C6\u5907\u8054\u7F51\u641C\u7D22",webFetch:"\u51C6\u5907\u83B7\u53D6\u7F51\u9875",subagents:"\u51C6\u5907\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u51C6\u5907\u66F4\u65B0\u8BA1\u5212",questions:"\u51C6\u5907\u63D0\u95EE",tools:"\u51C6\u5907\u8C03\u7528\u5DE5\u5177",context:"\u51C6\u5907\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u51C6\u5907\u601D\u8003"},_y={read:"Preparing to read files",readImage:"Preparing to read images",search:"Preparing to search code",write:"Preparing to write files",edit:"Preparing to edit files",commands:"Preparing to run command",code:"Preparing to run code",webSearch:"Preparing web search",webFetch:"Preparing to fetch page",subagents:"Preparing subagents",plan:"Preparing plan",questions:"Preparing question",tools:"Preparing tool call",context:"Preparing context",thinking:"Preparing to think"},Ly={read:"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6",readImage:"\u6B63\u5728\u8BFB\u53D6\u56FE\u7247",search:"\u6B63\u5728\u641C\u7D22\u4EE3\u7801",write:"\u6B63\u5728\u5199\u5165\u6587\u4EF6",edit:"\u6B63\u5728\u4FEE\u6539\u6587\u4EF6",commands:"\u6B63\u5728\u6267\u884C\u547D\u4EE4",code:"\u6B63\u5728\u8FD0\u884C\u4EE3\u7801",webSearch:"\u6B63\u5728\u8054\u7F51\u641C\u7D22",webFetch:"\u6B63\u5728\u83B7\u53D6\u7F51\u9875",subagents:"\u6B63\u5728\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u6B63\u5728\u66F4\u65B0\u8BA1\u5212",questions:"\u6B63\u5728\u7B49\u5F85\u56DE\u7B54",tools:"\u6B63\u5728\u8C03\u7528\u5DE5\u5177",context:"\u6B63\u5728\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u601D\u8003\u4E2D"},Hy={read:"Reading files",readImage:"Reading image",search:"Searching code",write:"Writing files",edit:"Editing files",commands:"Running command",code:"Running code",webSearch:"Searching web",webFetch:"Fetching page",subagents:"Coordinating subagents",plan:"Updating plan",questions:"Waiting for answer",tools:"Running tool",context:"Loading context",thinking:"Thinking"};function Ra(e,t,n=!1,a,i="zh"){let r=i==="en",l=t?Nt(t,64):"";if(n){let s=r?_y[e]:Oy[e];return l?`${s} \xB7 ${l}`:s}if(e==="thinking"){if(a&&a.length>0){let s=l0(a,i);return r?`${s}, thinking next step`:`${s}\uFF0C\u601D\u8003\u4E0B\u4E00\u6B65`}return r?"Thinking":"\u601D\u8003\u4E2D"}let o=r?Hy[e]:Ly[e];return l?`${o} \xB7 ${l}`:o}var Uy={read:"\u8BFB\u53D6\u6587\u4EF6",readImage:"\u8BFB\u53D6\u56FE\u7247",search:"\u641C\u7D22\u4EE3\u7801",write:"\u5199\u5165\u6587\u4EF6",edit:"\u4FEE\u6539\u6587\u4EF6",commands:"\u6267\u884C\u547D\u4EE4",code:"\u8FD0\u884C\u4EE3\u7801",webSearch:"\u8054\u7F51\u641C\u7D22",webFetch:"\u83B7\u53D6\u7F51\u9875",subagents:"\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u8BA1\u5212",questions:"\u53D1\u8D77\u63D0\u95EE",tools:"\u8C03\u7528\u5DE5\u5177",context:"\u4E0A\u4E0B\u6587\u6CE8\u5165",thinking:"\u601D\u8003"},Fy={read:"Read file",readImage:"Read image",search:"Search code",write:"Write file",edit:"Edit file",commands:"Run command",code:"Run code",webSearch:"Web search",webFetch:"Fetch page",subagents:"Subagent",plan:"Update plan",questions:"Ask user",tools:"Tool call",context:"Context injection",thinking:"Thinking"};function $d(e,t="zh"){let n=vn(e);return n==="tools"&&e.trim()?e.trim():t==="en"?Fy[n]:Uy[n]}function jy(e,t="zh"){if(e==null||!Number.isFinite(e)||e<0)return"";let n=t==="en";if(e<1e3)return n?"<1s":"\u4E0D\u5230 1 \u79D2";let a=Math.max(1,Math.round(e/1e3));if(a<60)return n?`${a}s`:`${a} \u79D2`;let i=Math.floor(a/60),r=a%60;return n?r>0?`${i}m ${r}s`:`${i}m`:r>0?`${i} \u5206 ${r} \u79D2`:`${i} \u5206`}function Vy(e){let t=e.locale??"zh",n=t==="en";if(e.error)return n?"Failed":"\u5904\u7406\u5931\u8D25";let a=jy(e.durationMs,t);return a?n?`Completed in ${a}`:a.startsWith("\u4E0D\u5230")?`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6${a}`:`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6 ${a}`:n?"Completed":"\u5DF2\u5B8C\u6210"}function qy(e){return e.trim().replace(/^\/Users\/[^/]+\//,"~/")}function Gy(e){let t=[],n=new Set,a=/(?:~\/|\/[^\s"'`<>()[\],;:]+\/)?(?:AGENTS|CLAUDE)\.md\b/gi,i;for(;(i=a.exec(e))!==null;){let r=qy(i[0]);n.has(r)||(n.add(r),t.push(r))}return t}function Id(e,t,n){let a=e.trim();if(!a)return null;let i=(n??"").toLowerCase();if(i==="runtime-context")return{id:`ctx-${t}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:a};if(i==="skill-catalog"||i==="available_skills"||i==="skills")return{id:`ctx-${t}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:a};if(i==="time-context")return{id:`ctx-${t}-time-context`,label:"time-context",tags:["time-context"],content:a};let r=Gy(a);if(r.length>0)return{id:`ctx-${t}-agents`,label:r.join(", "),tags:r,content:a};let l=a.toLowerCase();if(l.includes("runtime-context")||l.includes("runtime context")||l.includes("working directory")&&(l.includes("platform")||l.includes("shell")||l.includes("os"))||l.includes("operating system")&&l.includes("workspace"))return{id:`ctx-${t}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:a};if(l.includes("skill-catalog")||l.includes("available skills")||l.includes("skill.md"))return{id:`ctx-${t}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:a};if(l.includes("time-context")||/\b(?:current\s+(?:date|time)|today'?s\s+date|local\s+time)\b/i.test(a))return{id:`ctx-${t}-time-context`,label:"time-context",tags:["time-context"],content:a};let o=n?n.trim():"system-reminder";return{id:`ctx-${t}-${o.replace(/[^a-z0-9_-]/gi,"").toLowerCase()||"context"}`,label:o,content:a}}function Ss(e){let t=String(e??"");if(!t)return[];let n=[],a=0,i=/<(runtime-context|skill-catalog|time-context|available_skills)\b[^>]*>([\s\S]*?)<\/\1>/gi,r=/<(system-reminder|skill_content)\b([^>]*)>([\s\S]*?)(?:<\/\1>|$)/gi,l;for(;(l=r.exec(t))!==null;){let o=l[1].toLowerCase(),s=l[2]??"",u=(l[3]??"").trim();if(!u)continue;if(o==="skill_content"){let y=/\bname\s*=\s*["']([^"']+)["']/i.exec(s)?.[1]?.trim()||"skill-content";n.push({id:`ctx-${a++}-skill`,label:y,tags:[y],content:u});continue}let c=!1;i.lastIndex=0;let d,p=[];for(;(d=i.exec(u))!==null;){c=!0,p.push([d.index,d.index+d[0].length]);let f=Id(d[2],a++,d[1]);f&&n.push(f)}if(c){let f="",y=0;for(let[C,g]of p)f+=u.slice(y,C),y=g;f+=u.slice(y);let x=Id(f,a++);x&&n.push(x)}else{let f=Id(u,a++);f&&n.push(f)}}return n}function Yy(e,t,n=500){let[a,i]=(0,Un.useState)(e),r=(0,Un.useRef)(Date.now()),l=(0,Un.useRef)(e),o=(0,Un.useRef)(null);return l.current=e,(0,Un.useEffect)(()=>{let s=()=>{o.current!==null&&(clearTimeout(o.current),o.current=null)};if(!t||n<=0){s(),a!==e&&(r.current=Date.now(),i(e));return}if(e===a){s();return}if(!a){s(),r.current=Date.now(),i(e);return}let u=Date.now()-r.current;if(u>=n){s(),r.current=Date.now(),i(e);return}s();let c=Math.max(16,n-u);return o.current=setTimeout(()=>{o.current=null,r.current=Date.now(),i(l.current)},c),s},[e,t,n,a]),t?a:e}function Al({active:e=!1,children:t,className:n,as:a="span"}){return Un.default.createElement(a,{className:n?`dui-shimmer ${n}`:"dui-shimmer","data-active":e?"true":"false"},t)}function pr({size:e=14,className:t}){let n=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,T.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dui-spinner ${t}`:"dui-spinner","aria-hidden":"true",focusable:"false",children:n.map((a,i)=>(0,T.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.25,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${a} 8 8)`},a))})}function Py({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})}function Qy({size:e=13,className:t}){return(0,T.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,T.jsxs)("g",{transform:"rotate(180 8 8)",children:[(0,T.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})})}function Wd({size:e=12,className:t}){return(0,T.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,T.jsx)("path",{d:"M12.5 2.5H3.5C2.94772 2.5 2.5 2.94772 2.5 3.5V12.5C2.5 13.0523 2.94772 13.5 3.5 13.5H12.5C13.0523 13.5 13.5 13.0523 13.5 12.5V3.5C13.5 2.94772 13.0523 2.5 12.5 2.5Z",fill:"currentColor"})})}function Iy({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:5,y:1.5,width:6,height:9,rx:3}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.35 8.675C3.075 11.3 5.2 13.125 8 13.125C10.8 13.125 12.925 11.3 13.65 8.675M8 13.125V15"})]})}function rp({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.5 2.5L13.5 13.5",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M13.5 2.5L2.5 13.5",stroke:"currentColor"})]})}function gr({size:e=12,className:t}){return(0,T.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.25 8.5L5.49732 11.7473C5.90519 12.1552 6.57263 12.1344 6.95426 11.7018L13.75 4",stroke:"currentColor"})})}function Xd({size:e=12,className:t}){return(0,T.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6 12L9.29289 8.70711C9.68342 8.31658 9.68342 7.68342 9.29289 7.29289L6 4",stroke:"currentColor"})})}function fr({size:e=12,className:t}){return(0,T.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6",stroke:"currentColor"})})}function Tl({size:e=14,className:t}){return(0,T.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12 10L8.70711 6.70711C8.31658 6.31658 7.68342 6.31658 7.29289 6.70711L4 10",stroke:"currentColor"})})}function o0({size:e=13,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 2V14",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 8H14",stroke:"currentColor"})]})}function Xy({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:6.5,stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4V8.5L11 10",stroke:"currentColor"})]})}function Zy({size:e=13,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.28149 3.88831H14.7187",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.41602 3.88833V2.47962C5.41602 2.29282 5.52492 2.11366 5.71876 1.98157C5.9126 1.84948 6.17551 1.77527 6.44964 1.77527H9.55053C9.82466 1.77527 10.0876 1.84948 10.2814 1.98157C10.4753 2.11366 10.5842 2.29282 10.5842 2.47962V3.88833",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.57349 3.88831L3.19366 13.2943C3.21937 13.5502 3.33952 13.7872 3.53065 13.9593C3.72178 14.1313 3.97016 14.2259 4.22729 14.2246H11.7728C12.0299 14.2259 12.2783 14.1313 12.4694 13.9593C12.6605 13.7872 12.7807 13.5502 12.8064 13.2943L13.4266 3.88831",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.44946 6.98926V11.1238",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.55054 6.98926V11.1238",stroke:"currentColor"})]})}function Ky({size:e=12,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.3329 7.91346C10.3996 7.95195 10.3996 8.04818 10.3329 8.08667L6.78304 10.1362C6.71638 10.1747 6.63304 10.1266 6.63304 10.0496L6.63304 5.95055C6.63304 5.87357 6.71638 5.82546 6.78304 5.86395L10.3329 7.91346Z",stroke:"currentColor"})]})}function W1({size:e=11,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01503 8.0001L5.6964 8.0001C6.41913 8.0001 6.78049 8.0001 7.12115 7.91951C7.4232 7.84804 7.71233 7.73014 7.97821 7.57C8.27809 7.38939 8.5364 7.13669 9.05303 6.63129L11.3281 4.40564",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01221 7.9999L5.6964 7.9999C6.41913 7.9999 6.78049 7.9999 7.12115 8.08049C7.4232 8.15196 7.71233 8.26986 7.97821 8.43C8.27809 8.61061 8.5364 8.86331 9.05303 9.36871L11.3281 11.5944",stroke:"currentColor"}),(0,T.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:3.3079,r:1.56962,stroke:"currentColor"}),(0,T.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:12.6921,r:1.56962,stroke:"currentColor"})]})}function lp({size:e=13,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:1.52075,y:4.07373,width:10.3932,height:10.3932,rx:2,stroke:"currentColor"}),(0,T.jsx)("path",{d:"M11.9792 1.53296C13.36 1.53296 14.4792 2.65225 14.4792 4.03296V9.42847C14.4792 10.3756 13.9521 11.1987 13.1755 11.6228V10.3298C13.3652 10.0787 13.4792 9.7674 13.4792 9.42847V4.03296C13.4792 3.20453 12.8077 2.53296 11.9792 2.53296H6.58374C6.27966 2.53301 5.99684 2.6235 5.7605 2.77905H4.42358C4.85652 2.03463 5.66056 1.53304 6.58374 1.53296H11.9792Z",fill:"currentColor"})]})}function Jy({size:e=13,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4.29199V9.79199",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.708V11.708",stroke:"currentColor"})]})}function s0({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,T.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V13.2246C13.9996 14.0489 13.3036 14.6738 12.5 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5ZM3.5 2.32617C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H12.5C12.8004 13.6738 12.9996 13.4489 13 13.2246V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5Z",fill:"currentColor"})]})}function $y({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.5 5V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H5",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V5",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M14.5 11V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H11",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V11",stroke:"currentColor"}),(0,T.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:3,stroke:"currentColor"})]})}function u0({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.875 3C5.875 6.33333 7.54167 8 10.875 8C7.54167 8 5.875 9.66667 5.875 13C5.875 9.66667 4.20833 8 0.875 8C4.20833 8 5.875 6.33333 5.875 3Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 1.55823C12.375 3.39156 13.2917 4.30823 15.125 4.30823C13.2917 4.30823 12.375 5.22489 12.375 7.05823C12.375 5.22489 11.4583 4.30823 9.625 4.30823C11.4583 4.30823 12.375 3.39156 12.375 1.55823Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 10.4418C12.375 11.7751 13.0417 12.4418 14.375 12.4418C13.0417 12.4418 12.375 13.1084 12.375 14.4418C12.375 13.1084 11.7083 12.4418 10.375 12.4418C11.7083 12.4418 12.375 11.7751 12.375 10.4418Z",stroke:"currentColor"})]})}function c0({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.58727 11.8586C9.55061 11.8586 11.9529 9.45637 11.9529 6.49304C11.9529 3.5297 9.55061 1.12744 6.58727 1.12744C3.62394 1.12744 1.22168 3.5297 1.22168 6.49304C1.22168 9.45637 3.62394 11.8586 6.58727 11.8586Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2991 10.3933L14.7783 14.8725",stroke:"currentColor"})]})}function e0({size:e=12,className:t,filled:n=!1}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z",fill:n?"currentColor":"none",stroke:"currentColor",strokeLinejoin:"round"}),(0,T.jsx)("path",{d:"M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z",fill:"currentColor"})]})}function Wy({size:e=12,className:t}){return(0,T.jsx)(f0,{size:e,className:t})}function d0({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 2.5H3.5C3.23478 2.5 2.98043 2.60536 2.79289 2.79289C2.60536 2.98043 2.5 3.23478 2.5 3.5V13.5C2.5 13.7652 2.60536 14.0196 2.79289 14.2071C2.98043 14.3946 3.23478 14.5 3.5 14.5H12.5C12.7652 14.5 13.0196 14.3946 13.2071 14.2071C13.3946 14.0196 13.5 13.7652 13.5 13.5V3.5C13.5 3.23478 13.3946 2.98043 13.2071 2.79289C13.0196 2.60536 12.7652 2.5 12.5 2.5H11",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 0.5V7.5",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 5L8 7.5L10.5 5",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 11H10.5",stroke:"currentColor"})]})}function p0({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:".75 .75 14.5 14.5",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 5.71481C12.9673 8.39663 14.1182 11.5938 12.8562 12.8559C11.5942 14.1179 8.39706 12.9669 5.71518 10.2851C3.03333 7.60323 1.88236 4.40608 3.14441 3.14403C4.40644 1.882 7.6036 3.03297 10.2854 5.71481Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 10.2851C7.6036 12.9669 4.40644 14.1179 3.14441 12.8559C1.88236 11.5938 3.03333 8.39663 5.71518 5.71481C8.39706 3.03297 11.5942 1.882 12.8562 3.14403C14.1182 4.40608 12.9673 7.60323 10.2854 10.2851Z",stroke:"currentColor"}),(0,T.jsx)("path",{d:"M8.86291 8.0002C8.86291 8.47549 8.47762 8.86087 8.00224 8.86087C7.52694 8.86087 7.1416 8.47549 7.1416 8.0002C7.1416 7.52485 7.52694 7.13953 8.00224 7.13953C8.47762 7.13953 8.86291 7.52485 8.86291 8.0002Z",fill:"currentColor"})]})}function e2({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 3L7 8L2 13",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9 13H14",stroke:"currentColor"})]})}function t2({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.27612 1.5L4.52612 14.5",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.4739 1.5L9.72388 14.5",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.39868 5.5H14.0681",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.93188 10.5H13.6013",stroke:"currentColor"})]})}function f0({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8.85596 2.19971H4.19971C3.09514 2.19971 2.19971 3.09514 2.19971 4.19971V11.8003C2.19971 12.9049 3.09514 13.8003 4.19971 13.8003H11.8003C12.9049 13.8003 13.8003 12.9049 13.8003 11.8003V7.89893",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.7849 8.23878L13.888 2.13574",stroke:"currentColor"})]})}function n2({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99986 14.0887C11.3626 14.0887 14.0886 11.3627 14.0886 7.99998C14.0886 4.63727 11.3626 1.91125 7.99986 1.91125C4.63715 1.91125 1.91113 4.63727 1.91113 7.99998C1.91113 11.3627 4.63715 14.0887 7.99986 14.0887Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.34619 8H13.6538",stroke:"currentColor",strokeLinecap:"square"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99976 14.0889C9.23509 14.0889 10.1743 11.3629 10.1743 8.00006C10.1743 4.63739 9.23509 1.91138 7.99976 1.91138",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99973 14.0889C6.76445 14.0889 5.8252 11.3629 5.8252 8.00006C5.8252 4.63739 6.76445 1.91138 7.99973 1.91138",stroke:"currentColor"})]})}function h0({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.75 6.69646C5.75 6.29865 5.88196 5.90976 6.12919 5.57899C6.37643 5.24821 6.72783 4.99041 7.13896 4.83817C7.5501 4.68593 8.0025 4.6461 8.43895 4.72371C8.87541 4.80132 9.27632 4.99289 9.59099 5.27419C9.90566 5.55549 10.12 5.91388 10.2068 6.30406C10.2936 6.69423 10.249 7.09866 10.0787 7.4662C9.90843 7.83373 9.62004 8.14787 9.25003 8.36889C9.19476 8.4019 9.13803 8.43262 9.08004 8.46099C8.52566 8.73217 8 9.20817 8 9.82532",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.7416V11.7416",stroke:"currentColor"})]})}function a2({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,strokeLinecap:"round",strokeLinejoin:"round",className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:2.6,y:3.35,width:7.6,height:5.4,rx:1.8,stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.4 3.35V1.85",stroke:"currentColor"}),(0,T.jsx)("circle",{cx:5.05,cy:6.05,r:.65,fill:"currentColor"}),(0,T.jsx)("circle",{cx:7.75,cy:6.05,r:.65,fill:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.15 13.85C2.15 11.45 4 10.45 6.4 10.45C8.8 10.45 10.65 11.45 10.65 13.85",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.95 4.45H12.15C12.9 4.45 13.4 4.95 13.4 5.7V7.5C13.4 8.25 12.9 8.75 12.15 8.75H11.95",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.9 10.95C13.05 11.3 13.8 12.2 13.85 13.85",stroke:"currentColor"})]})}function i2({size:e=14,className:t}){return(0,T.jsxs)("svg",{width:e,height:e,viewBox:".5 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,T.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,T.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V7.61328L13 8.68164V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H8.32812L7.39258 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5Z",fill:"currentColor"}),(0,T.jsx)("path",{d:"M8.97212 14.3693C9.17511 14.5723 9.37811 14.7753 9.5811 14.9783C9.67012 14.8953 9.75914 14.8123 9.84815 14.7293C11.4505 13.2352 13.0528 11.7411 14.6551 10.247C14.7441 10.164 14.8331 10.081 14.9221 9.99803C14.5989 9.6748 14.2756 9.35157 13.9524 9.02834C13.8694 9.11736 13.7864 9.20637 13.7034 9.29539C12.2093 10.8977 10.7152 12.5 9.22113 14.1023C9.13813 14.1913 9.05513 14.2803 8.97212 14.3693Z",fill:"currentColor"}),(0,T.jsx)("path",{d:"M11.6323 13.7841C11.6323 14.0395 11.6323 14.295 11.6323 14.5504C11.6812 14.5523 11.7301 14.5543 11.779 14.5562C12.659 14.5913 13.539 14.6263 14.419 14.6614C14.4679 14.6633 14.5168 14.6653 14.5657 14.6672C14.5657 14.3339 14.5657 14.0006 14.5657 13.6672C14.5168 13.6692 14.4679 13.6711 14.419 13.6731C13.539 13.7081 12.659 13.7432 11.779 13.7783C11.7301 13.7802 11.6812 13.7821 11.6323 13.7841Z",fill:"currentColor"})]})}var r2=/^(?:(dsh-ui)|visual(?:-(svg|html|diagram|chart|dsh-ui))?)(?:\s+(.*))?$/i,t0=/^(?:https?:\/\/|mailto:|#|\/(?!\/))/i,l2=/^\[((?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*)\]$/i;function o2(e){if(!e)return{};let t={},n=/title\s*=\s*(?:"([^"]+)"|'([^']+)'|(\S+))/i.exec(e);n&&(t.title=(n[1]??n[2]??n[3]??"").trim());let a=/caption\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(e);a&&(t.caption=(a[1]??a[2]??"").trim());let i=/height\s*=\s*(\d{2,4})/i.exec(e);return i&&(t.height=Number(i[1])),t}function s2(e,t,n,a){let i=o2(t),r=n.trim(),l=e?e.toLowerCase():void 0;if(!l&&r.startsWith("{")&&r.endsWith("}"))try{let c=JSON.parse(r),d=c.kind;if((d==="svg"||d==="html"||d==="diagram"||d==="chart"||d==="dsh-ui")&&typeof c.content=="string")return{kind:d,title:typeof c.title=="string"?c.title:i.title,caption:typeof c.caption=="string"?c.caption:i.caption,content:c.content,aspectRatio:typeof c.aspectRatio=="string"?c.aspectRatio:void 0,height:typeof c.height=="number"?c.height:i.height,rawLanguage:"visual",closed:a}}catch{}let o=i.title,s=i.caption;if(!o){let c=/^<!--\s*title:\s*(.+?)\s*-->/i.exec(r);c&&(o=c[1].trim())}if(!s){let c=/<!--\s*caption:\s*(.+?)\s*-->/i.exec(r);c&&(s=c[1].trim())}return{kind:l??(/<svg[\s>]/i.test(r)?"svg":"html"),...o?{title:o}:{},...s?{caption:s}:{},content:r,...i.height?{height:i.height}:{},rawLanguage:l==="dsh-ui"?"dsh-ui":e?`visual-${e.toLowerCase()}`:"visual",closed:a}}function ep(e){let t=e.trim();return t.startsWith("|")&&(t=t.slice(1)),t.endsWith("|")&&(t=t.slice(0,-1)),t.split("|").map(n=>n.trim())}function u2(e){let t=e.trim();if(!t.includes("-"))return!1;let n=ep(t);return n.length>0&&n.every(a=>/^:?-{2,}:?$/.test(a))}function c2(e){let t=e,n="";for(;t.length>0;){let a=t[t.length-1];if(/[.,;:!?'"，。；：！？、]/.test(a)){n=a+n,t=t.slice(0,-1);continue}if(a===")"){let i=(t.match(/\(/g)||[]).length;if((t.match(/\)/g)||[]).length>i){n=a+n,t=t.slice(0,-1);continue}}if(a==="]"){let i=(t.match(/\[/g)||[]).length;if((t.match(/\]/g)||[]).length>i){n=a+n,t=t.slice(0,-1);continue}}break}return{url:t,trailing:n}}function d2(e){let t=String(e??"").replace(/\r\n/g,`
`).split(`
`),n=[],a=0;for(;a<t.length;){let i=t[a]??"",r=i.trim();if(!r){a+=1;continue}let l=/^(`{3,}|~{3,})\s*(.*)$/.exec(r);if(l){let u=l[1],c=u[0],d=u.length,p=(l[2]??"").trim(),f=[],y=!1;for(a+=1;a<t.length;){let C=(t[a]??"").trim();if(C.startsWith(c.repeat(d))&&C.replace(new RegExp(`\\${c}`,"g"),"").trim()===""){y=!0,a+=1;break}f.push(t[a]??""),a+=1}let x=r2.exec(p);if(x){let C=x[1]||x[2],g=x[3];n.push({type:"visual",payload:s2(C,g,f.join(`
`),y)})}else n.push({type:"code",lang:p.split(/\s+/)[0]||"",code:f.join(`
`),closed:y});continue}if(r.startsWith("$$")){let u=/^\$\$(.+)\$\$$/.exec(r);if(u){n.push({type:"math",latex:u[1].trim()}),a+=1;continue}let c=[],d=r.slice(2).trim();for(d&&c.push(d),a+=1;a<t.length;){let p=(t[a]??"").trim();if(p.endsWith("$$")){let f=p.slice(0,-2).trim();f&&c.push(f),a+=1;break}c.push(t[a]??""),a+=1}n.push({type:"math",latex:c.join(`
`).trim()});continue}if(r.startsWith("\\[")){let u=/^\\\[(.+)\\\]$/.exec(r);if(u){n.push({type:"math",latex:u[1].trim()}),a+=1;continue}let c=[],d=r.slice(2).trim();for(d&&c.push(d),a+=1;a<t.length;){let p=(t[a]??"").trim();if(p.endsWith("\\]")){let f=p.slice(0,-2).trim();f&&c.push(f),a+=1;break}c.push(t[a]??""),a+=1}n.push({type:"math",latex:c.join(`
`).trim()});continue}if(/^(?:---+|\*\*\*+|___+)$/.test(r)){n.push({type:"hr"}),a+=1;continue}let o=/^(#{1,4})\s+(.+)$/.exec(r);if(o){n.push({type:"heading",level:Math.min(4,o[1].length),text:o[2].trim()}),a+=1;continue}if(/^>\s?/.test(r)){let u=[];for(;a<t.length&&/^>\s?/.test((t[a]??"").trim());)u.push((t[a]??"").trim().replace(/^>\s?/,"")),a+=1;n.push({type:"blockquote",lines:u});continue}if(r.includes("|")&&a+1<t.length&&u2(t[a+1]??"")){let u=ep(i);a+=2;let c=[];for(;a<t.length;){let d=(t[a]??"").trim();if(!d||!d.includes("|"))break;c.push(ep(d)),a+=1}n.push({type:"table",headers:u,rows:c});continue}if(/^\s*[-*•]\s+/.test(i)){let u=[];for(;a<t.length&&/^\s*[-*•]\s+/.test(t[a]??"");)u.push((t[a]??"").replace(/^\s*[-*•]\s+/,"")),a+=1;n.push({type:"ul",items:u});continue}if(/^\s*\d+[.)]\s+/.test(i)){let u=[];for(;a<t.length&&/^\s*\d+[.)]\s+/.test(t[a]??"");)u.push((t[a]??"").replace(/^\s*\d+[.)]\s+/,"")),a+=1;n.push({type:"ol",items:u});continue}let s=[i];for(a+=1;a<t.length;){let u=t[a]??"",c=u.trim();if(!c||/^(`{3,}|~{3,})/.test(c)||c.startsWith("$$")||c.startsWith("\\[")||/^(#{1,4})\s+/.test(c)||/^>\s?/.test(c)||/^\s*[-*•]\s+/.test(u)||/^\s*\d+[.)]\s+/.test(u)||/^(?:---+|\*\*\*+|___+)$/.test(c))break;s.push(u),a+=1}n.push({type:"paragraph",text:s.join(`
`)})}return n}function p2(e){let t=[],n=/(`[^`\n]+`|\[\[[^\]\n]+?\]\]|\[(?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*\]|\[[^\]\n]+\]\([^)\n]+\)|\\\((?:[^\\\n]|\\(?!\)))+?\\\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+?(?<!\s)\*|\$(?!\$)(?!\s)[^$\n]+?(?<!\s)\$|https?:\/\/[^\s<>"\u3000-\u303f\uff00-\uffef\u4e00-\u9fff]+)/gi,a=0,i;for(;(i=n.exec(e))!==null;){i.index>a&&t.push({type:"text",value:e.slice(a,i.index)});let r=i[0];if(r.startsWith("`")&&r.endsWith("`"))t.push({type:"code",value:r.slice(1,-1)});else if(r.startsWith("[[")&&r.endsWith("]]")){let l=r.slice(2,-2),o=l.indexOf("|"),s=(o>=0?l.slice(0,o):l).trim(),u=(o>=0?l.slice(o+1):l).trim();s?t.push({type:"citation",citation:{kind:"note",raw:r,noteRef:s,label:u||s}}):t.push({type:"text",value:r})}else if(l2.test(r)){let o=r.slice(1,-1).split(/\s*[,，、;；]\s*/).filter(Boolean),s=[];for(let u of o){let c=/(\d+)/.exec(u);c&&s.push(Number(c[1]))}if(s.length===1)t.push({type:"citation",citation:{kind:"page",raw:r,page:s[0],label:`p.${s[0]}`}});else if(s.length>1)for(let u of s)t.push({type:"citation",citation:{kind:"page",raw:`[p.${u}]`,page:u,label:`p.${u}`}});else t.push({type:"text",value:r})}else if(r.startsWith("[")&&r.includes("](")&&r.endsWith(")")){let l=r.indexOf("]("),o=r.slice(1,l),s=r.slice(l+2,-1).trim();t0.test(s)?t.push({type:"link",label:o,href:s}):t.push({type:"text",value:o})}else if(r.startsWith("\\(")&&r.endsWith("\\)")){let l=r.slice(2,-2).trim();l?t.push({type:"math",value:l}):t.push({type:"text",value:r})}else if(r.startsWith("**")&&r.endsWith("**"))t.push({type:"bold",value:r.slice(2,-2)});else if(r.startsWith("~~")&&r.endsWith("~~"))t.push({type:"strike",value:r.slice(2,-2)});else if(r.startsWith("*")&&r.endsWith("*"))t.push({type:"italic",value:r.slice(1,-1)});else if(r.startsWith("$")&&r.endsWith("$")){let l=r.slice(1,-1);/^\d[\d.,]*(\s+(to|and|-|–)\s+)?/i.test(l)&&!/[\\^_=+\-*/(){}]/.test(l)?t.push({type:"text",value:r}):t.push({type:"math",value:l})}else if(/^https?:\/\//i.test(r)){let{url:l,trailing:o}=c2(r);l&&t0.test(l)?(t.push({type:"link",label:l,href:l}),o&&t.push({type:"text",value:o})):t.push({type:"text",value:r})}else t.push({type:"text",value:r});a=i.index+r.length}return a<e.length&&t.push({type:"text",value:e.slice(a)}),t}function f2(e,t){let n=globalThis?.katex;if(!n||typeof n.renderToString!="function")return null;try{let a=n.renderToString(e,{displayMode:t,throwOnError:!0,strict:!1});return typeof a=="string"&&a.length>0&&!a.includes("katex-error")?a:null}catch{return null}}function h2(e){return e.replace(/<script[\s\S]*?<\/script>/gi,"").replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,"").replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,"").replace(/javascript\s*:/gi,"")}function g2({payload:e,locale:t}){return(0,P.jsx)("div",{className:"dui-tray dui-visual-skeleton",role:"status","aria-live":"polite",children:(0,P.jsxs)("div",{className:"dui-tray-inner dui-visual-skeleton-inner",children:[(0,P.jsxs)("div",{className:"dui-visual-skeleton-row",children:[(0,P.jsx)(pr,{size:13,className:"dui-activity-spinner"}),(0,P.jsx)("span",{className:"dui-visual-skeleton-label",children:e.title?t==="en"?`Generating visual view: ${e.title}\u2026`:`\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\uFF1A${e.title}\u2026`:t==="en"?"Generating visual view\u2026":"\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\u2026"})]}),(0,P.jsxs)("div",{className:"dui-visual-skeleton-bars","aria-hidden":"true",children:[(0,P.jsx)("span",{className:"dui-skeleton-line",style:{width:"78%"}}),(0,P.jsx)("span",{className:"dui-skeleton-line",style:{width:"54%"}})]})]})})}function m2({payload:e,locale:t}){let[n,a]=(0,_a.useState)(!1),i=(0,_a.useMemo)(()=>e.kind==="svg"?h2(e.content):"",[e.kind,e.content]),r=()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(e.content).then(()=>{a(!0),window.setTimeout(()=>a(!1),1600)})};return(0,P.jsxs)("div",{className:"dui-tray dui-visual-fallback",children:[(0,P.jsxs)("div",{className:"dui-tray-head",children:[(0,P.jsxs)("div",{className:"dui-visual-fallback-meta",children:[(0,P.jsx)("span",{className:"dui-pill",children:e.kind.toUpperCase()}),e.title&&(0,P.jsx)("span",{className:"dui-visual-fallback-title",children:e.title})]}),(0,P.jsx)("button",{type:"button",className:"dui-icon-btn","aria-label":t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",title:t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",onClick:r,children:n?(0,P.jsx)(gr,{size:12}):(0,P.jsx)(lp,{size:12})})]}),(0,P.jsxs)("div",{className:"dui-tray-inner dui-visual-fallback-body",children:[e.kind==="svg"&&/<svg[\s>]/i.test(i)?(0,P.jsx)("div",{className:"dui-visual-svg-stage",dangerouslySetInnerHTML:{__html:i}}):e.kind==="html"?(0,P.jsx)("iframe",{className:"dui-visual-iframe",sandbox:"allow-scripts",title:e.title||"Visual preview",style:{height:e.height?`${Math.min(640,Math.max(160,e.height))}px`:"260px"},srcDoc:e.content}):(0,P.jsx)("pre",{className:"dui-md-pre",children:(0,P.jsx)("code",{children:e.content})}),e.caption&&(0,P.jsx)("p",{className:"dui-visual-caption",children:e.caption})]})]})}function v2({lang:e,code:t,locale:n}){let[a,i]=(0,_a.useState)(!1);return(0,P.jsxs)("div",{className:"dui-md-codewrap",children:[(0,P.jsxs)("div",{className:"dui-md-codebar",children:[(0,P.jsx)("span",{className:"dui-mono dui-md-codelang",children:e||"code"}),(0,P.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":n==="en"?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).then(()=>{i(!0),window.setTimeout(()=>i(!1),1600)})},children:[a?(0,P.jsx)(gr,{size:11}):(0,P.jsx)(lp,{size:11}),(0,P.jsx)("span",{children:a?n==="en"?"Copied":"\u5DF2\u590D\u5236":n==="en"?"Copy":"\u590D\u5236"})]})]}),(0,P.jsx)("pre",{className:"dui-md-pre",children:(0,P.jsx)("code",{children:t})})]})}function di({text:e,className:t,locale:n="zh",streaming:a=!1,renderMath:i,renderVisualBlock:r,onCitationClick:l}){let o=(0,_a.useMemo)(()=>d2(e),[e]),s=(d,p)=>{if(i)try{let f=i(d,p);if(f!=null)return f}catch{}else{let f=f2(d,p);if(f)return(0,P.jsx)("span",{className:"dui-md-katex",dangerouslySetInnerHTML:{__html:f}})}return p?(0,P.jsx)("pre",{className:"dui-md-pre",children:(0,P.jsx)("code",{children:d})}):(0,P.jsx)("code",{className:"dui-md-code",children:d})},u=(d,p=0)=>p2(d).map((y,x)=>{switch(y.type){case"text":return(0,P.jsx)(_a.default.Fragment,{children:y.value},x);case"code":return(0,P.jsx)("code",{className:"dui-md-code",children:y.value},x);case"bold":return(0,P.jsx)("strong",{children:p<3?u(y.value,p+1):y.value},x);case"italic":return(0,P.jsx)("em",{children:p<3?u(y.value,p+1):y.value},x);case"strike":return(0,P.jsx)("del",{children:p<3?u(y.value,p+1):y.value},x);case"math":return(0,P.jsx)("span",{className:"dui-md-math-inline",children:s(y.value,!1)},x);case"link":return(0,P.jsx)("a",{className:"dui-md-link",href:y.href,target:y.href.startsWith("#")?void 0:"_blank",rel:"noopener noreferrer",children:y.label},x);case"citation":{let C=y.citation;return(0,P.jsx)("button",{type:"button",className:"dui-citation-pill dui-num","data-kind":C.kind,title:C.kind==="page"?`${n==="en"?"Jump to page":"\u8DF3\u8F6C\u5230\u7B2C"} ${C.page}`:C.noteRef,onClick:()=>l?.(C),children:C.label},x)}}}),c=0;return(0,P.jsx)("div",{className:t?`dui-md ${t}`:"dui-md",children:o.map((d,p)=>{switch(d.type){case"heading":{let f=`dui-md-heading dui-md-h${d.level}`;return(0,P.jsx)("p",{className:f,role:"heading","aria-level":d.level+1,children:u(d.text)},p)}case"paragraph":return(0,P.jsx)("p",{className:"dui-md-p",children:u(d.text)},p);case"code":return(0,P.jsx)(v2,{lang:d.lang,code:d.code,locale:n},p);case"visual":{let f=c++;return a&&d.payload.closed===!1?(0,P.jsx)("div",{className:"dui-md-visual",children:(0,P.jsx)(g2,{payload:d.payload,locale:n})},p):(0,P.jsx)("div",{className:"dui-md-visual",children:r?r(d.payload,f):(0,P.jsx)(m2,{payload:d.payload,locale:n})},p)}case"math":return(0,P.jsx)("div",{className:"dui-md-math-block",children:s(d.latex,!0)},p);case"ul":return(0,P.jsx)("ul",{className:"dui-md-list",children:d.items.map((f,y)=>(0,P.jsx)("li",{children:u(f)},y))},p);case"ol":return(0,P.jsx)("ol",{className:"dui-md-list",children:d.items.map((f,y)=>(0,P.jsx)("li",{children:u(f)},y))},p);case"blockquote":return(0,P.jsx)("div",{className:"dui-md-quote",role:"note",children:d.lines.map((f,y)=>(0,P.jsx)("p",{className:"dui-md-p",children:u(f)},y))},p);case"table":return(0,P.jsx)("div",{className:"dui-md-table-wrap",children:(0,P.jsxs)("table",{className:"dui-md-table",children:[(0,P.jsx)("thead",{children:(0,P.jsx)("tr",{children:d.headers.map((f,y)=>(0,P.jsx)("th",{children:u(f)},y))})}),(0,P.jsx)("tbody",{children:d.rows.map((f,y)=>(0,P.jsx)("tr",{children:f.map((x,C)=>(0,P.jsx)("td",{children:u(x)},C))},y))})]})},p);case"hr":return(0,P.jsx)("hr",{className:"dui-md-hr"},p)}})})}var b2=["pinned","today","yesterday","last7days","older"];function g0(e){if(e==null||e==="")return null;let t=typeof e=="number"?e:Date.parse(e);return Number.isFinite(t)?t:null}function x2(e,t){let n=t==="en";switch(e){case"pinned":return n?"Pinned":"\u7F6E\u9876";case"today":return n?"Today":"\u4ECA\u5929";case"yesterday":return n?"Yesterday":"\u6628\u5929";case"last7days":return n?"Last 7 days":"\u8FD1 7 \u5929";case"older":return n?"Older":"\u66F4\u65E9"}}function Cs(e,t="\u65B0\u5BF9\u8BDD"){let n=String(e??"");if(!n.trim())return t;n=n.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi," ").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi," ").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi," ").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi," ").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi," ");let a=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*([\s\S]+)$/.exec(n);return a&&a[1].trim()&&(n=a[1]),n=n.replace(/(?:`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:`{3,}|~{3,})/g," ").replace(/(?:`{3,}|~{3,})[^\n]*[\s\S]*$/g," "),n=n.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]]+)\]\]/g,"$1").replace(/!\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/`([^`]+)`/g,"$1").replace(/^[#>\s\-*•]+/gm,"").replace(/^\s*\d+[.)]\s+/gm,"").replace(/(\*\*|__|~~|\*|_)/g,"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(),n?n.length<=48?n:`${n.slice(0,47).trimEnd()}\u2026`:t}function y2(e,t){let n=g0(e);if(n===null)return e?String(e):"";let a=Math.max(0,Math.floor((Date.now()-n)/1e3));if(a<45)return t==="en"?"Just now":"\u521A\u521A";let i=Math.floor(a/60);if(i<60)return t==="en"?`${i}m ago`:`${i} \u5206\u949F\u524D`;let r=Math.floor(i/60);if(r<24)return t==="en"?`${r}h ago`:`${r} \u5C0F\u65F6\u524D`;let l=Math.floor(r/24);if(l===1)return t==="en"?"Yesterday":"\u6628\u5929";if(l<7)return t==="en"?`${l}d ago`:`${l} \u5929\u524D`;let o=new Date(n);return`${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`}function w2(e,t){let n=t?.locale??"zh",a=t?.nowMs??Date.now(),i=new Date(a),r=new Date(i.getFullYear(),i.getMonth(),i.getDate()).getTime(),l=r-864e5,o=r-7*864e5,s={pinned:[],today:[],yesterday:[],last7days:[],older:[]};e.forEach((c,d)=>{let p=g0(c.updatedAt),f={item:c,ts:p??-1/0,idx:d};c.pinned?s.pinned.push(f):p!==null&&p>=r?s.today.push(f):p!==null&&p>=l?s.yesterday.push(f):p!==null&&p>=o?s.last7days.push(f):s.older.push(f)});let u=[];for(let c of b2){let d=s[c];d.length!==0&&(d.sort((p,f)=>f.ts!==p.ts?f.ts-p.ts:p.idx-f.idx),u.push({key:c,label:x2(c,n),items:d.map(p=>p.item)}))}return u}function k2({sessions:e,activeSessionId:t,locale:n="zh",scopeFilters:a,activeScopeFilter:i,onScopeFilterChange:r,onSelectSession:l,onNewSession:o,onDeleteSession:s,onRenameSession:u,onTogglePinSession:c,onClose:d,pageSize:p=25,nowMs:f,className:y}){let x=n==="en",C=Math.max(1,Math.floor(p)),[g,h]=(0,$e.useState)(""),[m,b]=(0,$e.useState)(C),[k,N]=(0,$e.useState)(-1),[z,O]=(0,$e.useState)(null),[q,F]=(0,$e.useState)(""),[X,H]=(0,$e.useState)(null),ie=(0,$e.useRef)(null),B=(0,$e.useRef)(null),G=(0,$e.useRef)(null);(0,$e.useEffect)(()=>{b(C),N(-1)},[g,i,C]),(0,$e.useEffect)(()=>{z&&B.current&&(B.current.focus(),B.current.select())},[z]),(0,$e.useEffect)(()=>{X&&G.current&&G.current.focus()},[X]);let J=(0,$e.useMemo)(()=>{let D=g.trim().toLowerCase();return D?e.filter(L=>{let W=Cs(L.title,"").toLowerCase(),ee=(L.title||"").toLowerCase(),ge=(L.preview||"").toLowerCase(),j=(L.scopeLabel||"").toLowerCase();return W.includes(D)||ee.includes(D)||ge.includes(D)||j.includes(D)}):e},[e,g]),oe=(0,$e.useMemo)(()=>w2(J,{locale:n,nowMs:f}),[J,n,f]),{visibleGroups:re,flatVisibleItems:I,totalMatchedCount:te,remainingCount:ce}=(0,$e.useMemo)(()=>{let D=[],L=[],W=m,ee=0;for(let ge of oe){if(ee+=ge.items.length,W<=0)continue;let j=ge.items.slice(0,W);j.length>0&&(L.push({key:ge.key,label:ge.label,totalInGroup:ge.items.length,items:j}),D.push(...j),W-=j.length)}return{visibleGroups:L,flatVisibleItems:D,totalMatchedCount:ee,remainingCount:Math.max(0,ee-D.length)}},[oe,m]),S=(0,$e.useCallback)(D=>{let L=q.trim();O(null),L&&u&&u(D,L)},[q,u]),M=(0,$e.useCallback)(D=>{H(null),O(D.id),F(Cs(D.title,x?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"))},[x]),_=D=>{if(z){D.key==="Escape"&&(D.preventDefault(),D.stopPropagation(),O(null));return}if(X){D.key==="Escape"&&(D.preventDefault(),D.stopPropagation(),H(null));return}if(D.key==="ArrowDown"){if(I.length===0)return;D.preventDefault(),N(L=>(L+1)%I.length)}else if(D.key==="ArrowUp"){if(I.length===0)return;D.preventDefault(),N(L=>L<=0?I.length-1:L-1)}else if(D.key==="Enter"&&k>=0&&k<I.length){let L=I[k];L&&(D.preventDefault(),l?.(L.id),d?.())}else D.key==="Escape"&&(D.preventDefault(),D.stopPropagation(),g?h(""):d?.())},se=0;return(0,Z.jsxs)("div",{className:y?`dui-history-panel ${y}`:"dui-history-panel",role:"dialog","aria-label":x?"Conversation history":"\u5386\u53F2\u5BF9\u8BDD\u5217\u8868",onKeyDown:_,children:[(0,Z.jsxs)("div",{className:"dui-history-drawer-head",children:[(0,Z.jsxs)("div",{className:"dui-history-drawer-head-left",children:[(0,Z.jsx)("span",{className:"dui-history-drawer-title",children:x?"History":"\u5386\u53F2\u5BF9\u8BDD"}),e.length>0&&(0,Z.jsx)("span",{className:"dui-history-count dui-num",children:e.length})]}),o&&(0,Z.jsxs)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{d?.(),o()},children:[(0,Z.jsx)(o0,{size:12}),(0,Z.jsx)("span",{children:x?"New chat":"\u65B0\u5EFA\u5BF9\u8BDD"})]})]}),(0,Z.jsxs)("div",{className:"dui-history-controls",children:[(0,Z.jsxs)("div",{className:"dui-history-search-box",children:[(0,Z.jsx)(c0,{size:13,className:"dui-history-search-icon"}),(0,Z.jsx)("input",{ref:ie,type:"text",className:"dui-history-search-input",value:g,placeholder:x?"Search conversations\u2026":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD\u2026","aria-label":x?"Search conversations":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD",onChange:D=>h(D.target.value)}),g&&(0,Z.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":x?"Clear search":"\u6E05\u9664\u641C\u7D22",onClick:()=>{h(""),ie.current?.focus()},children:(0,Z.jsx)(rp,{size:11})})]}),a&&a.length>0&&(0,Z.jsx)("div",{className:"dui-history-scopes",role:"tablist","aria-label":x?"Filter by scope":"\u6309\u8303\u56F4\u7B5B\u9009",children:a.map(D=>{let L=D.id===i;return(0,Z.jsx)("button",{type:"button",role:"tab","aria-selected":L,className:"dui-history-scope-pill","data-active":L?"true":void 0,onClick:()=>r?.(D.id),children:D.label},D.id)})})]}),(0,Z.jsx)("div",{className:"dui-history-list",role:"listbox","aria-label":x?"Conversations":"\u5BF9\u8BDD\u5217\u8868",children:e.length===0?(0,Z.jsx)("div",{className:"dui-history-empty",children:x?"No past conversations yet.":"\u6682\u65E0\u5386\u53F2\u5BF9\u8BDD"}):te===0?(0,Z.jsxs)("div",{className:"dui-history-empty",children:[(0,Z.jsx)("p",{className:"dui-history-empty-text",children:x?"No matching conversations.":"\u672A\u627E\u5230\u5339\u914D\u7684\u5BF9\u8BDD"}),g&&(0,Z.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{h(""),ie.current?.focus()},children:x?"Clear search":"\u6E05\u9664\u641C\u7D22"})]}):(0,Z.jsxs)(Z.Fragment,{children:[re.map(D=>(0,Z.jsxs)("div",{className:"dui-history-group","data-group":D.key,children:[(0,Z.jsxs)("div",{className:"dui-history-group-head",children:[(0,Z.jsx)("span",{className:"dui-history-group-label",children:D.label}),(0,Z.jsx)("span",{className:"dui-history-group-count dui-num",children:D.totalInGroup})]}),D.items.map(L=>{let W=se++,ee=L.id===t||!!L.active,ge=W===k,j=z===L.id,ne=X===L.id,K=Cs(L.title,x?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"),et=y2(L.updatedAt,n),U=typeof L.messageCount=="number"&&L.messageCount>0?x?`${L.messageCount}`:`${L.messageCount} \u6761`:null;return(0,Z.jsx)("div",{className:"dui-history-item","data-active":ee?"true":void 0,"data-highlighted":ge?"true":void 0,"data-confirming":ne?"true":void 0,role:"option","aria-selected":ee,onMouseEnter:()=>N(W),children:j?(0,Z.jsxs)("div",{className:"dui-history-rename-row",children:[(0,Z.jsx)("input",{ref:B,type:"text",className:"dui-history-rename-input",value:q,"aria-label":x?"Rename conversation":"\u91CD\u547D\u540D\u5BF9\u8BDD",onChange:w=>F(w.target.value),onBlur:()=>S(L.id),onKeyDown:w=>{w.nativeEvent.isComposing||(w.key==="Enter"?(w.preventDefault(),S(L.id)):w.key==="Escape"&&(w.preventDefault(),w.stopPropagation(),O(null)))}}),(0,Z.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":x?"Save title":"\u4FDD\u5B58\u6807\u9898",onMouseDown:w=>w.preventDefault(),onClick:()=>S(L.id),children:(0,Z.jsx)(gr,{size:12})})]}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)("button",{type:"button",className:"dui-history-item-main",onClick:()=>{H(null),l?.(L.id),d?.()},children:[(0,Z.jsxs)("div",{className:"dui-history-item-top",children:[(0,Z.jsxs)("span",{className:"dui-history-item-title-wrap",children:[L.pinned&&(0,Z.jsx)(e0,{size:11,filled:!0,className:"dui-history-pin-badge"}),(0,Z.jsx)("span",{className:"dui-history-item-title",title:K,children:K})]}),(0,Z.jsxs)("span",{className:"dui-history-item-meta dui-num",children:[U&&(0,Z.jsx)("span",{className:"dui-history-item-count",children:U}),et&&(0,Z.jsx)("span",{className:"dui-history-item-time",children:et})]})]}),(L.preview||L.scopeLabel)&&(0,Z.jsxs)("div",{className:"dui-history-item-sub",children:[L.scopeLabel&&(0,Z.jsx)("span",{className:"dui-history-item-scope",children:L.scopeLabel}),L.preview&&(0,Z.jsx)("span",{className:"dui-history-item-preview",children:L.preview})]})]}),ne?(0,Z.jsxs)("div",{className:"dui-history-delete-confirm",children:[(0,Z.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-danger",onClick:w=>{w.stopPropagation(),H(null),s?.(L.id)},children:x?"Confirm":"\u786E\u8BA4"}),(0,Z.jsx)("button",{ref:G,type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:w=>{w.stopPropagation(),H(null)},children:x?"Cancel":"\u53D6\u6D88"})]}):(c||u||s)&&(0,Z.jsxs)("div",{className:"dui-history-item-actions",children:[c&&(0,Z.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":L.pinned?x?`Unpin ${K}`:`\u53D6\u6D88\u7F6E\u9876 ${K}`:x?`Pin ${K}`:`\u7F6E\u9876 ${K}`,title:L.pinned?x?"Unpin":"\u53D6\u6D88\u7F6E\u9876":x?"Pin":"\u7F6E\u9876",onClick:w=>{w.stopPropagation(),c(L.id,!L.pinned)},children:(0,Z.jsx)(e0,{size:11,filled:!!L.pinned})}),u&&(0,Z.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${x?"Rename":"\u91CD\u547D\u540D"} ${K}`,title:x?"Rename":"\u91CD\u547D\u540D",onClick:w=>{w.stopPropagation(),M(L)},children:(0,Z.jsx)(Wy,{size:11})}),s&&(0,Z.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${x?"Delete":"\u5220\u9664"} ${K}`,title:x?"Delete conversation":"\u5220\u9664\u6B64\u5BF9\u8BDD",onClick:w=>{w.stopPropagation(),O(null),H(L.id)},children:(0,Z.jsx)(Zy,{size:11})})]})]})},L.id)})]},D.key)),ce>0&&(0,Z.jsx)("div",{className:"dui-history-more-wrap",children:(0,Z.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle dui-history-more-btn dui-num",onClick:()=>b(D=>D+C),children:x?`Load more (${ce} remaining)`:`\u52A0\u8F7D\u66F4\u591A\uFF08\u5269\u4F59 ${ce} \u6761\uFF09`})})]})})]})}var S2=new Set(["pending","active","paused","blocked","done","retired"]),tp=["done","active","pending","blocked"];function Zd(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function C2(e){return typeof e=="string"&&S2.has(e)?e:"pending"}function E2(e){return Array.isArray(e)&&e.length===2&&typeof e[0]=="number"&&Number.isFinite(e[0])&&e[0]>=0&&typeof e[1]=="number"&&Number.isFinite(e[1])&&e[1]>0?[e[0],e[1]]:[0,1]}function op(e){if(!Zd(e)||!Array.isArray(e.trees))return null;let t=[];for(let n of e.trees){if(!Zd(n)||typeof n.id!="string")continue;let a=[];if(Array.isArray(n.tasks))for(let i of n.tasks)!Zd(i)||typeof i.id!="string"||typeof i.title!="string"||a.push({id:i.id,parent:typeof i.parent=="string"?i.parent:null,title:i.title,description:typeof i.description=="string"?i.description:"",status:C2(i.status),done:E2(i.done),timeShare:typeof i.timeShare=="number"&&i.timeShare>0?i.timeShare:1,remaining:typeof i.remaining=="number"&&i.remaining>=0?i.remaining:void 0,mode:i.mode==="parallel"?"parallel":"serial",note:typeof i.note=="string"?i.note:"",details:typeof i.details=="string"?i.details:""});t.push({id:n.id,title:typeof n.title=="string"?n.title:void 0,tasks:a,createdAt:typeof n.createdAt=="number"?n.createdAt:void 0})}return{trees:t,activeTreeId:typeof e.activeTreeId=="string"?e.activeTreeId:null,error:typeof e.error=="string"?e.error:null}}function n0(e){return e==="active"||e==="blocked"?e:"pending"}function N2(e){let t=new Map;for(let r of e){if(r.status==="retired")continue;let l=t.get(r.parent);l?l.push(r):t.set(r.parent,[r])}let n=new Map,a=new Set,i=(r,l)=>{if(a.has(r))return;a.add(r);let o=t.get(r);if(!o||o.length===0)return;let s=o.map(m=>{let b=m.done??[0,1],k=i(m.id,m.mode??"serial");if(k)return n.set(m.id,k),{task:m,measure:k};let N=m.status==="done"?1:Math.min(1,b[0]/b[1]),z={done:N,active:0,pending:0,blocked:0};z[n0(m.status)]=1-N;let O={progress:N,status:m.status,remaining:m.status==="done"?0:m.remaining??null,parts:z};return n.set(m.id,O),{task:m,measure:O}}),u=Math.max(...o.map(m=>m.timeShare??1)),c=s.reduce((m,{task:b})=>m+(b.timeShare??1)/u,0),d=s.map(({measure:m})=>m.status),p=d.every(m=>m==="done")?"done":d.includes("active")?"active":d.includes("blocked")?"blocked":d.includes("paused")?"paused":"pending",f=p==="done"?1:Math.min(.9999,s.reduce((m,{task:b,measure:k})=>m+(b.timeShare??1)/u*k.progress,0)/Math.max(1e-4,c)),y=s.map(({measure:m})=>m.remaining??0),x=s.some(({measure:m})=>m.remaining===null)?null:l==="parallel"?Math.max(...y):y.reduce((m,b)=>m+b,0),C={done:f,active:0,pending:0,blocked:0};for(let{task:m,measure:b}of s){let k=(m.timeShare??1)/u/Math.max(1e-4,c);for(let N of tp)C[N]+=k*b.parts[N]}C.done=f;let g=C.active+C.pending+C.blocked;if(g>0)for(let m of["active","pending","blocked"])C[m]=C[m]/g*(1-f);else C[n0(p)]=1-f;let h={progress:f,status:p,remaining:x,parts:C};return n.set(r,h),h};return i(null,"serial"),n}function As({timeline:e,running:t=!1,title:n,locale:a="zh",collapsible:i=!1,defaultCollapsed:r=!1,autoCollapseOnComplete:l=!1,suppressEmptyWorkingPill:o=!1,className:s}){let u=(0,st.useMemo)(()=>op(e),[e]),[c,d]=(0,st.useState)(()=>new Set),p=(0,st.useMemo)(()=>{if(!u||u.trees.length===0)return null;if(u.activeTreeId){let S=u.trees.find(M=>M.id===u.activeTreeId);if(S)return S}return u.trees[u.trees.length-1]??null},[u]),f=(0,st.useMemo)(()=>p?p.tasks.filter(S=>S.status!=="retired"):[],[p]),y=(0,st.useMemo)(()=>N2(f),[f]),x=(0,st.useMemo)(()=>{let S=new Map;for(let M of f){let _=S.get(M.parent);_?_.push(M):S.set(M.parent,[M])}return S},[f]),C=(0,st.useMemo)(()=>{let S=new Map,M=D=>{let L=S.get(D);if(L)return L;let W=x.get(D)??[];if(W.length===0){let K={done:f.find(et=>et.id===D)?.status==="done"?1:0,total:1};return S.set(D,K),K}let ee=0,ge=0;for(let ne of W){let K=M(ne.id);ee+=K.done,ge+=K.total}let j={done:ee,total:ge};return S.set(D,j),j},_=0,se=0;for(let D of f)(x.get(D.id)??[]).length===0&&(se+=1,D.status==="done"&&(_+=1)),M(D.id);return{cache:S,allDone:_,allTotal:se}},[f,x]),g=f.length>0&&(y.get(null)?.status==="done"||C.allTotal>0&&C.allDone>=C.allTotal),[h,m]=(0,st.useState)(()=>i&&(r||l&&!t&&g)),b=(0,st.useRef)(t),k=(0,st.useRef)(g),N=(0,st.useRef)(!1);(0,st.useEffect)(()=>{let S=b.current,M=k.current;if(b.current=t,k.current=g,!(!i||!l)){if(S&&!t){m(!0);return}if(!S&&t&&!N.current){m(!1);return}!t&&!M&&g&&m(!0)}},[t,g,i,l]);let z=(0,st.useCallback)(()=>{N.current=!0,m(S=>!S)},[]),O=(0,st.useCallback)(S=>{d(M=>{let _=new Set(M);return _.has(S)?_.delete(S):_.add(S),_})},[]);if(!p||f.length===0)return t?o?null:(0,Q.jsx)("div",{className:"dui-inline-working",role:"status","aria-live":"polite",children:(0,Q.jsx)(Al,{active:!0,children:a==="en"?"Thinking":"\u601D\u8003\u4E2D"})}):null;let q=y.get(null)??{progress:0,status:t?"active":"pending",remaining:null,parts:{done:0,active:0,pending:1,blocked:0}},F=Math.round(q.progress*100),X=Math.min(1,q.parts.done+q.parts.active),H=x.get(null)??[],ie=H.length===1?H[0]:void 0,G=ie!==void 0&&(x.get(ie.id)?.length??0)>0&&p.title!==void 0&&ie.title.trim()===p.title.trim()?x.get(ie.id)??[]:H,J=n||p.title||(a==="en"?"Execution steps":"\u6267\u884C\u6B65\u9AA4"),oe=S=>a==="en"?S==="blocked"?"Blocked":S==="paused"?"Paused":S:S==="blocked"?"\u5DF2\u963B\u585E":S==="paused"?"\u5DF2\u6682\u505C":S,re=S=>S==="done"?(0,Q.jsx)("span",{className:"dui-step-icon","data-status":"done","aria-hidden":"true",children:(0,Q.jsx)(gr,{size:10})}):S==="active"?(0,Q.jsx)("span",{className:"dui-step-icon","data-status":"active","aria-hidden":"true",children:(0,Q.jsx)(pr,{size:13})}):S==="blocked"||S==="paused"?(0,Q.jsx)("span",{className:"dui-step-icon","data-status":S,"aria-hidden":"true",children:(0,Q.jsx)("span",{className:"dui-dot","data-state":S==="blocked"?"error":"warn"})}):(0,Q.jsx)("span",{className:"dui-step-icon","data-status":"pending","aria-hidden":"true"}),I=(S,M,_=!1)=>{let se=x.get(S.id)??[],D=se.length>0,W=(y.get(S.id)??{progress:S.status==="done"?1:0,status:S.status,remaining:S.remaining??null,parts:{done:0,active:0,pending:1,blocked:0}}).status,ee=D&&c.has(S.id),ge=C.cache.get(S.id),j=D&&S.mode==="parallel"&&se.length>1,ne=!D&&!!S.note&&(W==="active"||W==="blocked"||W==="paused"),K=(0,Q.jsxs)(Q.Fragment,{children:[re(W),(0,Q.jsxs)("div",{className:"dui-step-content",children:[(0,Q.jsxs)("div",{className:"dui-step-primary",children:[(0,Q.jsx)("span",{className:D||W==="active"?"dui-step-title dui-step-title-strong":"dui-step-title",title:S.title,children:S.title}),D&&S.mode==="parallel"&&(0,Q.jsxs)("span",{className:"dui-pill","data-tone":"accent",children:[(0,Q.jsx)(W1,{size:10}),(0,Q.jsx)("span",{children:a==="en"?"Parallel":"\u5E76\u884C"})]}),(0,Q.jsxs)("span",{className:"dui-step-meta dui-num",children:[!D&&(W==="blocked"||W==="paused")&&(0,Q.jsx)("span",{className:"dui-pill","data-tone":W==="blocked"?"danger":"warn",children:oe(W)}),D&&ge&&(0,Q.jsxs)("span",{children:[ge.done,"/",ge.total]}),D&&(0,Q.jsx)("span",{className:"dui-step-caret","data-open":ee?void 0:"true","aria-hidden":"true",children:(0,Q.jsx)(Xd,{size:12})})]})]}),ne&&(0,Q.jsx)("span",{className:"dui-step-note",title:S.note,children:S.note})]})]}),et=D?(0,Q.jsx)("button",{type:"button",className:"dui-step-row dui-step-row-btn","data-status":W==="active"&&M>0?"active":W==="blocked"?"blocked":void 0,"aria-expanded":!ee,onClick:()=>O(S.id),children:K}):(0,Q.jsx)("div",{className:"dui-step-row","data-status":W,children:K}),U=se.length>0?(0,Q.jsx)("div",{className:"dui-collapse","data-open":ee?void 0:"true",children:(0,Q.jsx)("div",{className:"dui-collapse-body",children:j?(0,Q.jsx)("div",{className:"dui-step-parallel-grid",children:se.map((w,R)=>(0,Q.jsxs)("div",{className:"dui-step-lane",children:[(0,Q.jsxs)("div",{className:"dui-step-lane-caption",children:[(0,Q.jsx)(W1,{size:10}),(0,Q.jsx)("span",{children:a==="en"?`Branch ${R+1}`:`\u5206\u652F ${R+1}`})]}),I(w,M+1,!0)]},w.id))}):(0,Q.jsx)("div",{className:"dui-step-children",children:se.map(w=>I(w,M+1,!1))})})}):null;return _?(0,Q.jsxs)("div",{children:[et,U]},S.id):(0,Q.jsxs)("div",{className:"dui-step-group",children:[et,U]},S.id)},te=a==="en"?`${C.allDone}/${C.allTotal} steps`:`${C.allDone}/${C.allTotal} \u6B65`,ce=i&&h;return(0,Q.jsx)("div",{className:s?`dui-step-wrap ${s}`:"dui-step-wrap","data-collapsed":ce?"true":void 0,role:"region","aria-label":J,children:ce?(0,Q.jsxs)("button",{type:"button",className:"dui-step-compact-strip","aria-expanded":!1,onClick:z,children:[(0,Q.jsxs)("span",{className:"dui-step-overview-left",children:[(0,Q.jsx)("span",{className:"dui-step-caret","aria-hidden":"true",children:(0,Q.jsx)(Xd,{size:12})}),(0,Q.jsx)("span",{className:"dui-step-compact-title",title:J,children:J}),(0,Q.jsx)("span",{className:"dui-step-compact-sep","aria-hidden":"true",children:"\xB7"}),(0,Q.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[te," \xB7 ",F,"%"]})]}),(0,Q.jsx)("span",{className:"dui-progress-track dui-progress-track-inline",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":F,"aria-label":J,children:tp.map(S=>(0,Q.jsx)("span",{className:"dui-progress-seg","data-part":S,style:{width:`${Math.max(0,Math.min(1,q.parts[S]))*100}%`}},S))})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)("div",{className:"dui-step-overview",children:[i?(0,Q.jsxs)("button",{type:"button",className:"dui-step-overview-toggle","aria-expanded":!0,onClick:z,children:[(0,Q.jsxs)("span",{className:"dui-step-overview-left",children:[(0,Q.jsx)("span",{className:"dui-step-caret","data-open":"true","aria-hidden":"true",children:(0,Q.jsx)(Xd,{size:12})}),(0,Q.jsx)("span",{className:"dui-step-plan-title",title:J,children:J})]}),(0,Q.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[te," \xB7 ",F,"%"]})]}):(0,Q.jsxs)("div",{className:"dui-step-overview-top",children:[(0,Q.jsx)("span",{className:"dui-step-plan-title",title:J,children:J}),(0,Q.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[te," \xB7 ",F,"%"]})]}),(0,Q.jsxs)("div",{className:"dui-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":F,"aria-label":J,children:[tp.map(S=>(0,Q.jsx)("span",{className:"dui-progress-seg","data-part":S,style:{width:`${Math.max(0,Math.min(1,q.parts[S]))*100}%`}},S)),(q.status==="active"||t)&&X>0&&(0,Q.jsx)("span",{className:"dui-progress-shimmer",style:{width:`${X*100}%`}})]})]}),(0,Q.jsx)("div",{className:"dui-collapse","data-open":"true",children:(0,Q.jsx)("div",{className:"dui-collapse-body",children:(0,Q.jsx)("div",{className:"dui-step-list",role:"tree","aria-label":J,children:G.map(S=>I(S,0,!1))})})})]})})}var Nl=16e3,A2=.25;function T2(e,t,n=Nl){if(e.length===0||t<=0)return new Float32Array(0);if(t===n)return e;let a=t/n,i=Math.max(1,Math.round(e.length/a)),r=new Float32Array(i);for(let l=0;l<i;l+=1){let o=l*a,s=Math.floor(o),u=Math.min(s+1,e.length-1),c=o-s;r[l]=e[s]*(1-c)+e[u]*c}return r}function M2(e,t=Nl){let r=e.length*2,l=new ArrayBuffer(44+r),o=new DataView(l),s=(c,d)=>{for(let p=0;p<d.length;p+=1)o.setUint8(c+p,d.charCodeAt(p))};s(0,"RIFF"),o.setUint32(4,36+r,!0),s(8,"WAVE"),s(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,1,!0),o.setUint32(24,t,!0),o.setUint32(28,t*1*2,!0),o.setUint16(32,1*2,!0),o.setUint16(34,16,!0),s(36,"data"),o.setUint32(40,r,!0);let u=44;for(let c=0;c<e.length;c+=1){let d=Math.max(-1,Math.min(1,e[c])),p=d<0?Math.round(d*32768):Math.round(d*32767);o.setInt16(u,p,!0),u+=2}return new Uint8Array(l)}function D2(e){let n=[];for(let a=0;a<e.length;a+=32768){let i=e.subarray(a,Math.min(a+32768,e.length)),r="";for(let l=0;l<i.length;l+=1)r+=String.fromCharCode(i[l]);n.push(r)}return btoa(n.join(""))}function z2(e){let t=0;for(let i of e)t+=i.length;let n=new Float32Array(t),a=0;for(let i of e)n.set(i,a),a+=i.length;return n}async function B2(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),n=window.AudioContext||window.webkitAudioContext;if(!n){for(let c of t.getTracks())c.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let a=new n;if(a.state==="suspended")try{await a.resume()}catch{}let i=a.createMediaStreamSource(t),r=a.createScriptProcessor(4096,1,1),l=a.createGain();l.gain.value=0;let o=[],s=!0;r.onaudioprocess=c=>{if(!s)return;let d=c.inputBuffer.getChannelData(0),p=new Float32Array(d.length);if(p.set(d),o.push(p),e){let f=0;for(let x=0;x<d.length;x+=1)f+=d[x]*d[x];let y=Math.sqrt(f/Math.max(1,d.length));e(Math.min(1,y*5))}},i.connect(r),r.connect(l),l.connect(a.destination);let u=()=>{s=!1;try{r.disconnect()}catch{}try{i.disconnect()}catch{}try{l.disconnect()}catch{}for(let c of t.getTracks())try{c.stop()}catch{}try{a.close()}catch{}};return{cancel:()=>{u()},stop:async()=>{let c=a.sampleRate||48e3;u();let d=z2(o),p=T2(d,c,Nl),f=p.length/Nl;if(f<A2)throw new Error("RECORDING_TOO_SHORT");let y=M2(p,Nl);return{audioBase64:D2(y),durationSeconds:f,byteLength:y.byteLength}}}}var a0=320,R2=2800,O2=[.55,.95,.72,1,.6];function i0(e){return e||(typeof globalThis>"u"?void 0:globalThis.DSHApp?.stt)}function ws(e){if(!e||typeof e!="object")return"";let t=e,n=t.value&&typeof t.value=="object"?t.value:null,a=t.text??t.transcript??n?.text??n?.transcript??"";return typeof a=="string"?a.trim():""}function _2({onTranscript:e,transcribeAudio:t,sttHelper:n,available:a,disabled:i=!1,compact:r=!1,iconOnly:l=!1,mode:o="hybrid",locale:s="zh",className:u}){let[c,d]=(0,Ae.useState)("idle"),[p,f]=(0,Ae.useState)("hold"),[y,x]=(0,Ae.useState)(0),[C,g]=(0,Ae.useState)(0),[h,m]=(0,Ae.useState)(null),b=(0,Ae.useRef)(null),k=(0,Ae.useRef)("idle"),N=(0,Ae.useRef)("hold"),z=(0,Ae.useRef)(0),O=(0,Ae.useRef)(0),q=(0,Ae.useRef)("none"),F=(0,Ae.useRef)(null),X=(0,Ae.useRef)(null),H=(0,Ae.useRef)(null);k.current=c,N.current=p;let ie=i0(n),B=!!(ie?.recordStart&&ie?.recordStop),G=!!ie?.startRecording,J=typeof navigator<"u"&&!!navigator.mediaDevices?.getUserMedia&&!!(t||ie?.transcribe),oe=a!==void 0?a:B||G||J,re=(0,Ae.useCallback)(()=>{F.current!==null&&(window.clearInterval(F.current),F.current=null),X.current!==null&&(window.clearInterval(X.current),X.current=null)},[]),I=(0,Ae.useCallback)(()=>{H.current!==null&&(window.clearTimeout(H.current),H.current=null)},[]),te=(0,Ae.useCallback)((U,w)=>{I(),m({short:U,detail:w||U}),d("error"),H.current=window.setTimeout(()=>{m(null),d(R=>R==="error"?"idle":R)},R2)},[I]);(0,Ae.useEffect)(()=>()=>{re(),I(),b.current?.cancel().catch(()=>{}),b.current=null},[re,I]);let ce=(0,Ae.useCallback)(async()=>{let U=i0(n);if(U?.recordStart&&U?.recordStop){let R=await U.recordStart();if(R&&R.ok===!1)throw new Error("HELPER_MIC_START_FAILED");return U.recordLevel&&(X.current=window.setInterval(()=>{U.recordLevel?.().then(Y=>{Y&&typeof Y.level=="number"&&x(Math.max(0,Math.min(1,Y.level)))}).catch(()=>{})},100)),{stop:async()=>{let Y=await U.recordStop({transcribe:!t}),$=ws(Y);if($)return $;if(Y?.wavBase64&&t)return(await t(Y.wavBase64)).trim();if(Y?.wavBase64&&U.transcribe)return ws(await U.transcribe({wavBase64:Y.wavBase64}));if(Y?.durationMs!==void 0&&Y.durationMs<250)throw new Error("RECORDING_TOO_SHORT");return""},cancel:async()=>{await U.recordCancel?.().catch(()=>{})}}}if(U?.startRecording&&!t){let R=await U.startRecording({onLevel:Y=>x(Math.max(0,Math.min(1,Y)))});return{stop:async()=>ws(await R.stop()),cancel:async()=>{await R.cancel().catch(()=>{})}}}let w=await B2(R=>{x(R)});return{stop:async()=>{let R=await w.stop();if(t)return(await t(R.audioBase64)).trim();if(U?.transcribe)return ws(await U.transcribe({wavBase64:R.audioBase64}));throw new Error("SPEECH_UNAVAILABLE")},cancel:async()=>{w.cancel()}}},[n,t]),S=(0,Ae.useCallback)(async()=>{re();let U=b.current;if(b.current=null,!U){d("idle"),g(0),x(0);return}d("transcribing"),x(0);try{let w=(await U.stop()).trim();w?(m(null),d("idle"),e(w)):te(s==="en"?"No speech detected":"\u672A\u8BC6\u522B\u5230\u8BED\u97F3")}catch(w){let R=w instanceof Error?w.message:String(w);R==="RECORDING_TOO_SHORT"?te(s==="en"?"Too short":"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED"):R==="SPEECH_UNAVAILABLE"?te(s==="en"?"Voice unavailable":"\u8BED\u97F3\u4E0D\u53EF\u7528"):te(s==="en"?"Transcription failed":"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",R)}finally{g(0)}},[re,s,e,te]),M=(0,Ae.useCallback)(()=>{re(),I(),k.current==="starting"&&(q.current="cancel");let U=b.current;b.current=null,U&&U.cancel().catch(()=>{}),m(null),d("idle"),x(0),g(0)},[I,re]),_=(0,Ae.useCallback)(async U=>{if(!(i||!oe)&&!(k.current!=="idle"&&k.current!=="error")){I(),m(null),x(0),g(0),f(U),N.current=U,q.current="none",z.current=Date.now(),d("starting");try{let w=await ce(),R=q.current;if(q.current="none",R==="cancel"){re(),await w.cancel().catch(()=>{}),d("idle");return}if(b.current=w,O.current=Date.now(),R==="finish"){await S();return}R==="lock"&&(f("locked"),N.current="locked"),d("recording"),F.current=window.setInterval(()=>{g((Date.now()-O.current)/1e3)},100)}catch(w){re(),q.current="none";let R=w instanceof Error?w.message:String(w);/Permission|NotAllowed|denied/i.test(R)?te(s==="en"?"Mic denied":"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",R):te(s==="en"?"Mic unavailable":"\u9EA6\u514B\u98CE\u4E0D\u53EF\u7528",R)}}},[oe,I,re,i,S,s,te,ce]);(0,Ae.useEffect)(()=>{if(c!=="recording"||p!=="locked")return;let U=w=>{w.key==="Escape"&&(w.preventDefault(),M())};return window.addEventListener("keydown",U),()=>window.removeEventListener("keydown",U)},[c,p,M]);let se=(0,Ae.useCallback)(U=>{if(!(U.button!==0&&U.pointerType==="mouse")&&(U.preventDefault(),!(i||!oe||k.current==="transcribing"))){if(k.current==="recording"&&N.current==="locked"){S();return}if(k.current==="starting"&&N.current==="locked"){M();return}if(o==="toggle"){_("locked");return}try{U.currentTarget.setPointerCapture(U.pointerId)}catch{}_("hold")}},[_,M,oe,i,S,o]),D=(0,Ae.useCallback)(U=>{try{U.currentTarget.hasPointerCapture(U.pointerId)&&U.currentTarget.releasePointerCapture(U.pointerId)}catch{}if(o==="toggle"||N.current==="locked")return;let w=Date.now()-z.current;if(k.current==="starting"){o==="hybrid"&&w<a0?(q.current="lock",f("locked"),N.current="locked"):q.current="cancel";return}k.current==="recording"&&(o==="hybrid"&&w<a0?(f("locked"),N.current="locked"):S())},[S,o]),L=(0,Ae.useCallback)(U=>{if(U.key==="Escape"&&(k.current==="recording"||k.current==="starting")){U.preventDefault(),M();return}(U.key===" "||U.key==="Enter")&&!U.repeat&&(U.preventDefault(),k.current==="recording"?S():(k.current==="idle"||k.current==="error")&&_(o==="hold"?"hold":"locked"))},[_,M,S,o]),W=(0,Ae.useCallback)(U=>{o==="hold"&&(U.key===" "||U.key==="Enter")&&(U.preventDefault(),k.current==="recording"&&S())},[S,o]),ee=c==="recording"&&p==="locked",ge=c==="recording"&&p==="hold",j=oe?c==="recording"?ee?"recording-locked":"recording":c:"unavailable",ne=s==="en"?o==="hold"?"Hold to speak":o==="toggle"?"Voice":"Tap or hold":o==="hold"?"\u6309\u4F4F\u8BF4\u8BDD":o==="toggle"?"\u70B9\u51FB\u8BF4\u8BDD":"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",K=oe?c==="error"&&h?h.detail:ee?s==="en"?"Click to finish (Esc cancels)":"\u70B9\u51FB\u5B8C\u6210\uFF08Esc \u53D6\u6D88\uFF09":ge?s==="en"?"Release to transcribe":"\u677E\u5F00\u5B8C\u6210\u8BC6\u522B":s==="en"?"Hold to speak or tap to lock recording":"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3":s==="en"?"Voice input unavailable":"\u8BED\u97F3\u8F93\u5165\u6682\u4E0D\u53EF\u7528",et=["dui-voice-capsule",r?"dui-voice-capsule-compact":"",l&&c==="idle"?"dui-voice-capsule-icon":"",u||""].filter(Boolean).join(" ");return(0,Le.jsxs)("span",{className:et,"data-state":j,title:K,children:[(0,Le.jsx)("button",{type:"button",className:"dui-voice-main",disabled:i||!oe||c==="transcribing","aria-label":K,"aria-pressed":c==="recording",onPointerDown:se,onPointerUp:D,onPointerCancel:()=>{N.current!=="locked"&&M()},onKeyDown:L,onKeyUp:W,children:c==="starting"||c==="transcribing"?(0,Le.jsxs)(Le.Fragment,{children:[(0,Le.jsx)(pr,{size:13}),(0,Le.jsx)("span",{className:"dui-voice-text",children:c==="starting"?s==="en"?"Starting\u2026":"\u51C6\u5907\u4E2D\u2026":s==="en"?"Transcribing\u2026":"\u8BC6\u522B\u4E2D\u2026"})]}):c==="recording"?(0,Le.jsxs)(Le.Fragment,{children:[ee?(0,Le.jsx)("span",{className:"dui-voice-stop-dot","aria-hidden":"true",children:(0,Le.jsx)(Wd,{size:8})}):(0,Le.jsx)("span",{className:"dui-voice-rec-dot","aria-hidden":"true"}),(0,Le.jsx)("span",{className:"dui-voice-bars","aria-hidden":"true",children:O2.map((U,w)=>{let R=Math.round(4+Math.min(1,y*U+.14)*10);return(0,Le.jsx)("span",{className:"dui-voice-bar",style:{height:`${R}px`}},w)})}),(0,Le.jsxs)("span",{className:"dui-voice-timer dui-num",children:[C.toFixed(1),"s"]}),(0,Le.jsx)("span",{className:"dui-voice-hint",children:ee?s==="en"?"Done":"\u70B9\u51FB\u5B8C\u6210":s==="en"?"Release":"\u677E\u5F00\u5B8C\u6210"})]}):c==="error"&&h?(0,Le.jsxs)(Le.Fragment,{children:[(0,Le.jsx)(Jy,{size:13}),(0,Le.jsx)("span",{className:"dui-voice-text",role:"alert",children:h.short})]}):(0,Le.jsxs)(Le.Fragment,{children:[(0,Le.jsx)(Iy,{size:14}),!l&&(0,Le.jsx)("span",{className:"dui-voice-text",children:oe?ne:s==="en"?"No mic":"\u8BED\u97F3\u4E0D\u53EF\u7528"})]})}),ee&&(0,Le.jsx)("button",{type:"button",className:"dui-voice-cancel","aria-label":s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",title:s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",onClick:U=>{U.stopPropagation(),M()},children:(0,Le.jsx)(rp,{size:11})})]})}function ui(e,t){let n=String(e??"");if(!n)return"";if(n=n.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi,"").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi,"").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*$/gi,"").replace(/<command-message\b[^>]*>[\s\S]*$/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*$/gi,""),t?.unwrapUserWrapper!==!1){let a=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*\n?([\s\S]+)$/.exec(n);a&&a[1].trim().length>0&&(n=a[1])}return n.replace(/\n{3,}/g,`

`).trim()}function hr(e){if(!(e==null||e==="")){if(typeof e=="string")return e;try{return JSON.stringify(e,null,2)}catch{return String(e)}}}function m0(e,t){if(t)return"error";let n=typeof e=="string"?e.toLowerCase().trim():"";return n==="running"||n==="pending"||n==="in_progress"||n==="executing"?"running":n==="error"||n==="failed"||n==="rejected"?"error":"done"}function v0(e,t){return Oa(e,t)}function Es(e){if(!e)return!1;let t=e.trim();return t.startsWith("{")&&(t.endsWith("}")||/"(?:code|description|script|source)"\s*:/.test(t))}function L2(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let n=e,a=typeof n.name=="string"&&n.name.trim()||typeof n.toolName=="string"&&n.toolName.trim()||typeof n.tool=="string"&&n.tool.trim()||"tool",i=typeof n.id=="string"&&n.id||typeof n.callId=="string"&&n.callId||typeof n.toolCallId=="string"&&n.toolCallId||t,r=n.input??n.args??n.arguments,l=n.output??n.result??n.content??n.error,o=n.durationMs??n.duration_ms??n.elapsedMs,s=typeof o=="number"&&Number.isFinite(o)&&o>=0?o:void 0,u=r!==void 0?hr(r):void 0,c=l!==void 0?hr(l):void 0,d=typeof n.summary=="string"&&n.summary.trim()||v0(a,r);return{id:i,name:a,...d?{summary:d}:{},...u!==void 0?{input:u}:{},...c!==void 0?{output:c}:{},status:m0(n.status,!!(n.isError??n.is_error??n.error)),...s!==void 0?{durationMs:s}:{}}}function np(e,t){if(!Array.isArray(e)||e.length===0)return;let n=[];return e.forEach((a,i)=>{let r=L2(a,`${t}-sub-${i}`);r&&n.push(r)}),n.length>0?n:void 0}function ap(e,t){if(!e||e.length===0)return t;if(!t||t.length===0)return e;let n=new Map,a=[];for(let i of e){let r={...i};n.set(r.id,r),a.push(r)}for(let i of t){let r=n.get(i.id);if(r)r.name==="tool"&&i.name&&i.name!=="tool"&&(r.name=i.name),!r.summary&&i.summary&&(r.summary=i.summary),!r.input&&i.input&&(r.input=i.input),i.output&&!r.output&&(r.output=i.output),r.durationMs===void 0&&i.durationMs!==void 0&&(r.durationMs=i.durationMs),i.status==="error"?r.status="error":r.status!=="error"&&i.status==="done"&&(r.status="done");else{let l={...i};n.set(l.id,l),a.push(l)}}return a}function r0(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let n=e,a=n.function&&typeof n.function=="object"&&!Array.isArray(n.function)?n.function:null,i=typeof n.name=="string"&&n.name.trim()||typeof n.toolName=="string"&&n.toolName.trim()||typeof a?.name=="string"&&a.name.trim()||"tool",r=typeof n.id=="string"&&n.id||typeof n.callId=="string"&&n.callId||typeof n.toolCallId=="string"&&n.toolCallId||typeof n.tool_call_id=="string"&&n.tool_call_id||t,l=n.input??n.args??n.arguments??a?.arguments,o=n.output??n.result??n.content??n.error,s=n.durationMs??n.duration_ms??n.elapsedMs,u=typeof s=="number"&&Number.isFinite(s)&&s>=0?s:void 0,c=l!==void 0?hr(l):void 0,d=o!==void 0?hr(o):void 0,p=typeof n.code=="string"&&n.code.trim().length>0?n.code.replace(/\r\n/g,`
`):void 0,f=typeof n.summary=="string"&&n.summary.trim()?n.summary.trim():void 0,y=np(n.subCalls??n.sub_calls??n.ptcSubCalls??n.children,r),x=p,C=f&&!Es(f)?f:void 0;if(vn(i)==="code"){let g=Ml({name:i,summary:f,input:c,code:p});!x&&g.code&&(x=g.code),!C&&g.description&&(C=g.description)}return C||(C=v0(i,l)),{id:r,name:i,...C?{summary:C}:{},status:m0(n.status,!!(n.isError??n.is_error??n.error)),...u!==void 0?{durationMs:u}:{},...c!==void 0?{input:c}:{},...d!==void 0?{output:d}:{},...x!==void 0?{code:x}:{},...y?{subCalls:y}:{}}}function H2(e,t){(e.name==="tool"||!e.name)&&t.name&&t.name!=="tool"&&(e.name=t.name),(!e.summary||Es(e.summary))&&t.summary&&!Es(t.summary)&&(e.summary=t.summary),!e.input&&t.input&&(e.input=t.input),!e.output&&t.output&&(e.output=t.output),!e.code&&t.code&&(e.code=t.code),e.durationMs===void 0&&t.durationMs!==void 0&&(e.durationMs=t.durationMs),t.status==="error"?e.status="error":e.status!=="error"&&t.status==="done"&&(e.status="done");let n=ap(e.subCalls,t.subCalls);if(n&&n.length>0&&(e.subCalls=n),vn(e.name)==="code"){let a=Ml(e);!e.code&&a.code&&(e.code=a.code),(!e.summary||Es(e.summary))&&a.description&&(e.summary=a.description)}}function U2(e){if(!Array.isArray(e)||e.length===0)return[];let t=[];return e.forEach((n,a)=>{if(!n||typeof n!="object"||Array.isArray(n))return;let i=n,r=typeof i.content=="string"?i.content.trim():"",l=typeof i.label=="string"&&i.label.trim()?i.label.trim():"";if(!r&&!l)return;let o=Array.isArray(i.tags)?i.tags.filter(s=>typeof s=="string"&&s.trim().length>0):void 0;t.push({id:typeof i.id=="string"&&i.id||`ctx-rec-${a}`,label:l||(o?.[0]??"context"),...o&&o.length>0?{tags:o}:{},content:r})}),t}function ci(e,t){if(t.length===0)return e;let n=new Set(e.map(i=>`${i.label}::${i.content}`)),a=[...e];for(let i of t){let r=`${i.label}::${i.content}`;n.has(r)||(n.add(r),a.push(i))}return a}function F2(e){if(!Array.isArray(e)||e.length===0)return;let t=[];for(let n of e){if(!n||typeof n!="object"||Array.isArray(n))continue;let a=n,i=a.kind;(i==="svg"||i==="html"||i==="diagram"||i==="chart"||i==="dsh-ui")&&typeof a.content=="string"&&t.push({kind:i,content:a.content,...typeof a.title=="string"?{title:a.title}:{},...typeof a.caption=="string"?{caption:a.caption}:{},...typeof a.aspectRatio=="string"?{aspectRatio:a.aspectRatio}:{},...typeof a.height=="number"?{height:a.height}:{},...typeof a.rawLanguage=="string"?{rawLanguage:a.rawLanguage}:{},...typeof a.closed=="boolean"?{closed:a.closed}:{}})}return t.length>0?t:void 0}function b0(e){let t=[],n=new Map,a=[];return e.forEach((i,r)=>{if(!i||typeof i!="object")return;let l=typeof i.role=="string"?i.role.toLowerCase().trim():"",o=!!(i.isMeta??i.is_meta??i.meta);if(l==="tool"||l==="tool_result"){let S=typeof i.toolCallId=="string"&&i.toolCallId||typeof i.tool_call_id=="string"&&i.tool_call_id||typeof i.tool_use_id=="string"&&i.tool_use_id||typeof i.callId=="string"&&i.callId||"",M=S?n.get(S):void 0;if(M){let _=hr(i.output??i.content??i.result??i.text);_&&(M.output=_),i.isError||i.is_error||i.error?M.status="error":M.status==="running"&&(M.status="done");let se=i.durationMs??i.duration_ms;typeof se=="number"&&Number.isFinite(se)&&se>=0&&(M.durationMs=se);let D=np(i.subCalls??i.sub_calls??i.ptcSubCalls,M.id);D&&(M.subCalls=ap(M.subCalls,D))}return}if(l!=="user"&&l!=="assistant"&&l!=="system")return;let s=[],u=[],c=new Set,d=[],p=new Map,f=S=>{let M=S.trim();!M||c.has(M)||(c.add(M),u.push(M))},y=S=>{let M=p.get(S.id);M?H2(M,S):(d.push(S),p.set(S.id,S),n.set(S.id,S))},x=i.reasoningDurationMs??i.reasoning_duration_ms,C=typeof x=="number"&&Number.isFinite(x)&&x>=0?x:void 0,g=typeof i.text=="string"?i.text:"",h=g.trim().length>0;h&&s.push(g),typeof i.content=="string"?!h&&i.content.length>0&&s.push(i.content):Array.isArray(i.content)&&i.content.forEach((S,M)=>{if(typeof S=="string"){!h&&S.length>0&&s.push(S);return}if(!S||typeof S!="object")return;let _=S,se=typeof _.type=="string"?_.type.toLowerCase():"";if(se==="text"||se==="output_text"||se==="input_text")!h&&typeof _.text=="string"&&_.text.length>0&&s.push(_.text);else if(se==="thinking"||se==="reasoning"){let D=typeof _.thinking=="string"&&_.thinking||typeof _.reasoning=="string"&&_.reasoning||typeof _.text=="string"&&_.text||"";D&&f(D);let L=_.durationMs??_.duration_ms;C===void 0&&typeof L=="number"&&Number.isFinite(L)&&L>=0&&(C=L)}else if(se==="tool_use"||se==="tool-call"||se==="tool_call"){let D=r0(_,`tool-${r}-${M}`);D&&y(D)}else if(se==="tool_result"||se==="tool-result"){let D=typeof _.tool_use_id=="string"&&_.tool_use_id||typeof _.toolCallId=="string"&&_.toolCallId||typeof _.tool_call_id=="string"&&_.tool_call_id||"",L=D?n.get(D):void 0;if(L){let W=hr(_.output??_.content??_.result);W&&(L.output=W),_.is_error||_.isError?L.status="error":L.status==="running"&&(L.status="done");let ee=_.durationMs??_.duration_ms;typeof ee=="number"&&Number.isFinite(ee)&&ee>=0&&(L.durationMs=ee);let ge=np(_.subCalls??_.sub_calls??_.ptcSubCalls,L.id);ge&&(L.subCalls=ap(L.subCalls,ge))}}});let m=typeof i.reasoning=="string"&&i.reasoning||typeof i.thinking=="string"&&i.thinking||typeof i.reasoning_content=="string"&&i.reasoning_content||typeof i.reasoningContent=="string"&&i.reasoningContent||"";if(m.trim()){let S=u.join(`

`).trim();m.trim()!==S&&f(m)}let b=i.tools??i.toolCalls??i.tool_calls;Array.isArray(b)&&b.forEach((S,M)=>{let _=r0(S,`tool-${r}-t${M}`);_&&y(_)});let k=s.join(`
`),N=U2(i.contextInjections??i.context_injections),z=Ss(k),O=ci(N,z),q=ui(k,{unwrapUserWrapper:l==="user"}),F=u.join(`

`).trim()||void 0,X=i.timeline??i.todoTimeline,H=F2(i.visuals),ie=typeof i.error=="string"&&i.error.trim()?i.error.trim():void 0,B=!!i.streaming,G=i.turnDurationMs??i.turn_duration_ms,J=typeof G=="number"&&Number.isFinite(G)&&G>=0?G:void 0,oe=i.durationMs??i.duration_ms??i.elapsedMs,re=typeof oe=="number"&&Number.isFinite(oe)&&oe>=0?oe:void 0;if(l==="user"||l==="system"){if(O.length>0&&(a=ci(a,O)),o||!q)return}else{let S=ci(a,O);if(a=[],!q&&!F&&d.length===0&&S.length===0&&!X&&(!H||H.length===0)&&!ie&&!B)return;let M=i.createdAt??i.created_at??i.timestamp,_=typeof M=="string"||typeof M=="number"?M:void 0,se=typeof i.id=="string"&&i.id||typeof i.messageId=="string"&&i.messageId||`msg-${r}`;t.push({id:se,role:"assistant",text:q,..._!==void 0?{createdAt:_}:{},...B?{streaming:!0}:{},...d.length>0?{tools:d}:{},...S.length>0?{contextInjections:S}:{},...re!==void 0?{durationMs:re}:{},...J!==void 0?{turnDurationMs:J}:{},...C!==void 0?{reasoningDurationMs:C}:{},...X!=null?{timeline:X}:{},...H?{visuals:H}:{},...ie?{error:ie}:{},...F?{reasoning:F}:{},...o?{isMeta:!0}:{}});return}let I=i.createdAt??i.created_at??i.timestamp,te=typeof I=="string"||typeof I=="number"?I:void 0,ce=typeof i.id=="string"&&i.id||typeof i.messageId=="string"&&i.messageId||`msg-${r}`;t.push({id:ce,role:l,text:q,...te!==void 0?{createdAt:te}:{},...o?{isMeta:!0}:{}})}),t}function j2(e){let t=[],n=[],a=[],i=()=>{if(n.length===0)return;let r=n;n=[];let l=r.map(B=>ui(B.text,{unwrapUserWrapper:!1})),o=r.some(B=>!!B.streaming),s=-1;for(let B=l.length-1;B>=0;B-=1)if(l[B].length>0){s=B;break}let u=s>=0&&r.slice(s+1).some(B=>!!(B.tools&&B.tools.length>0)),c=o&&u?-1:s,d=[],p,f,y,x,C,g,h=0,m=0,b=0,k=!1,N=new Set,z=[],O=new Set,q=(B,G,J)=>{let oe=`${B.label}::${B.content}`;O.has(oe)||(O.add(oe),d.push({id:`${G}:ctx:${B.id||J}`,kind:"context",item:B}))};a.length>0&&(a.forEach((B,G)=>{q(B,r[0].id,G)}),a=[]);let F=B=>{if(B)for(let G of B){let J=`${G.kind}::${G.title??""}::${G.content}`;N.has(J)||(N.add(J),z.push(G))}};r.forEach((B,G)=>{if(B.createdAt!==void 0){y=B.createdAt;let I=typeof B.createdAt=="number"?B.createdAt:Date.parse(B.createdAt);Number.isFinite(I)&&((C===void 0||I<C)&&(C=I),(g===void 0||I>g)&&(g=I))}B.timeline!==void 0&&B.timeline!==null&&(p=B.timeline),B.error&&(f=B.error),typeof B.turnDurationMs=="number"&&Number.isFinite(B.turnDurationMs)&&B.turnDurationMs>=0&&(x=x===void 0?B.turnDurationMs:Math.max(x,B.turnDurationMs)),typeof B.durationMs=="number"&&Number.isFinite(B.durationMs)&&B.durationMs>=0&&(h+=B.durationMs,m+=1),B.contextInjections&&B.contextInjections.length>0&&B.contextInjections.forEach((I,te)=>{q(I,B.id,te)});let J=Ss(B.text);J.length>0&&J.forEach((I,te)=>{q(I,`${B.id}:inline`,te)});let oe=B.reasoning?ui(B.reasoning,{unwrapUserWrapper:!1}):"";if(oe){let I=!!(B.tools&&B.tools.length>0);d.push({id:`${B.id}:reasoning`,kind:"reasoning",text:oe,streaming:!!(B.streaming&&!l[G]&&!I),...typeof B.reasoningDurationMs=="number"&&Number.isFinite(B.reasoningDurationMs)&&B.reasoningDurationMs>=0?{durationMs:B.reasoningDurationMs}:{}})}let re=l[G];re&&G!==c&&d.push({id:`${B.id}:thought`,kind:"thought",text:re,createdAt:B.createdAt}),B.tools&&B.tools.length>0&&B.tools.forEach((I,te)=>{typeof I.durationMs=="number"&&Number.isFinite(I.durationMs)&&I.durationMs>=0&&(b+=I.durationMs,k=!0),d.push({id:`${B.id}:tool:${I.id||te}`,kind:"tool",trace:I})}),G===c&&F(B.visuals)}),r.forEach((B,G)=>{G!==c&&F(B.visuals)});let X=c>=0?l[c]:"",H=C!==void 0&&g!==void 0&&g>C?g-C:void 0,ie=x!==void 0?x:H!==void 0?H:m>0?h:k?b:void 0;!X&&d.length===0&&p===void 0&&z.length===0&&!f&&!o||t.push({kind:"assistant-turn",id:r[0].id,streaming:o,...f?{error:f}:{},...y!==void 0?{createdAt:y}:{},...ie!==void 0?{durationMs:ie}:{},workSteps:d,...p!==void 0?{timeline:p}:{},finalText:X,finalVisuals:z,messages:r})};for(let r of e)if(r.role==="user"){let l=ci(r.contextInjections?[...r.contextInjections]:[],Ss(r.text));l.length>0&&(a=ci(a,l));let o=ui(r.text,{unwrapUserWrapper:!0});if(r.isMeta||!o)continue;i(),t.push({kind:"user",id:r.id,message:r,text:o})}else if(r.role==="system"){let l=ci(r.contextInjections?[...r.contextInjections]:[],Ss(r.text));l.length>0&&(a=ci(a,l));let o=ui(r.text,{unwrapUserWrapper:!1});if(r.isMeta||!o)continue;i(),t.push({kind:"system",id:r.id,message:r,text:o})}else n.push(r);return i(),t}function V2(e){return e.status==="running"?!0:!!e.subCalls?.some(t=>t.status==="running")}function q2(e,t,n){let a=vn(e.name);if(a==="code"){let r=Ml(e),l=e.subCalls?[...e.subCalls].reverse().find(s=>s.status==="running"):void 0;if(l){let s=vn(l.name),u=r.description||Oa(l.name,l.summary??l.input);return{label:Ra(s,u,!1,t,n),activityKind:s}}let o=r.description||Oa(e.name,e.summary??e.input);return{label:Ra("code",o,!1,t,n),activityKind:"code"}}let i=Oa(e.name,e.summary??e.input);return{label:Ra(a,i,!1,t,n),activityKind:a}}function x0(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),a=t%60;return`${String(n).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function y0(e,t,n){if(!e)return{label:Ra("thinking",void 0,!1,t,n),activityKind:"thinking",showSubagentPill:!1};let a=Math.max(0,Number(e.activeSubagents)||0),i=e.detail?.trim()||void 0;if(e.phase==="tool"&&e.toolName){let r=vn(e.toolName),l=Oa(e.toolName,i)??i;return{label:Ra(r,l,!1,t,n),activityKind:r,showSubagentPill:r!=="subagents"&&a>0}}if(e.phase==="subagent"||a>0){let r=i||(a>0?n==="en"?`${a} active`:`${a} \u4E2A\u5E76\u884C`:void 0);return{label:Ra("subagents",r,!1,t,n),activityKind:"subagents",showSubagentPill:!1}}return{label:Ra("thinking",void 0,!1,t,n),activityKind:"thinking",showSubagentPill:!1}}function dr(e){return e>=1e3?`${(e/1e3).toFixed(1)}s`:`${Math.round(e)}ms`}function Ns({activity:e,size:t=14}){switch(e){case"context":return(0,v.jsx)(d0,{size:t});case"thinking":return(0,v.jsx)(p0,{size:t});case"read":case"readImage":case"webFetch":return(0,v.jsx)(s0,{size:t});case"search":return(0,v.jsx)(c0,{size:t});case"write":case"edit":return(0,v.jsx)(f0,{size:t});case"commands":return(0,v.jsx)(e2,{size:t});case"code":return(0,v.jsx)(t2,{size:t});case"webSearch":return(0,v.jsx)(n2,{size:t});case"subagents":return(0,v.jsx)(a2,{size:t});case"plan":return(0,v.jsx)(i2,{size:t});case"questions":return(0,v.jsx)(h0,{size:t});default:return(0,v.jsx)(u0,{size:t})}}function w0(e){let t=e.trim();if(t.startsWith("{")&&t.endsWith("}")||t.startsWith("[")&&t.endsWith("]"))try{return JSON.stringify(JSON.parse(t),null,2)}catch{return e}return e}function G2({code:e,locale:t}){let[n,a]=(0,ye.useState)(!1),i=t==="en";return(0,v.jsxs)("div",{className:"dui-md-codewrap dui-l4-code",children:[(0,v.jsxs)("div",{className:"dui-md-codebar",children:[(0,v.jsx)("span",{className:"dui-md-codelang dui-mono",children:"TypeScript"}),(0,v.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":i?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{let l=typeof navigator<"u"?navigator.clipboard:void 0;l&&typeof l.writeText=="function"&&l.writeText(e).then(()=>{a(!0),setTimeout(()=>a(!1),1600)})},children:[n?(0,v.jsx)(gr,{size:12}):(0,v.jsx)(lp,{size:12}),(0,v.jsx)("span",{children:n?i?"Copied":"\u5DF2\u590D\u5236":i?"Copy":"\u590D\u5236"})]})]}),(0,v.jsx)("pre",{className:"dui-md-pre dui-l4-code-pre",children:(0,v.jsx)("code",{children:e})})]})}function Y2({subCall:e,locale:t}){let[n,a]=(0,ye.useState)(e.status==="error"),i=t==="en",r=vn(e.name),l=$d(e.name,t),o=Oa(e.name,e.summary??e.input)??"",s=!!(e.input||e.output),u=e.status==="running";return(0,v.jsxs)("div",{className:"dui-l4-subcall","data-status":e.status||"done","data-open":n?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l4-subcall-row",disabled:!s,"aria-expanded":s?n:void 0,onClick:()=>s&&a(c=>!c),children:[(0,v.jsxs)("span",{className:"dui-l4-subcall-icon","data-expandable":s?"true":void 0,"aria-hidden":"true",children:[(0,v.jsx)("span",{className:"dui-l4-subcall-icon-default",children:(0,v.jsx)(Ns,{activity:r,size:13})}),s&&(0,v.jsx)("span",{className:"dui-l4-subcall-icon-chevron",children:n?(0,v.jsx)(Tl,{size:12}):(0,v.jsx)(fr,{size:12})})]}),(0,v.jsx)("span",{className:"dui-l4-subcall-copy",children:u?(0,v.jsx)(Al,{active:!0,className:"dui-l3-shimmer",children:o?`${l} \xB7 ${o}`:l}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l4-subcall-primary",children:l}),o&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,v.jsx)("span",{className:"dui-l4-subcall-detail",title:o,children:o})]})]})}),(e.status==="error"||e.durationMs!==void 0)&&(0,v.jsxs)("span",{className:"dui-l3-meta dui-num",children:[e.status==="error"&&(0,v.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":i?"Error":"\u5931\u8D25"}),e.durationMs!==void 0&&(0,v.jsx)("span",{className:"dui-l3-dur",children:dr(e.durationMs)})]})]}),s&&(0,v.jsx)("div",{className:"dui-collapse","data-open":n?"true":void 0,children:(0,v.jsx)("div",{className:"dui-collapse-body",children:(0,v.jsxs)("div",{className:"dui-l4-subcall-body",children:[e.input&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:i?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:w0(e.input)})})]}),e.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:i?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.output})})]})]})})})]})}function P2({step:e,locale:t,renderMath:n,renderVisualBlock:a,onCitationClick:i}){let r=e.kind==="tool"&&e.trace.status==="error",[l,o]=(0,ye.useState)(r),s=t==="en",u,c="",d="",p=!1,f,y,x=!1,C=e.kind==="tool"&&vn(e.trace.name)==="code",g=C?Ml(e.trace):null,h=e.kind==="tool"&&e.trace.subCalls?e.trace.subCalls:[],m=h.some(k=>k.status==="running");if(e.kind==="context")u=(0,v.jsx)(d0,{size:14}),c=s?"Context injection":"\u4E0A\u4E0B\u6587\u6CE8\u5165",d=e.item.label,x=!!(e.item.content||e.item.tags&&e.item.tags.length>0);else if(e.kind==="reasoning"){let k=!!e.streaming;u=(0,v.jsx)(p0,{size:14,className:k?"dui-thinking-pulse":void 0}),c=k?s?"Thinking":"\u601D\u8003\u4E2D":s?"Thinking":"\u601D\u8003",p=k,y=e.durationMs,x=e.text.trim().length>0}else if(e.kind==="thought"){u=(0,v.jsx)(h0,{size:14}),c=s?"Intermediate analysis":"\u4E2D\u95F4\u5206\u6790";let k=e.text.replace(/\s+/g," ").trim();d=k.length>56?`${k.slice(0,55)}\u2026`:k,x=e.text.trim().length>0}else if(C&&g)u=(0,v.jsx)(Ns,{activity:"code",size:14}),c=$d(e.trace.name,t),d=g.description||Oa(e.trace.name,e.trace.summary??e.trace.input)||"",p=e.trace.status==="running"||m,f=e.trace.status||"done",y=e.trace.durationMs,x=!!(g.code||e.trace.input||e.trace.output||h.length>0);else{let k=vn(e.trace.name);u=(0,v.jsx)(Ns,{activity:k,size:14}),c=$d(e.trace.name,t),d=Oa(e.trace.name,e.trace.summary??e.trace.input)??"",p=e.trace.status==="running",f=e.trace.status||"done",y=e.trace.durationMs,x=!!(e.trace.input||e.trace.output)}let b=h.length===1?h[0].name:h.length>1?s?`${h.length} calls`:`${h.length} \u6B21\u8C03\u7528`:"";return(0,v.jsxs)("div",{className:"dui-l3-step","data-kind":e.kind,"data-ptc":C?"true":void 0,"data-status":f,"data-open":l?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l3-row",disabled:!x,"aria-expanded":x?l:void 0,onClick:()=>x&&o(k=>!k),children:[(0,v.jsxs)("span",{className:"dui-l3-icon-slot","data-expandable":x?"true":void 0,"aria-hidden":"true",children:[(0,v.jsx)("span",{className:"dui-l3-icon-default",children:u}),x&&(0,v.jsx)("span",{className:"dui-l3-icon-chevron",children:l?(0,v.jsx)(Tl,{size:13}):(0,v.jsx)(fr,{size:13})})]}),(0,v.jsx)("span",{className:"dui-l3-copy",children:p?(0,v.jsx)(Al,{active:!0,className:"dui-l3-shimmer",children:d?`${c} \xB7 ${d}`:c}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-primary",children:c}),d&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,v.jsx)("span",{className:"dui-l3-detail",title:d,children:d})]})]})}),(b||f==="error"||y!==void 0)&&(0,v.jsxs)("span",{className:"dui-l3-meta dui-num",children:[b&&(0,v.jsx)("span",{className:"dui-pill dui-l3-subcalls-pill","data-running":m?"true":void 0,children:m?(0,v.jsx)(Al,{active:!0,children:b}):b}),f==="error"&&(0,v.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":s?"Error":"\u5931\u8D25"}),y!==void 0&&(0,v.jsx)("span",{className:"dui-l3-dur",children:dr(y)})]})]}),x&&(0,v.jsx)("div",{className:"dui-collapse","data-open":l?"true":void 0,children:(0,v.jsx)("div",{className:"dui-collapse-body",children:(0,v.jsxs)("div",{className:"dui-l4-well","data-kind":e.kind,"data-ptc":C?"true":void 0,children:[e.kind==="context"&&(0,v.jsxs)(v.Fragment,{children:[e.item.tags&&e.item.tags.length>0&&(0,v.jsx)("div",{className:"dui-l4-tags",children:e.item.tags.map(k=>(0,v.jsxs)("span",{className:"dui-l4-tag",children:[(0,v.jsx)("span",{className:"dui-l4-tag-name",children:k}),(0,v.jsx)("span",{className:"dui-l4-tag-status",children:s?"loaded":"\u5DF2\u8F7D\u5165"})]},k))}),e.item.content&&(0,v.jsx)("pre",{className:"dui-l4-pre",children:e.item.content})]}),e.kind==="reasoning"&&(0,v.jsx)("div",{className:"dui-l4-reasoning-prose",children:(0,v.jsx)(di,{text:e.text,locale:t,streaming:!!e.streaming,renderMath:n,renderVisualBlock:a,onCitationClick:i})}),e.kind==="thought"&&(0,v.jsx)(di,{text:e.text,locale:t,renderMath:n,renderVisualBlock:a,onCitationClick:i}),e.kind==="tool"&&C&&g&&(0,v.jsxs)("div",{className:"dui-l4-ptc",children:[typeof e.trace.durationMs=="number"&&(0,v.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,v.jsx)("span",{className:"dui-pill",children:s?`Duration ${dr(e.trace.durationMs)}`:`\u8017\u65F6 ${dr(e.trace.durationMs)}`})}),g.code?(0,v.jsx)(G2,{code:g.code,locale:t}):e.trace.input?(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.input})})]}):null,h.length>0&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?`Sub-calls (${h.length})`:`\u5DE5\u5177\u8C03\u7528 (${h.length})`}),(0,v.jsx)("div",{className:"dui-l4-subcalls",children:h.map(k=>(0,v.jsx)(Y2,{subCall:k,locale:t},k.id))})]}),e.trace.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.output})})]})]}),e.kind==="tool"&&!C&&(0,v.jsxs)("div",{className:"dui-l4-tool",children:[typeof e.trace.durationMs=="number"&&(0,v.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,v.jsx)("span",{className:"dui-pill",children:s?`Duration ${dr(e.trace.durationMs)}`:`\u8017\u65F6 ${dr(e.trace.durationMs)}`})}),e.trace.input&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:w0(e.trace.input)})})]}),e.trace.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.output})})]})]})]})})})]})}function ip({steps:e,live:t,desiredLiveTitle:n,liveActivityKind:a="thinking",subagentCount:i=0,elapsedSec:r=0,recentAction:l,defaultOpen:o,locale:s,renderMath:u,renderVisualBlock:c,onCitationClick:d}){let[p,f]=(0,ye.useState)(o);(0,ye.useEffect)(()=>{o&&f(!0)},[o]);let y=(0,ye.useMemo)(()=>e.filter(b=>b.kind==="tool").map(b=>b.trace),[e]),x=(0,ye.useMemo)(()=>l0(y,s),[y,s]),C=(0,ye.useMemo)(()=>Ra("thinking",void 0,!1,y,s),[y,s]),g=Yy(n||C,t,500),h=e.length>0,m=h&&p;return(0,v.jsxs)("div",{className:"dui-l2-group","data-live":t?"true":void 0,"data-open":m?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l2-toggle",disabled:!h,"aria-expanded":h?m:void 0,onClick:()=>h&&f(b=>!b),children:[(0,v.jsx)("span",{className:"dui-l2-icon-slot","data-live-swap":t&&h?"true":void 0,"aria-hidden":"true",children:t?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l2-icon-live",children:(0,v.jsx)(Ns,{activity:a,size:14})}),h&&(0,v.jsx)("span",{className:"dui-l2-icon-hover",children:m?(0,v.jsx)(Tl,{size:13}):(0,v.jsx)(fr,{size:13})})]}):(0,v.jsx)("span",{className:"dui-l2-chevron",children:m?(0,v.jsx)(Tl,{size:13}):(0,v.jsx)(fr,{size:13})})}),(0,v.jsx)("span",{className:"dui-l2-title-wrap",children:t?(0,v.jsx)(Al,{active:!0,className:"dui-l2-shimmer",children:g}):(0,v.jsx)("span",{className:"dui-l2-label",children:x})}),t&&i>0&&(0,v.jsx)("span",{className:"dui-pill dui-num","data-tone":"accent",children:s==="en"?`${i} subagents`:`${i} \u4E2A\u5B50\u4EE3\u7406`}),t&&r>0&&(0,v.jsx)("span",{className:"dui-l2-timer dui-num",children:x0(r)})]}),t&&l&&e.length===0&&(0,v.jsx)("div",{className:"dui-l2-recent",title:l,children:s==="en"?`Recent: ${l}`:`\u6700\u8FD1\u6B65\u9AA4\uFF1A${l}`}),m&&(0,v.jsx)("div",{className:"dui-l3-list",children:e.map(b=>(0,v.jsx)(P2,{step:b,locale:s,renderMath:u,renderVisualBlock:c,onCitationClick:d},b.id))})]})}function Kd({liveActivity:e,elapsedSec:t,locale:n}){let a=y0(e,[],n),i=Math.max(0,Number(e?.activeSubagents)||0),r=e?.recentActions&&e.recentActions.length>0?e.recentActions[e.recentActions.length-1]:void 0;return(0,v.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,v.jsx)(ip,{steps:[],live:!0,desiredLiveTitle:a.label,liveActivityKind:a.activityKind,subagentCount:a.showSubagentPill?i:0,elapsedSec:t,recentAction:r,defaultOpen:!1,locale:n})})}function Q2({turn:e,locale:t,foldCompletedTurns:n,collapsedReplyMode:a,timelineAutoCollapse:i,liveActivity:r,elapsedSec:l,renderMath:o,renderVisualBlock:s,onCitationClick:u}){let[c,d]=(0,ye.useState)(()=>e.streaming||!n);(0,ye.useEffect)(()=>{e.streaming?d(!0):d(!n)},[n,e.streaming]);let p=e.workSteps.length>0,f=(0,ye.useMemo)(()=>{if(!e.streaming)return null;let g=[],h=null;for(let b of e.workSteps)b.kind==="tool"&&(V2(b.trace)?h=b.trace:g.push(b.trace));if(h){let b=q2(h,g,t);return{label:b.label,activityKind:b.activityKind,showSubagentPill:!1}}let m=[];for(let b of g){if(b.subCalls&&b.subCalls.length>0)for(let k of b.subCalls)m.push(k.name);m.push(b.name)}return y0(r,m,t)},[e.streaming,e.workSteps,r,t]),y=(0,ye.useMemo)(()=>Vy({durationMs:e.durationMs,error:e.error,locale:t}),[e.durationMs,e.error,t]),x=Math.max(0,Number(r?.activeSubagents)||0),C=!c&&!e.streaming&&a==="all"?e.workSteps.filter(g=>g.kind==="thought"):[];return(0,v.jsxs)("div",{className:"dui-ai-turn","data-streaming":e.streaming?"true":void 0,children:[e.streaming?(0,v.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,v.jsx)(ip,{steps:e.workSteps,live:!0,desiredLiveTitle:f?.label,liveActivityKind:f?.activityKind??"thinking",subagentCount:f?.showSubagentPill?x:0,elapsedSec:l,defaultOpen:!n,locale:t,renderMath:o,renderVisualBlock:s,onCitationClick:u})}):p?(0,v.jsxs)("div",{className:"dui-l1-turn-process","data-open":c?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l1-toggle","aria-expanded":c,onClick:()=>d(g=>!g),children:[(0,v.jsx)("span",{className:"dui-l1-label dui-num",children:y}),(0,v.jsx)("span",{className:"dui-l1-chevron","aria-hidden":"true",children:c?(0,v.jsx)(Tl,{size:13}):(0,v.jsx)(fr,{size:13})})]}),c&&(0,v.jsx)("div",{className:"dui-l1-body",children:(0,v.jsx)(ip,{steps:e.workSteps,live:!1,defaultOpen:!0,locale:t,renderMath:o,renderVisualBlock:s,onCitationClick:u})})]}):null,C.map(g=>(0,v.jsx)("div",{className:"dui-step-thought-inline",children:(0,v.jsx)(di,{text:g.text,locale:t,renderMath:o,renderVisualBlock:s,onCitationClick:u})},g.id)),e.timeline!==void 0&&e.timeline!==null&&(0,v.jsx)(As,{timeline:e.timeline,running:e.streaming,locale:t,collapsible:!0,autoCollapseOnComplete:i,defaultCollapsed:i&&!e.streaming,suppressEmptyWorkingPill:!0}),e.finalText.trim().length>0&&(0,v.jsx)("div",{className:"dui-turn-final",children:(0,v.jsx)(di,{text:e.finalText,locale:t,streaming:e.streaming,renderMath:o,renderVisualBlock:s,onCitationClick:u})}),e.finalVisuals.length>0&&(0,v.jsx)("div",{className:"dui-turn-visuals",children:e.finalVisuals.map((g,h)=>s?(0,v.jsx)("div",{className:"dui-md-visual",children:s(g,h)},h):(0,v.jsx)(di,{text:`\`\`\`${g.kind==="dsh-ui"?"dsh-ui":`visual-${g.kind}`}
${g.content}
\`\`\``,locale:t,streaming:e.streaming},h))}),e.error&&(0,v.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:e.error})]})}var I2=36,X2=148;function k0({mode:e,locale:t="zh",compactMode:n=!1,className:a,stepDisplayMode:i="concise",foldCompletedTurns:r,collapsedReplyMode:l="final-only",timelineAutoCollapse:o=!0,showHeader:s,threadTitle:u,scopeLabel:c,sessions:d,activeSessionId:p,onSelectSession:f,onNewSession:y,onDeleteSession:x,onRenameSession:C,onTogglePinSession:g,historyScopeFilters:h,activeHistoryScopeFilter:m,onHistoryScopeFilterChange:b,headerActions:k,messages:N,emptyTitle:z,emptyDescription:O,emptyState:q,quickPrompts:F,renderMath:X,renderVisualBlock:H,onCitationClick:ie,appName:B,initialPrompt:G,lastAssistantText:J,fallbackNarrative:oe,liveActivity:re,timeline:I,customTimelineNode:te,approvalNode:ce,askNode:S,isCompleted:M=!1,launching:_=!1,onLaunchBuiltApp:se,onOpenAppDetail:D,completionTitle:L,completionDescription:W,isRunning:ee=!1,elapsedSec:ge=0,lastError:j=null,notice:ne=null,contextChips:K,onRemoveContextChip:et,showComposer:U=!0,inputValue:w,defaultInputValue:R="",onInputChange:Y,onSend:$,onStop:Ce,sending:Pe=!1,stopping:jt=!1,placeholder:br,showVoice:pi=!0,voiceProps:Bs,composerLeading:Te,composerTrailing:He}){let kt=e??(Array.isArray(N)?"chat":"build"),yn=r!==void 0?r:i!=="detailed",[Oe,La]=(0,ye.useState)(R),cn=w!==void 0,wn=cn?w:Oe,[Ha,Rs]=(0,ye.useState)(!1),[Os,_s]=(0,ye.useState)(!1),Ls=(0,ye.useRef)(null),Bl=(0,ye.useRef)(null),Hs=(0,ye.useRef)(null),bp=(0,ye.useRef)(!1),xp=(0,ye.useCallback)(V=>{cn||La(V),Y?.(V)},[cn,Y]),Us=(0,ye.useCallback)((V=!1)=>{let tt=Bl.current;tt&&(V&&typeof tt.scrollTo=="function"?tt.scrollTo({top:tt.scrollHeight,behavior:"smooth"}):tt.scrollTop=tt.scrollHeight,_s(!1))},[]);(0,ye.useEffect)(()=>{let V=Ls.current;if(!V)return;V.style.height="auto";let tt=Math.min(X2,Math.max(I2,V.scrollHeight));V.style.height=`${tt}px`},[wn]),(0,ye.useEffect)(()=>{let V=!!S;V&&!bp.current&&window.requestAnimationFrame(()=>Us(!1)),bp.current=V},[S,Us]);let xr=Array.isArray(N)&&N.length>0,yr=(0,ye.useMemo)(()=>xr?j2(N):[],[xr,N]),Q0=(0,ye.useMemo)(()=>{if(xr&&N){let V=N[N.length-1];return`${N.length}:${V?.id??""}:${V?.text.length??0}:${V?.tools?.length??0}:${ee}:${M}`}return`${(J??"").length}:${ee}:${M}`},[xr,N,J,ee,M]);(0,ye.useEffect)(()=>{Os||window.requestAnimationFrame(()=>{let V=Bl.current;V&&(V.scrollTop=V.scrollHeight)})},[Q0,Os]),(0,ye.useEffect)(()=>{if(!Ha)return;let V=tt=>{Hs.current&&!Hs.current.contains(tt.target)&&Rs(!1)};return document.addEventListener("mousedown",V),()=>{document.removeEventListener("mousedown",V)}},[Ha]);let I0=()=>{let V=Bl.current;if(!V)return;let tt=V.scrollHeight-V.scrollTop-V.clientHeight;_s(tt>72)},X0=s!==void 0?s:!!(u||c||d&&d.length>0||y||f||k),Z0=(0,ye.useMemo)(()=>d?.find(V=>V.id===p||V.active),[d,p]),K0=kt==="build"?B||(t==="en"?"Build session":"\u6784\u5EFA\u4F1A\u8BDD"):t==="en"?"New conversation":"\u65B0\u5BF9\u8BDD",yp=Cs(u||Z0?.title||"",K0),Fs=ee&&!S&&!ce,wp=ui(J??"",{unwrapUserWrapper:!1}),kp=G?ui(G,{unwrapUserWrapper:!0}):"",wr=!Pe&&wn.trim().length>0&&!!$,Sp=V=>{if(V?.preventDefault(),!wr||!$)return;let tt=wn.trim();cn||La(""),_s(!1),$(tt)},J0=V=>{let tt=V.trim();if(!tt)return;let kr=wn.trim();xp(kr?`${kr} ${tt}`:tt),Ls.current?.focus()},js=yr.length>0?yr[yr.length-1]:null,$0=js!==null&&js.kind==="assistant-turn"&&js.streaming,Cp=()=>!M||!se?null:(0,v.jsx)("div",{className:"dui-tray",children:(0,v.jsxs)("div",{className:"dui-tray-inner dui-completion-inner",children:[(0,v.jsxs)("div",{className:"dui-completion-left",children:[(0,v.jsx)("span",{className:"dui-completion-icon","aria-hidden":"true",children:(0,v.jsx)(gr,{size:15})}),(0,v.jsxs)("div",{className:"dui-completion-copy",children:[(0,v.jsx)("h2",{className:"dui-completion-title",children:L||B||(t==="en"?"Ready to launch":"\u6784\u5EFA\u5B8C\u6210")}),(0,v.jsx)("p",{className:"dui-completion-desc",children:W||(t==="en"?"Your app is built and ready to open.":"\u5E94\u7528\u5DF2\u5B8C\u6210\u6784\u5EFA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002")})]})]}),(0,v.jsxs)("div",{className:"dui-completion-actions",children:[(0,v.jsxs)("button",{type:"button",className:"dui-btn dui-btn-primary",disabled:_,onClick:se,children:[(0,v.jsx)(Ky,{size:11}),(0,v.jsx)("span",{children:_?t==="en"?"Opening\u2026":"\u6B63\u5728\u6253\u5F00\u2026":t==="en"?"Open app":"\u7ACB\u5373\u6253\u5F00"})]}),D&&(0,v.jsx)("button",{type:"button",className:"dui-btn dui-btn-subtle",onClick:D,children:t==="en"?"Details":"\u67E5\u770B\u8BE6\u60C5"})]})]})}),Vs=()=>te||(I!=null?(0,v.jsx)(As,{timeline:I,running:ee,locale:t,collapsible:o,autoCollapseOnComplete:o,defaultCollapsed:o&&!ee,suppressEmptyWorkingPill:!0}):null);return(0,v.jsxs)("div",{className:["dui-root","dui-agent-view",n?"dui-agent-view-compact":"",a||""].filter(Boolean).join(" "),"data-mode":kt,children:[X0&&(0,v.jsxs)("header",{className:"dui-agent-header",children:[(0,v.jsxs)("div",{className:"dui-agent-header-left",children:[(0,v.jsx)("span",{className:"dui-agent-thread-title",title:yp,children:yp}),c&&(0,v.jsx)("span",{className:"dui-pill dui-scope-pill",title:c,children:c})]}),(0,v.jsxs)("div",{className:"dui-agent-header-right",children:[k,(d!==void 0||f)&&(0,v.jsxs)("div",{ref:Hs,className:"dui-history-anchor",children:[(0,v.jsxs)("button",{type:"button",className:"dui-btn dui-btn-sm dui-btn-ghost dui-history-trigger","aria-haspopup":"dialog","aria-expanded":Ha,onClick:()=>Rs(V=>!V),children:[(0,v.jsx)(Xy,{size:13}),(0,v.jsx)("span",{children:t==="en"?"History":"\u5386\u53F2\u5BF9\u8BDD"}),d&&d.length>0&&(0,v.jsx)("span",{className:"dui-history-count dui-num",children:d.length}),(0,v.jsx)(fr,{size:11})]}),Ha&&(0,v.jsx)("div",{className:"dui-history-drawer",children:(0,v.jsx)(k2,{sessions:d??[],activeSessionId:p,locale:t,scopeFilters:h,activeScopeFilter:m,onScopeFilterChange:b,onSelectSession:f,onNewSession:y,onDeleteSession:x,onRenameSession:C,onTogglePinSession:g,onClose:()=>Rs(!1)})})]}),y&&(0,v.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-sm","aria-label":t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",title:t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",onClick:y,children:(0,v.jsx)(o0,{size:14})})]})]}),(0,v.jsxs)("div",{className:"dui-stream-stage",children:[(0,v.jsx)("div",{ref:Bl,className:"dui-stream-scroll",onScroll:I0,children:(0,v.jsxs)("div",{className:"dui-stream",children:[j&&(0,v.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:j}),ne&&(0,v.jsx)("p",{className:"dui-notice","data-kind":ne.kind,role:ne.kind==="error"?"alert":"status",children:ne.text}),xr?(0,v.jsxs)("div",{className:"dui-chat-messages",children:[yr.map((V,tt)=>{if(V.kind==="user")return(0,v.jsx)("div",{className:"dui-user-row",children:(0,v.jsx)("div",{className:"dui-user-bubble",children:V.text})},V.id);if(V.kind==="system")return(0,v.jsx)("div",{className:"dui-system-note",role:"note",children:V.text},V.id);let kr=tt===yr.length-1;return(0,v.jsx)(Q2,{turn:V,locale:t,foldCompletedTurns:yn,collapsedReplyMode:l,timelineAutoCollapse:o,liveActivity:kr?re:void 0,elapsedSec:kr?ge:void 0,renderMath:X,renderVisualBlock:H,onCitationClick:ie},V.id)}),Fs&&!$0&&(0,v.jsx)(Kd,{liveActivity:re,elapsedSec:ge,locale:t}),ce,S||(0,v.jsxs)(v.Fragment,{children:[Vs(),Cp()]})]}):kt==="build"?(0,v.jsxs)(v.Fragment,{children:[kp&&(0,v.jsx)("div",{className:"dui-user-row",children:(0,v.jsx)("div",{className:"dui-user-bubble",children:kp})}),(0,v.jsxs)("div",{className:"dui-ai-block",children:[Fs&&(0,v.jsx)(Kd,{liveActivity:re,elapsedSec:ge,locale:t}),ce,S||(0,v.jsxs)(v.Fragment,{children:[Vs(),wp?(0,v.jsx)("div",{className:"dui-latest-text",role:"region","aria-label":t==="en"?"Latest reply":"\u6700\u65B0\u56DE\u590D",children:(0,v.jsx)(di,{text:wp,locale:t,streaming:ee,renderMath:X,renderVisualBlock:H,onCitationClick:ie})}):oe?(0,v.jsx)("p",{className:"dui-ai-prose",children:oe}):null,Cp()]})]})]}):ee?(0,v.jsxs)("div",{className:"dui-chat-messages",children:[Fs&&(0,v.jsx)(Kd,{liveActivity:re,elapsedSec:ge,locale:t}),Vs(),ce,S]}):q||(0,v.jsxs)("div",{className:"dui-chat-empty",children:[(0,v.jsx)("span",{className:"dui-chat-empty-badge","aria-hidden":"true",children:(0,v.jsx)(u0,{size:16})}),(0,v.jsx)("p",{className:"dui-chat-empty-title",children:z||(t==="en"?"Ask anything":"\u5F00\u59CB\u5BF9\u8BDD")}),O&&(0,v.jsx)("p",{className:"dui-chat-empty-desc",children:O}),F&&F.length>0&&$&&(0,v.jsx)("div",{className:"dui-quick-prompts",children:F.map(V=>(0,v.jsx)("button",{type:"button",className:"dui-quick-prompt-btn",onClick:()=>void $(V.prompt),children:V.label},V.id))})]})]})}),Os&&(0,v.jsxs)("button",{type:"button",className:"dui-scroll-bottom-btn","aria-label":t==="en"?"Scroll to bottom":"\u56DE\u5230\u5E95\u90E8",onClick:()=>Us(!0),children:[(0,v.jsx)(Qy,{size:12}),(0,v.jsx)("span",{children:t==="en"?"Latest":"\u56DE\u5230\u5E95\u90E8"})]})]}),U&&(0,v.jsx)("div",{className:"dui-composer-dock",children:(0,v.jsxs)("form",{className:"dui-composer-card","data-composer-card":"",onSubmit:Sp,children:[K&&K.length>0&&(0,v.jsx)("div",{className:"dui-context-bar",role:"list","aria-label":t==="en"?"Attached context":"\u4E0A\u4E0B\u6587\u5F15\u7528",children:K.map(V=>(0,v.jsxs)("span",{className:"dui-context-chip","data-kind":V.kind||"text",role:"listitem",title:V.preview||V.label,children:[V.imageUrl?(0,v.jsx)("img",{className:"dui-context-chip-thumb",src:V.imageUrl,alt:""}):V.kind==="image"||V.kind==="region"?(0,v.jsx)($y,{size:12,className:"dui-context-chip-icon"}):(0,v.jsx)(s0,{size:12,className:"dui-context-chip-icon"}),(0,v.jsx)("span",{className:"dui-context-chip-label",children:V.label}),V.meta&&(0,v.jsx)("span",{className:"dui-context-chip-meta dui-num",children:V.meta}),et&&(0,v.jsx)("button",{type:"button",className:"dui-context-chip-remove","aria-label":`${t==="en"?"Remove":"\u79FB\u9664"} ${V.label}`,onClick:()=>et(V.id),children:(0,v.jsx)(rp,{size:10})})]},V.id))}),(0,v.jsx)("div",{className:"dui-composer-scroll",children:(0,v.jsx)("textarea",{ref:Ls,rows:1,className:"dui-composer-textarea",value:wn,disabled:Pe,placeholder:br||(kt==="build"?t==="en"?"Add follow-up instructions\u2026":"\u8865\u5145\u8981\u6C42\u6216\u8C03\u6574\u65B9\u5411\u2026":t==="en"?"Ask a question\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),onChange:V=>xp(V.target.value),onKeyDown:V=>{V.nativeEvent.isComposing||V.key==="Enter"&&!V.shiftKey&&(V.preventDefault(),wr&&Sp())}})}),(0,v.jsxs)("div",{className:"dui-composer-row",children:[(0,v.jsx)("div",{className:"dui-composer-tools",children:Te}),(0,v.jsxs)("div",{className:"dui-composer-trailing",children:[He,pi&&(0,v.jsx)(_2,{compact:!0,locale:t,disabled:Pe,...Bs,onTranscript:J0}),ee&&wr&&Ce&&(0,v.jsx)("button",{type:"button",className:"dui-composer-stop-secondary",disabled:jt,"aria-label":t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:Ce,children:jt?(0,v.jsx)(pr,{size:12}):(0,v.jsx)(Wd,{size:11})}),ee&&!wr&&Ce?(0,v.jsx)("button",{type:"button",className:"dui-composer-send dui-composer-send-stop",disabled:jt,"aria-label":t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:Ce,children:jt?(0,v.jsx)(pr,{size:14}):(0,v.jsx)(Wd,{size:12})}):(0,v.jsx)("button",{type:"submit",className:"dui-composer-send",disabled:!wr,"aria-busy":Pe||void 0,"aria-label":t==="en"?"Send":"\u53D1\u9001",title:t==="en"?"Send (Enter)":"\u53D1\u9001 (Enter)",children:Pe?(0,v.jsx)(pr,{size:14}):(0,v.jsx)(Py,{size:16})})]})]})]})})]})}var H0=fe(ct(),1);var E0={panel:"APP \u4E2D\u5FC3",title:"APP \u4E2D\u5FC3",modeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",modeOrdinary:"\u666E\u901A\u7528\u6237",modeProfessional:"\u4E13\u4E1A\u7528\u6237",modeOrdinaryHint:"\u4E0D\u60F3\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeProfessionalHint:"\u6211\u9700\u8981\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeSwitchedOrdinary:"\u5DF2\u5207\u6362\u4E3A\u666E\u901A\u7528\u6237\u6A21\u5F0F\u3002",modeSwitchedProfessional:"\u5DF2\u5207\u6362\u4E3A\u4E13\u4E1A\u7528\u6237\u6A21\u5F0F\u3002",modeSaveError:"\u65E0\u6CD5\u4FDD\u5B58\u6A21\u5F0F\u3002\u672C\u6B21\u9009\u62E9\u53EA\u5728\u5F53\u524D\u7A97\u53E3\u6709\u6548\u3002",onboardingTitle:"\u6B22\u8FCE\u4F7F\u7528 APP \u4E2D\u5FC3",onboardingSubtitle:"\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\uFF0C\u4E4B\u540E\u968F\u65F6\u53EF\u5728\u8BBE\u7F6E\u4E2D\u5FC3\u8C03\u6574\u3002",onboardingUpdateBadge:"\u65B0\u7248\u5F15\u5BFC",onboardingStep1Label:"\u534F\u4F5C\u6A21\u5F0F",onboardingStep2Label:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",onboardingStepProgress:"\u7B2C {step} / {total} \u6B65",onboardingStep1Title:"\u9009\u62E9\u521B\u5EFA\u534F\u4F5C\u65B9\u5F0F",onboardingStep1Subtitle:"\u51B3\u5B9A\u65B0\u5EFA\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u5BF9\u9F50\u6280\u672F\u7EC6\u8282\u3002",onboardingStep2Title:"\u914D\u7F6E\u589E\u5F3A\u63D2\u4EF6\u7684\u4F5C\u7528\u8303\u56F4",onboardingStep2Subtitle:"APP \u4E2D\u5FC3\u5185\u7F6E\u4E86 Better PTC \u4E0E Better Ask \u4E24\u9879\u53EF\u914D\u7F6E\u8303\u56F4\u7684\u589E\u5F3A\u63D2\u4EF6\uFF0C\u5E76\u968F\u5305\u96C6\u6210\u5B98\u65B9 GenUI \u53EF\u89C6\u5316\u6E32\u67D3\u7EC4\u4EF6\u3002\u4FEE\u6539\u540E\u5373\u65F6\u751F\u6548\uFF0C\u65E0\u9700\u91CD\u542F\u3002",onboardingOrdinaryDescription:"\u4E0D\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF0C\u81EA\u52A8\u9009\u597D\u6846\u67B6\u4E0E\u4F9D\u8D56\uFF0C\u7528\u754C\u9762\u8349\u56FE\u786E\u8BA4\u540E\u76F4\u63A5\u6253\u5305\u3002",onboardingProfessionalDescription:"\u5148\u8BF4\u660E\u67B6\u6784\u3001\u6280\u672F\u6808\u9009\u62E9\u3001\u80FD\u529B\u6743\u9650\u4E0E\u53D6\u820D\uFF0C\u786E\u8BA4\u540E\u518D\u52A8\u624B\u6784\u5EFA\u3002",onboardingNext:"\u4E0B\u4E00\u6B65",onboardingPrev:"\u4E0A\u4E00\u6B65",onboardingFinish:"\u5B8C\u6210\u5E76\u5F00\u59CB",onboardingSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",onboardingCancelReturn:"\u8FD4\u56DE\u8BBE\u7F6E",onboardingSaveError:"\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",scopeAppCenterOnly:"\u4EC5 App Center \u4F1A\u8BDD",scopeAllSessions:"\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",pluginScopePtcTitle:"Better PTC\uFF08\u7B49\u5F85\u671F\u95F4\u6682\u505C\u8BA1\u65F6\uFF09",pluginScopePtcDesc:"\u5728\u7B49\u5F85\u4F60\u56DE\u7B54\u95EE\u9898\u6216\u5BA1\u67E5\u65B9\u6848\u671F\u95F4\u81EA\u52A8\u6682\u505C PTC 60 \u79D2\u5012\u8BA1\u65F6\uFF0C\u907F\u514D\u957F\u4EFB\u52A1\u88AB\u610F\u5916\u8D85\u65F6\u4E2D\u65AD\u3002",pluginScopePtcStandardLabel:"\u666E\u901A PTC",pluginScopePtcStandardStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcStandardStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 60s \u8017\u5C3D",pluginScopePtcStandardResult:"\u8D85\u65F6\u4E2D\u65AD",pluginScopePtcBetterLabel:"Better PTC",pluginScopePtcBetterStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcBetterStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6",pluginScopePtcBetterResult:"\u6062\u590D\u5E76\u5B8C\u6210",pluginScopeAskTitle:"Better Ask\uFF08\u53EF\u89C6\u5316\u8349\u56FE\u63D0\u95EE\uFF09",pluginScopeAskDesc:"\u652F\u6301\u4EA4\u4E92\u5F0F\u754C\u9762\u8349\u56FE\u9884\u89C8\u3001\u5E76\u6392\u65B9\u6848\u5BF9\u6BD4\u4E0E\u66F4\u6E05\u6670\u7684\u63D0\u95EE\u5361\u7247\uFF0C\u70B9\u51FB\u4E0B\u65B9\u6807\u7B7E\u53EF\u76F4\u63A5\u4F53\u9A8C\u3002",pluginScopeAskPreviewBadge:"\u53EF\u4EA4\u4E92\u793A\u4F8B",pluginScopeAskPreviewTimer:"\u8BA1\u65F6\u5DF2\u6682\u505C",pluginScopeAskPreviewQ:"\u4F60\u66F4\u504F\u597D\u54EA\u79CD\u5DE5\u4F5C\u533A\u5E03\u5C40\uFF1F",pluginScopeAskTabA:"\u65B9\u6848 A \xB7 \u7D27\u51D1\u5206\u680F",pluginScopeAskTabB:"\u65B9\u6848 B \xB7 \u5361\u7247\u7F51\u683C",pluginScopeAskPreviewNoteA:"\u5DE6\u4FA7\u5927\u7EB2\u6811 + \u53F3\u4FA7\u4E13\u6CE8\u7F16\u8F91\u533A",pluginScopeAskPreviewNoteB:"\u53CC\u680F\u6982\u89C8\u5361\u7247 + \u5FEB\u901F\u7B5B\u9009\u9876\u680F",pluginScopeGenuiTitle:"GenUI\uFF08@changfenhuang/dsh-genui\uFF09",pluginScopeGenuiDesc:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E\u5B98\u65B9 GenUI \u6E32\u67D3\u80FD\u529B\uFF0C\u5728\u6240\u6709 DSH \u5BF9\u8BDD\u4E0E\u5185\u7F6E\u5E94\u7528\u4E2D\u652F\u6301\u4EA4\u4E92\u5F0F\u56FE\u8868\u3001Mermaid \u6D41\u7A0B\u56FE\u3001ECharts \u4E0E 3D \u89C6\u56FE\uFF1B\u53EF\u5728 DSH \u539F\u751F\u8BBE\u7F6E\u4E2D\u7BA1\u7406\u3002",pluginScopeGenuiBadge:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E",pluginScopeGenuiTagCharts:"ECharts \u56FE\u8868",pluginScopeGenuiTagMermaid:"Mermaid \u6D41\u7A0B\u56FE",pluginScopeGenuiTag3d:"3D / \u4EA4\u4E92\u89C6\u56FE",pluginScopeSaved:"\u5DF2\u66F4\u65B0\u63D2\u4EF6\u80FD\u529B\u8303\u56F4\uFF0C\u7ACB\u5373\u751F\u6548\u3002",pluginScopeSaveError:"\u66F4\u65B0\u63D2\u4EF6\u8303\u56F4\u5931\u8D25\uFF1A{error}",continue:"\u7EE7\u7EED",searchPlaceholder:"\u641C\u7D22\u5E94\u7528\u2026",searchEmptyTitle:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5E94\u7528",searchEmptyClear:"\u6E05\u7A7A\u641C\u7D22",installApp:"\u5B89\u88C5",installExternalApp:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",newAppShort:"\u65B0\u5EFA",newApp:"\u65B0\u5EFA\u5E94\u7528",settingsTitle:"\u8BBE\u7F6E\u4E2D\u5FC3",back:"\u8FD4\u56DE",backToList:"APP \u4E2D\u5FC3",refresh:"\u5237\u65B0",loadingApps:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026",myAppsSectionHeading:"\u6211\u7684\u5E94\u7528",displayModeLabel:"\u5C55\u793A\u5F62\u6001",displayMode_sidebar:"\u4EC5\u4FA7\u8FB9\u680F",displayMode_app:"\u4EC5\u72EC\u7ACB APP",displayMode_both:"\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",displayModeShort_sidebar:"\u4FA7\u8FB9\u680F",displayModeShort_app:"\u72EC\u7ACB APP",displayModeShort_both:"\u4FA7\u8FB9\u680F \xB7 APP",displayModeDesc_sidebar:"\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u4E2D\u5373\u5F00\u5373\u7528\uFF0C\u4E0D\u989D\u5916\u5360\u7528\u5E94\u7528\u7A0B\u5E8F\u76EE\u5F55",displayModeDesc_app:"\u6253\u5305\u5B89\u88C5\u5230 ~/Applications\uFF0C\u652F\u6301 Dock\u3001\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",displayModeDesc_both:"\u540C\u65F6\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u5E76\u5B89\u88C5\u72EC\u7ACB macOS \u5E94\u7528\u5305",displayModeNoMainViewHint:"\u6B64\u5E94\u7528\u4E3A\u83DC\u5355\u680F/\u60AC\u6D6E\u7A97\u4E13\u7528\u5F62\u6001\uFF0C\u4EC5\u652F\u6301\u4F5C\u4E3A\u72EC\u7ACB APP \u8FD0\u884C\u3002",openInSidebar:"\u4FA7\u8FB9\u680F\u6253\u5F00",openStandaloneApp:"\u72EC\u7ACB APP \u6253\u5F00",openStandaloneShort:"\u72EC\u7ACB\u6253\u5F00",switchToBothAndOpen:"\u4EE5\u72EC\u7ACB APP \u6253\u5F00",switchingToApp:"\u6B63\u5728\u6253\u5305\u72EC\u7ACB APP\u2026",embeddedReload:"\u5237\u65B0\u9875\u9762",embeddedQuickEdit:"\u5FEB\u6377\u4FEE\u6539",embeddedQuickEditDrawerTitle:"\u5FEB\u6377\u4FEE\u6539\u8FDB\u5C55",embeddedQuickEditResizeHandle:"\u62D6\u62FD\u8C03\u6574\u5FEB\u6377\u4FEE\u6539\u62BD\u5C49\u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09",embeddedQuickEditPopout:"\u5728\u6784\u5EFA\u89C6\u56FE\u6253\u5F00",embeddedQuickEditDoneReloaded:"\u4FEE\u6539\u5DF2\u5B8C\u6210\uFF0C\u9875\u9762\u5DF2\u81EA\u52A8\u5237\u65B0\u3002",embeddedFloatingOpen:"\u547C\u51FA\u60AC\u6D6E\u7A97",embeddedFloatingOpened:"\u5DF2\u547C\u51FA\u60AC\u6D6E\u7A97\u3002",embeddedFloatingError:"\u65E0\u6CD5\u547C\u51FA\u60AC\u6D6E\u7A97\uFF1A{error}",embeddedSettings:"\u5E94\u7528\u8BBE\u7F6E",embeddedUnavailableTitle:"\u5E94\u7528\u89C6\u56FE\u6682\u4E0D\u53EF\u7528",embeddedUnavailableDesc:"\u672C\u5730\u5E95\u5EA7\u6865\u63A5\u5C1A\u672A\u5C31\u7EEA\u6216\u8BE5\u5E94\u7528\u7F3A\u5C11\u4E3B\u9875\u9762\u5165\u53E3\u3002",embeddedOpenTroubleshoot:"\u524D\u5F80\u81EA\u52A8\u6392\u969C",builtinSectionHeading:"\u5185\u7F6E\u63A8\u8350\u5E94\u7528",builtinSectionSubtitle:"\u5F00\u7BB1\u5373\u7528\uFF0C\u4E00\u952E\u56FA\u5B9A\u5230 DSH \u5DE6\u4FA7\u680F\u6216\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",builtinInstalledBadge:"\u5DF2\u5B89\u88C5",builtinUpdateBadge:"\u6709\u65B0\u7248\u672C",builtinInstallNow:"\u4E00\u952E\u5B89\u88C5",builtinInstalling:"\u5B89\u88C5\u4E2D\u2026",builtinUpdateNow:"\u66F4\u65B0\u81F3 v{version}",builtinUpdating:"\u66F4\u65B0\u4E2D\u2026",builtinInstallSuccess:"\u5DF2\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u300C{name}\u300D\u3002",builtinUpdateSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3\u6700\u65B0\u7248\u672C\u3002",builtinInstallError:"\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u5931\u8D25\uFF1A{error}",builtinPreviewKnowledgeBadge:"\u6587\u6863 \xB7 \u77E5\u8BC6\u5E93",builtinPreviewKnowledgeExport:"DOCX / PPTX",builtinPreviewPaperBadge:"PDF \xB7 arXiv",builtinPreviewPaperAsk:"AI \u7CBE\u8BFB",installModalTitle:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",installTabGithub:"GitHub",installTabNpm:"npm",installTabArchive:"\u538B\u7F29\u5305",installTabLocal:"\u672C\u5730\u8DEF\u5F84",installGithubPlaceholder:"owner/repo \u6216 https://github.com/owner/repo",installGithubRefLabel:"\u5206\u652F / \u6807\u7B7E\uFF08\u53EF\u9009\uFF09",installGithubRefPlaceholder:"\u5982 main \u6216 v1.0.0",installGithubSubpathLabel:"\u5B50\u76EE\u5F55\uFF08\u53EF\u9009\uFF09",installGithubSubpathPlaceholder:"\u5982 apps/my-tool",installNpmPlaceholder:"\u5305\u540D\u6216\u5305\u540D@\u7248\u672C\uFF0C\u5982 @org/dsh-tool@latest",installArchivePlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u672C\u5730 .zip / .tar.gz / .tgz \u6587\u4EF6\u8DEF\u5F84",installLocalPlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u5305\u542B app.json \u7684\u672C\u5730\u6587\u4EF6\u5939\u8DEF\u5F84",installBrowseFile:"\u9009\u62E9\u6587\u4EF6\u2026",installBrowseFolder:"\u9009\u62E9\u6587\u4EF6\u5939\u2026",installInspectAction:"\u89E3\u6790\u5E76\u9884\u89C8",installInspecting:"\u6B63\u5728\u89E3\u6790\u6765\u6E90\u2026",installInspectError:"\u89E3\u6790\u6765\u6E90\u5931\u8D25\uFF1A{error}",installLocationRequired:"\u8BF7\u5148\u8F93\u5165\u6216\u9009\u62E9\u5B89\u88C5\u6765\u6E90\u8DEF\u5F84\u3002",installCandidatesTitle:"\u68C0\u6D4B\u5230\u591A\u4E2A\u5E94\u7528\uFF0C\u8BF7\u9009\u62E9\u8981\u5B89\u88C5\u7684\u4E00\u9879",installCustomNameLabel:"\u81EA\u5B9A\u4E49\u5E94\u7528\u540D\u79F0\uFF08\u53EF\u9009\uFF09",installCustomNamePlaceholder:"\u7559\u7A7A\u5219\u4F7F\u7528\u9ED8\u8BA4\u540D\u79F0",installOverwriteLabel:"\u5DF2\u5B58\u5728\u540C ID \u5E94\u7528\uFF0C\u8986\u76D6\u66F4\u65B0\u5B89\u88C5",installConfirmAction:"\u786E\u8BA4\u5B89\u88C5",installConfirming:"\u6B63\u5728\u5B89\u88C5\u2026",installConfirmError:"\u5B89\u88C5\u5931\u8D25\uFF1A{error}",installSuccessTitle:"\u5DF2\u5B89\u88C5\u300C{name}\u300D",installSuccessDesc:"\u5E94\u7528\u5DF2\u5C31\u7EEA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002",installOpenNow:"\u7ACB\u5373\u6253\u5F00",installBackToSource:"\u66F4\u6362\u6765\u6E90",installSourceKind_github:"GitHub",installSourceKind_npm:"npm",installSourceKind_archive:"\u538B\u7F29\u5305",installSourceKind_local:"\u672C\u5730\u76EE\u5F55",installSourceKind_builtin:"\u5185\u7F6E\u5E94\u7528",installSourceKind_created:"\u672C\u5730\u521B\u5EFA",editAppAction:"\u7F16\u8F91",editModalTitle:"\u7F16\u8F91\u5E94\u7528\u4FE1\u606F",editNameLabel:"\u5E94\u7528\u540D\u79F0",editNamePlaceholder:"\u8F93\u5165\u5E94\u7528\u663E\u793A\u540D\u79F0",editDescLabel:"\u5E94\u7528\u7B80\u4ECB",editDescPlaceholder:"\u7B80\u77ED\u63CF\u8FF0\u8FD9\u4E2A\u5E94\u7528\u7684\u7528\u9014\u2026",editIconLabel:"\u5E94\u7528\u56FE\u6807",editIconTabTemplate:"\u5185\u7F6E\u56FE\u6807\u6A21\u677F",editIconTabUpload:"\u4E0A\u4F20\u672C\u5730\u56FE\u7247",editIconUploadAction:"\u9009\u62E9 SVG / PNG \u56FE\u7247",editIconUploadHint:"\u652F\u6301 SVG\u3001PNG\u3001WebP\uFF08\u6700\u5927 2 MB\uFF09\uFF0C\u5EFA\u8BAE\u65B9\u5F62\u56FE\u6807",editIconTooLarge:"\u56FE\u6807\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 2 MB\u3002",editIconInvalidType:"\u4EC5\u652F\u6301 SVG\u3001PNG\u3001JPEG \u6216 WebP \u683C\u5F0F\u56FE\u7247\u3002",editIconReset:"\u6062\u590D\u539F\u56FE\u6807",editSaveAction:"\u4FDD\u5B58\u66F4\u6539",editSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",editSaveSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u5E94\u7528\u4FE1\u606F\u3002",editSaveError:"\u4FDD\u5B58\u5E94\u7528\u4FE1\u606F\u5931\u8D25\uFF1A{error}",editNameRequired:"\u5E94\u7528\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A\u3002",checkUpdateAction:"\u68C0\u67E5\u66F4\u65B0",checkingUpdate:"\u68C0\u67E5\u4E2D\u2026",updateNowAction:"\u7ACB\u5373\u66F4\u65B0",updatingApp:"\u6B63\u5728\u66F4\u65B0\u2026",updateAvailableNotice:"\u53D1\u73B0\u65B0\u7248\u672C v{latest}\uFF08\u5F53\u524D v{current}\uFF09",updateUpToDateNotice:"\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08v{current}\uFF09\u3002",updateSuccessNotice:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3 v{version}\u3002",updateErrorNotice:"\u66F4\u65B0\u5931\u8D25\uFF1A{error}",emptyStudioHeading:"\u60F3\u7ED9\u4F60\u7684 Mac \u505A\u4E2A\u4EC0\u4E48\u5C0F\u5E94\u7528\uFF1F",emptyStudioSubtitle:"\u8BF4\u51FA\u4F60\u7684\u60F3\u6CD5\uFF0C\u5148\u770B\u754C\u9762\u8349\u56FE\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",emptyStudioPlaceholder:"\u4F8B\u5982\uFF1A\u6309 \u2325 Space \u5524\u51FA\u4E00\u4E2A\u684C\u9762\u5C0F\u6D6E\u7A97\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5E2E\u6211\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\u5E76\u8BFB\u51FA\u6765\u2026",emptyStudioSubmit:"\u5F00\u59CB\u8BBE\u8BA1",emptyStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",starterSectionHeading:"\u6216\u8005\u76F4\u63A5\u4ECE\u4E00\u4E2A\u5E38\u89C1\u5F62\u6001\u5F00\u59CB",starterUseAction:"\u7528\u6B64\u7075\u611F \u2192",starterVoiceName:"\u968F\u8EAB\u542C\u8BB0",starterVoiceForm:"\u60AC\u6D6E\u7A97 \xB7 \u2325Space",starterVoiceDesc:"\u6309\u4F4F\u5FEB\u6377\u952E\u968F\u65F6\u53E3\u8FF0\u63D0\u95EE\uFF0C\u81EA\u52A8\u8BFB\u51FA\u56DE\u7B54\u5E76\u6574\u7406\u8981\u70B9",starterVoicePrompt:"\u505A\u4E00\u4E2A\u6309 \u2325 Space \u5524\u51FA\u7684\u684C\u9762\u60AC\u6D6E\u7A97\u5E94\u7528\u300C\u968F\u8EAB\u542C\u8BB0\u300D\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5411 DSH \u63D0\u95EE\u6216\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\uFF0C\u5E76\u81EA\u52A8\u7528\u8BED\u97F3\u8BFB\u51FA\u56DE\u7B54\u4E0E\u6574\u7406\u8981\u70B9",starterVoicePreviewHint:"\u5E2E\u6211\u603B\u7ED3\u521A\u624D\u526A\u8D34\u677F\u2026",starterMorningName:"\u6668\u95F4\u64AD\u62A5",starterMorningForm:"\u83DC\u5355\u680F \xB7 \u6BCF\u65E5 09:00",starterMorningDesc:"\u6BCF\u5929 09:00 \u81EA\u52A8\u6C47\u603B\u65E5\u5386\u4E0E\u5F85\u529E\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5373\u53EF\u8FFD\u95EE",starterMorningPrompt:"\u505A\u4E00\u4E2A\u5E38\u9A7B\u83DC\u5355\u680F\u7684\u5E94\u7528\u300C\u6668\u95F4\u64AD\u62A5\u300D\uFF0C\u6BCF\u5929 09:00 \u5B9A\u65F6\u6C47\u603B\u4ECA\u65E5\u91CD\u70B9\u4E0E\u5F85\u529E\uFF0C\u652F\u6301\u4E00\u952E\u8BED\u97F3\u64AD\u62A5\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5F39\u7A97\u53EF\u76F4\u63A5\u7EE7\u7EED\u8FFD\u95EE",starterMorningPreviewTitle:"\u4ECA\u65E5 3 \u9879\u91CD\u70B9",starterMorningPreviewPlay:"\u25B6 \u64AD\u62A5",starterTidyName:"\u684C\u9762\u7406\u8D27\u5458",starterTidyForm:"\u72EC\u7ACB\u7A97\u53E3",starterTidyDesc:"\u4E00\u952E\u8BC6\u522B\u4E0B\u8F7D\u4E0E\u622A\u56FE\u76EE\u5F55\uFF0C\u81EA\u52A8\u91CD\u547D\u540D\u5F52\u6863\u5E76\u53D1\u7CFB\u7EDF\u901A\u77E5",starterTidyPrompt:"\u505A\u4E00\u4E2A\u72EC\u7ACB\u7A97\u53E3\u5E94\u7528\u300C\u684C\u9762\u7406\u8D27\u5458\u300D\uFF0C\u4E00\u952E\u626B\u63CF\u4E0B\u8F7D\u548C\u622A\u56FE\u6587\u4EF6\u5939\uFF0C\u81EA\u52A8\u5206\u7C7B\u91CD\u547D\u540D\u5E76\u5F52\u6863\u6574\u7406\uFF0C\u5B8C\u6210\u540E\u53D1\u9001 macOS \u7CFB\u7EDF\u901A\u77E5",starterTidyPreviewStatus:"\u5DF2\u5F52\u6863 14 \u9879",starterPomoName:"\u9759\u9ED8\u756A\u8304",starterPomoForm:"\u83DC\u5355\u680F\u8BA1\u65F6\u5668",starterPomoDesc:"\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u8BA1\u65F6\u5668\uFF0C\u652F\u6301\u5FEB\u6377\u952E\u5F00\u5173\u4E0E\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPrompt:"\u505A\u4E00\u4E2A\u4E0D\u9700\u8981\u8054\u7F51\u6216 AI \u7684\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u756A\u8304\u949F\u300C\u9759\u9ED8\u756A\u8304\u300D\uFF0C\u652F\u6301\u5168\u5C40\u5FEB\u6377\u952E\u5F00\u59CB/\u6682\u505C\u300125 \u5206\u949F\u4E13\u6CE8\u5012\u8BA1\u65F6\u4E0E\u6BCF\u65E5\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPreviewCaption:"\u4E13\u6CE8\u4E2D \xB7 \u65E0\u9700 AI",activeBuildRunning:"\u6B63\u5728\u6784\u5EFA\u4E2D",activeBuildPhaseThinking:"\u6B63\u5728\u6784\u601D\u65B9\u6848",activeBuildPhaseTool:"\u6B63\u5728\u7F16\u5199\u4E0E\u9A8C\u8BC1",activeBuildPhaseSubagent:"\u540E\u53F0\u5E76\u884C\u6784\u5EFA\u4E2D",activeBuildPhaseQuestion:"\u7B49\u5F85\u4F60\u7684\u786E\u8BA4",activeBuildPhaseApproval:"\u7B49\u5F85\u4F60\u7684\u5BA1\u6279",activeBuildReturn:"\u8FD4\u56DE\u6784\u5EFA\u89C6\u56FE \u2192",formFactor_window:"\u72EC\u7ACB\u7A97\u53E3",formFactor_floating:"\u60AC\u6D6E\u7A97",formFactor_tray:"\u83DC\u5355\u680F",openApp:"\u6253\u5F00",focusApp:"\u5207\u5230\u524D\u53F0",openingApp:"\u6B63\u5728\u6253\u5F00\u2026",quitApp:"\u9000\u51FA",quittingApp:"\u6B63\u5728\u9000\u51FA\u2026",quitSuccess:"\u5DF2\u9000\u51FA\u300C{name}\u300D\u3002",quitError:"\u9000\u51FA\u5E94\u7528\u5931\u8D25\uFF1A{error}",runningBadge:"\u8FD0\u884C\u4E2D",chatModify:"\u5BF9\u8BDD\u4FEE\u6539",continueChatModify:"\u7EE7\u7EED\u5BF9\u8BDD\u4FEE\u6539",packagedBadge:"\u5DF2\u5B89\u88C5",draftBadge:"\u8349\u7A3F",noDescription:"\u6682\u65E0\u5E94\u7528\u8BF4\u660E",launchSuccess:"\u5DF2\u6253\u5F00\u300C{name}\u300D\u3002",launchError:"\u6253\u5F00\u5E94\u7528\u5931\u8D25\uFF1A{error}",repackSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5230 {path}\u3002",repackError:"\u91CD\u65B0\u6253\u5305\u5931\u8D25\uFF1A{error}",deleteSuccess:"\u5DF2\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\u3002",deleteError:"\u5378\u8F7D\u5220\u9664\u5931\u8D25\uFF1A{error}",cap_agent:"\u667A\u80FD\u5BF9\u8BDD",cap_stt:"\u8BED\u97F3\u8F93\u5165",cap_tts:"\u8BED\u97F3\u6717\u8BFB",cap_cua:"\u684C\u9762\u64CD\u63A7",cap_schedule:"\u5B9A\u65F6\u8FD0\u884C",cap_mcp:"MCP",cap_skills:"Skills",cap_workspace:"\u5DE5\u4F5C\u533A",approvalBannerTitle:"\u684C\u9762\u64CD\u63A7\u786E\u8BA4",approvalPendingCount:"{count} \u9879\u5F85\u786E\u8BA4",approvalHighRisk:"\u9AD8\u98CE\u9669",approvalFromApp:"\u6765\u81EA {name}",approvalAllowOnce:"\u5141\u8BB8\u672C\u6B21",approvalAllowAlways:"\u59CB\u7EC8\u5141\u8BB8",approvalDeny:"\u62D2\u7EDD",approvalResolved:"\u5DF2\u63D0\u4EA4\u5BA1\u6279\u7ED3\u679C\u3002",approvalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",settingsSectionMode:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",settingsSectionAppModels:"\u5168\u5C40 APP \u6A21\u578B\u4E0E API",settingsSectionPlugins:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",settingsSectionHelper:"\u6743\u9650\u4E0E Helper \u72B6\u6001",settingsSectionHotkeys:"\u5168\u5C40\u5FEB\u6377\u952E",settingsSectionVoice:"\u8BED\u97F3\u4E0E\u6717\u8BFB",settingsSectionStorage:"\u6743\u9650\u4E0E\u672C\u5730\u76EE\u5F55",helperSectionDesc:"\u7531\u5355\u4E00\u5E38\u9A7B Helper App \u7EDF\u4E00\u6258\u7BA1\u7CFB\u7EDF\u9EA6\u514B\u98CE\u3001\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\uFF0C\u7528\u6237\u5E94\u7528\u91CD\u5EFA\u65F6\u65E0\u9700\u91CD\u590D\u6388\u6743\u3002",helperStatusTitle:"DSH App Center Helper",helperStatusRunning:"\u8FD0\u884C\u4E2D \xB7 PID {pid}",helperStatusInstalledStopped:"\u5DF2\u5B89\u88C5 \xB7 \u672A\u8FD0\u884C",helperStatusNotInstalled:"\u672A\u5B89\u88C5",helperMicLabel:"\u9EA6\u514B\u98CE\u6743\u9650",helperAccessibilityLabel:"\u8F85\u52A9\u529F\u80FD\u6743\u9650",helperPermAuthorized:"\u5DF2\u6388\u6743",helperPermDenied:"\u5DF2\u62D2\u7EDD",helperPermNotDetermined:"\u5F85\u9996\u6B21\u8BF7\u6C42",helperPermUnknown:"\u672A\u77E5",helperPermTrusted:"\u5DF2\u6388\u6743",helperPermUntrusted:"\u672A\u6388\u6743",helperInstallStartBtn:"\u5B89\u88C5 / \u542F\u52A8 Helper",helperRestartBtn:"\u91CD\u542F Helper",helperInstalling:"\u6B63\u5728\u542F\u52A8\u2026",helperInstallDone:"Helper \u72B6\u6001\u5DF2\u66F4\u65B0\u3002",helperInstallError:"\u542F\u52A8 Helper \u5931\u8D25\uFF1A{error}",helperRefreshBtn:"\u5237\u65B0\u72B6\u6001",helperStatsSummary:"\u5DF2\u6CE8\u518C {hotkeys} \u4E2A\u5FEB\u6377\u952E \xB7 {panels} \u4E2A\u60AC\u6D6E\u7A97",hotkeysSectionDesc:"\u6240\u6709\u5E94\u7528\u5171\u4EAB\u7EDF\u4E00\u5FEB\u6377\u952E\u6CE8\u518C\u8868\uFF0C\u51B2\u7A81\u81EA\u52A8\u63D0\u793A\uFF0C\u4FEE\u6539\u540E\u5373\u65F6\u540C\u6B65\u5230 Helper\u3002",hotkeysEmpty:"\u5F53\u524D\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAppEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAction_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysAction_focusApp:"\u805A\u7126\u5E94\u7528",hotkeysAction_custom:"\u81EA\u5B9A\u4E49\u52A8\u4F5C",hotkeysRecordPrompt:"\u6309\u4E0B\u7EC4\u5408\u952E\u2026",hotkeysRecordClickHint:"\u70B9\u51FB\u5F55\u5236\u5FEB\u6377\u952E\uFF08\u9700\u542B \u2318/\u2325/\u2303\uFF09",hotkeysRecordCancel:"Esc \u53D6\u6D88",hotkeysConflictBadge:"\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysAddForApp:"\u6DFB\u52A0\u5FEB\u6377\u952E",hotkeysRemove:"\u79FB\u9664\u5FEB\u6377\u952E",hotkeysSaved:"\u5DF2\u66F4\u65B0\u5FEB\u6377\u952E\u914D\u7F6E\u3002",hotkeysRemoved:"\u5DF2\u79FB\u9664\u5FEB\u6377\u952E\u3002",hotkeysError:"\u66F4\u65B0\u5FEB\u6377\u952E\u5931\u8D25\uFF1A{error}",hotkeysEnableAria:"\u542F\u7528\u6216\u7981\u7528\u5FEB\u6377\u952E",hotkeysDetailSection:"\u5168\u5C40\u5FEB\u6377\u952E",settingsAppModelsHint:"\u6240\u6709\u5185\u7F6E\u4E0E\u81EA\u5EFA\u5E94\u7528\u5171\u7528\u6B64\u6A21\u578B\u4E0E\u5E76\u53D1\u914D\u7F6E\uFF0C\u5E38\u89C4\u7FFB\u8BD1\u3001\u603B\u7ED3\u4E0E\u95EE\u7B54\u8D70\u65E0\u4F1A\u8BDD\u76F4\u8FDE\uFF0C\u4E0D\u6C61\u67D3\u4F1A\u8BDD\u5217\u8868",settingsLlmConcurrencyTitle:"\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyDesc:"\u6240\u6709 APP \u7684\u76F4\u8FDE LLM API \u8BF7\u6C42\u5171\u4EAB\u6B64\u5E76\u53D1\u4E0A\u9650\uFF081\u2013100\uFF0C\u9ED8\u8BA4 20\uFF09\uFF0C\u8D85\u51FA\u90E8\u5206\u81EA\u52A8\u6392\u961F",settingsLlmConcurrencyReset:"\u6062\u590D\u9ED8\u8BA4 (20)",settingsLlmConcurrencyQueueStatus:"\u5F53\u524D\u8FD0\u884C {active} \xB7 \u6392\u961F {queued}",settingsLlmConcurrencySaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570\u4E3A {value}\u3002",settingsLlmConcurrencySaveError:"\u66F4\u65B0\u5E76\u53D1\u4E0A\u9650\u5931\u8D25\uFF1A{error}",settingsLlmConcurrencyDecrease:"\u51CF\u5C11\u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyIncrease:"\u589E\u52A0\u6700\u5927\u5E76\u53D1\u6570",settingsPrimaryModelTitle:"\u4E3B\u6A21\u578B\uFF08\u6DF1\u5EA6\u95EE\u7B54\u4E0E\u62A5\u544A\u751F\u6210\uFF09",settingsPrimaryModelDesc:"\u7528\u4E8E\u6DF1\u5EA6\u95EE\u7B54\u3001\u8BBA\u6587\u5BFC\u8BFB\u3001Word/PPT \u62A5\u544A\u64B0\u5199\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 High",settingsAuxiliaryModelTitle:"\u8F85\u52A9\u6A21\u578B\uFF08\u7FFB\u8BD1\u3001\u6458\u8981\u4E0E\u5F52\u7C7B\uFF09",settingsAuxiliaryModelDesc:"\u7528\u4E8E\u9010\u9875\u7FFB\u8BD1\u3001\u7F51\u9875\u63D0\u70BC\u3001\u81EA\u52A8\u6807\u7B7E\u7B49\u8F7B\u91CF\u9AD8\u9891\u4EFB\u52A1\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 Low",settingsModelReset:"\u6062\u590D\u9ED8\u8BA4",settingsModelDefaultTag:"\u9ED8\u8BA4",settingsModelSaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u914D\u7F6E\u3002",settingsModelResetDone:"\u5DF2\u6062\u590D\u4E3A\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\u3002",settingsModelSaveError:"\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u5931\u8D25\uFF1A{error}",settingsReopenOnboardingTitle:"\u5F00\u59CB\u6307\u5F15\u4E0E\u529F\u80FD\u4ECB\u7ECD",settingsReopenOnboardingDesc:"\u91CD\u65B0\u6253\u5F00\u53EF\u89C6\u5316\u5F15\u5BFC\uFF0C\u67E5\u770B\u534F\u4F5C\u6A21\u5F0F\u4E0E\u589E\u5F3A\u63D2\u4EF6\u8BF4\u660E",settingsReopenOnboardingBtn:"\u91CD\u65B0\u6253\u5F00\u5F00\u59CB\u6307\u5F15",settingsSttTitle:"\u8BED\u97F3\u8F93\u5165\uFF08\u6309\u4F4F\u8BF4\u8BDD\uFF09",settingsTtsTitle:"\u8BED\u97F3\u6717\u8BFB\uFF08TTS\uFF09",settingsVoiceRemote:"\u5F53\u524D\u4F7F\u7528\u8FDC\u7AEF API \xB7 {provider}",settingsVoiceLocal:"\u5F53\u524D\u4F7F\u7528\u672C\u5730\u63D0\u4F9B\u5546 \xB7 {provider}",settingsVoiceUnavailable:"\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u670D\u52A1",settingsVoiceReady:"\u5DF2\u5C31\u7EEA",settingsVoiceNotReady:"\u672A\u5C31\u7EEA",settingsSyncVoice:"\u68C0\u6D4B\u5E76\u5207\u6362\u8FDC\u7AEF API",settingsSyncingVoice:"\u68C0\u6D4B\u4E2D\u2026",settingsSyncVoiceDone:"\u5DF2\u5237\u65B0\u8BED\u97F3\u4E0E\u6717\u8BFB\u670D\u52A1\u914D\u7F6E\u3002",settingsSyncVoiceError:"\u5237\u65B0\u8BED\u97F3\u914D\u7F6E\u5931\u8D25\uFF1A{error}",settingsCuaPolicyTitle:"\u684C\u9762\u64CD\u63A7 (CUA) \u9ED8\u8BA4\u7B56\u7565",settingsCuaPolicyDesc:"\u5F53\u72EC\u7ACB\u5E94\u7528\u8BF7\u6C42\u63A7\u5236\u5C4F\u5E55\u6216\u952E\u9F20\u65F6\u7684\u9ED8\u8BA4\u5904\u7406\u65B9\u5F0F",settingsCuaAsk:"\u6BCF\u6B21\u8BE2\u95EE",settingsCuaDeny:"\u59CB\u7EC8\u62D2\u7EDD",settingsCuaSaved:"\u5DF2\u66F4\u65B0\u684C\u9762\u64CD\u63A7\u9ED8\u8BA4\u7B56\u7565\u3002",settingsBridgeTitle:"\u7CFB\u7EDF\u5065\u5EB7\u4E0E\u81EA\u52A8\u6392\u969C",settingsBridgeReady:"\u8FD0\u884C\u6B63\u5E38",settingsBridgeOffline:"\u9700\u8981\u6392\u969C",settingsOpenTroubleshoot:"\u81EA\u52A8\u6392\u969C \u2192",settingsAppsDirTitle:"\u5E94\u7528\u6E90\u7801\u76EE\u5F55",settingsApplicationsDirTitle:"\u5E94\u7528\u5B89\u88C5\u76EE\u5F55",settingsOpenInFinder:"\u5728 Finder \u6253\u5F00",settingsOpenFinderError:"\u65E0\u6CD5\u5728 Finder \u6253\u5F00\uFF1A{error}",troubleshootTitle:"\u81EA\u52A8\u6392\u969C",troubleshootChecking:"\u6B63\u5728\u68C0\u6D4B\u7CFB\u7EDF\u4E0E\u5E95\u5EA7\u72B6\u6001\u2026",troubleshootRecheck:"\u91CD\u65B0\u68C0\u6D4B",troubleshootAutoFixAll:"\u4E00\u952E\u81EA\u52A8\u4FEE\u590D",troubleshootFixing:"\u6B63\u5728\u4FEE\u590D\u2026",troubleshootFixOne:"\u4FEE\u590D",troubleshootFixDone:"\u5DF2\u5B8C\u6210\u81EA\u52A8\u4FEE\u590D\u5E76\u91CD\u65B0\u68C0\u6D4B\u3002",troubleshootNothingToFix:"\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u9879\u5747\u5DF2\u6B63\u5E38\u3002",troubleshootError:"\u6392\u969C\u6267\u884C\u5931\u8D25\uFF1A{error}",troubleshootIncomingTitle:"\u6765\u81EA\u72EC\u7ACB\u5E94\u7528\u7684\u6392\u969C\u8BF7\u6C42",troubleshootOverallOk:"\u5E95\u5EA7\u4E0E\u5168\u90E8\u670D\u52A1\u8FD0\u884C\u6B63\u5E38",troubleshootOverallAttention:"\u68C0\u6D4B\u5230\u4EE5\u4E0B\u9879\u76EE\u9700\u8981\u5904\u7406",troubleshootShowDetails:"\u67E5\u770B\u6280\u672F\u8BE6\u60C5",troubleshootHideDetails:"\u6536\u8D77\u6280\u672F\u8BE6\u60C5",troubleshootStatusOk:"\u6B63\u5E38",troubleshootStatusWarn:"\u5F85\u4F18\u5316",troubleshootStatusError:"\u5F02\u5E38",troubleshootAllGoodHint:"\u73B0\u5728\u53EF\u4EE5\u76F4\u63A5\u56DE\u5230\u72EC\u7ACB\u5E94\u7528\u7EE7\u7EED\u4F7F\u7528\uFF0C\u5E95\u5EA7\u4F1A\u81EA\u52A8\u4FDD\u6301\u9759\u9ED8\u8FDE\u63A5\u3002",moreActions:"\u66F4\u591A",repackApp:"\u4EC5\u91CD\u65B0\u6253\u5305",repackingApp:"\u6253\u5305\u4E2D\u2026",repackAndRelaunch:"\u91CD\u88C5\u5E76\u91CD\u542F",repackingAndRelaunching:"\u6B63\u5728\u91CD\u88C5\u2026",repackRelaunchSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5E76\u91CD\u542F\u300C{name}\u300D\u3002",revealSourceInFinder:"\u5728 Finder \u663E\u793A\u6E90\u7801",revealBundleInFinder:"\u5728 Finder \u663E\u793A\u5E94\u7528",uninstallApp:"\u5378\u8F7D\u5220\u9664",uninstallConfirmTitle:"\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\uFF1F",uninstallConfirmBody:"\u5C06\u4ECE ~/Applications \u79FB\u9664\u5E94\u7528\u5305\uFF0C\u5E76\u53EF\u540C\u65F6\u5220\u9664\u672C\u5730\u6E90\u7801\u76EE\u5F55\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002",uninstallRemoveFiles:"\u540C\u65F6\u5220\u9664\u672C\u5730\u9879\u76EE\u76EE\u5F55\uFF08\u4E0D\u53EF\u6062\u590D\uFF09",cancel:"\u53D6\u6D88",confirmDelete:"\u5378\u8F7D\u5E76\u5220\u9664",deleting:"\u6B63\u5728\u79FB\u9664\u2026",dialogClose:"\u5173\u95ED",sessionsTitle:"\u5BF9\u8BDD\u8BB0\u5F55",sessionsTabBuild:"\u6784\u5EFA\u4E0E\u8FED\u4EE3",sessionsTabRuntime:"\u8FD0\u884C\u8BB0\u5F55",sessionsEmptyBuild:"\u6682\u65E0\u6784\u5EFA\u6216\u8FED\u4EE3\u8BB0\u5F55\u3002",sessionsEmptyRuntime:"\u8BE5\u5E94\u7528\u5C1A\u672A\u4EA7\u751F\u8FD0\u884C\u8BB0\u5F55\u3002",sessionUntitled:"\u672A\u547D\u540D\u4F1A\u8BDD",sessionRunning:"\u8FDB\u884C\u4E2D",returnToBuildView:"\u56DE\u5230\u6784\u5EFA\u89C6\u56FE",openRawSession:"\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD",studioTitle:"\u65B0\u5EFA\u5E94\u7528",studioHeaderSubtitle:"\u5148\u7528\u8349\u56FE\u786E\u8BA4\uFF0C\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",iterateTitle:"\u5BF9\u8BDD\u4FEE\u6539",iterateHeaderSubtitle:"\u5148\u8BF4\u660E\u4FEE\u6539\u76EE\u6807\uFF0C\u6D89\u53CA\u754C\u9762\u6539\u52A8\u65F6\u518D\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioHeading:"\u60F3\u5BF9\u300C{name}\u300D\u505A\u4EC0\u4E48\u4FEE\u6539\uFF1F",iterateStudioSubtitle:"\u5148\u544A\u8BC9\u6211\u4F60\u60F3\u6539\u4EC0\u4E48\uFF0C\u9700\u8981\u8C03\u6574\u754C\u9762\u65F6\u4F1A\u5148\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioPlaceholder:"\u4F8B\u5982\uFF1A\u8C03\u6574\u6D6E\u7A97\u5E03\u5C40\u3001\u65B0\u589E\u4E00\u4E2A\u5FEB\u6377\u952E\u3001\u4FEE\u590D\u67D0\u4E2A\u6309\u94AE\u4EA4\u4E92\u6216\u8865\u5145\u65B0\u529F\u80FD\u2026",iterateStudioSubmit:"\u5F00\u59CB\u4FEE\u6539",iterateStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",iterateStartError:"\u542F\u52A8\u4FEE\u6539\u5931\u8D25\uFF1A{error}",studioStartError:"\u542F\u52A8\u521B\u5EFA\u5931\u8D25\uFF1A{error}",studioDraftFallback:"\u65B0\u5EFA\u5E94\u7528",studioStatusWorking:"\u6784\u5EFA\u4E2D",studioStatusWaitingAsk:"\u5F85\u786E\u8BA4",studioStatusWaitingApproval:"\u7B49\u5F85\u5BA1\u6279",studioStatusCompleted:"\u5DF2\u5B8C\u6210",studioStatusIdle:"\u5DF2\u6682\u505C",studioStatusError:"\u9700\u5904\u7406",studioAppDetail:"\u5E94\u7528\u8BE6\u60C5",studioViewFullSession:"\u5B8C\u6574\u4F1A\u8BDD",studioAiName:"APP \u4E2D\u5FC3",studioNarrativeWorking:"\u6B63\u5728\u4E3A\u4F60\u89C4\u5212\u5E76\u6784\u5EFA\u8FD9\u4E2A macOS \u5E94\u7528\uFF0C\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u7B7E\u540D\u5E76\u88C5\u8FDB\u300C\u5E94\u7528\u7A0B\u5E8F\u300D\u3002",studioNarrativeAsk:"\u8BF7\u5148\u786E\u8BA4\u4E0B\u9762\u7684\u754C\u9762\u4E0E\u4EA4\u4E92\u65B9\u6848\uFF0C\u9009\u597D\u540E\u6211\u5C06\u7EE7\u7EED\u5B9E\u73B0\u5E76\u6253\u5305\u3002",studioNarrativeApproval:"\u6784\u5EFA\u8FC7\u7A0B\u89E6\u53D1\u4E86\u4E00\u9879\u9700\u8981\u4F60\u786E\u8BA4\u7684\u64CD\u4F5C\uFF0C\u8BF7\u5BA1\u6279\u540E\u7EE7\u7EED\u3002",studioNarrativeDone:"\u5DF2\u6784\u5EFA\u5E76\u7B7E\u540D\u5B8C\u6210\uFF0C\u968F\u65F6\u53EF\u4EE5\u6253\u5F00\u4F53\u9A8C\u6216\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u8C03\u6574\u3002",studioNarrativeIdle:"\u5F53\u524D\u6784\u5EFA\u5DF2\u6682\u505C\uFF0C\u4F60\u53EF\u4EE5\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\u6216\u5FAE\u8C03\u8981\u6C42\u3002",studioWorkingInline:"\u6B63\u5728\u8BBE\u8BA1\u4E0E\u6784\u5EFA\u2026",sessionApprovalBadge:"\u9700\u8981\u4F60\u7684\u5BA1\u6279",sessionApprovalFallbackReason:"\u6784\u5EFA\u52A9\u624B\u8BF7\u6C42\u6267\u884C\u8BE5\u64CD\u4F5C\uFF0C\u786E\u8BA4\u540E\u5C06\u7EE7\u7EED\u63A8\u8FDB\u3002",sessionApprovalAllowOnce:"\u5141\u8BB8\u672C\u6B21",sessionApprovalReject:"\u62D2\u7EDD",sessionApprovalResolving:"\u63D0\u4EA4\u4E2D\u2026",sessionApprovalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",sessionApprovalRemoteNotice:"\u5F53\u524D\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85\u5BA1\u6279\uFF0C\u8BF7\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u786E\u8BA4",sessionApprovalGoApprove:"\u524D\u5F80\u5BA1\u6279 \u2192",activityThinking:"\u6B63\u5728\u601D\u8003\u5E76\u89C4\u5212\u4E0B\u4E00\u6B65\u2026",activityWriteFile:"\u6B63\u5728\u7F16\u5199 {detail}",activityWriteFallback:"\u6B63\u5728\u7F16\u5199\u5E94\u7528\u4EE3\u7801\u2026",activityReadFile:"\u6B63\u5728\u67E5\u9605 {detail}",activityReadFallback:"\u6B63\u5728\u67E5\u9605\u9879\u76EE\u6587\u4EF6\u2026",activityRunBash:"\u6B63\u5728\u6267\u884C\u547D\u4EE4 {detail}",activityRunBashFallback:"\u6B63\u5728\u6267\u884C\u7EC8\u7AEF\u547D\u4EE4\u2026",activityWebSearch:"\u6B63\u5728\u68C0\u7D22\u8D44\u6599\u2026",activityWebSearchDetail:"\u6B63\u5728\u68C0\u7D22 {detail}",activityRunCode:"\u6B63\u5728\u6267\u884C\u6784\u5EFA\u811A\u672C\u2026",activityRunCodeDetail:"\u6B63\u5728\u6267\u884C {detail}",activitySubagent:"\u6B63\u5728\u534F\u8C03\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsRunning:"\u6B63\u5728\u5E76\u884C\u8FD0\u884C {count} \u4E2A\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsPill:"{count} \u4E2A\u5B50\u4EFB\u52A1\u5E76\u884C",activityToolGeneric:"\u6B63\u5728\u4F7F\u7528 {tool}\u2026",activityToolGenericDetail:"\u6B63\u5728\u4F7F\u7528 {tool} \xB7 {detail}",activityRecentLabel:"\u6700\u8FD1\uFF1A{action}",studioSteerPlaceholder:"\u7EE7\u7EED\u8865\u5145\u8981\u6C42\u6216\u5FAE\u8C03\u754C\u9762\u2026",studioSteerSend:"\u53D1\u9001",studioSteerSending:"\u53D1\u9001\u4E2D\u2026",studioSteerSent:"\u5DF2\u53D1\u9001\u7ED9\u6784\u5EFA\u52A9\u624B\u3002",studioSteerError:"\u53D1\u9001\u5931\u8D25\uFF1A{error}",studioStopRun:"\u505C\u6B62",studioStopping:"\u505C\u6B62\u4E2D\u2026",studioCompletionTitle:"\u5E94\u7528\u5DF2\u5C31\u7EEA",studioCompletionDesc:"\u5DF2\u5B89\u88C5\u5230\u300C\u5E94\u7528\u7A0B\u5E8F\u300D \xB7 \u5DF2\u7B7E\u540D",studioLaunchNow:"\u7ACB\u5373\u6253\u5F00",studioViewDetail:"\u5E94\u7528\u8BE6\u60C5",studioOpenFullChat:"\u5B8C\u6574\u4F1A\u8BDD",studioLatestReplyLabel:"\u6700\u65B0\u8FDB\u5C55",skipSelfVerifyLabel:"\u8BA9 Agent \u81EA\u52A8\u6821\u9A8C APP \u529F\u80FD",skipSelfVerifyHint:"\u9ED8\u8BA4\u5173\u95ED\u4EE5\u52A0\u5FEB\u4EA4\u4ED8\u901F\u5EA6\uFF1B\u5F00\u542F\u540E\u6784\u5EFA\u5B8C\u6210\u5C06\u7531 Agent \u81EA\u52A8\u622A\u56FE\u5E76\u6821\u9A8C\u6838\u5FC3\u529F\u80FD",modelDefault:"\u9ED8\u8BA4\u6A21\u578B",modelLoading:"\u52A0\u8F7D\u6A21\u578B\u2026",modelLabel:"\u6A21\u578B",modelEffortLabel:"\u63A8\u7406\u5F3A\u5EA6",modelEffortDefault:"\u9ED8\u8BA4",modelMenuAria:"\u9009\u62E9\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6",modelSearchPlaceholder:"\u641C\u7D22\u6A21\u578B\u6216\u63D0\u4F9B\u5546\u2026",modelEmpty:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",retryAction:"\u91CD\u8BD5",voiceHoldLabel:"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",voiceHoldOnlyLabel:"\u6309\u4F4F\u8BF4\u8BDD",voiceToggleOnlyLabel:"\u70B9\u51FB\u8BF4\u8BDD",voiceHybridHint:"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3",voiceStartingLabel:"\u51C6\u5907\u4E2D\u2026",voiceReleaseLabel:"\u677E\u5F00\u5B8C\u6210",voiceTapStopLabel:"\u70B9\u51FB\u5B8C\u6210",voiceCancelLabel:"\u53D6\u6D88\u5F55\u97F3",voiceTranscribing:"\u8BC6\u522B\u4E2D\u2026",voiceUnavailable:"\u8BED\u97F3\u4E0D\u53EF\u7528",voicePermissionDenied:"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",voiceTooShort:"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED",voiceEmptyResult:"\u672A\u8BC6\u522B\u5230\u8BED\u97F3",voiceError:"\u8BC6\u522B\u5931\u8D25\uFF1A{error}",voiceErrorShort:"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",timelineTitle:"\u6784\u5EFA\u8FDB\u5EA6",timelinePreparingTitle:"\u6B63\u5728\u6784\u601D\u65B9\u6848\u5E76\u7ED8\u5236\u754C\u9762\u8349\u56FE\u2026",timelinePreparingDesc:"\u7A0D\u540E\u5C06\u5C55\u793A\u53EF\u4EA4\u4E92\u8349\u56FE\u4F9B\u4F60\u786E\u8BA4\u3002\u968F\u65F6\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u67E5\u770B\u5B8C\u6574\u4F1A\u8BDD\u300D\u67E5\u770B\u8BE6\u7EC6\u8FC7\u7A0B\u3002",timelineIdleEmptyTitle:"\u7B49\u5F85\u4E0B\u4E00\u6B65\u6307\u793A",timelineIdleEmptyDesc:"\u53EF\u5728\u4E0B\u65B9\u8F93\u5165\u6216\u6309\u4F4F\u8BF4\u8BDD\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\uFF0C\u6216\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u3002",timelineProgressSteps:"\u5DF2\u5B8C\u6210 {done} / {total} \u9879",timelineParallelTag:"\u5E76\u884C",timelineParallelBranch:"\u5206\u652F {index}",timelineStatusPending:"\u5F85\u5F00\u59CB",timelineStatusActive:"\u8FDB\u884C\u4E2D",timelineStatusPaused:"\u5DF2\u6682\u505C",timelineStatusBlocked:"\u53D7\u963B",timelineStatusDone:"\u5DF2\u5B8C\u6210",timelineStatusRetired:"\u5DF2\u8DF3\u8FC7",timelineExpand:"\u5C55\u5F00",timelineCollapse:"\u6536\u8D77",timelineRemainingMin:"\u9884\u8BA1\u5269\u4F59 {min} \u5206\u949F",askBadge:"\u754C\u9762\u8349\u56FE\u786E\u8BA4",askVisualBadge:"\u53EF\u4EA4\u4E92\u9884\u89C8",askMultiSelectHint:"\u53EF\u591A\u9009",askSingleSelectHint:"\u5355\u9009\u4E00\u9879",askZoomIn:"\u5168\u5C4F\u9884\u89C8",askOpenFullscreen:"\u5168\u5C4F\u9884\u89C8\u4E0E\u9009\u62E9",askOptionsHeading:"\u9009\u62E9\u65B9\u6848",askSingleView:"\u5355\u56FE\u5168\u5C4F",askZoomTitle:"\u539F\u578B\u5168\u5C4F\u9884\u89C8",askCompareAll:"\u5E76\u6392\u5BF9\u6BD4",askCompareTitle:"\u65B9\u6848\u5E76\u6392\u5BF9\u6BD4",askCompareFit:"\u9002\u914D\u89C6\u56FE",askCompareActual:"\u539F\u59CB\u6BD4\u4F8B 1:1",askSelectThisOption:"\u9009\u62E9\u6B64\u65B9\u6848",askSelectedOption:"\u5DF2\u9009\u62E9",askLoadingVisual:"\u6B63\u5728\u52A0\u8F7D\u8349\u56FE\u9884\u89C8\u2026",askVisualLoadError:"\u8349\u56FE\u52A0\u8F7D\u5931\u8D25\uFF1A{error}",askCustomPlaceholder:"\u8865\u5145\u4FEE\u6539\u610F\u89C1\u6216\u504F\u597D\uFF08\u53EF\u9009\uFF09\u2026",askSubmit:"\u786E\u8BA4\u5E76\u7EE7\u7EED",askSubmitting:"\u63D0\u4EA4\u4E2D\u2026",askSubmitError:"\u63D0\u4EA4\u786E\u8BA4\u5931\u8D25\uFF1A{error}",askStepProgress:"\u7B2C {current} / {total} \u9898",askPrev:"\u4E0A\u4E00\u9879",askNext:"\u4E0B\u4E00\u9879",askSelectRequired:"\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u65B9\u6848\u6216\u586B\u5199\u8865\u5145\u610F\u89C1\u3002",askNeedConfirm:"\u9700\u8981\u4F60\u786E\u8BA4",askLetAiDecide:"\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\uFF0C\u4E0D\u518D\u8BE2\u95EE",askLetAiDecidePayload:"\u8BF7\u7531\u4F60\u81EA\u4E3B\u51B3\u5B9A\u5269\u4F59\u7EC6\u8282\uFF0C\u4E0D\u8981\u518D\u7EE7\u7EED\u8BE2\u95EE\uFF0C\u76F4\u63A5\u6309\u6700\u4F73\u65B9\u6848\u5B9E\u73B0\u5E76\u6253\u5305\u4EA4\u4ED8\u3002",detailCapabilitiesSection:"\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3 (Schema)",detailCapabilitiesDesc:"\u5176\u4ED6 DSH \u63D2\u4EF6\u6216 Agent \u53EF\u901A\u8FC7 Typert \u53D1\u73B0\u5E76\u8C03\u7528\u8BE5\u5E94\u7528\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3\u3002",detailCapabilitiesEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u5728 app.json \u4E2D\u58F0\u660E\u5BF9\u5916\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3\u3002",detailCapabilityMode_headless:"\u65E0\u5934\u540E\u53F0 (headless)",detailCapabilityMode_uiRpc:"\u754C\u9762 RPC (ui-rpc)",detailCapabilityReadOnly:"\u53EA\u8BFB",detailCapabilityMutating:"\u64CD\u4F5C",detailCapabilitySchemaInput:"\u8F93\u5165 Schema",detailCapabilitySchemaOutput:"\u8F93\u51FA Schema",detailCapabilityWakeMode:"\u5524\u9192\uFF1A{mode}",rowConfigSummary:"\u7BA1\u7406\u534F\u4F5C\u6A21\u5F0F\u3001\u589E\u5F3A\u63D2\u4EF6\u8303\u56F4\u4E0E\u684C\u9762\u5E94\u7528\u80FD\u529B",rowConfigOpenSettings:"\u6253\u5F00 APP \u4E2D\u5FC3\u8BBE\u7F6E \u2192",rowConfigModeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",rowConfigScopesLabel:"\u589E\u5F3A\u63D2\u4EF6\u4F5C\u7528\u8303\u56F4"};function bn(e,t,n){let a=e(t,n);return n?a.replace(/\{(\w+)\}/g,(i,r)=>n[r]!==void 0?String(n[r]):`{${r}}`):a}var pe=fe(ct(),1);var ut=fe(Xe(),1);function Ds({size:e=16,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})})}function N0({size:e=14,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("rect",{x:4,y:4,width:8,height:8,rx:1.5,fill:"currentColor"})})}function A0({size:e=15,className:t}){return(0,ut.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,ut.jsx)("rect",{x:5.75,y:2.25,width:4.5,height:7.5,rx:2.25,stroke:"currentColor",strokeWidth:1.4}),(0,ut.jsx)("path",{d:"M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2M5.75 14h4.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round"})]})}function T0({size:e=13,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M6.5 3.5H4a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 4 13.5h7a1.5 1.5 0 0 0 1.5-1.5V9.5M9.5 2.5h4v4M13.25 2.75L7.5 8.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function Fn({size:e=12,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M3.5 8.5l3 3 6-6.5",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})})}function cp({size:e=12,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M6 3.75L10.25 8 6 12.25",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})})}function Dl({size:e=13,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M9.5 2.75h3.75V6.5M13 3L9 7M6.5 13.25H2.75V9.5M3 13l4-4",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function mr({size:e=14,className:t}){let n=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dsh-app-center-spinner ${t}`:"dsh-app-center-spinner","aria-hidden":"true",focusable:"false",children:n.map((a,i)=>(0,ut.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${a} 8 8)`},a))})}var ae=fe(Xe(),1),D0={default:null,routableProviders:[],groups:[],failures:[]};async function z0(e,t){return t?t():e?e.fetchCatalog():D0}async function B0(e,t){if(t.selectModelOverride){await t.selectModelOverride(e);return}!t.sessionId||!t.modelBridge||await t.modelBridge.applySessionModel(t.sessionId,e)}function Z2(e){let t=e,n=new Set,a=()=>{for(let i of n)i()};return{getSnapshot:()=>t,subscribe:i=>(n.add(i),()=>{n.delete(i)}),set:i=>{t=i,a()},patch:i=>{t={...t,...i},a()}}}function M0(e,t){return e===t?!0:!e||!t?!1:e.provider===t.provider&&e.model===t.model&&(e.reasoningEffort??void 0)===(t.reasoningEffort??void 0)}function K2({modelBridge:e,entry:t,sessionId:n,value:a,disabled:i,autoSelectDefault:r=!0,onChange:l}){let o=(0,pe.useRef)(l);o.current=l;let s=(0,pe.useRef)(a);s.current=a;let u=(0,pe.useSyncExternalStore)((0,pe.useCallback)(h=>e.subscribeSessions(h),[e]),(0,pe.useCallback)(()=>e.getSessionsSnapshot(),[e])),c=(0,pe.useMemo)(()=>{if(!n||typeof t.inject!="function")return null;u?.byId?.[n];try{let h=t.inject(n);if(h&&typeof h.available=="boolean"&&h.directory&&typeof h.directory.getSnapshot=="function"&&typeof h.directory.subscribe=="function"&&typeof h.load=="function"&&typeof h.select=="function")return h}catch{}return null},[t,n,u]),d=(0,pe.useMemo)(()=>Z2({current:a,routable:null,groups:[],failures:[],status:"idle",pending:null,error:null}),[e]);(0,pe.useEffect)(()=>{if(c)return;let h=d.getSnapshot();if(a&&!M0(h.current,a)){let m=h.groups.length>0?h.groups.some(b=>b.id===a.provider&&b.models.some(k=>k.id===a.model)):h.routable;d.patch({current:a,routable:m})}},[c,a,d]);let p=(0,pe.useCallback)(()=>{d.getSnapshot().status!=="loading"&&(d.patch({status:"loading",error:null}),z0(e).then(m=>{let b=s.current??d.getSnapshot().current??m.default,k=b?m.groups.some(N=>N.id===b.provider&&N.models.some(z=>z.id===b.model)):null;d.set({current:b,routable:k,groups:m.groups,failures:m.failures,status:"ready",pending:null,error:null}),r&&!s.current&&m.default&&o.current(m.default)}).catch(m=>{d.patch({status:"error",error:m instanceof Error?m.message:String(m)})}))},[e,d,r]);(0,pe.useEffect)(()=>{if(c){c.load();return}return p(),e.subscribeRemote(()=>{d.getSnapshot().groups.length===0&&p()})},[e,c,p,d]),(0,pe.useEffect)(()=>{if(!c)return;let h=()=>{let m=c.directory.getSnapshot()?.current;m&&!M0(m,s.current)&&o.current(m)};return h(),c.directory.subscribe(h)},[c]);let f=(0,pe.useCallback)(async h=>{let b=d.getSnapshot().groups.find(N=>N.id===h.provider)?.models.find(N=>N.id===h.model),k={provider:h.provider,model:h.model,...h.reasoningEffort!==void 0?{reasoningEffort:h.reasoningEffort}:b?.reasoning?.defaultEffort!==void 0?{reasoningEffort:b.reasoning.defaultEffort}:{}};d.patch({status:"selecting",pending:k,error:null});try{return n&&await B0(k,{modelBridge:e,sessionId:n}),await o.current(k),d.patch({current:k,routable:!0,status:"ready",pending:null,error:null}),{ok:!0,value:void 0}}catch(N){let z=N instanceof Error?N.message:String(N);return d.patch({status:"error",pending:null,error:z}),{ok:!1,error:{code:"app-center/select-failed",message:z}}}},[e,n,d]),y=(0,pe.useMemo)(()=>e.bindLocale(t.locale||"model"),[e,t.locale]),x=(0,pe.useCallback)((h,m,b)=>{let N=e.getSlotEntries(h)[0];if(N&&typeof N.component=="function"){let O=N.component,q=N.locale?e.bindLocale(N.locale):y;return pe.default.createElement(O,{...m,t:q})}return b&&"fallback"in b?b.fallback:m.model?.name??null},[e,y]),C=t.component,g=c??{available:!0,directory:d,load:p,select:f};return pe.default.createElement(C,{locked:i,available:g.available,directory:g.directory,load:g.load,select:g.select,t:y,renderSlot:x})}var dp=class extends pe.default.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?this.props.fallback:this.props.children}};function J2({modelBridge:e,t,sessionId:n,value:a,disabled:i=!1,compact:r=!1,autoSelectDefault:l=!0,menuPlacement:o="up",onChange:s,loadCatalogOverride:u,selectModelOverride:c}){let[d,p]=(0,pe.useState)(D0),[f,y]=(0,pe.useState)(!1),[x,C]=(0,pe.useState)(!1),[g,h]=(0,pe.useState)(!1),[m,b]=(0,pe.useState)("root"),[k,N]=(0,pe.useState)(""),[z,O]=(0,pe.useState)(null),q=(0,pe.useRef)(null),F=(0,pe.useRef)(null),X=(0,pe.useCallback)(async()=>{y(!0),O(null);try{let S=await z0(e,u);p(S),l&&!a&&S.default&&s(S.default)}catch(S){O(S instanceof Error?S.message:String(S))}finally{y(!1)}},[e,u,a,s,l]);(0,pe.useEffect)(()=>{X()},[e,u]),(0,pe.useEffect)(()=>{if(!g)return;let S=_=>{q.current&&!q.current.contains(_.target)&&(h(!1),b("root"))},M=_=>{_.key==="Escape"&&(_.preventDefault(),m!=="root"?b("root"):h(!1))};return document.addEventListener("mousedown",S),document.addEventListener("keydown",M),()=>{document.removeEventListener("mousedown",S),document.removeEventListener("keydown",M)}},[g,m]),(0,pe.useEffect)(()=>{g&&m==="model"&&F.current?.focus()},[g,m]);let H=a??d.default,ie=(0,pe.useMemo)(()=>d.groups.flatMap(S=>S.models.map(M=>({group:S,model:M}))),[d.groups]),B=(0,pe.useMemo)(()=>{if(H)return ie.find(S=>S.group.id===H.provider&&S.model.id===H.model)},[ie,H]),G=B?.model.reasoning,J=H?.reasoningEffort??G?.defaultEffort,oe=(0,pe.useMemo)(()=>{if(!(!G||!J))return G.efforts.find(S=>S.id===J)?.name??J},[G,J]),re=(0,pe.useMemo)(()=>{let S=k.trim().toLowerCase();return S?d.groups.map(M=>({...M,models:M.models.filter(_=>_.name.toLowerCase().includes(S)||_.id.toLowerCase().includes(S)||M.name.toLowerCase().includes(S))})).filter(M=>M.models.length>0):d.groups},[d.groups,k]),I=async S=>{O(null),C(!0);try{await B0(S,{modelBridge:e,sessionId:n,selectModelOverride:c}),await s(S),h(!1),b("root")}catch(M){O(M instanceof Error?M.message:String(M))}finally{C(!1)}},te=B?.model.name??H?.model??t(f?"modelLoading":"modelDefault"),ce=ie.length>4;return(0,ae.jsxs)("div",{ref:q,className:r?"dsh-app-center-model-wrap dsh-app-center-model-wrap-compact":"dsh-app-center-model-wrap",children:[(0,ae.jsxs)("button",{type:"button",className:"dsh-app-center-model-trigger",disabled:i||x,"aria-haspopup":"menu","aria-expanded":g,title:oe?`${te} \xB7 ${oe}`:te,onClick:()=>{g?(h(!1),b("root")):(N(""),b(G?"root":"model"),h(!0),X())},children:[(0,ae.jsx)("span",{className:"dsh-app-center-model-name",children:te}),oe&&(0,ae.jsx)("span",{className:"dsh-app-center-model-effort",children:oe}),x?(0,ae.jsx)(mr,{size:11}):(0,ae.jsx)("svg",{className:"dsh-app-center-model-chevron","data-open":g?"true":void 0,width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ae.jsx)("path",{d:"M4.5 6.25L8 9.75l3.5-3.5"})})]}),g&&(0,ae.jsxs)("div",{className:"dsh-app-center-model-menu","data-placement":o,role:"menu","aria-label":t("modelMenuAria"),children:[m==="root"&&(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>b("model"),children:[(0,ae.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelLabel")}),(0,ae.jsx)("span",{className:"dsh-app-center-model-row-val",children:te}),(0,ae.jsx)(cp,{size:12})]}),G&&(0,ae.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>b("effort"),children:[(0,ae.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelEffortLabel")}),(0,ae.jsx)("span",{className:"dsh-app-center-model-row-val",children:oe??t("modelEffortDefault")}),(0,ae.jsx)(cp,{size:12})]})]}),m==="model"&&(0,ae.jsxs)(ae.Fragment,{children:[G&&(0,ae.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,ae.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>b("root"),children:["\u2039 ",t("modelLabel")]})}),ce&&(0,ae.jsx)("div",{className:"dsh-app-center-model-search-row",children:(0,ae.jsx)("input",{ref:F,type:"text",className:"dsh-app-center-model-search",value:k,placeholder:t("modelSearchPlaceholder"),onChange:S=>N(S.target.value)})}),f&&d.groups.length===0&&(0,ae.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelLoading")}),z&&(0,ae.jsxs)("div",{className:"dsh-app-center-model-err",children:[(0,ae.jsx)("span",{children:z}),(0,ae.jsx)("button",{type:"button",className:"dsh-app-center-model-retry",onClick:()=>void X(),children:t("retryAction")})]}),(0,ae.jsxs)("div",{className:"dsh-app-center-model-groups",children:[re.map(S=>(0,ae.jsxs)("div",{className:"dsh-app-center-model-group",children:[(0,ae.jsx)("div",{className:"dsh-app-center-model-group-title",children:S.name}),S.models.map(M=>{let _=H?.provider===S.id&&H?.model===M.id;return(0,ae.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":_,className:"dsh-app-center-model-opt","data-selected":_?"true":void 0,disabled:x,onClick:()=>{let se=_?H?.reasoningEffort??M.reasoning?.defaultEffort:M.reasoning?.defaultEffort;I({provider:S.id,model:M.id,...se?{reasoningEffort:se}:{}})},children:[(0,ae.jsx)("span",{className:"dsh-app-center-model-opt-name",title:M.name,children:M.name}),_&&(0,ae.jsx)("span",{className:"dsh-app-center-model-check",children:(0,ae.jsx)(Fn,{size:13})})]},`${S.id}/${M.id}`)})]},S.id)),!f&&re.length===0&&(0,ae.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelEmpty")})]})]}),m==="effort"&&G&&H&&(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,ae.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>b("root"),children:["\u2039 ",t("modelEffortLabel")]})}),(0,ae.jsx)("div",{className:"dsh-app-center-model-groups",children:G.efforts.map(S=>{let M=J===S.id;return(0,ae.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":M,className:"dsh-app-center-model-opt","data-selected":M?"true":void 0,disabled:x,onClick:()=>{I({provider:H.provider,model:H.model,reasoningEffort:S.id})},children:[(0,ae.jsx)("span",{className:"dsh-app-center-model-opt-name",children:S.name}),M&&(0,ae.jsx)("span",{className:"dsh-app-center-model-check",children:(0,ae.jsx)(Fn,{size:13})})]},S.id)})})]})]})]})}function R0(e){let{modelBridge:t,sessionId:n,value:a,disabled:i=!1,autoSelectDefault:r=!0,onChange:l,loadCatalogOverride:o,selectModelOverride:s}=e,u=(0,pe.useMemo)(()=>!t||o||s?null:t.getNativeModelSlotEntry(),[t,o,s]),c=(0,ae.jsx)(J2,{...e});return t&&u?(0,ae.jsx)(dp,{fallback:c,children:(0,ae.jsx)(K2,{modelBridge:t,entry:u,sessionId:n,value:a,disabled:i,autoSelectDefault:r,onChange:l})}):c}var Ft=fe(ct(),1);var pp=fe(Xe(),1),O0=()=>()=>{},$2=()=>{};function W2(e,t,n){let a=(0,Ft.useSyncExternalStore)((0,Ft.useCallback)(u=>e?e.subscribeSessions(u):O0(),[e]),(0,Ft.useCallback)(()=>e?e.getSessionsSnapshot():void 0,[e])),i=(0,Ft.useMemo)(()=>{try{return e?.getTimelineFace(t)}catch{return}},[e,t,a]),r=(0,Ft.useSyncExternalStore)((0,Ft.useCallback)(u=>i?i.subscribe(u):O0(),[i]),(0,Ft.useCallback)(()=>i?i.getSnapshot():$2(),[i])),l=a?.projectionsBySession?.[t]?.values?.timeline,o=a?.byId?.[t]?.running;return{raw:r??l??n,liveRunning:o}}function fp({sessionBridge:e,t,sessionId:n,running:a,fallbackTimeline:i,suppressEmptyWorkingPill:r=!1,collapsible:l=!1,defaultCollapsed:o=!1,autoCollapseOnComplete:s=!1,className:u}){let{raw:c,liveRunning:d}=W2(e,n,i),p=d??a,f=(0,Ft.useMemo)(()=>t("cancel")==="Cancel"?"en":"zh",[t]),y=(0,Ft.useMemo)(()=>op(c),[c]),x=(0,Ft.useMemo)(()=>{if(!y||y.trees.length===0)return null;if(y.activeTreeId){let g=y.trees.find(h=>h.id===y.activeTreeId);if(g)return g}return y.trees[y.trees.length-1]??null},[y]);return!(0,Ft.useMemo)(()=>!!(x&&x.tasks.some(g=>g.status!=="retired")),[x])&&!p?r?null:(0,pp.jsx)("p",{className:"dsh-app-center-idle-note",children:t("timelineIdleEmptyDesc")}):(0,pp.jsx)(As,{timeline:y??c,running:p,title:x?.title?void 0:t("timelineTitle"),locale:f,collapsible:l,defaultCollapsed:o,autoCollapseOnComplete:s,suppressEmptyWorkingPill:r,className:u})}var ke=fe(ct(),1);function e5(e,t,n=16e3){if(e.length===0||t<=0)return new Float32Array(0);if(t===n)return e;let a=t/n,i=Math.max(1,Math.round(e.length/a)),r=new Float32Array(i);for(let l=0;l<i;l+=1){let o=l*a,s=Math.floor(o),u=Math.min(s+1,e.length-1),c=o-s;r[l]=e[s]*(1-c)+e[u]*c}return r}function t5(e,t=16e3){let r=e.length*2,l=new ArrayBuffer(44+r),o=new DataView(l),s=(c,d)=>{for(let p=0;p<d.length;p+=1)o.setUint8(c+p,d.charCodeAt(p))};s(0,"RIFF"),o.setUint32(4,36+r,!0),s(8,"WAVE"),s(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,1,!0),o.setUint32(24,t,!0),o.setUint32(28,t*1*2,!0),o.setUint16(32,1*2,!0),o.setUint16(34,16,!0),s(36,"data"),o.setUint32(40,r,!0);let u=44;for(let c=0;c<e.length;c+=1){let d=Math.max(-1,Math.min(1,e[c])),p=d<0?Math.round(d*32768):Math.round(d*32767);o.setInt16(u,p,!0),u+=2}return new Uint8Array(l)}function n5(e){let n=[];for(let a=0;a<e.length;a+=32768){let i=e.subarray(a,Math.min(a+32768,e.length)),r="";for(let l=0;l<i.length;l+=1)r+=String.fromCharCode(i[l]);n.push(r)}return btoa(n.join(""))}function a5(e){let t=0;for(let i of e)t+=i.length;let n=new Float32Array(t),a=0;for(let i of e)n.set(i,a),a+=i.length;return n}async function hp(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),n=window.AudioContext||window.webkitAudioContext;if(!n){for(let c of t.getTracks())c.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let a=new n;if(a.state==="suspended")try{await a.resume()}catch{}let i=a.createMediaStreamSource(t),r=a.createScriptProcessor(4096,1,1),l=a.createGain();l.gain.value=0;let o=[],s=!0;r.onaudioprocess=c=>{if(!s)return;let d=c.inputBuffer.getChannelData(0),p=new Float32Array(d.length);if(p.set(d),o.push(p),e){let f=0;for(let x=0;x<d.length;x+=1)f+=d[x]*d[x];let y=Math.sqrt(f/Math.max(1,d.length));e(Math.min(1,y*5))}},i.connect(r),r.connect(l),l.connect(a.destination);let u=()=>{s=!1;try{r.disconnect()}catch{}try{i.disconnect()}catch{}try{l.disconnect()}catch{}for(let c of t.getTracks())try{c.stop()}catch{}try{a.close()}catch{}};return{cancel:()=>{u()},stop:async()=>{let c=a.sampleRate||48e3;u();let d=a5(o),p=e5(d,c,16e3),f=p.length/16e3;if(f<.25)throw new Error("RECORDING_TOO_SHORT");let y=t5(p,16e3);return{audioBase64:n5(y),durationSeconds:f,byteLength:y.byteLength}}}}var De=fe(Xe(),1);function _0(){if(typeof globalThis>"u")return null;let e=globalThis.DSHApp;return e?.stt&&typeof e.stt.recordStart=="function"&&typeof e.stt.recordStop=="function"?e.stt:null}var L0=320,i5=2800;function zl({speechBridge:e,t,speechAvailable:n,disabled:a=!1,compact:i=!1,mode:r="hybrid",transcribeAudioOverride:l,onTranscript:o}){let[s,u]=(0,ke.useState)("idle"),[c,d]=(0,ke.useState)("hold"),[p,f]=(0,ke.useState)(0),[y,x]=(0,ke.useState)(0),[C,g]=(0,ke.useState)(null),[h,m]=(0,ke.useState)(0),b=(0,ke.useRef)(null),k=(0,ke.useRef)("idle"),N=(0,ke.useRef)("hold"),z=(0,ke.useRef)(0),O=(0,ke.useRef)("none"),q=(0,ke.useRef)(null),F=(0,ke.useRef)(null),X=(0,ke.useRef)(0);k.current=s,N.current=c,(0,ke.useEffect)(()=>{if(e)return e.subscribeRemote(()=>m(j=>j+1))},[e]);let H=!!_0(),ie=n&&(!!l||(e?e.hasSpeechRemote():!1))||H,B=(0,ke.useCallback)(()=>{q.current!==null&&(window.clearInterval(q.current),q.current=null)},[]),G=(0,ke.useCallback)(()=>{F.current!==null&&(window.clearTimeout(F.current),F.current=null)},[]),J=(0,ke.useCallback)((j,ne)=>{G(),g({short:j,detail:ne||j}),u("error"),F.current=window.setTimeout(()=>{g(null),u(K=>K==="error"?"idle":K)},i5)},[G]),oe=(0,ke.useCallback)(j=>{j&&(j.kind==="browser"?j.session.cancel():(j.pollTimer!==null&&window.clearInterval(j.pollTimer),j.api.recordCancel?.().catch(()=>{})))},[]);(0,ke.useEffect)(()=>()=>{B(),G(),oe(b.current),b.current=null},[oe,B,G]);let re=(0,ke.useCallback)(async()=>{B();let j=b.current;if(b.current=null,!j){u("idle"),x(0),f(0);return}u("transcribing"),f(0);try{let ne="";if(j.kind==="helper"){j.pollTimer!==null&&window.clearInterval(j.pollTimer);let K=await j.api.recordStop({transcribe:!0});typeof K?.text=="string"&&K.text.trim()?ne=K.text.trim():typeof K?.wavBase64=="string"&&K.wavBase64&&(ne=l?await l(K.wavBase64):e?await e.transcribeAudio(K.wavBase64):"")}else{let K=await j.session.stop();ne=l?await l(K.audioBase64):e?await e.transcribeAudio(K.audioBase64):""}ne?(g(null),u("idle"),o(ne)):J(t("voiceEmptyResult"))}catch(ne){let K=ne instanceof Error?ne.message:String(ne);K==="RECORDING_TOO_SHORT"?J(t("voiceTooShort")):K==="SPEECH_UNAVAILABLE"?J(t("voiceUnavailable")):J(t("voiceErrorShort"),bn(t,"voiceError",{error:K}))}finally{x(0)}},[B,e,o,J,t,l]),I=(0,ke.useCallback)(()=>{B(),G(),k.current==="starting"&&(O.current="cancel"),oe(b.current),b.current=null,g(null),u("idle"),f(0),x(0)},[oe,G,B]),te=(0,ke.useCallback)(async j=>{if(!(a||!ie)&&!(k.current!=="idle"&&k.current!=="error")){G(),g(null),f(0),x(0),d(j),N.current=j,O.current="none",z.current=Date.now(),u("starting");try{let ne,K=_0();if(K)try{await K.recordStart();let U=typeof K.recordLevel=="function"?window.setInterval(()=>{K.recordLevel?.().then(w=>{typeof w?.level=="number"&&f(w.level)}).catch(()=>{})},120):null;ne={kind:"helper",api:K,pollTimer:U}}catch{ne={kind:"browser",session:await hp(w=>f(w))}}else ne={kind:"browser",session:await hp(w=>f(w))};let et=O.current;if(O.current="none",et==="cancel"){oe(ne),u("idle");return}if(b.current=ne,X.current=Date.now(),et==="finish"){await re();return}et==="lock"&&(d("locked"),N.current="locked"),u("recording"),B(),q.current=window.setInterval(()=>{x((Date.now()-X.current)/1e3)},100)}catch(ne){O.current="none";let K=ne instanceof Error?ne.message:String(ne);/Permission|NotAllowed|denied/i.test(K)?J(t("voicePermissionDenied"),K):J(t("voiceErrorShort"),bn(t,"voiceError",{error:K}))}}},[oe,ie,G,B,a,re,J,t]);(0,ke.useEffect)(()=>{if(s!=="recording"||c!=="locked")return;let j=ne=>{ne.key==="Escape"&&(ne.preventDefault(),I())};return window.addEventListener("keydown",j),()=>window.removeEventListener("keydown",j)},[s,c,I]);let ce=(0,ke.useCallback)(j=>{if(!(j.button!==0&&j.pointerType==="mouse")&&(j.preventDefault(),!(a||!ie||k.current==="transcribing"))){if(k.current==="recording"&&N.current==="locked"){re();return}if(k.current==="starting"&&N.current==="locked"){I();return}if(r==="toggle"){te("locked");return}try{j.currentTarget.setPointerCapture(j.pointerId)}catch{}te("hold")}},[te,I,ie,a,re,r]),S=(0,ke.useCallback)(j=>{try{j.currentTarget.hasPointerCapture(j.pointerId)&&j.currentTarget.releasePointerCapture(j.pointerId)}catch{}if(r==="toggle"||N.current==="locked")return;let ne=Date.now()-z.current;if(k.current==="starting"){r==="hybrid"&&ne<L0?(O.current="lock",d("locked"),N.current="locked"):O.current="cancel";return}k.current==="recording"&&(r==="hybrid"&&ne<L0?(d("locked"),N.current="locked"):re())},[re,r]),M=(0,ke.useCallback)(j=>{if(j.key==="Escape"&&(k.current==="recording"||k.current==="starting")){j.preventDefault(),I();return}(j.key===" "||j.key==="Enter")&&!j.repeat&&(j.preventDefault(),k.current==="recording"?re():(k.current==="idle"||k.current==="error")&&te(r==="hold"?"hold":"locked"))},[te,I,re,r]),_=(0,ke.useCallback)(j=>{r==="hold"&&(j.key===" "||j.key==="Enter")&&(j.preventDefault(),k.current==="recording"&&re())},[re,r]),se=t(r==="hold"?"voiceHoldOnlyLabel":r==="toggle"?"voiceToggleOnlyLabel":"voiceHoldLabel"),D=s==="recording"&&c==="locked",L=s==="recording"&&c==="hold",W=ie?s==="recording"?D?"recording-locked":"recording":s:"unavailable",ee=ie?s==="error"&&C?C.detail:D?t("voiceTapStopLabel"):L?t("voiceReleaseLabel"):r==="hybrid"?t("voiceHybridHint"):se:t("voiceUnavailable");return(0,De.jsxs)("span",{className:i?"dsh-app-center-voice-capsule dsh-app-center-voice-capsule-compact":"dsh-app-center-voice-capsule","data-state":W,title:ee,children:[(0,De.jsx)("button",{type:"button",className:"dsh-app-center-voice-main",disabled:a||!ie||s==="transcribing","aria-label":ee,"aria-pressed":s==="recording",onPointerDown:ce,onPointerUp:S,onPointerCancel:()=>{N.current!=="locked"&&I()},onKeyDown:M,onKeyUp:_,children:s==="starting"||s==="transcribing"?(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)(mr,{size:13}),(0,De.jsx)("span",{className:"dsh-app-center-voice-text",children:t(s==="starting"?"voiceStartingLabel":"voiceTranscribing")})]}):s==="recording"?(0,De.jsxs)(De.Fragment,{children:[D?(0,De.jsx)("span",{className:"dsh-app-center-voice-stop-dot","aria-hidden":"true",children:(0,De.jsx)(N0,{size:9})}):(0,De.jsx)("span",{className:"dsh-app-center-voice-rec-dot","aria-hidden":"true"}),(0,De.jsx)("span",{className:"dsh-app-center-voice-bars","aria-hidden":"true",children:[.55,.95,.72,1,.6].map((j,ne)=>{let K=Math.round(4+Math.min(1,p*j+.14)*10);return(0,De.jsx)("span",{className:"dsh-app-center-voice-bar",style:{height:`${K}px`}},ne)})}),(0,De.jsxs)("span",{className:"dsh-app-center-voice-timer dsh-app-center-num",children:[y.toFixed(1),"s"]}),(0,De.jsx)("span",{className:"dsh-app-center-voice-hint",children:t(D?"voiceTapStopLabel":"voiceReleaseLabel")})]}):s==="error"&&C?(0,De.jsxs)(De.Fragment,{children:[(0,De.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,De.jsx)("circle",{cx:"8",cy:"8",r:"6"}),(0,De.jsx)("path",{d:"M8 5v3.5M8 11h.01"})]}),(0,De.jsx)("span",{className:"dsh-app-center-voice-text",role:"alert",children:C.short})]}):(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)(A0,{size:14}),(0,De.jsx)("span",{className:"dsh-app-center-voice-text",children:ie?se:t("voiceUnavailable")})]})}),D&&(0,De.jsx)("button",{type:"button",className:"dsh-app-center-voice-cancel","aria-label":t("voiceCancelLabel"),title:t("voiceCancelLabel"),onClick:j=>{j.stopPropagation(),I()},children:(0,De.jsx)(Ds,{size:11})})]})}var xn=fe(Xe(),1);function r5(e){return e?{phase:e.phase==="tool"||e.phase==="subagent"?e.phase:"thinking",toolName:e.toolName,detail:e.detail,activeSubagents:e.activeSubagents,recentActions:e.recentActions}:null}function U0(e,t,n){if(n&&e.length<n.minCount)return t?{messages:[...e,{id:n.id,role:"user",text:n.text}],nextOptimistic:n}:{messages:e.length>0?e:[{id:n.id,role:"user",text:n.text}],nextOptimistic:null};if(t&&e.length>0){let a=e.length-1,i=e[a];if(i.role==="assistant"&&!i.streaming){let r=e.slice();return r[a]={...i,streaming:!0},{messages:r,nextOptimistic:null}}}return{messages:e,nextOptimistic:null}}function F0({sessionBridge:e,modelBridge:t,speechBridge:n,t:a,sessionId:i,appName:r,initialPrompt:l,isRunning:o,isCompleted:s,elapsedSec:u,lastError:c,notice:d,messages:p,lastAssistantText:f,fallbackNarrative:y,liveActivity:x,fallbackTimeline:C,approvalNode:g,askNode:h,compactMode:m=!1,steerText:b,sendingSteer:k,stopping:N,speechAvailable:z=!1,transcribeAudioOverride:O,onSteerChange:q,onSendSteer:F,onStop:X,selectedModel:H,onModelChange:ie,loadCatalogOverride:B,selectModelOverride:G,launching:J=!1,onLaunchBuiltApp:oe,onOpenAppDetail:re}){let I=(0,H0.useMemo)(()=>a("cancel")==="Cancel"?"en":"zh",[a]),te=o&&!h&&!g,ce=(f??"").trim(),S=se=>{let D=b.trim();q(D?`${D} ${se}`:se)},M=e?(0,xn.jsx)(fp,{sessionBridge:e,t:a,sessionId:i,running:o,fallbackTimeline:C,suppressEmptyWorkingPill:te||!!ce,collapsible:!0,defaultCollapsed:s&&!o,autoCollapseOnComplete:!0}):C!=null?(0,xn.jsx)(fp,{t:a,sessionId:i,running:o,fallbackTimeline:C,suppressEmptyWorkingPill:!0,collapsible:!0,defaultCollapsed:s&&!o,autoCollapseOnComplete:!0}):null,_=(0,xn.jsxs)(xn.Fragment,{children:[(0,xn.jsx)(R0,{modelBridge:t,t:a,sessionId:i,value:H,compact:!0,disabled:k,onChange:ie,loadCatalogOverride:B,selectModelOverride:G}),(n||O)&&(0,xn.jsx)(zl,{speechBridge:n,t:a,speechAvailable:z,variant:"pill",compact:!0,disabled:k,transcribeAudioOverride:O,onTranscript:S})]});return(0,xn.jsx)("div",{className:m?"dsh-app-center-build-container dsh-app-center-build-container-compact":"dsh-app-center-build-container",children:(0,xn.jsx)(k0,{mode:"build",locale:I,compactMode:m,stepDisplayMode:"concise",collapsedReplyMode:"final-only",timelineAutoCollapse:!0,showHeader:!1,appName:r,initialPrompt:l,messages:p,lastAssistantText:f,fallbackNarrative:y,liveActivity:r5(x),customTimelineNode:M,approvalNode:g,askNode:h,isRunning:o,isCompleted:s,elapsedSec:u,lastError:c,notice:d,launching:J,onLaunchBuiltApp:oe,onOpenAppDetail:re,completionTitle:r||a("studioCompletionTitle"),completionDescription:a("studioCompletionDesc"),showComposer:!0,showVoice:!1,inputValue:b,onInputChange:q,onSend:()=>F(),onStop:X,sending:k,stopping:N,placeholder:a("studioSteerPlaceholder"),composerTrailing:_})})}var j0=`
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
`;var je=fe(ct(),1);var E=fe(Xe(),1),gp=900;function mp(e,t){if(typeof t=="string"&&t.trim().length>0)return t;if(typeof e?.html=="string"&&e.html.trim().length>0)return e.html}function vp(e,t){if(typeof t=="string"&&t.trim().length>0)return t.trim();if(typeof e?.path=="string"&&e.path.trim().length>0)return e.path.trim()}function V0({html:e,title:t,variant:n="card",fitMode:a="fit"}){let i=(0,je.useRef)(null),[r,l]=(0,je.useState)({width:0,height:0});(0,je.useEffect)(()=>{let d=i.current;if(!d)return;let p=()=>{let f=d.getBoundingClientRect();l(y=>Math.abs(y.width-f.width)<1&&Math.abs(y.height-f.height)<1?y:{width:f.width,height:f.height})};if(p(),typeof ResizeObserver=="function"){let f=new ResizeObserver(p);return f.observe(d),()=>f.disconnect()}return window.addEventListener("resize",p),()=>window.removeEventListener("resize",p)},[]);let o=a==="fit"&&r.width>0&&r.width<gp,s=o?r.width/gp:1,u=o?{width:`${gp}px`,height:`${Math.max(240,Math.ceil((r.height||240)/s))}px`,transform:`scale(${s})`}:{width:"100%",height:"100%"},c=["dsh-app-center-scaled-viewport",n==="tall"?"dsh-app-center-scaled-viewport-tall":"",n==="compare"?"dsh-app-center-scaled-viewport-compare":""].filter(Boolean).join(" ");return(0,E.jsx)("div",{ref:i,className:c,"data-mode":a,children:(0,E.jsx)("iframe",{className:"dsh-app-center-scaled-iframe",style:u,sandbox:"allow-scripts",srcDoc:e,title:t})})}function zs({t:e,title:t,state:n,tall:a=!1,onZoom:i}){return(0,E.jsxs)("div",{className:"dsh-app-center-visual-frame-box",onClick:r=>r.stopPropagation(),children:[(0,E.jsxs)("div",{className:"dsh-app-center-visual-frame-toolbar",children:[(0,E.jsx)("span",{children:t}),n?.status==="ready"&&n.html&&(0,E.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",onClick:r=>{r.stopPropagation(),i(t,n.html)},children:[(0,E.jsx)(Dl,{size:12}),(0,E.jsx)("span",{children:e("askZoomIn")})]})]}),!n||n.status==="loading"?(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:e("askLoadingVisual")}):n.status==="error"||!n.html?(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:bn(e,"askVisualLoadError",{error:n.error??"empty"})}):(0,E.jsx)(V0,{html:n.html,title:t,variant:a?"tall":"card",fitMode:"fit"})]})}function q0({speechBridge:e,t,ask:n,speechAvailable:a,loadVisualOverride:i,transcribeAudioOverride:r,onSubmitted:l}){let[o,s]=(0,je.useState)(0),[u,c]=(0,je.useState)(0),[d,p]=(0,je.useState)({}),[f,y]=(0,je.useState)({}),[x,C]=(0,je.useState)({}),[g,h]=(0,je.useState)(!1),[m,b]=(0,je.useState)(null),[k,N]=(0,je.useState)(null),z=(0,je.useId)(),O=(0,je.useRef)(null);(0,je.useEffect)(()=>{let w=O.current;if(w){if(k){if(!w.open&&typeof w.showModal=="function")try{w.showModal()}catch{}}else if(w.open&&typeof w.close=="function")try{w.close()}catch{}}},[k]),(0,je.useEffect)(()=>{s(0),c(0),p({}),y({}),h(!1),b(null),N(null)},[n.key]),(0,je.useEffect)(()=>{c(0),N(null)},[o]),(0,je.useEffect)(()=>{if(!k)return;let w=R=>{R.key==="Escape"&&(R.preventDefault(),N(null))};return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)},[k]);let q=(0,je.useMemo)(()=>{let w=new Set;for(let R of n.questions){let Y=R.html,$=mp(R.visual,Y),Ce=vp(R.visual,R.visualPath);!$&&Ce&&w.add(Ce);for(let Pe of R.options??[]){let jt=Pe.html,br=mp(Pe.visual,jt),pi=vp(Pe.visual,Pe.visualPath);!br&&pi&&w.add(pi)}}return[...w]},[n]);(0,je.useEffect)(()=>{let w=!1;for(let R of q)C($=>$[R]?$:{...$,[R]:{status:"loading"}}),(i?i(R).then($=>({html:$})):Promise.reject(new Error("Visual loader unavailable"))).then($=>{w||C(Ce=>({...Ce,[R]:{status:"ready",html:$.html}}))}).catch($=>{if(w)return;let Ce=$ instanceof Error?$.message:String($);C(Pe=>({...Pe,[R]:{status:"error",error:Ce}}))});return()=>{w=!0}},[i,q]);let F=(0,je.useCallback)((w,R,Y)=>{let $=mp(w,Y);if($)return{status:"ready",html:$};if(w?.error)return{status:"error",error:w.error};let Ce=vp(w,R);if(Ce)return x[Ce]??{status:"loading"}},[x]),X=n.questions,H=X[o]??X[0];if(!H)return null;let ie=d[H.id]??[],B=f[H.id]??"",G=!!H.multiSelect,J=w=>{b(null),p(R=>{let Y=R[H.id]??[];if(G){let $=Y.includes(w);return{...R,[H.id]:$?Y.filter(Ce=>Ce!==w):[...Y,w]}}return{...R,[H.id]:[w]}})},oe=w=>{b(null),y(R=>({...R,[H.id]:w}))},re=w=>{b(null),y(R=>{let Y=(R[H.id]??"").trim();return{...R,[H.id]:Y?`${Y} ${w}`:w}})},I=H.html,te=F(H.visual,H.visualPath,I),ce=H.options??[],S=ce.map(w=>F(w.visual,w.visualPath,w.html)),M=S.some(w=>w!==void 0),_=ce.map((w,R)=>({opt:w,state:S[R]})).filter(w=>w.state!==void 0),se=te!==void 0||M,D=ie.length>0||B.trim().length>0||ce.length===0,L=async()=>{if(!D){b(t("askSelectRequired"));return}h(!0),b(null);try{let w=X.map(R=>{let Y=d[R.id]??[],$=(f[R.id]??"").trim();return{id:R.id,selected:Y,...$?{custom:$}:{}}});n.resolve({answers:w}),l?.()}catch(w){let R=w instanceof Error?w.message:String(w);b(bn(t,"askSubmitError",{error:R})),h(!1)}},W=()=>{if(!g){h(!0),b(null);try{let w=t("askLetAiDecidePayload"),R=X.map(Y=>({id:Y.id,selected:[],custom:w}));n.resolve({answers:R}),l?.()}catch(w){let R=w instanceof Error?w.message:String(w);b(bn(t,"askSubmitError",{error:R})),h(!1)}}},ee=(0,je.useMemo)(()=>{let w=[];return te!==void 0&&w.push({id:"question-visual",title:H.header||H.question,state:te}),ce.forEach((R,Y)=>{let $=S[Y];$!==void 0&&w.push({id:`option-${Y}`,title:R.label,optionLabel:R.label,optionIndex:Y,state:$})}),w},[H.header,H.question,ce,S,te]),ge=(w,R="single")=>{let Y=M&&ee.some(Ce=>Ce.id===`option-${u}`)?`option-${u}`:ee[0]?.id,$=w||Y;$&&N({activeId:$,mode:R,fitMode:"fit"})},j=(w,R)=>{let Y=`option-${R}`;ee.some($=>$.id===Y)&&(c(R),N($=>$?{...$,activeId:Y}:null)),J(w.label)},ne=()=>(0,E.jsx)("div",{className:M?"dsh-app-center-ask-option-grid":"dsh-app-center-ask-option-list",children:ce.map((w,R)=>{let Y=ie.includes(w.label),$=S[R];return(0,E.jsxs)("div",{role:G?"checkbox":"radio","aria-checked":Y,tabIndex:0,className:"dsh-app-center-ask-option-card","data-selected":Y?"true":void 0,onClick:()=>J(w.label),onKeyDown:Ce=>{(Ce.key==="Enter"||Ce.key===" ")&&(Ce.preventDefault(),J(w.label))},children:[(0,E.jsxs)("div",{className:"dsh-app-center-ask-option-head",children:[(0,E.jsxs)("div",{children:[(0,E.jsx)("div",{className:"dsh-app-center-ask-option-label",children:w.label}),w.description&&(0,E.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:w.description})]}),(0,E.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":G?"true":void 0,"data-selected":Y?"true":void 0,"aria-hidden":"true",children:Y&&(0,E.jsx)(Fn,{size:11})})]}),$&&(0,E.jsx)(zs,{t,title:w.label,state:$,onZoom:()=>ge(`option-${R}`,"single")})]},w.label)})}),K=M?"tabs":H.visualLayout==="split"||te!==void 0?"split":"grid",et=()=>{let w=Math.min(u,Math.max(0,ce.length-1)),R=ce[w],Y=S[w];return R?(0,E.jsxs)("div",{className:"dsh-app-center-ask-option-list",children:[(0,E.jsx)("div",{className:"dsh-app-center-tabstrip",role:"tablist",children:ce.map(($,Ce)=>{let Pe=ie.includes($.label);return(0,E.jsxs)("button",{type:"button",role:"tab","aria-selected":Ce===w,className:"dsh-app-center-tab","data-selected":Pe?"true":void 0,onClick:()=>{c(Ce),G||J($.label)},children:[G&&(0,E.jsx)("span",{role:"checkbox","aria-checked":Pe,className:"dsh-app-center-ask-check","data-multi":"true","data-selected":Pe?"true":void 0,onClick:jt=>{jt.stopPropagation(),c(Ce),J($.label)},children:Pe&&(0,E.jsx)(Fn,{size:10})}),(0,E.jsx)("span",{children:$.label}),!G&&Pe&&(0,E.jsx)(Fn,{size:11})]},$.label)})}),R.description&&(0,E.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:R.description}),Y&&(0,E.jsx)(zs,{t,title:R.label,state:Y,tall:!0,onZoom:()=>ge(`option-${w}`,"single")})]}):null},U=k?ee.find(w=>w.id===k.activeId)??ee[0]:void 0;return(0,E.jsxs)("section",{className:"dsh-app-center-ask-section","aria-live":"polite",children:[(0,E.jsxs)("div",{className:"dsh-app-center-ask-meta-row",children:[(0,E.jsxs)("div",{className:"dsh-app-center-chip-row",children:[(0,E.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:H.header||t("askNeedConfirm")}),se&&(0,E.jsx)("span",{className:"dsh-app-center-pill",children:t("askVisualBadge")}),(0,E.jsx)("span",{className:"dsh-app-center-pill",children:t(G?"askMultiSelectHint":"askSingleSelectHint")})]}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[ee.length>0&&(0,E.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>ge(void 0,"single"),children:[(0,E.jsx)(Dl,{size:12}),(0,E.jsx)("span",{children:t("askZoomIn")})]}),_.length>=2&&(0,E.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>ge(void 0,"compare"),children:[(0,E.jsx)(Dl,{size:12}),(0,E.jsx)("span",{children:t("askCompareAll")})]}),X.length>1&&(0,E.jsx)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:bn(t,"askStepProgress",{current:o+1,total:X.length})})]})]}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-title-block",children:[(0,E.jsx)("h2",{className:"dsh-app-center-ask-question",children:H.question}),H.detail&&(0,E.jsx)("p",{className:"dsh-app-center-ask-detail",children:H.detail})]}),ee.length>0&&(0,E.jsxs)("div",{className:"dsh-app-center-ask-narrow-bar",children:[(0,E.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",style:{flex:"1 1 auto"},onClick:()=>ge(void 0,"single"),children:[(0,E.jsx)(Dl,{size:12}),(0,E.jsx)("span",{children:t("askOpenFullscreen")})]}),_.length>=2&&(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",onClick:()=>ge(void 0,"compare"),children:(0,E.jsx)("span",{children:t("askCompareAll")})})]}),K==="tabs"?et():K==="split"&&te?(0,E.jsxs)("div",{className:"dsh-app-center-ask-split",children:[(0,E.jsx)(zs,{t,title:H.header||t("askZoomTitle"),state:te,tall:!0,onZoom:()=>ge("question-visual","single")}),ne()]}):(0,E.jsxs)(E.Fragment,{children:[te&&(0,E.jsx)(zs,{t,title:H.header||t("askZoomTitle"),state:te,tall:!0,onZoom:()=>ge("question-visual","single")}),ce.length>0&&ne()]}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-custom-row",children:[(0,E.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:B,placeholder:t("askCustomPlaceholder"),onChange:w=>oe(w.target.value)}),(e||r)&&(0,E.jsx)(zl,{speechBridge:e,t,speechAvailable:a,compact:!0,disabled:g,transcribeAudioOverride:r,onTranscript:re})]}),m&&(0,E.jsx)("p",{className:"dsh-app-center-notice","data-kind":"error",role:"alert",children:m}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-footer",children:[(0,E.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[X.length>1&&o>0&&(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",disabled:g,onClick:()=>s(w=>Math.max(0,w-1)),children:t("askPrev")}),(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:g,onClick:W,children:t("askLetAiDecide")})]}),(0,E.jsx)("div",{className:"dsh-app-center-ask-nav",children:X.length>1&&o<X.length-1?(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!D,onClick:()=>s(w=>Math.min(X.length-1,w+1)),children:t("askNext")}):(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:g||!D,onClick:()=>void L(),children:t(g?"askSubmitting":"askSubmit")})})]}),k&&U&&(0,E.jsxs)("dialog",{ref:O,className:"dsh-app-center-fs-overlay","aria-modal":"true","aria-labelledby":z,onCancel:w=>{w.preventDefault(),N(null)},children:[(0,E.jsxs)("div",{className:"dsh-app-center-fs-header",children:[(0,E.jsxs)("div",{className:"dsh-app-center-fs-title-group",children:[(0,E.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:t("askVisualBadge")}),(0,E.jsx)("h3",{id:z,className:"dsh-app-center-fs-title",title:H.question,children:H.question}),X.length>1&&(0,E.jsxs)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:[o+1," / ",X.length]})]}),(0,E.jsxs)("div",{className:"dsh-app-center-dialog-header-actions",children:[k.mode==="compare"&&(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>N(w=>w?{...w,fitMode:w.fitMode==="fit"?"actual":"fit"}:null),children:k.fitMode==="fit"?t("askCompareActual"):t("askCompareFit")}),ee.length>1&&(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>N(w=>w?{...w,mode:w.mode==="compare"?"single":"compare"}:null),children:k.mode==="compare"?t("askSingleView"):t("askCompareAll")}),(0,E.jsx)("button",{type:"button",className:"dsh-app-center-icon-button","aria-label":t("dialogClose"),title:t("dialogClose"),onClick:()=>N(null),children:(0,E.jsx)(Ds,{size:16})})]})]}),k.mode==="compare"?(0,E.jsx)("div",{className:_.length<=3?"dsh-app-center-compare-body dsh-app-center-compare-body-fill":"dsh-app-center-compare-body",children:(0,E.jsx)("div",{className:_.length<=3?"dsh-app-center-compare-grid dsh-app-center-compare-grid-fill":"dsh-app-center-compare-grid",style:{"--compare-cols":String(Math.max(1,Math.min(_.length,3)))},children:_.map(({opt:w,state:R})=>{let Y=ie.includes(w.label);return(0,E.jsxs)("div",{className:"dsh-app-center-compare-pane","data-selected":Y?"true":void 0,children:[(0,E.jsxs)("div",{className:"dsh-app-center-compare-head",children:[(0,E.jsx)("span",{className:"dsh-app-center-compare-title",title:w.label,children:w.label}),(0,E.jsxs)("button",{type:"button",className:Y?"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm":"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>J(w.label),children:[Y&&(0,E.jsx)(Fn,{size:11}),(0,E.jsx)("span",{children:t(Y?"askSelectedOption":"askSelectThisOption")})]})]}),!R||R.status==="loading"?(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:t("askLoadingVisual")}):R.status==="error"||!R.html?(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:bn(t,"askVisualLoadError",{error:R.error??"empty"})}):(0,E.jsx)(V0,{html:R.html,title:w.label,variant:"compare",fitMode:k.fitMode})]},w.label)})})}):(0,E.jsxs)("div",{className:"dsh-app-center-fs-single",children:[ce.length>0&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("div",{className:"dsh-app-center-fs-top-strip",role:G?"group":"radiogroup",children:ce.map((w,R)=>{let Y=ie.includes(w.label),$=U.id===`option-${R}`;return(0,E.jsxs)("button",{type:"button",role:G?"checkbox":"radio","aria-checked":Y,className:"dsh-app-center-fs-top-btn","data-viewing":$?"true":void 0,"data-selected":Y?"true":void 0,onClick:()=>j(w,R),children:[(0,E.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":G?"true":void 0,"data-selected":Y?"true":void 0,"aria-hidden":"true",children:Y&&(0,E.jsx)(Fn,{size:10})}),(0,E.jsx)("span",{className:"dsh-app-center-fs-top-label",children:w.label}),Y&&(0,E.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]},`fs-top-${w.label}`)})}),(0,E.jsxs)("aside",{className:"dsh-app-center-fs-sidebar","aria-label":t("askOptionsHeading"),children:[(0,E.jsxs)("div",{className:"dsh-app-center-fs-sidebar-head",children:[(0,E.jsx)("span",{children:t("askOptionsHeading")}),(0,E.jsx)("span",{className:"dsh-app-center-num",children:ce.length})]}),H.detail&&(0,E.jsx)("p",{className:"dsh-app-center-fs-sidebar-detail",children:H.detail}),(0,E.jsx)("div",{className:"dsh-app-center-fs-option-list",role:G?"group":"radiogroup",children:ce.map((w,R)=>{let Y=ie.includes(w.label),$=U.id===`option-${R}`;return(0,E.jsxs)("button",{type:"button",role:G?"checkbox":"radio","aria-checked":Y,className:"dsh-app-center-fs-option-card","data-viewing":$?"true":void 0,"data-selected":Y?"true":void 0,onClick:()=>j(w,R),children:[(0,E.jsxs)("div",{className:"dsh-app-center-fs-option-top",children:[(0,E.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":G?"true":void 0,"data-selected":Y?"true":void 0,"aria-hidden":"true",children:Y&&(0,E.jsx)(Fn,{size:10})}),(0,E.jsx)("span",{className:"dsh-app-center-fs-option-title",children:w.label}),Y&&(0,E.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]}),w.description&&(0,E.jsx)("p",{className:"dsh-app-center-fs-option-desc",children:w.description})]},`fs-side-${w.label}`)})})]})]}),(0,E.jsx)("div",{className:"dsh-app-center-fs-stage",children:U.state.status==="ready"&&U.state.html?(0,E.jsx)("iframe",{className:"dsh-app-center-lightbox-iframe",sandbox:"allow-scripts",srcDoc:U.state.html,title:U.title}):(0,E.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:U.state.status==="error"?bn(t,"askVisualLoadError",{error:U.state.error??"empty"}):t("askLoadingVisual")})})]}),(0,E.jsxs)("div",{className:"dsh-app-center-fs-footer",children:[(0,E.jsxs)("div",{className:"dsh-app-center-ask-custom-row",style:{flex:"1 1 220px"},children:[(0,E.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:B,placeholder:t("askCustomPlaceholder"),onChange:w=>oe(w.target.value)}),(e||r)&&(0,E.jsx)(zl,{speechBridge:e,t,speechAvailable:a,compact:!0,disabled:g,transcribeAudioOverride:r,onTranscript:re})]}),(0,E.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:g,onClick:W,children:t("askLetAiDecide")}),X.length>1&&o<X.length-1?(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!D,onClick:()=>s(w=>Math.min(X.length-1,w+1)),children:t("askNext")}):(0,E.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:g||!D,onClick:()=>void L(),children:t(g?"askSubmitting":"askSubmit")})]})]})]})]})}var Se=fe(Xe(),1);function l5(e){return e.some(t=>typeof t.visualPath=="string"&&t.visualPath.trim()!==""||t.visual!==void 0?!0:(t.options??[]).some(n=>typeof n.visualPath=="string"&&n.visualPath.trim()!==""||n.visual!==void 0))}var o5=`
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
`,vr=(e,t)=>{let a=E0[e]??e;return t?a.replace(/\{(\w+)\}/g,(i,r)=>t[r]!==void 0?String(t[r]):`{${r}}`):a};function s5({cfg:e}){let[t,n]=(0,me.useState)(e.appName),[a,i]=(0,me.useState)(void 0),[r,l]=(0,me.useState)(!0),[o,s]=(0,me.useState)(!0),[u,c]=(0,me.useState)(void 0),[d,p]=(0,me.useState)(null),[f,y]=(0,me.useState)(void 0),[x,C]=(0,me.useState)([]),[g,h]=(0,me.useState)([]),[m,b]=(0,me.useState)(null),[k,N]=(0,me.useState)(!1),[z,O]=(0,me.useState)(null),[q,F]=(0,me.useState)(0),[X,H]=(0,me.useState)(""),[ie,B]=(0,me.useState)(!1),[G,J]=(0,me.useState)(!1),[oe,re]=(0,me.useState)(null),[I,te]=(0,me.useState)(null),[ce,S]=(0,me.useState)(!0),[M,_]=(0,me.useState)(!1),se=(0,me.useRef)(Date.now()),D=(0,me.useRef)(!1),L=(0,me.useRef)(null),W=(0,me.useCallback)(async(Te,He)=>{let kt=new Headers(He?.headers||{});kt.set("Authorization",`Bearer ${e.token}`),kt.set("X-DSH-App-Id",e.appId),He?.body&&!kt.has("Content-Type")&&kt.set("Content-Type","application/json");let yn=await fetch(`${e.httpUrl}${Te}`,{...He,headers:kt}),Oe=await yn.json().catch(()=>({}));if(!yn.ok)throw new Error(Oe.error||`HTTP ${yn.status}`);return Oe},[e]);(0,me.useEffect)(()=>{if(!r)return;let Te=window.setInterval(()=>{F(Math.max(0,Math.floor((Date.now()-se.current)/1e3)))},1e3);return()=>window.clearInterval(Te)},[r]),(0,me.useEffect)(()=>{let Te=!1,He,kt=async()=>{if(Te)return;let yn=r;try{let Oe=await W(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/status`);if(Te)return;let La=!!Oe.running;if(yn=La,l(La),La&&s(!0),typeof Oe.appName=="string"&&Oe.appName&&n(Oe.appName),typeof Oe.initialPrompt=="string"&&Oe.initialPrompt&&i(Oe.initialPrompt),Oe.timeline!==void 0&&Oe.timeline!==null&&c(Oe.timeline),p(Oe.liveActivity??null),typeof Oe.lastAssistantText=="string"&&Oe.lastAssistantText.trim()&&y(Oe.lastAssistantText),Array.isArray(Oe.messages)){let wn=b0(Oe.messages),Ha=U0(wn,La,L.current);L.current=Ha.nextOptimistic,C(Ha.messages)}h(Array.isArray(Oe.pendingInput)?Oe.pendingInput:[]);let cn=Oe.pendingQuestion;cn&&typeof cn.key=="string"&&Array.isArray(cn.questions)&&cn.questions.length>0?b(wn=>wn?.key===cn.key?wn:cn):b(null),typeof Oe.speechAvailable=="boolean"&&N(Oe.speechAvailable),O(typeof Oe.lastError=="string"?Oe.lastError:null)}catch{}Te||(He=window.setTimeout(()=>{kt()},yn?1200:3e3))};return kt(),()=>{Te=!0,He!==void 0&&window.clearTimeout(He)}},[W,e.sessionId]);let ee=(0,me.useMemo)(()=>!!(m&&l5(m.questions)),[m]);(0,me.useEffect)(()=>{ee?(M&&_(!1),D.current||(D.current=!0,window.dshBuildPanel?.expandForVisual({minWidth:860,minHeight:660}).catch(()=>{}))):D.current&&(D.current=!1,window.dshBuildPanel?.restoreFromVisual().catch(()=>{}))},[ee,M]);let ge=(0,me.useCallback)(async Te=>{let He=await W(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/visual?path=${encodeURIComponent(Te)}`);if(typeof He.html!="string")throw new Error("Empty HTML visual response");return He.html},[W,e.sessionId]),j=(0,me.useCallback)(async Te=>{let He=await W("/v1/app/iterate/stt",{method:"POST",body:JSON.stringify({audioBase64:Te})});return String(He.text??He.transcript??He.value?.text??"").trim()},[W]),ne=(0,me.useMemo)(()=>m?{key:m.key,sessionId:e.sessionId,questions:m.questions,resolve:Te=>{W(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({answers:Te.answers,callId:m.callId})}).then(()=>{b(null),l(!0),s(!0)}).catch(He=>{re({kind:"error",text:He instanceof Error?He.message:String(He)})})},reject:()=>{W(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({cancel:!0,callId:m.callId})}).catch(()=>{}),b(null)}}:null,[m,W,e.sessionId]),K=(0,me.useCallback)(async()=>(await W("/v1/agent/model-catalog")).catalog??{default:null,routableProviders:[],groups:[],failures:[]},[W]),et=(0,me.useCallback)(async Te=>{await W(`/v1/agent/sessions/${encodeURIComponent(e.sessionId)}/select-model`,{method:"POST",body:JSON.stringify(Te)})},[W,e.sessionId]),U=async()=>{let Te=X.trim();if(!(!Te||ie)){B(!0),re(null);try{await W(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/steer`,{method:"POST",body:JSON.stringify({text:Te,mode:r?"steer":"queue"})});let He=`bp-opt-${Date.now()}`;C(kt=>{let yn=kt.length+1;return L.current={id:He,text:Te,minCount:yn},[...kt,{id:He,role:"user",text:Te,createdAt:Date.now()}]}),H(""),se.current=Date.now(),F(0),l(!0),s(!0),re({kind:"status",text:vr("studioSteerSent")})}catch(He){re({kind:"error",text:He instanceof Error?He.message:String(He)})}finally{B(!1)}}},w=async()=>{if(!G){J(!0);try{await W(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/cancel`,{method:"POST",body:"{}"}),l(!1)}catch{}finally{J(!1)}}},R=()=>{let Te=!ce;S(Te),window.dshBuildPanel?.setAlwaysOnTop(Te).catch(()=>{})},Y=()=>{let Te=!M;_(Te),window.dshBuildPanel?.setCollapsed(Te).catch(()=>{})},$=()=>{window.dshBuildPanel?.openAppCenter({view:"create",sessionId:e.sessionId}).catch(()=>{})},Ce=!!ne||g.includes("question"),Pe=g.includes("approval")||g.includes("other"),jt=!r&&!Ce&&!Pe&&o&&!z,br=Pe?(0,Se.jsxs)("div",{className:"dsh-bp-attention-card",role:"alert",children:[(0,Se.jsx)("span",{children:"\u6784\u5EFA\u52A9\u624B\u9700\u8981\u64CD\u4F5C\u6743\u9650\u786E\u8BA4"}),(0,Se.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",onClick:$,children:(0,Se.jsx)("span",{children:"\u524D\u5F80 APP \u4E2D\u5FC3\u5904\u7406"})})]}):void 0,pi=ne?(0,Se.jsx)(q0,{t:vr,ask:ne,appId:e.appId,speechAvailable:k,loadVisualOverride:ge,transcribeAudioOverride:j,onSubmitted:()=>{l(!0),s(!0)}}):void 0,Bs=Pe?"\u5F85\u5BA1\u6279":Ce?"\u5F85\u786E\u8BA4":z?"\u5931\u8D25":r?"\u6784\u5EFA\u4E2D":jt?"\u5DF2\u5B8C\u6210":"\u5C31\u7EEA";return(0,Se.jsxs)("div",{className:"dsh-app-center-page dsh-bp-root",children:[(0,Se.jsx)("style",{children:o5+`
`+j0}),(0,Se.jsxs)("header",{className:"dsh-bp-header","data-dsh-drag":"",children:[(0,Se.jsxs)("div",{className:"dsh-bp-title-group",children:[r&&!Ce&&!Pe?(0,Se.jsx)(mr,{size:12}):(0,Se.jsx)("span",{className:"dsh-app-center-dot","data-state":Ce||Pe?"warn":z?"error":jt?"done":"idle"}),(0,Se.jsx)("span",{className:"dsh-bp-title",title:t,children:t}),(0,Se.jsx)("span",{className:"dsh-app-center-pill",children:Bs})]}),(0,Se.jsxs)("div",{className:"dsh-bp-actions","data-dsh-no-drag":"",children:[(0,Se.jsx)("button",{type:"button",className:"dsh-bp-icon-btn","data-active":ce?"true":void 0,title:ce?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876","aria-label":ce?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876",onClick:R,children:(0,Se.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:ce?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Se.jsx)("path",{d:"M5.5 2.25h5l-.65 3.6 1.9 1.9v1.25h-7.5V7.75l1.9-1.9-.65-3.6z"}),(0,Se.jsx)("path",{d:"M8 9v4.75",fill:"none"})]})}),(0,Se.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:M?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761","aria-label":M?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761",onClick:Y,children:(0,Se.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:M?(0,Se.jsx)("path",{d:"M4 6l4 4 4-4"}):(0,Se.jsx)("path",{d:"M4 10l4-4 4 4"})})}),(0,Se.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00","aria-label":"\u5728 APP \u4E2D\u5FC3\u6253\u5F00",onClick:$,children:(0,Se.jsx)(T0,{size:13})})]})]}),M?(0,Se.jsxs)("div",{className:"dsh-bp-mini",children:[(0,Se.jsx)("span",{className:"dsh-bp-mini-text",children:f?.split(`
`)[0]||d?.detail||"\u6B63\u5728\u4FEE\u6539\u5E94\u7528\u2026"}),(0,Se.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:Y,children:"\u5C55\u5F00"})]}):(0,Se.jsx)("div",{className:"dsh-bp-body",children:(0,Se.jsx)(F0,{t:vr,sessionId:e.sessionId,appId:e.appId,appName:t,initialPrompt:a,isRunning:r,isCompleted:jt,elapsedSec:q,lastError:z,notice:oe,messages:x,lastAssistantText:f,fallbackNarrative:vr(jt?"studioNarrativeDone":r?"studioNarrativeWorking":"studioNarrativeIdle"),liveActivity:d,fallbackTimeline:u,approvalNode:br,askNode:pi,compactMode:!0,steerText:X,sendingSteer:ie,stopping:G,speechAvailable:k,transcribeAudioOverride:j,onSteerChange:H,onSendSteer:()=>void U(),onStop:()=>void w(),selectedModel:I,onModelChange:te,loadCatalogOverride:K,selectModelOverride:et})})]})}var G0=document.getElementById("root"),Y0=window.__DSH_BUILD_PANEL_CONFIG__;G0&&Y0&&(0,P0.createRoot)(G0).render((0,Se.jsx)(s5,{cfg:Y0}));})();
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

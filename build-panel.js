(()=>{var cb=Object.create;var Pd=Object.defineProperty;var ub=Object.getOwnPropertyDescriptor;var db=Object.getOwnPropertyNames;var pb=Object.getPrototypeOf,fb=Object.prototype.hasOwnProperty;var xn=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var hb=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of db(t))!fb.call(e,i)&&i!==n&&Pd(e,i,{get:()=>t[i],enumerable:!(a=ub(t,i))||a.enumerable});return e};var me=(e,t,n)=>(n=e!=null?cb(pb(e)):{},hb(t||!e||!e.__esModule?Pd(n,"default",{value:e,enumerable:!0}):n,e));var $d=xn(ne=>{"use strict";var bs=Symbol.for("react.transitional.element"),gb=Symbol.for("react.portal"),mb=Symbol.for("react.fragment"),vb=Symbol.for("react.strict_mode"),bb=Symbol.for("react.profiler"),yb=Symbol.for("react.consumer"),xb=Symbol.for("react.context"),wb=Symbol.for("react.forward_ref"),Sb=Symbol.for("react.suspense"),kb=Symbol.for("react.memo"),Yd=Symbol.for("react.lazy"),Ab=Symbol.for("react.activity"),Tb=Symbol.for("react.view_transition"),jd=Symbol.iterator;function Cb(e){return e===null||typeof e!="object"?null:(e=jd&&e[jd]||e["@@iterator"],typeof e=="function"?e:null)}var Qd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Xd=Object.assign,Zd={};function oi(e,t,n){this.props=e,this.context=t,this.refs=Zd,this.updater=n||Qd}oi.prototype.isReactComponent={};oi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};oi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Kd(){}Kd.prototype=oi.prototype;function ys(e,t,n){this.props=e,this.context=t,this.refs=Zd,this.updater=n||Qd}var xs=ys.prototype=new Kd;xs.constructor=ys;Xd(xs,oi.prototype);xs.isPureReactComponent=!0;var Id=Array.isArray;function vs(){}var Ue={H:null,A:null,T:null,S:null},Fd=Object.prototype.hasOwnProperty;function ws(e,t,n){var a=n.ref;return{$$typeof:bs,type:e,key:t,ref:a!==void 0?a:null,props:n}}function Nb(e,t){return ws(e.type,t,e.props)}function Ss(e){return typeof e=="object"&&e!==null&&e.$$typeof===bs}function Eb(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var qd=/\/+/g;function ms(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Eb(""+e.key):t.toString(36)}function Mb(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(vs,vs):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function ri(e,t,n,a,i){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(l){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case bs:case gb:r=!0;break;case Yd:return r=e._init,ri(r(e._payload),t,n,a,i)}}if(r)return i=i(e),r=a===""?"."+ms(e,0):a,Id(i)?(n="",r!=null&&(n=r.replace(qd,"$&/")+"/"),ri(i,t,n,"",function(c){return c})):i!=null&&(Ss(i)&&(i=Nb(i,n+(i.key==null||e&&e.key===i.key?"":(""+i.key).replace(qd,"$&/")+"/")+r)),t.push(i)),1;r=0;var o=a===""?".":a+":";if(Id(e))for(var s=0;s<e.length;s++)a=e[s],l=o+ms(a,s),r+=ri(a,t,n,l,i);else if(s=Cb(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,l=o+ms(a,s++),r+=ri(a,t,n,l,i);else if(l==="object"){if(typeof e.then=="function")return ri(Mb(e),t,n,a,i);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function mr(e,t,n){if(e==null)return e;var a=[],i=0;return ri(e,a,"","",function(l){return t.call(n,l,i++)}),a}function Rb(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Gd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Jd(e){var t=Ue.T,n={};n.types=t!==null?t.types:null,Ue.T=n;try{var a=e(),i=Ue.S;i!==null&&i(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(vs,Gd)}catch(l){Gd(l)}finally{t!==null&&n.types!==null&&(t.types=n.types),Ue.T=t}}function Wd(e){var t=Ue.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Jd(Wd.bind(null,e))}var Db={map:mr,forEach:function(e,t,n){mr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return mr(e,function(){t++}),t},toArray:function(e){return mr(e,function(t){return t})||[]},only:function(e){if(!Ss(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ne.Activity=Ab;ne.Children=Db;ne.Component=oi;ne.Fragment=mb;ne.Profiler=bb;ne.PureComponent=ys;ne.StrictMode=vb;ne.Suspense=Sb;ne.ViewTransition=Tb;ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ue;ne.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ue.H.useMemoCache(e)}};ne.addTransitionType=Wd;ne.cache=function(e){return function(){return e.apply(null,arguments)}};ne.cacheSignal=function(){return null};ne.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Xd({},e.props),i=e.key;if(t!=null)for(l in t.key!==void 0&&(i=""+t.key),t)!Fd.call(t,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&t.ref===void 0||(a[l]=t[l]);var l=arguments.length-2;if(l===1)a.children=n;else if(1<l){for(var r=Array(l),o=0;o<l;o++)r[o]=arguments[o+2];a.children=r}return ws(e.type,i,a)};ne.createContext=function(e){return e={$$typeof:xb,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:yb,_context:e},e};ne.createElement=function(e,t,n){var a,i={},l=null;if(t!=null)for(a in t.key!==void 0&&(l=""+t.key),t)Fd.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(i[a]=t[a]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var o=Array(r),s=0;s<r;s++)o[s]=arguments[s+2];i.children=o}if(e&&e.defaultProps)for(a in r=e.defaultProps,r)i[a]===void 0&&(i[a]=r[a]);return ws(e,l,i)};ne.createRef=function(){return{current:null}};ne.forwardRef=function(e){return{$$typeof:wb,render:e}};ne.isValidElement=Ss;ne.lazy=function(e){return{$$typeof:Yd,_payload:{_status:-1,_result:e},_init:Rb}};ne.memo=function(e,t){return{$$typeof:kb,type:e,compare:t===void 0?null:t}};ne.startTransition=Jd;ne.unstable_useCacheRefresh=function(){return Ue.H.useCacheRefresh()};ne.use=function(e){return Ue.H.use(e)};ne.useActionState=function(e,t,n){return Ue.H.useActionState(e,t,n)};ne.useCallback=function(e,t){return Ue.H.useCallback(e,t)};ne.useContext=function(e){return Ue.H.useContext(e)};ne.useDebugValue=function(){};ne.useDeferredValue=function(e,t){return Ue.H.useDeferredValue(e,t)};ne.useEffect=function(e,t){return Ue.H.useEffect(e,t)};ne.useEffectEvent=function(e){return Ue.H.useEffectEvent(e)};ne.useId=function(){return Ue.H.useId()};ne.useImperativeHandle=function(e,t,n){return Ue.H.useImperativeHandle(e,t,n)};ne.useInsertionEffect=function(e,t){return Ue.H.useInsertionEffect(e,t)};ne.useLayoutEffect=function(e,t){return Ue.H.useLayoutEffect(e,t)};ne.useMemo=function(e,t){return Ue.H.useMemo(e,t)};ne.useOptimistic=function(e,t){return Ue.H.useOptimistic(e,t)};ne.useReducer=function(e,t,n){return Ue.H.useReducer(e,t,n)};ne.useRef=function(e){return Ue.H.useRef(e)};ne.useState=function(e){return Ue.H.useState(e)};ne.useSyncExternalStore=function(e,t,n){return Ue.H.useSyncExternalStore(e,t,n)};ne.useTransition=function(){return Ue.H.useTransition()};ne.version="19.3.1"});var Ht=xn((Px,ep)=>{"use strict";ep.exports=$d()});var up=xn(Ie=>{"use strict";function Cs(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,i=e[a];if(0<vr(i,t))e[a]=t,e[n]=i,n=a;else break e}}function wn(e){return e.length===0?null:e[0]}function yr(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,i=e.length,l=i>>>1;a<l;){var r=2*(a+1)-1,o=e[r],s=r+1,c=e[s];if(0>vr(o,n))s<i&&0>vr(c,o)?(e[a]=c,e[s]=n,a=s):(e[a]=o,e[r]=n,a=r);else if(s<i&&0>vr(c,n))e[a]=c,e[s]=n,a=s;else break e}}return t}function vr(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Ie.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(tp=performance,Ie.unstable_now=function(){return tp.now()}):(ks=Date,np=ks.now(),Ie.unstable_now=function(){return ks.now()-np});var tp,ks,np,Un=[],ea=[],zb=1,Jt=null,xt=3,Ns=!1,rl=!1,ol=!1,Es=!1,lp=typeof setTimeout=="function"?setTimeout:null,rp=typeof clearTimeout=="function"?clearTimeout:null,ap=typeof setImmediate<"u"?setImmediate:null;function br(e){for(var t=wn(ea);t!==null;){if(t.callback===null)yr(ea);else if(t.startTime<=e)yr(ea),t.sortIndex=t.expirationTime,Cs(Un,t);else break;t=wn(ea)}}function Ms(e){if(ol=!1,br(e),!rl)if(wn(Un)!==null)rl=!0,ci||(ci=!0,si());else{var t=wn(ea);t!==null&&Rs(Ms,t.startTime-e)}}var ci=!1,sl=-1,op=5,sp=-1;function cp(){return Es?!0:!(Ie.unstable_now()-sp<op)}function As(){if(Es=!1,ci){var e=Ie.unstable_now();sp=e;var t=!0;try{e:{rl=!1,ol&&(ol=!1,rp(sl),sl=-1),Ns=!0;var n=xt;try{t:{for(br(e),Jt=wn(Un);Jt!==null&&!(Jt.expirationTime>e&&cp());){var a=Jt.callback;if(typeof a=="function"){Jt.callback=null,xt=Jt.priorityLevel;var i=a(Jt.expirationTime<=e);if(e=Ie.unstable_now(),typeof i=="function"){Jt.callback=i,br(e),t=!0;break t}Jt===wn(Un)&&yr(Un),br(e)}else yr(Un);Jt=wn(Un)}if(Jt!==null)t=!0;else{var l=wn(ea);l!==null&&Rs(Ms,l.startTime-e),t=!1}}break e}finally{Jt=null,xt=n,Ns=!1}t=void 0}}finally{t?si():ci=!1}}}var si;typeof ap=="function"?si=function(){ap(As)}:typeof MessageChannel<"u"?(Ts=new MessageChannel,ip=Ts.port2,Ts.port1.onmessage=As,si=function(){ip.postMessage(null)}):si=function(){lp(As,0)};var Ts,ip;function Rs(e,t){sl=lp(function(){e(Ie.unstable_now())},t)}Ie.unstable_IdlePriority=5;Ie.unstable_ImmediatePriority=1;Ie.unstable_LowPriority=4;Ie.unstable_NormalPriority=3;Ie.unstable_Profiling=null;Ie.unstable_UserBlockingPriority=2;Ie.unstable_cancelCallback=function(e){e.callback=null};Ie.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):op=0<e?Math.floor(1e3/e):5};Ie.unstable_getCurrentPriorityLevel=function(){return xt};Ie.unstable_next=function(e){switch(xt){case 1:case 2:case 3:var t=3;break;default:t=xt}var n=xt;xt=t;try{return e()}finally{xt=n}};Ie.unstable_requestPaint=function(){Es=!0};Ie.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=xt;xt=e;try{return t()}finally{xt=n}};Ie.unstable_scheduleCallback=function(e,t,n){var a=Ie.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=n+i,e={id:zb++,callback:t,priorityLevel:e,startTime:n,expirationTime:i,sortIndex:-1},n>a?(e.sortIndex=n,Cs(ea,e),wn(Un)===null&&e===wn(ea)&&(ol?(rp(sl),sl=-1):ol=!0,Rs(Ms,n-a))):(e.sortIndex=i,Cs(Un,e),rl||Ns||(rl=!0,ci||(ci=!0,si()))),e};Ie.unstable_shouldYield=cp;Ie.unstable_wrapCallback=function(e){var t=xt;return function(){var n=xt;xt=t;try{return e.apply(this,arguments)}finally{xt=n}}}});var pp=xn((Ix,dp)=>{"use strict";dp.exports=up()});var gp=xn(wt=>{"use strict";var Ob=Ht();function hp(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ta(){}var kt={d:{f:ta,r:function(){throw Error(hp(522))},D:ta,C:ta,L:ta,m:ta,X:ta,S:ta,M:ta},p:0,findDOMNode:null},_b=Symbol.for("react.portal"),Bb=Symbol.for("react.recoverable"),fp=Symbol.for("react.optimistic_key");function Lb(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:_b,key:a==null?null:a===fp?fp:""+a,children:e,containerInfo:t,implementation:n}}var cl=Ob.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function xr(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=kt;wt.browser=function(e){return{$$typeof:Bb,_reason:e}};wt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(hp(299));return Lb(e,t,null,n)};wt.flushSync=function(e){var t=cl.T,n=kt.p;try{if(cl.T=null,kt.p=2,e)return e()}finally{cl.T=t,kt.p=n,kt.d.f()}};wt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,kt.d.C(e,t))};wt.prefetchDNS=function(e){typeof e=="string"&&kt.d.D(e)};wt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=xr(n,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,l=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?kt.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:i,fetchPriority:l}):n==="script"&&kt.d.X(e,{crossOrigin:a,integrity:i,fetchPriority:l,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};wt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=xr(t.as,t.crossOrigin);kt.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&kt.d.M(e)};wt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=xr(n,t.crossOrigin);kt.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};wt.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=xr(t.as,t.crossOrigin);kt.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else kt.d.m(e)};wt.requestFormReset=function(e){kt.d.r(e)};wt.unstable_batchedUpdates=function(e,t){return e(t)};wt.useFormState=function(e,t,n){return cl.H.useFormState(e,t,n)};wt.useFormStatus=function(){return cl.H.useHostTransitionStatus()};wt.version="19.3.1"});var bp=xn((Gx,vp)=>{"use strict";function mp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mp)}catch(e){console.error(e)}}mp(),vp.exports=gp()});var lv=xn(ns=>{"use strict";var rt=pp(),ih=Ht(),Ub=bp();function T(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function lh(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Fl(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function rh(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function oh(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function yp(e){if(Fl(e)!==e)throw Error(T(188))}function Hb(e){var t=e.alternate;if(!t){if(t=Fl(e),t===null)throw Error(T(188));return t!==e?null:e}for(var n=e,a=t;;){var i=n.return;if(i===null)break;var l=i.alternate;if(l===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===n)return yp(i),e;if(l===a)return yp(i),t;l=l.sibling}throw Error(T(188))}if(n.return!==a.return)n=i,a=l;else{for(var r=!1,o=i.child;o;){if(o===n){r=!0,n=i,a=l;break}if(o===a){r=!0,a=i,n=l;break}o=o.sibling}if(!r){for(o=l.child;o;){if(o===n){r=!0,n=l,a=i;break}if(o===a){r=!0,a=l,n=i;break}o=o.sibling}if(!r)throw Error(T(189))}}if(n.alternate!==a)throw Error(T(190))}if(n.tag!==3)throw Error(T(188));return n.stateNode.current===n?e:t}function sh(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=sh(e),t!==null)return t;e=e.sibling}return null}function Bt(e,t,n,a,i,l){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,i,l)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Bt(e.child,t,n,a,i,l))return!0;e=e.sibling}return!1}function $a(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function xp(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function ch(e){var t=[null,null],n=$a(e);return n===null||uh(t,e,n.child,{foundSelf:!1}),t}function uh(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&uh(e,t,n.child,a))return!0;n=n.sibling}return!1}function lt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(T(559))}}var mi=null,sc=null;function Vb(e,t,n){return e===n?!0:e===t?(mi=e,!0):!1}function Pb(e,t,n){return e===n?(sc=e,!1):e===t?(sc!==null&&(mi=e),!0):!1}function wp(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function cc(e,t,n){for(var a=0,i=e;i;i=n(i))a++;i=0;for(var l=t;l;l=n(l))i++;for(;0<a-i;)e=n(e),a--;for(;0<i-a;)t=n(t),i--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var _e=Object.assign,jb=Symbol.for("react.element"),wr=Symbol.for("react.transitional.element"),ml=Symbol.for("react.portal"),vi=Symbol.for("react.fragment"),dh=Symbol.for("react.strict_mode"),uc=Symbol.for("react.profiler"),ph=Symbol.for("react.consumer"),Nn=Symbol.for("react.context"),yu=Symbol.for("react.forward_ref"),dc=Symbol.for("react.suspense"),pc=Symbol.for("react.suspense_list"),xu=Symbol.for("react.memo"),la=Symbol.for("react.lazy");Symbol.for("react.scope");var fc=Symbol.for("react.activity"),Ib=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var qb=Symbol.for("react.memo_cache_sentinel"),hc=Symbol.for("react.view_transition"),Gb=Symbol.for("react.recoverable"),Sp=Symbol.iterator;function ul(e){return e===null||typeof e!="object"?null:(e=Sp&&e[Sp]||e["@@iterator"],typeof e=="function"?e:null)}var Yb=Symbol.for("react.client.reference");function gc(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Yb?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case vi:return"Fragment";case uc:return"Profiler";case dh:return"StrictMode";case dc:return"Suspense";case pc:return"SuspenseList";case fc:return"Activity";case hc:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case ml:return"Portal";case Nn:return e.displayName||"Context";case ph:return(e._context.displayName||"Context")+".Consumer";case yu:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case xu:return t=e.displayName||null,t!==null?t:gc(e.type)||"Memo";case la:t=e._payload,e=e._init;try{return gc(e(t))}catch{}}return null}var vl=Array.isArray,te=ih.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we=Ub.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Pa={pending:!1,data:null,method:null,action:null},mc=[],bi=-1;function _n(e){return{current:e}}function mt(e){0>bi||(e.current=mc[bi],mc[bi]=null,bi--)}function Pe(e,t){bi++,mc[bi]=e.current,e.current=t}var Dn=_n(null),_l=_n(null),ha=_n(null),oo=_n(null);function so(e,t){switch(Pe(ha,t),Pe(_l,e),Pe(Dn,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Uf(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Uf(t),e=_m(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}mt(Dn),Pe(Dn,e)}function Hi(){mt(Dn),mt(_l),mt(ha)}function vc(e){var t=e.memoizedState;t!==null&&(Zi._currentValue=t.memoizedState,Pe(oo,e)),t=Dn.current;var n=_m(t,e.type);t!==n&&(Pe(_l,e),Pe(Dn,n))}function co(e){_l.current===e&&(mt(Dn),mt(_l)),oo.current===e&&(mt(oo),Zi._currentValue=Pa)}var Ds,kp;function aa(e){if(Ds===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Ds=t&&t[1]||"",kp=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ds+e+kp}var zs=!1;function Os(e,t){if(!e||zs)return"";zs=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(w){var u=w}Reflect.construct(e,[],h)}else{try{h.call()}catch(w){u=w}h=!1;try{var f=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),h=!0,new e}finally{h&&(f!==void 0?Object.defineProperty(e.prototype,"props",f):delete e.prototype.props)}}}else{try{throw Error()}catch(w){u=w}(h=e())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(w){if(w&&u&&typeof w.stack=="string")return[w.stack,u.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=a.DetermineComponentFrameRoot(),r=l[0],o=l[1];if(r&&o){var s=r.split(`
`),c=o.split(`
`);for(i=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;i<c.length&&!c[i].includes("DetermineComponentFrameRoot");)i++;if(a===s.length||i===c.length)for(a=s.length-1,i=c.length-1;1<=a&&0<=i&&s[a]!==c[i];)i--;for(;1<=a&&0<=i;a--,i--)if(s[a]!==c[i]){if(a!==1||i!==1)do if(a--,i--,0>i||s[a]!==c[i]){var d=`
`+s[a].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=a&&0<=i);break}}}finally{zs=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?aa(n):""}function Qb(e,t){switch(e.tag){case 26:case 27:case 5:return aa(e.type);case 16:return aa("Lazy");case 13:return e.child!==t&&t!==null?aa("Suspense Fallback"):aa("Suspense");case 19:return aa("SuspenseList");case 0:case 15:return Os(e.type,!1);case 11:return Os(e.type.render,!1);case 1:return Os(e.type,!0);case 31:return aa("Activity");case 30:return aa("ViewTransition");default:return""}}function Ap(e){try{var t="",n=null;do t+=Qb(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var bc=Object.prototype.hasOwnProperty,wu=rt.unstable_scheduleCallback,_s=rt.unstable_cancelCallback,Xb=rt.unstable_shouldYield,Zb=rt.unstable_requestPaint,Gt=rt.unstable_now,Kb=rt.unstable_getCurrentPriorityLevel,fh=rt.unstable_ImmediatePriority,hh=rt.unstable_UserBlockingPriority,uo=rt.unstable_NormalPriority,Fb=rt.unstable_LowPriority,gh=rt.unstable_IdlePriority,Jb=rt.log,Wb=rt.unstable_setDisableYieldValue,Jl=null,Yt=null;function sa(e){if(typeof Jb=="function"&&Wb(e),Yt&&typeof Yt.setStrictMode=="function")try{Yt.setStrictMode(Jl,e)}catch{}}var Qt=Math.clz32?Math.clz32:t0,$b=Math.log,e0=Math.LN2;function t0(e){return e>>>=0,e===0?32:31-($b(e)/e0|0)|0}var Sr=256,kr=262144,Ar=4194304;function Ba(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Uo(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var i=0,l=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=a&134217727;return o!==0?(a=o&~l,a!==0?i=Ba(a):(r&=o,r!==0?i=Ba(r):n||(n=o&~e,n!==0&&(i=Ba(n))))):(o=a&~l,o!==0?i=Ba(o):r!==0?i=Ba(r):n||(n=a&~e,n!==0&&(i=Ba(n)))),i===0?0:t!==0&&t!==i&&(t&l)===0&&(l=i&-i,n=t&-t,l>=n||l===32&&(n&4194048)!==0)?t:i}function Wl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function mh(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Qt(n),i=1<<a;t|=e[a],n&=~i}return t}function n0(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function vh(){var e=Ar;return Ar<<=1,(Ar&62914560)===0&&(Ar=4194304),e}function Bs(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function $l(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function a0(e,t,n,a,i,l){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,s=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var d=31-Qt(n),h=1<<d;o[d]=0,s[d]=-1;var u=c[d];if(u!==null)for(c[d]=null,d=0;d<u.length;d++){var f=u[d];f!==null&&(f.lane&=-536870913)}n&=~h}a!==0&&bh(e,a,0),l!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=l&~(r&~t))}function bh(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Qt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function yh(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Qt(n),i=1<<a;i&t|e[a]&t&&(e[a]|=t),n&=~i}}function xh(e,t){var n=t&-t;return n=(n&42)!==0?1:Su(n),(n&(e.suspendedLanes|t))!==0?0:n}function Su(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ku(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function wh(){var e=we.p;return e!==0?e:(e=window.event,e===void 0?32:nv(e.type))}function Tp(e,t){var n=we.p;try{return we.p=e,t()}finally{we.p=n}}var Fn=Math.random().toString(36).slice(2),ht="__reactFiber$"+Fn,Lt="__reactProps$"+Fn,Ji="__reactContainer$"+Fn,Cp="__reactEvents$"+Fn,i0="__reactListeners$"+Fn,l0="__reactHandles$"+Fn,Np="__reactResources$"+Fn,er="__reactMarker$"+Fn,po="__reactLoad$"+Fn;function Ho(e){delete e[ht],delete e[Lt],delete e[i0],delete e[l0]}function Ha(e){var t;if(t=e[ht])return t;for(var n=e.parentNode;n;){if(t=n[Ji]||n[ht]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Yf(e);e!==null;){if(n=e[ht])return n;e=Yf(e)}return t}e=n,n=e.parentNode}return null}function Wi(e){if(e=e[ht]||e[Ji]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function bl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(T(33))}function Ei(e){var t=e[Np];return t||(t=e[Np]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ut(e){e[er]=!0}function Sh(e){e[po]=void 0}var kh=new Set,Ah={};function ei(e,t){Vi(e,t),Vi(e+"Capture",t)}function Vi(e,t){for(Ah[e]=t,e=0;e<t.length;e++)kh.add(t[e])}var r0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ep={},Mp={};function o0(e){return bc.call(Mp,e)?!0:bc.call(Ep,e)?!1:r0.test(e)?Mp[e]=!0:(Ep[e]=!0,!1)}var ve=!1;function Rp(){var e=ve;return ve=!1,e}function Ir(e,t,n){if(o0(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Tr(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Hn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function Pt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Th(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function s0(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,l=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(r){n=""+r,l.call(this,r)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function yc(e){if(!e._valueTracker){var t=Th(e)?"checked":"value";e._valueTracker=s0(e,t,""+e[t])}}function Ch(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Th(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var c0=/[\n"\\]/g;function nn(e){return e.replace(c0,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function xc(e,t,n,a,i,l,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Pt(t)):e.value!==""+Pt(t)&&(e.value=""+Pt(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?Ls(e,Pt(e.value)):Ls(e,Pt(t)):n!=null?Ls(e,Pt(n)):a!=null&&e.removeAttribute("value"),i==null&&l!=null&&(e.defaultChecked=!!l),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+Pt(o):e.removeAttribute("name")}function Nh(e,t,n,a,i,l,r,o){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||n!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){yc(e);return}n=n!=null?""+Pt(n):"",t=t!=null?""+Pt(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=o?e.checked:!!a,e.defaultChecked=!!a,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),yc(e)}function Ls(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Mi(e,t,n,a){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&a&&(e[n].defaultSelected=!0)}else{for(n=""+Pt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Eh(e,t,n){if(t!=null&&(t=""+Pt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Pt(n):""}function Mh(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(T(92));if(vl(a)){if(1<a.length)throw Error(T(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=Pt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),yc(e)}function Pi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var u0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Dp(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||u0.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Rh(e,t,n){if(t!=null&&typeof t!="object")throw Error(T(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",ve=!0);for(var i in t)a=t[i],t.hasOwnProperty(i)&&n[i]!==a&&(Dp(e,i,a),ve=!0)}else for(var l in t)t.hasOwnProperty(l)&&Dp(e,l,t[l])}function Au(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var d0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),p0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function qr(e){return p0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function En(){}var wc=null;function Tu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var yi=null,Ri=null;function zp(e){var t=Wi(e);if(t&&(e=t.stateNode)){var n=e[Lt]||null;e:switch(e=t.stateNode,t.type){case"input":if(xc(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+nn(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var i=a[Lt]||null;if(!i)throw Error(T(90));xc(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&Ch(a)}break e;case"textarea":Eh(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Mi(e,!!n.multiple,t,!1)}}}var Us=!1;function Dh(e,t,n){if(Us)return e(t,n);Us=!0;try{var a=e(t);return a}finally{if(Us=!1,(yi!==null||Ri!==null)&&(Wo(),yi&&(t=yi,e=Ri,Ri=yi=null,zp(t),e)))for(t=0;t<e.length;t++)zp(e[t])}}function Bl(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Lt]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(T(231,t,typeof n));return n}var Gn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Sc=!1;if(Gn)try{ui={},Object.defineProperty(ui,"passive",{get:function(){Sc=!0}}),window.addEventListener("test",ui,ui),window.removeEventListener("test",ui,ui)}catch{Sc=!1}var ui,ca=null,Cu=null,Gr=null;function zh(){if(Gr)return Gr;var e,t=Cu,n=t.length,a,i="value"in ca?ca.value:ca.textContent,l=i.length;for(e=0;e<n&&t[e]===i[e];e++);var r=n-e;for(a=1;a<=r&&t[n-a]===i[l-a];a++);return Gr=i.slice(e,1<a?1-a:void 0)}function Yr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Cr(){return!0}function Op(){return!1}function Nt(e){function t(n,a,i,l,r){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=l,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(l):l[o]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Cr:Op,this.isPropagationStopped=Op,this}return _e(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Cr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Cr)},persist:function(){},isPersistent:Cr}),t}var Ma={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vo=Nt(Ma),tr=_e({},Ma,{view:0,detail:0}),f0=Nt(tr),Hs,Vs,dl,Po=_e({},tr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Nu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==dl&&(dl&&e.type==="mousemove"?(Hs=e.screenX-dl.screenX,Vs=e.screenY-dl.screenY):Vs=Hs=0,dl=e),Hs)},movementY:function(e){return"movementY"in e?e.movementY:Vs}}),_p=Nt(Po),h0=_e({},Po,{dataTransfer:0}),g0=Nt(h0),m0=_e({},tr,{relatedTarget:0}),Ps=Nt(m0),v0=_e({},Ma,{animationName:0,elapsedTime:0,pseudoElement:0}),b0=Nt(v0),y0=_e({},Ma,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),x0=Nt(y0),w0=_e({},Ma,{data:0}),Bp=Nt(w0),S0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},k0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},A0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function T0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=A0[e])?!!t[e]:!1}function Nu(){return T0}var C0=_e({},tr,{key:function(e){if(e.key){var t=S0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Yr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?k0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Nu,charCode:function(e){return e.type==="keypress"?Yr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Yr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),N0=Nt(C0),E0=_e({},Po,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Lp=Nt(E0),M0=_e({},Ma,{submitter:0}),R0=Nt(M0),D0=_e({},tr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Nu}),z0=Nt(D0),O0=_e({},Ma,{propertyName:0,elapsedTime:0,pseudoElement:0}),_0=Nt(O0),B0=_e({},Po,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),L0=Nt(B0),U0=_e({},Ma,{newState:0,oldState:0,source:0}),H0=Nt(U0),V0=[9,13,27,32],Eu=Gn&&"CompositionEvent"in window,wl=null;Gn&&"documentMode"in document&&(wl=document.documentMode);var P0=Gn&&"TextEvent"in window&&!wl,Oh=Gn&&(!Eu||wl&&8<wl&&11>=wl),Up=" ",Hp=!1;function _h(e,t){switch(e){case"keyup":return V0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Bh(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var xi=!1;function j0(e,t){switch(e){case"compositionend":return Bh(t);case"keypress":return t.which!==32?null:(Hp=!0,Up);case"textInput":return e=t.data,e===Up&&Hp?null:e;default:return null}}function I0(e,t){if(xi)return e==="compositionend"||!Eu&&_h(e,t)?(e=zh(),Gr=Cu=ca=null,xi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Oh&&t.locale!=="ko"?null:t.data;default:return null}}var q0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!q0[e.type]:t==="textarea"}function Lh(e,t,n,a){yi?Ri?Ri.push(a):Ri=[a]:yi=a,t=_o(t,"onChange"),0<t.length&&(n=new Vo("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Sl=null,Ll=null;function G0(e){Dm(e,0)}function jo(e){var t=bl(e);if(Ch(t))return e}function Pp(e,t){if(e==="change")return t}var Uh=!1;Gn&&(Gn?(Er="oninput"in document,Er||(js=document.createElement("div"),js.setAttribute("oninput","return;"),Er=typeof js.oninput=="function"),Nr=Er):Nr=!1,Uh=Nr&&(!document.documentMode||9<document.documentMode));var Nr,Er,js;function jp(){Sl&&(Sl.detachEvent("onpropertychange",Hh),Ll=Sl=null)}function Hh(e){if(e.propertyName==="value"&&jo(Ll)){var t=[];Lh(t,Ll,e,Tu(e)),Dh(G0,t)}}function Y0(e,t,n){e==="focusin"?(jp(),Sl=t,Ll=n,Sl.attachEvent("onpropertychange",Hh)):e==="focusout"&&jp()}function Q0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return jo(Ll)}function X0(e,t){if(e==="click")return jo(t)}function Z0(e,t){if(e==="input"||e==="change")return jo(t)}function K0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Zt=typeof Object.is=="function"?Object.is:K0;function Ul(e,t){if(Zt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!bc.call(t,i)||!Zt(e[i],t[i]))return!1}return!0}function kc(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ip(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function qp(e,t){var n=Ip(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ip(n)}}function Vh(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Vh(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ph(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=kc(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=kc(e.document)}return t}function Mu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var F0=Gn&&"documentMode"in document&&11>=document.documentMode,wi=null,Ac=null,kl=null,Tc=!1;function Gp(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Tc||wi==null||wi!==kc(a)||(a=wi,"selectionStart"in a&&Mu(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),kl&&Ul(kl,a)||(kl=a,a=_o(Ac,"onSelect"),0<a.length&&(t=new Vo("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=wi)))}function Oa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Si={animationend:Oa("Animation","AnimationEnd"),animationiteration:Oa("Animation","AnimationIteration"),animationstart:Oa("Animation","AnimationStart"),transitionrun:Oa("Transition","TransitionRun"),transitionstart:Oa("Transition","TransitionStart"),transitioncancel:Oa("Transition","TransitionCancel"),transitionend:Oa("Transition","TransitionEnd")},Is={},jh={};Gn&&(jh=document.createElement("div").style,"AnimationEvent"in window||(delete Si.animationend.animation,delete Si.animationiteration.animation,delete Si.animationstart.animation),"TransitionEvent"in window||delete Si.transitionend.transition);function ti(e){if(Is[e])return Is[e];if(!Si[e])return e;var t=Si[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in jh)return Is[e]=t[n];return e}var Ih=ti("animationend"),qh=ti("animationiteration"),Gh=ti("animationstart"),J0=ti("transitionrun"),W0=ti("transitionstart"),$0=ti("transitioncancel"),Yh=ti("transitionend"),Qh=new Map,Cc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Cc.push("scrollEnd");function vn(e,t){Qh.set(e,t),ei(t,[e])}var e1=0;function Yn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=mn.identifierPrefix;var n=e1++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Yp(e){if(e==null||typeof e=="string")return e;var t=null,n=Ui;if(n!==null)for(var a=0;a<n.length;a++){var i=e[n[a]];if(i!=null){if(i==="none")return"none";t=t==null?i:t+(" "+i)}}return t??e.default}function Jn(e,t){return e=Yp(e),t=Yp(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var fo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},$t=[],ki=0,Ru=0;function Io(){for(var e=ki,t=Ru=ki=0;t<e;){var n=$t[t];$t[t++]=null;var a=$t[t];$t[t++]=null;var i=$t[t];$t[t++]=null;var l=$t[t];if($t[t++]=null,a!==null&&i!==null){var r=a.pending;r===null?i.next=i:(i.next=r.next,r.next=i),a.pending=i}l!==0&&Xh(n,i,l)}}function qo(e,t,n,a){$t[ki++]=e,$t[ki++]=t,$t[ki++]=n,$t[ki++]=a,Ru|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Du(e,t,n,a){return qo(e,t,n,a),ho(e)}function ni(e,t){return qo(e,null,null,t),ho(e)}function Xh(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var i=!1,l=e.return;l!==null;)l.childLanes|=n,a=l.alternate,a!==null&&(a.childLanes|=n),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(i=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,i&&t!==null&&(i=31-Qt(n),e=l.hiddenUpdates,a=e[i],a===null?e[i]=[t]:a.push(t),t.lane=n|536870912),l):null}function ho(e){if(50<Ol)throw Ol=0,to=null,Error(T(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ai={};function t1(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ot(e,t,n,a){return new t1(e,t,n,a)}function zu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function In(e,t){var n=e.alternate;return n===null?(n=Ot(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Zh(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Qr(e,t,n,a,i,l){var r=0;if(a=e,typeof a=="function")zu(a)&&(r=1);else if(typeof a=="string")r=Ny(e,n,Dn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case fc:return e=Ot(31,n,t,i),e.elementType=fc,e.lanes=l,e;case vi:return ja(n.children,i,l,t);case dh:r=8,i|=24;break;case uc:return e=Ot(12,n,t,i|2),e.elementType=uc,e.lanes=l,e;case dc:return e=Ot(13,n,t,i),e.elementType=dc,e.lanes=l,e;case pc:return e=Ot(19,n,t,i),e.elementType=pc,e.lanes=l,e;case Ib:case hc:return e=i|32,e=Ot(30,n,t,e),e.elementType=hc,e.lanes=l,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Nn:r=10;break e;case ph:r=9;break e;case yu:r=11;break e;case xu:r=14;break e;case la:r=16,a=null;break e}r=29,n=Error(T(130,e===null?"null":typeof e,"")),a=null}return t=Ot(r,n,t,i),t.elementType=e,t.type=a,t.lanes=l,t}function ja(e,t,n,a){return e=Ot(7,e,a,t),e.lanes=n,e}function qs(e,t,n){return e=Ot(6,e,null,t),e.lanes=n,e}function Kh(e){var t=Ot(18,null,null,0);return t.stateNode=e,t}function Gs(e,t,n){return t=Ot(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Qp=new WeakMap;function an(e,t){if(typeof e=="object"&&e!==null){var n=Qp.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Ap(t)},Qp.set(e,t),t)}return{value:e,source:t,stack:Ap(t)}}var Ti=[],Ci=0,go=null,Hl=0,en=[],tn=0,Aa=null,Mn=1,Rn="";function Pn(e,t){Ti[Ci++]=Hl,Ti[Ci++]=go,go=e,Hl=t}function Fh(e,t,n){en[tn++]=Mn,en[tn++]=Rn,en[tn++]=Aa,Aa=e;var a=Mn;e=Rn;var i=32-Qt(a)-1;a&=~(1<<i),n+=1;var l=32-Qt(t)+i;if(30<l){var r=i-i%5;l=(a&(1<<r)-1).toString(32),a>>=r,i-=r,Mn=1<<32-Qt(t)+i|n<<i|a,Rn=l+e}else Mn=1<<l|n<<i|a,Rn=e}function Go(e){e.return!==null&&(Pn(e,1),Fh(e,1,0))}function Ou(e){for(;e===go;)go=Ti[--Ci],Ti[Ci]=null,Hl=Ti[--Ci],Ti[Ci]=null;for(;e===Aa;)Aa=en[--tn],en[tn]=null,Rn=en[--tn],en[tn]=null,Mn=en[--tn],en[tn]=null}function Jh(e,t){en[tn++]=Mn,en[tn++]=Rn,en[tn++]=Aa,Mn=t.id,Rn=t.overflow,Aa=e}var dt=null,Ve=null,ue=!1,ga=null,ln=!1,Nc=Error(T(519));function Ta(e){var t=Error(T(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Vl(an(t,e)),Nc}function Xp(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[ht]=e,t[Lt]=a,n){case"dialog":de("cancel",t),de("close",t);break;case"iframe":case"object":case"embed":de("load",t);break;case"video":case"audio":for(n=0;n<ql.length;n++)de(ql[n],t);break;case"source":de("error",t);break;case"img":case"image":case"link":de("error",t),de("load",t);break;case"details":de("toggle",t);break;case"input":de("invalid",t),Nh(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":de("invalid",t);break;case"textarea":de("invalid",t),Mh(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||Om(t.textContent,n)?(a.popover!=null&&(de("beforetoggle",t),de("toggle",t)),a.onScroll!=null&&de("scroll",t),a.onScrollEnd!=null&&de("scrollend",t),a.onClick!=null&&(t.onclick=En),t=!0):t=!1,t||Ta(e,!0)}function mo(e){for(dt=e.return;dt;)switch(dt.tag){case 5:case 31:case 13:ln=!1;return;case 27:case 3:ln=!0;return;default:dt=dt.return}}function di(e){if(e!==dt)return!1;if(!ue)return mo(e),ue=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||du(e.type,e.memoizedProps)),n=!n),n&&Ve&&Ta(e),mo(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(317));Ve=Gf(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(317));Ve=Gf(e)}else t===27?(t=Ve,Ra(e.type)?(e=gu,gu=null,Ve=e):Ve=t):Ve=dt?rn(e.stateNode.nextSibling):null;return!0}function Ya(){Ve=dt=null,ue=!1}function Ys(){var e=ga;return e!==null&&(Dt===null?Dt=e:Dt.push.apply(Dt,e),ga=null),e}function Vl(e){ga===null?ga=[e]:ga.push(e)}var Ec=_n(null),ai=null,jn=null;function ua(e,t,n){Pe(Ec,t._currentValue),t._currentValue=n}function qn(e){e._currentValue=Ec.current,mt(Ec)}function Xr(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function Mc(e,t,n,a){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var l=i.dependencies;if(l!==null){var r=i.child;l=l.firstContext;e:for(;l!==null;){var o=l;l=i;for(var s=0;s<t.length;s++)if(o.context===t[s]){l.lanes|=n,o=l.alternate,o!==null&&(o.lanes|=n),Xr(l.return,n,e),a||(r=null);break e}l=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(T(341));r.lanes|=n,l=r.alternate,l!==null&&(l.lanes|=n),Xr(r,n,e),r=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,r=i.alternate,r!==null&&(r.lanes|=n),Xr(i.return,n,e),r=i.child,r=r!==null?r.sibling:null):r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===e){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function Qa(e,t,n,a){e=null;for(var i=t,l=!1;i!==null;){if(!l){if((i.flags&524288)!==0)l=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(T(387));if(r=r.memoizedProps,r!==null){var o=i.type;Zt(i.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(i===oo.current){if(r=i.alternate,r===null)throw Error(T(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(Zi):e=[Zi])}i=i.return}return e!==null&&Mc(t,e,n,a),t.flags|=262144,e!==null}function vo(e){for(e=e.firstContext;e!==null;){if(!Zt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Xa(e){ai=e,jn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function gt(e){return Wh(ai,e)}function Mr(e,t){return ai===null&&Xa(e),Wh(e,t)}function Wh(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},jn===null){if(e===null)throw Error(T(308));jn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else jn=jn.next=t;return n}var n1=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},a1=rt.unstable_scheduleCallback,i1=rt.unstable_NormalPriority,et={$$typeof:Nn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function _u(){return{controller:new n1,data:new Map,refCount:0}}function nr(e){e.refCount--,e.refCount===0&&a1(i1,function(){e.controller.abort()})}function Zp(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var yl=null;function l1(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Al=null,Rc=0,Za=0,Di=null;function r1(e,t){if(Al===null){var n=Al=[];Rc=0,Za=sd(),Di={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Rc++,t.then(Kp,Kp),t}function Kp(){if(--Rc===0&&(yl=null,Al!==null)){Di!==null&&(Di.status="fulfilled");var e=Al;Al=null,Za=0,Di=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function o1(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var i=0;i<n.length;i++)(0,n[i])(t)},function(i){for(a.status="rejected",a.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var Fp=te.S;te.S=function(e,t){if(mm=Gt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&r1(e,t),yl!==null)for(var n=Yi;n!==null;)Zp(n,yl),n=n.next;if(n=e.types,n!==null){for(var a=Yi;a!==null;)Zp(a,n),a=a.next;if(Za!==0){a=yl,a===null&&(a=yl=[]);for(var i=0;i<n.length;i++){var l=n[i];a.indexOf(l)===-1&&a.push(l)}}}Fp!==null&&Fp(e,t)};var Ia=_n(null);function Bu(){var e=Ia.current;return e!==null?e:Oe.pooledCache}function Zr(e,t){t===null?Pe(Ia,Ia.current):Pe(Ia,t.pool)}function $h(){var e=Bu();return e===null?null:{parent:et._currentValue,pool:e}}var $i=Error(T(460)),Lu=Error(T(474)),Yo=Error(T(542)),bo={then:function(){}};function Jp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function eg(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(En,En),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,$p(e),e===void 0&&!("reason"in t)?Error(T(600)):e;default:if(typeof t.status=="string")t.then(En,En);else{if(e=Oe,e!==null&&100<e.shellSuspendCounter)throw Error(T(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=a}},function(a){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,$p(e),e}throw qa=t,$i}}function La(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(qa=n,$i):n}}var qa=null;function Wp(){if(qa===null)throw Error(T(459));var e=qa;return qa=null,e}function $p(e){if(e===$i||e===Yo)throw Error(T(483))}var zi=null,Pl=0;function Rr(e){var t=Pl;return Pl+=1,zi===null&&(zi=[]),eg(zi,e,t)}function na(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Dr(e,t){throw t.$$typeof===jb?Error(T(525)):(e=Object.prototype.toString.call(t),Error(T(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function tg(e){function t(m,g){if(e){var p=m.deletions;p===null?(m.deletions=[g],m.flags|=16):p.push(g)}}function n(m,g){if(!e)return null;for(;g!==null;)t(m,g),g=g.sibling;return null}function a(m){for(var g=new Map;m!==null;)m.key===null?g.set(m.index,m):g.set(m.key,m),m=m.sibling;return g}function i(m,g){return m=In(m,g),m.index=0,m.sibling=null,m}function l(m,g,p){return m.index=p,e?(p=m.alternate,p!==null?(p=p.index,p<g?(m.flags|=2,g):p):(m.flags|=134217730,g)):(m.flags|=1048576,g)}function r(m){return e&&m.alternate===null&&(m.flags|=134217730),m}function o(m,g,p,v){return g===null||g.tag!==6?(g=qs(p,m.mode,v),g.return=m,g):(g=i(g,p),g.return=m,g)}function s(m,g,p,v){var b=p.type;return b===vi?(m=d(m,g,p.props.children,v,p.key),na(m,p),m):g!==null&&(g.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===la&&La(b)===g.type)?(g=i(g,p.props),na(g,p),g.return=m,g):(g=Qr(p.type,p.key,p.props,null,m.mode,v),na(g,p),g.return=m,g)}function c(m,g,p,v){return g===null||g.tag!==4||g.stateNode.containerInfo!==p.containerInfo||g.stateNode.implementation!==p.implementation?(g=Gs(p,m.mode,v),g.return=m,g):(g=i(g,p.children||[]),g.return=m,g)}function d(m,g,p,v,b){return g===null||g.tag!==7?(g=ja(p,m.mode,v,b),g.return=m,g):(g=i(g,p),g.return=m,g)}function h(m,g,p){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=qs(""+g,m.mode,p),g.return=m,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case wr:return p=Qr(g.type,g.key,g.props,null,m.mode,p),na(p,g),p.return=m,p;case ml:return g=Gs(g,m.mode,p),g.return=m,g;case la:return g=La(g),h(m,g,p)}if(vl(g)||ul(g))return g=ja(g,m.mode,p,null),g.return=m,g;if(typeof g.then=="function")return h(m,Rr(g),p);if(g.$$typeof===Nn)return h(m,Mr(m,g),p);Dr(m,g)}return null}function u(m,g,p,v){var b=g!==null?g.key:null;if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return b!==null?null:o(m,g,""+p,v);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case wr:return p.key===b?s(m,g,p,v):null;case ml:return p.key===b?c(m,g,p,v):null;case la:return p=La(p),u(m,g,p,v)}if(vl(p)||ul(p))return b!==null?null:d(m,g,p,v,null);if(typeof p.then=="function")return u(m,g,Rr(p),v);if(p.$$typeof===Nn)return u(m,g,Mr(m,p),v);Dr(m,p)}return null}function f(m,g,p,v,b){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return m=m.get(p)||null,o(g,m,""+v,b);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case wr:return m=m.get(v.key===null?p:v.key)||null,s(g,m,v,b);case ml:return m=m.get(v.key===null?p:v.key)||null,c(g,m,v,b);case la:return v=La(v),f(m,g,p,v,b)}if(vl(v)||ul(v))return m=m.get(p)||null,d(g,m,v,b,null);if(typeof v.then=="function")return f(m,g,p,Rr(v),b);if(v.$$typeof===Nn)return f(m,g,p,Mr(g,v),b);Dr(g,v)}return null}function w(m,g,p,v){for(var b=null,C=null,N=g,E=g=0,V=null;N!==null&&E<p.length;E++){N.index>E?(V=N,N=null):V=N.sibling;var A=u(m,N,p[E],v);if(A===null){N===null&&(N=V);break}e&&N&&A.alternate===null&&t(m,N),g=l(A,g,E),C===null?b=A:C.sibling=A,C=A,N=V}if(E===p.length)return n(m,N),ue&&Pn(m,E),b;if(N===null){for(;E<p.length;E++)N=h(m,p[E],v),N!==null&&(g=l(N,g,E),C===null?b=N:C.sibling=N,C=N);return ue&&Pn(m,E),b}for(N=a(N);E<p.length;E++)V=f(N,m,E,p[E],v),V!==null&&(e&&(A=V.alternate,A!==null&&N.delete(A.key===null?E:A.key)),g=l(V,g,E),C===null?b=V:C.sibling=V,C=V);return e&&N.forEach(function(Z){return t(m,Z)}),ue&&Pn(m,E),b}function k(m,g,p,v){if(p==null)throw Error(T(151));for(var b=null,C=null,N=g,E=g=0,V=null,A=p.next();N!==null&&!A.done;E++,A=p.next()){N.index>E?(V=N,N=null):V=N.sibling;var Z=u(m,N,A.value,v);if(Z===null){N===null&&(N=V);break}e&&N&&Z.alternate===null&&t(m,N),g=l(Z,g,E),C===null?b=Z:C.sibling=Z,C=Z,N=V}if(A.done)return n(m,N),ue&&Pn(m,E),b;if(N===null){for(;!A.done;E++,A=p.next())A=h(m,A.value,v),A!==null&&(g=l(A,g,E),C===null?b=A:C.sibling=A,C=A);return ue&&Pn(m,E),b}for(N=a(N);!A.done;E++,A=p.next())A=f(N,m,E,A.value,v),A!==null&&(e&&(V=A.alternate,V!==null&&N.delete(V.key===null?E:V.key)),g=l(A,g,E),C===null?b=A:C.sibling=A,C=A);return e&&N.forEach(function(j){return t(m,j)}),ue&&Pn(m,E),b}function R(m,g,p,v){if(typeof p=="object"&&p!==null&&p.type===vi&&p.key===null&&p.props.ref===void 0&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case wr:e:{for(var b=p.key;g!==null;){if(g.key===b){if(b=p.type,b===vi){if(g.tag===7){n(m,g.sibling),v=i(g,p.props.children),na(v,p),v.return=m,m=v;break e}}else if(g.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===la&&La(b)===g.type){n(m,g.sibling),v=i(g,p.props),na(v,p),v.return=m,m=v;break e}n(m,g);break}else t(m,g);g=g.sibling}p.type===vi?(v=ja(p.props.children,m.mode,v,p.key),na(v,p),v.return=m,m=v):(v=Qr(p.type,p.key,p.props,null,m.mode,v),na(v,p),v.return=m,m=v)}return r(m);case ml:e:{for(b=p.key;g!==null;){if(g.key===b)if(g.tag===4&&g.stateNode.containerInfo===p.containerInfo&&g.stateNode.implementation===p.implementation){n(m,g.sibling),v=i(g,p.children||[]),v.return=m,m=v;break e}else{n(m,g);break}else t(m,g);g=g.sibling}v=Gs(p,m.mode,v),v.return=m,m=v}return r(m);case la:return p=La(p),R(m,g,p,v)}if(vl(p))return w(m,g,p,v);if(ul(p)){if(b=ul(p),typeof b!="function")throw Error(T(150));return p=b.call(p),k(m,g,p,v)}if(typeof p.then=="function")return R(m,g,Rr(p),v);if(p.$$typeof===Nn)return R(m,g,Mr(m,p),v);Dr(m,p)}return typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint"?(p=""+p,g!==null&&g.tag===6?(n(m,g.sibling),v=i(g,p),v.return=m,m=v):(n(m,g),v=qs(p,m.mode,v),v.return=m,m=v),r(m)):n(m,g)}return function(m,g,p,v){try{Pl=0;var b=R(m,g,p,v);return zi=null,b}catch(N){if(N===$i||N===Yo)throw N;var C=Ot(29,N,null,m.mode);return C.lanes=v,C.return=m,C}finally{}}}var Ka=tg(!0),ng=tg(!1),ra=!1;function Uu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Dc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ma(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function va(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(xe&2)!==0){var i=a.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),a.pending=t,t=ho(e),Xh(e,null,n),t}return qo(e,a,t,n),ho(e)}function Tl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,yh(e,n)}}function Qs(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};l===null?i=l=r:l=l.next=r,n=n.next}while(n!==null);l===null?i=l=t:l=l.next=t}else i=l=t;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var zc=!1;function Cl(){if(zc){var e=Di;if(e!==null)throw e}}function Nl(e,t,n,a){zc=!1;var i=e.updateQueue;ra=!1;var l=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var s=o,c=s.next;s.next=null,r===null?l=c:r.next=c,r=s;var d=e.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==r&&(o===null?d.firstBaseUpdate=c:o.next=c,d.lastBaseUpdate=s))}if(l!==null){var h=i.baseState;r=0,d=c=s=null,o=l;do{var u=o.lane&-536870913,f=u!==o.lane;if(f?(he&u)===u:(a&u)===u){u!==0&&u===Za&&(zc=!0),d!==null&&(d=d.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var w=e,k=o;u=t;var R=n;switch(k.tag){case 1:if(w=k.payload,typeof w=="function"){h=w.call(R,h,u);break e}h=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=k.payload,u=typeof w=="function"?w.call(R,h,u):w,u==null)break e;h=_e({},h,u);break e;case 2:ra=!0}}u=o.callback,u!==null&&(e.flags|=64,f&&(e.flags|=8192),f=i.callbacks,f===null?i.callbacks=[u]:f.push(u))}else f={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(c=d=f,s=h):d=d.next=f,r|=u;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;f=o,o=f.next,f.next=null,i.lastBaseUpdate=f,i.shared.pending=null}}while(!0);d===null&&(s=h),i.baseState=s,i.firstBaseUpdate=c,i.lastBaseUpdate=d,l===null&&(i.shared.lanes=0),Ea|=r,e.lanes=r,e.memoizedState=h}}function ag(e,t){if(typeof e!="function")throw Error(T(191,e));e.call(t)}function ig(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)ag(n[e],t)}var Ca=_n(null),yo=_n(0);function ef(e,t){e=Kn,Pe(yo,e),Pe(Ca,t),Kn=e|t.baseLanes}function Oc(){Pe(yo,Kn),Pe(Ca,Ca.current)}function Hu(){Kn=yo.current,mt(Ca),mt(yo)}var yt=_n(null),St=null;function ba(e){var t=e.alternate;Pe(vt,vt.current&1),Pe(yt,e),St===null&&(t===null||Ca.current!==null||t.memoizedState!==null)&&(St=e)}function _c(e){Pe(vt,vt.current),Pe(yt,e),St===null&&(St=e)}function lg(e){e.tag===22?(Pe(vt,vt.current),Pe(yt,e),St===null&&(St=e)):ya()}function ya(){Pe(vt,vt.current),Pe(yt,yt.current)}function jt(e){mt(yt),St===e&&(St=null),mt(vt)}var vt=_n(0);function jl(e,t){Pe(yt,yt.current),Pe(vt,t)}function Vu(e){mt(vt),mt(yt),St===e&&(St=null)}function xo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||hu(n)||pd(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Qn=0,oe=null,De=null,$e=null,wo=!1,Oi=!1,Fa=!1,So=0,Il=0,_i=null,s1=0;function Ke(){throw Error(T(321))}function Pu(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Zt(e[n],t[n]))return!1;return!0}function ju(e,t,n,a,i,l){return Qn=l,oe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,te.H=e===null||e.memoizedState===null?Lg:Ug,Fa=!1,l=n(a,i),Fa=!1,Oi&&(l=og(t,n,a,i)),rg(e),l}function rg(e){te.H=ko;var t=De!==null&&De.next!==null;if(Qn=0,$e=De=oe=null,wo=!1,Il=0,_i=null,t)throw Error(T(300));e===null||tt||(e=e.dependencies,e!==null&&vo(e)&&(tt=!0))}function og(e,t,n,a){oe=e;var i=0;do{if(Oi&&(_i=null),Il=0,Oi=!1,25<=i)throw Error(T(301));if(i+=1,$e=De=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}te.H=m1,l=t(n,a)}while(Oi);return l}function c1(){var e=te.H,t=e.useState()[0];return t=typeof t.then=="function"?ar(t):t,e=e.useState()[0],(De!==null?De.memoizedState:null)!==e&&(oe.flags|=1024),t}function Iu(){var e=So!==0;return So=0,e}function qu(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Gu(e){if(wo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}wo=!1}Qn=0,$e=De=oe=null,Oi=!1,Il=So=0,_i=null}function Ct(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return $e===null?oe.memoizedState=$e=e:$e=$e.next=e,$e}function Je(){if(De===null){var e=oe.alternate;e=e!==null?e.memoizedState:null}else e=De.next;var t=$e===null?oe.memoizedState:$e.next;if(t!==null)$e=t,De=e;else{if(e===null)throw oe.alternate===null?Error(T(467)):Error(T(310));De=e,e={memoizedState:De.memoizedState,baseState:De.baseState,baseQueue:De.baseQueue,queue:De.queue,next:null},$e===null?oe.memoizedState=$e=e:$e=$e.next=e}return $e}function Qo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ar(e){var t=Il;return Il+=1,_i===null&&(_i=[]),e=eg(_i,e,t),t=oe,($e===null?t.memoizedState:$e.next)===null&&(t=t.alternate,te.H=t===null||t.memoizedState===null?Lg:Ug),e}function Xo(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ar(e);if(e.$$typeof===Gb)return;if(e.$$typeof===Nn)return gt(e)}throw Error(T(438,String(e)))}function Yu(e){var t=null,n=oe.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=oe.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Qo(),oe.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=qb;return t.index++,n}function Xn(e,t){return typeof t=="function"?t(e):t}function Kr(e){var t=Je();return Qu(t,De,e)}function Qu(e,t,n){var a=e.queue;if(a===null)throw Error(T(311));a.lastRenderedReducer=n;var i=e.baseQueue,l=a.pending;if(l!==null){if(i!==null){var r=i.next;i.next=l.next,l.next=r}t.baseQueue=i=l,a.pending=null}if(l=e.baseState,i===null)e.memoizedState=l;else{t=i.next;var o=r=null,s=null,c=t,d=!1;do{var h=c.lane&-536870913;if(h!==c.lane?(he&h)===h:(Qn&h)===h){var u=c.revertLane;if(u===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),h===Za&&(d=!0);else if((Qn&u)===u){c=c.next,u===Za&&(d=!0);continue}else h={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(o=s=h,r=l):s=s.next=h,oe.lanes|=u,Ea|=u;h=c.action,Fa&&n(l,h),l=c.hasEagerState?c.eagerState:n(l,h)}else u={lane:h,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(o=s=u,r=l):s=s.next=u,oe.lanes|=h,Ea|=h;c=c.next}while(c!==null&&c!==t);if(s===null?r=l:s.next=o,!Zt(l,e.memoizedState)&&(tt=!0,d&&(n=Di,n!==null)))throw n;e.memoizedState=l,e.baseState=r,e.baseQueue=s,a.lastRenderedState=l}return i===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Xs(e){var t=Je(),n=t.queue;if(n===null)throw Error(T(311));n.lastRenderedReducer=e;var a=n.dispatch,i=n.pending,l=t.memoizedState;if(i!==null){n.pending=null;var r=i=i.next;do l=e(l,r.action),r=r.next;while(r!==i);Zt(l,t.memoizedState)||(tt=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,a]}function sg(e,t,n){var a=oe,i=Je(),l=ue;if(l){if(n===void 0)throw Error(T(407));n=n()}else n=t();var r=!Zt((De||i).memoizedState,n);if(r&&(i.memoizedState=n,tt=!0),i=i.queue,Xu(dg.bind(null,a,i,e),[e]),e=i.getSnapshot!==t||r||$e!==null&&($e.memoizedState.tag&1)!==0,ji(e?9:8,{destroy:void 0},ug.bind(null,a,i,n,t),null),e){if(a.flags|=2048,Oe===null)throw Error(T(349));l||(Qn&127)!==0||cg(a,t,n)}return n}function cg(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=oe.updateQueue,t===null?(t=Qo(),oe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ug(e,t,n,a){t.value=n,t.getSnapshot=a,pg(t)&&fg(e)}function dg(e,t,n){return n(function(){pg(t)&&fg(e)})}function pg(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Zt(e,n)}catch{return!0}}function fg(e){var t=ni(e,2);t!==null&&_t(t,e,2)}function Bc(e){var t=Ct();if(typeof e=="function"){var n=e;if(e=n(),Fa){sa(!0);try{n()}finally{sa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xn,lastRenderedState:e},t}function hg(e,t,n,a){return e.baseState=n,Qu(e,De,typeof a=="function"?a:Xn)}function u1(e,t,n,a,i){if(Ko(e))throw Error(T(485));if(e=t.action,e!==null){var l={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){l.listeners.push(r)}};te.T!==null?n(!0):l.isTransition=!1,a(l),n=t.pending,n===null?(l.next=t.pending=l,gg(t,l)):(l.next=n.next,t.pending=n.next=l)}}function gg(e,t){var n=t.action,a=t.payload,i=e.state;if(t.isTransition){var l=te.T,r={};r.types=l!==null?l.types:null,te.T=r;try{var o=n(i,a),s=te.S;s!==null&&s(r,o),tf(e,t,o)}catch(c){Lc(e,t,c)}finally{l!==null&&r.types!==null&&(l.types=r.types),te.T=l}}else try{l=n(i,a),tf(e,t,l)}catch(c){Lc(e,t,c)}}function tf(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){nf(e,t,a)},function(a){return Lc(e,t,a)}):nf(e,t,n)}function nf(e,t,n){t.status="fulfilled",t.value=n,mg(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,gg(e,n)))}function Lc(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,mg(t),t=t.next;while(t!==a)}e.action=null}function mg(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function vg(e,t){return t}function af(e,t){if(ue){var n=Oe.formState;if(n!==null){e:{var a=oe;if(ue){if(Ve){t:{for(var i=Ve,l=ln;i.nodeType!==8;){if(!l){i=null;break t}if(i=rn(i.nextSibling),i===null){i=null;break t}}l=i.data,i=l==="F!"||l==="F"?i:null}if(i){Ve=rn(i.nextSibling),a=i.data==="F!";break e}}Ta(a)}a=!1}a&&(t=n[0])}}return n=Ct(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vg,lastRenderedState:t},n.queue=a,n=Og.bind(null,oe,a),a.dispatch=n,a=Bc(!1),l=Ju.bind(null,oe,!1,a.queue),a=Ct(),i={state:t,dispatch:null,action:e,pending:null},a.queue=i,n=u1.bind(null,oe,i,l,n),i.dispatch=n,a.memoizedState=e,[t,n,!1]}function lf(e){var t=Je();return bg(t,De,e)}function bg(e,t,n){if(t=Qu(e,t,vg)[0],e=Kr(Xn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=ar(t)}catch(r){throw r===$i?Yo:r}else a=t;t=Je();var i=t.queue,l=i.dispatch;return n!==t.memoizedState&&(oe.flags|=2048,ji(9,{destroy:void 0},d1.bind(null,i,n),null)),[a,l,e]}function d1(e,t){e.action=t}function rf(e){var t=Je(),n=De;if(n!==null)return bg(t,n,e);Je(),t=t.memoizedState,n=Je();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function ji(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=oe.updateQueue,t===null&&(t=Qo(),oe.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function yg(){return Je().memoizedState}function Fr(e,t,n,a){var i=Ct();oe.flags|=e,i.memoizedState=ji(1|t,{destroy:void 0},n,a===void 0?null:a)}function Zo(e,t,n,a){var i=Je();a=a===void 0?null:a;var l=i.memoizedState.inst;De!==null&&a!==null&&Pu(a,De.memoizedState.deps)?i.memoizedState=ji(t,l,n,a):(oe.flags|=e,i.memoizedState=ji(1|t,l,n,a))}function of(e,t){Fr(8390656,8,e,t)}function Xu(e,t){Zo(2048,8,e,t)}function p1(e){oe.flags|=4;var t=oe.updateQueue;if(t===null)t=Qo(),oe.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function xg(e){var t=Je().memoizedState;return p1({ref:t,nextImpl:e}),function(){if((xe&2)!==0)throw Error(T(440));return t.impl.apply(void 0,arguments)}}function wg(e,t){return Zo(4,2,e,t)}function Sg(e,t){return Zo(4,4,e,t)}function kg(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ag(e,t,n){n=n!=null?n.concat([e]):null,Zo(4,4,kg.bind(null,t,e),n)}function Zu(){}function Tg(e,t){var n=Je();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&Pu(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Cg(e,t){var n=Je();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&Pu(t,a[1]))return a[0];if(a=e(),Fa){sa(!0);try{e()}finally{sa(!1)}}return n.memoizedState=[a,t],a}function Ku(e,t,n){return n===void 0||(Qn&1073741824)!==0&&(he&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=bm(),oe.lanes|=e,Ea|=e,n)}function Ng(e,t,n,a){return Zt(n,t)?n:Ca.current!==null?(e=Ku(e,n,a),Zt(e,t)||(tt=!0),e):(Qn&106)===0||(Qn&1073741824)!==0&&(he&261930)===0?(tt=!0,e.memoizedState=n):(e=bm(),oe.lanes|=e,Ea|=e,t)}function Eg(e,t,n,a,i){var l=we.p;we.p=l!==0&&8>l?l:8;var r=te.T,o={};o.types=r!==null?r.types:null,te.T=o,Ju(e,!1,t,n);try{var s=i(),c=te.S;if(c!==null&&c(o,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=o1(s,a);El(e,t,d,Xt(e))}else El(e,t,a,Xt(e))}catch(h){El(e,t,{then:function(){},status:"rejected",reason:h},Xt())}finally{we.p=l,r!==null&&o.types!==null&&(r.types=o.types),te.T=r}}function f1(){}function Uc(e,t,n,a){if(e.tag!==5)throw Error(T(476));var i=Mg(e).queue;Eg(e,i,t,Pa,n===null?f1:function(){return Rg(e),n(a)})}function Mg(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Pa,baseState:Pa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xn,lastRenderedState:Pa},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Rg(e){var t=Mg(e);t.next===null&&(t=e.alternate.memoizedState),El(e,t.next.queue,{},Xt())}function Fu(){return gt(Zi)}function Dg(){return Je().memoizedState}function zg(){return Je().memoizedState}function h1(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Xt();e=ma(n);var a=va(t,e,n);a!==null&&(_t(a,t,n),Tl(a,t,n)),t={cache:_u()},e.payload=t;return}t=t.return}}function g1(e,t,n){var a=Xt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ko(e)?_g(t,n):(n=Du(e,t,n,a),n!==null&&(_t(n,e,a),Bg(n,t,a)))}function Og(e,t,n){var a=Xt();El(e,t,n,a)}function El(e,t,n,a){var i={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ko(e))_g(t,i);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var r=t.lastRenderedState,o=l(r,n);if(i.hasEagerState=!0,i.eagerState=o,Zt(o,r))return qo(e,t,i,0),Oe===null&&Io(),!1}catch{}finally{}if(n=Du(e,t,i,a),n!==null)return _t(n,e,a),Bg(n,t,a),!0}return!1}function Ju(e,t,n,a){if(a={lane:2,revertLane:sd(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ko(e)){if(t)throw Error(T(479))}else t=Du(e,n,a,2),t!==null&&_t(t,e,2)}function Ko(e){var t=e.alternate;return e===oe||t!==null&&t===oe}function _g(e,t){Oi=wo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Bg(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,yh(e,n)}}var ko={readContext:gt,use:Xo,useCallback:Ke,useContext:Ke,useEffect:Ke,useImperativeHandle:Ke,useLayoutEffect:Ke,useInsertionEffect:Ke,useMemo:Ke,useReducer:Ke,useRef:Ke,useState:Ke,useDebugValue:Ke,useDeferredValue:Ke,useTransition:Ke,useSyncExternalStore:Ke,useId:Ke,useHostTransitionStatus:Ke,useFormState:Ke,useActionState:Ke,useOptimistic:Ke,useMemoCache:Ke,useCacheRefresh:Ke,useEffectEvent:Ke},Lg={readContext:gt,use:Xo,useCallback:function(e,t){return Ct().memoizedState=[e,t===void 0?null:t],e},useContext:gt,useEffect:of,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Fr(4194308,4,kg.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Fr(4194308,4,e,t)},useInsertionEffect:function(e,t){Fr(4,2,e,t)},useMemo:function(e,t){var n=Ct();t=t===void 0?null:t;var a=e();if(Fa){sa(!0);try{e()}finally{sa(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=Ct();if(n!==void 0){var i=n(t);if(Fa){sa(!0);try{n(t)}finally{sa(!1)}}}else i=t;return a.memoizedState=a.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},a.queue=e,e=e.dispatch=g1.bind(null,oe,e),[a.memoizedState,e]},useRef:function(e){var t=Ct();return e={current:e},t.memoizedState=e},useState:function(e){e=Bc(e);var t=e.queue,n=Og.bind(null,oe,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Zu,useDeferredValue:function(e,t){var n=Ct();return Ku(n,e,t)},useTransition:function(){var e=Bc(!1);return e=Eg.bind(null,oe,e.queue,!0,!1),Ct().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=oe,i=Ct();if(ue){if(n===void 0)throw Error(T(407));n=n()}else{if(n=t(),Oe===null)throw Error(T(349));(he&127)!==0||cg(a,t,n)}i.memoizedState=n;var l={value:n,getSnapshot:t};return i.queue=l,of(dg.bind(null,a,l,e),[e]),a.flags|=2048,ji(9,{destroy:void 0},ug.bind(null,a,l,n,t),null),n},useId:function(){var e=Ct(),t=Oe.identifierPrefix;if(ue){var n=Rn,a=Mn;n=(a&~(1<<32-Qt(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=So++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=s1++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Fu,useFormState:af,useActionState:af,useOptimistic:function(e){var t=Ct();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ju.bind(null,oe,!0,n),n.dispatch=t,[e,t]},useMemoCache:Yu,useCacheRefresh:function(){return Ct().memoizedState=h1.bind(null,oe)},useEffectEvent:function(e){var t=Ct(),n={impl:e};return t.memoizedState=n,function(){if((xe&2)!==0)throw Error(T(440));return n.impl.apply(void 0,arguments)}}},Ug={readContext:gt,use:Xo,useCallback:Tg,useContext:gt,useEffect:Xu,useImperativeHandle:Ag,useInsertionEffect:wg,useLayoutEffect:Sg,useMemo:Cg,useReducer:Kr,useRef:yg,useState:function(){return Kr(Xn)},useDebugValue:Zu,useDeferredValue:function(e,t){var n=Je();return Ng(n,De.memoizedState,e,t)},useTransition:function(){var e=Kr(Xn)[0],t=Je().memoizedState;return[typeof e=="boolean"?e:ar(e),t]},useSyncExternalStore:sg,useId:Dg,useHostTransitionStatus:Fu,useFormState:lf,useActionState:lf,useOptimistic:function(e,t){var n=Je();return hg(n,De,e,t)},useMemoCache:Yu,useCacheRefresh:zg,useEffectEvent:xg},m1={readContext:gt,use:Xo,useCallback:Tg,useContext:gt,useEffect:Xu,useImperativeHandle:Ag,useInsertionEffect:wg,useLayoutEffect:Sg,useMemo:Cg,useReducer:Xs,useRef:yg,useState:function(){return Xs(Xn)},useDebugValue:Zu,useDeferredValue:function(e,t){var n=Je();return De===null?Ku(n,e,t):Ng(n,De.memoizedState,e,t)},useTransition:function(){var e=Xs(Xn)[0],t=Je().memoizedState;return[typeof e=="boolean"?e:ar(e),t]},useSyncExternalStore:sg,useId:Dg,useHostTransitionStatus:Fu,useFormState:rf,useActionState:rf,useOptimistic:function(e,t){var n=Je();return De!==null?hg(n,De,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Yu,useCacheRefresh:zg,useEffectEvent:xg};function Zs(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:_e({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Hc={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Xt(),i=ma(a);i.payload=t,n!=null&&(i.callback=n),t=va(e,i,a),t!==null&&(_t(t,e,a),Tl(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Xt(),i=ma(a);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=va(e,i,a),t!==null&&(_t(t,e,a),Tl(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Xt(),a=ma(n);a.tag=2,t!=null&&(a.callback=t),t=va(e,a,n),t!==null&&(_t(t,e,n),Tl(t,e,n))}};function sf(e,t,n,a,i,l,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,l,r):t.prototype&&t.prototype.isPureReactComponent?!Ul(n,a)||!Ul(i,l):!0}function cf(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&Hc.enqueueReplaceState(t,t.state,null)}function Ja(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=_e({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}function Hg(e){fo(e)}function Vg(e){console.error(e)}function Pg(e){fo(e)}function Ao(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function uf(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Vc(e,t,n){return n=ma(n),n.tag=3,n.payload={element:null},n.callback=function(){Ao(e,t)},n}function jg(e){return e=ma(e),e.tag=3,e}function Ig(e,t,n,a){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var l=a.value;e.payload=function(){return i(l)},e.callback=function(){uf(t,n,a)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){uf(t,n,a),typeof i!="function"&&(xa===null?xa=new Set([this]):xa.add(this));var o=a.stack;this.componentDidCatch(a.value,{componentStack:o!==null?o:""})})}function v1(e,t,n,a,i){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&Qa(t,n,i,!0),n=yt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return St===null?zo():n.alternate===null&&Fe===0&&(Fe=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===bo?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),tc(e,a,i)),!1;case 22:return n.flags|=65536,a===bo?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),tc(e,a,i)),!1}throw Error(T(435,n.tag))}return tc(e,a,i),zo(),!1}if(ue)return t=yt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,a!==Nc&&(e=Error(T(422),{cause:a}),Vl(an(e,n)))):(a!==Nc&&(t=Error(T(423),{cause:a}),Vl(an(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,a=an(a,n),i=Vc(e.stateNode,a,i),Qs(e,i),Fe!==4&&(Fe=2)),!1;var l=Error(T(520),{cause:a});if(l=an(l,n),zl===null?zl=[l]:zl.push(l),Fe!==4&&(Fe=2),t===null)return!0;a=an(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Vc(n.stateNode,a,e),Qs(n,e),!1;case 1:if(t=n.type,l=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(xa===null||!xa.has(l))))return n.flags|=65536,i&=-i,n.lanes|=i,i=jg(i),Ig(i,e,n,a),Qs(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Wu=Error(T(461)),tt=!1;function it(e,t,n,a){t.child=e===null?ng(t,null,n,a):Ka(t,e.child,n,a)}function df(e,t,n,a,i){n=n.render;var l=t.ref;if("ref"in a){var r={};for(var o in a)o!=="ref"&&(r[o]=a[o])}else r=a;return Xa(t),a=ju(e,t,n,r,l,i),o=Iu(),e!==null&&!tt?(qu(e,t,i),Zn(e,t,i)):(ue&&o&&Go(t),t.flags|=1,it(e,t,a,i),t.child)}function pf(e,t,n,a,i){if(e===null){var l=n.type;return typeof l=="function"&&!zu(l)&&l.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=l,qg(e,t,l,a,i)):(e=Qr(n.type,null,a,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!ed(e,i)){var r=l.memoizedProps;if(n=n.compare,n=n!==null?n:Ul,n(r,a)&&e.ref===t.ref)return Zn(e,t,i)}return t.flags|=1,e=In(l,a),e.ref=t.ref,e.return=t,t.child=e}function qg(e,t,n,a,i){if(e!==null){var l=e.memoizedProps;if(Ul(l,a)&&e.ref===t.ref)if(tt=!1,t.pendingProps=a=l,ed(e,i))(e.flags&131072)!==0&&(tt=!0);else return t.lanes=e.lanes,Zn(e,t,i)}return Pc(e,t,n,a,i)}function Gg(e,t,n,a){var i=a.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|n:n,e!==null){for(a=t.child=e.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~l}else a=0,t.child=null;return ff(e,t,l,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Zr(t,l!==null?l.cachePool:null),l!==null?ef(t,l):Oc(),lg(t);else return a=t.lanes=536870912,ff(e,t,l!==null?l.baseLanes|n:n,n,a)}else l!==null?(Zr(t,l.cachePool),ef(t,l),ya(),t.memoizedState=null):(e!==null&&Zr(t,null),Oc(),ya());return it(e,t,i,n),t.child}function Ml(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function ff(e,t,n,a,i){var l=Bu();return l=l===null?null:{parent:et._currentValue,pool:l},t.memoizedState={baseLanes:n,cachePool:l},e!==null&&Zr(t,null),Oc(),lg(t),e!==null&&Qa(e,t,a,!0),t.childLanes=i,null}function Jr(e,t){return t=Fo({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function hf(e,t,n){return Ka(t,e.child,null,n),e=Jr(t,t.pendingProps),e.flags|=2,jt(t),t.memoizedState=null,e}function b1(e,t,n){var a=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ue){if(a.mode==="hidden")return e=Jr(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ml(null,e);if(_c(t),(e=Ve)?(e=Gm(e,ln),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Aa!==null?{id:Mn,overflow:Rn}:null,retryLane:536870912,hydrationErrors:null},n=Kh(e),n.return=t,t.child=n,dt=t,Ve=null)):e=null,e===null)throw Ta(t);return t.lanes=536870912,null}return Jr(t,a)}var l=e.memoizedState;if(l!==null){var r=l.dehydrated;if(_c(t),i)if(t.flags&256)t.flags&=-257,t=hf(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(T(558));else if(tt||Qa(e,t,n,!1),i=(n&e.childLanes)!==0,tt||i){if(Ca.current===null){if(a=Oe,a!==null&&(r=xh(a,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,ni(e,r),_t(a,e,r),Wu;zo()}t=hf(e,t,n)}else e=l.treeContext,Ve=rn(r.nextSibling),dt=t,ue=!0,ga=null,ln=!1,e!==null&&Jh(t,e),t=Jr(t,a),t.flags|=134221824;return t}return e=In(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function fi(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(T(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Pc(e,t,n,a,i){return Xa(t),n=ju(e,t,n,a,void 0,i),a=Iu(),e!==null&&!tt?(qu(e,t,i),Zn(e,t,i)):(ue&&a&&Go(t),t.flags|=1,it(e,t,n,i),t.child)}function gf(e,t,n,a,i,l){return Xa(t),t.updateQueue=null,n=og(t,a,n,i),rg(e),a=Iu(),e!==null&&!tt?(qu(e,t,l),Zn(e,t,l)):(ue&&a&&Go(t),t.flags|=1,it(e,t,n,l),t.child)}function mf(e,t,n,a,i){if(Xa(t),t.stateNode===null){var l=Ai,r=n.contextType;typeof r=="object"&&r!==null&&(l=gt(r)),l=new n(a,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=Hc,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=a,l.state=t.memoizedState,l.refs={},Uu(t),r=n.contextType,l.context=typeof r=="object"&&r!==null?gt(r):Ai,l.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Zs(t,n,r,a),l.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(r=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),r!==l.state&&Hc.enqueueReplaceState(l,l.state,null),Nl(t,a,l,i),Cl(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){l=t.stateNode;var o=t.memoizedProps,s=Ja(n,o);l.props=s;var c=l.context,d=n.contextType;r=Ai,typeof d=="object"&&d!==null&&(r=gt(d));var h=n.getDerivedStateFromProps;d=typeof h=="function"||typeof l.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,d||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(o||c!==r)&&cf(t,l,a,r),ra=!1;var u=t.memoizedState;l.state=u,Nl(t,a,l,i),Cl(),c=t.memoizedState,o||u!==c||ra?(typeof h=="function"&&(Zs(t,n,h,a),c=t.memoizedState),(s=ra||sf(t,n,s,a,u,c,r))?(d||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=c),l.props=a,l.state=c,l.context=r,a=s):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{l=t.stateNode,Dc(e,t),r=t.memoizedProps,d=Ja(n,r),l.props=d,h=t.pendingProps,u=l.context,c=n.contextType,s=Ai,typeof c=="object"&&c!==null&&(s=gt(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(r!==h||u!==s)&&cf(t,l,a,s),ra=!1,u=t.memoizedState,l.state=u,Nl(t,a,l,i),Cl();var f=t.memoizedState;r!==h||u!==f||ra||e!==null&&e.dependencies!==null&&vo(e.dependencies)?(typeof o=="function"&&(Zs(t,n,o,a),f=t.memoizedState),(d=ra||sf(t,n,d,a,u,f,s)||e!==null&&e.dependencies!==null&&vo(e.dependencies))?(c||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(a,f,s),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(a,f,s)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=f),l.props=a,l.state=f,l.context=s,a=d):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),a=!1)}return l=a,fi(e,t),a=(t.flags&128)!==0,l||a?(l=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&a?(t.child=Ka(t,e.child,null,i),t.child=Ka(t,null,n,i)):it(e,t,n,i),t.memoizedState=l.state,e=t.child):e=Zn(e,t,i),e}function vf(e,t,n,a){return Ya(),t.flags|=256,it(e,t,n,a),t.child}var jc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ic(e){return{baseLanes:e,cachePool:$h()}}function qc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=qt),e}function Yg(e,t,n){var a=t.pendingProps,i=!1,l=(t.flags&128)!==0,r;if((r=l)||(r=e!==null&&e.memoizedState===null?!1:(vt.current&2)!==0),r&&(i=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(ue){if(i?ba(t):ya(),(e=Ve)?(e=Gm(e,ln),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Aa!==null?{id:Mn,overflow:Rn}:null,retryLane:536870912,hydrationErrors:null},n=Kh(e),n.return=t,t.child=n,dt=t,Ve=null)):e=null,e===null)throw Ta(t);return pd(e)?t.lanes=32:t.lanes=536870912,null}return l=a.children,a=a.fallback,i?(ya(),i=t.mode,l=Fo({mode:"hidden",children:l},i),a=ja(a,i,n,null),l.return=t,a.return=t,l.sibling=a,t.child=l,a=t.child,a.memoizedState=Ic(n),a.childLanes=qc(e,r,n),t.memoizedState=jc,Ml(null,a)):(ba(t),$u(t,l))}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(s!==null)return y1(e,t,l,r,a,s,o,n)}return i?(ya(),i=a.fallback,l=t.mode,o=e.child,s=o.sibling,a=In(o,{mode:"hidden",children:a.children}),a.subtreeFlags=o.subtreeFlags&1206910976,s!==null?i=In(s,i):(i=ja(i,l,n,null),i.flags|=2),i.return=t,a.return=t,a.sibling=i,t.child=a,Ml(null,a),a=t.child,i=e.child.memoizedState,i===null?i=Ic(n):(l=i.cachePool,l!==null?(o=et._currentValue,l=l.parent!==o?{parent:o,pool:o}:l):l=$h(),i={baseLanes:i.baseLanes|n,cachePool:l}),a.memoizedState=i,a.childLanes=qc(e,r,n),t.memoizedState=jc,Ml(e.child,a)):(ba(t),n=e.child,e=n.sibling,n=In(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function $u(e,t){return t=Fo({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Fo(e,t){return e=Ot(22,e,null,t),e.lanes=0,e}function zr(e,t,n){return Ka(t,e.child,null,n),e=$u(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function y1(e,t,n,a,i,l,r,o){if(n)return t.flags&256?(ba(t),t.flags&=-257,zr(e,t,o)):t.memoizedState!==null?(ya(),t.child=e.child,t.flags|=128,null):(ya(),l=i.fallback,r=t.mode,i=Fo({mode:"visible",children:i.children},r),l=ja(l,r,o,null),l.flags|=2,i.return=t,l.return=t,i.sibling=l,t.child=i,Ka(t,e.child,null,o),i=t.child,i.memoizedState=Ic(o),i.childLanes=qc(e,a,o),t.memoizedState=jc,Ml(null,i));if(ba(t),pd(l)){if(a=l.nextSibling&&l.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(i=Error(T(419)),i.stack="",i.digest=a,Vl({value:i,source:null,stack:null})),zr(e,t,o)}if(tt||Qa(e,t,o,!1),a=(o&e.childLanes)!==0,tt||a){if(Ca.current!==null)return zr(e,t,o);if(a=Oe,a!==null&&(i=xh(a,o),i!==0&&i!==r.retryLane))throw r.retryLane=i,ni(e,i),_t(a,e,i),Wu;return hu(l)||zo(),zr(e,t,o)}return hu(l)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Ve=rn(l.nextSibling),dt=t,ue=!0,ga=null,ln=!1,e!==null&&Jh(t,e),t=$u(t,i.children),t.flags|=134221824,t)}function bf(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Xr(e.return,t,n)}function yf(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&xo(n)===null&&(t=e),e=e.sibling}return t}function Or(e,t,n,a,i,l){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i,treeForkCount:l}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=a,r.tail=n,r.tailMode=i,r.treeForkCount=l)}function Ks(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Gc(e,t,n){var a=t.pendingProps,i=a.revealOrder,l=a.tail;a=a.children;var r=vt.current;if(t.flags&128)return jl(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,jl(t,r),i==="backwards"&&e!==null?(Ks(e),it(e,t,a,n),Ks(e)):it(e,t,a,n),a=ue?Hl:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&bf(e,n,t);else if(e.tag===19)bf(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":n=yf(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,Ks(t)),Or(t,!0,i,null,l,a);break;case"unstable_legacy-backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&xo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Or(t,!0,n,null,l,a);break;case"together":Or(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=yf(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Or(t,!1,i,n,l,a)}return t.child}function xf(e,t,n){var a=t.pendingProps;return ua(t,t.type,a.value),it(e,t,a.children,n),t.child}function Zn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ea|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Qa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(T(153));if(t.child!==null){for(e=t.child,n=In(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=In(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ed(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&vo(e)))}function x1(e,t,n){switch(t.tag){case 3:so(t,t.stateNode.containerInfo),ua(t,et,e.memoizedState.cache),Ya();break;case 27:case 5:vc(t);break;case 4:so(t,t.stateNode.containerInfo);break;case 10:ua(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,_c(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return ba(t),t.flags|=128,null;a=Qa(e,t,n,!1);var i=t.child.childLanes;return a||(n&i)!==0?Yg(e,t,n):(ba(t),e=Zn(e,t,n),e!==null?e.sibling:null)}ba(t);break;case 19:if(t.flags&128)return Gc(e,t,n);if(i=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(Qa(e,t,n,!1),a=(n&t.childLanes)!==0),i){if(a)return Gc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),jl(t,vt.current),a)break;return null;case 22:return t.lanes=0,Gg(e,t,n,t.pendingProps);case 24:ua(t,et,e.memoizedState.cache)}return Zn(e,t,n)}function Qg(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)tt=!0;else{if(!ed(e,n)&&(t.flags&128)===0)return tt=!1,x1(e,t,n);tt=(e.flags&131072)!==0}else tt=!1,ue&&(t.flags&1048576)!==0&&Fh(t,Hl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=La(t.elementType),t.type=e,typeof e=="function")zu(e)?(a=Ja(e,a),t.tag=1,t=mf(null,t,e,a,n)):(t.tag=0,t=Pc(null,t,e,a,n));else{if(e!=null){var i=e.$$typeof;if(i===yu){t.tag=11,t=df(null,t,e,a,n);break e}else if(i===xu){t.tag=14,t=pf(null,t,e,a,n);break e}else if(i===Nn){t.tag=10,t.type=e,t=xf(null,t,n);break e}}throw t=gc(e)||e,Error(T(306,t,""))}}return t;case 0:return Pc(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,i=Ja(a,t.pendingProps),mf(e,t,a,i,n);case 3:e:{if(so(t,t.stateNode.containerInfo),e===null)throw Error(T(387));a=t.pendingProps;var l=t.memoizedState;i=l.element,Dc(e,t),Nl(t,a,null,n);var r=t.memoizedState;if(a=r.cache,ua(t,et,a),a!==l.cache&&Mc(t,[et],n,!0),Cl(),a=r.element,l.isDehydrated)if(l={element:a,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=vf(e,t,a,n);break e}else if(a!==i){i=an(Error(T(424)),t),Vl(i),t=vf(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ve=rn(e.firstChild),dt=t,ue=!0,ga=null,ln=!0,n=ng(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Ya(),a===i){t=Zn(e,t,n);break e}it(e,t,a,n)}t=t.child}return t;case 26:return fi(e,t),e===null?(n=Xf(t.type,null,t.pendingProps,null))?t.memoizedState=n:ue||(t.stateNode=Bm(t.type,t.pendingProps,ha.current,t)):t.memoizedState=Xf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return vc(t),e===null&&ue&&(a=t.stateNode=Ym(t.type,t.pendingProps,ha.current),dt=t,ln=!0,i=Ve,Ra(t.type)?(gu=i,Ve=rn(a.firstChild)):Ve=i),it(e,t,t.pendingProps.children,n),fi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ue&&((i=a=Ve)&&(a=py(a,t.type,t.pendingProps,ln),a!==null?(t.stateNode=a,dt=t,Ve=rn(a.firstChild),ln=!1,i=!0):i=!1),i||Ta(t)),vc(t),i=t.type,l=t.pendingProps,r=e!==null?e.memoizedProps:null,a=l.children,du(i,l)?a=null:r!==null&&du(i,r)&&(t.flags|=32),t.memoizedState!==null&&(i=ju(e,t,c1,null,null,n),Zi._currentValue=i),fi(e,t),it(e,t,a,n),t.child;case 6:return e===null&&ue&&((e=n=Ve)&&(n=fy(n,t.pendingProps,ln),n!==null?(t.stateNode=n,dt=t,Ve=null,e=!0):e=!1),e||Ta(t)),null;case 13:return Yg(e,t,n);case 4:return so(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Ka(t,null,a,n):it(e,t,a,n),t.child;case 11:return df(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,fi(e,t),it(e,t,a,n),t.child;case 8:return it(e,t,t.pendingProps.children,n),t.child;case 12:return it(e,t,t.pendingProps.children,n),t.child;case 10:return xf(e,t,n);case 9:return i=t.type._context,a=t.pendingProps.children,Xa(t),i=gt(i),a=a(i),t.flags|=1,it(e,t,a,n),t.child;case 14:return pf(e,t,t.type,t.pendingProps,n);case 15:return qg(e,t,t.type,t.pendingProps,n);case 19:return Gc(e,t,n);case 31:return b1(e,t,n);case 22:return Gg(e,t,n,t.pendingProps);case 24:return Xa(t),a=gt(et),e===null?(i=Bu(),i===null&&(i=Oe,l=_u(),i.pooledCache=l,l.refCount++,l!==null&&(i.pooledCacheLanes|=n),i=l),t.memoizedState={parent:a,cache:i},Uu(t),ua(t,et,i)):((e.lanes&n)!==0&&(Dc(e,t),Nl(t,null,null,n),Cl()),i=e.memoizedState,l=t.memoizedState,i.parent!==a?(i={parent:a,cache:a},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),ua(t,et,a)):(a=l.cache,ua(t,et,a),a!==i.cache&&Mc(t,[et],n,!0))),it(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:ue&&Go(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:fi(e,t),it(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(T(156,t.tag))}function Vn(e){e.flags|=4}function Fs(e,t,n,a,i){var l;if((l=(e.mode&32)!==0)&&(l=n===null?Ff(t,a):Ff(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),l){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(wm())e.flags|=8192;else throw qa=bo,Lu}else e.flags&=-16777217}function wf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Km(t))if(wm())e.flags|=8192;else throw qa=bo,Lu}function _r(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?vh():536870912,e.lanes|=t,Ii|=t)}function pl(e,t){if(!ue)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function He(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&1206910976,a|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function w1(e,t,n){var a=t.pendingProps;switch(Ou(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return He(t),null;case 1:return He(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),qn(et),Hi(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(di(t)?Vn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ys())),He(t),null;case 26:var i=t.type,l=t.memoizedState;return e===null?(Vn(t),l!==null?(He(t),wf(t,l)):(He(t),Fs(t,i,null,a,n))):l?l!==e.memoizedState?(Vn(t),He(t),wf(t,l)):(He(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&Vn(t),He(t),Fs(t,i,e,a,n)),null;case 27:if(co(t),n=ha.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Vn(t);else{if(!a){if(t.stateNode===null)throw Error(T(166));return He(t),t.subtreeFlags&=-33554433,null}e=Dn.current,di(t)?Xp(t,e):(e=Ym(i,a,n),t.stateNode=e,Vn(t))}return He(t),t.subtreeFlags&=-33554433,null;case 5:if(co(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Vn(t);else{if(!a){if(t.stateNode===null)throw Error(T(166));return He(t),t.subtreeFlags&=-33554433,null}if(l=Dn.current,di(t))Xp(t,l);else{var r=Yl(ha.current);switch(l){case 1:l=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:l=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":l=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":l=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":l=r.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof a.is=="string"?r.createElement("select",{is:a.is}):r.createElement("select"),a.multiple?l.multiple=!0:a.size&&(l.size=a.size);break;default:l=typeof a.is=="string"?r.createElement(i,{is:a.is}):r.createElement(i)}}l[ht]=t,l[Lt]=a;e:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)l.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break e;for(;r.sibling===null;){if(r.return===null||r.return===t)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=l;e:switch(bt(l,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Vn(t)}}return He(t),t.subtreeFlags&=-33554433,Fs(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Vn(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(T(166));if(e=ha.current,di(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,i=dt,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}e[ht]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Om(e.nodeValue,n)),e||Ta(t,!0)}else e=Yl(e).createTextNode(a),e[ht]=t,t.stateNode=e}return He(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=di(t),n!==null){if(e===null){if(!a)throw Error(T(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(T(557));e[ht]=t}else Ya(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;He(t),e=!1}else n=Ys(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(jt(t),t):(jt(t),null);if((t.flags&128)!==0)throw Error(T(558))}return He(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=di(t),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(T(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(T(317));i[ht]=t}else Ya(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;He(t),i=!1}else i=Ys(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(jt(t),t):(jt(t),null)}return jt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==i&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),_r(t,t.updateQueue),He(t),null);case 4:return Hi(),e===null&&cd(t.stateNode.containerInfo),t.flags|=67108864,He(t),null;case 10:return qn(t.type),He(t),null;case 19:if(Vu(t),a=t.memoizedState,a===null)return He(t),null;if(i=(t.flags&128)!==0,l=a.rendering,l===null)if(i)pl(a,!1);else{if(Fe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=xo(e),l!==null){for(t.flags|=128,pl(a,!1),e=l.updateQueue,t.updateQueue=e,_r(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Zh(n,e),n=n.sibling;return jl(t,vt.current&1|2),ue&&Pn(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Gt()>Ro&&(t.flags|=128,i=!0,pl(a,!1),t.lanes=4194304)}else{if(!i)if(e=xo(l),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,_r(t,e),pl(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!l.alternate&&!ue)return He(t),null}else 2*Gt()-a.renderingStartTime>Ro&&n!==536870912&&(t.flags|=128,i=!0,pl(a,!1),t.lanes=4194304);a.isBackwards?(l.sibling=t.child,t.child=l):(e=a.last,e!==null?e.sibling=l:t.child=l,a.last=l)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Gt(),e.sibling=null,l=vt.current,l=i?l&1|2:l&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||ue?jl(t,l):(n=l,Pe(yt,t),Pe(vt,n),St===null&&(St=t)),ue&&Pn(t,a.treeForkCount),e}return He(t),null;case 22:case 23:return jt(t),Hu(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(He(t),t.subtreeFlags&6&&(t.flags|=8192)):He(t),n=t.updateQueue,n!==null&&_r(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&mt(Ia),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),qn(et),He(t),null;case 25:return null;case 30:return t.flags|=33554432,He(t),null}throw Error(T(156,t.tag))}function S1(e,t){switch(Ou(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return qn(et),Hi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return co(t),null;case 31:if(t.memoizedState!==null){if(jt(t),t.alternate===null)throw Error(T(340));Ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(jt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(T(340));Ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Vu(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Hi(),null;case 10:return qn(t.type),null;case 22:case 23:return jt(t),Hu(),e!==null&&mt(Ia),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return qn(et),null;case 25:return null;default:return null}}function Xg(e,t){switch(Ou(t),t.tag){case 3:qn(et),Hi();break;case 26:case 27:case 5:co(t);break;case 4:Hi();break;case 31:t.memoizedState!==null&&jt(t);break;case 13:jt(t);break;case 19:Vu(t);break;case 10:qn(t.type);break;case 22:case 23:jt(t),Hu(),e!==null&&mt(Ia);break;case 24:qn(et)}}function ir(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){a=void 0;var l=n.create,r=n.inst;a=l(),r.destroy=a}n=n.next}while(n!==i)}}catch(o){Me(t,t.return,o)}}function Na(e,t,n){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var l=i.next;a=l;do{if((a.tag&e)===e){var r=a.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=t;var s=n,c=o;try{c()}catch(d){Me(i,s,d)}}}a=a.next}while(a!==l)}}catch(d){Me(t,t.return,d)}}function Zg(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{ig(t,n)}catch(a){Me(e,e.return,a)}}}function Kg(e,t,n){n.props=Ja(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Me(e,t,a)}}function Tn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var i=e.stateNode,l=Yn(e.memoizedProps,i);(i.ref===null||i.ref.name!==l)&&(i.ref=Vm(l)),a=i.ref;break;case 7:if(e.stateNode===null){var r=new Kt(e);Bt(e.child,!1,uy,r,void 0,void 0),e.stateNode=r}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(o){Me(e,t,o)}}function ft(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(i){Me(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){Me(e,t,i)}else n.current=null}function To(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)qm(e.stateNode,t[n])}function Sf(e){for(var t=e.return;t!==null&&(nd(t)&&qm(e.stateNode,t.stateNode),!td(t));)t=t.return}function Rl(e){for(var t=e.return;t!==null&&(nd(t)&&dy(e.stateNode,t.stateNode),!td(t));)t=t.return}function td(e){return e.tag===5||e.tag===3||e.tag===27}function nd(e){return e&&e.tag===7&&e.stateNode!==null}function Yc(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){Me(e,e.return,i)}}function Js(e,t,n){try{var a=e.stateNode;Q1(a,e.type,n,t),a[Lt]=t}catch(i){Me(e,e.return,i)}}function Fg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ra(e.type)||e.tag===4}function Ws(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Fg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ra(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Qc(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=En)),To(e,a),ve=!0;else if(i!==4&&(i===27&&(To(e,a),a=null,Ra(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Qc(e,t,n,a),e=e.sibling;e!==null;)Qc(e,t,n,a),e=e.sibling}function Co(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),To(e,a),ve=!0;else if(i!==4&&(i===27&&(To(e,a),a=null,Ra(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Co(e,t,n,a),e=e.sibling;e!==null;)Co(e,t,n,a),e=e.sibling}function Jg(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);bt(t,a,n),t[ht]=e,t[Lt]=n}catch(l){Me(e,e.return,l)}}var No=!1,It=null;function kf(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(No=!0)}var Cn=null;function Af(){var e=Cn;return Cn=null,e}var zt=0;function el(e,t,n,a,i){return zt=0,Wg(e.child,t,n,a,i)}function Wg(e,t,n,a,i){for(var l=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(a!==null){var o=pu(r);a.push(o),o.view&&(l=!0)}else l||pu(r).view&&(l=!0);No=!0,Lm(r,zt===0?t:t+"_"+zt,n),zt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Wg(e.child,t,n,a,i)&&(l=!0));e=e.sibling}return l}function On(e,t){for(;e!==null;)e.tag===5?Um(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||On(e.child,t)),e=e.sibling}function Wr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Wr(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(T(544));var n=t.name;t=Jn(t.default,t.share),t!=="none"&&(el(e,n,t,null,!1)||On(e.child,!1))}e=e.sibling}}function Xc(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,i=Yn(a,n),l=Jn(a.default,n.paired?a.share:a.enter);l!=="none"?el(e,i,l,null,!1)?(Wr(e),n.paired||t||qi(e,a.onEnter)):On(e.child,!1):Wr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Xc(e,t),e=e.sibling;else Wr(e)}function Zc(e){if(It!==null&&It.size!==0){var t=It;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var i=t.get(a);if(i!==void 0){var l=Jn(n.default,n.share);if(l!=="none"&&(el(e,a,l,null,!1)?(l=e.stateNode,i.paired=l,l.paired=i,qi(e,n.onShare)):On(e.child,!1)),t.delete(a),t.size===0)break}}}Zc(e)}e=e.sibling}}}function Kc(e){if(e.tag===30){var t=e.memoizedProps,n=Yn(t,e.stateNode),a=It!==null?It.get(n):void 0,i=Jn(t.default,a!==void 0?t.share:t.exit);i!=="none"&&(el(e,n,i,null,!1)?a!==void 0?(i=e.stateNode,a.paired=i,i.paired=a,It.delete(n),qi(e,t.onShare)):qi(e,t.onExit):On(e.child,!1)),It!==null&&Zc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Kc(e),e=e.sibling;else It!==null&&Zc(e)}function $g(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Yn(t,e.stateNode);t=Jn(t.default,t.update),e.flags&=-5,t!=="none"&&el(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&$g(e);e=e.sibling}}function Fc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,On(e.child,!1))}Fc(e)}e=e.sibling}}function $r(e){if(e.tag===30)e.stateNode.paired=null,On(e.child,!1),Fc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)$r(e),e=e.sibling;else Fc(e)}function em(e){for(e=e.child;e!==null;)e.tag===30?On(e.child,!1):(e.subtreeFlags&33554432)!==0&&em(e),e=e.sibling}function ad(e,t,n,a,i,l,r){for(var o=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(l!==null&&zt<l.length){var c=l[zt],d=pu(s);(c.view||d.view)&&(o=!0);var h;if(h=(e.flags&4)===0)if(d.clip)h=!0;else{h=c.rect;var u=d.rect;h=h.y!==u.y||h.x!==u.x||h.height!==u.height||h.width!==u.width}h&&(e.flags|=4),d.abs?d=!c.abs:(c=c.rect,d=d.rect,d=c.height!==d.height||c.width!==d.width),d&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Lm(s,zt===0?n:n+"_"+zt,i),o&&(e.flags&4)!==0||(Cn===null&&(Cn=[]),Cn.push(s,zt===0?a:a+"_"+zt,t.memoizedProps)),zt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:ad(e,t.child,n,a,i,l,r)&&(o=!0));t=t.sibling}return o}function tm(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,i=Yn(n,a),l=Jn(n.default,n.update);if(t){a=a.clones;var r=a===null?null:a.map(W1)}else r=e.memoizedState,e.memoizedState=null;a=e;var o=e.child;zt=0,i=ad(a,o,i,i,l,r,!1),(e.flags&4)!==0&&i&&(t||qi(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&tm(e,t);e=e.sibling}}var st=!1,ke=!1,Sn=!1,$s=!1,Tf=typeof WeakSet=="function"?WeakSet:Set,ct=null,kn=!1,xl=!1,Eo=!1,Jc=!1;function k1(e,t,n){if(e=e.containerInfo,cu=Ki,e=Ph(e),Mu(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var l=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{a.nodeType,r.nodeType}catch{a=null;break e}var o=0,s=-1,c=-1,d=0,h=0,u=e,f=null;t:for(;;){for(var w;u!==a||l!==0&&u.nodeType!==3||(s=o+l),u!==r||i!==0&&u.nodeType!==3||(c=o+i),u.nodeType===3&&(o+=u.nodeValue.length),(w=u.firstChild)!==null;)f=u,u=w;for(;;){if(u===e)break t;if(f===a&&++d===l&&(s=o),f===r&&++h===i&&(c=o),(w=u.nextSibling)!==null)break;u=f,f=u.parentNode}u=w}a=s===-1||c===-1?null:{start:s,end:c}}else a=null}a=a||{start:0,end:0}}else a=null;for(uu={focusedElem:e,selectionRange:a},Ki=!1,n=(n&335544064)===n,ct=t,t=n?9270:1024;ct!==null;){if(e=ct,n&&(a=e.deletions,a!==null))for(l=0;l<a.length;l++)n&&Kc(a[l]);if(e.alternate===null&&(e.flags&2)!==0)n&&kf(e),Br(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&Kc(a),Br(n);continue}else if(a!==null&&a.memoizedState!==null){n&&kf(e),Br(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,ct=a):(n&&$g(e),Br(n))}}It=null}function Br(e){for(;ct!==null;){var t=ct,n=e,a=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&a!==null){n=void 0,i=a.memoizedProps,a=a.memoizedState;var l=t.stateNode;try{var r=Ja(t.type,i);n=l.getSnapshotBeforeUpdate(r,a),l.__reactInternalSnapshotBeforeUpdate=n}catch(o){Me(t,t.return,o)}}break;case 3:if((i&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)fu(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":fu(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=Yn(a.memoizedProps,a.stateNode),i=t.memoizedProps,i=Jn(i.default,i.update),i!=="none"&&el(a,n,i,a.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(T(163))}if(a=t.sibling,a!==null){a.return=t.return,ct=a;break}ct=t.return}}function nm(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:An(e,n),a&4&&ir(5,n);break;case 1:if(An(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Me(n,n.return,r)}else{var i=Ja(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Me(n,n.return,r)}}a&64&&Zg(n),a&512&&Tn(n,n.return);break;case 3:if(An(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{ig(e,t)}catch(r){Me(n,n.return,r)}}break;case 27:t===null&&a&4&&Jg(n);case 26:case 5:An(e,n),t===null&&a&4&&Yc(n),a&512&&Tn(n,n.return);break;case 12:An(e,n);break;case 31:An(e,n),a&4&&rm(e,n);break;case 13:An(e,n),a&4&&om(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=B1.bind(null,n),hy(e,n))));break;case 22:if(a=n.memoizedState!==null||st,!a){var l=t!==null&&t.memoizedState!==null||ke;t=st,i=ke,st=a,(ke=l)&&!i?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),fn(e,n,a)):An(e,n),st=t,ke=i}break;case 30:An(e,n),a&512&&Tn(n,n.return);break;case 7:a&512&&Tn(n,n.return);default:An(e,n)}}function Wc(e,t){for(e=e.child;e!==null;)am(e,t),e=e.sibling}function am(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var i=e.stateNode,l=e.memoizedProps.style,r=l!=null&&l.hasOwnProperty("display")?l.display:null;i.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(s){Me(e,e.return,s)}$c(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ve=!0}catch(s){Me(e,e.return,s)}break;case 18:try{var o=e.stateNode;t?jf(o,!0):jf(e.stateNode,!1)}catch(s){Me(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Wc(e,t);break;default:Wc(e,t)}}function $c(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:am(n,a);break e;case 22:n.memoizedState===null&&$c(n,a);break e;default:$c(n,a)}}e=e.sibling}}function im(e){var t=e.alternate;t!==null&&(e.alternate=null,im(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ho(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var qe=null,Rt=!1;function pn(e,t,n){for(n=n.child;n!==null;)lm(e,t,n),n=n.sibling}function lm(e,t,n){if(Yt&&typeof Yt.onCommitFiberUnmount=="function")try{Yt.onCommitFiberUnmount(Jl,n)}catch{}switch(n.tag){case 26:ke||ft(n,t),pn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!ke&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ke||ft(n,t),Rl(n);var a=qe,i=Rt;Ra(n.type)&&(qe=n.stateNode,Rt=!1),pn(e,t,n),Qm(n.stateNode,n.type,n.memoizedProps),qe=a,Rt=i;break;case 5:ke||ft(n,t),Rl(n);case 6:if(n.tag===6&&Rl(n),a=qe,i=Rt,qe=null,pn(e,t,n),qe=a,Rt=i,qe!==null)if(Rt)try{(qe.nodeType===9?qe.body:qe.nodeName==="HTML"?qe.ownerDocument.body:qe).removeChild(n.stateNode),ve=!0}catch(l){Me(n,t,l)}else try{qe.removeChild(n.stateNode),ve=!0}catch(l){Me(n,t,l)}break;case 18:qe!==null&&(Rt?(e=qe,Pf(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Fi(e)):Pf(qe,n.stateNode));break;case 4:a=qe,i=Rt,qe=n.stateNode.containerInfo,Rt=!0,pn(e,t,n),qe=a,Rt=i;break;case 0:case 11:case 14:case 15:Na(2,n,t),ke||Na(4,n,t),pn(e,t,n);break;case 1:ke||(ft(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Kg(n,t,a)),pn(e,t,n);break;case 21:pn(e,t,n);break;case 22:ke=(a=ke)||n.memoizedState!==null,pn(e,t,n),ke=a;break;case 30:ft(n,t),pn(e,t,n);break;case 7:ke||ft(n,t),pn(e,t,n);break;default:pn(e,t,n)}}function rm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Fi(e)}catch(n){Me(t,t.return,n)}}}function om(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Fi(e)}catch(n){Me(t,t.return,n)}}function A1(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Tf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Tf),t;default:throw Error(T(435,e.tag))}}function Lr(e,t){var n=A1(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var i=L1.bind(null,e,a);a.then(i,i)}})}function At(e,t,n){var a=t.deletions;if(a!==null)for(var i=0;i<a.length;i++){var l=a[i],r=e,o=t,s=o;e:for(;s!==null;){switch(s.tag){case 27:if(Ra(s.type)){qe=s.stateNode,Rt=!1;break e}break;case 5:qe=s.stateNode,Rt=!1;break e;case 3:case 4:qe=s.stateNode.containerInfo,Rt=!0;break e}s=s.return}if(qe===null)throw Error(T(160));lm(r,o,l),qe=null,Rt=!1,r=l.alternate,r!==null&&(r.return=null),l.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)sm(t,e,n),t=t.sibling}var hn=null;function sm(e,t,n){var a=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var l=0;l<a.length;l++){var r=a[l];r.ref.impl=r.nextImpl}At(t,e,n),Tt(e),i&4&&(Na(3,e,e.return),ir(3,e),Na(5,e,e.return));break;case 1:At(t,e,n),Tt(e),i&512&&(ke||a===null||ft(a,a.return)),i&64&&st&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(l=hn,At(t,e,n),Tt(e),i&512&&(ke||a===null||ft(a,a.return)),i&4)if(i=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(st)e.stateNode=Bm(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=l.ownerDocument||l;t:switch(t){case"title":a=i.getElementsByTagName("title")[0],(!a||a[er]||a[ht]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=i.createElement(t),i.head.insertBefore(a,i.querySelector("head > title"))),bt(a,t,n),a[ht]=e,ut(a),t=a;break e;case"link":if(l=Kf("link","href",i).get(t+(n.href||""))){for(r=0;r<l.length;r++)if(a=l[r],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){l.splice(r,1);break t}}a=i.createElement(t),bt(a,t,n),i.head.appendChild(a);break;case"meta":if(l=Kf("meta","content",i).get(t+(n.content||""))){for(r=0;r<l.length;r++)if(a=l[r],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){l.splice(r,1);break t}}a=i.createElement(t),bt(a,t,n),i.head.appendChild(a);break;default:throw Error(T(468,t))}a[ht]=e,ut(a),t=a}e.stateNode=t}else st||mu(l,e.type,e.stateNode);else e.stateNode=Zf(l,n,e.memoizedProps);else i!==n?(i===null?(t=a.stateNode,t===null||ke||t.parentNode.removeChild(t)):i.count--,n===null?st||mu(l,e.type,e.stateNode):Zf(l,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Js(e,e.memoizedProps,a.memoizedProps);break;case 27:At(t,e,n),Tt(e),i&512&&(ke||a===null||ft(a,a.return)),a!==null&&i&4&&Js(e,e.memoizedProps,a.memoizedProps);break;case 5:if(l=Sn,Sn=!1,At(t,e,n),Sn=l,Tt(e),i&512&&(ke||a===null||ft(a,a.return)),e.flags&32){t=e.stateNode;try{Pi(t,""),ve=!0}catch(d){Me(e,e.return,d)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Js(e,t,a!==null?a.memoizedProps:t)),i&1024&&($s=!0);break;case 6:if(At(t,e,n),Tt(e),i&4){if(e.stateNode===null)throw Error(T(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,ve=!0}catch(d){Me(e,e.return,d)}}break;case 3:if(ve=!1,ao=null,l=hn,hn=Ql(t.containerInfo),At(t,e,n),hn=l,Tt(e),i&4&&a!==null&&a.memoizedState.isDehydrated)try{Fi(t.containerInfo)}catch(d){Me(e,e.return,d)}$s&&($s=!1,cm(e)),ve=!1;break;case 4:i=Sn,Sn=st,a=Rp(),l=hn,hn=Ql(e.stateNode.containerInfo),At(t,e,n),Tt(e),hn=l,ve&&xl&&(Eo=!0),ve=a,Sn=i;break;case 12:At(t,e,n),Tt(e);break;case 31:At(t,e,n),Tt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Lr(e,t)));break;case 13:At(t,e,n),Tt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Jo=Gt()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Lr(e,t)));break;case 22:l=e.memoizedState!==null,r=a!==null&&a.memoizedState!==null;var o=st,s=ke,c=Sn;st=o||l,Sn=c||l,ke=s||r,At(t,e,n),ke=s,Sn=c,st=o,Tt(e),i&8192&&(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,!l||a===null||r||st||ke||(t=r||ke,n=st,a=ke,st=l||st,ke=t,ia(e,2),st=n,ke=a),!l&&Sn||Wc(e,l)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Lr(e,n))));break;case 19:At(t,e,n),Tt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Lr(e,t)));break;case 30:i&512&&(ke||a===null||ft(a,a.return)),i=Rp(),l=xl,r=(n&335544064)===n,o=e.memoizedProps,xl=r&&Jn(o.default,o.update)!=="none",At(t,e,n),Tt(e),r&&a!==null&&ve&&(e.flags|=4),xl=l,ve=i;break;case 21:break;case 7:i&512&&(ke||a===null||ft(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:At(t,e,n),Tt(e)}}function Tt(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Fg(a)){n=a;break}a=a.return}a=null;for(var i=e.return;i!==null;){if(nd(i)){var l=i.stateNode;a===null?a=[l]:a.push(l)}if(td(i))break;i=i.return}var r=a;if(n==null)throw Error(T(160));switch(n.tag){case 27:var o=n.stateNode,s=Ws(e);Co(e,s,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(Pi(c,""),n.flags&=-33);var d=Ws(e);Co(e,d,c,r);break;case 3:case 4:var h=n.stateNode.containerInfo,u=Ws(e);Qc(e,u,h,r);break;default:throw Error(T(161))}}catch(f){Me(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function cm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;cm(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Ki=!0,t.reset(),Ki=!1),e=e.sibling}}function pi(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)um(t,e),t=t.sibling;else tm(t,!1)}function um(e,t){var n=e.alternate;if(n===null)Xc(e,!1);else switch(e.tag){case 3:if(Jc=kn=!1,Af(),pi(t,e),!kn&&!Eo){if(e=Cn,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var i=e[a+1];Um(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Jc=!0}Cn=null;break;case 5:pi(t,e);break;case 4:a=kn,kn=!1,pi(t,e),kn&&(Eo=!0),kn=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Xc(e,!1):pi(t,e));break;case 30:a=kn,i=Af(),kn=!1,pi(t,e),kn&&(e.flags|=4);var l=e.memoizedProps,r=e.stateNode;t=Yn(l,r),r=Yn(n.memoizedProps,r);var o=Jn(l.default,l.update);o==="none"?t=!1:(l=n.memoizedState,n.memoizedState=null,n=e.child,zt=0,t=ad(e,n,t,r,o,l,!0),zt!==(l===null?0:l.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(qi(e,e.memoizedProps.onUpdate),Cn=i):i!==null&&(i.push.apply(i,Cn),Cn=i),kn=(e.flags&32)!==0?!0:a;break;default:pi(t,e)}}function An(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)nm(e,t.alternate,t),t=t.sibling}function ia(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:Na(4,n,n.return),ia(n,a);break;case 1:ft(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount=="function"&&Kg(n,n.return,i),ia(n,a);break;case 27:(a&2)!==0&&Qm(n.stateNode,n.type,n.memoizedProps);case 5:ft(n,n.return),n.tag!==5&&n.tag!==27||Rl(n),ia(n,a);break;case 6:Rl(n);break;case 26:ft(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||ke||i.parentNode.removeChild(i),ia(n,a);break;case 22:n.memoizedState===null&&ia(n,a);break;case 30:ft(n,n.return),ia(n,a);break;case 7:ft(n,n.return);default:ia(n,a)}e=e.sibling}}function fn(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,i=e,l=t,r=l.flags,o=(n&1)!==0;switch(l.tag){case 0:case 11:case 15:fn(i,l,n),ir(4,l);break;case 1:if(fn(i,l,n),a=l,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(d){Me(a,a.return,d)}if(a=l,i=a.updateQueue,i!==null){var s=a.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)ag(c[i],s)}catch(d){Me(a,a.return,d)}}o&&r&64&&Zg(l),Tn(l,l.return);break;case 27:(n&2)!==0&&Jg(l);case 5:l.tag!==5&&l.tag!==27||Sf(l),fn(i,l,n),o&&a===null&&r&4&&Yc(l),Tn(l,l.return);break;case 6:Sf(l);break;case 26:s=l.stateNode,l.memoizedState!==null||s===null||st||mu(Ql(s.ownerDocument),l.type,s),fn(i,l,n),o&&a===null&&r&4&&Yc(l),Tn(l,l.return);break;case 12:fn(i,l,n);break;case 31:fn(i,l,n),o&&r&4&&rm(i,l);break;case 13:fn(i,l,n),o&&r&4&&om(i,l);break;case 22:l.memoizedState===null&&fn(i,l,n),Tn(l,l.return);break;case 30:fn(i,l,n),Tn(l,l.return);break;case 7:Tn(l,l.return);default:fn(i,l,n)}t=t.sibling}}function id(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&nr(n))}function ld(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&nr(e))}function Wt(e,t,n,a){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)dm(e,t,n,a),t=t.sibling;else i&&em(t)}function dm(e,t,n,a){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&$r(t);var l=t.flags;switch(t.tag){case 0:case 11:case 15:Wt(e,t,n,a),l&2048&&ir(9,t);break;case 1:Wt(e,t,n,a);break;case 3:Wt(e,t,n,a),i&&Jc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),l&2048&&(l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&nr(l)));break;case 12:if(l&2048){Wt(e,t,n,a),l=t.stateNode;try{var r=t.memoizedProps,o=r.id,s=r.onPostCommit;typeof s=="function"&&s(o,t.alternate===null?"mount":"update",l.passiveEffectDuration,-0)}catch(c){Me(t,t.return,c)}}else Wt(e,t,n,a);break;case 31:Wt(e,t,n,a);break;case 13:Wt(e,t,n,a);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&$r(o),r._visibility&2?Wt(e,t,n,a):Dl(e,t)):(i&&o!==null&&o.memoizedState!==null&&$r(t),r._visibility&2?Wt(e,t,n,a):(r._visibility|=2,hi(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),l&2048&&id(o,t);break;case 24:Wt(e,t,n,a),l&2048&&ld(t.alternate,t);break;case 30:i&&(l=t.alternate,l!==null&&(On(l.child,!0),On(t.child,!0))),Wt(e,t,n,a);break;default:Wt(e,t,n,a)}}function hi(e,t,n,a,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,r=t,o=n,s=a,c=r.flags;switch(r.tag){case 0:case 11:case 15:hi(l,r,o,s,i),ir(8,r);break;case 23:break;case 22:var d=r.stateNode;r.memoizedState!==null?d._visibility&2?hi(l,r,o,s,i):Dl(l,r):(d._visibility|=2,hi(l,r,o,s,i)),i&&c&2048&&id(r.alternate,r);break;case 24:hi(l,r,o,s,i),i&&c&2048&&ld(r.alternate,r);break;default:hi(l,r,o,s,i)}t=t.sibling}}function Dl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,i=a.flags;switch(a.tag){case 22:Dl(n,a),i&2048&&id(a.alternate,a);break;case 24:Dl(n,a),i&2048&&ld(a.alternate,a);break;default:Dl(n,a)}t=t.sibling}}var Ua=8192;function _a(e,t,n){if(e.subtreeFlags&Ua)for(e=e.child;e!==null;)pm(e,t,n),e=e.sibling}function pm(e,t,n){switch(e.tag){case 26:_a(e,t,n),e.flags&Ua&&(e.memoizedState!==null?Ey(n,hn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Jf(n,e)));break;case 5:_a(e,t,n),e.flags&Ua&&(e=e.stateNode,(t&335544128)===t&&Jf(n,e));break;case 3:case 4:var a=hn;hn=Ql(e.stateNode.containerInfo),_a(e,t,n),hn=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Ua,Ua=16777216,_a(e,t,n),Ua=a):_a(e,t,n));break;case 30:if((e.flags&Ua)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var i=e.stateNode;i.paired=null,It===null&&(It=new Map),It.set(a,i)}_a(e,t,n);break;default:_a(e,t,n)}}function fm(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function fl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];ct=a,gm(a,e)}fm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)hm(e),e=e.sibling}function hm(e){switch(e.tag){case 0:case 11:case 15:fl(e),e.flags&2048&&Na(9,e,e.return);break;case 3:fl(e);break;case 12:fl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,eo(e)):fl(e);break;default:fl(e)}}function eo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];ct=a,gm(a,e)}fm(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Na(8,t,t.return),eo(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,eo(t));break;default:eo(t)}e=e.sibling}}function gm(e,t){for(;ct!==null;){var n=ct;switch(n.tag){case 0:case 11:case 15:Na(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:nr(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,ct=a;else e:for(n=e;ct!==null;){a=ct;var i=a.sibling,l=a.return;if(im(a),a===n){ct=null;break e}if(i!==null){i.return=l,ct=i;break e}ct=l}}}var T1={getCacheForType:function(e){var t=gt(et),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return gt(et).controller.signal}},C1=typeof WeakMap=="function"?WeakMap:Map,xe=0,Oe=null,pe=null,he=0,Ne=0,Vt=null,da=!1,tl=!1,rd=!1,Kn=0,Fe=0,Ea=0,Ga=0,Mo=0,qt=0,Ii=0,zl=null,Dt=null,eu=!1,Jo=0,mm=0,Ro=1/0,Do=null,xa=null,Xe=0,mn=null,Wa=null,zn=0,tu=0,nu=null,vm=null,Bi=null,Li=null,Ui=null,Ol=0,to=null;function Xt(){return(xe&2)!==0&&he!==0?he&-he:te.T!==null?sd():wh()}function bm(){if(qt===0)if((he&536870912)===0||ue){var e=kr;kr<<=1,(kr&3932160)===0&&(kr=262144),qt=e}else qt=536870912;return e=yt.current,e!==null&&(e.flags|=32),qt}function qi(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=Vm(Yn(e.memoizedProps,n))),Li===null&&(Li=[]),Li.push(t.bind(null,a))}}function _t(e,t,n){(e===Oe&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)&&(Gi(e,0),pa(e,he,qt,!1)),$l(e,n),((xe&2)===0||e!==Oe)&&(e===Oe&&((xe&2)===0&&(Ga|=n),Fe===4&&pa(e,he,qt,!1)),Bn(e))}function ym(e,t,n){if((xe&6)!==0)throw Error(T(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Wl(e,t),i=a?M1(e,t):ec(e,t,!0),l=a;do{if(i===0){tl&&!a&&pa(e,t,0,!1);break}else{if(n=e.current.alternate,l&&!N1(n)){i=ec(e,t,!1),l=!1;continue}if(i===2){if(l=t,e.errorRecoveryDisabledLanes&l)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var o=e;i=zl;var s=o.current.memoizedState.isDehydrated;if(s&&(Gi(o,r).flags|=256),r=ec(o,r,!1),r!==2&&r!==6){if(rd&&!s){o.errorRecoveryDisabledLanes|=l,Ga|=l,i=4;break e}l=Dt,Dt=i,l!==null&&(Dt===null?Dt=l:Dt.push.apply(Dt,l))}i=r}if(l=!1,i!==2)continue}}if(i===1){Gi(e,0),pa(e,t,0,!0);break}e:{switch(a=e,l=i,l){case 0:case 1:throw Error(T(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:pa(a,t,qt,!da);break e;case 2:Dt=null;break;case 3:case 5:break;default:throw Error(T(329))}if((t&62914560)===t&&(i=Jo+300-Gt(),10<i)){if(pa(a,t,qt,!da),Uo(a,0,!0)!==0)break e;zn=t,a.timeoutHandle=ud(Cf.bind(null,a,n,Dt,Do,eu,t,qt,Ga,Ii,da,l,"Throttled",-0,0),i);break e}Cf(a,n,Dt,Do,eu,t,qt,Ga,Ii,da,l,null,-0,0)}}break}while(!0);Bn(e)}function Cf(e,t,n,a,i,l,r,o,s,c,d,h,u,f){e.timeoutHandle=-1;var w=t.subtreeFlags,k=(l&335544064)===l;if(h=null,(k||w&8192||(w&16785408)===16785408)&&(h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:En},It=null,pm(t,l,h),k&&(w=h,k=e.containerInfo,k=(k.nodeType===9?k:k.ownerDocument).__reactViewTransition,k!=null&&(w.count++,w.waitingForViewTransition=!0,w=Xl.bind(w),k.finished.then(w,w))),w=(l&62914560)===l?Jo-Gt():(l&4194048)===l?mm-Gt():0,w=My(h,w),w!==null)){zn=l,e.cancelPendingCommit=w(Ef.bind(null,e,t,l,n,a,i,r,o,s,c,d,h,null,u,f)),pa(e,l,r,!c);return}Ef(e,t,l,n,a,i,r,o,s,c,d,h)}function N1(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],l=i.getSnapshot;i=i.value;try{if(!Zt(l(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function pa(e,t,n,a){t=mh(e,t),t&=~Mo,t&=~Ga,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var i=t;0<i;){var l=31-Qt(i),r=1<<l;a[l]=-1,i&=~r}n!==0&&bh(e,n,t)}function Wo(){return(xe&6)===0?(lr(0,!1),!1):!0}function od(){if(pe!==null){if(Ne===0)var e=pe.return;else e=pe,jn=ai=null,Gu(e),zi=null,Pl=0,e=pe;for(;e!==null;)Xg(e.alternate,e),e=e.return;pe=null}}function Gi(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,K1(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),zn=0,od(),Oe=e,pe=n=In(e.current,null),he=t,Ne=0,Vt=null,da=!1,tl=Wl(e,t),rd=!1,Ii=qt=Mo=Ga=Ea=Fe=0,Dt=zl=null,eu=!1,Kn=mh(e,t),Io(),n}function xm(e,t){oe=null,te.H=ko,t===$i||t===Yo?(t=Wp(),Ne=3):t===Lu?(t=Wp(),Ne=4):Ne=t===Wu?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Vt=t,pe===null&&(Fe=1,Ao(e,an(t,e.current)))}function wm(){var e=yt.current;return e===null?!0:(he&4194048)===he?St===null:(he&62914560)===he||(he&536870912)!==0?e===St:!1}function Sm(){var e=te.H;return te.H=ko,e===null?ko:e}function km(){var e=te.A;return te.A=T1,e}function zo(){Fe=4,da||(he&4194048)!==he&&yt.current!==null||(tl=!0),(Ea&134217727)===0&&(Ga&134217727)===0||Oe===null||pa(Oe,he,qt,!1)}function ec(e,t,n){var a=xe;xe|=2;var i=Sm(),l=km();(Oe!==e||he!==t)&&(Do=null,Gi(e,t)),t=!1;var r=Fe;e:do try{if(Ne!==0&&pe!==null){var o=pe,s=Vt;switch(Ne){case 8:od(),r=6;break e;case 3:case 2:case 9:case 6:yt.current===null&&(t=!0);var c=Ne;if(Ne=0,Vt=null,Ni(e,o,s,c),n&&tl){r=0;break e}break;default:c=Ne,Ne=0,Vt=null,Ni(e,o,s,c)}}E1(),r=Fe;break}catch(d){xm(e,d)}while(!0);return t&&e.shellSuspendCounter++,jn=ai=null,xe=a,te.H=i,te.A=l,pe===null&&(Oe=null,he=0,Io()),r}function E1(){for(;pe!==null;)Am(pe)}function M1(e,t){var n=xe;xe|=2;var a=Sm(),i=km();Oe!==e||he!==t?(Do=null,Ro=Gt()+500,Gi(e,t)):tl=Wl(e,t);e:do try{if(Ne!==0&&pe!==null){t=pe;var l=Vt;t:switch(Ne){case 1:Ne=0,Vt=null,Ni(e,t,l,1);break;case 2:case 9:if(Jp(l)){Ne=0,Vt=null,Nf(t);break}t=function(){Ne!==2&&Ne!==9||Oe!==e||(Ne=7),Bn(e)},l.then(t,t);break e;case 3:Ne=7;break e;case 4:Ne=5;break e;case 7:Jp(l)?(Ne=0,Vt=null,Nf(t)):(Ne=0,Vt=null,Ni(e,t,l,7));break;case 5:var r=null;switch(pe.tag){case 26:r=pe.memoizedState;case 5:case 27:var o=pe;if(r?Km(r):o.stateNode.complete){Ne=0,Vt=null;var s=o.sibling;if(s!==null)pe=s;else{var c=o.return;c!==null?(pe=c,$o(c)):pe=null}break t}}Ne=0,Vt=null,Ni(e,t,l,5);break;case 6:Ne=0,Vt=null,Ni(e,t,l,6);break;case 8:od(),Fe=6;break e;default:throw Error(T(462))}}R1();break}catch(d){xm(e,d)}while(!0);return jn=ai=null,te.H=a,te.A=i,xe=n,pe!==null?0:(Oe=null,he=0,Io(),Fe)}function R1(){for(;pe!==null&&!Xb();)Am(pe)}function Am(e){var t=Qg(e.alternate,e,Kn);e.memoizedProps=e.pendingProps,t===null?$o(e):pe=t}function Nf(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=gf(n,t,t.pendingProps,t.type,void 0,he);break;case 11:t=gf(n,t,t.pendingProps,t.type.render,t.ref,he);break;case 5:Gu(t);var a=t;a===dt&&(ue?(mo(a),a.tag===5&&a.stateNode!=null&&(Ve=a.stateNode)):(mo(a),ue=!0));default:Xg(n,t),t=pe=Zh(t,Kn),t=Qg(n,t,Kn)}e.memoizedProps=e.pendingProps,t===null?$o(e):pe=t}function Ni(e,t,n,a){jn=ai=null,Gu(t),zi=null,Pl=0;var i=t.return;try{if(v1(e,i,t,n,he)){Fe=1,Ao(e,an(n,e.current)),pe=null;return}}catch(l){if(i!==null)throw pe=i,l;Fe=1,Ao(e,an(n,e.current)),pe=null;return}t.flags&32768?(ue||a===1?e=!0:tl||(he&536870912)!==0?e=!1:(da=e=!0,(a===2||a===9||a===3||a===6)&&(a=yt.current,a!==null&&a.tag===13&&(a.flags|=16384))),Tm(t,e)):$o(t)}function $o(e){var t=e;do{if((t.flags&32768)!==0){Tm(t,da);return}e=t.return;var n=w1(t.alternate,t,Kn);if(n!==null){pe=n;return}if(t=t.sibling,t!==null){pe=t;return}pe=t=e}while(t!==null);Fe===0&&(Fe=5)}function Tm(e,t){do{var n=S1(e.alternate,e);if(n!==null){n.flags&=32767,pe=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){pe=e;return}pe=e=n}while(e!==null);Fe=6,pe=null}function Ef(e,t,n,a,i,l,r,o,s,c,d,h){e.cancelPendingCommit=null;do es();while(Xe!==0);if((xe&6)!==0)throw Error(T(327));if(t!==null){if(t===e.current)throw Error(T(177));e===Oe&&(pe=Oe=null,he=0),Wa=t,mn=e,zn=n,nu=i,vm=a,D1(e,t,n,r,o,s,h)}}function D1(e,t,n,a,i,l,r){var o=t.lanes|t.childLanes;if(tu=o,o|=Ru,a0(e,n,o,a,i,l),Li=null,(n&335544064)===n?(Ui=l1(e),a=10262):(Ui=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,U1(uo,function(){return ru(),null})):(e.callbackNode=null,e.callbackPriority=0),No=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=te.T,te.T=null,i=we.p,we.p=2,l=xe,xe|=4;try{k1(e,t,n)}finally{xe=l,we.p=i,te.T=a}}Xe=1,No?Bi=ty(r,e.containerInfo,Ui,au,iu,O1,lu,ru,z1,null,null):(au(),iu(),lu())}function z1(e){if(Xe!==0){var t=mn.onRecoverableError;t(e,{componentStack:null})}}function O1(){Xe===3&&(Xe=0,um(Wa,mn),Xe=4)}function au(){if(Xe===1){Xe=0;var e=mn,t=Wa,n=zn,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=te.T,te.T=null;var i=we.p;we.p=2;var l=xe;xe|=4;try{xl=Eo=!1,sm(t,e,n),n=uu;var r=Ph(e.containerInfo),o=n.focusedElem,s=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&Vh(o.ownerDocument.documentElement,o)){if(s!==null&&Mu(o)){var c=s.start,d=s.end;if(d===void 0&&(d=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(d,o.value.length);else{var h=o.ownerDocument||document,u=h&&h.defaultView||window;if(u.getSelection){var f=u.getSelection(),w=o.textContent.length,k=Math.min(s.start,w),R=s.end===void 0?k:Math.min(s.end,w);!f.extend&&k>R&&(r=R,R=k,k=r);var m=qp(o,k),g=qp(o,R);if(m&&g&&(f.rangeCount!==1||f.anchorNode!==m.node||f.anchorOffset!==m.offset||f.focusNode!==g.node||f.focusOffset!==g.offset)){var p=h.createRange();p.setStart(m.node,m.offset),f.removeAllRanges(),k>R?(f.addRange(p),f.extend(g.node,g.offset)):(p.setEnd(g.node,g.offset),f.addRange(p))}}}}for(h=[],f=o;f=f.parentNode;)f.nodeType===1&&h.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<h.length;o++){var v=h[o];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}Ki=!!cu,uu=cu=null}finally{xe=l,we.p=i,te.T=a}}e.current=t,Xe=2}}function iu(){if(Xe===2){Xe=0;var e=mn,t=Wa,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=te.T,te.T=null;var a=we.p;we.p=2;var i=xe;xe|=4;try{nm(e,t.alternate,t)}finally{xe=i,we.p=a,te.T=n}}Xe=3}}function lu(){if(Xe===4||Xe===3){Xe=0;var e=Bi;Bi=null,Zb();var t=mn,n=Wa,a=zn,i=vm,l=(a&335544064)===a?10262:10256;if((n.subtreeFlags&l)!==0||(n.flags&l)!==0?Xe=5:(Xe=0,Wa=mn=null,Cm(t,t.pendingLanes)),l=t.pendingLanes,l===0&&(xa=null),ku(a),n=n.stateNode,Yt&&typeof Yt.onCommitFiberRoot=="function")try{Yt.onCommitFiberRoot(Jl,n,void 0,(n.current.flags&128)===128)}catch{}if(i!==null){n=te.T,l=we.p,we.p=2,te.T=null;try{for(var r=t.onRecoverableError,o=0;o<i.length;o++){var s=i[o];r(s.value,{componentStack:s.stack})}}finally{te.T=n,we.p=l}}if(i=Li,r=Ui,Ui=null,i!==null&&(Li=null,r===null&&(r=[]),e!==null))for(s=0;s<i.length;s++)n=(0,i[s])(r),n!==void 0&&e.finished.finally(n);(zn&3)!==0&&es(),Bn(t),l=t.pendingLanes,(a&261930)!==0&&(l&42)!==0?t===to?Ol++:(Ol=0,to=t):(Ol=0,to=null),lr(0,!1)}}function Cm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,nr(t)))}function es(){return Bi!==null&&(Bi.skipTransition(),Bi=null),au(),iu(),lu(),ru()}function ru(){if(Xe!==5)return!1;var e=mn,t=tu;tu=0;var n=ku(zn),a=te.T,i=we.p;try{we.p=32>n?32:n,te.T=null,n=nu,nu=null;var l=mn,r=zn;if(Xe=0,Wa=mn=null,zn=0,(xe&6)!==0)throw Error(T(331));var o=xe;if(xe|=4,hm(l.current),dm(l,l.current,r,n),xe=o,lr(0,!1),Yt&&typeof Yt.onPostCommitFiberRoot=="function")try{Yt.onPostCommitFiberRoot(Jl,l)}catch{}return!0}finally{we.p=i,te.T=a,Cm(e,t)}}function Mf(e,t,n){t=an(n,t),t=Vc(e.stateNode,t,2),e=va(e,t,2),e!==null&&($l(e,2),Bn(e))}function Me(e,t,n){if(e.tag===3)Mf(e,e,n);else for(;t!==null;){if(t.tag===3){Mf(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(xa===null||!xa.has(a))){e=an(n,e),n=jg(2),a=va(t,n,2),a!==null&&(Ig(n,a,t,e),$l(a,2),Bn(a));break}}t=t.return}}function tc(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new C1;var i=new Set;a.set(t,i)}else i=a.get(t),i===void 0&&(i=new Set,a.set(t,i));i.has(n)||(rd=!0,i.add(n),e=_1.bind(null,e,t,n),t.then(e,e))}function _1(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Oe===e&&(he&n)===n&&((Fe===4||Fe===3&&(he&62914560)===he&&300>Gt()-Jo)&&(xe&2)===0?Gi(e,0):Mo|=n,Ii===he&&(Ii=0)),Bn(e)}function Nm(e,t){t===0&&(t=vh()),e=ni(e,t),e!==null&&($l(e,t),Bn(e))}function B1(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Nm(e,n)}function L1(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(T(314))}a!==null&&a.delete(t),Nm(e,n)}function U1(e,t){return wu(e,t)}var Yi=null,gi=null,ou=!1,Oo=!1,nc=!1,fa=0;function Bn(e){e!==gi&&e.next===null&&(gi===null?Yi=gi=e:gi=gi.next=e),Oo=!0,ou||(ou=!0,V1())}function lr(e,t){if(!nc&&Oo){nc=!0;do for(var n=!1,a=Yi;a!==null;){if(!t)if(e!==0){var i=a.pendingLanes;if(i===0)var l=0;else{var r=a.suspendedLanes,o=a.pingedLanes;l=(1<<31-Qt(42|e)+1)-1,l&=i&~(r&~o),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(n=!0,Rf(a,l))}else l=he,l=Uo(a,a===Oe?l:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(l&3)===0||Wl(a,l)||(n=!0,Rf(a,l));a=a.next}while(n);nc=!1}}function H1(){Em()}function Em(){Oo=ou=!1;var e=0;fa!==0&&Z1()&&(e=fa);for(var t=Gt(),n=null,a=Yi;a!==null;){var i=a.next,l=Mm(a,t);l===0?(a.next=null,n===null?Yi=i:n.next=i,i===null&&(gi=n)):(n=a,(e!==0||(l&3)!==0)&&(Oo=!0)),a=i}Xe!==0&&Xe!==5||lr(e,!1),fa!==0&&(fa=0)}function Mm(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,i=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var r=31-Qt(l),o=1<<r,s=i[r];s===-1?((o&n)===0||(o&a)!==0)&&(i[r]=n0(o,t)):s<=t&&(e.expiredLanes|=o),l&=~o}if(t=Oe,n=he,n=Uo(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&_s(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Wl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&_s(a),ku(n)){case 2:case 8:n=hh;break;case 32:n=uo;break;case 268435456:n=gh;break;default:n=uo}return a=Rm.bind(null,e),n=wu(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&_s(a),e.callbackPriority=2,e.callbackNode=null,2}function Rm(e,t){if(Xe!==0&&Xe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(es()&&e.callbackNode!==n)return null;var a=he;return a=Uo(e,e===Oe?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(ym(e,a,t),Mm(e,Gt()),e.callbackNode!=null&&e.callbackNode===n?Rm.bind(null,e):null)}function Rf(e,t){if(es())return null;ym(e,t,!0)}function V1(){F1(function(){(xe&6)!==0?wu(fh,H1):Em()})}function sd(){if(fa===0){var e=Za;e===0&&(e=Sr,Sr<<=1,(Sr&261888)===0&&(Sr=256)),fa=e}return fa}function Df(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:qr(e)}function P1(e,t,n,a,i){if(t==="submit"&&n&&n.stateNode===i){var l=Df((i[Lt]||null).action),r=a.submitter;r&&(t=(t=r[Lt]||null)?Df(t.formAction):r.getAttribute("formAction"),t!==null&&(l=t,r=null));var o=new Vo("action","action",null,a,i);e.push({event:o,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(fa!==0){var s=new FormData(i,r);Uc(n,{pending:!0,data:s,method:i.method,action:l},null,s)}}else typeof l=="function"&&(o.preventDefault(),s=new FormData(i,r),Uc(n,{pending:!0,data:s,method:i.method,action:l},l,s))},currentTarget:i}]})}}for(Ur=0;Ur<Cc.length;Ur++)Hr=Cc[Ur],zf=Hr.toLowerCase(),Of=Hr[0].toUpperCase()+Hr.slice(1),vn(zf,"on"+Of);var Hr,zf,Of,Ur;vn(Ih,"onAnimationEnd");vn(qh,"onAnimationIteration");vn(Gh,"onAnimationStart");vn("dblclick","onDoubleClick");vn("focusin","onFocus");vn("focusout","onBlur");vn(J0,"onTransitionRun");vn(W0,"onTransitionStart");vn($0,"onTransitionCancel");vn(Yh,"onTransitionEnd");Vi("onMouseEnter",["mouseout","mouseover"]);Vi("onMouseLeave",["mouseout","mouseover"]);Vi("onPointerEnter",["pointerout","pointerover"]);Vi("onPointerLeave",["pointerout","pointerover"]);ei("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ei("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ei("onBeforeInput",["compositionend","keypress","textInput","paste"]);ei("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ei("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ei("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ql="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),j1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ql));function Dm(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],i=a.event;a=a.listeners;e:{var l=void 0;if(t)for(var r=a.length-1;0<=r;r--){var o=a[r],s=o.instance,c=o.currentTarget;if(o=o.listener,s!==l&&i.isPropagationStopped())break e;l=o,i.currentTarget=c;try{l(i)}catch(d){fo(d)}i.currentTarget=null,l=s}else for(r=0;r<a.length;r++){if(o=a[r],s=o.instance,c=o.currentTarget,o=o.listener,s!==l&&i.isPropagationStopped())break e;l=o,i.currentTarget=c;try{l(i)}catch(d){fo(d)}i.currentTarget=null,l=s}}}}function de(e,t){var n=t[Cp];n===void 0&&(n=t[Cp]=new Set);var a=e+"__bubble";n.has(a)||(zm(t,e,2,!1),n.add(a))}function ac(e,t,n){var a=0;t&&(a|=4),zm(n,e,a,t)}var Vr="_reactListening"+Math.random().toString(36).slice(2);function cd(e){if(!e[Vr]){e[Vr]=!0,kh.forEach(function(n){n!=="selectionchange"&&(j1.has(n)||ac(n,!1,e),ac(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Vr]||(t[Vr]=!0,ac("selectionchange",!1,t))}}function zm(e,t,n,a){switch(nv(t)){case 2:var i=Oy;break;case 8:i=_y;break;default:i=md}n=i.bind(null,t,n,e),i=void 0,!Sc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function ic(e,t,n,a,i){var l=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var r=a.tag;if(r===3||r===4){var o=a.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=a.return;r!==null;){var s=r.tag;if((s===3||s===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=Ha(o),r===null)return;if(s=r.tag,s===5||s===6||s===26||s===27){a=l=r;continue e}o=o.parentNode}}a=a.return}Dh(function(){var c=l,d=Tu(n),h=[];e:{var u=Qh.get(e);if(u!==void 0){var f=Vo,w=e;switch(e){case"keypress":if(Yr(n)===0)break e;case"keydown":case"keyup":f=N0;break;case"focusin":w="focus",f=Ps;break;case"focusout":w="blur",f=Ps;break;case"beforeblur":case"afterblur":f=Ps;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=_p;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=g0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=z0;break;case Ih:case qh:case Gh:f=b0;break;case Yh:f=_0;break;case"scroll":case"scrollend":f=f0;break;case"wheel":f=L0;break;case"copy":case"cut":case"paste":f=x0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Lp;break;case"submit":f=R0;break;case"toggle":case"beforetoggle":f=H0}var k=(t&4)!==0,R=!k&&(e==="scroll"||e==="scrollend"),m=k?u!==null?u+"Capture":null:u;k=[];for(var g=c,p;g!==null;){var v=g;if(p=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||p===null||m===null||(v=Bl(g,m),v!=null&&k.push(Gl(g,v,p))),R)break;g=g.return}0<k.length&&(u=new f(u,w,null,n,d),h.push({event:u,listeners:k}))}}if((t&7)===0){e:{if(f=e==="mouseover"||e==="pointerover",u=e==="mouseout"||e==="pointerout",f&&n!==wc&&(w=n.relatedTarget||n.fromElement)&&(Ha(w)||w[Ji]))break e;(u||f)&&(w=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,u?(f=n.relatedTarget||n.toElement,u=c,f=f?Ha(f):null,f!==null&&(R=Fl(f),k=f.tag,f!==R||k!==5&&k!==27&&k!==6)&&(f=null)):(u=null,f=c),u!==f&&(k=_p,v="onMouseLeave",m="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(k=Lp,v="onPointerLeave",m="onPointerEnter",g="pointer"),R=u==null?w:bl(u),p=f==null?w:bl(f),w=new k(v,g+"leave",u,n,d),w.target=R,w.relatedTarget=p,v=null,Ha(d)===c&&(k=new k(m,g+"enter",f,n,d),k.target=p,k.relatedTarget=R,v=k),R=v,k=u&&f?cc(u,f,I1):null,u!==null&&_f(h,w,u,k,!1),f!==null&&R!==null&&_f(h,R,f,k,!0)))}e:{if(u=c?bl(c):window,f=u.nodeName&&u.nodeName.toLowerCase(),f==="select"||f==="input"&&u.type==="file")var b=Pp;else if(Vp(u))if(Uh)b=Z0;else{b=Q0;var C=Y0}else f=u.nodeName,!f||f.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&Au(c.elementType)&&(b=Pp):b=X0;if(b&&(b=b(e,c))){Lh(h,b,n,d);break e}C&&C(e,u,c)}switch(C=c?bl(c):window,e){case"focusin":(Vp(C)||C.contentEditable==="true")&&(wi=C,Ac=c,kl=null);break;case"focusout":kl=Ac=wi=null;break;case"mousedown":Tc=!0;break;case"contextmenu":case"mouseup":case"dragend":Tc=!1,Gp(h,n,d);break;case"selectionchange":if(F0)break;case"keydown":case"keyup":Gp(h,n,d)}var N;if(Eu)e:{switch(e){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else xi?_h(e,n)&&(E="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(Oh&&n.locale!=="ko"&&(xi||E!=="onCompositionStart"?E==="onCompositionEnd"&&xi&&(N=zh()):(ca=d,Cu="value"in ca?ca.value:ca.textContent,xi=!0)),C=_o(c,E),0<C.length&&(E=new Bp(E,e,null,n,d),h.push({event:E,listeners:C}),N?E.data=N:(N=Bh(n),N!==null&&(E.data=N)))),(N=P0?j0(e,n):I0(e,n))&&(E=_o(c,"onBeforeInput"),0<E.length&&(C=new Bp("onBeforeInput","beforeinput",null,n,d),h.push({event:C,listeners:E}),C.data=N)),P1(h,e,c,n,d)}Dm(h,t)})}function Gl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function _o(e,t){for(var n=t+"Capture",a=[];e!==null;){var i=e,l=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||l===null||(i=Bl(e,n),i!=null&&a.unshift(Gl(e,i,l)),i=Bl(e,t),i!=null&&a.push(Gl(e,i,l))),e.tag===3)return a;e=e.return}return[]}function I1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _f(e,t,n,a,i){for(var l=t._reactName,r=[];n!==null&&n!==a;){var o=n,s=o.alternate,c=o.stateNode;if(o=o.tag,s!==null&&s===a)break;o!==5&&o!==26&&o!==27||c===null||(s=c,i?(c=Bl(n,l),c!=null&&r.unshift(Gl(n,c,s))):i||(c=Bl(n,l),c!=null&&r.push(Gl(n,c,s)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var q1=/\r\n?/g,G1=/\u0000|\uFFFD/g;function Bf(e){return(typeof e=="string"?e:""+e).replace(q1,`
`).replace(G1,"")}function Om(e,t){return t=Bf(t),Bf(e)===t}function Ee(e,t,n,a,i,l){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Pi(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Pi(e,""+a);else return;break;case"className":Tr(e,"class",a);break;case"tabIndex":Tr(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Tr(e,n,a);break;case"style":Rh(e,a,l);return;case"data":if(t!=="object"){Tr(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=qr(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(n==="formAction"?(t!=="input"&&Ee(e,t,"name",i.name,i,null),Ee(e,t,"formEncType",i.formEncType,i,null),Ee(e,t,"formMethod",i.formMethod,i,null),Ee(e,t,"formTarget",i.formTarget,i,null)):(Ee(e,t,"encType",i.encType,i,null),Ee(e,t,"method",i.method,i,null),Ee(e,t,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=qr(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=En);return;case"onScroll":a!=null&&de("scroll",e);return;case"onScrollEnd":a!=null&&de("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(T(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(T(60));l?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=qr(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":de("beforetoggle",e),de("toggle",e),Ir(e,"popover",a);break;case"xlinkActuate":Hn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Hn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Hn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Hn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Hn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Hn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Hn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Hn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Hn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Ir(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=d0.get(n)||n,Ir(e,n,a);else return}ve=!0}function su(e,t,n,a,i,l){switch(n){case"style":Rh(e,a,l);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(T(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(T(60));l?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")Pi(e,a);else if(typeof a=="number"||typeof a=="bigint")Pi(e,""+a);else return;break;case"onScroll":a!=null&&de("scroll",e);return;case"onScrollEnd":a!=null&&de("scrollend",e);return;case"onClick":a!=null&&(e.onclick=En);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ah.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),l=n.slice(2,i?n.length-7:void 0),t=e[Lt]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(l,t,i),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(l,a,i);break e}ve=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):Ir(e,n,a)}return}ve=!0}function bt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",e),de("load",e);var a=!1,i=!1,l;for(l in n)if(n.hasOwnProperty(l)){var r=n[l];if(r!=null)switch(l){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(T(137,t));default:Ee(e,t,l,r,n,null)}}i&&Ee(e,t,"srcSet",n.srcSet,n,null),a&&Ee(e,t,"src",n.src,n,null);return;case"input":de("invalid",e);var o=l=r=i=null,s=null,c=null;for(a in n)if(n.hasOwnProperty(a)){var d=n[a];if(d!=null)switch(a){case"name":i=d;break;case"type":r=d;break;case"checked":s=d;break;case"defaultChecked":c=d;break;case"value":l=d;break;case"defaultValue":o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(T(137,t));break;default:Ee(e,t,a,d,n,null)}}Nh(e,l,o,s,c,r,i,!1);return;case"select":de("invalid",e),a=r=l=null;for(i in n)if(n.hasOwnProperty(i)&&(o=n[i],o!=null))switch(i){case"value":l=o;break;case"defaultValue":r=o;break;case"multiple":a=o;default:Ee(e,t,i,o,n,null)}t=l,n=r,e.multiple=!!a,t!=null?Mi(e,!!a,t,!1):n!=null&&Mi(e,!!a,n,!0);return;case"textarea":de("invalid",e),l=i=a=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":a=o;break;case"defaultValue":i=o;break;case"children":l=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(T(91));break;default:Ee(e,t,r,o,n,null)}Mh(e,a,i,l);return;case"option":for(s in n)if(n.hasOwnProperty(s)&&(a=n[s],a!=null))switch(s){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Ee(e,t,s,a,n,null)}return;case"dialog":de("beforetoggle",e),de("toggle",e),de("cancel",e),de("close",e);break;case"iframe":case"object":de("load",e);break;case"video":case"audio":for(a=0;a<ql.length;a++)de(ql[a],e);break;case"image":de("error",e),de("load",e);break;case"details":de("toggle",e);break;case"embed":case"source":case"link":de("error",e),de("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(a=n[c],a!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(T(137,t));default:Ee(e,t,c,a,n,null)}return;default:if(Au(t)){for(d in n)n.hasOwnProperty(d)&&(a=n[d],a!==void 0&&su(e,t,d,a,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(a=n[o],a!=null&&Ee(e,t,o,a,n,null))}var Y1={};function Q1(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,l=null,r=null,o=null,s=null,c=null,d=null;for(f in n){var h=n[f];if(n.hasOwnProperty(f)&&h!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":s=h;default:a.hasOwnProperty(f)||Ee(e,t,f,null,a,h)}}for(var u in a){var f=a[u];if(h=n[u],a.hasOwnProperty(u)&&(f!=null||h!=null))switch(u){case"type":f!==h&&(ve=!0),l=f;break;case"name":f!==h&&(ve=!0),i=f;break;case"checked":f!==h&&(ve=!0),c=f;break;case"defaultChecked":f!==h&&(ve=!0),d=f;break;case"value":f!==h&&(ve=!0),r=f;break;case"defaultValue":f!==h&&(ve=!0),o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(T(137,t));break;default:f!==h&&Ee(e,t,u,f,a,h)}}xc(e,r,o,s,c,d,l,i);return;case"select":f=r=o=u=null;for(l in n)if(s=n[l],n.hasOwnProperty(l)&&s!=null)switch(l){case"value":break;case"multiple":f=s;default:a.hasOwnProperty(l)||Ee(e,t,l,null,a,s)}for(i in a)if(l=a[i],s=n[i],a.hasOwnProperty(i)&&(l!=null||s!=null))switch(i){case"value":l!==s&&(ve=!0),u=l;break;case"defaultValue":l!==s&&(ve=!0),o=l;break;case"multiple":l!==s&&(ve=!0),r=l;default:l!==s&&Ee(e,t,i,l,a,s)}t=o,n=r,a=f,u!=null?Mi(e,!!n,u,!1):!!a!=!!n&&(t!=null?Mi(e,!!n,t,!0):Mi(e,!!n,n?[]:"",!1));return;case"textarea":f=u=null;for(o in n)if(i=n[o],n.hasOwnProperty(o)&&i!=null&&!a.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Ee(e,t,o,null,a,i)}for(r in a)if(i=a[r],l=n[r],a.hasOwnProperty(r)&&(i!=null||l!=null))switch(r){case"value":i!==l&&(ve=!0),u=i;break;case"defaultValue":i!==l&&(ve=!0),f=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(T(91));break;default:i!==l&&Ee(e,t,r,i,a,l)}Eh(e,u,f);return;case"option":for(var w in n)if(u=n[w],n.hasOwnProperty(w)&&u!=null&&!a.hasOwnProperty(w))switch(w){case"selected":e.selected=!1;break;default:Ee(e,t,w,null,a,u)}for(s in a)if(u=a[s],f=n[s],a.hasOwnProperty(s)&&u!==f&&(u!=null||f!=null))switch(s){case"selected":u!==f&&(ve=!0),e.selected=u&&typeof u!="function"&&typeof u!="symbol";break;default:Ee(e,t,s,u,a,f)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var k in n)u=n[k],n.hasOwnProperty(k)&&u!=null&&!a.hasOwnProperty(k)&&Ee(e,t,k,null,a,u);for(c in a)if(u=a[c],f=n[c],a.hasOwnProperty(c)&&u!==f&&(u!=null||f!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(T(137,t));break;default:Ee(e,t,c,u,a,f)}return;default:if(Au(t)){for(var R in n)u=n[R],n.hasOwnProperty(R)&&u!==void 0&&!a.hasOwnProperty(R)&&su(e,t,R,void 0,a,u);for(d in a)u=a[d],f=n[d],!a.hasOwnProperty(d)||u===f||u===void 0&&f===void 0||su(e,t,d,u,a,f);return}}for(var m in n)u=n[m],n.hasOwnProperty(m)&&u!=null&&!a.hasOwnProperty(m)&&Ee(e,t,m,null,a,u);for(h in a)u=a[h],f=n[h],!a.hasOwnProperty(h)||u===f||u==null&&f==null||Ee(e,t,h,u,a,f)}function Lf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function X1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var i=n[a],l=i.transferSize,r=i.initiatorType,o=i.duration;if(l&&o&&Lf(r)){for(r=0,o=i.responseEnd,a+=1;a<n.length;a++){var s=n[a],c=s.startTime;if(c>o)break;var d=s.transferSize,h=s.initiatorType;d&&Lf(h)&&(s=s.responseEnd,r+=d*(s<o?1:(o-c)/(s-c)))}if(--a,t+=8*(l+r)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var cu=null,uu=null;function Yl(e){return e.nodeType===9?e:e.ownerDocument}function Uf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function _m(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Bm(e,t,n,a){return n=Yl(n).createElement(e),n[ht]=a,n[Lt]=t,bt(n,e,t),ut(n),n}function du(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var lc=null;function Z1(){var e=window.event;return e&&e.type==="popstate"?e===lc?!1:(lc=e,!0):(lc=null,!1)}var ud=typeof setTimeout=="function"?setTimeout:void 0,K1=typeof clearTimeout=="function"?clearTimeout:void 0,Hf=typeof Promise=="function"?Promise:void 0,Vf=typeof requestAnimationFrame=="function"?requestAnimationFrame:ud,F1=typeof queueMicrotask=="function"?queueMicrotask:typeof Hf<"u"?function(e){return Hf.resolve(null).then(e).catch(J1)}:ud;function J1(e){setTimeout(function(){throw e})}function Ra(e){return e==="head"}function Pf(e,t){var n=t,a=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(i),Fi(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")oc(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,oc(n);for(var l=n.firstChild;l;){var r=l.nextSibling,o=l.nodeName;l[er]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&l.rel.toLowerCase()==="stylesheet"||n.removeChild(l),l=r}}else n==="body"&&oc(e.ownerDocument.body);n=i}while(n);Fi(t)}function jf(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function Lm(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var i=a=0;i<t.length;i++){var l=t[i];0<l.width&&0<l.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Um(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Hm(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function pu(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return Hm(t,n,e)}function W1(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Hm(t,n,e)}function $1(e){return e.documentElement.clientHeight}function ey(e){this.addEventListener("load",e),this.addEventListener("error",e)}function ty(e,t,n,a,i,l,r,o,s){var c=t.nodeType===9?t:t.ownerDocument;try{var d=c.startViewTransition({update:function(){var u=c.defaultView,f=u.navigation&&u.navigation.transition,w=c.fonts.status;a();var k=[];if(w==="loaded"&&($1(c),c.fonts.status==="loading"&&k.push(c.fonts.ready)),w=k.length,e!==null)for(var R=e.suspenseyImages,m=0,g=0;g<R.length;g++){var p=R[g];if(!p.complete){var v=p.getBoundingClientRect();if(0<v.bottom&&0<v.right&&v.top<u.innerHeight&&v.left<u.innerWidth){if(m+=Fm(p),m>io){k.length=w;break}p=new Promise(ey.bind(p)),k.push(p)}}}if(0<k.length)return u=Promise.race([Promise.all(k),new Promise(function(b){return setTimeout(b,500)})]).then(i,i),(f?Promise.allSettled([f.finished,u]):u).then(l,l);if(i(),f)return f.finished.then(l,l);l()},types:n});c.__reactViewTransition=d;var h=[];return d.ready.then(function(){for(var u=c.documentElement.getAnimations({subtree:!0}),f=0;f<u.length;f++){var w=u[f],k=w.effect,R=k.pseudoElement;if(R!=null&&R.startsWith("::view-transition")){h.push(w),w=k.getKeyframes();for(var m=R=void 0,g=!0,p=0;p<w.length;p++){var v=w[p],b=v.width;if(R===void 0)R=b;else if(R!==b){g=!1;break}if(b=v.height,m===void 0)m=b;else if(m!==b){g=!1;break}delete v.width,delete v.height,v.transform==="none"&&delete v.transform}g&&R!==void 0&&m!==void 0&&(k.setKeyframes(w),g=getComputedStyle(k.target,k.pseudoElement),g.width!==R||g.height!==m)&&(g=w[0],g.width=R,g.height=m,g=w[w.length-1],g.width=R,g.height=m,k.setKeyframes(w))}}r()},function(u){c.__reactViewTransition===d&&(c.__reactViewTransition=null);try{if(typeof u=="object"&&u!==null)switch(u.name){case"InvalidStateError":(u.message==="View transition was skipped because document visibility state is hidden."||u.message==="Skipping view transition because document visibility state has become hidden."||u.message==="Skipping view transition because viewport size changed."||u.message==="Transition was aborted because of invalid state")&&(u=null)}u!==null&&s(u)}finally{a(),i(),r()}}),d.finished.finally(function(){for(var u=0;u<h.length;u++)h[u].cancel();c.__reactViewTransition===d&&(c.__reactViewTransition=null),o()}),d}catch{return a(),i(),r(),null}}function Va(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Va.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:_e({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Va.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],i=0;i<n.length;i++){var l=n[i].effect;l!==null&&l.target===e&&l.pseudoElement===t&&a.push(n[i])}return a};Va.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Vm(e){return{name:e,group:new Va("group",e),imagePair:new Va("image-pair",e),old:new Va("old",e),new:new Va("new",e)}}function Kt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Kt.prototype.addEventListener=function(e,t,n){var a=null,i=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var l=this._eventListeners;if(Pm(l,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(s){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),a!==null&&(i=r.removeEventListener.bind(r,e,t,n),a.addEventListener("abort",i,{once:!0}),i=a.removeEventListener.bind(a,"abort",i)),a=Qi(n),l.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:i}),Bt(this._fragmentFiber.child,!1,ny,e,o,a)}this._eventListeners=l}};function ny(e,t,n,a){return lt(e).addEventListener(t,n,a),!1}Kt.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=Pm(a,e,t,n),t!==-1)){var i=a[t];n=i.attachedListener;var l=i.cleanup;i=Qi(i.optionsOrUseCapture),Bt(this._fragmentFiber.child,!1,ay,e,n,i),a.splice(t,1),l!==null&&l()}};function ay(e,t,n,a){return lt(e).removeEventListener(t,n,a),!1}function Qi(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function If(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Pm(e,t,n,a){if(e.length===0)return-1;a=If(a);for(var i=0;i<e.length;i++){var l=e[i];if(l.type===t&&l.listener===n&&If(l.optionsOrUseCapture)===a)return i}return-1}Kt.prototype.dispatchEvent=function(e){var t=$a(this._fragmentFiber);if(t===null)return!0;t=lt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var i=0;i<n.length;i++){var l=n[i];a.addEventListener(l.type,l.attachedListener,Qi(l.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(i=0;i<n.length;i++)l=n[i],a.removeEventListener(l.type,l.attachedListener,Qi(l.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};Kt.prototype.focus=function(e){Bt(this._fragmentFiber.child,!0,jm,e,void 0,void 0)};function jm(e,t){return e.tag===6?!1:(e=lt(e),gy(e,t))}Kt.prototype.focusLast=function(e){var t=[];Bt(this._fragmentFiber.child,!0,dd,t,void 0,void 0);for(var n=t.length-1;0<=n&&!jm(t[n],e);n--);};function dd(e,t){return t.push(e),!1}Kt.prototype.blur=function(){var e=$a(this._fragmentFiber);e!==null&&(e=lt(e),e=Yl(e).activeElement,e!==null&&Bt(this._fragmentFiber.child,!1,iy,e,void 0,void 0))};function iy(e,t){return e.tag===6?!1:(e=lt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Kt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Bt(this._fragmentFiber.child,!1,ly,e,void 0,void 0)};function ly(e,t){return e.tag===6||(e=lt(e),t.observe(e)),!1}Kt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Bt(this._fragmentFiber.child,!1,ry,e,void 0,void 0);for(var n=t=0;n<gn.length;n++){var a=gn[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):gn[t++]=a}gn.length=t}};function ry(e,t){return e.tag===6||(e=lt(e),t.unobserve(e)),!1}var gn=[],rc=!1;function oy(e,t,n){gn.push({fragmentInstance:e,observer:t,instance:n}),rc||(rc=!0,my(function(){rc=!1;var a=gn;gn=[];for(var i=0;i<a.length;i++){var l=a[i];l.observer.unobserve(l.instance)}}))}Kt.prototype.getClientRects=function(){var e=[];return Bt(this._fragmentFiber.child,!1,sy,e,void 0,void 0),e};function sy(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=lt(e),t.push.apply(t,e.getClientRects());return!1}Kt.prototype.getRootNode=function(e){var t=$a(this._fragmentFiber);return t===null?this:lt(t).getRootNode(e)};Kt.prototype.compareDocumentPosition=function(e){var t=$a(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Bt(this._fragmentFiber.child,!1,dd,n,void 0,void 0);var a=lt(t);if(n.length===0){if(n=a,xp(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=a=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=ch(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=lt(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=lt(n[0]),i=lt(n[n.length-1]);var l=xp(this._fragmentFiber)?t.parentElement:a;if(l==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=l.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,l=l.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=i.compareDocumentPosition(e),s=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=a&&l&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||l&&i===e||s||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!l&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||cy(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function cy(e,t,n,a,i){var l=Ha(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!l)e:{for(;l!==null;){if(l.tag===7&&(l===t||l.alternate===t)){n=!0;break e}l=l.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(l===null)return l=i.ownerDocument,i===l||i===l.documentElement||i===l.body;e:{for(l=t,t=$a(t);l!==null;){if(!(l.tag!==5&&l.tag!==3&&l.tag!==27||l!==t&&l.alternate!==t)){l=!0;break e}l=l.return}l=!1}return l}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!l)&&!(t=l===n)&&(t=cc(n,l,wp),t===null?t=!1:(Bt(t,!0,Vb,l,n),l=mi,mi=null,t=l!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!l)&&!(t=l===a)&&(t=cc(a,l,wp),t===null?t=!1:(Bt(t,!0,Pb,l,a),l=mi,sc=mi=null,t=l!==null)),t):!1}function qf(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Kt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(T(566));var t=[];Bt(this._fragmentFiber.child,!1,dd,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=ch(this._fragmentFiber);if(a=n?a[1]||a[0]||$a(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=lt(a),qf(e,n);return}if(a=lt(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var i=t[a];i.tag===6?(i=lt(i),qf(i,n)):lt(i).scrollIntoView(e),a+=n?-1:1}};function uy(e,t){return e=lt(e),Im(e,t),!1}function Im(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function qm(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.addEventListener(i.type,i.attachedListener,Qi(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(l){for(var r=0,o=0;o<gn.length;o++){var s=gn[o];(s.fragmentInstance!==t||s.observer!==l||s.instance!==e)&&(gn[r++]=s)}gn.length=r,l.observe(e)}),Im(e,t))}function dy(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.removeEventListener(i.type,i.attachedListener,Qi(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(l){typeof l.rootMargin=="string"?oy(t,l,e):l.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function fu(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":fu(n),Ho(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function py(e,t,n,a){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[er])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=rn(e.nextSibling),e===null)break}return null}function fy(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=rn(e.nextSibling),e===null))return null;return e}function Gm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=rn(e.nextSibling),e===null))return null;return e}function hu(e){return e.data==="$?"||e.data==="$~"}function pd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function hy(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function rn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var gu=null;function Gf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return rn(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Yf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function gy(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function my(e){Vf(function(){Vf(function(t){return e(t)})})}function Ym(e,t,n){switch(t=Yl(n),e){case"html":if(e=t.documentElement,!e)throw Error(T(452));return e;case"head":if(e=t.head,!e)throw Error(T(453));return e;case"body":if(e=t.body,!e)throw Error(T(454));return e;default:throw Error(T(451))}}function Qm(e,t,n){for(var a in n){var i=n[a];n.hasOwnProperty(a)&&i!=null&&Ee(e,t,a,null,Y1,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===En&&(e.onclick=null),Ho(e)}function oc(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ho(e)}var on=new Map,Qf=new Set;function Ql(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Wn=we.d;we.d={f:vy,r:by,D:yy,C:xy,L:wy,m:Sy,X:Ay,S:ky,M:Ty};function vy(){var e=Wn.f(),t=Wo();return e||t}function by(e){var t=Wi(e);t!==null&&t.tag===5&&t.type==="form"?Rg(t):Wn.r(e)}var nl=typeof document>"u"?null:document;function Xm(e,t,n){var a=nl;if(a&&typeof t=="string"&&t){var i=nn(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),Qf.has(i)||(Qf.add(i),e={rel:e,crossOrigin:n,href:t},a.querySelector(i)===null&&(t=a.createElement("link"),bt(t,"link",e),ut(t),a.head.appendChild(t)))}}function yy(e){Wn.D(e),Xm("dns-prefetch",e,null)}function xy(e,t){Wn.C(e,t),Xm("preconnect",e,t)}function wy(e,t,n){Wn.L(e,t,n);var a=nl;if(a&&e&&t){var i='link[rel="preload"][as="'+nn(t)+'"]';t==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+nn(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+nn(n.imageSizes)+'"]')):i+='[href="'+nn(e)+'"]';var l=i;switch(t){case"style":l=Xi(e);break;case"script":l=al(e)}if(!(on.has(l)||(e=_e({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),on.set(l,e),a.querySelector(i)!==null||t==="style"&&a.querySelector(rr(l))||t==="script"&&a.querySelector(or(l))))){var r=a.createElement("link");bt(r,"link",e),t==="style"&&(r[po]=!0,r.onload=r.onerror=function(){Sh(r)}),ut(r),a.head.appendChild(r)}}}function Sy(e,t){Wn.m(e,t);var n=nl;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+nn(a)+'"][href="'+nn(e)+'"]',l=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=al(e)}if(!on.has(l)&&(e=_e({rel:"modulepreload",href:e},t),on.set(l,e),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(or(l)))return}a=n.createElement("link"),bt(a,"link",e),ut(a),n.head.appendChild(a)}}}function ky(e,t,n){Wn.S(e,t,n);var a=nl;if(a&&e){var i=Ei(a).hoistableStyles,l=Xi(e);t=t||"default";var r=i.get(l);if(!r){var o={loading:0,preload:null};if(r=a.querySelector(rr(l)))o.loading=5;else{e=_e({rel:"stylesheet",href:e,"data-precedence":t},n),(n=on.get(l))&&fd(e,n);var s=r=a.createElement("link");ut(s),bt(s,"link",e),s._p=new Promise(function(c,d){s.onload=c,s.onerror=d}),s.addEventListener("load",function(){o.loading|=1}),s.addEventListener("error",function(){o.loading|=2}),o.loading|=4,no(r,t,a)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(l,r)}}}function Ay(e,t){Wn.X(e,t);var n=nl;if(n&&e){var a=Ei(n).hoistableScripts,i=al(e),l=a.get(i);l||(l=n.querySelector(or(i)),l||(e=_e({src:e,async:!0},t),(t=on.get(i))&&hd(e,t),l=n.createElement("script"),ut(l),bt(l,"link",e),n.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},a.set(i,l))}}function Ty(e,t){Wn.M(e,t);var n=nl;if(n&&e){var a=Ei(n).hoistableScripts,i=al(e),l=a.get(i);l||(l=n.querySelector(or(i)),l||(e=_e({src:e,async:!0,type:"module"},t),(t=on.get(i))&&hd(e,t),l=n.createElement("script"),ut(l),bt(l,"link",e),n.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},a.set(i,l))}}function Xf(e,t,n,a){var i=(i=ha.current)?Ql(i):null;if(!i)throw Error(T(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Xi(n.href),t=Ei(i).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Xi(n.href);var l=Ei(i).hoistableStyles,r=l.get(e);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,r),(l=i.querySelector(rr(e)))?l._p||(r.instance=l,r.state.loading=5):(l=on.get(e),l||(l={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},on.set(e,l)),Cy(i,e,l,r.state))),t&&a===null)throw Error(T(528,""));return r}if(t&&a!==null)throw Error(T(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=al(n),t=Ei(i).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(T(444,e))}}function Xi(e){return'href="'+nn(e)+'"'}function rr(e){return'link[rel="stylesheet"]['+e+"]"}function Zm(e){return _e({},e,{"data-precedence":e.precedence,precedence:null})}function Cy(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[po]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[po]=!0,t.onload=t.onerror=Sh.bind(null,t),bt(t,"link",n),ut(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function al(e){return'[src="'+nn(e)+'"]'}function or(e){return"script[async]"+e}function Zf(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+nn(n.href)+'"]');if(a)return t.instance=a,ut(a),a;var i=_e({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),ut(a),bt(a,"style",i),no(a,n.precedence,e),t.instance=a;case"stylesheet":i=Xi(n.href);var l=e.querySelector(rr(i));if(l)return t.state.loading|=4,t.instance=l,ut(l),l;a=Zm(n),(i=on.get(i))&&fd(a,i),l=(e.ownerDocument||e).createElement("link"),ut(l);var r=l;return r._p=new Promise(function(o,s){r.onload=o,r.onerror=s}),bt(l,"link",a),t.state.loading|=4,no(l,n.precedence,e),t.instance=l;case"script":return l=al(n.src),(i=e.querySelector(or(l)))?(t.instance=i,ut(i),i):(a=n,(i=on.get(l))&&(a=_e({},n),hd(a,i)),e=e.ownerDocument||e,i=e.createElement("script"),ut(i),bt(i,"link",a),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(T(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,no(a,n.precedence,e));return t.instance}function no(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,l=i,r=0;r<a.length;r++){var o=a[r];if(o.dataset.precedence===t)l=o;else if(l!==i)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function fd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function hd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ao=null;function Kf(e,t,n){if(ao===null){var a=new Map,i=ao=new Map;i.set(n,a)}else i=ao,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var l=n[i];if(!(l[er]||l[ht]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var r=l.getAttribute(t)||"";r=e+r;var o=a.get(r);o?o.push(l):a.set(r,[l])}}return a}function mu(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Ny(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Ff(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Km(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Fm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Jf(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Fm(t),e.suspenseyImages.push(t)),e=Ry.bind(e),t.decode().then(e,e))}function Ey(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=Xi(a.href),l=t.querySelector(rr(i));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Xl.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=l,ut(l);return}l=t.ownerDocument||t,a=Zm(a),(i=on.get(i))&&fd(a,i),l=l.createElement("link"),ut(l);var r=l;r._p=new Promise(function(o,s){r.onload=o,r.onerror=s}),bt(l,"link",a),n.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Xl.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var io=0;function My(e,t){return e.stylesheets&&e.count===0&&lo(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&lo(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&io===0&&(io=62500*X1());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&lo(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>io?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function Jm(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)lo(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Xl(){this.count--,Jm(this)}function Ry(){this.imgCount--,Jm(this)}var Bo=null;function lo(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Bo=new Map,t.forEach(Dy,e),Bo=null,Xl.call(e))}function Dy(e,t){if(!(t.state.loading&4)){var n=Bo.get(e);if(n)var a=n.get(null);else{n=new Map,Bo.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<i.length;l++){var r=i[l];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),a=r)}a&&n.set(null,a)}i=t.instance,r=i.getAttribute("data-precedence"),l=n.get(r)||a,l===a&&n.set(null,i),n.set(r,i),this.count++,a=Xl.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),l?l.parentNode.insertBefore(i,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Zi={$$typeof:Nn,Provider:null,Consumer:null,_currentValue:Pa,_currentValue2:Pa,_threadCount:0};function zy(e,t,n,a,i,l,r,o,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Bs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Bs(0),this.hiddenUpdates=Bs(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=l,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function Wm(e,t,n,a,i,l,r,o,s,c,d,h){return e=new zy(e,t,n,r,s,c,d,h,o),t=1,l===!0&&(t|=24),l=Ot(3,null,null,t),e.current=l,l.stateNode=e,t=_u(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:a,isDehydrated:n,cache:t},Uu(l),e}function $m(e){return e?(e=Ai,e):Ai}function ev(e,t,n,a,i,l){i=$m(i),a.context===null?a.context=i:a.pendingContext=i,a=ma(t),a.payload={element:n},l=l===void 0?null:l,l!==null&&(a.callback=l),n=va(e,a,t),n!==null&&(_t(n,e,t),Tl(n,e,t))}function Wf(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function gd(e,t){Wf(e,t),(e=e.alternate)&&Wf(e,t)}function tv(e){if(e.tag===13||e.tag===31){var t=ni(e,67108864);t!==null&&_t(t,e,67108864),gd(e,67108864)}}function $f(e){if(e.tag===13||e.tag===31){var t=Xt();t=Su(t);var n=ni(e,t);n!==null&&_t(n,e,t),gd(e,t)}}var Ki=!0;function Oy(e,t,n,a){var i=te.T;te.T=null;var l=we.p;try{we.p=2,md(e,t,n,a)}finally{we.p=l,te.T=i}}function _y(e,t,n,a){var i=te.T;te.T=null;var l=we.p;try{we.p=8,md(e,t,n,a)}finally{we.p=l,te.T=i}}function md(e,t,n,a){if(Ki){var i=vu(a);if(i===null)ic(e,t,a,Lo,n),eh(e,a);else if(Ly(i,e,t,n,a))a.stopPropagation();else if(eh(e,a),t&4&&-1<By.indexOf(e)){for(;i!==null;){var l=Wi(i);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var r=Ba(l.pendingLanes);if(r!==0){var o=l;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var s=1<<31-Qt(r);o.entanglements[1]|=s,r&=~s}Bn(l),(xe&6)===0&&(Ro=Gt()+500,lr(0,!1))}}break;case 31:case 13:o=ni(l,2),o!==null&&_t(o,l,2),Wo(),gd(l,2)}if(l=vu(a),l===null&&ic(e,t,a,Lo,n),l===i)break;i=l}i!==null&&a.stopPropagation()}else ic(e,t,a,null,n)}}function vu(e){return e=Tu(e),vd(e)}var Lo=null;function vd(e){if(Lo=null,e=Ha(e),e!==null){var t=Fl(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=rh(t),e!==null)return e;e=null}else if(n===31){if(e=oh(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Lo=e,null}function nv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Kb()){case fh:return 2;case hh:return 8;case uo:case Fb:return 32;case gh:return 268435456;default:return 32}default:return 32}}var bu=!1,wa=null,Sa=null,ka=null,Zl=new Map,Kl=new Map,oa=[],By="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function eh(e,t){switch(e){case"focusin":case"focusout":wa=null;break;case"dragenter":case"dragleave":Sa=null;break;case"mouseover":case"mouseout":ka=null;break;case"pointerover":case"pointerout":Zl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Kl.delete(t.pointerId)}}function hl(e,t,n,a,i,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:l,targetContainers:[i]},t!==null&&(t=Wi(t),t!==null&&tv(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ly(e,t,n,a,i){switch(t){case"focusin":return wa=hl(wa,e,t,n,a,i),!0;case"dragenter":return Sa=hl(Sa,e,t,n,a,i),!0;case"mouseover":return ka=hl(ka,e,t,n,a,i),!0;case"pointerover":var l=i.pointerId;return Zl.set(l,hl(Zl.get(l)||null,e,t,n,a,i)),!0;case"gotpointercapture":return l=i.pointerId,Kl.set(l,hl(Kl.get(l)||null,e,t,n,a,i)),!0}return!1}function av(e){var t=Ha(e.target);if(t!==null){var n=Fl(t);if(n!==null){if(t=n.tag,t===13){if(t=rh(n),t!==null){e.blockedOn=t,Tp(e.priority,function(){$f(n)});return}}else if(t===31){if(t=oh(n),t!==null){e.blockedOn=t,Tp(e.priority,function(){$f(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ro(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=vu(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);wc=a,n.target.dispatchEvent(a),wc=null}else return t=Wi(n),t!==null&&tv(t),e.blockedOn=n,!1;t.shift()}return!0}function th(e,t,n){ro(e)&&n.delete(t)}function Uy(){bu=!1,wa!==null&&ro(wa)&&(wa=null),Sa!==null&&ro(Sa)&&(Sa=null),ka!==null&&ro(ka)&&(ka=null),Zl.forEach(th),Kl.forEach(th)}function Pr(e,t){e.blockedOn===t&&(e.blockedOn=null,bu||(bu=!0,rt.unstable_scheduleCallback(rt.unstable_NormalPriority,Uy)))}var jr=null;function nh(e){jr!==e&&(jr=e,rt.unstable_scheduleCallback(rt.unstable_NormalPriority,function(){jr===e&&(jr=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],i=e[t+2];if(typeof a!="function"){if(vd(a||n)===null)continue;break}var l=Wi(n);l!==null&&(e.splice(t,3),t-=3,Uc(l,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function Fi(e){function t(s){return Pr(s,e)}wa!==null&&Pr(wa,e),Sa!==null&&Pr(Sa,e),ka!==null&&Pr(ka,e),Zl.forEach(t),Kl.forEach(t);for(var n=0;n<oa.length;n++){var a=oa[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<oa.length&&(n=oa[0],n.blockedOn===null);)av(n),n.blockedOn===null&&oa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],l=n[a+1],r=i[Lt]||null;if(typeof l=="function")r||nh(n);else if(r){var o=null;if(l&&l.hasAttribute("formAction")){if(i=l,r=l[Lt]||null)o=r.formAction;else if(vd(i)!==null)continue}else o=r.action;typeof o=="function"?n[a+1]=o:(n.splice(a,3),a-=3),nh(n)}}}function iv(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function bd(e){this._internalRoot=e}ts.prototype.render=bd.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(T(409));var n=t.current,a=Xt();ev(n,a,e,t,null,null)};ts.prototype.unmount=bd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;ev(e.current,2,null,e,null,null),Wo(),t[Ji]=null}};function ts(e){this._internalRoot=e}ts.prototype.unstable_scheduleHydration=function(e){if(e){var t=wh();e={blockedOn:null,target:e,priority:t};for(var n=0;n<oa.length&&t!==0&&t<oa[n].priority;n++);oa.splice(n,0,e),n===0&&av(e)}};var ah=ih.version;if(ah!=="19.3.1")throw Error(T(527,ah,"19.3.1"));we.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(T(188)):(e=Object.keys(e).join(","),Error(T(268,e)));return e=Hb(t),e=e!==null?sh(e):null,e=e===null?null:e.stateNode,e};var Hy={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:te,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(gl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!gl.isDisabled&&gl.supportsFiber))try{Jl=gl.inject(Hy),Yt=gl}catch{}var gl;ns.createRoot=function(e,t){if(!lh(e))throw Error(T(299));var n=!1,a="",i=Hg,l=Vg,r=Pg;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=Wm(e,1,!1,null,null,n,a,null,i,l,r,iv),e[Ji]=t.current,cd(e),new bd(t)};ns.hydrateRoot=function(e,t,n){if(!lh(e))throw Error(T(299));var a=!1,i="",l=Hg,r=Vg,o=Pg,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=Wm(e,1,!0,t,n??null,a,i,s,l,r,o,iv),t.context=$m(null),n=t.current,a=Xt(),a=Su(a),i=ma(a),i.callback=null,va(n,i,a),n=a,t.current.lanes=n,$l(t,n),Bn(t),e[Ji]=t.current,cd(e),new ts(t)};ns.version="19.3.1"});var sv=xn((Qx,ov)=>{"use strict";function rv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(rv)}catch(e){console.error(e)}}rv(),ov.exports=lv()});var uv=xn(as=>{"use strict";var Vy=Symbol.for("react.transitional.element"),Py=Symbol.for("react.fragment");function cv(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var i in t)i!=="key"&&(n[i]=t[i])}else n=t;return t=n.ref,{$$typeof:Vy,type:e,key:a,ref:t!==void 0?t:null,props:n}}as.Fragment=Py;as.jsx=cv;as.jsxs=cv});var je=xn((Zx,dv)=>{"use strict";dv.exports=uv()});var ge=me(Ht(),1),nb=me(sv(),1);var Kv=me(Ht(),1);var We=me(Ht(),1);var X=me(je(),1);function sn({size:e=14,className:t}){let n=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,X.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dui-spinner ${t}`:"dui-spinner","aria-hidden":"true",focusable:"false",children:n.map((a,i)=>(0,X.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${a} 8 8)`},a))})}function pv({size:e=14,className:t}){return(0,X.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,X.jsx)("path",{d:"M8 12.75V3.5M4 7.25L8 3.25l4 4",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})})}function fv({size:e=13,className:t}){return(0,X.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,X.jsx)("path",{d:"M8 3.25v9.25M4 8.75L8 12.75l4-4",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round",strokeLinejoin:"round"})})}function sr({size:e=12,className:t}){return(0,X.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,X.jsx)("rect",{x:4,y:4,width:8,height:8,rx:1.6,fill:"currentColor"})})}function hv({size:e=14,className:t}){return(0,X.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,X.jsx)("rect",{x:5.75,y:2.25,width:4.5,height:7.5,rx:2.25,stroke:"currentColor",strokeWidth:1.4}),(0,X.jsx)("path",{d:"M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2M5.75 14h4.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round"})]})}function is({size:e=14,className:t}){return(0,X.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,X.jsx)("path",{d:"M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})})}function ii({size:e=12,className:t}){return(0,X.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,X.jsx)("path",{d:"M3.5 8.5l3 3 6-6.5",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})})}function cr({size:e=12,className:t}){return(0,X.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,X.jsx)("path",{d:"M6 3.75L10.25 8 6 12.25",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})})}function gv({size:e=12,className:t}){return(0,X.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,X.jsx)("path",{d:"M3.75 6L8 10.25 12.25 6",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})})}function yd({size:e=13,className:t}){return(0,X.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,X.jsx)("path",{d:"M8 3.25v9.5M3.25 8h9.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})})}function mv({size:e=14,className:t}){return(0,X.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,X.jsx)("path",{d:"M2.75 8a5.25 5.25 0 1 0 1.4-3.58L2.75 5.8",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",strokeLinejoin:"round"}),(0,X.jsx)("path",{d:"M2.75 3.25v2.6h2.6",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",strokeLinejoin:"round"}),(0,X.jsx)("path",{d:"M8 5.25V8l2 1.25",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",strokeLinejoin:"round"})]})}function vv({size:e=13,className:t}){return(0,X.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,X.jsx)("path",{d:"M3.25 4.5h9.5M6 4.5V3.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75V4.5M4.5 4.5l.6 8.1a1 1 0 0 0 1 .9h3.8a1 1 0 0 0 1-.9l.6-8.1",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",strokeLinejoin:"round"})})}function bv({size:e=12,className:t}){return(0,X.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,X.jsx)("path",{d:"M5 3.6v8.8L12.4 8 5 3.6z",fill:"currentColor"})})}function xd({size:e=11,className:t}){return(0,X.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,X.jsx)("circle",{cx:4.5,cy:4,r:1.5,stroke:"currentColor",strokeWidth:1.3}),(0,X.jsx)("circle",{cx:4.5,cy:12,r:1.5,stroke:"currentColor",strokeWidth:1.3}),(0,X.jsx)("circle",{cx:11.5,cy:8,r:1.5,stroke:"currentColor",strokeWidth:1.3}),(0,X.jsx)("path",{d:"M4.5 5.5v5M4.5 8h5.5",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round"})]})}function wd({size:e=13,className:t}){return(0,X.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,X.jsx)("rect",{x:5.25,y:5.25,width:8,height:8,rx:1.5,stroke:"currentColor",strokeWidth:1.35}),(0,X.jsx)("path",{d:"M10.75 5.25V3.75a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h1.5",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round"})]})}function yv({size:e=13,className:t}){return(0,X.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,X.jsx)("circle",{cx:8,cy:8,r:6,stroke:"currentColor",strokeWidth:1.45}),(0,X.jsx)("path",{d:"M8 5v3.4M8 11h.01",stroke:"currentColor",strokeWidth:1.55,strokeLinecap:"round"})]})}function xv({size:e=12,className:t}){return(0,X.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,X.jsx)("path",{d:"M10.8 2.6a3.2 3.2 0 0 0-3.9 4.3L3.1 10.7a1.5 1.5 0 1 0 2.1 2.1l3.8-3.8a3.2 3.2 0 0 0 4.3-3.9l-1.9 1.9-1.6-.4-.4-1.6 1.4-2.4z",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round",strokeLinejoin:"round"})})}function wv({size:e=12,className:t}){return(0,X.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,X.jsx)("path",{d:"M4.25 2.5h5L12.5 5.75v7.75a1 1 0 0 1-1 1h-7.25a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1z",stroke:"currentColor",strokeWidth:1.3,strokeLinejoin:"round"}),(0,X.jsx)("path",{d:"M5.75 8h4.5M5.75 10.5h3",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round"})]})}function Sv({size:e=12,className:t}){return(0,X.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,X.jsx)("rect",{x:2.5,y:3,width:11,height:10,rx:1.75,stroke:"currentColor",strokeWidth:1.3}),(0,X.jsx)("circle",{cx:6,cy:6.25,r:1,fill:"currentColor"}),(0,X.jsx)("path",{d:"M3.25 11.25l3-3 2.25 2 2-1.75 2.25 2.75",stroke:"currentColor",strokeWidth:1.25,strokeLinecap:"round",strokeLinejoin:"round"})]})}function kv({size:e=13,className:t}){return(0,X.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,X.jsx)("path",{d:"M8 2l1.35 3.65L13 7l-3.65 1.35L8 12l-1.35-3.65L3 7l3.65-1.35L8 2z",stroke:"currentColor",strokeWidth:1.3,strokeLinejoin:"round"})})}var Da=me(Ht(),1);var q=me(je(),1),jy=/^(?:(dsh-ui)|visual(?:-(svg|html|diagram|chart|dsh-ui))?)(?:\s+(.*))?$/i,Iy=/^(?:https?:\/\/|mailto:|#|\/(?!\/))/i;function qy(e){if(!e)return{};let t={},n=/title\s*=\s*(?:"([^"]+)"|'([^']+)'|(\S+))/i.exec(e);n&&(t.title=(n[1]??n[2]??n[3]??"").trim());let a=/caption\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(e);a&&(t.caption=(a[1]??a[2]??"").trim());let i=/height\s*=\s*(\d{2,4})/i.exec(e);return i&&(t.height=Number(i[1])),t}function Gy(e,t,n){let a=qy(t),i=n.trim(),l=e?e.toLowerCase():void 0;if(!l&&i.startsWith("{")&&i.endsWith("}"))try{let c=JSON.parse(i),d=c.kind;if((d==="svg"||d==="html"||d==="diagram"||d==="chart"||d==="dsh-ui")&&typeof c.content=="string")return{kind:d,title:typeof c.title=="string"?c.title:a.title,caption:typeof c.caption=="string"?c.caption:a.caption,content:c.content,aspectRatio:typeof c.aspectRatio=="string"?c.aspectRatio:void 0,height:typeof c.height=="number"?c.height:a.height,rawLanguage:"visual"}}catch{}let r=a.title,o=a.caption;if(!r){let c=/^<!--\s*title:\s*(.+?)\s*-->/i.exec(i);c&&(r=c[1].trim())}if(!o){let c=/<!--\s*caption:\s*(.+?)\s*-->/i.exec(i);c&&(o=c[1].trim())}return{kind:l??(/<svg[\s>]/i.test(i)?"svg":"html"),...r?{title:r}:{},...o?{caption:o}:{},content:i,...a.height?{height:a.height}:{},rawLanguage:l==="dsh-ui"?"dsh-ui":e?`visual-${e.toLowerCase()}`:"visual"}}function Sd(e){let t=e.trim();return t.startsWith("|")&&(t=t.slice(1)),t.endsWith("|")&&(t=t.slice(0,-1)),t.split("|").map(n=>n.trim())}function Yy(e){let t=e.trim();if(!t.includes("-"))return!1;let n=Sd(t);return n.length>0&&n.every(a=>/^:?-{2,}:?$/.test(a))}function Qy(e){let t=String(e??"").replace(/\r\n/g,`
`).split(`
`),n=[],a=0;for(;a<t.length;){let i=t[a]??"",l=i.trim();if(!l){a+=1;continue}let r=/^(`{3,}|~{3,})\s*(.*)$/.exec(l);if(r){let c=r[1],d=c[0],h=c.length,u=(r[2]??"").trim(),f=[];for(a+=1;a<t.length;){let k=(t[a]??"").trim();if(k.startsWith(d.repeat(h))&&k.replace(new RegExp(`\\${d}`,"g"),"").trim()===""){a+=1;break}f.push(t[a]??""),a+=1}let w=jy.exec(u);if(w){let k=w[1]||w[2],R=w[3];n.push({type:"visual",payload:Gy(k,R,f.join(`
`))})}else n.push({type:"code",lang:u.split(/\s+/)[0]||"",code:f.join(`
`)});continue}if(l.startsWith("$$")){let c=/^\$\$(.+)\$\$$/.exec(l);if(c){n.push({type:"math",latex:c[1].trim()}),a+=1;continue}let d=[],h=l.slice(2).trim();for(h&&d.push(h),a+=1;a<t.length;){let u=(t[a]??"").trim();if(u.endsWith("$$")){let f=u.slice(0,-2).trim();f&&d.push(f),a+=1;break}d.push(t[a]??""),a+=1}n.push({type:"math",latex:d.join(`
`).trim()});continue}if(/^(?:---+|\*\*\*+|___+)$/.test(l)){n.push({type:"hr"}),a+=1;continue}let o=/^(#{1,4})\s+(.+)$/.exec(l);if(o){n.push({type:"heading",level:Math.min(4,o[1].length),text:o[2].trim()}),a+=1;continue}if(/^>\s?/.test(l)){let c=[];for(;a<t.length&&/^>\s?/.test((t[a]??"").trim());)c.push((t[a]??"").trim().replace(/^>\s?/,"")),a+=1;n.push({type:"blockquote",lines:c});continue}if(l.includes("|")&&a+1<t.length&&Yy(t[a+1]??"")){let c=Sd(i);a+=2;let d=[];for(;a<t.length;){let h=(t[a]??"").trim();if(!h||!h.includes("|"))break;d.push(Sd(h)),a+=1}n.push({type:"table",headers:c,rows:d});continue}if(/^\s*[-*•]\s+/.test(i)){let c=[];for(;a<t.length&&/^\s*[-*•]\s+/.test(t[a]??"");)c.push((t[a]??"").replace(/^\s*[-*•]\s+/,"")),a+=1;n.push({type:"ul",items:c});continue}if(/^\s*\d+[.)]\s+/.test(i)){let c=[];for(;a<t.length&&/^\s*\d+[.)]\s+/.test(t[a]??"");)c.push((t[a]??"").replace(/^\s*\d+[.)]\s+/,"")),a+=1;n.push({type:"ol",items:c});continue}let s=[i];for(a+=1;a<t.length;){let c=t[a]??"",d=c.trim();if(!d||/^(`{3,}|~{3,})/.test(d)||d.startsWith("$$")||/^(#{1,4})\s+/.test(d)||/^>\s?/.test(d)||/^\s*[-*•]\s+/.test(c)||/^\s*\d+[.)]\s+/.test(c)||/^(?:---+|\*\*\*+|___+)$/.test(d))break;s.push(c),a+=1}n.push({type:"paragraph",text:s.join(`
`)})}return n}function Xy(e){let t=[],n=/(`[^`\n]+`|\[\[[^\]\n]+?\]\]|\[(?:p\.?\s*|第\s*)\d+(?:\s*页)?\]|\[[^\]\n]+\]\([^)\n]+\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+?(?<!\s)\*|\$(?!\$)(?!\s)[^$\n]+?(?<!\s)\$)/gi,a=0,i;for(;(i=n.exec(e))!==null;){i.index>a&&t.push({type:"text",value:e.slice(a,i.index)});let l=i[0];if(l.startsWith("`")&&l.endsWith("`"))t.push({type:"code",value:l.slice(1,-1)});else if(l.startsWith("[[")&&l.endsWith("]]")){let r=l.slice(2,-2),o=r.indexOf("|"),s=(o>=0?r.slice(0,o):r).trim(),c=(o>=0?r.slice(o+1):r).trim();s?t.push({type:"citation",citation:{kind:"note",raw:l,noteRef:s,label:c||s}}):t.push({type:"text",value:l})}else if(/^\[(?:p\.?\s*|第\s*)(\d+)(?:\s*页)?\]$/i.test(l)){let r=/(\d+)/.exec(l),o=r?Number(r[1]):1;t.push({type:"citation",citation:{kind:"page",raw:l,page:o,label:`p.${o}`}})}else if(l.startsWith("[")&&l.includes("](")&&l.endsWith(")")){let r=l.indexOf("]("),o=l.slice(1,r),s=l.slice(r+2,-1).trim();Iy.test(s)?t.push({type:"link",label:o,href:s}):t.push({type:"text",value:o})}else if(l.startsWith("**")&&l.endsWith("**"))t.push({type:"bold",value:l.slice(2,-2)});else if(l.startsWith("~~")&&l.endsWith("~~"))t.push({type:"strike",value:l.slice(2,-2)});else if(l.startsWith("*")&&l.endsWith("*"))t.push({type:"italic",value:l.slice(1,-1)});else if(l.startsWith("$")&&l.endsWith("$")){let r=l.slice(1,-1);/^\d[\d.,]*(\s+(to|and|-|–)\s+)?/i.test(r)&&!/[\\^_=+\-*/(){}]/.test(r)?t.push({type:"text",value:l}):t.push({type:"math",value:r})}else t.push({type:"text",value:l});a=i.index+l.length}return a<e.length&&t.push({type:"text",value:e.slice(a)}),t}function Zy(e){return e.replace(/<script[\s\S]*?<\/script>/gi,"").replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,"").replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,"").replace(/javascript\s*:/gi,"")}function Ky({payload:e,locale:t}){let[n,a]=(0,Da.useState)(!1),i=(0,Da.useMemo)(()=>e.kind==="svg"?Zy(e.content):"",[e.kind,e.content]),l=()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(e.content).then(()=>{a(!0),window.setTimeout(()=>a(!1),1600)})};return(0,q.jsxs)("div",{className:"dui-tray dui-visual-fallback",children:[(0,q.jsxs)("div",{className:"dui-tray-head",children:[(0,q.jsxs)("div",{className:"dui-visual-fallback-meta",children:[(0,q.jsx)("span",{className:"dui-pill",children:e.kind.toUpperCase()}),e.title&&(0,q.jsx)("span",{className:"dui-visual-fallback-title",children:e.title})]}),(0,q.jsx)("button",{type:"button",className:"dui-icon-btn","aria-label":t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",title:t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",onClick:l,children:n?(0,q.jsx)(ii,{size:12}):(0,q.jsx)(wd,{size:12})})]}),(0,q.jsxs)("div",{className:"dui-tray-inner dui-visual-fallback-body",children:[e.kind==="svg"&&/<svg[\s>]/i.test(i)?(0,q.jsx)("div",{className:"dui-visual-svg-stage",dangerouslySetInnerHTML:{__html:i}}):e.kind==="html"?(0,q.jsx)("iframe",{className:"dui-visual-iframe",sandbox:"allow-scripts",title:e.title||"Visual preview",style:{height:e.height?`${Math.min(640,Math.max(160,e.height))}px`:"260px"},srcDoc:e.content}):(0,q.jsx)("pre",{className:"dui-md-pre",children:(0,q.jsx)("code",{children:e.content})}),e.caption&&(0,q.jsx)("p",{className:"dui-visual-caption",children:e.caption})]})]})}function Fy({lang:e,code:t,locale:n}){let[a,i]=(0,Da.useState)(!1);return(0,q.jsxs)("div",{className:"dui-md-codewrap",children:[(0,q.jsxs)("div",{className:"dui-md-codebar",children:[(0,q.jsx)("span",{className:"dui-mono dui-md-codelang",children:e||"code"}),(0,q.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":n==="en"?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).then(()=>{i(!0),window.setTimeout(()=>i(!1),1600)})},children:[a?(0,q.jsx)(ii,{size:11}):(0,q.jsx)(wd,{size:11}),(0,q.jsx)("span",{children:a?n==="en"?"Copied":"\u5DF2\u590D\u5236":n==="en"?"Copy":"\u590D\u5236"})]})]}),(0,q.jsx)("pre",{className:"dui-md-pre",children:(0,q.jsx)("code",{children:t})})]})}function ls({text:e,className:t,locale:n="zh",renderMath:a,renderVisualBlock:i,onCitationClick:l}){let r=(0,Da.useMemo)(()=>Qy(e),[e]),o=c=>Xy(c).map((h,u)=>{switch(h.type){case"text":return(0,q.jsx)(Da.default.Fragment,{children:h.value},u);case"code":return(0,q.jsx)("code",{className:"dui-md-code",children:h.value},u);case"bold":return(0,q.jsx)("strong",{children:h.value},u);case"italic":return(0,q.jsx)("em",{children:h.value},u);case"strike":return(0,q.jsx)("del",{children:h.value},u);case"math":return(0,q.jsx)("span",{className:"dui-md-math-inline",children:a?a(h.value,!1):(0,q.jsx)("code",{className:"dui-md-code",children:h.value})},u);case"link":return(0,q.jsx)("a",{className:"dui-md-link",href:h.href,target:h.href.startsWith("#")?void 0:"_blank",rel:"noopener noreferrer",children:h.label},u);case"citation":{let f=h.citation;return(0,q.jsx)("button",{type:"button",className:"dui-citation-pill dui-num","data-kind":f.kind,title:f.kind==="page"?`${n==="en"?"Jump to page":"\u8DF3\u8F6C\u5230\u7B2C"} ${f.page}`:f.noteRef,onClick:()=>l?.(f),children:f.label},u)}}}),s=0;return(0,q.jsx)("div",{className:t?`dui-md ${t}`:"dui-md",children:r.map((c,d)=>{switch(c.type){case"heading":{let h=`dui-md-heading dui-md-h${c.level}`;return(0,q.jsx)("p",{className:h,role:"heading","aria-level":c.level+1,children:o(c.text)},d)}case"paragraph":return(0,q.jsx)("p",{className:"dui-md-p",children:o(c.text)},d);case"code":return(0,q.jsx)(Fy,{lang:c.lang,code:c.code,locale:n},d);case"visual":{let h=s++;return(0,q.jsx)("div",{className:"dui-md-visual",children:i?i(c.payload,h):(0,q.jsx)(Ky,{payload:c.payload,locale:n})},d)}case"math":return(0,q.jsx)("div",{className:"dui-md-math-block",children:a?a(c.latex,!0):(0,q.jsx)("pre",{className:"dui-md-pre",children:(0,q.jsx)("code",{children:c.latex})})},d);case"ul":return(0,q.jsx)("ul",{className:"dui-md-list",children:c.items.map((h,u)=>(0,q.jsx)("li",{children:o(h)},u))},d);case"ol":return(0,q.jsx)("ol",{className:"dui-md-list",children:c.items.map((h,u)=>(0,q.jsx)("li",{children:o(h)},u))},d);case"blockquote":return(0,q.jsx)("div",{className:"dui-md-quote",role:"note",children:c.lines.map((h,u)=>(0,q.jsx)("p",{className:"dui-md-p",children:o(h)},u))},d);case"table":return(0,q.jsx)("div",{className:"dui-md-table-wrap",children:(0,q.jsxs)("table",{className:"dui-md-table",children:[(0,q.jsx)("thead",{children:(0,q.jsx)("tr",{children:c.headers.map((h,u)=>(0,q.jsx)("th",{children:o(h)},u))})}),(0,q.jsx)("tbody",{children:c.rows.map((h,u)=>(0,q.jsx)("tr",{children:h.map((f,w)=>(0,q.jsx)("td",{children:o(f)},w))},u))})]})},d);case"hr":return(0,q.jsx)("hr",{className:"dui-md-hr"},d)}})})}var cn=me(Ht(),1);var Y=me(je(),1),Jy=new Set(["pending","active","paused","blocked","done","retired"]),Tv=["done","active","pending","blocked"];function kd(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Wy(e){return typeof e=="string"&&Jy.has(e)?e:"pending"}function $y(e){return Array.isArray(e)&&e.length===2&&typeof e[0]=="number"&&Number.isFinite(e[0])&&e[0]>=0&&typeof e[1]=="number"&&Number.isFinite(e[1])&&e[1]>0?[e[0],e[1]]:[0,1]}function ex(e){if(!kd(e)||!Array.isArray(e.trees))return null;let t=[];for(let n of e.trees){if(!kd(n)||typeof n.id!="string")continue;let a=[];if(Array.isArray(n.tasks))for(let i of n.tasks)!kd(i)||typeof i.id!="string"||typeof i.title!="string"||a.push({id:i.id,parent:typeof i.parent=="string"?i.parent:null,title:i.title,description:typeof i.description=="string"?i.description:"",status:Wy(i.status),done:$y(i.done),timeShare:typeof i.timeShare=="number"&&i.timeShare>0?i.timeShare:1,remaining:typeof i.remaining=="number"&&i.remaining>=0?i.remaining:void 0,mode:i.mode==="parallel"?"parallel":"serial",note:typeof i.note=="string"?i.note:"",details:typeof i.details=="string"?i.details:""});t.push({id:n.id,title:typeof n.title=="string"?n.title:void 0,tasks:a,createdAt:typeof n.createdAt=="number"?n.createdAt:void 0})}return{trees:t,activeTreeId:typeof e.activeTreeId=="string"?e.activeTreeId:null,error:typeof e.error=="string"?e.error:null}}function Av(e){return e==="active"||e==="blocked"?e:"pending"}function tx(e){let t=new Map;for(let l of e){if(l.status==="retired")continue;let r=t.get(l.parent);r?r.push(l):t.set(l.parent,[l])}let n=new Map,a=new Set,i=(l,r)=>{if(a.has(l))return;a.add(l);let o=t.get(l);if(!o||o.length===0)return;let s=o.map(p=>{let v=p.done??[0,1],b=i(p.id,p.mode??"serial");if(b)return n.set(p.id,b),{task:p,measure:b};let C=p.status==="done"?1:Math.min(1,v[0]/v[1]),N={done:C,active:0,pending:0,blocked:0};N[Av(p.status)]=1-C;let E={progress:C,status:p.status,remaining:p.status==="done"?0:p.remaining??null,parts:N};return n.set(p.id,E),{task:p,measure:E}}),c=Math.max(...o.map(p=>p.timeShare??1)),d=s.reduce((p,{task:v})=>p+(v.timeShare??1)/c,0),h=s.map(({measure:p})=>p.status),u=h.every(p=>p==="done")?"done":h.includes("active")?"active":h.includes("blocked")?"blocked":h.includes("paused")?"paused":"pending",f=u==="done"?1:Math.min(.9999,s.reduce((p,{task:v,measure:b})=>p+(v.timeShare??1)/c*b.progress,0)/Math.max(1e-4,d)),w=s.map(({measure:p})=>p.remaining??0),k=s.some(({measure:p})=>p.remaining===null)?null:r==="parallel"?Math.max(...w):w.reduce((p,v)=>p+v,0),R={done:f,active:0,pending:0,blocked:0};for(let{task:p,measure:v}of s){let b=(p.timeShare??1)/c/Math.max(1e-4,d);for(let C of Tv)R[C]+=b*v.parts[C]}R.done=f;let m=R.active+R.pending+R.blocked;if(m>0)for(let p of["active","pending","blocked"])R[p]=R[p]/m*(1-f);else R[Av(u)]=1-f;let g={progress:f,status:u,remaining:k,parts:R};return n.set(l,g),g};return i(null,"serial"),n}function Ad({timeline:e,running:t=!1,title:n,locale:a="zh",collapsible:i=!1,defaultCollapsed:l=!1,suppressEmptyWorkingPill:r=!1,className:o}){let s=(0,cn.useMemo)(()=>ex(e),[e]),[c,d]=(0,cn.useState)(()=>new Set),[h,u]=(0,cn.useState)(l),f=(0,cn.useMemo)(()=>{if(!s||s.trees.length===0)return null;if(s.activeTreeId){let D=s.trees.find(B=>B.id===s.activeTreeId);if(D)return D}return s.trees[s.trees.length-1]??null},[s]),w=(0,cn.useMemo)(()=>f?f.tasks.filter(D=>D.status!=="retired"):[],[f]),k=(0,cn.useMemo)(()=>tx(w),[w]),R=(0,cn.useMemo)(()=>{let D=new Map;for(let B of w){let G=D.get(B.parent);G?G.push(B):D.set(B.parent,[B])}return D},[w]),m=(0,cn.useMemo)(()=>{let D=new Map,B=I=>{let ie=D.get(I);if(ie)return ie;let Q=R.get(I)??[];if(Q.length===0){let Ye={done:w.find(nt=>nt.id===I)?.status==="done"?1:0,total:1};return D.set(I,Ye),Ye}let z=0,U=0;for(let ce of Q){let Ye=B(ce.id);z+=Ye.done,U+=Ye.total}let ae={done:z,total:U};return D.set(I,ae),ae},G=0,$=0;for(let I of w)(R.get(I.id)??[]).length===0&&($+=1,I.status==="done"&&(G+=1)),B(I.id);return{cache:D,allDone:G,allTotal:$}},[w,R]),g=(0,cn.useCallback)(D=>{d(B=>{let G=new Set(B);return G.has(D)?G.delete(D):G.add(D),G})},[]);if(!f||w.length===0)return t?r?null:(0,Y.jsxs)("div",{className:"dui-inline-working",role:"status","aria-live":"polite",children:[(0,Y.jsx)(sn,{size:13}),(0,Y.jsx)("span",{children:a==="en"?"Working\u2026":"\u6B63\u5728\u5904\u7406\u4E2D\u2026"})]}):null;let p=k.get(null)??{progress:0,status:t?"active":"pending",remaining:null,parts:{done:0,active:0,pending:1,blocked:0}},v=Math.round(p.progress*100),b=Math.min(1,p.parts.done+p.parts.active),C=R.get(null)??[],N=C.length===1?C[0]:void 0,V=N!==void 0&&(R.get(N.id)?.length??0)>0&&f.title!==void 0&&N.title.trim()===f.title.trim()?R.get(N.id)??[]:C,A=n||f.title||(a==="en"?"Execution steps":"\u6267\u884C\u6B65\u9AA4"),Z=D=>a==="en"?D==="blocked"?"Blocked":D==="paused"?"Paused":D:D==="blocked"?"\u5DF2\u963B\u585E":D==="paused"?"\u5DF2\u6682\u505C":D,j=D=>D==="done"?(0,Y.jsx)("span",{className:"dui-step-icon","data-status":"done","aria-hidden":"true",children:(0,Y.jsx)(ii,{size:10})}):D==="active"?(0,Y.jsx)("span",{className:"dui-step-icon","data-status":"active","aria-hidden":"true",children:(0,Y.jsx)(sn,{size:13})}):D==="blocked"||D==="paused"?(0,Y.jsx)("span",{className:"dui-step-icon","data-status":D,"aria-hidden":"true",children:(0,Y.jsx)("span",{className:"dui-dot","data-state":D==="blocked"?"error":"warn"})}):(0,Y.jsx)("span",{className:"dui-step-icon","data-status":"pending","aria-hidden":"true"}),_=(D,B,G=!1)=>{let $=R.get(D.id)??[],I=$.length>0,Q=(k.get(D.id)??{progress:D.status==="done"?1:0,status:D.status,remaining:D.remaining??null,parts:{done:0,active:0,pending:1,blocked:0}}).status,z=I&&c.has(D.id),U=m.cache.get(D.id),ae=I&&D.mode==="parallel"&&$.length>1,ce=!I&&!!D.note&&(Q==="active"||Q==="blocked"||Q==="paused"),Ye=(0,Y.jsxs)(Y.Fragment,{children:[j(Q),(0,Y.jsxs)("div",{className:"dui-step-content",children:[(0,Y.jsxs)("div",{className:"dui-step-primary",children:[(0,Y.jsx)("span",{className:I||Q==="active"?"dui-step-title dui-step-title-strong":"dui-step-title",title:D.title,children:D.title}),I&&D.mode==="parallel"&&(0,Y.jsxs)("span",{className:"dui-pill","data-tone":"accent",children:[(0,Y.jsx)(xd,{size:10}),(0,Y.jsx)("span",{children:a==="en"?"Parallel":"\u5E76\u884C"})]}),(0,Y.jsxs)("span",{className:"dui-step-meta dui-num",children:[!I&&(Q==="blocked"||Q==="paused")&&(0,Y.jsx)("span",{className:"dui-pill","data-tone":Q==="blocked"?"danger":"warn",children:Z(Q)}),I&&U&&(0,Y.jsxs)("span",{children:[U.done,"/",U.total]}),I&&(0,Y.jsx)("span",{className:"dui-step-caret","data-open":z?void 0:"true","aria-hidden":"true",children:(0,Y.jsx)(cr,{size:12})})]})]}),ce&&(0,Y.jsx)("span",{className:"dui-step-note",title:D.note,children:D.note})]})]}),nt=I?(0,Y.jsx)("button",{type:"button",className:"dui-step-row dui-step-row-btn","data-status":Q==="active"&&B>0?"active":Q==="blocked"?"blocked":void 0,"aria-expanded":!z,onClick:()=>g(D.id),children:Ye}):(0,Y.jsx)("div",{className:"dui-step-row","data-status":Q,children:Ye}),Et=$.length>0?(0,Y.jsx)("div",{className:"dui-collapse","data-open":z?void 0:"true",children:(0,Y.jsx)("div",{className:"dui-collapse-body",children:ae?(0,Y.jsx)("div",{className:"dui-step-parallel-grid",children:$.map((Qe,Ze)=>(0,Y.jsxs)("div",{className:"dui-step-lane",children:[(0,Y.jsxs)("div",{className:"dui-step-lane-caption",children:[(0,Y.jsx)(xd,{size:10}),(0,Y.jsx)("span",{children:a==="en"?`Branch ${Ze+1}`:`\u5206\u652F ${Ze+1}`})]}),_(Qe,B+1,!0)]},Qe.id))}):(0,Y.jsx)("div",{className:"dui-step-children",children:$.map(Qe=>_(Qe,B+1,!1))})})}):null;return G?(0,Y.jsxs)("div",{children:[nt,Et]},D.id):(0,Y.jsxs)("div",{className:"dui-step-group",children:[nt,Et]},D.id)},K=a==="en"?`${m.allDone}/${m.allTotal} steps`:`${m.allDone}/${m.allTotal} \u6B65`;return(0,Y.jsxs)("div",{className:o?`dui-step-wrap ${o}`:"dui-step-wrap",role:"region","aria-label":A,children:[(0,Y.jsxs)("div",{className:"dui-step-overview",children:[i?(0,Y.jsxs)("button",{type:"button",className:"dui-step-overview-toggle","aria-expanded":!h,onClick:()=>u(D=>!D),children:[(0,Y.jsxs)("span",{className:"dui-step-overview-left",children:[(0,Y.jsx)("span",{className:"dui-step-caret","data-open":h?void 0:"true","aria-hidden":"true",children:(0,Y.jsx)(cr,{size:12})}),(0,Y.jsx)("span",{className:"dui-step-plan-title",title:A,children:A})]}),(0,Y.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[K," \xB7 ",v,"%"]})]}):(0,Y.jsxs)("div",{className:"dui-step-overview-top",children:[(0,Y.jsx)("span",{className:"dui-step-plan-title",title:A,children:A}),(0,Y.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[K," \xB7 ",v,"%"]})]}),(0,Y.jsxs)("div",{className:"dui-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":v,"aria-label":A,children:[Tv.map(D=>(0,Y.jsx)("span",{className:"dui-progress-seg","data-part":D,style:{width:`${Math.max(0,Math.min(1,p.parts[D]))*100}%`}},D)),(p.status==="active"||t)&&b>0&&(0,Y.jsx)("span",{className:"dui-progress-shimmer",style:{width:`${b*100}%`}})]})]}),(0,Y.jsx)("div",{className:"dui-collapse","data-open":!i||!h?"true":void 0,children:(0,Y.jsx)("div",{className:"dui-collapse-body",children:(0,Y.jsx)("div",{className:"dui-step-list",role:"tree","aria-label":A,children:V.map(D=>_(D,0,!1))})})})]})}var Se=me(Ht(),1);function nx(e,t,n=16e3){if(e.length===0||t<=0)return new Float32Array(0);if(t===n)return e;let a=t/n,i=Math.max(1,Math.round(e.length/a)),l=new Float32Array(i);for(let r=0;r<i;r+=1){let o=r*a,s=Math.floor(o),c=Math.min(s+1,e.length-1),d=o-s;l[r]=e[s]*(1-d)+e[c]*d}return l}function ax(e,t=16e3){let l=e.length*2,r=new ArrayBuffer(44+l),o=new DataView(r),s=(d,h)=>{for(let u=0;u<h.length;u+=1)o.setUint8(d+u,h.charCodeAt(u))};s(0,"RIFF"),o.setUint32(4,36+l,!0),s(8,"WAVE"),s(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,1,!0),o.setUint32(24,t,!0),o.setUint32(28,t*1*2,!0),o.setUint16(32,1*2,!0),o.setUint16(34,16,!0),s(36,"data"),o.setUint32(40,l,!0);let c=44;for(let d=0;d<e.length;d+=1){let h=Math.max(-1,Math.min(1,e[d])),u=h<0?Math.round(h*32768):Math.round(h*32767);o.setInt16(c,u,!0),c+=2}return new Uint8Array(r)}function ix(e){let n=[];for(let a=0;a<e.length;a+=32768){let i=e.subarray(a,Math.min(a+32768,e.length)),l="";for(let r=0;r<i.length;r+=1)l+=String.fromCharCode(i[r]);n.push(l)}return btoa(n.join(""))}function lx(e){let t=0;for(let i of e)t+=i.length;let n=new Float32Array(t),a=0;for(let i of e)n.set(i,a),a+=i.length;return n}async function Cv(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),n=window.AudioContext||window.webkitAudioContext;if(!n){for(let d of t.getTracks())d.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let a=new n;if(a.state==="suspended")try{await a.resume()}catch{}let i=a.createMediaStreamSource(t),l=a.createScriptProcessor(4096,1,1),r=a.createGain();r.gain.value=0;let o=[],s=!0;l.onaudioprocess=d=>{if(!s)return;let h=d.inputBuffer.getChannelData(0),u=new Float32Array(h.length);if(u.set(h),o.push(u),e){let f=0;for(let k=0;k<h.length;k+=1)f+=h[k]*h[k];let w=Math.sqrt(f/Math.max(1,h.length));e(Math.min(1,w*5))}},i.connect(l),l.connect(r),r.connect(a.destination);let c=()=>{s=!1;try{l.disconnect()}catch{}try{i.disconnect()}catch{}try{r.disconnect()}catch{}for(let d of t.getTracks())try{d.stop()}catch{}try{a.close()}catch{}};return{cancel:()=>{c()},stop:async()=>{let d=a.sampleRate||48e3;c();let h=lx(o),u=nx(h,d,16e3),f=u.length/16e3;if(f<.25)throw new Error("RECORDING_TOO_SHORT");let w=ax(u,16e3);return{audioBase64:ix(w),durationSeconds:f,byteLength:w.byteLength}}}}var ze=me(je(),1),Nv=320,rx=2800,ox=[.55,.95,.72,1,.6];function Ev(e){return e||(typeof globalThis>"u"?void 0:globalThis.DSHApp?.stt)}function rs(e){if(!e||typeof e!="object")return"";let t=e,n=t.value&&typeof t.value=="object"?t.value:null,a=t.text??t.transcript??n?.text??n?.transcript??"";return typeof a=="string"?a.trim():""}function Mv({onTranscript:e,transcribeAudio:t,sttHelper:n,available:a,disabled:i=!1,compact:l=!1,iconOnly:r=!1,mode:o="hybrid",locale:s="zh",className:c}){let[d,h]=(0,Se.useState)("idle"),[u,f]=(0,Se.useState)("hold"),[w,k]=(0,Se.useState)(0),[R,m]=(0,Se.useState)(0),[g,p]=(0,Se.useState)(null),v=(0,Se.useRef)(null),b=(0,Se.useRef)("idle"),C=(0,Se.useRef)("hold"),N=(0,Se.useRef)(0),E=(0,Se.useRef)(0),V=(0,Se.useRef)("none"),A=(0,Se.useRef)(null),Z=(0,Se.useRef)(null),j=(0,Se.useRef)(null);b.current=d,C.current=u;let _=Ev(n),K=!!(_?.recordStart&&_?.recordStop),D=!!_?.startRecording,B=typeof navigator<"u"&&!!navigator.mediaDevices?.getUserMedia&&!!(t||_?.transcribe),G=a!==void 0?a:K||D||B,$=(0,Se.useCallback)(()=>{A.current!==null&&(window.clearInterval(A.current),A.current=null),Z.current!==null&&(window.clearInterval(Z.current),Z.current=null)},[]),I=(0,Se.useCallback)(()=>{j.current!==null&&(window.clearTimeout(j.current),j.current=null)},[]),ie=(0,Se.useCallback)((H,ee)=>{I(),p({short:H,detail:ee||H}),h("error"),j.current=window.setTimeout(()=>{p(null),h(y=>y==="error"?"idle":y)},rx)},[I]);(0,Se.useEffect)(()=>()=>{$(),I(),v.current?.cancel().catch(()=>{}),v.current=null},[$,I]);let Q=(0,Se.useCallback)(async()=>{let H=Ev(n);if(H?.recordStart&&H?.recordStop){let y=await H.recordStart();if(y&&y.ok===!1)throw new Error("HELPER_MIC_START_FAILED");return H.recordLevel&&(Z.current=window.setInterval(()=>{H.recordLevel?.().then(O=>{O&&typeof O.level=="number"&&k(Math.max(0,Math.min(1,O.level)))}).catch(()=>{})},100)),{stop:async()=>{let O=await H.recordStop({transcribe:!t}),P=rs(O);if(P)return P;if(O?.wavBase64&&t)return(await t(O.wavBase64)).trim();if(O?.wavBase64&&H.transcribe)return rs(await H.transcribe({wavBase64:O.wavBase64}));if(O?.durationMs!==void 0&&O.durationMs<250)throw new Error("RECORDING_TOO_SHORT");return""},cancel:async()=>{await H.recordCancel?.().catch(()=>{})}}}if(H?.startRecording&&!t){let y=await H.startRecording({onLevel:O=>k(Math.max(0,Math.min(1,O)))});return{stop:async()=>rs(await y.stop()),cancel:async()=>{await y.cancel().catch(()=>{})}}}let ee=await Cv(y=>{k(y)});return{stop:async()=>{let y=await ee.stop();if(t)return(await t(y.audioBase64)).trim();if(H?.transcribe)return rs(await H.transcribe({wavBase64:y.audioBase64}));throw new Error("SPEECH_UNAVAILABLE")},cancel:async()=>{ee.cancel()}}},[n,t]),z=(0,Se.useCallback)(async()=>{$();let H=v.current;if(v.current=null,!H){h("idle"),m(0),k(0);return}h("transcribing"),k(0);try{let ee=(await H.stop()).trim();ee?(p(null),h("idle"),e(ee)):ie(s==="en"?"No speech detected":"\u672A\u8BC6\u522B\u5230\u8BED\u97F3")}catch(ee){let y=ee instanceof Error?ee.message:String(ee);y==="RECORDING_TOO_SHORT"?ie(s==="en"?"Too short":"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED"):y==="SPEECH_UNAVAILABLE"?ie(s==="en"?"Voice unavailable":"\u8BED\u97F3\u4E0D\u53EF\u7528"):ie(s==="en"?"Transcription failed":"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",y)}finally{m(0)}},[$,s,e,ie]),U=(0,Se.useCallback)(()=>{$(),I(),b.current==="starting"&&(V.current="cancel");let H=v.current;v.current=null,H&&H.cancel().catch(()=>{}),p(null),h("idle"),k(0),m(0)},[I,$]),ae=(0,Se.useCallback)(async H=>{if(!(i||!G)&&!(b.current!=="idle"&&b.current!=="error")){I(),p(null),k(0),m(0),f(H),C.current=H,V.current="none",N.current=Date.now(),h("starting");try{let ee=await Q(),y=V.current;if(V.current="none",y==="cancel"){$(),await ee.cancel().catch(()=>{}),h("idle");return}if(v.current=ee,E.current=Date.now(),y==="finish"){await z();return}y==="lock"&&(f("locked"),C.current="locked"),h("recording"),A.current=window.setInterval(()=>{m((Date.now()-E.current)/1e3)},100)}catch(ee){$(),V.current="none";let y=ee instanceof Error?ee.message:String(ee);/Permission|NotAllowed|denied/i.test(y)?ie(s==="en"?"Mic denied":"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",y):ie(s==="en"?"Mic unavailable":"\u9EA6\u514B\u98CE\u4E0D\u53EF\u7528",y)}}},[G,I,$,i,z,s,ie,Q]);(0,Se.useEffect)(()=>{if(d!=="recording"||u!=="locked")return;let H=ee=>{ee.key==="Escape"&&(ee.preventDefault(),U())};return window.addEventListener("keydown",H),()=>window.removeEventListener("keydown",H)},[d,u,U]);let ce=(0,Se.useCallback)(H=>{if(!(H.button!==0&&H.pointerType==="mouse")&&(H.preventDefault(),!(i||!G||b.current==="transcribing"))){if(b.current==="recording"&&C.current==="locked"){z();return}if(b.current==="starting"&&C.current==="locked"){U();return}if(o==="toggle"){ae("locked");return}try{H.currentTarget.setPointerCapture(H.pointerId)}catch{}ae("hold")}},[ae,U,G,i,z,o]),Ye=(0,Se.useCallback)(H=>{try{H.currentTarget.hasPointerCapture(H.pointerId)&&H.currentTarget.releasePointerCapture(H.pointerId)}catch{}if(o==="toggle"||C.current==="locked")return;let ee=Date.now()-N.current;if(b.current==="starting"){o==="hybrid"&&ee<Nv?(V.current="lock",f("locked"),C.current="locked"):V.current="cancel";return}b.current==="recording"&&(o==="hybrid"&&ee<Nv?(f("locked"),C.current="locked"):z())},[z,o]),nt=(0,Se.useCallback)(H=>{if(H.key==="Escape"&&(b.current==="recording"||b.current==="starting")){H.preventDefault(),U();return}(H.key===" "||H.key==="Enter")&&!H.repeat&&(H.preventDefault(),b.current==="recording"?z():(b.current==="idle"||b.current==="error")&&ae(o==="hold"?"hold":"locked"))},[ae,U,z,o]),Et=(0,Se.useCallback)(H=>{o==="hold"&&(H.key===" "||H.key==="Enter")&&(H.preventDefault(),b.current==="recording"&&z())},[z,o]),Qe=d==="recording"&&u==="locked",Ze=d==="recording"&&u==="hold",L=G?d==="recording"?Qe?"recording-locked":"recording":d:"unavailable",le=s==="en"?o==="hold"?"Hold to speak":o==="toggle"?"Voice":"Tap or hold":o==="hold"?"\u6309\u4F4F\u8BF4\u8BDD":o==="toggle"?"\u70B9\u51FB\u8BF4\u8BDD":"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",re=G?d==="error"&&g?g.detail:Qe?s==="en"?"Click to finish (Esc cancels)":"\u70B9\u51FB\u5B8C\u6210\uFF08Esc \u53D6\u6D88\uFF09":Ze?s==="en"?"Release to transcribe":"\u677E\u5F00\u5B8C\u6210\u8BC6\u522B":s==="en"?"Hold to speak or tap to lock recording":"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3":s==="en"?"Voice input unavailable":"\u8BED\u97F3\u8F93\u5165\u6682\u4E0D\u53EF\u7528",Ft=["dui-voice-capsule",l?"dui-voice-capsule-compact":"",r&&d==="idle"?"dui-voice-capsule-icon":"",c||""].filter(Boolean).join(" ");return(0,ze.jsxs)("span",{className:Ft,"data-state":L,title:re,children:[(0,ze.jsx)("button",{type:"button",className:"dui-voice-main",disabled:i||!G||d==="transcribing","aria-label":re,"aria-pressed":d==="recording",onPointerDown:ce,onPointerUp:Ye,onPointerCancel:()=>{C.current!=="locked"&&U()},onKeyDown:nt,onKeyUp:Et,children:d==="starting"||d==="transcribing"?(0,ze.jsxs)(ze.Fragment,{children:[(0,ze.jsx)(sn,{size:13}),(0,ze.jsx)("span",{className:"dui-voice-text",children:d==="starting"?s==="en"?"Starting\u2026":"\u51C6\u5907\u4E2D\u2026":s==="en"?"Transcribing\u2026":"\u8BC6\u522B\u4E2D\u2026"})]}):d==="recording"?(0,ze.jsxs)(ze.Fragment,{children:[Qe?(0,ze.jsx)("span",{className:"dui-voice-stop-dot","aria-hidden":"true",children:(0,ze.jsx)(sr,{size:8})}):(0,ze.jsx)("span",{className:"dui-voice-rec-dot","aria-hidden":"true"}),(0,ze.jsx)("span",{className:"dui-voice-bars","aria-hidden":"true",children:ox.map((H,ee)=>{let y=Math.round(4+Math.min(1,w*H+.14)*10);return(0,ze.jsx)("span",{className:"dui-voice-bar",style:{height:`${y}px`}},ee)})}),(0,ze.jsxs)("span",{className:"dui-voice-timer dui-num",children:[R.toFixed(1),"s"]}),(0,ze.jsx)("span",{className:"dui-voice-hint",children:Qe?s==="en"?"Done":"\u70B9\u51FB\u5B8C\u6210":s==="en"?"Release":"\u677E\u5F00\u5B8C\u6210"})]}):d==="error"&&g?(0,ze.jsxs)(ze.Fragment,{children:[(0,ze.jsx)(yv,{size:13}),(0,ze.jsx)("span",{className:"dui-voice-text",role:"alert",children:g.short})]}):(0,ze.jsxs)(ze.Fragment,{children:[(0,ze.jsx)(hv,{size:14}),!r&&(0,ze.jsx)("span",{className:"dui-voice-text",children:G?le:s==="en"?"No mic":"\u8BED\u97F3\u4E0D\u53EF\u7528"})]})}),Qe&&(0,ze.jsx)("button",{type:"button",className:"dui-voice-cancel","aria-label":s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",title:s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",onClick:H=>{H.stopPropagation(),U()},children:(0,ze.jsx)(is,{size:11})})]})}var x=me(je(),1);function Rv(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),a=t%60;return`${String(n).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function sx(e,t="zh"){if(e==null||e==="")return"";let n=typeof e=="number"?e:Date.parse(e);if(!Number.isFinite(n))return String(e);let a=Math.max(0,Math.floor((Date.now()-n)/1e3));if(a<45)return t==="en"?"Just now":"\u521A\u521A";let i=Math.floor(a/60);if(i<60)return t==="en"?`${i}m ago`:`${i} \u5206\u949F\u524D`;let l=Math.floor(i/60);if(l<24)return t==="en"?`${l}h ago`:`${l} \u5C0F\u65F6\u524D`;let r=Math.floor(l/24);if(r===1)return t==="en"?"Yesterday":"\u6628\u5929";if(r<7)return t==="en"?`${r}d ago`:`${r} \u5929\u524D`;let o=new Date(n);return`${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`}function Dv(e,t="zh"){let n=t==="en";if(!e)return{primary:n?"Thinking\u2026":"\u6B63\u5728\u601D\u8003\u2026",showSubagentPill:!1};let a=Math.max(0,Number(e.activeSubagents)||0),i=e.detail?.trim()||"";if(e.phase==="tool"&&e.toolName){let l=e.toolName.trim(),r=l.toLowerCase(),o;if(r.includes("write")||r.includes("edit")||r.includes("patch")||r.includes("create"))o=i?n?`Writing ${i}`:`\u6B63\u5728\u5199\u5165 ${i}`:n?"Writing files\u2026":"\u6B63\u5728\u7F16\u5199\u6587\u4EF6\u2026";else if(r.includes("read")||r.includes("glob")||r.includes("grep")||r.includes("find")||r.includes("list"))o=i?n?`Reading ${i}`:`\u6B63\u5728\u8BFB\u53D6 ${i}`:n?"Reading project files\u2026":"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u2026";else if(r.includes("bash")||r.includes("shell")||r.includes("exec"))o=i?n?`Running ${i}`:`\u6B63\u5728\u6267\u884C ${i}`:n?"Running command\u2026":"\u6B63\u5728\u6267\u884C\u547D\u4EE4\u2026";else if(r.includes("web")||r.includes("fetch")||r.includes("search"))o=i?n?`Searching ${i}`:`\u6B63\u5728\u68C0\u7D22 ${i}`:n?"Searching web\u2026":"\u6B63\u5728\u8054\u7F51\u68C0\u7D22\u2026";else if(r.includes("run_code")||r.includes("ptc"))o=i?n?`Running code: ${i}`:`\u6B63\u5728\u8FD0\u884C\u4EE3\u7801\uFF1A${i}`:n?"Running code\u2026":"\u6B63\u5728\u8FD0\u884C\u4EE3\u7801\u2026";else{if(r.includes("subagent"))return o=a>0?n?`${a} subagent(s) running`:`${a} \u4E2A\u5B50\u4EE3\u7406\u534F\u540C\u6267\u884C\u4E2D`:n?"Running subagent\u2026":"\u6B63\u5728\u8C03\u7528\u5B50\u4EE3\u7406\u2026",{primary:o,showSubagentPill:!1};o=i?n?`${l}: ${i}`:`\u8C03\u7528 ${l}\uFF1A${i}`:n?`Running ${l}`:`\u6B63\u5728\u8C03\u7528 ${l}`}return{primary:o,showSubagentPill:a>0}}return e.phase==="subagent"||a>0?{primary:a>0?n?`${a} subagent(s) running`:`${a} \u4E2A\u5B50\u4EE3\u7406\u534F\u540C\u6267\u884C\u4E2D`:n?"Running subagent\u2026":"\u6B63\u5728\u8C03\u7528\u5B50\u4EE3\u7406\u2026",showSubagentPill:!1}:{primary:n?"Thinking\u2026":"\u6B63\u5728\u601D\u8003\u2026",showSubagentPill:!1}}function cx({trace:e,locale:t}){let n=e.status==="error",[a,i]=(0,We.useState)(n),l=!!(e.input||e.output);return(0,x.jsxs)("div",{className:"dui-tool-card","data-status":e.status||"done",children:[(0,x.jsxs)("button",{type:"button",className:"dui-tool-head",disabled:!l,"aria-expanded":l?a:void 0,onClick:()=>l&&i(r=>!r),children:[(0,x.jsxs)("span",{className:"dui-tool-head-left",children:[(0,x.jsx)("span",{className:"dui-tool-icon","aria-hidden":"true",children:e.status==="running"?(0,x.jsx)(sn,{size:11}):(0,x.jsx)(xv,{size:11})}),(0,x.jsx)("span",{className:"dui-mono dui-tool-name",children:e.name}),e.summary&&(0,x.jsx)("span",{className:"dui-tool-summary",title:e.summary,children:e.summary})]}),(0,x.jsxs)("span",{className:"dui-tool-head-right dui-num",children:[typeof e.durationMs=="number"&&(0,x.jsx)("span",{className:"dui-tool-dur",children:e.durationMs>=1e3?`${(e.durationMs/1e3).toFixed(1)}s`:`${Math.round(e.durationMs)}ms`}),(0,x.jsx)("span",{className:"dui-dot","data-state":e.status==="error"?"error":e.status==="running"?"accent":"ok","aria-label":e.status||"done"}),l&&(0,x.jsx)("span",{className:"dui-step-caret","data-open":a?"true":void 0,"aria-hidden":"true",children:(0,x.jsx)(cr,{size:11})})]})]}),l&&(0,x.jsx)("div",{className:"dui-collapse","data-open":a?"true":void 0,children:(0,x.jsx)("div",{className:"dui-collapse-body",children:(0,x.jsxs)("div",{className:"dui-tool-body",children:[e.input&&(0,x.jsxs)("div",{className:"dui-tool-section",children:[(0,x.jsx)("div",{className:"dui-tool-section-label",children:t==="en"?"Input":"\u8F93\u5165"}),(0,x.jsx)("pre",{className:"dui-md-pre",children:(0,x.jsx)("code",{children:e.input})})]}),e.output&&(0,x.jsxs)("div",{className:"dui-tool-section",children:[(0,x.jsx)("div",{className:"dui-tool-section-label",children:t==="en"?"Output":"\u8F93\u51FA"}),(0,x.jsx)("pre",{className:"dui-md-pre",children:(0,x.jsx)("code",{children:e.output})})]})]})})})]})}var ux=36,dx=148;function zv({mode:e,locale:t="zh",compactMode:n=!1,className:a,showHeader:i,threadTitle:l,scopeLabel:r,sessions:o,activeSessionId:s,onSelectSession:c,onNewSession:d,onDeleteSession:h,headerActions:u,messages:f,emptyTitle:w,emptyDescription:k,emptyState:R,quickPrompts:m,renderMath:g,renderVisualBlock:p,onCitationClick:v,appName:b,initialPrompt:C,lastAssistantText:N,fallbackNarrative:E,liveActivity:V,timeline:A,customTimelineNode:Z,approvalNode:j,askNode:_,isCompleted:K=!1,launching:D=!1,onLaunchBuiltApp:B,onOpenAppDetail:G,completionTitle:$,completionDescription:I,isRunning:ie=!1,elapsedSec:Q=0,lastError:z=null,notice:U=null,contextChips:ae,onRemoveContextChip:ce,showComposer:Ye=!0,inputValue:nt,defaultInputValue:Et="",onInputChange:Qe,onSend:Ze,onStop:L,sending:le=!1,stopping:re=!1,placeholder:Ft,showVoice:H=!0,voiceProps:ee,composerLeading:y,composerTrailing:O}){let P=e??(Array.isArray(f)?"chat":"build"),[J,Le]=(0,We.useState)(Et),at=nt!==void 0,fe=at?nt:J,[Te,pt]=(0,We.useState)(!1),[yn,Re]=(0,We.useState)(!1),za=(0,We.useRef)(null),dn=(0,We.useRef)(null),li=(0,We.useRef)(null),Bd=(0,We.useRef)(!1),Ld=(0,We.useCallback)(M=>{at||Le(M),Qe?.(M)},[at,Qe]),ds=(0,We.useCallback)((M=!1)=>{let Ce=dn.current;Ce&&(M&&typeof Ce.scrollTo=="function"?Ce.scrollTo({top:Ce.scrollHeight,behavior:"smooth"}):Ce.scrollTop=Ce.scrollHeight,Re(!1))},[]);(0,We.useEffect)(()=>{let M=za.current;if(!M)return;M.style.height="auto";let Ce=Math.min(dx,Math.max(ux,M.scrollHeight));M.style.height=`${Ce}px`},[fe]),(0,We.useEffect)(()=>{let M=!!_;M&&!Bd.current&&window.requestAnimationFrame(()=>ds(!1)),Bd.current=M},[_,ds]);let ab=(0,We.useMemo)(()=>{if(P==="chat"&&f){let M=f[f.length-1];return`${f.length}:${M?.id??""}:${M?.text.length??0}:${M?.tools?.length??0}`}return`${(N??"").length}:${ie}:${K}`},[P,f,N,ie,K]);(0,We.useEffect)(()=>{yn||window.requestAnimationFrame(()=>{let M=dn.current;M&&(M.scrollTop=M.scrollHeight)})},[ab,yn]),(0,We.useEffect)(()=>{if(!Te)return;let M=Mt=>{li.current&&!li.current.contains(Mt.target)&&pt(!1)},Ce=Mt=>{Mt.key==="Escape"&&(Mt.preventDefault(),pt(!1))};return document.addEventListener("mousedown",M),document.addEventListener("keydown",Ce),()=>{document.removeEventListener("mousedown",M),document.removeEventListener("keydown",Ce)}},[Te]);let ib=()=>{let M=dn.current;if(!M)return;let Ce=M.scrollHeight-M.scrollTop-M.clientHeight;Re(Ce>72)},lb=i!==void 0?i:!!(l||r||o&&o.length>0||d||c||u),rb=(0,We.useMemo)(()=>o?.find(M=>M.id===s||M.active),[o,s]),Ud=l||rb?.title||(P==="build"?b||(t==="en"?"Build session":"\u6784\u5EFA\u4F1A\u8BDD"):t==="en"?"New conversation":"\u65B0\u5BF9\u8BDD"),ps=ie&&!_&&!j,fs=Dv(V,t),gr=V?.recentActions&&V.recentActions.length>0?V.recentActions[V.recentActions.length-1]:void 0,hs=Math.max(0,Number(V?.activeSubagents)||0),gs=(N??"").trim(),ll=!le&&fe.trim().length>0&&!!Ze,Hd=M=>{if(M?.preventDefault(),!ll||!Ze)return;let Ce=fe.trim();at||Le(""),Re(!1),Ze(Ce)},ob=M=>{let Ce=M.trim();if(!Ce)return;let Mt=fe.trim();Ld(Mt?`${Mt} ${Ce}`:Ce),za.current?.focus()},Vd=()=>(0,x.jsxs)("div",{className:"dui-running-strip",role:"status","aria-live":"polite",children:[(0,x.jsx)("div",{className:"dui-running-divider","aria-hidden":"true"}),(0,x.jsxs)("div",{className:"dui-running-row",children:[(0,x.jsxs)("div",{className:"dui-running-left",children:[(0,x.jsx)(sn,{size:13,className:"dui-activity-spinner"}),(0,x.jsx)("span",{className:"dui-running-label",title:fs.primary,children:fs.primary}),fs.showSubagentPill&&hs>0&&(0,x.jsx)("span",{className:"dui-pill dui-num","data-tone":"accent",children:t==="en"?`${hs} subagents`:`${hs} \u4E2A\u5B50\u4EE3\u7406`})]}),Q>0&&(0,x.jsx)("span",{className:"dui-activity-timer dui-num",children:Rv(Q)})]}),gr&&(0,x.jsx)("div",{className:"dui-activity-recent",title:gr,children:t==="en"?`Recent: ${gr}`:`\u6700\u8FD1\u6B65\u9AA4\uFF1A${gr}`})]});return(0,x.jsxs)("div",{className:["dui-root","dui-agent-view",n?"dui-agent-view-compact":"",a||""].filter(Boolean).join(" "),"data-mode":P,children:[lb&&(0,x.jsxs)("header",{className:"dui-agent-header",children:[(0,x.jsxs)("div",{className:"dui-agent-header-left",children:[(0,x.jsx)("span",{className:"dui-agent-thread-title",title:Ud,children:Ud}),r&&(0,x.jsx)("span",{className:"dui-pill dui-scope-pill",title:r,children:r})]}),(0,x.jsxs)("div",{className:"dui-agent-header-right",children:[u,(o!==void 0||c)&&(0,x.jsxs)("div",{ref:li,className:"dui-history-anchor",children:[(0,x.jsxs)("button",{type:"button",className:"dui-btn dui-btn-sm dui-btn-ghost dui-history-trigger","aria-haspopup":"menu","aria-expanded":Te,onClick:()=>pt(M=>!M),children:[(0,x.jsx)(mv,{size:13}),(0,x.jsx)("span",{children:t==="en"?"History":"\u5386\u53F2\u5BF9\u8BDD"}),o&&o.length>0&&(0,x.jsx)("span",{className:"dui-history-count dui-num",children:o.length}),(0,x.jsx)(gv,{size:11})]}),Te&&(0,x.jsxs)("div",{className:"dui-history-drawer",role:"menu","aria-label":t==="en"?"Conversation history":"\u5386\u53F2\u5BF9\u8BDD\u5217\u8868",children:[(0,x.jsxs)("div",{className:"dui-history-drawer-head",children:[(0,x.jsx)("span",{className:"dui-history-drawer-title",children:t==="en"?"History":"\u5386\u53F2\u5BF9\u8BDD"}),d&&(0,x.jsxs)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{pt(!1),d()},children:[(0,x.jsx)(yd,{size:12}),(0,x.jsx)("span",{children:t==="en"?"New chat":"\u65B0\u5EFA\u5BF9\u8BDD"})]})]}),(0,x.jsx)("div",{className:"dui-history-list",children:!o||o.length===0?(0,x.jsx)("div",{className:"dui-history-empty",children:t==="en"?"No past conversations yet.":"\u6682\u65E0\u5386\u53F2\u5BF9\u8BDD"}):o.map(M=>{let Ce=M.id===s||!!M.active,Mt=sx(M.updatedAt,t);return(0,x.jsxs)("div",{className:"dui-history-item","data-active":Ce?"true":void 0,role:"menuitem",children:[(0,x.jsxs)("button",{type:"button",className:"dui-history-item-main",onClick:()=>{pt(!1),c?.(M.id)},children:[(0,x.jsxs)("div",{className:"dui-history-item-top",children:[(0,x.jsx)("span",{className:"dui-history-item-title",title:M.title,children:M.title||(t==="en"?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD")}),Mt&&(0,x.jsx)("span",{className:"dui-history-item-time dui-num",children:Mt})]}),(M.preview||M.scopeLabel)&&(0,x.jsxs)("div",{className:"dui-history-item-sub",children:[M.scopeLabel&&(0,x.jsx)("span",{className:"dui-history-item-scope",children:M.scopeLabel}),M.preview&&(0,x.jsx)("span",{className:"dui-history-item-preview",children:M.preview})]})]}),h&&(0,x.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs dui-history-delete","aria-label":`${t==="en"?"Delete":"\u5220\u9664"} ${M.title}`,title:t==="en"?"Delete conversation":"\u5220\u9664\u6B64\u5BF9\u8BDD",onClick:sb=>{sb.stopPropagation(),h(M.id)},children:(0,x.jsx)(vv,{size:12})})]},M.id)})})]})]}),d&&(0,x.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-sm","aria-label":t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",title:t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",onClick:d,children:(0,x.jsx)(yd,{size:14})})]})]}),(0,x.jsxs)("div",{className:"dui-stream-stage",children:[(0,x.jsx)("div",{ref:dn,className:"dui-stream-scroll",onScroll:ib,children:(0,x.jsxs)("div",{className:"dui-stream",children:[z&&(0,x.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:z}),U&&(0,x.jsx)("p",{className:"dui-notice","data-kind":U.kind,role:U.kind==="error"?"alert":"status",children:U.text}),P==="build"?(0,x.jsxs)(x.Fragment,{children:[C&&(0,x.jsx)("div",{className:"dui-user-row",children:(0,x.jsx)("div",{className:"dui-user-bubble",children:C})}),(0,x.jsxs)("div",{className:"dui-ai-block",children:[gs?(0,x.jsx)("div",{className:"dui-latest-text",role:"region","aria-label":t==="en"?"Latest reply":"\u6700\u65B0\u56DE\u590D",children:(0,x.jsx)(ls,{text:gs,locale:t,renderMath:g,renderVisualBlock:p,onCitationClick:v})}):E?(0,x.jsx)("p",{className:"dui-ai-prose",children:E}):null,j,_||(0,x.jsxs)(x.Fragment,{children:[Z||(A!=null?(0,x.jsx)(Ad,{timeline:A,running:ie,locale:t,suppressEmptyWorkingPill:ps||!!gs}):null),ps&&Vd(),K&&B&&(0,x.jsx)("div",{className:"dui-tray",children:(0,x.jsxs)("div",{className:"dui-tray-inner dui-completion-inner",children:[(0,x.jsxs)("div",{className:"dui-completion-left",children:[(0,x.jsx)("span",{className:"dui-completion-icon","aria-hidden":"true",children:(0,x.jsx)(ii,{size:15})}),(0,x.jsxs)("div",{className:"dui-completion-copy",children:[(0,x.jsx)("h2",{className:"dui-completion-title",children:$||b||(t==="en"?"Ready to launch":"\u6784\u5EFA\u5B8C\u6210")}),(0,x.jsx)("p",{className:"dui-completion-desc",children:I||(t==="en"?"Your app is built and ready to open.":"\u5E94\u7528\u5DF2\u5B8C\u6210\u6784\u5EFA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002")})]})]}),(0,x.jsxs)("div",{className:"dui-completion-actions",children:[(0,x.jsxs)("button",{type:"button",className:"dui-btn dui-btn-primary",disabled:D,onClick:B,children:[(0,x.jsx)(bv,{size:11}),(0,x.jsx)("span",{children:D?t==="en"?"Opening\u2026":"\u6B63\u5728\u6253\u5F00\u2026":t==="en"?"Open app":"\u7ACB\u5373\u6253\u5F00"})]}),G&&(0,x.jsx)("button",{type:"button",className:"dui-btn dui-btn-subtle",onClick:G,children:t==="en"?"Details":"\u67E5\u770B\u8BE6\u60C5"})]})]})})]})]})]}):(0,x.jsx)(x.Fragment,{children:(!f||f.length===0)&&!ie?R||(0,x.jsxs)("div",{className:"dui-chat-empty",children:[(0,x.jsx)("span",{className:"dui-chat-empty-badge","aria-hidden":"true",children:(0,x.jsx)(kv,{size:16})}),(0,x.jsx)("p",{className:"dui-chat-empty-title",children:w||(t==="en"?"Ask anything":"\u5F00\u59CB\u5BF9\u8BDD")}),k&&(0,x.jsx)("p",{className:"dui-chat-empty-desc",children:k}),m&&m.length>0&&Ze&&(0,x.jsx)("div",{className:"dui-quick-prompts",children:m.map(M=>(0,x.jsx)("button",{type:"button",className:"dui-quick-prompt-btn",onClick:()=>void Ze(M.prompt),children:M.label},M.id))})]}):(0,x.jsxs)("div",{className:"dui-chat-messages",children:[(f??[]).map(M=>M.role==="user"?(0,x.jsx)("div",{className:"dui-user-row",children:(0,x.jsx)("div",{className:"dui-user-bubble",children:M.text})},M.id):M.role==="system"?(0,x.jsx)("div",{className:"dui-system-note",role:"note",children:M.text},M.id):(0,x.jsxs)("div",{className:"dui-ai-turn",children:[M.tools&&M.tools.length>0&&(0,x.jsx)("div",{className:"dui-tool-list",children:M.tools.map(Ce=>(0,x.jsx)(cx,{trace:Ce,locale:t},Ce.id))}),M.timeline!==void 0&&M.timeline!==null&&(0,x.jsx)(Ad,{timeline:M.timeline,running:!!M.streaming,locale:t,collapsible:!0,defaultCollapsed:!M.streaming,suppressEmptyWorkingPill:!0}),M.text.trim().length>0&&(0,x.jsx)(ls,{text:M.text,locale:t,renderMath:g,renderVisualBlock:p,onCitationClick:v}),M.visuals&&M.visuals.length>0&&(0,x.jsx)("div",{className:"dui-turn-visuals",children:M.visuals.map((Ce,Mt)=>p?(0,x.jsx)("div",{className:"dui-md-visual",children:p(Ce,Mt)},Mt):(0,x.jsx)(ls,{text:`\`\`\`${Ce.kind==="dsh-ui"?"dsh-ui":`visual-${Ce.kind}`}
${Ce.content}
\`\`\``,locale:t},Mt))}),M.error&&(0,x.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:M.error}),M.streaming&&(0,x.jsxs)("div",{className:"dui-inline-working",role:"status","aria-live":"polite",children:[(0,x.jsx)(sn,{size:12}),(0,x.jsx)("span",{children:t==="en"?"Generating\u2026":"\u6B63\u5728\u751F\u6210\u2026"})]})]},M.id)),j,_,ps&&Vd()]})})]})}),yn&&(0,x.jsxs)("button",{type:"button",className:"dui-scroll-bottom-btn","aria-label":t==="en"?"Scroll to bottom":"\u56DE\u5230\u5E95\u90E8",onClick:()=>ds(!0),children:[(0,x.jsx)(fv,{size:12}),(0,x.jsx)("span",{children:t==="en"?"Latest":"\u56DE\u5230\u5E95\u90E8"})]})]}),Ye&&(0,x.jsx)("div",{className:"dui-composer-dock",children:(0,x.jsxs)("form",{className:"dui-composer-card","data-composer-card":"",onSubmit:Hd,children:[ae&&ae.length>0&&(0,x.jsx)("div",{className:"dui-context-bar",role:"list","aria-label":t==="en"?"Attached context":"\u4E0A\u4E0B\u6587\u5F15\u7528",children:ae.map(M=>(0,x.jsxs)("span",{className:"dui-context-chip","data-kind":M.kind||"text",role:"listitem",title:M.preview||M.label,children:[M.imageUrl?(0,x.jsx)("img",{className:"dui-context-chip-thumb",src:M.imageUrl,alt:""}):M.kind==="image"||M.kind==="region"?(0,x.jsx)(Sv,{size:12,className:"dui-context-chip-icon"}):(0,x.jsx)(wv,{size:12,className:"dui-context-chip-icon"}),(0,x.jsx)("span",{className:"dui-context-chip-label",children:M.label}),M.meta&&(0,x.jsx)("span",{className:"dui-context-chip-meta dui-num",children:M.meta}),ce&&(0,x.jsx)("button",{type:"button",className:"dui-context-chip-remove","aria-label":`${t==="en"?"Remove":"\u79FB\u9664"} ${M.label}`,onClick:()=>ce(M.id),children:(0,x.jsx)(is,{size:10})})]},M.id))}),(0,x.jsx)("div",{className:"dui-composer-scroll",children:(0,x.jsx)("textarea",{ref:za,rows:1,className:"dui-composer-textarea",value:fe,disabled:le,placeholder:Ft||(P==="build"?t==="en"?"Add follow-up instructions\u2026":"\u8865\u5145\u8981\u6C42\u6216\u8C03\u6574\u65B9\u5411\u2026":t==="en"?"Ask a question\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),onChange:M=>Ld(M.target.value),onKeyDown:M=>{M.nativeEvent.isComposing||M.key==="Enter"&&!M.shiftKey&&(M.preventDefault(),ll&&Hd())}})}),(0,x.jsxs)("div",{className:"dui-composer-row",children:[(0,x.jsx)("div",{className:"dui-composer-tools",children:y}),(0,x.jsxs)("div",{className:"dui-composer-trailing",children:[O,H&&(0,x.jsx)(Mv,{compact:!0,locale:t,disabled:le,...ee,onTranscript:ob}),ie&&ll&&L&&(0,x.jsx)("button",{type:"button",className:"dui-composer-stop-secondary",disabled:re,"aria-label":t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:L,children:re?(0,x.jsx)(sn,{size:12}):(0,x.jsx)(sr,{size:11})}),ie&&!ll&&L?(0,x.jsx)("button",{type:"button",className:"dui-composer-send dui-composer-send-stop",disabled:re,"aria-label":t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:L,children:re?(0,x.jsx)(sn,{size:14}):(0,x.jsx)(sr,{size:12})}):(0,x.jsx)("button",{type:"submit",className:"dui-composer-send",disabled:!ll,"aria-busy":le||void 0,"aria-label":t==="en"?"Send":"\u53D1\u9001",title:t==="en"?"Send (Enter)":"\u53D1\u9001 (Enter)",children:le?(0,x.jsx)(sn,{size:14}):(0,x.jsx)(pv,{size:16})})]})]})]})})]})}var Ov={panel:"APP \u4E2D\u5FC3",title:"APP \u4E2D\u5FC3",modeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",modeOrdinary:"\u666E\u901A\u7528\u6237",modeProfessional:"\u4E13\u4E1A\u7528\u6237",modeOrdinaryHint:"\u4E0D\u60F3\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeProfessionalHint:"\u6211\u9700\u8981\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeSwitchedOrdinary:"\u5DF2\u5207\u6362\u4E3A\u666E\u901A\u7528\u6237\u6A21\u5F0F\u3002",modeSwitchedProfessional:"\u5DF2\u5207\u6362\u4E3A\u4E13\u4E1A\u7528\u6237\u6A21\u5F0F\u3002",modeSaveError:"\u65E0\u6CD5\u4FDD\u5B58\u6A21\u5F0F\u3002\u672C\u6B21\u9009\u62E9\u53EA\u5728\u5F53\u524D\u7A97\u53E3\u6709\u6548\u3002",onboardingTitle:"\u6B22\u8FCE\u4F7F\u7528 APP \u4E2D\u5FC3",onboardingSubtitle:"\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\uFF0C\u4E4B\u540E\u968F\u65F6\u53EF\u5728\u8BBE\u7F6E\u4E2D\u5FC3\u8C03\u6574\u3002",onboardingUpdateBadge:"\u65B0\u7248\u5F15\u5BFC",onboardingStep1Label:"\u534F\u4F5C\u6A21\u5F0F",onboardingStep2Label:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",onboardingStepProgress:"\u7B2C {step} / {total} \u6B65",onboardingStep1Title:"\u9009\u62E9\u521B\u5EFA\u534F\u4F5C\u65B9\u5F0F",onboardingStep1Subtitle:"\u51B3\u5B9A\u65B0\u5EFA\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u5BF9\u9F50\u6280\u672F\u7EC6\u8282\u3002",onboardingStep2Title:"\u914D\u7F6E\u589E\u5F3A\u63D2\u4EF6\u7684\u4F5C\u7528\u8303\u56F4",onboardingStep2Subtitle:"APP \u4E2D\u5FC3\u5185\u7F6E\u4E86 Better PTC \u4E0E Better Ask \u4E24\u9879\u53EF\u914D\u7F6E\u8303\u56F4\u7684\u589E\u5F3A\u63D2\u4EF6\uFF0C\u5E76\u968F\u5305\u96C6\u6210\u5B98\u65B9 GenUI \u53EF\u89C6\u5316\u6E32\u67D3\u7EC4\u4EF6\u3002\u4FEE\u6539\u540E\u5373\u65F6\u751F\u6548\uFF0C\u65E0\u9700\u91CD\u542F\u3002",onboardingOrdinaryDescription:"\u4E0D\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF0C\u81EA\u52A8\u9009\u597D\u6846\u67B6\u4E0E\u4F9D\u8D56\uFF0C\u7528\u754C\u9762\u8349\u56FE\u786E\u8BA4\u540E\u76F4\u63A5\u6253\u5305\u3002",onboardingProfessionalDescription:"\u5148\u8BF4\u660E\u67B6\u6784\u3001\u6280\u672F\u6808\u9009\u62E9\u3001\u80FD\u529B\u6743\u9650\u4E0E\u53D6\u820D\uFF0C\u786E\u8BA4\u540E\u518D\u52A8\u624B\u6784\u5EFA\u3002",onboardingNext:"\u4E0B\u4E00\u6B65",onboardingPrev:"\u4E0A\u4E00\u6B65",onboardingFinish:"\u5B8C\u6210\u5E76\u5F00\u59CB",onboardingSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",onboardingCancelReturn:"\u8FD4\u56DE\u8BBE\u7F6E",onboardingSaveError:"\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",scopeAppCenterOnly:"\u4EC5 App Center \u4F1A\u8BDD",scopeAllSessions:"\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",pluginScopePtcTitle:"Better PTC\uFF08\u7B49\u5F85\u671F\u95F4\u6682\u505C\u8BA1\u65F6\uFF09",pluginScopePtcDesc:"\u5728\u7B49\u5F85\u4F60\u56DE\u7B54\u95EE\u9898\u6216\u5BA1\u67E5\u65B9\u6848\u671F\u95F4\u81EA\u52A8\u6682\u505C PTC 60 \u79D2\u5012\u8BA1\u65F6\uFF0C\u907F\u514D\u957F\u4EFB\u52A1\u88AB\u610F\u5916\u8D85\u65F6\u4E2D\u65AD\u3002",pluginScopePtcStandardLabel:"\u666E\u901A PTC",pluginScopePtcStandardStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcStandardStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 60s \u8017\u5C3D",pluginScopePtcStandardResult:"\u8D85\u65F6\u4E2D\u65AD",pluginScopePtcBetterLabel:"Better PTC",pluginScopePtcBetterStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcBetterStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6",pluginScopePtcBetterResult:"\u6062\u590D\u5E76\u5B8C\u6210",pluginScopeAskTitle:"Better Ask\uFF08\u53EF\u89C6\u5316\u8349\u56FE\u63D0\u95EE\uFF09",pluginScopeAskDesc:"\u652F\u6301\u4EA4\u4E92\u5F0F\u754C\u9762\u8349\u56FE\u9884\u89C8\u3001\u5E76\u6392\u65B9\u6848\u5BF9\u6BD4\u4E0E\u66F4\u6E05\u6670\u7684\u63D0\u95EE\u5361\u7247\uFF0C\u70B9\u51FB\u4E0B\u65B9\u6807\u7B7E\u53EF\u76F4\u63A5\u4F53\u9A8C\u3002",pluginScopeAskPreviewBadge:"\u53EF\u4EA4\u4E92\u793A\u4F8B",pluginScopeAskPreviewTimer:"\u8BA1\u65F6\u5DF2\u6682\u505C",pluginScopeAskPreviewQ:"\u4F60\u66F4\u504F\u597D\u54EA\u79CD\u5DE5\u4F5C\u533A\u5E03\u5C40\uFF1F",pluginScopeAskTabA:"\u65B9\u6848 A \xB7 \u7D27\u51D1\u5206\u680F",pluginScopeAskTabB:"\u65B9\u6848 B \xB7 \u5361\u7247\u7F51\u683C",pluginScopeAskPreviewNoteA:"\u5DE6\u4FA7\u5927\u7EB2\u6811 + \u53F3\u4FA7\u4E13\u6CE8\u7F16\u8F91\u533A",pluginScopeAskPreviewNoteB:"\u53CC\u680F\u6982\u89C8\u5361\u7247 + \u5FEB\u901F\u7B5B\u9009\u9876\u680F",pluginScopeGenuiTitle:"GenUI\uFF08@changfenhuang/dsh-genui\uFF09",pluginScopeGenuiDesc:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E\u5B98\u65B9 GenUI \u6E32\u67D3\u80FD\u529B\uFF0C\u5728\u6240\u6709 DSH \u5BF9\u8BDD\u4E0E\u5185\u7F6E\u5E94\u7528\u4E2D\u652F\u6301\u4EA4\u4E92\u5F0F\u56FE\u8868\u3001Mermaid \u6D41\u7A0B\u56FE\u3001ECharts \u4E0E 3D \u89C6\u56FE\uFF1B\u53EF\u5728 DSH \u539F\u751F\u8BBE\u7F6E\u4E2D\u7BA1\u7406\u3002",pluginScopeGenuiBadge:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E",pluginScopeGenuiTagCharts:"ECharts \u56FE\u8868",pluginScopeGenuiTagMermaid:"Mermaid \u6D41\u7A0B\u56FE",pluginScopeGenuiTag3d:"3D / \u4EA4\u4E92\u89C6\u56FE",pluginScopeSaved:"\u5DF2\u66F4\u65B0\u63D2\u4EF6\u80FD\u529B\u8303\u56F4\uFF0C\u7ACB\u5373\u751F\u6548\u3002",pluginScopeSaveError:"\u66F4\u65B0\u63D2\u4EF6\u8303\u56F4\u5931\u8D25\uFF1A{error}",continue:"\u7EE7\u7EED",searchPlaceholder:"\u641C\u7D22\u5E94\u7528\u2026",searchEmptyTitle:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5E94\u7528",searchEmptyClear:"\u6E05\u7A7A\u641C\u7D22",installApp:"\u5B89\u88C5",installExternalApp:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",newAppShort:"\u65B0\u5EFA",newApp:"\u65B0\u5EFA\u5E94\u7528",settingsTitle:"\u8BBE\u7F6E\u4E2D\u5FC3",back:"\u8FD4\u56DE",backToList:"APP \u4E2D\u5FC3",refresh:"\u5237\u65B0",loadingApps:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026",myAppsSectionHeading:"\u6211\u7684\u5E94\u7528",displayModeLabel:"\u5C55\u793A\u5F62\u6001",displayMode_sidebar:"\u4EC5\u4FA7\u8FB9\u680F",displayMode_app:"\u4EC5\u72EC\u7ACB APP",displayMode_both:"\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",displayModeShort_sidebar:"\u4FA7\u8FB9\u680F",displayModeShort_app:"\u72EC\u7ACB APP",displayModeShort_both:"\u4FA7\u8FB9\u680F \xB7 APP",displayModeDesc_sidebar:"\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u4E2D\u5373\u5F00\u5373\u7528\uFF0C\u4E0D\u989D\u5916\u5360\u7528\u5E94\u7528\u7A0B\u5E8F\u76EE\u5F55",displayModeDesc_app:"\u6253\u5305\u5B89\u88C5\u5230 ~/Applications\uFF0C\u652F\u6301 Dock\u3001\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",displayModeDesc_both:"\u540C\u65F6\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u5E76\u5B89\u88C5\u72EC\u7ACB macOS \u5E94\u7528\u5305",displayModeNoMainViewHint:"\u6B64\u5E94\u7528\u4E3A\u83DC\u5355\u680F/\u60AC\u6D6E\u7A97\u4E13\u7528\u5F62\u6001\uFF0C\u4EC5\u652F\u6301\u4F5C\u4E3A\u72EC\u7ACB APP \u8FD0\u884C\u3002",openInSidebar:"\u4FA7\u8FB9\u680F\u6253\u5F00",openStandaloneApp:"\u72EC\u7ACB APP \u6253\u5F00",openStandaloneShort:"\u72EC\u7ACB\u6253\u5F00",switchToBothAndOpen:"\u4EE5\u72EC\u7ACB APP \u6253\u5F00",switchingToApp:"\u6B63\u5728\u6253\u5305\u72EC\u7ACB APP\u2026",embeddedReload:"\u5237\u65B0\u9875\u9762",embeddedQuickEdit:"\u5FEB\u6377\u4FEE\u6539",embeddedQuickEditDrawerTitle:"\u5FEB\u6377\u4FEE\u6539\u8FDB\u5C55",embeddedQuickEditResizeHandle:"\u62D6\u62FD\u8C03\u6574\u5FEB\u6377\u4FEE\u6539\u62BD\u5C49\u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09",embeddedQuickEditPopout:"\u5728\u6784\u5EFA\u89C6\u56FE\u6253\u5F00",embeddedQuickEditDoneReloaded:"\u4FEE\u6539\u5DF2\u5B8C\u6210\uFF0C\u9875\u9762\u5DF2\u81EA\u52A8\u5237\u65B0\u3002",embeddedFloatingOpen:"\u547C\u51FA\u60AC\u6D6E\u7A97",embeddedFloatingOpened:"\u5DF2\u547C\u51FA\u60AC\u6D6E\u7A97\u3002",embeddedFloatingError:"\u65E0\u6CD5\u547C\u51FA\u60AC\u6D6E\u7A97\uFF1A{error}",embeddedSettings:"\u5E94\u7528\u8BBE\u7F6E",embeddedUnavailableTitle:"\u5E94\u7528\u89C6\u56FE\u6682\u4E0D\u53EF\u7528",embeddedUnavailableDesc:"\u672C\u5730\u5E95\u5EA7\u6865\u63A5\u5C1A\u672A\u5C31\u7EEA\u6216\u8BE5\u5E94\u7528\u7F3A\u5C11\u4E3B\u9875\u9762\u5165\u53E3\u3002",embeddedOpenTroubleshoot:"\u524D\u5F80\u81EA\u52A8\u6392\u969C",builtinSectionHeading:"\u5185\u7F6E\u63A8\u8350\u5E94\u7528",builtinSectionSubtitle:"\u5F00\u7BB1\u5373\u7528\uFF0C\u4E00\u952E\u56FA\u5B9A\u5230 DSH \u5DE6\u4FA7\u680F\u6216\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",builtinInstalledBadge:"\u5DF2\u5B89\u88C5",builtinUpdateBadge:"\u6709\u65B0\u7248\u672C",builtinInstallNow:"\u4E00\u952E\u5B89\u88C5",builtinInstalling:"\u5B89\u88C5\u4E2D\u2026",builtinUpdateNow:"\u66F4\u65B0\u81F3 v{version}",builtinUpdating:"\u66F4\u65B0\u4E2D\u2026",builtinInstallSuccess:"\u5DF2\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u300C{name}\u300D\u3002",builtinUpdateSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3\u6700\u65B0\u7248\u672C\u3002",builtinInstallError:"\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u5931\u8D25\uFF1A{error}",builtinPreviewKnowledgeBadge:"\u6587\u6863 \xB7 \u77E5\u8BC6\u5E93",builtinPreviewKnowledgeExport:"DOCX / PPTX",builtinPreviewPaperBadge:"PDF \xB7 arXiv",builtinPreviewPaperAsk:"AI \u7CBE\u8BFB",installModalTitle:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",installTabGithub:"GitHub",installTabNpm:"npm",installTabArchive:"\u538B\u7F29\u5305",installTabLocal:"\u672C\u5730\u8DEF\u5F84",installGithubPlaceholder:"owner/repo \u6216 https://github.com/owner/repo",installGithubRefLabel:"\u5206\u652F / \u6807\u7B7E\uFF08\u53EF\u9009\uFF09",installGithubRefPlaceholder:"\u5982 main \u6216 v1.0.0",installGithubSubpathLabel:"\u5B50\u76EE\u5F55\uFF08\u53EF\u9009\uFF09",installGithubSubpathPlaceholder:"\u5982 apps/my-tool",installNpmPlaceholder:"\u5305\u540D\u6216\u5305\u540D@\u7248\u672C\uFF0C\u5982 @org/dsh-tool@latest",installArchivePlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u672C\u5730 .zip / .tar.gz / .tgz \u6587\u4EF6\u8DEF\u5F84",installLocalPlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u5305\u542B app.json \u7684\u672C\u5730\u6587\u4EF6\u5939\u8DEF\u5F84",installBrowseFile:"\u9009\u62E9\u6587\u4EF6\u2026",installBrowseFolder:"\u9009\u62E9\u6587\u4EF6\u5939\u2026",installInspectAction:"\u89E3\u6790\u5E76\u9884\u89C8",installInspecting:"\u6B63\u5728\u89E3\u6790\u6765\u6E90\u2026",installInspectError:"\u89E3\u6790\u6765\u6E90\u5931\u8D25\uFF1A{error}",installLocationRequired:"\u8BF7\u5148\u8F93\u5165\u6216\u9009\u62E9\u5B89\u88C5\u6765\u6E90\u8DEF\u5F84\u3002",installCandidatesTitle:"\u68C0\u6D4B\u5230\u591A\u4E2A\u5E94\u7528\uFF0C\u8BF7\u9009\u62E9\u8981\u5B89\u88C5\u7684\u4E00\u9879",installCustomNameLabel:"\u81EA\u5B9A\u4E49\u5E94\u7528\u540D\u79F0\uFF08\u53EF\u9009\uFF09",installCustomNamePlaceholder:"\u7559\u7A7A\u5219\u4F7F\u7528\u9ED8\u8BA4\u540D\u79F0",installOverwriteLabel:"\u5DF2\u5B58\u5728\u540C ID \u5E94\u7528\uFF0C\u8986\u76D6\u66F4\u65B0\u5B89\u88C5",installConfirmAction:"\u786E\u8BA4\u5B89\u88C5",installConfirming:"\u6B63\u5728\u5B89\u88C5\u2026",installConfirmError:"\u5B89\u88C5\u5931\u8D25\uFF1A{error}",installSuccessTitle:"\u5DF2\u5B89\u88C5\u300C{name}\u300D",installSuccessDesc:"\u5E94\u7528\u5DF2\u5C31\u7EEA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002",installOpenNow:"\u7ACB\u5373\u6253\u5F00",installBackToSource:"\u66F4\u6362\u6765\u6E90",installSourceKind_github:"GitHub",installSourceKind_npm:"npm",installSourceKind_archive:"\u538B\u7F29\u5305",installSourceKind_local:"\u672C\u5730\u76EE\u5F55",installSourceKind_builtin:"\u5185\u7F6E\u5E94\u7528",installSourceKind_created:"\u672C\u5730\u521B\u5EFA",editAppAction:"\u7F16\u8F91",editModalTitle:"\u7F16\u8F91\u5E94\u7528\u4FE1\u606F",editNameLabel:"\u5E94\u7528\u540D\u79F0",editNamePlaceholder:"\u8F93\u5165\u5E94\u7528\u663E\u793A\u540D\u79F0",editDescLabel:"\u5E94\u7528\u7B80\u4ECB",editDescPlaceholder:"\u7B80\u77ED\u63CF\u8FF0\u8FD9\u4E2A\u5E94\u7528\u7684\u7528\u9014\u2026",editIconLabel:"\u5E94\u7528\u56FE\u6807",editIconTabTemplate:"\u5185\u7F6E\u56FE\u6807\u6A21\u677F",editIconTabUpload:"\u4E0A\u4F20\u672C\u5730\u56FE\u7247",editIconUploadAction:"\u9009\u62E9 SVG / PNG \u56FE\u7247",editIconUploadHint:"\u652F\u6301 SVG\u3001PNG\u3001WebP\uFF08\u6700\u5927 2 MB\uFF09\uFF0C\u5EFA\u8BAE\u65B9\u5F62\u56FE\u6807",editIconTooLarge:"\u56FE\u6807\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 2 MB\u3002",editIconInvalidType:"\u4EC5\u652F\u6301 SVG\u3001PNG\u3001JPEG \u6216 WebP \u683C\u5F0F\u56FE\u7247\u3002",editIconReset:"\u6062\u590D\u539F\u56FE\u6807",editSaveAction:"\u4FDD\u5B58\u66F4\u6539",editSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",editSaveSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u5E94\u7528\u4FE1\u606F\u3002",editSaveError:"\u4FDD\u5B58\u5E94\u7528\u4FE1\u606F\u5931\u8D25\uFF1A{error}",editNameRequired:"\u5E94\u7528\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A\u3002",checkUpdateAction:"\u68C0\u67E5\u66F4\u65B0",checkingUpdate:"\u68C0\u67E5\u4E2D\u2026",updateNowAction:"\u7ACB\u5373\u66F4\u65B0",updatingApp:"\u6B63\u5728\u66F4\u65B0\u2026",updateAvailableNotice:"\u53D1\u73B0\u65B0\u7248\u672C v{latest}\uFF08\u5F53\u524D v{current}\uFF09",updateUpToDateNotice:"\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08v{current}\uFF09\u3002",updateSuccessNotice:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3 v{version}\u3002",updateErrorNotice:"\u66F4\u65B0\u5931\u8D25\uFF1A{error}",emptyStudioHeading:"\u60F3\u7ED9\u4F60\u7684 Mac \u505A\u4E2A\u4EC0\u4E48\u5C0F\u5E94\u7528\uFF1F",emptyStudioSubtitle:"\u8BF4\u51FA\u4F60\u7684\u60F3\u6CD5\uFF0C\u5148\u770B\u754C\u9762\u8349\u56FE\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",emptyStudioPlaceholder:"\u4F8B\u5982\uFF1A\u6309 \u2325 Space \u5524\u51FA\u4E00\u4E2A\u684C\u9762\u5C0F\u6D6E\u7A97\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5E2E\u6211\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\u5E76\u8BFB\u51FA\u6765\u2026",emptyStudioSubmit:"\u5F00\u59CB\u8BBE\u8BA1",emptyStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",starterSectionHeading:"\u6216\u8005\u76F4\u63A5\u4ECE\u4E00\u4E2A\u5E38\u89C1\u5F62\u6001\u5F00\u59CB",starterUseAction:"\u7528\u6B64\u7075\u611F \u2192",starterVoiceName:"\u968F\u8EAB\u542C\u8BB0",starterVoiceForm:"\u60AC\u6D6E\u7A97 \xB7 \u2325Space",starterVoiceDesc:"\u6309\u4F4F\u5FEB\u6377\u952E\u968F\u65F6\u53E3\u8FF0\u63D0\u95EE\uFF0C\u81EA\u52A8\u8BFB\u51FA\u56DE\u7B54\u5E76\u6574\u7406\u8981\u70B9",starterVoicePrompt:"\u505A\u4E00\u4E2A\u6309 \u2325 Space \u5524\u51FA\u7684\u684C\u9762\u60AC\u6D6E\u7A97\u5E94\u7528\u300C\u968F\u8EAB\u542C\u8BB0\u300D\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5411 DSH \u63D0\u95EE\u6216\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\uFF0C\u5E76\u81EA\u52A8\u7528\u8BED\u97F3\u8BFB\u51FA\u56DE\u7B54\u4E0E\u6574\u7406\u8981\u70B9",starterVoicePreviewHint:"\u5E2E\u6211\u603B\u7ED3\u521A\u624D\u526A\u8D34\u677F\u2026",starterMorningName:"\u6668\u95F4\u64AD\u62A5",starterMorningForm:"\u83DC\u5355\u680F \xB7 \u6BCF\u65E5 09:00",starterMorningDesc:"\u6BCF\u5929 09:00 \u81EA\u52A8\u6C47\u603B\u65E5\u5386\u4E0E\u5F85\u529E\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5373\u53EF\u8FFD\u95EE",starterMorningPrompt:"\u505A\u4E00\u4E2A\u5E38\u9A7B\u83DC\u5355\u680F\u7684\u5E94\u7528\u300C\u6668\u95F4\u64AD\u62A5\u300D\uFF0C\u6BCF\u5929 09:00 \u5B9A\u65F6\u6C47\u603B\u4ECA\u65E5\u91CD\u70B9\u4E0E\u5F85\u529E\uFF0C\u652F\u6301\u4E00\u952E\u8BED\u97F3\u64AD\u62A5\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5F39\u7A97\u53EF\u76F4\u63A5\u7EE7\u7EED\u8FFD\u95EE",starterMorningPreviewTitle:"\u4ECA\u65E5 3 \u9879\u91CD\u70B9",starterMorningPreviewPlay:"\u25B6 \u64AD\u62A5",starterTidyName:"\u684C\u9762\u7406\u8D27\u5458",starterTidyForm:"\u72EC\u7ACB\u7A97\u53E3",starterTidyDesc:"\u4E00\u952E\u8BC6\u522B\u4E0B\u8F7D\u4E0E\u622A\u56FE\u76EE\u5F55\uFF0C\u81EA\u52A8\u91CD\u547D\u540D\u5F52\u6863\u5E76\u53D1\u7CFB\u7EDF\u901A\u77E5",starterTidyPrompt:"\u505A\u4E00\u4E2A\u72EC\u7ACB\u7A97\u53E3\u5E94\u7528\u300C\u684C\u9762\u7406\u8D27\u5458\u300D\uFF0C\u4E00\u952E\u626B\u63CF\u4E0B\u8F7D\u548C\u622A\u56FE\u6587\u4EF6\u5939\uFF0C\u81EA\u52A8\u5206\u7C7B\u91CD\u547D\u540D\u5E76\u5F52\u6863\u6574\u7406\uFF0C\u5B8C\u6210\u540E\u53D1\u9001 macOS \u7CFB\u7EDF\u901A\u77E5",starterTidyPreviewStatus:"\u5DF2\u5F52\u6863 14 \u9879",starterPomoName:"\u9759\u9ED8\u756A\u8304",starterPomoForm:"\u83DC\u5355\u680F\u8BA1\u65F6\u5668",starterPomoDesc:"\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u8BA1\u65F6\u5668\uFF0C\u652F\u6301\u5FEB\u6377\u952E\u5F00\u5173\u4E0E\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPrompt:"\u505A\u4E00\u4E2A\u4E0D\u9700\u8981\u8054\u7F51\u6216 AI \u7684\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u756A\u8304\u949F\u300C\u9759\u9ED8\u756A\u8304\u300D\uFF0C\u652F\u6301\u5168\u5C40\u5FEB\u6377\u952E\u5F00\u59CB/\u6682\u505C\u300125 \u5206\u949F\u4E13\u6CE8\u5012\u8BA1\u65F6\u4E0E\u6BCF\u65E5\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPreviewCaption:"\u4E13\u6CE8\u4E2D \xB7 \u65E0\u9700 AI",activeBuildRunning:"\u6B63\u5728\u6784\u5EFA\u4E2D",activeBuildPhaseThinking:"\u6B63\u5728\u6784\u601D\u65B9\u6848",activeBuildPhaseTool:"\u6B63\u5728\u7F16\u5199\u4E0E\u9A8C\u8BC1",activeBuildPhaseSubagent:"\u540E\u53F0\u5E76\u884C\u6784\u5EFA\u4E2D",activeBuildPhaseQuestion:"\u7B49\u5F85\u4F60\u7684\u786E\u8BA4",activeBuildPhaseApproval:"\u7B49\u5F85\u4F60\u7684\u5BA1\u6279",activeBuildReturn:"\u8FD4\u56DE\u6784\u5EFA\u89C6\u56FE \u2192",formFactor_window:"\u72EC\u7ACB\u7A97\u53E3",formFactor_floating:"\u60AC\u6D6E\u7A97",formFactor_tray:"\u83DC\u5355\u680F",openApp:"\u6253\u5F00",focusApp:"\u5207\u5230\u524D\u53F0",openingApp:"\u6B63\u5728\u6253\u5F00\u2026",quitApp:"\u9000\u51FA",quittingApp:"\u6B63\u5728\u9000\u51FA\u2026",quitSuccess:"\u5DF2\u9000\u51FA\u300C{name}\u300D\u3002",quitError:"\u9000\u51FA\u5E94\u7528\u5931\u8D25\uFF1A{error}",runningBadge:"\u8FD0\u884C\u4E2D",chatModify:"\u5BF9\u8BDD\u4FEE\u6539",continueChatModify:"\u7EE7\u7EED\u5BF9\u8BDD\u4FEE\u6539",packagedBadge:"\u5DF2\u5B89\u88C5",draftBadge:"\u8349\u7A3F",noDescription:"\u6682\u65E0\u5E94\u7528\u8BF4\u660E",launchSuccess:"\u5DF2\u6253\u5F00\u300C{name}\u300D\u3002",launchError:"\u6253\u5F00\u5E94\u7528\u5931\u8D25\uFF1A{error}",repackSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5230 {path}\u3002",repackError:"\u91CD\u65B0\u6253\u5305\u5931\u8D25\uFF1A{error}",deleteSuccess:"\u5DF2\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\u3002",deleteError:"\u5378\u8F7D\u5220\u9664\u5931\u8D25\uFF1A{error}",cap_agent:"\u667A\u80FD\u5BF9\u8BDD",cap_stt:"\u8BED\u97F3\u8F93\u5165",cap_tts:"\u8BED\u97F3\u6717\u8BFB",cap_cua:"\u684C\u9762\u64CD\u63A7",cap_schedule:"\u5B9A\u65F6\u8FD0\u884C",cap_mcp:"MCP",cap_skills:"Skills",cap_workspace:"\u5DE5\u4F5C\u533A",approvalBannerTitle:"\u684C\u9762\u64CD\u63A7\u786E\u8BA4",approvalPendingCount:"{count} \u9879\u5F85\u786E\u8BA4",approvalHighRisk:"\u9AD8\u98CE\u9669",approvalFromApp:"\u6765\u81EA {name}",approvalAllowOnce:"\u5141\u8BB8\u672C\u6B21",approvalAllowAlways:"\u59CB\u7EC8\u5141\u8BB8",approvalDeny:"\u62D2\u7EDD",approvalResolved:"\u5DF2\u63D0\u4EA4\u5BA1\u6279\u7ED3\u679C\u3002",approvalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",settingsSectionMode:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",settingsSectionAppModels:"\u5168\u5C40 APP \u6A21\u578B\u4E0E API",settingsSectionPlugins:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",settingsSectionHelper:"\u6743\u9650\u4E0E Helper \u72B6\u6001",settingsSectionHotkeys:"\u5168\u5C40\u5FEB\u6377\u952E",settingsSectionVoice:"\u8BED\u97F3\u4E0E\u6717\u8BFB",settingsSectionStorage:"\u6743\u9650\u4E0E\u672C\u5730\u76EE\u5F55",helperSectionDesc:"\u7531\u5355\u4E00\u5E38\u9A7B Helper App \u7EDF\u4E00\u6258\u7BA1\u7CFB\u7EDF\u9EA6\u514B\u98CE\u3001\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\uFF0C\u7528\u6237\u5E94\u7528\u91CD\u5EFA\u65F6\u65E0\u9700\u91CD\u590D\u6388\u6743\u3002",helperStatusTitle:"DSH App Center Helper",helperStatusRunning:"\u8FD0\u884C\u4E2D \xB7 PID {pid}",helperStatusInstalledStopped:"\u5DF2\u5B89\u88C5 \xB7 \u672A\u8FD0\u884C",helperStatusNotInstalled:"\u672A\u5B89\u88C5",helperMicLabel:"\u9EA6\u514B\u98CE\u6743\u9650",helperAccessibilityLabel:"\u8F85\u52A9\u529F\u80FD\u6743\u9650",helperPermAuthorized:"\u5DF2\u6388\u6743",helperPermDenied:"\u5DF2\u62D2\u7EDD",helperPermNotDetermined:"\u5F85\u9996\u6B21\u8BF7\u6C42",helperPermUnknown:"\u672A\u77E5",helperPermTrusted:"\u5DF2\u6388\u6743",helperPermUntrusted:"\u672A\u6388\u6743",helperInstallStartBtn:"\u5B89\u88C5 / \u542F\u52A8 Helper",helperRestartBtn:"\u91CD\u542F Helper",helperInstalling:"\u6B63\u5728\u542F\u52A8\u2026",helperInstallDone:"Helper \u72B6\u6001\u5DF2\u66F4\u65B0\u3002",helperInstallError:"\u542F\u52A8 Helper \u5931\u8D25\uFF1A{error}",helperRefreshBtn:"\u5237\u65B0\u72B6\u6001",helperStatsSummary:"\u5DF2\u6CE8\u518C {hotkeys} \u4E2A\u5FEB\u6377\u952E \xB7 {panels} \u4E2A\u60AC\u6D6E\u7A97",hotkeysSectionDesc:"\u6240\u6709\u5E94\u7528\u5171\u4EAB\u7EDF\u4E00\u5FEB\u6377\u952E\u6CE8\u518C\u8868\uFF0C\u51B2\u7A81\u81EA\u52A8\u63D0\u793A\uFF0C\u4FEE\u6539\u540E\u5373\u65F6\u540C\u6B65\u5230 Helper\u3002",hotkeysEmpty:"\u5F53\u524D\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAppEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAction_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysAction_focusApp:"\u805A\u7126\u5E94\u7528",hotkeysAction_custom:"\u81EA\u5B9A\u4E49\u52A8\u4F5C",hotkeysRecordPrompt:"\u6309\u4E0B\u7EC4\u5408\u952E\u2026",hotkeysRecordClickHint:"\u70B9\u51FB\u5F55\u5236\u5FEB\u6377\u952E\uFF08\u9700\u542B \u2318/\u2325/\u2303\uFF09",hotkeysRecordCancel:"Esc \u53D6\u6D88",hotkeysConflictBadge:"\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysAddForApp:"\u6DFB\u52A0\u5FEB\u6377\u952E",hotkeysRemove:"\u79FB\u9664\u5FEB\u6377\u952E",hotkeysSaved:"\u5DF2\u66F4\u65B0\u5FEB\u6377\u952E\u914D\u7F6E\u3002",hotkeysRemoved:"\u5DF2\u79FB\u9664\u5FEB\u6377\u952E\u3002",hotkeysError:"\u66F4\u65B0\u5FEB\u6377\u952E\u5931\u8D25\uFF1A{error}",hotkeysEnableAria:"\u542F\u7528\u6216\u7981\u7528\u5FEB\u6377\u952E",hotkeysDetailSection:"\u5168\u5C40\u5FEB\u6377\u952E",settingsAppModelsHint:"\u6240\u6709\u5185\u7F6E\u4E0E\u81EA\u5EFA\u5E94\u7528\u5171\u7528\u6B64\u6A21\u578B\u4E0E\u5E76\u53D1\u914D\u7F6E\uFF0C\u5E38\u89C4\u7FFB\u8BD1\u3001\u603B\u7ED3\u4E0E\u95EE\u7B54\u8D70\u65E0\u4F1A\u8BDD\u76F4\u8FDE\uFF0C\u4E0D\u6C61\u67D3\u4F1A\u8BDD\u5217\u8868",settingsLlmConcurrencyTitle:"\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyDesc:"\u6240\u6709 APP \u7684\u76F4\u8FDE LLM API \u8BF7\u6C42\u5171\u4EAB\u6B64\u5E76\u53D1\u4E0A\u9650\uFF081\u2013100\uFF0C\u9ED8\u8BA4 20\uFF09\uFF0C\u8D85\u51FA\u90E8\u5206\u81EA\u52A8\u6392\u961F",settingsLlmConcurrencyReset:"\u6062\u590D\u9ED8\u8BA4 (20)",settingsLlmConcurrencyQueueStatus:"\u5F53\u524D\u8FD0\u884C {active} \xB7 \u6392\u961F {queued}",settingsLlmConcurrencySaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570\u4E3A {value}\u3002",settingsLlmConcurrencySaveError:"\u66F4\u65B0\u5E76\u53D1\u4E0A\u9650\u5931\u8D25\uFF1A{error}",settingsLlmConcurrencyDecrease:"\u51CF\u5C11\u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyIncrease:"\u589E\u52A0\u6700\u5927\u5E76\u53D1\u6570",settingsPrimaryModelTitle:"\u4E3B\u6A21\u578B\uFF08\u6DF1\u5EA6\u95EE\u7B54\u4E0E\u62A5\u544A\u751F\u6210\uFF09",settingsPrimaryModelDesc:"\u7528\u4E8E\u6DF1\u5EA6\u95EE\u7B54\u3001\u8BBA\u6587\u5BFC\u8BFB\u3001Word/PPT \u62A5\u544A\u64B0\u5199\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 High",settingsAuxiliaryModelTitle:"\u8F85\u52A9\u6A21\u578B\uFF08\u7FFB\u8BD1\u3001\u6458\u8981\u4E0E\u5F52\u7C7B\uFF09",settingsAuxiliaryModelDesc:"\u7528\u4E8E\u9010\u9875\u7FFB\u8BD1\u3001\u7F51\u9875\u63D0\u70BC\u3001\u81EA\u52A8\u6807\u7B7E\u7B49\u8F7B\u91CF\u9AD8\u9891\u4EFB\u52A1\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 Low",settingsModelReset:"\u6062\u590D\u9ED8\u8BA4",settingsModelDefaultTag:"\u9ED8\u8BA4",settingsModelSaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u914D\u7F6E\u3002",settingsModelResetDone:"\u5DF2\u6062\u590D\u4E3A\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\u3002",settingsModelSaveError:"\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u5931\u8D25\uFF1A{error}",settingsReopenOnboardingTitle:"\u5F00\u59CB\u6307\u5F15\u4E0E\u529F\u80FD\u4ECB\u7ECD",settingsReopenOnboardingDesc:"\u91CD\u65B0\u6253\u5F00\u53EF\u89C6\u5316\u5F15\u5BFC\uFF0C\u67E5\u770B\u534F\u4F5C\u6A21\u5F0F\u4E0E\u589E\u5F3A\u63D2\u4EF6\u8BF4\u660E",settingsReopenOnboardingBtn:"\u91CD\u65B0\u6253\u5F00\u5F00\u59CB\u6307\u5F15",settingsSttTitle:"\u8BED\u97F3\u8F93\u5165\uFF08\u6309\u4F4F\u8BF4\u8BDD\uFF09",settingsTtsTitle:"\u8BED\u97F3\u6717\u8BFB\uFF08TTS\uFF09",settingsVoiceRemote:"\u5F53\u524D\u4F7F\u7528\u8FDC\u7AEF API \xB7 {provider}",settingsVoiceLocal:"\u5F53\u524D\u4F7F\u7528\u672C\u5730\u63D0\u4F9B\u5546 \xB7 {provider}",settingsVoiceUnavailable:"\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u670D\u52A1",settingsVoiceReady:"\u5DF2\u5C31\u7EEA",settingsVoiceNotReady:"\u672A\u5C31\u7EEA",settingsSyncVoice:"\u68C0\u6D4B\u5E76\u5207\u6362\u8FDC\u7AEF API",settingsSyncingVoice:"\u68C0\u6D4B\u4E2D\u2026",settingsSyncVoiceDone:"\u5DF2\u5237\u65B0\u8BED\u97F3\u4E0E\u6717\u8BFB\u670D\u52A1\u914D\u7F6E\u3002",settingsSyncVoiceError:"\u5237\u65B0\u8BED\u97F3\u914D\u7F6E\u5931\u8D25\uFF1A{error}",settingsCuaPolicyTitle:"\u684C\u9762\u64CD\u63A7 (CUA) \u9ED8\u8BA4\u7B56\u7565",settingsCuaPolicyDesc:"\u5F53\u72EC\u7ACB\u5E94\u7528\u8BF7\u6C42\u63A7\u5236\u5C4F\u5E55\u6216\u952E\u9F20\u65F6\u7684\u9ED8\u8BA4\u5904\u7406\u65B9\u5F0F",settingsCuaAsk:"\u6BCF\u6B21\u8BE2\u95EE",settingsCuaDeny:"\u59CB\u7EC8\u62D2\u7EDD",settingsCuaSaved:"\u5DF2\u66F4\u65B0\u684C\u9762\u64CD\u63A7\u9ED8\u8BA4\u7B56\u7565\u3002",settingsBridgeTitle:"\u7CFB\u7EDF\u5065\u5EB7\u4E0E\u81EA\u52A8\u6392\u969C",settingsBridgeReady:"\u8FD0\u884C\u6B63\u5E38",settingsBridgeOffline:"\u9700\u8981\u6392\u969C",settingsOpenTroubleshoot:"\u81EA\u52A8\u6392\u969C \u2192",settingsAppsDirTitle:"\u5E94\u7528\u6E90\u7801\u76EE\u5F55",settingsApplicationsDirTitle:"\u5E94\u7528\u5B89\u88C5\u76EE\u5F55",settingsOpenInFinder:"\u5728 Finder \u6253\u5F00",settingsOpenFinderError:"\u65E0\u6CD5\u5728 Finder \u6253\u5F00\uFF1A{error}",troubleshootTitle:"\u81EA\u52A8\u6392\u969C",troubleshootChecking:"\u6B63\u5728\u68C0\u6D4B\u7CFB\u7EDF\u4E0E\u5E95\u5EA7\u72B6\u6001\u2026",troubleshootRecheck:"\u91CD\u65B0\u68C0\u6D4B",troubleshootAutoFixAll:"\u4E00\u952E\u81EA\u52A8\u4FEE\u590D",troubleshootFixing:"\u6B63\u5728\u4FEE\u590D\u2026",troubleshootFixOne:"\u4FEE\u590D",troubleshootFixDone:"\u5DF2\u5B8C\u6210\u81EA\u52A8\u4FEE\u590D\u5E76\u91CD\u65B0\u68C0\u6D4B\u3002",troubleshootNothingToFix:"\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u9879\u5747\u5DF2\u6B63\u5E38\u3002",troubleshootError:"\u6392\u969C\u6267\u884C\u5931\u8D25\uFF1A{error}",troubleshootIncomingTitle:"\u6765\u81EA\u72EC\u7ACB\u5E94\u7528\u7684\u6392\u969C\u8BF7\u6C42",troubleshootOverallOk:"\u5E95\u5EA7\u4E0E\u5168\u90E8\u670D\u52A1\u8FD0\u884C\u6B63\u5E38",troubleshootOverallAttention:"\u68C0\u6D4B\u5230\u4EE5\u4E0B\u9879\u76EE\u9700\u8981\u5904\u7406",troubleshootShowDetails:"\u67E5\u770B\u6280\u672F\u8BE6\u60C5",troubleshootHideDetails:"\u6536\u8D77\u6280\u672F\u8BE6\u60C5",troubleshootStatusOk:"\u6B63\u5E38",troubleshootStatusWarn:"\u5F85\u4F18\u5316",troubleshootStatusError:"\u5F02\u5E38",troubleshootAllGoodHint:"\u73B0\u5728\u53EF\u4EE5\u76F4\u63A5\u56DE\u5230\u72EC\u7ACB\u5E94\u7528\u7EE7\u7EED\u4F7F\u7528\uFF0C\u5E95\u5EA7\u4F1A\u81EA\u52A8\u4FDD\u6301\u9759\u9ED8\u8FDE\u63A5\u3002",moreActions:"\u66F4\u591A",repackApp:"\u4EC5\u91CD\u65B0\u6253\u5305",repackingApp:"\u6253\u5305\u4E2D\u2026",repackAndRelaunch:"\u91CD\u88C5\u5E76\u91CD\u542F",repackingAndRelaunching:"\u6B63\u5728\u91CD\u88C5\u2026",repackRelaunchSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5E76\u91CD\u542F\u300C{name}\u300D\u3002",revealSourceInFinder:"\u5728 Finder \u663E\u793A\u6E90\u7801",revealBundleInFinder:"\u5728 Finder \u663E\u793A\u5E94\u7528",uninstallApp:"\u5378\u8F7D\u5220\u9664",uninstallConfirmTitle:"\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\uFF1F",uninstallConfirmBody:"\u5C06\u4ECE ~/Applications \u79FB\u9664\u5E94\u7528\u5305\uFF0C\u5E76\u53EF\u540C\u65F6\u5220\u9664\u672C\u5730\u6E90\u7801\u76EE\u5F55\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002",uninstallRemoveFiles:"\u540C\u65F6\u5220\u9664\u672C\u5730\u9879\u76EE\u76EE\u5F55\uFF08\u4E0D\u53EF\u6062\u590D\uFF09",cancel:"\u53D6\u6D88",confirmDelete:"\u5378\u8F7D\u5E76\u5220\u9664",deleting:"\u6B63\u5728\u79FB\u9664\u2026",dialogClose:"\u5173\u95ED",sessionsTitle:"\u5BF9\u8BDD\u8BB0\u5F55",sessionsTabBuild:"\u6784\u5EFA\u4E0E\u8FED\u4EE3",sessionsTabRuntime:"\u8FD0\u884C\u8BB0\u5F55",sessionsEmptyBuild:"\u6682\u65E0\u6784\u5EFA\u6216\u8FED\u4EE3\u8BB0\u5F55\u3002",sessionsEmptyRuntime:"\u8BE5\u5E94\u7528\u5C1A\u672A\u4EA7\u751F\u8FD0\u884C\u8BB0\u5F55\u3002",sessionUntitled:"\u672A\u547D\u540D\u4F1A\u8BDD",sessionRunning:"\u8FDB\u884C\u4E2D",returnToBuildView:"\u56DE\u5230\u6784\u5EFA\u89C6\u56FE",openRawSession:"\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD",studioTitle:"\u65B0\u5EFA\u5E94\u7528",studioHeaderSubtitle:"\u5148\u7528\u8349\u56FE\u786E\u8BA4\uFF0C\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",iterateTitle:"\u5BF9\u8BDD\u4FEE\u6539",iterateHeaderSubtitle:"\u5148\u8BF4\u660E\u4FEE\u6539\u76EE\u6807\uFF0C\u6D89\u53CA\u754C\u9762\u6539\u52A8\u65F6\u518D\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioHeading:"\u60F3\u5BF9\u300C{name}\u300D\u505A\u4EC0\u4E48\u4FEE\u6539\uFF1F",iterateStudioSubtitle:"\u5148\u544A\u8BC9\u6211\u4F60\u60F3\u6539\u4EC0\u4E48\uFF0C\u9700\u8981\u8C03\u6574\u754C\u9762\u65F6\u4F1A\u5148\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioPlaceholder:"\u4F8B\u5982\uFF1A\u8C03\u6574\u6D6E\u7A97\u5E03\u5C40\u3001\u65B0\u589E\u4E00\u4E2A\u5FEB\u6377\u952E\u3001\u4FEE\u590D\u67D0\u4E2A\u6309\u94AE\u4EA4\u4E92\u6216\u8865\u5145\u65B0\u529F\u80FD\u2026",iterateStudioSubmit:"\u5F00\u59CB\u4FEE\u6539",iterateStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",iterateStartError:"\u542F\u52A8\u4FEE\u6539\u5931\u8D25\uFF1A{error}",studioStartError:"\u542F\u52A8\u521B\u5EFA\u5931\u8D25\uFF1A{error}",studioDraftFallback:"\u65B0\u5EFA\u5E94\u7528",studioStatusWorking:"\u6784\u5EFA\u4E2D",studioStatusWaitingAsk:"\u5F85\u786E\u8BA4",studioStatusWaitingApproval:"\u7B49\u5F85\u5BA1\u6279",studioStatusCompleted:"\u5DF2\u5B8C\u6210",studioStatusIdle:"\u5DF2\u6682\u505C",studioStatusError:"\u9700\u5904\u7406",studioAppDetail:"\u5E94\u7528\u8BE6\u60C5",studioViewFullSession:"\u5B8C\u6574\u4F1A\u8BDD",studioAiName:"APP \u4E2D\u5FC3",studioNarrativeWorking:"\u6B63\u5728\u4E3A\u4F60\u89C4\u5212\u5E76\u6784\u5EFA\u8FD9\u4E2A macOS \u5E94\u7528\uFF0C\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u7B7E\u540D\u5E76\u88C5\u8FDB\u300C\u5E94\u7528\u7A0B\u5E8F\u300D\u3002",studioNarrativeAsk:"\u8BF7\u5148\u786E\u8BA4\u4E0B\u9762\u7684\u754C\u9762\u4E0E\u4EA4\u4E92\u65B9\u6848\uFF0C\u9009\u597D\u540E\u6211\u5C06\u7EE7\u7EED\u5B9E\u73B0\u5E76\u6253\u5305\u3002",studioNarrativeApproval:"\u6784\u5EFA\u8FC7\u7A0B\u89E6\u53D1\u4E86\u4E00\u9879\u9700\u8981\u4F60\u786E\u8BA4\u7684\u64CD\u4F5C\uFF0C\u8BF7\u5BA1\u6279\u540E\u7EE7\u7EED\u3002",studioNarrativeDone:"\u5DF2\u6784\u5EFA\u5E76\u7B7E\u540D\u5B8C\u6210\uFF0C\u968F\u65F6\u53EF\u4EE5\u6253\u5F00\u4F53\u9A8C\u6216\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u8C03\u6574\u3002",studioNarrativeIdle:"\u5F53\u524D\u6784\u5EFA\u5DF2\u6682\u505C\uFF0C\u4F60\u53EF\u4EE5\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\u6216\u5FAE\u8C03\u8981\u6C42\u3002",studioWorkingInline:"\u6B63\u5728\u8BBE\u8BA1\u4E0E\u6784\u5EFA\u2026",sessionApprovalBadge:"\u9700\u8981\u4F60\u7684\u5BA1\u6279",sessionApprovalFallbackReason:"\u6784\u5EFA\u52A9\u624B\u8BF7\u6C42\u6267\u884C\u8BE5\u64CD\u4F5C\uFF0C\u786E\u8BA4\u540E\u5C06\u7EE7\u7EED\u63A8\u8FDB\u3002",sessionApprovalAllowOnce:"\u5141\u8BB8\u672C\u6B21",sessionApprovalReject:"\u62D2\u7EDD",sessionApprovalResolving:"\u63D0\u4EA4\u4E2D\u2026",sessionApprovalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",sessionApprovalRemoteNotice:"\u5F53\u524D\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85\u5BA1\u6279\uFF0C\u8BF7\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u786E\u8BA4",sessionApprovalGoApprove:"\u524D\u5F80\u5BA1\u6279 \u2192",activityThinking:"\u6B63\u5728\u601D\u8003\u5E76\u89C4\u5212\u4E0B\u4E00\u6B65\u2026",activityWriteFile:"\u6B63\u5728\u7F16\u5199 {detail}",activityWriteFallback:"\u6B63\u5728\u7F16\u5199\u5E94\u7528\u4EE3\u7801\u2026",activityReadFile:"\u6B63\u5728\u67E5\u9605 {detail}",activityReadFallback:"\u6B63\u5728\u67E5\u9605\u9879\u76EE\u6587\u4EF6\u2026",activityRunBash:"\u6B63\u5728\u6267\u884C\u547D\u4EE4 {detail}",activityRunBashFallback:"\u6B63\u5728\u6267\u884C\u7EC8\u7AEF\u547D\u4EE4\u2026",activityWebSearch:"\u6B63\u5728\u68C0\u7D22\u8D44\u6599\u2026",activityWebSearchDetail:"\u6B63\u5728\u68C0\u7D22 {detail}",activityRunCode:"\u6B63\u5728\u6267\u884C\u6784\u5EFA\u811A\u672C\u2026",activityRunCodeDetail:"\u6B63\u5728\u6267\u884C {detail}",activitySubagent:"\u6B63\u5728\u534F\u8C03\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsRunning:"\u6B63\u5728\u5E76\u884C\u8FD0\u884C {count} \u4E2A\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsPill:"{count} \u4E2A\u5B50\u4EFB\u52A1\u5E76\u884C",activityToolGeneric:"\u6B63\u5728\u4F7F\u7528 {tool}\u2026",activityToolGenericDetail:"\u6B63\u5728\u4F7F\u7528 {tool} \xB7 {detail}",activityRecentLabel:"\u6700\u8FD1\uFF1A{action}",studioSteerPlaceholder:"\u7EE7\u7EED\u8865\u5145\u8981\u6C42\u6216\u5FAE\u8C03\u754C\u9762\u2026",studioSteerSend:"\u53D1\u9001",studioSteerSending:"\u53D1\u9001\u4E2D\u2026",studioSteerSent:"\u5DF2\u53D1\u9001\u7ED9\u6784\u5EFA\u52A9\u624B\u3002",studioSteerError:"\u53D1\u9001\u5931\u8D25\uFF1A{error}",studioStopRun:"\u505C\u6B62",studioStopping:"\u505C\u6B62\u4E2D\u2026",studioCompletionTitle:"\u5E94\u7528\u5DF2\u5C31\u7EEA",studioCompletionDesc:"\u5DF2\u5B89\u88C5\u5230\u300C\u5E94\u7528\u7A0B\u5E8F\u300D \xB7 \u5DF2\u7B7E\u540D",studioLaunchNow:"\u7ACB\u5373\u6253\u5F00",studioViewDetail:"\u5E94\u7528\u8BE6\u60C5",studioOpenFullChat:"\u5B8C\u6574\u4F1A\u8BDD",studioLatestReplyLabel:"\u6700\u65B0\u8FDB\u5C55",skipSelfVerifyLabel:"\u8BA9 Agent \u81EA\u52A8\u6821\u9A8C APP \u529F\u80FD",skipSelfVerifyHint:"\u9ED8\u8BA4\u5173\u95ED\u4EE5\u52A0\u5FEB\u4EA4\u4ED8\u901F\u5EA6\uFF1B\u5F00\u542F\u540E\u6784\u5EFA\u5B8C\u6210\u5C06\u7531 Agent \u81EA\u52A8\u622A\u56FE\u5E76\u6821\u9A8C\u6838\u5FC3\u529F\u80FD",modelDefault:"\u9ED8\u8BA4\u6A21\u578B",modelLoading:"\u52A0\u8F7D\u6A21\u578B\u2026",modelLabel:"\u6A21\u578B",modelEffortLabel:"\u63A8\u7406\u5F3A\u5EA6",modelEffortDefault:"\u9ED8\u8BA4",modelMenuAria:"\u9009\u62E9\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6",modelSearchPlaceholder:"\u641C\u7D22\u6A21\u578B\u6216\u63D0\u4F9B\u5546\u2026",modelEmpty:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",retryAction:"\u91CD\u8BD5",voiceHoldLabel:"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",voiceHoldOnlyLabel:"\u6309\u4F4F\u8BF4\u8BDD",voiceToggleOnlyLabel:"\u70B9\u51FB\u8BF4\u8BDD",voiceHybridHint:"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3",voiceStartingLabel:"\u51C6\u5907\u4E2D\u2026",voiceReleaseLabel:"\u677E\u5F00\u5B8C\u6210",voiceTapStopLabel:"\u70B9\u51FB\u5B8C\u6210",voiceCancelLabel:"\u53D6\u6D88\u5F55\u97F3",voiceTranscribing:"\u8BC6\u522B\u4E2D\u2026",voiceUnavailable:"\u8BED\u97F3\u4E0D\u53EF\u7528",voicePermissionDenied:"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",voiceTooShort:"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED",voiceEmptyResult:"\u672A\u8BC6\u522B\u5230\u8BED\u97F3",voiceError:"\u8BC6\u522B\u5931\u8D25\uFF1A{error}",voiceErrorShort:"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",timelineTitle:"\u6784\u5EFA\u8FDB\u5EA6",timelinePreparingTitle:"\u6B63\u5728\u6784\u601D\u65B9\u6848\u5E76\u7ED8\u5236\u754C\u9762\u8349\u56FE\u2026",timelinePreparingDesc:"\u7A0D\u540E\u5C06\u5C55\u793A\u53EF\u4EA4\u4E92\u8349\u56FE\u4F9B\u4F60\u786E\u8BA4\u3002\u968F\u65F6\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u67E5\u770B\u5B8C\u6574\u4F1A\u8BDD\u300D\u67E5\u770B\u8BE6\u7EC6\u8FC7\u7A0B\u3002",timelineIdleEmptyTitle:"\u7B49\u5F85\u4E0B\u4E00\u6B65\u6307\u793A",timelineIdleEmptyDesc:"\u53EF\u5728\u4E0B\u65B9\u8F93\u5165\u6216\u6309\u4F4F\u8BF4\u8BDD\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\uFF0C\u6216\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u3002",timelineProgressSteps:"\u5DF2\u5B8C\u6210 {done} / {total} \u9879",timelineParallelTag:"\u5E76\u884C",timelineParallelBranch:"\u5206\u652F {index}",timelineStatusPending:"\u5F85\u5F00\u59CB",timelineStatusActive:"\u8FDB\u884C\u4E2D",timelineStatusPaused:"\u5DF2\u6682\u505C",timelineStatusBlocked:"\u53D7\u963B",timelineStatusDone:"\u5DF2\u5B8C\u6210",timelineStatusRetired:"\u5DF2\u8DF3\u8FC7",timelineExpand:"\u5C55\u5F00",timelineCollapse:"\u6536\u8D77",timelineRemainingMin:"\u9884\u8BA1\u5269\u4F59 {min} \u5206\u949F",askBadge:"\u754C\u9762\u8349\u56FE\u786E\u8BA4",askVisualBadge:"\u53EF\u4EA4\u4E92\u9884\u89C8",askMultiSelectHint:"\u53EF\u591A\u9009",askSingleSelectHint:"\u5355\u9009\u4E00\u9879",askZoomIn:"\u5168\u5C4F\u9884\u89C8",askOpenFullscreen:"\u5168\u5C4F\u9884\u89C8\u4E0E\u9009\u62E9",askOptionsHeading:"\u9009\u62E9\u65B9\u6848",askSingleView:"\u5355\u56FE\u5168\u5C4F",askZoomTitle:"\u539F\u578B\u5168\u5C4F\u9884\u89C8",askCompareAll:"\u5E76\u6392\u5BF9\u6BD4",askCompareTitle:"\u65B9\u6848\u5E76\u6392\u5BF9\u6BD4",askCompareFit:"\u9002\u914D\u89C6\u56FE",askCompareActual:"\u539F\u59CB\u6BD4\u4F8B 1:1",askSelectThisOption:"\u9009\u62E9\u6B64\u65B9\u6848",askSelectedOption:"\u5DF2\u9009\u62E9",askLoadingVisual:"\u6B63\u5728\u52A0\u8F7D\u8349\u56FE\u9884\u89C8\u2026",askVisualLoadError:"\u8349\u56FE\u52A0\u8F7D\u5931\u8D25\uFF1A{error}",askCustomPlaceholder:"\u8865\u5145\u4FEE\u6539\u610F\u89C1\u6216\u504F\u597D\uFF08\u53EF\u9009\uFF09\u2026",askSubmit:"\u786E\u8BA4\u5E76\u7EE7\u7EED",askSubmitting:"\u63D0\u4EA4\u4E2D\u2026",askSubmitError:"\u63D0\u4EA4\u786E\u8BA4\u5931\u8D25\uFF1A{error}",askStepProgress:"\u7B2C {current} / {total} \u9898",askPrev:"\u4E0A\u4E00\u9879",askNext:"\u4E0B\u4E00\u9879",askSelectRequired:"\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u65B9\u6848\u6216\u586B\u5199\u8865\u5145\u610F\u89C1\u3002",askNeedConfirm:"\u9700\u8981\u4F60\u786E\u8BA4",askLetAiDecide:"\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\uFF0C\u4E0D\u518D\u8BE2\u95EE",askLetAiDecidePayload:"\u8BF7\u7531\u4F60\u81EA\u4E3B\u51B3\u5B9A\u5269\u4F59\u7EC6\u8282\uFF0C\u4E0D\u8981\u518D\u7EE7\u7EED\u8BE2\u95EE\uFF0C\u76F4\u63A5\u6309\u6700\u4F73\u65B9\u6848\u5B9E\u73B0\u5E76\u6253\u5305\u4EA4\u4ED8\u3002"};function Ut(e,t,n){let a=e(t,n);return n?a.replace(/\{(\w+)\}/g,(i,l)=>n[l]!==void 0?String(n[l]):`{${l}}`):a}var se=me(Ht(),1);var Ge=me(je(),1);function os({size:e=16,className:t}){return(0,Ge.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,Ge.jsx)("path",{d:"M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})})}function _v({size:e=14,className:t}){return(0,Ge.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,Ge.jsx)("rect",{x:4,y:4,width:8,height:8,rx:1.5,fill:"currentColor"})})}function Bv({size:e=15,className:t}){return(0,Ge.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,Ge.jsx)("rect",{x:5.75,y:2.25,width:4.5,height:7.5,rx:2.25,stroke:"currentColor",strokeWidth:1.4}),(0,Ge.jsx)("path",{d:"M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2M5.75 14h4.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round"})]})}function Lv({size:e=13,className:t}){return(0,Ge.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,Ge.jsx)("path",{d:"M6.5 3.5H4a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 4 13.5h7a1.5 1.5 0 0 0 1.5-1.5V9.5M9.5 2.5h4v4M13.25 2.75L7.5 8.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function un({size:e=12,className:t}){return(0,Ge.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,Ge.jsx)("path",{d:"M3.5 8.5l3 3 6-6.5",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})})}function ur({size:e=12,className:t}){return(0,Ge.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,Ge.jsx)("path",{d:"M6 3.75L10.25 8 6 12.25",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})})}function Td({size:e=11,className:t}){return(0,Ge.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,Ge.jsx)("circle",{cx:4.5,cy:4,r:1.5,stroke:"currentColor",strokeWidth:1.3}),(0,Ge.jsx)("circle",{cx:4.5,cy:12,r:1.5,stroke:"currentColor",strokeWidth:1.3}),(0,Ge.jsx)("circle",{cx:11.5,cy:8,r:1.5,stroke:"currentColor",strokeWidth:1.3}),(0,Ge.jsx)("path",{d:"M4.5 5.5v5M4.5 8h5.5",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round"})]})}function dr({size:e=13,className:t}){return(0,Ge.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,Ge.jsx)("path",{d:"M9.5 2.75h3.75V6.5M13 3L9 7M6.5 13.25H2.75V9.5M3 13l4-4",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function $n({size:e=14,className:t}){let n=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,Ge.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dsh-app-center-spinner ${t}`:"dsh-app-center-spinner","aria-hidden":"true",focusable:"false",children:n.map((a,i)=>(0,Ge.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${a} 8 8)`},a))})}var Uv="/app-center";function Ln(e,t){if(typeof e.get=="function")try{return e.get(t)}catch{return}return e[t]}var px=new WeakMap,Hv=new WeakMap;function ss(e,t){if(!e)return()=>{};let n=Hv.get(e);return n||(n=new Set,Hv.set(e,n)),n.add(t),()=>{n?.delete(t)}}function pr(e,t){let n=String(t),a=px.get(e)?.get(n);if(a!==void 0)return a;let i=Ln(e,`remote.${n}`);if(i!==void 0)return i;let l=Ln(e,"remote");if(l)try{return l[t]}catch{return}}function fx(e){return Ln(e,"connection")}function Cd(e){if(typeof e=="string"&&e.trim().length>0)return e;if(e&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message.trim().length>0)return t.message;if(typeof t.error=="string"&&t.error.trim().length>0)return t.error}return"RPC request failed"}async function fr(e,t,n,a){let i=fx(e);if(!i?.rpc?.call)throw new Error("DSH connection RPC is unavailable");let l=await i.rpc.call(Uv,t,n??{},a);if(!l||typeof l!="object")throw new Error(`Invalid RPC response for ${t}`);let r=l;if(r.ok===!1)throw new Error(Cd(r.error));let o="value"in r?r.value:"data"in r?r.data:r;if(o&&typeof o=="object"){let s=o;if(s.ok===!1)throw new Error(Cd(s.error));if(s.ok===!0&&"data"in s)return s.data;if(s.ok===!0&&"value"in s)return s.value}return o}function Vv(e){return typeof pr(e,"speech")?.transcribe=="function"}async function Nd(e,t,n){let a=pr(e,"speech");if(typeof a?.transcribe!="function")throw new Error("SPEECH_UNAVAILABLE");let i=await a.transcribe({audioBase64:t},n??new AbortController().signal);if(!i||typeof i!="object")return"";let l=i;if(l.ok===!1)throw new Error(Cd(l.error));if(l.ok===!0&&l.value&&typeof l.value=="object"){let r=l.value;return typeof r.text=="string"?r.text.trim():""}return typeof l.text=="string"?l.text.trim():""}var F=me(je(),1),cs={default:null,routableProviders:[],groups:[],failures:[]},hx=()=>()=>{};function gx(e){if(e&&typeof e=="object"&&"ok"in e){let t=e;if(t.ok===!0&&"value"in t)return t.value}return e}function mx(e){let t=gx(e);if(!t||typeof t!="object")return cs;let n=t,a=n.default&&typeof n.default=="object"?n.default:null,i=a&&typeof a.provider=="string"&&typeof a.model=="string"?{provider:a.provider,model:a.model,...typeof a.reasoningEffort=="string"?{reasoningEffort:a.reasoningEffort}:{}}:null,l=Array.isArray(n.groups)?n.groups.filter(o=>!!(o&&typeof o=="object")).map(o=>({id:String(o.id??""),name:String(o.name??o.id??""),models:Array.isArray(o.models)?o.models.filter(s=>!!(s&&typeof s=="object")).map(s=>{let c=s.reasoning&&typeof s.reasoning=="object"?s.reasoning:null,d=c&&Array.isArray(c.efforts)?c.efforts.filter(h=>!!(h&&typeof h=="object")).map(h=>({id:String(h.id??""),name:String(h.name??h.id??""),...typeof h.description=="string"?{description:h.description}:{}})).filter(h=>h.id.length>0):[];return{id:String(s.id??""),name:String(s.name??s.id??""),...typeof s.description=="string"?{description:s.description}:{},...d.length>0?{reasoning:{efforts:d,...typeof c?.defaultEffort=="string"?{defaultEffort:c.defaultEffort}:{}}}:{}}}).filter(s=>s.id.length>0):[]})).filter(o=>o.id.length>0&&o.models.length>0):[],r=Array.isArray(n.failures)?n.failures.filter(o=>!!(o&&typeof o=="object")).map(o=>({id:String(o.id??""),name:String(o.name??o.id??""),message:String(o.message??"")})).filter(o=>o.id.length>0):[];return{default:i,routableProviders:Array.isArray(n.routableProviders)?n.routableProviders.filter(o=>typeof o=="string"):l.map(o=>o.id),groups:l,failures:r}}async function jv(e,t){if(t)return t();if(!e)return cs;let n=cs,a=null,i=pr(e,"session");if(typeof i?.modelCatalog=="function")try{let l=await i.modelCatalog();if(l&&typeof l=="object"&&l.ok===!1){let r=l.error;a=new Error(r?.message||r?.code||"modelCatalog failed")}else n=mx(l)}catch(l){a=l}if(n.groups.length===0)try{let l=await fr(e,"getModelCatalog",void 0);(l.groups.length>0||l.failures.length>0||!a)&&(n=l)}catch(l){a||(a=l)}if(n.groups.length===0&&n.failures.length===0&&a)throw a;return n}async function Iv(e,t){if(t.selectModelOverride){await t.selectModelOverride(e);return}if(!t.sessionId||!t.ctx)return;let n=pr(t.ctx,"session"),a=!1;if(typeof n?.selectModel=="function")try{let i=await n.selectModel({sessionId:t.sessionId,provider:e.provider,model:e.model,...e.reasoningEffort?{reasoningEffort:e.reasoningEffort}:{}});(!i||i.ok!==!1)&&(a=!0)}catch{}a||await fr(t.ctx,"selectSessionModel",{sessionId:t.sessionId,provider:e.provider,model:e.model,...e.reasoningEffort?{reasoningEffort:e.reasoningEffort}:{}})}function qv(e,t){if(!e)return[];let n=Ln(e,"slots");if(!n)return[];try{if(typeof n.entriesOfSlot=="function"){let a=n.entriesOfSlot(t);if(Array.isArray(a)&&a.length>0)return a}if(typeof n.entries=="function"){let a=n.entries(t);if(Array.isArray(a)&&a.length>0)return a}}catch{}return[]}function vx(e){let t=e,n=new Set,a=()=>{for(let i of n)i()};return{getSnapshot:()=>t,subscribe:i=>(n.add(i),()=>{n.delete(i)}),set:i=>{t=i,a()},patch:i=>{t={...t,...i},a()}}}function Pv(e,t){return e===t?!0:!e||!t?!1:e.provider===t.provider&&e.model===t.model&&(e.reasoningEffort??void 0)===(t.reasoningEffort??void 0)}function bx({ctx:e,entry:t,sessionId:n,value:a,disabled:i,autoSelectDefault:l=!0,onChange:r}){let o=(0,se.useRef)(r);o.current=r;let s=(0,se.useRef)(a);s.current=a;let d=Ln(e,"sessions")?.list,h=(0,se.useSyncExternalStore)((0,se.useCallback)(v=>d?d.subscribe(v):hx(),[d]),(0,se.useCallback)(()=>d?d.getSnapshot():void 0,[d])),u=(0,se.useMemo)(()=>{if(!n||typeof t.inject!="function")return null;h?.byId?.[n];try{let v=t.inject(n);if(v&&typeof v.available=="boolean"&&v.directory&&typeof v.directory.getSnapshot=="function"&&typeof v.directory.subscribe=="function"&&typeof v.load=="function"&&typeof v.select=="function")return v}catch{}return null},[t,n,h]),f=(0,se.useMemo)(()=>vx({current:a,routable:null,groups:[],failures:[],status:"idle",pending:null,error:null}),[e]);(0,se.useEffect)(()=>{if(u)return;let v=f.getSnapshot();if(a&&!Pv(v.current,a)){let b=v.groups.length>0?v.groups.some(C=>C.id===a.provider&&C.models.some(N=>N.id===a.model)):v.routable;f.patch({current:a,routable:b})}},[u,a,f]);let w=(0,se.useCallback)(()=>{f.getSnapshot().status!=="loading"&&(f.patch({status:"loading",error:null}),jv(e).then(b=>{let C=s.current??f.getSnapshot().current??b.default,N=C?b.groups.some(E=>E.id===C.provider&&E.models.some(V=>V.id===C.model)):null;f.set({current:C,routable:N,groups:b.groups,failures:b.failures,status:"ready",pending:null,error:null}),l&&!s.current&&b.default&&o.current(b.default)}).catch(b=>{f.patch({status:"error",error:b instanceof Error?b.message:String(b)})}))},[e,f]);(0,se.useEffect)(()=>{if(u){u.load();return}return w(),ss(e,()=>{f.getSnapshot().groups.length===0&&w()})},[e,u,w,f]),(0,se.useEffect)(()=>{if(!u)return;let v=()=>{let b=u.directory.getSnapshot()?.current;b&&!Pv(b,s.current)&&o.current(b)};return v(),u.directory.subscribe(v)},[u]);let k=(0,se.useCallback)(async v=>{let C=f.getSnapshot().groups.find(E=>E.id===v.provider)?.models.find(E=>E.id===v.model),N={provider:v.provider,model:v.model,...v.reasoningEffort!==void 0?{reasoningEffort:v.reasoningEffort}:C?.reasoning?.defaultEffort!==void 0?{reasoningEffort:C.reasoning.defaultEffort}:{}};f.patch({status:"selecting",pending:N,error:null});try{return n&&await Iv(N,{ctx:e,sessionId:n}),await o.current(N),f.patch({current:N,routable:!0,status:"ready",pending:null,error:null}),{ok:!0,value:void 0}}catch(E){let V=E instanceof Error?E.message:String(E);return f.patch({status:"error",pending:null,error:V}),{ok:!1,error:{code:"app-center/select-failed",message:V}}}},[e,n,f]),R=(0,se.useMemo)(()=>{let v=Ln(e,"locale");if(typeof v?.bind=="function")try{return v.bind(t.locale||"model")}catch{}return b=>b},[e,t.locale]),m=(0,se.useCallback)((v,b,C)=>{let E=qv(e,v)[0];if(E&&typeof E.component=="function"){let A=E.component,Z=Ln(e,"locale"),j=E.locale&&typeof Z?.bind=="function"?Z.bind(E.locale):R;return se.default.createElement(A,{...b,t:j})}return C&&"fallback"in C?C.fallback:b.model?.name??null},[e,R]),g=t.component,p=u??{available:!0,directory:f,load:w,select:k};return se.default.createElement(g,{locked:i,available:p.available,directory:p.directory,load:p.load,select:p.select,t:R,renderSlot:m})}var Ed=class extends se.default.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?this.props.fallback:this.props.children}};function yx({ctx:e,t,sessionId:n,value:a,disabled:i=!1,compact:l=!1,autoSelectDefault:r=!0,menuPlacement:o="up",onChange:s,loadCatalogOverride:c,selectModelOverride:d}){let[h,u]=(0,se.useState)(cs),[f,w]=(0,se.useState)(!1),[k,R]=(0,se.useState)(!1),[m,g]=(0,se.useState)(!1),[p,v]=(0,se.useState)("root"),[b,C]=(0,se.useState)(""),[N,E]=(0,se.useState)(null),V=(0,se.useRef)(null),A=(0,se.useRef)(null),Z=(0,se.useCallback)(async()=>{w(!0),E(null);try{let z=await jv(e,c);u(z),r&&!a&&z.default&&s(z.default)}catch(z){E(z instanceof Error?z.message:String(z))}finally{w(!1)}},[e,c,a,s]);(0,se.useEffect)(()=>{Z()},[e,c]),(0,se.useEffect)(()=>{if(!m)return;let z=ae=>{V.current&&!V.current.contains(ae.target)&&(g(!1),v("root"))},U=ae=>{ae.key==="Escape"&&(ae.preventDefault(),p!=="root"?v("root"):g(!1))};return document.addEventListener("mousedown",z),document.addEventListener("keydown",U),()=>{document.removeEventListener("mousedown",z),document.removeEventListener("keydown",U)}},[m,p]),(0,se.useEffect)(()=>{m&&p==="model"&&A.current?.focus()},[m,p]);let j=a??h.default,_=(0,se.useMemo)(()=>h.groups.flatMap(z=>z.models.map(U=>({group:z,model:U}))),[h.groups]),K=(0,se.useMemo)(()=>{if(j)return _.find(z=>z.group.id===j.provider&&z.model.id===j.model)},[_,j]),D=K?.model.reasoning,B=j?.reasoningEffort??D?.defaultEffort,G=(0,se.useMemo)(()=>{if(!(!D||!B))return D.efforts.find(z=>z.id===B)?.name??B},[D,B]),$=(0,se.useMemo)(()=>{let z=b.trim().toLowerCase();return z?h.groups.map(U=>({...U,models:U.models.filter(ae=>ae.name.toLowerCase().includes(z)||ae.id.toLowerCase().includes(z)||U.name.toLowerCase().includes(z))})).filter(U=>U.models.length>0):h.groups},[h.groups,b]),I=async z=>{E(null),R(!0);try{await Iv(z,{ctx:e,sessionId:n,selectModelOverride:d}),await s(z),g(!1),v("root")}catch(U){E(U instanceof Error?U.message:String(U))}finally{R(!1)}},ie=K?.model.name??j?.model??t(f?"modelLoading":"modelDefault"),Q=_.length>4;return(0,F.jsxs)("div",{ref:V,className:l?"dsh-app-center-model-wrap dsh-app-center-model-wrap-compact":"dsh-app-center-model-wrap",children:[(0,F.jsxs)("button",{type:"button",className:"dsh-app-center-model-trigger",disabled:i||k,"aria-haspopup":"menu","aria-expanded":m,title:G?`${ie} \xB7 ${G}`:ie,onClick:()=>{m?(g(!1),v("root")):(C(""),v(D?"root":"model"),g(!0),Z())},children:[(0,F.jsx)("span",{className:"dsh-app-center-model-name",children:ie}),G&&(0,F.jsx)("span",{className:"dsh-app-center-model-effort",children:G}),k?(0,F.jsx)($n,{size:11}):(0,F.jsx)("svg",{className:"dsh-app-center-model-chevron","data-open":m?"true":void 0,width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,F.jsx)("path",{d:"M4.5 6.25L8 9.75l3.5-3.5"})})]}),m&&(0,F.jsxs)("div",{className:"dsh-app-center-model-menu","data-placement":o,role:"menu","aria-label":t("modelMenuAria"),children:[p==="root"&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>v("model"),children:[(0,F.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelLabel")}),(0,F.jsx)("span",{className:"dsh-app-center-model-row-val",children:ie}),(0,F.jsx)(ur,{size:12})]}),D&&(0,F.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>v("effort"),children:[(0,F.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelEffortLabel")}),(0,F.jsx)("span",{className:"dsh-app-center-model-row-val",children:G??t("modelEffortDefault")}),(0,F.jsx)(ur,{size:12})]})]}),p==="model"&&(0,F.jsxs)(F.Fragment,{children:[D&&(0,F.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,F.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>v("root"),children:["\u2039 ",t("modelLabel")]})}),Q&&(0,F.jsx)("div",{className:"dsh-app-center-model-search-row",children:(0,F.jsx)("input",{ref:A,type:"text",className:"dsh-app-center-model-search",value:b,placeholder:t("modelSearchPlaceholder"),onChange:z=>C(z.target.value)})}),f&&h.groups.length===0&&(0,F.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelLoading")}),N&&(0,F.jsxs)("div",{className:"dsh-app-center-model-err",children:[(0,F.jsx)("span",{children:N}),(0,F.jsx)("button",{type:"button",className:"dsh-app-center-model-retry",onClick:()=>void Z(),children:t("retryAction")})]}),(0,F.jsxs)("div",{className:"dsh-app-center-model-groups",children:[$.map(z=>(0,F.jsxs)("div",{className:"dsh-app-center-model-group",children:[(0,F.jsx)("div",{className:"dsh-app-center-model-group-title",children:z.name}),z.models.map(U=>{let ae=j?.provider===z.id&&j?.model===U.id;return(0,F.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":ae,className:"dsh-app-center-model-opt","data-selected":ae?"true":void 0,disabled:k,onClick:()=>{let ce=ae?j?.reasoningEffort??U.reasoning?.defaultEffort:U.reasoning?.defaultEffort;I({provider:z.id,model:U.id,...ce?{reasoningEffort:ce}:{}})},children:[(0,F.jsx)("span",{className:"dsh-app-center-model-opt-name",title:U.name,children:U.name}),ae&&(0,F.jsx)("span",{className:"dsh-app-center-model-check",children:(0,F.jsx)(un,{size:13})})]},`${z.id}/${U.id}`)})]},z.id)),!f&&$.length===0&&(0,F.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelEmpty")})]})]}),p==="effort"&&D&&j&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,F.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>v("root"),children:["\u2039 ",t("modelEffortLabel")]})}),(0,F.jsx)("div",{className:"dsh-app-center-model-groups",children:D.efforts.map(z=>{let U=B===z.id;return(0,F.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":U,className:"dsh-app-center-model-opt","data-selected":U?"true":void 0,disabled:k,onClick:()=>{I({provider:j.provider,model:j.model,reasoningEffort:z.id})},children:[(0,F.jsx)("span",{className:"dsh-app-center-model-opt-name",children:z.name}),U&&(0,F.jsx)("span",{className:"dsh-app-center-model-check",children:(0,F.jsx)(un,{size:13})})]},z.id)})})]})]})]})}function Gv(e){let{ctx:t,sessionId:n,value:a,disabled:i=!1,autoSelectDefault:l=!0,onChange:r,loadCatalogOverride:o,selectModelOverride:s}=e,c=(0,se.useMemo)(()=>{if(!t||o||s)return null;let u=qv(t,"conversation.input.model")[0];return u&&typeof u.component=="function"?u:null},[t,o,s]),d=(0,F.jsx)(yx,{...e});return t&&c?(0,F.jsx)(Ed,{fallback:d,children:(0,F.jsx)(bx,{ctx:t,entry:c,sessionId:n,value:a,disabled:i,autoSelectDefault:l,onChange:r})}):d}var ot=me(Ht(),1);var W=me(je(),1),xx=new Set(["pending","active","paused","blocked","done","retired"]),Qv=["done","active","pending","blocked"];function Md(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function wx(e){return typeof e=="string"&&xx.has(e)?e:"pending"}function Sx(e){return Array.isArray(e)&&e.length===2&&typeof e[0]=="number"&&Number.isFinite(e[0])&&e[0]>=0&&typeof e[1]=="number"&&Number.isFinite(e[1])&&e[1]>0?[e[0],e[1]]:[0,1]}function kx(e){if(!Md(e)||!Array.isArray(e.trees))return null;let t=[];for(let n of e.trees){if(!Md(n)||typeof n.id!="string")continue;let a=[];if(Array.isArray(n.tasks))for(let i of n.tasks)!Md(i)||typeof i.id!="string"||typeof i.title!="string"||a.push({id:i.id,parent:typeof i.parent=="string"?i.parent:null,title:i.title,description:typeof i.description=="string"?i.description:"",status:wx(i.status),done:Sx(i.done),timeShare:typeof i.timeShare=="number"&&i.timeShare>0?i.timeShare:1,remaining:typeof i.remaining=="number"&&i.remaining>=0?i.remaining:void 0,mode:i.mode==="parallel"?"parallel":"serial",note:typeof i.note=="string"?i.note:"",details:typeof i.details=="string"?i.details:""});t.push({id:n.id,title:typeof n.title=="string"?n.title:void 0,tasks:a,createdAt:typeof n.createdAt=="number"?n.createdAt:void 0})}return{trees:t,activeTreeId:typeof e.activeTreeId=="string"?e.activeTreeId:null,error:typeof e.error=="string"?e.error:null}}function Yv(e){return e==="active"||e==="blocked"?e:"pending"}function Ax(e){let t=new Map;for(let l of e){if(l.status==="retired")continue;let r=t.get(l.parent);r?r.push(l):t.set(l.parent,[l])}let n=new Map,a=new Set,i=(l,r)=>{if(a.has(l))return;a.add(l);let o=t.get(l);if(!o||o.length===0)return;let s=o.map(p=>{let v=p.done??[0,1],b=i(p.id,p.mode??"serial");if(b)return n.set(p.id,b),{task:p,measure:b};let C=p.status==="done"?1:Math.min(1,v[0]/v[1]),N={done:C,active:0,pending:0,blocked:0};N[Yv(p.status)]=1-C;let E={progress:C,status:p.status,remaining:p.status==="done"?0:p.remaining??null,parts:N};return n.set(p.id,E),{task:p,measure:E}}),c=Math.max(...o.map(p=>p.timeShare??1)),d=s.reduce((p,{task:v})=>p+(v.timeShare??1)/c,0),h=s.map(({measure:p})=>p.status),u=h.every(p=>p==="done")?"done":h.includes("active")?"active":h.includes("blocked")?"blocked":h.includes("paused")?"paused":"pending",f=u==="done"?1:Math.min(.9999,s.reduce((p,{task:v,measure:b})=>p+(v.timeShare??1)/c*b.progress,0)/Math.max(1e-4,d)),w=s.map(({measure:p})=>p.remaining??0),k=s.some(({measure:p})=>p.remaining===null)?null:r==="parallel"?Math.max(...w):w.reduce((p,v)=>p+v,0),R={done:f,active:0,pending:0,blocked:0};for(let{task:p,measure:v}of s){let b=(p.timeShare??1)/c/Math.max(1e-4,d);for(let C of Qv)R[C]+=b*v.parts[C]}R.done=f;let m=R.active+R.pending+R.blocked;if(m>0)for(let p of["active","pending","blocked"])R[p]=R[p]/m*(1-f);else R[Yv(u)]=1-f;let g={progress:f,status:u,remaining:k,parts:R};return n.set(l,g),g};return i(null,"serial"),n}function Tx(e){switch(e){case"active":return"timelineStatusActive";case"done":return"timelineStatusDone";case"blocked":return"timelineStatusBlocked";case"paused":return"timelineStatusPaused";case"retired":return"timelineStatusRetired";default:return"timelineStatusPending"}}var Cx=()=>()=>{},Nx=()=>{};function Ex(e,t,n){let a=Ln(e,"sessions"),i=a?.list,l=(0,ot.useSyncExternalStore)((0,ot.useCallback)(u=>i?i.subscribe(u):()=>{},[i]),(0,ot.useCallback)(()=>i?i.getSnapshot():void 0,[i])),r=(0,ot.useMemo)(()=>{try{return a?.binding?.(t)?.session.projections.faceOf("timeline")}catch{return}},[a,t,l]),o=(0,ot.useSyncExternalStore)((0,ot.useCallback)(u=>r?r.subscribe(u):Cx(),[r]),(0,ot.useCallback)(()=>r?r.getSnapshot():Nx(),[r])),s=l?.projectionsBySession?.[t]?.values?.timeline,c=l?.byId?.[t]?.running,d=o??s??n;return{view:(0,ot.useMemo)(()=>kx(d),[d]),liveRunning:c}}function Rd({ctx:e,t,sessionId:n,running:a,fallbackTimeline:i,suppressEmptyWorkingPill:l=!1}){let{view:r,liveRunning:o}=Ex(e,n,i),[s,c]=(0,ot.useState)(()=>new Set),d=o??a,h=(0,ot.useMemo)(()=>{if(!r||r.trees.length===0)return null;if(r.activeTreeId){let A=r.trees.find(Z=>Z.id===r.activeTreeId);if(A)return A}return r.trees[r.trees.length-1]??null},[r]),u=(0,ot.useMemo)(()=>h?h.tasks.filter(A=>A.status!=="retired"):[],[h]),f=(0,ot.useMemo)(()=>Ax(u),[u]),w=(0,ot.useMemo)(()=>{let A=new Map;for(let Z of u){let j=A.get(Z.parent);j?j.push(Z):A.set(Z.parent,[Z])}return A},[u]),k=(0,ot.useMemo)(()=>{let A=new Map,Z=K=>{let D=A.get(K);if(D)return D;let B=w.get(K)??[];if(B.length===0){let Q={done:u.find(z=>z.id===K)?.status==="done"?1:0,total:1};return A.set(K,Q),Q}let G=0,$=0;for(let ie of B){let Q=Z(ie.id);G+=Q.done,$+=Q.total}let I={done:G,total:$};return A.set(K,I),I},j=0,_=0;for(let K of u)(w.get(K.id)??[]).length===0&&(_+=1,K.status==="done"&&(j+=1)),Z(K.id);return{cache:A,allDone:j,allTotal:_}},[u,w]),R=(0,ot.useCallback)(A=>{c(Z=>{let j=new Set(Z);return j.has(A)?j.delete(A):j.add(A),j})},[]);if(!h||u.length===0)return d?l?null:(0,W.jsxs)("div",{className:"dsh-app-center-inline-working",role:"status","aria-live":"polite",children:[(0,W.jsx)($n,{size:13}),(0,W.jsx)("span",{children:t("studioWorkingInline")})]}):(0,W.jsx)("p",{className:"dsh-app-center-idle-note",children:t("timelineIdleEmptyDesc")});let m=f.get(null)??{progress:0,status:d?"active":"pending",remaining:null,parts:{done:0,active:0,pending:1,blocked:0}},g=Math.round(m.progress*100),p=Math.min(1,m.parts.done+m.parts.active),v=w.get(null)??[],b=v.length===1?v[0]:void 0,N=b!==void 0&&(w.get(b.id)?.length??0)>0&&h.title!==void 0&&b.title.trim()===h.title.trim()?w.get(b.id)??[]:v,E=A=>A==="done"?(0,W.jsx)("span",{className:"dsh-app-center-step-icon","data-status":"done","aria-hidden":"true",children:(0,W.jsx)(un,{size:11})}):A==="active"?(0,W.jsx)("span",{className:"dsh-app-center-step-icon","data-status":"active","aria-hidden":"true",children:(0,W.jsx)($n,{size:13})}):A==="blocked"||A==="paused"?(0,W.jsx)("span",{className:"dsh-app-center-step-icon","data-status":A,"aria-hidden":"true",children:(0,W.jsx)("span",{className:"dsh-app-center-dot","data-state":A==="blocked"?"error":"warn"})}):(0,W.jsx)("span",{className:"dsh-app-center-step-icon","data-status":"pending","aria-hidden":"true"}),V=(A,Z,j=!1)=>{let _=w.get(A.id)??[],K=_.length>0,B=(f.get(A.id)??{progress:A.status==="done"?1:0,status:A.status,remaining:A.remaining??null,parts:{done:0,active:0,pending:1,blocked:0}}).status,G=K&&s.has(A.id),$=k.cache.get(A.id),I=K&&A.mode==="parallel"&&_.length>1,ie=!K&&!!A.note&&(B==="active"||B==="blocked"||B==="paused"),Q=(0,W.jsxs)(W.Fragment,{children:[E(B),(0,W.jsxs)("div",{className:"dsh-app-center-step-content",children:[(0,W.jsxs)("div",{className:"dsh-app-center-step-primary",children:[(0,W.jsx)("span",{className:K||B==="active"?"dsh-app-center-step-title dsh-app-center-step-title-strong":"dsh-app-center-step-title",title:A.title,children:A.title}),K&&A.mode==="parallel"&&(0,W.jsxs)("span",{className:"dsh-app-center-pill","data-tone":"business",children:[(0,W.jsx)(Td,{size:10}),(0,W.jsx)("span",{children:t("timelineParallelTag")})]}),(0,W.jsxs)("span",{className:"dsh-app-center-step-meta",children:[!K&&(B==="blocked"||B==="paused")&&(0,W.jsx)("span",{className:"dsh-app-center-pill","data-tone":B==="blocked"?"error":"warn",children:t(Tx(B))}),K&&$&&(0,W.jsxs)("span",{children:[$.done,"/",$.total]}),K&&(0,W.jsx)("span",{className:"dsh-app-center-step-caret","data-open":G?void 0:"true","aria-hidden":"true",children:(0,W.jsx)(ur,{size:12})})]})]}),ie&&(0,W.jsx)("span",{className:"dsh-app-center-step-note",title:A.note,children:A.note})]})]}),z=K?(0,W.jsx)("button",{type:"button",className:"dsh-app-center-step-row dsh-app-center-step-row-btn","data-status":B==="active"&&Z>0?"active":B==="blocked"?"blocked":void 0,"aria-expanded":!G,"aria-label":`${A.title} (${t(G?"timelineExpand":"timelineCollapse")})`,onClick:()=>R(A.id),children:Q}):(0,W.jsx)("div",{className:"dsh-app-center-step-row","data-status":B,children:Q}),U=_.length>0?(0,W.jsx)("div",{className:"dsh-app-center-collapse","data-open":G?void 0:"true",children:(0,W.jsx)("div",{className:"dsh-app-center-collapse-body",children:I?(0,W.jsx)("div",{className:"dsh-app-center-step-parallel-grid",children:_.map((ae,ce)=>(0,W.jsxs)("div",{className:"dsh-app-center-step-lane",children:[(0,W.jsxs)("div",{className:"dsh-app-center-step-lane-caption",children:[(0,W.jsx)(Td,{size:10}),(0,W.jsx)("span",{children:Ut(t,"timelineParallelBranch",{index:ce+1})})]}),V(ae,Z+1,!0)]},ae.id))}):(0,W.jsx)("div",{className:"dsh-app-center-step-children",children:_.map(ae=>V(ae,Z+1,!1))})})}):null;return j?(0,W.jsxs)("div",{children:[z,U]},A.id):(0,W.jsxs)("div",{className:"dsh-app-center-step-group",children:[z,U]},A.id)};return(0,W.jsxs)("div",{className:"dsh-app-center-step-wrap",role:"region","aria-label":t("timelineTitle"),children:[(0,W.jsxs)("div",{className:"dsh-app-center-step-overview",children:[(0,W.jsxs)("div",{className:"dsh-app-center-step-overview-top",children:[(0,W.jsx)("span",{className:"dsh-app-center-step-plan-title",title:h.title||t("timelineTitle"),children:h.title||t("timelineTitle")}),(0,W.jsxs)("span",{className:"dsh-app-center-num",children:[Ut(t,"timelineProgressSteps",{done:k.allDone,total:k.allTotal})," \xB7 ",g,"%"]})]}),(0,W.jsxs)("div",{className:"dsh-app-center-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":g,"aria-label":h.title||t("timelineTitle"),children:[Qv.map(A=>(0,W.jsx)("span",{className:"dsh-app-center-progress-seg","data-part":A,style:{width:`${Math.max(0,Math.min(1,m.parts[A]))*100}%`}},A)),(m.status==="active"||d)&&p>0&&(0,W.jsx)("span",{className:"dsh-app-center-progress-shimmer",style:{width:`${p*100}%`}})]})]}),(0,W.jsx)("div",{className:"dsh-app-center-step-list",role:"tree","aria-label":t("timelineTitle"),children:N.map(A=>V(A,0,!1))})]})}var be=me(Ht(),1);function Mx(e,t,n=16e3){if(e.length===0||t<=0)return new Float32Array(0);if(t===n)return e;let a=t/n,i=Math.max(1,Math.round(e.length/a)),l=new Float32Array(i);for(let r=0;r<i;r+=1){let o=r*a,s=Math.floor(o),c=Math.min(s+1,e.length-1),d=o-s;l[r]=e[s]*(1-d)+e[c]*d}return l}function Rx(e,t=16e3){let l=e.length*2,r=new ArrayBuffer(44+l),o=new DataView(r),s=(d,h)=>{for(let u=0;u<h.length;u+=1)o.setUint8(d+u,h.charCodeAt(u))};s(0,"RIFF"),o.setUint32(4,36+l,!0),s(8,"WAVE"),s(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,1,!0),o.setUint32(24,t,!0),o.setUint32(28,t*1*2,!0),o.setUint16(32,1*2,!0),o.setUint16(34,16,!0),s(36,"data"),o.setUint32(40,l,!0);let c=44;for(let d=0;d<e.length;d+=1){let h=Math.max(-1,Math.min(1,e[d])),u=h<0?Math.round(h*32768):Math.round(h*32767);o.setInt16(c,u,!0),c+=2}return new Uint8Array(r)}function Dx(e){let n=[];for(let a=0;a<e.length;a+=32768){let i=e.subarray(a,Math.min(a+32768,e.length)),l="";for(let r=0;r<i.length;r+=1)l+=String.fromCharCode(i[r]);n.push(l)}return btoa(n.join(""))}function zx(e){let t=0;for(let i of e)t+=i.length;let n=new Float32Array(t),a=0;for(let i of e)n.set(i,a),a+=i.length;return n}async function Dd(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),n=window.AudioContext||window.webkitAudioContext;if(!n){for(let d of t.getTracks())d.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let a=new n;if(a.state==="suspended")try{await a.resume()}catch{}let i=a.createMediaStreamSource(t),l=a.createScriptProcessor(4096,1,1),r=a.createGain();r.gain.value=0;let o=[],s=!0;l.onaudioprocess=d=>{if(!s)return;let h=d.inputBuffer.getChannelData(0),u=new Float32Array(h.length);if(u.set(h),o.push(u),e){let f=0;for(let k=0;k<h.length;k+=1)f+=h[k]*h[k];let w=Math.sqrt(f/Math.max(1,h.length));e(Math.min(1,w*5))}},i.connect(l),l.connect(r),r.connect(a.destination);let c=()=>{s=!1;try{l.disconnect()}catch{}try{i.disconnect()}catch{}try{r.disconnect()}catch{}for(let d of t.getTracks())try{d.stop()}catch{}try{a.close()}catch{}};return{cancel:()=>{c()},stop:async()=>{let d=a.sampleRate||48e3;c();let h=zx(o),u=Mx(h,d,16e3),f=u.length/16e3;if(f<.25)throw new Error("RECORDING_TOO_SHORT");let w=Rx(u,16e3);return{audioBase64:Dx(w),durationSeconds:f,byteLength:w.byteLength}}}}var Ae=me(je(),1);function Xv(){if(typeof globalThis>"u")return null;let e=globalThis.DSHApp;return e?.stt&&typeof e.stt.recordStart=="function"&&typeof e.stt.recordStop=="function"?e.stt:null}var Zv=320,Ox=2800;function hr({ctx:e,t,speechAvailable:n,disabled:a=!1,compact:i=!1,mode:l="hybrid",transcribeAudioOverride:r,onTranscript:o}){let[s,c]=(0,be.useState)("idle"),[d,h]=(0,be.useState)("hold"),[u,f]=(0,be.useState)(0),[w,k]=(0,be.useState)(0),[R,m]=(0,be.useState)(null),[g,p]=(0,be.useState)(0),v=(0,be.useRef)(null),b=(0,be.useRef)("idle"),C=(0,be.useRef)("hold"),N=(0,be.useRef)(0),E=(0,be.useRef)("none"),V=(0,be.useRef)(null),A=(0,be.useRef)(null),Z=(0,be.useRef)(0);b.current=s,C.current=d,(0,be.useEffect)(()=>{if(e)return ss(e,()=>p(L=>L+1))},[e]);let j=!!Xv(),_=n&&(!!r||(e?Vv(e):!1))||j,K=(0,be.useCallback)(()=>{V.current!==null&&(window.clearInterval(V.current),V.current=null)},[]),D=(0,be.useCallback)(()=>{A.current!==null&&(window.clearTimeout(A.current),A.current=null)},[]),B=(0,be.useCallback)((L,le)=>{D(),m({short:L,detail:le||L}),c("error"),A.current=window.setTimeout(()=>{m(null),c(re=>re==="error"?"idle":re)},Ox)},[D]),G=(0,be.useCallback)(L=>{L&&(L.kind==="browser"?L.session.cancel():(L.pollTimer!==null&&window.clearInterval(L.pollTimer),L.api.recordCancel?.().catch(()=>{})))},[]);(0,be.useEffect)(()=>()=>{K(),D(),G(v.current),v.current=null},[G,K,D]);let $=(0,be.useCallback)(async()=>{K();let L=v.current;if(v.current=null,!L){c("idle"),k(0),f(0);return}c("transcribing"),f(0);try{let le="";if(L.kind==="helper"){L.pollTimer!==null&&window.clearInterval(L.pollTimer);let re=await L.api.recordStop({transcribe:!0});typeof re?.text=="string"&&re.text.trim()?le=re.text.trim():typeof re?.wavBase64=="string"&&re.wavBase64&&(le=r?await r(re.wavBase64):e?await Nd(e,re.wavBase64):"")}else{let re=await L.session.stop();le=r?await r(re.audioBase64):e?await Nd(e,re.audioBase64):""}le?(m(null),c("idle"),o(le)):B(t("voiceEmptyResult"))}catch(le){let re=le instanceof Error?le.message:String(le);re==="RECORDING_TOO_SHORT"?B(t("voiceTooShort")):re==="SPEECH_UNAVAILABLE"?B(t("voiceUnavailable")):B(t("voiceErrorShort"),Ut(t,"voiceError",{error:re}))}finally{k(0)}},[K,e,o,B,t,r]),I=(0,be.useCallback)(()=>{K(),D(),b.current==="starting"&&(E.current="cancel"),G(v.current),v.current=null,m(null),c("idle"),f(0),k(0)},[G,D,K]),ie=(0,be.useCallback)(async L=>{if(!(a||!_)&&!(b.current!=="idle"&&b.current!=="error")){D(),m(null),f(0),k(0),h(L),C.current=L,E.current="none",N.current=Date.now(),c("starting");try{let le,re=Xv();if(re)try{await re.recordStart();let H=typeof re.recordLevel=="function"?window.setInterval(()=>{re.recordLevel?.().then(ee=>{typeof ee?.level=="number"&&f(ee.level)}).catch(()=>{})},120):null;le={kind:"helper",api:re,pollTimer:H}}catch{le={kind:"browser",session:await Dd(ee=>f(ee))}}else le={kind:"browser",session:await Dd(ee=>f(ee))};let Ft=E.current;if(E.current="none",Ft==="cancel"){G(le),c("idle");return}if(v.current=le,Z.current=Date.now(),Ft==="finish"){await $();return}Ft==="lock"&&(h("locked"),C.current="locked"),c("recording"),K(),V.current=window.setInterval(()=>{k((Date.now()-Z.current)/1e3)},100)}catch(le){E.current="none";let re=le instanceof Error?le.message:String(le);/Permission|NotAllowed|denied/i.test(re)?B(t("voicePermissionDenied"),re):B(t("voiceErrorShort"),Ut(t,"voiceError",{error:re}))}}},[G,_,D,K,a,$,B,t]);(0,be.useEffect)(()=>{if(s!=="recording"||d!=="locked")return;let L=le=>{le.key==="Escape"&&(le.preventDefault(),I())};return window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)},[s,d,I]);let Q=(0,be.useCallback)(L=>{if(!(L.button!==0&&L.pointerType==="mouse")&&(L.preventDefault(),!(a||!_||b.current==="transcribing"))){if(b.current==="recording"&&C.current==="locked"){$();return}if(b.current==="starting"&&C.current==="locked"){I();return}if(l==="toggle"){ie("locked");return}try{L.currentTarget.setPointerCapture(L.pointerId)}catch{}ie("hold")}},[ie,I,_,a,$,l]),z=(0,be.useCallback)(L=>{try{L.currentTarget.hasPointerCapture(L.pointerId)&&L.currentTarget.releasePointerCapture(L.pointerId)}catch{}if(l==="toggle"||C.current==="locked")return;let le=Date.now()-N.current;if(b.current==="starting"){l==="hybrid"&&le<Zv?(E.current="lock",h("locked"),C.current="locked"):E.current="cancel";return}b.current==="recording"&&(l==="hybrid"&&le<Zv?(h("locked"),C.current="locked"):$())},[$,l]),U=(0,be.useCallback)(L=>{if(L.key==="Escape"&&(b.current==="recording"||b.current==="starting")){L.preventDefault(),I();return}(L.key===" "||L.key==="Enter")&&!L.repeat&&(L.preventDefault(),b.current==="recording"?$():(b.current==="idle"||b.current==="error")&&ie(l==="hold"?"hold":"locked"))},[ie,I,$,l]),ae=(0,be.useCallback)(L=>{l==="hold"&&(L.key===" "||L.key==="Enter")&&(L.preventDefault(),b.current==="recording"&&$())},[$,l]),ce=t(l==="hold"?"voiceHoldOnlyLabel":l==="toggle"?"voiceToggleOnlyLabel":"voiceHoldLabel"),Ye=s==="recording"&&d==="locked",nt=s==="recording"&&d==="hold",Et=_?s==="recording"?Ye?"recording-locked":"recording":s:"unavailable",Qe=_?s==="error"&&R?R.detail:Ye?t("voiceTapStopLabel"):nt?t("voiceReleaseLabel"):l==="hybrid"?t("voiceHybridHint"):ce:t("voiceUnavailable");return(0,Ae.jsxs)("span",{className:i?"dsh-app-center-voice-capsule dsh-app-center-voice-capsule-compact":"dsh-app-center-voice-capsule","data-state":Et,title:Qe,children:[(0,Ae.jsx)("button",{type:"button",className:"dsh-app-center-voice-main",disabled:a||!_||s==="transcribing","aria-label":Qe,"aria-pressed":s==="recording",onPointerDown:Q,onPointerUp:z,onPointerCancel:()=>{C.current!=="locked"&&I()},onKeyDown:U,onKeyUp:ae,children:s==="starting"||s==="transcribing"?(0,Ae.jsxs)(Ae.Fragment,{children:[(0,Ae.jsx)($n,{size:13}),(0,Ae.jsx)("span",{className:"dsh-app-center-voice-text",children:t(s==="starting"?"voiceStartingLabel":"voiceTranscribing")})]}):s==="recording"?(0,Ae.jsxs)(Ae.Fragment,{children:[Ye?(0,Ae.jsx)("span",{className:"dsh-app-center-voice-stop-dot","aria-hidden":"true",children:(0,Ae.jsx)(_v,{size:9})}):(0,Ae.jsx)("span",{className:"dsh-app-center-voice-rec-dot","aria-hidden":"true"}),(0,Ae.jsx)("span",{className:"dsh-app-center-voice-bars","aria-hidden":"true",children:[.55,.95,.72,1,.6].map((L,le)=>{let re=Math.round(4+Math.min(1,u*L+.14)*10);return(0,Ae.jsx)("span",{className:"dsh-app-center-voice-bar",style:{height:`${re}px`}},le)})}),(0,Ae.jsxs)("span",{className:"dsh-app-center-voice-timer dsh-app-center-num",children:[w.toFixed(1),"s"]}),(0,Ae.jsx)("span",{className:"dsh-app-center-voice-hint",children:t(Ye?"voiceTapStopLabel":"voiceReleaseLabel")})]}):s==="error"&&R?(0,Ae.jsxs)(Ae.Fragment,{children:[(0,Ae.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Ae.jsx)("circle",{cx:"8",cy:"8",r:"6"}),(0,Ae.jsx)("path",{d:"M8 5v3.5M8 11h.01"})]}),(0,Ae.jsx)("span",{className:"dsh-app-center-voice-text",role:"alert",children:R.short})]}):(0,Ae.jsxs)(Ae.Fragment,{children:[(0,Ae.jsx)(Bv,{size:14}),(0,Ae.jsx)("span",{className:"dsh-app-center-voice-text",children:_?ce:t("voiceUnavailable")})]})}),Ye&&(0,Ae.jsx)("button",{type:"button",className:"dsh-app-center-voice-cancel","aria-label":t("voiceCancelLabel"),title:t("voiceCancelLabel"),onClick:L=>{L.stopPropagation(),I()},children:(0,Ae.jsx)(os,{size:11})})]})}var bn=me(je(),1);function _x(e){return e?{phase:e.phase==="tool"||e.phase==="subagent"?e.phase:"thinking",toolName:e.toolName,detail:e.detail,activeSubagents:e.activeSubagents,recentActions:e.recentActions}:null}function Fv({ctx:e,t,sessionId:n,appName:a,initialPrompt:i,isRunning:l,isCompleted:r,elapsedSec:o,lastError:s,notice:c,lastAssistantText:d,fallbackNarrative:h,liveActivity:u,fallbackTimeline:f,approvalNode:w,askNode:k,compactMode:R=!1,steerText:m,sendingSteer:g,stopping:p,speechAvailable:v=!1,transcribeAudioOverride:b,onSteerChange:C,onSendSteer:N,onStop:E,selectedModel:V,onModelChange:A,loadCatalogOverride:Z,selectModelOverride:j,launching:_=!1,onLaunchBuiltApp:K,onOpenAppDetail:D}){let B=(0,Kv.useMemo)(()=>t("cancel")==="Cancel"?"en":"zh",[t]),G=l&&!k&&!w,$=(d??"").trim(),I=z=>{let U=m.trim();C(U?`${U} ${z}`:z)},ie=e?(0,bn.jsx)(Rd,{ctx:e,t,sessionId:n,running:l,fallbackTimeline:f,suppressEmptyWorkingPill:G||!!$}):f!=null?(0,bn.jsx)(Rd,{ctx:{},t,sessionId:n,running:l,fallbackTimeline:f,suppressEmptyWorkingPill:!0}):null,Q=(0,bn.jsxs)(bn.Fragment,{children:[(0,bn.jsx)(Gv,{ctx:e,t,sessionId:n,value:V,compact:!0,disabled:g,onChange:A,loadCatalogOverride:Z,selectModelOverride:j}),(e||b)&&(0,bn.jsx)(hr,{ctx:e,t,speechAvailable:v,variant:"pill",compact:!0,disabled:g,transcribeAudioOverride:b,onTranscript:I})]});return(0,bn.jsx)("div",{className:R?"dsh-app-center-build-container dsh-app-center-build-container-compact":"dsh-app-center-build-container",children:(0,bn.jsx)(zv,{mode:"build",locale:B,compactMode:R,showHeader:!1,appName:a,initialPrompt:i,lastAssistantText:d,fallbackNarrative:h,liveActivity:_x(u),customTimelineNode:ie,approvalNode:w,askNode:k,isRunning:l,isCompleted:r,elapsedSec:o,lastError:s,notice:c,launching:_,onLaunchBuiltApp:K,onOpenAppDetail:D,completionTitle:a||t("studioCompletionTitle"),completionDescription:t("studioCompletionDesc"),showComposer:!0,showVoice:!1,inputValue:m,onInputChange:C,onSend:()=>N(),onStop:E,sending:g,stopping:p,placeholder:t("studioSteerPlaceholder"),composerTrailing:Q})})}var Jv=`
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
.dsh-app-center-page .dui-ai-turn { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.dsh-app-center-page .dui-ai-prose { margin: 0; font-size: var(--dsh-content-font-size, 14px); line-height: 24px; color: var(--dui-ink-2); }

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
  gap: 7px;
  height: 28px;
  padding: 0 11px;
  border-radius: 999px;
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
  font-size: 12.5px;
  align-self: flex-start;
}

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

.dsh-app-center-page .dui-step-wrap { display: flex; flex-direction: column; gap: 8px; }
.dsh-app-center-page .dui-step-overview { display: flex; flex-direction: column; gap: 6px; }
.dsh-app-center-page .dui-step-overview-top,
.dsh-app-center-page .dui-step-overview-toggle { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; color: var(--dui-ink-3); border: 0; background: transparent; padding: 2px 0; font: inherit; cursor: pointer; }
.dsh-app-center-page .dui-step-overview-left { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-app-center-page .dui-step-plan-title { font-weight: 500; color: var(--dui-ink-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-progress-track { position: relative; height: 4px; border-radius: 999px; background: var(--dui-bg-subtle); display: flex; overflow: hidden; }
.dsh-app-center-page .dui-progress-seg { height: 100%; transition: width var(--dui-dur) var(--dui-ease); }
.dsh-app-center-page .dui-progress-seg[data-part='done'] { background: var(--dui-success); }
.dsh-app-center-page .dui-progress-seg[data-part='active'] { background: var(--dui-accent); }
.dsh-app-center-page .dui-progress-seg[data-part='blocked'] { background: var(--dui-danger); }
.dsh-app-center-page .dui-step-list,
.dsh-app-center-page .dui-step-group { display: flex; flex-direction: column; gap: 2px; }
.dsh-app-center-page .dui-step-row { display: flex; align-items: flex-start; gap: 8px; padding: 6px 8px; border-radius: var(--dui-radius-sm); }
.dsh-app-center-page .dui-step-row-btn { width: 100%; appearance: none; border: 0; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.dsh-app-center-page .dui-step-row[data-status='active'] { background: var(--dui-accent-soft); }
.dsh-app-center-page .dui-step-icon { width: 17px; height: 17px; margin-top: 1px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; flex: none; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-step-icon[data-status='done'] { background: var(--dui-success-soft); color: var(--dui-success); }
.dsh-app-center-page .dui-step-icon[data-status='active'] { color: var(--dui-accent); }
.dsh-app-center-page .dui-step-content { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dsh-app-center-page .dui-step-primary { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-app-center-page .dui-step-title { font-size: 13px; color: var(--dui-ink-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-step-title-strong { font-weight: 500; color: var(--dui-ink-1); }
.dsh-app-center-page .dui-step-meta { margin-left: auto; display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; color: var(--dui-ink-3); flex: none; }
.dsh-app-center-page .dui-step-note { font-size: 12px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-step-caret { display: inline-flex; align-items: center; transition: transform var(--dui-dur) var(--dui-ease); }
.dsh-app-center-page .dui-step-caret[data-open='true'] { transform: rotate(90deg); }
.dsh-app-center-page .dui-step-children { padding-left: 20px; display: flex; flex-direction: column; gap: 2px; }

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
}
`;var Be=me(Ht(),1);var S=me(je(),1),zd=900;function Od(e,t){if(typeof t=="string"&&t.trim().length>0)return t;if(typeof e?.html=="string"&&e.html.trim().length>0)return e.html}function _d(e,t){if(typeof t=="string"&&t.trim().length>0)return t.trim();if(typeof e?.path=="string"&&e.path.trim().length>0)return e.path.trim()}function Wv({html:e,title:t,variant:n="card",fitMode:a="fit"}){let i=(0,Be.useRef)(null),[l,r]=(0,Be.useState)({width:0,height:0});(0,Be.useEffect)(()=>{let h=i.current;if(!h)return;let u=()=>{let f=h.getBoundingClientRect();r(w=>Math.abs(w.width-f.width)<1&&Math.abs(w.height-f.height)<1?w:{width:f.width,height:f.height})};if(u(),typeof ResizeObserver=="function"){let f=new ResizeObserver(u);return f.observe(h),()=>f.disconnect()}return window.addEventListener("resize",u),()=>window.removeEventListener("resize",u)},[]);let o=a==="fit"&&l.width>0&&l.width<zd,s=o?l.width/zd:1,c=o?{width:`${zd}px`,height:`${Math.max(240,Math.ceil((l.height||240)/s))}px`,transform:`scale(${s})`}:{width:"100%",height:"100%"},d=["dsh-app-center-scaled-viewport",n==="tall"?"dsh-app-center-scaled-viewport-tall":"",n==="compare"?"dsh-app-center-scaled-viewport-compare":""].filter(Boolean).join(" ");return(0,S.jsx)("div",{ref:i,className:d,"data-mode":a,children:(0,S.jsx)("iframe",{className:"dsh-app-center-scaled-iframe",style:c,sandbox:"allow-scripts",srcDoc:e,title:t})})}function us({t:e,title:t,state:n,tall:a=!1,onZoom:i}){return(0,S.jsxs)("div",{className:"dsh-app-center-visual-frame-box",onClick:l=>l.stopPropagation(),children:[(0,S.jsxs)("div",{className:"dsh-app-center-visual-frame-toolbar",children:[(0,S.jsx)("span",{children:t}),n?.status==="ready"&&n.html&&(0,S.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",onClick:l=>{l.stopPropagation(),i(t,n.html)},children:[(0,S.jsx)(dr,{size:12}),(0,S.jsx)("span",{children:e("askZoomIn")})]})]}),!n||n.status==="loading"?(0,S.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:e("askLoadingVisual")}):n.status==="error"||!n.html?(0,S.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:Ut(e,"askVisualLoadError",{error:n.error??"empty"})}):(0,S.jsx)(Wv,{html:n.html,title:t,variant:a?"tall":"card",fitMode:"fit"})]})}function $v({ctx:e,t,ask:n,appId:a,speechAvailable:i,loadVisualOverride:l,transcribeAudioOverride:r,onSubmitted:o}){let[s,c]=(0,Be.useState)(0),[d,h]=(0,Be.useState)(0),[u,f]=(0,Be.useState)({}),[w,k]=(0,Be.useState)({}),[R,m]=(0,Be.useState)({}),[g,p]=(0,Be.useState)(!1),[v,b]=(0,Be.useState)(null),[C,N]=(0,Be.useState)(null),E=(0,Be.useId)(),V=(0,Be.useRef)(null);(0,Be.useEffect)(()=>{let y=V.current;if(y){if(C){if(!y.open&&typeof y.showModal=="function")try{y.showModal()}catch{}}else if(y.open&&typeof y.close=="function")try{y.close()}catch{}}},[C]),(0,Be.useEffect)(()=>{c(0),h(0),f({}),k({}),p(!1),b(null),N(null)},[n.key]),(0,Be.useEffect)(()=>{h(0),N(null)},[s]),(0,Be.useEffect)(()=>{if(!C)return;let y=O=>{O.key==="Escape"&&(O.preventDefault(),N(null))};return window.addEventListener("keydown",y),()=>window.removeEventListener("keydown",y)},[C]);let A=(0,Be.useMemo)(()=>{let y=new Set;for(let O of n.questions){let P=O.html,J=Od(O.visual,P),Le=_d(O.visual,O.visualPath);!J&&Le&&y.add(Le);for(let at of O.options??[]){let fe=at.html,Te=Od(at.visual,fe),pt=_d(at.visual,at.visualPath);!Te&&pt&&y.add(pt)}}return[...y]},[n]);(0,Be.useEffect)(()=>{let y=!1;for(let O of A)m(J=>J[O]?J:{...J,[O]:{status:"loading"}}),(l?l(O).then(J=>({html:J})):e?fr(e,"readVisualFile",{sessionId:n.sessionId,...a?{appId:a}:{},visualPath:O}):Promise.reject(new Error("Visual loader unavailable"))).then(J=>{y||m(Le=>({...Le,[O]:{status:"ready",html:J.html}}))}).catch(J=>{if(y)return;let Le=J instanceof Error?J.message:String(J);m(at=>({...at,[O]:{status:"error",error:Le}}))});return()=>{y=!0}},[e,n.sessionId,a,l,A]);let Z=(0,Be.useCallback)((y,O,P)=>{let J=Od(y,P);if(J)return{status:"ready",html:J};if(y?.error)return{status:"error",error:y.error};let Le=_d(y,O);if(Le)return R[Le]??{status:"loading"}},[R]),j=n.questions,_=j[s]??j[0];if(!_)return null;let K=u[_.id]??[],D=w[_.id]??"",B=!!_.multiSelect,G=y=>{b(null),f(O=>{let P=O[_.id]??[];if(B){let J=P.includes(y);return{...O,[_.id]:J?P.filter(Le=>Le!==y):[...P,y]}}return{...O,[_.id]:[y]}})},$=y=>{b(null),k(O=>({...O,[_.id]:y}))},I=y=>{b(null),k(O=>{let P=(O[_.id]??"").trim();return{...O,[_.id]:P?`${P} ${y}`:y}})},ie=_.html,Q=Z(_.visual,_.visualPath,ie),z=_.options??[],U=z.map(y=>Z(y.visual,y.visualPath,y.html)),ae=U.some(y=>y!==void 0),ce=z.map((y,O)=>({opt:y,state:U[O]})).filter(y=>y.state!==void 0),Ye=Q!==void 0||ae,nt=K.length>0||D.trim().length>0||z.length===0,Et=async()=>{if(!nt){b(t("askSelectRequired"));return}p(!0),b(null);try{let y=j.map(O=>{let P=u[O.id]??[],J=(w[O.id]??"").trim();return{id:O.id,selected:P,...J?{custom:J}:{}}});n.resolve({answers:y}),o?.()}catch(y){let O=y instanceof Error?y.message:String(y);b(Ut(t,"askSubmitError",{error:O})),p(!1)}},Qe=()=>{if(!g){p(!0),b(null);try{let y=t("askLetAiDecidePayload"),O=j.map(P=>({id:P.id,selected:[],custom:y}));n.resolve({answers:O}),o?.()}catch(y){let O=y instanceof Error?y.message:String(y);b(Ut(t,"askSubmitError",{error:O})),p(!1)}}},Ze=(0,Be.useMemo)(()=>{let y=[];return Q!==void 0&&y.push({id:"question-visual",title:_.header||_.question,state:Q}),z.forEach((O,P)=>{let J=U[P];J!==void 0&&y.push({id:`option-${P}`,title:O.label,optionLabel:O.label,optionIndex:P,state:J})}),y},[_.header,_.question,z,U,Q]),L=(y,O="single")=>{let P=ae&&Ze.some(Le=>Le.id===`option-${d}`)?`option-${d}`:Ze[0]?.id,J=y||P;J&&N({activeId:J,mode:O,fitMode:"fit"})},le=(y,O)=>{let P=`option-${O}`;Ze.some(J=>J.id===P)&&(h(O),N(J=>J?{...J,activeId:P}:null)),G(y.label)},re=()=>(0,S.jsx)("div",{className:ae?"dsh-app-center-ask-option-grid":"dsh-app-center-ask-option-list",children:z.map((y,O)=>{let P=K.includes(y.label),J=U[O];return(0,S.jsxs)("div",{role:B?"checkbox":"radio","aria-checked":P,tabIndex:0,className:"dsh-app-center-ask-option-card","data-selected":P?"true":void 0,onClick:()=>G(y.label),onKeyDown:Le=>{(Le.key==="Enter"||Le.key===" ")&&(Le.preventDefault(),G(y.label))},children:[(0,S.jsxs)("div",{className:"dsh-app-center-ask-option-head",children:[(0,S.jsxs)("div",{children:[(0,S.jsx)("div",{className:"dsh-app-center-ask-option-label",children:y.label}),y.description&&(0,S.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:y.description})]}),(0,S.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":B?"true":void 0,"data-selected":P?"true":void 0,"aria-hidden":"true",children:P&&(0,S.jsx)(un,{size:11})})]}),J&&(0,S.jsx)(us,{t,title:y.label,state:J,onZoom:()=>L(`option-${O}`,"single")})]},y.label)})}),Ft=ae?"tabs":_.visualLayout==="split"||Q!==void 0?"split":"grid",H=()=>{let y=Math.min(d,Math.max(0,z.length-1)),O=z[y],P=U[y];return O?(0,S.jsxs)("div",{className:"dsh-app-center-ask-option-list",children:[(0,S.jsx)("div",{className:"dsh-app-center-tabstrip",role:"tablist",children:z.map((J,Le)=>{let at=K.includes(J.label);return(0,S.jsxs)("button",{type:"button",role:"tab","aria-selected":Le===y,className:"dsh-app-center-tab","data-selected":at?"true":void 0,onClick:()=>{h(Le),B||G(J.label)},children:[B&&(0,S.jsx)("span",{role:"checkbox","aria-checked":at,className:"dsh-app-center-ask-check","data-multi":"true","data-selected":at?"true":void 0,onClick:fe=>{fe.stopPropagation(),h(Le),G(J.label)},children:at&&(0,S.jsx)(un,{size:10})}),(0,S.jsx)("span",{children:J.label}),!B&&at&&(0,S.jsx)(un,{size:11})]},J.label)})}),O.description&&(0,S.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:O.description}),P&&(0,S.jsx)(us,{t,title:O.label,state:P,tall:!0,onZoom:()=>L(`option-${y}`,"single")})]}):null},ee=C?Ze.find(y=>y.id===C.activeId)??Ze[0]:void 0;return(0,S.jsxs)("section",{className:"dsh-app-center-ask-section","aria-live":"polite",children:[(0,S.jsxs)("div",{className:"dsh-app-center-ask-meta-row",children:[(0,S.jsxs)("div",{className:"dsh-app-center-chip-row",children:[(0,S.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:_.header||t("askNeedConfirm")}),Ye&&(0,S.jsx)("span",{className:"dsh-app-center-pill",children:t("askVisualBadge")}),(0,S.jsx)("span",{className:"dsh-app-center-pill",children:t(B?"askMultiSelectHint":"askSingleSelectHint")})]}),(0,S.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[Ze.length>0&&(0,S.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>L(void 0,"single"),children:[(0,S.jsx)(dr,{size:12}),(0,S.jsx)("span",{children:t("askZoomIn")})]}),ce.length>=2&&(0,S.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>L(void 0,"compare"),children:[(0,S.jsx)(dr,{size:12}),(0,S.jsx)("span",{children:t("askCompareAll")})]}),j.length>1&&(0,S.jsx)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:Ut(t,"askStepProgress",{current:s+1,total:j.length})})]})]}),(0,S.jsxs)("div",{className:"dsh-app-center-ask-title-block",children:[(0,S.jsx)("h2",{className:"dsh-app-center-ask-question",children:_.question}),_.detail&&(0,S.jsx)("p",{className:"dsh-app-center-ask-detail",children:_.detail})]}),Ze.length>0&&(0,S.jsxs)("div",{className:"dsh-app-center-ask-narrow-bar",children:[(0,S.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",style:{flex:"1 1 auto"},onClick:()=>L(void 0,"single"),children:[(0,S.jsx)(dr,{size:12}),(0,S.jsx)("span",{children:t("askOpenFullscreen")})]}),ce.length>=2&&(0,S.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",onClick:()=>L(void 0,"compare"),children:(0,S.jsx)("span",{children:t("askCompareAll")})})]}),Ft==="tabs"?H():Ft==="split"&&Q?(0,S.jsxs)("div",{className:"dsh-app-center-ask-split",children:[(0,S.jsx)(us,{t,title:_.header||t("askZoomTitle"),state:Q,tall:!0,onZoom:()=>L("question-visual","single")}),re()]}):(0,S.jsxs)(S.Fragment,{children:[Q&&(0,S.jsx)(us,{t,title:_.header||t("askZoomTitle"),state:Q,tall:!0,onZoom:()=>L("question-visual","single")}),z.length>0&&re()]}),(0,S.jsxs)("div",{className:"dsh-app-center-ask-custom-row",children:[(0,S.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:D,placeholder:t("askCustomPlaceholder"),onChange:y=>$(y.target.value)}),(e||r)&&(0,S.jsx)(hr,{ctx:e,t,speechAvailable:i,compact:!0,disabled:g,transcribeAudioOverride:r,onTranscript:I})]}),v&&(0,S.jsx)("p",{className:"dsh-app-center-notice","data-kind":"error",role:"alert",children:v}),(0,S.jsxs)("div",{className:"dsh-app-center-ask-footer",children:[(0,S.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[j.length>1&&s>0&&(0,S.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",disabled:g,onClick:()=>c(y=>Math.max(0,y-1)),children:t("askPrev")}),(0,S.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:g,onClick:Qe,children:t("askLetAiDecide")})]}),(0,S.jsx)("div",{className:"dsh-app-center-ask-nav",children:j.length>1&&s<j.length-1?(0,S.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!nt,onClick:()=>c(y=>Math.min(j.length-1,y+1)),children:t("askNext")}):(0,S.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:g||!nt,onClick:()=>void Et(),children:t(g?"askSubmitting":"askSubmit")})})]}),C&&ee&&(0,S.jsxs)("dialog",{ref:V,className:"dsh-app-center-fs-overlay","aria-modal":"true","aria-labelledby":E,onCancel:y=>{y.preventDefault(),N(null)},children:[(0,S.jsxs)("div",{className:"dsh-app-center-fs-header",children:[(0,S.jsxs)("div",{className:"dsh-app-center-fs-title-group",children:[(0,S.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:t("askVisualBadge")}),(0,S.jsx)("h3",{id:E,className:"dsh-app-center-fs-title",title:_.question,children:_.question}),j.length>1&&(0,S.jsxs)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:[s+1," / ",j.length]})]}),(0,S.jsxs)("div",{className:"dsh-app-center-dialog-header-actions",children:[C.mode==="compare"&&(0,S.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>N(y=>y?{...y,fitMode:y.fitMode==="fit"?"actual":"fit"}:null),children:C.fitMode==="fit"?t("askCompareActual"):t("askCompareFit")}),Ze.length>1&&(0,S.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>N(y=>y?{...y,mode:y.mode==="compare"?"single":"compare"}:null),children:C.mode==="compare"?t("askSingleView"):t("askCompareAll")}),(0,S.jsx)("button",{type:"button",className:"dsh-app-center-icon-button","aria-label":t("dialogClose"),title:t("dialogClose"),onClick:()=>N(null),children:(0,S.jsx)(os,{size:16})})]})]}),C.mode==="compare"?(0,S.jsx)("div",{className:ce.length<=3?"dsh-app-center-compare-body dsh-app-center-compare-body-fill":"dsh-app-center-compare-body",children:(0,S.jsx)("div",{className:ce.length<=3?"dsh-app-center-compare-grid dsh-app-center-compare-grid-fill":"dsh-app-center-compare-grid",style:{"--compare-cols":String(Math.max(1,Math.min(ce.length,3)))},children:ce.map(({opt:y,state:O})=>{let P=K.includes(y.label);return(0,S.jsxs)("div",{className:"dsh-app-center-compare-pane","data-selected":P?"true":void 0,children:[(0,S.jsxs)("div",{className:"dsh-app-center-compare-head",children:[(0,S.jsx)("span",{className:"dsh-app-center-compare-title",title:y.label,children:y.label}),(0,S.jsxs)("button",{type:"button",className:P?"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm":"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>G(y.label),children:[P&&(0,S.jsx)(un,{size:11}),(0,S.jsx)("span",{children:t(P?"askSelectedOption":"askSelectThisOption")})]})]}),!O||O.status==="loading"?(0,S.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:t("askLoadingVisual")}):O.status==="error"||!O.html?(0,S.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:Ut(t,"askVisualLoadError",{error:O.error??"empty"})}):(0,S.jsx)(Wv,{html:O.html,title:y.label,variant:"compare",fitMode:C.fitMode})]},y.label)})})}):(0,S.jsxs)("div",{className:"dsh-app-center-fs-single",children:[z.length>0&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("div",{className:"dsh-app-center-fs-top-strip",role:B?"group":"radiogroup",children:z.map((y,O)=>{let P=K.includes(y.label),J=ee.id===`option-${O}`;return(0,S.jsxs)("button",{type:"button",role:B?"checkbox":"radio","aria-checked":P,className:"dsh-app-center-fs-top-btn","data-viewing":J?"true":void 0,"data-selected":P?"true":void 0,onClick:()=>le(y,O),children:[(0,S.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":B?"true":void 0,"data-selected":P?"true":void 0,"aria-hidden":"true",children:P&&(0,S.jsx)(un,{size:10})}),(0,S.jsx)("span",{className:"dsh-app-center-fs-top-label",children:y.label}),P&&(0,S.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]},`fs-top-${y.label}`)})}),(0,S.jsxs)("aside",{className:"dsh-app-center-fs-sidebar","aria-label":t("askOptionsHeading"),children:[(0,S.jsxs)("div",{className:"dsh-app-center-fs-sidebar-head",children:[(0,S.jsx)("span",{children:t("askOptionsHeading")}),(0,S.jsx)("span",{className:"dsh-app-center-num",children:z.length})]}),_.detail&&(0,S.jsx)("p",{className:"dsh-app-center-fs-sidebar-detail",children:_.detail}),(0,S.jsx)("div",{className:"dsh-app-center-fs-option-list",role:B?"group":"radiogroup",children:z.map((y,O)=>{let P=K.includes(y.label),J=ee.id===`option-${O}`;return(0,S.jsxs)("button",{type:"button",role:B?"checkbox":"radio","aria-checked":P,className:"dsh-app-center-fs-option-card","data-viewing":J?"true":void 0,"data-selected":P?"true":void 0,onClick:()=>le(y,O),children:[(0,S.jsxs)("div",{className:"dsh-app-center-fs-option-top",children:[(0,S.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":B?"true":void 0,"data-selected":P?"true":void 0,"aria-hidden":"true",children:P&&(0,S.jsx)(un,{size:10})}),(0,S.jsx)("span",{className:"dsh-app-center-fs-option-title",children:y.label}),P&&(0,S.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]}),y.description&&(0,S.jsx)("p",{className:"dsh-app-center-fs-option-desc",children:y.description})]},`fs-side-${y.label}`)})})]})]}),(0,S.jsx)("div",{className:"dsh-app-center-fs-stage",children:ee.state.status==="ready"&&ee.state.html?(0,S.jsx)("iframe",{className:"dsh-app-center-lightbox-iframe",sandbox:"allow-scripts",srcDoc:ee.state.html,title:ee.title}):(0,S.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:ee.state.status==="error"?Ut(t,"askVisualLoadError",{error:ee.state.error??"empty"}):t("askLoadingVisual")})})]}),(0,S.jsxs)("div",{className:"dsh-app-center-fs-footer",children:[(0,S.jsxs)("div",{className:"dsh-app-center-ask-custom-row",style:{flex:"1 1 220px"},children:[(0,S.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:D,placeholder:t("askCustomPlaceholder"),onChange:y=>$(y.target.value)}),(e||r)&&(0,S.jsx)(hr,{ctx:e,t,speechAvailable:i,compact:!0,disabled:g,transcribeAudioOverride:r,onTranscript:I})]}),(0,S.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[(0,S.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:g,onClick:Qe,children:t("askLetAiDecide")}),j.length>1&&s<j.length-1?(0,S.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!nt,onClick:()=>c(y=>Math.min(j.length-1,y+1)),children:t("askNext")}):(0,S.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:g||!nt,onClick:()=>void Et(),children:t(g?"askSubmitting":"askSubmit")})]})]})]})]})}var ye=me(je(),1);function Bx(e){return e.some(t=>typeof t.visualPath=="string"&&t.visualPath.trim()!==""||t.visual!==void 0?!0:(t.options??[]).some(n=>typeof n.visualPath=="string"&&n.visualPath.trim()!==""||n.visual!==void 0))}var Lx=`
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
`,il=(e,t)=>{let a=Ov[e]??e;return t?a.replace(/\{(\w+)\}/g,(i,l)=>t[l]!==void 0?String(t[l]):`{${l}}`):a};function Ux({cfg:e}){let[t,n]=(0,ge.useState)(e.appName),[a,i]=(0,ge.useState)(void 0),[l,r]=(0,ge.useState)(!0),[o,s]=(0,ge.useState)(!0),[c,d]=(0,ge.useState)(void 0),[h,u]=(0,ge.useState)(null),[f,w]=(0,ge.useState)(void 0),[k,R]=(0,ge.useState)([]),[m,g]=(0,ge.useState)(null),[p,v]=(0,ge.useState)(!1),[b,C]=(0,ge.useState)(null),[N,E]=(0,ge.useState)(0),[V,A]=(0,ge.useState)(""),[Z,j]=(0,ge.useState)(!1),[_,K]=(0,ge.useState)(!1),[D,B]=(0,ge.useState)(null),[G,$]=(0,ge.useState)(null),[I,ie]=(0,ge.useState)(!0),[Q,z]=(0,ge.useState)(!1),U=(0,ge.useRef)(Date.now()),ae=(0,ge.useRef)(!1),ce=(0,ge.useCallback)(async(fe,Te)=>{let pt=new Headers(Te?.headers||{});pt.set("Authorization",`Bearer ${e.token}`),pt.set("X-DSH-App-Id",e.appId),Te?.body&&!pt.has("Content-Type")&&pt.set("Content-Type","application/json");let yn=await fetch(`${e.httpUrl}${fe}`,{...Te,headers:pt}),Re=await yn.json().catch(()=>({}));if(!yn.ok)throw new Error(Re.error||`HTTP ${yn.status}`);return Re},[e]);(0,ge.useEffect)(()=>{if(!l)return;let fe=window.setInterval(()=>{E(Math.max(0,Math.floor((Date.now()-U.current)/1e3)))},1e3);return()=>window.clearInterval(fe)},[l]),(0,ge.useEffect)(()=>{let fe=!1,Te,pt=async()=>{if(fe)return;let yn=l;try{let Re=await ce(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/status`);if(fe)return;let za=!!Re.running;yn=za,r(za),za&&s(!0),typeof Re.appName=="string"&&Re.appName&&n(Re.appName),typeof Re.initialPrompt=="string"&&Re.initialPrompt&&i(Re.initialPrompt),Re.timeline!==void 0&&Re.timeline!==null&&d(Re.timeline),u(Re.liveActivity??null),typeof Re.lastAssistantText=="string"&&Re.lastAssistantText.trim()&&w(Re.lastAssistantText),R(Array.isArray(Re.pendingInput)?Re.pendingInput:[]);let dn=Re.pendingQuestion;dn&&typeof dn.key=="string"&&Array.isArray(dn.questions)&&dn.questions.length>0?g(li=>li?.key===dn.key?li:dn):g(null),typeof Re.speechAvailable=="boolean"&&v(Re.speechAvailable),C(typeof Re.lastError=="string"?Re.lastError:null)}catch{}fe||(Te=window.setTimeout(()=>{pt()},yn?1200:3e3))};return pt(),()=>{fe=!0,Te!==void 0&&window.clearTimeout(Te)}},[ce,e.sessionId]);let Ye=(0,ge.useMemo)(()=>!!(m&&Bx(m.questions)),[m]);(0,ge.useEffect)(()=>{Ye?(Q&&z(!1),ae.current||(ae.current=!0,window.dshBuildPanel?.expandForVisual({minWidth:860,minHeight:660}).catch(()=>{}))):ae.current&&(ae.current=!1,window.dshBuildPanel?.restoreFromVisual().catch(()=>{}))},[Ye,Q]);let nt=(0,ge.useCallback)(async fe=>{let Te=await ce(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/visual?path=${encodeURIComponent(fe)}`);if(typeof Te.html!="string")throw new Error("Empty HTML visual response");return Te.html},[ce,e.sessionId]),Et=(0,ge.useCallback)(async fe=>{let Te=await ce("/v1/app/iterate/stt",{method:"POST",body:JSON.stringify({audioBase64:fe})});return String(Te.text??Te.transcript??Te.value?.text??"").trim()},[ce]),Qe=(0,ge.useMemo)(()=>m?{key:m.key,sessionId:e.sessionId,questions:m.questions,resolve:fe=>{ce(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({answers:fe.answers,callId:m.callId})}).then(()=>{g(null),r(!0),s(!0)}).catch(Te=>{B({kind:"error",text:Te instanceof Error?Te.message:String(Te)})})},reject:()=>{ce(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({cancel:!0,callId:m.callId})}).catch(()=>{}),g(null)}}:null,[m,ce,e.sessionId]),Ze=(0,ge.useCallback)(async()=>(await ce("/v1/agent/model-catalog")).catalog??{default:null,routableProviders:[],groups:[],failures:[]},[ce]),L=(0,ge.useCallback)(async fe=>{await ce(`/v1/agent/sessions/${encodeURIComponent(e.sessionId)}/select-model`,{method:"POST",body:JSON.stringify(fe)})},[ce,e.sessionId]),le=async()=>{let fe=V.trim();if(!(!fe||Z)){j(!0),B(null);try{await ce(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/steer`,{method:"POST",body:JSON.stringify({text:fe,mode:l?"steer":"queue"})}),A(""),U.current=Date.now(),E(0),r(!0),s(!0),B({kind:"status",text:il("studioSteerSent")})}catch(Te){B({kind:"error",text:Te instanceof Error?Te.message:String(Te)})}finally{j(!1)}}},re=async()=>{if(!_){K(!0);try{await ce(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/cancel`,{method:"POST",body:"{}"}),r(!1)}catch{}finally{K(!1)}}},Ft=()=>{let fe=!I;ie(fe),window.dshBuildPanel?.setAlwaysOnTop(fe).catch(()=>{})},H=()=>{let fe=!Q;z(fe),window.dshBuildPanel?.setCollapsed(fe).catch(()=>{})},ee=()=>{window.dshBuildPanel?.openAppCenter({view:"create",sessionId:e.sessionId}).catch(()=>{})},y=!!Qe||k.includes("question"),O=k.includes("approval")||k.includes("other"),P=!l&&!y&&!O&&o&&!b,J=O?(0,ye.jsxs)("div",{className:"dsh-bp-attention-card",role:"alert",children:[(0,ye.jsx)("span",{children:"\u6784\u5EFA\u52A9\u624B\u9700\u8981\u64CD\u4F5C\u6743\u9650\u786E\u8BA4"}),(0,ye.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",onClick:ee,children:(0,ye.jsx)("span",{children:"\u524D\u5F80 APP \u4E2D\u5FC3\u5904\u7406"})})]}):void 0,Le=Qe?(0,ye.jsx)($v,{t:il,ask:Qe,appId:e.appId,speechAvailable:p,loadVisualOverride:nt,transcribeAudioOverride:Et,onSubmitted:()=>{r(!0),s(!0)}}):void 0,at=O?"\u5F85\u5BA1\u6279":y?"\u5F85\u786E\u8BA4":b?"\u5931\u8D25":l?"\u6784\u5EFA\u4E2D":P?"\u5DF2\u5B8C\u6210":"\u5C31\u7EEA";return(0,ye.jsxs)("div",{className:"dsh-app-center-page dsh-bp-root",children:[(0,ye.jsx)("style",{children:Lx+`
`+Jv}),(0,ye.jsxs)("header",{className:"dsh-bp-header","data-dsh-drag":"",children:[(0,ye.jsxs)("div",{className:"dsh-bp-title-group",children:[l&&!y&&!O?(0,ye.jsx)($n,{size:12}):(0,ye.jsx)("span",{className:"dsh-app-center-dot","data-state":y||O?"warn":b?"error":P?"done":"idle"}),(0,ye.jsx)("span",{className:"dsh-bp-title",title:t,children:t}),(0,ye.jsx)("span",{className:"dsh-app-center-pill",children:at})]}),(0,ye.jsxs)("div",{className:"dsh-bp-actions","data-dsh-no-drag":"",children:[(0,ye.jsx)("button",{type:"button",className:"dsh-bp-icon-btn","data-active":I?"true":void 0,title:I?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876","aria-label":I?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876",onClick:Ft,children:(0,ye.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:I?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,ye.jsx)("path",{d:"M5.5 2.25h5l-.65 3.6 1.9 1.9v1.25h-7.5V7.75l1.9-1.9-.65-3.6z"}),(0,ye.jsx)("path",{d:"M8 9v4.75",fill:"none"})]})}),(0,ye.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:Q?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761","aria-label":Q?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761",onClick:H,children:(0,ye.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:Q?(0,ye.jsx)("path",{d:"M4 6l4 4 4-4"}):(0,ye.jsx)("path",{d:"M4 10l4-4 4 4"})})}),(0,ye.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00","aria-label":"\u5728 APP \u4E2D\u5FC3\u6253\u5F00",onClick:ee,children:(0,ye.jsx)(Lv,{size:13})})]})]}),Q?(0,ye.jsxs)("div",{className:"dsh-bp-mini",children:[(0,ye.jsx)("span",{className:"dsh-bp-mini-text",children:f?.split(`
`)[0]||h?.detail||"\u6B63\u5728\u4FEE\u6539\u5E94\u7528\u2026"}),(0,ye.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:H,children:"\u5C55\u5F00"})]}):(0,ye.jsx)("div",{className:"dsh-bp-body",children:(0,ye.jsx)(Fv,{t:il,sessionId:e.sessionId,appId:e.appId,appName:t,initialPrompt:a,isRunning:l,isCompleted:P,elapsedSec:N,lastError:b,notice:D,lastAssistantText:f,fallbackNarrative:il(P?"studioNarrativeDone":l?"studioNarrativeWorking":"studioNarrativeIdle"),liveActivity:h,fallbackTimeline:c,approvalNode:J,askNode:Le,compactMode:!0,steerText:V,sendingSteer:Z,stopping:_,speechAvailable:p,transcribeAudioOverride:Et,onSteerChange:A,onSendSteer:()=>void le(),onStop:()=>void re(),selectedModel:G,onModelChange:$,loadCatalogOverride:Ze,selectModelOverride:L})})]})}var eb=document.getElementById("root"),tb=window.__DSH_BUILD_PANEL_CONFIG__;eb&&tb&&(0,nb.createRoot)(eb).render((0,ye.jsx)(Ux,{cfg:tb}));})();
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

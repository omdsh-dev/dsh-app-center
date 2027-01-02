(()=>{var o1=Object.create;var Of=Object.defineProperty;var n1=Object.getOwnPropertyDescriptor;var l1=Object.getOwnPropertyNames;var s1=Object.getPrototypeOf,d1=Object.prototype.hasOwnProperty;var Oa=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var u1=(e,t,a,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of l1(t))!d1.call(e,r)&&r!==a&&Of(e,r,{get:()=>t[r],enumerable:!(i=n1(t,r))||i.enumerable});return e};var le=(e,t,a)=>(a=e!=null?o1(s1(e)):{},u1(t||!e||!e.__esModule?Of(a,"default",{value:e,enumerable:!0}):a,e));var $f=Oa(ge=>{"use strict";var Qd=Symbol.for("react.transitional.element"),c1=Symbol.for("react.portal"),p1=Symbol.for("react.fragment"),f1=Symbol.for("react.strict_mode"),h1=Symbol.for("react.profiler"),m1=Symbol.for("react.consumer"),g1=Symbol.for("react.context"),x1=Symbol.for("react.forward_ref"),b1=Symbol.for("react.suspense"),v1=Symbol.for("react.memo"),Vf=Symbol.for("react.lazy"),y1=Symbol.for("react.activity"),w1=Symbol.for("react.view_transition"),Uf=Symbol.iterator;function k1(e){return e===null||typeof e!="object"?null:(e=Uf&&e[Uf]||e["@@iterator"],typeof e=="function"?e:null)}var jf={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Wf=Object.assign,Xf={};function Wr(e,t,a){this.props=e,this.context=t,this.refs=Xf,this.updater=a||jf}Wr.prototype.isReactComponent={};Wr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Wr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Kf(){}Kf.prototype=Wr.prototype;function Zd(e,t,a){this.props=e,this.context=t,this.refs=Xf,this.updater=a||jf}var Yd=Zd.prototype=new Kf;Yd.constructor=Zd;Wf(Yd,Wr.prototype);Yd.isPureReactComponent=!0;var qf=Array.isArray;function Kd(){}var Ye={H:null,A:null,T:null,S:null},Qf=Object.prototype.hasOwnProperty;function $d(e,t,a){var i=a.ref;return{$$typeof:Qd,type:e,key:t,ref:i!==void 0?i:null,props:a}}function S1(e,t){return $d(e.type,t,e.props)}function Jd(e){return typeof e=="object"&&e!==null&&e.$$typeof===Qd}function L1(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var _f=/\/+/g;function Xd(e,t){return typeof e=="object"&&e!==null&&e.key!=null?L1(""+e.key):t.toString(36)}function C1(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Kd,Kd):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function jr(e,t,a,i,r){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var n=!1;if(e===null)n=!0;else switch(o){case"bigint":case"string":case"number":n=!0;break;case"object":switch(e.$$typeof){case Qd:case c1:n=!0;break;case Vf:return n=e._init,jr(n(e._payload),t,a,i,r)}}if(n)return r=r(e),n=i===""?"."+Xd(e,0):i,qf(r)?(a="",n!=null&&(a=n.replace(_f,"$&/")+"/"),jr(r,t,a,"",function(p){return p})):r!=null&&(Jd(r)&&(r=S1(r,a+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(_f,"$&/")+"/")+n)),t.push(r)),1;n=0;var l=i===""?".":i+":";if(qf(e))for(var s=0;s<e.length;s++)i=e[s],o=l+Xd(i,s),n+=jr(i,t,a,o,r);else if(s=k1(e),typeof s=="function")for(e=s.call(e),s=0;!(i=e.next()).done;)i=i.value,o=l+Xd(i,s++),n+=jr(i,t,a,o,r);else if(o==="object"){if(typeof e.then=="function")return jr(C1(e),t,a,i,r);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return n}function Cl(e,t,a){if(e==null)return e;var i=[],r=0;return jr(e,i,"","",function(o){return t.call(a,o,r++)}),i}function I1(e){if(e._status===-1){var t=e._result,a=t();a.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,a.status===void 0&&(a.status="fulfilled",a.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,a.status===void 0&&(a.status="rejected",a.reason=i))}),e._status===-1&&(e._status=0,e._result=a)}if(e._status===1)return e._result.default;throw e._result}var Gf=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Zf(e){var t=Ye.T,a={};a.types=t!==null?t.types:null,Ye.T=a;try{var i=e(),r=Ye.S;r!==null&&r(a,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Kd,Gf)}catch(o){Gf(o)}finally{t!==null&&a.types!==null&&(t.types=a.types),Ye.T=t}}function Yf(e){var t=Ye.T;if(t!==null){var a=t.types;a===null?t.types=[e]:a.indexOf(e)===-1&&a.push(e)}else Zf(Yf.bind(null,e))}var A1={map:Cl,forEach:function(e,t,a){Cl(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Cl(e,function(){t++}),t},toArray:function(e){return Cl(e,function(t){return t})||[]},only:function(e){if(!Jd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ge.Activity=y1;ge.Children=A1;ge.Component=Wr;ge.Fragment=p1;ge.Profiler=h1;ge.PureComponent=Zd;ge.StrictMode=f1;ge.Suspense=b1;ge.ViewTransition=w1;ge.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ye;ge.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ye.H.useMemoCache(e)}};ge.addTransitionType=Yf;ge.cache=function(e){return function(){return e.apply(null,arguments)}};ge.cacheSignal=function(){return null};ge.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=Wf({},e.props),r=e.key;if(t!=null)for(o in t.key!==void 0&&(r=""+t.key),t)!Qf.call(t,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&t.ref===void 0||(i[o]=t[o]);var o=arguments.length-2;if(o===1)i.children=a;else if(1<o){for(var n=Array(o),l=0;l<o;l++)n[l]=arguments[l+2];i.children=n}return $d(e.type,r,i)};ge.createContext=function(e){return e={$$typeof:g1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:m1,_context:e},e};ge.createElement=function(e,t,a){var i,r={},o=null;if(t!=null)for(i in t.key!==void 0&&(o=""+t.key),t)Qf.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(r[i]=t[i]);var n=arguments.length-2;if(n===1)r.children=a;else if(1<n){for(var l=Array(n),s=0;s<n;s++)l[s]=arguments[s+2];r.children=l}if(e&&e.defaultProps)for(i in n=e.defaultProps,n)r[i]===void 0&&(r[i]=n[i]);return $d(e,o,r)};ge.createRef=function(){return{current:null}};ge.forwardRef=function(e){return{$$typeof:x1,render:e}};ge.isValidElement=Jd;ge.lazy=function(e){return{$$typeof:Vf,_payload:{_status:-1,_result:e},_init:I1}};ge.memo=function(e,t){return{$$typeof:v1,type:e,compare:t===void 0?null:t}};ge.startTransition=Zf;ge.unstable_useCacheRefresh=function(){return Ye.H.useCacheRefresh()};ge.use=function(e){return Ye.H.use(e)};ge.useActionState=function(e,t,a){return Ye.H.useActionState(e,t,a)};ge.useCallback=function(e,t){return Ye.H.useCallback(e,t)};ge.useContext=function(e){return Ye.H.useContext(e)};ge.useDebugValue=function(){};ge.useDeferredValue=function(e,t){return Ye.H.useDeferredValue(e,t)};ge.useEffect=function(e,t){return Ye.H.useEffect(e,t)};ge.useEffectEvent=function(e){return Ye.H.useEffectEvent(e)};ge.useId=function(){return Ye.H.useId()};ge.useImperativeHandle=function(e,t,a){return Ye.H.useImperativeHandle(e,t,a)};ge.useInsertionEffect=function(e,t){return Ye.H.useInsertionEffect(e,t)};ge.useLayoutEffect=function(e,t){return Ye.H.useLayoutEffect(e,t)};ge.useMemo=function(e,t){return Ye.H.useMemo(e,t)};ge.useOptimistic=function(e,t){return Ye.H.useOptimistic(e,t)};ge.useReducer=function(e,t,a){return Ye.H.useReducer(e,t,a)};ge.useRef=function(e){return Ye.H.useRef(e)};ge.useState=function(e){return Ye.H.useState(e)};ge.useSyncExternalStore=function(e,t,a){return Ye.H.useSyncExternalStore(e,t,a)};ge.useTransition=function(){return Ye.H.useTransition()};ge.version="19.3.1"});var $e=Oa((JL,Jf)=>{"use strict";Jf.exports=$f()});var dh=Oa(rt=>{"use strict";function iu(e,t){var a=e.length;e.push(t);e:for(;0<a;){var i=a-1>>>1,r=e[i];if(0<Il(r,t))e[i]=t,e[a]=r,a=i;else break e}}function Ua(e){return e.length===0?null:e[0]}function Ml(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var i=0,r=e.length,o=r>>>1;i<o;){var n=2*(i+1)-1,l=e[n],s=n+1,p=e[s];if(0>Il(l,a))s<r&&0>Il(p,l)?(e[i]=p,e[s]=a,i=s):(e[i]=l,e[n]=a,i=n);else if(s<r&&0>Il(p,a))e[i]=p,e[s]=a,i=s;else break e}}return t}function Il(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}rt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(eh=performance,rt.unstable_now=function(){return eh.now()}):(eu=Date,th=eu.now(),rt.unstable_now=function(){return eu.now()-th});var eh,eu,th,ni=[],Ci=[],M1=1,xa=null,Nt=3,ru=!1,$o=!1,Jo=!1,ou=!1,rh=typeof setTimeout=="function"?setTimeout:null,oh=typeof clearTimeout=="function"?clearTimeout:null,ah=typeof setImmediate<"u"?setImmediate:null;function Al(e){for(var t=Ua(Ci);t!==null;){if(t.callback===null)Ml(Ci);else if(t.startTime<=e)Ml(Ci),t.sortIndex=t.expirationTime,iu(ni,t);else break;t=Ua(Ci)}}function nu(e){if(Jo=!1,Al(e),!$o)if(Ua(ni)!==null)$o=!0,Kr||(Kr=!0,Xr());else{var t=Ua(Ci);t!==null&&lu(nu,t.startTime-e)}}var Kr=!1,en=-1,nh=5,lh=-1;function sh(){return ou?!0:!(rt.unstable_now()-lh<nh)}function tu(){if(ou=!1,Kr){var e=rt.unstable_now();lh=e;var t=!0;try{e:{$o=!1,Jo&&(Jo=!1,oh(en),en=-1),ru=!0;var a=Nt;try{t:{for(Al(e),xa=Ua(ni);xa!==null&&!(xa.expirationTime>e&&sh());){var i=xa.callback;if(typeof i=="function"){xa.callback=null,Nt=xa.priorityLevel;var r=i(xa.expirationTime<=e);if(e=rt.unstable_now(),typeof r=="function"){xa.callback=r,Al(e),t=!0;break t}xa===Ua(ni)&&Ml(ni),Al(e)}else Ml(ni);xa=Ua(ni)}if(xa!==null)t=!0;else{var o=Ua(Ci);o!==null&&lu(nu,o.startTime-e),t=!1}}break e}finally{xa=null,Nt=a,ru=!1}t=void 0}}finally{t?Xr():Kr=!1}}}var Xr;typeof ah=="function"?Xr=function(){ah(tu)}:typeof MessageChannel<"u"?(au=new MessageChannel,ih=au.port2,au.port1.onmessage=tu,Xr=function(){ih.postMessage(null)}):Xr=function(){rh(tu,0)};var au,ih;function lu(e,t){en=rh(function(){e(rt.unstable_now())},t)}rt.unstable_IdlePriority=5;rt.unstable_ImmediatePriority=1;rt.unstable_LowPriority=4;rt.unstable_NormalPriority=3;rt.unstable_Profiling=null;rt.unstable_UserBlockingPriority=2;rt.unstable_cancelCallback=function(e){e.callback=null};rt.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):nh=0<e?Math.floor(1e3/e):5};rt.unstable_getCurrentPriorityLevel=function(){return Nt};rt.unstable_next=function(e){switch(Nt){case 1:case 2:case 3:var t=3;break;default:t=Nt}var a=Nt;Nt=t;try{return e()}finally{Nt=a}};rt.unstable_requestPaint=function(){ou=!0};rt.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=Nt;Nt=e;try{return t()}finally{Nt=a}};rt.unstable_scheduleCallback=function(e,t,a){var i=rt.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?i+a:i):a=i,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=a+r,e={id:M1++,callback:t,priorityLevel:e,startTime:a,expirationTime:r,sortIndex:-1},a>i?(e.sortIndex=a,iu(Ci,e),Ua(ni)===null&&e===Ua(Ci)&&(Jo?(oh(en),en=-1):Jo=!0,lu(nu,a-i))):(e.sortIndex=r,iu(ni,e),$o||ru||($o=!0,Kr||(Kr=!0,Xr()))),e};rt.unstable_shouldYield=sh;rt.unstable_wrapCallback=function(e){var t=Nt;return function(){var a=Nt;Nt=t;try{return e.apply(this,arguments)}finally{Nt=a}}}});var ch=Oa((tC,uh)=>{"use strict";uh.exports=dh()});var hh=Oa(Pt=>{"use strict";var D1=$e();function fh(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ii(){}var Ut={d:{f:Ii,r:function(){throw Error(fh(522))},D:Ii,C:Ii,L:Ii,m:Ii,X:Ii,S:Ii,M:Ii},p:0,findDOMNode:null},T1=Symbol.for("react.portal"),E1=Symbol.for("react.recoverable"),ph=Symbol.for("react.optimistic_key");function B1(e,t,a){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:T1,key:i==null?null:i===ph?ph:""+i,children:e,containerInfo:t,implementation:a}}var tn=D1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Dl(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Pt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ut;Pt.browser=function(e){return{$$typeof:E1,_reason:e}};Pt.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(fh(299));return B1(e,t,null,a)};Pt.flushSync=function(e){var t=tn.T,a=Ut.p;try{if(tn.T=null,Ut.p=2,e)return e()}finally{tn.T=t,Ut.p=a,Ut.d.f()}};Pt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Ut.d.C(e,t))};Pt.prefetchDNS=function(e){typeof e=="string"&&Ut.d.D(e)};Pt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,i=Dl(a,t.crossOrigin),r=typeof t.integrity=="string"?t.integrity:void 0,o=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?Ut.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:r,fetchPriority:o}):a==="script"&&Ut.d.X(e,{crossOrigin:i,integrity:r,fetchPriority:o,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Pt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=Dl(t.as,t.crossOrigin);Ut.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Ut.d.M(e)};Pt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,i=Dl(a,t.crossOrigin);Ut.d.L(e,a,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Pt.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=Dl(t.as,t.crossOrigin);Ut.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Ut.d.m(e)};Pt.requestFormReset=function(e){Ut.d.r(e)};Pt.unstable_batchedUpdates=function(e,t){return e(t)};Pt.useFormState=function(e,t,a){return tn.H.useFormState(e,t,a)};Pt.useFormStatus=function(){return tn.H.useHostTransitionStatus()};Pt.version="19.3.1"});var Ai=Oa((iC,gh)=>{"use strict";function mh(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mh)}catch(e){console.error(e)}}mh(),gh.exports=hh()});var av=Oa(ud=>{"use strict";var vt=ch(),tg=$e(),R1=Ai();function F(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ag(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Gn(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function ig(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function rg(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function xh(e){if(Gn(e)!==e)throw Error(F(188))}function N1(e){var t=e.alternate;if(!t){if(t=Gn(e),t===null)throw Error(F(188));return t!==e?null:e}for(var a=e,i=t;;){var r=a.return;if(r===null)break;var o=r.alternate;if(o===null){if(i=r.return,i!==null){a=i;continue}break}if(r.child===o.child){for(o=r.child;o;){if(o===a)return xh(r),e;if(o===i)return xh(r),t;o=o.sibling}throw Error(F(188))}if(a.return!==i.return)a=r,i=o;else{for(var n=!1,l=r.child;l;){if(l===a){n=!0,a=r,i=o;break}if(l===i){n=!0,i=r,a=o;break}l=l.sibling}if(!n){for(l=o.child;l;){if(l===a){n=!0,a=o,i=r;break}if(l===i){n=!0,i=o,a=r;break}l=l.sibling}if(!n)throw Error(F(189))}}if(a.alternate!==i)throw Error(F(190))}if(a.tag!==3)throw Error(F(188));return a.stateNode.current===a?e:t}function og(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=og(e),t!==null)return t;e=e.sibling}return null}function Yt(e,t,a,i,r,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,i,r,o)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Yt(e.child,t,a,i,r,o))return!0;e=e.sibling}return!1}function Ir(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function bh(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function ng(e){var t=[null,null],a=Ir(e);return a===null||lg(t,e,a.child,{foundSelf:!1}),t}function lg(e,t,a,i){for(;a!==null;){if(a===t)i.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(i.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&lg(e,t,a.child,i))return!0;a=a.sibling}return!1}function bt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(F(559))}}var to=null,Ou=null;function P1(e,t,a){return e===a?!0:e===t?(to=e,!0):!1}function z1(e,t,a){return e===a?(Ou=e,!1):e===t?(Ou!==null&&(to=e),!0):!1}function vh(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Uu(e,t,a){for(var i=0,r=e;r;r=a(r))i++;r=0;for(var o=t;o;o=a(o))r++;for(;0<i-r;)e=a(e),i--;for(;0<r-i;)t=a(t),r--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var Ke=Object.assign,F1=Symbol.for("react.element"),Tl=Symbol.for("react.transitional.element"),dn=Symbol.for("react.portal"),ao=Symbol.for("react.fragment"),sg=Symbol.for("react.strict_mode"),qu=Symbol.for("react.profiler"),dg=Symbol.for("react.consumer"),Wa=Symbol.for("react.context"),Zc=Symbol.for("react.forward_ref"),_u=Symbol.for("react.suspense"),Gu=Symbol.for("react.suspense_list"),Yc=Symbol.for("react.memo"),Ei=Symbol.for("react.lazy");Symbol.for("react.scope");var Vu=Symbol.for("react.activity"),H1=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var O1=Symbol.for("react.memo_cache_sentinel"),ju=Symbol.for("react.view_transition"),U1=Symbol.for("react.recoverable"),yh=Symbol.iterator;function an(e){return e===null||typeof e!="object"?null:(e=yh&&e[yh]||e["@@iterator"],typeof e=="function"?e:null)}var q1=Symbol.for("react.client.reference");function Wu(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===q1?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ao:return"Fragment";case qu:return"Profiler";case sg:return"StrictMode";case _u:return"Suspense";case Gu:return"SuspenseList";case Vu:return"Activity";case ju:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case dn:return"Portal";case Wa:return e.displayName||"Context";case dg:return(e._context.displayName||"Context")+".Consumer";case Zc:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Yc:return t=e.displayName||null,t!==null?t:Wu(e.type)||"Memo";case Ei:t=e._payload,e=e._init;try{return Wu(e(t))}catch{}}return null}var un=Array.isArray,me=tg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Be=R1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,fr={pending:!1,data:null,method:null,action:null},Xu=[],io=-1;function Ja(e){return{current:e}}function Tt(e){0>io||(e.current=Xu[io],Xu[io]=null,io--)}function tt(e,t){io++,Xu[io]=e.current,e.current=t}var Za=Ja(null),An=Ja(null),Ui=Ja(null),gs=Ja(null);function xs(e,t){switch(tt(Ui,t),tt(An,e),tt(Za,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Nm(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Nm(t),e=Eb(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Tt(Za),tt(Za,e)}function Lo(){Tt(Za),Tt(An),Tt(Ui)}function Ku(e){var t=e.memoizedState;t!==null&&(No._currentValue=t.memoizedState,tt(gs,e)),t=Za.current;var a=Eb(t,e.type);t!==a&&(tt(An,e),tt(Za,a))}function bs(e){An.current===e&&(Tt(Za),Tt(An)),gs.current===e&&(Tt(gs),No._currentValue=fr)}var su,wh;function Di(e){if(su===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);su=t&&t[1]||"",wh=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+su+e+wh}var du=!1;function uu(e,t){if(!e||du)return"";du=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var c=function(){throw Error()};if(Object.defineProperty(c.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(c,[])}catch(v){var u=v}Reflect.construct(e,[],c)}else{try{c.call()}catch(v){u=v}c=!1;try{var f=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),c=!0,new e}finally{c&&(f!==void 0?Object.defineProperty(e.prototype,"props",f):delete e.prototype.props)}}}else{try{throw Error()}catch(v){u=v}(c=e())&&typeof c.catch=="function"&&c.catch(function(){})}}catch(v){if(v&&u&&typeof v.stack=="string")return[v.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=i.DetermineComponentFrameRoot(),n=o[0],l=o[1];if(n&&l){var s=n.split(`
`),p=l.split(`
`);for(r=i=0;i<s.length&&!s[i].includes("DetermineComponentFrameRoot");)i++;for(;r<p.length&&!p[r].includes("DetermineComponentFrameRoot");)r++;if(i===s.length||r===p.length)for(i=s.length-1,r=p.length-1;1<=i&&0<=r&&s[i]!==p[r];)r--;for(;1<=i&&0<=r;i--,r--)if(s[i]!==p[r]){if(i!==1||r!==1)do if(i--,r--,0>r||s[i]!==p[r]){var d=`
`+s[i].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=i&&0<=r);break}}}finally{du=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Di(a):""}function _1(e,t){switch(e.tag){case 26:case 27:case 5:return Di(e.type);case 16:return Di("Lazy");case 13:return e.child!==t&&t!==null?Di("Suspense Fallback"):Di("Suspense");case 19:return Di("SuspenseList");case 0:case 15:return uu(e.type,!1);case 11:return uu(e.type.render,!1);case 1:return uu(e.type,!0);case 31:return Di("Activity");case 30:return Di("ViewTransition");default:return""}}function kh(e){try{var t="",a=null;do t+=_1(e,a),a=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Qu=Object.prototype.hasOwnProperty,$c=vt.unstable_scheduleCallback,cu=vt.unstable_cancelCallback,G1=vt.unstable_shouldYield,V1=vt.unstable_requestPaint,sa=vt.unstable_now,j1=vt.unstable_getCurrentPriorityLevel,ug=vt.unstable_ImmediatePriority,cg=vt.unstable_UserBlockingPriority,vs=vt.unstable_NormalPriority,W1=vt.unstable_LowPriority,pg=vt.unstable_IdlePriority,X1=vt.log,K1=vt.unstable_setDisableYieldValue,Vn=null,da=null;function Ni(e){if(typeof X1=="function"&&K1(e),da&&typeof da.setStrictMode=="function")try{da.setStrictMode(Vn,e)}catch{}}var ua=Math.clz32?Math.clz32:Y1,Q1=Math.log,Z1=Math.LN2;function Y1(e){return e>>>=0,e===0?32:31-(Q1(e)/Z1|0)|0}var El=256,Bl=262144,Rl=4194304;function sr(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function js(e,t,a){var i=e.pendingLanes;if(i===0)return 0;var r=0,o=e.suspendedLanes,n=e.pingedLanes;e=e.warmLanes;var l=i&134217727;return l!==0?(i=l&~o,i!==0?r=sr(i):(n&=l,n!==0?r=sr(n):a||(a=l&~e,a!==0&&(r=sr(a))))):(l=i&~o,l!==0?r=sr(l):n!==0?r=sr(n):a||(a=i&~e,a!==0&&(r=sr(a)))),r===0?0:t!==0&&t!==r&&(t&o)===0&&(o=r&-r,a=t&-t,o>=a||o===32&&(a&4194048)!==0)?t:r}function jn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function fg(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var i=31-ua(a),r=1<<i;t|=e[i],a&=~r}return t}function $1(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function hg(){var e=Rl;return Rl<<=1,(Rl&62914560)===0&&(Rl=4194304),e}function pu(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Wn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function J1(e,t,a,i,r,o){var n=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,p=e.hiddenUpdates;for(a=n&~a;0<a;){var d=31-ua(a),c=1<<d;l[d]=0,s[d]=-1;var u=p[d];if(u!==null)for(p[d]=null,d=0;d<u.length;d++){var f=u[d];f!==null&&(f.lane&=-536870913)}a&=~c}i!==0&&mg(e,i,0),o!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=o&~(n&~t))}function mg(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-ua(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|a&261930}function gg(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var i=31-ua(a),r=1<<i;r&t|e[i]&t&&(e[i]|=t),a&=~r}}function xg(e,t){var a=t&-t;return a=(a&42)!==0?1:Jc(a),(a&(e.suspendedLanes|t))!==0?0:a}function Jc(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ep(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function bg(){var e=Be.p;return e!==0?e:(e=window.event,e===void 0?32:Jb(e.type))}function Sh(e,t){var a=Be.p;try{return Be.p=e,t()}finally{Be.p=a}}var vi=Math.random().toString(36).slice(2),Mt="__reactFiber$"+vi,$t="__reactProps$"+vi,Fo="__reactContainer$"+vi,Lh="__reactEvents$"+vi,ey="__reactListeners$"+vi,ty="__reactHandles$"+vi,Ch="__reactResources$"+vi,Xn="__reactMarker$"+vi,ys="__reactLoad$"+vi;function Ws(e){delete e[Mt],delete e[$t],delete e[ey],delete e[ty]}function cr(e){var t;if(t=e[Mt])return t;for(var a=e.parentNode;a;){if(t=a[Fo]||a[Mt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=_m(e);e!==null;){if(a=e[Mt])return a;e=_m(e)}return t}e=a,a=e.parentNode}return null}function Ho(e){if(e=e[Mt]||e[Fo]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function cn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(F(33))}function ho(e){var t=e[Ch];return t||(t=e[Ch]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Lt(e){e[Xn]=!0}function vg(e){e[ys]=void 0}var yg=new Set,wg={};function Ar(e,t){Co(e,t),Co(e+"Capture",t)}function Co(e,t){for(wg[e]=t,e=0;e<t.length;e++)yg.add(t[e])}var ay=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ih={},Ah={};function iy(e){return Qu.call(Ah,e)?!0:Qu.call(Ih,e)?!1:ay.test(e)?Ah[e]=!0:(Ih[e]=!0,!1)}var Ie=!1;function Mh(){var e=Ie;return Ie=!1,e}function Yl(e,t,a){if(iy(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function Nl(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function li(e,t,a,i){if(i===null)e.removeAttribute(a);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,i)}}function ra(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function kg(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ry(e,t,a){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var r=i.get,o=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(n){a=""+n,o.call(this,n)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return a},setValue:function(n){a=""+n},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Zu(e){if(!e._valueTracker){var t=kg(e)?"checked":"value";e._valueTracker=ry(e,t,""+e[t])}}function Sg(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),i="";return e&&(i=kg(e)?e.checked?"true":"false":e.value),e=i,e!==a?(t.setValue(e),!0):!1}var oy=/[\n"\\]/g;function ka(e){return e.replace(oy,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Yu(e,t,a,i,r,o,n,l){e.name="",n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"?e.type=n:e.removeAttribute("type"),t!=null?n==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ra(t)):e.value!==""+ra(t)&&(e.value=""+ra(t)):n!=="submit"&&n!=="reset"||e.removeAttribute("value"),t!=null?n==="number"&&e.value==t?fu(e,ra(e.value)):fu(e,ra(t)):a!=null?fu(e,ra(a)):i!=null&&e.removeAttribute("value"),r==null&&o!=null&&(e.defaultChecked=!!o),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+ra(l):e.removeAttribute("name")}function Lg(e,t,a,i,r,o,n,l){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||a!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){Zu(e);return}a=a!=null?""+ra(a):"",t=t!=null?""+ra(t):a,l||t===e.value||(e.value=t),e.defaultValue=t}i=i??r,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=l?e.checked:!!i,e.defaultChecked=!!i,n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(e.name=n),Zu(e)}function fu(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function mo(e,t,a,i){if(e=e.options,t){t={};for(var r=0;r<a.length;r++)t["$"+a[r]]=!0;for(a=0;a<e.length;a++)r=t.hasOwnProperty("$"+e[a].value),e[a].selected!==r&&(e[a].selected=r),r&&i&&(e[a].defaultSelected=!0)}else{for(a=""+ra(a),t=null,r=0;r<e.length;r++){if(e[r].value===a){e[r].selected=!0,i&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function Cg(e,t,a){if(t!=null&&(t=""+ra(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+ra(a):""}function Ig(e,t,a,i){if(t==null){if(i!=null){if(a!=null)throw Error(F(92));if(un(i)){if(1<i.length)throw Error(F(93));i=i[0]}a=i}a==null&&(a=""),t=a}a=ra(t),e.defaultValue=a,i=e.textContent,i===a&&i!==""&&i!==null&&(e.value=i),Zu(e)}function Io(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var ny=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Dh(e,t,a){var i=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,a):typeof a!="number"||a===0||ny.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Ag(e,t,a){if(t!=null&&typeof t!="object")throw Error(F(62));if(e=e.style,a!=null){for(var i in a)!a.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",Ie=!0);for(var r in t)i=t[r],t.hasOwnProperty(r)&&a[r]!==i&&(Dh(e,r,i),Ie=!0)}else for(var o in t)t.hasOwnProperty(o)&&Dh(e,o,t[o])}function tp(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ly=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),sy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function $l(e){return sy.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Xa(){}var $u=null;function ap(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ro=null,go=null;function Th(e){var t=Ho(e);if(t&&(e=t.stateNode)){var a=e[$t]||null;e:switch(e=t.stateNode,t.type){case"input":if(Yu(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ka(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var i=a[t];if(i!==e&&i.form===e.form){var r=i[$t]||null;if(!r)throw Error(F(90));Yu(i,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(t=0;t<a.length;t++)i=a[t],i.form===e.form&&Sg(i)}break e;case"textarea":Cg(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&mo(e,!!a.multiple,t,!1)}}}var hu=!1;function Mg(e,t,a){if(hu)return e(t,a);hu=!0;try{var i=e(t);return i}finally{if(hu=!1,(ro!==null||go!==null)&&(nd(),ro&&(t=ro,e=go,go=ro=null,Th(t),e)))for(t=0;t<e.length;t++)Th(e[t])}}function Mn(e,t){var a=e.stateNode;if(a===null)return null;var i=a[$t]||null;if(i===null)return null;a=i[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(F(231,t,typeof a));return a}var fi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ju=!1;if(fi)try{Qr={},Object.defineProperty(Qr,"passive",{get:function(){Ju=!0}}),window.addEventListener("test",Qr,Qr),window.removeEventListener("test",Qr,Qr)}catch{Ju=!1}var Qr,Pi=null,ip=null,Jl=null;function Dg(){if(Jl)return Jl;var e,t=ip,a=t.length,i,r="value"in Pi?Pi.value:Pi.textContent,o=r.length;for(e=0;e<a&&t[e]===r[e];e++);var n=a-e;for(i=1;i<=n&&t[a-i]===r[o-i];i++);return Jl=r.slice(e,1<i?1-i:void 0)}function es(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Pl(){return!0}function Eh(){return!1}function Vt(e){function t(a,i,r,o,n){this._reactName=a,this._targetInst=r,this.type=i,this.nativeEvent=o,this.target=n,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(a=e[l],this[l]=a?a(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Pl:Eh,this.isPropagationStopped=Eh,this}return Ke(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Pl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Pl)},persist:function(){},isPersistent:Pl}),t}var tr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xs=Vt(tr),Kn=Ke({},tr,{view:0,detail:0}),dy=Vt(Kn),mu,gu,rn,Ks=Ke({},Kn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rp,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==rn&&(rn&&e.type==="mousemove"?(mu=e.screenX-rn.screenX,gu=e.screenY-rn.screenY):gu=mu=0,rn=e),mu)},movementY:function(e){return"movementY"in e?e.movementY:gu}}),Bh=Vt(Ks),uy=Ke({},Ks,{dataTransfer:0}),cy=Vt(uy),py=Ke({},Kn,{relatedTarget:0}),xu=Vt(py),fy=Ke({},tr,{animationName:0,elapsedTime:0,pseudoElement:0}),hy=Vt(fy),my=Ke({},tr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),gy=Vt(my),xy=Ke({},tr,{data:0}),Rh=Vt(xy),by={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},yy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function wy(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=yy[e])?!!t[e]:!1}function rp(){return wy}var ky=Ke({},Kn,{key:function(e){if(e.key){var t=by[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=es(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?vy[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rp,charCode:function(e){return e.type==="keypress"?es(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?es(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Sy=Vt(ky),Ly=Ke({},Ks,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nh=Vt(Ly),Cy=Ke({},tr,{submitter:0}),Iy=Vt(Cy),Ay=Ke({},Kn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rp}),My=Vt(Ay),Dy=Ke({},tr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ty=Vt(Dy),Ey=Ke({},Ks,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),By=Vt(Ey),Ry=Ke({},tr,{newState:0,oldState:0,source:0}),Ny=Vt(Ry),Py=[9,13,27,32],op=fi&&"CompositionEvent"in window,hn=null;fi&&"documentMode"in document&&(hn=document.documentMode);var zy=fi&&"TextEvent"in window&&!hn,Tg=fi&&(!op||hn&&8<hn&&11>=hn),Ph=" ",zh=!1;function Eg(e,t){switch(e){case"keyup":return Py.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Bg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var oo=!1;function Fy(e,t){switch(e){case"compositionend":return Bg(t);case"keypress":return t.which!==32?null:(zh=!0,Ph);case"textInput":return e=t.data,e===Ph&&zh?null:e;default:return null}}function Hy(e,t){if(oo)return e==="compositionend"||!op&&Eg(e,t)?(e=Dg(),Jl=ip=Pi=null,oo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Tg&&t.locale!=="ko"?null:t.data;default:return null}}var Oy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Fh(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Oy[e.type]:t==="textarea"}function Rg(e,t,a,i){ro?go?go.push(i):go=[i]:ro=i,t=_s(t,"onChange"),0<t.length&&(a=new Xs("onChange","change",null,a,i),e.push({event:a,listeners:t}))}var mn=null,Dn=null;function Uy(e){Mb(e,0)}function Qs(e){var t=cn(e);if(Sg(t))return e}function Hh(e,t){if(e==="change")return t}var Ng=!1;fi&&(fi?(Fl="oninput"in document,Fl||(bu=document.createElement("div"),bu.setAttribute("oninput","return;"),Fl=typeof bu.oninput=="function"),zl=Fl):zl=!1,Ng=zl&&(!document.documentMode||9<document.documentMode));var zl,Fl,bu;function Oh(){mn&&(mn.detachEvent("onpropertychange",Pg),Dn=mn=null)}function Pg(e){if(e.propertyName==="value"&&Qs(Dn)){var t=[];Rg(t,Dn,e,ap(e)),Mg(Uy,t)}}function qy(e,t,a){e==="focusin"?(Oh(),mn=t,Dn=a,mn.attachEvent("onpropertychange",Pg)):e==="focusout"&&Oh()}function _y(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Qs(Dn)}function Gy(e,t){if(e==="click")return Qs(t)}function Vy(e,t){if(e==="input"||e==="change")return Qs(t)}function jy(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var pa=typeof Object.is=="function"?Object.is:jy;function Tn(e,t){if(pa(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),i=Object.keys(t);if(a.length!==i.length)return!1;for(i=0;i<a.length;i++){var r=a[i];if(!Qu.call(t,r)||!pa(e[r],t[r]))return!1}return!0}function ec(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Uh(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function qh(e,t){var a=Uh(e);e=0;for(var i;a;){if(a.nodeType===3){if(i=e+a.textContent.length,e<=t&&i>=t)return{node:a,offset:t-e};e=i}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Uh(a)}}function zg(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?zg(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Fg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ec(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=ec(e.document)}return t}function np(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Wy=fi&&"documentMode"in document&&11>=document.documentMode,no=null,tc=null,gn=null,ac=!1;function _h(e,t,a){var i=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;ac||no==null||no!==ec(i)||(i=no,"selectionStart"in i&&np(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),gn&&Tn(gn,i)||(gn=i,i=_s(tc,"onSelect"),0<i.length&&(t=new Xs("onSelect","select",null,t,a),e.push({event:t,listeners:i}),t.target=no)))}function nr(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var lo={animationend:nr("Animation","AnimationEnd"),animationiteration:nr("Animation","AnimationIteration"),animationstart:nr("Animation","AnimationStart"),transitionrun:nr("Transition","TransitionRun"),transitionstart:nr("Transition","TransitionStart"),transitioncancel:nr("Transition","TransitionCancel"),transitionend:nr("Transition","TransitionEnd")},vu={},Hg={};fi&&(Hg=document.createElement("div").style,"AnimationEvent"in window||(delete lo.animationend.animation,delete lo.animationiteration.animation,delete lo.animationstart.animation),"TransitionEvent"in window||delete lo.transitionend.transition);function Mr(e){if(vu[e])return vu[e];if(!lo[e])return e;var t=lo[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Hg)return vu[e]=t[a];return e}var Og=Mr("animationend"),Ug=Mr("animationiteration"),qg=Mr("animationstart"),Xy=Mr("transitionrun"),Ky=Mr("transitionstart"),Qy=Mr("transitioncancel"),_g=Mr("transitionend"),Gg=new Map,ic="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ic.push("scrollEnd");function Ra(e,t){Gg.set(e,t),Ar(t,[e])}var Zy=0;function hi(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Ba.identifierPrefix;var a=Zy++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function Gh(e){if(e==null||typeof e=="string")return e;var t=null,a=So;if(a!==null)for(var i=0;i<a.length;i++){var r=e[a[i]];if(r!=null){if(r==="none")return"none";t=t==null?r:t+(" "+r)}}return t??e.default}function yi(e,t){return e=Gh(e),t=Gh(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var ws=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},va=[],so=0,lp=0;function Zs(){for(var e=so,t=lp=so=0;t<e;){var a=va[t];va[t++]=null;var i=va[t];va[t++]=null;var r=va[t];va[t++]=null;var o=va[t];if(va[t++]=null,i!==null&&r!==null){var n=i.pending;n===null?r.next=r:(r.next=n.next,n.next=r),i.pending=r}o!==0&&Vg(a,r,o)}}function Ys(e,t,a,i){va[so++]=e,va[so++]=t,va[so++]=a,va[so++]=i,lp|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function sp(e,t,a,i){return Ys(e,t,a,i),ks(e)}function Dr(e,t){return Ys(e,null,null,t),ks(e)}function Vg(e,t,a){e.lanes|=a;var i=e.alternate;i!==null&&(i.lanes|=a);for(var r=!1,o=e.return;o!==null;)o.childLanes|=a,i=o.alternate,i!==null&&(i.childLanes|=a),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(r=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,r&&t!==null&&(r=31-ua(a),e=o.hiddenUpdates,i=e[r],i===null?e[r]=[t]:i.push(t),t.lane=a|536870912),o):null}function ks(e){if(50<In)throw In=0,us=null,Error(F(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var uo={};function Yy(e,t,a,i){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qt(e,t,a,i){return new Yy(e,t,a,i)}function dp(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ci(e,t){var a=e.alternate;return a===null?(a=Qt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function jg(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ts(e,t,a,i,r,o){var n=0;if(i=e,typeof i=="function")dp(i)&&(n=1);else if(typeof i=="string")n=Sk(e,a,Za.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(i){case Vu:return e=Qt(31,a,t,r),e.elementType=Vu,e.lanes=o,e;case ao:return hr(a.children,r,o,t);case sg:n=8,r|=24;break;case qu:return e=Qt(12,a,t,r|2),e.elementType=qu,e.lanes=o,e;case _u:return e=Qt(13,a,t,r),e.elementType=_u,e.lanes=o,e;case Gu:return e=Qt(19,a,t,r),e.elementType=Gu,e.lanes=o,e;case H1:case ju:return e=r|32,e=Qt(30,a,t,e),e.elementType=ju,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Wa:n=10;break e;case dg:n=9;break e;case Zc:n=11;break e;case Yc:n=14;break e;case Ei:n=16,i=null;break e}n=29,a=Error(F(130,e===null?"null":typeof e,"")),i=null}return t=Qt(n,a,t,r),t.elementType=e,t.type=i,t.lanes=o,t}function hr(e,t,a,i){return e=Qt(7,e,i,t),e.lanes=a,e}function yu(e,t,a){return e=Qt(6,e,null,t),e.lanes=a,e}function Wg(e){var t=Qt(18,null,null,0);return t.stateNode=e,t}function wu(e,t,a){return t=Qt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Vh=new WeakMap;function Sa(e,t){if(typeof e=="object"&&e!==null){var a=Vh.get(e);return a!==void 0?a:(t={value:e,source:t,stack:kh(t)},Vh.set(e,t),t)}return{value:e,source:t,stack:kh(t)}}var co=[],po=0,Ss=null,En=0,ya=[],wa=0,Zi=null,Ka=1,Qa="";function di(e,t){co[po++]=En,co[po++]=Ss,Ss=e,En=t}function Xg(e,t,a){ya[wa++]=Ka,ya[wa++]=Qa,ya[wa++]=Zi,Zi=e;var i=Ka;e=Qa;var r=32-ua(i)-1;i&=~(1<<r),a+=1;var o=32-ua(t)+r;if(30<o){var n=r-r%5;o=(i&(1<<n)-1).toString(32),i>>=n,r-=n,Ka=1<<32-ua(t)+r|a<<r|i,Qa=o+e}else Ka=1<<o|a<<r|i,Qa=e}function $s(e){e.return!==null&&(di(e,1),Xg(e,1,0))}function up(e){for(;e===Ss;)Ss=co[--po],co[po]=null,En=co[--po],co[po]=null;for(;e===Zi;)Zi=ya[--wa],ya[wa]=null,Qa=ya[--wa],ya[wa]=null,Ka=ya[--wa],ya[wa]=null}function Kg(e,t){ya[wa++]=Ka,ya[wa++]=Qa,ya[wa++]=Zi,Ka=t.id,Qa=t.overflow,Zi=e}var Ct=null,et=null,be=!1,qi=null,La=!1,rc=Error(F(519));function Yi(e){var t=Error(F(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Bn(Sa(t,e)),rc}function jh(e){var t=e.stateNode,a=e.type,i=e.memoizedProps;switch(t[Mt]=e,t[$t]=i,a){case"dialog":Se("cancel",t),Se("close",t);break;case"iframe":case"object":case"embed":Se("load",t);break;case"video":case"audio":for(a=0;a<zn.length;a++)Se(zn[a],t);break;case"source":Se("error",t);break;case"img":case"image":case"link":Se("error",t),Se("load",t);break;case"details":Se("toggle",t);break;case"input":Se("invalid",t),Lg(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Se("invalid",t);break;case"textarea":Se("invalid",t),Ig(t,i.value,i.defaultValue,i.children)}a=i.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||i.suppressHydrationWarning===!0||Tb(t.textContent,a)?(i.popover!=null&&(Se("beforetoggle",t),Se("toggle",t)),i.onScroll!=null&&Se("scroll",t),i.onScrollEnd!=null&&Se("scrollend",t),i.onClick!=null&&(t.onclick=Xa),t=!0):t=!1,t||Yi(e,!0)}function Ls(e){for(Ct=e.return;Ct;)switch(Ct.tag){case 5:case 31:case 13:La=!1;return;case 27:case 3:La=!0;return;default:Ct=Ct.return}}function Zr(e){if(e!==Ct)return!1;if(!be)return Ls(e),be=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||_c(e.type,e.memoizedProps)),a=!a),a&&et&&Yi(e),Ls(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(F(317));et=qm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(F(317));et=qm(e)}else t===27?(t=et,ar(e.type)?(e=Wc,Wc=null,et=e):et=t):et=Ct?Ca(e.stateNode.nextSibling):null;return!0}function br(){et=Ct=null,be=!1}function ku(){var e=qi;return e!==null&&(Xt===null?Xt=e:Xt.push.apply(Xt,e),qi=null),e}function Bn(e){qi===null?qi=[e]:qi.push(e)}var oc=Ja(null),Tr=null,ui=null;function zi(e,t,a){tt(oc,t._currentValue),t._currentValue=a}function pi(e){e._currentValue=oc.current,Tt(oc)}function as(e,t,a){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===a)break;e=e.return}}function nc(e,t,a,i){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var o=r.dependencies;if(o!==null){var n=r.child;o=o.firstContext;e:for(;o!==null;){var l=o;o=r;for(var s=0;s<t.length;s++)if(l.context===t[s]){o.lanes|=a,l=o.alternate,l!==null&&(l.lanes|=a),as(o.return,a,e),i||(n=null);break e}o=l.next}}else if(r.tag===18){if(n=r.return,n===null)throw Error(F(341));n.lanes|=a,o=n.alternate,o!==null&&(o.lanes|=a),as(n,a,e),n=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=a,n=r.alternate,n!==null&&(n.lanes|=a),as(r.return,a,e),n=r.child,n=n!==null?n.sibling:null):n=r.child;if(n!==null)n.return=r;else for(n=r;n!==null;){if(n===e){n=null;break}if(r=n.sibling,r!==null){r.return=n.return,n=r;break}n=n.return}r=n}}function vr(e,t,a,i){e=null;for(var r=t,o=!1;r!==null;){if(!o){if((r.flags&524288)!==0)o=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var n=r.alternate;if(n===null)throw Error(F(387));if(n=n.memoizedProps,n!==null){var l=r.type;pa(r.pendingProps.value,n.value)||(e!==null?e.push(l):e=[l])}}else if(r===gs.current){if(n=r.alternate,n===null)throw Error(F(387));n.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(No):e=[No])}r=r.return}return e!==null&&nc(t,e,a,i),t.flags|=262144,e!==null}function Cs(e){for(e=e.firstContext;e!==null;){if(!pa(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function yr(e){Tr=e,ui=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Dt(e){return Qg(Tr,e)}function Hl(e,t){return Tr===null&&yr(e),Qg(e,t)}function Qg(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},ui===null){if(e===null)throw Error(F(308));ui=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ui=ui.next=t;return a}var $y=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},Jy=vt.unstable_scheduleCallback,ew=vt.unstable_NormalPriority,ht={$$typeof:Wa,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function cp(){return{controller:new $y,data:new Map,refCount:0}}function Qn(e){e.refCount--,e.refCount===0&&Jy(ew,function(){e.controller.abort()})}function Wh(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];a.indexOf(i)===-1&&a.push(i)}}}var pn=null;function tw(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var xn=null,lc=0,wr=0,xo=null;function aw(e,t){if(xn===null){var a=xn=[];lc=0,wr=Op(),xo={status:"pending",value:void 0,then:function(i){a.push(i)}}}return lc++,t.then(Xh,Xh),t}function Xh(){if(--lc===0&&(pn=null,xn!==null)){xo!==null&&(xo.status="fulfilled");var e=xn;xn=null,wr=0,xo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function iw(e,t){var a=[],i={status:"pending",value:null,reason:null,then:function(r){a.push(r)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var r=0;r<a.length;r++)(0,a[r])(t)},function(r){for(i.status="rejected",i.reason=r,r=0;r<a.length;r++)(0,a[r])(void 0)}),i}var Kh=me.S;me.S=function(e,t){if(fb=sa(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&aw(e,t),pn!==null)for(var a=Eo;a!==null;)Wh(a,pn),a=a.next;if(a=e.types,a!==null){for(var i=Eo;i!==null;)Wh(i,a),i=i.next;if(wr!==0){i=pn,i===null&&(i=pn=[]);for(var r=0;r<a.length;r++){var o=a[r];i.indexOf(o)===-1&&i.push(o)}}}Kh!==null&&Kh(e,t)};var mr=Ja(null);function pp(){var e=mr.current;return e!==null?e:Xe.pooledCache}function is(e,t){t===null?tt(mr,mr.current):tt(mr,t.pool)}function Zg(){var e=pp();return e===null?null:{parent:ht._currentValue,pool:e}}var Oo=Error(F(460)),fp=Error(F(474)),Js=Error(F(542)),Is={then:function(){}};function Qh(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Yg(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Xa,Xa),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Yh(e),e===void 0&&!("reason"in t)?Error(F(600)):e;default:if(typeof t.status=="string")t.then(Xa,Xa);else{if(e=Xe,e!==null&&100<e.shellSuspendCounter)throw Error(F(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var r=t;r.status="fulfilled",r.value=i}},function(i){if(t.status==="pending"){var r=t;r.status="rejected",r.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Yh(e),e}throw gr=t,Oo}}function dr(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(gr=a,Oo):a}}var gr=null;function Zh(){if(gr===null)throw Error(F(459));var e=gr;return gr=null,e}function Yh(e){if(e===Oo||e===Js)throw Error(F(483))}var bo=null,Rn=0;function Ol(e){var t=Rn;return Rn+=1,bo===null&&(bo=[]),Yg(bo,e,t)}function Mi(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ul(e,t){throw t.$$typeof===F1?Error(F(525)):(e=Object.prototype.toString.call(t),Error(F(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function $g(e){function t(h,g){if(e){var m=h.deletions;m===null?(h.deletions=[g],h.flags|=16):m.push(g)}}function a(h,g){if(!e)return null;for(;g!==null;)t(h,g),g=g.sibling;return null}function i(h){for(var g=new Map;h!==null;)h.key===null?g.set(h.index,h):g.set(h.key,h),h=h.sibling;return g}function r(h,g){return h=ci(h,g),h.index=0,h.sibling=null,h}function o(h,g,m){return h.index=m,e?(m=h.alternate,m!==null?(m=m.index,m<g?(h.flags|=2,g):m):(h.flags|=134217730,g)):(h.flags|=1048576,g)}function n(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function l(h,g,m,x){return g===null||g.tag!==6?(g=yu(m,h.mode,x),g.return=h,g):(g=r(g,m),g.return=h,g)}function s(h,g,m,x){var k=m.type;return k===ao?(h=d(h,g,m.props.children,x,m.key),Mi(h,m),h):g!==null&&(g.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Ei&&dr(k)===g.type)?(g=r(g,m.props),Mi(g,m),g.return=h,g):(g=ts(m.type,m.key,m.props,null,h.mode,x),Mi(g,m),g.return=h,g)}function p(h,g,m,x){return g===null||g.tag!==4||g.stateNode.containerInfo!==m.containerInfo||g.stateNode.implementation!==m.implementation?(g=wu(m,h.mode,x),g.return=h,g):(g=r(g,m.children||[]),g.return=h,g)}function d(h,g,m,x,k){return g===null||g.tag!==7?(g=hr(m,h.mode,x,k),g.return=h,g):(g=r(g,m),g.return=h,g)}function c(h,g,m){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=yu(""+g,h.mode,m),g.return=h,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Tl:return m=ts(g.type,g.key,g.props,null,h.mode,m),Mi(m,g),m.return=h,m;case dn:return g=wu(g,h.mode,m),g.return=h,g;case Ei:return g=dr(g),c(h,g,m)}if(un(g)||an(g))return g=hr(g,h.mode,m,null),g.return=h,g;if(typeof g.then=="function")return c(h,Ol(g),m);if(g.$$typeof===Wa)return c(h,Hl(h,g),m);Ul(h,g)}return null}function u(h,g,m,x){var k=g!==null?g.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return k!==null?null:l(h,g,""+m,x);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Tl:return m.key===k?s(h,g,m,x):null;case dn:return m.key===k?p(h,g,m,x):null;case Ei:return m=dr(m),u(h,g,m,x)}if(un(m)||an(m))return k!==null?null:d(h,g,m,x,null);if(typeof m.then=="function")return u(h,g,Ol(m),x);if(m.$$typeof===Wa)return u(h,g,Hl(h,m),x);Ul(h,m)}return null}function f(h,g,m,x,k){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return h=h.get(m)||null,l(g,h,""+x,k);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Tl:return h=h.get(x.key===null?m:x.key)||null,s(g,h,x,k);case dn:return h=h.get(x.key===null?m:x.key)||null,p(g,h,x,k);case Ei:return x=dr(x),f(h,g,m,x,k)}if(un(x)||an(x))return h=h.get(m)||null,d(g,h,x,k,null);if(typeof x.then=="function")return f(h,g,m,Ol(x),k);if(x.$$typeof===Wa)return f(h,g,m,Hl(g,x),k);Ul(g,x)}return null}function v(h,g,m,x){for(var k=null,L=null,C=g,A=g=0,q=null;C!==null&&A<m.length;A++){C.index>A?(q=C,C=null):q=C.sibling;var U=u(h,C,m[A],x);if(U===null){C===null&&(C=q);break}e&&C&&U.alternate===null&&t(h,C),g=o(U,g,A),L===null?k=U:L.sibling=U,L=U,C=q}if(A===m.length)return a(h,C),be&&di(h,A),k;if(C===null){for(;A<m.length;A++)C=c(h,m[A],x),C!==null&&(g=o(C,g,A),L===null?k=C:L.sibling=C,L=C);return be&&di(h,A),k}for(C=i(C);A<m.length;A++)q=f(C,h,A,m[A],x),q!==null&&(e&&(U=q.alternate,U!==null&&C.delete(U.key===null?A:U.key)),g=o(q,g,A),L===null?k=q:L.sibling=q,L=q);return e&&C.forEach(function(K){return t(h,K)}),be&&di(h,A),k}function b(h,g,m,x){if(m==null)throw Error(F(151));for(var k=null,L=null,C=g,A=g=0,q=null,U=m.next();C!==null&&!U.done;A++,U=m.next()){C.index>A?(q=C,C=null):q=C.sibling;var K=u(h,C,U.value,x);if(K===null){C===null&&(C=q);break}e&&C&&K.alternate===null&&t(h,C),g=o(K,g,A),L===null?k=K:L.sibling=K,L=K,C=q}if(U.done)return a(h,C),be&&di(h,A),k;if(C===null){for(;!U.done;A++,U=m.next())U=c(h,U.value,x),U!==null&&(g=o(U,g,A),L===null?k=U:L.sibling=U,L=U);return be&&di(h,A),k}for(C=i(C);!U.done;A++,U=m.next())U=f(C,h,A,U.value,x),U!==null&&(e&&(q=U.alternate,q!==null&&C.delete(q.key===null?A:q.key)),g=o(U,g,A),L===null?k=U:L.sibling=U,L=U);return e&&C.forEach(function(W){return t(h,W)}),be&&di(h,A),k}function w(h,g,m,x){if(typeof m=="object"&&m!==null&&m.type===ao&&m.key===null&&m.props.ref===void 0&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Tl:e:{for(var k=m.key;g!==null;){if(g.key===k){if(k=m.type,k===ao){if(g.tag===7){a(h,g.sibling),x=r(g,m.props.children),Mi(x,m),x.return=h,h=x;break e}}else if(g.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Ei&&dr(k)===g.type){a(h,g.sibling),x=r(g,m.props),Mi(x,m),x.return=h,h=x;break e}a(h,g);break}else t(h,g);g=g.sibling}m.type===ao?(x=hr(m.props.children,h.mode,x,m.key),Mi(x,m),x.return=h,h=x):(x=ts(m.type,m.key,m.props,null,h.mode,x),Mi(x,m),x.return=h,h=x)}return n(h);case dn:e:{for(k=m.key;g!==null;){if(g.key===k)if(g.tag===4&&g.stateNode.containerInfo===m.containerInfo&&g.stateNode.implementation===m.implementation){a(h,g.sibling),x=r(g,m.children||[]),x.return=h,h=x;break e}else{a(h,g);break}else t(h,g);g=g.sibling}x=wu(m,h.mode,x),x.return=h,h=x}return n(h);case Ei:return m=dr(m),w(h,g,m,x)}if(un(m))return v(h,g,m,x);if(an(m)){if(k=an(m),typeof k!="function")throw Error(F(150));return m=k.call(m),b(h,g,m,x)}if(typeof m.then=="function")return w(h,g,Ol(m),x);if(m.$$typeof===Wa)return w(h,g,Hl(h,m),x);Ul(h,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,g!==null&&g.tag===6?(a(h,g.sibling),x=r(g,m),x.return=h,h=x):(a(h,g),x=yu(m,h.mode,x),x.return=h,h=x),n(h)):a(h,g)}return function(h,g,m,x){try{Rn=0;var k=w(h,g,m,x);return bo=null,k}catch(C){if(C===Oo||C===Js)throw C;var L=Qt(29,C,null,h.mode);return L.lanes=x,L.return=h,L}finally{}}}var kr=$g(!0),Jg=$g(!1),Bi=!1;function hp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function sc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function _i(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Gi(e,t,a){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(Ee&2)!==0){var r=i.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),i.pending=t,t=ks(e),Vg(e,null,a),t}return Ys(e,i,t,a),ks(e)}function bn(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,a|=i,t.lanes=a,gg(e,a)}}function Su(e,t){var a=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,a===i)){var r=null,o=null;if(a=a.firstBaseUpdate,a!==null){do{var n={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};o===null?r=o=n:o=o.next=n,a=a.next}while(a!==null);o===null?r=o=t:o=o.next=t}else r=o=t;a={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:o,shared:i.shared,callbacks:i.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var dc=!1;function vn(){if(dc){var e=xo;if(e!==null)throw e}}function yn(e,t,a,i){dc=!1;var r=e.updateQueue;Bi=!1;var o=r.firstBaseUpdate,n=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var s=l,p=s.next;s.next=null,n===null?o=p:n.next=p,n=s;var d=e.alternate;d!==null&&(d=d.updateQueue,l=d.lastBaseUpdate,l!==n&&(l===null?d.firstBaseUpdate=p:l.next=p,d.lastBaseUpdate=s))}if(o!==null){var c=r.baseState;n=0,d=p=s=null,l=o;do{var u=l.lane&-536870913,f=u!==l.lane;if(f?(Ce&u)===u:(i&u)===u){u!==0&&u===wr&&(dc=!0),d!==null&&(d=d.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var v=e,b=l;u=t;var w=a;switch(b.tag){case 1:if(v=b.payload,typeof v=="function"){c=v.call(w,c,u);break e}c=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=b.payload,u=typeof v=="function"?v.call(w,c,u):v,u==null)break e;c=Ke({},c,u);break e;case 2:Bi=!0}}u=l.callback,u!==null&&(e.flags|=64,f&&(e.flags|=8192),f=r.callbacks,f===null?r.callbacks=[u]:f.push(u))}else f={lane:u,tag:l.tag,payload:l.payload,callback:l.callback,next:null},d===null?(p=d=f,s=c):d=d.next=f,n|=u;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;f=l,l=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);d===null&&(s=c),r.baseState=s,r.firstBaseUpdate=p,r.lastBaseUpdate=d,o===null&&(r.shared.lanes=0),er|=n,e.lanes=n,e.memoizedState=c}}function ex(e,t){if(typeof e!="function")throw Error(F(191,e));e.call(t)}function tx(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)ex(a[e],t)}var $i=Ja(null),As=Ja(0);function $h(e,t){e=bi,tt(As,e),tt($i,t),bi=e|t.baseLanes}function uc(){tt(As,bi),tt($i,$i.current)}function mp(){bi=As.current,Tt($i),Tt(As)}var Rt=Ja(null),zt=null;function Vi(e){var t=e.alternate;tt(Et,Et.current&1),tt(Rt,e),zt===null&&(t===null||$i.current!==null||t.memoizedState!==null)&&(zt=e)}function cc(e){tt(Et,Et.current),tt(Rt,e),zt===null&&(zt=e)}function ax(e){e.tag===22?(tt(Et,Et.current),tt(Rt,e),zt===null&&(zt=e)):ji()}function ji(){tt(Et,Et.current),tt(Rt,Rt.current)}function oa(e){Tt(Rt),zt===e&&(zt=null),Tt(Et)}var Et=Ja(0);function Nn(e,t){tt(Rt,Rt.current),tt(Et,t)}function gp(e){Tt(Et),Tt(Rt),zt===e&&(zt=null)}function Ms(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||jc(a)||Gp(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var mi=0,xe=null,Ve=null,ft=null,Ds=!1,vo=!1,Sr=!1,Ts=0,Pn=0,yo=null,rw=0;function st(){throw Error(F(321))}function xp(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!pa(e[a],t[a]))return!1;return!0}function bp(e,t,a,i,r,o){return mi=o,xe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,me.H=e===null||e.memoizedState===null?Rx:Nx,Sr=!1,o=a(i,r),Sr=!1,vo&&(o=rx(t,a,i,r)),ix(e),o}function ix(e){me.H=Es;var t=Ve!==null&&Ve.next!==null;if(mi=0,ft=Ve=xe=null,Ds=!1,Pn=0,yo=null,t)throw Error(F(300));e===null||mt||(e=e.dependencies,e!==null&&Cs(e)&&(mt=!0))}function rx(e,t,a,i){xe=e;var r=0;do{if(vo&&(yo=null),Pn=0,vo=!1,25<=r)throw Error(F(301));if(r+=1,ft=Ve=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}me.H=pw,o=t(a,i)}while(vo);return o}function ow(){var e=me.H,t=e.useState()[0];return t=typeof t.then=="function"?Zn(t):t,e=e.useState()[0],(Ve!==null?Ve.memoizedState:null)!==e&&(xe.flags|=1024),t}function vp(){var e=Ts!==0;return Ts=0,e}function yp(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function wp(e){if(Ds){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ds=!1}mi=0,ft=Ve=xe=null,vo=!1,Pn=Ts=0,yo=null}function Gt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ft===null?xe.memoizedState=ft=e:ft=ft.next=e,ft}function ct(){if(Ve===null){var e=xe.alternate;e=e!==null?e.memoizedState:null}else e=Ve.next;var t=ft===null?xe.memoizedState:ft.next;if(t!==null)ft=t,Ve=e;else{if(e===null)throw xe.alternate===null?Error(F(467)):Error(F(310));Ve=e,e={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},ft===null?xe.memoizedState=ft=e:ft=ft.next=e}return ft}function ed(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Zn(e){var t=Pn;return Pn+=1,yo===null&&(yo=[]),e=Yg(yo,e,t),t=xe,(ft===null?t.memoizedState:ft.next)===null&&(t=t.alternate,me.H=t===null||t.memoizedState===null?Rx:Nx),e}function td(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Zn(e);if(e.$$typeof===U1)return;if(e.$$typeof===Wa)return Dt(e)}throw Error(F(438,String(e)))}function kp(e){var t=null,a=xe.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var i=xe.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(r){return r.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=ed(),xe.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),i=0;i<e;i++)a[i]=O1;return t.index++,a}function gi(e,t){return typeof t=="function"?t(e):t}function rs(e){var t=ct();return Sp(t,Ve,e)}function Sp(e,t,a){var i=e.queue;if(i===null)throw Error(F(311));i.lastRenderedReducer=a;var r=e.baseQueue,o=i.pending;if(o!==null){if(r!==null){var n=r.next;r.next=o.next,o.next=n}t.baseQueue=r=o,i.pending=null}if(o=e.baseState,r===null)e.memoizedState=o;else{t=r.next;var l=n=null,s=null,p=t,d=!1;do{var c=p.lane&-536870913;if(c!==p.lane?(Ce&c)===c:(mi&c)===c){var u=p.revertLane;if(u===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),c===wr&&(d=!0);else if((mi&u)===u){p=p.next,u===wr&&(d=!0);continue}else c={lane:0,revertLane:p.revertLane,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},s===null?(l=s=c,n=o):s=s.next=c,xe.lanes|=u,er|=u;c=p.action,Sr&&a(o,c),o=p.hasEagerState?p.eagerState:a(o,c)}else u={lane:c,revertLane:p.revertLane,gesture:p.gesture,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},s===null?(l=s=u,n=o):s=s.next=u,xe.lanes|=c,er|=c;p=p.next}while(p!==null&&p!==t);if(s===null?n=o:s.next=l,!pa(o,e.memoizedState)&&(mt=!0,d&&(a=xo,a!==null)))throw a;e.memoizedState=o,e.baseState=n,e.baseQueue=s,i.lastRenderedState=o}return r===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Lu(e){var t=ct(),a=t.queue;if(a===null)throw Error(F(311));a.lastRenderedReducer=e;var i=a.dispatch,r=a.pending,o=t.memoizedState;if(r!==null){a.pending=null;var n=r=r.next;do o=e(o,n.action),n=n.next;while(n!==r);pa(o,t.memoizedState)||(mt=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),a.lastRenderedState=o}return[o,i]}function ox(e,t,a){var i=xe,r=ct(),o=be;if(o){if(a===void 0)throw Error(F(407));a=a()}else a=t();var n=!pa((Ve||r).memoizedState,a);if(n&&(r.memoizedState=a,mt=!0),r=r.queue,Lp(sx.bind(null,i,r,e),[e]),e=r.getSnapshot!==t||n||ft!==null&&(ft.memoizedState.tag&1)!==0,Ao(e?9:8,{destroy:void 0},lx.bind(null,i,r,a,t),null),e){if(i.flags|=2048,Xe===null)throw Error(F(349));o||(mi&127)!==0||nx(i,t,a)}return a}function nx(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=xe.updateQueue,t===null?(t=ed(),xe.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function lx(e,t,a,i){t.value=a,t.getSnapshot=i,dx(t)&&ux(e)}function sx(e,t,a){return a(function(){dx(t)&&ux(e)})}function dx(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!pa(e,a)}catch{return!0}}function ux(e){var t=Dr(e,2);t!==null&&Zt(t,e,2)}function pc(e){var t=Gt();if(typeof e=="function"){var a=e;if(e=a(),Sr){Ni(!0);try{a()}finally{Ni(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gi,lastRenderedState:e},t}function cx(e,t,a,i){return e.baseState=a,Sp(e,Ve,typeof i=="function"?i:gi)}function nw(e,t,a,i,r){if(id(e))throw Error(F(485));if(e=t.action,e!==null){var o={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(n){o.listeners.push(n)}};me.T!==null?a(!0):o.isTransition=!1,i(o),a=t.pending,a===null?(o.next=t.pending=o,px(t,o)):(o.next=a.next,t.pending=a.next=o)}}function px(e,t){var a=t.action,i=t.payload,r=e.state;if(t.isTransition){var o=me.T,n={};n.types=o!==null?o.types:null,me.T=n;try{var l=a(r,i),s=me.S;s!==null&&s(n,l),Jh(e,t,l)}catch(p){fc(e,t,p)}finally{o!==null&&n.types!==null&&(o.types=n.types),me.T=o}}else try{o=a(r,i),Jh(e,t,o)}catch(p){fc(e,t,p)}}function Jh(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(i){em(e,t,i)},function(i){return fc(e,t,i)}):em(e,t,a)}function em(e,t,a){t.status="fulfilled",t.value=a,fx(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,px(e,a)))}function fc(e,t,a){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=a,fx(t),t=t.next;while(t!==i)}e.action=null}function fx(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function hx(e,t){return t}function tm(e,t){if(be){var a=Xe.formState;if(a!==null){e:{var i=xe;if(be){if(et){t:{for(var r=et,o=La;r.nodeType!==8;){if(!o){r=null;break t}if(r=Ca(r.nextSibling),r===null){r=null;break t}}o=r.data,r=o==="F!"||o==="F"?r:null}if(r){et=Ca(r.nextSibling),i=r.data==="F!";break e}}Yi(i)}i=!1}i&&(t=a[0])}}return a=Gt(),a.memoizedState=a.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hx,lastRenderedState:t},a.queue=i,a=Tx.bind(null,xe,i),i.dispatch=a,i=pc(!1),o=Mp.bind(null,xe,!1,i.queue),i=Gt(),r={state:t,dispatch:null,action:e,pending:null},i.queue=r,a=nw.bind(null,xe,r,o,a),r.dispatch=a,i.memoizedState=e,[t,a,!1]}function am(e){var t=ct();return mx(t,Ve,e)}function mx(e,t,a){if(t=Sp(e,t,hx)[0],e=rs(gi)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Zn(t)}catch(n){throw n===Oo?Js:n}else i=t;t=ct();var r=t.queue,o=r.dispatch;return a!==t.memoizedState&&(xe.flags|=2048,Ao(9,{destroy:void 0},lw.bind(null,r,a),null)),[i,o,e]}function lw(e,t){e.action=t}function im(e){var t=ct(),a=Ve;if(a!==null)return mx(t,a,e);ct(),t=t.memoizedState,a=ct();var i=a.queue.dispatch;return a.memoizedState=e,[t,i,!1]}function Ao(e,t,a,i){return e={tag:e,create:a,deps:i,inst:t,next:null},t=xe.updateQueue,t===null&&(t=ed(),xe.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(i=a.next,a.next=e,e.next=i,t.lastEffect=e),e}function gx(){return ct().memoizedState}function os(e,t,a,i){var r=Gt();xe.flags|=e,r.memoizedState=Ao(1|t,{destroy:void 0},a,i===void 0?null:i)}function ad(e,t,a,i){var r=ct();i=i===void 0?null:i;var o=r.memoizedState.inst;Ve!==null&&i!==null&&xp(i,Ve.memoizedState.deps)?r.memoizedState=Ao(t,o,a,i):(xe.flags|=e,r.memoizedState=Ao(1|t,o,a,i))}function rm(e,t){os(8390656,8,e,t)}function Lp(e,t){ad(2048,8,e,t)}function sw(e){xe.flags|=4;var t=xe.updateQueue;if(t===null)t=ed(),xe.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function xx(e){var t=ct().memoizedState;return sw({ref:t,nextImpl:e}),function(){if((Ee&2)!==0)throw Error(F(440));return t.impl.apply(void 0,arguments)}}function bx(e,t){return ad(4,2,e,t)}function vx(e,t){return ad(4,4,e,t)}function yx(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function wx(e,t,a){a=a!=null?a.concat([e]):null,ad(4,4,yx.bind(null,t,e),a)}function Cp(){}function kx(e,t){var a=ct();t=t===void 0?null:t;var i=a.memoizedState;return t!==null&&xp(t,i[1])?i[0]:(a.memoizedState=[e,t],e)}function Sx(e,t){var a=ct();t=t===void 0?null:t;var i=a.memoizedState;if(t!==null&&xp(t,i[1]))return i[0];if(i=e(),Sr){Ni(!0);try{e()}finally{Ni(!1)}}return a.memoizedState=[i,t],i}function Ip(e,t,a){return a===void 0||(mi&1073741824)!==0&&(Ce&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=mb(),xe.lanes|=e,er|=e,a)}function Lx(e,t,a,i){return pa(a,t)?a:$i.current!==null?(e=Ip(e,a,i),pa(e,t)||(mt=!0),e):(mi&106)===0||(mi&1073741824)!==0&&(Ce&261930)===0?(mt=!0,e.memoizedState=a):(e=mb(),xe.lanes|=e,er|=e,t)}function Cx(e,t,a,i,r){var o=Be.p;Be.p=o!==0&&8>o?o:8;var n=me.T,l={};l.types=n!==null?n.types:null,me.T=l,Mp(e,!1,t,a);try{var s=r(),p=me.S;if(p!==null&&p(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=iw(s,i);wn(e,t,d,ca(e))}else wn(e,t,i,ca(e))}catch(c){wn(e,t,{then:function(){},status:"rejected",reason:c},ca())}finally{Be.p=o,n!==null&&l.types!==null&&(n.types=l.types),me.T=n}}function dw(){}function hc(e,t,a,i){if(e.tag!==5)throw Error(F(476));var r=Ix(e).queue;Cx(e,r,t,fr,a===null?dw:function(){return Ax(e),a(i)})}function Ix(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:fr,baseState:fr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:gi,lastRenderedState:fr},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:gi,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ax(e){var t=Ix(e);t.next===null&&(t=e.alternate.memoizedState),wn(e,t.next.queue,{},ca())}function Ap(){return Dt(No)}function Mx(){return ct().memoizedState}function Dx(){return ct().memoizedState}function uw(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=ca();e=_i(a);var i=Gi(t,e,a);i!==null&&(Zt(i,t,a),bn(i,t,a)),t={cache:cp()},e.payload=t;return}t=t.return}}function cw(e,t,a){var i=ca();a={lane:i,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},id(e)?Ex(t,a):(a=sp(e,t,a,i),a!==null&&(Zt(a,e,i),Bx(a,t,i)))}function Tx(e,t,a){var i=ca();wn(e,t,a,i)}function wn(e,t,a,i){var r={lane:i,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(id(e))Ex(t,r);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var n=t.lastRenderedState,l=o(n,a);if(r.hasEagerState=!0,r.eagerState=l,pa(l,n))return Ys(e,t,r,0),Xe===null&&Zs(),!1}catch{}finally{}if(a=sp(e,t,r,i),a!==null)return Zt(a,e,i),Bx(a,t,i),!0}return!1}function Mp(e,t,a,i){if(i={lane:2,revertLane:Op(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},id(e)){if(t)throw Error(F(479))}else t=sp(e,a,i,2),t!==null&&Zt(t,e,2)}function id(e){var t=e.alternate;return e===xe||t!==null&&t===xe}function Ex(e,t){vo=Ds=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Bx(e,t,a){if((a&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,a|=i,t.lanes=a,gg(e,a)}}var Es={readContext:Dt,use:td,useCallback:st,useContext:st,useEffect:st,useImperativeHandle:st,useLayoutEffect:st,useInsertionEffect:st,useMemo:st,useReducer:st,useRef:st,useState:st,useDebugValue:st,useDeferredValue:st,useTransition:st,useSyncExternalStore:st,useId:st,useHostTransitionStatus:st,useFormState:st,useActionState:st,useOptimistic:st,useMemoCache:st,useCacheRefresh:st,useEffectEvent:st},Rx={readContext:Dt,use:td,useCallback:function(e,t){return Gt().memoizedState=[e,t===void 0?null:t],e},useContext:Dt,useEffect:rm,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,os(4194308,4,yx.bind(null,t,e),a)},useLayoutEffect:function(e,t){return os(4194308,4,e,t)},useInsertionEffect:function(e,t){os(4,2,e,t)},useMemo:function(e,t){var a=Gt();t=t===void 0?null:t;var i=e();if(Sr){Ni(!0);try{e()}finally{Ni(!1)}}return a.memoizedState=[i,t],i},useReducer:function(e,t,a){var i=Gt();if(a!==void 0){var r=a(t);if(Sr){Ni(!0);try{a(t)}finally{Ni(!1)}}}else r=t;return i.memoizedState=i.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},i.queue=e,e=e.dispatch=cw.bind(null,xe,e),[i.memoizedState,e]},useRef:function(e){var t=Gt();return e={current:e},t.memoizedState=e},useState:function(e){e=pc(e);var t=e.queue,a=Tx.bind(null,xe,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Cp,useDeferredValue:function(e,t){var a=Gt();return Ip(a,e,t)},useTransition:function(){var e=pc(!1);return e=Cx.bind(null,xe,e.queue,!0,!1),Gt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var i=xe,r=Gt();if(be){if(a===void 0)throw Error(F(407));a=a()}else{if(a=t(),Xe===null)throw Error(F(349));(Ce&127)!==0||nx(i,t,a)}r.memoizedState=a;var o={value:a,getSnapshot:t};return r.queue=o,rm(sx.bind(null,i,o,e),[e]),i.flags|=2048,Ao(9,{destroy:void 0},lx.bind(null,i,o,a,t),null),a},useId:function(){var e=Gt(),t=Xe.identifierPrefix;if(be){var a=Qa,i=Ka;a=(i&~(1<<32-ua(i)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Ts++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=rw++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Ap,useFormState:tm,useActionState:tm,useOptimistic:function(e){var t=Gt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Mp.bind(null,xe,!0,a),a.dispatch=t,[e,t]},useMemoCache:kp,useCacheRefresh:function(){return Gt().memoizedState=uw.bind(null,xe)},useEffectEvent:function(e){var t=Gt(),a={impl:e};return t.memoizedState=a,function(){if((Ee&2)!==0)throw Error(F(440));return a.impl.apply(void 0,arguments)}}},Nx={readContext:Dt,use:td,useCallback:kx,useContext:Dt,useEffect:Lp,useImperativeHandle:wx,useInsertionEffect:bx,useLayoutEffect:vx,useMemo:Sx,useReducer:rs,useRef:gx,useState:function(){return rs(gi)},useDebugValue:Cp,useDeferredValue:function(e,t){var a=ct();return Lx(a,Ve.memoizedState,e,t)},useTransition:function(){var e=rs(gi)[0],t=ct().memoizedState;return[typeof e=="boolean"?e:Zn(e),t]},useSyncExternalStore:ox,useId:Mx,useHostTransitionStatus:Ap,useFormState:am,useActionState:am,useOptimistic:function(e,t){var a=ct();return cx(a,Ve,e,t)},useMemoCache:kp,useCacheRefresh:Dx,useEffectEvent:xx},pw={readContext:Dt,use:td,useCallback:kx,useContext:Dt,useEffect:Lp,useImperativeHandle:wx,useInsertionEffect:bx,useLayoutEffect:vx,useMemo:Sx,useReducer:Lu,useRef:gx,useState:function(){return Lu(gi)},useDebugValue:Cp,useDeferredValue:function(e,t){var a=ct();return Ve===null?Ip(a,e,t):Lx(a,Ve.memoizedState,e,t)},useTransition:function(){var e=Lu(gi)[0],t=ct().memoizedState;return[typeof e=="boolean"?e:Zn(e),t]},useSyncExternalStore:ox,useId:Mx,useHostTransitionStatus:Ap,useFormState:im,useActionState:im,useOptimistic:function(e,t){var a=ct();return Ve!==null?cx(a,Ve,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:kp,useCacheRefresh:Dx,useEffectEvent:xx};function Cu(e,t,a,i){t=e.memoizedState,a=a(i,t),a=a==null?t:Ke({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var mc={enqueueSetState:function(e,t,a){e=e._reactInternals;var i=ca(),r=_i(i);r.payload=t,a!=null&&(r.callback=a),t=Gi(e,r,i),t!==null&&(Zt(t,e,i),bn(t,e,i))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var i=ca(),r=_i(i);r.tag=1,r.payload=t,a!=null&&(r.callback=a),t=Gi(e,r,i),t!==null&&(Zt(t,e,i),bn(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=ca(),i=_i(a);i.tag=2,t!=null&&(i.callback=t),t=Gi(e,i,a),t!==null&&(Zt(t,e,a),bn(t,e,a))}};function om(e,t,a,i,r,o,n){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,o,n):t.prototype&&t.prototype.isPureReactComponent?!Tn(a,i)||!Tn(r,o):!0}function nm(e,t,a,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,i),t.state!==e&&mc.enqueueReplaceState(t,t.state,null)}function Lr(e,t){var a=t;if("ref"in t){a={};for(var i in t)i!=="ref"&&(a[i]=t[i])}if(e=e.defaultProps){a===t&&(a=Ke({},a));for(var r in e)a[r]===void 0&&(a[r]=e[r])}return a}function Px(e){ws(e)}function zx(e){console.error(e)}function Fx(e){ws(e)}function Bs(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function lm(e,t,a){try{var i=e.onCaughtError;i(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function gc(e,t,a){return a=_i(a),a.tag=3,a.payload={element:null},a.callback=function(){Bs(e,t)},a}function Hx(e){return e=_i(e),e.tag=3,e}function Ox(e,t,a,i){var r=a.type.getDerivedStateFromError;if(typeof r=="function"){var o=i.value;e.payload=function(){return r(o)},e.callback=function(){lm(t,a,i)}}var n=a.stateNode;n!==null&&typeof n.componentDidCatch=="function"&&(e.callback=function(){lm(t,a,i),typeof r!="function"&&(Wi===null?Wi=new Set([this]):Wi.add(this));var l=i.stack;this.componentDidCatch(i.value,{componentStack:l!==null?l:""})})}function fw(e,t,a,i,r){if(a.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=a.alternate,t!==null&&vr(t,a,r,!0),a=Rt.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zt===null?Us():a.alternate===null&&dt===0&&(dt=3),a.flags&=-257,a.flags|=65536,a.lanes=r,i===Is?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([i]):t.add(i),Bu(e,i,r)),!1;case 22:return a.flags|=65536,i===Is?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([i]):a.add(i)),Bu(e,i,r)),!1}throw Error(F(435,a.tag))}return Bu(e,i,r),Us(),!1}if(be)return t=Rt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=r,i!==rc&&(e=Error(F(422),{cause:i}),Bn(Sa(e,a)))):(i!==rc&&(t=Error(F(423),{cause:i}),Bn(Sa(t,a))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,i=Sa(i,a),r=gc(e.stateNode,i,r),Su(e,r),dt!==4&&(dt=2)),!1;var o=Error(F(520),{cause:i});if(o=Sa(o,a),Cn===null?Cn=[o]:Cn.push(o),dt!==4&&(dt=2),t===null)return!0;i=Sa(i,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=r&-r,a.lanes|=e,e=gc(a.stateNode,i,e),Su(a,e),!1;case 1:if(t=a.type,o=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(Wi===null||!Wi.has(o))))return a.flags|=65536,r&=-r,a.lanes|=r,r=Hx(r),Ox(r,e,a,i),Su(a,r),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Dp=Error(F(461)),mt=!1;function xt(e,t,a,i){t.child=e===null?Jg(t,null,a,i):kr(t,e.child,a,i)}function sm(e,t,a,i,r){a=a.render;var o=t.ref;if("ref"in i){var n={};for(var l in i)l!=="ref"&&(n[l]=i[l])}else n=i;return yr(t),i=bp(e,t,a,n,o,r),l=vp(),e!==null&&!mt?(yp(e,t,r),xi(e,t,r)):(be&&l&&$s(t),t.flags|=1,xt(e,t,i,r),t.child)}function dm(e,t,a,i,r){if(e===null){var o=a.type;return typeof o=="function"&&!dp(o)&&o.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=o,Ux(e,t,o,i,r)):(e=ts(a.type,null,i,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!Ep(e,r)){var n=o.memoizedProps;if(a=a.compare,a=a!==null?a:Tn,a(n,i)&&e.ref===t.ref)return xi(e,t,r)}return t.flags|=1,e=ci(o,i),e.ref=t.ref,e.return=t,t.child=e}function Ux(e,t,a,i,r){if(e!==null){var o=e.memoizedProps;if(Tn(o,i)&&e.ref===t.ref)if(mt=!1,t.pendingProps=i=o,Ep(e,r))(e.flags&131072)!==0&&(mt=!0);else return t.lanes=e.lanes,xi(e,t,r)}return xc(e,t,a,i,r)}function qx(e,t,a,i){var r=i.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|a:a,e!==null){for(i=t.child=e.child,r=0;i!==null;)r=r|i.lanes|i.childLanes,i=i.sibling;i=r&~o}else i=0,t.child=null;return um(e,t,o,a,i)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&is(t,o!==null?o.cachePool:null),o!==null?$h(t,o):uc(),ax(t);else return i=t.lanes=536870912,um(e,t,o!==null?o.baseLanes|a:a,a,i)}else o!==null?(is(t,o.cachePool),$h(t,o),ji(),t.memoizedState=null):(e!==null&&is(t,null),uc(),ji());return xt(e,t,r,a),t.child}function kn(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function um(e,t,a,i,r){var o=pp();return o=o===null?null:{parent:ht._currentValue,pool:o},t.memoizedState={baseLanes:a,cachePool:o},e!==null&&is(t,null),uc(),ax(t),e!==null&&vr(e,t,i,!0),t.childLanes=r,null}function ns(e,t){return t=rd({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function cm(e,t,a){return kr(t,e.child,null,a),e=ns(t,t.pendingProps),e.flags|=2,oa(t),t.memoizedState=null,e}function hw(e,t,a){var i=t.pendingProps,r=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(be){if(i.mode==="hidden")return e=ns(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},kn(null,e);if(cc(t),(e=et)?(e=qb(e,La),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Zi!==null?{id:Ka,overflow:Qa}:null,retryLane:536870912,hydrationErrors:null},a=Wg(e),a.return=t,t.child=a,Ct=t,et=null)):e=null,e===null)throw Yi(t);return t.lanes=536870912,null}return ns(t,i)}var o=e.memoizedState;if(o!==null){var n=o.dehydrated;if(cc(t),r)if(t.flags&256)t.flags&=-257,t=cm(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(F(558));else if(mt||vr(e,t,a,!1),r=(a&e.childLanes)!==0,mt||r){if($i.current===null){if(i=Xe,i!==null&&(n=xg(i,a),n!==0&&n!==o.retryLane))throw o.retryLane=n,Dr(e,n),Zt(i,e,n),Dp;Us()}t=cm(e,t,a)}else e=o.treeContext,et=Ca(n.nextSibling),Ct=t,be=!0,qi=null,La=!1,e!==null&&Kg(t,e),t=ns(t,i),t.flags|=134221824;return t}return e=ci(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function $r(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(F(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function xc(e,t,a,i,r){return yr(t),a=bp(e,t,a,i,void 0,r),i=vp(),e!==null&&!mt?(yp(e,t,r),xi(e,t,r)):(be&&i&&$s(t),t.flags|=1,xt(e,t,a,r),t.child)}function pm(e,t,a,i,r,o){return yr(t),t.updateQueue=null,a=rx(t,i,a,r),ix(e),i=vp(),e!==null&&!mt?(yp(e,t,o),xi(e,t,o)):(be&&i&&$s(t),t.flags|=1,xt(e,t,a,o),t.child)}function fm(e,t,a,i,r){if(yr(t),t.stateNode===null){var o=uo,n=a.contextType;typeof n=="object"&&n!==null&&(o=Dt(n)),o=new a(i,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=mc,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=i,o.state=t.memoizedState,o.refs={},hp(t),n=a.contextType,o.context=typeof n=="object"&&n!==null?Dt(n):uo,o.state=t.memoizedState,n=a.getDerivedStateFromProps,typeof n=="function"&&(Cu(t,a,n,i),o.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(n=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),n!==o.state&&mc.enqueueReplaceState(o,o.state,null),yn(t,i,o,r),vn(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){o=t.stateNode;var l=t.memoizedProps,s=Lr(a,l);o.props=s;var p=o.context,d=a.contextType;n=uo,typeof d=="object"&&d!==null&&(n=Dt(d));var c=a.getDerivedStateFromProps;d=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function",l=t.pendingProps!==l,d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l||p!==n)&&nm(t,o,i,n),Bi=!1;var u=t.memoizedState;o.state=u,yn(t,i,o,r),vn(),p=t.memoizedState,l||u!==p||Bi?(typeof c=="function"&&(Cu(t,a,c,i),p=t.memoizedState),(s=Bi||om(t,a,s,i,u,p,n))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=p),o.props=i,o.state=p,o.context=n,i=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{o=t.stateNode,sc(e,t),n=t.memoizedProps,d=Lr(a,n),o.props=d,c=t.pendingProps,u=o.context,p=a.contextType,s=uo,typeof p=="object"&&p!==null&&(s=Dt(p)),l=a.getDerivedStateFromProps,(p=typeof l=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(n!==c||u!==s)&&nm(t,o,i,s),Bi=!1,u=t.memoizedState,o.state=u,yn(t,i,o,r),vn();var f=t.memoizedState;n!==c||u!==f||Bi||e!==null&&e.dependencies!==null&&Cs(e.dependencies)?(typeof l=="function"&&(Cu(t,a,l,i),f=t.memoizedState),(d=Bi||om(t,a,d,i,u,f,s)||e!==null&&e.dependencies!==null&&Cs(e.dependencies))?(p||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,f,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,f,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||n===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||n===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=f),o.props=i,o.state=f,o.context=s,i=d):(typeof o.componentDidUpdate!="function"||n===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||n===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),i=!1)}return o=i,$r(e,t),i=(t.flags&128)!==0,o||i?(o=t.stateNode,a=i&&typeof a.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&i?(t.child=kr(t,e.child,null,r),t.child=kr(t,null,a,r)):xt(e,t,a,r),t.memoizedState=o.state,e=t.child):e=xi(e,t,r),e}function hm(e,t,a,i){return br(),t.flags|=256,xt(e,t,a,i),t.child}var bc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function vc(e){return{baseLanes:e,cachePool:Zg()}}function yc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=la),e}function _x(e,t,a){var i=t.pendingProps,r=!1,o=(t.flags&128)!==0,n;if((n=o)||(n=e!==null&&e.memoizedState===null?!1:(Et.current&2)!==0),n&&(r=!0,t.flags&=-129),n=(t.flags&32)!==0,t.flags&=-33,e===null){if(be){if(r?Vi(t):ji(),(e=et)?(e=qb(e,La),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Zi!==null?{id:Ka,overflow:Qa}:null,retryLane:536870912,hydrationErrors:null},a=Wg(e),a.return=t,t.child=a,Ct=t,et=null)):e=null,e===null)throw Yi(t);return Gp(e)?t.lanes=32:t.lanes=536870912,null}return o=i.children,i=i.fallback,r?(ji(),r=t.mode,o=rd({mode:"hidden",children:o},r),i=hr(i,r,a,null),o.return=t,i.return=t,o.sibling=i,t.child=o,i=t.child,i.memoizedState=vc(a),i.childLanes=yc(e,n,a),t.memoizedState=bc,kn(null,i)):(Vi(t),Tp(t,o))}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(s!==null)return mw(e,t,o,n,i,s,l,a)}return r?(ji(),r=i.fallback,o=t.mode,l=e.child,s=l.sibling,i=ci(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&1206910976,s!==null?r=ci(s,r):(r=hr(r,o,a,null),r.flags|=2),r.return=t,i.return=t,i.sibling=r,t.child=i,kn(null,i),i=t.child,r=e.child.memoizedState,r===null?r=vc(a):(o=r.cachePool,o!==null?(l=ht._currentValue,o=o.parent!==l?{parent:l,pool:l}:o):o=Zg(),r={baseLanes:r.baseLanes|a,cachePool:o}),i.memoizedState=r,i.childLanes=yc(e,n,a),t.memoizedState=bc,kn(e.child,i)):(Vi(t),a=e.child,e=a.sibling,a=ci(a,{mode:"visible",children:i.children}),a.return=t,a.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=a,t.memoizedState=null,a)}function Tp(e,t){return t=rd({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function rd(e,t){return e=Qt(22,e,null,t),e.lanes=0,e}function ql(e,t,a){return kr(t,e.child,null,a),e=Tp(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function mw(e,t,a,i,r,o,n,l){if(a)return t.flags&256?(Vi(t),t.flags&=-257,ql(e,t,l)):t.memoizedState!==null?(ji(),t.child=e.child,t.flags|=128,null):(ji(),o=r.fallback,n=t.mode,r=rd({mode:"visible",children:r.children},n),o=hr(o,n,l,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,kr(t,e.child,null,l),r=t.child,r.memoizedState=vc(l),r.childLanes=yc(e,i,l),t.memoizedState=bc,kn(null,r));if(Vi(t),Gp(o)){if(i=o.nextSibling&&o.nextSibling.dataset,i)var s=i.dgst;return i=s,i!==""&&(r=Error(F(419)),r.stack="",r.digest=i,Bn({value:r,source:null,stack:null})),ql(e,t,l)}if(mt||vr(e,t,l,!1),i=(l&e.childLanes)!==0,mt||i){if($i.current!==null)return ql(e,t,l);if(i=Xe,i!==null&&(r=xg(i,l),r!==0&&r!==n.retryLane))throw n.retryLane=r,Dr(e,r),Zt(i,e,r),Dp;return jc(o)||Us(),ql(e,t,l)}return jc(o)?(t.flags|=192,t.child=e.child,null):(e=n.treeContext,et=Ca(o.nextSibling),Ct=t,be=!0,qi=null,La=!1,e!==null&&Kg(t,e),t=Tp(t,r.children),t.flags|=134221824,t)}function mm(e,t,a){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),as(e.return,t,a)}function gm(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&Ms(a)===null&&(t=e),e=e.sibling}return t}function _l(e,t,a,i,r,o){var n=e.memoizedState;n===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:a,tailMode:r,treeForkCount:o}:(n.isBackwards=t,n.rendering=null,n.renderingStartTime=0,n.last=i,n.tail=a,n.tailMode=r,n.treeForkCount=o)}function Iu(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function wc(e,t,a){var i=t.pendingProps,r=i.revealOrder,o=i.tail;i=i.children;var n=Et.current;if(t.flags&128)return Nn(t,n),null;var l=(n&2)!==0;if(l?(n=n&1|2,t.flags|=128):n&=1,Nn(t,n),r==="backwards"&&e!==null?(Iu(e),xt(e,t,i,a),Iu(e)):xt(e,t,i,a),i=be?En:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&mm(e,a,t);else if(e.tag===19)mm(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":a=gm(t.child),a===null?(r=t.child,t.child=null):(r=a.sibling,a.sibling=null,Iu(t)),_l(t,!0,r,null,o,i);break;case"unstable_legacy-backwards":for(a=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Ms(e)===null){t.child=r;break}e=r.sibling,r.sibling=a,a=r,r=e}_l(t,!0,a,null,o,i);break;case"together":_l(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:a=gm(t.child),a===null?(r=t.child,t.child=null):(r=a.sibling,a.sibling=null),_l(t,!1,r,a,o,i)}return t.child}function xm(e,t,a){var i=t.pendingProps;return zi(t,t.type,i.value),xt(e,t,i.children,a),t.child}function xi(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),er|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(vr(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(F(153));if(t.child!==null){for(e=t.child,a=ci(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=ci(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Ep(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Cs(e)))}function gw(e,t,a){switch(t.tag){case 3:xs(t,t.stateNode.containerInfo),zi(t,ht,e.memoizedState.cache),br();break;case 27:case 5:Ku(t);break;case 4:xs(t,t.stateNode.containerInfo);break;case 10:zi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,cc(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return Vi(t),t.flags|=128,null;i=vr(e,t,a,!1);var r=t.child.childLanes;return i||(a&r)!==0?_x(e,t,a):(Vi(t),e=xi(e,t,a),e!==null?e.sibling:null)}Vi(t);break;case 19:if(t.flags&128)return wc(e,t,a);if(r=(e.flags&128)!==0,i=(a&t.childLanes)!==0,i||(vr(e,t,a,!1),i=(a&t.childLanes)!==0),r){if(i)return wc(e,t,a);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Nn(t,Et.current),i)break;return null;case 22:return t.lanes=0,qx(e,t,a,t.pendingProps);case 24:zi(t,ht,e.memoizedState.cache)}return xi(e,t,a)}function Gx(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)mt=!0;else{if(!Ep(e,a)&&(t.flags&128)===0)return mt=!1,gw(e,t,a);mt=(e.flags&131072)!==0}else mt=!1,be&&(t.flags&1048576)!==0&&Xg(t,En,t.index);switch(t.lanes=0,t.tag){case 16:e:{var i=t.pendingProps;if(e=dr(t.elementType),t.type=e,typeof e=="function")dp(e)?(i=Lr(e,i),t.tag=1,t=fm(null,t,e,i,a)):(t.tag=0,t=xc(null,t,e,i,a));else{if(e!=null){var r=e.$$typeof;if(r===Zc){t.tag=11,t=sm(null,t,e,i,a);break e}else if(r===Yc){t.tag=14,t=dm(null,t,e,i,a);break e}else if(r===Wa){t.tag=10,t.type=e,t=xm(null,t,a);break e}}throw t=Wu(e)||e,Error(F(306,t,""))}}return t;case 0:return xc(e,t,t.type,t.pendingProps,a);case 1:return i=t.type,r=Lr(i,t.pendingProps),fm(e,t,i,r,a);case 3:e:{if(xs(t,t.stateNode.containerInfo),e===null)throw Error(F(387));i=t.pendingProps;var o=t.memoizedState;r=o.element,sc(e,t),yn(t,i,null,a);var n=t.memoizedState;if(i=n.cache,zi(t,ht,i),i!==o.cache&&nc(t,[ht],a,!0),vn(),i=n.element,o.isDehydrated)if(o={element:i,isDehydrated:!1,cache:n.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=hm(e,t,i,a);break e}else if(i!==r){r=Sa(Error(F(424)),t),Bn(r),t=hm(e,t,i,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(et=Ca(e.firstChild),Ct=t,be=!0,qi=null,La=!0,a=Jg(t,null,i,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(br(),i===r){t=xi(e,t,a);break e}xt(e,t,i,a)}t=t.child}return t;case 26:return $r(e,t),e===null?(a=Vm(t.type,null,t.pendingProps,null))?t.memoizedState=a:be||(t.stateNode=Bb(t.type,t.pendingProps,Ui.current,t)):t.memoizedState=Vm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ku(t),e===null&&be&&(i=t.stateNode=_b(t.type,t.pendingProps,Ui.current),Ct=t,La=!0,r=et,ar(t.type)?(Wc=r,et=Ca(i.firstChild)):et=r),xt(e,t,t.pendingProps.children,a),$r(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&be&&((r=i=et)&&(i=sk(i,t.type,t.pendingProps,La),i!==null?(t.stateNode=i,Ct=t,et=Ca(i.firstChild),La=!1,r=!0):r=!1),r||Yi(t)),Ku(t),r=t.type,o=t.pendingProps,n=e!==null?e.memoizedProps:null,i=o.children,_c(r,o)?i=null:n!==null&&_c(r,n)&&(t.flags|=32),t.memoizedState!==null&&(r=bp(e,t,ow,null,null,a),No._currentValue=r),$r(e,t),xt(e,t,i,a),t.child;case 6:return e===null&&be&&((e=a=et)&&(a=dk(a,t.pendingProps,La),a!==null?(t.stateNode=a,Ct=t,et=null,e=!0):e=!1),e||Yi(t)),null;case 13:return _x(e,t,a);case 4:return xs(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=kr(t,null,i,a):xt(e,t,i,a),t.child;case 11:return sm(e,t,t.type,t.pendingProps,a);case 7:return i=t.pendingProps,$r(e,t),xt(e,t,i,a),t.child;case 8:return xt(e,t,t.pendingProps.children,a),t.child;case 12:return xt(e,t,t.pendingProps.children,a),t.child;case 10:return xm(e,t,a);case 9:return r=t.type._context,i=t.pendingProps.children,yr(t),r=Dt(r),i=i(r),t.flags|=1,xt(e,t,i,a),t.child;case 14:return dm(e,t,t.type,t.pendingProps,a);case 15:return Ux(e,t,t.type,t.pendingProps,a);case 19:return wc(e,t,a);case 31:return hw(e,t,a);case 22:return qx(e,t,a,t.pendingProps);case 24:return yr(t),i=Dt(ht),e===null?(r=pp(),r===null&&(r=Xe,o=cp(),r.pooledCache=o,o.refCount++,o!==null&&(r.pooledCacheLanes|=a),r=o),t.memoizedState={parent:i,cache:r},hp(t),zi(t,ht,r)):((e.lanes&a)!==0&&(sc(e,t),yn(t,null,null,a),vn()),r=e.memoizedState,o=t.memoizedState,r.parent!==i?(r={parent:i,cache:i},t.memoizedState=r,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=r),zi(t,ht,i)):(i=o.cache,zi(t,ht,i),i!==r.cache&&nc(t,[ht],a,!0))),xt(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:be&&$s(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:$r(e,t),xt(e,t,i.children,a),t.child;case 29:throw t.pendingProps}throw Error(F(156,t.tag))}function si(e){e.flags|=4}function Au(e,t,a,i,r){var o;if((o=(e.mode&32)!==0)&&(o=a===null?Xm(t,i):Xm(t,i)&&(i.src!==a.src||i.srcSet!==a.srcSet)),o){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(bb())e.flags|=8192;else throw gr=Is,fp}else e.flags&=-16777217}function bm(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Wb(t))if(bb())e.flags|=8192;else throw gr=Is,fp}function Gl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?hg():536870912,e.lanes|=t,Mo|=t)}function on(e,t){if(!be)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,i=null;a!==null;)a.alternate!==null&&(i=a),a=a.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function Je(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,i=0;if(t)for(var r=e.child;r!==null;)a|=r.lanes|r.childLanes,i|=r.subtreeFlags&1206910976,i|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)a|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=i,e.childLanes=a,t}function xw(e,t,a){var i=t.pendingProps;switch(up(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(t),null;case 1:return Je(t),null;case 3:return a=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),pi(ht),Lo(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Zr(t)?si(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ku())),Je(t),null;case 26:var r=t.type,o=t.memoizedState;return e===null?(si(t),o!==null?(Je(t),bm(t,o)):(Je(t),Au(t,r,null,i,a))):o?o!==e.memoizedState?(si(t),Je(t),bm(t,o)):(Je(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&si(t),Je(t),Au(t,r,e,i,a)),null;case 27:if(bs(t),a=Ui.current,r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&si(t);else{if(!i){if(t.stateNode===null)throw Error(F(166));return Je(t),t.subtreeFlags&=-33554433,null}e=Za.current,Zr(t)?jh(t,e):(e=_b(r,i,a),t.stateNode=e,si(t))}return Je(t),t.subtreeFlags&=-33554433,null;case 5:if(bs(t),r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&si(t);else{if(!i){if(t.stateNode===null)throw Error(F(166));return Je(t),t.subtreeFlags&=-33554433,null}if(o=Za.current,Zr(t))jh(t,o);else{var n=Hn(Ui.current);switch(o){case 1:o=n.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:o=n.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":o=n.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":o=n.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":o=n.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof i.is=="string"?n.createElement("select",{is:i.is}):n.createElement("select"),i.multiple?o.multiple=!0:i.size&&(o.size=i.size);break;default:o=typeof i.is=="string"?n.createElement(r,{is:i.is}):n.createElement(r)}}o[Mt]=t,o[$t]=i;e:for(n=t.child;n!==null;){if(n.tag===5||n.tag===6)o.appendChild(n.stateNode);else if(n.tag!==4&&n.tag!==27&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}t.stateNode=o;e:switch(Bt(o,r,i),r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&si(t)}}return Je(t),t.subtreeFlags&=-33554433,Au(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&si(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(F(166));if(e=Ui.current,Zr(t)){if(e=t.stateNode,a=t.memoizedProps,i=null,r=Ct,r!==null)switch(r.tag){case 27:case 5:i=r.memoizedProps}e[Mt]=t,e=!!(e.nodeValue===a||i!==null&&i.suppressHydrationWarning===!0||Tb(e.nodeValue,a)),e||Yi(t,!0)}else e=Hn(e).createTextNode(i),e[Mt]=t,t.stateNode=e}return Je(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(i=Zr(t),a!==null){if(e===null){if(!i)throw Error(F(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(F(557));e[Mt]=t}else br(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Je(t),e=!1}else a=ku(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(oa(t),t):(oa(t),null);if((t.flags&128)!==0)throw Error(F(558))}return Je(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Zr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!r)throw Error(F(318));if(r=t.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(F(317));r[Mt]=t}else br(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Je(t),r=!1}else r=ku(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return t.flags&256?(oa(t),t):(oa(t),null)}return oa(t),(t.flags&128)!==0?(t.lanes=a,t):(a=i!==null,e=e!==null&&e.memoizedState!==null,a&&(i=t.child,r=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(r=i.alternate.memoizedState.cachePool.pool),o=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(o=i.memoizedState.cachePool.pool),o!==r&&(i.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Gl(t,t.updateQueue),Je(t),null);case 4:return Lo(),e===null&&Up(t.stateNode.containerInfo),t.flags|=67108864,Je(t),null;case 10:return pi(t.type),Je(t),null;case 19:if(gp(t),i=t.memoizedState,i===null)return Je(t),null;if(r=(t.flags&128)!==0,o=i.rendering,o===null)if(r)on(i,!1);else{if(dt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Ms(e),o!==null){for(t.flags|=128,on(i,!1),e=o.updateQueue,t.updateQueue=e,Gl(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)jg(a,e),a=a.sibling;return Nn(t,Et.current&1|2),be&&di(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&sa()>Hs&&(t.flags|=128,r=!0,on(i,!1),t.lanes=4194304)}else{if(!r)if(e=Ms(o),e!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,Gl(t,e),on(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!o.alternate&&!be)return Je(t),null}else 2*sa()-i.renderingStartTime>Hs&&a!==536870912&&(t.flags|=128,r=!0,on(i,!1),t.lanes=4194304);i.isBackwards?(o.sibling=t.child,t.child=o):(e=i.last,e!==null?e.sibling=o:t.child=o,i.last=o)}if(i.tail!==null){e=i.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=sa(),e.sibling=null,o=Et.current,o=r?o&1|2:o&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!a||be?Nn(t,o):(a=o,tt(Rt,t),tt(Et,a),zt===null&&(zt=t)),be&&di(t,i.treeForkCount),e}return Je(t),null;case 22:case 23:return oa(t),mp(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(a&536870912)!==0&&(t.flags&128)===0&&(Je(t),t.subtreeFlags&6&&(t.flags|=8192)):Je(t),a=t.updateQueue,a!==null&&Gl(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==a&&(t.flags|=2048),e!==null&&Tt(mr),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),pi(ht),Je(t),null;case 25:return null;case 30:return t.flags|=33554432,Je(t),null}throw Error(F(156,t.tag))}function bw(e,t){switch(up(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return pi(ht),Lo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return bs(t),null;case 31:if(t.memoizedState!==null){if(oa(t),t.alternate===null)throw Error(F(340));br()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(oa(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(F(340));br()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return gp(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Lo(),null;case 10:return pi(t.type),null;case 22:case 23:return oa(t),mp(),e!==null&&Tt(mr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return pi(ht),null;case 25:return null;default:return null}}function Vx(e,t){switch(up(t),t.tag){case 3:pi(ht),Lo();break;case 26:case 27:case 5:bs(t);break;case 4:Lo();break;case 31:t.memoizedState!==null&&oa(t);break;case 13:oa(t);break;case 19:gp(t);break;case 10:pi(t.type);break;case 22:case 23:oa(t),mp(),e!==null&&Tt(mr);break;case 24:pi(ht)}}function Yn(e,t){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var r=i.next;a=r;do{if((a.tag&e)===e){i=void 0;var o=a.create,n=a.inst;i=o(),n.destroy=i}a=a.next}while(a!==r)}}catch(l){Ge(t,t.return,l)}}function Ji(e,t,a){try{var i=t.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var o=r.next;i=o;do{if((i.tag&e)===e){var n=i.inst,l=n.destroy;if(l!==void 0){n.destroy=void 0,r=t;var s=a,p=l;try{p()}catch(d){Ge(r,s,d)}}}i=i.next}while(i!==o)}}catch(d){Ge(t,t.return,d)}}function jx(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{tx(t,a)}catch(i){Ge(e,e.return,i)}}}function Wx(e,t,a){a.props=Lr(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(i){Ge(e,t,i)}}function Va(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var r=e.stateNode,o=hi(e.memoizedProps,r);(r.ref===null||r.ref.name!==o)&&(r.ref=zb(o)),i=r.ref;break;case 7:if(e.stateNode===null){var n=new fa(e);Yt(e.child,!1,nk,n,void 0,void 0),e.stateNode=n}i=e.stateNode;break;default:i=e.stateNode}typeof a=="function"?e.refCleanup=a(i):a.current=i}}catch(l){Ge(e,t,l)}}function At(e,t){var a=e.ref,i=e.refCleanup;if(a!==null)if(typeof i=="function")try{i()}catch(r){Ge(e,t,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(r){Ge(e,t,r)}else a.current=null}function Rs(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)Ub(e.stateNode,t[a])}function vm(e){for(var t=e.return;t!==null&&(Rp(t)&&Ub(e.stateNode,t.stateNode),!Bp(t));)t=t.return}function Sn(e){for(var t=e.return;t!==null&&(Rp(t)&&lk(e.stateNode,t.stateNode),!Bp(t));)t=t.return}function Bp(e){return e.tag===5||e.tag===3||e.tag===27}function Rp(e){return e&&e.tag===7&&e.stateNode!==null}function kc(e){var t=e.type,a=e.memoizedProps,i=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&i.focus();break e;case"img":a.src?i.src=a.src:a.srcSet&&(i.srcset=a.srcSet)}}catch(r){Ge(e,e.return,r)}}function Mu(e,t,a){try{var i=e.stateNode;_w(i,e.type,a,t),i[$t]=t}catch(r){Ge(e,e.return,r)}}function Xx(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ar(e.type)||e.tag===4}function Du(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Xx(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ar(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Sc(e,t,a,i){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(r,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(r),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Xa)),Rs(e,i),Ie=!0;else if(r!==4&&(r===27&&(Rs(e,i),i=null,ar(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(Sc(e,t,a,i),e=e.sibling;e!==null;)Sc(e,t,a,i),e=e.sibling}function Ns(e,t,a,i){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?a.insertBefore(r,t):a.appendChild(r),Rs(e,i),Ie=!0;else if(r!==4&&(r===27&&(Rs(e,i),i=null,ar(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Ns(e,t,a,i),e=e.sibling;e!==null;)Ns(e,t,a,i),e=e.sibling}function Kx(e){var t=e.stateNode,a=e.memoizedProps;try{for(var i=e.type,r=t.attributes;r.length;)t.removeAttributeNode(r[0]);Bt(t,i,a),t[Mt]=e,t[$t]=a}catch(o){Ge(e,e.return,o)}}var Ps=!1,na=null;function ym(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ps=!0)}var ja=null;function wm(){var e=ja;return ja=null,e}var Kt=0;function Uo(e,t,a,i,r){return Kt=0,Qx(e.child,t,a,i,r)}function Qx(e,t,a,i,r){for(var o=!1;e!==null;){if(e.tag===5){var n=e.stateNode;if(i!==null){var l=Gc(n);i.push(l),l.view&&(o=!0)}else o||Gc(n).view&&(o=!0);Ps=!0,Rb(n,Kt===0?t:t+"_"+Kt,a),Kt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||Qx(e.child,t,a,i,r)&&(o=!0));e=e.sibling}return o}function $a(e,t){for(;e!==null;)e.tag===5?Nb(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||$a(e.child,t)),e=e.sibling}function ls(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(ls(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(F(544));var a=t.name;t=yi(t.default,t.share),t!=="none"&&(Uo(e,a,t,null,!1)||$a(e.child,!1))}e=e.sibling}}function Lc(e,t){if(e.tag===30){var a=e.stateNode,i=e.memoizedProps,r=hi(i,a),o=yi(i.default,a.paired?i.share:i.enter);o!=="none"?Uo(e,r,o,null,!1)?(ls(e),a.paired||t||Do(e,i.onEnter)):$a(e.child,!1):ls(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Lc(e,t),e=e.sibling;else ls(e)}function Cc(e){if(na!==null&&na.size!==0){var t=na;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,i=a.name;if(i!=null&&i!=="auto"){var r=t.get(i);if(r!==void 0){var o=yi(a.default,a.share);if(o!=="none"&&(Uo(e,i,o,null,!1)?(o=e.stateNode,r.paired=o,o.paired=r,Do(e,a.onShare)):$a(e.child,!1)),t.delete(i),t.size===0)break}}}Cc(e)}e=e.sibling}}}function Ic(e){if(e.tag===30){var t=e.memoizedProps,a=hi(t,e.stateNode),i=na!==null?na.get(a):void 0,r=yi(t.default,i!==void 0?t.share:t.exit);r!=="none"&&(Uo(e,a,r,null,!1)?i!==void 0?(r=e.stateNode,i.paired=r,r.paired=i,na.delete(a),Do(e,t.onShare)):Do(e,t.onExit):$a(e.child,!1)),na!==null&&Cc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ic(e),e=e.sibling;else na!==null&&Cc(e)}function Zx(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=hi(t,e.stateNode);t=yi(t.default,t.update),e.flags&=-5,t!=="none"&&Uo(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Zx(e);e=e.sibling}}function Ac(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,$a(e.child,!1))}Ac(e)}e=e.sibling}}function ss(e){if(e.tag===30)e.stateNode.paired=null,$a(e.child,!1),Ac(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ss(e),e=e.sibling;else Ac(e)}function Yx(e){for(e=e.child;e!==null;)e.tag===30?$a(e.child,!1):(e.subtreeFlags&33554432)!==0&&Yx(e),e=e.sibling}function Np(e,t,a,i,r,o,n){for(var l=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(o!==null&&Kt<o.length){var p=o[Kt],d=Gc(s);(p.view||d.view)&&(l=!0);var c;if(c=(e.flags&4)===0)if(d.clip)c=!0;else{c=p.rect;var u=d.rect;c=c.y!==u.y||c.x!==u.x||c.height!==u.height||c.width!==u.width}c&&(e.flags|=4),d.abs?d=!p.abs:(p=p.rect,d=d.rect,d=p.height!==d.height||p.width!==d.width),d&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Rb(s,Kt===0?a:a+"_"+Kt,r),l&&(e.flags&4)!==0||(ja===null&&(ja=[]),ja.push(s,Kt===0?i:i+"_"+Kt,t.memoizedProps)),Kt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n?e.flags|=t.flags&32:Np(e,t.child,a,i,r,o,n)&&(l=!0));t=t.sibling}return l}function $x(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,i=e.stateNode,r=hi(a,i),o=yi(a.default,a.update);if(t){i=i.clones;var n=i===null?null:i.map(Kw)}else n=e.memoizedState,e.memoizedState=null;i=e;var l=e.child;Kt=0,r=Np(i,l,r,r,o,n,!1),(e.flags&4)!==0&&r&&(t||Do(e,a.onUpdate))}else(e.subtreeFlags&33554432)!==0&&$x(e,t);e=e.sibling}}var kt=!1,ze=!1,qa=!1,Tu=!1,km=typeof WeakSet=="function"?WeakSet:Set,St=null,_a=!1,fn=!1,zs=!1,Mc=!1;function vw(e,t,a){if(e=e.containerInfo,Uc=Po,e=Fg(e),np(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var r=i.getSelection&&i.getSelection();if(r&&r.rangeCount!==0){i=r.anchorNode;var o=r.anchorOffset,n=r.focusNode;r=r.focusOffset;try{i.nodeType,n.nodeType}catch{i=null;break e}var l=0,s=-1,p=-1,d=0,c=0,u=e,f=null;t:for(;;){for(var v;u!==i||o!==0&&u.nodeType!==3||(s=l+o),u!==n||r!==0&&u.nodeType!==3||(p=l+r),u.nodeType===3&&(l+=u.nodeValue.length),(v=u.firstChild)!==null;)f=u,u=v;for(;;){if(u===e)break t;if(f===i&&++d===o&&(s=l),f===n&&++c===r&&(p=l),(v=u.nextSibling)!==null)break;u=f,f=u.parentNode}u=v}i=s===-1||p===-1?null:{start:s,end:p}}else i=null}i=i||{start:0,end:0}}else i=null;for(qc={focusedElem:e,selectionRange:i},Po=!1,a=(a&335544064)===a,St=t,t=a?9270:1024;St!==null;){if(e=St,a&&(i=e.deletions,i!==null))for(o=0;o<i.length;o++)a&&Ic(i[o]);if(e.alternate===null&&(e.flags&2)!==0)a&&ym(e),Vl(a);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&a&&Ic(i),Vl(a);continue}else if(i!==null&&i.memoizedState!==null){a&&ym(e),Vl(a);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,St=i):(a&&Zx(e),Vl(a))}}na=null}function Vl(e){for(;St!==null;){var t=St,a=e,i=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((r&1024)!==0&&i!==null){a=void 0,r=i.memoizedProps,i=i.memoizedState;var o=t.stateNode;try{var n=Lr(t.type,r);a=o.getSnapshotBeforeUpdate(n,i),o.__reactInternalSnapshotBeforeUpdate=a}catch(l){Ge(t,t.return,l)}}break;case 3:if((r&1024)!==0){if(i=t.stateNode.containerInfo,a=i.nodeType,a===9)Vc(i);else if(a===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Vc(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&i!==null&&(a=hi(i.memoizedProps,i.stateNode),r=t.memoizedProps,r=yi(r.default,r.update),r!=="none"&&Uo(i,a,r,i.memoizedState=[],!0));break;default:if((r&1024)!==0)throw Error(F(163))}if(i=t.sibling,i!==null){i.return=t.return,St=i;break}St=t.return}}function Jx(e,t,a){var i=a.flags;switch(a.tag){case 0:case 11:case 15:Ga(e,a),i&4&&Yn(5,a);break;case 1:if(Ga(e,a),i&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(n){Ge(a,a.return,n)}else{var r=Lr(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(r,t,e.__reactInternalSnapshotBeforeUpdate)}catch(n){Ge(a,a.return,n)}}i&64&&jx(a),i&512&&Va(a,a.return);break;case 3:if(Ga(e,a),i&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{tx(e,t)}catch(n){Ge(a,a.return,n)}}break;case 27:t===null&&i&4&&Kx(a);case 26:case 5:Ga(e,a),t===null&&i&4&&kc(a),i&512&&Va(a,a.return);break;case 12:Ga(e,a);break;case 31:Ga(e,a),i&4&&ib(e,a);break;case 13:Ga(e,a),i&4&&rb(e,a),i&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Ew.bind(null,a),uk(e,a))));break;case 22:if(i=a.memoizedState!==null||kt,!i){var o=t!==null&&t.memoizedState!==null||ze;t=kt,r=ze,kt=i,(ze=o)&&!r?(i=2,(a.subtreeFlags&8772)!==0&&(i|=1),Da(e,a,i)):Ga(e,a),kt=t,ze=r}break;case 30:Ga(e,a),i&512&&Va(a,a.return);break;case 7:i&512&&Va(a,a.return);default:Ga(e,a)}}function Dc(e,t){for(e=e.child;e!==null;)eb(e,t),e=e.sibling}function eb(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var i=a.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var r=e.stateNode,o=e.memoizedProps.style,n=o!=null&&o.hasOwnProperty("display")?o.display:null;r.style.display=n==null||typeof n=="boolean"?"":(""+n).trim()}}catch(s){Ge(e,e.return,s)}Tc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Ie=!0}catch(s){Ge(e,e.return,s)}break;case 18:try{var l=e.stateNode;t?Hm(l,!0):Hm(e.stateNode,!1)}catch(s){Ge(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Dc(e,t);break;default:Dc(e,t)}}function Tc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,i=t;switch(a.tag){case 4:eb(a,i);break e;case 22:a.memoizedState===null&&Tc(a,i);break e;default:Tc(a,i)}}e=e.sibling}}function tb(e){var t=e.alternate;t!==null&&(e.alternate=null,tb(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ws(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ot=null,Wt=!1;function Ma(e,t,a){for(a=a.child;a!==null;)ab(e,t,a),a=a.sibling}function ab(e,t,a){if(da&&typeof da.onCommitFiberUnmount=="function")try{da.onCommitFiberUnmount(Vn,a)}catch{}switch(a.tag){case 26:ze||At(a,t),Ma(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ze&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ze||At(a,t),Sn(a);var i=ot,r=Wt;ar(a.type)&&(ot=a.stateNode,Wt=!1),Ma(e,t,a),Gb(a.stateNode,a.type,a.memoizedProps),ot=i,Wt=r;break;case 5:ze||At(a,t),Sn(a);case 6:if(a.tag===6&&Sn(a),i=ot,r=Wt,ot=null,Ma(e,t,a),ot=i,Wt=r,ot!==null)if(Wt)try{(ot.nodeType===9?ot.body:ot.nodeName==="HTML"?ot.ownerDocument.body:ot).removeChild(a.stateNode),Ie=!0}catch(o){Ge(a,t,o)}else try{ot.removeChild(a.stateNode),Ie=!0}catch(o){Ge(a,t,o)}break;case 18:ot!==null&&(Wt?(e=ot,Fm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),zo(e)):Fm(ot,a.stateNode));break;case 4:i=ot,r=Wt,ot=a.stateNode.containerInfo,Wt=!0,Ma(e,t,a),ot=i,Wt=r;break;case 0:case 11:case 14:case 15:Ji(2,a,t),ze||Ji(4,a,t),Ma(e,t,a);break;case 1:ze||(At(a,t),i=a.stateNode,typeof i.componentWillUnmount=="function"&&Wx(a,t,i)),Ma(e,t,a);break;case 21:Ma(e,t,a);break;case 22:ze=(i=ze)||a.memoizedState!==null,Ma(e,t,a),ze=i;break;case 30:At(a,t),Ma(e,t,a);break;case 7:ze||At(a,t),Ma(e,t,a);break;default:Ma(e,t,a)}}function ib(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{zo(e)}catch(a){Ge(t,t.return,a)}}}function rb(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{zo(e)}catch(a){Ge(t,t.return,a)}}function yw(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new km),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new km),t;default:throw Error(F(435,e.tag))}}function jl(e,t){var a=yw(e);t.forEach(function(i){if(!a.has(i)){a.add(i);var r=Bw.bind(null,e,i);i.then(r,r)}})}function qt(e,t,a){var i=t.deletions;if(i!==null)for(var r=0;r<i.length;r++){var o=i[r],n=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 27:if(ar(s.type)){ot=s.stateNode,Wt=!1;break e}break;case 5:ot=s.stateNode,Wt=!1;break e;case 3:case 4:ot=s.stateNode.containerInfo,Wt=!0;break e}s=s.return}if(ot===null)throw Error(F(160));ab(n,l,o),ot=null,Wt=!1,n=o.alternate,n!==null&&(n.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ob(t,e,a),t=t.sibling}var Ta=null;function ob(e,t,a){var i=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var o=0;o<i.length;o++){var n=i[o];n.ref.impl=n.nextImpl}qt(t,e,a),_t(e),r&4&&(Ji(3,e,e.return),Yn(3,e),Ji(5,e,e.return));break;case 1:qt(t,e,a),_t(e),r&512&&(ze||i===null||At(i,i.return)),r&64&&kt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(o=Ta,qt(t,e,a),_t(e),r&512&&(ze||i===null||At(i,i.return)),r&4)if(r=i!==null?i.memoizedState:null,a=e.memoizedState,i===null)if(a===null)if(e.stateNode===null)if(kt)e.stateNode=Bb(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,r=o.ownerDocument||o;t:switch(t){case"title":i=r.getElementsByTagName("title")[0],(!i||i[Xn]||i[Mt]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=r.createElement(t),r.head.insertBefore(i,r.querySelector("head > title"))),Bt(i,t,a),i[Mt]=e,Lt(i),t=i;break e;case"link":if(o=Wm("link","href",r).get(t+(a.href||""))){for(n=0;n<o.length;n++)if(i=o[n],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){o.splice(n,1);break t}}i=r.createElement(t),Bt(i,t,a),r.head.appendChild(i);break;case"meta":if(o=Wm("meta","content",r).get(t+(a.content||""))){for(n=0;n<o.length;n++)if(i=o[n],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){o.splice(n,1);break t}}i=r.createElement(t),Bt(i,t,a),r.head.appendChild(i);break;default:throw Error(F(468,t))}i[Mt]=e,Lt(i),t=i}e.stateNode=t}else kt||Xc(o,e.type,e.stateNode);else e.stateNode=jm(o,a,e.memoizedProps);else r!==a?(r===null?(t=i.stateNode,t===null||ze||t.parentNode.removeChild(t)):r.count--,a===null?kt||Xc(o,e.type,e.stateNode):jm(o,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Mu(e,e.memoizedProps,i.memoizedProps);break;case 27:qt(t,e,a),_t(e),r&512&&(ze||i===null||At(i,i.return)),i!==null&&r&4&&Mu(e,e.memoizedProps,i.memoizedProps);break;case 5:if(o=qa,qa=!1,qt(t,e,a),qa=o,_t(e),r&512&&(ze||i===null||At(i,i.return)),e.flags&32){t=e.stateNode;try{Io(t,""),Ie=!0}catch(d){Ge(e,e.return,d)}}r&4&&e.stateNode!=null&&(t=e.memoizedProps,Mu(e,t,i!==null?i.memoizedProps:t)),r&1024&&(Tu=!0);break;case 6:if(qt(t,e,a),_t(e),r&4){if(e.stateNode===null)throw Error(F(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,Ie=!0}catch(d){Ge(e,e.return,d)}}break;case 3:if(Ie=!1,ps=null,o=Ta,Ta=On(t.containerInfo),qt(t,e,a),Ta=o,_t(e),r&4&&i!==null&&i.memoizedState.isDehydrated)try{zo(t.containerInfo)}catch(d){Ge(e,e.return,d)}Tu&&(Tu=!1,nb(e)),Ie=!1;break;case 4:r=qa,qa=kt,i=Mh(),o=Ta,Ta=On(e.stateNode.containerInfo),qt(t,e,a),_t(e),Ta=o,Ie&&fn&&(zs=!0),Ie=i,qa=r;break;case 12:qt(t,e,a),_t(e);break;case 31:qt(t,e,a),_t(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,jl(e,t)));break;case 13:qt(t,e,a),_t(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(od=sa()),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,jl(e,t)));break;case 22:o=e.memoizedState!==null,n=i!==null&&i.memoizedState!==null;var l=kt,s=ze,p=qa;kt=l||o,qa=p||o,ze=s||n,qt(t,e,a),ze=s,qa=p,kt=l,_t(e),r&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||i===null||n||kt||ze||(t=n||ze,a=kt,i=ze,kt=o||kt,ze=t,Ti(e,2),kt=a,ze=i),!o&&qa||Dc(e,o)),r&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,jl(e,a))));break;case 19:qt(t,e,a),_t(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,jl(e,t)));break;case 30:r&512&&(ze||i===null||At(i,i.return)),r=Mh(),o=fn,n=(a&335544064)===a,l=e.memoizedProps,fn=n&&yi(l.default,l.update)!=="none",qt(t,e,a),_t(e),n&&i!==null&&Ie&&(e.flags|=4),fn=o,Ie=r;break;case 21:break;case 7:r&512&&(ze||i===null||At(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:qt(t,e,a),_t(e)}}function _t(e){var t=e.flags;if(t&2){try{for(var a,i=e.return;i!==null;){if(Xx(i)){a=i;break}i=i.return}i=null;for(var r=e.return;r!==null;){if(Rp(r)){var o=r.stateNode;i===null?i=[o]:i.push(o)}if(Bp(r))break;r=r.return}var n=i;if(a==null)throw Error(F(160));switch(a.tag){case 27:var l=a.stateNode,s=Du(e);Ns(e,s,l,n);break;case 5:var p=a.stateNode;a.flags&32&&(Io(p,""),a.flags&=-33);var d=Du(e);Ns(e,d,p,n);break;case 3:case 4:var c=a.stateNode.containerInfo,u=Du(e);Sc(e,u,c,n);break;default:throw Error(F(161))}}catch(f){Ge(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function nb(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;nb(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Po=!0,t.reset(),Po=!1),e=e.sibling}}function Yr(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)lb(t,e),t=t.sibling;else $x(t,!1)}function lb(e,t){var a=e.alternate;if(a===null)Lc(e,!1);else switch(e.tag){case 3:if(Mc=_a=!1,wm(),Yr(t,e),!_a&&!zs){if(e=ja,e!==null)for(var i=0;i<e.length;i+=3){a=e[i];var r=e[i+1];Nb(a,e[i+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Mc=!0}ja=null;break;case 5:Yr(t,e);break;case 4:i=_a,_a=!1,Yr(t,e),_a&&(zs=!0),_a=i;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Lc(e,!1):Yr(t,e));break;case 30:i=_a,r=wm(),_a=!1,Yr(t,e),_a&&(e.flags|=4);var o=e.memoizedProps,n=e.stateNode;t=hi(o,n),n=hi(a.memoizedProps,n);var l=yi(o.default,o.update);l==="none"?t=!1:(o=a.memoizedState,a.memoizedState=null,a=e.child,Kt=0,t=Np(e,a,t,n,l,o,!0),Kt!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Do(e,e.memoizedProps.onUpdate),ja=r):r!==null&&(r.push.apply(r,ja),ja=r),_a=(e.flags&32)!==0?!0:i;break;default:Yr(t,e)}}function Ga(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Jx(e,t.alternate,t),t=t.sibling}function Ti(e,t){for(e=e.child;e!==null;){var a=e,i=t;switch(a.tag){case 0:case 11:case 14:case 15:Ji(4,a,a.return),Ti(a,i);break;case 1:At(a,a.return);var r=a.stateNode;typeof r.componentWillUnmount=="function"&&Wx(a,a.return,r),Ti(a,i);break;case 27:(i&2)!==0&&Gb(a.stateNode,a.type,a.memoizedProps);case 5:At(a,a.return),a.tag!==5&&a.tag!==27||Sn(a),Ti(a,i);break;case 6:Sn(a);break;case 26:At(a,a.return),r=a.stateNode,a.memoizedState!==null||r===null||ze||r.parentNode.removeChild(r),Ti(a,i);break;case 22:a.memoizedState===null&&Ti(a,i);break;case 30:At(a,a.return),Ti(a,i);break;case 7:At(a,a.return);default:Ti(a,i)}e=e.sibling}}function Da(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var i=t.alternate,r=e,o=t,n=o.flags,l=(a&1)!==0;switch(o.tag){case 0:case 11:case 15:Da(r,o,a),Yn(4,o);break;case 1:if(Da(r,o,a),i=o,r=i.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(d){Ge(i,i.return,d)}if(i=o,r=i.updateQueue,r!==null){var s=i.stateNode;try{var p=r.shared.hiddenCallbacks;if(p!==null)for(r.shared.hiddenCallbacks=null,r=0;r<p.length;r++)ex(p[r],s)}catch(d){Ge(i,i.return,d)}}l&&n&64&&jx(o),Va(o,o.return);break;case 27:(a&2)!==0&&Kx(o);case 5:o.tag!==5&&o.tag!==27||vm(o),Da(r,o,a),l&&i===null&&n&4&&kc(o),Va(o,o.return);break;case 6:vm(o);break;case 26:s=o.stateNode,o.memoizedState!==null||s===null||kt||Xc(On(s.ownerDocument),o.type,s),Da(r,o,a),l&&i===null&&n&4&&kc(o),Va(o,o.return);break;case 12:Da(r,o,a);break;case 31:Da(r,o,a),l&&n&4&&ib(r,o);break;case 13:Da(r,o,a),l&&n&4&&rb(r,o);break;case 22:o.memoizedState===null&&Da(r,o,a),Va(o,o.return);break;case 30:Da(r,o,a),Va(o,o.return);break;case 7:Va(o,o.return);default:Da(r,o,a)}t=t.sibling}}function Pp(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Qn(a))}function zp(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Qn(e))}function ba(e,t,a,i){var r=(a&335544064)===a;if(t.subtreeFlags&(r?10262:10256))for(t=t.child;t!==null;)sb(e,t,a,i),t=t.sibling;else r&&Yx(t)}function sb(e,t,a,i){var r=(a&335544064)===a;r&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ss(t);var o=t.flags;switch(t.tag){case 0:case 11:case 15:ba(e,t,a,i),o&2048&&Yn(9,t);break;case 1:ba(e,t,a,i);break;case 3:ba(e,t,a,i),r&&Mc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,t.alternate!==null&&(o=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==o&&(t.refCount++,o!=null&&Qn(o)));break;case 12:if(o&2048){ba(e,t,a,i),o=t.stateNode;try{var n=t.memoizedProps,l=n.id,s=n.onPostCommit;typeof s=="function"&&s(l,t.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(p){Ge(t,t.return,p)}}else ba(e,t,a,i);break;case 31:ba(e,t,a,i);break;case 13:ba(e,t,a,i);break;case 23:break;case 22:n=t.stateNode,l=t.alternate,t.memoizedState!==null?(r&&l!==null&&l.memoizedState===null&&ss(l),n._visibility&2?ba(e,t,a,i):Ln(e,t)):(r&&l!==null&&l.memoizedState!==null&&ss(t),n._visibility&2?ba(e,t,a,i):(n._visibility|=2,Jr(e,t,a,i,(t.subtreeFlags&10256)!==0||!1))),o&2048&&Pp(l,t);break;case 24:ba(e,t,a,i),o&2048&&zp(t.alternate,t);break;case 30:r&&(o=t.alternate,o!==null&&($a(o.child,!0),$a(t.child,!0))),ba(e,t,a,i);break;default:ba(e,t,a,i)}}function Jr(e,t,a,i,r){for(r=r&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,n=t,l=a,s=i,p=n.flags;switch(n.tag){case 0:case 11:case 15:Jr(o,n,l,s,r),Yn(8,n);break;case 23:break;case 22:var d=n.stateNode;n.memoizedState!==null?d._visibility&2?Jr(o,n,l,s,r):Ln(o,n):(d._visibility|=2,Jr(o,n,l,s,r)),r&&p&2048&&Pp(n.alternate,n);break;case 24:Jr(o,n,l,s,r),r&&p&2048&&zp(n.alternate,n);break;default:Jr(o,n,l,s,r)}t=t.sibling}}function Ln(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,i=t,r=i.flags;switch(i.tag){case 22:Ln(a,i),r&2048&&Pp(i.alternate,i);break;case 24:Ln(a,i),r&2048&&zp(i.alternate,i);break;default:Ln(a,i)}t=t.sibling}}var ur=8192;function lr(e,t,a){if(e.subtreeFlags&ur)for(e=e.child;e!==null;)db(e,t,a),e=e.sibling}function db(e,t,a){switch(e.tag){case 26:lr(e,t,a),e.flags&ur&&(e.memoizedState!==null?Lk(a,Ta,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Km(a,e)));break;case 5:lr(e,t,a),e.flags&ur&&(e=e.stateNode,(t&335544128)===t&&Km(a,e));break;case 3:case 4:var i=Ta;Ta=On(e.stateNode.containerInfo),lr(e,t,a),Ta=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=ur,ur=16777216,lr(e,t,a),ur=i):lr(e,t,a));break;case 30:if((e.flags&ur)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var r=e.stateNode;r.paired=null,na===null&&(na=new Map),na.set(i,r)}lr(e,t,a);break;default:lr(e,t,a)}}function ub(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function nn(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var i=t[a];St=i,pb(i,e)}ub(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)cb(e),e=e.sibling}function cb(e){switch(e.tag){case 0:case 11:case 15:nn(e),e.flags&2048&&Ji(9,e,e.return);break;case 3:nn(e);break;case 12:nn(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ds(e)):nn(e);break;default:nn(e)}}function ds(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var i=t[a];St=i,pb(i,e)}ub(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ji(8,t,t.return),ds(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,ds(t));break;default:ds(t)}e=e.sibling}}function pb(e,t){for(;St!==null;){var a=St;switch(a.tag){case 0:case 11:case 15:Ji(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var i=a.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Qn(a.memoizedState.cache)}if(i=a.child,i!==null)i.return=a,St=i;else e:for(a=e;St!==null;){i=St;var r=i.sibling,o=i.return;if(tb(i),i===a){St=null;break e}if(r!==null){r.return=o,St=r;break e}St=o}}}var ww={getCacheForType:function(e){var t=Dt(ht),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return Dt(ht).controller.signal}},kw=typeof WeakMap=="function"?WeakMap:Map,Ee=0,Xe=null,Le=null,Ce=0,qe=0,ia=null,Fi=!1,qo=!1,Fp=!1,bi=0,dt=0,er=0,xr=0,Fs=0,la=0,Mo=0,Cn=null,Xt=null,Ec=!1,od=0,fb=0,Hs=1/0,Os=null,Wi=null,lt=0,Ba=null,Cr=null,Ya=0,Bc=0,Rc=null,hb=null,wo=null,ko=null,So=null,In=0,us=null;function ca(){return(Ee&2)!==0&&Ce!==0?Ce&-Ce:me.T!==null?Op():bg()}function mb(){if(la===0)if((Ce&536870912)===0||be){var e=Bl;Bl<<=1,(Bl&3932160)===0&&(Bl=262144),la=e}else la=536870912;return e=Rt.current,e!==null&&(e.flags|=32),la}function Do(e,t){if(t!=null){var a=e.stateNode,i=a.ref;i===null&&(i=a.ref=zb(hi(e.memoizedProps,a))),ko===null&&(ko=[]),ko.push(t.bind(null,i))}}function Zt(e,t,a){(e===Xe&&(qe===2||qe===9)||e.cancelPendingCommit!==null)&&(To(e,0),Hi(e,Ce,la,!1)),Wn(e,a),((Ee&2)===0||e!==Xe)&&(e===Xe&&((Ee&2)===0&&(xr|=a),dt===4&&Hi(e,Ce,la,!1)),ei(e))}function gb(e,t,a){if((Ee&6)!==0)throw Error(F(327));var i=!a&&(t&127)===0&&(t&e.expiredLanes)===0||jn(e,t),r=i?Cw(e,t):Eu(e,t,!0),o=i;do{if(r===0){qo&&!i&&Hi(e,t,0,!1);break}else{if(a=e.current.alternate,o&&!Sw(a)){r=Eu(e,t,!1),o=!1;continue}if(r===2){if(o=t,e.errorRecoveryDisabledLanes&o)var n=0;else n=e.pendingLanes&-536870913,n=n!==0?n:n&536870912?536870912:0;if(n!==0){t=n;e:{var l=e;r=Cn;var s=l.current.memoizedState.isDehydrated;if(s&&(To(l,n).flags|=256),n=Eu(l,n,!1),n!==2&&n!==6){if(Fp&&!s){l.errorRecoveryDisabledLanes|=o,xr|=o,r=4;break e}o=Xt,Xt=r,o!==null&&(Xt===null?Xt=o:Xt.push.apply(Xt,o))}r=n}if(o=!1,r!==2)continue}}if(r===1){To(e,0),Hi(e,t,0,!0);break}e:{switch(i=e,o=r,o){case 0:case 1:throw Error(F(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Hi(i,t,la,!Fi);break e;case 2:Xt=null;break;case 3:case 5:break;default:throw Error(F(329))}if((t&62914560)===t&&(r=od+300-sa(),10<r)){if(Hi(i,t,la,!Fi),js(i,0,!0)!==0)break e;Ya=t,i.timeoutHandle=qp(Sm.bind(null,i,a,Xt,Os,Ec,t,la,xr,Mo,Fi,o,"Throttled",-0,0),r);break e}Sm(i,a,Xt,Os,Ec,t,la,xr,Mo,Fi,o,null,-0,0)}}break}while(!0);ei(e)}function Sm(e,t,a,i,r,o,n,l,s,p,d,c,u,f){e.timeoutHandle=-1;var v=t.subtreeFlags,b=(o&335544064)===o;if(c=null,(b||v&8192||(v&16785408)===16785408)&&(c={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Xa},na=null,db(t,o,c),b&&(v=c,b=e.containerInfo,b=(b.nodeType===9?b:b.ownerDocument).__reactViewTransition,b!=null&&(v.count++,v.waitingForViewTransition=!0,v=Un.bind(v),b.finished.then(v,v))),v=(o&62914560)===o?od-sa():(o&4194048)===o?fb-sa():0,v=Ck(c,v),v!==null)){Ya=o,e.cancelPendingCommit=v(Cm.bind(null,e,t,o,a,i,r,n,l,s,p,d,c,null,u,f)),Hi(e,o,n,!p);return}Cm(e,t,o,a,i,r,n,l,s,p,d,c)}function Sw(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var i=0;i<a.length;i++){var r=a[i],o=r.getSnapshot;r=r.value;try{if(!pa(o(),r))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Hi(e,t,a,i){t=fg(e,t),t&=~Fs,t&=~xr,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var r=t;0<r;){var o=31-ua(r),n=1<<o;i[o]=-1,r&=~n}a!==0&&mg(e,a,t)}function nd(){return(Ee&6)===0?($n(0,!1),!1):!0}function Hp(){if(Le!==null){if(qe===0)var e=Le.return;else e=Le,ui=Tr=null,wp(e),bo=null,Rn=0,e=Le;for(;e!==null;)Vx(e.alternate,e),e=e.return;Le=null}}function To(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,jw(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ya=0,Hp(),Xe=e,Le=a=ci(e.current,null),Ce=t,qe=0,ia=null,Fi=!1,qo=jn(e,t),Fp=!1,Mo=la=Fs=xr=er=dt=0,Xt=Cn=null,Ec=!1,bi=fg(e,t),Zs(),a}function xb(e,t){xe=null,me.H=Es,t===Oo||t===Js?(t=Zh(),qe=3):t===fp?(t=Zh(),qe=4):qe=t===Dp?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ia=t,Le===null&&(dt=1,Bs(e,Sa(t,e.current)))}function bb(){var e=Rt.current;return e===null?!0:(Ce&4194048)===Ce?zt===null:(Ce&62914560)===Ce||(Ce&536870912)!==0?e===zt:!1}function vb(){var e=me.H;return me.H=Es,e===null?Es:e}function yb(){var e=me.A;return me.A=ww,e}function Us(){dt=4,Fi||(Ce&4194048)!==Ce&&Rt.current!==null||(qo=!0),(er&134217727)===0&&(xr&134217727)===0||Xe===null||Hi(Xe,Ce,la,!1)}function Eu(e,t,a){var i=Ee;Ee|=2;var r=vb(),o=yb();(Xe!==e||Ce!==t)&&(Os=null,To(e,t)),t=!1;var n=dt;e:do try{if(qe!==0&&Le!==null){var l=Le,s=ia;switch(qe){case 8:Hp(),n=6;break e;case 3:case 2:case 9:case 6:Rt.current===null&&(t=!0);var p=qe;if(qe=0,ia=null,fo(e,l,s,p),a&&qo){n=0;break e}break;default:p=qe,qe=0,ia=null,fo(e,l,s,p)}}Lw(),n=dt;break}catch(d){xb(e,d)}while(!0);return t&&e.shellSuspendCounter++,ui=Tr=null,Ee=i,me.H=r,me.A=o,Le===null&&(Xe=null,Ce=0,Zs()),n}function Lw(){for(;Le!==null;)wb(Le)}function Cw(e,t){var a=Ee;Ee|=2;var i=vb(),r=yb();Xe!==e||Ce!==t?(Os=null,Hs=sa()+500,To(e,t)):qo=jn(e,t);e:do try{if(qe!==0&&Le!==null){t=Le;var o=ia;t:switch(qe){case 1:qe=0,ia=null,fo(e,t,o,1);break;case 2:case 9:if(Qh(o)){qe=0,ia=null,Lm(t);break}t=function(){qe!==2&&qe!==9||Xe!==e||(qe=7),ei(e)},o.then(t,t);break e;case 3:qe=7;break e;case 4:qe=5;break e;case 7:Qh(o)?(qe=0,ia=null,Lm(t)):(qe=0,ia=null,fo(e,t,o,7));break;case 5:var n=null;switch(Le.tag){case 26:n=Le.memoizedState;case 5:case 27:var l=Le;if(n?Wb(n):l.stateNode.complete){qe=0,ia=null;var s=l.sibling;if(s!==null)Le=s;else{var p=l.return;p!==null?(Le=p,ld(p)):Le=null}break t}}qe=0,ia=null,fo(e,t,o,5);break;case 6:qe=0,ia=null,fo(e,t,o,6);break;case 8:Hp(),dt=6;break e;default:throw Error(F(462))}}Iw();break}catch(d){xb(e,d)}while(!0);return ui=Tr=null,me.H=i,me.A=r,Ee=a,Le!==null?0:(Xe=null,Ce=0,Zs(),dt)}function Iw(){for(;Le!==null&&!G1();)wb(Le)}function wb(e){var t=Gx(e.alternate,e,bi);e.memoizedProps=e.pendingProps,t===null?ld(e):Le=t}function Lm(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=pm(a,t,t.pendingProps,t.type,void 0,Ce);break;case 11:t=pm(a,t,t.pendingProps,t.type.render,t.ref,Ce);break;case 5:wp(t);var i=t;i===Ct&&(be?(Ls(i),i.tag===5&&i.stateNode!=null&&(et=i.stateNode)):(Ls(i),be=!0));default:Vx(a,t),t=Le=jg(t,bi),t=Gx(a,t,bi)}e.memoizedProps=e.pendingProps,t===null?ld(e):Le=t}function fo(e,t,a,i){ui=Tr=null,wp(t),bo=null,Rn=0;var r=t.return;try{if(fw(e,r,t,a,Ce)){dt=1,Bs(e,Sa(a,e.current)),Le=null;return}}catch(o){if(r!==null)throw Le=r,o;dt=1,Bs(e,Sa(a,e.current)),Le=null;return}t.flags&32768?(be||i===1?e=!0:qo||(Ce&536870912)!==0?e=!1:(Fi=e=!0,(i===2||i===9||i===3||i===6)&&(i=Rt.current,i!==null&&i.tag===13&&(i.flags|=16384))),kb(t,e)):ld(t)}function ld(e){var t=e;do{if((t.flags&32768)!==0){kb(t,Fi);return}e=t.return;var a=xw(t.alternate,t,bi);if(a!==null){Le=a;return}if(t=t.sibling,t!==null){Le=t;return}Le=t=e}while(t!==null);dt===0&&(dt=5)}function kb(e,t){do{var a=bw(e.alternate,e);if(a!==null){a.flags&=32767,Le=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){Le=e;return}Le=e=a}while(e!==null);dt=6,Le=null}function Cm(e,t,a,i,r,o,n,l,s,p,d,c){e.cancelPendingCommit=null;do sd();while(lt!==0);if((Ee&6)!==0)throw Error(F(327));if(t!==null){if(t===e.current)throw Error(F(177));e===Xe&&(Le=Xe=null,Ce=0),Cr=t,Ba=e,Ya=a,Rc=r,hb=i,Aw(e,t,a,n,l,s,c)}}function Aw(e,t,a,i,r,o,n){var l=t.lanes|t.childLanes;if(Bc=l,l|=lp,J1(e,a,l,i,r,o),ko=null,(a&335544064)===a?(So=tw(e),i=10262):(So=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,Rw(vs,function(){return Fc(),null})):(e.callbackNode=null,e.callbackPriority=0),Ps=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=me.T,me.T=null,r=Be.p,Be.p=2,o=Ee,Ee|=4;try{vw(e,t,a)}finally{Ee=o,Be.p=r,me.T=i}}lt=1,Ps?wo=Yw(n,e.containerInfo,So,Nc,Pc,Dw,zc,Fc,Mw,null,null):(Nc(),Pc(),zc())}function Mw(e){if(lt!==0){var t=Ba.onRecoverableError;t(e,{componentStack:null})}}function Dw(){lt===3&&(lt=0,lb(Cr,Ba),lt=4)}function Nc(){if(lt===1){lt=0;var e=Ba,t=Cr,a=Ya,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=me.T,me.T=null;var r=Be.p;Be.p=2;var o=Ee;Ee|=4;try{fn=zs=!1,ob(t,e,a),a=qc;var n=Fg(e.containerInfo),l=a.focusedElem,s=a.selectionRange;if(n!==l&&l&&l.ownerDocument&&zg(l.ownerDocument.documentElement,l)){if(s!==null&&np(l)){var p=s.start,d=s.end;if(d===void 0&&(d=p),"selectionStart"in l)l.selectionStart=p,l.selectionEnd=Math.min(d,l.value.length);else{var c=l.ownerDocument||document,u=c&&c.defaultView||window;if(u.getSelection){var f=u.getSelection(),v=l.textContent.length,b=Math.min(s.start,v),w=s.end===void 0?b:Math.min(s.end,v);!f.extend&&b>w&&(n=w,w=b,b=n);var h=qh(l,b),g=qh(l,w);if(h&&g&&(f.rangeCount!==1||f.anchorNode!==h.node||f.anchorOffset!==h.offset||f.focusNode!==g.node||f.focusOffset!==g.offset)){var m=c.createRange();m.setStart(h.node,h.offset),f.removeAllRanges(),b>w?(f.addRange(m),f.extend(g.node,g.offset)):(m.setEnd(g.node,g.offset),f.addRange(m))}}}}for(c=[],f=l;f=f.parentNode;)f.nodeType===1&&c.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<c.length;l++){var x=c[l];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Po=!!Uc,qc=Uc=null}finally{Ee=o,Be.p=r,me.T=i}}e.current=t,lt=2}}function Pc(){if(lt===2){lt=0;var e=Ba,t=Cr,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=me.T,me.T=null;var i=Be.p;Be.p=2;var r=Ee;Ee|=4;try{Jx(e,t.alternate,t)}finally{Ee=r,Be.p=i,me.T=a}}lt=3}}function zc(){if(lt===4||lt===3){lt=0;var e=wo;wo=null,V1();var t=Ba,a=Cr,i=Ya,r=hb,o=(i&335544064)===i?10262:10256;if((a.subtreeFlags&o)!==0||(a.flags&o)!==0?lt=5:(lt=0,Cr=Ba=null,Sb(t,t.pendingLanes)),o=t.pendingLanes,o===0&&(Wi=null),ep(i),a=a.stateNode,da&&typeof da.onCommitFiberRoot=="function")try{da.onCommitFiberRoot(Vn,a,void 0,(a.current.flags&128)===128)}catch{}if(r!==null){a=me.T,o=Be.p,Be.p=2,me.T=null;try{for(var n=t.onRecoverableError,l=0;l<r.length;l++){var s=r[l];n(s.value,{componentStack:s.stack})}}finally{me.T=a,Be.p=o}}if(r=ko,n=So,So=null,r!==null&&(ko=null,n===null&&(n=[]),e!==null))for(s=0;s<r.length;s++)a=(0,r[s])(n),a!==void 0&&e.finished.finally(a);(Ya&3)!==0&&sd(),ei(t),o=t.pendingLanes,(i&261930)!==0&&(o&42)!==0?t===us?In++:(In=0,us=t):(In=0,us=null),$n(0,!1)}}function Sb(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Qn(t)))}function sd(){return wo!==null&&(wo.skipTransition(),wo=null),Nc(),Pc(),zc(),Fc()}function Fc(){if(lt!==5)return!1;var e=Ba,t=Bc;Bc=0;var a=ep(Ya),i=me.T,r=Be.p;try{Be.p=32>a?32:a,me.T=null,a=Rc,Rc=null;var o=Ba,n=Ya;if(lt=0,Cr=Ba=null,Ya=0,(Ee&6)!==0)throw Error(F(331));var l=Ee;if(Ee|=4,cb(o.current),sb(o,o.current,n,a),Ee=l,$n(0,!1),da&&typeof da.onPostCommitFiberRoot=="function")try{da.onPostCommitFiberRoot(Vn,o)}catch{}return!0}finally{Be.p=r,me.T=i,Sb(e,t)}}function Im(e,t,a){t=Sa(a,t),t=gc(e.stateNode,t,2),e=Gi(e,t,2),e!==null&&(Wn(e,2),ei(e))}function Ge(e,t,a){if(e.tag===3)Im(e,e,a);else for(;t!==null;){if(t.tag===3){Im(t,e,a);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Wi===null||!Wi.has(i))){e=Sa(a,e),a=Hx(2),i=Gi(t,a,2),i!==null&&(Ox(a,i,t,e),Wn(i,2),ei(i));break}}t=t.return}}function Bu(e,t,a){var i=e.pingCache;if(i===null){i=e.pingCache=new kw;var r=new Set;i.set(t,r)}else r=i.get(t),r===void 0&&(r=new Set,i.set(t,r));r.has(a)||(Fp=!0,r.add(a),e=Tw.bind(null,e,t,a),t.then(e,e))}function Tw(e,t,a){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Xe===e&&(Ce&a)===a&&((dt===4||dt===3&&(Ce&62914560)===Ce&&300>sa()-od)&&(Ee&2)===0?To(e,0):Fs|=a,Mo===Ce&&(Mo=0)),ei(e)}function Lb(e,t){t===0&&(t=hg()),e=Dr(e,t),e!==null&&(Wn(e,t),ei(e))}function Ew(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Lb(e,a)}function Bw(e,t){var a=0;switch(e.tag){case 31:case 13:var i=e.stateNode,r=e.memoizedState;r!==null&&(a=r.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(F(314))}i!==null&&i.delete(t),Lb(e,a)}function Rw(e,t){return $c(e,t)}var Eo=null,eo=null,Hc=!1,qs=!1,Ru=!1,Oi=0;function ei(e){e!==eo&&e.next===null&&(eo===null?Eo=eo=e:eo=eo.next=e),qs=!0,Hc||(Hc=!0,Pw())}function $n(e,t){if(!Ru&&qs){Ru=!0;do for(var a=!1,i=Eo;i!==null;){if(!t)if(e!==0){var r=i.pendingLanes;if(r===0)var o=0;else{var n=i.suspendedLanes,l=i.pingedLanes;o=(1<<31-ua(42|e)+1)-1,o&=r&~(n&~l),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(a=!0,Am(i,o))}else o=Ce,o=js(i,i===Xe?o:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(o&3)===0||jn(i,o)||(a=!0,Am(i,o));i=i.next}while(a);Ru=!1}}function Nw(){Cb()}function Cb(){qs=Hc=!1;var e=0;Oi!==0&&Vw()&&(e=Oi);for(var t=sa(),a=null,i=Eo;i!==null;){var r=i.next,o=Ib(i,t);o===0?(i.next=null,a===null?Eo=r:a.next=r,r===null&&(eo=a)):(a=i,(e!==0||(o&3)!==0)&&(qs=!0)),i=r}lt!==0&&lt!==5||$n(e,!1),Oi!==0&&(Oi=0)}function Ib(e,t){for(var a=e.suspendedLanes,i=e.pingedLanes,r=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var n=31-ua(o),l=1<<n,s=r[n];s===-1?((l&a)===0||(l&i)!==0)&&(r[n]=$1(l,t)):s<=t&&(e.expiredLanes|=l),o&=~l}if(t=Xe,a=Ce,a=js(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,a===0||e===t&&(qe===2||qe===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&cu(i),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||jn(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(i!==null&&cu(i),ep(a)){case 2:case 8:a=cg;break;case 32:a=vs;break;case 268435456:a=pg;break;default:a=vs}return i=Ab.bind(null,e),a=$c(a,i),e.callbackPriority=t,e.callbackNode=a,t}return i!==null&&i!==null&&cu(i),e.callbackPriority=2,e.callbackNode=null,2}function Ab(e,t){if(lt!==0&&lt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(sd()&&e.callbackNode!==a)return null;var i=Ce;return i=js(e,e===Xe?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(gb(e,i,t),Ib(e,sa()),e.callbackNode!=null&&e.callbackNode===a?Ab.bind(null,e):null)}function Am(e,t){if(sd())return null;gb(e,t,!0)}function Pw(){Ww(function(){(Ee&6)!==0?$c(ug,Nw):Cb()})}function Op(){if(Oi===0){var e=wr;e===0&&(e=El,El<<=1,(El&261888)===0&&(El=256)),Oi=e}return Oi}function Mm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:$l(e)}function zw(e,t,a,i,r){if(t==="submit"&&a&&a.stateNode===r){var o=Mm((r[$t]||null).action),n=i.submitter;n&&(t=(t=n[$t]||null)?Mm(t.formAction):n.getAttribute("formAction"),t!==null&&(o=t,n=null));var l=new Xs("action","action",null,i,r);e.push({event:l,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Oi!==0){var s=new FormData(r,n);hc(a,{pending:!0,data:s,method:r.method,action:o},null,s)}}else typeof o=="function"&&(l.preventDefault(),s=new FormData(r,n),hc(a,{pending:!0,data:s,method:r.method,action:o},o,s))},currentTarget:r}]})}}for(Wl=0;Wl<ic.length;Wl++)Xl=ic[Wl],Dm=Xl.toLowerCase(),Tm=Xl[0].toUpperCase()+Xl.slice(1),Ra(Dm,"on"+Tm);var Xl,Dm,Tm,Wl;Ra(Og,"onAnimationEnd");Ra(Ug,"onAnimationIteration");Ra(qg,"onAnimationStart");Ra("dblclick","onDoubleClick");Ra("focusin","onFocus");Ra("focusout","onBlur");Ra(Xy,"onTransitionRun");Ra(Ky,"onTransitionStart");Ra(Qy,"onTransitionCancel");Ra(_g,"onTransitionEnd");Co("onMouseEnter",["mouseout","mouseover"]);Co("onMouseLeave",["mouseout","mouseover"]);Co("onPointerEnter",["pointerout","pointerover"]);Co("onPointerLeave",["pointerout","pointerover"]);Ar("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ar("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ar("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ar("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ar("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ar("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var zn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Fw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(zn));function Mb(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var i=e[a],r=i.event;i=i.listeners;e:{var o=void 0;if(t)for(var n=i.length-1;0<=n;n--){var l=i[n],s=l.instance,p=l.currentTarget;if(l=l.listener,s!==o&&r.isPropagationStopped())break e;o=l,r.currentTarget=p;try{o(r)}catch(d){ws(d)}r.currentTarget=null,o=s}else for(n=0;n<i.length;n++){if(l=i[n],s=l.instance,p=l.currentTarget,l=l.listener,s!==o&&r.isPropagationStopped())break e;o=l,r.currentTarget=p;try{o(r)}catch(d){ws(d)}r.currentTarget=null,o=s}}}}function Se(e,t){var a=t[Lh];a===void 0&&(a=t[Lh]=new Set);var i=e+"__bubble";a.has(i)||(Db(t,e,2,!1),a.add(i))}function Nu(e,t,a){var i=0;t&&(i|=4),Db(a,e,i,t)}var Kl="_reactListening"+Math.random().toString(36).slice(2);function Up(e){if(!e[Kl]){e[Kl]=!0,yg.forEach(function(a){a!=="selectionchange"&&(Fw.has(a)||Nu(a,!1,e),Nu(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Kl]||(t[Kl]=!0,Nu("selectionchange",!1,t))}}function Db(e,t,a,i){switch(Jb(t)){case 2:var r=Dk;break;case 8:r=Tk;break;default:r=Xp}a=r.bind(null,t,a,e),r=void 0,!Ju||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),i?r!==void 0?e.addEventListener(t,a,{capture:!0,passive:r}):e.addEventListener(t,a,!0):r!==void 0?e.addEventListener(t,a,{passive:r}):e.addEventListener(t,a,!1)}function Pu(e,t,a,i,r){var o=i;if((t&1)===0&&(t&2)===0&&i!==null)e:for(;;){if(i===null)return;var n=i.tag;if(n===3||n===4){var l=i.stateNode.containerInfo;if(l===r)break;if(n===4)for(n=i.return;n!==null;){var s=n.tag;if((s===3||s===4)&&n.stateNode.containerInfo===r)return;n=n.return}for(;l!==null;){if(n=cr(l),n===null)return;if(s=n.tag,s===5||s===6||s===26||s===27){i=o=n;continue e}l=l.parentNode}}i=i.return}Mg(function(){var p=o,d=ap(a),c=[];e:{var u=Gg.get(e);if(u!==void 0){var f=Xs,v=e;switch(e){case"keypress":if(es(a)===0)break e;case"keydown":case"keyup":f=Sy;break;case"focusin":v="focus",f=xu;break;case"focusout":v="blur",f=xu;break;case"beforeblur":case"afterblur":f=xu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Bh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=cy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=My;break;case Og:case Ug:case qg:f=hy;break;case _g:f=Ty;break;case"scroll":case"scrollend":f=dy;break;case"wheel":f=By;break;case"copy":case"cut":case"paste":f=gy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Nh;break;case"submit":f=Iy;break;case"toggle":case"beforetoggle":f=Ny}var b=(t&4)!==0,w=!b&&(e==="scroll"||e==="scrollend"),h=b?u!==null?u+"Capture":null:u;b=[];for(var g=p,m;g!==null;){var x=g;if(m=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||m===null||h===null||(x=Mn(g,h),x!=null&&b.push(Fn(g,x,m))),w)break;g=g.return}0<b.length&&(u=new f(u,v,null,a,d),c.push({event:u,listeners:b}))}}if((t&7)===0){e:{if(f=e==="mouseover"||e==="pointerover",u=e==="mouseout"||e==="pointerout",f&&a!==$u&&(v=a.relatedTarget||a.fromElement)&&(cr(v)||v[Fo]))break e;(u||f)&&(v=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,u?(f=a.relatedTarget||a.toElement,u=p,f=f?cr(f):null,f!==null&&(w=Gn(f),b=f.tag,f!==w||b!==5&&b!==27&&b!==6)&&(f=null)):(u=null,f=p),u!==f&&(b=Bh,x="onMouseLeave",h="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(b=Nh,x="onPointerLeave",h="onPointerEnter",g="pointer"),w=u==null?v:cn(u),m=f==null?v:cn(f),v=new b(x,g+"leave",u,a,d),v.target=w,v.relatedTarget=m,x=null,cr(d)===p&&(b=new b(h,g+"enter",f,a,d),b.target=m,b.relatedTarget=w,x=b),w=x,b=u&&f?Uu(u,f,Hw):null,u!==null&&Em(c,v,u,b,!1),f!==null&&w!==null&&Em(c,w,f,b,!0)))}e:{if(u=p?cn(p):window,f=u.nodeName&&u.nodeName.toLowerCase(),f==="select"||f==="input"&&u.type==="file")var k=Hh;else if(Fh(u))if(Ng)k=Vy;else{k=_y;var L=qy}else f=u.nodeName,!f||f.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?p&&tp(p.elementType)&&(k=Hh):k=Gy;if(k&&(k=k(e,p))){Rg(c,k,a,d);break e}L&&L(e,u,p)}switch(L=p?cn(p):window,e){case"focusin":(Fh(L)||L.contentEditable==="true")&&(no=L,tc=p,gn=null);break;case"focusout":gn=tc=no=null;break;case"mousedown":ac=!0;break;case"contextmenu":case"mouseup":case"dragend":ac=!1,_h(c,a,d);break;case"selectionchange":if(Wy)break;case"keydown":case"keyup":_h(c,a,d)}var C;if(op)e:{switch(e){case"compositionstart":var A="onCompositionStart";break e;case"compositionend":A="onCompositionEnd";break e;case"compositionupdate":A="onCompositionUpdate";break e}A=void 0}else oo?Eg(e,a)&&(A="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(A="onCompositionStart");A&&(Tg&&a.locale!=="ko"&&(oo||A!=="onCompositionStart"?A==="onCompositionEnd"&&oo&&(C=Dg()):(Pi=d,ip="value"in Pi?Pi.value:Pi.textContent,oo=!0)),L=_s(p,A),0<L.length&&(A=new Rh(A,e,null,a,d),c.push({event:A,listeners:L}),C?A.data=C:(C=Bg(a),C!==null&&(A.data=C)))),(C=zy?Fy(e,a):Hy(e,a))&&(A=_s(p,"onBeforeInput"),0<A.length&&(L=new Rh("onBeforeInput","beforeinput",null,a,d),c.push({event:L,listeners:A}),L.data=C)),zw(c,e,p,a,d)}Mb(c,t)})}function Fn(e,t,a){return{instance:e,listener:t,currentTarget:a}}function _s(e,t){for(var a=t+"Capture",i=[];e!==null;){var r=e,o=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||o===null||(r=Mn(e,a),r!=null&&i.unshift(Fn(e,r,o)),r=Mn(e,t),r!=null&&i.push(Fn(e,r,o))),e.tag===3)return i;e=e.return}return[]}function Hw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Em(e,t,a,i,r){for(var o=t._reactName,n=[];a!==null&&a!==i;){var l=a,s=l.alternate,p=l.stateNode;if(l=l.tag,s!==null&&s===i)break;l!==5&&l!==26&&l!==27||p===null||(s=p,r?(p=Mn(a,o),p!=null&&n.unshift(Fn(a,p,s))):r||(p=Mn(a,o),p!=null&&n.push(Fn(a,p,s)))),a=a.return}n.length!==0&&e.push({event:t,listeners:n})}var Ow=/\r\n?/g,Uw=/\u0000|\uFFFD/g;function Bm(e){return(typeof e=="string"?e:""+e).replace(Ow,`
`).replace(Uw,"")}function Tb(e,t){return t=Bm(t),Bm(e)===t}function _e(e,t,a,i,r,o){switch(a){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||Io(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&Io(e,""+i);else return;break;case"className":Nl(e,"class",i);break;case"tabIndex":Nl(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Nl(e,a,i);break;case"style":Ag(e,i,o);return;case"data":if(t!=="object"){Nl(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(a);break}i=$l(i),e.setAttribute(a,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(a==="formAction"?(t!=="input"&&_e(e,t,"name",r.name,r,null),_e(e,t,"formEncType",r.formEncType,r,null),_e(e,t,"formMethod",r.formMethod,r,null),_e(e,t,"formTarget",r.formTarget,r,null)):(_e(e,t,"encType",r.encType,r,null),_e(e,t,"method",r.method,r,null),_e(e,t,"target",r.target,r,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(a);break}i=$l(i),e.setAttribute(a,i);break;case"onClick":i!=null&&(e.onclick=Xa);return;case"onScroll":i!=null&&Se("scroll",e);return;case"onScrollEnd":i!=null&&Se("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(F(61));if(a=i.__html,a!=null){if(r.children!=null)throw Error(F(60));o?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}a=$l(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(a,i):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":i===!0?e.setAttribute(a,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(a,i):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(a,i):e.removeAttribute(a);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(a):e.setAttribute(a,i);break;case"popover":Se("beforetoggle",e),Se("toggle",e),Yl(e,"popover",i);break;case"xlinkActuate":li(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":li(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":li(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":li(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":li(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":li(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":li(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":li(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":li(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Yl(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=ly.get(a)||a,Yl(e,a,i);else return}Ie=!0}function Oc(e,t,a,i,r,o){switch(a){case"style":Ag(e,i,o);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(F(61));if(a=i.__html,a!=null){if(r.children!=null)throw Error(F(60));o?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof i=="string")Io(e,i);else if(typeof i=="number"||typeof i=="bigint")Io(e,""+i);else return;break;case"onScroll":i!=null&&Se("scroll",e);return;case"onScrollEnd":i!=null&&Se("scrollend",e);return;case"onClick":i!=null&&(e.onclick=Xa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!wg.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(r=a.endsWith("Capture"),o=a.slice(2,r?a.length-7:void 0),t=e[$t]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(o,t,r),typeof i=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(o,i,r);break e}Ie=!0,a in e?e[a]=i:i===!0?e.setAttribute(a,""):Yl(e,a,i)}return}Ie=!0}function Bt(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Se("error",e),Se("load",e);var i=!1,r=!1,o;for(o in a)if(a.hasOwnProperty(o)){var n=a[o];if(n!=null)switch(o){case"src":i=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(F(137,t));default:_e(e,t,o,n,a,null)}}r&&_e(e,t,"srcSet",a.srcSet,a,null),i&&_e(e,t,"src",a.src,a,null);return;case"input":Se("invalid",e);var l=o=n=r=null,s=null,p=null;for(i in a)if(a.hasOwnProperty(i)){var d=a[i];if(d!=null)switch(i){case"name":r=d;break;case"type":n=d;break;case"checked":s=d;break;case"defaultChecked":p=d;break;case"value":o=d;break;case"defaultValue":l=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(F(137,t));break;default:_e(e,t,i,d,a,null)}}Lg(e,o,l,s,p,n,r,!1);return;case"select":Se("invalid",e),i=n=o=null;for(r in a)if(a.hasOwnProperty(r)&&(l=a[r],l!=null))switch(r){case"value":o=l;break;case"defaultValue":n=l;break;case"multiple":i=l;default:_e(e,t,r,l,a,null)}t=o,a=n,e.multiple=!!i,t!=null?mo(e,!!i,t,!1):a!=null&&mo(e,!!i,a,!0);return;case"textarea":Se("invalid",e),o=r=i=null;for(n in a)if(a.hasOwnProperty(n)&&(l=a[n],l!=null))switch(n){case"value":i=l;break;case"defaultValue":r=l;break;case"children":o=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(F(91));break;default:_e(e,t,n,l,a,null)}Ig(e,i,r,o);return;case"option":for(s in a)if(a.hasOwnProperty(s)&&(i=a[s],i!=null))switch(s){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:_e(e,t,s,i,a,null)}return;case"dialog":Se("beforetoggle",e),Se("toggle",e),Se("cancel",e),Se("close",e);break;case"iframe":case"object":Se("load",e);break;case"video":case"audio":for(i=0;i<zn.length;i++)Se(zn[i],e);break;case"image":Se("error",e),Se("load",e);break;case"details":Se("toggle",e);break;case"embed":case"source":case"link":Se("error",e),Se("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(p in a)if(a.hasOwnProperty(p)&&(i=a[p],i!=null))switch(p){case"children":case"dangerouslySetInnerHTML":throw Error(F(137,t));default:_e(e,t,p,i,a,null)}return;default:if(tp(t)){for(d in a)a.hasOwnProperty(d)&&(i=a[d],i!==void 0&&Oc(e,t,d,i,a,void 0));return}}for(l in a)a.hasOwnProperty(l)&&(i=a[l],i!=null&&_e(e,t,l,i,a,null))}var qw={};function _w(e,t,a,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,o=null,n=null,l=null,s=null,p=null,d=null;for(f in a){var c=a[f];if(a.hasOwnProperty(f)&&c!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":s=c;default:i.hasOwnProperty(f)||_e(e,t,f,null,i,c)}}for(var u in i){var f=i[u];if(c=a[u],i.hasOwnProperty(u)&&(f!=null||c!=null))switch(u){case"type":f!==c&&(Ie=!0),o=f;break;case"name":f!==c&&(Ie=!0),r=f;break;case"checked":f!==c&&(Ie=!0),p=f;break;case"defaultChecked":f!==c&&(Ie=!0),d=f;break;case"value":f!==c&&(Ie=!0),n=f;break;case"defaultValue":f!==c&&(Ie=!0),l=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(F(137,t));break;default:f!==c&&_e(e,t,u,f,i,c)}}Yu(e,n,l,s,p,d,o,r);return;case"select":f=n=l=u=null;for(o in a)if(s=a[o],a.hasOwnProperty(o)&&s!=null)switch(o){case"value":break;case"multiple":f=s;default:i.hasOwnProperty(o)||_e(e,t,o,null,i,s)}for(r in i)if(o=i[r],s=a[r],i.hasOwnProperty(r)&&(o!=null||s!=null))switch(r){case"value":o!==s&&(Ie=!0),u=o;break;case"defaultValue":o!==s&&(Ie=!0),l=o;break;case"multiple":o!==s&&(Ie=!0),n=o;default:o!==s&&_e(e,t,r,o,i,s)}t=l,a=n,i=f,u!=null?mo(e,!!a,u,!1):!!i!=!!a&&(t!=null?mo(e,!!a,t,!0):mo(e,!!a,a?[]:"",!1));return;case"textarea":f=u=null;for(l in a)if(r=a[l],a.hasOwnProperty(l)&&r!=null&&!i.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:_e(e,t,l,null,i,r)}for(n in i)if(r=i[n],o=a[n],i.hasOwnProperty(n)&&(r!=null||o!=null))switch(n){case"value":r!==o&&(Ie=!0),u=r;break;case"defaultValue":r!==o&&(Ie=!0),f=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(F(91));break;default:r!==o&&_e(e,t,n,r,i,o)}Cg(e,u,f);return;case"option":for(var v in a)if(u=a[v],a.hasOwnProperty(v)&&u!=null&&!i.hasOwnProperty(v))switch(v){case"selected":e.selected=!1;break;default:_e(e,t,v,null,i,u)}for(s in i)if(u=i[s],f=a[s],i.hasOwnProperty(s)&&u!==f&&(u!=null||f!=null))switch(s){case"selected":u!==f&&(Ie=!0),e.selected=u&&typeof u!="function"&&typeof u!="symbol";break;default:_e(e,t,s,u,i,f)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var b in a)u=a[b],a.hasOwnProperty(b)&&u!=null&&!i.hasOwnProperty(b)&&_e(e,t,b,null,i,u);for(p in i)if(u=i[p],f=a[p],i.hasOwnProperty(p)&&u!==f&&(u!=null||f!=null))switch(p){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(F(137,t));break;default:_e(e,t,p,u,i,f)}return;default:if(tp(t)){for(var w in a)u=a[w],a.hasOwnProperty(w)&&u!==void 0&&!i.hasOwnProperty(w)&&Oc(e,t,w,void 0,i,u);for(d in i)u=i[d],f=a[d],!i.hasOwnProperty(d)||u===f||u===void 0&&f===void 0||Oc(e,t,d,u,i,f);return}}for(var h in a)u=a[h],a.hasOwnProperty(h)&&u!=null&&!i.hasOwnProperty(h)&&_e(e,t,h,null,i,u);for(c in i)u=i[c],f=a[c],!i.hasOwnProperty(c)||u===f||u==null&&f==null||_e(e,t,c,u,i,f)}function Rm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Gw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),i=0;i<a.length;i++){var r=a[i],o=r.transferSize,n=r.initiatorType,l=r.duration;if(o&&l&&Rm(n)){for(n=0,l=r.responseEnd,i+=1;i<a.length;i++){var s=a[i],p=s.startTime;if(p>l)break;var d=s.transferSize,c=s.initiatorType;d&&Rm(c)&&(s=s.responseEnd,n+=d*(s<l?1:(l-p)/(s-p)))}if(--i,t+=8*(o+n)/(r.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Uc=null,qc=null;function Hn(e){return e.nodeType===9?e:e.ownerDocument}function Nm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Eb(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Bb(e,t,a,i){return a=Hn(a).createElement(e),a[Mt]=i,a[$t]=t,Bt(a,e,t),Lt(a),a}function _c(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var zu=null;function Vw(){var e=window.event;return e&&e.type==="popstate"?e===zu?!1:(zu=e,!0):(zu=null,!1)}var qp=typeof setTimeout=="function"?setTimeout:void 0,jw=typeof clearTimeout=="function"?clearTimeout:void 0,Pm=typeof Promise=="function"?Promise:void 0,zm=typeof requestAnimationFrame=="function"?requestAnimationFrame:qp,Ww=typeof queueMicrotask=="function"?queueMicrotask:typeof Pm<"u"?function(e){return Pm.resolve(null).then(e).catch(Xw)}:qp;function Xw(e){setTimeout(function(){throw e})}function ar(e){return e==="head"}function Fm(e,t){var a=t,i=0;do{var r=a.nextSibling;if(e.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"||a==="/&"){if(i===0){e.removeChild(r),zo(t);return}i--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")i++;else if(a==="html")Hu(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Hu(a);for(var o=a.firstChild;o;){var n=o.nextSibling,l=o.nodeName;o[Xn]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&o.rel.toLowerCase()==="stylesheet"||a.removeChild(o),o=n}}else a==="body"&&Hu(e.ownerDocument.body);a=r}while(a);zo(t)}function Hm(e,t){var a=e;e=0;do{var i=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),i&&i.nodeType===8)if(a=i.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=i}while(a)}function Rb(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var r=i=0;r<t.length;r++){var o=t[r];0<o.width&&0<o.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Nb(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Pb(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Gc(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return Pb(t,a,e)}function Kw(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var a=getComputedStyle(e);return Pb(t,a,e)}function Qw(e){return e.documentElement.clientHeight}function Zw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Yw(e,t,a,i,r,o,n,l,s){var p=t.nodeType===9?t:t.ownerDocument;try{var d=p.startViewTransition({update:function(){var u=p.defaultView,f=u.navigation&&u.navigation.transition,v=p.fonts.status;i();var b=[];if(v==="loaded"&&(Qw(p),p.fonts.status==="loading"&&b.push(p.fonts.ready)),v=b.length,e!==null)for(var w=e.suspenseyImages,h=0,g=0;g<w.length;g++){var m=w[g];if(!m.complete){var x=m.getBoundingClientRect();if(0<x.bottom&&0<x.right&&x.top<u.innerHeight&&x.left<u.innerWidth){if(h+=Xb(m),h>fs){b.length=v;break}m=new Promise(Zw.bind(m)),b.push(m)}}}if(0<b.length)return u=Promise.race([Promise.all(b),new Promise(function(k){return setTimeout(k,500)})]).then(r,r),(f?Promise.allSettled([f.finished,u]):u).then(o,o);if(r(),f)return f.finished.then(o,o);o()},types:a});p.__reactViewTransition=d;var c=[];return d.ready.then(function(){for(var u=p.documentElement.getAnimations({subtree:!0}),f=0;f<u.length;f++){var v=u[f],b=v.effect,w=b.pseudoElement;if(w!=null&&w.startsWith("::view-transition")){c.push(v),v=b.getKeyframes();for(var h=w=void 0,g=!0,m=0;m<v.length;m++){var x=v[m],k=x.width;if(w===void 0)w=k;else if(w!==k){g=!1;break}if(k=x.height,h===void 0)h=k;else if(h!==k){g=!1;break}delete x.width,delete x.height,x.transform==="none"&&delete x.transform}g&&w!==void 0&&h!==void 0&&(b.setKeyframes(v),g=getComputedStyle(b.target,b.pseudoElement),g.width!==w||g.height!==h)&&(g=v[0],g.width=w,g.height=h,g=v[v.length-1],g.width=w,g.height=h,b.setKeyframes(v))}}n()},function(u){p.__reactViewTransition===d&&(p.__reactViewTransition=null);try{if(typeof u=="object"&&u!==null)switch(u.name){case"InvalidStateError":(u.message==="View transition was skipped because document visibility state is hidden."||u.message==="Skipping view transition because document visibility state has become hidden."||u.message==="Skipping view transition because viewport size changed."||u.message==="Transition was aborted because of invalid state")&&(u=null)}u!==null&&s(u)}finally{i(),r(),n()}}),d.finished.finally(function(){for(var u=0;u<c.length;u++)c[u].cancel();p.__reactViewTransition===d&&(p.__reactViewTransition=null),l()}),d}catch{return i(),r(),n(),null}}function pr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}pr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ke({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};pr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),i=[],r=0;r<a.length;r++){var o=a[r].effect;o!==null&&o.target===e&&o.pseudoElement===t&&i.push(a[r])}return i};pr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function zb(e){return{name:e,group:new pr("group",e),imagePair:new pr("image-pair",e),old:new pr("old",e),new:new pr("new",e)}}function fa(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}fa.prototype.addEventListener=function(e,t,a){var i=null,r=null;if(!(a!=null&&typeof a!="boolean"&&(i=a.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(Fb(o,e,t,a)===-1){var n=this,l=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(l=function(s){n.removeEventListener(e,t,a),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),i!==null&&(r=n.removeEventListener.bind(n,e,t,a),i.addEventListener("abort",r,{once:!0}),r=i.removeEventListener.bind(i,"abort",r)),i=Bo(a),o.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:l,cleanup:r}),Yt(this._fragmentFiber.child,!1,$w,e,l,i)}this._eventListeners=o}};function $w(e,t,a,i){return bt(e).addEventListener(t,a,i),!1}fa.prototype.removeEventListener=function(e,t,a){var i=this._eventListeners;if(i!==null&&(t=Fb(i,e,t,a),t!==-1)){var r=i[t];a=r.attachedListener;var o=r.cleanup;r=Bo(r.optionsOrUseCapture),Yt(this._fragmentFiber.child,!1,Jw,e,a,r),i.splice(t,1),o!==null&&o()}};function Jw(e,t,a,i){return bt(e).removeEventListener(t,a,i),!1}function Bo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Om(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Fb(e,t,a,i){if(e.length===0)return-1;i=Om(i);for(var r=0;r<e.length;r++){var o=e[r];if(o.type===t&&o.listener===a&&Om(o.optionsOrUseCapture)===i)return r}return-1}fa.prototype.dispatchEvent=function(e){var t=Ir(this._fragmentFiber);if(t===null)return!0;t=bt(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var r=0;r<a.length;r++){var o=a[r];i.addEventListener(o.type,o.attachedListener,Bo(o.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),a)for(r=0;r<a.length;r++)o=a[r],i.removeEventListener(o.type,o.attachedListener,Bo(o.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};fa.prototype.focus=function(e){Yt(this._fragmentFiber.child,!0,Hb,e,void 0,void 0)};function Hb(e,t){return e.tag===6?!1:(e=bt(e),ck(e,t))}fa.prototype.focusLast=function(e){var t=[];Yt(this._fragmentFiber.child,!0,_p,t,void 0,void 0);for(var a=t.length-1;0<=a&&!Hb(t[a],e);a--);};function _p(e,t){return t.push(e),!1}fa.prototype.blur=function(){var e=Ir(this._fragmentFiber);e!==null&&(e=bt(e),e=Hn(e).activeElement,e!==null&&Yt(this._fragmentFiber.child,!1,ek,e,void 0,void 0))};function ek(e,t){return e.tag===6?!1:(e=bt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}fa.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Yt(this._fragmentFiber.child,!1,tk,e,void 0,void 0)};function tk(e,t){return e.tag===6||(e=bt(e),t.observe(e)),!1}fa.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Yt(this._fragmentFiber.child,!1,ak,e,void 0,void 0);for(var a=t=0;a<Ea.length;a++){var i=Ea[a];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Ea[t++]=i}Ea.length=t}};function ak(e,t){return e.tag===6||(e=bt(e),t.unobserve(e)),!1}var Ea=[],Fu=!1;function ik(e,t,a){Ea.push({fragmentInstance:e,observer:t,instance:a}),Fu||(Fu=!0,pk(function(){Fu=!1;var i=Ea;Ea=[];for(var r=0;r<i.length;r++){var o=i[r];o.observer.unobserve(o.instance)}}))}fa.prototype.getClientRects=function(){var e=[];return Yt(this._fragmentFiber.child,!1,rk,e,void 0,void 0),e};function rk(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=bt(e),t.push.apply(t,e.getClientRects());return!1}fa.prototype.getRootNode=function(e){var t=Ir(this._fragmentFiber);return t===null?this:bt(t).getRootNode(e)};fa.prototype.compareDocumentPosition=function(e){var t=Ir(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];Yt(this._fragmentFiber.child,!1,_p,a,void 0,void 0);var i=bt(t);if(a.length===0){if(a=i,bh(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var r=i=a.compareDocumentPosition(e);return a===e?r=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=ng(t)[1],a===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=bt(a).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=bt(a[0]),r=bt(a[a.length-1]);var o=bh(this._fragmentFiber)?t.parentElement:i;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=o.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var n=t.compareDocumentPosition(e),l=r.compareDocumentPosition(e),s=n&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=i&&o&&n&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||o&&r===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!o&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:n,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||ok(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function ok(e,t,a,i,r){var o=cr(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===t||o.alternate===t)){a=!0;break e}o=o.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=r.ownerDocument,r===o||r===o.documentElement||r===o.body;e:{for(o=t,t=Ir(t);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==t&&o.alternate!==t)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!o)&&!(t=o===a)&&(t=Uu(a,o,vh),t===null?t=!1:(Yt(t,!0,P1,o,a),o=to,to=null,t=o!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!o)&&!(t=o===i)&&(t=Uu(i,o,vh),t===null?t=!1:(Yt(t,!0,z1,o,i),o=to,Ou=to=null,t=o!==null)),t):!1}function Um(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}fa.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(F(566));var t=[];Yt(this._fragmentFiber.child,!1,_p,t,void 0,void 0);var a=e!==!1;if(t.length===0){var i=ng(this._fragmentFiber);if(i=a?i[1]||i[0]||Ir(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=bt(i),Um(e,a);return}if(i=bt(i),i.nodeType!==9){if(i.nodeType===11){a="host"in i?i.host:null,a!==null&&a.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=a?t.length-1:0;i!==(a?-1:t.length);){var r=t[i];r.tag===6?(r=bt(r),Um(r,a)):bt(r).scrollIntoView(e),i+=a?-1:1}};function nk(e,t){return e=bt(e),Ob(e,t),!1}function Ob(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Ub(e,t){var a=t._eventListeners;if(a!==null)for(var i=0;i<a.length;i++){var r=a[i];e.addEventListener(r.type,r.attachedListener,Bo(r.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(o){for(var n=0,l=0;l<Ea.length;l++){var s=Ea[l];(s.fragmentInstance!==t||s.observer!==o||s.instance!==e)&&(Ea[n++]=s)}Ea.length=n,o.observe(e)}),Ob(e,t))}function lk(e,t){var a=t._eventListeners;if(a!==null)for(var i=0;i<a.length;i++){var r=a[i];e.removeEventListener(r.type,r.attachedListener,Bo(r.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(o){typeof o.rootMargin=="string"?ik(t,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Vc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Vc(a),Ws(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function sk(e,t,a,i){for(;e.nodeType===1;){var r=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Xn])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=Ca(e.nextSibling),e===null)break}return null}function dk(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ca(e.nextSibling),e===null))return null;return e}function qb(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ca(e.nextSibling),e===null))return null;return e}function jc(e){return e.data==="$?"||e.data==="$~"}function Gp(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function uk(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var i=function(){t(),a.removeEventListener("DOMContentLoaded",i)};a.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Ca(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Wc=null;function qm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Ca(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function _m(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function ck(e,t){function a(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return i}function pk(e){zm(function(){zm(function(t){return e(t)})})}function _b(e,t,a){switch(t=Hn(a),e){case"html":if(e=t.documentElement,!e)throw Error(F(452));return e;case"head":if(e=t.head,!e)throw Error(F(453));return e;case"body":if(e=t.body,!e)throw Error(F(454));return e;default:throw Error(F(451))}}function Gb(e,t,a){for(var i in a){var r=a[i];a.hasOwnProperty(i)&&r!=null&&_e(e,t,i,null,qw,r)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Xa&&(e.onclick=null),Ws(e)}function Hu(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ws(e)}var Ia=new Map,Gm=new Set;function On(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var wi=Be.d;Be.d={f:fk,r:hk,D:mk,C:gk,L:xk,m:bk,X:yk,S:vk,M:wk};function fk(){var e=wi.f(),t=nd();return e||t}function hk(e){var t=Ho(e);t!==null&&t.tag===5&&t.type==="form"?Ax(t):wi.r(e)}var _o=typeof document>"u"?null:document;function Vb(e,t,a){var i=_o;if(i&&typeof t=="string"&&t){var r=ka(t);r='link[rel="'+e+'"][href="'+r+'"]',typeof a=="string"&&(r+='[crossorigin="'+a+'"]'),Gm.has(r)||(Gm.add(r),e={rel:e,crossOrigin:a,href:t},i.querySelector(r)===null&&(t=i.createElement("link"),Bt(t,"link",e),Lt(t),i.head.appendChild(t)))}}function mk(e){wi.D(e),Vb("dns-prefetch",e,null)}function gk(e,t){wi.C(e,t),Vb("preconnect",e,t)}function xk(e,t,a){wi.L(e,t,a);var i=_o;if(i&&e&&t){var r='link[rel="preload"][as="'+ka(t)+'"]';t==="image"&&a&&a.imageSrcSet?(r+='[imagesrcset="'+ka(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(r+='[imagesizes="'+ka(a.imageSizes)+'"]')):r+='[href="'+ka(e)+'"]';var o=r;switch(t){case"style":o=Ro(e);break;case"script":o=Go(e)}if(!(Ia.has(o)||(e=Ke({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Ia.set(o,e),i.querySelector(r)!==null||t==="style"&&i.querySelector(Jn(o))||t==="script"&&i.querySelector(el(o))))){var n=i.createElement("link");Bt(n,"link",e),t==="style"&&(n[ys]=!0,n.onload=n.onerror=function(){vg(n)}),Lt(n),i.head.appendChild(n)}}}function bk(e,t){wi.m(e,t);var a=_o;if(a&&e){var i=t&&typeof t.as=="string"?t.as:"script",r='link[rel="modulepreload"][as="'+ka(i)+'"][href="'+ka(e)+'"]',o=r;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Go(e)}if(!Ia.has(o)&&(e=Ke({rel:"modulepreload",href:e},t),Ia.set(o,e),a.querySelector(r)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(el(o)))return}i=a.createElement("link"),Bt(i,"link",e),Lt(i),a.head.appendChild(i)}}}function vk(e,t,a){wi.S(e,t,a);var i=_o;if(i&&e){var r=ho(i).hoistableStyles,o=Ro(e);t=t||"default";var n=r.get(o);if(!n){var l={loading:0,preload:null};if(n=i.querySelector(Jn(o)))l.loading=5;else{e=Ke({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Ia.get(o))&&Vp(e,a);var s=n=i.createElement("link");Lt(s),Bt(s,"link",e),s._p=new Promise(function(p,d){s.onload=p,s.onerror=d}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,cs(n,t,i)}n={type:"stylesheet",instance:n,count:1,state:l},r.set(o,n)}}}function yk(e,t){wi.X(e,t);var a=_o;if(a&&e){var i=ho(a).hoistableScripts,r=Go(e),o=i.get(r);o||(o=a.querySelector(el(r)),o||(e=Ke({src:e,async:!0},t),(t=Ia.get(r))&&jp(e,t),o=a.createElement("script"),Lt(o),Bt(o,"link",e),a.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},i.set(r,o))}}function wk(e,t){wi.M(e,t);var a=_o;if(a&&e){var i=ho(a).hoistableScripts,r=Go(e),o=i.get(r);o||(o=a.querySelector(el(r)),o||(e=Ke({src:e,async:!0,type:"module"},t),(t=Ia.get(r))&&jp(e,t),o=a.createElement("script"),Lt(o),Bt(o,"link",e),a.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},i.set(r,o))}}function Vm(e,t,a,i){var r=(r=Ui.current)?On(r):null;if(!r)throw Error(F(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ro(a.href),t=ho(r).hoistableStyles,i=t.get(a),i||(i={type:"style",instance:null,count:0,state:null},t.set(a,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Ro(a.href);var o=ho(r).hoistableStyles,n=o.get(e);if(n||(r=r.ownerDocument||r,n={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,n),(o=r.querySelector(Jn(e)))?o._p||(n.instance=o,n.state.loading=5):(o=Ia.get(e),o||(o={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ia.set(e,o)),kk(r,e,o,n.state))),t&&i===null)throw Error(F(528,""));return n}if(t&&i!==null)throw Error(F(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=Go(a),t=ho(r).hoistableScripts,i=t.get(a),i||(i={type:"script",instance:null,count:0,state:null},t.set(a,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(F(444,e))}}function Ro(e){return'href="'+ka(e)+'"'}function Jn(e){return'link[rel="stylesheet"]['+e+"]"}function jb(e){return Ke({},e,{"data-precedence":e.precedence,precedence:null})}function kk(e,t,a,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[ys]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[ys]=!0,t.onload=t.onerror=vg.bind(null,t),Bt(t,"link",a),Lt(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Go(e){return'[src="'+ka(e)+'"]'}function el(e){return"script[async]"+e}function jm(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+ka(a.href)+'"]');if(i)return t.instance=i,Lt(i),i;var r=Ke({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),Lt(i),Bt(i,"style",r),cs(i,a.precedence,e),t.instance=i;case"stylesheet":r=Ro(a.href);var o=e.querySelector(Jn(r));if(o)return t.state.loading|=4,t.instance=o,Lt(o),o;i=jb(a),(r=Ia.get(r))&&Vp(i,r),o=(e.ownerDocument||e).createElement("link"),Lt(o);var n=o;return n._p=new Promise(function(l,s){n.onload=l,n.onerror=s}),Bt(o,"link",i),t.state.loading|=4,cs(o,a.precedence,e),t.instance=o;case"script":return o=Go(a.src),(r=e.querySelector(el(o)))?(t.instance=r,Lt(r),r):(i=a,(r=Ia.get(o))&&(i=Ke({},a),jp(i,r)),e=e.ownerDocument||e,r=e.createElement("script"),Lt(r),Bt(r,"link",i),e.head.appendChild(r),t.instance=r);case"void":return null;default:throw Error(F(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,cs(i,a.precedence,e));return t.instance}function cs(e,t,a){for(var i=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=i.length?i[i.length-1]:null,o=r,n=0;n<i.length;n++){var l=i[n];if(l.dataset.precedence===t)o=l;else if(o!==r)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Vp(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function jp(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ps=null;function Wm(e,t,a){if(ps===null){var i=new Map,r=ps=new Map;r.set(a,i)}else r=ps,i=r.get(a),i||(i=new Map,r.set(a,i));if(i.has(e))return i;for(i.set(e,null),a=a.getElementsByTagName(e),r=0;r<a.length;r++){var o=a[r];if(!(o[Xn]||o[Mt]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var n=o.getAttribute(t)||"";n=e+n;var l=i.get(n);l?l.push(o):i.set(n,[o])}}return i}function Xc(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Sk(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Xm(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Wb(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Xb(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Km(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Xb(t),e.suspenseyImages.push(t)),e=Ik.bind(e),t.decode().then(e,e))}function Lk(e,t,a,i){if(a.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var r=Ro(i.href),o=t.querySelector(Jn(r));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Un.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=o,Lt(o);return}o=t.ownerDocument||t,i=jb(i),(r=Ia.get(r))&&Vp(i,r),o=o.createElement("link"),Lt(o);var n=o;n._p=new Promise(function(l,s){n.onload=l,n.onerror=s}),Bt(o,"link",i),a.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Un.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var fs=0;function Ck(e,t){return e.stylesheets&&e.count===0&&hs(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var i=setTimeout(function(){if(e.stylesheets&&hs(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&fs===0&&(fs=62500*Gw());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&hs(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>fs?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(r)}}:null}function Kb(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)hs(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Un(){this.count--,Kb(this)}function Ik(){this.imgCount--,Kb(this)}var Gs=null;function hs(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Gs=new Map,t.forEach(Ak,e),Gs=null,Un.call(e))}function Ak(e,t){if(!(t.state.loading&4)){var a=Gs.get(e);if(a)var i=a.get(null);else{a=new Map,Gs.set(e,a);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<r.length;o++){var n=r[o];(n.nodeName==="LINK"||n.getAttribute("media")!=="not all")&&(a.set(n.dataset.precedence,n),i=n)}i&&a.set(null,i)}r=t.instance,n=r.getAttribute("data-precedence"),o=a.get(n)||i,o===i&&a.set(null,r),a.set(n,r),this.count++,i=Un.bind(this),r.addEventListener("load",i),r.addEventListener("error",i),o?o.parentNode.insertBefore(r,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),t.state.loading|=4}}var No={$$typeof:Wa,Provider:null,Consumer:null,_currentValue:fr,_currentValue2:fr,_threadCount:0};function Mk(e,t,a,i,r,o,n,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=pu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pu(0),this.hiddenUpdates=pu(null),this.identifierPrefix=i,this.onUncaughtError=r,this.onCaughtError=o,this.onRecoverableError=n,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function Qb(e,t,a,i,r,o,n,l,s,p,d,c){return e=new Mk(e,t,a,n,s,p,d,c,l),t=1,o===!0&&(t|=24),o=Qt(3,null,null,t),e.current=o,o.stateNode=e,t=cp(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:i,isDehydrated:a,cache:t},hp(o),e}function Zb(e){return e?(e=uo,e):uo}function Yb(e,t,a,i,r,o){r=Zb(r),i.context===null?i.context=r:i.pendingContext=r,i=_i(t),i.payload={element:a},o=o===void 0?null:o,o!==null&&(i.callback=o),a=Gi(e,i,t),a!==null&&(Zt(a,e,t),bn(a,e,t))}function Qm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Wp(e,t){Qm(e,t),(e=e.alternate)&&Qm(e,t)}function $b(e){if(e.tag===13||e.tag===31){var t=Dr(e,67108864);t!==null&&Zt(t,e,67108864),Wp(e,67108864)}}function Zm(e){if(e.tag===13||e.tag===31){var t=ca();t=Jc(t);var a=Dr(e,t);a!==null&&Zt(a,e,t),Wp(e,t)}}var Po=!0;function Dk(e,t,a,i){var r=me.T;me.T=null;var o=Be.p;try{Be.p=2,Xp(e,t,a,i)}finally{Be.p=o,me.T=r}}function Tk(e,t,a,i){var r=me.T;me.T=null;var o=Be.p;try{Be.p=8,Xp(e,t,a,i)}finally{Be.p=o,me.T=r}}function Xp(e,t,a,i){if(Po){var r=Kc(i);if(r===null)Pu(e,t,i,Vs,a),Ym(e,i);else if(Bk(r,e,t,a,i))i.stopPropagation();else if(Ym(e,i),t&4&&-1<Ek.indexOf(e)){for(;r!==null;){var o=Ho(r);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var n=sr(o.pendingLanes);if(n!==0){var l=o;for(l.pendingLanes|=2,l.entangledLanes|=2;n;){var s=1<<31-ua(n);l.entanglements[1]|=s,n&=~s}ei(o),(Ee&6)===0&&(Hs=sa()+500,$n(0,!1))}}break;case 31:case 13:l=Dr(o,2),l!==null&&Zt(l,o,2),nd(),Wp(o,2)}if(o=Kc(i),o===null&&Pu(e,t,i,Vs,a),o===r)break;r=o}r!==null&&i.stopPropagation()}else Pu(e,t,i,null,a)}}function Kc(e){return e=ap(e),Kp(e)}var Vs=null;function Kp(e){if(Vs=null,e=cr(e),e!==null){var t=Gn(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=ig(t),e!==null)return e;e=null}else if(a===31){if(e=rg(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Vs=e,null}function Jb(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(j1()){case ug:return 2;case cg:return 8;case vs:case W1:return 32;case pg:return 268435456;default:return 32}default:return 32}}var Qc=!1,Xi=null,Ki=null,Qi=null,qn=new Map,_n=new Map,Ri=[],Ek="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ym(e,t){switch(e){case"focusin":case"focusout":Xi=null;break;case"dragenter":case"dragleave":Ki=null;break;case"mouseover":case"mouseout":Qi=null;break;case"pointerover":case"pointerout":qn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":_n.delete(t.pointerId)}}function ln(e,t,a,i,r,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:a,eventSystemFlags:i,nativeEvent:o,targetContainers:[r]},t!==null&&(t=Ho(t),t!==null&&$b(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function Bk(e,t,a,i,r){switch(t){case"focusin":return Xi=ln(Xi,e,t,a,i,r),!0;case"dragenter":return Ki=ln(Ki,e,t,a,i,r),!0;case"mouseover":return Qi=ln(Qi,e,t,a,i,r),!0;case"pointerover":var o=r.pointerId;return qn.set(o,ln(qn.get(o)||null,e,t,a,i,r)),!0;case"gotpointercapture":return o=r.pointerId,_n.set(o,ln(_n.get(o)||null,e,t,a,i,r)),!0}return!1}function ev(e){var t=cr(e.target);if(t!==null){var a=Gn(t);if(a!==null){if(t=a.tag,t===13){if(t=ig(a),t!==null){e.blockedOn=t,Sh(e.priority,function(){Zm(a)});return}}else if(t===31){if(t=rg(a),t!==null){e.blockedOn=t,Sh(e.priority,function(){Zm(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ms(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Kc(e.nativeEvent);if(a===null){a=e.nativeEvent;var i=new a.constructor(a.type,a);$u=i,a.target.dispatchEvent(i),$u=null}else return t=Ho(a),t!==null&&$b(t),e.blockedOn=a,!1;t.shift()}return!0}function $m(e,t,a){ms(e)&&a.delete(t)}function Rk(){Qc=!1,Xi!==null&&ms(Xi)&&(Xi=null),Ki!==null&&ms(Ki)&&(Ki=null),Qi!==null&&ms(Qi)&&(Qi=null),qn.forEach($m),_n.forEach($m)}function Ql(e,t){e.blockedOn===t&&(e.blockedOn=null,Qc||(Qc=!0,vt.unstable_scheduleCallback(vt.unstable_NormalPriority,Rk)))}var Zl=null;function Jm(e){Zl!==e&&(Zl=e,vt.unstable_scheduleCallback(vt.unstable_NormalPriority,function(){Zl===e&&(Zl=null);for(var t=0;t<e.length;t+=3){var a=e[t],i=e[t+1],r=e[t+2];if(typeof i!="function"){if(Kp(i||a)===null)continue;break}var o=Ho(a);o!==null&&(e.splice(t,3),t-=3,hc(o,{pending:!0,data:r,method:a.method,action:i},i,r))}}))}function zo(e){function t(s){return Ql(s,e)}Xi!==null&&Ql(Xi,e),Ki!==null&&Ql(Ki,e),Qi!==null&&Ql(Qi,e),qn.forEach(t),_n.forEach(t);for(var a=0;a<Ri.length;a++){var i=Ri[a];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Ri.length&&(a=Ri[0],a.blockedOn===null);)ev(a),a.blockedOn===null&&Ri.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(i=0;i<a.length;i+=3){var r=a[i],o=a[i+1],n=r[$t]||null;if(typeof o=="function")n||Jm(a);else if(n){var l=null;if(o&&o.hasAttribute("formAction")){if(r=o,n=o[$t]||null)l=n.formAction;else if(Kp(r)!==null)continue}else l=n.action;typeof l=="function"?a[i+1]=l:(a.splice(i,3),i-=3),Jm(a)}}}function tv(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(n){return r=n})},focusReset:"manual",scroll:"manual"})}function t(){r!==null&&(r(),r=null),i||setTimeout(a,20)}function a(){if(!i&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),r!==null&&(r(),r=null)}}}function Qp(e){this._internalRoot=e}dd.prototype.render=Qp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(F(409));var a=t.current,i=ca();Yb(a,i,e,t,null,null)};dd.prototype.unmount=Qp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Yb(e.current,2,null,e,null,null),nd(),t[Fo]=null}};function dd(e){this._internalRoot=e}dd.prototype.unstable_scheduleHydration=function(e){if(e){var t=bg();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Ri.length&&t!==0&&t<Ri[a].priority;a++);Ri.splice(a,0,e),a===0&&ev(e)}};var eg=tg.version;if(eg!=="19.3.1")throw Error(F(527,eg,"19.3.1"));Be.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(F(188)):(e=Object.keys(e).join(","),Error(F(268,e)));return e=N1(t),e=e!==null?og(e):null,e=e===null?null:e.stateNode,e};var Nk={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:me,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(sn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!sn.isDisabled&&sn.supportsFiber))try{Vn=sn.inject(Nk),da=sn}catch{}var sn;ud.createRoot=function(e,t){if(!ag(e))throw Error(F(299));var a=!1,i="",r=Px,o=zx,n=Fx;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(n=t.onRecoverableError)),t=Qb(e,1,!1,null,null,a,i,null,r,o,n,tv),e[Fo]=t.current,Up(e),new Qp(t)};ud.hydrateRoot=function(e,t,a){if(!ag(e))throw Error(F(299));var i=!1,r="",o=Px,n=zx,l=Fx,s=null;return a!=null&&(a.unstable_strictMode===!0&&(i=!0),a.identifierPrefix!==void 0&&(r=a.identifierPrefix),a.onUncaughtError!==void 0&&(o=a.onUncaughtError),a.onCaughtError!==void 0&&(n=a.onCaughtError),a.onRecoverableError!==void 0&&(l=a.onRecoverableError),a.formState!==void 0&&(s=a.formState)),t=Qb(e,1,!0,t,a??null,i,r,s,o,n,l,tv),t.context=Zb(null),a=t.current,i=ca(),i=Jc(i),r=_i(i),r.callback=null,Gi(a,r,i),a=i,t.current.lanes=a,Wn(t,a),ei(t),e[Fo]=t.current,Up(e),new dd(t)};ud.version="19.3.1"});var ov=Oa((oC,rv)=>{"use strict";function iv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(iv)}catch(e){console.error(e)}}iv(),rv.exports=av()});var lv=Oa(cd=>{"use strict";var Pk=Symbol.for("react.transitional.element"),zk=Symbol.for("react.fragment");function nv(e,t,a){var i=null;if(a!==void 0&&(i=""+a),t.key!==void 0&&(i=""+t.key),"key"in t){a={};for(var r in t)r!=="key"&&(a[r]=t[r])}else a=t;return t=a.ref,{$$typeof:Pk,type:e,key:i,ref:t!==void 0?t:null,props:a}}cd.Fragment=zk;cd.jsx=nv;cd.jsxs=nv});var Fe=Oa((lC,sv)=>{"use strict";sv.exports=lv()});var we=le($e(),1),q0=le(ov(),1);var ce=le($e(),1),Bv=le(Ai(),1),jt=le($e(),1),ve=le($e(),1),Rv=le(Ai(),1),N=le(Fe(),1),Re=le(Fe(),1),We=le($e(),1),Ov=le(Ai(),1),at=le(Fe(),1),Ne=le($e(),1),je=le(Fe(),1),pe=le(Fe(),1),ai=le($e(),1),yt=le($e(),1),_v=le(Ai(),1),_=le(Fe(),1),ut=le($e(),1),re=le(Fe(),1),wt=le($e(),1),ae=le(Fe(),1),y=le(Fe(),1),e0=le(Fe(),1),Md=le($e(),1),t0=le(Fe(),1),sl=le($e(),1),bf=le(Fe(),1),Wo=le($e(),1),a0=le(Fe(),1),Dd=le($e(),1),i0=le(Fe(),1),Fr=le($e(),1),DL=le(Ai(),1),r0=le(Fe(),1);function Na({size:e=14,className:t}){let a=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,N.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dui-spinner ${t}`:"dui-spinner","aria-hidden":"true",focusable:"false",children:a.map((i,r)=>(0,N.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.25,strokeLinecap:"round",opacity:Number((.18+r/11*.82).toFixed(2)),transform:`rotate(${i} 8 8)`},i))})}function dv({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})}function Fk({size:e=13,className:t}){return(0,N.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,N.jsxs)("g",{transform:"rotate(180 8 8)",children:[(0,N.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})})}function of({size:e=12,className:t}){return(0,N.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,N.jsx)("path",{d:"M12.5 2.5H3.5C2.94772 2.5 2.5 2.94772 2.5 3.5V12.5C2.5 13.0523 2.94772 13.5 3.5 13.5H12.5C13.0523 13.5 13.5 13.0523 13.5 12.5V3.5C13.5 2.94772 13.0523 2.5 12.5 2.5Z",fill:"currentColor"})})}function Hk({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:5,y:1.5,width:6,height:9,rx:3}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.35 8.675C3.075 11.3 5.2 13.125 8 13.125C10.8 13.125 12.925 11.3 13.65 8.675M8 13.125V15"})]})}function kd({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.5 2.5L13.5 13.5",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M13.5 2.5L2.5 13.5",stroke:"currentColor"})]})}function zr({size:e=12,className:t}){return(0,N.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.25 8.5L5.49732 11.7473C5.90519 12.1552 6.57263 12.1344 6.95426 11.7018L13.75 4",stroke:"currentColor"})})}function Zp({size:e=12,className:t}){return(0,N.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6 12L9.29289 8.70711C9.68342 8.31658 9.68342 7.68342 9.29289 7.29289L6 4",stroke:"currentColor"})})}function Pr({size:e=12,className:t}){return(0,N.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6",stroke:"currentColor"})})}function rl({size:e=14,className:t}){return(0,N.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12 10L8.70711 6.70711C8.31658 6.31658 7.68342 6.31658 7.29289 6.70711L4 10",stroke:"currentColor"})})}function vd({size:e=13,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 2V14",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 8H14",stroke:"currentColor"})]})}function Ok({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:6.5,stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4V8.5L11 10",stroke:"currentColor"})]})}function Uk({size:e=13,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.28149 3.88831H14.7187",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.41602 3.88833V2.47962C5.41602 2.29282 5.52492 2.11366 5.71876 1.98157C5.9126 1.84948 6.17551 1.77527 6.44964 1.77527H9.55053C9.82466 1.77527 10.0876 1.84948 10.2814 1.98157C10.4753 2.11366 10.5842 2.29282 10.5842 2.47962V3.88833",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.57349 3.88831L3.19366 13.2943C3.21937 13.5502 3.33952 13.7872 3.53065 13.9593C3.72178 14.1313 3.97016 14.2259 4.22729 14.2246H11.7728C12.0299 14.2259 12.2783 14.1313 12.4694 13.9593C12.6605 13.7872 12.7807 13.5502 12.8064 13.2943L13.4266 3.88831",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.44946 6.98926V11.1238",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.55054 6.98926V11.1238",stroke:"currentColor"})]})}function qk({size:e=12,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.3329 7.91346C10.3996 7.95195 10.3996 8.04818 10.3329 8.08667L6.78304 10.1362C6.71638 10.1747 6.63304 10.1266 6.63304 10.0496L6.63304 5.95055C6.63304 5.87357 6.71638 5.82546 6.78304 5.86395L10.3329 7.91346Z",stroke:"currentColor"})]})}function uv({size:e=11,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01503 8.0001L5.6964 8.0001C6.41913 8.0001 6.78049 8.0001 7.12115 7.91951C7.4232 7.84804 7.71233 7.73014 7.97821 7.57C8.27809 7.38939 8.5364 7.13669 9.05303 6.63129L11.3281 4.40564",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01221 7.9999L5.6964 7.9999C6.41913 7.9999 6.78049 7.9999 7.12115 8.08049C7.4232 8.15196 7.71233 8.26986 7.97821 8.43C8.27809 8.61061 8.5364 8.86331 9.05303 9.36871L11.3281 11.5944",stroke:"currentColor"}),(0,N.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:3.3079,r:1.56962,stroke:"currentColor"}),(0,N.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:12.6921,r:1.56962,stroke:"currentColor"})]})}function Sd({size:e=13,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:1.52075,y:4.07373,width:10.3932,height:10.3932,rx:2,stroke:"currentColor"}),(0,N.jsx)("path",{d:"M11.9792 1.53296C13.36 1.53296 14.4792 2.65225 14.4792 4.03296V9.42847C14.4792 10.3756 13.9521 11.1987 13.1755 11.6228V10.3298C13.3652 10.0787 13.4792 9.7674 13.4792 9.42847V4.03296C13.4792 3.20453 12.8077 2.53296 11.9792 2.53296H6.58374C6.27966 2.53301 5.99684 2.6235 5.7605 2.77905H4.42358C4.85652 2.03463 5.66056 1.53304 6.58374 1.53296H11.9792Z",fill:"currentColor"})]})}function _k({size:e=13,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4.29199V9.79199",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.708V11.708",stroke:"currentColor"})]})}function Ld({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,N.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V13.2246C13.9996 14.0489 13.3036 14.6738 12.5 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5ZM3.5 2.32617C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H12.5C12.8004 13.6738 12.9996 13.4489 13 13.2246V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5Z",fill:"currentColor"})]})}function al({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.5 5V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H5",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V5",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M14.5 11V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H11",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V11",stroke:"currentColor"}),(0,N.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:3,stroke:"currentColor"})]})}function Nv({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.875 3C5.875 6.33333 7.54167 8 10.875 8C7.54167 8 5.875 9.66667 5.875 13C5.875 9.66667 4.20833 8 0.875 8C4.20833 8 5.875 6.33333 5.875 3Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 1.55823C12.375 3.39156 13.2917 4.30823 15.125 4.30823C13.2917 4.30823 12.375 5.22489 12.375 7.05823C12.375 5.22489 11.4583 4.30823 9.625 4.30823C11.4583 4.30823 12.375 3.39156 12.375 1.55823Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 10.4418C12.375 11.7751 13.0417 12.4418 14.375 12.4418C13.0417 12.4418 12.375 13.1084 12.375 14.4418C12.375 13.1084 11.7083 12.4418 10.375 12.4418C11.7083 12.4418 12.375 11.7751 12.375 10.4418Z",stroke:"currentColor"})]})}function Cd({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.58727 11.8586C9.55061 11.8586 11.9529 9.45637 11.9529 6.49304C11.9529 3.5297 9.55061 1.12744 6.58727 1.12744C3.62394 1.12744 1.22168 3.5297 1.22168 6.49304C1.22168 9.45637 3.62394 11.8586 6.58727 11.8586Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2991 10.3933L14.7783 14.8725",stroke:"currentColor"})]})}function cv({size:e=12,className:t,filled:a=!1}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z",fill:a?"currentColor":"none",stroke:"currentColor",strokeLinejoin:"round"}),(0,N.jsx)("path",{d:"M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z",fill:"currentColor"})]})}function Gk({size:e=12,className:t}){return(0,N.jsx)(Hv,{size:e,className:t})}function Vk({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,strokeLinecap:"round",strokeLinejoin:"round",className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8.481371 2.304371 a1.159971 1.159971 0 0 0-.962742 0 L2.547971 4.566371 a.580029 .580029 0 0 0 0 1.0614 l4.9764 2.267829 a1.159971 1.159971 0 0 0 .962829 0 l4.9764-2.262 a.580029 .580029 0 0 0 0-1.0614Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.199971 8 a.580029 .580029 0 0 0 .336429 .527829 l4.987971 2.267742 a1.159971 1.159971 0 0 0 .957 0 l4.9764-2.262 A.580029 .580029 0 0 0 13.800029 8",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.199971 10.899971 a.580029 .580029 0 0 0 .336429 .527829 l4.987971 2.267829 a1.159971 1.159971 0 0 0 .957 0 l4.9764-2.262 A.580029 .580029 0 0 0 13.800029 10.899971",stroke:"currentColor"})]})}function Pv({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 2.5H3.5C3.23478 2.5 2.98043 2.60536 2.79289 2.79289C2.60536 2.98043 2.5 3.23478 2.5 3.5V13.5C2.5 13.7652 2.60536 14.0196 2.79289 14.2071C2.98043 14.3946 3.23478 14.5 3.5 14.5H12.5C12.7652 14.5 13.0196 14.3946 13.2071 14.2071C13.3946 14.0196 13.5 13.7652 13.5 13.5V3.5C13.5 3.23478 13.3946 2.98043 13.2071 2.79289C13.0196 2.60536 12.7652 2.5 12.5 2.5H11",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 0.5V7.5",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 5L8 7.5L10.5 5",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 11H10.5",stroke:"currentColor"})]})}function zv({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:".75 .75 14.5 14.5",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 5.71481C12.9673 8.39663 14.1182 11.5938 12.8562 12.8559C11.5942 14.1179 8.39706 12.9669 5.71518 10.2851C3.03333 7.60323 1.88236 4.40608 3.14441 3.14403C4.40644 1.882 7.6036 3.03297 10.2854 5.71481Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 10.2851C7.6036 12.9669 4.40644 14.1179 3.14441 12.8559C1.88236 11.5938 3.03333 8.39663 5.71518 5.71481C8.39706 3.03297 11.5942 1.882 12.8562 3.14403C14.1182 4.40608 12.9673 7.60323 10.2854 10.2851Z",stroke:"currentColor"}),(0,N.jsx)("path",{d:"M8.86291 8.0002C8.86291 8.47549 8.47762 8.86087 8.00224 8.86087C7.52694 8.86087 7.1416 8.47549 7.1416 8.0002C7.1416 7.52485 7.52694 7.13953 8.00224 7.13953C8.47762 7.13953 8.86291 7.52485 8.86291 8.0002Z",fill:"currentColor"})]})}function Fv({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 3L7 8L2 13",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9 13H14",stroke:"currentColor"})]})}function jk({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.27612 1.5L4.52612 14.5",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.4739 1.5L9.72388 14.5",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.39868 5.5H14.0681",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.93188 10.5H13.6013",stroke:"currentColor"})]})}function Hv({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8.85596 2.19971H4.19971C3.09514 2.19971 2.19971 3.09514 2.19971 4.19971V11.8003C2.19971 12.9049 3.09514 13.8003 4.19971 13.8003H11.8003C12.9049 13.8003 13.8003 12.9049 13.8003 11.8003V7.89893",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.7849 8.23878L13.888 2.13574",stroke:"currentColor"})]})}function Wk({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99986 14.0887C11.3626 14.0887 14.0886 11.3627 14.0886 7.99998C14.0886 4.63727 11.3626 1.91125 7.99986 1.91125C4.63715 1.91125 1.91113 4.63727 1.91113 7.99998C1.91113 11.3627 4.63715 14.0887 7.99986 14.0887Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.34619 8H13.6538",stroke:"currentColor",strokeLinecap:"square"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99976 14.0889C9.23509 14.0889 10.1743 11.3629 10.1743 8.00006C10.1743 4.63739 9.23509 1.91138 7.99976 1.91138",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99973 14.0889C6.76445 14.0889 5.8252 11.3629 5.8252 8.00006C5.8252 4.63739 6.76445 1.91138 7.99973 1.91138",stroke:"currentColor"})]})}function gf({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.75 6.69646C5.75 6.29865 5.88196 5.90976 6.12919 5.57899C6.37643 5.24821 6.72783 4.99041 7.13896 4.83817C7.5501 4.68593 8.0025 4.6461 8.43895 4.72371C8.87541 4.80132 9.27632 4.99289 9.59099 5.27419C9.90566 5.55549 10.12 5.91388 10.2068 6.30406C10.2936 6.69423 10.249 7.09866 10.0787 7.4662C9.90843 7.83373 9.62004 8.14787 9.25003 8.36889C9.19476 8.4019 9.13803 8.43262 9.08004 8.46099C8.52566 8.73217 8 9.20817 8 9.82532",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.7416V11.7416",stroke:"currentColor"})]})}function Xk({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,strokeLinecap:"round",strokeLinejoin:"round",className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:2.6,y:3.35,width:7.6,height:5.4,rx:1.8,stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.4 3.35V1.85",stroke:"currentColor"}),(0,N.jsx)("circle",{cx:5.05,cy:6.05,r:.65,fill:"currentColor"}),(0,N.jsx)("circle",{cx:7.75,cy:6.05,r:.65,fill:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.15 13.85C2.15 11.45 4 10.45 6.4 10.45C8.8 10.45 10.65 11.45 10.65 13.85",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.95 4.45H12.15C12.9 4.45 13.4 4.95 13.4 5.7V7.5C13.4 8.25 12.9 8.75 12.15 8.75H11.95",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.9 10.95C13.05 11.3 13.8 12.2 13.85 13.85",stroke:"currentColor"})]})}function Kk({size:e=14,className:t}){return(0,N.jsxs)("svg",{width:e,height:e,viewBox:".5 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,N.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,N.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V7.61328L13 8.68164V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H8.32812L7.39258 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5Z",fill:"currentColor"}),(0,N.jsx)("path",{d:"M8.97212 14.3693C9.17511 14.5723 9.37811 14.7753 9.5811 14.9783C9.67012 14.8953 9.75914 14.8123 9.84815 14.7293C11.4505 13.2352 13.0528 11.7411 14.6551 10.247C14.7441 10.164 14.8331 10.081 14.9221 9.99803C14.5989 9.6748 14.2756 9.35157 13.9524 9.02834C13.8694 9.11736 13.7864 9.20637 13.7034 9.29539C12.2093 10.8977 10.7152 12.5 9.22113 14.1023C9.13813 14.1913 9.05513 14.2803 8.97212 14.3693Z",fill:"currentColor"}),(0,N.jsx)("path",{d:"M11.6323 13.7841C11.6323 14.0395 11.6323 14.295 11.6323 14.5504C11.6812 14.5523 11.7301 14.5543 11.779 14.5562C12.659 14.5913 13.539 14.6263 14.419 14.6614C14.4679 14.6633 14.5168 14.6653 14.5657 14.6672C14.5657 14.3339 14.5657 14.0006 14.5657 13.6672C14.5168 13.6692 14.4679 13.6711 14.419 13.6731C13.539 13.7081 12.659 13.7432 11.779 13.7783C11.7301 13.7802 11.6812 13.7821 11.6323 13.7841Z",fill:"currentColor"})]})}function pv(e,t,a){if(!a||a.length===0)return null;let i=Math.max(0,Math.min(t,e.length)),r=i;for(;r>0&&!/\s/.test(e[r-1]);)r-=1;let o=e.slice(r,i);if(!o)return null;let n=[...a].filter(l=>typeof l.char=="string"&&l.char.length>0).sort((l,s)=>s.char.length-l.char.length);for(let l of n)if(o.startsWith(l.char))return{trigger:l,char:l.char,startIndex:r,endIndex:i,query:o.slice(l.char.length)};return null}function Er(e,t){if(!e)return 0;let a=e.toLowerCase();if(!a)return 0;if(a===t)return 100;if(a.startsWith(t))return 82;let i=a.indexOf(t);if(i>0){let c=a[i-1];return c===" "||c==="/"||c==="-"||c==="_"||c==="."?68-Math.min(12,i):52-Math.min(20,i)}let r=0,o=0,n=0,l=-1,s=-1;for(let c=0;c<a.length&&r<t.length;c+=1)a[c]===t[r]?(l===-1&&(l=c),s=c,r+=1,o+=1,o>n&&(n=o)):o=0;if(r<t.length)return 0;let p=Math.max(1,s-l+1),d=t.length/p;return Math.round(14+d*14+Math.min(10,n*2))}function Qk(e,t){let a=t.trim().toLowerCase();if(!a)return 1;let i=[Er(e.label,a)*1,Er(e.value,a)*.92,Er(e.secondaryLabel,a)*.78,Er(e.description,a)*.65,Er(e.meta,a)*.55,Er(e.group,a)*.45,Er(e.id,a)*.5];return Math.max(...i)}function hd(e){if(e.length===0)return{sections:[],flatItems:[],hasGroups:!1};let t=!1,a=new Map,i=[],r="\0__ungrouped__";for(let l of e){let s=typeof l.group=="string"?l.group.trim():"";s&&(t=!0);let p=s||r,d=a.get(p);d||(d=[],a.set(p,d),i.push(p)),d.push(l)}let o=[],n=[];for(let l of i){let s=a.get(l)??[],p=[];for(let d of s){let c=n.length;n.push(d),p.push({item:d,flatIndex:c})}o.push({group:l===r?null:l,items:p})}return{sections:o,flatItems:n,hasGroups:t}}function Zk(e,t){let a=t.trim();if(!a)return[...e];let i=[];return e.forEach((r,o)=>{let n=Qk(r,a);n>0&&i.push({item:r,score:n,index:o})}),i.sort((r,o)=>o.score-r.score||r.index-o.index),i.map(r=>r.item)}function Yk(e,t,a,i="insert"){let r=e.slice(0,t.startIndex),o=e.slice(t.endIndex);if(i==="consume")return r.endsWith(" ")&&o.startsWith(" ")?{text:`${r}${o.slice(1)}`,cursor:r.length}:r.length===0&&o.startsWith(" ")?{text:o.slice(1),cursor:0}:{text:`${r}${o}`,cursor:r.length};let n=t.trigger.keepTriggerOnInsert??!0,l=a.value??a.label,s=a.insertText!==void 0?a.insertText:n?l.startsWith(t.char)?l:`${t.char}${l}`:l,d=s.length>0&&!/\s$/.test(s)&&!/^\s/.test(o)?`${s} `:s,c=`${r}${d}${o}`,u=r.length+d.length;return{text:c,cursor:u}}function $k(e,t){return e==="#"?t==="en"?"Tags":"\u6807\u7B7E":e==="@"?t==="en"?"References":"\u5F15\u7528":e==="/"?t==="en"?"Commands":"\u5FEB\u6377\u547D\u4EE4":t==="en"?"Suggestions":"\u5EFA\u8BAE"}function Jk(e,t){if(e.icon!==void 0&&e.icon!==null)return e.icon;let a=(e.kind||"").toLowerCase();return a==="command"||t==="/"?(0,Re.jsx)(Fv,{size:15,className:"dui-trigger-item-icon"}):a==="folder"||a==="directory"?(0,Re.jsx)(Vk,{size:15,className:"dui-trigger-item-icon"}):a==="note"||a==="file"||a==="doc"?(0,Re.jsx)(Ld,{size:15,className:"dui-trigger-item-icon"}):a==="search"?(0,Re.jsx)(Cd,{size:15,className:"dui-trigger-item-icon"}):a==="tag"||t==="#"?(0,Re.jsx)("span",{className:"dui-trigger-item-glyph","aria-hidden":"true",children:"#"}):t==="@"?(0,Re.jsx)("span",{className:"dui-trigger-item-glyph","aria-hidden":"true",children:"@"}):(0,Re.jsx)(Nv,{size:15,className:"dui-trigger-item-icon"})}function eS(e=8){if(typeof document>"u")return e;let t=document.documentElement,a=e;if(t?.dataset?.dshUnifiedTopbar==="1"){let r=typeof getComputedStyle=="function"?Number.parseFloat(getComputedStyle(t).getPropertyValue("--dsh-topbar-height")||""):NaN,o=Number.isFinite(r)&&r>0?r:44;a=Math.max(a,Math.ceil(o)+8)}let i=document.querySelector('.dsh-app-center-topbar, .dui-agent-header, header[data-dsh-topbar], [data-dsh-topbar="1"]');if(i){let r=i.getBoundingClientRect();r.height>0&&r.top<=12&&r.bottom>0&&r.bottom<120&&(a=Math.max(a,Math.ceil(r.bottom)+8))}return a}function tS(e){let t=e.margin??8,a=Math.max(t,Math.round(e.topSafeInset??t)),i=e.gap??6,r=Math.max(180,Math.round(e.viewportWidth||1024)),o=Math.max(160,Math.round(e.viewportHeight||768)),n=e.preferredMaxHeight??320,l=e.preferredPlacement??"above",s=Math.max(140,r-t*2),p=typeof e.anchorRect.width=="number"&&e.anchorRect.width>0?e.anchorRect.width:Math.max(0,e.anchorRect.right-e.anchorRect.left),d=Math.min(e.minWidth??200,s),c=Math.min(e.maxWidth??s,s),u=Math.round(Math.min(c,Math.max(d,p))),f=Math.max(t,r-u-t),v=Math.round(Math.max(t,Math.min(e.anchorRect.left,f))),b=e.anchorRect.top-a-i,w=o-e.anchorRect.bottom-t-i,h=Math.min(200,n),g=l;l==="above"&&b<h&&w>b?g="below":l==="below"&&w<h&&b>w&&(g="above");let m=Math.min(80,Math.max(48,o-a-t));if(g==="above"){let A=Math.round(o-e.anchorRect.top+i),q=Math.max(t,o-a-m),U=Math.max(t,Math.min(A,q)),K=Math.round(Math.min(n,Math.max(m,o-U-a)));return{left:v,bottom:U,width:u,maxHeight:K,placement:g}}let x=Math.round(e.anchorRect.bottom+i),k=Math.max(a,o-t-m),L=Math.max(a,Math.min(x,k)),C=Math.round(Math.min(n,Math.max(m,o-L-t)));return{left:v,top:L,width:u,maxHeight:C,placement:g}}var aS=typeof window<"u"?ve.useLayoutEffect:ve.useEffect;function fv({open:e,char:t,title:a,query:i,items:r,loading:o=!1,activeIndex:n,emptyText:l,placement:s="above",locale:p="zh",className:d,onHoverIndex:c,onSelectItem:u,popoverRef:f,anchorRef:v,portal:b=!0}){let w=(0,ve.useRef)(null),h=(0,ve.useRef)(null),[g,m]=(0,ve.useState)(null),[x,k]=(0,ve.useState)(void 0),L=(0,ve.useMemo)(()=>hd(r),[r]),C=(0,ve.useCallback)(E=>{h.current=E,f&&"current"in f&&(f.current=E)},[f]),A=b&&!!v&&typeof document<"u"&&!!document.body,q=(0,ve.useCallback)(()=>{if(!A||typeof window>"u")return;let E=v?.current;if(!E)return;let G=E.getBoundingClientRect();m(tS({anchorRect:{top:G.top,bottom:G.bottom,left:G.left,right:G.right,width:G.width},viewportWidth:window.innerWidth,viewportHeight:window.innerHeight,preferredPlacement:s,topSafeInset:eS(8)}));let z=E.closest("[data-theme]")?.getAttribute("data-theme")||void 0;k(z)},[v,s,A]);if(aS(()=>{if(!e||!A){m(null);return}q();let E=z=>{h.current&&z.target instanceof Node&&h.current.contains(z.target)||q()};window.addEventListener("resize",E),window.addEventListener("scroll",E,!0);let G=null;return v?.current&&typeof ResizeObserver<"u"&&(G=new ResizeObserver(()=>q()),G.observe(v.current)),()=>{window.removeEventListener("resize",E),window.removeEventListener("scroll",E,!0),G?.disconnect()}},[e,A,q,v]),(0,ve.useEffect)(()=>{if(!e||!w.current)return;let E=w.current.querySelector('[data-active="true"]');E&&typeof E.scrollIntoView=="function"&&E.scrollIntoView({block:"nearest"})},[e,n,L.flatItems.length]),!e)return null;let U=a||$k(t,p),K=l||(p==="en"?"No matches":"\u6CA1\u6709\u5339\u914D\u9879"),W=L.flatItems.length,de=W>0?Math.max(0,Math.min(n,W-1)):-1,P=!L.hasGroups||!!(i&&i.trim().length>0),Z=A&&g!==null,J=Z?g.placement:s,ee=Z?{position:"fixed",left:`${g.left}px`,right:"auto",top:g.top!==void 0?`${g.top}px`:void 0,bottom:g.bottom!==void 0?`${g.bottom}px`:void 0,width:`${g.width}px`,maxHeight:`${g.maxHeight}px`}:void 0,te=(0,Re.jsxs)("div",{ref:C,className:[A?"dui-root dui-trigger-popover dui-trigger-popover-portaled":"dui-trigger-popover",d||""].filter(Boolean).join(" "),"data-theme":A?x:void 0,"data-placement":J,"data-grouped":L.hasGroups?"true":void 0,style:ee,role:"listbox","aria-label":U,children:[P&&(0,Re.jsxs)("div",{className:"dui-trigger-head",children:[(0,Re.jsxs)("div",{className:"dui-trigger-head-left",children:[t&&(0,Re.jsx)("span",{className:"dui-trigger-char-badge dui-mono","aria-hidden":"true",children:t}),(0,Re.jsx)("span",{className:"dui-trigger-title",children:U}),i&&(0,Re.jsx)("span",{className:"dui-trigger-query",children:i})]}),(0,Re.jsx)("span",{className:"dui-trigger-hint dui-num","aria-hidden":"true",children:"\u2191\u2193 \xB7 \u23CE"})]}),(0,Re.jsx)("div",{ref:w,className:"dui-trigger-list",children:o?(0,Re.jsxs)("div",{className:"dui-trigger-empty",children:[(0,Re.jsx)(Na,{size:12}),(0,Re.jsx)("span",{children:p==="en"?"Loading\u2026":"\u52A0\u8F7D\u4E2D\u2026"})]}):W===0?(0,Re.jsx)("div",{className:"dui-trigger-empty",children:K}):L.sections.map((E,G)=>(0,Re.jsxs)("div",{className:"dui-trigger-group",role:"group","aria-label":E.group??void 0,children:[E.group&&(0,Re.jsx)("div",{className:"dui-trigger-group-label","aria-hidden":"true",children:E.group}),E.items.map(({item:z,flatIndex:I})=>{let D=I===de,V=!!(z.description||z.meta);return(0,Re.jsxs)("button",{type:"button",role:"option","aria-selected":D,"data-active":D?"true":void 0,"data-kind":z.kind||void 0,className:"dui-trigger-item",onMouseDown:$=>{$.preventDefault()},onMouseEnter:()=>c?.(I),onClick:()=>u(z),children:[(0,Re.jsx)("span",{className:"dui-trigger-item-lead","aria-hidden":"true",children:Jk(z,t)}),(0,Re.jsxs)("span",{className:"dui-trigger-item-main",children:[(0,Re.jsx)("span",{className:"dui-trigger-item-label",children:z.label}),z.secondaryLabel&&(0,Re.jsx)("span",{className:"dui-trigger-item-secondary",children:z.secondaryLabel})]}),V&&(0,Re.jsxs)("span",{className:"dui-trigger-item-aside",children:[z.description&&(0,Re.jsx)("span",{className:"dui-trigger-item-desc",title:z.description,children:z.description}),z.meta&&(0,Re.jsx)("span",{className:"dui-trigger-item-meta dui-num",children:z.meta})]})]},z.id)})]},E.group??`section-${G}`))})]});return A?(0,Rv.createPortal)(te,document.body):te}function iS({value:e,onChange:t,textareaRef:a,anchorRef:i,portal:r=!0,triggers:o,disabled:n=!1,placement:l="above",locale:s="zh",onAddChip:p}){let[d,c]=(0,ve.useState)(null),[u,f]=(0,ve.useState)([]),[v,b]=(0,ve.useState)(!1),[w,h]=(0,ve.useState)(0),g=(0,ve.useRef)(null),m=(0,ve.useRef)(!1),x=(0,ve.useRef)(null),k=(0,ve.useRef)(0),L=(0,ve.useRef)(e);L.current=e;let C=(0,ve.useRef)(t);C.current=t;let A=(0,ve.useRef)(p);A.current=p;let q=(0,ve.useRef)(o);q.current=o;let U=!!(o&&o.length>0&&!n),K=(0,ve.useCallback)(()=>{c(D=>(D&&(x.current=`${D.startIndex}:${D.char}:${D.query}`),null)),b(!1)},[]),W=(0,ve.useCallback)((D,V)=>{if(!U||m.current){U||c(null);return}let $=D??L.current,R=a.current,O=V!==void 0?V:R&&typeof R.selectionStart=="number"?R.selectionStart:$.length,Q=pv($,O,q.current);if(!Q){x.current=null,c(null);return}let ne=`${Q.startIndex}:${Q.char}:${Q.query}`;if(x.current===ne){c(null);return}x.current=null,c(Q)},[U,a]);(0,ve.useEffect)(()=>{U||(c(null),f([]),b(!1))},[U]),(0,ve.useEffect)(()=>{if(!d)return;let D=`${d.char}${d.query}`;e.slice(d.startIndex,d.endIndex)!==D&&(c(null),b(!1))},[e,d]);let de=d?.char,P=d?.query??"",Z=d?.trigger;(0,ve.useEffect)(()=>{if(!Z){f([]),b(!1),h(0);return}let D=++k.current;if(h(0),Z.getItems){try{let $=Z.getItems(P);if($&&typeof $.then=="function")b(!0),$.then(R=>{if(k.current!==D)return;let O=Array.isArray(R)?R:[];f(hd(O).flatItems),b(!1)}).catch(()=>{k.current===D&&(f([]),b(!1))});else{let R=Array.isArray($)?$:[];f(hd(R).flatItems),b(!1)}}catch{f([]),b(!1)}return}let V=Z.items??[];f(hd(Zk(V,P)).flatItems),b(!1)},[Z,de,P]),(0,ve.useEffect)(()=>{if(!d)return;let D=V=>{let $=V.target;$&&(a.current?.contains($)||g.current?.contains($)||K())};return document.addEventListener("mousedown",D),()=>document.removeEventListener("mousedown",D)},[d,K,a]);let J=(0,ve.useCallback)(D=>{if(!d)return;let V=d.trigger.onSelect?.(D);D.chip&&A.current?.(D.chip);let $=V==="consume"?"consume":"insert",R=Yk(L.current,d,D,$),O=pv(R.text,R.cursor,q.current);x.current=O?`${O.startIndex}:${O.char}:${O.query}`:null,c(null),b(!1),C.current(R.text),typeof window<"u"&&window.requestAnimationFrame(()=>{let Q=a.current;Q&&(Q.focus(),typeof Q.setSelectionRange=="function"&&Q.setSelectionRange(R.cursor,R.cursor))})},[d,a]),ee=(0,ve.useCallback)(D=>{if(!d)return!1;let V=D.nativeEvent;if(V.isComposing||m.current||V.keyCode===229)return!1;if(D.key==="Escape")return D.preventDefault(),D.stopPropagation(),K(),!0;if(u.length===0)return!1;if(D.key==="ArrowDown")return D.preventDefault(),D.stopPropagation(),h($=>($+1)%u.length),!0;if(D.key==="ArrowUp")return D.preventDefault(),D.stopPropagation(),h($=>($-1+u.length)%u.length),!0;if(D.key==="Enter"&&!D.shiftKey||D.key==="Tab"){D.preventDefault(),D.stopPropagation();let $=Math.max(0,Math.min(w,u.length-1)),R=u[$];return R&&J(R),!0}return!1},[d,u,w,K,J]),te=(0,ve.useCallback)(()=>{m.current=!0},[]),E=(0,ve.useCallback)(D=>{m.current=!1;let V=D.currentTarget;W(V.value,V.selectionStart??V.value.length)},[W]),G=!!d,z=i??a,I=(0,ve.useMemo)(()=>({open:G,char:d?.char,title:d?.trigger.title,query:d?.query,items:u,loading:v,activeIndex:w,emptyText:d?.trigger.emptyText,placement:l,locale:s,onHoverIndex:h,onSelectItem:J,popoverRef:g,anchorRef:z,portal:r}),[G,d,u,v,w,l,s,J,z,r]);return{isOpen:G,activeTrigger:d,items:u,loading:v,activeIndex:w,setActiveIndex:h,selectItem:J,dismiss:K,syncCursor:W,handleKeyDown:ee,handleCompositionStart:te,handleCompositionEnd:E,popoverProps:I}}var hv={none:"Off",minimal:"Min",low:"Low",medium:"Medium",high:"High",xhigh:"XHigh",max:"Max"};function ti(e){return!!(e&&typeof e=="object"&&!Array.isArray(e))}function Yp(e){if(!ti(e))return null;let t=typeof e.provider=="string"?e.provider.trim():"",a=typeof e.model=="string"?e.model.trim():"";if(!t||!a)return null;let i=typeof e.reasoningEffort=="string"&&e.reasoningEffort.trim()?e.reasoningEffort.trim():void 0;return{provider:t,model:a,...i?{reasoningEffort:i}:{}}}function rS(e){if(typeof e=="string"&&e.trim()){let r=e.trim();return{id:r,name:nf(r)}}if(!ti(e))return null;let t=typeof e.id=="string"?e.id.trim():"";if(!t)return null;let a=typeof e.name=="string"&&e.name.trim()?e.name.trim():nf(t),i=typeof e.description=="string"&&e.description.trim()?e.description.trim():void 0;return{id:t,name:a,...i?{description:i}:{}}}function oS(e){if(!ti(e))return null;let t=typeof e.id=="string"?e.id.trim():"";if(!t)return null;let a=typeof e.name=="string"&&e.name.trim()?e.name.trim():t,i=typeof e.description=="string"&&e.description.trim()?e.description.trim():void 0,r;if(ti(e.reasoning)&&Array.isArray(e.reasoning.efforts)){let o=e.reasoning.efforts.map(rS).filter(n=>n!==null);if(o.length>0){let n=typeof e.reasoning.defaultEffort=="string"&&e.reasoning.defaultEffort.trim()?e.reasoning.defaultEffort.trim():void 0;r={efforts:o,...n?{defaultEffort:n}:{}}}}return{id:t,name:a,...i?{description:i}:{},...r?{reasoning:r}:{}}}function nS(e){if(!ti(e))return null;let t=typeof e.id=="string"?e.id.trim():"";if(!t)return null;let a=typeof e.name=="string"&&e.name.trim()?e.name.trim():t,r=(Array.isArray(e.models)?e.models:[]).map(oS).filter(o=>o!==null);return r.length===0?null:{id:t,name:a,models:r}}function Uv(e){if(!ti(e))return null;let t=ti(e.catalog)?e.catalog:e,a=Array.isArray(t.groups)?t.groups:Array.isArray(t.providers)?t.providers:null;if(!a)return null;let i=a.map(nS).filter(d=>d!==null);if(i.length===0)return null;let r=ti(e.effective)?Yp(e.effective.primary):null,o=ti(e.configured)?Yp(e.configured.primary):null,l=Yp(t.default)??r??o??null,s=Array.isArray(t.routableProviders)?t.routableProviders.filter(d=>typeof d=="string"&&d.length>0):void 0,p=Array.isArray(t.failures)?t.failures.filter(ti).map(d=>({id:typeof d.id=="string"?d.id:"",name:typeof d.name=="string"?d.name:"",message:typeof d.message=="string"?d.message:""})).filter(d=>d.id||d.message):void 0;return{default:l,...s?{routableProviders:s}:{},groups:i,...p&&p.length>0?{failures:p}:{}}}async function lS(){if(typeof globalThis>"u")return null;let t=globalThis.DSHApp;if(!t)return null;let a=[typeof t.agent?.getModelCatalog=="function"?()=>t.agent.getModelCatalog():void 0,typeof t.llm?.models=="function"?()=>t.llm.models():void 0,typeof t.llm?.getModels=="function"?()=>t.llm.getModels():void 0,typeof t.agent?.listModels=="function"?()=>t.agent.listModels():void 0];for(let i of a)if(i)try{let r=await i(),o=Uv(r);if(o&&o.groups.length>0)return o}catch{}return null}function sS(e){return!e||!Array.isArray(e.groups)?0:e.groups.reduce((t,a)=>t+a.models.length,0)}function dS(e,t){let a=t.trim().toLowerCase();if(!a)return[...e];let i=[];for(let r of e){let n=r.name.toLowerCase().includes(a)||r.id.toLowerCase().includes(a)?r.models:r.models.filter(l=>l.name.toLowerCase().includes(a)||l.id.toLowerCase().includes(a)||(l.description?l.description.toLowerCase().includes(a):!1));n.length>0&&i.push({...r,models:n})}return i}function nf(e,t){let a=t?.find(r=>r.id===e);if(a?.name)return a.name;let i=e.trim().toLowerCase();return hv[i]?hv[i]:e.length>0?e[0].toUpperCase()+e.slice(1):e}function uS(e,t,a="zh"){let i=e&&e.groups.length>0&&e.groups[0].models.length>0?{provider:e.groups[0].id,model:e.groups[0].models[0].id,...e.groups[0].models[0].reasoning?.defaultEffort?{reasoningEffort:e.groups[0].models[0].reasoning.defaultEffort}:{}}:null,r=t??e?.default??i,o,n;if(r&&e&&(o=e.groups.find(c=>c.id===r.provider),n=o?.models.find(c=>c.id===r.model),!n))for(let c of e.groups){let u=c.models.find(f=>f.id===r.model);if(u){o=c,n=u;break}}let l=n?.reasoning?.efforts??[],s=l.length>0?r?.reasoningEffort&&l.some(c=>c.id===r.reasoningEffort)?r.reasoningEffort:n?.reasoning?.defaultEffort??l[0]?.id:r?.reasoningEffort,p=s?nf(s,l):void 0,d=n?.name??r?.model??(a==="en"?"Default model":"\u9ED8\u8BA4\u6A21\u578B");return{selection:r,modelName:d,providerName:o?.name,matchedModel:n,effortId:s,effortLabel:p,supportedEfforts:l}}function cS(e,t,a){let i=e.reasoning?.efforts??[],r;return i.length>0&&(r=a?.reasoningEffort&&i.some(n=>n.id===a.reasoningEffort)?a.reasoningEffort:e.reasoning?.defaultEffort??i[0]?.id),{provider:t,model:e.id,...r?{reasoningEffort:r}:{}}}function pS(e=8){if(typeof document>"u")return e;let t=document.documentElement,a=e;if(t?.dataset?.dshUnifiedTopbar==="1"){let r=typeof getComputedStyle=="function"?Number.parseFloat(getComputedStyle(t).getPropertyValue("--dsh-topbar-height")||""):NaN,o=Number.isFinite(r)&&r>0?r:44;a=Math.max(a,Math.ceil(o)+8)}let i=document.querySelector('.dsh-app-center-topbar, .dui-agent-header, header[data-dsh-topbar], [data-dsh-topbar="1"]');if(i){let r=i.getBoundingClientRect();r.height>0&&r.top<=12&&r.bottom>0&&r.bottom<120&&(a=Math.max(a,Math.ceil(r.bottom)+8))}return a}function fS(e){let t=e.margin??8,a=Math.max(t,Math.round(e.topSafeInset??t)),i=e.gap??6,r=Math.max(180,Math.round(e.viewportWidth||1024)),o=Math.max(160,Math.round(e.viewportHeight||768)),n=e.preferredWidth??280,l=e.preferredMaxHeight??360,s=e.preferredPlacement??"above",p=Math.max(140,r-t*2),d=Math.round(Math.min(n,p)),c=e.triggerRect.right-d,u=Math.max(t,r-d-t),f=Math.round(Math.max(t,Math.min(c,u))),v=e.triggerRect.top-a-i,b=o-e.triggerRect.bottom-t-i,w=Math.min(260,l),h=s;s==="above"&&v<w&&b>v?h="below":s==="below"&&b<w&&v>b&&(h="above");let g=Math.min(80,Math.max(48,o-a-t));if(h==="above"){let C=Math.round(o-e.triggerRect.top+i),A=Math.max(t,o-a-g),q=Math.max(t,Math.min(C,A)),U=Math.round(Math.min(l,Math.max(g,o-q-a)));return{left:f,bottom:q,width:d,maxHeight:U,placement:h}}let m=Math.round(e.triggerRect.bottom+i),x=Math.max(a,o-t-g),k=Math.max(a,Math.min(m,x)),L=Math.round(Math.min(l,Math.max(g,o-k-t)));return{left:f,top:k,width:d,maxHeight:L,placement:h}}var hS=typeof window<"u"?We.useLayoutEffect:We.useEffect;function mv({value:e,catalog:t,loadCatalog:a,onChange:i,disabled:r=!1,compact:o=!1,placement:n="above",autoSelectDefault:l=!1,locale:s="zh",className:p}){let[d,c]=(0,We.useState)(null),[u,f]=(0,We.useState)(!1),[v,b]=(0,We.useState)(!1),[w,h]=(0,We.useState)(!1),[g,m]=(0,We.useState)(""),[x,k]=(0,We.useState)(null),[L,C]=(0,We.useState)(void 0),A=(0,We.useRef)(null),q=(0,We.useRef)(null),U=(0,We.useRef)(null),K=(0,We.useRef)(null),W=(0,We.useRef)(!1),de=(0,We.useCallback)(()=>{if(typeof window>"u")return;let D=q.current;if(!D)return;let V=D.getBoundingClientRect();k(fS({triggerRect:{top:V.top,bottom:V.bottom,left:V.left,right:V.right,width:V.width},viewportWidth:window.innerWidth,viewportHeight:window.innerHeight,preferredPlacement:n,topSafeInset:pS(8)}));let $=A.current?.closest("[data-theme]")?.getAttribute("data-theme")||void 0;C($)},[n]),P=t!==void 0?t:d,Z=(0,We.useCallback)(async()=>{if(t===void 0){f(!0);try{let D=a?Uv(await a()):await lS();c(D),l&&!W.current&&!e&&D?.default&&i&&(W.current=!0,i(D.default))}catch{}finally{f(!1)}}},[t,a,l,e,i]);(0,We.useEffect)(()=>{if(t!==void 0){l&&!W.current&&!e&&t?.default&&i&&(W.current=!0,i(t.default));return}Z()},[t,Z,l,e,i]),hS(()=>{if(!w){k(null);return}de();let D=$=>{U.current&&$.target instanceof Node&&U.current.contains($.target)||de()};window.addEventListener("resize",D),window.addEventListener("scroll",D,!0);let V=null;return q.current&&typeof ResizeObserver<"u"&&(V=new ResizeObserver(()=>de()),V.observe(q.current)),()=>{window.removeEventListener("resize",D),window.removeEventListener("scroll",D,!0),V?.disconnect()}},[w,de]),(0,We.useEffect)(()=>{if(!w)return;let D=$=>{let R=$.target;R&&(A.current?.contains(R)||U.current?.contains(R)||h(!1))},V=$=>{$.key==="Escape"&&($.preventDefault(),h(!1),q.current?.focus())};return document.addEventListener("mousedown",D),document.addEventListener("keydown",V),()=>{document.removeEventListener("mousedown",D),document.removeEventListener("keydown",V)}},[w]);let J=(0,We.useMemo)(()=>sS(P),[P]),ee=J>6;(0,We.useEffect)(()=>{w&&ee&&K.current?.focus()},[w,ee]);let te=(0,We.useMemo)(()=>uS(P,e,s),[P,e,s]),E=(0,We.useMemo)(()=>P?dS(P.groups,g):[],[P,g]);if(J===0&&!e)return null;let G=async(D,V)=>{if(!i){V&&h(!1);return}b(!0);try{await i(D),V&&h(!1)}finally{b(!1)}},z=J>0&&!r,I=te.effortLabel?`${te.modelName} \xB7 ${te.effortLabel}`:te.modelName;return(0,at.jsxs)("div",{ref:A,className:["dui-model-selector",o?"dui-model-selector-compact":"",p||""].filter(Boolean).join(" "),children:[(0,at.jsxs)("button",{ref:q,type:"button",className:"dui-model-trigger",disabled:r||v||!z,"aria-haspopup":"menu","aria-expanded":w,"aria-label":s==="en"?`Model: ${I}`:`\u9009\u62E9\u6A21\u578B\uFF1A${I}`,title:I,onClick:()=>{z&&(w?h(!1):(m(""),de(),h(!0),t===void 0&&Z()))},children:[(0,at.jsx)("span",{className:"dui-model-trigger-name",children:te.modelName}),te.effortLabel&&(0,at.jsx)("span",{className:"dui-model-trigger-effort",children:te.effortLabel}),v||u&&J===0?(0,at.jsx)(Na,{size:11}):(0,at.jsx)(Pr,{size:11,className:w?"dui-model-trigger-chevron dui-model-chevron-open":"dui-model-trigger-chevron"})]}),w&&(()=>{let D=typeof document<"u"&&!!document.body,V=x?.placement??n,$=x?{position:"fixed",left:`${x.left}px`,right:"auto",top:x.top!==void 0?`${x.top}px`:void 0,bottom:x.bottom!==void 0?`${x.bottom}px`:void 0,width:`${x.width}px`,maxHeight:`${x.maxHeight}px`}:void 0,R=(0,at.jsxs)("div",{ref:U,className:D?"dui-root dui-model-popover dui-model-popover-portaled":"dui-model-popover","data-theme":D?L:void 0,"data-placement":V,style:$,role:"menu","aria-label":s==="en"?"Select model":"\u9009\u62E9\u6A21\u578B",children:[ee&&(0,at.jsxs)("div",{className:"dui-model-search-wrap",children:[(0,at.jsx)(Cd,{size:13,className:"dui-model-search-icon"}),(0,at.jsx)("input",{ref:K,type:"text",className:"dui-model-search",value:g,placeholder:s==="en"?"Filter models\u2026":"\u641C\u7D22\u6A21\u578B\u2026","aria-label":s==="en"?"Filter models":"\u641C\u7D22\u6A21\u578B",onChange:O=>m(O.target.value)})]}),(0,at.jsx)("div",{className:"dui-model-list",children:E.length===0?(0,at.jsx)("div",{className:"dui-model-empty",children:s==="en"?"No matching models":"\u672A\u627E\u5230\u5339\u914D\u7684\u6A21\u578B"}):E.map(O=>(0,at.jsxs)("div",{className:"dui-model-group",role:"group","aria-label":O.name,children:[(0,at.jsx)("div",{className:"dui-model-group-label",children:O.name}),O.models.map(Q=>{let ne=te.selection?.provider===O.id&&te.selection?.model===Q.id;return(0,at.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":ne,"data-selected":ne?"true":void 0,className:"dui-model-option",disabled:v,onClick:()=>{let ue=cS(Q,O.id,te.selection),ke=!!(Q.reasoning&&Q.reasoning.efforts.length>0&&!ne);G(ue,!ke)},children:[(0,at.jsxs)("span",{className:"dui-model-option-main",children:[(0,at.jsx)("span",{className:"dui-model-option-name",children:Q.name}),Q.description&&(0,at.jsx)("span",{className:"dui-model-option-desc",children:Q.description})]}),ne&&(0,at.jsx)("span",{className:"dui-model-option-check","aria-hidden":"true",children:(0,at.jsx)(zr,{size:13})})]},`${O.id}/${Q.id}`)})]},O.id))}),te.supportedEfforts.length>0&&te.selection&&(0,at.jsxs)("div",{className:"dui-model-effort-section",children:[(0,at.jsx)("span",{className:"dui-model-effort-title",children:s==="en"?"Reasoning effort":"\u63A8\u7406\u5F3A\u5EA6"}),(0,at.jsx)("div",{className:"dui-model-effort-pills",role:"group","aria-label":s==="en"?"Reasoning effort":"\u63A8\u7406\u5F3A\u5EA6",children:te.supportedEfforts.map(O=>{let Q=te.effortId===O.id;return(0,at.jsx)("button",{type:"button",className:"dui-model-effort-pill","data-active":Q?"true":void 0,"aria-pressed":Q,disabled:v,title:O.description||O.name,onClick:()=>{G({provider:te.selection.provider,model:te.selection.model,reasoningEffort:O.id},!0)},children:O.name},O.id)})})]})]});return D?(0,Ov.createPortal)(R,document.body):R})()]})}var il=16e3,mS=.25;function gS(e,t,a=il){if(e.length===0||t<=0)return new Float32Array(0);if(t===a)return e;let i=t/a,r=Math.max(1,Math.round(e.length/i)),o=new Float32Array(r);for(let n=0;n<r;n+=1){let l=n*i,s=Math.floor(l),p=Math.min(s+1,e.length-1),d=l-s;o[n]=e[s]*(1-d)+e[p]*d}return o}function xS(e,t=il){let o=e.length*2,n=new ArrayBuffer(44+o),l=new DataView(n),s=(d,c)=>{for(let u=0;u<c.length;u+=1)l.setUint8(d+u,c.charCodeAt(u))};s(0,"RIFF"),l.setUint32(4,36+o,!0),s(8,"WAVE"),s(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,t,!0),l.setUint32(28,t*1*2,!0),l.setUint16(32,1*2,!0),l.setUint16(34,16,!0),s(36,"data"),l.setUint32(40,o,!0);let p=44;for(let d=0;d<e.length;d+=1){let c=Math.max(-1,Math.min(1,e[d])),u=c<0?Math.round(c*32768):Math.round(c*32767);l.setInt16(p,u,!0),p+=2}return new Uint8Array(n)}function bS(e){let a=[];for(let i=0;i<e.length;i+=32768){let r=e.subarray(i,Math.min(i+32768,e.length)),o="";for(let n=0;n<r.length;n+=1)o+=String.fromCharCode(r[n]);a.push(o)}return btoa(a.join(""))}function vS(e){let t=0;for(let r of e)t+=r.length;let a=new Float32Array(t),i=0;for(let r of e)a.set(r,i),i+=r.length;return a}async function yS(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),a=window.AudioContext||window.webkitAudioContext;if(!a){for(let d of t.getTracks())d.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let i=new a;if(i.state==="suspended")try{await i.resume()}catch{}let r=i.createMediaStreamSource(t),o=i.createScriptProcessor(4096,1,1),n=i.createGain();n.gain.value=0;let l=[],s=!0;o.onaudioprocess=d=>{if(!s)return;let c=d.inputBuffer.getChannelData(0),u=new Float32Array(c.length);if(u.set(c),l.push(u),e){let f=0;for(let b=0;b<c.length;b+=1)f+=c[b]*c[b];let v=Math.sqrt(f/Math.max(1,c.length));e(Math.min(1,v*5))}},r.connect(o),o.connect(n),n.connect(i.destination);let p=()=>{s=!1;try{o.disconnect()}catch{}try{r.disconnect()}catch{}try{n.disconnect()}catch{}for(let d of t.getTracks())try{d.stop()}catch{}try{i.close()}catch{}};return{cancel:()=>{p()},stop:async()=>{let d=i.sampleRate||48e3;p();let c=vS(l),u=gS(c,d,il),f=u.length/il;if(f<mS)throw new Error("RECORDING_TOO_SHORT");let v=xS(u,il);return{audioBase64:bS(v),durationSeconds:f,byteLength:v.byteLength}}}}var gv=320,wS=2800,kS=[.55,.95,.72,1,.6];function xv(e){return e||(typeof globalThis>"u"?void 0:globalThis.DSHApp?.stt)}function pd(e){if(!e||typeof e!="object")return"";let t=e,a=t.value&&typeof t.value=="object"?t.value:null,i=t.text??t.transcript??a?.text??a?.transcript??"";return typeof i=="string"?i.trim():""}function bv({onTranscript:e,transcribeAudio:t,sttHelper:a,available:i,disabled:r=!1,compact:o=!1,iconOnly:n=!1,mode:l="hybrid",locale:s="zh",className:p}){let[d,c]=(0,Ne.useState)("idle"),[u,f]=(0,Ne.useState)("hold"),[v,b]=(0,Ne.useState)(0),[w,h]=(0,Ne.useState)(0),[g,m]=(0,Ne.useState)(null),x=(0,Ne.useRef)(null),k=(0,Ne.useRef)("idle"),L=(0,Ne.useRef)("hold"),C=(0,Ne.useRef)(0),A=(0,Ne.useRef)(0),q=(0,Ne.useRef)("none"),U=(0,Ne.useRef)(null),K=(0,Ne.useRef)(null),W=(0,Ne.useRef)(null);k.current=d,L.current=u;let de=xv(a),P=!!(de?.recordStart&&de?.recordStop),Z=!!de?.startRecording,J=typeof navigator<"u"&&!!navigator.mediaDevices?.getUserMedia&&!!(t||de?.transcribe),ee=i!==void 0?i:P||Z||J,te=(0,Ne.useCallback)(()=>{U.current!==null&&(window.clearInterval(U.current),U.current=null),K.current!==null&&(window.clearInterval(K.current),K.current=null)},[]),E=(0,Ne.useCallback)(()=>{W.current!==null&&(window.clearTimeout(W.current),W.current=null)},[]),G=(0,Ne.useCallback)((T,S)=>{E(),m({short:T,detail:S||T}),c("error"),W.current=window.setTimeout(()=>{m(null),c(H=>H==="error"?"idle":H)},wS)},[E]);(0,Ne.useEffect)(()=>()=>{te(),E(),x.current?.cancel().catch(()=>{}),x.current=null},[te,E]);let z=(0,Ne.useCallback)(async()=>{let T=xv(a);if(T?.recordStart&&T?.recordStop){let H=await T.recordStart();if(H&&H.ok===!1)throw new Error("HELPER_MIC_START_FAILED");return T.recordLevel&&(K.current=window.setInterval(()=>{T.recordLevel?.().then(Y=>{Y&&typeof Y.level=="number"&&b(Math.max(0,Math.min(1,Y.level)))}).catch(()=>{})},100)),{stop:async()=>{let Y=await T.recordStop({transcribe:!t}),oe=pd(Y);if(oe)return oe;if(Y?.wavBase64&&t)return(await t(Y.wavBase64)).trim();if(Y?.wavBase64&&T.transcribe)return pd(await T.transcribe({wavBase64:Y.wavBase64}));if(Y?.durationMs!==void 0&&Y.durationMs<250)throw new Error("RECORDING_TOO_SHORT");return""},cancel:async()=>{await T.recordCancel?.().catch(()=>{})}}}if(T?.startRecording&&!t){let H=await T.startRecording({onLevel:Y=>b(Math.max(0,Math.min(1,Y)))});return{stop:async()=>pd(await H.stop()),cancel:async()=>{await H.cancel().catch(()=>{})}}}let S=await yS(H=>{b(H)});return{stop:async()=>{let H=await S.stop();if(t)return(await t(H.audioBase64)).trim();if(T?.transcribe)return pd(await T.transcribe({wavBase64:H.audioBase64}));throw new Error("SPEECH_UNAVAILABLE")},cancel:async()=>{S.cancel()}}},[a,t]),I=(0,Ne.useCallback)(async()=>{te();let T=x.current;if(x.current=null,!T){c("idle"),h(0),b(0);return}c("transcribing"),b(0);try{let S=(await T.stop()).trim();S?(m(null),c("idle"),e(S)):G(s==="en"?"No speech detected":"\u672A\u8BC6\u522B\u5230\u8BED\u97F3")}catch(S){let H=S instanceof Error?S.message:String(S);H==="RECORDING_TOO_SHORT"?G(s==="en"?"Too short":"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED"):H==="SPEECH_UNAVAILABLE"?G(s==="en"?"Voice unavailable":"\u8BED\u97F3\u4E0D\u53EF\u7528"):G(s==="en"?"Transcription failed":"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",H)}finally{h(0)}},[te,s,e,G]),D=(0,Ne.useCallback)(()=>{te(),E(),k.current==="starting"&&(q.current="cancel");let T=x.current;x.current=null,T&&T.cancel().catch(()=>{}),m(null),c("idle"),b(0),h(0)},[E,te]),V=(0,Ne.useCallback)(async T=>{if(!(r||!ee)&&!(k.current!=="idle"&&k.current!=="error")){E(),m(null),b(0),h(0),f(T),L.current=T,q.current="none",C.current=Date.now(),c("starting");try{let S=await z(),H=q.current;if(q.current="none",H==="cancel"){te(),await S.cancel().catch(()=>{}),c("idle");return}if(x.current=S,A.current=Date.now(),H==="finish"){await I();return}H==="lock"&&(f("locked"),L.current="locked"),c("recording"),U.current=window.setInterval(()=>{h((Date.now()-A.current)/1e3)},100)}catch(S){te(),q.current="none";let H=S instanceof Error?S.message:String(S);/Permission|NotAllowed|denied/i.test(H)?G(s==="en"?"Mic denied":"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",H):G(s==="en"?"Mic unavailable":"\u9EA6\u514B\u98CE\u4E0D\u53EF\u7528",H)}}},[ee,E,te,r,I,s,G,z]);(0,Ne.useEffect)(()=>{if(d!=="recording"||u!=="locked")return;let T=S=>{S.key==="Escape"&&(S.preventDefault(),D())};return window.addEventListener("keydown",T),()=>window.removeEventListener("keydown",T)},[d,u,D]);let $=(0,Ne.useCallback)(T=>{if(!(T.button!==0&&T.pointerType==="mouse")&&(T.preventDefault(),!(r||!ee||k.current==="transcribing"))){if(k.current==="recording"&&L.current==="locked"){I();return}if(k.current==="starting"&&L.current==="locked"){D();return}if(l==="toggle"){V("locked");return}try{T.currentTarget.setPointerCapture(T.pointerId)}catch{}V("hold")}},[V,D,ee,r,I,l]),R=(0,Ne.useCallback)(T=>{try{T.currentTarget.hasPointerCapture(T.pointerId)&&T.currentTarget.releasePointerCapture(T.pointerId)}catch{}if(l==="toggle"||L.current==="locked")return;let S=Date.now()-C.current;if(k.current==="starting"){l==="hybrid"&&S<gv?(q.current="lock",f("locked"),L.current="locked"):q.current="cancel";return}k.current==="recording"&&(l==="hybrid"&&S<gv?(f("locked"),L.current="locked"):I())},[I,l]),O=(0,Ne.useCallback)(T=>{if(T.key==="Escape"&&(k.current==="recording"||k.current==="starting")){T.preventDefault(),D();return}(T.key===" "||T.key==="Enter")&&!T.repeat&&(T.preventDefault(),k.current==="recording"?I():(k.current==="idle"||k.current==="error")&&V(l==="hold"?"hold":"locked"))},[V,D,I,l]),Q=(0,Ne.useCallback)(T=>{l==="hold"&&(T.key===" "||T.key==="Enter")&&(T.preventDefault(),k.current==="recording"&&I())},[I,l]),ne=d==="recording"&&u==="locked",ue=d==="recording"&&u==="hold",ke=ee?d==="recording"?ne?"recording-locked":"recording":d:"unavailable",De=s==="en"?l==="hold"?"Hold to speak":l==="toggle"?"Voice":"Tap or hold":l==="hold"?"\u6309\u4F4F\u8BF4\u8BDD":l==="toggle"?"\u70B9\u51FB\u8BF4\u8BDD":"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",M=ee?d==="error"&&g?g.detail:ne?s==="en"?"Click to finish (Esc cancels)":"\u70B9\u51FB\u5B8C\u6210\uFF08Esc \u53D6\u6D88\uFF09":ue?s==="en"?"Release to transcribe":"\u677E\u5F00\u5B8C\u6210\u8BC6\u522B":s==="en"?"Hold to speak or tap to lock recording":"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3":s==="en"?"Voice input unavailable":"\u8BED\u97F3\u8F93\u5165\u6682\u4E0D\u53EF\u7528",X=["dui-voice-capsule",o?"dui-voice-capsule-compact":"",n&&d==="idle"?"dui-voice-capsule-icon":"",p||""].filter(Boolean).join(" ");return(0,je.jsxs)("span",{className:X,"data-state":ke,title:M,children:[(0,je.jsx)("button",{type:"button",className:"dui-voice-main",disabled:r||!ee||d==="transcribing","aria-label":M,"aria-pressed":d==="recording",onPointerDown:$,onPointerUp:R,onPointerCancel:()=>{L.current!=="locked"&&D()},onKeyDown:O,onKeyUp:Q,children:d==="starting"||d==="transcribing"?(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)(Na,{size:13}),(0,je.jsx)("span",{className:"dui-voice-text",children:d==="starting"?s==="en"?"Starting\u2026":"\u51C6\u5907\u4E2D\u2026":s==="en"?"Transcribing\u2026":"\u8BC6\u522B\u4E2D\u2026"})]}):d==="recording"?(0,je.jsxs)(je.Fragment,{children:[ne?(0,je.jsx)("span",{className:"dui-voice-stop-dot","aria-hidden":"true",children:(0,je.jsx)(of,{size:8})}):(0,je.jsx)("span",{className:"dui-voice-rec-dot","aria-hidden":"true"}),(0,je.jsx)("span",{className:"dui-voice-bars","aria-hidden":"true",children:kS.map((T,S)=>{let H=Math.round(4+Math.min(1,v*T+.14)*10);return(0,je.jsx)("span",{className:"dui-voice-bar",style:{height:`${H}px`}},S)})}),(0,je.jsxs)("span",{className:"dui-voice-timer dui-num",children:[w.toFixed(1),"s"]}),(0,je.jsx)("span",{className:"dui-voice-hint",children:ne?s==="en"?"Done":"\u70B9\u51FB\u5B8C\u6210":s==="en"?"Release":"\u677E\u5F00\u5B8C\u6210"})]}):d==="error"&&g?(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)(_k,{size:13}),(0,je.jsx)("span",{className:"dui-voice-text",role:"alert",children:g.short})]}):(0,je.jsxs)(je.Fragment,{children:[(0,je.jsx)(Hk,{size:14}),!n&&(0,je.jsx)("span",{className:"dui-voice-text",children:ee?De:s==="en"?"No mic":"\u8BED\u97F3\u4E0D\u53EF\u7528"})]})}),ne&&(0,je.jsx)("button",{type:"button",className:"dui-voice-cancel","aria-label":s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",title:s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",onClick:T=>{T.stopPropagation(),D()},children:(0,je.jsx)(kd,{size:11})})]})}function SS(e){let{isRunning:t,hasText:a,supportSteerQueue:i,hasOnStop:r,disabled:o,submitting:n}=e,l=!o&&!n&&a;return t&&!a&&r?{primaryAction:"stop",enterMode:i?"steer":"send",canSend:!1,showQueueButton:!1,showSecondaryStop:!1}:t&&a&&i?{primaryAction:"steer",enterMode:"steer",canSend:l,showQueueButton:!0,showSecondaryStop:r}:{primaryAction:"send",enterMode:t&&i?"steer":"send",canSend:l,showQueueButton:!1,showSecondaryStop:!!(t&&a&&r)}}var LS=20;function CS(e,t){if(typeof t=="number"&&Number.isFinite(t)&&t>=1){let a=e==="compact-rect"?6:16;return Math.max(26,Math.round(t*LS+a))}return e==="compact-rect"?22:e==="hero"?54:36}function IS({value:e,defaultValue:t="",onChange:a,placeholder:i,autoFocus:r=!1,disabled:o=!1,submitting:n=!1,stopping:l=!1,maxInputHeight:s,minRows:p,variant:d="default",isRunning:c=!1,queuedCount:u=0,onSend:f,onStop:v,supportSteerQueue:b=!0,contextChips:w,onRemoveContextChip:h,onAddContextChip:g,triggers:m,triggerPlacement:x="above",showAddButton:k,addButtonLabel:L,onAddClick:C,leading:A,leftSlot:q,trailingExtra:U,footerLeft:K,footerRight:W,showVoice:de=!0,voiceProps:P,showModelSelector:Z=!1,model:J,modelCatalog:ee,loadModelCatalog:te,onModelChange:E,modelDisabled:G=!1,error:z=null,locale:I="zh",className:D,formClassName:V,inputRef:$}){let[R,O]=(0,jt.useState)(t),Q=e!==void 0,ne=Q?e:R,ue=(0,jt.useRef)(null),ke=(0,jt.useRef)(null),De=(0,jt.useCallback)(ie=>{ue.current=ie,typeof $=="function"?$(ie):$&&"current"in $&&($.current=ie)},[$]),M=d==="compact-rect",X=d==="hero",T=CS(d,p),S=s??(M?128:X?200:160),H=p??(X?2:1),Y=(0,jt.useCallback)(ie=>{Q||O(ie),a?.(ie)},[Q,a]),oe=iS({value:ne,onChange:Y,textareaRef:ue,anchorRef:ke,portal:!(M&&x==="below"),triggers:m,disabled:o,placement:x,locale:I,onAddChip:g});(0,jt.useEffect)(()=>{r&&ue.current?.focus()},[r]),(0,jt.useEffect)(()=>{let ie=ue.current;if(!ie)return;if(ne.length===0){ie.style.height=`${T}px`,ie.style.overflowY="hidden";return}ie.style.height="auto";let Ot=ie.scrollHeight,qr=Math.min(S,Math.max(T,Ot));ie.style.height=`${qr}px`,ie.style.overflowY=Ot>S?"auto":"hidden"},[ne,S,T]);let nt=ne.trim().length>0,it=(0,jt.useMemo)(()=>SS({isRunning:c,hasText:nt,supportSteerQueue:b,hasOnStop:!!v,disabled:o,submitting:n}),[c,nt,b,v,o,n]),Ht=(0,jt.useCallback)(ie=>{if(!it.canSend)return;let Ot=ne.trim();Ot&&(Q||O(""),f(Ot,ie))},[it.canSend,Q,f,ne]),Si=ie=>{ie?.preventDefault(),it.canSend&&Ht(it.enterMode)},Or=(0,jt.useCallback)(ie=>{let Ot=ie.trim();if(!Ot)return;let qr=ne.trim();Y(qr?`${qr} ${Ot}`:Ot),ue.current?.focus()},[Y,ne]),Te=k??!!C,Ue=L||(I==="en"?"Add context or attachment":"\u6DFB\u52A0\u5185\u5BB9"),It=i||(c&&b?I==="en"?"Type to steer (Enter) or queue (\u2318Enter)\u2026":"\u8F93\u5165\u5185\u5BB9\u63D2\u8BDD\uFF08Enter\uFF09\u6216\u6392\u961F\uFF08\u2318Enter\uFF09\u2026":I==="en"?"Ask anything\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),ea=x==="below"?"below":"above",ye=()=>!u||u<=0?null:(0,pe.jsx)("span",{className:"dui-composer-queued-pill dui-num",role:"status","aria-live":"polite",children:I==="en"?`${u} queued`:`\u5DF2\u6392\u961F ${u} \u6761`}),ma=()=>Te?(0,pe.jsx)("button",{type:"button",className:"dui-composer-add-btn",disabled:o||!C,"aria-label":Ue,title:Ue,onClick:C,children:(0,pe.jsx)(vd,{size:15})}):null,ta=()=>(0,pe.jsxs)("div",{className:"dui-composer-actions",children:[it.showQueueButton&&(0,pe.jsx)("button",{type:"button",className:"dui-composer-queue-btn","data-action":"queue",disabled:!it.canSend,"aria-label":I==="en"?"Queue message":"\u6392\u961F\u53D1\u9001",title:I==="en"?"Queue message (\u2318Enter)":"\u6392\u961F\u53D1\u9001 (\u2318Enter)",onClick:()=>Ht("queue"),children:I==="en"?"Queue":"\u6392\u961F"}),it.showSecondaryStop&&v&&(0,pe.jsx)("button",{type:"button",className:"dui-composer-stop-secondary","data-action":"stop-secondary",disabled:l,"aria-label":I==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:I==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:v,children:l?(0,pe.jsx)(Na,{size:12}):(0,pe.jsx)(of,{size:10})}),it.primaryAction==="stop"&&v?(0,pe.jsx)("button",{type:"button",className:"dui-composer-send dui-composer-send-stop","data-action":"stop",disabled:l,"aria-label":I==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:I==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:v,children:l?(0,pe.jsx)(Na,{size:13}):(0,pe.jsx)(of,{size:11})}):it.primaryAction==="steer"?(0,pe.jsxs)("button",{type:"submit",className:M?"dui-composer-send dui-composer-send-steer":"dui-composer-send dui-composer-send-steer dui-composer-send-steer-pill","data-action":"steer","data-mode":"steer",disabled:!it.canSend,"aria-busy":n||void 0,"aria-label":I==="en"?"Steer send":"\u63D2\u8BDD\u53D1\u9001",title:I==="en"?"Steer send (Enter)":"\u63D2\u8BDD\u53D1\u9001 (Enter)",children:[!M&&(0,pe.jsx)("span",{className:"dui-composer-steer-label",children:I==="en"?"Steer":"\u63D2\u8BDD"}),n?(0,pe.jsx)(Na,{size:13}):(0,pe.jsx)(dv,{size:M?14:15})]}):(0,pe.jsx)("button",{type:"submit",className:"dui-composer-send","data-action":"send","data-mode":"send",disabled:!it.canSend,"aria-busy":n||void 0,"aria-label":I==="en"?"Send":"\u53D1\u9001",title:I==="en"?"Send (Enter)":"\u53D1\u9001 (Enter)",children:n?(0,pe.jsx)(Na,{size:13}):(0,pe.jsx)(dv,{size:M?14:15})})]}),ri=()=>(0,pe.jsx)("textarea",{ref:De,rows:H,className:M?"dui-composer-textarea dui-dock-textarea":"dui-composer-textarea",value:ne,disabled:o,placeholder:It,onChange:ie=>{let Ot=ie.target.value;Y(Ot),oe.syncCursor(Ot,ie.target.selectionStart??Ot.length)},onClick:ie=>{oe.syncCursor(ie.currentTarget.value,ie.currentTarget.selectionStart??ie.currentTarget.value.length)},onKeyUp:ie=>{(ie.key==="ArrowLeft"||ie.key==="ArrowRight"||ie.key==="Home"||ie.key==="End")&&oe.syncCursor(ie.currentTarget.value,ie.currentTarget.selectionStart??ie.currentTarget.value.length)},onCompositionStart:oe.handleCompositionStart,onCompositionEnd:oe.handleCompositionEnd,onKeyDown:ie=>{if(!oe.handleKeyDown(ie)&&!ie.nativeEvent.isComposing){if(ie.key==="Enter"&&(ie.metaKey||ie.ctrlKey)&&c&&b){ie.preventDefault(),it.canSend&&Ht("queue");return}ie.key==="Enter"&&!ie.shiftKey&&!ie.metaKey&&!ie.ctrlKey&&!ie.altKey&&(ie.preventDefault(),it.canSend&&Ht(it.enterMode))}}}),Ur=()=>!w||w.length===0?null:(0,pe.jsx)("div",{className:M?"dui-context-bar dui-context-bar-compact":"dui-context-bar",role:"list","aria-label":I==="en"?"Attached context":"\u4E0A\u4E0B\u6587\u5F15\u7528",children:w.map(ie=>(0,pe.jsxs)("span",{className:"dui-context-chip","data-kind":ie.kind||"text",role:"listitem",title:ie.preview||ie.label,children:[ie.imageUrl?(0,pe.jsx)("img",{className:"dui-context-chip-thumb",src:ie.imageUrl,alt:""}):ie.kind==="image"||ie.kind==="region"?(0,pe.jsx)(al,{size:12,className:"dui-context-chip-icon"}):(0,pe.jsx)(Ld,{size:12,className:"dui-context-chip-icon"}),(0,pe.jsx)("span",{className:"dui-context-chip-label",children:ie.label}),ie.meta&&(0,pe.jsx)("span",{className:"dui-context-chip-meta dui-num",children:ie.meta}),h&&(0,pe.jsx)("button",{type:"button",className:"dui-context-chip-remove","aria-label":`${I==="en"?"Remove":"\u79FB\u9664"} ${ie.label}`,onClick:()=>h(ie.id),children:(0,pe.jsx)(kd,{size:10})})]},ie.id))}),vl=M?!!(Z||q||K||W):!!W;return(0,pe.jsxs)("div",{className:["dui-root","dui-composer",D||""].filter(Boolean).join(" "),"data-variant":d,"data-running":c?"true":void 0,children:[x==="above"&&(0,pe.jsx)(fv,{...oe.popoverProps}),(0,pe.jsxs)("form",{ref:ke,className:["dui-composer-card",V||""].filter(Boolean).join(" "),"data-composer-card":"",onSubmit:Si,children:[Ur(),M?(0,pe.jsxs)("div",{className:"dui-dock-input-row",children:[A&&(0,pe.jsx)("div",{className:"dui-dock-leading",children:A}),ma(),ri(),(0,pe.jsxs)("div",{className:"dui-dock-trailing",children:[ye(),de&&(0,pe.jsx)(bv,{compact:!0,iconOnly:!0,locale:I,disabled:o,...P,onTranscript:Or}),ta(),U]})]}):(0,pe.jsxs)(pe.Fragment,{children:[(0,pe.jsxs)("div",{className:"dui-composer-scroll",children:[A&&(0,pe.jsx)("div",{className:"dui-composer-leading",children:A}),ri()]}),(0,pe.jsxs)("div",{className:"dui-composer-row",children:[(0,pe.jsxs)("div",{className:"dui-composer-tools",children:[ma(),q,!vl&&K,ye()]}),(0,pe.jsxs)("div",{className:"dui-composer-trailing",children:[Z&&(0,pe.jsx)(mv,{compact:!0,placement:ea,value:J,catalog:ee,loadCatalog:te,onChange:E,disabled:o||G,locale:I}),U,de&&(0,pe.jsx)(bv,{compact:!0,iconOnly:!0,locale:I,disabled:o,...P,onTranscript:Or}),ta()]})]})]}),vl&&(0,pe.jsxs)("div",{className:"dui-dock-footer dui-composer-footer",children:[(0,pe.jsxs)("div",{className:"dui-dock-footer-left",children:[M&&q,K]}),(0,pe.jsxs)("div",{className:"dui-dock-footer-right",children:[M&&Z&&(0,pe.jsx)(mv,{compact:!0,placement:ea,value:J,catalog:ee,loadCatalog:te,onChange:E,disabled:o||G,locale:I}),W]})]}),z&&(0,pe.jsx)("p",{className:"dui-dock-error dui-composer-error",role:"alert",children:z})]}),x==="below"&&(0,pe.jsx)(fv,{...oe.popoverProps})]})}function Pa(e){let t=String(e??"").trim().toLowerCase();return t?t==="read_image"?"readImage":t==="read"||t==="read_file"?"read":t==="grep"||t==="glob"||t.endsWith("_inspect")?"search":t==="write"||t==="write_file"?"write":t==="edit"||t==="edit_file"||t==="apply_patch"?"edit":t==="bash"||t==="pwsh"||t==="exec_command"||t==="write_stdin"||t.startsWith("terminal_")?"commands":t==="run_code"?"code":t==="web_search"?"webSearch":t==="web_fetch"?"webFetch":t==="subagent"||t.startsWith("subagent_")?"subagents":t==="todo_write"||t==="create_goal"||t==="update_goal"||t==="get_goal"?"plan":t==="ask_user_question"||t==="request_user_input"?"questions":"tools":"tools"}function Ft(e,t=64){let a=e.replace(/\s+/g," ").trim();return a?a.length>t?`${a.slice(0,t-1)}\u2026`:a:""}function $p(e){let t=e.trim().replace(/^\/Users\/[^/]+\//,"~/");if(t.length<=56)return t;let a=t.split("/").filter(Boolean);return a.length<=3?Ft(t,56):`\u2026/${a.slice(-3).join("/")}`}function Jp(e){let t=e.trim();try{let a=new URL(t),i=a.pathname&&a.pathname!=="/"?a.pathname:"";return Ft(`${a.host}${i}`,56)}catch{return Ft(t,56)}}function lf(e){if(!e)return null;if(typeof e=="object"&&!Array.isArray(e))return e;if(typeof e=="string"){let t=e.trim();if(t.startsWith("{")&&t.endsWith("}"))try{let a=JSON.parse(t);if(a&&typeof a=="object"&&!Array.isArray(a))return a}catch{return null}}return null}function ha(e,t){for(let a of t){let i=e[a];if(typeof i=="string"&&i.trim())return i.trim()}}function vv(e,t){for(let a of t){let i=e[a];if(typeof i=="string"&&i.trim())return i.replace(/\r\n/g,`
`)}}function AS(e){return e.replace(/\\n/g,`
`).replace(/\\r/g,"\r").replace(/\\t/g,"	").replace(/\\"/g,'"').replace(/\\\\/g,"\\")}function yv(e,t){let a=e.trim();if(a.startsWith("{"))for(let i of t){let o=new RegExp(`"${i}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)(?:"|$)`).exec(a);if(o&&o[1]){let n=AS(o[1]);if(n.trim())return n}}}function md(e){let t=e.trim();return t.startsWith("{")&&(t.endsWith("}")||/"(?:code|description|script|source|command|file_path|path)"\s*:/.test(t))}function ll(e){let t=typeof e.input=="string"?e.input:"",a=typeof e.summary=="string"?e.summary.trim():"",i=lf(t),r=md(a)?lf(a):null,o=(typeof e.code=="string"&&e.code.trim()?e.code.replace(/\r\n/g,`
`):"")||(i?vv(i,["code","script","source"])??"":"")||(r?vv(r,["code","script","source"])??"":"");!o&&t.trim().startsWith("{")&&(o=yv(t,["code","script","source"])??""),!o&&t.trim()&&!md(t)&&(o=t.replace(/\r\n/g,`
`));let n=(i?ha(i,["description","title","label","summary"])??"":"")||(r?ha(r,["description","title","label","summary"])??"":"");if(!n&&a&&!md(a)&&(n=a),!n&&t.trim().startsWith("{")){let l=yv(t,["description","title","label","summary"]);l&&(n=l.trim())}return{description:n.trim(),code:o,rawInput:t}}function rr(e,t){if(t==null)return;let a=Pa(e),i=lf(t);if(i){if(a==="read"||a==="readImage"||a==="write"||a==="edit"){let o=ha(i,["file_path","filePath","path","target_file","filename","file"]);if(o)return $p(o)}if(a==="search"){let o=ha(i,["pattern","query","glob","path","dir","directory"]);if(o)return Ft(o)}if(a==="commands"){let o=ha(i,["command","cmd","script","chars","input"]);if(o)return Ft(o)}if(a==="code"){let o=ha(i,["description","title","label","summary"]);if(o)return Ft(o);let n=ha(i,["code","script","source"]);if(n){let l=n.split(`
`).map(s=>s.trim()).find(s=>s&&!s.startsWith("#")&&!s.startsWith("//")&&!s.startsWith("/*"));if(l)return Ft(l)}}if(a==="webSearch"){let o=ha(i,["query","q","search_term"]);if(o)return Ft(o)}if(a==="webFetch"){let o=ha(i,["url","uri","href"]);if(o)return Jp(o)}if(a==="subagents"){let o=ha(i,["description","task","title","name","prompt"]);if(o)return Ft(o)}if(a==="plan"){let o=ha(i,["title","goal","summary","description"]);if(o)return Ft(o)}if(a==="questions"){let o=ha(i,["question","title","header","prompt"]);if(o)return Ft(o)}let r=ha(i,["file_path","filePath","path","query","pattern","command","cmd","url","description","title","name","summary"]);return r?r.startsWith("http://")||r.startsWith("https://")?Jp(r):r.includes("/")&&!r.includes(" ")?$p(r):Ft(r):void 0}if(typeof t=="string"){let r=t.trim();if(!r)return;if(a==="code"&&md(r)){let o=ll({name:e,input:r});if(o.description)return Ft(o.description);if(o.code){let n=o.code.split(`
`).map(l=>l.trim()).find(l=>l&&!l.startsWith("#")&&!l.startsWith("//")&&!l.startsWith("/*"));if(n)return Ft(n)}return}return(a==="read"||a==="readImage"||a==="write"||a==="edit")&&r.includes("/")&&!r.includes(" ")?$p(r):a==="webFetch"&&(r.startsWith("http://")||r.startsWith("https://"))?Jp(r):Ft(r)}}var MS={read:"\u5DF2\u8BFB\u53D6\u6587\u4EF6",readImage:"\u5DF2\u8BFB\u53D6\u56FE\u7247",write:"\u5DF2\u5199\u5165\u6587\u4EF6",search:"\u5DF2\u641C\u7D22\u4EE3\u7801",edit:"\u4FEE\u6539\u4E86\u6587\u4EF6",commands:"\u6267\u884C\u4E86\u547D\u4EE4",code:"\u8FD0\u884C\u4E86\u4EE3\u7801",webSearch:"\u641C\u7D22\u4E86\u7F51\u9875",webFetch:"\u83B7\u53D6\u4E86\u7F51\u9875",subagents:"\u534F\u8C03\u4E86\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u4E86\u8BA1\u5212",questions:"\u5B8C\u6210\u4E86\u63D0\u95EE",tools:"\u8C03\u7528\u4E86\u5DE5\u5177",context:"\u5DF2\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u5DF2\u5B8C\u6210\u5206\u6790"},DS={read:"Read files",readImage:"Read images",write:"Wrote files",search:"Searched code",edit:"Edited files",commands:"Ran commands",code:"Ran code",webSearch:"Searched the web",webFetch:"Fetched web pages",subagents:"Coordinated subagents",plan:"Updated plan",questions:"Asked questions",tools:"Used tools",context:"Loaded context",thinking:"Finished analyzing"};function tl(e){return e&&e.charAt(0).toLowerCase()+e.slice(1)}function qv(e,t="zh"){let a=t==="en";if(!e||e.length===0)return a?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let i=[];for(let c of e)if(typeof c=="string")c.trim()&&i.push(c);else if(c&&typeof c=="object"){if(Array.isArray(c.subCalls)&&c.subCalls.length>0)for(let u of c.subCalls)u&&typeof u.name=="string"&&u.name.trim()&&i.push(u.name);typeof c.name=="string"&&c.name.trim()&&i.push(c.name)}if(i.length===0)return a?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let r=new Map,o=new Map;i.forEach((c,u)=>{let f=Pa(c);r.set(f,(r.get(f)??0)+1),o.has(f)||o.set(f,u)});let n=[...r.keys()].sort((c,u)=>{let f=(r.get(u)??0)-(r.get(c)??0);return f!==0?f:(o.get(c)??0)-(o.get(u)??0)}),l=n.slice(0,3),s=n.length>3;if(a){let c=l.map(u=>DS[u]);return c.length===1?c[0]:c.length===2?`${c[0]} and ${tl(c[1])}`:s?`${c[0]}, ${tl(c[1])}, ${tl(c[2])}, etc.`:`${c[0]}, ${tl(c[1])}, and ${tl(c[2])}`}let p=l.map(c=>MS[c]);if(p.length===1)return p[0];if(p.length===2)return p[0].startsWith("\u5DF2")&&p[1].startsWith("\u5DF2")?`${p[0]}\u548C${p[1].slice(1)}`:`${p[0]}\u3001${p[1]}`;let d=p.join("\u3001");return s?`${d}\u7B49`:d}var TS={read:"\u51C6\u5907\u8BFB\u53D6\u6587\u4EF6",readImage:"\u51C6\u5907\u8BFB\u53D6\u56FE\u7247",search:"\u51C6\u5907\u641C\u7D22\u4EE3\u7801",write:"\u51C6\u5907\u5199\u5165\u6587\u4EF6",edit:"\u51C6\u5907\u4FEE\u6539\u6587\u4EF6",commands:"\u51C6\u5907\u6267\u884C\u547D\u4EE4",code:"\u51C6\u5907\u8FD0\u884C\u4EE3\u7801",webSearch:"\u51C6\u5907\u8054\u7F51\u641C\u7D22",webFetch:"\u51C6\u5907\u83B7\u53D6\u7F51\u9875",subagents:"\u51C6\u5907\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u51C6\u5907\u66F4\u65B0\u8BA1\u5212",questions:"\u51C6\u5907\u63D0\u95EE",tools:"\u51C6\u5907\u8C03\u7528\u5DE5\u5177",context:"\u51C6\u5907\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u51C6\u5907\u601D\u8003"},ES={read:"Preparing to read files",readImage:"Preparing to read images",search:"Preparing to search code",write:"Preparing to write files",edit:"Preparing to edit files",commands:"Preparing to run command",code:"Preparing to run code",webSearch:"Preparing web search",webFetch:"Preparing to fetch page",subagents:"Preparing subagents",plan:"Preparing plan",questions:"Preparing question",tools:"Preparing tool call",context:"Preparing context",thinking:"Preparing to think"},BS={read:"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6",readImage:"\u6B63\u5728\u8BFB\u53D6\u56FE\u7247",search:"\u6B63\u5728\u641C\u7D22\u4EE3\u7801",write:"\u6B63\u5728\u5199\u5165\u6587\u4EF6",edit:"\u6B63\u5728\u4FEE\u6539\u6587\u4EF6",commands:"\u6B63\u5728\u6267\u884C\u547D\u4EE4",code:"\u6B63\u5728\u8FD0\u884C\u4EE3\u7801",webSearch:"\u6B63\u5728\u8054\u7F51\u641C\u7D22",webFetch:"\u6B63\u5728\u83B7\u53D6\u7F51\u9875",subagents:"\u6B63\u5728\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u6B63\u5728\u66F4\u65B0\u8BA1\u5212",questions:"\u6B63\u5728\u7B49\u5F85\u56DE\u7B54",tools:"\u6B63\u5728\u8C03\u7528\u5DE5\u5177",context:"\u6B63\u5728\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u601D\u8003\u4E2D"},RS={read:"Reading files",readImage:"Reading image",search:"Searching code",write:"Writing files",edit:"Editing files",commands:"Running command",code:"Running code",webSearch:"Searching web",webFetch:"Fetching page",subagents:"Coordinating subagents",plan:"Updating plan",questions:"Waiting for answer",tools:"Running tool",context:"Loading context",thinking:"Thinking"};function ir(e,t,a=!1,i,r="zh"){let o=r==="en",n=t?Ft(t,64):"";if(a){let s=o?ES[e]:TS[e];return n?`${s} \xB7 ${n}`:s}if(e==="thinking"){if(i&&i.length>0){let s=qv(i,r);return o?`${s}, thinking next step`:`${s}\uFF0C\u601D\u8003\u4E0B\u4E00\u6B65`}return o?"Thinking":"\u601D\u8003\u4E2D"}let l=o?RS[e]:BS[e];return n?`${l} \xB7 ${n}`:l}var NS={read:"\u8BFB\u53D6\u6587\u4EF6",readImage:"\u8BFB\u53D6\u56FE\u7247",search:"\u641C\u7D22\u4EE3\u7801",write:"\u5199\u5165\u6587\u4EF6",edit:"\u4FEE\u6539\u6587\u4EF6",commands:"\u6267\u884C\u547D\u4EE4",code:"\u8FD0\u884C\u4EE3\u7801",webSearch:"\u8054\u7F51\u641C\u7D22",webFetch:"\u83B7\u53D6\u7F51\u9875",subagents:"\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u8BA1\u5212",questions:"\u53D1\u8D77\u63D0\u95EE",tools:"\u8C03\u7528\u5DE5\u5177",context:"\u4E0A\u4E0B\u6587\u6CE8\u5165",thinking:"\u601D\u8003"},PS={read:"Read file",readImage:"Read image",search:"Search code",write:"Write file",edit:"Edit file",commands:"Run command",code:"Run code",webSearch:"Web search",webFetch:"Fetch page",subagents:"Subagent",plan:"Update plan",questions:"Ask user",tools:"Tool call",context:"Context injection",thinking:"Thinking"};function sf(e,t="zh"){let a=Pa(e);return a==="tools"&&e.trim()?e.trim():t==="en"?PS[a]:NS[a]}function zS(e,t="zh"){if(e==null||!Number.isFinite(e)||e<0)return"";let a=t==="en";if(e<1e3)return a?"<1s":"\u4E0D\u5230 1 \u79D2";let i=Math.max(1,Math.round(e/1e3));if(i<60)return a?`${i}s`:`${i} \u79D2`;let r=Math.floor(i/60),o=i%60;return a?o>0?`${r}m ${o}s`:`${r}m`:o>0?`${r} \u5206 ${o} \u79D2`:`${r} \u5206`}function FS(e){let t=e.locale??"zh",a=t==="en";if(e.error)return a?"Failed":"\u5904\u7406\u5931\u8D25";let i=zS(e.durationMs,t);return i?a?`Completed in ${i}`:i.startsWith("\u4E0D\u5230")?`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6${i}`:`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6 ${i}`:a?"Completed":"\u5DF2\u5B8C\u6210"}function HS(e){return e.trim().replace(/^\/Users\/[^/]+\//,"~/")}function OS(e){let t=[],a=new Set,i=/(?:~\/|\/[^\s"'`<>()[\],;:]+\/)?(?:AGENTS|CLAUDE)\.md\b/gi,r;for(;(r=i.exec(e))!==null;){let o=HS(r[0]);a.has(o)||(a.add(o),t.push(o))}return t}function ef(e,t,a){let i=e.trim();if(!i)return null;let r=(a??"").toLowerCase();if(r==="runtime-context")return{id:`ctx-${t}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:i};if(r==="skill-catalog"||r==="available_skills"||r==="skills")return{id:`ctx-${t}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:i};if(r==="time-context")return{id:`ctx-${t}-time-context`,label:"time-context",tags:["time-context"],content:i};let o=OS(i);if(o.length>0)return{id:`ctx-${t}-agents`,label:o.join(", "),tags:o,content:i};let n=i.toLowerCase();if(n.includes("runtime-context")||n.includes("runtime context")||n.includes("working directory")&&(n.includes("platform")||n.includes("shell")||n.includes("os"))||n.includes("operating system")&&n.includes("workspace"))return{id:`ctx-${t}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:i};if(n.includes("skill-catalog")||n.includes("available skills")||n.includes("skill.md"))return{id:`ctx-${t}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:i};if(n.includes("time-context")||/\b(?:current\s+(?:date|time)|today'?s\s+date|local\s+time)\b/i.test(i))return{id:`ctx-${t}-time-context`,label:"time-context",tags:["time-context"],content:i};let l=a?a.trim():"system-reminder";return{id:`ctx-${t}-${l.replace(/[^a-z0-9_-]/gi,"").toLowerCase()||"context"}`,label:l,content:i}}function gd(e){let t=String(e??"");if(!t)return[];let a=[],i=0,r=/<(runtime-context|skill-catalog|time-context|available_skills)\b[^>]*>([\s\S]*?)<\/\1>/gi,o=/<(system-reminder|skill_content)\b([^>]*)>([\s\S]*?)(?:<\/\1>|$)/gi,n;for(;(n=o.exec(t))!==null;){let l=n[1].toLowerCase(),s=n[2]??"",p=(n[3]??"").trim();if(!p)continue;if(l==="skill_content"){let v=/\bname\s*=\s*["']([^"']+)["']/i.exec(s)?.[1]?.trim()||"skill-content";a.push({id:`ctx-${i++}-skill`,label:v,tags:[v],content:p});continue}let d=!1;r.lastIndex=0;let c,u=[];for(;(c=r.exec(p))!==null;){d=!0,u.push([c.index,c.index+c[0].length]);let f=ef(c[2],i++,c[1]);f&&a.push(f)}if(d){let f="",v=0;for(let[w,h]of u)f+=p.slice(v,w),v=h;f+=p.slice(v);let b=ef(f,i++);b&&a.push(b)}else{let f=ef(p,i++);f&&a.push(f)}}return a}function US(e,t,a=500){let[i,r]=(0,ai.useState)(e),o=(0,ai.useRef)(Date.now()),n=(0,ai.useRef)(e),l=(0,ai.useRef)(null);return n.current=e,(0,ai.useEffect)(()=>{let s=()=>{l.current!==null&&(clearTimeout(l.current),l.current=null)};if(!t||a<=0){s(),i!==e&&(o.current=Date.now(),r(e));return}if(e===i){s();return}if(!i){s(),o.current=Date.now(),r(e);return}let p=Date.now()-o.current;if(p>=a){s(),o.current=Date.now(),r(e);return}s();let d=Math.max(16,a-p);return l.current=setTimeout(()=>{l.current=null,o.current=Date.now(),r(n.current)},d),s},[e,t,a,i]),t?i:e}function ol({active:e=!1,children:t,className:a,as:i="span"}){return ai.default.createElement(i,{className:a?`dui-shimmer ${a}`:"dui-shimmer","data-active":e?"true":"false"},t)}var qS=/^(?:(dsh-ui)|visual(?:-(svg|html|diagram|chart|dsh-ui))?)(?:\s+(.*))?$/i,tf=/^(?:https?:\/\/|mailto:|#|\/(?!\/))/i,Id=/^(?:https?:\/\/|blob:|data:image\/(?:png|jpeg|jpg|gif|webp|avif|bmp|svg\+xml|x-icon|vnd\.microsoft\.icon)[;,])/i,Gv=/^(?:javascript|vbscript|data|mailto|tel):/i,_S=/^\[((?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*)\]$/i;function nl(e){let t=String(e??"").trim();return t?Id.test(t)?!1:Gv.test(t):!0}function GS(){let e=globalThis,t=e.__DSH_APP_EMBED__;if(t&&typeof t=="object"){let a=typeof t.httpUrl=="string"?t.httpUrl.replace(/\/+$/,""):"",i=typeof t.appId=="string"?t.appId:"",r=typeof t.token=="string"&&t.token?t.token:typeof t.appToken=="string"?t.appToken:"";if(a&&i&&r)return{httpUrl:a,appId:i,token:r}}if(e.location&&typeof e.location.href=="string")try{let a=new URL(e.location.href),i=/^\/v1\/apps\/([^/]+)\/t\/([^/]+)\/ui(?:\/|$)/.exec(a.pathname);if(i)return{httpUrl:a.origin.replace(/\/+$/,""),appId:decodeURIComponent(i[1]),token:decodeURIComponent(i[2])};let r=/^\/v1\/apps\/([^/]+)\/ui(?:\/|$)/.exec(a.pathname),o=a.searchParams.get("token")||"";if(r&&o)return{httpUrl:a.origin.replace(/\/+$/,""),appId:decodeURIComponent(r[1]),token:o}}catch{}return null}function Vv(e){let t=String(e??"").trim();if(!t)return null;if(Id.test(t))return t;if(Gv.test(t))return null;let a=globalThis.DSHApp;if(typeof a?.system?.getFileUrlSync=="function")try{let r=a.system.getFileUrlSync(t);if(typeof r=="string"&&r.trim())return r.trim()}catch{}let i=GS();if(i){if(/^\/v1\//i.test(t))try{let o=new URL(`${i.httpUrl}${t}`);return o.searchParams.has("appId")||o.searchParams.set("appId",i.appId),o.searchParams.has("token")||o.searchParams.set("token",i.token),o.toString()}catch{return null}let r=new URLSearchParams({path:t,appId:i.appId,token:i.token});return`${i.httpUrl}/v1/system/file?${r.toString()}`}return/^\/v1\//i.test(t)?t:null}function wv(e){let t=String(e??"").trim();if(!t)return null;if(t.startsWith("<")){let i=t.indexOf(">");if(i<=1)return null;let r=t.slice(1,i).trim();if(!r)return null;let o=t.slice(i+1).trim();if(!o)return{src:r};let n=/^(?:"([^"]*)"|'([^']*)'|\(([^)]*)\))$/.exec(o),l=(n?.[1]??n?.[2]??n?.[3]??"").trim();return l?{src:r,title:l}:{src:r}}let a=/\s+(?:"([^"]*)"|'([^']*)')\s*$/.exec(t);if(a){let i=t.slice(0,a.index).trim();if(!i)return null;let r=(a[1]??a[2]??"").trim();return r?{src:i,title:r}:{src:i}}return{src:t}}function VS(e){return e.replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'").replace(/&lt;/gi,"<").replace(/&gt;/gi,">").replace(/&amp;/gi,"&")}function jS(e){let t=String(e??"").trim();if(!/^<img\s+/i.test(t)||!t.endsWith(">"))return null;let a={},i=/([a-zA-Z_:][a-zA-Z0-9_.:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g,r;for(;(r=i.exec(t))!==null;){let c=r[1].toLowerCase();if(c.startsWith("on"))continue;let u=VS(r[2]??r[3]??r[4]??"").trim();a[c]=u}let o=a.src?.trim();if(!o||nl(o))return null;let n=a.alt??"",l=a.title||void 0,s=c=>{if(!c)return;let u=Number.parseInt(c,10);return Number.isFinite(u)&&u>0&&u<=4096?u:void 0},p=s(a.width),d=s(a.height);return{alt:n,src:o,...l?{title:l}:{},...p?{width:p}:{},...d?{height:d}:{}}}function kv(e){let t=e.trim();if(!t||!t.startsWith("![")&&!t.startsWith("[![")&&!/^<img\s/i.test(t))return null;let a=jv(t);if(a.length===1&&a[0].type==="image"){let i=a[0];return{alt:i.alt,src:i.src,...i.title?{title:i.title}:{},...i.href?{href:i.href}:{},...i.width?{width:i.width}:{},...i.height?{height:i.height}:{}}}return null}function WS(e){if(!e)return{};let t={},a=/title\s*=\s*(?:"([^"]+)"|'([^']+)'|(\S+))/i.exec(e);a&&(t.title=(a[1]??a[2]??a[3]??"").trim());let i=/caption\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(e);i&&(t.caption=(i[1]??i[2]??"").trim());let r=/height\s*=\s*(\d{2,4})/i.exec(e);return r&&(t.height=Number(r[1])),t}function XS(e,t,a,i){let r=WS(t),o=a.trim(),n=e?e.toLowerCase():void 0;if(!n&&o.startsWith("{")&&o.endsWith("}"))try{let d=JSON.parse(o),c=d.kind;if((c==="svg"||c==="html"||c==="diagram"||c==="chart"||c==="dsh-ui")&&typeof d.content=="string")return{kind:c,title:typeof d.title=="string"?d.title:r.title,caption:typeof d.caption=="string"?d.caption:r.caption,content:d.content,aspectRatio:typeof d.aspectRatio=="string"?d.aspectRatio:void 0,height:typeof d.height=="number"?d.height:r.height,rawLanguage:"visual",closed:i}}catch{}let l=r.title,s=r.caption;if(!l){let d=/^<!--\s*title:\s*(.+?)\s*-->/i.exec(o);d&&(l=d[1].trim())}if(!s){let d=/<!--\s*caption:\s*(.+?)\s*-->/i.exec(o);d&&(s=d[1].trim())}return{kind:n??(/<svg[\s>]/i.test(o)?"svg":"html"),...l?{title:l}:{},...s?{caption:s}:{},content:o,...r.height?{height:r.height}:{},rawLanguage:n==="dsh-ui"?"dsh-ui":e?`visual-${e.toLowerCase()}`:"visual",closed:i}}function df(e){let t=e.trim();return t.startsWith("|")&&(t=t.slice(1)),t.endsWith("|")&&(t=t.slice(0,-1)),t.split("|").map(a=>a.trim())}function KS(e){let t=e.trim();if(!t.includes("-"))return!1;let a=df(t);return a.length>0&&a.every(i=>/^:?-{2,}:?$/.test(i))}function QS(e){let t=e,a="";for(;t.length>0;){let i=t[t.length-1];if(/[.,;:!?'"，。；：！？、]/.test(i)){a=i+a,t=t.slice(0,-1);continue}if(i===")"){let r=(t.match(/\(/g)||[]).length;if((t.match(/\)/g)||[]).length>r){a=i+a,t=t.slice(0,-1);continue}}if(i==="]"){let r=(t.match(/\[/g)||[]).length;if((t.match(/\]/g)||[]).length>r){a=i+a,t=t.slice(0,-1);continue}}break}return{url:t,trailing:a}}function ZS(e){let t=String(e??"").replace(/\r\n/g,`
`).split(`
`),a=[],i=0;for(;i<t.length;){let r=t[i]??"",o=r.trim();if(!o){i+=1;continue}let n=/^(`{3,}|~{3,})\s*(.*)$/.exec(o);if(n){let d=n[1],c=d[0],u=d.length,f=(n[2]??"").trim(),v=[],b=!1;for(i+=1;i<t.length;){let h=(t[i]??"").trim();if(h.startsWith(c.repeat(u))&&h.replace(new RegExp(`\\${c}`,"g"),"").trim()===""){b=!0,i+=1;break}v.push(t[i]??""),i+=1}let w=qS.exec(f);if(w){let h=w[1]||w[2],g=w[3];a.push({type:"visual",payload:XS(h,g,v.join(`
`),b)})}else a.push({type:"code",lang:f.split(/\s+/)[0]||"",code:v.join(`
`),closed:b});continue}if(o.startsWith("$$")){let d=/^\$\$(.+)\$\$$/.exec(o);if(d){a.push({type:"math",latex:d[1].trim()}),i+=1;continue}let c=[],u=o.slice(2).trim();for(u&&c.push(u),i+=1;i<t.length;){let f=(t[i]??"").trim();if(f.endsWith("$$")){let v=f.slice(0,-2).trim();v&&c.push(v),i+=1;break}c.push(t[i]??""),i+=1}a.push({type:"math",latex:c.join(`
`).trim()});continue}if(o.startsWith("\\[")){let d=/^\\\[(.+)\\\]$/.exec(o);if(d){a.push({type:"math",latex:d[1].trim()}),i+=1;continue}let c=[],u=o.slice(2).trim();for(u&&c.push(u),i+=1;i<t.length;){let f=(t[i]??"").trim();if(f.endsWith("\\]")){let v=f.slice(0,-2).trim();v&&c.push(v),i+=1;break}c.push(t[i]??""),i+=1}a.push({type:"math",latex:c.join(`
`).trim()});continue}if(/^(?:---+|\*\*\*+|___+)$/.test(o)){a.push({type:"hr"}),i+=1;continue}let l=/^(#{1,4})\s+(.+)$/.exec(o);if(l){a.push({type:"heading",level:Math.min(4,l[1].length),text:l[2].trim()}),i+=1;continue}if(/^>\s?/.test(o)){let d=[];for(;i<t.length&&/^>\s?/.test((t[i]??"").trim());)d.push((t[i]??"").trim().replace(/^>\s?/,"")),i+=1;a.push({type:"blockquote",lines:d});continue}if(o.includes("|")&&i+1<t.length&&KS(t[i+1]??"")){let d=df(r);i+=2;let c=[];for(;i<t.length;){let u=(t[i]??"").trim();if(!u||!u.includes("|"))break;c.push(df(u)),i+=1}a.push({type:"table",headers:d,rows:c});continue}if(/^\s*[-*•]\s+/.test(r)){let d=[];for(;i<t.length&&/^\s*[-*•]\s+/.test(t[i]??"");)d.push((t[i]??"").replace(/^\s*[-*•]\s+/,"")),i+=1;a.push({type:"ul",items:d});continue}if(/^\s*\d+[.)]\s+/.test(r)){let d=[];for(;i<t.length&&/^\s*\d+[.)]\s+/.test(t[i]??"");)d.push((t[i]??"").replace(/^\s*\d+[.)]\s+/,"")),i+=1;a.push({type:"ol",items:d});continue}let s=kv(o);if(s){a.push({type:"image",...s}),i+=1;continue}let p=[r];for(i+=1;i<t.length;){let d=t[i]??"",c=d.trim();if(!c||/^(`{3,}|~{3,})/.test(c)||c.startsWith("$$")||c.startsWith("\\[")||/^(#{1,4})\s+/.test(c)||/^>\s?/.test(c)||/^\s*[-*•]\s+/.test(d)||/^\s*\d+[.)]\s+/.test(d)||/^(?:---+|\*\*\*+|___+)$/.test(c)||kv(c)!==null)break;p.push(d),i+=1}a.push({type:"paragraph",text:p.join(`
`)})}return a}function jv(e){let t=[],a=/(`[^`\n]+`|\[!\[[^\]\n]*\]\((?:[^()\n]|\([^()\n]*\))+\)\]\((?:[^()\n]|\([^()\n]*\))+\)|!\[[^\]\n]*\]\((?:[^()\n]|\([^()\n]*\))+\)|<img\s+[^>]*?\bsrc\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)[^>]*\/?>|\[\[[^\]\n]+?\]\]|\[(?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*\]|\[[^\]\n]+\]\([^)\n]+\)|\\\((?:[^\\\n]|\\(?!\)))+?\\\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+?(?<!\s)\*|\$(?!\$)(?!\s)[^$\n]+?(?<!\s)\$|https?:\/\/[^\s<>"\u3000-\u303f\uff00-\uffef\u4e00-\u9fff]+)/gi,i=0,r;for(;(r=a.exec(e))!==null;){r.index>i&&t.push({type:"text",value:e.slice(i,r.index)});let o=r[0];if(o.startsWith("`")&&o.endsWith("`"))t.push({type:"code",value:o.slice(1,-1)});else if(o.startsWith("[![")&&o.endsWith(")")){let n=/^\[!\[([^\]\n]*)\]\(((?:[^()\n]|\([^()\n]*\))+)\)\]\(((?:[^()\n]|\([^()\n]*\))+)\)$/.exec(o);if(n){let l=n[1]??"",s=wv(n[2]??""),p=(n[3]??"").trim();s&&!nl(s.src)?t.push({type:"image",alt:l,src:s.src,...s.title?{title:s.title}:{},...tf.test(p)?{href:p}:{}}):t.push({type:"text",value:l||o})}else t.push({type:"text",value:o})}else if(o.startsWith("![")&&o.endsWith(")")){let n=/^!\[([^\]\n]*)\]\(((?:[^()\n]|\([^()\n]*\))+)\)$/.exec(o);if(n){let l=n[1]??"",s=wv(n[2]??"");s&&!nl(s.src)?t.push({type:"image",alt:l,src:s.src,...s.title?{title:s.title}:{}}):t.push({type:"text",value:l||o})}else t.push({type:"text",value:o})}else if(/^<img\s/i.test(o)){let n=jS(o);n?t.push({type:"image",...n}):t.push({type:"text",value:o})}else if(o.startsWith("[[")&&o.endsWith("]]")){let n=o.slice(2,-2),l=n.indexOf("|"),s=(l>=0?n.slice(0,l):n).trim(),p=(l>=0?n.slice(l+1):n).trim();s?t.push({type:"citation",citation:{kind:"note",raw:o,noteRef:s,label:p||s}}):t.push({type:"text",value:o})}else if(_S.test(o)){let l=o.slice(1,-1).split(/\s*[,，、;；]\s*/).filter(Boolean),s=[];for(let p of l){let d=/(\d+)/.exec(p);d&&s.push(Number(d[1]))}if(s.length===1)t.push({type:"citation",citation:{kind:"page",raw:o,page:s[0],label:`p.${s[0]}`}});else if(s.length>1)for(let p of s)t.push({type:"citation",citation:{kind:"page",raw:`[p.${p}]`,page:p,label:`p.${p}`}});else t.push({type:"text",value:o})}else if(o.startsWith("[")&&o.includes("](")&&o.endsWith(")")){let n=o.indexOf("]("),l=o.slice(1,n),s=o.slice(n+2,-1).trim();tf.test(s)?t.push({type:"link",label:l,href:s}):t.push({type:"text",value:l})}else if(o.startsWith("\\(")&&o.endsWith("\\)")){let n=o.slice(2,-2).trim();n?t.push({type:"math",value:n}):t.push({type:"text",value:o})}else if(o.startsWith("**")&&o.endsWith("**"))t.push({type:"bold",value:o.slice(2,-2)});else if(o.startsWith("~~")&&o.endsWith("~~"))t.push({type:"strike",value:o.slice(2,-2)});else if(o.startsWith("*")&&o.endsWith("*"))t.push({type:"italic",value:o.slice(1,-1)});else if(o.startsWith("$")&&o.endsWith("$")){let n=o.slice(1,-1);/^\d[\d.,]*(\s+(to|and|-|–)\s+)?/i.test(n)&&!/[\\^_=+\-*/(){}]/.test(n)?t.push({type:"text",value:o}):t.push({type:"math",value:n})}else if(/^https?:\/\//i.test(o)){let{url:n,trailing:l}=QS(o);n&&tf.test(n)?(t.push({type:"link",label:n,href:n}),l&&t.push({type:"text",value:l})):t.push({type:"text",value:o})}else t.push({type:"text",value:o});i=r.index+o.length}return i<e.length&&t.push({type:"text",value:e.slice(i)}),t}function YS(e,t){let a=globalThis?.katex;if(!a||typeof a.renderToString!="function")return null;try{let i=a.renderToString(e,{displayMode:t,throwOnError:!0,strict:!1});return typeof i=="string"&&i.length>0&&!i.includes("katex-error")?i:null}catch{return null}}function $S(e){return e.replace(/<script[\s\S]*?<\/script>/gi,"").replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,"").replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,"").replace(/javascript\s*:/gi,"")}function JS({payload:e,locale:t}){return(0,_.jsx)("div",{className:"dui-tray dui-visual-skeleton",role:"status","aria-live":"polite",children:(0,_.jsxs)("div",{className:"dui-tray-inner dui-visual-skeleton-inner",children:[(0,_.jsxs)("div",{className:"dui-visual-skeleton-row",children:[(0,_.jsx)(Na,{size:13,className:"dui-activity-spinner"}),(0,_.jsx)("span",{className:"dui-visual-skeleton-label",children:e.title?t==="en"?`Generating visual view: ${e.title}\u2026`:`\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\uFF1A${e.title}\u2026`:t==="en"?"Generating visual view\u2026":"\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\u2026"})]}),(0,_.jsxs)("div",{className:"dui-visual-skeleton-bars","aria-hidden":"true",children:[(0,_.jsx)("span",{className:"dui-skeleton-line",style:{width:"78%"}}),(0,_.jsx)("span",{className:"dui-skeleton-line",style:{width:"54%"}})]})]})})}function eL({payload:e,locale:t}){let[a,i]=(0,yt.useState)(!1),r=(0,yt.useMemo)(()=>e.kind==="svg"?$S(e.content):"",[e.kind,e.content]),o=()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(e.content).then(()=>{i(!0),window.setTimeout(()=>i(!1),1600)})};return(0,_.jsxs)("div",{className:"dui-tray dui-visual-fallback",children:[(0,_.jsxs)("div",{className:"dui-tray-head",children:[(0,_.jsxs)("div",{className:"dui-visual-fallback-meta",children:[(0,_.jsx)("span",{className:"dui-pill",children:e.kind.toUpperCase()}),e.title&&(0,_.jsx)("span",{className:"dui-visual-fallback-title",children:e.title})]}),(0,_.jsx)("button",{type:"button",className:"dui-icon-btn","aria-label":t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",title:t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",onClick:o,children:a?(0,_.jsx)(zr,{size:12}):(0,_.jsx)(Sd,{size:12})})]}),(0,_.jsxs)("div",{className:"dui-tray-inner dui-visual-fallback-body",children:[e.kind==="svg"&&/<svg[\s>]/i.test(r)?(0,_.jsx)("div",{className:"dui-visual-svg-stage",dangerouslySetInnerHTML:{__html:r}}):e.kind==="html"?(0,_.jsx)("iframe",{className:"dui-visual-iframe",sandbox:"allow-scripts",title:e.title||"Visual preview",style:{height:e.height?`${Math.min(640,Math.max(160,e.height))}px`:"260px"},srcDoc:e.content}):(0,_.jsx)("pre",{className:"dui-md-pre",children:(0,_.jsx)("code",{children:e.content})}),e.caption&&(0,_.jsx)("p",{className:"dui-visual-caption",children:e.caption})]})]})}function tL({lang:e,code:t,locale:a}){let[i,r]=(0,yt.useState)(!1);return(0,_.jsxs)("div",{className:"dui-md-codewrap",children:[(0,_.jsxs)("div",{className:"dui-md-codebar",children:[(0,_.jsx)("span",{className:"dui-mono dui-md-codelang",children:e||"code"}),(0,_.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":a==="en"?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).then(()=>{r(!0),window.setTimeout(()=>r(!1),1600)})},children:[i?(0,_.jsx)(zr,{size:11}):(0,_.jsx)(Sd,{size:11}),(0,_.jsx)("span",{children:i?a==="en"?"Copied":"\u5DF2\u590D\u5236":a==="en"?"Copy":"\u590D\u5236"})]})]}),(0,_.jsx)("pre",{className:"dui-md-pre",children:(0,_.jsx)("code",{children:t})})]})}function aL(e,t){let a=i=>{let r=i.trim();if(!r||nl(r))return{status:"blocked"};if(Id.test(r))return{status:"resolved",url:r};let o=Vv(r);return o?{status:"resolved",url:o}:{status:"needs-async"}};if(t)try{let i=t(e);if(i&&typeof i.then=="function")return{status:"pending",promise:i};if(i===null)return{status:"blocked"};if(typeof i=="string")return a(i)}catch{return{status:"blocked"}}return a(e)}function Sv({src:e,alt:t,caption:a,locale:i,onClose:r}){(0,yt.useEffect)(()=>{let l=s=>{s.key==="Escape"&&(s.preventDefault(),s.stopPropagation(),r())};return document.addEventListener("keydown",l,!0),()=>document.removeEventListener("keydown",l,!0)},[r]);let o=/^https?:\/\//i.test(e)&&!/^https?:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?\/v1\//i.test(e),n=(0,_.jsx)("div",{className:"dui-root dui-img-lightbox",role:"dialog","aria-modal":"true","aria-label":a||t||(i==="en"?"Image preview":"\u56FE\u7247\u9884\u89C8"),onClick:r,children:(0,_.jsxs)("div",{className:"dui-img-lightbox-panel",onClick:l=>l.stopPropagation(),children:[(0,_.jsxs)("div",{className:"dui-img-lightbox-bar",children:[(0,_.jsx)("span",{className:"dui-img-lightbox-title",title:a||t,children:a||t||(i==="en"?"Image preview":"\u56FE\u7247\u9884\u89C8")}),(0,_.jsxs)("div",{className:"dui-img-lightbox-actions",children:[o&&(0,_.jsx)("a",{className:"dui-btn dui-btn-xs dui-btn-subtle",href:e,target:"_blank",rel:"noopener noreferrer",children:i==="en"?"Open original":"\u6253\u5F00\u539F\u56FE"}),(0,_.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-sm","aria-label":i==="en"?"Close preview":"\u5173\u95ED\u9884\u89C8",title:i==="en"?"Close (Esc)":"\u5173\u95ED (Esc)",onClick:r,children:(0,_.jsx)(kd,{size:15})})]})]}),(0,_.jsx)("div",{className:"dui-img-lightbox-stage",children:(0,_.jsx)("img",{className:"dui-img-lightbox-img",src:e,alt:t})})]})});return typeof document<"u"&&document.body?(0,_v.createPortal)(n,document.body):n}function iL(e,t){if(t&&t.trim())return t.trim();let a=e.trim();if(a&&!/^(?:https?:\/\/|data:|blob:|\/|image|img|screenshot|图|图片)$/i.test(a))return a}function Lv({info:e,inline:t,locale:a,resolveImageUrl:i}){let r=(0,yt.useMemo)(()=>aL(e.src,i),[e.src,i]),[o,n]=(0,yt.useState)(null),[l,s]=(0,yt.useState)(r.status!=="pending"&&r.status!=="needs-async"),[p,d]=(0,yt.useState)(!1),[c,u]=(0,yt.useState)(!1),[f,v]=(0,yt.useState)(0),[b,w]=(0,yt.useState)(!1);(0,yt.useEffect)(()=>{if(d(!1),u(!1),v(0),r.status==="resolved"||r.status==="blocked"){n(null),s(!0);return}let A=!1;return n(null),s(!1),(async()=>{try{let U=e.src;if(r.status==="pending"&&(U=await r.promise),A)return;if(U===null){n(null),s(!0);return}let K=typeof U=="string"&&U.trim()?U.trim():e.src;if(nl(K)){n(null),s(!0);return}if(Id.test(K)){n(K),s(!0);return}let W=Vv(K);if(W){n(W),s(!0);return}let de=globalThis.DSHApp;if(typeof de?.system?.getFileUrl=="function"){let P=await de.system.getFileUrl(K);A||(n(P||null),s(!0));return}A||(n(null),s(!0))}catch{A||(n(null),s(!0))}})(),()=>{A=!0}},[e.src,r]);let h=r.status==="resolved"?r.url:r.status==="blocked"?null:o,g=(0,yt.useMemo)(()=>{if(!h)return null;if(f===0||/^(?:data:|blob:)/i.test(h))return h;let A=h.includes("?")?"&":"?";return`${h}${A}_r=${f}`},[h,f]),m=iL(e.alt,e.title),x=e.alt.trim()||e.title?.trim()||(a==="en"?"Image unavailable":"\u56FE\u7247\u65E0\u6CD5\u52A0\u8F7D"),k=A=>{A.stopPropagation(),A.preventDefault(),u(!1),d(!1),v(q=>q+1)};if(l&&(!g||c))return t?(0,_.jsxs)("span",{className:"dui-md-img-fallback dui-md-img-fallback-inline",role:"img","aria-label":x,children:[(0,_.jsx)(al,{size:12}),(0,_.jsx)("span",{className:"dui-md-img-fallback-text",children:x})]}):(0,_.jsxs)("div",{className:"dui-md-img-fallback",role:"img","aria-label":x,children:[(0,_.jsx)(al,{size:15,className:"dui-md-img-fallback-icon"}),(0,_.jsxs)("div",{className:"dui-md-img-fallback-copy",children:[(0,_.jsx)("span",{className:"dui-md-img-fallback-text",children:x}),(0,_.jsx)("span",{className:"dui-md-img-fallback-sub",children:a==="en"?"Failed to load image":"\u56FE\u7247\u52A0\u8F7D\u5931\u8D25"})]}),h&&(0,_.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle dui-md-img-retry",onClick:k,children:a==="en"?"Retry":"\u91CD\u8BD5"})]});let L=e.width||e.height?{...e.width?{maxWidth:`min(100%, ${e.width}px)`}:{},...e.height?{maxHeight:`${Math.min(640,e.height)}px`}:{}}:void 0;if(t){let A=g?(0,_.jsx)("img",{className:"dui-md-img-inline",src:g,alt:e.alt,title:e.title||e.alt||void 0,loading:"lazy",decoding:"async",style:L,"data-loaded":p?"true":void 0,onLoad:()=>d(!0),onError:()=>u(!0),onClick:e.href?void 0:q=>{q.stopPropagation(),w(!0)}}):(0,_.jsx)("span",{className:"dui-md-img-inline-skeleton","aria-hidden":"true"});return(0,_.jsxs)("span",{className:"dui-md-img-inline-wrap",children:[e.href?(0,_.jsx)("a",{className:"dui-md-link dui-md-img-link",href:e.href,target:e.href.startsWith("#")?void 0:"_blank",rel:"noopener noreferrer",children:A}):A,b&&g&&(0,_.jsx)(Sv,{src:g,alt:e.alt,caption:m,locale:a,onClose:()=>w(!1)})]})}let C=(0,_.jsxs)("div",{className:"dui-md-figure-frame","data-loaded":p?"true":void 0,"data-interactive":e.href?void 0:"true",role:e.href?void 0:"button",tabIndex:e.href?void 0:0,"aria-label":e.href?void 0:a==="en"?`Preview image: ${x}`:`\u653E\u5927\u67E5\u770B\u56FE\u7247\uFF1A${x}`,onClick:e.href?void 0:()=>{g&&w(!0)},onKeyDown:e.href?void 0:A=>{(A.key==="Enter"||A.key===" ")&&g&&(A.preventDefault(),w(!0))},children:[!p&&(0,_.jsx)("div",{className:"dui-md-img-skeleton","aria-hidden":"true",children:(0,_.jsx)(al,{size:18})}),g&&(0,_.jsx)("img",{className:"dui-md-img",src:g,alt:e.alt,title:e.title||void 0,loading:"lazy",decoding:"async",style:L,"data-loaded":p?"true":void 0,onLoad:()=>d(!0),onError:()=>u(!0)})]});return(0,_.jsxs)("figure",{className:"dui-md-figure",children:[e.href?(0,_.jsx)("a",{className:"dui-md-link dui-md-img-link",href:e.href,target:e.href.startsWith("#")?void 0:"_blank",rel:"noopener noreferrer",children:C}):C,m&&(0,_.jsx)("figcaption",{className:"dui-md-figcaption",children:m}),b&&g&&(0,_.jsx)(Sv,{src:g,alt:e.alt,caption:m,locale:a,onClose:()=>w(!1)})]})}function Nr({text:e,className:t,locale:a="zh",streaming:i=!1,renderMath:r,renderVisualBlock:o,onCitationClick:n,resolveImageUrl:l}){let s=(0,yt.useMemo)(()=>ZS(e),[e]),p=(u,f)=>{if(r)try{let v=r(u,f);if(v!=null)return v}catch{}else{let v=YS(u,f);if(v)return(0,_.jsx)("span",{className:"dui-md-katex",dangerouslySetInnerHTML:{__html:v}})}return f?(0,_.jsx)("pre",{className:"dui-md-pre",children:(0,_.jsx)("code",{children:u})}):(0,_.jsx)("code",{className:"dui-md-code",children:u})},d=(u,f=0)=>jv(u).map((b,w)=>{switch(b.type){case"text":return(0,_.jsx)(yt.default.Fragment,{children:b.value},w);case"code":return(0,_.jsx)("code",{className:"dui-md-code",children:b.value},w);case"bold":return(0,_.jsx)("strong",{children:f<3?d(b.value,f+1):b.value},w);case"italic":return(0,_.jsx)("em",{children:f<3?d(b.value,f+1):b.value},w);case"strike":return(0,_.jsx)("del",{children:f<3?d(b.value,f+1):b.value},w);case"math":return(0,_.jsx)("span",{className:"dui-md-math-inline",children:p(b.value,!1)},w);case"link":return(0,_.jsx)("a",{className:"dui-md-link",href:b.href,target:b.href.startsWith("#")?void 0:"_blank",rel:"noopener noreferrer",children:b.label},w);case"image":return(0,_.jsx)(Lv,{info:{alt:b.alt,src:b.src,...b.title?{title:b.title}:{},...b.href?{href:b.href}:{},...b.width?{width:b.width}:{},...b.height?{height:b.height}:{}},inline:!0,locale:a,resolveImageUrl:l},w);case"citation":{let h=b.citation;return(0,_.jsx)("button",{type:"button",className:"dui-citation-pill dui-num","data-kind":h.kind,title:h.kind==="page"?`${a==="en"?"Jump to page":"\u8DF3\u8F6C\u5230\u7B2C"} ${h.page}`:h.noteRef,onClick:()=>n?.(h),children:h.label},w)}}}),c=0;return(0,_.jsx)("div",{className:t?`dui-md ${t}`:"dui-md",children:s.map((u,f)=>{switch(u.type){case"heading":{let v=`dui-md-heading dui-md-h${u.level}`;return(0,_.jsx)("p",{className:v,role:"heading","aria-level":u.level+1,children:d(u.text)},f)}case"paragraph":return(0,_.jsx)("p",{className:"dui-md-p",children:d(u.text)},f);case"image":return(0,_.jsx)(Lv,{info:{alt:u.alt,src:u.src,...u.title?{title:u.title}:{},...u.href?{href:u.href}:{},...u.width?{width:u.width}:{},...u.height?{height:u.height}:{}},inline:!1,locale:a,resolveImageUrl:l},f);case"code":return(0,_.jsx)(tL,{lang:u.lang,code:u.code,locale:a},f);case"visual":{let v=c++;return i&&u.payload.closed===!1?(0,_.jsx)("div",{className:"dui-md-visual",children:(0,_.jsx)(JS,{payload:u.payload,locale:a})},f):(0,_.jsx)("div",{className:"dui-md-visual",children:o?o(u.payload,v):(0,_.jsx)(eL,{payload:u.payload,locale:a})},f)}case"math":return(0,_.jsx)("div",{className:"dui-md-math-block",children:p(u.latex,!0)},f);case"ul":return(0,_.jsx)("ul",{className:"dui-md-list",children:u.items.map((v,b)=>(0,_.jsx)("li",{children:d(v)},b))},f);case"ol":return(0,_.jsx)("ol",{className:"dui-md-list",children:u.items.map((v,b)=>(0,_.jsx)("li",{children:d(v)},b))},f);case"blockquote":return(0,_.jsx)("div",{className:"dui-md-quote",role:"note",children:u.lines.map((v,b)=>(0,_.jsx)("p",{className:"dui-md-p",children:d(v)},b))},f);case"table":return(0,_.jsx)("div",{className:"dui-md-table-wrap",children:(0,_.jsxs)("table",{className:"dui-md-table",children:[(0,_.jsx)("thead",{children:(0,_.jsx)("tr",{children:u.headers.map((v,b)=>(0,_.jsx)("th",{children:d(v)},b))})}),(0,_.jsx)("tbody",{children:u.rows.map((v,b)=>(0,_.jsx)("tr",{children:v.map((w,h)=>(0,_.jsx)("td",{children:d(w)},h))},b))})]})},f);case"hr":return(0,_.jsx)("hr",{className:"dui-md-hr"},f)}})})}var rL=["pinned","today","yesterday","last7days","older"];function Wv(e){if(e==null||e==="")return null;let t=typeof e=="number"?e:Date.parse(e);return Number.isFinite(t)?t:null}function oL(e,t){let a=t==="en";switch(e){case"pinned":return a?"Pinned":"\u7F6E\u9876";case"today":return a?"Today":"\u4ECA\u5929";case"yesterday":return a?"Yesterday":"\u6628\u5929";case"last7days":return a?"Last 7 days":"\u8FD1 7 \u5929";case"older":return a?"Older":"\u66F4\u65E9"}}function xd(e,t="\u65B0\u5BF9\u8BDD"){let a=String(e??"");if(!a.trim())return t;a=a.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi," ").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi," ").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi," ").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi," ").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi," ");let i=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*([\s\S]+)$/.exec(a);return i&&i[1].trim()&&(a=i[1]),a=a.replace(/(?:`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:`{3,}|~{3,})/g," ").replace(/(?:`{3,}|~{3,})[^\n]*[\s\S]*$/g," "),a=a.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]]+)\]\]/g,"$1").replace(/!\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/`([^`]+)`/g,"$1").replace(/^[#>\s\-*•]+/gm,"").replace(/^\s*\d+[.)]\s+/gm,"").replace(/(\*\*|__|~~|\*|_)/g,"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(),a?a.length<=48?a:`${a.slice(0,47).trimEnd()}\u2026`:t}function nL(e,t){let a=Wv(e);if(a===null)return e?String(e):"";let i=Math.max(0,Math.floor((Date.now()-a)/1e3));if(i<45)return t==="en"?"Just now":"\u521A\u521A";let r=Math.floor(i/60);if(r<60)return t==="en"?`${r}m ago`:`${r} \u5206\u949F\u524D`;let o=Math.floor(r/60);if(o<24)return t==="en"?`${o}h ago`:`${o} \u5C0F\u65F6\u524D`;let n=Math.floor(o/24);if(n===1)return t==="en"?"Yesterday":"\u6628\u5929";if(n<7)return t==="en"?`${n}d ago`:`${n} \u5929\u524D`;let l=new Date(a);return`${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")}`}function lL(e,t){let a=t?.locale??"zh",i=t?.nowMs??Date.now(),r=new Date(i),o=new Date(r.getFullYear(),r.getMonth(),r.getDate()).getTime(),n=o-864e5,l=o-7*864e5,s={pinned:[],today:[],yesterday:[],last7days:[],older:[]};e.forEach((d,c)=>{let u=Wv(d.updatedAt),f={item:d,ts:u??-1/0,idx:c};d.pinned?s.pinned.push(f):u!==null&&u>=o?s.today.push(f):u!==null&&u>=n?s.yesterday.push(f):u!==null&&u>=l?s.last7days.push(f):s.older.push(f)});let p=[];for(let d of rL){let c=s[d];c.length!==0&&(c.sort((u,f)=>f.ts!==u.ts?f.ts-u.ts:u.idx-f.idx),p.push({key:d,label:oL(d,a),items:c.map(u=>u.item)}))}return p}function sL({sessions:e,activeSessionId:t,locale:a="zh",scopeFilters:i,activeScopeFilter:r,onScopeFilterChange:o,onSelectSession:n,onNewSession:l,onDeleteSession:s,onRenameSession:p,onTogglePinSession:d,onClose:c,pageSize:u=25,nowMs:f,className:v}){let b=a==="en",w=Math.max(1,Math.floor(u)),[h,g]=(0,ut.useState)(""),[m,x]=(0,ut.useState)(w),[k,L]=(0,ut.useState)(-1),[C,A]=(0,ut.useState)(null),[q,U]=(0,ut.useState)(""),[K,W]=(0,ut.useState)(null),de=(0,ut.useRef)(null),P=(0,ut.useRef)(null),Z=(0,ut.useRef)(null);(0,ut.useEffect)(()=>{x(w),L(-1)},[h,r,w]),(0,ut.useEffect)(()=>{C&&P.current&&(P.current.focus(),P.current.select())},[C]),(0,ut.useEffect)(()=>{K&&Z.current&&Z.current.focus()},[K]);let J=(0,ut.useMemo)(()=>{let R=h.trim().toLowerCase();return R?e.filter(O=>{let Q=xd(O.title,"").toLowerCase(),ne=(O.title||"").toLowerCase(),ue=(O.preview||"").toLowerCase(),ke=(O.scopeLabel||"").toLowerCase();return Q.includes(R)||ne.includes(R)||ue.includes(R)||ke.includes(R)}):e},[e,h]),ee=(0,ut.useMemo)(()=>lL(J,{locale:a,nowMs:f}),[J,a,f]),{visibleGroups:te,flatVisibleItems:E,totalMatchedCount:G,remainingCount:z}=(0,ut.useMemo)(()=>{let R=[],O=[],Q=m,ne=0;for(let ue of ee){if(ne+=ue.items.length,Q<=0)continue;let ke=ue.items.slice(0,Q);ke.length>0&&(O.push({key:ue.key,label:ue.label,totalInGroup:ue.items.length,items:ke}),R.push(...ke),Q-=ke.length)}return{visibleGroups:O,flatVisibleItems:R,totalMatchedCount:ne,remainingCount:Math.max(0,ne-R.length)}},[ee,m]),I=(0,ut.useCallback)(R=>{let O=q.trim();A(null),O&&p&&p(R,O)},[q,p]),D=(0,ut.useCallback)(R=>{W(null),A(R.id),U(xd(R.title,b?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"))},[b]),V=R=>{if(C){R.key==="Escape"&&(R.preventDefault(),R.stopPropagation(),A(null));return}if(K){R.key==="Escape"&&(R.preventDefault(),R.stopPropagation(),W(null));return}if(R.key==="ArrowDown"){if(E.length===0)return;R.preventDefault(),L(O=>(O+1)%E.length)}else if(R.key==="ArrowUp"){if(E.length===0)return;R.preventDefault(),L(O=>O<=0?E.length-1:O-1)}else if(R.key==="Enter"&&k>=0&&k<E.length){let O=E[k];O&&(R.preventDefault(),n?.(O.id),c?.())}else R.key==="Escape"&&(R.preventDefault(),R.stopPropagation(),h?g(""):c?.())},$=0;return(0,re.jsxs)("div",{className:v?`dui-history-panel ${v}`:"dui-history-panel",role:"dialog","aria-label":b?"Conversation history":"\u5386\u53F2\u5BF9\u8BDD\u5217\u8868",onKeyDown:V,children:[(0,re.jsxs)("div",{className:"dui-history-drawer-head",children:[(0,re.jsxs)("div",{className:"dui-history-drawer-head-left",children:[(0,re.jsx)("span",{className:"dui-history-drawer-title",children:b?"History":"\u5386\u53F2\u5BF9\u8BDD"}),e.length>0&&(0,re.jsx)("span",{className:"dui-history-count dui-num",children:e.length})]}),l&&(0,re.jsxs)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{c?.(),l()},children:[(0,re.jsx)(vd,{size:12}),(0,re.jsx)("span",{children:b?"New chat":"\u65B0\u5EFA\u5BF9\u8BDD"})]})]}),(0,re.jsxs)("div",{className:"dui-history-controls",children:[(0,re.jsxs)("div",{className:"dui-history-search-box",children:[(0,re.jsx)(Cd,{size:13,className:"dui-history-search-icon"}),(0,re.jsx)("input",{ref:de,type:"text",className:"dui-history-search-input",value:h,placeholder:b?"Search conversations\u2026":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD\u2026","aria-label":b?"Search conversations":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD",onChange:R=>g(R.target.value)}),h&&(0,re.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":b?"Clear search":"\u6E05\u9664\u641C\u7D22",onClick:()=>{g(""),de.current?.focus()},children:(0,re.jsx)(kd,{size:11})})]}),i&&i.length>0&&(0,re.jsx)("div",{className:"dui-history-scopes",role:"tablist","aria-label":b?"Filter by scope":"\u6309\u8303\u56F4\u7B5B\u9009",children:i.map(R=>{let O=R.id===r;return(0,re.jsx)("button",{type:"button",role:"tab","aria-selected":O,className:"dui-history-scope-pill","data-active":O?"true":void 0,onClick:()=>o?.(R.id),children:R.label},R.id)})})]}),(0,re.jsx)("div",{className:"dui-history-list",role:"listbox","aria-label":b?"Conversations":"\u5BF9\u8BDD\u5217\u8868",children:e.length===0?(0,re.jsx)("div",{className:"dui-history-empty",children:b?"No past conversations yet.":"\u6682\u65E0\u5386\u53F2\u5BF9\u8BDD"}):G===0?(0,re.jsxs)("div",{className:"dui-history-empty",children:[(0,re.jsx)("p",{className:"dui-history-empty-text",children:b?"No matching conversations.":"\u672A\u627E\u5230\u5339\u914D\u7684\u5BF9\u8BDD"}),h&&(0,re.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{g(""),de.current?.focus()},children:b?"Clear search":"\u6E05\u9664\u641C\u7D22"})]}):(0,re.jsxs)(re.Fragment,{children:[te.map(R=>(0,re.jsxs)("div",{className:"dui-history-group","data-group":R.key,children:[(0,re.jsxs)("div",{className:"dui-history-group-head",children:[(0,re.jsx)("span",{className:"dui-history-group-label",children:R.label}),(0,re.jsx)("span",{className:"dui-history-group-count dui-num",children:R.totalInGroup})]}),R.items.map(O=>{let Q=$++,ne=O.id===t||!!O.active,ue=Q===k,ke=C===O.id,De=K===O.id,M=xd(O.title,b?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"),X=nL(O.updatedAt,a),T=typeof O.messageCount=="number"&&O.messageCount>0?b?`${O.messageCount}`:`${O.messageCount} \u6761`:null;return(0,re.jsx)("div",{className:"dui-history-item","data-active":ne?"true":void 0,"data-highlighted":ue?"true":void 0,"data-confirming":De?"true":void 0,"data-running":O.running?"true":void 0,"data-unread":O.unread?"true":void 0,role:"option","aria-selected":ne,onMouseEnter:()=>L(Q),children:ke?(0,re.jsxs)("div",{className:"dui-history-rename-row",children:[(0,re.jsx)("input",{ref:P,type:"text",className:"dui-history-rename-input",value:q,"aria-label":b?"Rename conversation":"\u91CD\u547D\u540D\u5BF9\u8BDD",onChange:S=>U(S.target.value),onBlur:()=>I(O.id),onKeyDown:S=>{S.nativeEvent.isComposing||(S.key==="Enter"?(S.preventDefault(),I(O.id)):S.key==="Escape"&&(S.preventDefault(),S.stopPropagation(),A(null)))}}),(0,re.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":b?"Save title":"\u4FDD\u5B58\u6807\u9898",onMouseDown:S=>S.preventDefault(),onClick:()=>I(O.id),children:(0,re.jsx)(zr,{size:12})})]}):(0,re.jsxs)(re.Fragment,{children:[(0,re.jsxs)("button",{type:"button",className:"dui-history-item-main",onClick:()=>{W(null),n?.(O.id),c?.()},children:[(0,re.jsxs)("div",{className:"dui-history-item-top",children:[(0,re.jsxs)("span",{className:"dui-history-item-title-wrap",children:[O.unread&&(0,re.jsx)("span",{className:"dui-history-unread-dot","aria-label":b?"Unread":"\u672A\u8BFB",title:b?"Unread reply":"\u6709\u672A\u8BFB\u56DE\u590D"}),O.pinned&&(0,re.jsx)(cv,{size:11,filled:!0,className:"dui-history-pin-badge"}),(0,re.jsx)("span",{className:"dui-history-item-title",title:M,children:M})]}),(0,re.jsxs)("span",{className:"dui-history-item-meta dui-num",children:[O.running&&(0,re.jsxs)("span",{className:"dui-history-running-pill",children:[(0,re.jsx)(Na,{size:10}),(0,re.jsx)("span",{children:b?"Running":"\u8FD0\u884C\u4E2D"})]}),T&&(0,re.jsx)("span",{className:"dui-history-item-count",children:T}),X&&(0,re.jsx)("span",{className:"dui-history-item-time",children:X})]})]}),(O.preview||O.scopeLabel)&&(0,re.jsxs)("div",{className:"dui-history-item-sub",children:[O.scopeLabel&&(0,re.jsx)("span",{className:"dui-history-item-scope",children:O.scopeLabel}),O.preview&&(0,re.jsx)("span",{className:"dui-history-item-preview",children:O.preview})]})]}),De?(0,re.jsxs)("div",{className:"dui-history-delete-confirm",children:[(0,re.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-danger",onClick:S=>{S.stopPropagation(),W(null),s?.(O.id)},children:b?"Confirm":"\u786E\u8BA4"}),(0,re.jsx)("button",{ref:Z,type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:S=>{S.stopPropagation(),W(null)},children:b?"Cancel":"\u53D6\u6D88"})]}):(d||p||s)&&(0,re.jsxs)("div",{className:"dui-history-item-actions",children:[d&&(0,re.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":O.pinned?b?`Unpin ${M}`:`\u53D6\u6D88\u7F6E\u9876 ${M}`:b?`Pin ${M}`:`\u7F6E\u9876 ${M}`,title:O.pinned?b?"Unpin":"\u53D6\u6D88\u7F6E\u9876":b?"Pin":"\u7F6E\u9876",onClick:S=>{S.stopPropagation(),d(O.id,!O.pinned)},children:(0,re.jsx)(cv,{size:11,filled:!!O.pinned})}),p&&(0,re.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${b?"Rename":"\u91CD\u547D\u540D"} ${M}`,title:b?"Rename":"\u91CD\u547D\u540D",onClick:S=>{S.stopPropagation(),D(O)},children:(0,re.jsx)(Gk,{size:11})}),s&&(0,re.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${b?"Delete":"\u5220\u9664"} ${M}`,title:b?"Delete conversation":"\u5220\u9664\u6B64\u5BF9\u8BDD",onClick:S=>{S.stopPropagation(),A(null),W(O.id)},children:(0,re.jsx)(Uk,{size:11})})]})]})},O.id)})]},R.key)),z>0&&(0,re.jsx)("div",{className:"dui-history-more-wrap",children:(0,re.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle dui-history-more-btn dui-num",onClick:()=>x(R=>R+w),children:b?`Load more (${z} remaining)`:`\u52A0\u8F7D\u66F4\u591A\uFF08\u5269\u4F59 ${z} \u6761\uFF09`})})]})})]})}var dL=new Set(["pending","active","paused","blocked","done","retired"]),uf=["done","active","pending","blocked"];function af(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function uL(e){return typeof e=="string"&&dL.has(e)?e:"pending"}function cL(e){return Array.isArray(e)&&e.length===2&&typeof e[0]=="number"&&Number.isFinite(e[0])&&e[0]>=0&&typeof e[1]=="number"&&Number.isFinite(e[1])&&e[1]>0?[e[0],e[1]]:[0,1]}function xf(e){if(!af(e)||!Array.isArray(e.trees))return null;let t=[];for(let a of e.trees){if(!af(a)||typeof a.id!="string")continue;let i=[];if(Array.isArray(a.tasks))for(let r of a.tasks)!af(r)||typeof r.id!="string"||typeof r.title!="string"||i.push({id:r.id,parent:typeof r.parent=="string"?r.parent:null,title:r.title,description:typeof r.description=="string"?r.description:"",status:uL(r.status),done:cL(r.done),timeShare:typeof r.timeShare=="number"&&r.timeShare>0?r.timeShare:1,remaining:typeof r.remaining=="number"&&r.remaining>=0?r.remaining:void 0,mode:r.mode==="parallel"?"parallel":"serial",note:typeof r.note=="string"?r.note:"",details:typeof r.details=="string"?r.details:""});t.push({id:a.id,title:typeof a.title=="string"?a.title:void 0,tasks:i,createdAt:typeof a.createdAt=="number"?a.createdAt:void 0})}return{trees:t,activeTreeId:typeof e.activeTreeId=="string"?e.activeTreeId:null,error:typeof e.error=="string"?e.error:null}}function Cv(e){return e==="active"||e==="blocked"?e:"pending"}function pL(e){let t=new Map;for(let o of e){if(o.status==="retired")continue;let n=t.get(o.parent);n?n.push(o):t.set(o.parent,[o])}let a=new Map,i=new Set,r=(o,n)=>{if(i.has(o))return;i.add(o);let l=t.get(o);if(!l||l.length===0)return;let s=l.map(m=>{let x=m.done??[0,1],k=r(m.id,m.mode??"serial");if(k)return a.set(m.id,k),{task:m,measure:k};let L=m.status==="done"?1:Math.min(1,x[0]/x[1]),C={done:L,active:0,pending:0,blocked:0};C[Cv(m.status)]=1-L;let A={progress:L,status:m.status,remaining:m.status==="done"?0:m.remaining??null,parts:C};return a.set(m.id,A),{task:m,measure:A}}),p=Math.max(...l.map(m=>m.timeShare??1)),d=s.reduce((m,{task:x})=>m+(x.timeShare??1)/p,0),c=s.map(({measure:m})=>m.status),u=c.every(m=>m==="done")?"done":c.includes("active")?"active":c.includes("blocked")?"blocked":c.includes("paused")?"paused":"pending",f=u==="done"?1:Math.min(.9999,s.reduce((m,{task:x,measure:k})=>m+(x.timeShare??1)/p*k.progress,0)/Math.max(1e-4,d)),v=s.map(({measure:m})=>m.remaining??0),b=s.some(({measure:m})=>m.remaining===null)?null:n==="parallel"?Math.max(...v):v.reduce((m,x)=>m+x,0),w={done:f,active:0,pending:0,blocked:0};for(let{task:m,measure:x}of s){let k=(m.timeShare??1)/p/Math.max(1e-4,d);for(let L of uf)w[L]+=k*x.parts[L]}w.done=f;let h=w.active+w.pending+w.blocked;if(h>0)for(let m of["active","pending","blocked"])w[m]=w[m]/h*(1-f);else w[Cv(u)]=1-f;let g={progress:f,status:u,remaining:b,parts:w};return a.set(o,g),g};return r(null,"serial"),a}function Ad({timeline:e,running:t=!1,title:a,locale:i="zh",collapsible:r=!1,defaultCollapsed:o=!1,autoCollapseOnComplete:n=!1,suppressEmptyWorkingPill:l=!1,className:s}){let p=(0,wt.useMemo)(()=>xf(e),[e]),[d,c]=(0,wt.useState)(()=>new Set),u=(0,wt.useMemo)(()=>{if(!p||p.trees.length===0)return null;if(p.activeTreeId){let I=p.trees.find(D=>D.id===p.activeTreeId);if(I)return I}return p.trees[p.trees.length-1]??null},[p]),f=(0,wt.useMemo)(()=>u?u.tasks.filter(I=>I.status!=="retired"):[],[u]),v=(0,wt.useMemo)(()=>pL(f),[f]),b=(0,wt.useMemo)(()=>{let I=new Map;for(let D of f){let V=I.get(D.parent);V?V.push(D):I.set(D.parent,[D])}return I},[f]),w=(0,wt.useMemo)(()=>{let I=new Map,D=R=>{let O=I.get(R);if(O)return O;let Q=b.get(R)??[];if(Q.length===0){let M={done:f.find(X=>X.id===R)?.status==="done"?1:0,total:1};return I.set(R,M),M}let ne=0,ue=0;for(let De of Q){let M=D(De.id);ne+=M.done,ue+=M.total}let ke={done:ne,total:ue};return I.set(R,ke),ke},V=0,$=0;for(let R of f)(b.get(R.id)??[]).length===0&&($+=1,R.status==="done"&&(V+=1)),D(R.id);return{cache:I,allDone:V,allTotal:$}},[f,b]),h=f.length>0&&(v.get(null)?.status==="done"||w.allTotal>0&&w.allDone>=w.allTotal),[g,m]=(0,wt.useState)(()=>r&&(o||n&&!t&&h)),x=(0,wt.useRef)(t),k=(0,wt.useRef)(h),L=(0,wt.useRef)(!1);(0,wt.useEffect)(()=>{let I=x.current,D=k.current;if(x.current=t,k.current=h,!(!r||!n)){if(I&&!t){m(!0);return}if(!I&&t&&!L.current){m(!1);return}!t&&!D&&h&&m(!0)}},[t,h,r,n]);let C=(0,wt.useCallback)(()=>{L.current=!0,m(I=>!I)},[]),A=(0,wt.useCallback)(I=>{c(D=>{let V=new Set(D);return V.has(I)?V.delete(I):V.add(I),V})},[]);if(!u||f.length===0)return t?l?null:(0,ae.jsx)("div",{className:"dui-inline-working",role:"status","aria-live":"polite",children:(0,ae.jsx)(ol,{active:!0,children:i==="en"?"Thinking":"\u601D\u8003\u4E2D"})}):null;let q=v.get(null)??{progress:0,status:t?"active":"pending",remaining:null,parts:{done:0,active:0,pending:1,blocked:0}},U=Math.round(q.progress*100),K=Math.min(1,q.parts.done+q.parts.active),W=b.get(null)??[],de=W.length===1?W[0]:void 0,Z=de!==void 0&&(b.get(de.id)?.length??0)>0&&u.title!==void 0&&de.title.trim()===u.title.trim()?b.get(de.id)??[]:W,J=a||u.title||(i==="en"?"Execution steps":"\u6267\u884C\u6B65\u9AA4"),ee=I=>i==="en"?I==="blocked"?"Blocked":I==="paused"?"Paused":I:I==="blocked"?"\u5DF2\u963B\u585E":I==="paused"?"\u5DF2\u6682\u505C":I,te=I=>I==="done"?(0,ae.jsx)("span",{className:"dui-step-icon","data-status":"done","aria-hidden":"true",children:(0,ae.jsx)(zr,{size:10})}):I==="active"?(0,ae.jsx)("span",{className:"dui-step-icon","data-status":"active","aria-hidden":"true",children:(0,ae.jsx)(Na,{size:13})}):I==="blocked"||I==="paused"?(0,ae.jsx)("span",{className:"dui-step-icon","data-status":I,"aria-hidden":"true",children:(0,ae.jsx)("span",{className:"dui-dot","data-state":I==="blocked"?"error":"warn"})}):(0,ae.jsx)("span",{className:"dui-step-icon","data-status":"pending","aria-hidden":"true"}),E=(I,D,V=!1)=>{let $=b.get(I.id)??[],R=$.length>0,Q=(v.get(I.id)??{progress:I.status==="done"?1:0,status:I.status,remaining:I.remaining??null,parts:{done:0,active:0,pending:1,blocked:0}}).status,ne=R&&d.has(I.id),ue=w.cache.get(I.id),ke=R&&I.mode==="parallel"&&$.length>1,De=!R&&!!I.note&&(Q==="active"||Q==="blocked"||Q==="paused"),M=(0,ae.jsxs)(ae.Fragment,{children:[te(Q),(0,ae.jsxs)("div",{className:"dui-step-content",children:[(0,ae.jsxs)("div",{className:"dui-step-primary",children:[(0,ae.jsx)("span",{className:R||Q==="active"?"dui-step-title dui-step-title-strong":"dui-step-title",title:I.title,children:I.title}),R&&I.mode==="parallel"&&(0,ae.jsxs)("span",{className:"dui-pill","data-tone":"accent",children:[(0,ae.jsx)(uv,{size:10}),(0,ae.jsx)("span",{children:i==="en"?"Parallel":"\u5E76\u884C"})]}),(0,ae.jsxs)("span",{className:"dui-step-meta dui-num",children:[!R&&(Q==="blocked"||Q==="paused")&&(0,ae.jsx)("span",{className:"dui-pill","data-tone":Q==="blocked"?"danger":"warn",children:ee(Q)}),R&&ue&&(0,ae.jsxs)("span",{children:[ue.done,"/",ue.total]}),R&&(0,ae.jsx)("span",{className:"dui-step-caret","data-open":ne?void 0:"true","aria-hidden":"true",children:(0,ae.jsx)(Zp,{size:12})})]})]}),De&&(0,ae.jsx)("span",{className:"dui-step-note",title:I.note,children:I.note})]})]}),X=R?(0,ae.jsx)("button",{type:"button",className:"dui-step-row dui-step-row-btn","data-status":Q==="active"&&D>0?"active":Q==="blocked"?"blocked":void 0,"aria-expanded":!ne,onClick:()=>A(I.id),children:M}):(0,ae.jsx)("div",{className:"dui-step-row","data-status":Q,children:M}),T=$.length>0?(0,ae.jsx)("div",{className:"dui-collapse","data-open":ne?void 0:"true",children:(0,ae.jsx)("div",{className:"dui-collapse-body",children:ke?(0,ae.jsx)("div",{className:"dui-step-parallel-grid",children:$.map((S,H)=>(0,ae.jsxs)("div",{className:"dui-step-lane",children:[(0,ae.jsxs)("div",{className:"dui-step-lane-caption",children:[(0,ae.jsx)(uv,{size:10}),(0,ae.jsx)("span",{children:i==="en"?`Branch ${H+1}`:`\u5206\u652F ${H+1}`})]}),E(S,D+1,!0)]},S.id))}):(0,ae.jsx)("div",{className:"dui-step-children",children:$.map(S=>E(S,D+1,!1))})})}):null;return V?(0,ae.jsxs)("div",{children:[X,T]},I.id):(0,ae.jsxs)("div",{className:"dui-step-group",children:[X,T]},I.id)},G=i==="en"?`${w.allDone}/${w.allTotal} steps`:`${w.allDone}/${w.allTotal} \u6B65`,z=r&&g;return(0,ae.jsx)("div",{className:s?`dui-step-wrap ${s}`:"dui-step-wrap","data-collapsed":z?"true":void 0,role:"region","aria-label":J,children:z?(0,ae.jsxs)("button",{type:"button",className:"dui-step-compact-strip","aria-expanded":!1,onClick:C,children:[(0,ae.jsxs)("span",{className:"dui-step-overview-left",children:[(0,ae.jsx)("span",{className:"dui-step-caret","aria-hidden":"true",children:(0,ae.jsx)(Zp,{size:12})}),(0,ae.jsx)("span",{className:"dui-step-compact-title",title:J,children:J}),(0,ae.jsx)("span",{className:"dui-step-compact-sep","aria-hidden":"true",children:"\xB7"}),(0,ae.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[G," \xB7 ",U,"%"]})]}),(0,ae.jsx)("span",{className:"dui-progress-track dui-progress-track-inline",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":U,"aria-label":J,children:uf.map(I=>(0,ae.jsx)("span",{className:"dui-progress-seg","data-part":I,style:{width:`${Math.max(0,Math.min(1,q.parts[I]))*100}%`}},I))})]}):(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsxs)("div",{className:"dui-step-overview",children:[r?(0,ae.jsxs)("button",{type:"button",className:"dui-step-overview-toggle","aria-expanded":!0,onClick:C,children:[(0,ae.jsxs)("span",{className:"dui-step-overview-left",children:[(0,ae.jsx)("span",{className:"dui-step-caret","data-open":"true","aria-hidden":"true",children:(0,ae.jsx)(Zp,{size:12})}),(0,ae.jsx)("span",{className:"dui-step-plan-title",title:J,children:J})]}),(0,ae.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[G," \xB7 ",U,"%"]})]}):(0,ae.jsxs)("div",{className:"dui-step-overview-top",children:[(0,ae.jsx)("span",{className:"dui-step-plan-title",title:J,children:J}),(0,ae.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[G," \xB7 ",U,"%"]})]}),(0,ae.jsxs)("div",{className:"dui-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":U,"aria-label":J,children:[uf.map(I=>(0,ae.jsx)("span",{className:"dui-progress-seg","data-part":I,style:{width:`${Math.max(0,Math.min(1,q.parts[I]))*100}%`}},I)),(q.status==="active"||t)&&K>0&&(0,ae.jsx)("span",{className:"dui-progress-shimmer",style:{width:`${K*100}%`}})]})]}),(0,ae.jsx)("div",{className:"dui-collapse","data-open":"true",children:(0,ae.jsx)("div",{className:"dui-collapse-body",children:(0,ae.jsx)("div",{className:"dui-step-list",role:"tree","aria-label":J,children:Z.map(I=>E(I,0,!1))})})})]})})}function fL(e){let t=e.margin??8,a=e.gap??6,i=Math.max(200,e.viewportWidth||1024),r=Math.max(240,e.viewportHeight||768),o=e.preferredWidth??340,n=e.maxHeight??460,l=Math.min(o,Math.max(220,i-t*2)),s=e.triggerRect.right-l,p=Math.max(t,i-l-t),d=Math.round(Math.max(t,Math.min(s,p))),c=Math.min(180,Math.max(100,r-t*2)),u=Math.round(e.triggerRect.bottom+a),f=Math.max(t,r-t-c),v=Math.max(t,Math.min(u,f)),b=Math.max(c,r-v-t),w=Math.round(Math.min(n,Math.floor(r*.72),b));return{left:d,top:v,width:Math.round(l),maxHeight:w}}var hL=2400,yd=2,fd=8,cf=".dui-turn-final, .dui-latest-text, .dui-step-thought-inline, .dui-l4-well",pf=".dui-user-bubble-text",Iv=`${cf}, ${pf}`,Av='input, textarea, select, button, [contenteditable="true"], .dui-selection-popover, .dui-user-attachments';function mL(e,t){let a=String(e??"").replace(/\r\n/g,`
`).trim();if(a.length<yd)return null;let i=t?.locale==="en"?"en":"zh",r=t?.source==="user"?"user":"assistant",o=typeof t?.maxPreviewChars=="number"&&Number.isFinite(t.maxPreviewChars)&&t.maxPreviewChars>=yd?Math.floor(t.maxPreviewChars):hL,n=a.length>o?`${a.slice(0,o-1).trimEnd()}\u2026`:a,l=a.replace(/\s+/g," ").trim(),s=i==="en"?22:18,p=l.length>s?`${l.slice(0,s).trimEnd()}\u2026`:l,d=i==="en"?`Quote: "${p}"`:`\u5F15\u7528\uFF1A\u300C${p}\u300D`,c=r==="user"?i==="en"?"Snippet":"\u5BF9\u8BDD\u7247\u6BB5":i==="en"?"AI reply":"AI \u56DE\u590D",u=typeof t?.now=="number"&&Number.isFinite(t.now)?Math.floor(t.now):Date.now();return{id:t?.id&&t.id.trim().length>0?t.id.trim():`quote-${u}`,kind:"text",label:d,preview:n,meta:c}}function gL(e,t,a="zh"){if(!t||t.length===0)return e;let i=[];for(let l of t){if(!l)continue;let s=String(l.preview??l.label??"").replace(/\r\n/g,`
`).trim();if(!s)continue;let p=s.split(`
`).map(d=>d.length>0?`> ${d}`:">").join(`
`);i.push(p)}if(i.length===0)return e;let o=`${a==="en"?"[Quoted excerpt]":"\u3010\u5F15\u7528\u5BF9\u8BDD\u7247\u6BB5\u3011"}
${i.join(`

`)}`;return e.trim()?`${o}

${e}`:o}function Mv(e){let{selectionRect:t,containerRect:a,viewportWidth:i,viewportHeight:r,popoverWidth:o=176,popoverHeight:n=34,gap:l=8,margin:s=8}=e,p=Math.max(a.left+s,s),d=Math.min(a.right-s,i-s),c=Math.max(a.top+s,s),u=Math.min(a.bottom-s,r-s),v=t.left+t.width/2-o/2,b=Math.min(Math.max(v,p),Math.max(p,d-o)),w=t.top-n-l,h=t.bottom+l,g="above",m=w;w<c&&h+n<=u?(g="below",m=h):w<c&&h+n>u&&(g="below",m=c);let x=Math.min(Math.max(m,c),Math.max(c,u-n));return{left:Math.round(b-a.left),top:Math.round(x-a.top),placement:g}}function Dv(e){return e?e.nodeType===1?e:e.parentElement:null}function xL(e){if(!e||typeof window>"u"||typeof window.getSelection!="function")return null;let t=typeof document<"u"?document.activeElement:null;if(t&&e.contains(t)&&t.matches('input, textarea, select, [contenteditable="true"]'))return null;let a=window.getSelection();if(!a||a.isCollapsed||a.rangeCount===0)return null;let i=a.toString().replace(/\r\n/g,`
`).trim();if(i.length<yd)return null;let r=a.getRangeAt(0);if(!e.contains(r.startContainer)||!e.contains(r.endContainer))return null;let o=Dv(r.startContainer),n=Dv(r.endContainer);if(!o||!n||o.closest(Av)||n.closest(Av)&&(r.endOffset>0||o===n))return null;let l=o.closest(Iv),s=n.closest(Iv);if(!l&&!s)return null;let p=!!o.closest(pf),d=!!n.closest(pf),c=!!o.closest(cf),u=!!n.closest(cf),f=p&&!u||d&&!c?"user":"assistant",v=r.getBoundingClientRect();if(v.width===0&&v.height===0){let b=r.getClientRects();b.length>0&&(v=b[0])}return v.width===0&&v.height===0?null:{text:i,source:f,rect:{left:v.left,top:v.top,right:v.right,bottom:v.bottom,width:v.width,height:v.height}}}async function bL(e){let t=!1,a=globalThis.DSHApp?.system?.copyText;if(typeof a=="function")try{await a(e),t=!0}catch{}let i=typeof navigator<"u"?navigator.clipboard:void 0;if(i&&typeof i.writeText=="function")try{await i.writeText(e),t=!0}catch{}if(!t&&typeof document<"u"&&typeof document.execCommand=="function")try{document.execCommand("copy")}catch{}}function Br(e,t){let a=String(e??"");if(!a)return"";if(a=a.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi,"").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi,"").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*$/gi,"").replace(/<command-message\b[^>]*>[\s\S]*$/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*$/gi,""),t?.unwrapUserWrapper!==!1){let i=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*\n?([\s\S]+)$/.exec(a);i&&i[1].trim().length>0&&(a=i[1])}return a.replace(/\n{3,}/g,`

`).trim()}function jo(e){if(!(e==null||e==="")){if(typeof e=="string")return e;try{return JSON.stringify(e,null,2)}catch{return String(e)}}}function Xv(e,t){if(t)return"error";let a=typeof e=="string"?e.toLowerCase().trim():"";return a==="running"||a==="pending"||a==="in_progress"||a==="executing"?"running":a==="error"||a==="failed"||a==="rejected"?"error":"done"}function Kv(e,t){return rr(e,t)}function bd(e){if(!e)return!1;let t=e.trim();return t.startsWith("{")&&(t.endsWith("}")||/"(?:code|description|script|source)"\s*:/.test(t))}function vL(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let a=e,i=typeof a.name=="string"&&a.name.trim()||typeof a.toolName=="string"&&a.toolName.trim()||typeof a.tool=="string"&&a.tool.trim()||"tool",r=typeof a.id=="string"&&a.id||typeof a.callId=="string"&&a.callId||typeof a.toolCallId=="string"&&a.toolCallId||t,o=a.input??a.args??a.arguments,n=a.output??a.result??a.content??a.error,l=a.durationMs??a.duration_ms??a.elapsedMs,s=typeof l=="number"&&Number.isFinite(l)&&l>=0?l:void 0,p=o!==void 0?jo(o):void 0,d=n!==void 0?jo(n):void 0,c=typeof a.summary=="string"&&a.summary.trim()||Kv(i,o);return{id:r,name:i,...c?{summary:c}:{},...p!==void 0?{input:p}:{},...d!==void 0?{output:d}:{},status:Xv(a.status,!!(a.isError??a.is_error??a.error)),...s!==void 0?{durationMs:s}:{}}}function ff(e,t){if(!Array.isArray(e)||e.length===0)return;let a=[];return e.forEach((i,r)=>{let o=vL(i,`${t}-sub-${r}`);o&&a.push(o)}),a.length>0?a:void 0}function hf(e,t){if(!e||e.length===0)return t;if(!t||t.length===0)return e;let a=new Map,i=[];for(let r of e){let o={...r};a.set(o.id,o),i.push(o)}for(let r of t){let o=a.get(r.id);if(o)o.name==="tool"&&r.name&&r.name!=="tool"&&(o.name=r.name),!o.summary&&r.summary&&(o.summary=r.summary),!o.input&&r.input&&(o.input=r.input),r.output&&!o.output&&(o.output=r.output),o.durationMs===void 0&&r.durationMs!==void 0&&(o.durationMs=r.durationMs),r.status==="error"?o.status="error":o.status!=="error"&&r.status==="done"&&(o.status="done");else{let n={...r};a.set(n.id,n),i.push(n)}}return i}function Tv(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let a=e,i=a.function&&typeof a.function=="object"&&!Array.isArray(a.function)?a.function:null,r=typeof a.name=="string"&&a.name.trim()||typeof a.toolName=="string"&&a.toolName.trim()||typeof i?.name=="string"&&i.name.trim()||"tool",o=typeof a.id=="string"&&a.id||typeof a.callId=="string"&&a.callId||typeof a.toolCallId=="string"&&a.toolCallId||typeof a.tool_call_id=="string"&&a.tool_call_id||t,n=a.input??a.args??a.arguments??i?.arguments,l=a.output??a.result??a.content??a.error,s=a.durationMs??a.duration_ms??a.elapsedMs,p=typeof s=="number"&&Number.isFinite(s)&&s>=0?s:void 0,d=n!==void 0?jo(n):void 0,c=l!==void 0?jo(l):void 0,u=typeof a.code=="string"&&a.code.trim().length>0?a.code.replace(/\r\n/g,`
`):void 0,f=typeof a.summary=="string"&&a.summary.trim()?a.summary.trim():void 0,v=ff(a.subCalls??a.sub_calls??a.ptcSubCalls??a.children,o),b=u,w=f&&!bd(f)?f:void 0;if(Pa(r)==="code"){let h=ll({name:r,summary:f,input:d,code:u});!b&&h.code&&(b=h.code),!w&&h.description&&(w=h.description)}return w||(w=Kv(r,n)),{id:o,name:r,...w?{summary:w}:{},status:Xv(a.status,!!(a.isError??a.is_error??a.error)),...p!==void 0?{durationMs:p}:{},...d!==void 0?{input:d}:{},...c!==void 0?{output:c}:{},...b!==void 0?{code:b}:{},...v?{subCalls:v}:{}}}function yL(e,t){(e.name==="tool"||!e.name)&&t.name&&t.name!=="tool"&&(e.name=t.name),(!e.summary||bd(e.summary))&&t.summary&&!bd(t.summary)&&(e.summary=t.summary),!e.input&&t.input&&(e.input=t.input),!e.output&&t.output&&(e.output=t.output),!e.code&&t.code&&(e.code=t.code),e.durationMs===void 0&&t.durationMs!==void 0&&(e.durationMs=t.durationMs),t.status==="error"?e.status="error":e.status!=="error"&&t.status==="done"&&(e.status="done");let a=hf(e.subCalls,t.subCalls);if(a&&a.length>0&&(e.subCalls=a),Pa(e.name)==="code"){let i=ll(e);!e.code&&i.code&&(e.code=i.code),(!e.summary||bd(e.summary))&&i.description&&(e.summary=i.description)}}function wL(e){if(!Array.isArray(e)||e.length===0)return[];let t=[];return e.forEach((a,i)=>{if(!a||typeof a!="object"||Array.isArray(a))return;let r=a,o=typeof r.content=="string"?r.content.trim():"",n=typeof r.label=="string"&&r.label.trim()?r.label.trim():"";if(!o&&!n)return;let l=Array.isArray(r.tags)?r.tags.filter(s=>typeof s=="string"&&s.trim().length>0):void 0;t.push({id:typeof r.id=="string"&&r.id||`ctx-rec-${i}`,label:n||(l?.[0]??"context"),...l&&l.length>0?{tags:l}:{},content:o})}),t}function Rr(e,t){if(t.length===0)return e;let a=new Set(e.map(r=>`${r.label}::${r.content}`)),i=[...e];for(let r of t){let o=`${r.label}::${r.content}`;a.has(o)||(a.add(o),i.push(r))}return i}function kL(e){if(!Array.isArray(e)||e.length===0)return;let t=[];for(let a of e){if(!a||typeof a!="object"||Array.isArray(a))continue;let i=a,r=i.kind;(r==="svg"||r==="html"||r==="diagram"||r==="chart"||r==="dsh-ui")&&typeof i.content=="string"&&t.push({kind:r,content:i.content,...typeof i.title=="string"?{title:i.title}:{},...typeof i.caption=="string"?{caption:i.caption}:{},...typeof i.aspectRatio=="string"?{aspectRatio:i.aspectRatio}:{},...typeof i.height=="number"?{height:i.height}:{},...typeof i.rawLanguage=="string"?{rawLanguage:i.rawLanguage}:{},...typeof i.closed=="boolean"?{closed:i.closed}:{}})}return t.length>0?t:void 0}function Qv(e){let t=[],a=new Map,i=[];return e.forEach((r,o)=>{if(!r||typeof r!="object")return;let n=typeof r.role=="string"?r.role.toLowerCase().trim():"",l=!!(r.isMeta??r.is_meta??r.meta);if(n==="tool"||n==="tool_result"){let E=typeof r.toolCallId=="string"&&r.toolCallId||typeof r.tool_call_id=="string"&&r.tool_call_id||typeof r.tool_use_id=="string"&&r.tool_use_id||typeof r.callId=="string"&&r.callId||"",G=E?a.get(E):void 0;if(G){let z=jo(r.output??r.content??r.result??r.text);z&&(G.output=z),r.isError||r.is_error||r.error?G.status="error":G.status==="running"&&(G.status="done");let I=r.durationMs??r.duration_ms;typeof I=="number"&&Number.isFinite(I)&&I>=0&&(G.durationMs=I);let D=ff(r.subCalls??r.sub_calls??r.ptcSubCalls,G.id);D&&(G.subCalls=hf(G.subCalls,D))}return}if(n!=="user"&&n!=="assistant"&&n!=="system")return;let s=[],p=[],d=new Set,c=[],u=new Map,f=E=>{let G=E.trim();!G||d.has(G)||(d.add(G),p.push(G))},v=E=>{let G=u.get(E.id);G?yL(G,E):(c.push(E),u.set(E.id,E),a.set(E.id,E))},b=r.reasoningDurationMs??r.reasoning_duration_ms,w=typeof b=="number"&&Number.isFinite(b)&&b>=0?b:void 0,h=typeof r.text=="string"?r.text:"",g=h.trim().length>0;g&&s.push(h),typeof r.content=="string"?!g&&r.content.length>0&&s.push(r.content):Array.isArray(r.content)&&r.content.forEach((E,G)=>{if(typeof E=="string"){!g&&E.length>0&&s.push(E);return}if(!E||typeof E!="object")return;let z=E,I=typeof z.type=="string"?z.type.toLowerCase():"";if(I==="text"||I==="output_text"||I==="input_text")!g&&typeof z.text=="string"&&z.text.length>0&&s.push(z.text);else if(I==="thinking"||I==="reasoning"){let D=typeof z.thinking=="string"&&z.thinking||typeof z.reasoning=="string"&&z.reasoning||typeof z.text=="string"&&z.text||"";D&&f(D);let V=z.durationMs??z.duration_ms;w===void 0&&typeof V=="number"&&Number.isFinite(V)&&V>=0&&(w=V)}else if(I==="tool_use"||I==="tool-call"||I==="tool_call"){let D=Tv(z,`tool-${o}-${G}`);D&&v(D)}else if(I==="tool_result"||I==="tool-result"){let D=typeof z.tool_use_id=="string"&&z.tool_use_id||typeof z.toolCallId=="string"&&z.toolCallId||typeof z.tool_call_id=="string"&&z.tool_call_id||"",V=D?a.get(D):void 0;if(V){let $=jo(z.output??z.content??z.result);$&&(V.output=$),z.is_error||z.isError?V.status="error":V.status==="running"&&(V.status="done");let R=z.durationMs??z.duration_ms;typeof R=="number"&&Number.isFinite(R)&&R>=0&&(V.durationMs=R);let O=ff(z.subCalls??z.sub_calls??z.ptcSubCalls,V.id);O&&(V.subCalls=hf(V.subCalls,O))}}});let m=typeof r.reasoning=="string"&&r.reasoning||typeof r.thinking=="string"&&r.thinking||typeof r.reasoning_content=="string"&&r.reasoning_content||typeof r.reasoningContent=="string"&&r.reasoningContent||"";if(m.trim()){let E=p.join(`

`).trim();m.trim()!==E&&f(m)}let x=r.tools??r.toolCalls??r.tool_calls;Array.isArray(x)&&x.forEach((E,G)=>{let z=Tv(E,`tool-${o}-t${G}`);z&&v(z)});let k=s.join(`
`),L=wL(r.contextInjections??r.context_injections),C=gd(k),A=Rr(L,C),q=Br(k,{unwrapUserWrapper:n==="user"}),U=p.join(`

`).trim()||void 0,K=r.timeline??r.todoTimeline,W=kL(r.visuals),de=typeof r.error=="string"&&r.error.trim()?r.error.trim():void 0,P=!!r.streaming,Z=r.turnDurationMs??r.turn_duration_ms,J=typeof Z=="number"&&Number.isFinite(Z)&&Z>=0?Z:void 0,ee=r.durationMs??r.duration_ms??r.elapsedMs,te=typeof ee=="number"&&Number.isFinite(ee)&&ee>=0?ee:void 0;if(n==="user"||n==="system"){A.length>0&&(i=Rr(i,A));let E=Array.isArray(r.attachments)?r.attachments.filter(D=>!!(D&&typeof D=="object"&&typeof D.label=="string")):void 0;if(l||!q&&(!E||E.length===0))return;let G=r.createdAt??r.created_at??r.timestamp,z=typeof G=="string"||typeof G=="number"?G:void 0,I=typeof r.id=="string"&&r.id||typeof r.messageId=="string"&&r.messageId||`msg-${o}`;t.push({id:I,role:n,text:q,...E&&E.length>0?{attachments:E}:{},...z!==void 0?{createdAt:z}:{},...l?{isMeta:!0}:{}});return}else{let E=Rr(i,A);if(i=[],!q&&!U&&c.length===0&&E.length===0&&!K&&(!W||W.length===0)&&!de&&!P)return;let G=r.createdAt??r.created_at??r.timestamp,z=typeof G=="string"||typeof G=="number"?G:void 0,I=typeof r.id=="string"&&r.id||typeof r.messageId=="string"&&r.messageId||`msg-${o}`;t.push({id:I,role:"assistant",text:q,...z!==void 0?{createdAt:z}:{},...P?{streaming:!0}:{},...c.length>0?{tools:c}:{},...E.length>0?{contextInjections:E}:{},...te!==void 0?{durationMs:te}:{},...J!==void 0?{turnDurationMs:J}:{},...w!==void 0?{reasoningDurationMs:w}:{},...K!=null?{timeline:K}:{},...W?{visuals:W}:{},...de?{error:de}:{},...U?{reasoning:U}:{},...l?{isMeta:!0}:{}});return}}),t}function SL(e){let t=[],a=[],i=[],r=()=>{if(a.length===0)return;let o=a;a=[];let n=o.map(P=>Br(P.text,{unwrapUserWrapper:!1})),l=o.some(P=>!!P.streaming),s=-1;for(let P=n.length-1;P>=0;P-=1)if(n[P].length>0){s=P;break}let p=s>=0&&o.slice(s+1).some(P=>!!(P.tools&&P.tools.length>0)),d=l&&p?-1:s,c=[],u,f,v,b,w,h,g=0,m=0,x=0,k=!1,L=new Set,C=[],A=new Set,q=(P,Z,J)=>{let ee=`${P.label}::${P.content}`;A.has(ee)||(A.add(ee),c.push({id:`${Z}:ctx:${P.id||J}`,kind:"context",item:P}))};i.length>0&&(i.forEach((P,Z)=>{q(P,o[0].id,Z)}),i=[]);let U=P=>{if(P)for(let Z of P){let J=`${Z.kind}::${Z.title??""}::${Z.content}`;L.has(J)||(L.add(J),C.push(Z))}};o.forEach((P,Z)=>{if(P.createdAt!==void 0){v=P.createdAt;let E=typeof P.createdAt=="number"?P.createdAt:Date.parse(P.createdAt);Number.isFinite(E)&&((w===void 0||E<w)&&(w=E),(h===void 0||E>h)&&(h=E))}P.timeline!==void 0&&P.timeline!==null&&(u=P.timeline),P.error&&(f=P.error),typeof P.turnDurationMs=="number"&&Number.isFinite(P.turnDurationMs)&&P.turnDurationMs>=0&&(b=b===void 0?P.turnDurationMs:Math.max(b,P.turnDurationMs)),typeof P.durationMs=="number"&&Number.isFinite(P.durationMs)&&P.durationMs>=0&&(g+=P.durationMs,m+=1),P.contextInjections&&P.contextInjections.length>0&&P.contextInjections.forEach((E,G)=>{q(E,P.id,G)});let J=gd(P.text);J.length>0&&J.forEach((E,G)=>{q(E,`${P.id}:inline`,G)});let ee=P.reasoning?Br(P.reasoning,{unwrapUserWrapper:!1}):"";if(ee){let E=!!(P.tools&&P.tools.length>0);c.push({id:`${P.id}:reasoning`,kind:"reasoning",text:ee,streaming:!!(P.streaming&&!n[Z]&&!E),...typeof P.reasoningDurationMs=="number"&&Number.isFinite(P.reasoningDurationMs)&&P.reasoningDurationMs>=0?{durationMs:P.reasoningDurationMs}:{}})}let te=n[Z];te&&Z!==d&&c.push({id:`${P.id}:thought`,kind:"thought",text:te,createdAt:P.createdAt}),P.tools&&P.tools.length>0&&P.tools.forEach((E,G)=>{typeof E.durationMs=="number"&&Number.isFinite(E.durationMs)&&E.durationMs>=0&&(x+=E.durationMs,k=!0),c.push({id:`${P.id}:tool:${E.id||G}`,kind:"tool",trace:E})}),Z===d&&U(P.visuals)}),o.forEach((P,Z)=>{Z!==d&&U(P.visuals)});let K=d>=0?n[d]:"",W=w!==void 0&&h!==void 0&&h>w?h-w:void 0,de=b!==void 0?b:W!==void 0?W:m>0?g:k?x:void 0;!K&&c.length===0&&u===void 0&&C.length===0&&!f&&!l||t.push({kind:"assistant-turn",id:o[0].id,streaming:l,...f?{error:f}:{},...v!==void 0?{createdAt:v}:{},...de!==void 0?{durationMs:de}:{},workSteps:c,...u!==void 0?{timeline:u}:{},finalText:K,finalVisuals:C,messages:o})};for(let o of e)if(o.role==="user"){let n=Rr(o.contextInjections?[...o.contextInjections]:[],gd(o.text));n.length>0&&(i=Rr(i,n));let l=Br(o.text,{unwrapUserWrapper:!0}),s=!!(o.attachments&&o.attachments.length>0);if(o.isMeta||!l&&!s)continue;r(),t.push({kind:"user",id:o.id,message:o,text:l})}else if(o.role==="system"){let n=Rr(o.contextInjections?[...o.contextInjections]:[],gd(o.text));n.length>0&&(i=Rr(i,n));let l=Br(o.text,{unwrapUserWrapper:!1});if(o.isMeta||!l)continue;r(),t.push({kind:"system",id:o.id,message:o,text:l})}else a.push(o);return r(),t}function Ev(e){return e.status==="running"?!0:!!e.subCalls?.some(t=>t.status==="running")}function LL(e,t,a){let i=Pa(e.name);if(i==="code"){let o=ll(e),n=e.subCalls?[...e.subCalls].reverse().find(s=>s.status==="running"):void 0;if(n){let s=Pa(n.name),p=o.description||rr(n.name,n.summary??n.input);return{label:ir(s,p,!1,t,a),activityKind:s}}let l=o.description||rr(e.name,e.summary??e.input);return{label:ir("code",l,!1,t,a),activityKind:"code"}}let r=rr(e.name,e.summary??e.input);return{label:ir(i,r,!1,t,a),activityKind:i}}function Zv(e){let t=Math.max(0,Math.floor(e)),a=Math.floor(t/60),i=t%60;return`${String(a).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function Yv(e,t,a){if(!e)return{label:ir("thinking",void 0,!1,t,a),activityKind:"thinking",showSubagentPill:!1};let i=Math.max(0,Number(e.activeSubagents)||0),r=e.detail?.trim()||void 0;if(e.phase==="tool"&&e.toolName){let o=Pa(e.toolName),n=rr(e.toolName,r)??r;return{label:ir(o,n,!1,t,a),activityKind:o,showSubagentPill:o!=="subagents"&&i>0}}if(e.phase==="subagent"||i>0){let o=r||(i>0?a==="en"?`${i} active`:`${i} \u4E2A\u5E76\u884C`:void 0);return{label:ir("subagents",o,!1,t,a),activityKind:"subagents",showSubagentPill:!1}}return{label:ir("thinking",void 0,!1,t,a),activityKind:"thinking",showSubagentPill:!1}}function Vo(e){return e>=1e3?`${(e/1e3).toFixed(1)}s`:`${Math.round(e)}ms`}function wd({activity:e,size:t=14}){switch(e){case"context":return(0,y.jsx)(Pv,{size:t});case"thinking":return(0,y.jsx)(zv,{size:t});case"read":case"readImage":case"webFetch":return(0,y.jsx)(Ld,{size:t});case"search":return(0,y.jsx)(Cd,{size:t});case"write":case"edit":return(0,y.jsx)(Hv,{size:t});case"commands":return(0,y.jsx)(Fv,{size:t});case"code":return(0,y.jsx)(jk,{size:t});case"webSearch":return(0,y.jsx)(Wk,{size:t});case"subagents":return(0,y.jsx)(Xk,{size:t});case"plan":return(0,y.jsx)(Kk,{size:t});case"questions":return(0,y.jsx)(gf,{size:t});default:return(0,y.jsx)(Nv,{size:t})}}function $v(e){let t=e.trim();if(t.startsWith("{")&&t.endsWith("}")||t.startsWith("[")&&t.endsWith("]"))try{return JSON.stringify(JSON.parse(t),null,2)}catch{return e}return e}function CL({code:e,locale:t}){let[a,i]=(0,ce.useState)(!1),r=t==="en";return(0,y.jsxs)("div",{className:"dui-md-codewrap dui-l4-code",children:[(0,y.jsxs)("div",{className:"dui-md-codebar",children:[(0,y.jsx)("span",{className:"dui-md-codelang dui-mono",children:"TypeScript"}),(0,y.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":r?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{let n=typeof navigator<"u"?navigator.clipboard:void 0;n&&typeof n.writeText=="function"&&n.writeText(e).then(()=>{i(!0),setTimeout(()=>i(!1),1600)})},children:[a?(0,y.jsx)(zr,{size:12}):(0,y.jsx)(Sd,{size:12}),(0,y.jsx)("span",{children:a?r?"Copied":"\u5DF2\u590D\u5236":r?"Copy":"\u590D\u5236"})]})]}),(0,y.jsx)("pre",{className:"dui-md-pre dui-l4-code-pre",children:(0,y.jsx)("code",{children:e})})]})}function IL({subCall:e,locale:t}){let[a,i]=(0,ce.useState)(e.status==="error"),r=t==="en",o=Pa(e.name),n=sf(e.name,t),l=rr(e.name,e.summary??e.input)??"",s=!!(e.input||e.output),p=e.status==="running";return(0,y.jsxs)("div",{className:"dui-l4-subcall","data-status":e.status||"done","data-open":a?"true":void 0,children:[(0,y.jsxs)("button",{type:"button",className:"dui-l4-subcall-row",disabled:!s,"aria-expanded":s?a:void 0,onClick:()=>s&&i(d=>!d),children:[(0,y.jsxs)("span",{className:"dui-l4-subcall-icon","data-expandable":s?"true":void 0,"aria-hidden":"true",children:[(0,y.jsx)("span",{className:"dui-l4-subcall-icon-default",children:(0,y.jsx)(wd,{activity:o,size:13})}),s&&(0,y.jsx)("span",{className:"dui-l4-subcall-icon-chevron",children:a?(0,y.jsx)(rl,{size:12}):(0,y.jsx)(Pr,{size:12})})]}),(0,y.jsx)("span",{className:"dui-l4-subcall-copy",children:p?(0,y.jsx)(ol,{active:!0,className:"dui-l3-shimmer",children:l?`${n} \xB7 ${l}`:n}):(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("span",{className:"dui-l4-subcall-primary",children:n}),l&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,y.jsx)("span",{className:"dui-l4-subcall-detail",title:l,children:l})]})]})}),(e.status==="error"||e.durationMs!==void 0)&&(0,y.jsxs)("span",{className:"dui-l3-meta dui-num",children:[e.status==="error"&&(0,y.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":r?"Error":"\u5931\u8D25"}),e.durationMs!==void 0&&(0,y.jsx)("span",{className:"dui-l3-dur",children:Vo(e.durationMs)})]})]}),s&&(0,y.jsx)("div",{className:"dui-collapse","data-open":a?"true":void 0,children:(0,y.jsx)("div",{className:"dui-collapse-body",children:(0,y.jsxs)("div",{className:"dui-l4-subcall-body",children:[e.input&&(0,y.jsxs)("div",{className:"dui-l4-section",children:[(0,y.jsx)("div",{className:"dui-l4-section-label",children:r?"Input":"\u8F93\u5165"}),(0,y.jsx)("pre",{className:"dui-l4-pre",children:(0,y.jsx)("code",{children:$v(e.input)})})]}),e.output&&(0,y.jsxs)("div",{className:"dui-l4-section",children:[(0,y.jsx)("div",{className:"dui-l4-section-label",children:r?"Output":"\u8F93\u51FA"}),(0,y.jsx)("pre",{className:"dui-l4-pre",children:(0,y.jsx)("code",{children:e.output})})]})]})})})]})}function AL({step:e,locale:t,renderMath:a,renderVisualBlock:i,onCitationClick:r,resolveImageUrl:o}){let n=e.kind==="tool"&&e.trace.status==="error",[l,s]=(0,ce.useState)(n),p=t==="en",d,c="",u="",f=!1,v,b,w=!1,h=e.kind==="tool"&&Pa(e.trace.name)==="code",g=h?ll(e.trace):null,m=e.kind==="tool"&&e.trace.subCalls?e.trace.subCalls:[],x=m.some(L=>L.status==="running");if(e.kind==="context")d=(0,y.jsx)(Pv,{size:14}),c=p?"Context injection":"\u4E0A\u4E0B\u6587\u6CE8\u5165",u=e.item.label,w=!!(e.item.content||e.item.tags&&e.item.tags.length>0);else if(e.kind==="reasoning"){let L=!!e.streaming;d=(0,y.jsx)(zv,{size:14,className:L?"dui-thinking-pulse":void 0}),c=L?p?"Thinking":"\u601D\u8003\u4E2D":p?"Thinking":"\u601D\u8003",f=L,b=e.durationMs,w=e.text.trim().length>0}else if(e.kind==="thought"){d=(0,y.jsx)(gf,{size:14}),c=p?"Intermediate analysis":"\u4E2D\u95F4\u5206\u6790";let L=e.text.replace(/\s+/g," ").trim();u=L.length>56?`${L.slice(0,55)}\u2026`:L,w=e.text.trim().length>0}else if(h&&g)d=(0,y.jsx)(wd,{activity:"code",size:14}),c=sf(e.trace.name,t),u=g.description||rr(e.trace.name,e.trace.summary??e.trace.input)||"",f=e.trace.status==="running"||x,v=e.trace.status||"done",b=e.trace.durationMs,w=!!(g.code||e.trace.input||e.trace.output||m.length>0);else{let L=Pa(e.trace.name);d=(0,y.jsx)(wd,{activity:L,size:14}),c=sf(e.trace.name,t),u=rr(e.trace.name,e.trace.summary??e.trace.input)??"",f=e.trace.status==="running",v=e.trace.status||"done",b=e.trace.durationMs,w=!!(e.trace.input||e.trace.output)}let k=m.length===1?m[0].name:m.length>1?p?`${m.length} calls`:`${m.length} \u6B21\u8C03\u7528`:"";return(0,y.jsxs)("div",{className:"dui-l3-step","data-kind":e.kind,"data-ptc":h?"true":void 0,"data-status":v,"data-open":l?"true":void 0,children:[(0,y.jsxs)("button",{type:"button",className:"dui-l3-row",disabled:!w,"aria-expanded":w?l:void 0,onClick:()=>w&&s(L=>!L),children:[(0,y.jsxs)("span",{className:"dui-l3-icon-slot","data-expandable":w?"true":void 0,"aria-hidden":"true",children:[(0,y.jsx)("span",{className:"dui-l3-icon-default",children:d}),w&&(0,y.jsx)("span",{className:"dui-l3-icon-chevron",children:l?(0,y.jsx)(rl,{size:13}):(0,y.jsx)(Pr,{size:13})})]}),(0,y.jsx)("span",{className:"dui-l3-copy",children:f?(0,y.jsx)(ol,{active:!0,className:"dui-l3-shimmer",children:u?`${c} \xB7 ${u}`:c}):(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("span",{className:"dui-l3-primary",children:c}),u&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,y.jsx)("span",{className:"dui-l3-detail",title:u,children:u})]})]})}),(k||v==="error"||b!==void 0)&&(0,y.jsxs)("span",{className:"dui-l3-meta dui-num",children:[k&&(0,y.jsx)("span",{className:"dui-pill dui-l3-subcalls-pill","data-running":x?"true":void 0,children:x?(0,y.jsx)(ol,{active:!0,children:k}):k}),v==="error"&&(0,y.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":p?"Error":"\u5931\u8D25"}),b!==void 0&&(0,y.jsx)("span",{className:"dui-l3-dur",children:Vo(b)})]})]}),w&&(0,y.jsx)("div",{className:"dui-collapse","data-open":l?"true":void 0,children:(0,y.jsx)("div",{className:"dui-collapse-body",children:(0,y.jsxs)("div",{className:"dui-l4-well","data-kind":e.kind,"data-ptc":h?"true":void 0,children:[e.kind==="context"&&(0,y.jsxs)(y.Fragment,{children:[e.item.tags&&e.item.tags.length>0&&(0,y.jsx)("div",{className:"dui-l4-tags",children:e.item.tags.map(L=>(0,y.jsxs)("span",{className:"dui-l4-tag",children:[(0,y.jsx)("span",{className:"dui-l4-tag-name",children:L}),(0,y.jsx)("span",{className:"dui-l4-tag-status",children:p?"loaded":"\u5DF2\u8F7D\u5165"})]},L))}),e.item.content&&(0,y.jsx)("pre",{className:"dui-l4-pre",children:e.item.content})]}),e.kind==="reasoning"&&(0,y.jsx)("div",{className:"dui-l4-reasoning-prose",children:(0,y.jsx)(Nr,{text:e.text,locale:t,streaming:!!e.streaming,renderMath:a,renderVisualBlock:i,onCitationClick:r,resolveImageUrl:o})}),e.kind==="thought"&&(0,y.jsx)(Nr,{text:e.text,locale:t,renderMath:a,renderVisualBlock:i,onCitationClick:r,resolveImageUrl:o}),e.kind==="tool"&&h&&g&&(0,y.jsxs)("div",{className:"dui-l4-ptc",children:[typeof e.trace.durationMs=="number"&&(0,y.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,y.jsx)("span",{className:"dui-pill",children:p?`Duration ${Vo(e.trace.durationMs)}`:`\u8017\u65F6 ${Vo(e.trace.durationMs)}`})}),g.code?(0,y.jsx)(CL,{code:g.code,locale:t}):e.trace.input?(0,y.jsxs)("div",{className:"dui-l4-section",children:[(0,y.jsx)("div",{className:"dui-l4-section-label",children:p?"Input":"\u8F93\u5165"}),(0,y.jsx)("pre",{className:"dui-l4-pre",children:(0,y.jsx)("code",{children:e.trace.input})})]}):null,m.length>0&&(0,y.jsxs)("div",{className:"dui-l4-section",children:[(0,y.jsx)("div",{className:"dui-l4-section-label",children:p?`Sub-calls (${m.length})`:`\u5DE5\u5177\u8C03\u7528 (${m.length})`}),(0,y.jsx)("div",{className:"dui-l4-subcalls",children:m.map(L=>(0,y.jsx)(IL,{subCall:L,locale:t},L.id))})]}),e.trace.output&&(0,y.jsxs)("div",{className:"dui-l4-section",children:[(0,y.jsx)("div",{className:"dui-l4-section-label",children:p?"Output":"\u8F93\u51FA"}),(0,y.jsx)("pre",{className:"dui-l4-pre",children:(0,y.jsx)("code",{children:e.trace.output})})]})]}),e.kind==="tool"&&!h&&(0,y.jsxs)("div",{className:"dui-l4-tool",children:[typeof e.trace.durationMs=="number"&&(0,y.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,y.jsx)("span",{className:"dui-pill",children:p?`Duration ${Vo(e.trace.durationMs)}`:`\u8017\u65F6 ${Vo(e.trace.durationMs)}`})}),e.trace.input&&(0,y.jsxs)("div",{className:"dui-l4-section",children:[(0,y.jsx)("div",{className:"dui-l4-section-label",children:p?"Input":"\u8F93\u5165"}),(0,y.jsx)("pre",{className:"dui-l4-pre",children:(0,y.jsx)("code",{children:$v(e.trace.input)})})]}),e.trace.output&&(0,y.jsxs)("div",{className:"dui-l4-section",children:[(0,y.jsx)("div",{className:"dui-l4-section-label",children:p?"Output":"\u8F93\u51FA"}),(0,y.jsx)("pre",{className:"dui-l4-pre",children:(0,y.jsx)("code",{children:e.trace.output})})]})]})]})})})]})}function mf({steps:e,live:t,desiredLiveTitle:a,liveActivityKind:i="thinking",subagentCount:r=0,elapsedSec:o=0,recentAction:n,defaultOpen:l,locale:s,renderMath:p,renderVisualBlock:d,onCitationClick:c,resolveImageUrl:u}){let[f,v]=(0,ce.useState)(l);(0,ce.useEffect)(()=>{l&&v(!0)},[l]);let b=(0,ce.useMemo)(()=>e.filter(k=>k.kind==="tool").map(k=>k.trace),[e]),w=(0,ce.useMemo)(()=>qv(b,s),[b,s]),h=(0,ce.useMemo)(()=>ir("thinking",void 0,!1,b,s),[b,s]),g=US(a||h,t,500),m=e.length>0,x=m&&f;return(0,y.jsxs)("div",{className:"dui-l2-group","data-live":t?"true":void 0,"data-open":x?"true":void 0,children:[(0,y.jsxs)("button",{type:"button",className:"dui-l2-toggle",disabled:!m,"aria-expanded":m?x:void 0,onClick:()=>m&&v(k=>!k),children:[(0,y.jsx)("span",{className:"dui-l2-icon-slot","data-live-swap":t&&m?"true":void 0,"aria-hidden":"true",children:t?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("span",{className:"dui-l2-icon-live",children:(0,y.jsx)(wd,{activity:i,size:14})}),m&&(0,y.jsx)("span",{className:"dui-l2-icon-hover",children:x?(0,y.jsx)(rl,{size:13}):(0,y.jsx)(Pr,{size:13})})]}):(0,y.jsx)("span",{className:"dui-l2-chevron",children:x?(0,y.jsx)(rl,{size:13}):(0,y.jsx)(Pr,{size:13})})}),(0,y.jsx)("span",{className:"dui-l2-title-wrap",children:t?(0,y.jsx)(ol,{active:!0,className:"dui-l2-shimmer",children:g}):(0,y.jsx)("span",{className:"dui-l2-label",children:w})}),t&&r>0&&(0,y.jsx)("span",{className:"dui-pill dui-num","data-tone":"accent",children:s==="en"?`${r} subagents`:`${r} \u4E2A\u5B50\u4EE3\u7406`}),t&&o>0&&(0,y.jsx)("span",{className:"dui-l2-timer dui-num",children:Zv(o)})]}),t&&n&&e.length===0&&(0,y.jsx)("div",{className:"dui-l2-recent",title:n,children:s==="en"?`Recent: ${n}`:`\u6700\u8FD1\u6B65\u9AA4\uFF1A${n}`}),x&&(0,y.jsx)("div",{className:"dui-l3-list",children:e.map(k=>(0,y.jsx)(AL,{step:k,locale:s,renderMath:p,renderVisualBlock:d,onCitationClick:c,resolveImageUrl:u},k.id))})]})}function rf({liveActivity:e,elapsedSec:t,locale:a}){let i=Yv(e,[],a),r=Math.max(0,Number(e?.activeSubagents)||0),o=e?.recentActions&&e.recentActions.length>0?e.recentActions[e.recentActions.length-1]:void 0;return(0,y.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,y.jsx)(mf,{steps:[],live:!0,desiredLiveTitle:i.label,liveActivityKind:i.activityKind,subagentCount:i.showSubagentPill?r:0,elapsedSec:t,recentAction:o,defaultOpen:!1,locale:a})})}function ML({turn:e,locale:t,foldCompletedTurns:a,collapsedReplyMode:i,timelineAutoCollapse:r,liveActivity:o,elapsedSec:n,renderMath:l,renderVisualBlock:s,onCitationClick:p,resolveImageUrl:d}){let[c,u]=(0,ce.useState)(()=>e.streaming||!a);(0,ce.useEffect)(()=>{e.streaming?u(!0):u(!a)},[a,e.streaming]);let f=e.workSteps.length>0,v=(0,ce.useMemo)(()=>{if(!e.streaming)return null;let x=[],k=null;for(let C of e.workSteps)C.kind==="tool"&&(Ev(C.trace)?k=C.trace:x.push(C.trace));if(k){let C=LL(k,x,t);return{label:C.label,activityKind:C.activityKind,showSubagentPill:!1}}let L=[];for(let C of x){if(C.subCalls&&C.subCalls.length>0)for(let A of C.subCalls)L.push(A.name);L.push(C.name)}return Yv(o,L,t)},[e.streaming,e.workSteps,o,t]),b=(0,ce.useMemo)(()=>FS({durationMs:e.durationMs,error:e.error,locale:t}),[e.durationMs,e.error,t]),w=Math.max(0,Number(o?.activeSubagents)||0),h=!c&&!e.streaming&&i==="all"?e.workSteps.filter(x=>x.kind==="thought"):[],g=(0,ce.useMemo)(()=>e.workSteps.some(x=>x.kind==="tool"&&Ev(x.trace)),[e.workSteps]),m=e.streaming&&e.finalText.trim().length>0&&!g;return(0,y.jsxs)("div",{className:"dui-ai-turn","data-streaming":e.streaming?"true":void 0,children:[e.streaming&&!m?(0,y.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,y.jsx)(mf,{steps:e.workSteps,live:!0,desiredLiveTitle:v?.label,liveActivityKind:v?.activityKind??"thinking",subagentCount:v?.showSubagentPill?w:0,elapsedSec:n,defaultOpen:!a,locale:t,renderMath:l,renderVisualBlock:s,onCitationClick:p,resolveImageUrl:d})}):f?(0,y.jsxs)("div",{className:"dui-l1-turn-process","data-open":c?"true":void 0,children:[(0,y.jsxs)("button",{type:"button",className:"dui-l1-toggle","aria-expanded":c,onClick:()=>u(x=>!x),children:[(0,y.jsx)("span",{className:"dui-l1-label dui-num",children:b}),(0,y.jsx)("span",{className:"dui-l1-chevron","aria-hidden":"true",children:c?(0,y.jsx)(rl,{size:13}):(0,y.jsx)(Pr,{size:13})})]}),c&&(0,y.jsx)("div",{className:"dui-l1-body",children:(0,y.jsx)(mf,{steps:e.workSteps,live:!1,defaultOpen:!0,locale:t,renderMath:l,renderVisualBlock:s,onCitationClick:p,resolveImageUrl:d})})]}):null,h.map(x=>(0,y.jsx)("div",{className:"dui-step-thought-inline",children:(0,y.jsx)(Nr,{text:x.text,locale:t,renderMath:l,renderVisualBlock:s,onCitationClick:p,resolveImageUrl:d})},x.id)),e.timeline!==void 0&&e.timeline!==null&&(0,y.jsx)(Ad,{timeline:e.timeline,running:e.streaming,locale:t,collapsible:!0,autoCollapseOnComplete:r,defaultCollapsed:r&&!e.streaming,suppressEmptyWorkingPill:!0}),e.finalText.trim().length>0&&(0,y.jsx)("div",{className:"dui-turn-final",children:(0,y.jsx)(Nr,{text:e.finalText,locale:t,streaming:e.streaming,renderMath:l,renderVisualBlock:s,onCitationClick:p,resolveImageUrl:d})}),e.finalVisuals.length>0&&(0,y.jsx)("div",{className:"dui-turn-visuals",children:e.finalVisuals.map((x,k)=>s?(0,y.jsx)("div",{className:"dui-md-visual",children:s(x,k)},k):(0,y.jsx)(Nr,{text:`\`\`\`${x.kind==="dsh-ui"?"dsh-ui":`visual-${x.kind}`}
${x.content}
\`\`\``,locale:t,streaming:e.streaming},k))}),e.error&&(0,y.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:e.error})]})}function Jv({mode:e,locale:t="zh",compactMode:a=!1,className:i,stepDisplayMode:r="concise",foldCompletedTurns:o,collapsedReplyMode:n="final-only",timelineAutoCollapse:l=!0,showHeader:s,threadTitle:p,scopeLabel:d,sessions:c,activeSessionId:u,onSelectSession:f,onNewSession:v,onDeleteSession:b,onRenameSession:w,onTogglePinSession:h,historyScopeFilters:g,activeHistoryScopeFilter:m,onHistoryScopeFilterChange:x,headerActions:k,messages:L,emptyTitle:C,emptyDescription:A,emptyState:q,quickPrompts:U,renderMath:K,renderVisualBlock:W,onCitationClick:de,resolveImageUrl:P,appName:Z,initialPrompt:J,lastAssistantText:ee,fallbackNarrative:te,liveActivity:E,timeline:G,customTimelineNode:z,approvalNode:I,askNode:D,isCompleted:V=!1,launching:$=!1,onLaunchBuiltApp:R,onOpenAppDetail:O,completionTitle:Q,completionDescription:ne,isRunning:ue=!1,queuedCount:ke=0,elapsedSec:De=0,lastError:M=null,notice:X=null,contextChips:T,onRemoveContextChip:S,onAddContextChip:H,enableSelectionQuote:Y,showComposer:oe=!0,inputValue:Oe,defaultInputValue:nt="",onInputChange:it,onSend:Ht,onStop:Si,supportSteerQueue:Or=!0,sending:Te=!1,stopping:Ue=!1,placeholder:It,showVoice:ea=!0,voiceProps:ye,showModelSelector:ma=!1,model:ta,modelCatalog:ri,loadModelCatalog:Ur,onModelChange:vl,modelDisabled:ie=!1,showAddButton:Ot,addButtonLabel:qr,onAddClick:_0,composerLeading:G0,composerTrailing:V0,triggers:j0,triggerPlacement:W0="above"}){let yl=e??(Array.isArray(L)?"chat":"build"),X0=o!==void 0?o:r!=="detailed",oi=Y!==void 0?Y:!!(oe||H),[_r,Nd]=(0,ce.useState)(!1),[Df,Tf]=(0,ce.useState)(null),[Pd,zd]=(0,ce.useState)(!1),[Ha,Fd]=(0,ce.useState)([]),[pt,ga]=(0,ce.useState)(null),wl=(0,ce.useRef)(null),or=(0,ce.useRef)(null),Ef=(0,ce.useRef)(null),Li=(0,ce.useRef)(null),kl=(0,ce.useRef)(null),Sl=(0,ce.useRef)(null),Hd=(0,ce.useRef)(null),Bf=(0,ce.useRef)(!1),Od=(0,ce.useRef)(!1),Rf=(0,ce.useRef)(0),Ud=(0,ce.useRef)({scrollTop:0,scrollLeft:0,winY:0,winX:0}),qd=(0,ce.useCallback)((j=!1)=>{let fe=or.current;fe&&(j&&typeof fe.scrollTo=="function"?fe.scrollTo({top:fe.scrollHeight,behavior:"smooth"}):fe.scrollTop=fe.scrollHeight,zd(!1))},[]);(0,ce.useEffect)(()=>{let j=!!D;j&&!Bf.current&&window.requestAnimationFrame(()=>qd(!1)),Bf.current=j},[D,qd]);let Gr=Array.isArray(L)&&L.length>0,Zo=(0,ce.useMemo)(()=>Gr?SL(L):[],[Gr,L]),Ll=!Gr&&!ue&&!V&&!ee&&!!q,K0=(0,ce.useMemo)(()=>{if(Gr&&L){let j=L[L.length-1];return`${L.length}:${j?.id??""}:${j?.text.length??0}:${j?.tools?.length??0}:${ue}:${V}`}return`${(ee??"").length}:${ue}:${V}:${Ll}`},[Gr,L,ee,ue,V,Ll]);(0,ce.useEffect)(()=>{if(Ll){window.requestAnimationFrame(()=>{let j=or.current;j&&(j.scrollTop=0)});return}Pd||window.requestAnimationFrame(()=>{let j=or.current;j&&(j.scrollTop=j.scrollHeight)})},[K0,Pd,Ll]);let _d=(0,ce.useCallback)(()=>{if(typeof window>"u")return;let j=Sl.current;if(!j)return;let fe=j.getBoundingClientRect(),he=fL({triggerRect:{left:fe.left,right:fe.right,top:fe.top,bottom:fe.bottom},viewportWidth:window.innerWidth,viewportHeight:window.innerHeight});Tf({position:"fixed",top:`${he.top}px`,left:`${he.left}px`,width:`${he.width}px`,maxHeight:`${he.maxHeight}px`})},[]);(0,ce.useLayoutEffect)(()=>{if(!_r){Tf(null);return}_d();let j=()=>_d();return window.addEventListener("resize",j),window.addEventListener("scroll",j,!0),()=>{window.removeEventListener("resize",j),window.removeEventListener("scroll",j,!0)}},[_r,_d]),(0,ce.useEffect)(()=>{if(!_r)return;let j=fe=>{let he=fe.target;Sl.current&&he&&Sl.current.contains(he)||Hd.current&&he&&Hd.current.contains(he)||Nd(!1)};return document.addEventListener("mousedown",j),()=>{document.removeEventListener("mousedown",j)}},[_r]);let Q0=()=>{let j=or.current;if(!j)return;let fe=j.scrollHeight-j.scrollTop-j.clientHeight;if(zd(fe>72),pt){let he=Ud.current;(Math.abs(j.scrollTop-he.scrollTop)>=fd||Math.abs(j.scrollLeft-he.scrollLeft)>=fd)&&ga(null)}},Gd=(0,ce.useCallback)(()=>{if(!oi)return;let j=xL(Ef.current),fe=wl.current;if(!j||!fe){ga(null);return}let he=fe.getBoundingClientRect(),gt=Li.current?.offsetWidth||(t==="en"?190:176),aa=Li.current?.offsetHeight||34,Ze=Mv({selectionRect:j.rect,containerRect:{left:he.left,top:he.top,right:he.right,bottom:he.bottom,width:he.width,height:he.height},viewportWidth:typeof window<"u"?window.innerWidth:he.width,viewportHeight:typeof window<"u"?window.innerHeight:he.height,popoverWidth:gt,popoverHeight:aa});Ud.current={scrollTop:or.current?.scrollTop??0,scrollLeft:or.current?.scrollLeft??0,winY:typeof window<"u"?window.scrollY:0,winX:typeof window<"u"?window.scrollX:0},ga({text:j.text,source:j.source,selectionRect:j.rect,left:Ze.left,top:Ze.top,placement:Ze.placement})},[t,oi]);(0,ce.useEffect)(()=>{oi||ga(null)},[oi]),(0,ce.useEffect)(()=>{if(!oi)return;let j=()=>{Od.current&&(Od.current=!1,window.requestAnimationFrame(()=>{Gd()}))};return document.addEventListener("mouseup",j),()=>{document.removeEventListener("mouseup",j)}},[Gd,oi]),(0,ce.useEffect)(()=>{if(!pt||!Li.current||!wl.current)return;let j=Li.current.offsetWidth,fe=Li.current.offsetHeight;if(j<=0||fe<=0)return;let he=wl.current.getBoundingClientRect(),gt=Mv({selectionRect:pt.selectionRect,containerRect:{left:he.left,top:he.top,right:he.right,bottom:he.bottom,width:he.width,height:he.height},viewportWidth:typeof window<"u"?window.innerWidth:he.width,viewportHeight:typeof window<"u"?window.innerHeight:he.height,popoverWidth:j,popoverHeight:fe});(Math.abs(gt.left-pt.left)>1||Math.abs(gt.top-pt.top)>1||gt.placement!==pt.placement)&&ga(aa=>aa?{...aa,left:gt.left,top:gt.top,placement:gt.placement}:null)},[pt]),(0,ce.useEffect)(()=>{if(!pt)return;let j=Ze=>{Li.current&&Li.current.contains(Ze.target)||ga(null)},fe=Ze=>{Ze.key==="Escape"&&ga(null)},he=()=>{let Ze=typeof window<"u"?window.getSelection?.():null;(!Ze||Ze.isCollapsed||Ze.toString().trim().length<yd)&&ga(null)},gt=()=>{let Ze=Ud.current;(Math.abs(window.scrollY-Ze.winY)>=fd||Math.abs(window.scrollX-Ze.winX)>=fd)&&ga(null)},aa=()=>{ga(null)};return document.addEventListener("mousedown",j),document.addEventListener("keydown",fe),document.addEventListener("selectionchange",he),window.addEventListener("scroll",gt,{passive:!0}),window.addEventListener("resize",aa),()=>{document.removeEventListener("mousedown",j),document.removeEventListener("keydown",fe),document.removeEventListener("selectionchange",he),window.removeEventListener("scroll",gt),window.removeEventListener("resize",aa)}},[pt]);let Nf=(0,ce.useCallback)(()=>{let j=()=>{let fe=kl.current;if(!fe||fe.disabled)return;fe.focus();let he=fe.value.length;try{fe.setSelectionRange(he,he)}catch{}};j(),typeof window<"u"&&typeof window.requestAnimationFrame=="function"&&window.requestAnimationFrame(()=>{kl.current&&typeof document<"u"&&document.activeElement!==kl.current&&j()})},[]),Z0=(0,ce.useCallback)(()=>{if(!pt)return;let j=pt.text;ga(null),bL(j)},[pt]),Y0=(0,ce.useCallback)(()=>{if(!pt)return;let j=Date.now();Rf.current+=1;let fe=mL(pt.text,{source:pt.source,locale:t,now:j});if(ga(null),typeof window<"u")try{window.getSelection?.()?.removeAllRanges()}catch{}fe&&(H?H(fe):Fd(he=>{if(he.some(aa=>aa.preview===fe.preview))return he;let gt=he.some(aa=>aa.id===fe.id)?`${fe.id}-${Rf.current}`:fe.id;return[...he,gt===fe.id?fe:{...fe,id:gt}]}),Nf())},[Nf,t,H,pt]),$0=(0,ce.useMemo)(()=>Ha.length===0?T:!T||T.length===0?Ha:[...T,...Ha],[T,Ha]),J0=(0,ce.useCallback)(j=>{if(Ha.some(fe=>fe.id===j)){Fd(fe=>fe.filter(he=>he.id!==j));return}S?.(j)},[Ha,S]),e1=s!==void 0?s:!!(p||d||c&&c.length>0||v||f||k),t1=(0,ce.useMemo)(()=>c?.find(j=>j.id===u||j.active),[c,u]),Yo=(0,ce.useMemo)(()=>c?c.filter(j=>!!j.running).length:0,[c]),Vr=(0,ce.useMemo)(()=>c?c.filter(j=>!!j.unread).length:0,[c]),a1=yl==="build"?Z||(t==="en"?"Build session":"\u6784\u5EFA\u4F1A\u8BDD"):t==="en"?"New conversation":"\u65B0\u5BF9\u8BDD",Pf=xd(p||t1?.title||"",a1),Vd=ue&&!D&&!I,zf=Br(ee??"",{unwrapUserWrapper:!1}),Ff=J?Br(J,{unwrapUserWrapper:!0}):"",i1=(0,ce.useCallback)((j,fe)=>{if(Ht){if(zd(!1),!H&&Ha.length>0){let he=gL(j,Ha,t);return Fd([]),Ht(he,fe)}return Ht(j,fe)}},[Ha,t,H,Ht]),jd=Zo.length>0?Zo[Zo.length-1]:null,r1=jd!==null&&jd.kind==="assistant-turn"&&jd.streaming,Hf=()=>!V||!R?null:(0,y.jsx)("div",{className:"dui-tray",children:(0,y.jsxs)("div",{className:"dui-tray-inner dui-completion-inner",children:[(0,y.jsxs)("div",{className:"dui-completion-left",children:[(0,y.jsx)("span",{className:"dui-completion-icon","aria-hidden":"true",children:(0,y.jsx)(zr,{size:15})}),(0,y.jsxs)("div",{className:"dui-completion-copy",children:[(0,y.jsx)("h2",{className:"dui-completion-title",children:Q||Z||(t==="en"?"Ready to launch":"\u6784\u5EFA\u5B8C\u6210")}),(0,y.jsx)("p",{className:"dui-completion-desc",children:ne||(t==="en"?"Your app is built and ready to open.":"\u5E94\u7528\u5DF2\u5B8C\u6210\u6784\u5EFA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002")})]})]}),(0,y.jsxs)("div",{className:"dui-completion-actions",children:[(0,y.jsxs)("button",{type:"button",className:"dui-btn dui-btn-primary",disabled:$,onClick:R,children:[(0,y.jsx)(qk,{size:11}),(0,y.jsx)("span",{children:$?t==="en"?"Opening\u2026":"\u6B63\u5728\u6253\u5F00\u2026":t==="en"?"Open app":"\u7ACB\u5373\u6253\u5F00"})]}),O&&(0,y.jsx)("button",{type:"button",className:"dui-btn dui-btn-subtle",onClick:O,children:t==="en"?"Details":"\u67E5\u770B\u8BE6\u60C5"})]})]})}),Wd=()=>z||(G!=null?(0,y.jsx)(Ad,{timeline:G,running:ue,locale:t,collapsible:l,autoCollapseOnComplete:l,defaultCollapsed:l&&!ue,suppressEmptyWorkingPill:!0}):null);return(0,y.jsxs)("div",{className:["dui-root","dui-agent-view",a?"dui-agent-view-compact":"",i||""].filter(Boolean).join(" "),"data-mode":yl,children:[e1&&(0,y.jsxs)("header",{className:"dui-agent-header",children:[(0,y.jsxs)("div",{className:"dui-agent-header-left",children:[(0,y.jsx)("span",{className:"dui-agent-thread-title",title:Pf,children:Pf}),d&&(0,y.jsx)("span",{className:"dui-pill dui-scope-pill",title:d,children:d})]}),(0,y.jsxs)("div",{className:"dui-agent-header-right",children:[k,(c!==void 0||f)&&(0,y.jsxs)("div",{ref:Sl,className:"dui-history-anchor",children:[(0,y.jsxs)("button",{type:"button",className:"dui-btn dui-btn-sm dui-btn-ghost dui-history-trigger","data-has-running":Yo>0?"true":void 0,"data-has-unread":Vr>0?"true":void 0,"aria-haspopup":"dialog","aria-expanded":_r,title:t==="en"?"History":"\u5386\u53F2\u5BF9\u8BDD",onClick:()=>Nd(j=>!j),children:[(0,y.jsx)(Ok,{size:13}),(0,y.jsx)("span",{className:"dui-history-trigger-label",children:t==="en"?"History":"\u5386\u53F2\u5BF9\u8BDD"}),Yo>0&&(0,y.jsxs)("span",{className:"dui-history-live-badge dui-num",children:[(0,y.jsx)(Na,{size:10}),(0,y.jsx)("span",{children:t==="en"?`${Yo} running`:`${Yo} \u8FD0\u884C\u4E2D`})]}),Vr>0&&(0,y.jsxs)("span",{className:"dui-history-unread-badge dui-num","aria-label":t==="en"?`${Vr} unread`:`${Vr} \u6761\u672A\u8BFB`,children:[(0,y.jsx)("span",{className:"dui-history-unread-dot","aria-hidden":"true"}),(0,y.jsx)("span",{children:Vr})]}),Yo===0&&Vr===0&&c&&c.length>0&&(0,y.jsx)("span",{className:"dui-history-count dui-num",children:c.length}),(0,y.jsx)(Pr,{size:11})]}),_r&&(()=>{let j=(0,y.jsx)("div",{ref:Hd,className:Df?"dui-root dui-history-drawer dui-history-drawer-portaled":"dui-history-drawer",style:Df??void 0,children:(0,y.jsx)(sL,{sessions:c??[],activeSessionId:u,locale:t,scopeFilters:g,activeScopeFilter:m,onScopeFilterChange:x,onSelectSession:f,onNewSession:v,onDeleteSession:b,onRenameSession:w,onTogglePinSession:h,onClose:()=>Nd(!1)})});return typeof document<"u"&&document.body?(0,Bv.createPortal)(j,document.body):j})()]}),v&&(0,y.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-sm","aria-label":t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",title:t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",onClick:v,children:(0,y.jsx)(vd,{size:14})})]})]}),(0,y.jsxs)("div",{ref:wl,className:"dui-stream-stage",children:[(0,y.jsx)("div",{ref:or,className:"dui-stream-scroll",onScroll:Q0,children:(0,y.jsxs)("div",{ref:Ef,className:"dui-stream",onMouseDown:oi?()=>{Od.current=!0}:void 0,onKeyUp:oi?j=>{(j.shiftKey||j.key==="a"||j.key==="A")&&window.requestAnimationFrame(()=>Gd())}:void 0,children:[M&&(0,y.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:M}),X&&(0,y.jsx)("p",{className:"dui-notice","data-kind":X.kind,role:X.kind==="error"?"alert":"status",children:X.text}),Gr?(0,y.jsxs)("div",{className:"dui-chat-messages",children:[Zo.map((j,fe)=>{if(j.kind==="user"){let gt=j.message.attachments,aa=!!(gt&&gt.length>0);return(0,y.jsx)("div",{className:"dui-user-row",children:(0,y.jsxs)("div",{className:"dui-user-bubble",children:[aa&&gt&&(0,y.jsx)("div",{className:"dui-user-attachments",role:"list","aria-label":t==="en"?"Message attachments":"\u6D88\u606F\u9644\u4EF6",children:gt.map(Ze=>(0,y.jsxs)("span",{className:"dui-user-attachment-chip","data-kind":Ze.kind||"text",role:"listitem",title:Ze.preview||Ze.label,children:[Ze.imageUrl?(0,y.jsx)("img",{className:"dui-context-chip-thumb",src:Ze.imageUrl,alt:""}):Ze.kind==="image"||Ze.kind==="region"?(0,y.jsx)(al,{size:11,className:"dui-context-chip-icon"}):(0,y.jsx)(Ld,{size:11,className:"dui-context-chip-icon"}),(0,y.jsx)("span",{className:"dui-context-chip-label",children:Ze.label}),Ze.meta&&(0,y.jsx)("span",{className:"dui-context-chip-meta dui-num",children:Ze.meta})]},Ze.id))}),j.text&&(0,y.jsx)("div",{className:"dui-user-bubble-text",children:j.text})]})},j.id)}if(j.kind==="system")return(0,y.jsx)("div",{className:"dui-system-note",role:"note",children:j.text},j.id);let he=fe===Zo.length-1;return(0,y.jsx)(ML,{turn:j,locale:t,foldCompletedTurns:X0,collapsedReplyMode:n,timelineAutoCollapse:l,liveActivity:he?E:void 0,elapsedSec:he?De:void 0,renderMath:K,renderVisualBlock:W,onCitationClick:de,resolveImageUrl:P},j.id)}),Vd&&!r1&&(0,y.jsx)(rf,{liveActivity:E,elapsedSec:De,locale:t}),I,D||(0,y.jsxs)(y.Fragment,{children:[Wd(),Hf()]})]}):yl==="build"?(0,y.jsxs)(y.Fragment,{children:[Ff&&(0,y.jsx)("div",{className:"dui-user-row",children:(0,y.jsx)("div",{className:"dui-user-bubble",children:(0,y.jsx)("div",{className:"dui-user-bubble-text",children:Ff})})}),(0,y.jsxs)("div",{className:"dui-ai-block",children:[Vd&&(0,y.jsx)(rf,{liveActivity:E,elapsedSec:De,locale:t}),I,D||(0,y.jsxs)(y.Fragment,{children:[Wd(),zf?(0,y.jsx)("div",{className:"dui-latest-text",role:"region","aria-label":t==="en"?"Latest reply":"\u6700\u65B0\u56DE\u590D",children:(0,y.jsx)(Nr,{text:zf,locale:t,streaming:ue,renderMath:K,renderVisualBlock:W,onCitationClick:de,resolveImageUrl:P})}):te?(0,y.jsx)("p",{className:"dui-ai-prose",children:te}):null,Hf()]})]})]}):ue?(0,y.jsxs)("div",{className:"dui-chat-messages",children:[Vd&&(0,y.jsx)(rf,{liveActivity:E,elapsedSec:De,locale:t}),Wd(),I,D]}):q||(0,y.jsxs)("div",{className:"dui-chat-empty",children:[(0,y.jsx)("span",{className:"dui-chat-empty-badge","aria-hidden":"true",children:(0,y.jsx)(gf,{size:16})}),(0,y.jsx)("p",{className:"dui-chat-empty-title",children:C||(t==="en"?"Ask anything":"\u5F00\u59CB\u5BF9\u8BDD")}),A&&(0,y.jsx)("p",{className:"dui-chat-empty-desc",children:A}),U&&U.length>0&&Ht&&(0,y.jsx)("div",{className:"dui-quick-prompts",children:U.map(j=>(0,y.jsx)("button",{type:"button",className:"dui-quick-prompt-btn",onClick:()=>void Ht(j.prompt),children:j.label},j.id))})]})]})}),oi&&pt&&(0,y.jsxs)("div",{ref:Li,className:"dui-selection-popover",role:"toolbar","aria-label":t==="en"?"Selection actions":"\u5212\u8BCD\u64CD\u4F5C","data-placement":pt.placement,style:{left:`${pt.left}px`,top:`${pt.top}px`},onMouseDown:j=>j.preventDefault(),children:[(0,y.jsxs)("button",{type:"button",className:"dui-selection-popover-btn dui-selection-popover-btn-primary","data-action":"quote","aria-label":t==="en"?"Add to chat":"\u6DFB\u52A0\u5230\u5BF9\u8BDD",onClick:Y0,children:[(0,y.jsx)(vd,{size:12}),(0,y.jsx)("span",{children:t==="en"?"Add to chat":"\u6DFB\u52A0\u5230\u5BF9\u8BDD"})]}),(0,y.jsx)("span",{className:"dui-selection-popover-sep","aria-hidden":"true"}),(0,y.jsxs)("button",{type:"button",className:"dui-selection-popover-btn","data-action":"copy","aria-label":t==="en"?"Copy":"\u590D\u5236",onClick:Z0,children:[(0,y.jsx)(Sd,{size:12}),(0,y.jsx)("span",{children:t==="en"?"Copy":"\u590D\u5236"})]})]}),Pd&&(0,y.jsxs)("button",{type:"button",className:"dui-scroll-bottom-btn","aria-label":t==="en"?"Scroll to bottom":"\u56DE\u5230\u5E95\u90E8",onClick:()=>qd(!0),children:[(0,y.jsx)(Fk,{size:12}),(0,y.jsx)("span",{children:t==="en"?"Latest":"\u56DE\u5230\u5E95\u90E8"})]})]}),oe&&(0,y.jsx)("div",{className:"dui-composer-dock",children:(0,y.jsx)("div",{className:"dui-composer-anchor",children:(0,y.jsx)(IS,{inputRef:kl,value:Oe,defaultValue:nt,onChange:it,placeholder:It||(yl==="build"?t==="en"?"Add follow-up instructions\u2026":"\u8865\u5145\u8981\u6C42\u6216\u8C03\u6574\u65B9\u5411\u2026":t==="en"?"Ask a question\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),isRunning:ue,queuedCount:ke,supportSteerQueue:Or,submitting:Te,stopping:Ue,onSend:i1,onStop:Si,contextChips:$0,onRemoveContextChip:S||Ha.length>0?J0:void 0,onAddContextChip:H,triggers:j0,triggerPlacement:W0,showAddButton:Ot,addButtonLabel:qr,onAddClick:_0,leftSlot:G0,trailingExtra:V0,showVoice:ea,voiceProps:ye,showModelSelector:ma,model:ta,modelCatalog:ri,loadModelCatalog:Ur,onModelChange:vl,modelDisabled:ie,locale:t})})})]})}var sC=(0,Dd.createContext)("card");var R0=le($e(),1);var o0={panel:"APP \u4E2D\u5FC3",title:"APP \u4E2D\u5FC3",modeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",modeOrdinary:"\u666E\u901A\u7528\u6237",modeProfessional:"\u4E13\u4E1A\u7528\u6237",modeOrdinaryHint:"\u4E0D\u60F3\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeProfessionalHint:"\u6211\u9700\u8981\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeSwitchedOrdinary:"\u5DF2\u5207\u6362\u4E3A\u666E\u901A\u7528\u6237\u6A21\u5F0F\u3002",modeSwitchedProfessional:"\u5DF2\u5207\u6362\u4E3A\u4E13\u4E1A\u7528\u6237\u6A21\u5F0F\u3002",modeSaveError:"\u65E0\u6CD5\u4FDD\u5B58\u6A21\u5F0F\u3002\u672C\u6B21\u9009\u62E9\u53EA\u5728\u5F53\u524D\u7A97\u53E3\u6709\u6548\u3002",onboardingTitle:"\u6B22\u8FCE\u4F7F\u7528 APP \u4E2D\u5FC3",onboardingSubtitle:"\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\uFF0C\u4E4B\u540E\u968F\u65F6\u53EF\u5728\u8BBE\u7F6E\u4E2D\u5FC3\u8C03\u6574\u3002",onboardingUpdateBadge:"\u65B0\u7248\u5F15\u5BFC",onboardingStep1Label:"\u534F\u4F5C\u6A21\u5F0F",onboardingStep2Label:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",onboardingStepProgress:"\u7B2C {step} / {total} \u6B65",onboardingStep1Title:"\u9009\u62E9\u521B\u5EFA\u534F\u4F5C\u65B9\u5F0F",onboardingStep1Subtitle:"\u51B3\u5B9A\u65B0\u5EFA\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u5BF9\u9F50\u6280\u672F\u7EC6\u8282\u3002",onboardingStep2Title:"\u914D\u7F6E\u589E\u5F3A\u63D2\u4EF6\u7684\u4F5C\u7528\u8303\u56F4",onboardingStep2Subtitle:"APP \u4E2D\u5FC3\u5185\u7F6E\u4E86 Better PTC \u4E0E Better Ask \u4E24\u9879\u53EF\u914D\u7F6E\u8303\u56F4\u7684\u589E\u5F3A\u63D2\u4EF6\uFF0C\u5E76\u968F\u5305\u96C6\u6210\u5B98\u65B9 GenUI \u53EF\u89C6\u5316\u6E32\u67D3\u7EC4\u4EF6\u3002\u4FEE\u6539\u540E\u5373\u65F6\u751F\u6548\uFF0C\u65E0\u9700\u91CD\u542F\u3002",onboardingOrdinaryDescription:"\u4E0D\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF0C\u81EA\u52A8\u9009\u597D\u6846\u67B6\u4E0E\u4F9D\u8D56\uFF0C\u7528\u754C\u9762\u8349\u56FE\u786E\u8BA4\u540E\u76F4\u63A5\u6253\u5305\u3002",onboardingProfessionalDescription:"\u5148\u8BF4\u660E\u67B6\u6784\u3001\u6280\u672F\u6808\u9009\u62E9\u3001\u80FD\u529B\u6743\u9650\u4E0E\u53D6\u820D\uFF0C\u786E\u8BA4\u540E\u518D\u52A8\u624B\u6784\u5EFA\u3002",onboardingNext:"\u4E0B\u4E00\u6B65",onboardingPrev:"\u4E0A\u4E00\u6B65",onboardingFinish:"\u5B8C\u6210\u5E76\u5F00\u59CB",onboardingSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",onboardingCancelReturn:"\u8FD4\u56DE\u8BBE\u7F6E",onboardingSaveError:"\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",scopeAppCenterOnly:"\u4EC5 APP \u4E2D\u5FC3\u4F1A\u8BDD",scopeAllSessions:"\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",pluginScopePtcTitle:"Better PTC\uFF08\u7B49\u5F85\u671F\u95F4\u6682\u505C\u8BA1\u65F6\uFF09",pluginScopePtcDesc:"\u5728\u7B49\u5F85\u4F60\u56DE\u7B54\u95EE\u9898\u6216\u5BA1\u67E5\u65B9\u6848\u671F\u95F4\u81EA\u52A8\u6682\u505C PTC 60 \u79D2\u5012\u8BA1\u65F6\uFF0C\u907F\u514D\u957F\u4EFB\u52A1\u88AB\u610F\u5916\u8D85\u65F6\u4E2D\u65AD\u3002",pluginScopePtcStandardLabel:"\u666E\u901A PTC",pluginScopePtcStandardStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcStandardStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 60s \u8017\u5C3D",pluginScopePtcStandardResult:"\u8D85\u65F6\u4E2D\u65AD",pluginScopePtcBetterLabel:"Better PTC",pluginScopePtcBetterStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcBetterStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6",pluginScopePtcBetterResult:"\u6062\u590D\u5E76\u5B8C\u6210",pluginScopeAskTitle:"Better Ask\uFF08\u53EF\u89C6\u5316\u8349\u56FE\u63D0\u95EE\uFF09",pluginScopeAskDesc:"\u652F\u6301\u4EA4\u4E92\u5F0F\u754C\u9762\u8349\u56FE\u9884\u89C8\u3001\u5E76\u6392\u65B9\u6848\u5BF9\u6BD4\u4E0E\u66F4\u6E05\u6670\u7684\u63D0\u95EE\u5361\u7247\uFF0C\u70B9\u51FB\u4E0B\u65B9\u6807\u7B7E\u53EF\u76F4\u63A5\u4F53\u9A8C\u3002",pluginScopeAskPreviewBadge:"\u53EF\u4EA4\u4E92\u793A\u4F8B",pluginScopeAskPreviewTimer:"\u8BA1\u65F6\u5DF2\u6682\u505C",pluginScopeAskPreviewQ:"\u4F60\u66F4\u504F\u597D\u54EA\u79CD\u5DE5\u4F5C\u533A\u5E03\u5C40\uFF1F",pluginScopeAskTabA:"\u65B9\u6848 A \xB7 \u7D27\u51D1\u5206\u680F",pluginScopeAskTabB:"\u65B9\u6848 B \xB7 \u5361\u7247\u7F51\u683C",pluginScopeAskPreviewNoteA:"\u5DE6\u4FA7\u5927\u7EB2\u6811 + \u53F3\u4FA7\u4E13\u6CE8\u7F16\u8F91\u533A",pluginScopeAskPreviewNoteB:"\u53CC\u680F\u6982\u89C8\u5361\u7247 + \u5FEB\u901F\u7B5B\u9009\u9876\u680F",pluginScopeGenuiTitle:"GenUI\uFF08@changfenhuang/dsh-genui\uFF09",pluginScopeGenuiDesc:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E\u5B98\u65B9 GenUI \u6E32\u67D3\u80FD\u529B\uFF0C\u5728\u6240\u6709 DSH \u5BF9\u8BDD\u4E0E\u5185\u7F6E\u5E94\u7528\u4E2D\u652F\u6301\u4EA4\u4E92\u5F0F\u56FE\u8868\u3001Mermaid \u6D41\u7A0B\u56FE\u3001ECharts \u4E0E 3D \u89C6\u56FE\uFF1B\u53EF\u5728 DSH \u539F\u751F\u8BBE\u7F6E\u4E2D\u7BA1\u7406\u3002",pluginScopeGenuiBadge:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E",pluginScopeGenuiTagCharts:"ECharts \u56FE\u8868",pluginScopeGenuiTagMermaid:"Mermaid \u6D41\u7A0B\u56FE",pluginScopeGenuiTag3d:"3D / \u4EA4\u4E92\u89C6\u56FE",pluginScopeSaved:"\u5DF2\u66F4\u65B0\u63D2\u4EF6\u80FD\u529B\u8303\u56F4\uFF0C\u7ACB\u5373\u751F\u6548\u3002",pluginScopeSaveError:"\u66F4\u65B0\u63D2\u4EF6\u8303\u56F4\u5931\u8D25\uFF1A{error}",continue:"\u7EE7\u7EED",searchPlaceholder:"\u641C\u7D22\u5E94\u7528\u2026",searchEmptyTitle:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5E94\u7528",searchEmptyClear:"\u6E05\u7A7A\u641C\u7D22",installApp:"\u5B89\u88C5",installExternalApp:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",newAppShort:"\u65B0\u5EFA",newApp:"\u65B0\u5EFA\u5E94\u7528",settingsTitle:"\u8BBE\u7F6E\u4E2D\u5FC3",back:"\u8FD4\u56DE",backToList:"APP \u4E2D\u5FC3",refresh:"\u5237\u65B0",loadingApps:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026",myAppsSectionHeading:"\u6211\u7684\u5E94\u7528",displayModeLabel:"\u5C55\u793A\u5F62\u6001",displayMode_sidebar:"\u4EC5\u4FA7\u8FB9\u680F",displayMode_app:"\u4EC5\u72EC\u7ACB APP",displayMode_both:"\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",displayMode_floating:"\u60AC\u6D6E\u7A97 / \u5FEB\u6377\u952E",displayModeShort_sidebar:"\u4FA7\u8FB9\u680F",displayModeShort_app:"\u72EC\u7ACB APP",displayModeShort_both:"\u4FA7\u8FB9\u680F \xB7 APP",displayModeShort_floating:"\u60AC\u6D6E\u7A97",displayModeDesc_sidebar:"\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u4E2D\u5373\u5F00\u5373\u7528\uFF0C\u4E0D\u989D\u5916\u5360\u7528\u5E94\u7528\u7A0B\u5E8F\u76EE\u5F55",displayModeDesc_app:"\u6253\u5305\u5B89\u88C5\u5230 ~/Applications\uFF0C\u652F\u6301 Dock\u3001\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",displayModeDesc_both:"\u540C\u65F6\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u5E76\u5B89\u88C5\u72EC\u7ACB macOS \u5E94\u7528\u5305",displayModeDesc_floating:"\u5E38\u9A7B\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u8F7B\u91CF\u5316\u60AC\u6D6E\u7A97\uFF0C\u65E0\u9700\u4E3B\u754C\u9762\u6216\u72EC\u7ACB\u5E94\u7528\u5305",displayModeNoMainViewHint:"\u6B64\u5E94\u7528\u4E3A\u83DC\u5355\u680F/\u60AC\u6D6E\u7A97\u4E13\u7528\u5F62\u6001\uFF0C\u4EC5\u652F\u6301\u4F5C\u4E3A\u72EC\u7ACB APP \u8FD0\u884C\u3002",displayModeFloatingHint:"\u6B64\u5E94\u7528\u4E3A\u5168\u5C40\u60AC\u6D6E\u7A97 / \u5FEB\u6377\u952E\u5F62\u6001\uFF0C\u6309\u5FEB\u6377\u952E\u6216\u70B9\u51FB\u300C\u547C\u51FA\u300D\u5373\u53EF\u968F\u53EB\u968F\u5230\u3002",summonApp:"\u547C\u51FA",summonFloatingApp:"\u547C\u51FA\u60AC\u6D6E\u7A97",summonSuccess:"\u5DF2\u547C\u51FA\u300C{name}\u300D\u60AC\u6D6E\u7A97\u3002",summonError:"\u547C\u51FA\u60AC\u6D6E\u7A97\u5931\u8D25\uFF1A{error}",openInSidebar:"\u4FA7\u8FB9\u680F\u6253\u5F00",openStandaloneApp:"\u72EC\u7ACB APP \u6253\u5F00",openStandaloneShort:"\u72EC\u7ACB\u6253\u5F00",switchToBothAndOpen:"\u4EE5\u72EC\u7ACB APP \u6253\u5F00",switchingToApp:"\u6B63\u5728\u6253\u5305\u72EC\u7ACB APP\u2026",embeddedReload:"\u5237\u65B0\u9875\u9762",embeddedQuickEdit:"\u5FEB\u6377\u4FEE\u6539",embeddedQuickEditDrawerTitle:"\u5FEB\u6377\u4FEE\u6539\u8FDB\u5C55",embeddedQuickEditResizeHandle:"\u62D6\u62FD\u8C03\u6574\u5FEB\u6377\u4FEE\u6539\u62BD\u5C49\u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09",embeddedQuickEditPopout:"\u5728\u6784\u5EFA\u89C6\u56FE\u6253\u5F00",embeddedQuickEditDoneReloaded:"\u4FEE\u6539\u5DF2\u5B8C\u6210\uFF0C\u9875\u9762\u5DF2\u81EA\u52A8\u5237\u65B0\u3002",embeddedFloatingOpen:"\u547C\u51FA\u60AC\u6D6E\u7A97",embeddedFloatingOpened:"\u5DF2\u547C\u51FA\u60AC\u6D6E\u7A97\u3002",embeddedFloatingError:"\u65E0\u6CD5\u547C\u51FA\u60AC\u6D6E\u7A97\uFF1A{error}",embeddedSettings:"\u5E94\u7528\u8BBE\u7F6E",embeddedUnavailableTitle:"\u5E94\u7528\u89C6\u56FE\u6682\u4E0D\u53EF\u7528",embeddedUnavailableDesc:"\u672C\u5730\u5E95\u5EA7\u6865\u63A5\u5C1A\u672A\u5C31\u7EEA\u6216\u8BE5\u5E94\u7528\u7F3A\u5C11\u4E3B\u9875\u9762\u5165\u53E3\u3002",embeddedOpenTroubleshoot:"\u524D\u5F80\u81EA\u52A8\u6392\u969C",builtinSectionHeading:"\u5185\u7F6E\u63A8\u8350\u5E94\u7528",builtinSectionSubtitle:"\u5F00\u7BB1\u5373\u7528\uFF0C\u4E00\u952E\u56FA\u5B9A\u5230 DSH \u5DE6\u4FA7\u680F\u6216\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",builtinInstalledBadge:"\u5DF2\u5B89\u88C5",builtinUpdateBadge:"\u53EF\u66F4\u65B0",builtinInstallNow:"\u4E00\u952E\u5B89\u88C5",builtinInstallShort:"\u5B89\u88C5",builtinInstalling:"\u5B89\u88C5\u4E2D\u2026",builtinInstallModalTitle:"\u9009\u62E9\u5B89\u88C5\u65B9\u5F0F",builtinInstallModalSubtitle:"\u9009\u62E9\u300C{name}\u300D\u5728 DSH \u4E2D\u7684\u5C55\u793A\u5F62\u6001\uFF0C\u5B89\u88C5\u540E\u968F\u65F6\u53EF\u5728\u7F16\u8F91\u4E2D\u4FEE\u6539\u3002",builtinInstallModeSidebarTitle:"\u4EC5\u4FA7\u8FB9\u680F\uFF08\u63A8\u8350\uFF09",builtinInstallModeSidebarDesc:"\u878D\u5165 DSH \u5DE6\u4FA7\u680F\uFF0C\u5373\u88C5\u5373\u7528",builtinInstallModeBothTitle:"\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",builtinInstallModeBothDesc:"\u4FA7\u680F\u5373\u5F00\uFF0C\u540C\u65F6\u5B89\u88C5\u5230 ~/Applications",builtinInstallModeAppTitle:"\u4EC5\u72EC\u7ACB APP",builtinInstallModeAppDesc:"\u4EC5\u6253\u5305\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",builtinInstallConfirmAction:"\u786E\u8BA4\u5B89\u88C5",builtinUpdateNow:"\u66F4\u65B0\u81F3 v{version}",builtinUpdating:"\u66F4\u65B0\u4E2D\u2026",builtinInstallSuccess:"\u5DF2\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u300C{name}\u300D\u3002",builtinUpdateSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3\u6700\u65B0\u7248\u672C\u3002",builtinInstallError:"\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u5931\u8D25\uFF1A{error}",builtinPreviewKnowledgeBadge:"\u6587\u6863 \xB7 \u77E5\u8BC6\u5E93",builtinPreviewKnowledgeExport:"DOCX / PPTX",builtinPreviewPaperBadge:"PDF \xB7 arXiv",builtinPreviewPaperAsk:"AI \u7CBE\u8BFB",builtinPreviewLiveIslandBadge:"3 \u9879\u8FD0\u884C\u4E2D",builtinPreviewLiveIslandCmd:"\u5411 DSH \u53D1\u9001\u5FEB\u6377\u6307\u4EE4\u2026",builtinPreviewSnapAction1:"\u5165\u968F\u8BB0",builtinPreviewSnapAction2:"\u98DE\u4E66\u4EFB\u52A1",builtinPreviewSnapPrompt:"\u4E00\u53E5\u8BDD\u5904\u7406\u622A\u56FE\u2026",builtinPreviewFlowSchedule:"\u6BCF\u65E5 09:00",builtinPreviewFlowCua:"CUA \u8FD0\u884C\u4E2D",builtinPreviewFlowSave:"\u5F52\u6863",builtinPreviewRehearsalSlide:"\u7B2C 4 \u9875",installModalTitle:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",installTabGithub:"GitHub",installTabNpm:"npm",installTabArchive:"\u538B\u7F29\u5305",installTabLocal:"\u672C\u5730\u8DEF\u5F84",installGithubPlaceholder:"owner/repo \u6216 https://github.com/owner/repo",installGithubRefLabel:"\u5206\u652F / \u6807\u7B7E\uFF08\u53EF\u9009\uFF09",installGithubRefPlaceholder:"\u5982 main \u6216 v1.0.0",installGithubSubpathLabel:"\u5B50\u76EE\u5F55\uFF08\u53EF\u9009\uFF09",installGithubSubpathPlaceholder:"\u5982 apps/my-tool",installNpmPlaceholder:"\u5305\u540D\u6216\u5305\u540D@\u7248\u672C\uFF0C\u5982 @org/dsh-tool@latest",installArchivePlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u672C\u5730 .zip / .tar.gz / .tgz \u6587\u4EF6\u8DEF\u5F84",installLocalPlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u5305\u542B app.json \u7684\u672C\u5730\u6587\u4EF6\u5939\u8DEF\u5F84",installBrowseFile:"\u9009\u62E9\u6587\u4EF6\u2026",installBrowseFolder:"\u9009\u62E9\u6587\u4EF6\u5939\u2026",installInspectAction:"\u89E3\u6790\u5E76\u9884\u89C8",installInspecting:"\u6B63\u5728\u89E3\u6790\u6765\u6E90\u2026",installInspectError:"\u89E3\u6790\u6765\u6E90\u5931\u8D25\uFF1A{error}",installLocationRequired:"\u8BF7\u5148\u8F93\u5165\u6216\u9009\u62E9\u5B89\u88C5\u6765\u6E90\u8DEF\u5F84\u3002",installCandidatesTitle:"\u68C0\u6D4B\u5230\u591A\u4E2A\u5E94\u7528\uFF0C\u8BF7\u9009\u62E9\u8981\u5B89\u88C5\u7684\u4E00\u9879",installCustomNameLabel:"\u81EA\u5B9A\u4E49\u5E94\u7528\u540D\u79F0\uFF08\u53EF\u9009\uFF09",installCustomNamePlaceholder:"\u7559\u7A7A\u5219\u4F7F\u7528\u9ED8\u8BA4\u540D\u79F0",installOverwriteLabel:"\u5DF2\u5B58\u5728\u540C ID \u5E94\u7528\uFF0C\u8986\u76D6\u66F4\u65B0\u5B89\u88C5",installConfirmAction:"\u786E\u8BA4\u5B89\u88C5",installConfirming:"\u6B63\u5728\u5B89\u88C5\u2026",installConfirmError:"\u5B89\u88C5\u5931\u8D25\uFF1A{error}",installSuccessTitle:"\u5DF2\u5B89\u88C5\u300C{name}\u300D",installSuccessDesc:"\u5E94\u7528\u5DF2\u5C31\u7EEA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002",installOpenNow:"\u7ACB\u5373\u6253\u5F00",installBackToSource:"\u66F4\u6362\u6765\u6E90",installSourceKind_github:"GitHub",installSourceKind_npm:"npm",installSourceKind_archive:"\u538B\u7F29\u5305",installSourceKind_local:"\u672C\u5730\u76EE\u5F55",installSourceKind_builtin:"\u5185\u7F6E\u5E94\u7528",installSourceKind_created:"\u672C\u5730\u521B\u5EFA",editAppAction:"\u7F16\u8F91",editModalTitle:"\u7F16\u8F91\u5E94\u7528\u4FE1\u606F",editNameLabel:"\u5E94\u7528\u540D\u79F0",editNamePlaceholder:"\u8F93\u5165\u5E94\u7528\u663E\u793A\u540D\u79F0",editDescLabel:"\u5E94\u7528\u7B80\u4ECB",editDescPlaceholder:"\u7B80\u77ED\u63CF\u8FF0\u8FD9\u4E2A\u5E94\u7528\u7684\u7528\u9014\u2026",editIconLabel:"\u5E94\u7528\u56FE\u6807",editIconTabTemplate:"\u5185\u7F6E\u56FE\u6807\u6A21\u677F",editIconTabUpload:"\u4E0A\u4F20\u672C\u5730\u56FE\u7247",editIconUploadAction:"\u9009\u62E9 SVG / PNG \u56FE\u7247",editIconUploadHint:"\u652F\u6301 SVG\u3001PNG\u3001WebP\uFF08\u6700\u5927 2 MB\uFF09\uFF0C\u5EFA\u8BAE\u65B9\u5F62\u56FE\u6807",editIconTooLarge:"\u56FE\u6807\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 2 MB\u3002",editIconInvalidType:"\u4EC5\u652F\u6301 SVG\u3001PNG\u3001JPEG \u6216 WebP \u683C\u5F0F\u56FE\u7247\u3002",editIconReset:"\u6062\u590D\u539F\u56FE\u6807",editSaveAction:"\u4FDD\u5B58\u66F4\u6539",editSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",editSaveSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u5E94\u7528\u4FE1\u606F\u3002",editSaveError:"\u4FDD\u5B58\u5E94\u7528\u4FE1\u606F\u5931\u8D25\uFF1A{error}",editNameRequired:"\u5E94\u7528\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A\u3002",checkUpdateAction:"\u68C0\u67E5\u66F4\u65B0",checkingUpdate:"\u68C0\u67E5\u4E2D\u2026",updateNowAction:"\u7ACB\u5373\u66F4\u65B0",updatingApp:"\u6B63\u5728\u66F4\u65B0\u2026",updateAvailableNotice:"\u53D1\u73B0\u65B0\u7248\u672C v{latest}\uFF08\u5F53\u524D v{current}\uFF09",updateUpToDateNotice:"\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08v{current}\uFF09\u3002",updateSuccessNotice:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3 v{version}\u3002",updateErrorNotice:"\u66F4\u65B0\u5931\u8D25\uFF1A{error}",emptyStudioHeading:"\u60F3\u7ED9\u4F60\u7684 Mac \u505A\u4E2A\u4EC0\u4E48\u5C0F\u5E94\u7528\uFF1F",emptyStudioSubtitle:"\u8BF4\u51FA\u4F60\u7684\u60F3\u6CD5\uFF0C\u5148\u770B\u754C\u9762\u8349\u56FE\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",emptyStudioPlaceholder:"\u4F8B\u5982\uFF1A\u6309 \u2325 Space \u5524\u51FA\u4E00\u4E2A\u684C\u9762\u5C0F\u6D6E\u7A97\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5E2E\u6211\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\u5E76\u8BFB\u51FA\u6765\u2026",emptyStudioSubmit:"\u5F00\u59CB\u8BBE\u8BA1",emptyStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",starterSectionHeading:"\u6216\u8005\u76F4\u63A5\u4ECE\u4E00\u4E2A\u5E38\u89C1\u5F62\u6001\u5F00\u59CB",starterUseAction:"\u7528\u6B64\u7075\u611F \u2192",starterVoiceName:"\u968F\u8EAB\u542C\u8BB0",starterVoiceForm:"\u60AC\u6D6E\u7A97 \xB7 \u2325Space",starterVoiceDesc:"\u6309\u4F4F\u5FEB\u6377\u952E\u968F\u65F6\u53E3\u8FF0\u63D0\u95EE\uFF0C\u81EA\u52A8\u8BFB\u51FA\u56DE\u7B54\u5E76\u6574\u7406\u8981\u70B9",starterVoicePrompt:"\u505A\u4E00\u4E2A\u6309 \u2325 Space \u5524\u51FA\u7684\u684C\u9762\u60AC\u6D6E\u7A97\u5E94\u7528\u300C\u968F\u8EAB\u542C\u8BB0\u300D\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5411 DSH \u63D0\u95EE\u6216\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\uFF0C\u5E76\u81EA\u52A8\u7528\u8BED\u97F3\u8BFB\u51FA\u56DE\u7B54\u4E0E\u6574\u7406\u8981\u70B9",starterVoicePreviewHint:"\u5E2E\u6211\u603B\u7ED3\u521A\u624D\u526A\u8D34\u677F\u2026",starterMorningName:"\u6668\u95F4\u64AD\u62A5",starterMorningForm:"\u83DC\u5355\u680F \xB7 \u6BCF\u65E5 09:00",starterMorningDesc:"\u6BCF\u5929 09:00 \u81EA\u52A8\u6C47\u603B\u65E5\u5386\u4E0E\u5F85\u529E\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5373\u53EF\u8FFD\u95EE",starterMorningPrompt:"\u505A\u4E00\u4E2A\u5E38\u9A7B\u83DC\u5355\u680F\u7684\u5E94\u7528\u300C\u6668\u95F4\u64AD\u62A5\u300D\uFF0C\u6BCF\u5929 09:00 \u5B9A\u65F6\u6C47\u603B\u4ECA\u65E5\u91CD\u70B9\u4E0E\u5F85\u529E\uFF0C\u652F\u6301\u4E00\u952E\u8BED\u97F3\u64AD\u62A5\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5F39\u7A97\u53EF\u76F4\u63A5\u7EE7\u7EED\u8FFD\u95EE",starterMorningPreviewTitle:"\u4ECA\u65E5 3 \u9879\u91CD\u70B9",starterMorningPreviewPlay:"\u25B6 \u64AD\u62A5",starterTidyName:"\u684C\u9762\u7406\u8D27\u5458",starterTidyForm:"\u72EC\u7ACB\u7A97\u53E3",starterTidyDesc:"\u4E00\u952E\u8BC6\u522B\u4E0B\u8F7D\u4E0E\u622A\u56FE\u76EE\u5F55\uFF0C\u81EA\u52A8\u91CD\u547D\u540D\u5F52\u6863\u5E76\u53D1\u7CFB\u7EDF\u901A\u77E5",starterTidyPrompt:"\u505A\u4E00\u4E2A\u72EC\u7ACB\u7A97\u53E3\u5E94\u7528\u300C\u684C\u9762\u7406\u8D27\u5458\u300D\uFF0C\u4E00\u952E\u626B\u63CF\u4E0B\u8F7D\u548C\u622A\u56FE\u6587\u4EF6\u5939\uFF0C\u81EA\u52A8\u5206\u7C7B\u91CD\u547D\u540D\u5E76\u5F52\u6863\u6574\u7406\uFF0C\u5B8C\u6210\u540E\u53D1\u9001 macOS \u7CFB\u7EDF\u901A\u77E5",starterTidyPreviewStatus:"\u5DF2\u5F52\u6863 14 \u9879",starterPomoName:"\u9759\u9ED8\u756A\u8304",starterPomoForm:"\u83DC\u5355\u680F\u8BA1\u65F6\u5668",starterPomoDesc:"\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u8BA1\u65F6\u5668\uFF0C\u652F\u6301\u5FEB\u6377\u952E\u5F00\u5173\u4E0E\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPrompt:"\u505A\u4E00\u4E2A\u4E0D\u9700\u8981\u8054\u7F51\u6216 AI \u7684\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u756A\u8304\u949F\u300C\u9759\u9ED8\u756A\u8304\u300D\uFF0C\u652F\u6301\u5168\u5C40\u5FEB\u6377\u952E\u5F00\u59CB/\u6682\u505C\u300125 \u5206\u949F\u4E13\u6CE8\u5012\u8BA1\u65F6\u4E0E\u6BCF\u65E5\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPreviewCaption:"\u4E13\u6CE8\u4E2D \xB7 \u65E0\u9700 AI",activeBuildRunning:"\u6B63\u5728\u6784\u5EFA\u4E2D",activeBuildPhaseThinking:"\u6B63\u5728\u6784\u601D\u65B9\u6848",activeBuildPhaseTool:"\u6B63\u5728\u7F16\u5199\u4E0E\u9A8C\u8BC1",activeBuildPhaseSubagent:"\u540E\u53F0\u5E76\u884C\u6784\u5EFA\u4E2D",activeBuildPhaseQuestion:"\u7B49\u5F85\u4F60\u7684\u786E\u8BA4",activeBuildPhaseApproval:"\u7B49\u5F85\u4F60\u7684\u5BA1\u6279",activeBuildReturn:"\u8FD4\u56DE\u6784\u5EFA\u89C6\u56FE \u2192",formFactor_window:"\u72EC\u7ACB\u7A97\u53E3",formFactor_floating:"\u60AC\u6D6E\u7A97",formFactor_tray:"\u83DC\u5355\u680F",openApp:"\u6253\u5F00",focusApp:"\u5207\u5230\u524D\u53F0",openingApp:"\u6B63\u5728\u6253\u5F00\u2026",quitApp:"\u9000\u51FA",quittingApp:"\u6B63\u5728\u9000\u51FA\u2026",quitSuccess:"\u5DF2\u9000\u51FA\u300C{name}\u300D\u3002",quitError:"\u9000\u51FA\u5E94\u7528\u5931\u8D25\uFF1A{error}",runningBadge:"\u8FD0\u884C\u4E2D",chatModify:"\u5BF9\u8BDD\u4FEE\u6539",continueChatModify:"\u7EE7\u7EED\u5BF9\u8BDD\u4FEE\u6539",packagedBadge:"\u5DF2\u5B89\u88C5",draftBadge:"\u8349\u7A3F",noDescription:"\u6682\u65E0\u5E94\u7528\u8BF4\u660E",launchSuccess:"\u5DF2\u6253\u5F00\u300C{name}\u300D\u3002",launchError:"\u6253\u5F00\u5E94\u7528\u5931\u8D25\uFF1A{error}",repackSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5230 {path}\u3002",repackError:"\u91CD\u65B0\u6253\u5305\u5931\u8D25\uFF1A{error}",deleteSuccess:"\u5DF2\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\u3002",deleteError:"\u5378\u8F7D\u5220\u9664\u5931\u8D25\uFF1A{error}",cap_agent:"\u667A\u80FD\u5BF9\u8BDD",cap_stt:"\u8BED\u97F3\u8F93\u5165",cap_tts:"\u8BED\u97F3\u6717\u8BFB",cap_cua:"\u684C\u9762\u64CD\u63A7",cap_schedule:"\u5B9A\u65F6\u8FD0\u884C",cap_mcp:"MCP",cap_skills:"Skills",cap_workspace:"\u5DE5\u4F5C\u533A",approvalBannerTitle:"\u684C\u9762\u64CD\u63A7\u786E\u8BA4",approvalPendingCount:"{count} \u9879\u5F85\u786E\u8BA4",approvalHighRisk:"\u9AD8\u98CE\u9669",approvalFromApp:"\u6765\u81EA {name}",approvalAllowOnce:"\u5141\u8BB8\u672C\u6B21",approvalAllowAlways:"\u59CB\u7EC8\u5141\u8BB8",approvalDeny:"\u62D2\u7EDD",approvalResolved:"\u5DF2\u63D0\u4EA4\u5BA1\u6279\u7ED3\u679C\u3002",approvalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",settingsSectionMode:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",settingsSectionAppModels:"\u5168\u5C40 APP \u6A21\u578B\u4E0E API",settingsSectionPlugins:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",settingsSectionHelper:"\u6743\u9650\u4E0E Helper \u72B6\u6001",settingsSectionHotkeys:"\u5168\u5C40\u5FEB\u6377\u952E",settingsSectionVoice:"\u8BED\u97F3\u4E0E\u6717\u8BFB",settingsSectionStorage:"\u6743\u9650\u4E0E\u672C\u5730\u76EE\u5F55",helperSectionDesc:"\u7531\u5355\u4E00\u5E38\u9A7B Helper App \u7EDF\u4E00\u6258\u7BA1\u7CFB\u7EDF\u9EA6\u514B\u98CE\u3001\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\uFF0C\u7528\u6237\u5E94\u7528\u91CD\u5EFA\u65F6\u65E0\u9700\u91CD\u590D\u6388\u6743\u3002",helperStatusTitle:"DSH App Center Helper",helperStatusRunning:"\u8FD0\u884C\u4E2D \xB7 PID {pid}",helperStatusInstalledStopped:"\u5DF2\u5B89\u88C5 \xB7 \u672A\u8FD0\u884C",helperStatusNotInstalled:"\u672A\u5B89\u88C5",helperMicLabel:"\u9EA6\u514B\u98CE\u6743\u9650",helperScreenRecordingLabel:"\u5C4F\u5E55\u5F55\u5236\u6743\u9650",helperAccessibilityLabel:"\u8F85\u52A9\u529F\u80FD\u6743\u9650",helperPermAuthorized:"\u5DF2\u6388\u6743",helperPermDenied:"\u5DF2\u62D2\u7EDD",helperPermNotDetermined:"\u5F85\u9996\u6B21\u8BF7\u6C42",helperPermUnknown:"\u672A\u77E5",helperPermTrusted:"\u5DF2\u6388\u6743",helperPermUntrusted:"\u672A\u6388\u6743",helperPermGrantBtn:"\u524D\u5F80\u6388\u6743",helperPermOpening:"\u6B63\u5728\u6253\u5F00\u7CFB\u7EDF\u8BBE\u7F6E\u2026",helperPermOpenError:"\u65E0\u6CD5\u6253\u5F00\u7CFB\u7EDF\u8BBE\u7F6E\uFF1A{error}",helperPermMicHint:"\u7528\u4E8E\u60AC\u6D6E\u7A97\u4E0E\u5FEB\u6377\u952E\u8BED\u97F3\u8F93\u5165",helperPermScreenHint:"\u7528\u4E8E\u5FEB\u6377\u952E\u7ACB\u5373\u622A\u5C4F\u4E0E\u6846\u9009\u622A\u5C4F",helperPermAccessibilityHint:"\u7528\u4E8E\u5212\u8BCD\u8BFB\u53D6\u9009\u4E2D\u6587\u672C\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",helperPermAllReadyDesc:"\u9EA6\u514B\u98CE\u3001\u5C4F\u5E55\u5F55\u5236\u4E0E\u8F85\u52A9\u529F\u80FD\u6743\u9650\u5747\u5DF2\u5C31\u7EEA\u3002",helperPermMissingDesc:"\u90E8\u5206\u7CFB\u7EDF\u6743\u9650\u5C1A\u672A\u5F00\u542F\uFF0C\u6309\u9700\u5728\u4E0B\u65B9\u524D\u5F80\u7CFB\u7EDF\u8BBE\u7F6E\u6388\u6743\u5373\u53EF\u3002",helperInstallStartBtn:"\u5B89\u88C5 / \u542F\u52A8 Helper",helperRestartBtn:"\u91CD\u542F Helper",helperInstalling:"\u6B63\u5728\u542F\u52A8\u2026",helperInstallDone:"Helper \u72B6\u6001\u5DF2\u66F4\u65B0\u3002",helperInstallError:"\u542F\u52A8 Helper \u5931\u8D25\uFF1A{error}",helperRefreshBtn:"\u5237\u65B0\u72B6\u6001",helperStatsSummary:"\u5DF2\u6CE8\u518C {hotkeys} \u4E2A\u5FEB\u6377\u952E \xB7 {panels} \u4E2A\u60AC\u6D6E\u7A97",settingsSectionSystemHotkeys:"\u7CFB\u7EDF\u901A\u7528\u5FEB\u6377\u952E",hotkeysSystemSectionDesc:"\u5168\u5C40\u4EFB\u610F\u754C\u9762\u53EF\u7528\uFF0C\u53EF\u8054\u52A8\u622A\u5C4F\u3001\u5212\u8BCD\u3001\u526A\u8D34\u677F\u3001\u76F4\u63A5 AI \u5904\u7406\u3001\u59D4\u6D3E DSH \u4E0E\u6240\u6709\u5DF2\u5B89\u88C5\u5E94\u7528\u3002",settingsSectionAppHotkeys:"\u5E94\u7528\u5FEB\u6377\u952E",hotkeysAppSectionDesc:"\u7ED1\u5B9A\u5230\u5177\u4F53\u5E94\u7528\u7684\u5FEB\u6377\u952E\uFF0C\u5305\u542B\u5E94\u7528\u5185\u7F6E\u5FEB\u6377\u952E\u53CA\u81EA\u5B9A\u4E49\u64CD\u4F5C\u3002",hotkeysSystemEmpty:"\u5C1A\u672A\u521B\u5EFA\u7CFB\u7EDF\u901A\u7528\u5FEB\u6377\u952E\uFF0C\u70B9\u51FB\u4E0B\u65B9\u4E00\u952E\u7528\u81EA\u7136\u8BED\u8A00\u521B\u5EFA\u3002",hotkeysSystemAddBtn:"\u65B0\u5EFA\u7CFB\u7EDF\u5FEB\u6377\u952E",hotkeysAppAddBtn:"\u65B0\u5EFA\u5E94\u7528\u5FEB\u6377\u952E",hotkeysScopeSystemBadge:"\u7CFB\u7EDF\u901A\u7528",hotkeysSectionDesc:"\u6240\u6709\u5E94\u7528\u5171\u4EAB\u7EDF\u4E00\u5FEB\u6377\u952E\u6CE8\u518C\u8868\uFF0C\u51B2\u7A81\u81EA\u52A8\u63D0\u793A\uFF0C\u4FEE\u6539\u540E\u5373\u65F6\u540C\u6B65\u5230 Helper\u3002",hotkeysEmpty:"\u5F53\u524D\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAppEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAction_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysAction_focusApp:"\u6253\u5F00 / \u805A\u7126\u5E94\u7528",hotkeysAction_workflow:"\u667A\u80FD\u7EC4\u5408\u6D41\u7A0B",hotkeysAction_custom:"\u81EA\u5B9A\u4E49\u52A8\u4F5C",hotkeysRecordPrompt:"\u6309\u4E0B\u7EC4\u5408\u952E\u2026",hotkeysRecordClickHint:"\u70B9\u51FB\u5F55\u5236\u5FEB\u6377\u952E\uFF08\u9700\u542B \u2318/\u2325/\u2303\uFF09",hotkeysRecordCancel:"Esc \u53D6\u6D88",hotkeysConflictBadge:"\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysConflictWithBinding:"\u4E0E\u300C{name}\u300D\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysConflictWithSystem:"\u4E0E macOS \u7CFB\u7EDF\u5FEB\u6377\u952E\u51B2\u7A81\uFF08{reason}\uFF09",hotkeysConflictUseSuggested:"\u4F7F\u7528\u63A8\u8350\u7EC4\u5408 ({shortcut})",hotkeysBuiltinBadge:"\u5185\u7F6E",hotkeysResetDefault:"\u6062\u590D\u9ED8\u8BA4",hotkeysTestRun:"\u8BD5\u8FD0\u884C",hotkeysTestRunning:"\u6B63\u5728\u8BD5\u8FD0\u884C\u2026",hotkeysTestTriggered:"\u5DF2\u89E6\u53D1\u8BD5\u8FD0\u884C\u300C{name}\u300D\u3002",hotkeysTestError:"\u8BD5\u8FD0\u884C\u5931\u8D25\uFF1A{error}",hotkeysEdit:"\u7F16\u8F91\u5FEB\u6377\u952E",hotkeysAddForApp:"\u6DFB\u52A0\u5FEB\u6377\u952E",hotkeysRemove:"\u79FB\u9664\u5FEB\u6377\u952E",hotkeysSaved:"\u5DF2\u66F4\u65B0\u5FEB\u6377\u952E\u914D\u7F6E\u3002",hotkeysCreated:"\u5DF2\u521B\u5EFA\u5FEB\u6377\u952E\u300C{name}\u300D\u3002",hotkeysRemoved:"\u5DF2\u79FB\u9664\u5FEB\u6377\u952E\u3002",hotkeysError:"\u66F4\u65B0\u5FEB\u6377\u952E\u5931\u8D25\uFF1A{error}",hotkeysEnableAria:"\u542F\u7528\u6216\u7981\u7528\u5FEB\u6377\u952E",hotkeysDetailSection:"\u5168\u5C40\u5FEB\u6377\u952E",hotkeysComposerTitleAddSystem:"\u65B0\u5EFA\u7CFB\u7EDF\u901A\u7528\u5FEB\u6377\u952E",hotkeysComposerTitleAdd:"\u6DFB\u52A0\u5168\u5C40\u5FEB\u6377\u952E",hotkeysComposerTitleEdit:"\u7F16\u8F91\u5FEB\u6377\u952E",hotkeysComposerTabAi:"\u5BF9\u8BDD\u63CF\u8FF0\u64CD\u4F5C",hotkeysComposerTabManual:"\u624B\u52A8\u914D\u7F6E",hotkeysComposerAppLabel:"\u6240\u5C5E\u5E94\u7528",hotkeysComposerAiLabel:"\u6309\u4E0B\u5FEB\u6377\u952E\u65F6\u505A\u4EC0\u4E48\uFF1F",hotkeysComposerAiPlaceholder:"\u76F4\u63A5\u7528\u4E00\u53E5\u8BDD\u63CF\u8FF0\u60F3\u505A\u7684\u4E8B\uFF0C\u4F8B\u5982\uFF1A\u6846\u9009\u622A\u5C4F\u53D1\u7ED9 AI \u89E3\u7B54\uFF0C\u6216\u5212\u8BCD\u7FFB\u8BD1\u6210\u4E2D\u6587\u2026",hotkeysComposerAiAppPlaceholder:"\u63CF\u8FF0\u6309\u4E0B\u5FEB\u6377\u952E\u8981\u505A\u4EC0\u4E48\uFF0C\u4F8B\u5982\uFF1A\u8BFB\u53D6\u526A\u8D34\u677F\u5E76\u641C\u7D22\u76F8\u5173\u7B14\u8BB0\u2026",hotkeysComposerCreateBtn:"\u521B\u5EFA\u5FEB\u6377\u952E",hotkeysComposerCreating:"AI \u6B63\u5728\u751F\u6210\u65B9\u6848\u2026",hotkeysComposerOrManual:"\u6216\u624B\u52A8\u914D\u7F6E \u2192",hotkeysComposerBackToQuick:"\u2190 \u8FD4\u56DE\u4E00\u53E5\u8BDD\u521B\u5EFA",hotkeysComposerEditAiTitle:"\u4E00\u53E5\u8BDD\u8BA9 AI \u4FEE\u6539\u65B9\u6848",hotkeysComposerEditAiPlaceholder:"\u4F8B\u5982\uFF1A\u6539\u6210\u6846\u9009\u622A\u5C4F\u5E76\u81EA\u52A8\u590D\u5236\u7ED3\u679C\uFF0C\u6216\u6539\u6210\u4EA4\u7ED9 DSH \u6DF1\u5EA6\u6392\u67E5\u2026",hotkeysComposerEditAiApply:"AI \u66F4\u65B0\u65B9\u6848",hotkeysComposerEditAiUpdating:"\u6B63\u5728\u66F4\u65B0\u65B9\u6848\u2026",hotkeysComposerEditAiUpdated:"\u5DF2\u6839\u636E\u6307\u4EE4\u66F4\u65B0\u65B9\u6848\uFF0C\u786E\u8BA4\u65E0\u8BEF\u540E\u70B9\u51FB\u4FDD\u5B58\u3002",hotkeysComposerAdvancedToggle:"\u9AD8\u7EA7\u624B\u52A8\u7F16\u8F91",hotkeysComposerAdvancedHint:"\u624B\u52A8\u8C03\u6574\u540D\u79F0\u3001\u9884\u91C7\u96C6\u8F93\u5165\u6E90\u3001\u52A8\u4F5C\u7C7B\u578B\u4E0E\u6BCF\u4E00\u6B65\u6267\u884C\u53C2\u6570",hotkeysComposerInputsLabel:"\u9884\u91C7\u96C6\u8F93\u5165\uFF08\u53EF\u591A\u9009\uFF0C\u4E0D\u9009\u5219\u7531 AI \u81EA\u52A8\u5224\u65AD\uFF09",hotkeysComposerInputsAutoHint:"\u672A\u52FE\u9009\uFF0CAI \u5C06\u81EA\u52A8\u5224\u65AD\u6240\u9700\u8F93\u5165",hotkeysComposerInputsSelectedCount:"\u5DF2\u9009 {count} \u9879\u8F93\u5165",hotkeysInput_prompt:"\u6D6E\u7A97\u8F93\u5165\u6846",hotkeysInputHint_prompt:"\u6309\u4E0B\u5FEB\u6377\u952E\u5F39\u51FA Spotlight \u8F93\u5165\u6846\u4F9B\u8865\u5145\u95EE\u9898",hotkeysInput_screenshotScreen:"\u7ACB\u5373\u622A\u5C4F",hotkeysInputHint_screenshotScreen:"\u9759\u9ED8\u622A\u53D6\u9F20\u6807\u6240\u5728\u5B8C\u6574\u5C4F\u5E55\u753B\u9762",hotkeysInput_screenshotRegion:"\u6846\u9009\u622A\u5C4F",hotkeysInputHint_screenshotRegion:"\u62C9\u6846\u622A\u53D6\u5C4F\u5E55\u5C40\u90E8\u533A\u57DF\u4F5C\u4E3A\u4E0A\u4E0B\u6587",hotkeysInput_clipboard:"\u8BFB\u526A\u8D34\u677F",hotkeysInputHint_clipboard:"\u81EA\u52A8\u8BFB\u53D6\u5F53\u524D\u526A\u8D34\u677F\u4E2D\u7684\u6587\u672C\u3001\u56FE\u7247\u6216\u6587\u4EF6",hotkeysInput_selection:"\u9009\u4E2D\u6587\u672C",hotkeysInputHint_selection:"\u83B7\u53D6\u5F53\u524D\u805A\u7126\u5E94\u7528\u7684\u5212\u8BCD\u9009\u4E2D\u6587\u672C\uFF08\u4E0D\u7834\u574F\u526A\u8D34\u677F\uFF09",hotkeysInput_voice:"\u7EAF\u8BED\u97F3",hotkeysInputHint_voice:"\u5F39\u51FA\u6D6E\u7A97\u5E76\u7ACB\u5373\u5F00\u59CB\u8BED\u97F3\u5F55\u97F3\u8F6C\u5199",hotkeysInspireSystem1:"\u5212\u8BCD\u7FFB\u8BD1\u6210\u4E2D\u6587",hotkeysInspireSystem2:"\u6846\u9009\u622A\u5C4F\u95EE AI",hotkeysInspireSystem3:"\u622A\u5F53\u524D\u5C4F\u5E55\u4EA4\u7ED9 DSH \u6392\u67E5",hotkeysInspireSystem4:"\u603B\u7ED3\u526A\u8D34\u677F\u8981\u70B9",hotkeysStepKind_aiPrompt:"AI \u5904\u7406",hotkeysStepKind_appCapability:"\u5E94\u7528\u529F\u80FD",hotkeysStepKind_delegateDsh:"\u59D4\u6D3E DSH",hotkeysStepKind_clipboardWrite:"\u5199\u5165\u526A\u8D34\u677F",hotkeysStepKind_openApp:"\u6253\u5F00\u5E94\u7528",hotkeysStepKind_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysStepAddKindLabel:"\u6B65\u9AA4\u7C7B\u578B",hotkeysStepPromptLabel:"\u63D0\u793A\u8BCD\u6A21\u677F",hotkeysStepPromptPlaceholder:`\u4F8B\u5982\uFF1A\u5C06\u4EE5\u4E0B\u5185\u5BB9\u7FFB\u8BD1\u6210\u6D41\u7545\u4E2D\u6587\uFF1A
{{input.selection}}`,hotkeysStepSystemPromptLabel:"\u7CFB\u7EDF\u63D0\u793A\u8BCD\uFF08\u53EF\u9009\uFF09",hotkeysStepSystemPromptPlaceholder:"\u53EF\u9009\u89D2\u8272\u6216\u8F93\u51FA\u683C\u5F0F\u7EA6\u675F\u2026",hotkeysStepRoleLabel:"\u6A21\u578B\u6863\u4F4D",hotkeysStepRolePrimary:"\u4E3B\u6A21\u578B",hotkeysStepRoleAuxiliary:"\u8F85\u52A9\u6A21\u578B\uFF08\u66F4\u5FEB\uFF09",hotkeysStepIncludeImages:"\u9644\u5E26\u622A\u5C4F / \u526A\u8D34\u677F\u56FE\u7247",hotkeysStepShowResult:"\u5728\u6D6E\u7A97\u5C55\u793A\u6D41\u5F0F\u7ED3\u679C",hotkeysStepDelegateTitleLabel:"DSH \u4F1A\u8BDD\u6807\u9898\uFF08\u53EF\u9009\uFF09",hotkeysStepDelegateTitlePlaceholder:"\u4F8B\u5982\uFF1A\u5C4F\u5E55\u5F02\u5E38\u6392\u67E5",hotkeysStepClipboardTextLabel:"\u5199\u5165\u5185\u5BB9\u6A21\u677F",hotkeysStepClipboardTextPlaceholder:"{{prev.text}}",hotkeysStepTargetAppLabel:"\u76EE\u6807\u5E94\u7528",hotkeysStepTemplateHint:"\u53EF\u7528\u53D8\u91CF\uFF1A{{input.text}}\u3001{{input.selection}}\u3001{{input.clipboard}}\u3001{{prev.text}}",hotkeysComposerNeedPrompt:"\u8BF7\u5148\u63CF\u8FF0\u6309\u4E0B\u5FEB\u6377\u952E\u65F6\u60F3\u8981\u505A\u4EC0\u4E48\u3002",hotkeysComposerAiGenerate:"\u751F\u6210\u64CD\u4F5C\u6B65\u9AA4",hotkeysComposerAiGenerating:"\u6B63\u5728\u7F16\u6392\u6B65\u9AA4\u2026",hotkeysComposerAiExamplesLabel:"\u5FEB\u6377\u7075\u611F",hotkeysComposerAiPlanReady:"\u5DF2\u751F\u6210 {count} \u6B65\u6267\u884C\u6D41\u7A0B",hotkeysComposerAiMatchedRule:"\u89C4\u5219\u5339\u914D",hotkeysComposerAiMatchedAi:"AI \u7F16\u6392",hotkeysComposerAiTweakManual:"\u5728\u624B\u52A8\u914D\u7F6E\u4E2D\u8C03\u6574\u53C2\u6570 \u2192",hotkeysComposerAiNoCapsHint:"\u5F53\u524D\u5E94\u7528\u53CA\u5DF2\u5B89\u88C5\u5E94\u7528\u6682\u65E0\u53EF\u7EC4\u5408\u7684\u5F00\u653E\u529F\u80FD\uFF0C\u8BF7\u5207\u6362\u5230\u300C\u624B\u52A8\u914D\u7F6E\u300D\u521B\u5EFA\u6253\u5F00\u5E94\u7528\u6216\u60AC\u6D6E\u7A97\u5FEB\u6377\u952E\u3002",hotkeysComposerAiError:"\u7F16\u6392\u6B65\u9AA4\u5931\u8D25\uFF1A{error}",hotkeysComposerActionTypeLabel:"\u5FEB\u6377\u952E\u52A8\u4F5C",hotkeysComposerWorkflowStepsLabel:"\u6267\u884C\u6B65\u9AA4\uFF08\u6309\u987A\u5E8F\u4F9D\u6B21\u8C03\u7528\uFF09",hotkeysComposerWorkflowAddStep:"\u6DFB\u52A0\u6B65\u9AA4",hotkeysComposerWorkflowPickerPlaceholder:"\u9009\u62E9\u8981\u8C03\u7528\u7684\u5E94\u7528\u529F\u80FD\u2026",hotkeysComposerWorkflowGroupSelf:"\u672C\u5E94\u7528\u529F\u80FD",hotkeysComposerWorkflowGroupOther:"\u5176\u4ED6\u5E94\u7528\u529F\u80FD",hotkeysComposerWorkflowEmpty:"\u6682\u672A\u6DFB\u52A0\u6B65\u9AA4\uFF0C\u8BF7\u4ECE\u4E0A\u65B9\u9009\u62E9\u6B65\u9AA4\u7C7B\u578B\u5E76\u70B9\u51FB\u300C\u6DFB\u52A0\u6B65\u9AA4\u300D\u3002",hotkeysComposerWorkflowInputLabel:"\u8F93\u5165\u53C2\u6570\uFF08JSON\uFF0C\u53EF\u9009\uFF09",hotkeysComposerWorkflowInputPlaceholder:'{"query": "{{prev.title}}"}',hotkeysComposerWorkflowInputHint:"\u652F\u6301\u7528 {{input.text}} / {{prev.xxx}} \u5F15\u7528\u4E0A\u4E00\u6B65\u8F93\u51FA\u5B57\u6BB5",hotkeysComposerWorkflowInputInvalid:"JSON \u683C\u5F0F\u6709\u8BEF\uFF0C\u8BF7\u68C0\u67E5\u62EC\u53F7\u4E0E\u5F15\u53F7\u3002",hotkeysComposerWorkflowStepMoveUp:"\u4E0A\u79FB\u6B65\u9AA4",hotkeysComposerWorkflowStepMoveDown:"\u4E0B\u79FB\u6B65\u9AA4",hotkeysComposerWorkflowStepRemove:"\u79FB\u9664\u6B65\u9AA4",hotkeysComposerNameLabel:"\u5FEB\u6377\u65B9\u5F0F\u540D\u79F0",hotkeysComposerNamePlaceholder:"\u4F8B\u5982\uFF1A\u6846\u9009\u622A\u5C4F\u95EE AI",hotkeysComposerShortcutLabel:"\u5F55\u5165\u5FEB\u6377\u952E",hotkeysComposerShortcutEmpty:"\u70B9\u51FB\u5F55\u5165\u5FEB\u6377\u952E",hotkeysComposerSave:"\u4FDD\u5B58\u4FEE\u6539",hotkeysComposerSaving:"\u4FDD\u5B58\u4E2D\u2026",hotkeysComposerNeedShortcut:"\u8BF7\u5148\u5F55\u5165\u4E00\u4E2A\u5305\u542B \u2318 / \u2325 / \u2303 \u7684\u5FEB\u6377\u952E\u3002",hotkeysComposerNeedSteps:"\u8BF7\u81F3\u5C11\u6DFB\u52A0\u4E00\u4E2A\u529F\u80FD\u6B65\u9AA4\uFF0C\u6216\u9009\u62E9\u5176\u4ED6\u52A8\u4F5C\u7C7B\u578B\u3002",hotkeysComposerNeedApp:"\u8BF7\u5148\u9009\u62E9\u6240\u5C5E\u5E94\u7528\u3002",hotkeysComposerExampleSingle:"\u6267\u884C\u300C{action}\u300D",hotkeysComposerExampleChain:"\u5148{first}\uFF0C\u518D{second}",settingsAppModelsHint:"\u6240\u6709\u5185\u7F6E\u4E0E\u81EA\u5EFA\u5E94\u7528\u5171\u7528\u6B64\u6A21\u578B\u4E0E\u5E76\u53D1\u914D\u7F6E\uFF0C\u5E38\u89C4\u7FFB\u8BD1\u3001\u603B\u7ED3\u4E0E\u95EE\u7B54\u8D70\u65E0\u4F1A\u8BDD\u76F4\u8FDE\uFF0C\u4E0D\u6C61\u67D3\u4F1A\u8BDD\u5217\u8868",settingsLlmConcurrencyTitle:"\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyDesc:"\u6240\u6709 APP \u7684\u76F4\u8FDE LLM API \u8BF7\u6C42\u5171\u4EAB\u6B64\u5E76\u53D1\u4E0A\u9650\uFF081\u2013100\uFF0C\u9ED8\u8BA4 20\uFF09\uFF0C\u8D85\u51FA\u90E8\u5206\u81EA\u52A8\u6392\u961F",settingsLlmConcurrencyReset:"\u6062\u590D\u9ED8\u8BA4 (20)",settingsLlmConcurrencyQueueStatus:"\u5F53\u524D\u8FD0\u884C {active} \xB7 \u6392\u961F {queued}",settingsLlmConcurrencySaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570\u4E3A {value}\u3002",settingsLlmConcurrencySaveError:"\u66F4\u65B0\u5E76\u53D1\u4E0A\u9650\u5931\u8D25\uFF1A{error}",settingsLlmConcurrencyDecrease:"\u51CF\u5C11\u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyIncrease:"\u589E\u52A0\u6700\u5927\u5E76\u53D1\u6570",settingsPrimaryModelTitle:"\u4E3B\u6A21\u578B\uFF08\u6DF1\u5EA6\u95EE\u7B54\u4E0E\u62A5\u544A\u751F\u6210\uFF09",settingsPrimaryModelDesc:"\u7528\u4E8E\u6DF1\u5EA6\u95EE\u7B54\u3001\u8BBA\u6587\u5BFC\u8BFB\u3001Word/PPT \u62A5\u544A\u64B0\u5199\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 High",settingsAuxiliaryModelTitle:"\u8F85\u52A9\u6A21\u578B\uFF08\u7FFB\u8BD1\u3001\u6458\u8981\u4E0E\u5F52\u7C7B\uFF09",settingsAuxiliaryModelDesc:"\u7528\u4E8E\u9010\u9875\u7FFB\u8BD1\u3001\u7F51\u9875\u63D0\u70BC\u3001\u81EA\u52A8\u6807\u7B7E\u7B49\u8F7B\u91CF\u9AD8\u9891\u4EFB\u52A1\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 Low",settingsModelReset:"\u6062\u590D\u9ED8\u8BA4",settingsModelDefaultTag:"\u9ED8\u8BA4",settingsModelSaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u914D\u7F6E\u3002",settingsModelResetDone:"\u5DF2\u6062\u590D\u4E3A\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\u3002",settingsModelSaveError:"\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u5931\u8D25\uFF1A{error}",settingsReopenOnboardingTitle:"\u5F00\u59CB\u6307\u5F15\u4E0E\u529F\u80FD\u4ECB\u7ECD",settingsReopenOnboardingDesc:"\u91CD\u65B0\u6253\u5F00\u53EF\u89C6\u5316\u5F15\u5BFC\uFF0C\u67E5\u770B\u534F\u4F5C\u6A21\u5F0F\u4E0E\u589E\u5F3A\u63D2\u4EF6\u8BF4\u660E",settingsReopenOnboardingBtn:"\u91CD\u65B0\u6253\u5F00\u5F00\u59CB\u6307\u5F15",settingsSttTitle:"\u8BED\u97F3\u8F93\u5165\uFF08\u6309\u4F4F\u8BF4\u8BDD\uFF09",settingsTtsTitle:"\u8BED\u97F3\u6717\u8BFB\uFF08TTS\uFF09",settingsVoiceRemote:"\u5F53\u524D\u4F7F\u7528\u8FDC\u7AEF API \xB7 {provider}",settingsVoiceLocal:"\u5F53\u524D\u4F7F\u7528\u672C\u5730\u63D0\u4F9B\u5546 \xB7 {provider}",settingsVoiceUnavailable:"\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u670D\u52A1",settingsVoiceReady:"\u5DF2\u5C31\u7EEA",settingsVoiceNotReady:"\u672A\u5C31\u7EEA",settingsSyncVoice:"\u68C0\u6D4B\u5E76\u5207\u6362\u8FDC\u7AEF API",settingsSyncingVoice:"\u68C0\u6D4B\u4E2D\u2026",settingsSyncVoiceDone:"\u5DF2\u5237\u65B0\u8BED\u97F3\u4E0E\u6717\u8BFB\u670D\u52A1\u914D\u7F6E\u3002",settingsSyncVoiceError:"\u5237\u65B0\u8BED\u97F3\u914D\u7F6E\u5931\u8D25\uFF1A{error}",settingsCuaPolicyTitle:"\u684C\u9762\u64CD\u63A7 (CUA) \u9ED8\u8BA4\u7B56\u7565",settingsCuaPolicyDesc:"\u5F53\u72EC\u7ACB\u5E94\u7528\u8BF7\u6C42\u63A7\u5236\u5C4F\u5E55\u6216\u952E\u9F20\u65F6\u7684\u9ED8\u8BA4\u5904\u7406\u65B9\u5F0F",settingsCuaAsk:"\u6BCF\u6B21\u8BE2\u95EE",settingsCuaDeny:"\u59CB\u7EC8\u62D2\u7EDD",settingsCuaSaved:"\u5DF2\u66F4\u65B0\u684C\u9762\u64CD\u63A7\u9ED8\u8BA4\u7B56\u7565\u3002",settingsBridgeTitle:"\u7CFB\u7EDF\u5065\u5EB7\u4E0E\u81EA\u52A8\u6392\u969C",settingsBridgeReady:"\u8FD0\u884C\u6B63\u5E38",settingsBridgeOffline:"\u9700\u8981\u6392\u969C",settingsOpenTroubleshoot:"\u81EA\u52A8\u6392\u969C \u2192",settingsAppsDirTitle:"\u5E94\u7528\u6E90\u7801\u76EE\u5F55",settingsApplicationsDirTitle:"\u5E94\u7528\u5B89\u88C5\u76EE\u5F55",settingsOpenInFinder:"\u5728 Finder \u6253\u5F00",settingsOpenFinderError:"\u65E0\u6CD5\u5728 Finder \u6253\u5F00\uFF1A{error}",troubleshootTitle:"\u81EA\u52A8\u6392\u969C",troubleshootChecking:"\u6B63\u5728\u68C0\u6D4B\u7CFB\u7EDF\u4E0E\u5E95\u5EA7\u72B6\u6001\u2026",troubleshootRecheck:"\u91CD\u65B0\u68C0\u6D4B",troubleshootAutoFixAll:"\u4E00\u952E\u81EA\u52A8\u4FEE\u590D",troubleshootFixing:"\u6B63\u5728\u4FEE\u590D\u2026",troubleshootFixOne:"\u4FEE\u590D",troubleshootFixDone:"\u5DF2\u5B8C\u6210\u81EA\u52A8\u4FEE\u590D\u5E76\u91CD\u65B0\u68C0\u6D4B\u3002",troubleshootNothingToFix:"\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u9879\u5747\u5DF2\u6B63\u5E38\u3002",troubleshootError:"\u6392\u969C\u6267\u884C\u5931\u8D25\uFF1A{error}",troubleshootIncomingTitle:"\u6765\u81EA\u72EC\u7ACB\u5E94\u7528\u7684\u6392\u969C\u8BF7\u6C42",troubleshootOverallOk:"\u5E95\u5EA7\u4E0E\u5168\u90E8\u670D\u52A1\u8FD0\u884C\u6B63\u5E38",troubleshootOverallAttention:"\u68C0\u6D4B\u5230\u4EE5\u4E0B\u9879\u76EE\u9700\u8981\u5904\u7406",troubleshootShowDetails:"\u67E5\u770B\u6280\u672F\u8BE6\u60C5",troubleshootHideDetails:"\u6536\u8D77\u6280\u672F\u8BE6\u60C5",troubleshootStatusOk:"\u6B63\u5E38",troubleshootStatusWarn:"\u5F85\u4F18\u5316",troubleshootStatusError:"\u5F02\u5E38",troubleshootAllGoodHint:"\u73B0\u5728\u53EF\u4EE5\u76F4\u63A5\u56DE\u5230\u72EC\u7ACB\u5E94\u7528\u7EE7\u7EED\u4F7F\u7528\uFF0C\u5E95\u5EA7\u4F1A\u81EA\u52A8\u4FDD\u6301\u9759\u9ED8\u8FDE\u63A5\u3002",moreActions:"\u66F4\u591A",repackApp:"\u4EC5\u91CD\u65B0\u6253\u5305",repackingApp:"\u6253\u5305\u4E2D\u2026",repackAndRelaunch:"\u91CD\u88C5\u5E76\u91CD\u542F",repackingAndRelaunching:"\u6B63\u5728\u91CD\u88C5\u2026",repackRelaunchSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5E76\u91CD\u542F\u300C{name}\u300D\u3002",revealSourceInFinder:"\u5728 Finder \u663E\u793A\u6E90\u7801",revealBundleInFinder:"\u5728 Finder \u663E\u793A\u5E94\u7528",uninstallApp:"\u5378\u8F7D\u5220\u9664",uninstallConfirmTitle:"\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\uFF1F",uninstallConfirmBody:"\u5C06\u4ECE ~/Applications \u79FB\u9664\u5E94\u7528\u5305\uFF0C\u5E76\u53EF\u540C\u65F6\u5220\u9664\u672C\u5730\u6E90\u7801\u76EE\u5F55\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002",uninstallRemoveFiles:"\u540C\u65F6\u5220\u9664\u672C\u5730\u9879\u76EE\u76EE\u5F55\uFF08\u4E0D\u53EF\u6062\u590D\uFF09",cancel:"\u53D6\u6D88",confirmDelete:"\u5378\u8F7D\u5E76\u5220\u9664",deleting:"\u6B63\u5728\u79FB\u9664\u2026",dialogClose:"\u5173\u95ED",sessionsTitle:"\u5BF9\u8BDD\u8BB0\u5F55",sessionsTabBuild:"\u6784\u5EFA\u4E0E\u8FED\u4EE3",sessionsTabRuntime:"\u8FD0\u884C\u8BB0\u5F55",sessionsEmptyBuild:"\u6682\u65E0\u6784\u5EFA\u6216\u8FED\u4EE3\u8BB0\u5F55\u3002",sessionsEmptyRuntime:"\u8BE5\u5E94\u7528\u5C1A\u672A\u4EA7\u751F\u8FD0\u884C\u8BB0\u5F55\u3002",sessionUntitled:"\u672A\u547D\u540D\u4F1A\u8BDD",sessionRunning:"\u8FDB\u884C\u4E2D",returnToBuildView:"\u56DE\u5230\u6784\u5EFA\u89C6\u56FE",openRawSession:"\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD",studioTitle:"\u65B0\u5EFA\u5E94\u7528",studioHeaderSubtitle:"\u5148\u7528\u8349\u56FE\u786E\u8BA4\uFF0C\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",iterateTitle:"\u5BF9\u8BDD\u4FEE\u6539",iterateHeaderSubtitle:"\u5148\u8BF4\u660E\u4FEE\u6539\u76EE\u6807\uFF0C\u6D89\u53CA\u754C\u9762\u6539\u52A8\u65F6\u518D\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioHeading:"\u60F3\u5BF9\u300C{name}\u300D\u505A\u4EC0\u4E48\u4FEE\u6539\uFF1F",iterateStudioSubtitle:"\u5148\u544A\u8BC9\u6211\u4F60\u60F3\u6539\u4EC0\u4E48\uFF0C\u9700\u8981\u8C03\u6574\u754C\u9762\u65F6\u4F1A\u5148\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioPlaceholder:"\u4F8B\u5982\uFF1A\u8C03\u6574\u6D6E\u7A97\u5E03\u5C40\u3001\u65B0\u589E\u4E00\u4E2A\u5FEB\u6377\u952E\u3001\u4FEE\u590D\u67D0\u4E2A\u6309\u94AE\u4EA4\u4E92\u6216\u8865\u5145\u65B0\u529F\u80FD\u2026",iterateStudioSubmit:"\u5F00\u59CB\u4FEE\u6539",iterateStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",iterateStartError:"\u542F\u52A8\u4FEE\u6539\u5931\u8D25\uFF1A{error}",studioStartError:"\u542F\u52A8\u521B\u5EFA\u5931\u8D25\uFF1A{error}",studioDraftFallback:"\u65B0\u5EFA\u5E94\u7528",studioStatusWorking:"\u6784\u5EFA\u4E2D",studioStatusWaitingAsk:"\u5F85\u786E\u8BA4",studioStatusWaitingApproval:"\u7B49\u5F85\u5BA1\u6279",studioStatusCompleted:"\u5DF2\u5B8C\u6210",studioStatusIdle:"\u5DF2\u6682\u505C",studioStatusError:"\u9700\u5904\u7406",studioAppDetail:"\u5E94\u7528\u8BE6\u60C5",studioViewFullSession:"\u5B8C\u6574\u4F1A\u8BDD",studioAiName:"APP \u4E2D\u5FC3",studioNarrativeWorking:"\u6B63\u5728\u4E3A\u4F60\u89C4\u5212\u5E76\u6784\u5EFA\u8FD9\u4E2A macOS \u5E94\u7528\uFF0C\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u7B7E\u540D\u5E76\u88C5\u8FDB\u300C\u5E94\u7528\u7A0B\u5E8F\u300D\u3002",studioNarrativeAsk:"\u8BF7\u5148\u786E\u8BA4\u4E0B\u9762\u7684\u754C\u9762\u4E0E\u4EA4\u4E92\u65B9\u6848\uFF0C\u9009\u597D\u540E\u6211\u5C06\u7EE7\u7EED\u5B9E\u73B0\u5E76\u6253\u5305\u3002",studioNarrativeApproval:"\u6784\u5EFA\u8FC7\u7A0B\u89E6\u53D1\u4E86\u4E00\u9879\u9700\u8981\u4F60\u786E\u8BA4\u7684\u64CD\u4F5C\uFF0C\u8BF7\u5BA1\u6279\u540E\u7EE7\u7EED\u3002",studioNarrativeDone:"\u5DF2\u6784\u5EFA\u5E76\u7B7E\u540D\u5B8C\u6210\uFF0C\u968F\u65F6\u53EF\u4EE5\u6253\u5F00\u4F53\u9A8C\u6216\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u8C03\u6574\u3002",studioNarrativeIdle:"\u5F53\u524D\u6784\u5EFA\u5DF2\u6682\u505C\uFF0C\u4F60\u53EF\u4EE5\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\u6216\u5FAE\u8C03\u8981\u6C42\u3002",studioWorkingInline:"\u6B63\u5728\u8BBE\u8BA1\u4E0E\u6784\u5EFA\u2026",sessionApprovalBadge:"\u9700\u8981\u4F60\u7684\u5BA1\u6279",sessionApprovalFallbackReason:"\u6784\u5EFA\u52A9\u624B\u8BF7\u6C42\u6267\u884C\u8BE5\u64CD\u4F5C\uFF0C\u786E\u8BA4\u540E\u5C06\u7EE7\u7EED\u63A8\u8FDB\u3002",sessionApprovalAllowOnce:"\u5141\u8BB8\u672C\u6B21",sessionApprovalReject:"\u62D2\u7EDD",sessionApprovalResolving:"\u63D0\u4EA4\u4E2D\u2026",sessionApprovalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",sessionApprovalRemoteNotice:"\u5F53\u524D\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85\u5BA1\u6279\uFF0C\u8BF7\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u786E\u8BA4",sessionApprovalGoApprove:"\u524D\u5F80\u5BA1\u6279 \u2192",activityThinking:"\u6B63\u5728\u601D\u8003\u5E76\u89C4\u5212\u4E0B\u4E00\u6B65\u2026",activityWriteFile:"\u6B63\u5728\u7F16\u5199 {detail}",activityWriteFallback:"\u6B63\u5728\u7F16\u5199\u5E94\u7528\u4EE3\u7801\u2026",activityReadFile:"\u6B63\u5728\u67E5\u9605 {detail}",activityReadFallback:"\u6B63\u5728\u67E5\u9605\u9879\u76EE\u6587\u4EF6\u2026",activityRunBash:"\u6B63\u5728\u6267\u884C\u547D\u4EE4 {detail}",activityRunBashFallback:"\u6B63\u5728\u6267\u884C\u7EC8\u7AEF\u547D\u4EE4\u2026",activityWebSearch:"\u6B63\u5728\u68C0\u7D22\u8D44\u6599\u2026",activityWebSearchDetail:"\u6B63\u5728\u68C0\u7D22 {detail}",activityRunCode:"\u6B63\u5728\u6267\u884C\u6784\u5EFA\u811A\u672C\u2026",activityRunCodeDetail:"\u6B63\u5728\u6267\u884C {detail}",activitySubagent:"\u6B63\u5728\u534F\u8C03\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsRunning:"\u6B63\u5728\u5E76\u884C\u8FD0\u884C {count} \u4E2A\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsPill:"{count} \u4E2A\u5B50\u4EFB\u52A1\u5E76\u884C",activityToolGeneric:"\u6B63\u5728\u4F7F\u7528 {tool}\u2026",activityToolGenericDetail:"\u6B63\u5728\u4F7F\u7528 {tool} \xB7 {detail}",activityRecentLabel:"\u6700\u8FD1\uFF1A{action}",studioSteerPlaceholder:"\u7EE7\u7EED\u8865\u5145\u8981\u6C42\u6216\u5FAE\u8C03\u754C\u9762\u2026",studioSteerSend:"\u53D1\u9001",studioSteerSending:"\u53D1\u9001\u4E2D\u2026",studioSteerSent:"\u5DF2\u53D1\u9001\u7ED9\u6784\u5EFA\u52A9\u624B\u3002",studioSteerError:"\u53D1\u9001\u5931\u8D25\uFF1A{error}",studioStopRun:"\u505C\u6B62",studioStopping:"\u505C\u6B62\u4E2D\u2026",studioCompletionTitle:"\u5E94\u7528\u5DF2\u5C31\u7EEA",studioCompletionDesc:"\u5DF2\u5B89\u88C5\u5230\u300C\u5E94\u7528\u7A0B\u5E8F\u300D \xB7 \u5DF2\u7B7E\u540D",studioLaunchNow:"\u7ACB\u5373\u6253\u5F00",studioViewDetail:"\u5E94\u7528\u8BE6\u60C5",studioOpenFullChat:"\u5B8C\u6574\u4F1A\u8BDD",studioLatestReplyLabel:"\u6700\u65B0\u8FDB\u5C55",skipSelfVerifyLabel:"\u8BA9 Agent \u81EA\u52A8\u6821\u9A8C APP \u529F\u80FD",skipSelfVerifyHint:"\u9ED8\u8BA4\u5173\u95ED\u4EE5\u52A0\u5FEB\u4EA4\u4ED8\u901F\u5EA6\uFF1B\u5F00\u542F\u540E\u6784\u5EFA\u5B8C\u6210\u5C06\u7531 Agent \u81EA\u52A8\u622A\u56FE\u5E76\u6821\u9A8C\u6838\u5FC3\u529F\u80FD",modelDefault:"\u9ED8\u8BA4\u6A21\u578B",modelLoading:"\u52A0\u8F7D\u6A21\u578B\u2026",modelLabel:"\u6A21\u578B",modelEffortLabel:"\u63A8\u7406\u5F3A\u5EA6",modelEffortDefault:"\u9ED8\u8BA4",modelMenuAria:"\u9009\u62E9\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6",modelSearchPlaceholder:"\u641C\u7D22\u6A21\u578B\u6216\u63D0\u4F9B\u5546\u2026",modelEmpty:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",retryAction:"\u91CD\u8BD5",voiceHoldLabel:"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",voiceHoldOnlyLabel:"\u6309\u4F4F\u8BF4\u8BDD",voiceToggleOnlyLabel:"\u70B9\u51FB\u8BF4\u8BDD",voiceHybridHint:"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3",voiceStartingLabel:"\u51C6\u5907\u4E2D\u2026",voiceReleaseLabel:"\u677E\u5F00\u5B8C\u6210",voiceTapStopLabel:"\u70B9\u51FB\u5B8C\u6210",voiceCancelLabel:"\u53D6\u6D88\u5F55\u97F3",voiceTranscribing:"\u8BC6\u522B\u4E2D\u2026",voiceUnavailable:"\u8BED\u97F3\u4E0D\u53EF\u7528",voicePermissionDenied:"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",voiceTooShort:"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED",voiceEmptyResult:"\u672A\u8BC6\u522B\u5230\u8BED\u97F3",voiceError:"\u8BC6\u522B\u5931\u8D25\uFF1A{error}",voiceErrorShort:"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",timelineTitle:"\u6784\u5EFA\u8FDB\u5EA6",timelinePreparingTitle:"\u6B63\u5728\u6784\u601D\u65B9\u6848\u5E76\u7ED8\u5236\u754C\u9762\u8349\u56FE\u2026",timelinePreparingDesc:"\u7A0D\u540E\u5C06\u5C55\u793A\u53EF\u4EA4\u4E92\u8349\u56FE\u4F9B\u4F60\u786E\u8BA4\u3002\u968F\u65F6\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u67E5\u770B\u5B8C\u6574\u4F1A\u8BDD\u300D\u67E5\u770B\u8BE6\u7EC6\u8FC7\u7A0B\u3002",timelineIdleEmptyTitle:"\u7B49\u5F85\u4E0B\u4E00\u6B65\u6307\u793A",timelineIdleEmptyDesc:"\u53EF\u5728\u4E0B\u65B9\u8F93\u5165\u6216\u6309\u4F4F\u8BF4\u8BDD\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\uFF0C\u6216\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u3002",timelineProgressSteps:"\u5DF2\u5B8C\u6210 {done} / {total} \u9879",timelineParallelTag:"\u5E76\u884C",timelineParallelBranch:"\u5206\u652F {index}",timelineStatusPending:"\u5F85\u5F00\u59CB",timelineStatusActive:"\u8FDB\u884C\u4E2D",timelineStatusPaused:"\u5DF2\u6682\u505C",timelineStatusBlocked:"\u53D7\u963B",timelineStatusDone:"\u5DF2\u5B8C\u6210",timelineStatusRetired:"\u5DF2\u8DF3\u8FC7",timelineExpand:"\u5C55\u5F00",timelineCollapse:"\u6536\u8D77",timelineRemainingMin:"\u9884\u8BA1\u5269\u4F59 {min} \u5206\u949F",askBadge:"\u754C\u9762\u8349\u56FE\u786E\u8BA4",askVisualBadge:"\u53EF\u4EA4\u4E92\u9884\u89C8",askMultiSelectHint:"\u53EF\u591A\u9009",askSingleSelectHint:"\u5355\u9009\u4E00\u9879",askZoomIn:"\u5168\u5C4F\u9884\u89C8",askOpenFullscreen:"\u5168\u5C4F\u9884\u89C8\u4E0E\u9009\u62E9",askOptionsHeading:"\u9009\u62E9\u65B9\u6848",askSingleView:"\u5355\u56FE\u5168\u5C4F",askZoomTitle:"\u539F\u578B\u5168\u5C4F\u9884\u89C8",askCompareAll:"\u5E76\u6392\u5BF9\u6BD4",askCompareTitle:"\u65B9\u6848\u5E76\u6392\u5BF9\u6BD4",askCompareFit:"\u9002\u914D\u89C6\u56FE",askCompareActual:"\u539F\u59CB\u6BD4\u4F8B 1:1",askSelectThisOption:"\u9009\u62E9\u6B64\u65B9\u6848",askSelectedOption:"\u5DF2\u9009\u62E9",askLoadingVisual:"\u6B63\u5728\u52A0\u8F7D\u8349\u56FE\u9884\u89C8\u2026",askVisualLoadError:"\u8349\u56FE\u52A0\u8F7D\u5931\u8D25\uFF1A{error}",askCustomPlaceholder:"\u8865\u5145\u4FEE\u6539\u610F\u89C1\u6216\u504F\u597D\uFF08\u53EF\u9009\uFF09\u2026",askSubmit:"\u786E\u8BA4\u5E76\u7EE7\u7EED",askSubmitting:"\u63D0\u4EA4\u4E2D\u2026",askSubmitError:"\u63D0\u4EA4\u786E\u8BA4\u5931\u8D25\uFF1A{error}",askStepProgress:"\u7B2C {current} / {total} \u9898",askPrev:"\u4E0A\u4E00\u9879",askNext:"\u4E0B\u4E00\u9879",askSelectRequired:"\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u65B9\u6848\u6216\u586B\u5199\u8865\u5145\u610F\u89C1\u3002",askNeedConfirm:"\u9700\u8981\u4F60\u786E\u8BA4",askLetAiDecide:"\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\uFF0C\u4E0D\u518D\u8BE2\u95EE",askLetAiDecidePayload:"\u8BF7\u7531\u4F60\u81EA\u4E3B\u51B3\u5B9A\u5269\u4F59\u7EC6\u8282\uFF0C\u4E0D\u8981\u518D\u7EE7\u7EED\u8BE2\u95EE\uFF0C\u76F4\u63A5\u6309\u6700\u4F73\u65B9\u6848\u5B9E\u73B0\u5E76\u6253\u5305\u4EA4\u4ED8\u3002",detailCapabilitiesSection:"\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3 (Schema)",detailCapabilitiesDesc:"\u5176\u4ED6 DSH \u63D2\u4EF6\u6216 Agent \u53EF\u901A\u8FC7 Typert \u53D1\u73B0\u5E76\u8C03\u7528\u8BE5\u5E94\u7528\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3\u3002",detailCapabilitiesEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u5728 app.json \u4E2D\u58F0\u660E\u5BF9\u5916\u66B4\u9732\u7684\u80FD\u529B\u63A5\u53E3\u3002",detailCapabilityMode_headless:"\u65E0\u5934\u540E\u53F0 (headless)",detailCapabilityMode_uiRpc:"\u754C\u9762 RPC (ui-rpc)",detailCapabilityReadOnly:"\u53EA\u8BFB",detailCapabilityMutating:"\u64CD\u4F5C",detailCapabilitySchemaInput:"\u8F93\u5165 Schema",detailCapabilitySchemaOutput:"\u8F93\u51FA Schema",detailCapabilityWakeMode:"\u5524\u9192\uFF1A{mode}",detailProDetailsShow:"\u4E13\u4E1A\u8BE6\u60C5",detailProDetailsHide:"\u6536\u8D77\u4E13\u4E1A\u8BE6\u60C5",detailInteropSection:"\u4E92\u901A\u4E0E\u6743\u9650",detailCrossAppSectionTitle:"\u8DE8\u5E94\u7528\u4E0E DSH \u6743\u9650",detailInteropProvidedTitle:"\u5BF9\u5916\u63D0\u4F9B\u7684\u529F\u80FD",detailInteropProvidedDesc:"\u63A7\u5236\u54EA\u4E9B\u5E94\u7528\u3001\u5BF9\u8BDD\u6216\u63D2\u4EF6\u53EF\u4EE5\u4F7F\u7528\u6B64\u5E94\u7528\u63D0\u4F9B\u7684\u529F\u80FD\u3002",detailInteropShowSchema:"\u67E5\u770B\u63A5\u53E3\u5B9A\u4E49",detailInteropHideSchema:"\u6536\u8D77\u63A5\u53E3\u5B9A\u4E49",detailCapModeHeadless:"\u540E\u53F0\u9759\u9ED8",detailCapModeHeadlessTooltip:"\u540E\u53F0\u9759\u9ED8\u6267\u884C\uFF0C\u65E0\u9700\u8DF3\u8F6C\u754C\u9762",detailCapModeUiRpc:"\u524D\u53F0\u5524\u8D77",detailCapModeUiRpcTooltip:"\u524D\u53F0\u663E\u793A\u6267\u884C\uFF0C\u672A\u6253\u5F00\u65F6\u4F1A\u81EA\u52A8\u5524\u9192\u5E76\u8DF3\u8F6C\u754C\u9762",detailCapAudienceApps:"\u5E94\u7528",detailCapAudienceDsh:"DSH",detailCapAudiencePlugins:"\u63D2\u4EF6",detailCapAudienceNone:"\u672A\u5F00\u653E",detailInteropAllowOtherApps:"\u5141\u8BB8\u5176\u4ED6\u5E94\u7528\u8C03\u7528",detailInteropAllowDsh:"\u5141\u8BB8 DSH \u5BF9\u8BDD\u8C03\u7528",detailInteropAllowDshHint:"\u5F00\u542F\u540E\u901A\u8FC7\u52A8\u6001 Skill \u4E0E\u7EDF\u4E00\u5DE5\u5177 app_center_call \u4F9B DSH \u4E3B\u5BF9\u8BDD\u6309\u9700\u8C03\u7528",detailInteropAllowPlugins:"\u5141\u8BB8\u5176\u4ED6\u63D2\u4EF6\u8C03\u7528",detailInteropDshToolLabel:"Skill\uFF1A{skill} \xB7 {tool}",detailInteropOutboundTitle:"\u6B64\u5E94\u7528\u53EF\u4EE5\u8C03\u7528\u4EC0\u4E48",detailInteropCallOtherAppsTitle:"\u8C03\u7528\u5176\u4ED6\u5E94\u7528\u7684\u529F\u80FD",detailInteropCallOtherAppsDesc:"\u5141\u8BB8\u6B64\u5E94\u7528\u8C03\u7528\u4F60\u5B89\u88C5\u7684\u5176\u4ED6\u5E94\u7528\u6240\u63D0\u4F9B\u7684\u529F\u80FD\u3002",detailInteropScopeAll:"\u5168\u90E8\u5E94\u7528",detailInteropScopeSelected:"\u4EC5\u9650\u6307\u5B9A",detailInteropTargetsEmpty:"\u76EE\u524D\u8FD8\u6CA1\u6709\u5176\u4ED6\u5E94\u7528\u5BF9\u5916\u63D0\u4F9B\u529F\u80FD\u3002",detailInteropTargetCount:"{selected}/{total} \u9879",detailInteropTargetDisabledNote:"\u5BF9\u65B9\u672A\u5F00\u653E\u5176\u4ED6\u5E94\u7528\u8C03\u7528",detailInteropDshDelegationTitle:"\u4EA4\u7ED9 DSH \u505A\u6DF1\u5EA6\u7814\u7A76",detailInteropDshDelegationDesc:"\u5141\u8BB8\u6B64\u5E94\u7528\u5728\u6307\u5B9A\u6587\u4EF6\u5939\u5F00\u542F\u65B0\u7684 DSH \u4E3B\u5BF9\u8BDD\uFF0C\u7528\u4E8E\u8BBA\u6587\u590D\u73B0\u3001\u4EE3\u7801\u5B9E\u9A8C\u7B49\u6DF1\u5EA6\u4EFB\u52A1\uFF0C\u5E76\u663E\u793A\u8DF3\u8F6C\u5361\u7247\u3002",detailCuaPolicyTitle:"\u684C\u9762\u63A7\u5236\u6743\u9650 (CUA)",detailCuaPolicyDesc:"\u51B3\u5B9A\u6B64\u5E94\u7528\u6267\u884C\u8DE8\u8F6F\u4EF6\u684C\u9762\u70B9\u51FB\u3001\u8F93\u5165\u6216\u81EA\u52A8\u7FFB\u9875\u65F6\u7684\u786E\u8BA4\u7B56\u7565\u3002",detailCuaPolicy_allow_always:"\u59CB\u7EC8\u5141\u8BB8",detailCuaPolicy_ask:"\u6BCF\u6B21\u8BE2\u95EE",detailCuaPolicy_deny:"\u62D2\u7EDD",detailCuaPolicySaved:"\u684C\u9762\u63A7\u5236\u6743\u9650\u7B56\u7565\u5DF2\u66F4\u65B0\u3002",detailCuaPolicySaveError:"\u66F4\u65B0\u684C\u9762\u63A7\u5236\u6743\u9650\u5931\u8D25\uFF1A{error}",detailInteropSaved:"\u4E92\u901A\u6743\u9650\u5DF2\u66F4\u65B0\u3002",detailInteropSaveError:"\u66F4\u65B0\u4E92\u901A\u6743\u9650\u5931\u8D25\uFF1A{error}",detailProSectionTitle:"\u5F00\u53D1\u8005\u4E0E\u6280\u672F\u4FE1\u606F",detailProMetaLabel:"\u5E94\u7528\u4FE1\u606F",detailProSystemCapsLabel:"\u7CFB\u7EDF\u5E95\u5C42\u80FD\u529B",detailProActionsLabel:"\u7EF4\u62A4\u4E0E\u76EE\u5F55",detailProSessionsLabel:"\u4F1A\u8BDD\u4E0E\u6784\u5EFA\u8BB0\u5F55",settingsCreationModeTitle:"\u521B\u4F5C\u65B9\u5F0F",settingsCreationModeHint:"\u51B3\u5B9A\u65B0\u5EFA\u6216\u4FEE\u6539\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u786E\u8BA4\u6280\u672F\u7EC6\u8282\u3002",settingsAssistantSection:"\u8BED\u97F3\u4E0E\u684C\u9762\u52A9\u624B",settingsAssistantVoiceTitle:"\u8BED\u97F3\u8F93\u5165\u4E0E\u6717\u8BFB",settingsAssistantHelperTitle:"\u684C\u9762\u8F85\u52A9\u670D\u52A1",settingsAssistantReady:"\u5C31\u7EEA",settingsAssistantNeedsAuth:"\u9700\u8981\u6388\u6743",settingsAssistantNotStarted:"\u672A\u542F\u52A8",settingsAssistantVoiceReadyDesc:"\u8BED\u97F3\u542C\u5199\u4E0E\u6717\u8BFB\u5747\u5DF2\u53EF\u7528\u3002",settingsAssistantVoiceNeedsSyncDesc:"\u6B63\u5728\u4F7F\u7528\u9ED8\u8BA4\u914D\u7F6E\u6216\u5C1A\u672A\u5C31\u7EEA\uFF0C\u53EF\u4E00\u952E\u540C\u6B65\u3002",settingsAssistantHelperReadyDesc:"\u5168\u5C40\u5FEB\u6377\u952E\u3001\u60AC\u6D6E\u7A97\u4E0E\u9EA6\u514B\u98CE\u6743\u9650\u5DF2\u5C31\u7EEA\u3002",settingsAssistantHelperAuthDesc:"\u8BF7\u5728\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u9EA6\u514B\u98CE\u6216\u8F85\u52A9\u529F\u80FD\u6743\u9650\u3002",settingsAssistantHelperStoppedDesc:"\u542F\u52A8\u684C\u9762\u8F85\u52A9\u670D\u52A1\u4EE5\u542F\u7528\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\u3002",settingsAdvancedToggleShow:"\u9AD8\u7EA7\u4E0E\u5F00\u53D1\u8005\u9009\u9879",settingsAdvancedToggleHide:"\u6536\u8D77\u9AD8\u7EA7\u4E0E\u5F00\u53D1\u8005\u9009\u9879",settingsAdvancedHint:"\u6A21\u578B\u914D\u7F6E\u3001\u5E76\u53D1\u961F\u5217\u3001\u63D2\u4EF6\u4F5C\u7528\u57DF\u3001CUA \u6743\u9650\u7B56\u7565\u4E0E\u672C\u5730\u6280\u672F\u8BCA\u65AD\u3002",settingsTechDiagnosticsTitle:"\u6280\u672F\u8BCA\u65AD\u4E0E\u672C\u5730\u76EE\u5F55",rowConfigSummary:"\u7BA1\u7406\u534F\u4F5C\u6A21\u5F0F\u3001\u589E\u5F3A\u63D2\u4EF6\u8303\u56F4\u4E0E\u684C\u9762\u5E94\u7528\u80FD\u529B",rowConfigOpenSettings:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00\u5B8C\u6574\u8BBE\u7F6E \u2192",rowConfigModeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",rowConfigScopesLabel:"\u589E\u5F3A\u63D2\u4EF6\u4F5C\u7528\u8303\u56F4",homeTabMyApps:"\u6211\u7684\u5E94\u7528",homeTabDiscover:"\u53D1\u73B0",discoverFilterHideInstalled:"\u9690\u85CF\u5DF2\u5B89\u88C5",discoverEmptyAllInstalled:"\u6240\u6709\u5185\u7F6E\u63A8\u8350\u5E94\u7528\u5747\u5DF2\u5B89\u88C5\u3002",discoverShowAllInstalled:"\u663E\u793A\u5168\u90E8\u5E94\u7528",discoverBrowseAction:"\u6D4F\u89C8\u300C\u53D1\u73B0\u300D\u63A8\u8350\u5E94\u7528 \u2192",myAppsPendingUpgradeBadge:"\u53EF\u5E73\u6ED1\u5347\u7EA7",myAppsSettingsBtn:"\u5E94\u7528\u8BBE\u7F6E",installConfirmFloatingTitle:"\u786E\u8BA4\u5B89\u88C5\u60AC\u6D6E\u7A97\u5E94\u7528",installConfirmFloatingNotice:"\u6B64\u5E94\u7528\u4E3A\u7EAF\u60AC\u6D6E\u7A97\u5F62\u6001\uFF0C\u5C06\u4EC5\u5B89\u88C5\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E\uFF08\u4E0D\u4F1A\u5360\u636E\u4FA7\u8FB9\u680F\uFF09",installConfirmFloatingShortcutLabel:"\u9ED8\u8BA4\u5168\u5C40\u5FEB\u6377\u952E",installConfirmFloatingCapsLabel:"\u58F0\u660E\u7684\u80FD\u529B\u6743\u9650",installConfirmFloatingBadge:"\u7EAF\u60AC\u6D6E\u7A97\u5F62\u6001",installConfirmStandaloneNotice:"\u6B64\u5E94\u7528\u4E0D\u542B\u4FA7\u8FB9\u680F\u4E3B\u89C6\u56FE\uFF0C\u5C06\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528\u3002",installConfirmModeLabel:"\u9009\u62E9\u5B89\u88C5\u5F62\u6001",appSettingsTitle:"\u5E94\u7528\u8BBE\u7F6E",appSettingsEmpty:"\u6B64\u5E94\u7528\u6682\u65E0\u989D\u5916\u53EF\u914D\u7F6E\u9879\u3002",appSettingsLoading:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u8BBE\u7F6E\u2026",appSettingsSaved:"\u8BBE\u7F6E\u5DF2\u4FDD\u5B58\u3002",appSettingsSaveError:"\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",appSettingsBrowsePath:"\u9009\u62E9\u2026",appSettingsClearPath:"\u6E05\u9664",appSettingsGroupGeneral:"\u5E38\u89C4\u8BBE\u7F6E",appSettingsCustomSectionTitle:"\u6269\u5C55\u8BBE\u7F6E\u9762\u677F",appSettingsSecretPlaceholder:"\u8F93\u5165\u654F\u611F\u914D\u7F6E\u503C\u2026",appSettingsPathPlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u8DEF\u5F84\u2026",detailTabSettings:"\u5E94\u7528\u8BBE\u7F6E",detailTabCapabilities:"\u80FD\u529B\u4E0E\u4E92\u901A",detailTabHotkeys:"\u5FEB\u6377\u952E",detailTabAdvanced:"\u9AD8\u7EA7\u4E0E\u4F1A\u8BDD",detailDisplaySectionTitle:"\u5C55\u793A\u5F62\u6001\u4E0E\u5916\u89C2",detailDisplayIdentityRowTitle:"\u540D\u79F0\u3001\u7B80\u4ECB\u4E0E\u56FE\u6807",detailDisplayIdentityRowDesc:"\u81EA\u5B9A\u4E49\u6B64\u5E94\u7528\u5728\u4FA7\u680F\u548C\u7CFB\u7EDF\u4E2D\u7684\u540D\u79F0\u3001\u8BF4\u660E\u4E0E\u56FE\u6807",detailDisplayModeRowTitle:"\u5C55\u793A\u5F62\u6001",detailDisplayModeRowDesc:"\u9009\u62E9\u56FA\u5B9A\u5230 DSH \u4FA7\u680F\u3001\u72EC\u7ACB macOS \u5E94\u7528\u5305\u6216\u4E24\u8005\u540C\u65F6\u542F\u7528",detailDisplayModeSaved:"\u5C55\u793A\u5F62\u6001\u5DF2\u66F4\u65B0\u3002",detailDisplayModeSaveError:"\u66F4\u65B0\u5C55\u793A\u5F62\u6001\u5931\u8D25\uFF1A{error}",detailUpgradeTitle:"\u53D1\u73B0\u65B0\u7248 v{toVersion}\uFF08\u5F53\u524D v{fromVersion}\uFF09",detailUpgradeDesc:"\u68C0\u6D4B\u5230\u4F60\u66FE\u5B9A\u5236\u4FEE\u6539\u8FC7\u672C\u5730\u4EE3\u7801\uFF0C\u4E3A\u907F\u514D\u8986\u76D6\u4F60\u7684\u6539\u52A8\uFF0C\u53EF\u4EA4\u7ED9 AI \u81EA\u52A8\u4E09\u65B9\u5408\u5E76\u5347\u7EA7\uFF0C\u6216\u5148\u521B\u5EFA Git \u5907\u4EFD\u5206\u652F\u518D\u91CD\u7F6E\u4E3A\u5B98\u65B9\u65B0\u7248\u3002",detailUpgradeChangedFiles:"\u6D89\u53CA {count} \u4E2A\u81EA\u5B9A\u4E49\u6587\u4EF6",detailUpgradeAiMerge:"\u4EA4\u7ED9 AI \u5E73\u6ED1\u5347\u7EA7",detailUpgradeAiMerging:"\u6B63\u5728\u542F\u52A8 AI \u5347\u7EA7\u2026",detailUpgradeResetUpstream:"\u5907\u4EFD\u5E76\u91CD\u7F6E\u4E3A\u5B98\u65B9\u65B0\u7248",detailUpgradeResetting:"\u6B63\u5728\u5907\u4EFD\u5E76\u91CD\u7F6E\u2026",detailUpgradeResetConfirm:"\u5C06\u81EA\u52A8\u521B\u5EFA\u5907\u4EFD\u5206\u652F\u4FDD\u5B58\u5F53\u524D\u5B9A\u5236\u4EE3\u7801\uFF0C\u5E76\u91CD\u7F6E\u4E3A\u5B98\u65B9 v{toVersion}\uFF08\u4FDD\u7559\u5E94\u7528\u6570\u636E\u76EE\u5F55 data/\uFF09\u3002\u786E\u5B9A\u7EE7\u7EED\uFF1F",detailUpgradeDismiss:"\u6682\u7F13",detailUpgradeResetDone:"\u5DF2\u91CD\u7F6E\u4E3A\u5B98\u65B9 v{version}\uFF08\u539F\u5B9A\u5236\u4EE3\u7801\u5DF2\u5907\u4EFD\u81F3 {branch}\uFF09\u3002",detailUpgradeResetDoneNoBranch:"\u5DF2\u91CD\u7F6E\u4E3A\u5B98\u65B9 v{version}\u3002",detailUpgradeDismissed:"\u5DF2\u6682\u7F13\u5347\u7EA7\u63D0\u9192\uFF0C\u4E4B\u540E\u4ECD\u53EF\u968F\u65F6\u5728\u5E94\u7528\u8BE6\u60C5\u4E2D\u5347\u7EA7\u3002",detailUpgradeError:"\u5347\u7EA7\u64CD\u4F5C\u5931\u8D25\uFF1A{error}",detailAdvancedSchemasTitle:"\u5BF9\u5916\u80FD\u529B\u63A5\u53E3\u5B9A\u4E49 (JSON Schema)",detailAdvancedPackageLabel:"\u63D2\u4EF6\u5305\u540D",embeddedUpgradePill:"\u4EA4\u7ED9 AI \u5E73\u6ED1\u5347\u7EA7",embeddedUpgradeTooltip:"\u53D1\u73B0\u5B98\u65B9\u65B0\u7248 v{version}\uFF0C\u70B9\u51FB\u4EA4\u7ED9 AI \u4FDD\u7559\u5B9A\u5236\u5E76\u5E73\u6ED1\u5347\u7EA7",embeddedInitGateTitle:"\u8BF7\u5148\u5B8C\u6210 APP \u4E2D\u5FC3\u521D\u59CB\u5316\u5F15\u5BFC",embeddedInitGateDesc:"\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\u540E\uFF0C\u5373\u53EF\u542F\u7528\u672C\u5730\u6865\u63A5\u3001\u8BED\u97F3\u4E0E\u8DE8\u5E94\u7528\u80FD\u529B\u5E76\u7ACB\u5373\u6253\u5F00\u300C{name}\u300D\u3002",embeddedInitGateAction:"\u524D\u5F80\u5B8C\u6210\u521D\u59CB\u5316\u5F15\u5BFC",bundleConfigStatusInstalled:"\u5DF2\u5C31\u7EEA",bundleConfigStatusNotReady:"\u6B63\u5728\u540C\u6B65",bundleConfigOpenFullSettings:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00\u5B8C\u6574\u8BBE\u7F6E\uFF08\u80FD\u529B\u4E92\u901A / \u5FEB\u6377\u952E / \u9AD8\u7EA7\uFF09",bundleConfigOpenApp:"\u6253\u5F00\u5E94\u7528",bundleConfigDisplayModeLabel:"\u5C55\u793A\u5F62\u6001",bundleConfigFloatingBadge:"\u7EAF\u60AC\u6D6E\u7A97\u5F62\u6001",bundleConfigAppNotSynced:"\u8BE5\u5E94\u7528\u63D2\u4EF6\u6B63\u5728\u521D\u59CB\u5316\u540C\u6B65\u4E2D\uFF0C\u8BF7\u7A0D\u5019\u6216\u5728 APP \u4E2D\u5FC3\u67E5\u770B\u3002",onboardingStep2PresetDefaultTitle:"\u63A8\u8350\u9ED8\u8BA4",onboardingStep2PresetDefaultBadge:"\u63A8\u8350",onboardingStep2PresetDefaultDesc:"\u4EC5\u5728 APP \u4E2D\u5FC3\u4F1A\u8BDD\u4E2D\u542F\u7528 Better PTC \u4E0E Better Ask\uFF0C\u4E0D\u5F71\u54CD\u65E5\u5E38\u666E\u901A DSH \u5BF9\u8BDD\uFF1BGenUI \u5168\u4F1A\u8BDD\u5185\u7F6E\u53EF\u7528\u3002",onboardingStep2PresetCustomTitle:"\u81EA\u5B9A\u4E49\u4F5C\u7528\u57DF",onboardingStep2PresetCustomDesc:"\u6309\u9700\u52FE\u9009\u662F\u5426\u5C06 Better PTC \u6216 Better Ask \u540C\u6B65\u5E94\u7528\u5230\u6240\u6709 DSH \u5BF9\u8BDD\u3002",onboardingStep2DefaultSummaryPtc:"Better PTC \xB7 \u4EC5 APP \u4E2D\u5FC3\u4F1A\u8BDD",onboardingStep2DefaultSummaryAsk:"Better Ask \xB7 \u4EC5 APP \u4E2D\u5FC3\u4F1A\u8BDD",onboardingStep2DefaultSummaryGenui:"GenUI \xB7 \u968F\u5305\u5185\u7F6E\u5168\u4F1A\u8BDD\u53EF\u7528",onboardingStep2CheckPtc:"\u5C06 Better PTC \u540C\u6B65\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",onboardingStep2CheckAsk:"\u5C06 Better Ask \u540C\u6B65\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",onboardingPtcDeadlineLabel:"60s \u8D85\u65F6\u7EA2\u7EBF",onboardingPtcBetterPausedLong:"\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6 (90s+)",onboardingPtcBetterResumeDone:"\u6062\u590D \xB7 12s \u5B8C\u6210",onboardingPtcAbortLabel:"\u8D85\u65F6\u4E2D\u65AD",onboardingAskDemoNav1:"\u4ECA\u65E5\u6982\u89C8",onboardingAskDemoNav2:"\u6587\u6863\u5E93",onboardingAskDemoNav3:"\u77E5\u8BC6\u56FE\u8C31",onboardingAskDemoSynced:"\u5DF2\u540C\u6B65",onboardingAskDemoDocTitle:"\u5468\u62A5\u4E0E\u4EFB\u52A1\u8FDB\u5EA6",onboardingAskDemoChartLabel:"\u672C\u5468\u5B8C\u6210\u8D8B\u52BF",onboardingAskDemoKpiTitle:"\u81EA\u52A8\u5316\u6210\u529F\u7387",onboardingAskDemoKpiDelta:"+12.4%",onboardingAskDemoQueueTitle:"\u5F85\u5904\u7406\u961F\u5217",onboardingAskDemoTag1:"\u9AD8\u4F18\u5148\u7EA7",onboardingAskDemoTag2:"\u81EA\u52A8\u5F52\u6863",onboardingAskDemoSelectedLabel:"\u5F53\u524D\u9009\u4E2D\uFF1A{option}",onboardingAskDemoConfirmBtn:"\u786E\u8BA4\u6B64\u65B9\u6848",onboardingAskDemoConfirmedMsg:"\u5DF2\u786E\u8BA4 {option}",hubHeroHeading:"\u60F3\u7EC4\u88C5\u4EC0\u4E48\u5E94\u7528\uFF0C\u6216 @ \u8C03\u7528\u4E0E\u4FEE\u6539\u5DF2\u6709 APP\uFF1F",hubHeroSubtitle:"\u4E00\u53E5\u8BDD\u7EC4\u88C5\u65B0\u5E94\u7528\uFF0C\u6216\u968F\u65F6 @ \u8C03\u5EA6\u4E0E\u4FEE\u6539\u5DF2\u5B89\u88C5 APP",hubHeroPlaceholder:"\u63CF\u8FF0\u60F3\u505A\u7684\u65B0\u5E94\u7528\uFF0C@ \u8C03\u7528\u6216\u4FEE\u6539\u5DF2\u6709 APP\uFF0C\u6216\u8F93\u5165 / \u5FEB\u6377\u6307\u4EE4\u2026",hubHeroQuietHint:"\u8F93\u5165 @ \u8C03\u5EA6\u6216\u4FEE\u6539\u5DF2\u5B89\u88C5 APP \xB7 \u8F93\u5165 / \u5FEB\u6377\u6307\u4EE4",hubTriggerAppBtn:"\u5E94\u7528",hubTriggerAppBtnTitle:"\u70B9\u540D\u5DF2\u5B89\u88C5 APP (@)",hubTriggerCmdBtn:"\u6307\u4EE4",hubTriggerCmdBtnTitle:"\u5FEB\u6377\u6307\u4EE4 (/)",hubSmartRecBtn:"\u667A\u80FD\u63A8\u8350",hubSmartRecBtnTitle:"\u5C55\u5F00\u6216\u6536\u8D77\u667A\u80FD\u63A8\u8350\uFF08\u73B0\u6709 APP \u7EC4\u5408\u3001\u4FEE\u6539\u5DF2\u6709\u5E94\u7528\u4E0E\u65B0\u5E94\u7528\u793A\u8303\uFF09",smartRecHeading:"\u667A\u80FD\u63A8\u8350",smartRecAiBadge:"AI \u5B9A\u5236",smartRecRefresh:"AI \u6362\u4E00\u6279",smartRecRefreshing:"\u751F\u6210\u4E2D\u2026",smartRecCatCompose:"\u8DE8\u5E94\u7528\u8054\u52A8",smartRecCatModify:"\u5B9A\u5236\u589E\u5F3A",smartRecCatBuild:"\u7075\u611F\u65B0\u5EFA",smartRecActionCompose:"\u4E00\u952E\u8054\u52A8",smartRecActionModify:"\u7ACB\u5373\u5B9A\u5236",smartRecActionBuild:"\u5FEB\u901F\u521B\u5EFA",smartRecTabAll:"\u667A\u80FD\u63A8\u8350",smartRecTabCompose:"APP \u7EC4\u5408\u4E0E\u8C03\u7528",smartRecTabModify:"\u4FEE\u6539\u5DF2\u6709 APP",smartRecTabBuild:"\u65B0\u5E94\u7528\u793A\u8303",smartRecClose:"\u6536\u8D77\u667A\u80FD\u63A8\u8350",smartRecComboPaperNotesTitle:"\u8BBA\u6587\u8981\u70B9\u6C89\u6DC0\u5230\u968F\u8BB0",smartRecComboPaperNotesDesc:"\u63D0\u70BC\u8BBA\u6587\u6838\u5FC3\u7ED3\u8BBA\u4E0E\u65B9\u6CD5\uFF0C\u81EA\u52A8\u5F52\u6863\u4E3A\u7ED3\u6784\u5316\u7B14\u8BB0",smartRecComboPaperNotesPrompt:"\u8BF7\u8054\u52A8 @{paper} \u548C @{notes}\uFF0C\u63D0\u53D6\u6700\u8FD1\u9605\u8BFB\u8BBA\u6587\u7684\u6838\u5FC3\u7ED3\u8BBA\u4E0E\u5173\u952E\u8981\u70B9\uFF0C\u6574\u7406\u6210\u7ED3\u6784\u5316\u7B14\u8BB0\u5E76\u4FDD\u5B58\u5230 @{notes} \u4E2D",smartRecComboSnapNotesTitle:"\u622A\u56FE\u8BC6\u522B\u4E00\u952E\u5F52\u6863",smartRecComboSnapNotesDesc:"\u8BC6\u522B\u622A\u5C4F\u6587\u5B57\u4E0E\u8981\u70B9\uFF0C\u76F4\u63A5\u6574\u7406\u5B58\u5165\u968F\u8BB0\u77E5\u8BC6\u5E93",smartRecComboSnapNotesPrompt:"\u8BF7\u8054\u52A8 @{snap} \u548C @{notes}\uFF0C\u628A\u6700\u8FD1\u622A\u5C4F\u8BC6\u522B\u51FA\u7684\u6587\u5B57\u4E0E\u91CD\u70B9\u6574\u7406\u6210\u6E05\u6670\u7B14\u8BB0\u5E76\u4FDD\u5B58\u5230 @{notes}",smartRecComboFlowNotesTitle:"\u5DE1\u68C0\u6458\u8981\u81EA\u52A8\u5165\u5E93",smartRecComboFlowNotesDesc:"\u5C06\u667A\u6D41\u5B9A\u671F\u5DE1\u68C0\u4EA7\u51FA\u7684\u91CD\u70B9\u53D8\u5316\u6301\u7EED\u6C89\u6DC0\u8FDB\u968F\u8BB0",smartRecComboFlowNotesPrompt:"\u8BF7\u8054\u52A8 @{flow} \u548C @{notes}\uFF0C\u628A\u6700\u8FD1\u5DE1\u68C0\u4EFB\u52A1\u4EA7\u51FA\u7684\u5173\u952E\u6458\u8981\u6574\u7406\u5E76\u5F52\u6863\u5230 @{notes} \u4E2D",smartRecComboAudioNotesTitle:"\u5F55\u97F3\u7EAA\u8981\u4E00\u952E\u6C89\u6DC0\u5165\u5E93",smartRecComboAudioNotesDesc:"\u68C0\u7D22\u542C\u8BB0\u4E2D\u7684\u4F1A\u8BAE\u5F55\u97F3\u4E0E\u8981\u70B9\uFF0C\u6574\u7406\u4E3A\u7ED3\u6784\u5316\u7B14\u8BB0\u5B58\u5165\u968F\u8BB0",smartRecComboAudioNotesPrompt:"\u8BF7\u8054\u52A8 @{audio} \u548C @{notes}\uFF0C\u68C0\u7D22\u6700\u8FD1\u4E00\u6B21\u91CD\u8981\u5F55\u97F3\u7684\u8F6C\u5199\u8981\u70B9\u4E0E\u5F85\u529E\uFF0C\u6574\u7406\u540E\u4FDD\u5B58\u5230 @{notes} \u77E5\u8BC6\u5E93",smartRecComboRehearsalNotesTitle:"\u6F14\u7EC3\u590D\u76D8\u6574\u7406\u4E3A\u6E05\u5355",smartRecComboRehearsalNotesDesc:"\u6C47\u603B\u5B9E\u6218\u6F14\u7EC3\u7684\u8BC4\u5206\u4E0E\u5EFA\u8BAE\uFF0C\u6C89\u6DC0\u6210\u53EF\u6267\u884C\u7684\u6539\u8FDB\u6E05\u5355",smartRecComboRehearsalNotesPrompt:"\u8BFB\u53D6 @{rehearsal} \u6700\u8FD1\u7684\u590D\u76D8\u62A5\u544A\u4E0E\u6539\u8FDB\u5EFA\u8BAE\uFF0C\u6574\u7406\u6210\u4E00\u4EFD\u6E05\u6670\u7684\u884C\u52A8\u6E05\u5355\u4FDD\u5B58\u5230 @{notes}",smartRecComboIslandTitle:"\u60AC\u6D6E\u7A97\u8054\u52A8\u300C{partner}\u300D",smartRecComboIslandDesc:"\u901A\u8FC7\u6267\u884C\u60AC\u6D6E\u7A97\u968F\u65F6\u67E5\u770B\u8FDB\u5EA6\u5E76\u5FEB\u6377\u8C03\u5EA6\u300C{partner}\u300D",smartRecComboIslandPrompt:"\u5E2E\u6211\u901A\u8FC7 @{island} \u8054\u52A8 @{partner}\uFF0C\u5FEB\u901F\u6C47\u603B\u5F53\u524D\u8FDB\u5EA6\u5E76\u6267\u884C\u5E38\u7528\u64CD\u4F5C",smartRecComboGenericTitle:"\u7EC4\u5408\u300C{first}\u300D\u4E0E\u300C{second}\u300D",smartRecComboGenericDesc:"\u6253\u901A\u4E24\u6B3E\u5DF2\u5B89\u88C5\u5E94\u7528\u7684\u80FD\u529B\uFF0C\u534F\u540C\u5B8C\u6210\u4E00\u6574\u5957\u684C\u9762\u6D41\u7A0B",smartRecComboGenericPrompt:"\u8BF7\u5E2E\u6211\u8054\u52A8 @{first} \u548C @{second}\uFF0C\u628A\u524D\u8005\u7684\u8F93\u51FA\u6574\u7406\u540E\u4EA4\u7ED9\u540E\u8005\u7EE7\u7EED\u5904\u7406\uFF1A",smartRecCallActionTitle:"\u8C03\u7528\u300C{app}\u300D\xB7 {action}",smartRecCallActionDescFallback:"\u76F4\u63A5\u8C03\u7528\u5DF2\u5B89\u88C5\u5E94\u7528\u300C{app}\u300D\u7684\u6838\u5FC3\u529F\u80FD\u5904\u7406\u4EFB\u52A1",smartRecCallActionPrompt:"\u8BF7\u8C03\u7528 @{app} \u7684\u300C{action}\u300D\u529F\u80FD\u5E2E\u6211\u5904\u7406\uFF1A",smartRecCallSoloTitle:"\u8C03\u7528\u300C{app}\u300D\u6267\u884C\u4EFB\u52A1",smartRecCallSoloDesc:"\u76F4\u63A5\u901A\u8FC7\u4E2D\u67A2\u5BF9\u8BDD\u8C03\u5EA6\u8BE5\u5E94\u7528\u5B8C\u6210\u5F53\u524D\u4EFB\u52A1",smartRecCallSoloPrompt:"\u8BF7\u5E2E\u6211\u4F7F\u7528 @{app} \u5B8C\u6210\u4EE5\u4E0B\u4EFB\u52A1\uFF1A",smartRecModNotesTitle:"\u7ED9\u300C{app}\u300D\u52A0\u6A21\u677F\u4E0E\u5BFC\u51FA",smartRecModNotesDesc:"\u65B0\u589E\u4F1A\u8BAE\u7EAA\u8981\u6A21\u677F\u6216\u4F18\u5316\u5468\u62A5\u5BFC\u51FA\u6392\u7248\u6837\u5F0F",smartRecModNotesPrompt:"/\u4FEE\u6539 \u8BF7\u5E2E\u6211\u4FEE\u6539 @{app}\uFF0C\u65B0\u589E\u4E00\u4E2A\u300C\u4F1A\u8BAE\u7EAA\u8981\u300D\u5FEB\u6377\u6A21\u677F\u5E76\u4F18\u5316\u5BFC\u51FA\u6392\u7248\uFF1A",smartRecModPaperTitle:"\u589E\u5F3A\u300C{app}\u300D\u591A\u7BC7\u5BF9\u6BD4",smartRecModPaperDesc:"\u8865\u5145\u591A\u7BC7\u8BBA\u6587\u6838\u5FC3\u65B9\u6CD5\u4E0E\u5B9E\u9A8C\u6307\u6807\u7684\u6A2A\u5411\u5BF9\u6BD4\u89C6\u56FE",smartRecModPaperPrompt:"/\u4FEE\u6539 \u8BF7\u5E2E\u6211\u4FEE\u6539 @{app}\uFF0C\u65B0\u589E\u591A\u7BC7\u8BBA\u6587\u6838\u5FC3\u89C2\u70B9\u4E0E\u5B9E\u9A8C\u7ED3\u679C\u7684\u6A2A\u5411\u5BF9\u6BD4\u529F\u80FD\uFF1A",smartRecModSnapTitle:"\u7ED9\u300C{app}\u300D\u589E\u8BBE\u5FEB\u6377\u52A8\u4F5C",smartRecModSnapDesc:"\u5728\u622A\u56FE\u5DE5\u5177\u680F\u65B0\u589E\u4E00\u952E\u63D0\u53D6\u8868\u683C\u6216\u53CC\u8BED\u7FFB\u8BD1\u6309\u94AE",smartRecModSnapPrompt:"/\u4FEE\u6539 \u8BF7\u5E2E\u6211\u4FEE\u6539 @{app}\uFF0C\u5728\u622A\u56FE\u7ED3\u679C\u680F\u65B0\u589E\u4E00\u4E2A\u300C\u63D0\u53D6\u8868\u683C\u5E76\u590D\u5236\u4E3A Markdown\u300D\u5FEB\u6377\u52A8\u4F5C\uFF1A",smartRecModFlowTitle:"\u4F18\u5316\u300C{app}\u300D\u5DE1\u68C0\u5DEE\u5F02\u9AD8\u4EAE",smartRecModFlowDesc:"\u5728\u5DE1\u68C0\u7ED3\u679C\u5361\u7247\u4E2D\u6E05\u6670\u6807\u51FA\u4E0E\u4E0A\u6B21\u76F8\u6BD4\u7684\u65B0\u589E\u53D8\u5316",smartRecModFlowPrompt:"/\u4FEE\u6539 \u8BF7\u5E2E\u6211\u4FEE\u6539 @{app}\uFF0C\u4F18\u5316\u5DE1\u68C0\u7ED3\u679C\u9875\uFF0C\u6E05\u6670\u9AD8\u4EAE\u4E0E\u4E0A\u6B21\u76F8\u6BD4\u7684\u65B0\u589E\u53D8\u5316\uFF1A",smartRecModAudioNotesTitle:"\u5B9A\u5236\u300C{app}\u300D\u4E13\u5C5E\u7EAA\u8981\u6A21\u677F",smartRecModAudioNotesDesc:"\u65B0\u589E\u7814\u53D1\u5468\u4F1A\u6216\u5BA2\u6237\u8BBF\u8C08\u6A21\u677F\uFF0C\u5E76\u652F\u6301\u81EA\u5B9A\u4E49\u672F\u8BED\u8BCD\u8868\u6821\u6B63",smartRecModAudioNotesPrompt:"/\u4FEE\u6539 \u8BF7\u5E2E\u6211\u4FEE\u6539 @{app}\uFF0C\u65B0\u589E\u4E00\u5957\u300C\u7814\u53D1\u5468\u4F1A\u4E0E\u98CE\u9669\u8FFD\u8E2A\u300D\u7ED3\u6784\u5316\u8981\u70B9\u6A21\u677F\uFF1A",smartRecModRehearsalTitle:"\u6269\u5C55\u300C{app}\u300D\u6F14\u7EC3\u573A\u666F\u6A21\u677F",smartRecModRehearsalDesc:"\u65B0\u589E\u6280\u672F\u7B54\u8FA9\u6216\u82F1\u6587\u9762\u8BD5\u573A\u666F\u4E0E\u9488\u5BF9\u6027\u8FFD\u95EE\u7EF4\u5EA6",smartRecModRehearsalPrompt:"/\u4FEE\u6539 \u8BF7\u5E2E\u6211\u4FEE\u6539 @{app}\uFF0C\u65B0\u589E\u4E00\u5957\u300C\u6280\u672F\u7B54\u8FA9\u4E0E\u538B\u529B\u8FFD\u95EE\u300D\u6F14\u7EC3\u6A21\u677F\u5E76\u4E30\u5BCC\u590D\u76D8\u70B9\u8BC4\u7EF4\u5EA6\uFF1A",smartRecModIslandTitle:"\u5B9A\u5236\u300C{app}\u300D\u60AC\u6D6E\u5FEB\u6377\u6307\u4EE4",smartRecModIslandDesc:"\u5728\u7075\u52A8\u60AC\u6D6E\u7A97\u589E\u52A0\u4E00\u952E\u89E6\u53D1\u5E38\u7528\u6D41\u7A0B\u6216\u9759\u97F3\u6A21\u5F0F\u5207\u6362",smartRecModIslandPrompt:"/\u4FEE\u6539 \u8BF7\u5E2E\u6211\u4FEE\u6539 @{app}\uFF0C\u5728\u60AC\u6D6E\u7A97\u5E95\u90E8\u65B0\u589E\u5E38\u7528\u5FEB\u6377\u6307\u4EE4\u680F\u5E76\u652F\u6301\u6298\u53E0\u5207\u6362\uFF1A",smartRecModGenericTitle:"\u4FEE\u6539\u6216\u589E\u5F3A\u300C{app}\u300D",smartRecModGenericDesc:"\u8C03\u6574\u754C\u9762\u5E03\u5C40\u3001\u65B0\u589E\u5FEB\u6377\u529F\u80FD\u6216\u4FEE\u590D\u4EA4\u4E92\u7EC6\u8282",smartRecModGenericPrompt:"/\u4FEE\u6539 \u8BF7\u5E2E\u6211\u4FEE\u6539 @{app}\uFF0C\u6211\u60F3\u8C03\u6574\u754C\u9762\u6216\u65B0\u589E\u4EE5\u4E0B\u529F\u80FD\uFF1A",smartRecBuildClipTitle:"\u526A\u8D34\u677F\u4E0E\u622A\u56FE\u6574\u7406\u53F0",smartRecBuildClipDesc:"\u81EA\u52A8\u5F52\u96C6\u590D\u5236\u7684\u6587\u672C\u3001\u94FE\u63A5\u4E0E\u622A\u5C4F\uFF0C\u6309\u4E3B\u9898\u5206\u7C7B\u5E76\u968F\u65F6\u68C0\u7D22",smartRecBuildClipMeta:"\u60AC\u6D6E\u7A97 \xB7 \u2325Space",smartRecBuildClipPrompt:"\u5E2E\u6211\u505A\u4E00\u4E2A\u6309 \u2325 Space \u5524\u51FA\u7684\u300C\u526A\u8D34\u677F\u4E0E\u622A\u56FE\u6574\u7406\u53F0\u300D\uFF1A\u81EA\u52A8\u6536\u96C6\u65E5\u5E38\u590D\u5236\u7684\u6587\u5B57\u3001\u94FE\u63A5\u548C\u622A\u5C4F\u56FE\u7247\uFF0C\u81EA\u52A8\u63D0\u53D6\u8981\u70B9\u5E76\u6309\u4E3B\u9898\u5F52\u7C7B\uFF0C\u652F\u6301\u4E00\u53E5\u8BDD\u641C\u7D22\u5386\u53F2\u8BB0\u5F55\u4E0E\u4E00\u952E\u590D\u5236",smartRecBuildMeetingTitle:"\u514D\u624B\u52A8\u8BED\u97F3\u4F1A\u8BAE\u590D\u76D8",smartRecBuildMeetingDesc:"\u8FDE\u7EED\u8BED\u97F3\u542C\u5199\u8BB0\u5F55\uFF0C\u4F1A\u540E\u81EA\u52A8\u63D0\u70BC\u7ED3\u8BBA\u3001\u5F85\u529E\u4E0E\u8D1F\u8D23\u4EBA",smartRecBuildMeetingMeta:"\u4FA7\u8FB9\u680F \xB7 \u81EA\u52A8\u542C\u5199",smartRecBuildMeetingPrompt:"\u5E2E\u6211\u505A\u4E00\u4E2A\u300C\u8BED\u97F3\u4F1A\u8BAE\u590D\u76D8\u52A9\u624B\u300D\u4FA7\u8FB9\u680F\u5E94\u7528\uFF1A\u652F\u6301\u514D\u624B\u52A8\u8FDE\u7EED\u8BED\u97F3\u542C\u5199\u4F1A\u8BAE\u5185\u5BB9\uFF0C\u7ED3\u675F\u540E\u81EA\u52A8\u63D0\u70BC\u6838\u5FC3\u7ED3\u8BBA\u3001\u5F85\u529E\u4E8B\u9879\u548C\u8D1F\u8D23\u4EBA\uFF0C\u5E76\u652F\u6301\u4E00\u952E\u5BFC\u51FA\u6574\u6D01\u7684\u4F1A\u8BAE\u7EAA\u8981",smartRecBuildBriefTitle:"\u6BCF\u65E5\u4FE1\u606F\u5DE1\u68C0\u7B80\u62A5\u53F0",smartRecBuildBriefDesc:"\u5B9A\u65F6\u8FFD\u8E2A\u5173\u6CE8\u7684\u884C\u4E1A\u52A8\u6001\u4E0E\u9879\u76EE\u8FDB\u5C55\uFF0C\u6C47\u603B\u6668\u95F4\u7B80\u62A5\u5E76\u652F\u6301\u6717\u8BFB",smartRecBuildBriefMeta:"\u5B9A\u65F6\u5DE1\u68C0 \xB7 \u4FA7\u8FB9\u680F",smartRecBuildBriefPrompt:"\u5E2E\u6211\u505A\u4E00\u4E2A\u300C\u6BCF\u65E5\u4FE1\u606F\u5DE1\u68C0\u7B80\u62A5\u53F0\u300D\uFF1A\u6BCF\u5929\u65E9\u4E0A 9 \u70B9\u81EA\u52A8\u8FFD\u8E2A\u6211\u5173\u6CE8\u7684\u884C\u4E1A\u52A8\u6001\u4E0E\u5173\u952E\u8BCD\u8FDB\u5C55\uFF0C\u53BB\u91CD\u6C47\u603B\u6210\u6E05\u6670\u7684\u6668\u95F4\u7B80\u62A5\uFF0C\u652F\u6301\u8BED\u97F3\u64AD\u62A5\u4E0E\u70B9\u51FB\u6761\u76EE\u7EE7\u7EED\u8FFD\u95EE",smartRecBuildResearchTitle:"\u7F51\u9875\u4E0E\u8D44\u6599\u7075\u611F\u6536\u96C6\u7BB1",smartRecBuildResearchDesc:"\u4E22\u5165\u94FE\u63A5\u3001PDF \u6216\u56FE\u7247\uFF0C\u5B8C\u6574\u7559\u539F\u4EF6\u5E76\u81EA\u52A8\u6253\u6807\uFF0C\u968F\u65F6\u5E93\u5185\u95EE\u7B54",smartRecBuildResearchMeta:"\u4FA7\u8FB9\u680F \xB7 \u8D44\u6599\u5E93",smartRecBuildResearchPrompt:"\u5E2E\u6211\u505A\u4E00\u4E2A\u300C\u7F51\u9875\u4E0E\u8D44\u6599\u7075\u611F\u6536\u96C6\u7BB1\u300D\uFF1A\u652F\u6301\u7C98\u8D34\u7F51\u9875\u94FE\u63A5\u3001\u62D6\u5165 PDF \u6216\u56FE\u7247\uFF0C\u81EA\u52A8\u63D0\u53D6\u6B63\u6587\u5E76\u5B8C\u6574\u4FDD\u5B58\u539F\u4EF6\uFF0C\u6309\u4E3B\u9898\u81EA\u52A8\u6253\u6807\uFF0C\u5E76\u80FD\u76F4\u63A5\u57FA\u4E8E\u8D44\u6599\u5E93\u63D0\u95EE\u5BF9\u6BD4",smartRecBuildFocusTitle:"\u4E13\u6CE8\u8282\u594F\u4E0E\u590D\u76D8\u4EEA\u8868\u76D8",smartRecBuildFocusDesc:"\u60AC\u6D6E\u756A\u8304\u949F\u642D\u914D\u4ECA\u65E5\u4EFB\u52A1\u6E05\u5355\uFF0C\u65E5\u7EC8\u81EA\u52A8\u751F\u6210\u4E13\u6CE8\u590D\u76D8",smartRecBuildFocusMeta:"\u60AC\u6D6E\u80F6\u56CA \xB7 \u4E13\u6CE8\u7EDF\u8BA1",smartRecBuildFocusPrompt:"\u5E2E\u6211\u505A\u4E00\u4E2A\u300C\u4E13\u6CE8\u8282\u594F\u4E0E\u590D\u76D8\u4EEA\u8868\u76D8\u300D\uFF1A\u9876\u90E8\u63D0\u4F9B\u6781\u7B80\u60AC\u6D6E\u756A\u8304\u949F\u548C\u5FEB\u6377\u952E\u5F00\u59CB/\u6682\u505C\uFF0C\u4E3B\u754C\u9762\u7BA1\u7406\u4ECA\u65E5\u6838\u5FC3\u4EFB\u52A1\uFF0C\u6BCF\u665A\u81EA\u52A8\u6C47\u603B\u4E13\u6CE8\u65F6\u6BB5\u4E0E\u4EFB\u52A1\u5B8C\u6210\u590D\u76D8",smartRecBuildTidyTitle:"\u684C\u9762\u6587\u4EF6\u4E0E\u6279\u5904\u7406\u52A9\u624B",smartRecBuildTidyDesc:"\u626B\u63CF\u4E0B\u8F7D\u4E0E\u684C\u9762\u6587\u4EF6\u5939\uFF0C\u6309\u5185\u5BB9\u8BED\u4E49\u9884\u89C8\u91CD\u547D\u540D\u5E76\u4E00\u952E\u5F52\u6863",smartRecBuildTidyMeta:"\u4FA7\u8FB9\u680F \xB7 \u6587\u4EF6\u6574\u7406",smartRecBuildTidyPrompt:"\u5E2E\u6211\u505A\u4E00\u4E2A\u300C\u684C\u9762\u6587\u4EF6\u4E0E\u6279\u5904\u7406\u52A9\u624B\u300D\uFF1A\u626B\u63CF\u4E0B\u8F7D\u548C\u684C\u9762\u6587\u4EF6\u5939\u4E2D\u7684\u622A\u56FE\u3001PDF \u4E0E\u96F6\u788E\u6587\u6863\uFF0C\u6309\u5185\u5BB9\u8BED\u4E49\u9884\u89C8\u91CD\u547D\u540D\u548C\u5206\u7C7B\u65B9\u6848\uFF0C\u786E\u8BA4\u540E\u4E00\u952E\u5F52\u6863\u5E76\u751F\u6210\u53D8\u66F4\u8BB0\u5F55",hubTabInstalled:"\u5DF2\u5B89\u88C5",hubTabDiscover:"\u53D1\u73B0",hubSearchInstalledPlaceholder:"\u7B5B\u9009\u5DF2\u5B89\u88C5\u5E94\u7528\u2026",hubSearchDiscoverPlaceholder:"\u641C\u7D22\u5B98\u65B9\u7CBE\u9009\u5E94\u7528\u2026",hubHistoryBtn:"\u5386\u53F2\u5BF9\u8BDD",hubNewChatBtn:"\u65B0\u5EFA\u5BF9\u8BDD",hubToggleHistoryTooltip:"\u5C55\u5F00\u6216\u6536\u8D77\u5386\u53F2\u5BF9\u8BDD\u680F",hubRunningSessionsPill:"{count} \u4E2A\u5BF9\u8BDD\u8FDB\u884C\u4E2D",hubDefaultTitle:"APP \u4E2D\u5FC3\u5BF9\u8BDD",hubEmptyWorkspaceHeading:"\u5F00\u542F\u4E00\u6BB5\u65B0\u7684 APP \u4E2D\u5FC3\u5BF9\u8BDD",hubEmptyWorkspaceSubtitle:"\u76F4\u63A5\u8C03\u5EA6\u5DF2\u5B89\u88C5 APP\u3001\u4FEE\u6539\u73B0\u6709\u5E94\u7528\uFF0C\u6216\u4ECE\u96F6\u7EC4\u88C5\u4E00\u4E2A\u5168\u65B0 macOS \u5E94\u7528",hubInstalledEmptyTitle:"\u8FD8\u6CA1\u6709\u5B89\u88C5\u4EFB\u4F55\u5E94\u7528",hubInstalledEmptyDesc:"\u5728\u4E0A\u65B9\u8F93\u5165\u6846\u63CF\u8FF0\u60F3\u6CD5\u76F4\u63A5\u521B\u9020\uFF0C\u6216\u5207\u6362\u5230\u300C\u53D1\u73B0\u300D\u4E00\u952E\u5B89\u88C5 6 \u6B3E\u5B98\u65B9\u65D7\u8230\u5E94\u7528\u3002",hubGoDiscoverBtn:"\u6D4F\u89C8\u5B98\u65B9\u7CBE\u9009",hubMentionAppBtn:"\u827E\u7279",hubMentionAppTooltip:"\u5728\u9876\u90E8\u8F93\u5165\u6846 @ \u827E\u7279\u300C{name}\u300D\u8FDB\u884C\u8C03\u5EA6\u6216\u4FEE\u6539",hubDetailSettingsTooltip:"\u8BE6\u60C5\u4E0E\u8BBE\u7F6E",hubDiscoverOfficialHeading:"\u5B98\u65B9\u7CBE\u9009",hubDiscoverOfficialSubtitle:"\u5F00\u7BB1\u5373\u7528\u7684\u539F\u751F macOS \u5E94\u7528\uFF0C\u4E00\u952E\u5B89\u88C5\u6216\u57FA\u4E8E\u7075\u611F\u81EA\u7531\u4E8C\u521B",hubDiscoverStartersHeading:"\u521B\u610F\u79EF\u6728\u8D77\u70B9",hubDiscoverStartersSubtitle:"\u70B9\u51FB\u4EFB\u610F\u5361\u7247\u5C06\u7075\u611F\u586B\u5165\u9876\u90E8\u8F93\u5165\u6846\uFF0C\u968F\u65F6\u6309\u9700\u7EC4\u88C5\u5FAE\u8C03",hubDiscoverImportHeading:"\u4ECE\u5916\u90E8\u5BFC\u5165\u5E94\u7528",hubDiscoverImportDesc:"\u652F\u6301\u4ECE GitHub \u4ED3\u5E93\u3001npm \u5305\u3001\u672C\u5730\u538B\u7F29\u5305\u6216\u6E90\u7801\u76EE\u5F55\u5B89\u88C5\u5E76\u7EB3\u5165 APP \u4E2D\u5FC3\u7BA1\u7406\u3002",hubDiscoverImportAction:"\u5BFC\u5165\u5916\u90E8\u5E94\u7528",hubDiscoverRemixBtn:"\u4E8C\u521B",hubDiscoverRemixTooltip:"\u4EE5\u300C{name}\u300D\u4E3A\u53C2\u8003\u7075\u611F\uFF0C\u586B\u5165\u9876\u90E8\u8F93\u5165\u6846\u4E8C\u521B",hubDiscoverRemixPrompt:"\u53C2\u8003\u5B98\u65B9\u793A\u8303\u5E94\u7528\u300C{name}\u300D\uFF08{id}\uFF09\u7684\u4EA4\u4E92\u8BBE\u8BA1\u4E0E\u5DE5\u7A0B\u67B6\u6784\uFF0C\u5E2E\u6211\u505A\u4E00\u4E2A\uFF1A",hubDiscoverOpenBtn:"\u6253\u5F00",hubDiscoverUpdateShort:"\u66F4\u65B0",hubDiscoverSampleBadge:"\u793A\u8303\u6837\u4F8B",hubDiscoverEmptySearch:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5B98\u65B9\u7CBE\u9009\u5E94\u7528\u3002",settingsAutoVerifySavedOn:"\u5DF2\u5F00\u542F\u6784\u5EFA\u540E Agent \u81EA\u52A8\u6821\u9A8C APP \u529F\u80FD\u3002",settingsAutoVerifySavedOff:"\u5DF2\u5173\u95ED\u81EA\u52A8\u6821\u9A8C\uFF0C\u4EE5\u52A0\u5FEB\u4EA4\u4ED8\u901F\u5EA6\u3002",hubTriggerAppsTitle:"\u70B9\u540D\u5DF2\u5B89\u88C5 APP",hubTriggerGroupApps:"\u5DF2\u5B89\u88C5 APP",hubTriggerAppsEmpty:"\u6CA1\u6709\u5339\u914D\u7684\u5DF2\u5B89\u88C5 APP",hubTriggerAppsEmptyNoApps:"\u6682\u672A\u5B89\u88C5 APP\uFF0C\u53EF\u53BB\u300C\u53D1\u73B0\u300D\u4E00\u952E\u5B89\u88C5",hubTriggerActionsCount:"{count} \u9879\u80FD\u529B",hubTriggerSlashTitle:"\u5FEB\u6377\u6307\u4EE4",hubTriggerSlashEmpty:"\u6CA1\u6709\u5339\u914D\u7684\u5FEB\u6377\u6307\u4EE4",hubSlashGroupBuild:"\u521B\u4F5C\u4E0E\u7EC4\u88C5",hubSlashGroupManage:"\u8C03\u5EA6\u4E0E\u7BA1\u7406",hubSlashNewLabel:"\u65B0\u5EFA\u5E94\u7528",hubSlashNewDesc:"\u4ECE\u96F6\u6784\u5EFA\u4E00\u4E2A\u5168\u65B0 macOS APP",hubSlashEditLabel:"\u4FEE\u6539\u5E94\u7528",hubSlashEditDesc:"\u8FED\u4EE3\u6216\u5347\u7EA7\u6307\u5B9A\u5DF2\u5B89\u88C5 APP\uFF08\u914D\u5408 @APP\uFF09",hubSlashComposeLabel:"\u7EC4\u88C5\u534F\u540C",hubSlashComposeDesc:"\u7EC4\u5408\u591A\u4E2A APP \u80FD\u529B\u534F\u540C\u5B8C\u6210\u4EFB\u52A1",hubSlashCallLabel:"\u8C03\u7528\u80FD\u529B",hubSlashCallDesc:"\u76F4\u63A5\u8C03\u7528\u5DF2\u5B89\u88C5 APP \u7684\u80FD\u529B\u6267\u884C\u4EFB\u52A1",hubSlashImportLabel:"\u5BFC\u5165\u5E94\u7528",hubSlashImportDesc:"\u4ECE GitHub / npm / \u538B\u7F29\u5305 / \u672C\u5730\u5BFC\u5165",hubSlashHistoryLabel:"\u5386\u53F2\u5BF9\u8BDD",hubSlashHistoryDesc:"\u6253\u5F00\u5168\u5BBD\u5BF9\u8BDD\u5DE5\u4F5C\u533A\u67E5\u770B\u5386\u53F2\u4F1A\u8BDD",hubSlashSettingsLabel:"\u6253\u5F00\u8BBE\u7F6E",hubSlashSettingsDesc:"\u5207\u6362\u666E\u901A/\u4E13\u4E1A\u6A21\u5F0F\u3001\u6A21\u578B\u3001\u5FEB\u6377\u952E\u4E0E\u8BED\u97F3",hubStartError:"\u542F\u52A8 APP \u4E2D\u5FC3\u5BF9\u8BDD\u5931\u8D25\uFF1A{error}",hubSessionRenamed:"\u5DF2\u91CD\u547D\u540D\u5BF9\u8BDD\u3002",hubSessionDeleted:"\u5DF2\u79FB\u9664\u8BE5\u5386\u53F2\u5BF9\u8BDD\u3002"};function za(e,t,a){let i=e(t,a);return a?i.replace(/\{(\w+)\}/g,(r,o)=>a[o]!==void 0?String(a[o]):`{${o}}`):i}var se=le($e(),1),kf=le(Ai(),1);var Td=le($e(),1);var n0=e=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e)?e:(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function l0(e,t,a=[]){if(t==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:n0(e),size:24,node:t,...a.length>0?{aliases:a}:{}}}var s0=e=>{let t="",a=!1;for(let i of e){if(i==="-"||i==="_"||i<=" "){a=t.length>0;continue}t.length===0?t+=i.toLowerCase():t+=a?i.toUpperCase():i,a=!1}return t};var d0=e=>{let t=s0(e);return t.charAt(0).toUpperCase()+t.slice(1)};var ul=le($e(),1);var dl=(...e)=>{let t=new Set;for(let a of e)if(typeof a=="string")for(let i of a.split(/\s+/))i&&t.add(i);return[...t].join(" ")};var Hr={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function vf(e){return e!=null}function u0(e,t={}){let a=t.attributeNames??{},i=u=>a[u]??u,r=e.size??e.width??Hr.width,o=e.size??e.height??Hr.height,n=e.aliases?.filter(u=>typeof u=="string"&&u.trim()!=="").map(u=>`lucide-${u}`)??[],l=[...e.name?[`lucide-${e.name}`]:[],...n],s=t.className?.split(" ").filter(Boolean)??[],p=t.includeDefaultClasses===!1?dl(...s):dl("lucide",...l,...s),d=t.strokeWidth??Hr["stroke-width"];if(t.absoluteStrokeWidth){let u=Number(d)*Number(e.size??e.width??Hr.width)/Number(t.size??t.width??Hr.width);Number.isFinite(u)&&(d=u)}return["svg",{...Object.entries(Hr).reduce((u,[f,v])=>(u[i(f)]=v,u),{}),..."color"in t&&t.color&&{[i("stroke")]:t.color},..."size"in t&&vf(t.size)&&{[i("width")]:t.size,[i("height")]:t.size},..."width"in t&&vf(t.width)&&{[i("width")]:t.width},..."height"in t&&vf(t.height)&&{[i("height")]:t.height},[i("stroke-width")]:d,...p&&{[i("class")]:p},[i("viewBox")]:`0 0 ${r} ${o}`,...t.hasA11yProp===!1?{[i("aria-hidden")]:"true"}:{},..."attributes"in t&&t.attributes},e.node.map(u=>{let[f,v,b]=u,w=t.nonScalingStroke?{[i("vector-effect")]:"non-scaling-stroke",...v}:v;return b?[f,w,b]:[f,w]})]}function c0(e,t={}){return u0(e,{...t,attributeNames:{...t.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var p0=e=>{if(e==null||typeof e!="object")return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&e[t]!=null)return!0;return!1};var Xo=le($e(),1),TL=(0,Xo.createContext)({});var f0=()=>(0,Xo.useContext)(TL);var h0=(0,ul.forwardRef)(({color:e,size:t,width:a,height:i,strokeWidth:r,absoluteStrokeWidth:o,nonScalingStroke:n,className:l="",children:s,iconNode:p=[],icon:d={node:p,aliases:[],size:24},...c},u)=>{let{size:f=24,strokeWidth:v=2,absoluteStrokeWidth:b=!1,nonScalingStroke:w=!1,color:h="currentColor",className:g=""}=f0()??{},m=p0(c),[x,k,L=[]]=c0(d,{color:e??h,width:a??t??f,height:i??t??f,strokeWidth:r??v,absoluteStrokeWidth:o??b,nonScalingStroke:n??w,className:dl(g,l),hasA11yProp:m,attributes:c});return(0,ul.createElement)(x,{ref:u,...k},[...L.map(([C,A])=>(0,ul.createElement)(C,A)),...Array.isArray(s)?s:[s]])});function Aa(e,t=[],a=[]){let i=typeof e=="string"?l0(e,t,a):e,r=(0,Td.forwardRef)(({className:o,...n},l)=>(0,Td.createElement)(h0,{ref:l,icon:i,className:o,...n}));return i.name&&(r.displayName=d0(i.name)),r}var m0={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};m0.node;var cl=Aa(m0);var g0={name:"external-link",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]};g0.node;var pl=Aa(g0);var x0={name:"maximize-2",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]};x0.node;var fl=Aa(x0);var b0={name:"mic",size:24,node:[["path",{d:"M12 19v3",key:"npa21l"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3",key:"s6n7sd"}]]};b0.node;var hl=Aa(b0);var v0={name:"square",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]};v0.node;var ml=Aa(v0);var y0={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};y0.node;var gl=Aa(y0);var ii=le(Fe(),1),w0=1.75,yf=1.65;function Ed({size:e=16,className:t,strokeWidth:a=w0}){return(0,ii.jsx)(gl,{size:e,strokeWidth:a,className:t,"aria-hidden":"true",focusable:"false"})}function k0({size:e=14,className:t,strokeWidth:a=w0}){return(0,ii.jsx)(ml,{size:e,strokeWidth:a,fill:"currentColor",className:t,"aria-hidden":"true",focusable:"false"})}function S0({size:e=15,className:t,strokeWidth:a=yf}){return(0,ii.jsx)(hl,{size:e,strokeWidth:a,className:t,"aria-hidden":"true",focusable:"false"})}function L0({size:e=13,className:t,strokeWidth:a=yf}){return(0,ii.jsx)(pl,{size:e,strokeWidth:a,className:t,"aria-hidden":"true",focusable:"false"})}function ki({size:e=12,className:t,strokeWidth:a=2}){return(0,ii.jsx)(cl,{size:e,strokeWidth:a,className:t,"aria-hidden":"true",focusable:"false"})}function xl({size:e=13,className:t,strokeWidth:a=yf}){return(0,ii.jsx)(fl,{size:e,strokeWidth:a,className:t,"aria-hidden":"true",focusable:"false"})}function Ko({size:e=14,className:t}){let a=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,ii.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dsh-app-center-spinner ${t}`:"dsh-app-center-spinner","aria-hidden":"true",focusable:"false",children:a.map((i,r)=>(0,ii.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",opacity:Number((.18+r/11*.82).toFixed(2)),transform:`rotate(${i} 8 8)`},i))})}var Pe=le(Fe(),1),Bd=typeof window<"u"?se.useLayoutEffect:se.useEffect;function EL({children:e,onKeyDown:t,onKeyDownCapture:a}){let[i]=(0,se.useState)(()=>{if(typeof document>"u")return null;let o=document.createElement("div");return o.setAttribute("data-document-portal",""),o.style.display="contents",o});Bd(()=>{if(!a||typeof document>"u")return;let o=n=>a(n);return document.addEventListener("keydown",o,!0),()=>document.removeEventListener("keydown",o,!0)},[a]),Bd(()=>{if(!t||typeof document>"u")return;let o=n=>t(n);return document.addEventListener("keydown",o,!1),()=>document.removeEventListener("keydown",o,!1)},[t]);let r=(0,se.useCallback)(o=>{if(!o||!i||typeof document>"u")return;let n=o.closest("[data-plugin]")?.getAttribute("data-plugin")??null;n===null?i.removeAttribute("data-plugin"):i.setAttribute("data-plugin",n),!i.isConnected&&document.body&&document.body.append(i)},[i]);return Bd(()=>{if(!(!i||typeof document>"u"||!document.body))return i.isConnected||document.body.append(i),()=>{i.remove()}},[i]),i?se.default.createElement(se.default.Fragment,null,se.default.createElement("template",{ref:r}),(0,kf.createPortal)(e,i)):se.default.createElement(se.default.Fragment,null,e)}function BL(){return!1}function RL(){return EL}function NL(){let[e,t]=(0,se.useState)(()=>typeof window<"u"?{width:window.innerWidth,height:window.innerHeight}:{width:1280,height:800});return(0,se.useEffect)(()=>{if(typeof window>"u")return;let a=()=>{t(i=>i.width===window.innerWidth&&i.height===window.innerHeight?i:{width:window.innerWidth,height:window.innerHeight})};return window.addEventListener("resize",a),()=>window.removeEventListener("resize",a)},[]),e}function PL(e=8){if(typeof document>"u")return e;let t=e,a=document.querySelector('.dsh-app-center-topbar, .dsh-app-center-embed-header, .dui-agent-header, [data-dsh-topbar="1"]');if(a){let i=a.getBoundingClientRect();i.height>0&&i.top<=12&&i.bottom>0&&i.bottom<120&&(t=Math.max(t,Math.ceil(i.bottom)+8))}return t}function zL(e){let t=e.margin??8,a=Math.max(t,Math.round(e.topSafeInset??t)),i=e.gap??6,r=Math.max(180,Math.round(e.viewportWidth||1024)),o=Math.max(160,Math.round(e.viewportHeight||768)),n=e.preferredWidth??292,l=e.preferredMaxHeight??360,s=e.preferredPlacement??"up",p=Math.max(160,r-t*2),d=Math.round(Math.min(n,p)),c=e.triggerRect.right-d,u=Math.max(t,r-d-t),f=Math.round(Math.max(t,Math.min(c,u))),v=e.triggerRect.top-a-i,b=o-e.triggerRect.bottom-t-i,w=Math.min(260,l),h=s;s==="up"&&v<w&&b>v?h="down":s==="down"&&b<w&&v>b&&(h="up");let g=Math.min(96,Math.max(56,o-a-t));if(h==="up"){let C=Math.round(o-e.triggerRect.top+i),A=Math.max(t,o-a-g),q=Math.max(t,Math.min(C,A)),U=Math.round(Math.min(l,Math.max(g,o-q-a)));return{left:f,bottom:q,width:d,maxHeight:U,placement:h}}let m=Math.round(e.triggerRect.bottom+i),x=Math.max(a,o-t-g),k=Math.max(a,Math.min(m,x)),L=Math.round(Math.min(l,Math.max(g,o-k-t)));return{left:f,top:k,width:d,maxHeight:L,placement:h}}var I0={default:null,routableProviders:[],groups:[],failures:[]};async function A0(e,t){return t?t():e?e.fetchCatalog():I0}async function M0(e,t){if(t.selectModelOverride){await t.selectModelOverride(e);return}!t.sessionId||!t.modelBridge||await t.modelBridge.applySessionModel(t.sessionId,e)}function FL(e){let t=e,a=new Set,i=()=>{for(let r of a)r()};return{getSnapshot:()=>t,subscribe:r=>(a.add(r),()=>{a.delete(r)}),set:r=>{t=r,i()},patch:r=>{t={...t,...r},i()}}}function C0(e,t){return e===t?!0:!e||!t?!1:e.provider===t.provider&&e.model===t.model&&(e.reasoningEffort??void 0)===(t.reasoningEffort??void 0)}function HL({modelBridge:e,entry:t,sessionId:a,value:i,disabled:r,autoSelectDefault:o=!0,onChange:n}){let l=(0,se.useRef)(n);l.current=n;let s=(0,se.useRef)(i);s.current=i;let p=(0,se.useSyncExternalStore)((0,se.useCallback)(m=>e.subscribeSessions(m),[e]),(0,se.useCallback)(()=>e.getSessionsSnapshot(),[e])),d=(0,se.useMemo)(()=>{if(!a||typeof t.inject!="function")return null;p?.byId?.[a];try{let m=t.inject(a);if(m&&typeof m.available=="boolean"&&m.directory&&typeof m.directory.getSnapshot=="function"&&typeof m.directory.subscribe=="function"&&typeof m.load=="function"&&typeof m.select=="function")return m}catch{}return null},[t,a,p]),c=(0,se.useMemo)(()=>FL({current:i,routable:null,groups:[],failures:[],status:"idle",pending:null,error:null}),[e]);(0,se.useEffect)(()=>{if(d)return;let m=c.getSnapshot();if(i&&!C0(m.current,i)){let x=m.groups.length>0?m.groups.some(k=>k.id===i.provider&&k.models.some(L=>L.id===i.model)):m.routable;c.patch({current:i,routable:x})}},[d,i,c]);let u=(0,se.useCallback)(()=>{c.getSnapshot().status!=="loading"&&(c.patch({status:"loading",error:null}),A0(e).then(x=>{let k=s.current??c.getSnapshot().current??x.default,L=k?x.groups.some(C=>C.id===k.provider&&C.models.some(A=>A.id===k.model)):null;c.set({current:k,routable:L,groups:x.groups,failures:x.failures,status:"ready",pending:null,error:null}),o&&!s.current&&x.default&&l.current(x.default)}).catch(x=>{c.patch({status:"error",error:x instanceof Error?x.message:String(x)})}))},[e,c,o]);(0,se.useEffect)(()=>{if(d){d.load();return}return u(),e.subscribeRemote(()=>{c.getSnapshot().groups.length===0&&u()})},[e,d,u,c]),(0,se.useEffect)(()=>{if(!d)return;let m=()=>{let x=d.directory.getSnapshot()?.current;x&&!C0(x,s.current)&&l.current(x)};return m(),d.directory.subscribe(m)},[d]);let f=(0,se.useCallback)(async m=>{let k=c.getSnapshot().groups.find(C=>C.id===m.provider)?.models.find(C=>C.id===m.model),L={provider:m.provider,model:m.model,...m.reasoningEffort!==void 0?{reasoningEffort:m.reasoningEffort}:k?.reasoning?.defaultEffort!==void 0?{reasoningEffort:k.reasoning.defaultEffort}:{}};c.patch({status:"selecting",pending:L,error:null});try{return a&&await M0(L,{modelBridge:e,sessionId:a}),await l.current(L),c.patch({current:L,routable:!0,status:"ready",pending:null,error:null}),{ok:!0,value:void 0}}catch(C){let A=C instanceof Error?C.message:String(C);return c.patch({status:"error",pending:null,error:A}),{ok:!1,error:{code:"app-center/select-failed",message:A}}}},[e,a,c]),v=(0,se.useMemo)(()=>e.bindLocale(t.locale||"model"),[e,t.locale]),b=(0,se.useCallback)((m,x,k)=>{let C=e.getSlotEntries(m)[0];if(C&&typeof C.component=="function"){let q=C.component,U=C.locale?e.bindLocale(C.locale):v;return se.default.createElement(q,{...x,t:U})}return k&&"fallback"in k?k.fallback:x.model?.name??null},[e,v]),w=(0,se.useCallback)(m=>{try{let x=e.resolveLocaleText?.(m);if(typeof x=="string")return x}catch{}return typeof m=="string"?m:""},[e]),h=t.component,g=d??{available:!0,directory:c,load:u,select:f};return se.default.createElement(h,{locked:r,available:g.available,directory:g.directory,load:g.load,select:g.select,resolveText:w,t:v,renderSlot:b,useMobile:BL,useDocumentPortal:RL,useDocumentViewport:NL})}var wf=class extends se.default.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?this.props.fallback:this.props.children}};function OL({modelBridge:e,t,sessionId:a,value:i,disabled:r=!1,compact:o=!1,autoSelectDefault:n=!0,menuPlacement:l="up",onChange:s,loadCatalogOverride:p,selectModelOverride:d}){let[c,u]=(0,se.useState)(I0),[f,v]=(0,se.useState)(!1),[b,w]=(0,se.useState)(!1),[h,g]=(0,se.useState)(!1),[m,x]=(0,se.useState)(""),[k,L]=(0,se.useState)(null),[C,A]=(0,se.useState)(null),[q,U]=(0,se.useState)(void 0),K=(0,se.useRef)(null),W=(0,se.useRef)(null),de=(0,se.useRef)(null),P=(0,se.useRef)(null),Z=(0,se.useCallback)(()=>{if(typeof window>"u")return;let M=W.current;if(!M)return;let X=M.getBoundingClientRect();A(zL({triggerRect:{top:X.top,bottom:X.bottom,left:X.left,right:X.right,width:X.width},viewportWidth:window.innerWidth,viewportHeight:window.innerHeight,preferredPlacement:l,topSafeInset:PL(8)}));let T=K.current?.closest("[data-theme]")?.getAttribute("data-theme")||void 0;U(T)},[l]),J=(0,se.useCallback)(async()=>{v(!0),L(null);try{let M=await A0(e,p);u(M),n&&!i&&M.default&&s(M.default)}catch(M){L(M instanceof Error?M.message:String(M))}finally{v(!1)}},[e,p,i,s,n]);(0,se.useEffect)(()=>{J()},[e,p]),Bd(()=>{if(!h){A(null);return}Z();let M=T=>{de.current&&T.target instanceof Node&&de.current.contains(T.target)||Z()};window.addEventListener("resize",M),window.addEventListener("scroll",M,!0);let X=null;return W.current&&typeof ResizeObserver<"u"&&(X=new ResizeObserver(()=>Z()),X.observe(W.current)),()=>{window.removeEventListener("resize",M),window.removeEventListener("scroll",M,!0),X?.disconnect()}},[h,Z]),(0,se.useEffect)(()=>{if(!h)return;let M=T=>{let S=T.target;S&&(K.current?.contains(S)||de.current?.contains(S)||g(!1))},X=T=>{T.key==="Escape"&&(T.preventDefault(),g(!1),W.current?.focus())};return document.addEventListener("mousedown",M),document.addEventListener("keydown",X),()=>{document.removeEventListener("mousedown",M),document.removeEventListener("keydown",X)}},[h]);let ee=i??c.default,te=(0,se.useMemo)(()=>c.groups.flatMap(M=>M.models.map(X=>({group:M,model:X}))),[c.groups]),E=te.length>4;(0,se.useEffect)(()=>{h&&E&&P.current?.focus()},[h,E]);let G=(0,se.useMemo)(()=>{if(ee)return te.find(M=>M.group.id===ee.provider&&M.model.id===ee.model)},[te,ee]),z=G?.model.reasoning,I=ee?.reasoningEffort??z?.defaultEffort,D=(0,se.useMemo)(()=>{if(!(!z||!I))return z.efforts.find(M=>M.id===I)?.name??I},[z,I]),V=(0,se.useMemo)(()=>{let M=m.trim().toLowerCase();return M?c.groups.map(X=>({...X,models:X.models.filter(T=>T.name.toLowerCase().includes(M)||T.id.toLowerCase().includes(M)||X.name.toLowerCase().includes(M))})).filter(X=>X.models.length>0):c.groups},[c.groups,m]),$=async(M,X=!0)=>{L(null),w(!0);try{await M0(M,{modelBridge:e,sessionId:a,selectModelOverride:d}),await s(M),X&&g(!1)}catch(T){L(T instanceof Error?T.message:String(T))}finally{w(!1)}},R=G?.model.name??ee?.model??t(f?"modelLoading":"modelDefault"),Q=K.current?.closest("dialog[open]")??null??(typeof document<"u"?document.body:null),ne=!!Q,ue=C?.placement??l,ke=C?{position:"fixed",left:`${C.left}px`,right:"auto",top:C.top!==void 0?`${C.top}px`:void 0,bottom:C.bottom!==void 0?`${C.bottom}px`:void 0,width:`${C.width}px`,maxHeight:`${C.maxHeight}px`}:void 0,De=h?(0,Pe.jsxs)("div",{ref:de,className:ne?"dsh-app-center-model-menu dsh-app-center-model-menu-portaled":"dsh-app-center-model-menu","data-theme":ne?q:void 0,"data-placement":ue,style:ke,role:"menu","aria-label":t("modelMenuAria"),children:[E&&(0,Pe.jsx)("div",{className:"dsh-app-center-model-search-row",children:(0,Pe.jsx)("input",{ref:P,type:"text",className:"dsh-app-center-model-search",value:m,placeholder:t("modelSearchPlaceholder"),onChange:M=>x(M.target.value)})}),f&&c.groups.length===0&&(0,Pe.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelLoading")}),k&&(0,Pe.jsxs)("div",{className:"dsh-app-center-model-err",children:[(0,Pe.jsx)("span",{children:k}),(0,Pe.jsx)("button",{type:"button",className:"dsh-app-center-model-retry",onClick:()=>void J(),children:t("retryAction")})]}),(0,Pe.jsxs)("div",{className:"dsh-app-center-model-groups",children:[V.map(M=>(0,Pe.jsxs)("div",{className:"dsh-app-center-model-group",children:[(0,Pe.jsx)("div",{className:"dsh-app-center-model-group-title",children:M.name}),M.models.map(X=>{let T=ee?.provider===M.id&&ee?.model===X.id;return(0,Pe.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":T,className:"dsh-app-center-model-opt","data-selected":T?"true":void 0,disabled:b,onClick:()=>{let S=T?ee?.reasoningEffort??X.reasoning?.defaultEffort:X.reasoning?.defaultEffort,H=!!(X.reasoning&&X.reasoning.efforts.length>0&&!T);$({provider:M.id,model:X.id,...S?{reasoningEffort:S}:{}},!H)},children:[(0,Pe.jsx)("span",{className:"dsh-app-center-model-opt-name",title:X.name,children:X.name}),T&&(0,Pe.jsx)("span",{className:"dsh-app-center-model-check",children:(0,Pe.jsx)(ki,{size:13})})]},`${M.id}/${X.id}`)})]},M.id)),!f&&V.length===0&&(0,Pe.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelEmpty")})]}),z&&z.efforts.length>0&&ee&&(0,Pe.jsxs)("div",{className:"dsh-app-center-model-effort-section",children:[(0,Pe.jsx)("span",{className:"dsh-app-center-model-effort-title",children:t("modelEffortLabel")}),(0,Pe.jsx)("div",{className:"dsh-app-center-model-effort-pills",role:"group","aria-label":t("modelEffortLabel"),children:z.efforts.map(M=>{let X=I===M.id;return(0,Pe.jsx)("button",{type:"button",className:"dsh-app-center-model-effort-pill","data-active":X?"true":void 0,"aria-pressed":X,disabled:b,title:M.description||M.name,onClick:()=>{$({provider:ee.provider,model:ee.model,reasoningEffort:M.id},!0)},children:M.name},M.id)})})]})]}):null;return(0,Pe.jsxs)("div",{ref:K,className:o?"dsh-app-center-model-wrap dsh-app-center-model-wrap-compact":"dsh-app-center-model-wrap",children:[(0,Pe.jsxs)("button",{ref:W,type:"button",className:"dsh-app-center-model-trigger",disabled:r||b,"aria-haspopup":"menu","aria-expanded":h,title:D?`${R} \xB7 ${D}`:R,onClick:()=>{h?g(!1):(x(""),Z(),g(!0),J())},children:[(0,Pe.jsx)("span",{className:"dsh-app-center-model-name",children:R}),D&&(0,Pe.jsx)("span",{className:"dsh-app-center-model-effort",children:D}),b?(0,Pe.jsx)(Ko,{size:11}):(0,Pe.jsx)("svg",{className:"dsh-app-center-model-chevron","data-open":h?"true":void 0,width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Pe.jsx)("path",{d:"M4.5 6.25L8 9.75l3.5-3.5"})})]}),De&&(Q?(0,kf.createPortal)(De,Q):De)]})}function D0(e){let{modelBridge:t,sessionId:a,value:i,disabled:r=!1,autoSelectDefault:o=!0,menuPlacement:n="up",onChange:l,loadCatalogOverride:s,selectModelOverride:p}=e,d=(0,se.useMemo)(()=>!t||s||p||n==="down"?null:t.getNativeModelSlotEntry(),[t,s,p,n]),c=(0,Pe.jsx)(OL,{...e});return t&&d?(0,Pe.jsx)(wf,{fallback:c,children:(0,Pe.jsx)(HL,{modelBridge:t,entry:d,sessionId:a,value:i,disabled:r,autoSelectDefault:o,onChange:l})}):c}var Jt=le($e(),1);var Sf=le(Fe(),1),T0=()=>()=>{},UL=()=>{};function qL(e,t,a){let i=(0,Jt.useSyncExternalStore)((0,Jt.useCallback)(p=>e?e.subscribeSessions(p):T0(),[e]),(0,Jt.useCallback)(()=>e?e.getSessionsSnapshot():void 0,[e])),r=(0,Jt.useMemo)(()=>{try{return e?.getTimelineFace(t)}catch{return}},[e,t,i]),o=(0,Jt.useSyncExternalStore)((0,Jt.useCallback)(p=>r?r.subscribe(p):T0(),[r]),(0,Jt.useCallback)(()=>r?r.getSnapshot():UL(),[r])),n=i?.projectionsBySession?.[t]?.values?.timeline,l=i?.byId?.[t]?.running;return{raw:o??n??a,liveRunning:l}}function Lf({sessionBridge:e,t,sessionId:a,running:i,fallbackTimeline:r,suppressEmptyWorkingPill:o=!1,collapsible:n=!1,defaultCollapsed:l=!1,autoCollapseOnComplete:s=!1,className:p}){let{raw:d,liveRunning:c}=qL(e,a,r),u=c??i,f=(0,Jt.useMemo)(()=>t("cancel")==="Cancel"?"en":"zh",[t]),v=(0,Jt.useMemo)(()=>xf(d),[d]),b=(0,Jt.useMemo)(()=>{if(!v||v.trees.length===0)return null;if(v.activeTreeId){let h=v.trees.find(g=>g.id===v.activeTreeId);if(h)return h}return v.trees[v.trees.length-1]??null},[v]);return!(0,Jt.useMemo)(()=>!!(b&&b.tasks.some(h=>h.status!=="retired")),[b])&&!u?o?null:(0,Sf.jsx)("p",{className:"dsh-app-center-idle-note",children:t("timelineIdleEmptyDesc")}):(0,Sf.jsx)(Ad,{timeline:v??d,running:u,title:b?.title?void 0:t("timelineTitle"),locale:f,collapsible:n,defaultCollapsed:l,autoCollapseOnComplete:s,suppressEmptyWorkingPill:o,className:p})}var Ae=le($e(),1);function _L(e,t,a=16e3){if(e.length===0||t<=0)return new Float32Array(0);if(t===a)return e;let i=t/a,r=Math.max(1,Math.round(e.length/i)),o=new Float32Array(r);for(let n=0;n<r;n+=1){let l=n*i,s=Math.floor(l),p=Math.min(s+1,e.length-1),d=l-s;o[n]=e[s]*(1-d)+e[p]*d}return o}function GL(e,t=16e3){let o=e.length*2,n=new ArrayBuffer(44+o),l=new DataView(n),s=(d,c)=>{for(let u=0;u<c.length;u+=1)l.setUint8(d+u,c.charCodeAt(u))};s(0,"RIFF"),l.setUint32(4,36+o,!0),s(8,"WAVE"),s(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,t,!0),l.setUint32(28,t*1*2,!0),l.setUint16(32,1*2,!0),l.setUint16(34,16,!0),s(36,"data"),l.setUint32(40,o,!0);let p=44;for(let d=0;d<e.length;d+=1){let c=Math.max(-1,Math.min(1,e[d])),u=c<0?Math.round(c*32768):Math.round(c*32767);l.setInt16(p,u,!0),p+=2}return new Uint8Array(n)}function VL(e){let a=[];for(let i=0;i<e.length;i+=32768){let r=e.subarray(i,Math.min(i+32768,e.length)),o="";for(let n=0;n<r.length;n+=1)o+=String.fromCharCode(r[n]);a.push(o)}return btoa(a.join(""))}function jL(e){let t=0;for(let r of e)t+=r.length;let a=new Float32Array(t),i=0;for(let r of e)a.set(r,i),i+=r.length;return a}async function Cf(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),a=window.AudioContext||window.webkitAudioContext;if(!a){for(let d of t.getTracks())d.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let i=new a;if(i.state==="suspended")try{await i.resume()}catch{}let r=i.createMediaStreamSource(t),o=i.createScriptProcessor(4096,1,1),n=i.createGain();n.gain.value=0;let l=[],s=!0;o.onaudioprocess=d=>{if(!s)return;let c=d.inputBuffer.getChannelData(0),u=new Float32Array(c.length);if(u.set(c),l.push(u),e){let f=0;for(let b=0;b<c.length;b+=1)f+=c[b]*c[b];let v=Math.sqrt(f/Math.max(1,c.length));e(Math.min(1,v*5))}},r.connect(o),o.connect(n),n.connect(i.destination);let p=()=>{s=!1;try{o.disconnect()}catch{}try{r.disconnect()}catch{}try{n.disconnect()}catch{}for(let d of t.getTracks())try{d.stop()}catch{}try{i.close()}catch{}};return{cancel:()=>{p()},stop:async()=>{let d=i.sampleRate||48e3;p();let c=jL(l),u=_L(c,d,16e3),f=u.length/16e3;if(f<.25)throw new Error("RECORDING_TOO_SHORT");let v=GL(u,16e3);return{audioBase64:VL(v),durationSeconds:f,byteLength:v.byteLength}}}}var He=le(Fe(),1);function E0(){if(typeof globalThis>"u")return null;let e=globalThis.DSHApp;return e?.stt&&typeof e.stt.recordStart=="function"&&typeof e.stt.recordStop=="function"?e.stt:null}var B0=320,WL=2800;function bl({speechBridge:e,t,speechAvailable:a,disabled:i=!1,compact:r=!1,mode:o="hybrid",variant:n="pill",transcribeAudioOverride:l,onTranscript:s}){let[p,d]=(0,Ae.useState)("idle"),[c,u]=(0,Ae.useState)("hold"),[f,v]=(0,Ae.useState)(0),[b,w]=(0,Ae.useState)(0),[h,g]=(0,Ae.useState)(null),[m,x]=(0,Ae.useState)(0),k=(0,Ae.useRef)(null),L=(0,Ae.useRef)("idle"),C=(0,Ae.useRef)("hold"),A=(0,Ae.useRef)(0),q=(0,Ae.useRef)("none"),U=(0,Ae.useRef)(null),K=(0,Ae.useRef)(null),W=(0,Ae.useRef)(0);L.current=p,C.current=c,(0,Ae.useEffect)(()=>{if(e)return e.subscribeRemote(()=>x(M=>M+1))},[e]);let de=!!E0(),P=a&&(!!l||(e?e.hasSpeechRemote():!1))||de,Z=(0,Ae.useCallback)(()=>{U.current!==null&&(window.clearInterval(U.current),U.current=null)},[]),J=(0,Ae.useCallback)(()=>{K.current!==null&&(window.clearTimeout(K.current),K.current=null)},[]),ee=(0,Ae.useCallback)((M,X)=>{J(),g({short:M,detail:X||M}),d("error"),K.current=window.setTimeout(()=>{g(null),d(T=>T==="error"?"idle":T)},WL)},[J]),te=(0,Ae.useCallback)(M=>{M&&(M.kind==="browser"?M.session.cancel():(M.pollTimer!==null&&window.clearInterval(M.pollTimer),M.api.recordCancel?.().catch(()=>{})))},[]);(0,Ae.useEffect)(()=>()=>{Z(),J(),te(k.current),k.current=null},[te,Z,J]);let E=(0,Ae.useCallback)(async()=>{Z();let M=k.current;if(k.current=null,!M){d("idle"),w(0),v(0);return}d("transcribing"),v(0);try{let X="";if(M.kind==="helper"){M.pollTimer!==null&&window.clearInterval(M.pollTimer);let T=await M.api.recordStop({transcribe:!0});typeof T?.text=="string"&&T.text.trim()?X=T.text.trim():typeof T?.wavBase64=="string"&&T.wavBase64&&(X=l?await l(T.wavBase64):e?await e.transcribeAudio(T.wavBase64):"")}else{let T=await M.session.stop();X=l?await l(T.audioBase64):e?await e.transcribeAudio(T.audioBase64):""}X?(g(null),d("idle"),s(X)):ee(t("voiceEmptyResult"))}catch(X){let T=X instanceof Error?X.message:String(X);T==="RECORDING_TOO_SHORT"?ee(t("voiceTooShort")):T==="SPEECH_UNAVAILABLE"?ee(t("voiceUnavailable")):ee(t("voiceErrorShort"),za(t,"voiceError",{error:T}))}finally{w(0)}},[Z,e,s,ee,t,l]),G=(0,Ae.useCallback)(()=>{Z(),J(),L.current==="starting"&&(q.current="cancel"),te(k.current),k.current=null,g(null),d("idle"),v(0),w(0)},[te,J,Z]),z=(0,Ae.useCallback)(async M=>{if(!(i||!P)&&!(L.current!=="idle"&&L.current!=="error")){J(),g(null),v(0),w(0),u(M),C.current=M,q.current="none",A.current=Date.now(),d("starting");try{let X,T=E0();if(T)try{await T.recordStart();let H=typeof T.recordLevel=="function"?window.setInterval(()=>{T.recordLevel?.().then(Y=>{typeof Y?.level=="number"&&v(Y.level)}).catch(()=>{})},120):null;X={kind:"helper",api:T,pollTimer:H}}catch{X={kind:"browser",session:await Cf(Y=>v(Y))}}else X={kind:"browser",session:await Cf(Y=>v(Y))};let S=q.current;if(q.current="none",S==="cancel"){te(X),d("idle");return}if(k.current=X,W.current=Date.now(),S==="finish"){await E();return}S==="lock"&&(u("locked"),C.current="locked"),d("recording"),Z(),U.current=window.setInterval(()=>{w((Date.now()-W.current)/1e3)},100)}catch(X){q.current="none";let T=X instanceof Error?X.message:String(X);/Permission|NotAllowed|denied/i.test(T)?ee(t("voicePermissionDenied"),T):ee(t("voiceErrorShort"),za(t,"voiceError",{error:T}))}}},[te,P,J,Z,i,E,ee,t]);(0,Ae.useEffect)(()=>{if(p!=="recording"||c!=="locked")return;let M=X=>{X.key==="Escape"&&(X.preventDefault(),G())};return window.addEventListener("keydown",M),()=>window.removeEventListener("keydown",M)},[p,c,G]);let I=(0,Ae.useCallback)(M=>{if(!(M.button!==0&&M.pointerType==="mouse")&&(M.preventDefault(),!(i||!P||L.current==="transcribing"))){if(L.current==="recording"&&C.current==="locked"){E();return}if(L.current==="starting"&&C.current==="locked"){G();return}if(o==="toggle"){z("locked");return}try{M.currentTarget.setPointerCapture(M.pointerId)}catch{}z("hold")}},[z,G,P,i,E,o]),D=(0,Ae.useCallback)(M=>{try{M.currentTarget.hasPointerCapture(M.pointerId)&&M.currentTarget.releasePointerCapture(M.pointerId)}catch{}if(o==="toggle"||C.current==="locked")return;let X=Date.now()-A.current;if(L.current==="starting"){o==="hybrid"&&X<B0?(q.current="lock",u("locked"),C.current="locked"):q.current="cancel";return}L.current==="recording"&&(o==="hybrid"&&X<B0?(u("locked"),C.current="locked"):E())},[E,o]),V=(0,Ae.useCallback)(M=>{if(M.key==="Escape"&&(L.current==="recording"||L.current==="starting")){M.preventDefault(),G();return}(M.key===" "||M.key==="Enter")&&!M.repeat&&(M.preventDefault(),L.current==="recording"?E():(L.current==="idle"||L.current==="error")&&z(o==="hold"?"hold":"locked"))},[z,G,E,o]),$=(0,Ae.useCallback)(M=>{o==="hold"&&(M.key===" "||M.key==="Enter")&&(M.preventDefault(),L.current==="recording"&&E())},[E,o]),R=t(o==="hold"?"voiceHoldOnlyLabel":o==="toggle"?"voiceToggleOnlyLabel":"voiceHoldLabel"),O=p==="recording"&&c==="locked",Q=p==="recording"&&c==="hold",ne=P?p==="recording"?O?"recording-locked":"recording":p:"unavailable",ue=P?p==="error"&&h?h.detail:O?t("voiceTapStopLabel"):Q?t("voiceReleaseLabel"):o==="hybrid"?t("voiceHybridHint"):R:t("voiceUnavailable"),ke=[.55,.95,.72,1,.6],De=n==="icon"&&(p==="idle"||!P);return(0,He.jsxs)("span",{className:["dsh-app-center-voice-capsule",r?"dsh-app-center-voice-capsule-compact":"",De?"dsh-app-center-voice-capsule-icon":""].filter(Boolean).join(" "),"data-state":ne,title:ue,children:[(0,He.jsx)("button",{type:"button",className:"dsh-app-center-voice-main",disabled:i||!P||p==="transcribing","aria-label":ue,"aria-pressed":p==="recording",onPointerDown:I,onPointerUp:D,onPointerCancel:()=>{C.current!=="locked"&&G()},onKeyDown:V,onKeyUp:$,children:p==="starting"||p==="transcribing"?(0,He.jsxs)(He.Fragment,{children:[(0,He.jsx)(Ko,{size:13}),(0,He.jsx)("span",{className:"dsh-app-center-voice-text",children:t(p==="starting"?"voiceStartingLabel":"voiceTranscribing")})]}):p==="recording"?(0,He.jsxs)(He.Fragment,{children:[O?(0,He.jsx)("span",{className:"dsh-app-center-voice-stop-dot","aria-hidden":"true",children:(0,He.jsx)(k0,{size:9})}):(0,He.jsx)("span",{className:"dsh-app-center-voice-rec-dot","aria-hidden":"true"}),(0,He.jsx)("span",{className:"dsh-app-center-voice-bars","aria-hidden":"true",children:ke.map((M,X)=>{let T=Math.round(4+Math.min(1,f*M+.14)*10);return(0,He.jsx)("span",{className:"dsh-app-center-voice-bar",style:{height:`${T}px`}},X)})}),(0,He.jsxs)("span",{className:"dsh-app-center-voice-timer dsh-app-center-num",children:[b.toFixed(1),"s"]}),(0,He.jsx)("span",{className:"dsh-app-center-voice-hint",children:t(O?"voiceTapStopLabel":"voiceReleaseLabel")})]}):p==="error"&&h?(0,He.jsxs)(He.Fragment,{children:[(0,He.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,He.jsx)("circle",{cx:"8",cy:"8",r:"6"}),(0,He.jsx)("path",{d:"M8 5v3.5M8 11h.01"})]}),(0,He.jsx)("span",{className:"dsh-app-center-voice-text",role:"alert",children:h.short})]}):(0,He.jsxs)(He.Fragment,{children:[(0,He.jsx)(S0,{size:De?15:14}),!De&&(0,He.jsx)("span",{className:"dsh-app-center-voice-text",children:P?R:t("voiceUnavailable")})]})}),O&&(0,He.jsx)("button",{type:"button",className:"dsh-app-center-voice-cancel","aria-label":t("voiceCancelLabel"),title:t("voiceCancelLabel"),onClick:M=>{M.stopPropagation(),G()},children:(0,He.jsx)(Ed,{size:11})})]})}var Fa=le(Fe(),1);function XL(e){return e?{phase:e.phase==="tool"||e.phase==="subagent"?e.phase:"thinking",toolName:e.toolName,detail:e.detail,activeSubagents:e.activeSubagents,recentActions:e.recentActions}:null}function N0(e,t,a){if(a&&e.length<a.minCount)return t?{messages:[...e,{id:a.id,role:"user",text:a.text}],nextOptimistic:a}:{messages:e.length>0?e:[{id:a.id,role:"user",text:a.text}],nextOptimistic:null};if(t&&e.length>0){let i=e.length-1,r=e[i];if(r.role==="assistant"&&!r.streaming){let o=e.slice();return o[i]={...r,streaming:!0},{messages:o,nextOptimistic:null}}}return{messages:e,nextOptimistic:null}}function P0({sessionBridge:e,modelBridge:t,speechBridge:a,t:i,sessionId:r,appName:o,initialPrompt:n,isRunning:l,isCompleted:s,elapsedSec:p,lastError:d,notice:c,messages:u,lastAssistantText:f,fallbackNarrative:v,liveActivity:b,fallbackTimeline:w,approvalNode:h,askNode:g,compactMode:m=!1,steerText:x,sendingSteer:k,stopping:L,speechAvailable:C=!1,transcribeAudioOverride:A,onSteerChange:q,onSendSteer:U,onStop:K,selectedModel:W,onModelChange:de,loadCatalogOverride:P,selectModelOverride:Z,launching:J=!1,onLaunchBuiltApp:ee,onOpenAppDetail:te,triggers:E,contextChips:G,onRemoveContextChip:z,onAddContextChip:I,resolveImageUrl:D}){let V=(0,R0.useMemo)(()=>i("cancel")==="Cancel"?"en":"zh",[i]),$=l&&!g&&!h,R=(f??"").trim(),O=ue=>{let ke=x.trim();q(ke?`${ke} ${ue}`:ue)},Q=e?(0,Fa.jsx)(Lf,{sessionBridge:e,t:i,sessionId:r,running:l,fallbackTimeline:w,suppressEmptyWorkingPill:$||!!R,collapsible:!0,defaultCollapsed:s&&!l,autoCollapseOnComplete:!0}):w!=null?(0,Fa.jsx)(Lf,{t:i,sessionId:r,running:l,fallbackTimeline:w,suppressEmptyWorkingPill:!0,collapsible:!0,defaultCollapsed:s&&!l,autoCollapseOnComplete:!0}):null,ne=(0,Fa.jsxs)(Fa.Fragment,{children:[(0,Fa.jsx)(D0,{modelBridge:t,t:i,sessionId:r,value:W,compact:!0,disabled:k,onChange:de,loadCatalogOverride:P,selectModelOverride:Z}),(a||A)&&(0,Fa.jsx)(bl,{speechBridge:a,t:i,speechAvailable:C,variant:"icon",compact:!0,disabled:k,transcribeAudioOverride:A,onTranscript:O})]});return(0,Fa.jsx)("div",{className:m?"dsh-app-center-build-container dsh-app-center-build-container-compact":"dsh-app-center-build-container",children:(0,Fa.jsx)(Jv,{mode:"build",locale:V,compactMode:m,stepDisplayMode:"concise",collapsedReplyMode:"final-only",timelineAutoCollapse:!0,showHeader:!1,appName:o,initialPrompt:n,messages:u,lastAssistantText:f,fallbackNarrative:v,liveActivity:XL(b),customTimelineNode:Q,approvalNode:h,askNode:g,isRunning:l,isCompleted:s,elapsedSec:p,lastError:d,notice:c,launching:J,onLaunchBuiltApp:ee,onOpenAppDetail:te,completionTitle:o||i("studioCompletionTitle"),completionDescription:i("studioCompletionDesc"),showComposer:!0,showVoice:!1,inputValue:x,onInputChange:q,onSend:(ue,ke)=>U(ue,ke),onStop:K,sending:k,stopping:L,placeholder:i("studioSteerPlaceholder"),composerTrailing:ne,triggers:E,triggerPlacement:"above",contextChips:G,onRemoveContextChip:z,onAddContextChip:I,resolveImageUrl:D})})}var z0=`
.dsh-app-center-page,
.dsh-app-center-dialog,
.dsh-app-center-model-menu-portaled,
.dsh-app-center-ui-select-menu-portaled,
.dsh-app-center-popover-menu-portaled {
  /* ---- Exact Real DSH 0.4.0-rc.1 Host Token Mapping ---- */
  --ui-bg-canvas: var(--dsw-alias-bg-base);
  --ui-bg-base: var(--dsw-alias-bg-layer-1);
  --ui-bg-subtle: var(--dsw-alias-bg-module-platform);
  --ui-bg-muted: color-mix(in srgb, var(--dsw-alias-bg-module-platform) 76%, var(--dsw-alias-border-l2));
  --ui-bg-hover: var(--dsw-alias-interactive-bg-hover);
  --ui-bg-selected: var(--dsw-alias-interactive-bg-active, var(--dsw-alias-bg-module-platform));
  --ui-bg-active: var(--ui-bg-selected);

  --ui-ink-1: var(--dsw-alias-label-primary);
  --ui-ink-2: var(--dsw-alias-label-secondary);
  --ui-ink-3: var(--dsw-alias-label-tertiary);
  --ui-ink-4: var(--dsw-alias-label-quaternary, var(--dsw-alias-label-tertiary));
  --ui-ink-muted: var(--ui-ink-3);

  /* Borderless Frameless Scrollbar Tokens */
  --ui-scrollbar-thumb: color-mix(in srgb, var(--ui-ink-3) 30%, transparent);
  --ui-scrollbar-thumb-hover: color-mix(in srgb, var(--ui-ink-3) 48%, transparent);
  --ui-scrollbar-thumb-active: color-mix(in srgb, var(--ui-ink-3) 64%, transparent);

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
  --ui-dur-fast: 140ms;
  --ui-dur-base: 180ms;
  --ui-dur: var(--ui-dur-base);
  --ui-dur-collapse: 230ms;
  --ui-ease: cubic-bezier(0.2, 0, 0, 1);
  --ui-ease-out: cubic-bezier(0.22, 1, 0.36, 1);

  /* ---- Ambient Shadow Rings (Calm Hairline Production Depth) ---- */
  --ui-shadow-xs: 0 1px 2px color-mix(in srgb, var(--ui-ink-1) 3%, transparent);
  --ui-shadow-card: 0 0 0 1px var(--ui-line-hairline), 0 1px 2px color-mix(in srgb, var(--ui-ink-1) 3%, transparent);
  --ui-shadow-card-hover: 0 0 0 1px var(--ui-line-1), 0 10px 26px -12px color-mix(in srgb, var(--ui-ink-1) 13%, transparent);
  --ui-shadow-composer: 0 4px 18px -6px color-mix(in srgb, var(--ui-ink-1) 7%, transparent), 0 1px 3px color-mix(in srgb, var(--ui-ink-1) 4%, transparent);
  --ui-shadow-composer-focus: 0 0 0 1px var(--ui-accent), 0 0 0 3.5px var(--ui-accent-soft), 0 6px 22px -6px color-mix(in srgb, var(--ui-ink-1) 10%, transparent);
}

/* ---- Scoped Borderless Frameless Scrollbars (App Center & Portaled Popovers) ---- */

.dsh-app-center-page,
.dsh-app-center-page *,
.dsh-app-center-dialog,
.dsh-app-center-dialog *,
.dui-root.dui-trigger-popover-portaled,
.dui-root.dui-trigger-popover-portaled *,
.dui-root.dui-history-drawer-portaled,
.dui-root.dui-history-drawer-portaled *,
.dui-root.dui-ui-select-menu-portaled,
.dui-root.dui-ui-select-menu-portaled *,
.dui-root.dui-model-popover-portaled,
.dui-root.dui-model-popover-portaled * {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}

.dsh-app-center-page *:hover,
.dsh-app-center-page *:focus-within,
.dsh-app-center-dialog *:hover,
.dsh-app-center-dialog *:focus-within,
.dui-root.dui-trigger-popover-portaled *:hover,
.dui-root.dui-history-drawer-portaled *:hover,
.dui-root.dui-ui-select-menu-portaled *:hover,
.dui-root.dui-model-popover-portaled *:hover {
  scrollbar-color: var(--ui-scrollbar-thumb, color-mix(in srgb, var(--dsw-alias-label-tertiary) 30%, transparent)) transparent;
}

.dsh-app-center-page *::-webkit-scrollbar,
.dsh-app-center-dialog *::-webkit-scrollbar,
.dui-root.dui-trigger-popover-portaled *::-webkit-scrollbar,
.dui-root.dui-history-drawer-portaled *::-webkit-scrollbar,
.dui-root.dui-ui-select-menu-portaled *::-webkit-scrollbar,
.dui-root.dui-model-popover-portaled *::-webkit-scrollbar {
  width: 6px;
  height: 6px;
  background: transparent;
}

.dsh-app-center-page *::-webkit-scrollbar-track,
.dsh-app-center-page *::-webkit-scrollbar-track-piece,
.dsh-app-center-dialog *::-webkit-scrollbar-track,
.dsh-app-center-dialog *::-webkit-scrollbar-track-piece,
.dui-root.dui-trigger-popover-portaled *::-webkit-scrollbar-track,
.dui-root.dui-history-drawer-portaled *::-webkit-scrollbar-track,
.dui-root.dui-ui-select-menu-portaled *::-webkit-scrollbar-track,
.dui-root.dui-model-popover-portaled *::-webkit-scrollbar-track {
  background: transparent;
  border: none;
  box-shadow: none;
}

.dsh-app-center-page *::-webkit-scrollbar-corner,
.dsh-app-center-dialog *::-webkit-scrollbar-corner,
.dui-root.dui-trigger-popover-portaled *::-webkit-scrollbar-corner,
.dui-root.dui-history-drawer-portaled *::-webkit-scrollbar-corner,
.dui-root.dui-ui-select-menu-portaled *::-webkit-scrollbar-corner,
.dui-root.dui-model-popover-portaled *::-webkit-scrollbar-corner {
  background: transparent;
}

.dsh-app-center-page *::-webkit-scrollbar-button,
.dsh-app-center-dialog *::-webkit-scrollbar-button,
.dui-root.dui-trigger-popover-portaled *::-webkit-scrollbar-button,
.dui-root.dui-history-drawer-portaled *::-webkit-scrollbar-button,
.dui-root.dui-ui-select-menu-portaled *::-webkit-scrollbar-button,
.dui-root.dui-model-popover-portaled *::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}

.dsh-app-center-page *::-webkit-scrollbar-thumb,
.dsh-app-center-dialog *::-webkit-scrollbar-thumb,
.dui-root.dui-trigger-popover-portaled *::-webkit-scrollbar-thumb,
.dui-root.dui-history-drawer-portaled *::-webkit-scrollbar-thumb,
.dui-root.dui-ui-select-menu-portaled *::-webkit-scrollbar-thumb,
.dui-root.dui-model-popover-portaled *::-webkit-scrollbar-thumb {
  background-color: transparent;
  border-radius: 999px;
  border: 1.5px solid transparent;
  background-clip: content-box;
  transition: background-color 160ms var(--ui-ease);
}

.dsh-app-center-page *:hover::-webkit-scrollbar-thumb,
.dsh-app-center-page *:focus-within::-webkit-scrollbar-thumb,
.dsh-app-center-dialog *:hover::-webkit-scrollbar-thumb,
.dsh-app-center-dialog *:focus-within::-webkit-scrollbar-thumb,
.dui-root.dui-trigger-popover-portaled *:hover::-webkit-scrollbar-thumb,
.dui-root.dui-history-drawer-portaled *:hover::-webkit-scrollbar-thumb,
.dui-root.dui-ui-select-menu-portaled *:hover::-webkit-scrollbar-thumb,
.dui-root.dui-model-popover-portaled *:hover::-webkit-scrollbar-thumb {
  background-color: var(--ui-scrollbar-thumb, color-mix(in srgb, var(--dsw-alias-label-tertiary) 30%, transparent));
}

.dsh-app-center-page *::-webkit-scrollbar-thumb:hover,
.dsh-app-center-dialog *::-webkit-scrollbar-thumb:hover,
.dui-root.dui-trigger-popover-portaled *::-webkit-scrollbar-thumb:hover,
.dui-root.dui-history-drawer-portaled *::-webkit-scrollbar-thumb:hover,
.dui-root.dui-ui-select-menu-portaled *::-webkit-scrollbar-thumb:hover,
.dui-root.dui-model-popover-portaled *::-webkit-scrollbar-thumb:hover {
  background-color: var(--ui-scrollbar-thumb-hover, color-mix(in srgb, var(--dsw-alias-label-tertiary) 48%, transparent));
}

.dsh-app-center-page *::-webkit-scrollbar-thumb:active,
.dsh-app-center-dialog *::-webkit-scrollbar-thumb:active {
  background-color: var(--ui-scrollbar-thumb-active, color-mix(in srgb, var(--dsw-alias-label-tertiary) 64%, transparent));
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

/* ---- Full-Bleed Borderless Top Bar (Unified 44px + macOS frame clearance) ---- */

.dsh-app-center-topbar {
  flex: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: calc(44px + var(--dsh-frame-top-clearance, 0px));
  padding: var(--dsh-frame-top-clearance, 0px) clamp(16px, 2.5vw, 24px) 0;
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
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease),
    opacity var(--ui-dur-fast) var(--ui-ease),
    box-shadow var(--ui-dur-fast) var(--ui-ease),
    transform var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-button:active:not(:disabled) {
  transform: scale(0.985);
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
  overflow-y: auto;
  box-sizing: border-box;
  font-family: var(--dsw-font-family, inherit);
  color: var(--ui-ink-1);
}

.dsh-app-center-popover-menu-portaled {
  position: fixed;
  z-index: 99999;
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
  max-height: min(360px, calc(100vh - 64px));
  display: flex;
  flex-direction: column;
  padding: 5px;
  border: 1px solid var(--ui-line-1);
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-lg, 12px);
  background: var(--ui-bg-base);
  box-shadow: var(--dsw-elevation-prominent, var(--ui-shadow-card-hover));
  color: var(--ui-ink-1);
  box-sizing: border-box;
  font-family: var(--dsw-font-family, inherit);
  overflow: hidden;
}

.dsh-app-center-model-menu-portaled {
  position: fixed;
  z-index: 99999;
  right: auto;
  top: auto;
  bottom: auto;
  max-width: calc(100vw - 16px);
}

.dsh-app-center-model-menu[data-placement='down']:not(.dsh-app-center-model-menu-portaled) {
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
  color: var(--ui-accent);
}

.dsh-app-center-model-effort-section {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 4px;
  padding: 7px 6px 4px;
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-model-effort-title {
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-ink-3);
}

.dsh-app-center-model-effort-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.dsh-app-center-model-effort-pill {
  appearance: none;
  height: 24px;
  padding: 0 9px;
  border: 1px solid var(--ui-line-hairline);
  border-radius: 999px;
  background: transparent;
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

.dsh-app-center-model-effort-pill:hover:not(:disabled) {
  background: var(--ui-bg-hover);
  color: var(--ui-ink-1);
}

.dsh-app-center-model-effort-pill[data-active='true'] {
  border-color: var(--ui-accent);
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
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
  z-index: 20;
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
  color: var(--ui-ink-1);
  font-family: var(--dsw-font-family, inherit);
  box-shadow:
    0 12px 28px -8px color-mix(in srgb, var(--ui-ink-1) 16%, transparent),
    0 2px 6px color-mix(in srgb, var(--ui-ink-1) 6%, transparent);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dsh-app-center-ui-select-menu-portaled {
  z-index: 99999;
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
  --dui-bg-sidebar: var(--ui-bg-subtle);
  --dui-bg-subtle: var(--ui-bg-subtle);
  --dui-bg-muted: var(--ui-bg-muted);
  --dui-topbar-h: var(--dsh-topbar-height, 44px);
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
.dsh-app-center-page .dui-md-figure { margin: 4px 0; display: flex; flex-direction: column; align-items: flex-start; gap: 5px; max-width: 100%; }
.dsh-app-center-page .dui-md-figure-frame { position: relative; display: inline-flex; align-items: center; justify-content: center; max-width: 100%; min-width: 120px; min-height: 88px; border-radius: var(--dui-radius-md); background: var(--dui-bg-subtle); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); overflow: hidden; transition: box-shadow var(--dui-dur-fast) var(--dui-ease); }
.dsh-app-center-page .dui-md-figure-frame[data-loaded='true'] { min-width: 0; min-height: 0; background: var(--dui-bg-base); }
.dsh-app-center-page .dui-md-figure-frame[data-interactive='true'] { cursor: zoom-in; }
.dsh-app-center-page .dui-md-figure-frame[data-interactive='true']:hover { box-shadow: inset 0 0 0 1px var(--dui-line-2); }
.dsh-app-center-page .dui-md-img-skeleton { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: var(--dui-ink-4); background: var(--dui-bg-subtle); }
.dsh-app-center-page .dui-md-img { display: block; max-width: 100%; max-height: 460px; width: auto; height: auto; object-fit: contain; opacity: 0; transition: opacity var(--dui-dur) var(--dui-ease); }
.dsh-app-center-page .dui-md-img[data-loaded='true'] { opacity: 1; }
.dsh-app-center-page .dui-md-figcaption { font-size: 12px; line-height: 17px; color: var(--dui-ink-3); max-width: 100%; word-break: break-word; }
.dsh-app-center-page .dui-md-img-inline-wrap { display: inline-flex; align-items: center; vertical-align: middle; max-width: 100%; }
.dsh-app-center-page .dui-md-img-inline { display: inline-block; max-width: 100%; max-height: 220px; width: auto; height: auto; object-fit: contain; border-radius: var(--dui-radius-sm); box-shadow: 0 0 0 1px var(--dui-line-hairline); vertical-align: middle; cursor: zoom-in; }
.dsh-app-center-page .dui-md-img-link .dui-md-img-inline { cursor: pointer; }
.dsh-app-center-page .dui-md-img-inline-skeleton { display: inline-block; width: 28px; height: 20px; border-radius: var(--dui-radius-xs); background: var(--dui-bg-subtle); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); }
.dsh-app-center-page .dui-md-img-fallback { display: inline-flex; align-items: center; gap: 8px; max-width: 100%; padding: 8px 11px; border-radius: var(--dui-radius-md); background: var(--dui-bg-subtle); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); color: var(--dui-ink-3); font-size: 12px; line-height: 17px; }
.dsh-app-center-page .dui-md-img-fallback-inline { padding: 2px 7px; gap: 5px; border-radius: var(--dui-radius-xs); vertical-align: middle; }
.dsh-app-center-page .dui-md-img-fallback-icon { flex: none; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-md-img-fallback-copy { display: flex; flex-direction: column; min-width: 0; }
.dsh-app-center-page .dui-md-img-fallback-text { color: var(--dui-ink-2); font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-md-img-fallback-sub { font-size: 11px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-md-img-retry { flex: none; margin-left: 4px; }
.dui-root.dui-img-lightbox { position: fixed; inset: 0; z-index: 2200; display: flex; align-items: center; justify-content: center; padding: 20px; background: color-mix(in srgb, var(--dsw-alias-label-primary) 54%, transparent); }
.dui-root.dui-img-lightbox .dui-img-lightbox-panel { max-width: min(92vw, 1120px); max-height: 90vh; display: flex; flex-direction: column; border-radius: 12px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); box-shadow: 0 0 0 1px var(--dsw-alias-border-l2), 0 18px 46px -8px color-mix(in srgb, var(--dsw-alias-label-primary) 26%, transparent); overflow: hidden; }
.dui-root.dui-img-lightbox .dui-img-lightbox-bar { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 44px; padding: 0 12px 0 14px; border-bottom: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); }
.dui-root.dui-img-lightbox .dui-img-lightbox-title { font-size: 13px; font-weight: 500; color: var(--dsw-alias-label-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
.dui-root.dui-img-lightbox .dui-img-lightbox-actions { flex: none; display: inline-flex; align-items: center; gap: 6px; }
.dui-root.dui-img-lightbox .dui-img-lightbox-stage { flex: 1; min-height: 0; overflow: auto; padding: 16px; display: flex; align-items: center; justify-content: center; background: var(--dsw-alias-bg-base); }
.dui-root.dui-img-lightbox .dui-img-lightbox-img { display: block; max-width: 100%; max-height: calc(90vh - 80px); width: auto; height: auto; object-fit: contain; border-radius: 8px; }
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
  visibility: hidden;
  margin-top: -8px;
  transition:
    grid-template-rows var(--ui-dur-collapse) var(--ui-ease),
    opacity var(--ui-dur) var(--ui-ease),
    margin-top var(--ui-dur-collapse) var(--ui-ease),
    visibility 0s linear var(--ui-dur-collapse);
}

.dsh-app-center-smart-recs-collapse[data-open='true'] {
  grid-template-rows: 1fr;
  opacity: 1;
  pointer-events: auto;
  visibility: visible;
  margin-top: -2px;
  transition:
    grid-template-rows var(--ui-dur-collapse) var(--ui-ease),
    opacity var(--ui-dur) var(--ui-ease),
    margin-top var(--ui-dur-collapse) var(--ui-ease),
    visibility 0s linear 0s;
}

.dsh-app-center-smart-recs-inner {
  min-height: 0;
  overflow: hidden;
  padding: 0;
}

.dsh-app-center-smart-recs-collapse[data-open='true'] .dsh-app-center-smart-recs-inner {
  padding: 1px;
}

/* Unified UiBadge & UiRecommendationGrid / UiRecommendationCard inside App Center */
.dsh-app-center-page .dui-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  border-radius: 999px;
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  user-select: none;
  font-variant-numeric: tabular-nums;
}

.dsh-app-center-page .dui-badge-sm {
  height: 20px;
  padding: 0 7px;
  font-size: 11px;
}

.dsh-app-center-page .dui-badge-md {
  height: 22px;
  padding: 0 8px;
  font-size: 11.5px;
}

.dsh-app-center-page .dui-badge[data-tone='accent'] {
  background: var(--dui-accent-soft);
  color: var(--dui-accent);
}

.dsh-app-center-page .dui-badge[data-tone='success'] {
  background: var(--dui-success-soft);
  color: var(--dui-success);
}

.dsh-app-center-page .dui-badge[data-tone='warning'] {
  background: var(--dui-warn-soft);
  color: var(--dui-warn);
}

.dsh-app-center-page .dui-badge[data-tone='danger'] {
  background: var(--dui-danger-soft);
  color: var(--dui-danger);
}

.dsh-app-center-page .dui-badge-text {
  white-space: nowrap;
}

.dsh-app-center-page .dui-rec-section {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px 14px 14px;
  border-radius: var(--ui-radius-xl);
  background: color-mix(in srgb, var(--ui-bg-subtle) 68%, var(--ui-bg-base));
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-page .dui-rec-section-compact {
  padding: 11px 12px 12px;
  gap: 9px;
  border-radius: 14px;
}

.dsh-app-center-page .dui-rec-section[data-variant='list'] {
  padding: 0;
  gap: 6px;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}

.dsh-app-center-page .dui-rec-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: nowrap;
  min-width: 0;
  padding: 0 2px;
}

.dsh-app-center-page .dui-rec-head-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: nowrap;
  min-width: 0;
  flex: 1 1 auto;
  overflow: hidden;
}

.dsh-app-center-page .dui-rec-title-group {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 0 1 auto;
  overflow: hidden;
}

.dsh-app-center-page .dui-rec-title-icon {
  display: inline-flex;
  align-items: center;
  color: var(--dui-accent);
  flex-shrink: 0;
}

.dsh-app-center-page .dui-rec-title {
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
  color: var(--dui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.dsh-app-center-page .dui-rec-tabs {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: var(--ui-radius-sm);
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
  flex-shrink: 1;
}

.dsh-app-center-page .dui-rec-tabs::-webkit-scrollbar {
  display: none;
}

.dsh-app-center-page .dui-rec-tab {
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
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-page .dui-rec-tab:hover:not(:disabled):not([data-active='true']) {
    background: var(--dui-bg-hover);
    color: var(--dui-ink-1);
  }
}

.dsh-app-center-page .dui-rec-tab[data-active='true'] {
  background: var(--dui-bg-selected);
  color: var(--dui-ink-1);
}

.dsh-app-center-page .dui-rec-tab-icon {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.dsh-app-center-page .dui-rec-head-right {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: 0 0 auto;
  white-space: nowrap;
}

.dsh-app-center-page .dui-rec-refresh-btn {
  appearance: none;
  border: 0;
  height: 26px;
  padding: 0 8px;
  border-radius: var(--ui-radius-sm);
  background: transparent;
  color: var(--dui-ink-3);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease),
    transform var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-page .dui-rec-refresh-btn:hover:not(:disabled) {
    background: var(--dui-bg-hover);
    color: var(--dui-ink-1);
  }
}

.dsh-app-center-page .dui-rec-refresh-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.dsh-app-center-page .dui-rec-refresh-btn:disabled {
  opacity: 0.56;
  cursor: not-allowed;
}

.dsh-app-center-page .dui-rec-close-btn {
  appearance: none;
  flex: none;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: var(--ui-radius-sm);
  background: transparent;
  color: var(--dui-ink-3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-page .dui-rec-close-btn:hover {
    background: var(--dui-bg-hover);
    color: var(--dui-ink-1);
  }
}

.dsh-app-center-page .dui-rec-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

@container (max-width: 520px) {
  .dsh-app-center-page .dui-rec-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

.dsh-app-center-page .dui-rec-card {
  appearance: none;
  border: 0;
  width: 100%;
  min-width: 0;
  padding: 12px 13px;
  border-radius: var(--ui-radius-lg);
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline), var(--ui-shadow-xs);
  color: var(--dui-ink-1);
  font: inherit;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 7px;
  cursor: pointer;
  transition:
    box-shadow 150ms var(--ui-ease),
    background-color 150ms var(--ui-ease),
    transform var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-page .dui-rec-card:hover:not(:disabled) {
    box-shadow:
      inset 0 0 0 1px var(--ui-line-2),
      0 4px 14px -6px color-mix(in srgb, var(--ui-ink-1) 10%, transparent);
  }
  .dsh-app-center-page .dui-rec-card:hover:not(:disabled) .dui-rec-card-cta {
    color: var(--dui-accent);
  }
  .dsh-app-center-page .dui-rec-card:hover:not(:disabled) .dui-rec-card-cta-arrow {
    transform: translateX(2px);
  }
  .dsh-app-center-page .dui-rec-card:hover:not(:disabled) .dui-rec-card-arrow {
    opacity: 1;
    color: var(--dui-accent);
    transform: translateX(0);
  }
}

.dsh-app-center-page .dui-rec-card:active:not(:disabled) {
  transform: scale(0.992);
}

.dsh-app-center-page .dui-rec-card-head {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.dsh-app-center-page .dui-rec-card-icon {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
}

.dsh-app-center-page .dui-rec-card-icon[data-tone='accent'] {
  background: var(--dui-accent-soft);
  color: var(--dui-accent);
}

.dsh-app-center-page .dui-rec-card-icon[data-tone='success'] {
  background: var(--dui-success-soft);
  color: var(--dui-success);
}

.dsh-app-center-page .dui-rec-card-icon[data-tone='warning'] {
  background: var(--dui-warn-soft);
  color: var(--dui-warn);
}

.dsh-app-center-page .dui-rec-card-icon[data-tone='danger'] {
  background: var(--dui-danger-soft);
  color: var(--dui-danger);
}

.dsh-app-center-page .dui-rec-card-category-label {
  font-size: 11.5px;
  font-weight: 500;
  line-height: 16px;
  color: var(--dui-ink-3);
  white-space: nowrap;
  flex-shrink: 0;
}

.dsh-app-center-page .dui-rec-card-chip {
  height: 18px;
  padding: 0 6px;
  border-radius: 999px;
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-3);
  font-size: 10.5px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 130px;
  margin-left: auto;
}

.dsh-app-center-page .dui-rec-card-arrow {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  color: var(--dui-ink-3);
  opacity: 0;
  transform: translateX(-3px);
  flex-shrink: 0;
  transition:
    opacity var(--ui-dur-fast) var(--ui-ease),
    transform var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-page .dui-rec-card-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-page .dui-rec-card-title {
  font-size: 13px;
  font-weight: 580;
  line-height: 18px;
  color: var(--dui-ink-1);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.dsh-app-center-page .dui-rec-card-desc {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--dui-ink-3);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.dsh-app-center-page .dui-rec-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 4px;
  margin-top: auto;
  min-width: 0;
}

.dsh-app-center-page .dui-rec-card-meta {
  font-size: 11px;
  line-height: 15px;
  color: var(--dui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.dsh-app-center-page .dui-rec-card-cta {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--dui-ink-3);
  white-space: nowrap;
  flex-shrink: 0;
  transition: color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-page .dui-rec-card-cta-arrow {
  display: inline-flex;
  align-items: center;
  transition: transform var(--ui-dur-fast) var(--ui-ease);
}

@keyframes dsh-app-center-rec-shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.dsh-app-center-page .dui-rec-skeleton {
  padding: 11px 12px;
  border-radius: var(--ui-radius-lg);
  background: var(--dui-bg-base);
  box-shadow: var(--ui-shadow-card);
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 104px;
}

.dsh-app-center-page .dui-rec-skeleton-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dsh-app-center-page .dui-rec-skeleton-icon,
.dsh-app-center-page .dui-rec-skeleton-pill,
.dsh-app-center-page .dui-rec-skeleton-title,
.dsh-app-center-page .dui-rec-skeleton-line,
.dsh-app-center-page .dui-rec-skeleton-foot {
  border-radius: 6px;
  background: linear-gradient(
    90deg,
    var(--dui-bg-subtle) 25%,
    var(--dui-bg-muted) 50%,
    var(--dui-bg-subtle) 75%
  );
  background-size: 200% 100%;
  animation: dsh-app-center-rec-shimmer 1.4s var(--ui-ease) infinite;
}

.dsh-app-center-page .dui-rec-skeleton-icon {
  width: 24px;
  height: 24px;
  border-radius: 7px;
}

.dsh-app-center-page .dui-rec-skeleton-pill {
  width: 60px;
  height: 18px;
  border-radius: 999px;
}

.dsh-app-center-page .dui-rec-skeleton-title {
  width: 72%;
  height: 15px;
}

.dsh-app-center-page .dui-rec-skeleton-line {
  width: 92%;
  height: 12px;
}

.dsh-app-center-page .dui-rec-skeleton-foot {
  width: 44%;
  height: 11px;
  margin-top: auto;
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

.dsh-app-center-segmented-tab:active {
  transform: scale(0.985);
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
  z-index: 99995;
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  overflow: hidden;
  animation: dui-trigger-enter var(--dui-dur-fast) var(--dui-ease);
}

.dui-root.dui-history-drawer-portaled {
  position: fixed;
  right: auto;
  z-index: 99990;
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
  z-index: 99999;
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
  z-index: 99999;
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
`;var Qe=le($e(),1);var B=le(Fe(),1),If=900;function Af(e,t){if(typeof t=="string"&&t.trim().length>0)return t;if(typeof e?.html=="string"&&e.html.trim().length>0)return e.html}function Mf(e,t){if(typeof t=="string"&&t.trim().length>0)return t.trim();if(typeof e?.path=="string"&&e.path.trim().length>0)return e.path.trim()}function F0({html:e,title:t,variant:a="card",fitMode:i="fit"}){let r=(0,Qe.useRef)(null),[o,n]=(0,Qe.useState)({width:0,height:0});(0,Qe.useEffect)(()=>{let c=r.current;if(!c)return;let u=()=>{let f=c.getBoundingClientRect();n(v=>Math.abs(v.width-f.width)<1&&Math.abs(v.height-f.height)<1?v:{width:f.width,height:f.height})};if(u(),typeof ResizeObserver=="function"){let f=new ResizeObserver(u);return f.observe(c),()=>f.disconnect()}return window.addEventListener("resize",u),()=>window.removeEventListener("resize",u)},[]);let l=i==="fit"&&o.width>0&&o.width<If,s=l?o.width/If:1,p=l?{width:`${If}px`,height:`${Math.max(240,Math.ceil((o.height||240)/s))}px`,transform:`scale(${s})`}:{width:"100%",height:"100%"},d=["dsh-app-center-scaled-viewport",a==="tall"?"dsh-app-center-scaled-viewport-tall":"",a==="compare"?"dsh-app-center-scaled-viewport-compare":""].filter(Boolean).join(" ");return(0,B.jsx)("div",{ref:r,className:d,"data-mode":i,children:(0,B.jsx)("iframe",{className:"dsh-app-center-scaled-iframe",style:p,sandbox:"allow-scripts",srcDoc:e,title:t})})}function Rd({t:e,title:t,state:a,tall:i=!1,onZoom:r}){return(0,B.jsxs)("div",{className:"dsh-app-center-visual-frame-box",onClick:o=>o.stopPropagation(),children:[(0,B.jsxs)("div",{className:"dsh-app-center-visual-frame-toolbar",children:[(0,B.jsx)("span",{children:t}),a?.status==="ready"&&a.html&&(0,B.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",onClick:o=>{o.stopPropagation(),r(t,a.html)},children:[(0,B.jsx)(xl,{size:12}),(0,B.jsx)("span",{children:e("askZoomIn")})]})]}),!a||a.status==="loading"?(0,B.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:e("askLoadingVisual")}):a.status==="error"||!a.html?(0,B.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:za(e,"askVisualLoadError",{error:a.error??"empty"})}):(0,B.jsx)(F0,{html:a.html,title:t,variant:i?"tall":"card",fitMode:"fit"})]})}function H0({speechBridge:e,t,ask:a,speechAvailable:i,loadVisualOverride:r,transcribeAudioOverride:o,onSubmitted:n}){let[l,s]=(0,Qe.useState)(0),[p,d]=(0,Qe.useState)(0),[c,u]=(0,Qe.useState)({}),[f,v]=(0,Qe.useState)({}),[b,w]=(0,Qe.useState)({}),[h,g]=(0,Qe.useState)(!1),[m,x]=(0,Qe.useState)(null),[k,L]=(0,Qe.useState)(null),C=(0,Qe.useId)(),A=(0,Qe.useRef)(null);(0,Qe.useEffect)(()=>{let S=A.current;if(S){if(k){if(!S.open&&typeof S.showModal=="function")try{S.showModal()}catch{}}else if(S.open&&typeof S.close=="function")try{S.close()}catch{}}},[k]),(0,Qe.useEffect)(()=>{s(0),d(0),u({}),v({}),g(!1),x(null),L(null)},[a.key]),(0,Qe.useEffect)(()=>{d(0),L(null)},[l]),(0,Qe.useEffect)(()=>{if(!k)return;let S=H=>{H.key==="Escape"&&(H.preventDefault(),L(null))};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[k]);let q=(0,Qe.useMemo)(()=>{let S=new Set;for(let H of a.questions){let Y=H.html,oe=Af(H.visual,Y),Oe=Mf(H.visual,H.visualPath);!oe&&Oe&&S.add(Oe);for(let nt of H.options??[]){let it=nt.html,Ht=Af(nt.visual,it),Si=Mf(nt.visual,nt.visualPath);!Ht&&Si&&S.add(Si)}}return[...S]},[a]);(0,Qe.useEffect)(()=>{let S=!1;for(let H of q)w(oe=>oe[H]?oe:{...oe,[H]:{status:"loading"}}),(r?r(H).then(oe=>({html:oe})):Promise.reject(new Error("Visual loader unavailable"))).then(oe=>{S||w(Oe=>({...Oe,[H]:{status:"ready",html:oe.html}}))}).catch(oe=>{if(S)return;let Oe=oe instanceof Error?oe.message:String(oe);w(nt=>({...nt,[H]:{status:"error",error:Oe}}))});return()=>{S=!0}},[r,q]);let U=(0,Qe.useCallback)((S,H,Y)=>{let oe=Af(S,Y);if(oe)return{status:"ready",html:oe};if(S?.error)return{status:"error",error:S.error};let Oe=Mf(S,H);if(Oe)return b[Oe]??{status:"loading"}},[b]),K=a.questions,W=K[l]??K[0];if(!W)return null;let de=c[W.id]??[],P=f[W.id]??"",Z=!!W.multiSelect,J=S=>{x(null),u(H=>{let Y=H[W.id]??[];if(Z){let oe=Y.includes(S);return{...H,[W.id]:oe?Y.filter(Oe=>Oe!==S):[...Y,S]}}return{...H,[W.id]:[S]}})},ee=S=>{x(null),v(H=>({...H,[W.id]:S}))},te=S=>{x(null),v(H=>{let Y=(H[W.id]??"").trim();return{...H,[W.id]:Y?`${Y} ${S}`:S}})},E=W.html,G=U(W.visual,W.visualPath,E),z=W.options??[],I=z.map(S=>U(S.visual,S.visualPath,S.html)),D=I.some(S=>S!==void 0),V=z.map((S,H)=>({opt:S,state:I[H]})).filter(S=>S.state!==void 0),$=G!==void 0||D,R=de.length>0||P.trim().length>0||z.length===0,O=async()=>{if(!R){x(t("askSelectRequired"));return}g(!0),x(null);try{let S=K.map(H=>{let Y=c[H.id]??[],oe=(f[H.id]??"").trim();return{id:H.id,selected:Y,...oe?{custom:oe}:{}}});a.resolve({answers:S}),n?.()}catch(S){let H=S instanceof Error?S.message:String(S);x(za(t,"askSubmitError",{error:H})),g(!1)}},Q=()=>{if(!h){g(!0),x(null);try{let S=t("askLetAiDecidePayload"),H=K.map(Y=>({id:Y.id,selected:[],custom:S}));a.resolve({answers:H}),n?.()}catch(S){let H=S instanceof Error?S.message:String(S);x(za(t,"askSubmitError",{error:H})),g(!1)}}},ne=(0,Qe.useMemo)(()=>{let S=[];return G!==void 0&&S.push({id:"question-visual",title:W.header||W.question,state:G}),z.forEach((H,Y)=>{let oe=I[Y];oe!==void 0&&S.push({id:`option-${Y}`,title:H.label,optionLabel:H.label,optionIndex:Y,state:oe})}),S},[W.header,W.question,z,I,G]),ue=(S,H="single")=>{let Y=D&&ne.some(Oe=>Oe.id===`option-${p}`)?`option-${p}`:ne[0]?.id,oe=S||Y;oe&&L({activeId:oe,mode:H,fitMode:"fit"})},ke=(S,H)=>{let Y=`option-${H}`;ne.some(oe=>oe.id===Y)&&(d(H),L(oe=>oe?{...oe,activeId:Y}:null)),J(S.label)},De=()=>(0,B.jsx)("div",{className:D?"dsh-app-center-ask-option-grid":"dsh-app-center-ask-option-list",children:z.map((S,H)=>{let Y=de.includes(S.label),oe=I[H];return(0,B.jsxs)("div",{role:Z?"checkbox":"radio","aria-checked":Y,tabIndex:0,className:"dsh-app-center-ask-option-card","data-selected":Y?"true":void 0,onClick:()=>J(S.label),onKeyDown:Oe=>{(Oe.key==="Enter"||Oe.key===" ")&&(Oe.preventDefault(),J(S.label))},children:[(0,B.jsxs)("div",{className:"dsh-app-center-ask-option-head",children:[(0,B.jsxs)("div",{children:[(0,B.jsx)("div",{className:"dsh-app-center-ask-option-label",children:S.label}),S.description&&(0,B.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:S.description})]}),(0,B.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":Z?"true":void 0,"data-selected":Y?"true":void 0,"aria-hidden":"true",children:Y&&(0,B.jsx)(ki,{size:11})})]}),oe&&(0,B.jsx)(Rd,{t,title:S.label,state:oe,onZoom:()=>ue(`option-${H}`,"single")})]},S.label)})}),M=D?"tabs":W.visualLayout==="split"||G!==void 0?"split":"grid",X=()=>{let S=Math.min(p,Math.max(0,z.length-1)),H=z[S],Y=I[S];return H?(0,B.jsxs)("div",{className:"dsh-app-center-ask-option-list",children:[(0,B.jsx)("div",{className:"dsh-app-center-tabstrip",role:"tablist",children:z.map((oe,Oe)=>{let nt=de.includes(oe.label);return(0,B.jsxs)("button",{type:"button",role:"tab","aria-selected":Oe===S,className:"dsh-app-center-tab","data-selected":nt?"true":void 0,onClick:()=>{d(Oe),Z||J(oe.label)},children:[Z&&(0,B.jsx)("span",{role:"checkbox","aria-checked":nt,className:"dsh-app-center-ask-check","data-multi":"true","data-selected":nt?"true":void 0,onClick:it=>{it.stopPropagation(),d(Oe),J(oe.label)},children:nt&&(0,B.jsx)(ki,{size:10})}),(0,B.jsx)("span",{children:oe.label}),!Z&&nt&&(0,B.jsx)(ki,{size:11})]},oe.label)})}),H.description&&(0,B.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:H.description}),Y&&(0,B.jsx)(Rd,{t,title:H.label,state:Y,tall:!0,onZoom:()=>ue(`option-${S}`,"single")})]}):null},T=k?ne.find(S=>S.id===k.activeId)??ne[0]:void 0;return(0,B.jsxs)("section",{className:"dsh-app-center-ask-section","aria-live":"polite",children:[(0,B.jsxs)("div",{className:"dsh-app-center-ask-meta-row",children:[(0,B.jsxs)("div",{className:"dsh-app-center-chip-row",children:[(0,B.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:W.header||t("askNeedConfirm")}),$&&(0,B.jsx)("span",{className:"dsh-app-center-pill",children:t("askVisualBadge")}),(0,B.jsx)("span",{className:"dsh-app-center-pill",children:t(Z?"askMultiSelectHint":"askSingleSelectHint")})]}),(0,B.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[ne.length>0&&(0,B.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>ue(void 0,"single"),children:[(0,B.jsx)(xl,{size:12}),(0,B.jsx)("span",{children:t("askZoomIn")})]}),V.length>=2&&(0,B.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>ue(void 0,"compare"),children:[(0,B.jsx)(xl,{size:12}),(0,B.jsx)("span",{children:t("askCompareAll")})]}),K.length>1&&(0,B.jsx)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:za(t,"askStepProgress",{current:l+1,total:K.length})})]})]}),(0,B.jsxs)("div",{className:"dsh-app-center-ask-title-block",children:[(0,B.jsx)("h2",{className:"dsh-app-center-ask-question",children:W.question}),W.detail&&(0,B.jsx)("p",{className:"dsh-app-center-ask-detail",children:W.detail})]}),ne.length>0&&(0,B.jsxs)("div",{className:"dsh-app-center-ask-narrow-bar",children:[(0,B.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",style:{flex:"1 1 auto"},onClick:()=>ue(void 0,"single"),children:[(0,B.jsx)(xl,{size:12}),(0,B.jsx)("span",{children:t("askOpenFullscreen")})]}),V.length>=2&&(0,B.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",onClick:()=>ue(void 0,"compare"),children:(0,B.jsx)("span",{children:t("askCompareAll")})})]}),M==="tabs"?X():M==="split"&&G?(0,B.jsxs)("div",{className:"dsh-app-center-ask-split",children:[(0,B.jsx)(Rd,{t,title:W.header||t("askZoomTitle"),state:G,tall:!0,onZoom:()=>ue("question-visual","single")}),De()]}):(0,B.jsxs)(B.Fragment,{children:[G&&(0,B.jsx)(Rd,{t,title:W.header||t("askZoomTitle"),state:G,tall:!0,onZoom:()=>ue("question-visual","single")}),z.length>0&&De()]}),(0,B.jsxs)("div",{className:"dsh-app-center-ask-custom-row",children:[(0,B.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:P,placeholder:t("askCustomPlaceholder"),onChange:S=>ee(S.target.value)}),(e||o)&&(0,B.jsx)(bl,{speechBridge:e,t,speechAvailable:i,compact:!0,disabled:h,transcribeAudioOverride:o,onTranscript:te})]}),m&&(0,B.jsx)("p",{className:"dsh-app-center-notice","data-kind":"error",role:"alert",children:m}),(0,B.jsxs)("div",{className:"dsh-app-center-ask-footer",children:[(0,B.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[K.length>1&&l>0&&(0,B.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",disabled:h,onClick:()=>s(S=>Math.max(0,S-1)),children:t("askPrev")}),(0,B.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:h,onClick:Q,children:t("askLetAiDecide")})]}),(0,B.jsx)("div",{className:"dsh-app-center-ask-nav",children:K.length>1&&l<K.length-1?(0,B.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!R,onClick:()=>s(S=>Math.min(K.length-1,S+1)),children:t("askNext")}):(0,B.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:h||!R,onClick:()=>void O(),children:t(h?"askSubmitting":"askSubmit")})})]}),k&&T&&(0,B.jsxs)("dialog",{ref:A,className:"dsh-app-center-fs-overlay","aria-modal":"true","aria-labelledby":C,onCancel:S=>{S.preventDefault(),L(null)},children:[(0,B.jsxs)("div",{className:"dsh-app-center-fs-header",children:[(0,B.jsxs)("div",{className:"dsh-app-center-fs-title-group",children:[(0,B.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:t("askVisualBadge")}),(0,B.jsx)("h3",{id:C,className:"dsh-app-center-fs-title",title:W.question,children:W.question}),K.length>1&&(0,B.jsxs)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:[l+1," / ",K.length]})]}),(0,B.jsxs)("div",{className:"dsh-app-center-dialog-header-actions",children:[k.mode==="compare"&&(0,B.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>L(S=>S?{...S,fitMode:S.fitMode==="fit"?"actual":"fit"}:null),children:k.fitMode==="fit"?t("askCompareActual"):t("askCompareFit")}),ne.length>1&&(0,B.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>L(S=>S?{...S,mode:S.mode==="compare"?"single":"compare"}:null),children:k.mode==="compare"?t("askSingleView"):t("askCompareAll")}),(0,B.jsx)("button",{type:"button",className:"dsh-app-center-icon-button","aria-label":t("dialogClose"),title:t("dialogClose"),onClick:()=>L(null),children:(0,B.jsx)(Ed,{size:16})})]})]}),k.mode==="compare"?(0,B.jsx)("div",{className:V.length<=3?"dsh-app-center-compare-body dsh-app-center-compare-body-fill":"dsh-app-center-compare-body",children:(0,B.jsx)("div",{className:V.length<=3?"dsh-app-center-compare-grid dsh-app-center-compare-grid-fill":"dsh-app-center-compare-grid",style:{"--compare-cols":String(Math.max(1,Math.min(V.length,3)))},children:V.map(({opt:S,state:H})=>{let Y=de.includes(S.label);return(0,B.jsxs)("div",{className:"dsh-app-center-compare-pane","data-selected":Y?"true":void 0,children:[(0,B.jsxs)("div",{className:"dsh-app-center-compare-head",children:[(0,B.jsx)("span",{className:"dsh-app-center-compare-title",title:S.label,children:S.label}),(0,B.jsxs)("button",{type:"button",className:Y?"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm":"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>J(S.label),children:[Y&&(0,B.jsx)(ki,{size:11}),(0,B.jsx)("span",{children:t(Y?"askSelectedOption":"askSelectThisOption")})]})]}),!H||H.status==="loading"?(0,B.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:t("askLoadingVisual")}):H.status==="error"||!H.html?(0,B.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:za(t,"askVisualLoadError",{error:H.error??"empty"})}):(0,B.jsx)(F0,{html:H.html,title:S.label,variant:"compare",fitMode:k.fitMode})]},S.label)})})}):(0,B.jsxs)("div",{className:"dsh-app-center-fs-single",children:[z.length>0&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)("div",{className:"dsh-app-center-fs-top-strip",role:Z?"group":"radiogroup",children:z.map((S,H)=>{let Y=de.includes(S.label),oe=T.id===`option-${H}`;return(0,B.jsxs)("button",{type:"button",role:Z?"checkbox":"radio","aria-checked":Y,className:"dsh-app-center-fs-top-btn","data-viewing":oe?"true":void 0,"data-selected":Y?"true":void 0,onClick:()=>ke(S,H),children:[(0,B.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":Z?"true":void 0,"data-selected":Y?"true":void 0,"aria-hidden":"true",children:Y&&(0,B.jsx)(ki,{size:10})}),(0,B.jsx)("span",{className:"dsh-app-center-fs-top-label",children:S.label}),Y&&(0,B.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]},`fs-top-${S.label}`)})}),(0,B.jsxs)("aside",{className:"dsh-app-center-fs-sidebar","aria-label":t("askOptionsHeading"),children:[(0,B.jsxs)("div",{className:"dsh-app-center-fs-sidebar-head",children:[(0,B.jsx)("span",{children:t("askOptionsHeading")}),(0,B.jsx)("span",{className:"dsh-app-center-num",children:z.length})]}),W.detail&&(0,B.jsx)("p",{className:"dsh-app-center-fs-sidebar-detail",children:W.detail}),(0,B.jsx)("div",{className:"dsh-app-center-fs-option-list",role:Z?"group":"radiogroup",children:z.map((S,H)=>{let Y=de.includes(S.label),oe=T.id===`option-${H}`;return(0,B.jsxs)("button",{type:"button",role:Z?"checkbox":"radio","aria-checked":Y,className:"dsh-app-center-fs-option-card","data-viewing":oe?"true":void 0,"data-selected":Y?"true":void 0,onClick:()=>ke(S,H),children:[(0,B.jsxs)("div",{className:"dsh-app-center-fs-option-top",children:[(0,B.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":Z?"true":void 0,"data-selected":Y?"true":void 0,"aria-hidden":"true",children:Y&&(0,B.jsx)(ki,{size:10})}),(0,B.jsx)("span",{className:"dsh-app-center-fs-option-title",children:S.label}),Y&&(0,B.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]}),S.description&&(0,B.jsx)("p",{className:"dsh-app-center-fs-option-desc",children:S.description})]},`fs-side-${S.label}`)})})]})]}),(0,B.jsx)("div",{className:"dsh-app-center-fs-stage",children:T.state.status==="ready"&&T.state.html?(0,B.jsx)("iframe",{className:"dsh-app-center-lightbox-iframe",sandbox:"allow-scripts",srcDoc:T.state.html,title:T.title}):(0,B.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:T.state.status==="error"?za(t,"askVisualLoadError",{error:T.state.error??"empty"}):t("askLoadingVisual")})})]}),(0,B.jsxs)("div",{className:"dsh-app-center-fs-footer",children:[(0,B.jsxs)("div",{className:"dsh-app-center-ask-custom-row",style:{flex:"1 1 220px"},children:[(0,B.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:P,placeholder:t("askCustomPlaceholder"),onChange:S=>ee(S.target.value)}),(e||o)&&(0,B.jsx)(bl,{speechBridge:e,t,speechAvailable:i,compact:!0,disabled:h,transcribeAudioOverride:o,onTranscript:te})]}),(0,B.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[(0,B.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:h,onClick:Q,children:t("askLetAiDecide")}),K.length>1&&l<K.length-1?(0,B.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!R,onClick:()=>s(S=>Math.min(K.length-1,S+1)),children:t("askNext")}):(0,B.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:h||!R,onClick:()=>void O(),children:t(h?"askSubmitting":"askSubmit")})]})]})]})]})}var Me=le(Fe(),1);function KL(e){return e.some(t=>typeof t.visualPath=="string"&&t.visualPath.trim()!==""||t.visual!==void 0?!0:(t.options??[]).some(a=>typeof a.visualPath=="string"&&a.visualPath.trim()!==""||a.visual!==void 0))}var QL=`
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
`,Qo=(e,t)=>{let i=o0[e]??e;return t?i.replace(/\{(\w+)\}/g,(r,o)=>t[o]!==void 0?String(t[o]):`{${o}}`):i};function ZL({cfg:e}){let[t,a]=(0,we.useState)(e.appName),[i,r]=(0,we.useState)(void 0),[o,n]=(0,we.useState)(!0),[l,s]=(0,we.useState)(!0),[p,d]=(0,we.useState)(void 0),[c,u]=(0,we.useState)(null),[f,v]=(0,we.useState)(void 0),[b,w]=(0,we.useState)([]),[h,g]=(0,we.useState)([]),[m,x]=(0,we.useState)(null),[k,L]=(0,we.useState)(!1),[C,A]=(0,we.useState)(null),[q,U]=(0,we.useState)(0),[K,W]=(0,we.useState)(""),[de,P]=(0,we.useState)(!1),[Z,J]=(0,we.useState)(!1),[ee,te]=(0,we.useState)(null),[E,G]=(0,we.useState)(null),[z,I]=(0,we.useState)(!0),[D,V]=(0,we.useState)(!1),$=(0,we.useRef)(Date.now()),R=(0,we.useRef)(!1),O=(0,we.useRef)(null),Q=(0,we.useCallback)(async(Te,Ue)=>{let It=new Headers(Ue?.headers||{});It.set("Authorization",`Bearer ${e.token}`),It.set("X-DSH-App-Id",e.appId),Ue?.body&&!It.has("Content-Type")&&It.set("Content-Type","application/json");let ea=await fetch(`${e.httpUrl}${Te}`,{...Ue,headers:It}),ye=await ea.json().catch(()=>({}));if(!ea.ok)throw new Error(ye.error||`HTTP ${ea.status}`);return ye},[e]);(0,we.useEffect)(()=>{if(!o)return;let Te=window.setInterval(()=>{U(Math.max(0,Math.floor((Date.now()-$.current)/1e3)))},1e3);return()=>window.clearInterval(Te)},[o]),(0,we.useEffect)(()=>{let Te=!1,Ue,It=async()=>{if(Te)return;let ea=o;try{let ye=await Q(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/status`);if(Te)return;let ma=!!ye.running;if(ea=ma,n(ma),ma&&s(!0),typeof ye.appName=="string"&&ye.appName&&a(ye.appName),typeof ye.initialPrompt=="string"&&ye.initialPrompt&&r(ye.initialPrompt),ye.timeline!==void 0&&ye.timeline!==null&&d(ye.timeline),u(ye.liveActivity??null),typeof ye.lastAssistantText=="string"&&ye.lastAssistantText.trim()&&v(ye.lastAssistantText),Array.isArray(ye.messages)){let ri=Qv(ye.messages),Ur=N0(ri,ma,O.current);O.current=Ur.nextOptimistic,w(Ur.messages)}g(Array.isArray(ye.pendingInput)?ye.pendingInput:[]);let ta=ye.pendingQuestion;ta&&typeof ta.key=="string"&&Array.isArray(ta.questions)&&ta.questions.length>0?x(ri=>ri?.key===ta.key?ri:ta):x(null),typeof ye.speechAvailable=="boolean"&&L(ye.speechAvailable),A(typeof ye.lastError=="string"?ye.lastError:null)}catch{}Te||(Ue=window.setTimeout(()=>{It()},ea?1200:3e3))};return It(),()=>{Te=!0,Ue!==void 0&&window.clearTimeout(Ue)}},[Q,e.sessionId]);let ne=(0,we.useMemo)(()=>!!(m&&KL(m.questions)),[m]);(0,we.useEffect)(()=>{ne?(D&&V(!1),R.current||(R.current=!0,window.dshBuildPanel?.expandForVisual({minWidth:860,minHeight:660}).catch(()=>{}))):R.current&&(R.current=!1,window.dshBuildPanel?.restoreFromVisual().catch(()=>{}))},[ne,D]);let ue=(0,we.useCallback)(async Te=>{let Ue=await Q(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/visual?path=${encodeURIComponent(Te)}`);if(typeof Ue.html!="string")throw new Error("Empty HTML visual response");return Ue.html},[Q,e.sessionId]),ke=(0,we.useCallback)(async Te=>{let Ue=await Q("/v1/app/iterate/stt",{method:"POST",body:JSON.stringify({audioBase64:Te})});return String(Ue.text??Ue.transcript??Ue.value?.text??"").trim()},[Q]),De=(0,we.useMemo)(()=>m?{key:m.key,sessionId:e.sessionId,questions:m.questions,resolve:Te=>{Q(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({answers:Te.answers,callId:m.callId})}).then(()=>{x(null),n(!0),s(!0)}).catch(Ue=>{te({kind:"error",text:Ue instanceof Error?Ue.message:String(Ue)})})},reject:()=>{Q(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({cancel:!0,callId:m.callId})}).catch(()=>{}),x(null)}}:null,[m,Q,e.sessionId]),M=(0,we.useCallback)(async()=>(await Q("/v1/agent/model-catalog")).catalog??{default:null,routableProviders:[],groups:[],failures:[]},[Q]),X=(0,we.useCallback)(async Te=>{await Q(`/v1/agent/sessions/${encodeURIComponent(e.sessionId)}/select-model`,{method:"POST",body:JSON.stringify(Te)})},[Q,e.sessionId]),T=async(Te,Ue)=>{let It=(Te??K).trim();if(!It||de)return;let ea=Ue==="steer"||Ue==="queue"?Ue:o?"steer":"queue";P(!0),te(null);try{await Q(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/steer`,{method:"POST",body:JSON.stringify({text:It,mode:ea})});let ye=`bp-opt-${Date.now()}`;w(ma=>{let ta=ma.length+1;return O.current={id:ye,text:It,minCount:ta},[...ma,{id:ye,role:"user",text:It,createdAt:Date.now()}]}),W(""),o||($.current=Date.now(),U(0)),n(!0),s(!0),te({kind:"status",text:Qo("studioSteerSent")})}catch(ye){te({kind:"error",text:ye instanceof Error?ye.message:String(ye)})}finally{P(!1)}},S=async()=>{if(!Z){J(!0);try{await Q(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/cancel`,{method:"POST",body:"{}"}),n(!1)}catch{}finally{J(!1)}}},H=()=>{let Te=!z;I(Te),window.dshBuildPanel?.setAlwaysOnTop(Te).catch(()=>{})},Y=()=>{let Te=!D;V(Te),window.dshBuildPanel?.setCollapsed(Te).catch(()=>{})},oe=()=>{window.dshBuildPanel?.openAppCenter({view:"create",sessionId:e.sessionId}).catch(()=>{})},Oe=!!De||h.includes("question"),nt=h.includes("approval")||h.includes("other"),it=!o&&!Oe&&!nt&&l&&!C,Ht=nt?(0,Me.jsxs)("div",{className:"dsh-bp-attention-card",role:"alert",children:[(0,Me.jsx)("span",{children:"\u6784\u5EFA\u52A9\u624B\u9700\u8981\u64CD\u4F5C\u6743\u9650\u786E\u8BA4"}),(0,Me.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",onClick:oe,children:(0,Me.jsx)("span",{children:"\u524D\u5F80 APP \u4E2D\u5FC3\u5904\u7406"})})]}):void 0,Si=De?(0,Me.jsx)(H0,{t:Qo,ask:De,appId:e.appId,speechAvailable:k,loadVisualOverride:ue,transcribeAudioOverride:ke,onSubmitted:()=>{n(!0),s(!0)}}):void 0,Or=nt?"\u5F85\u5BA1\u6279":Oe?"\u5F85\u786E\u8BA4":C?"\u5931\u8D25":o?"\u6784\u5EFA\u4E2D":it?"\u5DF2\u5B8C\u6210":"\u5C31\u7EEA";return(0,Me.jsxs)("div",{className:"dsh-app-center-page dsh-bp-root",children:[(0,Me.jsx)("style",{children:QL+`
`+z0}),(0,Me.jsxs)("header",{className:"dsh-bp-header","data-dsh-drag":"",children:[(0,Me.jsxs)("div",{className:"dsh-bp-title-group",children:[o&&!Oe&&!nt?(0,Me.jsx)(Ko,{size:12}):(0,Me.jsx)("span",{className:"dsh-app-center-dot","data-state":Oe||nt?"warn":C?"error":it?"done":"idle"}),(0,Me.jsx)("span",{className:"dsh-bp-title",title:t,children:t}),(0,Me.jsx)("span",{className:"dsh-app-center-pill",children:Or})]}),(0,Me.jsxs)("div",{className:"dsh-bp-actions","data-dsh-no-drag":"",children:[(0,Me.jsx)("button",{type:"button",className:"dsh-bp-icon-btn","data-active":z?"true":void 0,title:z?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876","aria-label":z?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876",onClick:H,children:(0,Me.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:z?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Me.jsx)("path",{d:"M5.5 2.25h5l-.65 3.6 1.9 1.9v1.25h-7.5V7.75l1.9-1.9-.65-3.6z"}),(0,Me.jsx)("path",{d:"M8 9v4.75",fill:"none"})]})}),(0,Me.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:D?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761","aria-label":D?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761",onClick:Y,children:(0,Me.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:D?(0,Me.jsx)("path",{d:"M4 6l4 4 4-4"}):(0,Me.jsx)("path",{d:"M4 10l4-4 4 4"})})}),(0,Me.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00","aria-label":"\u5728 APP \u4E2D\u5FC3\u6253\u5F00",onClick:oe,children:(0,Me.jsx)(L0,{size:13})})]})]}),D?(0,Me.jsxs)("div",{className:"dsh-bp-mini",children:[(0,Me.jsx)("span",{className:"dsh-bp-mini-text",children:f?.split(`
`)[0]||c?.detail||"\u6B63\u5728\u4FEE\u6539\u5E94\u7528\u2026"}),(0,Me.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:Y,children:"\u5C55\u5F00"})]}):(0,Me.jsx)("div",{className:"dsh-bp-body",children:(0,Me.jsx)(P0,{t:Qo,sessionId:e.sessionId,appId:e.appId,appName:t,initialPrompt:i,isRunning:o,isCompleted:it,elapsedSec:q,lastError:C,notice:ee,messages:b,lastAssistantText:f,fallbackNarrative:Qo(it?"studioNarrativeDone":o?"studioNarrativeWorking":"studioNarrativeIdle"),liveActivity:c,fallbackTimeline:p,approvalNode:Ht,askNode:Si,compactMode:!0,steerText:K,sendingSteer:de,stopping:Z,speechAvailable:k,transcribeAudioOverride:ke,onSteerChange:W,onSendSteer:(Te,Ue)=>void T(Te,Ue),onStop:()=>void S(),selectedModel:E,onModelChange:G,loadCatalogOverride:M,selectModelOverride:X})})]})}var O0=document.getElementById("root"),U0=window.__DSH_BUILD_PANEL_CONFIG__;O0&&U0&&(0,q0.createRoot)(O0).render((0,Me.jsx)(ZL,{cfg:U0}));})();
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

(()=>{var Eb=Object.create;var tp=Object.defineProperty;var Mb=Object.getOwnPropertyDescriptor;var Rb=Object.getOwnPropertyNames;var Db=Object.getPrototypeOf,zb=Object.prototype.hasOwnProperty;var vn=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Ob=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Rb(t))!zb.call(e,i)&&i!==n&&tp(e,i,{get:()=>t[i],enumerable:!(a=Mb(t,i))||a.enumerable});return e};var pe=(e,t,n)=>(n=e!=null?Eb(Db(e)):{},Ob(t||!e||!e.__esModule?tp(n,"default",{value:e,enumerable:!0}):n,e));var hp=vn(ne=>{"use strict";var Ms=Symbol.for("react.transitional.element"),_b=Symbol.for("react.portal"),Bb=Symbol.for("react.fragment"),Lb=Symbol.for("react.strict_mode"),Hb=Symbol.for("react.profiler"),Ub=Symbol.for("react.consumer"),Vb=Symbol.for("react.context"),Pb=Symbol.for("react.forward_ref"),Ib=Symbol.for("react.suspense"),jb=Symbol.for("react.memo"),lp=Symbol.for("react.lazy"),qb=Symbol.for("react.activity"),Gb=Symbol.for("react.view_transition"),np=Symbol.iterator;function Yb(e){return e===null||typeof e!="object"?null:(e=np&&e[np]||e["@@iterator"],typeof e=="function"?e:null)}var op={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},sp=Object.assign,up={};function li(e,t,n){this.props=e,this.context=t,this.refs=up,this.updater=n||op}li.prototype.isReactComponent={};li.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};li.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function cp(){}cp.prototype=li.prototype;function Rs(e,t,n){this.props=e,this.context=t,this.refs=up,this.updater=n||op}var Ds=Rs.prototype=new cp;Ds.constructor=Rs;sp(Ds,li.prototype);Ds.isPureReactComponent=!0;var ap=Array.isArray;function Es(){}var je={H:null,A:null,T:null,S:null},dp=Object.prototype.hasOwnProperty;function zs(e,t,n){var a=n.ref;return{$$typeof:Ms,type:e,key:t,ref:a!==void 0?a:null,props:n}}function Qb(e,t){return zs(e.type,t,e.props)}function Os(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ms}function Xb(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var ip=/\/+/g;function Ns(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Xb(""+e.key):t.toString(36)}function Kb(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Es,Es):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function ri(e,t,n,a,i){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(r){case"bigint":case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case Ms:case _b:l=!0;break;case lp:return l=e._init,ri(l(e._payload),t,n,a,i)}}if(l)return i=i(e),l=a===""?"."+Ns(e,0):a,ap(i)?(n="",l!=null&&(n=l.replace(ip,"$&/")+"/"),ri(i,t,n,"",function(c){return c})):i!=null&&(Os(i)&&(i=Qb(i,n+(i.key==null||e&&e.key===i.key?"":(""+i.key).replace(ip,"$&/")+"/")+l)),t.push(i)),1;l=0;var o=a===""?".":a+":";if(ap(e))for(var s=0;s<e.length;s++)a=e[s],r=o+Ns(a,s),l+=ri(a,t,n,r,i);else if(s=Yb(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,r=o+Ns(a,s++),l+=ri(a,t,n,r,i);else if(r==="object"){if(typeof e.then=="function")return ri(Kb(e),t,n,a,i);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return l}function kl(e,t,n){if(e==null)return e;var a=[],i=0;return ri(e,a,"","",function(r){return t.call(n,r,i++)}),a}function Zb(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var rp=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function pp(e){var t=je.T,n={};n.types=t!==null?t.types:null,je.T=n;try{var a=e(),i=je.S;i!==null&&i(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Es,rp)}catch(r){rp(r)}finally{t!==null&&n.types!==null&&(t.types=n.types),je.T=t}}function fp(e){var t=je.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else pp(fp.bind(null,e))}var Fb={map:kl,forEach:function(e,t,n){kl(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return kl(e,function(){t++}),t},toArray:function(e){return kl(e,function(t){return t})||[]},only:function(e){if(!Os(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ne.Activity=qb;ne.Children=Fb;ne.Component=li;ne.Fragment=Bb;ne.Profiler=Hb;ne.PureComponent=Rs;ne.StrictMode=Lb;ne.Suspense=Ib;ne.ViewTransition=Gb;ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=je;ne.__COMPILER_RUNTIME={__proto__:null,c:function(e){return je.H.useMemoCache(e)}};ne.addTransitionType=fp;ne.cache=function(e){return function(){return e.apply(null,arguments)}};ne.cacheSignal=function(){return null};ne.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=sp({},e.props),i=e.key;if(t!=null)for(r in t.key!==void 0&&(i=""+t.key),t)!dp.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(a[r]=t[r]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var l=Array(r),o=0;o<r;o++)l[o]=arguments[o+2];a.children=l}return zs(e.type,i,a)};ne.createContext=function(e){return e={$$typeof:Vb,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Ub,_context:e},e};ne.createElement=function(e,t,n){var a,i={},r=null;if(t!=null)for(a in t.key!==void 0&&(r=""+t.key),t)dp.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(i[a]=t[a]);var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){for(var o=Array(l),s=0;s<l;s++)o[s]=arguments[s+2];i.children=o}if(e&&e.defaultProps)for(a in l=e.defaultProps,l)i[a]===void 0&&(i[a]=l[a]);return zs(e,r,i)};ne.createRef=function(){return{current:null}};ne.forwardRef=function(e){return{$$typeof:Pb,render:e}};ne.isValidElement=Os;ne.lazy=function(e){return{$$typeof:lp,_payload:{_status:-1,_result:e},_init:Zb}};ne.memo=function(e,t){return{$$typeof:jb,type:e,compare:t===void 0?null:t}};ne.startTransition=pp;ne.unstable_useCacheRefresh=function(){return je.H.useCacheRefresh()};ne.use=function(e){return je.H.use(e)};ne.useActionState=function(e,t,n){return je.H.useActionState(e,t,n)};ne.useCallback=function(e,t){return je.H.useCallback(e,t)};ne.useContext=function(e){return je.H.useContext(e)};ne.useDebugValue=function(){};ne.useDeferredValue=function(e,t){return je.H.useDeferredValue(e,t)};ne.useEffect=function(e,t){return je.H.useEffect(e,t)};ne.useEffectEvent=function(e){return je.H.useEffectEvent(e)};ne.useId=function(){return je.H.useId()};ne.useImperativeHandle=function(e,t,n){return je.H.useImperativeHandle(e,t,n)};ne.useInsertionEffect=function(e,t){return je.H.useInsertionEffect(e,t)};ne.useLayoutEffect=function(e,t){return je.H.useLayoutEffect(e,t)};ne.useMemo=function(e,t){return je.H.useMemo(e,t)};ne.useOptimistic=function(e,t){return je.H.useOptimistic(e,t)};ne.useReducer=function(e,t,n){return je.H.useReducer(e,t,n)};ne.useRef=function(e){return je.H.useRef(e)};ne.useState=function(e){return je.H.useState(e)};ne.useSyncExternalStore=function(e,t,n){return je.H.useSyncExternalStore(e,t,n)};ne.useTransition=function(){return je.H.useTransition()};ne.version="19.3.1"});var Dt=vn((sw,gp)=>{"use strict";gp.exports=hp()});var Cp=vn(Xe=>{"use strict";function Hs(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,i=e[a];if(0<Al(i,t))e[a]=t,e[n]=i,n=a;else break e}}function bn(e){return e.length===0?null:e[0]}function Tl(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,i=e.length,r=i>>>1;a<r;){var l=2*(a+1)-1,o=e[l],s=l+1,c=e[s];if(0>Al(o,n))s<i&&0>Al(c,o)?(e[a]=c,e[s]=n,a=s):(e[a]=o,e[l]=n,a=l);else if(s<i&&0>Al(c,n))e[a]=c,e[s]=n,a=s;else break e}}return t}function Al(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Xe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(mp=performance,Xe.unstable_now=function(){return mp.now()}):(_s=Date,vp=_s.now(),Xe.unstable_now=function(){return _s.now()-vp});var mp,_s,vp,Ln=[],ea=[],Jb=1,Wt=null,St=3,Us=!1,pr=!1,fr=!1,Vs=!1,xp=typeof setTimeout=="function"?setTimeout:null,wp=typeof clearTimeout=="function"?clearTimeout:null,bp=typeof setImmediate<"u"?setImmediate:null;function Cl(e){for(var t=bn(ea);t!==null;){if(t.callback===null)Tl(ea);else if(t.startTime<=e)Tl(ea),t.sortIndex=t.expirationTime,Hs(Ln,t);else break;t=bn(ea)}}function Ps(e){if(fr=!1,Cl(e),!pr)if(bn(Ln)!==null)pr=!0,si||(si=!0,oi());else{var t=bn(ea);t!==null&&Is(Ps,t.startTime-e)}}var si=!1,hr=-1,Sp=5,kp=-1;function Ap(){return Vs?!0:!(Xe.unstable_now()-kp<Sp)}function Bs(){if(Vs=!1,si){var e=Xe.unstable_now();kp=e;var t=!0;try{e:{pr=!1,fr&&(fr=!1,wp(hr),hr=-1),Us=!0;var n=St;try{t:{for(Cl(e),Wt=bn(Ln);Wt!==null&&!(Wt.expirationTime>e&&Ap());){var a=Wt.callback;if(typeof a=="function"){Wt.callback=null,St=Wt.priorityLevel;var i=a(Wt.expirationTime<=e);if(e=Xe.unstable_now(),typeof i=="function"){Wt.callback=i,Cl(e),t=!0;break t}Wt===bn(Ln)&&Tl(Ln),Cl(e)}else Tl(Ln);Wt=bn(Ln)}if(Wt!==null)t=!0;else{var r=bn(ea);r!==null&&Is(Ps,r.startTime-e),t=!1}}break e}finally{Wt=null,St=n,Us=!1}t=void 0}}finally{t?oi():si=!1}}}var oi;typeof bp=="function"?oi=function(){bp(Bs)}:typeof MessageChannel<"u"?(Ls=new MessageChannel,yp=Ls.port2,Ls.port1.onmessage=Bs,oi=function(){yp.postMessage(null)}):oi=function(){xp(Bs,0)};var Ls,yp;function Is(e,t){hr=xp(function(){e(Xe.unstable_now())},t)}Xe.unstable_IdlePriority=5;Xe.unstable_ImmediatePriority=1;Xe.unstable_LowPriority=4;Xe.unstable_NormalPriority=3;Xe.unstable_Profiling=null;Xe.unstable_UserBlockingPriority=2;Xe.unstable_cancelCallback=function(e){e.callback=null};Xe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Sp=0<e?Math.floor(1e3/e):5};Xe.unstable_getCurrentPriorityLevel=function(){return St};Xe.unstable_next=function(e){switch(St){case 1:case 2:case 3:var t=3;break;default:t=St}var n=St;St=t;try{return e()}finally{St=n}};Xe.unstable_requestPaint=function(){Vs=!0};Xe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=St;St=e;try{return t()}finally{St=n}};Xe.unstable_scheduleCallback=function(e,t,n){var a=Xe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=n+i,e={id:Jb++,callback:t,priorityLevel:e,startTime:n,expirationTime:i,sortIndex:-1},n>a?(e.sortIndex=n,Hs(ea,e),bn(Ln)===null&&e===bn(ea)&&(fr?(wp(hr),hr=-1):fr=!0,Is(Ps,n-a))):(e.sortIndex=i,Hs(Ln,e),pr||Us||(pr=!0,si||(si=!0,oi()))),e};Xe.unstable_shouldYield=Ap;Xe.unstable_wrapCallback=function(e){var t=St;return function(){var n=St;St=t;try{return e.apply(this,arguments)}finally{St=n}}}});var Np=vn((cw,Tp)=>{"use strict";Tp.exports=Cp()});var Rp=vn(kt=>{"use strict";var Wb=Dt();function Mp(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ta(){}var Ct={d:{f:ta,r:function(){throw Error(Mp(522))},D:ta,C:ta,L:ta,m:ta,X:ta,S:ta,M:ta},p:0,findDOMNode:null},$b=Symbol.for("react.portal"),e0=Symbol.for("react.recoverable"),Ep=Symbol.for("react.optimistic_key");function t0(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:$b,key:a==null?null:a===Ep?Ep:""+a,children:e,containerInfo:t,implementation:n}}var gr=Wb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Nl(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}kt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ct;kt.browser=function(e){return{$$typeof:e0,_reason:e}};kt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Mp(299));return t0(e,t,null,n)};kt.flushSync=function(e){var t=gr.T,n=Ct.p;try{if(gr.T=null,Ct.p=2,e)return e()}finally{gr.T=t,Ct.p=n,Ct.d.f()}};kt.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Ct.d.C(e,t))};kt.prefetchDNS=function(e){typeof e=="string"&&Ct.d.D(e)};kt.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=Nl(n,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Ct.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:i,fetchPriority:r}):n==="script"&&Ct.d.X(e,{crossOrigin:a,integrity:i,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};kt.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Nl(t.as,t.crossOrigin);Ct.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Ct.d.M(e)};kt.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=Nl(n,t.crossOrigin);Ct.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};kt.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Nl(t.as,t.crossOrigin);Ct.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Ct.d.m(e)};kt.requestFormReset=function(e){Ct.d.r(e)};kt.unstable_batchedUpdates=function(e,t){return e(t)};kt.useFormState=function(e,t,n){return gr.H.useFormState(e,t,n)};kt.useFormStatus=function(){return gr.H.useHostTransitionStatus()};kt.version="19.3.1"});var Op=vn((pw,zp)=>{"use strict";function Dp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Dp)}catch(e){console.error(e)}}Dp(),zp.exports=Rp()});var xv=vn(us=>{"use strict";var lt=Np(),yh=Dt(),n0=Op();function C(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function xh(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function nl(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function wh(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Sh(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function _p(e){if(nl(e)!==e)throw Error(C(188))}function a0(e){var t=e.alternate;if(!t){if(t=nl(e),t===null)throw Error(C(188));return t!==e?null:e}for(var n=e,a=t;;){var i=n.return;if(i===null)break;var r=i.alternate;if(r===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===n)return _p(i),e;if(r===a)return _p(i),t;r=r.sibling}throw Error(C(188))}if(n.return!==a.return)n=i,a=r;else{for(var l=!1,o=i.child;o;){if(o===n){l=!0,n=i,a=r;break}if(o===a){l=!0,a=i,n=r;break}o=o.sibling}if(!l){for(o=r.child;o;){if(o===n){l=!0,n=r,a=i;break}if(o===a){l=!0,a=r,n=i;break}o=o.sibling}if(!l)throw Error(C(189))}}if(n.alternate!==a)throw Error(C(190))}if(n.tag!==3)throw Error(C(188));return n.stateNode.current===n?e:t}function kh(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=kh(e),t!==null)return t;e=e.sibling}return null}function Ht(e,t,n,a,i,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,i,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Ht(e.child,t,n,a,i,r))return!0;e=e.sibling}return!1}function ei(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Bp(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Ah(e){var t=[null,null],n=ei(e);return n===null||Ch(t,e,n.child,{foundSelf:!1}),t}function Ch(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Ch(e,t,n.child,a))return!0;n=n.sibling}return!1}function rt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(C(559))}}var gi=null,yu=null;function i0(e,t,n){return e===n?!0:e===t?(gi=e,!0):!1}function r0(e,t,n){return e===n?(yu=e,!1):e===t?(yu!==null&&(gi=e),!0):!1}function Lp(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function xu(e,t,n){for(var a=0,i=e;i;i=n(i))a++;i=0;for(var r=t;r;r=n(r))i++;for(;0<a-i;)e=n(e),a--;for(;0<i-a;)t=n(t),i--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ue=Object.assign,l0=Symbol.for("react.element"),El=Symbol.for("react.transitional.element"),Sr=Symbol.for("react.portal"),mi=Symbol.for("react.fragment"),Th=Symbol.for("react.strict_mode"),wu=Symbol.for("react.profiler"),Nh=Symbol.for("react.consumer"),An=Symbol.for("react.context"),Rc=Symbol.for("react.forward_ref"),Su=Symbol.for("react.suspense"),ku=Symbol.for("react.suspense_list"),Dc=Symbol.for("react.memo"),ra=Symbol.for("react.lazy");Symbol.for("react.scope");var Au=Symbol.for("react.activity"),o0=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var s0=Symbol.for("react.memo_cache_sentinel"),Cu=Symbol.for("react.view_transition"),u0=Symbol.for("react.recoverable"),Hp=Symbol.iterator;function mr(e){return e===null||typeof e!="object"?null:(e=Hp&&e[Hp]||e["@@iterator"],typeof e=="function"?e:null)}var c0=Symbol.for("react.client.reference");function Tu(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===c0?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case mi:return"Fragment";case wu:return"Profiler";case Th:return"StrictMode";case Su:return"Suspense";case ku:return"SuspenseList";case Au:return"Activity";case Cu:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Sr:return"Portal";case An:return e.displayName||"Context";case Nh:return(e._context.displayName||"Context")+".Consumer";case Rc:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Dc:return t=e.displayName||null,t!==null?t:Tu(e.type)||"Memo";case ra:t=e._payload,e=e._init;try{return Tu(e(t))}catch{}}return null}var kr=Array.isArray,$=yh.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ne=n0.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ia={pending:!1,data:null,method:null,action:null},Nu=[],vi=-1;function Dn(e){return{current:e}}function vt(e){0>vi||(e.current=Nu[vi],Nu[vi]=null,vi--)}function Ye(e,t){vi++,Nu[vi]=e.current,e.current=t}var En=Dn(null),Pr=Dn(null),ha=Dn(null),go=Dn(null);function mo(e,t){switch(Ye(ha,t),Ye(Pr,e),Ye(En,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Wf(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Wf(t),e=Zm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}vt(En),Ye(En,e)}function Hi(){vt(En),vt(Pr),vt(ha)}function Eu(e){var t=e.memoizedState;t!==null&&(Xi._currentValue=t.memoizedState,Ye(go,e)),t=En.current;var n=Zm(t,e.type);t!==n&&(Ye(Pr,e),Ye(En,n))}function vo(e){Pr.current===e&&(vt(En),vt(Pr)),go.current===e&&(vt(go),Xi._currentValue=Ia)}var js,Up;function aa(e){if(js===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);js=t&&t[1]||"",Up=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+js+e+Up}var qs=!1;function Gs(e,t){if(!e||qs)return"";qs=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(b){var d=b}Reflect.construct(e,[],h)}else{try{h.call()}catch(b){d=b}h=!1;try{var f=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),h=!0,new e}finally{h&&(f!==void 0?Object.defineProperty(e.prototype,"props",f):delete e.prototype.props)}}}else{try{throw Error()}catch(b){d=b}(h=e())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(b){if(b&&d&&typeof b.stack=="string")return[b.stack,d.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=a.DetermineComponentFrameRoot(),l=r[0],o=r[1];if(l&&o){var s=l.split(`
`),c=o.split(`
`);for(i=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;i<c.length&&!c[i].includes("DetermineComponentFrameRoot");)i++;if(a===s.length||i===c.length)for(a=s.length-1,i=c.length-1;1<=a&&0<=i&&s[a]!==c[i];)i--;for(;1<=a&&0<=i;a--,i--)if(s[a]!==c[i]){if(a!==1||i!==1)do if(a--,i--,0>i||s[a]!==c[i]){var u=`
`+s[a].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=a&&0<=i);break}}}finally{qs=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?aa(n):""}function d0(e,t){switch(e.tag){case 26:case 27:case 5:return aa(e.type);case 16:return aa("Lazy");case 13:return e.child!==t&&t!==null?aa("Suspense Fallback"):aa("Suspense");case 19:return aa("SuspenseList");case 0:case 15:return Gs(e.type,!1);case 11:return Gs(e.type.render,!1);case 1:return Gs(e.type,!0);case 31:return aa("Activity");case 30:return aa("ViewTransition");default:return""}}function Vp(e){try{var t="",n=null;do t+=d0(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Mu=Object.prototype.hasOwnProperty,zc=lt.unstable_scheduleCallback,Ys=lt.unstable_cancelCallback,p0=lt.unstable_shouldYield,f0=lt.unstable_requestPaint,Qt=lt.unstable_now,h0=lt.unstable_getCurrentPriorityLevel,Eh=lt.unstable_ImmediatePriority,Mh=lt.unstable_UserBlockingPriority,bo=lt.unstable_NormalPriority,g0=lt.unstable_LowPriority,Rh=lt.unstable_IdlePriority,m0=lt.log,v0=lt.unstable_setDisableYieldValue,al=null,Xt=null;function sa(e){if(typeof m0=="function"&&v0(e),Xt&&typeof Xt.setStrictMode=="function")try{Xt.setStrictMode(al,e)}catch{}}var Kt=Math.clz32?Math.clz32:x0,b0=Math.log,y0=Math.LN2;function x0(e){return e>>>=0,e===0?32:31-(b0(e)/y0|0)|0}var Ml=256,Rl=262144,Dl=4194304;function La(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Go(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var i=0,r=e.suspendedLanes,l=e.pingedLanes;e=e.warmLanes;var o=a&134217727;return o!==0?(a=o&~r,a!==0?i=La(a):(l&=o,l!==0?i=La(l):n||(n=o&~e,n!==0&&(i=La(n))))):(o=a&~r,o!==0?i=La(o):l!==0?i=La(l):n||(n=a&~e,n!==0&&(i=La(n)))),i===0?0:t!==0&&t!==i&&(t&r)===0&&(r=i&-i,n=t&-t,r>=n||r===32&&(n&4194048)!==0)?t:i}function il(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Dh(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Kt(n),i=1<<a;t|=e[a],n&=~i}return t}function w0(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zh(){var e=Dl;return Dl<<=1,(Dl&62914560)===0&&(Dl=4194304),e}function Qs(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function rl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function S0(e,t,n,a,i,r){var l=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,s=e.expirationTimes,c=e.hiddenUpdates;for(n=l&~n;0<n;){var u=31-Kt(n),h=1<<u;o[u]=0,s[u]=-1;var d=c[u];if(d!==null)for(c[u]=null,u=0;u<d.length;u++){var f=d[u];f!==null&&(f.lane&=-536870913)}n&=~h}a!==0&&Oh(e,a,0),r!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=r&~(l&~t))}function Oh(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Kt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function _h(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Kt(n),i=1<<a;i&t|e[a]&t&&(e[a]|=t),n&=~i}}function Bh(e,t){var n=t&-t;return n=(n&42)!==0?1:Oc(n),(n&(e.suspendedLanes|t))!==0?0:n}function Oc(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function _c(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Lh(){var e=Ne.p;return e!==0?e:(e=window.event,e===void 0?32:vv(e.type))}function Pp(e,t){var n=Ne.p;try{return Ne.p=e,t()}finally{Ne.p=n}}var Zn=Math.random().toString(36).slice(2),gt="__reactFiber$"+Zn,Ut="__reactProps$"+Zn,Fi="__reactContainer$"+Zn,Ip="__reactEvents$"+Zn,k0="__reactListeners$"+Zn,A0="__reactHandles$"+Zn,jp="__reactResources$"+Zn,ll="__reactMarker$"+Zn,yo="__reactLoad$"+Zn;function Yo(e){delete e[gt],delete e[Ut],delete e[k0],delete e[A0]}function Va(e){var t;if(t=e[gt])return t;for(var n=e.parentNode;n;){if(t=n[Fi]||n[gt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=lh(e);e!==null;){if(n=e[gt])return n;e=lh(e)}return t}e=n,n=e.parentNode}return null}function Ji(e){if(e=e[gt]||e[Fi]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ar(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(C(33))}function Ni(e){var t=e[jp];return t||(t=e[jp]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function pt(e){e[ll]=!0}function Hh(e){e[yo]=void 0}var Uh=new Set,Vh={};function ti(e,t){Ui(e,t),Ui(e+"Capture",t)}function Ui(e,t){for(Vh[e]=t,e=0;e<t.length;e++)Uh.add(t[e])}var C0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),qp={},Gp={};function T0(e){return Mu.call(Gp,e)?!0:Mu.call(qp,e)?!1:C0.test(e)?Gp[e]=!0:(qp[e]=!0,!1)}var ke=!1;function Yp(){var e=ke;return ke=!1,e}function Zl(e,t,n){if(T0(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function zl(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Hn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function jt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ph(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function N0(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,r=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(l){n=""+l,r.call(this,l)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(l){n=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ru(e){if(!e._valueTracker){var t=Ph(e)?"checked":"value";e._valueTracker=N0(e,t,""+e[t])}}function Ih(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Ph(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var E0=/[\n"\\]/g;function an(e){return e.replace(E0,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Du(e,t,n,a,i,r,l,o){e.name="",l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.type=l:e.removeAttribute("type"),t!=null?l==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+jt(t)):e.value!==""+jt(t)&&(e.value=""+jt(t)):l!=="submit"&&l!=="reset"||e.removeAttribute("value"),t!=null?l==="number"&&e.value==t?Xs(e,jt(e.value)):Xs(e,jt(t)):n!=null?Xs(e,jt(n)):a!=null&&e.removeAttribute("value"),i==null&&r!=null&&(e.defaultChecked=!!r),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+jt(o):e.removeAttribute("name")}function jh(e,t,n,a,i,r,l,o){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){Ru(e);return}n=n!=null?""+jt(n):"",t=t!=null?""+jt(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=o?e.checked:!!a,e.defaultChecked=!!a,l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.name=l),Ru(e)}function Xs(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Ei(e,t,n,a){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&a&&(e[n].defaultSelected=!0)}else{for(n=""+jt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function qh(e,t,n){if(t!=null&&(t=""+jt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+jt(n):""}function Gh(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(C(92));if(kr(a)){if(1<a.length)throw Error(C(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=jt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),Ru(e)}function Vi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var M0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Qp(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||M0.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Yh(e,t,n){if(t!=null&&typeof t!="object")throw Error(C(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",ke=!0);for(var i in t)a=t[i],t.hasOwnProperty(i)&&n[i]!==a&&(Qp(e,i,a),ke=!0)}else for(var r in t)t.hasOwnProperty(r)&&Qp(e,r,t[r])}function Bc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var R0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),D0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Fl(e){return D0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Cn(){}var zu=null;function Lc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var bi=null,Mi=null;function Xp(e){var t=Ji(e);if(t&&(e=t.stateNode)){var n=e[Ut]||null;e:switch(e=t.stateNode,t.type){case"input":if(Du(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+an(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var i=a[Ut]||null;if(!i)throw Error(C(90));Du(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&Ih(a)}break e;case"textarea":qh(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Ei(e,!!n.multiple,t,!1)}}}var Ks=!1;function Qh(e,t,n){if(Ks)return e(t,n);Ks=!0;try{var a=e(t);return a}finally{if(Ks=!1,(bi!==null||Mi!==null)&&(rs(),bi&&(t=bi,e=Mi,Mi=bi=null,Xp(t),e)))for(t=0;t<e.length;t++)Xp(e[t])}}function Ir(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Ut]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(C(231,t,typeof n));return n}var qn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ou=!1;if(qn)try{ui={},Object.defineProperty(ui,"passive",{get:function(){Ou=!0}}),window.addEventListener("test",ui,ui),window.removeEventListener("test",ui,ui)}catch{Ou=!1}var ui,ua=null,Hc=null,Jl=null;function Xh(){if(Jl)return Jl;var e,t=Hc,n=t.length,a,i="value"in ua?ua.value:ua.textContent,r=i.length;for(e=0;e<n&&t[e]===i[e];e++);var l=n-e;for(a=1;a<=l&&t[n-a]===i[r-a];a++);return Jl=i.slice(e,1<a?1-a:void 0)}function Wl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ol(){return!0}function Kp(){return!1}function Mt(e){function t(n,a,i,r,l){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=r,this.target=l,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(r):r[o]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Ol:Kp,this.isPropagationStopped=Kp,this}return Ue(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ol)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ol)},persist:function(){},isPersistent:Ol}),t}var Ma={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Qo=Mt(Ma),ol=Ue({},Ma,{view:0,detail:0}),z0=Mt(ol),Zs,Fs,vr,Xo=Ue({},ol,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Uc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==vr&&(vr&&e.type==="mousemove"?(Zs=e.screenX-vr.screenX,Fs=e.screenY-vr.screenY):Fs=Zs=0,vr=e),Zs)},movementY:function(e){return"movementY"in e?e.movementY:Fs}}),Zp=Mt(Xo),O0=Ue({},Xo,{dataTransfer:0}),_0=Mt(O0),B0=Ue({},ol,{relatedTarget:0}),Js=Mt(B0),L0=Ue({},Ma,{animationName:0,elapsedTime:0,pseudoElement:0}),H0=Mt(L0),U0=Ue({},Ma,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),V0=Mt(U0),P0=Ue({},Ma,{data:0}),Fp=Mt(P0),I0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},j0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},q0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function G0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=q0[e])?!!t[e]:!1}function Uc(){return G0}var Y0=Ue({},ol,{key:function(e){if(e.key){var t=I0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Wl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?j0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Uc,charCode:function(e){return e.type==="keypress"?Wl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Wl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Q0=Mt(Y0),X0=Ue({},Xo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Jp=Mt(X0),K0=Ue({},Ma,{submitter:0}),Z0=Mt(K0),F0=Ue({},ol,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Uc}),J0=Mt(F0),W0=Ue({},Ma,{propertyName:0,elapsedTime:0,pseudoElement:0}),$0=Mt(W0),e1=Ue({},Xo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),t1=Mt(e1),n1=Ue({},Ma,{newState:0,oldState:0,source:0}),a1=Mt(n1),i1=[9,13,27,32],Vc=qn&&"CompositionEvent"in window,Nr=null;qn&&"documentMode"in document&&(Nr=document.documentMode);var r1=qn&&"TextEvent"in window&&!Nr,Kh=qn&&(!Vc||Nr&&8<Nr&&11>=Nr),Wp=" ",$p=!1;function Zh(e,t){switch(e){case"keyup":return i1.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Fh(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var yi=!1;function l1(e,t){switch(e){case"compositionend":return Fh(t);case"keypress":return t.which!==32?null:($p=!0,Wp);case"textInput":return e=t.data,e===Wp&&$p?null:e;default:return null}}function o1(e,t){if(yi)return e==="compositionend"||!Vc&&Zh(e,t)?(e=Xh(),Jl=Hc=ua=null,yi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Kh&&t.locale!=="ko"?null:t.data;default:return null}}var s1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ef(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!s1[e.type]:t==="textarea"}function Jh(e,t,n,a){bi?Mi?Mi.push(a):Mi=[a]:bi=a,t=Io(t,"onChange"),0<t.length&&(n=new Qo("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Er=null,jr=null;function u1(e){Qm(e,0)}function Ko(e){var t=Ar(e);if(Ih(t))return e}function tf(e,t){if(e==="change")return t}var Wh=!1;qn&&(qn?(Bl="oninput"in document,Bl||(Ws=document.createElement("div"),Ws.setAttribute("oninput","return;"),Bl=typeof Ws.oninput=="function"),_l=Bl):_l=!1,Wh=_l&&(!document.documentMode||9<document.documentMode));var _l,Bl,Ws;function nf(){Er&&(Er.detachEvent("onpropertychange",$h),jr=Er=null)}function $h(e){if(e.propertyName==="value"&&Ko(jr)){var t=[];Jh(t,jr,e,Lc(e)),Qh(u1,t)}}function c1(e,t,n){e==="focusin"?(nf(),Er=t,jr=n,Er.attachEvent("onpropertychange",$h)):e==="focusout"&&nf()}function d1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ko(jr)}function p1(e,t){if(e==="click")return Ko(t)}function f1(e,t){if(e==="input"||e==="change")return Ko(t)}function h1(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ft=typeof Object.is=="function"?Object.is:h1;function qr(e,t){if(Ft(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!Mu.call(t,i)||!Ft(e[i],t[i]))return!1}return!0}function _u(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function af(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function rf(e,t){var n=af(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=af(n)}}function eg(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?eg(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function tg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=_u(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=_u(e.document)}return t}function Pc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var g1=qn&&"documentMode"in document&&11>=document.documentMode,xi=null,Bu=null,Mr=null,Lu=!1;function lf(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Lu||xi==null||xi!==_u(a)||(a=xi,"selectionStart"in a&&Pc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Mr&&qr(Mr,a)||(Mr=a,a=Io(Bu,"onSelect"),0<a.length&&(t=new Qo("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=xi)))}function _a(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var wi={animationend:_a("Animation","AnimationEnd"),animationiteration:_a("Animation","AnimationIteration"),animationstart:_a("Animation","AnimationStart"),transitionrun:_a("Transition","TransitionRun"),transitionstart:_a("Transition","TransitionStart"),transitioncancel:_a("Transition","TransitionCancel"),transitionend:_a("Transition","TransitionEnd")},$s={},ng={};qn&&(ng=document.createElement("div").style,"AnimationEvent"in window||(delete wi.animationend.animation,delete wi.animationiteration.animation,delete wi.animationstart.animation),"TransitionEvent"in window||delete wi.transitionend.transition);function ni(e){if($s[e])return $s[e];if(!wi[e])return e;var t=wi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ng)return $s[e]=t[n];return e}var ag=ni("animationend"),ig=ni("animationiteration"),rg=ni("animationstart"),m1=ni("transitionrun"),v1=ni("transitionstart"),b1=ni("transitioncancel"),lg=ni("transitionend"),og=new Map,Hu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Hu.push("scrollEnd");function hn(e,t){og.set(e,t),ti(t,[e])}var y1=0;function Gn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=fn.identifierPrefix;var n=y1++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function of(e){if(e==null||typeof e=="string")return e;var t=null,n=Li;if(n!==null)for(var a=0;a<n.length;a++){var i=e[n[a]];if(i!=null){if(i==="none")return"none";t=t==null?i:t+(" "+i)}}return t??e.default}function Fn(e,t){return e=of(e),t=of(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var xo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},en=[],Si=0,Ic=0;function Zo(){for(var e=Si,t=Ic=Si=0;t<e;){var n=en[t];en[t++]=null;var a=en[t];en[t++]=null;var i=en[t];en[t++]=null;var r=en[t];if(en[t++]=null,a!==null&&i!==null){var l=a.pending;l===null?i.next=i:(i.next=l.next,l.next=i),a.pending=i}r!==0&&sg(n,i,r)}}function Fo(e,t,n,a){en[Si++]=e,en[Si++]=t,en[Si++]=n,en[Si++]=a,Ic|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function jc(e,t,n,a){return Fo(e,t,n,a),wo(e)}function ai(e,t){return Fo(e,null,null,t),wo(e)}function sg(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var i=!1,r=e.return;r!==null;)r.childLanes|=n,a=r.alternate,a!==null&&(a.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(i=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,i&&t!==null&&(i=31-Kt(n),e=r.hiddenUpdates,a=e[i],a===null?e[i]=[t]:a.push(t),t.lane=n|536870912),r):null}function wo(e){if(50<Vr)throw Vr=0,so=null,Error(C(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ki={};function x1(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bt(e,t,n,a){return new x1(e,t,n,a)}function qc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function In(e,t){var n=e.alternate;return n===null?(n=Bt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ug(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function $l(e,t,n,a,i,r){var l=0;if(a=e,typeof a=="function")qc(a)&&(l=1);else if(typeof a=="string")l=Qy(e,n,En.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Au:return e=Bt(31,n,t,i),e.elementType=Au,e.lanes=r,e;case mi:return ja(n.children,i,r,t);case Th:l=8,i|=24;break;case wu:return e=Bt(12,n,t,i|2),e.elementType=wu,e.lanes=r,e;case Su:return e=Bt(13,n,t,i),e.elementType=Su,e.lanes=r,e;case ku:return e=Bt(19,n,t,i),e.elementType=ku,e.lanes=r,e;case o0:case Cu:return e=i|32,e=Bt(30,n,t,e),e.elementType=Cu,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case An:l=10;break e;case Nh:l=9;break e;case Rc:l=11;break e;case Dc:l=14;break e;case ra:l=16,a=null;break e}l=29,n=Error(C(130,e===null?"null":typeof e,"")),a=null}return t=Bt(l,n,t,i),t.elementType=e,t.type=a,t.lanes=r,t}function ja(e,t,n,a){return e=Bt(7,e,a,t),e.lanes=n,e}function eu(e,t,n){return e=Bt(6,e,null,t),e.lanes=n,e}function cg(e){var t=Bt(18,null,null,0);return t.stateNode=e,t}function tu(e,t,n){return t=Bt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var sf=new WeakMap;function rn(e,t){if(typeof e=="object"&&e!==null){var n=sf.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Vp(t)},sf.set(e,t),t)}return{value:e,source:t,stack:Vp(t)}}var Ai=[],Ci=0,So=null,Gr=0,tn=[],nn=0,Aa=null,Tn=1,Nn="";function Vn(e,t){Ai[Ci++]=Gr,Ai[Ci++]=So,So=e,Gr=t}function dg(e,t,n){tn[nn++]=Tn,tn[nn++]=Nn,tn[nn++]=Aa,Aa=e;var a=Tn;e=Nn;var i=32-Kt(a)-1;a&=~(1<<i),n+=1;var r=32-Kt(t)+i;if(30<r){var l=i-i%5;r=(a&(1<<l)-1).toString(32),a>>=l,i-=l,Tn=1<<32-Kt(t)+i|n<<i|a,Nn=r+e}else Tn=1<<r|n<<i|a,Nn=e}function Jo(e){e.return!==null&&(Vn(e,1),dg(e,1,0))}function Gc(e){for(;e===So;)So=Ai[--Ci],Ai[Ci]=null,Gr=Ai[--Ci],Ai[Ci]=null;for(;e===Aa;)Aa=tn[--nn],tn[nn]=null,Nn=tn[--nn],tn[nn]=null,Tn=tn[--nn],tn[nn]=null}function pg(e,t){tn[nn++]=Tn,tn[nn++]=Nn,tn[nn++]=Aa,Tn=t.id,Nn=t.overflow,Aa=e}var ft=null,Ge=null,ce=!1,ga=null,ln=!1,Uu=Error(C(519));function Ca(e){var t=Error(C(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Yr(rn(t,e)),Uu}function uf(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[gt]=e,t[Ut]=a,n){case"dialog":fe("cancel",t),fe("close",t);break;case"iframe":case"object":case"embed":fe("load",t);break;case"video":case"audio":for(n=0;n<Zr.length;n++)fe(Zr[n],t);break;case"source":fe("error",t);break;case"img":case"image":case"link":fe("error",t),fe("load",t);break;case"details":fe("toggle",t);break;case"input":fe("invalid",t),jh(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":fe("invalid",t);break;case"textarea":fe("invalid",t),Gh(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||Km(t.textContent,n)?(a.popover!=null&&(fe("beforetoggle",t),fe("toggle",t)),a.onScroll!=null&&fe("scroll",t),a.onScrollEnd!=null&&fe("scrollend",t),a.onClick!=null&&(t.onclick=Cn),t=!0):t=!1,t||Ca(e,!0)}function ko(e){for(ft=e.return;ft;)switch(ft.tag){case 5:case 31:case 13:ln=!1;return;case 27:case 3:ln=!0;return;default:ft=ft.return}}function ci(e){if(e!==ft)return!1;if(!ce)return ko(e),ce=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Sc(e.type,e.memoizedProps)),n=!n),n&&Ge&&Ca(e),ko(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(317));Ge=rh(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(317));Ge=rh(e)}else t===27?(t=Ge,Ra(e.type)?(e=Tc,Tc=null,Ge=e):Ge=t):Ge=ft?on(e.stateNode.nextSibling):null;return!0}function Qa(){Ge=ft=null,ce=!1}function nu(){var e=ga;return e!==null&&(Ot===null?Ot=e:Ot.push.apply(Ot,e),ga=null),e}function Yr(e){ga===null?ga=[e]:ga.push(e)}var Vu=Dn(null),ii=null,Pn=null;function ca(e,t,n){Ye(Vu,t._currentValue),t._currentValue=n}function jn(e){e._currentValue=Vu.current,vt(Vu)}function eo(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function Pu(e,t,n,a){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var r=i.dependencies;if(r!==null){var l=i.child;r=r.firstContext;e:for(;r!==null;){var o=r;r=i;for(var s=0;s<t.length;s++)if(o.context===t[s]){r.lanes|=n,o=r.alternate,o!==null&&(o.lanes|=n),eo(r.return,n,e),a||(l=null);break e}r=o.next}}else if(i.tag===18){if(l=i.return,l===null)throw Error(C(341));l.lanes|=n,r=l.alternate,r!==null&&(r.lanes|=n),eo(l,n,e),l=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),eo(i.return,n,e),l=i.child,l=l!==null?l.sibling:null):l=i.child;if(l!==null)l.return=i;else for(l=i;l!==null;){if(l===e){l=null;break}if(i=l.sibling,i!==null){i.return=l.return,l=i;break}l=l.return}i=l}}function Xa(e,t,n,a){e=null;for(var i=t,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var l=i.alternate;if(l===null)throw Error(C(387));if(l=l.memoizedProps,l!==null){var o=i.type;Ft(i.pendingProps.value,l.value)||(e!==null?e.push(o):e=[o])}}else if(i===go.current){if(l=i.alternate,l===null)throw Error(C(387));l.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(Xi):e=[Xi])}i=i.return}return e!==null&&Pu(t,e,n,a),t.flags|=262144,e!==null}function Ao(e){for(e=e.firstContext;e!==null;){if(!Ft(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ka(e){ii=e,Pn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function mt(e){return fg(ii,e)}function Ll(e,t){return ii===null&&Ka(e),fg(e,t)}function fg(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Pn===null){if(e===null)throw Error(C(308));Pn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Pn=Pn.next=t;return n}var w1=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},S1=lt.unstable_scheduleCallback,k1=lt.unstable_NormalPriority,nt={$$typeof:An,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Yc(){return{controller:new w1,data:new Map,refCount:0}}function sl(e){e.refCount--,e.refCount===0&&S1(k1,function(){e.controller.abort()})}function cf(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var Cr=null;function A1(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Rr=null,Iu=0,Za=0,Ri=null;function C1(e,t){if(Rr===null){var n=Rr=[];Iu=0,Za=yd(),Ri={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Iu++,t.then(df,df),t}function df(){if(--Iu===0&&(Cr=null,Rr!==null)){Ri!==null&&(Ri.status="fulfilled");var e=Rr;Rr=null,Za=0,Ri=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function T1(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var i=0;i<n.length;i++)(0,n[i])(t)},function(i){for(a.status="rejected",a.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var pf=$.S;$.S=function(e,t){if(Dm=Qt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&C1(e,t),Cr!==null)for(var n=Gi;n!==null;)cf(n,Cr),n=n.next;if(n=e.types,n!==null){for(var a=Gi;a!==null;)cf(a,n),a=a.next;if(Za!==0){a=Cr,a===null&&(a=Cr=[]);for(var i=0;i<n.length;i++){var r=n[i];a.indexOf(r)===-1&&a.push(r)}}}pf!==null&&pf(e,t)};var qa=Dn(null);function Qc(){var e=qa.current;return e!==null?e:He.pooledCache}function to(e,t){t===null?Ye(qa,qa.current):Ye(qa,t.pool)}function hg(){var e=Qc();return e===null?null:{parent:nt._currentValue,pool:e}}var Wi=Error(C(460)),Xc=Error(C(474)),Wo=Error(C(542)),Co={then:function(){}};function ff(e){return e=e.status,e==="fulfilled"||e==="rejected"}function gg(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Cn,Cn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,gf(e),e===void 0&&!("reason"in t)?Error(C(600)):e;default:if(typeof t.status=="string")t.then(Cn,Cn);else{if(e=He,e!==null&&100<e.shellSuspendCounter)throw Error(C(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=a}},function(a){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,gf(e),e}throw Ga=t,Wi}}function Ha(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Ga=n,Wi):n}}var Ga=null;function hf(){if(Ga===null)throw Error(C(459));var e=Ga;return Ga=null,e}function gf(e){if(e===Wi||e===Wo)throw Error(C(483))}var Di=null,Qr=0;function Hl(e){var t=Qr;return Qr+=1,Di===null&&(Di=[]),gg(Di,e,t)}function na(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ul(e,t){throw t.$$typeof===l0?Error(C(525)):(e=Object.prototype.toString.call(t),Error(C(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function mg(e){function t(m,p){if(e){var g=m.deletions;g===null?(m.deletions=[p],m.flags|=16):g.push(p)}}function n(m,p){if(!e)return null;for(;p!==null;)t(m,p),p=p.sibling;return null}function a(m){for(var p=new Map;m!==null;)m.key===null?p.set(m.index,m):p.set(m.key,m),m=m.sibling;return p}function i(m,p){return m=In(m,p),m.index=0,m.sibling=null,m}function r(m,p,g){return m.index=g,e?(g=m.alternate,g!==null?(g=g.index,g<p?(m.flags|=2,p):g):(m.flags|=134217730,p)):(m.flags|=1048576,p)}function l(m){return e&&m.alternate===null&&(m.flags|=134217730),m}function o(m,p,g,v){return p===null||p.tag!==6?(p=eu(g,m.mode,v),p.return=m,p):(p=i(p,g),p.return=m,p)}function s(m,p,g,v){var x=g.type;return x===mi?(m=u(m,p,g.props.children,v,g.key),na(m,g),m):p!==null&&(p.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===ra&&Ha(x)===p.type)?(p=i(p,g.props),na(p,g),p.return=m,p):(p=$l(g.type,g.key,g.props,null,m.mode,v),na(p,g),p.return=m,p)}function c(m,p,g,v){return p===null||p.tag!==4||p.stateNode.containerInfo!==g.containerInfo||p.stateNode.implementation!==g.implementation?(p=tu(g,m.mode,v),p.return=m,p):(p=i(p,g.children||[]),p.return=m,p)}function u(m,p,g,v,x){return p===null||p.tag!==7?(p=ja(g,m.mode,v,x),p.return=m,p):(p=i(p,g),p.return=m,p)}function h(m,p,g){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=eu(""+p,m.mode,g),p.return=m,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case El:return g=$l(p.type,p.key,p.props,null,m.mode,g),na(g,p),g.return=m,g;case Sr:return p=tu(p,m.mode,g),p.return=m,p;case ra:return p=Ha(p),h(m,p,g)}if(kr(p)||mr(p))return p=ja(p,m.mode,g,null),p.return=m,p;if(typeof p.then=="function")return h(m,Hl(p),g);if(p.$$typeof===An)return h(m,Ll(m,p),g);Ul(m,p)}return null}function d(m,p,g,v){var x=p!==null?p.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return x!==null?null:o(m,p,""+g,v);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case El:return g.key===x?s(m,p,g,v):null;case Sr:return g.key===x?c(m,p,g,v):null;case ra:return g=Ha(g),d(m,p,g,v)}if(kr(g)||mr(g))return x!==null?null:u(m,p,g,v,null);if(typeof g.then=="function")return d(m,p,Hl(g),v);if(g.$$typeof===An)return d(m,p,Ll(m,g),v);Ul(m,g)}return null}function f(m,p,g,v,x){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return m=m.get(g)||null,o(p,m,""+v,x);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case El:return m=m.get(v.key===null?g:v.key)||null,s(p,m,v,x);case Sr:return m=m.get(v.key===null?g:v.key)||null,c(p,m,v,x);case ra:return v=Ha(v),f(m,p,g,v,x)}if(kr(v)||mr(v))return m=m.get(g)||null,u(p,m,v,x,null);if(typeof v.then=="function")return f(m,p,g,Hl(v),x);if(v.$$typeof===An)return f(m,p,g,Ll(p,v),x);Ul(p,v)}return null}function b(m,p,g,v){for(var x=null,T=null,E=p,M=p=0,I=null;E!==null&&M<g.length;M++){E.index>M?(I=E,E=null):I=E.sibling;var U=d(m,E,g[M],v);if(U===null){E===null&&(E=I);break}e&&E&&U.alternate===null&&t(m,E),p=r(U,p,M),T===null?x=U:T.sibling=U,T=U,E=I}if(M===g.length)return n(m,E),ce&&Vn(m,M),x;if(E===null){for(;M<g.length;M++)E=h(m,g[M],v),E!==null&&(p=r(E,p,M),T===null?x=E:T.sibling=E,T=E);return ce&&Vn(m,M),x}for(E=a(E);M<g.length;M++)I=f(E,m,M,g[M],v),I!==null&&(e&&(U=I.alternate,U!==null&&E.delete(U.key===null?M:U.key)),p=r(I,p,M),T===null?x=I:T.sibling=I,T=I);return e&&E.forEach(function(re){return t(m,re)}),ce&&Vn(m,M),x}function y(m,p,g,v){if(g==null)throw Error(C(151));for(var x=null,T=null,E=p,M=p=0,I=null,U=g.next();E!==null&&!U.done;M++,U=g.next()){E.index>M?(I=E,E=null):I=E.sibling;var re=d(m,E,U.value,v);if(re===null){E===null&&(E=I);break}e&&E&&re.alternate===null&&t(m,E),p=r(re,p,M),T===null?x=re:T.sibling=re,T=re,E=I}if(U.done)return n(m,E),ce&&Vn(m,M),x;if(E===null){for(;!U.done;M++,U=g.next())U=h(m,U.value,v),U!==null&&(p=r(U,p,M),T===null?x=U:T.sibling=U,T=U);return ce&&Vn(m,M),x}for(E=a(E);!U.done;M++,U=g.next())U=f(E,m,M,U.value,v),U!==null&&(e&&(I=U.alternate,I!==null&&E.delete(I.key===null?M:I.key)),p=r(U,p,M),T===null?x=U:T.sibling=U,T=U);return e&&E.forEach(function(Q){return t(m,Q)}),ce&&Vn(m,M),x}function N(m,p,g,v){if(typeof g=="object"&&g!==null&&g.type===mi&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case El:e:{for(var x=g.key;p!==null;){if(p.key===x){if(x=g.type,x===mi){if(p.tag===7){n(m,p.sibling),v=i(p,g.props.children),na(v,g),v.return=m,m=v;break e}}else if(p.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===ra&&Ha(x)===p.type){n(m,p.sibling),v=i(p,g.props),na(v,g),v.return=m,m=v;break e}n(m,p);break}else t(m,p);p=p.sibling}g.type===mi?(v=ja(g.props.children,m.mode,v,g.key),na(v,g),v.return=m,m=v):(v=$l(g.type,g.key,g.props,null,m.mode,v),na(v,g),v.return=m,m=v)}return l(m);case Sr:e:{for(x=g.key;p!==null;){if(p.key===x)if(p.tag===4&&p.stateNode.containerInfo===g.containerInfo&&p.stateNode.implementation===g.implementation){n(m,p.sibling),v=i(p,g.children||[]),v.return=m,m=v;break e}else{n(m,p);break}else t(m,p);p=p.sibling}v=tu(g,m.mode,v),v.return=m,m=v}return l(m);case ra:return g=Ha(g),N(m,p,g,v)}if(kr(g))return b(m,p,g,v);if(mr(g)){if(x=mr(g),typeof x!="function")throw Error(C(150));return g=x.call(g),y(m,p,g,v)}if(typeof g.then=="function")return N(m,p,Hl(g),v);if(g.$$typeof===An)return N(m,p,Ll(m,g),v);Ul(m,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,p!==null&&p.tag===6?(n(m,p.sibling),v=i(p,g),v.return=m,m=v):(n(m,p),v=eu(g,m.mode,v),v.return=m,m=v),l(m)):n(m,p)}return function(m,p,g,v){try{Qr=0;var x=N(m,p,g,v);return Di=null,x}catch(E){if(E===Wi||E===Wo)throw E;var T=Bt(29,E,null,m.mode);return T.lanes=v,T.return=m,T}finally{}}}var Fa=mg(!0),vg=mg(!1),la=!1;function Kc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ju(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ma(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function va(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Te&2)!==0){var i=a.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),a.pending=t,t=wo(e),sg(e,null,n),t}return Fo(e,a,t,n),wo(e)}function Dr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,_h(e,n)}}function au(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var l={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?i=r=l:r=r.next=l,n=n.next}while(n!==null);r===null?i=r=t:r=r.next=t}else i=r=t;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var qu=!1;function zr(){if(qu){var e=Ri;if(e!==null)throw e}}function Or(e,t,n,a){qu=!1;var i=e.updateQueue;la=!1;var r=i.firstBaseUpdate,l=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var s=o,c=s.next;s.next=null,l===null?r=c:l.next=c,l=s;var u=e.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==l&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=s))}if(r!==null){var h=i.baseState;l=0,u=c=s=null,o=r;do{var d=o.lane&-536870913,f=d!==o.lane;if(f?(ge&d)===d:(a&d)===d){d!==0&&d===Za&&(qu=!0),u!==null&&(u=u.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var b=e,y=o;d=t;var N=n;switch(y.tag){case 1:if(b=y.payload,typeof b=="function"){h=b.call(N,h,d);break e}h=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=y.payload,d=typeof b=="function"?b.call(N,h,d):b,d==null)break e;h=Ue({},h,d);break e;case 2:la=!0}}d=o.callback,d!==null&&(e.flags|=64,f&&(e.flags|=8192),f=i.callbacks,f===null?i.callbacks=[d]:f.push(d))}else f={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=f,s=h):u=u.next=f,l|=d;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;f=o,o=f.next,f.next=null,i.lastBaseUpdate=f,i.shared.pending=null}}while(!0);u===null&&(s=h),i.baseState=s,i.firstBaseUpdate=c,i.lastBaseUpdate=u,r===null&&(i.shared.lanes=0),Ea|=l,e.lanes=l,e.memoizedState=h}}function bg(e,t){if(typeof e!="function")throw Error(C(191,e));e.call(t)}function yg(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)bg(n[e],t)}var Ta=Dn(null),To=Dn(0);function mf(e,t){e=Kn,Ye(To,e),Ye(Ta,t),Kn=e|t.baseLanes}function Gu(){Ye(To,Kn),Ye(Ta,Ta.current)}function Zc(){Kn=To.current,vt(Ta),vt(To)}var xt=Dn(null),At=null;function ba(e){var t=e.alternate;Ye(bt,bt.current&1),Ye(xt,e),At===null&&(t===null||Ta.current!==null||t.memoizedState!==null)&&(At=e)}function Yu(e){Ye(bt,bt.current),Ye(xt,e),At===null&&(At=e)}function xg(e){e.tag===22?(Ye(bt,bt.current),Ye(xt,e),At===null&&(At=e)):ya()}function ya(){Ye(bt,bt.current),Ye(xt,xt.current)}function qt(e){vt(xt),At===e&&(At=null),vt(bt)}var bt=Dn(0);function Xr(e,t){Ye(xt,xt.current),Ye(bt,t)}function Fc(e){vt(bt),vt(xt),At===e&&(At=null)}function No(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Cc(n)||kd(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Yn=0,le=null,Be=null,tt=null,Eo=!1,zi=!1,Ja=!1,Mo=0,Kr=0,Oi=null,N1=0;function Fe(){throw Error(C(321))}function Jc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ft(e[n],t[n]))return!1;return!0}function Wc(e,t,n,a,i,r){return Yn=r,le=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,$.H=e===null||e.memoizedState===null?Jg:Wg,Ja=!1,r=n(a,i),Ja=!1,zi&&(r=Sg(t,n,a,i)),wg(e),r}function wg(e){$.H=Ro;var t=Be!==null&&Be.next!==null;if(Yn=0,tt=Be=le=null,Eo=!1,Kr=0,Oi=null,t)throw Error(C(300));e===null||at||(e=e.dependencies,e!==null&&Ao(e)&&(at=!0))}function Sg(e,t,n,a){le=e;var i=0;do{if(zi&&(Oi=null),Kr=0,zi=!1,25<=i)throw Error(C(301));if(i+=1,tt=Be=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}$.H=B1,r=t(n,a)}while(zi);return r}function E1(){var e=$.H,t=e.useState()[0];return t=typeof t.then=="function"?ul(t):t,e=e.useState()[0],(Be!==null?Be.memoizedState:null)!==e&&(le.flags|=1024),t}function $c(){var e=Mo!==0;return Mo=0,e}function ed(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function td(e){if(Eo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Eo=!1}Yn=0,tt=Be=le=null,zi=!1,Kr=Mo=0,Oi=null}function Et(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return tt===null?le.memoizedState=tt=e:tt=tt.next=e,tt}function $e(){if(Be===null){var e=le.alternate;e=e!==null?e.memoizedState:null}else e=Be.next;var t=tt===null?le.memoizedState:tt.next;if(t!==null)tt=t,Be=e;else{if(e===null)throw le.alternate===null?Error(C(467)):Error(C(310));Be=e,e={memoizedState:Be.memoizedState,baseState:Be.baseState,baseQueue:Be.baseQueue,queue:Be.queue,next:null},tt===null?le.memoizedState=tt=e:tt=tt.next=e}return tt}function $o(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ul(e){var t=Kr;return Kr+=1,Oi===null&&(Oi=[]),e=gg(Oi,e,t),t=le,(tt===null?t.memoizedState:tt.next)===null&&(t=t.alternate,$.H=t===null||t.memoizedState===null?Jg:Wg),e}function es(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ul(e);if(e.$$typeof===u0)return;if(e.$$typeof===An)return mt(e)}throw Error(C(438,String(e)))}function nd(e){var t=null,n=le.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=le.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=$o(),le.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=s0;return t.index++,n}function Qn(e,t){return typeof t=="function"?t(e):t}function no(e){var t=$e();return ad(t,Be,e)}function ad(e,t,n){var a=e.queue;if(a===null)throw Error(C(311));a.lastRenderedReducer=n;var i=e.baseQueue,r=a.pending;if(r!==null){if(i!==null){var l=i.next;i.next=r.next,r.next=l}t.baseQueue=i=r,a.pending=null}if(r=e.baseState,i===null)e.memoizedState=r;else{t=i.next;var o=l=null,s=null,c=t,u=!1;do{var h=c.lane&-536870913;if(h!==c.lane?(ge&h)===h:(Yn&h)===h){var d=c.revertLane;if(d===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),h===Za&&(u=!0);else if((Yn&d)===d){c=c.next,d===Za&&(u=!0);continue}else h={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(o=s=h,l=r):s=s.next=h,le.lanes|=d,Ea|=d;h=c.action,Ja&&n(r,h),r=c.hasEagerState?c.eagerState:n(r,h)}else d={lane:h,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(o=s=d,l=r):s=s.next=d,le.lanes|=h,Ea|=h;c=c.next}while(c!==null&&c!==t);if(s===null?l=r:s.next=o,!Ft(r,e.memoizedState)&&(at=!0,u&&(n=Ri,n!==null)))throw n;e.memoizedState=r,e.baseState=l,e.baseQueue=s,a.lastRenderedState=r}return i===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function iu(e){var t=$e(),n=t.queue;if(n===null)throw Error(C(311));n.lastRenderedReducer=e;var a=n.dispatch,i=n.pending,r=t.memoizedState;if(i!==null){n.pending=null;var l=i=i.next;do r=e(r,l.action),l=l.next;while(l!==i);Ft(r,t.memoizedState)||(at=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),n.lastRenderedState=r}return[r,a]}function kg(e,t,n){var a=le,i=$e(),r=ce;if(r){if(n===void 0)throw Error(C(407));n=n()}else n=t();var l=!Ft((Be||i).memoizedState,n);if(l&&(i.memoizedState=n,at=!0),i=i.queue,id(Tg.bind(null,a,i,e),[e]),e=i.getSnapshot!==t||l||tt!==null&&(tt.memoizedState.tag&1)!==0,Pi(e?9:8,{destroy:void 0},Cg.bind(null,a,i,n,t),null),e){if(a.flags|=2048,He===null)throw Error(C(349));r||(Yn&127)!==0||Ag(a,t,n)}return n}function Ag(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=le.updateQueue,t===null?(t=$o(),le.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Cg(e,t,n,a){t.value=n,t.getSnapshot=a,Ng(t)&&Eg(e)}function Tg(e,t,n){return n(function(){Ng(t)&&Eg(e)})}function Ng(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ft(e,n)}catch{return!0}}function Eg(e){var t=ai(e,2);t!==null&&Lt(t,e,2)}function Qu(e){var t=Et();if(typeof e=="function"){var n=e;if(e=n(),Ja){sa(!0);try{n()}finally{sa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qn,lastRenderedState:e},t}function Mg(e,t,n,a){return e.baseState=n,ad(e,Be,typeof a=="function"?a:Qn)}function M1(e,t,n,a,i){if(ns(e))throw Error(C(485));if(e=t.action,e!==null){var r={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(l){r.listeners.push(l)}};$.T!==null?n(!0):r.isTransition=!1,a(r),n=t.pending,n===null?(r.next=t.pending=r,Rg(t,r)):(r.next=n.next,t.pending=n.next=r)}}function Rg(e,t){var n=t.action,a=t.payload,i=e.state;if(t.isTransition){var r=$.T,l={};l.types=r!==null?r.types:null,$.T=l;try{var o=n(i,a),s=$.S;s!==null&&s(l,o),vf(e,t,o)}catch(c){Xu(e,t,c)}finally{r!==null&&l.types!==null&&(r.types=l.types),$.T=r}}else try{r=n(i,a),vf(e,t,r)}catch(c){Xu(e,t,c)}}function vf(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){bf(e,t,a)},function(a){return Xu(e,t,a)}):bf(e,t,n)}function bf(e,t,n){t.status="fulfilled",t.value=n,Dg(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Rg(e,n)))}function Xu(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,Dg(t),t=t.next;while(t!==a)}e.action=null}function Dg(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function zg(e,t){return t}function yf(e,t){if(ce){var n=He.formState;if(n!==null){e:{var a=le;if(ce){if(Ge){t:{for(var i=Ge,r=ln;i.nodeType!==8;){if(!r){i=null;break t}if(i=on(i.nextSibling),i===null){i=null;break t}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){Ge=on(i.nextSibling),a=i.data==="F!";break e}}Ca(a)}a=!1}a&&(t=n[0])}}return n=Et(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:zg,lastRenderedState:t},n.queue=a,n=Kg.bind(null,le,a),a.dispatch=n,a=Qu(!1),r=sd.bind(null,le,!1,a.queue),a=Et(),i={state:t,dispatch:null,action:e,pending:null},a.queue=i,n=M1.bind(null,le,i,r,n),i.dispatch=n,a.memoizedState=e,[t,n,!1]}function xf(e){var t=$e();return Og(t,Be,e)}function Og(e,t,n){if(t=ad(e,t,zg)[0],e=no(Qn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=ul(t)}catch(l){throw l===Wi?Wo:l}else a=t;t=$e();var i=t.queue,r=i.dispatch;return n!==t.memoizedState&&(le.flags|=2048,Pi(9,{destroy:void 0},R1.bind(null,i,n),null)),[a,r,e]}function R1(e,t){e.action=t}function wf(e){var t=$e(),n=Be;if(n!==null)return Og(t,n,e);$e(),t=t.memoizedState,n=$e();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function Pi(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=le.updateQueue,t===null&&(t=$o(),le.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function _g(){return $e().memoizedState}function ao(e,t,n,a){var i=Et();le.flags|=e,i.memoizedState=Pi(1|t,{destroy:void 0},n,a===void 0?null:a)}function ts(e,t,n,a){var i=$e();a=a===void 0?null:a;var r=i.memoizedState.inst;Be!==null&&a!==null&&Jc(a,Be.memoizedState.deps)?i.memoizedState=Pi(t,r,n,a):(le.flags|=e,i.memoizedState=Pi(1|t,r,n,a))}function Sf(e,t){ao(8390656,8,e,t)}function id(e,t){ts(2048,8,e,t)}function D1(e){le.flags|=4;var t=le.updateQueue;if(t===null)t=$o(),le.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Bg(e){var t=$e().memoizedState;return D1({ref:t,nextImpl:e}),function(){if((Te&2)!==0)throw Error(C(440));return t.impl.apply(void 0,arguments)}}function Lg(e,t){return ts(4,2,e,t)}function Hg(e,t){return ts(4,4,e,t)}function Ug(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Vg(e,t,n){n=n!=null?n.concat([e]):null,ts(4,4,Ug.bind(null,t,e),n)}function rd(){}function Pg(e,t){var n=$e();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&Jc(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Ig(e,t){var n=$e();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&Jc(t,a[1]))return a[0];if(a=e(),Ja){sa(!0);try{e()}finally{sa(!1)}}return n.memoizedState=[a,t],a}function ld(e,t,n){return n===void 0||(Yn&1073741824)!==0&&(ge&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Om(),le.lanes|=e,Ea|=e,n)}function jg(e,t,n,a){return Ft(n,t)?n:Ta.current!==null?(e=ld(e,n,a),Ft(e,t)||(at=!0),e):(Yn&106)===0||(Yn&1073741824)!==0&&(ge&261930)===0?(at=!0,e.memoizedState=n):(e=Om(),le.lanes|=e,Ea|=e,t)}function qg(e,t,n,a,i){var r=Ne.p;Ne.p=r!==0&&8>r?r:8;var l=$.T,o={};o.types=l!==null?l.types:null,$.T=o,sd(e,!1,t,n);try{var s=i(),c=$.S;if(c!==null&&c(o,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var u=T1(s,a);_r(e,t,u,Zt(e))}else _r(e,t,a,Zt(e))}catch(h){_r(e,t,{then:function(){},status:"rejected",reason:h},Zt())}finally{Ne.p=r,l!==null&&o.types!==null&&(l.types=o.types),$.T=l}}function z1(){}function Ku(e,t,n,a){if(e.tag!==5)throw Error(C(476));var i=Gg(e).queue;qg(e,i,t,Ia,n===null?z1:function(){return Yg(e),n(a)})}function Gg(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ia,baseState:Ia,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qn,lastRenderedState:Ia},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Yg(e){var t=Gg(e);t.next===null&&(t=e.alternate.memoizedState),_r(e,t.next.queue,{},Zt())}function od(){return mt(Xi)}function Qg(){return $e().memoizedState}function Xg(){return $e().memoizedState}function O1(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Zt();e=ma(n);var a=va(t,e,n);a!==null&&(Lt(a,t,n),Dr(a,t,n)),t={cache:Yc()},e.payload=t;return}t=t.return}}function _1(e,t,n){var a=Zt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ns(e)?Zg(t,n):(n=jc(e,t,n,a),n!==null&&(Lt(n,e,a),Fg(n,t,a)))}function Kg(e,t,n){var a=Zt();_r(e,t,n,a)}function _r(e,t,n,a){var i={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(ns(e))Zg(t,i);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var l=t.lastRenderedState,o=r(l,n);if(i.hasEagerState=!0,i.eagerState=o,Ft(o,l))return Fo(e,t,i,0),He===null&&Zo(),!1}catch{}finally{}if(n=jc(e,t,i,a),n!==null)return Lt(n,e,a),Fg(n,t,a),!0}return!1}function sd(e,t,n,a){if(a={lane:2,revertLane:yd(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ns(e)){if(t)throw Error(C(479))}else t=jc(e,n,a,2),t!==null&&Lt(t,e,2)}function ns(e){var t=e.alternate;return e===le||t!==null&&t===le}function Zg(e,t){zi=Eo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Fg(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,_h(e,n)}}var Ro={readContext:mt,use:es,useCallback:Fe,useContext:Fe,useEffect:Fe,useImperativeHandle:Fe,useLayoutEffect:Fe,useInsertionEffect:Fe,useMemo:Fe,useReducer:Fe,useRef:Fe,useState:Fe,useDebugValue:Fe,useDeferredValue:Fe,useTransition:Fe,useSyncExternalStore:Fe,useId:Fe,useHostTransitionStatus:Fe,useFormState:Fe,useActionState:Fe,useOptimistic:Fe,useMemoCache:Fe,useCacheRefresh:Fe,useEffectEvent:Fe},Jg={readContext:mt,use:es,useCallback:function(e,t){return Et().memoizedState=[e,t===void 0?null:t],e},useContext:mt,useEffect:Sf,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,ao(4194308,4,Ug.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ao(4194308,4,e,t)},useInsertionEffect:function(e,t){ao(4,2,e,t)},useMemo:function(e,t){var n=Et();t=t===void 0?null:t;var a=e();if(Ja){sa(!0);try{e()}finally{sa(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=Et();if(n!==void 0){var i=n(t);if(Ja){sa(!0);try{n(t)}finally{sa(!1)}}}else i=t;return a.memoizedState=a.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},a.queue=e,e=e.dispatch=_1.bind(null,le,e),[a.memoizedState,e]},useRef:function(e){var t=Et();return e={current:e},t.memoizedState=e},useState:function(e){e=Qu(e);var t=e.queue,n=Kg.bind(null,le,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:rd,useDeferredValue:function(e,t){var n=Et();return ld(n,e,t)},useTransition:function(){var e=Qu(!1);return e=qg.bind(null,le,e.queue,!0,!1),Et().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=le,i=Et();if(ce){if(n===void 0)throw Error(C(407));n=n()}else{if(n=t(),He===null)throw Error(C(349));(ge&127)!==0||Ag(a,t,n)}i.memoizedState=n;var r={value:n,getSnapshot:t};return i.queue=r,Sf(Tg.bind(null,a,r,e),[e]),a.flags|=2048,Pi(9,{destroy:void 0},Cg.bind(null,a,r,n,t),null),n},useId:function(){var e=Et(),t=He.identifierPrefix;if(ce){var n=Nn,a=Tn;n=(a&~(1<<32-Kt(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Mo++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=N1++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:od,useFormState:yf,useActionState:yf,useOptimistic:function(e){var t=Et();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=sd.bind(null,le,!0,n),n.dispatch=t,[e,t]},useMemoCache:nd,useCacheRefresh:function(){return Et().memoizedState=O1.bind(null,le)},useEffectEvent:function(e){var t=Et(),n={impl:e};return t.memoizedState=n,function(){if((Te&2)!==0)throw Error(C(440));return n.impl.apply(void 0,arguments)}}},Wg={readContext:mt,use:es,useCallback:Pg,useContext:mt,useEffect:id,useImperativeHandle:Vg,useInsertionEffect:Lg,useLayoutEffect:Hg,useMemo:Ig,useReducer:no,useRef:_g,useState:function(){return no(Qn)},useDebugValue:rd,useDeferredValue:function(e,t){var n=$e();return jg(n,Be.memoizedState,e,t)},useTransition:function(){var e=no(Qn)[0],t=$e().memoizedState;return[typeof e=="boolean"?e:ul(e),t]},useSyncExternalStore:kg,useId:Qg,useHostTransitionStatus:od,useFormState:xf,useActionState:xf,useOptimistic:function(e,t){var n=$e();return Mg(n,Be,e,t)},useMemoCache:nd,useCacheRefresh:Xg,useEffectEvent:Bg},B1={readContext:mt,use:es,useCallback:Pg,useContext:mt,useEffect:id,useImperativeHandle:Vg,useInsertionEffect:Lg,useLayoutEffect:Hg,useMemo:Ig,useReducer:iu,useRef:_g,useState:function(){return iu(Qn)},useDebugValue:rd,useDeferredValue:function(e,t){var n=$e();return Be===null?ld(n,e,t):jg(n,Be.memoizedState,e,t)},useTransition:function(){var e=iu(Qn)[0],t=$e().memoizedState;return[typeof e=="boolean"?e:ul(e),t]},useSyncExternalStore:kg,useId:Qg,useHostTransitionStatus:od,useFormState:wf,useActionState:wf,useOptimistic:function(e,t){var n=$e();return Be!==null?Mg(n,Be,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:nd,useCacheRefresh:Xg,useEffectEvent:Bg};function ru(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:Ue({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Zu={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Zt(),i=ma(a);i.payload=t,n!=null&&(i.callback=n),t=va(e,i,a),t!==null&&(Lt(t,e,a),Dr(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Zt(),i=ma(a);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=va(e,i,a),t!==null&&(Lt(t,e,a),Dr(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Zt(),a=ma(n);a.tag=2,t!=null&&(a.callback=t),t=va(e,a,n),t!==null&&(Lt(t,e,n),Dr(t,e,n))}};function kf(e,t,n,a,i,r,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,r,l):t.prototype&&t.prototype.isPureReactComponent?!qr(n,a)||!qr(i,r):!0}function Af(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&Zu.enqueueReplaceState(t,t.state,null)}function Wa(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=Ue({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}function $g(e){xo(e)}function em(e){console.error(e)}function tm(e){xo(e)}function Do(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Cf(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Fu(e,t,n){return n=ma(n),n.tag=3,n.payload={element:null},n.callback=function(){Do(e,t)},n}function nm(e){return e=ma(e),e.tag=3,e}function am(e,t,n,a){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=a.value;e.payload=function(){return i(r)},e.callback=function(){Cf(t,n,a)}}var l=n.stateNode;l!==null&&typeof l.componentDidCatch=="function"&&(e.callback=function(){Cf(t,n,a),typeof i!="function"&&(xa===null?xa=new Set([this]):xa.add(this));var o=a.stack;this.componentDidCatch(a.value,{componentStack:o!==null?o:""})})}function L1(e,t,n,a,i){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&Xa(t,n,i,!0),n=xt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return At===null?Vo():n.alternate===null&&Je===0&&(Je=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===Co?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),pu(e,a,i)),!1;case 22:return n.flags|=65536,a===Co?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),pu(e,a,i)),!1}throw Error(C(435,n.tag))}return pu(e,a,i),Vo(),!1}if(ce)return t=xt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,a!==Uu&&(e=Error(C(422),{cause:a}),Yr(rn(e,n)))):(a!==Uu&&(t=Error(C(423),{cause:a}),Yr(rn(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,a=rn(a,n),i=Fu(e.stateNode,a,i),au(e,i),Je!==4&&(Je=2)),!1;var r=Error(C(520),{cause:a});if(r=rn(r,n),Ur===null?Ur=[r]:Ur.push(r),Je!==4&&(Je=2),t===null)return!0;a=rn(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Fu(n.stateNode,a,e),au(n,e),!1;case 1:if(t=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(xa===null||!xa.has(r))))return n.flags|=65536,i&=-i,n.lanes|=i,i=nm(i),am(i,e,n,a),au(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var ud=Error(C(461)),at=!1;function it(e,t,n,a){t.child=e===null?vg(t,null,n,a):Fa(t,e.child,n,a)}function Tf(e,t,n,a,i){n=n.render;var r=t.ref;if("ref"in a){var l={};for(var o in a)o!=="ref"&&(l[o]=a[o])}else l=a;return Ka(t),a=Wc(e,t,n,l,r,i),o=$c(),e!==null&&!at?(ed(e,t,i),Xn(e,t,i)):(ce&&o&&Jo(t),t.flags|=1,it(e,t,a,i),t.child)}function Nf(e,t,n,a,i){if(e===null){var r=n.type;return typeof r=="function"&&!qc(r)&&r.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=r,im(e,t,r,a,i)):(e=$l(n.type,null,a,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!dd(e,i)){var l=r.memoizedProps;if(n=n.compare,n=n!==null?n:qr,n(l,a)&&e.ref===t.ref)return Xn(e,t,i)}return t.flags|=1,e=In(r,a),e.ref=t.ref,e.return=t,t.child=e}function im(e,t,n,a,i){if(e!==null){var r=e.memoizedProps;if(qr(r,a)&&e.ref===t.ref)if(at=!1,t.pendingProps=a=r,dd(e,i))(e.flags&131072)!==0&&(at=!0);else return t.lanes=e.lanes,Xn(e,t,i)}return Ju(e,t,n,a,i)}function rm(e,t,n,a){var i=a.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|n:n,e!==null){for(a=t.child=e.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~r}else a=0,t.child=null;return Ef(e,t,r,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&to(t,r!==null?r.cachePool:null),r!==null?mf(t,r):Gu(),xg(t);else return a=t.lanes=536870912,Ef(e,t,r!==null?r.baseLanes|n:n,n,a)}else r!==null?(to(t,r.cachePool),mf(t,r),ya(),t.memoizedState=null):(e!==null&&to(t,null),Gu(),ya());return it(e,t,i,n),t.child}function Br(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Ef(e,t,n,a,i){var r=Qc();return r=r===null?null:{parent:nt._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&to(t,null),Gu(),xg(t),e!==null&&Xa(e,t,a,!0),t.childLanes=i,null}function io(e,t){return t=as({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Mf(e,t,n){return Fa(t,e.child,null,n),e=io(t,t.pendingProps),e.flags|=2,qt(t),t.memoizedState=null,e}function H1(e,t,n){var a=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ce){if(a.mode==="hidden")return e=io(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Br(null,e);if(Yu(t),(e=Ge)?(e=rv(e,ln),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Aa!==null?{id:Tn,overflow:Nn}:null,retryLane:536870912,hydrationErrors:null},n=cg(e),n.return=t,t.child=n,ft=t,Ge=null)):e=null,e===null)throw Ca(t);return t.lanes=536870912,null}return io(t,a)}var r=e.memoizedState;if(r!==null){var l=r.dehydrated;if(Yu(t),i)if(t.flags&256)t.flags&=-257,t=Mf(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(C(558));else if(at||Xa(e,t,n,!1),i=(n&e.childLanes)!==0,at||i){if(Ta.current===null){if(a=He,a!==null&&(l=Bh(a,n),l!==0&&l!==r.retryLane))throw r.retryLane=l,ai(e,l),Lt(a,e,l),ud;Vo()}t=Mf(e,t,n)}else e=r.treeContext,Ge=on(l.nextSibling),ft=t,ce=!0,ga=null,ln=!1,e!==null&&pg(t,e),t=io(t,a),t.flags|=134221824;return t}return e=In(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function pi(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(C(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Ju(e,t,n,a,i){return Ka(t),n=Wc(e,t,n,a,void 0,i),a=$c(),e!==null&&!at?(ed(e,t,i),Xn(e,t,i)):(ce&&a&&Jo(t),t.flags|=1,it(e,t,n,i),t.child)}function Rf(e,t,n,a,i,r){return Ka(t),t.updateQueue=null,n=Sg(t,a,n,i),wg(e),a=$c(),e!==null&&!at?(ed(e,t,r),Xn(e,t,r)):(ce&&a&&Jo(t),t.flags|=1,it(e,t,n,r),t.child)}function Df(e,t,n,a,i){if(Ka(t),t.stateNode===null){var r=ki,l=n.contextType;typeof l=="object"&&l!==null&&(r=mt(l)),r=new n(a,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Zu,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=a,r.state=t.memoizedState,r.refs={},Kc(t),l=n.contextType,r.context=typeof l=="object"&&l!==null?mt(l):ki,r.state=t.memoizedState,l=n.getDerivedStateFromProps,typeof l=="function"&&(ru(t,n,l,a),r.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(l=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),l!==r.state&&Zu.enqueueReplaceState(r,r.state,null),Or(t,a,r,i),zr(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){r=t.stateNode;var o=t.memoizedProps,s=Wa(n,o);r.props=s;var c=r.context,u=n.contextType;l=ki,typeof u=="object"&&u!==null&&(l=mt(u));var h=n.getDerivedStateFromProps;u=typeof h=="function"||typeof r.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,u||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o||c!==l)&&Af(t,r,a,l),la=!1;var d=t.memoizedState;r.state=d,Or(t,a,r,i),zr(),c=t.memoizedState,o||d!==c||la?(typeof h=="function"&&(ru(t,n,h,a),c=t.memoizedState),(s=la||kf(t,n,s,a,d,c,l))?(u||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=c),r.props=a,r.state=c,r.context=l,a=s):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{r=t.stateNode,ju(e,t),l=t.memoizedProps,u=Wa(n,l),r.props=u,h=t.pendingProps,d=r.context,c=n.contextType,s=ki,typeof c=="object"&&c!==null&&(s=mt(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(l!==h||d!==s)&&Af(t,r,a,s),la=!1,d=t.memoizedState,r.state=d,Or(t,a,r,i),zr();var f=t.memoizedState;l!==h||d!==f||la||e!==null&&e.dependencies!==null&&Ao(e.dependencies)?(typeof o=="function"&&(ru(t,n,o,a),f=t.memoizedState),(u=la||kf(t,n,u,a,d,f,s)||e!==null&&e.dependencies!==null&&Ao(e.dependencies))?(c||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,f,s),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,f,s)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||l===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=f),r.props=a,r.state=f,r.context=s,a=u):(typeof r.componentDidUpdate!="function"||l===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),a=!1)}return r=a,pi(e,t),a=(t.flags&128)!==0,r||a?(r=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&a?(t.child=Fa(t,e.child,null,i),t.child=Fa(t,null,n,i)):it(e,t,n,i),t.memoizedState=r.state,e=t.child):e=Xn(e,t,i),e}function zf(e,t,n,a){return Qa(),t.flags|=256,it(e,t,n,a),t.child}var Wu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $u(e){return{baseLanes:e,cachePool:hg()}}function ec(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Yt),e}function lm(e,t,n){var a=t.pendingProps,i=!1,r=(t.flags&128)!==0,l;if((l=r)||(l=e!==null&&e.memoizedState===null?!1:(bt.current&2)!==0),l&&(i=!0,t.flags&=-129),l=(t.flags&32)!==0,t.flags&=-33,e===null){if(ce){if(i?ba(t):ya(),(e=Ge)?(e=rv(e,ln),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Aa!==null?{id:Tn,overflow:Nn}:null,retryLane:536870912,hydrationErrors:null},n=cg(e),n.return=t,t.child=n,ft=t,Ge=null)):e=null,e===null)throw Ca(t);return kd(e)?t.lanes=32:t.lanes=536870912,null}return r=a.children,a=a.fallback,i?(ya(),i=t.mode,r=as({mode:"hidden",children:r},i),a=ja(a,i,n,null),r.return=t,a.return=t,r.sibling=a,t.child=r,a=t.child,a.memoizedState=$u(n),a.childLanes=ec(e,l,n),t.memoizedState=Wu,Br(null,a)):(ba(t),cd(t,r))}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(s!==null)return U1(e,t,r,l,a,s,o,n)}return i?(ya(),i=a.fallback,r=t.mode,o=e.child,s=o.sibling,a=In(o,{mode:"hidden",children:a.children}),a.subtreeFlags=o.subtreeFlags&1206910976,s!==null?i=In(s,i):(i=ja(i,r,n,null),i.flags|=2),i.return=t,a.return=t,a.sibling=i,t.child=a,Br(null,a),a=t.child,i=e.child.memoizedState,i===null?i=$u(n):(r=i.cachePool,r!==null?(o=nt._currentValue,r=r.parent!==o?{parent:o,pool:o}:r):r=hg(),i={baseLanes:i.baseLanes|n,cachePool:r}),a.memoizedState=i,a.childLanes=ec(e,l,n),t.memoizedState=Wu,Br(e.child,a)):(ba(t),n=e.child,e=n.sibling,n=In(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(l=t.deletions,l===null?(t.deletions=[e],t.flags|=16):l.push(e)),t.child=n,t.memoizedState=null,n)}function cd(e,t){return t=as({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function as(e,t){return e=Bt(22,e,null,t),e.lanes=0,e}function Vl(e,t,n){return Fa(t,e.child,null,n),e=cd(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function U1(e,t,n,a,i,r,l,o){if(n)return t.flags&256?(ba(t),t.flags&=-257,Vl(e,t,o)):t.memoizedState!==null?(ya(),t.child=e.child,t.flags|=128,null):(ya(),r=i.fallback,l=t.mode,i=as({mode:"visible",children:i.children},l),r=ja(r,l,o,null),r.flags|=2,i.return=t,r.return=t,i.sibling=r,t.child=i,Fa(t,e.child,null,o),i=t.child,i.memoizedState=$u(o),i.childLanes=ec(e,a,o),t.memoizedState=Wu,Br(null,i));if(ba(t),kd(r)){if(a=r.nextSibling&&r.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(i=Error(C(419)),i.stack="",i.digest=a,Yr({value:i,source:null,stack:null})),Vl(e,t,o)}if(at||Xa(e,t,o,!1),a=(o&e.childLanes)!==0,at||a){if(Ta.current!==null)return Vl(e,t,o);if(a=He,a!==null&&(i=Bh(a,o),i!==0&&i!==l.retryLane))throw l.retryLane=i,ai(e,i),Lt(a,e,i),ud;return Cc(r)||Vo(),Vl(e,t,o)}return Cc(r)?(t.flags|=192,t.child=e.child,null):(e=l.treeContext,Ge=on(r.nextSibling),ft=t,ce=!0,ga=null,ln=!1,e!==null&&pg(t,e),t=cd(t,i.children),t.flags|=134221824,t)}function Of(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),eo(e.return,t,n)}function _f(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&No(n)===null&&(t=e),e=e.sibling}return t}function Pl(e,t,n,a,i,r){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i,treeForkCount:r}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=a,l.tail=n,l.tailMode=i,l.treeForkCount=r)}function lu(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function tc(e,t,n){var a=t.pendingProps,i=a.revealOrder,r=a.tail;a=a.children;var l=bt.current;if(t.flags&128)return Xr(t,l),null;var o=(l&2)!==0;if(o?(l=l&1|2,t.flags|=128):l&=1,Xr(t,l),i==="backwards"&&e!==null?(lu(e),it(e,t,a,n),lu(e)):it(e,t,a,n),a=ce?Gr:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Of(e,n,t);else if(e.tag===19)Of(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":n=_f(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,lu(t)),Pl(t,!0,i,null,r,a);break;case"unstable_legacy-backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&No(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Pl(t,!0,n,null,r,a);break;case"together":Pl(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=_f(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Pl(t,!1,i,n,r,a)}return t.child}function Bf(e,t,n){var a=t.pendingProps;return ca(t,t.type,a.value),it(e,t,a.children,n),t.child}function Xn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ea|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Xa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(C(153));if(t.child!==null){for(e=t.child,n=In(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=In(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function dd(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Ao(e)))}function V1(e,t,n){switch(t.tag){case 3:mo(t,t.stateNode.containerInfo),ca(t,nt,e.memoizedState.cache),Qa();break;case 27:case 5:Eu(t);break;case 4:mo(t,t.stateNode.containerInfo);break;case 10:ca(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Yu(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return ba(t),t.flags|=128,null;a=Xa(e,t,n,!1);var i=t.child.childLanes;return a||(n&i)!==0?lm(e,t,n):(ba(t),e=Xn(e,t,n),e!==null?e.sibling:null)}ba(t);break;case 19:if(t.flags&128)return tc(e,t,n);if(i=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(Xa(e,t,n,!1),a=(n&t.childLanes)!==0),i){if(a)return tc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Xr(t,bt.current),a)break;return null;case 22:return t.lanes=0,rm(e,t,n,t.pendingProps);case 24:ca(t,nt,e.memoizedState.cache)}return Xn(e,t,n)}function om(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)at=!0;else{if(!dd(e,n)&&(t.flags&128)===0)return at=!1,V1(e,t,n);at=(e.flags&131072)!==0}else at=!1,ce&&(t.flags&1048576)!==0&&dg(t,Gr,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Ha(t.elementType),t.type=e,typeof e=="function")qc(e)?(a=Wa(e,a),t.tag=1,t=Df(null,t,e,a,n)):(t.tag=0,t=Ju(null,t,e,a,n));else{if(e!=null){var i=e.$$typeof;if(i===Rc){t.tag=11,t=Tf(null,t,e,a,n);break e}else if(i===Dc){t.tag=14,t=Nf(null,t,e,a,n);break e}else if(i===An){t.tag=10,t.type=e,t=Bf(null,t,n);break e}}throw t=Tu(e)||e,Error(C(306,t,""))}}return t;case 0:return Ju(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,i=Wa(a,t.pendingProps),Df(e,t,a,i,n);case 3:e:{if(mo(t,t.stateNode.containerInfo),e===null)throw Error(C(387));a=t.pendingProps;var r=t.memoizedState;i=r.element,ju(e,t),Or(t,a,null,n);var l=t.memoizedState;if(a=l.cache,ca(t,nt,a),a!==r.cache&&Pu(t,[nt],n,!0),zr(),a=l.element,r.isDehydrated)if(r={element:a,isDehydrated:!1,cache:l.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=zf(e,t,a,n);break e}else if(a!==i){i=rn(Error(C(424)),t),Yr(i),t=zf(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ge=on(e.firstChild),ft=t,ce=!0,ga=null,ln=!0,n=vg(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Qa(),a===i){t=Xn(e,t,n);break e}it(e,t,a,n)}t=t.child}return t;case 26:return pi(e,t),e===null?(n=sh(t.type,null,t.pendingProps,null))?t.memoizedState=n:ce||(t.stateNode=Fm(t.type,t.pendingProps,ha.current,t)):t.memoizedState=sh(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Eu(t),e===null&&ce&&(a=t.stateNode=lv(t.type,t.pendingProps,ha.current),ft=t,ln=!0,i=Ge,Ra(t.type)?(Tc=i,Ge=on(a.firstChild)):Ge=i),it(e,t,t.pendingProps.children,n),pi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ce&&((i=a=Ge)&&(a=Dy(a,t.type,t.pendingProps,ln),a!==null?(t.stateNode=a,ft=t,Ge=on(a.firstChild),ln=!1,i=!0):i=!1),i||Ca(t)),Eu(t),i=t.type,r=t.pendingProps,l=e!==null?e.memoizedProps:null,a=r.children,Sc(i,r)?a=null:l!==null&&Sc(i,l)&&(t.flags|=32),t.memoizedState!==null&&(i=Wc(e,t,E1,null,null,n),Xi._currentValue=i),pi(e,t),it(e,t,a,n),t.child;case 6:return e===null&&ce&&((e=n=Ge)&&(n=zy(n,t.pendingProps,ln),n!==null?(t.stateNode=n,ft=t,Ge=null,e=!0):e=!1),e||Ca(t)),null;case 13:return lm(e,t,n);case 4:return mo(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Fa(t,null,a,n):it(e,t,a,n),t.child;case 11:return Tf(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,pi(e,t),it(e,t,a,n),t.child;case 8:return it(e,t,t.pendingProps.children,n),t.child;case 12:return it(e,t,t.pendingProps.children,n),t.child;case 10:return Bf(e,t,n);case 9:return i=t.type._context,a=t.pendingProps.children,Ka(t),i=mt(i),a=a(i),t.flags|=1,it(e,t,a,n),t.child;case 14:return Nf(e,t,t.type,t.pendingProps,n);case 15:return im(e,t,t.type,t.pendingProps,n);case 19:return tc(e,t,n);case 31:return H1(e,t,n);case 22:return rm(e,t,n,t.pendingProps);case 24:return Ka(t),a=mt(nt),e===null?(i=Qc(),i===null&&(i=He,r=Yc(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=n),i=r),t.memoizedState={parent:a,cache:i},Kc(t),ca(t,nt,i)):((e.lanes&n)!==0&&(ju(e,t),Or(t,null,null,n),zr()),i=e.memoizedState,r=t.memoizedState,i.parent!==a?(i={parent:a,cache:a},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),ca(t,nt,a)):(a=r.cache,ca(t,nt,a),a!==i.cache&&Pu(t,[nt],n,!0))),it(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:ce&&Jo(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:pi(e,t),it(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(C(156,t.tag))}function Un(e){e.flags|=4}function ou(e,t,n,a,i){var r;if((r=(e.mode&32)!==0)&&(r=n===null?dh(t,a):dh(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),r){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(Lm())e.flags|=8192;else throw Ga=Co,Xc}else e.flags&=-16777217}function Lf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!cv(t))if(Lm())e.flags|=8192;else throw Ga=Co,Xc}function Il(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?zh():536870912,e.lanes|=t,Ii|=t)}function br(e,t){if(!ce)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function qe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&1206910976,a|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function P1(e,t,n){var a=t.pendingProps;switch(Gc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(t),null;case 1:return qe(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),jn(nt),Hi(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ci(t)?Un(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,nu())),qe(t),null;case 26:var i=t.type,r=t.memoizedState;return e===null?(Un(t),r!==null?(qe(t),Lf(t,r)):(qe(t),ou(t,i,null,a,n))):r?r!==e.memoizedState?(Un(t),qe(t),Lf(t,r)):(qe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&Un(t),qe(t),ou(t,i,e,a,n)),null;case 27:if(vo(t),n=ha.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Un(t);else{if(!a){if(t.stateNode===null)throw Error(C(166));return qe(t),t.subtreeFlags&=-33554433,null}e=En.current,ci(t)?uf(t,e):(e=lv(i,a,n),t.stateNode=e,Un(t))}return qe(t),t.subtreeFlags&=-33554433,null;case 5:if(vo(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Un(t);else{if(!a){if(t.stateNode===null)throw Error(C(166));return qe(t),t.subtreeFlags&=-33554433,null}if(r=En.current,ci(t))uf(t,r);else{var l=Jr(ha.current);switch(r){case 1:r=l.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:r=l.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":r=l.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":r=l.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":r=l.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof a.is=="string"?l.createElement("select",{is:a.is}):l.createElement("select"),a.multiple?r.multiple=!0:a.size&&(r.size=a.size);break;default:r=typeof a.is=="string"?l.createElement(i,{is:a.is}):l.createElement(i)}}r[gt]=t,r[Ut]=a;e:for(l=t.child;l!==null;){if(l.tag===5||l.tag===6)r.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break e;for(;l.sibling===null;){if(l.return===null||l.return===t)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}t.stateNode=r;e:switch(yt(r,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Un(t)}}return qe(t),t.subtreeFlags&=-33554433,ou(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Un(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(C(166));if(e=ha.current,ci(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,i=ft,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}e[gt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Km(e.nodeValue,n)),e||Ca(t,!0)}else e=Jr(e).createTextNode(a),e[gt]=t,t.stateNode=e}return qe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=ci(t),n!==null){if(e===null){if(!a)throw Error(C(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(557));e[gt]=t}else Qa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;qe(t),e=!1}else n=nu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(qt(t),t):(qt(t),null);if((t.flags&128)!==0)throw Error(C(558))}return qe(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ci(t),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(C(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(C(317));i[gt]=t}else Qa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;qe(t),i=!1}else i=nu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(qt(t),t):(qt(t),null)}return qt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==i&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Il(t,t.updateQueue),qe(t),null);case 4:return Hi(),e===null&&xd(t.stateNode.containerInfo),t.flags|=67108864,qe(t),null;case 10:return jn(t.type),qe(t),null;case 19:if(Fc(t),a=t.memoizedState,a===null)return qe(t),null;if(i=(t.flags&128)!==0,r=a.rendering,r===null)if(i)br(a,!1);else{if(Je!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=No(e),r!==null){for(t.flags|=128,br(a,!1),e=r.updateQueue,t.updateQueue=e,Il(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ug(n,e),n=n.sibling;return Xr(t,bt.current&1|2),ce&&Vn(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Qt()>Ho&&(t.flags|=128,i=!0,br(a,!1),t.lanes=4194304)}else{if(!i)if(e=No(r),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Il(t,e),br(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!r.alternate&&!ce)return qe(t),null}else 2*Qt()-a.renderingStartTime>Ho&&n!==536870912&&(t.flags|=128,i=!0,br(a,!1),t.lanes=4194304);a.isBackwards?(r.sibling=t.child,t.child=r):(e=a.last,e!==null?e.sibling=r:t.child=r,a.last=r)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Qt(),e.sibling=null,r=bt.current,r=i?r&1|2:r&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||ce?Xr(t,r):(n=r,Ye(xt,t),Ye(bt,n),At===null&&(At=t)),ce&&Vn(t,a.treeForkCount),e}return qe(t),null;case 22:case 23:return qt(t),Zc(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(qe(t),t.subtreeFlags&6&&(t.flags|=8192)):qe(t),n=t.updateQueue,n!==null&&Il(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&vt(qa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),jn(nt),qe(t),null;case 25:return null;case 30:return t.flags|=33554432,qe(t),null}throw Error(C(156,t.tag))}function I1(e,t){switch(Gc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return jn(nt),Hi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return vo(t),null;case 31:if(t.memoizedState!==null){if(qt(t),t.alternate===null)throw Error(C(340));Qa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(qt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(C(340));Qa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Fc(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Hi(),null;case 10:return jn(t.type),null;case 22:case 23:return qt(t),Zc(),e!==null&&vt(qa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return jn(nt),null;case 25:return null;default:return null}}function sm(e,t){switch(Gc(t),t.tag){case 3:jn(nt),Hi();break;case 26:case 27:case 5:vo(t);break;case 4:Hi();break;case 31:t.memoizedState!==null&&qt(t);break;case 13:qt(t);break;case 19:Fc(t);break;case 10:jn(t.type);break;case 22:case 23:qt(t),Zc(),e!==null&&vt(qa);break;case 24:jn(nt)}}function cl(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){a=void 0;var r=n.create,l=n.inst;a=r(),l.destroy=a}n=n.next}while(n!==i)}}catch(o){Oe(t,t.return,o)}}function Na(e,t,n){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var r=i.next;a=r;do{if((a.tag&e)===e){var l=a.inst,o=l.destroy;if(o!==void 0){l.destroy=void 0,i=t;var s=n,c=o;try{c()}catch(u){Oe(i,s,u)}}}a=a.next}while(a!==r)}}catch(u){Oe(t,t.return,u)}}function um(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{yg(t,n)}catch(a){Oe(e,e.return,a)}}}function cm(e,t,n){n.props=Wa(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Oe(e,t,a)}}function Sn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var i=e.stateNode,r=Gn(e.memoizedProps,i);(i.ref===null||i.ref.name!==r)&&(i.ref=ev(r)),a=i.ref;break;case 7:if(e.stateNode===null){var l=new Jt(e);Ht(e.child,!1,My,l,void 0,void 0),e.stateNode=l}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(o){Oe(e,t,o)}}function ht(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(i){Oe(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){Oe(e,t,i)}else n.current=null}function zo(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)iv(e.stateNode,t[n])}function Hf(e){for(var t=e.return;t!==null&&(fd(t)&&iv(e.stateNode,t.stateNode),!pd(t));)t=t.return}function Lr(e){for(var t=e.return;t!==null&&(fd(t)&&Ry(e.stateNode,t.stateNode),!pd(t));)t=t.return}function pd(e){return e.tag===5||e.tag===3||e.tag===27}function fd(e){return e&&e.tag===7&&e.stateNode!==null}function nc(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){Oe(e,e.return,i)}}function su(e,t,n){try{var a=e.stateNode;dy(a,e.type,n,t),a[Ut]=t}catch(i){Oe(e,e.return,i)}}function dm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ra(e.type)||e.tag===4}function uu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||dm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ra(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ac(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Cn)),zo(e,a),ke=!0;else if(i!==4&&(i===27&&(zo(e,a),a=null,Ra(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(ac(e,t,n,a),e=e.sibling;e!==null;)ac(e,t,n,a),e=e.sibling}function Oo(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),zo(e,a),ke=!0;else if(i!==4&&(i===27&&(zo(e,a),a=null,Ra(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Oo(e,t,n,a),e=e.sibling;e!==null;)Oo(e,t,n,a),e=e.sibling}function pm(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);yt(t,a,n),t[gt]=e,t[Ut]=n}catch(r){Oe(e,e.return,r)}}var _o=!1,Gt=null;function Uf(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(_o=!0)}var kn=null;function Vf(){var e=kn;return kn=null,e}var _t=0;function $i(e,t,n,a,i){return _t=0,fm(e.child,t,n,a,i)}function fm(e,t,n,a,i){for(var r=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(a!==null){var o=kc(l);a.push(o),o.view&&(r=!0)}else r||kc(l).view&&(r=!0);_o=!0,Jm(l,_t===0?t:t+"_"+_t,n),_t++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||fm(e.child,t,n,a,i)&&(r=!0));e=e.sibling}return r}function Rn(e,t){for(;e!==null;)e.tag===5?Wm(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Rn(e.child,t)),e=e.sibling}function ro(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(ro(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(C(544));var n=t.name;t=Fn(t.default,t.share),t!=="none"&&($i(e,n,t,null,!1)||Rn(e.child,!1))}e=e.sibling}}function ic(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,i=Gn(a,n),r=Fn(a.default,n.paired?a.share:a.enter);r!=="none"?$i(e,i,r,null,!1)?(ro(e),n.paired||t||ji(e,a.onEnter)):Rn(e.child,!1):ro(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ic(e,t),e=e.sibling;else ro(e)}function rc(e){if(Gt!==null&&Gt.size!==0){var t=Gt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var i=t.get(a);if(i!==void 0){var r=Fn(n.default,n.share);if(r!=="none"&&($i(e,a,r,null,!1)?(r=e.stateNode,i.paired=r,r.paired=i,ji(e,n.onShare)):Rn(e.child,!1)),t.delete(a),t.size===0)break}}}rc(e)}e=e.sibling}}}function lc(e){if(e.tag===30){var t=e.memoizedProps,n=Gn(t,e.stateNode),a=Gt!==null?Gt.get(n):void 0,i=Fn(t.default,a!==void 0?t.share:t.exit);i!=="none"&&($i(e,n,i,null,!1)?a!==void 0?(i=e.stateNode,a.paired=i,i.paired=a,Gt.delete(n),ji(e,t.onShare)):ji(e,t.onExit):Rn(e.child,!1)),Gt!==null&&rc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)lc(e),e=e.sibling;else Gt!==null&&rc(e)}function hm(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Gn(t,e.stateNode);t=Fn(t.default,t.update),e.flags&=-5,t!=="none"&&$i(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&hm(e);e=e.sibling}}function oc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Rn(e.child,!1))}oc(e)}e=e.sibling}}function lo(e){if(e.tag===30)e.stateNode.paired=null,Rn(e.child,!1),oc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)lo(e),e=e.sibling;else oc(e)}function gm(e){for(e=e.child;e!==null;)e.tag===30?Rn(e.child,!1):(e.subtreeFlags&33554432)!==0&&gm(e),e=e.sibling}function hd(e,t,n,a,i,r,l){for(var o=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(r!==null&&_t<r.length){var c=r[_t],u=kc(s);(c.view||u.view)&&(o=!0);var h;if(h=(e.flags&4)===0)if(u.clip)h=!0;else{h=c.rect;var d=u.rect;h=h.y!==d.y||h.x!==d.x||h.height!==d.height||h.width!==d.width}h&&(e.flags|=4),u.abs?u=!c.abs:(c=c.rect,u=u.rect,u=c.height!==u.height||c.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Jm(s,_t===0?n:n+"_"+_t,i),o&&(e.flags&4)!==0||(kn===null&&(kn=[]),kn.push(s,_t===0?a:a+"_"+_t,t.memoizedProps)),_t++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l?e.flags|=t.flags&32:hd(e,t.child,n,a,i,r,l)&&(o=!0));t=t.sibling}return o}function mm(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,i=Gn(n,a),r=Fn(n.default,n.update);if(t){a=a.clones;var l=a===null?null:a.map(vy)}else l=e.memoizedState,e.memoizedState=null;a=e;var o=e.child;_t=0,i=hd(a,o,i,i,r,l,!1),(e.flags&4)!==0&&i&&(t||ji(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&mm(e,t);e=e.sibling}}var ct=!1,Me=!1,yn=!1,cu=!1,Pf=typeof WeakSet=="function"?WeakSet:Set,dt=null,xn=!1,Tr=!1,Bo=!1,sc=!1;function j1(e,t,n){if(e=e.containerInfo,xc=Ki,e=tg(e),Pc(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var r=i.anchorOffset,l=i.focusNode;i=i.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var o=0,s=-1,c=-1,u=0,h=0,d=e,f=null;t:for(;;){for(var b;d!==a||r!==0&&d.nodeType!==3||(s=o+r),d!==l||i!==0&&d.nodeType!==3||(c=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(b=d.firstChild)!==null;)f=d,d=b;for(;;){if(d===e)break t;if(f===a&&++u===r&&(s=o),f===l&&++h===i&&(c=o),(b=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=b}a=s===-1||c===-1?null:{start:s,end:c}}else a=null}a=a||{start:0,end:0}}else a=null;for(wc={focusedElem:e,selectionRange:a},Ki=!1,n=(n&335544064)===n,dt=t,t=n?9270:1024;dt!==null;){if(e=dt,n&&(a=e.deletions,a!==null))for(r=0;r<a.length;r++)n&&lc(a[r]);if(e.alternate===null&&(e.flags&2)!==0)n&&Uf(e),jl(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&lc(a),jl(n);continue}else if(a!==null&&a.memoizedState!==null){n&&Uf(e),jl(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,dt=a):(n&&hm(e),jl(n))}}Gt=null}function jl(e){for(;dt!==null;){var t=dt,n=e,a=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&a!==null){n=void 0,i=a.memoizedProps,a=a.memoizedState;var r=t.stateNode;try{var l=Wa(t.type,i);n=r.getSnapshotBeforeUpdate(l,a),r.__reactInternalSnapshotBeforeUpdate=n}catch(o){Oe(t,t.return,o)}}break;case 3:if((i&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Ac(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Ac(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=Gn(a.memoizedProps,a.stateNode),i=t.memoizedProps,i=Fn(i.default,i.update),i!=="none"&&$i(a,n,i,a.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(C(163))}if(a=t.sibling,a!==null){a.return=t.return,dt=a;break}dt=t.return}}function vm(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:wn(e,n),a&4&&cl(5,n);break;case 1:if(wn(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(l){Oe(n,n.return,l)}else{var i=Wa(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(l){Oe(n,n.return,l)}}a&64&&um(n),a&512&&Sn(n,n.return);break;case 3:if(wn(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{yg(e,t)}catch(l){Oe(n,n.return,l)}}break;case 27:t===null&&a&4&&pm(n);case 26:case 5:wn(e,n),t===null&&a&4&&nc(n),a&512&&Sn(n,n.return);break;case 12:wn(e,n);break;case 31:wn(e,n),a&4&&wm(e,n);break;case 13:wn(e,n),a&4&&Sm(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=ey.bind(null,n),Oy(e,n))));break;case 22:if(a=n.memoizedState!==null||ct,!a){var r=t!==null&&t.memoizedState!==null||Me;t=ct,i=Me,ct=a,(Me=r)&&!i?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),cn(e,n,a)):wn(e,n),ct=t,Me=i}break;case 30:wn(e,n),a&512&&Sn(n,n.return);break;case 7:a&512&&Sn(n,n.return);default:wn(e,n)}}function uc(e,t){for(e=e.child;e!==null;)bm(e,t),e=e.sibling}function bm(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var i=e.stateNode,r=e.memoizedProps.style,l=r!=null&&r.hasOwnProperty("display")?r.display:null;i.style.display=l==null||typeof l=="boolean"?"":(""+l).trim()}}catch(s){Oe(e,e.return,s)}cc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ke=!0}catch(s){Oe(e,e.return,s)}break;case 18:try{var o=e.stateNode;t?nh(o,!0):nh(e.stateNode,!1)}catch(s){Oe(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&uc(e,t);break;default:uc(e,t)}}function cc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:bm(n,a);break e;case 22:n.memoizedState===null&&cc(n,a);break e;default:cc(n,a)}}e=e.sibling}}function ym(e){var t=e.alternate;t!==null&&(e.alternate=null,ym(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Yo(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ke=null,zt=!1;function un(e,t,n){for(n=n.child;n!==null;)xm(e,t,n),n=n.sibling}function xm(e,t,n){if(Xt&&typeof Xt.onCommitFiberUnmount=="function")try{Xt.onCommitFiberUnmount(al,n)}catch{}switch(n.tag){case 26:Me||ht(n,t),un(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Me&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Me||ht(n,t),Lr(n);var a=Ke,i=zt;Ra(n.type)&&(Ke=n.stateNode,zt=!1),un(e,t,n),ov(n.stateNode,n.type,n.memoizedProps),Ke=a,zt=i;break;case 5:Me||ht(n,t),Lr(n);case 6:if(n.tag===6&&Lr(n),a=Ke,i=zt,Ke=null,un(e,t,n),Ke=a,zt=i,Ke!==null)if(zt)try{(Ke.nodeType===9?Ke.body:Ke.nodeName==="HTML"?Ke.ownerDocument.body:Ke).removeChild(n.stateNode),ke=!0}catch(r){Oe(n,t,r)}else try{Ke.removeChild(n.stateNode),ke=!0}catch(r){Oe(n,t,r)}break;case 18:Ke!==null&&(zt?(e=Ke,th(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Zi(e)):th(Ke,n.stateNode));break;case 4:a=Ke,i=zt,Ke=n.stateNode.containerInfo,zt=!0,un(e,t,n),Ke=a,zt=i;break;case 0:case 11:case 14:case 15:Na(2,n,t),Me||Na(4,n,t),un(e,t,n);break;case 1:Me||(ht(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&cm(n,t,a)),un(e,t,n);break;case 21:un(e,t,n);break;case 22:Me=(a=Me)||n.memoizedState!==null,un(e,t,n),Me=a;break;case 30:ht(n,t),un(e,t,n);break;case 7:Me||ht(n,t),un(e,t,n);break;default:un(e,t,n)}}function wm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Zi(e)}catch(n){Oe(t,t.return,n)}}}function Sm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Zi(e)}catch(n){Oe(t,t.return,n)}}function q1(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Pf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Pf),t;default:throw Error(C(435,e.tag))}}function ql(e,t){var n=q1(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var i=ty.bind(null,e,a);a.then(i,i)}})}function Tt(e,t,n){var a=t.deletions;if(a!==null)for(var i=0;i<a.length;i++){var r=a[i],l=e,o=t,s=o;e:for(;s!==null;){switch(s.tag){case 27:if(Ra(s.type)){Ke=s.stateNode,zt=!1;break e}break;case 5:Ke=s.stateNode,zt=!1;break e;case 3:case 4:Ke=s.stateNode.containerInfo,zt=!0;break e}s=s.return}if(Ke===null)throw Error(C(160));xm(l,o,r),Ke=null,zt=!1,l=r.alternate,l!==null&&(l.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)km(t,e,n),t=t.sibling}var dn=null;function km(e,t,n){var a=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var r=0;r<a.length;r++){var l=a[r];l.ref.impl=l.nextImpl}Tt(t,e,n),Nt(e),i&4&&(Na(3,e,e.return),cl(3,e),Na(5,e,e.return));break;case 1:Tt(t,e,n),Nt(e),i&512&&(Me||a===null||ht(a,a.return)),i&64&&ct&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(r=dn,Tt(t,e,n),Nt(e),i&512&&(Me||a===null||ht(a,a.return)),i&4)if(i=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(ct)e.stateNode=Fm(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=r.ownerDocument||r;t:switch(t){case"title":a=i.getElementsByTagName("title")[0],(!a||a[ll]||a[gt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=i.createElement(t),i.head.insertBefore(a,i.querySelector("head > title"))),yt(a,t,n),a[gt]=e,pt(a),t=a;break e;case"link":if(r=ch("link","href",i).get(t+(n.href||""))){for(l=0;l<r.length;l++)if(a=r[l],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(l,1);break t}}a=i.createElement(t),yt(a,t,n),i.head.appendChild(a);break;case"meta":if(r=ch("meta","content",i).get(t+(n.content||""))){for(l=0;l<r.length;l++)if(a=r[l],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(l,1);break t}}a=i.createElement(t),yt(a,t,n),i.head.appendChild(a);break;default:throw Error(C(468,t))}a[gt]=e,pt(a),t=a}e.stateNode=t}else ct||Nc(r,e.type,e.stateNode);else e.stateNode=uh(r,n,e.memoizedProps);else i!==n?(i===null?(t=a.stateNode,t===null||Me||t.parentNode.removeChild(t)):i.count--,n===null?ct||Nc(r,e.type,e.stateNode):uh(r,n,e.memoizedProps)):n===null&&e.stateNode!==null&&su(e,e.memoizedProps,a.memoizedProps);break;case 27:Tt(t,e,n),Nt(e),i&512&&(Me||a===null||ht(a,a.return)),a!==null&&i&4&&su(e,e.memoizedProps,a.memoizedProps);break;case 5:if(r=yn,yn=!1,Tt(t,e,n),yn=r,Nt(e),i&512&&(Me||a===null||ht(a,a.return)),e.flags&32){t=e.stateNode;try{Vi(t,""),ke=!0}catch(u){Oe(e,e.return,u)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,su(e,t,a!==null?a.memoizedProps:t)),i&1024&&(cu=!0);break;case 6:if(Tt(t,e,n),Nt(e),i&4){if(e.stateNode===null)throw Error(C(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,ke=!0}catch(u){Oe(e,e.return,u)}}break;case 3:if(ke=!1,co=null,r=dn,dn=Wr(t.containerInfo),Tt(t,e,n),dn=r,Nt(e),i&4&&a!==null&&a.memoizedState.isDehydrated)try{Zi(t.containerInfo)}catch(u){Oe(e,e.return,u)}cu&&(cu=!1,Am(e)),ke=!1;break;case 4:i=yn,yn=ct,a=Yp(),r=dn,dn=Wr(e.stateNode.containerInfo),Tt(t,e,n),Nt(e),dn=r,ke&&Tr&&(Bo=!0),ke=a,yn=i;break;case 12:Tt(t,e,n),Nt(e);break;case 31:Tt(t,e,n),Nt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ql(e,t)));break;case 13:Tt(t,e,n),Nt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(is=Qt()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ql(e,t)));break;case 22:r=e.memoizedState!==null,l=a!==null&&a.memoizedState!==null;var o=ct,s=Me,c=yn;ct=o||r,yn=c||r,Me=s||l,Tt(t,e,n),Me=s,yn=c,ct=o,Nt(e),i&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||a===null||l||ct||Me||(t=l||Me,n=ct,a=Me,ct=r||ct,Me=t,ia(e,2),ct=n,Me=a),!r&&yn||uc(e,r)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ql(e,n))));break;case 19:Tt(t,e,n),Nt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ql(e,t)));break;case 30:i&512&&(Me||a===null||ht(a,a.return)),i=Yp(),r=Tr,l=(n&335544064)===n,o=e.memoizedProps,Tr=l&&Fn(o.default,o.update)!=="none",Tt(t,e,n),Nt(e),l&&a!==null&&ke&&(e.flags|=4),Tr=r,ke=i;break;case 21:break;case 7:i&512&&(Me||a===null||ht(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:Tt(t,e,n),Nt(e)}}function Nt(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(dm(a)){n=a;break}a=a.return}a=null;for(var i=e.return;i!==null;){if(fd(i)){var r=i.stateNode;a===null?a=[r]:a.push(r)}if(pd(i))break;i=i.return}var l=a;if(n==null)throw Error(C(160));switch(n.tag){case 27:var o=n.stateNode,s=uu(e);Oo(e,s,o,l);break;case 5:var c=n.stateNode;n.flags&32&&(Vi(c,""),n.flags&=-33);var u=uu(e);Oo(e,u,c,l);break;case 3:case 4:var h=n.stateNode.containerInfo,d=uu(e);ac(e,d,h,l);break;default:throw Error(C(161))}}catch(f){Oe(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Am(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Am(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Ki=!0,t.reset(),Ki=!1),e=e.sibling}}function di(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Cm(t,e),t=t.sibling;else mm(t,!1)}function Cm(e,t){var n=e.alternate;if(n===null)ic(e,!1);else switch(e.tag){case 3:if(sc=xn=!1,Vf(),di(t,e),!xn&&!Bo){if(e=kn,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var i=e[a+1];Wm(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),sc=!0}kn=null;break;case 5:di(t,e);break;case 4:a=xn,xn=!1,di(t,e),xn&&(Bo=!0),xn=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?ic(e,!1):di(t,e));break;case 30:a=xn,i=Vf(),xn=!1,di(t,e),xn&&(e.flags|=4);var r=e.memoizedProps,l=e.stateNode;t=Gn(r,l),l=Gn(n.memoizedProps,l);var o=Fn(r.default,r.update);o==="none"?t=!1:(r=n.memoizedState,n.memoizedState=null,n=e.child,_t=0,t=hd(e,n,t,l,o,r,!0),_t!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(ji(e,e.memoizedProps.onUpdate),kn=i):i!==null&&(i.push.apply(i,kn),kn=i),xn=(e.flags&32)!==0?!0:a;break;default:di(t,e)}}function wn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vm(e,t.alternate,t),t=t.sibling}function ia(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:Na(4,n,n.return),ia(n,a);break;case 1:ht(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount=="function"&&cm(n,n.return,i),ia(n,a);break;case 27:(a&2)!==0&&ov(n.stateNode,n.type,n.memoizedProps);case 5:ht(n,n.return),n.tag!==5&&n.tag!==27||Lr(n),ia(n,a);break;case 6:Lr(n);break;case 26:ht(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||Me||i.parentNode.removeChild(i),ia(n,a);break;case 22:n.memoizedState===null&&ia(n,a);break;case 30:ht(n,n.return),ia(n,a);break;case 7:ht(n,n.return);default:ia(n,a)}e=e.sibling}}function cn(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,i=e,r=t,l=r.flags,o=(n&1)!==0;switch(r.tag){case 0:case 11:case 15:cn(i,r,n),cl(4,r);break;case 1:if(cn(i,r,n),a=r,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(u){Oe(a,a.return,u)}if(a=r,i=a.updateQueue,i!==null){var s=a.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)bg(c[i],s)}catch(u){Oe(a,a.return,u)}}o&&l&64&&um(r),Sn(r,r.return);break;case 27:(n&2)!==0&&pm(r);case 5:r.tag!==5&&r.tag!==27||Hf(r),cn(i,r,n),o&&a===null&&l&4&&nc(r),Sn(r,r.return);break;case 6:Hf(r);break;case 26:s=r.stateNode,r.memoizedState!==null||s===null||ct||Nc(Wr(s.ownerDocument),r.type,s),cn(i,r,n),o&&a===null&&l&4&&nc(r),Sn(r,r.return);break;case 12:cn(i,r,n);break;case 31:cn(i,r,n),o&&l&4&&wm(i,r);break;case 13:cn(i,r,n),o&&l&4&&Sm(i,r);break;case 22:r.memoizedState===null&&cn(i,r,n),Sn(r,r.return);break;case 30:cn(i,r,n),Sn(r,r.return);break;case 7:Sn(r,r.return);default:cn(i,r,n)}t=t.sibling}}function gd(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&sl(n))}function md(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&sl(e))}function $t(e,t,n,a){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Tm(e,t,n,a),t=t.sibling;else i&&gm(t)}function Tm(e,t,n,a){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&lo(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:$t(e,t,n,a),r&2048&&cl(9,t);break;case 1:$t(e,t,n,a);break;case 3:$t(e,t,n,a),i&&sc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&sl(r)));break;case 12:if(r&2048){$t(e,t,n,a),r=t.stateNode;try{var l=t.memoizedProps,o=l.id,s=l.onPostCommit;typeof s=="function"&&s(o,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(c){Oe(t,t.return,c)}}else $t(e,t,n,a);break;case 31:$t(e,t,n,a);break;case 13:$t(e,t,n,a);break;case 23:break;case 22:l=t.stateNode,o=t.alternate,t.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&lo(o),l._visibility&2?$t(e,t,n,a):Hr(e,t)):(i&&o!==null&&o.memoizedState!==null&&lo(t),l._visibility&2?$t(e,t,n,a):(l._visibility|=2,fi(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),r&2048&&gd(o,t);break;case 24:$t(e,t,n,a),r&2048&&md(t.alternate,t);break;case 30:i&&(r=t.alternate,r!==null&&(Rn(r.child,!0),Rn(t.child,!0))),$t(e,t,n,a);break;default:$t(e,t,n,a)}}function fi(e,t,n,a,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,l=t,o=n,s=a,c=l.flags;switch(l.tag){case 0:case 11:case 15:fi(r,l,o,s,i),cl(8,l);break;case 23:break;case 22:var u=l.stateNode;l.memoizedState!==null?u._visibility&2?fi(r,l,o,s,i):Hr(r,l):(u._visibility|=2,fi(r,l,o,s,i)),i&&c&2048&&gd(l.alternate,l);break;case 24:fi(r,l,o,s,i),i&&c&2048&&md(l.alternate,l);break;default:fi(r,l,o,s,i)}t=t.sibling}}function Hr(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,i=a.flags;switch(a.tag){case 22:Hr(n,a),i&2048&&gd(a.alternate,a);break;case 24:Hr(n,a),i&2048&&md(a.alternate,a);break;default:Hr(n,a)}t=t.sibling}}var Ua=8192;function Ba(e,t,n){if(e.subtreeFlags&Ua)for(e=e.child;e!==null;)Nm(e,t,n),e=e.sibling}function Nm(e,t,n){switch(e.tag){case 26:Ba(e,t,n),e.flags&Ua&&(e.memoizedState!==null?Xy(n,dn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&ph(n,e)));break;case 5:Ba(e,t,n),e.flags&Ua&&(e=e.stateNode,(t&335544128)===t&&ph(n,e));break;case 3:case 4:var a=dn;dn=Wr(e.stateNode.containerInfo),Ba(e,t,n),dn=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Ua,Ua=16777216,Ba(e,t,n),Ua=a):Ba(e,t,n));break;case 30:if((e.flags&Ua)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var i=e.stateNode;i.paired=null,Gt===null&&(Gt=new Map),Gt.set(a,i)}Ba(e,t,n);break;default:Ba(e,t,n)}}function Em(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function yr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];dt=a,Rm(a,e)}Em(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Mm(e),e=e.sibling}function Mm(e){switch(e.tag){case 0:case 11:case 15:yr(e),e.flags&2048&&Na(9,e,e.return);break;case 3:yr(e);break;case 12:yr(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,oo(e)):yr(e);break;default:yr(e)}}function oo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];dt=a,Rm(a,e)}Em(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Na(8,t,t.return),oo(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,oo(t));break;default:oo(t)}e=e.sibling}}function Rm(e,t){for(;dt!==null;){var n=dt;switch(n.tag){case 0:case 11:case 15:Na(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:sl(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,dt=a;else e:for(n=e;dt!==null;){a=dt;var i=a.sibling,r=a.return;if(ym(a),a===n){dt=null;break e}if(i!==null){i.return=r,dt=i;break e}dt=r}}}var G1={getCacheForType:function(e){var t=mt(nt),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return mt(nt).controller.signal}},Y1=typeof WeakMap=="function"?WeakMap:Map,Te=0,He=null,he=null,ge=0,De=0,It=null,da=!1,er=!1,vd=!1,Kn=0,Je=0,Ea=0,Ya=0,Lo=0,Yt=0,Ii=0,Ur=null,Ot=null,dc=!1,is=0,Dm=0,Ho=1/0,Uo=null,xa=null,Ze=0,fn=null,$a=null,Mn=0,pc=0,fc=null,zm=null,_i=null,Bi=null,Li=null,Vr=0,so=null;function Zt(){return(Te&2)!==0&&ge!==0?ge&-ge:$.T!==null?yd():Lh()}function Om(){if(Yt===0)if((ge&536870912)===0||ce){var e=Rl;Rl<<=1,(Rl&3932160)===0&&(Rl=262144),Yt=e}else Yt=536870912;return e=xt.current,e!==null&&(e.flags|=32),Yt}function ji(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=ev(Gn(e.memoizedProps,n))),Bi===null&&(Bi=[]),Bi.push(t.bind(null,a))}}function Lt(e,t,n){(e===He&&(De===2||De===9)||e.cancelPendingCommit!==null)&&(qi(e,0),pa(e,ge,Yt,!1)),rl(e,n),((Te&2)===0||e!==He)&&(e===He&&((Te&2)===0&&(Ya|=n),Je===4&&pa(e,ge,Yt,!1)),zn(e))}function _m(e,t,n){if((Te&6)!==0)throw Error(C(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||il(e,t),i=a?K1(e,t):du(e,t,!0),r=a;do{if(i===0){er&&!a&&pa(e,t,0,!1);break}else{if(n=e.current.alternate,r&&!Q1(n)){i=du(e,t,!1),r=!1;continue}if(i===2){if(r=t,e.errorRecoveryDisabledLanes&r)var l=0;else l=e.pendingLanes&-536870913,l=l!==0?l:l&536870912?536870912:0;if(l!==0){t=l;e:{var o=e;i=Ur;var s=o.current.memoizedState.isDehydrated;if(s&&(qi(o,l).flags|=256),l=du(o,l,!1),l!==2&&l!==6){if(vd&&!s){o.errorRecoveryDisabledLanes|=r,Ya|=r,i=4;break e}r=Ot,Ot=i,r!==null&&(Ot===null?Ot=r:Ot.push.apply(Ot,r))}i=l}if(r=!1,i!==2)continue}}if(i===1){qi(e,0),pa(e,t,0,!0);break}e:{switch(a=e,r=i,r){case 0:case 1:throw Error(C(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:pa(a,t,Yt,!da);break e;case 2:Ot=null;break;case 3:case 5:break;default:throw Error(C(329))}if((t&62914560)===t&&(i=is+300-Qt(),10<i)){if(pa(a,t,Yt,!da),Go(a,0,!0)!==0)break e;Mn=t,a.timeoutHandle=wd(If.bind(null,a,n,Ot,Uo,dc,t,Yt,Ya,Ii,da,r,"Throttled",-0,0),i);break e}If(a,n,Ot,Uo,dc,t,Yt,Ya,Ii,da,r,null,-0,0)}}break}while(!0);zn(e)}function If(e,t,n,a,i,r,l,o,s,c,u,h,d,f){e.timeoutHandle=-1;var b=t.subtreeFlags,y=(r&335544064)===r;if(h=null,(y||b&8192||(b&16785408)===16785408)&&(h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Cn},Gt=null,Nm(t,r,h),y&&(b=h,y=e.containerInfo,y=(y.nodeType===9?y:y.ownerDocument).__reactViewTransition,y!=null&&(b.count++,b.waitingForViewTransition=!0,b=$r.bind(b),y.finished.then(b,b))),b=(r&62914560)===r?is-Qt():(r&4194048)===r?Dm-Qt():0,b=Ky(h,b),b!==null)){Mn=r,e.cancelPendingCommit=b(qf.bind(null,e,t,r,n,a,i,l,o,s,c,u,h,null,d,f)),pa(e,r,l,!c);return}qf(e,t,r,n,a,i,l,o,s,c,u,h)}function Q1(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],r=i.getSnapshot;i=i.value;try{if(!Ft(r(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function pa(e,t,n,a){t=Dh(e,t),t&=~Lo,t&=~Ya,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var i=t;0<i;){var r=31-Kt(i),l=1<<r;a[r]=-1,i&=~l}n!==0&&Oh(e,n,t)}function rs(){return(Te&6)===0?(dl(0,!1),!1):!0}function bd(){if(he!==null){if(De===0)var e=he.return;else e=he,Pn=ii=null,td(e),Di=null,Qr=0,e=he;for(;e!==null;)sm(e.alternate,e),e=e.return;he=null}}function qi(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,hy(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Mn=0,bd(),He=e,he=n=In(e.current,null),ge=t,De=0,It=null,da=!1,er=il(e,t),vd=!1,Ii=Yt=Lo=Ya=Ea=Je=0,Ot=Ur=null,dc=!1,Kn=Dh(e,t),Zo(),n}function Bm(e,t){le=null,$.H=Ro,t===Wi||t===Wo?(t=hf(),De=3):t===Xc?(t=hf(),De=4):De=t===ud?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,It=t,he===null&&(Je=1,Do(e,rn(t,e.current)))}function Lm(){var e=xt.current;return e===null?!0:(ge&4194048)===ge?At===null:(ge&62914560)===ge||(ge&536870912)!==0?e===At:!1}function Hm(){var e=$.H;return $.H=Ro,e===null?Ro:e}function Um(){var e=$.A;return $.A=G1,e}function Vo(){Je=4,da||(ge&4194048)!==ge&&xt.current!==null||(er=!0),(Ea&134217727)===0&&(Ya&134217727)===0||He===null||pa(He,ge,Yt,!1)}function du(e,t,n){var a=Te;Te|=2;var i=Hm(),r=Um();(He!==e||ge!==t)&&(Uo=null,qi(e,t)),t=!1;var l=Je;e:do try{if(De!==0&&he!==null){var o=he,s=It;switch(De){case 8:bd(),l=6;break e;case 3:case 2:case 9:case 6:xt.current===null&&(t=!0);var c=De;if(De=0,It=null,Ti(e,o,s,c),n&&er){l=0;break e}break;default:c=De,De=0,It=null,Ti(e,o,s,c)}}X1(),l=Je;break}catch(u){Bm(e,u)}while(!0);return t&&e.shellSuspendCounter++,Pn=ii=null,Te=a,$.H=i,$.A=r,he===null&&(He=null,ge=0,Zo()),l}function X1(){for(;he!==null;)Vm(he)}function K1(e,t){var n=Te;Te|=2;var a=Hm(),i=Um();He!==e||ge!==t?(Uo=null,Ho=Qt()+500,qi(e,t)):er=il(e,t);e:do try{if(De!==0&&he!==null){t=he;var r=It;t:switch(De){case 1:De=0,It=null,Ti(e,t,r,1);break;case 2:case 9:if(ff(r)){De=0,It=null,jf(t);break}t=function(){De!==2&&De!==9||He!==e||(De=7),zn(e)},r.then(t,t);break e;case 3:De=7;break e;case 4:De=5;break e;case 7:ff(r)?(De=0,It=null,jf(t)):(De=0,It=null,Ti(e,t,r,7));break;case 5:var l=null;switch(he.tag){case 26:l=he.memoizedState;case 5:case 27:var o=he;if(l?cv(l):o.stateNode.complete){De=0,It=null;var s=o.sibling;if(s!==null)he=s;else{var c=o.return;c!==null?(he=c,ls(c)):he=null}break t}}De=0,It=null,Ti(e,t,r,5);break;case 6:De=0,It=null,Ti(e,t,r,6);break;case 8:bd(),Je=6;break e;default:throw Error(C(462))}}Z1();break}catch(u){Bm(e,u)}while(!0);return Pn=ii=null,$.H=a,$.A=i,Te=n,he!==null?0:(He=null,ge=0,Zo(),Je)}function Z1(){for(;he!==null&&!p0();)Vm(he)}function Vm(e){var t=om(e.alternate,e,Kn);e.memoizedProps=e.pendingProps,t===null?ls(e):he=t}function jf(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Rf(n,t,t.pendingProps,t.type,void 0,ge);break;case 11:t=Rf(n,t,t.pendingProps,t.type.render,t.ref,ge);break;case 5:td(t);var a=t;a===ft&&(ce?(ko(a),a.tag===5&&a.stateNode!=null&&(Ge=a.stateNode)):(ko(a),ce=!0));default:sm(n,t),t=he=ug(t,Kn),t=om(n,t,Kn)}e.memoizedProps=e.pendingProps,t===null?ls(e):he=t}function Ti(e,t,n,a){Pn=ii=null,td(t),Di=null,Qr=0;var i=t.return;try{if(L1(e,i,t,n,ge)){Je=1,Do(e,rn(n,e.current)),he=null;return}}catch(r){if(i!==null)throw he=i,r;Je=1,Do(e,rn(n,e.current)),he=null;return}t.flags&32768?(ce||a===1?e=!0:er||(ge&536870912)!==0?e=!1:(da=e=!0,(a===2||a===9||a===3||a===6)&&(a=xt.current,a!==null&&a.tag===13&&(a.flags|=16384))),Pm(t,e)):ls(t)}function ls(e){var t=e;do{if((t.flags&32768)!==0){Pm(t,da);return}e=t.return;var n=P1(t.alternate,t,Kn);if(n!==null){he=n;return}if(t=t.sibling,t!==null){he=t;return}he=t=e}while(t!==null);Je===0&&(Je=5)}function Pm(e,t){do{var n=I1(e.alternate,e);if(n!==null){n.flags&=32767,he=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){he=e;return}he=e=n}while(e!==null);Je=6,he=null}function qf(e,t,n,a,i,r,l,o,s,c,u,h){e.cancelPendingCommit=null;do os();while(Ze!==0);if((Te&6)!==0)throw Error(C(327));if(t!==null){if(t===e.current)throw Error(C(177));e===He&&(he=He=null,ge=0),$a=t,fn=e,Mn=n,fc=i,zm=a,F1(e,t,n,l,o,s,h)}}function F1(e,t,n,a,i,r,l){var o=t.lanes|t.childLanes;if(pc=o,o|=Ic,S0(e,n,o,a,i,r),Bi=null,(n&335544064)===n?(Li=A1(e),a=10262):(Li=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,ny(bo,function(){return vc(),null})):(e.callbackNode=null,e.callbackPriority=0),_o=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=$.T,$.T=null,i=Ne.p,Ne.p=2,r=Te,Te|=4;try{j1(e,t,n)}finally{Te=r,Ne.p=i,$.T=a}}Ze=1,_o?_i=xy(l,e.containerInfo,Li,hc,gc,W1,mc,vc,J1,null,null):(hc(),gc(),mc())}function J1(e){if(Ze!==0){var t=fn.onRecoverableError;t(e,{componentStack:null})}}function W1(){Ze===3&&(Ze=0,Cm($a,fn),Ze=4)}function hc(){if(Ze===1){Ze=0;var e=fn,t=$a,n=Mn,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=$.T,$.T=null;var i=Ne.p;Ne.p=2;var r=Te;Te|=4;try{Tr=Bo=!1,km(t,e,n),n=wc;var l=tg(e.containerInfo),o=n.focusedElem,s=n.selectionRange;if(l!==o&&o&&o.ownerDocument&&eg(o.ownerDocument.documentElement,o)){if(s!==null&&Pc(o)){var c=s.start,u=s.end;if(u===void 0&&(u=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(u,o.value.length);else{var h=o.ownerDocument||document,d=h&&h.defaultView||window;if(d.getSelection){var f=d.getSelection(),b=o.textContent.length,y=Math.min(s.start,b),N=s.end===void 0?y:Math.min(s.end,b);!f.extend&&y>N&&(l=N,N=y,y=l);var m=rf(o,y),p=rf(o,N);if(m&&p&&(f.rangeCount!==1||f.anchorNode!==m.node||f.anchorOffset!==m.offset||f.focusNode!==p.node||f.focusOffset!==p.offset)){var g=h.createRange();g.setStart(m.node,m.offset),f.removeAllRanges(),y>N?(f.addRange(g),f.extend(p.node,p.offset)):(g.setEnd(p.node,p.offset),f.addRange(g))}}}}for(h=[],f=o;f=f.parentNode;)f.nodeType===1&&h.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<h.length;o++){var v=h[o];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}Ki=!!xc,wc=xc=null}finally{Te=r,Ne.p=i,$.T=a}}e.current=t,Ze=2}}function gc(){if(Ze===2){Ze=0;var e=fn,t=$a,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=$.T,$.T=null;var a=Ne.p;Ne.p=2;var i=Te;Te|=4;try{vm(e,t.alternate,t)}finally{Te=i,Ne.p=a,$.T=n}}Ze=3}}function mc(){if(Ze===4||Ze===3){Ze=0;var e=_i;_i=null,f0();var t=fn,n=$a,a=Mn,i=zm,r=(a&335544064)===a?10262:10256;if((n.subtreeFlags&r)!==0||(n.flags&r)!==0?Ze=5:(Ze=0,$a=fn=null,Im(t,t.pendingLanes)),r=t.pendingLanes,r===0&&(xa=null),_c(a),n=n.stateNode,Xt&&typeof Xt.onCommitFiberRoot=="function")try{Xt.onCommitFiberRoot(al,n,void 0,(n.current.flags&128)===128)}catch{}if(i!==null){n=$.T,r=Ne.p,Ne.p=2,$.T=null;try{for(var l=t.onRecoverableError,o=0;o<i.length;o++){var s=i[o];l(s.value,{componentStack:s.stack})}}finally{$.T=n,Ne.p=r}}if(i=Bi,l=Li,Li=null,i!==null&&(Bi=null,l===null&&(l=[]),e!==null))for(s=0;s<i.length;s++)n=(0,i[s])(l),n!==void 0&&e.finished.finally(n);(Mn&3)!==0&&os(),zn(t),r=t.pendingLanes,(a&261930)!==0&&(r&42)!==0?t===so?Vr++:(Vr=0,so=t):(Vr=0,so=null),dl(0,!1)}}function Im(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,sl(t)))}function os(){return _i!==null&&(_i.skipTransition(),_i=null),hc(),gc(),mc(),vc()}function vc(){if(Ze!==5)return!1;var e=fn,t=pc;pc=0;var n=_c(Mn),a=$.T,i=Ne.p;try{Ne.p=32>n?32:n,$.T=null,n=fc,fc=null;var r=fn,l=Mn;if(Ze=0,$a=fn=null,Mn=0,(Te&6)!==0)throw Error(C(331));var o=Te;if(Te|=4,Mm(r.current),Tm(r,r.current,l,n),Te=o,dl(0,!1),Xt&&typeof Xt.onPostCommitFiberRoot=="function")try{Xt.onPostCommitFiberRoot(al,r)}catch{}return!0}finally{Ne.p=i,$.T=a,Im(e,t)}}function Gf(e,t,n){t=rn(n,t),t=Fu(e.stateNode,t,2),e=va(e,t,2),e!==null&&(rl(e,2),zn(e))}function Oe(e,t,n){if(e.tag===3)Gf(e,e,n);else for(;t!==null;){if(t.tag===3){Gf(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(xa===null||!xa.has(a))){e=rn(n,e),n=nm(2),a=va(t,n,2),a!==null&&(am(n,a,t,e),rl(a,2),zn(a));break}}t=t.return}}function pu(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new Y1;var i=new Set;a.set(t,i)}else i=a.get(t),i===void 0&&(i=new Set,a.set(t,i));i.has(n)||(vd=!0,i.add(n),e=$1.bind(null,e,t,n),t.then(e,e))}function $1(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,He===e&&(ge&n)===n&&((Je===4||Je===3&&(ge&62914560)===ge&&300>Qt()-is)&&(Te&2)===0?qi(e,0):Lo|=n,Ii===ge&&(Ii=0)),zn(e)}function jm(e,t){t===0&&(t=zh()),e=ai(e,t),e!==null&&(rl(e,t),zn(e))}function ey(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),jm(e,n)}function ty(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(C(314))}a!==null&&a.delete(t),jm(e,n)}function ny(e,t){return zc(e,t)}var Gi=null,hi=null,bc=!1,Po=!1,fu=!1,fa=0;function zn(e){e!==hi&&e.next===null&&(hi===null?Gi=hi=e:hi=hi.next=e),Po=!0,bc||(bc=!0,iy())}function dl(e,t){if(!fu&&Po){fu=!0;do for(var n=!1,a=Gi;a!==null;){if(!t)if(e!==0){var i=a.pendingLanes;if(i===0)var r=0;else{var l=a.suspendedLanes,o=a.pingedLanes;r=(1<<31-Kt(42|e)+1)-1,r&=i&~(l&~o),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,Yf(a,r))}else r=ge,r=Go(a,a===He?r:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(r&3)===0||il(a,r)||(n=!0,Yf(a,r));a=a.next}while(n);fu=!1}}function ay(){qm()}function qm(){Po=bc=!1;var e=0;fa!==0&&fy()&&(e=fa);for(var t=Qt(),n=null,a=Gi;a!==null;){var i=a.next,r=Gm(a,t);r===0?(a.next=null,n===null?Gi=i:n.next=i,i===null&&(hi=n)):(n=a,(e!==0||(r&3)!==0)&&(Po=!0)),a=i}Ze!==0&&Ze!==5||dl(e,!1),fa!==0&&(fa=0)}function Gm(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,i=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var l=31-Kt(r),o=1<<l,s=i[l];s===-1?((o&n)===0||(o&a)!==0)&&(i[l]=w0(o,t)):s<=t&&(e.expiredLanes|=o),r&=~o}if(t=He,n=ge,n=Go(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(De===2||De===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Ys(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||il(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&Ys(a),_c(n)){case 2:case 8:n=Mh;break;case 32:n=bo;break;case 268435456:n=Rh;break;default:n=bo}return a=Ym.bind(null,e),n=zc(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&Ys(a),e.callbackPriority=2,e.callbackNode=null,2}function Ym(e,t){if(Ze!==0&&Ze!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(os()&&e.callbackNode!==n)return null;var a=ge;return a=Go(e,e===He?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(_m(e,a,t),Gm(e,Qt()),e.callbackNode!=null&&e.callbackNode===n?Ym.bind(null,e):null)}function Yf(e,t){if(os())return null;_m(e,t,!0)}function iy(){gy(function(){(Te&6)!==0?zc(Eh,ay):qm()})}function yd(){if(fa===0){var e=Za;e===0&&(e=Ml,Ml<<=1,(Ml&261888)===0&&(Ml=256)),fa=e}return fa}function Qf(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Fl(e)}function ry(e,t,n,a,i){if(t==="submit"&&n&&n.stateNode===i){var r=Qf((i[Ut]||null).action),l=a.submitter;l&&(t=(t=l[Ut]||null)?Qf(t.formAction):l.getAttribute("formAction"),t!==null&&(r=t,l=null));var o=new Qo("action","action",null,a,i);e.push({event:o,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(fa!==0){var s=new FormData(i,l);Ku(n,{pending:!0,data:s,method:i.method,action:r},null,s)}}else typeof r=="function"&&(o.preventDefault(),s=new FormData(i,l),Ku(n,{pending:!0,data:s,method:i.method,action:r},r,s))},currentTarget:i}]})}}for(Gl=0;Gl<Hu.length;Gl++)Yl=Hu[Gl],Xf=Yl.toLowerCase(),Kf=Yl[0].toUpperCase()+Yl.slice(1),hn(Xf,"on"+Kf);var Yl,Xf,Kf,Gl;hn(ag,"onAnimationEnd");hn(ig,"onAnimationIteration");hn(rg,"onAnimationStart");hn("dblclick","onDoubleClick");hn("focusin","onFocus");hn("focusout","onBlur");hn(m1,"onTransitionRun");hn(v1,"onTransitionStart");hn(b1,"onTransitionCancel");hn(lg,"onTransitionEnd");Ui("onMouseEnter",["mouseout","mouseover"]);Ui("onMouseLeave",["mouseout","mouseover"]);Ui("onPointerEnter",["pointerout","pointerover"]);Ui("onPointerLeave",["pointerout","pointerover"]);ti("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ti("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ti("onBeforeInput",["compositionend","keypress","textInput","paste"]);ti("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ti("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ti("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ly=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Zr));function Qm(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],i=a.event;a=a.listeners;e:{var r=void 0;if(t)for(var l=a.length-1;0<=l;l--){var o=a[l],s=o.instance,c=o.currentTarget;if(o=o.listener,s!==r&&i.isPropagationStopped())break e;r=o,i.currentTarget=c;try{r(i)}catch(u){xo(u)}i.currentTarget=null,r=s}else for(l=0;l<a.length;l++){if(o=a[l],s=o.instance,c=o.currentTarget,o=o.listener,s!==r&&i.isPropagationStopped())break e;r=o,i.currentTarget=c;try{r(i)}catch(u){xo(u)}i.currentTarget=null,r=s}}}}function fe(e,t){var n=t[Ip];n===void 0&&(n=t[Ip]=new Set);var a=e+"__bubble";n.has(a)||(Xm(t,e,2,!1),n.add(a))}function hu(e,t,n){var a=0;t&&(a|=4),Xm(n,e,a,t)}var Ql="_reactListening"+Math.random().toString(36).slice(2);function xd(e){if(!e[Ql]){e[Ql]=!0,Uh.forEach(function(n){n!=="selectionchange"&&(ly.has(n)||hu(n,!1,e),hu(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ql]||(t[Ql]=!0,hu("selectionchange",!1,t))}}function Xm(e,t,n,a){switch(vv(t)){case 2:var i=Wy;break;case 8:i=$y;break;default:i=Nd}n=i.bind(null,t,n,e),i=void 0,!Ou||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function gu(e,t,n,a,i){var r=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var l=a.tag;if(l===3||l===4){var o=a.stateNode.containerInfo;if(o===i)break;if(l===4)for(l=a.return;l!==null;){var s=l.tag;if((s===3||s===4)&&l.stateNode.containerInfo===i)return;l=l.return}for(;o!==null;){if(l=Va(o),l===null)return;if(s=l.tag,s===5||s===6||s===26||s===27){a=r=l;continue e}o=o.parentNode}}a=a.return}Qh(function(){var c=r,u=Lc(n),h=[];e:{var d=og.get(e);if(d!==void 0){var f=Qo,b=e;switch(e){case"keypress":if(Wl(n)===0)break e;case"keydown":case"keyup":f=Q0;break;case"focusin":b="focus",f=Js;break;case"focusout":b="blur",f=Js;break;case"beforeblur":case"afterblur":f=Js;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Zp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=_0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=J0;break;case ag:case ig:case rg:f=H0;break;case lg:f=$0;break;case"scroll":case"scrollend":f=z0;break;case"wheel":f=t1;break;case"copy":case"cut":case"paste":f=V0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Jp;break;case"submit":f=Z0;break;case"toggle":case"beforetoggle":f=a1}var y=(t&4)!==0,N=!y&&(e==="scroll"||e==="scrollend"),m=y?d!==null?d+"Capture":null:d;y=[];for(var p=c,g;p!==null;){var v=p;if(g=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||g===null||m===null||(v=Ir(p,m),v!=null&&y.push(Fr(p,v,g))),N)break;p=p.return}0<y.length&&(d=new f(d,b,null,n,u),h.push({event:d,listeners:y}))}}if((t&7)===0){e:{if(f=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",f&&n!==zu&&(b=n.relatedTarget||n.fromElement)&&(Va(b)||b[Fi]))break e;(d||f)&&(b=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,d?(f=n.relatedTarget||n.toElement,d=c,f=f?Va(f):null,f!==null&&(N=nl(f),y=f.tag,f!==N||y!==5&&y!==27&&y!==6)&&(f=null)):(d=null,f=c),d!==f&&(y=Zp,v="onMouseLeave",m="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(y=Jp,v="onPointerLeave",m="onPointerEnter",p="pointer"),N=d==null?b:Ar(d),g=f==null?b:Ar(f),b=new y(v,p+"leave",d,n,u),b.target=N,b.relatedTarget=g,v=null,Va(u)===c&&(y=new y(m,p+"enter",f,n,u),y.target=g,y.relatedTarget=N,v=y),N=v,y=d&&f?xu(d,f,oy):null,d!==null&&Zf(h,b,d,y,!1),f!==null&&N!==null&&Zf(h,N,f,y,!0)))}e:{if(d=c?Ar(c):window,f=d.nodeName&&d.nodeName.toLowerCase(),f==="select"||f==="input"&&d.type==="file")var x=tf;else if(ef(d))if(Wh)x=f1;else{x=d1;var T=c1}else f=d.nodeName,!f||f.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?c&&Bc(c.elementType)&&(x=tf):x=p1;if(x&&(x=x(e,c))){Jh(h,x,n,u);break e}T&&T(e,d,c)}switch(T=c?Ar(c):window,e){case"focusin":(ef(T)||T.contentEditable==="true")&&(xi=T,Bu=c,Mr=null);break;case"focusout":Mr=Bu=xi=null;break;case"mousedown":Lu=!0;break;case"contextmenu":case"mouseup":case"dragend":Lu=!1,lf(h,n,u);break;case"selectionchange":if(g1)break;case"keydown":case"keyup":lf(h,n,u)}var E;if(Vc)e:{switch(e){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else yi?Zh(e,n)&&(M="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(Kh&&n.locale!=="ko"&&(yi||M!=="onCompositionStart"?M==="onCompositionEnd"&&yi&&(E=Xh()):(ua=u,Hc="value"in ua?ua.value:ua.textContent,yi=!0)),T=Io(c,M),0<T.length&&(M=new Fp(M,e,null,n,u),h.push({event:M,listeners:T}),E?M.data=E:(E=Fh(n),E!==null&&(M.data=E)))),(E=r1?l1(e,n):o1(e,n))&&(M=Io(c,"onBeforeInput"),0<M.length&&(T=new Fp("onBeforeInput","beforeinput",null,n,u),h.push({event:T,listeners:M}),T.data=E)),ry(h,e,c,n,u)}Qm(h,t)})}function Fr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Io(e,t){for(var n=t+"Capture",a=[];e!==null;){var i=e,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=Ir(e,n),i!=null&&a.unshift(Fr(e,i,r)),i=Ir(e,t),i!=null&&a.push(Fr(e,i,r))),e.tag===3)return a;e=e.return}return[]}function oy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Zf(e,t,n,a,i){for(var r=t._reactName,l=[];n!==null&&n!==a;){var o=n,s=o.alternate,c=o.stateNode;if(o=o.tag,s!==null&&s===a)break;o!==5&&o!==26&&o!==27||c===null||(s=c,i?(c=Ir(n,r),c!=null&&l.unshift(Fr(n,c,s))):i||(c=Ir(n,r),c!=null&&l.push(Fr(n,c,s)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}var sy=/\r\n?/g,uy=/\u0000|\uFFFD/g;function Ff(e){return(typeof e=="string"?e:""+e).replace(sy,`
`).replace(uy,"")}function Km(e,t){return t=Ff(t),Ff(e)===t}function ze(e,t,n,a,i,r){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Vi(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Vi(e,""+a);else return;break;case"className":zl(e,"class",a);break;case"tabIndex":zl(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":zl(e,n,a);break;case"style":Yh(e,a,r);return;case"data":if(t!=="object"){zl(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Fl(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(t!=="input"&&ze(e,t,"name",i.name,i,null),ze(e,t,"formEncType",i.formEncType,i,null),ze(e,t,"formMethod",i.formMethod,i,null),ze(e,t,"formTarget",i.formTarget,i,null)):(ze(e,t,"encType",i.encType,i,null),ze(e,t,"method",i.method,i,null),ze(e,t,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Fl(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Cn);return;case"onScroll":a!=null&&fe("scroll",e);return;case"onScrollEnd":a!=null&&fe("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(C(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(C(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Fl(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":fe("beforetoggle",e),fe("toggle",e),Zl(e,"popover",a);break;case"xlinkActuate":Hn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Hn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Hn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Hn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Hn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Hn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Hn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Hn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Hn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Zl(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=R0.get(n)||n,Zl(e,n,a);else return}ke=!0}function yc(e,t,n,a,i,r){switch(n){case"style":Yh(e,a,r);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(C(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(C(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")Vi(e,a);else if(typeof a=="number"||typeof a=="bigint")Vi(e,""+a);else return;break;case"onScroll":a!=null&&fe("scroll",e);return;case"onScrollEnd":a!=null&&fe("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Cn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Vh.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),r=n.slice(2,i?n.length-7:void 0),t=e[Ut]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(r,t,i),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(r,a,i);break e}ke=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):Zl(e,n,a)}return}ke=!0}function yt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":fe("error",e),fe("load",e);var a=!1,i=!1,r;for(r in n)if(n.hasOwnProperty(r)){var l=n[r];if(l!=null)switch(r){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(C(137,t));default:ze(e,t,r,l,n,null)}}i&&ze(e,t,"srcSet",n.srcSet,n,null),a&&ze(e,t,"src",n.src,n,null);return;case"input":fe("invalid",e);var o=r=l=i=null,s=null,c=null;for(a in n)if(n.hasOwnProperty(a)){var u=n[a];if(u!=null)switch(a){case"name":i=u;break;case"type":l=u;break;case"checked":s=u;break;case"defaultChecked":c=u;break;case"value":r=u;break;case"defaultValue":o=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(C(137,t));break;default:ze(e,t,a,u,n,null)}}jh(e,r,o,s,c,l,i,!1);return;case"select":fe("invalid",e),a=l=r=null;for(i in n)if(n.hasOwnProperty(i)&&(o=n[i],o!=null))switch(i){case"value":r=o;break;case"defaultValue":l=o;break;case"multiple":a=o;default:ze(e,t,i,o,n,null)}t=r,n=l,e.multiple=!!a,t!=null?Ei(e,!!a,t,!1):n!=null&&Ei(e,!!a,n,!0);return;case"textarea":fe("invalid",e),r=i=a=null;for(l in n)if(n.hasOwnProperty(l)&&(o=n[l],o!=null))switch(l){case"value":a=o;break;case"defaultValue":i=o;break;case"children":r=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(C(91));break;default:ze(e,t,l,o,n,null)}Gh(e,a,i,r);return;case"option":for(s in n)if(n.hasOwnProperty(s)&&(a=n[s],a!=null))switch(s){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:ze(e,t,s,a,n,null)}return;case"dialog":fe("beforetoggle",e),fe("toggle",e),fe("cancel",e),fe("close",e);break;case"iframe":case"object":fe("load",e);break;case"video":case"audio":for(a=0;a<Zr.length;a++)fe(Zr[a],e);break;case"image":fe("error",e),fe("load",e);break;case"details":fe("toggle",e);break;case"embed":case"source":case"link":fe("error",e),fe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(a=n[c],a!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(C(137,t));default:ze(e,t,c,a,n,null)}return;default:if(Bc(t)){for(u in n)n.hasOwnProperty(u)&&(a=n[u],a!==void 0&&yc(e,t,u,a,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(a=n[o],a!=null&&ze(e,t,o,a,n,null))}var cy={};function dy(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,l=null,o=null,s=null,c=null,u=null;for(f in n){var h=n[f];if(n.hasOwnProperty(f)&&h!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":s=h;default:a.hasOwnProperty(f)||ze(e,t,f,null,a,h)}}for(var d in a){var f=a[d];if(h=n[d],a.hasOwnProperty(d)&&(f!=null||h!=null))switch(d){case"type":f!==h&&(ke=!0),r=f;break;case"name":f!==h&&(ke=!0),i=f;break;case"checked":f!==h&&(ke=!0),c=f;break;case"defaultChecked":f!==h&&(ke=!0),u=f;break;case"value":f!==h&&(ke=!0),l=f;break;case"defaultValue":f!==h&&(ke=!0),o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(C(137,t));break;default:f!==h&&ze(e,t,d,f,a,h)}}Du(e,l,o,s,c,u,r,i);return;case"select":f=l=o=d=null;for(r in n)if(s=n[r],n.hasOwnProperty(r)&&s!=null)switch(r){case"value":break;case"multiple":f=s;default:a.hasOwnProperty(r)||ze(e,t,r,null,a,s)}for(i in a)if(r=a[i],s=n[i],a.hasOwnProperty(i)&&(r!=null||s!=null))switch(i){case"value":r!==s&&(ke=!0),d=r;break;case"defaultValue":r!==s&&(ke=!0),o=r;break;case"multiple":r!==s&&(ke=!0),l=r;default:r!==s&&ze(e,t,i,r,a,s)}t=o,n=l,a=f,d!=null?Ei(e,!!n,d,!1):!!a!=!!n&&(t!=null?Ei(e,!!n,t,!0):Ei(e,!!n,n?[]:"",!1));return;case"textarea":f=d=null;for(o in n)if(i=n[o],n.hasOwnProperty(o)&&i!=null&&!a.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:ze(e,t,o,null,a,i)}for(l in a)if(i=a[l],r=n[l],a.hasOwnProperty(l)&&(i!=null||r!=null))switch(l){case"value":i!==r&&(ke=!0),d=i;break;case"defaultValue":i!==r&&(ke=!0),f=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(C(91));break;default:i!==r&&ze(e,t,l,i,a,r)}qh(e,d,f);return;case"option":for(var b in n)if(d=n[b],n.hasOwnProperty(b)&&d!=null&&!a.hasOwnProperty(b))switch(b){case"selected":e.selected=!1;break;default:ze(e,t,b,null,a,d)}for(s in a)if(d=a[s],f=n[s],a.hasOwnProperty(s)&&d!==f&&(d!=null||f!=null))switch(s){case"selected":d!==f&&(ke=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:ze(e,t,s,d,a,f)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var y in n)d=n[y],n.hasOwnProperty(y)&&d!=null&&!a.hasOwnProperty(y)&&ze(e,t,y,null,a,d);for(c in a)if(d=a[c],f=n[c],a.hasOwnProperty(c)&&d!==f&&(d!=null||f!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(C(137,t));break;default:ze(e,t,c,d,a,f)}return;default:if(Bc(t)){for(var N in n)d=n[N],n.hasOwnProperty(N)&&d!==void 0&&!a.hasOwnProperty(N)&&yc(e,t,N,void 0,a,d);for(u in a)d=a[u],f=n[u],!a.hasOwnProperty(u)||d===f||d===void 0&&f===void 0||yc(e,t,u,d,a,f);return}}for(var m in n)d=n[m],n.hasOwnProperty(m)&&d!=null&&!a.hasOwnProperty(m)&&ze(e,t,m,null,a,d);for(h in a)d=a[h],f=n[h],!a.hasOwnProperty(h)||d===f||d==null&&f==null||ze(e,t,h,d,a,f)}function Jf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function py(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var i=n[a],r=i.transferSize,l=i.initiatorType,o=i.duration;if(r&&o&&Jf(l)){for(l=0,o=i.responseEnd,a+=1;a<n.length;a++){var s=n[a],c=s.startTime;if(c>o)break;var u=s.transferSize,h=s.initiatorType;u&&Jf(h)&&(s=s.responseEnd,l+=u*(s<o?1:(o-c)/(s-c)))}if(--a,t+=8*(r+l)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var xc=null,wc=null;function Jr(e){return e.nodeType===9?e:e.ownerDocument}function Wf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Zm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Fm(e,t,n,a){return n=Jr(n).createElement(e),n[gt]=a,n[Ut]=t,yt(n,e,t),pt(n),n}function Sc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mu=null;function fy(){var e=window.event;return e&&e.type==="popstate"?e===mu?!1:(mu=e,!0):(mu=null,!1)}var wd=typeof setTimeout=="function"?setTimeout:void 0,hy=typeof clearTimeout=="function"?clearTimeout:void 0,$f=typeof Promise=="function"?Promise:void 0,eh=typeof requestAnimationFrame=="function"?requestAnimationFrame:wd,gy=typeof queueMicrotask=="function"?queueMicrotask:typeof $f<"u"?function(e){return $f.resolve(null).then(e).catch(my)}:wd;function my(e){setTimeout(function(){throw e})}function Ra(e){return e==="head"}function th(e,t){var n=t,a=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(i),Zi(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")bu(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,bu(n);for(var r=n.firstChild;r;){var l=r.nextSibling,o=r.nodeName;r[ll]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=l}}else n==="body"&&bu(e.ownerDocument.body);n=i}while(n);Zi(t)}function nh(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function Jm(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var i=a=0;i<t.length;i++){var r=t[i];0<r.width&&0<r.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Wm(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function $m(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function kc(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return $m(t,n,e)}function vy(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return $m(t,n,e)}function by(e){return e.documentElement.clientHeight}function yy(e){this.addEventListener("load",e),this.addEventListener("error",e)}function xy(e,t,n,a,i,r,l,o,s){var c=t.nodeType===9?t:t.ownerDocument;try{var u=c.startViewTransition({update:function(){var d=c.defaultView,f=d.navigation&&d.navigation.transition,b=c.fonts.status;a();var y=[];if(b==="loaded"&&(by(c),c.fonts.status==="loading"&&y.push(c.fonts.ready)),b=y.length,e!==null)for(var N=e.suspenseyImages,m=0,p=0;p<N.length;p++){var g=N[p];if(!g.complete){var v=g.getBoundingClientRect();if(0<v.bottom&&0<v.right&&v.top<d.innerHeight&&v.left<d.innerWidth){if(m+=dv(g),m>po){y.length=b;break}g=new Promise(yy.bind(g)),y.push(g)}}}if(0<y.length)return d=Promise.race([Promise.all(y),new Promise(function(x){return setTimeout(x,500)})]).then(i,i),(f?Promise.allSettled([f.finished,d]):d).then(r,r);if(i(),f)return f.finished.then(r,r);r()},types:n});c.__reactViewTransition=u;var h=[];return u.ready.then(function(){for(var d=c.documentElement.getAnimations({subtree:!0}),f=0;f<d.length;f++){var b=d[f],y=b.effect,N=y.pseudoElement;if(N!=null&&N.startsWith("::view-transition")){h.push(b),b=y.getKeyframes();for(var m=N=void 0,p=!0,g=0;g<b.length;g++){var v=b[g],x=v.width;if(N===void 0)N=x;else if(N!==x){p=!1;break}if(x=v.height,m===void 0)m=x;else if(m!==x){p=!1;break}delete v.width,delete v.height,v.transform==="none"&&delete v.transform}p&&N!==void 0&&m!==void 0&&(y.setKeyframes(b),p=getComputedStyle(y.target,y.pseudoElement),p.width!==N||p.height!==m)&&(p=b[0],p.width=N,p.height=m,p=b[b.length-1],p.width=N,p.height=m,y.setKeyframes(b))}}l()},function(d){c.__reactViewTransition===u&&(c.__reactViewTransition=null);try{if(typeof d=="object"&&d!==null)switch(d.name){case"InvalidStateError":(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null)}d!==null&&s(d)}finally{a(),i(),l()}}),u.finished.finally(function(){for(var d=0;d<h.length;d++)h[d].cancel();c.__reactViewTransition===u&&(c.__reactViewTransition=null),o()}),u}catch{return a(),i(),l(),null}}function Pa(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Pa.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ue({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Pa.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],i=0;i<n.length;i++){var r=n[i].effect;r!==null&&r.target===e&&r.pseudoElement===t&&a.push(n[i])}return a};Pa.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function ev(e){return{name:e,group:new Pa("group",e),imagePair:new Pa("image-pair",e),old:new Pa("old",e),new:new Pa("new",e)}}function Jt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Jt.prototype.addEventListener=function(e,t,n){var a=null,i=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(tv(r,e,t,n)===-1){var l=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(s){l.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),a!==null&&(i=l.removeEventListener.bind(l,e,t,n),a.addEventListener("abort",i,{once:!0}),i=a.removeEventListener.bind(a,"abort",i)),a=Yi(n),r.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:i}),Ht(this._fragmentFiber.child,!1,wy,e,o,a)}this._eventListeners=r}};function wy(e,t,n,a){return rt(e).addEventListener(t,n,a),!1}Jt.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=tv(a,e,t,n),t!==-1)){var i=a[t];n=i.attachedListener;var r=i.cleanup;i=Yi(i.optionsOrUseCapture),Ht(this._fragmentFiber.child,!1,Sy,e,n,i),a.splice(t,1),r!==null&&r()}};function Sy(e,t,n,a){return rt(e).removeEventListener(t,n,a),!1}function Yi(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function ah(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function tv(e,t,n,a){if(e.length===0)return-1;a=ah(a);for(var i=0;i<e.length;i++){var r=e[i];if(r.type===t&&r.listener===n&&ah(r.optionsOrUseCapture)===a)return i}return-1}Jt.prototype.dispatchEvent=function(e){var t=ei(this._fragmentFiber);if(t===null)return!0;t=rt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var i=0;i<n.length;i++){var r=n[i];a.addEventListener(r.type,r.attachedListener,Yi(r.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(i=0;i<n.length;i++)r=n[i],a.removeEventListener(r.type,r.attachedListener,Yi(r.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};Jt.prototype.focus=function(e){Ht(this._fragmentFiber.child,!0,nv,e,void 0,void 0)};function nv(e,t){return e.tag===6?!1:(e=rt(e),_y(e,t))}Jt.prototype.focusLast=function(e){var t=[];Ht(this._fragmentFiber.child,!0,Sd,t,void 0,void 0);for(var n=t.length-1;0<=n&&!nv(t[n],e);n--);};function Sd(e,t){return t.push(e),!1}Jt.prototype.blur=function(){var e=ei(this._fragmentFiber);e!==null&&(e=rt(e),e=Jr(e).activeElement,e!==null&&Ht(this._fragmentFiber.child,!1,ky,e,void 0,void 0))};function ky(e,t){return e.tag===6?!1:(e=rt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Jt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Ht(this._fragmentFiber.child,!1,Ay,e,void 0,void 0)};function Ay(e,t){return e.tag===6||(e=rt(e),t.observe(e)),!1}Jt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Ht(this._fragmentFiber.child,!1,Cy,e,void 0,void 0);for(var n=t=0;n<pn.length;n++){var a=pn[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):pn[t++]=a}pn.length=t}};function Cy(e,t){return e.tag===6||(e=rt(e),t.unobserve(e)),!1}var pn=[],vu=!1;function Ty(e,t,n){pn.push({fragmentInstance:e,observer:t,instance:n}),vu||(vu=!0,By(function(){vu=!1;var a=pn;pn=[];for(var i=0;i<a.length;i++){var r=a[i];r.observer.unobserve(r.instance)}}))}Jt.prototype.getClientRects=function(){var e=[];return Ht(this._fragmentFiber.child,!1,Ny,e,void 0,void 0),e};function Ny(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=rt(e),t.push.apply(t,e.getClientRects());return!1}Jt.prototype.getRootNode=function(e){var t=ei(this._fragmentFiber);return t===null?this:rt(t).getRootNode(e)};Jt.prototype.compareDocumentPosition=function(e){var t=ei(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Ht(this._fragmentFiber.child,!1,Sd,n,void 0,void 0);var a=rt(t);if(n.length===0){if(n=a,Bp(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=a=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Ah(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=rt(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=rt(n[0]),i=rt(n[n.length-1]);var r=Bp(this._fragmentFiber)?t.parentElement:a;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var l=t.compareDocumentPosition(e),o=i.compareDocumentPosition(e),s=l&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=a&&r&&l&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||r&&i===e||s||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!r&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:l,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ey(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ey(e,t,n,a,i){var r=Va(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){n=!0;break e}r=r.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=i.ownerDocument,i===r||i===r.documentElement||i===r.body;e:{for(r=t,t=ei(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===n)&&(t=xu(n,r,Lp),t===null?t=!1:(Ht(t,!0,i0,r,n),r=gi,gi=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===a)&&(t=xu(a,r,Lp),t===null?t=!1:(Ht(t,!0,r0,r,a),r=gi,yu=gi=null,t=r!==null)),t):!1}function ih(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Jt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(C(566));var t=[];Ht(this._fragmentFiber.child,!1,Sd,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=Ah(this._fragmentFiber);if(a=n?a[1]||a[0]||ei(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=rt(a),ih(e,n);return}if(a=rt(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var i=t[a];i.tag===6?(i=rt(i),ih(i,n)):rt(i).scrollIntoView(e),a+=n?-1:1}};function My(e,t){return e=rt(e),av(e,t),!1}function av(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function iv(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.addEventListener(i.type,i.attachedListener,Yi(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){for(var l=0,o=0;o<pn.length;o++){var s=pn[o];(s.fragmentInstance!==t||s.observer!==r||s.instance!==e)&&(pn[l++]=s)}pn.length=l,r.observe(e)}),av(e,t))}function Ry(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.removeEventListener(i.type,i.attachedListener,Yi(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){typeof r.rootMargin=="string"?Ty(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Ac(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Ac(n),Yo(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Dy(e,t,n,a){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[ll])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=on(e.nextSibling),e===null)break}return null}function zy(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=on(e.nextSibling),e===null))return null;return e}function rv(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=on(e.nextSibling),e===null))return null;return e}function Cc(e){return e.data==="$?"||e.data==="$~"}function kd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Oy(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function on(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Tc=null;function rh(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return on(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function lh(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function _y(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function By(e){eh(function(){eh(function(t){return e(t)})})}function lv(e,t,n){switch(t=Jr(n),e){case"html":if(e=t.documentElement,!e)throw Error(C(452));return e;case"head":if(e=t.head,!e)throw Error(C(453));return e;case"body":if(e=t.body,!e)throw Error(C(454));return e;default:throw Error(C(451))}}function ov(e,t,n){for(var a in n){var i=n[a];n.hasOwnProperty(a)&&i!=null&&ze(e,t,a,null,cy,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Cn&&(e.onclick=null),Yo(e)}function bu(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Yo(e)}var sn=new Map,oh=new Set;function Wr(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Jn=Ne.d;Ne.d={f:Ly,r:Hy,D:Uy,C:Vy,L:Py,m:Iy,X:qy,S:jy,M:Gy};function Ly(){var e=Jn.f(),t=rs();return e||t}function Hy(e){var t=Ji(e);t!==null&&t.tag===5&&t.type==="form"?Yg(t):Jn.r(e)}var tr=typeof document>"u"?null:document;function sv(e,t,n){var a=tr;if(a&&typeof t=="string"&&t){var i=an(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),oh.has(i)||(oh.add(i),e={rel:e,crossOrigin:n,href:t},a.querySelector(i)===null&&(t=a.createElement("link"),yt(t,"link",e),pt(t),a.head.appendChild(t)))}}function Uy(e){Jn.D(e),sv("dns-prefetch",e,null)}function Vy(e,t){Jn.C(e,t),sv("preconnect",e,t)}function Py(e,t,n){Jn.L(e,t,n);var a=tr;if(a&&e&&t){var i='link[rel="preload"][as="'+an(t)+'"]';t==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+an(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+an(n.imageSizes)+'"]')):i+='[href="'+an(e)+'"]';var r=i;switch(t){case"style":r=Qi(e);break;case"script":r=nr(e)}if(!(sn.has(r)||(e=Ue({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),sn.set(r,e),a.querySelector(i)!==null||t==="style"&&a.querySelector(pl(r))||t==="script"&&a.querySelector(fl(r))))){var l=a.createElement("link");yt(l,"link",e),t==="style"&&(l[yo]=!0,l.onload=l.onerror=function(){Hh(l)}),pt(l),a.head.appendChild(l)}}}function Iy(e,t){Jn.m(e,t);var n=tr;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+an(a)+'"][href="'+an(e)+'"]',r=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=nr(e)}if(!sn.has(r)&&(e=Ue({rel:"modulepreload",href:e},t),sn.set(r,e),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(fl(r)))return}a=n.createElement("link"),yt(a,"link",e),pt(a),n.head.appendChild(a)}}}function jy(e,t,n){Jn.S(e,t,n);var a=tr;if(a&&e){var i=Ni(a).hoistableStyles,r=Qi(e);t=t||"default";var l=i.get(r);if(!l){var o={loading:0,preload:null};if(l=a.querySelector(pl(r)))o.loading=5;else{e=Ue({rel:"stylesheet",href:e,"data-precedence":t},n),(n=sn.get(r))&&Ad(e,n);var s=l=a.createElement("link");pt(s),yt(s,"link",e),s._p=new Promise(function(c,u){s.onload=c,s.onerror=u}),s.addEventListener("load",function(){o.loading|=1}),s.addEventListener("error",function(){o.loading|=2}),o.loading|=4,uo(l,t,a)}l={type:"stylesheet",instance:l,count:1,state:o},i.set(r,l)}}}function qy(e,t){Jn.X(e,t);var n=tr;if(n&&e){var a=Ni(n).hoistableScripts,i=nr(e),r=a.get(i);r||(r=n.querySelector(fl(i)),r||(e=Ue({src:e,async:!0},t),(t=sn.get(i))&&Cd(e,t),r=n.createElement("script"),pt(r),yt(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function Gy(e,t){Jn.M(e,t);var n=tr;if(n&&e){var a=Ni(n).hoistableScripts,i=nr(e),r=a.get(i);r||(r=n.querySelector(fl(i)),r||(e=Ue({src:e,async:!0,type:"module"},t),(t=sn.get(i))&&Cd(e,t),r=n.createElement("script"),pt(r),yt(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function sh(e,t,n,a){var i=(i=ha.current)?Wr(i):null;if(!i)throw Error(C(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Qi(n.href),t=Ni(i).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Qi(n.href);var r=Ni(i).hoistableStyles,l=r.get(e);if(l||(i=i.ownerDocument||i,l={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,l),(r=i.querySelector(pl(e)))?r._p||(l.instance=r,l.state.loading=5):(r=sn.get(e),r||(r={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},sn.set(e,r)),Yy(i,e,r,l.state))),t&&a===null)throw Error(C(528,""));return l}if(t&&a!==null)throw Error(C(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=nr(n),t=Ni(i).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(C(444,e))}}function Qi(e){return'href="'+an(e)+'"'}function pl(e){return'link[rel="stylesheet"]['+e+"]"}function uv(e){return Ue({},e,{"data-precedence":e.precedence,precedence:null})}function Yy(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[yo]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[yo]=!0,t.onload=t.onerror=Hh.bind(null,t),yt(t,"link",n),pt(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function nr(e){return'[src="'+an(e)+'"]'}function fl(e){return"script[async]"+e}function uh(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+an(n.href)+'"]');if(a)return t.instance=a,pt(a),a;var i=Ue({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),pt(a),yt(a,"style",i),uo(a,n.precedence,e),t.instance=a;case"stylesheet":i=Qi(n.href);var r=e.querySelector(pl(i));if(r)return t.state.loading|=4,t.instance=r,pt(r),r;a=uv(n),(i=sn.get(i))&&Ad(a,i),r=(e.ownerDocument||e).createElement("link"),pt(r);var l=r;return l._p=new Promise(function(o,s){l.onload=o,l.onerror=s}),yt(r,"link",a),t.state.loading|=4,uo(r,n.precedence,e),t.instance=r;case"script":return r=nr(n.src),(i=e.querySelector(fl(r)))?(t.instance=i,pt(i),i):(a=n,(i=sn.get(r))&&(a=Ue({},n),Cd(a,i)),e=e.ownerDocument||e,i=e.createElement("script"),pt(i),yt(i,"link",a),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(C(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,uo(a,n.precedence,e));return t.instance}function uo(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,r=i,l=0;l<a.length;l++){var o=a[l];if(o.dataset.precedence===t)r=o;else if(r!==i)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Ad(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Cd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var co=null;function ch(e,t,n){if(co===null){var a=new Map,i=co=new Map;i.set(n,a)}else i=co,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var r=n[i];if(!(r[ll]||r[gt]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var l=r.getAttribute(t)||"";l=e+l;var o=a.get(l);o?o.push(r):a.set(l,[r])}}return a}function Nc(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Qy(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function dh(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function cv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function dv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function ph(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=dv(t),e.suspenseyImages.push(t)),e=Zy.bind(e),t.decode().then(e,e))}function Xy(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=Qi(a.href),r=t.querySelector(pl(i));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=$r.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=r,pt(r);return}r=t.ownerDocument||t,a=uv(a),(i=sn.get(i))&&Ad(a,i),r=r.createElement("link"),pt(r);var l=r;l._p=new Promise(function(o,s){l.onload=o,l.onerror=s}),yt(r,"link",a),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=$r.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var po=0;function Ky(e,t){return e.stylesheets&&e.count===0&&fo(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&fo(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&po===0&&(po=62500*py());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&fo(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>po?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function pv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)fo(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function $r(){this.count--,pv(this)}function Zy(){this.imgCount--,pv(this)}var jo=null;function fo(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,jo=new Map,t.forEach(Fy,e),jo=null,$r.call(e))}function Fy(e,t){if(!(t.state.loading&4)){var n=jo.get(e);if(n)var a=n.get(null);else{n=new Map,jo.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var l=i[r];(l.nodeName==="LINK"||l.getAttribute("media")!=="not all")&&(n.set(l.dataset.precedence,l),a=l)}a&&n.set(null,a)}i=t.instance,l=i.getAttribute("data-precedence"),r=n.get(l)||a,r===a&&n.set(null,i),n.set(l,i),this.count++,a=$r.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),r?r.parentNode.insertBefore(i,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Xi={$$typeof:An,Provider:null,Consumer:null,_currentValue:Ia,_currentValue2:Ia,_threadCount:0};function Jy(e,t,n,a,i,r,l,o,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Qs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qs(0),this.hiddenUpdates=Qs(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=l,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function fv(e,t,n,a,i,r,l,o,s,c,u,h){return e=new Jy(e,t,n,l,s,c,u,h,o),t=1,r===!0&&(t|=24),r=Bt(3,null,null,t),e.current=r,r.stateNode=e,t=Yc(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:a,isDehydrated:n,cache:t},Kc(r),e}function hv(e){return e?(e=ki,e):ki}function gv(e,t,n,a,i,r){i=hv(i),a.context===null?a.context=i:a.pendingContext=i,a=ma(t),a.payload={element:n},r=r===void 0?null:r,r!==null&&(a.callback=r),n=va(e,a,t),n!==null&&(Lt(n,e,t),Dr(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Td(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mv(e){if(e.tag===13||e.tag===31){var t=ai(e,67108864);t!==null&&Lt(t,e,67108864),Td(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=Zt();t=Oc(t);var n=ai(e,t);n!==null&&Lt(n,e,t),Td(e,t)}}var Ki=!0;function Wy(e,t,n,a){var i=$.T;$.T=null;var r=Ne.p;try{Ne.p=2,Nd(e,t,n,a)}finally{Ne.p=r,$.T=i}}function $y(e,t,n,a){var i=$.T;$.T=null;var r=Ne.p;try{Ne.p=8,Nd(e,t,n,a)}finally{Ne.p=r,$.T=i}}function Nd(e,t,n,a){if(Ki){var i=Ec(a);if(i===null)gu(e,t,a,qo,n),gh(e,a);else if(tx(i,e,t,n,a))a.stopPropagation();else if(gh(e,a),t&4&&-1<ex.indexOf(e)){for(;i!==null;){var r=Ji(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var l=La(r.pendingLanes);if(l!==0){var o=r;for(o.pendingLanes|=2,o.entangledLanes|=2;l;){var s=1<<31-Kt(l);o.entanglements[1]|=s,l&=~s}zn(r),(Te&6)===0&&(Ho=Qt()+500,dl(0,!1))}}break;case 31:case 13:o=ai(r,2),o!==null&&Lt(o,r,2),rs(),Td(r,2)}if(r=Ec(a),r===null&&gu(e,t,a,qo,n),r===i)break;i=r}i!==null&&a.stopPropagation()}else gu(e,t,a,null,n)}}function Ec(e){return e=Lc(e),Ed(e)}var qo=null;function Ed(e){if(qo=null,e=Va(e),e!==null){var t=nl(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=wh(t),e!==null)return e;e=null}else if(n===31){if(e=Sh(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return qo=e,null}function vv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(h0()){case Eh:return 2;case Mh:return 8;case bo:case g0:return 32;case Rh:return 268435456;default:return 32}default:return 32}}var Mc=!1,wa=null,Sa=null,ka=null,el=new Map,tl=new Map,oa=[],ex="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function gh(e,t){switch(e){case"focusin":case"focusout":wa=null;break;case"dragenter":case"dragleave":Sa=null;break;case"mouseover":case"mouseout":ka=null;break;case"pointerover":case"pointerout":el.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":tl.delete(t.pointerId)}}function xr(e,t,n,a,i,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:r,targetContainers:[i]},t!==null&&(t=Ji(t),t!==null&&mv(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function tx(e,t,n,a,i){switch(t){case"focusin":return wa=xr(wa,e,t,n,a,i),!0;case"dragenter":return Sa=xr(Sa,e,t,n,a,i),!0;case"mouseover":return ka=xr(ka,e,t,n,a,i),!0;case"pointerover":var r=i.pointerId;return el.set(r,xr(el.get(r)||null,e,t,n,a,i)),!0;case"gotpointercapture":return r=i.pointerId,tl.set(r,xr(tl.get(r)||null,e,t,n,a,i)),!0}return!1}function bv(e){var t=Va(e.target);if(t!==null){var n=nl(t);if(n!==null){if(t=n.tag,t===13){if(t=wh(n),t!==null){e.blockedOn=t,Pp(e.priority,function(){hh(n)});return}}else if(t===31){if(t=Sh(n),t!==null){e.blockedOn=t,Pp(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ho(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ec(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);zu=a,n.target.dispatchEvent(a),zu=null}else return t=Ji(n),t!==null&&mv(t),e.blockedOn=n,!1;t.shift()}return!0}function mh(e,t,n){ho(e)&&n.delete(t)}function nx(){Mc=!1,wa!==null&&ho(wa)&&(wa=null),Sa!==null&&ho(Sa)&&(Sa=null),ka!==null&&ho(ka)&&(ka=null),el.forEach(mh),tl.forEach(mh)}function Xl(e,t){e.blockedOn===t&&(e.blockedOn=null,Mc||(Mc=!0,lt.unstable_scheduleCallback(lt.unstable_NormalPriority,nx)))}var Kl=null;function vh(e){Kl!==e&&(Kl=e,lt.unstable_scheduleCallback(lt.unstable_NormalPriority,function(){Kl===e&&(Kl=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],i=e[t+2];if(typeof a!="function"){if(Ed(a||n)===null)continue;break}var r=Ji(n);r!==null&&(e.splice(t,3),t-=3,Ku(r,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function Zi(e){function t(s){return Xl(s,e)}wa!==null&&Xl(wa,e),Sa!==null&&Xl(Sa,e),ka!==null&&Xl(ka,e),el.forEach(t),tl.forEach(t);for(var n=0;n<oa.length;n++){var a=oa[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<oa.length&&(n=oa[0],n.blockedOn===null);)bv(n),n.blockedOn===null&&oa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],r=n[a+1],l=i[Ut]||null;if(typeof r=="function")l||vh(n);else if(l){var o=null;if(r&&r.hasAttribute("formAction")){if(i=r,l=r[Ut]||null)o=l.formAction;else if(Ed(i)!==null)continue}else o=l.action;typeof o=="function"?n[a+1]=o:(n.splice(a,3),a-=3),vh(n)}}}function yv(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(l){return i=l})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function Md(e){this._internalRoot=e}ss.prototype.render=Md.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(C(409));var n=t.current,a=Zt();gv(n,a,e,t,null,null)};ss.prototype.unmount=Md.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;gv(e.current,2,null,e,null,null),rs(),t[Fi]=null}};function ss(e){this._internalRoot=e}ss.prototype.unstable_scheduleHydration=function(e){if(e){var t=Lh();e={blockedOn:null,target:e,priority:t};for(var n=0;n<oa.length&&t!==0&&t<oa[n].priority;n++);oa.splice(n,0,e),n===0&&bv(e)}};var bh=yh.version;if(bh!=="19.3.1")throw Error(C(527,bh,"19.3.1"));Ne.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(C(188)):(e=Object.keys(e).join(","),Error(C(268,e)));return e=a0(t),e=e!==null?kh(e):null,e=e===null?null:e.stateNode,e};var ax={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:$,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(wr=__REACT_DEVTOOLS_GLOBAL_HOOK__,!wr.isDisabled&&wr.supportsFiber))try{al=wr.inject(ax),Xt=wr}catch{}var wr;us.createRoot=function(e,t){if(!xh(e))throw Error(C(299));var n=!1,a="",i=$g,r=em,l=tm;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=fv(e,1,!1,null,null,n,a,null,i,r,l,yv),e[Fi]=t.current,xd(e),new Md(t)};us.hydrateRoot=function(e,t,n){if(!xh(e))throw Error(C(299));var a=!1,i="",r=$g,l=em,o=tm,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(l=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=fv(e,1,!0,t,n??null,a,i,s,r,l,o,yv),t.context=hv(null),n=t.current,a=Zt(),a=Oc(a),i=ma(a),i.callback=null,va(n,i,a),n=a,t.current.lanes=n,rl(t,n),zn(t),e[Fi]=t.current,xd(e),new ss(t)};us.version="19.3.1"});var kv=vn((hw,Sv)=>{"use strict";function wv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(wv)}catch(e){console.error(e)}}wv(),Sv.exports=xv()});var Cv=vn(cs=>{"use strict";var ix=Symbol.for("react.transitional.element"),rx=Symbol.for("react.fragment");function Av(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var i in t)i!=="key"&&(n[i]=t[i])}else n=t;return t=n.ref,{$$typeof:ix,type:e,key:a,ref:t!==void 0?t:null,props:n}}cs.Fragment=rx;cs.jsx=Av;cs.jsxs=Av});var Ve=vn((mw,Tv)=>{"use strict";Tv.exports=Cv()});var me=pe(Dt(),1),wb=pe(kv(),1);var hb=pe(Dt(),1);var Qe=pe(Dt(),1);var q=pe(Ve(),1);function Rt({size:e=14,className:t}){let n=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,q.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dui-spinner ${t}`:"dui-spinner","aria-hidden":"true",focusable:"false",children:n.map((a,i)=>(0,q.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${a} 8 8)`},a))})}function Nv({size:e=14,className:t}){return(0,q.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,q.jsx)("path",{d:"M8 12.75V3.5M4 7.25L8 3.25l4 4",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})})}function Ev({size:e=13,className:t}){return(0,q.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,q.jsx)("path",{d:"M8 3.25v9.25M4 8.75L8 12.75l4-4",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round",strokeLinejoin:"round"})})}function hl({size:e=12,className:t}){return(0,q.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,q.jsx)("rect",{x:4,y:4,width:8,height:8,rx:1.6,fill:"currentColor"})})}function Mv({size:e=14,className:t}){return(0,q.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,q.jsx)("rect",{x:5.75,y:2.25,width:4.5,height:7.5,rx:2.25,stroke:"currentColor",strokeWidth:1.4}),(0,q.jsx)("path",{d:"M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2M5.75 14h4.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round"})]})}function ar({size:e=14,className:t}){return(0,q.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,q.jsx)("path",{d:"M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})})}function Wn({size:e=12,className:t}){return(0,q.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,q.jsx)("path",{d:"M3.5 8.5l3 3 6-6.5",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})})}function Da({size:e=12,className:t}){return(0,q.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,q.jsx)("path",{d:"M6 3.75L10.25 8 6 12.25",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})})}function Rv({size:e=12,className:t}){return(0,q.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,q.jsx)("path",{d:"M3.75 6L8 10.25 12.25 6",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})})}function ds({size:e=13,className:t}){return(0,q.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,q.jsx)("path",{d:"M8 3.25v9.5M3.25 8h9.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})})}function Dv({size:e=14,className:t}){return(0,q.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,q.jsx)("path",{d:"M2.75 8a5.25 5.25 0 1 0 1.4-3.58L2.75 5.8",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",strokeLinejoin:"round"}),(0,q.jsx)("path",{d:"M2.75 3.25v2.6h2.6",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",strokeLinejoin:"round"}),(0,q.jsx)("path",{d:"M8 5.25V8l2 1.25",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",strokeLinejoin:"round"})]})}function zv({size:e=13,className:t}){return(0,q.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,q.jsx)("path",{d:"M3.25 4.5h9.5M6 4.5V3.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75V4.5M4.5 4.5l.6 8.1a1 1 0 0 0 1 .9h3.8a1 1 0 0 0 1-.9l.6-8.1",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",strokeLinejoin:"round"})})}function Ov({size:e=12,className:t}){return(0,q.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,q.jsx)("path",{d:"M5 3.6v8.8L12.4 8 5 3.6z",fill:"currentColor"})})}function Rd({size:e=11,className:t}){return(0,q.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,q.jsx)("circle",{cx:4.5,cy:4,r:1.5,stroke:"currentColor",strokeWidth:1.3}),(0,q.jsx)("circle",{cx:4.5,cy:12,r:1.5,stroke:"currentColor",strokeWidth:1.3}),(0,q.jsx)("circle",{cx:11.5,cy:8,r:1.5,stroke:"currentColor",strokeWidth:1.3}),(0,q.jsx)("path",{d:"M4.5 5.5v5M4.5 8h5.5",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round"})]})}function Dd({size:e=13,className:t}){return(0,q.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,q.jsx)("rect",{x:5.25,y:5.25,width:8,height:8,rx:1.5,stroke:"currentColor",strokeWidth:1.35}),(0,q.jsx)("path",{d:"M10.75 5.25V3.75a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h1.5",stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round"})]})}function _v({size:e=13,className:t}){return(0,q.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,q.jsx)("circle",{cx:8,cy:8,r:6,stroke:"currentColor",strokeWidth:1.45}),(0,q.jsx)("path",{d:"M8 5v3.4M8 11h.01",stroke:"currentColor",strokeWidth:1.55,strokeLinecap:"round"})]})}function Bv({size:e=12,className:t}){return(0,q.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,q.jsx)("path",{d:"M10.8 2.6a3.2 3.2 0 0 0-3.9 4.3L3.1 10.7a1.5 1.5 0 1 0 2.1 2.1l3.8-3.8a3.2 3.2 0 0 0 4.3-3.9l-1.9 1.9-1.6-.4-.4-1.6 1.4-2.4z",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round",strokeLinejoin:"round"})})}function Lv({size:e=12,className:t}){return(0,q.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,q.jsx)("path",{d:"M4.25 2.5h5L12.5 5.75v7.75a1 1 0 0 1-1 1h-7.25a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1z",stroke:"currentColor",strokeWidth:1.3,strokeLinejoin:"round"}),(0,q.jsx)("path",{d:"M5.75 8h4.5M5.75 10.5h3",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round"})]})}function Hv({size:e=12,className:t}){return(0,q.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,q.jsx)("rect",{x:2.5,y:3,width:11,height:10,rx:1.75,stroke:"currentColor",strokeWidth:1.3}),(0,q.jsx)("circle",{cx:6,cy:6.25,r:1,fill:"currentColor"}),(0,q.jsx)("path",{d:"M3.25 11.25l3-3 2.25 2 2-1.75 2.25 2.75",stroke:"currentColor",strokeWidth:1.25,strokeLinecap:"round",strokeLinejoin:"round"})]})}function Uv({size:e=13,className:t}){return(0,q.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,q.jsx)("path",{d:"M8 2l1.35 3.65L13 7l-3.65 1.35L8 12l-1.35-3.65L3 7l3.65-1.35L8 2z",stroke:"currentColor",strokeWidth:1.3,strokeLinejoin:"round"})})}function Vv({size:e=13,className:t}){return(0,q.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,q.jsx)("circle",{cx:7.25,cy:7.25,r:4.5,stroke:"currentColor",strokeWidth:1.4}),(0,q.jsx)("path",{d:"M10.75 10.75L13.5 13.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})]})}function zd({size:e=12,className:t,filled:n=!1}){return(0,q.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,q.jsx)("path",{d:"M5.75 2.75h4.5l-.6 3.6 1.85 1.85v1.05H4.5V8.2l1.85-1.85-.6-3.6z",fill:n?"currentColor":"none",stroke:"currentColor",strokeWidth:1.3,strokeLinejoin:"round"}),(0,q.jsx)("path",{d:"M8 9.25V13.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round"})]})}function Pv({size:e=12,className:t}){return(0,q.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,q.jsx)("path",{d:"M11.2 2.6a1.45 1.45 0 0 1 2.05 2.05L6.1 11.8l-2.85.75.75-2.85 7.2-7.1z",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round",strokeLinejoin:"round"})})}function Iv({size:e=12,className:t}){return(0,q.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,q.jsx)("path",{d:"M8 2.5L2.5 5.5 8 8.5l5.5-3L8 2.5z",stroke:"currentColor",strokeWidth:1.3,strokeLinejoin:"round"}),(0,q.jsx)("path",{d:"M2.5 8.25L8 11.25l5.5-3M2.5 10.75L8 13.75l5.5-3",stroke:"currentColor",strokeWidth:1.3,strokeLinecap:"round",strokeLinejoin:"round"})]})}var za=pe(Dt(),1);var V=pe(Ve(),1),lx=/^(?:(dsh-ui)|visual(?:-(svg|html|diagram|chart|dsh-ui))?)(?:\s+(.*))?$/i,jv=/^(?:https?:\/\/|mailto:|#|\/(?!\/))/i,ox=/^\[((?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*)\]$/i;function sx(e){if(!e)return{};let t={},n=/title\s*=\s*(?:"([^"]+)"|'([^']+)'|(\S+))/i.exec(e);n&&(t.title=(n[1]??n[2]??n[3]??"").trim());let a=/caption\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(e);a&&(t.caption=(a[1]??a[2]??"").trim());let i=/height\s*=\s*(\d{2,4})/i.exec(e);return i&&(t.height=Number(i[1])),t}function ux(e,t,n,a){let i=sx(t),r=n.trim(),l=e?e.toLowerCase():void 0;if(!l&&r.startsWith("{")&&r.endsWith("}"))try{let u=JSON.parse(r),h=u.kind;if((h==="svg"||h==="html"||h==="diagram"||h==="chart"||h==="dsh-ui")&&typeof u.content=="string")return{kind:h,title:typeof u.title=="string"?u.title:i.title,caption:typeof u.caption=="string"?u.caption:i.caption,content:u.content,aspectRatio:typeof u.aspectRatio=="string"?u.aspectRatio:void 0,height:typeof u.height=="number"?u.height:i.height,rawLanguage:"visual",closed:a}}catch{}let o=i.title,s=i.caption;if(!o){let u=/^<!--\s*title:\s*(.+?)\s*-->/i.exec(r);u&&(o=u[1].trim())}if(!s){let u=/<!--\s*caption:\s*(.+?)\s*-->/i.exec(r);u&&(s=u[1].trim())}return{kind:l??(/<svg[\s>]/i.test(r)?"svg":"html"),...o?{title:o}:{},...s?{caption:s}:{},content:r,...i.height?{height:i.height}:{},rawLanguage:l==="dsh-ui"?"dsh-ui":e?`visual-${e.toLowerCase()}`:"visual",closed:a}}function Od(e){let t=e.trim();return t.startsWith("|")&&(t=t.slice(1)),t.endsWith("|")&&(t=t.slice(0,-1)),t.split("|").map(n=>n.trim())}function cx(e){let t=e.trim();if(!t.includes("-"))return!1;let n=Od(t);return n.length>0&&n.every(a=>/^:?-{2,}:?$/.test(a))}function dx(e){let t=e,n="";for(;t.length>0;){let a=t[t.length-1];if(/[.,;:!?'"，。；：！？、]/.test(a)){n=a+n,t=t.slice(0,-1);continue}if(a===")"){let i=(t.match(/\(/g)||[]).length;if((t.match(/\)/g)||[]).length>i){n=a+n,t=t.slice(0,-1);continue}}if(a==="]"){let i=(t.match(/\[/g)||[]).length;if((t.match(/\]/g)||[]).length>i){n=a+n,t=t.slice(0,-1);continue}}break}return{url:t,trailing:n}}function px(e){let t=String(e??"").replace(/\r\n/g,`
`).split(`
`),n=[],a=0;for(;a<t.length;){let i=t[a]??"",r=i.trim();if(!r){a+=1;continue}let l=/^(`{3,}|~{3,})\s*(.*)$/.exec(r);if(l){let c=l[1],u=c[0],h=c.length,d=(l[2]??"").trim(),f=[],b=!1;for(a+=1;a<t.length;){let N=(t[a]??"").trim();if(N.startsWith(u.repeat(h))&&N.replace(new RegExp(`\\${u}`,"g"),"").trim()===""){b=!0,a+=1;break}f.push(t[a]??""),a+=1}let y=lx.exec(d);if(y){let N=y[1]||y[2],m=y[3];n.push({type:"visual",payload:ux(N,m,f.join(`
`),b)})}else n.push({type:"code",lang:d.split(/\s+/)[0]||"",code:f.join(`
`),closed:b});continue}if(r.startsWith("$$")){let c=/^\$\$(.+)\$\$$/.exec(r);if(c){n.push({type:"math",latex:c[1].trim()}),a+=1;continue}let u=[],h=r.slice(2).trim();for(h&&u.push(h),a+=1;a<t.length;){let d=(t[a]??"").trim();if(d.endsWith("$$")){let f=d.slice(0,-2).trim();f&&u.push(f),a+=1;break}u.push(t[a]??""),a+=1}n.push({type:"math",latex:u.join(`
`).trim()});continue}if(r.startsWith("\\[")){let c=/^\\\[(.+)\\\]$/.exec(r);if(c){n.push({type:"math",latex:c[1].trim()}),a+=1;continue}let u=[],h=r.slice(2).trim();for(h&&u.push(h),a+=1;a<t.length;){let d=(t[a]??"").trim();if(d.endsWith("\\]")){let f=d.slice(0,-2).trim();f&&u.push(f),a+=1;break}u.push(t[a]??""),a+=1}n.push({type:"math",latex:u.join(`
`).trim()});continue}if(/^(?:---+|\*\*\*+|___+)$/.test(r)){n.push({type:"hr"}),a+=1;continue}let o=/^(#{1,4})\s+(.+)$/.exec(r);if(o){n.push({type:"heading",level:Math.min(4,o[1].length),text:o[2].trim()}),a+=1;continue}if(/^>\s?/.test(r)){let c=[];for(;a<t.length&&/^>\s?/.test((t[a]??"").trim());)c.push((t[a]??"").trim().replace(/^>\s?/,"")),a+=1;n.push({type:"blockquote",lines:c});continue}if(r.includes("|")&&a+1<t.length&&cx(t[a+1]??"")){let c=Od(i);a+=2;let u=[];for(;a<t.length;){let h=(t[a]??"").trim();if(!h||!h.includes("|"))break;u.push(Od(h)),a+=1}n.push({type:"table",headers:c,rows:u});continue}if(/^\s*[-*•]\s+/.test(i)){let c=[];for(;a<t.length&&/^\s*[-*•]\s+/.test(t[a]??"");)c.push((t[a]??"").replace(/^\s*[-*•]\s+/,"")),a+=1;n.push({type:"ul",items:c});continue}if(/^\s*\d+[.)]\s+/.test(i)){let c=[];for(;a<t.length&&/^\s*\d+[.)]\s+/.test(t[a]??"");)c.push((t[a]??"").replace(/^\s*\d+[.)]\s+/,"")),a+=1;n.push({type:"ol",items:c});continue}let s=[i];for(a+=1;a<t.length;){let c=t[a]??"",u=c.trim();if(!u||/^(`{3,}|~{3,})/.test(u)||u.startsWith("$$")||u.startsWith("\\[")||/^(#{1,4})\s+/.test(u)||/^>\s?/.test(u)||/^\s*[-*•]\s+/.test(c)||/^\s*\d+[.)]\s+/.test(c)||/^(?:---+|\*\*\*+|___+)$/.test(u))break;s.push(c),a+=1}n.push({type:"paragraph",text:s.join(`
`)})}return n}function fx(e){let t=[],n=/(`[^`\n]+`|\[\[[^\]\n]+?\]\]|\[(?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*\]|\[[^\]\n]+\]\([^)\n]+\)|\\\((?:[^\\\n]|\\(?!\)))+?\\\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+?(?<!\s)\*|\$(?!\$)(?!\s)[^$\n]+?(?<!\s)\$|https?:\/\/[^\s<>"\u3000-\u303f\uff00-\uffef\u4e00-\u9fff]+)/gi,a=0,i;for(;(i=n.exec(e))!==null;){i.index>a&&t.push({type:"text",value:e.slice(a,i.index)});let r=i[0];if(r.startsWith("`")&&r.endsWith("`"))t.push({type:"code",value:r.slice(1,-1)});else if(r.startsWith("[[")&&r.endsWith("]]")){let l=r.slice(2,-2),o=l.indexOf("|"),s=(o>=0?l.slice(0,o):l).trim(),c=(o>=0?l.slice(o+1):l).trim();s?t.push({type:"citation",citation:{kind:"note",raw:r,noteRef:s,label:c||s}}):t.push({type:"text",value:r})}else if(ox.test(r)){let o=r.slice(1,-1).split(/\s*[,，、;；]\s*/).filter(Boolean),s=[];for(let c of o){let u=/(\d+)/.exec(c);u&&s.push(Number(u[1]))}if(s.length===1)t.push({type:"citation",citation:{kind:"page",raw:r,page:s[0],label:`p.${s[0]}`}});else if(s.length>1)for(let c of s)t.push({type:"citation",citation:{kind:"page",raw:`[p.${c}]`,page:c,label:`p.${c}`}});else t.push({type:"text",value:r})}else if(r.startsWith("[")&&r.includes("](")&&r.endsWith(")")){let l=r.indexOf("]("),o=r.slice(1,l),s=r.slice(l+2,-1).trim();jv.test(s)?t.push({type:"link",label:o,href:s}):t.push({type:"text",value:o})}else if(r.startsWith("\\(")&&r.endsWith("\\)")){let l=r.slice(2,-2).trim();l?t.push({type:"math",value:l}):t.push({type:"text",value:r})}else if(r.startsWith("**")&&r.endsWith("**"))t.push({type:"bold",value:r.slice(2,-2)});else if(r.startsWith("~~")&&r.endsWith("~~"))t.push({type:"strike",value:r.slice(2,-2)});else if(r.startsWith("*")&&r.endsWith("*"))t.push({type:"italic",value:r.slice(1,-1)});else if(r.startsWith("$")&&r.endsWith("$")){let l=r.slice(1,-1);/^\d[\d.,]*(\s+(to|and|-|–)\s+)?/i.test(l)&&!/[\\^_=+\-*/(){}]/.test(l)?t.push({type:"text",value:r}):t.push({type:"math",value:l})}else if(/^https?:\/\//i.test(r)){let{url:l,trailing:o}=dx(r);l&&jv.test(l)?(t.push({type:"link",label:l,href:l}),o&&t.push({type:"text",value:o})):t.push({type:"text",value:r})}else t.push({type:"text",value:r});a=i.index+r.length}return a<e.length&&t.push({type:"text",value:e.slice(a)}),t}function hx(e,t){let n=globalThis?.katex;if(!n||typeof n.renderToString!="function")return null;try{let a=n.renderToString(e,{displayMode:t,throwOnError:!0,strict:!1});return typeof a=="string"&&a.length>0&&!a.includes("katex-error")?a:null}catch{return null}}function gx(e){return e.replace(/<script[\s\S]*?<\/script>/gi,"").replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,"").replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,"").replace(/javascript\s*:/gi,"")}function mx({payload:e,locale:t}){return(0,V.jsx)("div",{className:"dui-tray dui-visual-skeleton",role:"status","aria-live":"polite",children:(0,V.jsxs)("div",{className:"dui-tray-inner dui-visual-skeleton-inner",children:[(0,V.jsxs)("div",{className:"dui-visual-skeleton-row",children:[(0,V.jsx)(Rt,{size:13,className:"dui-activity-spinner"}),(0,V.jsx)("span",{className:"dui-visual-skeleton-label",children:e.title?t==="en"?`Generating visual view: ${e.title}\u2026`:`\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\uFF1A${e.title}\u2026`:t==="en"?"Generating visual view\u2026":"\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\u2026"})]}),(0,V.jsxs)("div",{className:"dui-visual-skeleton-bars","aria-hidden":"true",children:[(0,V.jsx)("span",{className:"dui-skeleton-line",style:{width:"78%"}}),(0,V.jsx)("span",{className:"dui-skeleton-line",style:{width:"54%"}})]})]})})}function vx({payload:e,locale:t}){let[n,a]=(0,za.useState)(!1),i=(0,za.useMemo)(()=>e.kind==="svg"?gx(e.content):"",[e.kind,e.content]),r=()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(e.content).then(()=>{a(!0),window.setTimeout(()=>a(!1),1600)})};return(0,V.jsxs)("div",{className:"dui-tray dui-visual-fallback",children:[(0,V.jsxs)("div",{className:"dui-tray-head",children:[(0,V.jsxs)("div",{className:"dui-visual-fallback-meta",children:[(0,V.jsx)("span",{className:"dui-pill",children:e.kind.toUpperCase()}),e.title&&(0,V.jsx)("span",{className:"dui-visual-fallback-title",children:e.title})]}),(0,V.jsx)("button",{type:"button",className:"dui-icon-btn","aria-label":t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",title:t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",onClick:r,children:n?(0,V.jsx)(Wn,{size:12}):(0,V.jsx)(Dd,{size:12})})]}),(0,V.jsxs)("div",{className:"dui-tray-inner dui-visual-fallback-body",children:[e.kind==="svg"&&/<svg[\s>]/i.test(i)?(0,V.jsx)("div",{className:"dui-visual-svg-stage",dangerouslySetInnerHTML:{__html:i}}):e.kind==="html"?(0,V.jsx)("iframe",{className:"dui-visual-iframe",sandbox:"allow-scripts",title:e.title||"Visual preview",style:{height:e.height?`${Math.min(640,Math.max(160,e.height))}px`:"260px"},srcDoc:e.content}):(0,V.jsx)("pre",{className:"dui-md-pre",children:(0,V.jsx)("code",{children:e.content})}),e.caption&&(0,V.jsx)("p",{className:"dui-visual-caption",children:e.caption})]})]})}function bx({lang:e,code:t,locale:n}){let[a,i]=(0,za.useState)(!1);return(0,V.jsxs)("div",{className:"dui-md-codewrap",children:[(0,V.jsxs)("div",{className:"dui-md-codebar",children:[(0,V.jsx)("span",{className:"dui-mono dui-md-codelang",children:e||"code"}),(0,V.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":n==="en"?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).then(()=>{i(!0),window.setTimeout(()=>i(!1),1600)})},children:[a?(0,V.jsx)(Wn,{size:11}):(0,V.jsx)(Dd,{size:11}),(0,V.jsx)("span",{children:a?n==="en"?"Copied":"\u5DF2\u590D\u5236":n==="en"?"Copy":"\u590D\u5236"})]})]}),(0,V.jsx)("pre",{className:"dui-md-pre",children:(0,V.jsx)("code",{children:t})})]})}function ir({text:e,className:t,locale:n="zh",streaming:a=!1,renderMath:i,renderVisualBlock:r,onCitationClick:l}){let o=(0,za.useMemo)(()=>px(e),[e]),s=(h,d)=>{if(i)try{let f=i(h,d);if(f!=null)return f}catch{}else{let f=hx(h,d);if(f)return(0,V.jsx)("span",{className:"dui-md-katex",dangerouslySetInnerHTML:{__html:f}})}return d?(0,V.jsx)("pre",{className:"dui-md-pre",children:(0,V.jsx)("code",{children:h})}):(0,V.jsx)("code",{className:"dui-md-code",children:h})},c=(h,d=0)=>fx(h).map((b,y)=>{switch(b.type){case"text":return(0,V.jsx)(za.default.Fragment,{children:b.value},y);case"code":return(0,V.jsx)("code",{className:"dui-md-code",children:b.value},y);case"bold":return(0,V.jsx)("strong",{children:d<3?c(b.value,d+1):b.value},y);case"italic":return(0,V.jsx)("em",{children:d<3?c(b.value,d+1):b.value},y);case"strike":return(0,V.jsx)("del",{children:d<3?c(b.value,d+1):b.value},y);case"math":return(0,V.jsx)("span",{className:"dui-md-math-inline",children:s(b.value,!1)},y);case"link":return(0,V.jsx)("a",{className:"dui-md-link",href:b.href,target:b.href.startsWith("#")?void 0:"_blank",rel:"noopener noreferrer",children:b.label},y);case"citation":{let N=b.citation;return(0,V.jsx)("button",{type:"button",className:"dui-citation-pill dui-num","data-kind":N.kind,title:N.kind==="page"?`${n==="en"?"Jump to page":"\u8DF3\u8F6C\u5230\u7B2C"} ${N.page}`:N.noteRef,onClick:()=>l?.(N),children:N.label},y)}}}),u=0;return(0,V.jsx)("div",{className:t?`dui-md ${t}`:"dui-md",children:o.map((h,d)=>{switch(h.type){case"heading":{let f=`dui-md-heading dui-md-h${h.level}`;return(0,V.jsx)("p",{className:f,role:"heading","aria-level":h.level+1,children:c(h.text)},d)}case"paragraph":return(0,V.jsx)("p",{className:"dui-md-p",children:c(h.text)},d);case"code":return(0,V.jsx)(bx,{lang:h.lang,code:h.code,locale:n},d);case"visual":{let f=u++;return a&&h.payload.closed===!1?(0,V.jsx)("div",{className:"dui-md-visual",children:(0,V.jsx)(mx,{payload:h.payload,locale:n})},d):(0,V.jsx)("div",{className:"dui-md-visual",children:r?r(h.payload,f):(0,V.jsx)(vx,{payload:h.payload,locale:n})},d)}case"math":return(0,V.jsx)("div",{className:"dui-md-math-block",children:s(h.latex,!0)},d);case"ul":return(0,V.jsx)("ul",{className:"dui-md-list",children:h.items.map((f,b)=>(0,V.jsx)("li",{children:c(f)},b))},d);case"ol":return(0,V.jsx)("ol",{className:"dui-md-list",children:h.items.map((f,b)=>(0,V.jsx)("li",{children:c(f)},b))},d);case"blockquote":return(0,V.jsx)("div",{className:"dui-md-quote",role:"note",children:h.lines.map((f,b)=>(0,V.jsx)("p",{className:"dui-md-p",children:c(f)},b))},d);case"table":return(0,V.jsx)("div",{className:"dui-md-table-wrap",children:(0,V.jsxs)("table",{className:"dui-md-table",children:[(0,V.jsx)("thead",{children:(0,V.jsx)("tr",{children:h.headers.map((f,b)=>(0,V.jsx)("th",{children:c(f)},b))})}),(0,V.jsx)("tbody",{children:h.rows.map((f,b)=>(0,V.jsx)("tr",{children:f.map((y,N)=>(0,V.jsx)("td",{children:c(y)},N))},b))})]})},d);case"hr":return(0,V.jsx)("hr",{className:"dui-md-hr"},d)}})})}var We=pe(Dt(),1);var Y=pe(Ve(),1),yx=["pinned","today","yesterday","last7days","older"];function qv(e){if(e==null||e==="")return null;let t=typeof e=="number"?e:Date.parse(e);return Number.isFinite(t)?t:null}function xx(e,t){let n=t==="en";switch(e){case"pinned":return n?"Pinned":"\u7F6E\u9876";case"today":return n?"Today":"\u4ECA\u5929";case"yesterday":return n?"Yesterday":"\u6628\u5929";case"last7days":return n?"Last 7 days":"\u8FD1 7 \u5929";case"older":return n?"Older":"\u66F4\u65E9"}}function gl(e,t="\u65B0\u5BF9\u8BDD"){let n=String(e??"");if(!n.trim())return t;n=n.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi," ").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi," ").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi," ").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi," ").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi," ");let a=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*([\s\S]+)$/.exec(n);return a&&a[1].trim()&&(n=a[1]),n=n.replace(/(?:`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:`{3,}|~{3,})/g," ").replace(/(?:`{3,}|~{3,})[^\n]*[\s\S]*$/g," "),n=n.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]]+)\]\]/g,"$1").replace(/!\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/`([^`]+)`/g,"$1").replace(/^[#>\s\-*•]+/gm,"").replace(/^\s*\d+[.)]\s+/gm,"").replace(/(\*\*|__|~~|\*|_)/g,"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(),n?n.length<=48?n:`${n.slice(0,47).trimEnd()}\u2026`:t}function wx(e,t){let n=qv(e);if(n===null)return e?String(e):"";let a=Math.max(0,Math.floor((Date.now()-n)/1e3));if(a<45)return t==="en"?"Just now":"\u521A\u521A";let i=Math.floor(a/60);if(i<60)return t==="en"?`${i}m ago`:`${i} \u5206\u949F\u524D`;let r=Math.floor(i/60);if(r<24)return t==="en"?`${r}h ago`:`${r} \u5C0F\u65F6\u524D`;let l=Math.floor(r/24);if(l===1)return t==="en"?"Yesterday":"\u6628\u5929";if(l<7)return t==="en"?`${l}d ago`:`${l} \u5929\u524D`;let o=new Date(n);return`${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`}function Sx(e,t){let n=t?.locale??"zh",a=t?.nowMs??Date.now(),i=new Date(a),r=new Date(i.getFullYear(),i.getMonth(),i.getDate()).getTime(),l=r-864e5,o=r-7*864e5,s={pinned:[],today:[],yesterday:[],last7days:[],older:[]};e.forEach((u,h)=>{let d=qv(u.updatedAt),f={item:u,ts:d??-1/0,idx:h};u.pinned?s.pinned.push(f):d!==null&&d>=r?s.today.push(f):d!==null&&d>=l?s.yesterday.push(f):d!==null&&d>=o?s.last7days.push(f):s.older.push(f)});let c=[];for(let u of yx){let h=s[u];h.length!==0&&(h.sort((d,f)=>f.ts!==d.ts?f.ts-d.ts:d.idx-f.idx),c.push({key:u,label:xx(u,n),items:h.map(d=>d.item)}))}return c}function Gv({sessions:e,activeSessionId:t,locale:n="zh",scopeFilters:a,activeScopeFilter:i,onScopeFilterChange:r,onSelectSession:l,onNewSession:o,onDeleteSession:s,onRenameSession:c,onTogglePinSession:u,onClose:h,pageSize:d=25,nowMs:f,className:b}){let y=n==="en",N=Math.max(1,Math.floor(d)),[m,p]=(0,We.useState)(""),[g,v]=(0,We.useState)(N),[x,T]=(0,We.useState)(-1),[E,M]=(0,We.useState)(null),[I,U]=(0,We.useState)(""),[re,Q]=(0,We.useState)(null),j=(0,We.useRef)(null),be=(0,We.useRef)(null),de=(0,We.useRef)(null);(0,We.useEffect)(()=>{v(N),T(-1)},[m,i,N]),(0,We.useEffect)(()=>{E&&be.current&&(be.current.focus(),be.current.select())},[E]),(0,We.useEffect)(()=>{re&&de.current&&de.current.focus()},[re]);let K=(0,We.useMemo)(()=>{let z=m.trim().toLowerCase();return z?e.filter(L=>{let te=gl(L.title,"").toLowerCase(),ye=(L.title||"").toLowerCase(),xe=(L.preview||"").toLowerCase(),D=(L.scopeLabel||"").toLowerCase();return te.includes(z)||ye.includes(z)||xe.includes(z)||D.includes(z)}):e},[e,m]),ae=(0,We.useMemo)(()=>Sx(K,{locale:n,nowMs:f}),[K,n,f]),{visibleGroups:se,flatVisibleItems:ee,totalMatchedCount:ve,remainingCount:ue}=(0,We.useMemo)(()=>{let z=[],L=[],te=g,ye=0;for(let xe of ae){if(ye+=xe.items.length,te<=0)continue;let D=xe.items.slice(0,te);D.length>0&&(L.push({key:xe.key,label:xe.label,totalInGroup:xe.items.length,items:D}),z.push(...D),te-=D.length)}return{visibleGroups:L,flatVisibleItems:z,totalMatchedCount:ye,remainingCount:Math.max(0,ye-z.length)}},[ae,g]),k=(0,We.useCallback)(z=>{let L=I.trim();M(null),L&&c&&c(z,L)},[I,c]),_=(0,We.useCallback)(z=>{Q(null),M(z.id),U(gl(z.title,y?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"))},[y]),J=z=>{if(E){z.key==="Escape"&&(z.preventDefault(),z.stopPropagation(),M(null));return}if(re){z.key==="Escape"&&(z.preventDefault(),z.stopPropagation(),Q(null));return}if(z.key==="ArrowDown"){if(ee.length===0)return;z.preventDefault(),T(L=>(L+1)%ee.length)}else if(z.key==="ArrowUp"){if(ee.length===0)return;z.preventDefault(),T(L=>L<=0?ee.length-1:L-1)}else if(z.key==="Enter"&&x>=0&&x<ee.length){let L=ee[x];L&&(z.preventDefault(),l?.(L.id),h?.())}else z.key==="Escape"&&(z.preventDefault(),z.stopPropagation(),m?p(""):h?.())},ie=0;return(0,Y.jsxs)("div",{className:b?`dui-history-panel ${b}`:"dui-history-panel",role:"dialog","aria-label":y?"Conversation history":"\u5386\u53F2\u5BF9\u8BDD\u5217\u8868",onKeyDown:J,children:[(0,Y.jsxs)("div",{className:"dui-history-drawer-head",children:[(0,Y.jsxs)("div",{className:"dui-history-drawer-head-left",children:[(0,Y.jsx)("span",{className:"dui-history-drawer-title",children:y?"History":"\u5386\u53F2\u5BF9\u8BDD"}),e.length>0&&(0,Y.jsx)("span",{className:"dui-history-count dui-num",children:e.length})]}),o&&(0,Y.jsxs)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{h?.(),o()},children:[(0,Y.jsx)(ds,{size:12}),(0,Y.jsx)("span",{children:y?"New chat":"\u65B0\u5EFA\u5BF9\u8BDD"})]})]}),(0,Y.jsxs)("div",{className:"dui-history-controls",children:[(0,Y.jsxs)("div",{className:"dui-history-search-box",children:[(0,Y.jsx)(Vv,{size:13,className:"dui-history-search-icon"}),(0,Y.jsx)("input",{ref:j,type:"text",className:"dui-history-search-input",value:m,placeholder:y?"Search conversations\u2026":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD\u2026","aria-label":y?"Search conversations":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD",onChange:z=>p(z.target.value)}),m&&(0,Y.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":y?"Clear search":"\u6E05\u9664\u641C\u7D22",onClick:()=>{p(""),j.current?.focus()},children:(0,Y.jsx)(ar,{size:11})})]}),a&&a.length>0&&(0,Y.jsx)("div",{className:"dui-history-scopes",role:"tablist","aria-label":y?"Filter by scope":"\u6309\u8303\u56F4\u7B5B\u9009",children:a.map(z=>{let L=z.id===i;return(0,Y.jsx)("button",{type:"button",role:"tab","aria-selected":L,className:"dui-history-scope-pill","data-active":L?"true":void 0,onClick:()=>r?.(z.id),children:z.label},z.id)})})]}),(0,Y.jsx)("div",{className:"dui-history-list",role:"listbox","aria-label":y?"Conversations":"\u5BF9\u8BDD\u5217\u8868",children:e.length===0?(0,Y.jsx)("div",{className:"dui-history-empty",children:y?"No past conversations yet.":"\u6682\u65E0\u5386\u53F2\u5BF9\u8BDD"}):ve===0?(0,Y.jsxs)("div",{className:"dui-history-empty",children:[(0,Y.jsx)("p",{className:"dui-history-empty-text",children:y?"No matching conversations.":"\u672A\u627E\u5230\u5339\u914D\u7684\u5BF9\u8BDD"}),m&&(0,Y.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{p(""),j.current?.focus()},children:y?"Clear search":"\u6E05\u9664\u641C\u7D22"})]}):(0,Y.jsxs)(Y.Fragment,{children:[se.map(z=>(0,Y.jsxs)("div",{className:"dui-history-group","data-group":z.key,children:[(0,Y.jsxs)("div",{className:"dui-history-group-head",children:[(0,Y.jsx)("span",{className:"dui-history-group-label",children:z.label}),(0,Y.jsx)("span",{className:"dui-history-group-count dui-num",children:z.totalInGroup})]}),z.items.map(L=>{let te=ie++,ye=L.id===t||!!L.active,xe=te===x,D=E===L.id,W=re===L.id,X=gl(L.title,y?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"),et=wx(L.updatedAt,n),B=typeof L.messageCount=="number"&&L.messageCount>0?y?`${L.messageCount}`:`${L.messageCount} \u6761`:null;return(0,Y.jsx)("div",{className:"dui-history-item","data-active":ye?"true":void 0,"data-highlighted":xe?"true":void 0,"data-confirming":W?"true":void 0,role:"option","aria-selected":ye,onMouseEnter:()=>T(te),children:D?(0,Y.jsxs)("div",{className:"dui-history-rename-row",children:[(0,Y.jsx)("input",{ref:be,type:"text",className:"dui-history-rename-input",value:I,"aria-label":y?"Rename conversation":"\u91CD\u547D\u540D\u5BF9\u8BDD",onChange:O=>U(O.target.value),onBlur:()=>k(L.id),onKeyDown:O=>{O.nativeEvent.isComposing||(O.key==="Enter"?(O.preventDefault(),k(L.id)):O.key==="Escape"&&(O.preventDefault(),O.stopPropagation(),M(null)))}}),(0,Y.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":y?"Save title":"\u4FDD\u5B58\u6807\u9898",onMouseDown:O=>O.preventDefault(),onClick:()=>k(L.id),children:(0,Y.jsx)(Wn,{size:12})})]}):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)("button",{type:"button",className:"dui-history-item-main",onClick:()=>{Q(null),l?.(L.id),h?.()},children:[(0,Y.jsxs)("div",{className:"dui-history-item-top",children:[(0,Y.jsxs)("span",{className:"dui-history-item-title-wrap",children:[L.pinned&&(0,Y.jsx)(zd,{size:11,filled:!0,className:"dui-history-pin-badge"}),(0,Y.jsx)("span",{className:"dui-history-item-title",title:X,children:X})]}),(0,Y.jsxs)("span",{className:"dui-history-item-meta dui-num",children:[B&&(0,Y.jsx)("span",{className:"dui-history-item-count",children:B}),et&&(0,Y.jsx)("span",{className:"dui-history-item-time",children:et})]})]}),(L.preview||L.scopeLabel)&&(0,Y.jsxs)("div",{className:"dui-history-item-sub",children:[L.scopeLabel&&(0,Y.jsx)("span",{className:"dui-history-item-scope",children:L.scopeLabel}),L.preview&&(0,Y.jsx)("span",{className:"dui-history-item-preview",children:L.preview})]})]}),W?(0,Y.jsxs)("div",{className:"dui-history-delete-confirm",children:[(0,Y.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-danger",onClick:O=>{O.stopPropagation(),Q(null),s?.(L.id)},children:y?"Confirm":"\u786E\u8BA4"}),(0,Y.jsx)("button",{ref:de,type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:O=>{O.stopPropagation(),Q(null)},children:y?"Cancel":"\u53D6\u6D88"})]}):(u||c||s)&&(0,Y.jsxs)("div",{className:"dui-history-item-actions",children:[u&&(0,Y.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":L.pinned?y?`Unpin ${X}`:`\u53D6\u6D88\u7F6E\u9876 ${X}`:y?`Pin ${X}`:`\u7F6E\u9876 ${X}`,title:L.pinned?y?"Unpin":"\u53D6\u6D88\u7F6E\u9876":y?"Pin":"\u7F6E\u9876",onClick:O=>{O.stopPropagation(),u(L.id,!L.pinned)},children:(0,Y.jsx)(zd,{size:11,filled:!!L.pinned})}),c&&(0,Y.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${y?"Rename":"\u91CD\u547D\u540D"} ${X}`,title:y?"Rename":"\u91CD\u547D\u540D",onClick:O=>{O.stopPropagation(),_(L)},children:(0,Y.jsx)(Pv,{size:11})}),s&&(0,Y.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${y?"Delete":"\u5220\u9664"} ${X}`,title:y?"Delete conversation":"\u5220\u9664\u6B64\u5BF9\u8BDD",onClick:O=>{O.stopPropagation(),M(null),Q(L.id)},children:(0,Y.jsx)(zv,{size:11})})]})]})},L.id)})]},z.key)),ue>0&&(0,Y.jsx)("div",{className:"dui-history-more-wrap",children:(0,Y.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle dui-history-more-btn dui-num",onClick:()=>v(z=>z+N),children:y?`Load more (${ue} remaining)`:`\u52A0\u8F7D\u66F4\u591A\uFF08\u5269\u4F59 ${ue} \u6761\uFF09`})})]})})]})}var ot=pe(Dt(),1);var P=pe(Ve(),1),kx=new Set(["pending","active","paused","blocked","done","retired"]),Bd=["done","active","pending","blocked"];function _d(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Ax(e){return typeof e=="string"&&kx.has(e)?e:"pending"}function Cx(e){return Array.isArray(e)&&e.length===2&&typeof e[0]=="number"&&Number.isFinite(e[0])&&e[0]>=0&&typeof e[1]=="number"&&Number.isFinite(e[1])&&e[1]>0?[e[0],e[1]]:[0,1]}function Ld(e){if(!_d(e)||!Array.isArray(e.trees))return null;let t=[];for(let n of e.trees){if(!_d(n)||typeof n.id!="string")continue;let a=[];if(Array.isArray(n.tasks))for(let i of n.tasks)!_d(i)||typeof i.id!="string"||typeof i.title!="string"||a.push({id:i.id,parent:typeof i.parent=="string"?i.parent:null,title:i.title,description:typeof i.description=="string"?i.description:"",status:Ax(i.status),done:Cx(i.done),timeShare:typeof i.timeShare=="number"&&i.timeShare>0?i.timeShare:1,remaining:typeof i.remaining=="number"&&i.remaining>=0?i.remaining:void 0,mode:i.mode==="parallel"?"parallel":"serial",note:typeof i.note=="string"?i.note:"",details:typeof i.details=="string"?i.details:""});t.push({id:n.id,title:typeof n.title=="string"?n.title:void 0,tasks:a,createdAt:typeof n.createdAt=="number"?n.createdAt:void 0})}return{trees:t,activeTreeId:typeof e.activeTreeId=="string"?e.activeTreeId:null,error:typeof e.error=="string"?e.error:null}}function Yv(e){return e==="active"||e==="blocked"?e:"pending"}function Tx(e){let t=new Map;for(let r of e){if(r.status==="retired")continue;let l=t.get(r.parent);l?l.push(r):t.set(r.parent,[r])}let n=new Map,a=new Set,i=(r,l)=>{if(a.has(r))return;a.add(r);let o=t.get(r);if(!o||o.length===0)return;let s=o.map(g=>{let v=g.done??[0,1],x=i(g.id,g.mode??"serial");if(x)return n.set(g.id,x),{task:g,measure:x};let T=g.status==="done"?1:Math.min(1,v[0]/v[1]),E={done:T,active:0,pending:0,blocked:0};E[Yv(g.status)]=1-T;let M={progress:T,status:g.status,remaining:g.status==="done"?0:g.remaining??null,parts:E};return n.set(g.id,M),{task:g,measure:M}}),c=Math.max(...o.map(g=>g.timeShare??1)),u=s.reduce((g,{task:v})=>g+(v.timeShare??1)/c,0),h=s.map(({measure:g})=>g.status),d=h.every(g=>g==="done")?"done":h.includes("active")?"active":h.includes("blocked")?"blocked":h.includes("paused")?"paused":"pending",f=d==="done"?1:Math.min(.9999,s.reduce((g,{task:v,measure:x})=>g+(v.timeShare??1)/c*x.progress,0)/Math.max(1e-4,u)),b=s.map(({measure:g})=>g.remaining??0),y=s.some(({measure:g})=>g.remaining===null)?null:l==="parallel"?Math.max(...b):b.reduce((g,v)=>g+v,0),N={done:f,active:0,pending:0,blocked:0};for(let{task:g,measure:v}of s){let x=(g.timeShare??1)/c/Math.max(1e-4,u);for(let T of Bd)N[T]+=x*v.parts[T]}N.done=f;let m=N.active+N.pending+N.blocked;if(m>0)for(let g of["active","pending","blocked"])N[g]=N[g]/m*(1-f);else N[Yv(d)]=1-f;let p={progress:f,status:d,remaining:y,parts:N};return n.set(r,p),p};return i(null,"serial"),n}function rr({timeline:e,running:t=!1,title:n,locale:a="zh",collapsible:i=!1,defaultCollapsed:r=!1,autoCollapseOnComplete:l=!1,suppressEmptyWorkingPill:o=!1,className:s}){let c=(0,ot.useMemo)(()=>Ld(e),[e]),[u,h]=(0,ot.useState)(()=>new Set),d=(0,ot.useMemo)(()=>{if(!c||c.trees.length===0)return null;if(c.activeTreeId){let k=c.trees.find(_=>_.id===c.activeTreeId);if(k)return k}return c.trees[c.trees.length-1]??null},[c]),f=(0,ot.useMemo)(()=>d?d.tasks.filter(k=>k.status!=="retired"):[],[d]),b=(0,ot.useMemo)(()=>Tx(f),[f]),y=(0,ot.useMemo)(()=>{let k=new Map;for(let _ of f){let J=k.get(_.parent);J?J.push(_):k.set(_.parent,[_])}return k},[f]),N=(0,ot.useMemo)(()=>{let k=new Map,_=z=>{let L=k.get(z);if(L)return L;let te=y.get(z)??[];if(te.length===0){let X={done:f.find(et=>et.id===z)?.status==="done"?1:0,total:1};return k.set(z,X),X}let ye=0,xe=0;for(let W of te){let X=_(W.id);ye+=X.done,xe+=X.total}let D={done:ye,total:xe};return k.set(z,D),D},J=0,ie=0;for(let z of f)(y.get(z.id)??[]).length===0&&(ie+=1,z.status==="done"&&(J+=1)),_(z.id);return{cache:k,allDone:J,allTotal:ie}},[f,y]),m=f.length>0&&(b.get(null)?.status==="done"||N.allTotal>0&&N.allDone>=N.allTotal),[p,g]=(0,ot.useState)(()=>i&&(r||l&&!t&&m)),v=(0,ot.useRef)(t),x=(0,ot.useRef)(m),T=(0,ot.useRef)(!1);(0,ot.useEffect)(()=>{let k=v.current,_=x.current;if(v.current=t,x.current=m,!(!i||!l)){if(k&&!t){g(!0);return}if(!k&&t&&!T.current){g(!1);return}!t&&!_&&m&&g(!0)}},[t,m,i,l]);let E=(0,ot.useCallback)(()=>{T.current=!0,g(k=>!k)},[]),M=(0,ot.useCallback)(k=>{h(_=>{let J=new Set(_);return J.has(k)?J.delete(k):J.add(k),J})},[]);if(!d||f.length===0)return t?o?null:(0,P.jsxs)("div",{className:"dui-inline-working",role:"status","aria-live":"polite",children:[(0,P.jsx)(Rt,{size:13}),(0,P.jsx)("span",{children:a==="en"?"Working\u2026":"\u6B63\u5728\u5904\u7406\u4E2D\u2026"})]}):null;let I=b.get(null)??{progress:0,status:t?"active":"pending",remaining:null,parts:{done:0,active:0,pending:1,blocked:0}},U=Math.round(I.progress*100),re=Math.min(1,I.parts.done+I.parts.active),Q=y.get(null)??[],j=Q.length===1?Q[0]:void 0,de=j!==void 0&&(y.get(j.id)?.length??0)>0&&d.title!==void 0&&j.title.trim()===d.title.trim()?y.get(j.id)??[]:Q,K=n||d.title||(a==="en"?"Execution steps":"\u6267\u884C\u6B65\u9AA4"),ae=k=>a==="en"?k==="blocked"?"Blocked":k==="paused"?"Paused":k:k==="blocked"?"\u5DF2\u963B\u585E":k==="paused"?"\u5DF2\u6682\u505C":k,se=k=>k==="done"?(0,P.jsx)("span",{className:"dui-step-icon","data-status":"done","aria-hidden":"true",children:(0,P.jsx)(Wn,{size:10})}):k==="active"?(0,P.jsx)("span",{className:"dui-step-icon","data-status":"active","aria-hidden":"true",children:(0,P.jsx)(Rt,{size:13})}):k==="blocked"||k==="paused"?(0,P.jsx)("span",{className:"dui-step-icon","data-status":k,"aria-hidden":"true",children:(0,P.jsx)("span",{className:"dui-dot","data-state":k==="blocked"?"error":"warn"})}):(0,P.jsx)("span",{className:"dui-step-icon","data-status":"pending","aria-hidden":"true"}),ee=(k,_,J=!1)=>{let ie=y.get(k.id)??[],z=ie.length>0,te=(b.get(k.id)??{progress:k.status==="done"?1:0,status:k.status,remaining:k.remaining??null,parts:{done:0,active:0,pending:1,blocked:0}}).status,ye=z&&u.has(k.id),xe=N.cache.get(k.id),D=z&&k.mode==="parallel"&&ie.length>1,W=!z&&!!k.note&&(te==="active"||te==="blocked"||te==="paused"),X=(0,P.jsxs)(P.Fragment,{children:[se(te),(0,P.jsxs)("div",{className:"dui-step-content",children:[(0,P.jsxs)("div",{className:"dui-step-primary",children:[(0,P.jsx)("span",{className:z||te==="active"?"dui-step-title dui-step-title-strong":"dui-step-title",title:k.title,children:k.title}),z&&k.mode==="parallel"&&(0,P.jsxs)("span",{className:"dui-pill","data-tone":"accent",children:[(0,P.jsx)(Rd,{size:10}),(0,P.jsx)("span",{children:a==="en"?"Parallel":"\u5E76\u884C"})]}),(0,P.jsxs)("span",{className:"dui-step-meta dui-num",children:[!z&&(te==="blocked"||te==="paused")&&(0,P.jsx)("span",{className:"dui-pill","data-tone":te==="blocked"?"danger":"warn",children:ae(te)}),z&&xe&&(0,P.jsxs)("span",{children:[xe.done,"/",xe.total]}),z&&(0,P.jsx)("span",{className:"dui-step-caret","data-open":ye?void 0:"true","aria-hidden":"true",children:(0,P.jsx)(Da,{size:12})})]})]}),W&&(0,P.jsx)("span",{className:"dui-step-note",title:k.note,children:k.note})]})]}),et=z?(0,P.jsx)("button",{type:"button",className:"dui-step-row dui-step-row-btn","data-status":te==="active"&&_>0?"active":te==="blocked"?"blocked":void 0,"aria-expanded":!ye,onClick:()=>M(k.id),children:X}):(0,P.jsx)("div",{className:"dui-step-row","data-status":te,children:X}),B=ie.length>0?(0,P.jsx)("div",{className:"dui-collapse","data-open":ye?void 0:"true",children:(0,P.jsx)("div",{className:"dui-collapse-body",children:D?(0,P.jsx)("div",{className:"dui-step-parallel-grid",children:ie.map((O,S)=>(0,P.jsxs)("div",{className:"dui-step-lane",children:[(0,P.jsxs)("div",{className:"dui-step-lane-caption",children:[(0,P.jsx)(Rd,{size:10}),(0,P.jsx)("span",{children:a==="en"?`Branch ${S+1}`:`\u5206\u652F ${S+1}`})]}),ee(O,_+1,!0)]},O.id))}):(0,P.jsx)("div",{className:"dui-step-children",children:ie.map(O=>ee(O,_+1,!1))})})}):null;return J?(0,P.jsxs)("div",{children:[et,B]},k.id):(0,P.jsxs)("div",{className:"dui-step-group",children:[et,B]},k.id)},ve=a==="en"?`${N.allDone}/${N.allTotal} steps`:`${N.allDone}/${N.allTotal} \u6B65`,ue=i&&p;return(0,P.jsx)("div",{className:s?`dui-step-wrap ${s}`:"dui-step-wrap","data-collapsed":ue?"true":void 0,role:"region","aria-label":K,children:ue?(0,P.jsxs)("button",{type:"button",className:"dui-step-compact-strip","aria-expanded":!1,onClick:E,children:[(0,P.jsxs)("span",{className:"dui-step-overview-left",children:[(0,P.jsx)("span",{className:"dui-step-caret","aria-hidden":"true",children:(0,P.jsx)(Da,{size:12})}),(0,P.jsx)("span",{className:"dui-step-compact-title",title:K,children:K}),(0,P.jsx)("span",{className:"dui-step-compact-sep","aria-hidden":"true",children:"\xB7"}),(0,P.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[ve," \xB7 ",U,"%"]})]}),(0,P.jsx)("span",{className:"dui-progress-track dui-progress-track-inline",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":U,"aria-label":K,children:Bd.map(k=>(0,P.jsx)("span",{className:"dui-progress-seg","data-part":k,style:{width:`${Math.max(0,Math.min(1,I.parts[k]))*100}%`}},k))})]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)("div",{className:"dui-step-overview",children:[i?(0,P.jsxs)("button",{type:"button",className:"dui-step-overview-toggle","aria-expanded":!0,onClick:E,children:[(0,P.jsxs)("span",{className:"dui-step-overview-left",children:[(0,P.jsx)("span",{className:"dui-step-caret","data-open":"true","aria-hidden":"true",children:(0,P.jsx)(Da,{size:12})}),(0,P.jsx)("span",{className:"dui-step-plan-title",title:K,children:K})]}),(0,P.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[ve," \xB7 ",U,"%"]})]}):(0,P.jsxs)("div",{className:"dui-step-overview-top",children:[(0,P.jsx)("span",{className:"dui-step-plan-title",title:K,children:K}),(0,P.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[ve," \xB7 ",U,"%"]})]}),(0,P.jsxs)("div",{className:"dui-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":U,"aria-label":K,children:[Bd.map(k=>(0,P.jsx)("span",{className:"dui-progress-seg","data-part":k,style:{width:`${Math.max(0,Math.min(1,I.parts[k]))*100}%`}},k)),(I.status==="active"||t)&&re>0&&(0,P.jsx)("span",{className:"dui-progress-shimmer",style:{width:`${re*100}%`}})]})]}),(0,P.jsx)("div",{className:"dui-collapse","data-open":"true",children:(0,P.jsx)("div",{className:"dui-collapse-body",children:(0,P.jsx)("div",{className:"dui-step-list",role:"tree","aria-label":K,children:de.map(k=>ee(k,0,!1))})})})]})})}var Ee=pe(Dt(),1);function Nx(e,t,n=16e3){if(e.length===0||t<=0)return new Float32Array(0);if(t===n)return e;let a=t/n,i=Math.max(1,Math.round(e.length/a)),r=new Float32Array(i);for(let l=0;l<i;l+=1){let o=l*a,s=Math.floor(o),c=Math.min(s+1,e.length-1),u=o-s;r[l]=e[s]*(1-u)+e[c]*u}return r}function Ex(e,t=16e3){let r=e.length*2,l=new ArrayBuffer(44+r),o=new DataView(l),s=(u,h)=>{for(let d=0;d<h.length;d+=1)o.setUint8(u+d,h.charCodeAt(d))};s(0,"RIFF"),o.setUint32(4,36+r,!0),s(8,"WAVE"),s(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,1,!0),o.setUint32(24,t,!0),o.setUint32(28,t*1*2,!0),o.setUint16(32,1*2,!0),o.setUint16(34,16,!0),s(36,"data"),o.setUint32(40,r,!0);let c=44;for(let u=0;u<e.length;u+=1){let h=Math.max(-1,Math.min(1,e[u])),d=h<0?Math.round(h*32768):Math.round(h*32767);o.setInt16(c,d,!0),c+=2}return new Uint8Array(l)}function Mx(e){let n=[];for(let a=0;a<e.length;a+=32768){let i=e.subarray(a,Math.min(a+32768,e.length)),r="";for(let l=0;l<i.length;l+=1)r+=String.fromCharCode(i[l]);n.push(r)}return btoa(n.join(""))}function Rx(e){let t=0;for(let i of e)t+=i.length;let n=new Float32Array(t),a=0;for(let i of e)n.set(i,a),a+=i.length;return n}async function Qv(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),n=window.AudioContext||window.webkitAudioContext;if(!n){for(let u of t.getTracks())u.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let a=new n;if(a.state==="suspended")try{await a.resume()}catch{}let i=a.createMediaStreamSource(t),r=a.createScriptProcessor(4096,1,1),l=a.createGain();l.gain.value=0;let o=[],s=!0;r.onaudioprocess=u=>{if(!s)return;let h=u.inputBuffer.getChannelData(0),d=new Float32Array(h.length);if(d.set(h),o.push(d),e){let f=0;for(let y=0;y<h.length;y+=1)f+=h[y]*h[y];let b=Math.sqrt(f/Math.max(1,h.length));e(Math.min(1,b*5))}},i.connect(r),r.connect(l),l.connect(a.destination);let c=()=>{s=!1;try{r.disconnect()}catch{}try{i.disconnect()}catch{}try{l.disconnect()}catch{}for(let u of t.getTracks())try{u.stop()}catch{}try{a.close()}catch{}};return{cancel:()=>{c()},stop:async()=>{let u=a.sampleRate||48e3;c();let h=Rx(o),d=Nx(h,u,16e3),f=d.length/16e3;if(f<.25)throw new Error("RECORDING_TOO_SHORT");let b=Ex(d,16e3);return{audioBase64:Mx(b),durationSeconds:f,byteLength:b.byteLength}}}}var Le=pe(Ve(),1),Xv=320,Dx=2800,zx=[.55,.95,.72,1,.6];function Kv(e){return e||(typeof globalThis>"u"?void 0:globalThis.DSHApp?.stt)}function ps(e){if(!e||typeof e!="object")return"";let t=e,n=t.value&&typeof t.value=="object"?t.value:null,a=t.text??t.transcript??n?.text??n?.transcript??"";return typeof a=="string"?a.trim():""}function Zv({onTranscript:e,transcribeAudio:t,sttHelper:n,available:a,disabled:i=!1,compact:r=!1,iconOnly:l=!1,mode:o="hybrid",locale:s="zh",className:c}){let[u,h]=(0,Ee.useState)("idle"),[d,f]=(0,Ee.useState)("hold"),[b,y]=(0,Ee.useState)(0),[N,m]=(0,Ee.useState)(0),[p,g]=(0,Ee.useState)(null),v=(0,Ee.useRef)(null),x=(0,Ee.useRef)("idle"),T=(0,Ee.useRef)("hold"),E=(0,Ee.useRef)(0),M=(0,Ee.useRef)(0),I=(0,Ee.useRef)("none"),U=(0,Ee.useRef)(null),re=(0,Ee.useRef)(null),Q=(0,Ee.useRef)(null);x.current=u,T.current=d;let j=Kv(n),be=!!(j?.recordStart&&j?.recordStop),de=!!j?.startRecording,K=typeof navigator<"u"&&!!navigator.mediaDevices?.getUserMedia&&!!(t||j?.transcribe),ae=a!==void 0?a:be||de||K,se=(0,Ee.useCallback)(()=>{U.current!==null&&(window.clearInterval(U.current),U.current=null),re.current!==null&&(window.clearInterval(re.current),re.current=null)},[]),ee=(0,Ee.useCallback)(()=>{Q.current!==null&&(window.clearTimeout(Q.current),Q.current=null)},[]),ve=(0,Ee.useCallback)((B,O)=>{ee(),g({short:B,detail:O||B}),h("error"),Q.current=window.setTimeout(()=>{g(null),h(S=>S==="error"?"idle":S)},Dx)},[ee]);(0,Ee.useEffect)(()=>()=>{se(),ee(),v.current?.cancel().catch(()=>{}),v.current=null},[se,ee]);let ue=(0,Ee.useCallback)(async()=>{let B=Kv(n);if(B?.recordStart&&B?.recordStop){let S=await B.recordStart();if(S&&S.ok===!1)throw new Error("HELPER_MIC_START_FAILED");return B.recordLevel&&(re.current=window.setInterval(()=>{B.recordLevel?.().then(R=>{R&&typeof R.level=="number"&&y(Math.max(0,Math.min(1,R.level)))}).catch(()=>{})},100)),{stop:async()=>{let R=await B.recordStop({transcribe:!t}),G=ps(R);if(G)return G;if(R?.wavBase64&&t)return(await t(R.wavBase64)).trim();if(R?.wavBase64&&B.transcribe)return ps(await B.transcribe({wavBase64:R.wavBase64}));if(R?.durationMs!==void 0&&R.durationMs<250)throw new Error("RECORDING_TOO_SHORT");return""},cancel:async()=>{await B.recordCancel?.().catch(()=>{})}}}if(B?.startRecording&&!t){let S=await B.startRecording({onLevel:R=>y(Math.max(0,Math.min(1,R)))});return{stop:async()=>ps(await S.stop()),cancel:async()=>{await S.cancel().catch(()=>{})}}}let O=await Qv(S=>{y(S)});return{stop:async()=>{let S=await O.stop();if(t)return(await t(S.audioBase64)).trim();if(B?.transcribe)return ps(await B.transcribe({wavBase64:S.audioBase64}));throw new Error("SPEECH_UNAVAILABLE")},cancel:async()=>{O.cancel()}}},[n,t]),k=(0,Ee.useCallback)(async()=>{se();let B=v.current;if(v.current=null,!B){h("idle"),m(0),y(0);return}h("transcribing"),y(0);try{let O=(await B.stop()).trim();O?(g(null),h("idle"),e(O)):ve(s==="en"?"No speech detected":"\u672A\u8BC6\u522B\u5230\u8BED\u97F3")}catch(O){let S=O instanceof Error?O.message:String(O);S==="RECORDING_TOO_SHORT"?ve(s==="en"?"Too short":"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED"):S==="SPEECH_UNAVAILABLE"?ve(s==="en"?"Voice unavailable":"\u8BED\u97F3\u4E0D\u53EF\u7528"):ve(s==="en"?"Transcription failed":"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",S)}finally{m(0)}},[se,s,e,ve]),_=(0,Ee.useCallback)(()=>{se(),ee(),x.current==="starting"&&(I.current="cancel");let B=v.current;v.current=null,B&&B.cancel().catch(()=>{}),g(null),h("idle"),y(0),m(0)},[ee,se]),J=(0,Ee.useCallback)(async B=>{if(!(i||!ae)&&!(x.current!=="idle"&&x.current!=="error")){ee(),g(null),y(0),m(0),f(B),T.current=B,I.current="none",E.current=Date.now(),h("starting");try{let O=await ue(),S=I.current;if(I.current="none",S==="cancel"){se(),await O.cancel().catch(()=>{}),h("idle");return}if(v.current=O,M.current=Date.now(),S==="finish"){await k();return}S==="lock"&&(f("locked"),T.current="locked"),h("recording"),U.current=window.setInterval(()=>{m((Date.now()-M.current)/1e3)},100)}catch(O){se(),I.current="none";let S=O instanceof Error?O.message:String(O);/Permission|NotAllowed|denied/i.test(S)?ve(s==="en"?"Mic denied":"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",S):ve(s==="en"?"Mic unavailable":"\u9EA6\u514B\u98CE\u4E0D\u53EF\u7528",S)}}},[ae,ee,se,i,k,s,ve,ue]);(0,Ee.useEffect)(()=>{if(u!=="recording"||d!=="locked")return;let B=O=>{O.key==="Escape"&&(O.preventDefault(),_())};return window.addEventListener("keydown",B),()=>window.removeEventListener("keydown",B)},[u,d,_]);let ie=(0,Ee.useCallback)(B=>{if(!(B.button!==0&&B.pointerType==="mouse")&&(B.preventDefault(),!(i||!ae||x.current==="transcribing"))){if(x.current==="recording"&&T.current==="locked"){k();return}if(x.current==="starting"&&T.current==="locked"){_();return}if(o==="toggle"){J("locked");return}try{B.currentTarget.setPointerCapture(B.pointerId)}catch{}J("hold")}},[J,_,ae,i,k,o]),z=(0,Ee.useCallback)(B=>{try{B.currentTarget.hasPointerCapture(B.pointerId)&&B.currentTarget.releasePointerCapture(B.pointerId)}catch{}if(o==="toggle"||T.current==="locked")return;let O=Date.now()-E.current;if(x.current==="starting"){o==="hybrid"&&O<Xv?(I.current="lock",f("locked"),T.current="locked"):I.current="cancel";return}x.current==="recording"&&(o==="hybrid"&&O<Xv?(f("locked"),T.current="locked"):k())},[k,o]),L=(0,Ee.useCallback)(B=>{if(B.key==="Escape"&&(x.current==="recording"||x.current==="starting")){B.preventDefault(),_();return}(B.key===" "||B.key==="Enter")&&!B.repeat&&(B.preventDefault(),x.current==="recording"?k():(x.current==="idle"||x.current==="error")&&J(o==="hold"?"hold":"locked"))},[J,_,k,o]),te=(0,Ee.useCallback)(B=>{o==="hold"&&(B.key===" "||B.key==="Enter")&&(B.preventDefault(),x.current==="recording"&&k())},[k,o]),ye=u==="recording"&&d==="locked",xe=u==="recording"&&d==="hold",D=ae?u==="recording"?ye?"recording-locked":"recording":u:"unavailable",W=s==="en"?o==="hold"?"Hold to speak":o==="toggle"?"Voice":"Tap or hold":o==="hold"?"\u6309\u4F4F\u8BF4\u8BDD":o==="toggle"?"\u70B9\u51FB\u8BF4\u8BDD":"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",X=ae?u==="error"&&p?p.detail:ye?s==="en"?"Click to finish (Esc cancels)":"\u70B9\u51FB\u5B8C\u6210\uFF08Esc \u53D6\u6D88\uFF09":xe?s==="en"?"Release to transcribe":"\u677E\u5F00\u5B8C\u6210\u8BC6\u522B":s==="en"?"Hold to speak or tap to lock recording":"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3":s==="en"?"Voice input unavailable":"\u8BED\u97F3\u8F93\u5165\u6682\u4E0D\u53EF\u7528",et=["dui-voice-capsule",r?"dui-voice-capsule-compact":"",l&&u==="idle"?"dui-voice-capsule-icon":"",c||""].filter(Boolean).join(" ");return(0,Le.jsxs)("span",{className:et,"data-state":D,title:X,children:[(0,Le.jsx)("button",{type:"button",className:"dui-voice-main",disabled:i||!ae||u==="transcribing","aria-label":X,"aria-pressed":u==="recording",onPointerDown:ie,onPointerUp:z,onPointerCancel:()=>{T.current!=="locked"&&_()},onKeyDown:L,onKeyUp:te,children:u==="starting"||u==="transcribing"?(0,Le.jsxs)(Le.Fragment,{children:[(0,Le.jsx)(Rt,{size:13}),(0,Le.jsx)("span",{className:"dui-voice-text",children:u==="starting"?s==="en"?"Starting\u2026":"\u51C6\u5907\u4E2D\u2026":s==="en"?"Transcribing\u2026":"\u8BC6\u522B\u4E2D\u2026"})]}):u==="recording"?(0,Le.jsxs)(Le.Fragment,{children:[ye?(0,Le.jsx)("span",{className:"dui-voice-stop-dot","aria-hidden":"true",children:(0,Le.jsx)(hl,{size:8})}):(0,Le.jsx)("span",{className:"dui-voice-rec-dot","aria-hidden":"true"}),(0,Le.jsx)("span",{className:"dui-voice-bars","aria-hidden":"true",children:zx.map((B,O)=>{let S=Math.round(4+Math.min(1,b*B+.14)*10);return(0,Le.jsx)("span",{className:"dui-voice-bar",style:{height:`${S}px`}},O)})}),(0,Le.jsxs)("span",{className:"dui-voice-timer dui-num",children:[N.toFixed(1),"s"]}),(0,Le.jsx)("span",{className:"dui-voice-hint",children:ye?s==="en"?"Done":"\u70B9\u51FB\u5B8C\u6210":s==="en"?"Release":"\u677E\u5F00\u5B8C\u6210"})]}):u==="error"&&p?(0,Le.jsxs)(Le.Fragment,{children:[(0,Le.jsx)(_v,{size:13}),(0,Le.jsx)("span",{className:"dui-voice-text",role:"alert",children:p.short})]}):(0,Le.jsxs)(Le.Fragment,{children:[(0,Le.jsx)(Mv,{size:14}),!l&&(0,Le.jsx)("span",{className:"dui-voice-text",children:ae?W:s==="en"?"No mic":"\u8BED\u97F3\u4E0D\u53EF\u7528"})]})}),ye&&(0,Le.jsx)("button",{type:"button",className:"dui-voice-cancel","aria-label":s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",title:s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",onClick:B=>{B.stopPropagation(),_()},children:(0,Le.jsx)(ar,{size:11})})]})}var w=pe(Ve(),1);function lr(e,t){let n=String(e??"");if(!n)return"";if(n=n.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi,"").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi,"").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*$/gi,"").replace(/<command-message\b[^>]*>[\s\S]*$/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*$/gi,""),t?.unwrapUserWrapper!==!1){let a=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*\n?([\s\S]+)$/.exec(n);a&&a[1].trim().length>0&&(n=a[1])}return n.replace(/\n{3,}/g,`

`).trim()}function Ox(e){let t=[],n=[],a=()=>{if(n.length===0)return;let i=n;n=[];let r=i.map(p=>lr(p.text,{unwrapUserWrapper:!1})),l=i.some(p=>!!p.streaming),o=-1;for(let p=r.length-1;p>=0;p-=1)if(r[p].length>0){o=p;break}let s=o>=0&&i.slice(o+1).some(p=>!!(p.tools&&p.tools.length>0)),c=l&&s?-1:o,u=[],h,d,f,b=new Set,y=[],N=p=>{if(p)for(let g of p){let v=`${g.kind}::${g.title??""}::${g.content}`;b.has(v)||(b.add(v),y.push(g))}};i.forEach((p,g)=>{p.createdAt!==void 0&&(f=p.createdAt),p.timeline!==void 0&&p.timeline!==null&&(h=p.timeline),p.error&&(d=p.error);let v=p.reasoning?lr(p.reasoning,{unwrapUserWrapper:!1}):"";v&&u.push({id:`${p.id}:reasoning`,kind:"reasoning",text:v,streaming:!!(p.streaming&&!r[g])});let x=r[g];x&&g!==c&&u.push({id:`${p.id}:thought`,kind:"thought",text:x,createdAt:p.createdAt}),p.tools&&p.tools.length>0&&p.tools.forEach((T,E)=>{u.push({id:`${p.id}:tool:${T.id||E}`,kind:"tool",trace:T})}),g===c&&N(p.visuals)}),i.forEach((p,g)=>{g!==c&&N(p.visuals)});let m=c>=0?r[c]:"";!m&&u.length===0&&h===void 0&&y.length===0&&!d&&!l||t.push({kind:"assistant-turn",id:i[0].id,streaming:l,...d?{error:d}:{},...f!==void 0?{createdAt:f}:{},workSteps:u,...h!==void 0?{timeline:h}:{},finalText:m,finalVisuals:y,messages:i})};for(let i of e)if(i.role==="user"){let r=lr(i.text,{unwrapUserWrapper:!0});if(i.isMeta||!r)continue;a(),t.push({kind:"user",id:i.id,message:i,text:r})}else if(i.role==="system"){let r=lr(i.text,{unwrapUserWrapper:!1});if(i.isMeta||!r)continue;a(),t.push({kind:"system",id:i.id,message:i,text:r})}else n.push(i);return a(),t}function _x(e,t,n="zh"){let a=n==="en",i=new Map,r=0,l=0,o=0,s=0,c=0,u=0,h=0,d=!1,f="";for(let p of e)if(p.kind==="tool"){r+=1;let g=p.trace.name||"tool";i.set(g,(i.get(g)??0)+1),p.trace.status==="running"?(o+=1,f=g):l+=1,p.trace.status==="error"&&(s+=1),typeof p.trace.durationMs=="number"&&Number.isFinite(p.trace.durationMs)&&(h+=p.trace.durationMs,d=!0)}else p.kind==="reasoning"?c+=1:p.kind==="thought"&&(u+=1);let b=r>0?r:c+u,y=[...i.entries()].slice(0,3).map(([p,g])=>g>1?`${p} \xD7${g}`:p).join(", "),N=i.size>3?a?` +${i.size-3}`:` \u7B49 ${i.size} \u9879`:"",m;if(t||o>0){let p=r>0?l:u;f&&p>0?m=a?`Working \xB7 ${p} steps done \xB7 ${f}`:`\u6B63\u5728\u6267\u884C \xB7 \u5DF2\u5B8C\u6210 ${p} \u6B65 \xB7 ${f}`:p>0?m=a?`Working \xB7 ${p} steps done`:`\u6B63\u5728\u6267\u884C \xB7 \u5DF2\u5B8C\u6210 ${p} \u6B65`:f?m=a?`Working \xB7 ${f}`:`\u6B63\u5728\u6267\u884C \xB7 ${f}`:m=a?"Thinking\u2026":"\u6B63\u5728\u601D\u8003\u2026"}else r>0?m=a?`Completed ${r} ${r===1?"step":"steps"}${y?` \xB7 ${y}${N}`:""}`:`\u5DF2\u5B8C\u6210 ${r} \u6B65${y?` \xB7 ${y}${N}`:""}`:u>0?m=a?`Completed ${u} intermediate ${u===1?"step":"steps"}`:`\u5DF2\u5B8C\u6210 ${u} \u4E2A\u4E2D\u95F4\u6B65\u9AA4`:m=a?"Thought process":"\u5DF2\u601D\u8003\u8FC7\u7A0B";return{label:m,totalSteps:b,toolCount:r,runningCount:o,errorCount:s,totalDurationMs:d?h:null}}function Fv(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),a=t%60;return`${String(n).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function Jv(e,t="zh"){let n=t==="en";if(!e)return{primary:n?"Thinking\u2026":"\u6B63\u5728\u601D\u8003\u2026",showSubagentPill:!1};let a=Math.max(0,Number(e.activeSubagents)||0),i=e.detail?.trim()||"";if(e.phase==="tool"&&e.toolName){let r=e.toolName.trim(),l=r.toLowerCase(),o;if(l.includes("write")||l.includes("edit")||l.includes("patch")||l.includes("create"))o=i?n?`Writing ${i}`:`\u6B63\u5728\u5199\u5165 ${i}`:n?"Writing files\u2026":"\u6B63\u5728\u7F16\u5199\u6587\u4EF6\u2026";else if(l.includes("read")||l.includes("glob")||l.includes("grep")||l.includes("find")||l.includes("list"))o=i?n?`Reading ${i}`:`\u6B63\u5728\u8BFB\u53D6 ${i}`:n?"Reading project files\u2026":"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u2026";else if(l.includes("bash")||l.includes("shell")||l.includes("exec"))o=i?n?`Running ${i}`:`\u6B63\u5728\u6267\u884C ${i}`:n?"Running command\u2026":"\u6B63\u5728\u6267\u884C\u547D\u4EE4\u2026";else if(l.includes("web")||l.includes("fetch")||l.includes("search"))o=i?n?`Searching ${i}`:`\u6B63\u5728\u68C0\u7D22 ${i}`:n?"Searching web\u2026":"\u6B63\u5728\u8054\u7F51\u68C0\u7D22\u2026";else if(l.includes("run_code")||l.includes("ptc"))o=i?n?`Running code: ${i}`:`\u6B63\u5728\u8FD0\u884C\u4EE3\u7801\uFF1A${i}`:n?"Running code\u2026":"\u6B63\u5728\u8FD0\u884C\u4EE3\u7801\u2026";else{if(l.includes("subagent"))return o=a>0?n?`${a} subagent(s) running`:`${a} \u4E2A\u5B50\u4EE3\u7406\u534F\u540C\u6267\u884C\u4E2D`:n?"Running subagent\u2026":"\u6B63\u5728\u8C03\u7528\u5B50\u4EE3\u7406\u2026",{primary:o,showSubagentPill:!1};o=i?n?`${r}: ${i}`:`\u8C03\u7528 ${r}\uFF1A${i}`:n?`Running ${r}`:`\u6B63\u5728\u8C03\u7528 ${r}`}return{primary:o,showSubagentPill:a>0}}return e.phase==="subagent"||a>0?{primary:a>0?n?`${a} subagent(s) running`:`${a} \u4E2A\u5B50\u4EE3\u7406\u534F\u540C\u6267\u884C\u4E2D`:n?"Running subagent\u2026":"\u6B63\u5728\u8C03\u7528\u5B50\u4EE3\u7406\u2026",showSubagentPill:!1}:{primary:n?"Thinking\u2026":"\u6B63\u5728\u601D\u8003\u2026",showSubagentPill:!1}}function Wv(e){return e>=1e3?`${(e/1e3).toFixed(1)}s`:`${Math.round(e)}ms`}function Bx({trace:e,locale:t}){let n=e.status==="error",[a,i]=(0,Qe.useState)(n),r=!!(e.input||e.output);return(0,w.jsxs)("div",{className:"dui-tool-card","data-status":e.status||"done",children:[(0,w.jsxs)("button",{type:"button",className:"dui-tool-head",disabled:!r,"aria-expanded":r?a:void 0,onClick:()=>r&&i(l=>!l),children:[(0,w.jsxs)("span",{className:"dui-tool-head-left",children:[(0,w.jsx)("span",{className:"dui-tool-icon","aria-hidden":"true",children:e.status==="running"?(0,w.jsx)(Rt,{size:11}):(0,w.jsx)(Bv,{size:11})}),(0,w.jsx)("span",{className:"dui-mono dui-tool-name",children:e.name}),e.summary&&(0,w.jsx)("span",{className:"dui-tool-summary",title:e.summary,children:e.summary})]}),(0,w.jsxs)("span",{className:"dui-tool-head-right dui-num",children:[typeof e.durationMs=="number"&&(0,w.jsx)("span",{className:"dui-tool-dur",children:Wv(e.durationMs)}),(0,w.jsx)("span",{className:"dui-dot","data-state":e.status==="error"?"error":e.status==="running"?"accent":"ok","aria-label":e.status||"done"}),r&&(0,w.jsx)("span",{className:"dui-step-caret","data-open":a?"true":void 0,"aria-hidden":"true",children:(0,w.jsx)(Da,{size:11})})]})]}),r&&(0,w.jsx)("div",{className:"dui-collapse","data-open":a?"true":void 0,children:(0,w.jsx)("div",{className:"dui-collapse-body",children:(0,w.jsxs)("div",{className:"dui-tool-body",children:[e.input&&(0,w.jsxs)("div",{className:"dui-tool-section",children:[(0,w.jsx)("div",{className:"dui-tool-section-label",children:t==="en"?"Input":"\u8F93\u5165"}),(0,w.jsx)("pre",{className:"dui-md-pre",children:(0,w.jsx)("code",{children:e.input})})]}),e.output&&(0,w.jsxs)("div",{className:"dui-tool-section",children:[(0,w.jsx)("div",{className:"dui-tool-section-label",children:t==="en"?"Output":"\u8F93\u51FA"}),(0,w.jsx)("pre",{className:"dui-md-pre",children:(0,w.jsx)("code",{children:e.output})})]})]})})})]})}function Lx({text:e,locale:t}){let[n,a]=(0,Qe.useState)(!1),i=e.replace(/\s+/g," ").trim();return(0,w.jsxs)("div",{className:"dui-reasoning-card",children:[(0,w.jsx)("button",{type:"button",className:"dui-reasoning-head","aria-expanded":n,onClick:()=>a(r=>!r),children:(0,w.jsxs)("span",{className:"dui-reasoning-head-left",children:[(0,w.jsx)("span",{className:"dui-step-caret","data-open":n?"true":void 0,"aria-hidden":"true",children:(0,w.jsx)(Da,{size:11})}),(0,w.jsx)("span",{className:"dui-reasoning-label",children:t==="en"?"Reasoning":"\u601D\u8003\u8FC7\u7A0B"}),!n&&i&&(0,w.jsx)("span",{className:"dui-reasoning-preview",title:i,children:i})]})}),n&&(0,w.jsx)("div",{className:"dui-reasoning-body",children:(0,w.jsx)("p",{className:"dui-reasoning-text",children:e})})]})}function Hx({turn:e,locale:t,stepDisplayMode:n,collapsedReplyMode:a,timelineAutoCollapse:i,renderMath:r,renderVisualBlock:l,onCitationClick:o}){let[s,c]=(0,Qe.useState)(()=>n==="detailed");(0,Qe.useEffect)(()=>{c(n==="detailed")},[n]);let u=(0,Qe.useMemo)(()=>_x(e.workSteps,e.streaming,t),[e.workSteps,e.streaming,t]),h=e.workSteps.length>0,d=e.streaming||u.runningCount>0,f=!s&&a==="all"?e.workSteps.filter(b=>b.kind==="thought"):[];return(0,w.jsxs)("div",{className:"dui-ai-turn","data-streaming":e.streaming?"true":void 0,children:[h&&(0,w.jsxs)("div",{className:"dui-work-steps","data-expanded":s?"true":void 0,children:[(0,w.jsxs)("button",{type:"button",className:"dui-work-summary","aria-expanded":s,onClick:()=>c(b=>!b),children:[(0,w.jsxs)("span",{className:"dui-work-summary-left",children:[(0,w.jsx)("span",{className:"dui-work-summary-icon","aria-hidden":"true",children:d?(0,w.jsx)(Rt,{size:12,className:"dui-activity-spinner"}):(0,w.jsx)(Iv,{size:12})}),(0,w.jsx)("span",{className:"dui-work-summary-label",title:u.label,children:u.label})]}),(0,w.jsxs)("span",{className:"dui-work-summary-right dui-num",children:[u.errorCount>0&&(0,w.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":"error"}),u.totalDurationMs!==null&&(0,w.jsx)("span",{className:"dui-tool-dur",children:Wv(u.totalDurationMs)}),(0,w.jsx)("span",{className:"dui-step-caret","data-open":s?"true":void 0,"aria-hidden":"true",children:(0,w.jsx)(Da,{size:11})})]})]}),s&&(0,w.jsx)("div",{className:"dui-collapse","data-open":"true",children:(0,w.jsx)("div",{className:"dui-collapse-body",children:(0,w.jsx)("div",{className:"dui-work-steps-list",children:e.workSteps.map(b=>b.kind==="reasoning"?(0,w.jsx)(Lx,{text:b.text,locale:t},b.id):b.kind==="thought"?(0,w.jsxs)("div",{className:"dui-step-thought",children:[(0,w.jsx)("div",{className:"dui-step-thought-head",children:(0,w.jsx)("span",{className:"dui-pill",children:t==="en"?"Intermediate step":"\u4E2D\u95F4\u6B65\u9AA4"})}),(0,w.jsx)(ir,{text:b.text,locale:t,renderMath:r,renderVisualBlock:l,onCitationClick:o})]},b.id):(0,w.jsx)(Bx,{trace:b.trace,locale:t},b.id))})})})]}),f.map(b=>(0,w.jsx)("div",{className:"dui-step-thought-inline",children:(0,w.jsx)(ir,{text:b.text,locale:t,renderMath:r,renderVisualBlock:l,onCitationClick:o})},b.id)),e.timeline!==void 0&&e.timeline!==null&&(0,w.jsx)(rr,{timeline:e.timeline,running:e.streaming,locale:t,collapsible:!0,autoCollapseOnComplete:i,defaultCollapsed:i&&!e.streaming,suppressEmptyWorkingPill:!0}),e.finalText.trim().length>0&&(0,w.jsx)("div",{className:"dui-turn-final",children:(0,w.jsx)(ir,{text:e.finalText,locale:t,streaming:e.streaming,renderMath:r,renderVisualBlock:l,onCitationClick:o})}),e.finalVisuals.length>0&&(0,w.jsx)("div",{className:"dui-turn-visuals",children:e.finalVisuals.map((b,y)=>l?(0,w.jsx)("div",{className:"dui-md-visual",children:l(b,y)},y):(0,w.jsx)(ir,{text:`\`\`\`${b.kind==="dsh-ui"?"dsh-ui":`visual-${b.kind}`}
${b.content}
\`\`\``,locale:t,streaming:e.streaming},y))}),e.error&&(0,w.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:e.error}),e.streaming&&!e.finalText.trim()&&!h&&(0,w.jsxs)("div",{className:"dui-inline-working",role:"status","aria-live":"polite",children:[(0,w.jsx)(Rt,{size:12}),(0,w.jsx)("span",{children:t==="en"?"Generating\u2026":"\u6B63\u5728\u751F\u6210\u2026"})]})]})}var Ux=36,Vx=148;function $v({mode:e,locale:t="zh",compactMode:n=!1,className:a,stepDisplayMode:i="concise",collapsedReplyMode:r="final-only",timelineAutoCollapse:l=!0,showHeader:o,threadTitle:s,scopeLabel:c,sessions:u,activeSessionId:h,onSelectSession:d,onNewSession:f,onDeleteSession:b,onRenameSession:y,onTogglePinSession:N,historyScopeFilters:m,activeHistoryScopeFilter:p,onHistoryScopeFilterChange:g,headerActions:v,messages:x,emptyTitle:T,emptyDescription:E,emptyState:M,quickPrompts:I,renderMath:U,renderVisualBlock:re,onCitationClick:Q,appName:j,initialPrompt:be,lastAssistantText:de,fallbackNarrative:K,liveActivity:ae,timeline:se,customTimelineNode:ee,approvalNode:ve,askNode:ue,isCompleted:k=!1,launching:_=!1,onLaunchBuiltApp:J,onOpenAppDetail:ie,completionTitle:z,completionDescription:L,isRunning:te=!1,elapsedSec:ye=0,lastError:xe=null,notice:D=null,contextChips:W,onRemoveContextChip:X,showComposer:et=!0,inputValue:B,defaultInputValue:O="",onInputChange:S,onSend:R,onStop:G,sending:Z=!1,stopping:_e=!1,placeholder:wt,showVoice:Se=!0,voiceProps:Ie,composerLeading:Pt,composerTrailing:$n}){let we=e??(Array.isArray(x)?"chat":"build"),[ur,Bn]=(0,Qe.useState)(O),Oa=B!==void 0,cr=Oa?B:ur,[xl,vs]=(0,Qe.useState)(!1),[bs,ys]=(0,Qe.useState)(!1),xs=(0,Qe.useRef)(null),wl=(0,Qe.useRef)(null),ws=(0,Qe.useRef)(null),Xd=(0,Qe.useRef)(!1),Kd=(0,Qe.useCallback)(H=>{Oa||Bn(H),S?.(H)},[Oa,S]),Ss=(0,Qe.useCallback)((H=!1)=>{let ut=wl.current;ut&&(H&&typeof ut.scrollTo=="function"?ut.scrollTo({top:ut.scrollHeight,behavior:"smooth"}):ut.scrollTop=ut.scrollHeight,ys(!1))},[]);(0,Qe.useEffect)(()=>{let H=xs.current;if(!H)return;H.style.height="auto";let ut=Math.min(Vx,Math.max(Ux,H.scrollHeight));H.style.height=`${ut}px`},[cr]),(0,Qe.useEffect)(()=>{let H=!!ue;H&&!Xd.current&&window.requestAnimationFrame(()=>Ss(!1)),Xd.current=H},[ue,Ss]);let Zd=(0,Qe.useMemo)(()=>we==="chat"?Ox(x??[]):[],[we,x]),Sb=(0,Qe.useMemo)(()=>{if(we==="chat"&&x){let H=x[x.length-1];return`${x.length}:${H?.id??""}:${H?.text.length??0}:${H?.tools?.length??0}`}return`${(de??"").length}:${te}:${k}`},[we,x,de,te,k]);(0,Qe.useEffect)(()=>{bs||window.requestAnimationFrame(()=>{let H=wl.current;H&&(H.scrollTop=H.scrollHeight)})},[Sb,bs]),(0,Qe.useEffect)(()=>{if(!xl)return;let H=ut=>{ws.current&&!ws.current.contains(ut.target)&&vs(!1)};return document.addEventListener("mousedown",H),()=>{document.removeEventListener("mousedown",H)}},[xl]);let kb=()=>{let H=wl.current;if(!H)return;let ut=H.scrollHeight-H.scrollTop-H.clientHeight;ys(ut>72)},Ab=o!==void 0?o:!!(s||c||u&&u.length>0||f||d||v),Cb=(0,Qe.useMemo)(()=>u?.find(H=>H.id===h||H.active),[u,h]),Tb=we==="build"?j||(t==="en"?"Build session":"\u6784\u5EFA\u4F1A\u8BDD"):t==="en"?"New conversation":"\u65B0\u5BF9\u8BDD",Fd=gl(s||Cb?.title||"",Tb),ks=te&&!ue&&!ve,As=Jv(ae,t),Sl=ae?.recentActions&&ae.recentActions.length>0?ae.recentActions[ae.recentActions.length-1]:void 0,Cs=Math.max(0,Number(ae?.activeSubagents)||0),Ts=lr(de??"",{unwrapUserWrapper:!1}),Jd=be?lr(be,{unwrapUserWrapper:!0}):"",dr=!Z&&cr.trim().length>0&&!!R,Wd=H=>{if(H?.preventDefault(),!dr||!R)return;let ut=cr.trim();Oa||Bn(""),ys(!1),R(ut)},Nb=H=>{let ut=H.trim();if(!ut)return;let ep=cr.trim();Kd(ep?`${ep} ${ut}`:ut),xs.current?.focus()},$d=()=>(0,w.jsxs)("div",{className:"dui-running-strip",role:"status","aria-live":"polite",children:[(0,w.jsx)("div",{className:"dui-running-divider","aria-hidden":"true"}),(0,w.jsxs)("div",{className:"dui-running-row",children:[(0,w.jsxs)("div",{className:"dui-running-left",children:[(0,w.jsx)(Rt,{size:13,className:"dui-activity-spinner"}),(0,w.jsx)("span",{className:"dui-running-label",title:As.primary,children:As.primary}),As.showSubagentPill&&Cs>0&&(0,w.jsx)("span",{className:"dui-pill dui-num","data-tone":"accent",children:t==="en"?`${Cs} subagents`:`${Cs} \u4E2A\u5B50\u4EE3\u7406`})]}),ye>0&&(0,w.jsx)("span",{className:"dui-activity-timer dui-num",children:Fv(ye)})]}),Sl&&(0,w.jsx)("div",{className:"dui-activity-recent",title:Sl,children:t==="en"?`Recent: ${Sl}`:`\u6700\u8FD1\u6B65\u9AA4\uFF1A${Sl}`})]});return(0,w.jsxs)("div",{className:["dui-root","dui-agent-view",n?"dui-agent-view-compact":"",a||""].filter(Boolean).join(" "),"data-mode":we,children:[Ab&&(0,w.jsxs)("header",{className:"dui-agent-header",children:[(0,w.jsxs)("div",{className:"dui-agent-header-left",children:[(0,w.jsx)("span",{className:"dui-agent-thread-title",title:Fd,children:Fd}),c&&(0,w.jsx)("span",{className:"dui-pill dui-scope-pill",title:c,children:c})]}),(0,w.jsxs)("div",{className:"dui-agent-header-right",children:[v,(u!==void 0||d)&&(0,w.jsxs)("div",{ref:ws,className:"dui-history-anchor",children:[(0,w.jsxs)("button",{type:"button",className:"dui-btn dui-btn-sm dui-btn-ghost dui-history-trigger","aria-haspopup":"dialog","aria-expanded":xl,onClick:()=>vs(H=>!H),children:[(0,w.jsx)(Dv,{size:13}),(0,w.jsx)("span",{children:t==="en"?"History":"\u5386\u53F2\u5BF9\u8BDD"}),u&&u.length>0&&(0,w.jsx)("span",{className:"dui-history-count dui-num",children:u.length}),(0,w.jsx)(Rv,{size:11})]}),xl&&(0,w.jsx)("div",{className:"dui-history-drawer",children:(0,w.jsx)(Gv,{sessions:u??[],activeSessionId:h,locale:t,scopeFilters:m,activeScopeFilter:p,onScopeFilterChange:g,onSelectSession:d,onNewSession:f,onDeleteSession:b,onRenameSession:y,onTogglePinSession:N,onClose:()=>vs(!1)})})]}),f&&(0,w.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-sm","aria-label":t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",title:t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",onClick:f,children:(0,w.jsx)(ds,{size:14})})]})]}),(0,w.jsxs)("div",{className:"dui-stream-stage",children:[(0,w.jsx)("div",{ref:wl,className:"dui-stream-scroll",onScroll:kb,children:(0,w.jsxs)("div",{className:"dui-stream",children:[xe&&(0,w.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:xe}),D&&(0,w.jsx)("p",{className:"dui-notice","data-kind":D.kind,role:D.kind==="error"?"alert":"status",children:D.text}),we==="build"?(0,w.jsxs)(w.Fragment,{children:[Jd&&(0,w.jsx)("div",{className:"dui-user-row",children:(0,w.jsx)("div",{className:"dui-user-bubble",children:Jd})}),(0,w.jsxs)("div",{className:"dui-ai-block",children:[Ts?(0,w.jsx)("div",{className:"dui-latest-text",role:"region","aria-label":t==="en"?"Latest reply":"\u6700\u65B0\u56DE\u590D",children:(0,w.jsx)(ir,{text:Ts,locale:t,streaming:te,renderMath:U,renderVisualBlock:re,onCitationClick:Q})}):K?(0,w.jsx)("p",{className:"dui-ai-prose",children:K}):null,ve,ue||(0,w.jsxs)(w.Fragment,{children:[ee||(se!=null?(0,w.jsx)(rr,{timeline:se,running:te,locale:t,collapsible:l,autoCollapseOnComplete:l,suppressEmptyWorkingPill:ks||!!Ts}):null),ks&&$d(),k&&J&&(0,w.jsx)("div",{className:"dui-tray",children:(0,w.jsxs)("div",{className:"dui-tray-inner dui-completion-inner",children:[(0,w.jsxs)("div",{className:"dui-completion-left",children:[(0,w.jsx)("span",{className:"dui-completion-icon","aria-hidden":"true",children:(0,w.jsx)(Wn,{size:15})}),(0,w.jsxs)("div",{className:"dui-completion-copy",children:[(0,w.jsx)("h2",{className:"dui-completion-title",children:z||j||(t==="en"?"Ready to launch":"\u6784\u5EFA\u5B8C\u6210")}),(0,w.jsx)("p",{className:"dui-completion-desc",children:L||(t==="en"?"Your app is built and ready to open.":"\u5E94\u7528\u5DF2\u5B8C\u6210\u6784\u5EFA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002")})]})]}),(0,w.jsxs)("div",{className:"dui-completion-actions",children:[(0,w.jsxs)("button",{type:"button",className:"dui-btn dui-btn-primary",disabled:_,onClick:J,children:[(0,w.jsx)(Ov,{size:11}),(0,w.jsx)("span",{children:_?t==="en"?"Opening\u2026":"\u6B63\u5728\u6253\u5F00\u2026":t==="en"?"Open app":"\u7ACB\u5373\u6253\u5F00"})]}),ie&&(0,w.jsx)("button",{type:"button",className:"dui-btn dui-btn-subtle",onClick:ie,children:t==="en"?"Details":"\u67E5\u770B\u8BE6\u60C5"})]})]})})]})]})]}):(0,w.jsx)(w.Fragment,{children:Zd.length===0&&!te?M||(0,w.jsxs)("div",{className:"dui-chat-empty",children:[(0,w.jsx)("span",{className:"dui-chat-empty-badge","aria-hidden":"true",children:(0,w.jsx)(Uv,{size:16})}),(0,w.jsx)("p",{className:"dui-chat-empty-title",children:T||(t==="en"?"Ask anything":"\u5F00\u59CB\u5BF9\u8BDD")}),E&&(0,w.jsx)("p",{className:"dui-chat-empty-desc",children:E}),I&&I.length>0&&R&&(0,w.jsx)("div",{className:"dui-quick-prompts",children:I.map(H=>(0,w.jsx)("button",{type:"button",className:"dui-quick-prompt-btn",onClick:()=>void R(H.prompt),children:H.label},H.id))})]}):(0,w.jsxs)("div",{className:"dui-chat-messages",children:[Zd.map(H=>H.kind==="user"?(0,w.jsx)("div",{className:"dui-user-row",children:(0,w.jsx)("div",{className:"dui-user-bubble",children:H.text})},H.id):H.kind==="system"?(0,w.jsx)("div",{className:"dui-system-note",role:"note",children:H.text},H.id):(0,w.jsx)(Hx,{turn:H,locale:t,stepDisplayMode:i,collapsedReplyMode:r,timelineAutoCollapse:l,renderMath:U,renderVisualBlock:re,onCitationClick:Q},H.id)),ee||(se!=null?(0,w.jsx)(rr,{timeline:se,running:te,locale:t,collapsible:!0,autoCollapseOnComplete:l,defaultCollapsed:l&&!te,suppressEmptyWorkingPill:!0}):null),ve,ue,ks&&$d()]})})]})}),bs&&(0,w.jsxs)("button",{type:"button",className:"dui-scroll-bottom-btn","aria-label":t==="en"?"Scroll to bottom":"\u56DE\u5230\u5E95\u90E8",onClick:()=>Ss(!0),children:[(0,w.jsx)(Ev,{size:12}),(0,w.jsx)("span",{children:t==="en"?"Latest":"\u56DE\u5230\u5E95\u90E8"})]})]}),et&&(0,w.jsx)("div",{className:"dui-composer-dock",children:(0,w.jsxs)("form",{className:"dui-composer-card","data-composer-card":"",onSubmit:Wd,children:[W&&W.length>0&&(0,w.jsx)("div",{className:"dui-context-bar",role:"list","aria-label":t==="en"?"Attached context":"\u4E0A\u4E0B\u6587\u5F15\u7528",children:W.map(H=>(0,w.jsxs)("span",{className:"dui-context-chip","data-kind":H.kind||"text",role:"listitem",title:H.preview||H.label,children:[H.imageUrl?(0,w.jsx)("img",{className:"dui-context-chip-thumb",src:H.imageUrl,alt:""}):H.kind==="image"||H.kind==="region"?(0,w.jsx)(Hv,{size:12,className:"dui-context-chip-icon"}):(0,w.jsx)(Lv,{size:12,className:"dui-context-chip-icon"}),(0,w.jsx)("span",{className:"dui-context-chip-label",children:H.label}),H.meta&&(0,w.jsx)("span",{className:"dui-context-chip-meta dui-num",children:H.meta}),X&&(0,w.jsx)("button",{type:"button",className:"dui-context-chip-remove","aria-label":`${t==="en"?"Remove":"\u79FB\u9664"} ${H.label}`,onClick:()=>X(H.id),children:(0,w.jsx)(ar,{size:10})})]},H.id))}),(0,w.jsx)("div",{className:"dui-composer-scroll",children:(0,w.jsx)("textarea",{ref:xs,rows:1,className:"dui-composer-textarea",value:cr,disabled:Z,placeholder:wt||(we==="build"?t==="en"?"Add follow-up instructions\u2026":"\u8865\u5145\u8981\u6C42\u6216\u8C03\u6574\u65B9\u5411\u2026":t==="en"?"Ask a question\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),onChange:H=>Kd(H.target.value),onKeyDown:H=>{H.nativeEvent.isComposing||H.key==="Enter"&&!H.shiftKey&&(H.preventDefault(),dr&&Wd())}})}),(0,w.jsxs)("div",{className:"dui-composer-row",children:[(0,w.jsx)("div",{className:"dui-composer-tools",children:Pt}),(0,w.jsxs)("div",{className:"dui-composer-trailing",children:[$n,Se&&(0,w.jsx)(Zv,{compact:!0,locale:t,disabled:Z,...Ie,onTranscript:Nb}),te&&dr&&G&&(0,w.jsx)("button",{type:"button",className:"dui-composer-stop-secondary",disabled:_e,"aria-label":t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:G,children:_e?(0,w.jsx)(Rt,{size:12}):(0,w.jsx)(hl,{size:11})}),te&&!dr&&G?(0,w.jsx)("button",{type:"button",className:"dui-composer-send dui-composer-send-stop",disabled:_e,"aria-label":t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:G,children:_e?(0,w.jsx)(Rt,{size:14}):(0,w.jsx)(hl,{size:12})}):(0,w.jsx)("button",{type:"submit",className:"dui-composer-send",disabled:!dr,"aria-busy":Z||void 0,"aria-label":t==="en"?"Send":"\u53D1\u9001",title:t==="en"?"Send (Enter)":"\u53D1\u9001 (Enter)",children:Z?(0,w.jsx)(Rt,{size:14}):(0,w.jsx)(Nv,{size:16})})]})]})]})})]})}var eb={panel:"APP \u4E2D\u5FC3",title:"APP \u4E2D\u5FC3",modeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",modeOrdinary:"\u666E\u901A\u7528\u6237",modeProfessional:"\u4E13\u4E1A\u7528\u6237",modeOrdinaryHint:"\u4E0D\u60F3\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeProfessionalHint:"\u6211\u9700\u8981\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeSwitchedOrdinary:"\u5DF2\u5207\u6362\u4E3A\u666E\u901A\u7528\u6237\u6A21\u5F0F\u3002",modeSwitchedProfessional:"\u5DF2\u5207\u6362\u4E3A\u4E13\u4E1A\u7528\u6237\u6A21\u5F0F\u3002",modeSaveError:"\u65E0\u6CD5\u4FDD\u5B58\u6A21\u5F0F\u3002\u672C\u6B21\u9009\u62E9\u53EA\u5728\u5F53\u524D\u7A97\u53E3\u6709\u6548\u3002",onboardingTitle:"\u6B22\u8FCE\u4F7F\u7528 APP \u4E2D\u5FC3",onboardingSubtitle:"\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\uFF0C\u4E4B\u540E\u968F\u65F6\u53EF\u5728\u8BBE\u7F6E\u4E2D\u5FC3\u8C03\u6574\u3002",onboardingUpdateBadge:"\u65B0\u7248\u5F15\u5BFC",onboardingStep1Label:"\u534F\u4F5C\u6A21\u5F0F",onboardingStep2Label:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",onboardingStepProgress:"\u7B2C {step} / {total} \u6B65",onboardingStep1Title:"\u9009\u62E9\u521B\u5EFA\u534F\u4F5C\u65B9\u5F0F",onboardingStep1Subtitle:"\u51B3\u5B9A\u65B0\u5EFA\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u5BF9\u9F50\u6280\u672F\u7EC6\u8282\u3002",onboardingStep2Title:"\u914D\u7F6E\u589E\u5F3A\u63D2\u4EF6\u7684\u4F5C\u7528\u8303\u56F4",onboardingStep2Subtitle:"APP \u4E2D\u5FC3\u5185\u7F6E\u4E86 Better PTC \u4E0E Better Ask \u4E24\u9879\u53EF\u914D\u7F6E\u8303\u56F4\u7684\u589E\u5F3A\u63D2\u4EF6\uFF0C\u5E76\u968F\u5305\u96C6\u6210\u5B98\u65B9 GenUI \u53EF\u89C6\u5316\u6E32\u67D3\u7EC4\u4EF6\u3002\u4FEE\u6539\u540E\u5373\u65F6\u751F\u6548\uFF0C\u65E0\u9700\u91CD\u542F\u3002",onboardingOrdinaryDescription:"\u4E0D\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF0C\u81EA\u52A8\u9009\u597D\u6846\u67B6\u4E0E\u4F9D\u8D56\uFF0C\u7528\u754C\u9762\u8349\u56FE\u786E\u8BA4\u540E\u76F4\u63A5\u6253\u5305\u3002",onboardingProfessionalDescription:"\u5148\u8BF4\u660E\u67B6\u6784\u3001\u6280\u672F\u6808\u9009\u62E9\u3001\u80FD\u529B\u6743\u9650\u4E0E\u53D6\u820D\uFF0C\u786E\u8BA4\u540E\u518D\u52A8\u624B\u6784\u5EFA\u3002",onboardingNext:"\u4E0B\u4E00\u6B65",onboardingPrev:"\u4E0A\u4E00\u6B65",onboardingFinish:"\u5B8C\u6210\u5E76\u5F00\u59CB",onboardingSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",onboardingCancelReturn:"\u8FD4\u56DE\u8BBE\u7F6E",onboardingSaveError:"\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",scopeAppCenterOnly:"\u4EC5 App Center \u4F1A\u8BDD",scopeAllSessions:"\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",pluginScopePtcTitle:"Better PTC\uFF08\u7B49\u5F85\u671F\u95F4\u6682\u505C\u8BA1\u65F6\uFF09",pluginScopePtcDesc:"\u5728\u7B49\u5F85\u4F60\u56DE\u7B54\u95EE\u9898\u6216\u5BA1\u67E5\u65B9\u6848\u671F\u95F4\u81EA\u52A8\u6682\u505C PTC 60 \u79D2\u5012\u8BA1\u65F6\uFF0C\u907F\u514D\u957F\u4EFB\u52A1\u88AB\u610F\u5916\u8D85\u65F6\u4E2D\u65AD\u3002",pluginScopePtcStandardLabel:"\u666E\u901A PTC",pluginScopePtcStandardStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcStandardStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 60s \u8017\u5C3D",pluginScopePtcStandardResult:"\u8D85\u65F6\u4E2D\u65AD",pluginScopePtcBetterLabel:"Better PTC",pluginScopePtcBetterStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcBetterStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6",pluginScopePtcBetterResult:"\u6062\u590D\u5E76\u5B8C\u6210",pluginScopeAskTitle:"Better Ask\uFF08\u53EF\u89C6\u5316\u8349\u56FE\u63D0\u95EE\uFF09",pluginScopeAskDesc:"\u652F\u6301\u4EA4\u4E92\u5F0F\u754C\u9762\u8349\u56FE\u9884\u89C8\u3001\u5E76\u6392\u65B9\u6848\u5BF9\u6BD4\u4E0E\u66F4\u6E05\u6670\u7684\u63D0\u95EE\u5361\u7247\uFF0C\u70B9\u51FB\u4E0B\u65B9\u6807\u7B7E\u53EF\u76F4\u63A5\u4F53\u9A8C\u3002",pluginScopeAskPreviewBadge:"\u53EF\u4EA4\u4E92\u793A\u4F8B",pluginScopeAskPreviewTimer:"\u8BA1\u65F6\u5DF2\u6682\u505C",pluginScopeAskPreviewQ:"\u4F60\u66F4\u504F\u597D\u54EA\u79CD\u5DE5\u4F5C\u533A\u5E03\u5C40\uFF1F",pluginScopeAskTabA:"\u65B9\u6848 A \xB7 \u7D27\u51D1\u5206\u680F",pluginScopeAskTabB:"\u65B9\u6848 B \xB7 \u5361\u7247\u7F51\u683C",pluginScopeAskPreviewNoteA:"\u5DE6\u4FA7\u5927\u7EB2\u6811 + \u53F3\u4FA7\u4E13\u6CE8\u7F16\u8F91\u533A",pluginScopeAskPreviewNoteB:"\u53CC\u680F\u6982\u89C8\u5361\u7247 + \u5FEB\u901F\u7B5B\u9009\u9876\u680F",pluginScopeGenuiTitle:"GenUI\uFF08@changfenhuang/dsh-genui\uFF09",pluginScopeGenuiDesc:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E\u5B98\u65B9 GenUI \u6E32\u67D3\u80FD\u529B\uFF0C\u5728\u6240\u6709 DSH \u5BF9\u8BDD\u4E0E\u5185\u7F6E\u5E94\u7528\u4E2D\u652F\u6301\u4EA4\u4E92\u5F0F\u56FE\u8868\u3001Mermaid \u6D41\u7A0B\u56FE\u3001ECharts \u4E0E 3D \u89C6\u56FE\uFF1B\u53EF\u5728 DSH \u539F\u751F\u8BBE\u7F6E\u4E2D\u7BA1\u7406\u3002",pluginScopeGenuiBadge:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E",pluginScopeGenuiTagCharts:"ECharts \u56FE\u8868",pluginScopeGenuiTagMermaid:"Mermaid \u6D41\u7A0B\u56FE",pluginScopeGenuiTag3d:"3D / \u4EA4\u4E92\u89C6\u56FE",pluginScopeSaved:"\u5DF2\u66F4\u65B0\u63D2\u4EF6\u80FD\u529B\u8303\u56F4\uFF0C\u7ACB\u5373\u751F\u6548\u3002",pluginScopeSaveError:"\u66F4\u65B0\u63D2\u4EF6\u8303\u56F4\u5931\u8D25\uFF1A{error}",continue:"\u7EE7\u7EED",searchPlaceholder:"\u641C\u7D22\u5E94\u7528\u2026",searchEmptyTitle:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5E94\u7528",searchEmptyClear:"\u6E05\u7A7A\u641C\u7D22",installApp:"\u5B89\u88C5",installExternalApp:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",newAppShort:"\u65B0\u5EFA",newApp:"\u65B0\u5EFA\u5E94\u7528",settingsTitle:"\u8BBE\u7F6E\u4E2D\u5FC3",back:"\u8FD4\u56DE",backToList:"APP \u4E2D\u5FC3",refresh:"\u5237\u65B0",loadingApps:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026",myAppsSectionHeading:"\u6211\u7684\u5E94\u7528",displayModeLabel:"\u5C55\u793A\u5F62\u6001",displayMode_sidebar:"\u4EC5\u4FA7\u8FB9\u680F",displayMode_app:"\u4EC5\u72EC\u7ACB APP",displayMode_both:"\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",displayModeShort_sidebar:"\u4FA7\u8FB9\u680F",displayModeShort_app:"\u72EC\u7ACB APP",displayModeShort_both:"\u4FA7\u8FB9\u680F \xB7 APP",displayModeDesc_sidebar:"\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u4E2D\u5373\u5F00\u5373\u7528\uFF0C\u4E0D\u989D\u5916\u5360\u7528\u5E94\u7528\u7A0B\u5E8F\u76EE\u5F55",displayModeDesc_app:"\u6253\u5305\u5B89\u88C5\u5230 ~/Applications\uFF0C\u652F\u6301 Dock\u3001\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",displayModeDesc_both:"\u540C\u65F6\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u5E76\u5B89\u88C5\u72EC\u7ACB macOS \u5E94\u7528\u5305",displayModeNoMainViewHint:"\u6B64\u5E94\u7528\u4E3A\u83DC\u5355\u680F/\u60AC\u6D6E\u7A97\u4E13\u7528\u5F62\u6001\uFF0C\u4EC5\u652F\u6301\u4F5C\u4E3A\u72EC\u7ACB APP \u8FD0\u884C\u3002",openInSidebar:"\u4FA7\u8FB9\u680F\u6253\u5F00",openStandaloneApp:"\u72EC\u7ACB APP \u6253\u5F00",openStandaloneShort:"\u72EC\u7ACB\u6253\u5F00",switchToBothAndOpen:"\u4EE5\u72EC\u7ACB APP \u6253\u5F00",switchingToApp:"\u6B63\u5728\u6253\u5305\u72EC\u7ACB APP\u2026",embeddedReload:"\u5237\u65B0\u9875\u9762",embeddedQuickEdit:"\u5FEB\u6377\u4FEE\u6539",embeddedQuickEditDrawerTitle:"\u5FEB\u6377\u4FEE\u6539\u8FDB\u5C55",embeddedQuickEditResizeHandle:"\u62D6\u62FD\u8C03\u6574\u5FEB\u6377\u4FEE\u6539\u62BD\u5C49\u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09",embeddedQuickEditPopout:"\u5728\u6784\u5EFA\u89C6\u56FE\u6253\u5F00",embeddedQuickEditDoneReloaded:"\u4FEE\u6539\u5DF2\u5B8C\u6210\uFF0C\u9875\u9762\u5DF2\u81EA\u52A8\u5237\u65B0\u3002",embeddedFloatingOpen:"\u547C\u51FA\u60AC\u6D6E\u7A97",embeddedFloatingOpened:"\u5DF2\u547C\u51FA\u60AC\u6D6E\u7A97\u3002",embeddedFloatingError:"\u65E0\u6CD5\u547C\u51FA\u60AC\u6D6E\u7A97\uFF1A{error}",embeddedSettings:"\u5E94\u7528\u8BBE\u7F6E",embeddedUnavailableTitle:"\u5E94\u7528\u89C6\u56FE\u6682\u4E0D\u53EF\u7528",embeddedUnavailableDesc:"\u672C\u5730\u5E95\u5EA7\u6865\u63A5\u5C1A\u672A\u5C31\u7EEA\u6216\u8BE5\u5E94\u7528\u7F3A\u5C11\u4E3B\u9875\u9762\u5165\u53E3\u3002",embeddedOpenTroubleshoot:"\u524D\u5F80\u81EA\u52A8\u6392\u969C",builtinSectionHeading:"\u5185\u7F6E\u63A8\u8350\u5E94\u7528",builtinSectionSubtitle:"\u5F00\u7BB1\u5373\u7528\uFF0C\u4E00\u952E\u56FA\u5B9A\u5230 DSH \u5DE6\u4FA7\u680F\u6216\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",builtinInstalledBadge:"\u5DF2\u5B89\u88C5",builtinUpdateBadge:"\u6709\u65B0\u7248\u672C",builtinInstallNow:"\u4E00\u952E\u5B89\u88C5",builtinInstalling:"\u5B89\u88C5\u4E2D\u2026",builtinUpdateNow:"\u66F4\u65B0\u81F3 v{version}",builtinUpdating:"\u66F4\u65B0\u4E2D\u2026",builtinInstallSuccess:"\u5DF2\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u300C{name}\u300D\u3002",builtinUpdateSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3\u6700\u65B0\u7248\u672C\u3002",builtinInstallError:"\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u5931\u8D25\uFF1A{error}",builtinPreviewKnowledgeBadge:"\u6587\u6863 \xB7 \u77E5\u8BC6\u5E93",builtinPreviewKnowledgeExport:"DOCX / PPTX",builtinPreviewPaperBadge:"PDF \xB7 arXiv",builtinPreviewPaperAsk:"AI \u7CBE\u8BFB",installModalTitle:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",installTabGithub:"GitHub",installTabNpm:"npm",installTabArchive:"\u538B\u7F29\u5305",installTabLocal:"\u672C\u5730\u8DEF\u5F84",installGithubPlaceholder:"owner/repo \u6216 https://github.com/owner/repo",installGithubRefLabel:"\u5206\u652F / \u6807\u7B7E\uFF08\u53EF\u9009\uFF09",installGithubRefPlaceholder:"\u5982 main \u6216 v1.0.0",installGithubSubpathLabel:"\u5B50\u76EE\u5F55\uFF08\u53EF\u9009\uFF09",installGithubSubpathPlaceholder:"\u5982 apps/my-tool",installNpmPlaceholder:"\u5305\u540D\u6216\u5305\u540D@\u7248\u672C\uFF0C\u5982 @org/dsh-tool@latest",installArchivePlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u672C\u5730 .zip / .tar.gz / .tgz \u6587\u4EF6\u8DEF\u5F84",installLocalPlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u5305\u542B app.json \u7684\u672C\u5730\u6587\u4EF6\u5939\u8DEF\u5F84",installBrowseFile:"\u9009\u62E9\u6587\u4EF6\u2026",installBrowseFolder:"\u9009\u62E9\u6587\u4EF6\u5939\u2026",installInspectAction:"\u89E3\u6790\u5E76\u9884\u89C8",installInspecting:"\u6B63\u5728\u89E3\u6790\u6765\u6E90\u2026",installInspectError:"\u89E3\u6790\u6765\u6E90\u5931\u8D25\uFF1A{error}",installLocationRequired:"\u8BF7\u5148\u8F93\u5165\u6216\u9009\u62E9\u5B89\u88C5\u6765\u6E90\u8DEF\u5F84\u3002",installCandidatesTitle:"\u68C0\u6D4B\u5230\u591A\u4E2A\u5E94\u7528\uFF0C\u8BF7\u9009\u62E9\u8981\u5B89\u88C5\u7684\u4E00\u9879",installCustomNameLabel:"\u81EA\u5B9A\u4E49\u5E94\u7528\u540D\u79F0\uFF08\u53EF\u9009\uFF09",installCustomNamePlaceholder:"\u7559\u7A7A\u5219\u4F7F\u7528\u9ED8\u8BA4\u540D\u79F0",installOverwriteLabel:"\u5DF2\u5B58\u5728\u540C ID \u5E94\u7528\uFF0C\u8986\u76D6\u66F4\u65B0\u5B89\u88C5",installConfirmAction:"\u786E\u8BA4\u5B89\u88C5",installConfirming:"\u6B63\u5728\u5B89\u88C5\u2026",installConfirmError:"\u5B89\u88C5\u5931\u8D25\uFF1A{error}",installSuccessTitle:"\u5DF2\u5B89\u88C5\u300C{name}\u300D",installSuccessDesc:"\u5E94\u7528\u5DF2\u5C31\u7EEA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002",installOpenNow:"\u7ACB\u5373\u6253\u5F00",installBackToSource:"\u66F4\u6362\u6765\u6E90",installSourceKind_github:"GitHub",installSourceKind_npm:"npm",installSourceKind_archive:"\u538B\u7F29\u5305",installSourceKind_local:"\u672C\u5730\u76EE\u5F55",installSourceKind_builtin:"\u5185\u7F6E\u5E94\u7528",installSourceKind_created:"\u672C\u5730\u521B\u5EFA",editAppAction:"\u7F16\u8F91",editModalTitle:"\u7F16\u8F91\u5E94\u7528\u4FE1\u606F",editNameLabel:"\u5E94\u7528\u540D\u79F0",editNamePlaceholder:"\u8F93\u5165\u5E94\u7528\u663E\u793A\u540D\u79F0",editDescLabel:"\u5E94\u7528\u7B80\u4ECB",editDescPlaceholder:"\u7B80\u77ED\u63CF\u8FF0\u8FD9\u4E2A\u5E94\u7528\u7684\u7528\u9014\u2026",editIconLabel:"\u5E94\u7528\u56FE\u6807",editIconTabTemplate:"\u5185\u7F6E\u56FE\u6807\u6A21\u677F",editIconTabUpload:"\u4E0A\u4F20\u672C\u5730\u56FE\u7247",editIconUploadAction:"\u9009\u62E9 SVG / PNG \u56FE\u7247",editIconUploadHint:"\u652F\u6301 SVG\u3001PNG\u3001WebP\uFF08\u6700\u5927 2 MB\uFF09\uFF0C\u5EFA\u8BAE\u65B9\u5F62\u56FE\u6807",editIconTooLarge:"\u56FE\u6807\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 2 MB\u3002",editIconInvalidType:"\u4EC5\u652F\u6301 SVG\u3001PNG\u3001JPEG \u6216 WebP \u683C\u5F0F\u56FE\u7247\u3002",editIconReset:"\u6062\u590D\u539F\u56FE\u6807",editSaveAction:"\u4FDD\u5B58\u66F4\u6539",editSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",editSaveSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u5E94\u7528\u4FE1\u606F\u3002",editSaveError:"\u4FDD\u5B58\u5E94\u7528\u4FE1\u606F\u5931\u8D25\uFF1A{error}",editNameRequired:"\u5E94\u7528\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A\u3002",checkUpdateAction:"\u68C0\u67E5\u66F4\u65B0",checkingUpdate:"\u68C0\u67E5\u4E2D\u2026",updateNowAction:"\u7ACB\u5373\u66F4\u65B0",updatingApp:"\u6B63\u5728\u66F4\u65B0\u2026",updateAvailableNotice:"\u53D1\u73B0\u65B0\u7248\u672C v{latest}\uFF08\u5F53\u524D v{current}\uFF09",updateUpToDateNotice:"\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08v{current}\uFF09\u3002",updateSuccessNotice:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3 v{version}\u3002",updateErrorNotice:"\u66F4\u65B0\u5931\u8D25\uFF1A{error}",emptyStudioHeading:"\u60F3\u7ED9\u4F60\u7684 Mac \u505A\u4E2A\u4EC0\u4E48\u5C0F\u5E94\u7528\uFF1F",emptyStudioSubtitle:"\u8BF4\u51FA\u4F60\u7684\u60F3\u6CD5\uFF0C\u5148\u770B\u754C\u9762\u8349\u56FE\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",emptyStudioPlaceholder:"\u4F8B\u5982\uFF1A\u6309 \u2325 Space \u5524\u51FA\u4E00\u4E2A\u684C\u9762\u5C0F\u6D6E\u7A97\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5E2E\u6211\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\u5E76\u8BFB\u51FA\u6765\u2026",emptyStudioSubmit:"\u5F00\u59CB\u8BBE\u8BA1",emptyStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",starterSectionHeading:"\u6216\u8005\u76F4\u63A5\u4ECE\u4E00\u4E2A\u5E38\u89C1\u5F62\u6001\u5F00\u59CB",starterUseAction:"\u7528\u6B64\u7075\u611F \u2192",starterVoiceName:"\u968F\u8EAB\u542C\u8BB0",starterVoiceForm:"\u60AC\u6D6E\u7A97 \xB7 \u2325Space",starterVoiceDesc:"\u6309\u4F4F\u5FEB\u6377\u952E\u968F\u65F6\u53E3\u8FF0\u63D0\u95EE\uFF0C\u81EA\u52A8\u8BFB\u51FA\u56DE\u7B54\u5E76\u6574\u7406\u8981\u70B9",starterVoicePrompt:"\u505A\u4E00\u4E2A\u6309 \u2325 Space \u5524\u51FA\u7684\u684C\u9762\u60AC\u6D6E\u7A97\u5E94\u7528\u300C\u968F\u8EAB\u542C\u8BB0\u300D\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5411 DSH \u63D0\u95EE\u6216\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\uFF0C\u5E76\u81EA\u52A8\u7528\u8BED\u97F3\u8BFB\u51FA\u56DE\u7B54\u4E0E\u6574\u7406\u8981\u70B9",starterVoicePreviewHint:"\u5E2E\u6211\u603B\u7ED3\u521A\u624D\u526A\u8D34\u677F\u2026",starterMorningName:"\u6668\u95F4\u64AD\u62A5",starterMorningForm:"\u83DC\u5355\u680F \xB7 \u6BCF\u65E5 09:00",starterMorningDesc:"\u6BCF\u5929 09:00 \u81EA\u52A8\u6C47\u603B\u65E5\u5386\u4E0E\u5F85\u529E\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5373\u53EF\u8FFD\u95EE",starterMorningPrompt:"\u505A\u4E00\u4E2A\u5E38\u9A7B\u83DC\u5355\u680F\u7684\u5E94\u7528\u300C\u6668\u95F4\u64AD\u62A5\u300D\uFF0C\u6BCF\u5929 09:00 \u5B9A\u65F6\u6C47\u603B\u4ECA\u65E5\u91CD\u70B9\u4E0E\u5F85\u529E\uFF0C\u652F\u6301\u4E00\u952E\u8BED\u97F3\u64AD\u62A5\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5F39\u7A97\u53EF\u76F4\u63A5\u7EE7\u7EED\u8FFD\u95EE",starterMorningPreviewTitle:"\u4ECA\u65E5 3 \u9879\u91CD\u70B9",starterMorningPreviewPlay:"\u25B6 \u64AD\u62A5",starterTidyName:"\u684C\u9762\u7406\u8D27\u5458",starterTidyForm:"\u72EC\u7ACB\u7A97\u53E3",starterTidyDesc:"\u4E00\u952E\u8BC6\u522B\u4E0B\u8F7D\u4E0E\u622A\u56FE\u76EE\u5F55\uFF0C\u81EA\u52A8\u91CD\u547D\u540D\u5F52\u6863\u5E76\u53D1\u7CFB\u7EDF\u901A\u77E5",starterTidyPrompt:"\u505A\u4E00\u4E2A\u72EC\u7ACB\u7A97\u53E3\u5E94\u7528\u300C\u684C\u9762\u7406\u8D27\u5458\u300D\uFF0C\u4E00\u952E\u626B\u63CF\u4E0B\u8F7D\u548C\u622A\u56FE\u6587\u4EF6\u5939\uFF0C\u81EA\u52A8\u5206\u7C7B\u91CD\u547D\u540D\u5E76\u5F52\u6863\u6574\u7406\uFF0C\u5B8C\u6210\u540E\u53D1\u9001 macOS \u7CFB\u7EDF\u901A\u77E5",starterTidyPreviewStatus:"\u5DF2\u5F52\u6863 14 \u9879",starterPomoName:"\u9759\u9ED8\u756A\u8304",starterPomoForm:"\u83DC\u5355\u680F\u8BA1\u65F6\u5668",starterPomoDesc:"\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u8BA1\u65F6\u5668\uFF0C\u652F\u6301\u5FEB\u6377\u952E\u5F00\u5173\u4E0E\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPrompt:"\u505A\u4E00\u4E2A\u4E0D\u9700\u8981\u8054\u7F51\u6216 AI \u7684\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u756A\u8304\u949F\u300C\u9759\u9ED8\u756A\u8304\u300D\uFF0C\u652F\u6301\u5168\u5C40\u5FEB\u6377\u952E\u5F00\u59CB/\u6682\u505C\u300125 \u5206\u949F\u4E13\u6CE8\u5012\u8BA1\u65F6\u4E0E\u6BCF\u65E5\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPreviewCaption:"\u4E13\u6CE8\u4E2D \xB7 \u65E0\u9700 AI",activeBuildRunning:"\u6B63\u5728\u6784\u5EFA\u4E2D",activeBuildPhaseThinking:"\u6B63\u5728\u6784\u601D\u65B9\u6848",activeBuildPhaseTool:"\u6B63\u5728\u7F16\u5199\u4E0E\u9A8C\u8BC1",activeBuildPhaseSubagent:"\u540E\u53F0\u5E76\u884C\u6784\u5EFA\u4E2D",activeBuildPhaseQuestion:"\u7B49\u5F85\u4F60\u7684\u786E\u8BA4",activeBuildPhaseApproval:"\u7B49\u5F85\u4F60\u7684\u5BA1\u6279",activeBuildReturn:"\u8FD4\u56DE\u6784\u5EFA\u89C6\u56FE \u2192",formFactor_window:"\u72EC\u7ACB\u7A97\u53E3",formFactor_floating:"\u60AC\u6D6E\u7A97",formFactor_tray:"\u83DC\u5355\u680F",openApp:"\u6253\u5F00",focusApp:"\u5207\u5230\u524D\u53F0",openingApp:"\u6B63\u5728\u6253\u5F00\u2026",quitApp:"\u9000\u51FA",quittingApp:"\u6B63\u5728\u9000\u51FA\u2026",quitSuccess:"\u5DF2\u9000\u51FA\u300C{name}\u300D\u3002",quitError:"\u9000\u51FA\u5E94\u7528\u5931\u8D25\uFF1A{error}",runningBadge:"\u8FD0\u884C\u4E2D",chatModify:"\u5BF9\u8BDD\u4FEE\u6539",continueChatModify:"\u7EE7\u7EED\u5BF9\u8BDD\u4FEE\u6539",packagedBadge:"\u5DF2\u5B89\u88C5",draftBadge:"\u8349\u7A3F",noDescription:"\u6682\u65E0\u5E94\u7528\u8BF4\u660E",launchSuccess:"\u5DF2\u6253\u5F00\u300C{name}\u300D\u3002",launchError:"\u6253\u5F00\u5E94\u7528\u5931\u8D25\uFF1A{error}",repackSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5230 {path}\u3002",repackError:"\u91CD\u65B0\u6253\u5305\u5931\u8D25\uFF1A{error}",deleteSuccess:"\u5DF2\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\u3002",deleteError:"\u5378\u8F7D\u5220\u9664\u5931\u8D25\uFF1A{error}",cap_agent:"\u667A\u80FD\u5BF9\u8BDD",cap_stt:"\u8BED\u97F3\u8F93\u5165",cap_tts:"\u8BED\u97F3\u6717\u8BFB",cap_cua:"\u684C\u9762\u64CD\u63A7",cap_schedule:"\u5B9A\u65F6\u8FD0\u884C",cap_mcp:"MCP",cap_skills:"Skills",cap_workspace:"\u5DE5\u4F5C\u533A",approvalBannerTitle:"\u684C\u9762\u64CD\u63A7\u786E\u8BA4",approvalPendingCount:"{count} \u9879\u5F85\u786E\u8BA4",approvalHighRisk:"\u9AD8\u98CE\u9669",approvalFromApp:"\u6765\u81EA {name}",approvalAllowOnce:"\u5141\u8BB8\u672C\u6B21",approvalAllowAlways:"\u59CB\u7EC8\u5141\u8BB8",approvalDeny:"\u62D2\u7EDD",approvalResolved:"\u5DF2\u63D0\u4EA4\u5BA1\u6279\u7ED3\u679C\u3002",approvalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",settingsSectionMode:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",settingsSectionAppModels:"\u5168\u5C40 APP \u6A21\u578B\u4E0E API",settingsSectionPlugins:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",settingsSectionHelper:"\u6743\u9650\u4E0E Helper \u72B6\u6001",settingsSectionHotkeys:"\u5168\u5C40\u5FEB\u6377\u952E",settingsSectionVoice:"\u8BED\u97F3\u4E0E\u6717\u8BFB",settingsSectionStorage:"\u6743\u9650\u4E0E\u672C\u5730\u76EE\u5F55",helperSectionDesc:"\u7531\u5355\u4E00\u5E38\u9A7B Helper App \u7EDF\u4E00\u6258\u7BA1\u7CFB\u7EDF\u9EA6\u514B\u98CE\u3001\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\uFF0C\u7528\u6237\u5E94\u7528\u91CD\u5EFA\u65F6\u65E0\u9700\u91CD\u590D\u6388\u6743\u3002",helperStatusTitle:"DSH App Center Helper",helperStatusRunning:"\u8FD0\u884C\u4E2D \xB7 PID {pid}",helperStatusInstalledStopped:"\u5DF2\u5B89\u88C5 \xB7 \u672A\u8FD0\u884C",helperStatusNotInstalled:"\u672A\u5B89\u88C5",helperMicLabel:"\u9EA6\u514B\u98CE\u6743\u9650",helperAccessibilityLabel:"\u8F85\u52A9\u529F\u80FD\u6743\u9650",helperPermAuthorized:"\u5DF2\u6388\u6743",helperPermDenied:"\u5DF2\u62D2\u7EDD",helperPermNotDetermined:"\u5F85\u9996\u6B21\u8BF7\u6C42",helperPermUnknown:"\u672A\u77E5",helperPermTrusted:"\u5DF2\u6388\u6743",helperPermUntrusted:"\u672A\u6388\u6743",helperInstallStartBtn:"\u5B89\u88C5 / \u542F\u52A8 Helper",helperRestartBtn:"\u91CD\u542F Helper",helperInstalling:"\u6B63\u5728\u542F\u52A8\u2026",helperInstallDone:"Helper \u72B6\u6001\u5DF2\u66F4\u65B0\u3002",helperInstallError:"\u542F\u52A8 Helper \u5931\u8D25\uFF1A{error}",helperRefreshBtn:"\u5237\u65B0\u72B6\u6001",helperStatsSummary:"\u5DF2\u6CE8\u518C {hotkeys} \u4E2A\u5FEB\u6377\u952E \xB7 {panels} \u4E2A\u60AC\u6D6E\u7A97",hotkeysSectionDesc:"\u6240\u6709\u5E94\u7528\u5171\u4EAB\u7EDF\u4E00\u5FEB\u6377\u952E\u6CE8\u518C\u8868\uFF0C\u51B2\u7A81\u81EA\u52A8\u63D0\u793A\uFF0C\u4FEE\u6539\u540E\u5373\u65F6\u540C\u6B65\u5230 Helper\u3002",hotkeysEmpty:"\u5F53\u524D\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAppEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAction_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysAction_focusApp:"\u805A\u7126\u5E94\u7528",hotkeysAction_custom:"\u81EA\u5B9A\u4E49\u52A8\u4F5C",hotkeysRecordPrompt:"\u6309\u4E0B\u7EC4\u5408\u952E\u2026",hotkeysRecordClickHint:"\u70B9\u51FB\u5F55\u5236\u5FEB\u6377\u952E\uFF08\u9700\u542B \u2318/\u2325/\u2303\uFF09",hotkeysRecordCancel:"Esc \u53D6\u6D88",hotkeysConflictBadge:"\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysAddForApp:"\u6DFB\u52A0\u5FEB\u6377\u952E",hotkeysRemove:"\u79FB\u9664\u5FEB\u6377\u952E",hotkeysSaved:"\u5DF2\u66F4\u65B0\u5FEB\u6377\u952E\u914D\u7F6E\u3002",hotkeysRemoved:"\u5DF2\u79FB\u9664\u5FEB\u6377\u952E\u3002",hotkeysError:"\u66F4\u65B0\u5FEB\u6377\u952E\u5931\u8D25\uFF1A{error}",hotkeysEnableAria:"\u542F\u7528\u6216\u7981\u7528\u5FEB\u6377\u952E",hotkeysDetailSection:"\u5168\u5C40\u5FEB\u6377\u952E",settingsAppModelsHint:"\u6240\u6709\u5185\u7F6E\u4E0E\u81EA\u5EFA\u5E94\u7528\u5171\u7528\u6B64\u6A21\u578B\u4E0E\u5E76\u53D1\u914D\u7F6E\uFF0C\u5E38\u89C4\u7FFB\u8BD1\u3001\u603B\u7ED3\u4E0E\u95EE\u7B54\u8D70\u65E0\u4F1A\u8BDD\u76F4\u8FDE\uFF0C\u4E0D\u6C61\u67D3\u4F1A\u8BDD\u5217\u8868",settingsLlmConcurrencyTitle:"\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyDesc:"\u6240\u6709 APP \u7684\u76F4\u8FDE LLM API \u8BF7\u6C42\u5171\u4EAB\u6B64\u5E76\u53D1\u4E0A\u9650\uFF081\u2013100\uFF0C\u9ED8\u8BA4 20\uFF09\uFF0C\u8D85\u51FA\u90E8\u5206\u81EA\u52A8\u6392\u961F",settingsLlmConcurrencyReset:"\u6062\u590D\u9ED8\u8BA4 (20)",settingsLlmConcurrencyQueueStatus:"\u5F53\u524D\u8FD0\u884C {active} \xB7 \u6392\u961F {queued}",settingsLlmConcurrencySaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570\u4E3A {value}\u3002",settingsLlmConcurrencySaveError:"\u66F4\u65B0\u5E76\u53D1\u4E0A\u9650\u5931\u8D25\uFF1A{error}",settingsLlmConcurrencyDecrease:"\u51CF\u5C11\u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyIncrease:"\u589E\u52A0\u6700\u5927\u5E76\u53D1\u6570",settingsPrimaryModelTitle:"\u4E3B\u6A21\u578B\uFF08\u6DF1\u5EA6\u95EE\u7B54\u4E0E\u62A5\u544A\u751F\u6210\uFF09",settingsPrimaryModelDesc:"\u7528\u4E8E\u6DF1\u5EA6\u95EE\u7B54\u3001\u8BBA\u6587\u5BFC\u8BFB\u3001Word/PPT \u62A5\u544A\u64B0\u5199\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 High",settingsAuxiliaryModelTitle:"\u8F85\u52A9\u6A21\u578B\uFF08\u7FFB\u8BD1\u3001\u6458\u8981\u4E0E\u5F52\u7C7B\uFF09",settingsAuxiliaryModelDesc:"\u7528\u4E8E\u9010\u9875\u7FFB\u8BD1\u3001\u7F51\u9875\u63D0\u70BC\u3001\u81EA\u52A8\u6807\u7B7E\u7B49\u8F7B\u91CF\u9AD8\u9891\u4EFB\u52A1\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 Low",settingsModelReset:"\u6062\u590D\u9ED8\u8BA4",settingsModelDefaultTag:"\u9ED8\u8BA4",settingsModelSaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u914D\u7F6E\u3002",settingsModelResetDone:"\u5DF2\u6062\u590D\u4E3A\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\u3002",settingsModelSaveError:"\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u5931\u8D25\uFF1A{error}",settingsReopenOnboardingTitle:"\u5F00\u59CB\u6307\u5F15\u4E0E\u529F\u80FD\u4ECB\u7ECD",settingsReopenOnboardingDesc:"\u91CD\u65B0\u6253\u5F00\u53EF\u89C6\u5316\u5F15\u5BFC\uFF0C\u67E5\u770B\u534F\u4F5C\u6A21\u5F0F\u4E0E\u589E\u5F3A\u63D2\u4EF6\u8BF4\u660E",settingsReopenOnboardingBtn:"\u91CD\u65B0\u6253\u5F00\u5F00\u59CB\u6307\u5F15",settingsSttTitle:"\u8BED\u97F3\u8F93\u5165\uFF08\u6309\u4F4F\u8BF4\u8BDD\uFF09",settingsTtsTitle:"\u8BED\u97F3\u6717\u8BFB\uFF08TTS\uFF09",settingsVoiceRemote:"\u5F53\u524D\u4F7F\u7528\u8FDC\u7AEF API \xB7 {provider}",settingsVoiceLocal:"\u5F53\u524D\u4F7F\u7528\u672C\u5730\u63D0\u4F9B\u5546 \xB7 {provider}",settingsVoiceUnavailable:"\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u670D\u52A1",settingsVoiceReady:"\u5DF2\u5C31\u7EEA",settingsVoiceNotReady:"\u672A\u5C31\u7EEA",settingsSyncVoice:"\u68C0\u6D4B\u5E76\u5207\u6362\u8FDC\u7AEF API",settingsSyncingVoice:"\u68C0\u6D4B\u4E2D\u2026",settingsSyncVoiceDone:"\u5DF2\u5237\u65B0\u8BED\u97F3\u4E0E\u6717\u8BFB\u670D\u52A1\u914D\u7F6E\u3002",settingsSyncVoiceError:"\u5237\u65B0\u8BED\u97F3\u914D\u7F6E\u5931\u8D25\uFF1A{error}",settingsCuaPolicyTitle:"\u684C\u9762\u64CD\u63A7 (CUA) \u9ED8\u8BA4\u7B56\u7565",settingsCuaPolicyDesc:"\u5F53\u72EC\u7ACB\u5E94\u7528\u8BF7\u6C42\u63A7\u5236\u5C4F\u5E55\u6216\u952E\u9F20\u65F6\u7684\u9ED8\u8BA4\u5904\u7406\u65B9\u5F0F",settingsCuaAsk:"\u6BCF\u6B21\u8BE2\u95EE",settingsCuaDeny:"\u59CB\u7EC8\u62D2\u7EDD",settingsCuaSaved:"\u5DF2\u66F4\u65B0\u684C\u9762\u64CD\u63A7\u9ED8\u8BA4\u7B56\u7565\u3002",settingsBridgeTitle:"\u7CFB\u7EDF\u5065\u5EB7\u4E0E\u81EA\u52A8\u6392\u969C",settingsBridgeReady:"\u8FD0\u884C\u6B63\u5E38",settingsBridgeOffline:"\u9700\u8981\u6392\u969C",settingsOpenTroubleshoot:"\u81EA\u52A8\u6392\u969C \u2192",settingsAppsDirTitle:"\u5E94\u7528\u6E90\u7801\u76EE\u5F55",settingsApplicationsDirTitle:"\u5E94\u7528\u5B89\u88C5\u76EE\u5F55",settingsOpenInFinder:"\u5728 Finder \u6253\u5F00",settingsOpenFinderError:"\u65E0\u6CD5\u5728 Finder \u6253\u5F00\uFF1A{error}",troubleshootTitle:"\u81EA\u52A8\u6392\u969C",troubleshootChecking:"\u6B63\u5728\u68C0\u6D4B\u7CFB\u7EDF\u4E0E\u5E95\u5EA7\u72B6\u6001\u2026",troubleshootRecheck:"\u91CD\u65B0\u68C0\u6D4B",troubleshootAutoFixAll:"\u4E00\u952E\u81EA\u52A8\u4FEE\u590D",troubleshootFixing:"\u6B63\u5728\u4FEE\u590D\u2026",troubleshootFixOne:"\u4FEE\u590D",troubleshootFixDone:"\u5DF2\u5B8C\u6210\u81EA\u52A8\u4FEE\u590D\u5E76\u91CD\u65B0\u68C0\u6D4B\u3002",troubleshootNothingToFix:"\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u9879\u5747\u5DF2\u6B63\u5E38\u3002",troubleshootError:"\u6392\u969C\u6267\u884C\u5931\u8D25\uFF1A{error}",troubleshootIncomingTitle:"\u6765\u81EA\u72EC\u7ACB\u5E94\u7528\u7684\u6392\u969C\u8BF7\u6C42",troubleshootOverallOk:"\u5E95\u5EA7\u4E0E\u5168\u90E8\u670D\u52A1\u8FD0\u884C\u6B63\u5E38",troubleshootOverallAttention:"\u68C0\u6D4B\u5230\u4EE5\u4E0B\u9879\u76EE\u9700\u8981\u5904\u7406",troubleshootShowDetails:"\u67E5\u770B\u6280\u672F\u8BE6\u60C5",troubleshootHideDetails:"\u6536\u8D77\u6280\u672F\u8BE6\u60C5",troubleshootStatusOk:"\u6B63\u5E38",troubleshootStatusWarn:"\u5F85\u4F18\u5316",troubleshootStatusError:"\u5F02\u5E38",troubleshootAllGoodHint:"\u73B0\u5728\u53EF\u4EE5\u76F4\u63A5\u56DE\u5230\u72EC\u7ACB\u5E94\u7528\u7EE7\u7EED\u4F7F\u7528\uFF0C\u5E95\u5EA7\u4F1A\u81EA\u52A8\u4FDD\u6301\u9759\u9ED8\u8FDE\u63A5\u3002",moreActions:"\u66F4\u591A",repackApp:"\u4EC5\u91CD\u65B0\u6253\u5305",repackingApp:"\u6253\u5305\u4E2D\u2026",repackAndRelaunch:"\u91CD\u88C5\u5E76\u91CD\u542F",repackingAndRelaunching:"\u6B63\u5728\u91CD\u88C5\u2026",repackRelaunchSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5E76\u91CD\u542F\u300C{name}\u300D\u3002",revealSourceInFinder:"\u5728 Finder \u663E\u793A\u6E90\u7801",revealBundleInFinder:"\u5728 Finder \u663E\u793A\u5E94\u7528",uninstallApp:"\u5378\u8F7D\u5220\u9664",uninstallConfirmTitle:"\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\uFF1F",uninstallConfirmBody:"\u5C06\u4ECE ~/Applications \u79FB\u9664\u5E94\u7528\u5305\uFF0C\u5E76\u53EF\u540C\u65F6\u5220\u9664\u672C\u5730\u6E90\u7801\u76EE\u5F55\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002",uninstallRemoveFiles:"\u540C\u65F6\u5220\u9664\u672C\u5730\u9879\u76EE\u76EE\u5F55\uFF08\u4E0D\u53EF\u6062\u590D\uFF09",cancel:"\u53D6\u6D88",confirmDelete:"\u5378\u8F7D\u5E76\u5220\u9664",deleting:"\u6B63\u5728\u79FB\u9664\u2026",dialogClose:"\u5173\u95ED",sessionsTitle:"\u5BF9\u8BDD\u8BB0\u5F55",sessionsTabBuild:"\u6784\u5EFA\u4E0E\u8FED\u4EE3",sessionsTabRuntime:"\u8FD0\u884C\u8BB0\u5F55",sessionsEmptyBuild:"\u6682\u65E0\u6784\u5EFA\u6216\u8FED\u4EE3\u8BB0\u5F55\u3002",sessionsEmptyRuntime:"\u8BE5\u5E94\u7528\u5C1A\u672A\u4EA7\u751F\u8FD0\u884C\u8BB0\u5F55\u3002",sessionUntitled:"\u672A\u547D\u540D\u4F1A\u8BDD",sessionRunning:"\u8FDB\u884C\u4E2D",returnToBuildView:"\u56DE\u5230\u6784\u5EFA\u89C6\u56FE",openRawSession:"\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD",studioTitle:"\u65B0\u5EFA\u5E94\u7528",studioHeaderSubtitle:"\u5148\u7528\u8349\u56FE\u786E\u8BA4\uFF0C\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",iterateTitle:"\u5BF9\u8BDD\u4FEE\u6539",iterateHeaderSubtitle:"\u5148\u8BF4\u660E\u4FEE\u6539\u76EE\u6807\uFF0C\u6D89\u53CA\u754C\u9762\u6539\u52A8\u65F6\u518D\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioHeading:"\u60F3\u5BF9\u300C{name}\u300D\u505A\u4EC0\u4E48\u4FEE\u6539\uFF1F",iterateStudioSubtitle:"\u5148\u544A\u8BC9\u6211\u4F60\u60F3\u6539\u4EC0\u4E48\uFF0C\u9700\u8981\u8C03\u6574\u754C\u9762\u65F6\u4F1A\u5148\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioPlaceholder:"\u4F8B\u5982\uFF1A\u8C03\u6574\u6D6E\u7A97\u5E03\u5C40\u3001\u65B0\u589E\u4E00\u4E2A\u5FEB\u6377\u952E\u3001\u4FEE\u590D\u67D0\u4E2A\u6309\u94AE\u4EA4\u4E92\u6216\u8865\u5145\u65B0\u529F\u80FD\u2026",iterateStudioSubmit:"\u5F00\u59CB\u4FEE\u6539",iterateStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",iterateStartError:"\u542F\u52A8\u4FEE\u6539\u5931\u8D25\uFF1A{error}",studioStartError:"\u542F\u52A8\u521B\u5EFA\u5931\u8D25\uFF1A{error}",studioDraftFallback:"\u65B0\u5EFA\u5E94\u7528",studioStatusWorking:"\u6784\u5EFA\u4E2D",studioStatusWaitingAsk:"\u5F85\u786E\u8BA4",studioStatusWaitingApproval:"\u7B49\u5F85\u5BA1\u6279",studioStatusCompleted:"\u5DF2\u5B8C\u6210",studioStatusIdle:"\u5DF2\u6682\u505C",studioStatusError:"\u9700\u5904\u7406",studioAppDetail:"\u5E94\u7528\u8BE6\u60C5",studioViewFullSession:"\u5B8C\u6574\u4F1A\u8BDD",studioAiName:"APP \u4E2D\u5FC3",studioNarrativeWorking:"\u6B63\u5728\u4E3A\u4F60\u89C4\u5212\u5E76\u6784\u5EFA\u8FD9\u4E2A macOS \u5E94\u7528\uFF0C\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u7B7E\u540D\u5E76\u88C5\u8FDB\u300C\u5E94\u7528\u7A0B\u5E8F\u300D\u3002",studioNarrativeAsk:"\u8BF7\u5148\u786E\u8BA4\u4E0B\u9762\u7684\u754C\u9762\u4E0E\u4EA4\u4E92\u65B9\u6848\uFF0C\u9009\u597D\u540E\u6211\u5C06\u7EE7\u7EED\u5B9E\u73B0\u5E76\u6253\u5305\u3002",studioNarrativeApproval:"\u6784\u5EFA\u8FC7\u7A0B\u89E6\u53D1\u4E86\u4E00\u9879\u9700\u8981\u4F60\u786E\u8BA4\u7684\u64CD\u4F5C\uFF0C\u8BF7\u5BA1\u6279\u540E\u7EE7\u7EED\u3002",studioNarrativeDone:"\u5DF2\u6784\u5EFA\u5E76\u7B7E\u540D\u5B8C\u6210\uFF0C\u968F\u65F6\u53EF\u4EE5\u6253\u5F00\u4F53\u9A8C\u6216\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u8C03\u6574\u3002",studioNarrativeIdle:"\u5F53\u524D\u6784\u5EFA\u5DF2\u6682\u505C\uFF0C\u4F60\u53EF\u4EE5\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\u6216\u5FAE\u8C03\u8981\u6C42\u3002",studioWorkingInline:"\u6B63\u5728\u8BBE\u8BA1\u4E0E\u6784\u5EFA\u2026",sessionApprovalBadge:"\u9700\u8981\u4F60\u7684\u5BA1\u6279",sessionApprovalFallbackReason:"\u6784\u5EFA\u52A9\u624B\u8BF7\u6C42\u6267\u884C\u8BE5\u64CD\u4F5C\uFF0C\u786E\u8BA4\u540E\u5C06\u7EE7\u7EED\u63A8\u8FDB\u3002",sessionApprovalAllowOnce:"\u5141\u8BB8\u672C\u6B21",sessionApprovalReject:"\u62D2\u7EDD",sessionApprovalResolving:"\u63D0\u4EA4\u4E2D\u2026",sessionApprovalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",sessionApprovalRemoteNotice:"\u5F53\u524D\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85\u5BA1\u6279\uFF0C\u8BF7\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u786E\u8BA4",sessionApprovalGoApprove:"\u524D\u5F80\u5BA1\u6279 \u2192",activityThinking:"\u6B63\u5728\u601D\u8003\u5E76\u89C4\u5212\u4E0B\u4E00\u6B65\u2026",activityWriteFile:"\u6B63\u5728\u7F16\u5199 {detail}",activityWriteFallback:"\u6B63\u5728\u7F16\u5199\u5E94\u7528\u4EE3\u7801\u2026",activityReadFile:"\u6B63\u5728\u67E5\u9605 {detail}",activityReadFallback:"\u6B63\u5728\u67E5\u9605\u9879\u76EE\u6587\u4EF6\u2026",activityRunBash:"\u6B63\u5728\u6267\u884C\u547D\u4EE4 {detail}",activityRunBashFallback:"\u6B63\u5728\u6267\u884C\u7EC8\u7AEF\u547D\u4EE4\u2026",activityWebSearch:"\u6B63\u5728\u68C0\u7D22\u8D44\u6599\u2026",activityWebSearchDetail:"\u6B63\u5728\u68C0\u7D22 {detail}",activityRunCode:"\u6B63\u5728\u6267\u884C\u6784\u5EFA\u811A\u672C\u2026",activityRunCodeDetail:"\u6B63\u5728\u6267\u884C {detail}",activitySubagent:"\u6B63\u5728\u534F\u8C03\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsRunning:"\u6B63\u5728\u5E76\u884C\u8FD0\u884C {count} \u4E2A\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsPill:"{count} \u4E2A\u5B50\u4EFB\u52A1\u5E76\u884C",activityToolGeneric:"\u6B63\u5728\u4F7F\u7528 {tool}\u2026",activityToolGenericDetail:"\u6B63\u5728\u4F7F\u7528 {tool} \xB7 {detail}",activityRecentLabel:"\u6700\u8FD1\uFF1A{action}",studioSteerPlaceholder:"\u7EE7\u7EED\u8865\u5145\u8981\u6C42\u6216\u5FAE\u8C03\u754C\u9762\u2026",studioSteerSend:"\u53D1\u9001",studioSteerSending:"\u53D1\u9001\u4E2D\u2026",studioSteerSent:"\u5DF2\u53D1\u9001\u7ED9\u6784\u5EFA\u52A9\u624B\u3002",studioSteerError:"\u53D1\u9001\u5931\u8D25\uFF1A{error}",studioStopRun:"\u505C\u6B62",studioStopping:"\u505C\u6B62\u4E2D\u2026",studioCompletionTitle:"\u5E94\u7528\u5DF2\u5C31\u7EEA",studioCompletionDesc:"\u5DF2\u5B89\u88C5\u5230\u300C\u5E94\u7528\u7A0B\u5E8F\u300D \xB7 \u5DF2\u7B7E\u540D",studioLaunchNow:"\u7ACB\u5373\u6253\u5F00",studioViewDetail:"\u5E94\u7528\u8BE6\u60C5",studioOpenFullChat:"\u5B8C\u6574\u4F1A\u8BDD",studioLatestReplyLabel:"\u6700\u65B0\u8FDB\u5C55",skipSelfVerifyLabel:"\u8BA9 Agent \u81EA\u52A8\u6821\u9A8C APP \u529F\u80FD",skipSelfVerifyHint:"\u9ED8\u8BA4\u5173\u95ED\u4EE5\u52A0\u5FEB\u4EA4\u4ED8\u901F\u5EA6\uFF1B\u5F00\u542F\u540E\u6784\u5EFA\u5B8C\u6210\u5C06\u7531 Agent \u81EA\u52A8\u622A\u56FE\u5E76\u6821\u9A8C\u6838\u5FC3\u529F\u80FD",modelDefault:"\u9ED8\u8BA4\u6A21\u578B",modelLoading:"\u52A0\u8F7D\u6A21\u578B\u2026",modelLabel:"\u6A21\u578B",modelEffortLabel:"\u63A8\u7406\u5F3A\u5EA6",modelEffortDefault:"\u9ED8\u8BA4",modelMenuAria:"\u9009\u62E9\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6",modelSearchPlaceholder:"\u641C\u7D22\u6A21\u578B\u6216\u63D0\u4F9B\u5546\u2026",modelEmpty:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",retryAction:"\u91CD\u8BD5",voiceHoldLabel:"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",voiceHoldOnlyLabel:"\u6309\u4F4F\u8BF4\u8BDD",voiceToggleOnlyLabel:"\u70B9\u51FB\u8BF4\u8BDD",voiceHybridHint:"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3",voiceStartingLabel:"\u51C6\u5907\u4E2D\u2026",voiceReleaseLabel:"\u677E\u5F00\u5B8C\u6210",voiceTapStopLabel:"\u70B9\u51FB\u5B8C\u6210",voiceCancelLabel:"\u53D6\u6D88\u5F55\u97F3",voiceTranscribing:"\u8BC6\u522B\u4E2D\u2026",voiceUnavailable:"\u8BED\u97F3\u4E0D\u53EF\u7528",voicePermissionDenied:"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",voiceTooShort:"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED",voiceEmptyResult:"\u672A\u8BC6\u522B\u5230\u8BED\u97F3",voiceError:"\u8BC6\u522B\u5931\u8D25\uFF1A{error}",voiceErrorShort:"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",timelineTitle:"\u6784\u5EFA\u8FDB\u5EA6",timelinePreparingTitle:"\u6B63\u5728\u6784\u601D\u65B9\u6848\u5E76\u7ED8\u5236\u754C\u9762\u8349\u56FE\u2026",timelinePreparingDesc:"\u7A0D\u540E\u5C06\u5C55\u793A\u53EF\u4EA4\u4E92\u8349\u56FE\u4F9B\u4F60\u786E\u8BA4\u3002\u968F\u65F6\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u67E5\u770B\u5B8C\u6574\u4F1A\u8BDD\u300D\u67E5\u770B\u8BE6\u7EC6\u8FC7\u7A0B\u3002",timelineIdleEmptyTitle:"\u7B49\u5F85\u4E0B\u4E00\u6B65\u6307\u793A",timelineIdleEmptyDesc:"\u53EF\u5728\u4E0B\u65B9\u8F93\u5165\u6216\u6309\u4F4F\u8BF4\u8BDD\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\uFF0C\u6216\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u3002",timelineProgressSteps:"\u5DF2\u5B8C\u6210 {done} / {total} \u9879",timelineParallelTag:"\u5E76\u884C",timelineParallelBranch:"\u5206\u652F {index}",timelineStatusPending:"\u5F85\u5F00\u59CB",timelineStatusActive:"\u8FDB\u884C\u4E2D",timelineStatusPaused:"\u5DF2\u6682\u505C",timelineStatusBlocked:"\u53D7\u963B",timelineStatusDone:"\u5DF2\u5B8C\u6210",timelineStatusRetired:"\u5DF2\u8DF3\u8FC7",timelineExpand:"\u5C55\u5F00",timelineCollapse:"\u6536\u8D77",timelineRemainingMin:"\u9884\u8BA1\u5269\u4F59 {min} \u5206\u949F",askBadge:"\u754C\u9762\u8349\u56FE\u786E\u8BA4",askVisualBadge:"\u53EF\u4EA4\u4E92\u9884\u89C8",askMultiSelectHint:"\u53EF\u591A\u9009",askSingleSelectHint:"\u5355\u9009\u4E00\u9879",askZoomIn:"\u5168\u5C4F\u9884\u89C8",askOpenFullscreen:"\u5168\u5C4F\u9884\u89C8\u4E0E\u9009\u62E9",askOptionsHeading:"\u9009\u62E9\u65B9\u6848",askSingleView:"\u5355\u56FE\u5168\u5C4F",askZoomTitle:"\u539F\u578B\u5168\u5C4F\u9884\u89C8",askCompareAll:"\u5E76\u6392\u5BF9\u6BD4",askCompareTitle:"\u65B9\u6848\u5E76\u6392\u5BF9\u6BD4",askCompareFit:"\u9002\u914D\u89C6\u56FE",askCompareActual:"\u539F\u59CB\u6BD4\u4F8B 1:1",askSelectThisOption:"\u9009\u62E9\u6B64\u65B9\u6848",askSelectedOption:"\u5DF2\u9009\u62E9",askLoadingVisual:"\u6B63\u5728\u52A0\u8F7D\u8349\u56FE\u9884\u89C8\u2026",askVisualLoadError:"\u8349\u56FE\u52A0\u8F7D\u5931\u8D25\uFF1A{error}",askCustomPlaceholder:"\u8865\u5145\u4FEE\u6539\u610F\u89C1\u6216\u504F\u597D\uFF08\u53EF\u9009\uFF09\u2026",askSubmit:"\u786E\u8BA4\u5E76\u7EE7\u7EED",askSubmitting:"\u63D0\u4EA4\u4E2D\u2026",askSubmitError:"\u63D0\u4EA4\u786E\u8BA4\u5931\u8D25\uFF1A{error}",askStepProgress:"\u7B2C {current} / {total} \u9898",askPrev:"\u4E0A\u4E00\u9879",askNext:"\u4E0B\u4E00\u9879",askSelectRequired:"\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u65B9\u6848\u6216\u586B\u5199\u8865\u5145\u610F\u89C1\u3002",askNeedConfirm:"\u9700\u8981\u4F60\u786E\u8BA4",askLetAiDecide:"\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\uFF0C\u4E0D\u518D\u8BE2\u95EE",askLetAiDecidePayload:"\u8BF7\u7531\u4F60\u81EA\u4E3B\u51B3\u5B9A\u5269\u4F59\u7EC6\u8282\uFF0C\u4E0D\u8981\u518D\u7EE7\u7EED\u8BE2\u95EE\uFF0C\u76F4\u63A5\u6309\u6700\u4F73\u65B9\u6848\u5B9E\u73B0\u5E76\u6253\u5305\u4EA4\u4ED8\u3002"};function gn(e,t,n){let a=e(t,n);return n?a.replace(/\{(\w+)\}/g,(i,r)=>n[r]!==void 0?String(n[r]):`{${r}}`):a}var oe=pe(Dt(),1);var st=pe(Ve(),1);function fs({size:e=16,className:t}){return(0,st.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,st.jsx)("path",{d:"M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})})}function tb({size:e=14,className:t}){return(0,st.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,st.jsx)("rect",{x:4,y:4,width:8,height:8,rx:1.5,fill:"currentColor"})})}function nb({size:e=15,className:t}){return(0,st.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,st.jsx)("rect",{x:5.75,y:2.25,width:4.5,height:7.5,rx:2.25,stroke:"currentColor",strokeWidth:1.4}),(0,st.jsx)("path",{d:"M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2M5.75 14h4.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round"})]})}function ab({size:e=13,className:t}){return(0,st.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,st.jsx)("path",{d:"M6.5 3.5H4a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 4 13.5h7a1.5 1.5 0 0 0 1.5-1.5V9.5M9.5 2.5h4v4M13.25 2.75L7.5 8.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function On({size:e=12,className:t}){return(0,st.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,st.jsx)("path",{d:"M3.5 8.5l3 3 6-6.5",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})})}function Hd({size:e=12,className:t}){return(0,st.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,st.jsx)("path",{d:"M6 3.75L10.25 8 6 12.25",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})})}function ml({size:e=13,className:t}){return(0,st.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,st.jsx)("path",{d:"M9.5 2.75h3.75V6.5M13 3L9 7M6.5 13.25H2.75V9.5M3 13l4-4",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function or({size:e=14,className:t}){let n=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,st.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dsh-app-center-spinner ${t}`:"dsh-app-center-spinner","aria-hidden":"true",focusable:"false",children:n.map((a,i)=>(0,st.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${a} 8 8)`},a))})}var ib="/app-center";function _n(e,t){if(typeof e.get=="function")try{return e.get(t)}catch{return}return e[t]}var Px=new WeakMap,rb=new WeakMap;function hs(e,t){if(!e)return()=>{};let n=rb.get(e);return n||(n=new Set,rb.set(e,n)),n.add(t),()=>{n?.delete(t)}}function vl(e,t){let n=String(t),a=Px.get(e)?.get(n);if(a!==void 0)return a;let i=_n(e,`remote.${n}`);if(i!==void 0)return i;let r=_n(e,"remote");if(r)try{return r[t]}catch{return}}function Ix(e){return _n(e,"connection")}function Ud(e){if(typeof e=="string"&&e.trim().length>0)return e;if(e&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message.trim().length>0)return t.message;if(typeof t.error=="string"&&t.error.trim().length>0)return t.error}return"RPC request failed"}async function bl(e,t,n,a){let i=Ix(e);if(!i?.rpc?.call)throw new Error("DSH connection RPC is unavailable");let r=await i.rpc.call(ib,t,n??{},a);if(!r||typeof r!="object")throw new Error(`Invalid RPC response for ${t}`);let l=r;if(l.ok===!1)throw new Error(Ud(l.error));let o="value"in l?l.value:"data"in l?l.data:l;if(o&&typeof o=="object"){let s=o;if(s.ok===!1)throw new Error(Ud(s.error));if(s.ok===!0&&"data"in s)return s.data;if(s.ok===!0&&"value"in s)return s.value}return o}function lb(e){return typeof vl(e,"speech")?.transcribe=="function"}async function Vd(e,t,n){let a=vl(e,"speech");if(typeof a?.transcribe!="function")throw new Error("SPEECH_UNAVAILABLE");let i=await a.transcribe({audioBase64:t},n??new AbortController().signal);if(!i||typeof i!="object")return"";let r=i;if(r.ok===!1)throw new Error(Ud(r.error));if(r.ok===!0&&r.value&&typeof r.value=="object"){let l=r.value;return typeof l.text=="string"?l.text.trim():""}return typeof r.text=="string"?r.text.trim():""}var F=pe(Ve(),1),gs={default:null,routableProviders:[],groups:[],failures:[]},jx=()=>()=>{};function qx(e){if(e&&typeof e=="object"&&"ok"in e){let t=e;if(t.ok===!0&&"value"in t)return t.value}return e}function Gx(e){let t=qx(e);if(!t||typeof t!="object")return gs;let n=t,a=n.default&&typeof n.default=="object"?n.default:null,i=a&&typeof a.provider=="string"&&typeof a.model=="string"?{provider:a.provider,model:a.model,...typeof a.reasoningEffort=="string"?{reasoningEffort:a.reasoningEffort}:{}}:null,r=Array.isArray(n.groups)?n.groups.filter(o=>!!(o&&typeof o=="object")).map(o=>({id:String(o.id??""),name:String(o.name??o.id??""),models:Array.isArray(o.models)?o.models.filter(s=>!!(s&&typeof s=="object")).map(s=>{let c=s.reasoning&&typeof s.reasoning=="object"?s.reasoning:null,u=c&&Array.isArray(c.efforts)?c.efforts.filter(h=>!!(h&&typeof h=="object")).map(h=>({id:String(h.id??""),name:String(h.name??h.id??""),...typeof h.description=="string"?{description:h.description}:{}})).filter(h=>h.id.length>0):[];return{id:String(s.id??""),name:String(s.name??s.id??""),...typeof s.description=="string"?{description:s.description}:{},...u.length>0?{reasoning:{efforts:u,...typeof c?.defaultEffort=="string"?{defaultEffort:c.defaultEffort}:{}}}:{}}}).filter(s=>s.id.length>0):[]})).filter(o=>o.id.length>0&&o.models.length>0):[],l=Array.isArray(n.failures)?n.failures.filter(o=>!!(o&&typeof o=="object")).map(o=>({id:String(o.id??""),name:String(o.name??o.id??""),message:String(o.message??"")})).filter(o=>o.id.length>0):[];return{default:i,routableProviders:Array.isArray(n.routableProviders)?n.routableProviders.filter(o=>typeof o=="string"):r.map(o=>o.id),groups:r,failures:l}}async function sb(e,t){if(t)return t();if(!e)return gs;let n=gs,a=null,i=vl(e,"session");if(typeof i?.modelCatalog=="function")try{let r=await i.modelCatalog();if(r&&typeof r=="object"&&r.ok===!1){let l=r.error;a=new Error(l?.message||l?.code||"modelCatalog failed")}else n=Gx(r)}catch(r){a=r}if(n.groups.length===0)try{let r=await bl(e,"getModelCatalog",void 0);(r.groups.length>0||r.failures.length>0||!a)&&(n=r)}catch(r){a||(a=r)}if(n.groups.length===0&&n.failures.length===0&&a)throw a;return n}async function ub(e,t){if(t.selectModelOverride){await t.selectModelOverride(e);return}if(!t.sessionId||!t.ctx)return;let n=vl(t.ctx,"session"),a=!1;if(typeof n?.selectModel=="function")try{let i=await n.selectModel({sessionId:t.sessionId,provider:e.provider,model:e.model,...e.reasoningEffort?{reasoningEffort:e.reasoningEffort}:{}});(!i||i.ok!==!1)&&(a=!0)}catch{}a||await bl(t.ctx,"selectSessionModel",{sessionId:t.sessionId,provider:e.provider,model:e.model,...e.reasoningEffort?{reasoningEffort:e.reasoningEffort}:{}})}function cb(e,t){if(!e)return[];let n=_n(e,"slots");if(!n)return[];try{if(typeof n.entriesOfSlot=="function"){let a=n.entriesOfSlot(t);if(Array.isArray(a)&&a.length>0)return a}if(typeof n.entries=="function"){let a=n.entries(t);if(Array.isArray(a)&&a.length>0)return a}}catch{}return[]}function Yx(e){let t=e,n=new Set,a=()=>{for(let i of n)i()};return{getSnapshot:()=>t,subscribe:i=>(n.add(i),()=>{n.delete(i)}),set:i=>{t=i,a()},patch:i=>{t={...t,...i},a()}}}function ob(e,t){return e===t?!0:!e||!t?!1:e.provider===t.provider&&e.model===t.model&&(e.reasoningEffort??void 0)===(t.reasoningEffort??void 0)}function Qx({ctx:e,entry:t,sessionId:n,value:a,disabled:i,autoSelectDefault:r=!0,onChange:l}){let o=(0,oe.useRef)(l);o.current=l;let s=(0,oe.useRef)(a);s.current=a;let u=_n(e,"sessions")?.list,h=(0,oe.useSyncExternalStore)((0,oe.useCallback)(v=>u?u.subscribe(v):jx(),[u]),(0,oe.useCallback)(()=>u?u.getSnapshot():void 0,[u])),d=(0,oe.useMemo)(()=>{if(!n||typeof t.inject!="function")return null;h?.byId?.[n];try{let v=t.inject(n);if(v&&typeof v.available=="boolean"&&v.directory&&typeof v.directory.getSnapshot=="function"&&typeof v.directory.subscribe=="function"&&typeof v.load=="function"&&typeof v.select=="function")return v}catch{}return null},[t,n,h]),f=(0,oe.useMemo)(()=>Yx({current:a,routable:null,groups:[],failures:[],status:"idle",pending:null,error:null}),[e]);(0,oe.useEffect)(()=>{if(d)return;let v=f.getSnapshot();if(a&&!ob(v.current,a)){let x=v.groups.length>0?v.groups.some(T=>T.id===a.provider&&T.models.some(E=>E.id===a.model)):v.routable;f.patch({current:a,routable:x})}},[d,a,f]);let b=(0,oe.useCallback)(()=>{f.getSnapshot().status!=="loading"&&(f.patch({status:"loading",error:null}),sb(e).then(x=>{let T=s.current??f.getSnapshot().current??x.default,E=T?x.groups.some(M=>M.id===T.provider&&M.models.some(I=>I.id===T.model)):null;f.set({current:T,routable:E,groups:x.groups,failures:x.failures,status:"ready",pending:null,error:null}),r&&!s.current&&x.default&&o.current(x.default)}).catch(x=>{f.patch({status:"error",error:x instanceof Error?x.message:String(x)})}))},[e,f]);(0,oe.useEffect)(()=>{if(d){d.load();return}return b(),hs(e,()=>{f.getSnapshot().groups.length===0&&b()})},[e,d,b,f]),(0,oe.useEffect)(()=>{if(!d)return;let v=()=>{let x=d.directory.getSnapshot()?.current;x&&!ob(x,s.current)&&o.current(x)};return v(),d.directory.subscribe(v)},[d]);let y=(0,oe.useCallback)(async v=>{let T=f.getSnapshot().groups.find(M=>M.id===v.provider)?.models.find(M=>M.id===v.model),E={provider:v.provider,model:v.model,...v.reasoningEffort!==void 0?{reasoningEffort:v.reasoningEffort}:T?.reasoning?.defaultEffort!==void 0?{reasoningEffort:T.reasoning.defaultEffort}:{}};f.patch({status:"selecting",pending:E,error:null});try{return n&&await ub(E,{ctx:e,sessionId:n}),await o.current(E),f.patch({current:E,routable:!0,status:"ready",pending:null,error:null}),{ok:!0,value:void 0}}catch(M){let I=M instanceof Error?M.message:String(M);return f.patch({status:"error",pending:null,error:I}),{ok:!1,error:{code:"app-center/select-failed",message:I}}}},[e,n,f]),N=(0,oe.useMemo)(()=>{let v=_n(e,"locale");if(typeof v?.bind=="function")try{return v.bind(t.locale||"model")}catch{}return x=>x},[e,t.locale]),m=(0,oe.useCallback)((v,x,T)=>{let M=cb(e,v)[0];if(M&&typeof M.component=="function"){let U=M.component,re=_n(e,"locale"),Q=M.locale&&typeof re?.bind=="function"?re.bind(M.locale):N;return oe.default.createElement(U,{...x,t:Q})}return T&&"fallback"in T?T.fallback:x.model?.name??null},[e,N]),p=t.component,g=d??{available:!0,directory:f,load:b,select:y};return oe.default.createElement(p,{locked:i,available:g.available,directory:g.directory,load:g.load,select:g.select,t:N,renderSlot:m})}var Pd=class extends oe.default.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?this.props.fallback:this.props.children}};function Xx({ctx:e,t,sessionId:n,value:a,disabled:i=!1,compact:r=!1,autoSelectDefault:l=!0,menuPlacement:o="up",onChange:s,loadCatalogOverride:c,selectModelOverride:u}){let[h,d]=(0,oe.useState)(gs),[f,b]=(0,oe.useState)(!1),[y,N]=(0,oe.useState)(!1),[m,p]=(0,oe.useState)(!1),[g,v]=(0,oe.useState)("root"),[x,T]=(0,oe.useState)(""),[E,M]=(0,oe.useState)(null),I=(0,oe.useRef)(null),U=(0,oe.useRef)(null),re=(0,oe.useCallback)(async()=>{b(!0),M(null);try{let k=await sb(e,c);d(k),l&&!a&&k.default&&s(k.default)}catch(k){M(k instanceof Error?k.message:String(k))}finally{b(!1)}},[e,c,a,s]);(0,oe.useEffect)(()=>{re()},[e,c]),(0,oe.useEffect)(()=>{if(!m)return;let k=J=>{I.current&&!I.current.contains(J.target)&&(p(!1),v("root"))},_=J=>{J.key==="Escape"&&(J.preventDefault(),g!=="root"?v("root"):p(!1))};return document.addEventListener("mousedown",k),document.addEventListener("keydown",_),()=>{document.removeEventListener("mousedown",k),document.removeEventListener("keydown",_)}},[m,g]),(0,oe.useEffect)(()=>{m&&g==="model"&&U.current?.focus()},[m,g]);let Q=a??h.default,j=(0,oe.useMemo)(()=>h.groups.flatMap(k=>k.models.map(_=>({group:k,model:_}))),[h.groups]),be=(0,oe.useMemo)(()=>{if(Q)return j.find(k=>k.group.id===Q.provider&&k.model.id===Q.model)},[j,Q]),de=be?.model.reasoning,K=Q?.reasoningEffort??de?.defaultEffort,ae=(0,oe.useMemo)(()=>{if(!(!de||!K))return de.efforts.find(k=>k.id===K)?.name??K},[de,K]),se=(0,oe.useMemo)(()=>{let k=x.trim().toLowerCase();return k?h.groups.map(_=>({..._,models:_.models.filter(J=>J.name.toLowerCase().includes(k)||J.id.toLowerCase().includes(k)||_.name.toLowerCase().includes(k))})).filter(_=>_.models.length>0):h.groups},[h.groups,x]),ee=async k=>{M(null),N(!0);try{await ub(k,{ctx:e,sessionId:n,selectModelOverride:u}),await s(k),p(!1),v("root")}catch(_){M(_ instanceof Error?_.message:String(_))}finally{N(!1)}},ve=be?.model.name??Q?.model??t(f?"modelLoading":"modelDefault"),ue=j.length>4;return(0,F.jsxs)("div",{ref:I,className:r?"dsh-app-center-model-wrap dsh-app-center-model-wrap-compact":"dsh-app-center-model-wrap",children:[(0,F.jsxs)("button",{type:"button",className:"dsh-app-center-model-trigger",disabled:i||y,"aria-haspopup":"menu","aria-expanded":m,title:ae?`${ve} \xB7 ${ae}`:ve,onClick:()=>{m?(p(!1),v("root")):(T(""),v(de?"root":"model"),p(!0),re())},children:[(0,F.jsx)("span",{className:"dsh-app-center-model-name",children:ve}),ae&&(0,F.jsx)("span",{className:"dsh-app-center-model-effort",children:ae}),y?(0,F.jsx)(or,{size:11}):(0,F.jsx)("svg",{className:"dsh-app-center-model-chevron","data-open":m?"true":void 0,width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,F.jsx)("path",{d:"M4.5 6.25L8 9.75l3.5-3.5"})})]}),m&&(0,F.jsxs)("div",{className:"dsh-app-center-model-menu","data-placement":o,role:"menu","aria-label":t("modelMenuAria"),children:[g==="root"&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>v("model"),children:[(0,F.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelLabel")}),(0,F.jsx)("span",{className:"dsh-app-center-model-row-val",children:ve}),(0,F.jsx)(Hd,{size:12})]}),de&&(0,F.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>v("effort"),children:[(0,F.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelEffortLabel")}),(0,F.jsx)("span",{className:"dsh-app-center-model-row-val",children:ae??t("modelEffortDefault")}),(0,F.jsx)(Hd,{size:12})]})]}),g==="model"&&(0,F.jsxs)(F.Fragment,{children:[de&&(0,F.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,F.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>v("root"),children:["\u2039 ",t("modelLabel")]})}),ue&&(0,F.jsx)("div",{className:"dsh-app-center-model-search-row",children:(0,F.jsx)("input",{ref:U,type:"text",className:"dsh-app-center-model-search",value:x,placeholder:t("modelSearchPlaceholder"),onChange:k=>T(k.target.value)})}),f&&h.groups.length===0&&(0,F.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelLoading")}),E&&(0,F.jsxs)("div",{className:"dsh-app-center-model-err",children:[(0,F.jsx)("span",{children:E}),(0,F.jsx)("button",{type:"button",className:"dsh-app-center-model-retry",onClick:()=>void re(),children:t("retryAction")})]}),(0,F.jsxs)("div",{className:"dsh-app-center-model-groups",children:[se.map(k=>(0,F.jsxs)("div",{className:"dsh-app-center-model-group",children:[(0,F.jsx)("div",{className:"dsh-app-center-model-group-title",children:k.name}),k.models.map(_=>{let J=Q?.provider===k.id&&Q?.model===_.id;return(0,F.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":J,className:"dsh-app-center-model-opt","data-selected":J?"true":void 0,disabled:y,onClick:()=>{let ie=J?Q?.reasoningEffort??_.reasoning?.defaultEffort:_.reasoning?.defaultEffort;ee({provider:k.id,model:_.id,...ie?{reasoningEffort:ie}:{}})},children:[(0,F.jsx)("span",{className:"dsh-app-center-model-opt-name",title:_.name,children:_.name}),J&&(0,F.jsx)("span",{className:"dsh-app-center-model-check",children:(0,F.jsx)(On,{size:13})})]},`${k.id}/${_.id}`)})]},k.id)),!f&&se.length===0&&(0,F.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelEmpty")})]})]}),g==="effort"&&de&&Q&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,F.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>v("root"),children:["\u2039 ",t("modelEffortLabel")]})}),(0,F.jsx)("div",{className:"dsh-app-center-model-groups",children:de.efforts.map(k=>{let _=K===k.id;return(0,F.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":_,className:"dsh-app-center-model-opt","data-selected":_?"true":void 0,disabled:y,onClick:()=>{ee({provider:Q.provider,model:Q.model,reasoningEffort:k.id})},children:[(0,F.jsx)("span",{className:"dsh-app-center-model-opt-name",children:k.name}),_&&(0,F.jsx)("span",{className:"dsh-app-center-model-check",children:(0,F.jsx)(On,{size:13})})]},k.id)})})]})]})]})}function db(e){let{ctx:t,sessionId:n,value:a,disabled:i=!1,autoSelectDefault:r=!0,onChange:l,loadCatalogOverride:o,selectModelOverride:s}=e,c=(0,oe.useMemo)(()=>{if(!t||o||s)return null;let d=cb(t,"conversation.input.model")[0];return d&&typeof d.component=="function"?d:null},[t,o,s]),u=(0,F.jsx)(Xx,{...e});return t&&c?(0,F.jsx)(Pd,{fallback:u,children:(0,F.jsx)(Qx,{ctx:t,entry:c,sessionId:n,value:a,disabled:i,autoSelectDefault:r,onChange:l})}):u}var Vt=pe(Dt(),1);var Id=pe(Ve(),1),Kx=()=>()=>{},Zx=()=>{};function Fx(e,t,n){let a=_n(e,"sessions"),i=a?.list,r=(0,Vt.useSyncExternalStore)((0,Vt.useCallback)(h=>i?i.subscribe(h):()=>{},[i]),(0,Vt.useCallback)(()=>i?i.getSnapshot():void 0,[i])),l=(0,Vt.useMemo)(()=>{try{return a?.binding?.(t)?.session.projections.faceOf("timeline")}catch{return}},[a,t,r]),o=(0,Vt.useSyncExternalStore)((0,Vt.useCallback)(h=>l?l.subscribe(h):Kx(),[l]),(0,Vt.useCallback)(()=>l?l.getSnapshot():Zx(),[l])),s=r?.projectionsBySession?.[t]?.values?.timeline,c=r?.byId?.[t]?.running;return{raw:o??s??n,liveRunning:c}}function jd({ctx:e,t,sessionId:n,running:a,fallbackTimeline:i,suppressEmptyWorkingPill:r=!1,collapsible:l=!1,defaultCollapsed:o=!1,autoCollapseOnComplete:s=!1,className:c}){let{raw:u,liveRunning:h}=Fx(e,n,i),d=h??a,f=(0,Vt.useMemo)(()=>t("cancel")==="Cancel"?"en":"zh",[t]),b=(0,Vt.useMemo)(()=>Ld(u),[u]),y=(0,Vt.useMemo)(()=>{if(!b||b.trees.length===0)return null;if(b.activeTreeId){let m=b.trees.find(p=>p.id===b.activeTreeId);if(m)return m}return b.trees[b.trees.length-1]??null},[b]);return!(0,Vt.useMemo)(()=>!!(y&&y.tasks.some(m=>m.status!=="retired")),[y])&&!d?r?null:(0,Id.jsx)("p",{className:"dsh-app-center-idle-note",children:t("timelineIdleEmptyDesc")}):(0,Id.jsx)(rr,{timeline:b??u,running:d,title:y?.title?void 0:t("timelineTitle"),locale:f,collapsible:l,defaultCollapsed:o,autoCollapseOnComplete:s,suppressEmptyWorkingPill:r,className:c})}var Ae=pe(Dt(),1);function Jx(e,t,n=16e3){if(e.length===0||t<=0)return new Float32Array(0);if(t===n)return e;let a=t/n,i=Math.max(1,Math.round(e.length/a)),r=new Float32Array(i);for(let l=0;l<i;l+=1){let o=l*a,s=Math.floor(o),c=Math.min(s+1,e.length-1),u=o-s;r[l]=e[s]*(1-u)+e[c]*u}return r}function Wx(e,t=16e3){let r=e.length*2,l=new ArrayBuffer(44+r),o=new DataView(l),s=(u,h)=>{for(let d=0;d<h.length;d+=1)o.setUint8(u+d,h.charCodeAt(d))};s(0,"RIFF"),o.setUint32(4,36+r,!0),s(8,"WAVE"),s(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,1,!0),o.setUint32(24,t,!0),o.setUint32(28,t*1*2,!0),o.setUint16(32,1*2,!0),o.setUint16(34,16,!0),s(36,"data"),o.setUint32(40,r,!0);let c=44;for(let u=0;u<e.length;u+=1){let h=Math.max(-1,Math.min(1,e[u])),d=h<0?Math.round(h*32768):Math.round(h*32767);o.setInt16(c,d,!0),c+=2}return new Uint8Array(l)}function $x(e){let n=[];for(let a=0;a<e.length;a+=32768){let i=e.subarray(a,Math.min(a+32768,e.length)),r="";for(let l=0;l<i.length;l+=1)r+=String.fromCharCode(i[l]);n.push(r)}return btoa(n.join(""))}function ew(e){let t=0;for(let i of e)t+=i.length;let n=new Float32Array(t),a=0;for(let i of e)n.set(i,a),a+=i.length;return n}async function qd(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),n=window.AudioContext||window.webkitAudioContext;if(!n){for(let u of t.getTracks())u.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let a=new n;if(a.state==="suspended")try{await a.resume()}catch{}let i=a.createMediaStreamSource(t),r=a.createScriptProcessor(4096,1,1),l=a.createGain();l.gain.value=0;let o=[],s=!0;r.onaudioprocess=u=>{if(!s)return;let h=u.inputBuffer.getChannelData(0),d=new Float32Array(h.length);if(d.set(h),o.push(d),e){let f=0;for(let y=0;y<h.length;y+=1)f+=h[y]*h[y];let b=Math.sqrt(f/Math.max(1,h.length));e(Math.min(1,b*5))}},i.connect(r),r.connect(l),l.connect(a.destination);let c=()=>{s=!1;try{r.disconnect()}catch{}try{i.disconnect()}catch{}try{l.disconnect()}catch{}for(let u of t.getTracks())try{u.stop()}catch{}try{a.close()}catch{}};return{cancel:()=>{c()},stop:async()=>{let u=a.sampleRate||48e3;c();let h=ew(o),d=Jx(h,u,16e3),f=d.length/16e3;if(f<.25)throw new Error("RECORDING_TOO_SHORT");let b=Wx(d,16e3);return{audioBase64:$x(b),durationSeconds:f,byteLength:b.byteLength}}}}var Re=pe(Ve(),1);function pb(){if(typeof globalThis>"u")return null;let e=globalThis.DSHApp;return e?.stt&&typeof e.stt.recordStart=="function"&&typeof e.stt.recordStop=="function"?e.stt:null}var fb=320,tw=2800;function yl({ctx:e,t,speechAvailable:n,disabled:a=!1,compact:i=!1,mode:r="hybrid",transcribeAudioOverride:l,onTranscript:o}){let[s,c]=(0,Ae.useState)("idle"),[u,h]=(0,Ae.useState)("hold"),[d,f]=(0,Ae.useState)(0),[b,y]=(0,Ae.useState)(0),[N,m]=(0,Ae.useState)(null),[p,g]=(0,Ae.useState)(0),v=(0,Ae.useRef)(null),x=(0,Ae.useRef)("idle"),T=(0,Ae.useRef)("hold"),E=(0,Ae.useRef)(0),M=(0,Ae.useRef)("none"),I=(0,Ae.useRef)(null),U=(0,Ae.useRef)(null),re=(0,Ae.useRef)(0);x.current=s,T.current=u,(0,Ae.useEffect)(()=>{if(e)return hs(e,()=>g(D=>D+1))},[e]);let Q=!!pb(),j=n&&(!!l||(e?lb(e):!1))||Q,be=(0,Ae.useCallback)(()=>{I.current!==null&&(window.clearInterval(I.current),I.current=null)},[]),de=(0,Ae.useCallback)(()=>{U.current!==null&&(window.clearTimeout(U.current),U.current=null)},[]),K=(0,Ae.useCallback)((D,W)=>{de(),m({short:D,detail:W||D}),c("error"),U.current=window.setTimeout(()=>{m(null),c(X=>X==="error"?"idle":X)},tw)},[de]),ae=(0,Ae.useCallback)(D=>{D&&(D.kind==="browser"?D.session.cancel():(D.pollTimer!==null&&window.clearInterval(D.pollTimer),D.api.recordCancel?.().catch(()=>{})))},[]);(0,Ae.useEffect)(()=>()=>{be(),de(),ae(v.current),v.current=null},[ae,be,de]);let se=(0,Ae.useCallback)(async()=>{be();let D=v.current;if(v.current=null,!D){c("idle"),y(0),f(0);return}c("transcribing"),f(0);try{let W="";if(D.kind==="helper"){D.pollTimer!==null&&window.clearInterval(D.pollTimer);let X=await D.api.recordStop({transcribe:!0});typeof X?.text=="string"&&X.text.trim()?W=X.text.trim():typeof X?.wavBase64=="string"&&X.wavBase64&&(W=l?await l(X.wavBase64):e?await Vd(e,X.wavBase64):"")}else{let X=await D.session.stop();W=l?await l(X.audioBase64):e?await Vd(e,X.audioBase64):""}W?(m(null),c("idle"),o(W)):K(t("voiceEmptyResult"))}catch(W){let X=W instanceof Error?W.message:String(W);X==="RECORDING_TOO_SHORT"?K(t("voiceTooShort")):X==="SPEECH_UNAVAILABLE"?K(t("voiceUnavailable")):K(t("voiceErrorShort"),gn(t,"voiceError",{error:X}))}finally{y(0)}},[be,e,o,K,t,l]),ee=(0,Ae.useCallback)(()=>{be(),de(),x.current==="starting"&&(M.current="cancel"),ae(v.current),v.current=null,m(null),c("idle"),f(0),y(0)},[ae,de,be]),ve=(0,Ae.useCallback)(async D=>{if(!(a||!j)&&!(x.current!=="idle"&&x.current!=="error")){de(),m(null),f(0),y(0),h(D),T.current=D,M.current="none",E.current=Date.now(),c("starting");try{let W,X=pb();if(X)try{await X.recordStart();let B=typeof X.recordLevel=="function"?window.setInterval(()=>{X.recordLevel?.().then(O=>{typeof O?.level=="number"&&f(O.level)}).catch(()=>{})},120):null;W={kind:"helper",api:X,pollTimer:B}}catch{W={kind:"browser",session:await qd(O=>f(O))}}else W={kind:"browser",session:await qd(O=>f(O))};let et=M.current;if(M.current="none",et==="cancel"){ae(W),c("idle");return}if(v.current=W,re.current=Date.now(),et==="finish"){await se();return}et==="lock"&&(h("locked"),T.current="locked"),c("recording"),be(),I.current=window.setInterval(()=>{y((Date.now()-re.current)/1e3)},100)}catch(W){M.current="none";let X=W instanceof Error?W.message:String(W);/Permission|NotAllowed|denied/i.test(X)?K(t("voicePermissionDenied"),X):K(t("voiceErrorShort"),gn(t,"voiceError",{error:X}))}}},[ae,j,de,be,a,se,K,t]);(0,Ae.useEffect)(()=>{if(s!=="recording"||u!=="locked")return;let D=W=>{W.key==="Escape"&&(W.preventDefault(),ee())};return window.addEventListener("keydown",D),()=>window.removeEventListener("keydown",D)},[s,u,ee]);let ue=(0,Ae.useCallback)(D=>{if(!(D.button!==0&&D.pointerType==="mouse")&&(D.preventDefault(),!(a||!j||x.current==="transcribing"))){if(x.current==="recording"&&T.current==="locked"){se();return}if(x.current==="starting"&&T.current==="locked"){ee();return}if(r==="toggle"){ve("locked");return}try{D.currentTarget.setPointerCapture(D.pointerId)}catch{}ve("hold")}},[ve,ee,j,a,se,r]),k=(0,Ae.useCallback)(D=>{try{D.currentTarget.hasPointerCapture(D.pointerId)&&D.currentTarget.releasePointerCapture(D.pointerId)}catch{}if(r==="toggle"||T.current==="locked")return;let W=Date.now()-E.current;if(x.current==="starting"){r==="hybrid"&&W<fb?(M.current="lock",h("locked"),T.current="locked"):M.current="cancel";return}x.current==="recording"&&(r==="hybrid"&&W<fb?(h("locked"),T.current="locked"):se())},[se,r]),_=(0,Ae.useCallback)(D=>{if(D.key==="Escape"&&(x.current==="recording"||x.current==="starting")){D.preventDefault(),ee();return}(D.key===" "||D.key==="Enter")&&!D.repeat&&(D.preventDefault(),x.current==="recording"?se():(x.current==="idle"||x.current==="error")&&ve(r==="hold"?"hold":"locked"))},[ve,ee,se,r]),J=(0,Ae.useCallback)(D=>{r==="hold"&&(D.key===" "||D.key==="Enter")&&(D.preventDefault(),x.current==="recording"&&se())},[se,r]),ie=t(r==="hold"?"voiceHoldOnlyLabel":r==="toggle"?"voiceToggleOnlyLabel":"voiceHoldLabel"),z=s==="recording"&&u==="locked",L=s==="recording"&&u==="hold",te=j?s==="recording"?z?"recording-locked":"recording":s:"unavailable",ye=j?s==="error"&&N?N.detail:z?t("voiceTapStopLabel"):L?t("voiceReleaseLabel"):r==="hybrid"?t("voiceHybridHint"):ie:t("voiceUnavailable");return(0,Re.jsxs)("span",{className:i?"dsh-app-center-voice-capsule dsh-app-center-voice-capsule-compact":"dsh-app-center-voice-capsule","data-state":te,title:ye,children:[(0,Re.jsx)("button",{type:"button",className:"dsh-app-center-voice-main",disabled:a||!j||s==="transcribing","aria-label":ye,"aria-pressed":s==="recording",onPointerDown:ue,onPointerUp:k,onPointerCancel:()=>{T.current!=="locked"&&ee()},onKeyDown:_,onKeyUp:J,children:s==="starting"||s==="transcribing"?(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsx)(or,{size:13}),(0,Re.jsx)("span",{className:"dsh-app-center-voice-text",children:t(s==="starting"?"voiceStartingLabel":"voiceTranscribing")})]}):s==="recording"?(0,Re.jsxs)(Re.Fragment,{children:[z?(0,Re.jsx)("span",{className:"dsh-app-center-voice-stop-dot","aria-hidden":"true",children:(0,Re.jsx)(tb,{size:9})}):(0,Re.jsx)("span",{className:"dsh-app-center-voice-rec-dot","aria-hidden":"true"}),(0,Re.jsx)("span",{className:"dsh-app-center-voice-bars","aria-hidden":"true",children:[.55,.95,.72,1,.6].map((D,W)=>{let X=Math.round(4+Math.min(1,d*D+.14)*10);return(0,Re.jsx)("span",{className:"dsh-app-center-voice-bar",style:{height:`${X}px`}},W)})}),(0,Re.jsxs)("span",{className:"dsh-app-center-voice-timer dsh-app-center-num",children:[b.toFixed(1),"s"]}),(0,Re.jsx)("span",{className:"dsh-app-center-voice-hint",children:t(z?"voiceTapStopLabel":"voiceReleaseLabel")})]}):s==="error"&&N?(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Re.jsx)("circle",{cx:"8",cy:"8",r:"6"}),(0,Re.jsx)("path",{d:"M8 5v3.5M8 11h.01"})]}),(0,Re.jsx)("span",{className:"dsh-app-center-voice-text",role:"alert",children:N.short})]}):(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsx)(nb,{size:14}),(0,Re.jsx)("span",{className:"dsh-app-center-voice-text",children:j?ie:t("voiceUnavailable")})]})}),z&&(0,Re.jsx)("button",{type:"button",className:"dsh-app-center-voice-cancel","aria-label":t("voiceCancelLabel"),title:t("voiceCancelLabel"),onClick:D=>{D.stopPropagation(),ee()},children:(0,Re.jsx)(fs,{size:11})})]})}var mn=pe(Ve(),1);function nw(e){return e?{phase:e.phase==="tool"||e.phase==="subagent"?e.phase:"thinking",toolName:e.toolName,detail:e.detail,activeSubagents:e.activeSubagents,recentActions:e.recentActions}:null}function gb({ctx:e,t,sessionId:n,appName:a,initialPrompt:i,isRunning:r,isCompleted:l,elapsedSec:o,lastError:s,notice:c,lastAssistantText:u,fallbackNarrative:h,liveActivity:d,fallbackTimeline:f,approvalNode:b,askNode:y,compactMode:N=!1,steerText:m,sendingSteer:p,stopping:g,speechAvailable:v=!1,transcribeAudioOverride:x,onSteerChange:T,onSendSteer:E,onStop:M,selectedModel:I,onModelChange:U,loadCatalogOverride:re,selectModelOverride:Q,launching:j=!1,onLaunchBuiltApp:be,onOpenAppDetail:de}){let K=(0,hb.useMemo)(()=>t("cancel")==="Cancel"?"en":"zh",[t]),ae=r&&!y&&!b,se=(u??"").trim(),ee=k=>{let _=m.trim();T(_?`${_} ${k}`:k)},ve=e?(0,mn.jsx)(jd,{ctx:e,t,sessionId:n,running:r,fallbackTimeline:f,suppressEmptyWorkingPill:ae||!!se,collapsible:!0,defaultCollapsed:l&&!r,autoCollapseOnComplete:!0}):f!=null?(0,mn.jsx)(jd,{ctx:{},t,sessionId:n,running:r,fallbackTimeline:f,suppressEmptyWorkingPill:!0,collapsible:!0,defaultCollapsed:l&&!r,autoCollapseOnComplete:!0}):null,ue=(0,mn.jsxs)(mn.Fragment,{children:[(0,mn.jsx)(db,{ctx:e,t,sessionId:n,value:I,compact:!0,disabled:p,onChange:U,loadCatalogOverride:re,selectModelOverride:Q}),(e||x)&&(0,mn.jsx)(yl,{ctx:e,t,speechAvailable:v,variant:"pill",compact:!0,disabled:p,transcribeAudioOverride:x,onTranscript:ee})]});return(0,mn.jsx)("div",{className:N?"dsh-app-center-build-container dsh-app-center-build-container-compact":"dsh-app-center-build-container",children:(0,mn.jsx)($v,{mode:"build",locale:K,compactMode:N,timelineAutoCollapse:!0,showHeader:!1,appName:a,initialPrompt:i,lastAssistantText:u,fallbackNarrative:h,liveActivity:nw(d),customTimelineNode:ve,approvalNode:b,askNode:y,isRunning:r,isCompleted:l,elapsedSec:o,lastError:s,notice:c,launching:j,onLaunchBuiltApp:be,onOpenAppDetail:de,completionTitle:a||t("studioCompletionTitle"),completionDescription:t("studioCompletionDesc"),showComposer:!0,showVoice:!1,inputValue:m,onInputChange:T,onSend:()=>E(),onStop:M,sending:p,stopping:g,placeholder:t("studioSteerPlaceholder"),composerTrailing:ue})})}var mb=`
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
.dsh-app-center-page .dui-step-compact-strip {
  appearance: none;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 30px;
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
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-step-compact-strip:hover { background: var(--dui-bg-hover); color: var(--dui-ink-1); }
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
}
`;var Pe=pe(Dt(),1);var A=pe(Ve(),1),Gd=900;function Yd(e,t){if(typeof t=="string"&&t.trim().length>0)return t;if(typeof e?.html=="string"&&e.html.trim().length>0)return e.html}function Qd(e,t){if(typeof t=="string"&&t.trim().length>0)return t.trim();if(typeof e?.path=="string"&&e.path.trim().length>0)return e.path.trim()}function vb({html:e,title:t,variant:n="card",fitMode:a="fit"}){let i=(0,Pe.useRef)(null),[r,l]=(0,Pe.useState)({width:0,height:0});(0,Pe.useEffect)(()=>{let h=i.current;if(!h)return;let d=()=>{let f=h.getBoundingClientRect();l(b=>Math.abs(b.width-f.width)<1&&Math.abs(b.height-f.height)<1?b:{width:f.width,height:f.height})};if(d(),typeof ResizeObserver=="function"){let f=new ResizeObserver(d);return f.observe(h),()=>f.disconnect()}return window.addEventListener("resize",d),()=>window.removeEventListener("resize",d)},[]);let o=a==="fit"&&r.width>0&&r.width<Gd,s=o?r.width/Gd:1,c=o?{width:`${Gd}px`,height:`${Math.max(240,Math.ceil((r.height||240)/s))}px`,transform:`scale(${s})`}:{width:"100%",height:"100%"},u=["dsh-app-center-scaled-viewport",n==="tall"?"dsh-app-center-scaled-viewport-tall":"",n==="compare"?"dsh-app-center-scaled-viewport-compare":""].filter(Boolean).join(" ");return(0,A.jsx)("div",{ref:i,className:u,"data-mode":a,children:(0,A.jsx)("iframe",{className:"dsh-app-center-scaled-iframe",style:c,sandbox:"allow-scripts",srcDoc:e,title:t})})}function ms({t:e,title:t,state:n,tall:a=!1,onZoom:i}){return(0,A.jsxs)("div",{className:"dsh-app-center-visual-frame-box",onClick:r=>r.stopPropagation(),children:[(0,A.jsxs)("div",{className:"dsh-app-center-visual-frame-toolbar",children:[(0,A.jsx)("span",{children:t}),n?.status==="ready"&&n.html&&(0,A.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",onClick:r=>{r.stopPropagation(),i(t,n.html)},children:[(0,A.jsx)(ml,{size:12}),(0,A.jsx)("span",{children:e("askZoomIn")})]})]}),!n||n.status==="loading"?(0,A.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:e("askLoadingVisual")}):n.status==="error"||!n.html?(0,A.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:gn(e,"askVisualLoadError",{error:n.error??"empty"})}):(0,A.jsx)(vb,{html:n.html,title:t,variant:a?"tall":"card",fitMode:"fit"})]})}function bb({ctx:e,t,ask:n,appId:a,speechAvailable:i,loadVisualOverride:r,transcribeAudioOverride:l,onSubmitted:o}){let[s,c]=(0,Pe.useState)(0),[u,h]=(0,Pe.useState)(0),[d,f]=(0,Pe.useState)({}),[b,y]=(0,Pe.useState)({}),[N,m]=(0,Pe.useState)({}),[p,g]=(0,Pe.useState)(!1),[v,x]=(0,Pe.useState)(null),[T,E]=(0,Pe.useState)(null),M=(0,Pe.useId)(),I=(0,Pe.useRef)(null);(0,Pe.useEffect)(()=>{let S=I.current;if(S){if(T){if(!S.open&&typeof S.showModal=="function")try{S.showModal()}catch{}}else if(S.open&&typeof S.close=="function")try{S.close()}catch{}}},[T]),(0,Pe.useEffect)(()=>{c(0),h(0),f({}),y({}),g(!1),x(null),E(null)},[n.key]),(0,Pe.useEffect)(()=>{h(0),E(null)},[s]),(0,Pe.useEffect)(()=>{if(!T)return;let S=R=>{R.key==="Escape"&&(R.preventDefault(),E(null))};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[T]);let U=(0,Pe.useMemo)(()=>{let S=new Set;for(let R of n.questions){let G=R.html,Z=Yd(R.visual,G),_e=Qd(R.visual,R.visualPath);!Z&&_e&&S.add(_e);for(let wt of R.options??[]){let Se=wt.html,Ie=Yd(wt.visual,Se),Pt=Qd(wt.visual,wt.visualPath);!Ie&&Pt&&S.add(Pt)}}return[...S]},[n]);(0,Pe.useEffect)(()=>{let S=!1;for(let R of U)m(Z=>Z[R]?Z:{...Z,[R]:{status:"loading"}}),(r?r(R).then(Z=>({html:Z})):e?bl(e,"readVisualFile",{sessionId:n.sessionId,...a?{appId:a}:{},visualPath:R}):Promise.reject(new Error("Visual loader unavailable"))).then(Z=>{S||m(_e=>({..._e,[R]:{status:"ready",html:Z.html}}))}).catch(Z=>{if(S)return;let _e=Z instanceof Error?Z.message:String(Z);m(wt=>({...wt,[R]:{status:"error",error:_e}}))});return()=>{S=!0}},[e,n.sessionId,a,r,U]);let re=(0,Pe.useCallback)((S,R,G)=>{let Z=Yd(S,G);if(Z)return{status:"ready",html:Z};if(S?.error)return{status:"error",error:S.error};let _e=Qd(S,R);if(_e)return N[_e]??{status:"loading"}},[N]),Q=n.questions,j=Q[s]??Q[0];if(!j)return null;let be=d[j.id]??[],de=b[j.id]??"",K=!!j.multiSelect,ae=S=>{x(null),f(R=>{let G=R[j.id]??[];if(K){let Z=G.includes(S);return{...R,[j.id]:Z?G.filter(_e=>_e!==S):[...G,S]}}return{...R,[j.id]:[S]}})},se=S=>{x(null),y(R=>({...R,[j.id]:S}))},ee=S=>{x(null),y(R=>{let G=(R[j.id]??"").trim();return{...R,[j.id]:G?`${G} ${S}`:S}})},ve=j.html,ue=re(j.visual,j.visualPath,ve),k=j.options??[],_=k.map(S=>re(S.visual,S.visualPath,S.html)),J=_.some(S=>S!==void 0),ie=k.map((S,R)=>({opt:S,state:_[R]})).filter(S=>S.state!==void 0),z=ue!==void 0||J,L=be.length>0||de.trim().length>0||k.length===0,te=async()=>{if(!L){x(t("askSelectRequired"));return}g(!0),x(null);try{let S=Q.map(R=>{let G=d[R.id]??[],Z=(b[R.id]??"").trim();return{id:R.id,selected:G,...Z?{custom:Z}:{}}});n.resolve({answers:S}),o?.()}catch(S){let R=S instanceof Error?S.message:String(S);x(gn(t,"askSubmitError",{error:R})),g(!1)}},ye=()=>{if(!p){g(!0),x(null);try{let S=t("askLetAiDecidePayload"),R=Q.map(G=>({id:G.id,selected:[],custom:S}));n.resolve({answers:R}),o?.()}catch(S){let R=S instanceof Error?S.message:String(S);x(gn(t,"askSubmitError",{error:R})),g(!1)}}},xe=(0,Pe.useMemo)(()=>{let S=[];return ue!==void 0&&S.push({id:"question-visual",title:j.header||j.question,state:ue}),k.forEach((R,G)=>{let Z=_[G];Z!==void 0&&S.push({id:`option-${G}`,title:R.label,optionLabel:R.label,optionIndex:G,state:Z})}),S},[j.header,j.question,k,_,ue]),D=(S,R="single")=>{let G=J&&xe.some(_e=>_e.id===`option-${u}`)?`option-${u}`:xe[0]?.id,Z=S||G;Z&&E({activeId:Z,mode:R,fitMode:"fit"})},W=(S,R)=>{let G=`option-${R}`;xe.some(Z=>Z.id===G)&&(h(R),E(Z=>Z?{...Z,activeId:G}:null)),ae(S.label)},X=()=>(0,A.jsx)("div",{className:J?"dsh-app-center-ask-option-grid":"dsh-app-center-ask-option-list",children:k.map((S,R)=>{let G=be.includes(S.label),Z=_[R];return(0,A.jsxs)("div",{role:K?"checkbox":"radio","aria-checked":G,tabIndex:0,className:"dsh-app-center-ask-option-card","data-selected":G?"true":void 0,onClick:()=>ae(S.label),onKeyDown:_e=>{(_e.key==="Enter"||_e.key===" ")&&(_e.preventDefault(),ae(S.label))},children:[(0,A.jsxs)("div",{className:"dsh-app-center-ask-option-head",children:[(0,A.jsxs)("div",{children:[(0,A.jsx)("div",{className:"dsh-app-center-ask-option-label",children:S.label}),S.description&&(0,A.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:S.description})]}),(0,A.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":K?"true":void 0,"data-selected":G?"true":void 0,"aria-hidden":"true",children:G&&(0,A.jsx)(On,{size:11})})]}),Z&&(0,A.jsx)(ms,{t,title:S.label,state:Z,onZoom:()=>D(`option-${R}`,"single")})]},S.label)})}),et=J?"tabs":j.visualLayout==="split"||ue!==void 0?"split":"grid",B=()=>{let S=Math.min(u,Math.max(0,k.length-1)),R=k[S],G=_[S];return R?(0,A.jsxs)("div",{className:"dsh-app-center-ask-option-list",children:[(0,A.jsx)("div",{className:"dsh-app-center-tabstrip",role:"tablist",children:k.map((Z,_e)=>{let wt=be.includes(Z.label);return(0,A.jsxs)("button",{type:"button",role:"tab","aria-selected":_e===S,className:"dsh-app-center-tab","data-selected":wt?"true":void 0,onClick:()=>{h(_e),K||ae(Z.label)},children:[K&&(0,A.jsx)("span",{role:"checkbox","aria-checked":wt,className:"dsh-app-center-ask-check","data-multi":"true","data-selected":wt?"true":void 0,onClick:Se=>{Se.stopPropagation(),h(_e),ae(Z.label)},children:wt&&(0,A.jsx)(On,{size:10})}),(0,A.jsx)("span",{children:Z.label}),!K&&wt&&(0,A.jsx)(On,{size:11})]},Z.label)})}),R.description&&(0,A.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:R.description}),G&&(0,A.jsx)(ms,{t,title:R.label,state:G,tall:!0,onZoom:()=>D(`option-${S}`,"single")})]}):null},O=T?xe.find(S=>S.id===T.activeId)??xe[0]:void 0;return(0,A.jsxs)("section",{className:"dsh-app-center-ask-section","aria-live":"polite",children:[(0,A.jsxs)("div",{className:"dsh-app-center-ask-meta-row",children:[(0,A.jsxs)("div",{className:"dsh-app-center-chip-row",children:[(0,A.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:j.header||t("askNeedConfirm")}),z&&(0,A.jsx)("span",{className:"dsh-app-center-pill",children:t("askVisualBadge")}),(0,A.jsx)("span",{className:"dsh-app-center-pill",children:t(K?"askMultiSelectHint":"askSingleSelectHint")})]}),(0,A.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[xe.length>0&&(0,A.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>D(void 0,"single"),children:[(0,A.jsx)(ml,{size:12}),(0,A.jsx)("span",{children:t("askZoomIn")})]}),ie.length>=2&&(0,A.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>D(void 0,"compare"),children:[(0,A.jsx)(ml,{size:12}),(0,A.jsx)("span",{children:t("askCompareAll")})]}),Q.length>1&&(0,A.jsx)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:gn(t,"askStepProgress",{current:s+1,total:Q.length})})]})]}),(0,A.jsxs)("div",{className:"dsh-app-center-ask-title-block",children:[(0,A.jsx)("h2",{className:"dsh-app-center-ask-question",children:j.question}),j.detail&&(0,A.jsx)("p",{className:"dsh-app-center-ask-detail",children:j.detail})]}),xe.length>0&&(0,A.jsxs)("div",{className:"dsh-app-center-ask-narrow-bar",children:[(0,A.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",style:{flex:"1 1 auto"},onClick:()=>D(void 0,"single"),children:[(0,A.jsx)(ml,{size:12}),(0,A.jsx)("span",{children:t("askOpenFullscreen")})]}),ie.length>=2&&(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",onClick:()=>D(void 0,"compare"),children:(0,A.jsx)("span",{children:t("askCompareAll")})})]}),et==="tabs"?B():et==="split"&&ue?(0,A.jsxs)("div",{className:"dsh-app-center-ask-split",children:[(0,A.jsx)(ms,{t,title:j.header||t("askZoomTitle"),state:ue,tall:!0,onZoom:()=>D("question-visual","single")}),X()]}):(0,A.jsxs)(A.Fragment,{children:[ue&&(0,A.jsx)(ms,{t,title:j.header||t("askZoomTitle"),state:ue,tall:!0,onZoom:()=>D("question-visual","single")}),k.length>0&&X()]}),(0,A.jsxs)("div",{className:"dsh-app-center-ask-custom-row",children:[(0,A.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:de,placeholder:t("askCustomPlaceholder"),onChange:S=>se(S.target.value)}),(e||l)&&(0,A.jsx)(yl,{ctx:e,t,speechAvailable:i,compact:!0,disabled:p,transcribeAudioOverride:l,onTranscript:ee})]}),v&&(0,A.jsx)("p",{className:"dsh-app-center-notice","data-kind":"error",role:"alert",children:v}),(0,A.jsxs)("div",{className:"dsh-app-center-ask-footer",children:[(0,A.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[Q.length>1&&s>0&&(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",disabled:p,onClick:()=>c(S=>Math.max(0,S-1)),children:t("askPrev")}),(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:p,onClick:ye,children:t("askLetAiDecide")})]}),(0,A.jsx)("div",{className:"dsh-app-center-ask-nav",children:Q.length>1&&s<Q.length-1?(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!L,onClick:()=>c(S=>Math.min(Q.length-1,S+1)),children:t("askNext")}):(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:p||!L,onClick:()=>void te(),children:t(p?"askSubmitting":"askSubmit")})})]}),T&&O&&(0,A.jsxs)("dialog",{ref:I,className:"dsh-app-center-fs-overlay","aria-modal":"true","aria-labelledby":M,onCancel:S=>{S.preventDefault(),E(null)},children:[(0,A.jsxs)("div",{className:"dsh-app-center-fs-header",children:[(0,A.jsxs)("div",{className:"dsh-app-center-fs-title-group",children:[(0,A.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:t("askVisualBadge")}),(0,A.jsx)("h3",{id:M,className:"dsh-app-center-fs-title",title:j.question,children:j.question}),Q.length>1&&(0,A.jsxs)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:[s+1," / ",Q.length]})]}),(0,A.jsxs)("div",{className:"dsh-app-center-dialog-header-actions",children:[T.mode==="compare"&&(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>E(S=>S?{...S,fitMode:S.fitMode==="fit"?"actual":"fit"}:null),children:T.fitMode==="fit"?t("askCompareActual"):t("askCompareFit")}),xe.length>1&&(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>E(S=>S?{...S,mode:S.mode==="compare"?"single":"compare"}:null),children:T.mode==="compare"?t("askSingleView"):t("askCompareAll")}),(0,A.jsx)("button",{type:"button",className:"dsh-app-center-icon-button","aria-label":t("dialogClose"),title:t("dialogClose"),onClick:()=>E(null),children:(0,A.jsx)(fs,{size:16})})]})]}),T.mode==="compare"?(0,A.jsx)("div",{className:ie.length<=3?"dsh-app-center-compare-body dsh-app-center-compare-body-fill":"dsh-app-center-compare-body",children:(0,A.jsx)("div",{className:ie.length<=3?"dsh-app-center-compare-grid dsh-app-center-compare-grid-fill":"dsh-app-center-compare-grid",style:{"--compare-cols":String(Math.max(1,Math.min(ie.length,3)))},children:ie.map(({opt:S,state:R})=>{let G=be.includes(S.label);return(0,A.jsxs)("div",{className:"dsh-app-center-compare-pane","data-selected":G?"true":void 0,children:[(0,A.jsxs)("div",{className:"dsh-app-center-compare-head",children:[(0,A.jsx)("span",{className:"dsh-app-center-compare-title",title:S.label,children:S.label}),(0,A.jsxs)("button",{type:"button",className:G?"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm":"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>ae(S.label),children:[G&&(0,A.jsx)(On,{size:11}),(0,A.jsx)("span",{children:t(G?"askSelectedOption":"askSelectThisOption")})]})]}),!R||R.status==="loading"?(0,A.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:t("askLoadingVisual")}):R.status==="error"||!R.html?(0,A.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:gn(t,"askVisualLoadError",{error:R.error??"empty"})}):(0,A.jsx)(vb,{html:R.html,title:S.label,variant:"compare",fitMode:T.fitMode})]},S.label)})})}):(0,A.jsxs)("div",{className:"dsh-app-center-fs-single",children:[k.length>0&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("div",{className:"dsh-app-center-fs-top-strip",role:K?"group":"radiogroup",children:k.map((S,R)=>{let G=be.includes(S.label),Z=O.id===`option-${R}`;return(0,A.jsxs)("button",{type:"button",role:K?"checkbox":"radio","aria-checked":G,className:"dsh-app-center-fs-top-btn","data-viewing":Z?"true":void 0,"data-selected":G?"true":void 0,onClick:()=>W(S,R),children:[(0,A.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":K?"true":void 0,"data-selected":G?"true":void 0,"aria-hidden":"true",children:G&&(0,A.jsx)(On,{size:10})}),(0,A.jsx)("span",{className:"dsh-app-center-fs-top-label",children:S.label}),G&&(0,A.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]},`fs-top-${S.label}`)})}),(0,A.jsxs)("aside",{className:"dsh-app-center-fs-sidebar","aria-label":t("askOptionsHeading"),children:[(0,A.jsxs)("div",{className:"dsh-app-center-fs-sidebar-head",children:[(0,A.jsx)("span",{children:t("askOptionsHeading")}),(0,A.jsx)("span",{className:"dsh-app-center-num",children:k.length})]}),j.detail&&(0,A.jsx)("p",{className:"dsh-app-center-fs-sidebar-detail",children:j.detail}),(0,A.jsx)("div",{className:"dsh-app-center-fs-option-list",role:K?"group":"radiogroup",children:k.map((S,R)=>{let G=be.includes(S.label),Z=O.id===`option-${R}`;return(0,A.jsxs)("button",{type:"button",role:K?"checkbox":"radio","aria-checked":G,className:"dsh-app-center-fs-option-card","data-viewing":Z?"true":void 0,"data-selected":G?"true":void 0,onClick:()=>W(S,R),children:[(0,A.jsxs)("div",{className:"dsh-app-center-fs-option-top",children:[(0,A.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":K?"true":void 0,"data-selected":G?"true":void 0,"aria-hidden":"true",children:G&&(0,A.jsx)(On,{size:10})}),(0,A.jsx)("span",{className:"dsh-app-center-fs-option-title",children:S.label}),G&&(0,A.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]}),S.description&&(0,A.jsx)("p",{className:"dsh-app-center-fs-option-desc",children:S.description})]},`fs-side-${S.label}`)})})]})]}),(0,A.jsx)("div",{className:"dsh-app-center-fs-stage",children:O.state.status==="ready"&&O.state.html?(0,A.jsx)("iframe",{className:"dsh-app-center-lightbox-iframe",sandbox:"allow-scripts",srcDoc:O.state.html,title:O.title}):(0,A.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:O.state.status==="error"?gn(t,"askVisualLoadError",{error:O.state.error??"empty"}):t("askLoadingVisual")})})]}),(0,A.jsxs)("div",{className:"dsh-app-center-fs-footer",children:[(0,A.jsxs)("div",{className:"dsh-app-center-ask-custom-row",style:{flex:"1 1 220px"},children:[(0,A.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:de,placeholder:t("askCustomPlaceholder"),onChange:S=>se(S.target.value)}),(e||l)&&(0,A.jsx)(yl,{ctx:e,t,speechAvailable:i,compact:!0,disabled:p,transcribeAudioOverride:l,onTranscript:ee})]}),(0,A.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:p,onClick:ye,children:t("askLetAiDecide")}),Q.length>1&&s<Q.length-1?(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!L,onClick:()=>c(S=>Math.min(Q.length-1,S+1)),children:t("askNext")}):(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:p||!L,onClick:()=>void te(),children:t(p?"askSubmitting":"askSubmit")})]})]})]})]})}var Ce=pe(Ve(),1);function aw(e){return e.some(t=>typeof t.visualPath=="string"&&t.visualPath.trim()!==""||t.visual!==void 0?!0:(t.options??[]).some(n=>typeof n.visualPath=="string"&&n.visualPath.trim()!==""||n.visual!==void 0))}var iw=`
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
`,sr=(e,t)=>{let a=eb[e]??e;return t?a.replace(/\{(\w+)\}/g,(i,r)=>t[r]!==void 0?String(t[r]):`{${r}}`):a};function rw({cfg:e}){let[t,n]=(0,me.useState)(e.appName),[a,i]=(0,me.useState)(void 0),[r,l]=(0,me.useState)(!0),[o,s]=(0,me.useState)(!0),[c,u]=(0,me.useState)(void 0),[h,d]=(0,me.useState)(null),[f,b]=(0,me.useState)(void 0),[y,N]=(0,me.useState)([]),[m,p]=(0,me.useState)(null),[g,v]=(0,me.useState)(!1),[x,T]=(0,me.useState)(null),[E,M]=(0,me.useState)(0),[I,U]=(0,me.useState)(""),[re,Q]=(0,me.useState)(!1),[j,be]=(0,me.useState)(!1),[de,K]=(0,me.useState)(null),[ae,se]=(0,me.useState)(null),[ee,ve]=(0,me.useState)(!0),[ue,k]=(0,me.useState)(!1),_=(0,me.useRef)(Date.now()),J=(0,me.useRef)(!1),ie=(0,me.useCallback)(async(Se,Ie)=>{let Pt=new Headers(Ie?.headers||{});Pt.set("Authorization",`Bearer ${e.token}`),Pt.set("X-DSH-App-Id",e.appId),Ie?.body&&!Pt.has("Content-Type")&&Pt.set("Content-Type","application/json");let $n=await fetch(`${e.httpUrl}${Se}`,{...Ie,headers:Pt}),we=await $n.json().catch(()=>({}));if(!$n.ok)throw new Error(we.error||`HTTP ${$n.status}`);return we},[e]);(0,me.useEffect)(()=>{if(!r)return;let Se=window.setInterval(()=>{M(Math.max(0,Math.floor((Date.now()-_.current)/1e3)))},1e3);return()=>window.clearInterval(Se)},[r]),(0,me.useEffect)(()=>{let Se=!1,Ie,Pt=async()=>{if(Se)return;let $n=r;try{let we=await ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/status`);if(Se)return;let ur=!!we.running;$n=ur,l(ur),ur&&s(!0),typeof we.appName=="string"&&we.appName&&n(we.appName),typeof we.initialPrompt=="string"&&we.initialPrompt&&i(we.initialPrompt),we.timeline!==void 0&&we.timeline!==null&&u(we.timeline),d(we.liveActivity??null),typeof we.lastAssistantText=="string"&&we.lastAssistantText.trim()&&b(we.lastAssistantText),N(Array.isArray(we.pendingInput)?we.pendingInput:[]);let Bn=we.pendingQuestion;Bn&&typeof Bn.key=="string"&&Array.isArray(Bn.questions)&&Bn.questions.length>0?p(Oa=>Oa?.key===Bn.key?Oa:Bn):p(null),typeof we.speechAvailable=="boolean"&&v(we.speechAvailable),T(typeof we.lastError=="string"?we.lastError:null)}catch{}Se||(Ie=window.setTimeout(()=>{Pt()},$n?1200:3e3))};return Pt(),()=>{Se=!0,Ie!==void 0&&window.clearTimeout(Ie)}},[ie,e.sessionId]);let z=(0,me.useMemo)(()=>!!(m&&aw(m.questions)),[m]);(0,me.useEffect)(()=>{z?(ue&&k(!1),J.current||(J.current=!0,window.dshBuildPanel?.expandForVisual({minWidth:860,minHeight:660}).catch(()=>{}))):J.current&&(J.current=!1,window.dshBuildPanel?.restoreFromVisual().catch(()=>{}))},[z,ue]);let L=(0,me.useCallback)(async Se=>{let Ie=await ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/visual?path=${encodeURIComponent(Se)}`);if(typeof Ie.html!="string")throw new Error("Empty HTML visual response");return Ie.html},[ie,e.sessionId]),te=(0,me.useCallback)(async Se=>{let Ie=await ie("/v1/app/iterate/stt",{method:"POST",body:JSON.stringify({audioBase64:Se})});return String(Ie.text??Ie.transcript??Ie.value?.text??"").trim()},[ie]),ye=(0,me.useMemo)(()=>m?{key:m.key,sessionId:e.sessionId,questions:m.questions,resolve:Se=>{ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({answers:Se.answers,callId:m.callId})}).then(()=>{p(null),l(!0),s(!0)}).catch(Ie=>{K({kind:"error",text:Ie instanceof Error?Ie.message:String(Ie)})})},reject:()=>{ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({cancel:!0,callId:m.callId})}).catch(()=>{}),p(null)}}:null,[m,ie,e.sessionId]),xe=(0,me.useCallback)(async()=>(await ie("/v1/agent/model-catalog")).catalog??{default:null,routableProviders:[],groups:[],failures:[]},[ie]),D=(0,me.useCallback)(async Se=>{await ie(`/v1/agent/sessions/${encodeURIComponent(e.sessionId)}/select-model`,{method:"POST",body:JSON.stringify(Se)})},[ie,e.sessionId]),W=async()=>{let Se=I.trim();if(!(!Se||re)){Q(!0),K(null);try{await ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/steer`,{method:"POST",body:JSON.stringify({text:Se,mode:r?"steer":"queue"})}),U(""),_.current=Date.now(),M(0),l(!0),s(!0),K({kind:"status",text:sr("studioSteerSent")})}catch(Ie){K({kind:"error",text:Ie instanceof Error?Ie.message:String(Ie)})}finally{Q(!1)}}},X=async()=>{if(!j){be(!0);try{await ie(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/cancel`,{method:"POST",body:"{}"}),l(!1)}catch{}finally{be(!1)}}},et=()=>{let Se=!ee;ve(Se),window.dshBuildPanel?.setAlwaysOnTop(Se).catch(()=>{})},B=()=>{let Se=!ue;k(Se),window.dshBuildPanel?.setCollapsed(Se).catch(()=>{})},O=()=>{window.dshBuildPanel?.openAppCenter({view:"create",sessionId:e.sessionId}).catch(()=>{})},S=!!ye||y.includes("question"),R=y.includes("approval")||y.includes("other"),G=!r&&!S&&!R&&o&&!x,Z=R?(0,Ce.jsxs)("div",{className:"dsh-bp-attention-card",role:"alert",children:[(0,Ce.jsx)("span",{children:"\u6784\u5EFA\u52A9\u624B\u9700\u8981\u64CD\u4F5C\u6743\u9650\u786E\u8BA4"}),(0,Ce.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",onClick:O,children:(0,Ce.jsx)("span",{children:"\u524D\u5F80 APP \u4E2D\u5FC3\u5904\u7406"})})]}):void 0,_e=ye?(0,Ce.jsx)(bb,{t:sr,ask:ye,appId:e.appId,speechAvailable:g,loadVisualOverride:L,transcribeAudioOverride:te,onSubmitted:()=>{l(!0),s(!0)}}):void 0,wt=R?"\u5F85\u5BA1\u6279":S?"\u5F85\u786E\u8BA4":x?"\u5931\u8D25":r?"\u6784\u5EFA\u4E2D":G?"\u5DF2\u5B8C\u6210":"\u5C31\u7EEA";return(0,Ce.jsxs)("div",{className:"dsh-app-center-page dsh-bp-root",children:[(0,Ce.jsx)("style",{children:iw+`
`+mb}),(0,Ce.jsxs)("header",{className:"dsh-bp-header","data-dsh-drag":"",children:[(0,Ce.jsxs)("div",{className:"dsh-bp-title-group",children:[r&&!S&&!R?(0,Ce.jsx)(or,{size:12}):(0,Ce.jsx)("span",{className:"dsh-app-center-dot","data-state":S||R?"warn":x?"error":G?"done":"idle"}),(0,Ce.jsx)("span",{className:"dsh-bp-title",title:t,children:t}),(0,Ce.jsx)("span",{className:"dsh-app-center-pill",children:wt})]}),(0,Ce.jsxs)("div",{className:"dsh-bp-actions","data-dsh-no-drag":"",children:[(0,Ce.jsx)("button",{type:"button",className:"dsh-bp-icon-btn","data-active":ee?"true":void 0,title:ee?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876","aria-label":ee?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876",onClick:et,children:(0,Ce.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:ee?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Ce.jsx)("path",{d:"M5.5 2.25h5l-.65 3.6 1.9 1.9v1.25h-7.5V7.75l1.9-1.9-.65-3.6z"}),(0,Ce.jsx)("path",{d:"M8 9v4.75",fill:"none"})]})}),(0,Ce.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:ue?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761","aria-label":ue?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761",onClick:B,children:(0,Ce.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:ue?(0,Ce.jsx)("path",{d:"M4 6l4 4 4-4"}):(0,Ce.jsx)("path",{d:"M4 10l4-4 4 4"})})}),(0,Ce.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00","aria-label":"\u5728 APP \u4E2D\u5FC3\u6253\u5F00",onClick:O,children:(0,Ce.jsx)(ab,{size:13})})]})]}),ue?(0,Ce.jsxs)("div",{className:"dsh-bp-mini",children:[(0,Ce.jsx)("span",{className:"dsh-bp-mini-text",children:f?.split(`
`)[0]||h?.detail||"\u6B63\u5728\u4FEE\u6539\u5E94\u7528\u2026"}),(0,Ce.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:B,children:"\u5C55\u5F00"})]}):(0,Ce.jsx)("div",{className:"dsh-bp-body",children:(0,Ce.jsx)(gb,{t:sr,sessionId:e.sessionId,appId:e.appId,appName:t,initialPrompt:a,isRunning:r,isCompleted:G,elapsedSec:E,lastError:x,notice:de,lastAssistantText:f,fallbackNarrative:sr(G?"studioNarrativeDone":r?"studioNarrativeWorking":"studioNarrativeIdle"),liveActivity:h,fallbackTimeline:c,approvalNode:Z,askNode:_e,compactMode:!0,steerText:I,sendingSteer:re,stopping:j,speechAvailable:g,transcribeAudioOverride:te,onSteerChange:U,onSendSteer:()=>void W(),onStop:()=>void X(),selectedModel:ae,onModelChange:se,loadCatalogOverride:xe,selectModelOverride:D})})]})}var yb=document.getElementById("root"),xb=window.__DSH_BUILD_PANEL_CONFIG__;yb&&xb&&(0,wb.createRoot)(yb).render((0,Ce.jsx)(rw,{cfg:xb}));})();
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

(()=>{var w1=Object.create;var Vp=Object.defineProperty;var k1=Object.getOwnPropertyDescriptor;var S1=Object.getOwnPropertyNames;var C1=Object.getPrototypeOf,A1=Object.prototype.hasOwnProperty;var kn=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var T1=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of S1(t))!A1.call(e,i)&&i!==n&&Vp(e,i,{get:()=>t[i],enumerable:!(a=k1(t,i))||a.enumerable});return e};var fe=(e,t,n)=>(n=e!=null?w1(C1(e)):{},T1(t||!e||!e.__esModule?Vp(n,"default",{value:e,enumerable:!0}):n,e));var ef=kn(ce=>{"use strict";var $s=Symbol.for("react.transitional.element"),N1=Symbol.for("react.portal"),E1=Symbol.for("react.fragment"),M1=Symbol.for("react.strict_mode"),R1=Symbol.for("react.profiler"),D1=Symbol.for("react.consumer"),z1=Symbol.for("react.context"),O1=Symbol.for("react.forward_ref"),_1=Symbol.for("react.suspense"),B1=Symbol.for("react.memo"),Qp=Symbol.for("react.lazy"),L1=Symbol.for("react.activity"),H1=Symbol.for("react.view_transition"),jp=Symbol.iterator;function U1(e){return e===null||typeof e!="object"?null:(e=jp&&e[jp]||e["@@iterator"],typeof e=="function"?e:null)}var Fp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Xp=Object.assign,Zp={};function yi(e,t,n){this.props=e,this.context=t,this.refs=Zp,this.updater=n||Fp}yi.prototype.isReactComponent={};yi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};yi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Kp(){}Kp.prototype=yi.prototype;function ec(e,t,n){this.props=e,this.context=t,this.refs=Zp,this.updater=n||Fp}var tc=ec.prototype=new Kp;tc.constructor=ec;Xp(tc,yi.prototype);tc.isPureReactComponent=!0;var qp=Array.isArray;function Js(){}var qe={H:null,A:null,T:null,S:null},Wp=Object.prototype.hasOwnProperty;function nc(e,t,n){var a=n.ref;return{$$typeof:$s,type:e,key:t,ref:a!==void 0?a:null,props:n}}function P1(e,t){return nc(e.type,t,e.props)}function ac(e){return typeof e=="object"&&e!==null&&e.$$typeof===$s}function I1(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Gp=/\/+/g;function Ws(e,t){return typeof e=="object"&&e!==null&&e.key!=null?I1(""+e.key):t.toString(36)}function V1(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Js,Js):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function xi(e,t,n,a,i){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(r){case"bigint":case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case $s:case N1:o=!0;break;case Qp:return o=e._init,xi(o(e._payload),t,n,a,i)}}if(o)return i=i(e),o=a===""?"."+Ws(e,0):a,qp(i)?(n="",o!=null&&(n=o.replace(Gp,"$&/")+"/"),xi(i,t,n,"",function(c){return c})):i!=null&&(ac(i)&&(i=P1(i,n+(i.key==null||e&&e.key===i.key?"":(""+i.key).replace(Gp,"$&/")+"/")+o)),t.push(i)),1;o=0;var l=a===""?".":a+":";if(qp(e))for(var s=0;s<e.length;s++)a=e[s],r=l+Ws(a,s),o+=xi(a,t,n,r,i);else if(s=U1(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,r=l+Ws(a,s++),o+=xi(a,t,n,r,i);else if(r==="object"){if(typeof e.then=="function")return xi(V1(e),t,n,a,i);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return o}function qo(e,t,n){if(e==null)return e;var a=[],i=0;return xi(e,a,"","",function(r){return t.call(n,r,i++)}),a}function j1(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Yp=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Jp(e){var t=qe.T,n={};n.types=t!==null?t.types:null,qe.T=n;try{var a=e(),i=qe.S;i!==null&&i(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Js,Yp)}catch(r){Yp(r)}finally{t!==null&&n.types!==null&&(t.types=n.types),qe.T=t}}function $p(e){var t=qe.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Jp($p.bind(null,e))}var q1={map:qo,forEach:function(e,t,n){qo(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return qo(e,function(){t++}),t},toArray:function(e){return qo(e,function(t){return t})||[]},only:function(e){if(!ac(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ce.Activity=L1;ce.Children=q1;ce.Component=yi;ce.Fragment=E1;ce.Profiler=R1;ce.PureComponent=ec;ce.StrictMode=M1;ce.Suspense=_1;ce.ViewTransition=H1;ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=qe;ce.__COMPILER_RUNTIME={__proto__:null,c:function(e){return qe.H.useMemoCache(e)}};ce.addTransitionType=$p;ce.cache=function(e){return function(){return e.apply(null,arguments)}};ce.cacheSignal=function(){return null};ce.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Xp({},e.props),i=e.key;if(t!=null)for(r in t.key!==void 0&&(i=""+t.key),t)!Wp.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(a[r]=t[r]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];a.children=o}return nc(e.type,i,a)};ce.createContext=function(e){return e={$$typeof:z1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:D1,_context:e},e};ce.createElement=function(e,t,n){var a,i={},r=null;if(t!=null)for(a in t.key!==void 0&&(r=""+t.key),t)Wp.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(i[a]=t[a]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var l=Array(o),s=0;s<o;s++)l[s]=arguments[s+2];i.children=l}if(e&&e.defaultProps)for(a in o=e.defaultProps,o)i[a]===void 0&&(i[a]=o[a]);return nc(e,r,i)};ce.createRef=function(){return{current:null}};ce.forwardRef=function(e){return{$$typeof:O1,render:e}};ce.isValidElement=ac;ce.lazy=function(e){return{$$typeof:Qp,_payload:{_status:-1,_result:e},_init:j1}};ce.memo=function(e,t){return{$$typeof:B1,type:e,compare:t===void 0?null:t}};ce.startTransition=Jp;ce.unstable_useCacheRefresh=function(){return qe.H.useCacheRefresh()};ce.use=function(e){return qe.H.use(e)};ce.useActionState=function(e,t,n){return qe.H.useActionState(e,t,n)};ce.useCallback=function(e,t){return qe.H.useCallback(e,t)};ce.useContext=function(e){return qe.H.useContext(e)};ce.useDebugValue=function(){};ce.useDeferredValue=function(e,t){return qe.H.useDeferredValue(e,t)};ce.useEffect=function(e,t){return qe.H.useEffect(e,t)};ce.useEffectEvent=function(e){return qe.H.useEffectEvent(e)};ce.useId=function(){return qe.H.useId()};ce.useImperativeHandle=function(e,t,n){return qe.H.useImperativeHandle(e,t,n)};ce.useInsertionEffect=function(e,t){return qe.H.useInsertionEffect(e,t)};ce.useLayoutEffect=function(e,t){return qe.H.useLayoutEffect(e,t)};ce.useMemo=function(e,t){return qe.H.useMemo(e,t)};ce.useOptimistic=function(e,t){return qe.H.useOptimistic(e,t)};ce.useReducer=function(e,t,n){return qe.H.useReducer(e,t,n)};ce.useRef=function(e){return qe.H.useRef(e)};ce.useState=function(e){return qe.H.useState(e)};ce.useSyncExternalStore=function(e,t,n){return qe.H.useSyncExternalStore(e,t,n)};ce.useTransition=function(){return qe.H.useTransition()};ce.version="19.3.1"});var Nt=kn((x2,tf)=>{"use strict";tf.exports=ef()});var pf=kn(Fe=>{"use strict";function lc(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,i=e[a];if(0<Go(i,t))e[a]=t,e[n]=i,n=a;else break e}}function Sn(e){return e.length===0?null:e[0]}function Qo(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,i=e.length,r=i>>>1;a<r;){var o=2*(a+1)-1,l=e[o],s=o+1,c=e[s];if(0>Go(l,n))s<i&&0>Go(c,l)?(e[a]=c,e[s]=n,a=s):(e[a]=l,e[o]=n,a=o);else if(s<i&&0>Go(c,n))e[a]=c,e[s]=n,a=s;else break e}}return t}function Go(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Fe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(nf=performance,Fe.unstable_now=function(){return nf.now()}):(ic=Date,af=ic.now(),Fe.unstable_now=function(){return ic.now()-af});var nf,ic,af,qn=[],la=[],G1=1,$t=null,St=3,sc=!1,Mr=!1,Rr=!1,cc=!1,lf=typeof setTimeout=="function"?setTimeout:null,sf=typeof clearTimeout=="function"?clearTimeout:null,rf=typeof setImmediate<"u"?setImmediate:null;function Yo(e){for(var t=Sn(la);t!==null;){if(t.callback===null)Qo(la);else if(t.startTime<=e)Qo(la),t.sortIndex=t.expirationTime,lc(qn,t);else break;t=Sn(la)}}function uc(e){if(Rr=!1,Yo(e),!Mr)if(Sn(qn)!==null)Mr=!0,ki||(ki=!0,wi());else{var t=Sn(la);t!==null&&dc(uc,t.startTime-e)}}var ki=!1,Dr=-1,cf=5,uf=-1;function df(){return cc?!0:!(Fe.unstable_now()-uf<cf)}function rc(){if(cc=!1,ki){var e=Fe.unstable_now();uf=e;var t=!0;try{e:{Mr=!1,Rr&&(Rr=!1,sf(Dr),Dr=-1),sc=!0;var n=St;try{t:{for(Yo(e),$t=Sn(qn);$t!==null&&!($t.expirationTime>e&&df());){var a=$t.callback;if(typeof a=="function"){$t.callback=null,St=$t.priorityLevel;var i=a($t.expirationTime<=e);if(e=Fe.unstable_now(),typeof i=="function"){$t.callback=i,Yo(e),t=!0;break t}$t===Sn(qn)&&Qo(qn),Yo(e)}else Qo(qn);$t=Sn(qn)}if($t!==null)t=!0;else{var r=Sn(la);r!==null&&dc(uc,r.startTime-e),t=!1}}break e}finally{$t=null,St=n,sc=!1}t=void 0}}finally{t?wi():ki=!1}}}var wi;typeof rf=="function"?wi=function(){rf(rc)}:typeof MessageChannel<"u"?(oc=new MessageChannel,of=oc.port2,oc.port1.onmessage=rc,wi=function(){of.postMessage(null)}):wi=function(){lf(rc,0)};var oc,of;function dc(e,t){Dr=lf(function(){e(Fe.unstable_now())},t)}Fe.unstable_IdlePriority=5;Fe.unstable_ImmediatePriority=1;Fe.unstable_LowPriority=4;Fe.unstable_NormalPriority=3;Fe.unstable_Profiling=null;Fe.unstable_UserBlockingPriority=2;Fe.unstable_cancelCallback=function(e){e.callback=null};Fe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):cf=0<e?Math.floor(1e3/e):5};Fe.unstable_getCurrentPriorityLevel=function(){return St};Fe.unstable_next=function(e){switch(St){case 1:case 2:case 3:var t=3;break;default:t=St}var n=St;St=t;try{return e()}finally{St=n}};Fe.unstable_requestPaint=function(){cc=!0};Fe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=St;St=e;try{return t()}finally{St=n}};Fe.unstable_scheduleCallback=function(e,t,n){var a=Fe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=n+i,e={id:G1++,callback:t,priorityLevel:e,startTime:n,expirationTime:i,sortIndex:-1},n>a?(e.sortIndex=n,lc(la,e),Sn(qn)===null&&e===Sn(la)&&(Rr?(sf(Dr),Dr=-1):Rr=!0,dc(uc,n-a))):(e.sortIndex=i,lc(qn,e),Mr||sc||(Mr=!0,ki||(ki=!0,wi()))),e};Fe.unstable_shouldYield=df;Fe.unstable_wrapCallback=function(e){var t=St;return function(){var n=St;St=t;try{return e.apply(this,arguments)}finally{St=n}}}});var gf=kn((w2,ff)=>{"use strict";ff.exports=pf()});var vf=kn(Ct=>{"use strict";var Y1=Nt();function mf(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function sa(){}var Et={d:{f:sa,r:function(){throw Error(mf(522))},D:sa,C:sa,L:sa,m:sa,X:sa,S:sa,M:sa},p:0,findDOMNode:null},Q1=Symbol.for("react.portal"),F1=Symbol.for("react.recoverable"),hf=Symbol.for("react.optimistic_key");function X1(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Q1,key:a==null?null:a===hf?hf:""+a,children:e,containerInfo:t,implementation:n}}var zr=Y1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Fo(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Ct.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Et;Ct.browser=function(e){return{$$typeof:F1,_reason:e}};Ct.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(mf(299));return X1(e,t,null,n)};Ct.flushSync=function(e){var t=zr.T,n=Et.p;try{if(zr.T=null,Et.p=2,e)return e()}finally{zr.T=t,Et.p=n,Et.d.f()}};Ct.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Et.d.C(e,t))};Ct.prefetchDNS=function(e){typeof e=="string"&&Et.d.D(e)};Ct.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=Fo(n,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Et.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:i,fetchPriority:r}):n==="script"&&Et.d.X(e,{crossOrigin:a,integrity:i,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Ct.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Fo(t.as,t.crossOrigin);Et.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Et.d.M(e)};Ct.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=Fo(n,t.crossOrigin);Et.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Ct.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Fo(t.as,t.crossOrigin);Et.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Et.d.m(e)};Ct.requestFormReset=function(e){Et.d.r(e)};Ct.unstable_batchedUpdates=function(e,t){return e(t)};Ct.useFormState=function(e,t,n){return zr.H.useFormState(e,t,n)};Ct.useFormStatus=function(){return zr.H.useHostTransitionStatus()};Ct.version="19.3.1"});var yf=kn((S2,xf)=>{"use strict";function bf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bf)}catch(e){console.error(e)}}bf(),xf.exports=vf()});var ob=kn(Es=>{"use strict";var st=gf(),rh=Nt(),Z1=yf();function N(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function oh(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function yo(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function lh(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function sh(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function wf(e){if(yo(e)!==e)throw Error(N(188))}function K1(e){var t=e.alternate;if(!t){if(t=yo(e),t===null)throw Error(N(188));return t!==e?null:e}for(var n=e,a=t;;){var i=n.return;if(i===null)break;var r=i.alternate;if(r===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===n)return wf(i),e;if(r===a)return wf(i),t;r=r.sibling}throw Error(N(188))}if(n.return!==a.return)n=i,a=r;else{for(var o=!1,l=i.child;l;){if(l===n){o=!0,n=i,a=r;break}if(l===a){o=!0,a=i,n=r;break}l=l.sibling}if(!o){for(l=r.child;l;){if(l===n){o=!0,n=r,a=i;break}if(l===a){o=!0,a=r,n=i;break}l=l.sibling}if(!o)throw Error(N(189))}}if(n.alternate!==a)throw Error(N(190))}if(n.tag!==3)throw Error(N(188));return n.stateNode.current===n?e:t}function ch(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=ch(e),t!==null)return t;e=e.sibling}return null}function Ut(e,t,n,a,i,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,i,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Ut(e.child,t,n,a,i,r))return!0;e=e.sibling}return!1}function ci(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function kf(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function uh(e){var t=[null,null],n=ci(e);return n===null||dh(t,e,n.child,{foundSelf:!1}),t}function dh(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&dh(e,t,n.child,a))return!0;n=n.sibling}return!1}function lt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(N(559))}}var Mi=null,qc=null;function W1(e,t,n){return e===n?!0:e===t?(Mi=e,!0):!1}function J1(e,t,n){return e===n?(qc=e,!1):e===t?(qc!==null&&(Mi=e),!0):!1}function Sf(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Gc(e,t,n){for(var a=0,i=e;i;i=n(i))a++;i=0;for(var r=t;r;r=n(r))i++;for(;0<a-i;)e=n(e),a--;for(;0<i-a;)t=n(t),i--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ie=Object.assign,$1=Symbol.for("react.element"),Xo=Symbol.for("react.transitional.element"),Pr=Symbol.for("react.portal"),Ri=Symbol.for("react.fragment"),ph=Symbol.for("react.strict_mode"),Yc=Symbol.for("react.profiler"),fh=Symbol.for("react.consumer"),Mn=Symbol.for("react.context"),ed=Symbol.for("react.forward_ref"),Qc=Symbol.for("react.suspense"),Fc=Symbol.for("react.suspense_list"),td=Symbol.for("react.memo"),pa=Symbol.for("react.lazy");Symbol.for("react.scope");var Xc=Symbol.for("react.activity"),e0=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var t0=Symbol.for("react.memo_cache_sentinel"),Zc=Symbol.for("react.view_transition"),n0=Symbol.for("react.recoverable"),Cf=Symbol.iterator;function Or(e){return e===null||typeof e!="object"?null:(e=Cf&&e[Cf]||e["@@iterator"],typeof e=="function"?e:null)}var a0=Symbol.for("react.client.reference");function Kc(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===a0?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ri:return"Fragment";case Yc:return"Profiler";case ph:return"StrictMode";case Qc:return"Suspense";case Fc:return"SuspenseList";case Xc:return"Activity";case Zc:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Pr:return"Portal";case Mn:return e.displayName||"Context";case fh:return(e._context.displayName||"Context")+".Consumer";case ed:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case td:return t=e.displayName||null,t!==null?t:Kc(e.type)||"Memo";case pa:t=e._payload,e=e._init;try{return Kc(e(t))}catch{}}return null}var Ir=Array.isArray,le=rh.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ne=Z1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ka={pending:!1,data:null,method:null,action:null},Wc=[],Di=-1;function Ln(e){return{current:e}}function bt(e){0>Di||(e.current=Wc[Di],Wc[Di]=null,Di--)}function Qe(e,t){Di++,Wc[Di]=e.current,e.current=t}var On=Ln(null),ao=Ln(null),wa=Ln(null),_l=Ln(null);function Bl(e,t){switch(Qe(wa,t),Qe(ao,e),Qe(On,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Ug(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Ug(t),e=Bv(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}bt(On),Qe(On,e)}function Wi(){bt(On),bt(ao),bt(wa)}function Jc(e){var t=e.memoizedState;t!==null&&(lr._currentValue=t.memoizedState,Qe(_l,e)),t=On.current;var n=Bv(t,e.type);t!==n&&(Qe(ao,e),Qe(On,n))}function Ll(e){ao.current===e&&(bt(On),bt(ao)),_l.current===e&&(bt(_l),lr._currentValue=Ka)}var pc,Af;function ua(e){if(pc===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);pc=t&&t[1]||"",Af=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+pc+e+Af}var fc=!1;function gc(e,t){if(!e||fc)return"";fc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var u=function(){throw Error()};if(Object.defineProperty(u.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(u,[])}catch(x){var d=x}Reflect.construct(e,[],u)}else{try{u.call()}catch(x){d=x}u=!1;try{var f=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),u=!0,new e}finally{u&&(f!==void 0?Object.defineProperty(e.prototype,"props",f):delete e.prototype.props)}}}else{try{throw Error()}catch(x){d=x}(u=e())&&typeof u.catch=="function"&&u.catch(function(){})}}catch(x){if(x&&d&&typeof x.stack=="string")return[x.stack,d.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=a.DetermineComponentFrameRoot(),o=r[0],l=r[1];if(o&&l){var s=o.split(`
`),c=l.split(`
`);for(i=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;i<c.length&&!c[i].includes("DetermineComponentFrameRoot");)i++;if(a===s.length||i===c.length)for(a=s.length-1,i=c.length-1;1<=a&&0<=i&&s[a]!==c[i];)i--;for(;1<=a&&0<=i;a--,i--)if(s[a]!==c[i]){if(a!==1||i!==1)do if(a--,i--,0>i||s[a]!==c[i]){var p=`
`+s[a].replace(" at new "," at ");return e.displayName&&p.includes("<anonymous>")&&(p=p.replace("<anonymous>",e.displayName)),p}while(1<=a&&0<=i);break}}}finally{fc=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ua(n):""}function i0(e,t){switch(e.tag){case 26:case 27:case 5:return ua(e.type);case 16:return ua("Lazy");case 13:return e.child!==t&&t!==null?ua("Suspense Fallback"):ua("Suspense");case 19:return ua("SuspenseList");case 0:case 15:return gc(e.type,!1);case 11:return gc(e.type.render,!1);case 1:return gc(e.type,!0);case 31:return ua("Activity");case 30:return ua("ViewTransition");default:return""}}function Tf(e){try{var t="",n=null;do t+=i0(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var $c=Object.prototype.hasOwnProperty,nd=st.unstable_scheduleCallback,hc=st.unstable_cancelCallback,r0=st.unstable_shouldYield,o0=st.unstable_requestPaint,Qt=st.unstable_now,l0=st.unstable_getCurrentPriorityLevel,gh=st.unstable_ImmediatePriority,hh=st.unstable_UserBlockingPriority,Hl=st.unstable_NormalPriority,s0=st.unstable_LowPriority,mh=st.unstable_IdlePriority,c0=st.log,u0=st.unstable_setDisableYieldValue,wo=null,Ft=null;function ha(e){if(typeof c0=="function"&&u0(e),Ft&&typeof Ft.setStrictMode=="function")try{Ft.setStrictMode(wo,e)}catch{}}var Xt=Math.clz32?Math.clz32:f0,d0=Math.log,p0=Math.LN2;function f0(e){return e>>>=0,e===0?32:31-(d0(e)/p0|0)|0}var Zo=256,Ko=262144,Wo=4194304;function Ya(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function cs(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var i=0,r=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var l=a&134217727;return l!==0?(a=l&~r,a!==0?i=Ya(a):(o&=l,o!==0?i=Ya(o):n||(n=l&~e,n!==0&&(i=Ya(n))))):(l=a&~r,l!==0?i=Ya(l):o!==0?i=Ya(o):n||(n=a&~e,n!==0&&(i=Ya(n)))),i===0?0:t!==0&&t!==i&&(t&r)===0&&(r=i&-i,n=t&-t,r>=n||r===32&&(n&4194048)!==0)?t:i}function ko(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function vh(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Xt(n),i=1<<a;t|=e[a],n&=~i}return t}function g0(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bh(){var e=Wo;return Wo<<=1,(Wo&62914560)===0&&(Wo=4194304),e}function mc(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function So(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function h0(e,t,n,a,i,r){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,c=e.hiddenUpdates;for(n=o&~n;0<n;){var p=31-Xt(n),u=1<<p;l[p]=0,s[p]=-1;var d=c[p];if(d!==null)for(c[p]=null,p=0;p<d.length;p++){var f=d[p];f!==null&&(f.lane&=-536870913)}n&=~u}a!==0&&xh(e,a,0),r!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=r&~(o&~t))}function xh(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Xt(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function yh(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Xt(n),i=1<<a;i&t|e[a]&t&&(e[a]|=t),n&=~i}}function wh(e,t){var n=t&-t;return n=(n&42)!==0?1:ad(n),(n&(e.suspendedLanes|t))!==0?0:n}function ad(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function id(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function kh(){var e=Ne.p;return e!==0?e:(e=window.event,e===void 0?32:ab(e.type))}function Nf(e,t){var n=Ne.p;try{return Ne.p=e,t()}finally{Ne.p=n}}var na=Math.random().toString(36).slice(2),mt="__reactFiber$"+na,Pt="__reactProps$"+na,ur="__reactContainer$"+na,Ef="__reactEvents$"+na,m0="__reactListeners$"+na,v0="__reactHandles$"+na,Mf="__reactResources$"+na,Co="__reactMarker$"+na,Ul="__reactLoad$"+na;function us(e){delete e[mt],delete e[Pt],delete e[m0],delete e[v0]}function Xa(e){var t;if(t=e[mt])return t;for(var n=e.parentNode;n;){if(t=n[ur]||n[mt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Qg(e);e!==null;){if(n=e[mt])return n;e=Qg(e)}return t}e=n,n=e.parentNode}return null}function dr(e){if(e=e[mt]||e[ur]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Vr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(N(33))}function Vi(e){var t=e[Mf];return t||(t=e[Mf]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ft(e){e[Co]=!0}function Sh(e){e[Ul]=void 0}var Ch=new Set,Ah={};function ui(e,t){Ji(e,t),Ji(e+"Capture",t)}function Ji(e,t){for(Ah[e]=t,e=0;e<t.length;e++)Ch.add(t[e])}var b0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rf={},Df={};function x0(e){return $c.call(Df,e)?!0:$c.call(Rf,e)?!1:b0.test(e)?Df[e]=!0:(Rf[e]=!0,!1)}var Se=!1;function zf(){var e=Se;return Se=!1,e}function hl(e,t,n){if(x0(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Jo(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Gn(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function jt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Th(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function y0(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,r=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(o){n=""+o,r.call(this,o)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(o){n=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function eu(e){if(!e._valueTracker){var t=Th(e)?"checked":"value";e._valueTracker=y0(e,t,""+e[t])}}function Nh(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Th(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var w0=/[\n"\\]/g;function rn(e){return e.replace(w0,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function tu(e,t,n,a,i,r,o,l){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),t!=null?o==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+jt(t)):e.value!==""+jt(t)&&(e.value=""+jt(t)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),t!=null?o==="number"&&e.value==t?vc(e,jt(e.value)):vc(e,jt(t)):n!=null?vc(e,jt(n)):a!=null&&e.removeAttribute("value"),i==null&&r!=null&&(e.defaultChecked=!!r),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+jt(l):e.removeAttribute("name")}function Eh(e,t,n,a,i,r,o,l){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){eu(e);return}n=n!=null?""+jt(n):"",t=t!=null?""+jt(t):n,l||t===e.value||(e.value=t),e.defaultValue=t}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=l?e.checked:!!a,e.defaultChecked=!!a,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),eu(e)}function vc(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function ji(e,t,n,a){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&a&&(e[n].defaultSelected=!0)}else{for(n=""+jt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Mh(e,t,n){if(t!=null&&(t=""+jt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+jt(n):""}function Rh(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(N(92));if(Ir(a)){if(1<a.length)throw Error(N(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=jt(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),eu(e)}function $i(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var k0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Of(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||k0.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Dh(e,t,n){if(t!=null&&typeof t!="object")throw Error(N(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Se=!0);for(var i in t)a=t[i],t.hasOwnProperty(i)&&n[i]!==a&&(Of(e,i,a),Se=!0)}else for(var r in t)t.hasOwnProperty(r)&&Of(e,r,t[r])}function rd(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var S0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),C0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ml(e){return C0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Rn(){}var nu=null;function od(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var zi=null,qi=null;function _f(e){var t=dr(e);if(t&&(e=t.stateNode)){var n=e[Pt]||null;e:switch(e=t.stateNode,t.type){case"input":if(tu(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+rn(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var i=a[Pt]||null;if(!i)throw Error(N(90));tu(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&Nh(a)}break e;case"textarea":Mh(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&ji(e,!!n.multiple,t,!1)}}}var bc=!1;function zh(e,t,n){if(bc)return e(t,n);bc=!0;try{var a=e(t);return a}finally{if(bc=!1,(zi!==null||qi!==null)&&(Cs(),zi&&(t=zi,e=qi,qi=zi=null,_f(t),e)))for(t=0;t<e.length;t++)_f(e[t])}}function io(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Pt]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(N(231,t,typeof n));return n}var Kn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),au=!1;if(Kn)try{Si={},Object.defineProperty(Si,"passive",{get:function(){au=!0}}),window.addEventListener("test",Si,Si),window.removeEventListener("test",Si,Si)}catch{au=!1}var Si,ma=null,ld=null,vl=null;function Oh(){if(vl)return vl;var e,t=ld,n=t.length,a,i="value"in ma?ma.value:ma.textContent,r=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(a=1;a<=o&&t[n-a]===i[r-a];a++);return vl=i.slice(e,1<a?1-a:void 0)}function bl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function $o(){return!0}function Bf(){return!1}function zt(e){function t(n,a,i,r,o){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=r,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(r):r[l]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?$o:Bf,this.isPropagationStopped=Bf,this}return Ie(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=$o)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=$o)},persist:function(){},isPersistent:$o}),t}var La={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ds=zt(La),Ao=Ie({},La,{view:0,detail:0}),A0=zt(Ao),xc,yc,_r,ps=Ie({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sd,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==_r&&(_r&&e.type==="mousemove"?(xc=e.screenX-_r.screenX,yc=e.screenY-_r.screenY):yc=xc=0,_r=e),xc)},movementY:function(e){return"movementY"in e?e.movementY:yc}}),Lf=zt(ps),T0=Ie({},ps,{dataTransfer:0}),N0=zt(T0),E0=Ie({},Ao,{relatedTarget:0}),wc=zt(E0),M0=Ie({},La,{animationName:0,elapsedTime:0,pseudoElement:0}),R0=zt(M0),D0=Ie({},La,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),z0=zt(D0),O0=Ie({},La,{data:0}),Hf=zt(O0),_0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},B0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},L0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function H0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=L0[e])?!!t[e]:!1}function sd(){return H0}var U0=Ie({},Ao,{key:function(e){if(e.key){var t=_0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=bl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?B0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sd,charCode:function(e){return e.type==="keypress"?bl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?bl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),P0=zt(U0),I0=Ie({},ps,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Uf=zt(I0),V0=Ie({},La,{submitter:0}),j0=zt(V0),q0=Ie({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sd}),G0=zt(q0),Y0=Ie({},La,{propertyName:0,elapsedTime:0,pseudoElement:0}),Q0=zt(Y0),F0=Ie({},ps,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),X0=zt(F0),Z0=Ie({},La,{newState:0,oldState:0,source:0}),K0=zt(Z0),W0=[9,13,27,32],cd=Kn&&"CompositionEvent"in window,Gr=null;Kn&&"documentMode"in document&&(Gr=document.documentMode);var J0=Kn&&"TextEvent"in window&&!Gr,_h=Kn&&(!cd||Gr&&8<Gr&&11>=Gr),Pf=" ",If=!1;function Bh(e,t){switch(e){case"keyup":return W0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Lh(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Oi=!1;function $0(e,t){switch(e){case"compositionend":return Lh(t);case"keypress":return t.which!==32?null:(If=!0,Pf);case"textInput":return e=t.data,e===Pf&&If?null:e;default:return null}}function ex(e,t){if(Oi)return e==="compositionend"||!cd&&Bh(e,t)?(e=Oh(),vl=ld=ma=null,Oi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return _h&&t.locale!=="ko"?null:t.data;default:return null}}var tx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vf(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!tx[e.type]:t==="textarea"}function Hh(e,t,n,a){zi?qi?qi.push(a):qi=[a]:zi=a,t=os(t,"onChange"),0<t.length&&(n=new ds("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Yr=null,ro=null;function nx(e){zv(e,0)}function fs(e){var t=Vr(e);if(Nh(t))return e}function jf(e,t){if(e==="change")return t}var Uh=!1;Kn&&(Kn?(tl="oninput"in document,tl||(kc=document.createElement("div"),kc.setAttribute("oninput","return;"),tl=typeof kc.oninput=="function"),el=tl):el=!1,Uh=el&&(!document.documentMode||9<document.documentMode));var el,tl,kc;function qf(){Yr&&(Yr.detachEvent("onpropertychange",Ph),ro=Yr=null)}function Ph(e){if(e.propertyName==="value"&&fs(ro)){var t=[];Hh(t,ro,e,od(e)),zh(nx,t)}}function ax(e,t,n){e==="focusin"?(qf(),Yr=t,ro=n,Yr.attachEvent("onpropertychange",Ph)):e==="focusout"&&qf()}function ix(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return fs(ro)}function rx(e,t){if(e==="click")return fs(t)}function ox(e,t){if(e==="input"||e==="change")return fs(t)}function lx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Kt=typeof Object.is=="function"?Object.is:lx;function oo(e,t){if(Kt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!$c.call(t,i)||!Kt(e[i],t[i]))return!1}return!0}function iu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Gf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Yf(e,t){var n=Gf(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Gf(n)}}function Ih(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ih(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Vh(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=iu(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=iu(e.document)}return t}function ud(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var sx=Kn&&"documentMode"in document&&11>=document.documentMode,_i=null,ru=null,Qr=null,ou=!1;function Qf(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ou||_i==null||_i!==iu(a)||(a=_i,"selectionStart"in a&&ud(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Qr&&oo(Qr,a)||(Qr=a,a=os(ru,"onSelect"),0<a.length&&(t=new ds("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=_i)))}function qa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Bi={animationend:qa("Animation","AnimationEnd"),animationiteration:qa("Animation","AnimationIteration"),animationstart:qa("Animation","AnimationStart"),transitionrun:qa("Transition","TransitionRun"),transitionstart:qa("Transition","TransitionStart"),transitioncancel:qa("Transition","TransitionCancel"),transitionend:qa("Transition","TransitionEnd")},Sc={},jh={};Kn&&(jh=document.createElement("div").style,"AnimationEvent"in window||(delete Bi.animationend.animation,delete Bi.animationiteration.animation,delete Bi.animationstart.animation),"TransitionEvent"in window||delete Bi.transitionend.transition);function di(e){if(Sc[e])return Sc[e];if(!Bi[e])return e;var t=Bi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in jh)return Sc[e]=t[n];return e}var qh=di("animationend"),Gh=di("animationiteration"),Yh=di("animationstart"),cx=di("transitionrun"),ux=di("transitionstart"),dx=di("transitioncancel"),Qh=di("transitionend"),Fh=new Map,lu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");lu.push("scrollEnd");function vn(e,t){Fh.set(e,t),ui(t,[e])}var px=0;function Wn(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=mn.identifierPrefix;var n=px++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Ff(e){if(e==null||typeof e=="string")return e;var t=null,n=Ki;if(n!==null)for(var a=0;a<n.length;a++){var i=e[n[a]];if(i!=null){if(i==="none")return"none";t=t==null?i:t+(" "+i)}}return t??e.default}function aa(e,t){return e=Ff(e),t=Ff(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Pl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},tn=[],Li=0,dd=0;function gs(){for(var e=Li,t=dd=Li=0;t<e;){var n=tn[t];tn[t++]=null;var a=tn[t];tn[t++]=null;var i=tn[t];tn[t++]=null;var r=tn[t];if(tn[t++]=null,a!==null&&i!==null){var o=a.pending;o===null?i.next=i:(i.next=o.next,o.next=i),a.pending=i}r!==0&&Xh(n,i,r)}}function hs(e,t,n,a){tn[Li++]=e,tn[Li++]=t,tn[Li++]=n,tn[Li++]=a,dd|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function pd(e,t,n,a){return hs(e,t,n,a),Il(e)}function pi(e,t){return hs(e,null,null,t),Il(e)}function Xh(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var i=!1,r=e.return;r!==null;)r.childLanes|=n,a=r.alternate,a!==null&&(a.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(i=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,i&&t!==null&&(i=31-Xt(n),e=r.hiddenUpdates,a=e[i],a===null?e[i]=[t]:a.push(t),t.lane=n|536870912),r):null}function Il(e){if(50<no)throw no=0,El=null,Error(N(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Hi={};function fx(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Lt(e,t,n,a){return new fx(e,t,n,a)}function fd(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Xn(e,t){var n=e.alternate;return n===null?(n=Lt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Zh(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function xl(e,t,n,a,i,r){var o=0;if(a=e,typeof a=="function")fd(a)&&(o=1);else if(typeof a=="string")o=Py(e,n,On.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Xc:return e=Lt(31,n,t,i),e.elementType=Xc,e.lanes=r,e;case Ri:return Wa(n.children,i,r,t);case ph:o=8,i|=24;break;case Yc:return e=Lt(12,n,t,i|2),e.elementType=Yc,e.lanes=r,e;case Qc:return e=Lt(13,n,t,i),e.elementType=Qc,e.lanes=r,e;case Fc:return e=Lt(19,n,t,i),e.elementType=Fc,e.lanes=r,e;case e0:case Zc:return e=i|32,e=Lt(30,n,t,e),e.elementType=Zc,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Mn:o=10;break e;case fh:o=9;break e;case ed:o=11;break e;case td:o=14;break e;case pa:o=16,a=null;break e}o=29,n=Error(N(130,e===null?"null":typeof e,"")),a=null}return t=Lt(o,n,t,i),t.elementType=e,t.type=a,t.lanes=r,t}function Wa(e,t,n,a){return e=Lt(7,e,a,t),e.lanes=n,e}function Cc(e,t,n){return e=Lt(6,e,null,t),e.lanes=n,e}function Kh(e){var t=Lt(18,null,null,0);return t.stateNode=e,t}function Ac(e,t,n){return t=Lt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Xf=new WeakMap;function on(e,t){if(typeof e=="object"&&e!==null){var n=Xf.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Tf(t)},Xf.set(e,t),t)}return{value:e,source:t,stack:Tf(t)}}var Ui=[],Pi=0,Vl=null,lo=0,nn=[],an=0,Da=null,Dn=1,zn="";function Qn(e,t){Ui[Pi++]=lo,Ui[Pi++]=Vl,Vl=e,lo=t}function Wh(e,t,n){nn[an++]=Dn,nn[an++]=zn,nn[an++]=Da,Da=e;var a=Dn;e=zn;var i=32-Xt(a)-1;a&=~(1<<i),n+=1;var r=32-Xt(t)+i;if(30<r){var o=i-i%5;r=(a&(1<<o)-1).toString(32),a>>=o,i-=o,Dn=1<<32-Xt(t)+i|n<<i|a,zn=r+e}else Dn=1<<r|n<<i|a,zn=e}function ms(e){e.return!==null&&(Qn(e,1),Wh(e,1,0))}function gd(e){for(;e===Vl;)Vl=Ui[--Pi],Ui[Pi]=null,lo=Ui[--Pi],Ui[Pi]=null;for(;e===Da;)Da=nn[--an],nn[an]=null,zn=nn[--an],nn[an]=null,Dn=nn[--an],nn[an]=null}function Jh(e,t){nn[an++]=Dn,nn[an++]=zn,nn[an++]=Da,Dn=t.id,zn=t.overflow,Da=e}var gt=null,Ye=null,ge=!1,ka=null,ln=!1,su=Error(N(519));function za(e){var t=Error(N(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw so(on(t,e)),su}function Zf(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[mt]=e,t[Pt]=a,n){case"dialog":be("cancel",t),be("close",t);break;case"iframe":case"object":case"embed":be("load",t);break;case"video":case"audio":for(n=0;n<fo.length;n++)be(fo[n],t);break;case"source":be("error",t);break;case"img":case"image":case"link":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"input":be("invalid",t),Eh(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":be("invalid",t);break;case"textarea":be("invalid",t),Rh(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||_v(t.textContent,n)?(a.popover!=null&&(be("beforetoggle",t),be("toggle",t)),a.onScroll!=null&&be("scroll",t),a.onScrollEnd!=null&&be("scrollend",t),a.onClick!=null&&(t.onclick=Rn),t=!0):t=!1,t||za(e,!0)}function jl(e){for(gt=e.return;gt;)switch(gt.tag){case 5:case 31:case 13:ln=!1;return;case 27:case 3:ln=!0;return;default:gt=gt.return}}function Ci(e){if(e!==gt)return!1;if(!ge)return jl(e),ge=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Qu(e.type,e.memoizedProps)),n=!n),n&&Ye&&za(e),jl(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(N(317));Ye=Yg(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(N(317));Ye=Yg(e)}else t===27?(t=Ye,Ha(e.type)?(e=Ku,Ku=null,Ye=e):Ye=t):Ye=gt?sn(e.stateNode.nextSibling):null;return!0}function ti(){Ye=gt=null,ge=!1}function Tc(){var e=ka;return e!==null&&(_t===null?_t=e:_t.push.apply(_t,e),ka=null),e}function so(e){ka===null?ka=[e]:ka.push(e)}var cu=Ln(null),fi=null,Fn=null;function va(e,t,n){Qe(cu,t._currentValue),t._currentValue=n}function Zn(e){e._currentValue=cu.current,bt(cu)}function yl(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function uu(e,t,n,a){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var r=i.dependencies;if(r!==null){var o=i.child;r=r.firstContext;e:for(;r!==null;){var l=r;r=i;for(var s=0;s<t.length;s++)if(l.context===t[s]){r.lanes|=n,l=r.alternate,l!==null&&(l.lanes|=n),yl(r.return,n,e),a||(o=null);break e}r=l.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(N(341));o.lanes|=n,r=o.alternate,r!==null&&(r.lanes|=n),yl(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),yl(i.return,n,e),o=i.child,o=o!==null?o.sibling:null):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function ni(e,t,n,a){e=null;for(var i=t,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(N(387));if(o=o.memoizedProps,o!==null){var l=i.type;Kt(i.pendingProps.value,o.value)||(e!==null?e.push(l):e=[l])}}else if(i===_l.current){if(o=i.alternate,o===null)throw Error(N(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(lr):e=[lr])}i=i.return}return e!==null&&uu(t,e,n,a),t.flags|=262144,e!==null}function ql(e){for(e=e.firstContext;e!==null;){if(!Kt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ai(e){fi=e,Fn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function vt(e){return $h(fi,e)}function nl(e,t){return fi===null&&ai(e),$h(e,t)}function $h(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Fn===null){if(e===null)throw Error(N(308));Fn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Fn=Fn.next=t;return n}var gx=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},hx=st.unstable_scheduleCallback,mx=st.unstable_NormalPriority,it={$$typeof:Mn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function hd(){return{controller:new gx,data:new Map,refCount:0}}function To(e){e.refCount--,e.refCount===0&&hx(mx,function(){e.controller.abort()})}function Kf(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var jr=null;function vx(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Fr=null,du=0,ii=0,Gi=null;function bx(e,t){if(Fr===null){var n=Fr=[];du=0,ii=qd(),Gi={status:"pending",value:void 0,then:function(a){n.push(a)}}}return du++,t.then(Wf,Wf),t}function Wf(){if(--du===0&&(jr=null,Fr!==null)){Gi!==null&&(Gi.status="fulfilled");var e=Fr;Fr=null,ii=0,Gi=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function xx(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var i=0;i<n.length;i++)(0,n[i])(t)},function(i){for(a.status="rejected",a.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var Jf=le.S;le.S=function(e,t){if(vv=Qt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&bx(e,t),jr!==null)for(var n=ir;n!==null;)Kf(n,jr),n=n.next;if(n=e.types,n!==null){for(var a=ir;a!==null;)Kf(a,n),a=a.next;if(ii!==0){a=jr,a===null&&(a=jr=[]);for(var i=0;i<n.length;i++){var r=n[i];a.indexOf(r)===-1&&a.push(r)}}}Jf!==null&&Jf(e,t)};var Ja=Ln(null);function md(){var e=Ja.current;return e!==null?e:Pe.pooledCache}function wl(e,t){t===null?Qe(Ja,Ja.current):Qe(Ja,t.pool)}function em(){var e=md();return e===null?null:{parent:it._currentValue,pool:e}}var pr=Error(N(460)),vd=Error(N(474)),vs=Error(N(542)),Gl={then:function(){}};function $f(e){return e=e.status,e==="fulfilled"||e==="rejected"}function tm(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Rn,Rn),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,tg(e),e===void 0&&!("reason"in t)?Error(N(600)):e;default:if(typeof t.status=="string")t.then(Rn,Rn);else{if(e=Pe,e!==null&&100<e.shellSuspendCounter)throw Error(N(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=a}},function(a){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,tg(e),e}throw $a=t,pr}}function Qa(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?($a=n,pr):n}}var $a=null;function eg(){if($a===null)throw Error(N(459));var e=$a;return $a=null,e}function tg(e){if(e===pr||e===vs)throw Error(N(483))}var Yi=null,co=0;function al(e){var t=co;return co+=1,Yi===null&&(Yi=[]),tm(Yi,e,t)}function ca(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function il(e,t){throw t.$$typeof===$1?Error(N(525)):(e=Object.prototype.toString.call(t),Error(N(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function nm(e){function t(h,g){if(e){var m=h.deletions;m===null?(h.deletions=[g],h.flags|=16):m.push(g)}}function n(h,g){if(!e)return null;for(;g!==null;)t(h,g),g=g.sibling;return null}function a(h){for(var g=new Map;h!==null;)h.key===null?g.set(h.index,h):g.set(h.key,h),h=h.sibling;return g}function i(h,g){return h=Xn(h,g),h.index=0,h.sibling=null,h}function r(h,g,m){return h.index=m,e?(m=h.alternate,m!==null?(m=m.index,m<g?(h.flags|=2,g):m):(h.flags|=134217730,g)):(h.flags|=1048576,g)}function o(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function l(h,g,m,b){return g===null||g.tag!==6?(g=Cc(m,h.mode,b),g.return=h,g):(g=i(g,m),g.return=h,g)}function s(h,g,m,b){var w=m.type;return w===Ri?(h=p(h,g,m.props.children,b,m.key),ca(h,m),h):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===pa&&Qa(w)===g.type)?(g=i(g,m.props),ca(g,m),g.return=h,g):(g=xl(m.type,m.key,m.props,null,h.mode,b),ca(g,m),g.return=h,g)}function c(h,g,m,b){return g===null||g.tag!==4||g.stateNode.containerInfo!==m.containerInfo||g.stateNode.implementation!==m.implementation?(g=Ac(m,h.mode,b),g.return=h,g):(g=i(g,m.children||[]),g.return=h,g)}function p(h,g,m,b,w){return g===null||g.tag!==7?(g=Wa(m,h.mode,b,w),g.return=h,g):(g=i(g,m),g.return=h,g)}function u(h,g,m){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=Cc(""+g,h.mode,m),g.return=h,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Xo:return m=xl(g.type,g.key,g.props,null,h.mode,m),ca(m,g),m.return=h,m;case Pr:return g=Ac(g,h.mode,m),g.return=h,g;case pa:return g=Qa(g),u(h,g,m)}if(Ir(g)||Or(g))return g=Wa(g,h.mode,m,null),g.return=h,g;if(typeof g.then=="function")return u(h,al(g),m);if(g.$$typeof===Mn)return u(h,nl(h,g),m);il(h,g)}return null}function d(h,g,m,b){var w=g!==null?g.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return w!==null?null:l(h,g,""+m,b);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Xo:return m.key===w?s(h,g,m,b):null;case Pr:return m.key===w?c(h,g,m,b):null;case pa:return m=Qa(m),d(h,g,m,b)}if(Ir(m)||Or(m))return w!==null?null:p(h,g,m,b,null);if(typeof m.then=="function")return d(h,g,al(m),b);if(m.$$typeof===Mn)return d(h,g,nl(h,m),b);il(h,m)}return null}function f(h,g,m,b,w){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return h=h.get(m)||null,l(g,h,""+b,w);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Xo:return h=h.get(b.key===null?m:b.key)||null,s(g,h,b,w);case Pr:return h=h.get(b.key===null?m:b.key)||null,c(g,h,b,w);case pa:return b=Qa(b),f(h,g,m,b,w)}if(Ir(b)||Or(b))return h=h.get(m)||null,p(g,h,b,w,null);if(typeof b.then=="function")return f(h,g,m,al(b),w);if(b.$$typeof===Mn)return f(h,g,m,nl(g,b),w);il(g,b)}return null}function x(h,g,m,b){for(var w=null,T=null,M=g,R=g=0,I=null;M!==null&&R<m.length;R++){M.index>R?(I=M,M=null):I=M.sibling;var U=d(h,M,m[R],b);if(U===null){M===null&&(M=I);break}e&&M&&U.alternate===null&&t(h,M),g=r(U,g,R),T===null?w=U:T.sibling=U,T=U,M=I}if(R===m.length)return n(h,M),ge&&Qn(h,R),w;if(M===null){for(;R<m.length;R++)M=u(h,m[R],b),M!==null&&(g=r(M,g,R),T===null?w=M:T.sibling=M,T=M);return ge&&Qn(h,R),w}for(M=a(M);R<m.length;R++)I=f(M,h,R,m[R],b),I!==null&&(e&&(U=I.alternate,U!==null&&M.delete(U.key===null?R:U.key)),g=r(I,g,R),T===null?w=I:T.sibling=I,T=I);return e&&M.forEach(function(ie){return t(h,ie)}),ge&&Qn(h,R),w}function y(h,g,m,b){if(m==null)throw Error(N(151));for(var w=null,T=null,M=g,R=g=0,I=null,U=m.next();M!==null&&!U.done;R++,U=m.next()){M.index>R?(I=M,M=null):I=M.sibling;var ie=d(h,M,U.value,b);if(ie===null){M===null&&(M=I);break}e&&M&&ie.alternate===null&&t(h,M),g=r(ie,g,R),T===null?w=ie:T.sibling=ie,T=ie,M=I}if(U.done)return n(h,M),ge&&Qn(h,R),w;if(M===null){for(;!U.done;R++,U=m.next())U=u(h,U.value,b),U!==null&&(g=r(U,g,R),T===null?w=U:T.sibling=U,T=U);return ge&&Qn(h,R),w}for(M=a(M);!U.done;R++,U=m.next())U=f(M,h,R,U.value,b),U!==null&&(e&&(I=U.alternate,I!==null&&M.delete(I.key===null?R:I.key)),g=r(U,g,R),T===null?w=U:T.sibling=U,T=U);return e&&M.forEach(function(Y){return t(h,Y)}),ge&&Qn(h,R),w}function C(h,g,m,b){if(typeof m=="object"&&m!==null&&m.type===Ri&&m.key===null&&m.props.ref===void 0&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Xo:e:{for(var w=m.key;g!==null;){if(g.key===w){if(w=m.type,w===Ri){if(g.tag===7){n(h,g.sibling),b=i(g,m.props.children),ca(b,m),b.return=h,h=b;break e}}else if(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===pa&&Qa(w)===g.type){n(h,g.sibling),b=i(g,m.props),ca(b,m),b.return=h,h=b;break e}n(h,g);break}else t(h,g);g=g.sibling}m.type===Ri?(b=Wa(m.props.children,h.mode,b,m.key),ca(b,m),b.return=h,h=b):(b=xl(m.type,m.key,m.props,null,h.mode,b),ca(b,m),b.return=h,h=b)}return o(h);case Pr:e:{for(w=m.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===m.containerInfo&&g.stateNode.implementation===m.implementation){n(h,g.sibling),b=i(g,m.children||[]),b.return=h,h=b;break e}else{n(h,g);break}else t(h,g);g=g.sibling}b=Ac(m,h.mode,b),b.return=h,h=b}return o(h);case pa:return m=Qa(m),C(h,g,m,b)}if(Ir(m))return x(h,g,m,b);if(Or(m)){if(w=Or(m),typeof w!="function")throw Error(N(150));return m=w.call(m),y(h,g,m,b)}if(typeof m.then=="function")return C(h,g,al(m),b);if(m.$$typeof===Mn)return C(h,g,nl(h,m),b);il(h,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,g!==null&&g.tag===6?(n(h,g.sibling),b=i(g,m),b.return=h,h=b):(n(h,g),b=Cc(m,h.mode,b),b.return=h,h=b),o(h)):n(h,g)}return function(h,g,m,b){try{co=0;var w=C(h,g,m,b);return Yi=null,w}catch(M){if(M===pr||M===vs)throw M;var T=Lt(29,M,null,h.mode);return T.lanes=b,T.return=h,T}finally{}}}var ri=nm(!0),am=nm(!1),fa=!1;function bd(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function pu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Sa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ca(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Te&2)!==0){var i=a.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),a.pending=t,t=Il(e),Xh(e,null,n),t}return hs(e,a,t,n),Il(e)}function Xr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,yh(e,n)}}function Nc(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?i=r=o:r=r.next=o,n=n.next}while(n!==null);r===null?i=r=t:r=r.next=t}else i=r=t;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var fu=!1;function Zr(){if(fu){var e=Gi;if(e!==null)throw e}}function Kr(e,t,n,a){fu=!1;var i=e.updateQueue;fa=!1;var r=i.firstBaseUpdate,o=i.lastBaseUpdate,l=i.shared.pending;if(l!==null){i.shared.pending=null;var s=l,c=s.next;s.next=null,o===null?r=c:o.next=c,o=s;var p=e.alternate;p!==null&&(p=p.updateQueue,l=p.lastBaseUpdate,l!==o&&(l===null?p.firstBaseUpdate=c:l.next=c,p.lastBaseUpdate=s))}if(r!==null){var u=i.baseState;o=0,p=c=s=null,l=r;do{var d=l.lane&-536870913,f=d!==l.lane;if(f?(ye&d)===d:(a&d)===d){d!==0&&d===ii&&(fu=!0),p!==null&&(p=p.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var x=e,y=l;d=t;var C=n;switch(y.tag){case 1:if(x=y.payload,typeof x=="function"){u=x.call(C,u,d);break e}u=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=y.payload,d=typeof x=="function"?x.call(C,u,d):x,d==null)break e;u=Ie({},u,d);break e;case 2:fa=!0}}d=l.callback,d!==null&&(e.flags|=64,f&&(e.flags|=8192),f=i.callbacks,f===null?i.callbacks=[d]:f.push(d))}else f={lane:d,tag:l.tag,payload:l.payload,callback:l.callback,next:null},p===null?(c=p=f,s=u):p=p.next=f,o|=d;if(l=l.next,l===null){if(l=i.shared.pending,l===null)break;f=l,l=f.next,f.next=null,i.lastBaseUpdate=f,i.shared.pending=null}}while(!0);p===null&&(s=u),i.baseState=s,i.firstBaseUpdate=c,i.lastBaseUpdate=p,r===null&&(i.shared.lanes=0),Ba|=o,e.lanes=o,e.memoizedState=u}}function im(e,t){if(typeof e!="function")throw Error(N(191,e));e.call(t)}function rm(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)im(n[e],t)}var Oa=Ln(null),Yl=Ln(0);function ng(e,t){e=ta,Qe(Yl,e),Qe(Oa,t),ta=e|t.baseLanes}function gu(){Qe(Yl,ta),Qe(Oa,Oa.current)}function xd(){ta=Yl.current,bt(Oa),bt(Yl)}var wt=Ln(null),At=null;function Aa(e){var t=e.alternate;Qe(xt,xt.current&1),Qe(wt,e),At===null&&(t===null||Oa.current!==null||t.memoizedState!==null)&&(At=e)}function hu(e){Qe(xt,xt.current),Qe(wt,e),At===null&&(At=e)}function om(e){e.tag===22?(Qe(xt,xt.current),Qe(wt,e),At===null&&(At=e)):Ta()}function Ta(){Qe(xt,xt.current),Qe(wt,wt.current)}function qt(e){bt(wt),At===e&&(At=null),bt(xt)}var xt=Ln(0);function uo(e,t){Qe(wt,wt.current),Qe(xt,t)}function yd(e){bt(xt),bt(wt),At===e&&(At=null)}function Ql(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Zu(n)||Fd(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Jn=0,de=null,Le=null,at=null,Fl=!1,Qi=!1,oi=!1,Xl=0,po=0,Fi=null,yx=0;function We(){throw Error(N(321))}function wd(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Kt(e[n],t[n]))return!1;return!0}function kd(e,t,n,a,i,r){return Jn=r,de=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,le.H=e===null||e.memoizedState===null?Hm:Um,oi=!1,r=n(a,i),oi=!1,Qi&&(r=sm(t,n,a,i)),lm(e),r}function lm(e){le.H=Zl;var t=Le!==null&&Le.next!==null;if(Jn=0,at=Le=de=null,Fl=!1,po=0,Fi=null,t)throw Error(N(300));e===null||rt||(e=e.dependencies,e!==null&&ql(e)&&(rt=!0))}function sm(e,t,n,a){de=e;var i=0;do{if(Qi&&(Fi=null),po=0,Qi=!1,25<=i)throw Error(N(301));if(i+=1,at=Le=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}le.H=Ex,r=t(n,a)}while(Qi);return r}function wx(){var e=le.H,t=e.useState()[0];return t=typeof t.then=="function"?No(t):t,e=e.useState()[0],(Le!==null?Le.memoizedState:null)!==e&&(de.flags|=1024),t}function Sd(){var e=Xl!==0;return Xl=0,e}function Cd(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Ad(e){if(Fl){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Fl=!1}Jn=0,at=Le=de=null,Qi=!1,po=Xl=0,Fi=null}function Dt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return at===null?de.memoizedState=at=e:at=at.next=e,at}function tt(){if(Le===null){var e=de.alternate;e=e!==null?e.memoizedState:null}else e=Le.next;var t=at===null?de.memoizedState:at.next;if(t!==null)at=t,Le=e;else{if(e===null)throw de.alternate===null?Error(N(467)):Error(N(310));Le=e,e={memoizedState:Le.memoizedState,baseState:Le.baseState,baseQueue:Le.baseQueue,queue:Le.queue,next:null},at===null?de.memoizedState=at=e:at=at.next=e}return at}function bs(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function No(e){var t=po;return po+=1,Fi===null&&(Fi=[]),e=tm(Fi,e,t),t=de,(at===null?t.memoizedState:at.next)===null&&(t=t.alternate,le.H=t===null||t.memoizedState===null?Hm:Um),e}function xs(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return No(e);if(e.$$typeof===n0)return;if(e.$$typeof===Mn)return vt(e)}throw Error(N(438,String(e)))}function Td(e){var t=null,n=de.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=de.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=bs(),de.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=t0;return t.index++,n}function $n(e,t){return typeof t=="function"?t(e):t}function kl(e){var t=tt();return Nd(t,Le,e)}function Nd(e,t,n){var a=e.queue;if(a===null)throw Error(N(311));a.lastRenderedReducer=n;var i=e.baseQueue,r=a.pending;if(r!==null){if(i!==null){var o=i.next;i.next=r.next,r.next=o}t.baseQueue=i=r,a.pending=null}if(r=e.baseState,i===null)e.memoizedState=r;else{t=i.next;var l=o=null,s=null,c=t,p=!1;do{var u=c.lane&-536870913;if(u!==c.lane?(ye&u)===u:(Jn&u)===u){var d=c.revertLane;if(d===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),u===ii&&(p=!0);else if((Jn&d)===d){c=c.next,d===ii&&(p=!0);continue}else u={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(l=s=u,o=r):s=s.next=u,de.lanes|=d,Ba|=d;u=c.action,oi&&n(r,u),r=c.hasEagerState?c.eagerState:n(r,u)}else d={lane:u,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(l=s=d,o=r):s=s.next=d,de.lanes|=u,Ba|=u;c=c.next}while(c!==null&&c!==t);if(s===null?o=r:s.next=l,!Kt(r,e.memoizedState)&&(rt=!0,p&&(n=Gi,n!==null)))throw n;e.memoizedState=r,e.baseState=o,e.baseQueue=s,a.lastRenderedState=r}return i===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Ec(e){var t=tt(),n=t.queue;if(n===null)throw Error(N(311));n.lastRenderedReducer=e;var a=n.dispatch,i=n.pending,r=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do r=e(r,o.action),o=o.next;while(o!==i);Kt(r,t.memoizedState)||(rt=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),n.lastRenderedState=r}return[r,a]}function cm(e,t,n){var a=de,i=tt(),r=ge;if(r){if(n===void 0)throw Error(N(407));n=n()}else n=t();var o=!Kt((Le||i).memoizedState,n);if(o&&(i.memoizedState=n,rt=!0),i=i.queue,Ed(pm.bind(null,a,i,e),[e]),e=i.getSnapshot!==t||o||at!==null&&(at.memoizedState.tag&1)!==0,er(e?9:8,{destroy:void 0},dm.bind(null,a,i,n,t),null),e){if(a.flags|=2048,Pe===null)throw Error(N(349));r||(Jn&127)!==0||um(a,t,n)}return n}function um(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=de.updateQueue,t===null?(t=bs(),de.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function dm(e,t,n,a){t.value=n,t.getSnapshot=a,fm(t)&&gm(e)}function pm(e,t,n){return n(function(){fm(t)&&gm(e)})}function fm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Kt(e,n)}catch{return!0}}function gm(e){var t=pi(e,2);t!==null&&Ht(t,e,2)}function mu(e){var t=Dt();if(typeof e=="function"){var n=e;if(e=n(),oi){ha(!0);try{n()}finally{ha(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$n,lastRenderedState:e},t}function hm(e,t,n,a){return e.baseState=n,Nd(e,Le,typeof a=="function"?a:$n)}function kx(e,t,n,a,i){if(ws(e))throw Error(N(485));if(e=t.action,e!==null){var r={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){r.listeners.push(o)}};le.T!==null?n(!0):r.isTransition=!1,a(r),n=t.pending,n===null?(r.next=t.pending=r,mm(t,r)):(r.next=n.next,t.pending=n.next=r)}}function mm(e,t){var n=t.action,a=t.payload,i=e.state;if(t.isTransition){var r=le.T,o={};o.types=r!==null?r.types:null,le.T=o;try{var l=n(i,a),s=le.S;s!==null&&s(o,l),ag(e,t,l)}catch(c){vu(e,t,c)}finally{r!==null&&o.types!==null&&(r.types=o.types),le.T=r}}else try{r=n(i,a),ag(e,t,r)}catch(c){vu(e,t,c)}}function ag(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){ig(e,t,a)},function(a){return vu(e,t,a)}):ig(e,t,n)}function ig(e,t,n){t.status="fulfilled",t.value=n,vm(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,mm(e,n)))}function vu(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,vm(t),t=t.next;while(t!==a)}e.action=null}function vm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function bm(e,t){return t}function rg(e,t){if(ge){var n=Pe.formState;if(n!==null){e:{var a=de;if(ge){if(Ye){t:{for(var i=Ye,r=ln;i.nodeType!==8;){if(!r){i=null;break t}if(i=sn(i.nextSibling),i===null){i=null;break t}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){Ye=sn(i.nextSibling),a=i.data==="F!";break e}}za(a)}a=!1}a&&(t=n[0])}}return n=Dt(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bm,lastRenderedState:t},n.queue=a,n=_m.bind(null,de,a),a.dispatch=n,a=mu(!1),r=zd.bind(null,de,!1,a.queue),a=Dt(),i={state:t,dispatch:null,action:e,pending:null},a.queue=i,n=kx.bind(null,de,i,r,n),i.dispatch=n,a.memoizedState=e,[t,n,!1]}function og(e){var t=tt();return xm(t,Le,e)}function xm(e,t,n){if(t=Nd(e,t,bm)[0],e=kl($n)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=No(t)}catch(o){throw o===pr?vs:o}else a=t;t=tt();var i=t.queue,r=i.dispatch;return n!==t.memoizedState&&(de.flags|=2048,er(9,{destroy:void 0},Sx.bind(null,i,n),null)),[a,r,e]}function Sx(e,t){e.action=t}function lg(e){var t=tt(),n=Le;if(n!==null)return xm(t,n,e);tt(),t=t.memoizedState,n=tt();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function er(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=de.updateQueue,t===null&&(t=bs(),de.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function ym(){return tt().memoizedState}function Sl(e,t,n,a){var i=Dt();de.flags|=e,i.memoizedState=er(1|t,{destroy:void 0},n,a===void 0?null:a)}function ys(e,t,n,a){var i=tt();a=a===void 0?null:a;var r=i.memoizedState.inst;Le!==null&&a!==null&&wd(a,Le.memoizedState.deps)?i.memoizedState=er(t,r,n,a):(de.flags|=e,i.memoizedState=er(1|t,r,n,a))}function sg(e,t){Sl(8390656,8,e,t)}function Ed(e,t){ys(2048,8,e,t)}function Cx(e){de.flags|=4;var t=de.updateQueue;if(t===null)t=bs(),de.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function wm(e){var t=tt().memoizedState;return Cx({ref:t,nextImpl:e}),function(){if((Te&2)!==0)throw Error(N(440));return t.impl.apply(void 0,arguments)}}function km(e,t){return ys(4,2,e,t)}function Sm(e,t){return ys(4,4,e,t)}function Cm(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Am(e,t,n){n=n!=null?n.concat([e]):null,ys(4,4,Cm.bind(null,t,e),n)}function Md(){}function Tm(e,t){var n=tt();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&wd(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Nm(e,t){var n=tt();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&wd(t,a[1]))return a[0];if(a=e(),oi){ha(!0);try{e()}finally{ha(!1)}}return n.memoizedState=[a,t],a}function Rd(e,t,n){return n===void 0||(Jn&1073741824)!==0&&(ye&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=xv(),de.lanes|=e,Ba|=e,n)}function Em(e,t,n,a){return Kt(n,t)?n:Oa.current!==null?(e=Rd(e,n,a),Kt(e,t)||(rt=!0),e):(Jn&106)===0||(Jn&1073741824)!==0&&(ye&261930)===0?(rt=!0,e.memoizedState=n):(e=xv(),de.lanes|=e,Ba|=e,t)}function Mm(e,t,n,a,i){var r=Ne.p;Ne.p=r!==0&&8>r?r:8;var o=le.T,l={};l.types=o!==null?o.types:null,le.T=l,zd(e,!1,t,n);try{var s=i(),c=le.S;if(c!==null&&c(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var p=xx(s,a);Wr(e,t,p,Zt(e))}else Wr(e,t,a,Zt(e))}catch(u){Wr(e,t,{then:function(){},status:"rejected",reason:u},Zt())}finally{Ne.p=r,o!==null&&l.types!==null&&(o.types=l.types),le.T=o}}function Ax(){}function bu(e,t,n,a){if(e.tag!==5)throw Error(N(476));var i=Rm(e).queue;Mm(e,i,t,Ka,n===null?Ax:function(){return Dm(e),n(a)})}function Rm(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ka,baseState:Ka,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$n,lastRenderedState:Ka},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$n,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Dm(e){var t=Rm(e);t.next===null&&(t=e.alternate.memoizedState),Wr(e,t.next.queue,{},Zt())}function Dd(){return vt(lr)}function zm(){return tt().memoizedState}function Om(){return tt().memoizedState}function Tx(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Zt();e=Sa(n);var a=Ca(t,e,n);a!==null&&(Ht(a,t,n),Xr(a,t,n)),t={cache:hd()},e.payload=t;return}t=t.return}}function Nx(e,t,n){var a=Zt();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ws(e)?Bm(t,n):(n=pd(e,t,n,a),n!==null&&(Ht(n,e,a),Lm(n,t,a)))}function _m(e,t,n){var a=Zt();Wr(e,t,n,a)}function Wr(e,t,n,a){var i={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(ws(e))Bm(t,i);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var o=t.lastRenderedState,l=r(o,n);if(i.hasEagerState=!0,i.eagerState=l,Kt(l,o))return hs(e,t,i,0),Pe===null&&gs(),!1}catch{}finally{}if(n=pd(e,t,i,a),n!==null)return Ht(n,e,a),Lm(n,t,a),!0}return!1}function zd(e,t,n,a){if(a={lane:2,revertLane:qd(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ws(e)){if(t)throw Error(N(479))}else t=pd(e,n,a,2),t!==null&&Ht(t,e,2)}function ws(e){var t=e.alternate;return e===de||t!==null&&t===de}function Bm(e,t){Qi=Fl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Lm(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,yh(e,n)}}var Zl={readContext:vt,use:xs,useCallback:We,useContext:We,useEffect:We,useImperativeHandle:We,useLayoutEffect:We,useInsertionEffect:We,useMemo:We,useReducer:We,useRef:We,useState:We,useDebugValue:We,useDeferredValue:We,useTransition:We,useSyncExternalStore:We,useId:We,useHostTransitionStatus:We,useFormState:We,useActionState:We,useOptimistic:We,useMemoCache:We,useCacheRefresh:We,useEffectEvent:We},Hm={readContext:vt,use:xs,useCallback:function(e,t){return Dt().memoizedState=[e,t===void 0?null:t],e},useContext:vt,useEffect:sg,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Sl(4194308,4,Cm.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Sl(4194308,4,e,t)},useInsertionEffect:function(e,t){Sl(4,2,e,t)},useMemo:function(e,t){var n=Dt();t=t===void 0?null:t;var a=e();if(oi){ha(!0);try{e()}finally{ha(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=Dt();if(n!==void 0){var i=n(t);if(oi){ha(!0);try{n(t)}finally{ha(!1)}}}else i=t;return a.memoizedState=a.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},a.queue=e,e=e.dispatch=Nx.bind(null,de,e),[a.memoizedState,e]},useRef:function(e){var t=Dt();return e={current:e},t.memoizedState=e},useState:function(e){e=mu(e);var t=e.queue,n=_m.bind(null,de,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Md,useDeferredValue:function(e,t){var n=Dt();return Rd(n,e,t)},useTransition:function(){var e=mu(!1);return e=Mm.bind(null,de,e.queue,!0,!1),Dt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=de,i=Dt();if(ge){if(n===void 0)throw Error(N(407));n=n()}else{if(n=t(),Pe===null)throw Error(N(349));(ye&127)!==0||um(a,t,n)}i.memoizedState=n;var r={value:n,getSnapshot:t};return i.queue=r,sg(pm.bind(null,a,r,e),[e]),a.flags|=2048,er(9,{destroy:void 0},dm.bind(null,a,r,n,t),null),n},useId:function(){var e=Dt(),t=Pe.identifierPrefix;if(ge){var n=zn,a=Dn;n=(a&~(1<<32-Xt(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Xl++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=yx++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Dd,useFormState:rg,useActionState:rg,useOptimistic:function(e){var t=Dt();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=zd.bind(null,de,!0,n),n.dispatch=t,[e,t]},useMemoCache:Td,useCacheRefresh:function(){return Dt().memoizedState=Tx.bind(null,de)},useEffectEvent:function(e){var t=Dt(),n={impl:e};return t.memoizedState=n,function(){if((Te&2)!==0)throw Error(N(440));return n.impl.apply(void 0,arguments)}}},Um={readContext:vt,use:xs,useCallback:Tm,useContext:vt,useEffect:Ed,useImperativeHandle:Am,useInsertionEffect:km,useLayoutEffect:Sm,useMemo:Nm,useReducer:kl,useRef:ym,useState:function(){return kl($n)},useDebugValue:Md,useDeferredValue:function(e,t){var n=tt();return Em(n,Le.memoizedState,e,t)},useTransition:function(){var e=kl($n)[0],t=tt().memoizedState;return[typeof e=="boolean"?e:No(e),t]},useSyncExternalStore:cm,useId:zm,useHostTransitionStatus:Dd,useFormState:og,useActionState:og,useOptimistic:function(e,t){var n=tt();return hm(n,Le,e,t)},useMemoCache:Td,useCacheRefresh:Om,useEffectEvent:wm},Ex={readContext:vt,use:xs,useCallback:Tm,useContext:vt,useEffect:Ed,useImperativeHandle:Am,useInsertionEffect:km,useLayoutEffect:Sm,useMemo:Nm,useReducer:Ec,useRef:ym,useState:function(){return Ec($n)},useDebugValue:Md,useDeferredValue:function(e,t){var n=tt();return Le===null?Rd(n,e,t):Em(n,Le.memoizedState,e,t)},useTransition:function(){var e=Ec($n)[0],t=tt().memoizedState;return[typeof e=="boolean"?e:No(e),t]},useSyncExternalStore:cm,useId:zm,useHostTransitionStatus:Dd,useFormState:lg,useActionState:lg,useOptimistic:function(e,t){var n=tt();return Le!==null?hm(n,Le,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Td,useCacheRefresh:Om,useEffectEvent:wm};function Mc(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:Ie({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var xu={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Zt(),i=Sa(a);i.payload=t,n!=null&&(i.callback=n),t=Ca(e,i,a),t!==null&&(Ht(t,e,a),Xr(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Zt(),i=Sa(a);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Ca(e,i,a),t!==null&&(Ht(t,e,a),Xr(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Zt(),a=Sa(n);a.tag=2,t!=null&&(a.callback=t),t=Ca(e,a,n),t!==null&&(Ht(t,e,n),Xr(t,e,n))}};function cg(e,t,n,a,i,r,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,r,o):t.prototype&&t.prototype.isPureReactComponent?!oo(n,a)||!oo(i,r):!0}function ug(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&xu.enqueueReplaceState(t,t.state,null)}function li(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=Ie({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}function Pm(e){Pl(e)}function Im(e){console.error(e)}function Vm(e){Pl(e)}function Kl(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function dg(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function yu(e,t,n){return n=Sa(n),n.tag=3,n.payload={element:null},n.callback=function(){Kl(e,t)},n}function jm(e){return e=Sa(e),e.tag=3,e}function qm(e,t,n,a){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=a.value;e.payload=function(){return i(r)},e.callback=function(){dg(t,n,a)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){dg(t,n,a),typeof i!="function"&&(Na===null?Na=new Set([this]):Na.add(this));var l=a.stack;this.componentDidCatch(a.value,{componentStack:l!==null?l:""})})}function Mx(e,t,n,a,i){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&ni(t,n,i,!0),n=wt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return At===null?is():n.alternate===null&&Je===0&&(Je=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===Gl?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Lc(e,a,i)),!1;case 22:return n.flags|=65536,a===Gl?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Lc(e,a,i)),!1}throw Error(N(435,n.tag))}return Lc(e,a,i),is(),!1}if(ge)return t=wt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,a!==su&&(e=Error(N(422),{cause:a}),so(on(e,n)))):(a!==su&&(t=Error(N(423),{cause:a}),so(on(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,a=on(a,n),i=yu(e.stateNode,a,i),Nc(e,i),Je!==4&&(Je=2)),!1;var r=Error(N(520),{cause:a});if(r=on(r,n),to===null?to=[r]:to.push(r),Je!==4&&(Je=2),t===null)return!0;a=on(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=yu(n.stateNode,a,e),Nc(n,e),!1;case 1:if(t=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Na===null||!Na.has(r))))return n.flags|=65536,i&=-i,n.lanes|=i,i=jm(i),qm(i,e,n,a),Nc(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Od=Error(N(461)),rt=!1;function ot(e,t,n,a){t.child=e===null?am(t,null,n,a):ri(t,e.child,n,a)}function pg(e,t,n,a,i){n=n.render;var r=t.ref;if("ref"in a){var o={};for(var l in a)l!=="ref"&&(o[l]=a[l])}else o=a;return ai(t),a=kd(e,t,n,o,r,i),l=Sd(),e!==null&&!rt?(Cd(e,t,i),ea(e,t,i)):(ge&&l&&ms(t),t.flags|=1,ot(e,t,a,i),t.child)}function fg(e,t,n,a,i){if(e===null){var r=n.type;return typeof r=="function"&&!fd(r)&&r.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=r,Gm(e,t,r,a,i)):(e=xl(n.type,null,a,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!Bd(e,i)){var o=r.memoizedProps;if(n=n.compare,n=n!==null?n:oo,n(o,a)&&e.ref===t.ref)return ea(e,t,i)}return t.flags|=1,e=Xn(r,a),e.ref=t.ref,e.return=t,t.child=e}function Gm(e,t,n,a,i){if(e!==null){var r=e.memoizedProps;if(oo(r,a)&&e.ref===t.ref)if(rt=!1,t.pendingProps=a=r,Bd(e,i))(e.flags&131072)!==0&&(rt=!0);else return t.lanes=e.lanes,ea(e,t,i)}return wu(e,t,n,a,i)}function Ym(e,t,n,a){var i=a.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|n:n,e!==null){for(a=t.child=e.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~r}else a=0,t.child=null;return gg(e,t,r,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&wl(t,r!==null?r.cachePool:null),r!==null?ng(t,r):gu(),om(t);else return a=t.lanes=536870912,gg(e,t,r!==null?r.baseLanes|n:n,n,a)}else r!==null?(wl(t,r.cachePool),ng(t,r),Ta(),t.memoizedState=null):(e!==null&&wl(t,null),gu(),Ta());return ot(e,t,i,n),t.child}function Jr(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function gg(e,t,n,a,i){var r=md();return r=r===null?null:{parent:it._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&wl(t,null),gu(),om(t),e!==null&&ni(e,t,a,!0),t.childLanes=i,null}function Cl(e,t){return t=ks({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function hg(e,t,n){return ri(t,e.child,null,n),e=Cl(t,t.pendingProps),e.flags|=2,qt(t),t.memoizedState=null,e}function Rx(e,t,n){var a=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ge){if(a.mode==="hidden")return e=Cl(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Jr(null,e);if(hu(t),(e=Ye)?(e=Yv(e,ln),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Da!==null?{id:Dn,overflow:zn}:null,retryLane:536870912,hydrationErrors:null},n=Kh(e),n.return=t,t.child=n,gt=t,Ye=null)):e=null,e===null)throw za(t);return t.lanes=536870912,null}return Cl(t,a)}var r=e.memoizedState;if(r!==null){var o=r.dehydrated;if(hu(t),i)if(t.flags&256)t.flags&=-257,t=hg(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(N(558));else if(rt||ni(e,t,n,!1),i=(n&e.childLanes)!==0,rt||i){if(Oa.current===null){if(a=Pe,a!==null&&(o=wh(a,n),o!==0&&o!==r.retryLane))throw r.retryLane=o,pi(e,o),Ht(a,e,o),Od;is()}t=hg(e,t,n)}else e=r.treeContext,Ye=sn(o.nextSibling),gt=t,ge=!0,ka=null,ln=!1,e!==null&&Jh(t,e),t=Cl(t,a),t.flags|=134221824;return t}return e=Xn(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ti(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(N(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function wu(e,t,n,a,i){return ai(t),n=kd(e,t,n,a,void 0,i),a=Sd(),e!==null&&!rt?(Cd(e,t,i),ea(e,t,i)):(ge&&a&&ms(t),t.flags|=1,ot(e,t,n,i),t.child)}function mg(e,t,n,a,i,r){return ai(t),t.updateQueue=null,n=sm(t,a,n,i),lm(e),a=Sd(),e!==null&&!rt?(Cd(e,t,r),ea(e,t,r)):(ge&&a&&ms(t),t.flags|=1,ot(e,t,n,r),t.child)}function vg(e,t,n,a,i){if(ai(t),t.stateNode===null){var r=Hi,o=n.contextType;typeof o=="object"&&o!==null&&(r=vt(o)),r=new n(a,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=xu,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=a,r.state=t.memoizedState,r.refs={},bd(t),o=n.contextType,r.context=typeof o=="object"&&o!==null?vt(o):Hi,r.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o=="function"&&(Mc(t,n,o,a),r.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(o=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),o!==r.state&&xu.enqueueReplaceState(r,r.state,null),Kr(t,a,r,i),Zr(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){r=t.stateNode;var l=t.memoizedProps,s=li(n,l);r.props=s;var c=r.context,p=n.contextType;o=Hi,typeof p=="object"&&p!==null&&(o=vt(p));var u=n.getDerivedStateFromProps;p=typeof u=="function"||typeof r.getSnapshotBeforeUpdate=="function",l=t.pendingProps!==l,p||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(l||c!==o)&&ug(t,r,a,o),fa=!1;var d=t.memoizedState;r.state=d,Kr(t,a,r,i),Zr(),c=t.memoizedState,l||d!==c||fa?(typeof u=="function"&&(Mc(t,n,u,a),c=t.memoizedState),(s=fa||cg(t,n,s,a,d,c,o))?(p||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=c),r.props=a,r.state=c,r.context=o,a=s):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{r=t.stateNode,pu(e,t),o=t.memoizedProps,p=li(n,o),r.props=p,u=t.pendingProps,d=r.context,c=n.contextType,s=Hi,typeof c=="object"&&c!==null&&(s=vt(c)),l=n.getDerivedStateFromProps,(c=typeof l=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o!==u||d!==s)&&ug(t,r,a,s),fa=!1,d=t.memoizedState,r.state=d,Kr(t,a,r,i),Zr();var f=t.memoizedState;o!==u||d!==f||fa||e!==null&&e.dependencies!==null&&ql(e.dependencies)?(typeof l=="function"&&(Mc(t,n,l,a),f=t.memoizedState),(p=fa||cg(t,n,p,a,d,f,s)||e!==null&&e.dependencies!==null&&ql(e.dependencies))?(c||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,f,s),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,f,s)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=f),r.props=a,r.state=f,r.context=s,a=p):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),a=!1)}return r=a,Ti(e,t),a=(t.flags&128)!==0,r||a?(r=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&a?(t.child=ri(t,e.child,null,i),t.child=ri(t,null,n,i)):ot(e,t,n,i),t.memoizedState=r.state,e=t.child):e=ea(e,t,i),e}function bg(e,t,n,a){return ti(),t.flags|=256,ot(e,t,n,a),t.child}var ku={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Su(e){return{baseLanes:e,cachePool:em()}}function Cu(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Yt),e}function Qm(e,t,n){var a=t.pendingProps,i=!1,r=(t.flags&128)!==0,o;if((o=r)||(o=e!==null&&e.memoizedState===null?!1:(xt.current&2)!==0),o&&(i=!0,t.flags&=-129),o=(t.flags&32)!==0,t.flags&=-33,e===null){if(ge){if(i?Aa(t):Ta(),(e=Ye)?(e=Yv(e,ln),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Da!==null?{id:Dn,overflow:zn}:null,retryLane:536870912,hydrationErrors:null},n=Kh(e),n.return=t,t.child=n,gt=t,Ye=null)):e=null,e===null)throw za(t);return Fd(e)?t.lanes=32:t.lanes=536870912,null}return r=a.children,a=a.fallback,i?(Ta(),i=t.mode,r=ks({mode:"hidden",children:r},i),a=Wa(a,i,n,null),r.return=t,a.return=t,r.sibling=a,t.child=r,a=t.child,a.memoizedState=Su(n),a.childLanes=Cu(e,o,n),t.memoizedState=ku,Jr(null,a)):(Aa(t),_d(t,r))}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(s!==null)return Dx(e,t,r,o,a,s,l,n)}return i?(Ta(),i=a.fallback,r=t.mode,l=e.child,s=l.sibling,a=Xn(l,{mode:"hidden",children:a.children}),a.subtreeFlags=l.subtreeFlags&1206910976,s!==null?i=Xn(s,i):(i=Wa(i,r,n,null),i.flags|=2),i.return=t,a.return=t,a.sibling=i,t.child=a,Jr(null,a),a=t.child,i=e.child.memoizedState,i===null?i=Su(n):(r=i.cachePool,r!==null?(l=it._currentValue,r=r.parent!==l?{parent:l,pool:l}:r):r=em(),i={baseLanes:i.baseLanes|n,cachePool:r}),a.memoizedState=i,a.childLanes=Cu(e,o,n),t.memoizedState=ku,Jr(e.child,a)):(Aa(t),n=e.child,e=n.sibling,n=Xn(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function _d(e,t){return t=ks({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function ks(e,t){return e=Lt(22,e,null,t),e.lanes=0,e}function rl(e,t,n){return ri(t,e.child,null,n),e=_d(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Dx(e,t,n,a,i,r,o,l){if(n)return t.flags&256?(Aa(t),t.flags&=-257,rl(e,t,l)):t.memoizedState!==null?(Ta(),t.child=e.child,t.flags|=128,null):(Ta(),r=i.fallback,o=t.mode,i=ks({mode:"visible",children:i.children},o),r=Wa(r,o,l,null),r.flags|=2,i.return=t,r.return=t,i.sibling=r,t.child=i,ri(t,e.child,null,l),i=t.child,i.memoizedState=Su(l),i.childLanes=Cu(e,a,l),t.memoizedState=ku,Jr(null,i));if(Aa(t),Fd(r)){if(a=r.nextSibling&&r.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(i=Error(N(419)),i.stack="",i.digest=a,so({value:i,source:null,stack:null})),rl(e,t,l)}if(rt||ni(e,t,l,!1),a=(l&e.childLanes)!==0,rt||a){if(Oa.current!==null)return rl(e,t,l);if(a=Pe,a!==null&&(i=wh(a,l),i!==0&&i!==o.retryLane))throw o.retryLane=i,pi(e,i),Ht(a,e,i),Od;return Zu(r)||is(),rl(e,t,l)}return Zu(r)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,Ye=sn(r.nextSibling),gt=t,ge=!0,ka=null,ln=!1,e!==null&&Jh(t,e),t=_d(t,i.children),t.flags|=134221824,t)}function xg(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),yl(e.return,t,n)}function yg(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ql(n)===null&&(t=e),e=e.sibling}return t}function ol(e,t,n,a,i,r){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i,treeForkCount:r}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=n,o.tailMode=i,o.treeForkCount=r)}function Rc(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Au(e,t,n){var a=t.pendingProps,i=a.revealOrder,r=a.tail;a=a.children;var o=xt.current;if(t.flags&128)return uo(t,o),null;var l=(o&2)!==0;if(l?(o=o&1|2,t.flags|=128):o&=1,uo(t,o),i==="backwards"&&e!==null?(Rc(e),ot(e,t,a,n),Rc(e)):ot(e,t,a,n),a=ge?lo:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&xg(e,n,t);else if(e.tag===19)xg(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"backwards":n=yg(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,Rc(t)),ol(t,!0,i,null,r,a);break;case"unstable_legacy-backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ql(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}ol(t,!0,n,null,r,a);break;case"together":ol(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=yg(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),ol(t,!1,i,n,r,a)}return t.child}function wg(e,t,n){var a=t.pendingProps;return va(t,t.type,a.value),ot(e,t,a.children,n),t.child}function ea(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ba|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ni(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(N(153));if(t.child!==null){for(e=t.child,n=Xn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Xn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Bd(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ql(e)))}function zx(e,t,n){switch(t.tag){case 3:Bl(t,t.stateNode.containerInfo),va(t,it,e.memoizedState.cache),ti();break;case 27:case 5:Jc(t);break;case 4:Bl(t,t.stateNode.containerInfo);break;case 10:va(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,hu(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return Aa(t),t.flags|=128,null;a=ni(e,t,n,!1);var i=t.child.childLanes;return a||(n&i)!==0?Qm(e,t,n):(Aa(t),e=ea(e,t,n),e!==null?e.sibling:null)}Aa(t);break;case 19:if(t.flags&128)return Au(e,t,n);if(i=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(ni(e,t,n,!1),a=(n&t.childLanes)!==0),i){if(a)return Au(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),uo(t,xt.current),a)break;return null;case 22:return t.lanes=0,Ym(e,t,n,t.pendingProps);case 24:va(t,it,e.memoizedState.cache)}return ea(e,t,n)}function Fm(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)rt=!0;else{if(!Bd(e,n)&&(t.flags&128)===0)return rt=!1,zx(e,t,n);rt=(e.flags&131072)!==0}else rt=!1,ge&&(t.flags&1048576)!==0&&Wh(t,lo,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=Qa(t.elementType),t.type=e,typeof e=="function")fd(e)?(a=li(e,a),t.tag=1,t=vg(null,t,e,a,n)):(t.tag=0,t=wu(null,t,e,a,n));else{if(e!=null){var i=e.$$typeof;if(i===ed){t.tag=11,t=pg(null,t,e,a,n);break e}else if(i===td){t.tag=14,t=fg(null,t,e,a,n);break e}else if(i===Mn){t.tag=10,t.type=e,t=wg(null,t,n);break e}}throw t=Kc(e)||e,Error(N(306,t,""))}}return t;case 0:return wu(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,i=li(a,t.pendingProps),vg(e,t,a,i,n);case 3:e:{if(Bl(t,t.stateNode.containerInfo),e===null)throw Error(N(387));a=t.pendingProps;var r=t.memoizedState;i=r.element,pu(e,t),Kr(t,a,null,n);var o=t.memoizedState;if(a=o.cache,va(t,it,a),a!==r.cache&&uu(t,[it],n,!0),Zr(),a=o.element,r.isDehydrated)if(r={element:a,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=bg(e,t,a,n);break e}else if(a!==i){i=on(Error(N(424)),t),so(i),t=bg(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ye=sn(e.firstChild),gt=t,ge=!0,ka=null,ln=!0,n=am(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(ti(),a===i){t=ea(e,t,n);break e}ot(e,t,a,n)}t=t.child}return t;case 26:return Ti(e,t),e===null?(n=Xg(t.type,null,t.pendingProps,null))?t.memoizedState=n:ge||(t.stateNode=Lv(t.type,t.pendingProps,wa.current,t)):t.memoizedState=Xg(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Jc(t),e===null&&ge&&(a=t.stateNode=Qv(t.type,t.pendingProps,wa.current),gt=t,ln=!0,i=Ye,Ha(t.type)?(Ku=i,Ye=sn(a.firstChild)):Ye=i),ot(e,t,t.pendingProps.children,n),Ti(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ge&&((i=a=Ye)&&(a=Cy(a,t.type,t.pendingProps,ln),a!==null?(t.stateNode=a,gt=t,Ye=sn(a.firstChild),ln=!1,i=!0):i=!1),i||za(t)),Jc(t),i=t.type,r=t.pendingProps,o=e!==null?e.memoizedProps:null,a=r.children,Qu(i,r)?a=null:o!==null&&Qu(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=kd(e,t,wx,null,null,n),lr._currentValue=i),Ti(e,t),ot(e,t,a,n),t.child;case 6:return e===null&&ge&&((e=n=Ye)&&(n=Ay(n,t.pendingProps,ln),n!==null?(t.stateNode=n,gt=t,Ye=null,e=!0):e=!1),e||za(t)),null;case 13:return Qm(e,t,n);case 4:return Bl(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=ri(t,null,a,n):ot(e,t,a,n),t.child;case 11:return pg(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,Ti(e,t),ot(e,t,a,n),t.child;case 8:return ot(e,t,t.pendingProps.children,n),t.child;case 12:return ot(e,t,t.pendingProps.children,n),t.child;case 10:return wg(e,t,n);case 9:return i=t.type._context,a=t.pendingProps.children,ai(t),i=vt(i),a=a(i),t.flags|=1,ot(e,t,a,n),t.child;case 14:return fg(e,t,t.type,t.pendingProps,n);case 15:return Gm(e,t,t.type,t.pendingProps,n);case 19:return Au(e,t,n);case 31:return Rx(e,t,n);case 22:return Ym(e,t,n,t.pendingProps);case 24:return ai(t),a=vt(it),e===null?(i=md(),i===null&&(i=Pe,r=hd(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=n),i=r),t.memoizedState={parent:a,cache:i},bd(t),va(t,it,i)):((e.lanes&n)!==0&&(pu(e,t),Kr(t,null,null,n),Zr()),i=e.memoizedState,r=t.memoizedState,i.parent!==a?(i={parent:a,cache:a},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),va(t,it,a)):(a=r.cache,va(t,it,a),a!==i.cache&&uu(t,[it],n,!0))),ot(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:ge&&ms(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:Ti(e,t),ot(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(N(156,t.tag))}function Yn(e){e.flags|=4}function Dc(e,t,n,a,i){var r;if((r=(e.mode&32)!==0)&&(r=n===null?Wg(t,a):Wg(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),r){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(kv())e.flags|=8192;else throw $a=Gl,vd}else e.flags&=-16777217}function kg(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Kv(t))if(kv())e.flags|=8192;else throw $a=Gl,vd}function ll(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?bh():536870912,e.lanes|=t,tr|=t)}function Br(e,t){if(!ge)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ge(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&1206910976,a|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function Ox(e,t,n){var a=t.pendingProps;switch(gd(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ge(t),null;case 1:return Ge(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Zn(it),Wi(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ci(t)?Yn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Tc())),Ge(t),null;case 26:var i=t.type,r=t.memoizedState;return e===null?(Yn(t),r!==null?(Ge(t),kg(t,r)):(Ge(t),Dc(t,i,null,a,n))):r?r!==e.memoizedState?(Yn(t),Ge(t),kg(t,r)):(Ge(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&Yn(t),Ge(t),Dc(t,i,e,a,n)),null;case 27:if(Ll(t),n=wa.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Yn(t);else{if(!a){if(t.stateNode===null)throw Error(N(166));return Ge(t),t.subtreeFlags&=-33554433,null}e=On.current,Ci(t)?Zf(t,e):(e=Qv(i,a,n),t.stateNode=e,Yn(t))}return Ge(t),t.subtreeFlags&=-33554433,null;case 5:if(Ll(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Yn(t);else{if(!a){if(t.stateNode===null)throw Error(N(166));return Ge(t),t.subtreeFlags&=-33554433,null}if(r=On.current,Ci(t))Zf(t,r);else{var o=ho(wa.current);switch(r){case 1:r=o.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:r=o.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":r=o.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":r=o.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":r=o.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof a.is=="string"?o.createElement("select",{is:a.is}):o.createElement("select"),a.multiple?r.multiple=!0:a.size&&(r.size=a.size);break;default:r=typeof a.is=="string"?o.createElement(i,{is:a.is}):o.createElement(i)}}r[mt]=t,r[Pt]=a;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)r.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break e;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}t.stateNode=r;e:switch(yt(r,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Yn(t)}}return Ge(t),t.subtreeFlags&=-33554433,Dc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Yn(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(N(166));if(e=wa.current,Ci(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,i=gt,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}e[mt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||_v(e.nodeValue,n)),e||za(t,!0)}else e=ho(e).createTextNode(a),e[mt]=t,t.stateNode=e}return Ge(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Ci(t),n!==null){if(e===null){if(!a)throw Error(N(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(N(557));e[mt]=t}else ti(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ge(t),e=!1}else n=Tc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(qt(t),t):(qt(t),null);if((t.flags&128)!==0)throw Error(N(558))}return Ge(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Ci(t),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(N(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(N(317));i[mt]=t}else ti(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ge(t),i=!1}else i=Tc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(qt(t),t):(qt(t),null)}return qt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==i&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),ll(t,t.updateQueue),Ge(t),null);case 4:return Wi(),e===null&&Gd(t.stateNode.containerInfo),t.flags|=67108864,Ge(t),null;case 10:return Zn(t.type),Ge(t),null;case 19:if(yd(t),a=t.memoizedState,a===null)return Ge(t),null;if(i=(t.flags&128)!==0,r=a.rendering,r===null)if(i)Br(a,!1);else{if(Je!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=Ql(e),r!==null){for(t.flags|=128,Br(a,!1),e=r.updateQueue,t.updateQueue=e,ll(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Zh(n,e),n=n.sibling;return uo(t,xt.current&1|2),ge&&Qn(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Qt()>ns&&(t.flags|=128,i=!0,Br(a,!1),t.lanes=4194304)}else{if(!i)if(e=Ql(r),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,ll(t,e),Br(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!r.alternate&&!ge)return Ge(t),null}else 2*Qt()-a.renderingStartTime>ns&&n!==536870912&&(t.flags|=128,i=!0,Br(a,!1),t.lanes=4194304);a.isBackwards?(r.sibling=t.child,t.child=r):(e=a.last,e!==null?e.sibling=r:t.child=r,a.last=r)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Qt(),e.sibling=null,r=xt.current,r=i?r&1|2:r&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||ge?uo(t,r):(n=r,Qe(wt,t),Qe(xt,n),At===null&&(At=t)),ge&&Qn(t,a.treeForkCount),e}return Ge(t),null;case 22:case 23:return qt(t),xd(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Ge(t),t.subtreeFlags&6&&(t.flags|=8192)):Ge(t),n=t.updateQueue,n!==null&&ll(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&bt(Ja),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Zn(it),Ge(t),null;case 25:return null;case 30:return t.flags|=33554432,Ge(t),null}throw Error(N(156,t.tag))}function _x(e,t){switch(gd(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Zn(it),Wi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ll(t),null;case 31:if(t.memoizedState!==null){if(qt(t),t.alternate===null)throw Error(N(340));ti()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(qt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(N(340));ti()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return yd(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Wi(),null;case 10:return Zn(t.type),null;case 22:case 23:return qt(t),xd(),e!==null&&bt(Ja),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Zn(it),null;case 25:return null;default:return null}}function Xm(e,t){switch(gd(t),t.tag){case 3:Zn(it),Wi();break;case 26:case 27:case 5:Ll(t);break;case 4:Wi();break;case 31:t.memoizedState!==null&&qt(t);break;case 13:qt(t);break;case 19:yd(t);break;case 10:Zn(t.type);break;case 22:case 23:qt(t),xd(),e!==null&&bt(Ja);break;case 24:Zn(it)}}function Eo(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){a=void 0;var r=n.create,o=n.inst;a=r(),o.destroy=a}n=n.next}while(n!==i)}}catch(l){_e(t,t.return,l)}}function _a(e,t,n){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var r=i.next;a=r;do{if((a.tag&e)===e){var o=a.inst,l=o.destroy;if(l!==void 0){o.destroy=void 0,i=t;var s=n,c=l;try{c()}catch(p){_e(i,s,p)}}}a=a.next}while(a!==r)}}catch(p){_e(t,t.return,p)}}function Zm(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{rm(t,n)}catch(a){_e(e,e.return,a)}}}function Km(e,t,n){n.props=li(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){_e(e,t,a)}}function Nn(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var i=e.stateNode,r=Wn(e.memoizedProps,i);(i.ref===null||i.ref.name!==r)&&(i.ref=Iv(r)),a=i.ref;break;case 7:if(e.stateNode===null){var o=new Wt(e);Ut(e.child,!1,ky,o,void 0,void 0),e.stateNode=o}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(l){_e(e,t,l)}}function ht(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(i){_e(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){_e(e,t,i)}else n.current=null}function Wl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)Gv(e.stateNode,t[n])}function Sg(e){for(var t=e.return;t!==null&&(Hd(t)&&Gv(e.stateNode,t.stateNode),!Ld(t));)t=t.return}function $r(e){for(var t=e.return;t!==null&&(Hd(t)&&Sy(e.stateNode,t.stateNode),!Ld(t));)t=t.return}function Ld(e){return e.tag===5||e.tag===3||e.tag===27}function Hd(e){return e&&e.tag===7&&e.stateNode!==null}function Tu(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){_e(e,e.return,i)}}function zc(e,t,n){try{var a=e.stateNode;iy(a,e.type,n,t),a[Pt]=t}catch(i){_e(e,e.return,i)}}function Wm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ha(e.type)||e.tag===4}function Oc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Wm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ha(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Nu(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Rn)),Wl(e,a),Se=!0;else if(i!==4&&(i===27&&(Wl(e,a),a=null,Ha(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Nu(e,t,n,a),e=e.sibling;e!==null;)Nu(e,t,n,a),e=e.sibling}function Jl(e,t,n,a){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Wl(e,a),Se=!0;else if(i!==4&&(i===27&&(Wl(e,a),a=null,Ha(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Jl(e,t,n,a),e=e.sibling;e!==null;)Jl(e,t,n,a),e=e.sibling}function Jm(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);yt(t,a,n),t[mt]=e,t[Pt]=n}catch(r){_e(e,e.return,r)}}var $l=!1,Gt=null;function Cg(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&($l=!0)}var En=null;function Ag(){var e=En;return En=null,e}var Bt=0;function fr(e,t,n,a,i){return Bt=0,$m(e.child,t,n,a,i)}function $m(e,t,n,a,i){for(var r=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(a!==null){var l=Fu(o);a.push(l),l.view&&(r=!0)}else r||Fu(o).view&&(r=!0);$l=!0,Hv(o,Bt===0?t:t+"_"+Bt,n),Bt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||$m(e.child,t,n,a,i)&&(r=!0));e=e.sibling}return r}function Bn(e,t){for(;e!==null;)e.tag===5?Uv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Bn(e.child,t)),e=e.sibling}function Al(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Al(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(N(544));var n=t.name;t=aa(t.default,t.share),t!=="none"&&(fr(e,n,t,null,!1)||Bn(e.child,!1))}e=e.sibling}}function Eu(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,i=Wn(a,n),r=aa(a.default,n.paired?a.share:a.enter);r!=="none"?fr(e,i,r,null,!1)?(Al(e),n.paired||t||nr(e,a.onEnter)):Bn(e.child,!1):Al(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Eu(e,t),e=e.sibling;else Al(e)}function Mu(e){if(Gt!==null&&Gt.size!==0){var t=Gt;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var i=t.get(a);if(i!==void 0){var r=aa(n.default,n.share);if(r!=="none"&&(fr(e,a,r,null,!1)?(r=e.stateNode,i.paired=r,r.paired=i,nr(e,n.onShare)):Bn(e.child,!1)),t.delete(a),t.size===0)break}}}Mu(e)}e=e.sibling}}}function Ru(e){if(e.tag===30){var t=e.memoizedProps,n=Wn(t,e.stateNode),a=Gt!==null?Gt.get(n):void 0,i=aa(t.default,a!==void 0?t.share:t.exit);i!=="none"&&(fr(e,n,i,null,!1)?a!==void 0?(i=e.stateNode,a.paired=i,i.paired=a,Gt.delete(n),nr(e,t.onShare)):nr(e,t.onExit):Bn(e.child,!1)),Gt!==null&&Mu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ru(e),e=e.sibling;else Gt!==null&&Mu(e)}function ev(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Wn(t,e.stateNode);t=aa(t.default,t.update),e.flags&=-5,t!=="none"&&fr(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&ev(e);e=e.sibling}}function Du(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Bn(e.child,!1))}Du(e)}e=e.sibling}}function Tl(e){if(e.tag===30)e.stateNode.paired=null,Bn(e.child,!1),Du(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Tl(e),e=e.sibling;else Du(e)}function tv(e){for(e=e.child;e!==null;)e.tag===30?Bn(e.child,!1):(e.subtreeFlags&33554432)!==0&&tv(e),e=e.sibling}function Ud(e,t,n,a,i,r,o){for(var l=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(r!==null&&Bt<r.length){var c=r[Bt],p=Fu(s);(c.view||p.view)&&(l=!0);var u;if(u=(e.flags&4)===0)if(p.clip)u=!0;else{u=c.rect;var d=p.rect;u=u.y!==d.y||u.x!==d.x||u.height!==d.height||u.width!==d.width}u&&(e.flags|=4),p.abs?p=!c.abs:(c=c.rect,p=p.rect,p=c.height!==p.height||c.width!==p.width),p&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Hv(s,Bt===0?n:n+"_"+Bt,i),l&&(e.flags&4)!==0||(En===null&&(En=[]),En.push(s,Bt===0?a:a+"_"+Bt,t.memoizedProps)),Bt++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:Ud(e,t.child,n,a,i,r,o)&&(l=!0));t=t.sibling}return l}function nv(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,i=Wn(n,a),r=aa(n.default,n.update);if(t){a=a.clones;var o=a===null?null:a.map(uy)}else o=e.memoizedState,e.memoizedState=null;a=e;var l=e.child;Bt=0,i=Ud(a,l,i,i,r,o,!1),(e.flags&4)!==0&&i&&(t||nr(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&nv(e,t);e=e.sibling}}var dt=!1,Re=!1,Cn=!1,_c=!1,Tg=typeof WeakSet=="function"?WeakSet:Set,pt=null,An=!1,qr=!1,es=!1,zu=!1;function Bx(e,t,n){if(e=e.containerInfo,Gu=sr,e=Vh(e),ud(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var r=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{a.nodeType,o.nodeType}catch{a=null;break e}var l=0,s=-1,c=-1,p=0,u=0,d=e,f=null;t:for(;;){for(var x;d!==a||r!==0&&d.nodeType!==3||(s=l+r),d!==o||i!==0&&d.nodeType!==3||(c=l+i),d.nodeType===3&&(l+=d.nodeValue.length),(x=d.firstChild)!==null;)f=d,d=x;for(;;){if(d===e)break t;if(f===a&&++p===r&&(s=l),f===o&&++u===i&&(c=l),(x=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=x}a=s===-1||c===-1?null:{start:s,end:c}}else a=null}a=a||{start:0,end:0}}else a=null;for(Yu={focusedElem:e,selectionRange:a},sr=!1,n=(n&335544064)===n,pt=t,t=n?9270:1024;pt!==null;){if(e=pt,n&&(a=e.deletions,a!==null))for(r=0;r<a.length;r++)n&&Ru(a[r]);if(e.alternate===null&&(e.flags&2)!==0)n&&Cg(e),sl(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&Ru(a),sl(n);continue}else if(a!==null&&a.memoizedState!==null){n&&Cg(e),sl(n);continue}}a=e.child,(e.subtreeFlags&t)!==0&&a!==null?(a.return=e,pt=a):(n&&ev(e),sl(n))}}Gt=null}function sl(e){for(;pt!==null;){var t=pt,n=e,a=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&a!==null){n=void 0,i=a.memoizedProps,a=a.memoizedState;var r=t.stateNode;try{var o=li(t.type,i);n=r.getSnapshotBeforeUpdate(o,a),r.__reactInternalSnapshotBeforeUpdate=n}catch(l){_e(t,t.return,l)}}break;case 3:if((i&1024)!==0){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Xu(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Xu(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=Wn(a.memoizedProps,a.stateNode),i=t.memoizedProps,i=aa(i.default,i.update),i!=="none"&&fr(a,n,i,a.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(N(163))}if(a=t.sibling,a!==null){a.return=t.return,pt=a;break}pt=t.return}}function av(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:Tn(e,n),a&4&&Eo(5,n);break;case 1:if(Tn(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(o){_e(n,n.return,o)}else{var i=li(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(o){_e(n,n.return,o)}}a&64&&Zm(n),a&512&&Nn(n,n.return);break;case 3:if(Tn(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{rm(e,t)}catch(o){_e(n,n.return,o)}}break;case 27:t===null&&a&4&&Jm(n);case 26:case 5:Tn(e,n),t===null&&a&4&&Tu(n),a&512&&Nn(n,n.return);break;case 12:Tn(e,n);break;case 31:Tn(e,n),a&4&&lv(e,n);break;case 13:Tn(e,n),a&4&&sv(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Fx.bind(null,n),Ty(e,n))));break;case 22:if(a=n.memoizedState!==null||dt,!a){var r=t!==null&&t.memoizedState!==null||Re;t=dt,i=Re,dt=a,(Re=r)&&!i?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),fn(e,n,a)):Tn(e,n),dt=t,Re=i}break;case 30:Tn(e,n),a&512&&Nn(n,n.return);break;case 7:a&512&&Nn(n,n.return);default:Tn(e,n)}}function Ou(e,t){for(e=e.child;e!==null;)iv(e,t),e=e.sibling}function iv(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var i=e.stateNode,r=e.memoizedProps.style,o=r!=null&&r.hasOwnProperty("display")?r.display:null;i.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(s){_e(e,e.return,s)}_u(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Se=!0}catch(s){_e(e,e.return,s)}break;case 18:try{var l=e.stateNode;t?jg(l,!0):jg(e.stateNode,!1)}catch(s){_e(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Ou(e,t);break;default:Ou(e,t)}}function _u(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:iv(n,a);break e;case 22:n.memoizedState===null&&_u(n,a);break e;default:_u(n,a)}}e=e.sibling}}function rv(e){var t=e.alternate;t!==null&&(e.alternate=null,rv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&us(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Xe=null,Ot=!1;function pn(e,t,n){for(n=n.child;n!==null;)ov(e,t,n),n=n.sibling}function ov(e,t,n){if(Ft&&typeof Ft.onCommitFiberUnmount=="function")try{Ft.onCommitFiberUnmount(wo,n)}catch{}switch(n.tag){case 26:Re||ht(n,t),pn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Re&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Re||ht(n,t),$r(n);var a=Xe,i=Ot;Ha(n.type)&&(Xe=n.stateNode,Ot=!1),pn(e,t,n),Fv(n.stateNode,n.type,n.memoizedProps),Xe=a,Ot=i;break;case 5:Re||ht(n,t),$r(n);case 6:if(n.tag===6&&$r(n),a=Xe,i=Ot,Xe=null,pn(e,t,n),Xe=a,Ot=i,Xe!==null)if(Ot)try{(Xe.nodeType===9?Xe.body:Xe.nodeName==="HTML"?Xe.ownerDocument.body:Xe).removeChild(n.stateNode),Se=!0}catch(r){_e(n,t,r)}else try{Xe.removeChild(n.stateNode),Se=!0}catch(r){_e(n,t,r)}break;case 18:Xe!==null&&(Ot?(e=Xe,Vg(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),cr(e)):Vg(Xe,n.stateNode));break;case 4:a=Xe,i=Ot,Xe=n.stateNode.containerInfo,Ot=!0,pn(e,t,n),Xe=a,Ot=i;break;case 0:case 11:case 14:case 15:_a(2,n,t),Re||_a(4,n,t),pn(e,t,n);break;case 1:Re||(ht(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Km(n,t,a)),pn(e,t,n);break;case 21:pn(e,t,n);break;case 22:Re=(a=Re)||n.memoizedState!==null,pn(e,t,n),Re=a;break;case 30:ht(n,t),pn(e,t,n);break;case 7:Re||ht(n,t),pn(e,t,n);break;default:pn(e,t,n)}}function lv(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{cr(e)}catch(n){_e(t,t.return,n)}}}function sv(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{cr(e)}catch(n){_e(t,t.return,n)}}function Lx(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Tg),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Tg),t;default:throw Error(N(435,e.tag))}}function cl(e,t){var n=Lx(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var i=Xx.bind(null,e,a);a.then(i,i)}})}function Mt(e,t,n){var a=t.deletions;if(a!==null)for(var i=0;i<a.length;i++){var r=a[i],o=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 27:if(Ha(s.type)){Xe=s.stateNode,Ot=!1;break e}break;case 5:Xe=s.stateNode,Ot=!1;break e;case 3:case 4:Xe=s.stateNode.containerInfo,Ot=!0;break e}s=s.return}if(Xe===null)throw Error(N(160));ov(o,l,r),Xe=null,Ot=!1,o=r.alternate,o!==null&&(o.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)cv(t,e,n),t=t.sibling}var gn=null;function cv(e,t,n){var a=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var r=0;r<a.length;r++){var o=a[r];o.ref.impl=o.nextImpl}Mt(t,e,n),Rt(e),i&4&&(_a(3,e,e.return),Eo(3,e),_a(5,e,e.return));break;case 1:Mt(t,e,n),Rt(e),i&512&&(Re||a===null||ht(a,a.return)),i&64&&dt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(r=gn,Mt(t,e,n),Rt(e),i&512&&(Re||a===null||ht(a,a.return)),i&4)if(i=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(dt)e.stateNode=Lv(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=r.ownerDocument||r;t:switch(t){case"title":a=i.getElementsByTagName("title")[0],(!a||a[Co]||a[mt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=i.createElement(t),i.head.insertBefore(a,i.querySelector("head > title"))),yt(a,t,n),a[mt]=e,ft(a),t=a;break e;case"link":if(r=Kg("link","href",i).get(t+(n.href||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break t}}a=i.createElement(t),yt(a,t,n),i.head.appendChild(a);break;case"meta":if(r=Kg("meta","content",i).get(t+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break t}}a=i.createElement(t),yt(a,t,n),i.head.appendChild(a);break;default:throw Error(N(468,t))}a[mt]=e,ft(a),t=a}e.stateNode=t}else dt||Wu(r,e.type,e.stateNode);else e.stateNode=Zg(r,n,e.memoizedProps);else i!==n?(i===null?(t=a.stateNode,t===null||Re||t.parentNode.removeChild(t)):i.count--,n===null?dt||Wu(r,e.type,e.stateNode):Zg(r,n,e.memoizedProps)):n===null&&e.stateNode!==null&&zc(e,e.memoizedProps,a.memoizedProps);break;case 27:Mt(t,e,n),Rt(e),i&512&&(Re||a===null||ht(a,a.return)),a!==null&&i&4&&zc(e,e.memoizedProps,a.memoizedProps);break;case 5:if(r=Cn,Cn=!1,Mt(t,e,n),Cn=r,Rt(e),i&512&&(Re||a===null||ht(a,a.return)),e.flags&32){t=e.stateNode;try{$i(t,""),Se=!0}catch(p){_e(e,e.return,p)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,zc(e,t,a!==null?a.memoizedProps:t)),i&1024&&(_c=!0);break;case 6:if(Mt(t,e,n),Rt(e),i&4){if(e.stateNode===null)throw Error(N(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Se=!0}catch(p){_e(e,e.return,p)}}break;case 3:if(Se=!1,Rl=null,r=gn,gn=mo(t.containerInfo),Mt(t,e,n),gn=r,Rt(e),i&4&&a!==null&&a.memoizedState.isDehydrated)try{cr(t.containerInfo)}catch(p){_e(e,e.return,p)}_c&&(_c=!1,uv(e)),Se=!1;break;case 4:i=Cn,Cn=dt,a=zf(),r=gn,gn=mo(e.stateNode.containerInfo),Mt(t,e,n),Rt(e),gn=r,Se&&qr&&(es=!0),Se=a,Cn=i;break;case 12:Mt(t,e,n),Rt(e);break;case 31:Mt(t,e,n),Rt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,cl(e,t)));break;case 13:Mt(t,e,n),Rt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Ss=Qt()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,cl(e,t)));break;case 22:r=e.memoizedState!==null,o=a!==null&&a.memoizedState!==null;var l=dt,s=Re,c=Cn;dt=l||r,Cn=c||r,Re=s||o,Mt(t,e,n),Re=s,Cn=c,dt=l,Rt(e),i&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||a===null||o||dt||Re||(t=o||Re,n=dt,a=Re,dt=r||dt,Re=t,da(e,2),dt=n,Re=a),!r&&Cn||Ou(e,r)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,cl(e,n))));break;case 19:Mt(t,e,n),Rt(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,cl(e,t)));break;case 30:i&512&&(Re||a===null||ht(a,a.return)),i=zf(),r=qr,o=(n&335544064)===n,l=e.memoizedProps,qr=o&&aa(l.default,l.update)!=="none",Mt(t,e,n),Rt(e),o&&a!==null&&Se&&(e.flags|=4),qr=r,Se=i;break;case 21:break;case 7:i&512&&(Re||a===null||ht(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:Mt(t,e,n),Rt(e)}}function Rt(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Wm(a)){n=a;break}a=a.return}a=null;for(var i=e.return;i!==null;){if(Hd(i)){var r=i.stateNode;a===null?a=[r]:a.push(r)}if(Ld(i))break;i=i.return}var o=a;if(n==null)throw Error(N(160));switch(n.tag){case 27:var l=n.stateNode,s=Oc(e);Jl(e,s,l,o);break;case 5:var c=n.stateNode;n.flags&32&&($i(c,""),n.flags&=-33);var p=Oc(e);Jl(e,p,c,o);break;case 3:case 4:var u=n.stateNode.containerInfo,d=Oc(e);Nu(e,d,u,o);break;default:throw Error(N(161))}}catch(f){_e(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function uv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;uv(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,sr=!0,t.reset(),sr=!1),e=e.sibling}}function Ai(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)dv(t,e),t=t.sibling;else nv(t,!1)}function dv(e,t){var n=e.alternate;if(n===null)Eu(e,!1);else switch(e.tag){case 3:if(zu=An=!1,Ag(),Ai(t,e),!An&&!es){if(e=En,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var i=e[a+1];Uv(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),zu=!0}En=null;break;case 5:Ai(t,e);break;case 4:a=An,An=!1,Ai(t,e),An&&(es=!0),An=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Eu(e,!1):Ai(t,e));break;case 30:a=An,i=Ag(),An=!1,Ai(t,e),An&&(e.flags|=4);var r=e.memoizedProps,o=e.stateNode;t=Wn(r,o),o=Wn(n.memoizedProps,o);var l=aa(r.default,r.update);l==="none"?t=!1:(r=n.memoizedState,n.memoizedState=null,n=e.child,Bt=0,t=Ud(e,n,t,o,l,r,!0),Bt!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(nr(e,e.memoizedProps.onUpdate),En=i):i!==null&&(i.push.apply(i,En),En=i),An=(e.flags&32)!==0?!0:a;break;default:Ai(t,e)}}function Tn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)av(e,t.alternate,t),t=t.sibling}function da(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:_a(4,n,n.return),da(n,a);break;case 1:ht(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount=="function"&&Km(n,n.return,i),da(n,a);break;case 27:(a&2)!==0&&Fv(n.stateNode,n.type,n.memoizedProps);case 5:ht(n,n.return),n.tag!==5&&n.tag!==27||$r(n),da(n,a);break;case 6:$r(n);break;case 26:ht(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||Re||i.parentNode.removeChild(i),da(n,a);break;case 22:n.memoizedState===null&&da(n,a);break;case 30:ht(n,n.return),da(n,a);break;case 7:ht(n,n.return);default:da(n,a)}e=e.sibling}}function fn(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var a=t.alternate,i=e,r=t,o=r.flags,l=(n&1)!==0;switch(r.tag){case 0:case 11:case 15:fn(i,r,n),Eo(4,r);break;case 1:if(fn(i,r,n),a=r,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(p){_e(a,a.return,p)}if(a=r,i=a.updateQueue,i!==null){var s=a.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)im(c[i],s)}catch(p){_e(a,a.return,p)}}l&&o&64&&Zm(r),Nn(r,r.return);break;case 27:(n&2)!==0&&Jm(r);case 5:r.tag!==5&&r.tag!==27||Sg(r),fn(i,r,n),l&&a===null&&o&4&&Tu(r),Nn(r,r.return);break;case 6:Sg(r);break;case 26:s=r.stateNode,r.memoizedState!==null||s===null||dt||Wu(mo(s.ownerDocument),r.type,s),fn(i,r,n),l&&a===null&&o&4&&Tu(r),Nn(r,r.return);break;case 12:fn(i,r,n);break;case 31:fn(i,r,n),l&&o&4&&lv(i,r);break;case 13:fn(i,r,n),l&&o&4&&sv(i,r);break;case 22:r.memoizedState===null&&fn(i,r,n),Nn(r,r.return);break;case 30:fn(i,r,n),Nn(r,r.return);break;case 7:Nn(r,r.return);default:fn(i,r,n)}t=t.sibling}}function Pd(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&To(n))}function Id(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&To(e))}function en(e,t,n,a){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)pv(e,t,n,a),t=t.sibling;else i&&tv(t)}function pv(e,t,n,a){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Tl(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:en(e,t,n,a),r&2048&&Eo(9,t);break;case 1:en(e,t,n,a);break;case 3:en(e,t,n,a),i&&zu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&To(r)));break;case 12:if(r&2048){en(e,t,n,a),r=t.stateNode;try{var o=t.memoizedProps,l=o.id,s=o.onPostCommit;typeof s=="function"&&s(l,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(c){_e(t,t.return,c)}}else en(e,t,n,a);break;case 31:en(e,t,n,a);break;case 13:en(e,t,n,a);break;case 23:break;case 22:o=t.stateNode,l=t.alternate,t.memoizedState!==null?(i&&l!==null&&l.memoizedState===null&&Tl(l),o._visibility&2?en(e,t,n,a):eo(e,t)):(i&&l!==null&&l.memoizedState!==null&&Tl(t),o._visibility&2?en(e,t,n,a):(o._visibility|=2,Ni(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),r&2048&&Pd(l,t);break;case 24:en(e,t,n,a),r&2048&&Id(t.alternate,t);break;case 30:i&&(r=t.alternate,r!==null&&(Bn(r.child,!0),Bn(t.child,!0))),en(e,t,n,a);break;default:en(e,t,n,a)}}function Ni(e,t,n,a,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,o=t,l=n,s=a,c=o.flags;switch(o.tag){case 0:case 11:case 15:Ni(r,o,l,s,i),Eo(8,o);break;case 23:break;case 22:var p=o.stateNode;o.memoizedState!==null?p._visibility&2?Ni(r,o,l,s,i):eo(r,o):(p._visibility|=2,Ni(r,o,l,s,i)),i&&c&2048&&Pd(o.alternate,o);break;case 24:Ni(r,o,l,s,i),i&&c&2048&&Id(o.alternate,o);break;default:Ni(r,o,l,s,i)}t=t.sibling}}function eo(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,i=a.flags;switch(a.tag){case 22:eo(n,a),i&2048&&Pd(a.alternate,a);break;case 24:eo(n,a),i&2048&&Id(a.alternate,a);break;default:eo(n,a)}t=t.sibling}}var Fa=8192;function Ga(e,t,n){if(e.subtreeFlags&Fa)for(e=e.child;e!==null;)fv(e,t,n),e=e.sibling}function fv(e,t,n){switch(e.tag){case 26:Ga(e,t,n),e.flags&Fa&&(e.memoizedState!==null?Iy(n,gn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Jg(n,e)));break;case 5:Ga(e,t,n),e.flags&Fa&&(e=e.stateNode,(t&335544128)===t&&Jg(n,e));break;case 3:case 4:var a=gn;gn=mo(e.stateNode.containerInfo),Ga(e,t,n),gn=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Fa,Fa=16777216,Ga(e,t,n),Fa=a):Ga(e,t,n));break;case 30:if((e.flags&Fa)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var i=e.stateNode;i.paired=null,Gt===null&&(Gt=new Map),Gt.set(a,i)}Ga(e,t,n);break;default:Ga(e,t,n)}}function gv(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Lr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];pt=a,mv(a,e)}gv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)hv(e),e=e.sibling}function hv(e){switch(e.tag){case 0:case 11:case 15:Lr(e),e.flags&2048&&_a(9,e,e.return);break;case 3:Lr(e);break;case 12:Lr(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Nl(e)):Lr(e);break;default:Lr(e)}}function Nl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];pt=a,mv(a,e)}gv(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:_a(8,t,t.return),Nl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Nl(t));break;default:Nl(t)}e=e.sibling}}function mv(e,t){for(;pt!==null;){var n=pt;switch(n.tag){case 0:case 11:case 15:_a(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:To(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,pt=a;else e:for(n=e;pt!==null;){a=pt;var i=a.sibling,r=a.return;if(rv(a),a===n){pt=null;break e}if(i!==null){i.return=r,pt=i;break e}pt=r}}}var Hx={getCacheForType:function(e){var t=vt(it),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return vt(it).controller.signal}},Ux=typeof WeakMap=="function"?WeakMap:Map,Te=0,Pe=null,xe=null,ye=0,ze=0,Vt=null,ba=!1,gr=!1,Vd=!1,ta=0,Je=0,Ba=0,ei=0,ts=0,Yt=0,tr=0,to=null,_t=null,Bu=!1,Ss=0,vv=0,ns=1/0,as=null,Na=null,Ze=0,mn=null,si=null,_n=0,Lu=0,Hu=null,bv=null,Xi=null,Zi=null,Ki=null,no=0,El=null;function Zt(){return(Te&2)!==0&&ye!==0?ye&-ye:le.T!==null?qd():kh()}function xv(){if(Yt===0)if((ye&536870912)===0||ge){var e=Ko;Ko<<=1,(Ko&3932160)===0&&(Ko=262144),Yt=e}else Yt=536870912;return e=wt.current,e!==null&&(e.flags|=32),Yt}function nr(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=Iv(Wn(e.memoizedProps,n))),Zi===null&&(Zi=[]),Zi.push(t.bind(null,a))}}function Ht(e,t,n){(e===Pe&&(ze===2||ze===9)||e.cancelPendingCommit!==null)&&(ar(e,0),xa(e,ye,Yt,!1)),So(e,n),((Te&2)===0||e!==Pe)&&(e===Pe&&((Te&2)===0&&(ei|=n),Je===4&&xa(e,ye,Yt,!1)),Hn(e))}function yv(e,t,n){if((Te&6)!==0)throw Error(N(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||ko(e,t),i=a?Vx(e,t):Bc(e,t,!0),r=a;do{if(i===0){gr&&!a&&xa(e,t,0,!1);break}else{if(n=e.current.alternate,r&&!Px(n)){i=Bc(e,t,!1),r=!1;continue}if(i===2){if(r=t,e.errorRecoveryDisabledLanes&r)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){t=o;e:{var l=e;i=to;var s=l.current.memoizedState.isDehydrated;if(s&&(ar(l,o).flags|=256),o=Bc(l,o,!1),o!==2&&o!==6){if(Vd&&!s){l.errorRecoveryDisabledLanes|=r,ei|=r,i=4;break e}r=_t,_t=i,r!==null&&(_t===null?_t=r:_t.push.apply(_t,r))}i=o}if(r=!1,i!==2)continue}}if(i===1){ar(e,0),xa(e,t,0,!0);break}e:{switch(a=e,r=i,r){case 0:case 1:throw Error(N(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:xa(a,t,Yt,!ba);break e;case 2:_t=null;break;case 3:case 5:break;default:throw Error(N(329))}if((t&62914560)===t&&(i=Ss+300-Qt(),10<i)){if(xa(a,t,Yt,!ba),cs(a,0,!0)!==0)break e;_n=t,a.timeoutHandle=Yd(Ng.bind(null,a,n,_t,as,Bu,t,Yt,ei,tr,ba,r,"Throttled",-0,0),i);break e}Ng(a,n,_t,as,Bu,t,Yt,ei,tr,ba,r,null,-0,0)}}break}while(!0);Hn(e)}function Ng(e,t,n,a,i,r,o,l,s,c,p,u,d,f){e.timeoutHandle=-1;var x=t.subtreeFlags,y=(r&335544064)===r;if(u=null,(y||x&8192||(x&16785408)===16785408)&&(u={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Rn},Gt=null,fv(t,r,u),y&&(x=u,y=e.containerInfo,y=(y.nodeType===9?y:y.ownerDocument).__reactViewTransition,y!=null&&(x.count++,x.waitingForViewTransition=!0,x=vo.bind(x),y.finished.then(x,x))),x=(r&62914560)===r?Ss-Qt():(r&4194048)===r?vv-Qt():0,x=Vy(u,x),x!==null)){_n=r,e.cancelPendingCommit=x(Mg.bind(null,e,t,r,n,a,i,o,l,s,c,p,u,null,d,f)),xa(e,r,o,!c);return}Mg(e,t,r,n,a,i,o,l,s,c,p,u)}function Px(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],r=i.getSnapshot;i=i.value;try{if(!Kt(r(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function xa(e,t,n,a){t=vh(e,t),t&=~ts,t&=~ei,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var i=t;0<i;){var r=31-Xt(i),o=1<<r;a[r]=-1,i&=~o}n!==0&&xh(e,n,t)}function Cs(){return(Te&6)===0?(Mo(0,!1),!1):!0}function jd(){if(xe!==null){if(ze===0)var e=xe.return;else e=xe,Fn=fi=null,Ad(e),Yi=null,co=0,e=xe;for(;e!==null;)Xm(e.alternate,e),e=e.return;xe=null}}function ar(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,ly(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),_n=0,jd(),Pe=e,xe=n=Xn(e.current,null),ye=t,ze=0,Vt=null,ba=!1,gr=ko(e,t),Vd=!1,tr=Yt=ts=ei=Ba=Je=0,_t=to=null,Bu=!1,ta=vh(e,t),gs(),n}function wv(e,t){de=null,le.H=Zl,t===pr||t===vs?(t=eg(),ze=3):t===vd?(t=eg(),ze=4):ze=t===Od?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Vt=t,xe===null&&(Je=1,Kl(e,on(t,e.current)))}function kv(){var e=wt.current;return e===null?!0:(ye&4194048)===ye?At===null:(ye&62914560)===ye||(ye&536870912)!==0?e===At:!1}function Sv(){var e=le.H;return le.H=Zl,e===null?Zl:e}function Cv(){var e=le.A;return le.A=Hx,e}function is(){Je=4,ba||(ye&4194048)!==ye&&wt.current!==null||(gr=!0),(Ba&134217727)===0&&(ei&134217727)===0||Pe===null||xa(Pe,ye,Yt,!1)}function Bc(e,t,n){var a=Te;Te|=2;var i=Sv(),r=Cv();(Pe!==e||ye!==t)&&(as=null,ar(e,t)),t=!1;var o=Je;e:do try{if(ze!==0&&xe!==null){var l=xe,s=Vt;switch(ze){case 8:jd(),o=6;break e;case 3:case 2:case 9:case 6:wt.current===null&&(t=!0);var c=ze;if(ze=0,Vt=null,Ii(e,l,s,c),n&&gr){o=0;break e}break;default:c=ze,ze=0,Vt=null,Ii(e,l,s,c)}}Ix(),o=Je;break}catch(p){wv(e,p)}while(!0);return t&&e.shellSuspendCounter++,Fn=fi=null,Te=a,le.H=i,le.A=r,xe===null&&(Pe=null,ye=0,gs()),o}function Ix(){for(;xe!==null;)Av(xe)}function Vx(e,t){var n=Te;Te|=2;var a=Sv(),i=Cv();Pe!==e||ye!==t?(as=null,ns=Qt()+500,ar(e,t)):gr=ko(e,t);e:do try{if(ze!==0&&xe!==null){t=xe;var r=Vt;t:switch(ze){case 1:ze=0,Vt=null,Ii(e,t,r,1);break;case 2:case 9:if($f(r)){ze=0,Vt=null,Eg(t);break}t=function(){ze!==2&&ze!==9||Pe!==e||(ze=7),Hn(e)},r.then(t,t);break e;case 3:ze=7;break e;case 4:ze=5;break e;case 7:$f(r)?(ze=0,Vt=null,Eg(t)):(ze=0,Vt=null,Ii(e,t,r,7));break;case 5:var o=null;switch(xe.tag){case 26:o=xe.memoizedState;case 5:case 27:var l=xe;if(o?Kv(o):l.stateNode.complete){ze=0,Vt=null;var s=l.sibling;if(s!==null)xe=s;else{var c=l.return;c!==null?(xe=c,As(c)):xe=null}break t}}ze=0,Vt=null,Ii(e,t,r,5);break;case 6:ze=0,Vt=null,Ii(e,t,r,6);break;case 8:jd(),Je=6;break e;default:throw Error(N(462))}}jx();break}catch(p){wv(e,p)}while(!0);return Fn=fi=null,le.H=a,le.A=i,Te=n,xe!==null?0:(Pe=null,ye=0,gs(),Je)}function jx(){for(;xe!==null&&!r0();)Av(xe)}function Av(e){var t=Fm(e.alternate,e,ta);e.memoizedProps=e.pendingProps,t===null?As(e):xe=t}function Eg(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=mg(n,t,t.pendingProps,t.type,void 0,ye);break;case 11:t=mg(n,t,t.pendingProps,t.type.render,t.ref,ye);break;case 5:Ad(t);var a=t;a===gt&&(ge?(jl(a),a.tag===5&&a.stateNode!=null&&(Ye=a.stateNode)):(jl(a),ge=!0));default:Xm(n,t),t=xe=Zh(t,ta),t=Fm(n,t,ta)}e.memoizedProps=e.pendingProps,t===null?As(e):xe=t}function Ii(e,t,n,a){Fn=fi=null,Ad(t),Yi=null,co=0;var i=t.return;try{if(Mx(e,i,t,n,ye)){Je=1,Kl(e,on(n,e.current)),xe=null;return}}catch(r){if(i!==null)throw xe=i,r;Je=1,Kl(e,on(n,e.current)),xe=null;return}t.flags&32768?(ge||a===1?e=!0:gr||(ye&536870912)!==0?e=!1:(ba=e=!0,(a===2||a===9||a===3||a===6)&&(a=wt.current,a!==null&&a.tag===13&&(a.flags|=16384))),Tv(t,e)):As(t)}function As(e){var t=e;do{if((t.flags&32768)!==0){Tv(t,ba);return}e=t.return;var n=Ox(t.alternate,t,ta);if(n!==null){xe=n;return}if(t=t.sibling,t!==null){xe=t;return}xe=t=e}while(t!==null);Je===0&&(Je=5)}function Tv(e,t){do{var n=_x(e.alternate,e);if(n!==null){n.flags&=32767,xe=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){xe=e;return}xe=e=n}while(e!==null);Je=6,xe=null}function Mg(e,t,n,a,i,r,o,l,s,c,p,u){e.cancelPendingCommit=null;do Ts();while(Ze!==0);if((Te&6)!==0)throw Error(N(327));if(t!==null){if(t===e.current)throw Error(N(177));e===Pe&&(xe=Pe=null,ye=0),si=t,mn=e,_n=n,Hu=i,bv=a,qx(e,t,n,o,l,s,u)}}function qx(e,t,n,a,i,r,o){var l=t.lanes|t.childLanes;if(Lu=l,l|=dd,h0(e,n,l,a,i,r),Zi=null,(n&335544064)===n?(Ki=vx(e),a=10262):(Ki=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,Zx(Hl,function(){return Vu(),null})):(e.callbackNode=null,e.callbackPriority=0),$l=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=le.T,le.T=null,i=Ne.p,Ne.p=2,r=Te,Te|=4;try{Bx(e,t,n)}finally{Te=r,Ne.p=i,le.T=a}}Ze=1,$l?Xi=fy(o,e.containerInfo,Ki,Uu,Pu,Yx,Iu,Vu,Gx,null,null):(Uu(),Pu(),Iu())}function Gx(e){if(Ze!==0){var t=mn.onRecoverableError;t(e,{componentStack:null})}}function Yx(){Ze===3&&(Ze=0,dv(si,mn),Ze=4)}function Uu(){if(Ze===1){Ze=0;var e=mn,t=si,n=_n,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=le.T,le.T=null;var i=Ne.p;Ne.p=2;var r=Te;Te|=4;try{qr=es=!1,cv(t,e,n),n=Yu;var o=Vh(e.containerInfo),l=n.focusedElem,s=n.selectionRange;if(o!==l&&l&&l.ownerDocument&&Ih(l.ownerDocument.documentElement,l)){if(s!==null&&ud(l)){var c=s.start,p=s.end;if(p===void 0&&(p=c),"selectionStart"in l)l.selectionStart=c,l.selectionEnd=Math.min(p,l.value.length);else{var u=l.ownerDocument||document,d=u&&u.defaultView||window;if(d.getSelection){var f=d.getSelection(),x=l.textContent.length,y=Math.min(s.start,x),C=s.end===void 0?y:Math.min(s.end,x);!f.extend&&y>C&&(o=C,C=y,y=o);var h=Yf(l,y),g=Yf(l,C);if(h&&g&&(f.rangeCount!==1||f.anchorNode!==h.node||f.anchorOffset!==h.offset||f.focusNode!==g.node||f.focusOffset!==g.offset)){var m=u.createRange();m.setStart(h.node,h.offset),f.removeAllRanges(),y>C?(f.addRange(m),f.extend(g.node,g.offset)):(m.setEnd(g.node,g.offset),f.addRange(m))}}}}for(u=[],f=l;f=f.parentNode;)f.nodeType===1&&u.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<u.length;l++){var b=u[l];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sr=!!Gu,Yu=Gu=null}finally{Te=r,Ne.p=i,le.T=a}}e.current=t,Ze=2}}function Pu(){if(Ze===2){Ze=0;var e=mn,t=si,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=le.T,le.T=null;var a=Ne.p;Ne.p=2;var i=Te;Te|=4;try{av(e,t.alternate,t)}finally{Te=i,Ne.p=a,le.T=n}}Ze=3}}function Iu(){if(Ze===4||Ze===3){Ze=0;var e=Xi;Xi=null,o0();var t=mn,n=si,a=_n,i=bv,r=(a&335544064)===a?10262:10256;if((n.subtreeFlags&r)!==0||(n.flags&r)!==0?Ze=5:(Ze=0,si=mn=null,Nv(t,t.pendingLanes)),r=t.pendingLanes,r===0&&(Na=null),id(a),n=n.stateNode,Ft&&typeof Ft.onCommitFiberRoot=="function")try{Ft.onCommitFiberRoot(wo,n,void 0,(n.current.flags&128)===128)}catch{}if(i!==null){n=le.T,r=Ne.p,Ne.p=2,le.T=null;try{for(var o=t.onRecoverableError,l=0;l<i.length;l++){var s=i[l];o(s.value,{componentStack:s.stack})}}finally{le.T=n,Ne.p=r}}if(i=Zi,o=Ki,Ki=null,i!==null&&(Zi=null,o===null&&(o=[]),e!==null))for(s=0;s<i.length;s++)n=(0,i[s])(o),n!==void 0&&e.finished.finally(n);(_n&3)!==0&&Ts(),Hn(t),r=t.pendingLanes,(a&261930)!==0&&(r&42)!==0?t===El?no++:(no=0,El=t):(no=0,El=null),Mo(0,!1)}}function Nv(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,To(t)))}function Ts(){return Xi!==null&&(Xi.skipTransition(),Xi=null),Uu(),Pu(),Iu(),Vu()}function Vu(){if(Ze!==5)return!1;var e=mn,t=Lu;Lu=0;var n=id(_n),a=le.T,i=Ne.p;try{Ne.p=32>n?32:n,le.T=null,n=Hu,Hu=null;var r=mn,o=_n;if(Ze=0,si=mn=null,_n=0,(Te&6)!==0)throw Error(N(331));var l=Te;if(Te|=4,hv(r.current),pv(r,r.current,o,n),Te=l,Mo(0,!1),Ft&&typeof Ft.onPostCommitFiberRoot=="function")try{Ft.onPostCommitFiberRoot(wo,r)}catch{}return!0}finally{Ne.p=i,le.T=a,Nv(e,t)}}function Rg(e,t,n){t=on(n,t),t=yu(e.stateNode,t,2),e=Ca(e,t,2),e!==null&&(So(e,2),Hn(e))}function _e(e,t,n){if(e.tag===3)Rg(e,e,n);else for(;t!==null;){if(t.tag===3){Rg(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Na===null||!Na.has(a))){e=on(n,e),n=jm(2),a=Ca(t,n,2),a!==null&&(qm(n,a,t,e),So(a,2),Hn(a));break}}t=t.return}}function Lc(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new Ux;var i=new Set;a.set(t,i)}else i=a.get(t),i===void 0&&(i=new Set,a.set(t,i));i.has(n)||(Vd=!0,i.add(n),e=Qx.bind(null,e,t,n),t.then(e,e))}function Qx(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Pe===e&&(ye&n)===n&&((Je===4||Je===3&&(ye&62914560)===ye&&300>Qt()-Ss)&&(Te&2)===0?ar(e,0):ts|=n,tr===ye&&(tr=0)),Hn(e)}function Ev(e,t){t===0&&(t=bh()),e=pi(e,t),e!==null&&(So(e,t),Hn(e))}function Fx(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Ev(e,n)}function Xx(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(N(314))}a!==null&&a.delete(t),Ev(e,n)}function Zx(e,t){return nd(e,t)}var ir=null,Ei=null,ju=!1,rs=!1,Hc=!1,ya=0;function Hn(e){e!==Ei&&e.next===null&&(Ei===null?ir=Ei=e:Ei=Ei.next=e),rs=!0,ju||(ju=!0,Wx())}function Mo(e,t){if(!Hc&&rs){Hc=!0;do for(var n=!1,a=ir;a!==null;){if(!t)if(e!==0){var i=a.pendingLanes;if(i===0)var r=0;else{var o=a.suspendedLanes,l=a.pingedLanes;r=(1<<31-Xt(42|e)+1)-1,r&=i&~(o&~l),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,Dg(a,r))}else r=ye,r=cs(a,a===Pe?r:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(r&3)===0||ko(a,r)||(n=!0,Dg(a,r));a=a.next}while(n);Hc=!1}}function Kx(){Mv()}function Mv(){rs=ju=!1;var e=0;ya!==0&&oy()&&(e=ya);for(var t=Qt(),n=null,a=ir;a!==null;){var i=a.next,r=Rv(a,t);r===0?(a.next=null,n===null?ir=i:n.next=i,i===null&&(Ei=n)):(n=a,(e!==0||(r&3)!==0)&&(rs=!0)),a=i}Ze!==0&&Ze!==5||Mo(e,!1),ya!==0&&(ya=0)}function Rv(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,i=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var o=31-Xt(r),l=1<<o,s=i[o];s===-1?((l&n)===0||(l&a)!==0)&&(i[o]=g0(l,t)):s<=t&&(e.expiredLanes|=l),r&=~l}if(t=Pe,n=ye,n=cs(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(ze===2||ze===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&hc(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||ko(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&hc(a),id(n)){case 2:case 8:n=hh;break;case 32:n=Hl;break;case 268435456:n=mh;break;default:n=Hl}return a=Dv.bind(null,e),n=nd(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&hc(a),e.callbackPriority=2,e.callbackNode=null,2}function Dv(e,t){if(Ze!==0&&Ze!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Ts()&&e.callbackNode!==n)return null;var a=ye;return a=cs(e,e===Pe?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(yv(e,a,t),Rv(e,Qt()),e.callbackNode!=null&&e.callbackNode===n?Dv.bind(null,e):null)}function Dg(e,t){if(Ts())return null;yv(e,t,!0)}function Wx(){sy(function(){(Te&6)!==0?nd(gh,Kx):Mv()})}function qd(){if(ya===0){var e=ii;e===0&&(e=Zo,Zo<<=1,(Zo&261888)===0&&(Zo=256)),ya=e}return ya}function zg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ml(e)}function Jx(e,t,n,a,i){if(t==="submit"&&n&&n.stateNode===i){var r=zg((i[Pt]||null).action),o=a.submitter;o&&(t=(t=o[Pt]||null)?zg(t.formAction):o.getAttribute("formAction"),t!==null&&(r=t,o=null));var l=new ds("action","action",null,a,i);e.push({event:l,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(ya!==0){var s=new FormData(i,o);bu(n,{pending:!0,data:s,method:i.method,action:r},null,s)}}else typeof r=="function"&&(l.preventDefault(),s=new FormData(i,o),bu(n,{pending:!0,data:s,method:i.method,action:r},r,s))},currentTarget:i}]})}}for(ul=0;ul<lu.length;ul++)dl=lu[ul],Og=dl.toLowerCase(),_g=dl[0].toUpperCase()+dl.slice(1),vn(Og,"on"+_g);var dl,Og,_g,ul;vn(qh,"onAnimationEnd");vn(Gh,"onAnimationIteration");vn(Yh,"onAnimationStart");vn("dblclick","onDoubleClick");vn("focusin","onFocus");vn("focusout","onBlur");vn(cx,"onTransitionRun");vn(ux,"onTransitionStart");vn(dx,"onTransitionCancel");vn(Qh,"onTransitionEnd");Ji("onMouseEnter",["mouseout","mouseover"]);Ji("onMouseLeave",["mouseout","mouseover"]);Ji("onPointerEnter",["pointerout","pointerover"]);Ji("onPointerLeave",["pointerout","pointerover"]);ui("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ui("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ui("onBeforeInput",["compositionend","keypress","textInput","paste"]);ui("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ui("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ui("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),$x=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fo));function zv(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],i=a.event;a=a.listeners;e:{var r=void 0;if(t)for(var o=a.length-1;0<=o;o--){var l=a[o],s=l.instance,c=l.currentTarget;if(l=l.listener,s!==r&&i.isPropagationStopped())break e;r=l,i.currentTarget=c;try{r(i)}catch(p){Pl(p)}i.currentTarget=null,r=s}else for(o=0;o<a.length;o++){if(l=a[o],s=l.instance,c=l.currentTarget,l=l.listener,s!==r&&i.isPropagationStopped())break e;r=l,i.currentTarget=c;try{r(i)}catch(p){Pl(p)}i.currentTarget=null,r=s}}}}function be(e,t){var n=t[Ef];n===void 0&&(n=t[Ef]=new Set);var a=e+"__bubble";n.has(a)||(Ov(t,e,2,!1),n.add(a))}function Uc(e,t,n){var a=0;t&&(a|=4),Ov(n,e,a,t)}var pl="_reactListening"+Math.random().toString(36).slice(2);function Gd(e){if(!e[pl]){e[pl]=!0,Ch.forEach(function(n){n!=="selectionchange"&&($x.has(n)||Uc(n,!1,e),Uc(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[pl]||(t[pl]=!0,Uc("selectionchange",!1,t))}}function Ov(e,t,n,a){switch(ab(t)){case 2:var i=Yy;break;case 8:i=Qy;break;default:i=Wd}n=i.bind(null,t,n,e),i=void 0,!au||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Pc(e,t,n,a,i){var r=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var l=a.stateNode.containerInfo;if(l===i)break;if(o===4)for(o=a.return;o!==null;){var s=o.tag;if((s===3||s===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;l!==null;){if(o=Xa(l),o===null)return;if(s=o.tag,s===5||s===6||s===26||s===27){a=r=o;continue e}l=l.parentNode}}a=a.return}zh(function(){var c=r,p=od(n),u=[];e:{var d=Fh.get(e);if(d!==void 0){var f=ds,x=e;switch(e){case"keypress":if(bl(n)===0)break e;case"keydown":case"keyup":f=P0;break;case"focusin":x="focus",f=wc;break;case"focusout":x="blur",f=wc;break;case"beforeblur":case"afterblur":f=wc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Lf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=N0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=G0;break;case qh:case Gh:case Yh:f=R0;break;case Qh:f=Q0;break;case"scroll":case"scrollend":f=A0;break;case"wheel":f=X0;break;case"copy":case"cut":case"paste":f=z0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Uf;break;case"submit":f=j0;break;case"toggle":case"beforetoggle":f=K0}var y=(t&4)!==0,C=!y&&(e==="scroll"||e==="scrollend"),h=y?d!==null?d+"Capture":null:d;y=[];for(var g=c,m;g!==null;){var b=g;if(m=b.stateNode,b=b.tag,b!==5&&b!==26&&b!==27||m===null||h===null||(b=io(g,h),b!=null&&y.push(go(g,b,m))),C)break;g=g.return}0<y.length&&(d=new f(d,x,null,n,p),u.push({event:d,listeners:y}))}}if((t&7)===0){e:{if(f=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",f&&n!==nu&&(x=n.relatedTarget||n.fromElement)&&(Xa(x)||x[ur]))break e;(d||f)&&(x=p.window===p?p:(f=p.ownerDocument)?f.defaultView||f.parentWindow:window,d?(f=n.relatedTarget||n.toElement,d=c,f=f?Xa(f):null,f!==null&&(C=yo(f),y=f.tag,f!==C||y!==5&&y!==27&&y!==6)&&(f=null)):(d=null,f=c),d!==f&&(y=Lf,b="onMouseLeave",h="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(y=Uf,b="onPointerLeave",h="onPointerEnter",g="pointer"),C=d==null?x:Vr(d),m=f==null?x:Vr(f),x=new y(b,g+"leave",d,n,p),x.target=C,x.relatedTarget=m,b=null,Xa(p)===c&&(y=new y(h,g+"enter",f,n,p),y.target=m,y.relatedTarget=C,b=y),C=b,y=d&&f?Gc(d,f,ey):null,d!==null&&Bg(u,x,d,y,!1),f!==null&&C!==null&&Bg(u,C,f,y,!0)))}e:{if(d=c?Vr(c):window,f=d.nodeName&&d.nodeName.toLowerCase(),f==="select"||f==="input"&&d.type==="file")var w=jf;else if(Vf(d))if(Uh)w=ox;else{w=ix;var T=ax}else f=d.nodeName,!f||f.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?c&&rd(c.elementType)&&(w=jf):w=rx;if(w&&(w=w(e,c))){Hh(u,w,n,p);break e}T&&T(e,d,c)}switch(T=c?Vr(c):window,e){case"focusin":(Vf(T)||T.contentEditable==="true")&&(_i=T,ru=c,Qr=null);break;case"focusout":Qr=ru=_i=null;break;case"mousedown":ou=!0;break;case"contextmenu":case"mouseup":case"dragend":ou=!1,Qf(u,n,p);break;case"selectionchange":if(sx)break;case"keydown":case"keyup":Qf(u,n,p)}var M;if(cd)e:{switch(e){case"compositionstart":var R="onCompositionStart";break e;case"compositionend":R="onCompositionEnd";break e;case"compositionupdate":R="onCompositionUpdate";break e}R=void 0}else Oi?Bh(e,n)&&(R="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(R="onCompositionStart");R&&(_h&&n.locale!=="ko"&&(Oi||R!=="onCompositionStart"?R==="onCompositionEnd"&&Oi&&(M=Oh()):(ma=p,ld="value"in ma?ma.value:ma.textContent,Oi=!0)),T=os(c,R),0<T.length&&(R=new Hf(R,e,null,n,p),u.push({event:R,listeners:T}),M?R.data=M:(M=Lh(n),M!==null&&(R.data=M)))),(M=J0?$0(e,n):ex(e,n))&&(R=os(c,"onBeforeInput"),0<R.length&&(T=new Hf("onBeforeInput","beforeinput",null,n,p),u.push({event:T,listeners:R}),T.data=M)),Jx(u,e,c,n,p)}zv(u,t)})}function go(e,t,n){return{instance:e,listener:t,currentTarget:n}}function os(e,t){for(var n=t+"Capture",a=[];e!==null;){var i=e,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=io(e,n),i!=null&&a.unshift(go(e,i,r)),i=io(e,t),i!=null&&a.push(go(e,i,r))),e.tag===3)return a;e=e.return}return[]}function ey(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Bg(e,t,n,a,i){for(var r=t._reactName,o=[];n!==null&&n!==a;){var l=n,s=l.alternate,c=l.stateNode;if(l=l.tag,s!==null&&s===a)break;l!==5&&l!==26&&l!==27||c===null||(s=c,i?(c=io(n,r),c!=null&&o.unshift(go(n,c,s))):i||(c=io(n,r),c!=null&&o.push(go(n,c,s)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var ty=/\r\n?/g,ny=/\u0000|\uFFFD/g;function Lg(e){return(typeof e=="string"?e:""+e).replace(ty,`
`).replace(ny,"")}function _v(e,t){return t=Lg(t),Lg(e)===t}function Oe(e,t,n,a,i,r){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||$i(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&$i(e,""+a);else return;break;case"className":Jo(e,"class",a);break;case"tabIndex":Jo(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Jo(e,n,a);break;case"style":Dh(e,a,r);return;case"data":if(t!=="object"){Jo(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=ml(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(t!=="input"&&Oe(e,t,"name",i.name,i,null),Oe(e,t,"formEncType",i.formEncType,i,null),Oe(e,t,"formMethod",i.formMethod,i,null),Oe(e,t,"formTarget",i.formTarget,i,null)):(Oe(e,t,"encType",i.encType,i,null),Oe(e,t,"method",i.method,i,null),Oe(e,t,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=ml(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Rn);return;case"onScroll":a!=null&&be("scroll",e);return;case"onScrollEnd":a!=null&&be("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(N(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(N(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=ml(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":be("beforetoggle",e),be("toggle",e),hl(e,"popover",a);break;case"xlinkActuate":Gn(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Gn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Gn(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Gn(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Gn(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Gn(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Gn(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Gn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Gn(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":hl(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=S0.get(n)||n,hl(e,n,a);else return}Se=!0}function qu(e,t,n,a,i,r){switch(n){case"style":Dh(e,a,r);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(N(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(N(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")$i(e,a);else if(typeof a=="number"||typeof a=="bigint")$i(e,""+a);else return;break;case"onScroll":a!=null&&be("scroll",e);return;case"onScrollEnd":a!=null&&be("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Rn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ah.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),r=n.slice(2,i?n.length-7:void 0),t=e[Pt]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(r,t,i),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(r,a,i);break e}Se=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):hl(e,n,a)}return}Se=!0}function yt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",e),be("load",e);var a=!1,i=!1,r;for(r in n)if(n.hasOwnProperty(r)){var o=n[r];if(o!=null)switch(r){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(N(137,t));default:Oe(e,t,r,o,n,null)}}i&&Oe(e,t,"srcSet",n.srcSet,n,null),a&&Oe(e,t,"src",n.src,n,null);return;case"input":be("invalid",e);var l=r=o=i=null,s=null,c=null;for(a in n)if(n.hasOwnProperty(a)){var p=n[a];if(p!=null)switch(a){case"name":i=p;break;case"type":o=p;break;case"checked":s=p;break;case"defaultChecked":c=p;break;case"value":r=p;break;case"defaultValue":l=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(N(137,t));break;default:Oe(e,t,a,p,n,null)}}Eh(e,r,l,s,c,o,i,!1);return;case"select":be("invalid",e),a=o=r=null;for(i in n)if(n.hasOwnProperty(i)&&(l=n[i],l!=null))switch(i){case"value":r=l;break;case"defaultValue":o=l;break;case"multiple":a=l;default:Oe(e,t,i,l,n,null)}t=r,n=o,e.multiple=!!a,t!=null?ji(e,!!a,t,!1):n!=null&&ji(e,!!a,n,!0);return;case"textarea":be("invalid",e),r=i=a=null;for(o in n)if(n.hasOwnProperty(o)&&(l=n[o],l!=null))switch(o){case"value":a=l;break;case"defaultValue":i=l;break;case"children":r=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(N(91));break;default:Oe(e,t,o,l,n,null)}Rh(e,a,i,r);return;case"option":for(s in n)if(n.hasOwnProperty(s)&&(a=n[s],a!=null))switch(s){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Oe(e,t,s,a,n,null)}return;case"dialog":be("beforetoggle",e),be("toggle",e),be("cancel",e),be("close",e);break;case"iframe":case"object":be("load",e);break;case"video":case"audio":for(a=0;a<fo.length;a++)be(fo[a],e);break;case"image":be("error",e),be("load",e);break;case"details":be("toggle",e);break;case"embed":case"source":case"link":be("error",e),be("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(a=n[c],a!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(N(137,t));default:Oe(e,t,c,a,n,null)}return;default:if(rd(t)){for(p in n)n.hasOwnProperty(p)&&(a=n[p],a!==void 0&&qu(e,t,p,a,n,void 0));return}}for(l in n)n.hasOwnProperty(l)&&(a=n[l],a!=null&&Oe(e,t,l,a,n,null))}var ay={};function iy(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,o=null,l=null,s=null,c=null,p=null;for(f in n){var u=n[f];if(n.hasOwnProperty(f)&&u!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":s=u;default:a.hasOwnProperty(f)||Oe(e,t,f,null,a,u)}}for(var d in a){var f=a[d];if(u=n[d],a.hasOwnProperty(d)&&(f!=null||u!=null))switch(d){case"type":f!==u&&(Se=!0),r=f;break;case"name":f!==u&&(Se=!0),i=f;break;case"checked":f!==u&&(Se=!0),c=f;break;case"defaultChecked":f!==u&&(Se=!0),p=f;break;case"value":f!==u&&(Se=!0),o=f;break;case"defaultValue":f!==u&&(Se=!0),l=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(N(137,t));break;default:f!==u&&Oe(e,t,d,f,a,u)}}tu(e,o,l,s,c,p,r,i);return;case"select":f=o=l=d=null;for(r in n)if(s=n[r],n.hasOwnProperty(r)&&s!=null)switch(r){case"value":break;case"multiple":f=s;default:a.hasOwnProperty(r)||Oe(e,t,r,null,a,s)}for(i in a)if(r=a[i],s=n[i],a.hasOwnProperty(i)&&(r!=null||s!=null))switch(i){case"value":r!==s&&(Se=!0),d=r;break;case"defaultValue":r!==s&&(Se=!0),l=r;break;case"multiple":r!==s&&(Se=!0),o=r;default:r!==s&&Oe(e,t,i,r,a,s)}t=l,n=o,a=f,d!=null?ji(e,!!n,d,!1):!!a!=!!n&&(t!=null?ji(e,!!n,t,!0):ji(e,!!n,n?[]:"",!1));return;case"textarea":f=d=null;for(l in n)if(i=n[l],n.hasOwnProperty(l)&&i!=null&&!a.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:Oe(e,t,l,null,a,i)}for(o in a)if(i=a[o],r=n[o],a.hasOwnProperty(o)&&(i!=null||r!=null))switch(o){case"value":i!==r&&(Se=!0),d=i;break;case"defaultValue":i!==r&&(Se=!0),f=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(N(91));break;default:i!==r&&Oe(e,t,o,i,a,r)}Mh(e,d,f);return;case"option":for(var x in n)if(d=n[x],n.hasOwnProperty(x)&&d!=null&&!a.hasOwnProperty(x))switch(x){case"selected":e.selected=!1;break;default:Oe(e,t,x,null,a,d)}for(s in a)if(d=a[s],f=n[s],a.hasOwnProperty(s)&&d!==f&&(d!=null||f!=null))switch(s){case"selected":d!==f&&(Se=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:Oe(e,t,s,d,a,f)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var y in n)d=n[y],n.hasOwnProperty(y)&&d!=null&&!a.hasOwnProperty(y)&&Oe(e,t,y,null,a,d);for(c in a)if(d=a[c],f=n[c],a.hasOwnProperty(c)&&d!==f&&(d!=null||f!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(N(137,t));break;default:Oe(e,t,c,d,a,f)}return;default:if(rd(t)){for(var C in n)d=n[C],n.hasOwnProperty(C)&&d!==void 0&&!a.hasOwnProperty(C)&&qu(e,t,C,void 0,a,d);for(p in a)d=a[p],f=n[p],!a.hasOwnProperty(p)||d===f||d===void 0&&f===void 0||qu(e,t,p,d,a,f);return}}for(var h in n)d=n[h],n.hasOwnProperty(h)&&d!=null&&!a.hasOwnProperty(h)&&Oe(e,t,h,null,a,d);for(u in a)d=a[u],f=n[u],!a.hasOwnProperty(u)||d===f||d==null&&f==null||Oe(e,t,u,d,a,f)}function Hg(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ry(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var i=n[a],r=i.transferSize,o=i.initiatorType,l=i.duration;if(r&&l&&Hg(o)){for(o=0,l=i.responseEnd,a+=1;a<n.length;a++){var s=n[a],c=s.startTime;if(c>l)break;var p=s.transferSize,u=s.initiatorType;p&&Hg(u)&&(s=s.responseEnd,o+=p*(s<l?1:(l-c)/(s-c)))}if(--a,t+=8*(r+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Gu=null,Yu=null;function ho(e){return e.nodeType===9?e:e.ownerDocument}function Ug(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Bv(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Lv(e,t,n,a){return n=ho(n).createElement(e),n[mt]=a,n[Pt]=t,yt(n,e,t),ft(n),n}function Qu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ic=null;function oy(){var e=window.event;return e&&e.type==="popstate"?e===Ic?!1:(Ic=e,!0):(Ic=null,!1)}var Yd=typeof setTimeout=="function"?setTimeout:void 0,ly=typeof clearTimeout=="function"?clearTimeout:void 0,Pg=typeof Promise=="function"?Promise:void 0,Ig=typeof requestAnimationFrame=="function"?requestAnimationFrame:Yd,sy=typeof queueMicrotask=="function"?queueMicrotask:typeof Pg<"u"?function(e){return Pg.resolve(null).then(e).catch(cy)}:Yd;function cy(e){setTimeout(function(){throw e})}function Ha(e){return e==="head"}function Vg(e,t){var n=t,a=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(i),cr(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")jc(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,jc(n);for(var r=n.firstChild;r;){var o=r.nextSibling,l=r.nodeName;r[Co]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=o}}else n==="body"&&jc(e.ownerDocument.body);n=i}while(n);cr(t)}function jg(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function Hv(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var i=a=0;i<t.length;i++){var r=t[i];0<r.width&&0<r.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Uv(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Pv(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Fu(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return Pv(t,n,e)}function uy(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Pv(t,n,e)}function dy(e){return e.documentElement.clientHeight}function py(e){this.addEventListener("load",e),this.addEventListener("error",e)}function fy(e,t,n,a,i,r,o,l,s){var c=t.nodeType===9?t:t.ownerDocument;try{var p=c.startViewTransition({update:function(){var d=c.defaultView,f=d.navigation&&d.navigation.transition,x=c.fonts.status;a();var y=[];if(x==="loaded"&&(dy(c),c.fonts.status==="loading"&&y.push(c.fonts.ready)),x=y.length,e!==null)for(var C=e.suspenseyImages,h=0,g=0;g<C.length;g++){var m=C[g];if(!m.complete){var b=m.getBoundingClientRect();if(0<b.bottom&&0<b.right&&b.top<d.innerHeight&&b.left<d.innerWidth){if(h+=Wv(m),h>Dl){y.length=x;break}m=new Promise(py.bind(m)),y.push(m)}}}if(0<y.length)return d=Promise.race([Promise.all(y),new Promise(function(w){return setTimeout(w,500)})]).then(i,i),(f?Promise.allSettled([f.finished,d]):d).then(r,r);if(i(),f)return f.finished.then(r,r);r()},types:n});c.__reactViewTransition=p;var u=[];return p.ready.then(function(){for(var d=c.documentElement.getAnimations({subtree:!0}),f=0;f<d.length;f++){var x=d[f],y=x.effect,C=y.pseudoElement;if(C!=null&&C.startsWith("::view-transition")){u.push(x),x=y.getKeyframes();for(var h=C=void 0,g=!0,m=0;m<x.length;m++){var b=x[m],w=b.width;if(C===void 0)C=w;else if(C!==w){g=!1;break}if(w=b.height,h===void 0)h=w;else if(h!==w){g=!1;break}delete b.width,delete b.height,b.transform==="none"&&delete b.transform}g&&C!==void 0&&h!==void 0&&(y.setKeyframes(x),g=getComputedStyle(y.target,y.pseudoElement),g.width!==C||g.height!==h)&&(g=x[0],g.width=C,g.height=h,g=x[x.length-1],g.width=C,g.height=h,y.setKeyframes(x))}}o()},function(d){c.__reactViewTransition===p&&(c.__reactViewTransition=null);try{if(typeof d=="object"&&d!==null)switch(d.name){case"InvalidStateError":(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null)}d!==null&&s(d)}finally{a(),i(),o()}}),p.finished.finally(function(){for(var d=0;d<u.length;d++)u[d].cancel();c.__reactViewTransition===p&&(c.__reactViewTransition=null),l()}),p}catch{return a(),i(),o(),null}}function Za(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Za.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ie({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Za.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],i=0;i<n.length;i++){var r=n[i].effect;r!==null&&r.target===e&&r.pseudoElement===t&&a.push(n[i])}return a};Za.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Iv(e){return{name:e,group:new Za("group",e),imagePair:new Za("image-pair",e),old:new Za("old",e),new:new Za("new",e)}}function Wt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Wt.prototype.addEventListener=function(e,t,n){var a=null,i=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(Vv(r,e,t,n)===-1){var o=this,l=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(l=function(s){o.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),a!==null&&(i=o.removeEventListener.bind(o,e,t,n),a.addEventListener("abort",i,{once:!0}),i=a.removeEventListener.bind(a,"abort",i)),a=rr(n),r.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:l,cleanup:i}),Ut(this._fragmentFiber.child,!1,gy,e,l,a)}this._eventListeners=r}};function gy(e,t,n,a){return lt(e).addEventListener(t,n,a),!1}Wt.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=Vv(a,e,t,n),t!==-1)){var i=a[t];n=i.attachedListener;var r=i.cleanup;i=rr(i.optionsOrUseCapture),Ut(this._fragmentFiber.child,!1,hy,e,n,i),a.splice(t,1),r!==null&&r()}};function hy(e,t,n,a){return lt(e).removeEventListener(t,n,a),!1}function rr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function qg(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Vv(e,t,n,a){if(e.length===0)return-1;a=qg(a);for(var i=0;i<e.length;i++){var r=e[i];if(r.type===t&&r.listener===n&&qg(r.optionsOrUseCapture)===a)return i}return-1}Wt.prototype.dispatchEvent=function(e){var t=ci(this._fragmentFiber);if(t===null)return!0;t=lt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var i=0;i<n.length;i++){var r=n[i];a.addEventListener(r.type,r.attachedListener,rr(r.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(i=0;i<n.length;i++)r=n[i],a.removeEventListener(r.type,r.attachedListener,rr(r.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};Wt.prototype.focus=function(e){Ut(this._fragmentFiber.child,!0,jv,e,void 0,void 0)};function jv(e,t){return e.tag===6?!1:(e=lt(e),Ny(e,t))}Wt.prototype.focusLast=function(e){var t=[];Ut(this._fragmentFiber.child,!0,Qd,t,void 0,void 0);for(var n=t.length-1;0<=n&&!jv(t[n],e);n--);};function Qd(e,t){return t.push(e),!1}Wt.prototype.blur=function(){var e=ci(this._fragmentFiber);e!==null&&(e=lt(e),e=ho(e).activeElement,e!==null&&Ut(this._fragmentFiber.child,!1,my,e,void 0,void 0))};function my(e,t){return e.tag===6?!1:(e=lt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Wt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Ut(this._fragmentFiber.child,!1,vy,e,void 0,void 0)};function vy(e,t){return e.tag===6||(e=lt(e),t.observe(e)),!1}Wt.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Ut(this._fragmentFiber.child,!1,by,e,void 0,void 0);for(var n=t=0;n<hn.length;n++){var a=hn[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):hn[t++]=a}hn.length=t}};function by(e,t){return e.tag===6||(e=lt(e),t.unobserve(e)),!1}var hn=[],Vc=!1;function xy(e,t,n){hn.push({fragmentInstance:e,observer:t,instance:n}),Vc||(Vc=!0,Ey(function(){Vc=!1;var a=hn;hn=[];for(var i=0;i<a.length;i++){var r=a[i];r.observer.unobserve(r.instance)}}))}Wt.prototype.getClientRects=function(){var e=[];return Ut(this._fragmentFiber.child,!1,yy,e,void 0,void 0),e};function yy(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=lt(e),t.push.apply(t,e.getClientRects());return!1}Wt.prototype.getRootNode=function(e){var t=ci(this._fragmentFiber);return t===null?this:lt(t).getRootNode(e)};Wt.prototype.compareDocumentPosition=function(e){var t=ci(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Ut(this._fragmentFiber.child,!1,Qd,n,void 0,void 0);var a=lt(t);if(n.length===0){if(n=a,kf(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=a=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=uh(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=lt(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=lt(n[0]),i=lt(n[n.length-1]);var r=kf(this._fragmentFiber)?t.parentElement:a;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),l=i.compareDocumentPosition(e),s=o&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=a&&r&&o&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||r&&i===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!r&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||wy(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function wy(e,t,n,a,i){var r=Xa(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){n=!0;break e}r=r.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=i.ownerDocument,i===r||i===r.documentElement||i===r.body;e:{for(r=t,t=ci(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===n)&&(t=Gc(n,r,Sf),t===null?t=!1:(Ut(t,!0,W1,r,n),r=Mi,Mi=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===a)&&(t=Gc(a,r,Sf),t===null?t=!1:(Ut(t,!0,J1,r,a),r=Mi,qc=Mi=null,t=r!==null)),t):!1}function Gg(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Wt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(N(566));var t=[];Ut(this._fragmentFiber.child,!1,Qd,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=uh(this._fragmentFiber);if(a=n?a[1]||a[0]||ci(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=lt(a),Gg(e,n);return}if(a=lt(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var i=t[a];i.tag===6?(i=lt(i),Gg(i,n)):lt(i).scrollIntoView(e),a+=n?-1:1}};function ky(e,t){return e=lt(e),qv(e,t),!1}function qv(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Gv(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.addEventListener(i.type,i.attachedListener,rr(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){for(var o=0,l=0;l<hn.length;l++){var s=hn[l];(s.fragmentInstance!==t||s.observer!==r||s.instance!==e)&&(hn[o++]=s)}hn.length=o,r.observe(e)}),qv(e,t))}function Sy(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];e.removeEventListener(i.type,i.attachedListener,rr(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){typeof r.rootMargin=="string"?xy(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Xu(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Xu(n),us(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Cy(e,t,n,a){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Co])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=sn(e.nextSibling),e===null)break}return null}function Ay(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=sn(e.nextSibling),e===null))return null;return e}function Yv(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=sn(e.nextSibling),e===null))return null;return e}function Zu(e){return e.data==="$?"||e.data==="$~"}function Fd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Ty(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function sn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Ku=null;function Yg(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return sn(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Qg(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Ny(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function Ey(e){Ig(function(){Ig(function(t){return e(t)})})}function Qv(e,t,n){switch(t=ho(n),e){case"html":if(e=t.documentElement,!e)throw Error(N(452));return e;case"head":if(e=t.head,!e)throw Error(N(453));return e;case"body":if(e=t.body,!e)throw Error(N(454));return e;default:throw Error(N(451))}}function Fv(e,t,n){for(var a in n){var i=n[a];n.hasOwnProperty(a)&&i!=null&&Oe(e,t,a,null,ay,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Rn&&(e.onclick=null),us(e)}function jc(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);us(e)}var cn=new Map,Fg=new Set;function mo(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var ia=Ne.d;Ne.d={f:My,r:Ry,D:Dy,C:zy,L:Oy,m:_y,X:Ly,S:By,M:Hy};function My(){var e=ia.f(),t=Cs();return e||t}function Ry(e){var t=dr(e);t!==null&&t.tag===5&&t.type==="form"?Dm(t):ia.r(e)}var hr=typeof document>"u"?null:document;function Xv(e,t,n){var a=hr;if(a&&typeof t=="string"&&t){var i=rn(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),Fg.has(i)||(Fg.add(i),e={rel:e,crossOrigin:n,href:t},a.querySelector(i)===null&&(t=a.createElement("link"),yt(t,"link",e),ft(t),a.head.appendChild(t)))}}function Dy(e){ia.D(e),Xv("dns-prefetch",e,null)}function zy(e,t){ia.C(e,t),Xv("preconnect",e,t)}function Oy(e,t,n){ia.L(e,t,n);var a=hr;if(a&&e&&t){var i='link[rel="preload"][as="'+rn(t)+'"]';t==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+rn(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+rn(n.imageSizes)+'"]')):i+='[href="'+rn(e)+'"]';var r=i;switch(t){case"style":r=or(e);break;case"script":r=mr(e)}if(!(cn.has(r)||(e=Ie({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),cn.set(r,e),a.querySelector(i)!==null||t==="style"&&a.querySelector(Ro(r))||t==="script"&&a.querySelector(Do(r))))){var o=a.createElement("link");yt(o,"link",e),t==="style"&&(o[Ul]=!0,o.onload=o.onerror=function(){Sh(o)}),ft(o),a.head.appendChild(o)}}}function _y(e,t){ia.m(e,t);var n=hr;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+rn(a)+'"][href="'+rn(e)+'"]',r=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=mr(e)}if(!cn.has(r)&&(e=Ie({rel:"modulepreload",href:e},t),cn.set(r,e),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Do(r)))return}a=n.createElement("link"),yt(a,"link",e),ft(a),n.head.appendChild(a)}}}function By(e,t,n){ia.S(e,t,n);var a=hr;if(a&&e){var i=Vi(a).hoistableStyles,r=or(e);t=t||"default";var o=i.get(r);if(!o){var l={loading:0,preload:null};if(o=a.querySelector(Ro(r)))l.loading=5;else{e=Ie({rel:"stylesheet",href:e,"data-precedence":t},n),(n=cn.get(r))&&Xd(e,n);var s=o=a.createElement("link");ft(s),yt(s,"link",e),s._p=new Promise(function(c,p){s.onload=c,s.onerror=p}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,Ml(o,t,a)}o={type:"stylesheet",instance:o,count:1,state:l},i.set(r,o)}}}function Ly(e,t){ia.X(e,t);var n=hr;if(n&&e){var a=Vi(n).hoistableScripts,i=mr(e),r=a.get(i);r||(r=n.querySelector(Do(i)),r||(e=Ie({src:e,async:!0},t),(t=cn.get(i))&&Zd(e,t),r=n.createElement("script"),ft(r),yt(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function Hy(e,t){ia.M(e,t);var n=hr;if(n&&e){var a=Vi(n).hoistableScripts,i=mr(e),r=a.get(i);r||(r=n.querySelector(Do(i)),r||(e=Ie({src:e,async:!0,type:"module"},t),(t=cn.get(i))&&Zd(e,t),r=n.createElement("script"),ft(r),yt(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function Xg(e,t,n,a){var i=(i=wa.current)?mo(i):null;if(!i)throw Error(N(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=or(n.href),t=Vi(i).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=or(n.href);var r=Vi(i).hoistableStyles,o=r.get(e);if(o||(i=i.ownerDocument||i,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,o),(r=i.querySelector(Ro(e)))?r._p||(o.instance=r,o.state.loading=5):(r=cn.get(e),r||(r={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},cn.set(e,r)),Uy(i,e,r,o.state))),t&&a===null)throw Error(N(528,""));return o}if(t&&a!==null)throw Error(N(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=mr(n),t=Vi(i).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(N(444,e))}}function or(e){return'href="'+rn(e)+'"'}function Ro(e){return'link[rel="stylesheet"]['+e+"]"}function Zv(e){return Ie({},e,{"data-precedence":e.precedence,precedence:null})}function Uy(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Ul]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[Ul]=!0,t.onload=t.onerror=Sh.bind(null,t),yt(t,"link",n),ft(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function mr(e){return'[src="'+rn(e)+'"]'}function Do(e){return"script[async]"+e}function Zg(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+rn(n.href)+'"]');if(a)return t.instance=a,ft(a),a;var i=Ie({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),ft(a),yt(a,"style",i),Ml(a,n.precedence,e),t.instance=a;case"stylesheet":i=or(n.href);var r=e.querySelector(Ro(i));if(r)return t.state.loading|=4,t.instance=r,ft(r),r;a=Zv(n),(i=cn.get(i))&&Xd(a,i),r=(e.ownerDocument||e).createElement("link"),ft(r);var o=r;return o._p=new Promise(function(l,s){o.onload=l,o.onerror=s}),yt(r,"link",a),t.state.loading|=4,Ml(r,n.precedence,e),t.instance=r;case"script":return r=mr(n.src),(i=e.querySelector(Do(r)))?(t.instance=i,ft(i),i):(a=n,(i=cn.get(r))&&(a=Ie({},n),Zd(a,i)),e=e.ownerDocument||e,i=e.createElement("script"),ft(i),yt(i,"link",a),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(N(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Ml(a,n.precedence,e));return t.instance}function Ml(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,r=i,o=0;o<a.length;o++){var l=a[o];if(l.dataset.precedence===t)r=l;else if(r!==i)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Xd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Zd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Rl=null;function Kg(e,t,n){if(Rl===null){var a=new Map,i=Rl=new Map;i.set(n,a)}else i=Rl,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var r=n[i];if(!(r[Co]||r[mt]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var o=r.getAttribute(t)||"";o=e+o;var l=a.get(o);l?l.push(r):a.set(o,[r])}}return a}function Wu(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Py(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Wg(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Kv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Wv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Jg(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Wv(t),e.suspenseyImages.push(t)),e=jy.bind(e),t.decode().then(e,e))}function Iy(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=or(a.href),r=t.querySelector(Ro(i));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=vo.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=r,ft(r);return}r=t.ownerDocument||t,a=Zv(a),(i=cn.get(i))&&Xd(a,i),r=r.createElement("link"),ft(r);var o=r;o._p=new Promise(function(l,s){o.onload=l,o.onerror=s}),yt(r,"link",a),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=vo.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Dl=0;function Vy(e,t){return e.stylesheets&&e.count===0&&zl(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&zl(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&Dl===0&&(Dl=62500*ry());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&zl(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Dl?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function Jv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)zl(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function vo(){this.count--,Jv(this)}function jy(){this.imgCount--,Jv(this)}var ls=null;function zl(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ls=new Map,t.forEach(qy,e),ls=null,vo.call(e))}function qy(e,t){if(!(t.state.loading&4)){var n=ls.get(e);if(n)var a=n.get(null);else{n=new Map,ls.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var o=i[r];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(n.set(o.dataset.precedence,o),a=o)}a&&n.set(null,a)}i=t.instance,o=i.getAttribute("data-precedence"),r=n.get(o)||a,r===a&&n.set(null,i),n.set(o,i),this.count++,a=vo.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),r?r.parentNode.insertBefore(i,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var lr={$$typeof:Mn,Provider:null,Consumer:null,_currentValue:Ka,_currentValue2:Ka,_threadCount:0};function Gy(e,t,n,a,i,r,o,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=mc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mc(0),this.hiddenUpdates=mc(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function $v(e,t,n,a,i,r,o,l,s,c,p,u){return e=new Gy(e,t,n,o,s,c,p,u,l),t=1,r===!0&&(t|=24),r=Lt(3,null,null,t),e.current=r,r.stateNode=e,t=hd(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:a,isDehydrated:n,cache:t},bd(r),e}function eb(e){return e?(e=Hi,e):Hi}function tb(e,t,n,a,i,r){i=eb(i),a.context===null?a.context=i:a.pendingContext=i,a=Sa(t),a.payload={element:n},r=r===void 0?null:r,r!==null&&(a.callback=r),n=Ca(e,a,t),n!==null&&(Ht(n,e,t),Xr(n,e,t))}function $g(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Kd(e,t){$g(e,t),(e=e.alternate)&&$g(e,t)}function nb(e){if(e.tag===13||e.tag===31){var t=pi(e,67108864);t!==null&&Ht(t,e,67108864),Kd(e,67108864)}}function eh(e){if(e.tag===13||e.tag===31){var t=Zt();t=ad(t);var n=pi(e,t);n!==null&&Ht(n,e,t),Kd(e,t)}}var sr=!0;function Yy(e,t,n,a){var i=le.T;le.T=null;var r=Ne.p;try{Ne.p=2,Wd(e,t,n,a)}finally{Ne.p=r,le.T=i}}function Qy(e,t,n,a){var i=le.T;le.T=null;var r=Ne.p;try{Ne.p=8,Wd(e,t,n,a)}finally{Ne.p=r,le.T=i}}function Wd(e,t,n,a){if(sr){var i=Ju(a);if(i===null)Pc(e,t,a,ss,n),th(e,a);else if(Xy(i,e,t,n,a))a.stopPropagation();else if(th(e,a),t&4&&-1<Fy.indexOf(e)){for(;i!==null;){var r=dr(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var o=Ya(r.pendingLanes);if(o!==0){var l=r;for(l.pendingLanes|=2,l.entangledLanes|=2;o;){var s=1<<31-Xt(o);l.entanglements[1]|=s,o&=~s}Hn(r),(Te&6)===0&&(ns=Qt()+500,Mo(0,!1))}}break;case 31:case 13:l=pi(r,2),l!==null&&Ht(l,r,2),Cs(),Kd(r,2)}if(r=Ju(a),r===null&&Pc(e,t,a,ss,n),r===i)break;i=r}i!==null&&a.stopPropagation()}else Pc(e,t,a,null,n)}}function Ju(e){return e=od(e),Jd(e)}var ss=null;function Jd(e){if(ss=null,e=Xa(e),e!==null){var t=yo(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=lh(t),e!==null)return e;e=null}else if(n===31){if(e=sh(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return ss=e,null}function ab(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(l0()){case gh:return 2;case hh:return 8;case Hl:case s0:return 32;case mh:return 268435456;default:return 32}default:return 32}}var $u=!1,Ea=null,Ma=null,Ra=null,bo=new Map,xo=new Map,ga=[],Fy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function th(e,t){switch(e){case"focusin":case"focusout":Ea=null;break;case"dragenter":case"dragleave":Ma=null;break;case"mouseover":case"mouseout":Ra=null;break;case"pointerover":case"pointerout":bo.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":xo.delete(t.pointerId)}}function Hr(e,t,n,a,i,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:r,targetContainers:[i]},t!==null&&(t=dr(t),t!==null&&nb(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Xy(e,t,n,a,i){switch(t){case"focusin":return Ea=Hr(Ea,e,t,n,a,i),!0;case"dragenter":return Ma=Hr(Ma,e,t,n,a,i),!0;case"mouseover":return Ra=Hr(Ra,e,t,n,a,i),!0;case"pointerover":var r=i.pointerId;return bo.set(r,Hr(bo.get(r)||null,e,t,n,a,i)),!0;case"gotpointercapture":return r=i.pointerId,xo.set(r,Hr(xo.get(r)||null,e,t,n,a,i)),!0}return!1}function ib(e){var t=Xa(e.target);if(t!==null){var n=yo(t);if(n!==null){if(t=n.tag,t===13){if(t=lh(n),t!==null){e.blockedOn=t,Nf(e.priority,function(){eh(n)});return}}else if(t===31){if(t=sh(n),t!==null){e.blockedOn=t,Nf(e.priority,function(){eh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ol(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ju(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);nu=a,n.target.dispatchEvent(a),nu=null}else return t=dr(n),t!==null&&nb(t),e.blockedOn=n,!1;t.shift()}return!0}function nh(e,t,n){Ol(e)&&n.delete(t)}function Zy(){$u=!1,Ea!==null&&Ol(Ea)&&(Ea=null),Ma!==null&&Ol(Ma)&&(Ma=null),Ra!==null&&Ol(Ra)&&(Ra=null),bo.forEach(nh),xo.forEach(nh)}function fl(e,t){e.blockedOn===t&&(e.blockedOn=null,$u||($u=!0,st.unstable_scheduleCallback(st.unstable_NormalPriority,Zy)))}var gl=null;function ah(e){gl!==e&&(gl=e,st.unstable_scheduleCallback(st.unstable_NormalPriority,function(){gl===e&&(gl=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],i=e[t+2];if(typeof a!="function"){if(Jd(a||n)===null)continue;break}var r=dr(n);r!==null&&(e.splice(t,3),t-=3,bu(r,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function cr(e){function t(s){return fl(s,e)}Ea!==null&&fl(Ea,e),Ma!==null&&fl(Ma,e),Ra!==null&&fl(Ra,e),bo.forEach(t),xo.forEach(t);for(var n=0;n<ga.length;n++){var a=ga[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<ga.length&&(n=ga[0],n.blockedOn===null);)ib(n),n.blockedOn===null&&ga.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],r=n[a+1],o=i[Pt]||null;if(typeof r=="function")o||ah(n);else if(o){var l=null;if(r&&r.hasAttribute("formAction")){if(i=r,o=r[Pt]||null)l=o.formAction;else if(Jd(i)!==null)continue}else l=o.action;typeof l=="function"?n[a+1]=l:(n.splice(a,3),a-=3),ah(n)}}}function rb(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(o){return i=o})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function $d(e){this._internalRoot=e}Ns.prototype.render=$d.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(N(409));var n=t.current,a=Zt();tb(n,a,e,t,null,null)};Ns.prototype.unmount=$d.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;tb(e.current,2,null,e,null,null),Cs(),t[ur]=null}};function Ns(e){this._internalRoot=e}Ns.prototype.unstable_scheduleHydration=function(e){if(e){var t=kh();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ga.length&&t!==0&&t<ga[n].priority;n++);ga.splice(n,0,e),n===0&&ib(e)}};var ih=rh.version;if(ih!=="19.3.1")throw Error(N(527,ih,"19.3.1"));Ne.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(N(188)):(e=Object.keys(e).join(","),Error(N(268,e)));return e=K1(t),e=e!==null?ch(e):null,e=e===null?null:e.stateNode,e};var Ky={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:le,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ur=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ur.isDisabled&&Ur.supportsFiber))try{wo=Ur.inject(Ky),Ft=Ur}catch{}var Ur;Es.createRoot=function(e,t){if(!oh(e))throw Error(N(299));var n=!1,a="",i=Pm,r=Im,o=Vm;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=$v(e,1,!1,null,null,n,a,null,i,r,o,rb),e[ur]=t.current,Gd(e),new $d(t)};Es.hydrateRoot=function(e,t,n){if(!oh(e))throw Error(N(299));var a=!1,i="",r=Pm,o=Im,l=Vm,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(o=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=$v(e,1,!0,t,n??null,a,i,s,r,o,l,rb),t.context=eb(null),n=t.current,a=Zt(),a=ad(a),i=Sa(a),i.callback=null,Ca(n,i,a),n=a,t.current.lanes=n,So(t,n),Hn(t),e[ur]=t.current,Gd(e),new Ns(t)};Es.version="19.3.1"});var cb=kn((A2,sb)=>{"use strict";function lb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(lb)}catch(e){console.error(e)}}lb(),sb.exports=ob()});var hb=kn(Ds=>{"use strict";var cw=Symbol.for("react.transitional.element"),uw=Symbol.for("react.fragment");function gb(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var i in t)i!=="key"&&(n[i]=t[i])}else n=t;return t=n.ref,{$$typeof:cw,type:e,key:a,ref:t!==void 0?t:null,props:n}}Ds.Fragment=uw;Ds.jsx=gb;Ds.jsxs=gb});var Ve=kn((E2,mb)=>{"use strict";mb.exports=hb()});var ve=fe(Nt(),1),f1=fe(cb(),1);var ke=fe(Nt(),1);var Un=fe(Nt(),1);function un(e){let t=String(e??"").trim().toLowerCase();return t?t==="read_image"?"readImage":t==="read"||t==="read_file"?"read":t==="grep"||t==="glob"||t.endsWith("_inspect")?"search":t==="write"||t==="write_file"?"write":t==="edit"||t==="edit_file"||t==="apply_patch"?"edit":t==="bash"||t==="pwsh"||t==="exec_command"||t==="write_stdin"||t.startsWith("terminal_")?"commands":t==="run_code"?"code":t==="web_search"?"webSearch":t==="web_fetch"?"webFetch":t==="subagent"||t.startsWith("subagent_")?"subagents":t==="todo_write"||t==="create_goal"||t==="update_goal"||t==="get_goal"?"plan":t==="ask_user_question"||t==="request_user_input"?"questions":"tools":"tools"}function Tt(e,t=64){let n=e.replace(/\s+/g," ").trim();return n?n.length>t?`${n.slice(0,t-1)}\u2026`:n:""}function ep(e){let t=e.trim().replace(/^\/Users\/[^/]+\//,"~/");if(t.length<=56)return t;let n=t.split("/").filter(Boolean);return n.length<=3?Tt(t,56):`\u2026/${n.slice(-3).join("/")}`}function tp(e){let t=e.trim();try{let n=new URL(t),a=n.pathname&&n.pathname!=="/"?n.pathname:"";return Tt(`${n.host}${a}`,56)}catch{return Tt(t,56)}}function ap(e){if(!e)return null;if(typeof e=="object"&&!Array.isArray(e))return e;if(typeof e=="string"){let t=e.trim();if(t.startsWith("{")&&t.endsWith("}"))try{let n=JSON.parse(t);if(n&&typeof n=="object"&&!Array.isArray(n))return n}catch{return null}}return null}function Jt(e,t){for(let n of t){let a=e[n];if(typeof a=="string"&&a.trim())return a.trim()}}function ub(e,t){for(let n of t){let a=e[n];if(typeof a=="string"&&a.trim())return a.replace(/\r\n/g,`
`)}}function Wy(e){return e.replace(/\\n/g,`
`).replace(/\\r/g,"\r").replace(/\\t/g,"	").replace(/\\"/g,'"').replace(/\\\\/g,"\\")}function db(e,t){let n=e.trim();if(n.startsWith("{"))for(let a of t){let r=new RegExp(`"${a}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)(?:"|$)`).exec(n);if(r&&r[1]){let o=Wy(r[1]);if(o.trim())return o}}}function Ms(e){let t=e.trim();return t.startsWith("{")&&(t.endsWith("}")||/"(?:code|description|script|source|command|file_path|path)"\s*:/.test(t))}function vr(e){let t=typeof e.input=="string"?e.input:"",n=typeof e.summary=="string"?e.summary.trim():"",a=ap(t),i=Ms(n)?ap(n):null,r=(typeof e.code=="string"&&e.code.trim()?e.code.replace(/\r\n/g,`
`):"")||(a?ub(a,["code","script","source"])??"":"")||(i?ub(i,["code","script","source"])??"":"");!r&&t.trim().startsWith("{")&&(r=db(t,["code","script","source"])??""),!r&&t.trim()&&!Ms(t)&&(r=t.replace(/\r\n/g,`
`));let o=(a?Jt(a,["description","title","label","summary"])??"":"")||(i?Jt(i,["description","title","label","summary"])??"":"");if(!o&&n&&!Ms(n)&&(o=n),!o&&t.trim().startsWith("{")){let l=db(t,["description","title","label","summary"]);l&&(o=l.trim())}return{description:o.trim(),code:r,rawInput:t}}function ra(e,t){if(t==null)return;let n=un(e),a=ap(t);if(a){if(n==="read"||n==="readImage"||n==="write"||n==="edit"){let r=Jt(a,["file_path","filePath","path","target_file","filename","file"]);if(r)return ep(r)}if(n==="search"){let r=Jt(a,["pattern","query","glob","path","dir","directory"]);if(r)return Tt(r)}if(n==="commands"){let r=Jt(a,["command","cmd","script","chars","input"]);if(r)return Tt(r)}if(n==="code"){let r=Jt(a,["description","title","label","summary"]);if(r)return Tt(r);let o=Jt(a,["code","script","source"]);if(o){let l=o.split(`
`).map(s=>s.trim()).find(s=>s&&!s.startsWith("#")&&!s.startsWith("//")&&!s.startsWith("/*"));if(l)return Tt(l)}}if(n==="webSearch"){let r=Jt(a,["query","q","search_term"]);if(r)return Tt(r)}if(n==="webFetch"){let r=Jt(a,["url","uri","href"]);if(r)return tp(r)}if(n==="subagents"){let r=Jt(a,["description","task","title","name","prompt"]);if(r)return Tt(r)}if(n==="plan"){let r=Jt(a,["title","goal","summary","description"]);if(r)return Tt(r)}if(n==="questions"){let r=Jt(a,["question","title","header","prompt"]);if(r)return Tt(r)}let i=Jt(a,["file_path","filePath","path","query","pattern","command","cmd","url","description","title","name","summary"]);return i?i.startsWith("http://")||i.startsWith("https://")?tp(i):i.includes("/")&&!i.includes(" ")?ep(i):Tt(i):void 0}if(typeof t=="string"){let i=t.trim();if(!i)return;if(n==="code"&&Ms(i)){let r=vr({name:e,input:i});if(r.description)return Tt(r.description);if(r.code){let o=r.code.split(`
`).map(l=>l.trim()).find(l=>l&&!l.startsWith("#")&&!l.startsWith("//")&&!l.startsWith("/*"));if(o)return Tt(o)}return}return(n==="read"||n==="readImage"||n==="write"||n==="edit")&&i.includes("/")&&!i.includes(" ")?ep(i):n==="webFetch"&&(i.startsWith("http://")||i.startsWith("https://"))?tp(i):Tt(i)}}var Jy={read:"\u5DF2\u8BFB\u53D6\u6587\u4EF6",readImage:"\u5DF2\u8BFB\u53D6\u56FE\u7247",write:"\u5DF2\u5199\u5165\u6587\u4EF6",search:"\u5DF2\u641C\u7D22\u4EE3\u7801",edit:"\u4FEE\u6539\u4E86\u6587\u4EF6",commands:"\u6267\u884C\u4E86\u547D\u4EE4",code:"\u8FD0\u884C\u4E86\u4EE3\u7801",webSearch:"\u641C\u7D22\u4E86\u7F51\u9875",webFetch:"\u83B7\u53D6\u4E86\u7F51\u9875",subagents:"\u534F\u8C03\u4E86\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u4E86\u8BA1\u5212",questions:"\u5B8C\u6210\u4E86\u63D0\u95EE",tools:"\u8C03\u7528\u4E86\u5DE5\u5177",context:"\u5DF2\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u5DF2\u5B8C\u6210\u5206\u6790"},$y={read:"Read files",readImage:"Read images",write:"Wrote files",search:"Searched code",edit:"Edited files",commands:"Ran commands",code:"Ran code",webSearch:"Searched the web",webFetch:"Fetched web pages",subagents:"Coordinated subagents",plan:"Updated plan",questions:"Asked questions",tools:"Used tools",context:"Loaded context",thinking:"Finished analyzing"};function zo(e){return e&&e.charAt(0).toLowerCase()+e.slice(1)}function ip(e,t="zh"){let n=t==="en";if(!e||e.length===0)return n?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let a=[];for(let u of e)if(typeof u=="string")u.trim()&&a.push(u);else if(u&&typeof u=="object"){if(Array.isArray(u.subCalls)&&u.subCalls.length>0)for(let d of u.subCalls)d&&typeof d.name=="string"&&d.name.trim()&&a.push(d.name);typeof u.name=="string"&&u.name.trim()&&a.push(u.name)}if(a.length===0)return n?"Finished analyzing":"\u5DF2\u5B8C\u6210\u5206\u6790";let i=new Map,r=new Map;a.forEach((u,d)=>{let f=un(u);i.set(f,(i.get(f)??0)+1),r.has(f)||r.set(f,d)});let o=[...i.keys()].sort((u,d)=>{let f=(i.get(d)??0)-(i.get(u)??0);return f!==0?f:(r.get(u)??0)-(r.get(d)??0)}),l=o.slice(0,3),s=o.length>3;if(n){let u=l.map(d=>$y[d]);return u.length===1?u[0]:u.length===2?`${u[0]} and ${zo(u[1])}`:s?`${u[0]}, ${zo(u[1])}, ${zo(u[2])}, etc.`:`${u[0]}, ${zo(u[1])}, and ${zo(u[2])}`}let c=l.map(u=>Jy[u]);if(c.length===1)return c[0];if(c.length===2)return c[0].startsWith("\u5DF2")&&c[1].startsWith("\u5DF2")?`${c[0]}\u548C${c[1].slice(1)}`:`${c[0]}\u3001${c[1]}`;let p=c.join("\u3001");return s?`${p}\u7B49`:p}var ew={read:"\u51C6\u5907\u8BFB\u53D6\u6587\u4EF6",readImage:"\u51C6\u5907\u8BFB\u53D6\u56FE\u7247",search:"\u51C6\u5907\u641C\u7D22\u4EE3\u7801",write:"\u51C6\u5907\u5199\u5165\u6587\u4EF6",edit:"\u51C6\u5907\u4FEE\u6539\u6587\u4EF6",commands:"\u51C6\u5907\u6267\u884C\u547D\u4EE4",code:"\u51C6\u5907\u8FD0\u884C\u4EE3\u7801",webSearch:"\u51C6\u5907\u8054\u7F51\u641C\u7D22",webFetch:"\u51C6\u5907\u83B7\u53D6\u7F51\u9875",subagents:"\u51C6\u5907\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u51C6\u5907\u66F4\u65B0\u8BA1\u5212",questions:"\u51C6\u5907\u63D0\u95EE",tools:"\u51C6\u5907\u8C03\u7528\u5DE5\u5177",context:"\u51C6\u5907\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u51C6\u5907\u601D\u8003"},tw={read:"Preparing to read files",readImage:"Preparing to read images",search:"Preparing to search code",write:"Preparing to write files",edit:"Preparing to edit files",commands:"Preparing to run command",code:"Preparing to run code",webSearch:"Preparing web search",webFetch:"Preparing to fetch page",subagents:"Preparing subagents",plan:"Preparing plan",questions:"Preparing question",tools:"Preparing tool call",context:"Preparing context",thinking:"Preparing to think"},nw={read:"\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6",readImage:"\u6B63\u5728\u8BFB\u53D6\u56FE\u7247",search:"\u6B63\u5728\u641C\u7D22\u4EE3\u7801",write:"\u6B63\u5728\u5199\u5165\u6587\u4EF6",edit:"\u6B63\u5728\u4FEE\u6539\u6587\u4EF6",commands:"\u6B63\u5728\u6267\u884C\u547D\u4EE4",code:"\u6B63\u5728\u8FD0\u884C\u4EE3\u7801",webSearch:"\u6B63\u5728\u8054\u7F51\u641C\u7D22",webFetch:"\u6B63\u5728\u83B7\u53D6\u7F51\u9875",subagents:"\u6B63\u5728\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u6B63\u5728\u66F4\u65B0\u8BA1\u5212",questions:"\u6B63\u5728\u7B49\u5F85\u56DE\u7B54",tools:"\u6B63\u5728\u8C03\u7528\u5DE5\u5177",context:"\u6B63\u5728\u52A0\u8F7D\u4E0A\u4E0B\u6587",thinking:"\u601D\u8003\u4E2D"},aw={read:"Reading files",readImage:"Reading image",search:"Searching code",write:"Writing files",edit:"Editing files",commands:"Running command",code:"Running code",webSearch:"Searching web",webFetch:"Fetching page",subagents:"Coordinating subagents",plan:"Updating plan",questions:"Waiting for answer",tools:"Running tool",context:"Loading context",thinking:"Thinking"};function oa(e,t,n=!1,a,i="zh"){let r=i==="en",o=t?Tt(t,64):"";if(n){let s=r?tw[e]:ew[e];return o?`${s} \xB7 ${o}`:s}if(e==="thinking"){if(a&&a.length>0){let s=ip(a,i);return r?`${s}, thinking next step`:`${s}\uFF0C\u601D\u8003\u4E0B\u4E00\u6B65`}return r?"Thinking":"\u601D\u8003\u4E2D"}let l=r?aw[e]:nw[e];return o?`${l} \xB7 ${o}`:l}var iw={read:"\u8BFB\u53D6\u6587\u4EF6",readImage:"\u8BFB\u53D6\u56FE\u7247",search:"\u641C\u7D22\u4EE3\u7801",write:"\u5199\u5165\u6587\u4EF6",edit:"\u4FEE\u6539\u6587\u4EF6",commands:"\u6267\u884C\u547D\u4EE4",code:"\u8FD0\u884C\u4EE3\u7801",webSearch:"\u8054\u7F51\u641C\u7D22",webFetch:"\u83B7\u53D6\u7F51\u9875",subagents:"\u534F\u8C03\u5B50\u667A\u80FD\u4F53",plan:"\u66F4\u65B0\u8BA1\u5212",questions:"\u53D1\u8D77\u63D0\u95EE",tools:"\u8C03\u7528\u5DE5\u5177",context:"\u4E0A\u4E0B\u6587\u6CE8\u5165",thinking:"\u601D\u8003"},rw={read:"Read file",readImage:"Read image",search:"Search code",write:"Write file",edit:"Edit file",commands:"Run command",code:"Run code",webSearch:"Web search",webFetch:"Fetch page",subagents:"Subagent",plan:"Update plan",questions:"Ask user",tools:"Tool call",context:"Context injection",thinking:"Thinking"};function Rs(e,t="zh"){let n=un(e);return n==="tools"&&e.trim()?e.trim():t==="en"?rw[n]:iw[n]}function ow(e,t="zh"){if(e==null||!Number.isFinite(e)||e<0)return"";let n=t==="en";if(e<1e3)return n?"<1s":"\u4E0D\u5230 1 \u79D2";let a=Math.max(1,Math.round(e/1e3));if(a<60)return n?`${a}s`:`${a} \u79D2`;let i=Math.floor(a/60),r=a%60;return n?r>0?`${i}m ${r}s`:`${i}m`:r>0?`${i} \u5206 ${r} \u79D2`:`${i} \u5206`}function pb(e){let t=e.locale??"zh",n=t==="en";if(e.error)return n?"Failed":"\u5904\u7406\u5931\u8D25";let a=ow(e.durationMs,t);return a?n?`Completed in ${a}`:a.startsWith("\u4E0D\u5230")?`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6${a}`:`\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6 ${a}`:n?"Completed":"\u5DF2\u5B8C\u6210"}function lw(e){return e.trim().replace(/^\/Users\/[^/]+\//,"~/")}function sw(e){let t=[],n=new Set,a=/(?:~\/|\/[^\s"'`<>()[\],;:]+\/)?(?:AGENTS|CLAUDE)\.md\b/gi,i;for(;(i=a.exec(e))!==null;){let r=lw(i[0]);n.has(r)||(n.add(r),t.push(r))}return t}function np(e,t,n){let a=e.trim();if(!a)return null;let i=(n??"").toLowerCase();if(i==="runtime-context")return{id:`ctx-${t}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:a};if(i==="skill-catalog"||i==="available_skills"||i==="skills")return{id:`ctx-${t}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:a};if(i==="time-context")return{id:`ctx-${t}-time-context`,label:"time-context",tags:["time-context"],content:a};let r=sw(a);if(r.length>0)return{id:`ctx-${t}-agents`,label:r.join(", "),tags:r,content:a};let o=a.toLowerCase();if(o.includes("runtime-context")||o.includes("runtime context")||o.includes("working directory")&&(o.includes("platform")||o.includes("shell")||o.includes("os"))||o.includes("operating system")&&o.includes("workspace"))return{id:`ctx-${t}-runtime-context`,label:"runtime-context",tags:["runtime-context"],content:a};if(o.includes("skill-catalog")||o.includes("available skills")||o.includes("skill.md"))return{id:`ctx-${t}-skill-catalog`,label:"skill-catalog",tags:["skill-catalog"],content:a};if(o.includes("time-context")||/\b(?:current\s+(?:date|time)|today'?s\s+date|local\s+time)\b/i.test(a))return{id:`ctx-${t}-time-context`,label:"time-context",tags:["time-context"],content:a};let l=n?n.trim():"system-reminder";return{id:`ctx-${t}-${l.replace(/[^a-z0-9_-]/gi,"").toLowerCase()||"context"}`,label:l,content:a}}function Oo(e){let t=String(e??"");if(!t)return[];let n=[],a=0,i=/<(runtime-context|skill-catalog|time-context|available_skills)\b[^>]*>([\s\S]*?)<\/\1>/gi,r=/<(system-reminder|skill_content)\b([^>]*)>([\s\S]*?)(?:<\/\1>|$)/gi,o;for(;(o=r.exec(t))!==null;){let l=o[1].toLowerCase(),s=o[2]??"",c=(o[3]??"").trim();if(!c)continue;if(l==="skill_content"){let x=/\bname\s*=\s*["']([^"']+)["']/i.exec(s)?.[1]?.trim()||"skill-content";n.push({id:`ctx-${a++}-skill`,label:x,tags:[x],content:c});continue}let p=!1;i.lastIndex=0;let u,d=[];for(;(u=i.exec(c))!==null;){p=!0,d.push([u.index,u.index+u[0].length]);let f=np(u[2],a++,u[1]);f&&n.push(f)}if(p){let f="",x=0;for(let[C,h]of d)f+=c.slice(x,C),x=h;f+=c.slice(x);let y=np(f,a++);y&&n.push(y)}else{let f=np(c,a++);f&&n.push(f)}}return n}function fb(e,t,n=500){let[a,i]=(0,Un.useState)(e),r=(0,Un.useRef)(Date.now()),o=(0,Un.useRef)(e),l=(0,Un.useRef)(null);return o.current=e,(0,Un.useEffect)(()=>{let s=()=>{l.current!==null&&(clearTimeout(l.current),l.current=null)};if(!t||n<=0){s(),a!==e&&(r.current=Date.now(),i(e));return}if(e===a){s();return}if(!a){s(),r.current=Date.now(),i(e);return}let c=Date.now()-r.current;if(c>=n){s(),r.current=Date.now(),i(e);return}s();let p=Math.max(16,n-c);return l.current=setTimeout(()=>{l.current=null,r.current=Date.now(),i(o.current)},p),s},[e,t,n,a]),t?a:e}function gi({active:e=!1,children:t,className:n,as:a="span"}){return Un.default.createElement(a,{className:n?`dui-shimmer ${n}`:"dui-shimmer","data-active":e?"true":"false"},t)}var E=fe(Ve(),1);function Pn({size:e=14,className:t}){let n=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,E.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dui-spinner ${t}`:"dui-spinner","aria-hidden":"true",focusable:"false",children:n.map((a,i)=>(0,E.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.25,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${a} 8 8)`},a))})}function vb({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})}function bb({size:e=13,className:t}){return(0,E.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,E.jsxs)("g",{transform:"rotate(180 8 8)",children:[(0,E.jsx)("path",{d:"M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z",fill:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.97571 14.5732L8.02421 2.34139",stroke:"currentColor"})]})})}function _o({size:e=12,className:t}){return(0,E.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,E.jsx)("path",{d:"M12.5 2.5H3.5C2.94772 2.5 2.5 2.94772 2.5 3.5V12.5C2.5 13.0523 2.94772 13.5 3.5 13.5H12.5C13.0523 13.5 13.5 13.0523 13.5 12.5V3.5C13.5 2.94772 13.0523 2.5 12.5 2.5Z",fill:"currentColor"})})}function xb({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:5,y:1.5,width:6,height:9,rx:3}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.35 8.675C3.075 11.3 5.2 13.125 8 13.125C10.8 13.125 12.925 11.3 13.65 8.675M8 13.125V15"})]})}function br({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.5 2.5L13.5 13.5",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M13.5 2.5L2.5 13.5",stroke:"currentColor"})]})}function In({size:e=12,className:t}){return(0,E.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.25 8.5L5.49732 11.7473C5.90519 12.1552 6.57263 12.1344 6.95426 11.7018L13.75 4",stroke:"currentColor"})})}function zs({size:e=12,className:t}){return(0,E.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6 12L9.29289 8.70711C9.68342 8.31658 9.68342 7.68342 9.29289 7.29289L6 4",stroke:"currentColor"})})}function hi({size:e=12,className:t}){return(0,E.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6",stroke:"currentColor"})})}function xr({size:e=14,className:t}){return(0,E.jsx)("svg",{width:e,height:e,viewBox:"1 1 14 14",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12 10L8.70711 6.70711C8.31658 6.31658 7.68342 6.31658 7.29289 6.70711L4 10",stroke:"currentColor"})})}function Os({size:e=13,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 2V14",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 8H14",stroke:"currentColor"})]})}function yb({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:6.5,stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4V8.5L11 10",stroke:"currentColor"})]})}function wb({size:e=13,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.28149 3.88831H14.7187",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.41602 3.88833V2.47962C5.41602 2.29282 5.52492 2.11366 5.71876 1.98157C5.9126 1.84948 6.17551 1.77527 6.44964 1.77527H9.55053C9.82466 1.77527 10.0876 1.84948 10.2814 1.98157C10.4753 2.11366 10.5842 2.29282 10.5842 2.47962V3.88833",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.57349 3.88831L3.19366 13.2943C3.21937 13.5502 3.33952 13.7872 3.53065 13.9593C3.72178 14.1313 3.97016 14.2259 4.22729 14.2246H11.7728C12.0299 14.2259 12.2783 14.1313 12.4694 13.9593C12.6605 13.7872 12.7807 13.5502 12.8064 13.2943L13.4266 3.88831",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.44946 6.98926V11.1238",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.55054 6.98926V11.1238",stroke:"currentColor"})]})}function kb({size:e=12,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.3329 7.91346C10.3996 7.95195 10.3996 8.04818 10.3329 8.08667L6.78304 10.1362C6.71638 10.1747 6.63304 10.1266 6.63304 10.0496L6.63304 5.95055C6.63304 5.87357 6.71638 5.82546 6.78304 5.86395L10.3329 7.91346Z",stroke:"currentColor"})]})}function rp({size:e=11,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01503 8.0001L5.6964 8.0001C6.41913 8.0001 6.78049 8.0001 7.12115 7.91951C7.4232 7.84804 7.71233 7.73014 7.97821 7.57C8.27809 7.38939 8.5364 7.13669 9.05303 6.63129L11.3281 4.40564",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.01221 7.9999L5.6964 7.9999C6.41913 7.9999 6.78049 7.9999 7.12115 8.08049C7.4232 8.15196 7.71233 8.26986 7.97821 8.43C8.27809 8.61061 8.5364 8.86331 9.05303 9.36871L11.3281 11.5944",stroke:"currentColor"}),(0,E.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:3.3079,r:1.56962,stroke:"currentColor"}),(0,E.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:12.4502,cy:12.6921,r:1.56962,stroke:"currentColor"})]})}function Bo({size:e=13,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:1.52075,y:4.07373,width:10.3932,height:10.3932,rx:2,stroke:"currentColor"}),(0,E.jsx)("path",{d:"M11.9792 1.53296C13.36 1.53296 14.4792 2.65225 14.4792 4.03296V9.42847C14.4792 10.3756 13.9521 11.1987 13.1755 11.6228V10.3298C13.3652 10.0787 13.4792 9.7674 13.4792 9.42847V4.03296C13.4792 3.20453 12.8077 2.53296 11.9792 2.53296H6.58374C6.27966 2.53301 5.99684 2.6235 5.7605 2.77905H4.42358C4.85652 2.03463 5.66056 1.53304 6.58374 1.53296H11.9792Z",fill:"currentColor"})]})}function Sb({size:e=13,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 4.29199V9.79199",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.708V11.708",stroke:"currentColor"})]})}function op({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,E.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V13.2246C13.9996 14.0489 13.3036 14.6738 12.5 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5ZM3.5 2.32617C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H12.5C12.8004 13.6738 12.9996 13.4489 13 13.2246V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5Z",fill:"currentColor"})]})}function Cb({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.5 5V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H5",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V5",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M14.5 11V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H11",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V11",stroke:"currentColor"}),(0,E.jsx)("circle",{vectorEffect:"non-scaling-stroke",cx:8,cy:8,r:3,stroke:"currentColor"})]})}function lp({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.875 3C5.875 6.33333 7.54167 8 10.875 8C7.54167 8 5.875 9.66667 5.875 13C5.875 9.66667 4.20833 8 0.875 8C4.20833 8 5.875 6.33333 5.875 3Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 1.55823C12.375 3.39156 13.2917 4.30823 15.125 4.30823C13.2917 4.30823 12.375 5.22489 12.375 7.05823C12.375 5.22489 11.4583 4.30823 9.625 4.30823C11.4583 4.30823 12.375 3.39156 12.375 1.55823Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M12.375 10.4418C12.375 11.7751 13.0417 12.4418 14.375 12.4418C13.0417 12.4418 12.375 13.1084 12.375 14.4418C12.375 13.1084 11.7083 12.4418 10.375 12.4418C11.7083 12.4418 12.375 11.7751 12.375 10.4418Z",stroke:"currentColor"})]})}function _s({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.58727 11.8586C9.55061 11.8586 11.9529 9.45637 11.9529 6.49304C11.9529 3.5297 9.55061 1.12744 6.58727 1.12744C3.62394 1.12744 1.22168 3.5297 1.22168 6.49304C1.22168 9.45637 3.62394 11.8586 6.58727 11.8586Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2991 10.3933L14.7783 14.8725",stroke:"currentColor"})]})}function sp({size:e=12,className:t,filled:n=!1}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z",fill:n?"currentColor":"none",stroke:"currentColor",strokeLinejoin:"round"}),(0,E.jsx)("path",{d:"M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z",fill:"currentColor"})]})}function Ab({size:e=12,className:t}){return(0,E.jsx)(dp,{size:e,className:t})}function cp({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5 2.5H3.5C3.23478 2.5 2.98043 2.60536 2.79289 2.79289C2.60536 2.98043 2.5 3.23478 2.5 3.5V13.5C2.5 13.7652 2.60536 14.0196 2.79289 14.2071C2.98043 14.3946 3.23478 14.5 3.5 14.5H12.5C12.7652 14.5 13.0196 14.3946 13.2071 14.2071C13.3946 14.0196 13.5 13.7652 13.5 13.5V3.5C13.5 3.23478 13.3946 2.98043 13.2071 2.79289C13.0196 2.60536 12.7652 2.5 12.5 2.5H11",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 0.5V7.5",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 5L8 7.5L10.5 5",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.5 11H10.5",stroke:"currentColor"})]})}function up({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:".75 .75 14.5 14.5",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 5.71481C12.9673 8.39663 14.1182 11.5938 12.8562 12.8559C11.5942 14.1179 8.39706 12.9669 5.71518 10.2851C3.03333 7.60323 1.88236 4.40608 3.14441 3.14403C4.40644 1.882 7.6036 3.03297 10.2854 5.71481Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M10.2854 10.2851C7.6036 12.9669 4.40644 14.1179 3.14441 12.8559C1.88236 11.5938 3.03333 8.39663 5.71518 5.71481C8.39706 3.03297 11.5942 1.882 12.8562 3.14403C14.1182 4.40608 12.9673 7.60323 10.2854 10.2851Z",stroke:"currentColor"}),(0,E.jsx)("path",{d:"M8.86291 8.0002C8.86291 8.47549 8.47762 8.86087 8.00224 8.86087C7.52694 8.86087 7.1416 8.47549 7.1416 8.0002C7.1416 7.52485 7.52694 7.13953 8.00224 7.13953C8.47762 7.13953 8.86291 7.52485 8.86291 8.0002Z",fill:"currentColor"})]})}function Tb({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2 3L7 8L2 13",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M9 13H14",stroke:"currentColor"})]})}function Nb({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.27612 1.5L4.52612 14.5",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.4739 1.5L9.72388 14.5",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.39868 5.5H14.0681",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M1.93188 10.5H13.6013",stroke:"currentColor"})]})}function dp({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8.85596 2.19971H4.19971C3.09514 2.19971 2.19971 3.09514 2.19971 4.19971V11.8003C2.19971 12.9049 3.09514 13.8003 4.19971 13.8003H11.8003C12.9049 13.8003 13.8003 12.9049 13.8003 11.8003V7.89893",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.7849 8.23878L13.888 2.13574",stroke:"currentColor"})]})}function Eb({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99986 14.0887C11.3626 14.0887 14.0886 11.3627 14.0886 7.99998C14.0886 4.63727 11.3626 1.91125 7.99986 1.91125C4.63715 1.91125 1.91113 4.63727 1.91113 7.99998C1.91113 11.3627 4.63715 14.0887 7.99986 14.0887Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.34619 8H13.6538",stroke:"currentColor",strokeLinecap:"square"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99976 14.0889C9.23509 14.0889 10.1743 11.3629 10.1743 8.00006C10.1743 4.63739 9.23509 1.91138 7.99976 1.91138",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M7.99973 14.0889C6.76445 14.0889 5.8252 11.3629 5.8252 8.00006C5.8252 4.63739 6.76445 1.91138 7.99973 1.91138",stroke:"currentColor"})]})}function pp({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M5.75 6.69646C5.75 6.29865 5.88196 5.90976 6.12919 5.57899C6.37643 5.24821 6.72783 4.99041 7.13896 4.83817C7.5501 4.68593 8.0025 4.6461 8.43895 4.72371C8.87541 4.80132 9.27632 4.99289 9.59099 5.27419C9.90566 5.55549 10.12 5.91388 10.2068 6.30406C10.2936 6.69423 10.249 7.09866 10.0787 7.4662C9.90843 7.83373 9.62004 8.14787 9.25003 8.36889C9.19476 8.4019 9.13803 8.43262 9.08004 8.46099C8.52566 8.73217 8 9.20817 8 9.82532",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M8 10.7416V11.7416",stroke:"currentColor"})]})}function Mb({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",strokeWidth:1,strokeLinecap:"round",strokeLinejoin:"round",className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("rect",{vectorEffect:"non-scaling-stroke",x:2.6,y:3.35,width:7.6,height:5.4,rx:1.8,stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M6.4 3.35V1.85",stroke:"currentColor"}),(0,E.jsx)("circle",{cx:5.05,cy:6.05,r:.65,fill:"currentColor"}),(0,E.jsx)("circle",{cx:7.75,cy:6.05,r:.65,fill:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M2.15 13.85C2.15 11.45 4 10.45 6.4 10.45C8.8 10.45 10.65 11.45 10.65 13.85",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.95 4.45H12.15C12.9 4.45 13.4 4.95 13.4 5.7V7.5C13.4 8.25 12.9 8.75 12.15 8.75H11.95",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M11.9 10.95C13.05 11.3 13.8 12.2 13.85 13.85",stroke:"currentColor"})]})}function Rb({size:e=14,className:t}){return(0,E.jsxs)("svg",{width:e,height:e,viewBox:".5 0 16 16",fill:"none",strokeWidth:1,className:t,"aria-hidden":"true",focusable:"false",children:[(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 5.90295H11.0625",stroke:"currentColor"}),(0,E.jsx)("path",{vectorEffect:"non-scaling-stroke",d:"M4.9375 9.02991H8.27841",stroke:"currentColor"}),(0,E.jsx)("path",{d:"M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V7.61328L13 8.68164V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H8.32812L7.39258 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5Z",fill:"currentColor"}),(0,E.jsx)("path",{d:"M8.97212 14.3693C9.17511 14.5723 9.37811 14.7753 9.5811 14.9783C9.67012 14.8953 9.75914 14.8123 9.84815 14.7293C11.4505 13.2352 13.0528 11.7411 14.6551 10.247C14.7441 10.164 14.8331 10.081 14.9221 9.99803C14.5989 9.6748 14.2756 9.35157 13.9524 9.02834C13.8694 9.11736 13.7864 9.20637 13.7034 9.29539C12.2093 10.8977 10.7152 12.5 9.22113 14.1023C9.13813 14.1913 9.05513 14.2803 8.97212 14.3693Z",fill:"currentColor"}),(0,E.jsx)("path",{d:"M11.6323 13.7841C11.6323 14.0395 11.6323 14.295 11.6323 14.5504C11.6812 14.5523 11.7301 14.5543 11.779 14.5562C12.659 14.5913 13.539 14.6263 14.419 14.6614C14.4679 14.6633 14.5168 14.6653 14.5657 14.6672C14.5657 14.3339 14.5657 14.0006 14.5657 13.6672C14.5168 13.6692 14.4679 13.6711 14.419 13.6731C13.539 13.7081 12.659 13.7432 11.779 13.7783C11.7301 13.7802 11.6812 13.7821 11.6323 13.7841Z",fill:"currentColor"})]})}var Ua=fe(Nt(),1);var G=fe(Ve(),1),dw=/^(?:(dsh-ui)|visual(?:-(svg|html|diagram|chart|dsh-ui))?)(?:\s+(.*))?$/i,Db=/^(?:https?:\/\/|mailto:|#|\/(?!\/))/i,pw=/^\[((?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*)\]$/i;function fw(e){if(!e)return{};let t={},n=/title\s*=\s*(?:"([^"]+)"|'([^']+)'|(\S+))/i.exec(e);n&&(t.title=(n[1]??n[2]??n[3]??"").trim());let a=/caption\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(e);a&&(t.caption=(a[1]??a[2]??"").trim());let i=/height\s*=\s*(\d{2,4})/i.exec(e);return i&&(t.height=Number(i[1])),t}function gw(e,t,n,a){let i=fw(t),r=n.trim(),o=e?e.toLowerCase():void 0;if(!o&&r.startsWith("{")&&r.endsWith("}"))try{let p=JSON.parse(r),u=p.kind;if((u==="svg"||u==="html"||u==="diagram"||u==="chart"||u==="dsh-ui")&&typeof p.content=="string")return{kind:u,title:typeof p.title=="string"?p.title:i.title,caption:typeof p.caption=="string"?p.caption:i.caption,content:p.content,aspectRatio:typeof p.aspectRatio=="string"?p.aspectRatio:void 0,height:typeof p.height=="number"?p.height:i.height,rawLanguage:"visual",closed:a}}catch{}let l=i.title,s=i.caption;if(!l){let p=/^<!--\s*title:\s*(.+?)\s*-->/i.exec(r);p&&(l=p[1].trim())}if(!s){let p=/<!--\s*caption:\s*(.+?)\s*-->/i.exec(r);p&&(s=p[1].trim())}return{kind:o??(/<svg[\s>]/i.test(r)?"svg":"html"),...l?{title:l}:{},...s?{caption:s}:{},content:r,...i.height?{height:i.height}:{},rawLanguage:o==="dsh-ui"?"dsh-ui":e?`visual-${e.toLowerCase()}`:"visual",closed:a}}function fp(e){let t=e.trim();return t.startsWith("|")&&(t=t.slice(1)),t.endsWith("|")&&(t=t.slice(0,-1)),t.split("|").map(n=>n.trim())}function hw(e){let t=e.trim();if(!t.includes("-"))return!1;let n=fp(t);return n.length>0&&n.every(a=>/^:?-{2,}:?$/.test(a))}function mw(e){let t=e,n="";for(;t.length>0;){let a=t[t.length-1];if(/[.,;:!?'"，。；：！？、]/.test(a)){n=a+n,t=t.slice(0,-1);continue}if(a===")"){let i=(t.match(/\(/g)||[]).length;if((t.match(/\)/g)||[]).length>i){n=a+n,t=t.slice(0,-1);continue}}if(a==="]"){let i=(t.match(/\[/g)||[]).length;if((t.match(/\]/g)||[]).length>i){n=a+n,t=t.slice(0,-1);continue}}break}return{url:t,trailing:n}}function vw(e){let t=String(e??"").replace(/\r\n/g,`
`).split(`
`),n=[],a=0;for(;a<t.length;){let i=t[a]??"",r=i.trim();if(!r){a+=1;continue}let o=/^(`{3,}|~{3,})\s*(.*)$/.exec(r);if(o){let c=o[1],p=c[0],u=c.length,d=(o[2]??"").trim(),f=[],x=!1;for(a+=1;a<t.length;){let C=(t[a]??"").trim();if(C.startsWith(p.repeat(u))&&C.replace(new RegExp(`\\${p}`,"g"),"").trim()===""){x=!0,a+=1;break}f.push(t[a]??""),a+=1}let y=dw.exec(d);if(y){let C=y[1]||y[2],h=y[3];n.push({type:"visual",payload:gw(C,h,f.join(`
`),x)})}else n.push({type:"code",lang:d.split(/\s+/)[0]||"",code:f.join(`
`),closed:x});continue}if(r.startsWith("$$")){let c=/^\$\$(.+)\$\$$/.exec(r);if(c){n.push({type:"math",latex:c[1].trim()}),a+=1;continue}let p=[],u=r.slice(2).trim();for(u&&p.push(u),a+=1;a<t.length;){let d=(t[a]??"").trim();if(d.endsWith("$$")){let f=d.slice(0,-2).trim();f&&p.push(f),a+=1;break}p.push(t[a]??""),a+=1}n.push({type:"math",latex:p.join(`
`).trim()});continue}if(r.startsWith("\\[")){let c=/^\\\[(.+)\\\]$/.exec(r);if(c){n.push({type:"math",latex:c[1].trim()}),a+=1;continue}let p=[],u=r.slice(2).trim();for(u&&p.push(u),a+=1;a<t.length;){let d=(t[a]??"").trim();if(d.endsWith("\\]")){let f=d.slice(0,-2).trim();f&&p.push(f),a+=1;break}p.push(t[a]??""),a+=1}n.push({type:"math",latex:p.join(`
`).trim()});continue}if(/^(?:---+|\*\*\*+|___+)$/.test(r)){n.push({type:"hr"}),a+=1;continue}let l=/^(#{1,4})\s+(.+)$/.exec(r);if(l){n.push({type:"heading",level:Math.min(4,l[1].length),text:l[2].trim()}),a+=1;continue}if(/^>\s?/.test(r)){let c=[];for(;a<t.length&&/^>\s?/.test((t[a]??"").trim());)c.push((t[a]??"").trim().replace(/^>\s?/,"")),a+=1;n.push({type:"blockquote",lines:c});continue}if(r.includes("|")&&a+1<t.length&&hw(t[a+1]??"")){let c=fp(i);a+=2;let p=[];for(;a<t.length;){let u=(t[a]??"").trim();if(!u||!u.includes("|"))break;p.push(fp(u)),a+=1}n.push({type:"table",headers:c,rows:p});continue}if(/^\s*[-*•]\s+/.test(i)){let c=[];for(;a<t.length&&/^\s*[-*•]\s+/.test(t[a]??"");)c.push((t[a]??"").replace(/^\s*[-*•]\s+/,"")),a+=1;n.push({type:"ul",items:c});continue}if(/^\s*\d+[.)]\s+/.test(i)){let c=[];for(;a<t.length&&/^\s*\d+[.)]\s+/.test(t[a]??"");)c.push((t[a]??"").replace(/^\s*\d+[.)]\s+/,"")),a+=1;n.push({type:"ol",items:c});continue}let s=[i];for(a+=1;a<t.length;){let c=t[a]??"",p=c.trim();if(!p||/^(`{3,}|~{3,})/.test(p)||p.startsWith("$$")||p.startsWith("\\[")||/^(#{1,4})\s+/.test(p)||/^>\s?/.test(p)||/^\s*[-*•]\s+/.test(c)||/^\s*\d+[.)]\s+/.test(c)||/^(?:---+|\*\*\*+|___+)$/.test(p))break;s.push(c),a+=1}n.push({type:"paragraph",text:s.join(`
`)})}return n}function bw(e){let t=[],n=/(`[^`\n]+`|\[\[[^\]\n]+?\]\]|\[(?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*\]|\[[^\]\n]+\]\([^)\n]+\)|\\\((?:[^\\\n]|\\(?!\)))+?\\\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+?(?<!\s)\*|\$(?!\$)(?!\s)[^$\n]+?(?<!\s)\$|https?:\/\/[^\s<>"\u3000-\u303f\uff00-\uffef\u4e00-\u9fff]+)/gi,a=0,i;for(;(i=n.exec(e))!==null;){i.index>a&&t.push({type:"text",value:e.slice(a,i.index)});let r=i[0];if(r.startsWith("`")&&r.endsWith("`"))t.push({type:"code",value:r.slice(1,-1)});else if(r.startsWith("[[")&&r.endsWith("]]")){let o=r.slice(2,-2),l=o.indexOf("|"),s=(l>=0?o.slice(0,l):o).trim(),c=(l>=0?o.slice(l+1):o).trim();s?t.push({type:"citation",citation:{kind:"note",raw:r,noteRef:s,label:c||s}}):t.push({type:"text",value:r})}else if(pw.test(r)){let l=r.slice(1,-1).split(/\s*[,，、;；]\s*/).filter(Boolean),s=[];for(let c of l){let p=/(\d+)/.exec(c);p&&s.push(Number(p[1]))}if(s.length===1)t.push({type:"citation",citation:{kind:"page",raw:r,page:s[0],label:`p.${s[0]}`}});else if(s.length>1)for(let c of s)t.push({type:"citation",citation:{kind:"page",raw:`[p.${c}]`,page:c,label:`p.${c}`}});else t.push({type:"text",value:r})}else if(r.startsWith("[")&&r.includes("](")&&r.endsWith(")")){let o=r.indexOf("]("),l=r.slice(1,o),s=r.slice(o+2,-1).trim();Db.test(s)?t.push({type:"link",label:l,href:s}):t.push({type:"text",value:l})}else if(r.startsWith("\\(")&&r.endsWith("\\)")){let o=r.slice(2,-2).trim();o?t.push({type:"math",value:o}):t.push({type:"text",value:r})}else if(r.startsWith("**")&&r.endsWith("**"))t.push({type:"bold",value:r.slice(2,-2)});else if(r.startsWith("~~")&&r.endsWith("~~"))t.push({type:"strike",value:r.slice(2,-2)});else if(r.startsWith("*")&&r.endsWith("*"))t.push({type:"italic",value:r.slice(1,-1)});else if(r.startsWith("$")&&r.endsWith("$")){let o=r.slice(1,-1);/^\d[\d.,]*(\s+(to|and|-|–)\s+)?/i.test(o)&&!/[\\^_=+\-*/(){}]/.test(o)?t.push({type:"text",value:r}):t.push({type:"math",value:o})}else if(/^https?:\/\//i.test(r)){let{url:o,trailing:l}=mw(r);o&&Db.test(o)?(t.push({type:"link",label:o,href:o}),l&&t.push({type:"text",value:l})):t.push({type:"text",value:r})}else t.push({type:"text",value:r});a=i.index+r.length}return a<e.length&&t.push({type:"text",value:e.slice(a)}),t}function xw(e,t){let n=globalThis?.katex;if(!n||typeof n.renderToString!="function")return null;try{let a=n.renderToString(e,{displayMode:t,throwOnError:!0,strict:!1});return typeof a=="string"&&a.length>0&&!a.includes("katex-error")?a:null}catch{return null}}function yw(e){return e.replace(/<script[\s\S]*?<\/script>/gi,"").replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi,"").replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,"").replace(/javascript\s*:/gi,"")}function ww({payload:e,locale:t}){return(0,G.jsx)("div",{className:"dui-tray dui-visual-skeleton",role:"status","aria-live":"polite",children:(0,G.jsxs)("div",{className:"dui-tray-inner dui-visual-skeleton-inner",children:[(0,G.jsxs)("div",{className:"dui-visual-skeleton-row",children:[(0,G.jsx)(Pn,{size:13,className:"dui-activity-spinner"}),(0,G.jsx)("span",{className:"dui-visual-skeleton-label",children:e.title?t==="en"?`Generating visual view: ${e.title}\u2026`:`\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\uFF1A${e.title}\u2026`:t==="en"?"Generating visual view\u2026":"\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\u2026"})]}),(0,G.jsxs)("div",{className:"dui-visual-skeleton-bars","aria-hidden":"true",children:[(0,G.jsx)("span",{className:"dui-skeleton-line",style:{width:"78%"}}),(0,G.jsx)("span",{className:"dui-skeleton-line",style:{width:"54%"}})]})]})})}function kw({payload:e,locale:t}){let[n,a]=(0,Ua.useState)(!1),i=(0,Ua.useMemo)(()=>e.kind==="svg"?yw(e.content):"",[e.kind,e.content]),r=()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(e.content).then(()=>{a(!0),window.setTimeout(()=>a(!1),1600)})};return(0,G.jsxs)("div",{className:"dui-tray dui-visual-fallback",children:[(0,G.jsxs)("div",{className:"dui-tray-head",children:[(0,G.jsxs)("div",{className:"dui-visual-fallback-meta",children:[(0,G.jsx)("span",{className:"dui-pill",children:e.kind.toUpperCase()}),e.title&&(0,G.jsx)("span",{className:"dui-visual-fallback-title",children:e.title})]}),(0,G.jsx)("button",{type:"button",className:"dui-icon-btn","aria-label":t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",title:t==="en"?"Copy source":"\u590D\u5236\u6E90\u7801",onClick:r,children:n?(0,G.jsx)(In,{size:12}):(0,G.jsx)(Bo,{size:12})})]}),(0,G.jsxs)("div",{className:"dui-tray-inner dui-visual-fallback-body",children:[e.kind==="svg"&&/<svg[\s>]/i.test(i)?(0,G.jsx)("div",{className:"dui-visual-svg-stage",dangerouslySetInnerHTML:{__html:i}}):e.kind==="html"?(0,G.jsx)("iframe",{className:"dui-visual-iframe",sandbox:"allow-scripts",title:e.title||"Visual preview",style:{height:e.height?`${Math.min(640,Math.max(160,e.height))}px`:"260px"},srcDoc:e.content}):(0,G.jsx)("pre",{className:"dui-md-pre",children:(0,G.jsx)("code",{children:e.content})}),e.caption&&(0,G.jsx)("p",{className:"dui-visual-caption",children:e.caption})]})]})}function Sw({lang:e,code:t,locale:n}){let[a,i]=(0,Ua.useState)(!1);return(0,G.jsxs)("div",{className:"dui-md-codewrap",children:[(0,G.jsxs)("div",{className:"dui-md-codebar",children:[(0,G.jsx)("span",{className:"dui-mono dui-md-codelang",children:e||"code"}),(0,G.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":n==="en"?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{typeof navigator<"u"&&navigator.clipboard?.writeText&&navigator.clipboard.writeText(t).then(()=>{i(!0),window.setTimeout(()=>i(!1),1600)})},children:[a?(0,G.jsx)(In,{size:11}):(0,G.jsx)(Bo,{size:11}),(0,G.jsx)("span",{children:a?n==="en"?"Copied":"\u5DF2\u590D\u5236":n==="en"?"Copy":"\u590D\u5236"})]})]}),(0,G.jsx)("pre",{className:"dui-md-pre",children:(0,G.jsx)("code",{children:t})})]})}function mi({text:e,className:t,locale:n="zh",streaming:a=!1,renderMath:i,renderVisualBlock:r,onCitationClick:o}){let l=(0,Ua.useMemo)(()=>vw(e),[e]),s=(u,d)=>{if(i)try{let f=i(u,d);if(f!=null)return f}catch{}else{let f=xw(u,d);if(f)return(0,G.jsx)("span",{className:"dui-md-katex",dangerouslySetInnerHTML:{__html:f}})}return d?(0,G.jsx)("pre",{className:"dui-md-pre",children:(0,G.jsx)("code",{children:u})}):(0,G.jsx)("code",{className:"dui-md-code",children:u})},c=(u,d=0)=>bw(u).map((x,y)=>{switch(x.type){case"text":return(0,G.jsx)(Ua.default.Fragment,{children:x.value},y);case"code":return(0,G.jsx)("code",{className:"dui-md-code",children:x.value},y);case"bold":return(0,G.jsx)("strong",{children:d<3?c(x.value,d+1):x.value},y);case"italic":return(0,G.jsx)("em",{children:d<3?c(x.value,d+1):x.value},y);case"strike":return(0,G.jsx)("del",{children:d<3?c(x.value,d+1):x.value},y);case"math":return(0,G.jsx)("span",{className:"dui-md-math-inline",children:s(x.value,!1)},y);case"link":return(0,G.jsx)("a",{className:"dui-md-link",href:x.href,target:x.href.startsWith("#")?void 0:"_blank",rel:"noopener noreferrer",children:x.label},y);case"citation":{let C=x.citation;return(0,G.jsx)("button",{type:"button",className:"dui-citation-pill dui-num","data-kind":C.kind,title:C.kind==="page"?`${n==="en"?"Jump to page":"\u8DF3\u8F6C\u5230\u7B2C"} ${C.page}`:C.noteRef,onClick:()=>o?.(C),children:C.label},y)}}}),p=0;return(0,G.jsx)("div",{className:t?`dui-md ${t}`:"dui-md",children:l.map((u,d)=>{switch(u.type){case"heading":{let f=`dui-md-heading dui-md-h${u.level}`;return(0,G.jsx)("p",{className:f,role:"heading","aria-level":u.level+1,children:c(u.text)},d)}case"paragraph":return(0,G.jsx)("p",{className:"dui-md-p",children:c(u.text)},d);case"code":return(0,G.jsx)(Sw,{lang:u.lang,code:u.code,locale:n},d);case"visual":{let f=p++;return a&&u.payload.closed===!1?(0,G.jsx)("div",{className:"dui-md-visual",children:(0,G.jsx)(ww,{payload:u.payload,locale:n})},d):(0,G.jsx)("div",{className:"dui-md-visual",children:r?r(u.payload,f):(0,G.jsx)(kw,{payload:u.payload,locale:n})},d)}case"math":return(0,G.jsx)("div",{className:"dui-md-math-block",children:s(u.latex,!0)},d);case"ul":return(0,G.jsx)("ul",{className:"dui-md-list",children:u.items.map((f,x)=>(0,G.jsx)("li",{children:c(f)},x))},d);case"ol":return(0,G.jsx)("ol",{className:"dui-md-list",children:u.items.map((f,x)=>(0,G.jsx)("li",{children:c(f)},x))},d);case"blockquote":return(0,G.jsx)("div",{className:"dui-md-quote",role:"note",children:u.lines.map((f,x)=>(0,G.jsx)("p",{className:"dui-md-p",children:c(f)},x))},d);case"table":return(0,G.jsx)("div",{className:"dui-md-table-wrap",children:(0,G.jsxs)("table",{className:"dui-md-table",children:[(0,G.jsx)("thead",{children:(0,G.jsx)("tr",{children:u.headers.map((f,x)=>(0,G.jsx)("th",{children:c(f)},x))})}),(0,G.jsx)("tbody",{children:u.rows.map((f,x)=>(0,G.jsx)("tr",{children:f.map((y,C)=>(0,G.jsx)("td",{children:c(y)},C))},x))})]})},d);case"hr":return(0,G.jsx)("hr",{className:"dui-md-hr"},d)}})})}var $e=fe(Nt(),1);var K=fe(Ve(),1),Cw=["pinned","today","yesterday","last7days","older"];function zb(e){if(e==null||e==="")return null;let t=typeof e=="number"?e:Date.parse(e);return Number.isFinite(t)?t:null}function Aw(e,t){let n=t==="en";switch(e){case"pinned":return n?"Pinned":"\u7F6E\u9876";case"today":return n?"Today":"\u4ECA\u5929";case"yesterday":return n?"Yesterday":"\u6628\u5929";case"last7days":return n?"Last 7 days":"\u8FD1 7 \u5929";case"older":return n?"Older":"\u66F4\u65E9"}}function Lo(e,t="\u65B0\u5BF9\u8BDD"){let n=String(e??"");if(!n.trim())return t;n=n.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi," ").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi," ").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi," ").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi," ").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi," ");let a=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*([\s\S]+)$/.exec(n);return a&&a[1].trim()&&(n=a[1]),n=n.replace(/(?:`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:`{3,}|~{3,})/g," ").replace(/(?:`{3,}|~{3,})[^\n]*[\s\S]*$/g," "),n=n.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]]+)\]\]/g,"$1").replace(/!\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/`([^`]+)`/g,"$1").replace(/^[#>\s\-*•]+/gm,"").replace(/^\s*\d+[.)]\s+/gm,"").replace(/(\*\*|__|~~|\*|_)/g,"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim(),n?n.length<=48?n:`${n.slice(0,47).trimEnd()}\u2026`:t}function Tw(e,t){let n=zb(e);if(n===null)return e?String(e):"";let a=Math.max(0,Math.floor((Date.now()-n)/1e3));if(a<45)return t==="en"?"Just now":"\u521A\u521A";let i=Math.floor(a/60);if(i<60)return t==="en"?`${i}m ago`:`${i} \u5206\u949F\u524D`;let r=Math.floor(i/60);if(r<24)return t==="en"?`${r}h ago`:`${r} \u5C0F\u65F6\u524D`;let o=Math.floor(r/24);if(o===1)return t==="en"?"Yesterday":"\u6628\u5929";if(o<7)return t==="en"?`${o}d ago`:`${o} \u5929\u524D`;let l=new Date(n);return`${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")}`}function Nw(e,t){let n=t?.locale??"zh",a=t?.nowMs??Date.now(),i=new Date(a),r=new Date(i.getFullYear(),i.getMonth(),i.getDate()).getTime(),o=r-864e5,l=r-7*864e5,s={pinned:[],today:[],yesterday:[],last7days:[],older:[]};e.forEach((p,u)=>{let d=zb(p.updatedAt),f={item:p,ts:d??-1/0,idx:u};p.pinned?s.pinned.push(f):d!==null&&d>=r?s.today.push(f):d!==null&&d>=o?s.yesterday.push(f):d!==null&&d>=l?s.last7days.push(f):s.older.push(f)});let c=[];for(let p of Cw){let u=s[p];u.length!==0&&(u.sort((d,f)=>f.ts!==d.ts?f.ts-d.ts:d.idx-f.idx),c.push({key:p,label:Aw(p,n),items:u.map(d=>d.item)}))}return c}function Ob({sessions:e,activeSessionId:t,locale:n="zh",scopeFilters:a,activeScopeFilter:i,onScopeFilterChange:r,onSelectSession:o,onNewSession:l,onDeleteSession:s,onRenameSession:c,onTogglePinSession:p,onClose:u,pageSize:d=25,nowMs:f,className:x}){let y=n==="en",C=Math.max(1,Math.floor(d)),[h,g]=(0,$e.useState)(""),[m,b]=(0,$e.useState)(C),[w,T]=(0,$e.useState)(-1),[M,R]=(0,$e.useState)(null),[I,U]=(0,$e.useState)(""),[ie,Y]=(0,$e.useState)(null),V=(0,$e.useRef)(null),z=(0,$e.useRef)(null),W=(0,$e.useRef)(null);(0,$e.useEffect)(()=>{b(C),T(-1)},[h,i,C]),(0,$e.useEffect)(()=>{M&&z.current&&(z.current.focus(),z.current.select())},[M]),(0,$e.useEffect)(()=>{ie&&W.current&&W.current.focus()},[ie]);let X=(0,$e.useMemo)(()=>{let O=h.trim().toLowerCase();return O?e.filter(B=>{let ee=Lo(B.title,"").toLowerCase(),se=(B.title||"").toLowerCase(),me=(B.preview||"").toLowerCase(),H=(B.scopeLabel||"").toLowerCase();return ee.includes(O)||se.includes(O)||me.includes(O)||H.includes(O)}):e},[e,h]),te=(0,$e.useMemo)(()=>Nw(X,{locale:n,nowMs:f}),[X,n,f]),{visibleGroups:oe,flatVisibleItems:F,totalMatchedCount:ue,remainingCount:he}=(0,$e.useMemo)(()=>{let O=[],B=[],ee=m,se=0;for(let me of te){if(se+=me.items.length,ee<=0)continue;let H=me.items.slice(0,ee);H.length>0&&(B.push({key:me.key,label:me.label,totalInGroup:me.items.length,items:H}),O.push(...H),ee-=H.length)}return{visibleGroups:B,flatVisibleItems:O,totalMatchedCount:se,remainingCount:Math.max(0,se-O.length)}},[te,m]),k=(0,$e.useCallback)(O=>{let B=I.trim();R(null),B&&c&&c(O,B)},[I,c]),D=(0,$e.useCallback)(O=>{Y(null),R(O.id),U(Lo(O.title,y?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"))},[y]),_=O=>{if(M){O.key==="Escape"&&(O.preventDefault(),O.stopPropagation(),R(null));return}if(ie){O.key==="Escape"&&(O.preventDefault(),O.stopPropagation(),Y(null));return}if(O.key==="ArrowDown"){if(F.length===0)return;O.preventDefault(),T(B=>(B+1)%F.length)}else if(O.key==="ArrowUp"){if(F.length===0)return;O.preventDefault(),T(B=>B<=0?F.length-1:B-1)}else if(O.key==="Enter"&&w>=0&&w<F.length){let B=F[w];B&&(O.preventDefault(),o?.(B.id),u?.())}else O.key==="Escape"&&(O.preventDefault(),O.stopPropagation(),h?g(""):u?.())},re=0;return(0,K.jsxs)("div",{className:x?`dui-history-panel ${x}`:"dui-history-panel",role:"dialog","aria-label":y?"Conversation history":"\u5386\u53F2\u5BF9\u8BDD\u5217\u8868",onKeyDown:_,children:[(0,K.jsxs)("div",{className:"dui-history-drawer-head",children:[(0,K.jsxs)("div",{className:"dui-history-drawer-head-left",children:[(0,K.jsx)("span",{className:"dui-history-drawer-title",children:y?"History":"\u5386\u53F2\u5BF9\u8BDD"}),e.length>0&&(0,K.jsx)("span",{className:"dui-history-count dui-num",children:e.length})]}),l&&(0,K.jsxs)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{u?.(),l()},children:[(0,K.jsx)(Os,{size:12}),(0,K.jsx)("span",{children:y?"New chat":"\u65B0\u5EFA\u5BF9\u8BDD"})]})]}),(0,K.jsxs)("div",{className:"dui-history-controls",children:[(0,K.jsxs)("div",{className:"dui-history-search-box",children:[(0,K.jsx)(_s,{size:13,className:"dui-history-search-icon"}),(0,K.jsx)("input",{ref:V,type:"text",className:"dui-history-search-input",value:h,placeholder:y?"Search conversations\u2026":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD\u2026","aria-label":y?"Search conversations":"\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD",onChange:O=>g(O.target.value)}),h&&(0,K.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":y?"Clear search":"\u6E05\u9664\u641C\u7D22",onClick:()=>{g(""),V.current?.focus()},children:(0,K.jsx)(br,{size:11})})]}),a&&a.length>0&&(0,K.jsx)("div",{className:"dui-history-scopes",role:"tablist","aria-label":y?"Filter by scope":"\u6309\u8303\u56F4\u7B5B\u9009",children:a.map(O=>{let B=O.id===i;return(0,K.jsx)("button",{type:"button",role:"tab","aria-selected":B,className:"dui-history-scope-pill","data-active":B?"true":void 0,onClick:()=>r?.(O.id),children:O.label},O.id)})})]}),(0,K.jsx)("div",{className:"dui-history-list",role:"listbox","aria-label":y?"Conversations":"\u5BF9\u8BDD\u5217\u8868",children:e.length===0?(0,K.jsx)("div",{className:"dui-history-empty",children:y?"No past conversations yet.":"\u6682\u65E0\u5386\u53F2\u5BF9\u8BDD"}):ue===0?(0,K.jsxs)("div",{className:"dui-history-empty",children:[(0,K.jsx)("p",{className:"dui-history-empty-text",children:y?"No matching conversations.":"\u672A\u627E\u5230\u5339\u914D\u7684\u5BF9\u8BDD"}),h&&(0,K.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:()=>{g(""),V.current?.focus()},children:y?"Clear search":"\u6E05\u9664\u641C\u7D22"})]}):(0,K.jsxs)(K.Fragment,{children:[oe.map(O=>(0,K.jsxs)("div",{className:"dui-history-group","data-group":O.key,children:[(0,K.jsxs)("div",{className:"dui-history-group-head",children:[(0,K.jsx)("span",{className:"dui-history-group-label",children:O.label}),(0,K.jsx)("span",{className:"dui-history-group-count dui-num",children:O.totalInGroup})]}),O.items.map(B=>{let ee=re++,se=B.id===t||!!B.active,me=ee===w,H=M===B.id,ne=ie===B.id,J=Lo(B.title,y?"Untitled":"\u672A\u547D\u540D\u5BF9\u8BDD"),et=Tw(B.updatedAt,n),q=typeof B.messageCount=="number"&&B.messageCount>0?y?`${B.messageCount}`:`${B.messageCount} \u6761`:null;return(0,K.jsx)("div",{className:"dui-history-item","data-active":se?"true":void 0,"data-highlighted":me?"true":void 0,"data-confirming":ne?"true":void 0,role:"option","aria-selected":se,onMouseEnter:()=>T(ee),children:H?(0,K.jsxs)("div",{className:"dui-history-rename-row",children:[(0,K.jsx)("input",{ref:z,type:"text",className:"dui-history-rename-input",value:I,"aria-label":y?"Rename conversation":"\u91CD\u547D\u540D\u5BF9\u8BDD",onChange:P=>U(P.target.value),onBlur:()=>k(B.id),onKeyDown:P=>{P.nativeEvent.isComposing||(P.key==="Enter"?(P.preventDefault(),k(B.id)):P.key==="Escape"&&(P.preventDefault(),P.stopPropagation(),R(null)))}}),(0,K.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":y?"Save title":"\u4FDD\u5B58\u6807\u9898",onMouseDown:P=>P.preventDefault(),onClick:()=>k(B.id),children:(0,K.jsx)(In,{size:12})})]}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("button",{type:"button",className:"dui-history-item-main",onClick:()=>{Y(null),o?.(B.id),u?.()},children:[(0,K.jsxs)("div",{className:"dui-history-item-top",children:[(0,K.jsxs)("span",{className:"dui-history-item-title-wrap",children:[B.pinned&&(0,K.jsx)(sp,{size:11,filled:!0,className:"dui-history-pin-badge"}),(0,K.jsx)("span",{className:"dui-history-item-title",title:J,children:J})]}),(0,K.jsxs)("span",{className:"dui-history-item-meta dui-num",children:[q&&(0,K.jsx)("span",{className:"dui-history-item-count",children:q}),et&&(0,K.jsx)("span",{className:"dui-history-item-time",children:et})]})]}),(B.preview||B.scopeLabel)&&(0,K.jsxs)("div",{className:"dui-history-item-sub",children:[B.scopeLabel&&(0,K.jsx)("span",{className:"dui-history-item-scope",children:B.scopeLabel}),B.preview&&(0,K.jsx)("span",{className:"dui-history-item-preview",children:B.preview})]})]}),ne?(0,K.jsxs)("div",{className:"dui-history-delete-confirm",children:[(0,K.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-danger",onClick:P=>{P.stopPropagation(),Y(null),s?.(B.id)},children:y?"Confirm":"\u786E\u8BA4"}),(0,K.jsx)("button",{ref:W,type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle",onClick:P=>{P.stopPropagation(),Y(null)},children:y?"Cancel":"\u53D6\u6D88"})]}):(p||c||s)&&(0,K.jsxs)("div",{className:"dui-history-item-actions",children:[p&&(0,K.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":B.pinned?y?`Unpin ${J}`:`\u53D6\u6D88\u7F6E\u9876 ${J}`:y?`Pin ${J}`:`\u7F6E\u9876 ${J}`,title:B.pinned?y?"Unpin":"\u53D6\u6D88\u7F6E\u9876":y?"Pin":"\u7F6E\u9876",onClick:P=>{P.stopPropagation(),p(B.id,!B.pinned)},children:(0,K.jsx)(sp,{size:11,filled:!!B.pinned})}),c&&(0,K.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${y?"Rename":"\u91CD\u547D\u540D"} ${J}`,title:y?"Rename":"\u91CD\u547D\u540D",onClick:P=>{P.stopPropagation(),D(B)},children:(0,K.jsx)(Ab,{size:11})}),s&&(0,K.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-xs","aria-label":`${y?"Delete":"\u5220\u9664"} ${J}`,title:y?"Delete conversation":"\u5220\u9664\u6B64\u5BF9\u8BDD",onClick:P=>{P.stopPropagation(),R(null),Y(B.id)},children:(0,K.jsx)(wb,{size:11})})]})]})},B.id)})]},O.key)),he>0&&(0,K.jsx)("div",{className:"dui-history-more-wrap",children:(0,K.jsx)("button",{type:"button",className:"dui-btn dui-btn-xs dui-btn-subtle dui-history-more-btn dui-num",onClick:()=>b(O=>O+C),children:y?`Load more (${he} remaining)`:`\u52A0\u8F7D\u66F4\u591A\uFF08\u5269\u4F59 ${he} \u6761\uFF09`})})]})})]})}var ct=fe(Nt(),1);var Q=fe(Ve(),1),Ew=new Set(["pending","active","paused","blocked","done","retired"]),hp=["done","active","pending","blocked"];function gp(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Mw(e){return typeof e=="string"&&Ew.has(e)?e:"pending"}function Rw(e){return Array.isArray(e)&&e.length===2&&typeof e[0]=="number"&&Number.isFinite(e[0])&&e[0]>=0&&typeof e[1]=="number"&&Number.isFinite(e[1])&&e[1]>0?[e[0],e[1]]:[0,1]}function mp(e){if(!gp(e)||!Array.isArray(e.trees))return null;let t=[];for(let n of e.trees){if(!gp(n)||typeof n.id!="string")continue;let a=[];if(Array.isArray(n.tasks))for(let i of n.tasks)!gp(i)||typeof i.id!="string"||typeof i.title!="string"||a.push({id:i.id,parent:typeof i.parent=="string"?i.parent:null,title:i.title,description:typeof i.description=="string"?i.description:"",status:Mw(i.status),done:Rw(i.done),timeShare:typeof i.timeShare=="number"&&i.timeShare>0?i.timeShare:1,remaining:typeof i.remaining=="number"&&i.remaining>=0?i.remaining:void 0,mode:i.mode==="parallel"?"parallel":"serial",note:typeof i.note=="string"?i.note:"",details:typeof i.details=="string"?i.details:""});t.push({id:n.id,title:typeof n.title=="string"?n.title:void 0,tasks:a,createdAt:typeof n.createdAt=="number"?n.createdAt:void 0})}return{trees:t,activeTreeId:typeof e.activeTreeId=="string"?e.activeTreeId:null,error:typeof e.error=="string"?e.error:null}}function _b(e){return e==="active"||e==="blocked"?e:"pending"}function Dw(e){let t=new Map;for(let r of e){if(r.status==="retired")continue;let o=t.get(r.parent);o?o.push(r):t.set(r.parent,[r])}let n=new Map,a=new Set,i=(r,o)=>{if(a.has(r))return;a.add(r);let l=t.get(r);if(!l||l.length===0)return;let s=l.map(m=>{let b=m.done??[0,1],w=i(m.id,m.mode??"serial");if(w)return n.set(m.id,w),{task:m,measure:w};let T=m.status==="done"?1:Math.min(1,b[0]/b[1]),M={done:T,active:0,pending:0,blocked:0};M[_b(m.status)]=1-T;let R={progress:T,status:m.status,remaining:m.status==="done"?0:m.remaining??null,parts:M};return n.set(m.id,R),{task:m,measure:R}}),c=Math.max(...l.map(m=>m.timeShare??1)),p=s.reduce((m,{task:b})=>m+(b.timeShare??1)/c,0),u=s.map(({measure:m})=>m.status),d=u.every(m=>m==="done")?"done":u.includes("active")?"active":u.includes("blocked")?"blocked":u.includes("paused")?"paused":"pending",f=d==="done"?1:Math.min(.9999,s.reduce((m,{task:b,measure:w})=>m+(b.timeShare??1)/c*w.progress,0)/Math.max(1e-4,p)),x=s.map(({measure:m})=>m.remaining??0),y=s.some(({measure:m})=>m.remaining===null)?null:o==="parallel"?Math.max(...x):x.reduce((m,b)=>m+b,0),C={done:f,active:0,pending:0,blocked:0};for(let{task:m,measure:b}of s){let w=(m.timeShare??1)/c/Math.max(1e-4,p);for(let T of hp)C[T]+=w*b.parts[T]}C.done=f;let h=C.active+C.pending+C.blocked;if(h>0)for(let m of["active","pending","blocked"])C[m]=C[m]/h*(1-f);else C[_b(d)]=1-f;let g={progress:f,status:d,remaining:y,parts:C};return n.set(r,g),g};return i(null,"serial"),n}function Ho({timeline:e,running:t=!1,title:n,locale:a="zh",collapsible:i=!1,defaultCollapsed:r=!1,autoCollapseOnComplete:o=!1,suppressEmptyWorkingPill:l=!1,className:s}){let c=(0,ct.useMemo)(()=>mp(e),[e]),[p,u]=(0,ct.useState)(()=>new Set),d=(0,ct.useMemo)(()=>{if(!c||c.trees.length===0)return null;if(c.activeTreeId){let k=c.trees.find(D=>D.id===c.activeTreeId);if(k)return k}return c.trees[c.trees.length-1]??null},[c]),f=(0,ct.useMemo)(()=>d?d.tasks.filter(k=>k.status!=="retired"):[],[d]),x=(0,ct.useMemo)(()=>Dw(f),[f]),y=(0,ct.useMemo)(()=>{let k=new Map;for(let D of f){let _=k.get(D.parent);_?_.push(D):k.set(D.parent,[D])}return k},[f]),C=(0,ct.useMemo)(()=>{let k=new Map,D=O=>{let B=k.get(O);if(B)return B;let ee=y.get(O)??[];if(ee.length===0){let J={done:f.find(et=>et.id===O)?.status==="done"?1:0,total:1};return k.set(O,J),J}let se=0,me=0;for(let ne of ee){let J=D(ne.id);se+=J.done,me+=J.total}let H={done:se,total:me};return k.set(O,H),H},_=0,re=0;for(let O of f)(y.get(O.id)??[]).length===0&&(re+=1,O.status==="done"&&(_+=1)),D(O.id);return{cache:k,allDone:_,allTotal:re}},[f,y]),h=f.length>0&&(x.get(null)?.status==="done"||C.allTotal>0&&C.allDone>=C.allTotal),[g,m]=(0,ct.useState)(()=>i&&(r||o&&!t&&h)),b=(0,ct.useRef)(t),w=(0,ct.useRef)(h),T=(0,ct.useRef)(!1);(0,ct.useEffect)(()=>{let k=b.current,D=w.current;if(b.current=t,w.current=h,!(!i||!o)){if(k&&!t){m(!0);return}if(!k&&t&&!T.current){m(!1);return}!t&&!D&&h&&m(!0)}},[t,h,i,o]);let M=(0,ct.useCallback)(()=>{T.current=!0,m(k=>!k)},[]),R=(0,ct.useCallback)(k=>{u(D=>{let _=new Set(D);return _.has(k)?_.delete(k):_.add(k),_})},[]);if(!d||f.length===0)return t?l?null:(0,Q.jsx)("div",{className:"dui-inline-working",role:"status","aria-live":"polite",children:(0,Q.jsx)(gi,{active:!0,children:a==="en"?"Thinking":"\u601D\u8003\u4E2D"})}):null;let I=x.get(null)??{progress:0,status:t?"active":"pending",remaining:null,parts:{done:0,active:0,pending:1,blocked:0}},U=Math.round(I.progress*100),ie=Math.min(1,I.parts.done+I.parts.active),Y=y.get(null)??[],V=Y.length===1?Y[0]:void 0,W=V!==void 0&&(y.get(V.id)?.length??0)>0&&d.title!==void 0&&V.title.trim()===d.title.trim()?y.get(V.id)??[]:Y,X=n||d.title||(a==="en"?"Execution steps":"\u6267\u884C\u6B65\u9AA4"),te=k=>a==="en"?k==="blocked"?"Blocked":k==="paused"?"Paused":k:k==="blocked"?"\u5DF2\u963B\u585E":k==="paused"?"\u5DF2\u6682\u505C":k,oe=k=>k==="done"?(0,Q.jsx)("span",{className:"dui-step-icon","data-status":"done","aria-hidden":"true",children:(0,Q.jsx)(In,{size:10})}):k==="active"?(0,Q.jsx)("span",{className:"dui-step-icon","data-status":"active","aria-hidden":"true",children:(0,Q.jsx)(Pn,{size:13})}):k==="blocked"||k==="paused"?(0,Q.jsx)("span",{className:"dui-step-icon","data-status":k,"aria-hidden":"true",children:(0,Q.jsx)("span",{className:"dui-dot","data-state":k==="blocked"?"error":"warn"})}):(0,Q.jsx)("span",{className:"dui-step-icon","data-status":"pending","aria-hidden":"true"}),F=(k,D,_=!1)=>{let re=y.get(k.id)??[],O=re.length>0,ee=(x.get(k.id)??{progress:k.status==="done"?1:0,status:k.status,remaining:k.remaining??null,parts:{done:0,active:0,pending:1,blocked:0}}).status,se=O&&p.has(k.id),me=C.cache.get(k.id),H=O&&k.mode==="parallel"&&re.length>1,ne=!O&&!!k.note&&(ee==="active"||ee==="blocked"||ee==="paused"),J=(0,Q.jsxs)(Q.Fragment,{children:[oe(ee),(0,Q.jsxs)("div",{className:"dui-step-content",children:[(0,Q.jsxs)("div",{className:"dui-step-primary",children:[(0,Q.jsx)("span",{className:O||ee==="active"?"dui-step-title dui-step-title-strong":"dui-step-title",title:k.title,children:k.title}),O&&k.mode==="parallel"&&(0,Q.jsxs)("span",{className:"dui-pill","data-tone":"accent",children:[(0,Q.jsx)(rp,{size:10}),(0,Q.jsx)("span",{children:a==="en"?"Parallel":"\u5E76\u884C"})]}),(0,Q.jsxs)("span",{className:"dui-step-meta dui-num",children:[!O&&(ee==="blocked"||ee==="paused")&&(0,Q.jsx)("span",{className:"dui-pill","data-tone":ee==="blocked"?"danger":"warn",children:te(ee)}),O&&me&&(0,Q.jsxs)("span",{children:[me.done,"/",me.total]}),O&&(0,Q.jsx)("span",{className:"dui-step-caret","data-open":se?void 0:"true","aria-hidden":"true",children:(0,Q.jsx)(zs,{size:12})})]})]}),ne&&(0,Q.jsx)("span",{className:"dui-step-note",title:k.note,children:k.note})]})]}),et=O?(0,Q.jsx)("button",{type:"button",className:"dui-step-row dui-step-row-btn","data-status":ee==="active"&&D>0?"active":ee==="blocked"?"blocked":void 0,"aria-expanded":!se,onClick:()=>R(k.id),children:J}):(0,Q.jsx)("div",{className:"dui-step-row","data-status":ee,children:J}),q=re.length>0?(0,Q.jsx)("div",{className:"dui-collapse","data-open":se?void 0:"true",children:(0,Q.jsx)("div",{className:"dui-collapse-body",children:H?(0,Q.jsx)("div",{className:"dui-step-parallel-grid",children:re.map((P,S)=>(0,Q.jsxs)("div",{className:"dui-step-lane",children:[(0,Q.jsxs)("div",{className:"dui-step-lane-caption",children:[(0,Q.jsx)(rp,{size:10}),(0,Q.jsx)("span",{children:a==="en"?`Branch ${S+1}`:`\u5206\u652F ${S+1}`})]}),F(P,D+1,!0)]},P.id))}):(0,Q.jsx)("div",{className:"dui-step-children",children:re.map(P=>F(P,D+1,!1))})})}):null;return _?(0,Q.jsxs)("div",{children:[et,q]},k.id):(0,Q.jsxs)("div",{className:"dui-step-group",children:[et,q]},k.id)},ue=a==="en"?`${C.allDone}/${C.allTotal} steps`:`${C.allDone}/${C.allTotal} \u6B65`,he=i&&g;return(0,Q.jsx)("div",{className:s?`dui-step-wrap ${s}`:"dui-step-wrap","data-collapsed":he?"true":void 0,role:"region","aria-label":X,children:he?(0,Q.jsxs)("button",{type:"button",className:"dui-step-compact-strip","aria-expanded":!1,onClick:M,children:[(0,Q.jsxs)("span",{className:"dui-step-overview-left",children:[(0,Q.jsx)("span",{className:"dui-step-caret","aria-hidden":"true",children:(0,Q.jsx)(zs,{size:12})}),(0,Q.jsx)("span",{className:"dui-step-compact-title",title:X,children:X}),(0,Q.jsx)("span",{className:"dui-step-compact-sep","aria-hidden":"true",children:"\xB7"}),(0,Q.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[ue," \xB7 ",U,"%"]})]}),(0,Q.jsx)("span",{className:"dui-progress-track dui-progress-track-inline",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":U,"aria-label":X,children:hp.map(k=>(0,Q.jsx)("span",{className:"dui-progress-seg","data-part":k,style:{width:`${Math.max(0,Math.min(1,I.parts[k]))*100}%`}},k))})]}):(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)("div",{className:"dui-step-overview",children:[i?(0,Q.jsxs)("button",{type:"button",className:"dui-step-overview-toggle","aria-expanded":!0,onClick:M,children:[(0,Q.jsxs)("span",{className:"dui-step-overview-left",children:[(0,Q.jsx)("span",{className:"dui-step-caret","data-open":"true","aria-hidden":"true",children:(0,Q.jsx)(zs,{size:12})}),(0,Q.jsx)("span",{className:"dui-step-plan-title",title:X,children:X})]}),(0,Q.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[ue," \xB7 ",U,"%"]})]}):(0,Q.jsxs)("div",{className:"dui-step-overview-top",children:[(0,Q.jsx)("span",{className:"dui-step-plan-title",title:X,children:X}),(0,Q.jsxs)("span",{className:"dui-step-overview-stat dui-num",children:[ue," \xB7 ",U,"%"]})]}),(0,Q.jsxs)("div",{className:"dui-progress-track",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":U,"aria-label":X,children:[hp.map(k=>(0,Q.jsx)("span",{className:"dui-progress-seg","data-part":k,style:{width:`${Math.max(0,Math.min(1,I.parts[k]))*100}%`}},k)),(I.status==="active"||t)&&ie>0&&(0,Q.jsx)("span",{className:"dui-progress-shimmer",style:{width:`${ie*100}%`}})]})]}),(0,Q.jsx)("div",{className:"dui-collapse","data-open":"true",children:(0,Q.jsx)("div",{className:"dui-collapse-body",children:(0,Q.jsx)("div",{className:"dui-step-list",role:"tree","aria-label":X,children:W.map(k=>F(k,0,!1))})})})]})})}var Ee=fe(Nt(),1);function zw(e,t,n=16e3){if(e.length===0||t<=0)return new Float32Array(0);if(t===n)return e;let a=t/n,i=Math.max(1,Math.round(e.length/a)),r=new Float32Array(i);for(let o=0;o<i;o+=1){let l=o*a,s=Math.floor(l),c=Math.min(s+1,e.length-1),p=l-s;r[o]=e[s]*(1-p)+e[c]*p}return r}function Ow(e,t=16e3){let r=e.length*2,o=new ArrayBuffer(44+r),l=new DataView(o),s=(p,u)=>{for(let d=0;d<u.length;d+=1)l.setUint8(p+d,u.charCodeAt(d))};s(0,"RIFF"),l.setUint32(4,36+r,!0),s(8,"WAVE"),s(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,t,!0),l.setUint32(28,t*1*2,!0),l.setUint16(32,1*2,!0),l.setUint16(34,16,!0),s(36,"data"),l.setUint32(40,r,!0);let c=44;for(let p=0;p<e.length;p+=1){let u=Math.max(-1,Math.min(1,e[p])),d=u<0?Math.round(u*32768):Math.round(u*32767);l.setInt16(c,d,!0),c+=2}return new Uint8Array(o)}function _w(e){let n=[];for(let a=0;a<e.length;a+=32768){let i=e.subarray(a,Math.min(a+32768,e.length)),r="";for(let o=0;o<i.length;o+=1)r+=String.fromCharCode(i[o]);n.push(r)}return btoa(n.join(""))}function Bw(e){let t=0;for(let i of e)t+=i.length;let n=new Float32Array(t),a=0;for(let i of e)n.set(i,a),a+=i.length;return n}async function Bb(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),n=window.AudioContext||window.webkitAudioContext;if(!n){for(let p of t.getTracks())p.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let a=new n;if(a.state==="suspended")try{await a.resume()}catch{}let i=a.createMediaStreamSource(t),r=a.createScriptProcessor(4096,1,1),o=a.createGain();o.gain.value=0;let l=[],s=!0;r.onaudioprocess=p=>{if(!s)return;let u=p.inputBuffer.getChannelData(0),d=new Float32Array(u.length);if(d.set(u),l.push(d),e){let f=0;for(let y=0;y<u.length;y+=1)f+=u[y]*u[y];let x=Math.sqrt(f/Math.max(1,u.length));e(Math.min(1,x*5))}},i.connect(r),r.connect(o),o.connect(a.destination);let c=()=>{s=!1;try{r.disconnect()}catch{}try{i.disconnect()}catch{}try{o.disconnect()}catch{}for(let p of t.getTracks())try{p.stop()}catch{}try{a.close()}catch{}};return{cancel:()=>{c()},stop:async()=>{let p=a.sampleRate||48e3;c();let u=Bw(l),d=zw(u,p,16e3),f=d.length/16e3;if(f<.25)throw new Error("RECORDING_TOO_SHORT");let x=Ow(d,16e3);return{audioBase64:_w(x),durationSeconds:f,byteLength:x.byteLength}}}}var He=fe(Ve(),1),Lb=320,Lw=2800,Hw=[.55,.95,.72,1,.6];function Hb(e){return e||(typeof globalThis>"u"?void 0:globalThis.DSHApp?.stt)}function Bs(e){if(!e||typeof e!="object")return"";let t=e,n=t.value&&typeof t.value=="object"?t.value:null,a=t.text??t.transcript??n?.text??n?.transcript??"";return typeof a=="string"?a.trim():""}function Ub({onTranscript:e,transcribeAudio:t,sttHelper:n,available:a,disabled:i=!1,compact:r=!1,iconOnly:o=!1,mode:l="hybrid",locale:s="zh",className:c}){let[p,u]=(0,Ee.useState)("idle"),[d,f]=(0,Ee.useState)("hold"),[x,y]=(0,Ee.useState)(0),[C,h]=(0,Ee.useState)(0),[g,m]=(0,Ee.useState)(null),b=(0,Ee.useRef)(null),w=(0,Ee.useRef)("idle"),T=(0,Ee.useRef)("hold"),M=(0,Ee.useRef)(0),R=(0,Ee.useRef)(0),I=(0,Ee.useRef)("none"),U=(0,Ee.useRef)(null),ie=(0,Ee.useRef)(null),Y=(0,Ee.useRef)(null);w.current=p,T.current=d;let V=Hb(n),z=!!(V?.recordStart&&V?.recordStop),W=!!V?.startRecording,X=typeof navigator<"u"&&!!navigator.mediaDevices?.getUserMedia&&!!(t||V?.transcribe),te=a!==void 0?a:z||W||X,oe=(0,Ee.useCallback)(()=>{U.current!==null&&(window.clearInterval(U.current),U.current=null),ie.current!==null&&(window.clearInterval(ie.current),ie.current=null)},[]),F=(0,Ee.useCallback)(()=>{Y.current!==null&&(window.clearTimeout(Y.current),Y.current=null)},[]),ue=(0,Ee.useCallback)((q,P)=>{F(),m({short:q,detail:P||q}),u("error"),Y.current=window.setTimeout(()=>{m(null),u(S=>S==="error"?"idle":S)},Lw)},[F]);(0,Ee.useEffect)(()=>()=>{oe(),F(),b.current?.cancel().catch(()=>{}),b.current=null},[oe,F]);let he=(0,Ee.useCallback)(async()=>{let q=Hb(n);if(q?.recordStart&&q?.recordStop){let S=await q.recordStart();if(S&&S.ok===!1)throw new Error("HELPER_MIC_START_FAILED");return q.recordLevel&&(ie.current=window.setInterval(()=>{q.recordLevel?.().then(L=>{L&&typeof L.level=="number"&&y(Math.max(0,Math.min(1,L.level)))}).catch(()=>{})},100)),{stop:async()=>{let L=await q.recordStop({transcribe:!t}),Z=Bs(L);if(Z)return Z;if(L?.wavBase64&&t)return(await t(L.wavBase64)).trim();if(L?.wavBase64&&q.transcribe)return Bs(await q.transcribe({wavBase64:L.wavBase64}));if(L?.durationMs!==void 0&&L.durationMs<250)throw new Error("RECORDING_TOO_SHORT");return""},cancel:async()=>{await q.recordCancel?.().catch(()=>{})}}}if(q?.startRecording&&!t){let S=await q.startRecording({onLevel:L=>y(Math.max(0,Math.min(1,L)))});return{stop:async()=>Bs(await S.stop()),cancel:async()=>{await S.cancel().catch(()=>{})}}}let P=await Bb(S=>{y(S)});return{stop:async()=>{let S=await P.stop();if(t)return(await t(S.audioBase64)).trim();if(q?.transcribe)return Bs(await q.transcribe({wavBase64:S.audioBase64}));throw new Error("SPEECH_UNAVAILABLE")},cancel:async()=>{P.cancel()}}},[n,t]),k=(0,Ee.useCallback)(async()=>{oe();let q=b.current;if(b.current=null,!q){u("idle"),h(0),y(0);return}u("transcribing"),y(0);try{let P=(await q.stop()).trim();P?(m(null),u("idle"),e(P)):ue(s==="en"?"No speech detected":"\u672A\u8BC6\u522B\u5230\u8BED\u97F3")}catch(P){let S=P instanceof Error?P.message:String(P);S==="RECORDING_TOO_SHORT"?ue(s==="en"?"Too short":"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED"):S==="SPEECH_UNAVAILABLE"?ue(s==="en"?"Voice unavailable":"\u8BED\u97F3\u4E0D\u53EF\u7528"):ue(s==="en"?"Transcription failed":"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",S)}finally{h(0)}},[oe,s,e,ue]),D=(0,Ee.useCallback)(()=>{oe(),F(),w.current==="starting"&&(I.current="cancel");let q=b.current;b.current=null,q&&q.cancel().catch(()=>{}),m(null),u("idle"),y(0),h(0)},[F,oe]),_=(0,Ee.useCallback)(async q=>{if(!(i||!te)&&!(w.current!=="idle"&&w.current!=="error")){F(),m(null),y(0),h(0),f(q),T.current=q,I.current="none",M.current=Date.now(),u("starting");try{let P=await he(),S=I.current;if(I.current="none",S==="cancel"){oe(),await P.cancel().catch(()=>{}),u("idle");return}if(b.current=P,R.current=Date.now(),S==="finish"){await k();return}S==="lock"&&(f("locked"),T.current="locked"),u("recording"),U.current=window.setInterval(()=>{h((Date.now()-R.current)/1e3)},100)}catch(P){oe(),I.current="none";let S=P instanceof Error?P.message:String(P);/Permission|NotAllowed|denied/i.test(S)?ue(s==="en"?"Mic denied":"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",S):ue(s==="en"?"Mic unavailable":"\u9EA6\u514B\u98CE\u4E0D\u53EF\u7528",S)}}},[te,F,oe,i,k,s,ue,he]);(0,Ee.useEffect)(()=>{if(p!=="recording"||d!=="locked")return;let q=P=>{P.key==="Escape"&&(P.preventDefault(),D())};return window.addEventListener("keydown",q),()=>window.removeEventListener("keydown",q)},[p,d,D]);let re=(0,Ee.useCallback)(q=>{if(!(q.button!==0&&q.pointerType==="mouse")&&(q.preventDefault(),!(i||!te||w.current==="transcribing"))){if(w.current==="recording"&&T.current==="locked"){k();return}if(w.current==="starting"&&T.current==="locked"){D();return}if(l==="toggle"){_("locked");return}try{q.currentTarget.setPointerCapture(q.pointerId)}catch{}_("hold")}},[_,D,te,i,k,l]),O=(0,Ee.useCallback)(q=>{try{q.currentTarget.hasPointerCapture(q.pointerId)&&q.currentTarget.releasePointerCapture(q.pointerId)}catch{}if(l==="toggle"||T.current==="locked")return;let P=Date.now()-M.current;if(w.current==="starting"){l==="hybrid"&&P<Lb?(I.current="lock",f("locked"),T.current="locked"):I.current="cancel";return}w.current==="recording"&&(l==="hybrid"&&P<Lb?(f("locked"),T.current="locked"):k())},[k,l]),B=(0,Ee.useCallback)(q=>{if(q.key==="Escape"&&(w.current==="recording"||w.current==="starting")){q.preventDefault(),D();return}(q.key===" "||q.key==="Enter")&&!q.repeat&&(q.preventDefault(),w.current==="recording"?k():(w.current==="idle"||w.current==="error")&&_(l==="hold"?"hold":"locked"))},[_,D,k,l]),ee=(0,Ee.useCallback)(q=>{l==="hold"&&(q.key===" "||q.key==="Enter")&&(q.preventDefault(),w.current==="recording"&&k())},[k,l]),se=p==="recording"&&d==="locked",me=p==="recording"&&d==="hold",H=te?p==="recording"?se?"recording-locked":"recording":p:"unavailable",ne=s==="en"?l==="hold"?"Hold to speak":l==="toggle"?"Voice":"Tap or hold":l==="hold"?"\u6309\u4F4F\u8BF4\u8BDD":l==="toggle"?"\u70B9\u51FB\u8BF4\u8BDD":"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",J=te?p==="error"&&g?g.detail:se?s==="en"?"Click to finish (Esc cancels)":"\u70B9\u51FB\u5B8C\u6210\uFF08Esc \u53D6\u6D88\uFF09":me?s==="en"?"Release to transcribe":"\u677E\u5F00\u5B8C\u6210\u8BC6\u522B":s==="en"?"Hold to speak or tap to lock recording":"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3":s==="en"?"Voice input unavailable":"\u8BED\u97F3\u8F93\u5165\u6682\u4E0D\u53EF\u7528",et=["dui-voice-capsule",r?"dui-voice-capsule-compact":"",o&&p==="idle"?"dui-voice-capsule-icon":"",c||""].filter(Boolean).join(" ");return(0,He.jsxs)("span",{className:et,"data-state":H,title:J,children:[(0,He.jsx)("button",{type:"button",className:"dui-voice-main",disabled:i||!te||p==="transcribing","aria-label":J,"aria-pressed":p==="recording",onPointerDown:re,onPointerUp:O,onPointerCancel:()=>{T.current!=="locked"&&D()},onKeyDown:B,onKeyUp:ee,children:p==="starting"||p==="transcribing"?(0,He.jsxs)(He.Fragment,{children:[(0,He.jsx)(Pn,{size:13}),(0,He.jsx)("span",{className:"dui-voice-text",children:p==="starting"?s==="en"?"Starting\u2026":"\u51C6\u5907\u4E2D\u2026":s==="en"?"Transcribing\u2026":"\u8BC6\u522B\u4E2D\u2026"})]}):p==="recording"?(0,He.jsxs)(He.Fragment,{children:[se?(0,He.jsx)("span",{className:"dui-voice-stop-dot","aria-hidden":"true",children:(0,He.jsx)(_o,{size:8})}):(0,He.jsx)("span",{className:"dui-voice-rec-dot","aria-hidden":"true"}),(0,He.jsx)("span",{className:"dui-voice-bars","aria-hidden":"true",children:Hw.map((q,P)=>{let S=Math.round(4+Math.min(1,x*q+.14)*10);return(0,He.jsx)("span",{className:"dui-voice-bar",style:{height:`${S}px`}},P)})}),(0,He.jsxs)("span",{className:"dui-voice-timer dui-num",children:[C.toFixed(1),"s"]}),(0,He.jsx)("span",{className:"dui-voice-hint",children:se?s==="en"?"Done":"\u70B9\u51FB\u5B8C\u6210":s==="en"?"Release":"\u677E\u5F00\u5B8C\u6210"})]}):p==="error"&&g?(0,He.jsxs)(He.Fragment,{children:[(0,He.jsx)(Sb,{size:13}),(0,He.jsx)("span",{className:"dui-voice-text",role:"alert",children:g.short})]}):(0,He.jsxs)(He.Fragment,{children:[(0,He.jsx)(xb,{size:14}),!o&&(0,He.jsx)("span",{className:"dui-voice-text",children:te?ne:s==="en"?"No mic":"\u8BED\u97F3\u4E0D\u53EF\u7528"})]})}),se&&(0,He.jsx)("button",{type:"button",className:"dui-voice-cancel","aria-label":s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",title:s==="en"?"Cancel recording":"\u53D6\u6D88\u5F55\u97F3",onClick:q=>{q.stopPropagation(),D()},children:(0,He.jsx)(br,{size:11})})]})}var v=fe(Ve(),1);function Pa(e,t){let n=String(e??"");if(!n)return"";if(n=n.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi,"").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi,"").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi,"").replace(/<skill_content\b[^>]*>[\s\S]*$/gi,"").replace(/<command-message\b[^>]*>[\s\S]*$/gi,"").replace(/<local-command-stdout\b[^>]*>[\s\S]*$/gi,""),t?.unwrapUserWrapper!==!1){let a=/(?:^|\n)\s*【用户问题】\s*[:：]?\s*\n?([\s\S]+)$/.exec(n);a&&a[1].trim().length>0&&(n=a[1])}return n.replace(/\n{3,}/g,`

`).trim()}function wr(e){if(!(e==null||e==="")){if(typeof e=="string")return e;try{return JSON.stringify(e,null,2)}catch{return String(e)}}}function Ib(e,t){if(t)return"error";let n=typeof e=="string"?e.toLowerCase().trim():"";return n==="running"||n==="pending"||n==="in_progress"||n==="executing"?"running":n==="error"||n==="failed"||n==="rejected"?"error":"done"}function Vb(e,t){return ra(e,t)}function Ls(e){if(!e)return!1;let t=e.trim();return t.startsWith("{")&&(t.endsWith("}")||/"(?:code|description|script|source)"\s*:/.test(t))}function Uw(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let n=e,a=typeof n.name=="string"&&n.name.trim()||typeof n.toolName=="string"&&n.toolName.trim()||typeof n.tool=="string"&&n.tool.trim()||"tool",i=typeof n.id=="string"&&n.id||typeof n.callId=="string"&&n.callId||typeof n.toolCallId=="string"&&n.toolCallId||t,r=n.input??n.args??n.arguments,o=n.output??n.result??n.content??n.error,l=n.durationMs??n.duration_ms??n.elapsedMs,s=typeof l=="number"&&Number.isFinite(l)&&l>=0?l:void 0,c=r!==void 0?wr(r):void 0,p=o!==void 0?wr(o):void 0,u=typeof n.summary=="string"&&n.summary.trim()||Vb(a,r);return{id:i,name:a,...u?{summary:u}:{},...c!==void 0?{input:c}:{},...p!==void 0?{output:p}:{},status:Ib(n.status,!!(n.isError??n.is_error??n.error)),...s!==void 0?{durationMs:s}:{}}}function bp(e,t){if(!Array.isArray(e)||e.length===0)return;let n=[];return e.forEach((a,i)=>{let r=Uw(a,`${t}-sub-${i}`);r&&n.push(r)}),n.length>0?n:void 0}function xp(e,t){if(!e||e.length===0)return t;if(!t||t.length===0)return e;let n=new Map,a=[];for(let i of e){let r={...i};n.set(r.id,r),a.push(r)}for(let i of t){let r=n.get(i.id);if(r)r.name==="tool"&&i.name&&i.name!=="tool"&&(r.name=i.name),!r.summary&&i.summary&&(r.summary=i.summary),!r.input&&i.input&&(r.input=i.input),i.output&&!r.output&&(r.output=i.output),r.durationMs===void 0&&i.durationMs!==void 0&&(r.durationMs=i.durationMs),i.status==="error"?r.status="error":r.status!=="error"&&i.status==="done"&&(r.status="done");else{let o={...i};n.set(o.id,o),a.push(o)}}return a}function Pb(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let n=e,a=n.function&&typeof n.function=="object"&&!Array.isArray(n.function)?n.function:null,i=typeof n.name=="string"&&n.name.trim()||typeof n.toolName=="string"&&n.toolName.trim()||typeof a?.name=="string"&&a.name.trim()||"tool",r=typeof n.id=="string"&&n.id||typeof n.callId=="string"&&n.callId||typeof n.toolCallId=="string"&&n.toolCallId||typeof n.tool_call_id=="string"&&n.tool_call_id||t,o=n.input??n.args??n.arguments??a?.arguments,l=n.output??n.result??n.content??n.error,s=n.durationMs??n.duration_ms??n.elapsedMs,c=typeof s=="number"&&Number.isFinite(s)&&s>=0?s:void 0,p=o!==void 0?wr(o):void 0,u=l!==void 0?wr(l):void 0,d=typeof n.code=="string"&&n.code.trim().length>0?n.code.replace(/\r\n/g,`
`):void 0,f=typeof n.summary=="string"&&n.summary.trim()?n.summary.trim():void 0,x=bp(n.subCalls??n.sub_calls??n.ptcSubCalls??n.children,r),y=d,C=f&&!Ls(f)?f:void 0;if(un(i)==="code"){let h=vr({name:i,summary:f,input:p,code:d});!y&&h.code&&(y=h.code),!C&&h.description&&(C=h.description)}return C||(C=Vb(i,o)),{id:r,name:i,...C?{summary:C}:{},status:Ib(n.status,!!(n.isError??n.is_error??n.error)),...c!==void 0?{durationMs:c}:{},...p!==void 0?{input:p}:{},...u!==void 0?{output:u}:{},...y!==void 0?{code:y}:{},...x?{subCalls:x}:{}}}function Pw(e,t){(e.name==="tool"||!e.name)&&t.name&&t.name!=="tool"&&(e.name=t.name),(!e.summary||Ls(e.summary))&&t.summary&&!Ls(t.summary)&&(e.summary=t.summary),!e.input&&t.input&&(e.input=t.input),!e.output&&t.output&&(e.output=t.output),!e.code&&t.code&&(e.code=t.code),e.durationMs===void 0&&t.durationMs!==void 0&&(e.durationMs=t.durationMs),t.status==="error"?e.status="error":e.status!=="error"&&t.status==="done"&&(e.status="done");let n=xp(e.subCalls,t.subCalls);if(n&&n.length>0&&(e.subCalls=n),un(e.name)==="code"){let a=vr(e);!e.code&&a.code&&(e.code=a.code),(!e.summary||Ls(e.summary))&&a.description&&(e.summary=a.description)}}function Iw(e){if(!Array.isArray(e)||e.length===0)return[];let t=[];return e.forEach((n,a)=>{if(!n||typeof n!="object"||Array.isArray(n))return;let i=n,r=typeof i.content=="string"?i.content.trim():"",o=typeof i.label=="string"&&i.label.trim()?i.label.trim():"";if(!r&&!o)return;let l=Array.isArray(i.tags)?i.tags.filter(s=>typeof s=="string"&&s.trim().length>0):void 0;t.push({id:typeof i.id=="string"&&i.id||`ctx-rec-${a}`,label:o||(l?.[0]??"context"),...l&&l.length>0?{tags:l}:{},content:r})}),t}function vi(e,t){if(t.length===0)return e;let n=new Set(e.map(i=>`${i.label}::${i.content}`)),a=[...e];for(let i of t){let r=`${i.label}::${i.content}`;n.has(r)||(n.add(r),a.push(i))}return a}function Vw(e){if(!Array.isArray(e)||e.length===0)return;let t=[];for(let n of e){if(!n||typeof n!="object"||Array.isArray(n))continue;let a=n,i=a.kind;(i==="svg"||i==="html"||i==="diagram"||i==="chart"||i==="dsh-ui")&&typeof a.content=="string"&&t.push({kind:i,content:a.content,...typeof a.title=="string"?{title:a.title}:{},...typeof a.caption=="string"?{caption:a.caption}:{},...typeof a.aspectRatio=="string"?{aspectRatio:a.aspectRatio}:{},...typeof a.height=="number"?{height:a.height}:{},...typeof a.rawLanguage=="string"?{rawLanguage:a.rawLanguage}:{},...typeof a.closed=="boolean"?{closed:a.closed}:{}})}return t.length>0?t:void 0}function wp(e){let t=[],n=new Map,a=[];return e.forEach((i,r)=>{if(!i||typeof i!="object")return;let o=typeof i.role=="string"?i.role.toLowerCase().trim():"",l=!!(i.isMeta??i.is_meta??i.meta);if(o==="tool"||o==="tool_result"){let k=typeof i.toolCallId=="string"&&i.toolCallId||typeof i.tool_call_id=="string"&&i.tool_call_id||typeof i.tool_use_id=="string"&&i.tool_use_id||typeof i.callId=="string"&&i.callId||"",D=k?n.get(k):void 0;if(D){let _=wr(i.output??i.content??i.result??i.text);_&&(D.output=_),i.isError||i.is_error||i.error?D.status="error":D.status==="running"&&(D.status="done");let re=i.durationMs??i.duration_ms;typeof re=="number"&&Number.isFinite(re)&&re>=0&&(D.durationMs=re);let O=bp(i.subCalls??i.sub_calls??i.ptcSubCalls,D.id);O&&(D.subCalls=xp(D.subCalls,O))}return}if(o!=="user"&&o!=="assistant"&&o!=="system")return;let s=[],c=[],p=new Set,u=[],d=new Map,f=k=>{let D=k.trim();!D||p.has(D)||(p.add(D),c.push(D))},x=k=>{let D=d.get(k.id);D?Pw(D,k):(u.push(k),d.set(k.id,k),n.set(k.id,k))},y=i.reasoningDurationMs??i.reasoning_duration_ms,C=typeof y=="number"&&Number.isFinite(y)&&y>=0?y:void 0,h=typeof i.text=="string"?i.text:"",g=h.trim().length>0;g&&s.push(h),typeof i.content=="string"?!g&&i.content.length>0&&s.push(i.content):Array.isArray(i.content)&&i.content.forEach((k,D)=>{if(typeof k=="string"){!g&&k.length>0&&s.push(k);return}if(!k||typeof k!="object")return;let _=k,re=typeof _.type=="string"?_.type.toLowerCase():"";if(re==="text"||re==="output_text"||re==="input_text")!g&&typeof _.text=="string"&&_.text.length>0&&s.push(_.text);else if(re==="thinking"||re==="reasoning"){let O=typeof _.thinking=="string"&&_.thinking||typeof _.reasoning=="string"&&_.reasoning||typeof _.text=="string"&&_.text||"";O&&f(O);let B=_.durationMs??_.duration_ms;C===void 0&&typeof B=="number"&&Number.isFinite(B)&&B>=0&&(C=B)}else if(re==="tool_use"||re==="tool-call"||re==="tool_call"){let O=Pb(_,`tool-${r}-${D}`);O&&x(O)}else if(re==="tool_result"||re==="tool-result"){let O=typeof _.tool_use_id=="string"&&_.tool_use_id||typeof _.toolCallId=="string"&&_.toolCallId||typeof _.tool_call_id=="string"&&_.tool_call_id||"",B=O?n.get(O):void 0;if(B){let ee=wr(_.output??_.content??_.result);ee&&(B.output=ee),_.is_error||_.isError?B.status="error":B.status==="running"&&(B.status="done");let se=_.durationMs??_.duration_ms;typeof se=="number"&&Number.isFinite(se)&&se>=0&&(B.durationMs=se);let me=bp(_.subCalls??_.sub_calls??_.ptcSubCalls,B.id);me&&(B.subCalls=xp(B.subCalls,me))}}});let m=typeof i.reasoning=="string"&&i.reasoning||typeof i.thinking=="string"&&i.thinking||typeof i.reasoning_content=="string"&&i.reasoning_content||typeof i.reasoningContent=="string"&&i.reasoningContent||"";if(m.trim()){let k=c.join(`

`).trim();m.trim()!==k&&f(m)}let b=i.tools??i.toolCalls??i.tool_calls;Array.isArray(b)&&b.forEach((k,D)=>{let _=Pb(k,`tool-${r}-t${D}`);_&&x(_)});let w=s.join(`
`),T=Iw(i.contextInjections??i.context_injections),M=Oo(w),R=vi(T,M),I=Pa(w,{unwrapUserWrapper:o==="user"}),U=c.join(`

`).trim()||void 0,ie=i.timeline??i.todoTimeline,Y=Vw(i.visuals),V=typeof i.error=="string"&&i.error.trim()?i.error.trim():void 0,z=!!i.streaming,W=i.turnDurationMs??i.turn_duration_ms,X=typeof W=="number"&&Number.isFinite(W)&&W>=0?W:void 0,te=i.durationMs??i.duration_ms??i.elapsedMs,oe=typeof te=="number"&&Number.isFinite(te)&&te>=0?te:void 0;if(o==="user"||o==="system"){if(R.length>0&&(a=vi(a,R)),l||!I)return}else{let k=vi(a,R);if(a=[],!I&&!U&&u.length===0&&k.length===0&&!ie&&(!Y||Y.length===0)&&!V&&!z)return;let D=i.createdAt??i.created_at??i.timestamp,_=typeof D=="string"||typeof D=="number"?D:void 0,re=typeof i.id=="string"&&i.id||typeof i.messageId=="string"&&i.messageId||`msg-${r}`;t.push({id:re,role:"assistant",text:I,..._!==void 0?{createdAt:_}:{},...z?{streaming:!0}:{},...u.length>0?{tools:u}:{},...k.length>0?{contextInjections:k}:{},...oe!==void 0?{durationMs:oe}:{},...X!==void 0?{turnDurationMs:X}:{},...C!==void 0?{reasoningDurationMs:C}:{},...ie!=null?{timeline:ie}:{},...Y?{visuals:Y}:{},...V?{error:V}:{},...U?{reasoning:U}:{},...l?{isMeta:!0}:{}});return}let F=i.createdAt??i.created_at??i.timestamp,ue=typeof F=="string"||typeof F=="number"?F:void 0,he=typeof i.id=="string"&&i.id||typeof i.messageId=="string"&&i.messageId||`msg-${r}`;t.push({id:he,role:o,text:I,...ue!==void 0?{createdAt:ue}:{},...l?{isMeta:!0}:{}})}),t}function jb(e){let t=[],n=[],a=[],i=()=>{if(n.length===0)return;let r=n;n=[];let o=r.map(z=>Pa(z.text,{unwrapUserWrapper:!1})),l=r.some(z=>!!z.streaming),s=-1;for(let z=o.length-1;z>=0;z-=1)if(o[z].length>0){s=z;break}let c=s>=0&&r.slice(s+1).some(z=>!!(z.tools&&z.tools.length>0)),p=l&&c?-1:s,u=[],d,f,x,y,C,h,g=0,m=0,b=0,w=!1,T=new Set,M=[],R=new Set,I=(z,W,X)=>{let te=`${z.label}::${z.content}`;R.has(te)||(R.add(te),u.push({id:`${W}:ctx:${z.id||X}`,kind:"context",item:z}))};a.length>0&&(a.forEach((z,W)=>{I(z,r[0].id,W)}),a=[]);let U=z=>{if(z)for(let W of z){let X=`${W.kind}::${W.title??""}::${W.content}`;T.has(X)||(T.add(X),M.push(W))}};r.forEach((z,W)=>{if(z.createdAt!==void 0){x=z.createdAt;let F=typeof z.createdAt=="number"?z.createdAt:Date.parse(z.createdAt);Number.isFinite(F)&&((C===void 0||F<C)&&(C=F),(h===void 0||F>h)&&(h=F))}z.timeline!==void 0&&z.timeline!==null&&(d=z.timeline),z.error&&(f=z.error),typeof z.turnDurationMs=="number"&&Number.isFinite(z.turnDurationMs)&&z.turnDurationMs>=0&&(y=y===void 0?z.turnDurationMs:Math.max(y,z.turnDurationMs)),typeof z.durationMs=="number"&&Number.isFinite(z.durationMs)&&z.durationMs>=0&&(g+=z.durationMs,m+=1),z.contextInjections&&z.contextInjections.length>0&&z.contextInjections.forEach((F,ue)=>{I(F,z.id,ue)});let X=Oo(z.text);X.length>0&&X.forEach((F,ue)=>{I(F,`${z.id}:inline`,ue)});let te=z.reasoning?Pa(z.reasoning,{unwrapUserWrapper:!1}):"";if(te){let F=!!(z.tools&&z.tools.length>0);u.push({id:`${z.id}:reasoning`,kind:"reasoning",text:te,streaming:!!(z.streaming&&!o[W]&&!F),...typeof z.reasoningDurationMs=="number"&&Number.isFinite(z.reasoningDurationMs)&&z.reasoningDurationMs>=0?{durationMs:z.reasoningDurationMs}:{}})}let oe=o[W];oe&&W!==p&&u.push({id:`${z.id}:thought`,kind:"thought",text:oe,createdAt:z.createdAt}),z.tools&&z.tools.length>0&&z.tools.forEach((F,ue)=>{typeof F.durationMs=="number"&&Number.isFinite(F.durationMs)&&F.durationMs>=0&&(b+=F.durationMs,w=!0),u.push({id:`${z.id}:tool:${F.id||ue}`,kind:"tool",trace:F})}),W===p&&U(z.visuals)}),r.forEach((z,W)=>{W!==p&&U(z.visuals)});let ie=p>=0?o[p]:"",Y=C!==void 0&&h!==void 0&&h>C?h-C:void 0,V=y!==void 0?y:Y!==void 0?Y:m>0?g:w?b:void 0;!ie&&u.length===0&&d===void 0&&M.length===0&&!f&&!l||t.push({kind:"assistant-turn",id:r[0].id,streaming:l,...f?{error:f}:{},...x!==void 0?{createdAt:x}:{},...V!==void 0?{durationMs:V}:{},workSteps:u,...d!==void 0?{timeline:d}:{},finalText:ie,finalVisuals:M,messages:r})};for(let r of e)if(r.role==="user"){let o=vi(r.contextInjections?[...r.contextInjections]:[],Oo(r.text));o.length>0&&(a=vi(a,o));let l=Pa(r.text,{unwrapUserWrapper:!0});if(r.isMeta||!l)continue;i(),t.push({kind:"user",id:r.id,message:r,text:l})}else if(r.role==="system"){let o=vi(r.contextInjections?[...r.contextInjections]:[],Oo(r.text));o.length>0&&(a=vi(a,o));let l=Pa(r.text,{unwrapUserWrapper:!1});if(r.isMeta||!l)continue;i(),t.push({kind:"system",id:r.id,message:r,text:l})}else n.push(r);return i(),t}function jw(e){return e.status==="running"?!0:!!e.subCalls?.some(t=>t.status==="running")}function qw(e,t,n){let a=un(e.name);if(a==="code"){let r=vr(e),o=e.subCalls?[...e.subCalls].reverse().find(s=>s.status==="running"):void 0;if(o){let s=un(o.name),c=r.description||ra(o.name,o.summary??o.input);return{label:oa(s,c,!1,t,n),activityKind:s}}let l=r.description||ra(e.name,e.summary??e.input);return{label:oa("code",l,!1,t,n),activityKind:"code"}}let i=ra(e.name,e.summary??e.input);return{label:oa(a,i,!1,t,n),activityKind:a}}function kp(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),a=t%60;return`${String(n).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function qb(e,t,n){if(!e)return{label:oa("thinking",void 0,!1,t,n),activityKind:"thinking",showSubagentPill:!1};let a=Math.max(0,Number(e.activeSubagents)||0),i=e.detail?.trim()||void 0;if(e.phase==="tool"&&e.toolName){let r=un(e.toolName),o=ra(e.toolName,i)??i;return{label:oa(r,o,!1,t,n),activityKind:r,showSubagentPill:r!=="subagents"&&a>0}}if(e.phase==="subagent"||a>0){let r=i||(a>0?n==="en"?`${a} active`:`${a} \u4E2A\u5E76\u884C`:void 0);return{label:oa("subagents",r,!1,t,n),activityKind:"subagents",showSubagentPill:!1}}return{label:oa("thinking",void 0,!1,t,n),activityKind:"thinking",showSubagentPill:!1}}function yr(e){return e>=1e3?`${(e/1e3).toFixed(1)}s`:`${Math.round(e)}ms`}function Hs({activity:e,size:t=14}){switch(e){case"context":return(0,v.jsx)(cp,{size:t});case"thinking":return(0,v.jsx)(up,{size:t});case"read":case"readImage":case"webFetch":return(0,v.jsx)(op,{size:t});case"search":return(0,v.jsx)(_s,{size:t});case"write":case"edit":return(0,v.jsx)(dp,{size:t});case"commands":return(0,v.jsx)(Tb,{size:t});case"code":return(0,v.jsx)(Nb,{size:t});case"webSearch":return(0,v.jsx)(Eb,{size:t});case"subagents":return(0,v.jsx)(Mb,{size:t});case"plan":return(0,v.jsx)(Rb,{size:t});case"questions":return(0,v.jsx)(pp,{size:t});default:return(0,v.jsx)(lp,{size:t})}}function Gb(e){let t=e.trim();if(t.startsWith("{")&&t.endsWith("}")||t.startsWith("[")&&t.endsWith("]"))try{return JSON.stringify(JSON.parse(t),null,2)}catch{return e}return e}function Gw({code:e,locale:t}){let[n,a]=(0,ke.useState)(!1),i=t==="en";return(0,v.jsxs)("div",{className:"dui-md-codewrap dui-l4-code",children:[(0,v.jsxs)("div",{className:"dui-md-codebar",children:[(0,v.jsx)("span",{className:"dui-md-codelang dui-mono",children:"TypeScript"}),(0,v.jsxs)("button",{type:"button",className:"dui-code-copy","aria-label":i?"Copy code":"\u590D\u5236\u4EE3\u7801",onClick:()=>{let o=typeof navigator<"u"?navigator.clipboard:void 0;o&&typeof o.writeText=="function"&&o.writeText(e).then(()=>{a(!0),setTimeout(()=>a(!1),1600)})},children:[n?(0,v.jsx)(In,{size:12}):(0,v.jsx)(Bo,{size:12}),(0,v.jsx)("span",{children:n?i?"Copied":"\u5DF2\u590D\u5236":i?"Copy":"\u590D\u5236"})]})]}),(0,v.jsx)("pre",{className:"dui-md-pre dui-l4-code-pre",children:(0,v.jsx)("code",{children:e})})]})}function Yw({subCall:e,locale:t}){let[n,a]=(0,ke.useState)(e.status==="error"),i=t==="en",r=un(e.name),o=Rs(e.name,t),l=ra(e.name,e.summary??e.input)??"",s=!!(e.input||e.output),c=e.status==="running";return(0,v.jsxs)("div",{className:"dui-l4-subcall","data-status":e.status||"done","data-open":n?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l4-subcall-row",disabled:!s,"aria-expanded":s?n:void 0,onClick:()=>s&&a(p=>!p),children:[(0,v.jsxs)("span",{className:"dui-l4-subcall-icon","data-expandable":s?"true":void 0,"aria-hidden":"true",children:[(0,v.jsx)("span",{className:"dui-l4-subcall-icon-default",children:(0,v.jsx)(Hs,{activity:r,size:13})}),s&&(0,v.jsx)("span",{className:"dui-l4-subcall-icon-chevron",children:n?(0,v.jsx)(xr,{size:12}):(0,v.jsx)(hi,{size:12})})]}),(0,v.jsx)("span",{className:"dui-l4-subcall-copy",children:c?(0,v.jsx)(gi,{active:!0,className:"dui-l3-shimmer",children:l?`${o} \xB7 ${l}`:o}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l4-subcall-primary",children:o}),l&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,v.jsx)("span",{className:"dui-l4-subcall-detail",title:l,children:l})]})]})}),(e.status==="error"||e.durationMs!==void 0)&&(0,v.jsxs)("span",{className:"dui-l3-meta dui-num",children:[e.status==="error"&&(0,v.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":i?"Error":"\u5931\u8D25"}),e.durationMs!==void 0&&(0,v.jsx)("span",{className:"dui-l3-dur",children:yr(e.durationMs)})]})]}),s&&(0,v.jsx)("div",{className:"dui-collapse","data-open":n?"true":void 0,children:(0,v.jsx)("div",{className:"dui-collapse-body",children:(0,v.jsxs)("div",{className:"dui-l4-subcall-body",children:[e.input&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:i?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:Gb(e.input)})})]}),e.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:i?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.output})})]})]})})})]})}function Qw({step:e,locale:t,renderMath:n,renderVisualBlock:a,onCitationClick:i}){let r=e.kind==="tool"&&e.trace.status==="error",[o,l]=(0,ke.useState)(r),s=t==="en",c,p="",u="",d=!1,f,x,y=!1,C=e.kind==="tool"&&un(e.trace.name)==="code",h=C?vr(e.trace):null,g=e.kind==="tool"&&e.trace.subCalls?e.trace.subCalls:[],m=g.some(w=>w.status==="running");if(e.kind==="context")c=(0,v.jsx)(cp,{size:14}),p=s?"Context injection":"\u4E0A\u4E0B\u6587\u6CE8\u5165",u=e.item.label,y=!!(e.item.content||e.item.tags&&e.item.tags.length>0);else if(e.kind==="reasoning"){let w=!!e.streaming;c=(0,v.jsx)(up,{size:14,className:w?"dui-thinking-pulse":void 0}),p=w?s?"Thinking":"\u601D\u8003\u4E2D":s?"Thinking":"\u601D\u8003",d=w,x=e.durationMs,y=e.text.trim().length>0}else if(e.kind==="thought"){c=(0,v.jsx)(pp,{size:14}),p=s?"Intermediate analysis":"\u4E2D\u95F4\u5206\u6790";let w=e.text.replace(/\s+/g," ").trim();u=w.length>56?`${w.slice(0,55)}\u2026`:w,y=e.text.trim().length>0}else if(C&&h)c=(0,v.jsx)(Hs,{activity:"code",size:14}),p=Rs(e.trace.name,t),u=h.description||ra(e.trace.name,e.trace.summary??e.trace.input)||"",d=e.trace.status==="running"||m,f=e.trace.status||"done",x=e.trace.durationMs,y=!!(h.code||e.trace.input||e.trace.output||g.length>0);else{let w=un(e.trace.name);c=(0,v.jsx)(Hs,{activity:w,size:14}),p=Rs(e.trace.name,t),u=ra(e.trace.name,e.trace.summary??e.trace.input)??"",d=e.trace.status==="running",f=e.trace.status||"done",x=e.trace.durationMs,y=!!(e.trace.input||e.trace.output)}let b=g.length===1?g[0].name:g.length>1?s?`${g.length} calls`:`${g.length} \u6B21\u8C03\u7528`:"";return(0,v.jsxs)("div",{className:"dui-l3-step","data-kind":e.kind,"data-ptc":C?"true":void 0,"data-status":f,"data-open":o?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l3-row",disabled:!y,"aria-expanded":y?o:void 0,onClick:()=>y&&l(w=>!w),children:[(0,v.jsxs)("span",{className:"dui-l3-icon-slot","data-expandable":y?"true":void 0,"aria-hidden":"true",children:[(0,v.jsx)("span",{className:"dui-l3-icon-default",children:c}),y&&(0,v.jsx)("span",{className:"dui-l3-icon-chevron",children:o?(0,v.jsx)(xr,{size:13}):(0,v.jsx)(hi,{size:13})})]}),(0,v.jsx)("span",{className:"dui-l3-copy",children:d?(0,v.jsx)(gi,{active:!0,className:"dui-l3-shimmer",children:u?`${p} \xB7 ${u}`:p}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-primary",children:p}),u&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l3-sep","aria-hidden":"true",children:"\xB7"}),(0,v.jsx)("span",{className:"dui-l3-detail",title:u,children:u})]})]})}),(b||f==="error"||x!==void 0)&&(0,v.jsxs)("span",{className:"dui-l3-meta dui-num",children:[b&&(0,v.jsx)("span",{className:"dui-pill dui-l3-subcalls-pill","data-running":m?"true":void 0,children:m?(0,v.jsx)(gi,{active:!0,children:b}):b}),f==="error"&&(0,v.jsx)("span",{className:"dui-dot","data-state":"error","aria-label":s?"Error":"\u5931\u8D25"}),x!==void 0&&(0,v.jsx)("span",{className:"dui-l3-dur",children:yr(x)})]})]}),y&&(0,v.jsx)("div",{className:"dui-collapse","data-open":o?"true":void 0,children:(0,v.jsx)("div",{className:"dui-collapse-body",children:(0,v.jsxs)("div",{className:"dui-l4-well","data-kind":e.kind,"data-ptc":C?"true":void 0,children:[e.kind==="context"&&(0,v.jsxs)(v.Fragment,{children:[e.item.tags&&e.item.tags.length>0&&(0,v.jsx)("div",{className:"dui-l4-tags",children:e.item.tags.map(w=>(0,v.jsxs)("span",{className:"dui-l4-tag",children:[(0,v.jsx)("span",{className:"dui-l4-tag-name",children:w}),(0,v.jsx)("span",{className:"dui-l4-tag-status",children:s?"loaded":"\u5DF2\u8F7D\u5165"})]},w))}),e.item.content&&(0,v.jsx)("pre",{className:"dui-l4-pre",children:e.item.content})]}),e.kind==="reasoning"&&(0,v.jsx)("div",{className:"dui-l4-reasoning-prose",children:(0,v.jsx)(mi,{text:e.text,locale:t,streaming:!!e.streaming,renderMath:n,renderVisualBlock:a,onCitationClick:i})}),e.kind==="thought"&&(0,v.jsx)(mi,{text:e.text,locale:t,renderMath:n,renderVisualBlock:a,onCitationClick:i}),e.kind==="tool"&&C&&h&&(0,v.jsxs)("div",{className:"dui-l4-ptc",children:[typeof e.trace.durationMs=="number"&&(0,v.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,v.jsx)("span",{className:"dui-pill",children:s?`Duration ${yr(e.trace.durationMs)}`:`\u8017\u65F6 ${yr(e.trace.durationMs)}`})}),h.code?(0,v.jsx)(Gw,{code:h.code,locale:t}):e.trace.input?(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.input})})]}):null,g.length>0&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?`Sub-calls (${g.length})`:`\u5DE5\u5177\u8C03\u7528 (${g.length})`}),(0,v.jsx)("div",{className:"dui-l4-subcalls",children:g.map(w=>(0,v.jsx)(Yw,{subCall:w,locale:t},w.id))})]}),e.trace.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.output})})]})]}),e.kind==="tool"&&!C&&(0,v.jsxs)("div",{className:"dui-l4-tool",children:[typeof e.trace.durationMs=="number"&&(0,v.jsx)("div",{className:"dui-l4-tool-meta dui-num",children:(0,v.jsx)("span",{className:"dui-pill",children:s?`Duration ${yr(e.trace.durationMs)}`:`\u8017\u65F6 ${yr(e.trace.durationMs)}`})}),e.trace.input&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Input":"\u8F93\u5165"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:Gb(e.trace.input)})})]}),e.trace.output&&(0,v.jsxs)("div",{className:"dui-l4-section",children:[(0,v.jsx)("div",{className:"dui-l4-section-label",children:s?"Output":"\u8F93\u51FA"}),(0,v.jsx)("pre",{className:"dui-l4-pre",children:(0,v.jsx)("code",{children:e.trace.output})})]})]})]})})})]})}function yp({steps:e,live:t,desiredLiveTitle:n,liveActivityKind:a="thinking",subagentCount:i=0,elapsedSec:r=0,recentAction:o,defaultOpen:l,locale:s,renderMath:c,renderVisualBlock:p,onCitationClick:u}){let[d,f]=(0,ke.useState)(l);(0,ke.useEffect)(()=>{l&&f(!0)},[l]);let x=(0,ke.useMemo)(()=>e.filter(b=>b.kind==="tool").map(b=>b.trace),[e]),y=(0,ke.useMemo)(()=>ip(x,s),[x,s]),C=(0,ke.useMemo)(()=>oa("thinking",void 0,!1,x,s),[x,s]),h=fb(n||C,t,500),g=e.length>0,m=g&&d;return(0,v.jsxs)("div",{className:"dui-l2-group","data-live":t?"true":void 0,"data-open":m?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l2-toggle",disabled:!g,"aria-expanded":g?m:void 0,onClick:()=>g&&f(b=>!b),children:[(0,v.jsx)("span",{className:"dui-l2-icon-slot","data-live-swap":t&&g?"true":void 0,"aria-hidden":"true",children:t?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"dui-l2-icon-live",children:(0,v.jsx)(Hs,{activity:a,size:14})}),g&&(0,v.jsx)("span",{className:"dui-l2-icon-hover",children:m?(0,v.jsx)(xr,{size:13}):(0,v.jsx)(hi,{size:13})})]}):(0,v.jsx)("span",{className:"dui-l2-chevron",children:m?(0,v.jsx)(xr,{size:13}):(0,v.jsx)(hi,{size:13})})}),(0,v.jsx)("span",{className:"dui-l2-title-wrap",children:t?(0,v.jsx)(gi,{active:!0,className:"dui-l2-shimmer",children:h}):(0,v.jsx)("span",{className:"dui-l2-label",children:y})}),t&&i>0&&(0,v.jsx)("span",{className:"dui-pill dui-num","data-tone":"accent",children:s==="en"?`${i} subagents`:`${i} \u4E2A\u5B50\u4EE3\u7406`}),t&&r>0&&(0,v.jsx)("span",{className:"dui-l2-timer dui-num",children:kp(r)})]}),t&&o&&e.length===0&&(0,v.jsx)("div",{className:"dui-l2-recent",title:o,children:s==="en"?`Recent: ${o}`:`\u6700\u8FD1\u6B65\u9AA4\uFF1A${o}`}),m&&(0,v.jsx)("div",{className:"dui-l3-list",children:e.map(b=>(0,v.jsx)(Qw,{step:b,locale:s,renderMath:c,renderVisualBlock:p,onCitationClick:u},b.id))})]})}function vp({liveActivity:e,elapsedSec:t,locale:n}){let a=qb(e,[],n),i=Math.max(0,Number(e?.activeSubagents)||0),r=e?.recentActions&&e.recentActions.length>0?e.recentActions[e.recentActions.length-1]:void 0;return(0,v.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,v.jsx)(yp,{steps:[],live:!0,desiredLiveTitle:a.label,liveActivityKind:a.activityKind,subagentCount:a.showSubagentPill?i:0,elapsedSec:t,recentAction:r,defaultOpen:!1,locale:n})})}function Fw({turn:e,locale:t,foldCompletedTurns:n,collapsedReplyMode:a,timelineAutoCollapse:i,liveActivity:r,elapsedSec:o,renderMath:l,renderVisualBlock:s,onCitationClick:c}){let[p,u]=(0,ke.useState)(()=>e.streaming||!n);(0,ke.useEffect)(()=>{e.streaming?u(!0):u(!n)},[n,e.streaming]);let d=e.workSteps.length>0,f=(0,ke.useMemo)(()=>{if(!e.streaming)return null;let h=[],g=null;for(let b of e.workSteps)b.kind==="tool"&&(jw(b.trace)?g=b.trace:h.push(b.trace));if(g){let b=qw(g,h,t);return{label:b.label,activityKind:b.activityKind,showSubagentPill:!1}}let m=[];for(let b of h){if(b.subCalls&&b.subCalls.length>0)for(let w of b.subCalls)m.push(w.name);m.push(b.name)}return qb(r,m,t)},[e.streaming,e.workSteps,r,t]),x=(0,ke.useMemo)(()=>pb({durationMs:e.durationMs,error:e.error,locale:t}),[e.durationMs,e.error,t]),y=Math.max(0,Number(r?.activeSubagents)||0),C=!p&&!e.streaming&&a==="all"?e.workSteps.filter(h=>h.kind==="thought"):[];return(0,v.jsxs)("div",{className:"dui-ai-turn","data-streaming":e.streaming?"true":void 0,children:[e.streaming?(0,v.jsx)("div",{className:"dui-l1-turn-process","data-live":"true","data-open":"true",role:"status","aria-live":"polite",children:(0,v.jsx)(yp,{steps:e.workSteps,live:!0,desiredLiveTitle:f?.label,liveActivityKind:f?.activityKind??"thinking",subagentCount:f?.showSubagentPill?y:0,elapsedSec:o,defaultOpen:!n,locale:t,renderMath:l,renderVisualBlock:s,onCitationClick:c})}):d?(0,v.jsxs)("div",{className:"dui-l1-turn-process","data-open":p?"true":void 0,children:[(0,v.jsxs)("button",{type:"button",className:"dui-l1-toggle","aria-expanded":p,onClick:()=>u(h=>!h),children:[(0,v.jsx)("span",{className:"dui-l1-label dui-num",children:x}),(0,v.jsx)("span",{className:"dui-l1-chevron","aria-hidden":"true",children:p?(0,v.jsx)(xr,{size:13}):(0,v.jsx)(hi,{size:13})})]}),p&&(0,v.jsx)("div",{className:"dui-l1-body",children:(0,v.jsx)(yp,{steps:e.workSteps,live:!1,defaultOpen:!0,locale:t,renderMath:l,renderVisualBlock:s,onCitationClick:c})})]}):null,C.map(h=>(0,v.jsx)("div",{className:"dui-step-thought-inline",children:(0,v.jsx)(mi,{text:h.text,locale:t,renderMath:l,renderVisualBlock:s,onCitationClick:c})},h.id)),e.timeline!==void 0&&e.timeline!==null&&(0,v.jsx)(Ho,{timeline:e.timeline,running:e.streaming,locale:t,collapsible:!0,autoCollapseOnComplete:i,defaultCollapsed:i&&!e.streaming,suppressEmptyWorkingPill:!0}),e.finalText.trim().length>0&&(0,v.jsx)("div",{className:"dui-turn-final",children:(0,v.jsx)(mi,{text:e.finalText,locale:t,streaming:e.streaming,renderMath:l,renderVisualBlock:s,onCitationClick:c})}),e.finalVisuals.length>0&&(0,v.jsx)("div",{className:"dui-turn-visuals",children:e.finalVisuals.map((h,g)=>s?(0,v.jsx)("div",{className:"dui-md-visual",children:s(h,g)},g):(0,v.jsx)(mi,{text:`\`\`\`${h.kind==="dsh-ui"?"dsh-ui":`visual-${h.kind}`}
${h.content}
\`\`\``,locale:t,streaming:e.streaming},g))}),e.error&&(0,v.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:e.error})]})}var Xw=36,Zw=148;function Sp({mode:e,locale:t="zh",compactMode:n=!1,className:a,stepDisplayMode:i="concise",foldCompletedTurns:r,collapsedReplyMode:o="final-only",timelineAutoCollapse:l=!0,showHeader:s,threadTitle:c,scopeLabel:p,sessions:u,activeSessionId:d,onSelectSession:f,onNewSession:x,onDeleteSession:y,onRenameSession:C,onTogglePinSession:h,historyScopeFilters:g,activeHistoryScopeFilter:m,onHistoryScopeFilterChange:b,headerActions:w,messages:T,emptyTitle:M,emptyDescription:R,emptyState:I,quickPrompts:U,renderMath:ie,renderVisualBlock:Y,onCitationClick:V,appName:z,initialPrompt:W,lastAssistantText:X,fallbackNarrative:te,liveActivity:oe,timeline:F,customTimelineNode:ue,approvalNode:he,askNode:k,isCompleted:D=!1,launching:_=!1,onLaunchBuiltApp:re,onOpenAppDetail:O,completionTitle:B,completionDescription:ee,isRunning:se=!1,elapsedSec:me=0,lastError:H=null,notice:ne=null,contextChips:J,onRemoveContextChip:et,showComposer:q=!0,inputValue:P,defaultInputValue:S="",onInputChange:L,onSend:Z,onStop:$,sending:we=!1,stopping:Ke=!1,placeholder:Ia,showVoice:Cr=!0,voiceProps:bi,composerLeading:Me,composerTrailing:Ue}){let kt=e??(Array.isArray(T)?"chat":"build"),yn=r!==void 0?r:i!=="detailed",[Be,Va]=(0,ke.useState)(S),dn=P!==void 0,wn=dn?P:Be,[ja,js]=(0,ke.useState)(!1),[qs,Gs]=(0,ke.useState)(!1),Ys=(0,ke.useRef)(null),jo=(0,ke.useRef)(null),Qs=(0,ke.useRef)(null),_p=(0,ke.useRef)(!1),Bp=(0,ke.useCallback)(j=>{dn||Va(j),L?.(j)},[dn,L]),Fs=(0,ke.useCallback)((j=!1)=>{let nt=jo.current;nt&&(j&&typeof nt.scrollTo=="function"?nt.scrollTo({top:nt.scrollHeight,behavior:"smooth"}):nt.scrollTop=nt.scrollHeight,Gs(!1))},[]);(0,ke.useEffect)(()=>{let j=Ys.current;if(!j)return;j.style.height="auto";let nt=Math.min(Zw,Math.max(Xw,j.scrollHeight));j.style.height=`${nt}px`},[wn]),(0,ke.useEffect)(()=>{let j=!!k;j&&!_p.current&&window.requestAnimationFrame(()=>Fs(!1)),_p.current=j},[k,Fs]);let Ar=Array.isArray(T)&&T.length>0,Tr=(0,ke.useMemo)(()=>Ar?jb(T):[],[Ar,T]),g1=(0,ke.useMemo)(()=>{if(Ar&&T){let j=T[T.length-1];return`${T.length}:${j?.id??""}:${j?.text.length??0}:${j?.tools?.length??0}:${se}:${D}`}return`${(X??"").length}:${se}:${D}`},[Ar,T,X,se,D]);(0,ke.useEffect)(()=>{qs||window.requestAnimationFrame(()=>{let j=jo.current;j&&(j.scrollTop=j.scrollHeight)})},[g1,qs]),(0,ke.useEffect)(()=>{if(!ja)return;let j=nt=>{Qs.current&&!Qs.current.contains(nt.target)&&js(!1)};return document.addEventListener("mousedown",j),()=>{document.removeEventListener("mousedown",j)}},[ja]);let h1=()=>{let j=jo.current;if(!j)return;let nt=j.scrollHeight-j.scrollTop-j.clientHeight;Gs(nt>72)},m1=s!==void 0?s:!!(c||p||u&&u.length>0||x||f||w),v1=(0,ke.useMemo)(()=>u?.find(j=>j.id===d||j.active),[u,d]),b1=kt==="build"?z||(t==="en"?"Build session":"\u6784\u5EFA\u4F1A\u8BDD"):t==="en"?"New conversation":"\u65B0\u5BF9\u8BDD",Lp=Lo(c||v1?.title||"",b1),Xs=se&&!k&&!he,Hp=Pa(X??"",{unwrapUserWrapper:!1}),Up=W?Pa(W,{unwrapUserWrapper:!0}):"",Nr=!we&&wn.trim().length>0&&!!Z,Pp=j=>{if(j?.preventDefault(),!Nr||!Z)return;let nt=wn.trim();dn||Va(""),Gs(!1),Z(nt)},x1=j=>{let nt=j.trim();if(!nt)return;let Er=wn.trim();Bp(Er?`${Er} ${nt}`:nt),Ys.current?.focus()},Zs=Tr.length>0?Tr[Tr.length-1]:null,y1=Zs!==null&&Zs.kind==="assistant-turn"&&Zs.streaming,Ip=()=>!D||!re?null:(0,v.jsx)("div",{className:"dui-tray",children:(0,v.jsxs)("div",{className:"dui-tray-inner dui-completion-inner",children:[(0,v.jsxs)("div",{className:"dui-completion-left",children:[(0,v.jsx)("span",{className:"dui-completion-icon","aria-hidden":"true",children:(0,v.jsx)(In,{size:15})}),(0,v.jsxs)("div",{className:"dui-completion-copy",children:[(0,v.jsx)("h2",{className:"dui-completion-title",children:B||z||(t==="en"?"Ready to launch":"\u6784\u5EFA\u5B8C\u6210")}),(0,v.jsx)("p",{className:"dui-completion-desc",children:ee||(t==="en"?"Your app is built and ready to open.":"\u5E94\u7528\u5DF2\u5B8C\u6210\u6784\u5EFA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002")})]})]}),(0,v.jsxs)("div",{className:"dui-completion-actions",children:[(0,v.jsxs)("button",{type:"button",className:"dui-btn dui-btn-primary",disabled:_,onClick:re,children:[(0,v.jsx)(kb,{size:11}),(0,v.jsx)("span",{children:_?t==="en"?"Opening\u2026":"\u6B63\u5728\u6253\u5F00\u2026":t==="en"?"Open app":"\u7ACB\u5373\u6253\u5F00"})]}),O&&(0,v.jsx)("button",{type:"button",className:"dui-btn dui-btn-subtle",onClick:O,children:t==="en"?"Details":"\u67E5\u770B\u8BE6\u60C5"})]})]})}),Ks=()=>ue||(F!=null?(0,v.jsx)(Ho,{timeline:F,running:se,locale:t,collapsible:l,autoCollapseOnComplete:l,defaultCollapsed:l&&!se,suppressEmptyWorkingPill:!0}):null);return(0,v.jsxs)("div",{className:["dui-root","dui-agent-view",n?"dui-agent-view-compact":"",a||""].filter(Boolean).join(" "),"data-mode":kt,children:[m1&&(0,v.jsxs)("header",{className:"dui-agent-header",children:[(0,v.jsxs)("div",{className:"dui-agent-header-left",children:[(0,v.jsx)("span",{className:"dui-agent-thread-title",title:Lp,children:Lp}),p&&(0,v.jsx)("span",{className:"dui-pill dui-scope-pill",title:p,children:p})]}),(0,v.jsxs)("div",{className:"dui-agent-header-right",children:[w,(u!==void 0||f)&&(0,v.jsxs)("div",{ref:Qs,className:"dui-history-anchor",children:[(0,v.jsxs)("button",{type:"button",className:"dui-btn dui-btn-sm dui-btn-ghost dui-history-trigger","aria-haspopup":"dialog","aria-expanded":ja,onClick:()=>js(j=>!j),children:[(0,v.jsx)(yb,{size:13}),(0,v.jsx)("span",{children:t==="en"?"History":"\u5386\u53F2\u5BF9\u8BDD"}),u&&u.length>0&&(0,v.jsx)("span",{className:"dui-history-count dui-num",children:u.length}),(0,v.jsx)(hi,{size:11})]}),ja&&(0,v.jsx)("div",{className:"dui-history-drawer",children:(0,v.jsx)(Ob,{sessions:u??[],activeSessionId:d,locale:t,scopeFilters:g,activeScopeFilter:m,onScopeFilterChange:b,onSelectSession:f,onNewSession:x,onDeleteSession:y,onRenameSession:C,onTogglePinSession:h,onClose:()=>js(!1)})})]}),x&&(0,v.jsx)("button",{type:"button",className:"dui-icon-btn dui-icon-btn-sm","aria-label":t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",title:t==="en"?"New conversation":"\u65B0\u5EFA\u5BF9\u8BDD",onClick:x,children:(0,v.jsx)(Os,{size:14})})]})]}),(0,v.jsxs)("div",{className:"dui-stream-stage",children:[(0,v.jsx)("div",{ref:jo,className:"dui-stream-scroll",onScroll:h1,children:(0,v.jsxs)("div",{className:"dui-stream",children:[H&&(0,v.jsx)("p",{className:"dui-notice","data-kind":"error",role:"alert",children:H}),ne&&(0,v.jsx)("p",{className:"dui-notice","data-kind":ne.kind,role:ne.kind==="error"?"alert":"status",children:ne.text}),Ar?(0,v.jsxs)("div",{className:"dui-chat-messages",children:[Tr.map((j,nt)=>{if(j.kind==="user")return(0,v.jsx)("div",{className:"dui-user-row",children:(0,v.jsx)("div",{className:"dui-user-bubble",children:j.text})},j.id);if(j.kind==="system")return(0,v.jsx)("div",{className:"dui-system-note",role:"note",children:j.text},j.id);let Er=nt===Tr.length-1;return(0,v.jsx)(Fw,{turn:j,locale:t,foldCompletedTurns:yn,collapsedReplyMode:o,timelineAutoCollapse:l,liveActivity:Er?oe:void 0,elapsedSec:Er?me:void 0,renderMath:ie,renderVisualBlock:Y,onCitationClick:V},j.id)}),Xs&&!y1&&(0,v.jsx)(vp,{liveActivity:oe,elapsedSec:me,locale:t}),he,k||(0,v.jsxs)(v.Fragment,{children:[Ks(),Ip()]})]}):kt==="build"?(0,v.jsxs)(v.Fragment,{children:[Up&&(0,v.jsx)("div",{className:"dui-user-row",children:(0,v.jsx)("div",{className:"dui-user-bubble",children:Up})}),(0,v.jsxs)("div",{className:"dui-ai-block",children:[Xs&&(0,v.jsx)(vp,{liveActivity:oe,elapsedSec:me,locale:t}),he,k||(0,v.jsxs)(v.Fragment,{children:[Ks(),Hp?(0,v.jsx)("div",{className:"dui-latest-text",role:"region","aria-label":t==="en"?"Latest reply":"\u6700\u65B0\u56DE\u590D",children:(0,v.jsx)(mi,{text:Hp,locale:t,streaming:se,renderMath:ie,renderVisualBlock:Y,onCitationClick:V})}):te?(0,v.jsx)("p",{className:"dui-ai-prose",children:te}):null,Ip()]})]})]}):se?(0,v.jsxs)("div",{className:"dui-chat-messages",children:[Xs&&(0,v.jsx)(vp,{liveActivity:oe,elapsedSec:me,locale:t}),Ks(),he,k]}):I||(0,v.jsxs)("div",{className:"dui-chat-empty",children:[(0,v.jsx)("span",{className:"dui-chat-empty-badge","aria-hidden":"true",children:(0,v.jsx)(lp,{size:16})}),(0,v.jsx)("p",{className:"dui-chat-empty-title",children:M||(t==="en"?"Ask anything":"\u5F00\u59CB\u5BF9\u8BDD")}),R&&(0,v.jsx)("p",{className:"dui-chat-empty-desc",children:R}),U&&U.length>0&&Z&&(0,v.jsx)("div",{className:"dui-quick-prompts",children:U.map(j=>(0,v.jsx)("button",{type:"button",className:"dui-quick-prompt-btn",onClick:()=>void Z(j.prompt),children:j.label},j.id))})]})]})}),qs&&(0,v.jsxs)("button",{type:"button",className:"dui-scroll-bottom-btn","aria-label":t==="en"?"Scroll to bottom":"\u56DE\u5230\u5E95\u90E8",onClick:()=>Fs(!0),children:[(0,v.jsx)(bb,{size:12}),(0,v.jsx)("span",{children:t==="en"?"Latest":"\u56DE\u5230\u5E95\u90E8"})]})]}),q&&(0,v.jsx)("div",{className:"dui-composer-dock",children:(0,v.jsxs)("form",{className:"dui-composer-card","data-composer-card":"",onSubmit:Pp,children:[J&&J.length>0&&(0,v.jsx)("div",{className:"dui-context-bar",role:"list","aria-label":t==="en"?"Attached context":"\u4E0A\u4E0B\u6587\u5F15\u7528",children:J.map(j=>(0,v.jsxs)("span",{className:"dui-context-chip","data-kind":j.kind||"text",role:"listitem",title:j.preview||j.label,children:[j.imageUrl?(0,v.jsx)("img",{className:"dui-context-chip-thumb",src:j.imageUrl,alt:""}):j.kind==="image"||j.kind==="region"?(0,v.jsx)(Cb,{size:12,className:"dui-context-chip-icon"}):(0,v.jsx)(op,{size:12,className:"dui-context-chip-icon"}),(0,v.jsx)("span",{className:"dui-context-chip-label",children:j.label}),j.meta&&(0,v.jsx)("span",{className:"dui-context-chip-meta dui-num",children:j.meta}),et&&(0,v.jsx)("button",{type:"button",className:"dui-context-chip-remove","aria-label":`${t==="en"?"Remove":"\u79FB\u9664"} ${j.label}`,onClick:()=>et(j.id),children:(0,v.jsx)(br,{size:10})})]},j.id))}),(0,v.jsx)("div",{className:"dui-composer-scroll",children:(0,v.jsx)("textarea",{ref:Ys,rows:1,className:"dui-composer-textarea",value:wn,disabled:we,placeholder:Ia||(kt==="build"?t==="en"?"Add follow-up instructions\u2026":"\u8865\u5145\u8981\u6C42\u6216\u8C03\u6574\u65B9\u5411\u2026":t==="en"?"Ask a question\u2026 (Enter to send)":"\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),onChange:j=>Bp(j.target.value),onKeyDown:j=>{j.nativeEvent.isComposing||j.key==="Enter"&&!j.shiftKey&&(j.preventDefault(),Nr&&Pp())}})}),(0,v.jsxs)("div",{className:"dui-composer-row",children:[(0,v.jsx)("div",{className:"dui-composer-tools",children:Me}),(0,v.jsxs)("div",{className:"dui-composer-trailing",children:[Ue,Cr&&(0,v.jsx)(Ub,{compact:!0,locale:t,disabled:we,...bi,onTranscript:x1}),se&&Nr&&$&&(0,v.jsx)("button",{type:"button",className:"dui-composer-stop-secondary",disabled:Ke,"aria-label":t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:$,children:Ke?(0,v.jsx)(Pn,{size:12}):(0,v.jsx)(_o,{size:11})}),se&&!Nr&&$?(0,v.jsx)("button",{type:"button",className:"dui-composer-send dui-composer-send-stop",disabled:Ke,"aria-label":t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",title:t==="en"?"Stop":"\u505C\u6B62\u751F\u6210",onClick:$,children:Ke?(0,v.jsx)(Pn,{size:14}):(0,v.jsx)(_o,{size:12})}):(0,v.jsx)("button",{type:"submit",className:"dui-composer-send",disabled:!Nr,"aria-busy":we||void 0,"aria-label":t==="en"?"Send":"\u53D1\u9001",title:t==="en"?"Send (Enter)":"\u53D1\u9001 (Enter)",children:we?(0,v.jsx)(Pn,{size:14}):(0,v.jsx)(vb,{size:16})})]})]})]})})]})}var r1=fe(Nt(),1);var Yb={panel:"APP \u4E2D\u5FC3",title:"APP \u4E2D\u5FC3",modeLabel:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",modeOrdinary:"\u666E\u901A\u7528\u6237",modeProfessional:"\u4E13\u4E1A\u7528\u6237",modeOrdinaryHint:"\u4E0D\u60F3\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeProfessionalHint:"\u6211\u9700\u8981\u5173\u5FC3\u6280\u672F\u7EC6\u8282",modeSwitchedOrdinary:"\u5DF2\u5207\u6362\u4E3A\u666E\u901A\u7528\u6237\u6A21\u5F0F\u3002",modeSwitchedProfessional:"\u5DF2\u5207\u6362\u4E3A\u4E13\u4E1A\u7528\u6237\u6A21\u5F0F\u3002",modeSaveError:"\u65E0\u6CD5\u4FDD\u5B58\u6A21\u5F0F\u3002\u672C\u6B21\u9009\u62E9\u53EA\u5728\u5F53\u524D\u7A97\u53E3\u6709\u6548\u3002",onboardingTitle:"\u6B22\u8FCE\u4F7F\u7528 APP \u4E2D\u5FC3",onboardingSubtitle:"\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\uFF0C\u4E4B\u540E\u968F\u65F6\u53EF\u5728\u8BBE\u7F6E\u4E2D\u5FC3\u8C03\u6574\u3002",onboardingUpdateBadge:"\u65B0\u7248\u5F15\u5BFC",onboardingStep1Label:"\u534F\u4F5C\u6A21\u5F0F",onboardingStep2Label:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",onboardingStepProgress:"\u7B2C {step} / {total} \u6B65",onboardingStep1Title:"\u9009\u62E9\u521B\u5EFA\u534F\u4F5C\u65B9\u5F0F",onboardingStep1Subtitle:"\u51B3\u5B9A\u65B0\u5EFA\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u5BF9\u9F50\u6280\u672F\u7EC6\u8282\u3002",onboardingStep2Title:"\u914D\u7F6E\u589E\u5F3A\u63D2\u4EF6\u7684\u4F5C\u7528\u8303\u56F4",onboardingStep2Subtitle:"APP \u4E2D\u5FC3\u5185\u7F6E\u4E86 Better PTC \u4E0E Better Ask \u4E24\u9879\u53EF\u914D\u7F6E\u8303\u56F4\u7684\u589E\u5F3A\u63D2\u4EF6\uFF0C\u5E76\u968F\u5305\u96C6\u6210\u5B98\u65B9 GenUI \u53EF\u89C6\u5316\u6E32\u67D3\u7EC4\u4EF6\u3002\u4FEE\u6539\u540E\u5373\u65F6\u751F\u6548\uFF0C\u65E0\u9700\u91CD\u542F\u3002",onboardingOrdinaryDescription:"\u4E0D\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF0C\u81EA\u52A8\u9009\u597D\u6846\u67B6\u4E0E\u4F9D\u8D56\uFF0C\u7528\u754C\u9762\u8349\u56FE\u786E\u8BA4\u540E\u76F4\u63A5\u6253\u5305\u3002",onboardingProfessionalDescription:"\u5148\u8BF4\u660E\u67B6\u6784\u3001\u6280\u672F\u6808\u9009\u62E9\u3001\u80FD\u529B\u6743\u9650\u4E0E\u53D6\u820D\uFF0C\u786E\u8BA4\u540E\u518D\u52A8\u624B\u6784\u5EFA\u3002",onboardingNext:"\u4E0B\u4E00\u6B65",onboardingPrev:"\u4E0A\u4E00\u6B65",onboardingFinish:"\u5B8C\u6210\u5E76\u5F00\u59CB",onboardingSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",onboardingCancelReturn:"\u8FD4\u56DE\u8BBE\u7F6E",onboardingSaveError:"\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",scopeAppCenterOnly:"\u4EC5 App Center \u4F1A\u8BDD",scopeAllSessions:"\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",pluginScopePtcTitle:"Better PTC\uFF08\u7B49\u5F85\u671F\u95F4\u6682\u505C\u8BA1\u65F6\uFF09",pluginScopePtcDesc:"\u5728\u7B49\u5F85\u4F60\u56DE\u7B54\u95EE\u9898\u6216\u5BA1\u67E5\u65B9\u6848\u671F\u95F4\u81EA\u52A8\u6682\u505C PTC 60 \u79D2\u5012\u8BA1\u65F6\uFF0C\u907F\u514D\u957F\u4EFB\u52A1\u88AB\u610F\u5916\u8D85\u65F6\u4E2D\u65AD\u3002",pluginScopePtcStandardLabel:"\u666E\u901A PTC",pluginScopePtcStandardStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcStandardStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 60s \u8017\u5C3D",pluginScopePtcStandardResult:"\u8D85\u65F6\u4E2D\u65AD",pluginScopePtcBetterLabel:"Better PTC",pluginScopePtcBetterStep1:"\u8FD0\u884C\u4EE3\u7801",pluginScopePtcBetterStep2:"\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6",pluginScopePtcBetterResult:"\u6062\u590D\u5E76\u5B8C\u6210",pluginScopeAskTitle:"Better Ask\uFF08\u53EF\u89C6\u5316\u8349\u56FE\u63D0\u95EE\uFF09",pluginScopeAskDesc:"\u652F\u6301\u4EA4\u4E92\u5F0F\u754C\u9762\u8349\u56FE\u9884\u89C8\u3001\u5E76\u6392\u65B9\u6848\u5BF9\u6BD4\u4E0E\u66F4\u6E05\u6670\u7684\u63D0\u95EE\u5361\u7247\uFF0C\u70B9\u51FB\u4E0B\u65B9\u6807\u7B7E\u53EF\u76F4\u63A5\u4F53\u9A8C\u3002",pluginScopeAskPreviewBadge:"\u53EF\u4EA4\u4E92\u793A\u4F8B",pluginScopeAskPreviewTimer:"\u8BA1\u65F6\u5DF2\u6682\u505C",pluginScopeAskPreviewQ:"\u4F60\u66F4\u504F\u597D\u54EA\u79CD\u5DE5\u4F5C\u533A\u5E03\u5C40\uFF1F",pluginScopeAskTabA:"\u65B9\u6848 A \xB7 \u7D27\u51D1\u5206\u680F",pluginScopeAskTabB:"\u65B9\u6848 B \xB7 \u5361\u7247\u7F51\u683C",pluginScopeAskPreviewNoteA:"\u5DE6\u4FA7\u5927\u7EB2\u6811 + \u53F3\u4FA7\u4E13\u6CE8\u7F16\u8F91\u533A",pluginScopeAskPreviewNoteB:"\u53CC\u680F\u6982\u89C8\u5361\u7247 + \u5FEB\u901F\u7B5B\u9009\u9876\u680F",pluginScopeGenuiTitle:"GenUI\uFF08@changfenhuang/dsh-genui\uFF09",pluginScopeGenuiDesc:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E\u5B98\u65B9 GenUI \u6E32\u67D3\u80FD\u529B\uFF0C\u5728\u6240\u6709 DSH \u5BF9\u8BDD\u4E0E\u5185\u7F6E\u5E94\u7528\u4E2D\u652F\u6301\u4EA4\u4E92\u5F0F\u56FE\u8868\u3001Mermaid \u6D41\u7A0B\u56FE\u3001ECharts \u4E0E 3D \u89C6\u56FE\uFF1B\u53EF\u5728 DSH \u539F\u751F\u8BBE\u7F6E\u4E2D\u7BA1\u7406\u3002",pluginScopeGenuiBadge:"\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E",pluginScopeGenuiTagCharts:"ECharts \u56FE\u8868",pluginScopeGenuiTagMermaid:"Mermaid \u6D41\u7A0B\u56FE",pluginScopeGenuiTag3d:"3D / \u4EA4\u4E92\u89C6\u56FE",pluginScopeSaved:"\u5DF2\u66F4\u65B0\u63D2\u4EF6\u80FD\u529B\u8303\u56F4\uFF0C\u7ACB\u5373\u751F\u6548\u3002",pluginScopeSaveError:"\u66F4\u65B0\u63D2\u4EF6\u8303\u56F4\u5931\u8D25\uFF1A{error}",continue:"\u7EE7\u7EED",searchPlaceholder:"\u641C\u7D22\u5E94\u7528\u2026",searchEmptyTitle:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5E94\u7528",searchEmptyClear:"\u6E05\u7A7A\u641C\u7D22",installApp:"\u5B89\u88C5",installExternalApp:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",newAppShort:"\u65B0\u5EFA",newApp:"\u65B0\u5EFA\u5E94\u7528",settingsTitle:"\u8BBE\u7F6E\u4E2D\u5FC3",back:"\u8FD4\u56DE",backToList:"APP \u4E2D\u5FC3",refresh:"\u5237\u65B0",loadingApps:"\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026",myAppsSectionHeading:"\u6211\u7684\u5E94\u7528",displayModeLabel:"\u5C55\u793A\u5F62\u6001",displayMode_sidebar:"\u4EC5\u4FA7\u8FB9\u680F",displayMode_app:"\u4EC5\u72EC\u7ACB APP",displayMode_both:"\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",displayModeShort_sidebar:"\u4FA7\u8FB9\u680F",displayModeShort_app:"\u72EC\u7ACB APP",displayModeShort_both:"\u4FA7\u8FB9\u680F \xB7 APP",displayModeDesc_sidebar:"\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u4E2D\u5373\u5F00\u5373\u7528\uFF0C\u4E0D\u989D\u5916\u5360\u7528\u5E94\u7528\u7A0B\u5E8F\u76EE\u5F55",displayModeDesc_app:"\u6253\u5305\u5B89\u88C5\u5230 ~/Applications\uFF0C\u652F\u6301 Dock\u3001\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",displayModeDesc_both:"\u540C\u65F6\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u5E76\u5B89\u88C5\u72EC\u7ACB macOS \u5E94\u7528\u5305",displayModeNoMainViewHint:"\u6B64\u5E94\u7528\u4E3A\u83DC\u5355\u680F/\u60AC\u6D6E\u7A97\u4E13\u7528\u5F62\u6001\uFF0C\u4EC5\u652F\u6301\u4F5C\u4E3A\u72EC\u7ACB APP \u8FD0\u884C\u3002",openInSidebar:"\u4FA7\u8FB9\u680F\u6253\u5F00",openStandaloneApp:"\u72EC\u7ACB APP \u6253\u5F00",openStandaloneShort:"\u72EC\u7ACB\u6253\u5F00",switchToBothAndOpen:"\u4EE5\u72EC\u7ACB APP \u6253\u5F00",switchingToApp:"\u6B63\u5728\u6253\u5305\u72EC\u7ACB APP\u2026",embeddedReload:"\u5237\u65B0\u9875\u9762",embeddedQuickEdit:"\u5FEB\u6377\u4FEE\u6539",embeddedQuickEditDrawerTitle:"\u5FEB\u6377\u4FEE\u6539\u8FDB\u5C55",embeddedQuickEditResizeHandle:"\u62D6\u62FD\u8C03\u6574\u5FEB\u6377\u4FEE\u6539\u62BD\u5C49\u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09",embeddedQuickEditPopout:"\u5728\u6784\u5EFA\u89C6\u56FE\u6253\u5F00",embeddedQuickEditDoneReloaded:"\u4FEE\u6539\u5DF2\u5B8C\u6210\uFF0C\u9875\u9762\u5DF2\u81EA\u52A8\u5237\u65B0\u3002",embeddedFloatingOpen:"\u547C\u51FA\u60AC\u6D6E\u7A97",embeddedFloatingOpened:"\u5DF2\u547C\u51FA\u60AC\u6D6E\u7A97\u3002",embeddedFloatingError:"\u65E0\u6CD5\u547C\u51FA\u60AC\u6D6E\u7A97\uFF1A{error}",embeddedSettings:"\u5E94\u7528\u8BBE\u7F6E",embeddedUnavailableTitle:"\u5E94\u7528\u89C6\u56FE\u6682\u4E0D\u53EF\u7528",embeddedUnavailableDesc:"\u672C\u5730\u5E95\u5EA7\u6865\u63A5\u5C1A\u672A\u5C31\u7EEA\u6216\u8BE5\u5E94\u7528\u7F3A\u5C11\u4E3B\u9875\u9762\u5165\u53E3\u3002",embeddedOpenTroubleshoot:"\u524D\u5F80\u81EA\u52A8\u6392\u969C",builtinSectionHeading:"\u5185\u7F6E\u63A8\u8350\u5E94\u7528",builtinSectionSubtitle:"\u5F00\u7BB1\u5373\u7528\uFF0C\u4E00\u952E\u56FA\u5B9A\u5230 DSH \u5DE6\u4FA7\u680F\u6216\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",builtinInstalledBadge:"\u5DF2\u5B89\u88C5",builtinUpdateBadge:"\u6709\u65B0\u7248\u672C",builtinInstallNow:"\u4E00\u952E\u5B89\u88C5",builtinInstalling:"\u5B89\u88C5\u4E2D\u2026",builtinUpdateNow:"\u66F4\u65B0\u81F3 v{version}",builtinUpdating:"\u66F4\u65B0\u4E2D\u2026",builtinInstallSuccess:"\u5DF2\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u300C{name}\u300D\u3002",builtinUpdateSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3\u6700\u65B0\u7248\u672C\u3002",builtinInstallError:"\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u5931\u8D25\uFF1A{error}",builtinPreviewKnowledgeBadge:"\u6587\u6863 \xB7 \u77E5\u8BC6\u5E93",builtinPreviewKnowledgeExport:"DOCX / PPTX",builtinPreviewPaperBadge:"PDF \xB7 arXiv",builtinPreviewPaperAsk:"AI \u7CBE\u8BFB",installModalTitle:"\u5B89\u88C5\u5916\u90E8\u5E94\u7528",installTabGithub:"GitHub",installTabNpm:"npm",installTabArchive:"\u538B\u7F29\u5305",installTabLocal:"\u672C\u5730\u8DEF\u5F84",installGithubPlaceholder:"owner/repo \u6216 https://github.com/owner/repo",installGithubRefLabel:"\u5206\u652F / \u6807\u7B7E\uFF08\u53EF\u9009\uFF09",installGithubRefPlaceholder:"\u5982 main \u6216 v1.0.0",installGithubSubpathLabel:"\u5B50\u76EE\u5F55\uFF08\u53EF\u9009\uFF09",installGithubSubpathPlaceholder:"\u5982 apps/my-tool",installNpmPlaceholder:"\u5305\u540D\u6216\u5305\u540D@\u7248\u672C\uFF0C\u5982 @org/dsh-tool@latest",installArchivePlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u672C\u5730 .zip / .tar.gz / .tgz \u6587\u4EF6\u8DEF\u5F84",installLocalPlaceholder:"\u8F93\u5165\u6216\u9009\u62E9\u5305\u542B app.json \u7684\u672C\u5730\u6587\u4EF6\u5939\u8DEF\u5F84",installBrowseFile:"\u9009\u62E9\u6587\u4EF6\u2026",installBrowseFolder:"\u9009\u62E9\u6587\u4EF6\u5939\u2026",installInspectAction:"\u89E3\u6790\u5E76\u9884\u89C8",installInspecting:"\u6B63\u5728\u89E3\u6790\u6765\u6E90\u2026",installInspectError:"\u89E3\u6790\u6765\u6E90\u5931\u8D25\uFF1A{error}",installLocationRequired:"\u8BF7\u5148\u8F93\u5165\u6216\u9009\u62E9\u5B89\u88C5\u6765\u6E90\u8DEF\u5F84\u3002",installCandidatesTitle:"\u68C0\u6D4B\u5230\u591A\u4E2A\u5E94\u7528\uFF0C\u8BF7\u9009\u62E9\u8981\u5B89\u88C5\u7684\u4E00\u9879",installCustomNameLabel:"\u81EA\u5B9A\u4E49\u5E94\u7528\u540D\u79F0\uFF08\u53EF\u9009\uFF09",installCustomNamePlaceholder:"\u7559\u7A7A\u5219\u4F7F\u7528\u9ED8\u8BA4\u540D\u79F0",installOverwriteLabel:"\u5DF2\u5B58\u5728\u540C ID \u5E94\u7528\uFF0C\u8986\u76D6\u66F4\u65B0\u5B89\u88C5",installConfirmAction:"\u786E\u8BA4\u5B89\u88C5",installConfirming:"\u6B63\u5728\u5B89\u88C5\u2026",installConfirmError:"\u5B89\u88C5\u5931\u8D25\uFF1A{error}",installSuccessTitle:"\u5DF2\u5B89\u88C5\u300C{name}\u300D",installSuccessDesc:"\u5E94\u7528\u5DF2\u5C31\u7EEA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002",installOpenNow:"\u7ACB\u5373\u6253\u5F00",installBackToSource:"\u66F4\u6362\u6765\u6E90",installSourceKind_github:"GitHub",installSourceKind_npm:"npm",installSourceKind_archive:"\u538B\u7F29\u5305",installSourceKind_local:"\u672C\u5730\u76EE\u5F55",installSourceKind_builtin:"\u5185\u7F6E\u5E94\u7528",installSourceKind_created:"\u672C\u5730\u521B\u5EFA",editAppAction:"\u7F16\u8F91",editModalTitle:"\u7F16\u8F91\u5E94\u7528\u4FE1\u606F",editNameLabel:"\u5E94\u7528\u540D\u79F0",editNamePlaceholder:"\u8F93\u5165\u5E94\u7528\u663E\u793A\u540D\u79F0",editDescLabel:"\u5E94\u7528\u7B80\u4ECB",editDescPlaceholder:"\u7B80\u77ED\u63CF\u8FF0\u8FD9\u4E2A\u5E94\u7528\u7684\u7528\u9014\u2026",editIconLabel:"\u5E94\u7528\u56FE\u6807",editIconTabTemplate:"\u5185\u7F6E\u56FE\u6807\u6A21\u677F",editIconTabUpload:"\u4E0A\u4F20\u672C\u5730\u56FE\u7247",editIconUploadAction:"\u9009\u62E9 SVG / PNG \u56FE\u7247",editIconUploadHint:"\u652F\u6301 SVG\u3001PNG\u3001WebP\uFF08\u6700\u5927 2 MB\uFF09\uFF0C\u5EFA\u8BAE\u65B9\u5F62\u56FE\u6807",editIconTooLarge:"\u56FE\u6807\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 2 MB\u3002",editIconInvalidType:"\u4EC5\u652F\u6301 SVG\u3001PNG\u3001JPEG \u6216 WebP \u683C\u5F0F\u56FE\u7247\u3002",editIconReset:"\u6062\u590D\u539F\u56FE\u6807",editSaveAction:"\u4FDD\u5B58\u66F4\u6539",editSaving:"\u6B63\u5728\u4FDD\u5B58\u2026",editSaveSuccess:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u5E94\u7528\u4FE1\u606F\u3002",editSaveError:"\u4FDD\u5B58\u5E94\u7528\u4FE1\u606F\u5931\u8D25\uFF1A{error}",editNameRequired:"\u5E94\u7528\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A\u3002",checkUpdateAction:"\u68C0\u67E5\u66F4\u65B0",checkingUpdate:"\u68C0\u67E5\u4E2D\u2026",updateNowAction:"\u7ACB\u5373\u66F4\u65B0",updatingApp:"\u6B63\u5728\u66F4\u65B0\u2026",updateAvailableNotice:"\u53D1\u73B0\u65B0\u7248\u672C v{latest}\uFF08\u5F53\u524D v{current}\uFF09",updateUpToDateNotice:"\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08v{current}\uFF09\u3002",updateSuccessNotice:"\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3 v{version}\u3002",updateErrorNotice:"\u66F4\u65B0\u5931\u8D25\uFF1A{error}",emptyStudioHeading:"\u60F3\u7ED9\u4F60\u7684 Mac \u505A\u4E2A\u4EC0\u4E48\u5C0F\u5E94\u7528\uFF1F",emptyStudioSubtitle:"\u8BF4\u51FA\u4F60\u7684\u60F3\u6CD5\uFF0C\u5148\u770B\u754C\u9762\u8349\u56FE\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",emptyStudioPlaceholder:"\u4F8B\u5982\uFF1A\u6309 \u2325 Space \u5524\u51FA\u4E00\u4E2A\u684C\u9762\u5C0F\u6D6E\u7A97\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5E2E\u6211\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\u5E76\u8BFB\u51FA\u6765\u2026",emptyStudioSubmit:"\u5F00\u59CB\u8BBE\u8BA1",emptyStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",starterSectionHeading:"\u6216\u8005\u76F4\u63A5\u4ECE\u4E00\u4E2A\u5E38\u89C1\u5F62\u6001\u5F00\u59CB",starterUseAction:"\u7528\u6B64\u7075\u611F \u2192",starterVoiceName:"\u968F\u8EAB\u542C\u8BB0",starterVoiceForm:"\u60AC\u6D6E\u7A97 \xB7 \u2325Space",starterVoiceDesc:"\u6309\u4F4F\u5FEB\u6377\u952E\u968F\u65F6\u53E3\u8FF0\u63D0\u95EE\uFF0C\u81EA\u52A8\u8BFB\u51FA\u56DE\u7B54\u5E76\u6574\u7406\u8981\u70B9",starterVoicePrompt:"\u505A\u4E00\u4E2A\u6309 \u2325 Space \u5524\u51FA\u7684\u684C\u9762\u60AC\u6D6E\u7A97\u5E94\u7528\u300C\u968F\u8EAB\u542C\u8BB0\u300D\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5411 DSH \u63D0\u95EE\u6216\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\uFF0C\u5E76\u81EA\u52A8\u7528\u8BED\u97F3\u8BFB\u51FA\u56DE\u7B54\u4E0E\u6574\u7406\u8981\u70B9",starterVoicePreviewHint:"\u5E2E\u6211\u603B\u7ED3\u521A\u624D\u526A\u8D34\u677F\u2026",starterMorningName:"\u6668\u95F4\u64AD\u62A5",starterMorningForm:"\u83DC\u5355\u680F \xB7 \u6BCF\u65E5 09:00",starterMorningDesc:"\u6BCF\u5929 09:00 \u81EA\u52A8\u6C47\u603B\u65E5\u5386\u4E0E\u5F85\u529E\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5373\u53EF\u8FFD\u95EE",starterMorningPrompt:"\u505A\u4E00\u4E2A\u5E38\u9A7B\u83DC\u5355\u680F\u7684\u5E94\u7528\u300C\u6668\u95F4\u64AD\u62A5\u300D\uFF0C\u6BCF\u5929 09:00 \u5B9A\u65F6\u6C47\u603B\u4ECA\u65E5\u91CD\u70B9\u4E0E\u5F85\u529E\uFF0C\u652F\u6301\u4E00\u952E\u8BED\u97F3\u64AD\u62A5\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5F39\u7A97\u53EF\u76F4\u63A5\u7EE7\u7EED\u8FFD\u95EE",starterMorningPreviewTitle:"\u4ECA\u65E5 3 \u9879\u91CD\u70B9",starterMorningPreviewPlay:"\u25B6 \u64AD\u62A5",starterTidyName:"\u684C\u9762\u7406\u8D27\u5458",starterTidyForm:"\u72EC\u7ACB\u7A97\u53E3",starterTidyDesc:"\u4E00\u952E\u8BC6\u522B\u4E0B\u8F7D\u4E0E\u622A\u56FE\u76EE\u5F55\uFF0C\u81EA\u52A8\u91CD\u547D\u540D\u5F52\u6863\u5E76\u53D1\u7CFB\u7EDF\u901A\u77E5",starterTidyPrompt:"\u505A\u4E00\u4E2A\u72EC\u7ACB\u7A97\u53E3\u5E94\u7528\u300C\u684C\u9762\u7406\u8D27\u5458\u300D\uFF0C\u4E00\u952E\u626B\u63CF\u4E0B\u8F7D\u548C\u622A\u56FE\u6587\u4EF6\u5939\uFF0C\u81EA\u52A8\u5206\u7C7B\u91CD\u547D\u540D\u5E76\u5F52\u6863\u6574\u7406\uFF0C\u5B8C\u6210\u540E\u53D1\u9001 macOS \u7CFB\u7EDF\u901A\u77E5",starterTidyPreviewStatus:"\u5DF2\u5F52\u6863 14 \u9879",starterPomoName:"\u9759\u9ED8\u756A\u8304",starterPomoForm:"\u83DC\u5355\u680F\u8BA1\u65F6\u5668",starterPomoDesc:"\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u8BA1\u65F6\u5668\uFF0C\u652F\u6301\u5FEB\u6377\u952E\u5F00\u5173\u4E0E\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPrompt:"\u505A\u4E00\u4E2A\u4E0D\u9700\u8981\u8054\u7F51\u6216 AI \u7684\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u756A\u8304\u949F\u300C\u9759\u9ED8\u756A\u8304\u300D\uFF0C\u652F\u6301\u5168\u5C40\u5FEB\u6377\u952E\u5F00\u59CB/\u6682\u505C\u300125 \u5206\u949F\u4E13\u6CE8\u5012\u8BA1\u65F6\u4E0E\u6BCF\u65E5\u4E13\u6CE8\u7EDF\u8BA1",starterPomoPreviewCaption:"\u4E13\u6CE8\u4E2D \xB7 \u65E0\u9700 AI",activeBuildRunning:"\u6B63\u5728\u6784\u5EFA\u4E2D",activeBuildPhaseThinking:"\u6B63\u5728\u6784\u601D\u65B9\u6848",activeBuildPhaseTool:"\u6B63\u5728\u7F16\u5199\u4E0E\u9A8C\u8BC1",activeBuildPhaseSubagent:"\u540E\u53F0\u5E76\u884C\u6784\u5EFA\u4E2D",activeBuildPhaseQuestion:"\u7B49\u5F85\u4F60\u7684\u786E\u8BA4",activeBuildPhaseApproval:"\u7B49\u5F85\u4F60\u7684\u5BA1\u6279",activeBuildReturn:"\u8FD4\u56DE\u6784\u5EFA\u89C6\u56FE \u2192",formFactor_window:"\u72EC\u7ACB\u7A97\u53E3",formFactor_floating:"\u60AC\u6D6E\u7A97",formFactor_tray:"\u83DC\u5355\u680F",openApp:"\u6253\u5F00",focusApp:"\u5207\u5230\u524D\u53F0",openingApp:"\u6B63\u5728\u6253\u5F00\u2026",quitApp:"\u9000\u51FA",quittingApp:"\u6B63\u5728\u9000\u51FA\u2026",quitSuccess:"\u5DF2\u9000\u51FA\u300C{name}\u300D\u3002",quitError:"\u9000\u51FA\u5E94\u7528\u5931\u8D25\uFF1A{error}",runningBadge:"\u8FD0\u884C\u4E2D",chatModify:"\u5BF9\u8BDD\u4FEE\u6539",continueChatModify:"\u7EE7\u7EED\u5BF9\u8BDD\u4FEE\u6539",packagedBadge:"\u5DF2\u5B89\u88C5",draftBadge:"\u8349\u7A3F",noDescription:"\u6682\u65E0\u5E94\u7528\u8BF4\u660E",launchSuccess:"\u5DF2\u6253\u5F00\u300C{name}\u300D\u3002",launchError:"\u6253\u5F00\u5E94\u7528\u5931\u8D25\uFF1A{error}",repackSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5230 {path}\u3002",repackError:"\u91CD\u65B0\u6253\u5305\u5931\u8D25\uFF1A{error}",deleteSuccess:"\u5DF2\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\u3002",deleteError:"\u5378\u8F7D\u5220\u9664\u5931\u8D25\uFF1A{error}",cap_agent:"\u667A\u80FD\u5BF9\u8BDD",cap_stt:"\u8BED\u97F3\u8F93\u5165",cap_tts:"\u8BED\u97F3\u6717\u8BFB",cap_cua:"\u684C\u9762\u64CD\u63A7",cap_schedule:"\u5B9A\u65F6\u8FD0\u884C",cap_mcp:"MCP",cap_skills:"Skills",cap_workspace:"\u5DE5\u4F5C\u533A",approvalBannerTitle:"\u684C\u9762\u64CD\u63A7\u786E\u8BA4",approvalPendingCount:"{count} \u9879\u5F85\u786E\u8BA4",approvalHighRisk:"\u9AD8\u98CE\u9669",approvalFromApp:"\u6765\u81EA {name}",approvalAllowOnce:"\u5141\u8BB8\u672C\u6B21",approvalAllowAlways:"\u59CB\u7EC8\u5141\u8BB8",approvalDeny:"\u62D2\u7EDD",approvalResolved:"\u5DF2\u63D0\u4EA4\u5BA1\u6279\u7ED3\u679C\u3002",approvalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",settingsSectionMode:"\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",settingsSectionAppModels:"\u5168\u5C40 APP \u6A21\u578B\u4E0E API",settingsSectionPlugins:"\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",settingsSectionHelper:"\u6743\u9650\u4E0E Helper \u72B6\u6001",settingsSectionHotkeys:"\u5168\u5C40\u5FEB\u6377\u952E",settingsSectionVoice:"\u8BED\u97F3\u4E0E\u6717\u8BFB",settingsSectionStorage:"\u6743\u9650\u4E0E\u672C\u5730\u76EE\u5F55",helperSectionDesc:"\u7531\u5355\u4E00\u5E38\u9A7B Helper App \u7EDF\u4E00\u6258\u7BA1\u7CFB\u7EDF\u9EA6\u514B\u98CE\u3001\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\uFF0C\u7528\u6237\u5E94\u7528\u91CD\u5EFA\u65F6\u65E0\u9700\u91CD\u590D\u6388\u6743\u3002",helperStatusTitle:"DSH App Center Helper",helperStatusRunning:"\u8FD0\u884C\u4E2D \xB7 PID {pid}",helperStatusInstalledStopped:"\u5DF2\u5B89\u88C5 \xB7 \u672A\u8FD0\u884C",helperStatusNotInstalled:"\u672A\u5B89\u88C5",helperMicLabel:"\u9EA6\u514B\u98CE\u6743\u9650",helperAccessibilityLabel:"\u8F85\u52A9\u529F\u80FD\u6743\u9650",helperPermAuthorized:"\u5DF2\u6388\u6743",helperPermDenied:"\u5DF2\u62D2\u7EDD",helperPermNotDetermined:"\u5F85\u9996\u6B21\u8BF7\u6C42",helperPermUnknown:"\u672A\u77E5",helperPermTrusted:"\u5DF2\u6388\u6743",helperPermUntrusted:"\u672A\u6388\u6743",helperInstallStartBtn:"\u5B89\u88C5 / \u542F\u52A8 Helper",helperRestartBtn:"\u91CD\u542F Helper",helperInstalling:"\u6B63\u5728\u542F\u52A8\u2026",helperInstallDone:"Helper \u72B6\u6001\u5DF2\u66F4\u65B0\u3002",helperInstallError:"\u542F\u52A8 Helper \u5931\u8D25\uFF1A{error}",helperRefreshBtn:"\u5237\u65B0\u72B6\u6001",helperStatsSummary:"\u5DF2\u6CE8\u518C {hotkeys} \u4E2A\u5FEB\u6377\u952E \xB7 {panels} \u4E2A\u60AC\u6D6E\u7A97",hotkeysSectionDesc:"\u6240\u6709\u5E94\u7528\u5171\u4EAB\u7EDF\u4E00\u5FEB\u6377\u952E\u6CE8\u518C\u8868\uFF0C\u51B2\u7A81\u81EA\u52A8\u63D0\u793A\uFF0C\u4FEE\u6539\u540E\u5373\u65F6\u540C\u6B65\u5230 Helper\u3002",hotkeysEmpty:"\u5F53\u524D\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAppEmpty:"\u8BE5\u5E94\u7528\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",hotkeysAction_toggleFloating:"\u547C\u51FA\u60AC\u6D6E\u7A97",hotkeysAction_focusApp:"\u805A\u7126\u5E94\u7528",hotkeysAction_custom:"\u81EA\u5B9A\u4E49\u52A8\u4F5C",hotkeysRecordPrompt:"\u6309\u4E0B\u7EC4\u5408\u952E\u2026",hotkeysRecordClickHint:"\u70B9\u51FB\u5F55\u5236\u5FEB\u6377\u952E\uFF08\u9700\u542B \u2318/\u2325/\u2303\uFF09",hotkeysRecordCancel:"Esc \u53D6\u6D88",hotkeysConflictBadge:"\u5FEB\u6377\u952E\u51B2\u7A81",hotkeysAddForApp:"\u6DFB\u52A0\u5FEB\u6377\u952E",hotkeysRemove:"\u79FB\u9664\u5FEB\u6377\u952E",hotkeysSaved:"\u5DF2\u66F4\u65B0\u5FEB\u6377\u952E\u914D\u7F6E\u3002",hotkeysRemoved:"\u5DF2\u79FB\u9664\u5FEB\u6377\u952E\u3002",hotkeysError:"\u66F4\u65B0\u5FEB\u6377\u952E\u5931\u8D25\uFF1A{error}",hotkeysEnableAria:"\u542F\u7528\u6216\u7981\u7528\u5FEB\u6377\u952E",hotkeysDetailSection:"\u5168\u5C40\u5FEB\u6377\u952E",settingsAppModelsHint:"\u6240\u6709\u5185\u7F6E\u4E0E\u81EA\u5EFA\u5E94\u7528\u5171\u7528\u6B64\u6A21\u578B\u4E0E\u5E76\u53D1\u914D\u7F6E\uFF0C\u5E38\u89C4\u7FFB\u8BD1\u3001\u603B\u7ED3\u4E0E\u95EE\u7B54\u8D70\u65E0\u4F1A\u8BDD\u76F4\u8FDE\uFF0C\u4E0D\u6C61\u67D3\u4F1A\u8BDD\u5217\u8868",settingsLlmConcurrencyTitle:"\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyDesc:"\u6240\u6709 APP \u7684\u76F4\u8FDE LLM API \u8BF7\u6C42\u5171\u4EAB\u6B64\u5E76\u53D1\u4E0A\u9650\uFF081\u2013100\uFF0C\u9ED8\u8BA4 20\uFF09\uFF0C\u8D85\u51FA\u90E8\u5206\u81EA\u52A8\u6392\u961F",settingsLlmConcurrencyReset:"\u6062\u590D\u9ED8\u8BA4 (20)",settingsLlmConcurrencyQueueStatus:"\u5F53\u524D\u8FD0\u884C {active} \xB7 \u6392\u961F {queued}",settingsLlmConcurrencySaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570\u4E3A {value}\u3002",settingsLlmConcurrencySaveError:"\u66F4\u65B0\u5E76\u53D1\u4E0A\u9650\u5931\u8D25\uFF1A{error}",settingsLlmConcurrencyDecrease:"\u51CF\u5C11\u6700\u5927\u5E76\u53D1\u6570",settingsLlmConcurrencyIncrease:"\u589E\u52A0\u6700\u5927\u5E76\u53D1\u6570",settingsPrimaryModelTitle:"\u4E3B\u6A21\u578B\uFF08\u6DF1\u5EA6\u95EE\u7B54\u4E0E\u62A5\u544A\u751F\u6210\uFF09",settingsPrimaryModelDesc:"\u7528\u4E8E\u6DF1\u5EA6\u95EE\u7B54\u3001\u8BBA\u6587\u5BFC\u8BFB\u3001Word/PPT \u62A5\u544A\u64B0\u5199\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 High",settingsAuxiliaryModelTitle:"\u8F85\u52A9\u6A21\u578B\uFF08\u7FFB\u8BD1\u3001\u6458\u8981\u4E0E\u5F52\u7C7B\uFF09",settingsAuxiliaryModelDesc:"\u7528\u4E8E\u9010\u9875\u7FFB\u8BD1\u3001\u7F51\u9875\u63D0\u70BC\u3001\u81EA\u52A8\u6807\u7B7E\u7B49\u8F7B\u91CF\u9AD8\u9891\u4EFB\u52A1\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 Low",settingsModelReset:"\u6062\u590D\u9ED8\u8BA4",settingsModelDefaultTag:"\u9ED8\u8BA4",settingsModelSaved:"\u5DF2\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u914D\u7F6E\u3002",settingsModelResetDone:"\u5DF2\u6062\u590D\u4E3A\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\u3002",settingsModelSaveError:"\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u5931\u8D25\uFF1A{error}",settingsReopenOnboardingTitle:"\u5F00\u59CB\u6307\u5F15\u4E0E\u529F\u80FD\u4ECB\u7ECD",settingsReopenOnboardingDesc:"\u91CD\u65B0\u6253\u5F00\u53EF\u89C6\u5316\u5F15\u5BFC\uFF0C\u67E5\u770B\u534F\u4F5C\u6A21\u5F0F\u4E0E\u589E\u5F3A\u63D2\u4EF6\u8BF4\u660E",settingsReopenOnboardingBtn:"\u91CD\u65B0\u6253\u5F00\u5F00\u59CB\u6307\u5F15",settingsSttTitle:"\u8BED\u97F3\u8F93\u5165\uFF08\u6309\u4F4F\u8BF4\u8BDD\uFF09",settingsTtsTitle:"\u8BED\u97F3\u6717\u8BFB\uFF08TTS\uFF09",settingsVoiceRemote:"\u5F53\u524D\u4F7F\u7528\u8FDC\u7AEF API \xB7 {provider}",settingsVoiceLocal:"\u5F53\u524D\u4F7F\u7528\u672C\u5730\u63D0\u4F9B\u5546 \xB7 {provider}",settingsVoiceUnavailable:"\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u670D\u52A1",settingsVoiceReady:"\u5DF2\u5C31\u7EEA",settingsVoiceNotReady:"\u672A\u5C31\u7EEA",settingsSyncVoice:"\u68C0\u6D4B\u5E76\u5207\u6362\u8FDC\u7AEF API",settingsSyncingVoice:"\u68C0\u6D4B\u4E2D\u2026",settingsSyncVoiceDone:"\u5DF2\u5237\u65B0\u8BED\u97F3\u4E0E\u6717\u8BFB\u670D\u52A1\u914D\u7F6E\u3002",settingsSyncVoiceError:"\u5237\u65B0\u8BED\u97F3\u914D\u7F6E\u5931\u8D25\uFF1A{error}",settingsCuaPolicyTitle:"\u684C\u9762\u64CD\u63A7 (CUA) \u9ED8\u8BA4\u7B56\u7565",settingsCuaPolicyDesc:"\u5F53\u72EC\u7ACB\u5E94\u7528\u8BF7\u6C42\u63A7\u5236\u5C4F\u5E55\u6216\u952E\u9F20\u65F6\u7684\u9ED8\u8BA4\u5904\u7406\u65B9\u5F0F",settingsCuaAsk:"\u6BCF\u6B21\u8BE2\u95EE",settingsCuaDeny:"\u59CB\u7EC8\u62D2\u7EDD",settingsCuaSaved:"\u5DF2\u66F4\u65B0\u684C\u9762\u64CD\u63A7\u9ED8\u8BA4\u7B56\u7565\u3002",settingsBridgeTitle:"\u7CFB\u7EDF\u5065\u5EB7\u4E0E\u81EA\u52A8\u6392\u969C",settingsBridgeReady:"\u8FD0\u884C\u6B63\u5E38",settingsBridgeOffline:"\u9700\u8981\u6392\u969C",settingsOpenTroubleshoot:"\u81EA\u52A8\u6392\u969C \u2192",settingsAppsDirTitle:"\u5E94\u7528\u6E90\u7801\u76EE\u5F55",settingsApplicationsDirTitle:"\u5E94\u7528\u5B89\u88C5\u76EE\u5F55",settingsOpenInFinder:"\u5728 Finder \u6253\u5F00",settingsOpenFinderError:"\u65E0\u6CD5\u5728 Finder \u6253\u5F00\uFF1A{error}",troubleshootTitle:"\u81EA\u52A8\u6392\u969C",troubleshootChecking:"\u6B63\u5728\u68C0\u6D4B\u7CFB\u7EDF\u4E0E\u5E95\u5EA7\u72B6\u6001\u2026",troubleshootRecheck:"\u91CD\u65B0\u68C0\u6D4B",troubleshootAutoFixAll:"\u4E00\u952E\u81EA\u52A8\u4FEE\u590D",troubleshootFixing:"\u6B63\u5728\u4FEE\u590D\u2026",troubleshootFixOne:"\u4FEE\u590D",troubleshootFixDone:"\u5DF2\u5B8C\u6210\u81EA\u52A8\u4FEE\u590D\u5E76\u91CD\u65B0\u68C0\u6D4B\u3002",troubleshootNothingToFix:"\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u9879\u5747\u5DF2\u6B63\u5E38\u3002",troubleshootError:"\u6392\u969C\u6267\u884C\u5931\u8D25\uFF1A{error}",troubleshootIncomingTitle:"\u6765\u81EA\u72EC\u7ACB\u5E94\u7528\u7684\u6392\u969C\u8BF7\u6C42",troubleshootOverallOk:"\u5E95\u5EA7\u4E0E\u5168\u90E8\u670D\u52A1\u8FD0\u884C\u6B63\u5E38",troubleshootOverallAttention:"\u68C0\u6D4B\u5230\u4EE5\u4E0B\u9879\u76EE\u9700\u8981\u5904\u7406",troubleshootShowDetails:"\u67E5\u770B\u6280\u672F\u8BE6\u60C5",troubleshootHideDetails:"\u6536\u8D77\u6280\u672F\u8BE6\u60C5",troubleshootStatusOk:"\u6B63\u5E38",troubleshootStatusWarn:"\u5F85\u4F18\u5316",troubleshootStatusError:"\u5F02\u5E38",troubleshootAllGoodHint:"\u73B0\u5728\u53EF\u4EE5\u76F4\u63A5\u56DE\u5230\u72EC\u7ACB\u5E94\u7528\u7EE7\u7EED\u4F7F\u7528\uFF0C\u5E95\u5EA7\u4F1A\u81EA\u52A8\u4FDD\u6301\u9759\u9ED8\u8FDE\u63A5\u3002",moreActions:"\u66F4\u591A",repackApp:"\u4EC5\u91CD\u65B0\u6253\u5305",repackingApp:"\u6253\u5305\u4E2D\u2026",repackAndRelaunch:"\u91CD\u88C5\u5E76\u91CD\u542F",repackingAndRelaunching:"\u6B63\u5728\u91CD\u88C5\u2026",repackRelaunchSuccess:"\u5DF2\u91CD\u65B0\u6253\u5305\u5E76\u91CD\u542F\u300C{name}\u300D\u3002",revealSourceInFinder:"\u5728 Finder \u663E\u793A\u6E90\u7801",revealBundleInFinder:"\u5728 Finder \u663E\u793A\u5E94\u7528",uninstallApp:"\u5378\u8F7D\u5220\u9664",uninstallConfirmTitle:"\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\uFF1F",uninstallConfirmBody:"\u5C06\u4ECE ~/Applications \u79FB\u9664\u5E94\u7528\u5305\uFF0C\u5E76\u53EF\u540C\u65F6\u5220\u9664\u672C\u5730\u6E90\u7801\u76EE\u5F55\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002",uninstallRemoveFiles:"\u540C\u65F6\u5220\u9664\u672C\u5730\u9879\u76EE\u76EE\u5F55\uFF08\u4E0D\u53EF\u6062\u590D\uFF09",cancel:"\u53D6\u6D88",confirmDelete:"\u5378\u8F7D\u5E76\u5220\u9664",deleting:"\u6B63\u5728\u79FB\u9664\u2026",dialogClose:"\u5173\u95ED",sessionsTitle:"\u5BF9\u8BDD\u8BB0\u5F55",sessionsTabBuild:"\u6784\u5EFA\u4E0E\u8FED\u4EE3",sessionsTabRuntime:"\u8FD0\u884C\u8BB0\u5F55",sessionsEmptyBuild:"\u6682\u65E0\u6784\u5EFA\u6216\u8FED\u4EE3\u8BB0\u5F55\u3002",sessionsEmptyRuntime:"\u8BE5\u5E94\u7528\u5C1A\u672A\u4EA7\u751F\u8FD0\u884C\u8BB0\u5F55\u3002",sessionUntitled:"\u672A\u547D\u540D\u4F1A\u8BDD",sessionRunning:"\u8FDB\u884C\u4E2D",returnToBuildView:"\u56DE\u5230\u6784\u5EFA\u89C6\u56FE",openRawSession:"\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD",studioTitle:"\u65B0\u5EFA\u5E94\u7528",studioHeaderSubtitle:"\u5148\u7528\u8349\u56FE\u786E\u8BA4\uFF0C\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",iterateTitle:"\u5BF9\u8BDD\u4FEE\u6539",iterateHeaderSubtitle:"\u5148\u8BF4\u660E\u4FEE\u6539\u76EE\u6807\uFF0C\u6D89\u53CA\u754C\u9762\u6539\u52A8\u65F6\u518D\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioHeading:"\u60F3\u5BF9\u300C{name}\u300D\u505A\u4EC0\u4E48\u4FEE\u6539\uFF1F",iterateStudioSubtitle:"\u5148\u544A\u8BC9\u6211\u4F60\u60F3\u6539\u4EC0\u4E48\uFF0C\u9700\u8981\u8C03\u6574\u754C\u9762\u65F6\u4F1A\u5148\u51FA\u8349\u56FE\u786E\u8BA4",iterateStudioPlaceholder:"\u4F8B\u5982\uFF1A\u8C03\u6574\u6D6E\u7A97\u5E03\u5C40\u3001\u65B0\u589E\u4E00\u4E2A\u5FEB\u6377\u952E\u3001\u4FEE\u590D\u67D0\u4E2A\u6309\u94AE\u4EA4\u4E92\u6216\u8865\u5145\u65B0\u529F\u80FD\u2026",iterateStudioSubmit:"\u5F00\u59CB\u4FEE\u6539",iterateStudioStarting:"\u6B63\u5728\u542F\u52A8\u2026",iterateStartError:"\u542F\u52A8\u4FEE\u6539\u5931\u8D25\uFF1A{error}",studioStartError:"\u542F\u52A8\u521B\u5EFA\u5931\u8D25\uFF1A{error}",studioDraftFallback:"\u65B0\u5EFA\u5E94\u7528",studioStatusWorking:"\u6784\u5EFA\u4E2D",studioStatusWaitingAsk:"\u5F85\u786E\u8BA4",studioStatusWaitingApproval:"\u7B49\u5F85\u5BA1\u6279",studioStatusCompleted:"\u5DF2\u5B8C\u6210",studioStatusIdle:"\u5DF2\u6682\u505C",studioStatusError:"\u9700\u5904\u7406",studioAppDetail:"\u5E94\u7528\u8BE6\u60C5",studioViewFullSession:"\u5B8C\u6574\u4F1A\u8BDD",studioAiName:"APP \u4E2D\u5FC3",studioNarrativeWorking:"\u6B63\u5728\u4E3A\u4F60\u89C4\u5212\u5E76\u6784\u5EFA\u8FD9\u4E2A macOS \u5E94\u7528\uFF0C\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u7B7E\u540D\u5E76\u88C5\u8FDB\u300C\u5E94\u7528\u7A0B\u5E8F\u300D\u3002",studioNarrativeAsk:"\u8BF7\u5148\u786E\u8BA4\u4E0B\u9762\u7684\u754C\u9762\u4E0E\u4EA4\u4E92\u65B9\u6848\uFF0C\u9009\u597D\u540E\u6211\u5C06\u7EE7\u7EED\u5B9E\u73B0\u5E76\u6253\u5305\u3002",studioNarrativeApproval:"\u6784\u5EFA\u8FC7\u7A0B\u89E6\u53D1\u4E86\u4E00\u9879\u9700\u8981\u4F60\u786E\u8BA4\u7684\u64CD\u4F5C\uFF0C\u8BF7\u5BA1\u6279\u540E\u7EE7\u7EED\u3002",studioNarrativeDone:"\u5DF2\u6784\u5EFA\u5E76\u7B7E\u540D\u5B8C\u6210\uFF0C\u968F\u65F6\u53EF\u4EE5\u6253\u5F00\u4F53\u9A8C\u6216\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u8C03\u6574\u3002",studioNarrativeIdle:"\u5F53\u524D\u6784\u5EFA\u5DF2\u6682\u505C\uFF0C\u4F60\u53EF\u4EE5\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\u6216\u5FAE\u8C03\u8981\u6C42\u3002",studioWorkingInline:"\u6B63\u5728\u8BBE\u8BA1\u4E0E\u6784\u5EFA\u2026",sessionApprovalBadge:"\u9700\u8981\u4F60\u7684\u5BA1\u6279",sessionApprovalFallbackReason:"\u6784\u5EFA\u52A9\u624B\u8BF7\u6C42\u6267\u884C\u8BE5\u64CD\u4F5C\uFF0C\u786E\u8BA4\u540E\u5C06\u7EE7\u7EED\u63A8\u8FDB\u3002",sessionApprovalAllowOnce:"\u5141\u8BB8\u672C\u6B21",sessionApprovalReject:"\u62D2\u7EDD",sessionApprovalResolving:"\u63D0\u4EA4\u4E2D\u2026",sessionApprovalError:"\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",sessionApprovalRemoteNotice:"\u5F53\u524D\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85\u5BA1\u6279\uFF0C\u8BF7\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u786E\u8BA4",sessionApprovalGoApprove:"\u524D\u5F80\u5BA1\u6279 \u2192",activityThinking:"\u6B63\u5728\u601D\u8003\u5E76\u89C4\u5212\u4E0B\u4E00\u6B65\u2026",activityWriteFile:"\u6B63\u5728\u7F16\u5199 {detail}",activityWriteFallback:"\u6B63\u5728\u7F16\u5199\u5E94\u7528\u4EE3\u7801\u2026",activityReadFile:"\u6B63\u5728\u67E5\u9605 {detail}",activityReadFallback:"\u6B63\u5728\u67E5\u9605\u9879\u76EE\u6587\u4EF6\u2026",activityRunBash:"\u6B63\u5728\u6267\u884C\u547D\u4EE4 {detail}",activityRunBashFallback:"\u6B63\u5728\u6267\u884C\u7EC8\u7AEF\u547D\u4EE4\u2026",activityWebSearch:"\u6B63\u5728\u68C0\u7D22\u8D44\u6599\u2026",activityWebSearchDetail:"\u6B63\u5728\u68C0\u7D22 {detail}",activityRunCode:"\u6B63\u5728\u6267\u884C\u6784\u5EFA\u811A\u672C\u2026",activityRunCodeDetail:"\u6B63\u5728\u6267\u884C {detail}",activitySubagent:"\u6B63\u5728\u534F\u8C03\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsRunning:"\u6B63\u5728\u5E76\u884C\u8FD0\u884C {count} \u4E2A\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",activitySubagentsPill:"{count} \u4E2A\u5B50\u4EFB\u52A1\u5E76\u884C",activityToolGeneric:"\u6B63\u5728\u4F7F\u7528 {tool}\u2026",activityToolGenericDetail:"\u6B63\u5728\u4F7F\u7528 {tool} \xB7 {detail}",activityRecentLabel:"\u6700\u8FD1\uFF1A{action}",studioSteerPlaceholder:"\u7EE7\u7EED\u8865\u5145\u8981\u6C42\u6216\u5FAE\u8C03\u754C\u9762\u2026",studioSteerSend:"\u53D1\u9001",studioSteerSending:"\u53D1\u9001\u4E2D\u2026",studioSteerSent:"\u5DF2\u53D1\u9001\u7ED9\u6784\u5EFA\u52A9\u624B\u3002",studioSteerError:"\u53D1\u9001\u5931\u8D25\uFF1A{error}",studioStopRun:"\u505C\u6B62",studioStopping:"\u505C\u6B62\u4E2D\u2026",studioCompletionTitle:"\u5E94\u7528\u5DF2\u5C31\u7EEA",studioCompletionDesc:"\u5DF2\u5B89\u88C5\u5230\u300C\u5E94\u7528\u7A0B\u5E8F\u300D \xB7 \u5DF2\u7B7E\u540D",studioLaunchNow:"\u7ACB\u5373\u6253\u5F00",studioViewDetail:"\u5E94\u7528\u8BE6\u60C5",studioOpenFullChat:"\u5B8C\u6574\u4F1A\u8BDD",studioLatestReplyLabel:"\u6700\u65B0\u8FDB\u5C55",skipSelfVerifyLabel:"\u8BA9 Agent \u81EA\u52A8\u6821\u9A8C APP \u529F\u80FD",skipSelfVerifyHint:"\u9ED8\u8BA4\u5173\u95ED\u4EE5\u52A0\u5FEB\u4EA4\u4ED8\u901F\u5EA6\uFF1B\u5F00\u542F\u540E\u6784\u5EFA\u5B8C\u6210\u5C06\u7531 Agent \u81EA\u52A8\u622A\u56FE\u5E76\u6821\u9A8C\u6838\u5FC3\u529F\u80FD",modelDefault:"\u9ED8\u8BA4\u6A21\u578B",modelLoading:"\u52A0\u8F7D\u6A21\u578B\u2026",modelLabel:"\u6A21\u578B",modelEffortLabel:"\u63A8\u7406\u5F3A\u5EA6",modelEffortDefault:"\u9ED8\u8BA4",modelMenuAria:"\u9009\u62E9\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6",modelSearchPlaceholder:"\u641C\u7D22\u6A21\u578B\u6216\u63D0\u4F9B\u5546\u2026",modelEmpty:"\u6682\u65E0\u53EF\u7528\u6A21\u578B",retryAction:"\u91CD\u8BD5",voiceHoldLabel:"\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",voiceHoldOnlyLabel:"\u6309\u4F4F\u8BF4\u8BDD",voiceToggleOnlyLabel:"\u70B9\u51FB\u8BF4\u8BDD",voiceHybridHint:"\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3",voiceStartingLabel:"\u51C6\u5907\u4E2D\u2026",voiceReleaseLabel:"\u677E\u5F00\u5B8C\u6210",voiceTapStopLabel:"\u70B9\u51FB\u5B8C\u6210",voiceCancelLabel:"\u53D6\u6D88\u5F55\u97F3",voiceTranscribing:"\u8BC6\u522B\u4E2D\u2026",voiceUnavailable:"\u8BED\u97F3\u4E0D\u53EF\u7528",voicePermissionDenied:"\u9EA6\u514B\u98CE\u65E0\u6743\u9650",voiceTooShort:"\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED",voiceEmptyResult:"\u672A\u8BC6\u522B\u5230\u8BED\u97F3",voiceError:"\u8BC6\u522B\u5931\u8D25\uFF1A{error}",voiceErrorShort:"\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",timelineTitle:"\u6784\u5EFA\u8FDB\u5EA6",timelinePreparingTitle:"\u6B63\u5728\u6784\u601D\u65B9\u6848\u5E76\u7ED8\u5236\u754C\u9762\u8349\u56FE\u2026",timelinePreparingDesc:"\u7A0D\u540E\u5C06\u5C55\u793A\u53EF\u4EA4\u4E92\u8349\u56FE\u4F9B\u4F60\u786E\u8BA4\u3002\u968F\u65F6\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u67E5\u770B\u5B8C\u6574\u4F1A\u8BDD\u300D\u67E5\u770B\u8BE6\u7EC6\u8FC7\u7A0B\u3002",timelineIdleEmptyTitle:"\u7B49\u5F85\u4E0B\u4E00\u6B65\u6307\u793A",timelineIdleEmptyDesc:"\u53EF\u5728\u4E0B\u65B9\u8F93\u5165\u6216\u6309\u4F4F\u8BF4\u8BDD\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\uFF0C\u6216\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u3002",timelineProgressSteps:"\u5DF2\u5B8C\u6210 {done} / {total} \u9879",timelineParallelTag:"\u5E76\u884C",timelineParallelBranch:"\u5206\u652F {index}",timelineStatusPending:"\u5F85\u5F00\u59CB",timelineStatusActive:"\u8FDB\u884C\u4E2D",timelineStatusPaused:"\u5DF2\u6682\u505C",timelineStatusBlocked:"\u53D7\u963B",timelineStatusDone:"\u5DF2\u5B8C\u6210",timelineStatusRetired:"\u5DF2\u8DF3\u8FC7",timelineExpand:"\u5C55\u5F00",timelineCollapse:"\u6536\u8D77",timelineRemainingMin:"\u9884\u8BA1\u5269\u4F59 {min} \u5206\u949F",askBadge:"\u754C\u9762\u8349\u56FE\u786E\u8BA4",askVisualBadge:"\u53EF\u4EA4\u4E92\u9884\u89C8",askMultiSelectHint:"\u53EF\u591A\u9009",askSingleSelectHint:"\u5355\u9009\u4E00\u9879",askZoomIn:"\u5168\u5C4F\u9884\u89C8",askOpenFullscreen:"\u5168\u5C4F\u9884\u89C8\u4E0E\u9009\u62E9",askOptionsHeading:"\u9009\u62E9\u65B9\u6848",askSingleView:"\u5355\u56FE\u5168\u5C4F",askZoomTitle:"\u539F\u578B\u5168\u5C4F\u9884\u89C8",askCompareAll:"\u5E76\u6392\u5BF9\u6BD4",askCompareTitle:"\u65B9\u6848\u5E76\u6392\u5BF9\u6BD4",askCompareFit:"\u9002\u914D\u89C6\u56FE",askCompareActual:"\u539F\u59CB\u6BD4\u4F8B 1:1",askSelectThisOption:"\u9009\u62E9\u6B64\u65B9\u6848",askSelectedOption:"\u5DF2\u9009\u62E9",askLoadingVisual:"\u6B63\u5728\u52A0\u8F7D\u8349\u56FE\u9884\u89C8\u2026",askVisualLoadError:"\u8349\u56FE\u52A0\u8F7D\u5931\u8D25\uFF1A{error}",askCustomPlaceholder:"\u8865\u5145\u4FEE\u6539\u610F\u89C1\u6216\u504F\u597D\uFF08\u53EF\u9009\uFF09\u2026",askSubmit:"\u786E\u8BA4\u5E76\u7EE7\u7EED",askSubmitting:"\u63D0\u4EA4\u4E2D\u2026",askSubmitError:"\u63D0\u4EA4\u786E\u8BA4\u5931\u8D25\uFF1A{error}",askStepProgress:"\u7B2C {current} / {total} \u9898",askPrev:"\u4E0A\u4E00\u9879",askNext:"\u4E0B\u4E00\u9879",askSelectRequired:"\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u65B9\u6848\u6216\u586B\u5199\u8865\u5145\u610F\u89C1\u3002",askNeedConfirm:"\u9700\u8981\u4F60\u786E\u8BA4",askLetAiDecide:"\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\uFF0C\u4E0D\u518D\u8BE2\u95EE",askLetAiDecidePayload:"\u8BF7\u7531\u4F60\u81EA\u4E3B\u51B3\u5B9A\u5269\u4F59\u7EC6\u8282\uFF0C\u4E0D\u8981\u518D\u7EE7\u7EED\u8BE2\u95EE\uFF0C\u76F4\u63A5\u6309\u6700\u4F73\u65B9\u6848\u5B9E\u73B0\u5E76\u6253\u5305\u4EA4\u4ED8\u3002"};function bn(e,t,n){let a=e(t,n);return n?a.replace(/\{(\w+)\}/g,(i,r)=>n[r]!==void 0?String(n[r]):`{${r}}`):a}var pe=fe(Nt(),1);var ut=fe(Ve(),1);function Us({size:e=16,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round"})})}function Qb({size:e=14,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("rect",{x:4,y:4,width:8,height:8,rx:1.5,fill:"currentColor"})})}function Fb({size:e=15,className:t}){return(0,ut.jsxs)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:[(0,ut.jsx)("rect",{x:5.75,y:2.25,width:4.5,height:7.5,rx:2.25,stroke:"currentColor",strokeWidth:1.4}),(0,ut.jsx)("path",{d:"M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2M5.75 14h4.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round"})]})}function Xb({size:e=13,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M6.5 3.5H4a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 4 13.5h7a1.5 1.5 0 0 0 1.5-1.5V9.5M9.5 2.5h4v4M13.25 2.75L7.5 8.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function Vn({size:e=12,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M3.5 8.5l3 3 6-6.5",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})})}function Cp({size:e=12,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M6 3.75L10.25 8 6 12.25",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round"})})}function Uo({size:e=13,className:t}){return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t,"aria-hidden":"true",focusable:"false",children:(0,ut.jsx)("path",{d:"M9.5 2.75h3.75V6.5M13 3L9 7M6.5 13.25H2.75V9.5M3 13l4-4",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})})}function kr({size:e=14,className:t}){let n=[0,30,60,90,120,150,180,210,240,270,300,330];return(0,ut.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",className:t?`dsh-app-center-spinner ${t}`:"dsh-app-center-spinner","aria-hidden":"true",focusable:"false",children:n.map((a,i)=>(0,ut.jsx)("line",{x1:8,y1:2.2,x2:8,y2:4.4,stroke:"currentColor",strokeWidth:1.35,strokeLinecap:"round",opacity:Number((.18+i/11*.82).toFixed(2)),transform:`rotate(${a} 8 8)`},a))})}var Zb="/app-center";function jn(e,t){if(typeof e.get=="function")try{return e.get(t)}catch{return}return e[t]}var Ww=new WeakMap,Kb=new WeakMap;function Ps(e,t){if(!e)return()=>{};let n=Kb.get(e);return n||(n=new Set,Kb.set(e,n)),n.add(t),()=>{n?.delete(t)}}function Po(e,t){let n=String(t),a=Ww.get(e)?.get(n);if(a!==void 0)return a;let i=jn(e,`remote.${n}`);if(i!==void 0)return i;let r=jn(e,"remote");if(r)try{return r[t]}catch{return}}function Jw(e){return jn(e,"connection")}function Ap(e){if(typeof e=="string"&&e.trim().length>0)return e;if(e&&typeof e=="object"){let t=e;if(typeof t.message=="string"&&t.message.trim().length>0)return t.message;if(typeof t.error=="string"&&t.error.trim().length>0)return t.error}return"RPC request failed"}async function Io(e,t,n,a){let i=Jw(e);if(!i?.rpc?.call)throw new Error("DSH connection RPC is unavailable");let r=await i.rpc.call(Zb,t,n??{},a);if(!r||typeof r!="object")throw new Error(`Invalid RPC response for ${t}`);let o=r;if(o.ok===!1)throw new Error(Ap(o.error));let l="value"in o?o.value:"data"in o?o.data:o;if(l&&typeof l=="object"){let s=l;if(s.ok===!1)throw new Error(Ap(s.error));if(s.ok===!0&&"data"in s)return s.data;if(s.ok===!0&&"value"in s)return s.value}return l}function Wb(e){return typeof Po(e,"speech")?.transcribe=="function"}async function Tp(e,t,n){let a=Po(e,"speech");if(typeof a?.transcribe!="function")throw new Error("SPEECH_UNAVAILABLE");let i=await a.transcribe({audioBase64:t},n??new AbortController().signal);if(!i||typeof i!="object")return"";let r=i;if(r.ok===!1)throw new Error(Ap(r.error));if(r.ok===!0&&r.value&&typeof r.value=="object"){let o=r.value;return typeof o.text=="string"?o.text.trim():""}return typeof r.text=="string"?r.text.trim():""}var ae=fe(Ve(),1),Is={default:null,routableProviders:[],groups:[],failures:[]},$w=()=>()=>{};function e2(e){if(e&&typeof e=="object"&&"ok"in e){let t=e;if(t.ok===!0&&"value"in t)return t.value}return e}function t2(e){let t=e2(e);if(!t||typeof t!="object")return Is;let n=t,a=n.default&&typeof n.default=="object"?n.default:null,i=a&&typeof a.provider=="string"&&typeof a.model=="string"?{provider:a.provider,model:a.model,...typeof a.reasoningEffort=="string"?{reasoningEffort:a.reasoningEffort}:{}}:null,r=Array.isArray(n.groups)?n.groups.filter(l=>!!(l&&typeof l=="object")).map(l=>({id:String(l.id??""),name:String(l.name??l.id??""),models:Array.isArray(l.models)?l.models.filter(s=>!!(s&&typeof s=="object")).map(s=>{let c=s.reasoning&&typeof s.reasoning=="object"?s.reasoning:null,p=c&&Array.isArray(c.efforts)?c.efforts.filter(u=>!!(u&&typeof u=="object")).map(u=>({id:String(u.id??""),name:String(u.name??u.id??""),...typeof u.description=="string"?{description:u.description}:{}})).filter(u=>u.id.length>0):[];return{id:String(s.id??""),name:String(s.name??s.id??""),...typeof s.description=="string"?{description:s.description}:{},...p.length>0?{reasoning:{efforts:p,...typeof c?.defaultEffort=="string"?{defaultEffort:c.defaultEffort}:{}}}:{}}}).filter(s=>s.id.length>0):[]})).filter(l=>l.id.length>0&&l.models.length>0):[],o=Array.isArray(n.failures)?n.failures.filter(l=>!!(l&&typeof l=="object")).map(l=>({id:String(l.id??""),name:String(l.name??l.id??""),message:String(l.message??"")})).filter(l=>l.id.length>0):[];return{default:i,routableProviders:Array.isArray(n.routableProviders)?n.routableProviders.filter(l=>typeof l=="string"):r.map(l=>l.id),groups:r,failures:o}}async function $b(e,t){if(t)return t();if(!e)return Is;let n=Is,a=null,i=Po(e,"session");if(typeof i?.modelCatalog=="function")try{let r=await i.modelCatalog();if(r&&typeof r=="object"&&r.ok===!1){let o=r.error;a=new Error(o?.message||o?.code||"modelCatalog failed")}else n=t2(r)}catch(r){a=r}if(n.groups.length===0)try{let r=await Io(e,"getModelCatalog",void 0);(r.groups.length>0||r.failures.length>0||!a)&&(n=r)}catch(r){a||(a=r)}if(n.groups.length===0&&n.failures.length===0&&a)throw a;return n}async function e1(e,t){if(t.selectModelOverride){await t.selectModelOverride(e);return}if(!t.sessionId||!t.ctx)return;let n=Po(t.ctx,"session"),a=!1;if(typeof n?.selectModel=="function")try{let i=await n.selectModel({sessionId:t.sessionId,provider:e.provider,model:e.model,...e.reasoningEffort?{reasoningEffort:e.reasoningEffort}:{}});(!i||i.ok!==!1)&&(a=!0)}catch{}a||await Io(t.ctx,"selectSessionModel",{sessionId:t.sessionId,provider:e.provider,model:e.model,...e.reasoningEffort?{reasoningEffort:e.reasoningEffort}:{}})}function t1(e,t){if(!e)return[];let n=jn(e,"slots");if(!n)return[];try{if(typeof n.entriesOfSlot=="function"){let a=n.entriesOfSlot(t);if(Array.isArray(a)&&a.length>0)return a}if(typeof n.entries=="function"){let a=n.entries(t);if(Array.isArray(a)&&a.length>0)return a}}catch{}return[]}function n2(e){let t=e,n=new Set,a=()=>{for(let i of n)i()};return{getSnapshot:()=>t,subscribe:i=>(n.add(i),()=>{n.delete(i)}),set:i=>{t=i,a()},patch:i=>{t={...t,...i},a()}}}function Jb(e,t){return e===t?!0:!e||!t?!1:e.provider===t.provider&&e.model===t.model&&(e.reasoningEffort??void 0)===(t.reasoningEffort??void 0)}function a2({ctx:e,entry:t,sessionId:n,value:a,disabled:i,autoSelectDefault:r=!0,onChange:o}){let l=(0,pe.useRef)(o);l.current=o;let s=(0,pe.useRef)(a);s.current=a;let p=jn(e,"sessions")?.list,u=(0,pe.useSyncExternalStore)((0,pe.useCallback)(b=>p?p.subscribe(b):$w(),[p]),(0,pe.useCallback)(()=>p?p.getSnapshot():void 0,[p])),d=(0,pe.useMemo)(()=>{if(!n||typeof t.inject!="function")return null;u?.byId?.[n];try{let b=t.inject(n);if(b&&typeof b.available=="boolean"&&b.directory&&typeof b.directory.getSnapshot=="function"&&typeof b.directory.subscribe=="function"&&typeof b.load=="function"&&typeof b.select=="function")return b}catch{}return null},[t,n,u]),f=(0,pe.useMemo)(()=>n2({current:a,routable:null,groups:[],failures:[],status:"idle",pending:null,error:null}),[e]);(0,pe.useEffect)(()=>{if(d)return;let b=f.getSnapshot();if(a&&!Jb(b.current,a)){let w=b.groups.length>0?b.groups.some(T=>T.id===a.provider&&T.models.some(M=>M.id===a.model)):b.routable;f.patch({current:a,routable:w})}},[d,a,f]);let x=(0,pe.useCallback)(()=>{f.getSnapshot().status!=="loading"&&(f.patch({status:"loading",error:null}),$b(e).then(w=>{let T=s.current??f.getSnapshot().current??w.default,M=T?w.groups.some(R=>R.id===T.provider&&R.models.some(I=>I.id===T.model)):null;f.set({current:T,routable:M,groups:w.groups,failures:w.failures,status:"ready",pending:null,error:null}),r&&!s.current&&w.default&&l.current(w.default)}).catch(w=>{f.patch({status:"error",error:w instanceof Error?w.message:String(w)})}))},[e,f]);(0,pe.useEffect)(()=>{if(d){d.load();return}return x(),Ps(e,()=>{f.getSnapshot().groups.length===0&&x()})},[e,d,x,f]),(0,pe.useEffect)(()=>{if(!d)return;let b=()=>{let w=d.directory.getSnapshot()?.current;w&&!Jb(w,s.current)&&l.current(w)};return b(),d.directory.subscribe(b)},[d]);let y=(0,pe.useCallback)(async b=>{let T=f.getSnapshot().groups.find(R=>R.id===b.provider)?.models.find(R=>R.id===b.model),M={provider:b.provider,model:b.model,...b.reasoningEffort!==void 0?{reasoningEffort:b.reasoningEffort}:T?.reasoning?.defaultEffort!==void 0?{reasoningEffort:T.reasoning.defaultEffort}:{}};f.patch({status:"selecting",pending:M,error:null});try{return n&&await e1(M,{ctx:e,sessionId:n}),await l.current(M),f.patch({current:M,routable:!0,status:"ready",pending:null,error:null}),{ok:!0,value:void 0}}catch(R){let I=R instanceof Error?R.message:String(R);return f.patch({status:"error",pending:null,error:I}),{ok:!1,error:{code:"app-center/select-failed",message:I}}}},[e,n,f]),C=(0,pe.useMemo)(()=>{let b=jn(e,"locale");if(typeof b?.bind=="function")try{return b.bind(t.locale||"model")}catch{}return w=>w},[e,t.locale]),h=(0,pe.useCallback)((b,w,T)=>{let R=t1(e,b)[0];if(R&&typeof R.component=="function"){let U=R.component,ie=jn(e,"locale"),Y=R.locale&&typeof ie?.bind=="function"?ie.bind(R.locale):C;return pe.default.createElement(U,{...w,t:Y})}return T&&"fallback"in T?T.fallback:w.model?.name??null},[e,C]),g=t.component,m=d??{available:!0,directory:f,load:x,select:y};return pe.default.createElement(g,{locked:i,available:m.available,directory:m.directory,load:m.load,select:m.select,t:C,renderSlot:h})}var Np=class extends pe.default.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?this.props.fallback:this.props.children}};function i2({ctx:e,t,sessionId:n,value:a,disabled:i=!1,compact:r=!1,autoSelectDefault:o=!0,menuPlacement:l="up",onChange:s,loadCatalogOverride:c,selectModelOverride:p}){let[u,d]=(0,pe.useState)(Is),[f,x]=(0,pe.useState)(!1),[y,C]=(0,pe.useState)(!1),[h,g]=(0,pe.useState)(!1),[m,b]=(0,pe.useState)("root"),[w,T]=(0,pe.useState)(""),[M,R]=(0,pe.useState)(null),I=(0,pe.useRef)(null),U=(0,pe.useRef)(null),ie=(0,pe.useCallback)(async()=>{x(!0),R(null);try{let k=await $b(e,c);d(k),o&&!a&&k.default&&s(k.default)}catch(k){R(k instanceof Error?k.message:String(k))}finally{x(!1)}},[e,c,a,s]);(0,pe.useEffect)(()=>{ie()},[e,c]),(0,pe.useEffect)(()=>{if(!h)return;let k=_=>{I.current&&!I.current.contains(_.target)&&(g(!1),b("root"))},D=_=>{_.key==="Escape"&&(_.preventDefault(),m!=="root"?b("root"):g(!1))};return document.addEventListener("mousedown",k),document.addEventListener("keydown",D),()=>{document.removeEventListener("mousedown",k),document.removeEventListener("keydown",D)}},[h,m]),(0,pe.useEffect)(()=>{h&&m==="model"&&U.current?.focus()},[h,m]);let Y=a??u.default,V=(0,pe.useMemo)(()=>u.groups.flatMap(k=>k.models.map(D=>({group:k,model:D}))),[u.groups]),z=(0,pe.useMemo)(()=>{if(Y)return V.find(k=>k.group.id===Y.provider&&k.model.id===Y.model)},[V,Y]),W=z?.model.reasoning,X=Y?.reasoningEffort??W?.defaultEffort,te=(0,pe.useMemo)(()=>{if(!(!W||!X))return W.efforts.find(k=>k.id===X)?.name??X},[W,X]),oe=(0,pe.useMemo)(()=>{let k=w.trim().toLowerCase();return k?u.groups.map(D=>({...D,models:D.models.filter(_=>_.name.toLowerCase().includes(k)||_.id.toLowerCase().includes(k)||D.name.toLowerCase().includes(k))})).filter(D=>D.models.length>0):u.groups},[u.groups,w]),F=async k=>{R(null),C(!0);try{await e1(k,{ctx:e,sessionId:n,selectModelOverride:p}),await s(k),g(!1),b("root")}catch(D){R(D instanceof Error?D.message:String(D))}finally{C(!1)}},ue=z?.model.name??Y?.model??t(f?"modelLoading":"modelDefault"),he=V.length>4;return(0,ae.jsxs)("div",{ref:I,className:r?"dsh-app-center-model-wrap dsh-app-center-model-wrap-compact":"dsh-app-center-model-wrap",children:[(0,ae.jsxs)("button",{type:"button",className:"dsh-app-center-model-trigger",disabled:i||y,"aria-haspopup":"menu","aria-expanded":h,title:te?`${ue} \xB7 ${te}`:ue,onClick:()=>{h?(g(!1),b("root")):(T(""),b(W?"root":"model"),g(!0),ie())},children:[(0,ae.jsx)("span",{className:"dsh-app-center-model-name",children:ue}),te&&(0,ae.jsx)("span",{className:"dsh-app-center-model-effort",children:te}),y?(0,ae.jsx)(kr,{size:11}):(0,ae.jsx)("svg",{className:"dsh-app-center-model-chevron","data-open":h?"true":void 0,width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ae.jsx)("path",{d:"M4.5 6.25L8 9.75l3.5-3.5"})})]}),h&&(0,ae.jsxs)("div",{className:"dsh-app-center-model-menu","data-placement":l,role:"menu","aria-label":t("modelMenuAria"),children:[m==="root"&&(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>b("model"),children:[(0,ae.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelLabel")}),(0,ae.jsx)("span",{className:"dsh-app-center-model-row-val",children:ue}),(0,ae.jsx)(Cp,{size:12})]}),W&&(0,ae.jsxs)("button",{type:"button",role:"menuitem",className:"dsh-app-center-model-row",onClick:()=>b("effort"),children:[(0,ae.jsx)("span",{className:"dsh-app-center-model-row-label",children:t("modelEffortLabel")}),(0,ae.jsx)("span",{className:"dsh-app-center-model-row-val",children:te??t("modelEffortDefault")}),(0,ae.jsx)(Cp,{size:12})]})]}),m==="model"&&(0,ae.jsxs)(ae.Fragment,{children:[W&&(0,ae.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,ae.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>b("root"),children:["\u2039 ",t("modelLabel")]})}),he&&(0,ae.jsx)("div",{className:"dsh-app-center-model-search-row",children:(0,ae.jsx)("input",{ref:U,type:"text",className:"dsh-app-center-model-search",value:w,placeholder:t("modelSearchPlaceholder"),onChange:k=>T(k.target.value)})}),f&&u.groups.length===0&&(0,ae.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelLoading")}),M&&(0,ae.jsxs)("div",{className:"dsh-app-center-model-err",children:[(0,ae.jsx)("span",{children:M}),(0,ae.jsx)("button",{type:"button",className:"dsh-app-center-model-retry",onClick:()=>void ie(),children:t("retryAction")})]}),(0,ae.jsxs)("div",{className:"dsh-app-center-model-groups",children:[oe.map(k=>(0,ae.jsxs)("div",{className:"dsh-app-center-model-group",children:[(0,ae.jsx)("div",{className:"dsh-app-center-model-group-title",children:k.name}),k.models.map(D=>{let _=Y?.provider===k.id&&Y?.model===D.id;return(0,ae.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":_,className:"dsh-app-center-model-opt","data-selected":_?"true":void 0,disabled:y,onClick:()=>{let re=_?Y?.reasoningEffort??D.reasoning?.defaultEffort:D.reasoning?.defaultEffort;F({provider:k.id,model:D.id,...re?{reasoningEffort:re}:{}})},children:[(0,ae.jsx)("span",{className:"dsh-app-center-model-opt-name",title:D.name,children:D.name}),_&&(0,ae.jsx)("span",{className:"dsh-app-center-model-check",children:(0,ae.jsx)(Vn,{size:13})})]},`${k.id}/${D.id}`)})]},k.id)),!f&&oe.length===0&&(0,ae.jsx)("div",{className:"dsh-app-center-model-status",children:t("modelEmpty")})]})]}),m==="effort"&&W&&Y&&(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsx)("div",{className:"dsh-app-center-model-pane-head",children:(0,ae.jsxs)("button",{type:"button",className:"dsh-app-center-model-back",onClick:()=>b("root"),children:["\u2039 ",t("modelEffortLabel")]})}),(0,ae.jsx)("div",{className:"dsh-app-center-model-groups",children:W.efforts.map(k=>{let D=X===k.id;return(0,ae.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":D,className:"dsh-app-center-model-opt","data-selected":D?"true":void 0,disabled:y,onClick:()=>{F({provider:Y.provider,model:Y.model,reasoningEffort:k.id})},children:[(0,ae.jsx)("span",{className:"dsh-app-center-model-opt-name",children:k.name}),D&&(0,ae.jsx)("span",{className:"dsh-app-center-model-check",children:(0,ae.jsx)(Vn,{size:13})})]},k.id)})})]})]})]})}function n1(e){let{ctx:t,sessionId:n,value:a,disabled:i=!1,autoSelectDefault:r=!0,onChange:o,loadCatalogOverride:l,selectModelOverride:s}=e,c=(0,pe.useMemo)(()=>{if(!t||l||s)return null;let d=t1(t,"conversation.input.model")[0];return d&&typeof d.component=="function"?d:null},[t,l,s]),p=(0,ae.jsx)(i2,{...e});return t&&c?(0,ae.jsx)(Np,{fallback:p,children:(0,ae.jsx)(a2,{ctx:t,entry:c,sessionId:n,value:a,disabled:i,autoSelectDefault:r,onChange:o})}):p}var It=fe(Nt(),1);var Ep=fe(Ve(),1),r2=()=>()=>{},o2=()=>{};function l2(e,t,n){let a=jn(e,"sessions"),i=a?.list,r=(0,It.useSyncExternalStore)((0,It.useCallback)(u=>i?i.subscribe(u):()=>{},[i]),(0,It.useCallback)(()=>i?i.getSnapshot():void 0,[i])),o=(0,It.useMemo)(()=>{try{return a?.binding?.(t)?.session.projections.faceOf("timeline")}catch{return}},[a,t,r]),l=(0,It.useSyncExternalStore)((0,It.useCallback)(u=>o?o.subscribe(u):r2(),[o]),(0,It.useCallback)(()=>o?o.getSnapshot():o2(),[o])),s=r?.projectionsBySession?.[t]?.values?.timeline,c=r?.byId?.[t]?.running;return{raw:l??s??n,liveRunning:c}}function Mp({ctx:e,t,sessionId:n,running:a,fallbackTimeline:i,suppressEmptyWorkingPill:r=!1,collapsible:o=!1,defaultCollapsed:l=!1,autoCollapseOnComplete:s=!1,className:c}){let{raw:p,liveRunning:u}=l2(e,n,i),d=u??a,f=(0,It.useMemo)(()=>t("cancel")==="Cancel"?"en":"zh",[t]),x=(0,It.useMemo)(()=>mp(p),[p]),y=(0,It.useMemo)(()=>{if(!x||x.trees.length===0)return null;if(x.activeTreeId){let h=x.trees.find(g=>g.id===x.activeTreeId);if(h)return h}return x.trees[x.trees.length-1]??null},[x]);return!(0,It.useMemo)(()=>!!(y&&y.tasks.some(h=>h.status!=="retired")),[y])&&!d?r?null:(0,Ep.jsx)("p",{className:"dsh-app-center-idle-note",children:t("timelineIdleEmptyDesc")}):(0,Ep.jsx)(Ho,{timeline:x??p,running:d,title:y?.title?void 0:t("timelineTitle"),locale:f,collapsible:o,defaultCollapsed:l,autoCollapseOnComplete:s,suppressEmptyWorkingPill:r,className:c})}var Ce=fe(Nt(),1);function s2(e,t,n=16e3){if(e.length===0||t<=0)return new Float32Array(0);if(t===n)return e;let a=t/n,i=Math.max(1,Math.round(e.length/a)),r=new Float32Array(i);for(let o=0;o<i;o+=1){let l=o*a,s=Math.floor(l),c=Math.min(s+1,e.length-1),p=l-s;r[o]=e[s]*(1-p)+e[c]*p}return r}function c2(e,t=16e3){let r=e.length*2,o=new ArrayBuffer(44+r),l=new DataView(o),s=(p,u)=>{for(let d=0;d<u.length;d+=1)l.setUint8(p+d,u.charCodeAt(d))};s(0,"RIFF"),l.setUint32(4,36+r,!0),s(8,"WAVE"),s(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,t,!0),l.setUint32(28,t*1*2,!0),l.setUint16(32,1*2,!0),l.setUint16(34,16,!0),s(36,"data"),l.setUint32(40,r,!0);let c=44;for(let p=0;p<e.length;p+=1){let u=Math.max(-1,Math.min(1,e[p])),d=u<0?Math.round(u*32768):Math.round(u*32767);l.setInt16(c,d,!0),c+=2}return new Uint8Array(o)}function u2(e){let n=[];for(let a=0;a<e.length;a+=32768){let i=e.subarray(a,Math.min(a+32768,e.length)),r="";for(let o=0;o<i.length;o+=1)r+=String.fromCharCode(i[o]);n.push(r)}return btoa(n.join(""))}function d2(e){let t=0;for(let i of e)t+=i.length;let n=new Float32Array(t),a=0;for(let i of e)n.set(i,a),a+=i.length;return n}async function Rp(e){if(typeof navigator>"u"||!navigator.mediaDevices?.getUserMedia)throw new Error("MIC_UNSUPPORTED");let t=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),n=window.AudioContext||window.webkitAudioContext;if(!n){for(let p of t.getTracks())p.stop();throw new Error("AUDIO_CONTEXT_UNSUPPORTED")}let a=new n;if(a.state==="suspended")try{await a.resume()}catch{}let i=a.createMediaStreamSource(t),r=a.createScriptProcessor(4096,1,1),o=a.createGain();o.gain.value=0;let l=[],s=!0;r.onaudioprocess=p=>{if(!s)return;let u=p.inputBuffer.getChannelData(0),d=new Float32Array(u.length);if(d.set(u),l.push(d),e){let f=0;for(let y=0;y<u.length;y+=1)f+=u[y]*u[y];let x=Math.sqrt(f/Math.max(1,u.length));e(Math.min(1,x*5))}},i.connect(r),r.connect(o),o.connect(a.destination);let c=()=>{s=!1;try{r.disconnect()}catch{}try{i.disconnect()}catch{}try{o.disconnect()}catch{}for(let p of t.getTracks())try{p.stop()}catch{}try{a.close()}catch{}};return{cancel:()=>{c()},stop:async()=>{let p=a.sampleRate||48e3;c();let u=d2(l),d=s2(u,p,16e3),f=d.length/16e3;if(f<.25)throw new Error("RECORDING_TOO_SHORT");let x=c2(d,16e3);return{audioBase64:u2(x),durationSeconds:f,byteLength:x.byteLength}}}}var De=fe(Ve(),1);function a1(){if(typeof globalThis>"u")return null;let e=globalThis.DSHApp;return e?.stt&&typeof e.stt.recordStart=="function"&&typeof e.stt.recordStop=="function"?e.stt:null}var i1=320,p2=2800;function Vo({ctx:e,t,speechAvailable:n,disabled:a=!1,compact:i=!1,mode:r="hybrid",transcribeAudioOverride:o,onTranscript:l}){let[s,c]=(0,Ce.useState)("idle"),[p,u]=(0,Ce.useState)("hold"),[d,f]=(0,Ce.useState)(0),[x,y]=(0,Ce.useState)(0),[C,h]=(0,Ce.useState)(null),[g,m]=(0,Ce.useState)(0),b=(0,Ce.useRef)(null),w=(0,Ce.useRef)("idle"),T=(0,Ce.useRef)("hold"),M=(0,Ce.useRef)(0),R=(0,Ce.useRef)("none"),I=(0,Ce.useRef)(null),U=(0,Ce.useRef)(null),ie=(0,Ce.useRef)(0);w.current=s,T.current=p,(0,Ce.useEffect)(()=>{if(e)return Ps(e,()=>m(H=>H+1))},[e]);let Y=!!a1(),V=n&&(!!o||(e?Wb(e):!1))||Y,z=(0,Ce.useCallback)(()=>{I.current!==null&&(window.clearInterval(I.current),I.current=null)},[]),W=(0,Ce.useCallback)(()=>{U.current!==null&&(window.clearTimeout(U.current),U.current=null)},[]),X=(0,Ce.useCallback)((H,ne)=>{W(),h({short:H,detail:ne||H}),c("error"),U.current=window.setTimeout(()=>{h(null),c(J=>J==="error"?"idle":J)},p2)},[W]),te=(0,Ce.useCallback)(H=>{H&&(H.kind==="browser"?H.session.cancel():(H.pollTimer!==null&&window.clearInterval(H.pollTimer),H.api.recordCancel?.().catch(()=>{})))},[]);(0,Ce.useEffect)(()=>()=>{z(),W(),te(b.current),b.current=null},[te,z,W]);let oe=(0,Ce.useCallback)(async()=>{z();let H=b.current;if(b.current=null,!H){c("idle"),y(0),f(0);return}c("transcribing"),f(0);try{let ne="";if(H.kind==="helper"){H.pollTimer!==null&&window.clearInterval(H.pollTimer);let J=await H.api.recordStop({transcribe:!0});typeof J?.text=="string"&&J.text.trim()?ne=J.text.trim():typeof J?.wavBase64=="string"&&J.wavBase64&&(ne=o?await o(J.wavBase64):e?await Tp(e,J.wavBase64):"")}else{let J=await H.session.stop();ne=o?await o(J.audioBase64):e?await Tp(e,J.audioBase64):""}ne?(h(null),c("idle"),l(ne)):X(t("voiceEmptyResult"))}catch(ne){let J=ne instanceof Error?ne.message:String(ne);J==="RECORDING_TOO_SHORT"?X(t("voiceTooShort")):J==="SPEECH_UNAVAILABLE"?X(t("voiceUnavailable")):X(t("voiceErrorShort"),bn(t,"voiceError",{error:J}))}finally{y(0)}},[z,e,l,X,t,o]),F=(0,Ce.useCallback)(()=>{z(),W(),w.current==="starting"&&(R.current="cancel"),te(b.current),b.current=null,h(null),c("idle"),f(0),y(0)},[te,W,z]),ue=(0,Ce.useCallback)(async H=>{if(!(a||!V)&&!(w.current!=="idle"&&w.current!=="error")){W(),h(null),f(0),y(0),u(H),T.current=H,R.current="none",M.current=Date.now(),c("starting");try{let ne,J=a1();if(J)try{await J.recordStart();let q=typeof J.recordLevel=="function"?window.setInterval(()=>{J.recordLevel?.().then(P=>{typeof P?.level=="number"&&f(P.level)}).catch(()=>{})},120):null;ne={kind:"helper",api:J,pollTimer:q}}catch{ne={kind:"browser",session:await Rp(P=>f(P))}}else ne={kind:"browser",session:await Rp(P=>f(P))};let et=R.current;if(R.current="none",et==="cancel"){te(ne),c("idle");return}if(b.current=ne,ie.current=Date.now(),et==="finish"){await oe();return}et==="lock"&&(u("locked"),T.current="locked"),c("recording"),z(),I.current=window.setInterval(()=>{y((Date.now()-ie.current)/1e3)},100)}catch(ne){R.current="none";let J=ne instanceof Error?ne.message:String(ne);/Permission|NotAllowed|denied/i.test(J)?X(t("voicePermissionDenied"),J):X(t("voiceErrorShort"),bn(t,"voiceError",{error:J}))}}},[te,V,W,z,a,oe,X,t]);(0,Ce.useEffect)(()=>{if(s!=="recording"||p!=="locked")return;let H=ne=>{ne.key==="Escape"&&(ne.preventDefault(),F())};return window.addEventListener("keydown",H),()=>window.removeEventListener("keydown",H)},[s,p,F]);let he=(0,Ce.useCallback)(H=>{if(!(H.button!==0&&H.pointerType==="mouse")&&(H.preventDefault(),!(a||!V||w.current==="transcribing"))){if(w.current==="recording"&&T.current==="locked"){oe();return}if(w.current==="starting"&&T.current==="locked"){F();return}if(r==="toggle"){ue("locked");return}try{H.currentTarget.setPointerCapture(H.pointerId)}catch{}ue("hold")}},[ue,F,V,a,oe,r]),k=(0,Ce.useCallback)(H=>{try{H.currentTarget.hasPointerCapture(H.pointerId)&&H.currentTarget.releasePointerCapture(H.pointerId)}catch{}if(r==="toggle"||T.current==="locked")return;let ne=Date.now()-M.current;if(w.current==="starting"){r==="hybrid"&&ne<i1?(R.current="lock",u("locked"),T.current="locked"):R.current="cancel";return}w.current==="recording"&&(r==="hybrid"&&ne<i1?(u("locked"),T.current="locked"):oe())},[oe,r]),D=(0,Ce.useCallback)(H=>{if(H.key==="Escape"&&(w.current==="recording"||w.current==="starting")){H.preventDefault(),F();return}(H.key===" "||H.key==="Enter")&&!H.repeat&&(H.preventDefault(),w.current==="recording"?oe():(w.current==="idle"||w.current==="error")&&ue(r==="hold"?"hold":"locked"))},[ue,F,oe,r]),_=(0,Ce.useCallback)(H=>{r==="hold"&&(H.key===" "||H.key==="Enter")&&(H.preventDefault(),w.current==="recording"&&oe())},[oe,r]),re=t(r==="hold"?"voiceHoldOnlyLabel":r==="toggle"?"voiceToggleOnlyLabel":"voiceHoldLabel"),O=s==="recording"&&p==="locked",B=s==="recording"&&p==="hold",ee=V?s==="recording"?O?"recording-locked":"recording":s:"unavailable",se=V?s==="error"&&C?C.detail:O?t("voiceTapStopLabel"):B?t("voiceReleaseLabel"):r==="hybrid"?t("voiceHybridHint"):re:t("voiceUnavailable");return(0,De.jsxs)("span",{className:i?"dsh-app-center-voice-capsule dsh-app-center-voice-capsule-compact":"dsh-app-center-voice-capsule","data-state":ee,title:se,children:[(0,De.jsx)("button",{type:"button",className:"dsh-app-center-voice-main",disabled:a||!V||s==="transcribing","aria-label":se,"aria-pressed":s==="recording",onPointerDown:he,onPointerUp:k,onPointerCancel:()=>{T.current!=="locked"&&F()},onKeyDown:D,onKeyUp:_,children:s==="starting"||s==="transcribing"?(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)(kr,{size:13}),(0,De.jsx)("span",{className:"dsh-app-center-voice-text",children:t(s==="starting"?"voiceStartingLabel":"voiceTranscribing")})]}):s==="recording"?(0,De.jsxs)(De.Fragment,{children:[O?(0,De.jsx)("span",{className:"dsh-app-center-voice-stop-dot","aria-hidden":"true",children:(0,De.jsx)(Qb,{size:9})}):(0,De.jsx)("span",{className:"dsh-app-center-voice-rec-dot","aria-hidden":"true"}),(0,De.jsx)("span",{className:"dsh-app-center-voice-bars","aria-hidden":"true",children:[.55,.95,.72,1,.6].map((H,ne)=>{let J=Math.round(4+Math.min(1,d*H+.14)*10);return(0,De.jsx)("span",{className:"dsh-app-center-voice-bar",style:{height:`${J}px`}},ne)})}),(0,De.jsxs)("span",{className:"dsh-app-center-voice-timer dsh-app-center-num",children:[x.toFixed(1),"s"]}),(0,De.jsx)("span",{className:"dsh-app-center-voice-hint",children:t(O?"voiceTapStopLabel":"voiceReleaseLabel")})]}):s==="error"&&C?(0,De.jsxs)(De.Fragment,{children:[(0,De.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,De.jsx)("circle",{cx:"8",cy:"8",r:"6"}),(0,De.jsx)("path",{d:"M8 5v3.5M8 11h.01"})]}),(0,De.jsx)("span",{className:"dsh-app-center-voice-text",role:"alert",children:C.short})]}):(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)(Fb,{size:14}),(0,De.jsx)("span",{className:"dsh-app-center-voice-text",children:V?re:t("voiceUnavailable")})]})}),O&&(0,De.jsx)("button",{type:"button",className:"dsh-app-center-voice-cancel","aria-label":t("voiceCancelLabel"),title:t("voiceCancelLabel"),onClick:H=>{H.stopPropagation(),F()},children:(0,De.jsx)(Us,{size:11})})]})}var xn=fe(Ve(),1);function f2(e){return e?{phase:e.phase==="tool"||e.phase==="subagent"?e.phase:"thinking",toolName:e.toolName,detail:e.detail,activeSubagents:e.activeSubagents,recentActions:e.recentActions}:null}function o1(e,t,n){if(n&&e.length<n.minCount)return t?{messages:[...e,{id:n.id,role:"user",text:n.text}],nextOptimistic:n}:{messages:e.length>0?e:[{id:n.id,role:"user",text:n.text}],nextOptimistic:null};if(t&&e.length>0){let a=e.length-1,i=e[a];if(i.role==="assistant"&&!i.streaming){let r=e.slice();return r[a]={...i,streaming:!0},{messages:r,nextOptimistic:null}}}return{messages:e,nextOptimistic:null}}function l1({ctx:e,t,sessionId:n,appName:a,initialPrompt:i,isRunning:r,isCompleted:o,elapsedSec:l,lastError:s,notice:c,messages:p,lastAssistantText:u,fallbackNarrative:d,liveActivity:f,fallbackTimeline:x,approvalNode:y,askNode:C,compactMode:h=!1,steerText:g,sendingSteer:m,stopping:b,speechAvailable:w=!1,transcribeAudioOverride:T,onSteerChange:M,onSendSteer:R,onStop:I,selectedModel:U,onModelChange:ie,loadCatalogOverride:Y,selectModelOverride:V,launching:z=!1,onLaunchBuiltApp:W,onOpenAppDetail:X}){let te=(0,r1.useMemo)(()=>t("cancel")==="Cancel"?"en":"zh",[t]),oe=r&&!C&&!y,F=(u??"").trim(),ue=D=>{let _=g.trim();M(_?`${_} ${D}`:D)},he=e?(0,xn.jsx)(Mp,{ctx:e,t,sessionId:n,running:r,fallbackTimeline:x,suppressEmptyWorkingPill:oe||!!F,collapsible:!0,defaultCollapsed:o&&!r,autoCollapseOnComplete:!0}):x!=null?(0,xn.jsx)(Mp,{ctx:{},t,sessionId:n,running:r,fallbackTimeline:x,suppressEmptyWorkingPill:!0,collapsible:!0,defaultCollapsed:o&&!r,autoCollapseOnComplete:!0}):null,k=(0,xn.jsxs)(xn.Fragment,{children:[(0,xn.jsx)(n1,{ctx:e,t,sessionId:n,value:U,compact:!0,disabled:m,onChange:ie,loadCatalogOverride:Y,selectModelOverride:V}),(e||T)&&(0,xn.jsx)(Vo,{ctx:e,t,speechAvailable:w,variant:"pill",compact:!0,disabled:m,transcribeAudioOverride:T,onTranscript:ue})]});return(0,xn.jsx)("div",{className:h?"dsh-app-center-build-container dsh-app-center-build-container-compact":"dsh-app-center-build-container",children:(0,xn.jsx)(Sp,{mode:"build",locale:te,compactMode:h,stepDisplayMode:"concise",collapsedReplyMode:"final-only",timelineAutoCollapse:!0,showHeader:!1,appName:a,initialPrompt:i,messages:p,lastAssistantText:u,fallbackNarrative:d,liveActivity:f2(f),customTimelineNode:he,approvalNode:y,askNode:C,isRunning:r,isCompleted:o,elapsedSec:l,lastError:s,notice:c,launching:z,onLaunchBuiltApp:W,onOpenAppDetail:X,completionTitle:a||t("studioCompletionTitle"),completionDescription:t("studioCompletionDesc"),showComposer:!0,showVoice:!1,inputValue:g,onInputChange:M,onSend:()=>R(),onStop:I,sending:m,stopping:b,placeholder:t("studioSteerPlaceholder"),composerTrailing:k})})}var s1=`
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
`;var je=fe(Nt(),1);var A=fe(Ve(),1),Dp=900;function zp(e,t){if(typeof t=="string"&&t.trim().length>0)return t;if(typeof e?.html=="string"&&e.html.trim().length>0)return e.html}function Op(e,t){if(typeof t=="string"&&t.trim().length>0)return t.trim();if(typeof e?.path=="string"&&e.path.trim().length>0)return e.path.trim()}function c1({html:e,title:t,variant:n="card",fitMode:a="fit"}){let i=(0,je.useRef)(null),[r,o]=(0,je.useState)({width:0,height:0});(0,je.useEffect)(()=>{let u=i.current;if(!u)return;let d=()=>{let f=u.getBoundingClientRect();o(x=>Math.abs(x.width-f.width)<1&&Math.abs(x.height-f.height)<1?x:{width:f.width,height:f.height})};if(d(),typeof ResizeObserver=="function"){let f=new ResizeObserver(d);return f.observe(u),()=>f.disconnect()}return window.addEventListener("resize",d),()=>window.removeEventListener("resize",d)},[]);let l=a==="fit"&&r.width>0&&r.width<Dp,s=l?r.width/Dp:1,c=l?{width:`${Dp}px`,height:`${Math.max(240,Math.ceil((r.height||240)/s))}px`,transform:`scale(${s})`}:{width:"100%",height:"100%"},p=["dsh-app-center-scaled-viewport",n==="tall"?"dsh-app-center-scaled-viewport-tall":"",n==="compare"?"dsh-app-center-scaled-viewport-compare":""].filter(Boolean).join(" ");return(0,A.jsx)("div",{ref:i,className:p,"data-mode":a,children:(0,A.jsx)("iframe",{className:"dsh-app-center-scaled-iframe",style:c,sandbox:"allow-scripts",srcDoc:e,title:t})})}function Vs({t:e,title:t,state:n,tall:a=!1,onZoom:i}){return(0,A.jsxs)("div",{className:"dsh-app-center-visual-frame-box",onClick:r=>r.stopPropagation(),children:[(0,A.jsxs)("div",{className:"dsh-app-center-visual-frame-toolbar",children:[(0,A.jsx)("span",{children:t}),n?.status==="ready"&&n.html&&(0,A.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",onClick:r=>{r.stopPropagation(),i(t,n.html)},children:[(0,A.jsx)(Uo,{size:12}),(0,A.jsx)("span",{children:e("askZoomIn")})]})]}),!n||n.status==="loading"?(0,A.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:e("askLoadingVisual")}):n.status==="error"||!n.html?(0,A.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:bn(e,"askVisualLoadError",{error:n.error??"empty"})}):(0,A.jsx)(c1,{html:n.html,title:t,variant:a?"tall":"card",fitMode:"fit"})]})}function u1({ctx:e,t,ask:n,appId:a,speechAvailable:i,loadVisualOverride:r,transcribeAudioOverride:o,onSubmitted:l}){let[s,c]=(0,je.useState)(0),[p,u]=(0,je.useState)(0),[d,f]=(0,je.useState)({}),[x,y]=(0,je.useState)({}),[C,h]=(0,je.useState)({}),[g,m]=(0,je.useState)(!1),[b,w]=(0,je.useState)(null),[T,M]=(0,je.useState)(null),R=(0,je.useId)(),I=(0,je.useRef)(null);(0,je.useEffect)(()=>{let S=I.current;if(S){if(T){if(!S.open&&typeof S.showModal=="function")try{S.showModal()}catch{}}else if(S.open&&typeof S.close=="function")try{S.close()}catch{}}},[T]),(0,je.useEffect)(()=>{c(0),u(0),f({}),y({}),m(!1),w(null),M(null)},[n.key]),(0,je.useEffect)(()=>{u(0),M(null)},[s]),(0,je.useEffect)(()=>{if(!T)return;let S=L=>{L.key==="Escape"&&(L.preventDefault(),M(null))};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[T]);let U=(0,je.useMemo)(()=>{let S=new Set;for(let L of n.questions){let Z=L.html,$=zp(L.visual,Z),we=Op(L.visual,L.visualPath);!$&&we&&S.add(we);for(let Ke of L.options??[]){let Ia=Ke.html,Cr=zp(Ke.visual,Ia),bi=Op(Ke.visual,Ke.visualPath);!Cr&&bi&&S.add(bi)}}return[...S]},[n]);(0,je.useEffect)(()=>{let S=!1;for(let L of U)h($=>$[L]?$:{...$,[L]:{status:"loading"}}),(r?r(L).then($=>({html:$})):e?Io(e,"readVisualFile",{sessionId:n.sessionId,...a?{appId:a}:{},visualPath:L}):Promise.reject(new Error("Visual loader unavailable"))).then($=>{S||h(we=>({...we,[L]:{status:"ready",html:$.html}}))}).catch($=>{if(S)return;let we=$ instanceof Error?$.message:String($);h(Ke=>({...Ke,[L]:{status:"error",error:we}}))});return()=>{S=!0}},[e,n.sessionId,a,r,U]);let ie=(0,je.useCallback)((S,L,Z)=>{let $=zp(S,Z);if($)return{status:"ready",html:$};if(S?.error)return{status:"error",error:S.error};let we=Op(S,L);if(we)return C[we]??{status:"loading"}},[C]),Y=n.questions,V=Y[s]??Y[0];if(!V)return null;let z=d[V.id]??[],W=x[V.id]??"",X=!!V.multiSelect,te=S=>{w(null),f(L=>{let Z=L[V.id]??[];if(X){let $=Z.includes(S);return{...L,[V.id]:$?Z.filter(we=>we!==S):[...Z,S]}}return{...L,[V.id]:[S]}})},oe=S=>{w(null),y(L=>({...L,[V.id]:S}))},F=S=>{w(null),y(L=>{let Z=(L[V.id]??"").trim();return{...L,[V.id]:Z?`${Z} ${S}`:S}})},ue=V.html,he=ie(V.visual,V.visualPath,ue),k=V.options??[],D=k.map(S=>ie(S.visual,S.visualPath,S.html)),_=D.some(S=>S!==void 0),re=k.map((S,L)=>({opt:S,state:D[L]})).filter(S=>S.state!==void 0),O=he!==void 0||_,B=z.length>0||W.trim().length>0||k.length===0,ee=async()=>{if(!B){w(t("askSelectRequired"));return}m(!0),w(null);try{let S=Y.map(L=>{let Z=d[L.id]??[],$=(x[L.id]??"").trim();return{id:L.id,selected:Z,...$?{custom:$}:{}}});n.resolve({answers:S}),l?.()}catch(S){let L=S instanceof Error?S.message:String(S);w(bn(t,"askSubmitError",{error:L})),m(!1)}},se=()=>{if(!g){m(!0),w(null);try{let S=t("askLetAiDecidePayload"),L=Y.map(Z=>({id:Z.id,selected:[],custom:S}));n.resolve({answers:L}),l?.()}catch(S){let L=S instanceof Error?S.message:String(S);w(bn(t,"askSubmitError",{error:L})),m(!1)}}},me=(0,je.useMemo)(()=>{let S=[];return he!==void 0&&S.push({id:"question-visual",title:V.header||V.question,state:he}),k.forEach((L,Z)=>{let $=D[Z];$!==void 0&&S.push({id:`option-${Z}`,title:L.label,optionLabel:L.label,optionIndex:Z,state:$})}),S},[V.header,V.question,k,D,he]),H=(S,L="single")=>{let Z=_&&me.some(we=>we.id===`option-${p}`)?`option-${p}`:me[0]?.id,$=S||Z;$&&M({activeId:$,mode:L,fitMode:"fit"})},ne=(S,L)=>{let Z=`option-${L}`;me.some($=>$.id===Z)&&(u(L),M($=>$?{...$,activeId:Z}:null)),te(S.label)},J=()=>(0,A.jsx)("div",{className:_?"dsh-app-center-ask-option-grid":"dsh-app-center-ask-option-list",children:k.map((S,L)=>{let Z=z.includes(S.label),$=D[L];return(0,A.jsxs)("div",{role:X?"checkbox":"radio","aria-checked":Z,tabIndex:0,className:"dsh-app-center-ask-option-card","data-selected":Z?"true":void 0,onClick:()=>te(S.label),onKeyDown:we=>{(we.key==="Enter"||we.key===" ")&&(we.preventDefault(),te(S.label))},children:[(0,A.jsxs)("div",{className:"dsh-app-center-ask-option-head",children:[(0,A.jsxs)("div",{children:[(0,A.jsx)("div",{className:"dsh-app-center-ask-option-label",children:S.label}),S.description&&(0,A.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:S.description})]}),(0,A.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":X?"true":void 0,"data-selected":Z?"true":void 0,"aria-hidden":"true",children:Z&&(0,A.jsx)(Vn,{size:11})})]}),$&&(0,A.jsx)(Vs,{t,title:S.label,state:$,onZoom:()=>H(`option-${L}`,"single")})]},S.label)})}),et=_?"tabs":V.visualLayout==="split"||he!==void 0?"split":"grid",q=()=>{let S=Math.min(p,Math.max(0,k.length-1)),L=k[S],Z=D[S];return L?(0,A.jsxs)("div",{className:"dsh-app-center-ask-option-list",children:[(0,A.jsx)("div",{className:"dsh-app-center-tabstrip",role:"tablist",children:k.map(($,we)=>{let Ke=z.includes($.label);return(0,A.jsxs)("button",{type:"button",role:"tab","aria-selected":we===S,className:"dsh-app-center-tab","data-selected":Ke?"true":void 0,onClick:()=>{u(we),X||te($.label)},children:[X&&(0,A.jsx)("span",{role:"checkbox","aria-checked":Ke,className:"dsh-app-center-ask-check","data-multi":"true","data-selected":Ke?"true":void 0,onClick:Ia=>{Ia.stopPropagation(),u(we),te($.label)},children:Ke&&(0,A.jsx)(Vn,{size:10})}),(0,A.jsx)("span",{children:$.label}),!X&&Ke&&(0,A.jsx)(Vn,{size:11})]},$.label)})}),L.description&&(0,A.jsx)("p",{className:"dsh-app-center-ask-option-desc",children:L.description}),Z&&(0,A.jsx)(Vs,{t,title:L.label,state:Z,tall:!0,onZoom:()=>H(`option-${S}`,"single")})]}):null},P=T?me.find(S=>S.id===T.activeId)??me[0]:void 0;return(0,A.jsxs)("section",{className:"dsh-app-center-ask-section","aria-live":"polite",children:[(0,A.jsxs)("div",{className:"dsh-app-center-ask-meta-row",children:[(0,A.jsxs)("div",{className:"dsh-app-center-chip-row",children:[(0,A.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:V.header||t("askNeedConfirm")}),O&&(0,A.jsx)("span",{className:"dsh-app-center-pill",children:t("askVisualBadge")}),(0,A.jsx)("span",{className:"dsh-app-center-pill",children:t(X?"askMultiSelectHint":"askSingleSelectHint")})]}),(0,A.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[me.length>0&&(0,A.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>H(void 0,"single"),children:[(0,A.jsx)(Uo,{size:12}),(0,A.jsx)("span",{children:t("askZoomIn")})]}),re.length>=2&&(0,A.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>H(void 0,"compare"),children:[(0,A.jsx)(Uo,{size:12}),(0,A.jsx)("span",{children:t("askCompareAll")})]}),Y.length>1&&(0,A.jsx)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:bn(t,"askStepProgress",{current:s+1,total:Y.length})})]})]}),(0,A.jsxs)("div",{className:"dsh-app-center-ask-title-block",children:[(0,A.jsx)("h2",{className:"dsh-app-center-ask-question",children:V.question}),V.detail&&(0,A.jsx)("p",{className:"dsh-app-center-ask-detail",children:V.detail})]}),me.length>0&&(0,A.jsxs)("div",{className:"dsh-app-center-ask-narrow-bar",children:[(0,A.jsxs)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",style:{flex:"1 1 auto"},onClick:()=>H(void 0,"single"),children:[(0,A.jsx)(Uo,{size:12}),(0,A.jsx)("span",{children:t("askOpenFullscreen")})]}),re.length>=2&&(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",onClick:()=>H(void 0,"compare"),children:(0,A.jsx)("span",{children:t("askCompareAll")})})]}),et==="tabs"?q():et==="split"&&he?(0,A.jsxs)("div",{className:"dsh-app-center-ask-split",children:[(0,A.jsx)(Vs,{t,title:V.header||t("askZoomTitle"),state:he,tall:!0,onZoom:()=>H("question-visual","single")}),J()]}):(0,A.jsxs)(A.Fragment,{children:[he&&(0,A.jsx)(Vs,{t,title:V.header||t("askZoomTitle"),state:he,tall:!0,onZoom:()=>H("question-visual","single")}),k.length>0&&J()]}),(0,A.jsxs)("div",{className:"dsh-app-center-ask-custom-row",children:[(0,A.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:W,placeholder:t("askCustomPlaceholder"),onChange:S=>oe(S.target.value)}),(e||o)&&(0,A.jsx)(Vo,{ctx:e,t,speechAvailable:i,compact:!0,disabled:g,transcribeAudioOverride:o,onTranscript:F})]}),b&&(0,A.jsx)("p",{className:"dsh-app-center-notice","data-kind":"error",role:"alert",children:b}),(0,A.jsxs)("div",{className:"dsh-app-center-ask-footer",children:[(0,A.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[Y.length>1&&s>0&&(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle",disabled:g,onClick:()=>c(S=>Math.max(0,S-1)),children:t("askPrev")}),(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:g,onClick:se,children:t("askLetAiDecide")})]}),(0,A.jsx)("div",{className:"dsh-app-center-ask-nav",children:Y.length>1&&s<Y.length-1?(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!B,onClick:()=>c(S=>Math.min(Y.length-1,S+1)),children:t("askNext")}):(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:g||!B,onClick:()=>void ee(),children:t(g?"askSubmitting":"askSubmit")})})]}),T&&P&&(0,A.jsxs)("dialog",{ref:I,className:"dsh-app-center-fs-overlay","aria-modal":"true","aria-labelledby":R,onCancel:S=>{S.preventDefault(),M(null)},children:[(0,A.jsxs)("div",{className:"dsh-app-center-fs-header",children:[(0,A.jsxs)("div",{className:"dsh-app-center-fs-title-group",children:[(0,A.jsx)("span",{className:"dsh-app-center-pill","data-tone":"warn",children:t("askVisualBadge")}),(0,A.jsx)("h3",{id:R,className:"dsh-app-center-fs-title",title:V.question,children:V.question}),Y.length>1&&(0,A.jsxs)("span",{className:"dsh-app-center-pill dsh-app-center-num",children:[s+1," / ",Y.length]})]}),(0,A.jsxs)("div",{className:"dsh-app-center-dialog-header-actions",children:[T.mode==="compare"&&(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>M(S=>S?{...S,fitMode:S.fitMode==="fit"?"actual":"fit"}:null),children:T.fitMode==="fit"?t("askCompareActual"):t("askCompareFit")}),me.length>1&&(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>M(S=>S?{...S,mode:S.mode==="compare"?"single":"compare"}:null),children:T.mode==="compare"?t("askSingleView"):t("askCompareAll")}),(0,A.jsx)("button",{type:"button",className:"dsh-app-center-icon-button","aria-label":t("dialogClose"),title:t("dialogClose"),onClick:()=>M(null),children:(0,A.jsx)(Us,{size:16})})]})]}),T.mode==="compare"?(0,A.jsx)("div",{className:re.length<=3?"dsh-app-center-compare-body dsh-app-center-compare-body-fill":"dsh-app-center-compare-body",children:(0,A.jsx)("div",{className:re.length<=3?"dsh-app-center-compare-grid dsh-app-center-compare-grid-fill":"dsh-app-center-compare-grid",style:{"--compare-cols":String(Math.max(1,Math.min(re.length,3)))},children:re.map(({opt:S,state:L})=>{let Z=z.includes(S.label);return(0,A.jsxs)("div",{className:"dsh-app-center-compare-pane","data-selected":Z?"true":void 0,children:[(0,A.jsxs)("div",{className:"dsh-app-center-compare-head",children:[(0,A.jsx)("span",{className:"dsh-app-center-compare-title",title:S.label,children:S.label}),(0,A.jsxs)("button",{type:"button",className:Z?"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm":"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:()=>te(S.label),children:[Z&&(0,A.jsx)(Vn,{size:11}),(0,A.jsx)("span",{children:t(Z?"askSelectedOption":"askSelectThisOption")})]})]}),!L||L.status==="loading"?(0,A.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:t("askLoadingVisual")}):L.status==="error"||!L.html?(0,A.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:bn(t,"askVisualLoadError",{error:L.error??"empty"})}):(0,A.jsx)(c1,{html:L.html,title:S.label,variant:"compare",fitMode:T.fitMode})]},S.label)})})}):(0,A.jsxs)("div",{className:"dsh-app-center-fs-single",children:[k.length>0&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("div",{className:"dsh-app-center-fs-top-strip",role:X?"group":"radiogroup",children:k.map((S,L)=>{let Z=z.includes(S.label),$=P.id===`option-${L}`;return(0,A.jsxs)("button",{type:"button",role:X?"checkbox":"radio","aria-checked":Z,className:"dsh-app-center-fs-top-btn","data-viewing":$?"true":void 0,"data-selected":Z?"true":void 0,onClick:()=>ne(S,L),children:[(0,A.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":X?"true":void 0,"data-selected":Z?"true":void 0,"aria-hidden":"true",children:Z&&(0,A.jsx)(Vn,{size:10})}),(0,A.jsx)("span",{className:"dsh-app-center-fs-top-label",children:S.label}),Z&&(0,A.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]},`fs-top-${S.label}`)})}),(0,A.jsxs)("aside",{className:"dsh-app-center-fs-sidebar","aria-label":t("askOptionsHeading"),children:[(0,A.jsxs)("div",{className:"dsh-app-center-fs-sidebar-head",children:[(0,A.jsx)("span",{children:t("askOptionsHeading")}),(0,A.jsx)("span",{className:"dsh-app-center-num",children:k.length})]}),V.detail&&(0,A.jsx)("p",{className:"dsh-app-center-fs-sidebar-detail",children:V.detail}),(0,A.jsx)("div",{className:"dsh-app-center-fs-option-list",role:X?"group":"radiogroup",children:k.map((S,L)=>{let Z=z.includes(S.label),$=P.id===`option-${L}`;return(0,A.jsxs)("button",{type:"button",role:X?"checkbox":"radio","aria-checked":Z,className:"dsh-app-center-fs-option-card","data-viewing":$?"true":void 0,"data-selected":Z?"true":void 0,onClick:()=>ne(S,L),children:[(0,A.jsxs)("div",{className:"dsh-app-center-fs-option-top",children:[(0,A.jsx)("span",{className:"dsh-app-center-ask-check","data-multi":X?"true":void 0,"data-selected":Z?"true":void 0,"aria-hidden":"true",children:Z&&(0,A.jsx)(Vn,{size:10})}),(0,A.jsx)("span",{className:"dsh-app-center-fs-option-title",children:S.label}),Z&&(0,A.jsx)("span",{className:"dsh-app-center-fs-chip",children:t("askSelectedOption")})]}),S.description&&(0,A.jsx)("p",{className:"dsh-app-center-fs-option-desc",children:S.description})]},`fs-side-${S.label}`)})})]})]}),(0,A.jsx)("div",{className:"dsh-app-center-fs-stage",children:P.state.status==="ready"&&P.state.html?(0,A.jsx)("iframe",{className:"dsh-app-center-lightbox-iframe",sandbox:"allow-scripts",srcDoc:P.state.html,title:P.title}):(0,A.jsx)("div",{className:"dsh-app-center-visual-placeholder",children:P.state.status==="error"?bn(t,"askVisualLoadError",{error:P.state.error??"empty"}):t("askLoadingVisual")})})]}),(0,A.jsxs)("div",{className:"dsh-app-center-fs-footer",children:[(0,A.jsxs)("div",{className:"dsh-app-center-ask-custom-row",style:{flex:"1 1 220px"},children:[(0,A.jsx)("input",{type:"text",className:"dsh-app-center-steer-input",value:W,placeholder:t("askCustomPlaceholder"),onChange:S=>oe(S.target.value)}),(e||o)&&(0,A.jsx)(Vo,{ctx:e,t,speechAvailable:i,compact:!0,disabled:g,transcribeAudioOverride:o,onTranscript:F})]}),(0,A.jsxs)("div",{className:"dsh-app-center-ask-nav",children:[(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",disabled:g,onClick:se,children:t("askLetAiDecide")}),Y.length>1&&s<Y.length-1?(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:!B,onClick:()=>c(S=>Math.min(Y.length-1,S+1)),children:t("askNext")}):(0,A.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary",disabled:g||!B,onClick:()=>void ee(),children:t(g?"askSubmitting":"askSubmit")})]})]})]})]})}var Ae=fe(Ve(),1);function g2(e){return e.some(t=>typeof t.visualPath=="string"&&t.visualPath.trim()!==""||t.visual!==void 0?!0:(t.options??[]).some(n=>typeof n.visualPath=="string"&&n.visualPath.trim()!==""||n.visual!==void 0))}var h2=`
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
`,Sr=(e,t)=>{let a=Yb[e]??e;return t?a.replace(/\{(\w+)\}/g,(i,r)=>t[r]!==void 0?String(t[r]):`{${r}}`):a};function m2({cfg:e}){let[t,n]=(0,ve.useState)(e.appName),[a,i]=(0,ve.useState)(void 0),[r,o]=(0,ve.useState)(!0),[l,s]=(0,ve.useState)(!0),[c,p]=(0,ve.useState)(void 0),[u,d]=(0,ve.useState)(null),[f,x]=(0,ve.useState)(void 0),[y,C]=(0,ve.useState)([]),[h,g]=(0,ve.useState)([]),[m,b]=(0,ve.useState)(null),[w,T]=(0,ve.useState)(!1),[M,R]=(0,ve.useState)(null),[I,U]=(0,ve.useState)(0),[ie,Y]=(0,ve.useState)(""),[V,z]=(0,ve.useState)(!1),[W,X]=(0,ve.useState)(!1),[te,oe]=(0,ve.useState)(null),[F,ue]=(0,ve.useState)(null),[he,k]=(0,ve.useState)(!0),[D,_]=(0,ve.useState)(!1),re=(0,ve.useRef)(Date.now()),O=(0,ve.useRef)(!1),B=(0,ve.useRef)(null),ee=(0,ve.useCallback)(async(Me,Ue)=>{let kt=new Headers(Ue?.headers||{});kt.set("Authorization",`Bearer ${e.token}`),kt.set("X-DSH-App-Id",e.appId),Ue?.body&&!kt.has("Content-Type")&&kt.set("Content-Type","application/json");let yn=await fetch(`${e.httpUrl}${Me}`,{...Ue,headers:kt}),Be=await yn.json().catch(()=>({}));if(!yn.ok)throw new Error(Be.error||`HTTP ${yn.status}`);return Be},[e]);(0,ve.useEffect)(()=>{if(!r)return;let Me=window.setInterval(()=>{U(Math.max(0,Math.floor((Date.now()-re.current)/1e3)))},1e3);return()=>window.clearInterval(Me)},[r]),(0,ve.useEffect)(()=>{let Me=!1,Ue,kt=async()=>{if(Me)return;let yn=r;try{let Be=await ee(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/status`);if(Me)return;let Va=!!Be.running;if(yn=Va,o(Va),Va&&s(!0),typeof Be.appName=="string"&&Be.appName&&n(Be.appName),typeof Be.initialPrompt=="string"&&Be.initialPrompt&&i(Be.initialPrompt),Be.timeline!==void 0&&Be.timeline!==null&&p(Be.timeline),d(Be.liveActivity??null),typeof Be.lastAssistantText=="string"&&Be.lastAssistantText.trim()&&x(Be.lastAssistantText),Array.isArray(Be.messages)){let wn=wp(Be.messages),ja=o1(wn,Va,B.current);B.current=ja.nextOptimistic,C(ja.messages)}g(Array.isArray(Be.pendingInput)?Be.pendingInput:[]);let dn=Be.pendingQuestion;dn&&typeof dn.key=="string"&&Array.isArray(dn.questions)&&dn.questions.length>0?b(wn=>wn?.key===dn.key?wn:dn):b(null),typeof Be.speechAvailable=="boolean"&&T(Be.speechAvailable),R(typeof Be.lastError=="string"?Be.lastError:null)}catch{}Me||(Ue=window.setTimeout(()=>{kt()},yn?1200:3e3))};return kt(),()=>{Me=!0,Ue!==void 0&&window.clearTimeout(Ue)}},[ee,e.sessionId]);let se=(0,ve.useMemo)(()=>!!(m&&g2(m.questions)),[m]);(0,ve.useEffect)(()=>{se?(D&&_(!1),O.current||(O.current=!0,window.dshBuildPanel?.expandForVisual({minWidth:860,minHeight:660}).catch(()=>{}))):O.current&&(O.current=!1,window.dshBuildPanel?.restoreFromVisual().catch(()=>{}))},[se,D]);let me=(0,ve.useCallback)(async Me=>{let Ue=await ee(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/visual?path=${encodeURIComponent(Me)}`);if(typeof Ue.html!="string")throw new Error("Empty HTML visual response");return Ue.html},[ee,e.sessionId]),H=(0,ve.useCallback)(async Me=>{let Ue=await ee("/v1/app/iterate/stt",{method:"POST",body:JSON.stringify({audioBase64:Me})});return String(Ue.text??Ue.transcript??Ue.value?.text??"").trim()},[ee]),ne=(0,ve.useMemo)(()=>m?{key:m.key,sessionId:e.sessionId,questions:m.questions,resolve:Me=>{ee(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({answers:Me.answers,callId:m.callId})}).then(()=>{b(null),o(!0),s(!0)}).catch(Ue=>{oe({kind:"error",text:Ue instanceof Error?Ue.message:String(Ue)})})},reject:()=>{ee(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/answer-question`,{method:"POST",body:JSON.stringify({cancel:!0,callId:m.callId})}).catch(()=>{}),b(null)}}:null,[m,ee,e.sessionId]),J=(0,ve.useCallback)(async()=>(await ee("/v1/agent/model-catalog")).catalog??{default:null,routableProviders:[],groups:[],failures:[]},[ee]),et=(0,ve.useCallback)(async Me=>{await ee(`/v1/agent/sessions/${encodeURIComponent(e.sessionId)}/select-model`,{method:"POST",body:JSON.stringify(Me)})},[ee,e.sessionId]),q=async()=>{let Me=ie.trim();if(!(!Me||V)){z(!0),oe(null);try{await ee(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/steer`,{method:"POST",body:JSON.stringify({text:Me,mode:r?"steer":"queue"})});let Ue=`bp-opt-${Date.now()}`;C(kt=>{let yn=kt.length+1;return B.current={id:Ue,text:Me,minCount:yn},[...kt,{id:Ue,role:"user",text:Me,createdAt:Date.now()}]}),Y(""),re.current=Date.now(),U(0),o(!0),s(!0),oe({kind:"status",text:Sr("studioSteerSent")})}catch(Ue){oe({kind:"error",text:Ue instanceof Error?Ue.message:String(Ue)})}finally{z(!1)}}},P=async()=>{if(!W){X(!0);try{await ee(`/v1/app/iterate/${encodeURIComponent(e.sessionId)}/cancel`,{method:"POST",body:"{}"}),o(!1)}catch{}finally{X(!1)}}},S=()=>{let Me=!he;k(Me),window.dshBuildPanel?.setAlwaysOnTop(Me).catch(()=>{})},L=()=>{let Me=!D;_(Me),window.dshBuildPanel?.setCollapsed(Me).catch(()=>{})},Z=()=>{window.dshBuildPanel?.openAppCenter({view:"create",sessionId:e.sessionId}).catch(()=>{})},$=!!ne||h.includes("question"),we=h.includes("approval")||h.includes("other"),Ke=!r&&!$&&!we&&l&&!M,Ia=we?(0,Ae.jsxs)("div",{className:"dsh-bp-attention-card",role:"alert",children:[(0,Ae.jsx)("span",{children:"\u6784\u5EFA\u52A9\u624B\u9700\u8981\u64CD\u4F5C\u6743\u9650\u786E\u8BA4"}),(0,Ae.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",onClick:Z,children:(0,Ae.jsx)("span",{children:"\u524D\u5F80 APP \u4E2D\u5FC3\u5904\u7406"})})]}):void 0,Cr=ne?(0,Ae.jsx)(u1,{t:Sr,ask:ne,appId:e.appId,speechAvailable:w,loadVisualOverride:me,transcribeAudioOverride:H,onSubmitted:()=>{o(!0),s(!0)}}):void 0,bi=we?"\u5F85\u5BA1\u6279":$?"\u5F85\u786E\u8BA4":M?"\u5931\u8D25":r?"\u6784\u5EFA\u4E2D":Ke?"\u5DF2\u5B8C\u6210":"\u5C31\u7EEA";return(0,Ae.jsxs)("div",{className:"dsh-app-center-page dsh-bp-root",children:[(0,Ae.jsx)("style",{children:h2+`
`+s1}),(0,Ae.jsxs)("header",{className:"dsh-bp-header","data-dsh-drag":"",children:[(0,Ae.jsxs)("div",{className:"dsh-bp-title-group",children:[r&&!$&&!we?(0,Ae.jsx)(kr,{size:12}):(0,Ae.jsx)("span",{className:"dsh-app-center-dot","data-state":$||we?"warn":M?"error":Ke?"done":"idle"}),(0,Ae.jsx)("span",{className:"dsh-bp-title",title:t,children:t}),(0,Ae.jsx)("span",{className:"dsh-app-center-pill",children:bi})]}),(0,Ae.jsxs)("div",{className:"dsh-bp-actions","data-dsh-no-drag":"",children:[(0,Ae.jsx)("button",{type:"button",className:"dsh-bp-icon-btn","data-active":he?"true":void 0,title:he?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876","aria-label":he?"\u53D6\u6D88\u7F6E\u9876":"\u7A97\u53E3\u7F6E\u9876",onClick:S,children:(0,Ae.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:he?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,Ae.jsx)("path",{d:"M5.5 2.25h5l-.65 3.6 1.9 1.9v1.25h-7.5V7.75l1.9-1.9-.65-3.6z"}),(0,Ae.jsx)("path",{d:"M8 9v4.75",fill:"none"})]})}),(0,Ae.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:D?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761","aria-label":D?"\u5C55\u5F00\u8BE6\u60C5":"\u6536\u8D77\u4E3A\u8FF7\u4F60\u6761",onClick:L,children:(0,Ae.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:D?(0,Ae.jsx)("path",{d:"M4 6l4 4 4-4"}):(0,Ae.jsx)("path",{d:"M4 10l4-4 4 4"})})}),(0,Ae.jsx)("button",{type:"button",className:"dsh-bp-icon-btn",title:"\u5728 APP \u4E2D\u5FC3\u6253\u5F00","aria-label":"\u5728 APP \u4E2D\u5FC3\u6253\u5F00",onClick:Z,children:(0,Ae.jsx)(Xb,{size:13})})]})]}),D?(0,Ae.jsxs)("div",{className:"dsh-bp-mini",children:[(0,Ae.jsx)("span",{className:"dsh-bp-mini-text",children:f?.split(`
`)[0]||u?.detail||"\u6B63\u5728\u4FEE\u6539\u5E94\u7528\u2026"}),(0,Ae.jsx)("button",{type:"button",className:"dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",onClick:L,children:"\u5C55\u5F00"})]}):(0,Ae.jsx)("div",{className:"dsh-bp-body",children:(0,Ae.jsx)(l1,{t:Sr,sessionId:e.sessionId,appId:e.appId,appName:t,initialPrompt:a,isRunning:r,isCompleted:Ke,elapsedSec:I,lastError:M,notice:te,messages:y,lastAssistantText:f,fallbackNarrative:Sr(Ke?"studioNarrativeDone":r?"studioNarrativeWorking":"studioNarrativeIdle"),liveActivity:u,fallbackTimeline:c,approvalNode:Ia,askNode:Cr,compactMode:!0,steerText:ie,sendingSteer:V,stopping:W,speechAvailable:w,transcribeAudioOverride:H,onSteerChange:Y,onSendSteer:()=>void q(),onStop:()=>void P(),selectedModel:F,onModelChange:ue,loadCatalogOverride:J,selectModelOverride:et})})]})}var d1=document.getElementById("root"),p1=window.__DSH_BUILD_PANEL_CONFIG__;d1&&p1&&(0,f1.createRoot)(d1).render((0,Ae.jsx)(m2,{cfg:p1}));})();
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
